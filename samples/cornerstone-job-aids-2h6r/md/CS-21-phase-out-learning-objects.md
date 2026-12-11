---
type: task
id: CS-21
title: Phase out learning objects
kind: Job aid (Cornerstone)
system: Cornerstone OnDemand
version: 0.1 boilerplate
review-by: 2027-06-10
source: Former job aids, checked against Cornerstone public help 2026-12-10
---

# Phase out learning objects

This job aid shows a catalog administrator how to check and deactivate an event, a curriculum, an online class, a video, a material, or a test in Cornerstone.

Boilerplate: adapt the placeholders in angle brackets for the organization. Cornerstone screens and menu paths change between releases; confirm each path in the current release before relying on it.

## Purpose

A learning object is phased out when a replacement exists, the content is outdated, the product has reached <end-of-maintenance milestone>, there has been no demand for <demand period>, or the delivery capability (lab or instructor) no longer exists. Deactivation removes the learning object from use. The checks before deactivation protect curricula, competencies, enrolled learners, and links. This job aid does not cover the internal and external communication plan for a phase-out.

## Who uses this

- Catalog administrator: runs the checks and deactivates.
- Curriculum owner: agrees on a replacement or removal in each affected curriculum.
- Competency curator: updates competency development actions.
- Learner support desk: informs waitlisted, interested, and enrolled learners.
- Test requestor: confirms deactivation of a standalone test.

## Before you start

- The phase-out decision and the planned date are agreed with the course owner.
- Any replacement learning object is identified.
- The catalog administrator can run a transcript report, because a transcript report is the only way to list enrolled users of some types.
- The catalog administrator holds Course Catalog - Update and Curricula Admin - Manage, both in the Learning - Administration category, and Waitlists - View for events.

## Steps

### Phase out an event

1. **Enter the discontinue date.** As soon as the phase-out date is known, the catalog administrator enters it in the <discontinue-from date field> on the event's properties. The field has no effect in Cornerstone itself; the <training ordering tool> and the <offer catalog tool> may read it to stop new requests after that date.
2. **Check curricula.** The catalog administrator searches Admin > Tools > Learning > Catalog Management > Curricula for curricula that contain the event, with Include Inactive selected and Expand used to see earlier versions. The help does not describe a search by contained training; confirm in the current release, or use a report. An inactive event should not remain in an active curriculum. With the curriculum owner, the administrator adds a replacement or removes the event.
3. **Check future sessions.** In ILT > Manage Events & Sessions (ILT is instructor-led training), the catalog administrator searches for the event and clicks View Sessions to confirm that it has no future sessions.
4. **Check the waitlist.** In ILT > Manage Events & Sessions, the catalog administrator clicks Waitlists, searches by title, vendor, session ID, or locator number, and lists learners waiting for a session on the By User or By Session tab. The learner support desk emails them about the phase-out and the alternatives.
5. **Check interest tracking.** The catalog administrator lists learners who registered interest in the event. The help mentions the interest tracking list but does not describe its page; confirm the path in the current release. The learner support desk emails them about the phase-out and the alternatives.
6. **Check the Competency Bank.** The catalog administrator finds the competencies linked to the event and opens each one in the Competency Bank (Admin > Performance > Competency Bank in the source release; confirm in the current release). With the competency curator, the administrator adds the replacement or removes the event. In the source release, removing a learning object in the Competency Bank affected only the current competency version, and removing a competency from the learning object in the Course Catalog, at Admin > Tools > Learning > Catalog Management > Course Catalog, removed it from every version.
7. **Deactivate.** An event cannot be deleted. The catalog administrator selects Edit Event in the event's Options menu and clears Active on the Properties page, or clears the active option on the Course Catalog General tab. Deactivating an event deactivates all its sessions. If the event carries a portfolio status field, the administrator sets it to inactive.

### Phase out a curriculum

8. **Remove availability first, if wanted.** To stop new registrations, the catalog administrator may remove the availability groups. The curriculum then drops out of Global Search results, and registered learners are not affected.
9. **Check parent curricula.** The catalog administrator searches Admin > Tools > Learning > Catalog Management > Curricula for curricula that contain this curriculum, including earlier versions. With the curriculum owner, the administrator adds a replacement or removes the nested curriculum.
10. **Check enrollments.** The catalog administrator runs a transcript report for learners with status In Progress or Registered. The administrator gives the learner support desk the list and the exact message to send, naming the replacement or stating that there is none.
11. **Check external references.** The catalog administrator updates or removes links to the curriculum in the <learning portal> and in the <learning priority list>.
12. **Check the Competency Bank.** The catalog administrator updates competency development actions as in step 6.
13. **Deactivate.** On the Curricula Administration page, the catalog administrator clears the Status check box for the curriculum. If the portal asks for an audit comment, the administrator enters one and confirms. The administrator sets any portfolio status field to inactive.

### Phase out an online class, a video, or a material

14. **Remove availability first, if wanted.** The catalog administrator may remove the availability groups to stop new registrations, as in step 8.
15. **Check enrollments.** The catalog administrator runs a transcript report, which is the only way to see who is enrolled. Learners with status In Progress or Registered are informed through the learner support desk, as in step 10. Learners who have not completed the item keep it on the transcript after deactivation but can no longer complete it.
16. **Check curricula.** The catalog administrator searches Admin > Tools > Learning > Catalog Management > Curricula, including earlier versions, and agrees on a replacement or removal with each curriculum owner.
17. **Deactivate.** On the Course Catalog General tab, the catalog administrator clears the option that makes the training active, and sets any portfolio status field to inactive. Deactivation applies to every version of the item. Several items can be deactivated at once with Batch Edit and Edit Active, which is available only with Enhanced Search turned off.

### Phase out a test

18. **Identify the test's purpose.** The catalog administrator decides which of the three uses below applies, because each follows a different path.
19. **Pre-test or post-test of a course.** The catalog administrator searches the catalog by the main part of the course number, such as <example course number stem>, to see whether the related course is still active. Tests usually share the course number with a test code letter, such as <test code>. If the course is inactive, the test may be deactivated after the enrollment check in step 22.
20. **End test of a curriculum or certification.** The test follows the curriculum or certification it belongs to. When the curriculum has no learners In Progress, they have also finished the test inside it, and the test may be deactivated.
21. **Standalone assessment test.** A test built for one assessment project, often with a dedicated number such as <assessment test number pattern>, has no related course. When creating it, the catalog administrator agrees on the delivery window with the requesting team and sets the automatic deactivation date. A standalone test used by team leaders is deactivated only on request, or after the catalog administrator consults the requestor. If such a test has not been used for <demand period>, the administrator contacts the requestor to confirm deactivation.
22. **Check test enrollments.** The catalog administrator runs a transcript report for the test. If any user shows the status Registered, the test stays active. If all users show Complete, the administrator may proceed, and the latest attempt date shows the last use. The Test Engine, at Admin > Tools > Learning > Catalog Management > Tests, lists Print, Copy, Edit, Edit Evaluation, View, Remove, and Review in its Options column; the help describes no per-test user list there, so confirm in the current release.
23. **Deactivate the test.** The catalog administrator clears the active option for the test on the Course Catalog General tab, or in the Test Engine. A test that a user has registered for cannot be removed, only made inactive. Any portfolio status field is set to inactive.

### Schedule automatic deactivation

24. **Set a deactivation date, with care.** On the Course Catalog General tab, the catalog administrator selects Deactivate this course and enters a date. The option works only while the training is active, and clearing the active option clears the date. The date must be in the future; today and past dates are rejected. On that date, at 8 AM UTC (Coordinated Universal Time), Cornerstone sets the item and all its versions to Inactive. Batch Edit offers the same date as Deactivate Selected Training On, and the Training Deactivation email can warn the administrator beforehand. Cornerstone runs none of the checks above, so the administrator completes them before the date.

## Checks

- No active curriculum contains the deactivated learning object.
- No competency in its current version lists the learning object.
- No learner is left In Progress or Registered without having been informed.
- No link in the <learning portal> or the <learning priority list> points to the learning object.
- An event has no future sessions, waitlist, or interest left open.

## Adapt for the organization

| Placeholder | What to put there |
|---|---|
| <end-of-maintenance milestone> | The product lifecycle stage after which training is no longer needed. |
| <demand period> | The period without demand that triggers a phase-out review, for example 1 year. |
| <discontinue-from date field> | The custom field that holds the planned discontinuation date. |
| <training ordering tool> | The tool used to request sessions, if any. |
| <offer catalog tool> | The tool that publishes the training offer, if any. |
| <learning portal> | The pages or collections outside Cornerstone that link to training. |
| <learning priority list> | The list of priority learning per audience, if any. |
| <example course number stem> | The main part of a sample course number. |
| <test code> | The delivery format code used for tests. |
| <assessment test number pattern> | The number pattern used for standalone assessment tests. |

## Currency check

- Updated the Curricula and Course Catalog paths to Admin > Tools > Learning > Catalog Management, and added the Test Engine path.
- Added the permissions, the waitlist search fields and tabs, and View Sessions for future sessions.
- Replaced the Active check box under Options with the current controls: the event Properties page, the curriculum Status check box, and the Course Catalog General tab, plus Batch Edit.
- Added that deactivation covers all versions and all sessions of an event, that learners keep incomplete items but cannot complete them, and the 8 AM UTC deactivation time.
- Replaced the Test Engine folder icon check with a transcript report, because the help lists no such option.
- Could not verify the Interest Tracking page, the Competency Bank path, or the competency version behavior, because the help pages found do not describe them.

## Sources

Cornerstone OnDemand help, checked on 2026-12-10, all pages last published 2026-12-07:

- Course Catalog - General, https://help.csod.com/help/csod_0/Content/Catalog/Course_Catalog/Course_Catalog_-_General.htm
- Course Catalog - Batch Edit - Active, https://help.csod.com/help/csod_0/Content/Catalog/Course_Catalog/Batch_Edit/Course_Catalog_-_Batch_Edit_-_Active.htm
- Curricula Administration, https://help.csod.com/help/csod_0/Content/Catalog/Curriculua_Administration/Curricula_Administration_Overview.htm
- ILT Event Overview - Search for Events, https://help.csod.com/help/csod_0/Content/ILT/ILT_Events/ILT_Event_Overview_-_Search_for_Events.htm
- Session Roster - Roster - Waitlists, https://help.csod.com/help/csod_0/Content/ILT/Session_Roster/Manage_Session_Waitlist.htm
- Test Engine Administration, https://help.csod.com/help/csod_0/Content/Content/Test_Engine/Test_Engine_Administration_-_Overview.htm

## Related boilerplates

CS-05 Create and maintain instructor-led events; CS-06 Create, edit, and cancel sessions; CS-08 Create, maintain, and re-version curricula; CS-11 Tests and quizzes; CS-13 Certifications; CS-19 Create training deep links; CS-37 Reporting field reference.
