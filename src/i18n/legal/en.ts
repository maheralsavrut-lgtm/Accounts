import type { LegalDocumentContent } from '../types';

export const privacyPolicyEn: LegalDocumentContent = {
  title: 'Privacy Policy',
  subtitle: 'BLACK BOX Accounts — Official Identity & Account Platform (https://accounts.bbtech.cloud)',
  effectiveDateLabel: 'Effective Date',
  effectiveDateValue: 'Pending Official Public Launch Confirmation',
  lastUpdatedLabel: 'Last Updated',
  lastUpdatedValue: 'December 2, 2026',
  legalReviewNoticeTitle: 'Legal Review & Establishment Notice',
  legalReviewNoticeBody:
    'Our corporate establishment and international business structure are currently in process (ESTABLISHMENT IN PROCESS). This document accurately describes the technical behavior of BLACK BOX Accounts Phase 1 and is provided for transparency; it does not constitute verified legal advice and requires final review by qualified legal counsel (including under Egyptian Personal Data Protection Law No. 151 of 2020 and other applicable laws) prior to formal commercial publication.',
  sections: [
    {
      heading: '1. Introduction and Scope',
      paragraphs: [
        'This Privacy Policy explains how BLACK BOX Technology ("BLACK BOX", "we", "our") collects, processes, stores, and protects personal data when you access or use BLACK BOX Accounts at https://accounts.bbtech.cloud.',
        'It applies strictly to Phase 1 of BLACK BOX Accounts, which provides core user registration, authentication, account identity management, and minimal public profile URLs.',
      ],
    },
    {
      heading: '2. Information We Collect',
      paragraphs: [
        'We follow a privacy-by-design and data-minimization principle. We collect only the information strictly necessary to create, authenticate, secure, and operate your BLACK BOX Account:',
      ],
      bullets: [
        'Account credentials and authentication identifiers managed by Firebase Authentication (Firebase UID, email address, verification status, and linked sign-in provider identifiers).',
        'Profile information you provide (display name, preferred interface language, and chosen or system-generated public username).',
        'Technical preference storage in your browser (selected language code and dark/light theme choice).',
      ],
    },
    {
      heading: '3. Required and Optional Information',
      paragraphs: [
        'Required information for creating an account includes your display name, a valid email address (or authenticated social provider profile), and—for email/password accounts—a password.',
        'Customizing your public username is optional. If you skip choosing a custom username during registration, the system assigns an automatically generated unique identifier (for example, bb-7x9k2m8q) as your initial public handle.',
      ],
    },
    {
      heading: '4. Account Registration Data',
      paragraphs: [
        'When you register via email and password, your password is handled directly by Firebase Authentication and is never stored in Cloud Firestore or in plain text.',
        'Upon account creation, the system generates a permanent Firebase UID and a collision-resistant generated account identifier, along with creation and update timestamps.',
      ],
    },
    {
      heading: '5. Authentication Through Firebase',
      paragraphs: [
        'BLACK BOX Accounts relies on Google Firebase Authentication to verify identities, manage active sessions, dispatch email verification messages, and process password reset requests.',
      ],
    },
    {
      heading: '6. Google, Facebook, and GitHub Authentication Data',
      paragraphs: [
        'If you choose to sign in with Google, Facebook, or GitHub, Firebase Authentication receives basic identity assertions authorized by you through that provider (such as your provider user ID, display name, and email address when shared).',
        'BLACK BOX does not automatically merge accounts across different providers solely because email addresses match. Optional local username suggestions derived from your email address or display name are never made public unless you explicitly select them.',
      ],
    },
    {
      heading: '7. User Profile Information',
      paragraphs: [
        'Your private profile record is stored in Cloud Firestore under your permanent Firebase UID and includes your display name, email address, email verification flag, generated account ID, active public username, preferred language, linked provider IDs, and timestamps.',
      ],
    },
    {
      heading: '8. Public Usernames and Profile URLs',
      paragraphs: [
        'Each account resolves to a minimal public profile page at https://accounts.bbtech.cloud/{username}.',
        'To protect your privacy, public profile records contain strictly your public username and display name. Your email address, internal Firebase UID, authentication providers, and private settings are never exposed on public profile pages or in public profile lookup documents.',
      ],
    },
    {
      heading: '9. Username Changes and Reservation',
      paragraphs: [
        'You may change your public username from Account Settings. When you update your username, your new public profile URL becomes active immediately, and your previous public profile page ceases to resolve.',
        'To prevent impersonation and immediate hijacking of previously used handles, your previous username remains reserved exclusively under your account ownership ledger unless your account is deleted.',
      ],
    },
    {
      heading: '10. Data Usage and Processing Purposes',
      paragraphs: [
        'Your data is processed solely to: authenticate your sessions, verify email ownership, prevent duplicate or unauthorized username claims, render your minimal public profile, localize the interface, respond to support or privacy inquiries, and protect platform security.',
        'We do not display advertisements, run third-party marketing trackers, or sell user data.',
      ],
    },
    {
      heading: '11. Data Storage and Protection',
      paragraphs: [
        'Account data is protected using TLS encryption in transit, Firebase Authentication token verification, strict Firestore Security Rules enforcing owner-only access to private records, and atomic database transactions for username operations.',
      ],
    },
    {
      heading: '12. Firebase and Google Infrastructure',
      paragraphs: [
        'BLACK BOX Accounts operates on Google Cloud and Firebase infrastructure (including Firebase Authentication and Cloud Firestore). Accordingly, authentication and database records are processed and stored on Google-managed cloud servers subject to Google Cloud and Firebase security and data processing terms.',
      ],
    },
    {
      heading: '13. Third-Party Service Providers',
      paragraphs: [
        'In addition to Google Firebase infrastructure, if you voluntarily initiate social sign-in via Google, Facebook (Meta), or GitHub, those providers process your authentication request under their own privacy policies and terms.',
      ],
    },
    {
      heading: '14. Data Sharing',
      paragraphs: [
        'We do not sell or rent your personal information. Data is shared only with infrastructure and authentication providers required to operate the service (Google Firebase and any OAuth provider you choose to use), or where required by applicable law or valid legal process.',
      ],
    },
    {
      heading: '15. Data Retention',
      paragraphs: [
        'Your private account profile and username records are retained for as long as your account remains active. Specific statutory retention periods or archival obligations applicable under Egyptian law or other jurisdictions have not been independently certified and are subject to formal legal review prior to commercial launch.',
      ],
    },
    {
      heading: '16. Account Deletion',
      paragraphs: [
        'You may request permanent deletion of your account at any time through Account Settings -> Security. To protect against unauthorized deletion, you must explicitly confirm the action and re-authenticate with your password or active social provider.',
      ],
    },
    {
      heading: '17. Data Deletion Procedures',
      paragraphs: [
        'When you complete account deletion, the system executes an atomic deletion of your private user profile document, your public profile document, and your owned username and availability lock records in Cloud Firestore, followed by deletion of your Firebase Authentication user record.',
        'Note that infrastructure-level operational backups or provider logs managed directly by Google Firebase or external OAuth providers are governed by those providers’ standard infrastructure lifecycle policies.',
      ],
    },
    {
      heading: '18. User Privacy Rights',
      paragraphs: [
        'Subject to applicable law—including Egyptian Personal Data Protection Law No. 151 of 2020 and comparable international data protection frameworks where applicable—you may have the right to access your personal information, correct inaccurate profile data, withdraw consent where processing relies on consent, and request erasure of your account.',
      ],
    },
    {
      heading: '19. Privacy Requests',
      paragraphs: [
        'You can directly view, update, and delete your account data within Account Settings, or submit privacy inquiries to info@bbtech.cloud.',
      ],
    },
    {
      heading: '20. Cookies and Essential Technical Storage',
      paragraphs: [
        'BLACK BOX Accounts does not use advertising or behavioral tracking cookies. We use essential browser storage (such as localStorage and IndexedDB/session persistence used by Firebase Authentication) solely to preserve your selected interface language, dark/light theme preference, and active sign-in session.',
      ],
    },
    {
      heading: '21. Security Practices and Limitations',
      paragraphs: [
        'While we apply security-by-default engineering controls—including strict security rules, input validation, HTTP security headers, and re-authentication for sensitive actions—no internet-connected system can guarantee absolute security. You remain responsible for safeguarding your passwords and connected OAuth accounts.',
      ],
    },
    {
      heading: '22. Policy Updates',
      paragraphs: [
        'We may update this Privacy Policy as BLACK BOX Accounts evolves or as legal and corporate establishment steps are completed. Material updates will be reflected by updating the Last Updated date on this page.',
      ],
    },
    {
      heading: '23. Contact Information',
      paragraphs: [
        'For privacy questions, data requests, or security concerns, contact: info@bbtech.cloud (BLACK BOX Technology — ESTABLISHMENT IN PROCESS).',
      ],
    },
    {
      heading: '24. Effective Date and Last Updated Date',
      paragraphs: [
        'Last Updated: December 2, 2026. Formal effective date for commercial operation will be confirmed upon completion of corporate establishment and legal counsel review.',
      ],
    },
  ],
};

export const termsOfUseEn: LegalDocumentContent = {
  title: 'Terms of Use',
  subtitle: 'BLACK BOX Accounts — Official Identity & Account Platform (https://accounts.bbtech.cloud)',
  effectiveDateLabel: 'Effective Date',
  effectiveDateValue: 'Pending Official Public Launch Confirmation',
  lastUpdatedLabel: 'Last Updated',
  lastUpdatedValue: 'December 2, 2026',
  legalReviewNoticeTitle: 'Legal Review & Establishment Notice',
  legalReviewNoticeBody:
    'BLACK BOX Technology is currently in its establishment process (ESTABLISHMENT IN PROCESS). These Terms of Use reflect Phase 1 of BLACK BOX Accounts only, exclude unimplemented ecosystem or financial features, and require review by qualified legal counsel before formal public operation.',
  sections: [
    {
      heading: '1. Introduction and Scope',
      paragraphs: [
        'These Terms of Use govern your access to and use of BLACK BOX Accounts at https://accounts.bbtech.cloud, operated under the BLACK BOX Technology brand ("BLACK BOX", "we", "our"). By creating or using an account, you agree to be bound by these Terms.',
      ],
    },
    {
      heading: '2. Purpose of BLACK BOX Accounts',
      paragraphs: [
        'BLACK BOX Accounts provides unified user authentication, unique account identification, public username management, and minimal public profile URLs.',
      ],
    },
    {
      heading: '3. Eligibility',
      paragraphs: [
        'You must have the legal capacity under applicable law to enter into these Terms. If you are below the applicable minimum digital consent age in your jurisdiction, you may use the service only with verifiable parental or guardian consent where permitted by law.',
      ],
    },
    {
      heading: '4. Account Registration',
      paragraphs: [
        'You may register using an email address and password or supported third-party authentication providers (Google, Facebook, or GitHub). Email/password accounts require email verification before accessing protected account controls.',
      ],
    },
    {
      heading: '5. Accuracy of User Information',
      paragraphs: [
        'You agree to provide accurate registration details and to keep your display name and contact email accurate and current.',
      ],
    },
    {
      heading: '6. Account Identifiers and Usernames',
      paragraphs: [
        'Every account receives a permanent internal Firebase UID and an automatically generated unique account identifier (such as bb-7x9k2m8q). You may optionally choose a custom public username compliant with our formatting and reserved-name policies.',
      ],
    },
    {
      heading: '7. Username Availability and Changes',
      paragraphs: [
        'Usernames are assigned on a first-come, valid-claim basis, subject to availability and reserved-name exclusions. You may change your username in Account Settings; your previous username remains reserved under your account to prevent impersonation.',
        'BLACK BOX reserves the right to reclaim or restrict usernames that violate intellectual property, impersonate official BLACK BOX entities, or violate these Terms.',
      ],
    },
    {
      heading: '8. Public Profile URLs',
      paragraphs: [
        'Your active username creates a minimal public profile page at https://accounts.bbtech.cloud/{username} displaying your display name and username. Do not use a display name or username that is unlawful, defamatory, or misleading.',
      ],
    },
    {
      heading: '9. Account Credentials and Responsibilities',
      paragraphs: [
        'You are responsible for maintaining the confidentiality of your password and any connected Google, Facebook, or GitHub credentials, and for all activity occurring under your account.',
      ],
    },
    {
      heading: '10. Account Security',
      paragraphs: [
        'Use a strong, unique password and keep your email account secure. You must promptly notify us at info@bbtech.cloud if you suspect unauthorized access.',
      ],
    },
    {
      heading: '11. Unauthorized Access',
      paragraphs: [
        'You must never attempt to access another user’s account, enumerate private user records, or circumvent authentication or email verification gates.',
      ],
    },
    {
      heading: '12. Acceptable Use',
      paragraphs: [
        'You agree to use BLACK BOX Accounts solely for lawful personal or authorized identity management in accordance with these Terms and applicable laws.',
      ],
    },
    {
      heading: '13. Prohibited Activities',
      paragraphs: [
        'You may not:',
      ],
      bullets: [
        'Automate bulk account creation or username squatting.',
        'Scrape, harvest, or probe user records or endpoints.',
        'Use the platform to distribute spam, malware, or phishing links.',
        'Interfere with the availability or integrity of the service.',
      ],
    },
    {
      heading: '14. Fraud, Impersonation, and Abuse',
      paragraphs: [
        'Impersonating BLACK BOX Technology, Maher Amin, official support staff, or any other person or organization—including via misleading usernames or display names—is strictly prohibited.',
      ],
    },
    {
      heading: '15. Attempts to Bypass Security',
      paragraphs: [
        'Any attempt to bypass Firestore Security Rules, inject malicious payloads, exploit authentication flows, or probe infrastructure beyond authorized use may result in immediate account termination and reporting where required by law.',
      ],
    },
    {
      heading: '16. Service Availability',
      paragraphs: [
        'We strive for high reliability, but BLACK BOX Accounts is provided on an "as available" basis. Availability depends in part on underlying cloud infrastructure and external authentication providers.',
      ],
    },
    {
      heading: '17. Maintenance and Updates',
      paragraphs: [
        'We may perform scheduled or emergency maintenance, security patches, and feature refinements that temporarily affect availability or modify interfaces.',
      ],
    },
    {
      heading: '18. Account Suspension and Termination',
      paragraphs: [
        'We may suspend or terminate access to an account if we reasonably determine a violation of these Terms, security abuse, fraud, or impersonation has occurred.',
      ],
    },
    {
      heading: '19. User-Requested Account Deletion',
      paragraphs: [
        'You may permanently delete your account at any time through Security Settings after completing confirmation and re-authentication.',
      ],
    },
    {
      heading: '20. Intellectual Property',
      paragraphs: [
        'All software code, interfaces, design systems, and documentation powering BLACK BOX Accounts remain the intellectual property of BLACK BOX Technology / Maher Amin unless expressly licensed otherwise.',
      ],
    },
    {
      heading: '21. BLACK BOX Technology Brand and Logo Ownership',
      paragraphs: [
        'The BLACK BOX Technology name, official emblem, BLACK BOX Accounts visual mark, and accounts.bbtech.cloud domain identity are protected brand assets. You may not reproduce, alter, or use them to imply endorsement without written authorization.',
      ],
    },
    {
      heading: '22. Third-Party Services',
      paragraphs: [
        'Authentication via Google, Facebook, or GitHub and cloud services provided by Google Firebase are governed by their respective terms and policies. We are not responsible for outages or policy changes by external OAuth providers.',
      ],
    },
    {
      heading: '23. Service Limitations',
      paragraphs: [
        'Phase 1 of BLACK BOX Accounts is strictly an identity and authentication foundation. It does not currently provide financial wallets, payment processing, digital marketplaces, or social networking services.',
      ],
    },
    {
      heading: '24. Limitation of Liability',
      paragraphs: [
        'To the maximum extent permitted by applicable law (including Egyptian civil and consumer protection law where applicable), BLACK BOX Technology shall not be liable for indirect, incidental, or consequential damages arising from service interruptions, third-party provider outages, or unauthorized credential sharing by users, except where liability cannot be excluded by mandatory law.',
      ],
    },
    {
      heading: '25. Changes to These Terms',
      paragraphs: [
        'We may revise these Terms of Use from time to time. Updated versions will be posted at https://accounts.bbtech.cloud/terms-of-use with an updated revision date.',
      ],
    },
    {
      heading: '26. Contact Information',
      paragraphs: [
        'Questions regarding these Terms may be sent to: info@bbtech.cloud (BLACK BOX Technology — ESTABLISHMENT IN PROCESS).',
      ],
    },
  ],
};
