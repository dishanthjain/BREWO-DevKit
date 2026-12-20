# Security policy

## Supported version

Version 1.0.0 is the initial development build. It is not a certified or independently audited security product.

## Reporting a vulnerability

Please contact BREWO privately at brewo.hello@gmail.com with a description, affected tool/version, reproduction steps, expected behavior and observed behavior. Do not include real production secrets or personal information. Avoid publishing exploit details before the owner has an opportunity to investigate.

## Local execution model

The renderer is sandboxed and context-isolated. Network requests from the Electron session, external navigation, and new windows are blocked. The only exposed native bridge functions are clipboard copy and local file saving. Tool data is processed locally and the app intentionally persists only preferences and tool IDs. The system clipboard and exported files are managed by the operating system; do not assume they are encrypted or automatically erased.

JWT decode is not signature verification; hashes are not encryption; use the output responsibly. The regex worker and input/output limits reduce some denial-of-service risks, but no tool is guaranteed free of bugs.

## Distribution

The original artifacts were unsigned development builds. Signed Windows installers and Apple-notarized applications are recommended before public release. Verify SHA-256 checksums separately and never disable OS security mechanisms to install an untrusted application.
