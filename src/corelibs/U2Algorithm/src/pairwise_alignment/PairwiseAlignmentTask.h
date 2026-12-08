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

#include <QPointer>

#include <U2Algorithm/AlignmentAlgorithmsRegistry.h>

#include "../msa_alignment/AbstractAlignmentTask.h"

namespace U2 {

class MsaObject;
class PairwiseAlignmentTask;
class StateLock;

class U2ALGORITHM_EXPORT PairwiseAlignmentTaskSettings : public AbstractAlignmentTaskSettings {
public:
    PairwiseAlignmentTaskSettings();
    PairwiseAlignmentTaskSettings(const QVariantMap& someSettings);
    PairwiseAlignmentTaskSettings(const PairwiseAlignmentTaskSettings& s);

    bool isValid() const override;

    U2EntityRef firstSequenceRef;  // couldn't be in customSettings. Set manually.
    U2EntityRef secondSequenceRef;  // couldn't be in customSettings. Set manually.

    static const QString DEFAULT_RESULT_FILE_NAME;
};

class U2ALGORITHM_EXPORT PairwiseAlignmentTask : public AbstractAlignmentTask {
    Q_OBJECT

public:
    PairwiseAlignmentTask(TaskFlags flags = TaskFlags_FOSCOE);

    /** Protects the editor alignment until the task has written its result to the DB. */
    void lockAlignmentForUpdate(MsaObject* msaObject, const QList<qint64>& rowIds);

protected:
    /**
     * Marks that the task has already written the alignment result to the DB.
     * A subclass must call this after an in-place DB update so the cached alignment
     * is refreshed even if the task gets canceled before it finishes.
     */
    void markAlignmentResultApplied();

    QByteArray first;
    QByteArray second;

private slots:
    void sl_stateChanged();

private:
    QPointer<MsaObject> lockedAlignment;
    QPointer<StateLock> alignmentLock;
    QList<qint64> modifiedRowIds;
    bool alignmentResultApplied = false;
};
}  // namespace U2
