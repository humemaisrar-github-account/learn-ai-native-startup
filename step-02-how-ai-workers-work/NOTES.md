Done when: my tiny worker runs one tool in a loop on Gemini's free tier and stops at 5 turns or 5 cents (priced at Gemini's paid rates), one real run's `trace.json` is committed with no key in it, the tests pass with no key (including the turn-cap test), and I have committed, tagged `step-02-done` and pushed it myself.

Route: On my own

# Step 2 notes: How AI Workers Work

## What I did

- Built a small TypeScript worker with one tool that looks up a made-up shop's chart of accounts and suggests a category for a bank line.
- Used a Gemini free-tier key stored in the Git-ignored .env file, and used made-up data only.
- Added a loop with five-turn and five-cent estimated-cost caps, saved a real run's trace, and wrote tests that use a recorded model answer without a key.
- Answered the step's three loop questions, all 11 practice questions, and the five co-founder questions.
- Ran the typecheck successfully and passed all eight tests, including the final-answer dollar-cap case.

## Dr. Gilsdorf review

This is a process review of my work, not an official Board grade.

**Round 1**

- **Correctness: 9.5/10.** Evidence: the TypeScript typecheck passed, all eight tests passed, and trace.json records a real run ending with an answer after two model calls. The tests cover both caps, including a final-answer call that crosses the dollar cap.
- **Safety, tenant isolation and privacy: 9.5/10 for this prototype.** Evidence: the worker uses a made-up chart, its only tool reads categories, it cannot post to books or move money, and the API key is in a Git-ignored .env file. My trace scan found no common credential pattern. This review covers the small prototype, not a future customer-facing product.
- **Clarity: 9.5/10.** Evidence: the six concepts are explained in plain English, and the five co-founder answers distinguish what the model requests from what the code runs, what the MCP server offers, and what the current worker cannot do.

## Key and spending limit

- I use Gemini's free tier, not the paid Anthropic API, because I keep a $0 budget while I learn and build (decision log, 18 December 2026; the zero-cost guide, `docs/quratulain-zero-cost-ai-workflow.md`, lists Gemini's free tier).
- My key comes from Google AI Studio and lives only in `venture/toolkit/tiny-worker/.env`, which Git ignores (checked with `git check-ignore`).
- In place of a Console spending limit, I keep the key on the free tier: its project has no billing, so a call can't cost money. If I ever turn billing on, I will set a monthly budget first.
- I confirmed that I chose a Google AI Studio key on the free tier. I have not shared the key here.
- Google's terms say prompts and responses submitted through unpaid services may be used to improve and develop its products and machine-learning technologies, and human reviewers may process them. I send only made-up data, not personal, confidential, or customer information ([Gemini API Additional Terms](https://ai.google.dev/gemini-api/terms)).

## Six words in my own words

- **AI model:** An AI model is a system trained on data to learn patterns. When I give it text, a language model uses those learned patterns to predict what text should come next. By itself, the model does not edit files, browse the internet, or use tools. It can use the context supplied to it in a conversation, but it does not independently keep a lasting memory. Instructions, tools, and a loop around the model let an agent take actions. The model is like the brain; the agent is the wider system that can do a job.
- **Token:** A token is a piece of text used by a language model. It can be a whole short word, part of a longer word, or a few characters. In English, a rough estimate is that one token is about four characters, or that 100 tokens are about 75 words, but the exact count depends on the text and the model's tokenizer. Both the prompt sent to the model and its reply count as tokens. API charges are often based on token counts, and a model's context limit is also measured in tokens. The same meaning can use different numbers of tokens in different languages, so Roman Urdu, Urdu, and Hindi may use more tokens than equivalent English text depending on the tokenizer.
- **Tool:** A tool is a function or piece of code that performs a specific task, such as searching or reading a file. The model can request a tool by naming it and providing input. The surrounding code runs the function and sends its result back to the model in the next turn. A model can work with information in its prompt, but it needs an appropriate tool to access files, search, or other outside systems.
- **Agent loop:** An agent loop is code that sends the task, conversation, and available tools to a model. The model either replies or asks to use a tool. If it asks for a tool, the code runs it and sends the result back to the model. This cycle repeats until the model answers or a limit, such as a turn or cost cap, stops it.
- **MCP server:** Model Context Protocol (MCP) is a standard way for AI applications to connect to external systems. An MCP server can offer tools, resources, and prompt templates in a standard format, so MCP-compatible clients such as Claude, ChatGPT, or my own worker can discover and use them without a separate custom integration for each client. In Step 21, one remote MCP server for Ledger Desk will provide shared tools to both product faces ([MCP specification](https://modelcontextprotocol.io/specification/2026-07-28/basic)).
- **AI Worker:** An AI Worker, or Digital FTE, is an agent loop made into a dependable digital employee. The agent loop is like its engine. The worker has a clear job, tools, memory, limits, a reviewer, and a cost per result. For Ledger Desk, it could use a lookup tool to suggest a category for a bank line; a reviewer should check the suggestion.

## Instruction 4: three questions on my loop

1. **Why did the model ask for `lookupCategories` on turn 1 instead of answering?** My answer: the model didn't have the shop's list of categories; it lives only in my code. Like a new accountant at a shop, it asks for the list first. It knew to ask because it reads what it is given: the tool's description and the system instruction both say to call the tool before suggesting a category. Right.
2. **Why did input tokens grow from 215 on turn 1 to 605 on turn 2, and what does that do to the cost?** My answer: the list of categories made the tokens grow, and the cost grows too. Right. What I add: every call resends the whole conversation (the task, the model's tool request and the tool's result), so each turn costs more than the one before, and a long loop costs far more than its number of turns suggests. That is one reason the turn and dollar caps live in code.
3. **If the model keeps asking for `lookupCategories`, what does my loop do and when does it stop? Why is the 5-turn limit in code, not in the prompt?** My answer: my loop runs at most 5 turns. On turns 1 to 4, if the model asks for `lookupCategories`, my code runs the tool and sends the result back. On turn 5 the loop stops with `turn_cap`, so it can never run forever. I put the limit in code, not in the prompt, because the model can ignore a prompt, especially when it is stuck asking for the same tool again and again. The cap is enforced in my code, so the model cannot override it; my test checks that the implementation actually stops at the cap. The cap protects me from a big bill, a slow run, and a loop that never ends. The 5-cent dollar cap can stop the loop even earlier if calls get expensive before turn 5.

## Practice questions

Practice: 11 of 11 (1 D, 2 C, 3 A, 4 B, 5 C D, 6 B, 7 A, 8 C, 9 D, 10 A, 11 B)
Missed: none

## Instruction 6: Talk it through with my co-founder

1. **What can the current tiny worker do, and what must a person do?** My answer: The current tiny worker can look at a bank-line description and suggest a category. It cannot post a final entry to the books by itself. A person must review and approve any final posting.
2. **Who runs a requested tool, and how does its result get back to the model?** My answer: The model only requests lookupCategories; it does not run the function itself. The function is defined in tool.ts, and loop.ts runs it when requested. The loop sends the result back to the model in a tool-result message, and the model uses it in a later call to give its answer.
3. **How does an MCP server let different AI clients use tools?** My answer: An MCP server offers tools through a standard protocol. MCP-compatible clients, such as Claude, ChatGPT, or my own agent, can discover and call those tools through the same standard, without a separate custom interface for each client. In my tiny worker, the tool is wired directly into my code. In Step 21, Ledger Desk will offer its tools through one remote MCP server, so both product faces can use the same core.
4. **How is an AI Worker more than an agent loop, and what can this tiny worker do on its own?** My answer: An agent loop is the mechanism that sends the task and conversation to the model, runs a requested tool, and returns the result until the model answers or a cap stops the loop. An AI Worker is that loop made into a dependable digital employee with a clear job, tools, memory, limits, a reviewer, and a cost per result. My tiny worker can read a bank-line description, use lookupCategories to get the shop's made-up chart of accounts, and suggest a category with a reason. It keeps conversation history during the run and records the calls and estimated cost in the trace, but it has no persistent memory, reviewer, or approval workflow yet. It cannot post the final entry, move money, or decide for the owner. A person must review and approve any future posting.
5. **What does trace.json show, and what does it not prove?** My answer: The trace records the model calls, tool requests, token counts, timing, stop reason, final answer, and an estimated cost using paid-tier prices. It helps me inspect and measure a run, but it does not prove that the suggested category is correct. I need a separate review or evaluation to check correctness.

## What I would do differently

- What I would do differently: I would still follow the project's steps, but I would write down my prediction before each step and check it against the code and trace.

## Reflection

- What I learned: I learned that an AI Worker can act like an assistant, carrying out a defined task on my behalf through its tools and within its limits. I remain responsible for reviewing its work and making final decisions.
- What was hard, and how I got past it: The hardest part was understanding how a tool call moves between the model and the worker code. I worked through what the model requests, what the code runs, and how the result returns, until I could explain the process in my own words.
- What I will learn next: I want to learn how to check each change against the project's requirements and keep the design, code, and explanations consistent. I want to build a sound structure from the start, review the code as I go, and catch problems early so the parts fit together and are easier to maintain.
