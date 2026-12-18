---
name: nuova-sezione
description: Aggiunge a Study Manager una nuova pagina/sezione o una nuova tabella Supabase seguendo i pattern del progetto. Da usare quando si chiede una nuova sezione, rotta, voce di menu o tabella.
---

Salta i passi che non servono (es. nessuna tabella nuova). Non leggere altri moduli interi: i pattern sono qui sotto.

## 1. Tabella: `supabase/<nome>.sql`

```sql
create table if not exists public.<tabella> (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  -- colonne; per gli stati: text not null default '...' check (... in (...))
  created_at timestamptz not null default now()
);

create index if not exists <tabella>_user_idx on public.<tabella> (user_id);

alter table public.<tabella> enable row level security;

create policy "<nome> propri" on public.<tabella>
  for all to authenticated
  using (user_id = auth.uid()) with check (user_id = auth.uid());

grant select, insert, update, delete on public.<tabella> to authenticated;
```

Lo script lo esegue l'utente a mano nell'SQL Editor: non applicarlo al database reale se non lo chiede.

## 2. Query: `src/services/database.js`

```js
export async function listXxx() {
  return check(await supabase.from('<tabella>').select('id,...').order('created_at'))
}
export async function addXxx(row) {
  return check(await supabase.from('<tabella>').insert(row).select().single())
}
export async function updateXxx(id, patch) {
  return check(await supabase.from('<tabella>').update(patch).eq('id', id).select().single())
}
export async function deleteXxx(id) {
  check(await supabase.from('<tabella>').delete().eq('id', id))
}
```

- Non passare `user_id` nelle insert.
- Backup: aggiungi la tabella sia a `tables` in `exportAllData` sia a `ordered` in `importBackupData`, dopo le tabelle a cui fa riferimento.

## 3. Modulo: `src/modules/<sezione>/<sezione>.js`

```js
import { listXxx } from '../../services/database.js'
import { esc } from '../../utils/html.js'

export async function renderXxx(root) {
  root.innerHTML = `
    <main>
      <header class="topbar">
        <a href="#home" class="back">‹ Home</a>
        <strong>Titolo</strong>
      </header>
      <p id="xx-status" class="muted">Caricamento…</p>
      <div id="xx-body"></div>
    </main>
  `
  const status = root.querySelector('#xx-status')
  const body = root.querySelector('#xx-body')
  try {
    const state = { items: await listXxx() }
    status.textContent = ''
    draw(status, body, state)
  } catch (err) {
    status.textContent = 'Errore: ' + (err.message || String(err))
  }
}

function draw(status, body, state) {
  body.innerHTML = `...${esc(valore)}...`
  // ricollega qui i listener; dopo ogni modifica aggiorna state e richiama draw()
}
```

- `esc()` su ogni dato utente interpolato.
- Cerca prima gli helper esistenti in `src/utils/` (date, calcoli, attività giornaliere).

## 4. Rotta: `src/main.js`

1. Voce in `PAGES`: `'<id>': () => import('./modules/<sezione>/<sezione>.js').then((m) => m.renderXxx)` (niente import statico: ogni pagina è un file a parte).
2. Voce in `NAV_SECTIONS` (`id`, `label`, `color`), se deve stare nel menu.
3. Se `renderXxx` vuole argomenti oltre a `view`, aggiungi il caso in `route()` dove chiama `render`.

## 5. Stili: `src/styles/main.css`

Riusa `card`, `muted`, `ghost`, `topbar` e le classi `bento-*`. Se servono classi nuove, usa un prefisso di sezione e le variabili CSS dei temi. Cerca con Grep, non leggere tutto il file.

Alla fine usa la skill `verifica`.
