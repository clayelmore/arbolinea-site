---
type: task
id: CS-04
title: Preview online content before publishing
kind: Job aid (Cornerstone)
system: Cornerstone OnDemand
version: 0.1 boilerplate
review-by: 2027-06-10
source: Former job aids, checked against Cornerstone public help 2026-12-10
---

# Preview online content before publishing

This job aid shows a catalog administrator or a course owner how to preview a draft online class in Cornerstone before it is published.

Boilerplate: adapt the placeholders in angle brackets for the organization. Cornerstone screens and menu paths change between releases; confirm each path in the current release before relying on it.

## Purpose

A draft online class can be launched in preview before learners can see it. Preview finds broken packages, missing media, and content that depends on an unsupported browser plug-in. A problem found in preview is fixed in the package, which avoids a new version or a second publication.

## Who uses this

- Catalog administrator: previews every online class before publishing it.
- Course owner: previews the content and reports issues to the catalog administrator.
- LMS administrator (learning management system administrator): grants the preview security role to people who are not catalog administrators.

## Before you start

- Catalog administrators can preview because they hold Course Catalog - View, in the Learning - Administration category. The help names no separate preview permission, so anyone else receives a security role with Course Catalog - View, requested from the LMS administrator through the <ticketing tool>.
- The online class has been uploaded and is in draft status. See CS-01.
- The course title or course number is known.

## Steps

1. **Open the Course Catalog.** The reviewer signs in to Cornerstone at <portal address> and selects Admin > Tools > Learning > Catalog Management > Course Catalog.
2. **Search for the draft.** The reviewer enters the course title, the course number, or both, and clicks Search. If no result appears, the status filter is still excluding drafts. A course uploaded in the last 15 minutes may not yet appear in Enhanced Search.
3. **Switch the filter to draft.** The reviewer sets the Status filter to Draft and may also select Created By Me. The results list the draft course.
4. **Open the Actions menu.** The reviewer opens the Actions drop-down in the row of the draft course. Clicking the title instead opens the Course Console, where View Details shows only the Training Details page and the Preview link serves materials and videos only.
5. **Launch the preview.** The reviewer selects Preview. The content loads in the same way it would for a learner.
6. **Review the content.** The reviewer checks that every page, media item, and interaction plays as expected, and that completion is reached.
7. **Check for unsupported plug-ins.** The reviewer runs at least one preview with default settings in the latest stable version of a browser on Cornerstone's supported list. The legacy browsers that Cornerstone stopped supporting in July 2021 are not used. If the content asks for a retired plug-in, such as Adobe Flash Player, or fails to play, the content is not fit to publish.
8. **Report the result.** If issues are found, the course owner tells the catalog administrator. If no issues are found, the catalog administrator completes publication. See CS-01.
9. **Stop publication of a dependent course.** If any reviewer sees that the course needs a retired plug-in, the reviewer tells the administrator shown as Created By in the catalog. That administrator informs the content developer, and nobody publishes the course until the content is rebuilt.

## Checks

- The course stays in draft until the preview passes.
- The preview was run in at least one supported browser with default settings.
- Issues found are recorded in the <ticketing tool> and sent to the content developer.

## Adapt for the organization

| Placeholder | What to put there |
|---|---|
| <ticketing tool> | The tool used to request the preview role and to record content issues. |
| <portal address> | The web address of the organization's Cornerstone portal. |

## Currency check

- The Course Catalog path is now Admin > Tools > Learning > Catalog Management > Course Catalog.
- Preview of a draft online class is launched from the Actions drop-down in the catalog results, not from the Course Console, whose Preview link now serves materials and videos only.
- The help names no preview permission; the role is now described through Course Catalog - View.
- The supported browsers are now named from the help, and the note on Enhanced Search indexing time is added.
- Not verified: the default value of the Status filter, and whether the Content Manager offers a preview of a draft online class, because the help does not describe one.

## Sources

Cornerstone OnDemand help, checked on 2026-12-10; every page below was last published 2026-12-07:

- Course Catalog Search, https://help.csod.com/help/csod_0/Content/Catalog/Course_Catalog/Course_Catalog_-_Search_-_New.htm
- Course Console - Details, https://help.csod.com/help/csod_0/Content/Catalog/Course_Catalog/Course_Console/Course_Console_-_Details.htm
- Content Uploader - Upload Files, https://help.csod.com/help/csod_0/Content/Content/Content_Uploader/Create_New_Online_Course/Content_Uploader_-_Upload_Files.htm
- Content Uploader - Create an Online Course - Overview, https://help.csod.com/help/csod_0/Content/Content/Content_Uploader/Create_New_Online_Course/Create_an_Online_Course_-_Overview.htm
- Content Manager - Search Content, https://help.csod.com/help/csod_0/Content/Content_Manager/Content_Manager_-_Search.htm
- General Minimum Requirements, https://help.csod.com/help/csod_0/Content/General_Minimum_Requirements.htm

## Related boilerplates

CS-01 Create an online class with the Content Uploader; CS-34 Web-based training specification.
