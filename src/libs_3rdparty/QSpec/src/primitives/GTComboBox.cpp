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

#include "primitives/GTComboBox.h"
#include <utils/GTThread.h>

#include <QListView>
#include <memory>
#include <QPointer>
#include <QStandardItemModel>

#include "drivers/GTKeyboardDriver.h"
#include "drivers/GTMouseDriver.h"
#include "drivers/GTQtInputDriver.h"
#include "primitives/GTWidget.h"

namespace HI {

#define GT_CLASS_NAME "GTComboBox"

#ifdef Q_OS_DARWIN
static void selectItemWithKeyboardMac(QComboBox* comboBox, int index) {
    QPointer<QComboBox> guardedCombo;
    int currentIndex = -1;
    bool popupVisible = false;
    QPoint clickPoint;
    GTThread::runInMainThread([&]() {
        guardedCombo = comboBox;
        GT_CHECK(index >= 0 && index < comboBox->count(), "Invalid combo box index");
        currentIndex = comboBox->currentIndex();
        popupVisible = comboBox->view()->isVisible();
        clickPoint = comboBox->isEditable()
                         ? comboBox->mapToGlobal(QPoint(comboBox->width() - 10, 10))
                         : GTWidget::getWidgetVisibleCenterGlobal(comboBox);
    });
    GT_CHECK(!GTGlobals::getOpStatus().hasError(), "Can't inspect combo box");
    if (currentIndex == index) {
        return;
    }

    // Native events must be dispatched while the main event loop is free to handle them.
    if (!popupVisible) {
        GTMouseDriver::click(clickPoint);
    }
    for (int elapsed = 0; elapsed < GT_OP_WAIT_MILLIS; elapsed += GT_OP_CHECK_MILLIS) {
        GTThread::runInMainThread([&]() {
            GT_CHECK(!guardedCombo.isNull(), "Combo box was destroyed while opening its popup");
            popupVisible = guardedCombo->view()->isVisible();
            if (popupVisible) {
                currentIndex = guardedCombo->view()->currentIndex().row();
            }
        });
        GT_CHECK(!GTGlobals::getOpStatus().hasError(), "Can't inspect combo box popup");
        if (popupVisible) {
            break;
        }
        GTGlobals::sleep(GT_OP_CHECK_MILLIS);
    }
    GT_CHECK(popupVisible, "Combo box popup did not open; refusing to send Enter to its parent dialog");
    GT_CHECK(currentIndex >= 0, "Combo box popup has no current item");

    // Arrow navigation skips separators and disabled/group-header rows.
    // Count actual selectable rows, not the distance between model indexes.
    int keyCount = 0;
    GTThread::runInMainThread([&]() {
        GT_CHECK(!guardedCombo.isNull(), "Combo box was destroyed before navigation");
        const int direction = index > currentIndex ? 1 : -1;
        const auto model = guardedCombo->model();
        const auto root = guardedCombo->rootModelIndex();
        for (int row = currentIndex + direction; row != index + direction; row += direction) {
            const auto flags = model->flags(model->index(row, guardedCombo->modelColumn(), root));
            const bool selectable = flags.testFlag(Qt::ItemIsEnabled) && flags.testFlag(Qt::ItemIsSelectable);
            GT_CHECK(row != index || selectable, "Requested combo box item is not selectable");
            if (selectable) {
                ++keyCount;
            }
        }
    });
    GT_CHECK(!GTGlobals::getOpStatus().hasError(), "Can't inspect combo box navigation");
    Qt::Key key = index > currentIndex ? Qt::Key_Down : Qt::Key_Up;
    for (int i = 0; i < keyCount; i++) {
        GTKeyboardDriver::keyClick(key);
        GTThread::waitForMainThread();
    }
    GTThread::runInMainThread([&]() {
        GT_CHECK(!guardedCombo.isNull(), "Combo box was destroyed while selecting an item");
        GT_CHECK(guardedCombo->view()->isVisible(), "Combo box popup closed before confirming selection");
        GT_CHECK(guardedCombo->view()->currentIndex().row() == index, "Combo box popup did not select the requested item");
    });
    GT_CHECK(!GTGlobals::getOpStatus().hasError(), "Can't confirm combo box selection");
    GTKeyboardDriver::keyClick(Qt::Key_Enter);
    GTThread::waitForMainThread();
}
#endif

// Keep input on the test thread: GUI callbacks only inspect or scroll the
// lazily created popup. A click can itself open a nested event loop.
static void selectItemWithMouseQt(QComboBox* comboBox, int index) {
    QPointer<QComboBox> combo(comboBox);
    bool selected = false;
    bool popupVisible = false;
    QPoint arrow;
    GTThread::runInMainThread([&] {
        GT_CHECK(index >= 0 && index < combo->count(), "Invalid combo box index");
        selected = combo->currentIndex() == index;
        popupVisible = combo->view()->isVisible();
        if (combo->isEditable()) arrow = QPoint(combo->width() - 10, 10);
    });
    if (selected) return;
    if (!popupVisible) GTWidget::click(combo, Qt::LeftButton, arrow);
    QPointer<QAbstractItemView> view;
    QModelIndex modelIndex;
    GTThread::runInMainThread([&] {
        GT_CHECK(combo, "Combo box was destroyed while opening its popup");
        view = combo->view();
        GT_CHECK(view->isVisible(), "Combo box popup did not open");
        modelIndex = combo->model()->index(index, combo->modelColumn(), combo->rootModelIndex());
        auto flags = modelIndex.flags();
        GT_CHECK(flags.testFlag(Qt::ItemIsEnabled) && flags.testFlag(Qt::ItemIsSelectable), "Combo box item is not selectable");
        view->scrollTo(modelIndex);
    });
    GTThread::waitForMainThread();
    QPointer<QWidget> viewport;
    QPoint position;
    GTThread::runInMainThread([&] {
        GT_CHECK(view && view->isVisible(), "Combo box popup closed before selection");
        viewport = view->viewport();
        const QRect visible = view->visualRect(modelIndex).intersected(viewport->rect());
        GT_CHECK(!visible.isEmpty(), "Combo box item is outside its viewport");
        position = visible.center();
    });
    // A selection handler may open a dialog and restore the previous index on
    // Cancel. Observe the selection itself, not its state after that handler.
    auto selectedIndex = std::make_shared<bool>(false);
    QMetaObject::Connection selectionConnection;
    GTThread::runInMainThread([&] {
        GT_CHECK(combo, "Combo box was destroyed before selection");
        selectionConnection = QObject::connect(combo, QOverload<int>::of(&QComboBox::currentIndexChanged), combo,
                                               [selectedIndex, index](int current) {
                                                   if (current == index) *selectedIndex = true;
                                               });
    });
    GTWidget::click(viewport, Qt::LeftButton, position);
    GTThread::runInMainThread([&] {
        QObject::disconnect(selectionConnection);
        GT_CHECK(*selectedIndex, "Combo box did not select the requested item");
    });
}

void GTComboBox::selectItemByIndex(QComboBox* comboBox, int index, GTGlobals::UseMethod method) {
    GT_CHECK(comboBox != nullptr, "QComboBox* == NULL");
    if (GTQtInputDriver::isEnabled() && !GTThread::isMainThread() && method == GTGlobals::UseMouse) {
        selectItemWithMouseQt(comboBox, index);
        return;
    }
#ifdef Q_OS_DARWIN
    if (!GTThread::isMainThread() && (method == GTGlobals::UseKey || method == GTGlobals::UseKeyBoard)) {
        selectItemWithKeyboardMac(comboBox, index);
        return;
    }
#endif
    if (comboBox->currentIndex() == index) {
        return;
    }

    // Access to the internal comboBox->view() must be done from the main thread (the view is lazily instantiated).
    class MainThreadAction : public CustomScenario {
    public:
        MainThreadAction(QComboBox* comboBox, int index, GTGlobals::UseMethod method)
            : comboBox(comboBox), index(index), method(method) {
        }
        void run() override {
            int itemsCount = comboBox->count();
            GT_CHECK(index >= 0 && index < itemsCount, "invalid index: " + QString::number(index) + ", count: " + QString::number(itemsCount));

            if (comboBox->isEditable()) {
                GTWidget::click(comboBox, Qt::LeftButton, QPoint(comboBox->rect().width() - 10, 10));
                GTThread::waitForMainThread();
            } else if (!comboBox->view()->isVisible()) {  // activate dropdown if it is not visible.
                GTWidget::click(comboBox);
                GTThread::waitForMainThread();
            }

            switch (method) {
                case GTGlobals::UseKey:
                case GTGlobals::UseKeyBoard: {
                    int currentIndex = comboBox->currentIndex() == -1 ? 0 : comboBox->currentIndex();
                    Qt::Key key = index > currentIndex ? Qt::Key_Down : Qt::Key_Up;
                    int pressCount = qAbs(index - currentIndex);
                    for (int i = 0; i < pressCount; i++) {
                        GTKeyboardDriver::keyClick(key);
                        GTThread::waitForMainThread();
                    }
                    break;
                }
                case GTGlobals::UseMouse: {
                    auto listView = comboBox->findChild<QListView*>();
                    GT_CHECK(listView != nullptr, "list view not found");
                    QModelIndex modelIndex = listView->model()->index(index, 0);
                    GTWidget::scrollToIndex(listView, modelIndex);
#ifdef Q_OS_DARWIN
                    // Due to animation a single scroll on MacOS is not enough for long lists. See GUITest_common_scenarios_create_annotation_widget_test_0002.
                    GTWidget::scrollToIndex(listView, modelIndex);
#endif
                    QRect rect = listView->visualRect(modelIndex);
                    QPoint itemPointLocal = rect.topLeft() + QPoint(25, rect.height() / 2);  // Why +25px: Qt 5.12 may report too big rect with the center() out of the item.
                    QPoint itemPointGlobal = listView->viewport()->mapToGlobal(itemPointLocal);
                    qDebug("GT_DEBUG_MESSAGE moving to the list item: %d %d -> %d %d", QCursor::pos().x(), QCursor::pos().y(), itemPointGlobal.x(), itemPointGlobal.y());
                    GTMouseDriver::moveTo(itemPointGlobal);
                    break;
                }
                default:
                    GT_FAIL("Unexpected method", );
            }
        }
        QComboBox* comboBox;
        int index;
        GTGlobals::UseMethod method;
    };
    GTThread::runInMainThread(new MainThreadAction(comboBox, index, method));
    // Activate the final action from a separate thread. Reason: it may trigger other popups or dialogs (they can't be processed in the main thread).
    if (method == GTGlobals::UseMouse) {
        GTMouseDriver::click();
    } else {
        GTKeyboardDriver::keyClick(Qt::Key_Enter);
    }
}

void GTComboBox::selectItemByText(QComboBox* comboBox, const QString& text, GTGlobals::UseMethod method) {
    GT_CHECK(comboBox != nullptr, "QComboBox* == NULL");
    int index = -1;
    GTThread::runInMainThread([&] {
        // Group headers may have the same text as an item. Select only rows
        // reachable by the user; grouped delegates may pad the display text.
        for (bool trim : {false, true}) {
            for (int row = 0; row < comboBox->count(); ++row) {
                const auto modelIndex = comboBox->model()->index(row, comboBox->modelColumn(), comboBox->rootModelIndex());
                const auto flags = comboBox->model()->flags(modelIndex);
                const QString itemText = trim ? comboBox->itemText(row).trimmed() : comboBox->itemText(row);
                if (flags.testFlag(Qt::ItemIsEnabled) && flags.testFlag(Qt::ItemIsSelectable)
                    && itemText == text) {
                    index = row;
                    return;
                }
            }
        }
    });
    GT_CHECK(index != -1, "Selectable text " + text + " was not found");
    selectItemByIndex(comboBox, index, method);
}

void GTComboBox::selectItemByText(const QString& comboBoxName, QWidget* parent, const QString& text, GTGlobals::UseMethod method) {
    selectItemByText(GTWidget::findComboBox(comboBoxName, parent), text, method);
}

QString GTComboBox::getCurrentText(QComboBox* const comboBox) {

    GT_CHECK_RESULT(comboBox != nullptr, "comboBox is NULL", "");
    return comboBox->currentText();
}

QString GTComboBox::getCurrentText(const QString& comboBoxName, QWidget* parent) {
    return getCurrentText(GTWidget::findComboBox(comboBoxName, parent));
}

QStringList GTComboBox::getValues(QComboBox* comboBox) {
    QStringList result;
    GT_CHECK_RESULT(comboBox != nullptr, "Combobox is NULL", result);
    for (int i = 0; i < comboBox->count(); i++) {
        result << comboBox->itemText(i);
    }
    return result;
}


void GTComboBox::checkValues(QComboBox* comboBox, const QStringList& values) {
    GT_CHECK(comboBox != nullptr, "comboBox is NULL");

    GTWidget::setFocus(comboBox);
    GTGlobals::sleep();

    auto view = comboBox->findChild<QListView*>();
    GT_CHECK(view != nullptr, "list view is not found");
    auto model = dynamic_cast<QStandardItemModel*>(view->model());
    GT_CHECK(model != nullptr, "model is not found");
    QList<QStandardItem*> items = model->findItems("", Qt::MatchContains);

    for (QStandardItem* item : items) {
        if (values.contains(item->data().toString())) {
            if (item->checkState() != Qt::Checked) {
                QModelIndex modelIndex = item->index();
                view->scrollTo(modelIndex);
                GTGlobals::sleep(500);
                QRect itemRect = view->visualRect(modelIndex);
                QPoint checkPoint(itemRect.left() + 10, itemRect.center().y());
                GTMouseDriver::moveTo(view->viewport()->mapToGlobal(checkPoint));
                GTMouseDriver::click();
                GTGlobals::sleep(500);
                GT_CHECK(item->checkState() == Qt::Checked, "Item is not checked: " + item->data().toString());
            }
        } else {
            if (item->checkState() == Qt::Checked) {
                QModelIndex modelIndex = item->index();
                view->scrollTo(modelIndex);
                GTGlobals::sleep(500);
                QRect itemRect = view->visualRect(modelIndex);
                QPoint checkPoint(itemRect.left() + 10, itemRect.center().y());
                GTMouseDriver::moveTo(view->viewport()->mapToGlobal(checkPoint));
                GTMouseDriver::click();
                GTGlobals::sleep(500);
                GT_CHECK(item->checkState() != Qt::Checked, "Item is checked: " + item->data().toString());
            }
        }
    }
}

void GTComboBox::checkValuesPresence(QComboBox* comboBox, const QStringList& values, bool exactList) {
    GT_CHECK(comboBox != nullptr, "ComboBox is NULL");

    if (exactList) {
        GT_CHECK(comboBox->count() == values.size(), QString("Expected %1 values, but actual number is %2").arg(values.size()).arg(comboBox->count()));
    }

    for (const QString& s : qAsConst(values)) {
        int index = comboBox->findText(s);
        GT_CHECK(index != -1, "ComboBox item with text not found: " + s);
    }
}

void GTComboBox::checkCurrentValue(QComboBox* comboBox, const QString& expectedText) {
    GT_CHECK(comboBox != nullptr, "ComboBox is NULL");
    QString currentText = comboBox->currentText();
    GT_CHECK(currentText == expectedText, QString("Unexpected value: expected '%1', got '%2'").arg(expectedText).arg(currentText));
}

void GTComboBox::checkCurrentUserDataValue(QComboBox* comboBox, const QString& expectedValue) {
    GT_CHECK(comboBox != nullptr, "ComboBox is NULL");
    QString dataValue = comboBox->currentData(Qt::UserRole).toString();
    GT_CHECK(dataValue == expectedValue, QString("Unexpected user data value: expected '%1', got '%2'").arg(expectedValue).arg(dataValue));
}

#undef GT_CLASS_NAME

}  // namespace HI
