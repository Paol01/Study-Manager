import {
  listAllSubjects,
  listAllProgramItems,
  listExams,
  listFixedPlanDays,
  listStudySessions,
  addStudySession,
  updateStudySession,
  deleteStudySession,
  listTasks,
  updateTask,
  updateTaskSubitem,
  updateItem,
} from '../../services/database.js'
import { buildTree, flattenTree, STATUSES } from '../../utils/calculations.js'
import { MESI, toISO, localDate } from '../../utils/dates.js'
import { esc } from '../../utils/html.js'
import { sceneData } from '../../utils/scene.js'
import { doneTime } from '../../utils/plan-done.js'
import { studiedBetween, withPlanTime } from '../../utils/study-time.js'
import { askConfirm } from '../../utils/confirm.js'
import { pullTimer } from '../../services/widget.js'
import {
  allowAlerts,
  elapsedMs,
  loadActiveTimer,
  resumeTimer,
  saveActiveTimer,
  storeActiveTimer,
  TIMER_EVENT,
} from './timer.js'
import {
  bindPractice,
  loadPlan,
  planActivities,
  planStartHTML,
  planSummaryHTML,
  planTimerText,
  practiceHTML,
  recordSession,
  removeEntries,
  sessionEntries,
  sessionFromPlan,
} from './plan-link.js'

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

// Stati da scegliere per ogni argomento trattato in una sessione
const SESSION_STATUSES = STATUSES.filter((s) => s.id !== 'not_started')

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
      plan: null, // Piano di oggi: si carica dopo il resto
      planPick: '',
      guidedSubjectId: '',
      guidedPicker: createPickerState(),
      summaryPicker: null,
      plannedSubjectId: '',
      error: '',
      tickTimer: null,
    }
    await reloadData(state)
    updateStatusLine(status, heroStats, state)
    draw(status, heroStats, body, state)

    const reloadPlan = async () => {
      // Il Piano è un di più: se non si carica le sessioni funzionano lo stesso
      state.plan = await loadPlan(state).catch((err) => {
        console.warn('Piano non caricato in Sessioni:', err.message)
        return null
      })
    }
    state.reloadPlan = reloadPlan

    const adopt = async (active) => {
      const ended = state.active && !active
      const summaryChanged =
        state.active?.status !== active?.status ||
        state.active?.subjectId !== active?.subjectId ||
        state.active?.startedAt !== active?.startedAt
      state.active = active
      storeActiveTimer(active)
      if (!active || active.status !== 'summary' || summaryChanged) state.summaryPicker = null
      if (ended) {
        await reloadData(state).catch(() => null)
        if (state.plan) await reloadPlan()
      }
      draw(status, heroStats, body, state)
    }
    // Il timer può essere stato avviato, messo in pausa o salvato da un widget
    const checkShared = async () => {
      const active = await pullTimer(() => state.active).catch(() => undefined)
      if (active !== undefined && body.isConnected) await adopt(active)
    }
    // Pause del Piano: le fa partire watchPauses(), qui si ridisegna
    const onPause = () => {
      if (!body.isConnected) window.removeEventListener(TIMER_EVENT, onPause)
      else if (state.active?.status !== 'summary') adopt(loadActiveTimer())
    }
    window.addEventListener(TIMER_EVENT, onPause)
    const onVisible = () => {
      if (!body.isConnected) document.removeEventListener('visibilitychange', onVisible)
      else if (document.visibilityState === 'visible') checkShared()
    }
    document.addEventListener('visibilitychange', onVisible)
    await checkShared()
    await reloadPlan()
    // Chi sta già compilando un modulo non se lo vede svuotare: il riquadro del Piano entra al suo posto
    if (state.plan && body.isConnected) showPlan(status, heroStats, body, state)
  } catch (err) {
    status.textContent = 'Errore: ' + err.message
  }
}

// Porta nel Programma lo stato scelto per ogni argomento (id → stato). Quelli scritti anche nel Piano
// ce l'hanno già.
async function saveStatuses(items, statuses) {
  for (const item of items) {
    const status = statuses[item.id]
    if (status && status !== item.status) await updateItem(item.id, { status, completion_pct: null })
  }
}

async function reloadData(state) {
  const [subjects, items, exams, sessions, planDays, tasks] = await Promise.all([
    listAllSubjects(),
    listAllProgramItems(),
    listExams(),
    listStudySessions(),
    listFixedPlanDays().catch(() => []),
    listTasks().catch(() => []),
  ])
  state.subjects = subjects
  state.items = items
  state.exams = exams
  state.sessions = sessions
  state.planDays = planDays
  // Anche lo studio segnato solo nel Piano conta nei minuti in cima alla pagina
  state.studied = withPlanTime(sessions, planDays, subjects).filter((s) => s.status === 'completed')
  state.tasks = tasks
  if (!state.guidedSubjectId && subjects.length) state.guidedSubjectId = subjects[0].id
  if (!state.plannedSubjectId && subjects.length) state.plannedSubjectId = subjects[0].id
}

function updateStatusLine(status, heroStats, state) {
  const completed = state.sessions.filter((s) => s.status === 'completed')
  const totalMins = state.studied.reduce((sum, s) => sum + (s.duration_minutes || 0), 0)
  const plannedCount = state.sessions.filter((s) => s.status === 'planned').length
  // La riga sotto il titolo dice quanto si è studiato negli ultimi 7 giorni: i totali sono già nella pillola
  const weekAgo = Date.now() - 7 * 24 * 60 * 60 * 1000
  const weekMins = state.studied
    .filter((s) => new Date(s.ended_at || s.started_at || s.created_at).getTime() >= weekAgo)
    .reduce((sum, s) => sum + (s.duration_minutes || 0), 0)
  status.textContent = state.studied.length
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

function startTimerState({ plannedId = null, mode = 'guided', subjectId = null, itemIds = [], activityTypes = [], notes = '', plan = null }) {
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
    ...(plan ? { plan } : {}),
  }
  saveActiveTimer(active)
  return active
}

// Argomenti di una materia nello stesso ordine del Programma, con albero e livello di rientro
function subjectTopicTree(state, subjectId) {
  const roots = buildTree(state.items.filter((i) => i.subject_id === subjectId))
  return { roots, topics: flattenTree(roots) }
}

function subjectTopics(state, subjectId) {
  return subjectTopicTree(state, subjectId).topics
}

function createPickerState(open = false) {
  return { open, query: '', collapsed: new Set() }
}

// Normalizza testo per la ricerca senza distinzione di maiuscole o accenti
function normalizeSearch(text) {
  return String(text || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim()
}

function formatTopicCount(selectedCount, totalCount) {
  if (selectedCount > 0) {
    return `${selectedCount} scelt${selectedCount === 1 ? 'o' : 'i'} su ${totalCount}`
  }
  return `${totalCount} argoment${totalCount === 1 ? 'o' : 'i'}`
}

// Calcola gli ID visibili nell'elenco senza rimuovere nodi dal DOM
function computeVisibleTopicIds(roots, normQuery, collapsed) {
  const visible = new Set()
  const walk = (list, ancestorCollapsed, ancestorMatched) => {
    let anyMatched = false
    for (const node of list) {
      const selfMatch = !normQuery || normalizeSearch(node.title).includes(normQuery)
      if (normQuery) {
        // Durante la ricerca ignora i capitoli chiusi per mostrare sempre i risultati e i loro capitoli
        const childMatched = walk(node.children, false, ancestorMatched || selfMatch)
        if (ancestorMatched || selfMatch || childMatched) {
          visible.add(node.id)
          anyMatched = true
        }
      } else {
        if (!ancestorCollapsed) visible.add(node.id)
        walk(node.children, ancestorCollapsed || collapsed.has(node.id), false)
      }
    }
    return anyMatched
  }
  walk(roots, false, false)
  return visible
}

function renderPickedTagsHTML(items) {
  return items
    .map(
      (it) => `
      <span class="ses-picked-tag">
        <span>${esc(it.title)}</span>
        <button type="button" class="ses-picked-x" data-topic-remove="${esc(it.id)}" aria-label="Togli ${esc(it.title)}">×</button>
      </span>`
    )
    .join('')
}

const statusOptions = () => SESSION_STATUSES.map((s) => `<option value="${s.id}">${s.label}</option>`).join('')

function renderTopicPickerHTML({ idPrefix, roots, topics, selectedIds, subjectColor, picker, showStatuses, hint }) {
  if (!topics.length) return ''

  const selectedSet = new Set(selectedIds || [])
  const selectedItems = topics.filter(({ item }) => selectedSet.has(item.id)).map(({ item }) => item)
  const groupIds = topics.filter(({ item }) => item.children.length > 0).map(({ item }) => item.id)
  const hasGroups = groupIds.length > 0
  const normQuery = normalizeSearch(picker.query)
  const visibleIds = computeVisibleTopicIds(roots, normQuery, picker.collapsed)
  const allCollapsed = hasGroups && groupIds.every((id) => picker.collapsed.has(id))

  return `
    <div class="ses-picker" data-topic-picker="${idPrefix}" style="--c:${esc(subjectColor || 'var(--home-accent)')}">
      <div class="ses-picker-head">
        <div class="ses-picker-title">
          <span class="ses-picker-label">Argomenti</span>
          <span class="badge ses-picker-count${selectedItems.length ? ' has-selection' : ''}" data-picker-count>${formatTopicCount(selectedItems.length, topics.length)}</span>
        </div>
        <button type="button" class="ghost ses-picker-toggle" data-picker-toggle aria-expanded="${picker.open ? 'true' : 'false'}">${picker.open ? 'Chiudi ▴' : 'Scegli ▾'}</button>
      </div>
      <div class="ses-picker-tags" data-picker-tags ${selectedItems.length ? '' : 'hidden'}>
        ${renderPickedTagsHTML(selectedItems)}
      </div>
      <div class="ses-picker-panel" data-picker-panel ${picker.open ? '' : 'hidden'}>
        ${hint ? `<span class="muted ses-picker-hint">${esc(hint)}</span>` : ''}
        <div class="ses-picker-tools">
          <input type="search" class="ses-picker-search" data-picker-search placeholder="Cerca argomento…" aria-label="Cerca argomento" value="${esc(picker.query)}" />
          <div class="ses-picker-actions">
            ${
              hasGroups
                ? `<button type="button" class="ghost ses-picker-action" data-picker-collapse-all ${normQuery ? 'disabled' : ''}>${allCollapsed ? 'Espandi tutto' : 'Comprimi tutto'}</button>`
                : ''
            }
            <button type="button" class="ghost ses-picker-action" data-picker-clear ${selectedItems.length ? '' : 'disabled'}>Togli tutte le spunte</button>
          </div>
        </div>
        <div class="ses-topics" data-picker-list>
          ${topics
            .map(({ item: it, depth }) => {
              const isGroup = it.children.length > 0
              const isCollapsed = !normQuery && isGroup && picker.collapsed.has(it.id)
              const isHidden = !visibleIds.has(it.id)
              const isChecked = selectedSet.has(it.id)
              return `
                <div class="ses-topic-row${isGroup ? ' is-group' : ''}" style="--depth:${depth}" data-topic-row="${esc(it.id)}" ${isHidden ? 'hidden' : ''}>
                  ${
                    hasGroups
                      ? isGroup
                        ? `<button type="button" class="ghost ses-topic-toggle" data-topic-toggle="${esc(it.id)}" aria-expanded="${!isCollapsed}" aria-label="${isCollapsed ? 'Apri' : 'Chiudi'} ${esc(it.title)}" ${normQuery ? 'disabled' : ''}>${isCollapsed ? '▸' : '▾'}</button>`
                        : '<span class="ses-topic-spacer" aria-hidden="true"></span>'
                      : ''
                  }
                  <label class="ses-topic${isGroup ? ' ses-topic-group' : ''}">
                    <input type="checkbox" name="item_id" value="${esc(it.id)}" ${showStatuses ? `data-parent="${esc(it.parent_id || '')}"` : ''} ${isChecked ? 'checked' : ''} />
                    <span>${esc(it.title)}</span>
                    ${
                      showStatuses && !isGroup
                        ? `<select class="ses-chip-rate" data-item-status="${esc(it.id)}" aria-label="Stato di ${esc(it.title)}">
                             <option value="">Stato…</option>
                             ${statusOptions()}
                           </select>`
                        : ''
                    }
                  </label>
                </div>
              `
            })
            .join('')}
        </div>
        <p class="muted ses-picker-empty" data-picker-empty ${visibleIds.size ? 'hidden' : ''}>Nessun argomento trovato.</p>
      </div>
    </div>
  `
}

// Quando si è fermato il timer: chi compila il riepilogo più tardi ha smesso allora
const stoppedAt = (active) => active.segments?.at(-1)?.end || Date.now()
const dayMinutes = (time) => new Date(time).getHours() * 60 + new Date(time).getMinutes()
const dayClock = (time) => new Date(time).toTimeString().slice(0, 5)
const fieldMinutes = ({ value }) => (value ? Number(value.slice(0, 2)) * 60 + Number(value.slice(3, 5)) : null)

// Orario della sessione: { startedAt, endedAt } oppure { problem }. Finché non si cambia è quello del timer.
// Con più minuti di quelli del timer (scritti a mano) comincia prima.
function sessionTime(form, active) {
  const minutes = Number(form.duration_minutes.value) || 1
  const stopped = stoppedAt(active)
  const isTimer = form.from.value === dayClock(active.startedAt) && form.to.value === dayClock(stopped)
  if (isTimer) return { startedAt: Math.min(active.startedAt, stopped - minutes * 60000), endedAt: stopped }
  const midnight = new Date(stopped).setHours(0, 0, 0, 0)
  const latest = localDate(new Date(stopped)) === todayISO() ? dayMinutes(Date.now()) + 1 : 24 * 60
  const time = doneTime({ from: fieldMinutes(form.from), to: fieldMinutes(form.to), minutes, latest })
  if (time.problem) return time
  if (time.end === undefined) return { problem: 'Scrivi a che ora hai studiato.' }
  return { startedAt: midnight + time.start * 60000, endedAt: midnight + time.end * 60000 }
}

// Quello che si è scelto nel riepilogo. statuses: id → stato; missing: i campi dello stato ancora vuoti.
function readSummary(form) {
  const itemIds = [...form.querySelectorAll('[name="item_id"]:checked')].map((x) => x.value)
  const selects = [...form.querySelectorAll('[data-item-status]')].filter((sel) => itemIds.includes(sel.dataset.itemStatus))
  const noteId = form.querySelector('[name="practice_note"]')?.value
  const keys = [...form.querySelectorAll('[name="practice_topic"]:checked')].map((x) => x.value)
  return {
    itemIds,
    statuses: Object.fromEntries(selects.map((sel) => [sel.dataset.itemStatus, sel.value])),
    missing: selects.filter((sel) => !sel.value),
    practice: noteId ? { noteId, keys } : null,
  }
}

// Avviso se in quell'orario risulta già dello studio: contando anche questa le ore sarebbero doppie
function clashText(state, { startedAt, endedAt }, minutes) {
  const day = localDate(new Date(endedAt))
  const midnight = new Date(`${day}T00:00:00`).getTime()
  const start = Math.max(0, (startedAt - midnight) / 60000)
  const rows = state.studied.filter((s) => s.id !== state.active.plannedId)
  const found = studiedBetween(rows, day, start, (endedAt - midnight) / 60000)
  if (!found.length) return ''
  const clock = (m) => `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(Math.floor(m % 60)).padStart(2, '0')}`
  const list = found.map(({ row, start: from, end }) => `${row.subjects?.name || 'studio'} ${clock(Math.max(0, from))}–${clock(end)} (${formatDuration(row.duration_minutes)})`)
  return `In quell’orario hai già segnato: ${list.join(', ')}. Se sono le stesse ore, conterebbero due volte: torna indietro, scarta questa sessione e aggiungi nel Piano gli argomenti che mancano. Se sono altre ${formatDuration(minutes)}, correggi l’orario o salvale lo stesso.`
}

function showSummaryError(form, text) {
  const line = form.querySelector('#ses-sum-error')
  line.textContent = text
  line.hidden = !text
}

function guardSearchEnterSubmit(form) {
  if (!form) return () => false
  let allowSubmit = false
  form.addEventListener('pointerdown', (e) => {
    allowSubmit = Boolean(e.target.closest('[type="submit"]'))
  })
  form.addEventListener('focusin', (e) => {
    if (e.target.matches('[data-picker-search]')) allowSubmit = false
  })
  form.addEventListener('input', (e) => {
    if (e.target.matches('[data-picker-search]')) allowSubmit = false
  })
  return () => {
    const blocked = Boolean(document.activeElement?.matches('[data-picker-search]')) && !allowSubmit
    allowSubmit = false
    return blocked
  }
}

function bindTopicPicker({ pickerEl, roots, topics, picker }) {
  if (!pickerEl) return null

  const toggleBtn = pickerEl.querySelector('[data-picker-toggle]')
  const countEl = pickerEl.querySelector('[data-picker-count]')
  const tagsEl = pickerEl.querySelector('[data-picker-tags]')
  const panelEl = pickerEl.querySelector('[data-picker-panel]')
  const searchEl = pickerEl.querySelector('[data-picker-search]')
  const collapseAllBtn = pickerEl.querySelector('[data-picker-collapse-all]')
  const clearBtn = pickerEl.querySelector('[data-picker-clear]')
  const emptyEl = pickerEl.querySelector('[data-picker-empty]')
  const rowsById = new Map(
    [...pickerEl.querySelectorAll('[data-topic-row]')].map((el) => [el.dataset.topicRow, el])
  )
  const toggleById = new Map(
    [...pickerEl.querySelectorAll('[data-topic-toggle]')].map((el) => [el.dataset.topicToggle, el])
  )
  const boxes = [...pickerEl.querySelectorAll('input[name="item_id"]')]
  const itemById = new Map(topics.map(({ item }) => [item.id, item]))
  const groupIds = topics.filter(({ item }) => item.children.length > 0).map(({ item }) => item.id)

  const syncSelection = () => {
    const selectedItems = boxes.filter((b) => b.checked).map((b) => itemById.get(b.value)).filter(Boolean)
    countEl.textContent = formatTopicCount(selectedItems.length, topics.length)
    countEl.classList.toggle('has-selection', selectedItems.length > 0)
    tagsEl.innerHTML = renderPickedTagsHTML(selectedItems)
    tagsEl.hidden = selectedItems.length === 0
    clearBtn.disabled = selectedItems.length === 0
  }

  const syncTreeVisibility = () => {
    const normQuery = normalizeSearch(picker.query)
    const visibleIds = computeVisibleTopicIds(roots, normQuery, picker.collapsed)
    for (const [id, row] of rowsById) {
      row.hidden = !visibleIds.has(id)
    }
    for (const [id, btn] of toggleById) {
      const isCollapsed = !normQuery && picker.collapsed.has(id)
      const title = itemById.get(id)?.title || ''
      btn.textContent = isCollapsed ? '▸' : '▾'
      btn.setAttribute('aria-expanded', String(!isCollapsed))
      btn.setAttribute('aria-label', `${isCollapsed ? 'Apri' : 'Chiudi'} ${title}`)
      btn.disabled = Boolean(normQuery)
    }
    if (collapseAllBtn) {
      const allCollapsed = groupIds.length > 0 && groupIds.every((id) => picker.collapsed.has(id))
      collapseAllBtn.textContent = allCollapsed ? 'Espandi tutto' : 'Comprimi tutto'
      collapseAllBtn.disabled = Boolean(normQuery)
    }
    emptyEl.hidden = visibleIds.size > 0
  }

  toggleBtn.addEventListener('click', () => {
    picker.open = !picker.open
    panelEl.hidden = !picker.open
    toggleBtn.textContent = picker.open ? 'Chiudi ▴' : 'Scegli ▾'
    toggleBtn.setAttribute('aria-expanded', String(picker.open))
  })

  const blockEnterSubmit = (e) => {
    if (e.key === 'Enter' || e.code === 'Enter' || e.code === 'NumpadEnter' || e.keyCode === 13 || e.which === 13) {
      e.preventDefault()
      e.stopPropagation()
    }
  }
  searchEl.addEventListener('keydown', blockEnterSubmit)
  searchEl.addEventListener('keypress', blockEnterSubmit)

  searchEl.addEventListener('input', () => {
    picker.query = searchEl.value
    syncTreeVisibility()
  })

  pickerEl.addEventListener('click', (e) => {
    const removeBtn = e.target.closest('[data-topic-remove]')
    if (removeBtn) {
      const cb = boxes.find((b) => b.value === removeBtn.dataset.topicRemove)
      if (cb && cb.checked) {
        cb.checked = false
        cb.dispatchEvent(new Event('change', { bubbles: true }))
      }
      return
    }
    const groupBtn = e.target.closest('[data-topic-toggle]')
    if (groupBtn && !normalizeSearch(picker.query)) {
      const id = groupBtn.dataset.topicToggle
      if (picker.collapsed.has(id)) picker.collapsed.delete(id)
      else picker.collapsed.add(id)
      syncTreeVisibility()
    }
  })

  collapseAllBtn?.addEventListener('click', () => {
    if (normalizeSearch(picker.query)) return
    const allCollapsed = groupIds.length > 0 && groupIds.every((id) => picker.collapsed.has(id))
    if (allCollapsed) picker.collapsed.clear()
    else groupIds.forEach((id) => picker.collapsed.add(id))
    syncTreeVisibility()
  })

  clearBtn.addEventListener('click', () => {
    for (const b of boxes) b.checked = false
    syncSelection()
  })

  // Apre l'elenco e mostra le righe con uno stato ancora da scegliere
  const reveal = (selects) => {
    if (!picker.open) toggleBtn.click()
    picker.query = searchEl.value = ''
    picker.collapsed.clear()
    syncTreeVisibility()
    selects.forEach((sel) => sel.setAttribute('aria-invalid', 'true'))
    selects[0].focus()
  }

  return { syncSelection, reveal }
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
    const guidedSubj = state.subjects.find((s) => s.id === state.guidedSubjectId)
    const { roots, topics } = subjectTopicTree(state, state.guidedSubjectId)

    return `
      <section class="card ses-panel ses-start-card">
        <div class="home-ov-head">
          <h2>Nuova sessione</h2>
          <button type="button" class="ghost day-mini-btn" id="ses-start-free">Avvio rapido (libera)</button>
        </div>
        <div id="ses-plan-slot">${planStartHTML(state.plan, state.planPick)}</div>
        <form id="ses-guided-form" class="stack ses-guided-form">
          <select name="subject_id" id="ses-guided-subject" aria-label="Materia">${subjOptions}</select>
          ${renderTopicPickerHTML({
            idPrefix: 'guided',
            roots,
            topics,
            selectedIds: [],
            subjectColor: guidedSubj?.color,
            picker: state.guidedPicker,
            showRatings: false,
            hint: 'Argomenti da trattare (facoltativo):',
          })}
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
        ${active.plan ? `<p class="ses-plan-line"><strong>${esc(active.plan.title)}</strong><span id="ses-plan-text">${esc(planTimerText(active))}</span></p>` : ''}
        <div class="row ses-timer-actions">
          ${
            isRunning
              ? `<button type="button" id="ses-pause">Pausa</button>`
              : `<button type="button" id="ses-resume">Riprendi</button>`
          }
          ${!isRunning && active.plan?.rest?.late ? '<button type="button" class="ghost" id="ses-kept-going">Ho continuato a studiare</button>' : ''}
          <button type="button" class="ghost" id="ses-finish">Termina</button>
          <button type="button" class="ghost" id="ses-cancel">Annulla</button>
        </div>
      </section>
    `
  }

  // active.status === 'summary'
  const computedMins = Math.max(1, Math.round(elapsedMs(active) / 60000))
  const subjId = active.subjectId || ''
  const { roots, topics } = subjectTopicTree(state, subjId)
  const selectedIds = active.itemIds || []
  if (!state.summaryPicker) {
    const topicIds = new Set(topics.map(({ item }) => item.id))
    const hasPreselected = selectedIds.some((id) => topicIds.has(id))
    state.summaryPicker = createPickerState(hasPreselected)
  }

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
          ${
            topics.length
              ? `<label class="ses-inline-field">
            <span class="muted">Stato per tutti gli argomenti</span>
            <select id="ses-sum-status"><option value="">Uno per uno</option>${statusOptions()}</select>
          </label>`
              : ''
          }
        </div>

        <div class="row ses-times">
          <label class="ses-inline-field"><span class="muted">Dalle</span><input type="time" name="from" value="${dayClock(active.startedAt)}" /></label>
          <label class="ses-inline-field"><span class="muted">alle</span><input type="time" name="to" value="${dayClock(stoppedAt(active))}" /></label>
        </div>

        <div id="ses-sum-items-wrap">
          ${renderTopicPickerHTML({
            idPrefix: 'summary',
            roots,
            topics,
            selectedIds,
            subjectColor: subj?.color,
            picker: state.summaryPicker,
            showStatuses: true,
            hint: 'Spunta gli argomenti trattati e scegli a che punto sono: Programma e Piano si aggiornano da soli.',
          })}
        </div>

        <div id="ses-practice-slot">${practiceHTML(active, state.plan)}</div>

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

        <div id="ses-plan-marks">${planSummaryHTML(active, state.plan)}</div>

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

        <p class="tt-err" id="ses-sum-error" role="alert" hidden></p>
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

// Mette il Piano nella pagina già disegnata
function showPlan(status, heroStats, body, state) {
  const slot = body.querySelector('#ses-plan-slot')
  if (slot) {
    slot.innerHTML = planStartHTML(state.plan, state.planPick)
    bindPlanStart(status, heroStats, body, state)
  }
  const marks = body.querySelector('#ses-plan-marks')
  if (marks) marks.innerHTML = planSummaryHTML(state.active, state.plan)
  const practice = body.querySelector('#ses-practice-slot')
  if (practice) {
    practice.innerHTML = practiceHTML(state.active, state.plan)
    bindPractice(practice, state.plan)
  }
}

function bindPlanStart(status, heroStats, body, state) {
  body.querySelector('#ses-plan-pick')?.addEventListener('change', (e) => {
    state.planPick = e.target.value
    showPlan(status, heroStats, body, state)
    body.querySelector('#ses-plan-pick').focus()
  })
  body.querySelector('#ses-plan-go')?.addEventListener('click', () => {
    const activity = planActivities(state.plan).find((a) => a.key === body.querySelector('#ses-plan-pick').value)
    if (!activity) return
    allowAlerts()
    state.planPick = ''
    state.guidedPicker = createPickerState()
    state.summaryPicker = null
    state.active = startTimerState(sessionFromPlan(state.plan, activity))
    draw(status, heroStats, body, state)
  })
}

function draw(status, heroStats, body, state) {
  if (state.tickTimer) {
    clearInterval(state.tickTimer)
    state.tickTimer = null
  }
  updateStatusLine(status, heroStats, state)
  sceneData('sessioni', state)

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

  bindPlanStart(status, heroStats, body, state)

  // Live clock tick when timer is running (o durante una pausa del Piano)
  if (state.active?.status === 'running' || (state.active?.status === 'paused' && state.active.plan?.rest?.until)) {
    state.tickTimer = setInterval(() => {
      if (!body.isConnected) {
        clearInterval(state.tickTimer)
        state.tickTimer = null
        return
      }
      const clock = body.querySelector('#ses-clock')
      if (clock) clock.textContent = formatHMS(elapsedMs(state.active))
      const planText = body.querySelector('#ses-plan-text')
      if (planText) planText.textContent = planTimerText(state.active)
    }, 500)
  }

  // Start guided / free
  const guidedSubject = body.querySelector('#ses-guided-subject')
  if (guidedSubject) {
    guidedSubject.addEventListener('change', () => {
      state.guidedSubjectId = guidedSubject.value
      state.guidedPicker = createPickerState()
      draw(status, heroStats, body, state)
    })
  }

  const guidedTree = subjectTopicTree(state, state.guidedSubjectId)
  const guidedPickerAPI = bindTopicPicker({
    pickerEl: body.querySelector('[data-topic-picker="guided"]'),
    roots: guidedTree.roots,
    topics: guidedTree.topics,
    picker: state.guidedPicker,
  })
  const guidedForm = body.querySelector('#ses-guided-form')
  const isGuidedSearchBlocked = guardSearchEnterSubmit(guidedForm)
  guidedForm?.addEventListener('change', (e) => {
    if (e.target.name === 'item_id') guidedPickerAPI?.syncSelection()
  })

  body.querySelector('#ses-start-free')?.addEventListener('click', () => {
    state.guidedPicker = createPickerState()
    state.summaryPicker = null
    state.active = startTimerState({ mode: 'free', subjectId: null })
    draw(status, heroStats, body, state)
  })

  guidedForm?.addEventListener('submit', (e) => {
    e.preventDefault()
    if (isGuidedSearchBlocked()) return
    const f = e.target
    const itemIds = [...f.querySelectorAll('[name="item_id"]:checked')].map((x) => x.value)
    const activityTypes = [...f.querySelectorAll('[name="activity_type"]:checked')].map((x) => x.value)
    state.guidedPicker = createPickerState()
    state.summaryPicker = null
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
    allowAlerts()
    resumeTimer(state.active)
    saveActiveTimer(state.active)
    draw(status, heroStats, body, state)
  })

  // La pausa è scattata a sito chiuso, ma si stava ancora studiando: quel tempo conta
  body.querySelector('#ses-kept-going')?.addEventListener('click', () => {
    allowAlerts()
    resumeTimer(state.active, state.active.plan.rest.at)
    saveActiveTimer(state.active)
    draw(status, heroStats, body, state)
  })

  body.querySelector('#ses-finish')?.addEventListener('click', () => {
    const segs = state.active.segments
    const last = segs[segs.length - 1]
    if (last && !last.end) last.end = Date.now()
    state.active.status = 'summary'
    state.summaryPicker = null
    saveActiveTimer(state.active)
    draw(status, heroStats, body, state)
  })

  body.querySelector('#ses-cancel')?.addEventListener('click', async () => {
    if (!await askConfirm('Annullare la sessione in corso?')) return
    state.active = null
    state.summaryPicker = null
    saveActiveTimer(null)
    draw(status, heroStats, body, state)
  })

  // Summary form
  const sumSubject = body.querySelector('#ses-sum-subject')
  if (sumSubject) {
    sumSubject.addEventListener('change', () => {
      state.active.subjectId = sumSubject.value || null
      state.active.itemIds = []
      state.summaryPicker = null
      saveActiveTimer(state.active)
      draw(status, heroStats, body, state)
    })
  }

  body.querySelector('#ses-back-timer')?.addEventListener('click', () => {
    resumeTimer(state.active)
    state.summaryPicker = null
    saveActiveTimer(state.active)
    draw(status, heroStats, body, state)
  })

  body.querySelector('#ses-discard')?.addEventListener('click', async () => {
    if (!await askConfirm('Scartare la sessione senza salvarla?')) return
    state.active = null
    state.summaryPicker = null
    saveActiveTimer(null)
    draw(status, heroStats, body, state)
  })

  const summaryTree = state.active?.status === 'summary'
    ? subjectTopicTree(state, state.active.subjectId || '')
    : { roots: [], topics: [] }
  const summaryPickerAPI = state.active?.status === 'summary'
    ? bindTopicPicker({
        pickerEl: body.querySelector('[data-topic-picker="summary"]'),
        roots: summaryTree.roots,
        topics: summaryTree.topics,
        picker: state.summaryPicker,
      })
    : null

  // Riepilogo: spuntare un capitolo spunta (o toglie) anche i suoi sottoargomenti
  const summaryForm = body.querySelector('#ses-summary-form')
  const isSummarySearchBlocked = guardSearchEnterSubmit(summaryForm)
  if (summaryForm && state.plan) bindPractice(summaryForm, state.plan)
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
      summaryPickerAPI?.syncSelection()
    } else if (t.id === 'ses-sum-status') {
      // Vale per tutti, tranne quelli già scelti a mano
      summaryForm.querySelectorAll('[data-item-status]').forEach((sel) => {
        if (!sel.dataset.touched) sel.value = t.value
        if (sel.value) sel.removeAttribute('aria-invalid')
      })
    } else if (t.name === 'from' || t.name === 'to') {
      // La durata segue l'orario; con delle pause si abbassa a mano
      const span = fieldMinutes(summaryForm.to) - fieldMinutes(summaryForm.from)
      if (summaryForm.from.value && span > 0) summaryForm.duration_minutes.value = span
    } else if (t.dataset.itemStatus) {
      t.dataset.touched = '1'
      t.removeAttribute('aria-invalid')
    }
  })

  summaryForm?.addEventListener('submit', async (e) => {
    e.preventDefault()
    if (isSummarySearchBlocked()) return
    const f = e.target
    const summary = readSummary(f)
    const time = sessionTime(f, state.active)
    const problem = summary.missing.length
      ? `Scegli lo stato di: ${summary.missing.map((sel) => state.items.find((i) => i.id === sel.dataset.itemStatus)?.title).join(', ')}.`
      : summary.practice && f.querySelector('[name="practice_topic"]') && !summary.practice.keys.length
        ? 'Scegli quali esercizi o domande hai fatto.'
        : time.problem || ''
    showSummaryError(f, problem)
    if (summary.missing.length) summaryPickerAPI?.reveal(summary.missing)
    if (problem) return
    const planIds = [...f.querySelectorAll('[name="plan_item_id"]:checked')].map((x) => x.value)
    if (!summary.itemIds.length && !summary.practice && !planIds.length) {
      const text = 'Non hai scelto cosa hai studiato: conteranno solo i minuti, e Programma e Piano resteranno come sono.'
      if (!(await askConfirm(text, { ok: 'Salva lo stesso', cancel: 'Torna indietro' }))) return
    }
    const clash = clashText(state, time, Number(f.duration_minutes.value) || 1)
    if (clash && !(await askConfirm(clash, { ok: 'Sono ore in più', cancel: 'Torna indietro' }))) return
    // Il salvataggio fa diverse chiamate: il pulsante resta bloccato finché la pagina non si ridisegna
    const buttons = f.querySelectorAll('button')
    buttons.forEach((b) => (b.disabled = true))
    const ratingVal = f.comprehension_rating.value ? Number(f.comprehension_rating.value) : null
    const activityTypes = [...f.querySelectorAll('[name="activity_type"]:checked')].map((x) => x.value)
    const patch = {
      subject_id: f.subject_id.value || null,
      mode: state.active.mode,
      status: 'completed',
      started_at: new Date(time.startedAt).toISOString(),
      ended_at: new Date(time.endedAt).toISOString(),
      duration_minutes: Number(f.duration_minutes.value) || 1,
      activity_types: activityTypes,
      comprehension_rating: ratingVal,
      difficulties: f.difficulties.value.trim() || null,
      to_review: f.to_review.value.trim() || null,
      notes: f.notes.value.trim() || null,
    }
    try {
      if (state.active.plannedId) {
        await updateStudySession(state.active.plannedId, patch, summary.itemIds)
      } else {
        const created = await addStudySession(patch, summary.itemIds)
        // Se un passaggio dopo non riesce, riprovando si aggiorna questa invece di aggiungerne un'altra
        state.active.plannedId = created.id
        storeActiveTimer(state.active)
      }
      if (!state.plan || state.plan.today !== todayISO()) await state.reloadPlan?.()
      if (state.plan) {
        const session = {
          id: state.active.plannedId,
          subjectId: patch.subject_id,
          startedAt: patch.started_at,
          endedAt: patch.ended_at,
          minutes: patch.duration_minutes,
        }
        await recordSession(state.plan, state.active, { session, itemIds: planIds, statuses: summary.statuses, practice: summary.practice })
      }
      // Dopo il Piano: una voce spuntata porta gli argomenti alla fase dopo, ma vale lo stato scelto qui
      await saveStatuses(state.items, summary.statuses)
      const doneTaskIds = [...f.querySelectorAll('[name="done_task_id"]:checked')].map((x) => x.value)
      for (const taskId of doneTaskIds) {
        await updateTask(taskId, { is_done: true })
        const task = (state.tasks || []).find((t) => t.id === taskId)
        for (const sub of task?.task_subitems || []) {
          if (!sub.is_done) await updateTaskSubitem(sub.id, { is_done: true })
        }
      }
      state.active = null
      state.summaryPicker = null
      saveActiveTimer(null)
      state.error = ''
      await reloadData(state)
      if (state.plan) await state.reloadPlan()
      draw(status, heroStats, body, state)
    } catch (err) {
      // Il modulo resta com'è: gli stati scelti non vanno persi
      showSummaryError(f, `Errore salvataggio: ${err.message}. Riprova.`)
      buttons.forEach((b) => (b.disabled = false))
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
      state.guidedPicker = createPickerState()
      state.summaryPicker = null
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
      state.guidedPicker = createPickerState()
      state.summaryPicker = null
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
      const entries = sessionEntries(state.planDays, id)
      const also = entries.length ? ' Quello che ha segnato nel Piano torna da fare.' : ''
      if (!await askConfirm(`Eliminare questa sessione?${also}`)) return
      try {
        if (entries.length) {
          await state.reloadPlan?.()
          if (state.plan) await removeEntries(state.plan, entries)
        }
        await deleteStudySession(id)
        await reloadData(state)
        if (entries.length) await state.reloadPlan?.()
        draw(status, heroStats, body, state)
      } catch (err) {
        state.error = 'Errore: ' + err.message
        draw(status, heroStats, body, state)
      }
    })
  )
}
