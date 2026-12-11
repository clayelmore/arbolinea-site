---
type: task
id: CS-47
title: Email triggers and notifications
kind: Job aid (Cornerstone)
system: Cornerstone OnDemand
version: 0.1 boilerplate
review-by: 2027-06-10
source: Cornerstone public help, checked 2026-12-10
---

# Email triggers and notifications

This job aid guides the LMS administrator through finding the email trigger for an action in Cornerstone, creating or editing the email under it, and overriding the system email for one learning object.

Boilerplate: adapt the placeholders in angle brackets for the organization. Cornerstone screens and menu paths change between releases; confirm each path in the current release before relying on it. This file was written from Cornerstone's public help documentation, listed under Sources, not from any organization's own guide.

## Purpose

Cornerstone sends email when something happens in the system, such as a registration, an assignment, or an approaching due date. Each of these actions is an email trigger. Under each trigger, an administrator creates one or more emails, each with its own recipients, availability, type, and text. Email tags in the subject and message are replaced with real values, such as the learner's name or the training title, when the email is sent. Emails set up in Email Management are the system emails. A learning object (LO) can instead use its own custom emails, which replace the system emails for that LO, or no emails at all. A clear set of system emails, with few LO-level overrides, keeps learners informed without duplicate or conflicting messages.

## Who uses this

| Role | Responsibility |
|---|---|
| LMS administrator (learning management system administrator) | Owns the system emails, creates and edits emails under each trigger, and tests them. |
| Catalog owner | Decides whether a learning object uses system emails, custom emails, or no emails, and maintains its custom emails. |
| Delivery coordinator | Requests session reminders and checks calendar invitations for instructor-led sessions. |
| Learner support desk | Uses the email log to confirm whether a learner was sent an email. |

## Before you start

- To create, edit, and delete system emails, the LMS administrator holds Global Email Administration - Manage, in the Core Administration category. It may be constrained by organizational unit (OU), User's OU, User Self and Subordinates, and User. Global Email Administration - View, in the same category, grants view-only access to emails and email logs.
- To change the From address, the administrator also holds Email - Edit From Address, in the Core Administration category, and the Allow user to change email address option is selected in Email Preferences.
- To manage emails on a single learning object, the catalog owner holds Emails by Learning Object - Manage, in the Learning - Administration category, together with Course Catalog - Update and Course Catalog - View. Emails by Learning Object - View grants view-only access.
- The organization's email server accepts email encrypted with Transport Layer Security (TLS). Without it, users may not receive Cornerstone email.
- Default From and Reply-To addresses are set up and active in Corporate Preferences, so that they can be selected on each email. Record them in <from address> and <reply-to address>.
- For a portal with more than one language, the organization has decided which languages each email is written in and whether emails fall back to the default language.
- The organization has an email standard covering tone, signature, and which triggers are active. Record it in <email standard>.

## Steps

### Find the trigger for an action

1. **Open Email Management.** The LMS administrator goes to Admin > Tools > Core Functions > Email Management.
2. **Search for the trigger.** The administrator enters text in Enter Search Text and chooses, in Select Text Field to Search, whether to search trigger names (Email Action, the default), subject lines, or message bodies. Select Email Action Type narrows the list to one area, such as Training or Instructor Led Training. Select Email Category narrows it to Confirmation, Notification, Reminder, or Promotional.
3. **Pick the trigger that matches the action.** The administrator uses the trigger list in the Email Triggers help page to confirm what fires each trigger. Common learning triggers are in the table below.
4. **Review the emails already under it.** The administrator selects Include Inactive Emails and clicks the Expand icon beside the trigger to see its existing emails. A trigger may hold more than one email, for example one per audience or per OU.

| Action | Trigger | What the help pages state |
|---|---|---|
| A learner registers for an instructor-led session | ILT Session Register | Can go to the student, approvers, assignors, instructors, and others. It does not fire after the session start date. It can carry a calendar invitation. |
| A session is about to start | Session Start Date | Set as a Reminder type, a set time before the start date, sent to Registered Students. |
| Training is assigned | Assign Training | Fires when a user is assigned an online class, quick course, event, curriculum, posting, test, video, or material. It also fires during approval workflows, once for each approval. It does not fire when a manager or administrator adds external training to a transcript. |
| A learner registers for online training | Register | Fires when the user becomes registered for an online course, quick course, library, posting, video, curriculum, or external content. |
| A due date approaches or passes | Training is Due | Set as a Reminder type, before or after the due date. It does not fire for training already Completed. |

### Create an email under a trigger

5. **Start a new email.** In the Options column of the trigger, the administrator clicks the Add Email icon. The Create New Email page opens. To start from an existing email instead, the administrator clicks Copy on that email.
6. **Set the language options.** In a portal with more than one language, the administrator chooses the default language of the email with Change Default Language, which can be changed only when creating or copying an email. The administrator selects Send emails using default language when preferred language is not available, so that users whose language is not translated still receive the email in the default language. When this option is cleared, those users receive nothing.
7. **Complete Title and Address.** The administrator completes the fields in the table below.
8. **Set the recipients.** In Send To, the administrator selects a specific user or a role, such as Student, User's manager, or Assignor of the training, and clicks Add. At least one Send To recipient is required. The roles offered depend on the trigger.
9. **Add copy recipients, if needed.** In Cc, the administrator selects a user or a role and clicks Add. Cc recipients are not in the email log and do not follow availability rules. A recipient who must be limited by availability belongs in Send To.
10. **Set availability.** The administrator restricts the email to one or more OUs, so that only recipients within them receive it. With no availability set, the email goes to every recipient the trigger reaches across the portal. The organization records its availability rule in <email standard>.
11. **Add conditions, if the trigger allows them.** For triggers that support conditions, the administrator enters a condition so that the email fires only when it is true, for example only when the learner's transcript status is a given value. The Conditions section appears only for triggers that can use it.
12. **Write the subject and message.** The administrator clicks Display a list of tags to see the tags for this trigger and enters the subject and message, typing each tag exactly as listed. Tags are case sensitive. In a multi-language portal, the administrator translates the title and subject with the Translate icon and the message with the Language drop-down.
13. **Save.** The administrator clicks Save. If Active is selected, the email is live from that moment.

| Field | What to enter | Required |
|---|---|---|
| Email Title | An administrative name for the email, translated in a multi-language portal. | Confirm in the current release |
| Active | Selected to make the email live on save. Clear it to build and test first. | No |
| From Address | A default address from the drop-down, such as <from address>, or a typed address. Editing needs the permission above. | Confirm in the current release |
| Reply-To Address | A default address from the drop-down, such as <reply-to address>, or a typed address. | Confirm in the current release |
| Type | Confirmation, Notification, Promotional, or Reminder, as offered for the trigger. The first three are labels for sorting and searching. Reminder adds timing options. | Confirm in the current release |
| Reminder timing | For a Reminder, the number of days (calendar days), hours, and minutes, with Before Event or After Event. "Event" means the action behind the trigger, not only an instructor-led event. | Yes, for a Reminder |
| Calendar Options | For ILT Session Register only: Meeting Invite, Calendar Attachment, or None. | No |
| Email Format | For ILT Session Register only: Outlook, or Other for other email providers. Other is the default. | No |

### Edit, copy, or switch off an email

14. **Edit an email.** On Email Management, the LMS administrator expands the trigger and clicks the Edit icon on the email. When editing or copying, the title, subject, and message open in the email's default language; the Translate icon or Language drop-down shows the others. A Modification History section shows who created or changed the email and when.
15. **Switch an email on or off.** The administrator selects or clears Active on the email. Cornerstone asks for confirmation before making an email inactive.
16. **Export the email log, if needed.** The administrator clicks Export Log to download a .csv file of who the email was sent to over the last 30 days. Only Send To recipients appear.

### Set emails for one learning object

17. **Open the learning object's email settings.** The catalog owner opens the Emails step or section of the learning object. For a session, this is the Emails step of the scheduling wizard, reached from ILT > Manage Events and Sessions, then the Sessions icon on the event, then Create New Session, Edit, or Copy. For a curriculum, it is the Emails step under Admin > Tools > Learning > Catalog Management > Curricula. For an online class or other LO edited from the Course Catalog, confirm in the current release where the Emails section sits.
18. **Choose one of the three options.** The catalog owner selects one option, as described in the table below. Every existing and new LO starts on System Defaults.
19. **Adjust the custom emails.** With Custom Emails selected, the catalog owner selects Include Inactive Emails, then edits, adds, or deletes emails, and selects Active on each one that should send. Edits here apply only to this LO, not to the system emails.
20. **Save.** The catalog owner clicks Save, or Next to continue the wizard.

| Option | What happens |
|---|---|
| System Defaults | The LO uses the active system emails from Email Management. Changes to those emails apply to any email not yet queued. |
| Custom Emails | Cornerstone copies the LO's related triggers, active and inactive, from Email Management. Only the active custom emails send for this LO. A trigger missing from the custom list still sends from Email Management if it is set up there. Changes apply only to emails not yet queued. |
| No Emails | No emails send for this LO. Some emails are triggered by the user rather than the LO, so a learner may still receive an email. |

For a curriculum, the email option applies to the curriculum only. Each LO inside it sends emails according to that LO's own setting. When a curriculum registers its LOs automatically, the catalog owner checks that the inner LOs do not also send registration emails, so that learners do not receive one email for the curriculum and one for each LO.

## Checks

- A test user inside the email's availability, with a display language the email is written in, receives the email when the action happens. A test user outside the availability does not.
- Tags in the received email show real values, not tag text.
- A Reminder email arrives at the expected time. A reminder for a session goes out the set time before the session start; a reminder for an online course due date goes out at midnight on the reminder day.
- An edit to a Reminder email does not change reminders already queued. Before Event reminders join the queue when the LO is associated with the user, such as at registration; After Event reminders join it when the event passes. Emails of other types are not queued and use the settings in place when they fire.
- For an LO on Custom Emails, the expected custom emails are active and the system email for the same trigger does not also arrive.
- The <email standard> records each active trigger, its audience, and its owner.

## Adapt for the organization

| Placeholder | What to put there |
|---|---|
| <email standard> | The organization's rules for system emails: which triggers are active, tone, signature, languages, availability, and owner of each email. |
| <from address> | The default sender address set in Corporate Preferences. |
| <reply-to address> | The address that receives replies, such as the learner support desk mailbox. |

## Sources

Cornerstone OnDemand help, checked on 2026-12-10, all pages last published 2026-12-07:

- Email Administration, https://help.csod.com/help/csod_0/Content/Managing_Communications/Email_Management/Managing_Communications_Overview.htm
- Email - Create, https://help.csod.com/help/csod_0/Content/Managing_Communications/Email_Management/Email_-_Create.htm
- Email Triggers, https://help.csod.com/help/csod_0/Content/Managing_Communications/Email_Management/Email_Triggers.htm
- Email Triggers for Learning, https://help.csod.com/help/csod_0/Content/Managing_Communications/Email_Management/Email_Triggers_-_Learning.htm
- Email Tags, https://help.csod.com/help/csod_0/Content/Managing_Communications/Email_Management/Using_email_Tags.htm
- ILT Scheduling Wizard, https://help.csod.com/help/csod_0/Content/ILT/ILT_Events/ILT_Scheduling_Wizard.htm
- QUICK START GUIDE - Curricula, https://help.csod.com/help/csod_0/Content/Quick_Start_Guides/Quick_Start_Guide_-_Curricula.htm
- Email Troubleshooting Guide, https://help.csod.com/help/csod_0/Content/OnDemand_Support/Troubleshooting_Guides/Email_TSG.htm

## Related boilerplates

CS-46 Custom fields for learning objects and users; CS-06 Create, edit, and cancel sessions; CS-05 Create and maintain instructor-led events; CS-08 Create, maintain, and re-version curricula; CS-27 Learning assignments; CS-18 Set availability on a learning object.
