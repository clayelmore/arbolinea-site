---
type: task
id: CS-14
title: Create a certification object
kind: Job aid (Cornerstone)
system: Cornerstone OnDemand
version: 0.1 boilerplate
review-by: 2027-06-10
source: Former job aids, checked against Cornerstone public help 2026-12-10
---

# Create a certification object

This job aid gives a learning management system (LMS) administrator the 5 stages for creating a certification in Cornerstone, with the main idea behind each stage.

Boilerplate: adapt the placeholders in angle brackets for the organization. Cornerstone screens and menu paths change between releases; confirm each path in the current release before relying on it.

## Purpose

A Cornerstone certification is about collecting credits within a defined period, not about completing a list of courses. Learners earn credits by completing courses and curricula, passing tests, and similar learning. This job aid is the short overview of the build. CS-13 gives the full field-level detail.

The build has 5 stages, which match the 5 steps in Cornerstone: General, Framework, Scheduling, Emails, and Confirm.

## Who uses this

| Role | Part in this job aid |
|---|---|
| Certification owner | Owns the content and the credit and time rules, and approves requests where the settings require it. |
| LMS administrator | Builds the certification in Cornerstone. |
| Training contact | The contact shown to learners. |

## Before you start

- The certification owner has defined the sections, the credits, and the periods. Once a learner is assigned, the framework and schedule lock, apart from period titles.
- Every learning object (LO) in the framework exists and is active.
- The LMS administrator holds Certification - Manage, in the Learning - Administration category. The certification owner holds Certification - Owner, in the same category, to approve requests.

## Steps

### Stage 1: General

1. **Create the certification.** The LMS administrator goes to Admin > Tools > Learning > Catalog Management > Certifications and selects Create a New Certification.
2. **Enter the general properties.** The LMS administrator enters the fields below.

| Field | What to enter |
|---|---|
| Title | The name learners see in search results, up to 500 characters. |
| Description | Free text on the objective, the renewal, and the validity, up to 3,500 characters. |
| Family and Category | A classification of the certification. Both are required where the portal uses them. They do not affect learners. |
| Owners | The people who own the certification and are responsible for its content and its credit and time rules. At least one owner is required. |
| Contact Information | The single user shown to learners as the main contact. |

3. **Set the certification-wide flags.** The LMS administrator selects or clears each flag below.

| Flag | Effect |
|---|---|
| Approval required for enrollment in certification | The certification owner approves each enrollment, not the learner's line manager. |
| Allow users to add external training | A learner can declare training completed elsewhere, such as on another platform or with another provider, as proof toward the certification. It counts once approved. |
| Delegate approval process of external training to user's manager | The learner's line manager can approve that external training, as well as the certification owner. |
| Allow users to request exemption from prerequisite | A learner can ask to skip a prerequisite. The certification owner approves the request. |
| Allow training items to recur ignoring the recurrence setting on training level | A learner can retake an item within the certification even if the item is set as one-time. |
| Users are required to complete the minimum credits for all child sections in order for credits to be counted towards the parent section | Child sections must each reach their minimum before their credits count toward the parent section. |
| Change tracking unit from credit to | Replaces the word "credit" with another label. It changes nothing else. |

The General step lists further options, such as Override LO Availability and the completion warnings for owners. CS-13 describes them all.

4. **Add prerequisites.** The LMS administrator adds every item that a learner must complete before requesting the certification: another certification, a test, an online course, or an instructor-led course. A chain of certifications is linked by making each the prerequisite of the next.
5. **Set availability.** The LMS administrator sets who can view and request the certification from the availability drop-down list, with the option to include subordinates. Availability can combine organizational units and groups, and a new group can be created from the Create New Group link.

### Stage 2: Framework

6. **Build the sections.** The LMS administrator creates the sections with the Add Section icon, and adds child sections from the Add Items drop-down list where the design needs them.
7. **Set section credits.** The LMS administrator enters the Min and Max values under Credits Required for each section. The maximum lets the framework offer more training than the minimum. A section passes when the learner collects its minimum, and the certification completes only when every section passes.
8. **Add the items and their credits.** The LMS administrator adds the learning objects that earn credits and enters the credits for each. The passing rule for each item is set on the item itself, not in the certification.

For example, a section may need a minimum of 5 and a maximum of 10 credits, and one exam in it may yield 5 credits. Passing that exam then passes the section.

### Stage 3: Scheduling

Scheduling, with the framework, is the core of the certification. It sets the periods in which learners collect credits and the validity, which is when a new certification falls due.

9. **Choose the type.** The LMS administrator chooses one of 4 types.

| Type | Behavior |
|---|---|
| One Time Only | A single certification with no renewal. |
| Fixed Date | Renewal falls on the same date each year. |
| Relative | An initial certification, then renewal periods based on the date the learner first certified. |
| Relative with Rolling Period | Each renewal period begins as soon as the learner certifies. |

10. **Define the initial period.** The LMS administrator selects the sections for the period, enters the credits required, and sets the due date and the expiration date. A learner who does not collect the credits by the due date becomes Past Due. Between the due date and the expiration date a Past Due learner can still certify, so this works as a grace period. After the expiration date the status becomes Expired, and certifying then needs a completion approval unless the period's expired period verification option is cleared. An initial period may have no due date and no expiration date, so that learners can take the exam at any time.
11. **Define the renewal period.** The LMS administrator selects the sections for renewal, enters the credits required, and sets the time to complete and the time to expiry. Renewal may reuse the initial sections when the content is kept current. For example, a renewal may give learners 24 months to stay certified and close the exam for that period after 30 months.
12. **Set the recurrence rule.** The single renewal period on the page stands for a series of renewals. The LMS administrator sets the recurrence rule and when it terminates, to define how many renewal periods the certification has. Cornerstone supports only one recurring renewal period.

### Stage 4: Emails

13. **Choose the email settings.** The email settings control how much Cornerstone writes to learners and certification owners. The LMS administrator keeps System Defaults, which usually suffice, or selects Custom Emails to change them for this certification. No Emails stops every certification email.

### Stage 5: Confirm

14. **Review the configuration.** The LMS administrator reviews the summary on the Confirm step and goes back to change any stage from the left navigation if needed.
15. **Save.** The LMS administrator selects Save. Cornerstone creates version 1.0. The Status column in Certification Administration controls whether the certification is active.

### Change a saved certification

16. **Watch for a version change.** Once the certification is assigned to a learner, only the General step and the period titles can change. Cornerstone creates a new version only when the change affects learners, and earlier versions appear under a plus icon in Certification Administration.
17. **Decide who gets the new version.** When a change creates a new version, the versioning selection page offers 3 choices: all users, including those in an affected period; only users not in an affected period, with the change reaching others in their next period; or only users not yet registered. The LMS administrator chooses with the certification owner.

### What the learner sees

A certification is not a learning object. The learner sees the certification details and each period with its required credits and the learning attached to it. For example, an initial period with no due date may require 5 credits. A renewal period that starts as soon as the initial period completes may require another 5 credits within 30 months.

## Checks

- The sections and credits match the design and every section can reach its minimum.
- The initial and renewal periods name the right sections and credits.
- The recurrence rule produces the intended number of renewals.
- The certification is active only when it is ready.

## Adapt for the organization

| Placeholder | What to put there |
|---|---|
| none | This overview uses no organization-specific values. CS-13 lists the placeholders for the full build. |

## Currency check

- The menu path changed to Admin > Tools > Learning > Catalog Management > Certifications, and stage 5 is now named Confirm to match the screen.
- The certification-wide flags now carry their current screen names, and the permissions Certification - Manage and Certification - Owner are named.
- Contact Information now takes one main contact, not several, and the Title and Description limits were added.
- Expired periods, the single recurring renewal period, and the email choices were updated to the current help.
- Editing after assignment is now limited to the General step and period titles, and the 3 versioning choices replace the former 2.
- Nothing in this overview remained unverified against the help.

## Sources

Cornerstone OnDemand help, checked on 2026-12-10, all pages last published 2026-12-07:

- Certification Administration, https://help.csod.com/help/csod_0/Content/Certifications_and_Forms/Certifications_2/Certification_Administration.htm
- Certification - Create/Edit, https://help.csod.com/help/csod_0/Content/Certifications_and_Forms/Certifications_2/Create_Certification/Create_Certification.htm
- Certification - Create - Step 1 - General, https://help.csod.com/help/csod_0/Content/Certifications_and_Forms/Certifications_2/Create_Certification/Create_Certification_General.htm
- Certification - Create - Step 2 - Framework, https://help.csod.com/help/csod_0/Content/Certifications_and_Forms/Certifications_2/Create_Certification/Create_Certification_Framework.htm
- Certification - Create - Step 3 - Scheduling, https://help.csod.com/help/csod_0/Content/Certifications_and_Forms/Certifications_2/Create_Certification/Create_Certification_Scheduling.htm
- Certification - Create - Scheduling - Relative, https://help.csod.com/help/csod_0/Content/Certifications_and_Forms/Certifications_2/Create_Certification/Certification_-_Create_-_Scheduling_-_Relative.htm
- Certification - Create - Step 4 - Emails, https://help.csod.com/help/csod_0/Content/Certifications_and_Forms/Certifications_2/Create_Certification/Create_Certification_Emails.htm
- Certification - Create - Step 5 - Confirm, https://help.csod.com/help/csod_0/Content/Certifications_and_Forms/Certifications_2/Create_Certification/Create_Certification_Confirm.htm
- Certification Versioning, https://help.csod.com/help/csod_0/Content/Certifications_and_Forms/Certifications_2/Certification_Versioning.htm
- Certification Versioning Selection Page, https://help.csod.com/help/csod_0/Content/Certifications_and_Forms/Certifications_2/Certification_Versioning_Selection_Page.htm

## Related boilerplates

CS-13 Certifications; CS-11 Tests and quizzes; CS-15 Proctored exams; CS-18 Set availability on a learning object.
