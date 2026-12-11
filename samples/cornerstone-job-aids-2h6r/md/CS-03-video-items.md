---
type: task
id: CS-03
title: Create and manage video items
kind: Job aid (Cornerstone)
system: Cornerstone OnDemand
version: 0.1 boilerplate
review-by: 2027-06-10
source: Former job aids, checked against Cornerstone public help 2026-12-10
---

# Create and manage video items

This job aid shows a catalog administrator how to upload a video learning object to Cornerstone and complete its catalog data.

Boilerplate: adapt the placeholders in angle brackets for the organization. Cornerstone screens and menu paths change between releases; confirm each path in the current release before relying on it.

## Purpose

A video learning object streams an uploaded video file to learners. A video file that meets the bit rate requirement is transcoded into standard audio and video formats and scaled for quality. Streaming adapts quality to each learner's connection and device. A video is created in two passes: first in Video Administration, in three steps (Add a Video, General Information, and Confirm), then in the Course Catalog. Video Administration can also embed a YouTube video instead of an upload, and where the organization has turned on the Content Manager, a video can be created there.

## Who uses this

- Catalog administrator: uploads the video and completes the catalog data.
- Course owner: supplies the video file, the description, and the duration, and checks quality.
- Competency curator: maps the video to competencies in the Competency Bank.
- LMS administrator (learning management system administrator): maintains the custom fields and the availability groups.

## Before you start

- The catalog administrator holds Video Administration - Manage and Course Catalog - Update, both in the Learning - Administration category.
- The course number is reserved in the <course number list>. See CS-20.
- The source video bit rate is above 134 kilobits per second (kbps). A file below that is not transcoded and plays poorly on high-resolution devices. Above 2500 kbps, Cornerstone does not guarantee clear playback. The recommended maximum source resolution is 1024 x 768 or 1080 x 720.
- The file is an MPG, MPEG, WMV, FLV, M4V, or MP4 file of at most 500 megabytes (MB). A file that is too large is reduced first with a video compression tool, such as HandBrake.
- Closed caption files, if any, are SRT or VTT files of at most 50 MB each, one per language, with at most 10 per video.
- The course owner has checked sound and picture in more than one media player.
- The Video Administration and Course Catalog route offers no price for a video; the Content Manager video workflow has a Pricing tab under Advanced Settings. On the legacy route, a video for paying external learners is placed in a curriculum that carries the price. See CS-08.

## Steps

### Upload the video

1. **Open video administration.** The catalog administrator selects Admin > Tools > Learning > Catalog Management > Videos, clicks Create a Video Course, and selects Upload a New Video.
2. **Upload the file.** The catalog administrator clicks Attach File, selects the file, and plays the preview to confirm it is the right video. Only one file can be attached. The administrator selects a language and clicks Upload File for each closed caption file, then clicks Next. If a learner opens the video before transcoding completes, Cornerstone plays the original file without streaming.
3. **Enter the general information.** The catalog administrator completes the fields in the table.

| Field | What to enter | Required |
|---|---|---|
| Title | The title followed by the course number, in the <title convention>, for example <example course title> \| <example course number>. Up to 500 characters. | Yes |
| Provider | <default provider>. Only an administrator with permission to edit training providers can change it later on the Course Console, so choose it correctly now. | Yes |
| Training Hours | The running time in hours and minutes, never zero or blank. Cornerstone treats the field as optional; the organization requires it. | Yes |
| Description | The description, written in the field, up to 5000 characters. Do not link to a description elsewhere, because a link reduces search precision. | Yes |
| Enable Video Preview | Leave cleared, so learners cannot watch the video without adding it to the transcript (the default). | No |
| Available Languages | The languages in which the video is offered. | Yes |
| Default Language | <default language>. | Yes |
| Custom fields | The organization's custom fields, completed as in CS-01 step 11: course number, minor version, discontinue-from date, course level, content owner, product release, catalog owner, export control, and any portfolio fields. | <as defined> |
| Comments or notes | Any notes about the video. | No |

4. **Confirm and finish.** On the Confirm step, the catalog administrator reviews the details, plays the video, and clicks Finish. The new video has no availability, evaluations, emails, skills, or competencies, so it is not complete until the catalog data in steps 5 to 12 is entered.

### Complete the catalog data

5. **Open the video in the Course Catalog.** The catalog administrator selects Admin > Tools > Learning > Catalog Management > Course Catalog and searches for the video.
6. **Add resources.** On the General tab, the catalog administrator may attach a supporting document, such as the slides shown in the video.
7. **Add prerequisites.** The catalog administrator clicks Add New Option, searches in the Select Training window, and adds each course. Courses added as separate options are alternatives, with at most 10 options of 50 items each. Whether every course in one option is required could not be confirmed in the help; confirm in the current release.
8. **Add one subject.** The catalog administrator clicks Add a Subject, searches or scrolls, and clicks the subject name. Exactly one subject is added, and its parent must match the <content owner field> under the <subject mapping> (default; set the organization's own rule).
9. **Leave competencies empty.** The catalog administrator does not add competencies on the video. Competency curators map learning objects in Admin > Tools > Performance Management > Competency Bank, with a minimum and maximum level. See CS-01 step 16.
10. **Skip tabs that are not used.** Skills, Acknowledgement, and Recommendations are left empty unless the organization decides otherwise. Approval Workflow is used only by exception, with the LMS administrator's help.
11. **Set availability.** The catalog administrator selects Group in the criteria list, adds the groups for the audience, clicks Done, and verifies Include Subordinates, Pre-Approved, and Register Upon Approval as in CS-18. Where the audience includes paying external learners, the video must also be in a priced curriculum.
12. **Set evaluations.** The catalog administrator leaves the reaction (level 1) evaluation empty when star ratings are used (default; set the organization's own rule). A knowledge (level 2) evaluation is added only on request, as in CS-01 step 20. The administrator clicks Save.

## Checks

- Training hours are greater than zero.
- The video plays for a test user in the target audience, and after transcoding it streams without long buffering.
- Exactly one subject is set and it matches the content owner.
- A video open to paying external learners carries a price in the Content Manager or is part of a priced curriculum.
- Closed captions, if uploaded, show in the right language in the player.

## Adapt for the organization

| Placeholder | What to put there |
|---|---|
| <course number list> | The list or tool where course numbers are reserved. |
| <title convention> | The rule for building titles. |
| <example course title> | A sample title used in training. |
| <example course number> | A sample course number in the organization's format. |
| <default provider> | The provider value used for all content the organization publishes. |
| <default language> | The default language of the portal. |
| <as defined> | Whether each custom field is required, as the LMS administrator defines it. |
| <content owner field> | The custom field that names the unit responsible for the content. |
| <subject mapping> | The table that pairs each content owner value with its allowed parent subjects. |

## Currency check

- The bit rate rule changed: the help now sets one source video threshold of 134 kbps, gives no audio minimum, and does not guarantee playback above 2500 kbps.
- The accepted file types and the 500 MB limit are now stated, with closed caption files of SRT or VTT up to 50 MB each.
- The statement that videos cannot be priced is narrowed to the legacy route, because the Content Manager video workflow has a Pricing tab.
- The provider can now be changed on the Course Console by an administrator with permission to edit training providers.
- Menu paths now start at Admin > Tools > Learning > Catalog Management, the YouTube embed option and the Confirm step are named, and permissions are named from the help.
- Prerequisite entry now uses the Select Training window; the meaning of several items in one option could not be confirmed.
- Not verified: whether the Course Catalog Pricing tab accepts a price for a video; the compression tool advice is the former guide's own.

## Sources

Cornerstone OnDemand help, checked on 2026-12-10; every page below was last published 2026-12-07:

- Video Administration - Manage Videos, https://help.csod.com/help/csod_0/Content/Catalog/Video_Administration/Video_Administration_Overview.htm
- Video Course - Create Overview, https://help.csod.com/help/csod_0/Content/Catalog/Video_Administration/Video_Course_-_Create_Overview.htm
- Video Course - Create - Step 1 - Add a Video, https://help.csod.com/help/csod_0/Content/Catalog/Video_Administration/Video_Course_-_Create_-_Step_1_-_Add_a_Video.htm
- Video Course - Create - Step 2 - General Information, https://help.csod.com/help/csod_0/Content/Catalog/Video_Administration/Video_Course_-_Create_-_Step_2_-_General_Information.htm
- Video Course - Create - Step 3 - Confirm, https://help.csod.com/help/csod_0/Content/Catalog/Video_Administration/Video_Course_-_Create_-_Step_3_-_Confirm.htm
- Video Course - Create - Step 4 - Course Catalog, https://help.csod.com/help/csod_0/Content/Catalog/Video_Administration/Video_Course_-_Create_-_Step_4_-_Course_Catalog.htm
- Video Streaming, https://help.csod.com/help/csod_0/Content/Video_Streaming/Video_Streaming.htm
- Content Manager - Create Video, https://help.csod.com/help/csod_0/Content/Content_Manager/Video/Create_Video.htm
- Video - Content Section (Content Manager), https://help.csod.com/help/csod_0/Content/Content_Manager/Video/Video_-_Content_Section.htm
- Video - Advanced Settings - Pricing (Content Manager), https://help.csod.com/help/csod_0/Content/Content_Manager/Video/Video_-_Advanced_Settings_-_Pricing.htm
- Course Console - Details, https://help.csod.com/help/csod_0/Content/Catalog/Course_Catalog/Course_Console/Course_Console_-_Details.htm
- Competency Bank - Overview, https://help.csod.com/help/csod_0/Content/Performance/Competency_Model/Competency_Bank.htm

## Related boilerplates

CS-01 Create an online class with the Content Uploader; CS-08 Create, maintain, and re-version curricula; CS-18 Set availability on a learning object; CS-20 Reserve a course number; CS-21 Phase out learning objects.
