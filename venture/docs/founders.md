# Founders

Version 1, 27 December 2026.

Ledger Desk is run as a solo founder with a committed expert. Right now there is one founder (me, the builder) and no qualified accountant has joined yet. The expert side below is the role a committed expert — a qualified accountant — takes on when appointed. Until then I cover that side with the academy's no-human-expert route: I interview the AI as domain expert, check every rule against a primary source myself, approve each rule only after checking it, and a qualified accountant must sign before a customer relies on the worker's output. The AI's domain knowledge is a draft, not evidence; it never records an approval and never invents evidence.

## Who owns what

| Role | Who | Owns |
| --- | --- | --- |
| Expert | Committed expert (a qualified accountant, once appointed) | The problem, the judgment, the work rules, the review contract and the customer relationships |
| Builder | Founder (me) | The stack, the specs and the tests |
| Both | Founder and expert | The evidence and the decisions |

- **The expert owns the problem, the judgment, the work rules, the review contract and the customer relationships.** The expert decides what the bookkeeping rules are, edits and signs the review contract, reviews the worker's output, and signs what goes to a customer. In the knowledge record, `venture/ksor/knowledge/rules/` holds the twenty rules, each with an anonymized example and a source. A rule reaches the AI Worker only after a person approves it in the record; a draft stays out.
- **The builder owns the stack, the specs and the tests.** I decide how Ledger Desk is built and tested (TypeScript, Cloudflare Workers, Neon, the MCP connector and worker), write the specs and tests, and implement the rules the expert approves. I never change an approved rule on my own.
- **Both own the evidence and the decisions.** Customer discovery, pilot scope, the evidence behind a rule, and any change that touches signed work are decided together and recorded in `venture/docs/decision-log.md`. Evidence is never invented: no made-up interview, user, promise or payment.

While no qualified accountant has joined:

- I am the owner and the only approval authority for `knowledge/rules/` in `venture/ksor/.ksor/governance.yaml`.
- Before I approve a rule, I open its primary source myself and check that it says what the rule says; if it does not, I rewrite or drop the rule.
- Each rule's approval note reads "AI expert, verified against [source]", with me as the person who checked it.
- When a qualified accountant joins, their role (`human:expert`) becomes the owner and the only approval authority for `knowledge/rules/`, and they re-approve all twenty rules.

## How you decide

- **The expert decides alone:** what the work rules are; whether a piece of output passes the review contract; what is signed before it goes to a customer.
- **The builder decides alone:** the stack, the specs, the tests, and the order and method of building within the agreed scope. The founder can always stop shipping.
- **We decide together:** the evidence plan, the scope of a pilot, any change to a rule, any change to the review contract, and changes that touch work already signed.
- **How a disagreement is settled:** we write both views in the decision log and do not pick one silently. If we disagree about a work rule, any output that depends on that rule is paused until a primary source or the expert resolves it. Nobody quietly builds a different choice from the one recorded. If a choice breaks an academy rail (for example, a customer's company coming from their sign-in and not from input, or forced row-level security), we name the rail and choose again.
- **Equity and legal agreements:** any equity split or other agreement between the founders needs a lawyer. This document does not create one, we will not draft legal terms ourselves, and we will have a qualified lawyer prepare and review any such agreement before signing it.

## Time and commitment

- **Founder:** 10–12 hours a week now, for building and testing Ledger Desk at the Idea stage.
- **Committed expert (once appointed):** 2–4 hours a month, for rule review, rule approvals and review-contract signing.
- **If my hours drop below 10 a week for two weeks in a row:** I pause new customer promises and re-plan.
- **If the expert cannot give the agreed time:** no new rule approvals or customer sign-offs happen until a replacement expert is in place.
- Any change to these hours is written in the decision log with the date and the reason.
