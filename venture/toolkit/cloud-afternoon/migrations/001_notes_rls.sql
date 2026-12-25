-- Run once in the Neon SQL Editor on the production branch, signed in as the project owner.
-- ledger_desk_worker is the role the Worker connects as: it can log in and never bypasses RLS.
create role ledger_desk_worker login nobypassrls;

-- Let the project owner keep managing the table it hands to the Worker role.
grant ledger_desk_worker to neondb_owner;

-- The new owner needs CREATE on the schema to take ownership of the table.
grant usage, create on schema public to ledger_desk_worker;

create table public.notes (
  company_id text not null,
  body text not null
);

-- The Worker role owns the table so FORCE ROW LEVEL SECURITY is what keeps it inside the wall.
alter table public.notes owner to ledger_desk_worker;
revoke create on schema public from ledger_desk_worker;

insert into public.notes (company_id, body) values
  ('shop-alpha', 'First made-up note for shop alpha.'),
  ('shop-alpha', 'Second made-up note for shop alpha.'),
  ('shop-beta', 'First made-up note for shop beta.'),
  ('shop-beta', 'Second made-up note for shop beta.');

alter table public.notes enable row level security;
alter table public.notes force row level security;

create policy notes_company_isolation on public.notes
  for all
  using (company_id = current_setting('app.company_id', true))
  with check (company_id = current_setting('app.company_id', true));
