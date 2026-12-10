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

#include "PairwiseAlignmentTask.h"

#include <U2Core/MsaObject.h>
#include <U2Core/U2SafePoints.h>

namespace U2 {

const QString PairwiseAlignmentTaskSettings::DEFAULT_RESULT_FILE_NAME("pairwise-alignment.aln");

PairwiseAlignmentTaskSettings::PairwiseAlignmentTaskSettings() = default;

PairwiseAlignmentTaskSettings::PairwiseAlignmentTaskSettings(const QVariantMap& someSettings)
    : AbstractAlignmentTaskSettings(someSettings) {
}

PairwiseAlignmentTaskSettings::PairwiseAlignmentTaskSettings(const PairwiseAlignmentTaskSettings& s)
    : AbstractAlignmentTaskSettings(s),
      firstSequenceRef(s.firstSequenceRef),
      secondSequenceRef(s.secondSequenceRef) {
}

bool PairwiseAlignmentTaskSettings::isValid() const {
    return firstSequenceRef.isValid() && secondSequenceRef.isValid() && AbstractAlignmentTaskSettings::isValid();
}

PairwiseAlignmentTask::PairwiseAlignmentTask(TaskFlags flags)
    : AbstractAlignmentTask(tr("Pairwise alignment task"), flags) {
}

void PairwiseAlignmentTask::lockAlignmentForUpdate(MsaObject* msaObject, const QList<qint64>& rowIds) {
    SAFE_POINT(alignmentLock == nullptr, "Alignment is already locked by this task", );
    lockedAlignment = msaObject;
    modifiedRowIds = rowIds;
    alignmentLock = new StateLock(getTaskName());
    msaObject->lockState(alignmentLock);
    connect(this, &Task::si_stateChanged, this, &PairwiseAlignmentTask::sl_stateChanged);
}

void PairwiseAlignmentTask::markAlignmentResultApplied() {
    alignmentResultApplied = true;
}

void PairwiseAlignmentTask::sl_stateChanged() {
    CHECK(isFinished() && lockedAlignment != nullptr && alignmentLock != nullptr, );
    // The lock must be released before updating the cached alignment:
    // MsaObject::updateCachedMultipleAlignment marks the object as modified, which is not allowed while it is state-locked.
    lockedAlignment->unlockState(alignmentLock);
    delete alignmentLock;
    // A canceled task may still have written its result to the DB before the cancellation arrived:
    // the cached alignment must be refreshed in this case, otherwise the editor keeps showing stale rows.
    if (!isCanceled() || alignmentResultApplied) {
        MaModificationInfo mi;
        mi.rowListChanged = false;
        mi.modifiedRowIds = modifiedRowIds;
        lockedAlignment->updateCachedMultipleAlignment(mi);
    }
}

}  // namespace U2
