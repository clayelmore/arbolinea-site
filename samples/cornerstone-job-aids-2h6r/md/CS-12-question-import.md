---
type: task
id: CS-12
title: Question import
kind: Job aid (Cornerstone)
system: Cornerstone OnDemand
version: 0.1 boilerplate
review-by: 2027-06-10
source: Former job aids, checked against Cornerstone public help 2026-12-10
---

# Question import

This job aid explains how a learning management system (LMS) administrator loads test questions and their answers into the Cornerstone question bank with the Edge imports tool, so that the questions can be used in tests.

Boilerplate: adapt the placeholders in angle brackets for the organization. Cornerstone screens and menu paths change between releases; confirm each path in the current release before relying on it.

## Purpose

The former guide uses Edge Import in place of the legacy Data Load Wizard for loading questions and answers (Q&A). One file holds both the questions and their answers. The tool can validate a file before loading it, which lets the administrator find and fix errors first. This job aid gives the quick steps, the detailed steps, the common errors, and the template fields.

The current help describes Edge Import loads in general but lists no questions load type. It states instead that questions are created one at a time on the Question Bank page and that bulk loading of questions is a technical project arranged through the Account Manager. Confirm in the current release that the portal offers a questions load type before relying on this job aid.

## Who uses this

| Role | Part in this job aid |
|---|---|
| LMS administrator | Prepares or checks the file, validates it, and loads it. |
| Subject matter expert (SME) | Supplies the questions and answers in the template. |
| Course owner | Requests the load and corrects content the administrator cannot resolve. |
| <platform support team> | Grants access to the tool and raises cases with Cornerstone support. |

## Before you start

- The LMS administrator holds Access Edge Import, in the Edge Import category, and Test Question Bank - Manage, in the Learning - Administration category. The Category and Type list shows only the load types the administrator has permission for. Access may depend on completing <import training curriculum> (default; set the organization's own rule).
- The file follows <question import template>, stored in <controlled document library>. Files in any other layout fail, whatever tool produced the questions. Cornerstone's own template guide for a load type downloads from the Edge Import homepage through Get a Template Guide.
- The file is a .csv or .txt text file, delimited by tab, comma, or pipe and encoded in Unicode Transformation Format 8-bit (UTF-8), or an .xlsx spreadsheet with one worksheet. Accented characters need UTF-8 with a byte order mark. A file picked from the computer may be up to 20 MB; a larger file goes through the portal File Transfer Protocol (FTP) site.
- Every category the file names already exists in the question bank. Category ID (identifier) is required for each question; a row without it fails. One file may name several categories. CS-11 describes how to create categories.
- New questions use a Question Reference Number. The number is unique for each question.

## Steps

### Quick steps

1. **Open Edge.** The LMS administrator signs in to the LMS and goes to Admin > Tools > Edge > Imports and Feeds. Edge opens in a new tab or window.
2. **Start a load.** The administrator selects the Loads panel and then the New Load button.
3. **Set the type and configuration.** The administrator selects Questions as the category and type and <question import configuration> as the configuration.
4. **Pick the file.** The administrator selects the saved file.
5. **Validate.** The administrator selects the Validate Only button and corrects the file until every record validates as successful.
6. **Load.** The administrator selects Load only after the file validates fully, and then checks that the load succeeded fully.

The questions are then ready for use in any test.

### Detailed steps

7. **Open Loads.** In the Edge tab, the LMS administrator selects Loads and then New Load.
8. **Select the category and type.** The administrator selects Questions from the Category and Type drop-down list. Other options may appear in the list. The administrator uses them only if the organization has tested them.
9. **Select the configuration.** The administrator selects <question import configuration>. The Modify button adjusts options and mapping for this load only, without saving them to the configuration. The administrator does not create a new configuration unless the organization has approved one.
10. **Add the file.** The administrator drags the file onto the field or selects Pick a File, or uses the link to load a file from FTP. The former guide adds a Pick a Different File option; confirm in the current release.
11. **Validate the file.** The administrator selects Validate Only. The Validation Details page then shows a Record Details chart, the load information, Quick Stats with Valid Records, Not Valid, and Total, and any Warning Details and Error Details. The Queued time shows how long the file waited.
12. **Download the errors.** If any record has an error or a warning, the administrator selects the record count in the Download column to get the report. The former guide places the error details in the first 3 columns; confirm in the current release.
13. **Correct and repeat.** The administrator corrects the source file and creates a new load. The administrator repeats validation for each file until every record shows green, with no errors and no warnings.
14. **Load the file.** The administrator selects Load. The Load Details page appears, with the same layout. Depending on the portal, only the administrator who validated a file may load it unless another holds the matching permission.
15. **Confirm the result.** When the load finishes, the Record Details chart turns into a pie chart and Quick Stats shows Loaded, Not Loaded, and Total. The administrator checks that every record loaded.
16. **Check the questions.** The administrator previews a sample of the questions in Content > Question Bank, as in CS-11.

### Filter the loads list

17. **Show only your loads.** The LMS administrator selects the Loads panel and then the Filters button. In the Loads Filter flyout the administrator sets Category and Type, Filter by User, and, if needed, Filter by Action, and selects Apply. The list shows Load Results, such as All Successful, and Load Status, such as Queued, Loading, or Completed.

### Session time-out

18. **Close an expired Edge tab.** If the Edge session times out, or the administrator signs out of Edge, a message appears. The administrator closes that tab or window.

## Common errors and warnings

| Error or warning | What it means | Correction |
|---|---|---|
| Category Id: Category ID does not exist | The category ID in the file does not exist in the portal. | Correct the ID in the file, or create the category in the question bank. |
| Answer column(s) cannot be empty as it is marked as correct answer | The Correct Answer column points to an answer column that is empty. For example, Correct Answer is 4 but Answer 4 is empty. | Change Correct Answer to the right column number, or move the answers so the correct one sits in the named column. |
| Answer1 is required for this question type | The answer column for the correct answer is empty. | As above: change Correct Answer or fill the named column. |
| Answers are not supported for this question type | The type is True / False or Yes / No, and the answer columns hold text. | Change the type to Multiple Choice / Single Answer, or clear Answer 1 and Answer 2 and enter 1 or 2 in Correct Answer. |
| # of Answer Choices: Invalid data format | The field does not hold a single number equal to the answers to show. | Check that this column and Correct Answer have not been swapped. |
| There is a problem with this file. This file does not contain any records: Sheet1 | The file has a hidden, empty sheet. | Unhide the sheet, delete it, save the file, and load it again. |
| Load status Stuck | The load, or its report, did not finish, usually because of a short problem on the Cornerstone side. | Wait 24 hours and load the same file again. If it sticks again, ask <platform support team> to open a case with Cornerstone support. |
| Question Type: Invalid value for Question Type (Response Type) | The Question Type column holds a value that is not on the list of valid types. | Correct the value to a valid type and load again. If the right type is unclear, return the file to the requester for correction. |

The help does not list question load errors; this table comes from the former guide. If an error appears that this table does not list, the LMS administrator reports it to <platform support team> so that the table can be updated.

## Template fields

| Field | Type | Required | Accepted values and notes |
|---|---|---|---|
| Question Reference Number | Text, 50 characters | Yes | A unique number for a new question. To update a question created by an earlier load, use its reference number. To update a question created in the user interface, use the system Question ID shown in the question bank, not a reference number. |
| Question Text | Text, 2,000 characters | Yes | The question. Translatable. Using the full length is not recommended. |
| Question Type | List | Yes | Yes / No; True / False; Multiple Choice / Single Answer; Multiple Choice / Multiple Answer; Text Only; Free Form (Essay); or Image. Enter the value exactly as listed in the template guide. The question bank calls the image type Click On Image. |
| Correct Answer | Text, 1,000 characters | Yes | See the correct answer rules below. Ignored for types it does not apply to. |
| Category id | Integer | Yes | A valid category ID in the portal. |
| Default Language | Culture | Yes | A language code such as en-US. If empty, the configuration default applies, which is usually en-US. |
| Active | True or false | Yes | Active questions can be added to tests. If empty, the value is false. |
| Randomize Answer Choices | True or false | Yes | Applies to the 2 multiple choice types only. |
| Answer Explanation | Text, 1,000 characters | No | An explanation of the answer. Translatable. |
| # of Answer Choices | Integer | No | Applies only when Randomize Answer Choices is true. The number of answers to show, for example 3 of 5. Default 0. |
| All of the Above | True or false | No | Multiple choice types only. Correct Answer must be A. Default false. |
| None of the Above | True or false | No | Multiple choice types only. Correct Answer must be N. Default false. |
| Answer 1 | Text, 500 characters | Yes | Required for the multiple choice types and for Text Only. Translatable. |
| Answer 2 | Text, 500 characters | Yes | Required for the multiple choice types. Translatable. |
| Answer 3 to Answer 10 | Text, 500 characters | No | Further answer options. Translatable. |
| Image Filename | Text, 200 characters | No | Image type only. The file name with extension. The image file goes to the LMS/Question folder on the portal File Transfer Protocol (FTP) site. The former template accepted .gif, .jpg, .jpeg, .jpe, .tif, .tiff, .bmp, .wmv, .flv, .mp4, and .png; the question bank screen accepts .gif, .jpg, .bmp, .wmv, and .mp4 up to 50 MB, so check the current template guide. |
| Answer Coordinates | Text, 2,000 characters | No | Image type only. A point as [x, y], or an area as a set of points such as [2, 3][454, 67]. |
| Apply partial scoring | True or false | No | Multiple Choice / Multiple Answer only. |

True or false fields accept 1, 0, y, n, yes, no, t, f, true, false, on, off, active, or inactive.

### Correct answer rules

| Question type | What to enter in Correct Answer |
|---|---|
| Yes / No | 1 for Yes or 2 for No. |
| True / False | 1 for True or 2 for False. |
| Multiple Choice / Single Answer | The number of the answer column that holds the correct answer, for example 3. |
| Multiple Choice / Multiple Answer | The numbers of the correct answer columns separated by semicolons, for example 3;4. |
| All of the Above | A, with All of the Above set to true. |
| None of the Above | N, with None of the Above set to true. |
| Text Only | 1, with the correct response in Answer 1. |

Older Yes / No and True / False questions may exist as Multiple Choice / Single Answer, which still works. The organization should test Text Only, Free Form (Essay), and Image questions before relying on them in a load (default; set the organization's own rule).

### Language codes

The portal lists its active languages. Common codes include en-US (English, United States), de-DE (German), fr-FR (French), es-ES (Spanish, Spain), es-MX (Spanish, Latin America), pt-BR (Portuguese, Brazil), pt-PT (Portuguese, Portugal), it-IT (Italian), nl-NL (Dutch), pl-PL (Polish), ru-RU (Russian), tr-TR (Turkish), fi-FI (Finnish), ja-JP (Japanese), zh-CN (Chinese, Simplified), and zh-Hant (Chinese, Traditional).

## Checks

- The final load shows every record successful, with no errors and no warnings.
- A sample of questions previews correctly in the question bank, with special characters intact.
- Each question sits in the intended category and is active.

## Adapt for the organization

| Placeholder | What to put there |
|---|---|
| <platform support team> | The team that grants access and raises Cornerstone support cases. |
| <import training curriculum> | Any training the organization requires before granting import access. |
| <question import template> | The organization's import file template. |
| <controlled document library> | Where the template is stored. |
| <question import configuration> | The name of the Edge configuration that imports questions by reference number and category ID. |

## Currency check

- The menu path now reads Admin > Tools > Edge > Imports and Feeds, with the Loads panel and the New Load button.
- The permissions are named: Access Edge Import, in the Edge Import category, and Test Question Bank - Manage.
- File rules were updated: .csv, .txt, or single worksheet .xlsx, UTF-8 with a byte order mark for accented characters, and a 20 MB limit for a picked file.
- The validation and load result screens, the report download, and the Loads Filter flyout were updated to the current names.
- The help lists no questions load type and states that bulk question loading is a technical project, so the whole procedure is marked for confirmation.
- Not verified in the help: the template field table, the correct answer rules, the error table, and the image file types of the template; the field lengths for question text, answers, and explanation match the question bank screen.

## Sources

Cornerstone OnDemand help, checked on 2026-12-10, all pages last published 2026-12-07:

- Edge Import - Create or Edit Data Load, https://help.csod.com/help/csod_0/Content/Edge/Import/Edge_Import_-_Create_Data_Load.htm
- Edge Import - Manage Data Loads, https://help.csod.com/help/csod_0/Content/Edge/Import/Edge_Import_-_Manage_Data_Loads.htm
- Edge Import - Download a Template Guide, https://help.csod.com/help/csod_0/Content/Edge/Import/Edge_Import_-_Download_a_Template_Guide.htm
- Edge Import Homepage, https://help.csod.com/help/csod_0/Content/Edge/Import/Edge_Import_Homepage.htm
- Create Test Question, https://help.csod.com/help/csod_0/Content/Content/Test_Engine/Question_Bank/Create_Question.htm
- Question Bank - Questions Tab, https://help.csod.com/help/csod_0/Content/Content/Test_Engine/Question_Bank/Questions.htm

## Related boilerplates

CS-11 Tests and quizzes.
