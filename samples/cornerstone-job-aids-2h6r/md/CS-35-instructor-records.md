---
type: task
id: CS-35
title: Instructor records
kind: Job aid (Cornerstone)
system: Cornerstone OnDemand
version: 0.1 boilerplate
review-by: 2027-06-10
source: Former job aids, checked against Cornerstone public help 2026-12-10
---

# Instructor records

This job aid explains how a training lead registers a new instructor in Cornerstone and in the other systems that support delivery, and how the instructor is removed again.

Boilerplate: adapt the placeholders in angle brackets for the organization. Cornerstone screens and menu paths change between releases; confirm each path in the current release before relying on it.

## Purpose

An instructor must exist in Cornerstone before a session can name them. Many organizations also record instructors in other systems: one that holds instructor qualifications, one that plans resources and schedules, and one that tracks requests. This job aid keeps those records aligned from onboarding to exit. Each system is a placeholder; an organization that does not use one skips its step.

## Who uses this

- Training lead: requests the trainer data, starts every registration, and owns the instructor record across systems.
- LMS administrator: creates, updates, and deactivates the instructor in Cornerstone.
- <resource planning administrator>: creates and deactivates the instructor in the <resource planning tool>.
- <ticketing administrator>: grants and removes access to the <ticketing tool>.
- Training supplier and supplier contact: provide trainer data for external trainers.
- Delivery manager: schedules the instructor once registered.

## Before you start

- The training lead has the <trainer data form>. For an external trainer, the supplier completes the personal data section of the form.
- The LMS administrator holds Instructors - Create and Instructors - Update, both in the Learning - Administration category. Both work together with Vendors - View and Instructors - View.
- The instructor-led training (ILT) vendor that will deliver the trainer's sessions exists. A session can name only instructors who were added to that session's vendor.
- The training lead decides which scenario applies. The scenario sets the steps required.

| Scenario | Steps required |
|---|---|
| Technical trainer who delivers courses that contain the organization's intellectual property | Steps 1 to 5 |
| Technical trainer who delivers courses without the organization's intellectual property | Steps 1, 4, and 5 |
| Trainer for professional or non-technical skills | Steps 1 and 4 |

## Steps

### Register a new instructor

1. **Request the trainer data.** The training lead asks the supplier, or the internal trainer, to complete the <trainer data form>.
2. **Register in the qualification system.** The training lead registers the trainer in the <instructor qualification system>, following that system's guide.
3. **Prepare the trainer's access.** The training lead completes these actions:
    - confirms the trainer has a Cornerstone user record where the scenario needs one (see CS-23), and, where the organization keeps a Used as Instructor field on the user record, asks the LMS administrator to set it to Yes (the help does not describe this field; confirm in the current release)
    - sends the trainer and the supplier contact the instructions for Cornerstone and for email access
    - sends the supplier contact the templates for the virtual classroom setup, and
    - asks the <ticketing administrator> to register the trainer's work email address in the <ticketing tool>, then sends the trainer and the supplier contact the instructions for it.
4. **Request the instructor in Cornerstone.** The training lead sends the completed <trainer data form> to the LMS administrator, with a backup recipient, through <LMS request channel>. The LMS administrator goes to ILT > Vendors & Instructors, clicks the Instructors link beside the vendor, and clicks Add New Instructor. For a trainer who delivers courses with the organization's intellectual property, the LMS administrator clicks the pop-up icon beside Last Name and selects the existing user, so the trainer can act as an instructor at once and Cornerstone assigns the Instructor security role. For the other scenarios, the LMS administrator types the details without a link to a user record. The form holds First Name, Last Name, Home Location, Phone, Fax, E-mail, Language(s) Spoken, Education, Biography, and Certifications, and the help marks E-mail as required. The LMS administrator selects Active and clicks Submit. Approval Required appears only for a linked user; it is left clear unless the instructor must approve before the session is published.
5. **Request the instructor in the planning tool.** The training lead enters the trainer data in the <resource planning registration form> and sends it to the <resource planning administrator>.
6. **Inform the delivery managers.** The training lead tells the delivery managers about the new instructor and the instructor's certifications.

### Keep the record current

7. **Update certifications.** For instructors who deliver courses with the organization's intellectual property, the training lead updates the achieved certifications in the <resource planning tool>, according to the <trainer certification process>.

### Remove an instructor

8. **Set the exit date.** The training lead enters the expected exit date in the <instructor qualification system>. The training lead also blocks the instructor in the <resource planning tool> from that date, with the status not available, for <block period> (default: 2 years; set the organization's own rule).
9. **Clear the instructor flag.** After the last delivery, where the organization keeps a Used as Instructor field, the training lead asks the LMS administrator to set it to No on the user record.
10. **Remove ticketing access.** After the exit date, the training lead asks the <ticketing administrator> to remove the trainer's registration.
11. **Deactivate the Cornerstone instructor.** After the exit date, the training lead asks the LMS administrator to clear Active on the instructor's Edit page, from the Instructors page of each vendor. Deactivation applies to one vendor only, so the instructor stays active for any other vendor until cleared there too.
12. **Deactivate the planning record.** After the exit date, the training lead asks the <resource planning administrator> to set the instructor to inactive and to add a suffix to the name that marks the profile as old and not for use.

## Checks

- The instructor appears on the vendor's Instructors page with View active instructors only selected, and can be added to a session for that vendor.
- Where linked to a user record, the trainer can sign in and sees the instructor view of their sessions.
- The instructor record exists in each other system that the scenario requires.
- After exit, the instructor is inactive for every vendor and in every system, and no future session names the instructor.

## Adapt for the organization

| Placeholder | What to put there |
|---|---|
| <resource planning tool> | The tool used to plan instructors, rooms, and schedules. |
| <resource planning administrator> | The role or team that maintains instructor records in the resource planning tool. |
| <resource planning registration form> | The form used to request a new instructor in the resource planning tool. |
| <ticketing tool> | The tool used to track delivery requests and issues. |
| <ticketing administrator> | The role that grants access to the ticketing tool. |
| <trainer data form> | The form that collects a new trainer's personal and qualification data. |
| <instructor qualification system> | The system that records instructor qualifications and status, if separate from Cornerstone. |
| <LMS request channel> | The mailbox or request queue the LMS administrator works from. |
| <trainer certification process> | The process that certifies trainers to deliver specific courses. |
| <block period> | How long an exited instructor stays blocked in the planning tool. |

## Currency check

- Corrected the menu path to ILT > Vendors & Instructors, then the Instructors link beside the vendor, then Add New Instructor.
- Added the permissions, the vendor rule for sessions, the instructor fields, and the Active and Approval Required options from the help.
- Added that deactivation applies per vendor, so an instructor linked to several vendors is cleared on each.
- Could not verify a Used as Instructor field on the user record; the help does not describe it, and Cornerstone assigns the Instructor security role automatically, so the steps now treat the field as an organization option.

## Sources

Cornerstone OnDemand help, checked on 2026-12-10, all pages last published 2026-12-07:

- Instructors - Add/Edit, https://help.csod.com/help/csod_0/Content/ILT/Vendors_and_Instructors/Instructors_-_Add.htm
- Instructors - Manage, https://help.csod.com/help/csod_0/Content/ILT/Vendors_and_Instructors/Instructors_-_Manage.htm
- Security Roles Administration, https://help.csod.com/help/csod_0/Content/System_Configuration/Security_Roles/Security_Roles_Overview.htm

## Related boilerplates

CS-23 User records; CS-06 Create, edit, and cancel sessions; CS-05 Create and maintain instructor-led events.
