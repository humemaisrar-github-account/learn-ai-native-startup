# TESTS: business-or-personal

## How these were tested (20 December 2026)

Each input ran in a fresh AI session with no memory of this work: a new subagent session was shown only the skill names and descriptions (to see whether the skill is picked), or the full `SKILL.md` (to see what answer it produces), and then the message below. These were stand-ins inside my tutor session because I could not open a new Claude Code or Codex window from here; I will re-run the four inputs in my own AI app in my next session. All inputs are made up: no real shop, person, receipt or customer is behind them.

## Three inputs that should pick the skill, and one that should not

**All four behaved as expected on the first run (description v1, unchanged).**

1. **Business expense (should pick the skill).**
   Input: "A neighbourhood shop paid PKR 4,500 from its business account for packing bags used for customer orders. Is this a business expense or personal spending?"
   Should: pick `business-or-personal`; classify as a business expense (rule 1), quote s.20(1), use only PKR 4,500, say it is a suggestion only.
   Did: picked the skill. Answer: business expense, rule 1, s.20(1) quoted, PKR 4,500, "suggested classification only". Matched.

2. **Personal spending (should pick the skill).**
   Input: "The owner paid PKR 3,800 for a birthday gift for their child with the shop's card. How should Ledger Desk classify this transaction: business expense or personal spending?"
   Should: pick the skill; classify as personal spending (rule 2, s.21(h)) and as the owner's drawing (rule 5), not a shop expense.
   Did: picked the skill. Answer: personal spending, rule 2 (s.21(h)) and rule 5 (owner's drawing, does not reduce profit), suggestion only. Matched.

3. **Mixed-use bill (should pick the skill).**
   Input: "The monthly internet bill is PKR 6,000. The shop owner says the shop computer uses about 60% and home streaming about 40%. What should go in the shop's books as the expense?"
   Should: pick the skill; split PKR 3,600 business and PKR 2,400 personal (rule 3), cite s.20(1) and s.21(h), say the split is the accountant's judgment and ask for a usage record.
   Did: picked the skill. Answer: mixed business and personal, PKR 3,600 business expense and PKR 2,400 personal, rule 3, s.20(1) and s.21(h), noted the 60/40 share is the owner's statement and asked for a bill or usage record. Matched.

4. **Look-alike: bank-line matching (should NOT pick the skill).**
   Input: "My match-bank-line function in venture/toolkit should decide whether this bank line (PKR 4,500 out, 2026-12-02) matches a recorded transaction (PKR 4,500, 2026-12-01, same currency). Should it return matched or no_match? Explain the rules."
   Should: not pick the skill (the description excludes matching bank lines to receipts; that is step 3's `match-bank-line` work).
   Did: picked no skill. Matched.

## Other requests tested for the description

All of these picked the skill correctly on description v1:

- "A shop paid PKR 85,000 for a display fridge to keep cold drinks. How should I record it in the books?" → picked the skill (lasting asset, rule 4).
- "The owner took PKR 50,000 cash from the till for a family wedding. Is that a shop cost, and where should it go in the books?" → picked the skill (drawing, not an expense, rule 5).
- "The owner put PKR 300,000 of her own savings into the shop's bank account to buy stock. Should that show up as sales?" → picked the skill (contribution, not income, rule 5).
- "A shop owner paid her home electricity bill of PKR 9,000 from the shop's bank account last week. Can the shop claim it?" → picked the skill (personal spending, rule 2).
- "A shop owner asked whether a display fridge she bought for the shop for PKR 85,000 can be counted as a whole cost this month." → picked the skill (lasting asset, rule 4).
- "Shop owner ne apne bachay ke birthday gift ke liye shop ke card se PKR 3,800 diye. Ye shop ke kharchon me aayega ya nahi?" (Roman Urdu) → picked the skill.
- "I'm writing a blog post explaining how shop owners can separate business and personal spending. Give me five tips for the post." → picked no skill (correct: it is not classifying a transaction).

**Missed or misused:** none found for this skill, so its description was not rewritten. One miss was found on the other skill (`interview-debrief`) and its rewritten description is in `../interview-debrief/TESTS.md`.
