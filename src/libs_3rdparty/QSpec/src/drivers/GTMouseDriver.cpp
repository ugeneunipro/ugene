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

#include <utils/GTThread.h>

#include <QApplication>
#include <QDrag>
#include <QScreen>
#include <QWidget>

#include "GTMouseDriver.h"
#include "GTQtInputDriver.h"

namespace HI {

bool GTMouseDriver::click(Qt::MouseButton button) {
    DRIVER_CHECK(press(button), "Button could not be pressed");
    DRIVER_CHECK(release(button), "Button could not be released");
    GTThread::waitForMainThread();
    return true;
}

bool GTMouseDriver::click(const QPoint& p, Qt::MouseButton button) {
    DRIVER_CHECK(moveTo(p), "Mouse move was failed");
    return click(button);
}

bool GTMouseDriver::dragAndDrop(const QPoint& start, const QPoint& end) {
    if (GTQtInputDriver::isEnabled()) {
        return GTQtInputDriver::dragAndDrop(start, end);
    }
    GTGlobals::sleep(QApplication::doubleClickInterval() + 1);  // Protect from double-clicks.
    DRIVER_CHECK(moveTo(start), QString("Mouse was not moved to the start point (%1, %2)").arg(start.x()).arg(start.y()));
    DRIVER_CHECK(press(), "Mouse button was not be pressed");
    GTThread::waitForMainThread();

    QPoint middlePoint = (end + start) / 2;
    int startDragDistance = QApplication::startDragDistance();
    bool isMiddlePointValid = (middlePoint - start).manhattanLength() > 2 * startDragDistance;
    if (!isMiddlePointValid) {
        middlePoint = start + QPoint(3 * startDragDistance, 3 * startDragDistance);
        QRect screenRect = QGuiApplication::primaryScreen()->geometry();
        if (middlePoint.x() > screenRect.right()) {
            middlePoint.setX(start.x() - 3 * startDragDistance);
        }
        if (middlePoint.y() > screenRect.bottom()) {
            middlePoint.setY(start.y() - 3 * startDragDistance);
        }
    }
    DRIVER_CHECK(moveTo(middlePoint), QString("Mouse could not be moved to point (%1, %2)").arg(middlePoint.x()).arg(middlePoint.y()));

    DRIVER_CHECK(moveTo(end), QString("Mouse was not moved to the end point (%1, %2)").arg(end.x()).arg(end.y()));

#ifndef Q_OS_WIN
    GTThread::waitForMainThread();
#endif
    // Windows' OLE drag loop may not dispatch queued Qt callbacks. Waiting for
    // one here would prevent the button release that lets the loop return.
    // Let the native drag loop observe the pressed button before releasing it.
    // Windows initializes its OLE drag button state on the first drag callback.
    GTGlobals::sleep(500);

    DRIVER_CHECK(release(), "Mouse button was not released");
    GTThread::waitForMainThread();
#ifdef Q_OS_WIN
    // Queued Qt callbacks can run inside the OLE loop. Their completion alone
    // does not mean that the drag has returned: wait for Qt to dispose of QDrag
    // before a subsequent test action (or cleanup) destroys the source view.
    bool dragPending = true;
    for (int time = 0; time < GT_OP_WAIT_MILLIS && dragPending; time += GT_OP_CHECK_MILLIS) {
        GTGlobals::sleep(GT_OP_CHECK_MILLIS);
        GTThread::runInMainThread([&] {
            dragPending = false;
            for (auto window : QApplication::topLevelWidgets()) {
                if (window->findChild<QDrag*>() != nullptr) {
                    dragPending = true;
                    break;
                }
            }
        });
    }
    DRIVER_CHECK(!dragPending, "Native drag did not finish after releasing the mouse button");
#endif
    return true;
}

bool GTMouseDriver::selectArea(const QPoint& start, const QPoint& end) {
    DRIVER_CHECK(dragAndDrop(start, end), "Drag and drop failed");
    return true;
}

#ifndef Q_OS_LINUX
bool GTMouseDriver::doubleClick() {
    if (GTQtInputDriver::isEnabled()) {
        bool result = GTQtInputDriver::doubleClick();
        GTThread::waitForMainThread();
        return result;
    }
    DRIVER_CHECK(press(Qt::LeftButton), "Left button could not be pressed on first click");
    DRIVER_CHECK(release(Qt::LeftButton), "Left button could not be released on first click");
    // Use an interval below "doubleClickInterval" between clicks because we want it to be a "double-click".
    GTGlobals::sleep(QApplication::doubleClickInterval() / 2);

    DRIVER_CHECK(press(Qt::LeftButton), "Left button could not be pressed on second click");
    DRIVER_CHECK(release(Qt::LeftButton), "Left button could not be released on second click");
    GTThread::waitForMainThread();
    return true;
}
#endif

QPoint GTMouseDriver::getMousePosition() {
    return QCursor::pos();
}

}  // namespace HI
