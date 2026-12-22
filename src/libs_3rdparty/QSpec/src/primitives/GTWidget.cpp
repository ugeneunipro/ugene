/**
 * UGENE - Integrated Bioinformatics Tools.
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

#include "primitives/GTWidget.h"

#include <QApplication>
#include <QDialogButtonBox>
#include <QDoubleSpinBox>
#include <QGuiApplication>
#include <QMdiArea>
#include <QPointer>
#include <QProgressBar>
#include <QScreen>
#include <QScrollArea>
#include <QScrollBar>
#include <QStyle>
#include <QTextBrowser>
#include <QToolBar>
#include <QToolButton>
#include <QWindow>

#include "drivers/GTMouseDriver.h"
#include "drivers/GTQtInputDriver.h"
#include "primitives/GTMenu.h"
#include "utils/GTThread.h"
#include "utils/GTUtilsText.h"

namespace HI {
#define GT_CLASS_NAME "GTWidget"

void GTWidget::click(QWidget* widget, Qt::MouseButton mouseButton, QPoint p) {
    GT_CHECK(widget != nullptr, "widget is NULL");

    if (p.isNull() && mouseButton == Qt::LeftButton && GTQtInputDriver::isEnabled()) {
        QPointer<QToolButton> extension;
        QPointer<QAction> overflowAction;
        GTThread::runInMainThread([&] {
            auto button = qobject_cast<QToolButton*>(widget);
            auto toolbar = button ? qobject_cast<QToolBar*>(button->parentWidget()) : nullptr;
            if (toolbar && toolbar->isVisible() && !button->isVisible() && button->defaultAction()) {
                auto candidate = toolbar->findChild<QToolButton*>("qt_toolbar_ext_button", Qt::FindDirectChildrenOnly);
                if (candidate && candidate->isVisible()) {
                    extension = candidate;
                    overflowAction = button->defaultAction();
                }
            }
        });
        if (extension && overflowAction) {
            // A hidden toolbar button is reachable through its overflow menu.
            // Exercise that UI instead of clicking an empty geometry at (0, 0).
            click(extension);
            bool buttonVisible = false;
            GTThread::runInMainThread([&] { buttonVisible = widget->isVisible(); });
            if (!buttonVisible) {
                auto menu = getActivePopupMenu();
                GT_CHECK(menu != nullptr && overflowAction, "Toolbar overflow action is unavailable");
                GTMenu::clickMenuItem(menu, overflowAction->text(), GTGlobals::UseMouse, true);
                GTThread::waitForMainThread();
                return;
            }
        }
    }

    bool revealScrolledWidget = GTQtInputDriver::isEnabled();
#ifdef Q_OS_WIN
    // A fully clipped native control otherwise yields the empty rectangle's
    // center (0, 0), opening the Windows system menu instead of the control.
    revealScrolledWidget = true;
#endif
    if (p.isNull() && revealScrolledWidget) {
        QPointer<QWidget> guardedWidget(widget);
        GTThread::runInMainThread([&] {
            GT_CHECK(guardedWidget, "Widget was destroyed before scrolling to it");
            // Reveal clipped controls before computing the click position.
            // Work from the innermost scroll area outwards for nested panels.
            for (auto parent = guardedWidget->parentWidget(); parent; parent = parent->parentWidget()) {
                auto scrollArea = qobject_cast<QScrollArea*>(parent);
                if (scrollArea && scrollArea->widget() && scrollArea->widget()->isAncestorOf(guardedWidget)) {
                    QRect targetRect(guardedWidget->mapTo(scrollArea->viewport(), QPoint()), guardedWidget->size());
                    if (!targetRect.intersects(scrollArea->viewport()->rect())) {
                        scrollArea->ensureWidgetVisible(guardedWidget);
                    }
                }
                if (parent->isWindow()) {
                    break;
                }
            }
        });
    }
    if (GTQtInputDriver::isEnabled()) {
        const bool clicked = GTQtInputDriver::clickWidget(widget, mouseButton, p);
        GT_CHECK(clicked, "Qt widget click failed");
        GTThread::waitForMainThread();
        return;
    }
    if (p.isNull()) {
        p = getWidgetVisibleCenter(widget);
        // TODO: this is a fast fix
        if (widget->objectName().contains("ADV_single_sequence_widget")) {
            p += QPoint(0, 8);
        }
    }
    QPoint globalPoint = widget->mapToGlobal(p);
    bool clickIsOk = GTMouseDriver::click(globalPoint, mouseButton);
    GT_CHECK(clickIsOk, QString("GTWidget::click Successfully clicked position: %1 %2").arg(globalPoint.x()).arg(globalPoint.y()));
    GTThread::waitForMainThread();
}

void GTWidget::moveToAndClick(const QPoint& point) {
    bool moveIsOk = GTMouseDriver::moveTo(point);
    GT_CHECK(moveIsOk, QString("GTWidget::moveToAndClick: move is OK: %1 %2").arg(point.x()).arg(point.y()));

    GTThread::waitForMainThread();

    bool clickIsOk = GTMouseDriver::click();
    GT_CHECK(clickIsOk, QString("GTWidget::moveToAndClick: click is OK"));
}

void GTWidget::setFocus(QWidget* w) {
    GT_CHECK(w != nullptr, "widget is NULL");
#ifdef Q_OS_DARWIN
    GTGlobals::sleep(300);
#endif
    GTWidget::click(w);
    if (!qobject_cast<QComboBox*>(w)) {
        for (int time = 0; time < 3000 && !w->hasFocus(); time += GT_OP_CHECK_MILLIS) {
            GTGlobals::sleep(GT_OP_CHECK_MILLIS);
        }
        if (!w->hasFocus()) {
            auto focusedWidget = QApplication::focusWidget();
            GT_FAIL(QString("Can't set focus on widget '%1', focused widget: %2")
                        .arg(w->objectName())
                        .arg(focusedWidget == nullptr ? QString("null") : focusedWidget->objectName()), );
        }
    }
}

QWidget* GTWidget::findWidget(const QString& objectName, QWidget* parentWidget, const GTGlobals::FindOptions& options) {
    CHECK_NO_OS_ERROR(nullptr);
    QPointer<QWidget> parentWidgetPtr(parentWidget);
    QWidget* widget = nullptr;
    for (int time = 0; time < GT_OP_WAIT_MILLIS && widget == nullptr; time += GT_OP_CHECK_MILLIS) {
        GTGlobals::sleep(time > 0 ? GT_OP_CHECK_MILLIS : 0);
        if (parentWidget != nullptr && parentWidgetPtr == nullptr) {
            break;  // Parent widget was removed while waiting.
        }
        QList<QWidget*> matchedWidgets = findChildren<QWidget>(parentWidget, [&objectName](QWidget* w) { return w->objectName() == objectName; });
        GT_CHECK_RESULT(matchedWidgets.size() < 2, QString("There are %1 widgets with name '%2'").arg(matchedWidgets.size()).arg(objectName), nullptr);
        widget = matchedWidgets.isEmpty() ? nullptr : matchedWidgets[0];
        if (!options.failIfNotFound) {
            break;
        }
    }
    if (options.failIfNotFound) {
        GT_CHECK_RESULT(widget != nullptr, QString("Widget '%1' not found").arg(objectName), nullptr);
    }
    return widget;
}

QRadioButton* GTWidget::findRadioButton(const QString& widgetName, QWidget* parentWidget, const GTGlobals::FindOptions& options) {
    return findExactWidget<QRadioButton*>(widgetName, parentWidget, options);
}

QGroupBox* GTWidget::findGroupBox(const QString& widgetName, QWidget* parentWidget, const GTGlobals::FindOptions& options) {
    return findExactWidget<QGroupBox*>(widgetName, parentWidget, options);
}

QLineEdit* GTWidget::findLineEdit(const QString& widgetName, QWidget* parentWidget, const GTGlobals::FindOptions& options) {
    return findExactWidget<QLineEdit*>(widgetName, parentWidget, options);
}

QTreeView* GTWidget::findTreeView(const QString& widgetName, QWidget* parentWidget, const GTGlobals::FindOptions& options) {
    return findExactWidget<QTreeView*>(widgetName, parentWidget, options);
}

QTextEdit* GTWidget::findTextEdit(const QString& widgetName, QWidget* parentWidget, const GTGlobals::FindOptions& options) {
    return findExactWidget<QTextEdit*>(widgetName, parentWidget, options);
}

QTableWidget* GTWidget::findTableWidget(const QString& widgetName, QWidget* parentWidget, const GTGlobals::FindOptions& options) {
    return findExactWidget<QTableWidget*>(widgetName, parentWidget, options);
}

QTabWidget* GTWidget::findTabWidget(const QString& widgetName, QWidget* parentWidget, const GTGlobals::FindOptions& options) {
    return findExactWidget<QTabWidget*>(widgetName, parentWidget, options);
}

QPlainTextEdit* GTWidget::findPlainTextEdit(const QString& widgetName, QWidget* parentWidget, const GTGlobals::FindOptions& options) {
    return findExactWidget<QPlainTextEdit*>(widgetName, parentWidget, options);
}

QCheckBox* GTWidget::findCheckBox(const QString& widgetName, QWidget* parentWidget, const GTGlobals::FindOptions& options) {
    return findExactWidget<QCheckBox*>(widgetName, parentWidget, options);
}

QComboBox* GTWidget::findComboBox(const QString& widgetName, QWidget* parentWidget, const GTGlobals::FindOptions& options) {
    return findExactWidget<QComboBox*>(widgetName, parentWidget, options);
}

QSpinBox* GTWidget::findSpinBox(const QString& widgetName, QWidget* parentWidget, const GTGlobals::FindOptions& options) {
    return findExactWidget<QSpinBox*>(widgetName, parentWidget, options);
}

QDoubleSpinBox* GTWidget::findDoubleSpinBox(const QString& widgetName, QWidget* parentWidget, const GTGlobals::FindOptions& options) {
    return findExactWidget<QDoubleSpinBox*>(widgetName, parentWidget, options);
}

QToolButton* GTWidget::findToolButton(const QString& widgetName, QWidget* parentWidget, const GTGlobals::FindOptions& options) {
    return findExactWidget<QToolButton*>(widgetName, parentWidget, options);
}

QToolBar* GTWidget::findToolBar(const QString& widgetName, QWidget* parentWidget, const GTGlobals::FindOptions& options) {
    return findExactWidget<QToolBar*>(widgetName, parentWidget, options);
}

QScrollBar* GTWidget::findScrollBar(const QString& widgetName, QWidget* parentWidget, const GTGlobals::FindOptions& options) {
    return findExactWidget<QScrollBar*>(widgetName, parentWidget, options);
}

QTreeWidget* GTWidget::findTreeWidget(const QString& widgetName, QWidget* parentWidget, const GTGlobals::FindOptions& options) {
    return findExactWidget<QTreeWidget*>(widgetName, parentWidget, options);
}

QListWidget* GTWidget::findListWidget(const QString& widgetName, QWidget* parentWidget, const GTGlobals::FindOptions& options) {
    return findExactWidget<QListWidget*>(widgetName, parentWidget, options);
}

QGraphicsView* GTWidget::findGraphicsView(const QString& widgetName, QWidget* parentWidget, const GTGlobals::FindOptions& options) {
    return findExactWidget<QGraphicsView*>(widgetName, parentWidget, options);
}

QMenu* GTWidget::findMenuWidget(const QString& widgetName, QWidget* parentWidget, const GTGlobals::FindOptions& options) {
    return findExactWidget<QMenu*>(widgetName, parentWidget, options);
}

QPushButton* GTWidget::findPushButton(const QString& widgetName, QWidget* parentWidget, const GTGlobals::FindOptions& options) {
    return findExactWidget<QPushButton*>(widgetName, parentWidget, options);
}

QSlider* GTWidget::findSlider(const QString& widgetName, QWidget* parentWidget, const GTGlobals::FindOptions& options) {
    return findExactWidget<QSlider*>(widgetName, parentWidget, options);
}

QSplitter* GTWidget::findSplitter(const QString& widgetName, QWidget* parentWidget, const GTGlobals::FindOptions& options) {
    return findExactWidget<QSplitter*>(widgetName, parentWidget, options);
}

QLabel* GTWidget::findLabel(const QString& widgetName, QWidget* parentWidget, const GTGlobals::FindOptions& options) {
    return findExactWidget<QLabel*>(widgetName, parentWidget, options);
}

QMdiArea* GTWidget::findMdiArea(const QString& widgetName, QWidget* parentWidget, const GTGlobals::FindOptions& options) {
    return findExactWidget<QMdiArea*>(widgetName, parentWidget, options);
}

QScrollArea* GTWidget::findScrollArea(const QString& widgetName, QWidget* parentWidget, const GTGlobals::FindOptions& options) {
    return findExactWidget<QScrollArea*>(widgetName, parentWidget, options);
}

QTextBrowser* GTWidget::findTextBrowser(const QString& widgetName, QWidget* parentWidget, const GTGlobals::FindOptions& options) {
    return findExactWidget<QTextBrowser*>(widgetName, parentWidget, options);
}

QTableView* GTWidget::findTableView(const QString& widgetName, QWidget* parentWidget, const GTGlobals::FindOptions& options) {
    return findExactWidget<QTableView*>(widgetName, parentWidget, options);
}

QDialogButtonBox* GTWidget::findDialogButtonBox(const QString& widgetName, QWidget* parentWidget, const GTGlobals::FindOptions& options) {
    return findExactWidget<QDialogButtonBox*>(widgetName, parentWidget, options);
}

QProgressBar* GTWidget::findProgressBar(const QString& widgetName, QWidget* parentWidget, const GTGlobals::FindOptions& options) {
    return findExactWidget<QProgressBar*>(widgetName, parentWidget, options);
}

QPoint GTWidget::getWidgetCenter(QWidget* widget) {
    GT_CHECK_RESULT(widget != nullptr, "getWidgetCenter: widget is null!", {});
    return widget->mapToGlobal(widget->rect().center());
}

QPoint GTWidget::getWidgetVisibleCenter(QWidget* widget) {
    GT_CHECK_RESULT(widget != nullptr, "getWidgetVisibleCenter: widget is null!", {});
    return widget->mapFromGlobal(getWidgetVisibleCenterGlobal(widget));
}

QPoint GTWidget::getWidgetVisibleCenterGlobal(QWidget* widget) {
    GT_CHECK_RESULT(widget != nullptr, "getWidgetVisibleCenterGlobal: widget is null!", {});
    if (!GTQtInputDriver::isEnabled()) {
        // Preserve native-driver geometry semantics on Windows and Linux.
        QRect rect = widget->rect();
        QRect visibleRect(widget->mapToGlobal(rect.topLeft()), rect.size());
        QWidget* parent = widget->isWindow() ? nullptr : widget->parentWidget();
        while (parent) {
            QRect parentRect(parent->mapToGlobal(parent->rect().topLeft()), parent->rect().size());
            visibleRect = visibleRect.intersected(parentRect);
            if (parent->isWindow()) {
                break;
            }
            parent = parent->parentWidget();
        }
        return visibleRect.center();
    }
    QPoint result;
    QPointer<QWidget> guardedWidget(widget);
    GTThread::runInMainThread([&] {
        GT_CHECK(!guardedWidget.isNull(), "Widget was destroyed before reading its geometry");
        QRect rect = guardedWidget->rect();
        QRect visibleRect(guardedWidget->mapToGlobal(rect.topLeft()), rect.size());
        QWidget* parent = guardedWidget->isWindow() ? nullptr : guardedWidget->parentWidget();
        while (parent) {
            QRect parentRect(parent->mapToGlobal(QPoint()), parent->size());
            visibleRect = visibleRect.intersected(parentRect);
            if (parent->isWindow()) {
                break;
            }
            parent = parent->parentWidget();
        }
        if (visibleRect.isEmpty()) {
            for (QWidget* current = guardedWidget; current; current = current->isWindow() ? nullptr : current->parentWidget()) {
                qInfo() << "Empty click geometry:" << current << current->geometry() << "visible" << current->isVisible();
            }
        }
        GT_CHECK(!visibleRect.isEmpty(), QString("Widget '%1' has no visible area to click").arg(guardedWidget->objectName()));
        result = visibleRect.center();
    });
    return result;
}

QAbstractButton* GTWidget::findButtonByText(const QString& text, QWidget* parentWidget, const GTGlobals::FindOptions& options) {
    QList<QAbstractButton*> resultButtonList;
    for (int time = 0; time < GT_OP_WAIT_MILLIS && resultButtonList.isEmpty(); time += GT_OP_CHECK_MILLIS) {
        GTGlobals::sleep(time > 0 ? GT_OP_CHECK_MILLIS : 0);
        resultButtonList = findChildren<QAbstractButton>(
            parentWidget,
            [text](auto button) { return button->text().contains(text, Qt::CaseInsensitive); });
        if (!options.failIfNotFound) {
            break;
        }
    }
    GT_CHECK_RESULT(resultButtonList.size() <= 1, QString("There are %1 buttons with text '%2'").arg(resultButtonList.size()).arg(text), nullptr);
    if (options.failIfNotFound) {
        GT_CHECK_RESULT(!resultButtonList.isEmpty(), QString("Button with the text <%1> is not found").arg(text), nullptr);
    }
    return resultButtonList.isEmpty() ? nullptr : resultButtonList.first();
}

QList<QLabel*> GTWidget::findLabelByText(const QString& text, QWidget* parentWidget, const GTGlobals::FindOptions& options) {
    for (int time = 0; time < GT_OP_WAIT_MILLIS; time += GT_OP_CHECK_MILLIS) {
        GTGlobals::sleep(time > 0 ? GT_OP_CHECK_MILLIS : 0);
        QList<QLabel*> resultLabelList = findChildren<QLabel>(parentWidget, [text](auto label) { return label->text().contains(text, Qt::CaseInsensitive); });
        if (!options.failIfNotFound || !resultLabelList.isEmpty()) {
            return resultLabelList;
        }
    }
    GT_FAIL(QString("Label with text <%1> not found").arg(text), {});
    return {};
}

void GTWidget::close(QWidget* widget) {
    GT_CHECK(widget != nullptr, "Widget is NULL");

    class Scenario : public CustomScenario {
    public:
        Scenario(QWidget* _widget)
            : widget(_widget) {
        }

        void run() override {
            // The widget may already be destroyed by the time this runs: runInMainThread() dispatches
            // via a blocking queued connection, and a concurrently processed deleteLater() (e.g. from
            // another widget's close() cascading, or the widget closing itself) can free it first.
            if (!widget.isNull()) {
                widget->close();
            }
        }

    private:
        QPointer<QWidget> widget;
    };
    GTThread::runInMainThread(new Scenario(widget));
    // Let the close event return before processing more GUI events.
    GTThread::waitForMainThread();
}

void GTWidget::showMaximized(QWidget* widget) {
    class ShowMaximizedScenario : public CustomScenario {
    public:
        ShowMaximizedScenario(QWidget* w)
            : widget(w) {
        }
        void run() override {
            widget->setWindowState(Qt::WindowActive);
            widget->showMaximized();
        }
        QWidget* widget;
    };
    GTThread::runInMainThread(new ShowMaximizedScenario(widget));
    GTGlobals::sleep(1000);  // Wait for OS to complete the op.
}

void GTWidget::showMinimized(QWidget* widget) {
    class ShowMinimizedScenario : public CustomScenario {
    public:
        ShowMinimizedScenario(QWidget* w)
            : widget(w) {
        }
        void run() override {
            widget->showMinimized();
        }
        QWidget* widget;
    };
    GTThread::runInMainThread(new ShowMinimizedScenario(widget));
    GTGlobals::sleep(1000);  // Wait for OS to complete the op.
}

void GTWidget::showNormal(QWidget* widget) {
    GT_CHECK(widget != nullptr, "Widget is NULL");

    class Scenario : public CustomScenario {
    public:
        Scenario(QWidget* widget)
            : widget(widget) {
        }

        void run() override {
            CHECK_SET_ERR(widget != nullptr, "Widget is NULL");
            widget->showNormal();
            GTGlobals::sleep(100);
        }

    private:
        QWidget* widget;
    };

    GTThread::runInMainThread(new Scenario(widget));
}

QColor GTWidget::getColor(QWidget* widget, const QPoint& point) {
    GT_CHECK_RESULT(widget != nullptr, "Widget is NULL", QColor());
    return {getImage(widget).pixel(point)};
}

QImage GTWidget::getImage(QWidget* widget) {
    GT_CHECK_RESULT(widget != nullptr, "Widget is NULL", QImage());

    class GrabImageScenario : public CustomScenario {
    public:
        GrabImageScenario(QWidget* _widget, QImage& _image)
            : widget(_widget), image(_image) {
        }

        void run() override {
            CHECK_SET_ERR(widget != nullptr, "Widget to grab is NULL");
            QPixmap pixmap = widget->grab(widget->rect());
            image = pixmap.toImage();
            double ratio = ((QGuiApplication*)QGuiApplication::instance())->devicePixelRatio();
            if (ratio != 1 && ratio > 0) {
                image = image.scaled(qRound(image.width() / ratio), qRound(image.height() / ratio));
            }
        }

        QWidget* widget;
        QImage& image;
    };

    QImage image;
    GTThread::runInMainThread(new GrabImageScenario(widget, image));
    return image;
}

QImage GTWidget::createSubImage(const QImage& image, const QRect& rect) {
#ifdef _DEBUG
    if (!image.rect().contains(rect))
#endif
        GT_CHECK_RESULT(image.rect().contains(rect), "Invalid sub-image rect: " + GTUtilsText::rectToString(rect), QImage());
    int offset = rect.x() * image.depth() / 8 + rect.y() * image.bytesPerLine();
    return QImage(image.bits() + offset, rect.width(), rect.height(), image.bytesPerLine(), image.format());
}

bool GTWidget::hasSingleFillColor(const QImage& image, const QColor& color) {
    for (int x = 0; x < image.width(); x++) {
        for (int y = 0; y < image.height(); y++) {
            QColor pixelColor = image.pixel(x, y);
            if (pixelColor != color) {
                return false;
            }
        }
    }
    return true;
}

QSet<QRgb> GTWidget::countColors(const QImage& image, int maxColors) {
    QSet<QRgb> colorSet;
    for (int i = 0; i < image.width() && colorSet.size() < maxColors; i++) {
        for (int j = 0; j < image.height(); j++) {
            colorSet << image.pixel(i, j);
        }
    }
    return colorSet;
}

bool GTWidget::hasPixelWithColor(QWidget* widget, const QColor& expectedColor) {
    QImage image = getImage(widget);
    return hasPixelWithColor(image, expectedColor);
}

bool GTWidget::hasPixelWithColor(const QImage& image, const QColor& expectedColor) {
    for (int x = 0; x < image.width(); x++) {
        for (int y = 0; y < image.height(); y++) {
            QColor pixelColor = image.pixel(x, y);
            if (pixelColor == expectedColor) {
                return true;
            }
        }
    }
    return false;
}

void GTWidget::clickLabelLink(QWidget* label, int step, int indent) {
    QRect r = label->rect();

    int left = r.left();
    int right = r.right();
    int top = r.top() + indent;
    int bottom = r.bottom();
    for (int i = left; i < right; i += step) {
        for (int j = top; j < bottom; j += step) {
            GTMouseDriver::moveTo(label->mapToGlobal(QPoint(i, j)));
            if (label->cursor().shape() == Qt::PointingHandCursor) {
                GTGlobals::sleep(500);
                GTMouseDriver::click();
                return;
            }
        }
    }
    GT_FAIL("label does not contain link", );
}

void GTWidget::clickWindowTitle(QWidget* window) {
    GT_CHECK(window != nullptr, "Window is NULL");

    QStyleOptionTitleBar opt;
    opt.initFrom(window);
    const QRect titleLabelRect = window->style()->subControlRect(QStyle::CC_TitleBar, &opt, QStyle::SC_TitleBarLabel);
    GTMouseDriver::moveTo(getWidgetGlobalTopLeftPoint(window) + titleLabelRect.center());
    GTMouseDriver::click();
}

void GTWidget::resizeWidget(QWidget* widget, const QSize& size) {
    GT_CHECK(widget != nullptr, "Widget is NULL");

    QScreen* screen = QGuiApplication::primaryScreen();
    GT_CHECK(screen, "No primary screen available");
    QRect displayRect = screen->geometry();
    GT_CHECK((displayRect.width() >= size.width()) && (displayRect.height() >= size.height()), "Specified the size larger than the size of the screen");

    if (GTQtInputDriver::isEnabled()) {
        // Window decorations belong to the window manager, outside Qt Test's
        // event routing. Resize through Qt and let normal resize/layout events run.
        QPointer<QWidget> guardedWidget(widget);
        QSize expectedSize;
        GTThread::runInMainThread([&] {
            GT_CHECK(!guardedWidget.isNull(), "Widget was destroyed before resize");
            expectedSize = size.expandedTo(guardedWidget->minimumSize()).boundedTo(guardedWidget->maximumSize());
            guardedWidget->resize(size);
        });
        GTThread::waitForMainThread();
        GTThread::runInMainThread([&] {
            GT_CHECK(!guardedWidget.isNull(), "Widget was destroyed during resize");
            GT_CHECK(guardedWidget->size() == expectedSize, "Widget did not reach the requested size");
        });
        return;
    }

    bool isRequiredPositionFound = false;
    QSize oldSize = widget->size();

    QPoint topLeftPos = getWidgetGlobalTopLeftPoint(widget) + QPoint(5, 5);
    for (int i = 0; i < 5; i++) {
        GTMouseDriver::moveTo(topLeftPos);
        QPoint newTopLeftPos = topLeftPos + QPoint(widget->frameGeometry().width() - 1, widget->frameGeometry().height() - 1) - QPoint(size.width(), size.height());
        GTMouseDriver::dragAndDrop(topLeftPos, newTopLeftPos);
        if (widget->size() != oldSize) {
            isRequiredPositionFound = true;
            break;
        } else {
            topLeftPos -= QPoint(1, 1);
        }
    }
    GT_CHECK(isRequiredPositionFound, "Required mouse position to start window resize was not found");
    GTGlobals::sleep(1000);
}

QPoint GTWidget::getWidgetGlobalTopLeftPoint(QWidget* widget) {
    GT_CHECK_RESULT(widget != nullptr, "Widget is NULL", QPoint());
    return (widget->isWindow() ? widget->pos() : widget->parentWidget()->mapToGlobal(QPoint(0, 0)));
}

QWidget* GTWidget::getActiveModalWidget() {
    QWidget* modalWidget = nullptr;
    for (int time = 0; time < GT_OP_WAIT_MILLIS && modalWidget == nullptr; time += GT_OP_CHECK_MILLIS) {
        GTGlobals::sleep(time > 0 ? GT_OP_CHECK_MILLIS : 0);
        modalWidget = QApplication::activeModalWidget();
    }
    GT_CHECK_RESULT(modalWidget != nullptr, "Active modal widget is NULL", nullptr);
    return modalWidget;
}

QMenu* GTWidget::getActivePopupMenu() {
    QMenu* popupWidget = nullptr;
    for (int time = 0; time < GT_OP_WAIT_MILLIS && popupWidget == nullptr; time += GT_OP_CHECK_MILLIS) {
        GTGlobals::sleep(time > 0 ? GT_OP_CHECK_MILLIS : 0);
        popupWidget = qobject_cast<QMenu*>(QApplication::activePopupWidget());
    }
    GT_CHECK_RESULT(popupWidget != nullptr, "Active popup menu is NULL", nullptr);
    return popupWidget;
}

void GTWidget::checkEnabled(QWidget* widget, bool expectedEnabledState) {
    GT_CHECK(widget != nullptr, "Widget is NULL");
    GT_CHECK(widget->isVisible(), "Widget is not visible: " + widget->objectName());
    bool actualEnabledState = widget->isEnabled();
    for (int time = 0; time < GT_OP_WAIT_MILLIS && actualEnabledState != expectedEnabledState; time += GT_OP_CHECK_MILLIS) {
        GTGlobals::sleep(GT_OP_CHECK_MILLIS);
        actualEnabledState = widget->isEnabled();
    }
    GT_CHECK(actualEnabledState == expectedEnabledState,
             QString("Widget state is incorrect: expected '%1', got '%2', widget name: ")
                 .arg(expectedEnabledState ? "enabled" : "disabled")
                 .arg(actualEnabledState ? "enabled" : "disabled")
                 .arg(widget->objectName()));
}

void GTWidget::checkEnabled(const QString& widgetName, bool expectedEnabledState, QWidget* parent) {
    checkEnabled(GTWidget::findWidget(widgetName, parent), expectedEnabledState);
}

void GTWidget::scrollToIndex(QAbstractItemView* itemView, const QModelIndex& index) {
    GT_CHECK(itemView != nullptr, "ItemView is nullptr");
    GT_CHECK(index.isValid(), "Model index is invalid");

    // Find cell. TODO: scroll to parameter by mouse/keyboard?
    class MainThreadActionScroll : public CustomScenario {
    public:
        MainThreadActionScroll(QAbstractItemView* _itemView, const QModelIndex& _index)
            : itemView(_itemView), index(_index) {
        }
        void run() override {
            itemView->scrollTo(index);
        }
        QAbstractItemView* itemView = nullptr;
        QModelIndex index;
    };
    GTThread::runInMainThread(new MainThreadActionScroll(itemView, index));
    GTThread::waitForMainThread();
}

#undef GT_CLASS_NAME

}  // namespace HI
