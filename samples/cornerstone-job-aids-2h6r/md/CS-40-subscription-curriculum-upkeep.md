---
type: task
id: CS-40
title: Monthly upkeep of subscription curricula
kind: Job aid (Cornerstone)
system: Cornerstone OnDemand
version: 0.1 boilerplate
review-by: 2027-06-10
source: Former job aids, checked against Cornerstone public help 2026-12-10
---

# Monthly upkeep of subscription curricula

This job aid guides the learning management system (LMS) administrator through the monthly upkeep of subscription curricula in Cornerstone: removing inactive learning objects, adding new ones, and serving each sale with a group and a pricing row.

Boilerplate: adapt the placeholders in angle brackets for the organization. Cornerstone screens and menu paths change between releases; confirm each path in the current release before relying on it.

## Purpose

A subscription curriculum gives a group of external learners access to a set of online classes and videos until a set date. Its content changes as courses are retired and new ones are published. Without upkeep, learners meet inactive learning objects (LOs) in the structure and miss new courses. CS-09 and CS-10 cover the setup of a subscription curriculum. This job aid covers the recurring work after setup.

## Who uses this

| Role | Part in this job aid |
|---|---|
| LMS administrator | Runs the reports, edits the curriculum structures, and adds the pricing rows. |
| Catalog owner | Owns the subscription curricula listed against their name in the reports and approves structure changes. |
| Course owner | Publishes and retires the online classes and videos that the curricula contain. |
| Sales contact | Reports each sale and supplies the learner list and the subscription term. |

## Before you start

- The LMS administrator holds Curricula Admin - Manage, in the Learning - Administration category, which also covers curriculum pricing, and Group Manage - Create, View, Copy and Edit Group with Group Manage - Manage Group Membership, in the Core Administration category. Curriculum pricing is edited only in Curricula Administration, not in the Course Catalog.
- The latest <learning object report> and <catalog metadata report> are available. If the organization has no such reports, the LMS administrator builds equivalent custom reports. See CS-37 for the fields.
- The LMS administrator knows which owners produce content that belongs in subscription curricula.

## How a subscription works

The organization creates a curriculum and adds a set of online classes, which are self-paced web-based training (WBT), and videos to its structure. The curriculum is sold as a subscription for a fixed period. After each sale, the LMS administrator creates a group for the learners and adds a pricing row for that group on the curriculum. The link expiration sets the end of the subscription. Until that date, learners in the group can launch any training in the curriculum. The current help describes only a Default Link Expiration, counted in days, weeks, months, or years after registration, and a Recurring Subscription setting for renewal.

The subscription curriculum carries these settings, which CS-09 and CS-10 describe in full:

- <subscription eligibility field> is Yes, and <offer breakout field> is No.
- The intended audience is customers and partners, and the curriculum is visible in <offer tool> where the organization uses one.
- Availability is <external availability group>.
- Curriculum pricing is selected, at <subscription list price>.
- The structure holds one required placeholder LO that never completes, so the curriculum never moves to the learner's completed training.

## Steps

### Remove inactive learning objects

1. **Open the report.** The LMS administrator opens the latest <learning object report>.
2. **Find the affected curricula.** On the view that lists curricula with inactive LOs, the LMS administrator filters the inactive LO flag to true and the Owner column to the catalog owner concerned. The Training Title column lists the affected curricula.
3. **Find the inactive items.** On the view that lists inactive LOs in curricula, the LMS administrator filters the issue flag to true and the Curriculum Title column to the affected curricula. The Course Number column lists the inactive LOs.
4. **Open each curriculum.** In Cornerstone, the LMS administrator goes to Admin > Tools > Learning > Catalog Management > Curricula, clicks the Edit icon for each affected curriculum, and opens its Structure step.
5. **Remove the inactive items.** The LMS administrator removes each inactive LO from the structure and selects Save.
6. **Push the new version.** Where learners are assigned or registered, Cornerstone saves the changed structure as a new version and opens Reversion Options. The LMS administrator follows the re-version steps in CS-08 and selects the In Progress and Not Started statuses, so that learners already enrolled receive the new version. Only some Course Catalog settings carry over to a new version, so the administrator checks the rest. Processing takes time; the administrator confirms that the new version is listed first before assigning it.

### Add new learning objects (monthly)

7. **Open the report.** Once a month, the LMS administrator opens the latest <catalog metadata report>.
8. **Filter by owner.** The LMS administrator filters the Owner column to the owners who produce content for subscription curricula.
9. **Filter by type.** The LMS administrator filters the Training Type column to Online Class and Video. A subscription curriculum holds only these types.
10. **Select the new items.** The LMS administrator selects the active items published since the last review that belong in each subscription curriculum.
11. **Add a dated section.** The LMS administrator opens the curriculum structure and adds a new section at the bottom, named with the month, for example New in <month and year>. Learners can then see which courses arrived after they registered.
12. **Add the items.** The LMS administrator selects Add Training from the Add Item drop-down list, selects the new LOs in the Select Training window, and adds them to the section. In the source release, only active LOs could be added; confirm in the current release.
13. **Set the required count.** The LMS administrator clicks the Edit icon of the new section, sets the number of required items to 0, and selects Save. Where learners are registered, the LMS administrator pushes the new version as in step 6.

### Serve a new sale

14. **Receive the request.** After payment is processed, the sales contact sends the LMS administrator the learner list and the subscription term through <enrollment request form>.
15. **Create the group.** The LMS administrator creates a group for the learners of this sale at Admin > Tools > Core Functions > Organizational Units > Manage Organizational Unit Hierarchy, with Group selected. A dynamic group fits where the learners share a defining attribute; a static group lists named users. Depending on its criteria, a group updates at once or overnight, so the administrator waits at least 10 minutes after any change before assigning training to it.
16. **Add the pricing row.** On the Pricing step of the curriculum in Curricula Administration, the LMS administrator adds an OU pricing rule for the group under Active Pricing and sets the end of the subscription. CS-10 lists the fields of the row. The help no longer describes an expiration date on each pricing row, only the Default Link Expiration; confirm in the current release. A learning object accepts at most 120 OU pricing rules, so the administrator ends or removes old rows. A pricing change does not affect learners who already requested or were assigned the curriculum.
17. **Register the learners.** The LMS administrator registers each learner in the curriculum, for example with a standard learning assignment in the Learning Assignment Tool set to Assigned, Approved, and Registered. See CS-27.
18. **Provision the app.** Where the organization offers <mobile learning app>, the LMS administrator provisions an account for each learner.
19. **Send the notification.** When registration is complete, the LMS administrator sends the learners a notification with access instructions, including access to <mobile learning app> where it applies.

### What the learner sees

- The subscription curriculum shows on the learner's active transcript with an expiration date beside its status. Where renewal is allowed, a Renew Subscription option appears after that date.
- The learner can launch any training in the curriculum until that date.
- If the learner searches the catalog and requests training outside the subscription curriculum, Cornerstone asks for payment.

## Checks

- No subscription curriculum lists an inactive LO in the latest <learning object report>.
- Every new online class and video that belongs in a subscription curriculum sits in a dated section with a required count of 0.
- Learners in progress show the newest version of each changed curriculum.
- A learner in a new sale group sees the subscription on the active transcript with the correct expiration date.

## Adapt for the organization

| Placeholder | What to put there |
|---|---|
| <learning object report> | The report that lists learning objects, their status, and the curricula that contain them. |
| <catalog metadata report> | The report that lists catalog items with owner, training type, and status. |
| <subscription eligibility field> | The custom field that flags a curriculum as sellable as a subscription. |
| <offer breakout field> | The custom field that sets whether an offer tool prices the curriculum as one item. |
| <offer tool> | Any system that builds offers or quotes from LMS data. |
| <external availability group> | The availability group that covers all external learner types. |
| <subscription list price> | The catalog list price for subscription curricula. |
| <month and year> | The month in which the section was added. |
| <enrollment request form> | The form the sales contact uses to request subscription enrollment. |
| <mobile learning app> | The mobile app through which learners reach their training, if the organization offers one. |

## Currency check

- Updated the Curricula path and named the curriculum and group permissions with their categories.
- Replaced the Add Training icon with the Add Item drop-down list, and the required count with the section Edit icon.
- Added the Reversion Options statuses, the partial copy of Course Catalog settings, and the processing delay.
- Added the group path, group types, and the 10-minute wait, the 120-rule limit on OU pricing, the Learning Assignment Tool, and the Renew Subscription option.
- Could not verify an expiration date on each pricing row, because the help now describes only the Default Link Expiration, or that only active LOs can be added.
- The reports, custom fields, and sale process are the organization's own and were not audited.

## Sources

Cornerstone OnDemand help, checked on 2026-12-10, all pages last published 2026-12-07:

- Curricula Administration, https://help.csod.com/help/csod_0/Content/Catalog/Curriculua_Administration/Curricula_Administration_Overview.htm
- Curriculum - Edit, https://help.csod.com/help/csod_0/Content/Catalog/Curriculua_Administration/Curriculum_-_Edit.htm
- Curriculum - Reversion Overview, https://help.csod.com/help/csod_0/Content/Catalog/Curriculua_Administration/Curriculum_-_Reversion_Overview.htm
- Curriculum - Create - Step 4 - Pricing, https://help.csod.com/help/csod_0/Content/Catalog/Curriculua_Administration/Create_Curriculum/Curriculum_-_Create_-_Step_4_-_Pricing.htm
- Curriculum - Create - Step 6 - Structure, https://help.csod.com/help/csod_0/Content/Catalog/Curriculua_Administration/Create_Curriculum/Curriculum_-_Create_-_Step_6_-_Structure.htm
- Curriculum Subscriptions Overview, https://help.csod.com/help/csod_0/Content/Catalog/Curriculua_Administration/Curriculum_Subscriptions_Overview.htm
- Group - Create/Edit, https://help.csod.com/help/csod_0/Content/System_Configuration/Organizational_Units/Add_Group.htm
- Group Processing Times, https://help.csod.com/help/csod_0/Content/System_Configuration/Organizational_Units/Group_Processing_Times.htm
- Standard Learning Assignment - Create, https://help.csod.com/help/csod_0/Content/Learning_Assignment_Tool/Learning_Assignment_Use_Cases/Standard_Learning_Assignment_-_Create.htm
- Universal Profile - Transcript Overview, https://help.csod.com/help/csod_0/Content/User/Universal_Profile/Transcript/Universal_Profile_-_Transcript_Overview.htm

## Related boilerplates

CS-08 Create, maintain, and re-version curricula; CS-09 Subscription curricula; CS-10 Subscription curricula short steps; CS-21 Phase out learning objects; CS-27 Learning assignments; CS-37 Reporting field reference.
