# KiddoLok — Delete Your Account and Data

**Effective date: 30 December 2026**

This page explains how a parent or guardian can delete a KiddoLok account and family data. KiddoLok is operated by SparkiTechSolutions and can be contacted at **support@kiddolok.com**.

## Delete the parent account in the app

If you can open the KiddoLok parent app:

1. Tap **Setting**.
2. Tap your parent profile at the top of Settings.
3. Tap **Delete account** and confirm.

When the request succeeds, the app signs you out. In-app deletion removes your parent account, authentication record, parent profile, family membership and your own parent notification tokens. If you are the only parent in the family, it also deletes the family and its paired child-device records, including child notification tokens, and revokes those devices' access tokens. If another parent account is already a member of the family, the shared family and its child devices remain available to the remaining parent; only your account, profile, membership and own notification tokens are removed.

## Delete a child device

In the parent app, open **Family**, select the child device and remove supervision/delete the child. This revokes the device credential and removes the child from the family in the app. In the child's Android settings, uninstall **KiddoLok Kids** to remove its local preferences and app data. Removing a child is not the same as deleting the parent account; the parent's account remains until you delete it or request deletion.

## Delete the parent account by email

If you cannot use the app, a parent or guardian can request full account deletion by email:

1. Send an email from the email address registered to the KiddoLok parent account to **support@kiddolok.com**.
2. Use the subject **“KiddoLok Account Deletion Request”**.
3. Include the registered email and the family name or a child label so we can identify the account.
4. We may ask you to verify control of the account. After verification, we will process the deletion request.

We aim to complete verified email requests within **30 days**. You do not need to pay anything to make a deletion request.

The email route follows the same family rules: we remove the requesting parent's account, and delete the family and its paired child-device records only if no other parent account remains in that family.

## What is deleted

After an in-app deletion succeeds, or after we complete a verified email request, we delete:

- the parent email, auth record/profile and sign-in metadata;
- parent profile information, family membership, audit records linked to that parent, and the parent's own FCM notification tokens.

If no other parent account remains in the family, we also delete:

- family and shared family profile information;
- paired child devices, device credentials and child FCM notification tokens;
- parental-control policies, schedules, commands, usage summaries and activity details;
- protection and SOS records and alerts;
- linked family preference and notification data held by the service.

If another parent account remains, the items in the second list are not deleted; they stay available to the remaining parent.

When the only parent account is deleted, the family's paired child devices lose access. The child app remains installed on the device until the parent removes it; any local data on the device can be removed by uninstalling the app or clearing its storage.

Some information may be retained for a limited period where required for security, fraud prevention, dispute resolution or applicable law, or may remain in encrypted backups until they expire. Those copies are not used for any other purpose.

## Deleting data without deleting the account

You can remove an individual child device from the Family section of the parent app. You can also change app permissions in Android settings or contact us to ask about access or correction. To delete the whole account, use the in-app or email route above.

## Contact

**SparkiTechSolutions**  
**support@kiddolok.com**

[Back to legal index](README.md)
