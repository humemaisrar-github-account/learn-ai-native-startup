Done when: a Cloudflare billing notification was set before my first deploy and Neon's plan limits are noted; `venture/toolkit/cloud-afternoon/` has a deployed Worker named `ledger-desk-toolkit` with `/hello`, `/count/<company>` and `/rows`; a Neon `notes (company_id, body)` table has row-level security enabled and forced, and tests prove a query as company A sees only A's rows, a query as A asking for B's rows returns nothing, and a query with no company set returns nothing, with each test shown failing first when row-level security is not forced; the connection string lives only in git-ignored `.dev.vars` and Worker secrets; `cloud.png` shows the deployed `/rows` route; `CLEANUP.md` lists every resource and records that I deleted each one myself; and I have committed, tagged `step-05-done` and pushed.

Route: On my own

# Step 5 notes: The Cloud in an Afternoon

## What I did

Built and tested a Cloudflare Worker with a Durable Object and a Neon Postgres table protected by forced row-level security, proved the isolation wall with tests that failed when `FORCE ROW LEVEL SECURITY` was removed and passed when it was restored, deployed and checked the routes, captured `cloud.png`, and deleted every resource afterwards. The code, tests, schema migration and cleanup record are in `venture/toolkit/cloud-afternoon/`; `npm run check` runs the Worker typecheck and lint, `npx vp test --run` runs the five tests (it needs a Neon database connection string in `.dev.vars`), and the rest of this file records each instruction, the cleanup, the walkthrough, the review and the reflection.

## Instruction 2: Billing notification and Neon plan limits

- Cloudflare billing alerts were set on 20 December 2026, before anything was deployed, with `cf` 1.2.0 signed in to my Cloudflare account:
  - The legacy `billing_usage_alert` via `npx cf alerting policies create` was tried first, as the step says; it refused a filter-free policy (`17103`) and refused `workers` as the product (`17106: Invalid product selection`). I followed Cloudflare's current CLI guide ("Manage spending limits and alerts with the cf CLI", updated 13 November 2026), which uses `cf billing spend-policies create`.
  - Two email alerts were created with `--action notification` (they email without blocking usage), both enabled, sent to the account's billing email:
    - Workers, $5 threshold (`threshold_cents: 500`): `Ledger Desk Workers $5 email alert`.
    - Durable Objects, $5 threshold (`threshold_cents: 500`): `Ledger Desk Durable Objects $5 email alert`.
  - Cloudflare emails at 80% and 100% of the threshold. Both policies were listed back with `cf billing spend-policies list` and show `enabled: true`.
- Neon plan: Free ($0/month). Limits noted from Neon's plans page (updated 19 December 2026) and the Console Billing page: 100 projects; 10 branches per project; 100 CU-hours of compute per project per month; autoscaling up to 2 CU (8 GB RAM); 1 GB Postgres storage per project (up to 20 GB across the account); 5 GB public network transfer per project per month; scale to zero after 5 minutes; 6-hour instant restore window (up to 1 GB of changes); 1 manual snapshot; spending notifications are not available on Free (Launch and Scale only).
- Nothing was deployed before these were set.

## Instruction 3: Worker and Durable Object, run locally

- Created the Worker in `venture/toolkit/cloud-afternoon/` with `npx -y cf init venture/toolkit/cloud-afternoon --package-manager npm --no-install`, named `ledger-desk-toolkit` in `cloudflare.config.ts` with `compatibilityDate: "2026-12-19"` and the Durable Object declared as `Counter: exports.durableObject({ storage: "sqlite" })`.
- Why the object's name decides whose counter it is: Durable Objects are addressed by name through `idFromName(name)`; requests for the same name reach the same object and its SQLite storage, and a different name gets a different object. The Worker uses `company:<company>`, so `company:acme` and `company:globex` keep separate counts without a shared variable.
- Ran locally with `cf dev`: `/hello` returned `Hello from the Ledger Desk toolkit!`; `/count/acme` returned `{"name":"company:acme","count":1}` then `2`; `/count/globex` returned `{"name":"company:globex","count":1}`; an unknown path returned 404.

## Instruction 4: Neon and row-level security

- Neon project `ledger-desk-toolkit` (`soft-wind-31125349`), Free plan, region AWS US East 2 (Ohio), Postgres 18, branch `production` (`br-delicate-lab-bojqgtxt`), database `neondb`.
- Migration `migrations/001_notes_rls.sql` creates role `ledger_desk_worker` with `LOGIN NOBYPASSRLS`, gives ownership of `public.notes` to it, inserts two made-up rows each for `shop-alpha` and `shop-beta`, enables and forces row-level security, and creates policy `notes_company_isolation`.
- Why the role was created with SQL: a role created from the Neon Console is a member of `neon_superuser` with `BYPASSRLS`, and `ALTER ROLE ... NOBYPASSRLS` was refused (`SQLSTATE 42501`, no admin option). The SQL-created role has no `BYPASSRLS`. Its first password had to be set with one temporary SQL `ALTER ROLE ... PASSWORD` before the Console's Reset password could generate the real one (Neon refuses to reset a role that has never had a password); the temporary value was discarded and neither password is recorded here.
- The Worker role owns `public.notes`, so `FORCE ROW LEVEL SECURITY` is what applies the policy to the owner. The Worker connects as `ledger_desk_worker`, whose `rolbypassrls` is `false`. Verified in the SQL Editor: table owner `ledger_desk_worker`, `relrowsecurity = true`, `relforcerowsecurity = true`, policy `notes_company_isolation` with `cmd = ALL` and both `qual` and `with_check` equal to `(company_id = current_setting('app.company_id'::text, true))`, 4 seed rows.
- Policy line by line:
  - `create policy notes_company_isolation on public.notes` names the policy and the table it guards.
  - `for all` applies it to SELECT, INSERT, UPDATE and DELETE.
  - `using (company_id = current_setting('app.company_id', true))` filters which existing rows a statement can see or change. `current_setting('app.company_id', true)` returns NULL instead of erroring when the setting is missing; `company_id = NULL` is not true, so no rows pass.
  - `with check (company_id = current_setting('app.company_id', true))` checks rows being inserted or updated, so a request cannot write a row for another company.
  - `alter table public.notes enable row level security;` turns the wall on; `alter table public.notes force row level security;` applies it even to the table's owner.
- `/rows` takes the company only from the test header `x-test-company` (toolkit only; from step 20 the company comes from the signed-in user) and sets `app.company_id` with `set_config('app.company_id', $1, true)` inside the same transaction as the read; `true` makes the setting transaction-local so it cannot leak to another request on a pooled connection.
- Connection string is only in git-ignored `venture/toolkit/cloud-afternoon/.dev.vars` (checked with `git check-ignore`); tracked `.dev.vars.example` has a placeholder only.
- Implementation note: the first version used the Neon serverless driver's WebSocket `Client`, which passed the tests but printed uncaught `Network connection lost` errors in the local Workers runtime on each query. I switched to the driver's HTTP `neon()` with `sql.transaction([...set_config..., ...select...])`; tests are clean and faster. Rows are checked at the boundary with a small runtime guard instead of an unchecked cast.

## Instruction 5: Proving the wall

- With all policies in place: `npx vp test --run` passed 5 of 5 tests (`/hello`, two-company counters, and the three row-level-security tests).
- Ran `alter table public.notes no force row level security;` in the Neon SQL Editor and re-ran the suite: 3 failed | 2 passed.
  - `returns only company A's rows when queried as company A`: expected `[ …(4) ]` to deeply equal `[ …(2) ]` (saw all four rows, not only shop-alpha's two).
  - `returns nothing when company A asks for company B's rows`: expected `[]`, received shop-beta's two rows.
  - `returns nothing when no company is set`: expected `[]`, received all four rows.
  - `/hello` and the counter test still passed.
- Restored `alter table public.notes force row level security;` and re-ran: 5 passed of 5.

## Instruction 6: Deploy, check, cleanup

- Deploy was approved before running it. The first `npm run deploy` refused because the new Worker required `NEON_DATABASE_URL` and offered `cf deploy --secrets-file`; deployed with `npx cf deploy --secrets-file .dev.vars` (the git-ignored file), so the secret was uploaded without being printed. Worker URL: `https://ledger-desk-toolkit.humemaisrarali.workers.dev`; version ID `dcca7a08-27fc-495b-9d20-d04a49c42cf9`.
- The first requests right after deploy returned 404 with Cloudflare error 1042; after a short wait the URL served normally.
- Called the deployed routes:
  - `/hello` → 200 `Hello from the Ledger Desk toolkit!`
  - `/count/acme` twice → 200 `{"name":"company:acme","count":1}` then `count: 2`; `/count/globex` → 200 `{"name":"company:globex","count":1}`.
  - `/rows` with `x-test-company: shop-alpha` → 200 with only shop-alpha's two rows.
  - `/rows` with no header → 200 `[]`.
- `step-05-the-cloud-in-an-afternoon/cloud.png` shows the deployed `/rows` route: the browser cannot attach a custom header in a plain address-bar request, so the page at the deployed worker URL fetched `/rows` with the test header and displayed the real status (200) and response body unchanged.
- Resource inventory is in `venture/toolkit/cloud-afternoon/CLEANUP.md`: Cloudflare Worker `ledger-desk-toolkit` (`9c368b6c284043f5a873ede9643809e8`), Durable Object namespace `ledger-desk-toolkit_Counter` (`18fdebba425a4eba9be4a5bec565e08b`), Worker secret `NEON_DATABASE_URL`, two billing spend policies (`a530b12d-38aa-44f2-ac3c-3b93af6d1c0f` and `0a838f8e-c5c6-4ee3-abe8-e6d875f86846`); Neon project `ledger-desk-toolkit` and its branch, database, role, table and policy; local `.dev.vars`.
- Cleanup completed on 23 December 2026, each resource deleted by me one at a time and confirmed gone:
  - Worker `ledger-desk-toolkit`: deleted; `npx cf workers list` no longer shows it and `cf workers get ledger-desk-toolkit` returns 404.
  - Durable Object namespace `ledger-desk-toolkit_Counter`: gone; `npx cf durable-objects namespaces list --per-page 100` shows none for this Worker.
  - Worker secret `NEON_DATABASE_URL`: removed with the Worker.
  - Both billing spend policies: deleted; `npx cf billing spend-policies list` shows no Ledger Desk policies.
  - Neon project `ledger-desk-toolkit`: deleted in the Neon Console; the Projects page shows "You currently have no projects" with the banner "1 project is set to be permanently deleted.", and the direct project URL no longer opens the project. Neon's docs say a deleted project can be recovered for 7 days, after which deletion is permanent.
  - Local `.dev.vars`: deleted (`.dev.vars.example` kept).
- All boxes in `CLEANUP.md` are checked with the deletion date and how each one was confirmed.

## Instruction 7: Talk it through with my co-founder

- Where each piece runs: the browser or curl reaches the Cloudflare edge Worker in `src/index.ts`, which is stateless between requests; `/count/<company>` addresses a Durable Object `Counter` by name (`company:<company>`), so one name gets one object with its own SQLite storage and requests to it run one at a time; `/rows` reaches Neon Postgres in AWS US East 2 (Ohio), where `public.notes` has forced row-level security; the database secret lives only in `.dev.vars` locally and as a Worker secret when deployed.
- Cost at 10 and 1,000 customers (estimates from the Cloudflare Workers pricing page updated 21 December 2026 and the Neon pricing page updated 14 December 2026, both read on 23 December 2026; no AI model calls included):
  - At 10 customers with light traffic: $0/month on the free tiers. Cloudflare Free includes 100,000 Worker requests/day and 100,000 Durable Object requests/day; Neon Free includes 100 CU-hours/month, 1 GB storage and 5 GB public network transfer, and compute scales to zero after 5 minutes idle.
  - At 1,000 customers, assuming about 100 small requests per customer per day (about 3 million requests/month): Cloudflare Workers Paid is $5/month including 10 million requests, plus about $0.30 for Durable Object requests beyond the 1 million included, so roughly $5–$6/month. On Neon, if compute stays awake around the clock at 0.25 CU, that is about 182.5 CU-hours/month, about $19/month at Launch's $0.106/CU-hour, plus storage at $0.35/GB-month, so roughly $10–$25/month. The total is tens of dollars per month, not per-customer databases.
- What breaks first: Neon Free's 100 CU-hour monthly compute quota (at 0.25 CU that is about 400 active hours, or about 13.3 hours a day) suspends the project's compute until the next billing period; Neon Free's 5 GB transfer limit suspends compute too, and its 1 GB storage limit blocks writes. Cloudflare Free's 100,000 requests/day limit is the next limit, removed by the $5 paid plan. Architecturally, a single Durable Object per company serializes that company's work, so one very busy customer would slow first, and `public.notes` has no index on `company_id` yet. Before real customers, the biggest correctness change is replacing the `x-test-company` header with the company from the verified sign-in (step 20).
- RLS policy explained back one question at a time: `USING` compares each row's `company_id` with the transaction's `app.company_id`, so with `shop-alpha` set only its rows are visible or affected, and a missing setting returns `NULL` so nothing passes; `WITH CHECK` checks inserted and updated rows and rejects a `shop-alpha` transaction writing a `shop-beta` row; `ENABLE` alone lets the table owner bypass policies, while `FORCE` applies them to the owner too (the Worker role owns the table), which is why removing `FORCE` let it see all four rows; `set_config(..., true)` makes the setting last only for the transaction, so pooled connections cannot leak one company's setting to the next request; the Worker role is `NOBYPASSRLS`, otherwise it could bypass policies despite `ENABLE`, `FORCE` and the policy; and the company value must come from the verified sign-in, never from a caller-controlled header.
- Decision recorded in `venture/docs/decision-log.md` (dated 2026-12-23, who decided: me): stay on free tiers while learning, and upgrade to Neon Launch when compute approaches 100 CU-hours/month and to Cloudflare Workers Paid when requests approach 100,000/day. Options weighed: A, free tiers with upgrade thresholds; B, paid plans from the start. Reason: it keeps the $0 budget while learning, the limits to watch and how to set billing alerts are now known, and paid capacity is worth paying for once real customers and traffic justify it. What would change it: real traffic approaches either threshold, or a later step needs a paid-only feature.

## Dr. Gilsdorf review

This is a process review of my work, not an official Board grade.

**Round 1 (first implementation)**

- **Correctness: 8.5/10.** Evidence: the five tests passed with the first version, and the three row-level-security tests were written around `shop-alpha` and `shop-beta`. Deduction: the first version used the Neon driver's WebSocket `Client` and printed uncaught `Network connection lost` errors in the local Workers runtime on each query; `npm run check` also rejected an unchecked type assertion and a chained assertion in `src/index.ts`.
- **Safety, tenant isolation and privacy: 9/10.** Evidence: `.dev.vars` was git-ignored (`git check-ignore`), the committed `.dev.vars.example` held only a placeholder, the migration enabled and forced RLS, and all rows were made-up. Deduction: the first row parsing relied on an unchecked cast, and the test route taking `x-test-company` still had to be clearly marked as toolkit-only and replaced by verified sign-in later.
- **Clarity: 8.5/10.** Evidence: the Worker had three clear routes and the migration had comments explaining the role and ownership. Deduction: the implementation mixed WebSocket transaction handling with the three routes, and the cleanup inventory was not finished until after the review.

**Round 2 (after the fixes)**

- **Correctness: 9.5/10.** Evidence: switched to the driver's HTTP `neon()` and `sql.transaction([...set_config..., ...select...])` with a runtime `toNoteRows` guard; `npx vp test --run` passed 5 of 5 cleanly and faster; with `FORCE` turned off, 3 tests failed and 2 passed (company A saw all 4 rows, asking for company B returned shop-beta's 2 rows, no company returned all 4 rows); after restoring `FORCE`, 5 of 5 passed; the deployed routes returned the expected results and `cloud.png` shows deployed `/rows` returning 200 with only shop-alpha's rows; `npm run check` passes with all 8 files correctly formatted and no warnings, lint errors or type errors in 5 files; every resource in `CLEANUP.md` was deleted and confirmed gone. Open item: after cleanup the Neon database and `.dev.vars` are deleted, so the tests cannot be re-run until the database is recreated from the migration.
- **Safety, tenant isolation and privacy: 9.5/10.** Evidence: the database secret was never committed, deployed through `cf deploy --secrets-file .dev.vars` without being printed, and deleted with the Worker and local `.dev.vars`; the role `ledger_desk_worker` is `LOGIN NOBYPASSRLS`; the table is owned by that role and has RLS enabled and forced with policy `notes_company_isolation`; `set_config('app.company_id', ..., true)` is transaction-local; all seed rows are synthetic; no real name, email, phone or customer data is in the tracked files. Remaining note: `x-test-company` is only for this toolkit step; the real door must take the company from verified sign-in.
- **Clarity: 9.5/10.** Evidence: the RLS policy is explained line by line in this file and explained back in the walkthrough; `CLEANUP.md` lists every Cloudflare and Neon resource with its ID and deletion confirmation; the decision log records the free-tier decision with its options and evidence.

## What I would do differently

- I would create the Worker's database role with SQL from the start (`create role ledger_desk_worker login nobypassrls`), as the migration now does, instead of creating a role in the Neon Console first and finding it inherited `BYPASSRLS` and could not be altered to `NOBYPASSRLS`.
- I would run `npm run check` after editing `CLEANUP.md` as well, so its formatting issue was caught immediately rather than at the end-of-step check.
- I would write the free-tier threshold decision in the decision log before the walkthrough, so the cleanup and the plan to watch the limits are recorded together.

## Practice questions

Practice: 10 of 10 (1 A, 2 C, 3 B, 4 C D, 5 A, 6 B, 7 D, 8 B, 9 C, 10 A)
Missed: none

## Reflection

- What I learned: how forced row-level security really works: `USING` filters visible and affected rows, `WITH CHECK` guards written rows, `ENABLE` lets the table owner bypass the policy while `FORCE` closes that gap, a `NOBYPASSRLS` role and a transaction-local `app.company_id` from the verified sign-in keep tenants apart, and a Durable Object's name decides whose state it holds.
- What was hard, and how I got past it: making RLS actually apply to the Worker was hard because the Console-created role bypassed it and Neon refused to alter that role to `NOBYPASSRLS`; I got past it by writing the role and ownership into the SQL migration, proving the wall by turning `FORCE` off and seeing the three tests fail, and switching the database driver to HTTP transactions to remove the uncaught connection errors.
- What I will learn next on my own: how step 6 measures an AI worker with tests and evals, and how the verified sign-in (Better Auth) will supply the company for row-level security in step 20 instead of a test header.
