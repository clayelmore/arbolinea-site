---
type: task
id: CS-36
title: Pricing by organization unit
kind: Job aid (Cornerstone)
system: Cornerstone OnDemand
version: 0.1 boilerplate
review-by: 2027-06-10
source: Former job aids, checked against Cornerstone public help 2026-12-10
---

# Pricing by organization unit

This job aid explains how an LMS administrator adds pricing rows to learning objects in Cornerstone, so that each group of learners sees the right price or no price.

Boilerplate: adapt the placeholders in angle brackets for the organization. Cornerstone screens and menu paths change between releases; confirm each path in the current release before relying on it.

## Purpose

A learning object (LO) in Cornerstone has a default price. Pricing rows on the LO's Pricing tab override that price for learners who match a criterion, such as a division, an organizational unit (OU), or a group. A portal that sells training to external learners uses pricing rows to:

- hide the price from internal learners, so they are not sent to the shopping cart
- give external learners a regional discount based on their country, and
- give partners their agreed discount.

Some organizations apply these rows with a scheduled automation that reads the default price and adds the rows. This job aid describes the rows that achieve the result, and the manual steps to add them. Where an automation exists, the LMS administrator uses this job aid to check its output and to cover the LO types it skips.

## Who uses this

- LMS administrator: adds and checks pricing rows, and maintains the discount groups.
- <pricing owner>: sets the default prices, the regional discounts, and the partner discounts.
- Catalog owner: creates LOs and enters the default price.

## Before you start

- The LMS administrator holds Pricing By OU, in the Learning - Administration category, together with Course Catalog - Update and Course Catalog - View. Pricing By OU cannot be constrained. The administrator also needs rights to create groups.
- Pricing by LO is turned on in the portal. Cornerstone enables it on request to its support team.
- The <pricing owner> has set the default price in <base currency> and the discount rules. All pricing rows use <base currency> (default; a row in another currency can break downstream price reports).
- The User Location OU carries a regional discount for each country (see CS-25). The learner type and division of each external user are set (see CS-23 and CS-24).
- The discount groups below exist. Each is a dynamic group in Cornerstone, built from user criteria. They exist only for pricing and are not used in availability settings.

| Group | Criteria | Rank | Use |
|---|---|---|---|
| Regional discount, one group per discount band | Users whose User Location carries that band | 2 | Applies the regional discount, for example <regional discount bands>. |
| Partner session discount | Channel partner learners with no regional discount | 1 | Applies the <partner session discount> to sessions. |
| Partner session discount combined with regional discount, one group per band | Channel partner learners whose location carries that band | 1 | Applies the partner discount on top of the regional discount to sessions. |
| Channel partner online class discount | Channel partner learner type | 1 | Applies the agreed discount to online classes. |
| Service partner discount | Service partner learner type | 1 | Applies the agreed discount to online classes and tests. |

### How rank works

A learner can match more than one pricing row on the same LO. Cornerstone uses the rank to choose the price:

- if the matching rows have different ranks, the row with the highest rank (1) applies, and
- if the matching rows have the same rank, the lowest price applies.

An LO can hold at most 120 pricing rules. A rule with no end date stays in force. Every pricing rule set on an LO expires at once if a change is made at the group level, so the discount groups are changed only with the <pricing owner>'s agreement and the rows are checked afterward.

## Steps

### Decide which rows the LO needs

1. **Check the default price.** The LMS administrator opens the LO. Rows are needed only where the default price is greater than 0. If a free LO later receives a price, the rows are added at that point.
2. **Check the LO type.** The LMS administrator uses the table to decide which rows apply.

| LO type | Rows |
|---|---|
| Online class | Internal division row, regional discount rows, channel partner online class row, and service partner row |
| Session | Internal division row (inherited from the event), regional discount rows, and partner session rows |
| Curriculum | Internal division row and regional discount rows, set in Curricula Administration, because the Course Catalog Pricing tab is not available for curricula |
| Test | Internal division row, regional discount rows, and service partner row |
| Material | Internal division row and regional discount rows |
| Event | Internal division row only, added by hand when the event is created |
| Video | None. The Pricing tab is not available for video LOs. |
| Subscription curriculum | A row for the customer group, with an expiration date, set in Curricula Administration (see CS-09; confirm in the current release) |

### Add the internal division row

3. **Open the Pricing tab.** For an online class, test, or material, the LMS administrator goes to Admin > Tools > Learning > Catalog Management > Course Catalog, edits the LO, and opens the Pricing tab. For an instructor-led training (ILT) event or session, the administrator opens the Pricing step during creation, under ILT > Manage Events & Sessions; for a session it is the fifth step. The default price in <base currency> is already entered. The administrator selects Active Pricing to set current rows, or Future Pricing to set rows that start later; Historical Pricing searches past prices by date.
4. **Add the criterion.** The LMS administrator selects the criterion Division, then selects the internal division. The screen refreshes and shows a new row.
5. **Set the row.** On the new row, the LMS administrator sets the currency to <base currency>, the Unit Price to 0.00, and Display to Do Not Display Price. The help does not describe these row fields; confirm their names in the current release.
6. **Save or continue.** The LMS administrator selects Next to continue creating the item, or Save to exit.

Internal learners now see no price in the catalog or on the learning details page, and are not sent to the shopping cart. Only this one row is added for internal learners.

### Add the discount rows

7. **Add a row for each discount group.** On the same Pricing tab, the LMS administrator selects the criterion Group and selects the discount group.
8. **Set the price and rank.** The LMS administrator enters the discounted unit price in <base currency>, calculated from the default price and the group's discount, and sets the rank from the group table.
9. **Repeat and save.** The LMS administrator repeats steps 7 and 8 for each group the LO type needs, then selects Save.
10. **Update rows after a price change.** When the default price changes, the LMS administrator recalculates and updates every discounted row.

## Checks

- An internal test user sees no price and is not sent to the shopping cart.
- An external test user in a discounted country sees the discounted price.
- A channel partner test user in a discounted country sees the combined partner and regional price on a session.
- Every row uses <base currency>.
- The LO holds no more than 120 pricing rules, and the rows are still in place after any change to a discount group.
- If an internal learner reports a price, the LMS administrator checks that the internal division row exists. Where an automation adds rows on a schedule, the administrator asks the learner to check again after the next run, and does not add a second row by hand.
- If an error appears when the default price is changed, the LMS administrator reports it to the <LMS owner>.

## Adapt for the organization

| Placeholder | What to put there |
|---|---|
| <pricing owner> | The role that sets prices and discounts. |
| <base currency> | The currency of all default prices and pricing rows. |
| <regional discount bands> | The regional discount percentages in use, one group per band. |
| <partner session discount> | The discount partners receive on sessions. |
| <LMS owner> | The role that maintains any pricing automation and investigates pricing errors. |

## Currency check

- Named the permission, Pricing By OU, with its category and the permissions it works with, and added that pricing by LO is enabled on request.
- Corrected the curriculum and video rows: the Course Catalog Pricing tab is not available for curricula, programs, or video, and curricula are priced in Curricula Administration.
- Added the menu paths for the Course Catalog and for the session Pricing step, and the Active, Future, and Historical Pricing options.
- Added the limit of 120 pricing rules per LO and the rule that LO pricing rules expire when a group-level change is made; the rank rules were confirmed unchanged.
- Could not verify the row field names Unit Price and Display or the Do Not Display Price option, which the help does not describe.

## Sources

Cornerstone OnDemand help, checked on 2026-12-10, both pages last published 2026-12-07:

- Course Catalog - Pricing, https://help.csod.com/help/csod_0/Content/Catalog/Course_Catalog/Course_Catalog_Pricing.htm
- Create Session - Pricing, https://help.csod.com/help/csod_0/Content/ILT/ILT_Sessions/Create_Session_Pricing.htm

## Related boilerplates

CS-24 Learner type; CS-25 User location; CS-26 Divisions and external organizations; CS-28 Proxy enrollment; CS-09 Subscription curricula; CS-05 Create and maintain instructor-led events.
