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
#include <QThread>
#include <QWidget>
#include <QWindow>
#import <AppKit/AppKit.h>
#import <ApplicationServices/ApplicationServices.h>

#include "GTGlobals.h"
#include "utils/GTThread.h"

namespace HI {
#define GT_CLASS_NAME "GTQtNativeDrag"

bool qtNativeDragAndDrop(const QPoint& start, const QPoint& end, Qt::KeyboardModifiers modifiers) {
    DRIVER_CHECK(!GTThread::isMainThread(), "Native drag must be driven from the test thread");
    NSPoint from = NSZeroPoint;
    NSPoint to = NSZeroPoint;
    NSInteger windowNumber = 0;
    GTThread::runInMainThread([&] {
        auto widget = QApplication::widgetAt(start);
        GT_CHECK(widget != nullptr, "Drag source is outside application widgets");
        auto window = widget->window();
        NSView* view = reinterpret_cast<NSView*>(window->winId());
        GT_CHECK(view.window != nil, "Drag source has no native window");
        windowNumber = view.window.windowNumber;
        auto convert = [&](const QPoint& global) {
            QPoint local = window->mapFromGlobal(global);
            NSPoint point = NSMakePoint(local.x(), view.isFlipped ? local.y() : view.bounds.size.height - local.y());
            return [view convertPoint:point toView:nil];
        };
        from = convert(start);
        to = convert(end);
    });
    DRIVER_CHECK(windowNumber != 0 && !GTGlobals::getOpStatus().hasError(), "Could not resolve native drag source");
    NSEventModifierFlags flags = 0;
    if (modifiers.testFlag(Qt::ShiftModifier)) flags |= NSEventModifierFlagShift;
    if (modifiers.testFlag(Qt::ControlModifier)) flags |= NSEventModifierFlagCommand;
    if (modifiers.testFlag(Qt::AltModifier)) flags |= NSEventModifierFlagOption;
    if (modifiers.testFlag(Qt::MetaModifier)) flags |= NSEventModifierFlagControl;

    // QDrag::exec needs an actual Cocoa mouse event and must stay on the stack
    // until the drop returns its action. Post only to our application queue;
    // global event injection and Accessibility permission are not required.
    // Posting from the worker also continues during AppKit's native drag loop.
    constexpr int steps = 20;
    @autoreleasepool {
        for (int i = 0; i <= steps + 2; ++i) {
            const double fraction = qBound(0.0, double(i - 1) / steps, 1.0);
            const QPointF global = QPointF(start) + QPointF(end - start) * fraction;
            CGError error = CGWarpMouseCursorPosition(CGPointMake(global.x(), global.y()));
            DRIVER_CHECK(error == kCGErrorSuccess, "Could not move cursor during drag");
            NSEventType type = i == 0 ? NSEventTypeLeftMouseDown
                                      : i == steps + 2 ? NSEventTypeLeftMouseUp : NSEventTypeLeftMouseDragged;
            NSPoint position = NSMakePoint(from.x + (to.x - from.x) * fraction, from.y + (to.y - from.y) * fraction);
            NSEvent* event = [NSEvent mouseEventWithType:type location:position modifierFlags:flags
                                            timestamp:NSProcessInfo.processInfo.systemUptime windowNumber:windowNumber
                                              context:nil eventNumber:i + 1 clickCount:1 pressure:i == steps + 2 ? 0 : 1];
            DRIVER_CHECK(event != nil, "Could not create native drag event");
            [NSApp postEvent:event atStart:NO];
            QThread::msleep(50);
        }
    }
    GTThread::waitForMainThread();
    return true;
}

#undef GT_CLASS_NAME
}  // namespace HI
