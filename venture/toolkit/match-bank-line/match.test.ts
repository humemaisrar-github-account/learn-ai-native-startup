// Failure tests for the bank-line matcher (Step 3). They are written before match.ts exists:
// every test must fail until the function is right. The rules are in SPEC.md.
//
// The function match.ts must export:
//   matchBankLine(bankLine: BankLine, transactions: BankLine[]): MatchResult
// where a BankLine is { amount: number; date: string; currency: string; reference?: string },
// dates are ISO ("YYYY-MM-DD"), and amounts are signed (purchase/payment positive, refund negative).
// MatchResult is one of:
//   { status: "matched", transaction }          one transaction meets every rule
//   { status: "no_match" }                      no transaction meets the rules
//   { status: "ambiguous", candidates }         more than one transaction meets the rules
//   { status: "needs_review" }                  the bank line is in another currency

import { describe, expect, it } from "vitest";
import { matchBankLine } from "./match.js";

type BankLine = { amount: number; date: string; currency: string; reference?: string };

type MatchResult =
  | { status: "matched"; transaction: BankLine }
  | { status: "no_match" }
  | { status: "ambiguous"; candidates: BankLine[] }
  | { status: "needs_review" };

const run = (bankLine: BankLine, transactions: BankLine[]): MatchResult =>
  matchBankLine(bankLine, transactions) as MatchResult;

// A unique match: same amount, currency and reference, and dates within three days.
// Case 1: PKR 12,500.00 on 3 March with reference INV-1042 matches the recorded
// PKR 12,500.00 on 2 March with the same reference, not an older, different transaction.
it("case 1: matches the one transaction that satisfies every rule", () => {
  const bankLine: BankLine = { amount: 12500, date: "2026-03-03", currency: "PKR", reference: "INV-1042" };
  const other: BankLine = { amount: 9000, date: "2026-03-01", currency: "PKR", reference: "INV-1039" };
  const match: BankLine = { amount: 12500, date: "2026-03-02", currency: "PKR", reference: "INV-1042" };

  expect(run(bankLine, [other, match])).toMatchObject({ status: "matched", transaction: match });
});

// Case 2 (boundary): dates exactly three days apart still match ("no more than three days").
it("case 2: matches when the dates are exactly three days apart", () => {
  const bankLine: BankLine = { amount: 6200, date: "2026-03-05", currency: "PKR", reference: "INV-2001" };
  const match: BankLine = { amount: 6200, date: "2026-03-08", currency: "PKR", reference: "INV-2001" };

  expect(run(bankLine, [match])).toMatchObject({ status: "matched", transaction: match });
});

// Case 3: dates four days apart are more than three days apart, so there is no match.
it("case 3: does not match when the dates are more than three days apart", () => {
  const bankLine: BankLine = { amount: 6200, date: "2026-03-05", currency: "PKR", reference: "INV-2001" };
  const candidate: BankLine = { amount: 6200, date: "2026-03-09", currency: "PKR", reference: "INV-2001" };

  expect(run(bankLine, [candidate])).toMatchObject({ status: "no_match" });
});

// Case 4: the bank line has a reference, so a transaction with a different reference cannot match.
it("case 4: does not match when the bank line's reference differs from the transaction's", () => {
  const bankLine: BankLine = { amount: 12500, date: "2026-03-05", currency: "PKR", reference: "INV-1042" };
  const candidate: BankLine = { amount: 12500, date: "2026-03-04", currency: "PKR", reference: "INV-1043" };

  expect(run(bankLine, [candidate])).toMatchObject({ status: "no_match" });
});

// Case 5 (awkward: two possible matches): the bank line has no reference, and two recorded
// transactions both satisfy the rules. The function must report ambiguity, not pick one.
it("case 5: reports an ambiguous result when two transactions satisfy every rule", () => {
  const bankLine: BankLine = { amount: 4000, date: "2026-03-14", currency: "PKR" };
  const first: BankLine = { amount: 4000, date: "2026-03-13", currency: "PKR" };
  const second: BankLine = { amount: 4000, date: "2026-03-15", currency: "PKR" };

  const result = run(bankLine, [first, second]);

  expect(result).toMatchObject({ status: "ambiguous" });
  expect(result.status === "ambiguous" ? result.candidates : []).toEqual(
    expect.arrayContaining([first, second]),
  );
  expect(result.status === "ambiguous" ? result.candidates.length : 0).toBe(2);
});

// Case 6 (awkward: split payment): a partial payment of PKR 5,000 cannot match an invoice
// recorded for PKR 15,000, because the matching rule requires the same amount.
it("case 6: does not match a split payment to an invoice for the full amount", () => {
  const bankLine: BankLine = { amount: 5000, date: "2026-03-06", currency: "PKR", reference: "INV-3001" };
  const invoice: BankLine = { amount: 15000, date: "2026-03-06", currency: "PKR", reference: "INV-3001" };

  expect(run(bankLine, [invoice])).toMatchObject({ status: "no_match" });
});

// Case 7 (awkward: refund): a refund bank line of PKR 8,000 (negative) must not match a
// recorded purchase of PKR 8,000 (positive), even though the magnitudes are the same.
it("case 7: does not match a refund bank line to a recorded purchase of the same magnitude", () => {
  const bankLine: BankLine = { amount: -8000, date: "2026-03-10", currency: "PKR" };
  const purchase: BankLine = { amount: 8000, date: "2026-03-09", currency: "PKR" };

  expect(run(bankLine, [purchase])).toMatchObject({ status: "no_match" });
});

// Case 8 (awkward: different currency): the business records in PKR, so a USD bank line
// gets no automatic match and is left for human review.
it("case 8: leaves a bank line in a different currency for human review", () => {
  const bankLine: BankLine = { amount: 100, date: "2026-03-12", currency: "USD" };
  const transaction: BankLine = { amount: 100, date: "2026-03-12", currency: "PKR" };

  expect(run(bankLine, [transaction])).toMatchObject({ status: "needs_review" });
});

// Case 9: a refund bank line matches a recorded refund that satisfies every rule.
it("case 9: matches a refund bank line to a recorded refund that satisfies every rule", () => {
  const bankLine: BankLine = { amount: -8000, date: "2026-03-10", currency: "PKR" };
  const refund: BankLine = { amount: -8000, date: "2026-03-09", currency: "PKR" };

  expect(run(bankLine, [refund])).toMatchObject({ status: "matched", transaction: refund });
});

// Case 10: mixed recorded currencies do not establish the business currency,
// even when one transaction otherwise matches the bank line exactly.
it("case 10: requests review when recorded transactions use mixed currencies", () => {
  const bankLine: BankLine = { amount: 100, date: "2026-03-12", currency: "USD" };
  const usdTransaction: BankLine = { amount: 100, date: "2026-03-12", currency: "USD" };
  const pkrTransaction: BankLine = { amount: 100, date: "2026-03-12", currency: "PKR" };

  expect(run(bankLine, [usdTransaction, pkrTransaction])).toMatchObject({ status: "needs_review" });
});

// Case 11 (regression): an invalid date never matches and never throws. An impossible
// date such as 2026-02-30 must not roll over to 2026-03-02.
it("case 11: does not match or throw on an invalid date", () => {
  const transaction: BankLine = { amount: 12500, date: "2026-03-02", currency: "PKR", reference: "INV-1042" };
  const impossibleDate: BankLine = { amount: 12500, date: "2026-02-30", currency: "PKR", reference: "INV-1042" };
  const garbageDate: BankLine = { amount: 12500, date: "not-a-date", currency: "PKR", reference: "INV-1042" };

  expect(run(impossibleDate, [transaction])).toMatchObject({ status: "no_match" });
  expect(run(transaction, [impossibleDate])).toMatchObject({ status: "no_match" });
  expect(run(garbageDate, [transaction])).toMatchObject({ status: "no_match" });
});
