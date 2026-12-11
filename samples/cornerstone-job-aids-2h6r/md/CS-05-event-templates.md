---
type: task
id: CS-05
title: Create and maintain instructor-led events
kind: Job aid (Cornerstone)
system: Cornerstone OnDemand
version: 0.1 boilerplate
review-by: 2027-06-10
source: Former job aids, checked against Cornerstone public help 2026-12-10
---

# Create and maintain instructor-led events

This job aid guides the LMS administrator through creating, copying, editing, and retiring an instructor-led event in Cornerstone, the catalog record from which every session is scheduled.

Boilerplate: adapt the placeholders in angle brackets for the organization. Cornerstone screens and menu paths change between releases; confirm each path in the current release before relying on it.

## Purpose

An event is the catalog record for an instructor-led training (ILT) course, delivered in a classroom (classroom ILT) or online (virtual ILT). Sessions are the scheduled runs of an event, and each session inherits the defaults set on the event. Accurate event data at creation keeps sessions, reports, learner transcripts, and connected tools consistent. This job aid covers the event properties, availability, pricing, training units, session defaults, evaluations, prerequisites, copying, editing, deactivation, and title conventions.

## Who uses this

| Role | Responsibility |
|---|---|
| LMS administrator | Creates, copies, and edits events; sets availability, pricing, and session defaults. |
| Catalog owner | Is named in the Owner field; approves changes to titles, numbers, and availability. |
| Course owner | Supplies the title, description, objectives, duration, audience, and prerequisites. |
| Delivery coordinator | Completes session-level fields that the event leaves blank. |
| Competency curator | Maps the event to competencies in the competency bank. |

## Before you start

- The LMS administrator holds Events - Create, Events - Edit, Events - View, and Course Catalog - Update, all in the Learning - Administration category.
- The course owner has supplied the course details, for example through a <training development plan>.
- A unique course number is reserved in the <course number list> before the event is created. See CS-20.
- The organization has decided its delivery-type codes: <classroom code> for classroom-only delivery and <virtual code> for courses that can run virtually or in a classroom.
- The organization has defined its availability groups, its default prices and costs, and its custom fields. See CS-18.
- The LMS administrator knows which <downstream tool> integrations read event data. Event fields often feed planning, request, offer, and storefront tools. Changing a field on a live event can break searches, links, and historical tracking in those tools.

### Where events are managed

- New events are created under **ILT > Manage Events & Sessions**, or from the Create button on the Learning Admin Console. Existing events can be copied and edited from Manage Events & Sessions.
- Existing events can also be edited under **Admin > Tools > Learning > Catalog Management > Course Catalog**. The fields on both pages are almost the same. Some settings exist only in the course catalog, and pricing rules by organizational unit (OU) are set under Manage Events & Sessions; the Course Console allows only an inline edit of the default price.
- An event cannot be deleted once it is created; it can only be made inactive.
- Fields marked as required must be completed before Cornerstone moves to the next tab.

### Classroom or virtual

- A course delivered only in a classroom is created as a classroom ILT event. Its title, event number, and course number carry the <classroom code>.
- A course that can run virtually or in a classroom is created once, as a virtual ILT event. Its title, event number, and course number carry the <virtual code>. The delivery coordinator adjusts the price and cost on each virtual session, so no second event is needed (default; set the organization's own rule).

## Steps

### Create the event

1. **Open the event list.** The LMS administrator selects **ILT > Manage Events & Sessions**.
2. **Start a new event.** The LMS administrator selects **Create New Event**. Cornerstone opens the Properties tab.

### Properties tab

3. **Complete the standard properties.** The LMS administrator enters the fields in the table below.

| Field | What to enter | Required |
|---|---|---|
| Event Name | The course title followed by a vertical bar and the course number, in the form <Course title> &#124; <example course number>, up to 500 characters. Follow the title conventions in step 40. | Yes |
| Event Number | The same course number, delivery code, and release as in the event name. | Yes |
| Vendor | The <internal provider name> for courses the organization delivers. The vendor cannot change after the event is created unless Enable to change provider for events is selected in ILT Preferences; a change empties the preferred instructor and leaves existing sessions on the old vendor. Without that option, a wrong vendor means recreating the event and deactivating the faulty one. | Yes |
| Training Hours | The duration in hours and minutes. It must not be zero or blank. A training day counts as <hours per training day> hours (default 7; set the organization's own rule). | Yes |
| Description | The course description as plain text, not as a link to another page. Cornerstone limits the field to 5000 characters, including any HTML tags, and recommends 4000 where the event has a virtual session. | Recommended |
| Resources | Attachments such as preparation files that describe lab and classroom requirements. | No |
| Objectives | The course objectives, when they are not already part of the description, up to 3000 characters of text. | No |
| Language | Each language in which sessions are delivered. Add a language only when sessions are offered in it. | Yes |
| Default Language | The portal default language. | Set by the portal |

4. **Take care when editing the description on the Course Console.** The path is **Admin > Tools > Learning > Catalog Management > Course Catalog**, then the course title, then the Description field. The same 5000-character limit applies, and saving there strips any HTML that its editor toolbar cannot produce.

5. **Complete the organization's custom fields.** The LMS administrator enters each custom field the organization defined for events. The table lists the kinds of custom field the source portal used; the organization replaces them with its own.

| Field | What to enter | Required |
|---|---|---|
| <earliest communication date field> | The earliest date on which session dates may be communicated to learners or customers. | <yes or no> |
| <earliest delivery date field> | The earliest date on which a session may run. Request tools can use it to block earlier requests. | <yes or no> |
| <discontinued from field> | The date after which no new sessions may be requested. Align it with the deactivation date in step 32. | No |
| <export control field> | Whether the training is subject to export controls, using the organization's <export control classification values>. The default value is "not controlled". | <yes or no> |
| <content rights owner field> | The owner of the intellectual property rights in the content. | <yes or no> |
| <portfolio flag field> | Whether the course is managed in the organization's portfolio. Selecting yes enables the portfolio fields below. | <yes or no> |
| <course readiness date field> | The date the course is planned to be ready. | No |
| <delivery strategy field> | The delivery mode, for example classroom only, virtual or classroom, or virtual only, with or without augmented or virtual reality content. | <yes or no> |
| <intended audience field> | Each audience that applies, for example employee, customer, or partner. Request forms may use it to decide which courses appear. | <yes or no> |
| <remote lab field> | Whether remote lab access is available, not available, or not applicable. | No |
| <portfolio status field> | Planning, development, active, or inactive. An inactive course must also have the Active box cleared. | <yes or no> |
| <portfolio priority field> | Whether the course is a focus course, a non-focus course, or not applicable. | No |
| <lab required field> | Whether a lab or test bed is required. | No |
| Course Number | Only the course number, not the full event name. Each course number must be unique in the portal. | Yes |
| <minor version field> | The version in the form 1.0. Use digits and one period, with no letters (default 1.0 for a new event; set the organization's own rule). | Yes |
| <billing code field> | The billing or cost code for the course, chosen from the organization's <billing code list>. Where a cost code field also exists, it matches the billing code. | <yes or no> |
| <course level field> | The depth of the course, for example awareness, standard, advanced, or expert. | <yes or no> |
| <content owner unit field> | The unit responsible for the content. It must agree with the subject chosen in step 7, following the <subject and owner unit rule>. | <yes or no> |
| <product release field> | The product release the course covers, when it covers one. | No |
| Owner | The responsible catalog owner, not the person creating the event. Record the subject matter expert (SME) in the comments when the SME is a different person. | Yes |
| Comments/Notes | A dated entry for every change to the event, with the initials of the person who made it. | Recommended |
| <offer tool visibility field> | Whether the event appears in the organization's <offer tool>. | <yes or no> |

6. **Skip fields the organization does not use.** The LMS administrator leaves empty any migration-only fields and any custom field marked as retired, and leaves the Resources field empty where the organization does not use it.

7. **Add one subject.** The LMS administrator selects **Add Subject**, which Cornerstone requires, searches by keyword or expands the subject tree, and selects the subject. Where a subject has a plus icon, the LMS administrator expands it and selects the child subject. After selection, Cornerstone shows the parent and child separated by a greater-than sign. Exactly one subject is added to each course (default; set the organization's own rule).

8. **Leave competencies empty on the event.** The LMS administrator does not map competencies on the event record. A mapping made on the course has no minimum or maximum rating, so the course appears as a recommendation at every competency level. Competency curators map courses in step 38 instead.

9. **Skip skills.** The LMS administrator leaves Add Skill empty unless the organization uses skills.

10. **Set the options.** The LMS administrator sets the options as follows.

| Field | What to enter | Required |
|---|---|---|
| Active | Leave selected. Clear it only when the event must stay inactive after creation. | Yes |
| Allow Users to Attend Multiple Sessions | Clear. When selected, a learner can register for more than one session of the same event at once. | Yes |
| Allow interest tracking | Clear (default; set the organization's own rule). Cornerstone selects it on a new event. When selected, learners can ask to be notified when a new session is scheduled. Some integrations use this setting to include or exclude an event. | Yes |
| Ability to Select Sessions | Leave End Users selected; Admins and Managers is cleared by default. At least one role is required. | Yes |
| Keywords | Free-text search terms for the course. | No |
| Training Contact | A person who can be contacted about problems with the course. ILT Preferences may fill in the creator by default. Learners see it when they search for training, and it may be left blank. | No |

11. **Go to the Availability tab.** The LMS administrator selects the next-tab arrow.

### Availability tab

12. **Understand what availability controls.** Availability decides which users can find and register for the event in Global Search, Browse for Training, Learner Home, and Learning Search. An event with no availability cannot be found or requested by any user. See CS-18 for the full rules.

13. **Add availability by group.** The LMS administrator keeps Copy Availability to New Sessions selected so that sessions inherit it, selects **Group** in the Selection Criteria drop-down list, selects the search icon, and selects the add icon next to each group. The LMS administrator then scrolls down and selects **Done**, and the page refreshes.

14. **Set the three boxes for each group.** The LMS administrator checks Include Subordinates, Pre-Approved, and Register Upon Approval against the organization's table. A typical pattern follows.

| Intended audience | Availability group | Pre-Approved | Register Upon Approval |
|---|---|---|---|
| Employees | <internal employee availability group> | Cleared, so the line manager approves | Selected |
| Non-employee workers | <internal non-employee availability group> | Cleared | Selected |
| Workers in a restricted country | <restricted country availability group> | Cleared | Selected |
| Customers | <customer availability group> | Selected | Selected |
| Channel partners | <channel partner availability group> | Selected | Selected |
| Service partners | <service partner availability group> | Selected | Selected |

   Include Subordinates stays selected for every row. The Pre-Approved setting for internal groups is a policy choice (default cleared for events; set the organization's own rule).

15. **Add availability for one customer, when needed.** The LMS administrator selects **Division** in the drop-down list and selects the search icon. The list shows the external organization records. The LMS administrator searches by name, identifier, or owner, or pages through the list. The LMS administrator selects the add icon next to the customer, expands a small plus icon to see more detail where it appears, and selects **Done**. The LMS administrator then checks the three boxes as in step 14.

16. **Go to the Pricing tab.** The LMS administrator selects the next-tab arrow.

### Pricing tab

17. **Set the currency before the price.** The LMS administrator changes the default currency to <default currency> and confirms the message that Cornerstone shows. The currency must change before the price is entered. Otherwise Cornerstone converts the price already entered into the new currency, and the stored price is wrong.

18. **Enter the default price.** The LMS administrator enters the price per learner for the whole course. The organization's rule sets the daily rate by delivery type and course level, multiplied by the duration in days: <price rule>. Durations are rounded up to half days (default; set the organization's own rule). For a virtual ILT event, the delivery coordinator replaces the classroom price on each virtual session.

19. **Set the pricing options.** The LMS administrator leaves Override user's OU currency cleared unless the organization requires it. OU stands for organizational unit. The LMS administrator selects Active Pricing.

20. **Add internal discount rows.** Where internal learners pay nothing, the LMS administrator scrolls to **Create Pricing LOs by OU Rules**, which holds at most 120 rules. Where rules overlap, the best rank applies, then the lowest price. The LMS administrator selects **Division**, selects the search icon, selects the <internal division>, confirms that it moves to the selected list, and selects **Done**. The LMS administrator sets the row currency to <default currency> and sets Display to Do Not Display Price. Where the organization applies discounts automatically to other learning object types, the LMS administrator confirms whether events are included; events usually need the row added by hand.

21. **Go to the Training Units tab.** The LMS administrator selects the next-tab arrow.

### Training Units tab

22. **Leave training units as defaulted.** The tab appears only where training units are enabled. Its options are to convert the monetary price into training units, to set a separate training unit price, or to refuse training units. The LMS administrator does not change the defaults unless the organization sells prepaid seats. The LMS administrator selects the next-tab arrow to open Session Defaults.

### Session Defaults tab

23. **Understand inheritance.** Some values on the Properties tab carry over to Session Defaults automatically. Every value entered on Session Defaults appears on each new session created for the event. Fields completed here save work for the delivery coordinator.

24. **Complete the session defaults.** The LMS administrator enters the fields in the table below and leaves the rest for the delivery coordinator.

| Field | What to enter | Required |
|---|---|---|
| Resources | Attachments that every session of the event needs. | No |
| Registration Deadline | Leave blank. | No |
| Minimum Registration | The smallest class that runs, for example <minimum class size>. | Yes |
| Maximum Registration | A realistic maximum for the room or virtual class, for example <maximum class size>. Cornerstone allows at most 9,999, and fewer for one virtual classroom integration. Use a very large value only for broadcast events. | Yes |
| Logistics and coordinator fields | Leave blank. The delivery coordinator completes them for each session. | No |
| Inherited date, audience, and lab fields | Check the values inherited from the Properties tab. | Inherited |
| <session owner unit field> | The default value, <default session owner unit>. | <yes or no> |
| Remaining registration and enrollment fields | Leave for the delivery coordinator. | No |

25. **Check the waitlist defaults.** The LMS administrator confirms that the waitlist settings match the organization's defaults. See CS-06 step 22.

26. **Keep the price and add the default cost.** The LMS administrator leaves the price per session as carried from the Pricing tab. The delivery coordinator changes it only on a session. The LMS administrator selects **Add Cost Type** and enters the default cost per learner, using <cost rule> multiplied by the duration in days. Costs feed the session cost report only; learners never see them. The LMS administrator leaves the other cost fields and the Advanced Criteria section for the delivery coordinator.

27. **Add prerequisites.** The LMS administrator adds prerequisites as described in steps 41 to 45. Prerequisites set on Session Defaults are inherited by each session of the event.

28. **Add additional requirements.** The LMS administrator adds pre-work and post-work, for example student material as optional pre-work and a test as optional post-work. For each item, the LMS administrator sets whether it is required, its sequence, and how it is displayed. Each item must already exist in the catalog. A session does not show as complete on a transcript until every required pre-work and post-work item is complete.

29. **Save the event.** The LMS administrator selects **Save**.

### Evaluations

30. **Leave evaluations off unless approved.** Cornerstone assigns no evaluation to a new event. The organization collects reaction (level 1) feedback through <survey tool> (default; set the organization's own rule). Where a knowledge (level 2) or behavior (level 3) evaluation is needed, the LMS administrator agrees it with the <LMS administrator lead> first. The LMS administrator then opens the event's options menu under **ILT > Manage Events & Sessions**, selects **Edit Evaluation**, selects Active (and Required or Include Pre-Training where agreed), and selects **Submit**. An evaluation set on the event becomes the default for its new sessions.

### Copy an existing event

31. **Copy the event.** The LMS administrator finds the event under **ILT > Manage Events & Sessions** and selects **Copy Event** in its options menu. Cornerstone copies the properties, availability, pricing, and session defaults, but not the sessions or emails, and leaves Event Name and Event Number blank. The copy is a new learning object with its own identifier. The LMS administrator then completes every field that must be unique, at least the following.

   - Event Name
   - Event Number
   - Training Hours, where it differs
   - Description
   - Course Number, which must be unique
   - <minor version field>, set to 1.0
   - Any other required field that differs

32. **Set the end date of the old event, when it is being replaced.** Where the original event will be discontinued, the LMS administrator enters the date in the <discontinued from field>. In the course catalog, the LMS administrator selects Deactivate this course and enters the same date. Cornerstone sets the event inactive at 8 AM Coordinated Universal Time (UTC) on that date.

### Edit an existing event

33. **Assess the impact before editing.** The LMS administrator checks which fields feed <downstream tool> integrations before changing them. A change to the event name also changes the course title on every learner transcript, so printed completion certificates no longer match. A change to the course number breaks existing deep links to the course. Changes to titles and course numbers are agreed with the <LMS administrator lead> first.

34. **Edit from the event list.** The LMS administrator opens **ILT > Manage Events & Sessions**, searches for the event, selects **Edit Event** in its options menu, and makes the changes. A change reaches only sessions created from scratch afterward; existing sessions and copied sessions keep their own values.

35. **Edit catalog-only settings.** The LMS administrator opens **Admin > Tools > Learning > Catalog Management > Course Catalog**, searches by a unique part of the title, and selects **Edit** under Actions. Data on each tab is saved when the LMS administrator moves to the next tab. The settings that differ from Manage Events & Sessions follow.

| Tab and field | What to enter | Required |
|---|---|---|
| General: Thumbnail Image | The default thumbnail, or <event thumbnail standard>. | No |
| General: Points | Points for the course, where the organization uses them. | No |
| General: Badge | Leave blank where badges are managed elsewhere, for example in the achievement area. | No |
| General: Credits | Credits for the course, where they apply. | No |
| General: Required Training Approvals, Required Completion Approvals, Language Equivalents | Leave as defaulted unless the organization uses them. | No |
| General: Training Equivalence | Courses that count as equivalent. Bidirectional gives a Completed Equivalent status to learners who complete the added course. Apply Retroactively also gives it to learners with past completions, and Cornerstone shows how many users are affected before continuing. Retroactive changes are agreed with the <LMS administrator lead> first. | No |
| General: Exclude from Course Recommendations | Select when the course must not be recommended to users. | No |
| General: Active, Deactivate this course | A planned deactivation date, aligned with the <discontinued from field>. | No |
| General: Required Electronic Signature, Signature Message, Enable Completion Page, Enable Default Completion Message | Leave as defaulted. | No |
| Subjects | As in step 7. | Yes |
| Skills | Leave empty unless the organization uses skills. | No |
| Acknowledgement | An acknowledgement the learner must complete. When it is required, the course does not complete until the learner acknowledges. | No |
| Approval Workflow | Leave as defaulted unless the organization uses it. | No |
| Availability | As in steps 12 to 15. | Yes |
| Emails | Events use the system default emails. A custom email set here applies to every session of the event. A session can have its own email settings, and the administrator needs the matching security role to see them. | No |
| Recommendations | Courses to recommend with this one, added with **Add Recommended Course**. They show in the cart only when Exclude from Course Recommendations is cleared, and they also show in the details pop-up for users without the Assign Training permission. | No |
| Pricing | Not editable here. Use the Pricing tab under Manage Events & Sessions. | Not applicable |
| Training Units | Leave as defaulted. | No |
| Evaluations | As in step 30. | No |

### Deactivate an event

36. **Check for future sessions.** The LMS administrator deactivates events by clearing Active on the Properties tab under **ILT > Manage Events & Sessions**, because the session counts there show any future sessions. While a future session exists, the event stays active until <days after last session> after the end of the last session (default 2 weeks; set the organization's own rule).

37. **Check connected tools.** The LMS administrator also checks the <session request system> for open requests with future dates before deactivating the event.

### Competency mapping

38. **Map the event in the competency bank.** The competency curator maps courses under **Admin > Tools > Performance Management > Competency Bank** and sets a minimum and maximum competency level for each mapping. The curator reviews the mapping with an SME for the competency. The following rules are defaults; the organization sets its own.

   - Map between 3 and 10 development actions to one competency, chosen selectively.
   - Prefer certifications, curricula, online classes, events, and videos with current content and current product releases. Map materials only by exception.
   - Do not map a learning object that is already inside a mapped curriculum.
   - Use free-text action steps sparingly, for actions outside the catalog.

39. **Know how removal works.** Removing a course from a development action in the competency bank removes it only from the current competency version; earlier versions keep it. Removing a competency from the course in the course catalog removes the course from every version of that competency.

### Title conventions

40. **Write the title to the convention.** The course owner and the LMS administrator follow these defaults; the organization sets its own.

   - Capitalize every word except articles (a, an, and the), conjunctions (and, but, and or), and prepositions (such as from, to, in, and over).
   - For a product course, the title has 3 elements in order: the subject, which starts with the product name, its abbreviation, and the expanded abbreviation in parentheses; the training type; and the release, where the course covers specific releases.
   - Training types include general types (fundamentals, overview, introduction, network design, and dimensioning), operations types (installation, commissioning, maintenance, configuration, and troubleshooting), and administration types (system administration and network administration).

   The organization records its <course number format> and its course status lifecycle alongside this job aid.

### Prerequisites

41. **Decide whether a prerequisite is needed.** A prerequisite must be complete before the learner can register for a session; until then the status is Pending Prerequisite or Exception Requested. Learners generally cannot request an exception to a prerequisite under the default process. The course owner confirms that the prerequisite is essential before the LMS administrator adds it.

42. **Add the first option.** On Session Defaults, the LMS administrator selects **Add New Option**, searches in the Select Training window, and adds the prerequisite. An event has at most 10 options of 50 items each.

43. **Add courses to an option.** The LMS administrator selects **Add Training** on the option to add more courses. The help states that completing one item within an option satisfies it, while the former guide required every course in the option; confirm in the current release. Below the table, the administrator chooses whether the learner must complete an option, or register for one and complete it before the session starts.

44. **Offer alternatives.** To let the learner complete one set or another, the LMS administrator selects **Add New Option** again for each alternative and adds its courses. The learner meets the prerequisite by completing every course in any one option.

45. **Keep exception requests on.** The LMS administrator leaves Do not allow users to raise exception requests on sessions if they do not satisfy prerequisites as ILT Preferences sets it. The value passes to sessions created from scratch afterward. A change to that setting is agreed with the <LMS administrator lead>.

## Checks

- The event name, event number, and course number carry the same reserved number and delivery code, and the course number is unique.
- The description is plain text within 5000 characters.
- Exactly one subject is set, and it agrees with the <content owner unit field>.
- The vendor is correct, because it cannot change after publishing.
- Availability is set, and the three boxes match the organization's table for each group.
- The currency was set before the price, and the stored price matches <price rule>.
- Minimum and maximum registration and the default cost are set on Session Defaults.
- No competency is mapped on the event itself.
- A copied event has a new course number, title, and version, and the replaced event has matching discontinued and deactivation dates.
- Every change to a live event is recorded in Comments/Notes.

## Adapt for the organization

| Placeholder | What to put there |
|---|---|
| <training development plan> | The form the course owner uses to supply course details. |
| <course number list> | The register where course numbers are reserved. |
| <classroom code> | The code in the course number for classroom-only delivery. |
| <virtual code> | The code in the course number for virtual or classroom delivery. |
| <downstream tool> | Each tool that reads event data from Cornerstone, such as planning, request, offer, or storefront tools. |
| <Course title> | The course title written to the title conventions. |
| <example course number> | An example of the organization's course number format. |
| <internal provider name> | The vendor or provider record for training the organization delivers itself. |
| <hours per training day> | The number of hours that counts as one training day. |
| <earliest communication date field> | The custom field for the earliest date session dates may be communicated. |
| <earliest delivery date field> | The custom field for the earliest date a session may run. |
| <discontinued from field> | The custom field for the date after which no new sessions may be requested. |
| <export control field> | The custom field that records export control status. |
| <export control classification values> | The classification values the organization's trade compliance function approves. |
| <content rights owner field> | The custom field for the owner of the intellectual property rights. |
| <portfolio flag field> | The custom field that marks a course as managed in the portfolio. |
| <course readiness date field> | The custom field for the planned ready date. |
| <delivery strategy field> | The custom field for the delivery mode. |
| <intended audience field> | The custom field for the audiences of the course. |
| <remote lab field> | The custom field for remote lab access. |
| <portfolio status field> | The custom field for the course status lifecycle. |
| <portfolio priority field> | The custom field for strategic priority. |
| <lab required field> | The custom field for lab or test bed need. |
| <minor version field> | The custom field for the course version. |
| <billing code field> | The custom field for the billing or cost code. |
| <billing code list> | The approved list of billing or cost codes. |
| <course level field> | The custom field for course depth. |
| <content owner unit field> | The custom field for the unit that owns the content. |
| <subject and owner unit rule> | The table that says which subjects each owner unit may use. |
| <product release field> | The custom field for the product release. |
| <offer tool visibility field> | The custom field that controls whether the course appears in the offer tool. |
| <offer tool> | The tool that sales or account teams use to build training offers. |
| <internal employee availability group> | The availability group for employees. |
| <internal non-employee availability group> | The availability group for contractors and temporary workers. |
| <restricted country availability group> | Any availability group for learners in countries with restricted access. |
| <customer availability group> | The availability group for customers. |
| <channel partner availability group> | The availability group for channel partners. |
| <service partner availability group> | The availability group for service partners. |
| <default currency> | The currency the organization prices in. |
| <price rule> | The daily price by delivery type and course level. |
| <internal division> | The division record that holds all internal learners. |
| <minimum class size> | The default minimum registration. |
| <maximum class size> | The default maximum registration. |
| <session owner unit field> | The custom field for the unit that owns each session. |
| <default session owner unit> | The default value for that field. |
| <cost rule> | The default internal cost per learner per day by delivery type. |
| <survey tool> | The tool that sends reaction surveys. |
| <LMS administrator lead> | The person or role who approves high-impact catalog changes. |
| <event thumbnail standard> | The thumbnail images approved for events. |
| <days after last session> | The wait between the last session ending and deactivating the event. |
| <session request system> | The tool in which sessions are requested. |
| <course number format> | The structure of the course number. |

## Currency check

- Menu paths for the course catalog and the competency bank now start at Admin > Tools, and the Learning Admin Console is added as a second way to create an event.
- Permissions are now named from the help, and the note that an event cannot be deleted is added.
- The vendor can now be changed after creation where ILT Preferences allow it, with the stated effects on instructors and sessions.
- Copy Event now states what is copied and that the name and number start blank; the deactivation option is renamed Deactivate this course and runs at 8 AM UTC.
- Field limits are added from the help: 500 characters for the name, 3000 for objectives, and a maximum registration of 9,999.
- Prerequisite entry now uses the Select Training window with limits of 10 options and 50 items; whether every course in one option is required could not be confirmed.
- Not verified: the currency conversion behavior when the currency changes after a price is entered, the claim that tab data saves on moving between catalog tabs, and how integrations read event fields.

## Sources

Cornerstone OnDemand help, checked on 2026-12-10; every page below was last published 2026-12-07:

- Manage Events and Sessions, https://help.csod.com/help/csod_0/Content/ILT/ILT_Events/Manage_Events_and_Sessions_-_ILT_Overview.htm
- ILT Event Overview - Search for Events, https://help.csod.com/help/csod_0/Content/ILT/ILT_Events/ILT_Event_Overview_-_Search_for_Events.htm
- ILT Event - Create/Edit, https://help.csod.com/help/csod_0/Content/ILT/ILT_Events/ILT_Event_-_Create/ILT_Event_-_Create_Edit.htm
- ILT Event - Create - Step 1 - Properties, https://help.csod.com/help/csod_0/Content/ILT/ILT_Events/ILT_Event_-_Create/ILT_Event_-_Create_-_Step_1_-_Properties.htm
- ILT Event - Create - Step 2 - Availability, https://help.csod.com/help/csod_0/Content/ILT/ILT_Events/ILT_Event_-_Create/ILT_Event_-_Create_-_Step_2_-_Availability.htm
- ILT Event - Create - Step 3 - Pricing, https://help.csod.com/help/csod_0/Content/ILT/ILT_Events/ILT_Event_-_Create/ILT_Event_-_Create_-_Step_3_-_Pricing.htm
- ILT Event - Create - Step 4 - Training Units, https://help.csod.com/help/csod_0/Content/ILT/ILT_Events/ILT_Event_-_Create/ILT_Event_-_Create_-_Step_4_-_Training_Units.htm
- ILT Event - Create - Step 5 - Session Defaults, https://help.csod.com/help/csod_0/Content/ILT/ILT_Events/ILT_Event_-_Create/ILT_Event_-_Create_-_Step_5_-_Session_Defaults.htm
- ILT Event - Create - Session Defaults - Prerequisites, https://help.csod.com/help/csod_0/Content/ILT/ILT_Events/ILT_Event_-_Create/ILT_Event_-_Create_-_Sess_Defaults_-_Prereqs.htm
- Manage Evaluations, https://help.csod.com/help/csod_0/Content/ILT/ILT_Events/Evaluations.htm
- Course Catalog - General, https://help.csod.com/help/csod_0/Content/Catalog/Course_Catalog/Course_Catalog_-_General.htm
- Course Console - Details, https://help.csod.com/help/csod_0/Content/Catalog/Course_Catalog/Course_Console/Course_Console_-_Details.htm
- Competency Bank - Overview, https://help.csod.com/help/csod_0/Content/Performance/Competency_Model/Competency_Bank.htm

## Related boilerplates

CS-06 Create, edit, and cancel sessions; CS-07 Create and maintain ILT locations; CS-08 Create, maintain, and re-version curricula; CS-18 Set availability on a learning object; CS-19 Create training deep links; CS-20 Reserve a course number; CS-21 Phase out learning objects; CS-36 Pricing by organization unit.
