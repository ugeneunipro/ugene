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

#include <primitives/GTWidget.h>

#include <U2Core/AppContext.h>
#include <U2Core/AppResources.h>
#include <QUuid>
#include <atomic>
#include <U2Core/Task.h>

#include "GTUtilsTask.h"

namespace U2 {

struct GTTaskBlocker::State : std::enable_shared_from_this<GTTaskBlocker::State> {
    QString taskName;
    AppResourceSemaphore* resource = nullptr;
    QObject* context = nullptr;
    std::atomic<bool> released{false};

    void watch(Task* task) {
        if (released) {
            return;
        }
        if (task->getTaskName() == taskName && task->getState() == Task::State_New) {
            task->addTaskResource(TaskResourceUsage(resource->id, 1, TaskResourceStage::Prepare));
        }
        QObject::connect(task, &Task::si_subtaskAdded, context, [self = shared_from_this()](Task* child) { self->watch(child); });
        for (Task* child : task->getPureSubtasks()) {
            watch(child);
        }
    }

    void release() {
        if (!released.exchange(true)) {
            resource->release(1);
            context->deleteLater();
        }
    }
};

GTTaskBlocker::GTTaskBlocker(const QString& taskName) : state(std::make_shared<State>()) {
    GTThread::runInMainThread([&]() {
        state->taskName = taskName;
        state->context = new QObject(AppContext::getTaskScheduler());
        state->resource = new AppResourceSemaphore("GUI test barrier " + QUuid::createUuid().toString());
        // The pool owns this resource until shutdown: tasks may still reference it after release().
        AppResourcePool::instance()->registerResource(state->resource);
        state->resource->acquire(1);
        QObject::connect(AppContext::getTaskScheduler(), &TaskScheduler::si_topLevelTaskRegistered,
                         state->context, [self = state](Task* task) { self->watch(task); });
    });
}

GTTaskBlocker::~GTTaskBlocker() {
    release();
}

void GTTaskBlocker::release() {
    if (state->resource != nullptr) {
        state->release();
    }
}

void GTTaskBlocker::releaseWhenFinished(const QString& taskName) {
    GTThread::runInMainThread([&]() {
        QObject::connect(AppContext::getTaskScheduler(), &TaskScheduler::si_stateChanged,
                         state->context, [self = state, taskName](Task* task) {
            if (task->getTaskName() == taskName && task->isFinished()) {
                self->release();
            }
        });
    });
}

#define GT_CLASS_NAME "GTUtilsTask"

Task* GTUtilsTask::getTaskByName(const QString& taskName, const GTGlobals::FindOptions& options) {
    TaskScheduler* scheduler = AppContext::getTaskScheduler();
    GT_CHECK_RESULT(scheduler != nullptr, "task scheduler is NULL", {});
    QList<Task*> allTasks = scheduler->getTopLevelTasks();
    Task* result = nullptr;
    for (int i = 0; i < allTasks.size(); i++) {
        Task* task = allTasks[i];
        QString name = task->getTaskName();
        if (name == taskName) {
            CHECK_SET_ERR_RESULT(result == nullptr, "Found multiple tasks with the same name: " + taskName + ", example: " + name, nullptr);
            result = task;
        }
        allTasks << task->getPureSubtasks();
    }
    GT_CHECK_RESULT(result != nullptr || !options.failIfNotFound, "No top-level with name " + taskName, nullptr);
    return result;
}

void GTUtilsTask::checkNoTask(const QString& taskName) {
    Task* task = getTaskByName(taskName, {false});
    GT_CHECK(task == nullptr, "task " + taskName + " unexpectedly found");
}

void GTUtilsTask::waitTaskStart(const QString& taskName, int timeout) {
    Task* task = nullptr;
    for (int time = 0; time < timeout && task == nullptr; time += GT_OP_CHECK_MILLIS) {
        GTGlobals::sleep(time > 0 ? GT_OP_CHECK_MILLIS : 0);
        task = getTaskByName(taskName, {false});
    }
    GT_CHECK(task != nullptr, "waitTaskStart: task '" + taskName + "' is not found");
}

void GTUtilsTask::cancelAllTasks() {
    class CancelAllTasksScenario : public CustomScenario {
    public:
        void run() override {
            AppContext::getTaskScheduler()->cancelAllTasks();
        }
    };
    GTThread::runInMainThread(new CancelAllTasksScenario());
}

#undef GT_CLASS_NAME
}  // namespace U2
