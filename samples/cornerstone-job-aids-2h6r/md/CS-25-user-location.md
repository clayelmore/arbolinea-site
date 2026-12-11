---
type: reference
id: CS-25
title: User location
kind: Reference (Cornerstone)
system: Cornerstone OnDemand
version: 0.1 boilerplate
review-by: 2027-06-10
source: Former job aids, checked against Cornerstone public help 2026-12-10
---

# User location

This reference describes the User Location organizational unit in Cornerstone, which records the country of each learner.

Boilerplate: adapt the placeholders in angle brackets for the organization. Cornerstone screens and menu paths change between releases; confirm each path in the current release before relying on it.

## Purpose

User Location is an organizational unit (OU) that holds every country, grouped under the organization's sales or reporting markets. Every user record links to one country. Reports group learners by country, market, and region from this OU. The OU can also carry a regional discount that drives country-based pricing (see CS-36).

## Who uses this

- LMS administrator: maintains the User Location OU. The OU changes rarely and has one owner.
- LMS administrator and learner support desk: select the country when creating an external user record (see CS-23).

## Before you start

- The LMS administrator holds the permission OU Hierarchy - Manage, in the Core Administration category. It covers every OU type, standard and custom.
- User Location is a custom OU type. It is separate from the standard Location OU, which Cornerstone uses for training facilities and which carries facility fields such as address, time zone, and occupancy. A portal that records countries in the standard Location OU selects Location in step 1 instead.
- The organization defines its markets and regions, and decides whether it uses regional discounts. The <pricing owner> sets each discount value.

## Steps

1. **Open the hierarchy.** The LMS administrator selects Admin > Tools > Core Functions > Organizational Units, then Manage Organizational Unit Hierarchy, and selects User Location in the Select Organizational Unit list.
2. **Search before adding.** The LMS administrator searches by name or ID, with inactive entries included.
3. **Add or edit the entry.** The LMS administrator selects the Add link for the OU type to add a market or a country, or opens an existing one, and completes the fields in the tables.
4. **Save the entry.** The LMS administrator selects Save.

### Standard fields

| Field | What to enter | Required |
|---|---|---|
| Name | The name of the country or market, in English. | Yes |
| ID | For a country, the two-letter ISO 3166 code, for example BE for Belgium. For a market, a code set by the organization. Cornerstone requires an ID only when Allow Reconciliation is selected. | Yes |
| Description | A fixed text that marks the OU as the user location hierarchy. | No |
| Parent | For a country, an existing market entry. For a market, the root entry, which is the default. | Yes |
| Owner | The LMS administrator who created the entry. | No |
| Active | Selected. | Yes |
| Allow Reconciliation | Cleared. When selected, Cornerstone deactivates an entry that is missing from the data feed. | No |
| Reason for Change | A short reason, up to 250 characters. The field appears when editing, only in portals with Cornerstone HR or Enhanced Auditing, and is then required. | Where shown |

### Custom fields

These fields are custom fields added to the OU. They are examples; the organization defines its own.

| Field | What to enter | Required |
|---|---|---|
| Market | The market the country belongs to, for reporting. | Yes for a country |
| Region | The region the country belongs to, for reporting. Blank for a market entry. | Yes for a country |
| Regional discount | The discount percentage for the country, between 0 and 100, as set by the <pricing owner>. Blank for a market entry. | Where pricing uses it |

## Checks

- Every country sits under a market, and every market sits under the root entry.
- Every country has an ISO code as its ID, and no code repeats.
- Where regional discounts are used, every country carries a value, even if the value is 0.

## Adapt for the organization

| Placeholder | What to put there |
|---|---|
| <pricing owner> | The role that sets prices and regional discounts. |

## Currency check

- The menu path changed from Admin > Org Units to Admin > Tools > Core Functions > Organizational Units.
- The access note was replaced with the permission name and category, and a note now separates this custom OU from the standard Location OU for facilities.
- The ID rule, the Allow Reconciliation effect, the root default for Parent, and the Reason for Change field were added from the help.
- The help does not describe custom OU types or their custom fields, so the Market, Region, and Regional discount fields are unverified.

## Sources

Cornerstone OnDemand help, checked on 2026-12-10, all pages last published 2026-12-07:

- Organizational Unit - Create/Edit, https://help.csod.com/help/csod_0/Content/System_Configuration/Organizational_Units/Create_Organizational_Unit.htm
- Location OU - Create, https://help.csod.com/help/csod_0/Content/System_Configuration/Organizational_Units/Location_OU_-_Create.htm

## Related boilerplates

CS-23 User records; CS-24 Learner type; CS-36 Pricing by organization unit.
