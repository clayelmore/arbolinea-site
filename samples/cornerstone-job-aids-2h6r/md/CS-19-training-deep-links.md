---
type: task
id: CS-19
title: Create training deep links
kind: Job aid (Cornerstone)
system: Cornerstone OnDemand
version: 0.1 boilerplate
review-by: 2027-06-10
source: Former job aids, checked against Cornerstone public help 2026-12-10
---

# Create training deep links

This job aid shows a catalog administrator how to create a link that takes a user straight to a learning object in Cornerstone, and how to keep such links working after a new version.

Boilerplate: adapt the placeholders in angle brackets for the organization. Cornerstone screens and menu paths change between releases; confirm each path in the current release before relying on it.

## Purpose

A deep link opens a specific place in the portal, such as the details page of a learning object. Cornerstone deep links carry the database identifier (ID) of the learning object. Each learning object has its own ID, and a new version of a learning object gets a new ID. A Cornerstone details link therefore keeps pointing at the old version after a new version is made. Register-and-launch links behave differently, as step 12 explains. An organization may run a redirect service, the <short-link tool>, that maps a stable course number to the latest version. This job aid covers both methods, the checks that keep links correct, and the common link errors.

## Who uses this

- Catalog administrator: creates deep links and checks course numbers.
- Course owner and communications owner: place links in messages, pages, and the <learning portal>.
- LMS administrator (learning management system administrator): grants the deep link permissions and maintains the <short-link tool> data feed.

## Before you start

- The catalog administrator holds Deep Link: View Modules, in the Core Administration category. Deep Link: Base URL Control, in the same category, is needed only to define the base addresses.
- Links should point to the learning object details page rather than to register and launch. A register-and-launch link acts on the learner's transcript status, the approval workflow, and the learning object type, so a learner who already has the item, or who needs approval, lands on the transcript or the details page instead of the content.
- In the source release, the Cornerstone Deep Link Generator did not create links to cohorts, communities, or certifications. The help does not list which types the LO Details page URL accepts; confirm in the current release.
- Links to communities are not recommended, because a user must join a community before entering it. A link to a community gives the user a system error.

## Steps

### Use the short-link tool (if the organization has one)

1. **Confirm the learning object type.** The <short-link tool> supports the types the organization feeds to it, commonly curriculum, event, material, online class, program, test, and video.
2. **Confirm the course number.** The <short-link tool> reads the <course number field> to find the latest version. The number in the link must match the field exactly. The field must hold only the course number, using no special characters other than period, hyphen, and underscore. See CS-01.
3. **Check that the course number is unique.** In the Course Catalog, at Admin > Tools > Learning > Catalog Management > Course Catalog, the catalog administrator enters the number in the <course number field> filter under Refine your search and clicks Search. A custom field appears there only after it is added as a filter in Search Preferences. Every learning object with that number appears. If two learning objects that are not versions of each other share a number, the link opens the first one found. The administrator then updates the field on the intended learning object, for example by adding the version, as in <example course number>_v2.0. This check matters most for learning objects that are not versioned, and for online classes kept in more than one instance.
4. **Build the link.** The catalog administrator writes the link in the format <short-link tool address>/<details path>/<course number> for the details page, or <short-link tool address>/<launch path>/<course number> for register and launch.
5. **State the delay.** The <short-link tool> refreshes from catalog reports every <refresh interval>, so a new course number may not work at once. Any message that carries a new link states this delay.

### Use the Cornerstone Deep Link Generator

6. **Open the generator.** The catalog administrator goes to Admin > Tools > Learning > Catalog Management > Deep Links and selects the Deep Link Generator tab. A blank row at the top of the tab holds the settings for the new link.
7. **Select the page.** The catalog administrator selects the page from the Page URL drop-down list. The two most used are LO Details, which opens the training details page where the user may register, request, or leave, and Register User and Launch Training, which registers the user and opens the content. Register User and Launch Training respects availability and does not bypass approval.
8. **Find the learning object.** The catalog administrator clicks the search icon, selects a type or leaves All, and enters the title or course number. If results are missing, the administrator sets the language to All.
9. **Select the learning object.** The catalog administrator clicks the plus icon. The page refreshes and shows the selected learning object.
10. **Set the optional fields.** The catalog administrator may choose an Image and enter Alternate Text for use in emails. Link Expiration Date makes the link stop working after a future date, at 11:59 p.m. in each user's own time zone. An uploaded image cannot be deleted once links are generated.
11. **Generate and copy the link.** The catalog administrator clicks Generate Links. The table shows one row for each base address, with its Base URL Type: Default, where the user signs in; SSO URL, where single sign-on applies; and Self-Registration URL, for anonymous self-registration. The administrator copies the address from the Deep Link column of the Default row, or of the SSO URL row where the portal uses single sign-on. In the source release, the address had the form <portal address>/DeepLink/ProcessRedirect.aspx?module=lodetails&lo=<learning object ID>; confirm in the current release.
12. **Regenerate after a new version.** An LO Details link carries the learning object ID, and the help does not say that it follows a new version, so the catalog administrator generates a new link after each new version. Register User and Launch Training links for materials, online courses, tests, and curricula stay valid and open the newest version, unless the learner already has a version on the transcript. The Deep Link Management page still says a curriculum link does not follow a new version, so the administrator tests every curriculum link after a new version.

### Link to content the generator cannot reach

13. **Use the generator for integrated third-party content.** Courses loaded from a third-party content library through an integration feed usually have no value in the <course number field>. The catalog administrator uses the Cornerstone Deep Link Generator for them.
14. **Link to a certification through search.** For a certification, the catalog administrator links to Global Search results: <portal address>/GlobalSearch/search.aspx?s=&q=<certification name>. The administrator uses the exact certification name and checks the link with Edit Hyperlink in the message editor.

## Common deep link errors

| Error the user sees | Likely cause | Fix |
|---|---|---|
| Access Denied | The link contains a target user value, because someone copied it from a transcript. The value belongs to one person. A link to a community can also cause this error. | Replace it with a Default link from the generator or a <short-link tool> link. |
| The item is out of date and has a more recent version | The link points to an earlier version of the learning object. | Generate a new link, or use a <short-link tool> link. The user can find the current version through Global Search. |
| The user is signed out, or the item is not available | The link is a Self-Registration URL link (an Anonymous link containing anon in the source release) rather than a Default link. | Replace it with a Default link or a <short-link tool> link. |
| A message on the Welcome page that the requested page no longer exists | The link expired on its Link Expiration Date, or its page URL was deleted. | Generate a new link. |

## Checks

- The link opens the intended version for a test user in the target audience.
- The link comes from the Default or SSO URL row and contains no target user value.
- A <short-link tool> link uses a course number that is unique in the catalog.

## Adapt for the organization

| Placeholder | What to put there |
|---|---|
| <short-link tool> | The redirect service that maps a course number to the latest version, if the organization has one. |
| <learning portal> | The pages or collections outside Cornerstone where links are published. |
| <course number field> | The custom field that holds the course number. |
| <example course number> | A sample course number in the organization's format. |
| <short-link tool address> | The base web address of the redirect service. |
| <details path> | The part of the redirect address that opens the details page. |
| <launch path> | The part of the redirect address that registers and launches. |
| <course number> | The course number of the learning object. |
| <refresh interval> | How often the redirect service updates, plus processing time. |
| <portal address> | The web address of the organization's Cornerstone portal. |
| <learning object ID> | The ID Cornerstone shows for the learning object. |
| <certification name> | The exact name of the certification. |

## Currency check

- Replaced the security role with the Deep Link: View Modules permission and named Deep Link: Base URL Control.
- Updated the generator path and the Page URL drop-down, and added the optional Image, Alternate Text, and Link Expiration Date fields.
- Replaced the Default and Anonymous lines with the three base address types, Default, SSO URL, and Self-Registration URL, and dropped the instruction to copy from the second address in the line.
- Added that register-and-launch links now follow the newest version for four types, and noted that the Deep Link Management page still says the opposite for curricula.
- Added the expired or deleted link error and the Search Preferences requirement for a custom field filter.
- Could not verify the link address format, the learning object types the generator excludes, the search options in step 8, or the Global Search link for a certification, because the help does not describe them.

## Sources

Cornerstone OnDemand help, checked on 2026-12-10, all pages last published 2026-12-07:

- Deep Link Management, https://help.csod.com/help/csod_0/Content/Deep_Linking/Deep_Link_Management.htm
- Deep Link Generator Tab, https://help.csod.com/help/csod_0/Content/Deep_Linking/Deep_Link_Generator_Tab.htm
- Generate Deep Link to LO Details Page, https://help.csod.com/help/csod_0/Content/Deep_Linking/Link_to_LO_Details.htm
- Using the Register User and Launch Training Deep Link, https://help.csod.com/help/csod_0/Content/Deep_Linking/Register_User_and_Launch_Training_Deep_Link.htm
- Page URL Tab, https://help.csod.com/help/csod_0/Content/Deep_Linking/Page_URL_Tab.htm
- System Generated Deep Links, https://help.csod.com/help/csod_0/Content/Deep_Linking/System_Generated_Deep_Links.htm
- Course Catalog Search, https://help.csod.com/help/csod_0/Content/Catalog/Course_Catalog/Course_Catalog_-_Search_-_New.htm

## Related boilerplates

CS-01 Create an online class with the Content Uploader; CS-08 Create, maintain, and re-version curricula; CS-13 Certifications; CS-16 Create programs and cohorts; CS-20 Reserve a course number.
