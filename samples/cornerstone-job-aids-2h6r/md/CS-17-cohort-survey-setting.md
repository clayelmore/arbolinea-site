---
type: task
id: CS-17
title: Manage the standard reaction survey for a cohort
kind: Job aid (Cornerstone)
system: Cornerstone OnDemand
version: 0.1 boilerplate
review-by: 2027-06-10
source: Former job aids, checked against Cornerstone public help 2026-12-10
---

# Manage the standard reaction survey for a cohort

This job aid guides the LMS administrator in keeping or removing the standard reaction survey for a cohort in Cornerstone.

Boilerplate: adapt the placeholders in angle brackets for the organization. Cornerstone screens and menu paths change between releases; confirm each path in the current release before relying on it.

## Purpose

The organization sends a standard reaction (level 1) survey to every cohort by default. Each registered participant receives an email invitation the day after the cohort completes (default; set the organization's own rule). The LMS administrator can turn the survey off for one cohort. The survey is matched to the cohort by its course number, so each cohort needs a unique one.

## Who uses this

| Role | Responsibility |
|---|---|
| LMS administrator | Creates the cohort, sets its course number, and sets the survey exclusion. |
| Course owner | Decides whether a cohort is left out of the standard survey. |

## Before you start

- The program and cohort exist or are being created. See CS-16.
- The LMS administrator holds Social Learning Cohorts - Manage to create cohorts, or Social Learning Cohorts - Edit to edit existing ones. Both are in the Learning - Administration category.
- The organization has defined the <survey exclusion field> on cohorts and connected the <survey tool> that sends the invitations.
- The course owner has said whether the cohort takes the standard survey.

## Steps

1. **Open the cohort.** The LMS administrator goes to Admin > Tools > Learning > Catalog Management > Programs and Cohorts and clicks the View Cohorts icon for the program. The administrator then clicks Create New Cohort, or selects Edit Cohort in the Options column for an existing cohort.
2. **Enter a unique cohort course number.** The LMS administrator enters, in the field the organization uses for the cohort course number, a number that no other cohort uses, for example <example cohort number>. The <survey tool> uses it to send the survey to the right cohort. The current help lists no Course Number field on the cohort General step; confirm in the current release where the field appears. If course codes are active in the portal, Cornerstone also generates a course code for the cohort on save.
3. **Decide whether to remove the survey.** The LMS administrator keeps the survey unless the course owner asks to remove it.
4. **Remove the survey, when asked.** The LMS administrator selects the <survey exclusion field> on the cohort. The current help does not show custom fields on the cohort General step; confirm in the current release which step holds the field.
5. **Set it in time.** The LMS administrator sets the exclusion while the cohort is being created or before its End Date. Cornerstone allows cohort settings to be edited only before the End Date, and on that date learners who have met every requirement move to Completed.
6. **Save the cohort.** The LMS administrator selects Save. When editing, Save is available on each step; when creating, the administrator saves on the last step, Cohort Details.

## Checks

- The cohort course number is unique.
- The <survey exclusion field> matches the course owner's decision.
- The setting was made before the cohort End Date.

## Adapt for the organization

| Placeholder | What to put there |
|---|---|
| <survey exclusion field> | The cohort custom field that leaves a cohort out of the standard reaction survey. |
| <survey tool> | The tool or automation that sends the standard reaction survey. |
| <example cohort number> | An example of a unique cohort course number. |

## Currency check

- Added the cohort menu path and the two cohort permissions with their category, as the current help names them.
- Replaced the rule that the setting locks when the cohort completes with the help's rule that cohort settings can be edited only before the End Date.
- Could not verify a Course Number field or any custom field on the cohort screens, because the help lists neither on the General step; both steps now say to confirm in the current release.
- The survey itself, its timing, and the <survey tool> are the organization's own and were not audited.

## Sources

Cornerstone OnDemand help, checked on 2026-12-10, all pages last published 2026-12-07:

- Cohort - Create/Edit Overview, https://help.csod.com/help/csod_0/Content/Catalog/Programs_and_Cohorts/Cohort_Create_Edit_Overview.htm
- Cohort - Create/Edit - Step 1 - General, https://help.csod.com/help/csod_0/Content/Catalog/Programs_and_Cohorts/Cohort_-_Create_-_Step_1_-_General.htm
- Cohort - Create/Edit - Step 5 - Cohort Details, https://help.csod.com/help/csod_0/Content/Catalog/Programs_and_Cohorts/Cohort_-_Create_-_Step_5_-_Cohort_Details.htm
- Manage Cohorts, https://help.csod.com/help/csod_0/Content/Catalog/Programs_and_Cohorts/Manage_Cohorts.htm

## Related boilerplates

CS-06 Create, edit, and cancel sessions; CS-16 Create programs and cohorts.
