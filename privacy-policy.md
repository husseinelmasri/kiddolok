# KiddoLok Privacy Policy

**Effective date: 30 December 2026**

KiddoLok is an Android parental-control service made up of the **KiddoLok** parent app and the **KiddoLok Kids** app (together, “KiddoLok”, “we”, “us”). This Privacy Policy explains how we handle personal information for parents, guardians and children using the service.

**Operator:** SparkiTechSolutions  
**Contact:** support@kiddolok.com

## 1. Information we process

### Parent and guardian information

- Your email address, Supabase user identifier, sign-in and session tokens, and related security metadata.
- Your display name and profile photo if you provide them. A parent profile photo is uploaded to Supabase with your parent profile and synced to parent devices where you sign in; it is not visible to other families.
- A Firebase Cloud Messaging registration token for your parent device so it can receive alerts, time-extension requests and protection notifications.
- The family name, your preferences inside the app, and messages you send to support.
- Premium purchase and entitlement status once Google Play billing is enabled, as described in section 9. Payment card details are handled by Google Play, not by us.

### Paired child-device information

- The child name or label, chosen avatar or photo, and age band. A chosen child photo is uploaded to Supabase with the device profile and synced to the paired child device and your signed-in parent devices.
- An installation identifier and a device credential, which is stored as a one-way hash on our server.
- Device platform, app version, SDK version, pairing time and last-seen time.
- Protection status and permission state, such as accessibility, usage access, battery optimisation, notification status, device-admin state and uninstall-protection state.
- Parental-control rules, schedules, policy versions, command delivery receipts, time-extension requests, alerts and activity details.
- Installed app names/packages and daily foreground usage totals. Per-app usage is processed where the feature is enabled in your version of the app.
- A Firebase Cloud Messaging registration token so the device can receive app notifications and Emergency SOS alerts.
- Crash and stability diagnostics from both apps: if an app crashes or stops responding, Firebase Crashlytics collects the crash or ANR stack trace, app and operating-system version, device model, app state at the time and an app-installation identifier used to deduplicate reports. We do not intentionally attach child names, messages, phone numbers or policy details to crash reports.

KiddoLok does not read the content of your messages, keystrokes, contacts, photos, web-browsing history or screen contents during ordinary supervision.

### Camera during pairing

The Kids app asks for camera access only when the child chooses **Scan QR Code** while pairing. Camera frames are processed on the device to read the pairing code shown by the parent app. We do not save or upload those camera images, and the camera is not used during ordinary supervision.

### Emergency SOS information

Location is used **only for Emergency SOS**.

- The Kids app does **not** ask for location permission during ordinary parental-control setup. It asks when the child deliberately presses and holds the Emergency SOS button.
- If the child grants location permission and a location fix is available, we collect the device's current precise latitude and longitude and battery level at the moment SOS is activated.
- The latitude, longitude and battery level are updated about every 15 seconds while the SOS alert remains active. Location updates stop when the alert is resolved or when the child marks themselves safe.
- If the child does not grant location permission, or no location is available, the SOS alert is still sent **without any location**. The child is told that no location was sent; the parent receives an alert saying that live location is unavailable.
- SOS data is linked to the family and the alert record and is shared with the family's linked parent app. It is not used for advertising, profiling or routine location tracking.

We do not collect location for any purpose outside an active, child-triggered Emergency SOS.

## 2. Why we use information

We use the information to:

- create and secure parent accounts;
- pair a child's device and keep the device connection working;
- publish, synchronise and display the parental-control rules and schedules you set;
- display screen-time, app and protection status;
- show alerts, time-extension requests and protection notifications;
- send Emergency SOS alerts and, only when available and permitted, live location to the linked parent;
- process Premium subscriptions and entitlements when billing is enabled;
- prevent abuse, investigate crashes or security issues and provide support;
- comply with applicable legal obligations.

The legal bases depend on your location. They may include performing our contract with you, your consent (for example location and notification permissions), our legitimate interests in operating and securing KiddoLok, and legal obligations. You can withdraw an Android permission at any time in the device settings; the related feature may then stop working.

## 3. Sharing and processors

We do not sell personal information and do not use it for third-party advertising.

We share information only with:

- **the family's linked parent device**, through the KiddoLok parent app;
- **Supabase**, used for authentication, database storage and serverless functions;
- **Google Firebase Cloud Messaging, Firebase Crashlytics and Google Play services**, used for push delivery, crash and stability diagnostics, Google sign-in (where enabled) and location services on the child device;
- **Google Play**, for distribution and, when enabled, purchases and subscription management;
- professional advisers, authorities or other parties where required by law or reasonably necessary to protect safety, rights or security.

These providers process information on our behalf or as independent controllers under their own terms. Our current Supabase project is hosted in the European Union. Information may be processed in other countries with appropriate safeguards where required.

## 4. Retention

We keep family, device, usage, rule, alert and SOS records while the family uses KiddoLok. When a parent removes a child device, its token is revoked. You can delete your account in the parent app under **Setting → your parent profile → Delete account**, or by following the [Account & Data Deletion](account-data-deletion.md) page. In-app deletion is processed when the request succeeds. If another parent account is already a member, the shared family remains available to the remaining parent and only your account, profile, membership and own notification tokens are removed; when you are the sole parent, the family and its child-device records are also deleted. Backups and security logs may take a limited additional period to expire, after which they are deleted or anonymised. We retain information longer only where law requires it or where needed to resolve a security dispute. Premium purchase and entitlement records may be kept longer where needed for accounting, tax, fraud prevention or legal obligations.

## 5. Security

Data is sent over HTTPS. Device credentials are stored as one-way hashes on the server. Access to family data is restricted through authentication and row-level security. No system is perfectly secure, so please use a strong email account and keep pairing codes and sign-in codes private.

## 6. Children's privacy

KiddoLok Kids is installed and configured by a parent or guardian. Children do not create KiddoLok accounts or provide an email address. Before pairing, the child is shown a plain-language notice about what the parent can see. We do not serve advertising to children and do not knowingly allow children to sign in to the parent app.

The parent or guardian is responsible for giving any notice and obtaining any consent required by the law that applies to the child. A child can also ask a trusted adult to contact us. Our [Children's Privacy Policy](childrens-privacy-policy.md) explains the Kids app in simpler language.

## 7. Your choices and rights

Depending on your location, you may have the right to request access, correction, deletion, restriction, portability or objection to processing, and to withdraw consent. You can:

- change app permissions in Android Settings;
- remove a child device in the parent app's Family section;
- delete your account in the parent app under **Setting → your parent profile → Delete account**;
- request deletion using the [Account & Data Deletion](account-data-deletion.md) instructions;
- contact us at **support@kiddolok.com**.

We may need to verify that you control the family account before acting on a request. You may also complain to your local data-protection authority.

## 8. Changes and contact

We may update this policy and will post a new effective date here. If a change is material, we will provide an appropriate notice in the app. Questions or requests can be sent to **support@kiddolok.com**.

## 9. Premium subscriptions and payments

The current preview build displays pricing but does not process a real payment or create a paid entitlement. When Google Play billing is enabled, Google Play will process your Premium purchase. We do not receive or store your full payment-card or bank details.

For Premium, we receive and process purchase and entitlement information from Google Play, such as the product or plan and billing period, purchase token or order identifier, renewal, cancellation and refund status, purchase time, and country or currency where needed. This information is linked to your parent account and entitlement record. We use it to activate and restore Premium, manage entitlements, prevent fraud, respond to support and refund requests, and meet accounting, tax and legal obligations. The legal bases are performing our agreement with you and complying with legal obligations. Google Play's own privacy notice applies to its payment processing.

We retain purchase and entitlement records for as long as needed to provide Premium and meet legal and accounting requirements. Deleting the app or your KiddoLok account does not cancel a Google Play subscription. If we add another payment processor, we will update this Policy and the in-app disclosures before collecting payment data.

[Back to legal index](README.md)
