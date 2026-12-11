---
type: task
id: CS-48
title: Learning preferences a learning administrator sets
kind: Job aid (Cornerstone)
system: Cornerstone OnDemand
version: 0.1 boilerplate
review-by: 2027-06-10
source: Cornerstone public help, checked 2026-12-10
---

# Learning preferences a learning administrator sets

This job aid guides the learning administrator through the preference pages that shape how catalog search, instructor-led training, Learner Home, training requests, transcripts, and learning assignments behave in Cornerstone.

Boilerplate: adapt the placeholders in angle brackets for the organization. Cornerstone screens and menu paths change between releases; confirm each path in the current release before relying on it. This file was written from Cornerstone's public help documentation, listed under Sources, not from any organization's own guide.

## Purpose

Learning preferences are portal defaults. They decide what learners see when they search and browse, how instructor-led training (ILT) sessions handle waitlists and rosters, what Learner Home shows, how many approvals a request needs, how the transcript sorts and archives training, and how the Learning Assignment Tool treats prerequisites and large assignments. Most preferences are set by division and flow down to child divisions, so one change at the top division can alter the experience of every learner. This job aid lists the pages a learning administrator owns, the permission each needs, and the settings that matter most, with a starting value to consider. Each learning object can still override several of these defaults; those overrides are covered in CS-50 and in the job aid for each learning object type.

## Who uses this

| Role | Responsibility |
|---|---|
| Learning administrator | Sets and reviews the learning preferences, records each decision, and tests the result as a learner. |
| LMS administrator (learning management system administrator) | Grants the permissions in this job aid and keeps the security roles current. |
| Catalog owner | Agrees the catalog, search, and Learner Home settings that affect how learners find training. |
| Delivery coordinator | Agrees the ILT defaults for waitlists, rosters, and session times. |
| Line manager | Is affected by approval defaults and by the option to assign training outside its availability. |

## Before you start

- The learning administrator holds the permission for each page to be changed. Every permission named below is in the Learning - Administration category unless the step says otherwise. CS-44 Security roles and permissions covers how permissions are granted.
- The learning preferences menu opens from Admin > Tools > Learning > Learning Preferences. Most pages then ask for a division (an organizational unit, or OU, of the division type). Decide whether each setting belongs at the top division or only in a child division.
- Most pages carry an overwrite option for child divisions. When it is selected, child divisions lose their own customizations and take the parent's settings. Leave it cleared unless the organization intends to reset every child division, and record the decision in <preference decision log>.
- Agree the starting values with the catalog owner and the delivery coordinator before changing a live portal. Record each value, the reason, and the date in <preference decision log>.
- Where possible, make and test changes in <test portal> first, then repeat them in production.

## Steps

### Course catalog browsing

1. **Open Browse for Training Preferences.** The learning administrator goes to Admin > Tools > Learning > Learning Preferences and selects the Browse for Training link. The permission is Browse for Training Preferences - Manage. It can be constrained by OU and by the user's OU.
2. **Set the browse experience.** The learning administrator reviews the settings below.

| Setting | What it controls | Starting value to consider |
|---|---|---|
| Enable Browse for Training Landing Page and Tile View | Turns on a landing page with targeted sections and lets learners switch between tiles and a list. | Off by default. Turn it on only if the portal still uses Browse for Training rather than Learner Home. |
| Default view (tile or list) | The view the Browse for Training page opens in when tiles are enabled. Learners can change it. | Tile, which is the default. |
| Sort Options | Which sort choices appear, their display names, which are active, and which one is the default. No new sort options can be added. | Keep at least one active option and choose one default. If none are active, results sort by title. |
| Browse by Subject | Which subjects appear in the subject widget, and in what order. The page first shows 10 subjects. | List the parent subjects from <subject model> in the order learners expect. |
| Configure Browse for Training Landing Page | The order of the Top Picks, My Subjects, Featured, Suggested, Popular, and Newest sections, and which appear on the landing page. Popular counts registrations in the last 14 days. | Put Featured first if the catalog owner curates featured training. |
| Browse for Training Banner | An optional banner written in the page editor. JavaScript is disabled by default. | No banner until the catalog owner supplies approved text. |

3. **Submit.** The learning administrator clicks Submit to keep the changes or Cancel to discard them.

### Catalog search: Learning Search and Course Catalog search

4. **Open Learning Search Preferences.** The learning administrator goes to Admin > Tools > Learning > Learning Preferences and selects Learning Search Preferences. There is no separate permission. The permission Learner Home Preferences grants access to this page as well.
5. **Choose the learner filters.** The learning administrator reviews the settings below.

| Setting | What it controls | Starting value to consider |
|---|---|---|
| Filter by Duration, Types, Subjects, Rating, Provider, Language, and Mobile Enabled | Whether each filter appears on the Learning Search page. These filters are on by default. | Keep them on. Turn off a filter only when the catalog has no useful values for it. |
| Filter by Modality | Adds modality filters such as Attend, Read, Watch, Practice, Listen, and Collections. The modality groups cannot be configured. | On, if learners choose training by format. |
| Filter by Skills (Capabilities) | Filters by skills tagged on training. It is the one filter not on by default. | Off until training carries skill tags. |
| Enable View All Subject Hierarchy | Lets learners open the full subject list from the subject filter. | On, if the subject tree is well organized. |
| Override Child Division Preferences | Replaces child division settings with this division's settings. | Off, unless a reset is intended. |

6. **Note the filter rules.** At least one filter must stay enabled. When a filter is turned off, any saved link that applied it stops applying it.
7. **Open the Course Catalog search settings.** Course Catalog search and Global Search are set in Search Preferences, outside the learning preferences menu. The learning administrator goes to Admin > Tools > Core Functions > Core Preferences > Search, selects a division, and opens the Training tab. The permissions are Admin Search Preferences - Manage (Learning - Administration) and Global Search Preferences - Manage (Core Administration). The help notes that a backend setting controls access to this page.
8. **Set the search engine and refinements.** The learning administrator reviews the settings below.

| Setting | What it controls | Starting value to consider |
|---|---|---|
| Training Types | Which training types are searchable and offered as filters. With the redesigned Course Catalog, this applies to Course Catalog search as well as Global Search. | Match the training types the portal actually uses. |
| Course Catalog - Search Engine | Enhanced Search (the default, shared with Learner Home and Learning Search) or Traditional Search. | Enhanced Search. Note that batch editing in the Course Catalog needs Traditional Search for the session. |
| Intelligent Search | Meaning-based search for learners in Learning Search and Global Search. It also needs the AI (artificial intelligence) Enhanced Search toggle in AI Activation Preferences, and the first indexing can take several days. | Off until the organization has reviewed it in <test portal>. |
| Refine Search Options | Which refinement filters appear in Global Search and Course Catalog search. | Include Subject, Provider, and any custom field the catalog owner uses for reporting. |

9. **Save.** The learning administrator clicks Save. Save on this page applies to every tab of Search Preferences.

### Learner Home

10. **Open Learner Home Preferences.** The learning administrator goes to Admin > Tools > Learning > Learning Preferences > Learner Home Preferences and selects the division. The permission is Learner Home Preferences. It can be constrained by OU and by the user's OU. Learner Home preferences are set by division; setting them by another OU type needs Cornerstone support.
11. **Arrange Learner Home.** The learning administrator reviews the settings below.

| Setting | What it controls | Starting value to consider |
|---|---|---|
| Cover Image Configuration | The image across the top of Learner Home. The recommended size is 1920 by 130 pixels, up to 5 megabytes, and the image is not cropped. | The organization's approved learning image at the recommended size. |
| Learner Home Content Arrangement | The order, names, and on or off status of carousels such as Continue Learning, Required, Suggested, Featured, and Most Popular. Names allow 40 characters and can be translated. Saved for Later cannot be turned off. | Put Continue Learning and Required near the top. |
| Display Language | Limits recommendations to training in the learner's display language. It does not filter Continue Learning or Saved for Later. | On, for a portal with more than one language. |
| Subjects Banner | Prompts learners to choose subjects of interest. It is on by default. | On, so the Inspired by Your Subjects carousel has data. |
| Enable Training Side Bar | Shows past due, due soon, and assigned training beside Learner Home, with a training hours calculation of Cumulative (all time) or Mirror Transcript. | On, with Mirror Transcript so the hours match the transcript. |
| Custom Banner Configuration | Up to 4 rotating banners, each with optional text (140 characters) and an action button (20 characters). Banner text and buttons cannot be translated. | One banner for the current campaign from <communications calendar>. |
| Overwrite Custom Settings | Pushes these settings to child divisions. The help describes this option in two ways; confirm in the current release which child divisions it changes. | Off, unless a reset is intended. |

12. **Save.** The learning administrator clicks Save at the bottom of the page before leaving it. Changes are lost without Save.

### Training request and approval defaults

13. **Open Default Approval Requirements.** The learning administrator opens Default Approval Requirements from the learning preferences menu. The help gives the path as Admin > Tools > Learning > Learning Preferences > Preferences > Default Approval Requirements; confirm in the current release. The permission is Default Approval Requirements by Training Type.
14. **Set the defaults by training type.** The page has three sections: Standard Training Types, External Training, and Connect Posting. The learning administrator reviews the settings below.

| Setting | What it controls | Starting value to consider |
|---|---|---|
| Pre-Approved (per training type) | Whether a request for that type needs approval by default. Each learning object can override it. | Pre-approved for online courses, materials, and videos; approval for events and external training (default; set the organization's own rule). |
| Register Upon Approval (per training type) | Whether an approved request moves straight to Registered. | On for online training, so learners do not need a second click. |
| Default Approval Workflow | The approval workflow template used when that type is requested. The default is System-Generated Template. | System-Generated Template until the organization defines its own template. |
| Default Completion Approval Workflow | The workflow used when a completion needs approval. | System-Generated Template, or None where completion approval is not used. |
| Required approvals for External Training and Connect Posting | The default number of approvals for those types. | 1 approval (default; set the organization's own rule). |

15. **Know the order of precedence.** Cornerstone checks the Required Training Approvals field on the user record first, then the learning object's own setting, and then this default for the training type.
16. **Check custom approvers.** If an approval workflow template names a custom relationship or a named user as an approver, that approver needs the permission Approve Training by Manager. The help suggests adding it to the default user role.
17. **Save.** The learning administrator clicks Save.
18. **Review the approval workflow templates.** The learning administrator goes to Admin > Tools > Learning > Learning Preferences > Default Approval Workflow Templates. The permissions are Approval Template Administration - Manage and Approval Template Administration - View. The System-Generated Template cannot be edited or deleted. A template that is a default for a learning object type, or that was ever assigned to a learning object, cannot be deleted. Template design is outside this job aid.
19. **Open Content Requesting Preferences.** The learning administrator goes to Admin > Tools > Learning > Learning Preferences > Content Requesting Preferences. The permission is Content Request Preferences - Manage. The help states these preferences are set by position.

| Setting | What it controls | Starting value to consider |
|---|---|---|
| Bypass Availability When Assign Training | Yes lets a manager or approver assign training that is outside the subordinate's availability. No limits them to available training. | No, so availability stays the single rule for who can take what. |
| Requesting Text and Pop-Up Message | A message shown after a learner requests an online course, before any training request form. It accepts HTML (HyperText Markup Language) up to 2,000 characters. | Off, unless the organization needs a notice such as a cost or time reminder. |

20. **Submit.** The learning administrator clicks Submit.

### ILT preferences: sessions, waitlists, and rosters

21. **Open ILT Preferences.** The learning administrator goes to Admin > Tools > Learning > Learning Preferences > ILT Preferences and selects the division. The permission is ILT Preferences - Manage. It can be constrained by OU and by the user's OU. The page has a General tab and an Event Calendar tab; this job aid covers the General tab.
22. **Set the corporate defaults at the top division.** The Corporate Preferences section appears only for the top division. The learning administrator reviews the settings below.

| Setting | What it controls | Starting value to consider |
|---|---|---|
| Display Training Contact, and default it to the creating administrator | Shows a training contact on events and sessions, filled with the administrator who creates the event. | On, so learners know whom to contact. |
| Allow costs to be associated with each session | Adds a session cost field and cost types for reporting only. Learners do not see it. | On, if <resource planning tool> reporting needs session costs. |
| Allow reservation of seats for a specific organizational unit | Lets sessions reserve seats for an OU. Off by default. | Off, unless a business unit funds its own seats. |
| Allow option to grant waitlist opening to all waitlisted users at once | Makes the first come, first served option available on events and sessions. Without it, openings go to one user at a time. | Off. One user at a time keeps the waitlist order fair. |
| Default Start Time and Default End Time for new parts | The times proposed for the first part added to a session. The defaults are 8:30 AM and 5:30 PM. | The organization's standard class day from <delivery standards>. |
| Default Session Completion Date to | Whether completion uses the Session End Date (the default) or the Roster Submission Date. It affects only sessions created after the change. | Session End Date. |
| Specify the number of days to allow rosters for sessions to be reverted | How long after completion a roster can be reverted: 1 to 731 days, default 365. It appears only when a related feature activation preference is on. | 30 days (default; set the organization's own rule). |
| Allow to submit roster after start time of the last part of the session | Lets the roster be submitted once the last part starts, rather than after it ends. Off by default. | Off, unless instructors must submit before leaving the room. |
| Enable Session Parts Schedule modification for completed sessions | Allows the date, instructor, or location to change after completion. | Off, to protect completion records. |
| Do not allow users to raise exception requests on sessions if they do not satisfy prerequisites | Blocks exception requests when prerequisites are unmet, and becomes the default for new events. Off by default. | On, if prerequisites are firm. |
| Withdraw users when No Show sessions are removed, and when Incomplete sessions are removed | Whether removing a No Show or Incomplete session also withdraws the user. | On, so the roster and the transcript agree. |

23. **Set the defaults for every division.** The General, Advanced Registration, Waitlist, Enrollment, Payment Preference, Interest Tracking, and QR Code sections appear for every division. The learning administrator reviews the settings below.

| Setting | What it controls | Starting value to consider |
|---|---|---|
| Hide Time Zone, Hide Registration Information, and Hide Available Seats | Whether these details show to learners on session details. | Show all three, so learners can plan. |
| Allow Events to be requested by the users in this Division | Adds a Request button for an event on its details page. It also affects inline ILT launches in some configurations. | On, if learners may ask for an event with no open session. |
| Allow advanced registration, with its pre-approve and register options and the number of days | An early registration window for users on the event's interest tracking list. | Off, unless interest tracking is in use. |
| Allow Waitlists | Whether sessions keep a waitlist when full. Without it, users are denied when a session is full. | On. |
| Auto-manage waitlist, and Auto-register users who are granted waitlist request | Whether openings go to waitlisted users automatically, and whether those users are registered at once. | Both on, to fill seats without manual work. |
| Allow waitlist deadlines (Students have, Waitlist expires) | How long a granted user has to register, and when the waitlist closes before the session. | 2 days to register; expire 3 days before the session (default; set the organization's own rule). |
| Limit users to one waitlist per event | Stops a learner from joining the waitlist of more than one session of the same event. | On. |
| Allow enrollment substitutions within organizational units | Lets managers, approvers, and administrators swap a registered user for another without penalty. | On. |
| Remove users from interest tracking after a number of months or matching sessions | Clears the interest tracking list automatically. | 12 months (default; set the organization's own rule). |
| Enable QR Code feature | Adds a QR (quick response) code to session parts that learners can scan in the mobile app. | On, if the mobile app is in use. |

24. **Decide whether to apply the settings to past events.** The option Apply these settings to events created in the past applies only to events, not to sessions, and only to the waitlist and advanced registration settings. The learning administrator selects it only when existing events must change.
25. **Save.** The learning administrator clicks Save.

### Transcript preferences

26. **Open Transcript Preferences.** The learning administrator goes to Admin > Tools > Learning > Learning Preferences > Transcript, or Admin > Tools > Core Functions > Universal Profile > Transcript. The permission is Transcript Preferences - Manage. It can be constrained by OU and by the user's OU.
27. **Set the transcript behavior.** The learning administrator reviews the settings below.

| Setting | What it controls | Starting value to consider |
|---|---|---|
| Transcript Page Title and Transcript Page Description | Optional text at the top of the transcript, up to 100 and 1,000 characters. Both can be translated. | A short title and one sentence on how to find assigned training. |
| Default Text (when no training is in the Transcript) | The message for a learner with an empty transcript, up to 500 characters. | Point learners to Learner Home. |
| Start Date Label | A custom name for the start date label. | Leave the default unless the organization uses another term. |
| Sort Training | The default sort for each transcript category. The defaults are Date Added for Active, Completion Date for Completed, and Removal Date for Removed. The viewer's OU decides which sort applies, and changes take effect 5 minutes after saving. | Training Due Date for Active, so the most urgent training shows first. |
| Automatic Movement of Training Items | Rules that move training between categories after a set time in a given status. Rules apply to past items as soon as they are saved, and they do not apply to certifications or to items inside a curriculum. | Move Completed training to Archived after 1 year (default; set the organization's own rule). |
| Certification Display Preferences | Whether certified certifications are hidden on the Active tab by default. Learners can still show them. | Off, so learners see their certifications. |
| Include Training Purpose column on transcript | Shows training purpose and makes it a sort option. It appears only when training purpose is enabled. | On, if training purpose is used for reporting. |

28. **Check the rules before saving.** Because a new movement rule moves past items as well as future ones, the learning administrator confirms the rule with the catalog owner before clicking Submit for it. The default rule that moves completed training from Active to Completed cannot be removed.
29. **Save.** The learning administrator saves the page.

### Learning Assignment Tool preferences

30. **Open Assignment Tool Preferences.** The learning administrator goes to Admin > Tools > Learning > Learning Preferences and selects Assignment Tool Preferences under General Learning Preferences. The permission is Assignment Tool Preferences. It cannot be constrained.
31. **Set the assignment defaults.** The learning administrator reviews the settings below.

| Setting | What it controls | Starting value to consider |
|---|---|---|
| Enable Dynamic Re-assignment | Whether new dynamic assignments re-assign training to users who were removed and later meet the criteria again. Off by default. | On, for compliance training that follows the role. |
| Upgrade users to the latest version upon re-assignment | Gives re-assigned users the newest version of the learning object. Off by default. | On, when dynamic re-assignment is on. |
| High User Count Warning | A percentage or number of users that triggers a warning on the Confirm step. | 10 percent of active users (default; set the organization's own rule). |
| Restrict Submission | When the high user count threshold is reached, only an administrator with Assignment Tool - Submit Draft can submit; others can save a draft. | On, so a second administrator reviews large assignments. |
| Prerequisites Enforced | Whether new assignments skip users who have not met the prerequisites. The help does not state the default; confirm in the current release. | On, if prerequisites protect safety or compliance training. |
| Enable Enhanced Search on Select Training | Uses Enhanced Search, by title only, when selecting training for an assignment. On by default. | On. |
| Enable Enhanced Recurrence Options | Lets recurring dynamic assignments pick up users who meet the criteria after the recurrence date. | On, after a test in <test portal>. |

32. **Save.** The learning administrator clicks Save. Changes apply only to assignments created afterward; existing assignments do not change.

## Checks

- A learner test account in <test portal> sees the expected Learner Home carousels, banners, and search filters.
- A test request for each main training type follows the expected approval path and lands in the expected status.
- A test ILT session created after the change shows the expected waitlist, roster, and time defaults.
- The transcript of a test learner sorts and archives training as intended five minutes after saving.
- A test learning assignment above the threshold shows the high user count warning.
- Each change, its reason, and its date are recorded in <preference decision log>.

## Adapt for the organization

| Placeholder | What to put there |
|---|---|
| <preference decision log> | The document or table that records each learning preference, its value, the reason, the owner, and the date changed. |
| <test portal> | The organization's Cornerstone test or stage portal, used to try a change before production. |
| <subject model> | The record of the organization's parent subjects and their order. |
| <communications calendar> | The schedule of learning campaigns that decides which banner is shown. |
| <resource planning tool> | The tool or report that uses session cost data, if any. |
| <delivery standards> | The organization's standard class times and session rules for instructor-led training. |

## Sources

Cornerstone OnDemand help, checked on 2026-12-10. Every page below showed Last Published 07 December 2026.

- Learning Preferences Overview, https://help.csod.com/help/csod_0/Content/Preferences/Learning_Preferences/Learning_Preferences_Overview.htm
- Browse for Training Preferences, https://help.csod.com/help/csod_0/Content/Preferences/Learning_Preferences/Browse_for_Training_Preferences.htm
- Learning Search Preferences, https://help.csod.com/help/csod_0/Content/Preferences/Learning_Preferences/Learning_Search_Preferences.htm
- Search Preferences - Training, https://help.csod.com/help/csod_0/Content/Preferences/System_Preferences/Global_Search_Preferences/Global_Search_Preferences_-_Training.htm
- Learner Home Preferences, https://help.csod.com/help/csod_0/Content/Preferences/Learning_Preferences/Learner_Home_Preferences.htm
- Default Approval Requirements by Division, https://help.csod.com/help/csod_0/Content/Preferences/Learning_Preferences/Default_Approval_Requirements_by_Division/Default_Approval_Requirements.htm
- Default Approval Requirements - Standard Training Types, https://help.csod.com/help/csod_0/Content/Preferences/Learning_Preferences/Default_Approval_Requirements_by_Division/Default_Approval_Requirements_Standard.htm
- Default Approval Workflow Templates, https://help.csod.com/help/csod_0/Content/Preferences/Learning_Preferences/Approval_Workflow_Templates/Approval_Workflow_Templates.htm
- Content Request Preferences by Position, https://help.csod.com/help/csod_0/Content/Preferences/Learning_Preferences/Content_Requesting_Preferences_by_Position.htm
- ILT Preferences by Division, https://help.csod.com/help/csod_0/Content/Preferences/Learning_Preferences/Ilt_Preferences_by_Division.htm
- ILT/vILT Preferences - General, https://help.csod.com/help/csod_0/Content/Preferences/Learning_Preferences/ILT_Preferences_General.htm
- Transcript Preferences, https://help.csod.com/help/csod_0/Content/Preferences/Universal_Profile_Prefs/Transcript_Preferences.htm
- Assignment Tool Preferences, https://help.csod.com/help/csod_0/Content/Learning_Assignment_Tool/Learning_Assignment_Tool_Preferences.htm

## Related boilerplates

CS-50 Course catalog: find, edit, and bulk-update learning objects; CS-44 Security roles and permissions; CS-43 Manage subjects and parent subjects; CS-05 Create and maintain instructor-led events; CS-06 Create, edit, and cancel sessions; CS-27 Learning assignments; CS-18 Set availability on a learning object; CS-47 Email triggers and notifications.
