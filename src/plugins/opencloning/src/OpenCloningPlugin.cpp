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

#include "OpenCloningPlugin.h"

#include <QCoreApplication>
#include <QDateTime>
#include <QDir>
#include <QFile>
#include <QFileInfo>
#include <QJsonDocument>
#include <QJsonObject>
#include <QMainWindow>
#include <QMenu>
#include <QMessageBox>
#include <QProcess>
#include <QRegularExpression>
#include <QSet>
#include <QStandardPaths>
#include <QUuid>
#include <QWidget>

#include <U2Core/Annotation.h>
#include <U2Core/AnnotationSelection.h>
#include <U2Core/AnnotationTableObject.h>
#include <U2Core/AppContext.h>
#include <U2Core/DNAAlphabet.h>
#include <U2Core/DNASequenceObject.h>
#include <U2Core/DNASequenceSelection.h>
#include <U2Core/Log.h>
#include <U2Core/U2FeatureType.h>
#include <U2Core/U2OpStatusUtils.h>
#include <U2Core/U2SafePoints.h>

#include <U2Gui/GUIUtils.h>
#include <U2Gui/MainWindow.h>

#include <U2View/ADVConstants.h>
#include <U2View/ADVSequenceObjectContext.h>
#include <U2View/ADVSequenceWidget.h>
#include <U2View/AnnotatedDNAView.h>

namespace U2 {

namespace {

const QString ACTION_VECTOR = "send_to_opencloning_vector";
const QString ACTION_SELECTION = "send_to_opencloning_selection";
const QString ACTION_FEATURE = "send_to_opencloning_feature";
const QString OPENCLONING_MENU_ID = "opencloning_menu";

/** Limit a displayed name so dynamic action titles stay readable. */
QString displayName(const QString& name, const QString& fallback) {
    QString value = name.trimmed();
    if (value.isEmpty()) {
        value = fallback;
    }
    if (value.size() > 34) {
        value = value.left(31) + "...";
    }
    return value;
}

ADVSequenceObjectContext* activeSequenceContext(AnnotatedDNAView* view) {
    if (view == nullptr) {
        return nullptr;
    }
    ADVSequenceObjectContext* ctx = view->getActiveSequenceContext();
    if (ctx == nullptr && !view->getSequenceContexts().isEmpty()) {
        ctx = view->getSequenceContexts().first();
    }
    return ctx;
}

bool isNucleicContext(const ADVSequenceObjectContext* ctx) {
    return ctx != nullptr && ctx->getAlphabet() != nullptr && ctx->getAlphabet()->isNucleic();
}

QString annotationFeatureKey(const Annotation* annotation) {
    if (annotation == nullptr) {
        return "misc_feature";
    }
    QString key = U2FeatureTypes::getVisualName(annotation->getType()).trimmed();
    if (key.isEmpty() || key == "Unknown") {
        key = "misc_feature";
    }
    return key;
}

QString annotationDisplayName(const Annotation* annotation) {
    if (annotation == nullptr) {
        return "feature";
    }
    const char* qualifierNames[] = {"label", "gene", "product", "note"};
    for (const char* qualifierName : qualifierNames) {
        const QString value = annotation->findFirstQualifierValue(QString::fromLatin1(qualifierName)).trimmed();
        if (!value.isEmpty()) {
            return value;
        }
    }
    const QString name = annotation->getName().trimmed();
    return name.isEmpty() ? annotationFeatureKey(annotation) : name;
}

QVector<U2Qualifier> annotationQualifiers(const Annotation* annotation, const QString& label, bool ensureLabel) {
    QVector<U2Qualifier> result;
    bool hasLabel = false;
    if (annotation != nullptr) {
        result = annotation->getQualifiers();
    }
    for (const U2Qualifier& qualifier : result) {
        if (qualifier.name == "label" && !qualifier.value.trimmed().isEmpty()) {
            hasLabel = true;
        }
    }
    if (ensureLabel && !hasLabel && !label.trimmed().isEmpty()) {
        result.append(U2Qualifier("label", label));
    }
    return result;
}

OpenCloningFeature featureFromAnnotation(const Annotation* annotation, qint64 offset, qint64 length, bool ensureLabel) {
    OpenCloningFeature feature;
    if (annotation == nullptr) {
        return feature;
    }
    feature.key = annotationFeatureKey(annotation);
    feature.op = annotation->getLocationOperator();
    feature.complementary = annotation->getStrand().isComplementary();

    const QVector<U2Region>& regions = annotation->getRegions();
    for (const U2Region& region : regions) {
        const qint64 start = qMax<qint64>(0, region.startPos - offset);
        const qint64 end = qMin<qint64>(length, region.endPos() - offset);
        if (end > start) {
            feature.regions.append(U2Region(start, end - start));
        }
    }
    if (feature.regions.isEmpty()) {
        return feature;
    }
    const QString label = annotationDisplayName(annotation);
    feature.qualifiers = annotationQualifiers(annotation, label, ensureLabel);
    return feature;
}

void appendAnnotationsAsFeatures(QVector<OpenCloningFeature>& features, const ADVSequenceObjectContext* ctx, qint64 offset, qint64 length, bool ensureLabel) {
    if (ctx == nullptr || length <= 0) {
        return;
    }
    const QSet<AnnotationTableObject*> tables = ctx->getAnnotationObjects(false);
    for (AnnotationTableObject* table : tables) {
        if (table == nullptr) {
            continue;
        }
        const QList<Annotation*> annotations = table->getAnnotations();
        for (const Annotation* annotation : annotations) {
            OpenCloningFeature feature = featureFromAnnotation(annotation, offset, length, ensureLabel);
            if (!feature.regions.isEmpty()) {
                features.append(feature);
            }
        }
    }
}

void appendFeatureQualifiers(OpenCloningFeature& feature, const Annotation* annotation, const QString& label) {
    feature.qualifiers = annotationQualifiers(annotation, label, true);
}

QString makeUniqueName(const QString& rawName, const QString& fallback, QSet<QString>& usedNames) {
    const QString base = sanitizeOpenCloningName(rawName, fallback);
    QString candidate = base;
    int suffix = 2;
    while (usedNames.contains(candidate.toLower())) {
        candidate = sanitizeOpenCloningName(QString("%1_%2").arg(base).arg(suffix), fallback);
        ++suffix;
    }
    usedNames.insert(candidate.toLower());
    return candidate;
}

QString findBridgePath() {
    const QString envPath = qEnvironmentVariable("OPENCLONING_BRIDGE").trimmed();
    if (!envPath.isEmpty() && QFileInfo::exists(envPath)) {
        return QDir::cleanPath(envPath);
    }

    const QString appDir = QCoreApplication::applicationDirPath();
    const QStringList candidates = {
        QDir(appDir).filePath("opencloning/bridge/oc-bridge.exe"),
        QDir(appDir).filePath("../opencloning/bridge/oc-bridge.exe"),
        QDir(appDir).filePath("opencloning/bridge/oc-bridge.cmd"),
    };
    for (const QString& candidate : candidates) {
        if (QFileInfo::exists(candidate)) {
            return QDir::cleanPath(candidate);
        }
    }

    const QString found = QStandardPaths::findExecutable("oc-bridge");
    return found.isEmpty() ? QString() : QDir::cleanPath(found);
}

QString extractUrlFromBridgeOutput(const QString& output) {
    const QJsonDocument doc = QJsonDocument::fromJson(output.toUtf8());
    if (doc.isObject()) {
        const QJsonObject object = doc.object();
        const QString url = object.value("url").toString();
        if (!url.isEmpty()) {
            return url;
        }
    }
    // Some launchers may prepend log lines to the JSON output.
    const int brace = output.indexOf('{');
    if (brace >= 0) {
        const QJsonDocument nested = QJsonDocument::fromJson(output.mid(brace).toUtf8());
        if (nested.isObject()) {
            const QString url = nested.object().value("url").toString();
            if (!url.isEmpty()) {
                return url;
            }
        }
    }
    const QRegularExpression re("\"url\"\\s*:\\s*\"([^\"]+)\"");
    const QRegularExpressionMatch match = re.match(output);
    return match.hasMatch() ? match.captured(1) : QString();
}

}  // namespace

extern "C" Q_DECL_EXPORT Plugin* U2_PLUGIN_INIT_FUNC() {
    return new OpenCloningPlugin();
}

OpenCloningPlugin::OpenCloningPlugin()
    : Plugin(tr("OpenCloning integration"), tr("Sends sequences, selected regions and features to a local OpenCloning instance")) {
    if (AppContext::getMainWindow() != nullptr) {
        auto context = new OpenCloningViewContext(this);
        context->init();
    }
}

OpenCloningViewContext::OpenCloningViewContext(QObject* parent)
    : GObjectViewWindowContext(parent, ANNOTATED_DNA_VIEW_FACTORY_ID) {
}

void OpenCloningViewContext::initViewContext(GObjectViewController* view) {
    auto dnaView = qobject_cast<AnnotatedDNAView*>(view);
    if (dnaView == nullptr) {
        return;
    }

    auto vectorAction = new GObjectViewAction(this, view, tr("Send vector to OpenCloning"), 1000);
    vectorAction->setObjectName(ACTION_VECTOR);
    vectorAction->setToolTip(tr("Send the whole sequence (with its features and topology) to OpenCloning"));
    connect(vectorAction, SIGNAL(triggered()), this, SLOT(sl_sendVector()));
    addViewAction(vectorAction);

    auto selectionAction = new GObjectViewAction(this, view, tr("Send selected region to OpenCloning"), 1001);
    selectionAction->setObjectName(ACTION_SELECTION);
    selectionAction->setToolTip(tr("Send the selected sequence region(s) to OpenCloning"));
    connect(selectionAction, SIGNAL(triggered()), this, SLOT(sl_sendSelection()));
    addViewAction(selectionAction);

    auto featureAction = new GObjectViewAction(this, view, tr("Send feature to OpenCloning"), 1002);
    featureAction->setObjectName(ACTION_FEATURE);
    featureAction->setToolTip(tr("Send the selected annotation(s) as sequence feature(s) to OpenCloning"));
    connect(featureAction, SIGNAL(triggered()), this, SLOT(sl_sendFeatures()));
    addViewAction(featureAction);

    auto hookSequenceContext = [this, dnaView](ADVSequenceObjectContext* ctx) {
        if (ctx == nullptr || ctx->getSequenceSelection() == nullptr) {
            return;
        }
        connect(ctx->getSequenceSelection(), &LRegionsSelection::si_selectionChanged, this, [this, dnaView](LRegionsSelection*, const QVector<U2Region>&, const QVector<U2Region>&) {
            updateActions(dnaView);
        });
    };
    for (ADVSequenceObjectContext* ctx : dnaView->getSequenceContexts()) {
        hookSequenceContext(ctx);
    }
    connect(dnaView, &AnnotatedDNAView::si_sequenceAdded, this, [this, dnaView, hookSequenceContext](ADVSequenceObjectContext* ctx) {
        hookSequenceContext(ctx);
        updateActions(dnaView);
    });
    connect(dnaView, &AnnotatedDNAView::si_activeSequenceWidgetChanged, this, [this, dnaView](ADVSequenceWidget*, ADVSequenceWidget*) {
        updateActions(dnaView);
    });

    AnnotationSelection* annotationSelection = dnaView->getAnnotationsSelection();
    if (annotationSelection != nullptr) {
        connect(annotationSelection, &AnnotationSelection::si_selectionChanged, this, [this, dnaView](AnnotationSelection*, const QList<Annotation*>&, const QList<Annotation*>&) {
            updateActions(dnaView);
        });
    }

    updateActions(dnaView);
}

void OpenCloningViewContext::buildStaticOrContextMenu(GObjectViewController* view, QMenu* menu) {
    auto dnaView = qobject_cast<AnnotatedDNAView*>(view);
    if (dnaView == nullptr || menu == nullptr) {
        return;
    }
    updateActions(dnaView);

    auto vectorAction = findViewAction(view, ACTION_VECTOR);
    auto selectionAction = findViewAction(view, ACTION_SELECTION);
    auto featureAction = findViewAction(view, ACTION_FEATURE);
    if (vectorAction == nullptr || selectionAction == nullptr || featureAction == nullptr) {
        return;
    }

    // Reuse an OpenCloning submenu if one is already present in this menu.
    for (QAction* existing : menu->actions()) {
        if (existing->objectName() == OPENCLONING_MENU_ID && existing->menu() != nullptr) {
            return;
        }
    }

    auto openCloningMenu = new QMenu(tr("OpenCloning"), menu);
    openCloningMenu->setObjectName(OPENCLONING_MENU_ID);
    openCloningMenu->addAction(vectorAction);
    openCloningMenu->addAction(selectionAction);
    openCloningMenu->addAction(featureAction);

    QMenu* exportMenu = GUIUtils::findSubMenu(menu, ADV_MENU_EXPORT);
    if (exportMenu != nullptr) {
        menu->insertMenu(exportMenu->menuAction(), openCloningMenu);
    } else {
        menu->addMenu(openCloningMenu);
    }
}

void OpenCloningViewContext::updateActions(AnnotatedDNAView* view) {
    if (view == nullptr) {
        return;
    }
    auto vectorAction = findViewAction(view, ACTION_VECTOR);
    auto selectionAction = findViewAction(view, ACTION_SELECTION);
    auto featureAction = findViewAction(view, ACTION_FEATURE);
    if (vectorAction == nullptr || selectionAction == nullptr || featureAction == nullptr) {
        return;
    }

    ADVSequenceObjectContext* ctx = activeSequenceContext(view);
    const bool hasSequence = isNucleicContext(ctx) && ctx->getSequenceLength() > 0;
    const QString seqName = hasSequence ? ctx->getSequenceObject()->getSequenceName() : QString();
    vectorAction->setEnabled(hasSequence);
    vectorAction->setText(hasSequence ? tr("Send vector '%1' to OpenCloning").arg(displayName(seqName, "vector")) : tr("Send vector to OpenCloning"));

    const QVector<U2Region> selectedRegions = ctx != nullptr ? ctx->getSequenceSelection()->getSelectedRegions() : QVector<U2Region>();
    const bool hasSelection = hasSequence && !selectedRegions.isEmpty();
    selectionAction->setEnabled(hasSelection);
    if (hasSelection && selectedRegions.size() == 1) {
        const U2Region region = selectedRegions.first();
        selectionAction->setText(tr("Send region %1..%2 to OpenCloning").arg(region.startPos + 1).arg(region.endPos()));
    } else {
        selectionAction->setText(tr("Send selected region to OpenCloning"));
    }

    const QList<Annotation*> selectedAnnotations = view->getAnnotationsSelection() != nullptr ? view->getAnnotationsSelection()->getAnnotations() : QList<Annotation*>();
    const bool hasAnnotations = !selectedAnnotations.isEmpty();
    featureAction->setEnabled(hasAnnotations);
    if (hasAnnotations) {
        if (selectedAnnotations.size() == 1) {
            featureAction->setText(tr("Send feature '%1' to OpenCloning").arg(displayName(annotationDisplayName(selectedAnnotations.first()), "feature")));
        } else {
            featureAction->setText(tr("Send %1 features to OpenCloning").arg(selectedAnnotations.size()));
        }
    } else {
        featureAction->setText(tr("Send feature to OpenCloning"));
    }
}

AnnotatedDNAView* OpenCloningViewContext::viewFromSender() const {
    auto action = qobject_cast<GObjectViewAction*>(sender());
    if (action == nullptr) {
        return nullptr;
    }
    return qobject_cast<AnnotatedDNAView*>(action->getObjectView());
}

void OpenCloningViewContext::sl_sendVector() {
    AnnotatedDNAView* view = viewFromSender();
    if (view == nullptr) {
        return;
    }
    ADVSequenceObjectContext* ctx = activeSequenceContext(view);
    if (!isNucleicContext(ctx) || ctx->getSequenceLength() <= 0) {
        QMessageBox::warning(AppContext::getMainWindow() != nullptr ? AppContext::getMainWindow()->getQMainWindow() : nullptr,
                             tr("OpenCloning"),
                             tr("OpenCloning accepts nucleotide sequences only. Select a nucleotide sequence view first."));
        return;
    }

    U2SequenceObject* seqObj = ctx->getSequenceObject();
    const qint64 length = ctx->getSequenceLength();
    U2OpStatus2Log os(LogLevel_DETAILS);
    const QByteArray sequence = ctx->getSequenceData(U2Region(0, length), os);
    if (os.hasError() || sequence.isEmpty()) {
        QMessageBox::warning(AppContext::getMainWindow() != nullptr ? AppContext::getMainWindow()->getQMainWindow() : nullptr,
                             tr("OpenCloning"),
                             tr("Could not read the sequence: %1").arg(os.hasError() ? os.getError() : tr("empty sequence")));
        return;
    }

    OpenCloningRecord record;
    const QString rawName = seqObj->getSequenceName().trimmed().isEmpty() ? seqObj->getGObjectName() : seqObj->getSequenceName();
    record.name = sanitizeOpenCloningName(rawName, "vector");
    record.sequence = sequence;
    record.circular = seqObj->isCircular();
    appendAnnotationsAsFeatures(record.features, ctx, 0, length, false);

    QVector<OpenCloningRecord> records;
    records.append(record);
    sendRecords(view, records, record.name, tr("vector"));
}

void OpenCloningViewContext::sl_sendSelection() {
    AnnotatedDNAView* view = viewFromSender();
    if (view == nullptr) {
        return;
    }
    ADVSequenceObjectContext* ctx = activeSequenceContext(view);
    if (!isNucleicContext(ctx) || ctx->getSequenceLength() <= 0) {
        QMessageBox::warning(AppContext::getMainWindow() != nullptr ? AppContext::getMainWindow()->getQMainWindow() : nullptr,
                             tr("OpenCloning"),
                             tr("OpenCloning accepts nucleotide sequences only. Select a nucleotide sequence view first."));
        return;
    }

    const qint64 seqLength = ctx->getSequenceLength();
    const QVector<U2Region> selectedRegions = ctx->getSequenceSelection()->getSelectedRegions();
    if (selectedRegions.isEmpty()) {
        QMessageBox::information(AppContext::getMainWindow() != nullptr ? AppContext::getMainWindow()->getQMainWindow() : nullptr,
                                 tr("OpenCloning"),
                                 tr("Select a sequence region in the sequence view first."));
        return;
    }

    U2SequenceObject* seqObj = ctx->getSequenceObject();
    const QString seqName = seqObj->getSequenceName().trimmed().isEmpty() ? seqObj->getGObjectName() : seqObj->getSequenceName();
    QVector<OpenCloningRecord> records;
    QSet<QString> usedNames;
    QString lastError;
    for (const U2Region& selected : selectedRegions) {
        const qint64 start = qBound<qint64>(0, selected.startPos, seqLength);
        const qint64 end = qBound<qint64>(0, selected.endPos(), seqLength);
        if (end <= start) {
            continue;
        }
        const U2Region region(start, end - start);
        U2OpStatus2Log os(LogLevel_DETAILS);
        const QByteArray sequence = ctx->getSequenceData(region, os);
        if (os.hasError() || sequence.isEmpty()) {
            lastError = os.hasError() ? os.getError() : tr("empty sequence");
            continue;
        }

        OpenCloningRecord record;
        const QString rawName = QString("%1_%2_%3").arg(seqName).arg(region.startPos + 1).arg(region.endPos());
        record.name = makeUniqueName(rawName, "region", usedNames);
        record.sequence = sequence;
        record.circular = seqObj->isCircular() && region.startPos == 0 && region.length == seqLength;
        appendAnnotationsAsFeatures(record.features, ctx, region.startPos, region.length, false);
        records.append(record);
    }

    if (records.isEmpty()) {
        QMessageBox::warning(AppContext::getMainWindow() != nullptr ? AppContext::getMainWindow()->getQMainWindow() : nullptr,
                             tr("OpenCloning"),
                             tr("Could not read the selected region: %1").arg(lastError));
        return;
    }
    sendRecords(view, records, records.first().name, tr("selected region"));
}

void OpenCloningViewContext::sl_sendFeatures() {
    AnnotatedDNAView* view = viewFromSender();
    if (view == nullptr) {
        return;
    }
    const QList<Annotation*> selectedAnnotations = view->getAnnotationsSelection() != nullptr ? view->getAnnotationsSelection()->getAnnotations() : QList<Annotation*>();
    if (selectedAnnotations.isEmpty()) {
        QMessageBox::information(AppContext::getMainWindow() != nullptr ? AppContext::getMainWindow()->getQMainWindow() : nullptr,
                                 tr("OpenCloning"),
                                 tr("Select a feature in the sequence view or annotations tree first."));
        return;
    }

    QVector<OpenCloningRecord> records;
    QSet<QString> usedNames;
    QStringList skipped;
    for (const Annotation* annotation : selectedAnnotations) {
        if (annotation == nullptr) {
            continue;
        }
        AnnotationTableObject* table = annotation->getGObject();
        ADVSequenceObjectContext* ctx = table != nullptr ? view->getSequenceContext(table) : nullptr;
        if (ctx == nullptr) {
            ctx = activeSequenceContext(view);
        }
        if (!isNucleicContext(ctx)) {
            skipped.append(annotationDisplayName(annotation));
            continue;
        }
        const qint64 seqLength = ctx->getSequenceLength();
        QByteArray sequence;
        U2OpStatus2Log os(LogLevel_DETAILS);
        const QVector<U2Region>& regions = annotation->getRegions();
        for (const U2Region& region : regions) {
            const qint64 start = qBound<qint64>(0, region.startPos, seqLength);
            const qint64 end = qBound<qint64>(0, region.endPos(), seqLength);
            if (end <= start) {
                continue;
            }
            const QByteArray part = ctx->getSequenceData(U2Region(start, end - start), os);
            if (os.hasError()) {
                break;
            }
            sequence.append(part);
        }
        if (os.hasError() || sequence.isEmpty()) {
            skipped.append(annotationDisplayName(annotation));
            continue;
        }
        if (annotation->getStrand().isComplementary()) {
            sequence = reverseComplementNucleotide(sequence);
        }

        const QString label = annotationDisplayName(annotation);
        OpenCloningRecord record;
        record.name = makeUniqueName(label, "feature", usedNames);
        record.sequence = sequence;
        record.circular = false;

        OpenCloningFeature feature;
        feature.key = annotationFeatureKey(annotation);
        feature.regions.append(U2Region(0, sequence.size()));
        feature.op = U2LocationOperator_Join;
        feature.complementary = false;
        appendFeatureQualifiers(feature, annotation, label);
        record.features.append(feature);
        records.append(record);
    }

    if (records.isEmpty()) {
        QMessageBox::warning(AppContext::getMainWindow() != nullptr ? AppContext::getMainWindow()->getQMainWindow() : nullptr,
                             tr("OpenCloning"),
                             tr("Could not extract a nucleotide sequence from the selected feature(s)."));
        return;
    }
    if (!skipped.isEmpty()) {
        coreLog.info(tr("OpenCloning: skipped features that could not be extracted: %1").arg(skipped.join(", ")));
    }
    sendRecords(view, records, records.first().name, tr("feature"));
}

void OpenCloningViewContext::sendRecords(AnnotatedDNAView* view, const QVector<OpenCloningRecord>& records, const QString& sourceName, const QString& kind) {
    Q_UNUSED(view);
    if (records.isEmpty()) {
        return;
    }
    const QString bridgePath = findBridgePath();
    if (bridgePath.isEmpty()) {
        QMessageBox::warning(AppContext::getMainWindow() != nullptr ? AppContext::getMainWindow()->getQMainWindow() : nullptr,
                             tr("OpenCloning"),
                             tr("The OpenCloning bridge (oc-bridge.exe) was not found.\n\n"
                                "Use the UGENE-OpenCloning Portable package or set OPENCLONING_BRIDGE to the oc-bridge executable."));
        return;
    }

    const QString token = QUuid::createUuid().toString(QUuid::Id128).left(8);
    const QString tempPath = QDir(QDir::tempPath()).filePath(QString("ugene_opencloning_%1_%2.gb").arg(QDateTime::currentMSecsSinceEpoch()).arg(token));
    QFile file(tempPath);
    if (!file.open(QIODevice::WriteOnly | QIODevice::Truncate)) {
        QMessageBox::warning(AppContext::getMainWindow() != nullptr ? AppContext::getMainWindow()->getQMainWindow() : nullptr,
                             tr("OpenCloning"),
                             tr("Could not create a temporary GenBank file: %1").arg(tempPath));
        return;
    }
    const QByteArray payload = buildOpenCloningGenBank(records).toUtf8();
    if (file.write(payload) != payload.size()) {
        file.close();
        QFile::remove(tempPath);
        QMessageBox::warning(AppContext::getMainWindow() != nullptr ? AppContext::getMainWindow()->getQMainWindow() : nullptr,
                             tr("OpenCloning"),
                             tr("Could not write the temporary GenBank file: %1").arg(tempPath));
        return;
    }
    file.close();

    const QString safeSourceName = sanitizeOpenCloningName(sourceName, "sequence");
    QStringList arguments;
    arguments << "send-web" << "--input" << QDir::toNativeSeparators(tempPath) << "--source-name" << safeSourceName;
    if (qEnvironmentVariable("OPENCLONING_NO_BROWSER") == "1") {
        arguments << "--no-browser";
    }
    const QString preferredPort = qEnvironmentVariable("OPENCLONING_WEB_PORT").trimmed();
    if (!preferredPort.isEmpty()) {
        arguments << "--port" << preferredPort;
    }

    auto process = new QProcess(this);
    process->setWorkingDirectory(QFileInfo(bridgePath).absolutePath());
#ifdef Q_OS_WIN
    // CREATE_NO_WINDOW: avoid flashing a console window for the bridge helper.
    process->setCreateProcessArgumentsModifier([](QProcess::CreateProcessArguments* args) {
        args->flags |= 0x08000000u;
    });
#endif

    connect(process, QOverload<int, QProcess::ExitStatus>::of(&QProcess::finished), this, [this, process, tempPath, kind](int exitCode, QProcess::ExitStatus exitStatus) {
        const QString standardOutput = QString::fromUtf8(process->readAllStandardOutput()).trimmed();
        const QString standardError = QString::fromUtf8(process->readAllStandardError()).trimmed();
        QFile::remove(tempPath);
        process->deleteLater();

        QMainWindow* parent = AppContext::getMainWindow() != nullptr ? AppContext::getMainWindow()->getQMainWindow() : nullptr;
        if (exitStatus == QProcess::NormalExit && exitCode == 0) {
            const QString url = extractUrlFromBridgeOutput(standardOutput);
            const QString message = url.isEmpty()
                ? tr("Sent %1 to OpenCloning.").arg(kind)
                : tr("Sent %1 to OpenCloning: %2").arg(kind, url);
            if (AppContext::getMainWindow() != nullptr) {
                AppContext::getMainWindow()->addNotification(message, NotificationType::Info_Not);
            }
            coreLog.info(message);
            return;
        }
        const QString details = standardError.isEmpty() ? standardOutput : standardError;
        QMessageBox::warning(parent,
                             tr("OpenCloning"),
                             tr("Could not send %1 to OpenCloning.\n\n%2").arg(kind, details.isEmpty() ? tr("oc-bridge exited with code %1").arg(exitCode) : details));
    });
    connect(process, &QProcess::errorOccurred, this, [this, process, tempPath](QProcess::ProcessError error) {
        if (error != QProcess::FailedToStart) {
            return;
        }
        QFile::remove(tempPath);
        QMainWindow* parent = AppContext::getMainWindow() != nullptr ? AppContext::getMainWindow()->getQMainWindow() : nullptr;
        QMessageBox::warning(parent, tr("OpenCloning"), tr("Could not start oc-bridge: %1").arg(process->errorString()));
        process->deleteLater();
    });
    process->start(bridgePath, arguments);
}

}  // namespace U2
