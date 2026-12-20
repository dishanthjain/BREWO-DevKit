# macOS Gatekeeper: signing and notarization

## Why the public preview is blocked

The v1.0.0 and v1.0.1 Mac files are unsigned development previews and have not been notarized. Apple's Gatekeeper can block the app because it cannot verify its developer identity or notarization status. The alert alone does not establish that malware was detected, nor does passing application tests establish that a binary is secure. This is expected for these releases. Independent verification of the actual v1.0.1 downloads reproduced a more specific problem: the ARM64 main app has an incomplete signature/resource seal (`code has no resources but signature indicates they must be present`), and the Intel app is unsigned (`no usable signature`). Both DMG checksums were valid, both ZIP signatures failed, and both Gatekeeper assessments rejected the apps. This is a packaging defect, not a corrupted browser download. Do not install v1.0.1 on macOS or disable Gatekeeper.

## v1.0.2 candidate

The v1.0.1 Apple Silicon build explicitly skipped code signing. A matching release checksum establishes that the downloaded bytes were not corrupted, but does not establish valid app signing. The v1.0.2 candidate explicitly requests an ad-hoc signature and uses non-hardened runtime for this development-only packaging configuration. CI must verify the bundle signature, mount and verify the DMG, extract and verify the ZIP, run the native renderer smoke test, and check whether the packaged executable remains running. These checks do not simulate the quarantine or Gatekeeper assessment of a new browser download. Ad-hoc signing is not Developer ID signing or Apple notarization; a separate signed/notarized workflow remains available once authorized credentials exist. Do not replace public downloads until the draft is reviewed and native first-launch behavior is tested.

## Personal development testing

Do not install the public v1.0.1 Mac preview. To investigate a previously downloaded file, identify the correct architecture. Check Apple menu → About This Mac: an Apple M-series chip uses arm64; an Intel processor uses x64. Download SHA256SUMS.txt from the same release and compare the SHA-256 of the chosen DMG:

```sh
shasum -a 256 ~/Downloads/BREWO-DevKit-1.0.1-mac-arm64.dmg
```

Use the x64 filename if appropriate. A matching hash only verifies the downloaded file matches the release record; it is not independent malware verification. If the checksum differs or a malware-detection or damaged-app warning appears, stop and report it.

For development, review the source from the official repository, use Node.js 24, and run `npm ci`, `npm test`, then `npm start` from the cloned repository. This launches the local Electron desktop application, not a browser. This is a developer-only route, not a public distribution solution. Do not turn off Gatekeeper, strip quarantine metadata or instruct customers to bypass security.

## Permanent distribution fix

1. Enroll in the [Apple Developer Program](https://developer.apple.com/programs/enroll/). The ordinary program is USD 99 per membership year (local prices can differ). A free Apple developer account is not sufficient for Developer ID direct distribution. Choose the accurate legal identity for the enrollment.
2. Create a Developer ID **Application** certificate in the Apple developer account. Export the certificate plus its private key as a password-protected .p12 from Keychain Access/Xcode. Do not use a self-signed or ad hoc identity.
3. Generate a team App Store Connect API key with the appropriate notarization permissions. Preserve its .p8 key file, Key ID and Issuer ID securely.
4. Configure the GitHub repository's environment named **macos-signing** (Settings → Environments), restricted to the main branch and protected by required reviewers where available. Add these environment secrets directly in GitHub:

   | Secret | Value |
   | --- | --- |
   | MAC_CSC_LINK | Base64-encoded password-protected Developer ID Application .p12 |
   | MAC_CSC_KEY_PASSWORD | The .p12 passphrase |
   | APPLE_API_KEY_B64 | Base64-encoded App Store Connect team .p8 |
   | APPLE_API_KEY_ID | API key ID |
   | APPLE_API_ISSUER | Issuer ID |

   For local encoding use `base64 < /path/to/certificate.p12 | tr -d '\n'` or the corresponding .p8 path. Base64 is not encryption. Only enter the output in the protected GitHub secret field. Never post passwords, certificate material or API keys in chat, issues, logs, source, screenshots, or public repository files.
5. Run **Build notarized macOS installers** manually against main through Actions. Both macOS architectures are built with hardened runtime and required Developer ID signing; the workflow requires the credentials, checks the application and ZIP's signatures and stapled tickets, signs and notarizes the DMG, checks Gatekeeper assessments, and emits checksums. The workflow fails rather than claiming success if verification fails.
6. Download and test the resulting signed artifacts on native Apple Silicon and Intel Macs; check the normal first-launch behavior. Review checksums and publish the verified new release. The workflow deliberately does not automatically replace an existing public preview.

### Current status

Signing configuration and the protected manual CI path are prepared. No paid Apple membership or signing/notarization credentials have been provided. The workflow has not been executed with Apple credentials and there are no verified signed/notarized installers yet. Existing v1.0.1 Mac downloads remain unsigned. Future Windows and Linux builds are unaffected.

Official references:

- [Apple support: open apps safely](https://support.apple.com/en-in/102445)
- [Apple Developer ID certificates](https://developer.apple.com/help/account/certificates/create-developer-id-certificates/)
- [Apple notarization](https://developer.apple.com/documentation/security/notarizing-macos-software-before-distribution)
- [Apple Developer enrollment](https://developer.apple.com/help/account/membership/program-enrollment)
- [electron-builder macOS notarization](https://www.electron.build/docs/features/code-signing/notarization/)
