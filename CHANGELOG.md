# Changelog

## 1.0.2 — macOS packaging correction (draft)

- Use an explicit ad-hoc signature for macOS development bundles instead of skipping signing; disable hardened runtime only in this ad-hoc preview configuration.
- Require macOS CI verification of the application, mounted DMG and extracted ZIP, plus native renderer and packaged executable startup checks.
- Keep Developer ID signing and notarization separate. This draft remains non-notarized and does not promise Gatekeeper acceptance on customer Macs.

## 1.0.1 — Privacy and legal preview

- Added Privacy Policy, Terms & Conditions, Refund & Cancellation Policy and privacy settings to the shared desktop UI.
- Added equally available allow and decline choices for optional local preference persistence, withdrawal and clearing. No tracking cookies or analytics.
- Added explicit local-processing consent before every tool runs; no automatic sample execution.
- Added business/support disclosure and documented outstanding publisher identity and grievance details.
- Added 3 privacy-related automated tests and expanded desktop smoke tests.
- Current build remains free; no payment or subscription integration.

## 1.0.0 — Initial development release

- 43 offline utility tools, grouped in seven collections.
- Desktop shell for Windows, macOS and Linux using Electron.
- Responsive dark/light UI with quick search, favorite tools and recent tool IDs.
- Input validation, local output, native clipboard and local save dialog.
- Bounded regex worker, crypto-backed UUID/password/token generators, JSON and CSV converters.
- 61 automated engine tests and a Linux Electron smoke test.
- Multi-platform packaging configuration and original artifact checksum record.
- Real desktop screenshots and detailed setup/development documentation.

Native Windows/macOS installer testing and code signing/notarization remain outstanding.
