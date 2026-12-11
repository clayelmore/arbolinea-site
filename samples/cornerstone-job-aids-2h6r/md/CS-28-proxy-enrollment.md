---
type: task
id: CS-28
title: Proxy enrollment
kind: Job aid (Cornerstone)
system: Cornerstone OnDemand
version: 0.1 boilerplate
review-by: 2027-06-10
source: Former job aids, checked against Cornerstone public help 2026-12-10
---

# Proxy enrollment

This job aid explains how an LMS administrator enrolls one learner in paid training with Purchase by Proxy in Manage Transactions in Cornerstone, approves the transaction, and changes its amount.

Boilerplate: adapt the placeholders in angle brackets for the organization. Cornerstone screens and menu paths change between releases; confirm each path in the current release before relying on it.

## Purpose

Manage Transactions lets an administrator place an order on behalf of a learner. It enrolls one internal or external learner in a learning object (LO), such as an instructor-led training (ILT) session, and records the payment method. The method allows one learner per transaction, and the learner's own shopping cart, payment preferences, and training availability apply. For several learners, or for training without payment, the LMS administrator uses the Learning Assignment Tool instead (see CS-27).

## Who uses this

- LMS administrator: creates, approves, and adjusts transactions.
- <finance contact>: receives the completed transactions for invoicing.

## Before you start

- The portal has the shopping cart turned on, and Manage Transactions has been enabled by Cornerstone Global Customer Support.
- The LMS administrator holds the permissions Proxy Checkout, Transaction Manager - View, and Transaction Manager - Manage, in the eCommerce - Administration category. Price Adjust - Manage allows a price override in the cart.
- The LMS administrator has the learner's name, the training title or session, and the payment details: a purchase order number, an <internal charge reference>, or a training unit key code.
- The organization defines its billing types, for example internal charge and external invoice. The administrator knows which applies to the learner.

## Steps

### Create the transaction

1. **Open Manage Transactions.** The LMS administrator selects Admin > Tools > Learning > E-Commerce > Manage Transactions.
2. **Start a new transaction.** In the Transactions section, the LMS administrator selects Create New Transaction. The Purchase by Proxy page opens.
3. **Select the user.** The LMS administrator opens the Select User pop-up, searches, and selects the learner. Only one user can be selected; to change it, the administrator removes the name and selects another.
4. **Search for the training.** The LMS administrator selects the plus icon to the right of the Select Items heading, selects the training type, enters enough of the title to find it, and searches. Items already in the learner's cart show by default.
5. **Select the session.** For ILT, the LMS administrator expands the event to show its sessions and selects the correct session. The help does not describe this view; confirm it in the current release.
6. **Confirm the selection.** The LMS administrator selects Done. The items appear under Select Items, each set to For User unless the learner may buy for inventory.
7. **Go to checkout.** The LMS administrator selects Next. The learner's shopping cart opens, where a price override can be made, and then the checkout page.
8. **Apply training units, where used.** For payment by training units, the LMS administrator turns on the training units or key code switch, enters the key code, and selects Apply. A coupon and training units cannot be combined.
9. **Choose the payment method.** In the Payment Method list, the LMS administrator selects Purchase Order (Send Bill/PO) and enters the purchase order number or the <internal charge reference> in Reference Number. The field shows only where User Payment Preferences turn it on.
10. **Check the payment details.** The LMS administrator checks the learner's name and billing address and corrects any error before submitting.
11. **Submit the order.** The LMS administrator selects Submit Payment, or Place Order on the Review step of the older checkout. The confirmation opens without a print option; the administrator prints the invoice from the Order Details page if a record is needed. Any active purchase emails go to the learner as the purchaser.

### Approve the transaction

The LMS administrator approves every transaction created by proxy. Until then the transaction shows the status Pending Payment.

12. **Find the transaction.** The LMS administrator opens Manage Transactions, enters the learner's first and last name, and selects Search.
13. **Open the order.** In the Options column, the LMS administrator selects Edit. The Order History Details page opens.
14. **Edit the status.** The LMS administrator selects the Edit icon next to the Pending Payment status.
15. **Complete the order.** The LMS administrator selects Complete from Pending Payment, Complete, and Denied, and selects the Save icon. A completed status can no longer be edited.
16. **Set the billing type.** The LMS administrator selects the correct value in Transaction Billing Type. A wrong or empty billing type stops the invoice from processing correctly. The help does not describe this field, which is likely a custom field; confirm where it appears in the current release.

| Billing type | Use |
|---|---|
| <internal billing type> | Internal training, or training charged between units of the organization. |
| <external billing type> | Training invoiced to an external organization, or delivered under a prepaid contract. |

17. **Save.** The LMS administrator saves the change.

### Change the price or add a charge

18. **Open the order.** The LMS administrator opens Manage Transactions, searches for the learner, and selects Edit, as in steps 12 and 13.
19. **Open the amount editor.** Under Details at the bottom of Order History Details, the LMS administrator selects the Add Refund icon in the Options column. The price adjustment pop-up opens.
20. **Choose refund or charge.** In the Amount list, the LMS administrator selects Refund to reduce the amount and enters the amount to take off, or selects the charge option to add an amount, for example travel or shipping costs for a dedicated class. The help states that refunds apply only to card and training unit payments, and not to items paid entirely by a cost center; confirm how a purchase order refund behaves in the current release.
21. **Enter a note.** The LMS administrator enters a note in Notes. For a refund, the note gives the reason. For a charge, it names the cost, the class dates, and the location.
22. **Submit.** The LMS administrator selects Submit. Cornerstone returns to the Details screen.
23. **Record the requester.** Where a sales contact or project manager requested the change, the LMS administrator enters that person's name and email address in Add comment to History, up to 200 characters, and selects the Save icon. Saved comments cannot be edited or deleted.

## Checks

- The learner appears on the session roster or has the training on the transcript.
- The transaction shows the status Complete and the correct billing type.
- Any refund or charge shows in the order details with a note.

## Adapt for the organization

| Placeholder | What to put there |
|---|---|
| <finance contact> | The role or team that invoices transactions. |
| <internal charge reference> | The internal project or cost reference accepted as a payment reference. |
| <internal billing type> | The billing type value used for internal charges. |
| <external billing type> | The billing type value used for external invoices and prepaid contracts. |

## Currency check

- The feature is now named Purchase by Proxy, and the menu path uses E-Commerce.
- The permission names and category, and the shopping cart and support prerequisites, were added from the help.
- The user and item selection now follow the Purchase by Proxy page, including the single-user rule and the For User option.
- The training unit slider became a switch, and Submit became Submit Payment, or Place Order in the older checkout.
- Approval now uses the Edit icon beside Pending Payment instead of an Edit Order button, and the refund window opens from the Add Refund icon.
- The help does not describe the session view in step 5, Transaction Billing Type, or refunds of purchase orders, so these are unverified.

## Sources

Cornerstone OnDemand help, checked on 2026-12-10, all pages last published 2026-12-07:

- Manage Transactions Overview, https://help.csod.com/help/csod_0/Content/Manage_Transactions/Manage_Transaction_Overview.htm
- Purchase by Proxy Overview, https://help.csod.com/help/csod_0/Content/Manage_Transactions/Purchase_by_Proxy_Overview.htm
- Create Purchase by Proxy, https://help.csod.com/help/csod_0/Content/Manage_Transactions/Create_Purchase_by_Proxy.htm
- Create Purchase by Proxy - Shopping Cart and Checkout, https://help.csod.com/help/csod_0/Content/Manage_Transactions/Create_Purchase_by_Proxy_Shopping_Cart_Checkout.htm
- Checkout Process, https://help.csod.com/help/csod_0/Content/User/Learning/Shopping_Carts/Checkout_-_New_Shopping_Experience.htm
- My Account - Orders - Order Details (Old), https://help.csod.com/help/csod_0/Content/User/Home/My_Account/Order_History_Details.htm
- My Account - Order History Details (Old) - Refunds/Price Adjustments, https://help.csod.com/help/csod_0/Content/User/Home/My_Account/Order_History_Details_-_Refunds.htm
- Refunds Overview, https://help.csod.com/help/csod_0/Content/Manage_Transactions/Refunds_Overview.htm

## Related boilerplates

CS-27 Learning assignments; CS-29 Withdraw an enrollment; CS-36 Pricing by organization unit.
