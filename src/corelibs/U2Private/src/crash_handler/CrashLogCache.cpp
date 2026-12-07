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

#include "CrashLogCache.h"

#include <chrono>
#include <mutex>

#include <U2Core/AppResources.h>
#include <U2Core/Timer.h>
#include <U2Core/U2SqlHelpers.h>

namespace U2 {

void CrashLogCache::onMessage(const LogMessage& msg) {
    if (!(messageCount++ % logMemoryInfoEvery)) {
        cmdLog.trace(formMemInfo());
    }

    if (!filter.isEmpty() && !filter.matches(msg)) {
        return;
    }

    QMutexLocker locker(&mutex);
    if (msg.level == LogLevel_ERROR && !entries.isEmpty()) {
        Entry& last = entries.last();
        if (last.first.level == LogLevel_ERROR && last.first.categories == msg.categories && last.first.text == msg.text) {
            last.lastTime = msg.time;
            ++last.count;
            return;
        }
    }
    if (entries.size() == MAX_CACHE_SIZE) {
        entries.removeFirst();
    }
    entries.append(Entry{msg, msg.time, 1});
}

QString CrashLogCache::formatRecentMessages(int limit) const {
    QList<Entry> snapshot;
    {
        // A thread interrupted by the crash may still hold the cache lock.
        std::unique_lock<QMutex> locker(mutex, std::chrono::milliseconds(20));
        if (!locker.owns_lock()) {
            return "Log cache is busy";
        }
        snapshot = entries;
    }
    if (snapshot.isEmpty()) {
        return "None";
    }

    QString result;
    for (qsizetype i = qMax<qsizetype>(0, snapshot.size() - limit); i < snapshot.size(); ++i) {
        const Entry& entry = snapshot.at(i);
        QString time = GTimer::createDateTime(entry.first.time).toString("hh:mm:ss.zzz");
        if (entry.count > 1) {
            time += QChar(0x2013) + GTimer::createDateTime(entry.lastTime).toString("hh:mm:ss.zzz");
        }
        result += "[" + time + "] [" + entry.first.categories.first() + "] " + entry.first.text;
        if (entry.count > 1) {
            result += QString(" (%1 times)").arg(entry.count);
        }
        result += '\n';
    }
    return result;
}

QString CrashLogCache::formMemInfo() {
    AppResourcePool* pool = AppResourcePool::instance();
    CHECK(pool, QString());

    size_t memoryBytes = AppResourcePool::getCurrentAppMemory();
    QString memInfo = QString("AppMemory: %1Mb").arg(memoryBytes / (1000 * 1000));
    AppResource* mem = pool->getResource(UGENE_RESOURCE_ID_MEMORY);
    if (mem) {
        memInfo += QString("; Locked memory AppResource: %1/%2").arg(mem->getCapacity() - mem->available()).arg(mem->getCapacity());
    }

    int currentMemory = 0, maxMemory = 0;
    if (SQLiteUtils::getMemoryHint(currentMemory, maxMemory, 0)) {
        memInfo += QString("; SQLite memory %1Mb, max %2Mb").arg(currentMemory / (1000 * 1000)).arg(maxMemory / (1000 * 1000));
    }

    return memInfo;
}

}  // namespace U2
