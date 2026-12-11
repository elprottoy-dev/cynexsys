create table public.spendox_expenses (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  description text not null check (char_length(trim(description)) between 1 and 80),
  category text not null check (category in ('Food','Transport','Housing','Other')),
  amount numeric(12,2) not null check (amount between 0.01 and 1000000000),
  spent_on date not null
);

create index spendox_expenses_owner_date on public.spendox_expenses(user_id, spent_on desc, id);

alter table public.spendox_expenses enable row level security;
revoke all on public.spendox_expenses from anon, authenticated;
grant select, insert, update, delete on public.spendox_expenses to authenticated;

create policy spendox_owner on public.spendox_expenses for all to authenticated
  using (user_id = (select auth.uid()))
  with check (user_id = (select auth.uid()));
