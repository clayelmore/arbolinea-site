---
type: reference
id: CS-24
title: Learner type
kind: Reference (Cornerstone)
system: Cornerstone OnDemand
version: 0.1 boilerplate
review-by: 2027-06-10
source: Former job aids, checked against Cornerstone public help 2026-12-10
---

# Learner type

This reference describes the Learner Type organizational unit in Cornerstone and a starting hierarchy that an organization can adopt.

Boilerplate: adapt the placeholders in angle brackets for the organization. Cornerstone screens and menu paths change between releases; confirm each path in the current release before relying on it.

## Purpose

Learner Type is a custom organizational unit (OU) that separates internal users from external users and divides each group into subtypes. Availability, pricing, reporting, and approval rules can then target a learner type. Every user is linked to exactly one learner type at the child level, never to a parent.

## Who uses this

- LMS administrator: maintains the Learner Type OU. The hierarchy changes rarely and has one owner.
- LMS administrator and learner support desk: select the learner type when creating an external user record (see CS-23).

## Before you start

- The LMS administrator holds the permission OU Hierarchy - Manage, in the Core Administration category. It covers every OU type, standard and custom, and can be constrained by OU.
- The organization decides its learner types before go-live. Adding a type later is easy; moving users between types later needs a data load.

## Steps

1. **Open the hierarchy.** The LMS administrator selects Admin > Tools > Core Functions > Organizational Units, then Manage Organizational Unit Hierarchy, and selects Learner Type in the Select Organizational Unit list.
2. **Search before adding.** The LMS administrator searches by name or ID, with inactive entries included, to avoid a duplicate.
3. **Add or edit the entry.** The LMS administrator selects the Add link for the OU type, or opens an existing entry, and completes the fields in the table. The help names the link for standard types only, for example Add Division; confirm the label for a custom type in the current release.
4. **Save the entry.** The LMS administrator selects Save.

| Field | What to enter | Required |
|---|---|---|
| Name | The name of the learner type. | Yes |
| ID | A short code for the type, usually 2 characters, for example CU for customer. Cornerstone requires it only when Allow Reconciliation is selected. | Yes (default; set the organization's own rule) |
| Description | Which users belong to this type. | No |
| Parent | Internal or External for a child type. The root entry, which is the default, for the two parents. | Yes |
| Owner | The LMS administrator who created the entry. | No |
| Active | Selected. | Yes |
| Allow Reconciliation | Cleared. When selected, Cornerstone deactivates an entry that is missing from the data feed. | No |
| Reason for Change | A short reason, up to 250 characters. The field appears when editing, only in portals with Cornerstone HR or Enhanced Auditing, and is then required. | Where shown |

### Starting hierarchy

The table shows a hierarchy an organization can adopt and change. The ID values are examples.

| Learner type | ID | Parent |
|---|---|---|
| External | EXT | <root OU> |
| Customer | CU | External |
| Channel partner | CP | External |
| Service partner | SP | External |
| Test user, external | TEST_EXT | External |
| Internal | INT | <root OU> |
| Employee | E | Internal |
| Contractor | T | Internal |
| Temporary agency worker | TW | Internal |
| System account | SYS | Internal |
| Test user, internal | TEST_INT | Internal |

## Checks

- Every child type has Internal or External as its parent.
- Every type in use is active, and no two entries share a name or ID.
- A user search by each parent type returns no user linked directly to the parent.

## Adapt for the organization

| Placeholder | What to put there |
|---|---|
| <root OU> | The name of the top entry in the organization's OU hierarchy. |

## Currency check

- The menu path changed from Admin > Org Units to Admin > Tools > Core Functions > Organizational Units.
- The access note was replaced with the permission name and category from the help.
- The ID rule, the Allow Reconciliation effect, the root default for Parent, and the Reason for Change field were added from the help.
- The help describes standard OU types only, so the Add link label for a custom Learner Type OU is unverified.
- The starting hierarchy is the organization's choice and was not audited.

## Sources

Cornerstone OnDemand help, checked on 2026-12-10, all pages last published 2026-12-07:

- Organizational Unit - Create/Edit, https://help.csod.com/help/csod_0/Content/System_Configuration/Organizational_Units/Create_Organizational_Unit.htm
- User Record - Organization Structure, https://help.csod.com/help/csod_0/Content/User/Universal_Profile/User_Record/User_Record_-_Organization_Structure.htm

## Related boilerplates

CS-23 User records; CS-25 User location; CS-36 Pricing by organization unit.
