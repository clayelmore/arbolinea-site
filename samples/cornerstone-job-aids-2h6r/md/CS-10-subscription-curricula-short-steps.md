---
type: task
id: CS-10
title: Subscription curricula short steps
kind: Job aid (Cornerstone)
system: Cornerstone OnDemand
version: 0.1 boilerplate
review-by: 2027-06-10
source: Former job aids, checked against Cornerstone public help 2026-12-10
---

# Subscription curricula short steps

This job aid gives the learning management system (LMS) administrator the short checklist for setting up a subscription curriculum in Cornerstone and for adding a pricing row after each sale.

Boilerplate: adapt the placeholders in angle brackets for the organization. Cornerstone screens and menu paths change between releases; confirm each path in the current release before relying on it.

## Purpose

This checklist is the quick reference version of CS-09. It covers 4 tasks: creating a new subscription curriculum, converting an existing curriculum, adding a pricing row after a sale, and adding new online courses later. CS-09 gives the reasons and the field-level detail.

## Who uses this

The LMS administrator performs every step. The sales contact supplies the sale details.

## Before you start

- The LMS administrator holds the permission Curricula Admin - Manage, in the Learning - Administration category, which grants creating and editing curricula. Confirm in the current release which permission controls pricing rules on a curriculum.
- The placeholder online class, the reserved course number, the subscription subject, and the list price are ready. See CS-09.

## Steps

### Create a new subscription curriculum

1. **Create the curriculum.** The LMS administrator creates the curriculum by the standard process and data entry rules in CS-08, starting from Admin > Tools > Learning > Catalog Management > Curricula and Create a New Curriculum, and selects Training Details Page as the player.
2. **Set the audience.** The LMS administrator sets the intended audience field to customers and partners.
3. **Flag it for subscription.** The LMS administrator sets <subscription eligibility field> to Yes.
4. **Set availability.** The LMS administrator sets availability to <external availability group>.
5. **Set pricing.** On the Pricing step the LMS administrator selects Curriculum Price, sets the currency to <default currency>, and enters <subscription list price> in Default Price. The currency changes before the price is entered.
6. **Add no discount rows.** The LMS administrator adds no further pricing or discount rows to a new subscription curriculum.
7. **Build the structure.** The LMS administrator adds only online classes and videos. Exactly one item is required: a placeholder course that never completes, so the curriculum stays on the learner's active transcript. Every other item is optional.

### Use an existing curriculum

8. **Flag it for subscription.** The LMS administrator sets <subscription eligibility field> to Yes.
9. **Confirm the conditions.** The LMS administrator confirms that availability is <external availability group>, curriculum pricing is set, the structure holds only online classes and videos, and one required placeholder item never completes.
10. **Add the sale pricing row.** The LMS administrator adds a pricing row for the group or division of the sale, as in steps 13 to 22.

### After a sale

11. **Get the learner names.** The sales contact sends the names of the subscription learners to the LMS administrator as soon as possible.
12. **Request the group.** The LMS administrator, or the person who manages groups in <group request route>, creates a group for this sale. The group owner reports the group name to the LMS administrator.
13. **Open the Pricing step.** The LMS administrator opens the curriculum for editing from Admin > Tools > Learning > Catalog Management > Curricula and goes to its Pricing step. Curriculum pricing cannot be edited in the Course Catalog.
14. **Create the rule.** Under Create Pricing LOs by OU Rules, the LMS administrator uses the OU drop-down list to add a rule. Learning object (LO) and organizational unit (OU) are the Cornerstone terms in this label. A learning object accepts at most 120 rules.
15. **Choose the criteria.** The LMS administrator selects Group or Division as the criteria.
16. **Select the sale group.** The LMS administrator finds and selects the group created for this sale, or the customer division.
17. **Set the currency.** The LMS administrator updates the currency to <default currency>.
18. **Enter the sold price.** The LMS administrator enters the price agreed in the sale as the Unit Price. The help does not list the fields on a rule row, so confirm the field names in steps 18 to 21 in the current release.
19. **Leave the other price fields blank.** The LMS administrator leaves the remaining boxes on the row empty.
20. **Set the display.** The LMS administrator changes Display to Price Only.
21. **Enter the term.** The LMS administrator enters the subscription term in Link Expiration, for example 365 days for a one-year subscription.
22. **Save the row.** The LMS administrator saves the Pricing step. Where a user falls under more than one rule, Cornerstone applies the highest ranking, and the lowest price between rules of equal ranking.

### Add new online courses

23. **Add a dated section.** When the organization publishes a new online course for external learners, the LMS administrator adds it to the standard subscription curriculum. The administrator adds a new section from the Add Item drop-down list at the bottom of the structure, so learners can see which courses arrived after they registered, and sets its required count to 0 with the Edit icon.

### Report on use

24. **Run the usage report.** The LMS administrator runs <subscription usage report>, which lists the learners in each subscription curriculum and the courses they use.

## Checks

- The new pricing row shows the sale group, the sold price, Price Only, and the Link Expiration term, and the curriculum holds fewer than 120 rules.
- A learner in the sale group sees the expiration date on the transcript.
- The new section of courses carries a required count of 0.

## Adapt for the organization

| Placeholder | What to put there |
|---|---|
| <subscription eligibility field> | The custom field that flags a curriculum as sellable as a subscription. |
| <external availability group> | The availability group that covers all external learner types. |
| <default currency> | The currency the organization prices in. |
| <subscription list price> | The catalog list price for subscription curricula. |
| <group request route> | Where the LMS administrator asks for a new group, if another team manages groups. |
| <subscription usage report> | The report that shows subscription enrollments and course use. |

## Currency check

- The menu path is now Admin > Tools > Learning > Catalog Management > Curricula, and the player choice Training Details Page was added to step 1.
- The pricing option is named Curriculum Price, and curriculum pricing is edited only in Curricula Administration, not in the Course Catalog.
- The 120 rule limit and the ranking rule for overlapping pricing rules were added.
- Not verified in the help: the fields on a pricing rule row (Unit Price, Display, Price Only, and Link Expiration), the currency conversion on change, and <subscription usage report>, which is the organization's own report.

## Sources

Cornerstone OnDemand help, checked on 2026-12-10, all pages last published 2026-12-07:

- Curriculum - Create, https://help.csod.com/help/csod_0/Content/Catalog/Curriculua_Administration/Create_Curriculum/Curriculum_-_Create.htm
- Curriculum - Create - Step 1 - General, https://help.csod.com/help/csod_0/Content/Catalog/Curriculua_Administration/Create_Curriculum/Curriculum_-_Create_-_Step_1_-_General.htm
- Curriculum - Create - Step 4 - Pricing, https://help.csod.com/help/csod_0/Content/Catalog/Curriculua_Administration/Create_Curriculum/Curriculum_-_Create_-_Step_4_-_Pricing.htm
- Curriculum - Create - Step 6 - Structure, https://help.csod.com/help/csod_0/Content/Catalog/Curriculua_Administration/Create_Curriculum/Curriculum_-_Create_-_Step_6_-_Structure.htm
- Course Catalog - Pricing, https://help.csod.com/help/csod_0/Content/Catalog/Course_Catalog/Course_Catalog_Pricing.htm

## Related boilerplates

CS-08 Create, maintain, and re-version curricula; CS-09 Subscription curricula; CS-36 Pricing by organization unit; CS-37 Reporting field reference.
