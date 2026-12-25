# Cleanup: Step 5 — The Cloud in an Afternoon

Every Cloudflare and Neon resource this step created, with its identifier and how to remove it. Delete only the items below: the Cloudflare account also holds other Workers and Durable Object namespaces that belong to other projects.

Delete in this order: Worker, billing alerts, Neon project, local `.dev.vars`.

## Cloudflare

Account ID `c5c937a5b065d72f0c117b1327ce5c9f`, managed with `npx cf` from `venture/toolkit/cloud-afternoon/`.

| Resource                                                                         | Identifier                                                                                                     | How it is removed                                                                                                                                                     |
| -------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Worker `ledger-desk-toolkit`                                                     | Worker ID `9c368b6c284043f5a873ede9643809e8`; URL `https://ledger-desk-toolkit.humemaisrarali.workers.dev`     | Run `npx cf workers delete ledger-desk-toolkit` and confirm. This deletes the Worker, its versions and its `workers.dev` route.                                       |
| Durable Object namespace `ledger-desk-toolkit_Counter` (class `Counter`, SQLite) | Namespace ID `18fdebba425a4eba9be4a5bec565e08b`; stored counts for `company:acme` (2) and `company:globex` (1) | Deleted automatically with the Worker. Check with `npx cf durable-objects namespaces list --per-page 100`.                                                            |
| Worker secret `NEON_DATABASE_URL`                                                | Bound to `ledger-desk-toolkit`                                                                                 | Deleted with the Worker.                                                                                                                                              |
| Billing spend policy `Ledger Desk Workers $5 email alert`                        | Policy ID `a530b12d-38aa-44f2-ac3c-3b93af6d1c0f`                                                               | Run `npx cf billing spend-policies delete a530b12d-38aa-44f2-ac3c-3b93af6d1c0f --if-match 1` (run `npx cf billing spend-policies list` first if the version changed). |
| Billing spend policy `Ledger Desk Durable Objects $5 email alert`                | Policy ID `0a838f8e-c5c6-4ee3-abe8-e6d875f86846`                                                               | Run `npx cf billing spend-policies delete 0a838f8e-c5c6-4ee3-abe8-e6d875f86846 --if-match 1` (check the version first if needed).                                     |

Observability (logs, traces, issues) is a setting in `cloudflare.config.ts` on the Worker and has no separate resource. No KV, R2, Queues, custom domains or routes were created.

## Neon

Project `ledger-desk-toolkit`, project ID `soft-wind-31125349`, organization `org-holy-cake-93100362`, region AWS US East 2 (Ohio), Postgres 18, Free plan.

In the Neon Console, open the project, then **Settings → Delete project** and confirm. Deleting the project removes everything tied to it:

| Resource                      | Identifier                                                                                                     |
| ----------------------------- | -------------------------------------------------------------------------------------------------------------- |
| Branch `production` (default) | `br-delicate-lab-bojqgtxt`                                                                                     |
| Database `neondb`             | inside the project                                                                                             |
| Role `ledger_desk_worker`     | created in the SQL Editor; owns `public.notes`                                                                 |
| Table `public.notes`          | RLS enabled and forced; policy `notes_company_isolation`; 4 made-up seed rows for `shop-alpha` and `shop-beta` |
| Default role `neondb_owner`   | pre-existing default, removed with the project                                                                 |

No extra branches or snapshots were created.

## Local

`venture/toolkit/cloud-afternoon/.dev.vars` is git-ignored and holds the connection string. Delete it after the Neon project is gone (keep `.dev.vars.example`).

## Confirmation

- [x] Worker `ledger-desk-toolkit` gone (`npx cf workers list` does not show it; `cf workers get ledger-desk-toolkit` returns 404; deleted 23 December 2026. The CLI's optional Container check returned 401 because this Free-plan account has no Cloudflare Containers, and this Worker defines no Container.)
- [x] Durable Object namespace `ledger-desk-toolkit_Counter` gone (`npx cf durable-objects namespaces list` shows none)
- [x] Worker secret `NEON_DATABASE_URL` gone with the Worker
- [x] Both billing spend policies gone (`npx cf billing spend-policies list` shows no Ledger Desk policies; deleted 23 December 2026)
- [x] Neon project `ledger-desk-toolkit` gone (deleted in the Neon Console on 23 December 2026; the Projects page shows "You currently have no projects" and "1 project is set to be permanently deleted."; the direct project URL no longer opens the project. Neon's docs say a deleted project can be recovered for 7 days, after which deletion is permanent.)
- [x] Local `.dev.vars` deleted (deleted 23 December 2026; `.dev.vars.example` kept)
