#!/bin/bash
set -e

SCRIPTS_DIR=$(dirname "$0")
APP_DIR="$1"
SIGN_IDENTITY="$2"
VERSION="$3"
RELEASE_FILE_NAME="$4"
WORKSPACE_APP_BUNDLE_DIR=$(dirname "$APP_DIR")
APP_EXE_DIR="$APP_DIR/Contents/MacOS"

echo "##teamcity[blockOpened name='Sign bundle']"
keychain_args=()
if [[ -n "${UGENE_SIGNING_KEYCHAIN:-}" ]]; then
  keychain_args=(--keychain "$UGENE_SIGNING_KEYCHAIN")
fi
/usr/bin/python3 "${SCRIPTS_DIR}/sign-bundle.py" "${APP_DIR}" "${SIGN_IDENTITY}" \
  "${SCRIPTS_DIR}/dmg/Entitlements.plist" "${keychain_args[@]}"
/usr/bin/codesign --verify --deep --strict --all-architectures --verbose=2 "${APP_DIR}"
signature=$(/usr/bin/codesign --display --verbose=4 "${APP_DIR}" 2>&1)
echo "$signature"
expected_team=${SIGN_IDENTITY##*(}
if ! grep -Fxq "TeamIdentifier=${expected_team%)}" <<< "$signature"; then
  echo "Signed application is missing the expected Developer ID team identifier" >&2
  exit 1
fi
"${APP_EXE_DIR}/ugene" --version
echo "##teamcity[blockClosed name='Sign bundle']"

echo "##teamcity[blockOpened name='Pack']"
ln -s /Applications "${WORKSPACE_APP_BUNDLE_DIR}/Applications"
hdiutil create -ov -format UDZO -volname "Unipro UGENE ${VERSION}" -fs HFS+ \
  -srcfolder "${WORKSPACE_APP_BUNDLE_DIR}" "${RELEASE_FILE_NAME}"
/usr/bin/codesign --force --sign "${SIGN_IDENTITY}" --timestamp "${keychain_args[@]}" "${RELEASE_FILE_NAME}"
/usr/bin/codesign --verify --strict --verbose=2 "${RELEASE_FILE_NAME}"
hdiutil verify "${RELEASE_FILE_NAME}"
echo "##teamcity[blockClosed name='Pack']"
