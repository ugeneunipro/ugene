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

#include <QByteArray>
#include <QString>
#include <QVector>

#include <U2Core/U2Location.h>
#include <U2Core/U2Qualifier.h>
#include <U2Core/U2Region.h>

namespace U2 {

/** A feature prepared for GenBank export. Regions are 0-based and relative to the sequence. */
struct OpenCloningFeature {
    QString key = "misc_feature";
    QVector<U2Region> regions;
    U2LocationOperator op = U2LocationOperator_Join;
    bool complementary = false;
    QVector<U2Qualifier> qualifiers;
};

/** A sequence record prepared for GenBank export. */
struct OpenCloningRecord {
    QString name;
    QByteArray sequence;
    bool circular = false;
    QVector<OpenCloningFeature> features;
};

/** Returns a name safe for GenBank loci and OpenCloning source names. */
QString sanitizeOpenCloningName(const QString& name, const QString& fallback = QStringLiteral("sequence"));

/** Returns the reverse-complement of a nucleotide sequence (IUPAC bases supported). */
QByteArray reverseComplementNucleotide(const QByteArray& sequence);

/** Formats one or more records as a GenBank file understood by OpenCloning/pydna. */
QString buildOpenCloningGenBank(const QVector<OpenCloningRecord>& records);

}  // namespace U2
