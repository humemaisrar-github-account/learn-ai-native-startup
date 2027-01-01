# Review contract

Version 1, 27 December 2026. Applies to Ledger Desk's monthly bookkeeping output for one-outlet neighbourhood kiryana and grocery shops (1–5 staff, cash and bank): the classified entries, the monthly close, the profit-and-loss and the cash summary.

## What the reviewer checks in each output

1. **Completeness and tie-out.** Every transaction in the period appears once; opening and closing cash and bank balances agree with the shop's records and bank statement; the profit-and-loss and cash summary add up.
2. **Rules.** Every classification cites an approved rule from `venture/ksor/knowledge/rules/` and applies it correctly (for example: Rule 1 business-expense test, Rule 2 personal spending, Rule 3 mixed-use bills, Rule 4 lasting assets, Rule 5 repairs vs new asset, Rule 6 drawings and contributions, Rule 10 depreciation, Rule 13 accounting method, Rule 19 advances, Rule 20 deposits).
3. **Evidence.** Every entry points to its receipt, invoice, bank line or owner confirmation; a missing or weak record is flagged, not hidden.
4. **Dates and amounts.** Amounts are in exact rupees (PKR), with the correct date under the shop's accounting method (Rules 14–15), and each figure is traceable to the entries behind it.
5. **Unapproved rules.** No draft rule and no rule not in the approved record is used; a case the rules do not cover is flagged as needing the expert's judgment.

## Pass or fail, versus judgment

**Pass or fail — any failure rejects the output:**

- all five checks above pass;
- every entry is either matched to an approved rule or flagged for judgment;
- no unsupported entry is shown as final;
- nothing is delivered to a customer while it is rejected.

**Judgment — the reviewer decides and records the reason:**

- the business share of a mixed-use bill (Rule 3) or of an asset used partly for business (Rule 11), and whether the owner's usage record is enough;
- repair or new asset, including whether a major rebuild or upgrade should be treated as a new asset (Rule 5);
- whether a cost is a fine for breaking a law and so non-deductible (Rule 8);
- whether there are reasonable grounds to believe a debt is irrecoverable (Rule 17);
- whether a refundable deposit has been applied to rent and in what amount (Rule 20);
- any other case the approved rules do not decide.

## What the reviewer signs

For each reviewed set of output, the reviewer signs a line with:

- the shop (an ID or made-up test name, never personal details) and the period covered;
- the record version and the rule IDs applied (for example the `ksor build` version);
- the date and the reviewer's role (for example "Founder" or "Expert (qualified accountant)"), never personal details;
- the outcome: **approved for delivery**, **approved with corrections**, or **rejected**;
- what the reviewer checked personally and any judgment calls with reasons.

A signature covers only the output and period named. A change after signing needs a new review. The AI never signs.

## When the reviewer rejects the work

The reviewer marks it **rejected**, lists the failed checks or entries with the rule or evidence involved, and nothing goes to the customer. The output is corrected and sent back for a new review. If the problem is a wrong or missing rule, the rule is paused and changed only through the approved record (expert approval, or founder approval after checking the primary source while no expert is appointed), then the output is rerun and reviewed again. Every rejection, reason and resolution is kept in the review log.

## Who signs before a customer relies on the output

Version 1 is signed by the founder. For now, the worker's output is for testing only and is not delivered to a customer until one of these signs:

1. the committed expert (a qualified accountant), once found, who also re-approves the twenty rules; or
2. a paid review by a qualified professional; or
3. the customer's own qualified professional, at the first pilot.

That signer reviews the output under this contract before a customer relies on it.

Signed for version 1: Founder (human:founder)

Signature: Founder (human:founder)    Date: 27 December 2026
