import { nodeProgress, leafPct, pctColor, STATUSES, KINDS } from '../../utils/calculations.js'
import { todayISO } from '../../utils/daily.js'
import { esc } from '../../utils/html.js'
import { obsidianUrl } from '../../utils/obsidian.js'
import { recallHTML } from '../../utils/points.js'
import { RATINGS, daysBetween } from '../../utils/reviews.js'

export function kindOptions(selected) {
  return KINDS.map(
    (k) => `<option value="${k.id}" ${k.id === selected ? 'selected' : ''}>${k.label}</option>`
  ).join('')
}

function kindLabel(id) {
  return KINDS.find((k) => k.id === id)?.label || ''
}

function statusOptions(selected) {
  return STATUSES.map(
    (s) => `<option value="${s.id}" ${s.id === selected ? 'selected' : ''}>${s.label}</option>`
  ).join('')
}

export function collectLeafDescendants(node) {
  if (!node.children?.length) return [node]
  return node.children.flatMap(collectLeafDescendants)
}

function ciambellinaSVG(pct) {
  const val = Math.max(0, Math.min(100, pct ?? 0))
  const color = pctColor(val)
  return `
    <svg class="sub-donut" viewBox="0 0 36 36" role="img" aria-label="${val}%">
      <circle cx="18" cy="18" r="14" fill="none" stroke="${color}" stroke-opacity="0.24" stroke-width="5" />
      ${
        val > 0
          ? `<circle
              cx="18" cy="18" r="14" fill="none"
              stroke="${color}" stroke-width="5"
              stroke-dasharray="${val} 100"
              pathLength="100"
              stroke-linecap="round"
              transform="rotate(-90 18 18)"
            />`
          : ''
      }
      <text x="18" y="20.8" text-anchor="middle" font-size="9" font-weight="800" fill="var(--text)">
        ${val}%
      </text>
    </svg>
  `
}

// Nodi aperti di una materia. Di base lezioni ed elenchi sono chiusi: la pagina resta corta.
const storeKey = (id) => `sm-open-${id}`

export function loadOpenNodes(subjectId) {
  try {
    return new Set(JSON.parse(localStorage.getItem(storeKey(subjectId)) || '[]'))
  } catch {
    return new Set()
  }
}

export function saveOpenNodes(subjectId, set) {
  try {
    localStorage.setItem(storeKey(subjectId), JSON.stringify([...set]))
  } catch {}
}

// La prima annotazione generica di un argomento è la sua nota personale
function splitNotes(anns) {
  const personalNote = anns.find((a) => a.kind === 'general') || null
  return { personalNote, extraNotes: anns.filter((a) => a !== personalNote) }
}

const ANN_LABELS = { deepen: 'Da approfondire', lesson: 'Lezione', general: 'Nota' }

function dueText(days) {
  if (days < 0) return `in ritardo di ${-days} g`
  if (days === 0) return 'oggi'
  if (days === 1) return 'domani'
  return `tra ${days} g`
}

// Situazione di un argomento nei ripassi, in un solo pulsante
function reviewChipHTML(node, ctx) {
  const pending = ctx.index.pendingOf(node.id)
  if (pending) {
    const days = daysBetween(todayISO(), pending.due_date)
    const tone = days < 0 ? ' is-late' : days === 0 ? ' is-today' : ''
    return `<button type="button" class="sub-rev${tone}" data-open-review="${node.id}" title="Ripasso ${dueText(days)}: apri">↻ ${days < 0 ? `${-days} g fa` : dueText(days)}</button>`
  }
  const selection = ctx.selectionByItem.get(node.id)
  if (selection) {
    return `<button type="button" class="sub-rev" data-open-review="${node.id}" title="${
      selection.first_review_generated ? 'Nessun ripasso in programma' : 'Il primo ripasso parte quando lo segni come «Studiato»'
    }">↻ ${selection.first_review_generated ? 'fermo' : 'in attesa'}</button>`
  }
  const suggestion = ctx.suggestionByItem.get(node.id)
  if (suggestion) {
    return `<button type="button" class="sub-rev is-new" data-start-review="${node.id}" title="${esc(`${suggestion.reasons.join(', ')}. Primo ripasso ${dueText(daysBetween(todayISO(), suggestion.due_date))}`)}">+ Ripasso</button>`
  }
  return ''
}

function pointsHTML(node, points, ctx) {
  const isAdding = ctx.addingPointTo === node.id
  if (!points.length && !isAdding) return ''
  return `
    <ul class="sub-points">
      ${points
        .map(
          (p) => `
        <li class="${p.is_known ? 'known' : ''}">
          <label title="Spunta quando la sai">
            <input type="checkbox" data-point-known="${p.id}" ${p.is_known ? 'checked' : ''} />
            <span>${esc(p.text)}</span>
          </label>
        </li>`
        )
        .join('')}
      ${
        isAdding
          ? `<li>
              <form class="sub-point-add" data-add-point-form="${node.id}">
                <input type="text" name="text" placeholder="Es. Definizione di massimo" aria-label="Nuova voce dell’elenco" required />
                <button type="submit" class="ghost">Aggiungi</button>
                <button type="button" class="ghost" data-add-point-close>Fine</button>
              </form>
            </li>`
          : ''
      }
    </ul>
  `
}

const isSafeUrl = (url) => /^https:\/\//i.test(String(url))

// Link dei PDF: OneDrive se c'è, altrimenti il file nel vault (si apre in Obsidian, solo sul PC)
const pdfLinks = (files) =>
  (files || [])
    .filter((f) => isSafeUrl(f.url) || (!f.url && f.vault_path))
    .map((f) => ({ ...f, href: f.url || obsidianUrl(f.vault_path), external: !!f.url }))

const linkTarget = (l) => (l.external ? ' target="_blank" rel="noopener noreferrer"' : '')

function pdfLinksHTML(files) {
  return files.map((f) => `<li><a href="${esc(f.href)}"${linkTarget(f)}>${esc(f.title)}</a></li>`).join('')
}

// Menu di link della riga: con un solo link l'icona lo apre subito, con più link apre l'elenco.
// links: [{ title, href, external }]; external = si apre in una nuova scheda (OneDrive).
function linkMenuHTML({ icon, cls, what, n, links }) {
  if (!links.length) return ''
  if (links.length === 1) {
    const l = links[0]
    return `<a class="sub-pdf-direct ${cls}" href="${esc(l.href)}"${linkTarget(l)} title="Apri ${what}: ${esc(l.title)}" aria-label="Apri ${what} ${esc(l.title)}">${icon}</a>`
  }
  return `
    <details class="sub-pdf ${cls}">
      <summary title="${links.length} link: ${what}" aria-label="${what} di ${esc(n.title)} (${links.length})">${icon}<small>${links.length}</small></summary>
      <ul class="sub-pdf-list">${links
        .map((l) => `<li><a href="${esc(l.href)}"${linkTarget(l)}>${esc(l.title)}</a></li>`)
        .join('')}</ul>
    </details>`
}

// PDF dell'argomento
function pdfMenuHTML(n, files) {
  const links = pdfLinks(files)
  const what = links.some((l) => l.external) ? 'il PDF' : 'il PDF in Obsidian'
  return linkMenuHTML({ icon: '📄', cls: 'is-pdf', what, n, links })
}

// Note Obsidian dell'argomento: la nota del campo obsidian_path più quelle della tabella
// program_notes, senza doppioni. Si aprono nell'app Obsidian del PC.
function notesMenuHTML(n, notes) {
  const paths = new Set()
  const links = []
  const add = (title, path) => {
    if (!path || paths.has(path)) return
    paths.add(path)
    links.push({ title, href: obsidianUrl(path) })
  }
  add(noteTitle(n.obsidian_path), n.obsidian_path)
  for (const x of notes || []) if (x.kind === 'nota') add(x.title, x.vault_path)
  return linkMenuHTML({ icon: '◆', cls: 'is-obsidian', what: 'la nota in Obsidian', n, links })
}

function cheatsheetMenuHTML(n, notes) {
  const links = (notes || [])
    .filter((x) => x.kind === 'cheatsheet')
    .map((x) => ({ title: x.title, href: obsidianUrl(x.vault_path) }))
  return linkMenuHTML({ icon: '🗒', cls: 'is-cheatsheet', what: 'il cheatsheet in Obsidian', n, links })
}

// Nome del file senza cartelle né estensione, es. "1.8 Puntatori"
const noteTitle = (path) =>
  String(path || '')
    .split('/')
    .pop()
    .replace(/\.(md|pdf)$/i, '')

const MATERIAL_GROUPS = [
  { id: 'teoria', label: 'Domande di teoria e quesiti' },
  { id: 'esercizi', label: 'Esercizi' },
  { id: 'esami', label: 'Esami' },
  { id: 'guide', label: 'Formulari e guide' },
  { id: null, label: 'Lezioni e altro' },
]

// Note di studio della materia (esercizi, quesiti, ripasso…), divise per cartella del vault
function studyNotesHTML(notes) {
  if (!notes.length) return ''
  const byGroup = new Map()
  for (const x of notes) {
    const g = x.group_label || 'Note'
    if (!byGroup.has(g)) byGroup.set(g, [])
    byGroup.get(g).push(x)
  }
  return `
    <section class="prog-study-notes">
      <h4>◆ Note di studio <span class="muted">(si aprono in Obsidian)</span></h4>
      ${[...byGroup]
        .map(
          ([g, list]) => `
        <h5>${esc(g)}</h5>
        <ul class="sub-pdf-list">${list
          .map((x) => `<li><a href="${esc(obsidianUrl(x.vault_path))}">${esc(x.title)}</a></li>`)
          .join('')}</ul>`
        )
        .join('')}
    </section>`
}

// Materiale d'esame della materia: PDF non legati a un argomento, divisi per tipo,
// e le note di studio del vault
function materialHTML(files, notes) {
  files = pdfLinks(files)
  notes = notes || []
  if (!files.length && !notes.length) return ''
  const known = new Set(MATERIAL_GROUPS.map((g) => g.id).filter(Boolean))
  const groups = MATERIAL_GROUPS.map((g) => ({
    ...g,
    files: files.filter((f) => (g.id ? f.category === g.id : !known.has(f.category))),
  })).filter((g) => g.files.length)
  return `
    <details class="prog-material">
      <summary>📄 Materiale d'esame <span class="muted">${files.length + notes.length}</span></summary>
      <div class="prog-material-groups">
        ${groups
          .map(
            (g) => `
          <section>
            <h4>${esc(g.label)}</h4>
            <ul class="sub-pdf-list">${pdfLinksHTML(g.files)}</ul>
          </section>`
          )
          .join('')}
      </div>
      ${studyNotesHTML(notes)}
    </details>`
}

function rowHTML(n, ctx, depth = 0) {
  if (ctx.visible && !ctx.visible.has(n.id)) return ''
  const isGroup = n.children.length > 0
  const pct = isGroup ? nodeProgress(n) : leafPct(n)
  const points = ctx.pointsByItem.get(n.id) || []
  const { personalNote, extraNotes } = splitNotes(ctx.annotationsByItem.get(n.id) || [])
  const hasDetails = points.length > 0 || !!personalNote || extraNotes.length > 0
  const isCollapsed = !ctx.visible && ctx.addingPointTo !== n.id && !ctx.open.has(n.id)
  const known = points.filter((p) => p.is_known).length
  const countText = points.length ? (known ? `${known}/${points.length}` : points.length) : '+'

  return `
    <li class="${isCollapsed ? 'collapsed' : ''}">
      <div class="node-row${depth ? ' is-sub' : ''}" ${ctx.isEditing ? 'draggable="true"' : ''} data-id="${n.id}">
        ${ctx.isEditing ? '<span class="grip" title="Trascina per spostare">⠿</span>' : ''}
        ${
          isGroup || hasDetails
            ? `<button type="button" class="ghost toggle" data-toggle="${n.id}" aria-expanded="${!isCollapsed}" aria-label="${isCollapsed ? 'Apri' : 'Chiudi'} ${esc(n.title)}">▾</button>`
            : '<span class="toggle-spacer"></span>'
        }
        <button type="button" class="node-title" data-open-item="${n.id}">
          ${esc(n.title)}${n.kind !== 'topic' ? ` <small>${esc(kindLabel(n.kind))}</small>` : ''}
          ${isGroup ? `<span class="node-summary">${esc(n.children.map((c) => c.title).join(' · '))}</span>` : ''}
        </button>
        <div class="sub-row-right">
          ${reviewChipHTML(n, ctx)}
          ${notesMenuHTML(n, ctx.notesByItem?.get(n.id))}
          ${pdfMenuHTML(n, ctx.filesByItem?.get(n.id))}
          ${cheatsheetMenuHTML(n, ctx.notesByItem?.get(n.id))}
          ${
            ctx.isEditing
              ? `<button type="button" class="sub-count${points.length ? ' has-points' : ''}" data-add-point="${n.id}" title="${points.length ? `${points.length} voci nell’elenco, ${known} già sapute. Aggiungine un’altra` : 'Crea un elenco (es. le definizioni)'}" aria-label="Aggiungi voce all’elenco di ${esc(n.title)}">☰ ${countText}</button>`
              : points.length
                ? `<span class="sub-count has-points" title="${points.length} voci nell’elenco, ${known} già sapute. Per aggiungerne usa Modifica">☰ ${countText}</span>`
                : ''
          }
          ${
            isGroup
              ? ciambellinaSVG(pct)
              : `${n.completion_pct != null ? `<span class="sub-pct" title="Percentuale impostata a mano o dal voto di una sessione">${pct}%</span>` : ''}
                <select class="sub-status-select" data-status="${n.id}" style="--sc:${pctColor(pct)}" aria-label="Stato di ${esc(n.title)}">${statusOptions(n.status)}</select>`
          }
          ${
            ctx.isEditing
              ? `<button type="button" class="ghost sub-row-btn" data-add="${n.id}" title="Aggiungi sotto-argomento">+</button>
                 <button type="button" class="ghost sub-row-btn" data-del="${n.id}" title="Elimina">✕</button>`
              : ''
          }
        </div>
      </div>
      <div class="sub-details">
        ${personalNote ? `<button type="button" class="sub-note" data-open-item="${n.id}" title="Modifica la nota">${esc(personalNote.content.trim())}</button>` : ''}
        ${pointsHTML(n, points, ctx)}
        ${extraNotes
          .map(
            (a) =>
              `<a class="sub-note${a.is_resolved ? ' done' : ''}" href="#annotazioni" title="Apri le annotazioni"><span class="badge">${ANN_LABELS[a.kind]}</span> ${esc(a.content)}</a>`
          )
          .join('')}
      </div>
      ${isGroup ? `<ul class="tree">${n.children.map((c) => rowHTML(c, ctx, depth + 1)).join('')}</ul>` : ''}
    </li>`
}

/**
 * Renderizza il form di aggiunta argomento e l'albero gerarchico di una materia.
 * ctx.visible è l'insieme degli argomenti da mostrare con un filtro attivo, altrimenti null.
 */
export function subjectTreeHTML({ subject, roots, showAddRoot, ctx }) {
  const tree = roots.map((n) => rowHTML(n, ctx)).join('')
  return `
    ${materialHTML(ctx.materialBySubject?.get(subject.id), ctx.studyNotesBySubject?.get(subject.id))}
    ${
      showAddRoot || ctx.isEditing
        ? `<form class="prog-inline-add-box prog-add-root" data-parent="" data-subject-id="${subject.id}">
            <input name="title" placeholder="Nuovo argomento (es. Limiti)" aria-label="Nuovo argomento" required />
            <select name="kind" aria-label="Tipo">${kindOptions('topic')}</select>
            <button type="submit">Aggiungi</button>
          </form>`
        : ''
    }
    ${
      tree.trim()
        ? `<ul class="tree root">${tree}</ul>`
        : `<p class="muted prog-empty">${roots.length ? 'Nessun argomento con questo filtro.' : 'Nessun argomento. Premi <strong>+ Argomento</strong> per aggiungere il primo.'}</p>`
    }
  `
}

function modalPointsHTML(node, points, editingId) {
  return `
    <div class="sub-list-box">
      <span class="sub-field-lbl">Elenco (definizioni, proprietà, funzioni…)</span>
      ${
        points.length
          ? `<ul class="sub-checklist">
              ${points
                .map((p) =>
                  editingId === p.id
                    ? `<li class="sub-check-item">
                        <form class="row sub-inline-edit-form" data-edit-point-form="${p.id}">
                          <input type="text" name="text" value="${esc(p.text)}" required aria-label="Modifica voce" />
                          <button type="submit" class="day-mini-btn">Salva</button>
                          <button type="button" class="ghost day-mini-btn" data-cancel-edit>Annulla</button>
                        </form>
                      </li>`
                    : `<li class="sub-check-item${p.is_known ? ' known' : ''}">
                        <label title="Spunta quando la sai">
                          <input type="checkbox" data-point-known="${p.id}" ${p.is_known ? 'checked' : ''} />
                          <span>${esc(p.text)}</span>
                        </label>
                        <button type="button" class="ghost day-mini-btn" data-edit="${p.id}" aria-label="Modifica voce">✎</button>
                        <button type="button" class="ghost day-mini-btn" data-del-point="${p.id}" aria-label="Elimina voce">✕</button>
                      </li>`
                )
                .join('')}
            </ul>`
          : '<p class="muted sub-empty-note">Nessuna voce. Resta solo nel Programma e ti viene riproposta durante i ripassi.</p>'
      }
      <form id="sub-points-form" class="sub-points-form" data-item="${node.id}">
        <textarea name="text" rows="2" placeholder="Una voce per riga: puoi incollare un elenco intero" aria-label="Nuove voci" required></textarea>
        <button type="submit" class="ghost">+ Aggiungi</button>
      </form>
    </div>
  `
}

function modalNotesHTML(node, personalNote, extraNotes) {
  return `
    <form id="sub-personal-note-form" class="stack" data-note-item="${node.id}" data-note-id="${personalNote?.id || ''}">
      <label class="sub-field-lbl" for="sub-personal-note-input">Nota personale</label>
      <textarea id="sub-personal-note-input" name="content" rows="3" placeholder="Scrivi qui le tue note per questo argomento…">${esc(personalNote?.content || '')}</textarea>
      <div class="row"><button type="submit">Salva nota</button></div>
    </form>
    ${
      extraNotes.length
        ? `<div class="sub-list-box">
            <span class="sub-field-lbl">Annotazioni collegate</span>
            <ul class="sub-checklist">
              ${extraNotes
                .map(
                  (a) => `
                <li class="sub-check-item${a.is_resolved ? ' known' : ''}">
                  <span class="sub-extra-text"><span class="badge">${ANN_LABELS[a.kind]}</span> ${esc(a.content)}</span>
                  ${a.kind === 'deepen' ? `<button type="button" class="ghost day-mini-btn" data-resolve="${a.id}" data-resolved="${a.is_resolved ? '1' : ''}">${a.is_resolved ? 'Risolto ✓' : 'Risolvi'}</button>` : ''}
                </li>`
                )
                .join('')}
            </ul>
            <a href="#annotazioni" class="home-ov-link">Modificale nelle Annotazioni ›</a>
          </div>`
        : ''
    }
  `
}

function modalReviewHTML(node, ctx) {
  const pending = ctx.index.pendingOf(node.id)
  const selection = ctx.selectionByItem.get(node.id)
  const { memory, recall, startDate, canStart } = ctx.reviewOf(node)
  const ratings = ctx.index
    .reviewsOf(node.id)
    .map((r) => r.rating)
    .filter((r) => r != null)
  const days = pending ? daysBetween(todayISO(), pending.due_date) : null
  const facts = [
    pending && `Prossimo ripasso ${dueText(days)}`,
    memory && `memoria stimata ${memory.pct}%`,
    ratings.length ? `voti: ${ratings.slice(-5).join(', ')}` : 'mai ripassato',
  ].filter(Boolean)

  return `
    <p class="muted sub-rev-facts">${esc(facts.join(' · '))}</p>
    ${recallHTML(recall, node.id)}
    ${
      pending
        ? `<form class="rev-complete-form" data-rev-complete="${pending.id}">
            <fieldset class="rev-rate">
              <legend class="muted">Com’è andata?</legend>
              ${RATINGS.map(
                (x) => `
                <label>
                  <input type="radio" name="rating" value="${x.value}" required />
                  <span><b>${x.value}</b> ${x.label}</span>
                </label>`
              ).join('')}
            </fieldset>
            <div class="rev-finish">
              <input type="text" name="notes" placeholder="Note (facoltative)" aria-label="Note" />
              <button type="submit">Completa</button>
            </div>
            <small class="muted" data-rev-next aria-live="polite">Il voto decide la data del prossimo ripasso.</small>
          </form>`
        : canStart || selection?.first_review_generated
          ? `<form class="row sub-rev-start" data-rev-start="${node.id}">
              <label class="sub-field-col"><span class="sub-field-lbl">Primo ripasso</span>
                <input type="date" name="due_date" value="${startDate}" min="${todayISO()}" required />
              </label>
              <button type="submit">Metti nei ripassi</button>
            </form>`
          : selection
            ? '<p class="muted">È tra gli argomenti seguiti: il primo ripasso parte da solo quando lo segni come «Studiato».</p>'
            : `<p class="muted">Non risulta ancora studiato. Puoi seguirlo da ora: il primo ripasso parte da solo quando lo segni come «Studiato».</p>
               <button type="button" data-follow="${node.id}">Segui nei ripassi</button>`
    }
    <div class="row sub-rev-end">
      <a href="#ripassi" class="home-ov-link">Tutti i ripassi ›</a>
      ${selection ? `<button type="button" class="ghost sub-danger-btn" data-unfollow="${node.id}">Togli dai ripassi</button>` : ''}
    </div>
  `
}

function modalSettingsHTML(node, subject, pct) {
  const isGroup = node.children.length > 0
  const autoPct = STATUSES.find((s) => s.id === node.status)?.pct ?? 0
  return `
    <form id="sub-rename-form" class="row" data-rename="${node.id}">
      <input type="text" name="title" value="${esc(node.title)}" placeholder="Titolo argomento" aria-label="Titolo" required />
      <select name="kind" aria-label="Tipo">${kindOptions(node.kind)}</select>
      <button type="submit">Salva</button>
    </form>

    ${
      isGroup
        ? `<div class="sub-list-box">
            <span class="sub-field-lbl">Segna tutti i sotto-argomenti come (ora ${pct}%)</span>
            <div class="sub-quick-pills">
              ${STATUSES.map(
                (s) =>
                  `<button type="button" class="ghost sub-qpill" data-bulk-status="${node.id}" data-val="${s.id}" style="--qc:${pctColor(s.pct)}">${esc(s.label)}</button>`
              ).join('')}
            </div>
          </div>`
        : `<div class="sub-status-grid">
            <label class="sub-field-col">
              <span class="sub-field-lbl">Stato</span>
              <select data-status="${node.id}" aria-label="Stato">${statusOptions(node.status)}</select>
            </label>
            <label class="sub-field-col">
              <span class="sub-field-lbl">Percentuale manuale (%)</span>
              <input class="pct-input" type="number" min="0" max="100" step="5"
                     data-pct="${node.id}" value="${node.completion_pct ?? ''}" placeholder="Auto (${autoPct}%)"
                     aria-label="Percentuale" />
            </label>
          </div>`
    }

    <div class="sub-list-box">
      <span class="sub-field-lbl">Aggiungi sotto-argomento</span>
      <form class="row sub-list-form" data-parent="${node.id}" data-subject-id="${subject.id}">
        <input name="title" placeholder="Titolo del sotto-argomento" aria-label="Titolo del sotto-argomento" required />
        <select name="kind" aria-label="Tipo">${kindOptions('topic')}</select>
        <button type="submit" class="ghost">+ Aggiungi</button>
      </form>
    </div>

    <div class="sub-danger-row">
      <button type="button" class="ghost sub-danger-btn" data-del="${node.id}">Elimina argomento</button>
    </div>
  `
}

const MODAL_TABS = [
  { id: 'notes', label: 'Elenco e note' },
  { id: 'review', label: 'Ripasso' },
  { id: 'settings', label: 'Modifica e stato' },
]

/**
 * Renderizza il modale opaco (senza glass effect) di un argomento.
 */
export function subjectModalHTML({ node, subject, modalTab, editingId, ctx }) {
  if (!node || !subject) return ''
  const pct = node.children.length ? nodeProgress(node) : leafPct(node)
  const { personalNote, extraNotes } = splitNotes(ctx.annotationsByItem.get(node.id) || [])
  const content =
    modalTab === 'review'
      ? modalReviewHTML(node, ctx)
      : modalTab === 'settings'
        ? modalSettingsHTML(node, subject, pct)
        : modalPointsHTML(node, ctx.pointsByItem.get(node.id) || [], editingId) +
          modalNotesHTML(node, personalNote, extraNotes)

  return `
    <div class="sub-modal-backdrop" data-modal-backdrop>
      <div class="sub-modal card" role="dialog" aria-modal="true" aria-labelledby="sub-modal-title" tabindex="-1" style="--subj:${esc(subject.color)};border-color:${esc(subject.color)}">
        <div class="sub-modal-head">
          <div class="sub-modal-title-wrap">
            <h2 id="sub-modal-title">${esc(node.title)}</h2>
            <span class="badge">${esc(kindLabel(node.kind))}</span>
            <span class="badge" style="border-color:${esc(subject.color)}">${esc(subject.name)}</span>
          </div>
          <div class="sub-modal-head-right">
            ${ciambellinaSVG(pct)}
            <button type="button" class="ghost sub-row-btn" data-modal-close aria-label="Chiudi">✕</button>
          </div>
        </div>
        <div class="sub-tabs">
          ${MODAL_TABS.map(
            (t) =>
              `<button type="button" class="ghost sub-tab${modalTab === t.id ? ' active' : ''}" data-tab="${t.id}" aria-pressed="${modalTab === t.id}">${t.label}</button>`
          ).join('')}
        </div>
        ${ctx.error ? `<p class="tt-err" role="alert">${esc(ctx.error)}</p>` : ''}
        <div class="sub-modal-body stack">${content}</div>
      </div>
    </div>
  `
}
