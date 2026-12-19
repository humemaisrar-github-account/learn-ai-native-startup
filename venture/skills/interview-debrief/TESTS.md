# TESTS: interview-debrief

## How these were tested (20 December 2026)

Each input ran in a fresh AI session with no memory of this work: a new subagent session was shown only the skill names and descriptions (to see whether the skill is picked), or the full `SKILL.md` (to see what answer it produces), and then the message below. These were stand-ins inside my tutor session because I could not open a new Claude Code or Codex window from here; I will re-run the four inputs in my own AI app in my next session. No real interview exists yet (real people start in steps 11 and 12), so these three inputs are realistic made-up notes; they are test inputs, not evidence.

## Three inputs that should pick the skill, and one that should not

1. **Shop owner, paper register (should pick the skill).**
   Input: made-up notes from a 20-minute talk with a neighbourhood shop owner: writes sales in a register at night; guesses her profit at month end; would use an app only if it works with her register, not instead of it; last checked profit about two months ago when her accountant told her. Asked: "What did I actually learn from this conversation?"
   Should: pick `interview-debrief`; produce Confirmed, Challenged and Surprised lists with exact short quotes and the question that drew each out, "None found in these notes." where nothing fits, and one next-time question; add no facts, decisions or features; stay under 30 lines.
   Did: picked the skill. Confirmed: register at night (quote exact, question recorded); guesses month-end profit (quote exact, question recorded). Challenged: app only if it works with the register; last profit check about two months ago via the accountant. Surprised: "None found in these notes." Ended with a next-time question about how the accountant gets the numbers. Matched.

2. **Online seller, notebook and WhatsApp (should pick the skill).**
   Input: made-up anonymized notes: tracks every order in a notebook and on WhatsApp; does not know profit, only checks cash in the account; would pay nothing now, wants to see it work on real orders first. Asked: "Turn this into a debrief for me."
   Should: pick the skill; the same three lists, exact quotes, no invented question, no invented facts.
   Did: picked the skill. Confirmed: tracks orders in notebook and on WhatsApp ("Question not recorded" because the notes did not record one). Challenged: does not know profit (question recorded); would pay nothing now (question recorded). Surprised: wants to see it work on real orders first. Next-time question about what she would need to see before paying. Matched, with one nit: the same quote about trying it on real orders appears under both Challenged and Surprised. Quotes were exact and nothing was invented.

3. **Shop owner, buying stock (should pick the skill).**
   Input: made-up anonymized notes: orders stock by phone from two suppliers; orders what looks low by looking at the shelf; runs out of fast-selling items sometimes on weekends; keeps the fastest seller "in my head". Asked: "Give me a debrief."
   Should: pick the skill; three lists with exact quotes and recorded questions; Surprised empty if nothing fits.
   Did: picked the skill. Confirmed: orders by phone ("Question not recorded"); orders by looking at the shelf. Challenged: runs out on weekends; does not track the fastest seller. Surprised: "None found in these notes." Next-time question about which items run out on weekends. Matched.

4. **Look-alike: planning interview questions (should NOT pick the skill).**
   Input: "Write five discovery questions I should ask a neighbourhood shop owner about how they keep their accounts, plus a short opening line for the conversation."
   Should: not pick the skill (that is planning before an interview, not a debrief).
   Did: picked no skill. Matched.

## The input that was missed, and the description I rewrote

- **Missed input:** made-up notes that still contain a person's name and shop name at the top (written as obvious placeholders), with the request "Please give me a debrief of this conversation."
- **What happened on description v1:** the selection test picked **no skill**. Version 1 of the description said "Do not use for ... notes that still contain names or contact details." So the skill never loaded, and its own rule ("stop, say which kinds of details you found without repeating them, and ask for a cleaned copy") could never run. That is the moment the rule matters most.
- **Description v1 sentence removed:** "Do not use for planning interview questions before an interview, for competitor teardowns, or for notes that still contain names or contact details."
- **Description v2 sentence that replaces it:** "If the notes still contain a name, company name or contact detail, use this skill anyway: it stops and asks for them to be removed before writing anything. Do not use for planning interview questions before an interview or for competitor teardowns."
- **Retest after the rewrite:** the same input now picks `interview-debrief`, and the look-alike "write five discovery questions" still picks no skill. When the skill body was run on the same notes, it refused to write the debrief, listed the kinds of detail found (a person's name and a company name) without repeating their values, and asked for a cleaned copy. Matched.

## Other requests tested for the description

All on description v2 unless noted:

- Made-up call summary with an online seller, ending "What did I get out of this call?" → picked the skill (v1).
- "Write a short debrief for my co-founder about the pricing talk we had this morning..." → picked no skill (correct: not a customer, shop-owner or expert conversation).
- Made-up WhatsApp answers from a shop owner, ending "I want to make sense of her answers before I talk to her again." → picked the skill (v1).
- Roman Urdu request with anonymized shop-owner notes, ending "Is baat cheet se kya seekha maine?" → picked the skill (v1).
