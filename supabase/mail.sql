-- Sezione Mail: le mail lette da Gmail dal programma server/mail/mail.py sul mini PC.
-- Nel database finiscono solo mittente, oggetto e le prime righe, mai il testo intero.
-- Il programma scrive con service_role; il sito legge, chiede le azioni e gestisce le regole.
create table if not exists public.mail_messages (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  gm_id text not null, -- numero della mail in Gmail
  sender_name text not null default '',
  sender_email text not null default '',
  subject text not null default '',
  snippet text not null default '',
  received_at timestamptz not null,
  section text not null default 'other' check (section in ('important', 'proposed', 'trashed', 'other')),
  reason text not null default '',
  due_on date,
  warn boolean not null default false, -- mittente non verificato
  handled boolean not null default false, -- importante già sistemata
  kept boolean not null default false, -- scelta dallo studente: non va più cestinata da sola
  action text check (action in ('trash', 'restore')), -- chiesta dal sito, la esegue il mini PC
  trashed_at timestamptz,
  created_at timestamptz not null default now(),
  unique (user_id, gm_id)
);
create index if not exists mail_messages_user_idx on public.mail_messages (user_id, received_at desc);
create index if not exists mail_messages_action_idx on public.mail_messages (user_id) where action is not null;

-- Regole per mittente: indirizzo intero o dominio (vale anche per i suoi sottodomini).
-- Con `subject` la regola vale solo se l'oggetto contiene quel testo.
create table if not exists public.mail_rules (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  sender text not null check (sender = lower(sender) and sender <> ''),
  subject text not null default '',
  action text not null check (action in ('trash', 'keep', 'important')),
  created_at timestamptz not null default now(),
  unique (user_id, sender, subject)
);

-- Stato del collegamento, una riga sola
create table if not exists public.mail_state (
  user_id uuid primary key default auth.uid() references auth.users(id) on delete cascade,
  connected boolean not null default false,
  checked_at timestamptz,
  error text,
  refresh boolean not null default false -- «Aggiorna ora»
);

alter table public.mail_messages enable row level security;
alter table public.mail_rules enable row level security;
alter table public.mail_state enable row level security;

drop policy if exists "mail proprie" on public.mail_messages;
create policy "mail proprie" on public.mail_messages
  for all to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());
drop policy if exists "regole mail proprie" on public.mail_rules;
create policy "regole mail proprie" on public.mail_rules
  for all to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());
drop policy if exists "stato mail proprio" on public.mail_state;
create policy "stato mail proprio" on public.mail_state
  for all to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());

-- Il sito non crea né cancella mail: cambia solo queste colonne
revoke all on public.mail_messages, public.mail_rules, public.mail_state from anon, authenticated;
grant select on public.mail_messages, public.mail_state to authenticated;
grant update (section, handled, kept, action) on public.mail_messages to authenticated;
grant update (refresh) on public.mail_state to authenticated;
grant select, insert, update, delete on public.mail_rules to authenticated;
grant select, insert, update, delete on public.mail_messages, public.mail_rules, public.mail_state to service_role;

notify pgrst, 'reload schema';
