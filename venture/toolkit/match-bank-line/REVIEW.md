# Review of match.ts

This file uses the step 3 review checklist. The checklist pass was written by my AI assistant at my request; I read its findings and decided both fixes. All 10 tests in `match.test.ts` pass (10/10), and `npm run typecheck` is clean.

## Who did what

- `SPEC.md` and `match.test.ts` (cases 1 to 9) were drafted by my AI assistant at my request, before `match.ts` existed; I committed them in `1262af1`.
- The first version of `match.ts` was written by my AI assistant at my request, to make every test pass without changing any test.
- First finding (invalid dates): found by my AI assistant in its checklist review pass. I decided the fix and asked for it; the assistant applied it.
- Second finding (mixed currencies): found by Codex's strict senior review, which I asked for. I chose the rule; Codex added Case 10 to `SPEC.md`, case 10 to `match.test.ts`, and the currency guard to `match.ts`.

## Checklist

### Does the code do only what the spec says?

Not in its first version — see **First finding** and **Second finding** below. Once those two gaps were fixed, the code follows the matching rules (same signed amount, same currency, dates within three days including the boundary, and the reference rule when the bank line has one) and returns the four outcomes the spec names. The signed amount comparison is what makes a refund (−8000) not match a purchase (+8000) and match a recorded refund instead (cases 7 and 9). The candidate filter makes the ambiguous case return every candidate instead of picking one (case 5). The date helper had added two behaviours the spec never asked for (throwing on a bad date, and silently rolling an impossible date into the next month), and the currency check let a mixed list slip through; both were fixed after this review, and Case 10 was added to the spec.

### Did Claude change a test to make it pass?

No. Cases 1 to 9 in `match.test.ts` are unchanged since my commit `1262af1` ("step-03: spec and failing tests for the bank-line matcher"), which came before `match.ts` existed. Case 10 was added on purpose during the review round, after the strict review found the mixed-currency gap, as part of that fix. No existing test was edited, skipped or deleted.

### Is any case in the spec untested?

Every case in `SPEC.md` (cases 1 to 10) has a test in `match.test.ts`:

| Spec case | Test |
| --- | --- |
| 1. Unique match | covered |
| 2. Date exactly three days apart (boundary) | covered |
| 3. Date more than three days apart | covered |
| 4. Different references | covered |
| 5. Two possible matches (ambiguous) | covered |
| 6. Split payment | covered |
| 7. Refund versus purchase | covered |
| 8. Different currency | covered |
| 9. Refund with a recorded refund | covered |
| 10. Mixed recorded currencies | covered, added during this review |

Gaps in the tests, which are not spec cases but worth a test later:

- an empty transaction list (no recorded transactions to compare against);
- a bank line with a reference compared with a transaction that has no reference;
- more than two candidates in the ambiguous case (the test only checks two);
- an invalid date (checked with Node when the date fix was applied, but not in `match.test.ts`; see the fix checked below).

### What happens with empty input, a wrong type or a huge list?

- **Empty input:** with an empty transaction list, the currency set is empty, so `needs_review` is skipped and there are no candidates; the function returns `no_match`. That is reasonable (nothing to match against), though the spec does not say so.
- **Wrong type:** the types (`BankLine`, `MatchResult`) are checked by TypeScript before the code runs (`npm run typecheck` is clean). At runtime, if something passes a non-string date such as `undefined`, the format check in `dayNumber` fails and the transaction is not a candidate, so the function returns `no_match` instead of crashing.
- **Huge list:** one pass collects the recorded currencies into a `Set` and one `filter` pass checks the candidates, so it is linear in the size of the list. One pass each and no retry loops, so a large list is fine.

### Is there anything I can't explain?

Nothing in the code is left unexplained. Every function has one job:

- `dayNumber` turns a real ISO date into a whole number of days since 1970 so two dates can be subtracted, and returns `null` when the date is not valid.
- `isCandidate` checks one transaction against the four matching rules.
- `matchBankLine` works out the recorded currencies: more than one returns `needs_review`; one that differs from the bank line's currency returns `needs_review`; then it filters candidates and returns `no_match`, `ambiguous` or `matched` depending on how many are left.
- `Date.UTC` and the date check inside `dayNumber` build the date in UTC and confirm the calendar date round-trips unchanged, so impossible dates such as `2026-02-30` are rejected instead of rolled over.

## First finding: invalid dates (found by my AI assistant in its review pass)

**The code adds date-error behaviour the spec never asked for, and one kind of bad date silently passes through as a different real date.**

In the first version of `match.ts`, `dayNumber` used `Date.parse`:

```ts
const ms = Date.parse(`${isoDate}T00:00:00Z`);
if (Number.isNaN(ms)) throw new RangeError(`Invalid ISO date: ${isoDate}`);
```

`SPEC.md` says dates are ISO dates ("YYYY-MM-DD") and names exactly four outcomes. It never says the function should throw. My AI assistant tried bad dates during its review pass and got two problems:

- `2026-02-30` is not a real date, but `Date.parse` does not return `NaN` for it — it rolls over to `2026-03-02` (`new Date(Date.parse("2026-02-30T00:00:00Z")).toISOString()` gives `2026-03-02`). So a bank line with a typo date `2026-02-30` would be treated as 2 March and could match a transaction dated 2 March. The function silently changed the date instead of refusing it.
- A garbage date such as `not-a-date` or `2026-13-01` returns `NaN` and throws `RangeError`, which crashes the whole run instead of returning one of the spec's four outcomes.

This came from the checklist questions "Does the code do only what the spec says?" and "What happens with a wrong type?". The assistant recorded the finding here before fixing it. I read the finding and asked for the fix: reject invalid dates instead of crashing or rolling them over.

**Fix (applied by my AI assistant).** `dayNumber` no longer uses `Date.parse`. It now checks that the string looks like `YYYY-MM-DD` and that the date is a real calendar date, by building it with `Date.UTC` and checking that the year, month and day come back unchanged. An invalid date returns `null` instead of throwing, and a transaction with an invalid date is never a candidate, so the function returns `no_match` — one of the spec's four outcomes — instead of crashing.

**Fix checked.**

- All tests still pass, and cases 1 to 9 in `match.test.ts` are unchanged.
- `npm run typecheck` is clean.
- `2026-02-30`, `2025-02-29`, `2026-13-01` and `not-a-date` all return `no_match`; a valid date such as `2024-02-29` still matches normally.

## Second finding, from Codex's strict review: mixed currencies

I asked Codex for a strict senior review of `match.ts` against `SPEC.md`, and it found a gap the nine tests did not catch. The first version worked out the business currency from the transaction list by asking whether any transaction used the bank line's currency. If the list held both PKR and USD, a USD bank line passed that check and could auto-match a USD transaction, even though a mixed list cannot say which currency the business keeps its books in.

My decision: a transaction list with more than one currency returns `needs_review` without an automatic match, and the function signature and cases 1 to 9 stay unchanged. Codex applied it: it added the rule and Case 10 to `SPEC.md`, added case 10 to `match.test.ts`, and changed `match.ts` so it collects the recorded currencies first: more than one returns `needs_review`; one that differs from the bank line's currency returns `needs_review`; only then do the matching rules apply.

**Checked:** 10 of 10 tests pass and `npm run typecheck` is clean.
