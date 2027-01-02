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

#include "SpideyTests.h"

#include <U2Core/U2SafePoints.h>

#include "SpideySupportTask.h"

namespace U2 {

void GTest_SpideyRemovedSequence::init(XMLTestFormat*, const QDomElement&) {
}

void GTest_SpideyRemovedSequence::prepare() {
    QScopedPointer<U2SequenceObject> cdna(new U2SequenceObject("cDNA", U2EntityRef()));
    QScopedPointer<U2SequenceObject> genomic(new U2SequenceObject("Genomic", U2EntityRef()));
    QScopedPointer<AnnotationTableObject> annotations(new AnnotationTableObject("Annotations", U2EntityRef()));
    SpideySupportTask task(SplicedAlignmentTaskConfig(cdna.data(), genomic.data()), annotations.data(), QString());
    task.prepare();
    CHECK_EXT(task.getSubtasks().size() == 1, setError("Expected one Spidey alignment subtask"), );

    // Simulate completion after both documents were removed, without running the external tool.
    QScopedPointer<Task> alignment(task.getSubtasks().first().data());
    cdna.reset();
    genomic.reset();
    annotations.reset();
    task.onSubTaskFinished(alignment.data());
    if (task.getError() != SpideySupportTask::tr("The genomic sequence is no longer available.")) {
        setError("Expected a missing genomic sequence error, got: " + task.getError());
    }
}

}  // namespace U2
