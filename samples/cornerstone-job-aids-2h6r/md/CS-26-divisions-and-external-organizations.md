---
type: task
id: CS-26
title: Divisions and external organizations
kind: Job aid (Cornerstone)
system: Cornerstone OnDemand
version: 0.1 boilerplate
review-by: 2027-06-10
source: Former job aids, checked against Cornerstone public help 2026-12-10
---

# Divisions and external organizations

This job aid explains how an LMS administrator adds and maintains external organizations in the Division organizational unit of Cornerstone, and in a separate billing organizational unit where one is used.

Boilerplate: adapt the placeholders in angle brackets for the organization. Cornerstone screens and menu paths change between releases; confirm each path in the current release before relying on it.

## Purpose

Each external user record links to the organization the learner works for. In Cornerstone that link is the Division organizational unit (OU). Reports, availability, and pricing by organization depend on a clean Division OU with no duplicates. Some portals also keep a second custom OU that holds billing details for invoiced organizations. This job aid covers both.

## Who uses this

- LMS administrator: searches for, adds, and edits Division entries and billing organization entries.
- <master data owner>: owns the account master data that the Division entries mirror.

## Before you start

- The LMS administrator holds the permission OU Hierarchy - Manage, in the Core Administration category. It can be constrained by OU, so entries under a restricted branch need a role whose constraint includes that branch.
- Internal divisions, like internal users, are loaded and updated by the <HR system> feed. The LMS administrator does not create or edit them by hand (default; set the organization's own rule).
- External divisions mirror the <account master data source>. The LMS administrator, or the <master data owner>, loads the current extract at a fixed interval (default: once a quarter and on request; set the organization's own rule). A bulk load uses the Cornerstone Data Load Wizard, at Admin > Configuration Tools > Data Load Wizard, with a template mapped to the extract.
- The Division OU follows a fixed hierarchy. The example below can be adapted.

| Level | Entry | Use |
|---|---|---|
| 1 | External | Parent of all external organizations. |
| 2 | Restricted organizations | External organizations that only users with extra rights may see, add, or change. |
| 2 | Unrestricted organizations | All other external organizations. |
| 2 | Temporary mapping organization | Holds external users whose organization is not yet in the master data. |
| 1 | Internal | Parent of the internal structure. The feed maintains it. |
| 2 | Internal root organization | Holds internal users whose organization is missing from the HR data. |
| 2 | <internal top organization> | The first level of the internal structure loaded by the feed. |

## Steps

Creating a new external organization has up to two parts: a Division entry, which every organization needs, and a billing organization entry, which only invoiced organizations need.

### Add or edit a Division entry

1. **Open the hierarchy.** The LMS administrator selects Admin > Tools > Core Functions > Organizational Units, then Manage Organizational Unit Hierarchy, and selects Division in the Select Organizational Unit list.
2. **Search for the organization.** The LMS administrator enters the organization name or ID, selects Include Inactive, and selects Search. The search prevents a duplicate entry. Searching by name or ID also finds an active entry whose parent is inactive, which the tree does not show.
3. **Edit an existing entry.** If the organization is found, the LMS administrator selects Edit in the Options column, makes the changes, and selects Save.
4. **Add a new entry.** If the search returns nothing, the LMS administrator selects Add Division. The page opens with General, Details, and Custom Fields sections.
5. **Complete the fields.** The LMS administrator copies the values from the <account master data source> where possible, so the entry matches the corporate record exactly.

| Field | What to enter | Required |
|---|---|---|
| Name | The legal account name from the master data. | Yes |
| ID | The <customer account ID> from the master data. Cornerstone requires it only when Allow Reconciliation is selected. | Yes |
| Description | Blank, or any helpful detail. | No |
| Parent | Restricted organizations or unrestricted organizations, according to the master data classification. | Yes |
| Owner | The LMS administrator adding the entry. | No |
| Active | Selected (default). | Yes |
| Allow Reconciliation | Cleared (default). When selected, Cornerstone deactivates an entry that is missing from the data feed. | No |
| Reason for Change | A short reason, up to 250 characters. The field appears when editing, only in portals with Cornerstone HR or Enhanced Auditing, and is then required. | Where shown |
| Org Level | The level code set by the organization, for example 01. | Where used |
| Org Text L01 to L05 | Custom fields for the reporting hierarchy, for example market, customer group, customer team, and country, taken from the matching master data columns. | Where used |
| Org Type | The account role from the master data, for example customer or partner, from the list. | Where used |

6. **Save the entry.** The LMS administrator selects Save.

### Add or edit a billing organization entry

7. **Switch to the billing OU.** On Manage Organizational Unit Hierarchy, the LMS administrator selects <billing organization OU> in Select Organizational Unit.
8. **Search for the organization.** The LMS administrator enters the organization name in the name field, selects Include Inactive, and selects Search.
9. **Edit an existing entry.** If the organization is found, the LMS administrator selects Edit in the Options column, makes the changes, and selects Save.
10. **Add a new entry.** If the search returns nothing, the LMS administrator selects the add option for the OU. The create page opens.
11. **Complete the fields.** The LMS administrator completes the fields in the table. A department or site of a company already in the OU is added as a child of the company entry.

| Field | What to enter | Required |
|---|---|---|
| Name | The company name. For a department or site, add the state at the start or the country at the end, so entries can be told apart. | Yes |
| ID | Blank for a company. The street address for a department or site. | No |
| Parent | The root entry for a company. For a department or site, select the company with the finder next to the field. | Yes |
| Owner | The LMS administrator adding the entry. | No |
| Billing address lines 1 and 2 | The organization's billing address. | Yes |
| Billing city | The city. | Yes |
| Country | The country. | Yes |
| Billing postal code | The postal code. | Yes |
| Billing state, province, or county | The state, province, or county. | Where one applies |
| Bill-to ID | The bill-to number from the <ERP system>. | Yes |
| Payer ID | The payer number from the <ERP system>. | Yes |
| Ship-to ID | The ship-to number from the <ERP system>. | Yes |
| Sold-to ID | The sold-to number from the <ERP system>, often the same as the ship-to number. | Yes |

12. **Save the entry.** The LMS administrator selects Save.

## Checks

- A search with Include Inactive returns one entry for the organization.
- The Division name and ID match the master data record.
- The entry sits under the correct parent, restricted or unrestricted.
- For an invoiced organization, the billing entry exists and every <ERP system> ID is filled.
- Users moved from the temporary mapping organization now point to the new entry.

## Adapt for the organization

| Placeholder | What to put there |
|---|---|
| <master data owner> | The role or team that owns the account master data. |
| <HR system> | The human resources system that feeds internal users and divisions. |
| <account master data source> | The system or extract that holds the official list of customer and partner accounts. |
| <internal top organization> | The name of the first level of the internal structure. |
| <customer account ID> | The account identifier used as the Division ID. |
| <billing organization OU> | The custom OU that holds billing details, if the portal has one. |
| <ERP system> | The enterprise resource planning system that issues billing account numbers. |

## Currency check

- The menu path changed from Admin > Org Units to Admin > Tools > Core Functions > Organizational Units.
- The access note was replaced with the permission name, category, and OU constraint from the help.
- The Data Load Wizard path, the ID rule, the Allow Reconciliation effect, the Reason for Change field, and the inactive-parent search tip were added.
- The help does not describe the Include Inactive option, custom OU types, or custom fields, so the search option, the billing OU, and the Org fields are unverified.

## Sources

Cornerstone OnDemand help, checked on 2026-12-10, all pages last published 2026-12-07:

- Organizational Unit - Create/Edit, https://help.csod.com/help/csod_0/Content/System_Configuration/Organizational_Units/Create_Organizational_Unit.htm
- Manage Templates (Data Load Wizard), https://help.csod.com/help/csod_0/Content/Data_Load_Wizard/Data_Load_Wizard_-_Manage_Templates.htm

## Related boilerplates

CS-23 User records; CS-36 Pricing by organization unit.
