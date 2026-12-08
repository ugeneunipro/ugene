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

#include "SequenceObjectUnitTests.h"

#include <U2Core/DNAAlphabet.h>
#include <U2Core/DNASequenceObject.h>
#include <U2Core/DbiConnection.h>
#include <U2Core/MsaUtils.h>
#include <U2Core/U2OpStatusUtils.h>
#include <U2Core/U2SequenceDbi.h>

#include "core/dbi/DbiTest.h"

namespace U2 {

IMPLEMENT_TEST(SequenceObjectUnitTests, getSequenceName) {
    TestDbiProvider dbiProvider;
    CHECK_TRUE(dbiProvider.init("sequence-object.ugenedb", false), "Dbi provider failed to initialize");
    const U2DbiRef dbiRef = dbiProvider.getDbi()->getDbiRef();
    dbiProvider.close();

    const QString seqName = "testSequenceName";
    const QByteArray seqData = "ACGTACGT";
    U2Sequence u2seq;
    u2seq.visualName = seqName;
    u2seq.alphabet = BaseDNAAlphabetIds::NUCL_DNA_DEFAULT();

    U2OpStatusImpl os;
    {
        DbiConnection con(dbiRef, os);
        CHECK_NO_ERROR(os);
        con.dbi->getSequenceDbi()->createSequenceObject(u2seq, "/", os);
        CHECK_NO_ERROR(os);
        con.dbi->getSequenceDbi()->updateSequenceData(u2seq.id, U2_REGION_MAX, seqData, QVariantMap(), os);
        CHECK_NO_ERROR(os);
    }

    U2SequenceObject seqObj(seqName, U2EntityRef(dbiRef, u2seq.id));
    const DNASequence whole = seqObj.getWholeSequence(os);
    CHECK_NO_ERROR(os);
    CHECK_EQUAL(seqName, whole.getName(), "whole sequence name");
    CHECK_EQUAL(QString(seqData), QString(whole.seq), "whole sequence data");

    const DNASequence region = seqObj.getSequence(U2Region(2, 4), os);
    CHECK_NO_ERROR(os);
    CHECK_EQUAL(seqName, region.getName(), "region sequence name");
    CHECK_EQUAL(QString("GTAC"), QString(region.seq), "region sequence data");

    const U2MsaRow row = MsaUtils::copyRowFromSequence(&seqObj, dbiRef, os);
    CHECK_NO_ERROR(os);
    DbiConnection con(dbiRef, os);
    CHECK_NO_ERROR(os);
    const U2Sequence copiedSeq = con.dbi->getSequenceDbi()->getSequenceObject(row.sequenceId, os);
    CHECK_NO_ERROR(os);
    CHECK_EQUAL(seqName, copiedSeq.visualName, "copied MSA row sequence name");
}

}  // namespace U2
