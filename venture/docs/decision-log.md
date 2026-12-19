# Decision log

One row per decision. **Who decided** is one of: me; a rail of the academy; an academy default I kept; or my co-founder's suggestion I accepted.

| Date | Decision | Options considered | Who decided | Why | Evidence | What would change it |
| --- | --- | --- | --- | --- | --- | --- |
| 2026-12-17 | Build Ledger Desk (working name): bookkeeping and the monthly close for small businesses and retailers, through all 51 steps, then a Domain Switch Fork | Ledger Desk, the academy's default; my own idea, tested with real people | An academy default I kept | It is the academy's recommended path | Step 00 founder check C (`step-00-readiness-check/NOTES.md`); I have no tested idea of my own | Step 7's eight tests show it doesn't fit me, or I find an idea of my own that I have tested with real people |
| 2026-12-17 | I commit, tag and push from the command line in VS Code's terminal, not GitHub Desktop | GitHub Desktop, as the academy suggests; the command line | Me | I prefer running the git commands myself | Step 00 was committed, tagged and pushed this way (`step-00-done`) | Mistakes when committing from the command line, such as committing a file I didn't mean to |
| 2026-12-17 | Agree the five points of my co-founder interview and its three biggest unknowns (see "Co-founder interview, 17 December 2026" below); start with neighbourhood shops | Neighbourhood shops first; home-based online sellers first; keeping both open until step 7 | Me | I think the product fits shops best, and the interview made clear what I know and what I still have to test | My ten interview answers (`step-01-your-founder-workspace/NOTES.md`); a few shop owners close to me keep a paper register; no interviews yet | What shop owners tell me in steps 11 and 12, or step 7's tests |
| 2026-12-18 | Step 2's tiny worker calls Gemini's free tier (Google AI Studio key in a git-ignored `.env`), not the paid Anthropic API; the 5-cent cap is priced at Gemini's paid rates so the trace shows what a paid run would cost | Anthropic API with a few cents of prepaid credit (the step's default); Gemini free tier; another free API from the zero-cost guide (Workers AI, OpenRouter, Groq) | Me | I keep a $0 budget while I learn and build; the zero-cost guide lists Gemini's free tier for this | `docs/quratulain-zero-cost-ai-workflow.md` ("Getting an AI API for free"); my $0 budget (row above) | Gemini's free tier stops working for the loop, or I choose to spend on a paid key; never send real people's or customers' data, since free-tier prompts may be used for training |
| 2026-12-18 | The tiny worker's example is a made-up neighbourhood grocery (kiryana) shop, not the README's bakery | Bakery (the README's example); a neighbourhood grocery shop | My co-founder's suggestion I accepted | It matches my first customer, neighbourhood shops, so the example carries into later steps | My earlier decision to start with neighbourhood shops (row above) | Step 7 changes my first customer |
| 2026-12-18 | The tiny worker calls Gemini through the Interactions API with the conversation kept in my own code (`store: false`), on `gemini-3.8-flash` | A: Interactions API, history in my code; B: `generateContent`, the older API; C: Interactions API, history kept on Google's server (`previous_interaction_id`) | My co-founder's suggestion I accepted (I asked it to research and pick the best way) | A is the API Google recommends for new code, nothing is stored on Google's server, and the loop resends the whole conversation in my own code, so the trace shows input tokens growing each turn | The installed `@google/genai` 3.11.1 README ("Which API should I use?", "Multi-turn conversation"); Google's pricing page, read 18 December 2026 | The Interactions API changes in a way that breaks the loop, or a later step needs server-side state |
| 2026-12-18 | Run the tiny worker on `gemini-3.5-flash-lite` instead of `gemini-3.8-flash`; each call has a 60-second timeout and at most 2 retries | A: wait and retry `gemini-3.8-flash`; B: `gemini-3.5-flash-lite` now | My co-founder's suggestion I accepted (I asked which to choose) | `gemini-3.8-flash` returned 503 "high demand" and `gemini-3.6-flash` timed out, while the lite model answered in about a second; it also has a free tier and a lower paid price ($0.30 in, $2.50 out per 1M tokens) | Three test calls on 18 December 2026 (503, timeout, then a 1.2-second answer) | The lite model gives weak category suggestions, or the flash models are no longer overloaded |

## Co-founder interview, 17 December 2026

What we agree on:

1. **Problem:** small shops find it hard to track spending, manage orders and know their profit at the end of the month.
2. **First customer:** neighbourhood shops; home-based online sellers later.
3. **Product:** AI makes the bookkeeping faster; the owner sees every entry, approves anything important first and has the final say.
4. **Why me:** I run a small business, studied commerce, am an AI engineer, a co-founder and a technical writer. Weak spots: I've never run a shop, and I'm not an accountant.
5. **Plan:** a $0 budget while I learn and build. Success means shop owners using it and the academy and PCSF-F finished. I change course if shop owners don't feel the problem, won't share their accounts, or won't pay.

The three biggest unknowns:

1. Will shop owners pay for it, and how much?
2. Will they trust an AI with their accounts, and what would make them try it the first time?
3. Do neighbourhood shops really have this problem? So far I've only seen a few people close to me, and my own experience is of selling online, not running a shop.

Risk I noted: home-based online sellers may take it up easily, but shop owners who have written in a register for years will be much harder to bring over. I'm keeping shops first; step 7's tests settle it.
