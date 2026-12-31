-- Read-only Data API access (Assignment 8). Run after schema.sql.
-- Safe to run again: each policy is dropped before it is created.

-- What exists before the change
select tablename, policyname, cmd, roles
from pg_policies
where schemaname = 'public' and tablename in ('category', 'products');

-- 1. Operation privileges: SELECT only
revoke all privileges on table public.category, public.products
  from public, anon, authenticated;
grant usage on schema public to anon, authenticated;
grant select on table public.category, public.products to anon, authenticated;

-- 2. Row policies: which rows a SELECT may return
alter table public.category enable row level security;
alter table public.products enable row level security;

drop policy if exists "Catalogue categories are public" on public.category;
create policy "Catalogue categories are public"
  on public.category for select
  to anon, authenticated
  using (true);

drop policy if exists "Available products are public" on public.products;
create policy "Available products are public"
  on public.products for select
  to anon, authenticated
  using (is_available);

-- Verify: select should be true, every write should be false
select r.role, t.name as table_name,
  has_table_privilege(r.role, t.name, 'SELECT') as can_select,
  has_table_privilege(r.role, t.name, 'INSERT') as can_insert,
  has_table_privilege(r.role, t.name, 'UPDATE') as can_update,
  has_table_privilege(r.role, t.name, 'DELETE') as can_delete
from (values ('anon'), ('authenticated')) as r (role)
cross join (values ('public.category'), ('public.products')) as t (name)
order by r.role, t.name;

select tablename, policyname, cmd, roles, qual
from pg_policies
where schemaname = 'public' and tablename in ('category', 'products')
order by tablename;
