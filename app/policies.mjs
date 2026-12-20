/** Public business contact details supplied by the publisher. Do not invent a registered address or officer. */
export const publisher = Object.freeze({
  name: 'BREWO',
  address: null,
  grievanceOfficer: null,
  email: 'brewo.hello@gmail.com',
  phone: null
});
export const releaseVersion = '1.0.2';
export const policyDate = '20 December 2026';
export const preferenceKey = 'devkit-privacy-choice';
export const optionalKeys = Object.freeze(['devkit-theme','devkit-favorites','devkit-recent']);
export const preferenceAllowed = value => value === 'allow';
export const normalizeChoice = value => value === 'allow' || value === 'decline' ? value : null;
export const policyPages = Object.freeze({
  privacy: {
    title: 'Privacy Policy', intro: 'What BREWO DevKit processes, stores and shares — and the choices you control.',
    sections: [
      ['Who operates DevKit', 'BREWO provides this desktop toolkit. For privacy questions or to exercise applicable data rights, use the contact details below.'],
      ['Tool input and output', 'Text and values entered into tools are processed on your device when you approve local processing. The app does not intentionally save your tool input or output history. Avoid entering data you are not authorised to handle. The app does not transmit tool inputs to BREWO.'],
      ['Local preferences', 'If you allow optional preferences, DevKit stores your theme, favourite tool IDs and recently used tool IDs on this device. If you decline, these features still work during the session but are not saved across restarts. The essential privacy choice is retained locally so you are not repeatedly prompted. No tracking cookies are used.'],
      ['No analytics or advertising', 'DevKit includes no analytics, advertising trackers, remote fonts, third-party embedded web content, account sign-in, or server-side storage. Network requests made by the renderer are blocked. If you separately visit GitHub, BREWO’s website, or your email provider, those services have their own privacy practices.'],
      ['Your explicit actions', 'Copying a result sends it to your system clipboard; clipboard managers may retain it. Saving output writes to a location you choose. DevKit cannot remove files or clipboard history created outside the app.'],
      ['Contact and grievance requests', 'When you choose to email BREWO, we receive the information you send and use it to respond. Include only the information necessary for your request; do not send passwords, tokens or private datasets. You may request access, correction, deletion, withdrawal of consent, or grievance redressal as applicable. Email-provider retention and legally required records may apply.'],
      ['Retention, withdrawal and deletion', 'Use Privacy preferences to change your choice at any time or clear saved preferences. Declining deletes optional saved preferences immediately. Closing a tool discards its working input and output from the interface; exiting ends the session. Device or OS backups may retain their own copies.'],
      ['Security and children', 'Local processing, network restrictions and sandboxing reduce exposure, but no software can guarantee absolute security. DevKit is designed for developers, not specifically for children; children should use it with appropriate parent or guardian involvement.'],
      ['Changes', 'When a release changes how information is handled, review its updated policy and choices. No optional data collection will be enabled simply by updating the app.']
    ]
  },
  terms: {
    title: 'Terms & Conditions', intro: 'Conditions for installing and using this desktop development preview.',
    sections: [
      ['Permission to use', 'BREWO permits you to download, install and use this version of DevKit for lawful personal and professional development tasks. Public source visibility does not grant permission to redistribute, sell, relicense, or reproduce the source or brand assets beyond rights independently granted by law or the rights holder. Third-party software remains subject to its own licences.'],
      ['Responsible use', 'Process only data that you have permission to use. Do not use DevKit to infringe rights, violate privacy, obtain unauthorized access, or commit unlawful acts. You are responsible for your input, chosen exports, and how you use results.'],
      ['No paid features in this build', 'This version is free to use and does not contain a checkout, payment system, subscription, advertisements or paid in-app features. If a later product introduces charges, its price and relevant terms must be disclosed before purchase.'],
      ['Development preview', 'Features are provided for development assistance. Validate outputs independently before relying on them in production; tools may contain errors. This preview is not a substitute for security, legal or other professional advice. Development installers that lack vendor signing or notarization may not satisfy operating-system security checks.'],
      ['Consumer rights', 'Nothing in these terms limits mandatory consumer remedies, privacy rights or other rights that cannot legally be excluded. Indian law applies to the extent applicable, without removing any mandatory rights or lawful forum protections.'],
      ['Support and changes', 'Use the contact details below to report a problem or query. Updated terms will be included in subsequent software releases; material changes should be disclosed before any new purchase or optional data collection.']
    ]
  },
  refunds: {
    title: 'Refund & Cancellation Policy', intro: 'No checkout, payment collection, recurring billing or cancellation charge in this build.',
    sections: [
      ['Current desktop build', 'This distribution of DevKit contains no payment flow, subscriptions or paid upgrades. BREWO does not collect purchase payments through this installed app, so there is no in-app transaction to refund and no recurring charge to cancel.'],
      ['Stop using DevKit', 'You can uninstall the application at any time. Use Privacy preferences first if you wish to clear saved app preferences. Output files you created and data retained by your operating system must be removed separately if desired.'],
      ['Payments made elsewhere', 'If you paid through a separate seller or service, contact that seller with the transaction reference. Avoid sharing full payment card details or authentication codes. Use BREWO’s contact details for disputes related to BREWO.'],
      ['Future paid products', 'Before introducing any paid product, the seller must disclose total charges, payment terms, cancellation and refund conditions, eligibility, processing timelines, and grievance details. This policy does not remove any statutory refund or consumer remedy.']
    ]
  }
});
