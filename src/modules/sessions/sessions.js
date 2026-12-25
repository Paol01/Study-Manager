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
} from '../../services/database.js'
import { buildTree, KINDS, leafPct, nodeProgress, pctColor, STATUSES } from '../../utils/calculations.js'
import { MESI, toISO } from '../../utils/dates.js'
import { esc } from '../../utils/html.js'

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

function saveActiveTimer(active) {
  try {
    if (active) localStorage.setItem(TIMER_KEY, JSON.stringify(active))
    else localStorage.removeItem(TIMER_KEY)
  } catch {}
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
  const datePart = String(isoOrTs).slice(0, 10)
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
      guidedItemIds: [],
      guidedPicker: createPickerState(),
      summaryPicker: createPickerState(),
      plannedSubjectId: '',
      error: '',
      tickTimer: null,
    }
    await reloadData(state)
    updateStatusLine(status, heroStats, state)
    draw(status, heroStats, body, state)
  } catch (err) {
    status.textContent = 'Errore: ' + err.message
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

function createPickerState() {
  return { open: false, query: '', collapsed: new Set() }
}

function resetPickers(state) {
  state.guidedItemIds = []
  state.guidedPicker = createPickerState()
  state.summaryPicker = createPickerState()
}

function statusLabel(id) {
  return STATUSES.find((s) => s.id === id)?.label || ''
}

function kindLabel(id) {
  return KINDS.find((k) => k.id === id)?.label || ''
}

function collectGroupIds(nodes) {
  const ids = []
  for (const n of nodes) {
    if (n.children.length) {
      ids.push(n.id, ...collectGroupIds(n.children))
    }
  }
  return ids
}

function filterTopicTree(nodes, query) {
  if (!query) return nodes
  const res = []
  for (const n of nodes) {
    const selfMatch = n.title.toLowerCase().includes(query)
    if (selfMatch) {
      res.push(n)
    } else if (n.children.length) {
      const children = filterTopicTree(n.children, query)
      if (children.length) res.push({ ...n, children })
    }
  }
  return res
}

function topicBadgeText(selectedCount, totalCount) {
  if (selectedCount > 0) return `${selectedCount} / ${totalCount}`
  return `${totalCount} argoment${totalCount === 1 ? 'o' : 'i'}`
}

function renderSelectedChipsHTML(selectedItems) {
  return selectedItems
    .map(
      (it) => `
      <span class="ses-selected-pill">
        <span>${esc(it.title)}</span>
        <button type="button" class="ses-pill-remove" data-topic-remove="${it.id}" aria-label="Rimuovi ${esc(it.title)}">×</button>
      </span>`
    )
    .join('')
}

function renderTopicRowsHTML(nodes, selectedSet, picker, hasGroups, depth = 0) {
  const query = picker.query.trim().toLowerCase()
  const filtered = filterTopicTree(nodes, query)
  if (!filtered.length) {
    return '<p class="muted ses-topic-empty">Nessun argomento trovato.</p>'
  }

  const walk = (list, level) =>
    list
      .map((n) => {
        const isGroup = n.children.length > 0
        const isCollapsed = !query && isGroup && picker.collapsed.has(n.id)
        const isChecked = selectedSet.has(n.id)
        const pct = isGroup ? nodeProgress(n) : leafPct(n)
        const toggleHTML =
          !query && isGroup
            ? `<button type="button" class="ses-tree-toggle" data-topic-group="${n.id}" aria-label="${isCollapsed ? 'Espandi' : 'Comprimi'} ${esc(n.title)}">${isCollapsed ? '▸' : '▾'}</button>`
            : hasGroups
              ? '<span class="ses-tree-spacer"></span>'
              : ''

        return `
          <div class="ses-topic-row${isGroup ? ' is-group' : ''}${isChecked ? ' is-checked' : ''}" style="--depth:${level}">
            ${toggleHTML}
            <label class="ses-topic-label">
              <input type="checkbox" data-topic-check="${n.id}" ${isChecked ? 'checked' : ''} />
              <span class="ses-topic-dot" style="--sc:${pctColor(pct)}" title="${esc(statusLabel(n.status))}"></span>
              <span class="ses-topic-title">${esc(n.title)}</span>
              ${n.kind && n.kind !== 'topic' ? `<span class="ses-topic-kind">${esc(kindLabel(n.kind))}</span>` : ''}
            </label>
          </div>
          ${isGroup && !isCollapsed ? walk(n.children, level + 1) : ''}
        `
      })
      .join('')

  return walk(filtered, depth)
}

function renderTopicPickerHTML({ scope, label, items, selectedIds, picker }) {
  if (!items.length) return ''
  const itemById = new Map(items.map((i) => [i.id, i]))
  const validSelected = [...new Set(selectedIds)].filter((id) => itemById.has(id))
  const selectedItems = validSelected.map((id) => itemById.get(id))
  const tree = buildTree(items)
  const groupIds = collectGroupIds(tree)
  const hasGroups = groupIds.length > 0
  const allCollapsed = hasGroups && groupIds.every((id) => picker.collapsed.has(id))

  return `
    <div class="ses-topic-picker" data-topic-picker="${scope}">
      <button type="button" class="ses-topic-trigger${picker.open ? ' is-open' : ''}" data-topic-trigger aria-expanded="${picker.open}">
        <span class="ses-topic-trigger-left">
          <span class="ses-topic-label-text">${esc(label)}</span>
          <span class="badge ses-topic-count${validSelected.length ? ' is-selected' : ''}" data-topic-badge>${topicBadgeText(validSelected.length, items.length)}</span>
        </span>
        <span class="ses-topic-caret" data-topic-caret>${picker.open ? 'Chiudi ▴' : 'Scegli ▾'}</span>
      </button>
      <div class="ses-selected-chips" data-topic-selected ${selectedItems.length ? '' : 'hidden'}>
        ${renderSelectedChipsHTML(selectedItems)}
      </div>
      <div class="ses-topic-drawer" data-topic-drawer ${picker.open ? '' : 'hidden'}>
        <div class="ses-topic-toolbar">
          <input type="search" class="ses-topic-search" data-topic-search value="${esc(picker.query)}" placeholder="Cerca argomento…" aria-label="Cerca argomento" />
          ${hasGroups ? `<button type="button" class="ghost ses-topic-action" data-topic-collapse-all>${allCollapsed ? 'Espandi' : 'Comprimi'}</button>` : ''}
          <button type="button" class="ghost ses-topic-action" data-topic-clear ${validSelected.length ? '' : 'hidden'}>Svuota</button>
        </div>
        <div class="ses-topic-list" data-topic-list>
          ${renderTopicRowsHTML(tree, new Set(validSelected), picker, hasGroups)}
        </div>
      </div>
    </div>
  `
}

function bindTopicPicker({ pickerEl, items, picker, getSelectedIds, setSelectedIds }) {
  if (!pickerEl || !items.length) return
  const itemById = new Map(items.map((i) => [i.id, i]))
  const tree = buildTree(items)
  const groupIds = collectGroupIds(tree)
  const hasGroups = groupIds.length > 0

  const triggerEl = pickerEl.querySelector('[data-topic-trigger]')
  const caretEl = pickerEl.querySelector('[data-topic-caret]')
  const badgeEl = pickerEl.querySelector('[data-topic-badge]')
  const selectedEl = pickerEl.querySelector('[data-topic-selected]')
  const drawerEl = pickerEl.querySelector('[data-topic-drawer]')
  const searchEl = pickerEl.querySelector('[data-topic-search]')
  const collapseAllEl = pickerEl.querySelector('[data-topic-collapse-all]')
  const clearEl = pickerEl.querySelector('[data-topic-clear]')
  const listEl = pickerEl.querySelector('[data-topic-list]')

  const syncSummary = () => {
    const valid = [...new Set(getSelectedIds())].filter((id) => itemById.has(id))
    const selectedItems = valid.map((id) => itemById.get(id))
    badgeEl.textContent = topicBadgeText(valid.length, items.length)
    badgeEl.classList.toggle('is-selected', valid.length > 0)
    selectedEl.innerHTML = renderSelectedChipsHTML(selectedItems)
    selectedEl.hidden = selectedItems.length === 0
    clearEl.hidden = valid.length === 0
  }

  const redrawRows = () => {
    const scrollTop = listEl.scrollTop
    const validSet = new Set(getSelectedIds().filter((id) => itemById.has(id)))
    listEl.innerHTML = renderTopicRowsHTML(tree, validSet, picker, hasGroups)
    listEl.scrollTop = scrollTop
    if (collapseAllEl) {
      const allCollapsed = groupIds.length > 0 && groupIds.every((id) => picker.collapsed.has(id))
      collapseAllEl.textContent = allCollapsed ? 'Espandi' : 'Comprimi'
    }
  }

  triggerEl.addEventListener('click', () => {
    picker.open = !picker.open
    drawerEl.hidden = !picker.open
    triggerEl.classList.toggle('is-open', picker.open)
    triggerEl.setAttribute('aria-expanded', String(picker.open))
    caretEl.textContent = picker.open ? 'Chiudi ▴' : 'Scegli ▾'
  })

  searchEl.addEventListener('input', () => {
    picker.query = searchEl.value
    redrawRows()
  })

  // Evita che Invio nella barra di ricerca invii il form della sessione
  searchEl.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') e.preventDefault()
  })

  listEl.addEventListener('change', (e) => {
    const cb = e.target.closest('[data-topic-check]')
    if (!cb) return
    const id = cb.dataset.topicCheck
    const next = new Set(getSelectedIds().filter((x) => itemById.has(x)))
    if (cb.checked) next.add(id)
    else next.delete(id)
    setSelectedIds([...next])
    cb.closest('.ses-topic-row')?.classList.toggle('is-checked', cb.checked)
    syncSummary()
  })

  listEl.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-topic-group]')
    if (!btn) return
    const id = btn.dataset.topicGroup
    if (picker.collapsed.has(id)) picker.collapsed.delete(id)
    else picker.collapsed.add(id)
    redrawRows()
  })

  selectedEl.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-topic-remove]')
    if (!btn) return
    const id = btn.dataset.topicRemove
    setSelectedIds(getSelectedIds().filter((x) => x !== id))
    for (const cb of listEl.querySelectorAll('[data-topic-check]')) {
      if (cb.dataset.topicCheck === id) {
        cb.checked = false
        cb.closest('.ses-topic-row')?.classList.remove('is-checked')
      }
    }
    syncSummary()
  })

  clearEl.addEventListener('click', () => {
    setSelectedIds([])
    for (const cb of listEl.querySelectorAll('[data-topic-check]')) {
      cb.checked = false
      cb.closest('.ses-topic-row')?.classList.remove('is-checked')
    }
    syncSummary()
  })

  collapseAllEl?.addEventListener('click', () => {
    const allCollapsed = groupIds.every((id) => picker.collapsed.has(id))
    picker.collapsed = allCollapsed ? new Set() : new Set(groupIds)
    redrawRows()
  })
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
    const subjItems = state.items.filter((i) => i.subject_id === state.guidedSubjectId)

    return `
      <section class="card ses-panel ses-start-card">
        <div class="home-ov-head">
          <h2>Nuova sessione</h2>
          <button type="button" class="ghost day-mini-btn" id="ses-start-free">Avvio rapido (libera)</button>
        </div>
        <form id="ses-guided-form" class="stack ses-guided-form">
          <select name="subject_id" id="ses-guided-subject" aria-label="Materia">${subjOptions}</select>
          ${renderTopicPickerHTML({
            scope: 'guided',
            label: 'Argomenti da trattare (facoltativo)',
            items: subjItems,
            selectedIds: state.guidedItemIds,
            picker: state.guidedPicker,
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
    const selectedTitles = state.items
      .filter((i) => (active.itemIds || []).includes(i.id))
      .map((i) => i.title)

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
  const subjItems = state.items.filter((i) => i.subject_id === subjId)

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
            <select name="comprehension_rating">
              <option value="">—</option>
              ${[1, 2, 3, 4, 5].map((n) => `<option value="${n}">${n} / 5</option>`).join('')}
            </select>
          </label>
        </div>

        <div id="ses-sum-items-wrap">
          ${renderTopicPickerHTML({
            scope: 'summary',
            label: 'Argomenti trattati',
            items: subjItems,
            selectedIds: active.itemIds || [],
            picker: state.summaryPicker,
          })}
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

function renderPlannedHTML(state) {
  const planned = state.sessions
    .filter((s) => s.status === 'planned')
    .sort((a, b) => (a.planned_date || '9').localeCompare(b.planned_date || '9'))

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
        <span class="badge">${planned.length}</span>
      </div>
      ${
        planned.length
          ? `<div class="ses-items-grid">
              ${planned
                .map((s) => {
                  const color = s.subjects?.color || '#4f8cff'
                  const topics = (s.session_items || [])
                    .map((si) => si.program_items?.title)
                    .filter(Boolean)
                  const when = [
                    s.planned_date ? formatDateIT(s.planned_date) : 'Da datare',
                    s.planned_start ? s.planned_start.slice(0, 5) : '',
                    s.planned_end ? `–${s.planned_end.slice(0, 5)}` : '',
                  ]
                    .filter(Boolean)
                    .join(' ')
                  return `
                    <div class="ses-item" style="--c:${esc(color)}">
                      <div class="ses-item-main">
                        <strong>${esc(s.subjects?.name || 'Sessione di studio')}</strong>
                        <span class="muted">${esc(when)}${topics.length ? ` · ${topics.map(esc).join(', ')}` : ''}</span>
                        ${s.notes ? `<small class="muted">${esc(s.notes)}</small>` : ''}
                      </div>
                      <div class="row">
                        <button type="button" class="bento-primary-btn" data-plan-start="${s.id}" ${state.active ? 'disabled' : ''}>Avvia</button>
                        <button type="button" class="ghost" data-plan-del="${s.id}" aria-label="Elimina">✕</button>
                      </div>
                    </div>
                  `
                })
                .join('')}
            </div>`
          : '<p class="muted st-empty">Nessuna sessione programmata.</p>'
      }

      <form id="ses-plan-form" class="ses-plan-form">
        <select name="subject_id" aria-label="Materia">${subjOptions}</select>
        <input type="date" name="planned_date" value="${todayISO()}" aria-label="Data" />
        <input type="time" name="planned_start" aria-label="Ora inizio" />
        <input type="time" name="planned_end" aria-label="Ora fine" />
        <input type="text" name="notes" placeholder="Obiettivo / nota (facoltativo)" />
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
      state.guidedItemIds = []
      state.guidedPicker = createPickerState()
      draw(status, heroStats, body, state)
    })
  }

  bindTopicPicker({
    pickerEl: body.querySelector('[data-topic-picker="guided"]'),
    items: state.items.filter((i) => i.subject_id === state.guidedSubjectId),
    picker: state.guidedPicker,
    getSelectedIds: () => state.guidedItemIds,
    setSelectedIds: (next) => {
      state.guidedItemIds = next
    },
  })

  body.querySelector('#ses-start-free')?.addEventListener('click', () => {
    resetPickers(state)
    state.active = startTimerState({ mode: 'free', subjectId: null })
    draw(status, heroStats, body, state)
  })

  body.querySelector('#ses-guided-form')?.addEventListener('submit', (e) => {
    e.preventDefault()
    const f = e.target
    const subjectId = f.subject_id.value || null
    const validIds = new Set(
      state.items.filter((i) => i.subject_id === subjectId).map((i) => i.id)
    )
    const itemIds = state.guidedItemIds.filter((id) => validIds.has(id))
    const activityTypes = [...f.querySelectorAll('[name="activity_type"]:checked')].map((x) => x.value)
    resetPickers(state)
    state.active = startTimerState({
      mode: 'guided',
      subjectId,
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
    state.summaryPicker = createPickerState()
    saveActiveTimer(state.active)
    draw(status, heroStats, body, state)
  })

  body.querySelector('#ses-cancel')?.addEventListener('click', () => {
    if (!confirm('Annullare la sessione in corso?')) return
    state.active = null
    resetPickers(state)
    saveActiveTimer(null)
    draw(status, heroStats, body, state)
  })

  // Summary form
  const sumSubject = body.querySelector('#ses-sum-subject')
  if (sumSubject) {
    sumSubject.addEventListener('change', () => {
      state.active.subjectId = sumSubject.value || null
      state.active.itemIds = []
      state.summaryPicker = createPickerState()
      saveActiveTimer(state.active)
      draw(status, heroStats, body, state)
    })
  }

  if (state.active?.status === 'summary') {
    const sumSubjId = state.active.subjectId || ''
    bindTopicPicker({
      pickerEl: body.querySelector('[data-topic-picker="summary"]'),
      items: state.items.filter((i) => i.subject_id === sumSubjId),
      picker: state.summaryPicker,
      getSelectedIds: () => state.active.itemIds || [],
      setSelectedIds: (next) => {
        state.active.itemIds = next
        saveActiveTimer(state.active)
      },
    })
  }

  body.querySelector('#ses-back-timer')?.addEventListener('click', () => {
    state.active.segments.push({ start: Date.now(), end: null })
    state.active.status = 'running'
    saveActiveTimer(state.active)
    draw(status, heroStats, body, state)
  })

  body.querySelector('#ses-discard')?.addEventListener('click', () => {
    if (!confirm('Scartare la sessione senza salvarla?')) return
    state.active = null
    resetPickers(state)
    saveActiveTimer(null)
    draw(status, heroStats, body, state)
  })

  body.querySelector('#ses-summary-form')?.addEventListener('submit', async (e) => {
    e.preventDefault()
    const f = e.target
    const subjectId = f.subject_id.value || null
    const validIds = new Set(
      state.items.filter((i) => i.subject_id === subjectId).map((i) => i.id)
    )
    const itemIds = (state.active.itemIds || []).filter((id) => validIds.has(id))
    const activityTypes = [...f.querySelectorAll('[name="activity_type"]:checked')].map((x) => x.value)
    const ratingVal = f.comprehension_rating.value ? Number(f.comprehension_rating.value) : null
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
        await updateStudySession(state.active.plannedId, patch, itemIds)
      } else {
        await addStudySession(patch, itemIds)
      }
      const doneTaskIds = [...f.querySelectorAll('[name="done_task_id"]:checked')].map((x) => x.value)
      for (const taskId of doneTaskIds) {
        await updateTask(taskId, { is_done: true })
        const task = (state.tasks || []).find((t) => t.id === taskId)
        for (const sub of task?.task_subitems || []) {
          if (!sub.is_done) await updateTaskSubitem(sub.id, { is_done: true })
        }
      }
      state.active = null
      resetPickers(state)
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
      resetPickers(state)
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
      if (!s) return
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

  body.querySelectorAll('[data-plan-start]').forEach((btn) =>
    btn.addEventListener('click', () => {
      const s = state.sessions.find((x) => x.id === btn.dataset.planStart)
      if (!s) return
      resetPickers(state)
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
      if (!confirm('Eliminare questa sessione?')) return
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
