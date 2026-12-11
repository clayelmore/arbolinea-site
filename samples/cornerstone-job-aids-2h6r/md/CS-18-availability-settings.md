---
type: task
id: CS-18
title: Set availability on a learning object
kind: Job aid (Cornerstone)
system: Cornerstone OnDemand
version: 0.1 boilerplate
review-by: 2027-06-10
source: Former job aids, checked against Cornerstone public help 2026-12-10
---

# Set availability on a learning object

This job aid shows a catalog administrator how to choose and set the availability of a learning object in Cornerstone, and explains what each setting does.

Boilerplate: adapt the placeholders in angle brackets for the organization. Cornerstone screens and menu paths change between releases; confirm each path in the current release before relying on it.

## Purpose

Availability decides whether a learning object can be found, seen, and opened by users of the portal. It is set when a learning object is created or edited, either on the administration page for that learning object type or on the Availability tab in the Course Catalog. The steps are the same on both pages. Availability decides who can find the learning object in Global Search, Browse for Training, Learner Home, and Learning Search. A learning object with no availability cannot be found by any user. Users then reach it only by assignment, by proxy enrollment, or through a curriculum that contains it.

## Who uses this

- Catalog administrator: sets availability on each learning object.
- LMS administrator (learning management system administrator): creates and maintains the availability groups and the rules behind them.
- Line manager: approves registrations where pre-approval is not given.

## Before you start

- The catalog administrator holds Course Catalog - Update, in the Learning - Administration category, to edit availability in the Course Catalog.
- The target audience of the learning object is known: internal, external, or both.
- The availability groups for the organization exist. The LMS administrator builds them as dynamic groups based on learner type.
- The catalog administrator knows whether the learning object is self-paced or instructor-led (ILT), because approval rules differ.

### Terms used

| Term | Meaning |
|---|---|
| Organizational unit (OU) | A structure that organizes data in the portal. Most OUs attach to user records. The OUs appear in the Select Criteria list on the Availability tab. Some OUs have a hierarchy and some do not. |
| Parent level and child level | The top of an OU hierarchy, and the levels below it. Where an OU has a hierarchy, the lowest suitable level is used. |
| Learner type | The OU that classifies users. The organization commonly has two parent learner types, internal and external, each with child types. See CS-24. |
| Division | The OU for business units of the organization and for external companies. See CS-26. |
| Group | An OU built from criteria such as learner type and division (dynamic), from a list of named users (static), or from both (combination). Groups set availability, assign training, and filter reports. |
| Availability | The settings on a learning object that decide who can find, see, and open it. |

## Steps

### Quick steps

1. **Open the Availability tab.** The catalog administrator opens the learning object and selects the Availability tab, either on the type's administration page or in the Course Catalog. In the Course Catalog, the path is Admin > Tools > Learning > Catalog Management > Course Catalog, then Edit in the Actions menu of the learning object.
2. **Select Group.** The catalog administrator opens the Select Criteria drop-down list and selects Group.
3. **Search for the group.** The catalog administrator clicks the search icon. In the dialog box, the administrator searches by Name, Owner, or ID, with full or partial text. Searching for a shared fragment of the group names, such as <group name fragment>, lists every matching group.
4. **Add the group.** The catalog administrator clicks the plus icon next to each group. The group moves to the Selected Group section, and N/A replaces the plus icon for a group already selected. If no suitable group exists, the dialog box offers Create New Group; see the group rules in step 9 before using it.
5. **Close the dialog box.** The catalog administrator clicks Done. The Availability tab refreshes with one row for each group.
6. **Set the check boxes.** The catalog administrator sets Include Subordinates, Pre-Approved, and Register Upon Approval for each row, as shown in the tables below. A Training Request Form drop-down is also available if the learning object needs one.
7. **Set the availability type.** The catalog administrator leaves the availability type at None unless the learning object should appear in a Learner Home carousel, as described in step 10.
8. **Save.** In the Course Catalog, the catalog administrator clicks Submit. On a type's own administration page, the administrator clicks Next to continue creating the learning object, or Save when editing an existing one.

### Choose the groups

9. **Use the standard availability groups.** The catalog administrator uses the groups below in most cases (default; set the organization's own groups and rules).

Internal users have a record in the organization's human resources system.

| Intended audience | Availability group | Include Subordinates | Pre-Approved | Register Upon Approval |
|---|---|---|---|---|
| Employees | <internal employee availability group> | Checked | Checked for self-paced; unchecked for ILT | Checked |
| Contractors and temporary workers | <internal non-employee availability group> | Checked | Unchecked | Checked |

- For instructor-led events and sessions, Pre-Approved is left unchecked, so that the line manager approves each registration (default; set the organization's own rule).
- Non-employee workers generally need line manager approval. A mandatory compliance curriculum is a common exception.
- Where trade restrictions limit some locations to certain subjects, the LMS administrator creates separate restricted groups, such as <restricted-location availability groups>, and the catalog administrator uses them only on the permitted subjects.

External users work for customers or partners, or learn independently.

| Intended audience | Availability group | Include Subordinates | Pre-Approved | Register Upon Approval |
|---|---|---|---|---|
| Customers | <external customer availability group> | Checked | Checked | Checked |
| Sales partners | <external partner availability group> | Checked | Checked | Checked |
| Service partners | <external service partner availability group> | Checked | Checked | Checked |

- The service partner group is added only on request when the full catalog is not open to service partners (default; set the organization's own rule).
- Individual users are never added as general availability. The LMS administrator creates a group instead.

### Use availability types

10. **Choose an availability type only when needed.** After a group is selected, its availability type defaults to None. Each Learner Home carousel shows at most 20 items, most recently modified first, and changes can take up to 30 minutes to appear.

| Availability type | Effect | Use |
|---|---|---|
| None | No carousel. | Default. |
| Required | The item appears in the Required carousel on Learner Home and in the Your Assigned Training or Required Training widget on the Welcome page. It is not assigned; users must still request it. | Annual mandatory training only (default; set the organization's own rule). |
| Suggested | The item appears in the Suggested carousel on Learner Home and in the Suggested Training widget on the Welcome page. | Items the organization wants to promote. |
| Featured | The item appears in the Featured carousel on Learner Home, in the Featured Training widget, and under the Featured filter on Browse for Training. | Items the organization wants to highlight. |

## What the check boxes do

| Check box | Checked | Unchecked |
|---|---|---|
| Include Subordinates | Every child level of a hierarchical OU, such as an internal division, is included. | Only the selected OU has access. |
| Pre-Approved | Registration completes without approval. | The line manager must approve. The transcript shows Pending Approval until then. The user cannot launch self-paced content and gets no ILT seat before approval. |
| Register Upon Approval | With Pre-Approved checked, the item appears on the transcript ready to use. | With Pre-Approved checked, the user must click Register. With Pre-Approved unchecked, the user needs approval and must then click Register. Until then the user cannot launch content or hold an ILT seat. |

Register Upon Approval should be checked in every case, whatever the Pre-Approved setting. A common error is a learning object where Register Upon Approval is unchecked on every row, which adds an extra registration step for every user.

## Other criteria in the Select Criteria list

The Select Criteria list shows many OU types. Most are not used for availability. The table states a default rule for each (default; set the organization's own rule).

| Criterion | What it is | When to use |
|---|---|---|
| All Users | Every user in the portal. | Never. |
| Division | Internal business units and external companies. | Sometimes, when every user of one division or company should have access. |
| Position | The user's position. | Rarely; a position target usually also needs a learner type, so a group is better. |
| Grade | The user's grade, if the organization uses it. | <grade rule>. |
| Cost Center | The user's cost center. | Never. |
| ILT Location | Locations for sessions. | Never for availability. |
| Group | Groups built for a purpose. | Always; use the standard availability groups or a group built for the need. |
| Self Registration Group | Groups used for self-registration. | <self-registration rule>. |
| User Location | The user's location. | Rarely, when every internal and external user in one country should have access. |
| Learner Type | The user's learner type. | Never directly; the availability groups already use it. |
| Users | Named users. | Never. |
| <custom OU types> | OU types the organization added, such as a legal entity or a billing organization. | <custom OU rule>. |

## How users reach the groups

When a user record is created, Cornerstone assigns it a learner type and a division from the user's data. Internal users are employees, contractors, or temporary workers. External users are customers, sales partners, or service partners. The dynamic availability groups pick up each user from the learner type, so a correct learner type on the user record places the user in the correct group. Depending on its criteria, a group updates at once or in a nightly process, so a new user may not reach the group on the same day. The LMS administrator maintains groups under Admin > Tools > Core Functions > Organizational Units > Manage Organizational Unit Hierarchy, with Group selected. See CS-23 and CS-24.

## Checks

- Every row uses a group, not individual users or All Users.
- Pre-Approved is unchecked for ILT and for non-employee groups, unless an exception applies.
- Register Upon Approval is checked on every row.
- A test user of each intended audience can find the learning object in Global Search or Learning Search.
- Questions about groups, or requests for a new group, go to the LMS administrator through the <ticketing tool>.

## Adapt for the organization

| Placeholder | What to put there |
|---|---|
| <group name fragment> | A part of the name shared by the availability groups, used in search. |
| <internal employee availability group> | The availability group for employees. |
| <internal non-employee availability group> | The availability group for contractors and temporary workers. |
| <restricted-location availability groups> | Groups for locations where trade restrictions apply, if any. |
| <external customer availability group> | The availability group for external customer learners. |
| <external partner availability group> | The availability group for sales partner learners. |
| <external service partner availability group> | The availability group for service partner learners. |
| <grade rule> | Whether grade may be used for availability. |
| <self-registration rule> | Whether self-registration groups may be used for availability. |
| <custom OU types> | Any OU types the organization added to Cornerstone. |
| <custom OU rule> | When those OU types may be used for availability. |
| <ticketing tool> | The tool used to ask the LMS administrator for help or a new group. |

## Currency check

- Added the Course Catalog path, the Course Catalog - Update permission, the Name, Owner, or ID search, the N/A marker, Create New Group, and the Training Request Form drop-down.
- Changed the save step, because the Course Catalog Availability tab now uses Submit.
- Renamed the carousels to Required, Suggested, and Featured, added the Welcome page widgets and the Browse for Training filter, and added the 20-item limit and the 30-minute delay.
- Added the combination group type and the immediate or nightly group processing.
- Could not verify the full list of OU types in Select Criteria, or the exact transcript statuses in the check box table, because the help pages do not list them.

## Sources

Cornerstone OnDemand help, checked on 2026-12-10, all pages last published 2026-12-07:

- Course Catalog - Availability, https://help.csod.com/help/csod_0/Content/Catalog/Course_Catalog/Course_Catalog_Availability.htm
- Set Availability by Organizational Unit, https://help.csod.com/help/csod_0/Content/Catalog/Setting_Availability/Set_Availability_by_Organization_Unit.htm
- Learner Home - Training and Banner Carousels, https://help.csod.com/help/csod_0/Content/User/Learning/Learner_Home/Learner_Home_-_Training_and_Banner_Carousels.htm
- Group - Create/Edit, https://help.csod.com/help/csod_0/Content/System_Configuration/Organizational_Units/Add_Group.htm
- Group Processing Times, https://help.csod.com/help/csod_0/Content/System_Configuration/Organizational_Units/Group_Processing_Times.htm

## Related boilerplates

CS-01 Create an online class with the Content Uploader; CS-23 User records; CS-24 Learner type; CS-26 Divisions and external organizations; CS-27 Learning assignments; CS-28 Proxy enrollment.
