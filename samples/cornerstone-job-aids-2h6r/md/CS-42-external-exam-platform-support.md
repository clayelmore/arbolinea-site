---
type: task
id: CS-42
title: "External exam platform: curriculum structure and login support"
kind: Job aid (Cornerstone)
system: Cornerstone OnDemand
version: 0.1 boilerplate
review-by: 2027-06-10
source: Former job aids, checked against Cornerstone public help 2026-12-10
---

# External exam platform: curriculum structure and login support

This job aid helps the learner support desk explain how a certification curriculum in Cornerstone connects to <exam platform>, and resolve the login problems learners report.

Boilerplate: adapt the placeholders in angle brackets for the organization. Cornerstone screens and menu paths change between releases; confirm each path in the current release before relying on it.

## Purpose

Some certifications end in a proctored exam that runs outside Cornerstone, in <exam platform>, under the watch of <proctoring vendor>. The learner registers in Cornerstone, and the registration creates the learner's profile and exam authorization in <exam platform>. Most support requests arise when that profile is missing or the learner cannot sign in. This job aid gives the support desk the structure to check and the fixes to apply.

## Who uses this

| Role | Part in this job aid |
|---|---|
| Learner support desk | Checks the learner's curriculum, resends login details, and resolves login problems. |
| Learning management system (LMS) administrator | Builds the certification curriculum and enrolls learners by proxy where needed. |
| Exam owner | Owns the exam and approves exceptions to the attempt rules. |
| Platform contact | Manages the exam authorizations in <exam platform> and handles requests the support desk cannot complete. |

## Before you start

- The support desk can view learner transcripts in Cornerstone.
- The support desk has an administrator account in <exam platform> that can search candidates and resend login details.
- The learner has registered for the certification curriculum in Cornerstone. See CS-41 for the learner's side of the process.

## How the curriculum is structured

A certification curriculum that ends in a proctored exam usually holds these items, in this order.

| Item | What it does |
|---|---|
| Terms acceptance item | A form in which the learner accepts the exam terms and conditions. The learner must complete it first; a lower sequence number than the exam item sets that order. A training form can sit in a curriculum only with the Curriculum Player, and forms built in the newer Form Management cannot be added. |
| Exam item | The item that holds the exam. It may be a proctored exam in <exam platform> or a non-proctored exam in Cornerstone. A proctored exam is watched through the learner's webcam. |
| Credit item | An optional item that records points or credits the learner earns for the certification, where the organization uses them. |

The title of the curriculum follows the organization's pattern, for example <example course title> pipe <example course number>.

## Steps

### Check the conditions for the exam platform profile

1. **Check the terms item.** The support desk opens the learner's transcript, selects the curriculum title to open its Training Details, and confirms that the terms acceptance item is complete.
2. **Check the exam item.** The support desk confirms that the exam item shows In Progress.
3. **Check the wait time.** When both conditions are met, <exam platform> creates the profile and the exam authorization within <profile wait time>. The support desk asks the learner to wait until that time has passed.
4. **Confirm the email.** When the profile is ready, the learner receives an email from <exam platform> with the login details. The support desk asks the learner to check the spam or junk folder.

### Find the learner in the exam platform

5. **Sign in.** The support desk signs in to the administrator dashboard of <exam platform>.
6. **Search the candidate.** The support desk opens the candidate search and searches by the learner's email address, which matches the email address in Cornerstone. The support desk selects the search icon next to the result to open the profile.
7. **Read the profile tabs.** The profile has 3 tabs: Personal Details, with the name and address; Exam Results, with the result of each attempt; and Exam Authorization, with the exams the learner may take. The learner schedules each exam from its authorization.

### Resend the login details

8. **Resend the email.** If the learner meets both conditions, the wait time has passed, and no email arrived, the support desk resends the login email from the candidate profile.
9. **Reset the password.** If the learner has forgotten the password, the support desk resets it from the candidate profile and resends the login email.
10. **Explain the password rules.** The support desk tells the learner the password rules as <exam platform> states them: 8 to 20 characters, at least 2 uppercase letters, at least 2 lowercase letters, at least 2 numbers, and no spaces (confirm with the platform).

### Resolve common login problems

| Problem | What the support desk does |
|---|---|
| No login email after the wait time | Confirms that the terms item is complete and the exam item is in progress, then resends the email. |
| The learner completed the terms item but the exam item is not in progress | Asks the learner to open the exam item in Cornerstone, or asks the LMS administrator to check the registration. |
| The password does not work after a reset | Asks the learner to try <alternate user name> as the user name instead of the email address. |
| The exam does not appear on the dashboard | Confirms that the exam item is in progress and that <profile wait time> has passed. |
| The learner tried to book directly with <proctoring vendor> | Explains that all bookings happen in <exam platform>. See CS-41. |

### Authorize an additional attempt

11. **Check the attempts used.** The support desk checks the Exam Results tab. A learner has <attempt limit> attempts at a proctored exam by default (default; set the organization's own rule).
12. **Apply the waiting period.** After the last failed attempt, the learner waits <waiting period> before requesting another attempt through the support desk (default; set the organization's own rule).
13. **Handle an exception.** If the learner asks for an attempt before the waiting period ends, the support desk obtains approval from the learner's line manager and the exam owner first.
14. **Find the reauthorization item.** The support desk searches the Course Catalog, at Admin > Tools > Learning > Catalog Management > Course Catalog, for the reauthorization item of the exam, for example <example course number> with a reauthorization suffix. The title search finds the number when it is part of the title.
15. **Enroll the learner.** If the item exists and the learner is eligible, the LMS administrator enrolls the learner in it. The current help delivers this through the Learning Assignment Tool, at Admin > Tools > Learning > Learning Assignment Tool, with a standard assignment set to Assigned, Approved, and Registered. See CS-28. Each reauthorization adds 1 attempt.
16. **Wait for the authorization.** The item must show In Progress in Cornerstone. The new attempt reaches the learner's dashboard in <exam platform> within <reauthorization wait time>.
17. **Escalate if no item exists.** If no reauthorization item exists, the support desk sends the request to the <platform contact>.

## Checks

- The learner's transcript shows the terms item complete and the exam item in progress.
- The candidate profile in <exam platform> shows the exam under Exam Authorization.
- The learner confirms a successful sign-in to <exam platform>.

## Adapt for the organization

| Placeholder | What to put there |
|---|---|
| <exam platform> | The external platform that delivers the exam and holds the scheduling dashboard. |
| <proctoring vendor> | The vendor that delivers remote proctoring. |
| <example course title> | A sample curriculum title in the organization's pattern. |
| <example course number> | A sample course number in the organization's format. |
| <profile wait time> | How long the exam platform takes to create the profile after both conditions are met, for example 24 to 48 hours. |
| <alternate user name> | Any other identifier the exam platform accepts as a user name, such as an employee or LMS user ID. |
| <attempt limit> | The number of attempts a learner has at a proctored exam, for example 3. |
| <waiting period> | The wait after the last failed attempt, for example 90 days. |
| <reauthorization wait time> | How long an extra attempt takes to reach the exam platform, for example 4 to 8 hours. |
| <platform contact> | The person or team that manages exam authorizations in the exam platform. |

## Currency check

- Audited only the Cornerstone parts: the curriculum structure, the transcript checks, the catalog search, and the enrollment. The steps in <exam platform> describe a third-party platform through placeholders and were left as they are.
- Added the Curriculum Player and Form Management limits for a form inside a curriculum, and the sequence rule that puts the terms item first.
- Added the Course Catalog path and replaced proxy enrollment with the Learning Assignment Tool, which the current help uses for enrolling a user directly.
- Could not verify how the exam item status reaches <exam platform>, because that connection is the organization's own integration.

## Sources

Cornerstone OnDemand help, checked on 2026-12-10, all pages last published 2026-12-07:

- Curriculum - Create - Step 6 - Structure, https://help.csod.com/help/csod_0/Content/Catalog/Curriculua_Administration/Create_Curriculum/Curriculum_-_Create_-_Step_6_-_Structure.htm
- Universal Profile - Transcript Overview, https://help.csod.com/help/csod_0/Content/User/Universal_Profile/Transcript/Universal_Profile_-_Transcript_Overview.htm
- Course Catalog Search, https://help.csod.com/help/csod_0/Content/Catalog/Course_Catalog/Course_Catalog_-_Search_-_New.htm
- Learning Assignment Tool - Overview, https://help.csod.com/help/csod_0/Content/Learning_Assignment_Tool/Learning_Assignment_Tool_-_Overview.htm
- Standard Learning Assignment - Create, https://help.csod.com/help/csod_0/Content/Learning_Assignment_Tool/Learning_Assignment_Use_Cases/Standard_Learning_Assignment_-_Create.htm

## Related boilerplates

CS-13 Certifications; CS-14 Create a certification object; CS-15 Proctored exams; CS-28 Proxy enrollment; CS-41 Remote proctored exam, learner guide.
