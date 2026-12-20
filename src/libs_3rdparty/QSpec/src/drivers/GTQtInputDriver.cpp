/**
 * UGENE - Integrated Bioinformatics Tools.
 * Copyright (C) 2008-2026 UniPro <ugene@unipro.ru>
 * http://ugene.net
 *
 * This program is free software; you can redistribute it and/or
 * modify it under the terms of the GNU General Public License
 * as published by the Free Software Foundation; either version 2
 * of the License, or (at your option) any later version.
 *
 * This program is distributed in the hope that it will be useful,
 * but WITHOUT ANY WARRANTY; without even the implied warranty of
 * MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
 * GNU General Public License for more details.
 *
 * You should have received a copy of the GNU General Public License
 * along with this program; if not, write to the Free Software
 * Foundation, Inc., 51 Franklin Street, Fifth Floor, Boston,
 * MA 02110-1301, USA.
 */

#include "GTQtInputDriver.h"

#include <QApplication>
#include <QAbstractItemView>
#include <QCursor>
#include <QDrag>
#include <QDragEnterEvent>
#include <QDragMoveEvent>
#include <QDropEvent>
#include <QAbstractButton>
#include <QHash>
#include <QPointer>
#include <QPersistentModelIndex>
#include <QMenu>
#include <QScreen>
#include <QSemaphore>
#include <QSet>
#include <QThread>
#include <QTreeWidget>
#include <QWheelEvent>
#include <QWindow>
#include <QtTest/QTest>

#ifdef Q_OS_DARWIN
#include <ApplicationServices/ApplicationServices.h>
#endif

#include <atomic>
#include <functional>
#include <memory>

#include "GTGlobals.h"

namespace HI {
#ifdef Q_OS_DARWIN
bool qtNativeDragAndDrop(const QPoint& start, const QPoint& end, Qt::KeyboardModifiers modifiers);
#endif
namespace {

// Accessed only by callbacks on the GUI thread, including nested modal loops.
struct InputState {
    QPoint position;
    Qt::MouseButtons buttons;
    Qt::KeyboardModifiers modifiers;
    QSet<Qt::Key> keys;
    QPointer<QWindow> mouseWindow;
    QString deferredError;
    QPointer<QDrag> drag;
    QPointer<QWindow> dragWindow;
};
InputState state;

// Buffer diagnostics until shutdown so logging I/O does not serialize input.
class BufferedInputTrace : public QObject {
public:
    explicit BufferedInputTrace(QObject* parent) : QObject(parent) {
        connect(qApp, &QCoreApplication::aboutToQuit, this, [this] {
            for (const auto& line : lines) qInfo().noquote() << "Qt buffered input" << line;
        });
    }
    bool eventFilter(QObject* object, QEvent* event) override {
        const auto type = event->type();
        if (type != QEvent::MouseMove && type != QEvent::MouseButtonPress && type != QEvent::MouseButtonRelease
            && type != QEvent::Enter && type != QEvent::Leave && type != QEvent::Hide && type != QEvent::FocusOut) return false;
        auto widget = qobject_cast<QWidget*>(object);
        if (!widget) return false;
        QString line;
        {
            QDebug out(&line);
            out << object << type << "cursor" << QCursor::pos() << "requested" << state.position;
            if (auto mouse = dynamic_cast<QMouseEvent*>(event)) {
                out << "local" << mouse->position() << "global" << mouse->globalPosition()
                    << "buttons" << mouse->buttons() << "timestamp" << mouse->timestamp();
            }
            if (auto button = qobject_cast<QAbstractButton*>(widget)) out << "text" << button->text() << "down" << button->isDown();
        }
        if (lines.size() == 1024) lines.removeFirst();
        lines.append(line);
        return false;
    }
private:
    QStringList lines;
};

struct Input {
    QString error;
    std::function<void()> send;
};

// Cocoa cannot start a native drag from a QTest event (there is no NSEvent).
// Keep the application's original QDrag and MIME object alive after that
// attempt, and deliver the in-process drag/drop events through Qt instead.
class DragFilter : public QObject {
public:
    explicit DragFilter(QObject* parent) : QObject(parent) {}
    bool eventFilter(QObject* object, QEvent* event) override {
        if (event->type() == QEvent::DeferredDelete && QGuiApplication::platformName() == "cocoa" && state.buttons.testFlag(Qt::LeftButton)) {
            if (auto drag = qobject_cast<QDrag*>(object)) {
                if (!drag->target() && drag->mimeData() && (!state.drag || state.drag == drag)) {
                    state.drag = drag;
                    return true;
                }
            }
        }
        return false;
    }
};

// Qt Test updates widget entry immediately, while Cocoa can report the same
// entry later after a cursor warp (or a Leave/Enter pair when a popup grabs
// the mouse without moving it). QMenu's macOS style closes the active child
// on parent entry, so delivering the duplicate would close a newly opened child.
class MenuInputFilter : public QObject {
public:
    using QObject::QObject;
    bool eventFilter(QObject* object, QEvent* event) override {
        auto menu = qobject_cast<QMenu*>(object);
        if (!menu) {
            return false;
        }
        if (!entered.contains(menu)) {
            entered.insert(menu, false);
            connect(menu, &QObject::destroyed, this, [this, menu] { entered.remove(menu); });
        }
        bool suppressed = false;
        if (event->type() == QEvent::Enter || event->type() == QEvent::Leave) {
            auto hit = QApplication::widgetAt(QCursor::pos());
            const bool inside = hit == menu || (hit && menu->isAncestorOf(hit));
            if (event->type() == QEvent::Enter) {
                suppressed = !inside || entered.value(menu);
                if (!suppressed) entered[menu] = true;
            } else {
                suppressed = inside;
                if (!suppressed) entered[menu] = false;
            }
        } else if (event->type() == QEvent::Hide) {
            entered[menu] = false;
        }
        if (qEnvironmentVariableIsSet("UGENE_QT_INPUT_TRACE")) {
            switch (event->type()) {
                case QEvent::Show:
                case QEvent::Hide:
                case QEvent::Move:
                case QEvent::Resize:
                case QEvent::Enter:
                case QEvent::Leave:
                case QEvent::MouseMove:
                case QEvent::MouseButtonPress:
                case QEvent::MouseButtonRelease:
                    qInfo() << "Qt menu event" << menu << event->type()
                            << "suppressed" << suppressed
                            << "spontaneous" << event->spontaneous()
                            << "geometry" << menu->geometry() << "visible" << menu->isVisible()
                            << "active" << menu->activeAction() << "popup" << QApplication::activePopupWidget()
                            << "cursor" << QCursor::pos();
                    if (auto mouse = dynamic_cast<QMouseEvent*>(event)) {
                        qInfo() << "Qt menu mouse" << mouse->position() << mouse->globalPosition()
                                << "timestamp" << mouse->timestamp() << "source" << mouse->source();
                    }
                    break;
                default: break;
            }
        }
        return suppressed;
    }
private:
    QHash<QMenu*, bool> entered;
};

void cancelDrag() {
    if (state.dragWindow) {
        QDragLeaveEvent leave;
        QCoreApplication::sendEvent(state.dragWindow, &leave);
    }
    state.dragWindow.clear();
    if (state.drag) {
        state.drag->deleteLater();
        state.drag.clear();
    }
}

void sendDragEvent(const QPoint& position, bool drop) {
    QPointer<QDrag> drag = state.drag;
    if (!drag) {
        return;
    }
    QWidget* widget = QApplication::widgetAt(position);
    QPointer<QWindow> target = widget ? widget->window()->windowHandle() : nullptr;
    if (target != state.dragWindow) {
        if (state.dragWindow) {
            QDragLeaveEvent leave;
            QCoreApplication::sendEvent(state.dragWindow, &leave);
        }
        state.dragWindow = target;
        if (target) {
            QDragEnterEvent enter(target->mapFromGlobal(position), drag->supportedActions(), drag->mimeData(), state.buttons, state.modifiers);
            QCoreApplication::sendEvent(target, &enter);
        }
    }
    if (target) {
        if (drop) {
            QDropEvent event(target->mapFromGlobal(position), drag->supportedActions(), drag->mimeData(), state.buttons, state.modifiers);
            QCoreApplication::sendEvent(target, &event);
        } else {
            QDragMoveEvent event(target->mapFromGlobal(position), drag->supportedActions(), drag->mimeData(), state.buttons, state.modifiers);
            QCoreApplication::sendEvent(target, &event);
        }
    }
    if (drop) {
        state.drag.clear();
        state.dragWindow.clear();
        drag->deleteLater();
    }
}


// A mouse/key handler may enter QDialog::exec() or QDrag::exec(). A blocking
// invocation would prevent the test thread from sending the event that ends it.
// Acknowledge validation BEFORE delivery, and let the nested loop receive the
// next queued input. Packets own their data even if the GUI thread times out.
bool dispatch(const std::function<Input()>& prepare) {
    struct Packet {
        QSemaphore accepted;
        std::atomic<bool> canceled{false};
        QString error;
    };
    auto packet = std::make_shared<Packet>();
    const bool onGuiThread = QThread::currentThread() == qApp->thread();
    QMetaObject::invokeMethod(qApp, [packet, prepare, onGuiThread] {
        if (packet->canceled.load()) {
            packet->accepted.release();
            return;
        }
        static auto dragFilter = [] {
            auto filter = new DragFilter(qApp);
            qApp->installEventFilter(filter);
            return filter;
        }();
        Q_UNUSED(dragFilter);
        static auto menuFilter = [] {
            auto filter = new MenuInputFilter(qApp);
            qApp->installEventFilter(filter);
            return filter;
        }();
        Q_UNUSED(menuFilter);
        static auto bufferedTrace = []() -> BufferedInputTrace* {
            if (!qEnvironmentVariableIsSet("UGENE_QT_INPUT_TRACE_BUFFERED")) return nullptr;
            auto filter = new BufferedInputTrace(qApp);
            qApp->installEventFilter(filter);
            return filter;
        }();
        Q_UNUSED(bufferedTrace);
        Input input = prepare();
        packet->error = state.deferredError.isEmpty() ? input.error : state.deferredError;
        state.deferredError.clear();
        if (onGuiThread && !packet->error.isEmpty()) {
            state.deferredError = packet->error;
        }
        packet->accepted.release();
        if (packet->error.isEmpty() && input.send) {
            input.send();
        }
    }, Qt::QueuedConnection);
    if (onGuiThread) {
        return true;
    }
    if (!packet->accepted.tryAcquire(1, 5000)) {
        packet->canceled = true;
        DRIVER_CHECK(false, "Qt input driver: GUI thread did not accept input within 5 seconds");
    }
    DRIVER_CHECK(packet->error.isEmpty(), packet->error);
    QThread::msleep(10);
    return true;
}

QWindow* widgetWindow(QWidget* widget) {
    return widget == nullptr ? nullptr : widget->window()->windowHandle();
}

QWindow* mouseTarget() {
    if (state.buttons != Qt::NoButton && state.mouseWindow) {
        return state.mouseWindow;
    }
    if (auto grabber = QWidget::mouseGrabber()) {
        return widgetWindow(grabber);
    }
    if (auto popup = QApplication::activePopupWidget()) {
        return widgetWindow(popup);
    }
    // A tooltip/tool window (for example, a notification) can cover the active
    // window without activating itself. Hit testing must win over activation.
    if (auto widget = QApplication::widgetAt(state.position)) {
        return widgetWindow(widget);
    }
    if (auto active = QApplication::activeWindow()) {
        auto window = widgetWindow(active);
        if (window && window->geometry().contains(state.position)) {
            return window;
        }
    }
    // Native hit testing can return null when another application covers UGENE.
    // Resolve our own visible windows, never send input to another process.
    for (auto widget : QApplication::topLevelWidgets()) {
        auto window = widgetWindow(widget);
        if (widget->isVisible() && window && window->geometry().contains(state.position)) {
            return window;
        }
    }
    return nullptr;
}

QWindow* keyTarget() {
    if (auto popup = QApplication::activePopupWidget()) {
        return widgetWindow(popup);
    }
    if (auto grabber = QWidget::keyboardGrabber()) {
        return widgetWindow(grabber);
    }
    if (auto modal = QApplication::activeModalWidget()) {
        return widgetWindow(modal);
    }
    if (auto focused = QApplication::focusWidget()) {
        return widgetWindow(focused);
    }
    if (auto active = QApplication::activeWindow()) {
        return widgetWindow(active);
    }
    return QGuiApplication::focusWindow();
}

Qt::KeyboardModifier modifierFor(Qt::Key key) {
    switch (key) {
        case Qt::Key_Shift: return Qt::ShiftModifier;
        case Qt::Key_Control: return Qt::ControlModifier;
        case Qt::Key_Alt: return Qt::AltModifier;
        case Qt::Key_Meta: return Qt::MetaModifier;
        default: return Qt::NoModifier;
    }
}

// As with keyboard input, deliver Qt Test's QWindow primitive without its
// additional processEvents() call: this callback already runs in the GUI loop.
// Keep Qt Test's button/timestamp bookkeeping and preserve literal (0, 0),
// which the convenience helper interprets as "the window center".
void deliverMouse(QTest::MouseAction action, QPointer<QWindow> target, Qt::MouseButton button,
                  Qt::KeyboardModifiers modifiers, const QPoint& local, const QPoint& global) {
    using namespace QTestPrivate;
    auto send = [&](QEvent::Type type, Qt::MouseButton changed, int delay) {
        if (type == QEvent::MouseButtonPress || type == QEvent::MouseButtonRelease) {
            qtestMouseButtons.setFlag(changed, type == QEvent::MouseButtonPress);
        }
        QTest::lastMouseTimestamp += delay;
        if (target) {
            qt_handleMouseEvent(target, local, global, qtestMouseButtons, changed, type, modifiers, QTest::lastMouseTimestamp);
        }
    };
    if (action == QTest::MouseMove) {
        send(QEvent::MouseMove, Qt::NoButton, 1);
    } else if (action == QTest::MouseDClick) {
        for (int i = 0; i < 2; ++i) {
            send(QEvent::MouseButtonPress, button, 10);
            send(QEvent::MouseButtonRelease, button, 10);
        }
        QTest::lastMouseTimestamp += QApplication::doubleClickInterval() + 1;
    } else if (action == QTest::MousePress) {
        send(QEvent::MouseButtonPress, button, 1);
    } else if (action == QTest::MouseRelease) {
        send(QEvent::MouseButtonRelease, button, 1);
        QTest::lastMouseTimestamp += QApplication::doubleClickInterval() + 1;
    }
}

Input prepareMouseEvent(QTest::MouseAction action, Qt::MouseButton button) {
    // Existing popup helpers defensively release an already released button.
    // QTest would deliver another release anyway, potentially triggering the
    // action under the pointer in a newly opened menu.
    if (action == QTest::MouseRelease && !state.buttons.testFlag(button)) {
        return {};
    }
    QPointer<QWindow> target = mouseTarget();
    if (!target) {
        // The harness parks the pointer before the main window is ready.
        // Moving over the desktop is valid; clicking outside UGENE is not.
        if (action == QTest::MouseMove) {
            return {};
        }
        return {QString("Qt input driver: no application window at (%1, %2)").arg(state.position.x()).arg(state.position.y()), {}};
    }
    if (!QGuiApplication::allWindows().contains(target)) {
        return {"Qt input driver: mouse target is not an application window", {}};
    }
    const QPoint global = state.position;
    const QPoint local = target->mapFromGlobal(global);
    if (qEnvironmentVariableIsSet("UGENE_QT_INPUT_TRACE")) {
        qInfo() << "Qt input" << action << button << "requested" << state.position
                << "cursor" << QCursor::pos() << "target" << target
                << "widget" << QApplication::widgetAt(state.position)
                << "focus" << QApplication::focusWidget()
                << "appState" << QGuiApplication::applicationState() << "windowActive" << target->isActive();
        auto hit = QApplication::widgetAt(state.position);
        auto view = hit ? qobject_cast<QAbstractItemView*>(hit->parentWidget()) : nullptr;
        if (view && hit == view->viewport()) {
            const QPoint position = hit->mapFromGlobal(state.position);
            const QModelIndex index = view->indexAt(position);
            qInfo() << "Qt item input" << action << "position" << position << "index" << index
                    << "text" << index.data() << "parent" << index.parent()
                    << "selected" << view->selectionModel()->isSelected(index)
                    << "modifiers" << state.modifiers << "buttons" << state.buttons;
        }
    }
    const auto modifiers = state.modifiers;
    if (action == QTest::MousePress) {
        // QTest bypasses the window manager. Reproduce the activation that
        // normally precedes a click, including restoring focus after a popup.
        if (QApplication::activePopupWidget() == nullptr) {
            for (auto widget : QApplication::topLevelWidgets()) {
                if (widgetWindow(widget) == target) {
                    QApplication::setActiveWindow(widget);
                    break;
                }
            }
        }
        state.buttons |= button;
        state.mouseWindow = target;
    } else if (action == QTest::MouseRelease) {
        state.buttons &= ~Qt::MouseButtons(button);
        if (state.buttons == Qt::NoButton) {
            state.mouseWindow.clear();
        }
    }
    return {{}, [=] {
        if (state.drag && (action == QTest::MouseMove || action == QTest::MouseRelease)) {
            sendDragEvent(global, action == QTest::MouseRelease);
        }
        if (target) {
            // QWindow delivery exercises Qt's normal widget routing, grabs
            // and double-click recognition. Unlike mouseMove(), this helper
            // also carries held modifiers on drag/move events.
            deliverMouse(action, target, button, modifiers, local, global);
        }
    }};
}

bool mouseEvent(QTest::MouseAction action, Qt::MouseButton button) {
    return dispatch([=] { return prepareMouseEvent(action, button); });
}

void deliverKey(QWindow* target, bool press, Qt::Key key, Qt::KeyboardModifiers modifiers, const QString& text) {
    // Use the QWindow input primitive declared by Qt Test. Its convenience
    // wrapper calls processEvents() after delivery, which would introduce a
    // nested event loop inside our queued GUI callback and prematurely run
    // unrelated timers/tasks. Normal event processing resumes when we return.
    qt_handleKeyEvent(target, press ? QEvent::KeyPress : QEvent::KeyRelease, key, modifiers, text, false, 1);
}

bool sendKey(bool press, Qt::Key key, const QString& text, Qt::KeyboardModifiers modifiers) {
    return dispatch([=]() -> Input {
        QPointer<QWindow> target = keyTarget();
        if (!target) {
            return {"Qt input driver: no focused application window for keyboard input", {}};
        }
        if (!QGuiApplication::allWindows().contains(target)) {
            return {"Qt input driver: keyboard target is not an application window", {}};
        }
        const auto ownModifier = modifierFor(key);
        const auto eventModifiers = state.modifiers | modifiers;
        if (press) {
            state.keys.insert(key);
            state.modifiers |= ownModifier;
        } else {
            state.keys.remove(key);
            state.modifiers &= ~Qt::KeyboardModifiers(ownModifier);
        }
        const auto flags = ownModifier == Qt::NoModifier ? eventModifiers : state.modifiers;
        const auto heldModifiers = state.modifiers;
        const auto temporaryModifiers = modifiers & ~heldModifiers;
        QString eventText = text;
        Qt::Key eventKey = key;
        if (flags.testFlag(Qt::ShiftModifier)) {
            eventText = text.toUpper();
            // Match the US layout used by the harness, including explicitly
            // held Shift: Shift+8 must type '*', not '8'.
            const QString unshifted = QStringLiteral("`1234567890-=[]\\;',./");
            const QString shifted = QStringLiteral("~!@#$%^&*()_+{}|:\"<>?");
            const int index = text.size() == 1 ? unshifted.indexOf(text.at(0)) : -1;
            if (index >= 0) {
                eventText = shifted.mid(index, 1);
                eventKey = static_cast<Qt::Key>(eventText.at(0).unicode());
            }
        }
        return {{}, [=] {
            // Preserve explicitly held modifiers across keyClick(..., modifiers).
            // The QTest convenience helpers release every supplied modifier.
            if (press) {
                for (auto modKey : {Qt::Key_Shift, Qt::Key_Control, Qt::Key_Alt, Qt::Key_Meta}) {
                    if (target && temporaryModifiers.testFlag(modifierFor(modKey))) {
                        deliverKey(target, true, modKey, flags, {});
                    }
                }
            }
            if (target) {
                deliverKey(target, press, eventKey, flags, eventText);
            }
            if (!press) {
                auto remaining = flags;
                for (auto modKey : {Qt::Key_Meta, Qt::Key_Alt, Qt::Key_Control, Qt::Key_Shift}) {
                    if (target && temporaryModifiers.testFlag(modifierFor(modKey))) {
                        remaining &= ~Qt::KeyboardModifiers(modifierFor(modKey));
                        deliverKey(target, false, modKey, remaining, {});
                    }
                }
            }
        }};
    });
}

}  // namespace

bool GTQtInputDriver::isEnabled() {
#ifdef Q_OS_DARWIN
    static const bool enabled = [] {
        const auto backend = qgetenv("UGENE_GUI_TEST_INPUT_DRIVER");
        if (!backend.isEmpty() && backend != "qt") {
            qWarning() << "Ignoring unsupported macOS input backend:" << backend;
        }
        qInfo("QSpec input backend: Qt Test (macOS only mode; global input disabled)");
        return true;
    }();
    return enabled;
#else
    return false;
#endif
}

bool GTQtInputDriver::moveTo(const QPoint& position) {
    bool accepted = dispatch([=]() -> Input {
        if (QGuiApplication::screenAt(position) == nullptr) {
            return {QString("Qt input driver: position is outside all screens: %1, %2").arg(position.x()).arg(position.y()), {}};
        }
        state.position = position;
        // UGENE and existing tests read QCursor::pos(). Cocoa's QCursor::setPos
        // posts a native mouse event, which requires Accessibility permission
        // and can race with Qt Test delivery. Warp only the cursor; all input
        // events are still delivered in-process through Qt Test.
#ifdef Q_OS_DARWIN
        if (QGuiApplication::platformName() == "cocoa") {
            auto result = CGWarpMouseCursorPosition(CGPointMake(position.x(), position.y()));
            if (result != kCGErrorSuccess) {
                return {"Qt input driver: could not synchronize the system cursor", {}};
            }
        } else
#endif
        {
            QCursor::setPos(position);
        }
        return {};
    });
    if (!accepted) return false;
#ifdef Q_OS_DARWIN
    if (QGuiApplication::platformName() == "cocoa") {
        // Quartz may acknowledge a warp before Qt sees the new cursor position.
        // Poll in separate GUI callbacks so the event loop remains responsive.
        bool synchronized = false;
        for (int attempt = 0; attempt < 10 && !synchronized; ++attempt) {
            auto observed = std::make_shared<bool>(false);
            if (!dispatch([=]() -> Input {
                    *observed = QCursor::pos() == position;
                    return {};
                })) return false;
            synchronized = *observed;
        }
        DRIVER_CHECK(synchronized, "Qt input driver: system cursor did not reach the requested position");
    }
#endif
    return mouseEvent(QTest::MouseMove, Qt::NoButton);
}

// Resolve geometry again after hover/layout events. Validation and press are
// one GUI callback: no unrelated layout change can intervene between them.
static bool clickWidgetImpl(QWidget* widget, Qt::MouseButton button, const QPoint& point,
                            const std::function<QRect()>& targetArea = {}, bool doubleClick = false) {
    DRIVER_CHECK(QThread::currentThread() != qApp->thread(), "Widget click must run on the test thread");
    QPointer<QWidget> target(widget);
    struct Attempt { QPoint position; bool pressed = false; };
    bool moved = false;
    for (int attempt = 0; attempt < 10; ++attempt) {
        auto result = std::make_shared<Attempt>();
        bool accepted = dispatch([=]() -> Input {
            if (!target || !target->isVisible()) {
                return {"Qt input driver: click target was destroyed or hidden", {}};
            }
            QRect visible(target->mapToGlobal(QPoint()), target->size());
            for (auto parent = target->isWindow() ? nullptr : target->parentWidget(); parent;
                 parent = parent->isWindow() ? nullptr : parent->parentWidget()) {
                visible &= QRect(parent->mapToGlobal(QPoint()), parent->size());
            }
            if (targetArea) visible &= targetArea();
            if (visible.isEmpty()) {
                QString details;
                for (auto current = target.data(); current; current = current->isWindow() ? nullptr : current->parentWidget()) {
                    const QRect rect(current->mapToGlobal(QPoint()), current->size());
                    details += QString(" %1 '%2' [%3,%4 %5x%6]")
                                   .arg(current->metaObject()->className(), current->objectName())
                                   .arg(rect.x()).arg(rect.y()).arg(rect.width()).arg(rect.height());
                }
                if (targetArea) {
                    const QRect rect = targetArea();
                    details += QString(" item=[%1,%2 %3x%4]").arg(rect.x()).arg(rect.y()).arg(rect.width()).arg(rect.height());
                }
                return {"Qt input driver: click target has no visible area:" + details, {}};
            }
            QPoint position = point.isNull() ? visible.center() : target->mapToGlobal(point);
            if (point.isNull() && target->objectName().contains("ADV_single_sequence_widget")) position += QPoint(0, 8);
            if (!visible.contains(position)) {
                return {QString("Qt input driver: click point is clipped: %1 '%2', local=(%3,%4), global=(%5,%6), target=%7x%8, visible=[%9,%10 %11x%12]")
                            .arg(target->metaObject()->className(), target->objectName())
                            .arg(point.x()).arg(point.y()).arg(position.x()).arg(position.y())
                            .arg(target->width()).arg(target->height())
                            .arg(visible.x()).arg(visible.y()).arg(visible.width()).arg(visible.height()), {}};
            }
            result->position = position;
            if (!moved || state.position != position) return {};
            auto hit = QApplication::widgetAt(position);
            if (hit != target && (!hit || !target->isAncestorOf(hit))) {
                auto describe = [](QWidget* widget) {
                    if (!widget) return QStringLiteral("no widget");
                    const QRect rect(widget->mapToGlobal(QPoint()), widget->size());
                    return QString("%1 '%2' [%3,%4 %5x%6], window=%7 '%8'")
                        .arg(widget->metaObject()->className(), widget->objectName())
                        .arg(rect.x()).arg(rect.y()).arg(rect.width()).arg(rect.height())
                        .arg(widget->window()->metaObject()->className(), widget->window()->objectName());
                };
                return {QString("Qt input driver: click target %1 is covered by %2 at (%3,%4)")
                            .arg(describe(target), describe(hit)).arg(position.x()).arg(position.y()), {}};
            }
            Input input = prepareMouseEvent(doubleClick ? QTest::MouseDClick : QTest::MousePress, button);
            result->pressed = input.error.isEmpty();
            return input;
        });
        if (!accepted) return false;
        if (result->pressed) return doubleClick || GTQtInputDriver::release(button);
        if (!GTQtInputDriver::moveTo(result->position)) return false;
        moved = true;
    }
    DRIVER_CHECK(false, "Qt input driver: click target keeps moving; no press delivered");
}

bool GTQtInputDriver::clickWidget(QWidget* widget, Qt::MouseButton button, const QPoint& point) {
    return clickWidgetImpl(widget, button, point);
}

bool GTQtInputDriver::clickItemView(QAbstractItemView* itemView, const QPersistentModelIndex& modelIndex, Qt::MouseButton button, bool wholeRow, bool doubleClick) {
    DRIVER_CHECK(QThread::currentThread() != qApp->thread(), "Item click must run on the test thread");
    QPointer<QAbstractItemView> view(itemView);
    QPersistentModelIndex index(modelIndex);
    auto viewport = std::make_shared<QPointer<QWidget>>();
    bool accepted = dispatch([=]() -> Input {
        if (!view || !index.isValid()) return {"Qt input driver: item click target is invalid", {}};
        *viewport = view->viewport();
        return {};
    });
    if (!accepted) return false;
    return clickWidgetImpl(*viewport, button, {}, [=] {
        if (!view || !index.isValid()) return QRect();
        // Deferred tree layout/sorting can move the row after the caller's
        // scrollTo(). Reveal the persistent index again when resolving the
        // click geometry, including after hover events.
        view->scrollTo(index, QAbstractItemView::EnsureVisible);
        auto tree = wholeRow ? qobject_cast<QTreeWidget*>(view.data()) : nullptr;
        const QRect rect = tree ? tree->visualItemRect(tree->itemFromIndex(index)) : view->visualRect(index);
        return QRect(view->viewport()->mapToGlobal(rect.topLeft()), rect.size());
    }, doubleClick);
}

bool GTQtInputDriver::dragAndDrop(const QPoint& start, const QPoint& end) {
#ifdef Q_OS_DARWIN
    DRIVER_CHECK(QThread::currentThread() != qApp->thread(), "Native drag must be driven from the test thread");
    auto modifiers = std::make_shared<Qt::KeyboardModifiers>();
    bool prepared = dispatch([modifiers]() -> Input {
        *modifiers = state.modifiers;
        return {};
    });
    DRIVER_CHECK(prepared, "Could not prepare native drag");
    DRIVER_CHECK(moveTo(start), "Could not position the cursor at the native drag source");
    DRIVER_CHECK(qtNativeDragAndDrop(start, end, *modifiers), "Native drag failed");
    return moveTo(end);
#else
    Q_UNUSED(start);
    Q_UNUSED(end);
    return false;
#endif
}

bool GTQtInputDriver::press(Qt::MouseButton button) {
    DRIVER_CHECK(button == Qt::LeftButton || button == Qt::RightButton || button == Qt::MiddleButton, "Qt input driver: unsupported mouse button");
    return mouseEvent(QTest::MousePress, button);
}

bool GTQtInputDriver::release(Qt::MouseButton button) {
    DRIVER_CHECK(button == Qt::LeftButton || button == Qt::RightButton || button == Qt::MiddleButton, "Qt input driver: unsupported mouse button");
    return mouseEvent(QTest::MouseRelease, button);
}

bool GTQtInputDriver::doubleClick() {
    return mouseEvent(QTest::MouseDClick, Qt::LeftButton);
}

bool GTQtInputDriver::scroll(int value) {
    return dispatch([=]() -> Input {
        QPointer<QWindow> target = mouseTarget();
        if (!target) {
            return {"Qt input driver: no application window for scrolling", {}};
        }
        const QPoint global = state.position;
        const QPoint local = target->mapFromGlobal(global);
        const auto buttons = state.buttons;
        const auto modifiers = state.modifiers;
        return {{}, [=] {
            if (target) {
                // Qt Test has no public wheel helper. Deliver the corresponding
                // Qt event through the same window, with 120 units per notch.
                QWheelEvent event(local, global, {}, QPoint(0, value * 120), buttons, modifiers, Qt::NoScrollPhase, false);
                // Qt deliberately does not propagate non-spontaneous wheel
                // events to parent widgets. Use the same spontaneous delivery
                // as Qt Test input so nested scroll areas receive the wheel.
                GTGlobals::sendEvent(target, &event);
            }
        }};
    });
}

bool GTQtInputDriver::keyEvent(bool press, Qt::Key key, Qt::KeyboardModifiers modifiers) {
    DRIVER_CHECK(key != 0 && key != Qt::Key_unknown, "Qt input driver: invalid key");
    QString text;
    if (key >= Qt::Key_Space && key <= Qt::Key_AsciiTilde) {
        QChar ch(static_cast<ushort>(key));
        text = modifiers.testFlag(Qt::ShiftModifier) ? QString(ch) : QString(ch.toLower());
    } else if (key == Qt::Key_Return || key == Qt::Key_Enter) {
        text = "\r";
    } else if (key == Qt::Key_Tab) {
        text = "\t";
    }
    return sendKey(press, key, text, modifiers);
}

bool GTQtInputDriver::keyEvent(bool press, char key, Qt::KeyboardModifiers modifiers) {
    DRIVER_CHECK(key != 0, "Qt input driver: invalid character");
    // asciiToKey does not accept LF, but text input commonly contains it.
    if (key == '\n') {
        return keyEvent(press, Qt::Key_Return, modifiers);
    }
    QChar ch = QChar::fromLatin1(key);
    if (modifiers.testFlag(Qt::ShiftModifier)) {
        ch = ch.toUpper();
    }
    return sendKey(press, QTest::asciiToKey(key), QString(ch), modifiers);
}

void GTQtInputDriver::releaseButtons() {
    dispatch([]() -> Input {
        cancelDrag();
        const auto buttons = state.buttons;
        QPointer<QWindow> target = mouseTarget();
        const QPoint point = state.position;
        state.buttons = Qt::NoButton;
        state.mouseWindow.clear();
        return {{}, [=] {
            if (target) {
                for (auto button : {Qt::LeftButton, Qt::RightButton, Qt::MiddleButton}) {
                    if (buttons.testFlag(button)) {
                        deliverMouse(QTest::MouseRelease, target, button, Qt::NoModifier, target->mapFromGlobal(point), point);
                    }
                }
            }
        }};
    });
}

void GTQtInputDriver::releaseKeys() {
    dispatch([]() -> Input {
        const auto keys = state.keys;
        QPointer<QWindow> target = keyTarget();
        state.keys.clear();
        state.modifiers = Qt::NoModifier;
        return {{}, [=] {
            if (target) {
                for (auto key : keys) {
                    deliverKey(target, false, key, Qt::NoModifier, {});
                }
            }
        }};
    });
}

}  // namespace HI
