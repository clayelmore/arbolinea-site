---
type: task
id: CS-49
title: Bulk user loads with Edge Import
kind: Job aid (Cornerstone)
system: Cornerstone OnDemand
version: 0.1 boilerplate
review-by: 2027-06-10
source: Cornerstone public help, checked 2026-12-10
---

# Bulk user loads with Edge Import

This job aid guides the learning management system (LMS) administrator through adding or updating many user records at once with the Edge Import tool in Cornerstone.

Boilerplate: adapt the placeholders in angle brackets for the organization. Cornerstone screens and menu paths change between releases; confirm each path in the current release before relying on it. This file was written from Cornerstone's public help documentation, listed under Sources, not from any organization's own guide.

## Purpose

Edge Import is the self-service tool that maps, validates, and loads flat files of data into Cornerstone. It handles a one-time load started by an administrator and a scheduled data feed from an external system. For users, one file of rows replaces the manual creation and editing of each record, which CS-23 User records covers. The tool can validate a file without loading it, so errors are found and fixed before any record changes. This job aid covers the user (employee) load: the template guide, the configuration, validation, the load, and the result reports. Loading test questions with the same tool is covered in CS-12 Question import.

## Who uses this

| Role | Responsibility |
|---|---|
| LMS administrator | Downloads the template guide, prepares or checks the file, builds or selects the configuration, validates, loads, and reads the reports. |
| System administrator | Grants the Edge Import permissions in a security role and, where used, sets up the scheduled feed. |
| <HR system> owner (human resources system owner) | Supplies the user data and corrects source records that fail validation. |

## Before you start

- The LMS administrator holds Access Edge Import, in the Edge Import category. It opens the tool and cannot be constrained.
- To create or change a configuration, the administrator also holds Create/Update Configurations, in the Edge Import category. Without it, the administrator can only use an existing configuration.
- The user load type appears in the Category and Type list only when the administrator holds the permission for that load type. The help lists Access CHR - Employee Load, in the Edge Import category, for portals that use the Cornerstone human resources (HR) product, which the help abbreviates CHR. For a portal without CHR, the permission that shows the user load type is not named in the pages checked; confirm in the current release.
- Where the organization limits who may load which users, the system administrator grants Edge Import - Employee Load Constrained, in the Edge Import category. It can be constrained by organizational unit (OU), and the administrator can then load only employees inside those constraints.
- Where the portal restricts access to load reports, an administrator needs Download Reports Access when portal opts-in for Restrict reports access - Edge Import to download reports for loads that others ran. Without it, the administrator also cannot load a file that another administrator only validated.
- Every OU that a user row names (for example a division or a location) already exists in the portal or is created in the same run. See CS-25 User location and CS-26 Divisions and external organizations.
- The organization has decided which identifier matches a row to an existing user: the User ID or the globally unique identifier (GUID). The User ID is the identifier Cornerstone uses to match and update a user record.
- The organization has decided the source of truth for user data. Where users already arrive by a scheduled feed from the <HR system>, a one-time load should change only users outside that feed, because the next feed run updates any matched record (default; set the organization's own rule).
- Date of birth and Social Security number fields, which Cornerstone treats as sensitive personally identifiable information (SPII), are not available in Edge Import according to the help. Load them another way or not at all.

### File format and limits

| Item | What the help states |
|---|---|
| Text file | Extension .csv or .txt; delimiter tab, comma, or pipe; one row per record; Unicode Transformation Format 8-bit (UTF-8) encoding. For accented or umlaut characters in a data feed, UTF-8 with a byte order mark (BOM). |
| Excel file | Extension .xlsx; one row per record; one worksheet loaded at a time. |
| Headers | Supported with or without a header row. A header row in the first row is the recommended practice. |
| Encryption | Files encrypted with Pretty Good Privacy (PGP) or GNU Privacy Guard (GPG) are supported for loads and feeds. Report data from an encrypted load is also encrypted. PGP keys expire every 180 days. |
| File size, picked from the computer | 20 MB at most. |
| File size, from the Cornerstone file transfer protocol (FTP) site | 25 GB at most for .xlsx, .csv, and .txt files. |
| Columns | Up to 300 columns for a manual load and up to 150 for a data feed. |
| Rows | Varies by environment and load type; the template guide for the load states it. Confirm in the current release. |
| Time-out | Not stated in the pages checked; confirm in the current release. |

## Steps

### Get the template guide

1. **Open Edge Import.** The LMS administrator goes to Admin > Tools > Edge > Imports and Feeds. The Edge Import homepage opens, with panels for Configurations, Loads, and Feeds.
2. **Open the template guide flyout.** The administrator selects Get a Template Guide.
3. **Choose the load type and culture.** The administrator selects the user or employee load in Category and Type, then the default language in What culture should be used as a default. The exact load type label depends on the portal; confirm in the current release.
4. **Download.** The administrator selects Download and stores the guide in <user load template location>. The guide shows only the custom fields whose availability includes the administrator, so a field missing from the guide may be outside that administrator's availability.

### Prepare the file

5. **Build the file from the template guide.** The LMS administrator or the <HR system> owner builds one row per user, using the columns, required fields, maximum sizes, and accepted codes that the guide lists. The help pages themselves do not list the user load columns; the guide is the reference.
6. **Check the columns that most often fail.** The administrator checks the file against the table below before validating.

| Field | What to enter | Required |
|---|---|---|
| Identifier (User ID or GUID) | One unique value per row. If 2 rows share a value, the first loads and the rest fail as duplicates. | Yes |
| First Name and Last Name | The user's names. Both are required on a user record. | Yes; confirm in the template guide |
| User Name | The sign-in name, unique in the portal. It is required on a user record unless the portal copies it from the User ID. | Confirm in the template guide |
| OU fields | The ID or code of an OU that exists in the portal or is created in the same run. | Per the template guide |
| Enumerated fields | The ID or code exactly as the template guide lists it. | Per the template guide |
| Optional fields | Any value within the field size. An invalid optional value is dropped, the record still loads, and a warning is logged. | No |
| Multiple checkbox custom fields | Every value the user should hold. The file replaces the stored values; it does not add to them. | Per the template guide |

7. **Protect leading zeros.** In an Excel file, the administrator formats any cell holding a number that starts with 0 as Text, so that a value such as 00123 is not saved as 123.
8. **Leave out unsupported custom fields.** Edge Import does not support Branched Drop-down, Conditional Numeric Field, or Hierarchy custom fields.

### Create or choose the configuration

A configuration records how Cornerstone reads, validates, and imports the file, and it is reused for later loads and for feeds. Where <user load configuration> already fits the file, the administrator skips to step 15.

9. **Start a configuration.** The LMS administrator selects the Configurations panel and then New Configuration.
10. **Upload a sample.** In the Upload step, the administrator selects the user load in Category and Type and picks a file holding the column headers. For a .pgp file, the administrator selects the encryption key; the key is not saved in the configuration and is chosen again at each load. The administrator selects Upload.
11. **Answer the general questions.** In the Options step, the administrator selects the worksheet for an Excel file and states whether the file has headers. For blank values, the administrator selects Apply Default Value to overwrite a stored value with the field default, or Do nothing to keep the stored value.
12. **Answer the format questions.** The administrator selects how dates are ordered (Month first, Date first, or Year first) and how numbers separate decimals. Years should have 4 digits; a 2-digit year loads as 19YY.
13. **Map the columns.** In the Mapping step, the administrator checks each automatic match and selects a system field in Map To Field for the rest. A system field marked with an asterisk must be mapped. Required fields left unmapped appear under Unmatched Fields. A field the administrator cannot view is not offered for mapping.
14. **Name and save.** In the Save step, the administrator enters a unique name of up to 50 characters that states its purpose, then selects Save. If the settings match an existing configuration, the administrator should use the existing one rather than create a duplicate.

The configuration pages checked offer no separate switches for creating new users, updating existing users, or deactivating users. A row whose identifier matches a user updates that record, and new records receive field defaults for any value not supplied. Whether a one-time load can deactivate users, and through which column, is set out in the template guide; confirm in the current release.

### Validate the file

15. **Start a new load.** The LMS administrator selects the Loads panel and then New Load.
16. **Select the type and configuration.** The administrator selects the user load in Category and Type and selects the configuration. Modify changes the options and mapping for this load only; the change is not saved to the configuration.
17. **Select keys if the file is encrypted.** The administrator selects the Encryption Key for the file and, where load reports are encrypted, the Report Encryption Key.
18. **Pick the file.** The administrator drags the file into Select File or uses Pick a File. For a larger file, the administrator selects the FTP option and enters the path relative to the FTP directory.
19. **Validate only.** The administrator selects Validate Only. Validation Details show a chart of progress and counts for Valid Records, Not Valid, and Total.
20. **Download and read the reports.** The administrator selects a record count in the Download column to get that report. Warning Details and Error Details list each problem with the number of records affected. Warnings do not stop a record; errors do.
21. **Correct and validate again.** The <HR system> owner or the administrator corrects the source data, and the administrator validates again until Not Valid is 0 or every remaining error is understood (default; set the organization's own rule).

### Load the file and read the results

22. **Load.** From the Validation Details, or from a new load with the same settings, the administrator selects Load. The system validates the data again and loads each valid record.
23. **Read the Load Details.** The Quick Stats show Loaded, Not Loaded, and Total. The Information section shows who ran the load, the start and end times, the time spent queued, and the processing time.
24. **Download the result reports.** The administrator downloads the Not Loaded report, fixes those rows in a new file, and validates and loads that file. The link to the original file stays available for 30 days.
25. **Track the load.** On the Loads panel, the Load Status column shows Queued, Loading, or Completed, and Load Results shows All Successful or the count of invalid records. Filters narrow the list by load type, by administrator, or by load or validation.

### Scheduled feeds compared with one-time loads

A one-time load is started by an administrator for one file. An inbound data feed runs on a schedule and reads files that the source system delivers to the Cornerstone FTP server over SFTP or FTPS (secure file transfer protocols). A feed suits an organization whose <HR system> holds the master user list.

- A feed uses a configuration in the same way as a one-time load. A configuration in use by a feed cannot be deleted.
- The system administrator creates and schedules a feed from Feed Settings on the Edge Import homepage, with the Set up Feed permission in the Edge Import category. That permission does not allow activating a feed or running it manually; the permission that does is not named in the pages checked, so confirm in the current release.
- A feed may carry OU files and a user file together. Edge Import orders them by their dependencies, so OUs load before users. Some user records may show as Not Valid early in the run and are retried later.
- A feed run removes its files from the FTP site. A file used for a one-time load from FTP stays there.
- Feed Runs lists each run with its status and results, and feed reports can be downloaded for 30 days.
- On a user record, Allow Reconciliation lets the system deactivate that user when the user is missing from the data feed. A user whose User ID matches a feed row is always updated, whatever this setting. Records created by hand for accounts outside the feed should have this option cleared. See CS-23 User records.

## Checks

- Not Loaded is 0, or every row in the Not Loaded report has an owner and a fix date.
- A sample of new and updated users shows the expected names, user names, OUs, and manager in Admin > Users.
- No user outside the file was deactivated or changed unexpectedly.
- The configuration name states its purpose, and no duplicate configuration was created.
- The source file and the result reports are stored in <load record location> before the 30-day download window closes, with any encrypted copy kept alongside a plain copy from the source system.

## Adapt for the organization

| Placeholder | What to put there |
|---|---|
| <HR system> | The system that holds the master list of users, if any, and its owner. |
| <user load template location> | Where the downloaded template guide and the blank user file are stored. |
| <user load configuration> | The name of the approved Edge Import configuration for user loads. |
| <load record location> | Where the source files, validation reports, and load reports are kept. |

## Sources

Cornerstone OnDemand help, checked on 2026-12-10, every page last published 2026-12-07:

- Edge Import - Create or Edit Data Load, https://help.csod.com/help/csod_0/Content/Edge/Import/Edge_Import_-_Create_Data_Load.htm
- Edge Import - Create Data Import Configuration, https://help.csod.com/help/csod_0/Content/Edge/Import/Edge_Import_-_Create_Data_Load_Configuration.htm
- Edge Import Homepage, https://help.csod.com/help/csod_0/Content/Edge/Import/Edge_Import_Homepage.htm
- Edge Import - Download a Template Guide, https://help.csod.com/help/csod_0/Content/Edge/Import/Edge_Import_-_Download_a_Template_Guide.htm
- Edge Import - Manage Data Loads, https://help.csod.com/help/csod_0/Content/Edge/Import/Edge_Import_-_Manage_Data_Loads.htm
- Edge Import - Configuration Details Page, https://help.csod.com/help/csod_0/Content/Edge/Import/Edge_Import_-_Configuration_Details_Page.htm
- Edge Import Feeds Overview, https://help.csod.com/help/csod_0/Content/Edge/Import/Edge_Import_Feeds_Overview.htm
- Edge Import - Data Feed Runs, https://help.csod.com/help/csod_0/Content/Edge/Import/Edge_Import_-_Data_Feed_Runs.htm
- Security Permissions, https://help.csod.com/help/csod_0/Content/System_Configuration/Security_Roles/Security_Permissions.htm
- User Record - General Information, https://help.csod.com/help/csod_0/Content/User/Universal_Profile/User_Record/User_Record_-_General_Information.htm

## Related boilerplates

CS-23 User records; CS-12 Question import; CS-24 Learner type; CS-25 User location; CS-26 Divisions and external organizations.
