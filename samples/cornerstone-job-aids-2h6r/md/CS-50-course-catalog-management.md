---
type: task
id: CS-50
title: "Course catalog: find, edit, and bulk-update learning objects"
kind: Job aid (Cornerstone)
system: Cornerstone OnDemand
version: 0.1 boilerplate
review-by: 2027-06-10
source: Cornerstone public help, checked 2026-12-10
---

# Course catalog: find, edit, and bulk-update learning objects

This job aid guides the learning administrator through finding a learning object in the Course Catalog, editing its tabs, setting it active or inactive, and updating many learning objects at once in Cornerstone.

Boilerplate: adapt the placeholders in angle brackets for the organization. Cornerstone screens and menu paths change between releases; confirm each path in the current release before relying on it. This file was written from Cornerstone's public help documentation, listed under Sources, not from any organization's own guide.

## Purpose

Each training type is created in its own area, for example curricula in Curricula Administration and online courses through the content upload tools. Once created, every learning object (LO) is listed in the Course Catalog, which is where its shared metadata is maintained: title, description, keywords, subjects, availability, pricing, emails, evaluations, and more. Every published version is added to the catalog as soon as it is created, even before its effective date. Only the current version, the one with the most recent effective date in the past, is searchable and requestable by learners. This job aid covers search, the main editing tabs, the active setting, the Learning Admin Console route into the catalog, and batch editing.

## Who uses this

| Role | Responsibility |
|---|---|
| Learning administrator | Searches the catalog, edits learning objects, and runs batch edits. |
| Catalog owner | Decides titles, keywords, subjects, availability types, and which training is retired. |
| Course owner | Requests changes to a learning object and checks the result. |
| LMS administrator (learning management system administrator) | Grants the permissions and supports pricing or email settings that need Cornerstone support. |

## Before you start

- The learning administrator holds Course Catalog - Update to edit learning objects, or Course Catalog - View to look without editing. Both are in the Learning - Administration category. Course Catalog - Update can be constrained by OU (organizational unit), the user's OU, training type, training item, provider, and other criteria.
- Extra permissions apply to some fields, all in Learning - Administration: Course Code - View and Course Code - Edit for course codes, LO Required Approvals - Manage and LO Completion Approvals - Manage for approval counts, Pricing By OU for OU pricing rules, and Emails by Learning Object - Manage or - View for learning object emails.
- The Learning Admin Console needs Learning Admin Console - View (Learning - Administration), which cannot be constrained.
- The catalog owner has agreed the change and recorded it in <catalog change log>. For changes to many learning objects, the list of learning objects is ready, for example as a saved search or a list from <course number list>.
- The learning administrator knows whether the portal's Course Catalog uses Enhanced Search or Traditional Search. Batch editing needs Traditional Search (see step 21).

## Steps

### Find a learning object

1. **Open the Course Catalog.** The learning administrator goes to Admin > Tools > Learning > Catalog Management > Course Catalog. A second route is the Learning Admin Console (step 5).
2. **Search.** The learning administrator enters text in the main search field, which searches title, keywords, and description, or leaves it blank to return everything available. The administrator can narrow results with the training type drop-down and the Course Code field, if course codes are active.
3. **Refine the search.** The learning administrator uses the Refine your search filters that the portal offers, for example Subject, Provider, Keywords, Languages, Instructor, Session Date, Date Added to Catalog, Availability Criteria, and custom fields. The filters on offer are set in Search Preferences (see CS-48).
4. **Read the results.** The learning administrator sets the filters on the results table:

| Filter | What it does |
|---|---|
| Sort By | By Title (the default), Created Date, By Modified Date, or By Provider. |
| Status | All, Draft, Pending Version, Previous Version, or Published. Published is the current version that learners see when it is active and available to them. |
| Active, Inactive, or All | Limits results to active learning objects, inactive ones, or both. |
| Show Courses with Recurrence, Downloadable Courses Only, and Created By Me | Optional checkboxes that narrow the results. All are cleared by default. |

5. **Use the Learning Admin Console, if preferred.** The learning administrator goes to Admin > Tools > Learning > Learning admin console and enters a title or keyword in Search the Catalog. Its Active filter defaults to Active. The search opens the Course Catalog with the results. If the administrator has no Course Catalog permission, the search field does not appear.
6. **Choose an action.** From the actions drop-down beside a result, the learning administrator selects View Details, Edit, Assign, View as User, or Preview. Selecting the title opens the Course Console for an administrator who can manage the catalog. The help names this menu both Actions and Options on different pages; confirm the label in the current release.

### Edit the General tab

7. **Open the learning object.** The learning administrator selects Edit. The General tab opens first.
8. **Update the general fields.** The learning administrator updates the fields below. Fields shown depend on the training type.

| Field | What to enter | Required |
|---|---|---|
| Course Code | Edit the prefix and suffix if the organization's numbering needs it. Duplicate codes are not allowed. Needs Course Code - Edit. | No |
| Course Title | The title, up to 500 characters, translated with the Translate icon where the portal has more than one language. The characters <, >, [, ], ^, and + do not display. | Yes |
| Provider | Online courses only. The provider can be changed only with the related permission, and the field cannot be left empty. | Yes, for online courses |
| Training Hours | Hours and minutes, for events, materials, tests, and videos. | No |
| Keywords | Words or phrases separated by commas or semicolons. A keyword longer than 38 characters does not return search results. | No |
| Description | The text learners see on the training details page. It accepts HTML (HyperText Markup Language) up to 5,000 characters. | No |
| Thumbnail Image | The image shown on Learner Home, search tiles, and other pages. Without one, a default image is shown. | No |
| Available Languages | The languages the training is delivered in. | No |
| Credits, Points, and Badge | Credits for reporting, and points or a badge awarded on completion. Points and badges are not awarded for completions made before they were added. | No |
| Request Form | A training request form, if the organization uses one. | No |
| Required Training Approvals | The number of approvals for a request. Blank or 0 uses the number on the user record. Needs LO Required Approvals - Manage. | No |
| Required Completion Approvals | The number of approvals needed to mark the training complete. Needs LO Completion Approvals - Manage. | No |
| Recurrence | For online classes, quick courses, materials, and tests only. | No |
| Exclude from Course Recommendations | Keeps the training out of the recommendations shown after a learner completes a course. | No |

9. **Set the Active option.** The learning administrator selects the active option to make the training active and searchable. Training that is not active cannot be found by any learner through any search. Deactivating training deactivates all of its versions, and deactivating an event deactivates its sessions.
10. **Schedule a deactivation, if needed.** With the training active, the learning administrator selects Deactivate this course and enters a future date. On that date the training becomes inactive at 8 AM Coordinated Universal Time (UTC). Clearing the active option clears any scheduled deactivation, and it cannot be recovered. CS-21 Phase out learning objects covers retirement in full.
11. **Set the mobile and launch options.** In the Mobile and Launch Inline sections, the learning administrator decides whether the training can be used in the Cornerstone mobile app and whether it opens inline. These options need the related permission.
12. **Set the completion page and signature options, if used.** The learning administrator reviews the Training Completion Page Settings and Electronic Signature Settings. A required signature is not enforced until it is activated in the training completion signature preferences.
13. **Save.** The learning administrator clicks Save.

The help pages reviewed for this job aid describe the active option but no separate hidden flag on a learning object. If the portal shows a hide or visibility option, confirm in the current release what it controls before relying on it. Availability (step 15) is the documented way to limit who can find training.

### Edit the other tabs

14. **Open the tab.** The learning administrator selects the tab across the top of the learning object. Several tabs are not offered for every training type.
15. **Set Availability.** On the Availability tab, the learning administrator selects an OU type in Select Criteria, finds and adds each OU or group, and clicks Done. For each entry the administrator sets the options below, then clicks Submit. CS-18 Set availability on a learning object covers availability in depth.

| Option | What it does |
|---|---|
| Include Subordinates | Extends availability to child OUs of the selected OU. |
| Pre-Approved | Removes the approval step for the selected OUs. |
| Register Upon Approval | Registers users automatically once approved. |
| Availability type | None, Required, Suggested, or Featured. Required shows the training in required training areas but does not assign it. Suggested and Featured place it in the matching Learner Home carousels and widgets. |
| Training Request Form | Attaches a request form for learners who have not yet requested the training. |

If no availability is set, no learner can find the training alone, although a manager or administrator can still assign it.

16. **Set Subjects.** On the Subjects tab, the learning administrator clicks Add a Subject, selects one subject at a time, and saves. A learning object can carry any number of subjects. CS-43 Manage subjects and parent subjects covers the subject tree.
17. **Set Prerequisites.** On the Prerequisites tab, which libraries and programs do not have, the learning administrator clicks Add New Option and selects training. A learner must complete one item in any one option before registering, and the training shows Pending Prerequisite until then. The limits are 10 options and 50 training items per option.
18. **Set Pricing.** On the Pricing tab, the learning administrator enters the Default Price and, with Pricing By OU, adds active or future prices by OU. The tab is not offered for videos, curricula, or programs; curricula pricing is set in Curricula Administration. Pricing by learning object must first be enabled by Cornerstone support. The limit is 120 OU pricing rules. Where a user matches several rules, the highest ranking (1) wins; with equal rankings, the lowest price wins. CS-36 Pricing by organization unit covers pricing rules.
19. **Set Emails.** On the Emails tab, which programs do not have, the learning administrator keeps System Defaults to use the templates in Email Administration, or selects Custom Emails to copy the triggers to this learning object and edit them. Only active custom templates are sent. For an event, custom emails apply only to sessions created afterward. CS-47 Email triggers and notifications covers email templates.
20. **Set Evaluations.** On the Evaluations tab, which programs do not have, the learning administrator selects Active to attach an evaluation and Required if learners must complete it. A required evaluation shows Pending Evaluation on the transcript, and the training does not count toward a curriculum, certification, or requirement until the evaluation is completed or expires. An evaluation cannot be edited once any learner has completed it. The administrator clicks Save.

### Update many learning objects at once

21. **Switch to Traditional Search.** Batch editing is not available while Enhanced Search is on. The learning administrator turns off the Enable Enhanced Search toggle at the top of the Course Catalog. The choice lasts for the current session; after sign-out, the catalog returns to Enhanced Search.
22. **Select the learning objects.** The learning administrator runs the search and selects the checkbox beside each learning object, or the header checkbox to select every row on the current page. Selections are kept when moving between result pages. Batch edit needs at least 2 learning objects.
23. **Open Batch edit.** The learning administrator clicks Batch edit (Edit Selected in the older design).
24. **Choose what to change.** The learning administrator selects the link for the item to change. The help lists signatures, skills, competencies, subjects, acknowledgment, evaluations, availability, points, badge, course recommendations, pricing, mobile, modality, thumbnail images, sales tax (when enabled), active, email, and launch inline. Curricula pricing cannot be changed here.
25. **Edit the active setting in bulk, if needed.** Under Edit Active, the learning administrator selects Active to activate the selected learning objects or clears it to deactivate them. To deactivate them later, the administrator keeps Active selected and enters a date in Deactivate Selected Training On.
26. **Edit availability in bulk, if needed.** The learning administrator sets the availability and chooses Append to add it to each learning object's existing availability or Replace to overwrite it.
27. **Edit email in bulk, if needed.** Under Edit Email, the learning administrator selects System Defaults or No Emails. Custom emails cannot be set in bulk.
28. **Submit.** The learning administrator clicks Submit. The change applies to every selected learning object. Updated learning objects normally appear in Enhanced Search results within 15 minutes, and a large bulk update can take longer.

## Checks

- The edited learning object shows the new values on its Course Console and on the training details page.
- A learner test account in the target OU can find the training when it is active and available, and cannot find it when it is inactive.
- After a batch edit, a sample of at least 3 of the selected learning objects shows the change, and the Modified column shows the new date.
- A scheduled deactivation date is recorded in <catalog change log> with the reason.
- Any change to pricing or emails has been checked by placing a test request in <test portal>.

## Adapt for the organization

| Placeholder | What to put there |
|---|---|
| <catalog change log> | The record of catalog changes: learning object, field changed, old and new value, reason, requester, and date. |
| <course number list> | The organization's list of course numbers or course codes, used to find learning objects for a batch edit. |
| <test portal> | The organization's Cornerstone test or stage portal, used to try a change before production. |

## Sources

Cornerstone OnDemand help, checked on 2026-12-10. Every page below showed Last Published 07 December 2026.

- Course Catalog Overview, https://help.csod.com/help/csod_0/Content/Catalog/Course_Catalog/Course_Catalog_Overview2.htm
- Catalog Management - Course Catalog Overview, https://help.csod.com/help/csod_0/Content/Catalog/Course_Catalog/Course_Catalog_Overview_Topic.htm
- Course Catalog Search, https://help.csod.com/help/csod_0/Content/Catalog/Course_Catalog/Course_Catalog_-_Search_-_New.htm
- Course Catalog - General, https://help.csod.com/help/csod_0/Content/Catalog/Course_Catalog/Course_Catalog_-_General.htm
- Course Catalog - Availability, https://help.csod.com/help/csod_0/Content/Catalog/Course_Catalog/Course_Catalog_Availability.htm
- Course Catalog - Subjects, https://help.csod.com/help/csod_0/Content/Catalog/Course_Catalog/Course_Catalog_Subjects.htm
- Course Catalog - Prerequisites, https://help.csod.com/help/csod_0/Content/Catalog/Course_Catalog/Course_Catalog_-_Prerequisites.htm
- Course Catalog - Pricing, https://help.csod.com/help/csod_0/Content/Catalog/Course_Catalog/Course_Catalog_Pricing.htm
- Course Catalog - Emails, https://help.csod.com/help/csod_0/Content/Catalog/Course_Catalog/Course_Catalog_Emails.htm
- Course Catalog - Evaluations, https://help.csod.com/help/csod_0/Content/Catalog/Course_Catalog/Course_Catalog_Evaluations.htm
- Batch Edit Course Catalog Items, https://help.csod.com/help/csod_0/Content/Catalog/Course_Catalog/Batch_Edit_Course_Catalog_Items.htm
- Course Catalog - Batch Edit - Active, https://help.csod.com/help/csod_0/Content/Catalog/Course_Catalog/Batch_Edit/Course_Catalog_-_Batch_Edit_-_Active.htm
- Configure Bulk Emails, https://help.csod.com/help/csod_0/Content/Catalog/Course_Catalog/Batch_Edit/Configure_Bulk_Emails.htm
- Learning Admin Console - Overview, https://help.csod.com/help/csod_0/Content/Catalog/Learning_Admin_Console/Learning_Admin_Console_-_Overview.htm
- Learning Admin Console - Search the Catalog, https://help.csod.com/help/csod_0/Content/Catalog/Learning_Admin_Console/Learning_Admin_Console_-_Search_the_Catalog.htm

## Related boilerplates

CS-48 Learning preferences a learning administrator sets; CS-18 Set availability on a learning object; CS-21 Phase out learning objects; CS-43 Manage subjects and parent subjects; CS-36 Pricing by organization unit; CS-47 Email triggers and notifications; CS-44 Security roles and permissions.
