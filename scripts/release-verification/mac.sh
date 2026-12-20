#!/usr/bin/env bash
set -euo pipefail
work="$(mktemp -d)"
mounted=0
cleanup() {
  if [ "$mounted" -eq 1 ]; then hdiutil detach "$work/mount" || true; fi
  rm -rf "$work"
}
trap cleanup EXIT
dmgs=(verified-downloads/*.dmg)
zips=(verified-downloads/*.zip)
hdiutil verify "${dmgs[0]}"
mkdir "$work/mount" "$work/extracted"
hdiutil attach -readonly -nobrowse -mountpoint "$work/mount" "${dmgs[0]}"
mounted=1
app="$work/mount/BREWO DevKit.app"
test -d "$app"
echo 'DMG bundle signature:'
codesign -dv --verbose=4 "$app" 2>&1 || true
integrity=0
codesign --verify --deep --strict --verbose=2 "$app" || integrity=1
echo 'Gatekeeper distribution assessment (not a browser-quarantine simulation):'
spctl --status || true
gatekeeper=0
spctl --assess --type execute --verbose=4 "$app" || gatekeeper=1
if command -v syspolicy_check >/dev/null; then
  syspolicy_check distribution "$app" || gatekeeper=1
fi
hdiutil detach "$work/mount"
mounted=0
ditto -x -k "${zips[0]}" "$work/extracted"
zipapp="$(find "$work/extracted" -maxdepth 2 -name 'BREWO DevKit.app' -type d -print -quit)"
test -n "$zipapp"
echo 'ZIP bundle signature:'
codesign --verify --deep --strict --verbose=2 "$zipapp" || integrity=1
if [ "$integrity" -eq 0 ]; then
  echo 'Bundle integrity passed; testing local packaged executable on the runner.'
  node scripts/release-verification/smoke-packaged.cjs "$zipapp/Contents/MacOS/BREWO DevKit"
else
  echo '::error::Downloaded macOS bundle signature verification failed.'
fi
if [ "$gatekeeper" -ne 0 ]; then
  echo '::error::macOS distribution assessment rejected this preview. A locally valid signature does not establish public installation readiness.'
fi
if [ "$integrity" -ne 0 ] || [ "$gatekeeper" -ne 0 ]; then exit 1; fi
