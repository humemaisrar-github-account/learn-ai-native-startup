# Check of step-07-choose-your-vertical before commit

Checked on 26 December 2026 with the work-checker skill. Pass and fail come from the code's report, [`step-check.md`](step-check.md) (no AI in it, saved unedited). The leads in part 2 are your AI's reading: check each quote yourself before you act on it.

Follow-up, 27 December 2026: after syncing the updated Step 7 README, its instruction 2 (three questions before the first prompt) was answered by the founder and added to `NOTES.md` at lines 7 to 15. The NOTES line numbers in part 2 below are from the 26 December version; add 10 for everything from `## What I did` onward (`## What I did` is now line 17, practice lines 45 to 46, Reflection lines 48 to 52). The work-checker was re-run without saving on 27 December 2026: 0 exceptions.

**Where it ran:** the founder's local fork (Qoder desktop agent), without `--run`: step 7 has no `venture/product/` yet, so there is no product typecheck or test run.

## 1. What the code found

0 exceptions. The code report says: "None found. That means these rules hold, not that the step is right: the review and your own checks still decide."

## 2. Your AI's review: leads to check yourself

- [ ] **Fork synced with the academy repo.** Can't tell from the files: no sync state is recorded in the work. Check it yourself before pushing.
- [ ] **This step's work is committed in `venture/`, with notes in `step-07-choose-your-vertical/NOTES.md`.** Not yet committed (as expected before your commit). The code report says: "not checked: 6 changed or new file(s) in the step folder or venture/ not committed yet (review them in GitHub Desktop)". The files exist: `venture/docs/vertical-decision.md`, `venture/CLAUDE.md`, `venture/docs/decision-log.md`, `step-07-choose-your-vertical/NOTES.md`, `step-07-choose-your-vertical/step-check.md` and `step-07-choose-your-vertical/step-check-review.md`.
- [ ] **No secrets, no real person's personal details and no customer data are committed.** Evidence found: code report rows "No key, token, password or connection string in the step folder or venture/ | yes" and "No email address or phone number in the step folder or venture/ | yes"; no customer data appears in the files (all buyer details are roles or hypotheses).
- [ ] **`vertical-decision.md` has all six sections, including the entry route with the four PPP questions answered, and every score has evidence or an open question for a later step.** Evidence found: "Scores are 0 (fails), 1 (unclear) or 2 (passes)." (`venture/docs/vertical-decision.md`, line 3); sections 1 to 6 start at lines 5, 11, 42, 56, 68 and 80; tests 3, 4, 5, 7 and 8 each carry an "**Open question (steps ...):**" line (lines 21, 25, 29, 36, 40); the four PPP questions are answered one per numbered item at lines 88 to 91; the route is "**Decision: native first (the PPP entry route).**" (line 82).
- [ ] **Claude argued against the vertical before you scored it, and its strongest objection is answered in the file.** Evidence found: "The five objections raised before scoring, most serious first:" (line 70), and the answer to objection 1: "**Answer to the strongest objection (#1, willingness to pay):** I have no real evidence yet." followed by "I will not claim willingness to pay until real owners show it." (line 78). Can't tell from the files alone when the argument happened; your memory of the session is the check.
- [ ] **The work-or-software decision gives its reasons and what would change it.** Evidence found: "**Decision: sell finished work.**" (line 58), "**What scales:** AI Workers handle routine volume; onboarding and the qualified accountant's review and signing time are the real limit to scale." (line 63), and "**What would change my mind:** real owners say they want to keep their own accountant and only need a tool; or a self-serve tool with automatic bank import lets owners run the work themselves; or expert review costs make the finished-work model unviable." (line 66).
- [ ] **`venture/CLAUDE.md` describes the company, and the decision log has today's decisions.** Evidence found: "Ledger Desk keeps the books for one-outlet neighbourhood kiryana/grocery shops (1–5 staff, cash and bank) and closes them every month with a profit-and-loss and cash summary by the fifth working day." (`venture/CLAUDE.md`, line 3); body of work, beachhead, business model, PPP route and stage at lines 7 to 11; the file is 38 lines. Decision-log rows for this step are at lines 23 to 27, each with "| Me |" as who decided; options, why, evidence and what would change it are filled in.
- [ ] **`NOTES.md` starts with your "Done when" sentence, and records what you did, your Gilsdorf grades with their evidence, and what you would do differently.** Evidence found: "Done when:" at `step-07-choose-your-vertical/NOTES.md` line 3; "## What I did" at line 7; Round 1 grades with evidence at lines 17 to 19 and Round 2 grades with evidence at lines 23 to 25; "## What I would do differently" at lines 27 to 31.
- [ ] **Practice questions: your score out of ten and the domains of any misses are in `NOTES.md`, from answering on your own before opening the answers.** Evidence found: "Practice: 11 of 11 (1 D, 2 B C, 3 A, 4 D, 5 C, 6 A, 7 B, 8 A, 9 D, 10 B, 11 B)" and "Missed: none" (`NOTES.md`, lines 35 to 36); the practice-questions script reported 11 of 11, Domain 2 7 of 7 and Domain 3 4 of 4. The session record shows answers came from you before the key was checked.
- [ ] **Decision log: this step's main decision is in `venture/docs/decision-log.md`, with the options you weighed and who decided it; the step's main decision is yours, made before your AI argued the other side.** Evidence found: "Step 7: Keep Ledger Desk's vertical..." with options "Ledger Desk, the academy's default; my own idea (no tested evidence yet)", "| Me |", "I chose Ledger Desk before my co-founder argued the other side.", and what would change it: "Step 12 evidence that owners do not pay or will not share records, or Step 15's Idea gate showing Ledger Desk fails" (`venture/docs/decision-log.md`, line 23). A fifth row records the co-founder challenge outcome (line 27).
- [ ] **Reflection: `NOTES.md` ends with three lines in your own words.** Evidence found: "## Reflection" at `NOTES.md` line 38, with lines for "What I learned:", "What was hard, and how I got past it:" and "What I will learn next on my own:" at lines 40 to 42. Can't tell from the files how much is your own wording; read these three lines before you commit and change any wording that is not yours.
- [ ] **Tagged `step-07-done` and pushed.** Not done yet (expected): the code report says "not checked: not tagged yet: tag the commit in GitHub Desktop once the step is complete". Your commit, tag and push are the remaining founder steps.

Other leads:

- [ ] **Round 2 claims match the files.** The Round 2 evidence points were checked: rejected beachhead candidates at line 46, "Why not software" and the scaling limit at lines 63 to 64, and the revised PPP reason at line 93 are present in `venture/docs/vertical-decision.md`.
- [ ] **Decision-log rows now hedge untested claims.** The beachhead row (line 24) says "hypothesis to test in step 12" and the business-model row (line 25) says "I expect the buyer..." / "(hypothesis to test in step 12)"; this matches section 4 of `vertical-decision.md`.
- [ ] **Step 7 has no product code.** So the work-checker's code report gives no typecheck or test result; the step's tests are its testing targets, checked above through the file evidence.
- [ ] **Updated Step 7 README, instruction 2 (three questions before the first prompt).** Added after syncing upstream, with an honest note at `NOTES.md` line 9 that the answers were added on 27 December 2026 after the sync. The three answers are the founder's own: they match the file's evidence (step 4 skill and step 5 Worker exist; step 6 tiny worker 20/20 on the 20-case set at about $0.00035 per job; test 5 is 1 and no owner has been contacted yet). The README says these are ideas, not proof that anyone will pay.

## 3. Not checked

- Fork sync with the academy repo (needs GitHub Desktop or git).
- The commit, the `step-07-done` tag and the push (founder's steps).
- Whether the reflection lines and "What I would do differently" are entirely in your own words (files cannot show that).
- No product tests, live connector or deployed secrets apply in step 7; the toolkit's tests are not part of this step.

## 4. Your decisions

- [ ] Read the whole diff in GitHub Desktop before committing: `venture/CLAUDE.md`, `venture/docs/decision-log.md`, `venture/docs/vertical-decision.md`, `step-07-choose-your-vertical/NOTES.md`, `step-07-choose-your-vertical/step-check.md` and this review if you choose to commit the two checker files.
- [ ] Review the reflection lines at `NOTES.md` lines 38 to 42 and the "What I would do differently" bullets at lines 27 to 31; edit any wording that is not yours.
- [ ] Commit as `step-07: <what you did>`, tag `step-07-done`, push to your fork (never open a pull request to the academy repo).
