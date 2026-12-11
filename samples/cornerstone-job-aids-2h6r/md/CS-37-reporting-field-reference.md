---
type: reference
id: CS-37
title: Reporting field reference
kind: Reference (Cornerstone)
system: Cornerstone OnDemand
version: 0.1 boilerplate
review-by: 2027-06-10
source: Former job aids, checked against Cornerstone public help 2026-12-10
---

# Reporting field reference

This reference lists the report types and standard report fields in Cornerstone reporting and states in one line what each field returns.

Boilerplate: adapt the placeholders in angle brackets for the organization. Cornerstone screens and menu paths change between releases; confirm each path in the current release before relying on it.

## Purpose

A report builder must choose the correct report type and the correct fields before a report returns useful data. This reference gives the report builder one place to check what a report type covers and what each standard field returns, so that reports are built once and read the same way by everyone.

## Who uses this

| Role | Use |
|---|---|
| LMS administrator | Builds and maintains standard reports and checks field meaning before sharing a report. |
| Report builder | Selects the report type and fields for a new report. |
| Catalog owner | Checks which training and transcript fields answer a catalog question. |
| Line manager | Reads report output and checks what a column means. |
| Learner support desk | Interprets report values when answering a learner or manager query. |

## How to read this reference

- The learning management system (LMS) is Cornerstone. The fields described here are the ones offered in Reporting 2.0, which opens from Reports > Reporting 2.0.
- Reporting 2.0 is the current report builder. The help calls the former builder Custom Reports (Legacy), and its reporting section now covers only Reporting 2.0, Standard Reports, Dashboards, Insights, and the Real-time Data Warehouse. Multi-module reports migrated from Custom Reports can be viewed, copied, and edited in Reporting 2.0, but new ones cannot be created; dual reports replace them. The help gives no retirement date for Custom Reports; confirm the portal's status with Cornerstone.
- Filters built in Custom Reports with is empty or is not empty also caught null values. In Reporting 2.0, the report builder uses is empty or null to get the same result.
- The report builder does not pick a report type first. Reporting 2.0 narrows the report types as fields are added and asks for one at the first Preview, Refresh, or Save only when more than one fits. A user sees a report type only with permission for at least one of its sections.
- The first section lists the report types. Each later section matches one functional area in the order Cornerstone groups the fields: Careers, Compensation, HR forms, Learning, the three limited-use areas, Performance, Position Management, Platform, Recruiting and Onboarding, and Succession.
- Each field table has three columns. Field is the label in the Reporting 2.0 report builder. Meaning is what the field returns. Notes give the data type, the record the field belongs to, and any behavior worth knowing.
- Many report types include person fields copied from the user record, such as address, organizational unit (OU), and status fields. These fields are defined once in the Platform section. Other sections refer to that section instead of repeating the fields.
- Dates marked "report user's time zone" display in the time zone of the person who runs the report. Dates marked "UTC" display in Coordinated Universal Time.
- Custom fields were removed. Custom user fields, custom OUs, custom relationships, and custom succession metric fields differ in every Cornerstone portal, so this reference does not list them. Each portal can still report on its own custom fields; record them in <custom field list>.
- Organization-specific values, codes, and examples were removed. Where a field returns a value list that the organization defines, the Notes column says so.
- This reference covers a subset of the fields in each area. Confirm any field not listed here against the Reporting 2.0 field descriptions list in the help, last updated on 2026-11-16. That list also covers areas this reference does not, such as Talent Marketplace, Job Management, and unified training and transcript fields.

## Report types

| Report type | Meaning | Notes |
|---|---|---|
| Assignment Report | Returns learning assignment settings and details. | Learning |
| Capabilities Report | Returns capability data. | Skills |
| Certification Approval History Report | Returns the approval history of certifications. | Learning |
| Certification Removal History Report | Returns the history of certifications removed from users. | Learning |
| Certification Report | Returns certification data for enrolled users, such as due date and expiration date. | Learning. Does not report certification setup. |
| Check-Ins Report | Returns check-in data. | Performance. Supports exception filters. |
| Community Report | Returns data on the earlier version of Connect communities. | Learning |
| Compensation Report | Returns compensation data. | Compensation |
| Competency Report | Returns competency data. | Performance |
| Connect Communities Report | Returns data on the current version of Connect communities. | Learning |
| Connect Report | Returns Connect data with user details. | Learning |
| Curriculum Training Report | Returns curricula in the course catalog. | Learning. Use the Training Report for other learning object types. |
| Curriculum Transcript Report | Returns curricula on user transcripts. | Learning. Use the Transcript Report for other learning object types. |
| Development Plan Report | Returns development plan data. | Performance |
| Engage Response Report | Returns Engage survey responses. | Performance |
| Evaluations Report | Returns evaluation data. | Learning |
| Forms Report | Returns HR form data. | HR forms |
| Goals Report | Returns individual goals. | Performance. Use the Shared Goal Report for shared goals. |
| ILT Interest Tracking Report | Returns interest tracking for instructor-led training (ILT). | Learning |
| Job Pool Succession Report | Returns job pool succession tasks. | Succession |
| Job Report | Returns Position Management jobs. | Position Management |
| NASD User Report | Returns user data for financial industry regulatory reporting. | Learning. Named for the former National Association of Securities Dealers, now the Financial Industry Regulatory Authority. |
| Observation Checklist Report | Returns observation checklist data. | Performance |
| Onboarding Report | Returns onboarding data. | Recruiting |
| Performance Report | Returns competencies and development plans together. | Performance |
| Performance Review Report | Returns performance review data. | Performance |
| Playlist Report | Returns playlist data. | Learning |
| Position Report | Returns Position Management positions. | Position Management |
| Recruiting Report | Returns recruiting data. | Recruiting |
| Recruiting and Onboarding Report | Returns recruiting and onboarding data together. | Recruiting |
| Requisition Templates Report | Returns requisition template data. | Recruiting |
| Resume Report | Returns resume data. | Succession |
| Shared Goal Report | Returns shared goals. | Performance. Use the Goals Report for individual goals. |
| Standard Form Task Report | Returns standard HR form tasks. | HR forms |
| Subject Report | Returns subject data. | Learning |
| Succession Report | Returns succession data. | Succession |
| Talent Pool Report | Returns talent pool data. | Performance |
| Test Report | Returns test data. | Learning |
| Topic Report | Returns Connect topics without community details. | Learning |
| Training Capability Report | Returns capabilities linked to training. | Learning and content |
| Training Form Management Report | Returns training form management data. | Learning |
| Training Forms - Curricula Report | Returns training forms included in curricula. | Learning |
| Training Plan Report | Returns training plan data. | Learning |
| Training Report | Returns training in the course catalog other than curricula. | Learning. Use the Curriculum Training Report for curricula. |
| Training Unit Distributor Report | Returns training unit distributor data. | Extended enterprise |
| Training Unit Key Code Report | Returns training unit key code data. | Extended enterprise |
| Transaction Report | Returns e-commerce transaction data. | Extended enterprise |
| Transcript Report | Returns user transcripts other than curricula. | Learning. Use the Curriculum Transcript Report for curricula. |
| User Report | Returns users and user record details. | Platform |
| Provider and Instructor | Returns instructor and training provider data. | Learning |
| Multi-Module Report | Returns reports migrated from legacy multi-module custom reports. | Core. Existing reports can be viewed, copied, and edited; new ones cannot be created. |
| Dual reports | Combine fields from two report types in one report. | Available pairs: Performance Reviews and Compensation, Recruiting and Onboarding, and Transcript and Performance Reviews. Returns only users with data in both report types. |
| Check-Ins Exception Report | Finds users who have or have not met a check-in condition. | Performance. Uses Check-Ins fields as exception filters. |
| Goals Exception Report | Finds users who have or have not met a goal condition. | Performance. The help does not name this report; goal fields are offered as Performance Review exception filters. Confirm in the current release. |
| Transcript Exception Report | Finds users who have or have not met a transcript condition. | Learning. Uses Training and Transcript fields as exception filters. |
| Development Plan Exception Report | Finds users who have or have not met a development plan condition. | Performance. Uses Development Plan fields as exception filters. |
| Performance Review Exception Report | Finds users who have or have not met a performance review condition. | Performance. Uses Performance Review fields as exception filters. |

To build an exception report, the report builder adds only fields from the matching field group, opens the cog on the Builder tab, and turns on Exception Filters under Designer Options. The Exception Filters section then appears on the Builder tab.

## Careers

Person fields for the check-in participant and the goal assignee (Address Line 1, Allow Reconciliation, City, Cost Center, Cost Center ID, Cost Center Owner, and Cost Center Parent) are defined in the Platform section.

### Engage campaigns

| Field | Meaning | Notes |
|---|---|---|
| Campaign Author | Name of the user who created the campaign. | Text |
| Campaign Close Date | Date the campaign ended. | Date and time; report user's time zone |
| Campaign ID | Identifier of the campaign. | Numeric |
| Campaign Internal Description | Description the creator entered for the campaign. | Text |
| Campaign Launch Date | Date the campaign started. | Date and time; report user's time zone |
| Campaign Name | Name the creator gave the campaign. | Text |
| Campaign Recurrence | How often the campaign repeats. | Text: Once, Daily, Weekly, Monthly, Quarterly, or Annually |
| Campaign Status | Current state of the campaign. | Text: Draft, Scheduled, Active, or Completed |
| Campaign Type | Key dimension the campaign measures. | Text: Satisfaction, Engagement, or Commitment |

### Goals

| Field | Meaning | Notes |
|---|---|---|
| Aligned Progress Enabled | Whether the goal is aligned to a parent goal and contributes to its progress. | Yes, No, or blank |
| Categories | Categories assigned to the goal. | Text; a goal can have more than one; categories are defined by an administrator |
| Description | Overview of the goal and its objectives. | Text; up to 10,000 characters |

### Check-ins

| Field | Meaning | Notes |
|---|---|---|
| Check-In Created Date | Date the check-in was created. | Date |
| Check-In Follow-Up Content | Text of a follow-up action. | Text |
| Check-In Follow-Up Completed | Whether a user marked the follow-up as complete. | Yes or No |
| Check-In Follow-Up Due Date | Target date for the follow-up. | Date |
| Check-In Follow-Up Sequence Number | Position of the follow-up in the list taken from the note. | Numeric |
| Check-In Frequency | Meeting frequency chosen by the check-in creator. | Text |
| Check-In ID | Identifier of one check-in series. | Text |
| Check-In Is Archived | Whether the check-in is archived. | Yes or No |
| Check-In Last Activity Date | Most recent date the check-in was opened and acted on. | Date |
| Check-In Last Modified Date | Most recent date a user changed the check-in. | Date |
| Check-In Meeting Date | Scheduled meeting dates for the check-in. | Date |
| Check-In Meeting ID | Identifier of a meeting in the check-in. | Text |
| Check-In Meeting Status | Status of a check-in meeting. | Text |
| Check-In Name | Name of the check-in. | Text |
| Check-In Note Content | Text of a check-in note. | Text |
| Check-In Note Has Content | Whether a meeting has notes. | Blank if never edited, Yes if notes exist, No if notes were added and then removed. Add Meeting Date and Topic Title for a readable result. |
| Check-In Note Type | Whether the note is shared or individual. | Numeric: 0 is collaborative and editable by all participants; 1 is individual and editable by its owner |
| Check-In Template Is Active | Whether the check-in template is active. | Yes or No |
| Check-In Template Title | Title of the check-in template. | Text; blank for the system default template |
| Check-In Topic Title | Title of a topic in the template. | Text |

### Development plans

| Field | Meaning | Notes |
|---|---|---|
| Dev Plan Action Step | Title of a development plan action step. | Text; required; up to 3,000 characters |
| Dev Plan Action Step Due Date | Due date of the action step. | Date and time; optional; UTC |
| Dev Plan Action Step Progress | Percent complete of the action step. | Numeric: 0 for not started, 100 for complete |
| Dev Plan Activity Type | Activity type chosen for the plan activity. | Text; types are set by an administrator |
| Dev Plan Approval Date | Date the plan was approved. | Date and time; report user's time zone; blank if denied or if approval is not required |
| Dev Plan Approver First Name | First name of the plan approver. | Text; the approver role is set in development plan preferences |
| Dev Plan Approver Last Name | Last name of the plan approver. | Text |
| Dev Plan Category | Category chosen for the plan. | Text; optional; categories are set by an administrator |
| Dev Plan Created By Full Name | Full name of the user who created the plan. | Text; covers legacy and current development plans |
| Dev Plan Created By UserID | User ID of the plan creator. | Text; covers legacy and current development plans |
| Dev Plan Date Created | Date the plan was created, approved or not. | Date and time; report user's time zone |
| Dev Plan Description | Overview of the plan and its focus. | Text; up to 3,000 characters |

## Compensation

### Compensation task approval workflow

| Field | Meaning | Notes |
|---|---|---|
| Approval Condition Defined | Whether a condition is set for the approver. | Yes or No |
| Approval Condition Met | Whether the approver's condition is met. | Yes or No |
| Approver Type | Relationship that approves, such as manager or next-level manager. | Text |
| Approver's First Name | First name of the approver. | Text |
| Approver's Full Name | Full name of the approver of pay change recommendations. | Text |
| Approver's Last Name | Last name of the approver. | Text |
| Approver's Step Number | Approval step the approver is assigned to. | Numeric |
| Approver's User ID | User ID of the approver. | Text |
| Is Current Approver | Whether the user is the current approver. | Yes or No |

### Compensation task

| Field | Meaning | Notes |
|---|---|---|
| Base Comments | Comments entered on the base pay tab of the task. | Text; newest first; each comment shows the author and date |
| Base Effective Date | Date the base pay change takes effect. | Date and time; UTC |
| Bonus Attainment % | Percent of the bonus target awarded. | Numeric |
| Bonus Comments | Comments entered on the bonus tab of the task. | Text; newest first |
| Bonus Effective Date | Date the bonus takes effect. | Date and time; UTC |
| Compensation Task | Name of the compensation task. | Text |
| Compensation Task Type | Kind of task. | Text: Planning, Off-Cycle, or Modeling |
| Competency Assessment Rating | Average rating from the user's competency task. | Numeric; Compensation and Performance Review with Compensation reports |
| Conversion Rate | Rate from the employee currency to the corporate currency. | Numeric |
| Co-Planner(s) | Co-planners named for the task. | Text; co-planners must be allowed in task administration |
| Cost of Living Adjustment | Amount of the cost of living adjustment. | Numeric; not in the field list updated 2026-11-16, confirm in the current release |
| Cost of Living Adjustment % | Cost of living adjustment as a percent of pay. | Numeric; not in the field list updated 2026-11-16, confirm in the current release |
| Divisional Goal Achievement % | Division goal outcome divided by the division target. | Numeric |
| Employee Currency Type | Currency used for the employee in the task. | Text; not in the field list updated 2026-11-16, confirm in the current release |
| Equity Comments | Comments entered on the equity tab of the task. | Text; newest first |
| Equity Effective Date | Date the equity award takes effect. | Date and time; UTC |
| Hourly Cost of Living Adjustment | Cost of living adjustment per hour over 1 year. | Numeric; may not appear in the plan itself; not in the field list updated 2026-11-16, confirm in the current release |
| Hourly Market Adjustment | Market adjustment per hour over 1 year. | Numeric |
| Hourly Merit Increase | Merit increase per hour over 1 year. | Numeric |
| Hourly Promotion | Promotion amount divided by annual work hours. | Numeric |
| Individual Goal Achievement % | Individual goal outcome divided by the individual target. | Numeric |
| ISO Award | Incentive stock option (ISO) award value. | Numeric; an ISO is an equity component |
| ISO Award % | ISO award as a percent of annualized base pay. | Numeric; one decimal |
| ISO Award Target | ISO award target shown in the task. | Numeric |
| ISO Award Target % | ISO award target as a percent. | Numeric |
| ISO Grant | ISO grant amount on the compensation plan. | Numeric |
| Labor Hours | Annual hours on which the employee's pay is based. | Numeric; from the plan in the task, or from wage type annual equivalency in the Compensation group; may be set by a salary data load |
| LTI Award | Long-term incentive (LTI) awarded in the task. | Numeric |
| LTI Award % | LTI award as a percent of annualized base pay. | Numeric; one decimal |

### Current compensation

| Field | Meaning | Notes |
|---|---|---|
| Compensation Currency | Currency code for the employee's pay. | Text; international three-letter code |
| Currency ID | Current currency code. | Text; international three-letter code |
| Current Compa-Ratio | Employee compa-ratio before task allocations. | Numeric; two decimals |
| Current Hourly Rate | Employee hourly rate before task allocations. | Numeric; two decimals |
| Current ISO | Current number of incentive stock options. | Numeric |
| Current Labor Hours | Labor hours from the salary rate details. | Numeric; two decimals |
| Current NQO | Non-qualified option (NQO) award in the task. | Numeric |
| Current RSA | Restricted stock award (RSA) in the task. | Numeric |
| Current Salary | Employee salary at the time of the task. | Numeric; most recent salary rate row |
| Current Salary/Rate (Employee Wage Type) | Current salary or rate from employee salary management. | Numeric |
| Current Target ISO | Individual target ISO award. | Numeric; from individual targets |
| Current Target ISO % | Individual target ISO award as a percent of salary. | Numeric; one decimal |
| Current Target LTI | Individual target LTI award. | Numeric |
| Current Target LTI % | Target LTI as a percent of salary. | Numeric; one decimal |
| Current Target NQO | Individual target NQO award. | Numeric |
| Current Target NQO % | Individual target NQO award as a percent. | Numeric; one decimal |
| Current Target RSA | Individual target RSA. | Numeric |
| Current Target RSA % | Individual target RSA as a percent. | Numeric |
| Current Wage Type | Employee wage type. | Text, such as Annual or Hourly |

## HR forms

### Forms

| Field | Meaning | Notes |
|---|---|---|
| Document Folder Name | Folder in the snapshot documents area where the completed form is stored. | Text; set on the form's Storage tab |
| Form Active | Whether the form is active. | Text; set on the form's Build tab |
| Form API Name | Application programming interface (API) name of the form, used by integrations. | Text |
| Form Approval Final Completion Date | Date the form was approved. | Date and time; report user's time zone |
| Form Approval Request Received Date | Date the approver received the approval request. | Date and time; report user's time zone |
| Form Approval Request Title | Title of the approval request. | Text |
| Form Approval Status | Overall approval status of the form. | Text |
| Form Approver Comment | Comment the approver left. | Text |
| Form Approver Email | Email address of the approver. | Text |
| Form Approver ID | User ID of the approver. | Text |
| Form Approver Name | Name of the approver. | Text |
| Form Approver Request Completed Date | Date the approver completed the request. | Date and time; one row per approver |
| Form Approver Status | Approver's status for the form. | Text |
| Form Description | Description of the form. | Text |
| Form E-Signature Date | Date the form was signed electronically. | Date and time; report user's time zone |
| Form E-Signature Location (IP Address) | Internet Protocol (IP) address of the signing device. | Text |
| Form E-Signature Name | Name of the user who signed. | Text |
| Form E-Signature User ID | User ID of the user who signed. | Text |
| Form ID | Identifier of the form. | Text |
| Form Published Date | Date and time the form was published. | Text |
| Form Submission Type | Area the form was submitted from, such as an onboarding form task or proxy completion. | Text |
| Form Submit Date | Date and time the form was submitted. | Date and time; report user's time zone |
| Form Submitted By | User who submitted the form, including a proxy. | Text |
| Form Submitted For | User the form was submitted for. | Text; same as Form Submitted By for a self-submission |
| Form Title | Title of the form. | Text |

### Form tasks

| Field | Meaning | Notes |
|---|---|---|
| Form Task Assignee Email | Email address of the task assignee. | Text; from the user record |
| Form Task Assignee Name | Name of the task assignee. | Text; may differ from the submitter |
| Form Task Assignee User ID | User ID of the task assignee. | Text |
| Form Task Assignment Date | Date the form task was assigned. | Date and time; report user's time zone |
| Form Task Due Date | Date the form task is due. | Date and time; report user's time zone |
| Form Task ID | Identifier of the form task. | Numeric; set by the system |
| Form Task Instructions | Instructions defined for the form task. | Text |
| Form Task Status | Status of the form task. | Text |
| Form Task Title | Title of the form task. | Text |
| Form Task Type | Kind of form task, such as Onboarding or Standard. | Text |

## Learning

### Transcript and curriculum transcript

| Field | Meaning | Notes |
|---|---|---|
| # Parts User Attended | Number of session parts the user attended. | Numeric; from the session roster |
| Archived from Transcript? | Whether the learning object (LO) is on the user's archived transcript. | Yes or No |
| Archived from Transcript (Curriculum)? | Whether the curriculum is on the user's archived transcript. | Yes or No; Curriculum Transcript Report |
| Assign Comments | Comments the assignor entered with the assignment. | Text; shows "Initial Request" when none were entered |
| Assigned | Whether the LO was assigned rather than requested. | Yes or No |
| Assigned by (ID) | User ID of the assignor. | Text |
| Assigned by (name) | Name of the assignor. | Text; last name, first name |
| Assigned Date | Date a certification was assigned to the user. | Date and time; report user's time zone; Certification Report |

### Training and ILT

| Field | Meaning | Notes |
|---|---|---|
| # Users Attended Part | Number of users who attended one session part. | Numeric; formerly named Part Attendance |
| Ability to Select Session Admins and Managers | Whether administrators and managers can choose sessions for users. | Yes or No; set on the event Properties tab |
| Ability to Select Sessions End Users | Whether users can choose their own sessions. | Yes or No; set on the event Properties tab |
| Allow Download Offline | Whether the online course can be downloaded for offline use. | Yes or No |
| Allow Launch From Offline Network | Whether the online course can launch from an offline network location. | Yes or No |
| Active | Whether the item is active. | Appears for evaluations, ILT instructors, tests, and training form templates |
| Approval Required | Whether instructor approval is required. | Yes or No; ILT instructors |
| Approver | Name of the training form approver. | Text; training forms |

### Learning assignments

| Field | Meaning | Notes |
|---|---|---|
| Assignment - New Occurrence | Whether users who already have the training receive a new occurrence. | Yes or No |
| Assignment Active? | Whether the assignment is active. | Yes or No |
| Assignment Comments | Comments entered when the assignment was created. | Text; also shown in the user's transcript history |
| Assignment Created By (Name) | Name of the assignment creator. | Text |
| Assignment Created By (User ID) | User ID of the assignment creator. | Text |
| Assignment Created Date | Date and time the assignment was created. | Date and time; report user's time zone |
| Assignment Description | Description of the assignment. | Text; blank for legacy proxy enrollments |
| Assignment Dynamic Re-assignment | Whether dynamic re-assignment is on. | Yes or No |
| Assignment Dynamic Re-assignment - Upgrade to Latest Version | Whether dynamic re-assignment moves users to the latest version. | Yes or No |
| Assignment Dynamic Removal | Whether dynamic removal is on. | Yes or No |
| Assignment Dynamic Removal - In Progress Training | Whether dynamic removal removes training in progress. | Yes or No |
| Assignment Dynamic Removal - Training within Curricula | Whether dynamic removal removes training inside curricula. | Yes or No |
| Assignment Email Settings | Email option chosen for the assignment. | Text: Training Specific Emails, Custom Emails, Ad-hoc Email, or No Emails |
| Assignment Email Settings - Assign Training | Whether Assign Training emails are sent. | Yes or No; training-specific emails only |
| Assignment Email Settings - Register Training | Whether Register Training emails are sent. | Yes or No; training-specific emails only |
| Assignment Email Settings - Training within Curricula | Whether emails are sent for training inside an assigned curriculum. | Yes or No |
| Assignment ID | Identifier of the assignment. | Numeric; blank for legacy proxy enrollments |
| Assignment Processing Start Date - Fixed Date | Date and time a fixed annual assignment starts processing. | Date and time; UTC |
| Assignment Processing Start Date - Relative Custom Field | Number set against a user custom date field for a relative start. | Numeric; relative start only |
| Assignment Processing Start Date - Relative Integer | Number set for a relative start. | Numeric; relative start only |
| Assignment Processing Start Date - Relative Trigger | Trigger chosen for a relative start. | Text; relative start only |
| Assignment Processing Start Date - Relative Unit | Unit chosen for a relative start. | Text; relative start only |
| Assignment Processing Start Date - Type | Kind of processing start. | Text: immediate, relative, or fixed |
| Assignment Recurrence | Whether the assignment recurs. | Text |
| Assignment Recurrence - Annual Date | Date and time an annual recurrence runs. | Date and time; UTC |
| Assignment Recurrence - Relative Integer | Number set for a relative recurrence. | Numeric |
| Assignment Recurrence - Relative only if Complete | Whether training recurs only after the previous occurrence is complete. | Yes or No |
| Assignment Recurrence - Relative Trigger | Trigger chosen for a relative recurrence. | Text |
| Assignment Recurrence - Relative Unit | Unit chosen for a relative recurrence. | Text |
| Assignment Recurrence - Termination - Fixed Date | Date the recurrence ends. | Date only; UTC |
| Assignment Recurrence - Termination - Occurrence Limit | Number of occurrences before the recurrence ends. | Numeric |
| Assignment Recurrence - Termination - Type | Whether and how the recurrence ends. | Text: fixed date or occurrence limit |
| Assignment Status | Status of the assignment, such as queued, processed, or canceled. | Text |
| Assignment Title | Title of the assignment. | Text; blank for legacy proxy enrollments |
| Assignment Training Due Date - Fixed Date | Fixed due date of the assigned training. | Date only; use only for fixed due dates |
| Assignment Training Due Date - Relative Custom Field | Number set against a user custom date field for a relative due date. | Numeric |
| Assignment Training Due Date - Relative Integer | Number set for a relative due date. | Numeric; shows -1 when no number is set |
| Assignment Training Due Date - Relative Unit | Unit chosen for a relative due date. | Text |
| Assignment Training Due Date - Type | Whether the due date is fixed or relative, and the relative trigger. | Text |
| Assignment Training Object ID | Identifier of the training selected in the assignment. | Numeric |

## Limited use: e-commerce

These fields apply only to portals that sell training or use training units.

### Training unit distributor and key code

| Field | Meaning | Notes |
|---|---|---|
| Assignment Creation Date | Date the training unit assignment was created. | Date and time; report user's time zone |
| Assignment Cycle Number | Cycle number under the assignment's recurrence rules. | Numeric; distributor and key code |
| Assignment Title | Title of the training unit assignment. | Text |
| Assignment Type | Kind of training unit assignment. | Text: Standard or Recurring |
| Availability | Availability criteria of the training unit assignment. | Text |
| Availability Include Subordinates | Whether the availability criteria include subordinate OUs. | Yes or No |
| Availability OU Type | OU type used in the availability criteria. | Text |
| Created By | Name of the user who created the training unit assignment. | Text |
| Distributors | Users who can distribute the training units. | Text |
| Key Code Training Units Assigned (Total) | Total key code training units assigned. | Numeric |
| Key Code Training Units Redeemed (Total) | Total key code training units used to pay for training. | Numeric |
| Key Code Unused Balance (Total) | Key code training units remaining. | Numeric |
| Price Paid Per Training Unit | Unit price paid for each training unit. | Numeric; from training unit preferences |
| Price Paid Per Training Unit Currency | Currency used to value each training unit. | From the transaction |
| Purchased By | Name of the user who bought the key code training units. | Text |

### Transactions

| Field | Meaning | Notes |
|---|---|---|
| Billing Entity | Billing entity for the training at the time of the transaction. | Text |
| Card Type | Type of payment card used. | Text |
| City Tax | City tax collected on the transaction. | Numeric |
| Client Training Price | Price charged to or for the user when the LO was added to the transcript. | Numeric |
| County Tax | County tax collected on the transaction. | Numeric |
| Coupon Code | Coupon code used, if any. | Text |
| Coupon Code Discount | Discount from the coupon, if any. | Numeric |
| Coupon ID | System identifier of the coupon. | Text; visible only in reporting |
| Coupon Title | Title of the coupon. | Text |
| Coupon Version | Version of the coupon. | Text; set by the system |
| Cornerstone Training Price | Price paid to Cornerstone for the LO added to the transcript. | Numeric; the LMS labels this field with the vendor abbreviation; usually less than or equal to the client price |
| Cornerstone Transaction Subtotal (Money) | Amount due before fees and discounts. | Numeric; same labeling as above |
| Cornerstone Transaction Total | Price paid to Cornerstone plus the delivery fee. | Numeric; same labeling as above |
| Currency Code | Currency used to price or buy the LO. | Text |
| District Tax | District tax collected on the transaction. | Numeric |
| Exemption Certificate | Tax exemption certificate on the transaction. | Text |
| ID | Identifier of the whole transaction. | Text; the payment processor's ID for card payments, otherwise a payment type abbreviation and number |
| Invoice Number | Invoice number of the transaction. | Text |
| Last Four Digits of Card Number | Last four digits of the payment card. | Text; blank for other payment types |
| License Batch Expiration Date | Expiration date of a batch of licenses bought from a training vendor. | Date; UTC |
| License Purchase Date | Date the license was bought. | Date; UTC |
| Licenses Available | Bought licenses still available. | Numeric |
| Licenses Purchased | Licenses bought from a training vendor. | Numeric |
| Licenses Used | Bought licenses already used. | Numeric |
| Order Status | Status of the order. | Text |
| Override Amount | User-specific tax amount or rate at the time of the transaction. | Numeric |
| Override Amount Currency/% | Whether the override is a currency amount or a percent. | Text |
| Payment Account ID | Identifier of the payment account used. | Text |
| Payment Account Name | Name of the payment account used. | Text; up to 100 characters |
| Product Code | Product code of the training at the time of the transaction. | Text |
| Quantity (Item) | Quantity of the item bought. | Numeric |
| Removal Comments | Comments entered when the training was removed from the transcript. | Text |
| Secondary Address 1 | First line of the secondary address. | Text |
| Secondary Address 2 | Second line of the secondary address. | Text |
| Secondary City | City of the secondary address. | Text |
| Secondary Company Name | Company name in the secondary address. | Text |
| Secondary Country | Country of the secondary address. | Text |
| Secondary First Name | First name in the secondary address. | Text |
| Secondary Last Name | Last name in the secondary address. | Text |
| Secondary Phone | Telephone in the secondary address. | Text; the full label ends with the word Number |
| Secondary State | State of the secondary address. | Text |
| Secondary Zip Code | Postal code of the secondary address. | Text |

## Limited use: training plans

These fields apply only to portals that use training plans for training forecasts.

| Field | Meaning | Notes |
|---|---|---|
| Active | Whether the training plan is active. | Yes or No; an inactive plan is hidden from training forecast administration |
| Added By | Contributor who added the forecast item. | Text: last name, first name, and user ID |
| Approval Status | Approval decision on the forecast item. | Text: Approved or Denied; editable only in the plan manager access period |
| Contributor Access End Date | Last date a contributor can make requests in the plan. | Date; UTC |
| Contributor Access Start Date | First date a contributor can make requests in the plan. | Date; UTC; on or after the plan period start |
| Contributor Co-Planner Access End Date | Last date a co-planner can make requests. | Date; UTC |
| Contributor Co-Planner Access Start Date | First date a co-planner can make requests. | Date; UTC |
| Contributor Co-Planner ID | User ID of the contributor co-planner. | Text |
| Contributor Co-Planner Name | Name of the contributor co-planner. | Text; up to 10 co-planners; co-planners cannot add co-planners |
| Contributor Cost Center | Cost center of the contributor. | Text |
| Contributor Cost Center ID | Cost center ID of the contributor. | Text |
| Contributor Default Access End Date | Default end of the contributor access period. | Date and time; optional |
| Contributor Default Access Start Date | Default start of the contributor access period. | Date and time; optional |
| Contributor Division | Division of the contributor. | Text |
| Contributor Division ID | Division ID of the contributor. | Text |
| Contributor ID | User ID of the contributor. | Text |
| Contributor Location | Location of the contributor. | Text |
| Contributor Location ID | Location ID of the contributor. | Text |
| Contributor Name | Name of the contributor who adds training requests. | Text; an OU or group can name several contributors |
| Contributor Position | Position of the contributor. | Text |
| Contributor Position ID | Position ID of the contributor. | Text |
| Contributor Status | Contributor's progress on the plan. | Text: Not Started, In Progress, or Completed |
| Creator | Name of the plan creator. | Text: last name, first name |
| Date Added | Date the forecast item was added. | Date and time; report user's time zone |
| Denial Comments | Reason the user or OU was denied the item. | Text; up to 250 characters; editable only when denied |
| Description | Description of the training plan. | Text; up to 3,000 characters |
| End Date | End of the plan period in the template. | Date and time; report user's time zone |
| Estimated Cost | Cost of the forecast item. | Numeric |
| Estimated Hours | Hours of the forecast item. | Numeric |
| Estimated Users | Number of users forecast for the item. | Numeric; 1 or 0 for a single user, a count for an OU |
| Expiration Date | Expiration of the plan template. | Date and time: none, a fixed date, or 1 to 999 days, weeks, or months after the plan period |
| Forecast End Date | End of the period the plan forecasts training for. | Date and time |
| Forecast Start Date | Start of the period the plan forecasts training for. | Date and time; report user's time zone |
| Forecasted Item Name | Training title added to the plan. | Text |
| Forecasted Item Type | Kind of forecast item. | Text: training, subject, or external training |
| Forecasted Subject Name | Subject chosen when the item type is subject. | Text |
| Forecasted Subject's Parent | Parent of the chosen subject in the subject hierarchy. | Text |
| Language | Language of the plan. | Text; defaults to the administrator's language |
| Manager Default Access End Date | Default end of the plan manager access period. | Date and time; optional |
| Manager Default Access Start Date | Default start of the plan manager access period. | Date and time; on or before the plan period end |
| Managers | Plan managers. | Text: first name, last name, and user ID for each |
| Name | Name of the plan. | Text; up to 100 characters |
| Owner | Owner of the plan. | Text; at least one owner; owners administer but cannot delete the plan |
| Start Date | Creation date of the plan template. | Date and time; report user's time zone |
| Status | Status of the plan. | Text: Not Started, In Progress, Complete, or Expired |
| Title | Title of the plan. | Text |
| Training Plan Instructions | Instructions shown at the top of the plan for contributors. | Text; required; up to 3,000 characters |
| User's Language Ignored | Whether the plan uses its own language for all contributors. | Yes or No |

## Limited use: federal training request form

These fields apply only to United States federal government portals that use the standard federal training request and authorization form.

### Request details

| Field | Meaning | Notes |
|---|---|---|
| 8-Digit Station Symbol | Station symbol of the nominating agency office. | Text |
| Applicant's Name | Full name of the trainee. | Text |
| Billing Instructions | Billing name, address, and payment details of the nominating office. | Text |
| Continued Service Agreement Expiration Date | Expiration of the continued service agreement. | Date; UTC |
| Continued Service Agreement Required Indicator | Whether the employee agreed to a service period in return for the training. | Yes or No |
| Course Number Code | Course number code of the training. | Text |
| Course Title | Course title from the training vendor. | Text |
| Direct Books and Materials Costs | Cost of books and materials. | Numeric |
| Direct Books and Materials Costs Fund | Fund for books and materials. | Text |
| Direct Total Cost | Total direct cost. | Numeric |
| Direct Total Cost Fund | Fund for the total direct cost. | Text |
| Direct Training Tuition and Fees Cost | Cost of tuition and fees. | Numeric |
| Direct Training Tuition and Fees Cost Fund | Fund for tuition and fees. | Text |
| Document/Purchase Order/Requisition Number | Document, purchase order, or requisition number for vendor payment. | Text |
| Does Applicant Need Special Accommodations? | Whether the trainee needs an accommodation. | Yes or No |
| Education Level | Education level of the trainee. | Text; used when the vendor requires it |
| E-mail Address - Work | Email address of the requesting office contact. | Text |
| Grade | Grade of the trainee. | Text |
| Indirect Total Cost | Total indirect cost, such as travel and per diem. | Numeric |
| Indirect Total Cost Fund | Fund for the total indirect cost. | Text |
| Indirect Training Per Diem Cost | Per diem cost of the training. | Numeric |
| Indirect Training Per Diem Cost Fund | Fund for per diem. | Text |
| Indirect Training Travel Cost | Travel cost of the training. | Numeric |
| Indirect Training Travel Cost Fund | Fund for travel. | Text |
| Mailing Address 1 | First address line of the training source. | Text |
| Mailing Address 2 | Second address line of the training source. | Text |
| Mailing City | City of the training source. | Text |
| Mailing State | State of the training source. | Text |
| Mailing Zip Code | Postal code of the training source. | Text |
| Pay Plan | Pay plan of the trainee. | Text |
| Position Level | Position status of the trainee. | Text |
| Position Title | Position title of the trainee. | Text |
| Series | Occupational series of the trainee. | Text |
| SF Step | Step of the trainee. | Text; blank for pay systems without steps |
| Special Accommodation Description | Description of the accommodation needed. | Text; used when an accommodation is needed |
| Telephone Number - Office | Telephone of the requesting office contact. | Text |
| Telephone Number - Personal | Telephone of the trainee. | Text; used when the vendor requires it |
| Total Training Non-Government Contribution Cost | Cost paid by the employee or a non-government source. | Text |
| Training Accreditation Indicator | Whether an accredited academic institution provides the training. | Yes or No |
| Training Credit | Academic or continuing education credit earned. | Numeric |
| Training Credit Type Code | Kind of credit. | Numeric: 01 semester hours, 02 quarter hours, 03 continuing education unit |
| Training Delivery Type Code | Delivery method of the training. | Numeric: 01 classroom, 02 on the job, 03 technology based, 04 conference or workshop, 05 blended, 06 correspondence |
| Training Designation Type Code | Academic designation of the training. | Numeric: 01 undergraduate, 02 graduate, 03 continuing education unit, 04 postgraduate, 05 not applicable |
| Training Duty Hours | Course hours on duty time. | Numeric |
| Training End Date | End date of the training. | Date and time; UTC |
| Training Non Duty Hours | Course hours outside duty time. | Numeric |
| Training Objectives | Reason the employee attends the training. | Text |
| Training Purpose Type | Purpose of the training. | Numeric: 01 program or mission, 02 new work assignment, 03 present performance, 04 future staffing needs, 05 unavailable skills, 06 retention |
| Training Source Type Code | Kind of training source. | Numeric: 01 government internal, 02 government external, 03 non-government, 04 state or local government, 05 foreign governments and organizations |

### Organization and training location contact

| Field | Meaning | Notes |
|---|---|---|
| Organization Mailing Address | First address line of the requesting office. | Text |
| Organization Mailing Address 2 | Second address line of the requesting office. | Text |
| Organization Mailing City | City of the requesting office. | Text |
| Organization Mailing State | State of the requesting office. | Text |
| Organization Mailing Zip Code | Postal code of the requesting office. | Text |
| Training Location Mailing Address 1 | First address line of the training site. | Text |
| Training Location Mailing Address 2 | Second address line of the training site. | Text |
| Training Location Mailing City | City of the training site. | Text |
| Training Location Mailing State | State of the training site. | Text |
| Training Location Mailing Zip Code | Postal code of the training site. | Text |

## Performance

Person fields for the goal assignee (Address Line 1, Allow Reconciliation, City, and Classification) are defined in the Platform section. Aligned Progress Enabled and Categories are defined in the Careers section.

### Goals and peers

| Field | Meaning | Notes |
|---|---|---|
| Annualized Record Amount | Compensation record amount converted to an annual figure for comparison. | Numeric; annual equivalency multiplied by the record amount; not in the field list updated 2026-11-16, confirm in the current release |
| Assignment - OU type | OU type the assignee matched when the goal was assigned. | Text |
| Assignment - User's OU | OU the assignee matched when the goal was assigned. | Text |
| Assignment - OU Criteria | OU criteria used to assign the goal. | Text |
| Assignment - User criteria | User criteria the assignee matched when the goal was assigned. | Text |

### Observation checklists

| Field | Meaning | Notes |
|---|---|---|
| Added Date | Date the co-planner was added. | Date |
| Co-Planner Added By | Name of the user who added the co-planner. | Text; not in the field list updated 2026-11-16, confirm in the current release |
| Checklist Assigned Date | Date the checklist was assigned to the user. | Date and time; report user's time zone |
| Checklist Completion Date | Date all skills were validated and the checklist completed. | Date and time; report user's time zone |
| Checklist Due Date | Date the checklist is due. | Date |
| Checklist Name | Name of the checklist. | Text; the competency model name or a defined name |
| Checklist Status | Status of the checklist. | Text: Not Started, In Progress, Completed, or Past Due |
| Checklist Type | Kind of checklist. | Text: standard, ad hoc, recurring, or learning object |
| Checklist Validation Date | Date the checklist was last validated. | Date and time; report user's time zone |
| Compensation Type | Type of compensation. | Salary or rate |
| Competency Item | Skill or quality in the competency model being observed. | Text |
| Competency Item Rating | Rating the validator gave for the item. | Numeric; only when the checklist uses a rating scale |
| Competency Target Rating | Target rating set for the competency. | Numeric; may be required as the minimum rating |

### Competencies and performance review sections

| Field | Meaning | Notes |
|---|---|---|
| Competency Description | Description of the competency. | Text; plain text without formatting |
| Competency Item Assessor ID | Value that keeps rows from different assessors distinct. | Text; not linked to any system value; not in the field list updated 2026-11-16, confirm in the current release |
| Competency Item Assessor Relationship | Relationship of the assessor, such as peer or manager. | Text |
| Competency Item ID | Reference ID of the competency item. | Text |
| Competency Item Individual Assessor Rating | Rating one assessor gave for the item. | Text |
| Competency Item Name | Name of the competency item. | Text |
| Competency Max Rating | Highest possible rating for the competency. | Text; checklists and competency tasks |
| Competency Model Category | Category of the competency model. | Text |
| Competency Model Name | Name of the competency model used in the checklist or task. | Text |
| Competency Model Version | Most recent version of the competency model. | Numeric; versioning depends on whether the model is locked |
| Competency Name | Name of the competency. | Text; checklists, competency tasks, and review sections |
| Competency Rating | Average rating for the competency. | Numeric; weighted by relationship in competency tasks |
| Competency Rating Comment | Comment on the competency rating in a review section. | Text |
| Competency Rating Commented By (ID) | User ID of the commenter. | Text |
| Competency Rating Commented By (Name) | Full name of the commenter. | Text |
| Competency Rating Review Weight | Weight of the competency in the review. | Numeric; blank for competency assessment sections |
| Competency Rating Score | Score of the competency rating. | Text; N/A when no score exists |
| Competency Rating Title | Title of the competency rating. | Text; blank for competency assessment sections |
| Competency System ID | System ID of the competency in the competency bank. | Text; set by the system |
| Competency Task Instance | Which occurrence of a repeated competency task the row shows. | Numeric |
| Competency Version | Version number of the competency in the review section. | Numeric |

### Performance review task and step

| Field | Meaning | Notes |
|---|---|---|
| Completion Date | Date the performance review task was completed. | Date and time; report user's time zone |
| Co-Planner (ID) | User ID of a co-planner on the review. | Text; combine with step fields, because co-planners belong to one review role |
| Co-Planner (Name) | Name of a co-planner on the review. | Text |

## Position Management

### Positions

| Field | Meaning | Notes |
|---|---|---|
| Assigned Employee | Name of the employee assigned to the position. | Text |
| Assigned Employee Effective Date | Start date of the position-employee assignment. | Date |
| Assigned Employee End Date | End date of the position-employee assignment. | Date |
| Assigned Employee ID | ID of the assigned employee. | Text |
| Employee Assignment Notes | Notes on the position-employee assignment. | Text |
| Employee Assignment Type | Whether the employee assignment is history, current, or planned. | Text |
| FTE Utilized By Employee In This Position | Full-time equivalent (FTE) the employee uses in the position. | Numeric |
| Is Current Employee Assignment | Whether the employee assignment is current. | Yes or No |
| Primary Incumbent | Whether the employee is the primary incumbent. | Yes or No |
| Primary Position | Whether the position is the employee's primary position. | Yes or No |
| Assigned Job | Title of the job linked to the position. | Text |
| Assigned Job Effective Date | Start date of the position-job assignment. | Date |
| Assigned Job ID | ID of the linked job. | Text |
| Is Current Job Assignment | Whether the job assignment is current. | Yes or No |
| Job Assignment Notes | Notes on the position-job assignment. | Text |
| Job Assignment Type | Whether the job assignment is history, current, or planned. | Text |
| Parent Position | Title of the parent position. | Text |
| Parent Position ID | ID of the parent position. | Text |
| Parent Relation | Kind of reporting line to the parent. | Text: direct or functional |
| Parent Assignment Notes | Notes on the parent assignment. | Text |
| Parent Assignment Type | Whether the parent assignment is history, current, or planned. | Text |
| Parent Effective Date | Start date of the parent assignment. | Date |
| Parent End Date | End date of the parent assignment. | Date |
| Is Current Parent Assignment | Whether the parent assignment is current. | Yes or No |
| Multiple Incumbents Allowed | Whether more than one employee can hold the position. | Yes or No |
| Position Description | Description of the position. | Text |
| Position ID | Unique ID of the position. | Text |
| Position Title | Title of the position. | Text |
| Utilization Control | Whether the position blocks use above its FTE. | Yes or No |
| FTE Utilized By All Employees | FTE used by all employees in the position. | Numeric |
| Number Of Assigned Employees | Employees assigned to the position. | Numeric |
| Remaining FTE In This Position | FTE still open in the position. | Numeric |

### Jobs

| Field | Meaning | Notes |
|---|---|---|
| Assigned Position | Title of a position linked to the job. | Text |
| Assigned Position Effective Date | Start date of the position-job assignment. | Date |
| Assigned Position ID | ID of the linked position. | Text |
| Assigned Unit | Unit linked to the job, such as a function. | Text |
| Assigned Unit Effective Date | Start date of the job-unit assignment. | Date |
| Assigned Unit End Date | End date of the job-unit assignment. | Date |
| Assigned Unit ID | ID of the linked unit. | Text |
| Is Current Unit Assignment | Whether the unit assignment is current. | Yes or No |
| Is Current Job Status | Whether the job status row is current. | Yes or No |
| Job Description | Description of the job. | Text |
| Job ID | Unique ID of the job. | Text |
| Job Status | Whether the job is active or inactive. | Text |
| Job Status Effective Date | Start date of the job status. | Date |
| Job Status Notes | Notes on the job status. | Text |
| Job Status Type | Whether the status is history, current, or planned. | Text |
| Job Title | Title of the job. | Text |
| Number Of Employees | Employees in all positions linked to the job. | Numeric |
| Number Of Positions | Positions linked to the job. | Numeric |
| Number Of Vacant Positions | Vacant positions linked to the job. | Numeric |

### User position assignment

| Field | Meaning | Notes |
|---|---|---|
| Assigned Unit | OU linked to the position, such as cost center, division, grade, location, or function. | Text |
| Assigned Unit ID | ID of the linked OU. | Text |
| Effective Date | Start date of the position-employee assignment. | Date |
| End Date | End date of the position-employee assignment. | Date |
| Is Current Assignment | Whether the position-employee assignment is current. | Yes or No |
| Job | Title of the job. | Text |
| Job Description | Description of the job. | Text |
| Job ID | Unique ID of the job. | Text |

## Platform

These fields come from the user record and the User Report. The same fields appear for other people in other report types, such as the check-in participant, goal assignee, applicant, incumbent, and successor.

### Contact information

| Field | Meaning | Notes |
|---|---|---|
| Address Line 1 | First line of the user's address. | Text |
| City | City of the user. | Text |
| Mailstop | Mailstop of the user. | Text |
| Personal Email Address | Personal email address of the user. | Text; also available for the manager, indirect manager, and approver |
| Postal Code | ZIP or postal code of the user. | Text |
| State/Province | State or province of the user. | Text |

### Organizational units

| Field | Meaning | Notes |
|---|---|---|
| Cost Center | Name of the user's cost center OU. | Text; shows the renamed value if the OU was renamed |
| Cost Center ID | ID of the cost center OU. | Text; from the OU hierarchy setup |
| Cost Center Owner | Owner of the cost center OU. | Text; not in the field list updated 2026-11-16, confirm in the current release |
| Cost Center Parent | Parent of the cost center OU. | Text |
| Division | Name of the user's division OU. | Text |
| Division ID | ID of the division OU. | Text |
| Division Owner | Owner of the division OU. | Text |
| Division Parent | Parent of the division OU. | Text |
| Grade | Name of the user's grade OU. | Text |
| Grade Owner | Owner of the grade OU. | Text; not in the field list updated 2026-11-16, confirm in the current release |
| Grade Parent | Parent of the grade OU. | Text |
| Location | Name of the user's location OU. | Text |
| Location ID | ID of the location OU. | Text |
| Location Owner | Owner of the location OU. | Text; not in the field list updated 2026-11-16, confirm in the current release |
| Location Parent | Parent of the location OU. | Text |
| Position | Name of the user's position OU. | Text |
| Position ID | ID of the position OU. | Text |
| Position Owner | Owner of the position OU. | Text; not in the field list updated 2026-11-16, confirm in the current release |
| Position Parent | Parent of the position OU. | Text |

### Groups

| Field | Meaning | Notes |
|---|---|---|
| Group | Name of a group the user belongs to. | Text; one row per group |
| Group Active | Whether the group is active. | Yes or No; one row per group |
| Group Description | Description of the group. | Text; cannot be used as a filter because the value can be large |
| Group ID | ID of the group. | Text |
| Group Owner | Owner of the group. | Text |
| Group Owner Ref | User ID of the group owner. | Text |
| Group Parent | Name of the parent group. | Text |
| Group Parent Ref | ID of the parent group. | Text |
| Freeze Group Processing | Whether group membership processing is frozen. | Yes or No; one row per group |

### Details, status, and security

| Field | Meaning | Notes |
|---|---|---|
| Allow Reconciliation | Whether the user record is deactivated when the user is missing from the latest data feed. | Yes deactivates; No keeps the record active |
| Classification | Category of the user, such as exempt or nonexempt from overtime rules. | Text or Yes or No, depending on the report type; values are set by the organization |
| Display Language | Language the portal displays in for the user. | Text; falls back to the OU default language |
| Eligible for Rehire | Whether the person may be employed again. | Text |
| Employment Status | Employment status of the user. | Text; statuses are set in user preferences |
| Leave Type | Kind of leave the user is on. | Text; leave types are set by the organization |
| Local System ID | Identifier from the organization's HR or payroll system. | Text; also available for the manager, indirect manager, and approver |
| Months of Service | Months of service supplied by data feed. | Numeric; data feed only |
| Override Amount | User-specific tax amount or rate. | Text; user billing |
| Override Amount Currency/% | Whether the override is a currency amount or a percent. | User billing |
| Password Reset By | Name of the user who reset the password. | Text |
| Password Reset Time | Date and time the password was reset. | Date; report user's time zone |
| Photo Exists | Whether a photo is on the user record. | Yes or No |
| Rehired employee | Whether the employee was rehired after earlier employment. | Yes or No |
| Required Approvals | Number of approvals the user needs before registering for training. | Numeric |
| Termination Date | Date the user type was set to Terminated. | Date; UTC |
| Termination Reason | Reason the user left the organization. | Text |

## Recruiting and Onboarding

Person fields for the applicant (Address Line 1, Allow Reconciliation, City, Cost Center, Cost Center ID, Cost Center Owner, Cost Center Parent, Display Language, Division, Division ID, and Division Owner) are defined in the Platform section.

### Requisition

| Field | Meaning | Notes |
|---|---|---|
| All Requisition Owners - Name | Names of all owners of the requisition. | Text; all owners in one row |
| Attached Document Title | Title of a document attached to the requisition. | Text; excludes applicant attachments |
| Can Apply | Whether applicants can apply to the requisition. | Yes or No |

### Applicant details

| Field | Meaning | Notes |
|---|---|---|
| Applicant Archived | Whether the applicant was archived and anonymized. | Yes or No |
| Applicant Archived Date | Date the applicant was archived. | Date |
| Applicant Comment | Comments written about the applicant. | Text |
| Applicant Current Status | Applicant's current status in the workflow. | Text |
| Applicant Current Status Start Date | Date the applicant entered the current status. | Date; report user's time zone |
| Applicant Date Closed | Date the applicant's status changed to Closed. | Date; UTC |
| Applicant Date Hired | Date the applicant was hired. | Date; UTC |
| Applicant Disposition | Disposition the recruiter chose when closing the applicant. | Text |
| Applicant Rating | Recruiter rating of the applicant. | Text |
| Applicant Submission Date | Date the applicant applied or was added to the requisition. | Date and time; UTC |
| Applicant Submission Source | Source the application came through. | Text |
| Applicant Type | Whether the applicant is internal or external. | Text |
| Applicant Type at Submission | Applicant type when the applicant applied. | Text |
| Applicant (User) Flags | Applicant flags assigned to the applicant. | Text; comma-separated |
| Applicant (User) Opt Out flag | Whether the applicant opted out of other positions. | Yes or No; may be blank for loaded applicants |
| Application ID | Identifier of the application. | Text |
| Application Progress | Percent of the application completed. | Numeric; 100 when submitted by the applicant |
| Apply with Mobile | Whether the applicant applied from a mobile device. | Text: Yes or No |

### Applicant cost tracking

| Field | Meaning | Notes |
|---|---|---|
| Classification | Whether the cost field is internal or external. | Text |
| Cost Amount | Total amount of the cost. | Numeric |
| Cost Creator | Administrator who created the cost field. | Text; visible only in reporting |
| Cost Title | Name of the cost field. | Text |
| Cost Type | Whether the cost field is default or custom. | Text |
| Date Incurred | Date the cost occurred. | Date and time; report user's time zone |

### Status history and interviews

| Field | Meaning | Notes |
|---|---|---|
| Applicant Historical Status | Earlier statuses of the applicant. | Text; summarize by full name to group each applicant |
| Days In Status | Days the applicant spent in a historical status. | Numeric |
| Applicant Reached Scheduled Interview Status Date | Date the applicant reached an interview status. | Date; report user's time zone |

### Applications and pre-screening

| Field | Meaning | Notes |
|---|---|---|
| Application Flags | Application flag assigned to the candidate. | Text |
| Applicant Response | Applicant's answer to a pre-screening question. | Text |
| Applicant Response - Date | Date the applicant entered for a date question. | Date; UTC |
| Applicant Response Score | Score for one pre-screening question. | Numeric |
| Correct? | Whether the applicant answered the question correctly. | Yes or No; blank when no correct answer is set |

### Assessments, vendors, background checks, and integrations

| Field | Meaning | Notes |
|---|---|---|
| Assessment ID | Identifier of the selection assessment. | Numeric; set by the provider |
| Assessment Name | Name of the selection assessment. | Text |
| Assessment Submission Date | Date the applicant submitted the assessment. | Date; report user's time zone |
| Assigned Date | Date an external vendor assessment or background check was assigned. | Date |
| Completed Date | Date the vendor completed the assessment or background check. | Date |
| Details | Result details from the background check vendor or integration. | Text |
| Band Value | Result of the integration order. | Text |
| Completion Status | Status of the integration activity, such as In Progress. | Text |
| Custom Integration | Name of the integration. | Text |

## Succession

Person fields for the incumbent and the successor (Address Line 1, Allow Reconciliation, City, Classification, the cost center and division fields, Display Language, Eligible for Rehire, Employment Status, and Freeze Group Processing) are defined in the Platform section. Custom succession metric fields are not listed, because their names follow the metrics each organization defines.

### Task review fields

| Field | Meaning | Notes |
|---|---|---|
| Date Modified | Date and time a succession rating was changed in a task review. | Date and time; report user's time zone |
| Date Modified - Incumbent | Date and time an incumbent rating was changed. | Date and time; report user's time zone |
| Date Modified - Successor | Date and time a successor rating was changed. | Date and time; report user's time zone |
| Field Changed | Succession ratings a task reviewer changed. | Text |
| Field Changed - Incumbent | Incumbent ratings a task reviewer changed. | Text |
| Field Changed - Successor | Successor ratings a task reviewer changed. | Text |

## Adapt for the organization

| Placeholder | What to put there |
|---|---|
| <custom field list> | The location of the organization's list of custom user fields, custom OUs, custom relationships, and custom succession metrics that appear in its reports. |

The LMS administrator also confirms which limited-use areas (e-commerce, training plans, and the federal training request form) are enabled in the portal, and removes the sections that do not apply.

## Currency check

- Named Reporting 2.0 and its menu path, and added what the help says about legacy Custom Reports, migrated multi-module reports, and the empty-filter difference.
- Added the Multi-Module Report and Check-Ins Exception Report types and corrected how exception reports are built, which is by turning on Exception Filters rather than automatically.
- Checked every field name against the Reporting 2.0 field descriptions list updated 2026-11-16; 11 fields no longer appear in it and are flagged in their Notes for confirmation.
- Could not verify the Goals Exception Report or the report types that do not appear in the help's report-level permission list, such as the certification history, ILT interest tracking, and requisition template reports.

## Sources

Cornerstone OnDemand help, checked on 2026-12-10, all pages last published 2026-12-07:

- Reporting 2.0 Homepage, https://help.csod.com/help/csod_0/Content/Reporting/Reporting_2-0/Reporting_Homepage.htm
- Reporting 2.0 Overview, https://help.csod.com/help/csod_0/Content/Reporting/Reporting_2-0/Reporting_2-0_Overview.htm
- Reporting 2.0 - Report Types, https://help.csod.com/help/csod_0/Content/Reporting/Reporting_2-0/Data_Maps.htm
- Reporting 2.0 - Create Report, https://help.csod.com/help/csod_0/Content/Reporting/Reporting_2-0/Create_Report.htm
- Reporting 2.0 Permissions, https://help.csod.com/help/csod_0/Content/Reporting/Reporting_2-0/Permissions_Reporting_2-0.htm
- Reporting 2.0 - Dual Reports, https://help.csod.com/help/csod_0/Content/Reporting/Reporting_2-0/Dual_Report_Types.htm
- Exception Reporting, https://help.csod.com/help/csod_0/Content/Reporting/Reporting_2-0/Exception_Reporting.htm
- Reporting 2.0 Field Descriptions, https://help.csod.com/help/csod_0/Content/Reporting/Reporting_2-0/Reporting_2.0_Field_Descriptions.htm, with its linked list of report types and field descriptions, updated 2026-11-16
- Analytics Overview, https://help.csod.com/help/csod_0/Content/User/Reporting_Overview.htm

## Related boilerplates

none
