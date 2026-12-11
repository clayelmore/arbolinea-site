---
type: task
id: CS-29
title: Withdraw an enrollment
kind: Job aid (Cornerstone)
system: Cornerstone OnDemand
version: 0.1 boilerplate
review-by: 2027-06-10
source: Former job aids, checked against Cornerstone public help 2026-12-10
---

# Withdraw an enrollment

This job aid explains how an LMS administrator withdraws a learner from an instructor-led session in Cornerstone and then removes the training from the learner's transcript.

Boilerplate: adapt the placeholders in angle brackets for the organization. Cornerstone screens and menu paths change between releases; confirm each path in the current release before relying on it.

## Purpose

Cornerstone offers two separate actions. Withdraw takes a learner off the roster of an instructor-led training (ILT) session. Remove takes the training off the learner's transcript, once it has been withdrawn. The LMS administrator uses them in that order.

## Who uses this

- LMS administrator: withdraws learners from sessions and removes training from transcripts.
- Delivery coordinator: requests the withdrawal and states whether the learner is charged.

## Before you start

- The LMS administrator holds the permissions Sessions - View and Roster - Batch Withdrawal or Move Users, and for the transcript, Remove Training, all in the Learning - Administration category.
- The LMS administrator has the session title or locator number, the learner's name, the reason for withdrawal, and the decision on charging (set the organization's own cancellation rule).

## Steps

### Withdraw the learner from the session roster

1. **Open sessions.** The LMS administrator selects ILT > Manage Events & Sessions.
2. **Find the session.** The LMS administrator searches for the event by its title, then selects the View Sessions icon in the event's Options column. The session list shows the locator numbers.
3. **Open the roster.** In the session's Options column, the LMS administrator selects the View Roster icon. The Roster tab opens.
4. **Start the withdrawal.** The LMS administrator selects the Withdraw/Remove User link, shown on the roster as Withdraw or Move Users. The administrator selects the plus sign icon next to the learner and selects Withdraw.
5. **Complete the withdrawal.** The LMS administrator completes the fields in the table.

| Field | What to enter | Required |
|---|---|---|
| Reason for withdrawal | The reason, from the drop-down list. | Yes |
| Comments | A short explanation. | No |
| Do Not Charge Withdraw Penalty | Selected to waive the penalty, according to the organization's cancellation rule. A penalty is billed to the learner or the cost center on the session start date. | No |
| Do Not Send Withdrawal Email | Selected, so that no withdrawal email is sent (default; set the organization's own rule). | No |

6. **Submit.** The LMS administrator selects Submit. Cornerstone removes the learner at once and charges any penalty that was not waived.

If the whole session must be canceled after all learners are withdrawn, the LMS administrator returns to the session list and selects the cancel option in the Options column; confirm the icon in the current release. Canceling a session refunds every purchase of it, for users within the administrator's constraints.

### Remove the training from the transcript

7. **Open the user search.** The LMS administrator selects Admin > Tools > Core Functions > Users, where the security role allows it.
8. **Find the learner.** The LMS administrator enters one or more of the values below and selects Search.

| Field | What to enter |
|---|---|
| Last Name | The learner's family name. |
| First Name | The learner's given name. |
| User ID | The <employee ID> for internal learners, or the email address for external learners. |
| Username | The email address for external learners, or the <employee ID> for internal learners. |

9. **Open the transcript.** The LMS administrator opens the learner's transcript, from the Options column of the search results or from the Transcript tab of the learner's Universal Profile. Confirm the icon in the current release.
10. **Choose Remove.** On the training entry, the LMS administrator opens the actions drop-down list and selects Remove. Removing a session leaves its event on the transcript unless both sit in the same curriculum, so the administrator removes the event as well where needed.
11. **Give the reason.** The LMS administrator selects a reason from the list and types a short comment. Where the portal offers it, a box on this screen also refunds a paid item.
12. **Submit.** The LMS administrator selects Submit. Cornerstone returns to the transcript, without the removed training.

## Checks

- The learner no longer appears on the session roster.
- The training no longer shows on the learner's active transcript. It shows under the Removed filter, where Restore to Transcript reverses the removal.
- For many learners at once, the Training Removal Tool at Admin > Tools > Learning > Training Tools > Training Removal Tool removes up to 20 training items in one job.
- Where the learner was charged, the transaction reflects the charge (see CS-28).

## Adapt for the organization

| Placeholder | What to put there |
|---|---|
| <employee ID> | The identifier the HR feed writes to User ID for internal users. |

## Currency check

- The session search now follows the help: find the event, then View Sessions, then View Roster.
- The withdrawal link and fields were renamed to Withdraw/Remove User, Do Not Charge Withdraw Penalty, and Do Not Send Withdrawal Email; the organization's email default is kept.
- The user search path changed from Admin > Users to Admin > Tools > Core Functions > Users, and the permission names were added.
- Notes on events left on the transcript, restoring removed training, refunds on cancellation, and the Training Removal Tool were added.
- The help does not describe the cancel icon, the transcript icon in user search, or the fields of the Remove screen, so these are unverified.

## Sources

Cornerstone OnDemand help, checked on 2026-12-10, all pages last published 2026-12-07:

- Session Roster - Withdraw Users, https://help.csod.com/help/csod_0/Content/ILT/Session_Roster/Session_Roster_Withdraw_Users.htm
- Session Roster - Roster Tab, https://help.csod.com/help/csod_0/Content/ILT/Session_Roster/Session_Roster_Roster.htm
- Universal Profile - Transcript Overview, https://help.csod.com/help/csod_0/Content/User/Universal_Profile/Transcript/Universal_Profile_-_Transcript_Overview.htm
- Removing Events and Sessions from Users' Transcripts, https://help.csod.com/help/csod_0/Content/Proxy_Removal/Removing_Events_and_Sessions.htm
- Training - Restore to Transcript, https://help.csod.com/help/csod_0/Content/User_Record/Restore_Training.htm
- Training Removal Tool, https://help.csod.com/help/csod_0/Content/Proxy_Removal/Training_Removal_Tool.htm
- Refunds Overview, https://help.csod.com/help/csod_0/Content/Manage_Transactions/Refunds_Overview.htm

## Related boilerplates

CS-27 Learning assignments; CS-28 Proxy enrollment; CS-06 Create, edit, and cancel sessions.
