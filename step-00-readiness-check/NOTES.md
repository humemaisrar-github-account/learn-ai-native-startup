# Step 00 notes: Are You Ready? Readiness Check

Done when: my four founder checks and my toolkit decision are written in this file, and I know which step I start at.

## A. Time for real people

- Weekly hours: 20 hours a week (the academy's 20-hour pace, about six to eight months).
- Daytime hours for real people: probably yes. I can likely make some time during working hours for interviews (steps 11, 12, 14 and 26), but it isn't certain yet.
- Fixed daytime slots: I can't commit to fixed times. My daytime hours will vary from week to week.
- Result: ready, with one risk to watch: interviews in steps 11, 12, 14 and 26 depend on other people's working hours, and my daytime time isn't fixed.

## B. Accounts and money

- Computer I can install software on: yes.
- GitHub account: yes (this fork).
- Coding agent plan: I have a paid Claude plan with Claude Code now, but it ends on 20 or 21 December 2026. After that I plan to work in OpenCode (the academy's optional third tool; it reads `AGENTS.md`).
- Risk: once the Claude plan ends, the `.claude/settings.local.json` rules no longer protect me. Before I use OpenCode, I need the same rules (deny `git commit`, `git push` and setting secrets; ask before any deploy) in `opencode.jsonc`, and I must never start OpenCode with `--auto`. A free hosted model may log or train on what I send, so I never give it keys, passwords or customer data. The academy's tested free route is Codex on ChatGPT's free plan ([zero-cost workflow](../docs/quratulain-zero-cost-ai-workflow.md)).
- Monthly budget for the company: $0 (checked 16 December 2026). I will follow the zero-cost route: free tiers of Cloudflare, Neon and GitHub, a free AI API, and Stripe in test mode only.
- What $0 can't do, from [Costs](../docs/costs.md) and the zero-cost workflow: live customers' data needs a paid key from a provider that doesn't train on it, and live payments, a domain and messaging at scale cost money. I will look at this budget again before step 26 (first users).
- Result: ready on the zero-cost route, with two risks: my Claude plan ends on 20 or 21 December, and a $0 budget won't cover real customers.

## C. Your venture

- Venture: Ledger Desk, the academy's recommended default (bookkeeping and the monthly close for small businesses and retailers), through all 51 steps, then a [Domain Switch Fork](../docs/domain-switch-fork.md) into my own domain or a client's problem.
- Result: ready. Step 7 screens this choice with its eight tests.

## D. Your partner or committed expert

- Expert: none yet. I am not an accountant, and no qualified accountant is working with me yet.
- Until I find one, I will interview my AI as the domain expert under the [four rules](../docs/one-person-unicorn.md#no-human-expert-yet-interview-ai-as-your-domain-expert): interview it on real-looking cases; verify every key claim against a primary source (law, regulator or tax authority guidance, professional standard, official docs; never another AI, a blog or a forum); record each rule as "AI expert, verified against [source]" with me as the person who checked it; and have a qualified person sign anything high-stakes before a customer relies on it.
- I haven't started looking for an expert yet.
- Result: ready to start, with one risk: no human expert yet.

## Toolkit test 1: Direct your coding agent from a spec and failure tests

- Not taken. I chose to skip the seven toolkit tests and learn this in the toolkit steps (1 to 6).

## Toolkit test 2: Read a short TypeScript file

- Not taken. I chose to skip the seven toolkit tests and learn this in the toolkit steps (1 to 6).

## Toolkit test 3: Branch, commit and push in GitHub Desktop

- Not taken. I chose to skip the seven toolkit tests and learn this in the toolkit steps (1 to 6).

## Toolkit test 4: Deploy a Worker that reads a Neon table

- Not taken. I chose to skip the seven toolkit tests and learn this in the toolkit steps (1 to 6).

## Toolkit test 5: Explain an agent loop, a tool and an MCP server

- Not taken. I chose to skip the seven toolkit tests and learn this in the toolkit steps (1 to 6).

## Toolkit test 6: Write an Agent Skill that picks the right time

- Not taken. I chose to skip the seven toolkit tests and learn this in the toolkit steps (1 to 6).

## Toolkit test 7: Build a golden set and price a model call

- Not taken. I chose to skip the seven toolkit tests and learn this in the toolkit steps (1 to 6).

## Set-up checks (16 December 2026)

- Fork cloned and opened in Claude Code in the Code tab of Claude Desktop.
- Commit and push rule: `.claude/settings.local.json` (git-ignored) denies `git commit`, `git push` and setting secrets, and asks before any deploy, rollback, delete or remote migration. Tested: `git commit --dry-run` was refused.
- Skill self-tests, run on Windows: work-checker passed 47 of 51 (failed: checks `venture/CLAUDE.md` when the checklist names it; finds a file the checklist names inside `venture/`; a key in a git-ignored, untracked `.dev.vars` is not an exception; `--run` reports a passing typecheck). practice-questions stopped with a `FileNotFoundError` during its mock-sitting test. So this checklist item isn't met yet, and I won't trust either skill's code half until it is fixed.

### Windows retest (17 December 2026)

Both failures reproduced. The fixes standardized paths in checker reports, selected npm.cmd on Windows, corrected the generated mock's answer path and used UTF-8 for practice fixtures. Both self-tests now pass in Codex on Windows.

- `python .agents/skills/work-checker/scripts/check.py selftest` — 51 of 51 passed.
- `python .agents/skills/practice-questions/scripts/practice.py selftest` — 33 of 33 passed.

## Decision

- I have written code before, but I chose not to take the toolkit tests. I start at **step 1** and do the whole Founder's Toolkit (steps 1 to 6), so the basics are learned the academy's way before the Idea stage.
- Who decided: my co-founder's suggestion, which I accepted (17 December 2026).

## Reflection

- What I learned: I learned a lot today. I saw the permission rules, and that I have to commit and push myself, not the AI. I also learned that when AI is my domain expert, I have to check what it says against real sources.
- What was hard, and how I got past it: the accountant and expert part. I understood that the expert has to be a real accountant: AI can do the work, but a real accountant is needed. Also deciding about OpenCode and Claude, because my Claude subscription ends on 20 or 21 December, and thinking about the budget: I decided to keep it at zero.
- What I will learn next on my own: to run the git commands myself.
