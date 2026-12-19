Done when: I have written a one-page spec with at least six cases, including at least two awkward cases, and hand-written failing tests before any code; the matching function passes all unchanged tests; the tests were committed before the code or their order is explained in NOTES.md; and REVIEW.md uses the checklist to record one real mistake in the agent-written code that I caught.

Route: On my own

# Step 3 notes: Code You Can Direct

## What I did

- `venture/toolkit/match-bank-line/SPEC.md`: one page with the inputs and four outcomes (`matched`, `no_match`, `ambiguous`, `needs_review`), the matching rules (same signed amount, same currency, dates within three days, the reference if the bank line has one) and 11 cases, including the awkward ones: two possible matches, a split payment, a refund against a purchase, a foreign currency, a refund against a recorded refund, a mixed-currency list and an invalid date. The skeleton came from an earlier session with Codex; my AI assistant completed the Cases section and the signed-amount rule at my request.
- `match.test.ts`: my AI assistant wrote one failing test per case (cases 1 to 9) from the spec, before any code existed, and showed all nine failing. I committed the spec and the tests in `1262af1`.
- `match.ts`: my AI assistant wrote the first version at my request, until every test passed, without changing any test.
- First finding: in its review pass with the checklist, my AI assistant found a real mistake in that first version: `Date.parse` turned `2026-02-30` silently into `2026-03-02` and threw `RangeError` on a garbage date. I decided the behaviour and asked for the fix: a strict date check, and an invalid date returns `no_match`. The assistant applied it.
- Second finding: I asked Codex for a strict review against the spec, and it found a second gap: the business currency was inferred from the transaction list, so a mixed PKR+USD list could auto-match a USD bank line. I chose the rule: a mixed list returns `needs_review`, and the signature and cases 1 to 9 stay unchanged. Codex added the rule and Case 10 to `SPEC.md`, test 10 to `match.test.ts`, and the mixed-currency guard to `match.ts`.
- Own review: I checked the invalid-date gap that my AI assistant's review had already listed. I searched `match.test.ts` for an invalid-date test (none), and I ran `matchBankLine` with a bank line dated `2026-02-30` against a transaction dated `2026-03-02`: it returned `no_match`. I asked my AI assistant to add the invalid-date rule and Case 11 to `SPEC.md`, case 11 to `match.test.ts` as a regression test, and the `What my own review found` section to `REVIEW.md`. `match.ts` already passed the new test and did not need to change.
- All 11 tests pass and `npm run typecheck` is clean. My AI assistant wrote `REVIEW.md` from the checklist review; I read it, decided both fixes, and answered all 10 practice questions.

## Tests came before the code

- Cases 1 to 9 and their tests were committed in `1262af1` before `match.ts` existed.
- Case 10 was added during the review round, after the first version of `match.ts`, together with the mixed-currency guard. The first version would have auto-matched the USD transaction in case 10, because its check only asked whether any transaction used the bank line's currency.
- Case 11 was added after the code as a regression test during my own review, together with the invalid-date rule in `SPEC.md`. No existing test was changed, skipped or deleted.

## Dr. Gilsdorf review

This is a process review of my work, not an official Board grade.

**Round 1**

- **Correctness: 8/10.** Evidence: 9 of 9 tests passed and the typecheck was clean, but two gaps passed the tests. The first `match.ts` used `Date.parse`, which silently turned `2026-02-30` into `2026-03-02` and threw `RangeError` on `not-a-date` (`REVIEW.md`, "First finding: invalid dates"). It also worked out the business currency from the transaction list, so a mixed PKR+USD list let a USD bank line auto-match a USD transaction (`REVIEW.md`, "Second finding"). Neither case was in `SPEC.md` and neither was tested.
- **Safety, tenant isolation and privacy: 9.5/10 for this toolkit function.** Evidence: no keys, `.env`, personal details or customer data in the folder or the diff; all names and amounts in `SPEC.md` and `match.test.ts` are made-up; the function only compares plain objects and touches no network, database or file.
- **Clarity: 9/10.** Evidence: `SPEC.md` is one page with inputs, four outcomes, rules and cases, and `match.test.ts` names each case; but the spec did not say what the business currency is when the list is mixed, and `REVIEW.md` did not yet record the fixed state.

**Round 2 (after both fixes)**

- **Correctness: 9.5/10.** Evidence: 10 of 10 tests pass (`npm test`), `npm run typecheck` is clean; `dayNumber` checks the `YYYY-MM-DD` shape and that the date is a real calendar date, returning `null` for an invalid one; `matchBankLine` returns `needs_review` when the transaction list has more than one currency (`SPEC.md` Case 10, `match.test.ts` case 10, `match.ts`). Checked with Node: `2026-02-30`, `2025-02-29`, `2026-13-01` and `not-a-date` return `no_match`, and `2024-02-29` still matches.
- **Safety, tenant isolation and privacy: 9.5/10.** Evidence: same as round 1, checked again on the final files; no secrets or personal details in the diff; the function still has no network, database or file access.
- **Clarity: 9.5/10.** Evidence: `SPEC.md` now has the mixed-currency rule and Case 10; `REVIEW.md` records both findings, the fixes and the checks; this file records the decisions and their evidence.

Open items: the extra gaps listed in `REVIEW.md` (empty list, a bank line reference against a transaction with no reference, three or more candidates) are not spec cases and have no tests; they are written down there for later. The invalid-date gap is now covered by the rule and Case 11 in `SPEC.md` and test case 11 in `match.test.ts`.

**After my own review:** the invalid-date rule and Case 11 were added to `SPEC.md`, and case 11 was added to `match.test.ts`; 11 of 11 tests pass and `npm run typecheck` is clean.

## Test assertion exercise

A test passes when the actual value matches the expected value. If the actual value is 4 and the expected value is 5, the test fails because the values differ.

## Practice questions

Practice: 10 of 10 (1 A, 2 B, 3 C D, 4 D, 5 A, 6 B, 7 C, 8 A, 9 D, 10 C)
Missed: none

## Instruction 6: Talk it through with my co-founder

I asked which failure would hurt a customer most that we had not tested yet. Codex's review found one: a mixed-currency transaction list. The first version worked out the business currency from the list, so if it held both PKR and USD, a USD bank line would automatically match a USD transaction, even though the business does not keep its books in USD. I decided the rule myself: a mixed list cannot establish the business currency, so the function returns `needs_review` without an automatic match, and the signature and the original nine tests stay unchanged. Codex added Case 10 to `SPEC.md` and `match.test.ts`, and the mixed-currency guard to `match.ts`. The decision is in `venture/docs/decision-log.md`.

The part of the code I must be able to explain before trusting it: `matchBankLine`'s currency check (how it decides between `needs_review` and matching), `isCandidate` (the four matching rules), and `dayNumber` (why an impossible date like `2026-02-30` is rejected).

## What I would do differently

- I would write the spec, the failing tests and the first review pass myself instead of asking my AI assistant, and put a bad-date case and a mixed-currency case in `SPEC.md` and the tests before the first build, so the tests would catch what the reviews later found. I would also write down in the spec what "the business's currency" means when the transaction list is mixed.

## Reflection

- What I learned: I learned the build method: the spec and the failing tests come before the code, the AI writes the code until they pass, and a checklist review catches what the tests miss. In this step I asked my AI assistant to draft the spec, the tests, the code and the review pass; the two real gaps (`Date.parse` turning a bad date into a different real day, and the mixed-currency currency check) were found by AI reviews, not by me, and I decided how to fix each one. I later verified the invalid-date gap myself, and it is now closed with a spec rule and a regression test.
- What was hard, and how I got past it: Trusting that passing tests meant the code was right was hard: all nine tests passed while two real gaps were still hiding. The findings showed why, and I decided each fix. I then went back myself to the invalid-date gap the AI's review had listed, confirmed `match.test.ts` had no test for it and that `2026-02-30` returned `no_match`, and added the spec rule and case 11 so the fix is protected. I still have to go through `match.ts` myself, function by function, until I can explain each one without help.
- What I will learn next on my own: I want to read TypeScript well enough to review a small module myself, without help, and to list awkward inputs (bad dates, mixed currencies, empty lists) in a spec before writing the tests.
