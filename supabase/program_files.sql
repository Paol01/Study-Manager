-- PDF del materiale del corso: link di condivisione OneDrive oppure, con url nullo, il percorso
-- nel vault (li aggiunge il plugin Obsidian). Mai i file.
-- program_item_id valorizzato: PDF accanto all'argomento nel Programma.
-- program_item_id nullo: "Materiale d'esame" della materia, diviso per category.
create table if not exists public.program_files (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  subject_id uuid not null references public.subjects(id) on delete cascade,
  program_item_id uuid references public.program_items(id) on delete cascade,
  title text not null,
  url text check (url like 'https://%'),
  category text check (category in ('teoria', 'esercizi', 'esami', 'guide')),
  vault_path text,
  position integer not null default 0,
  created_at timestamptz not null default now()
);

create index if not exists program_files_user_idx on public.program_files (user_id);
create index if not exists program_files_subject_idx on public.program_files (subject_id);
create index if not exists program_files_item_idx on public.program_files (program_item_id);

alter table public.program_files enable row level security;

create policy "file propri" on public.program_files
  for all to authenticated
  using (user_id = auth.uid()) with check (user_id = auth.uid());

grant select, insert, update, delete on public.program_files to authenticated;

-- Tabelle create prima dei PDF automatici: url può mancare, ma allora serve il percorso nel vault
alter table public.program_files alter column url drop not null;
alter table public.program_files drop constraint if exists program_files_link_check;
alter table public.program_files add constraint program_files_link_check check (url is not null or vault_path is not null);
