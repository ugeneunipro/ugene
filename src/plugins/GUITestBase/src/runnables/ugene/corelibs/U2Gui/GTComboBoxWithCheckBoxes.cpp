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

#include "GTComboBoxWithCheckBoxes.h"
#include <utils/GTThread.h>

#include <QListView>
#include <QPointer>
#include <QStandardItemModel>

#include <U2Core/Log.h>
#include <U2Core/U2SafePoints.h>

#include "drivers/GTKeyboardDriver.h"
#include "drivers/GTMouseDriver.h"
#include "primitives/GTWidget.h"

namespace U2 {

#define GT_CLASS_NAME "GTComboBoxWithCheckBoxes"

void GTComboBoxWithCheckBoxes::selectItemByIndex(QComboBox* comboBox, const QList<int>& indexes, GTGlobals::UseMethod method) {
    GT_CHECK(comboBox != nullptr, "QComboBox* == NULL");

    // Inspect Qt widgets in the GUI thread, but dispatch input from the test
    // thread so popup handlers can enter a nested event loop.
    QPointer<QComboBox> combo(comboBox);
    QPointer<QAbstractItemView> view;
    int itemsCount = 0;
    GTThread::runInMainThread([&] {
        view = combo->view();
        itemsCount = combo->count();
        for (int index : indexes) {
            GT_CHECK(index >= 0 && index < itemsCount, "Invalid checkbox item index");
        }
    });
    GTWidget::click(combo);
    const bool useKeyboard = method == GTGlobals::UseKey || method == GTGlobals::UseKeyBoard;
    GT_CHECK(useKeyboard || method == GTGlobals::UseMouse, "Unexpected method");
    if (useKeyboard) GTKeyboardDriver::keyClick(Qt::Key_Home);
    for (int index = 0; index < itemsCount; ++index) {
        const auto expectedState = indexes.contains(index) ? Qt::Checked : Qt::Unchecked;
        bool needsToggle = false;
        QPoint point;
        QPointer<QWidget> viewport;
        GTThread::runInMainThread([&] {
            GT_CHECK(combo && view && view->isVisible(), "Checkbox combo popup is not visible");
            const auto modelIndex = combo->model()->index(index, combo->modelColumn(), combo->rootModelIndex());
            GT_CHECK(modelIndex.isValid(), "Invalid checkbox model index");
            needsToggle = modelIndex.data(Qt::CheckStateRole).toInt() != expectedState;
            if (needsToggle && !useKeyboard) view->scrollTo(modelIndex);
        });
        if (needsToggle) {
            if (useKeyboard) {
                GTKeyboardDriver::keyClick(Qt::Key_Space);
            } else {
                GTThread::waitForMainThread();
                GTThread::runInMainThread([&] {
                    GT_CHECK(combo && view && view->isVisible(), "Checkbox combo popup closed before click");
                    const auto modelIndex = combo->model()->index(index, combo->modelColumn(), combo->rootModelIndex());
                    viewport = view->viewport();
                    const QRect rect = view->visualRect(modelIndex);
                    point = rect.topLeft() + QPoint(12, rect.height() / 2);
                    GT_CHECK(viewport->rect().contains(point), "Checkbox is outside the viewport");
                });
                GTWidget::click(viewport, Qt::LeftButton, point);
            }
        }
        GTThread::runInMainThread([&] {
            GT_CHECK(combo, "Checkbox combo was destroyed");
            const auto modelIndex = combo->model()->index(index, combo->modelColumn(), combo->rootModelIndex());
            GT_CHECK(modelIndex.data(Qt::CheckStateRole).toInt() == expectedState, "Checkbox state did not change as expected");
        });
        if (useKeyboard && index + 1 < itemsCount) GTKeyboardDriver::keyClick(Qt::Key_Down);
    }
    GTKeyboardDriver::keyClick(Qt::Key_Escape);
}

void GTComboBoxWithCheckBoxes::selectItemByText(QComboBox* comboBox, const QStringList& texts, GTGlobals::UseMethod method) {
    GT_CHECK(comboBox != nullptr, "QComboBox* == NULL");

    QList<int> indexes;
    for (const auto& text : qAsConst(texts)) {
        int index = comboBox->findText(text, Qt::MatchExactly);
        GT_CHECK(index != -1, "Text " + text + " was not found");

        indexes << index;
    }

    selectItemByIndex(comboBox, indexes, method);
}

void GTComboBoxWithCheckBoxes::selectItemByText(const QString& comboBoxName, QWidget* parent, const QStringList& texts, GTGlobals::UseMethod method) {
    selectItemByText(GTWidget::findComboBox(comboBoxName, parent), texts, method);
}

QStringList GTComboBoxWithCheckBoxes::getCheckedItemsTexts(const QString& comboBoxName, QWidget* parent) {
    auto cb = GTWidget::findComboBox(comboBoxName, parent);
    GT_CHECK_RESULT(cb != nullptr, "QComboBox* == nullptr", QStringList());

    QStandardItemModel* standartModel = qobject_cast<QStandardItemModel*>(cb->model());
    GT_CHECK_RESULT(standartModel != nullptr, "QStandardItemModel* == nullptr", QStringList());

    QStringList result;
    int itemsCount = cb->count();
    for (int index = 0; index < itemsCount; index++) {
        QStandardItem* currentItem = standartModel->item(index);
        GT_CHECK_RESULT(currentItem != nullptr, "QStandardItem* == nullptr", QStringList());

        auto state = static_cast<Qt::CheckState>(currentItem->data(Qt::CheckStateRole).toInt());
        CHECK_CONTINUE(state == Qt::Checked);

        auto text = currentItem->text();
        result << text;
    }

    return result;
}

#undef GT_CLASS_NAME

}  // namespace U2
