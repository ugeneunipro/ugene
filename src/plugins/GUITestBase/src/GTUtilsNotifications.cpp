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

#include "GTUtilsNotifications.h"
#include <primitives/GTWidget.h>
#include <utils/GTThread.h>

#include <QApplication>
#include <QMainWindow>
#include <QPointer>
#include <QTextBrowser>
#include <QTimer>

#include <U2Core/U2SafePoints.h>

#include <U2Gui/MainWindow.h>
#include <U2Gui/Notification.h>

#include "GTUtilsMdi.h"

namespace U2 {

// Widgets can be destroyed while the test thread is polling (for example,
// when a menu closes). Enumerate and inspect them only on the GUI thread.
static QPointer<Notification> findAnyVisibleNotificationWidget(bool requireNoModal = false) {
    QPointer<Notification> result;
    GTThread::runInMainThread([&] {
        if (requireNoModal && QApplication::activeModalWidget() != nullptr) {
            return;
        }
        const auto widgets = requireNoModal ? QApplication::topLevelWidgets() : QApplication::allWidgets();
        for (QWidget* widget : widgets) {
            auto notification = qobject_cast<Notification*>(widget);
            if (notification != nullptr && notification->isVisible()) {
                result = notification;
                return;
            }
        }
    });
    return result;
}

#define GT_CLASS_NAME "NotificationChecker"

NotificationChecker::NotificationChecker() {
    t = new QTimer(this);
    connect(t, SIGNAL(timeout()), this, SLOT(sl_checkNotification()));
    t->start(100);
}

void NotificationChecker::sl_checkNotification() {
    // An active modal widget would prevent clicking the notification.
    auto notification = findAnyVisibleNotificationWidget(true);
    if (notification) {
        uiLog.trace("notification is found");
        t->stop();
        GTWidget::click(notification);
    }
}
#undef GT_CLASS_NAME

#define GT_CLASS_NAME "NotificationDialogFiller"

NotificationDialogFiller::NotificationDialogFiller(const QString& message)
    : Filler("NotificationDialog"),
      message(message) {
    settings.timeout = 350000;
}

void NotificationDialogFiller::commonScenario() {
    QWidget* dialog = GTWidget::getActiveModalWidget();
    if (!message.isEmpty()) {
        QTextBrowser* tb = dialog->findChild<QTextBrowser*>();
        GT_CHECK(tb != nullptr, "text browser not found");
        QString actualMessage = tb->toPlainText();
        GT_CHECK(actualMessage.contains(message), "unexpected message: " + actualMessage);
    }
    QWidget* ok = GTWidget::findButtonByText("Ok", dialog);
    GTWidget::click(ok);
    if (isOsWindows() || isOsMac()) {
        dialog = QApplication::activeModalWidget();
        if (dialog != nullptr) {
            ok = GTWidget::findButtonByText("Ok", dialog);
            GTWidget::click(ok);
        }
    }
}
#undef GT_CLASS_NAME

#define GT_CLASS_NAME "NotificationChecker"

void GTUtilsNotifications::waitForNotification(bool dialogExpected, const QString& message) {
    if (dialogExpected) {
        GTUtilsDialog::waitForDialog(new NotificationDialogFiller(message));
    }
    new NotificationChecker();
}

void GTUtilsNotifications::checkNotificationReportText(const QString& textToken) {
    checkNotificationReportText(QStringList(textToken));
}

void GTUtilsNotifications::checkNotificationReportText(const QStringList& textTokens) {
    clickOnNotificationWidget();

    QWidget* reportWindow = GTUtilsMdi::checkWindowIsActive("Task report ");
    auto reportEdit = GTWidget::findTextEdit("reportTextEdit", reportWindow);
    QString html = reportEdit->toHtml();
    for (const QString& textToken : qAsConst(textTokens)) {
        CHECK_SET_ERR(html.contains(textToken), "Report contains expected text: " + textToken);
    }
    GTUtilsMdi::closeActiveWindow();
}

void GTUtilsNotifications::checkNotificationDialogText(const QString& textToken) {
    GTUtilsDialog::waitForDialog(new NotificationDialogFiller(textToken));
    clickOnNotificationWidget();
}

void GTUtilsNotifications::clickOnNotificationWidget() {
    for (int time = 0; time < GT_OP_WAIT_MILLIS; time += GT_OP_CHECK_MILLIS) {
        GTGlobals::sleep(time > 0 ? GT_OP_CHECK_MILLIS : 0);
        auto notification = findAnyVisibleNotificationWidget();
        if (notification) {
            GTWidget::click(notification);
            return;
        }
    }
    GT_FAIL("Notification widget is not found!", );
}

void GTUtilsNotifications::waitAllNotificationsClosed() {
    QPointer<Notification> notification;
    for (int time = 0; time < GT_OP_WAIT_MILLIS; time += GT_OP_CHECK_MILLIS) {
        GTGlobals::sleep(time > 0 ? GT_OP_CHECK_MILLIS : 0);
        notification = findAnyVisibleNotificationWidget();
        if (notification == nullptr) {
            break;
        }
    }
    GT_CHECK(notification == nullptr, "Notification is still active after timeout!");
}

void GTUtilsNotifications::checkNoVisibleNotifications() {
    auto notification = findAnyVisibleNotificationWidget();
    GT_CHECK(notification == nullptr, "Found active notification!");
}

QString GTUtilsNotifications::getNotificationCounterValue() {
    auto statusBar = GTWidget::findWidget("taskStatusBar");
    return GTWidget::findLabel("notificationLabel", statusBar)->property("notifications-count").toString();
}

QWidget* GTUtilsNotifications::openNotificationContainerWidget() {
    auto statusBar = GTWidget::findWidget("taskStatusBar");
    auto label = GTWidget::findLabel("notificationLabel", statusBar);
    GTWidget::click(label);
    return GTWidget::findWidget("NotificationWidget");
}

#undef GT_CLASS_NAME

}  // namespace U2
