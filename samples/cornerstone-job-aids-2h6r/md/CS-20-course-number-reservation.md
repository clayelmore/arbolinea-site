---
type: task
id: CS-20
title: Reserve a course number
kind: Job aid (Cornerstone)
system: Cornerstone OnDemand
version: 0.1 boilerplate
review-by: 2027-06-10
source: Former job aids, checked against Cornerstone public help 2026-12-10
---

# Reserve a course number

This job aid shows a course owner or catalog administrator how to reserve the next free course number before a learning object is built in Cornerstone.

Boilerplate: adapt the placeholders in angle brackets for the organization. Cornerstone screens and menu paths change between releases; confirm each path in the current release before relying on it.

## Purpose

Each learning object carries a course number in its title and in the <course number field>. The number links every version, delivery format, and report to one course, and the <short-link tool> may rely on it. Numbers are reserved in a shared <course number list> outside Cornerstone, so that no two teams use the same number. This job aid covers finding the next free key and recording the reservation.

## Who uses this

- Course owner or catalog administrator: reserves the number.
- Catalog owner: maintains the <course number list> and its rules.

## Before you start

- The person reserving the number has edit access to the <course number list>.
- The person has read the course number and course title rules linked from the new item form of the list.
- The business area, product area, delivery format, release or version, and working title of the course are known.

The course number in this boilerplate has the structure <unique key>-<delivery format code>-<release code> (default; set the organization's own format). The unique key is a series of <key length> letters.

## Steps

1. **Open the course number list.** The course owner opens the <course number list>.
2. **Sort the keys.** The course owner opens the drop-down arrow on the Unique Key column and sorts descending, so the most recent keys come first.
3. **Find the next free key.** The course owner finds the last valid key and takes the next series of letters. Entries that do not have <key length> letters are errors and are ignored. A marker on the last created item, if the list shows one, helps confirm the position. For example, if the last valid key is <example last key>, the next key is <example next key>.
4. **Create the item.** The course owner clicks New Item.
5. **Complete the fields.** The course owner completes the fields in the table and clicks Save.

| Field | What to enter | Required |
|---|---|---|
| Business area | The business area that owns the course, from the list. | Yes |
| Unique Key | The next free key from step 3. | Yes |
| Product area or group | The product area or group the course covers. | Yes |
| Delivery format | The delivery format code, such as <delivery format codes>. | Yes |
| Product release or version | The release in year and month form, yymm, for example 2611. | Yes |
| Training title | The working title of the course. | Yes |

6. **Use the number in Cornerstone.** The catalog administrator enters the full number in the title and in the <course number field> of the learning object. See CS-01. The Course Title field accepts up to 500 characters and does not display the characters <, >, [, ], ^, and +, so the number uses none of them. If course codes are active in the portal, Cornerstone also generates its own unique course code for the learning object; it is separate from this number and is edited only with Course Code - Edit, in the Learning - Administration category.

## Checks

- The key is not used elsewhere in the <course number list> or in the Course Catalog. In the Course Catalog, at Admin > Tools > Learning > Catalog Management > Course Catalog, the check uses the <course number field> filter under Refine your search, which appears once the field is added in Search Preferences.
- The key has exactly <key length> letters.
- The same number appears in the list, in the title, and in the <course number field>.

## Adapt for the organization

| Placeholder | What to put there |
|---|---|
| <course number field> | The custom field that holds the course number. |
| <short-link tool> | The redirect service that relies on the course number, if any. |
| <course number list> | The shared list or tool where course numbers are reserved. |
| <unique key> | The letter series that identifies the course. |
| <delivery format code> | The code for the delivery format. |
| <release code> | The release or version code. |
| <key length> | The number of letters in a unique key. |
| <example last key> | A sample last key used in training. |
| <example next key> | The key that follows the sample last key. |
| <delivery format codes> | The list of codes, for example one letter each for instructor-led, virtual, web-based, test, video, material, curriculum, certification, and program. |

## Currency check

- Added the Course Title limit of 500 characters and the characters the title does not display.
- Added that Cornerstone course codes, where active, are generated separately and need their own edit permission.
- Added the Course Catalog path and the Search Preferences requirement for searching by the <course number field>.
- The <course number list>, its fields, and the number format are the organization's own and were not audited.

## Sources

Cornerstone OnDemand help, checked on 2026-12-10, both pages last published 2026-12-07:

- Course Catalog - General, https://help.csod.com/help/csod_0/Content/Catalog/Course_Catalog/Course_Catalog_-_General.htm
- Course Catalog Search, https://help.csod.com/help/csod_0/Content/Catalog/Course_Catalog/Course_Catalog_-_Search_-_New.htm

## Related boilerplates

CS-01 Create an online class with the Content Uploader; CS-19 Create training deep links.
