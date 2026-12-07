-- Cose da fare
create table if not exists public.tasks (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  subject_id uuid references public.subjects(id) on delete set null,
  program_item_id uuid references public.program_items(id) on delete set null,
  title text not null,
  priority text not null default 'medium'
    check (priority in ('high', 'medium', 'low')),
  due_date date,
  estimated_hours numeric(5,2) not null default 0 check (estimated_hours >= 0),
  is_done boolean not null default false,
  created_at timestamptz not null default now()
);

create index if not exists tasks_user_done_due_idx
  on public.tasks (user_id, is_done, due_date);

alter table public.tasks enable row level security;

create policy "attivita proprie" on public.tasks
  for all to authenticated
  using (user_id = auth.uid()) with check (user_id = auth.uid());

grant select, insert, update, delete
  on public.tasks to authenticated;

create table if not exists public.task_subitems (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  task_id uuid not null references public.tasks(id) on delete cascade,
  title text not null,
  is_done boolean not null default false,
  position integer not null default 0,
  created_at timestamptz not null default now()
);

create index if not exists task_subitems_task_idx
  on public.task_subitems (task_id, position);

alter table public.task_subitems enable row level security;

create policy "sottoattivita proprie" on public.task_subitems
  for all to authenticated
  using (user_id = auth.uid()) with check (user_id = auth.uid());

grant select, insert, update, delete
  on public.task_subitems to authenticated;

-- Ripassi adattivi
create table if not exists public.review_selections (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  program_item_id uuid not null unique references public.program_items(id) on delete cascade,
  review_type text not null default 'theory'
    check (review_type in ('theory', 'exercises')),
  first_review_generated boolean not null default false,
  created_at timestamptz not null default now()
);

alter table public.review_selections enable row level security;

create policy "selezioni ripasso proprie" on public.review_selections
  for all to authenticated
  using (user_id = auth.uid()) with check (user_id = auth.uid());

grant select, insert, update, delete
  on public.review_selections to authenticated;

create table if not exists public.reviews (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  selection_id uuid references public.review_selections(id) on delete cascade,
  program_item_id uuid not null references public.program_items(id) on delete cascade,
  review_type text not null default 'theory'
    check (review_type in ('theory', 'exercises')),
  due_date date not null,
  status text not null default 'pending'
    check (status in ('pending', 'completed')),
  rating smallint check (rating between 1 and 5),
  notes text,
  completed_at timestamptz,
  created_at timestamptz not null default now()
);

create index if not exists reviews_user_status_due_idx
  on public.reviews (user_id, status, due_date);

alter table public.reviews enable row level security;

create policy "ripassi propri" on public.reviews
  for all to authenticated
  using (user_id = auth.uid()) with check (user_id = auth.uid());

grant select, insert, update, delete
  on public.reviews to authenticated;

-- Annotazioni
create table if not exists public.annotations (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  note_date date not null default current_date,
  subject_id uuid references public.subjects(id) on delete set null,
  program_item_id uuid references public.program_items(id) on delete set null,
  kind text not null default 'lesson'
    check (kind in ('lesson', 'deepen', 'general')),
  content text not null,
  is_resolved boolean not null default false,
  created_at timestamptz not null default now()
);

create index if not exists annotations_user_date_idx
  on public.annotations (user_id, note_date desc);

alter table public.annotations enable row level security;

create policy "annotazioni proprie" on public.annotations
  for all to authenticated
  using (user_id = auth.uid()) with check (user_id = auth.uid());

grant select, insert, update, delete
  on public.annotations to authenticated;
