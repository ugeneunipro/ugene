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
#include <QElapsedTimer>
#include <QMouseEvent>
#include <QScopeGuard>
#include <QWidget>
#include <atomic>
#include <memory>
#import <AppKit/AppKit.h>
#import <ApplicationServices/ApplicationServices.h>

#include "GTGlobals.h"
#include "utils/GTThread.h"

namespace HI {
#define GT_CLASS_NAME "GTQtNativeDrag"

namespace {
struct DragProgress {
    std::atomic<bool> pressed{false};
    std::atomic<bool> entered{false};
    std::atomic<bool> ended{false};
    std::atomic<bool> releasePosted{false};
    std::atomic<bool> endedEarly{false};
    std::atomic<int> endX{0};
    std::atomic<int> endY{0};
};

class DragObserver : public QObject {
public:
    explicit DragObserver(const std::shared_ptr<DragProgress>& progress)
        : QObject(qApp), progress(progress) {
        qApp->installEventFilter(this);
    }

    bool eventFilter(QObject*, QEvent* event) override {
        if (event->type() == QEvent::DragEnter) {
            progress->entered.store(true);
        } else if (event->type() == QEvent::MouseButtonPress) {
            if (static_cast<QMouseEvent*>(event)->button() == Qt::LeftButton) {
                progress->pressed.store(true);
            }
        } else if (event->type() == QEvent::MouseButtonRelease) {
            auto mouse = static_cast<QMouseEvent*>(event);
            // Cocoa sends this synthetic release when its drag session ends.
            // A rejected drop after our release is legitimate; cancellation
            // before our release means that the remaining moves cannot drop.
            if (mouse->button() == Qt::NoButton) {
                if (!progress->releasePosted.load()) {
                    const QPoint position = mouse->globalPosition().toPoint();
                    progress->endX.store(position.x());
                    progress->endY.store(position.y());
                    progress->endedEarly.store(true);
                }
                progress->ended.store(true);
            }
        }
        return false;
    }

private:
    const std::shared_ptr<DragProgress> progress;
};

bool waitForNativeEventLoop() {
    // Qt queued callbacks and NSEvent local monitors are not serviced by all
    // AppKit drag loops. A common-mode CFRunLoop block also runs during native
    // tracking, and stops the sender racing ahead while the GUI is busy.
    auto ready = std::make_shared<std::atomic<bool>>(false);
    CFRunLoopPerformBlock(CFRunLoopGetMain(), kCFRunLoopCommonModes, ^{ ready->store(true); });
    CFRunLoopWakeUp(CFRunLoopGetMain());
    QElapsedTimer timer;
    timer.start();
    while (!ready->load() && timer.elapsed() < 5000) {
        // Service dialog waiters, including dialogs opened by a drop handler.
        GTGlobals::sleep(10);
    }
    if (timer.elapsed() >= 250) {
        qInfo("Qt native drag: waited %lld ms for the native event loop", timer.elapsed());
    }
    return ready->load();
}
}  // namespace

bool qtNativeDragAndDrop(const QPoint& start, const QPoint& end, Qt::KeyboardModifiers modifiers) {
    DRIVER_CHECK(!GTThread::isMainThread(), "Native drag must be driven from the test thread");
    NSPoint from = NSZeroPoint;
    NSPoint to = NSZeroPoint;
    NSInteger windowNumber = 0;
    int startDragDistance = 0;
    QString error;
    auto progress = std::make_shared<DragProgress>();
    DragObserver* observer = nullptr;
    GTThread::runInMainThread([&] {
        auto widget = QApplication::widgetAt(start);
        if (widget == nullptr || QApplication::widgetAt(end) == nullptr) {
            error = "Native drag endpoint is outside application widgets";
            return;
        }
        auto window = widget->window();
        NSView* view = reinterpret_cast<NSView*>(window->winId());
        if (view.window == nil) {
            error = "Native drag source has no native window";
            return;
        }
        windowNumber = view.window.windowNumber;
        auto convert = [&](const QPoint& global) {
            QPoint local = window->mapFromGlobal(global);
            NSPoint point = NSMakePoint(local.x(), view.isFlipped ? local.y() : view.bounds.size.height - local.y());
            return [view convertPoint:point toView:nil];
        };
        from = convert(start);
        to = convert(end);
        startDragDistance = QApplication::startDragDistance();
        observer = new DragObserver(progress);
    });
    DRIVER_CHECK(error.isEmpty(), error);
    NSEventModifierFlags flags = 0;
    if (modifiers.testFlag(Qt::ShiftModifier)) flags |= NSEventModifierFlagShift;
    if (modifiers.testFlag(Qt::ControlModifier)) flags |= NSEventModifierFlagCommand;
    if (modifiers.testFlag(Qt::AltModifier)) flags |= NSEventModifierFlagOption;
    if (modifiers.testFlag(Qt::MetaModifier)) flags |= NSEventModifierFlagControl;

    NSInteger eventNumber = 0;
    NSPoint position = from;
    bool pressPosted = false;
    auto post = [&](NSEventType type) {
        NSEvent* event = [NSEvent mouseEventWithType:type location:position modifierFlags:flags
                                        timestamp:NSProcessInfo.processInfo.systemUptime windowNumber:windowNumber
                                          context:nil eventNumber:++eventNumber clickCount:1 pressure:type == NSEventTypeLeftMouseUp ? 0 : 1];
        if (event == nil) return false;
        if (type == NSEventTypeLeftMouseUp) progress->releasePosted.store(true);
        [NSApp postEvent:event atStart:NO];
        return true;
    };
    auto cleanup = qScopeGuard([&] {
        // An exception or timeout must not leave a pressed button or an event
        // filter holding references to this test's stack.
        @autoreleasepool {
            if (pressPosted && !progress->releasePosted.load()) post(NSEventTypeLeftMouseUp);
        }
        QMetaObject::invokeMethod(qApp, [observer] { delete observer; }, Qt::QueuedConnection);
    });

    qInfo("Qt native drag: (%d,%d) -> (%d,%d), window %ld", start.x(), start.y(), end.x(), end.y(), long(windowNumber));
    QElapsedTimer elapsed;
    elapsed.start();
    // Cross the drag threshold in small steps near the source before covering
    // the rest of a long path. Twenty equal steps can leave a narrow tree view
    // before it has started QDrag.
    const int distance = (end - start).manhattanLength();
    const double lead = distance == 0 ? 0.0 : qMin(1.0, double(2 * startDragDistance + 2) / distance);
    constexpr int leadSteps = 4;
    constexpr int travelSteps = 20;
    @autoreleasepool {
        pressPosted = post(NSEventTypeLeftMouseDown);
        DRIVER_CHECK(pressPosted, "Could not create native drag press");
        QElapsedTimer pressTimer;
        pressTimer.start();
        while (!progress->pressed.load() && pressTimer.elapsed() < 5000) GTGlobals::sleep(10);
        DRIVER_CHECK(progress->pressed.load(), "Native drag press was not delivered to the application");
        DRIVER_CHECK(waitForNativeEventLoop(), "Native drag source did not process the press");
        for (int i = 0; i <= leadSteps + travelSteps; ++i) {
            DRIVER_CHECK(!progress->endedEarly.load(),
                         QString("Native drag ended before release at (%1,%2), step %3; target (%4,%5)")
                             .arg(progress->endX.load()).arg(progress->endY.load()).arg(i).arg(end.x()).arg(end.y()));
            const double fraction = i <= leadSteps ? lead * i / leadSteps
                                                   : lead + (1.0 - lead) * (i - leadSteps) / travelSteps;
            const QPointF global = QPointF(start) + QPointF(end - start) * fraction;
            DRIVER_CHECK(CGWarpMouseCursorPosition(CGPointMake(global.x(), global.y())) == kCGErrorSuccess,
                         "Could not move cursor during native drag");
            position = NSMakePoint(from.x + (to.x - from.x) * fraction, from.y + (to.y - from.y) * fraction);
            DRIVER_CHECK(post(NSEventTypeLeftMouseDragged), "Could not create native drag movement");
            DRIVER_CHECK(waitForNativeEventLoop(), QString("Native drag event loop stalled at step %1").arg(i));
            GTGlobals::sleep(50);
        }
        DRIVER_CHECK(!progress->endedEarly.load(), "Native drag ended before the target release");
        DRIVER_CHECK(post(NSEventTypeLeftMouseUp), "Could not create native drag release");
        DRIVER_CHECK(waitForNativeEventLoop(), "Native drag event loop stalled after release");
        QElapsedTimer releaseTimer;
        releaseTimer.start();
        while (progress->entered.load() && !progress->ended.load() && releaseTimer.elapsed() < 5000) GTGlobals::sleep(10);
        DRIVER_CHECK(!progress->entered.load() || progress->ended.load(), "Native drag did not finish after release");
    }
    GTThread::waitForMainThread();
    DRIVER_CHECK(!progress->endedEarly.load(), "Native drag was canceled before the target release");
    qInfo("Qt native drag: completed in %lld ms", elapsed.elapsed());
    return true;
}

#undef GT_CLASS_NAME
}  // namespace HI
