---
type: task
id: CS-08
title: Create, maintain, and re-version curricula
kind: Job aid (Cornerstone)
system: Cornerstone OnDemand
version: 0.1 boilerplate
review-by: 2027-06-10
source: Former job aids, checked against Cornerstone public help 2026-12-10
---

# Create, maintain, and re-version curricula

This job aid guides the LMS administrator through creating a curriculum in Cornerstone, building its structure, and pushing a new version to learners.

Boilerplate: adapt the placeholders in angle brackets for the organization. Cornerstone screens and menu paths change between releases; confirm each path in the current release before relying on it.

## Purpose

A curriculum is a defined group of learning objects (LOs) that acts as a single LO. It can contain events, online classes, tests, materials, videos, notes, and administrator-defined action steps or free-form items. Learners search for and request it as one item, managers assign and approve it as one item, and administrators track and report on it as one item. This job aid covers the general fields, prerequisites, availability, pricing, structure, catalog metadata, training hours, and re-versioning.

## Who uses this

| Role | Responsibility |
|---|---|
| LMS administrator | Creates and edits the curriculum, builds its structure, and re-versions it. |
| Catalog owner | Is named in the Owner field; approves structure changes that affect learners. |
| Course owner | Supplies the title, description, audience, and the list of LOs. |
| Competency curator | Maps the curriculum to competencies in the competency bank. |

## Before you start

- The LMS administrator holds Curricula Admin - Manage, Curricula Version - Manage, and Course Catalog - Update, all in the Learning - Administration category. A curriculum owner with only the Curriculum Owner permission can edit just the curricula they own.
- Where the organization has turned on the Content Manager, a curriculum can also be created there; this job aid follows Curricula Administration.
- A unique course number with the <curriculum code> is reserved in the <course number list>. See CS-20.
- Every LO to include is active. Cornerstone adds only active LOs to a structure.
- The organization has decided its availability groups, pricing rule, and custom fields. See CS-18.
- The LMS administrator knows which <downstream tool> integrations read curriculum data, such as offer tools, storefronts, and deep link tools. A change to a live curriculum can break searches, links, and historical tracking there.
- Nesting is limited. A curriculum can contain another curriculum, but more than 2 levels is not recommended. Adding a curriculum to another copies its structure in as a section. Later changes to the added curriculum do not flow into the receiving one; the LMS administrator updates both by hand.
- A subscription curriculum follows the same steps with extra settings. See CS-09 and CS-10.

## Steps

### General

1. **Open curricula.** The LMS administrator selects **Admin > Tools > Learning > Catalog Management > Curricula** and then **Create a New Curriculum**. The steps are General, Availability, Emails, Pricing, Training Units (where enabled), and Structure.
2. **Complete the standard fields.** The LMS administrator enters the fields below.

| Field | What to enter | Required |
|---|---|---|
| Title | The curriculum title followed by a vertical bar and the course number, in the form <Curriculum title> &#124; <example curriculum number>, up to 500 characters. Follow the title conventions in CS-05 step 40. | Yes |
| Keywords | Free-text search terms, up to 1000 characters. | No |
| Description | The description as plain text, not as a link. Cornerstone limits it to 5000 characters, including any HTML tags. | Yes (default; set the organization's own rule) |
| Available Languages | Each language of the curriculum. | Yes |
| Default Language | The portal default language. | Set by the portal |
| Vendor | The <internal provider name>. After publishing, Cornerstone does not allow the vendor to change; the help does not describe this rule, so confirm in the current release. A wrong vendor means recreating the curriculum and deactivating the faulty one. | Yes |
| Owners | Every person responsible, for example the catalog owner, the subject matter expert (SME), and contributors. Cornerstone requires at least one. This list is separate from the single Owner custom field. | Yes |
| Subject | Exactly one child subject, not a top-level parent. Search by keyword or expand the tree, then select the subject. It must agree with the <content owner unit field>. | Yes |

   A change to the title also changes the title on every learner transcript, so printed completion certificates no longer match.

3. **Complete the organization's custom fields.** The table lists the kinds of custom field the source portal used; the organization replaces them with its own.

| Field | What to enter | Required |
|---|---|---|
| <offer breakout field> | Whether the <offer tool> prices the curriculum as one item or splits it into its courses. When the curriculum is one item, the offer uses the curriculum price and the <cost field>. | <yes or no> |
| <subscription eligible field> | Yes only when the curriculum itself is sold as a subscription (default no). See CS-09. | <yes or no> |
| <export control field> | Whether the training is subject to export controls, using the organization's <export control classification values>. | <yes or no> |
| <content rights owner field> | The owner of the intellectual property rights. | <yes or no> |
| <portfolio flag field> | Whether the curriculum is managed in the portfolio. Yes enables the portfolio fields below. | <yes or no> |
| <course readiness date field> | The date the curriculum is planned to be ready. | No |
| <delivery strategy field> | Asynchronous only when every contained course is asynchronous. | <yes or no> |
| <intended audience field> | Each audience that applies, for example employee, customer, or partner. | <yes or no> |
| <remote lab field> | Not applicable, for most curricula. | No |
| <portfolio status field> | Planning, development, active, or inactive. An inactive curriculum also has Active cleared. | <yes or no> |
| <portfolio priority field> | Focus, non-focus, or not applicable. | No |
| Course Number | Only the course number. It must be unique. | Yes |
| <minor version field> | The version in the form 1.0. | Yes |
| <discontinued from field> | The date after which the curriculum is no longer offered. | No |
| <billing code field> | The billing or cost code from the <billing code list>. Where a cost code field also exists, it matches. | <yes or no> |
| <course level field> | Awareness, standard, advanced, or expert. | <yes or no> |
| <content owner unit field> | The unit responsible for the content, agreeing with the subject under the <subject and owner unit rule>. | <yes or no> |
| <product release field> | The product release covered, where one applies. | No |
| Owner | The responsible catalog owner, not the person creating the curriculum. Record the SME in the comments when different. | Yes |
| <cost field> | The cost, when the curriculum is not priced by its parts. | No |
| Comments/Notes | A dated entry for each change. | Recommended |

4. **Set the curriculum player.** The LMS administrator selects Curriculum Player 2.0, which shows learners a progress meter. The other choices are the Training Details Page and the legacy Curriculum Player, which is deprecated; Curriculum Player 2.0 is the default from the July 2026 release. Where the curriculum has no required training, the LMS administrator uses the Training Details Page. A curriculum with no required training moves to completed as soon as the learner registers.

### Prerequisites

5. **Add a prerequisite option.** Where the curriculum has prerequisites, the LMS administrator selects **Add New Option**, searches in the Select Training window, and adds each course. A curriculum has at most 10 options of 50 items each. The help states that completing one item within an option satisfies it, while the former guide required every course in the option; confirm in the current release.
6. **Add alternatives.** Where the learner may complete one set or another, the LMS administrator selects **Add New Option** again for each alternative. The learner meets the prerequisite by satisfying any one option.

### Availability

7. **Add availability by group.** The LMS administrator selects **Group**, selects the search icon, selects the add icon next to each group, and selects **Done**. The page refreshes.
8. **Set the three boxes.** The LMS administrator checks the boxes for each group. A typical pattern follows; the organization sets its own. See CS-18.

| Intended audience | Availability group | Pre-Approved | Register Upon Approval |
|---|---|---|---|
| Employees | <internal employee availability group> | Selected (default) | Selected |
| Non-employee workers | <internal non-employee availability group> | Cleared, so the line manager approves | Selected |
| External learners | <all external learners availability group> | Selected | Selected |

   Include Subordinates stays selected for every row.

### Emails

9. **Set emails.** The LMS administrator leaves the system default emails unless the organization uses a custom set for the curriculum.

### Pricing

10. **Use curriculum pricing.** The LMS administrator selects Curriculum Price rather than Incremental Pricing; the help does not say which is the default. Curriculum pricing cannot be edited later in the Course Catalog. The LMS administrator calculates the price as the sum of the prices of the LOs in the structure, adding a price for videos and other LOs without their own price at <price per hour> (default; set the organization's own rule).
11. **Set the currency before the price.** The LMS administrator changes the currency to <default currency> and confirms the message. The currency must change before the price is entered. Otherwise Cornerstone converts the price already entered, and the stored price is wrong.
12. **Set the pricing options.** The LMS administrator enters the price, leaves Override user's OU currency cleared, and leaves Active Pricing selected. OU stands for organizational unit.
13. **Add extra discount rows.** Where the organization applies employee and country discounts automatically, the automation runs after the curriculum is saved with a price above zero. See CS-36. Where the curriculum is available to channel partners, the LMS administrator adds the partner row by hand. The LMS administrator scrolls to **Create Pricing LOS by OU Rules**, selects the search icon, selects **Learner Type**, searches for <channel partner learner type>, selects the add icon, and selects **Done**. The LMS administrator sets the row currency to <default currency> and Display to Do Not Display Price.

### Training units

14. **Leave training units as defaulted.** The LMS administrator selects the next-tab arrow to open the structure.

### Structure

15. **Set recurrence.** The LMS administrator selects the first Recurrence box, Allow this training to be assigned to the same user more than once, which allows the curriculum to be assigned to the same user more than once. This supports learning assignments and moves users to a new version when the structure changes. The LMS administrator leaves the other 2 boxes cleared. Allow users to request this training more than once must stay cleared: a learner who re-registers for a completed curriculum loses every course completion inside it.
16. **Add sections.** The LMS administrator opens the Add Item drop-down, selects **Add Section**, names it, and selects **Save**. Sections are optional, but separate sections for required and optional training are recommended. The Curriculum Player shows at most 3 levels of sections.
17. **Add training.** The LMS administrator opens the Add Item drop-down in the section, selects **Add Training**, and adds each LO in the Select Training window. Notes and forms, also in Add Item, need a curriculum player. After each LO, Cornerstone offers the options below.

| Option | What to enter | Required |
|---|---|---|
| Pay Upfront | Requires the user to pay, or start the chargeback, before registering for or launching the curriculum. When it is cleared, each LO is paid when the learner registers for it. With curriculum pricing, Cornerstone selects it and does not allow it to change. | Set by pricing |
| Pre-Approved | Exempts users from approval for LOs in the curriculum once the curriculum itself is approved. It overrides the approval settings of the individual LOs. | As needed |
| Auto-Register | Cleared. When selected, Cornerstone registers the user in every LO on registration, including optional ones. It is available only with Pay Upfront and Pre-Approved. | Yes |
| Auto-Launch | Cleared. It applies only to online courses, quick courses, and tests. | Yes |

18. **Set the sequence.** The LMS administrator enters numbers next to sections and LOs to enforce the order. Sequential numbers force a set order, and equal numbers let learners take items in any order.
19. **Avoid circular references when nesting.** Where the LMS administrator adds an existing curriculum, Cornerstone adds its structure as one or more sections. The added structure must not require training in an order the new structure does not allow. Otherwise learners reach a Pending Prior Training status that blocks them although earlier items look complete.
20. **Set the number required in each section.** Cornerstone sets the number required in a section to the number of LOs in it. The LMS administrator selects the edit icon on the section line to change it.
21. **Save the structure.** The LMS administrator selects **Save**. Where users are already registered, Cornerstone saves a changed structure as a new version and opens the re-version pages. See steps 31 to 38. Changes on the General, Availability, Emails, and Pricing steps do not create a new version. A deep link does not move to the new version, so the LMS administrator updates every deep link to the curriculum after a re-version.

### Curricula published before their content is ready

22. **Publish an early curriculum, when needed.** Where an offer process needs a curriculum to be active before its LOs exist, the LMS administrator follows these defaults; the organization sets its own.

   - Keep the <portfolio status field> at development until every LO is available.
   - Add a note object for each missing LO, telling the learner when it is planned.
   - Make the title, description, subject, price, and duration as close to final as possible.
   - Keep the curriculum out of learner storefronts and do not share its deep link until it is ready.
   - Add a required <completion blocker item> at the end of the structure, so that no learner completes an empty curriculum. Remove it, and set the status to active, when the LOs are available.

### Complete the metadata in the course catalog

23. **Open the course catalog record.** The LMS administrator opens **Admin > Tools > Learning > Catalog Management > Course Catalog**, searches for the curriculum, and selects **Edit**. The general and subject fields repeat steps 2 and 3.
24. **Skip skills.** The LMS administrator leaves Skills empty unless the organization uses them.
25. **Leave competencies empty.** The LMS administrator does not map competencies on the curriculum record. Competency curators map LOs under **Admin > Tools > Performance Management > Competency Bank** with a minimum and maximum level. See CS-05 steps 38 and 39.
26. **Set an acknowledgement, when needed.** The LMS administrator may add an acknowledgement. When it is required, the curriculum does not complete until the learner acknowledges.
27. **Leave approval workflow as defaulted.** The LMS administrator does not change it unless the organization uses it.
28. **Add recommendations.** The LMS administrator may select **Add Recommended Course** and add courses from the search results. They show in the cart only when Exclude from Course Recommendations is cleared on the General tab. They also show in the details pop-up for users without the Assign Training permission.
29. **Set evaluations.** The organization uses <rating method> for reaction feedback on curricula (default; set the organization's own rule). Where the course owner requests a knowledge (level 2) evaluation, the LMS administrator selects the search icon, selects the scored or knowledge type, and selects the add icon next to the evaluation. The LMS administrator selects Active, Required, and Include Pre-Training as appropriate, and selects **Save**.
30. **Check the training hours.** Cornerstone calculates the curriculum training hours as the sum of the hours of every LO in the structure, required or optional. Notes, forms, and postings add no hours, although they take time. The LMS administrator may overwrite the total under **Admin > Tools > Learning > Catalog Management > Course Catalog**, then the curriculum title, then Training Hours. Any later structure change replaces the manual value with a new calculation.

### Re-version the curriculum

When the structure changes and users are registered, Cornerstone saves a new version and shows 2 pages after the structure is saved: the re-version options page and the confirm page.

31. **Set the version.** The LMS administrator leaves Version at All Versions, so that learners in every version who are not started or in progress receive the new one. To inspect one version, the LMS administrator selects it in the drop-down list and selects **Update User List**.
32. **Set the status.** The LMS administrator leaves Status at Not Started and In Progress. Not Started includes users pending prior training or not yet activated. In-progress users may see their percentage complete rise or fall, depending on the change.
33. **Leave Completed cleared.** Completed also covers Completed Equivalent and Exempt. When it is selected, learners who completed any earlier version lose that completion and every course completion in the curriculum path. They then have to activate the courses again. A decision to select it is agreed with the <LMS administrator lead>; otherwise the LMS administrator selects **Cancel**.
34. **Set who receives it.** The LMS administrator leaves Assign To at Users with Previous Version(s) on Transcript. Users Assigned by Learning Assignment applies only when a dynamic learning assignment assigns the curriculum. Define by OU applies only when the version is for one OU. Either choice is agreed with the <LMS administrator lead>.
35. **Review the users.** After any change, the LMS administrator selects **Update User List**. The results list every user who meets the criteria. The LMS administrator may use Uncheck All or Check All and the box next to each name to include or exclude users, then selects **Next**.
36. **Keep progress.** On the confirm page, the LMS administrator leaves Effective Date at Immediately, or sets an Assign On date that applies at 12:00 AM UTC, and leaves Allow users to maintain progress at Yes. No resets every LO in the curriculum path to Not Started, so learners repeat everything. That choice is agreed with the <LMS administrator lead> first.
37. **Record the change.** The LMS administrator enters a short comment on the change, up to 250 characters, for example the LO added or removed.
38. **Save.** The LMS administrator selects **Save**. Cornerstone processes the new version, and learners see it on their transcripts.

### Push a version that learners did not receive

39. **Find the learners.** The LMS administrator opens the curriculum administration page, finds the curriculum, and selects the View Users icon. The list shows every user assigned any version, active or inactive, in any status.
40. **Push the version.** The LMS administrator selects the users and selects **Modify Version of Selected Users**. Users can only move to a later version. The re-version pages open, and the LMS administrator follows steps 31 to 38.

## Checks

- The title and course number carry the reserved number and the <curriculum code>, and the course number is unique.
- The description is plain text within 5000 characters, and exactly one child subject is set.
- Every LO in the structure is active, and required and optional items sit in separate sections.
- The first Recurrence box is selected and the other 2 are cleared.
- Auto-Register and Auto-Launch are cleared.
- The currency was set before the price, and the price follows the organization's rule.
- No competency is mapped on the curriculum record.
- After a re-version, learners in progress show the new version and completed learners keep their completions.

## Adapt for the organization

| Placeholder | What to put there |
|---|---|
| <curriculum code> | The course number code for curricula. |
| <course number list> | The register where course numbers are reserved. |
| <downstream tool> | Each tool that reads curriculum data from Cornerstone. |
| <Curriculum title> | The curriculum title written to the title conventions. |
| <example curriculum number> | An example of the organization's curriculum number. |
| <internal provider name> | The vendor or provider record for the organization's own training. |
| <content owner unit field> | The custom field for the unit that owns the content. |
| <offer breakout field> | The custom field that controls how the offer tool prices the curriculum. |
| <offer tool> | The tool used to build training offers. |
| <cost field> | The custom field for the curriculum cost. |
| <subscription eligible field> | The custom field that marks a curriculum for subscription sale. |
| <export control field> | The custom field for export control status. |
| <export control classification values> | The classification values approved by trade compliance. |
| <content rights owner field> | The custom field for the owner of the intellectual property rights. |
| <portfolio flag field> | The custom field that marks portfolio management. |
| <course readiness date field> | The custom field for the planned ready date. |
| <delivery strategy field> | The custom field for delivery mode. |
| <intended audience field> | The custom field for audiences. |
| <remote lab field> | The custom field for remote lab access. |
| <portfolio status field> | The custom field for the status lifecycle. |
| <portfolio priority field> | The custom field for strategic priority. |
| <minor version field> | The custom field for the version. |
| <discontinued from field> | The custom field for the discontinue date. |
| <billing code field> | The custom field for the billing or cost code. |
| <billing code list> | The approved list of billing or cost codes. |
| <course level field> | The custom field for course depth. |
| <subject and owner unit rule> | The table that says which subjects each owner unit may use. |
| <product release field> | The custom field for the product release. |
| <internal employee availability group> | The availability group for employees. |
| <internal non-employee availability group> | The availability group for contractors and temporary workers. |
| <all external learners availability group> | The availability group for every type of external learner. |
| <price per hour> | The price per hour for LOs without their own price. |
| <default currency> | The currency the organization prices in. |
| <channel partner learner type> | The learner type for channel partners. |
| <completion blocker item> | An LO that can never be completed, used to hold an early curriculum open. |
| <rating method> | The method used for reaction feedback, for example star ratings. |
| <LMS administrator lead> | The person or role who approves high-impact catalog changes. |

## Currency check

- Menu paths now start at Admin > Tools, the create button is Create a New Curriculum, and permissions are named from the help.
- The curriculum player choice now offers the Training Details Page, the deprecated legacy player, and Curriculum Player 2.0, the default since the July 2026 release.
- Prerequisite entry now uses the Select Training window with limits of 10 options and 50 items; whether every course in one option is required could not be confirmed.
- The help names no default between curriculum and incremental pricing, so the former statement that curriculum pricing is the default was removed.
- The earlier claim that a new version gets a new deep link is reversed: the deep link stays on the old version and must be updated.
- Re-version labels are updated (Users Assigned by Learning Assignment, Yes or No for progress, Effective Date, 250-character comment), and the users page is opened with View Users.
- Not verified: the rule that the vendor cannot change after publishing, and the currency conversion behavior on the Pricing step.

## Sources

Cornerstone OnDemand help, checked on 2026-12-10; every page below was last published 2026-12-07:

- Curricula Administration, https://help.csod.com/help/csod_0/Content/Catalog/Curriculua_Administration/Curricula_Administration_Overview.htm
- Curriculum - Create, https://help.csod.com/help/csod_0/Content/Catalog/Curriculua_Administration/Create_Curriculum/Curriculum_-_Create.htm
- Curriculum - Create - Step 1 - General, https://help.csod.com/help/csod_0/Content/Catalog/Curriculua_Administration/Create_Curriculum/Curriculum_-_Create_-_Step_1_-_General.htm
- Curriculum - Create - Step 1 - General - Prerequisites, https://help.csod.com/help/csod_0/Content/Catalog/Curriculua_Administration/Create_Curriculum/Curriculum_-_Create_-_Step_1_-_General_-_Prerequisites.htm
- Curriculum - Create - Step 2 - Availability, https://help.csod.com/help/csod_0/Content/Catalog/Curriculua_Administration/Create_Curriculum/Curriculum_-_Create_-_Step_2_-_Availability.htm
- Curriculum - Create - Step 4 - Pricing, https://help.csod.com/help/csod_0/Content/Catalog/Curriculua_Administration/Create_Curriculum/Curriculum_-_Create_-_Step_4_-_Pricing.htm
- Curriculum - Create - Step 6 - Structure, https://help.csod.com/help/csod_0/Content/Catalog/Curriculua_Administration/Create_Curriculum/Curriculum_-_Create_-_Step_6_-_Structure.htm
- Curriculum - Reversion Overview, https://help.csod.com/help/csod_0/Content/Catalog/Curriculua_Administration/Curriculum_-_Reversion_Overview.htm
- Curriculum - Reversion - Reversion Options, https://help.csod.com/help/csod_0/Content/Catalog/Curriculua_Administration/Curriculum_-_Reversion_-_Reversion_Options.htm
- Curriculum - Reversion - Confirm, https://help.csod.com/help/csod_0/Content/Catalog/Curriculua_Administration/Curriculum_-_Reversion_-_Confirm.htm
- Curriculum - Manage Enrolled Users, https://help.csod.com/help/csod_0/Content/Catalog/Curriculua_Administration/Curriculum_-_Manage_Enrolled_Users.htm
- Content Manager - Create Curriculum, https://help.csod.com/help/csod_0/Content/Content_Manager/Curriculum/Content_Manager_-_Create_Curriculum.htm
- Course Catalog - General, https://help.csod.com/help/csod_0/Content/Catalog/Course_Catalog/Course_Catalog_-_General.htm
- Competency Bank - Overview, https://help.csod.com/help/csod_0/Content/Performance/Competency_Model/Competency_Bank.htm

## Related boilerplates

CS-05 Create and maintain instructor-led events; CS-09 Subscription curricula; CS-10 Subscription curricula short steps; CS-16 Create programs and cohorts; CS-18 Set availability on a learning object; CS-19 Create training deep links; CS-20 Reserve a course number; CS-27 Learning assignments; CS-36 Pricing by organization unit.
