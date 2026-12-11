---
type: task
id: CS-22
title: Subject change checklist
kind: Job aid (Cornerstone)
system: Cornerstone OnDemand
version: 0.1 boilerplate
review-by: 2027-06-10
source: Former job aids, checked against Cornerstone public help 2026-12-10
---

# Subject change checklist

This checklist lists the systems and owners to update when a training subject in Cornerstone is added, moved, modified, or retired.

Boilerplate: adapt the placeholders in angle brackets for the organization. Cornerstone screens and menu paths change between releases; confirm each path in the current release before relying on it.

## Purpose

Subjects group learning objects for search and reporting, and other tools often copy the subject list. A change made only in Cornerstone leaves those tools out of step. The checklist records the change once and tracks each downstream update to closure.

## Who uses this

- Catalog owner: raises the change and tracks the checklist to closure.
- LMS administrator (learning management system administrator): implements the change in Cornerstone.
- Owners of each downstream tool: update their tool and report status.

## Before you start

- The change is approved by the <subject change approver>.
- The current subject structure and the learning objects under the affected subjects are known.
- The LMS administrator holds Subjects - Manage, in the Learning - Administration category, and Course Catalog - Update to move learning objects between subjects.

## Steps

1. **Identify the change.** The catalog owner records the change in the table below.

| Field | What to enter | Required |
|---|---|---|
| Action | Add, Move, Modify, Retire, or Modify and move. | Yes |
| Old subject | The current subject name, if any. | Yes, except for Add |
| New subject | The new subject name, if any. | Yes, except for Retire |
| Subject level | Parent subject or training subject. | Yes |
| Requestor | The role or team that asked for the change. | Yes |

2. **Assign each item.** The catalog owner names the responsible role, the planned date, and the status for each row of the checklist. The status is Started, Ongoing, or Closed.
3. **Implement in Cornerstone.** The LMS administrator makes the change at Admin > Tools > Learning > Catalog Management > Subjects, and moves the affected learning objects on the Subjects tab of each item in the Course Catalog. Each learning object keeps exactly one subject, matched to its content owner (default; set the organization's own rule); Cornerstone itself allows any number of subjects on a learning object. A subject can be deleted for a Retire action only when neither it nor any child subject has a learning object attached. See CS-01 and CS-43.
4. **Update downstream tools.** Each owner updates the list of values in the tool, or renames the existing value, and reports the status.
5. **Communicate.** The catalog owner tells catalog administrators and report users about the change through the <community channel>.
6. **Close.** The catalog owner closes the checklist when every row is Closed.

## Checklist

| Item to check | Typical action | Responsible role | Status | Planned date | Comments |
|---|---|---|---|---|---|
| <work planning tool> | Update the list of values or rename the value. | Planning tool owner | | | |
| <automated event scheduling tool> | Update the subject values it uses. | Scheduling tool owner | | | |
| <offer catalog tool> | Update the subject values. | Offer catalog owner | | | |
| Delivery coordination mapping | Update the mapping matrix used to load scheduled events. | Delivery coordinator | | | |
| <development project toolbox> | Update the list of values or rename the value. | Toolbox owner | | | |
| <document management system> | Update the list of values or rename the value. | Document system owner | | | |
| <learning mobile app> | Update the list of values or rename the value. | App owner | | | |
| Cornerstone subject list | Implement the change. | LMS administrator | | | |
| Content curation | Update the list of values or rename the value. | Curation lead | | | |
| Corporate reports | Update reports that group by subject. | Reporting owner | | | |
| Custom reports | Update the reports and announce the change to report users. | Reporting owner | | | |
| Internal cost transfer | Add any new parent subject to the <finance code list>. | Finance contact | | | |
| <resource planning tool> | Implement the change. | Resource planning owner | | | |
| <sales readiness pipeline> | Implement the change. | Sales readiness owner | | | |
| <other tool> | Add a row for each other tool that copies the subject list. | <owner role> | | | |

## Checks

- Every row has a responsible role and a status.
- Search and reports in Cornerstone show the new subject. Learner Home recommendations by subject follow later, because they refresh about every two weeks in a production portal.
- No downstream tool still shows the old value, unless the action was Add.

## Adapt for the organization

| Placeholder | What to put there |
|---|---|
| <subject change approver> | The role or board that approves subject changes. |
| <community channel> | The channel used to reach catalog administrators and report users. |
| <work planning tool> | The tool used to plan team work, if it uses subjects. |
| <automated event scheduling tool> | The tool that creates events and sessions in bulk, if any. |
| <offer catalog tool> | The tool that publishes the training offer, if any. |
| <development project toolbox> | The tool that tracks content development projects, if any. |
| <document management system> | The system that stores source files, if it uses subjects. |
| <learning mobile app> | Any mobile app that shows the catalog. |
| <finance code list> | The list of codes used for internal cost transfer. |
| <resource planning tool> | The tool used to plan instructors and rooms. |
| <sales readiness pipeline> | The tool that tracks sales readiness content, if any. |
| <other tool> | Any other tool that copies the subject list. |
| <owner role> | The role that owns that tool. |

## Currency check

- Added the Subject Management path, the Course Catalog Subjects tab, and the two permissions.
- Marked the one-subject rule as the organization's default, because Cornerstone allows any number of subjects on a learning object.
- Added the deletion rule for retired subjects and the refresh delay for subject recommendations.
- The downstream tools in the checklist are the organization's own and were not audited.

## Sources

Cornerstone OnDemand help, checked on 2026-12-10, all pages last published 2026-12-07:

- Subject Management, https://help.csod.com/help/csod_0/Content/Catalog/Subjects/Subject_Management.htm
- Course Catalog - Subjects, https://help.csod.com/help/csod_0/Content/Catalog/Course_Catalog/Course_Catalog_Subjects.htm
- Learner Home - Training and Banner Carousels, https://help.csod.com/help/csod_0/Content/User/Learning/Learner_Home/Learner_Home_-_Training_and_Banner_Carousels.htm

## Related boilerplates

CS-01 Create an online class with the Content Uploader; CS-37 Reporting field reference; CS-43 Manage subjects and parent subjects.
