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

#include "OpenCloningGenBank.h"

#include <QChar>
#include <QRegularExpression>
#include <QStringList>

namespace U2 {

QString sanitizeOpenCloningName(const QString& name, const QString& fallback) {
    QString value = name.trimmed();
    value.replace(QRegularExpression("\\s+"), "_");
    value.replace(QRegularExpression("[^A-Za-z0-9_.-]"), "_");
    while (value.startsWith("_") || value.startsWith(".") || value.startsWith("-")) {
        value.remove(0, 1);
    }
    while (value.endsWith("_") || value.endsWith(".") || value.endsWith("-")) {
        value.chop(1);
    }
    while (value.contains("__")) {
        value.replace("__", "_");
    }
    if (value.size() > 48) {
        value.truncate(48);
    }
    if (value.isEmpty()) {
        value = fallback;
    }
    return value;
}

QByteArray reverseComplementNucleotide(const QByteArray& sequence) {
    QByteArray result;
    result.resize(sequence.size());
    const int n = sequence.size();
    for (int i = 0; i < n; ++i) {
        char c = sequence.at(n - 1 - i);
        char r = c;
        switch (c) {
            case 'A': r = 'T'; break;
            case 'C': r = 'G'; break;
            case 'G': r = 'C'; break;
            case 'T': r = 'A'; break;
            case 'U': r = 'A'; break;
            case 'R': r = 'Y'; break;
            case 'Y': r = 'R'; break;
            case 'S': r = 'S'; break;
            case 'W': r = 'W'; break;
            case 'K': r = 'M'; break;
            case 'M': r = 'K'; break;
            case 'B': r = 'V'; break;
            case 'V': r = 'B'; break;
            case 'D': r = 'H'; break;
            case 'H': r = 'D'; break;
            case 'N': r = 'N'; break;
            case 'a': r = 't'; break;
            case 'c': r = 'g'; break;
            case 'g': r = 'c'; break;
            case 't': r = 'a'; break;
            case 'u': r = 'a'; break;
            case 'r': r = 'y'; break;
            case 'y': r = 'r'; break;
            case 's': r = 's'; break;
            case 'w': r = 'w'; break;
            case 'k': r = 'm'; break;
            case 'm': r = 'k'; break;
            case 'b': r = 'v'; break;
            case 'v': r = 'b'; break;
            case 'd': r = 'h'; break;
            case 'h': r = 'd'; break;
            case 'n': r = 'n'; break;
            default: r = 'N'; break;
        }
        result[i] = r;
    }
    return result;
}

static QString formatFeatureLocation(const OpenCloningFeature& feature) {
    QStringList parts;
    for (const U2Region& region : feature.regions) {
        if (region.length <= 0) {
            continue;
        }
        parts.append(QString("%1..%2").arg(region.startPos + 1).arg(region.endPos()));
    }
    if (parts.isEmpty()) {
        return QString();
    }
    const bool multi = parts.size() > 1;
    QString location = parts.join(",");
    if (multi) {
        const QString wrapper = feature.op == U2LocationOperator_Order ? "order" : "join";
        location = wrapper + "(" + location + ")";
    }
    if (feature.complementary) {
        location = "complement(" + location + ")";
    }
    return location;
}

static QString escapeQualifierValue(QString value) {
    value.replace('\r', ' ');
    value.replace('\n', ' ');
    value.replace('"', '\'');
    return value;
}

static void appendQualifier(QString& out, const QString& name, const QString& value) {
    if (name.isEmpty() || !U2Qualifier::isValidQualifierName(name)) {
        return;
    }
    // Skip UGENE internal qualifiers that carry no biological meaning in GenBank.
    if (name.startsWith("ugene_")) {
        return;
    }
    const QString text = escapeQualifierValue(value);
    const QString prefix = QString("                     /%1=\"").arg(name);
    out += prefix + text + "\"\n";
}

static void appendFeature(QString& out, const OpenCloningFeature& feature) {
    const QString location = formatFeatureLocation(feature);
    if (location.isEmpty()) {
        return;
    }
    QString key = feature.key.trimmed();
    if (key.isEmpty()) {
        key = "misc_feature";
    }
    out += QString("     %1 %2\n").arg(key, -15).arg(location);
    for (const U2Qualifier& qualifier : feature.qualifiers) {
        appendQualifier(out, qualifier.name, qualifier.value);
    }
}

static void appendSequence(QString& out, const QByteArray& sequence) {
    const QByteArray lower = sequence.toLower();
    const int n = lower.size();
    for (int start = 0; start < n; start += 60) {
        out += QString::number(start + 1).rightJustified(9);
        out += " ";
        const int end = qMin(start + 60, n);
        for (int i = start; i < end; i += 10) {
            const int chunkEnd = qMin(i + 10, end);
            out += QString::fromLatin1(lower.mid(i, chunkEnd - i));
            if (chunkEnd < end) {
                out += " ";
            }
        }
        out += "\n";
    }
}

QString buildOpenCloningGenBank(const QVector<OpenCloningRecord>& records) {
    QString out;
    for (const OpenCloningRecord& record : records) {
        const QString name = sanitizeOpenCloningName(record.name);
        const QByteArray sequence = record.sequence;
        const int length = sequence.size();
        const QString topology = record.circular ? "circular" : "linear";
        // Fixed-column GenBank LOCUS line (80 characters including the newline).
        const QString locus = name.left(16);
        QString nameAndLength = QString::number(length).rightJustified(28);
        if (nameAndLength.size() >= locus.size()) {
            nameAndLength.replace(0, locus.size(), locus);
        }
        const QString moleculeType = "   DNA";
        out += "LOCUS       " + nameAndLength + " bp " + moleculeType.leftJustified(7) + "    " + topology.leftJustified(8) + " SYN 01-JAN-2026\n";
        out += QString("DEFINITION  Sequence exported from UGENE.\n");
        out += QString("ACCESSION   %1\n").arg(name);
        out += QString("VERSION     %1\n").arg(name);
        out += "KEYWORDS    .\n";
        out += "SOURCE      synthetic DNA construct\n";
        out += "  ORGANISM  synthetic DNA construct\n";
        out += "            .\n";
        out += "FEATURES             Location/Qualifiers\n";
        for (const OpenCloningFeature& feature : record.features) {
            appendFeature(out, feature);
        }
        out += "ORIGIN\n";
        appendSequence(out, sequence);
        out += "//\n";
    }
    return out;
}

}  // namespace U2
