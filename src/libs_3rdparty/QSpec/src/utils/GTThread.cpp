/**
 * UGENE - Integrated Bioinformatic
 * s Tools.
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

#include <core/MainThreadRunnable.h>

#include <QCoreApplication>
#include <QThread>

#include <atomic>
#include <memory>

#include "GTGlobals.h"
#include "utils/GTThread.h"
#include "utils/GTUtilsDialog.h"

namespace HI {

#define GT_CLASS_NAME "GTThread"

void GTThread::waitForMainThread() {
    // Wait enough time for all active dialog waiters to be activated.
    int waitTime = GUIDialogWaiter::ACTIVATION_TIME;
    // A timer opened by another GUI timer callback may not fire while that
    // callback is inside a modal event loop (Cocoa). A queued invocation can
    // acknowledge that the GUI is responsive without waiting for that timer.
    auto delivered = std::make_shared<std::atomic<bool>>(false);
    QMetaObject::invokeMethod(QCoreApplication::instance(), [delivered] {
        delivered->store(true);
    }, Qt::QueuedConnection);
    do {
        // Keep the activation delay and process the test thread's dialog waiters.
        GTGlobals::sleep(waitTime);
    } while (!delivered->load());
}

void GTThread::runInMainThread(CustomScenario* scenario) {
    qDebug("Running in the main thread");
    MainThreadRunnable::runInMainThread(scenario);
    qDebug("Run in the main thread is finished");
}

bool GTThread::isMainThread() {
    QThread* currentThread = QThread::currentThread();
    QThread* mainThread = QCoreApplication::instance()->thread();
    return currentThread == mainThread;
}

#undef GT_CLASS_NAME

}  // namespace HI
