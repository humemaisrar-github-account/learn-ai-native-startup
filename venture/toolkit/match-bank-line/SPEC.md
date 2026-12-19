# Bank-Line Matching Specification

## Purpose

The function matches a bank line to the transaction already recorded for it, or reports that no match was found.

## Inputs and outputs

The function receives one bank line and a list of recorded transactions to compare. The bank line and each recorded transaction include an amount, a date, a currency, and an optional reference.

Amounts are signed: a purchase or payment is positive, and a refund is negative. Dates are ISO dates ("YYYY-MM-DD").

It returns one of three outcomes: one matching transaction, no match, or an ambiguous result when multiple transactions satisfy the matching rules. A bank line in another currency is returned as a fourth outcome, "needs review", with no automatic match.

## Matching rules

- The bank line and recorded transaction must have the same amount.
- Their dates must be no more than three days apart.
- If the bank line includes a reference, the recorded transaction must have the same reference.

## Special-case behavior

- If no recorded transaction meets the matching rules, return a clear no-match result rather than guessing.
- If multiple recorded transactions meet all the matching rules, report an ambiguous match rather than choosing one.
- Do not match a partial bank payment to a recorded invoice for its full amount. If the amounts differ, return no match.
- Do not match a refund bank line to a recorded purchase just because the amounts have the same magnitude. Match it only to a recorded refund that meets all matching rules; otherwise, return no match.
- If the bank line is in a currency different from the business's own currency (the currency of its recorded transactions), return no automatic match and leave the line for human review.

## Cases

1. **Unique match.** A bank line of PKR 12,500.00 dated 3 March with reference "INV-1042", and a recorded transaction of PKR 12,500.00 dated 2 March with reference "INV-1042" → that transaction is returned as the single match.
2. **Date exactly three days apart (boundary).** A bank line dated 5 March and a recorded transaction dated 8 March, with the same amount, currency and reference → match, because the dates are no more than three days apart.
3. **Date more than three days apart.** A bank line dated 5 March and a recorded transaction dated 9 March, with the same amount, currency and reference → no match, because they are four days apart.
4. **Different references.** A bank line with reference "INV-1042" and a recorded transaction of the same amount and currency dated one day earlier with reference "INV-1043" → no match, because the bank line has a reference and it does not match.
5. **Two possible matches (ambiguous).** A bank line of PKR 4,000.00 dated 14 March with no reference, and two recorded transactions of PKR 4,000.00 dated 13 March and 15 March → ambiguous result; the function does not choose between them.
6. **Split payment.** A bank line of PKR 5,000.00 against a recorded invoice of PKR 15,000.00 → no match, because the amounts differ.
7. **Refund.** A refund bank line of PKR 8,000.00 dated 10 March, and the only recorded transaction of that amount is a purchase dated 9 March with no recorded refund meeting the rules → no match; a refund is matched only to a recorded refund that meets all matching rules.
8. **Different currency.** A bank line of USD 100.00 while the business's recorded transactions are in PKR → no automatic match; the line is left for human review.
9. **Refund with a recorded refund.** A refund bank line of PKR 8,000.00 dated 10 March and a recorded refund of PKR 8,000.00 dated 9 March, with the same currency and no conflicting reference → match, because a refund is matched to a recorded refund that meets all matching rules.


