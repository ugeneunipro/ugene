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

#include <QApplication>
#include <QMenu>
#include <QTreeWidget>
#include <primitives/GTTreeWidget.h>
#include <QEnterEvent>
#include <primitives/GTMenu.h>
#include <QComboBox>
#include <QCursor>
#include <QDialog>
#include <QDialogButtonBox>
#include <QLineEdit>
#include <QPlainTextEdit>
#include <QScrollArea>
#include <QScrollBar>
#include <QToolBar>
#include <QStandardItemModel>
#include <primitives/GTWidget.h>
#include <QListWidget>
#include <QHBoxLayout>
#include <QWheelEvent>
#include <QWindow>
#include <QPushButton>
#include <QPointer>
#include <QMouseEvent>
#include <QThread>
#include <QTimer>
#include <QVBoxLayout>
#include <atomic>
#include <cstdio>
#include <drivers/GTMouseDriver.h>
#include <drivers/GTKeyboardDriver.h>
#include <primitives/GTComboBox.h>
#include <utils/GTThread.h>

class SlowDragSource : public QListWidget {
public:
    bool delayNextDrag = false;
    void mouseMoveEvent(QMouseEvent* event) override {
        if (delayNextDrag && event->buttons().testFlag(Qt::LeftButton)) {
            delayNextDrag = false;
            // A busy GUI must not let the driver release before QDrag starts.
            QThread::msleep(1500);
        }
        QListWidget::mouseMoveEvent(event);
    }
};

class MouseArea : public QWidget {
public:
    int presses = 0;
    int releases = 0;
    int doubleClicks = 0;
    int wheelDelta = 0;
    Qt::MouseButtons dragButtons;
    QPoint pressPosition;
    Qt::MouseButton pressedButton = Qt::NoButton;
    Qt::KeyboardModifiers modifiers;
    MouseArea() { setMinimumSize(500, 200); setMouseTracking(true); }
    void mousePressEvent(QMouseEvent* e) override {
        ++presses;
        pressPosition = e->globalPosition().toPoint();
        pressedButton = e->button();
        modifiers = e->modifiers();
    }
    void mouseReleaseEvent(QMouseEvent*) override { ++releases; }
    void mouseDoubleClickEvent(QMouseEvent*) override { ++doubleClicks; }
    void wheelEvent(QWheelEvent* e) override { wheelDelta += e->angleDelta().y(); e->accept(); }
    void mouseMoveEvent(QMouseEvent* e) override { dragButtons |= e->buttons(); }
};

// Reproduce a layout change between pointer movement and button press.
class MovingButton : public QPushButton {
public:
    bool moved = false;
    using QPushButton::QPushButton;
    void mouseMoveEvent(QMouseEvent* event) override {
        if (!moved) {
            moved = true;
            move(pos() + QPoint(250, 0));
        }
        QPushButton::mouseMoveEvent(event);
    }
};

class MovingTree : public QTreeWidget {
public:
    bool moved = false;
    using QTreeWidget::QTreeWidget;
    void mouseMoveEvent(QMouseEvent* event) override {
        if (!moved) {
            moved = true;
            insertTopLevelItem(0, new QTreeWidgetItem(QStringList{"Wrong row"}));
        }
        QTreeWidget::mouseMoveEvent(event);
    }
};

class WindowInputRecorder : public QObject {
public:
    QPoint lastPosition = QPoint(-1, -1);
    bool eventFilter(QObject*, QEvent* event) override {
        if (event->type() == QEvent::MouseMove) {
            lastPosition = static_cast<QMouseEvent*>(event)->position().toPoint();
        }
        return false;
    }
};

int main(int argc, char** argv) {
    QApplication app(argc, argv);
    QApplication::setQuitOnLastWindowClosed(false);
    HI::GTGlobals::resetOpStatus();
    QDialog dialog;
    dialog.setWindowTitle("UGENE input driver probe");
    QVBoxLayout layout(&dialog);
    MouseArea area;
    QWidget wheelChild(&area);
    wheelChild.setGeometry(10, 150, 40, 30);
    wheelChild.hide();
    QToolBar overflowToolbar;
    overflowToolbar.setFixedWidth(120);
    QAction* overflowAction = nullptr;
    for (int i = 0; i < 8; ++i) overflowAction = overflowToolbar.addAction(QString("Action %1").arg(i));
    bool overflowTriggered = false;
    QObject::connect(overflowAction, &QAction::triggered, [&] { overflowTriggered = true; });
    QComboBox combo;
    QComboBox groupedCombo;
    groupedCombo.addItems({"first", "second", "third", "fourth"});
    groupedCombo.insertSeparator(1);
    groupedCombo.insertItem(0, "fourth");
    groupedCombo.setItemText(5, "fourth    ");
    groupedCombo.addItem("Fourth");
    qobject_cast<QStandardItemModel*>(groupedCombo.model())->item(0)->setFlags(Qt::NoItemFlags);
    for (int i = 0; i < 9; ++i) combo.addItem(QString::number(i));
    QDialogButtonBox buttons(QDialogButtonBox::Ok);
    QLineEdit text;
    QPlainTextEdit multilineText;
    multilineText.setFixedHeight(70);
    QPushButton modalButton("Open modal dialog");
    QPointer<QDialog> nestedDialog;
    bool timerModal = false;
    auto openModal = [&] {
        QDialog nested(&dialog);
        nestedDialog = &nested;
        nested.exec();
    };
    QObject::connect(&modalButton, &QPushButton::clicked, [&] {
        if (timerModal) QTimer::singleShot(50, &dialog, openModal);
        else openModal();
    });
    layout.addWidget(&area);
    layout.addWidget(&overflowToolbar);
    layout.addWidget(&combo);
    layout.addWidget(&groupedCombo);
    layout.addWidget(&text);
    layout.addWidget(&multilineText);
    layout.addWidget(&modalButton);
    layout.addWidget(&buttons);
    QHBoxLayout dragLayout;
    SlowDragSource dragSource;
    QListWidget dragTarget;
    dragSource.addItem("Qt drag payload");
    dragSource.setDragDropMode(QAbstractItemView::DragOnly);
    dragSource.setDefaultDropAction(Qt::CopyAction);
    dragTarget.setDragDropMode(QAbstractItemView::DropOnly);
    dragSource.setFixedHeight(80);
    dragTarget.setFixedHeight(80);
    dragLayout.addWidget(&dragSource);
    dragLayout.addWidget(&dragTarget);
    layout.addLayout(&dragLayout);
    std::atomic<bool> accepted{false};
    QObject::connect(&buttons, &QDialogButtonBox::accepted, [&] { accepted = true; });
    dialog.move(200, 200);
    dialog.show();
    dialog.raise();
    dialog.activateWindow();
    WindowInputRecorder recorder;
    dialog.windowHandle()->installEventFilter(&recorder);
    QTimer::singleShot(300000, &app, [&] { std::puts("FAIL: probe timeout"); app.exit(2); });
    QThread* worker = QThread::create([&] {
        int exitCode = 0;
        try {
            HI::GTGlobals::sleep(1000);
            QPoint origin;
            HI::GTThread::runInMainThread([&] { origin = dialog.windowHandle()->mapToGlobal(QPoint(0, 0)); });
            HI::GTMouseDriver::moveTo(origin);
            bool originOk = false;
            HI::GTThread::runInMainThread([&] { originOk = recorder.lastPosition == QPoint(0, 0); });
            if (!originOk) throw "Window origin was interpreted as window center";
            for (Qt::MouseButton button : {Qt::LeftButton, Qt::RightButton, Qt::MiddleButton}) {
                for (int i = 0; i < 10; ++i) {
                    QPoint target;
                    HI::GTThread::runInMainThread([&] { target = area.mapToGlobal(QPoint(30 + i * 35, 60)); });
                    HI::GTMouseDriver::click(target, button);
                    bool correct = false;
                    HI::GTThread::runInMainThread([&] { correct = area.pressPosition == target && area.pressedButton == button; });
                    if (!correct) throw "Wrong click delivered";
                    if (QGuiApplication::platformName() == "cocoa" && QCursor::pos() != target) {
                        throw "System cursor and delivered input disagree";
                    }
                }
                QPoint start, end;
                HI::GTThread::runInMainThread([&] {
                    start = area.mapToGlobal(QPoint(50, 120));
                    end = area.mapToGlobal(QPoint(400, 120));
                });
                HI::GTMouseDriver::moveTo(start);
                HI::GTMouseDriver::press(button);
                HI::GTMouseDriver::moveTo(end);
                HI::GTMouseDriver::release(button);
                HI::GTThread::waitForMainThread();
            }
            bool mouseOk = false;
            HI::GTThread::runInMainThread([&] {
                mouseOk = area.presses == 33 && area.releases == 33 &&
                          area.dragButtons == (Qt::LeftButton | Qt::RightButton | Qt::MiddleButton);
            });
            if (!mouseOk) throw "Missing mouse press/release/drag events";
            HI::GTMouseDriver::release();
            HI::GTThread::waitForMainThread();
            HI::GTThread::runInMainThread([&] { mouseOk = area.releases == 33; });
            if (!mouseOk) throw "Unheld button generated a duplicate release";
            for (int i = 0; i < 20; ++i) {
                QPoint target;
                HI::GTThread::runInMainThread([&] { target = area.mapToGlobal(QPoint(30 + i * 20, 60)); });
                HI::GTKeyboardDriver::keyPress(Qt::Key_Shift);
                HI::GTMouseDriver::click(target);
                HI::GTKeyboardDriver::keyRelease(Qt::Key_Shift);
                bool correct = false;
                HI::GTThread::runInMainThread([&] { correct = area.pressPosition == target && area.modifiers.testFlag(Qt::ShiftModifier); });
                if (!correct) throw "Shift-click was not delivered with its modifier";
            }
            for (int i = 0; i < (qEnvironmentVariableIsSet("QSPEC_PROBE_SHORT") ? 2 : 16); ++i) {
                int index = (i + 1) % 9;
                HI::GTComboBox::selectItemByIndex(&combo, index, HI::GTGlobals::UseKeyBoard);
                bool correct = false;
                HI::GTThread::runInMainThread([&] { correct = combo.currentIndex() == index && !accepted; });
                if (!correct) throw "Combo selection failed or Enter reached parent dialog";
            }
            HI::GTComboBox::selectItemByIndex(&groupedCombo, 5);
            HI::GTComboBox::selectItemByIndex(&groupedCombo, 1);
            HI::GTComboBox::selectItemByText(&groupedCombo, "fourth");
            bool exactTextOk = false;
            HI::GTThread::runInMainThread([&] { exactTextOk = groupedCombo.currentIndex() == 5; });
            if (!exactTextOk) throw "Combo selection changed case-sensitive matching";
            HI::GTComboBox::selectItemByText(&groupedCombo, "Fourth");
            HI::GTThread::runInMainThread([&] { exactTextOk = groupedCombo.currentIndex() == 6; });
            if (!exactTextOk) throw "Combo selection ignored exact text";

            QWidget* overflowButton = nullptr;
            HI::GTThread::runInMainThread([&] { overflowButton = overflowToolbar.widgetForAction(overflowAction); });
            HI::GTWidget::click(overflowButton);
            bool overflowOk = false;
            HI::GTThread::runInMainThread([&] { overflowOk = overflowTriggered; });
            if (!overflowOk) throw "Toolbar overflow click failed";

            QPointer<QScrollArea> scrollArea;
            QPointer<QPushButton> clippedButton;
            bool clippedButtonClicked = false;
            HI::GTThread::runInMainThread([&] {
                scrollArea = new QScrollArea(&dialog);
                scrollArea->setWindowFlags(Qt::Dialog);
                scrollArea->resize(220, 120);
                auto content = new QWidget;
                content->resize(700, 400);
                clippedButton = new QPushButton("Clipped control", content);
                clippedButton->setGeometry(500, 300, 150, 30);
                QObject::connect(clippedButton, &QPushButton::clicked, &dialog, [&] { clippedButtonClicked = true; });
                scrollArea->setWidget(content);
                scrollArea->show();
            });
            HI::GTThread::waitForMainThread();
            HI::GTWidget::click(clippedButton);
            bool scrollClickOk = false;
            HI::GTThread::runInMainThread([&] {
                scrollClickOk = clippedButtonClicked && scrollArea->horizontalScrollBar()->value() > 0
                               && scrollArea->verticalScrollBar()->value() > 0;
                delete scrollArea.data();
            });
            if (!scrollClickOk) throw "Click did not reveal a clipped control in a scroll area";

            HI::GTComboBox::selectItemByIndex(&combo, 0, HI::GTGlobals::UseMouse);
            HI::GTComboBox::selectItemByIndex(&combo, 2, HI::GTGlobals::UseMouse);
            bool mouseComboOk = false;
            HI::GTThread::runInMainThread([&] { mouseComboOk = combo.currentIndex() == 2; });
            if (!mouseComboOk) throw "Mouse combo selection failed";

            // A real selection handler can restore the previous item after a
            // nested dialog is canceled (MSA export's Custom region option).
            QMetaObject::Connection rollbackConnection;
            bool regionDialogRejected = false;
            HI::GTThread::runInMainThread([&] {
                rollbackConnection = QObject::connect(&combo, QOverload<int>::of(&QComboBox::currentIndexChanged), &dialog, [&](int index) {
                    if (index != 3) return;
                    QDialog regionDialog(&dialog);
                    QTimer::singleShot(50, &regionDialog, &QDialog::reject);
                    regionDialogRejected = regionDialog.exec() == QDialog::Rejected;
                    combo.setCurrentIndex(2);
                });
            });
            HI::GTComboBox::selectItemByIndex(&combo, 3, HI::GTGlobals::UseMouse);
            HI::GTThread::runInMainThread([&] {
                mouseComboOk = regionDialogRejected && combo.currentIndex() == 2;
                QObject::disconnect(rollbackConnection);
            });
            if (!mouseComboOk) throw "Canceled region selection did not restore the previous combo item";

            QPointer<MovingTree> movingTree;
            QTreeWidgetItem* targetItem = nullptr;
            HI::GTThread::runInMainThread([&] {
                movingTree = new MovingTree(&dialog);
                movingTree->setWindowFlags(Qt::Dialog);
                movingTree->resize(400, 200);
                movingTree->setMouseTracking(true);
                targetItem = new QTreeWidgetItem(movingTree, QStringList{"Target row"});
                movingTree->show();
            });
            HI::GTThread::waitForMainThread();
            HI::GTTreeWidget::click(targetItem);
            bool treeClickOk = false;
            HI::GTThread::runInMainThread([&] {
                treeClickOk = movingTree->moved && targetItem->isSelected()
                              && movingTree->selectedItems() == QList<QTreeWidgetItem*>{targetItem};
                delete movingTree.data();
            });
            if (!treeClickOk) throw "Tree click used stale row geometry after insertion";

            QPointer<QMenu> parentMenu;
            QPointer<QMenu> childMenu;
            bool menuTriggered = false;
            HI::GTThread::runInMainThread([&] {
                parentMenu = new QMenu(&dialog);
                childMenu = parentMenu->addMenu("Submenu");
                childMenu->addAction("Target", [&] { menuTriggered = true; });
                parentMenu->popup(dialog.mapToGlobal(QPoint(200, 100)));
            });
            HI::GTThread::waitForMainThread();
            HI::GTMenu::clickMenuItem(parentMenu, "Submenu", HI::GTGlobals::UseMouse, true);
            bool childStayedOpen = false;
            HI::GTThread::runInMainThread([&] {
                if (!childMenu->isVisible()) return;
                const QPoint global = QCursor::pos();
                const QPoint local = parentMenu->mapFromGlobal(global);
                // Cocoa can deliver this after Qt Test has already entered the
                // parent. There was no Leave; a duplicate must not close its child.
                QEnterEvent duplicateEnter(local, local, global);
                QCoreApplication::sendEvent(parentMenu, &duplicateEnter);
                childStayedOpen = childMenu->isVisible();
            });
            if (!childStayedOpen) throw "Duplicate parent Enter closed the submenu";
            HI::GTMenu::clickMenuItem(childMenu, "Target", HI::GTGlobals::UseMouse, true);
            HI::GTThread::runInMainThread([&] { delete parentMenu.data(); });
            if (!menuTriggered) throw "Submenu click did not trigger target";

            QPointer<QDialog> movingDialog;
            QPointer<MovingButton> movingButton;
            bool movingClicked = false;
            bool decoyClicked = false;
            HI::GTThread::runInMainThread([&] {
                movingDialog = new QDialog(&dialog);
                movingDialog->resize(600, 200);
                auto decoy = new QPushButton("Wrong target", movingDialog);
                decoy->setGeometry(20, 40, 150, 40);
                movingButton = new MovingButton("Moving target", movingDialog);
                movingButton->setGeometry(decoy->geometry());
                movingButton->setMouseTracking(true);
                QObject::connect(movingButton, &QPushButton::clicked, [&] { movingClicked = true; });
                QObject::connect(decoy, &QPushButton::clicked, [&] { decoyClicked = true; });
                movingDialog->show();
            });
            HI::GTThread::waitForMainThread();
            HI::GTWidget::click(movingButton);
            bool movingClickOk = false;
            HI::GTThread::runInMainThread([&] {
                movingClickOk = movingButton->moved && movingClicked && !decoyClicked;
                delete movingDialog.data();
            });
            if (!movingClickOk) throw "Click used stale geometry after the target moved";
            HI::GTThread::waitForMainThread();
            QPoint areaPoint, textPoint, modalPoint;
            HI::GTThread::runInMainThread([&] {
                areaPoint = area.mapToGlobal(QPoint(250, 60));
                textPoint = text.mapToGlobal(text.rect().center());
                modalPoint = modalButton.mapToGlobal(modalButton.rect().center());
            });
            HI::GTMouseDriver::moveTo(areaPoint);
            HI::GTMouseDriver::doubleClick();
            HI::GTMouseDriver::scroll(3);
            HI::GTThread::waitForMainThread();
            bool extraMouseOk = false;
            HI::GTThread::runInMainThread([&] { extraMouseOk = area.doubleClicks == 1 && area.wheelDelta == 360; });
            if (!extraMouseOk) throw "Double click or wheel event was lost";
            QPoint childPoint;
            HI::GTThread::runInMainThread([&] {
                wheelChild.show();
                childPoint = wheelChild.mapToGlobal(wheelChild.rect().center());
            });
            HI::GTMouseDriver::moveTo(childPoint);
            HI::GTMouseDriver::scroll(1);
            HI::GTThread::runInMainThread([&] {
                extraMouseOk = area.wheelDelta == 480;
                wheelChild.hide();
            });
            if (!extraMouseOk) throw "Ignored wheel event did not propagate to parent widget";
            HI::GTMouseDriver::click(textPoint);
            HI::GTKeyboardDriver::keySequence("aB9!_-");
            bool textOk = false;
            HI::GTThread::runInMainThread([&] { textOk = text.text() == "aB9!_-"; std::fprintf(stderr, "Typed text: [%s]\n", text.text().toUtf8().constData()); });
            if (!textOk) throw "Typed text differs";
            HI::GTKeyboardDriver::keyClick('a', Qt::ControlModifier);
            HI::GTKeyboardDriver::keyClick(Qt::Key_Backspace);
            HI::GTThread::runInMainThread([&] { textOk = text.text().isEmpty(); });
            if (!textOk) throw "Select all shortcut failed";
            HI::GTKeyboardDriver::keyPress(Qt::Key_Shift);
            HI::GTKeyboardDriver::keyClick('a');
            HI::GTKeyboardDriver::releasePressedKeys();
            HI::GTKeyboardDriver::keyClick('b');
            HI::GTThread::runInMainThread([&] { textOk = text.text() == "Ab"; });
            if (!textOk) throw "Held modifier or cleanup failed";
            HI::GTKeyboardDriver::keyClick('8', Qt::ShiftModifier);
            HI::GTKeyboardDriver::keyPress(Qt::Key_Shift);
            HI::GTKeyboardDriver::keyClick('1');
            HI::GTKeyboardDriver::keyRelease(Qt::Key_Shift);
            HI::GTThread::runInMainThread([&] { textOk = text.text() == "Ab*!"; });
            if (!textOk) throw "Shifted punctuation failed";

            QPoint multilinePoint;
            HI::GTThread::runInMainThread([&] { multilinePoint = multilineText.mapToGlobal(multilineText.rect().center()); });
            HI::GTMouseDriver::click(multilinePoint);
            HI::GTKeyboardDriver::keySequence(">seq_name\nACGT\n");
            HI::GTThread::runInMainThread([&] { textOk = multilineText.toPlainText() == ">seq_name\nACGT\n"; });
            if (!textOk) throw "Multiline text input failed";

            HI::GTMouseDriver::click(modalPoint);
            bool modalVisible = false;
            HI::GTThread::runInMainThread([&] { modalVisible = nestedDialog && nestedDialog->isVisible(); });
            if (!modalVisible) throw "Nested modal dialog did not open";
            HI::GTKeyboardDriver::keyClick(Qt::Key_Escape);
            HI::GTThread::runInMainThread([&] { modalVisible = nestedDialog && nestedDialog->isVisible(); });
            if (modalVisible) throw "Input blocked in nested modal event loop";
            HI::GTThread::runInMainThread([&] { timerModal = true; });
            HI::GTMouseDriver::click(modalPoint);
            HI::GTThread::runInMainThread([&] { modalVisible = nestedDialog && nestedDialog->isVisible(); });
            if (!modalVisible) throw "Timer-created modal dialog did not open";
            HI::GTKeyboardDriver::keyClick(Qt::Key_Escape);
            HI::GTThread::runInMainThread([&] { modalVisible = nestedDialog && nestedDialog->isVisible(); });
            if (modalVisible) throw "Input blocked in timer-created modal dialog";

            QPoint selectionStart, selectionEnd;
            int pressesBeforeDrag = 0;
            int releasesBeforeDrag = 0;
            HI::GTThread::runInMainThread([&] {
                selectionStart = area.mapToGlobal(QPoint(20, 30));
                selectionEnd = area.mapToGlobal(QPoint(150, 70));
                pressesBeforeDrag = area.presses;
                releasesBeforeDrag = area.releases;
                area.dragButtons = Qt::NoButton;
            });
            HI::GTMouseDriver::dragAndDrop(selectionStart, selectionEnd);
            bool selectionOk = false;
            HI::GTThread::runInMainThread([&] {
                selectionOk = area.presses == pressesBeforeDrag + 1 && area.releases == releasesBeforeDrag + 1
                              && area.dragButtons == Qt::LeftButton;
            });
            if (!selectionOk) throw "Selection drag lost its mouse press, movement or release";

            QPoint dragStart, dragEnd;
            HI::GTThread::runInMainThread([&] {
                dragStart = dragSource.viewport()->mapToGlobal(dragSource.visualItemRect(dragSource.item(0)).center());
                dragEnd = dragTarget.viewport()->mapToGlobal(dragTarget.viewport()->rect().center());
            });
            HI::GTMouseDriver::dragAndDrop(dragStart, dragEnd);
            bool dropOk = false;
            HI::GTThread::runInMainThread([&] {
                dropOk = dragSource.count() == 1 && dragTarget.count() == 1 && dragTarget.item(0)->text() == "Qt drag payload";
            });
            if (!dropOk) throw "QDrag payload was not copied to the target";
            HI::GTThread::runInMainThread([&] { dragSource.delayNextDrag = true; });
            HI::GTMouseDriver::dragAndDrop(dragStart, dragEnd);
            HI::GTThread::runInMainThread([&] {
                dropOk = !dragSource.delayNextDrag && dragSource.count() == 1 && dragTarget.count() == 2
                         && dragTarget.item(0)->text() == "Qt drag payload" && dragTarget.item(1)->text() == "Qt drag payload";
            });
            if (!dropOk) throw "QDrag payload was lost while the GUI thread was busy";
            bool nestedWaitCompleted = false;
            QTimer nestedWait;
            nestedWait.setSingleShot(true);
            QObject::connect(&nestedWait, &QTimer::timeout, [&] {
                HI::GTThread::waitForMainThread();
                nestedWaitCompleted = true;
            });
            nestedWait.start(10);
            HI::GTThread::waitForMainThread();
            if (!nestedWaitCompleted) throw "GUI wait did not service a nested test-thread waiter";
            for (int i = 0; i < 100; ++i) {
                HI::GTThread::waitForMainThread();
                bool ranOnGuiThread = false;
                HI::GTThread::runInMainThread([&] {
                    ranOnGuiThread = QThread::currentThread() == app.thread();
                });
                if (!ranOnGuiThread) throw "Synchronous GUI callback did not complete on the GUI thread";
            }
            std::puts("PASS: mouse input, grouped combos, toolbar overflow, wheel propagation, multiline text, shifted symbols, shortcuts, direct and timer-created modal dialogs, selection drag, native drag with a busy GUI, nested wait and 100 GUI barriers");
        } catch (HI::GUITestOpStatus* error) {
            std::fprintf(stderr, "FAIL: %s\n", error->getError().toUtf8().constData()); exitCode = 1;
        } catch (const char* error) {
            std::fprintf(stderr, "FAIL: %s\n", error); exitCode = 1;
        }
        QMetaObject::invokeMethod(&app, [&, exitCode] { app.exit(exitCode); }, Qt::QueuedConnection);
    });
    worker->start();
    int result = app.exec();
    worker->wait(1000);
    return result;
}
