---
type: task
id: CS-06
title: Create, edit, and cancel sessions
kind: Job aid (Cornerstone)
system: Cornerstone OnDemand
version: 0.1 boilerplate
review-by: 2027-06-10
source: Former job aids, checked against Cornerstone public help 2026-12-10
---

# Create, edit, and cancel sessions

This job aid guides the delivery coordinator through creating, editing, and canceling a session of an instructor-led event in Cornerstone.

Boilerplate: adapt the placeholders in angle brackets for the organization. Cornerstone screens and menu paths change between releases; confirm each path in the current release before relying on it.

## Purpose

A session is one scheduled run of an instructor-led training (ILT) event. It holds the dates, times, location, instructors, registration limits, costs, and availability for that run. A session inherits a set of defaults from its event, and the delivery coordinator may change them. Many organizations create sessions automatically through an inbound data feed from a <resource planning tool> or a <session request system>. This job aid covers manual creation, and it notes the fields that a feed usually fills.

## Who uses this

| Role | Responsibility |
|---|---|
| Delivery coordinator | Creates, edits, and cancels sessions; completes session details. |
| LMS administrator | Maintains events, locations, instructors, and session custom fields. |
| Instructor | Is assigned to the session parts; supplies day-one and end-of-class information where the organization collects it. |
| Course owner | Is named on the event and answers questions about the course. |

## Before you start

- The event exists and is active in Cornerstone. A session cannot be created without one. See CS-05.
- The delivery coordinator holds Sessions - Create, Sessions - Edit, Sessions - View, Sessions - Cancel, and Events - View, all in the Learning - Administration category.
- The session request gives the dates, start and end times, time zone, location, instructors, delivery language, class size, and audience.
- The location exists in the ILT location hierarchy. See CS-07.
- Each instructor exists as an instructor record. See CS-35.
- For a virtual session, the meeting details from the <virtual classroom tool> are available.
- The course number shows the delivery type. A <virtual code> course can run virtually or in a classroom. A <classroom code> course runs only in a classroom.

## Steps

### Open the event

1. **Open the event list.** The delivery coordinator selects **ILT > Manage Events & Sessions**.
2. **Find the event.** The delivery coordinator selects **Search for All Events**, enters the event number or event name in the Event Name box, and selects **Search**. A broad search can return several versions of the same event, so the delivery coordinator picks the correct one.
3. **Check the event, when needed.** The delivery coordinator may select **View Event** in the Options column to see the event properties, including the course owner.
4. **Start a new session.** The delivery coordinator selects **View Sessions** in the Options column, then **Create New Session**. Cornerstone opens the parts schedule, the first of the steps Parts Schedule, Details, Availability, Emails, Pricing, Training Units, and Summary. **Copy Session** on an existing session is the alternative; a copy keeps that session's settings rather than the event's.

### Parts schedule

Each session has a parts schedule. A part is usually one training day, with its own date, time, location, and instructor.

5. **Name the part.** The delivery coordinator enters the part name, up to 50 characters, as Day followed by the day number, for example Day 1 and Day 2 (default; set the organization's own rule).
6. **Describe the part.** The delivery coordinator may enter a description for administrators. Learners do not see it, and notifications do not include it. For a virtual part, the description names the virtual platform.
7. **Select the location.** The delivery coordinator clicks the Location field, searches by name, ID, or owner, selects the plus icon next to the facility, and selects **Done**. Confirmation Required, with a note, asks the facility owner to approve; the session stays Tentative until then. Locations come from Facilities and Resources. See CS-07.
8. **Choose the right level of the hierarchy.** The location appears in the catalog, in emails, and in the learner Event Calendar search, so the level matters.

| Delivery | Level to select | What the learner sees |
|---|---|---|
| Classroom at an organization site, room known | Room | The room and its full address. The room address is set on the room and does not come from the building. |
| Classroom at an organization site, room not yet known | Building | The building address without a room. |
| Classroom, only the city known | City | The country and city, without an address. |
| Classroom, only the country known | Region (country) | The country only. Use only when nothing more is known. |
| Classroom at a customer site | The customer location entry for the country | The country. The venue details go in the venue fields in step 17. |
| Virtual | The virtual location for the time zone | The virtual time zone entry. |

   A request for a new building or room goes to the <learner support desk> with the <location request form>. See CS-07.

9. **Skip unused part options.** The delivery coordinator leaves Select Room Layout and Add Resource empty unless the organization uses them.
10. **Add the instructors.** The delivery coordinator selects **Add Instructor**, searches by first or last name among the instructors of the event vendor, sets Role to Primary, and selects **Done**. The delivery coordinator repeats this for each co-instructor with Role set to Secondary.
11. **Handle an unnamed external instructor.** Where a third-party vendor has not yet named the instructor, the delivery coordinator selects the vendor's contact record. The named instructor replaces it at least <days before start> before the session starts (default 7 calendar days; set the organization's own rule). A new external instructor record is requested from the <learner support desk> with the last name, first name, home country, email address, and company name.
12. **Set the date and time.** The delivery coordinator enters the start date and the end date, which are the same for a one-day part. ILT Preferences may prefill them, and they set the default start and end times. The delivery coordinator selects the start and end times and the time zone where the session runs. For a country with several time zones, the delivery coordinator checks the city.
13. **Check the part duration.** Cornerstone calculates the part duration from the start and end times, less any part break added under Part Break. Before delivery, the times match the session request, because emails, the learner transcript, and calendar attachments use them. After delivery, the delivery coordinator adjusts durations for cost and reporting to the organization's rule, for example: <part duration rule>. A full training day counts as <hours per training day> hours (default 7; set the organization's own rule). For consecutive half days, the delivery coordinator checks that the hours do not count a day twice.
14. **Set the occurrence.** The delivery coordinator selects **Once** from Once, Daily, Weekly, and Monthly.
15. **Save the parts.** For a one-day session, the delivery coordinator selects **Save Part**. For a longer session, the delivery coordinator selects **Save & Add New Part** and sets the date of the next day; the help does not say whether Cornerstone moves it automatically. The delivery coordinator repeats this for each day, renames each part in ascending order, and selects **Save Part** after the last day. The delivery coordinator then selects **Next**.

### Details

16. **Complete the standard detail fields.** Some detail fields are inherited from the event. The delivery coordinator selects the delivery language in Available Languages and checks the inherited fields, such as the earliest available dates, the intended audience, the course number, the version, the course level, and the billing code.
17. **Complete the organization's session custom fields.** The organization defines its own session fields. The table lists the kinds of field the source portal used; the organization replaces them with its own and marks each as required or optional.

| Field | What to enter | Required |
|---|---|---|
| <logistics information field> | Logistics information for participants. | No |
| <project reference field> | The project the session belongs to, where there is one. | No |
| <session coordinator name field> and <session coordinator email field> | The name and email address of the delivery coordinator to contact about the session. | <yes or no> |
| Venue name and venue address 1 to 4 | For a customer site: the venue or customer company name, the street, the building and room, the postal code and city, and the country, in that order. | <yes or no> |
| Venue contact name, email, and phone | The contact at the venue for the instructor. The telephone number includes the international dialing code, starting with a plus sign. | <yes or no> |
| <virtual session fields> | The meeting number, meeting link, host code, password, alternate host, and meeting creator from the <virtual classroom tool>. | For virtual sessions with custom emails |
| <survey exclusion field> | Select to leave the session out of the standard reaction survey. | No |
| <customer account fields> | The customer account identifier and legal account name used for reporting and cost transfer on private sessions. Keep leading zeros, because finance systems may need them. | <yes or no> |
| <training request identifier field> | The identifier of the request in the <session request system>. | <yes or no> |
| <courseware shipment field> | The courseware order details, for example the number of copies, the order number, the date, and the initials of the person who ordered. | <yes or no> |
| <media type field> | The courseware format, for example electronic, printed, supplied by the instructor, to be confirmed, or not applicable. | <yes or no> |
| <session owner unit field> | The unit that owns the session, chosen from the organization's list. | <yes or no> |
| <planning identifier field> | The identifier that matches the session to the <resource planning tool>. A feed fills it; do not edit it. | Feed only |
| <offering type field> | Open, for a session open to enrollment, or private, for a session for one customer or group. | <yes or no> |
| <delivery manager field> | The person responsible for delivery. | <yes or no> |
| <services billed field> | The administration or coordination services supplied by a third party, where the organization tracks them. | <yes or no> |
| <quality fields> | Day-one and end-of-class results supplied by the instructor. | <yes or no> |
| <training contact field> | The first contact for questions about the delivery, for example a project manager. | <yes or no> |
| Comments/Notes | Notes about the session. | No |

18. **Leave feed-filled fields alone.** Where a <resource planning tool> or <session request system> feed creates the session, the feed fills its own fields. The delivery coordinator does not edit identifiers that link the session to those tools.

### Resources

19. **Attach session documents.** The delivery coordinator attaches documents for the session, for example signed attendance sheets, virtual session logistics, training agreements, and purchase orders. For each document, the delivery coordinator selects the audiences who may see it. A document with personal information is visible to administrators only.

### Registration and enrollment

20. **Check registration limits.** Minimum and maximum registration come from the event, and the maximum is at most 9,999. The delivery coordinator overwrites them when the session request gives other values. The Attendance field sets how many parts a learner must attend to complete the session. The registration deadline stays blank unless the organization uses it (default blank; set the organization's own rule).
21. **Set enrollment restrictions.** The delivery coordinator chooses one of the following.

| Option | Effect |
|---|---|
| None | No restrictions. This is the usual default. |
| Place Enrollment Restrictions | Limits how many people from each organizational unit (OU) can attend, by OU type or by specific OU. |
| Manage Reservations and Restrictions | Reserves a number of seats for a specific OU, with an optional maximum. |

   The section shows only where ILT Preferences allow restrictions or reservations.

22. **Check the waitlist.** The delivery coordinator confirms these settings (default; set the organization's own rule).

| Setting | Value |
|---|---|
| Allow waitlist for sessions in this event | Selected |
| Allow Auto-Management of Waitlist | Selected |
| Grant waitlist opening to one user at a time based on priority | Selected |
| Grant opening to all waitlisted users at once for first come first served registration | Cleared |

   The help describes no cap on waitlist seats. When the grant-to-all option is selected, every waitlisted user receives the opening at once, registration is first come first served, and the waitlist acceptance deadline is not enforced.

### Cost

23. **Check the price.** The price comes from the event, in <default currency>. The delivery coordinator changes the currency or price only where the organization's billing rules require it. A price changed here becomes the default on the session pricing page, and discounts apply to it.
24. **Set the costs.** The cost comes from the event, per learner. Costs feed the session cost report only and are never shown to learners. The delivery coordinator leaves it as it is for open sessions. For a private session for a customer or external group, the delivery coordinator deletes the inherited cost and adds only the extra costs with **Add Cost Type**. The organization's cost types may include additional seats, cancellation penalties, free compensation sessions, printed materials, vendor cost, external venue cost, and other costs such as translation (each excluding tax).

### Prerequisites, pre-work, and post-work

25. **Check prerequisites.** Prerequisites come from the event. See CS-05.
26. **Set pre-work.** Pre-work may come from the event or be added on the session, for example student handouts. Participants see pre-work on their transcript. Items added after creation are visible to all participants, including those already registered. Where there is more than one item, the delivery coordinator may set a display position; ordering can affect accessibility. Required pre-work delays completion on the transcript, so it is not recommended. The delivery coordinator removes pre-work the session does not need with the remove (trash) icon.
27. **Set post-work.** Post-work may come from the event or be added on the session. Participants can open it only after the roster is updated and submitted. An assessment in post-work stays on internal sessions; for customer sessions, the request or contract decides (default; set the organization's own rule). The delivery coordinator removes post-work the session does not need with the remove icon.

### Availability

28. **Set availability for the session.** Availability comes from the event, and the delivery coordinator checks it on every session. The option Do not allow users to Request this session by Exception Request stops users outside the availability from requesting it. Availability decides who can find and enroll in the session in Global Search, Browse for Training, Learner Home, and Learning Search. A session with no availability cannot be found independently. Register Upon Approval stays selected in every case. A typical pattern follows; the organization sets its own.

| Session type | Availability | Pre-Approved | Other boxes |
|---|---|---|---|
| Customer session | Division, with the paying customer organization | Selected | Include Subordinates and Register Upon Approval selected |
| Open internal session | Group, <internal employee availability group> | Cleared, so the line manager approves | Include Subordinates and Register Upon Approval selected |
| Dedicated internal session | None; remove any availability inherited from the event | Not applicable | Not applicable |
| Open session for internal and external learners | Group, <internal employee availability group> and <all external learners availability group> | Cleared for the internal group only | Include Subordinates and Register Upon Approval selected |

   The delivery coordinator then selects **Next**. See CS-18.

### Emails

29. **Choose the email setting.** The delivery coordinator chooses one of 3 options (default; set the organization's own rule).

| Option | Typical use |
|---|---|
| System Defaults | Open classroom sessions, and private internal classroom sessions without custom emails. Cornerstone sends its standard notifications. |
| Custom Emails | Virtual sessions, and programs that use their own notification set. |
| No emails | Private customer or external group sessions in a classroom. |

### Pricing, training units, and summary

30. **Leave pricing as defaulted.** The delivery coordinator selects **Next**. A Virtual Configuration step appears before Availability only for events of one virtual classroom integration.
31. **Leave training units as defaulted.** The step appears only where training units are enabled. The delivery coordinator selects **Next**.
32. **Review and save.** The summary page shows every value entered. The delivery coordinator checks it and selects **Save**.

### Edit a session

33. **Find the session.** The delivery coordinator opens **ILT > Manage Events & Sessions**, selects Search for all Sessions, and enters the session locator number, which finds the session in any status. Without the locator number, the delivery coordinator searches for the event as in step 2, selects **View Sessions**, and finds the session.
34. **Edit the session.** The delivery coordinator selects **Edit Session** in the session options. Cornerstone opens the parts schedule. The delivery coordinator selects **Next** to reach later pages, or selects the page to change, and then selects **Save**.

### Cancel a session

35. **Find the session.** The delivery coordinator finds the session as in step 33.
36. **Cancel it.** The delivery coordinator selects **Cancel Session** in the session options. On the Cancel Session page, the delivery coordinator chooses a reason in the Select Reason drop-down and enters additional comments. The reasons offered are set in Activate Session Cancellation Reasons Preferences, and Other is always available.
37. **Submit the cancellation.** The delivery coordinator selects **Submit**. Cornerstone cancels the session for every registered learner and sends the cancellation email if it is active. The session then has the status Canceled.

## Checks

- The session belongs to the correct event and version.
- Each part has a name, date, start and end time, time zone, location at the right hierarchy level, and a primary instructor.
- Part durations follow the organization's rule after delivery.
- Required custom fields are complete, and feed identifiers are unchanged.
- Documents with personal information are visible to administrators only.
- Registration limits, waitlist settings, and costs match the request.
- Availability, pre-approval, and email settings match the session type.
- A canceled session shows the status Canceled when sessions are searched by that status.

## Adapt for the organization

| Placeholder | What to put there |
|---|---|
| <resource planning tool> | The tool that plans instructors, rooms, and labs and may feed sessions into Cornerstone. |
| <session request system> | The tool in which sessions are requested. |
| <virtual classroom tool> | The virtual classroom platform, for example Webex. |
| <virtual code> | The course number code for virtual or classroom delivery. |
| <classroom code> | The course number code for classroom-only delivery. |
| <learner support desk> | The team that handles location and instructor requests. |
| <location request form> | The form used to request a new building or room. |
| <days before start> | The deadline for naming an external instructor. |
| <part duration rule> | How part hours are adjusted after delivery for cost and reporting. |
| <hours per training day> | The hours that count as one training day. |
| <logistics information field> | The custom field for participant logistics. |
| <project reference field> | The custom field for a project reference. |
| <session coordinator name field> | The custom field for the coordinator's name. |
| <session coordinator email field> | The custom field for the coordinator's email address. |
| <virtual session fields> | The custom fields for virtual meeting details. |
| <survey exclusion field> | The custom field that removes a session from the standard reaction survey. |
| <customer account fields> | The custom fields for customer account identifier and legal name. |
| <training request identifier field> | The custom field for the request identifier. |
| <courseware shipment field> | The custom field for courseware order tracking. |
| <media type field> | The custom field for courseware format. |
| <session owner unit field> | The custom field for the unit that owns the session. |
| <planning identifier field> | The custom field that links the session to the planning tool. |
| <offering type field> | The custom field for open or private sessions. |
| <delivery manager field> | The custom field for the person responsible for delivery. |
| <services billed field> | The custom field for third-party services. |
| <quality fields> | The custom fields for day-one and end-of-class results. |
| <training contact field> | The custom field for the first contact about the delivery. |
| <default currency> | The currency the organization prices in. |
| <internal employee availability group> | The availability group for employees. |
| <all external learners availability group> | The availability group for every type of external learner. |

## Currency check

- Permissions are now named from the help, and the session steps are listed, including the conditional Virtual Configuration and Training Units steps.
- Location selection now uses the Location field with search by name, ID, or owner and an optional confirmation by the facility owner; the facility filters named before belong to the Facilities and Resources page.
- A part now has a start date and an end date, a part break reduces its hours, and occurrence offers Once, Daily, Weekly, and Monthly.
- Instructors are searched by first or last name and given a Primary or Secondary role.
- The waitlist grant-to-all option is given its full name, and the earlier claim that it ignores the maximum is replaced by what the help states.
- Cancellation now uses Cancel Session and the Select Reason drop-down, and a canceled session keeps the status Canceled.
- Not verified: whether Save & Add New Part moves the date to the next day, whether learners see the part description, and the rule that changing the price changes the session pricing default.

## Sources

Cornerstone OnDemand help, checked on 2026-12-10; every page below was last published 2026-12-07:

- ILT Session - Create/Edit, https://help.csod.com/help/csod_0/Content/ILT/ILT_Sessions/Session_-_Create.htm
- ILT Session Overview, https://help.csod.com/help/csod_0/Content/ILT/ILT_Sessions/ILT_Session_Overview.htm
- Create Session - Parts Schedule, https://help.csod.com/help/csod_0/Content/ILT/ILT_Sessions/Create_Session_Parts_Schedule.htm
- Create Session - Parts Schedule - Define Part, https://help.csod.com/help/csod_0/Content/ILT/ILT_Sessions/Create_Session_-_Part_Schedule_-_Define_Part.htm
- Create Session - Details, https://help.csod.com/help/csod_0/Content/ILT/ILT_Sessions/Create_Session_Details.htm
- Create Session - Details - Enrollment, https://help.csod.com/help/csod_0/Content/ILT/ILT_Sessions/Create_Session_-_Details_-_Enrollment.htm
- Create Session - Availability, https://help.csod.com/help/csod_0/Content/ILT/ILT_Sessions/Create_Session_Availability.htm
- Create Session - Emails, https://help.csod.com/help/csod_0/Content/ILT/ILT_Sessions/Create_Session_Emails.htm
- Create Session - Summary, https://help.csod.com/help/csod_0/Content/ILT/ILT_Sessions/Create_Session_Summary.htm
- Create Session - Virtual Configuration, https://help.csod.com/help/csod_0/Content/ILT/ILT_Sessions/Create_Session_-_Virtual_Configuration.htm
- ILT Event Overview - Search for Sessions, https://help.csod.com/help/csod_0/Content/ILT/ILT_Events/ILT_Event_Overview_-_Search_for_Sessions.htm
- Activate Session Cancellation Reasons Preferences, https://help.csod.com/help/csod_0/Content/Preferences/Learning_Preferences/Activate_Session_Cancellation_Reasons_Preferences.htm

## Related boilerplates

CS-05 Create and maintain instructor-led events; CS-07 Create and maintain ILT locations; CS-17 Manage the standard reaction survey for a cohort; CS-18 Set availability on a learning object; CS-29 Withdraw an enrollment; CS-35 Instructor records.
