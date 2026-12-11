---
type: task
id: CS-45
title: Organizational units and groups
kind: Job aid (Cornerstone)
system: Cornerstone OnDemand
version: 0.1 boilerplate
review-by: 2027-06-10
source: Cornerstone public help, checked 2026-12-10
---

# Organizational units and groups

This job aid guides the LMS administrator through the organizational unit types in Cornerstone, creating an organizational unit, requesting a custom organizational unit type, and building a group from dynamic criteria.

Boilerplate: adapt the placeholders in angle brackets for the organization. Cornerstone screens and menu paths change between releases; confirm each path in the current release before relying on it. This file was written from Cornerstone's public help documentation, listed under Sources, not from any organization's own guide.

## Purpose

Organizational units (OUs) are the containers Cornerstone uses to sort every user and much of the portal's data. A learning team uses them to set who can see a learning object, to decide who receives a learning assignment, to constrain an administrator's permissions, and to filter reports. In many portals, OUs arrive and are kept current through a data feed from the organization's human resources information system (HRIS). A group is a special OU built from criteria, such as a position combined with a hire date. A group can pick out a set of users more precisely than any single OU.

The standard OU types the help names are Division, Position, Cost Center, Location, and Grade. Group is chosen from the same list on the hierarchy page. Further types, called custom OUs, are set up for the portal during implementation.

| OU type | Notes from the help |
|---|---|
| Division | Created with the common OU fields in steps 4 to 7. |
| Position | Its name serves as the job title and its description as the job description. Creation runs over more than one step, including succession plan ownership. Learner Home uses it to improve recommendations. |
| Location | Adds a Facility Information section for rooms and buildings used for ILT (instructor-led training). The location owner receives facility requests. |
| Cost Center | Created with the common OU fields. A cost center approver sits second in the default training approval chain, after the user's approver and before the manager. |
| Grade | Created with the common OU fields. Visible only to users with Grades - View, in the Core Administration category. |
| Group | Built from criteria or named users on its own form. See steps 11 to 19. |
| Custom OU | Any further type the organization needs, added by Cornerstone rather than by the administrator. See step 9. |

## Who uses this

| Role | Responsibility |
|---|---|
| LMS administrator (learning management system administrator) | Creates and edits OUs and groups, and requests new OU types. |
| HRIS owner | Owns the data feed that loads and updates OUs, where the portal has one. |
| Catalog administrator | Requests groups for availability and learning assignments. |
| Cornerstone implementation consultant | Advises on and configures any new OU type. |

## Before you start

- The LMS administrator holds OU Hierarchy - Manage, in the Core Administration category. It grants the ability to create and edit OUs of every type, standard and custom, and may be constrained by OU and User's OU.
- To create groups, the administrator holds both Group Manage - Create, View, Copy and Edit Group and Group Manage - Manage Group Membership, in the Core Administration category. Each requires the other. To edit existing groups only, the pair is Group Update - View and Edit Existing Groups and Group Update - Edit Group Membership.
- The administrator's constraints on Group Manage - Manage Group Membership become a fixed, global constraint on every group the administrator creates. The constraint stays with the group even when another administrator edits it. An administrator who should build portal-wide groups needs that permission unconstrained.
- The administrator checks with the HRIS owner whether the OU type is loaded by the data feed. An OU created by hand in a fed type may be deactivated by the next feed if Allow Reconciliation is selected and the OU is missing from the feed.
- The organization's naming and ID rules for OUs and groups are recorded in <OU naming rule>.

## Steps

### Open the hierarchy

1. **Open the page.** The LMS administrator goes to Admin > Tools > Core Functions > Organizational Units, then clicks Manage Organizational Unit Hierarchy.
2. **Pick the OU type.** The administrator selects the type from the Select Organizational Unit drop-down list. The existing OUs of that type appear in a hierarchy, with an Expand icon beside each OU that has children.
3. **Search before adding.** The administrator searches by title or ID and selects Include Inactive to see inactive OUs. The search must match punctuation and spacing exactly, including extra spaces that the page does not display. In the Options column, the Users icon lists the users in an OU.

### Create a Division, Cost Center, or Grade OU

4. **Start the OU.** The administrator clicks the Add link for the type, such as Add Division.
5. **Complete the General section.**

| Field | What to enter | Required |
|---|---|---|
| Name | The OU name. Where OU localization is on, the Translate icon adds other languages, and the default language translation is required. | Yes |
| ID | The OU ID, following <OU naming rule>. | Yes if Allow Reconciliation is selected |
| Description | A short description, translatable where OU localization is on. | No |

6. **Complete the Details section.**

| Field | What to enter | Required |
|---|---|---|
| Parent | The parent OU. It defaults to the top of the hierarchy. | Yes |
| Owner | The user who owns the OU. | No |
| Active | Selected to make the OU active. | No |
| Allow Reconciliation | Selected when the data feed should deactivate the OU if it is missing from the feed. | No |
| Default Language | Shown read-only where OU localization is on. It is set from the creating administrator's preferred language and cannot be changed. | Not editable |

7. **Complete any custom fields and save.** OU custom fields, if the portal has them, appear in a Custom Fields section. Where the portal uses Enhanced Auditing or Cornerstone's human resources product, editing a standard field also requires a Reason for Change of up to 250 characters. The administrator clicks Save.

### Create a Location or Position OU

8. **Use the type's own form.** A Location adds a Facility Information section: facility type, address, a required time zone that sets the time zone of ILT sessions held there, contact details, occupancy, Approval Required, and On Site. A Position adds steps beyond the General page, including succession plan ownership. The administrator follows CS-07 Create and maintain ILT locations for facility detail and confirms the position steps in the current release.

### Request a custom OU type

9. **Raise the request with Cornerstone.** The help does not give administrators a page for creating a new OU type. OU types are configured and mapped to the data feed at implementation. To add or change a type later, the LMS administrator contacts the organization's Cornerstone implementation consultant, who confirms whether a new type is needed and what it requires. The administrator records the request and the agreed type in <OU type register>.
10. **Populate the new type.** Once the type exists, it appears in the Select Organizational Unit list, and the administrator adds OUs to it as in steps 4 to 7. OU Hierarchy - Manage covers custom types as well as standard ones.

### Create a group with dynamic criteria

11. **Start the group.** On the hierarchy page, the administrator selects Group from the Select Organizational Unit list and clicks Add Group. A group can also be started from an availability screen with the Add New Group link.
12. **Complete the General and Details sections.**

| Field | What to enter | Required |
|---|---|---|
| Name | A descriptive group name, following <OU naming rule>. | Yes |
| ID | A unique ID of up to 100 characters. | Yes |
| Description | The group's purpose, so other administrators know how to use it. | No (recommended) |
| Parent | An existing group to sit under. If none is chosen, the group sits at the top of the group hierarchy. | Confirm in the current release |
| Owner | The user who owns the group. | No |
| Active | Selected to make the group active. A group cannot be deleted, only made inactive. | No |
| Freeze Group Processing | Selected to stop the daily run from adding or removing users. Cleared by default. | No |

13. **Add the first criterion.** In Group Criteria, the administrator clicks the Add New Criteria icon and picks an OU type, a standard user field, a user custom field, Training, or Certification. The administrator then picks the operator and the value, and clicks the Save icon.
14. **Choose the operator.** For an OU, the operators are Is, Is Not, Below, Is or Below, and Is Not or Below. Is or Below includes the chosen OU and all of its children. For a date field, the operators include On or After, On or Before, After, Before, On, and Not On, which suits rules such as a hire date. The value field accepts up to 5,000 characters.
15. **Combine criteria.** To require two conditions together, the administrator clicks Add Condition above an existing condition, which creates an AND statement. To accept either of two conditions, the administrator clicks the Add New Criteria icon beside the section heading, which creates an OR statement. A line on the page separates OR statements; AND statements have no line. A group holds at most 50 criteria in any mix of AND and OR.
16. **Use training or certification status, if needed.** For a Training or Certification criterion, the administrator selects one or more statuses or assignment types, at least one of either, and then selects the training or certification items, which are required.
17. **Prefer the User attribute to named users.** The Add Users icon adds named users as a fixed list. To follow a person and their reports over time, the administrator instead adds the User attribute with the Is or Below operator, which updates as reporting lines change.
18. **Save.** The administrator clicks Save. Where the portal requires a preview before saving edits, the administrator clicks Generate Preview first, unless the administrator holds Bypass Required Group Preview.

### Know when the group fills

19. **Allow for processing.** A group with only named users processes as soon as it is saved. A group with any criteria, including one that mixes named users and criteria, is dynamic and fills in the nightly run. The nightly time depends on a back-end setting and runs on Coordinated Universal Time (UTC). Before assigning learning to a group whose criteria just changed, the administrator waits at least 10 minutes.

## Checks

- The new OU appears under the right parent with the agreed name and ID, and its Users list is as expected.
- An OU in a fed type has an ID that matches the feed, so reconciliation does not deactivate it.
- After the next nightly run, the group's Last Processed date is current and Current Group Membership shows the expected count. View Users lists the members.
- The group contains no one outside the expected set, which would point to a missing AND condition, and leaves no one out, which would point to an extra one.
- Inactive OUs are not used in availability or report filters, which Cornerstone does not allow.
- New OU types and groups are recorded in <OU type register>.

## Adapt for the organization

| Placeholder | What to put there |
|---|---|
| <OU naming rule> | The organization's rule for OU and group names and IDs. |
| <OU type register> | The list of the organization's OU types, custom types, and groups, with the owner and purpose of each. |

## Sources

Cornerstone OnDemand help, checked on 2026-12-10, every page last published 2026-12-07:

- Organizational Units Administration, https://help.csod.com/help/csod_0/Content/System_Configuration/Organizational_Units/Organizational_Units_Administration_Overview.htm
- Organizational Unit - Create/Edit, https://help.csod.com/help/csod_0/Content/System_Configuration/Organizational_Units/Create_Organizational_Unit.htm
- Location OU - Create, https://help.csod.com/help/csod_0/Content/System_Configuration/Organizational_Units/Location_OU_-_Create.htm
- Position OU - Create - Step 1 - General, https://help.csod.com/help/csod_0/Content/Position_Management/Position_OU_-_Create_-_Step_1_-_General.htm
- Group - Create/Edit, https://help.csod.com/help/csod_0/Content/System_Configuration/Organizational_Units/Add_Group.htm
- Group - Add Criteria, https://help.csod.com/help/csod_0/Content/System_Configuration/Organizational_Units/Group_-_Add_Criteria.htm
- Group Processing Times, https://help.csod.com/help/csod_0/Content/System_Configuration/Organizational_Units/Group_Processing_Times.htm
- Security Permissions, https://help.csod.com/help/csod_0/Content/System_Configuration/Security_Roles/Security_Permissions.htm

## Related boilerplates

CS-44 Security roles and permissions; CS-26 Divisions and external organizations; CS-07 Create and maintain ILT locations; CS-18 Set availability on a learning object; CS-27 Learning assignments; CS-36 Pricing by organization unit.
