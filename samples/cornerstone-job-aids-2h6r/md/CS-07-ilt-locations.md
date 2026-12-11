---
type: task
id: CS-07
title: Create and maintain ILT locations
kind: Job aid (Cornerstone)
system: Cornerstone OnDemand
version: 0.1 boilerplate
review-by: 2027-06-10
source: Former job aids, checked against Cornerstone public help 2026-12-10
---

# Create and maintain ILT locations

This job aid guides the LMS administrator through adding cities, buildings, and rooms to the instructor-led training location hierarchy in Cornerstone.

Boilerplate: adapt the placeholders in angle brackets for the organization. Cornerstone screens and menu paths change between releases; confirm each path in the current release before relying on it.

## Purpose

Instructor-led training (ILT) locations are Location organizational units (OUs) with facility information, arranged in a strict hierarchy: region, city, building, and room. Cornerstone calls them facilities on the ILT side; a facility added under ILT > Facilities and Resources is stored in the Location OU hierarchy. The location selected on a session appears in learner notifications, in the catalog, and in the learner Event Calendar search. A consistent hierarchy keeps addresses correct and keeps locations searchable. This job aid sets the rules for each level and lists the fields to complete.

## Who uses this

| Role | Responsibility |
|---|---|
| LMS administrator | Holds the rights to create and edit ILT locations; adds and corrects entries. |
| Delivery coordinator | Selects locations on sessions and requests new entries. See CS-06. |
| Learner support desk | Receives location requests and passes them to the LMS administrator. |

## Before you start

- Only users with Facilities - Create and Facilities - Update (Learning - Administration), or OU Hierarchy - Manage (Core Administration), can add or change entries. Others send a request to the <learner support desk> with the <location request form>.
- A portal that uses Position Management adds facilities through Position Management organizational units instead; confirm which applies.
- The request gives the full address, the time zone, and the parent entry.
- The LMS administrator knows the organization's location rules (defaults; set the organization's own rules):
  - Customer sites are not created as locations. On a session, the delivery coordinator selects the customer location entry for the country and enters the venue details in the session venue fields.
  - Only organization buildings, external venues such as hotels, and supplier premises are created, with their rooms.
  - Identifiers do not contain an ampersand (&) or other special characters, because integrations that read the identifier can fail on them.
- The LMS administrator opens the location OU type at <path to ILT location OUs>. The help gives 2 routes: ILT > Facilities and Resources, then Add Facility; or Admin > Tools > Core Functions > Organizational Units, Manage Organizational Unit Hierarchy, the Location type, then Add Location.

## Steps

### Know the region level

1. **Do not change region entries without approval.** The region level holds 3 kinds of entry, and the LMS administrator does not add or change them without the agreement of the <location hierarchy owner>.

| Entry type | Identifier pattern | Name pattern | Use |
|---|---|---|---|
| Country | <location prefix>.<country code>, for example with the two-letter ISO country code | The country name in capitals | The parent of each city. |
| Virtual location | <virtual prefix>.<time zone code><offset>, for example a time zone code and its offset from Coordinated Universal Time (UTC) | Virtual, then a city name, then Time | Selected on virtual sessions. |
| Customer location | <location prefix>.<country code>.<customer suffix> | The country code, the country name, and Customer Location | Selected on customer-site sessions. The venue details go on the session. |

### Add a city

2. **Create the city entry.** The LMS administrator creates a new facility (Location OU), under a region (country) parent. The name contains no special characters, so that it can be searched globally. The identifier starts with the parent identifier, followed by the city name.
3. **Complete the city fields.** The LMS administrator leaves Address #1, Address #2, and Postal Code empty, and completes the fields below.

| Field | What to enter | Required |
|---|---|---|
| Name | The city name, in normal capitalization. | Yes |
| ID | The parent identifier followed by a period and the city name. Cornerstone requires it only when Allow Reconciliation is selected. | Yes |
| Parent | The country entry. | Yes |
| Facility Type | City. | Yes |
| Owner | The person adding the entry (default; set the organization's own rule). The owner approves facility requests for the location. | Yes |
| Active | Selected (default). | Yes |
| Allow Reconciliation | Cleared (default). When selected, an entry missing from the data feed is deactivated. | Yes |
| Country | The country. The Location OU route defaults to United States. | Yes |
| City | The city. | Yes |
| State | The state or province, where it applies. | Where applicable |
| Time Zone | The time zone of the city. Cornerstone requires it and applies it to sessions scheduled at the location. | Yes |
| <location level field> | City. | <yes or no> |
| <market field> and <region field> | The organization's market and region for the city. | <yes or no> |
| Notes | The date in year-month-day form and what was done, for example the date followed by "Added city". The help lists no standard Notes field; use Description or the organization's custom field (confirm in the current release). | Yes |

### Add a building

4. **Create the building entry.** The LMS administrator creates a new OU under the city. The name contains no special characters; the same name may repeat across cities, for example a generic office name. The identifier starts with the parent identifier, followed by the building name or street address.
5. **Complete the building fields.** All fields are completed.

| Field | What to enter | Required |
|---|---|---|
| Name | The building name or street address. | Yes |
| ID | The parent identifier followed by a period and the building name, with no ampersand. | Yes |
| Parent | The city entry. | Yes |
| Facility Type | Building. | Yes |
| Owner | The person adding the entry. | Yes |
| Active | Selected (default). | Yes |
| Allow Reconciliation | Cleared (default). | Yes |
| Address #1 | The street address. | Yes |
| Address #2 | Additional address information, where needed. | Where needed |
| Country, City, State | The country, city, and state or province. | Yes |
| Postal Code | The postal code. | Yes |
| Time Zone | The time zone of the building. | Yes |
| <location level field> | Building. | <yes or no> |
| <market field> and <region field> | The organization's market and region. | <yes or no> |
| Notes | The date and what was done. | Yes |
| <site type field> | Organization office, external rented venue, or supplier premises. | <yes or no> |
| Contact, Phone, Fax, Email, Approval Required, On Site | The site contact, whether the owner must approve sessions here, and whether the site counts as on-site. | No |

### Add a room

6. **Create the room entry.** The LMS administrator creates a new OU under the building. The name is the room name followed by the word room in parentheses, in lower case, for example <example room name> (room). The identifier starts with the parent identifier, followed by the room name.
7. **Complete the room fields.** All fields are completed. A room carries its own address; Cornerstone does not copy it from the building. Resources defined on the building are available in each room below it.

| Field | What to enter | Required |
|---|---|---|
| Name | The room name followed by "(room)". | Yes |
| ID | The parent identifier followed by a period and the room name, with no ampersand. | Yes |
| Parent | The building entry. | Yes |
| Facility Type | Room. | Yes |
| Owner | The person adding the entry. | Yes |
| Active | Selected (default). | Yes |
| Allow Reconciliation | Cleared (default). | Yes |
| Address #1 and Address #2 | The street address and any additional information. | Yes |
| Country, City, State | The country, city, and state or province. | Yes |
| Postal Code | The postal code. | Yes |
| Time Zone | The time zone of the room. | Yes |
| <location level field> | Room. | <yes or no> |
| <market field> and <region field> | The organization's market and region. | <yes or no> |
| Notes | The date and what was done. | Yes |
| <room type field> | A training room owned by the learning team, or a general meeting room. | <yes or no> |
| Occupancy, Approval Required, On Site | The safe maximum number of people, whether the owner must approve sessions here, and whether the room counts as on-site. | No |

8. **Save the entry.** The LMS administrator clicks **Save** and tells the requester that the location is ready to select on sessions. To retire an entry, the administrator clears Active; an inactive OU cannot be used for availability or report filters, and its child entries stay active.

## Checks

- Each entry has the correct parent: a city under a country, a building under a city, and a room under a building.
- Each identifier starts with its parent's identifier and contains no ampersand or other special character.
- City entries have no street address or postal code; building and room entries have a complete address.
- The time zone is set on every entry.
- No customer site was created as a location.
- The Notes field records the date and the change.

## Adapt for the organization

| Placeholder | What to put there |
|---|---|
| <learner support desk> | The team that receives location requests. |
| <location request form> | The form used to request a new building or room. |
| <path to ILT location OUs> | The menu path to the ILT location OU type in the organization's portal. |
| <location hierarchy owner> | The role that approves changes to region entries. |
| <location prefix> | The identifier prefix for physical locations. |
| <country code> | The two-letter ISO country code. |
| <virtual prefix> | The identifier prefix for virtual locations. |
| <time zone code> | The time zone abbreviation used in identifiers. |
| <offset> | The offset from UTC in hours and minutes, with a plus or minus sign. |
| <customer suffix> | The identifier suffix for customer location entries. |
| <location level field> | The custom field that records the hierarchy level. |
| <market field> | The custom field for the organization's market. |
| <region field> | The custom field for the organization's region. |
| <site type field> | The custom field for the kind of building. |
| <example room name> | An example room name. |
| <room type field> | The custom field for the kind of room. |

## Currency check

- The help now treats ILT locations as facilities stored in the Location OU hierarchy, reached through ILT > Facilities and Resources or through Organizational Units; both routes are named.
- Permissions are now named from the help: Facilities - Create and Facilities - Update, or OU Hierarchy - Manage.
- Field names are aligned with the help (Address #1 and Address #2), and the standard Contact, Approval Required, On Site, and Occupancy fields are added.
- The ID is required only with Allow Reconciliation, and the time zone is a required field that sets session time zones.
- The Notes field is not a standard field in the help and is flagged for confirmation.
- Not verified: the region-level identifier patterns and the effect of special characters on integrations, which are the organization's own rules.

## Sources

Cornerstone OnDemand help, checked on 2026-12-10; every page below was last published 2026-12-07:

- Facilities and Resources Administration, https://help.csod.com/help/csod_0/Content/ILT/Facilities_and_Resources/Facilities_and_Resources_Overview.htm
- Facility - Add, https://help.csod.com/help/csod_0/Content/ILT/Facilities_and_Resources/Facility_-_Add.htm
- Facility Requests - View, https://help.csod.com/help/csod_0/Content/ILT/Facilities_and_Resources/Facilities_-_Manage.htm
- Location OU - Create, https://help.csod.com/help/csod_0/Content/System_Configuration/Organizational_Units/Location_OU_-_Create.htm
- Organizational Units Administration, https://help.csod.com/help/csod_0/Content/System_Configuration/Organizational_Units/Organizational_Units_Administration_Overview.htm
- Create Session - Parts Schedule - Define Part, https://help.csod.com/help/csod_0/Content/ILT/ILT_Sessions/Create_Session_-_Part_Schedule_-_Define_Part.htm

## Related boilerplates

CS-06 Create, edit, and cancel sessions; CS-25 User location.
