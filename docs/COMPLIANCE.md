# BREWO DevKit: India-focused compliance and privacy review

Review date: 20 December 2026. Scope: v1.0.1, free unsigned development preview. This is an engineering checklist and preliminary information, not a legal opinion or certification.

| Requirement | Implementation / remaining action |
| --- | --- |
| Privacy Policy | Included inside app, accessible from footer and Privacy & legal settings; disclosures reflect local tool processing and email support. |
| Terms & Conditions | Included; permission for lawful installation and use, without granting an open-source licence or waiving mandatory consumer remedies. |
| Refund & Cancellation | Included. Current preview is free and collects no payments; future paid releases require a separate verified policy and purchase disclosures. |
| Cookie/data preference consent | No tracking cookies. Equal allow/decline buttons, off by default; only local choice is essential. Optional storage can be withdrawn/cleared. |
| Consent in tool forms | Every tool uses one unchecked local-processing consent box. Run disabled until checked; no automatic execution. Search merely filters local tool definitions; no support or payment submission form exists. |
| Data minimisation | No registration, personal profile, collected telemetry, or saved tool input/output history. Only opt-in local theme, favorites and recent tool IDs. Explicit local clipboard and file export. |
| Analytics/third-party embeds | No external scripts, images, fonts, analytics SDKs or web embeds in the desktop renderer. CSP disallows connections; Electron blocks HTTP(S)/WS(S). README's externally generated badges removed; public GitHub and email remain independent services outside the desktop app. |
| Business name/address | BREWO is the confirmed brand. Exact registered business name, registration status, and public business address not supplied. **Outstanding: verify and replace in `app/policies.mjs` before a production/paid launch.** |
| Grievance contact | Public support email confirmed: brewo.hello@gmail.com. Named officer and public phone remain unspecified. **Outstanding: appoint and confirm the appropriate contact, address and redressal process.** |
| Consumer claims | Reviewed displayed app copy: no fake reviews, ranking claims, fake urgency countdowns, purchase or hidden fees. Do not add deceptive claims. |
| Images/alt text | App uses project-created interface icons and no photographic assets; decorative SVGs are hidden from assistive technology and interactive buttons have accessible labels. README uses an original project icon and actual screenshots with descriptive alternative text and synthetic data. Preserve Electron/Chromium and dependency licences; verify ownership of the BREWO brand and assets separately. |
| Production security | Unsigned development release; no Apple notarisation. Native Windows/macOS installer launches still need verification. |
| Language/accessibility | English policy text is provided. Assess Indian-language notice requirements and accessibility before production. |

## India-law risk register

- **DPDP Act 2023 and DPDP Rules 2025:** Most substantive obligations under the notified staged commencement schedule are due 18 months after 13 November 2025. Review the latest operative date and implementation requirements before production, especially notice/language, consent, withdrawal, access/correction/erasure, grievance process, reasonable security safeguards, and breach response. The app itself is offline; support correspondence may involve personal data and must be handled separately. Do not represent this checklist as statutory compliance.
- **Consumer Protection Act 2019 / E-Commerce Rules 2020:** Their applicability depends on the legal entity, business model and transaction/distribution context. Before collecting payment, verify required seller identification, address/contact details, grievance officer, transparent total prices, payment, refund/cancellation promises, and response timelines. Respect mandatory consumer remedies.
- **CCPA dark patterns:** No falsified urgency, hidden charges, misleading rankings, fake reviews or manipulative optional consent. Preserve equal choices and transparent disclosure.
- **Copyright Act 1957:** Check applicable ownership and permissions before publishing branding, pictures or third-party code. App code is publicly visible but not licensed for unrestricted redistribution. Retain dependency license notices and review the actual packaged distribution.
- **Future monetization:** Before selling subscriptions or collecting payments/data, reassess privacy and consumer obligations, tax/registration/invoicing, payment processor responsibilities, security, cancellation and refund handling, and publish updated policy with clear pricing and consent. Do not add tracking by default.

## Official references

- [DPDP Act 2023](https://www.indiacode.nic.in/bitstream/123456789/22037/1/a2023-22.pdf)
- [DPDP commencement notification, 13 November 2025](https://www.meity.gov.in/static/uploads/2025/11/c56ceae6c383460ca69577428d36828b.pdf)
- [DPDP Rules 2025](https://www.meity.gov.in/static/uploads/2025/11/53450e6e5dc0bfa85ebd78686cadad39.pdf)
- [Consumer Protection (E-Commerce) Rules 2020](https://consumeraffairs.nic.in/sites/default/files/E%20commerce%20rules.pdf)
- [CCPA Guidelines for Prevention and Regulation of Dark Patterns 2023](https://consumeraffairs.nic.in/sites/default/files/The%20Guidelines%20for%20Prevention%20and%20Regulation%20of%20Dark%20Patterns%2C%202023.pdf)
- [Copyright Office handbook](https://www.copyright.gov.in/Documents/handbook.html)
