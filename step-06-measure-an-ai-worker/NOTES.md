# Step 6: Measure an AI Worker — Notes

Done when: `venture/toolkit/tiny-worker/golden/cases.jsonl` has twenty made-up Ledger Desk bank-line cases (15 common, 3 awkward, 2 costly to get wrong), five held out, with every expected answer set with my expert; the Promptfoo eval checks the category by code and the reason by a rubric judge; `eval-report.md` reports the rest and held-out scores, failures, and cost per case and per job on two models; I have chosen the model and recorded why; Defence 1 is linked at the top of `NOTES.md`; a second AI reviewed the work; and `NOTES.md` has my Gilsdorf grades, practice score and reflection, committed, tagged `step-06-done` and pushed.

Route: On my own

Defence 1: pending — record the five-minute defence and put its link here before tagging.

## What I did

I wrote twenty made-up Ledger Desk bank-line cases in `venture/toolkit/tiny-worker/golden/cases.jsonl` (15 common, 3 awkward, 2 costly to get wrong; 5 marked held out), each with an expected chart code, why it is right and what the owner should confirm. I set up Promptfoo in `venture/toolkit/tiny-worker/` with `promptfooconfig.yaml`, `promptfooconfig.heldout.yaml`, `provider.ts` (the tiny worker as a custom TypeScript provider for both models) and `grader.ts` with `rubric-prompt.txt`. The category is checked by code only (`src/answer.ts` extracts the chart code and a JavaScript assertion compares it with the expected code); only the reason goes to the model judge with `sound`, `weak` and `wrong` labels. `src/prices.ts` holds the paid prices read on 26 December 2026 and works out each call's cost from input, output and thinking tokens; `scripts/report.ts` turns Promptfoo's JSON results into `eval-report.md`. Commands: `npm run typecheck`, `npm test` (23 tests), `npm run eval`, `npm run eval:heldout`, `npm run report`.

Results: on the 15 dev cases, `gemini-3.5-flash-lite` passed 14/15 and `gemini-3.1-flash-lite` passed 15/15; on the 5 held-out cases both passed 5/5. All 20 cases cost $0.010433 on `gemini-3.5-flash-lite` ($0.000522 per job) and $0.007056 on `gemini-3.1-flash-lite` ($0.000353 per job) at paid-tier prices. The runs used the Gemini free tier, so the actual bill was $0. The only failure was `gd-08` on `gemini-3.5-flash-lite`: the code check passed, but the judge marked the reason `weak` because the worker asked the owner to confirm shop versus personal use instead of repair versus new purchase.

## Expected answers: draft status

The twenty expected answers in `golden/cases.jsonl` were drafted by the AI domain expert from the shop chart in `src/tool.ts` and the five rules in `venture/skills/business-or-personal/SKILL.md` (the same "no human expert yet" route used in step 4), and I confirmed all twenty on 26 December 2026 after checking the table of bank lines and categories. They are still **AI drafts confirmed by the founder**, not answers reviewed or signed by a human accountant. A qualified professional must sign anything a customer relies on.

## Model choice

I chose `gemini-3.1-flash-lite` (the cheaper model) for this job on 26 December 2026. Evidence from `eval-report.md`: dev 15/15 (100%) at $0.000354 per job and held-out 5/5 (100%) at $0.000349 per job; the current `gemini-3.5-flash-lite` scored 14/15 dev and 5/5 held-out at $0.000522 per job; the cheaper model added no failures and cost about 32% less per job. I weighed staying on `gemini-3.5-flash-lite` and running a larger eval first, and kept the limits in view: only 5 held-out cases, and the judge is the same model as the current worker. What would change my mind: a larger independent golden set (30-50 cases, especially costly ones) judged by a different model or a qualified accountant showing the cheaper model makes a costly mistake or falls below the quality bar, or a change in model availability or pricing. Recorded in `venture/docs/decision-log.md`.

## Quality bar before charging

I chose my quality bar with my co-founder on 26 December 2026: before charging, the worker must score at least **95% overall on an independent golden set of 50 or more cases**, pass **100% of the costly cases**, and the owner still confirms every classification. I chose it from what a customer needs, not from our 20/20 result: a wrong costly classification (such as a new freezer as a repair, or an owner's deposit as sales) distorts profit and tax, and 5 held-out cases are too few to prove readiness. This is a bar to meet before charging, not a claim that the current 20-case result meets it. Recorded in `venture/docs/decision-log.md`. What would change it: real pilot evidence or a qualified accountant showing a different risk threshold.

## Dr. Gilsdorf review rounds

This is a process review of my work, not an official Board grade.

**Round 1 (first full implementation and eval)**

- **Correctness: 8/10.** Evidence: both Promptfoo runs completed with no provider or judge errors (30 dev rows and 10 held-out rows); the code category check passed on every row; the judge returned valid labels; `npm run typecheck` and 23 unit tests passed. Deduction: the first report script treated Promptfoo's `row.error` (which holds the failed rubric's reason) as a worker error and printed the judge's sentence twice under `gd-08`; the judge first chosen, `gemini-3.6-flash`, timed out during the debug eval and was replaced with `gemini-3.5-flash-lite`.
- **Evidence and honesty: 9/10.** Evidence: the dev and held-out splits were kept separate, each failure lists the worker's answer and the right answer, paid prices carry the date read, and the report says the actual bill was $0 on the free tier. Deduction: the twenty expected answers were AI drafts pending my confirmation, and the judge shares a model with the current worker.
- **Clarity: 8.5/10.** Evidence: one prices file, one prompt provider, one code extractor, one report script, and a per-case table with tokens and cost. Deduction: a comment in `grader.ts` still said the judge used a different model after the switch.

**Round 2 (after the fixes and the independent second-AI review)**

- **Correctness: 9.5/10.** Evidence: fixed the report script so only a provider response error counts as a worker error and regenerated `eval-report.md`; fixed the `grader.ts` comment; the independent reviewer recomputed the summary counts, tokens and costs from the JSON results, found them exact, and regenerating the report produced a byte-identical file; typecheck and 23 tests pass. I confirmed all twenty expected answers on 26 December 2026. Remaining note: `gd-08`'s single failure is a strict-rubric reading.
- **Evidence and honesty: 9.5/10.** Evidence: the full failure with the worker's answer is in `eval-report.md`; the report and `grader.ts` disclose that the judge is `gemini-3.5-flash-lite` and why; every `expected_source` field and the notes say the expected answers are AI drafts, not human-accountant verified; no secrets, real people's details or customer data are in the work (confirmed by the work-checker and the independent reviewer).
- **Clarity: 9/10.** Evidence: the report explains how each answer is checked, lists scores and costs separately for dev and held-out, lists failures the cheaper model added (none), and gives per-case tokens and cost for both models.

## Second AI review

A separate AI reviewed the work before commit without seeing any Gilsdorf grades. It verified the 20-case mix (15 common, 3 awkward, 2 costly; 5 held out: `gd-04`, `gd-07`, `gd-10`, `gd-16`, `gd-19`), checked that dev and held-out results do not leak, recomputed every summary count, token total, cost and per-job cost from the JSON results, confirmed that the category is checked by a JavaScript assertion and only the reason by the rubric judge, scanned for secrets, personal details and tracked files, and ran typecheck and the 23 unit tests. Verdict: the technical part passes with no blockers. It flagged only the pending founder-side items (NOTES and decision log) and that `gd-08`'s failure is a strict reading of the rubric; the report keeps that failure visible and accurate. At the time of the review the expected answers were AI drafts waiting for my confirmation; I confirmed all twenty afterwards (26 December 2026), and they remain AI drafts, not human-accountant verified.

## What I would do differently

- I would settle the twenty expected answers with my expert before the first full eval run, so the golden set is confirmed before any score is reported.
- I would plan a different model family for the judge from the start (and a fallback when `gemini-3.6-flash` timed out), so the judge would not share a model with the current worker.
- I would test the report script on a deliberately failing fake result before running the full eval, so the mislabelled worker error on `gd-08` was caught before the first report was generated.

## Practice questions

Practice: 10 of 10 (1 B, 2 D, 3 A C, 4 B, 5 D, 6 A, 7 C, 8 D, 9 C, 10 A)
Missed: none

## Reflection

- What I learned: how to measure an AI worker instead of guessing — twenty golden cases with five held out, code checking the category exactly while a rubric judge grades only the reason, and the cost of a job worked out from tokens at the paid prices; and that a cheaper model (gemini-3.1-flash-lite) can pass every case the dearer one missed and cost about a third less per job.
- What was hard, and how I got past it: the first judge model we tried (gemini-3.6-flash) timed out, so we moved the judge to gemini-3.5-flash-lite and recorded that it is the same model as the current worker; our report script misread Promptfoo's `row.error` (the rubric's sentence on a failed case) as a worker error and printed the judge's reason twice for gd-08, and we fixed it to read only the provider's error and regenerated the report; and gd-08's "weak" reason taught me to keep a failure visible rather than editing the expected answer.
- What I will learn next on my own: how to build a larger independent golden set (50 or more cases) with a real accountant and a judge from a different model family, and how Promptfoo's trajectory assertions check which tool the worker chose, not just its final answer.
