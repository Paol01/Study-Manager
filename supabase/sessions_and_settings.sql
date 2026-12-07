create table if not exists public.study_sessions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  subject_id uuid references public.subjects(id) on delete set null,
  mode text not null default 'guided'
    check (mode in ('guided', 'free')),
  status text not null default 'planned'
    check (status in ('planned', 'completed', 'cancelled')),
  planned_date date,
  planned_start time,
  planned_end time,
  started_at timestamptz,
  ended_at timestamptz,
  duration_minutes integer not null default 0 check (duration_minutes >= 0),
  activity_types text[] not null default '{}',
  comprehension_rating smallint check (comprehension_rating between 1 and 5),
  difficulties text,
  to_review text,
  notes text,
  created_at timestamptz not null default now()
);

create index if not exists study_sessions_user_status_idx
  on public.study_sessions (user_id, status, created_at desc);

alter table public.study_sessions enable row level security;

create policy "sessioni proprie" on public.study_sessions
  for all to authenticated
  using (user_id = auth.uid()) with check (user_id = auth.uid());

grant select, insert, update, delete
  on public.study_sessions to authenticated;

create table if not exists public.session_items (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  session_id uuid not null references public.study_sessions(id) on delete cascade,
  program_item_id uuid not null references public.program_items(id) on delete cascade,
  rating smallint check (rating between 1 and 5),
  created_at timestamptz not null default now(),
  unique (session_id, program_item_id)
);

create index if not exists session_items_session_idx
  on public.session_items (session_id);

alter table public.session_items enable row level security;

create policy "elementi sessione propri" on public.session_items
  for all to authenticated
  using (user_id = auth.uid()) with check (user_id = auth.uid());

grant select, insert, update, delete
  on public.session_items to authenticated;

create table if not exists public.settings (
  user_id uuid primary key default auth.uid() references auth.users(id) on delete cascade,
  review_interval_low smallint not null default 1 check (review_interval_low >= 1),
  review_interval_mid smallint not null default 3 check (review_interval_mid >= 1),
  review_interval_high smallint not null default 7 check (review_interval_high >= 1),
  daily_goal_minutes integer not null default 180 check (daily_goal_minutes >= 0),
  updated_at timestamptz not null default now()
);

alter table public.settings enable row level security;

create policy "impostazioni proprie" on public.settings
  for all to authenticated
  using (user_id = auth.uid()) with check (user_id = auth.uid());

grant select, insert, update, delete
  on public.settings to authenticated;
