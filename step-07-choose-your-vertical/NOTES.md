# Step 7: Choose Your Vertical — Notes

Done when: `venture/docs/vertical-decision.md` names one body of work for one kind of buyer, scores all eight tests with evidence or a named open question for a later step, records the beachhead and work-or-software decision with reasons and what would change my mind, answers the strongest objection my co-founder argued, and records the PPP entry route with all four questions answered; `venture/CLAUDE.md` describes the company; the decision log has today's decisions with me as decider; `step-07-choose-your-vertical/NOTES.md` records what I did, my Gilsdorf grades with evidence, practice score and reflection; and it is committed, tagged `step-07-done` and pushed.

Route: On my own

## Three questions before naming the work

Added on 27 December 2026 after syncing the updated Step 7 README. These are my own answers, written as ideas, not proof that anyone will pay; the eight tests check them.

- **What can I build with AI that was impossible for me two years ago?** As one person, I can now run the whole delivery chain of a small bookkeeping firm: an expert skill whose rules are traced to primary sources (the `business-or-personal` rules from Pakistan's Income Tax Ordinance and IFRS, step 4), a tiny worker that categorises a shop's bank lines with a reason and is measured rather than guessed (20/20 on my 20-case set, about $0.00035 per job, step 6), and a secure multi-tenant cloud Worker with row-level security (step 5). Two years ago that needed a bookkeeper, a developer, a QA person and an ops person; today it is me and AI agents.

- **What work that once needed a large team could one or two people and their AI agents now do, for customers in any country?** Keeping the books for small shops: daily cash and bank entries, categorising each entry with a reason, reconciliation, and a monthly close with a profit-and-loss and cash summary by the fifth working day. That work used to need a bookkeeper plus a reviewer and a back office; now one founder with AI Workers does the routine work while the owner approves important entries and a qualified accountant signs what customers rely on. The core is the same for customers in any country; only the local rules and sources change (for Pakistan, the Income Tax Ordinance; for another country, its own law and official sources).

- **Who could my first ten paying customers be, and how would I reach them?** Ten owners of one-outlet neighbourhood kiryana/grocery shops (1–5 staff) in one local cluster of 2–3 adjacent streets or markets. I would map the shops, visit 2–3 days a week (5–10 shops a day), ask each owner for one nearby referral, show a sample monthly close built on made-up data, and invite them to a paid pilot. This is a hypothesis: no owner has been contacted yet (test 5 is 1, an open question for steps 10 and 12).

## What I did

I kept Ledger Desk's vertical for the draft and wrote `venture/docs/vertical-decision.md` with all six sections: the body of work, the eight tests, the beachhead, the work-or-software decision, my co-founder's case against it with my answer to the strongest objection, and the PPP entry route. I scored the eight tests with evidence or a named open question for a later step (three 2s and five 1s; test 8 is 1 under the AI-expert route with the named route to a qualified accountant's signature). I chose one local neighbourhood/market cluster as the beachhead, selling finished work rather than software, and native first as the PPP route. I rewrote `venture/CLAUDE.md` as the company's instructions (under 60 lines) and recorded this step's decisions in `venture/docs/decision-log.md` with me as the decider. My co-founder argued against Ledger Desk; I confirmed I have no other tested body of work, so Ledger Desk stays the draft choice and is tested through step 12. I checked the work with the work-checker (self-test 51 of 51 tests passed; the code report is in `step-check.md`).

## Dr. Gilsdorf review rounds

This is a process review of my work, not an official Board grade.

**Round 1 (first draft, before fixes)**

- **Correctness: 8.5/10.** Evidence: `venture/docs/vertical-decision.md` has all six sections and every score has evidence or an open question; `venture/CLAUDE.md` is under 60 lines; the decision log has this step's decisions marked as mine. Deduction: the decision-log row for Ledger Desk miscounted the scores as four 2s when the file has three 2s and five 1s; `venture/CLAUDE.md` named no place for the product code; and two untested points (the buyer's paper/cash records in section 4 and trust through local visits in section 3) read as reasons without being marked as hypotheses.
- **Evidence and honesty: 9/10.** Evidence: all eight tests name an open question for steps 8, 9, 10, 12 or 15 where evidence is missing; the strongest objection is answered honestly with no claim of willingness to pay; no secrets, real people's details or customer data appear (work-checker: no exceptions). Deduction: the two untested points above needed a hypothesis label.
- **Clarity: 9/10.** Evidence: six clear sections with scores in each test heading and the four PPP questions answered one by one; the decision log gives options, reasons, evidence and what would change each decision. Deduction: the score-count error in the decision log and the missing code location in `CLAUDE.md`.

**Round 2 (after the fixes)**

- **Correctness: 9.5/10.** Evidence: the decision-log row now says "three 2s and five 1s", matching the eight scores in `vertical-decision.md` (tests 1, 2 and 6 are 2; tests 3, 4, 5, 7 and 8 are 1); `venture/CLAUDE.md` (38 lines, under 60) now names `product/` and `toolkit/` and `docs/vertical-decision.md`; all six sections and the four PPP questions are present; the work-checker reports 0 exceptions. Remaining note: five tests stay 1 on purpose, each with an open question for steps 8–12.
- **Evidence and honesty: 9.5/10.** Evidence: both untested points are now marked as hypotheses (paper/cash records in section 4; trust through local visits in section 3, and "no gatekeeper" as well); the QuickBooks/Xero reach claim is a hypothesis to verify in steps 10 and 12; AI applicability cites the step 6 tiny worker's 20/20 result; the strongest objection is still answered as an open question with no claimed willingness to pay; no secrets, real people's details or customer data (work-checker).
- **Clarity: 9.5/10.** Evidence: section 3 names the rejected beachhead candidates (merchant association, accountant/QR shops); section 4 adds "why not software" and names onboarding and the accountant's review and signing time as the real limit to scale, with duplicated wording removed; section 6's "why native first" now follows the PPP rule (piggyback first needs four yeses; API maturity and marketplace presence are No/unknown; work in paper, WhatsApp and Excel is the PPP definition of native first) instead of the wrong "mostly noes" count; the practice record, three reflection lines and refreshed `step-check.md` (0 exceptions) are in place.

## What I would do differently

- I would map the local neighbourhood/market clusters and count reachable shops before scoring test 5, instead of leaving the twenty-buyers plan as a hypothesis for steps 10 and 12.
- I would start looking for a qualified accountant (step 8) before scoring test 8, so the expert route has a named person sooner.
- I would write the decision-log rows while deciding, not afterwards, so a score-count error like writing four 2s when the file has three 2s cannot slip in.

## Practice questions

Practice: 11 of 11 (1 D, 2 B C, 3 A, 4 D, 5 C, 6 A, 7 B, 8 A, 9 D, 10 B, 11 B)
Missed: none

## Reflection

- What I learned: the difference between an industry and a body of work, and how to score a vertical honestly on eight tests with evidence or a named open question instead of opinions; a beachhead is the narrowest group I can reach and win, and selling finished work means charging for the result with someone accountable for its quality.
- What was hard, and how I got past it: scoring with no buyer evidence was uncomfortable — most tests stayed 1 — but I kept every guess as an open question for steps 8–12 instead of inflating scores; and I caught that my "mostly noes point to native first" argument was wrong (it was 2 yes, 2 no) and rewrote it from the PPP definition of native first.
- What I will learn next on my own: how to find a qualified accountant who will review and sign my rules, and how to run customer-discovery conversations that test willingness to pay and data access without leading the owner.
