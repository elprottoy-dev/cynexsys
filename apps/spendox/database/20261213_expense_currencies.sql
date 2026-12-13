alter table public.spendox_expenses
  add column original_currency text,
  add column original_amount numeric(24,12),
  add column bdt_per_unit numeric(24,12),
  add constraint spendox_conversion_valid check (
    (original_currency is null and original_amount is null and bdt_per_unit is null)
    or (
      original_currency is not null and original_currency ~ '^[A-Z][A-Z0-9.-]{1,11}$'
      and original_currency <> 'BDT'
      and original_amount is not null and original_amount > 0
      and bdt_per_unit is not null and bdt_per_unit > 0
      and round(original_amount * bdt_per_unit, 2) = amount
    )
  );

create function public.spendox_normalize_expense()
returns trigger language plpgsql set search_path = '' as $$
begin
  if tg_op = 'UPDATE' and new.amount is distinct from old.amount
    and (new.original_currency, new.original_amount, new.bdt_per_unit)
      is not distinct from (old.original_currency, old.original_amount, old.bdt_per_unit) then
    new.original_currency := null;
    new.original_amount := null;
    new.bdt_per_unit := null;
  end if;
  if new.original_currency is not null then
    new.amount := round(new.original_amount * new.bdt_per_unit, 2);
  end if;
  return new;
end;
$$;

create trigger spendox_normalize_expense
before insert or update on public.spendox_expenses
for each row execute function public.spendox_normalize_expense();
