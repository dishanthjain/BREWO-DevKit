#!/usr/bin/env bash
set -euo pipefail
deb=(verified-downloads/*.deb)
image=(verified-downloads/*.AppImage)
sudo apt-get update -qq
sudo apt-get install -y "./${deb[0]}" xvfb xauth libfuse2
pkg="$(dpkg-deb -f "${deb[0]}" Package)"
dpkg-query -W "$pkg"
exe="$(dpkg -L "$pkg" | grep -E '/opt/.+/brewo-devkit$' | head -n 1)"
test -x "$exe"
xvfb-run -a node scripts/release-verification/smoke-packaged.cjs "$exe"
chmod +x "${image[0]}"
# Extract-and-run is the supported AppImage fallback on hosts without FUSE.
# It does not disable Electron's sandbox.
if [ -c /dev/fuse ] && [ -r /dev/fuse ] && [ -w /dev/fuse ]; then
  xvfb-run -a node scripts/release-verification/smoke-packaged.cjs "$(realpath "${image[0]}")"
else
  echo 'FUSE device unavailable on runner; verifying the AppImage extraction/run fallback.'
  APPIMAGE_EXTRACT_AND_RUN=1 xvfb-run -a node scripts/release-verification/smoke-packaged.cjs "$(realpath "${image[0]}")"
fi
