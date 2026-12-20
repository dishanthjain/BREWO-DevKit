#!/usr/bin/env bash
# Verify the exact development artifacts. This is not a Gatekeeper/notarization test.
set -euo pipefail
work="$(mktemp -d "${RUNNER_TEMP:-/tmp}/devkit-verify.XXXXXX")"
mounted=0
pid=''
cleanup() {
  if [ -n "$pid" ]; then kill "$pid" 2>/dev/null || true; wait "$pid" 2>/dev/null || true; fi
  if [ "$mounted" -eq 1 ]; then hdiutil detach "$work/mount" || true; fi
  rm -rf "$work"
}
trap cleanup EXIT
verify_app() {
  local app="$1" info
  test -d "$app"
  codesign --verify --deep --strict --verbose=2 "$app"
  info="$(codesign -dv --verbose=4 "$app" 2>&1)"
  printf '%s\n' "$info"
  grep -q '^Signature=adhoc$' <<< "$info"
}
app="$(find release -maxdepth 2 -type d -name 'BREWO DevKit.app' -print -quit)"
test -n "$app"
verify_app "$app"
dmgs=(release/*.dmg)
zips=(release/*.zip)
test "${#dmgs[@]}" -eq 1
test "${#zips[@]}" -eq 1
test -f "${dmgs[0]}"
test -f "${zips[0]}"
hdiutil verify "${dmgs[0]}"
mkdir "$work/mount" "$work/zip" "$work/profile"
hdiutil attach -readonly -nobrowse -mountpoint "$work/mount" "${dmgs[0]}"
mounted=1
verify_app "$work/mount/BREWO DevKit.app"
hdiutil detach "$work/mount"
mounted=0
ditto -x -k "${zips[0]}" "$work/zip"
extracted="$(find "$work/zip" -maxdepth 2 -type d -name 'BREWO DevKit.app' -print -quit)"
test -n "$extracted"
verify_app "$extracted"
# Check the extracted native executable can remain running. No quarantine
# attributes are stripped, and no OS security settings are changed.
"$extracted/Contents/MacOS/BREWO DevKit" "--user-data-dir=$work/profile" >"$work/startup.log" 2>&1 &
pid=$!
sleep 10
if ! kill -0 "$pid" 2>/dev/null; then
  cat "$work/startup.log"
  echo "::error::Packaged macOS app exited unexpectedly"
  exit 1
fi
echo "Packaged macOS executable stayed running for 10 seconds."
echo "Ad-hoc signatures, DMG and ZIP contents verified. Gatekeeper acceptance is not tested."
