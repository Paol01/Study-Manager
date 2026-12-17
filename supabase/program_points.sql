-- Voci degli elenchi del programma (definizioni, proprietà, funzioni… di un argomento).
-- Prima stavano in "annotations" con kind = 'general' e il prefisso '• ' nel testo.
-- Da eseguire una volta nell'SQL editor di Supabase: crea la tabella e ci sposta le righe esistenti.

begin;

create table if not exists public.program_points (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  program_item_id uuid not null references public.program_items(id) on delete cascade,
  content text not null,
  is_known boolean not null default false,
  position integer not null default 0,
  created_at timestamptz not null default now()
);

create index if not exists program_points_item_idx
  on public.program_points (program_item_id, position);

alter table public.program_points enable row level security;

drop policy if exists "voci del programma proprie" on public.program_points;
create policy "voci del programma proprie" on public.program_points
  for all to authenticated
  using (user_id = auth.uid()) with check (user_id = auth.uid());

grant select, insert, update, delete
  on public.program_points to authenticated;

-- Migrazione: stesso id, prefisso tolto, ordine ricavato da created_at.
insert into public.program_points (id, user_id, program_item_id, content, is_known, position, created_at)
select
  a.id,
  a.user_id,
  a.program_item_id,
  substr(a.content, 3),
  a.is_resolved,
  (row_number() over (partition by a.program_item_id order by a.created_at, a.id))::int - 1,
  a.created_at
from public.annotations a
where a.kind = 'general'
  and a.program_item_id is not null
  and a.content like '• %'
on conflict (id) do nothing;

-- Copia di sicurezza delle vecchie righe, prima di toglierle da annotations (che altrimenti
-- le mostrerebbe come annotazioni). Quando tutto funziona si può eliminare con:
--   drop table public.annotations_voci_backup;
create table if not exists public.annotations_voci_backup as
select * from public.annotations
where kind = 'general'
  and program_item_id is not null
  and content like '• %';

alter table public.annotations_voci_backup enable row level security;

delete from public.annotations
where kind = 'general'
  and program_item_id is not null
  and content like '• %';

commit;
