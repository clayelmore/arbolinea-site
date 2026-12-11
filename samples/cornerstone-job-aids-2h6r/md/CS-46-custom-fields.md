---
type: task
id: CS-46
title: Custom fields for learning objects and users
kind: Job aid (Cornerstone)
system: Cornerstone OnDemand
version: 0.1 boilerplate
review-by: 2027-06-10
source: Cornerstone public help, checked 2026-12-10
---

# Custom fields for learning objects and users

This job aid guides the LMS administrator through creating training custom fields for learning objects and user record custom fields in Cornerstone, and through knowing where those fields appear and how they reach reports.

Boilerplate: adapt the placeholders in angle brackets for the organization. Cornerstone screens and menu paths change between releases; confirm each path in the current release before relying on it. This file was written from Cornerstone's public help documentation, listed under Sources, not from any organization's own guide.

## Purpose

A custom field holds information that Cornerstone does not capture in its standard fields, such as a credit value on a course or a flag on a user record. Custom fields serve three purposes: they show information to learners, managers, and administrators; they give reports a value to filter and group on; and each field carries an email tag that can place its value in system emails. Cornerstone sets no limit on the number of custom fields, but it recommends no more than 1,000 user record custom fields, because more can slow the system and reporting. This job aid covers training custom fields, which attach to learning object (LO) types such as online classes, events, and sessions, and user record custom fields, which attach to the user record. Other custom field areas, such as compensation, performance reviews, and succession, are out of scope.

## Who uses this

| Role | Responsibility |
|---|---|
| LMS administrator (learning management system administrator) | Creates, edits, activates, and retires training and user record custom fields, and sets their availability. |
| Catalog owner | Requests a training custom field and fills in its value on each learning object. |
| Reporting analyst | Adds custom fields to reports and confirms that values appear. |
| Learner support desk | Answers learner questions about values shown on the transcript and user record. |

## Before you start

- For training custom fields, the LMS administrator holds the permission Training Custom Fields, in the Learning - Administration category. It grants the ability to create and edit custom fields for one or more learning object types.
- For user record custom fields, the LMS administrator holds the permission Self-Registration and User Record Custom Fields - Manage, in the Core Administration category. It may be constrained by organizational unit (OU) and by User's OU.
- To edit custom field values on a user record, an administrator holds Users - Edit Custom Field Information, in the Core Administration category. The administrator can edit a field only for users inside the permission constraints and only when the administrator is inside the field's availability.
- Learners who should see every training custom field on the transcript, including blank ones, hold Display all Training Custom Fields, in the Learning category. Without it, a field shows only when it has a value.
- The permission to create custom fields should be constrained only to divisions the administrator belongs to. An administrator constrained to a division they are not part of cannot see the custom fields they create, because the view of custom fields follows the same constraints.
- The organization has agreed which custom fields exist, who owns each one, and the email tag naming rule. Record it in <custom field register>.
- The field type is decided before creation. Cornerstone does not allow the type to change when a field is edited.

## Steps

### Open Custom Field Administration

1. **Open the custom field areas.** The LMS administrator goes to Admin > Tools > Core Functions > Custom Field Administration. A panel on the left lists the custom field areas, including Training and User Record. The User Record link opens the page titled User Record and Self Registration Custom Fields.
2. **Search for an existing field.** Before adding a field, the administrator searches by name and field type, and selects Include Inactive to see retired fields. The User Record area also filters by field category. This avoids creating a duplicate of a field that already exists.

### Create a training custom field

3. **Open the Training area and add a field.** The administrator selects Training in the left panel and clicks the Add Field icon. The Define field page opens.
4. **Enter the name.** The administrator enters the name that end users will see. In a portal with more than one language, the administrator clicks the Translate icon and enters the name in each language.
5. **Enter the email tag.** The administrator enters a tag in capital letters with no spaces, using periods in place of spaces, for example <example email tag>. Cornerstone adds the prefix CUSTOM to a training custom field tag, so the tag becomes CUSTOM.<example email tag>.
6. **Choose the type.** The administrator selects one of the training field types listed in the field type table below.
7. **Select the available languages.** The administrator selects at least one language in which the field is available, or All Languages. The available languages serve mainly for search and are independent of each learning object's default language.
8. **Set the field details for each training type.** For each LO type, such as online class, event, or session, the administrator sets the options in the table below. Check All applies every option to every LO type.
9. **Make the field active.** The administrator selects Active. An inactive field cannot be used.
10. **Set availability.** The administrator defines which users can view and use the field. If availability is not set, the field does not appear to other administrators or to end users anywhere in the application.
11. **Save.** The administrator clicks Save.

| Field details option | What it does | Required |
|---|---|---|
| Active Training Type | Makes the field visible on that LO type. | Yes, for each LO type that uses the field |
| Response Required | Requires the administrator who creates an LO of that type to enter a value. | No |
| Editable on Transcript by Admin | Lets an administrator change the value for an individual user on that user's transcript, for example to adjust credits. | No |
| Visible to End User on Transcript | Shows the field and its value to learners on Learning Details and on Training Details on the transcript. When cleared, only administrators see the field. | No |
| Editable on Transcript by End User | Lets the learner change the value. It is available only when the field is visible to the end user, and it suits fields used for external training. | No |

12. **Set the Training area options, if needed.** On the Training area page, the administrator may select the option to display event fields on the session details page, so that an event's custom fields also show on its sessions. The Define LO Type and Order link sets the display order of the fields and shows which LO types each field appears on.

### Fill in the field on a learning object

13. **Enter the value on the learning object.** The catalog owner opens the learning object, such as an online class or an event, and completes the custom field in the learning object's details. A field marked Response Required must have a value before the learning object is saved. Confirm in the current release where the custom fields section sits on each learning object type's page.

### Create a user record custom field

14. **Open the User Record area and add a field.** The LMS administrator selects User Record in the left panel and clicks the Add Fields icon.
15. **Enter the name.** The administrator enters the name that end users will see, up to 100 characters, and translates it with the Translate icon in a portal with more than one language. The administrator's own language becomes the default language of the field label.
16. **Choose the category.** The administrator selects the category in which the field appears on the user record. Leaving the category as Select produces a missing required field error.
17. **Enter the email tag.** The administrator enters the tag under the same naming rule as in step 5. Cornerstone adds the prefix CUSTOMUSER to a user record field tag.
18. **Choose the type.** The administrator selects one of the user record field types listed in the field type table below.
19. **Set the user record options.** The administrator sets the options in the table below.
20. **Set availability and save.** The administrator defines which users can view and use the field, as in step 10, and clicks Save. The Modification History button on the User Record area page shows when each user record custom field was created or changed.

| User record option | What it does | Required |
|---|---|---|
| Active | Makes the field available. Clearing it removes the field from every area. | Yes, to use the field |
| All Users | Includes the field on the record of users not created through self registration, in custom reports, and as a group criterion. When cleared, the field appears only in self registration. | Yes, for reporting |
| Read Only | Prevents anyone, including administrators, from editing the field. Only the data feed can update it. Self registration fields stay editable by the user. | No |
| Required | Requires a value before the record is saved. It is available only in portals that use Cornerstone's human resources module, and not for checkbox fields. | No |
| Secure | Treats short text, scrolling text, date, and numeric fields as sensitive fields. It is available only in portals that use Cornerstone's human resources module, needs Active and All Users, and has further limits listed on the help page. | No |

21. **Arrange categories and order, if needed.** The administrator uses Manage Categories and Display Order on the User Record area page to group fields into categories and set the order in which they show on the user record.

### Field types

| Field type | Training | User record | Notes from the type options page |
|---|---|---|---|
| Branched Dropdown | Yes | Not listed on the add page | Options depend on a parent drop-down, which must exist first. Each option takes up to 100 characters. |
| Checkbox | Yes | Not listed on the add page | Unchecked by default. |
| Conditional Numeric Field | Yes | No | Calculates a value from an equation and IF conditions, and may carry validations with a message of up to 500 characters. |
| Date field | Yes | Yes | The format follows the portal culture. The latest supported date is November 2077. |
| Dropdown | Yes | Yes | Each option takes up to 100 characters. An option may be the default, or "Select" may be the default to force a choice. |
| Hierarchy | Yes | Yes | Options in a parent and child structure. |
| Multiple Checkbox | Yes | Yes | Several values may be checked, and options may be set as default. |
| Numeric Field | Yes | Yes | A user record numeric field accepts up to 8 characters. The page gives no limit for training numeric fields; confirm in the current release. |
| Radio Button | Yes | Yes | One value, with an optional default. |
| Scrolling Text Box | Yes | Yes | Up to 2,500 characters. |
| Short Text Box | Yes | Yes | Up to 100 characters. |

The type options page states that Branched Dropdown is available for user record fields, but the user record add page does not list it, nor Checkbox. Confirm in the current release which types the User Record area offers.

### Edit, retire, or delete a field

22. **Edit a field.** The LMS administrator clicks the Edit icon in the Options column. The name, options, settings, and availability can change; the type cannot.
23. **Retire a field instead of deleting it.** To stop using a field and keep its data, the administrator clears Active, or, for a training field, edits the field and clears every LO type so that it shows nowhere. An inactive field stays visible where it was used, as a read-only field.
24. **Delete only when the data is not needed.** Deleting a custom field removes the field and all of its data permanently, with no audit history. A training custom field can be deleted while in use, with no warning. A user record custom field can be deleted only if no user record has a value in it.

## Checks

- The new field appears in Custom Field Administration with the expected type, Active selected, and availability set.
- A training field shows on each intended LO type, and with Response Required set, an LO of that type cannot be saved without a value.
- A learner with the field marked Visible to End User sees the value on the transcript and on Learning Details.
- A user record field appears in the right category on a test user record.
- The field is available in the report builder. Reports can use only custom fields that exist and are active. A user record field must have All Users selected to appear in custom reports.
- If an event field is active only for events, a session report shows the field blank; the field is set on sessions as well when session reports need it.
- The email tag inserts the value in a test email; see CS-47.
- The <custom field register> records the field, its owner, its tag, and its type.

### Transcript and reporting behavior

- Once an LO reaches Complete on a user's transcript, the transcript history and certificate are locked. Later changes to a training custom field do not change that record, and a historical certificate shows the value at completion.
- When a transcript has no value for a field, the transcript shows the value saved on the learning object, and then the default set in Custom Field Administration.
- An inactive field does not show on Transcript Details for completed training.
- Changing a session custom field at the session level does not update a value already changed on a user's transcript.
- Options appear to users in the order they were added in Custom Field Administration.
- A default value added to a user record field after a user exists does not reach reports or outbound feeds for that user until the record is saved again or updated through a data load or an application programming interface (API).

## Adapt for the organization

| Placeholder | What to put there |
|---|---|
| <custom field register> | The list of the organization's custom fields, with each field's area, type, owner, email tag, LO types, and availability. |
| <example email tag> | An email tag that follows the organization's naming rule, in capital letters with periods for spaces. |

## Sources

Cornerstone OnDemand help, checked on 2026-12-10, all pages last published 2026-12-07:

- Custom Field Administration, https://help.csod.com/help/csod_0/Content/Custom_Field_Administration/Custom_Field_Administration.htm
- Custom Field Admin - Training, https://help.csod.com/help/csod_0/Content/Custom_Field_Administration/Custom_Field_Admin_Training.htm
- Custom Field Admin - Custom Field Type Options, https://help.csod.com/help/csod_0/Content/Custom_Field_Administration/Custom_Field_Admin_Custom_Field_Type_Options.htm
- User Record and Self Registration Custom Fields, https://help.csod.com/help/csod_0/Content/Custom_Field_Administration/User_Record_CF/Custom_Field_Admin_User_Record.htm
- User Record Custom Field - Add/Edit, https://help.csod.com/help/csod_0/Content/Custom_Field_Administration/User_Record_CF/Add_Edit_User_Record_Custom_Field.htm

## Related boilerplates

CS-47 Email triggers and notifications; CS-23 User records; CS-37 Reporting field reference; CS-01 Create an online class with the Content Uploader; CS-05 Create and maintain instructor-led events; CS-06 Create, edit, and cancel sessions; CS-18 Set availability on a learning object.
