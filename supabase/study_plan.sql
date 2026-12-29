-- Piano di studio (#piano): note da studiare, piano del giorno e appello scelto per ogni esame.
-- Eseguire una volta nell'SQL Editor di Supabase; si può rieseguire senza perdere dati.

-- Una riga per ogni nota del vault che entra nel piano. words è la lunghezza della nota.
-- level: 0 Da iniziare, 1 Visto, 2 Quasi pronto, 3 Pronto. difficulty: 1 facile, 2 normale, 3 difficile.
-- chapter lega gli esercizi alla teoria del loro capitolo (stesso testo), che va studiata prima.
create table if not exists public.plan_notes (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  subject_id uuid not null references public.subjects(id) on delete cascade,
  kind text not null check (kind in ('teoria', 'esercizi', 'codice', 'quesiti', 'domande', 'simulazione')),
  title text not null,
  chapter text,
  vault_path text not null,
  words integer not null default 0 check (words >= 0),
  level smallint not null default 0 check (level between 0 and 3),
  difficulty smallint not null default 2 check (difficulty between 1 and 3),
  minutes_done integer not null default 0 check (minutes_done >= 0),
  finished_on date,
  reviews_done smallint not null default 0,
  position integer not null default 0,
  created_at timestamptz not null default now(),
  unique (user_id, vault_path)
);

create index if not exists plan_notes_subject_idx on public.plan_notes (subject_id);

-- Sotto-argomenti della nota, nell'ordine in cui compaiono: [{ title, words, known, anchor }].
-- known: si sa già, non entra nel piano (part: quanto era già studiato, 0-1). anchor: titolo del paragrafo nel vault, se diverso da title.
alter table public.plan_notes add column if not exists sections jsonb not null default '[]'::jsonb;

-- Piano di un giorno, fissato la prima volta che si apre la pagina: durante la giornata non cambia.
-- items: [{ id, type, subject_id, note_ids, start, end, done, topics: [{ title, again }], real, base }]
-- ratings e before: com'è andato un ripasso, nota per nota, e com'erano le note prima (modules/plan/state.js).
-- real e base: minuti veri delle sessioni che l'hanno seguita e minuti della stima (utils/pace.js).
create table if not exists public.plan_days (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  day date not null,
  items jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now(),
  unique (user_id, day)
);

alter table public.plan_notes enable row level security;
alter table public.plan_days enable row level security;

drop policy if exists "note del piano proprie" on public.plan_notes;
create policy "note del piano proprie" on public.plan_notes
  for all to authenticated
  using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));

drop policy if exists "giorni del piano propri" on public.plan_days;
create policy "giorni del piano propri" on public.plan_days
  for all to authenticated
  using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));

grant select, insert, update, delete on public.plan_notes, public.plan_days to authenticated;

-- Appello su cui si basa il piano: vuoto = il prossimo. Niente chiave esterna, perché il
-- ripristino di un backup inserisce gli esami prima degli appelli.
alter table public.exams add column if not exists plan_excluded boolean not null default false;
alter table public.exams add column if not exists plan_appointment_id uuid;

-- Livello letto dal Programma l'ultima volta (solo teoria): il piano cambia livello quando cambia.
alter table public.plan_notes add column if not exists program_level smallint;
-- Voto di una simulazione: { score, max, weak: [id delle note di teoria andate male], day }.
alter table public.plan_notes add column if not exists result jsonb;
-- Bozza dei giorni successivi, riscritta a ogni calcolo: la leggono i widget. Quando si apre il
-- sito il piano del giorno si fissa e draft diventa false.
alter table public.plan_days add column if not exists draft boolean not null default false;
-- Extra di oggi per arrivare al 100%: voci come items, con start = 0 e end = durata, perché non
-- hanno un orario. null = non ancora calcolati. I widget non li leggono.
alter table public.plan_days add column if not exists extras jsonb;
-- Argomenti del Programma di una nota com'erano all'ultimo studio o spunta:
-- [{ id, title, status, words, missing, known, part }]. null = nota mai toccata, si ricavano ogni volta.
alter table public.plan_notes add column if not exists topics jsonb;
-- Flashcard della nota, contate dal plugin Obsidian, e giorno del prossimo ripasso quando non è
-- quello normale (subito, poi 2, 7 e 18 giorni dopo la fine), perché dipende da com'è andato l'ultimo.
alter table public.plan_notes add column if not exists cards smallint not null default 0;
alter table public.plan_notes add column if not exists review_on date;

-- Qualche giorno dopo si rifanno due esercizi di ogni capitolo già fatto: si sceglie materia per materia.
-- Per gli esercizi review_on è il giorno in cui rifarli e reviews_done = 1 vuol dire già rifatti.
alter table public.exams add column if not exists plan_redo boolean not null default true;

-- Quanto pesa il capitolo nei temi d'esame, in % dei punti (null = non si sa), e i capitoli da studiare
-- prima (needs). Li calcola il plugin Obsidian dai PDF dei temi e dai «Prerequisiti» delle note.
alter table public.plan_notes add column if not exists exam_weight smallint;
alter table public.plan_notes add column if not exists needs text[] not null default '{}';
-- Voce spostata a mano: la nota non torna nel piano prima di plan_from; con plan_pin quel giorno viene
-- per prima. Quando si segna fatta tornano vuoti.
alter table public.plan_notes add column if not exists plan_from date;
alter table public.plan_notes add column if not exists plan_pin boolean not null default false;

-- Flashcard di ogni argomento del Programma di una nota di teoria, scritte dal plugin Obsidian:
-- { id dell'argomento: [codici delle carte] }. null = nessuna.
alter table public.plan_notes add column if not exists topic_cards jsonb;

-- Quanto si vuole preparare per ogni esame, dalle barre in cima al Piano:
-- { teoria, esercizi, ripassi }, da 0 a 100. null = tutto al 100%.
alter table public.exams add column if not exists plan_goals jsonb;
