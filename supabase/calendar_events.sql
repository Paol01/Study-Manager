create table if not exists public.calendar_events (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  title text not null,
  kind text not null default 'event'
    check (kind in ('holiday', 'event')),
  start_date date not null,
  end_date date not null,
  subject_id uuid references public.subjects(id) on delete set null,
  notes text,
  created_at timestamptz not null default now(),
  check (end_date >= start_date)
);

create index if not exists calendar_events_user_dates_idx
  on public.calendar_events (user_id, start_date, end_date);

alter table public.calendar_events enable row level security;

create policy "eventi calendario propri" on public.calendar_events
  for all to authenticated
  using (user_id = auth.uid()) with check (user_id = auth.uid());

grant select, insert, update, delete
  on public.calendar_events to authenticated;
