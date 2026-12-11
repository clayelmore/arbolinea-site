---
type: task
id: CS-13
title: Certifications
kind: Job aid (Cornerstone)
system: Cornerstone OnDemand
version: 0.1 boilerplate
review-by: 2027-06-10
source: Former job aids, checked against Cornerstone public help 2026-12-10
---

# Certifications

This job aid explains how a learning management system (LMS) administrator creates and maintains a certification with the Cornerstone certification module, including its framework, schedule, and renewal periods.

Boilerplate: adapt the placeholders in angle brackets for the organization. Cornerstone screens and menu paths change between releases; confirm each path in the current release before relying on it.

## Purpose

A certification records that a learner has met a set of requirements within a defined period, and it can expire and renew. Cornerstone offers more than one way to deliver a certification. This job aid first compares the options so that the certification owner can choose. It then gives the steps for the certification module only. Other options follow the job aids for their learning object types.

Required fields must be completed before the LMS administrator can move to the next section or tab.

## Who uses this

| Role | Part in this job aid |
|---|---|
| Certification owner | Defines the certification framework, credits, validity, and renewal rules, and approves requests where the settings require it. |
| LMS administrator | Builds the certification in Cornerstone and holds the security permissions to manage it. |
| Training contact | The contact shown to learners on the certification, named in Contact Information. |
| Line manager | Approves external training when that approval is delegated. |

## Before you start

### Choose the implementation

| Option | Benefits | Limitations |
|---|---|---|
| Certification module | Tracks validity periods. A certification can expire and renew on a configurable schedule. Sections and credits work much like a curriculum. | A certification is not a learning object (LO). It cannot sit inside a curriculum, cannot have a deep link, and may not be visible to systems that read only learning objects, such as <offer tool>. Reporting is narrower than for learning objects. An expired certification with no renewal path leaves the learner with no way forward. Once a learner is assigned, only the General step and period titles can change. |
| Curriculum as a certification | Holds any learning object type. Supports deep links, the standard approval process with line manager approval, and custom certificates. | No validity period. A completed curriculum stays on the transcript as completed forever. |
| Online test as a certification | The simplest option. Questions are built in the LMS and the test is a learning object, so it supports deep links. | No validity period. Question types are limited. A test taken by one learner is hard to edit. A learner who passes cannot retake the test, which complicates recertification. |

### Prepare the design

- The certification owner defines the framework before the build starts: the certification type, the sections, the credits, the validity period, and the actions a learner takes to recertify. Cornerstone does not move to the next step until required fields are complete. Once the certification is assigned to a learner, the framework and schedule cannot change, apart from the title of a period, and Certification Administration allows editing of the General step only.
- Every learning object in the framework already exists and is active.
- A certification number is reserved in <course number list>, using the organization's code for certifications, for example <example certification number>.
- The availability groups and any prerequisites are known.
- To add a thumbnail image, the former guide uses the catalog after the certification is saved; confirm in the current release, because the certification help does not describe a thumbnail.
- The LMS administrator holds Certification - Manage, in the Learning - Administration category, which can be constrained by organizational unit (OU) and by the user's OU. Certification - Owner lets a user approve requests and manage users in a certification; Certification - Update Credit lets an administrator adjust credits; Certification - Family Admin and Certification - Categories Admin manage the family and category lists. All are in the same category.

### Decide who manages certifications

Cornerstone constrains the certification permissions by OU only, not by owner. A user with Certification - Manage sees every certification within that constraint and every enrolled learner. The organization therefore decides who receives that permission, with its data privacy rules in mind. In the default below, only members of the learning team hold it (default; set the organization's own rule). A certification owner from another unit may be listed as an owner but cannot approve requests without Certification - Owner.

## Steps

### Create the certification

1. **Open the certifications page.** The LMS administrator goes to Admin > Tools > Learning > Catalog Management > Certifications and selects Create a New Certification, or copies an existing one with the Copy icon. The Learning Admin Console offers the same through Create > Certification. The build has 5 steps: General, Framework, Scheduling, Emails, and Confirm.

### General settings

2. **Complete the general fields.** The LMS administrator enters the fields below.

| Field | What to enter | Required |
|---|---|---|
| Title | The title and certification number in the organization's pattern, for example <certification title> pipe <example certification number>. Up to 500 characters. | Yes |
| Description | The objective, the validity, and the renewal rules. Name any training outside the framework that helps learners prepare. Up to 3,500 characters; HTML is accepted. | Yes |
| Family | The family configured in the portal, <certification family>. It classifies the certification and does not affect learners. | Yes |
| Category | The category configured in the portal, <certification category>. | Yes |
| Available Language | The languages of the certification. Default Language and Version, which starts at 1.0, are read only. | No |
| Owners | One or more owners, selected with the pop-up icon. The creating administrator is the default owner. Owners appear in the order added and can edit and manage the certification. | Yes |
| Contact Information | The user shown to learners as the contact, selected with the pop-up icon. | Yes |

The General step has no Active box. The certification is activated or inactivated later in the Status column of Certification Administration.

### Details

3. **Set the initial certification date rule.** The LMS administrator chooses which date Cornerstone uses when a learner has already completed every requirement before registering.
   - Last training item completion date: the certification date is the completion date of the last required item. For example, a learner who finished the last item in June and registered in August is certified as of June.
   - Certification Registration date: the certification date is the registration date, whatever the item completion dates. In the same example the learner is certified as of August.
4. **Set the detail options.** The LMS administrator sets each option below.

| Option | Effect | Setting |
|---|---|---|
| Allow adjustment of credits awarded to in progress users | Lets an administrator with Certification - Update Credit adjust credits for a completed item in the current period, from the Certification Progress Report. | Cleared (default; set the organization's own rule) |
| Approval required for enrollment in certification | Every enrollment request goes to the certification owner for approval, not to the line manager. The owner needs Certification - Owner. | Cleared (default; set the organization's own rule) |
| Allow users to add external training | Learners can add training completed elsewhere and request credit for it. Enables Add New External Training and Add External Training from Transcript on the Certification Details page. Each request needs approval. | Cleared unless an owner agrees to approve every request |
| External Training Validity Period (calendar icon) | Sets a validity period for all external training added later, counted from the training date. | Per the design |
| Delegate approval process of external training to user's manager | Lets the learner's line manager, as well as the owner, approve external training. Changing it does not create a new version. | Per the design |
| Override LO Availability | When selected, ignores the availability set on each learning object in the catalog. When cleared, items outside a learner's availability stay hidden in the certification. | Selected |
| Only the current registration number for any training item will be credited for any given period | Ignores earlier completions of an item. It cannot change once a learner is registered. Cleared by default. | Cleared (default; set the organization's own rule) |
| Allow users to print certificate upon completion | Lets learners print a certificate when they complete. | Per the design |
| Allow users to request exemption from prerequisite | Learners can ask to skip a prerequisite. The certification owner approves each request. | Cleared, or use no prerequisite (default; set the organization's own rule) |
| Allow training items to recur ignoring the recurrence setting on training level | Lets a learner complete an item again within the certification for renewal, even if the item does not allow recurrence elsewhere. | Per the design |
| Users are required to complete the minimum credits for all child sections in order for credits to be counted towards the parent section | Credits from sub-sections roll up only when the learner meets the minimum in each sub-section. | Per the design |
| Change tracking unit from credit to | Replaces the word "credit" with another term, such as "hour" or "unit", across the framework, scheduling, confirmation, reports, details page, and transcript. It is a label only. | Per the design |
| Display a warning for Certification Owners before they approve this certification for completion | Shows a message of up to 5,000 characters above the Comments box on the Approve/Deny Request page in Certification Management. Cleared by default. | Per the design |
| Display a warning for Certification Owners before they deny this certification for completion | As above, for denials. Cleared by default. | Per the design |

### Prerequisites

5. **Add prerequisites.** The LMS administrator selects the plus icon and adds any learning objects or certifications that a learner must complete before launching this one. A learner who is proxy enrolled skips the prerequisites, so a required prerequisite for proxy enrolled learners belongs in a framework section instead. For example, a basic certification can be the prerequisite of an advanced one. A chain of certifications is linked this way.

### Availability

6. **Open the group list.** The LMS administrator selects Group from the availability drop-down list. A Create New Group link is available, and the choices are limited by the administrator's constraints.
7. **Add internal learners.** If employees may take the certification, the LMS administrator searches for and selects <employee availability group>, and selects the option to include subordinates where needed. Approval is set by the enrollment approval option in step 4, not on the availability row.
8. **Add external learners.** If external learners may take it, the LMS administrator searches for and selects <external availability group>.
9. **Add further audiences.** For each further audience, the LMS administrator selects the next group from the drop-down list; the Delete icon removes a row. CS-18 describes the availability groups.

### Framework

The framework lists the items that earn credits toward the certification. Each section has a minimum and a maximum number of credits. A section passes when the learner collects its minimum, and the certification completes only when every section passes. The passing rule for each item is set on the item itself, not in the certification.

10. **Plan sections by period.** The LMS administrator creates sections that match the periods: one or more for the initial certification and, if they differ, one or more for renewal. Each period later selects whole sections.
11. **Add a section.** The LMS administrator selects the Add Section icon in the Add column, enters the section Title and the Min and Max values under Credits Required, and selects Submit. A section with only optional items may have a minimum of 0.
12. **Add training.** The LMS administrator selects Add Training from the Add Items drop-down list, searches in the Search for Training pop-up, selects each item, and selects Done. Training cannot sit outside a section. The same list adds a sub-section or an observation checklist.
13. **Add external training items.** If the framework includes training taken elsewhere, and the option to add external training is enabled, the LMS administrator selects Add External Training from Add Items, enters the details in the pop-up window, and selects OK.
14. **Set the sequence.** The LMS administrator enters a sequence number for each item. Sequence 1 is completed first, and higher numbers follow in order. Items with the same number may be completed in any order.
15. **Set the credits.** The LMS administrator enters the credits each item is worth.
16. **Set validity.** The LMS administrator selects the calendar icon on a section or an item and chooses a validity option. A section setting applies to every item in it; an item setting applies to that item only. For an item to count toward more than one period, the renewal period must also allow items from previous periods.

| Validity option | Effect |
|---|---|
| No validity period defined | The default. The item always counts. Suits content that does not date. |
| On the period start date, this item is completed within the past X days, months, or years | At the start of the period Cornerstone checks that the item was completed within that time before the start, or during the period. |
| By the Certification Period end date, this item is valid if completed within the past X days, months, or years | Before the period ends Cornerstone checks that the item was completed within that time before the end. An earlier completion earns no credit and must be repeated. |
| The item is completed after the indicated date | Any completion after the date counts. |

17. **Continue.** The LMS administrator selects Next to open the Scheduling page.

### Scheduling

The schedule sets how often learners certify and when each period is due. After the certification is created and assigned to a learner, only the title of a period can change. Before then, the type can change, but changing it erases every period already set up. The LMS administrator checks every setting before saving.

18. **Choose the certification type.** The LMS administrator selects the Select Period Type field, chooses one of 4 types, and selects Select.

| Type | Behavior | Strength | Weakness |
|---|---|---|---|
| One Time Only | Certifies once, with no renewal. | Simple; the learner stays certified. | No renewal or automation. |
| Fixed Date | Renewal falls on the same calendar date for every learner. | One cycle for everyone. | A learner certified just before the date renews soon after. |
| Relative | Renewal follows a set schedule from the learner's first certification date. | A regular cycle per learner. | Learners renew at different times, which is harder to manage. |
| Relative with Rolling Period | Each renewal period starts as soon as the previous certification completes. | Learners keep the full term and can start the next period at once. | Renewal dates drift with each completion. |

### Initial period, all types

19. **Create the initial period.** The LMS administrator enters the Certification Period Title, up to 100 characters, for example Initial Certification, and the Period Required Credits. Total Maximum Credits for Selected Sections fills in from the sections chosen, and Cornerstone blocks the period if the required credits exceed it.
20. **Set verification.** The LMS administrator leaves Verification required upon completion of period cleared (default; set the organization's own rule). When selected, the learner submits evidence and stays In Progress until an administrator verifies completion. Verification required upon completion of expired period is selected by default; clearing it lets a learner who completes an expired period certify without a completion approval. With both selected, an expired completion needs 2 approvals.
21. **Select the sections.** The LMS administrator selects the check box for each section in the period. Only whole sections can be added; the plus icon shows the items in a section for reference. The administrator selects Select.

A One Time Only certification has the initial period only.

### Renewal periods: Fixed Date, Relative, and Relative with Rolling Period

22. **Add a renewal period.** The LMS administrator selects the plus icon to the right of the Create Certification Schedule heading. The Configure Training Period pop-up window opens. Cornerstone supports one recurring renewal period. Several renewal periods with different requirements are allowed only if none of them recurs, and their dates may not overlap.
23. **Name the period and set credits.** The LMS administrator enters a title, for example Certification Renewal, and the minimum credits, which the learner must reach without carried-over credits. The minimum may differ from period to period.
24. **Set verification for future periods.** The LMS administrator sets Verification required upon completion for all future periods and Verification required upon completion of expired period, as in step 20.
25. **Set the period options.** The LMS administrator sets the options below, as offered for the chosen type.

| Option | Type | Effect |
|---|---|---|
| Allow training items acquired from previous periods to satisfy requirement if training item is valid | Fixed Date, Relative | One valid item counts in several periods. |
| If previous period is not completed prior to expiration date, adjust start day to actual completion date | Relative, Relative with Rolling Period | When a learner finishes late, the next period starts on the actual completion date rather than the scheduled one. |
| Allow carry over: Partial course | All renewal types | Credits above the previous period's maximum carry forward. For example, a 6-credit item against a 4-credit maximum carries 2 credits. |
| Allow carry over: Entire course credits from previous items | All renewal types | A whole extra item completed after the maximum was reached carries forward in full. |

Carry over applies only to learners who completed the previous period with more than the maximum credits.

26. **Select the sections.** The LMS administrator selects the check box for each renewal section and selects Select. The period appears on the page with the initial period.

### Configure the period dates

27. **Open the period dates.** For each period the LMS administrator selects the Period Date icon below the period title. The Configure Certification Period window opens. Its options depend on the type.

Cornerstone uses 2 dates. After the due date the learner's status becomes Past Due, but the learner can still certify until the expiration date. The gap works as a grace period that administrators can report on. After the expiration date the status becomes Expired. The learner may still reach the training, depending on settings, but moves to Certified only after requesting and receiving completion approval in Certification Management, unless Verification required upon completion of expired period is cleared for that period. The due date must be before the expiration date.

28. **Set the initial period dates.** The LMS administrator chooses one due date option and one expiration date option.

| Option | One Time Only | Fixed Date | Relative and Rolling |
|---|---|---|---|
| Due on, or Expire on, a set date | Yes | Yes | No |
| Due, or Expire, X days, months, or years from start date | Yes | No | Yes |
| Due on, or Expires on, the next occurrence of a month and day | No | Yes | No |
| Round the date up to the next end of month | No | No | Yes |
| None | Yes | Yes | Yes |

For Fixed Date, the next occurrence options ignore the year. For example, if the due date is the next 1 January and a learner registers on 2 January, the learner is due on 1 January of the following year. The 2 date types must match: a due date on the next occurrence pairs with an expiration date on the next occurrence or none, and a set due date pairs with a set expiration date or none. Cornerstone grays out the options that do not match. If the expiration date falls before the due date, Cornerstone sets the due date to the expiration date for the initial period.

29. **Set the renewal period dates.** The LMS administrator answers the questions in the window for each renewal period.

| Question | Fixed Date | Relative | Relative with Rolling Period |
|---|---|---|---|
| When will this certification period occur for the first time? | A set date, or the next occurrence of a month and day after the initial period expires. The choice must match the initial expiration date type. | A relative offset. A value of 0 starts renewal when the initial period ends. | Not asked; renewal starts at once. |
| When will user status become Past Due if requirements are not completed? | Time to complete before Past Due. | Time to complete before Past Due, with an option to round up to the end of the month. | As Relative. |
| What is the duration for this period, or before user status becomes Expired? | The period length. | The length before Expired, with an option to round up to the end of the month. A value of 0 expires the period on its start date. | As Relative. |
| This certification period recurs | How often a new period starts, for example every 2 years. Set None on every renewal period when there is more than one. | As Fixed Date. | Not asked. |
| When will the recurrence rule terminate? | Never, after a number of instances, or on a date. | As Fixed Date. | As Fixed Date. |

30. **Save the period dates.** The LMS administrator selects Select.

### Emails

31. **Keep the default emails.** The LMS administrator leaves System Defaults selected. The other choices are Custom Emails and No Emails, which also stops assignment and due date emails. Most administrator roles do not choose them (default; set the organization's own rule). The administrator selects Next.

### Confirm

32. **Review and save.** On the Confirm step, the LMS administrator reviews the summary, uses the View icon to check the items in each period, and selects Save. The certification starts at version 1.0. Its Status in Certification Administration controls whether learners can request it.

## Checks

- The framework sections, credits, and sequence match the certification owner's design.
- Each period names the right sections and the right minimum credits.
- The due date comes before the expiration date in every period, renewal periods do not overlap, and at most one renewal period recurs.
- A test learner in each availability group can find and request the certification.
- The certification owner and the training contact are correct and hold the permissions the settings require.

## Adapt for the organization

| Placeholder | What to put there |
|---|---|
| <offer tool> | Any system that reads only learning objects from the LMS. |
| <course number list> | The register used to reserve certification numbers. |
| <example certification number> | A sample number with the organization's code for certifications. |
| <certification title> | The certification's display title. |
| <certification family> | The family value configured in the portal. |
| <certification category> | The category values configured in the portal. |
| <employee availability group> | The availability group for employees. |
| <external availability group> | The availability group for all external learner types. |

## Currency check

- The menu path changed to Admin > Tools > Learning > Catalog Management > Certifications, and the 5 step names were added.
- The permissions are now named, the Training Contact field is now Contact Information, the Active box moved to the Status column of Certification Administration, and the Title and Description limits were added.
- New General options were added: External Training Validity Period and the current registration number option; Override LO Availability no longer states a default.
- Availability no longer carries approval flags, the framework pop-up now uses Credits Required with Submit, and Add Items also offers sub-sections and observation checklists.
- Scheduling was corrected: the type can change until a learner is assigned, only one renewal period may recur, Total Maximum Credits was added, and the new expired period verification option was added.
- The renewal option table now shows that Relative periods also allow items from previous periods.
- Not verified in the help: adding a thumbnail through the catalog, and the One Time Only date options, which come from the former guide.

## Sources

Cornerstone OnDemand help, checked on 2026-12-10, all pages last published 2026-12-07:

- Certifications Overview, https://help.csod.com/help/csod_0/Content/Certifications_and_Forms/Certifications_2/Certifications_Redesign_Overview.htm
- Certification Administration, https://help.csod.com/help/csod_0/Content/Certifications_and_Forms/Certifications_2/Certification_Administration.htm
- Certification - Create/Edit, https://help.csod.com/help/csod_0/Content/Certifications_and_Forms/Certifications_2/Create_Certification/Create_Certification.htm
- Certification - Create - Step 1 - General, https://help.csod.com/help/csod_0/Content/Certifications_and_Forms/Certifications_2/Create_Certification/Create_Certification_General.htm
- Certification - Create - Step 2 - Framework, https://help.csod.com/help/csod_0/Content/Certifications_and_Forms/Certifications_2/Create_Certification/Create_Certification_Framework.htm
- Certification - Create - Step 3 - Scheduling, https://help.csod.com/help/csod_0/Content/Certifications_and_Forms/Certifications_2/Create_Certification/Create_Certification_Scheduling.htm
- Certification - Create - Scheduling - Fixed Date, https://help.csod.com/help/csod_0/Content/Certifications_and_Forms/Certifications_2/Create_Certification/Certification_-_Create_-_Scheduling_-_Fixed_Date.htm
- Certification - Create - Scheduling - Relative, https://help.csod.com/help/csod_0/Content/Certifications_and_Forms/Certifications_2/Create_Certification/Certification_-_Create_-_Scheduling_-_Relative.htm
- Certification - Create - Scheduling - Relative with Rolling Period, https://help.csod.com/help/csod_0/Content/Certifications_and_Forms/Certifications_2/Create_Certification/Certification_-_Create_-_Scheduling_-_Relative_with_Rolling.htm
- Certification - Create - Step 4 - Emails, https://help.csod.com/help/csod_0/Content/Certifications_and_Forms/Certifications_2/Create_Certification/Create_Certification_Emails.htm
- Certification - Create - Step 5 - Confirm, https://help.csod.com/help/csod_0/Content/Certifications_and_Forms/Certifications_2/Create_Certification/Create_Certification_Confirm.htm

## Related boilerplates

CS-08 Create, maintain, and re-version curricula; CS-11 Tests and quizzes; CS-14 Create a certification object; CS-15 Proctored exams; CS-18 Set availability on a learning object; CS-20 Reserve a course number.
