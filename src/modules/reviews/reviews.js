import { supabase } from '../../config/supabase.js'
import {
  listAllSubjects,
  listAllProgramItems,
  listReviewSelections,
  upsertReviewSelection,
  updateReviewSelection,
  deleteReviewSelectionByItem,
  listReviews,
  addReview,
  updateReview,
  deleteReview,
  maybeGenerateFirstReview,
  startReviews,
  listStudySessions,
  listExams,
  listAnnotations,
  getSettings,
  REVIEW_ELIGIBLE_STATUSES,
} from '../../services/database.js'
import { STATUSES } from '../../utils/calculations.js'
import { shiftISO } from '../../utils/daily.js'
import { MESI, toISO } from '../../utils/dates.js'
import {
  MAX_REVIEWS_PER_DAY,
  balancedDate,
  buildTopicIndex,
  daysBetween,
  estimateMemory,
  localDate,
  nextExamBySubject,
  nextInterval,
  planTopics,
  reviewLoad,
  suggestTopics,
} from '../../utils/reviews.js'
import { esc } from '../../utils/html.js'

const REVIEW_TYPES = [
  { id: 'theory', label: 'Ripasso teorico', short: 'Teoria' },
  { id: 'exercises', label: 'Consolidamento tramite esercizi', short: 'Esercizi' },
]

const RATINGS = [
  { value: 1, label: 'Difficile' },
  { value: 2, label: 'Da rivedere' },
  { value: 3, label: 'Discreto' },
  { value: 4, label: 'Buono' },
  { value: 5, label: 'Ottimo' },
]

const HISTORY_VISIBLE = 6
const SUGGESTIONS_VISIBLE = 5
const AGENDA_DAYS = 14
const DAY_NAMES = ['dom', 'lun', 'mar', 'mer', 'gio', 'ven', 'sab']

function addDays(days) {
  const d = new Date()
  d.setDate(d.getDate() + days)
  return toISO(d.getFullYear(), d.getMonth(), d.getDate())
}

function daysDiff(dateStr) {
  const now = new Date()
  const todayMid = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 12, 0, 0)
  const target = new Date(dateStr + 'T12:00:00')
  return Math.round((target - todayMid) / 86400000)
}

function formatDateIT(dateStr) {
  if (!dateStr) return ''
  const [y, m, d] = dateStr.split('-').map(Number)
  return `${d} ${MESI[m - 1].slice(0, 3).toLowerCase()} ${y}`
}

function formatDayShort(iso) {
  const [, m, d] = iso.split('-').map(Number)
  return `${d} ${MESI[m - 1].slice(0, 3).toLowerCase()}`
}

function typeOptions(selected) {
  return REVIEW_TYPES.map(
    (t) => `<option value="${t.id}" ${t.id === selected ? 'selected' : ''}>${t.label}</option>`
  ).join('')
}

function statusLabel(statusId) {
  return STATUSES.find((s) => s.id === statusId)?.label || statusId
}

export async function renderReviews(root) {
  root.innerHTML = `
    <main class="rev-page">
      <div class="bento-grid">
        <section class="card bento-hero">
          <div class="bento-hero-inner">
            <div class="bento-hero-left">
              <div class="bento-date-badge st-hero-badge">Ripassi</div>
              <div class="bento-hero-sub"><span id="rev-status" class="muted">Caricamento…</span></div>
            </div>
            <div class="pill stats" id="rev-stats" hidden></div>
          </div>
        </section>
        <div id="rev-body"></div>
      </div>
    </main>
  `

  const status = root.querySelector('#rev-status')
  const body = root.querySelector('#rev-body')

  try {
    const {
      data: { session },
    } = await supabase.auth.getSession()
    const userId = session?.user?.id
    const state = {
      userId,
      subjects: [],
      items: [],
      selections: [],
      reviews: [],
      sessions: [],
      exams: [],
      annotations: [],
      showAllSuggestions: false,
      previewPlan: false,
      intervals: { low: 1, mid: 3, high: 7 },
      addSubjectId: '',
      error: '',
    }
    await reload(state)
    draw(root, body, state)
  } catch (err) {
    status.textContent = 'Errore: ' + err.message
  }
}

async function reload(state) {
  const [subjects, items, selections, reviews, sessions, exams, annotations, settings] = await Promise.all([
    listAllSubjects(),
    listAllProgramItems(),
    listReviewSelections(),
    listReviews(),
    listStudySessions().catch(() => []),
    listExams().catch(() => []),
    listAnnotations().catch(() => []),
    state.userId ? getSettings(state.userId).catch(() => null) : Promise.resolve(null),
  ])
  state.intervals = {
    low: settings?.review_interval_low ?? 1,
    mid: settings?.review_interval_mid ?? 3,
    high: settings?.review_interval_high ?? 7,
  }

  // Sincronizza eventuali argomenti selezionati che hanno raggiunto la soglia
  let generatedAny = false
  for (const sel of selections) {
    if (!sel.first_review_generated && sel.program_items) {
      const created = await maybeGenerateFirstReview(
        sel.program_item_id,
        sel.program_items.status,
        state.intervals.low
      )
      if (created) generatedAny = true
    }
  }

  state.subjects = subjects
  state.sessions = sessions
  state.exams = exams
  state.annotations = annotations
  state.items = items
  state.selections = generatedAny ? await listReviewSelections() : selections
  state.reviews = generatedAny ? await listReviews() : reviews
  if (!state.addSubjectId && subjects.length) state.addSubjectId = subjects[0].id
}

function updateHeader(root, state) {
  const pending = state.reviews.filter((r) => r.status === 'pending')
  const rated = state.reviews.filter((r) => r.status === 'completed' && r.rating != null)
  const diffs = pending.map((r) => daysDiff(r.due_date))
  const overdue = diffs.filter((d) => d < 0).length
  const dueToday = diffs.filter((d) => d === 0).length
  const nextWeek = diffs.filter((d) => d > 0 && d <= 7).length
  const avg = rated.length
    ? (rated.reduce((sum, r) => sum + r.rating, 0) / rated.length).toFixed(1)
    : '—'

  const toDo = overdue + dueToday
  root.querySelector('#rev-status').textContent = toDo
    ? `${toDo} ${toDo === 1 ? 'ripasso' : 'ripassi'} da fare oggi`
    : 'Sei in pari: niente da ripassare oggi'
  const stats = root.querySelector('#rev-stats')
  stats.hidden = false
  stats.innerHTML = `
    <span><strong class="${overdue ? 'home-warn' : ''}">${overdue}</strong> in ritardo</span>
    <span><strong>${dueToday}</strong> per oggi</span>
    <span><strong>${nextWeek}</strong> nei prossimi 7 giorni</span>
    <span><strong>${avg}</strong> voto medio</span>
  `
}

// Tutto ciò che serve al motore dei ripassi, ricalcolato a ogni ridisegno
function buildEngine(state) {
  const today = addDays(0)
  const index = buildTopicIndex(state)
  const load = reviewLoad(state.reviews, today)
  const suggestions = planTopics(
    suggestTopics({
      items: state.items,
      selections: state.selections,
      exams: state.exams,
      eligible: REVIEW_ELIGIBLE_STATUSES,
      index,
      today,
    }),
    load,
    today
  )
  return { today, index, load, suggestions, examDates: nextExamBySubject(state.exams, today) }
}

// Data del prossimo ripasso per un voto, con la spiegazione da mostrare
function planNext(review, rating, state, engine) {
  const { today, index, load, examDates } = engine
  const last = index.reviewsOf(review.program_item_id).at(-1)
  const gapDays = daysBetween(last?.date || localDate(review.created_at), today)
  const examDate = examDates.get(review.program_items?.subject_id)
  const examDays = examDate ? daysBetween(today, examDate) : null
  const free = nextInterval({ rating, gapDays, intervals: state.intervals })
  const days = nextInterval({ rating, gapDays, intervals: state.intervals, examDays })
  const date = balancedDate(today, days, load)
  const why =
    days < free
      ? `ravvicinato per l’esame tra ${examDays} g`
      : rating <= 2
        ? 'lo rivedi presto'
        : days > state.intervals.high
          ? 'lo ricordi bene, quindi l’intervallo si allunga'
          : ''
  return { date, text: `Prossimo ripasso: ${formatDateIT(date)} (tra ${daysBetween(today, date)} g)${why ? ` · ${why}` : ''}` }
}

function memoryHTML(memory) {
  if (!memory) return ''
  const tone = memory.pct < 70 ? ' low' : memory.pct < 85 ? ' mid' : ''
  return `
    <span class="rev-memory${tone}" title="Stima in base a quando l’hai studiato o ripassato, ai voti e allo stato">
      <span class="rev-memory-bar"><i style="width:${memory.pct}%"></i></span>
      Memoria ~${memory.pct}%
    </span>
  `
}

// Prossime due settimane: un punto per ripasso, colorato per materia; vuoto se solo in anteprima
function agendaHTML(state, engine) {
  const { today, suggestions, examDates } = engine
  const subjects = new Map(state.subjects.map((s) => [s.id, s]))
  const pending = state.reviews.filter((r) => r.status === 'pending')
  return `
    <div class="rev-agenda">
      ${Array.from({ length: AGENDA_DAYS }, (_, i) => {
        const iso = shiftISO(today, i)
        const dots = pending
          .filter((r) => (r.due_date < today ? today : r.due_date) === iso)
          .map((r) => ({ color: r.program_items?.subjects?.color, title: r.program_items?.title, ghost: false }))
        if (state.previewPlan) {
          for (const s of suggestions) {
            if (s.due_date !== iso) continue
            dots.push({ color: subjects.get(s.item.subject_id)?.color, title: s.item.title, ghost: true })
          }
        }
        const exams = [...examDates].filter(([, date]) => date === iso).map(([id]) => subjects.get(id)?.name || 'Esame')
        const tip = [...exams.map((n) => `Esame: ${n}`), ...dots.map((d) => d.title)].filter(Boolean).join('\n')
        return `
          <div class="rev-day${i === 0 ? ' is-today' : ''}${exams.length ? ' has-exam' : ''}" title="${esc(tip || 'Nessun ripasso')}">
            <small class="muted">${i === 0 ? 'oggi' : DAY_NAMES[new Date(iso + 'T12:00:00').getDay()]}</small>
            <strong>${Number(iso.slice(8))}</strong>
            <span class="rev-day-dots">${dots
              .map((d) => `<i class="${d.ghost ? 'ghost-dot' : ''}" style="--c:${esc(d.color || '#4f8cff')}"></i>`)
              .join('')}</span>
            ${exams.length ? '<small class="rev-day-exam">Esame</small>' : ''}
          </div>
        `
      }).join('')}
    </div>
  `
}

function suggestionsHTML(state, engine) {
  const { suggestions } = engine
  const subjects = new Map(state.subjects.map((s) => [s.id, s]))
  if (!suggestions.length) {
    return '<p class="muted">Tutto ciò che hai studiato è già nei ripassi. I nuovi argomenti compaiono dopo una sessione di studio o quando li segni come «Studiato».</p>'
  }
  const visible = state.showAllSuggestions ? suggestions : suggestions.slice(0, SUGGESTIONS_VISIBLE)
  const lastDate = suggestions.reduce((max, s) => (s.due_date > max ? s.due_date : max), '')
  return `
    ${
      state.previewPlan
        ? `<div class="rev-plan">
            <p><strong>${suggestions.length} ripassi</strong>, distribuiti fino al ${formatDayShort(lastDate)}. Li vedi in anteprima nel calendario qui sopra.</p>
            <div class="row">
              <button type="button" data-plan-confirm>Conferma</button>
              <button type="button" class="ghost" data-plan-toggle>Annulla</button>
            </div>
          </div>`
        : ''
    }
    <div class="rev-list">
      ${visible
        .map((s) => {
          const subj = subjects.get(s.item.subject_id)
          return `
            <div class="rev-row">
              <span class="dot" style="background:${esc(subj?.color || '#4f8cff')}"></span>
              <div class="rev-info">
                <strong>${esc(s.item.title)}</strong>
                <span class="muted">${esc([subj?.name, ...s.reasons].filter(Boolean).join(' · '))}</span>
                ${memoryHTML(s.memory)}
              </div>
              <button type="button" class="ghost" data-suggest-add="${s.item.id}" title="Metti nei ripassi">+ ${s.due_date === engine.today ? 'Oggi' : formatDayShort(s.due_date)}</button>
            </div>
          `
        })
        .join('')}
    </div>
    ${
      suggestions.length > SUGGESTIONS_VISIBLE
        ? `<button type="button" class="home-ann-more" data-suggest-more>${state.showAllSuggestions ? 'Mostra meno' : `Mostra tutti (${suggestions.length})`}</button>`
        : ''
    }
  `
}

function dueLabel(diff) {
  if (diff < 0) return `In ritardo di ${Math.abs(diff)} g`
  if (diff === 0) return 'Oggi'
  if (diff === 1) return 'Domani'
  return `Tra ${diff} g`
}

function pendingCardHTML(r, pastRatings, engine) {
  const diff = daysDiff(r.due_date)
  const subj = r.program_items?.subjects
  const type = REVIEW_TYPES.find((t) => t.id === r.review_type)
  const { index, today } = engine
  const memory = r.program_items ? estimateMemory(r.program_items, index, today) : null
  // Se l'argomento è stato studiato in una sessione dopo l'ultimo ripasso, propone quel voto
  const since = index.reviewsOf(r.program_item_id).at(-1)?.date || localDate(r.created_at)
  const recent = index
    .sessionsOf(r.program_item_id)
    .filter((x) => x.rating != null && x.date > since)
    .at(-1)
  const details = [
    subj?.name,
    type?.short,
    pastRatings.length ? `Voti precedenti: ${pastRatings.join(', ')}` : 'Primo ripasso',
  ].filter(Boolean)
  return `
    <article class="rev-card" style="--c:${esc(subj?.color || '#4f8cff')}">
      <div class="rev-head">
        <div class="rev-info">
          <strong>${esc(r.program_items?.title || 'Argomento')}</strong>
          <span class="muted">${esc(details.join(' · '))}</span>
          ${memoryHTML(memory)}
        </div>
        <span class="badge${diff < 0 ? ' badge-late' : ''}" title="Previsto per il ${esc(formatDateIT(r.due_date))}">${dueLabel(diff)}</span>
      </div>
      ${
        recent
          ? `<div class="rev-hint">
              <span>L’hai già studiato il ${formatDayShort(recent.date)} in una sessione, con ${recent.rating}/5.</span>
              <button type="button" class="ghost" data-rev-use="${recent.rating}">Usa questo voto</button>
            </div>`
          : ''
      }
      <form class="rev-complete-form" data-rev-complete="${r.id}">
        <fieldset class="rev-rate">
          <legend class="muted">Com'è andata?</legend>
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
      </form>
      <details class="rev-more">
        <summary>Sposta o modifica</summary>
        <div class="rev-controls">
          <input type="date" data-rev-date="${r.id}" value="${r.due_date}" aria-label="Data ripasso" />
          <select data-rev-type="${r.id}" aria-label="Tipologia">${typeOptions(r.review_type)}</select>
          <button type="button" class="ghost" data-rev-del="${r.id}">Elimina</button>
        </div>
      </details>
    </article>
  `
}

function selectionRowHTML(sel, nextReview) {
  const item = sel.program_items
  const subj = item?.subjects
  const eligible = REVIEW_ELIGIBLE_STATUSES.has(item?.status)
  // Un ripasso eliminato interrompe la catena: va riprogrammato a mano
  const isStopped = !nextReview && sel.first_review_generated
  const stateTxt = nextReview
    ? `${daysDiff(nextReview.due_date) < 0 ? 'In ritardo dal' : 'Prossimo:'} ${formatDayShort(nextReview.due_date)}`
    : isStopped
      ? 'Nessun ripasso in programma'
      : eligible
        ? 'Pronto'
        : `In attesa: ora è «${statusLabel(item?.status)}»`
  return `
    <div class="rev-row">
      <span class="dot" style="background:${esc(subj?.color || '#4f8cff')}"></span>
      <div class="rev-info">
        <strong>${esc(item?.title || 'Argomento')}</strong>
        <span class="muted">${subj ? `${esc(subj.name)} · ` : ''}${esc(stateTxt)}</span>
      </div>
      ${isStopped ? `<button type="button" class="ghost" data-sel-plan="${sel.id}">Programma</button>` : ''}
      <select data-sel-type="${sel.id}" aria-label="Tipo predefinito" title="Tipo predefinito">
        ${REVIEW_TYPES.map(
          (t) =>
            `<option value="${t.id}" ${t.id === sel.review_type ? 'selected' : ''}>${t.short}</option>`
        ).join('')}
      </select>
      <button type="button" class="ghost" data-sel-del="${sel.program_item_id}" title="Rimuovi" aria-label="Rimuovi selezione">✕</button>
    </div>
  `
}

function historyRowHTML(r) {
  const subj = r.program_items?.subjects
  const type = REVIEW_TYPES.find((t) => t.id === r.review_type)?.short || r.review_type
  return `
    <div class="rev-row">
      <span class="dot" style="background:${esc(subj?.color || '#4f8cff')}"></span>
      <div class="rev-info">
        <strong>${esc(r.program_items?.title || 'Argomento')}</strong>
        <span class="muted">${subj ? `${esc(subj.name)} · ` : ''}${esc(type)} · ${formatDateIT((r.completed_at || r.due_date).slice(0, 10))}</span>
        ${r.notes ? `<small>${esc(r.notes)}</small>` : ''}
      </div>
      ${r.rating ? `<span class="badge">${r.rating}/5</span>` : ''}
    </div>
  `
}

function draw(root, body, state) {
  updateHeader(root, state)
  const engine = buildEngine(state)

  const pending = state.reviews
    .filter((r) => r.status === 'pending')
    .sort((a, b) => a.due_date.localeCompare(b.due_date))
  const completed = state.reviews
    .filter((r) => r.status === 'completed')
    .sort((a, b) => (b.completed_at || b.due_date).localeCompare(a.completed_at || a.due_date))

  const groups = [
    { title: 'In ritardo', reviews: pending.filter((r) => daysDiff(r.due_date) < 0) },
    { title: 'Oggi', reviews: pending.filter((r) => daysDiff(r.due_date) === 0) },
    { title: 'Prossimi', reviews: pending.filter((r) => daysDiff(r.due_date) > 0) },
  ].filter((g) => g.reviews.length)

  // Voti già dati a ogni argomento, dal più vecchio al più recente
  const ratingsByItem = new Map()
  for (const r of [...completed].reverse()) {
    if (r.rating == null) continue
    const list = ratingsByItem.get(r.program_item_id) || []
    list.push(r.rating)
    ratingsByItem.set(r.program_item_id, list)
  }

  const selectedIds = new Set(state.selections.map((s) => s.program_item_id))
  const availableItems = state.items.filter(
    (i) => i.subject_id === state.addSubjectId && !selectedIds.has(i.id)
  )
  const itemGroups = [
    ['Già studiati', availableItems.filter((i) => REVIEW_ELIGIBLE_STATUSES.has(i.status))],
    ['Non ancora studiati', availableItems.filter((i) => !REVIEW_ELIGIBLE_STATUSES.has(i.status))],
  ].filter(([, list]) => list.length)

  body.innerHTML = `
    ${state.error ? `<p class="muted tt-err">${esc(state.error)}</p>` : ''}
    <section class="card rev-agenda-card">
      <h2>Prossime due settimane</h2>
      ${agendaHTML(state, engine)}
    </section>
    <div class="bento-main-split">
      <div class="bento-col">
        <section class="card">
          <h2>Da ripassare</h2>
          ${
            groups.length
              ? groups
                  .map(
                    (g) => `
                <h3 class="rev-group">${g.title} (${g.reviews.length})</h3>
                <div class="stack">
                  ${g.reviews
                    .map((r) => pendingCardHTML(r, (ratingsByItem.get(r.program_item_id) || []).slice(-5), engine))
                    .join('')}
                </div>`
                  )
                  .join('')
              : '<p class="muted">Nessun ripasso programmato. Parti dai suggerimenti qui accanto.</p>'
          }
        </section>
      </div>

      <div class="bento-col">
        <section class="card">
          <div class="home-ov-head">
            <h2>Suggeriti per te${engine.suggestions.length ? ` (${engine.suggestions.length})` : ''}</h2>
            ${
              engine.suggestions.length > 1 && !state.previewPlan
                ? '<button type="button" class="ghost rev-plan-btn" data-plan-toggle>Pianifica tutti</button>'
                : ''
            }
          </div>
          <p class="muted rev-desc">Argomenti studiati nelle sessioni o segnati come «Studiato» che non stai ancora ripassando, dal più urgente. Non più di ${MAX_REVIEWS_PER_DAY} ripassi al giorno, se c’è spazio prima dell’esame.</p>
          ${suggestionsHTML(state, engine)}
        </section>

        <section class="card">
          <h2>Argomenti seguiti (${state.selections.length})</h2>
          <p class="muted rev-desc">Il primo ripasso si crea da solo quando l’argomento è almeno «Studiato».</p>
          ${
            state.selections.length
              ? `<div class="rev-list">
                  ${state.selections
                    .map((sel) =>
                      selectionRowHTML(
                        sel,
                        pending.find((r) => r.program_item_id === sel.program_item_id)
                      )
                    )
                    .join('')}
                </div>`
              : '<p class="muted">Nessun argomento selezionato.</p>'
          }
          <details class="rev-more" ${state.addOpen ? 'open' : ''}>
            <summary>Aggiungi un argomento a mano</summary>
          <form id="rev-add-sel" class="rev-add-form">
            <select name="subject_id" id="rev-add-subj" aria-label="Materia">
              ${
                state.subjects.length
                  ? state.subjects
                      .map(
                        (s) =>
                          `<option value="${s.id}" ${s.id === state.addSubjectId ? 'selected' : ''}>${esc(s.name)}</option>`
                      )
                      .join('')
                  : '<option value="">Nessuna materia</option>'
              }
            </select>
            <select name="program_item_id" aria-label="Argomento" required>
              ${
                itemGroups.length
                  ? itemGroups
                      .map(
                        ([label, list]) => `
                    <optgroup label="${label}">
                      ${list.map((i) => `<option value="${i.id}">${esc(i.title)} (${statusLabel(i.status)})</option>`).join('')}
                    </optgroup>`
                      )
                      .join('')
                  : '<option value="">Nessun argomento disponibile</option>'
              }
            </select>
            <select name="review_type" aria-label="Tipologia">${typeOptions('theory')}</select>
            <button type="submit" ${availableItems.length ? '' : 'disabled'}>Aggiungi</button>
          </form>
          </details>
        </section>

        <section class="card">
          <h2>Storico (${completed.length})</h2>
          ${
            completed.length
              ? `<div class="rev-list">${completed.slice(0, HISTORY_VISIBLE).map(historyRowHTML).join('')}</div>`
              : '<p class="muted">Nessun ripasso completato finora.</p>'
          }
          ${
            completed.length > HISTORY_VISIBLE
              ? `<details class="rev-more">
                  <summary>Mostra i precedenti</summary>
                  <div class="rev-list">${completed.slice(HISTORY_VISIBLE, 30).map(historyRowHTML).join('')}</div>
                </details>`
              : ''
          }
        </section>
      </div>
    </div>
  `

  // Esegue una modifica, ricarica i dati e ridisegna; in caso di errore lo mostra
  const run = async (action) => {
    try {
      await action()
      await reload(state)
      state.error = ''
    } catch (err) {
      state.error = 'Errore: ' + err.message
    }
    draw(root, body, state)
  }

  const toStartRow = (s) => ({
    program_item_id: s.item.id,
    review_type: s.type,
    due_date: s.due_date,
  })

  body.querySelectorAll('[data-suggest-add]').forEach((btn) =>
    btn.addEventListener('click', () => {
      const s = engine.suggestions.find((x) => x.item.id === btn.dataset.suggestAdd)
      btn.disabled = true
      run(() => startReviews([toStartRow(s)]))
    })
  )

  body.querySelector('[data-suggest-more]')?.addEventListener('click', () => {
    state.showAllSuggestions = !state.showAllSuggestions
    draw(root, body, state)
  })

  body.querySelectorAll('[data-plan-toggle]').forEach((btn) =>
    btn.addEventListener('click', () => {
      state.previewPlan = !state.previewPlan
      draw(root, body, state)
    })
  )

  body.querySelector('[data-plan-confirm]')?.addEventListener('click', (e) => {
    e.target.disabled = true
    run(async () => {
      await startReviews(engine.suggestions.map(toStartRow))
      state.previewPlan = false
    })
  })

  body.querySelectorAll('[data-rev-use]').forEach((btn) =>
    btn.addEventListener('click', () =>
      btn.closest('.rev-card').querySelector(`input[name="rating"][value="${btn.dataset.revUse}"]`).click()
    )
  )

  body.querySelector('#rev-add-subj').addEventListener('change', (e) => {
    state.addSubjectId = e.target.value
    state.addOpen = true
    draw(root, body, state)
  })

  body.querySelector('#rev-add-sel').addEventListener('submit', (e) => {
    e.preventDefault()
    const f = e.target
    if (!f.program_item_id.value) return
    run(() => upsertReviewSelection(f.program_item_id.value, f.review_type.value))
  })

  body.querySelectorAll('[data-sel-type]').forEach((sel) =>
    sel.addEventListener('change', () =>
      run(() => updateReviewSelection(sel.dataset.selType, { review_type: sel.value }))
    )
  )

  body.querySelectorAll('[data-sel-plan]').forEach((btn) =>
    btn.addEventListener('click', () => {
      const sel = state.selections.find((x) => x.id === btn.dataset.selPlan)
      btn.disabled = true
      run(() =>
        addReview({
          selection_id: sel.id,
          program_item_id: sel.program_item_id,
          review_type: sel.review_type,
          due_date: addDays(state.intervals.low),
          status: 'pending',
        })
      )
    })
  )

  body.querySelectorAll('[data-sel-del]').forEach((btn) =>
    btn.addEventListener('click', () => {
      if (!confirm('Rimuovere questo argomento dalla selezione dei ripassi?')) return
      run(() => deleteReviewSelectionByItem(btn.dataset.selDel))
    })
  )

  body.querySelectorAll('[data-rev-date]').forEach((inp) =>
    inp.addEventListener('change', () => {
      if (inp.value) run(() => updateReview(inp.dataset.revDate, { due_date: inp.value }))
    })
  )

  body.querySelectorAll('[data-rev-type]').forEach((sel) =>
    sel.addEventListener('change', () =>
      run(() => updateReview(sel.dataset.revType, { review_type: sel.value }))
    )
  )

  body.querySelectorAll('[data-rev-del]').forEach((btn) =>
    btn.addEventListener('click', () => {
      if (!confirm('Eliminare questo ripasso? L’argomento resterà senza ripassi in programma.')) return
      run(() => deleteReview(btn.dataset.revDel))
    })
  )

  body.querySelectorAll('[data-rev-complete]').forEach((f) => {
    const review = state.reviews.find((r) => r.id === f.dataset.revComplete)
    f.addEventListener('change', () => {
      if (!f.rating.value) return
      f.querySelector('[data-rev-next]').textContent = planNext(
        review,
        Number(f.rating.value),
        state,
        engine
      ).text
    })
    f.addEventListener('submit', (e) => {
      e.preventDefault()
      const rating = Number(f.rating.value)
      const notes = f.notes.value.trim() || null
      // Evita di creare due volte il ripasso successivo con un doppio clic
      f.querySelector('button[type="submit"]').disabled = true
      run(async () => {
        await updateReview(review.id, {
          status: 'completed',
          rating,
          notes,
          completed_at: new Date().toISOString(),
        })
        await addReview({
          selection_id: review.selection_id || null,
          program_item_id: review.program_item_id,
          review_type: review.review_type,
          due_date: planNext(review, rating, state, engine).date,
          status: 'pending',
        })
      })
    })
  })
}
