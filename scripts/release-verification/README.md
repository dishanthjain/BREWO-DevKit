# Exact release package checks

The workflow downloads the public v1.0.1 packages and retrieves v1.0.2 original CI artifacts, comparing every file to the draft-release asset SHA-256, and verifies the installed Windows executable, Linux Debian package and AppImage, and both macOS architectures. A UI test opens the real packaged app, tests consent, all 43 tool cards, JSON formatting and error handling, and the native clipboard bridge. macOS independently verifies the DMG, signatures, ZIP and distribution policy. The macOS jobs deliberately fail on distribution rejection, even if local startup succeeded.

This is not a complete security audit, Windows SmartScreen test, or simulation of a real quarantined browser download. AppImage falls back to extraction when the CI host lacks FUSE. No developer signing keys are used or system security protections disabled. This check never publishes or changes a release.

For a trusted developer working on the Mac source, clone the repository, use Node.js 24 and run `npm ci`, `npm test`, then `npm start`. The Electron desktop window runs locally; this is a development workflow, not a public signed installer. See [macOS signing](../../docs/MACOS-SIGNING.md) for the permanent distribution fix.
