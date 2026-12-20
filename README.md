<div align="center">

<img src="build/icon.png" width="96" alt="BREWO DevKit icon" />

# BREWO DevKit

### Build better. Work faster.

**43 developer tools. One desktop application. Zero cloud dependencies for tool execution.**

**v1.0.2 development candidate · Windows / macOS / Linux · Electron 45.8.2 · 64 automated tests**

An offline-first development workspace built by **BREWO**, designed for everyday tasks that deserve a fast, focused, private interface.

[Downloads & releases](https://github.com/dishanthjain/BREWO-DevKit/releases) · [Quick start](#quick-start) · [All tools](#the-43-tools) · [Architecture](#architecture) · [Building](#build-installers)

</div>

![BREWO DevKit overview in dark mode](docs/images/overview.png)

---

## Why DevKit?

Developers routinely format JSON, inspect tokens, test regular expressions, convert timestamps, calculate hashes and generate identifiers. Switching to a separate online tool for each operation interrupts flow and may expose sensitive inputs.

BREWO DevKit brings these operations into one downloadable desktop application. Tools run locally, not on a server. There is no account, cloud API, subscription, database, analytics integration or network service required for the included utilities. DevKit uses Electron as its desktop shell and plain JavaScript, HTML and CSS for its interface.

### Highlights

- **43 real utilities** across seven collections, with sample inputs and validation.
- **Offline execution** using native JavaScript and Web Crypto.
- **Search and navigation** with a Ctrl/⌘ + K quick tool finder.
- **Favorites and recently used tools** available in-session; saved locally by tool ID only if you opt in.
- **Dark and light appearance**.
- **Copy and export** output via the native desktop clipboard and save dialog.
- **Structured input and output panels**, clear error messages and processing statistics.
- **Windows, macOS and Linux builds** with repeatable packaging and automated tests.
- **Sandboxed renderer** with context isolation and limited IPC.

## Screenshots

These are actual screenshots of DevKit's running desktop renderer, captured with example inputs in a temporary user profile. They are not design mockups.

### Local privacy preference

![First-launch dialog with equally available choices to decline or allow optional preference storage](docs/images/privacy-consent.png)

### Privacy and legal pages

![In-app Privacy Policy with disclosure of local processing and optional storage](docs/images/privacy-policy.png)

### Browse the full collection

![All tools library](docs/images/all-tools.png)

### JSON formatting

![JSON formatter with sample input and formatted result](docs/images/json-formatter.png)

### Quick tool search

![Search panel for quickly finding utilities](docs/images/quick-search.png)

### Regular expression testing

![Regex tester with matching examples](docs/images/regex-tester.png)

### Light appearance

![DevKit in light mode](docs/images/light-mode.png)

---

## Download and install

**Public preview: v1.0.1. macOS installation is currently blocked — do not download or install its Mac DMG/ZIP files.**

Use the [official v1.0.1 release](https://github.com/dishanthjain/BREWO-DevKit/releases/tag/v1.0.1) for the supported Windows and Linux development previews.

| Operating system | Architecture | Status and installation |
| --- | --- | --- |
| Windows | x64 | Setup EXE installed and passed packaged UI checks on a Windows Actions runner. Unsigned; SmartScreen may warn. |
| Debian / Ubuntu | amd64 | DEB installed and passed packaged UI checks on Ubuntu 22.04. Recommended for compatible Linux systems. |
| Linux | x86_64 | AppImage passed packaged UI checks on Ubuntu 22.04 with the required FUSE 2 runtime installed. Other distributions may differ. |
| macOS, Apple silicon | arm64 | **Unavailable for normal public installation.** v1.0.1 has an incomplete application resource seal. |
| macOS, Intel | x64 | **Unavailable for normal public installation.** v1.0.1 has no usable signature. |

The [exact installer verification workflow](https://github.com/dishanthjain/BREWO-DevKit/actions/workflows/verify-release-installers.yml) checks downloaded release bytes, installed startup, UI and key functions. Tests are performed on hosted runners, not every possible user device. No production security certification or SmartScreen/browser-quarantine simulation is represented.

Linux AppImage needs the FUSE 2 runtime. On Ubuntu 22.04 its package is `libfuse2`; on Ubuntu 24.04 it is `libfuse2t64`. Install the appropriate distribution-provided dependency if necessary, or choose the DEB. Follow your distribution's official package instructions.

> **Mac distribution notice:** The v1.0.2 development candidate corrects the bundle resource seal but is still not Developer ID signed or Apple-notarized. Do not distribute it as a working public installer. Developers may review and run the source locally using the Development setup below. The [macOS signing guide](docs/MACOS-SIGNING.md) describes the required permanent fix. Do not disable system security protections.

### Verify a checksum

Compare the SHA-256 digest of the downloaded installer with its independently published SHA-256 value. On macOS or Linux, run:

```sh
shasum -a 256 path/to/downloaded-file
```

On PowerShell:

```powershell
Get-FileHash -Algorithm SHA256 .\path\to\downloaded-file
```

The committed [original v1.0.0 checksums](docs/original-v1.0.0-sha256.txt) describe the specific cross-built artifacts delivered during initial development, not later CI rebuilds.

## Quick start

After opening the application:

1. Choose a collection using the left sidebar, or open **All tools**.
2. Select a utility such as JSON Formatter.
3. Paste or type input in the left panel, or use **Example**.
4. Select the required options and click **Run tool**.
5. Review the output and status. Use **Copy** to put it on the clipboard or **Save** to write it to a local file.
6. Star frequently used tools to make them available under Favorites.

| Shortcut | Action |
| --- | --- |
| Ctrl / ⌘ + K | Search all tools |
| Ctrl / ⌘ + Enter | Execute the current tool |
| Escape | Close quick search |
| Tab | Navigate focusable controls |

## The 43 tools

### Data & JSON (6)

| Tool | Purpose |
| --- | --- |
| **JSON Formatter** | Pretty-print and inspect JSON with configurable indentation. |
| **JSON Minifier** | Remove unnecessary JSON whitespace. |
| **JSON Validator** | Check JSON syntax and get meaningful parse errors. |
| **CSV to JSON** | Convert a CSV table with headers into JSON objects. |
| **JSON to CSV** | Turn an array of objects into a CSV table. |
| **JSON Keys** | List the field paths and data types in a JSON document. |

### Encoders (6)

| Tool | Purpose |
| --- | --- |
| **Base64 Encoder / Decoder** | Encode and decode Unicode text using Base64. |
| **URL Encoder / Decoder** | Convert text to and from URL component encoding. |
| **HTML Entity Encoder** | Escape reserved HTML characters or decode common entities. |
| **Text ↔ Hex** | Convert UTF-8 text to hexadecimal bytes and back. |
| **Text ↔ Binary** | Encode text as eight-bit binary UTF-8 bytes. |
| **JSON String Escaper** | Wrap or unwrap a JSON string safely. |

### Text & Strings (9)

| Tool | Purpose |
| --- | --- |
| **Regex Tester** | Match a JavaScript regular expression against sample text. |
| **Text Statistics** | Count words, lines, characters and UTF-8 bytes. |
| **Case Converter** | Switch between common code and text naming styles. |
| **Line Sorter** | Sort lines alphabetically, ascending or descending. |
| **Duplicate Line Remover** | Remove repeated lines while preserving first appearance. |
| **Whitespace Cleaner** | Clean spaces and line endings without changing words. |
| **Find and Replace** | Replace all exact occurrences of a string. |
| **Line Comparison** | Find changes between two text versions by line. |
| **Slug Generator** | Create URL-friendly, lowercase ASCII slugs. |

### Security & IDs (5)

| Tool | Purpose |
| --- | --- |
| **UUID Generator** | Generate random, version 4 UUIDs locally. |
| **SHA Hash Generator** | Compute SHA-256, SHA-384 or SHA-512 digests. |
| **Password Generator** | Generate random passwords using a secure random source. |
| **Random Token Generator** | Generate cryptographically random hexadecimal tokens. |
| **JWT Decoder** | Decode JWT headers and payloads without sending them anywhere. |

### Web & API (6)

| Tool | Purpose |
| --- | --- |
| **URL Parser** | Inspect a URL’s protocol, hostname, path and query parameters. |
| **Query String Builder** | Build a URL query from a JSON object. |
| **Query String Parser** | Decode query parameters into a JSON entry list. |
| **cURL Command Builder** | Create a POSIX shell cURL command from request details. |
| **HTTP Status Lookup** | Look up common HTTP status codes and their meanings. |
| **MIME Type Lookup** | Find a common content type from a file extension. |

### Design & CSS (5)

| Tool | Purpose |
| --- | --- |
| **Color Converter** | Convert HEX or RGB colors to HEX, RGB and HSL. |
| **WCAG Contrast Checker** | Calculate text/background contrast ratio and WCAG thresholds. |
| **CSS Gradient Generator** | Generate a two-color linear-gradient declaration. |
| **PX / REM Converter** | Convert pixels to rem or rem to pixels. |
| **CSS Box Shadow** | Build a CSS box-shadow rule from values. |

### Converters (6)

| Tool | Purpose |
| --- | --- |
| **Unix Timestamp Converter** | Convert Unix timestamps or dates into readable and ISO formats. |
| **Date Difference** | Measure the elapsed time between two dates. |
| **Number Base Converter** | Convert exact integers between binary, octal, decimal and hex. |
| **Byte Size Converter** | Convert decimal and binary data size units. |
| **IPv4 Converter** | Convert IPv4 dotted decimal into integer and binary form. |
| **Duration Converter** | Convert time units into seconds, minutes, hours and days. |

---

## Example workflows

### Format and validate an API payload

Paste this payload into JSON Formatter:

```json
{"name":"BREWO","tools":["JSON","UUID"],"offline":true}
```

With indentation set to 2, the output is:

```json
{
  "name": "BREWO",
  "tools": [
    "JSON",
    "UUID"
  ],
  "offline": true
}
```

JSON Validator reports syntax errors rather than trying to execute the input. Use JSON Minifier to remove unnecessary whitespace.

### Inspect a token

Use JWT Decoder to inspect the JSON header and payload of a three-part token locally. This is a decoding aid only: it does **not** verify signatures or authenticate the token, issuer, audience or claims. Never treat decoded content as trusted until verification is performed in the appropriate application.

### Generate identifiers and hashes

UUID Generator creates version 4 UUIDs using the built-in crypto API. Random Token Generator uses cryptographically random bytes. SHA Hash Generator produces SHA-256, SHA-384 and SHA-512 text digests. These hashes are useful for verification; raw fast hashes are not substitutes for a password hashing algorithm.

### Test a regular expression

Enter a JavaScript regular expression, flags and sample text. DevKit reports matched text, position and capture groups. Execution is isolated in a worker with a timeout, and match output is capped at 500.

### Compare accessible color combinations

Enter two opaque HEX or RGB colors into WCAG Contrast Checker. The result displays the contrast ratio and pass/fail status against common normal and large text AA and AAA thresholds. The tool does not evaluate an entire website's accessibility.

## Architecture

```mermaid
flowchart TD
    U[Developer] --> W[Electron desktop window]
    W --> R[Sandboxed renderer]
    R --> E[Utility engine]
    E --> N[Browser-native JavaScript and Web Crypto]
    E --> RX[Bounded regex worker]
    R --> P[Local preferences and tool IDs]
    R --> B[Context bridge]
    B --> M[Electron main process]
    M --> C[Native clipboard]
    M --> S[User-authorized save dialog]
```

The renderer intentionally has no Node integration. User input is passed into utility functions and results are shown as text, rather than interpolated as executable HTML. There is no backend API. The only application IPC channels exposed by the preload layer are copy and save; the main process validates their input and requires a local save dialog for files.

### Repository structure

```text
BREWO-DevKit/
├── app/
│   ├── index.html                 # Desktop UI shell
│   ├── style.css                  # Responsive dark and light design
│   ├── ui.mjs                     # Navigation, search and tool interaction
│   ├── tools.mjs                  # 43 utility definitions and processors
│   └── regex-worker.mjs           # Bounded regex execution
├── build/
│   ├── icon.png                   # Application branding
│   └── windows-installer.nsi      # Optional cross-build fallback
├── docs/
│   ├── images/                    # Real desktop screenshots
│   └── original-v1.0.0-sha256.txt  # Original binary fingerprints
├── scripts/
│   └── capture-screenshots.cjs    # Repeatable screenshot capture
├── tests/
│   ├── engine.test.mjs            # Unit and regression tests
│   └── electron-smoke.cjs         # Native renderer smoke test
├── .github/
│   └── workflows/
│       └── build-desktop.yml      # Multi-platform CI build and release
├── main.cjs                      # Native Electron window and IPC
├── preload.cjs                   # Narrow context bridge
├── package.json                  # Scripts and build configuration
├── package-lock.json             # Locked development dependencies
├── CHANGELOG.md
├── SECURITY.md
└── README.md
```

## Development setup

### Requirements

- Node.js **22.12 or newer** (Node 24 recommended).
- npm, included with Node.js.
- Git.
- Windows, macOS or Linux desktop environment to run the graphical application.
- Platform-specific packaging dependencies for producing native installers.

Clone and install:

```sh
git clone https://github.com/dishanthjain/BREWO-DevKit.git
cd BREWO-DevKit
npm ci
npm test
npm start
```

The first dependency installation may require an internet connection to download the Electron runtime and build tooling. Once installed, running the included tools does not require the internet.

### Available commands

| Command | Purpose |
| --- | --- |
| `npm ci` | Install locked development dependencies |
| `npm test` | Run the utility regression tests |
| `npm start` | Launch DevKit locally |
| `npm run dist:win` | Generate Windows installer |
| `npm run dist:mac` | Generate macOS DMG and ZIP |
| `npm run dist:linux` | Generate Linux AppImage and DEB |
| `npx electron tests/electron-smoke.cjs` | Run desktop UI smoke test |
| `npx electron scripts/capture-screenshots.cjs` | Recreate actual screenshots |

### Headless Linux

Where supported, the graphical smoke test or screenshot capture can run with a headless Ozone display:

```sh
npx electron --ozone-platform=headless --disable-gpu tests/electron-smoke.cjs
npx electron --ozone-platform=headless --ozone-override-screen-size=1440,900 --disable-gpu scripts/capture-screenshots.cjs
```

## Build installers

Build on the corresponding operating system for the most reliable native packaging experience. Running the commands below on an unrelated OS can require additional tools, and signing/notarization requires the necessary certificates.

```sh
# Windows
npm run dist:win

# macOS (Apple silicon)
npm run dist:mac -- --arm64

# macOS (Intel)
npm run dist:mac -- --x64

# Linux
npm run dist:linux -- --x64
```

Build output appears under `release/` and is intentionally not committed to ordinary Git history. Installers are large binary artifacts; they belong in GitHub Releases or CI artifacts, not source commits.

### Continuous integration and releases

The GitHub Actions workflow provides an OS matrix for Windows x64, macOS arm64, macOS x64 and Linux x64. Each build installs locked dependencies, runs unit tests, builds the target and uploads the installer artifacts. On a version tag or an explicit manually entered release tag, the final job collects the artifacts, calculates SHA-256 checksums and publishes a **draft** GitHub release for review. The owner can inspect the builds before publishing. A main-branch change to the package version or workflow also triggers the matrix. For the owner-approved v1.0.1 free preview only, a successful main-branch run publishes a prerelease automatically after assembling all installers and checksums. Subsequent versions continue to use draft releases for review.

- Manual build: Actions → Build desktop installers → Run workflow; leave the optional release tag blank.
- Draft release: run the same workflow with the optional `release_tag` set to a new version such as `v1.0.0`, or push a version tag for the intended commit. If a release already exists for the tag, choose another version or attach the rebuilt CI artifacts manually.
- Publish publicly only after determining repository visibility, native installation compatibility and signing requirements.

### Windows cross-build fallback

The initially delivered Windows x64 setup executable was compiled from the unpacked Windows Electron app with the included `build/windows-installer.nsi`, because the original Linux build environment did not have Wine. The normal native Windows workflow remains the recommended path. The fallback expects an unpacked Windows x64 application at `release-win/win-unpacked/` and a matching installer icon at `release-win/.icon-ico/icon.ico`. It installs per user and removes only installed files on uninstall.

## Test and validation results

Version 1.0.1 adds 3 privacy-focused automated tests for a total of 64 passing tests and extends the Linux desktop smoke test to confirm consent gating, policy navigation, optional-storage opt-in and withdrawal.

The initial v1.0.0 validation covered:

| Check | Outcome |
| --- | --- |
| Utility engine regression tests | 61 passed, 0 failed |
| Every tool's example input | 43 exercised |
| Native Linux Electron headless smoke test | Passed |
| Search, favorites, appearance and clipboard bridge | Exercised |
| Regex worker and known hash values | Exercised |
| Windows setup archive and extracted runtime | Integrity verified |
| Both macOS architecture ZIP files | ZIP integrity verified |
| Linux Debian package | Metadata inspected |
| Packaged runtime code vs source | Verified across five packaged app builds |
| Native Windows/macOS installer launch | Not tested |
| Commercial code signing or Apple notarization | Not performed |

The tests include malformed inputs, Unicode encoding round-trips, known digest vectors, duplicate keys, large integer conversion, contrast benchmarks, UUID format and error handling. Passing tests improve confidence but do not guarantee the absence of defects.

## Privacy and security

- Utility processing is local. The app has no server component and does not transmit tool inputs through an API.
- Electron's renderer session blocks HTTP, HTTPS, WS and WSS requests. New windows and external navigation are denied.
- Context isolation, renderer sandboxing and web security are enabled.
- No tracking cookies, analytics, in-app advertising, third-party embedded content or remote fonts are used. The renderer blocks external network connections.
- First-launch local preference consent is off by default. Optional theme, favorite tool IDs and recently used tool IDs are saved only after explicit opt-in. Declining deletes optional saved data; changing the choice or clearing local preferences is always available in the in-app Privacy preferences page. Only the essential consent choice is retained by default.
- Every tool requires an unchecked local-processing consent checkbox to be selected before execution, including sample input. Tool input and output are not intentionally persisted.
- The Privacy Policy, Terms & Conditions, Refund & Cancellation policy and Privacy preferences are available from the app footer. The current app is free and has no checkout or payment integration. The support email is `brewo.hello@gmail.com`.
- BREWO's verified legal business name/address, named grievance officer and phone number remain unconfirmed; these are explicitly flagged in the app instead of fabricated. See [compliance review](docs/COMPLIANCE.md) for remaining release risks. Policies are a preliminary implementation, not a certification of legal compliance.
- Clipboard copy and file save are explicit user actions. Clipboard managers and exported files are outside the application's control.
- Input and output sizes are limited, and regex evaluation is performed in a time-bound worker.
- The cURL builder only constructs a command; DevKit does not execute it.
- Base64 and URL encodings are reversible representations, not encryption.
- Decoding JWTs is not verification. Hashing text is not secure password storage.

See [SECURITY.md](SECURITY.md) for responsible vulnerability reporting.

## macOS Gatekeeper and Apple notarization

The public v1.0.1 macOS installers are unsigned development previews. The v1.0.2 draft candidate requests ad-hoc app signing and requires macOS runner checks of the DMG, ZIP, and application startup. It is not Apple-notarized; a real downloaded-app installation must still be tested before publication. If macOS reports that BREWO DevKit cannot be verified, consult [the macOS signing and testing guide](docs/MACOS-SIGNING.md). Do not disable system-wide security protections. A separate manual signing workflow is prepared for Apple Silicon and Intel, with required Developer ID signing, notarization, ticket validation and checksums. It needs an active paid Apple Developer membership, protected signing credentials, and native compatibility testing before signed files can be published. Existing downloads have not been replaced.

## Troubleshooting

| Issue | What to check |
| --- | --- |
| App fails to start | Use the package for your OS and CPU architecture, verify its checksum, and check signing status. |
| macOS warns about an unidentified developer | Use a trusted signed and notarized release; do not bypass Gatekeeper protections. |
| Windows warns about unknown publisher | Verify the source and checksum, and obtain a signed release before public use. |
| Linux AppImage does not launch | Check executable permission and the distribution's AppImage/FUSE requirements; alternatively use a compatible DEB build. |
| Build cannot download Electron | Confirm network access during dependency installation, then run npm ci again. |
| Tool output shows an error | Use Example to inspect the expected input format and correct the supplied value. |
| Regex reports timeout | Simplify the expression or shorten the test text. |

## Roadmap

These are proposed improvements, not features shipped in v1.0.0:

- Signed Windows and notarized macOS distribution.
- Native installer tests on all supported operating systems.
- More utility collections and power-user keyboard shortcuts.
- Optional saved presets, with explicit user control over what is retained.
- Accessibility and performance audits for future releases.

## Contributing

Changes should preserve offline execution, local input privacy and the narrow desktop bridge. Add tests for new processors, avoid unnecessary dependencies, and document expected input formats and tool limitations. Do not introduce telemetry or external API calls without an explicit product decision.

## Ownership and licensing

BREWO DevKit was prepared for BREWO. The source is publicly visible on GitHub and is marked `UNLICENSED`; public visibility does not imply an open-source license. The terms permit lawful installation and use. Electron and other dependencies retain their respective licenses. Do not redistribute the source without the owner's permission.

**BREWO** · [brewo.in](https://brewo.in) · [brewo.hello@gmail.com](mailto:brewo.hello@gmail.com)

