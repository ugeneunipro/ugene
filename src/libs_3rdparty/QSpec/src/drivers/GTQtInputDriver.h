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

#pragma once

#include <QPoint>
#include <QString>

class QWidget;
class QAbstractItemView;
class QPersistentModelIndex;

namespace HI {

// Default macOS backend. UGENE_GUI_TEST_INPUT_DRIVER=qt selects it explicitly;
// UGENE_GUI_TEST_INPUT_DRIVER=native selects the legacy backend.
class GTQtInputDriver {
public:
    static bool isEnabled();
    static bool clickItemView(QAbstractItemView* view, const QPersistentModelIndex& index, Qt::MouseButton button, bool wholeRow = false, bool doubleClick = false);
    static bool clickWidget(QWidget* widget, Qt::MouseButton button, const QPoint& point = {});
    static bool moveTo(const QPoint& position);
    static bool dragAndDrop(const QPoint& start, const QPoint& end);
    static bool press(Qt::MouseButton button);
    static bool release(Qt::MouseButton button);
    static bool doubleClick();
    static bool scroll(int value);
    static bool keyEvent(bool press, Qt::Key key, Qt::KeyboardModifiers modifiers);
    static bool keyEvent(bool press, char key, Qt::KeyboardModifiers modifiers);
    static void releaseButtons();
    static void releaseKeys();
};

}  // namespace HI
