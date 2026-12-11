create table public.assistant_teams (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 1 and 100),
  owner_id uuid not null unique references auth.users(id) on delete cascade
);

create table public.assistant_seats (
  team_id uuid not null references public.assistant_teams(id) on delete cascade,
  user_id uuid primary key references auth.users(id) on delete cascade,
  joined_at timestamptz not null default now()
);

create table public.assistant_invites (
  code uuid primary key default gen_random_uuid(),
  team_id uuid not null references public.assistant_teams(id) on delete cascade,
  email text not null,
  expires_at timestamptz not null default (now() + interval '7 days'),
  unique(team_id, email)
);

alter table public.assistant_teams enable row level security;
alter table public.assistant_seats enable row level security;
alter table public.assistant_invites enable row level security;
revoke all on public.assistant_teams, public.assistant_seats, public.assistant_invites from anon, authenticated;
grant select on public.assistant_teams, public.assistant_seats, public.assistant_invites to authenticated;
grant delete on public.assistant_invites to authenticated;

create policy read_own_seat on public.assistant_seats for select to authenticated using (user_id = (select auth.uid()));
create policy read_joined_team on public.assistant_teams for select to authenticated using (
  exists(select 1 from public.assistant_seats where team_id = assistant_teams.id and user_id = (select auth.uid()))
);
create policy read_owned_invites on public.assistant_invites for select to authenticated using (
  exists(select 1 from public.assistant_teams where id = team_id and owner_id = (select auth.uid()))
);
create policy revoke_owned_invites on public.assistant_invites for delete to authenticated using (
  exists(select 1 from public.assistant_teams where id = team_id and owner_id = (select auth.uid()))
);

create function public.create_assistant_team(team_name text) returns uuid
language plpgsql security definer set search_path = '' as $$
declare actor uuid := auth.uid(); new_team uuid;
begin
  if actor is null or not exists(select 1 from auth.users where id = actor and email_confirmed_at is not null) then
    raise exception 'Confirm your email first.';
  end if;
  insert into public.assistant_teams(name, owner_id) values (trim(team_name), actor) returning id into new_team;
  insert into public.assistant_seats(team_id,user_id) values (new_team,actor);
  return new_team;
end;
$$;

create function public.invite_assistant_seat(invitee_email text) returns uuid
language plpgsql security definer set search_path = '' as $$
declare actor uuid := auth.uid(); owned_team uuid; invite_code uuid; normalized text := lower(trim(invitee_email));
begin
  select id into owned_team from public.assistant_teams where owner_id = actor for update;
  if owned_team is null then raise exception 'Only the workspace owner can invite users.'; end if;
  if normalized is null or normalized !~ '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$' or char_length(normalized) > 254 then
    raise exception 'Enter a valid email address.';
  end if;
  delete from public.assistant_invites where team_id = owned_team and expires_at <= now();
  if exists(select 1 from public.assistant_seats s join auth.users u on u.id = s.user_id where s.team_id = owned_team and lower(u.email) = normalized) then
    raise exception 'That user already occupies a seat.';
  end if;
  select code into invite_code from public.assistant_invites where team_id = owned_team and email = normalized;
  if invite_code is not null then return invite_code; end if;
  if (select count(*) from public.assistant_seats where team_id = owned_team) +
     (select count(*) from public.assistant_invites where team_id = owned_team) >= 5 then
    raise exception 'All five seats are assigned or reserved.';
  end if;
  insert into public.assistant_invites(team_id,email) values(owned_team,normalized) returning code into invite_code;
  return invite_code;
end;
$$;

create function public.accept_assistant_seat(invite_code uuid) returns uuid
language plpgsql security definer set search_path = '' as $$
declare actor uuid := auth.uid(); joined_team uuid; verified_email text;
begin
  select lower(email) into verified_email from auth.users where id = actor and email_confirmed_at is not null;
  if verified_email is null then raise exception 'Confirm your email first.'; end if;
  select team_id into joined_team from public.assistant_invites where code = invite_code;
  perform 1 from public.assistant_teams where id = joined_team for update;
  delete from public.assistant_invites where code = invite_code and email = verified_email and expires_at > now() returning team_id into joined_team;
  if joined_team is null then raise exception 'Invitation is invalid or expired for this email.'; end if;
  insert into public.assistant_seats(team_id,user_id) values(joined_team,actor);
  return joined_team;
end;
$$;

revoke all on function public.create_assistant_team(text), public.invite_assistant_seat(text), public.accept_assistant_seat(uuid) from public, anon, authenticated;
grant execute on function public.create_assistant_team(text), public.invite_assistant_seat(text), public.accept_assistant_seat(uuid) to authenticated;
