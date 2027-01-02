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

#include <QtGlobal>
#include <QElapsedTimer>
#include <QtGui/QCursor>

#include "GTMouseDriver.h"
#include "GTQtInputDriver.h"

#ifdef Q_OS_DARWIN
#    include <ApplicationServices/ApplicationServices.h>

#    define GT_CLASS_NAME "GTMouseDriverMac"
namespace HI {

Qt::MouseButtons GTMouseDriver::bp = Qt::NoButton;

static bool isPointInsideScreen(const QPoint& point) {
    CGDirectDisplayID display;
    uint32_t count = 0;
    if (CGGetDisplaysWithPoint(CGPointMake(point.x(), point.y()), 1, &display, &count) != kCGErrorSuccess || count == 0) {
        return false;
    }
    // Display bounds use logical coordinates, unlike CGDisplayPixelsWide/High on Retina.
    CGRect bounds = CGRectInset(CGDisplayBounds(display), 1, 1);
    return CGRectContainsPoint(bounds, CGPointMake(point.x(), point.y()));
}

static bool waitForCursorPosition(const QPoint& expected) {
    QElapsedTimer timer;
    timer.start();
    QPoint actual;
    do {
        actual = QCursor::pos();
        if (actual == expected) {
            return true;
        }
        GTGlobals::sleep(20);
    } while (timer.elapsed() < 1000);
    DRIVER_CHECK(false, QString("Mouse movement was not delivered: requested (%1, %2), actual (%3, %4)")
                            .arg(expected.x()).arg(expected.y()).arg(actual.x()).arg(actual.y()));
}

bool GTMouseDriver::moveTo(const QPoint& p) {
    if (GTQtInputDriver::isEnabled()) {
        return GTQtInputDriver::moveTo(p);
    }
    qDebug("GTMouseDriver::moveTo %d %d", p.x(), p.y());
    DRIVER_CHECK(isPointInsideScreen(p), QString("moveTo: Invalid coordinates %1 %2").arg(p.x()).arg(p.y()));

    CGEventType type = kCGEventMouseMoved;
    CGMouseButton button = kCGMouseButtonLeft;
    if (bp.testFlag(Qt::LeftButton)) {
        type = kCGEventLeftMouseDragged;
    } else if (bp.testFlag(Qt::RightButton)) {
        type = kCGEventRightMouseDragged;
        button = kCGMouseButtonRight;
    } else if (bp.testFlag(Qt::MiddleButton)) {
        type = kCGEventOtherMouseDragged;
        button = kCGMouseButtonCenter;
    }
    CGEventRef event = CGEventCreateMouseEvent(nullptr, type, CGPointMake(p.x(), p.y()), button);
    DRIVER_CHECK(event != nullptr, "Can't create event");
    CGEventPost(kCGSessionEventTap, event);
    CFRelease(event);
    GTGlobals::sleep(100);

    // Do not retry button events or silently click at the previous cursor location.
    return waitForCursorPosition(p);
}

bool GTMouseDriver::press(Qt::MouseButton button) {
    if (GTQtInputDriver::isEnabled()) {
        return GTQtInputDriver::press(button);
    }
    QPoint mousePos = QCursor::pos();
    CGEventType eventType;
    CGMouseButton btn;
    if (button == Qt::LeftButton) {
        eventType = kCGEventLeftMouseDown;
        btn = kCGMouseButtonLeft;
    } else if (button == Qt::RightButton) {
        eventType = kCGEventRightMouseDown;
        btn = kCGMouseButtonRight;
    } else if (button == Qt::MiddleButton) {
        eventType = kCGEventOtherMouseDown;
        btn = kCGMouseButtonCenter;
    } else {
        DRIVER_CHECK(false, "Unknown mouse button");
    }
    CGPoint pt = CGPointMake(mousePos.x(), mousePos.y());
    qDebug("GTMouseDriver::press %s button at %d,%d", button == Qt::LeftButton ? "left" : (button == Qt::RightButton ? "right" : "other"), mousePos.x(), mousePos.y());
    CGEventRef event = CGEventCreateMouseEvent(nullptr, eventType, pt, btn);
    DRIVER_CHECK(event != nullptr, "Can't create event");
    CGEventSetIntegerValueField(event, kCGMouseEventClickState, 1);

    CGEventPost(kCGSessionEventTap, event);
    bp |= button;
    GTGlobals::sleep(10);
    CFRelease(event);

    return true;
}

bool GTMouseDriver::release(Qt::MouseButton button) {
    if (GTQtInputDriver::isEnabled()) {
        return GTQtInputDriver::release(button);
    }
    QPoint mousePos = QCursor::pos();
    CGEventType eventType;
    CGMouseButton btn;
    if (button == Qt::LeftButton) {
        eventType = kCGEventLeftMouseUp;
        btn = kCGMouseButtonLeft;
    } else if (button == Qt::RightButton) {
        eventType = kCGEventRightMouseUp;
        btn = kCGMouseButtonRight;
    } else if (button == Qt::MiddleButton) {
        eventType = kCGEventOtherMouseUp;
        btn = kCGMouseButtonCenter;
    } else {
        DRIVER_CHECK(false, "Unknown mouse button");
    }
    CGPoint pt = CGPointMake(mousePos.x(), mousePos.y());
    qDebug("GTMouseDriver::release %s button at %d,%d", button == Qt::LeftButton ? "left" : (button == Qt::RightButton ? "right" : "other"), mousePos.x(), mousePos.y());
    CGEventRef event = CGEventCreateMouseEvent(nullptr, eventType, pt, btn);
    DRIVER_CHECK(event != nullptr, "Can't create event");
    CGEventSetIntegerValueField(event, kCGMouseEventClickState, 1);

    CGEventPost(kCGSessionEventTap, event);
    bp &= ~Qt::MouseButtons(button);
    GTGlobals::sleep(10);
    CFRelease(event);

    return true;
}

bool GTMouseDriver::scroll(int value) {
    if (GTQtInputDriver::isEnabled()) {
        return GTQtInputDriver::scroll(value);
    }
    int wheelDeviceCount = 1;
    int wheelDevice1Change = value > 0 ? 1 : -1;
    for (int i = 0; i < qAbs(value); i++) {
        CGEventRef event = CGEventCreateScrollWheelEvent(nullptr, kCGScrollEventUnitLine, wheelDeviceCount, wheelDevice1Change);
        DRIVER_CHECK(event != nullptr, "Can't create event");
        CGEventPost(kCGSessionEventTap, event);
        GTGlobals::sleep(10);
        CFRelease(event);
    }
    GTGlobals::sleep(100);
    return true;
}

void GTMouseDriver::releasePressedButtons() {
    if (GTQtInputDriver::isEnabled()) {
        GTQtInputDriver::releaseButtons();
        return;
    }
    //    The code below was tested and had shown no benefits in July, 2023.
    //    release(Qt::LeftButton);
    //    release(Qt::RightButton);
    //    release(Qt::MiddleButton);
}

#    undef GT_CLASS_NAME

}  // namespace HI

#endif  // Q_OS_DARWIN
