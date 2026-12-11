---
type: task
id: CS-27
title: Learning assignments
kind: Job aid (Cornerstone)
system: Cornerstone OnDemand
version: 0.1 boilerplate
review-by: 2027-06-10
source: Former job aids, checked against Cornerstone public help 2026-12-10
---

# Learning assignments

This job aid explains how an LMS administrator uses the Cornerstone Learning Assignment Tool to enroll one learner or a group of learners in training.

Boilerplate: adapt the placeholders in angle brackets for the organization. Cornerstone screens and menu paths change between releases; confirm each path in the current release before relying on it.

## Purpose

A learning assignment enrolls users directly in a learning object (LO), such as an online course, a test, a curriculum, a certification, a material, a video, or an instructor-led training (ILT) session. It can override the availability and approval workflow set on the LO, and it enforces prerequisites only when the administrator chooses to. Administrators use it to:

- enroll learners in a classroom or virtual ILT session
- enroll learners in online courses, curricula, certifications, materials, and videos
- enroll a learner one time
- assign a course to a targeted group, selected by one or more organizational units (OUs) or by an uploaded list, and
- assign training automatically to new hires as their records are created.

When building an assignment, the administrator can:

- run it at once or schedule it for a later date
- make it a standard (one-time) assignment or a dynamic assignment that runs whenever a user meets the criteria
- choose whether learners are assigned, approved, registered, or, for a past session, completed
- send training-specific, custom, ad hoc, or no emails
- select users one by one, by OU, by a combination of OUs, or by file upload, and
- save a draft and return to it later.

## Who uses this

- LMS administrator: builds, submits, and monitors learning assignments.
- <assignment approver>: approves assignments that target a large population, where the organization requires it.

## Before you start

- The LMS administrator holds the permission Assignment Tool - Standard, or Assignment Tool - Standard and Dynamic, in the Learning - Administration category. Assignment Tool - Bypass User Payment, Assignment Tool - Upload CSV File, and Assignment Tool - Email Settings - View, in the same category, are needed for steps 8, 17, and 10. Constraints on these permissions limit the users and training in scope.
- The LMS administrator has the course number, or the session locator number for ILT, and the list of learners.
- For paid training for external learners, the administrator decides whether payment applies. If it does, the administrator uses a proxy enrollment through Manage Transactions instead (see CS-28).
- Dynamic assignments are reserved for rule-based assignment, such as new-hire training. They are not used to enroll learners in a specific session (default; set the organization's own rule).

## Steps

### Setup

1. **Open the tool.** The LMS administrator selects Admin > Tools > Learning, then Assignment Tool. The Manage Learning Assignments page opens. The administrator selects Create Assignment, and the Setup step opens.
2. **Choose the assignment type.** The LMS administrator keeps Standard, the default, to enroll the selected users once. Dynamic is not used for session enrollment.
3. **Name the assignment.** The LMS administrator enters the course number or title in Assignment Title, which is required. Assignment Description may stay blank.
4. **Select the training.** Under Training Selection, the LMS administrator selects Select Training. The Select Training flyout opens.
5. **Filter the training.** The LMS administrator types a full or partial title in the search bar and presses Enter, or enters filters and selects Apply Filters. For an ILT session, the administrator enters the session number in Locator Number. The filters are listed below.

| Filter | Use |
|---|---|
| Course Code | Finds the training by its course code. Shown only in portals with course codes turned on. |
| Provider | Finds the training by provider. Not recommended, because providers hold many items. |
| Languages | Limits the results to one language. |
| Locator Number | Finds an ILT session by its locator number. |
| Location | Finds an ILT session by location. Not recommended. |
| Description | Finds the training by description text. Not available when Enhanced Search is on. |

6. **Choose the item.** The LMS administrator selects the check box next to the training. For an event, the administrator opens the arrow beside it and selects the session. The administrator selects Select, checks the selection, and selects Next.

The LMS administrator can save a draft at any step and reopen it later with Resume Draft on the Manage Learning Assignments page.

### Options

7. **Choose the training workflow.** The LMS administrator selects one of the options below. The usual choice for direct enrollment is Assigned, Approved, and Registered.

| Option | Effect |
|---|---|
| Assigned Only | The default. Places the training on the transcript as assigned. The learner may still need approval and registration. |
| Assigned and Approved | Approves the training without registering the learner. Rarely used. |
| Assigned, Approved, and Registered | Places the learner directly in the training. |
| Completed | Adds a past session to the transcript as completed. Available only when a past session is the only training selected. |

8. **Decide on payment.** Under Assigned, Approved, and Registered, the LMS administrator selects Bypass User Payment when no payment is due, for example for internal learners. For external learners who must pay, the administrator leaves it cleared and completes the order in Manage Transactions (see CS-28).
9. **Decide on prerequisites.** The Enforce Prerequisites switch starts from the Assignment Tool Preferences setting. When it is on, users who have not met the prerequisites do not receive the training.
10. **Set the emails.** Under Email Settings, the LMS administrator selects one option. Training Specific Emails, the default, uses the emails set on the training and offers the Send Assign Training Emails and Send Register Training Emails switches. Custom Emails sets emails for this assignment only. Ad-Hoc Email sends one email when the assignment processes. No Emails suppresses the emails that the assignment can customize. The choice cannot be changed after submission.
11. **Continue.** The LMS administrator selects Next.

### Schedule

12. **Set the processing start date.** The LMS administrator selects As soon as Assignment is submitted, or Specific date with a date and time.
13. **Set the training start date.** The LMS administrator selects As soon as the training is assigned, or Specific date.
14. **Set the training due date.** The LMS administrator selects No due date, Relative date, or Specific date.
15. **Continue.** The LMS administrator selects Next.

### Users

16. **Select the users.** The LMS administrator selects Select Users, chooses the user criteria type in the flyout's drop-down list, and searches. The search returns internal and external users together, so the administrator checks the person before selecting. Searching by <employee ID> for internal users, or by user name for external users, avoids mistakes. The administrator selects the check box on each tile.
17. **Upload a list, where used.** For a longer list, the LMS administrator uses the Upload Users section: Select File, then Upload File. The CSV (comma-separated values) file holds the email address, user name, or User ID of each learner. A file holds at most 2,000 users, and users beyond that are ignored; more files may be uploaded. The file name is limited to 50 characters, including the extension. For an assignment to a whole business unit, the administrator contacts the <LMS owner>.
18. **Decide on a new occurrence.** The LMS administrator turns on Enable Assign New Occurrence only when users who already have the training must receive it again. Two further options then appear: Only assign new occurrence to users in the Complete status, and Maintain Progress, which keeps the progress of users on the same version of the training.
19. **Generate the user list.** The LMS administrator selects Generate Initial User List and checks that the list shows the intended learners.
20. **Continue.** The LMS administrator selects Next.

### Confirm

21. **Review the assignment.** The LMS administrator expands the Setup, Options, Schedule, and Users tiles to check the entries and the list of users.
22. **Submit.** The LMS administrator selects Submit. If the assignment reaches more than 20% of the portal's active users, a High User Count warning appears, and the administrator selects Yes to continue. If a session lacks seats, the Insufficient Session Seats pop-up offers to increase the seats or to waitlist the extra users. A standard assignment shows Queued, then Processed when the learners are enrolled.

### Common scenario

| Scenario | Selection criteria | Notes |
|---|---|---|
| Register one or more internal or external learners in a session or an online course | Users | Search for each learner, or upload a file of User IDs. |

## Checks

- The assignment shows the status Processed on the Manage Learning Assignments page.
- Each learner's transcript shows the training with the expected status (assigned, approved, or registered).
- For an ILT session, the session roster lists each learner.
- Learners received the emails chosen in step 10, and no others.
- Training assigned in error is removed from the assignment's Assignment Summary page.

## Adapt for the organization

| Placeholder | What to put there |
|---|---|
| <assignment approver> | The role that approves large or sensitive assignments, if any. |
| <employee ID> | The identifier the HR feed writes to User ID for internal users. |
| <LMS owner> | The role that handles assignments to whole business units. |

## Currency check

- The menu path changed to Admin > Tools > Learning > Assignment Tool, and the steps were renamed Setup, Options, Schedule, Users, and Confirm to match the help.
- The assignment type moved to Setup, and the filters and workflow options now match the help, including Completed.
- Enforce Prerequisites, the four email options, the due date, the submit warnings, and the Queued and Processed statuses were added.
- The unknown upload limit was replaced with the help's limits: 2,000 users a file and a 50-character file name.
- The new occurrence step now describes Maintain Progress, and the permission names come from the help.

## Sources

Cornerstone OnDemand help, checked on 2026-12-10, all pages last published 2026-12-07:

- Learning Assignment Tool - Overview, https://help.csod.com/help/csod_0/Content/Learning_Assignment_Tool/Learning_Assignment_Tool_-_Overview.htm
- Manage Learning Assignments, https://help.csod.com/help/csod_0/Content/Learning_Assignment_Tool/Manage_Assignments_Page.htm
- Create Learning Assignment - Setup, https://help.csod.com/help/csod_0/Content/Learning_Assignment_Tool/Create_Learning_Assignment/Create_Learning_Assignment_-_Setup.htm
- Create Learning Assignment - Options, https://help.csod.com/help/csod_0/Content/Learning_Assignment_Tool/Create_Learning_Assignment/Create_Learning_Assignment_-_Options.htm
- Create Learning Assignment - Schedule, https://help.csod.com/help/csod_0/Content/Learning_Assignment_Tool/Create_Learning_Assignment/Create_Learning_Assignment_-_Schedule.htm
- Create Learning Assignment - Users, https://help.csod.com/help/csod_0/Content/Learning_Assignment_Tool/Create_Learning_Assignment/Create_Learning_Assignment_-_Users.htm
- Create Learning Assignment - Confirm, https://help.csod.com/help/csod_0/Content/Learning_Assignment_Tool/Create_Learning_Assignment/Create_Learning_Assignment_-_Confirm.htm

## Related boilerplates

CS-28 Proxy enrollment; CS-29 Withdraw an enrollment; CS-23 User records.
