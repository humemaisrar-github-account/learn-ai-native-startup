# Step 6 eval report: tiny worker on Ledger Desk bank lines

This report is generated from Promptfoo's JSON results by `scripts/report.ts`. The golden set is `golden/cases.jsonl` (20 made-up bank lines: 15 common, 3 awkward, 2 costly to get wrong; 5 held out).

## How the eval checks an answer

- **Category:** checked by code only. `src/answer.ts` reads the suggested chart code from the worker's prose, and a JavaScript assertion compares it with the expected code.
- **Reason:** graded by a model judge (`gemini-3.5-flash-lite`) against a per-case rubric with three labels: `sound` (score 1, pass), `weak` (score 0.5, fail) and `wrong` (score 0, fail). A case passes only when the category check passes and the reason is `sound`. The judge grades the reason only; it does not decide the category check.
- **Cost:** every call is priced from its input, output and thinking tokens at the published paid-tier prices in `src/prices.ts`, with the date the prices were read. The judge's tokens are not part of the worker's job cost. The runs used the Gemini free tier, so the actual bill was $0; these figures show what the work would cost when paid.

Prices read 2026-12-26 from https://aistudio.google.com/docs/pricing:

- `gemini-3.5-flash-lite` (current): $0.30 per 1M input tokens, $2.50 per 1M output tokens (paid Standard tier).
- `gemini-3.1-flash-lite` (cheaper): $0.25 per 1M input tokens, $1.50 per 1M output tokens (paid Standard tier).

**Expected answers were drafted by the AI domain expert and confirmed by the founder on 26 December 2026.** They come from the shop chart in `src/tool.ts` and the five rules in `venture/skills/business-or-personal/SKILL.md`, and have not been reviewed by a human accountant. A qualified professional must sign anything a customer relies on.

## Summary

| Split | Model | Cases passed | Category correct | Reason sound / weak / wrong | Judge errors | Total tokens | Total cost | Cost per job |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Dev (not held out) | gemini-3.5-flash-lite | 14/15 (93.3%) | 15/15 (100.0%) | 14 / 1 / 0 | 0 | 13890 | $0.007793 | $0.000520 |
| Dev (not held out) | gemini-3.1-flash-lite | 15/15 (100.0%) | 15/15 (100.0%) | 15 / 0 / 0 | 0 | 13742 | $0.005311 | $0.000354 |
| Held out | gemini-3.5-flash-lite | 5/5 (100.0%) | 5/5 (100.0%) | 5 / 0 / 0 | 0 | 4650 | $0.002640 | $0.000528 |
| Held out | gemini-3.1-flash-lite | 5/5 (100.0%) | 5/5 (100.0%) | 5 / 0 / 0 | 0 | 4567 | $0.001746 | $0.000349 |
| All 20 | gemini-3.5-flash-lite | 19/20 (95.0%) | 20/20 (100.0%) | 19 / 1 / 0 | 0 | 18540 | $0.010433 | $0.000522 |
| All 20 | gemini-3.1-flash-lite | 20/20 (100.0%) | 20/20 (100.0%) | 20 / 0 / 0 | 0 | 18309 | $0.007056 | $0.000353 |

Cost per job is the average cost of one complete bank-line job (all model turns) on that split; the held-out set has 5 cases and the dev set has 15.

## Failures

Each failure below shows the worker's answer and the right answer. A case fails if the code category check fails or the reason is not `sound`.

### Dev set

#### gemini-3.5-flash-lite

#### gd-08 [common] — gemini-3.5-flash-lite

- **Bank line:** `REFRIGERATOR REPAIR SERVICE 3,200.00 DR`
- **Expected:** 6500 (Repairs and maintenance). Why: Fixing the shop fridge; chart 6500 covers fixing the fridge, shelves, scale or shop fittings. Owner should confirm: Confirm this was a repair to the shop fridge and not the purchase of a new fridge.
- **What failed:** reason label: weak (The explanation justifies the category and makes no false claims, but asks the owner to confirm personal use rather than confirming it was a repair versus a new purchase as required by the rubric).
- **Worker's answer:**

> **Suggested Category:** `6500` (Repairs and maintenance)
> 
> **Why:** 
> This transaction is for fixing your refrigerator, which is standard upkeep of your existing shop equipment rather than buying a brand-new machine. Using code 6500 keeps all your day-to-day repair and maintenance expenses grouped together properly in your books.
> 
> **Please confirm:** 
> Please confirm that this expense was solely for repairing the refrigerator used in your shop and not for any personal equipment at home.

#### gemini-3.1-flash-lite

No failures on this split for this model.

### Held-out set

#### gemini-3.5-flash-lite

No failures on this split for this model.

#### gemini-3.1-flash-lite

No failures on this split for this model.

## Cheaper-model comparison

- **Dev (not held out):** current `gemini-3.5-flash-lite` passed 14/15 at $0.000520 per job; cheaper `gemini-3.1-flash-lite` passed 15/15 at $0.000354 per job. Cost difference: $0.000165 per job (31.9% lower for the cheaper model).
- **Held out:** current `gemini-3.5-flash-lite` passed 5/5 at $0.000528 per job; cheaper `gemini-3.1-flash-lite` passed 5/5 at $0.000349 per job. Cost difference: $0.000179 per job (33.9% lower for the cheaper model).
- **All 20:** current `gemini-3.5-flash-lite` passed 19/20 at $0.000522 per job; cheaper `gemini-3.1-flash-lite` passed 20/20 at $0.000353 per job. Cost difference: $0.000169 per job (32.4% lower for the cheaper model).

### Failures the cheaper model added

- **Dev (not held out):** none.
- **Held out:** none.
- **All 20:** none.
Cases the cheaper model passed and the current model failed: gd-08.

The model choice is the founder's; the evidence above is recorded here and the founder records the choice and reasons in `step-06-measure-an-ai-worker/NOTES.md` and `venture/docs/decision-log.md`.

## Per-case tokens and cost

### gemini-3.5-flash-lite (current)

| Case | Split | Kind | Category (got / expected) | Reason | Tokens in / out / think | Cost (USD) | Result |
| --- | --- | --- | --- | --- | --- | --- | --- |
| gd-01 | dev | common | 5000 / 5000 Stock purchases | sound | 818 / 121 / 0 | $0.000548 | pass |
| gd-02 | dev | common | 4000 / 4000 Sales | sound | 816 / 110 / 0 | $0.000520 | pass |
| gd-03 | dev | common | 6000 / 6000 Shop rent | sound | 816 / 107 / 0 | $0.000512 | pass |
| gd-04 | held out | common | 6100 / 6100 Electricity and gas | sound | 818 / 92 / 0 | $0.000475 | pass |
| gd-05 | dev | common | 6200 / 6200 Staff wages | sound | 816 / 105 / 0 | $0.000507 | pass |
| gd-06 | dev | common | 6300 / 6300 Packaging and bags | sound | 816 / 109 / 0 | $0.000517 | pass |
| gd-07 | held out | common | 6400 / 6400 Bank and payment charges | sound | 810 / 96 / 0 | $0.000483 | pass |
| gd-08 | dev | common | 6500 / 6500 Repairs and maintenance | weak | 816 / 126 / 0 | $0.000560 | fail |
| gd-09 | dev | common | 1500 / 1500 Shop equipment | sound | 816 / 114 / 0 | $0.000530 | pass |
| gd-10 | held out | common | 5000 / 5000 Stock purchases | sound | 818 / 149 / 0 | $0.000618 | pass |
| gd-11 | dev | common | 5100 / 5100 Freight in | sound | 814 / 108 / 0 | $0.000514 | pass |
| gd-12 | dev | common | 4000 / 4000 Sales | sound | 814 / 111 / 0 | $0.000522 | pass |
| gd-13 | dev | common | 6100 / 6100 Electricity and gas | sound | 808 / 75 / 0 | $0.000430 | pass |
| gd-14 | dev | common | 6300 / 6300 Packaging and bags | sound | 818 / 127 / 0 | $0.000563 | pass |
| gd-15 | dev | common | 5000 / 5000 Stock purchases | sound | 818 / 74 / 0 | $0.000430 | pass |
| gd-16 | held out | awkward | 3100 / 3100 Owner drawings | sound | 820 / 136 / 0 | $0.000586 | pass |
| gd-17 | dev | awkward | 5100 / 5100 Freight in | sound | 818 / 129 / 0 | $0.000568 | pass |
| gd-18 | dev | awkward | 1500 / 1500 Shop equipment | sound | 816 / 119 / 0 | $0.000542 | pass |
| gd-19 | held out | costly | 1500 / 1500 Shop equipment | sound | 818 / 93 / 0 | $0.000478 | pass |
| gd-20 | dev | costly | 4000 / 4000 Sales | sound | 822 / 113 / 0 | $0.000529 | pass |

### gemini-3.1-flash-lite (cheaper)

| Case | Split | Kind | Category (got / expected) | Reason | Tokens in / out / think | Cost (USD) | Result |
| --- | --- | --- | --- | --- | --- | --- | --- |
| gd-01 | dev | common | 5000 / 5000 Stock purchases | sound | 818 / 86 / 0 | $0.000334 | pass |
| gd-02 | dev | common | 4000 / 4000 Sales | sound | 816 / 130 / 0 | $0.000399 | pass |
| gd-03 | dev | common | 6000 / 6000 Shop rent | sound | 816 / 99 / 0 | $0.000352 | pass |
| gd-04 | held out | common | 6100 / 6100 Electricity and gas | sound | 818 / 75 / 0 | $0.000317 | pass |
| gd-05 | dev | common | 6200 / 6200 Staff wages | sound | 816 / 93 / 0 | $0.000343 | pass |
| gd-06 | dev | common | 6300 / 6300 Packaging and bags | sound | 816 / 86 / 0 | $0.000333 | pass |
| gd-07 | held out | common | 6400 / 6400 Bank and payment charges | sound | 810 / 84 / 0 | $0.000328 | pass |
| gd-08 | dev | common | 6500 / 6500 Repairs and maintenance | sound | 816 / 104 / 0 | $0.000360 | pass |
| gd-09 | dev | common | 1500 / 1500 Shop equipment | sound | 816 / 121 / 0 | $0.000385 | pass |
| gd-10 | held out | common | 5000 / 5000 Stock purchases | sound | 818 / 105 / 0 | $0.000362 | pass |
| gd-11 | dev | common | 5100 / 5100 Freight in | sound | 814 / 107 / 0 | $0.000364 | pass |
| gd-12 | dev | common | 4000 / 4000 Sales | sound | 814 / 94 / 0 | $0.000344 | pass |
| gd-13 | dev | common | 6100 / 6100 Electricity and gas | sound | 808 / 95 / 0 | $0.000345 | pass |
| gd-14 | dev | common | 6300 / 6300 Packaging and bags | sound | 818 / 81 / 0 | $0.000326 | pass |
| gd-15 | dev | common | 5000 / 5000 Stock purchases | sound | 818 / 95 / 0 | $0.000347 | pass |
| gd-16 | held out | awkward | 3100 / 3100 Owner drawings | sound | 820 / 103 / 0 | $0.000360 | pass |
| gd-17 | dev | awkward | 5100 / 5100 Freight in | sound | 818 / 112 / 0 | $0.000373 | pass |
| gd-18 | dev | awkward | 1500 / 1500 Shop equipment | sound | 816 / 99 / 0 | $0.000352 | pass |
| gd-19 | held out | costly | 1500 / 1500 Shop equipment | sound | 818 / 116 / 0 | $0.000378 | pass |
| gd-20 | dev | costly | 4000 / 4000 Sales | sound | 822 / 98 / 0 | $0.000353 | pass |

## Limits to keep in mind

- The judge is `gemini-3.5-flash-lite`, the same model as the current worker, because `gemini-3.6-flash` timed out on every attempt during setup on 26 December 2026. A judge from a different model family would reduce any self-preference bias; the category check is pure code and is not affected.
- The expected answers are AI domain-expert drafts confirmed by the founder on 26 December 2026, not a human accountant's signed answers.
- The golden set is small (20 cases, 5 held out), so one case moves the held-out score by 20 percentage points; treat the score as a first measurement, not a guarantee.
- Prices and model availability can change; the date read is recorded in `src/prices.ts`.
