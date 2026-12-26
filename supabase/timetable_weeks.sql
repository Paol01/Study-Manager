-- Orario a settimane tipo: ogni settimana del calendario usa una settimana tipo (es. "Lezioni",
-- "Sessione esami") e un singolo giorno si può personalizzare senza toccare gli altri.
-- Da eseguire una volta sola nell'SQL editor, prima di pubblicare il sito che lo usa.
-- Poi rieseguire widget_payload() da widget_feed.sql.
begin;

create table if not exists public.timetable_weeks (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  name text not null,
  position integer not null default 0,
  created_at timestamptz not null default now()
);
create index if not exists timetable_weeks_user_idx on public.timetable_weeks (user_id);

-- Quale settimana tipo vale in ogni settimana (week_start è sempre un lunedì)
create table if not exists public.timetable_plan (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  week_start date not null check (extract(isodow from week_start) = 1),
  week_id uuid not null references public.timetable_weeks(id) on delete cascade,
  created_at timestamptz not null default now(),
  unique (user_id, week_start)
);
create index if not exists timetable_plan_week_idx on public.timetable_plan (week_id);

-- Giorni personalizzati: i loro blocchi sostituiscono quelli della settimana tipo.
-- Un giorno senza blocchi è un giorno libero. Eliminare la riga riporta alla settimana tipo.
create table if not exists public.timetable_days (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  day date not null,
  created_at timestamptz not null default now(),
  unique (user_id, day)
);

alter table public.timetable_blocks
  add column if not exists week_id uuid references public.timetable_weeks(id) on delete cascade,
  add column if not exists day_id uuid references public.timetable_days(id) on delete cascade,
  add column if not exists is_study boolean not null default false;
alter table public.timetable_blocks drop constraint if exists timetable_blocks_owner_check;
alter table public.timetable_blocks
  add constraint timetable_blocks_owner_check check (num_nonnulls(week_id, day_id) <= 1);
create index if not exists timetable_blocks_week_idx on public.timetable_blocks (week_id);
create index if not exists timetable_blocks_day_idx on public.timetable_blocks (day_id);

alter table public.timetable_weeks enable row level security;
alter table public.timetable_plan enable row level security;
alter table public.timetable_days enable row level security;

drop policy if exists "settimane tipo proprie" on public.timetable_weeks;
create policy "settimane tipo proprie" on public.timetable_weeks
  for all to authenticated
  using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
drop policy if exists "settimane assegnate proprie" on public.timetable_plan;
create policy "settimane assegnate proprie" on public.timetable_plan
  for all to authenticated
  using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
drop policy if exists "giorni personalizzati propri" on public.timetable_days;
create policy "giorni personalizzati propri" on public.timetable_days
  for all to authenticated
  using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));

revoke all on public.timetable_weeks, public.timetable_plan, public.timetable_days from anon, authenticated;
grant select, insert, update, delete
  on public.timetable_weeks, public.timetable_plan, public.timetable_days to authenticated;

-- I blocchi di oggi diventano la settimana tipo "Lezioni", assegnata dall'inizio del semestre
-- (o da quando sono stati creati) fino alla settimana in corso. Da lì in poi si sceglie dal sito.
do $$
declare
  s record;
  w uuid;
begin
  for s in
    select b.user_id, b.semester_id, coalesce(m.starts_on, min(b.created_at)::date) as first_day
    from public.timetable_blocks b join public.semesters m on m.id = b.semester_id
    where b.week_id is null and b.day_id is null
    group by b.user_id, b.semester_id, m.starts_on
  loop
    insert into public.timetable_weeks (user_id, name) values (s.user_id, 'Lezioni') returning id into w;
    update public.timetable_blocks
      set week_id = w, is_study = title ilike 'studio%'
      where user_id = s.user_id and semester_id = s.semester_id and week_id is null and day_id is null;
    insert into public.timetable_plan (user_id, week_start, week_id)
      select s.user_id, d::date, w
      from generate_series(date_trunc('week', s.first_day::timestamp), date_trunc('week', now() at time zone 'Europe/Rome'), interval '7 days') d
      on conflict (user_id, week_start) do nothing;
  end loop;
end $$;

commit;
