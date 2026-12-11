---
type: task
id: CS-01
title: Create an online class with the Content Uploader
kind: Job aid (Cornerstone)
system: Cornerstone OnDemand
version: 0.1 boilerplate
review-by: 2027-06-10
source: Former job aids, checked against Cornerstone public help 2026-12-10
---

# Create an online class with the Content Uploader

This job aid takes a catalog administrator from a packaged web-based training (WBT) file to a published online class in Cornerstone.

Boilerplate: adapt the placeholders in angle brackets for the organization. Cornerstone screens and menu paths change between releases; confirm each path in the current release before relying on it.

## Purpose

An online class is the Cornerstone learning object for self-paced content packaged to one of four standards: Sharable Content Object Reference Model (SCORM) 1.2, SCORM 2004 (3rd edition), Aviation Industry Computer-Based Training Committee (AICC), or Experience API (xAPI, also called Tin Can). The Content Uploader loads one or more packages, creates each as a draft, and supports later version management. The Modify Content feature allows a minor content change without creating a new version; its zip file must be under 5 gigabytes (GB), hold one course, and keep a structure similar to the original. Where the organization has turned on the Content Manager, an online class can also be created there; this job aid follows the Content Uploader and Course Catalog route. This job aid covers upload, the catalog fields, the catalog tabs, preview, and publication, so that every online class reaches learners complete and correctly made available.

## Who uses this

- Catalog administrator: uploads the package, completes the fields, and publishes.
- Course owner: supplies the package, the description, and the duration, and previews the content.
- Competency curator: maps the online class to competencies in the Competency Bank.
- LMS administrator (learning management system administrator): grants the publishing permission and maintains the custom fields and availability groups.

## Before you start

- The catalog administrator holds Online Class - Upload, the only permission that opens the Content Uploader, and Online Class - Publish, which adds the Publish button. Both are in the Learning - Administration category, as are Course Catalog - View and Course Catalog - Update, which the catalog tabs need. A team without publishing rights submits a request through <publishing request form> instead.
- The Content Uploader is activated in the portal under Admin > Tools > Learning > Learning Preferences > Feature Activation Preferences.
- The course owner provides one zip file per course. Each zip file holds exactly one standard: SCORM 1.2, SCORM 2004, AICC, or xAPI. A file may be up to 2 GB. An xAPI package holds exactly one tincan.xml file, which marks the root of the package.
- The course number is reserved in the <course number list> before upload. See CS-20.
- The course description follows the <course description standard>.
- The target audience is decided, so that the availability groups and the price can be chosen. See CS-18.

## Steps

### Upload the package

1. **Open the Content Uploader.** The catalog administrator selects Admin > Tools > Learning > Content Uploader.
2. **Add the files.** The catalog administrator drags the zip files into the Upload Files box or clicks Add Files and selects them from the computer. The upload starts as soon as a file is selected. More than one file may be uploaded at the same time.
3. **Watch the upload status.** A progress bar shows each file. A finished file moves to the Processing section while Cornerstone checks it. A file with problems shows Critical Error; the catalog administrator clicks View Error Report, fixes the package, and uploads it again. Refresh in the Options drop-down updates the statuses. The help does not say whether the window must stay open during upload, so the administrator keeps it open until each file reaches Processing (confirm in the current release).
4. **Select the provider.** In the Needs Provider section, the catalog administrator clicks Select Provider, searches by provider name or pages through the flyout, selects the provider, and clicks Done. Use <default provider> for all content the organization publishes (default; set the organization's own rule). The file moves to Draft Ready, and Cornerstone creates a draft in the Course Catalog.
5. **Open the catalog.** The catalog administrator clicks View Catalog. Cornerstone opens the Course Catalog, filtered to online classes in Draft status.
6. **Open the Course Console.** The catalog administrator clicks the course title. The Course Console shows a Content section with the content source, the content type (for example SCORM 1.2), and the file name. A Publish button sits to the right of the title of a draft, and the Options drop-down offers Edit, View Details, and Create Version.

### Complete the Course Console

7. **Enter the training hours.** On the Course Console, the catalog administrator clicks Training Hours, enters the duration in hours and minutes, and clicks the green check mark. The duration must not be zero or blank. Other header fields, such as title, price, keywords, and description, are edited the same way.
8. **Do not publish yet.** The organization's custom fields are not shown on the Course Console. The catalog administrator selects Edit and completes the catalog tabs in steps 9 to 20 before publishing.

### Complete the General tab

9. **Enter the general fields.** The catalog administrator completes the standard fields in the table below.

| Field | What to enter | Required |
|---|---|---|
| Title | The course title followed by the course number, in the <title convention>, for example <example course title> \| <example course number>. | Yes |
| Provider | <default provider>. Only an administrator with the Edit Online Course Providers permission can change it later, so choose it correctly at upload. | Yes |
| Description | The description in HTML, up to 5000 characters, following the <course description standard>. Text in PDF, Word, or Rich Text Format, and links to a description, are not supported. Do not repeat catalog metadata in the description. | Yes |
| Resources | An optional supporting document for the learner. | No |
| Objectives | The course objectives, only when the description does not already contain them. | No |
| Available Languages | The languages in which the course is offered. | Yes |
| Default Language | <default language>. | Yes |
| Compatibility Mode | None (default; confirm with the course owner if the package needs another mode). The setting affects only a legacy browser that Cornerstone no longer supports. | Yes |

10. **Apply the description standard.** The catalog administrator uses only the section headings that the <course description standard> defines, spelled exactly as defined, because search and display features may rely on them. A common set is brief description, learning objectives, target group, prerequisites, and contents. The description field accepts 5000 characters, including the HTML tags.
11. **Enter the custom fields.** The catalog administrator completes the organization's custom fields. The table lists the custom fields that a catalog commonly needs; the LMS administrator replaces it with the organization's own list.

| Field | What to enter | Required |
|---|---|---|
| <course number field> | The course number only, without the title, in the <course number format>. Deep links may rely on this value. See CS-19. | Yes |
| <minor version field> | The minor version of the course, for example 2.1. | Yes |
| <discontinue-from date field> | The planned date from which the course is discontinued, if known. See CS-21. | No |
| <course level field> | One value from the <course level scale>, for example awareness, standard, advanced, or expert. | Yes |
| <content owner field> | The unit responsible for the content. The value must match the parent subject chosen in step 15, according to the <subject mapping>. | Yes |
| <product release field> | The product release the course covers, where relevant. | No |
| <catalog owner field> | The catalog owner responsible for the item, not the person who builds it. Record the subject matter expert in the comments field if that person differs. | Yes |
| <export control field> | One value from the <export control values> that the organization's trade compliance function defines. Content and learner location together decide access. | Yes |
| <intellectual property owner field> | The owner of the intellectual property in the content. | No |
| <portfolio fields> | The planning values that the organization's portfolio and offer tools read, such as planned readiness date, delivery strategy, intended audience, and status. | No |
| <finance code field> | The code used for internal cost transfer, from the <finance code list>. | <yes or no> |
| Comments or notes | Any notes about the course. | No |

12. **Set equivalencies where credit is shared.** Under Training Equivalents, the catalog administrator uses training equivalencies (default; set the organization's own rule). The administrator clicks Add Training Equivalents, searches for the equivalent course, and clicks Add. Viewing or editing equivalencies also needs the LO Equivalency Report permission, in the Reports - Training category. When a learner who has completed the equivalent course registers for this course, Cornerstone records the status Completed Equivalent on the transcript.
13. **Choose the equivalency options.** Bidirectional gives credit in both directions; each course then shows the status that matches what the learner completed. Bidirectional is rarely needed. Apply Retroactively is a one-time action. When the administrator selects it and saves, a pop-up shows the estimated number of transcript records affected, counting every user who has both courses on the transcript. Continue updates those transcripts and Cancel abandons the action.

### Complete the other catalog tabs

14. **Add prerequisites.** On the Prerequisites tab, the catalog administrator clicks Add New Option, searches in the Select Training window, clicks Add next to each course, and confirms. Courses added as separate options are alternatives, so the learner completes any one option. A course has at most 10 options, each with at most 50 items. The help states that completing one item within an option satisfies that option, while the former guide treated every course in an option as required; confirm in the current release before relying on either rule.
15. **Add one subject.** On the Subjects tab, the catalog administrator clicks Add a Subject, searches or scrolls, and clicks the subject name. Exactly one subject is added to each course (default; set the organization's own rule). The parent subject must match the <content owner field> according to the <subject mapping>.
16. **Leave competencies empty.** The catalog administrator does not add competencies on the course. A competency added on the course has no minimum or maximum level and applies to the current competency version only, so the course is recommended for every level. Competency curators map learning objects in Admin > Tools > Performance Management > Competency Bank instead, and must set the minimum and maximum level for each mapping.
17. **Skip tabs that are not used.** Skills, Acknowledgement, Recommendations, and Training Units are left empty unless the organization decides otherwise. Approval Workflow is used only by exception, with the LMS administrator's help.
18. **Set availability.** On the Availability tab, the catalog administrator selects Group in the criteria list, searches, and adds the groups for the target audience with the plus icon, then clicks Done. The administrator verifies the Include Subordinates, Pre-Approved, and Register Upon Approval check boxes. Use the settings in CS-18, for example <internal employee availability group> pre-approved, <internal non-employee availability group> not pre-approved, and <external customer availability group> where external learners may enroll.
19. **Set the price.** On the Pricing tab, the catalog administrator sets the currency to <default currency> before entering the price. The price follows <price per training hour> multiplied by the training hours. Where external learners can enroll, the administrator adds a pricing row (at most 120 rows per course): Create Pricing LOs by OU Rules, Learner Type, <partner learner type>, display Do Not Display Price. Where internal learners must not see a price, the same kind of row applies to internal learner types. See CS-36. A team that never charges may skip this step.
20. **Set evaluations.** On the Evaluations tab, the catalog administrator leaves the reaction (level 1) evaluation empty when the organization uses star ratings for online classes (default; set the organization's own rule). If the course owner asks for a knowledge (level 2) evaluation, the administrator clicks the search icon, selects the scored or knowledge type, and adds the evaluation with the plus icon. The administrator then sets Active, Required, and Include Pre-Training as needed and clicks Save.

### Preview and publish

21. **Preview the content.** In the Course Catalog search results, the course is still a draft. The catalog administrator opens the Actions drop-down for the course, selects Preview, and checks that the content launches and plays as expected. On the Course Console, View Details shows only the Training Details page of a draft. The course owner should also preview before publication. See CS-04.
22. **Confirm the training hours.** The catalog administrator returns to the Course Console. If the hours show 0 hours and 0 minutes, the administrator clicks them, enters the duration, and clicks the green check mark. The hours must agree with the price.
23. **Publish.** The catalog administrator clicks Publish to the right of the course title. The course becomes available in the catalog to the audience set on the Availability tab. Where one zip file held several courses, View Course(s) on the Content Uploader publishes them together.

### Track uploads

24. **Review the upload history.** The catalog administrator opens Admin > Tools > Learning > Upload History, or selects Upload History in the Options drop-down on the Content Uploader. The Upload History - View permission is needed. The page lists uploads by all administrators with name, date, owner, status, publish state, and actions; the actions delete an upload or show its errors. Archive Completed Items on the Content Uploader clears the Draft Ready section, and archived uploads stay reachable from this page.

## Checks

- Training hours are greater than zero and agree with the price.
- The title and the <course number field> follow the <title convention> and match the reserved number.
- Exactly one subject is set, and it matches the <content owner field>.
- No competency is attached on the course.
- Availability groups and check boxes match CS-18.
- The course appears in Global Search for a test user in the target audience. A published course that is not available to any group does not appear in search.
- The Content section of the Course Console shows the expected content type for the package standard.
- Any administrator with Online Class - Publish may publish an upload made by another administrator, within the permission constraints. Create Version on the Course Console starts a new version and needs Online Class Version - Publish.

## Adapt for the organization

| Placeholder | What to put there |
|---|---|
| <publishing request form> | The form a team without publishing rights uses to request publication. |
| <course number list> | The list or tool where course numbers are reserved. |
| <course description standard> | The organization's standard layout and headings for course descriptions. |
| <default provider> | The provider value used for all content the organization publishes. |
| <title convention> | The rule for building course titles. |
| <example course title> | A sample title used in training. |
| <example course number> | A sample course number in the organization's format. |
| <default language> | The default language of the portal. |
| <course number field> | The custom field that holds the course number. |
| <course number format> | The structure of a course number. |
| <minor version field> | The custom field that holds the minor version. |
| <discontinue-from date field> | The custom field that holds the planned discontinuation date. |
| <course level field> | The custom field that holds the course level. |
| <course level scale> | The values allowed for course level. |
| <content owner field> | The custom field that names the unit responsible for the content. |
| <subject mapping> | The table that pairs each content owner value with its allowed parent subjects. |
| <product release field> | The custom field that holds the product release. |
| <catalog owner field> | The custom field that names the responsible catalog owner. |
| <export control field> | The custom field that holds the export control classification. |
| <export control values> | The classification values that trade compliance defines. |
| <intellectual property owner field> | The custom field that names the owner of the intellectual property. |
| <portfolio fields> | The custom fields that portfolio and offer tools read. |
| <finance code field> | The custom field used for internal cost transfer. |
| <finance code list> | The approved values for that field. |
| <yes or no> | Whether the organization requires the finance code. |
| <internal employee availability group> | The availability group for employees. |
| <internal non-employee availability group> | The availability group for contractors and temporary workers. |
| <external customer availability group> | The availability group for external customer learners. |
| <default currency> | The currency used for catalog prices. |
| <price per training hour> | The list price for one training hour of self-paced content. |
| <partner learner type> | The learner type for partners who do not see a price. |

## Currency check

- The accepted standards now include xAPI beside SCORM 1.2, SCORM 2004, and AICC, and the file limit is 2 GB per zip file instead of 750 megabytes.
- Permissions are named from the help: Online Class - Upload, Online Class - Publish, Course Catalog - View, Course Catalog - Update, and Upload History - View.
- The upload flow now runs through the Processing, Needs Provider, and Draft Ready sections, and View Catalog opens the catalog filtered to drafts.
- The provider of an online class can change after publication for administrators with Edit Online Course Providers.
- Preview of a draft is launched from the Actions drop-down in the Course Catalog, because the Course Console Preview link serves materials and videos only.
- Prerequisite entry now uses the Select Training window with limits of 10 options and 50 items; the meaning of several items in one option could not be confirmed.
- The Competency Bank path is now under Admin > Tools > Performance Management, and the Content Manager is noted as a second creation route.
- Not verified: whether the upload window must stay open, the search behavior for inactive equivalent courses, and the currency conversion behavior on the Pricing tab.

## Sources

Cornerstone OnDemand help, checked on 2026-12-10; every page below was last published 2026-12-07:

- Content Uploader - Upload Files, https://help.csod.com/help/csod_0/Content/Content/Content_Uploader/Create_New_Online_Course/Content_Uploader_-_Upload_Files.htm
- Content Uploader - Create an Online Course - Overview, https://help.csod.com/help/csod_0/Content/Content/Content_Uploader/Create_New_Online_Course/Create_an_Online_Course_-_Overview.htm
- Content Uploader - Online Course Upload History, https://help.csod.com/help/csod_0/Content/Content/Content_Uploader/Create_New_Online_Course/Online_Course_-_Upload_History.htm
- Online Course Versioning vs. Modifying - Overview, https://help.csod.com/help/csod_0/Content/Content/Content_Uploader/Online_Course_Versioning/Online_Course_Versioning_vs._Modifying_-_Overview.htm
- Modify online content, https://help.csod.com/help/csod_0/Content/Content/Content_Uploader/Online_Course_Versioning/Modify_online_content.htm
- xAPI Package Support - Overview, https://help.csod.com/help/csod_0/Content/Catalog/xAPI_Package_Support/xAPI_Package_Support_-_Overview.htm
- xAPI Package Support, https://help.csod.com/help/csod_0/Content/Catalog/xAPI_Package_Support/xAPI_Support.htm
- General Minimum Requirements, https://help.csod.com/help/csod_0/Content/General_Minimum_Requirements.htm
- Course Catalog Search, https://help.csod.com/help/csod_0/Content/Catalog/Course_Catalog/Course_Catalog_-_Search_-_New.htm
- Course Catalog - General, https://help.csod.com/help/csod_0/Content/Catalog/Course_Catalog/Course_Catalog_-_General.htm
- Course Catalog - General - Training Equivalents, https://help.csod.com/help/csod_0/Content/Catalog/Course_Catalog/Course_Catalog_-_General_-_Training_Equivalents.htm
- Course Console - Overview, https://help.csod.com/help/csod_0/Content/Catalog/Course_Catalog/Course_Console/Course_Console_-_Overview.htm
- Course Console - Details, https://help.csod.com/help/csod_0/Content/Catalog/Course_Catalog/Course_Console/Course_Console_-_Details.htm
- Content Manager - Overview, https://help.csod.com/help/csod_0/Content/Content_Manager/Content_Manager_-_Overview.htm
- Content Manager - Create Online Class/Course, https://help.csod.com/help/csod_0/Content/Content_Manager/Online_Courses/Create_Online_Course.htm
- Competency Bank - Overview, https://help.csod.com/help/csod_0/Content/Performance/Competency_Model/Competency_Bank.htm

## Related boilerplates

CS-04 Preview online content before publishing; CS-18 Set availability on a learning object; CS-19 Create training deep links; CS-20 Reserve a course number; CS-21 Phase out learning objects; CS-34 Web-based training specification; CS-36 Pricing by organization unit.
