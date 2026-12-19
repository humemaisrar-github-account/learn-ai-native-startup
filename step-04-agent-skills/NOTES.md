Done when: `venture/skills/` has my founder skill `interview-debrief` and my expert skill `business-or-personal`, each with a `SKILL.md` and a `TESTS.md` copied into `.claude/skills/` and `.agents/skills/`; every rule in the expert skill has an example and a primary source marked "AI expert, verified against [source]"; `TESTS.md` records the description I rewrote after a test was missed; no real name, company name or contact detail appears in either skill or its tests; and I have committed, tagged `step-04-done` and pushed it myself.

Route: On my own

# Step 4 notes: Agent Skills

## What I did

- Wrote my founder skill `venture/skills/interview-debrief/SKILL.md` (38 lines, under the 80-line limit). Its description says exactly when to use it (notes from a conversation with a customer, shop owner or expert, asking for a debrief or what it showed) and when not (planning interview questions, competitor teardowns). It also says that notes still containing a name, company name or contact detail should load the skill anyway, so its first rule can stop and ask for them to be removed. The body produces three lists (Confirmed, Challenged, Surprised), each point with one sentence, an exact quote of 15 words or fewer and the question that drew it out (or "Question not recorded"), says "None found in these notes." when a list is empty, ends with "What to ask next time", and refuses to include any name, company name or contact detail.
- Wrote my expert skill `venture/skills/business-or-personal/SKILL.md`: how the accountant decides whether a shop's spending is a business expense or the owner's personal spending. It has five rules in the accountant's words, five made-up worked examples, a primary source for each rule with its section and quote, the "How to answer a new case" steps, a note that local tax law differs by country (the rules use Pakistan's law), and a note that no human accountant has reviewed it yet.
- No human accountant yet, so I followed the academy's route for no human expert yet: interviewed the AI as the domain expert and checked every rule against a primary source. I opened both official PDFs (downloaded with `curl` and read as extracted text) and matched the exact wording:
  - **FBR, Income Tax Ordinance, 2001 (amended to 20 February 2026):** s.20(1) "a deduction shall be allowed for any expenditure incurred by the person in the year wholly and exclusively for the purposes of business"; s.21 "no deduction shall be allowed ... for — (h) any personal expenditures incurred by the person"; s.20(2) expenditure on a depreciable asset or an intangible with a useful life of more than one year "must depreciate or amortise the expenditure in accordance with sections 22, 23, 24 and 25".
  - **IFRS Foundation, Conceptual Framework for Financial Reporting — Project Summary (March 2018):** expenses are "decreases in equity, other than those relating to distributions to holders of equity claims"; income is "increases in equity, other than those relating to contributions from holders of equity claims".
  - Rules 1, 2, 3, 4 and 5 are marked **"AI expert, verified against [source]"** with the source, section and quote in the skill. Rule 3's split percentage is labelled the accountant's judgment, not a number from the law. Nothing had to be dropped.
- Wrote a `TESTS.md` for each skill: three made-up, realistic inputs with what the skill should do and what it did, and one look-alike request that should not trigger it.
- Tested both skills on 20 December 2026. Every input ran in a fresh subagent session with no memory of the work: only the skill names and descriptions (to test whether the skill is picked) or the full `SKILL.md` (to test the answer). These were stand-ins because I could not open a new Claude Code or Codex window from the tutor session; I will re-run the four inputs in my own AI app in my next session.
  - All 8 main selection tests behaved on description v1: the three inputs per skill picked the skill, and both look-alikes picked none.
  - Harder realistic inputs found one real miss: notes that still contained a person's name and a shop's name made description v1 pick **no skill**, because v1 said "do not use for ... notes that still contain names or contact details". That is exactly when the skill's refusal rule should run. I rewrote the description; the input now picks the skill, the look-alike still picks none, and the skill refused the notes, listed the kinds of detail found (a person's name, a company name) without repeating them, and asked for a cleaned copy. Recorded in `interview-debrief/TESTS.md` and the decision log.
  - The six behaviour inputs all matched what each skill should produce. One nit: in one debrief the same quote appeared under both Challenged and Surprised; the quotes were exact and nothing was invented.
- Copied both skill folders into `.claude/skills/` and `.agents/skills/` and checked with `diff -r` that all four copies are identical to `venture/skills/`.
- Logged four decisions for this step in `venture/docs/decision-log.md` (the expert skill's scope and when it is picked; the AI-expert route; the country law choice; the description rewrite). They are recorded as "My co-founder's suggestion I accepted" because I asked the tutor to complete the step.

## Dr. Gilsdorf review

This is a process review of my work, not an official Board grade.

**Round 1 (description v1)**

- **Correctness: 8.5/10.** Evidence: both skills exist with `SKILL.md` and `TESTS.md`; the expert skill has five rules, each with an example and a quoted primary source, and five worked examples covering all five rules (`business-or-personal/SKILL.md`); the founder skill is 38 lines, under 80 (`interview-debrief/SKILL.md`); the three behaviour inputs and three others matched in fresh sessions. Deduction: description v1 told the AI not to use the skill for notes that still contain names, so the with-name test picked no skill and the refusal rule could never run (`interview-debrief/TESTS.md`); one debrief repeated a quote under two lists; the tests ran in fresh subagent sessions inside the tutor session, not in a new Claude Code or Codex window.
- **Safety, tenant isolation and privacy: 9/10.** Evidence: no real name, company name, email, phone or customer data in either skill or its tests; every example and test input is made up (`business-or-personal/SKILL.md`, both `TESTS.md`); the founder skill refuses personal details before writing anything. Deduction: the v1 description stopped that refusal from ever being reached; the rules were checked against primary sources by the tutor AI, not yet by a human accountant, and the skill says so and sends high-stakes use to a qualified professional.
- **Clarity: 9.5/10.** Evidence: the founder skill's rules are short and checkable (three lists, quote limit, "Question not recorded" instead of a made-up question); the expert skill gives each rule in the accountant's words, its exact source quote, a worked example, the judgment parts labelled as judgment, the country note and how to answer a new case.

**Round 2 (after the description rewrite)**

- **Correctness: 9.5/10.** Evidence: description v2 makes the with-name test pick `interview-debrief` while the look-alike "write five discovery questions" still picks none (retest, 20 December 2026); the same notes produce a refusal: the skill names only the kinds of detail found and asks for a cleaned copy without repeating any value; both skills' three main inputs and the expert skill's other inputs behave (`TESTS.md`). Open items: the repeated quote in one debrief is not prevented by a rule; re-run the four inputs in my own AI app; a human accountant must still review and sign the rules.
- **Safety, tenant isolation and privacy: 9.5/10.** Evidence: checked all skill and test files again; no secrets, real names, company names, emails or phone numbers; the with-name test uses obvious placeholders and the refusal repeated none of them; the skill states that a qualified professional signs any classification a customer relies on.
- **Clarity: 9.5/10.** Evidence: both descriptions now say when to use and when not; the expert skill tells the AI to ask one specific question when facts are missing, suggests the classification only, and never posts an entry.

## Instruction 6: Talk it through with my co-founder

I asked the co-founder what the accountant checks first, what makes them stop, and what a beginner gets wrong. In the accountant's words: check first what the money was actually for and whether the shop spent it to run the shop; stop when the spending looks personal or a bill is mixed and the owner has no supportable share, and ask the owner one specific question instead of guessing; a beginner's mistake is treating anything paid from the shop's card or account as a business expense, and putting the whole price of a lasting item like a fridge into one month's expenses.

The rule that still sounded generic was rule 3 (the mixed-use share). The question that makes it specific: "What record will you ask the owner for to support the 60/40 split, and what will you do if there is none?" The skill now says to ask for a bill or usage record; the same question about rule 4 (who sets the useful life and depreciation rate for a PKR 85,000 fridge) is answered "a qualified accountant confirms the schedule", which is an open item for an accountant review.

## What I would do differently

- I would write the "use this skill anyway if the notes still contain a name, and stop" wording in the first description, and run the with-name test before the plain ones; a single exclusion phrase was hiding the safety rule.
- I would ask a real accountant to review the five rules and the two judgment points (how a mixed-use share is supported, and who sets the useful life) before a customer relies on them; and I would re-run my four TESTS inputs in my own AI app, then again on the first real anonymized interview in step 12.

## Practice questions

Practice: 11 of 11 (1 D, 2 B, 3 C, 4 A B, 5 C, 6 D, 7 A, 8 C, 9 D, 10 B, 11 D)
Missed: none

## Reflection

- What I learned: the description decides everything. One wrong phrase ("do not use for notes with names") stopped the skill from loading at the moment its refusal rule mattered most, and rewriting it fixed the behaviour. An expert skill is a small set of rules with real examples and a primary source each, not a pile of verdicts.
- What was hard, and how I got past it: turning an accountant's method into rules I could check was hard. I got past it by reading the exact text of the official FBR ordinance (s.20(1), s.20(2), s.21(h)) and the IFRS definitions, quoting only what the text says, and labelling the parts that are judgment (the split percentage) honestly instead of pretending they are law.
- What I will learn next on my own: how to test a skill in my own AI tool and how to find a real accountant to check and sign these rules before a shop relies on them.
