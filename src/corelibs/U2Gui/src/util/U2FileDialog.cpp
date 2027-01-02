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

#include "U2FileDialog.h"

#include <QApplication>
#include <QMainWindow>
#include <QUuid>

#include <U2Core/AppContext.h>
#include <U2Core/Log.h>
#include <U2Core/QObjectScopedPointer.h>
#include <U2Core/Settings.h>
#include <U2Core/Task.h>
#include <U2Core/U2SafePoints.h>

#include <U2Gui/MainWindow.h>

namespace U2 {

// Persist the marker before Qt can enter the Windows file picker, including during construction.
class FileDialogCrashGuard {
public:
    explicit FileDialogCrashGuard(QFileDialog::Options options) {
        if (isOsWindows() && !options.testFlag(QFileDialog::DontUseNativeDialog) && !QCoreApplication::testAttribute(Qt::AA_DontUseNativeDialogs)) {
            // Another window or UGENE process can close its picker while this one is still open.
            markerKey = U2FileDialog::CRASH_DETECTING_SETTINGS_ROOT + "/" + QUuid::createUuid().toString(QUuid::WithoutBraces);
            auto settings = AppContext::getSettings();
            settings->setValue(markerKey, true);
            settings->sync();
        }
    }

    ~FileDialogCrashGuard() {
        if (!markerKey.isEmpty()) {
            auto settings = AppContext::getSettings();
            settings->remove(markerKey);
            settings->sync();
        }
    }

private:
    QString markerKey;
};

static QStringList getFileNames(QWidget* parent,
                                const QString& caption,
                                const QString& dir,
                                const QString& filter,
                                const QString& selectedFilter,
                                const QFileDialog::Options& options,
                                const QFileDialog::AcceptMode& acceptMode,
                                const QFileDialog::FileMode& fileMode) {
    FileDialogCrashGuard crashGuard(options);
    QObjectScopedPointer<QFileDialog> fileDialog(new QFileDialog(parent, caption, dir, filter));
    if (!selectedFilter.isEmpty()) {
        fileDialog->selectNameFilter(selectedFilter);
    }
    fileDialog->setOptions(options);
    fileDialog->setFileMode(fileMode);
    fileDialog->setAcceptMode(acceptMode);
    CHECK(fileDialog->exec() == QFileDialog::Accepted && !fileDialog.isNull(), {});

    return fileDialog->selectedFiles();
}

static QString getFileName(QWidget* parent,
                           const QString& caption,
                           const QString& dir,
                           const QString& filter,
                           const QString& selectedFilter,
                           QFileDialog::Options options,
                           QFileDialog::AcceptMode acceptMode,
                           QFileDialog::FileMode fileMode) {
    auto names = getFileNames(parent,
                              caption,
                              dir,
                              filter,
                              selectedFilter,
                              options,
                              acceptMode,
                              fileMode);
    return !names.isEmpty() ? names.first() : QString();
}

static QFileDialog::Options getEffectiveOptions(const QFileDialog::Options& options) {
    CHECK(!options.testFlag(QFileDialog::DontUseNativeDialog), options);

    bool useNonNativeDialog = (qgetenv(ENV_GUI_TEST).toInt() == 1 && qgetenv(ENV_USE_NATIVE_DIALOGS).toInt() == 0) ||
                              U2FileDialog::FORCE_USE_NON_NATIVE_DIALOG;
    TaskScheduler* taskScheduler = AppContext::getTaskScheduler();
    if (!useNonNativeDialog && taskScheduler != nullptr && taskScheduler->isCallerInsideTaskSchedulerCallback()) {
        uiLog.trace("Using a non-native file dialog: the method is inside task processing callback");
        useNonNativeDialog = true;
    }
    return useNonNativeDialog ? options | QFileDialog::DontUseNativeDialog : options;
}

static void activateAppWindow() {
    if (isOsMac()) {
        QWidget* target = QApplication::activeModalWidget();
        if (target == nullptr) {
            MainWindow* mainWindow = AppContext::getMainWindow();
            CHECK(mainWindow != nullptr, );
            QMainWindow* qMainWindow = mainWindow->getQMainWindow();
            target = qobject_cast<QWidget*>(qMainWindow);
        }
        CHECK(target != nullptr, );
        target->activateWindow();
    }
}

bool U2FileDialog::FORCE_USE_NON_NATIVE_DIALOG = false;
QString U2FileDialog::CRASH_DETECTING_SETTINGS_ROOT = "file_dialog/dialog_opened";

QString U2FileDialog::getOpenFileName(QWidget* parent,
                                      const QString& caption,
                                      const QString& dir,
                                      const QString& filter,
                                      const QString& selectedFilter,
                                      const QFileDialog::Options& options) {
    activateAppWindow();
    QFileDialog::Options effectiveOptions = getEffectiveOptions(options);
    return getFileName(parent,
                       caption,
                       dir,
                       filter,
                       selectedFilter,
                       effectiveOptions,
                       QFileDialog::AcceptOpen,
                       QFileDialog::ExistingFile);
}

QStringList U2FileDialog::getOpenFileNames(QWidget* parent,
                                           const QString& caption,
                                           const QString& dir,
                                           const QString& filter,
                                           const QString& selectedFilter,
                                           const QFileDialog::Options& options) {
    activateAppWindow();
    QFileDialog::Options effectiveOptions = getEffectiveOptions(options);
    return getFileNames(parent,
                        caption,
                        dir,
                        filter,
                        selectedFilter,
                        effectiveOptions,
                        QFileDialog::AcceptOpen,
                        QFileDialog::ExistingFiles);
}

QString U2FileDialog::getExistingDirectory(QWidget* parent,
                                           const QString& caption,
                                           const QString& dir,
                                           const QFileDialog::Options& options) {
    activateAppWindow();
    QFileDialog::Options effectiveOptions = getEffectiveOptions(options);
    FileDialogCrashGuard crashGuard(effectiveOptions);
    return QFileDialog::getExistingDirectory(parent, caption, dir, effectiveOptions);
}

QString U2FileDialog::getSaveFileName(QWidget* parent,
                                      const QString& caption,
                                      const QString& dir,
                                      const QString& filter,
                                      const QString& selectedFilter,
                                      const QFileDialog::Options& options) {
    activateAppWindow();
    QFileDialog::Options effectiveOptions = getEffectiveOptions(options);
    return getFileName(parent,
                       caption,
                       dir,
                       filter,
                       selectedFilter,
                       effectiveOptions,
                       QFileDialog::AcceptSave,
                       QFileDialog::AnyFile);
}

}  // namespace U2
