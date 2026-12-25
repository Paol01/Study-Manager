import {
  listAllSubjects,
  listAllProgramItems,
  listExams,
  listStudySessions,
  addStudySession,
  updateStudySession,
  deleteStudySession,
  listTasks,
  updateTask,
  updateTaskSubitem,
  updateItem,
  getReviewIntervals,
  maybeGenerateFirstReview,
  REVIEW_ELIGIBLE_STATUSES,
} from '../../services/database.js'
import { buildTree, flattenTree, progressFromRating } from '../../utils/calculations.js'
import { MESI, toISO, localDate } from '../../utils/dates.js'
import { esc } from '../../utils/html.js'
import { askConfirm } from '../../utils/confirm.js'
import { pushTimer, pullTimer } from '../../services/widget.js'

const TIMER_KEY = 'sm-active-session'

const ACTIVITY_TYPES = [
  'Studio teorico',
  'Riscrittura appunti',
  'Revisione',
  'Esercizi',
  'Dimostrazioni',
  'Comprensione',
  'Riproduzione',
  'Ripasso programmato',
]

function loadActiveTimer() {
  try {
    const raw = localStorage.getItem(TIMER_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

function storeActiveTimer(active) {
  try {
    if (active) localStorage.setItem(TIMER_KEY, JSON.stringify(active))
    else localStorage.removeItem(TIMER_KEY)
  } catch {}
}

function saveActiveTimer(active) {
  storeActiveTimer(active)
  pushTimer(active)
}

function elapsedMs(active) {
  if (!active || !Array.isArray(active.segments)) return 0
  const now = Date.now()
  return active.segments.reduce((sum, s) => sum + Math.max(0, (s.end ?? now) - s.start), 0)
}

function formatHMS(ms) {
  const totalSec = Math.floor(ms / 1000)
  const h = Math.floor(totalSec / 3600)
  const m = Math.floor((totalSec % 3600) / 60)
  const s = totalSec % 60
  return [h, m, s].map((n) => String(n).padStart(2, '0')).join(':')
}

function formatDuration(mins) {
  if (!mins) return '0 min'
  const h = Math.floor(mins / 60)
  const m = mins % 60
  if (!h) return `${m} min`
  return m ? `${h}h ${m}m` : `${h}h`
}

function formatDateIT(isoOrTs) {
  if (!isoOrTs) return ''
  const datePart = localDate(isoOrTs)
  const [y, m, d] = datePart.split('-').map(Number)
  if (!y || !m || !d) return datePart
  return `${d} ${MESI[m - 1].slice(0, 3).toLowerCase()} ${y}`
}

function todayISO() {
  const d = new Date()
  return toISO(d.getFullYear(), d.getMonth(), d.getDate())
}

function buildSuggestions(subjects, items, exams, sessions, dismissed) {
  const list = []
  const now = new Date()
  const todayMid = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 12, 0, 0)
  const subjectById = new Map(subjects.map((s) => [s.id, s]))

  // 1. Esami imminenti entro 21 giorni
  for (const ex of exams) {
    if (ex.status === 'passed') continue
    const next = [...(ex.exam_appointments || [])]
      .filter((a) => a.outcome === 'scheduled')
      .sort((a, b) => a.exam_date.localeCompare(b.exam_date))
      .find((a) => new Date(a.exam_date + 'T12:00:00') >= todayMid)
    if (!next) continue
    const days = Math.round((new Date(next.exam_date + 'T12:00:00') - todayMid) / 86400000)
    if (days > 21) continue
    const key = `exam-${ex.id}`
    if (dismissed.has(key)) continue
    const subj = ex.subject_id ? subjectById.get(ex.subject_id) : null
    const targetItems = ex.subject_id
      ? items
          .filter(
            (i) =>
              i.subject_id === ex.subject_id &&
              (i.status === 'to_consolidate' || i.status === 'in_progress' || i.status === 'not_started')
          )
          .slice(0, 3)
      : []
    list.push({
      key,
      title: `Prepara esame: ${ex.title}`,
      reason: days === 0 ? 'Appello oggi' : days === 1 ? 'Appello domani' : `Appello tra ${days} giorni`,
      subjectId: subj?.id || null,
      color: subj?.color || '#4f8cff',
      itemIds: targetItems.map((i) => i.id),
      itemLabels: targetItems.map((i) => i.title),
    })
  }

  // 2. Materie con argomenti da consolidare o non iniziati senza sessioni recenti
  const recentSubjects = new Set(
    sessions
      .filter((s) => s.status === 'completed')
      .slice(0, 5)
      .map((s) => s.subject_id)
      .filter(Boolean)
  )
  for (const subj of subjects) {
    const subjItems = items.filter((i) => i.subject_id === subj.id)
    const toConsolidate = subjItems.filter((i) => i.status === 'to_consolidate')
    const notStarted = subjItems.filter((i) => i.status === 'not_started')
    const key = `subj-${subj.id}`
    if (dismissed.has(key)) continue
    if (toConsolidate.length) {
      const picks = toConsolidate.slice(0, 3)
      list.push({
        key,
        title: `Consolida ${subj.name}`,
        reason: `${toConsolidate.length} argomenti da consolidare`,
        subjectId: subj.id,
        color: subj.color,
        itemIds: picks.map((i) => i.id),
        itemLabels: picks.map((i) => i.title),
      })
    } else if (notStarted.length && !recentSubjects.has(subj.id)) {
      const picks = notStarted.slice(0, 2)
      list.push({
        key,
        title: `Riprendi ${subj.name}`,
        reason: `${notStarted.length} argomenti non ancora iniziati`,
        subjectId: subj.id,
        color: subj.color,
        itemIds: picks.map((i) => i.id),
        itemLabels: picks.map((i) => i.title),
      })
    }
  }

  return list.slice(0, 5)
}

export async function renderSessions(root) {
  root.innerHTML = `
    <main class="ses-page">
      <div class="bento-grid">
        <section class="card bento-hero">
          <div class="bento-hero-inner">
            <div class="bento-hero-left">
              <div class="bento-date-badge st-hero-badge">Sessioni</div>
              <div class="bento-hero-sub">
                <span id="ses-status" class="muted">Caricamento…</span>
              </div>
            </div>
            <div class="pill stats" id="ses-hero-stats" hidden></div>
          </div>
        </section>
        <div id="ses-body" class="ses-body"></div>
      </div>
    </main>
  `

  const status = root.querySelector('#ses-status')
  const heroStats = root.querySelector('#ses-hero-stats')
  const body = root.querySelector('#ses-body')

  try {
    const state = {
      subjects: [],
      items: [],
      exams: [],
      sessions: [],
      tasks: [],
      dismissed: new Set(),
      active: loadActiveTimer(),
      guidedSubjectId: '',
      plannedSubjectId: '',
      error: '',
      tickTimer: null,
    }
    await reloadData(state)
    updateStatusLine(status, heroStats, state)
    draw(status, heroStats, body, state)

    // Il timer può essere stato avviato, messo in pausa o salvato da un widget
    const checkShared = async () => {
      const active = await pullTimer(() => state.active).catch(() => undefined)
      if (active === undefined || !body.isConnected) return
      const ended = state.active && !active
      state.active = active
      storeActiveTimer(active)
      if (ended) await reloadData(state).catch(() => null)
      draw(status, heroStats, body, state)
    }
    const onVisible = () => {
      if (!body.isConnected) document.removeEventListener('visibilitychange', onVisible)
      else if (document.visibilityState === 'visible') checkShared()
    }
    document.addEventListener('visibilitychange', onVisible)
    await checkShared()
  } catch (err) {
    status.textContent = 'Errore: ' + err.message
  }
}

// Fa salire l'avanzamento degli argomenti votati nella sessione e, se un argomento
// diventa "studiato", crea il suo primo ripasso come fa il cambio di stato nel programma
async function applySessionProgress(items, itemRows) {
  const byId = new Map(items.map((i) => [i.id, i]))
  const parents = new Set(items.map((i) => i.parent_id).filter(Boolean))
  const changes = itemRows
    .filter((r) => byId.has(r.id) && !parents.has(r.id))
    .map((r) => ({ id: r.id, patch: progressFromRating(byId.get(r.id), r.rating) }))
    .filter((c) => c.patch)
  if (!changes.length) return
  const intervals = await getReviewIntervals().catch(() => ({ low: 1 }))
  for (const { id, patch } of changes) {
    await updateItem(id, patch)
    if (REVIEW_ELIGIBLE_STATUSES.has(patch.status)) {
      await maybeGenerateFirstReview(id, patch.status, intervals.low).catch(() => null)
    }
  }
}

async function reloadData(state) {
  const [subjects, items, exams, sessions, tasks] = await Promise.all([
    listAllSubjects(),
    listAllProgramItems(),
    listExams(),
    listStudySessions(),
    listTasks().catch(() => []),
  ])
  state.subjects = subjects
  state.items = items
  state.exams = exams
  state.sessions = sessions
  state.tasks = tasks
  if (!state.guidedSubjectId && subjects.length) state.guidedSubjectId = subjects[0].id
  if (!state.plannedSubjectId && subjects.length) state.plannedSubjectId = subjects[0].id
}

function updateStatusLine(status, heroStats, state) {
  const completed = state.sessions.filter((s) => s.status === 'completed')
  const totalMins = completed.reduce((sum, s) => sum + (s.duration_minutes || 0), 0)
  const plannedCount = state.sessions.filter((s) => s.status === 'planned').length
  // La riga sotto il titolo dice quanto si è studiato negli ultimi 7 giorni: i totali sono già nella pillola
  const weekAgo = Date.now() - 7 * 24 * 60 * 60 * 1000
  const weekMins = completed
    .filter((s) => new Date(s.ended_at || s.started_at || s.created_at).getTime() >= weekAgo)
    .reduce((sum, s) => sum + (s.duration_minutes || 0), 0)
  status.textContent = completed.length
    ? `Ultimi 7 giorni: ${formatDuration(weekMins)} di studio`
    : 'Nessuna sessione svolta finora'
  if (heroStats) {
    const timerState =
      state.active?.status === 'running'
        ? 'In corso'
        : state.active?.status === 'paused'
          ? 'In pausa'
          : state.active?.status === 'summary'
            ? 'Riepilogo'
            : 'Pronto'
    heroStats.innerHTML = `
      <span><strong>${completed.length}</strong> svolte</span>
      <span><strong>${formatDuration(totalMins)}</strong> totali</span>
      <span><strong>${plannedCount}</strong> programmate</span>
      <span><strong>${timerState}</strong> timer</span>
    `
    heroStats.hidden = false
  }
}

function startTimerState({ plannedId = null, mode = 'guided', subjectId = null, itemIds = [], activityTypes = [], notes = '' }) {
  const now = Date.now()
  const active = {
    plannedId,
    mode,
    subjectId,
    itemIds,
    activityTypes,
    notes,
    startedAt: now,
    segments: [{ start: now, end: null }],
    status: 'running',
  }
  saveActiveTimer(active)
  return active
}

// Argomenti di una materia nello stesso ordine del Programma, con il livello di rientro
function subjectTopics(state, subjectId) {
  return flattenTree(buildTree(state.items.filter((i) => i.subject_id === subjectId)))
}

function renderActiveSectionHTML(state) {
  const active = state.active
  if (!active) {
    const subjOptions = [
      `<option value="">Nessuna materia (generica)</option>`,
      ...state.subjects.map(
        (s) =>
          `<option value="${s.id}" ${s.id === state.guidedSubjectId ? 'selected' : ''}>${esc(s.name)}</option>`
      ),
    ].join('')
    const topics = subjectTopics(state, state.guidedSubjectId)

    return `
      <section class="card ses-panel ses-start-card">
        <div class="home-ov-head">
          <h2>Nuova sessione</h2>
          <button type="button" class="ghost day-mini-btn" id="ses-start-free">Avvio rapido (libera)</button>
        </div>
        <form id="ses-guided-form" class="stack ses-guided-form">
          <select name="subject_id" id="ses-guided-subject" aria-label="Materia">${subjOptions}</select>
          ${
            topics.length
              ? `<div class="ses-checklist">
                   <span class="muted">Argomenti da trattare (facoltativo):</span>
                   <div class="ses-topics">
                     ${topics
                       .map(
                         ({ item: it, depth }) => `
                       <label class="ses-topic${it.children.length ? ' ses-topic-group' : ''}" style="--depth:${depth}">
                         <input type="checkbox" name="item_id" value="${it.id}" />
                         <span>${esc(it.title)}</span>
                       </label>
                     `
                       )
                       .join('')}
                   </div>
                 </div>`
              : ''
          }
          <div class="ses-checklist">
            <span class="muted">Attività previste (facoltativo):</span>
            <div class="ses-chips">
              ${ACTIVITY_TYPES.map(
                (t) => `
                <label class="ses-chip">
                  <input type="checkbox" name="activity_type" value="${esc(t)}" />
                  <span>${esc(t)}</span>
                </label>
              `
              ).join('')}
            </div>
          </div>
          <button type="submit" class="bento-primary-btn">Avvia sessione guidata</button>
        </form>
      </section>
    `
  }

  const subj = state.subjects.find((s) => s.id === active.subjectId)

  if (active.status === 'running' || active.status === 'paused') {
    const isRunning = active.status === 'running'
    const selectedTitles = subjectTopics(state, active.subjectId)
      .filter(({ item }) => (active.itemIds || []).includes(item.id))
      .map(({ item }) => item.title)

    return `
      <section class="card ses-timer-card">
        <div class="ses-timer-top">
          <span class="badge">${active.mode === 'free' ? 'Sessione libera' : 'Sessione guidata'}</span>
          ${subj ? `<span class="ses-subj-pill"><span class="dot" style="background:${esc(subj.color)}"></span>${esc(subj.name)}</span>` : ''}
        </div>
        <div class="ses-clock" id="ses-clock">${formatHMS(elapsedMs(active))}</div>
        ${
          selectedTitles.length
            ? `<p class="muted ses-active-topics">${selectedTitles.map((t) => esc(t)).join(' · ')}</p>`
            : ''
        }
        <div class="row ses-timer-actions">
          ${
            isRunning
              ? `<button type="button" id="ses-pause">Pausa</button>`
              : `<button type="button" id="ses-resume">Riprendi</button>`
          }
          <button type="button" class="ghost" id="ses-finish">Termina</button>
          <button type="button" class="ghost" id="ses-cancel">Annulla</button>
        </div>
      </section>
    `
  }

  // active.status === 'summary'
  const computedMins = Math.max(1, Math.round(elapsedMs(active) / 60000))
  const subjId = active.subjectId || ''
  const topics = subjectTopics(state, subjId)

  return `
    <section class="card ses-summary-card">
      <h2>Riepilogo sessione</h2>
      <form id="ses-summary-form" class="stack">
        <div class="row">
          <select name="subject_id" id="ses-sum-subject" aria-label="Materia">
            <option value="">Nessuna materia</option>
            ${state.subjects
              .map(
                (s) =>
                  `<option value="${s.id}" ${s.id === subjId ? 'selected' : ''}>${esc(s.name)}</option>`
              )
              .join('')}
          </select>
          <label class="ses-inline-field">
            <span class="muted">Durata (min)</span>
            <input type="number" name="duration_minutes" min="1" value="${computedMins}" required />
          </label>
          <label class="ses-inline-field">
            <span class="muted">Comprensione (1–5)</span>
            <select name="comprehension_rating" id="ses-sum-rating">
              <option value="">—</option>
              ${[1, 2, 3, 4, 5].map((n) => `<option value="${n}">${n} / 5</option>`).join('')}
            </select>
          </label>
        </div>

        <div id="ses-sum-items-wrap">
          ${
            topics.length
              ? `<div class="ses-checklist">
                   <span class="muted">Argomenti trattati e voto di quanto ti sono venuti bene:</span>
                   <div class="ses-topics">
                     ${topics
                       .map(({ item: it, depth }) => {
                         const isGroup = it.children.length > 0
                         return `
                       <label class="ses-topic${isGroup ? ' ses-topic-group' : ''}" style="--depth:${depth}">
                         <input type="checkbox" name="item_id" value="${it.id}" data-parent="${it.parent_id || ''}" ${(active.itemIds || []).includes(it.id) ? 'checked' : ''} />
                         <span>${esc(it.title)}</span>
                         ${
                           isGroup
                             ? ''
                             : `<select class="ses-chip-rate" data-item-rating="${it.id}" aria-label="Voto per ${esc(it.title)}">
                                  <option value="">—</option>
                                  ${[1, 2, 3, 4, 5].map((n) => `<option value="${n}">${n}</option>`).join('')}
                                </select>`
                         }
                       </label>
                     `
                       })
                       .join('')}
                   </div>
                 </div>`
              : ''
          }
        </div>

        <div class="ses-checklist">
          <span class="muted">Attività svolte:</span>
          <div class="ses-chips">
            ${ACTIVITY_TYPES.map(
              (t) => `
              <label class="ses-chip">
                <input type="checkbox" name="activity_type" value="${esc(t)}" ${(active.activityTypes || []).includes(t) ? 'checked' : ''} />
                <span>${esc(t)}</span>
              </label>
            `
            ).join('')}
          </div>
        </div>

        ${
          (() => {
            const openTasks = (state.tasks || []).filter(
              (t) => !t.is_done && (!subjId || !t.subject_id || t.subject_id === subjId)
            )
            if (!openTasks.length) return ''
            return `
              <div class="ses-checklist">
                <span class="muted">Segna come completate (Cose da fare):</span>
                <div class="ses-chips">
                  ${openTasks
                    .map(
                      (t) => `
                    <label class="ses-chip">
                      <input type="checkbox" name="done_task_id" value="${t.id}" />
                      <span>${esc(t.title)}</span>
                    </label>
                  `
                    )
                    .join('')}
                </div>
              </div>
            `
          })()
        }

        <input type="text" name="difficulties" placeholder="Difficoltà incontrate (facoltativo)" />
        <input type="text" name="to_review" placeholder="Concetti da rivedere (facoltativo)" />
        <textarea name="notes" rows="2" placeholder="Annotazioni sulla sessione (facoltativo)">${esc(active.notes || '')}</textarea>

        <div class="row">
          <button type="submit" class="bento-primary-btn">Salva sessione</button>
          <button type="button" class="ghost" id="ses-back-timer">Riprendi timer</button>
          <button type="button" class="ghost" id="ses-discard">Scarta</button>
        </div>
      </form>
    </section>
  `
}

function renderSuggestionsHTML(state) {
  const suggestions = buildSuggestions(
    state.subjects,
    state.items,
    state.exams,
    state.sessions,
    state.dismissed
  )
  if (!suggestions.length) return ''

  return `
    <section class="card ses-panel">
      <div class="home-ov-head">
        <h2>Sessioni suggerite</h2>
        <span class="badge">${suggestions.length}</span>
      </div>
      <div class="ses-items-grid">
        ${suggestions
          .map(
            (s) => `
          <div class="ses-item" style="--c:${esc(s.color)}">
            <div class="ses-item-main">
              <strong>${esc(s.title)}</strong>
              <span class="muted">${esc(s.reason)}${s.itemLabels.length ? ` · ${s.itemLabels.map(esc).join(', ')}` : ''}</span>
            </div>
            <div class="row">
              <button type="button" class="bento-primary-btn" data-sug-start="${s.key}">Avvia</button>
              <button type="button" class="ghost" data-sug-plan="${s.key}">Programma</button>
              <button type="button" class="ghost" data-sug-dismiss="${s.key}" aria-label="Ignora">✕</button>
            </div>
          </div>
        `
          )
          .join('')}
      </div>
    </section>
  `
}

function renderPlannedItemHTML(s, state, isOverdue) {
  const color = s.subjects?.color || '#4f8cff'
  const topics = (s.session_items || [])
    .map((si) => si.program_items?.title)
    .filter(Boolean)
  const timeRange = [
    s.planned_start ? s.planned_start.slice(0, 5) : '',
    s.planned_end ? `–${s.planned_end.slice(0, 5)}` : '',
  ]
    .filter(Boolean)
    .join(' ')
  const when = isOverdue
    ? timeRange
    : [s.planned_date ? formatDateIT(s.planned_date) : 'Da datare', timeRange].filter(Boolean).join(' ')
  const details = [when ? esc(when) : '', topics.map(esc).join(', ')].filter(Boolean).join(' · ')

  return `
    <div class="ses-item" style="--c:${esc(color)}">
      <div class="ses-item-main">
        <div class="ses-item-top">
          <strong>${esc(s.subjects?.name || 'Sessione di studio')}</strong>
          ${isOverdue ? `<span class="badge badge-late">Scaduta il ${esc(formatDateIT(s.planned_date))}</span>` : ''}
        </div>
        ${details ? `<span class="muted">${details}</span>` : ''}
        ${s.notes ? `<small class="muted">${esc(s.notes)}</small>` : ''}
      </div>
      <div class="row">
        ${
          isOverdue
            ? `<button type="button" class="ghost" data-plan-today="${s.id}">Sposta a oggi</button>
               <button type="button" class="ghost" data-plan-cancel="${s.id}">Annulla</button>`
            : ''
        }
        <button type="button" class="bento-primary-btn" data-plan-start="${s.id}" ${state.active ? 'disabled' : ''}>Avvia</button>
        <button type="button" class="ghost" data-plan-del="${s.id}" aria-label="Elimina">✕</button>
      </div>
    </div>
  `
}

function renderPlannedHTML(state) {
  const today = todayISO()
  const planned = state.sessions
    .filter((s) => s.status === 'planned')
    .sort((a, b) => (a.planned_date || '9').localeCompare(b.planned_date || '9'))
  const overdue = planned.filter((s) => s.planned_date && s.planned_date < today)
  const upcoming = planned.filter((s) => !s.planned_date || s.planned_date >= today)

  const subjOptions = [
    `<option value="">Materia (facoltativa)</option>`,
    ...state.subjects.map(
      (s) =>
        `<option value="${s.id}" ${s.id === state.plannedSubjectId ? 'selected' : ''}>${esc(s.name)}</option>`
    ),
  ].join('')

  return `
    <section class="card ses-panel">
      <div class="home-ov-head">
        <h2>Sessioni programmate</h2>
        <div class="ses-head-badges">
          ${overdue.length ? `<span class="badge badge-late">${overdue.length} ${overdue.length === 1 ? 'scaduta' : 'scadute'}</span>` : ''}
          <span class="badge">${planned.length}</span>
        </div>
      </div>
      ${
        overdue.length
          ? `<div class="ses-overdue-box">
              <div class="home-ov-head">
                <h3 class="st-warn">Scadute</h3>
              </div>
              <div class="ses-items-grid">
                ${overdue.map((s) => renderPlannedItemHTML(s, state, true)).join('')}
              </div>
            </div>`
          : ''
      }
      ${
        upcoming.length
          ? `<div class="ses-items-grid">
              ${upcoming.map((s) => renderPlannedItemHTML(s, state, false)).join('')}
            </div>`
          : overdue.length
            ? ''
            : '<p class="muted st-empty">Nessuna sessione programmata.</p>'
      }

      <form id="ses-plan-form" class="ses-plan-form">
        <select name="subject_id" aria-label="Materia">${subjOptions}</select>
        <input type="date" name="planned_date" value="${today}" aria-label="Data" />
        <input type="time" name="planned_start" aria-label="Ora inizio" />
        <input type="time" name="planned_end" aria-label="Ora fine" />
        <input type="text" name="notes" placeholder="Obiettivo / nota (facoltativo)" aria-label="Obiettivo o nota della sessione" />
        <button type="submit" class="bento-primary-btn">+ Programma</button>
      </form>
    </section>
  `
}

function renderArchiveHTML(state) {
  const completed = state.sessions.filter((s) => s.status === 'completed')

  return `
    <section class="card ses-panel">
      <div class="home-ov-head">
        <h2>Storico sessioni</h2>
        <span class="badge">${completed.length}</span>
      </div>
      ${
        completed.length
          ? `<div class="ses-arch-grid">
              ${completed
                .map((s) => {
                  const color = s.subjects?.color || '#4f8cff'
                  const topics = (s.session_items || [])
                    .map((si) => si.program_items?.title)
                    .filter(Boolean)
                  const dateLabel = formatDateIT(s.ended_at || s.started_at || s.created_at)
                  return `
                    <details class="ses-arch" style="--c:${esc(color)}">
                      <summary>
                        <span class="dot" style="background:${esc(color)}"></span>
                        <strong>${esc(s.subjects?.name || 'Sessione libera')}</strong>
                        <span class="muted">${esc(dateLabel)}</span>
                        <span class="badge">${formatDuration(s.duration_minutes)}</span>
                        ${s.comprehension_rating ? `<span class="badge">${s.comprehension_rating}/5</span>` : ''}
                      </summary>
                      <div class="ses-arch-body">
                        ${topics.length ? `<p><strong>Argomenti:</strong> ${topics.map(esc).join(', ')}</p>` : ''}
                        ${s.activity_types?.length ? `<p><strong>Attività:</strong> ${s.activity_types.map(esc).join(', ')}</p>` : ''}
                        ${s.difficulties ? `<p><strong>Difficoltà:</strong> ${esc(s.difficulties)}</p>` : ''}
                        ${s.to_review ? `<p><strong>Da rivedere:</strong> ${esc(s.to_review)}</p>` : ''}
                        ${s.notes ? `<p><strong>Note:</strong> ${esc(s.notes)}</p>` : ''}
                        <button type="button" class="ghost day-mini-btn" data-arch-del="${s.id}">Elimina dallo storico</button>
                      </div>
                    </details>
                  `
                })
                .join('')}
            </div>`
          : '<p class="muted st-empty">Nessuna sessione completata registrata.</p>'
      }
    </section>
  `
}

function draw(status, heroStats, body, state) {
  if (state.tickTimer) {
    clearInterval(state.tickTimer)
    state.tickTimer = null
  }
  updateStatusLine(status, heroStats, state)

  const suggestionsHTML = renderSuggestionsHTML(state)

  body.innerHTML = `
    ${state.error ? `<p class="muted tt-err">${esc(state.error)}</p>` : ''}
    <div class="ses-main-split">
      <div class="bento-col ses-col-left">
        ${renderActiveSectionHTML(state)}
        ${suggestionsHTML}
      </div>
      <div class="bento-col ses-col-right">
        ${renderPlannedHTML(state)}
      </div>
    </div>
    ${renderArchiveHTML(state)}
  `

  // Live clock tick when timer is running
  if (state.active?.status === 'running') {
    state.tickTimer = setInterval(() => {
      if (!body.isConnected) {
        clearInterval(state.tickTimer)
        state.tickTimer = null
        return
      }
      const clock = body.querySelector('#ses-clock')
      if (clock) clock.textContent = formatHMS(elapsedMs(state.active))
    }, 500)
  }

  // Start guided / free
  const guidedSubject = body.querySelector('#ses-guided-subject')
  if (guidedSubject) {
    guidedSubject.addEventListener('change', () => {
      state.guidedSubjectId = guidedSubject.value
      draw(status, heroStats, body, state)
    })
  }

  body.querySelector('#ses-start-free')?.addEventListener('click', () => {
    state.active = startTimerState({ mode: 'free', subjectId: null })
    draw(status, heroStats, body, state)
  })

  body.querySelector('#ses-guided-form')?.addEventListener('submit', (e) => {
    e.preventDefault()
    const f = e.target
    const itemIds = [...f.querySelectorAll('[name="item_id"]:checked')].map((x) => x.value)
    const activityTypes = [...f.querySelectorAll('[name="activity_type"]:checked')].map((x) => x.value)
    state.active = startTimerState({
      mode: 'guided',
      subjectId: f.subject_id.value || null,
      itemIds,
      activityTypes,
    })
    draw(status, heroStats, body, state)
  })

  // Running / paused controls
  body.querySelector('#ses-pause')?.addEventListener('click', () => {
    const segs = state.active.segments
    const last = segs[segs.length - 1]
    if (last && !last.end) last.end = Date.now()
    state.active.status = 'paused'
    saveActiveTimer(state.active)
    draw(status, heroStats, body, state)
  })

  body.querySelector('#ses-resume')?.addEventListener('click', () => {
    state.active.segments.push({ start: Date.now(), end: null })
    state.active.status = 'running'
    saveActiveTimer(state.active)
    draw(status, heroStats, body, state)
  })

  body.querySelector('#ses-finish')?.addEventListener('click', () => {
    const segs = state.active.segments
    const last = segs[segs.length - 1]
    if (last && !last.end) last.end = Date.now()
    state.active.status = 'summary'
    saveActiveTimer(state.active)
    draw(status, heroStats, body, state)
  })

  body.querySelector('#ses-cancel')?.addEventListener('click', async () => {
    if (!await askConfirm('Annullare la sessione in corso?')) return
    state.active = null
    saveActiveTimer(null)
    draw(status, heroStats, body, state)
  })

  // Summary form
  const sumSubject = body.querySelector('#ses-sum-subject')
  if (sumSubject) {
    sumSubject.addEventListener('change', () => {
      state.active.subjectId = sumSubject.value || null
      state.active.itemIds = []
      saveActiveTimer(state.active)
      draw(status, heroStats, body, state)
    })
  }

  body.querySelector('#ses-back-timer')?.addEventListener('click', () => {
    state.active.segments.push({ start: Date.now(), end: null })
    state.active.status = 'running'
    saveActiveTimer(state.active)
    draw(status, heroStats, body, state)
  })

  body.querySelector('#ses-discard')?.addEventListener('click', async () => {
    if (!await askConfirm('Scartare la sessione senza salvarla?')) return
    state.active = null
    saveActiveTimer(null)
    draw(status, heroStats, body, state)
  })

  // Riepilogo: spuntare un capitolo spunta (o toglie) anche i suoi sottoargomenti
  const summaryForm = body.querySelector('#ses-summary-form')
  summaryForm?.addEventListener('change', (e) => {
    const t = e.target
    if (t.name === 'item_id') {
      const boxes = [...summaryForm.querySelectorAll('[name="item_id"]')]
      const mark = (parentId) => {
        for (const b of boxes) {
          if (b.dataset.parent !== parentId) continue
          b.checked = t.checked
          mark(b.value)
        }
      }
      mark(t.value)
    } else if (t.id === 'ses-sum-rating') {
      // Il voto della sessione fa da valore di partenza per i voti non toccati a mano
      summaryForm.querySelectorAll('[data-item-rating]').forEach((sel) => {
        if (!sel.dataset.touched) sel.value = t.value
      })
    } else if (t.dataset.itemRating) {
      t.dataset.touched = '1'
    }
  })

  summaryForm?.addEventListener('submit', async (e) => {
    e.preventDefault()
    const f = e.target
    // Il salvataggio fa diverse chiamate: il pulsante resta bloccato finché la pagina non si ridisegna
    f.querySelectorAll('[type="submit"]').forEach((b) => (b.disabled = true))
    const ratingVal = f.comprehension_rating.value ? Number(f.comprehension_rating.value) : null
    const itemRows = [...f.querySelectorAll('[name="item_id"]:checked')].map((x) => {
      const sel = f.querySelector(`[data-item-rating="${x.value}"]`)
      return { id: x.value, rating: sel?.value ? Number(sel.value) : ratingVal }
    })
    const activityTypes = [...f.querySelectorAll('[name="activity_type"]:checked')].map((x) => x.value)
    const patch = {
      subject_id: f.subject_id.value || null,
      mode: state.active.mode,
      status: 'completed',
      started_at: new Date(state.active.startedAt).toISOString(),
      ended_at: new Date().toISOString(),
      duration_minutes: Number(f.duration_minutes.value) || 1,
      activity_types: activityTypes,
      comprehension_rating: ratingVal,
      difficulties: f.difficulties.value.trim() || null,
      to_review: f.to_review.value.trim() || null,
      notes: f.notes.value.trim() || null,
    }
    try {
      if (state.active.plannedId) {
        await updateStudySession(state.active.plannedId, patch, itemRows)
      } else {
        await addStudySession(patch, itemRows)
      }
      await applySessionProgress(state.items, itemRows)
      const doneTaskIds = [...f.querySelectorAll('[name="done_task_id"]:checked')].map((x) => x.value)
      for (const taskId of doneTaskIds) {
        await updateTask(taskId, { is_done: true })
        const task = (state.tasks || []).find((t) => t.id === taskId)
        for (const sub of task?.task_subitems || []) {
          if (!sub.is_done) await updateTaskSubitem(sub.id, { is_done: true })
        }
      }
      state.active = null
      saveActiveTimer(null)
      state.error = ''
      await reloadData(state)
      draw(status, heroStats, body, state)
    } catch (err) {
      state.error = 'Errore salvataggio: ' + err.message
      draw(status, heroStats, body, state)
    }
  })

  // Suggestions
  const suggestions = buildSuggestions(
    state.subjects,
    state.items,
    state.exams,
    state.sessions,
    state.dismissed
  )
  const sugByKey = new Map(suggestions.map((s) => [s.key, s]))

  body.querySelectorAll('[data-sug-start]').forEach((btn) =>
    btn.addEventListener('click', () => {
      const s = sugByKey.get(btn.dataset.sugStart)
      if (!s) return
      state.active = startTimerState({
        mode: 'guided',
        subjectId: s.subjectId,
        itemIds: s.itemIds,
        notes: s.title,
      })
      draw(status, heroStats, body, state)
    })
  )

  body.querySelectorAll('[data-sug-plan]').forEach((btn) =>
    btn.addEventListener('click', async () => {
      const s = sugByKey.get(btn.dataset.sugPlan)
      if (!s || btn.disabled) return
      btn.disabled = true // un doppio clic creava due sessioni pianificate
      try {
        await addStudySession(
          {
            subject_id: s.subjectId,
            mode: 'guided',
            status: 'planned',
            planned_date: todayISO(),
            notes: s.title,
          },
          s.itemIds
        )
        state.dismissed.add(s.key)
        await reloadData(state)
        draw(status, heroStats, body, state)
      } catch (err) {
        state.error = 'Errore: ' + err.message
        draw(status, heroStats, body, state)
      }
    })
  )

  body.querySelectorAll('[data-sug-dismiss]').forEach((btn) =>
    btn.addEventListener('click', () => {
      state.dismissed.add(btn.dataset.sugDismiss)
      draw(status, heroStats, body, state)
    })
  )

  // Planned sessions
  body.querySelector('#ses-plan-form')?.addEventListener('submit', async (e) => {
    e.preventDefault()
    const f = e.target
    try {
      await addStudySession({
        subject_id: f.subject_id.value || null,
        mode: 'guided',
        status: 'planned',
        planned_date: f.planned_date.value || null,
        planned_start: f.planned_start.value || null,
        planned_end: f.planned_end.value || null,
        notes: f.notes.value.trim() || null,
      })
      await reloadData(state)
      draw(status, heroStats, body, state)
    } catch (err) {
      state.error = 'Errore: ' + err.message
      draw(status, heroStats, body, state)
    }
  })

  const updatePlannedSession = async (btn, id, patch) => {
    if (btn.disabled) return
    btn.closest('.row')?.querySelectorAll('button').forEach((b) => (b.disabled = true))
    try {
      await updateStudySession(id, patch)
      state.error = ''
      await reloadData(state)
      draw(status, heroStats, body, state)
    } catch (err) {
      state.error = 'Errore: ' + err.message
      draw(status, heroStats, body, state)
    }
  }

  body.querySelectorAll('[data-plan-today]').forEach((btn) =>
    btn.addEventListener('click', () =>
      updatePlannedSession(btn, btn.dataset.planToday, { planned_date: todayISO() })
    )
  )

  body.querySelectorAll('[data-plan-cancel]').forEach((btn) =>
    btn.addEventListener('click', () =>
      updatePlannedSession(btn, btn.dataset.planCancel, { status: 'cancelled' })
    )
  )

  body.querySelectorAll('[data-plan-start]').forEach((btn) =>
    btn.addEventListener('click', () => {
      const s = state.sessions.find((x) => x.id === btn.dataset.planStart)
      if (!s) return
      state.active = startTimerState({
        plannedId: s.id,
        mode: s.mode || 'guided',
        subjectId: s.subject_id,
        itemIds: (s.session_items || []).map((si) => si.program_item_id),
        notes: s.notes || '',
      })
      draw(status, heroStats, body, state)
    })
  )

  body.querySelectorAll('[data-plan-del], [data-arch-del]').forEach((btn) =>
    btn.addEventListener('click', async () => {
      const id = btn.dataset.planDel || btn.dataset.archDel
      if (!await askConfirm('Eliminare questa sessione?')) return
      try {
        await deleteStudySession(id)
        await reloadData(state)
        draw(status, heroStats, body, state)
      } catch (err) {
        state.error = 'Errore: ' + err.message
        draw(status, heroStats, body, state)
      }
    })
  )
}
