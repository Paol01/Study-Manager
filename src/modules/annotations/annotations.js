import {
  listAllSubjects,
  listAllProgramItems,
  listAnnotations,
  addAnnotation,
  updateAnnotation,
  deleteAnnotation,
  addProgramPoints,
  listStudySessions,
} from '../../services/database.js'
import { todayISO } from '../../utils/daily.js'
import { MESI } from '../../utils/dates.js'
import { esc } from '../../utils/html.js'
import { subjectOptions, topicOptions } from '../../utils/options.js'
import { splitPoints } from '../../utils/points.js'
import { localDate } from '../../utils/reviews.js'
import {
  ANN_KINDS as KINDS,
  createAnnotationDraft,
  annotationEditFormHTML,
  bindAnnotationEditForm,
  splitInlineList,
} from '../../utils/annotations.js'
import { askConfirm } from '../../utils/confirm.js'

const TYPE_FILTERS = [
  { id: 'all', label: 'Tutte' },
  { id: 'deepen', label: 'Da approfondire' },
  { id: 'lesson', label: 'Lezioni' },
  { id: 'general', label: 'Note' },
  { id: 'session', label: 'Dalle sessioni' },
]

function formatDateIT(iso) {
  const [y, m, d] = iso.split('-').map(Number)
  return `${d} ${MESI[m - 1].slice(0, 3).toLowerCase()} ${y}`
}

export async function renderAnnotations(root) {
  root.innerHTML = `
    <main class="ann-page">
      <div class="bento-grid">
        <section class="card bento-hero">
          <div class="bento-hero-inner">
            <div class="bento-hero-left">
              <div class="bento-date-badge st-hero-badge">Annotazioni</div>
              <div class="bento-hero-sub"><span id="ann-status" class="muted">Caricamento…</span></div>
            </div>
            <div class="pill stats" id="ann-stats" hidden></div>
          </div>
        </section>
        <div class="ann-main-split" id="ann-body" hidden>
          <section class="card" id="ann-compose"></section>
          <section class="card">
            <input type="search" id="ann-q" placeholder="Cerca per testo, argomento, materia o data…" aria-label="Cerca nelle annotazioni" />
            <div id="ann-list"></div>
          </section>
        </div>
      </div>
    </main>
  `

  const page = root.querySelector('.ann-page')
  try {
    const state = {
      subjects: [],
      items: [],
      annotations: [],
      sessions: [],
      q: '',
      filterSubject: 'all',
      filterType: 'all',
      showResolved: false,
      editing: null,
      error: '',
    }
    const [subjects, items, annotations, sessions] = await Promise.all([
      listAllSubjects(),
      listAllProgramItems(),
      listAnnotations(),
      listStudySessions().catch(() => []),
    ])
    // Nel frattempo l'utente può aver cambiato pagina
    if (!page.isConnected) return
    Object.assign(state, { subjects, items, annotations, sessions })
    page.querySelector('#ann-body').hidden = false
    drawCompose(page, state)
    draw(page, state)
    bindCompose(page, state)
    bindList(page, state)
  } catch (err) {
    page.querySelector('#ann-status').textContent = 'Errore: ' + err.message
  }
}

// Esegue una modifica, ricarica le annotazioni e ridisegna. Restituisce false se è fallita.
async function run(page, state, action) {
  state.error = ''
  try {
    await action()
    state.annotations = await listAnnotations()
  } catch (err) {
    state.error = 'Errore: ' + err.message
  }
  draw(page, state)
  return !state.error
}

/* --- Dati --- */

// Annotazioni scritte a mano e appunti lasciati nelle sessioni, dal più recente
function allEntries(state) {
  const written = state.annotations.map((a) => ({
    id: a.id,
    type: a.kind,
    date: a.note_date,
    subject: a.subjects,
    itemId: a.program_item_id,
    topics: a.program_items?.title ? [a.program_items.title] : [],
    content: a.content,
    isResolved: a.kind === 'deepen' && a.is_resolved,
  }))
  const fromSessions = state.sessions
    .filter((s) => s.status === 'completed' && (s.difficulties || s.to_review || s.notes))
    .map((s) => ({
      type: 'session',
      date: localDate(s.ended_at || s.started_at || s.created_at),
      subject: s.subjects,
      topics: (s.session_items || []).map((si) => si.program_items?.title).filter(Boolean),
      rating: s.comprehension_rating,
      parts: [
        ['Difficoltà', s.difficulties],
        ['Da rivedere', s.to_review],
        ['Osservazioni', s.notes],
      ].filter(([, text]) => text),
      isResolved: false,
    }))
  return [...written, ...fromSessions].sort((a, b) => b.date.localeCompare(a.date))
}

function matchesSearch(entry, q) {
  if (!q) return true
  return [entry.content, ...(entry.parts || []).map(([, t]) => t), entry.subject?.name, ...entry.topics, formatDateIT(entry.date)]
    .filter(Boolean)
    .join(' ')
    .toLowerCase()
    .includes(q)
}

/* --- Disegno --- */

function drawCompose(page, state) {
  page.querySelector('#ann-compose').innerHTML = `
    <h2>Nuova annotazione</h2>
    <form id="ann-form" class="ann-form">
      <div class="ann-kinds">
        ${Object.entries(KINDS)
          .map(
            ([id, label], i) => `
          <label class="td-chip"><input type="radio" name="kind" value="${id}" ${i === 0 ? 'checked' : ''} />${label}</label>`
          )
          .join('')}
      </div>
      <textarea name="content" rows="5" placeholder="Cosa è stato spiegato a lezione, un concetto da approfondire, un’idea…" aria-label="Testo" required></textarea>
      <label>Materia <select name="subject_id">${subjectOptions(state.subjects, '')}</select></label>
      <label>Argomento <select name="program_item_id" disabled>${topicOptions([], '', '')}</select></label>
      <label>Data <input type="date" name="note_date" value="${todayISO()}" required /></label>
      <button type="submit" class="bento-primary-btn">Salva annotazione</button>
    </form>
    <p class="muted ann-hint">Definizioni ed elenchi di un argomento si scrivono nel <a href="#programma">Programma</a>.</p>
  `
}

function cardHTML(e, state) {
  const isEditing = !!e.id && state.editing?.id === e.id
  const isWritten = e.type !== 'session'
  const topics = e.topics
    .map((t) =>
      e.subject ? `<a class="badge" href="#programma/${e.subject.id}">${esc(t)}</a>` : `<span class="badge">${esc(t)}</span>`
    )
    .join('')
  return `
    <article class="ann-card${e.isResolved ? ' resolved' : ''}" style="--c:${esc(e.subject?.color || '#4f8cff')}" ${isWritten ? `data-ann="${e.id}"` : ''}>
      <div class="ann-head">
        <strong>${esc(e.subject?.name || 'Generale')}</strong>
        <span class="muted">${isWritten ? KINDS[e.type] : 'Sessione'} · ${formatDateIT(e.date)}${e.rating ? ` · capito ${e.rating}/5` : ''}</span>
      </div>
      ${
        isEditing
          ? annotationEditFormHTML(state.editing, state.subjects, state.items, 'ann-edit-form')
          : `
            ${
              isWritten
                ? `<p class="ann-text">${esc(splitInlineList(e.content))}</p>`
                : e.parts.map(([label, text]) => `<p class="ann-text"><strong>${label}:</strong> ${esc(text)}</p>`).join('')
            }
            ${topics ? `<div class="ann-topics-row">${topics}</div>` : ''}
            ${
              isWritten
                ? `<div class="ann-actions">
                    ${e.type === 'deepen' ? `<button type="button" class="ghost" data-resolve>${e.isResolved ? 'Riapri' : 'Risolvi'}</button>` : ''}
                    <button type="button" class="ghost" data-edit>Modifica</button>
                    ${e.itemId ? '<button type="button" class="ghost" data-to-program title="Ne fa voci dell’elenco di questo argomento e la toglie da qui">Sposta nel programma</button>' : ''}
                    <button type="button" class="ghost ann-del" data-delete>Elimina</button>
                  </div>`
                : ''
            }`
      }
    </article>
  `
}

function sectionHTML(title, entries, state) {
  return `
    <h2 class="ann-group">${title} <span class="muted">${entries.length}</span></h2>
    <div class="ann-grid">${entries.map((e) => cardHTML(e, state)).join('')}</div>
  `
}

function draw(page, state) {
  const entries = allEntries(state)
  const count = (type) => entries.filter((e) => e.type === type && !e.isResolved).length
  const toDeepen = count('deepen')
  page.querySelector('#ann-status').textContent = toDeepen
    ? `${toDeepen} ${toDeepen === 1 ? 'cosa' : 'cose'} da approfondire`
    : 'Niente da approfondire'
  const stats = page.querySelector('#ann-stats')
  stats.hidden = false
  stats.innerHTML = `
    <span><strong class="${toDeepen ? 'home-warn' : ''}">${toDeepen}</strong> da approfondire</span>
    <span><strong>${count('lesson')}</strong> di lezione</span>
    <span><strong>${count('general')}</strong> note</span>
    <span><strong>${count('session')}</strong> dalle sessioni</span>
  `

  const q = state.q.trim().toLowerCase()
  const inSubject = entries.filter(
    (e) => state.filterSubject === 'all' || (e.subject?.id || 'none') === state.filterSubject
  )
  const visible = inSubject.filter(
    (e) => (state.filterType === 'all' || e.type === state.filterType) && matchesSearch(e, q)
  )
  const open = visible.filter((e) => e.type === 'deepen' && !e.isResolved)
  const resolved = visible.filter((e) => e.isResolved)
  const months = new Map()
  for (const e of visible) {
    if (e.type === 'deepen') continue
    const key = e.date.slice(0, 7)
    if (!months.has(key)) months.set(key, [])
    months.get(key).push(e)
  }

  const bySubject = (id) => entries.filter((e) => (e.subject?.id || 'none') === id).length
  const subjectChips = [
    { id: 'all', name: 'Tutte le materie' },
    ...state.subjects.filter((s) => bySubject(s.id)),
    ...(bySubject('none') ? [{ id: 'none', name: 'Generali' }] : []),
  ]
  const chip = (attr, id, active, label) =>
    `<button type="button" class="td-chip${active ? ' active' : ''}" ${attr}="${id}" aria-pressed="${active}">${label}</button>`

  page.querySelector('#ann-list').innerHTML = `
    <div class="td-chips">
      ${TYPE_FILTERS.map((f) => {
        const n = f.id === 'all' ? inSubject.length : inSubject.filter((e) => e.type === f.id).length
        return chip('data-type', f.id, f.id === state.filterType, `${f.label} <b>${n}</b>`)
      }).join('')}
    </div>
    <div class="td-chips">
      ${subjectChips
        .map((s) =>
          chip('data-subject', s.id, s.id === state.filterSubject, `${s.color ? `<span class="dot" style="background:${esc(s.color)}"></span>` : ''}${esc(s.name)}`)
        )
        .join('')}
    </div>
    ${state.error ? `<p class="tt-err" role="alert">${esc(state.error)}</p>` : ''}
    ${open.length ? sectionHTML('Da approfondire', open, state) : ''}
    ${[...months]
      .map(([key, list]) => sectionHTML(`${MESI[Number(key.slice(5)) - 1]} ${key.slice(0, 4)}`, list, state))
      .join('')}
    ${
      resolved.length
        ? `<details class="ann-resolved" ${state.showResolved ? 'open' : ''}>
            <summary>Approfondimenti risolti (${resolved.length})</summary>
            <div class="ann-grid">${resolved.map((e) => cardHTML(e, state)).join('')}</div>
          </details>`
        : ''
    }
    ${visible.length ? '' : `<p class="muted td-empty">${entries.length ? 'Nessuna annotazione con questi filtri.' : 'Ancora nessuna annotazione.'}</p>`}
  `

  bindAnnotationEditForm(page.querySelector('#ann-edit-form'), state.editing, {
    onSubjectChange: () => draw(page, state),
    onCancel: () => {
      state.editing = null
      draw(page, state)
    },
    onSave: (id, patch) =>
      run(page, state, async () => {
        await updateAnnotation(id, patch)
        state.editing = null
      }),
  })
}

/* --- Eventi: si ascoltano una volta sola sui riquadri, che non vengono ricreati --- */

function bindCompose(page, state) {
  const form = page.querySelector('#ann-form')
  form.elements.subject_id.addEventListener('change', (e) => {
    const topic = form.elements.program_item_id
    topic.disabled = !e.target.value
    topic.innerHTML = topicOptions(state.items, e.target.value, '')
  })

  form.addEventListener('submit', async (e) => {
    e.preventDefault()
    const f = form.elements
    const content = f.content.value.trim()
    if (!content) return
    const button = form.querySelector('[type="submit"]')
    button.disabled = true
    const ok = await run(page, state, () =>
      addAnnotation({
        note_date: f.note_date.value || todayISO(),
        kind: f.kind.value,
        subject_id: f.subject_id.value || null,
        program_item_id: f.program_item_id.value || null,
        content,
      })
    )
    button.disabled = false
    // Materia e argomento restano: spesso si scrivono più annotazioni di seguito
    if (ok) f.content.value = ''
    f.content.focus()
  })
}

function bindList(page, state) {
  const list = page.querySelector('#ann-list')

  page.querySelector('#ann-q').addEventListener('input', (e) => {
    state.q = e.target.value
    draw(page, state)
  })

  list.addEventListener('click', async (e) => {
    const btn = e.target.closest('button')
    if (!btn) return
    const { type, subject } = btn.dataset
    if (type || subject) {
      if (type) state.filterType = type
      else state.filterSubject = subject
      draw(page, state)
      return
    }
    const ann = state.annotations.find((a) => a.id === btn.closest('[data-ann]')?.dataset.ann)
    if (!ann) return
    if ('resolve' in btn.dataset) {
      run(page, state, () => updateAnnotation(ann.id, { is_resolved: !ann.is_resolved }))
    } else if ('edit' in btn.dataset) {
      state.editing = createAnnotationDraft(ann)
      draw(page, state)
      list.querySelector('#ann-edit-form textarea')?.focus()
    } else if ('delete' in btn.dataset) {
      if (await askConfirm('Eliminare questa annotazione?')) run(page, state, () => deleteAnnotation(ann.id))
    } else if ('toProgram' in btn.dataset) {
      moveToProgram(page, state, ann)
    }
  })

  // "toggle" non risale il DOM: va ascoltato in cattura
  list.addEventListener(
    'toggle',
    (e) => {
      state.showResolved = e.target.open
    },
    true
  )
}

// Trasforma un'annotazione nelle voci dell'elenco del suo argomento
async function moveToProgram(page, state, ann) {
  const points = splitPoints(splitInlineList(ann.content))
  const item = state.items.find((i) => i.id === ann.program_item_id)
  if (!points.length || !item) return
  const preview = points.map((p) => `• ${p}`).join('\n')
  if (!await askConfirm(`Spostare nell’elenco di «${item.title}»?\n\n${preview}\n\nL’annotazione verrà tolta da qui.`)) return
  run(page, state, async () => {
    await addProgramPoints(item.id, points)
    await deleteAnnotation(ann.id)
  })
}
