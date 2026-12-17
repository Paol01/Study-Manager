-- Palestra: esercizi e serie registrate (peso e ripetizioni)
create table if not exists public.gym_exercises (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  name text not null,
  muscle text not null default 'Altro',
  notes text,
  position integer not null default 0,
  created_at timestamptz not null default now()
);

create index if not exists gym_exercises_user_idx
  on public.gym_exercises (user_id, muscle, position);

alter table public.gym_exercises enable row level security;

create policy "esercizi palestra propri" on public.gym_exercises
  for all to authenticated
  using (user_id = auth.uid()) with check (user_id = auth.uid());

grant select, insert, update, delete
  on public.gym_exercises to authenticated;

-- Una riga per serie: le serie dello stesso giorno formano l'allenamento
create table if not exists public.gym_sets (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  exercise_id uuid not null references public.gym_exercises(id) on delete cascade,
  performed_on date not null default current_date,
  weight_kg numeric(6,2) not null default 0 check (weight_kg >= 0),
  reps integer not null check (reps > 0),
  position integer not null default 0,
  created_at timestamptz not null default now()
);

create index if not exists gym_sets_user_date_idx
  on public.gym_sets (user_id, performed_on desc, position);

create index if not exists gym_sets_exercise_idx
  on public.gym_sets (exercise_id);

alter table public.gym_sets enable row level security;

create policy "serie palestra proprie" on public.gym_sets
  for all to authenticated
  using (user_id = auth.uid()) with check (user_id = auth.uid());

grant select, insert, update, delete
  on public.gym_sets to authenticated;
