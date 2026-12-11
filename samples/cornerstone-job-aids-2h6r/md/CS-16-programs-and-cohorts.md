---
type: task
id: CS-16
title: Create programs and cohorts
kind: Job aid (Cornerstone)
system: Cornerstone OnDemand
version: 0.1 boilerplate
review-by: 2027-06-10
source: Former job aids, checked against Cornerstone public help 2026-12-10
---

# Create programs and cohorts

This job aid guides the LMS administrator through creating a program in Cornerstone and then creating cohorts from it.

Boilerplate: adapt the placeholders in angle brackets for the organization. Cornerstone screens and menu paths change between releases; confirm each path in the current release before relying on it.

## Purpose

Program and cohort learning objects (LOs) join the structure of a curriculum with the social features of a community, so that a group of learners completes training together. A cohort is a curriculum combined with a community: learners work through the structure and collaborate with others in the same cohort. A program is the template for its cohorts, and each cohort has its own dates and enrollments. This job aid covers the program fields, availability, structure, community template, cohort defaults, catalog metadata, cohort creation, and deep links.

## Who uses this

| Role | Responsibility |
|---|---|
| LMS administrator | Creates the program and its cohorts and completes the catalog metadata. |
| Catalog owner | Is named in the Owner field. |
| Course owner | Supplies the title, description, audience, structure, and facilitator. |
| Facilitator | Leads the cohort and moderates its community; must exist as an instructor record. |
| Competency curator | Maps the program to competencies in the competency bank. |

## Before you start

- The LMS administrator holds Social Learning Programs - Manage and Edit, Social Learning Cohorts - Manage and Edit, and Course Catalog - Update, all in the Learning - Administration category. Selecting instructors needs Social Learning Programs - View Instructors; the approval workflows in the cohort defaults need LO Required Approvals - Manage and LO Completion Approvals - Manage.
- A unique course number with the <program code> is reserved in the <course number list>. See CS-20.
- Every LO for the structure is active.
- The facilitator and any instructors exist as instructor records. See CS-35.
- Programs and cohorts are created under Admin > Tools > Learning > Catalog Management > Programs and Cohorts, or from the Learning Admin Console through Create > Program. They can also be edited under Admin > Tools > Learning > Catalog Management > Course Catalog, where the fields are almost the same. Training Hours and the thumbnail image are set only in the course catalog.
- A program has 5 steps: General, Availability, Structure, Community, and Cohort Defaults. Required fields must be completed before Cornerstone moves to the next step.

## Steps

### Create the program

1. **Start a new program.** The LMS administrator opens Admin > Tools > Learning > Catalog Management > Programs and Cohorts and selects the Create New Program link.

### General

2. **Complete the standard fields.** The LMS administrator enters the fields below.

| Field | What to enter | Required |
|---|---|---|
| Program Name | The program title followed by a vertical bar and the course number, in the form <Program title> &#124; <example program number>. Follow the title conventions in CS-05 step 40. The field accepts 500 characters. | Yes |
| Course Number | The same course number as in the name. Confirm in the current release where this field appears; the program General step in the help does not list it. | Yes |
| Vendor | The <internal provider name>, chosen with the Select icon. The former guide states that the vendor cannot change after publishing, so a wrong vendor means recreating the program and deactivating the faulty one; confirm in the current release. | Yes |
| Description | The description as plain text, not as a link to another page. The field accepts 3,500 characters. | Yes |
| Available Languages | Each language in which cohorts run. Add a language only when cohorts are offered in it. | Yes |
| Default Language | The portal default language. | Set by the portal |
| Owners | Every person responsible, for example the catalog owner, the subject matter expert (SME), and contributors, added with the Add Owner link. Owners moderate every cohort community. At least one owner is required. This list is separate from the single Owner custom field. | Yes |
| Options: Active | Selected, to make the program active. Setting a program inactive also sets all its cohorts inactive. | Yes |
| Subjects | Exactly one subject, added with the Add Subject link (default; set the organization's own rule). Cornerstone allows several. It must agree with the <content owner unit field>. | Yes |
| Keywords | Free-text search terms. | No |

3. **Complete the organization's custom fields.** The table lists the kinds of custom field the source portal used; the organization replaces them with its own.

| Field | What to enter | Required |
|---|---|---|
| <billing code field> | The billing or cost code from the <billing code list>. | <yes or no> |
| <course level field> | Awareness, standard, advanced, or expert. | <yes or no> |
| <content owner unit field> | The unit responsible for the content, agreeing with the subject under the <subject and owner unit rule>. | <yes or no> |
| Owner | The responsible catalog owner, not the person creating the program. Record the SME in the comments when different. | Yes |
| Comments/Notes | A dated entry for each change. | Recommended |

4. **Go to the Availability step.** The LMS administrator selects Next.

### Availability

5. **Understand what availability controls.** Availability decides which users can find and register for the program in Global Search, Browse for Training, Learner Home, and Learning Search. A program with no availability cannot be found independently. Availability is set by group, not by division or learner type, except for a single customer (default; set the organization's own rule). See CS-18.
6. **Add availability by group.** The LMS administrator selects Group in the Select Criteria drop-down list, selects the Select icon, and adds each group. A Create New Group link is also available.
7. **Set the three boxes.** The LMS administrator checks the boxes for each group against the organization's table. A typical pattern follows.

| Intended audience | Availability group | Pre-Approved | Register Upon Approval |
|---|---|---|---|
| Employees | <internal employee availability group> | Selected | Selected |
| Non-employee workers | <internal non-employee availability group> | Cleared, so the line manager approves | Selected |
| All external learners | <all external learners availability group> | Selected | Selected |
| Customers | <customer availability group> | Selected | Selected |
| Channel partners | <channel partner availability group> | Selected | Selected |
| External subcontractors | <external subcontractor availability group> | Selected | Selected |
| Other external learner types | <other external availability group> | Selected | Selected |
| Service partners | <service partner availability group> | Selected | Selected |

   Include Subordinates stays selected for every row. The non-employee group is added only when the course owner asks for it. A Training Request Form drop-down list on the same step attaches a request form, where the organization uses one.

8. **Add availability for one customer, when needed.** The LMS administrator selects Division in the Select Criteria drop-down list, selects the Select icon, and finds the external organization record by name, identifier, or owner, or by paging. The LMS administrator adds it and then checks the three boxes. The Division option depends on the organizational unit types of the portal; confirm it in the current release.

### Structure

9. **Build the structure.** The LMS administrator adds sections and active LOs with the Add Section and Add Training icons, and notes with Add Note, as for a curriculum. The Edit icon on a section sets how many of its items are required. Separate sections for required and optional items are recommended. See CS-08 steps 16 to 20.
10. **Set the sequence.** Each section and LO has a sequence value, saved with Update Sequence. Sequential numbers force a set order, and equal numbers let learners take items in any order. The display order is separate and is set by dragging items. Due dates in a program are fixed dates only. Item options are Pre-Approve, Auto-Register, which needs Pre-Approve, and Auto-Launch, which needs Auto-Register.

### Community

11. **Associate a community template.** The LMS administrator selects an existing community template with the Select icon, or opens the Create New Community Template link, which opens a new window. The Remove icon detaches a template. A community template holds default content: a banner, an HTML widget, topics, and postings. When a cohort is created, Cornerstone copies the template into a new cohort community, so each cohort has its own space.

### Cohort defaults

12. **Complete the cohort defaults.** Values entered here apply to each new cohort.

| Field | What to enter | Required |
|---|---|---|
| Registration Deadline | Leave blank. When set, it is a number of hours, days, weeks, or months before or after the cohort start. Administrators can still proxy enroll after it passes. | No |
| Minimum Registration | The smallest cohort that runs, for example <minimum class size>. | Yes |
| Maximum Registration | The largest cohort, for example <maximum class size>. Theory-based programs may allow more. Both registration fields default to 0, and a maximum of 0 stops all registration. | Yes |
| Billing code, course level, content owner unit, Owner, and Comments/Notes | Copied from the General step after the program is saved once. Check them. The help does not describe this copy; confirm in the current release. | Yes |
| Add Instructors | The facilitator, and any instructors where known. Instructors act as the experts of the cohort community. An inactive instructor must be removed by hand. | Yes |
| Request Form, Required Training Approvals, and Required Completion Approvals | Leave as defaulted unless the program needs a request form or an approval workflow. | No |

13. **Save the program.** The LMS administrator selects Save. Where course codes are enabled in the portal, Cornerstone generates one.

### Complete the metadata in the course catalog

14. **Open the course catalog record.** The LMS administrator opens Admin > Tools > Learning > Catalog Management > Course Catalog, searches for the program, and selects Edit from the Options drop-down menu. The general and subject fields repeat steps 2 and 3, with one addition.
15. **Enter the training hours.** The LMS administrator enters the duration in hours and minutes. Cornerstone treats the field as optional, but it must not be zero or blank (default; set the organization's own rule). A training day counts as <hours per training day> hours (default 7; set the organization's own rule).
16. **Add the thumbnail.** The LMS administrator adds a thumbnail image, where the organization uses one. Cornerstone accepts .bmp, .gif, .jpg, .jpeg, and .png files up to 120 KB, in a 2:1 width to height ratio.
17. **Skip skills.** The LMS administrator leaves Skills empty unless the organization uses them.
18. **Leave competencies empty.** The LMS administrator does not map competencies on the program record. Competency curators map LOs under Admin > Performance > Competency Bank with a minimum and maximum level; confirm this path in the current release. See CS-05 steps 38 and 39.
19. **Set an acknowledgment, when needed.** When the acknowledgment is required, the program does not complete until the learner acknowledges.
20. **Leave approval workflow as defaulted.** The LMS administrator does not change it unless the organization uses it.
21. **Check availability.** The availability repeats steps 5 to 8.

### Create a cohort

22. **Open the cohorts of the program.** The LMS administrator opens Admin > Tools > Learning > Catalog Management > Programs and Cohorts and selects the View Cohorts icon in the Options column of the program.
23. **Start a new cohort.** The LMS administrator selects the Create New Cohort link. The cohort takes its values from the program and has 5 steps: General, Availability, Structure, Community, and Cohort Details.
24. **Name the cohort.** The LMS administrator enters the Cohort Name, which is required, accepts 500 characters, starts from the program name, and also names the cohort community. The name joins the program title, an optional region, an optional sequence number, and the start and end dates in words, separated by underscores. A vertical bar and the program number follow, for example <Program title>_<region>_<sequence>_<start date> to <end date> &#124; <example program number> (default; set the organization's own rule).
25. **Set the dates.** The LMS administrator enters the Start Date, End Date, and Time Zone. Cohort settings can be edited until the end date, and a date in the future cannot be moved into the past.
26. **Set the cohort course number and survey.** The LMS administrator enters a unique cohort course number and sets the survey exclusion where needed. See CS-17. The cohort General step in the help lists no course number field; confirm in the current release.
27. **Save the cohort.** The LMS administrator completes the Cohort Details step and selects Save.

### Deep links

28. **Build a deep link by hand.** The standard deep link menu may not offer programs and cohorts. The LMS administrator takes the training object identifier from a report and builds the link in the form <portal address>/DeepLink/ProcessRedirect.aspx?module=lodetails&lo=<training object identifier>. The LMS administrator tests the link before sharing it. See CS-19.

## Checks

- The program name and course number carry the reserved number and the <program code>.
- The vendor is correct, because it cannot change after publishing.
- Exactly one subject is set, and it agrees with the content owner unit.
- Availability is set, and the three boxes match the organization's table.
- The structure contains only active LOs, and the sequence values give the intended order.
- A community template is associated, so each cohort gets its own community.
- Training hours are set in the course catalog and are not zero.
- Each cohort has a name to the convention, start and end dates, and a unique course number.
- A hand-built deep link opens the correct program or cohort.

## Adapt for the organization

| Placeholder | What to put there |
|---|---|
| <program code> | The course number code for programs. |
| <course number list> | The register where course numbers are reserved. |
| <Program title> | The program title written to the title conventions. |
| <example program number> | An example of the organization's program number. |
| <internal provider name> | The vendor or provider record for the organization's own training. |
| <content owner unit field> | The custom field for the unit that owns the content. |
| <billing code field> | The custom field for the billing or cost code. |
| <billing code list> | The approved list of billing or cost codes. |
| <course level field> | The custom field for course depth. |
| <subject and owner unit rule> | The table that says which subjects each owner unit may use. |
| <internal employee availability group> | The availability group for employees. |
| <internal non-employee availability group> | The availability group for contractors and temporary workers. |
| <all external learners availability group> | The availability group for every type of external learner. |
| <customer availability group> | The availability group for customers. |
| <channel partner availability group> | The availability group for channel partners. |
| <external subcontractor availability group> | The availability group for external subcontractors. |
| <other external availability group> | Any further availability group for another type of external learner. |
| <service partner availability group> | The availability group for service partners. |
| <minimum class size> | The default minimum registration. |
| <maximum class size> | The default maximum registration. |
| <hours per training day> | The hours that count as one training day. |
| <region> | The optional region in a cohort name. |
| <sequence> | The optional sequence number in a cohort name. |
| <start date> and <end date> | The cohort dates written in words. |
| <portal address> | The web address of the organization's Cornerstone portal. |
| <training object identifier> | The identifier of the program or cohort, taken from a report. |

## Currency check

- The menu path is now Admin > Tools > Learning > Catalog Management > Programs and Cohorts, and the 5 program steps and 5 cohort steps were named.
- The permissions are now named, and the Description and Owners rows are now required, with the 500 and 3,500 character limits added.
- Cornerstone now allows several subjects on a program; one subject stays as the organization's default.
- Availability now uses the Select Criteria drop-down list, and structure now separates sequence from display order and lists the item options.
- Cohort defaults now name the registration deadline units, the effect of a maximum of 0, and the request form and approval fields in place of Additional Requirements.
- The cohort list link is now View Cohorts, and cohorts now carry a time zone and an edit window that ends on the end date.
- Not verified in the help: the Course Number fields on programs and cohorts, the vendor lock, copying of custom fields into cohort defaults, the Division option, the competency bank path, the acknowledgment and approval workflow settings, and the hand-built deep link.

## Sources

Cornerstone OnDemand help, checked on 2026-12-10, all pages last published 2026-12-07:

- Programs and Cohorts, https://help.csod.com/help/csod_0/Content/Catalog/Programs_and_Cohorts/Programs_and_Cohorts.htm
- Program - Create/Edit Overview, https://help.csod.com/help/csod_0/Content/Catalog/Programs_and_Cohorts/Program_Create_Edit_Overview.htm
- Program - Create - Step 1 - General, https://help.csod.com/help/csod_0/Content/Catalog/Programs_and_Cohorts/Program_-_Create_-_Step_1_-_General.htm
- Program - Create - Step 2 - Availability, https://help.csod.com/help/csod_0/Content/Catalog/Programs_and_Cohorts/Program_-_Create_-_Step_2_-_Availability.htm
- Program - Create - Step 3 - Structure, https://help.csod.com/help/csod_0/Content/Catalog/Programs_and_Cohorts/Program_-_Create_-_Step_3_-_Structure.htm
- Program - Create - Step 4 - Community, https://help.csod.com/help/csod_0/Content/Catalog/Programs_and_Cohorts/Program_-_Create_-_Step_4_-_Community.htm
- Program - Create - Step 5 - Cohort Defaults, https://help.csod.com/help/csod_0/Content/Catalog/Programs_and_Cohorts/Program_-_Create_-_Step_5_-_Cohort_Defaults.htm
- Cohort - Create/Edit Overview, https://help.csod.com/help/csod_0/Content/Catalog/Programs_and_Cohorts/Cohort_Create_Edit_Overview.htm
- Cohort - Create - Step 1 - General, https://help.csod.com/help/csod_0/Content/Catalog/Programs_and_Cohorts/Cohort_-_Create_-_Step_1_-_General.htm
- Cohort - Create - Step 5 - Cohort Details, https://help.csod.com/help/csod_0/Content/Catalog/Programs_and_Cohorts/Cohort_-_Create_-_Step_5_-_Cohort_Details.htm
- Course Catalog - General, https://help.csod.com/help/csod_0/Content/Catalog/Course_Catalog/Course_Catalog_-_General.htm

## Related boilerplates

CS-05 Create and maintain instructor-led events; CS-08 Create, maintain, and re-version curricula; CS-17 Manage the standard reaction survey for a cohort; CS-18 Set availability on a learning object; CS-19 Create training deep links; CS-20 Reserve a course number; CS-35 Instructor records.
