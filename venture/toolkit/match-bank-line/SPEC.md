# Bank-Line Matching Specification

## Purpose

The function matches a bank line to the transaction already recorded for it, or reports that no match was found.

## Inputs and outputs

The function receives one bank line and a list of recorded transactions to compare. The bank line and each recorded transaction include an amount, a date, a currency, and an optional reference.

Amounts are signed: a purchase or payment is positive, and a refund is negative. Dates are ISO dates ("YYYY-MM-DD").

It returns one of four outcomes: `matched` with the single matching transaction, `no_match` when no transaction qualifies, `ambiguous` when multiple transactions qualify, or `needs_review` when the bank line is in a currency different from the business's currency.

## Matching rules

- The bank line and recorded transaction must have the same amount.
- The bank line and recorded transaction must use the same currency for an automatic match.
- Their dates must be no more than three days apart.
- If the bank line includes a reference, the recorded transaction must have the same reference.

## Special-case behavior

- If no recorded transaction meets the matching rules, return a clear no-match result rather than guessing.
- If multiple recorded transactions meet all the matching rules, report an ambiguous match rather than choosing one.
- Do not match a partial bank payment to a recorded invoice for its full amount. If the amounts differ, return no match.
- Do not match a refund bank line to a recorded purchase just because the amounts have the same magnitude. Match it only to a recorded refund that meets all matching rules; otherwise, return no match.
- If the bank line is in a currency different from the business's own currency (the currency of its recorded transactions), return no automatic match and leave the line for human review.
- If the recorded transactions contain more than one currency, the business currency cannot be determined from this input. Return `needs_review` without attempting an automatic match, even if a transaction uses the bank line's currency.
- An invalid date (not a real calendar date in `YYYY-MM-DD` form, such as `2026-02-30` or `not-a-date`) never causes an error and never matches: a bank line or recorded transaction with an invalid date cannot qualify for a match, so the result is `no_match` (unless a currency rule above already requires `needs_review`). An impossible date such as `2026-02-30` must not roll over to another day.

## Cases

1. **Unique match.** A bank line for PKR 12,500.00 dated `2026-03-03` with reference `INV-1042` is compared with a recorded transaction for PKR 12,500.00 dated `2026-03-02` with the same reference. A different transaction for PKR 9,000.00 dated `2026-03-01` has reference `INV-1039`. Expected result: return the PKR 12,500.00 transaction as the single match.
2. **Date exactly three days apart (boundary).** A bank line dated `2026-03-05` and a recorded transaction dated `2026-03-08` have the same amount, currency, and reference. Expected result: match; three days is within the allowed limit.
3. **Date more than three days apart.** A bank line dated `2026-03-05` and a recorded transaction dated `2026-03-09` have the same amount, currency, and reference. Expected result: `no_match`; the dates are four days apart.
4. **Different references.** A bank line dated `2026-03-05` with reference `INV-1042` and a transaction dated `2026-03-04` with reference `INV-1043` have the same amount and currency. Expected result: `no_match`; a provided reference must match.
5. **Two possible matches (ambiguous).** A bank line for PKR 4,000.00 dated `2026-03-14` has no reference. Two recorded transactions for PKR 4,000.00 are dated `2026-03-13` and `2026-03-15`, and neither has a reference. Expected result: `ambiguous`; do not choose one.
6. **Split payment.** A bank line for PKR 5,000.00 dated `2026-03-06` is compared with an invoice recorded for PKR 15,000.00 on the same date. Expected result: `no_match`; the amounts differ.
7. **Refund versus purchase.** A refund bank line for -PKR 8,000.00 dated `2026-03-10` is compared with a purchase for PKR 8,000.00 dated `2026-03-09`. Expected result: `no_match`; a refund must not match a purchase with the same amount magnitude.
8. **Different currency.** A bank line for USD 100.00 dated `2026-03-12` is compared with a recorded PKR 100.00 transaction on the same date. Expected result: `needs_review`; do not make an automatic match across currencies.
9. **Refund with a recorded refund.** A refund bank line for -PKR 8,000.00 dated `2026-03-10` is compared with a recorded refund for -PKR 8,000.00 dated `2026-03-09`; neither has a reference. Expected result: return the recorded refund as the single match.
10. **Mixed recorded currencies.** A bank line for USD 100.00 dated `2026-03-12` is compared with a list containing a USD 100.00 transaction and a PKR 100.00 transaction, both dated `2026-03-12`. Expected result: `needs_review`; the mixed list does not establish the business currency, so do not automatically match the USD transaction.
11. **Invalid date.** A bank line for PKR 12,500.00 dated `2026-02-30` (not a real calendar date) with reference `INV-1042` is compared with a recorded transaction for PKR 12,500.00 dated `2026-03-02` with the same reference. Expected result: `no_match`; an impossible date must not roll over to another day and must not throw. A garbage date such as `not-a-date`, or an invalid date on the recorded transaction instead, also returns `no_match`.


