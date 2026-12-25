-- Note e cheatsheet del vault Obsidian: solo il percorso nel vault, mai i file.
-- Si aprono con un link obsidian:// (funziona sul PC con Obsidian installato).
-- program_item_id valorizzato: ◆ (nota) o 🗒 (cheatsheet) accanto all'argomento nel Programma.
-- program_item_id nullo: "Note di studio" nel Materiale d'esame, divise per group_label.
create table if not exists public.program_notes (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  subject_id uuid not null references public.subjects(id) on delete cascade,
  program_item_id uuid references public.program_items(id) on delete cascade,
  kind text not null check (kind in ('nota', 'cheatsheet')),
  title text not null,
  vault_path text not null,
  group_label text,
  position integer not null default 0,
  created_at timestamptz not null default now()
);

create index if not exists program_notes_user_idx on public.program_notes (user_id);
create index if not exists program_notes_subject_idx on public.program_notes (subject_id);
create index if not exists program_notes_item_idx on public.program_notes (program_item_id);

alter table public.program_notes enable row level security;

create policy "note proprie" on public.program_notes
  for all to authenticated
  using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));

grant select, insert, update, delete on public.program_notes to authenticated;
