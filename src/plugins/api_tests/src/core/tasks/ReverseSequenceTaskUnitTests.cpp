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

#include "ReverseSequenceTaskUnitTests.h"

#include <algorithm>

#include <U2Core/AppContext.h>
#include <U2Core/DNAAlphabet.h>
#include <U2Core/DNASequenceObject.h>
#include <U2Core/ReverseSequenceTask.h>
#include <U2Core/U2DbiRegistry.h>
#include <U2Core/U2OpStatusUtils.h>
#include <U2Core/U2SequenceUtils.h>

namespace U2 {

IMPLEMENT_TEST(ReverseSequenceTaskUnitTests, chunkBoundaries) {
    constexpr int chunkSize = 256 * 1024;
    U2OpStatusImpl os;
    const auto dbi = AppContext::getDbiRegistry()->getSessionTmpDbiRef(os);
    CHECK_NO_ERROR(os);
    for (const int length : {chunkSize, chunkSize + 1, 400000, 2 * chunkSize, 2 * chunkSize + 1, 4 * chunkSize}) {
        QByteArray bases(length, 'A');
        std::fill(bases.begin() + length / 2, bases.end(), 'C');
        bases[length / 3] = 'G';
        bases[length - 1] = 'T';
        const DNASequence sequence("Reverse sequence test", bases);
        const auto ref = U2SequenceUtils::import(os, dbi, sequence, BaseDNAAlphabetIds::NUCL_DNA_DEFAULT());
        CHECK_NO_ERROR(os);
        U2SequenceObject object(sequence.getName(), ref);

        ReverseSequenceTask task(&object, {}, nullptr);
        task.report();
        CHECK_TRUE(!task.hasError(), task.getError());

        std::reverse(bases.begin(), bases.end());
        const auto actual = object.getWholeSequenceData(os);
        CHECK_NO_ERROR(os);
        CHECK_TRUE(actual == bases, QString("Incorrect reverse for length %1").arg(length));
    }
}

}  // namespace U2
