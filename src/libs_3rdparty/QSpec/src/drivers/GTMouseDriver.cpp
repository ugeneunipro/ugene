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

#include <atomic>

#include <QApplication>
#include <QDrag>
#include <QDragMoveEvent>
#include <QScopedPointer>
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

bool GTMouseDriver::dragAndDrop(const QPoint& start, const QPoint& end, bool expectDragMove) {
    if (GTQtInputDriver::isEnabled()) {
        return GTQtInputDriver::dragAndDrop(start, end);
    }
    GTGlobals::sleep(QApplication::doubleClickInterval() + 1);  // Protect from double-clicks.
    DRIVER_CHECK(moveTo(start), QString("Mouse was not moved to the start point (%1, %2)").arg(start.x()).arg(start.y()));
    // Native drag loops can dispatch drag events without running queued Qt calls.
    // Only observe real drops. Rubber-band selection and splitters use mouse moves.
    class DragObserver final : public QObject {
    public:
        std::atomic_bool moved{false};

        bool eventFilter(QObject*, QEvent* event) override {
            if (event->type() == QEvent::DragMove && static_cast<QDragMoveEvent*>(event)->buttons().testFlag(Qt::LeftButton)) {
                moved.store(true);
            }
            return false;
        }
    };
    QScopedPointer<DragObserver, QScopedPointerDeleteLater> observer;
    if (expectDragMove) {
        GTThread::runInMainThread([&] {
            if (auto target = QApplication::widgetAt(end)) {
                observer.reset(new DragObserver());
                target->installEventFilter(observer.data());
            }
        });
        DRIVER_CHECK(observer, "No widget at drag destination");
    }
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

#ifdef Q_OS_WIN
    // Let OLE start before sending the final move. If all moves arrive during
    // drag startup, the first OLE callback may see only the button release.
    // Waiting for the Qt thread here can deadlock inside the native drag loop.
    GTGlobals::sleep(500);
#endif
    DRIVER_CHECK(moveTo(end), QString("Mouse was not moved to the end point (%1, %2)").arg(end.x()).arg(end.y()));

#ifndef Q_OS_WIN
    GTThread::waitForMainThread();
    GTGlobals::sleep(500);
#endif

    // Keep the button down until the target has seen the drag. If startup
    // swallowed the last move, generate another one at the same destination.
    if (observer) {
        const QPoint nearEnd = end + QPoint(end.x() > 0 ? -1 : 1, 0);
        for (int attempt = 0; attempt < 10 && !observer->moved.load(); ++attempt) {
            GTGlobals::sleep(GT_OP_CHECK_MILLIS);
            if (!observer->moved.load()) {
                moveTo(nearEnd);
                moveTo(end);
            }
        }
    }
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
    if (dragPending) {
        // Do not tear down the source view inside an active OLE drag.
        GTThread::runInMainThread([] { QDrag::cancel(); });
        GTThread::waitForMainThread();
    }
    DRIVER_CHECK(!dragPending, "Native drag did not finish after releasing the mouse button");
#endif
    DRIVER_CHECK(!observer || observer->moved.load(), "No drag move reached the target");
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
