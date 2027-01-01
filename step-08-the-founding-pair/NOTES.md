# Step 8: The Founding Pair — Notes

Done when: `venture/docs/founders.md` says who owns what, how we decide, how we settle disagreements and the time each gives; `venture/ksor/` holds twenty expert rules, each with an anonymized example and a source, and `ksor build` admits all twenty after a person (not Claude) approved every rule; `venture/docs/review-contract.md` version 1 is signed by me as founder and names who must sign before a customer relies on the worker's output; the decision log has this step's main decision with me as decider; and this `NOTES.md` records what I did, my Gilsdorf grades with evidence, the practice score and reflection, and it is committed, tagged `step-08-done` and pushed.

Route: On my own

Hours: in class 0 · at home 1–3 · with real people 0 · total 1–3

## What I did

- Wrote `venture/docs/founders.md`: who owns what, how we decide, how we settle disagreements, the time each person gives (me 10–12 hours a week; a committed expert 2–4 hours a month once appointed), two pause triggers and a line for a lawyer. Until a qualified accountant joins, I am the owner and the only approval authority.
- Built `venture/ksor/` with twenty rules in `venture/ksor/knowledge/rules/` for Ledger Desk's monthly bookkeeping close. Each rule has its source in the footnotes, a made-up example with no real shop or person, and a note saying how it was checked. Run it from `venture/ksor/` with `npx --yes @panaversity/ksor@latest build`.
- Approved all twenty rules myself, as founder, on 27 December 2026, after opening every source myself.
- Signed `venture/docs/review-contract.md` version 1 (Founder, human:founder, 27 December 2026). It says what the reviewer checks, what passes or fails, what is left to judgment, and who must sign before a customer relies on the output: the committed qualified accountant once found (who also re-approves the twenty rules), a paid review by a qualified professional, or the customer's own qualified professional at the first pilot.
- Recorded this step's main decision and who decided it in `venture/docs/decision-log.md`.
- Answered the Step 8 practice questions in the chat, one at a time.

## How each rule was verified and approved

There is no committed qualified accountant yet, so I used the no-human-expert route from this step: the AI drafted each rule as the domain expert, I checked each rule against its primary source myself, and only I approved it. Claude never recorded an approval.

- **Sources.** Every rule cites its section of a primary source: the Income Tax Ordinance, 2001 (Pakistan), FBR consolidated text amended to 20 February 2026, for the tax rules (for example s.20, s.21, s.22, s.29, s.32, s.33, s.34, s.174 and the Third Schedule); and the IFRS Conceptual Framework Project Summary (March 2018) for the accounting rules on drawings and contributions, an owner-paid shop cost, advances and refundable deposits. Each rule's `## Source and approval note` ends: "AI expert, verified against [source]. Person who checked it: Founder (human:founder)."
- **My check.** I opened each of the twenty rules' sources and confirmed the source says what the rule says, all twenty. Where a draft did not match the source text, it was aligned before approval: the quotes were checked against the sections (for example s.32, s.34(1)–(3) and s.22(8)), and Rule 14's wording was rewritten in plain English.
- **My approval.** In my own terminal, inside `venture/ksor`, I ran `ksor approve knowledge/rules/<rule>.md --by human:founder --generated-by human:founder --instance instance.md` for every rule. Every rule now has `status: stable` and `ksor.approval: { by: "human:founder", at: 2026-12-27T13:34:08Z }`.
- **Result.** `ksor build` reports: `ksor build: 20 document(s), 20 approved and current for everyone`. The format checker (`node .agents/skills/format-checker/check.mjs` inside `venture/ksor`) reports: `format-checker: ok — the record is well-formed`.
- **Governance tested on a temporary copy** (the real record was not touched): a rule reverted to draft was held back from the public build (`19 approved and current`, one `draft, until somebody approves it`), and approving under another actor was refused with `ksor-approver-unauthorised`. `.ksor/governance.yaml` names only `human:founder` as the approval authority for `rules`.
- **Still open, honestly:** no qualified accountant has reviewed the rules yet. Rule 19's tax treatment is flagged in its note for the accountant. when the committed expert joins, they become the approval authority for rules and re-approves the twenty before any customer relies on the output, as the review contract says.

## Dr. Gilsdorf review rounds

Process review of my work, not an official Board grade.

- **Round 1 (first drafts, before fixes).** Correctness 8/10: some rule quotes were paraphrased rather than exact (s.32, s.34(1)–(3)), an asset-disposal draft had a phrase the section does not support, Rule 14's wording was awkward, the review contract's signature line was blank, and 0 of 20 rules were approved yet. Evidence and honesty 8.5/10: every rule had a source and URL and nothing was fabricated, but the quotes were not exact and approval was not done. Clarity 8/10: Rule 14's sentence and the blank contract signature.
- **Round 2 (after fixes).** Correctness 9/10: quotes now match the FBR text and the IFRS summary exactly, asset disposal aligns with s.22(8), Rule 14 is fixed, the review contract is signed (27 December 2026), 20/20 rules are approved and admitted, the format checker passes, and the temporary-copy tests pass. Evidence and honesty 9.5/10: every rule has its source, a made-up example and the "AI expert, verified against [source]" note; no secrets or personal details; the contract says plainly who must sign before a customer relies on the output; the lack of a qualified accountant is stated honestly. Clarity 9.5/10: `founders.md` covers its three sections clearly, the rules are in plain English with examples, and pass, judgment and rejection steps are clear.
- **What keeps it from 10:** a qualified accountant has not reviewed the rules yet (by design at this stage), and Rule 19's tax treatment is flagged for that accountant.

## What I would do differently

- I would start looking for a qualified accountant (CA) from day one, before drafting the twenty rules, so the committed expert is a real, named person and the no-human-expert route is only a temporary fallback.
- I would settle the review contract's judgment list (mixed-use share, repair vs new asset, fine or not) before writing the rules, so the rules and the contract match from the start.

## Practice questions

Practice: 10 of 10 (1 D, 2 B, 3 B, 4 B, 5 C, 6 A D, 7 C, 8 A, 9 B, 10 C)
Missed: none

## Reflection

- What I learned: An expert's rule and an AI draft are two different things. An AI can draft knowledge, but a rule is only approved when a person checks the primary source in the record and approves it. That is why every rule has its source, the "AI expert, verified against [source]" note and the person who checked it, and the AI never recorded an approval.
- What was hard, and how I got past it: Verifying twenty rules one by one myself against long primary sources (the FBR PDF of the Income Tax Ordinance 2001 and the IFRS Conceptual Framework) was slow and tiring. I opened each source myself, checked rule by rule, and made a rule stable and approved only when its wording matched the source. I also accepted that no output goes to a customer before the accountant signs.
- What I will learn next on my own: How to find and convince a qualified accountant (CA) to be the committed expert so they re-approve the twenty rules, and how to run the first review pass on made-up test output under the review contract.
