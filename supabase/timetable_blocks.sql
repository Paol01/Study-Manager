create table if not exists public.timetable_blocks (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  semester_id uuid not null references public.semesters(id) on delete cascade,
  subject_id uuid references public.subjects(id) on delete set null,
  day_of_week smallint not null check (day_of_week between 0 and 6),
  start_minutes smallint not null check (start_minutes >= 0 and start_minutes < 1440),
  end_minutes smallint not null check (end_minutes > start_minutes and end_minutes <= 1440),
  title text not null,
  color text not null default '#4a78d0',
  recurrence text not null default 'weekly'
    check (recurrence in ('weekly', 'biweekly', 'once')),
  created_at timestamptz not null default now()
);

create index if not exists timetable_blocks_semester_idx
  on public.timetable_blocks (semester_id, day_of_week, start_minutes);

alter table public.timetable_blocks enable row level security;

create policy "blocchi orario propri" on public.timetable_blocks
  for all to authenticated
  using (user_id = auth.uid()) with check (user_id = auth.uid());

grant select, insert, update, delete
  on public.timetable_blocks to authenticated;
