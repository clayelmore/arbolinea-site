---
type: task
id: CS-23
title: User records
kind: Job aid (Cornerstone)
system: Cornerstone OnDemand
version: 0.1 boilerplate
review-by: 2027-06-10
source: Former job aids, checked against Cornerstone public help 2026-12-10
---

# User records

This job aid explains how an LMS administrator finds, reactivates, creates, and edits an external user record in Cornerstone.

Boilerplate: adapt the placeholders in angle brackets for the organization. Cornerstone screens and menu paths change between releases; confirm each path in the current release before relying on it.

## Purpose

Every learner in Cornerstone has a user record that links the person to an organization, a location, and a learner type. Reporting, pricing, availability, and approvals all read from these links. This job aid keeps external user records complete and consistent, so that those functions work for external learners.

## Who uses this

- LMS administrator: searches for, creates, and edits external user records.
- Learner support desk: searches for user records to answer learner questions, where its permissions allow.

## Before you start

- The LMS administrator holds the permissions Universal Profile - User Record - Create Users and Universal Profile - User Record - Edit Users, with Users - View, all in the Core Administration category. Further permissions control who can view or edit each field. Ask the <LMS owner> for the role if a field or the menu item is missing.
- Internal users are created and updated by a scheduled feed from the <HR system>. The LMS administrator does not create or edit internal user records by hand, because the next feed overwrites manual changes (default; set the organization's own rule).
- The external organization must exist in the Division organizational unit (OU) before the user is linked to it. See CS-26.
- Functional accounts, such as accounts for testing, administration, or integrations, are given a dedicated learner type (for example a test user type or a system account type). See CS-24. Most testing should take place in the <test portal>, not in the live portal.
- The LMS administrator has the learner's name, business email address, organization, and country. For learners in <countries where the address is required>, the business address is also needed.

## Steps

### Search for a user

1. **Open the user search.** The LMS administrator selects Admin > Tools > Core Functions > Users. The Users screen opens with search fields. The help does not describe the search fields in detail; confirm steps 2 to 4 in the current release.
2. **Enter the search criteria.** The LMS administrator enters enough of the last name or first name to identify the person. A wildcard is not needed at the end of a term. A percent sign at the start finds a pattern, for example `%@<example email domain>` returns every user with that email domain.
3. **Set the status to All.** The LMS administrator changes the status filter from Active to All, so that inactive records are also returned.
4. **Narrow by OU where useful.** The LMS administrator opens Select OU Criteria. To limit the search to external users, the administrator selects Learner Type, opens the selector next to it, and chooses the external parent type. To search by organization, the administrator selects Division instead. The screen refreshes and returns to the search page.
5. **Run the search.** The LMS administrator selects Search and reviews the results.

### Reactivate or create the record

6. **Reuse an existing record.** If the person is found, the LMS administrator does not create a second record. If the status is Inactive, the administrator changes it to Active and checks every field in the record.
7. **Open the record.** The LMS administrator selects the user's name. The user record opens for editing. The record can also be opened from the user's Universal Profile, on the User Record tab, with Edit Record. If no record exists, the administrator selects Add User on the Users screen and completes the same fields.
8. **Complete the fields.** The LMS administrator completes the fields in the tables below. Fields that the organization marks as required must be filled even where Cornerstone does not enforce them.
9. **Save the record.** The LMS administrator selects Save.

#### User fields

| Field | What to enter | Required |
|---|---|---|
| Prefix | Usually blank. | No |
| First Name | The given name, starting with a capital letter. | Yes |
| Middle Name | Usually blank. | No |
| Last Name | The family name, starting with a capital letter. | Yes |
| Suffix | Usually blank. | No |
| User Name | Usually the business email address. The value must be unique. | Yes |
| User ID | For external users, usually the business email address. For internal users, the <employee ID> from the feed. | Yes |
| Local System ID | Usually blank. | No |
| Original Hire Date | Blank for external users. The feed sets it for internal users. | No |
| Last Hire Date | Usually blank. | No |
| Allow Reconciliation | Leave cleared for a record created by hand. When selected, Cornerstone deactivates the user if the User ID is missing from the data feed. | No |
| Absent | Leave cleared. | No |
| Active Status | Active for a user who may sign in. An inactive user cannot sign in or take training. Active Period sets a start date and an optional end date instead. | Yes |

#### User contact fields

The LMS administrator enters the address details that are available and continues without them where they are not, except for learners in <countries where the address is required>.

| Field | What to enter | Required |
|---|---|---|
| Address Line 1 | The street address of the learner's company. | Where the organization requires it |
| Address Line 2 | Any further address details. | No |
| City | The city of the company, in English. | Where the organization requires it |
| State | The state or province, where one applies. | No |
| Zip | The postal code of the company address. | Where the organization requires it |
| Country | The country of the company, from the list. | Where the organization requires it |
| Phone | Usually blank. | No |
| Fax | Usually blank. | No |
| Mobile Phone | Usually blank. The field appears only where a backend setting enables it. | No |
| Email Address | The business email address. | Yes |
| Personal Email Address | Usually blank. Any second address is stored here, and it must be unique in the portal. | No |

#### User settings

| Field | What to enter | Required |
|---|---|---|
| Display Language | The portal default, <default display language>. | No |
| Time Zone | The time zone of the learner's address. | No |
| Required Training Approvals | 0 for external users. Internal users carry the number of approval levels set by the organization, for example 1. | Yes |
| Signature | Leave the default font, Arial. | No |

#### User organization structure

Each organizational unit (OU) field shows on the record, and is required, only where the Manage Organizational Unit Types page is set that way.

| Field | What to enter | Required |
|---|---|---|
| Manager | Usually blank for external users. For internal users, the feed sets the line manager, and Cornerstone gives each manager account the manager security role where the portal is configured that way. | No |
| Approver | Usually blank for external users. | No |
| Division | The learner's external organization. Search by the <customer account ID> where possible, because names can repeat. | Yes |
| Position | Usually blank for external users. | No |
| <billing organization OU> | Only where the organization invoices through a separate billing OU. Search for the learner's organization. See CS-26. | Where used |
| User Location | The learner's country. See CS-25. | Yes |
| Learner Type | The child learner type under the external parent that matches the organization type, for example customer, channel partner, or service partner. See CS-24. | Yes |

#### User e-commerce

| Field | What to enter | Required |
|---|---|---|
| VAT Number | Usually blank. Up to 25 characters. The section shows only where a backend setting enables it. | No |
| Override Amount | Usually blank. | No |

#### Custom fields

Custom user fields differ in each portal. The fields below are typical for a portal fed by an HR system.

| Field | What to enter | Required |
|---|---|---|
| Cost center, job family, legal entity, employee group, job discipline, headcount status, and labor type | Blank for external users. The feed sets them for internal users. | No |
| External manager email | Usually blank. | No |
| Used as Instructor | Blank for external users. The LMS administrator sets it for internal users who deliver training. See CS-35. | No |
| Admin Notes | A short note of any manual change made to the record, with the date. | No |
| Operational organization levels | Blank for external users. The feed sets them for internal users. | No |

## Checks

- The search with status All returns only one record for the person.
- Active Status is Active, and the learner can sign in.
- Division, User Location, and Learner Type are all set, and the learner type is a child of the external parent.
- User Name and User ID match the business email address, unless the organization uses another rule.
- Admin Notes records the change.

## Adapt for the organization

| Placeholder | What to put there |
|---|---|
| <LMS owner> | The role that grants Cornerstone security roles. |
| <HR system> | The human resources system that feeds internal users into Cornerstone. |
| <test portal> | The Cornerstone test or staging portal. |
| <example email domain> | An example company email domain for wildcard searches. |
| <employee ID> | The identifier the HR feed writes to User ID for internal users. |
| <countries where the address is required> | The countries where a full business address is mandatory, for example for tax or invoicing. |
| <default display language> | The portal default display language. |
| <customer account ID> | The account identifier used as the Division ID. |
| <billing organization OU> | The custom OU that holds billing details, if the portal has one. |

## Currency check

- The menu path changed from Admin > Users to Admin > Tools > Core Functions > Users, and the Universal Profile route to the record was added.
- The vague security role note was replaced with the permission names and category from the help.
- Active Period, the Mobile Phone field, the unique-value rules for User Name and Personal Email Address, the Arial signature default, and the VAT limit were added.
- The meaning of Allow Reconciliation was corrected to match the help: it deactivates a user who is missing from the feed.
- The help does not describe the Users search page, its status filter, or its OU criteria, so steps 2 to 4 are unverified.
- Custom fields depend on the portal and were not audited.

## Sources

Cornerstone OnDemand help, checked on 2026-12-10, all pages last published 2026-12-07:

- User Record - General Information, https://help.csod.com/help/csod_0/Content/User/Universal_Profile/User_Record/User_Record_-_General_Information.htm
- User Record - Contact, https://help.csod.com/help/csod_0/Content/User/Universal_Profile/User_Record/User_Record_-_Contact.htm
- User Record - Settings, https://help.csod.com/help/csod_0/Content/User/Universal_Profile/User_Record/User_Record_-_Settings.htm
- User Record - Organization Structure, https://help.csod.com/help/csod_0/Content/User/Universal_Profile/User_Record/User_Record_-_Organization_Structure.htm
- User Record - E-Commerce, https://help.csod.com/help/csod_0/Content/User/Universal_Profile/User_Record/User_Record_-_E-Commerce.htm

## Related boilerplates

CS-24 Learner type; CS-25 User location; CS-26 Divisions and external organizations; CS-35 Instructor records.
