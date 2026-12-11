---
type: task
id: CS-11
title: Tests and quizzes
kind: Job aid (Cornerstone)
system: Cornerstone OnDemand
version: 0.1 boilerplate
review-by: 2027-06-10
source: Former job aids, checked against Cornerstone public help 2026-12-10
---

# Tests and quizzes

This job aid explains how a learning management system (LMS) administrator builds a test or quiz in Cornerstone, from question bank categories through the test engine to the catalog metadata, and how to change a test after it is live.

Boilerplate: adapt the placeholders in angle brackets for the organization. Cornerstone screens and menu paths change between releases; confirm each path in the current release before relying on it.

## Purpose

A test in Cornerstone is built in 3 stages: load the questions into the question bank, build the test in the test engine, and complete the test metadata in the catalog. This job aid covers all 3 stages. It also covers random selection of questions from a pool, a printable copy of the test for review, and versioning.

In this job aid "test" covers both tests and quizzes. Cornerstone treats tests and evaluations differently:

- A test is an independent learning object (LO). It runs on its own or is attached to a session or course as pre-work or post-work. Tests serve as final exams and as certification exams. Test questions sit in the test question bank.
- An evaluation runs only when attached to a course. It may run before and after the course to measure learning gain. An evaluation is set as a default for a course in the catalog or for a single session. Evaluation questions sit in a separate evaluation question bank.

## Who uses this

| Role | Part in this job aid |
|---|---|
| LMS administrator | Creates categories, loads questions, builds the test, and completes the catalog metadata. |
| Course owner | Requests the test and decides passing score, time limit, attempts, audience, and price. |
| Subject matter expert (SME) | Writes and checks the questions and answers. |
| Grader | Scores free-text answers, where the test uses them. |
| Learner support desk | Resets attempts for learners when the organization's rule allows. |

## Before you start

### Decisions from the course owner

- The purpose of the test: to find knowledge gaps, to confirm knowledge, or to measure learning gain with a pre-test and a post-test.
- The target audience and a difficulty level that matches the tasks or training of that audience.
- The passing score, time limit, number of attempts, review level, lockout period, audience, and price.
- What happens when a learner uses all attempts, if attempts are limited.

### Question quality

The SME checks every question before it is loaded, because the LMS administrator loads questions as supplied and does not review their content. Good practice for the SME:

- Write a clear stem, explain terms, and avoid unexplained acronyms, because learners may read in a second language.
- Make sure each answer option fits the question and that the correct answers are correct.
- Label each image with its question and use images of good quality.
- Write more questions than the test presents, so the test can draw from a pool.
- Group questions by topic, following the course structure or the task description.

### Cornerstone rules on editing questions

- Editing a question changes it in every test that uses it. Cornerstone advises correcting grammar and errors only, never the meaning or the structure.
- Once a learner has answered a question, its image or video cannot be edited, and the Apply Partial Scoring option is locked.
- A question that has been used in a test cannot be deleted; it can only be set inactive.
- The former guide adds 3 rules that the help does not describe; confirm them in the current release: changing the type keeps only the stem, setting a question inactive means editing every test that uses it, and adding or removing a question once a learner is registered creates a new test version with a new URL, so any deep link must be updated (see CS-19).

### Access and inputs

- The LMS administrator holds these permissions, all in the Learning - Administration category: Test Question Bank - Category, Test Question Bank - Manage, Test Engine - Manage, and Course Catalog - Update. Loading questions with Edge also needs Access Edge Import, in the Edge Import category.
- A course number for the test is reserved in <course number list>, using the organization's code for tests, for example <example course number>.
- The questions arrive in <question template>, with a category identifier (ID) against each question.

## Steps

### Create the question bank categories

Categories work as folders for questions. A category has a title and an ID that Cornerstone assigns. Uploads map each question to its category by ID, so every category must exist before any upload.

1. **Open the categories view.** The LMS administrator goes to Content > Question Bank, or Content > Test Engine > Question Bank, and opens the Categories tab. The create and edit fields appear in a panel above the Categories table.
2. **Find the parent category.** The LMS administrator identifies the existing parent category for the questionnaire, <question bank parent category>. New categories never go at the root level.
3. **Create the course-level category.** The LMS administrator enters the Category Title, up to 100 characters, in the organization's pattern, selects the Parent Category, leaves Active selected, and selects Save. A Reference Number field appears only where a backend setting enables it, and is then required.
4. **Record the ID.** The LMS administrator notes the ID that Cornerstone assigns. It is the parent for the next level and goes into the question template.
5. **Create the lower-level categories.** The LMS administrator creates a category for each module or learning element in the course structure, each with the course-level category as its parent. The administrator repeats this for objectives if the organization tracks questions at that level.
6. **Respect the depth limit.** Cornerstone allows up to 5 levels in a parent and child hierarchy. Setting a parent category inactive also sets all its children inactive. The LMS administrator plans the tree within that limit and follows <category naming convention>.

Categories usually become the test sections later. Placing all questions for one topic in one category lets the administrator add them to a section in one action.

### Prepare the upload file

7. **Add the category ID to each question.** The SME or the LMS administrator enters the ID of the lowest-level category against each question in <question template>. One file may hold questions for several categories.
8. **Check special characters.** Cornerstone may drop the characters `&`, `<`, and `>` when they touch letters. The LMS administrator adds a space between the symbol and the text, for example `< command >`.
9. **Add line breaks.** On import, multi-line text such as a list of commands runs into one line. The LMS administrator inserts HTML (HyperText Markup Language) line-break tags (`<br>`) to restore the layout.
10. **Produce the upload file.** The LMS administrator exports the template into the upload format the load tool expects.

### Load the questions

The former guides load questions with Edge Import, described in CS-12, or with the legacy Data Load Wizard, which follows. The current help describes neither method for questions: it states that questions are created one at a time on the Question Bank page and that bulk loading is a technical project arranged through the Account Manager. Confirm in the current release which method the portal supports before relying on steps 11 to 16.

11. **Open the Data Load Wizard.** The LMS administrator goes to Admin > Tools > Core Functions, selects Data Load Wizard, then selects Load Data and the data type Learning.
12. **Load the questions first.** The LMS administrator selects the option for test and evaluation questions in the question bank, browses to the file, and selects Upload. When asked again what the file holds, the administrator selects Questions and the Standard or Default template. The confirmation text at the bottom of the window names the data type. The administrator selects Next.
13. **Match the columns.** Cornerstone compares the file column titles with its system fields. The titles must match exactly or the load fails. If they do not match, the template has been changed or damaged.
14. **Choose the load options.** The LMS administrator may save the column matching as a named template, which is optional. The administrator selects automatic loading if the file has no errors and continues.
15. **Wait for the questions.** The LMS administrator checks the load progress and waits for the message that all questions are imported.
16. **Load the answers.** The LMS administrator repeats steps 11 to 15 with the option for multiple choice and text-only responses and answers. The administrator selects the same file and the answers worksheet.

### Check the questions

17. **Find the questions.** The LMS administrator goes to Content > Question Bank, opens the Search Category pop-up from the category filter, searches by name or ID, and selects Include Subordinates.
18. **Preview each question.** The LMS administrator selects the View option to see each question as a learner sees it.
19. **Fix errors now.** While no learner has answered a question, the LMS administrator corrects it with the Edit option. The edit window differs by response type.

### Create the test

20. **Open the test engine.** The LMS administrator goes to Admin > Tools > Learning > Catalog Management > Tests, or Content > Test Engine, and selects Create New Test. The Copy icon copies every part of an existing test instead.
21. **Complete the test details.** The LMS administrator enters the fields below.

| Field | What to enter | Required |
|---|---|---|
| Test Name | The title and course number in the organization's pattern, up to 500 characters. The name may match the course the test belongs to. | Yes |
| Provider | The provider from the drop-down list. | Yes |
| Test Description | The purpose and scope of the test, following <course description standard>, up to 5,000 characters. | Yes (default; set the organization's own rule) |
| Training Hours | The time credited for taking the test. As a guide, round up the time limit (default; set the organization's own rule). | Yes (default; set the organization's own rule) |
| Available Languages | At least one language. | Yes |
| Credits | The credits a learner receives on completion, if the organization uses them. | No |
| Subjects | Exactly one subject, usually the same as the related course. | Yes |
| Attempts Allowed | The number of attempts. Blank means unlimited (default; set the organization's own rule). A learner who passes cannot retake the test. | No |
| View Test Score and Allow Test Review | Manager and User check boxes, both selected by default. Clearing View Test Score for a role also clears Allow Test Review for it. Manager options are usually cleared. | No |
| Allow Review After Every Attempt | Cleared, so the learner reviews only after passing, from the transcript. | No |
| Review Level | One of 3 options. "Allow users to review questions and grader comments only" hides the correct answers and protects the test best. | No |
| Price | The default price, also set on the Pricing step. | No |
| Lockout | A wait period after a failed attempt, before the next attempt opens. Blank means none. | No |
| Instructions | Text shown before the test, up to 2,000 characters. The field accepts HTML. | No |
| Active | Selected by default. | No |

22. **Set the structure.** The LMS administrator enters the structure settings from the course owner.

| Setting | What to enter |
|---|---|
| Time Limit Minutes | A total time, at most 300 minutes; blank means no limit. A guide is 2 minutes per question and never less than 1 minute per question (default; set the organization's own rule). Keep time running if user exits test early controls whether the timer pauses on Save or Return Later. |
| Passing Score | The percentage the course owner sets. Blank means 80 percent. |
| Early Exit | Whether the learner may save and return, or must finish or accept the score at exit. Usually the test is taken in one sitting (default; set the organization's own rule). |
| Maximum Number of Test Entries | 0 (default; set the organization's own rule). Blank or 0 means unlimited launches of one attempt. |
| Test Grader | One or more users who score free form (essay) questions. Needed only if the test has them. |
| Randomize Sections | Only when sections are independent of each other, because random order can break a logical sequence. |
| Randomize Questions | Yes when each section covers one clear topic. |
| Score Test Using Custom Weighting | Different weights per section, when some sections matter more to the final score. |

23. **Add the sections.** The LMS administrator selects the Add Section icon, enters a Section Title and any Section Directions, and selects Done. Each section is a page break, and every test needs at least one section, and every section at least one question. Sections usually follow the course modules and the question bank categories, and share their names.
24. **Add questions to a section.** The LMS administrator selects the Add Question icon to the right of the section title and searches by name or category, with Include Subordinates where needed. The administrator selects Add All Questions, or adds questions one at a time with the Add icon, and selects Done. The questions offered depend on the constraints of the administrator's test permission. The former guide adds that a question already in the test shows N/A; confirm in the current release.
25. **Set the pool size.** For each section the LMS administrator selects the Display link and enters the number of questions to present. Each attempt then draws that number at random from the section's questions. Always Include keeps a chosen question in every draw.

### Set availability

26. **Add the availability groups.** On the Availability step, the LMS administrator selects Group in the Select Criteria drop-down list and adds the group for each audience. CS-18 describes the groups.
27. **Check the availability flags.** The LMS administrator checks the 3 flags on each row.

| Flag | Setting |
|---|---|
| Include Subordinates | Selected. |
| Pre-Approved | Selected for <employee availability group>. Cleared for <non-employee availability group>, where manager approval applies. |
| Register Upon Approval | Selected. |

28. **Choose external groups.** For external learners the LMS administrator selects either <external availability group>, which covers every external learner type, or one or more of <customer availability group>, <partner availability group>, and <service partner availability group>. The course owner states which.

### Set pricing

29. **Set the currency and price.** On the Pricing step, the LMS administrator sets the currency to <default currency> and enters <default test price> in Default Price. A test for internal use only may carry a price of 0. Otherwise the price follows <price model>.
30. **Add the partner pricing row.** For a test open to external learners, the LMS administrator uses the OU drop-down list under Create Pricing LOs by OU Rules and selects the criteria Learner Type. OU stands for organizational unit. The administrator finds <partner learner type>, adds it, and selects Done. A test accepts at most 120 pricing rules.
31. **Set the row.** The LMS administrator updates the row currency to <default currency> and sets Display to Do Not Display Price; the help does not list the row fields, so confirm the names in the current release. Any further discount rows follow CS-36. If the organization runs automated pricing rules, they add their own rows when the price is above 0.

### Finish the test

32. **Leave training units.** Where the portal shows the Training Units step, the LMS administrator leaves it unchanged unless the course owner specifies otherwise.
33. **Confirm.** The LMS administrator reviews the summary on the Confirm page and selects Finish. If course codes are active in the portal, Cornerstone generates one on save.

### Complete the catalog metadata

Some required metadata can only be entered in the catalog. Without it the test may not appear in search.

34. **Open the test in the catalog.** The LMS administrator goes to Admin > Tools > Learning > Catalog Management > Course Catalog, searches for the test, selects Edit from the Options drop-down menu, and opens the General tab.
35. **Complete the fields.** The LMS administrator checks or enters the fields below. Custom fields vary by portal; the rows marked "organization field" stand for the organization's own custom fields.

| Field | What to enter | Required |
|---|---|---|
| Title | Carried over from the test engine. | Yes |
| Training Hours | The test duration in hours and minutes. Cornerstone treats it as optional; never leave it empty (default; set the organization's own rule). | Yes |
| Keywords | Search terms. | No |
| Description | Carried over from the test engine, or a short description if empty. | Yes |
| Export control and intellectual property owner (organization fields) | The values the organization's rules require. | Per the organization |
| Portfolio fields (organization fields) | Courseware link, readiness date, delivery strategy, intended audience, status, and strategy flag. | Per the organization |
| Course Number | The code part of the title, after the pipe. | Yes |
| Minor Version | The version of the test or its course. Update it when the test engine creates a new version. Confirm the field in the current release; the help does not describe it. | Yes |
| Disc From | The date to discontinue the test, if known. Confirm the field in the current release; the help does not describe it. | No |
| Revenue code (organization field) | The value from <revenue code list>. | Per the organization |
| Course Level | The level of the related course, or the level the course owner sets. The level may drive cost and price. | Yes |
| Content owner unit (organization field) | The unit that owns the content. It must match the subject. | Per the organization |
| Owner | The course owner. If the owner has no LMS user record, select Unspecified and record the name in Comments. | Yes |
| Active | Selected to make the test searchable. Clear it to deactivate. "Deactivate this course" with a future date sets an automatic deactivation. | Yes |

### Review the test before release

36. **Print the test.** On the Test Engine page, the LMS administrator selects the Print icon in the Options column. A printable version of the test opens. Test Engine - View is enough to print.
37. **Make a review copy.** The LMS administrator either copies all the content into a word processor document or prints it to a PDF (Portable Document Format) file. Images are not included, so the administrator adds them by hand if needed.
38. **Send for review.** The LMS administrator sends the copy to the course owner and makes any corrections.
39. **Attach the test to a course.** After review, if the test belongs to a course, the LMS administrator enters it as post-work on the course General tab.

### Edit a test after release

40. **Save the metadata first.** Before editing a live test in the test engine, the LMS administrator copies the catalog metadata. If the edit creates a new version, Cornerstone does not carry the catalog metadata to that version.
41. **Make the change.** The LMS administrator makes the change, for example to the passing score, the questions, or the time limit. Changes to availability do not create a version. Changes to structure or questions do, when a learner is registered. Learners already registered do not see the change. On the Structure page Cornerstone warns when learners have taken the test. A change to Attempts Allowed does not apply to learners who have already used all their attempts.
42. **Set the version options.** On the Confirm page the LMS administrator enters the Version Effective Date and chooses the version equivalency. A future effective date shows the version as Pending, and 2 versions cannot share an effective date. The option names below come from the former guide; confirm them in the current release.

| Option | Effect |
|---|---|
| Requires Retraining | Every learner with a completed earlier version must take the test again. Do not select it if only new learners should take the new version. |
| Completed Equivalent | Learners keep their completed status without taking the new version. This applies only to tests inside a curriculum, not to standalone tests. |

43. **Restore the metadata.** The LMS administrator enters the catalog metadata again on the new version, as in steps 34 and 35, and updates Minor Version.
44. **Edit questions with care.** When correcting a question that learners have answered, the LMS administrator changes only wording for clarity or errors. A change of meaning distorts earlier results, and the question type cannot change.

### What the learner sees

Each section appears on its own page. The learner selects Summary to review the chosen answers and then submits. If View Test Score is selected for the user, the learner sees the score. If review is allowed, the learner sees a Review link. A test with free form questions stays Pending Grade until the grader scores it. A learner who passes cannot retake the test.

## Checks

- Every question in the question bank sits in the correct lowest-level category and previews correctly.
- Each section has at least one question and the pool size is no larger than the questions in it.
- The catalog record has every required field, and the test appears in a catalog search for a learner in the target audience.
- The availability rows and the Pre-Approved flags match the audience.
- After any versioning edit, the catalog metadata is restored and Minor Version is updated.

## Adapt for the organization

| Placeholder | What to put there |
|---|---|
| <course number list> | The register used to reserve course numbers. |
| <example course number> | A sample course number with the organization's code for tests. |
| <question template> | The spreadsheet or tool the SME uses to write questions for upload. |
| <question bank parent category> | The existing parent category under which new questionnaires go. |
| <category naming convention> | The organization's rule for naming categories, tests, and questions. |
| <course description standard> | The organization's layout for course descriptions. |
| <employee availability group> | The availability group for employees with no approval needed. |
| <non-employee availability group> | The availability group for contractors and other non-employees, with approval. |
| <external availability group> | The availability group for all external learner types. |
| <customer availability group> | The availability group for customers only. |
| <partner availability group> | The availability group for channel or reseller partners. |
| <service partner availability group> | The availability group for service partners. |
| <default currency> | The currency the organization prices in. |
| <default test price> | The organization's default price for a test. |
| <price model> | The organization's cost and price model. |
| <partner learner type> | The learner type that receives partner pricing. |
| <revenue code list> | The list of revenue codes. |

## Currency check

- The test engine path is now Admin > Tools > Learning > Catalog Management > Tests, and the Question Bank opens from Content > Question Bank or Content > Test Engine > Question Bank.
- The General step fields were renamed and extended: Test Name, Provider, Test Description, Credits, View Test Score, Allow Test Review, Allow Review After Every Attempt, Price, and Active, with the current 3 Review Level options.
- The grader moved to the Structure step as Test Grader, and the 300 minute time limit, the 80 percent default passing score, the Display link, and Always Include were added.
- The category depth rule now reads up to 5 levels, the 100 character title limit was added, and the 120 pricing rule limit was added.
- The help no longer describes loading questions through the Data Load Wizard or Edge; it states that questions are created one at a time, so steps 11 to 16 are marked for confirmation.
- Not verified in the help: 3 of the former question editing rules, the N/A marker, the pricing row fields, the version option names, the special character and line break advice, and the Minor Version and Disc From fields.

## Sources

Cornerstone OnDemand help, checked on 2026-12-10, all pages last published 2026-12-07:

- Test Engine Administration, https://help.csod.com/help/csod_0/Content/Content/Test_Engine/Test_Engine_Administration_-_Overview.htm
- Test - Create, https://help.csod.com/help/csod_0/Content/Content/Test_Engine/Create_a_Test/Create_a_Test.htm
- Test - Create - General, https://help.csod.com/help/csod_0/Content/Content/Test_Engine/Create_a_Test/Create_a_Test_General.htm
- Test - Create - Structure, https://help.csod.com/help/csod_0/Content/Content/Test_Engine/Create_a_Test/Create_a_Test_Structure.htm
- Test - Create - Availability, https://help.csod.com/help/csod_0/Content/Content/Test_Engine/Create_a_Test/Create_a_Test_Availability.htm
- Test - Create - Pricing, https://help.csod.com/help/csod_0/Content/Content/Test_Engine/Create_a_Test/Create_a_Test_Pricing.htm
- Test - Create - Confirm, https://help.csod.com/help/csod_0/Content/Content/Test_Engine/Create_a_Test/Create_a_Test_Confirm.htm
- Create/Edit Categories, https://help.csod.com/help/csod_0/Content/Content/Test_Engine/Question_Bank/Create_New_Category.htm
- Question Bank - Questions Tab, https://help.csod.com/help/csod_0/Content/Content/Test_Engine/Question_Bank/Questions.htm
- Create Test Question, https://help.csod.com/help/csod_0/Content/Content/Test_Engine/Question_Bank/Create_Question.htm
- Course Catalog - General, https://help.csod.com/help/csod_0/Content/Catalog/Course_Catalog/Course_Catalog_-_General.htm
- Recent Updates to Learning Compliance, https://help.csod.com/help/csod_0/Content/Learning_Admin/Learning_Compliance/Recent_Updates_to_Learning_Compliance.htm

## Related boilerplates

CS-08 Create, maintain, and re-version curricula; CS-12 Question import; CS-13 Certifications; CS-18 Set availability on a learning object; CS-19 Create training deep links; CS-20 Reserve a course number; CS-36 Pricing by organization unit.
