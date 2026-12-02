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

#include "GTGlobals.h"

#include <memory>

class Task;

namespace U2 {
using namespace HI;

/** Keeps matching tasks pending until the test has performed a concurrent UI action. */
class GTTaskBlocker {
public:
    explicit GTTaskBlocker(const QString& taskName);
    ~GTTaskBlocker();
    void release();
    void releaseWhenFinished(const QString& taskName);
    GTTaskBlocker(const GTTaskBlocker&) = delete;
    GTTaskBlocker& operator=(const GTTaskBlocker&) = delete;
private:
    struct State;
    std::shared_ptr<State> state;
};

/**
 * Low level task utilities.
 * Use GTUtilsTaskTreeView for normal GUI tests (a usual user experience).
 * Use this class only for low-level checks & waits.
 */
class GTUtilsTask {
public:
    static void checkNoTask(const QString& taskName);

    static void waitTaskStart(const QString& taskName, int timeout = 180000);

    /** Cancels all active tasks using direct call to TaskScheduler. */
    static void cancelAllTasks();

private:
    static Task* getTaskByName(const QString& taskName, const GTGlobals::FindOptions& options = {});
};

}  // namespace U2
