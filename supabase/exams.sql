create table if not exists public.exams (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  subject_id uuid references public.subjects(id) on delete set null,
  title text not null,
  cfu numeric(4,1),
  status text not null default 'upcoming'
    check (status in ('upcoming', 'backlog', 'passed')),
  grade text,
  passed_on date,
  notes text,
  created_at timestamptz not null default now()
);

create index if not exists exams_user_status_idx
  on public.exams (user_id, status);

alter table public.exams enable row level security;

create policy "esami propri" on public.exams
  for all to authenticated
  using (user_id = auth.uid()) with check (user_id = auth.uid());

grant select, insert, update, delete
  on public.exams to authenticated;

create table if not exists public.exam_appointments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  exam_id uuid not null references public.exams(id) on delete cascade,
  label text not null default '1° appello',
  exam_date date not null,
  exam_time time,
  location text,
  outcome text not null default 'scheduled'
    check (outcome in ('scheduled', 'passed', 'failed', 'absent', 'withdrawn')),
  notes text,
  created_at timestamptz not null default now()
);

create index if not exists exam_appointments_exam_date_idx
  on public.exam_appointments (exam_id, exam_date);

alter table public.exam_appointments enable row level security;

create policy "appelli propri" on public.exam_appointments
  for all to authenticated
  using (user_id = auth.uid()) with check (user_id = auth.uid());

grant select, insert, update, delete
  on public.exam_appointments to authenticated;
