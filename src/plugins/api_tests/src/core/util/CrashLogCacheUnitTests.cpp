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

#include "CrashLogCacheUnitTests.h"

#include <QDateTime>

#include "crash_handler/CrashLogCache.h"

namespace U2 {

IMPLEMENT_TEST(CrashLogCacheUnitTests, reportTailWithRepeatedErrors) {
    CrashLogCache cache;
    CHECK_EQUAL(QString("None"), cache.formatRecentMessages(2), "empty report");

    LogMessage msg({ULOG_CAT_CORE_SERVICES}, LogLevel_INFO, "before");
    msg.time = QDateTime(QDate(2025, 5, 12), QTime(15, 28, 40, 393)).toMSecsSinceEpoch() * 1000;
    cache.onMessage(msg);

    msg.level = LogLevel_ERROR;
    msg.text = "row error";
    for (int i = 0; i < MAX_CACHE_SIZE; ++i) {
        cache.onMessage(msg);
    }
    msg.time += 178000;
    cache.onMessage(msg);
    const QString errorLine = QStringLiteral("[15:28:40.393\u201315:28:40.571] [Core Services] row error (%1 times)\n").arg(MAX_CACHE_SIZE + 1);
    CHECK_EQUAL(QString("[15:28:40.393] [Core Services] before\n") + errorLine, cache.formatRecentMessages(2), "report during the error series");
    CHECK_EQUAL(errorLine, cache.formatRecentMessages(1), "last entry");
}

IMPLEMENT_TEST(CrashLogCacheUnitTests, onlyAdjacentIdenticalErrors) {
    CrashLogCache cache;
    LogMessage msg({ULOG_CAT_CORE_SERVICES}, LogLevel_ERROR, "A");
    msg.time = QDateTime(QDate(2025, 5, 12), QTime(12, 0)).toMSecsSinceEpoch() * 1000;
    cache.onMessage(msg);
    msg.categories.append(ULOG_CAT_IO);
    cache.onMessage(msg);
    msg.text = "B";
    cache.onMessage(msg);
    msg.text = "A";
    cache.onMessage(msg);
    msg.level = LogLevel_INFO;
    cache.onMessage(msg);
    cache.onMessage(msg);
    msg.level = LogLevel_ERROR;
    cache.onMessage(msg);
    cache.onMessage(msg);

    const QString a = "[12:00:00.000] [Core Services] A\n";
    const QString b = "[12:00:00.000] [Core Services] B\n";
    const QString twice = QStringLiteral("[12:00:00.000\u201312:00:00.000] [Core Services] A (2 times)\n");
    CHECK_EQUAL(a + a + b + a + a + a + twice, cache.formatRecentMessages(70), "error boundaries");
}

}  // namespace U2
