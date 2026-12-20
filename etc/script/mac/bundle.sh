#!/bin/bash

# The script takes a pre-built version of UGENE from 'ugene/src/_release' dir and packs it into Mac OS applications.
# The script does not add external tools into the app and does not sign the result application.

# All Mac builds are expected to run on mac-m1. Qt6 is installed here.
QT_DIR="/Users/teamcity21/Qt/6.11.1/macos"
if [ ! -f "${QT_DIR}/lib/cmake/Qt6/Qt6Config.cmake" ]; then
  echo "Qt6 is not found at ${QT_DIR}" >&2
  exit 1
fi
export QT_DIR

TEAMCITY_WORK_DIR=$(pwd)
APP_NAME="Unipro UGENE.app"
SOURCE_DIR="${TEAMCITY_WORK_DIR}/ugene"
BUILD_DIR="${TEAMCITY_WORK_DIR}/build"
DIST_DIR="${BUILD_DIR}/dist"
BUNDLE_DIR="${TEAMCITY_WORK_DIR}/bundle"
TARGET_APP_DIR="${BUNDLE_DIR}/${APP_NAME}/"
TARGET_EXE_DIR="${TARGET_APP_DIR}/Contents/MacOS"
TARGET_PLUGINS_DIR="${TARGET_EXE_DIR}/plugins"

echo Fixing @rpath in dist
"${SOURCE_DIR}/etc/script/mac/fix-rpath.sh" "${DIST_DIR}"

echo Creating UGENE application bundle
rm -rf "${BUNDLE_DIR}"
mkdir "${BUNDLE_DIR}"
mkdir "${TARGET_APP_DIR}"
mkdir "${TARGET_APP_DIR}/Contents"
mkdir "${TARGET_APP_DIR}/Contents/Frameworks"
mkdir "${TARGET_APP_DIR}/Contents/Resources"
mkdir "${TARGET_EXE_DIR}"
mkdir "${TARGET_PLUGINS_DIR}"

echo Copying icons
cp "${SOURCE_DIR}/src/ugeneui/images/ugene-doc.icns" "${TARGET_APP_DIR}/Contents/Resources"
cp "${SOURCE_DIR}/src/ugeneui/images/ugeneui.icns" "${TARGET_APP_DIR}/Contents/Resources"

echo Creating Info.plist
# "\$UGENE_VER_type" is a variable that will be replaced below with the corresponding variables from ugene_version.pri:
# UGENE_VER_MAJOR or UGENE_VER_MINOR.

VERSION_PARSING_COMMAND="sed -n 's/^set(UGENE_VER_type \([0-9][0-9]*\)).*/\1/p' '${SOURCE_DIR}/cmake/Version.cmake'"
UGENE_VERSION_MAJOR=$(eval "${VERSION_PARSING_COMMAND/UGENE_VER_type/UGENE_VER_MAJOR}")
UGENE_VERSION_MINOR=$(eval "${VERSION_PARSING_COMMAND/UGENE_VER_type/UGENE_VER_MINOR}")

if [ -z "${UGENE_VERSION_MAJOR}" ] || [ -z "${UGENE_VERSION_MINOR}" ]; then
  echo "Unable to parse UGENE version from ugene_version.pri"
  exit 1
fi

sed "s/\${UGENE_VERSION}/${UGENE_VERSION_MAJOR}.${UGENE_VERSION_MINOR}/g" "${SOURCE_DIR}/etc/script/mac/dmg/Info.plist" >"${TARGET_APP_DIR}/Contents/Info.plist"

echo Copying translations
cp "${DIST_DIR}"/transl_*.qm "${TARGET_EXE_DIR}" || exit 1
cp -R "${SOURCE_DIR}/etc/script/mac/dmg/qt_menu.nib" "${TARGET_APP_DIR}/Contents/Resources" || exit 1

echo Copying data dir
cp -R "${SOURCE_DIR}/data" "${TARGET_EXE_DIR}/"

function add-binary() {
  BINARY=$1
  echo "Adding binary: ${BINARY}"
  BINARY_PATH="${DIST_DIR}/${BINARY}"
  if [ ! -f "${BINARY_PATH}" ]; then
    echo "Error: binary file is not found: ${BINARY}"
    exit 1
  fi

  cp -f "${BINARY_PATH}" "${TARGET_EXE_DIR}"
}

function add-plugin() {
  plugin=$1
  echo "Adding plugin: ${plugin}"
  PLUGIN_LIB="lib${plugin}.dylib"
  PLUGIN_DESC="${plugin}.plugin"
  PLUGIN_LICENSE="${plugin}.license"

  if [ ! -f "${DIST_DIR}"/plugins/"${PLUGIN_LIB}" ]; then
    echo "Plugin library file is not found: ${PLUGIN_LIB} !"
    exit 1
  fi

  if [ ! -f "${DIST_DIR}"/plugins/"${PLUGIN_DESC}" ]; then
    echo "Plugin descriptor file is not found: ${PLUGIN_DESC} !"
    exit 1
  fi

  if [ ! -f "${DIST_DIR}"/plugins/"${PLUGIN_LICENSE}" ]; then
    echo "Plugin license file is not found: ${PLUGIN_LICENSE} !"
    exit 1
  fi

  cp "${DIST_DIR}/plugins/${PLUGIN_LIB}" "${TARGET_PLUGINS_DIR}/"
  cp "${DIST_DIR}/plugins/${PLUGIN_DESC}" "${TARGET_PLUGINS_DIR}/"
  cp "${DIST_DIR}/plugins/${PLUGIN_LICENSE}" "${TARGET_PLUGINS_DIR}/"
}

function add-library() {
  lib=$1
  echo "Adding library: ${lib}"
  LIB_FILE="lib${lib}.dylib"
  if [ ! -f "${DIST_DIR}"/"${LIB_FILE}" ]; then
    echo "Library file is not found: ${LIB_FILE} !"
    exit 1
  fi
  cp "${DIST_DIR}/${LIB_FILE}" "${TARGET_EXE_DIR}/"
}

echo Copying UGENE binaries
add-binary ugeneui
add-binary ugenem
add-binary ugenecl
add-binary plugins_checker
cp "${SOURCE_DIR}/etc/script/mac/dmg/ugene" "${TARGET_EXE_DIR}"

echo Copying core libs
add-library QSpec
add-library U2Algorithm
add-library U2Core
add-library U2Designer
add-library U2Formats
add-library U2Gui
add-library U2Lang
add-library U2Private
add-library U2Script
add-library U2Test
add-library U2View
add-library breakpad
add-library qtscript
add-library ugenedb

# Plugins to add to the bundle
echo Copying plugins
PLUGIN_LIST="annotator \
             api_tests \
             CoreTests \
             GUITestBase \
             ball \
             biostruct3d_view \
             chroma_view \
             circular_view \
             dbi_bam \
             dna_export \
             dna_flexibility \
             dna_graphpack \
             dna_stat \
             dotplot \
             enzymes \
             external_tool_support \
             genecut \
             genome_aligner \
             gor4 \
             hmm2 \
             linkdata_support \
             orf_marker \
             pcr \
             perf_monitor \
             phylip \
             primer3 \
             psipred \
             ptools \
             query_designer \
             remote_blast \
             repeat_finder \
             sitecon \
             smith_waterman \
             test_runner \
             umuscle \
             variants \
             weight_matrix \
             workflow_designer"

for PLUGIN in ${PLUGIN_LIST}; do
  add-plugin "${PLUGIN}"
done

echo Running macdeployqt
"${QT_DIR}/bin/macdeployqt" "${TARGET_APP_DIR}" -no-strip -no-codesign -verbose=2 \
  -executable="${TARGET_EXE_DIR}/ugeneui" \
  -executable="${TARGET_EXE_DIR}/ugenecl" \
  -executable="${TARGET_EXE_DIR}/ugenem" \
  -executable="${TARGET_EXE_DIR}/plugins_checker" || exit 1

echo "Checking universal application binaries"
while IFS= read -r -d '' binary; do
  if [[ $(file -b "$binary") == *Mach-O* ]]; then
    lipo "$binary" -verify_arch arm64 x86_64 || {
      echo "Missing architecture in $binary" >&2
      exit 1
    }
  fi
done < <(find "${TARGET_APP_DIR}/Contents" -type f \( -perm -100 -o -name '*.dylib' \) -print0)

echo "Signing and verifying Qt plugins"
if ! (
  set -o pipefail
  find "${TARGET_APP_DIR}/Contents/PlugIns" -type f -name "*.dylib" -print0 |
    while IFS= read -r -d '' QT_PLUGIN; do
      /usr/bin/codesign --force --sign - "${QT_PLUGIN}" || exit 1
      /usr/bin/codesign --verify --strict --verbose=2 "${QT_PLUGIN}" || exit 1
    done
); then
  echo "Error: Qt plugin signing or verification failed"
  exit 1
fi

echo Copying readme.txt file
cp "${SOURCE_DIR}/etc/script/mac/dmg/readme.txt" "${BUNDLE_DIR}/readme.txt"
echo Linking Samples
cd "${TARGET_APP_DIR}/.." || exit 1
ln -s "./${APP_NAME}/Contents/MacOS/data/samples" ./Samples
cd "${TEAMCITY_WORK_DIR}" || exit 1

echo "Compressing app into a tar.gz"
rm -f "${TEAMCITY_WORK_DIR}/"*.gz
tar cfz "bundle-mac-b${TEAMCITY_BUILD_COUNTER}.tar.gz" -C "${BUNDLE_DIR}" .
