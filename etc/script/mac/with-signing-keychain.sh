#!/bin/bash
# Isolate the release identity from duplicates in the agent's login keychain.
set -eu
if [[ -z "${UGENE_SIGNING_KEYCHAIN:-}" ]]; then
  exec "$@"
fi

saved_list=$(mktemp)
original=()
security list-keychains -d user > "$saved_list"
while IFS= read -r path; do
  path=${path#*\"}
  original+=("${path%\"*}")
done < "$saved_list"
rm "$saved_list"

restore_keychains() {
  security list-keychains -d user -s "${original[@]}"
  if [[ "$lock_after_signing" == yes ]]; then security lock-keychain "$UGENE_SIGNING_KEYCHAIN"; fi
}
lock_after_signing=no
trap restore_keychains EXIT
trap 'exit 1' HUP INT TERM
if [[ -n "${UGENE_SIGNING_KEYCHAIN_PASSWORD:-}" ]]; then
  security unlock-keychain -p "$UGENE_SIGNING_KEYCHAIN_PASSWORD" "$UGENE_SIGNING_KEYCHAIN"
  unset UGENE_SIGNING_KEYCHAIN_PASSWORD
  lock_after_signing=yes
fi
security list-keychains -d user -s "$UGENE_SIGNING_KEYCHAIN" /System/Library/Keychains/SystemRootCertificates.keychain
"$@"
