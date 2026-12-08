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

#include "MsaObjectTests.h"

#include <QDomElement>

#include <U2Algorithm/MsaUtilTasks.h>
#include <U2Algorithm/PairwiseAlignmentTask.h>

#include <U2Core/AppContext.h>
#include <U2Core/DNATranslation.h>
#include <U2Core/DNASequenceObject.h>
#include <U2Core/DNASequenceUtils.h>
#include <U2Core/DocumentModel.h>
#include <U2Core/MsaDbiUtils.h>
#include <U2Core/MsaObject.h>
#include <U2Core/U2OpStatusUtils.h>
#include <U2Core/U2SafePoints.h>

namespace U2 {

const QString GTest_CompareTwoMsa::DOC1_ATTR = "doc1";
const QString GTest_CompareTwoMsa::DOC2_ATTR = "doc2";

namespace {

/** Row content written to the DB by DbWritingPairwiseAlignmentTask: the last character of the original row "one" is replaced. */
const QByteArray WRITTEN_ROW_CONTENT = "ATGGCCAAA";

/**
 * Simulates a pairwise alignment task that has written its result to the DB
 * before the cancellation arrives (like Kalign does in onSubTaskFinished()).
 */
class DbWritingPairwiseAlignmentTask : public PairwiseAlignmentTask {
public:
    DbWritingPairwiseAlignmentTask(const U2EntityRef& msaRef, qint64 rowId)
        : msaRef(msaRef), rowId(rowId) {
    }

    void run() override {
        U2OpStatus2Log os;
        MsaDbiUtils::updateRowContent(msaRef, rowId, WRITTEN_ROW_CONTENT, QVector<U2MsaGap>(), os);
        CHECK_OP(os, );
        markAlignmentResultApplied();
        cancel();
    }

private:
    U2EntityRef msaRef;
    qint64 rowId;
};

}  // namespace

void GTest_CompareTwoMsa::init(XMLTestFormat*, const QDomElement& element) {
    docContextName = element.attribute(DOC1_ATTR);
    if (docContextName.isEmpty()) {
        failMissingValue(DOC1_ATTR);
        return;
    }

    secondDocContextName = element.attribute(DOC2_ATTR);
    if (secondDocContextName.isEmpty()) {
        failMissingValue(DOC2_ATTR);
        return;
    }
}

Task::ReportResult GTest_CompareTwoMsa::report() {
    Document* doc1 = getContext<Document>(this, docContextName);
    CHECK_EXT(doc1 != nullptr, setError(QString("document not found: %1").arg(docContextName)), ReportResult_Finished);

    const QList<GObject*> objs1 = doc1->getObjects();
    CHECK_EXT(1 == objs1.size(), setError(QString("document '%1' contains several objects: the comparison not implemented").arg(docContextName)), ReportResult_Finished);

    auto msa1 = qobject_cast<MsaObject*>(objs1.first());
    CHECK_EXT(msa1 != nullptr, setError(QString("document '%1' contains an incorrect object: expected '%2', got '%3'").arg(docContextName).arg(GObjectTypes::MULTIPLE_SEQUENCE_ALIGNMENT).arg(objs1.first()->getGObjectType())), ReportResult_Finished);

    Document* doc2 = getContext<Document>(this, secondDocContextName);
    CHECK_EXT(doc2 != nullptr, setError(QString("document not found: %1").arg(secondDocContextName)), ReportResult_Finished);

    const QList<GObject*> objs2 = doc2->getObjects();
    CHECK_EXT(1 == objs2.size(), setError(QString("document '%1' contains several objects: the comparison not implemented").arg(secondDocContextName)), ReportResult_Finished);

    auto msa2 = qobject_cast<MsaObject*>(objs2.first());
    CHECK_EXT(msa2 != nullptr, setError(QString("document '%1' contains an incorrect object: expected '%2', got '%3'").arg(secondDocContextName).arg(GObjectTypes::MULTIPLE_SEQUENCE_ALIGNMENT).arg(objs2.first()->getGObjectType())), ReportResult_Finished);

    const qint64 rowsNumber1 = msa1->getRowCount();
    const qint64 rowsNumber2 = msa2->getRowCount();
    CHECK_EXT(rowsNumber1 == rowsNumber2,
              setError(QString("The rows numbers differ: the object '%1' from the document '%2' contains %3 rows, the object '%4' from the document '%5' contains %6 rows")
                           .arg(msa1->getGObjectName())
                           .arg(docContextName)
                           .arg(rowsNumber1)
                           .arg(msa2->getGObjectName())
                           .arg(secondDocContextName)
                           .arg(rowsNumber2)),
              ReportResult_Finished);

    for (int i = 0; i < rowsNumber1; i++) {
        const MsaRow& row1 = msa1->getRow(i);
        const MsaRow& row2 = msa2->getRow(i);
        bool areEqual = row1->isEqualCore(*row2);
        CHECK_EXT(areEqual, setError(QString("The rows with number %1 differ from each other").arg(i)), ReportResult_Finished);
    }

    return ReportResult_Finished;
}

void GTest_AlignmentEditLock::init(XMLTestFormat*, const QDomElement& el) {
    documentContext = el.attribute("doc");
    mode = el.attribute("mode");
}

void GTest_AlignmentEditLock::prepare() {
    auto doc = getContext<Document>(this, documentContext);
    CHECK_EXT(doc != nullptr && doc->getObjects().size() == 1, setError("Expected an alignment document"), );
    auto msa = qobject_cast<MsaObject*>(doc->getObjects().first());
    CHECK_EXT(msa != nullptr && !msa->isStateLocked(), setError("Expected an editable alignment"), );
    Task* calculation = nullptr;
    if (mode == "amino") {
        auto align = new AlignGObjectTask("Check amino alignment lock", TaskFlag_NoRun, msa);
        auto translation = AppContext::getDNATranslationRegistry()->getStandardGeneticCodeTranslation(msa->getAlphabet());
        addSubTask(new AlignInAminoFormTask(msa, align, translation->getTranslationId()));
        calculation = align;
    } else if (mode == "pairwise-cancel-after-write") {
        setFlag(TaskFlag_FailOnSubtaskCancel, false);
        qint64 rowId = msa->getRowIds().first();
        auto pairwise = new DbWritingPairwiseAlignmentTask(msa->getEntityRef(), rowId);
        pairwise->lockAlignmentForUpdate(msa, {rowId});
        addSubTask(pairwise);
        calculation = pairwise;
    } else {
        CHECK_EXT(mode == "pairwise" || mode == "pairwise-cancel", setError("Unknown alignment mode"), );
        if (mode == "pairwise-cancel") {
            setFlag(TaskFlag_FailOnSubtaskCancel, false);
        }
        auto pairwise = new PairwiseAlignmentTask(TaskFlag_NoRun);
        pairwise->lockAlignmentForUpdate(msa, msa->getRowIds());
        addSubTask(pairwise);
        calculation = pairwise;
    }
    connect(calculation, &Task::si_stateChanged, this, [this, calculation, msa]() {
        if (calculation->isRunning()) {
            sawLock = msa->isStateLocked();
            if (mode == "pairwise-cancel") {
                calculation->cancel();
            }
        }
    });
}

Task::ReportResult GTest_AlignmentEditLock::report() {
    CHECK_OP(stateInfo, ReportResult_Finished);
    auto doc = getContext<Document>(this, documentContext);
    bool isCancelMode = mode == "pairwise-cancel" || mode == "pairwise-cancel-after-write";
    CHECK_EXT(!isCancelMode || getSubtasks().first()->isCanceled(), setError("Expected the pairwise task to be canceled"), ReportResult_Finished);
    if (!sawLock || doc->getObjects().first()->isStateLocked()) {
        setError("The original alignment must be locked during calculation and editable afterwards");
    }
    if (mode == "pairwise-cancel-after-write") {
        auto msa = qobject_cast<MsaObject*>(doc->getObjects().first());
        U2OpStatus2Log os;
        QByteArray cachedContent = msa->getRow(0)->toByteArray(os, msa->getLength());
        CHECK_EXT(cachedContent == WRITTEN_ROW_CONTENT,
                  setError("The cached alignment was not refreshed with the row content written to the DB before the cancellation"),
                  ReportResult_Finished);
    }
    return ReportResult_Finished;
}

QList<XMLTestFactory*> MsaObjectTests::createTestFactories() {
    QList<XMLTestFactory*> res;
    res.append(GTest_CompareTwoMsa::createFactory());
    res.append(GTest_AlignmentEditLock::createFactory());
    return res;
}

}  // namespace U2
