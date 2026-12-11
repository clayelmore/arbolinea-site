---
type: task
id: CS-02
title: Create and manage material items
kind: Job aid (Cornerstone)
system: Cornerstone OnDemand
version: 0.1 boilerplate
review-by: 2027-06-10
source: Former job aids, checked against Cornerstone public help 2026-12-10
---

# Create and manage material items

This job aid shows a catalog administrator how to create a material learning object in Cornerstone and complete its catalog data.

Boilerplate: adapt the placeholders in angle brackets for the organization. Cornerstone screens and menu paths change between releases; confirm each path in the current release before relying on it.

## Purpose

A material is a learning object that points to a web address or holds an uploaded file, such as a document, an image, or a presentation. Organizations use materials for reference content, job aids, student handouts, web-based training (WBT) that is not packaged to an online class standard (Sharable Content Object Reference Model (SCORM) 1.2, SCORM 2004, Aviation Industry Computer-Based Training Committee (AICC), or Experience API (xAPI); see CS-01), and records of on-the-job training. A material is created in two passes: first in Material Administration, then in the Course Catalog, where the remaining tabs are completed. Since the November 2025 release, an organization that turns on the Content Manager material workflow creates materials in the Content Manager instead, and the legacy Material Administration page is then no longer available; confirm which route the portal uses.

## Who uses this

- Catalog administrator: creates the material and completes the catalog data.
- Course owner: supplies the file or the web address, the description, and the estimated duration.
- Observer: confirms completion when the material requires on-the-job training completion.
- Competency curator: maps the material to competencies, by exception only.
- LMS administrator (learning management system administrator): maintains the material type list, the custom fields, and the availability groups.

## Before you start

- The catalog administrator holds Materials Management and Course Catalog - Update, both in the Learning - Administration category. Managing the material type list needs Materials - Add Type, and on-the-job training needs On the Job Training - Edit.
- The course number is reserved in the <course number list>. See CS-20.
- The file is in an accepted format and within the size limit, or the web address is reachable by every learner in the audience.
- The target audience and price are decided. See CS-18 and CS-36.
- Fields marked required must be completed before Cornerstone moves to the next section.

## Steps

### Create the material

1. **Open material administration.** The catalog administrator selects Admin > Tools > Learning > Catalog Management > Materials and clicks Create Material.
2. **Enter the material details.** The catalog administrator completes the fields in the table.

| Field | What to enter | Required |
|---|---|---|
| Title | The title followed by the course number, in the <title convention>, for example <example course title> \| <example course number>. Up to 500 characters. | Yes |
| Material Type | One value from the material type list in step 3. | Yes |
| Provider | <default provider>. The provider cannot be changed when the material is edited. If the wrong provider was chosen, re-create the material and deactivate the wrong one. | Yes |
| Training Hours | The duration in hours and minutes, never zero or blank. For a student handout, use the duration of the event. For other types, use the time a typical learner needs. | Yes |
| Description | The description, written in the field. Do not link to a description elsewhere, because a link reduces search precision. Observe the character limit. | Yes |
| Resources | An optional supporting document. This is not the material itself. | No |
| Keywords | Search terms that help learners find the material. | No |
| Available Languages | The languages in which the material is offered. | Yes |
| Default Language | <default language>. | Yes |
| Subject | Exactly one subject, whose parent matches the <content owner field> under the <subject mapping>. Cornerstone itself allows none or several. | Yes |
| Material Image | An optional picture shown on the Transcript Details page. The help gives no size or format rule for it; the catalog thumbnail guidance is a 2:1 ratio, a BMP, GIF, JPG, JPEG, or PNG file, and at most 120 kilobytes (confirm in the current release). | No |
| Material Source | Either URL or Upload Material, as described in step 4. It cannot be changed when the material is edited. | Yes |
| Launch Inline | For a URL material, Yes (the default) opens it inside the player when the site allows embedding; No opens a new tab. | No |
| Custom fields | The organization's custom fields, completed as in CS-01 step 11: course number, minor version, course level, content owner, catalog owner, export control, and any portfolio or finance fields. | <as defined> |

3. **Choose the material type.** The catalog administrator picks the type that fits the use. The list below is a starting set (default; set the organization's own list).

| Material type | Use |
|---|---|
| Other | Any use not listed below. |
| Web-based training, non-SCORM | Training that cannot be an online class because it is not packaged to SCORM 1.2, SCORM 2004, AICC, or xAPI, such as a recorded web meeting. |
| Reference material | Background information or quick facts on a topic. |
| Requires on-the-job training completion | Training that one or more observers mark complete. Use it only when the on-the-job training option is selected and observers are defined. |
| Onboarding | Items that belong to onboarding plans. |
| Student handout | Material that supports an instructor-led event or session. |
| Communities | A redirect to an online community. |
| Approval required | Items that need a specific approval workflow. |
| Third-party library | A redirect to an external content library. |
| Equivalent completion | A learner's own declaration of equivalent learning completed elsewhere. |
| Job aid | A reminder of steps, used to avoid mistakes in the work. |
| Test | A description of, or a redirect to, an external exam. |
| Express Class | The Cornerstone system type for Express Class functionality only. |
| Practical experience | A learner's own declaration of practical experience described in the description. |

4. **Set the material source.** With URL, the catalog administrator enters the web address and confirms the learners' access rights. With Upload Material, the administrator clicks Add Material and uploads one DOC, DOCX, XLS, XLSX, PPT, PPTX, PPS, PPSX, PDF, JPEG, JPE, JPG, GIF, or ZIP file of up to 50 megabytes (MB). In a portal with several languages, one URL or file may be set per language, and the default language must have one. A larger file is stored in the <content repository>, and its link is entered as a URL. The source cannot be changed later by editing; a new source needs a new version of the material.
5. **Add prerequisites.** The catalog administrator clicks Add New Option, searches in the Select Training window, and adds each course. Courses added as separate options are alternatives. A material has at most 10 options of 50 items each. The help states that one item within an option satisfies it, unlike the former rule that every course in an option is required; confirm in the current release.
6. **Set on-the-job training.** Only for the type Requires on-the-job training completion, the catalog administrator selects Requires On The Job Training Completion Observer(s) and chooses the observers: Managers (the default), Observers by Providers, or Observers by OUs, with at most 10,000 observers across the selected organizational units (OUs). The administrator then sets which completion fields are active and required.
7. **Set availability.** The catalog administrator selects Group in the criteria list, adds the groups for the audience, clicks Done, and verifies Include Subordinates, Pre-Approved, and Register Upon Approval as in CS-18. A student handout attached to an event or session needs no availability.
8. **Save the material.** The catalog administrator clicks Next to the Emails step, keeps the default email setting, and saves. The material is not complete until the catalog data in steps 9 to 15 is entered.

### Complete the catalog data

9. **Open the material in the Course Catalog.** The catalog administrator selects Admin > Tools > Learning > Catalog Management > Course Catalog and searches for the material. The General, Prerequisites, Subject, and Availability tabs repeat the values entered above; the material source shows there as read-only.
10. **Leave competencies empty.** The catalog administrator does not add competencies on the material. Competency curators map learning objects in Admin > Tools > Performance Management > Competency Bank, with a minimum and maximum level, and should map materials only by exception. See CS-01 step 16.
11. **Set an acknowledgement if needed.** On the Acknowledgement tab, the catalog administrator adds an acknowledgement form when the learner must confirm something. If the form is required, the material is not marked complete on the transcript until the learner completes it.
12. **Add recommendations if needed.** On the Recommendations tab, the catalog administrator clicks Add Recommended Course and selects courses to take alongside the material. Recommended courses appear in the shopping cart, based on availability, unless Exclude from Course Recommendations is selected on the General tab. They also appear in the learning object details pop-up for users without the Assign Training permission.
13. **Set the price.** When the material is training content offered to external learners, the catalog administrator prices it as self-paced training. The administrator changes the default currency to <default currency> and confirms the message before entering the price. If the price is entered first, Cornerstone converts it at the currency change and the stored price is wrong. The price follows <price per training hour>. The administrator then adds the pricing row for <partner learner type> with Do Not Display Price, as in CS-01 step 19.
14. **Leave training units as defaulted.** The catalog administrator moves on to the session defaults.
15. **Set evaluations.** The catalog administrator leaves the reaction (level 1) evaluation empty when star ratings are used (default; set the organization's own rule). A knowledge (level 2) evaluation is added only on request, as in CS-01 step 20. The administrator clicks Save.

### Handle student handouts

16. **Store the handout file.** For a student handout, the catalog administrator stores the file in the <content repository> and copies the stable shortcut to it, not the address shown in the browser. The shortcut becomes the material URL.
17. **Attach the handout to the event.** The catalog administrator adds the material to the corresponding events as optional pre-work. Trainer handouts do not need a material.

## Checks

- Training hours are greater than zero.
- The material source opens for a test user in the target audience.
- Exactly one subject is set and it matches the content owner.
- The price shows in the intended currency and amount.
- Student handouts appear as pre-work on the related events.

## Adapt for the organization

| Placeholder | What to put there |
|---|---|
| <course number list> | The list or tool where course numbers are reserved. |
| <title convention> | The rule for building titles. |
| <example course title> | A sample title used in training. |
| <example course number> | A sample course number in the organization's format. |
| <default provider> | The provider value used for all content the organization publishes. |
| <default language> | The default language of the portal. |
| <content owner field> | The custom field that names the unit responsible for the content. |
| <subject mapping> | The table that pairs each content owner value with its allowed parent subjects. |
| <as defined> | Whether each custom field is required, as the LMS administrator defines it. |
| <content repository> | The location for large files and handouts, with stable links. |
| <default currency> | The currency used for catalog prices. |
| <price per training hour> | The list price for one training hour of self-paced content. |
| <partner learner type> | The learner type for partners who do not see a price. |

## Currency check

- Menu paths now start at Admin > Tools > Learning > Catalog Management, and permissions are named from the help.
- The Content Manager material workflow, available since the November 2025 release, replaces Material Administration where it is turned on.
- The material source cannot be changed by editing; the former advice to clear a URL before switching to an upload no longer applies.
- The material image rule of 2:1 and 1 megabyte is not in the help; the row now points to the thumbnail guidance and asks for confirmation.
- Prerequisite entry now uses the Select Training window with limits of 10 options and 50 items, and the on-the-job training observer choices are named.
- The accepted file types and the 50 MB limit still match the help.
- Not verified: the Express Class material type, the currency conversion behavior on the Pricing tab, and how recommendations display.

## Sources

Cornerstone OnDemand help, checked on 2026-12-10; every page below was last published 2026-12-07:

- Material Administration, https://help.csod.com/help/csod_0/Content/Catalog/Materials_Management/Materials_Management_Overview.htm
- Material - Create/Edit - Step 1 - General (Versioning with Append), https://help.csod.com/help/csod_0/Content/Catalog/Materials_Management/Material_-_Create_-_Step_1_-_General.htm
- Material - Create/Edit - Step 1 - General (Simplified Versioning), https://help.csod.com/help/csod_0/Content/Catalog/Materials_Management/Simplified/Material_-_Create_-_General_-_Simplified.htm
- Material - Create/Edit - Step 2 - Availability (Versioning with Append), https://help.csod.com/help/csod_0/Content/Catalog/Materials_Management/Material_-_Create_-_Step_2_-_Availability.htm
- Material Source - File, https://help.csod.com/help/csod_0/Content/Catalog/Materials_Management/Material_Source_-_File.htm
- Material Source - URL, https://help.csod.com/help/csod_0/Content/Catalog/Materials_Management/Material_Source_-_URL.htm
- Material Type Administration, https://help.csod.com/help/csod_0/Content/Catalog/Materials_Management/Material_Type_Administration.htm
- Content Manager - Create Material, https://help.csod.com/help/csod_0/Content/Content_Manager/Material/Create_Material__Content_Manager_.htm
- Material - Content Fields (Content Manager), https://help.csod.com/help/csod_0/Content/Content_Manager/Material/Material_-_Content_Fields__Content_Manager_.htm
- Course Catalog - General, https://help.csod.com/help/csod_0/Content/Catalog/Course_Catalog/Course_Catalog_-_General.htm
- Competency Bank - Overview, https://help.csod.com/help/csod_0/Content/Performance/Competency_Model/Competency_Bank.htm

## Related boilerplates

CS-01 Create an online class with the Content Uploader; CS-05 Create and maintain instructor-led events; CS-18 Set availability on a learning object; CS-20 Reserve a course number; CS-21 Phase out learning objects; CS-36 Pricing by organization unit.
