Done when: my `venture/` folder, founder bio and decision log are made as step 1 says, my AI can't commit or push, I've done the parts the step says I must do myself, and I've tagged `step-01-done` and pushed it myself.

Route: On my own

# Step 1 notes: Your Founder Workspace

## What I did

- Created `venture/`: `CLAUDE.md` (working name, two sentences on Ledger Desk, the rules every session follows, how my AI co-founder works with me), `AGENTS.md` (points Codex to `CLAUDE.md`), `docs/decision-log.md` (three decisions so far) and `evidence/.gitkeep`.
- Wrote a four-part brief for my founder bio, and improved `venture/founder-bio.md` in three Dr. Gilsdorf rounds.

## What Claude may run without asking

Rules in `.claude/settings.local.json` (git-ignored, mine only):

- **Runs without asking:** reading and editing files, `npm run dev`, `npm test`, `npx cf dev`.
- **Asks me first:** deleting (`rm`, `rmdir`, `del`, `Remove-Item`), installing (`npm install`, `npm i`, `npm add`, `npx`, `pip install`, `winget install`), and any deploy, rollback, delete or remote migration with `cf` or `wrangler`.
- **Never:** `git commit`, `git push`, and setting secrets with `cf` or `wrangler`. Tested in Step 00: `git commit --dry-run` was refused.
- I commit, tag and push myself from VS Code's terminal (decision log, 17 December 2026).

## My four-part brief for the founder bio

- **Outcome:** a founder bio for a small business or shop owner, a future Ledger Desk customer. After reading it, they understand who I am, how Ledger Desk could help with their bookkeeping, and honestly what I am still learning.
- **Context:** Intermediate in Commerce; now an IT course at GIAIC; AI engineer and full-stack developer; I write about AI and tech on Medium. Projects: Yaadon Ki Baithak (with my team; 3rd place at a hackathon organized by the National Youth Leadership Program, 2026), Glamora (with my team; I'm a co-founder; winner of a GIAIC startup challenge, 2025), Creativity by Humema Handmade Studio (my own handmade business; I built its website alone and deal with its customers), First Footprints (with my team, NASA Space Apps Challenge 2026). Why Ledger Desk: bookkeeping takes a lot of time; AI makes it faster; I check and analyse the results myself, and the accountability is mine.
- **Format:** English, first person ("I build…"), with headings, 150 to 200 words if everything fits, otherwise 300 to 400.
- **Constraints:** no false or exaggerated achievements; say clearly what I haven't done yet; no phone number and no email; only three live links (no GitHub repo links).

Weakest part of the brief, before writing: the context. It didn't say which projects were team work, the full name and year of the hackathon, the Glamora challenge, or my Medium topics. I answered each before the bio was written.

## Dr. Gilsdorf rounds

Graded out of 10 in three areas: clear, specific, honest about what I haven't done yet.

- **Round 1:** clear 7/10, specific 6.5/10, honest 7/10. Evidence: the bio never said what Ledger Desk is, so a shop owner wouldn't know what it does for them; the projects were vague ("a 3D game about space", "a personal styling platform"); "more accurate" was a claim with no proof; it didn't say I check the AI's work, that I'm not an accountant, or that there is no product yet.
- **Round 2:** clear 9/10, specific 9/10, honest 8.5/10. Changed: a first line saying what Ledger Desk is; what each project does; my handmade business and its customers first; a "What I haven't done yet" list. Still wrong: "monthly close" is jargon for a shop owner; "so they are right" promised more than checking can; it said I have no expert but not what I do meanwhile.
- **Round 3:** clear 9.5/10, specific 9/10, honest 9.5/10. Changed: "closing their accounts every month" instead of "monthly close"; "to catch mistakes" instead of "so they are right"; how I work without an expert (official sources, and a qualified accountant reviews anything a customer relies on). Still short of 9.5 on specific: my own part in the three team projects isn't named (my choice: "built with my team").
- After round 3: I gave my Medium topics (AI agents, LLMs, MCP servers, RAG, developer tools), so the "About me" line now names them instead of "AI and technology".
- After reading it aloud, I changed "Why Ledger Desk": I can't check every shop's every entry myself, so instead of "I check and analyse the results myself… The accountability is mine", it now says Ledger Desk shows the owner every entry so they can check it themselves, and the owner always has the final say.
- Then I added how Ledger Desk will keep the owner in control: see every entry, ask the books and see where each number comes from, approve anything important first, and a record of every action.
- Length: 397 words (links not counted), within my 300 to 400.

## Co-founder interview (instruction 5)

1. **The problem.** From running my own handmade business: working out the profit at the end of the month is hard, because once I've bought materials and look at everything together, it gets confusing. I write my orders down, but when there are many, managing them and their timing gets hard. And I can't keep track of what I spend on materials. I think every shopkeeper faces these, but that is my guess, not yet checked with other shop owners.
2. **Who has it.** Two groups, as my first guess: home-based handmade and online sellers like me (selling through Instagram or WhatsApp), and neighbourhood shops such as grocery, clothes or mobile shops. To be checked with real people in steps 11 and 12. I'll start with neighbourhood shops: I think the product fits them best. Home-based online sellers can come later. Step 7 screens this choice. Risk I noted: home-based online sellers may take it up easily, but shop owners who have written in a register for years will be much harder to bring over. I'm keeping shops first; step 7's tests settle it.
3. **Why me.** I run a small business myself, I studied commerce, I'm an AI engineer who can build the product, and I'm a co-founder of Glamora (not live right now; we're still working on it). I'm also a technical writer, so I can explain hard things in simple words. Weak spots: I've never run a shop, so I don't know a shop owner's day from the inside, and I'm not an accountant.
4. **What I know, and what I don't.** What I know: shop owners close to me keep their accounts in a paper register (seen in a few people I know, not checked more widely). What I don't know: whether shop owners would pay for this, and how much; and the bookkeeping and tax rules that apply to them.
5. **Trust.** Shop owners won't trust it straight away. They'll try it first with their own data, such as their stock and purchases; when they see it working and get used to it, they'll start to trust it.
6. **What scares me.** How the work will get done on a $0 budget, and the AI making a mistake in someone's accounts.
7. **Success in a year.** Shop owners are using Ledger Desk and running their books on it, and I've finished all the academy's steps and the PCSF-F exam. I haven't set a number of shop owners yet: I'll decide it after I've talked to shop owners about whether they would pay and how much. Until then I keep a $0 budget while I learn and build.
8. **What would make me change course.** If shop owners say their register works and they have no problem with it, so they don't want to switch; if they don't want to give their accounts to an app or an AI; if home-based sellers need it more than shops do; or if nobody is ready to pay for it.
9. **My first small step.** Finish this academy step. Then think through a shop owner's day, and look at the registers of shop owners close to me and ask what they write in them, without writing down anyone's name or figures.
10. **Why now.** Building with AI has become cheap and fast, so one person can build a company. AI is now good enough to read a photo of a register and turn it into accounts. And shop owners now have smartphones and WhatsApp. (My beliefs, not yet checked: whether AI reads handwritten registers accurately, and whether every shop owner I'd serve uses a smartphone.)

## Still to check

- Whether the NYLP hackathon was international: I'll check my certificate. "International" is left out until then.
- Glamora's live link: its domain has expired; I'll add a new link if I find one.

## What I would do differently

I would think carefully about which customer group to start with at the very beginning. Only late in the step did I see that shop owners who have used a register for years may be much harder to bring over than online sellers.

## Practice

Practice: 11 of 11 (1 B, 2 D, 3 A, 4 C D, 5 A, 6 B, 7 C, 8 B, 9 C, 10 D, 11 A)
Missed: none

## Reflection

- What I learned: how to write a four-part brief (outcome, context, format, constraints); the difference between a guess and evidence, such as "seen in a few people close to me" versus "checked with shop owners"; and that when my AI co-founder asks questions and challenges me, my vague answers become clear.
- What was hard, and how I got past it: step 1 asked me a lot of questions, and finding answers and thinking them through was hard, especially "what if shop owners don't take it?" I got past it by taking the questions one at a time: I understood each one, asked my AI, did my own research and checked the answer myself before giving it.
- What I will learn next on my own: how to reach shop owners and win their trust, so that people who rely on a paper register see that this can make their work faster. I'll learn it from shop owners close to me, and from people who run online businesses too.
