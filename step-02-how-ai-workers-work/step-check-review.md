# Check of Step 02 before commit

Checked on 19 December 2026 with the work-checker skill. The code report is saved unedited in [`step-check.md`](step-check.md); this review is a separate reading of the evidence and is not a grade.

**Where it ran:** Codex in the learner fork. The formal checker scanned the step files, `venture/`, the decision log and Git state. I separately ran the tiny worker's typecheck and tests.

## 1. What the code found

**0 exceptions.** The checker found the required worker folder and trace, the notes and decision entry, no tracked `.env`, and no likely secret or real-person contact details in the scanned files. It did not find the Step 02 tag or committed work yet.

## 2. Your AI's review: leads to check yourself

1. **Fork sync.** The local branch was two commits behind `origin/main`. It has now been fast-forwarded with `git pull --ff-only origin main`; the working branch is up to date. The two incoming commits changed Academy-owned files, which were left as provided.
2. **Work committed.** Evidence missing: the checker reports 17 changed or new Step 02/`venture/` paths. The Step 01 NOTES correction is a separate local commit that has not been pushed yet; the Step 02 paths are staged for review. Check the staged diff so only intended work is included.
3. **Secrets and personal or customer data.** Evidence found: the checker reports no secret patterns, email addresses or phone numbers in the scanned work; the `.env` is ignored and untracked. The notes say the chart is made up (`NOTES.md`, line 9).
4. **Worker loop and caps.** Evidence found: `MAX_TURNS = 5` and `MAX_COST_USD = 0.05` (`venture/toolkit/tiny-worker/src/loop.ts`, lines 9–10); every call is checked against the cost cap (lines 58–61), and the loop stops at the turn cap (lines 74–90). The tool is dispatched from the loop (lines 81–86).
5. **Real-run trace.** Evidence found in `trace.json`: the run has two calls, requests `lookupCategories`, then ends with `answered`. `NOTES.md` calls this a real run (line 11). The trace file is present but remains uncommitted; a file alone cannot prove its origin.
6. **Recorded-answer tests.** Evidence found: the test removes Gemini keys from the process before running recorded answers (`test/loop.test.ts`, lines 29–33); it checks the five-turn and five-cent caps, including a final-answer call that crosses the cap (`test/loop.test.ts`, lines 96–116). I separately ran `npm.cmd run typecheck` and `npm.cmd test -- --run` in `venture/toolkit/tiny-worker`; typecheck passed and all 8 tests passed.
7. **Provider, spending and key.** Evidence found: NOTES says the key is in the ignored `.env` and records the Gemini free-tier choice (lines 25–31); the decision log records the alternatives and that you chose it (`venture/docs/decision-log.md`, line 10). The Step 02 README instead specifies an Anthropic Console workspace and spending limit (lines 83 and 97). Your provider choice is documented as a deliberate deviation. The repository cannot verify the Google project's current billing or account status.
8. **Six concepts.** Evidence found: all six definitions appear in `NOTES.md`, lines 35–40. The MCP definition now includes tools, resources and prompt templates, matching the [MCP specification](https://modelcontextprotocol.io/specification/2026-07-28/basic).
9. **What you did and review evidence.** Evidence found: `NOTES.md`, lines 7–23, records the work, review areas and evidence. Line 17 clarifies this is a process review, not an official Board grade.
10. **Practice score.** Evidence found: `Practice: 11 of 11` and `Missed: none` (`NOTES.md`, lines 50–51), matching the eleven questions described in the README (line 136). The submission checklist contradicts that by asking for a score out of ten and ten questions (README, line 265). Keep your 11/11 score; the learner instructions say not to edit the academy-owned step README.
11. **Decision log.** Evidence found: the Step 02 provider choice and options are recorded as your decision (`venture/docs/decision-log.md`, line 10); the checker reports the Step 02 decision and owner attribution present.
12. **Reflection.** Evidence found: the final three reflection points are at the end of `NOTES.md`, lines 67–69; “What I would do differently” is kept separately above them (line 63).
13. **Tag and push.** Evidence missing: `step-02-done` is not present, and the staged Step 02 work is not committed yet. The project instructions reserve commit, tag and push for you.

## 3. Not checked

- Whether the current Google AI Studio project remains on the unpaid tier; check its billing status yourself without sharing the key.
- Whether the recorded trace was captured from the real API run; the notes say it was, but the file cannot prove provenance.
- Whether the proposed category is correct for a real shop; the sample data is made up, and the trace does not prove correctness.
- Screenshots, customer use, expert approval and any live product behavior. This tiny worker has no customer-facing product to inspect.
- The formal checker did not run the toolkit's commands; those were run separately as recorded above. No live model call was made during this review.

## 4. Your decisions

- Keep the documented Gemini free-tier choice or change providers; the choice is yours and is recorded in `venture/docs/decision-log.md`.
- Review the staged Step 02 diff, then commit the intended learner-owned files, create the Step 02 tag, and push. The Step 01 NOTES correction is a separate local commit; pushing `main` will send it too. The existing Step 01 tag is already on GitHub and must not be moved. Do not share the API key.
