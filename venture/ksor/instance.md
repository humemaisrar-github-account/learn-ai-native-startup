---
format: 2
name: ledger-desk-rules
title: Ledger Desk rules
description: Approved bookkeeping rules for keeping the cash and bank books of one-outlet neighbourhood kiryana and grocery shops in Pakistan and closing them every month.
toolchain:
  requires: ">=0.0.86"
  scaffolded: "0.0.86"
database:
  dsn_env: KSOR_DB_URL
---

This record is authoritative for the bookkeeping rules Ledger Desk applies when it classifies and records the cash and bank transactions of a one-outlet neighbourhood kiryana or grocery shop in Pakistan (1 to 5 staff, cash and bank) and closes the shop's books every month with a profit-and-loss and cash summary.

It does not cover payroll, tax filing, inventory valuation or multi-branch work. Those are outside the first version of Ledger Desk's body of work.

Each rule in `knowledge/rules/` states one decision in the domain expert's words, gives a made-up example, and names its source. The sources are Pakistan's Income Tax Ordinance, 2001 (FBR consolidated text amended to 20 February 2026) and the IFRS Foundation's Conceptual Framework for Financial Reporting (Project Summary, March 2018).

The rules were drafted by the AI acting as domain expert and verified against those primary sources by the founder (`human:founder`) under the academy's no-human-expert route. No qualified accountant has reviewed or approved them yet. The founder is the owner and only approval authority for `knowledge/rules/` until a qualified accountant joins; that accountant must then re-approve every rule and sign the review contract before a customer relies on the worker's output.

Until a rule is approved, `ksor build` reports it as a draft and admits it to no machine surface, so it can never reach Ledger Desk's AI Worker.
