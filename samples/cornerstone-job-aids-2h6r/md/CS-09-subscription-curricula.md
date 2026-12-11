---
type: task
id: CS-09
title: Subscription curricula
kind: Job aid (Cornerstone)
system: Cornerstone OnDemand
version: 0.1 boilerplate
review-by: 2027-06-10
source: Former job aids, checked against Cornerstone public help 2026-12-10
---

# Subscription curricula

This job aid explains how a learning management system (LMS) administrator builds and maintains a subscription curriculum in Cornerstone, a curriculum sold as one package that gives a group of external learners time-limited access to its online content.

Boilerplate: adapt the placeholders in angle brackets for the organization. Cornerstone screens and menu paths change between releases; confirm each path in the current release before relying on it.

## Purpose

A subscription curriculum is a group of learning objects (LOs) that behaves as a single learning object in the LMS. It is a standard Cornerstone curriculum with a small set of differences in settings, pricing, and structure. These differences let the organization sell the same curriculum to more than one customer, each with its own access period.

A subscription curriculum differs from a standard curriculum in 4 ways:

- The organization's subscription flag is set to yes.
- No curriculum player is used; the curriculum opens on the Training Details page.
- The structure is kept simple: few nested sections, no enforced sequence, and optional training (0 of x required).
- It contains online classes and videos only. It contains no instructor-led training (ILT) events.

This job aid describes the organization's own model, in which each sale gets its own pricing row and link expiration. Cornerstone also offers a separate recurring curriculum subscription feature, in which learners renew and keep their progress; it is enabled by Global Customer Support and is not covered here.

## Who uses this

| Role | Part in this job aid |
|---|---|
| LMS administrator | Creates the curriculum, sets pricing, and adds the pricing row after each sale. |
| Catalog owner | Owns the curriculum record and approves changes to it. |
| Course owner | Supplies the list of online classes and videos and the description text. |
| Sales contact | Reports each sale and supplies the learner list and the subscription term. |

## Before you start

- The LMS administrator holds the permission Curricula Admin - Manage, in the Learning - Administration category, which grants creating and editing curricula. Choosing the player needs Curriculum Player Options, in the same category. Confirm in the current release which permission controls pricing rows on a curriculum.
- Every online class and video that goes into the structure already exists and is active. Only active learning objects can be added to a curriculum.
- A placeholder online class exists that never marks itself complete, for example a Sharable Content Object Reference Model (SCORM) package with no completion trigger. It is stored in <content library>.
- A course number is reserved in <course number list>, using the organization's code for subscription curricula, for example <example course number>.
- The organization has decided the subject, the external availability group, and the list price for subscription curricula.
- The LMS administrator knows which other systems read curriculum data, such as <offer tool> or <short-link tool>. Changes to title, description, subject, and custom fields flow into those systems.

## Steps

### Create the curriculum record

1. **Open the curricula page.** The LMS administrator goes to Admin > Tools > Learning > Catalog Management > Curricula and selects Create a New Curriculum. The Learning Admin Console offers the same through Create > Curriculum.
2. **Complete the General step.** The LMS administrator enters the fields below. Custom fields vary by portal; the rows marked "organization field" stand for the organization's own custom fields.

| Field | What to enter | Required |
|---|---|---|
| Title | The title and course number in the organization's pattern, for example <course title> pipe <example course number>. The field accepts 500 characters. | Yes |
| Keywords | Search terms that help learners find the curriculum. The field accepts 1,000 characters. | No |
| Description | A description of the subscription and how a customer contacts <sales contact> to buy it. The field accepts 5,000 characters, HTML (HyperText Markup Language) tags included. | Yes (default; set the organization's own rule) |
| Available Languages | The languages of the curriculum, from the list. At least one is required. | Yes |
| Default Language | Set from the creating administrator's language; read only. | Yes |
| Vendor | The provider the organization uses for its own curricula, <internal vendor name>. | Yes |
| Owners | The catalog owner, the course owner, and any other contributors. At least one owner is required. This field is separate from the single Owner custom field. | Yes |
| Subject | Exactly one child subject from the subject tree, not a top-level parent. Use the subject set aside for subscription offers, <subscription subject>. | Yes |
| <subscription eligibility field> (organization field) | Yes. The field defaults to No. | Yes |
| <offer breakout field> (organization field) | No. A subscription curriculum is sold as one item. | Yes |
| Export control and intellectual property owner (organization fields) | The values the organization's rules require. | Per the organization |
| Portfolio fields (organization fields) | Readiness date, delivery strategy (asynchronous), intended audience (customer, partner, or both), remote lab (not applicable), status (active), and strategy flag. | Per the organization |
| Course Number | The course number again, without the title. Confirm in the current release where this field appears; the curriculum General step in the help does not list it. | Yes |
| Minor Version | Usually 1.0. Confirm in the current release where this field appears. | Yes |
| Revenue and cost codes (organization fields) | The values from <revenue code list>. Enter the same value in both fields. | Per the organization |
| Course Level | Not applicable. | Yes |
| Content owner unit (organization field) | The unit that owns the content. It must match the subject. | Per the organization |
| Owner | The catalog owner responsible for the record, not the person creating it. Record the course owner in Comments if the two differ. | Yes |
| Cost (organization field) | The summed cost of the online classes in the structure, calculated by the organization's normal method. | Per the organization |
| Comments | Any notes about the curriculum. | No |
| Curriculum Player | Training Details Page, the flat view with no player. The other choices are the legacy Curriculum Player, which Cornerstone is retiring, and Curriculum Player 2.0. | Yes |

3. **Note the vendor rule.** The LMS administrator confirms the vendor before saving. The former guide states that the vendor cannot change after publication, so a wrong vendor means a new curriculum; confirm in the current release, because the help does not describe this.
4. **Note the title rule.** The LMS administrator treats the title as fixed after publication. A title change updates every learner transcript, so a certificate a learner printed earlier no longer matches the transcript. Confirm in the current release; the help does not describe this.

### Set availability and emails

5. **Add the availability group.** On the Availability step, the LMS administrator selects Group in the Select Criteria drop-down list, selects <external availability group>, and selects Add. Curriculum availability overrides the availability of the items inside it.
6. **Check the availability flags.** The LMS administrator selects Include Subordinates, Pre-Approved, and Register Upon Approval on the row.
7. **Turn off emails.** On the Emails step, the LMS administrator selects No Emails. If the option is not available to the administrator's role, the administrator asks a <platform support team> member to set it. Emails set on the items inside the curriculum still send independently.

### Set pricing

8. **Select curriculum pricing.** On the Pricing step, the LMS administrator selects Curriculum Price rather than Incremental Pricing. Curriculum pricing replaces the prices of the items inside. Curriculum pricing is edited only here, in Curricula Administration, not in the Course Catalog.
9. **Change the currency first.** The LMS administrator changes the currency to <default currency> before entering the price, because the former guide states that Cornerstone converts an existing price when the currency changes. Confirm in the current release; the curriculum pricing help does not describe a currency field.
10. **Enter the list price.** The LMS administrator enters <subscription list price> in Default Price. A deliberately high list price signals to anyone who finds the curriculum in the catalog that it is not for individual purchase (default; set the organization's own rule). The description tells the reader whom to contact.
11. **Set link expiration and renewal.** The LMS administrator sets Default Link Expiration if the organization uses one and selects the Recurring Subscription option that allows users to renew a subscription. The LMS administrator selects Active Pricing.
12. **Leave discount rows empty.** On a new subscription curriculum the LMS administrator adds no rows under Create Pricing LOs by OU Rules. Any automated pricing rules the organization runs add their own rows. The administrator selects Next.
13. **Leave training units as they are.** Where the portal shows the Training Units step, the LMS administrator keeps its values and moves to the structure.

### Build the structure

14. **Add the placeholder section.** The LMS administrator selects Add Section from the Add Item drop-down list, names it, for example Welcome, and selects Save. This section goes first or last and holds one required learning object: the placeholder online class.
15. **Add the content sections.** The LMS administrator adds one or more further sections for the online classes and videos. Sections are optional, but they separate the required placeholder from the optional content.
16. **Add the training.** The LMS administrator selects Add Training from the Add Item drop-down list, selects the learning objects in the Select Training window, and adds them. The item options below can be set in that window or on the Structure page.
17. **Set the item options.** For each learning object the LMS administrator sets the options below.

| Option | Setting | Effect |
|---|---|---|
| Pay Upfront | Selected | The learner pays once, before registering or launching. The former guide states that curriculum pricing selects and locks this option; confirm in the current release. |
| Pre-Approve | Selected | Once the curriculum is approved, the learner registers for items inside it without further approval. This overrides the approval setting on each item. |
| Auto-Register | Cleared | When selected, Cornerstone registers the learner into the item. It needs Pay Upfront and Pre-Approve. |
| Auto-Launch | Cleared | Applies only in the curriculum player, to online courses, quick courses, and tests. |

18. **Keep the structure flat.** The LMS administrator sets no sequence: every item carries the same sequence number. The 3 Recurrence check boxes stay cleared.
19. **Set required counts.** The LMS administrator selects the Edit icon on each section line and sets the number of required items to 0 for every section except the placeholder section. At least one item must stay required, or the curriculum completes as soon as it is assigned.
20. **Save the curriculum.** The LMS administrator selects Save.

### Nested curricula

21. **Check nested curricula for circular references.** If the LMS administrator adds an existing curriculum as an item, the former guide states that Cornerstone copies its structure as sections with no further link to the source. The administrator checks that the nested structure does not require training the new structure does not require, or learners reach a Pending Prior Training status that they cannot clear. Confirm in the current release; the help does not describe nesting.

### Training hours

22. **Check the training hours.** Cornerstone calculates curriculum training hours as the sum of all items in the structure, optional and required. Items with no hours, such as notes, forms, and postings, add nothing. The display of curriculum hours depends on a backend setting. To override the figure, the LMS administrator goes to Admin > Tools > Learning > Catalog Management > Course Catalog, opens the curriculum, and edits Training Hours. The former guide states that a later structure change replaces the manual figure; confirm in the current release.

Because the curriculum is for external learners only and all metadata sits on the curriculum record, no further catalog metadata such as competencies is required (default; set the organization's own rule).

### Use an existing curriculum as a subscription

23. **Check the eligibility conditions.** The LMS administrator confirms that an existing curriculum meets every condition below before marking it as a subscription:
    - Availability includes <external availability group>.
    - <offer breakout field> is No.
    - <subscription eligibility field> is Yes.
    - The subject is <subscription subject>.
    - It contains only online classes and videos. Materials that support them, such as a glossary, are allowed.
    - It contains one required learning object that never completes, so it stays on the learner's active transcript.
    - Curriculum pricing is set.

### After each sale

24. **Collect the sale details.** The sales contact sends the LMS administrator the learner list and the subscription term through <enrollment request form>.
25. **Create the learner profiles.** The LMS administrator, or the learner support desk, creates a user record for each learner who does not have one. See CS-23.
26. **Create a group for the sale.** The LMS administrator creates a group that contains only the learners of this sale.
27. **Add the pricing row.** The LMS administrator adds a row for the new group under Create Pricing LOs by OU Rules on the curriculum Pricing step and sets Link Expiration to the subscription term. CS-10 lists the fields. A learning object accepts at most 120 pricing rules, so the LMS administrator removes or ends rows for finished sales.
28. **Register the learners.** The LMS administrator registers each learner in the curriculum, for example through a learning assignment. See CS-27.
29. **Send the welcome message.** The learner support desk sends the learners a message from <support mailbox> with access instructions, and copies the requester. If the organization uses a mobile app key, the desk sends it at the same time.

Each sale repeats steps 24 to 29 with a new group and a new pricing row. This lets one curriculum serve many customers, each with its own expiration date.

### Version the curriculum

30. **Version as for any curriculum.** The LMS administrator versions a subscription curriculum by the standard curriculum process. Cornerstone copies the expiration rules to the new version.

## Checks

- The placeholder section is the only section with a required count above 0, and its item never completes.
- The curriculum stays on a test learner's active transcript after the learner completes every optional item.
- The currency and price on the Pricing step are correct, and Pay Upfront is selected on every item.
- Training Details Page is selected as the player and emails are set to No Emails.
- After a sale, a learner in the sale group sees an expiration date on the transcript.
- The curriculum holds fewer than 120 pricing rules.
- Systems that read curriculum data show the new curriculum with the expected subject and price.

## Adapt for the organization

| Placeholder | What to put there |
|---|---|
| <content library> | Where the placeholder online class package is stored. |
| <course number list> | The register used to reserve course numbers. |
| <example course number> | A sample course number in the organization's subscription format. |
| <course title> | The curriculum's display title. |
| <offer tool> | Any system that builds offers or quotes from LMS data. |
| <short-link tool> | Any tool that creates links to LMS records. |
| <sales contact> | The team or mailbox that sells subscriptions. |
| <internal vendor name> | The vendor or provider value used for the organization's own learning. |
| <subscription subject> | The subject or subjects reserved for subscription offers. |
| <subscription eligibility field> | The custom field that flags a curriculum as sellable as a subscription. |
| <offer breakout field> | The custom field that controls whether an offer lists items separately. |
| <revenue code list> | The list of revenue and cost codes. |
| <external availability group> | The availability group that covers all external learner types. |
| <platform support team> | The team that can change restricted settings such as emails. |
| <default currency> | The currency the organization prices in. |
| <subscription list price> | The catalog list price for subscription curricula. |
| <enrollment request form> | The form the sales contact uses to report a sale. |
| <support mailbox> | The mailbox that sends learner welcome messages. |

## Currency check

- The menu path changed to Admin > Tools > Learning > Catalog Management > Curricula, and the link is now Create a New Curriculum.
- The curriculum player is now a choice of 3 options; turning the player off now means selecting Training Details Page, and the legacy player is being retired.
- Availability now uses the Select Criteria drop-down list and an Add button, and the help states no defaults for the 3 flags, so the default claim was removed.
- Item options were renamed to Pre-Approve, Auto-Register was tied to Pay Upfront and Pre-Approve, and sections and training are now added from the Add Item drop-down list.
- The pricing option is named Curriculum Price, curriculum pricing is edited only in Curricula Administration, and the 120 pricing rule limit was added.
- Versioning now states that expiration rules copy to the new version, and the separate recurring subscription feature is named.
- Not verified in the help: the vendor and title locks, the currency conversion on change, the locked Pay Upfront box, nested curricula, the Course Number and Minor Version fields, the fields on a pricing rule row, and the manual training hours override; each is marked in its step.

## Sources

Cornerstone OnDemand help, checked on 2026-12-10, all pages last published 2026-12-07:

- Curricula Overview, https://help.csod.com/help/csod_0/Content/Catalog/Curriculua_Administration/Curricula_Overview.htm
- Curriculum Subscriptions Overview, https://help.csod.com/help/csod_0/Content/Catalog/Curriculua_Administration/Curriculum_Subscriptions_Overview.htm
- Curriculum - Create, https://help.csod.com/help/csod_0/Content/Catalog/Curriculua_Administration/Create_Curriculum/Curriculum_-_Create.htm
- Curriculum - Create - Step 1 - General, https://help.csod.com/help/csod_0/Content/Catalog/Curriculua_Administration/Create_Curriculum/Curriculum_-_Create_-_Step_1_-_General.htm
- Curriculum - Create - Step 2 - Availability, https://help.csod.com/help/csod_0/Content/Catalog/Curriculua_Administration/Create_Curriculum/Curriculum_-_Create_-_Step_2_-_Availability.htm
- Curriculum - Create - Step 3 - Emails, https://help.csod.com/help/csod_0/Content/Catalog/Curriculua_Administration/Create_Curriculum/Curriculum_-_Create_-_Step_3_-_Emails.htm
- Curriculum - Create - Step 4 - Pricing, https://help.csod.com/help/csod_0/Content/Catalog/Curriculua_Administration/Create_Curriculum/Curriculum_-_Create_-_Step_4_-_Pricing.htm
- Curriculum - Create - Step 6 - Structure, https://help.csod.com/help/csod_0/Content/Catalog/Curriculua_Administration/Create_Curriculum/Curriculum_-_Create_-_Step_6_-_Structure.htm
- Course Catalog - Pricing, https://help.csod.com/help/csod_0/Content/Catalog/Course_Catalog/Course_Catalog_Pricing.htm
- Course Catalog - General, https://help.csod.com/help/csod_0/Content/Catalog/Course_Catalog/Course_Catalog_-_General.htm
- QUICK START GUIDE - Curricula, https://help.csod.com/help/csod_0/Content/Quick_Start_Guides/Quick_Start_Guide_-_Curricula.htm

## Related boilerplates

CS-08 Create, maintain, and re-version curricula; CS-10 Subscription curricula short steps; CS-18 Set availability on a learning object; CS-20 Reserve a course number; CS-23 User records; CS-27 Learning assignments; CS-36 Pricing by organization unit.
