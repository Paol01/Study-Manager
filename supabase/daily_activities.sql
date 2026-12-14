-- Attività giornaliere (abitudini / routine)
create table if not exists public.daily_activities (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  title text not null,
  color text not null default '#7fd6a0',
  days_of_week smallint[] not null default '{0,1,2,3,4,5,6}',
  is_active boolean not null default true,
  position integer not null default 0,
  created_at timestamptz not null default now()
);

create index if not exists daily_activities_user_pos_idx
  on public.daily_activities (user_id, position, created_at);

alter table public.daily_activities enable row level security;

create policy "attivita giornaliere proprie" on public.daily_activities
  for all to authenticated
  using (user_id = auth.uid()) with check (user_id = auth.uid());

grant select, insert, update, delete
  on public.daily_activities to authenticated;

create table if not exists public.daily_activity_logs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  activity_id uuid not null references public.daily_activities(id) on delete cascade,
  log_date date not null,
  is_done boolean not null default true,
  created_at timestamptz not null default now(),
  unique (activity_id, log_date)
);

create index if not exists daily_activity_logs_user_date_idx
  on public.daily_activity_logs (user_id, log_date desc);

alter table public.daily_activity_logs enable row level security;

create policy "registri attivita giornaliere propri" on public.daily_activity_logs
  for all to authenticated
  using (user_id = auth.uid()) with check (user_id = auth.uid());

grant select, insert, update, delete
  on public.daily_activity_logs to authenticated;
