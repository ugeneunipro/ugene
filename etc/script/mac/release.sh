#!/bin/bash
# Creates a final UGENE DMG package for MacOS  from the pre-built bundle.
# - Takes a pre-built version of UGENE (See build.sh + bundle.sh)
# - Adds external tools.
# - Removes test plugins and libs.
# - Checks that result can be run: calls "ugenecl --help".
# - Validates list of files in the final bundle.
# - Packs everything into dmg file.
# - Build symbols.tar.gz for all our libs/executables.

TEAMCITY_WORK_DIR=$(pwd)
SOURCE_DIR="${TEAMCITY_WORK_DIR}/ugene_git"
SCRIPTS_DIR="${SOURCE_DIR}/etc/script/mac"
APP_BUNDLE_DIR_NAME="ugene_app"
ORIGINAL_APP_BUNDLE_DIR="${TEAMCITY_WORK_DIR}/${APP_BUNDLE_DIR_NAME}"
SIGNING_WORKSPACE_DIR="${TEAMCITY_WORK_DIR}/mac_signing_workspace"
WORKSPACE_APP_BUNDLE_DIR="${SIGNING_WORKSPACE_DIR}/${APP_BUNDLE_DIR_NAME}"
APP_NAME="Unipro UGENE.app"
APP_DIR="${WORKSPACE_APP_BUNDLE_DIR}/${APP_NAME}"
APP_CONTENTS_DIR="${APP_DIR}/Contents"
APP_EXE_DIR="${APP_CONTENTS_DIR}/MacOS"
SYMBOLS_DIR_NAME=symbols
SYMBOLS_DIR="${TEAMCITY_WORK_DIR}/$SYMBOLS_DIR_NAME"
SYMBOLS_LOG="${TEAMCITY_WORK_DIR}/symbols.log"
SIGN_IDENTITY="Developer ID Application: Alteametasoft, S.L. (QBDVMPDVPQ)"

rm -rf "${SYMBOLS_DIR}"
rm -rf "${SYMBOLS_LOG}"
rm -rf ./*.tar.gz
rm -rf ./*.dmg
rm -rf ./*.zip

mkdir "${SYMBOLS_DIR}"

echo "##teamcity[blockOpened name='Prepare signing workspace']"
rm -rf "${SIGNING_WORKSPACE_DIR}"
mkdir -p "${SIGNING_WORKSPACE_DIR}"
if [ ! -d "${ORIGINAL_APP_BUNDLE_DIR}" ]; then
  echo "Source bundle directory not found: ${ORIGINAL_APP_BUNDLE_DIR}"
  echo "##teamcity[buildStatus Source bundle directory not found']"
  exit 1
fi

rsync -a "${ORIGINAL_APP_BUNDLE_DIR}/" "${WORKSPACE_APP_BUNDLE_DIR}" || {
  echo "##teamcity[buildStatus Failed to prepare signing workspace']"
  exit 1
}
echo "Prepared signing workspace: ${WORKSPACE_APP_BUNDLE_DIR}"
echo "##teamcity[blockClosed name='Prepare signing workspace']"

echo "##teamcity[blockOpened name='Get version']"
APP_ARCHS=$(lipo -archs "${APP_EXE_DIR}/ugenecl") || exit 1
echo "Release host: $(uname -m), ugenecl architectures: ${APP_ARCHS}"
case "${APP_ARCHS}" in
  "arm64 x86_64"|"x86_64 arm64") ARCHITECTURE_FILE_SUFFIX=universal ;;
  arm64) ARCHITECTURE_FILE_SUFFIX=arm64 ;;
  x86_64) ARCHITECTURE_FILE_SUFFIX=x86-64 ;;
  *) echo "Unsupported release architectures: ${APP_ARCHS}" >&2; exit 1 ;;
esac
VERSION=$("${APP_EXE_DIR}/ugenecl" --version | grep 'version of UGENE' | sed -n "s/.*version of UGENE \([0-9\.A-Za-z-]*\).*/\1/p")
if [ -z "${VERSION}" ]; then
  echo "##teamcity[buildStatus status='FAILURE' text='Failed to get version of UGENE']"
  exit 1
fi
echo "Version of UGENE: ${VERSION}"
echo "##teamcity[blockClosed name='Get version']"

echo "##teamcity[blockOpened name='Copy files']"
# Remove excluded files from UGENE.
rm -rf "${APP_EXE_DIR}/plugins/"*CoreTests*
rm -rf "${APP_EXE_DIR}/plugins/"*GUITestBase*
rm -rf "${APP_EXE_DIR}/plugins/"*api_tests*
rm -rf "${APP_EXE_DIR}/plugins/"*perf_monitor*
rm -rf "${APP_EXE_DIR}/plugins/"*test_runner*

# Copy UGENE files & tools into 'bundle' dir.
rsync -a --exclude=.svn* "${TEAMCITY_WORK_DIR}/tools" "${APP_EXE_DIR}" || {
  echo "Failed to copy external tools" >&2
  exit 1
}

# These tools can't be notarized today:
# python3: Remove until we find out how to notarize it
rm -rf "${APP_EXE_DIR}/tools/python3"
# Since Sep 2024 Apple notarization process fails for fastqc package because it is not signed correctly:
#       "path": "ugene-51.0-r732-b6391-mac-x86-64.dmg/Unipro UGENE.app/Contents/MacOS/tools/fastqc/cisd-jhdf5.jar/native/nativedata/x86_64-Mac OS X/libnativedata.jnilib",
#      "message": "The signature does not include a secure timestamp.",
rm -rf "${APP_EXE_DIR}/tools/fastqc"

# Keep scripts and resources out of code-only locations while preserving UGENE lookup paths.
(
  cd "${APP_CONTENTS_DIR}" || exit 1
  for path in MacOS/tools MacOS/data MacOS/ugene MacOS/transl_*.qm; do
    mv "$path" Resources/ || exit 1
    ln -s "../Resources/${path##*/}" "$path" || exit 1
  done
  mkdir Resources/plugin-metadata || exit 1
  for path in MacOS/plugins/*.plugin MacOS/plugins/*.license; do
    mv "$path" Resources/plugin-metadata/ || exit 1
    ln -s "../../Resources/plugin-metadata/${path##*/}" "$path" || exit 1
  done
) || exit 1

echo " ##teamcity[blockClosed name='Copy files']"

echo "##teamcity[blockOpened name='Validate bundle content']"
REFERENCE_BUNDLE_FILE="${SCRIPTS_DIR}/release-bundle.txt"
CURRENT_BUNDLE_FILE="${TEAMCITY_WORK_DIR}/release-bundle.txt"
if ! (
  set -o pipefail
  cd "${WORKSPACE_APP_BUNDLE_DIR}" || exit 1
  find . -mindepth 1 \( -path "./${APP_NAME}/Contents/Resources/tools/*" -prune -print \) -o -print |
    sed 's|^\./||' | LC_ALL=C sort >"${CURRENT_BUNDLE_FILE}"
); then
  echo "Failed to list release bundle contents" >&2
  exit 1
fi
if ! diff -u "${REFERENCE_BUNDLE_FILE}" "${CURRENT_BUNDLE_FILE}"; then
  echo "##teamcity[buildStatus status='FAILURE' text='Unexpected release bundle contents']"
  exit 1
fi
echo "Bundle content validated successfully."
echo "##teamcity[blockClosed name='Validate bundle content']"

echo "##teamcity[blockOpened name='Dump symbols']"

function dump_symbols() {
  echo "Dumping symbols for ${1}"
  BASE_NAME=$(basename "${1}")
  SYMBOL_FILE="${SYMBOLS_DIR}/${BASE_NAME}.sym"

  for arch in ${APP_ARCHS}; do
    "${SCRIPTS_DIR}/dump_syms" -a "$arch" "$1" >"${SYMBOL_FILE}" 2>>"${SYMBOLS_LOG}" || return 1
    read -r module os cpu hash name <"${SYMBOL_FILE}"
    [[ "$module" == MODULE && -n "$hash" && -n "$name" ]] || return 1
    local dest="${SYMBOLS_DIR}/${name}/${hash}"
    mkdir -p "$dest" && mv "${SYMBOL_FILE}" "$dest/${name}.sym" || return 1
  done
}

while IFS= read -r -d '' binary; do
  dump_symbols "$binary" || exit 1
done < <(find "${APP_EXE_DIR}" -path "${APP_EXE_DIR}/tools" -prune -o -type f \( -name ugeneui -o -name ugenecl -o -name 'lib*.dylib' \) -print0)

echo Compressing symbols...
tar cfz "${SYMBOLS_DIR_NAME}-r${TEAMCITY_RELEASE_BUILD_COUNTER}-mac-${ARCHITECTURE_FILE_SUFFIX}.tar.gz" "${SYMBOLS_DIR_NAME}"

echo "##teamcity[blockClosed name='Dump symbols']"

echo "##teamcity[blockOpened name='Sign bundle']"
keychain_args=()
if [[ -n "${UGENE_SIGNING_KEYCHAIN:-}" ]]; then
  keychain_args=(--keychain "$UGENE_SIGNING_KEYCHAIN")
fi
/usr/bin/python3 "${SCRIPTS_DIR}/sign-bundle.py" "${APP_DIR}" "${SIGN_IDENTITY}" \
  "${SCRIPTS_DIR}/dmg/Entitlements.plist" "${keychain_args[@]}" || exit 1
/usr/bin/codesign --verify --deep --strict --all-architectures --verbose=2 "${APP_DIR}" || exit 1
/usr/bin/codesign --display --verbose=4 "${APP_DIR}" || exit 1
"${APP_EXE_DIR}/ugene" --version || exit 1
echo "##teamcity[blockClosed name='Sign bundle']"

echo "##teamcity[blockOpened name='Pack']"
RELEASE_FILE_NAME=ugene-"${VERSION}-r${TEAMCITY_RELEASE_BUILD_COUNTER}-b${TEAMCITY_UGENE_BUILD_COUNTER}-mac-${ARCHITECTURE_FILE_SUFFIX}.dmg"
ln -s /Applications "${WORKSPACE_APP_BUNDLE_DIR}/Applications" || exit 1
hdiutil create -ov -format UDZO -volname "Unipro UGENE ${VERSION}" -fs HFS+ \
  -srcfolder "${WORKSPACE_APP_BUNDLE_DIR}" "${RELEASE_FILE_NAME}" || exit 1
/usr/bin/codesign --force --sign "${SIGN_IDENTITY}" --timestamp "${keychain_args[@]}" "${RELEASE_FILE_NAME}" || exit 1
/usr/bin/codesign --verify --strict --verbose=2 "${RELEASE_FILE_NAME}" || exit 1
hdiutil verify "${RELEASE_FILE_NAME}" || exit 1
echo "##teamcity[blockClosed name='Pack']"

echo "##teamcity[blockOpened name='Notarize']"
NOTARYTOOL_OUTPUT=$(xcrun notarytool submit "${RELEASE_FILE_NAME}" --keychain-profile "UGENE") || exit 1
echo "Notary tool output: ${NOTARYTOOL_OUTPUT}"
NOTARYTOOL_JOB_UUID=$(echo "${NOTARYTOOL_OUTPUT}" | grep 'id:' | head -n 1 | awk '{print $2}')
echo "Got submission id: (${NOTARYTOOL_JOB_UUID})"
echo "##teamcity[blockClosed name='Notarize']"

echo "##teamcity[blockOpened name='Check Notarization']"
END_TIME=$((SECONDS+1200))  # 1200 seconds = 20 minutes
while [ $SECONDS -lt $END_TIME ]; do
    NOTARYTOOL_JOB_INFO_OUTPUT=$(xcrun notarytool info "${NOTARYTOOL_JOB_UUID}" --keychain-profile "UGENE" 2>&1)
    echo "Notary tool job info output: ${NOTARYTOOL_JOB_INFO_OUTPUT}"
    if echo "${NOTARYTOOL_JOB_INFO_OUTPUT}" | grep -q "status: Accepted"; then
        echo "Notarization successful!"
        break
    elif echo "${NOTARYTOOL_JOB_INFO_OUTPUT}" | grep -q "status: Rejected"; then
        echo "Notarization failed."
        xcrun notarytool log "${NOTARYTOOL_JOB_UUID}" --keychain-profile "UGENE"
        exit 1
    elif echo "${NOTARYTOOL_JOB_INFO_OUTPUT}" | grep -q "status: In Progress"; then
        echo "Notarization still in progress..."
    elif echo "${NOTARYTOOL_JOB_INFO_OUTPUT}" | grep -q "The request timed out"; then
        echo "Network timeout while checking notarization status. Retrying..."
    else
        echo "Unexpected output. Exiting."
        exit 1
    fi
    sleep 30  # Wait for 30 seconds before the next check.
done
echo "##teamcity[blockClosed name='Check Notarization']"

echo "##teamcity[blockOpened name='Staple']"
xcrun stapler staple "${RELEASE_FILE_NAME}" || exit 1
echo "##teamcity[blockClosed name='Staple']"

echo "##teamcity[blockOpened name='Check Staple']"
xcrun stapler validate "${RELEASE_FILE_NAME}" || exit 1
echo "##teamcity[blockClosed name='Check Staple']"
