---
type: task
id: CS-44
title: Security roles and permissions
kind: Job aid (Cornerstone)
system: Cornerstone OnDemand
version: 0.1 boilerplate
review-by: 2027-06-10
source: Cornerstone public help, checked 2026-12-10
---

# Security roles and permissions

This job aid guides the LMS administrator through creating a security role in Cornerstone, adding permissions and constraints to it, assigning it to users or to an organizational unit, and reviewing who holds it.

Boilerplate: adapt the placeholders in angle brackets for the organization. Cornerstone screens and menu paths change between releases; confirm each path in the current release before relying on it. This file was written from Cornerstone's public help documentation, listed under Sources, not from any organization's own guide.

## Purpose

A security role is a named set of permissions that Cornerstone grants to every user assigned to the role. A permission opens one function, such as editing the course catalog or creating instructor-led training (ILT) sessions. A constraint narrows a permission to part of the portal, such as one organizational unit (OU), one provider, or one training type. Roles control both what data a user can see and which administrator functions the user can reach. A learning team generally needs a small set of well-named roles, each with only the permissions its holders need, so that access is easy to grant, review, and withdraw.

Security roles sit in a hierarchy with the System Administrator role at the root. That role holds every permission in the portal, and at least one user must always be in it. A child role can only hold permissions that its parent role also holds.

## Who uses this

| Role | Responsibility |
|---|---|
| LMS administrator (learning management system administrator) | Creates and edits security roles, sets constraints, assigns users, and reviews access. |
| Catalog administrator | Holds a catalog role and requests changes to it. |
| ILT administrator | Holds an ILT role and requests changes to it. |
| Access approver | Approves a new role or a change to who holds a role. Record the approver in <access request record>. |

## Before you start

- The LMS administrator holds the permission Security Administration - Manage, in the Core Administration category. It grants the ability to create, edit, and constrain security roles and to assign users to them. It may itself be constrained by OU, User's OU, User, and User Self and Subordinates.
- To add a general constraint to a role, the LMS administrator also holds Security Administration - General Constraints, in the Core Administration category.
- An administrator can only add permissions that the administrator holds. Cornerstone checks the administrator's own permissions and constraints when a role is built.
- The request is recorded in <access request record>: the role name, its purpose, the permissions needed, the part of the portal each permission should reach, who should hold the role, and the approver.
- If the role belongs to a category, the category exists. Categories are created before the role, through the Manage Categories link on Security Role Administration.
- The parent role is chosen. The parent decides which permissions the new role can offer, because only permissions in the parent are available to the child. Any existing role can be the parent.
- The organization has a naming rule for roles and role IDs, recorded in <role naming rule>.

## Steps

### Open Security Role Administration

1. **Open the page.** The LMS administrator goes to Admin > Tools > Core Functions > Security Role Administration.
2. **Check for an existing role.** The administrator searches by Security Role Name or Role ID, and selects Include Inactive Roles to see roles that were made inactive. An existing role that fits the request should be reused or copied rather than duplicated.

### Create the role: General

3. **Start a new role.** The administrator clicks Create New Role. To start from an existing role, the administrator clicks the Copy icon beside that role instead.
4. **Complete the General page.** The administrator completes the fields below, then clicks Next.

| Field | What to enter | Required |
|---|---|---|
| Name | The role name, following <role naming rule>. | Yes |
| ID | A unique role ID of up to 100 letters and numbers. If left blank, Cornerstone generates one. A copied role always receives a new ID. | Yes |
| Category | The role category from the drop-down list. | No (confirm in the current release) |
| Parent | The parent role, chosen with the Select icon. | Confirm in the current release |
| Description | The purpose of the role, up to 500 characters. | Yes |
| Active | Selected to make the role active; cleared to make it inactive. | No |

### Create the role: Permissions

5. **Add permissions.** The administrator clicks Add Permissions, searches by name or by category, selects the Add checkbox for each permission, and clicks Submit.
6. **Or copy permissions from another role.** The administrator clicks Copy Permissions from Another Role, finds the source role, and clicks its Add icon. Every permission in that role is added.
7. **Keep the list short.** The administrator adds only the permissions the role needs. A permission that the default role for every user already holds should not be repeated. The table below lists the learning administration permissions a catalog or ILT role commonly needs (default; set the organization's own rule).

| Permission (category Learning - Administration) | What it allows | Constraints the help lists |
|---|---|---|
| Course Catalog - View | View learning objects in the course catalog and the Course Console. | OU, User's OU, Training Type, Training Item, Provider, ILT Provider, User's ILT Provider, and User's LO Availability |
| Course Catalog - Update | Edit catalog training items, use the Course Console, and version online courses there. | The same as Course Catalog - View, plus User and User Self and Subordinates |
| Subjects - Manage | Create and edit subjects. | None listed |
| Materials Management | Create, edit, and copy materials on the Material Administration page. | OU, User's OU, and Provider |
| Curricula Admin - Manage | Create and edit curricula. | OU, User's OU, Provider, and User's LO Availability |
| Events - View | View ILT events. | OU, User's OU, ILT Provider, and User's ILT Provider |
| Events - Create | Create ILT events. Works with Events - View. | OU, User's OU, ILT Provider, and User's ILT Provider |
| Events - Edit | Edit existing ILT events. Works with Events - View. | OU, User's OU, ILT Provider, and User's ILT Provider |
| Sessions - View | View ILT sessions. Works with Events - View. | OU, User's OU, Instructor, Facility, ILT Provider, User, and others |
| Sessions - Create | Create and copy ILT sessions. Works with Events - View and Sessions - View. | OU, User's OU, Instructor, Facility, ILT Provider, User, and others |
| Sessions - Edit | Edit existing ILT sessions. Works with Events - View and Sessions - View. | OU, User's OU, Instructor, Facility, ILT Provider, User, and others |
| Sessions - Cancel | Cancel ILT sessions. Works with Events - View and Sessions - View. | None listed |
| Roster - View | View ILT session rosters. | Instructor, ILT Provider, User's ILT Provider, and User as Instructor |
| Roster - Manage | Manage rosters, record attendance, and mark a session complete so transcripts update. Works with Events - View, Sessions - View, and Roster - View. | Instructor, User as Instructor, ILT Provider, and User's ILT Provider |
| Roster - Add Users | Add named users to a session roster. Works with Roster - View. | OU, User's OU, ILT Provider, and User's ILT Provider |
| Waitlists - Manage | Approve or deny waitlist requests. Works with Events - View and Waitlists - View. | None listed |
| Facilities - View | View ILT facilities and their details. | None listed |
| Facilities - Create | Create ILT facilities. | None listed |
| Instructors - View | View ILT instructors. Works with Vendors - View. | None listed |
| Instructors - Create | Add instructors for ILT vendors. Works with Vendors - View and Instructors - View. | None listed |
| Assignment Tool - Standard | Create one-time learning assignments. | OU, Provider, Training Item, Training Type, User, User Self and Subordinates, and User's OU |
| Assignment Tool - Standard and Dynamic | Create one-time and continuous learning assignments. | The same as Assignment Tool - Standard |
| Mark Training Complete | Mark a learning object complete for another user from the training details page. | OU, User's OU, User, User's Self, and User Self and Subordinates |

8. **Continue.** The administrator clicks Next to open the Constraints page.

### Create the role: Constraints

9. **Decide general or permission-specific.** A general constraint applies to every relevant permission in the role and is relative to the user, such as the user's own division. A permission-specific constraint applies to one permission and can name any OU, not only the user's own.
10. **Add a general constraint, if needed.** The administrator clicks Add General Constraint, picks the constraint from the drop-down list, selects Include Subordinates to cover child OUs, clicks Add, then clicks Submit.
11. **Add permission-specific constraints.** For each permission to narrow, the administrator clicks the Add Constraint icon beside it, picks the constraint type, clicks the Select icon to choose the OU or other value, selects Include Subordinates where child OUs should be covered, clicks Done, then clicks Submit.
12. **Apply the combination rules.** Two constraints of the same type act as OR statements, and so do constraints made only of OUs and groups. Constraints of different types work together. For example, an OU constraint plus a provider constraint limits the permission to users in that OU and to learning objects from that provider.
13. **Save.** The administrator clicks Save. Cornerstone returns to Security Role Administration with the role shown in the results.

### Assign the role

14. **Open the role's users.** On Security Role Administration, the administrator clicks the Users icon beside the role, then clicks Add Users. The Add Role Assignment page opens. System-defined roles, such as Manager, Approver, and Instructor, are filled by Cornerstone and cannot take manual additions.
15. **Choose who receives the role.** In Availability Selection Criteria, the administrator picks All Users, Users with the Select icon for named users, or an OU type with the Select icon for OUs or groups.
16. **Set the options for each selection.** The administrator sets the options below, then clicks Save.

| Option | What it does | Required |
|---|---|---|
| Include Subordinates | For a user, adds that user's direct reports. For an OU, adds the OU's child OUs. | No |
| Dynamically Assign | Adds users automatically as they come to meet the criteria and removes them when they stop meeting it. Suited to an OU or a group. | No |
| Allow Users to Delegate Role | Lets holders add other users to this role. Holders also need access to Security Role Administration. | No |
| Constraints for Existing Permissions | Decides what happens when a user already holds a permission in this role with other constraints: Append Constraints adds the two sets together, Replace Constraints keeps only this role's constraints, and Do Not Modify Constraints keeps the user's existing constraints. | Confirm in the current release |

17. **Prefer a group for ongoing access.** To give a role to everyone who meets a set of conditions, the administrator creates a group with those criteria (see CS-45), creates the role, and assigns the role to the group with Dynamically Assign selected. After the group processes, new members receive the role each day without a visit to Security Role Administration.

### Review who holds a permission

18. **List the holders of a role.** The administrator clicks the Users icon beside the role. The page lists the names and IDs of users in the role. Role Details shows the description, a Show Permissions link, and any dynamic assignment criteria.
19. **View the role read-only.** The administrator clicks the View Details icon to see the role's permissions and constraints without risk of editing.
20. **Run a report for a wider review.** For an audit across roles, the LMS administrator runs one of the system reports the help names: the Security Role - Audit Report, which shows which users hold which roles and the role change history, or the Security Role - User Permission Report, which shows each user's roles with their permissions and constraints. Each needs its own permission in the Reports - System category. Confirm the report location in the current release.
21. **Check one user's effective access.** An administrator with User Permission and Constraint Details - View, in the Core Administration category, can open a user's Permissions Constraints Details page. Confirm the path to it in the current release.

### Change or remove access

22. **Edit the role.** The administrator clicks the Edit icon beside the role. A permission that a child role also holds shows gray in the parent and cannot be removed from the parent until it is removed from every child.
23. **Remove users.** The administrator clicks the Users icon, then Remove Users, and selects All Users, named users, or an OU or group. Deleting a dynamic assignment rule from Role Details removes every user it added and stops new additions; users added another way keep the role.

## Checks

- The role appears in Security Role Administration with the agreed name, ID, parent, and description.
- Every permission in the role is on the approved request, and none repeats a permission from the default role for every user.
- Each permission that should be narrowed carries its constraint, and the Constraints page shows no unexpected general constraint.
- The Users list shows the intended users. A dynamically assigned user appears only after that user next signs in.
- A test account in the role can open the expected pages and cannot open pages outside the role.
- The request, approval, and assignment are recorded in <access request record>.

## Adapt for the organization

| Placeholder | What to put there |
|---|---|
| <access request record> | The place where the organization records each request for a role or a change to it, with its approver. |
| <role naming rule> | The organization's rule for naming security roles and their IDs. |

## Sources

Cornerstone OnDemand help, checked on 2026-12-10, every page last published 2026-12-07:

- Security Roles Administration, https://help.csod.com/help/csod_0/Content/System_Configuration/Security_Roles/Security_Roles_Overview.htm
- Create a Security Role, https://help.csod.com/help/csod_0/Content/System_Configuration/Security_Roles/Create_Role.htm
- Create a Security Role - Step 1: Add General Details, https://help.csod.com/help/csod_0/Content/System_Configuration/Security_Roles/Security_Role_-_Create_-_General.htm
- Create a Security Role - Step 2: Add Permissions, https://help.csod.com/help/csod_0/Content/System_Configuration/Security_Roles/Security_Role_-_Create_-_Permissions.htm
- Create a Security Role - Step 3: Add Constraints, https://help.csod.com/help/csod_0/Content/System_Configuration/Security_Roles/Security_Role_-_Create_-_Constraints.htm
- Add or Remove Users in a Security Role, https://help.csod.com/help/csod_0/Content/System_Configuration/Security_Roles/Add_Users_to_Role.htm
- Use Groups to Assign Security Roles, https://help.csod.com/help/csod_0/Content/System_Configuration/Security_Roles/Use_Groups_to_Assign_Security_Roles.htm
- Permissions for Learning, https://help.csod.com/help/csod_0/Content/System_Configuration/Security_Roles/Permissions_-_Learning.htm
- Security Permissions, https://help.csod.com/help/csod_0/Content/System_Configuration/Security_Roles/Security_Permissions.htm

## Related boilerplates

CS-45 Organizational units and groups; CS-23 User records; CS-27 Learning assignments; CS-18 Set availability on a learning object; CS-43 Manage subjects and parent subjects.
