import { supabase } from '../../config/supabase.js'
import { signOut } from '../../services/auth.js'
import {
  getCurrentYear,
  listSemesters,
  listAllSubjects,
  listAllProgramItems,
  listExams,
  listStudySessions,
  listTasks,
  updateTask,
  updateTaskSubitem,
  listReviews,
  listAnnotations,
  addAnnotation,
  updateAnnotation,
  deleteAnnotation,
  listCalendarEvents,
  addCalendarEvent,
  updateCalendarEvent,
  deleteCalendarEvent,
  listAllTimetableBlocks,
  listDailyActivities,
  listDailyActivityLogs,
  setDailyActivityLog,
  getProfile,
} from '../../services/database.js'
import { isActivityScheduledOn, buildLogMap, isLogDone } from '../../utils/daily.js'
import { buildTree, subjectProgress } from '../../utils/calculations.js'
import { MESI, toISO } from '../../utils/dates.js'
import { esc } from '../../utils/html.js'
import {
  ANN_KINDS,
  createAnnotationDraft,
  annotationEditFormHTML,
  bindAnnotationEditForm,
} from '../../utils/annotations.js'
import { renderCalendar } from '../calendar/calendar.js'

const SECTIONS = [
  { id: 'orario', label: 'Orario', color: '#a8c8f0' },
  { id: 'programma', label: 'Programma', color: '#e0a0dc' },
  { id: 'sessioni', label: 'Sessioni', color: '#b4b4b4' },
  { id: 'cose-da-fare', label: 'Cose da fare', color: '#9fe3b4' },
  { id: 'ripassi', label: 'Ripassi', color: '#f7a6a6' },
  { id: 'esami', label: 'Esami', color: '#f4c6aa' },
  { id: 'annotazioni', label: 'Annotazioni', color: '#b8d8f8' },
  { id: 'statistiche', label: 'Statistiche', color: '#fbfb9c' },
]

const PERIOD_PALETTE = ['#c5c9d3', '#5fd0d0', '#4f8cff', '#e0a0dc', '#ffa545', '#7fd6a0', '#ff7b7b', '#ffd23f']

const WEEKDAYS_IT = ['domenica', 'lunedì', 'martedì', 'mercoledì', 'giovedì', 'venerdì', 'sabato']

function todayISO() {
  const d = new Date()
  return toISO(d.getFullYear(), d.getMonth(), d.getDate())
}

function formatDateLong(iso) {
  const [y, m, d] = iso.split('-').map(Number)
  const dt = new Date(y, m - 1, d, 12, 0, 0)
  return `${WEEKDAYS_IT[dt.getDay()]} ${d} ${MESI[m - 1].toLowerCase()} ${y}`
}

function formatDateShort(iso) {
  if (!iso) return ''
  const [y, m, d] = iso.slice(0, 10).split('-').map(Number)
  if (!y || !m || !d) return iso
  return `${d} ${MESI[m - 1].slice(0, 3).toLowerCase()}`
}

function fromMinutes(total) {
  return `${String(Math.floor(total / 60)).padStart(2, '0')}:${String(total % 60).padStart(2, '0')}`
}

function formatHours(mins) {
  if (!mins) return '0 h'
  const h = mins / 60
  return h >= 10 ? `${Math.round(h)} h` : `${h.toFixed(1).replace(/\.0$/, '')} h`
}

function defaultEventColor(kind) {
  return kind === 'holiday' ? '#c5c9d3' : '#5fd0d0'
}

function parseEventMeta(ev) {
  const raw = ev.notes || ''
  const m = raw.match(/^\[color:(#[0-9a-f]{6})\]\s*(.*)$/is)
  if (m) {
    return {
      ...ev,
      color: m[1].toLowerCase(),
      noteText: m[2].trim(),
    }
  }
  return {
    ...ev,
    color: defaultEventColor(ev.kind),
    noteText: raw.trim(),
  }
}

function encodeEventNotes(color, noteText) {
  const cleanColor = /^#[0-9a-f]{6}$/i.test(color || '') ? color.toLowerCase() : '#5fd0d0'
  const cleanNote = String(noteText || '').trim()
  return cleanNote ? `[color:${cleanColor}] ${cleanNote}` : `[color:${cleanColor}]`
}

function shiftISO(iso, deltaDays) {
  const [y, m, d] = iso.split('-').map(Number)
  const dt = new Date(y, m - 1, d + deltaDays, 12, 0, 0)
  return toISO(dt.getFullYear(), dt.getMonth(), dt.getDate())
}

function samePeriodGroup(a, b) {
  return (
    a.kind === b.kind &&
    (a.title || '').trim().toLowerCase() === (b.title || '').trim().toLowerCase() &&
    (a.color || '').toLowerCase() === (b.color || '').toLowerCase()
  )
}

function periodsTouchOrOverlap(aStart, aEnd, bStart, bEnd) {
  return aStart <= shiftISO(bEnd, 1) && aEnd >= shiftISO(bStart, -1)
}

function hasMergeablePeriods(events) {
  for (let i = 0; i < events.length; i++) {
    for (let j = i + 1; j < events.length; j++) {
      if (
        samePeriodGroup(events[i], events[j]) &&
        periodsTouchOrOverlap(
          events[i].start_date,
          events[i].end_date,
          events[j].start_date,
          events[j].end_date
        )
      ) {
        return true
      }
    }
  }
  return false
}

async function saveOrMergePeriod(state, { id = null, title, kind, start_date, end_date, color, noteText = '' }) {
  const cleanTitle = (title || '').trim() || (kind === 'holiday' ? 'Vacanza' : 'Periodo')
  const candidate = { id, title: cleanTitle, kind, start_date, end_date, color, noteText }

  // Assorbe eventuali periodi adiacenti/sovrapposti dello stesso gruppo (stesso nome, tipo e colore)
  let mergedStart = start_date
  let mergedEnd = end_date
  let mergedNote = (noteText || '').trim()
  const absorbed = []

  let changed = true
  while (changed) {
    changed = false
    for (const ev of state.events) {
      if (ev.id === id || absorbed.some((a) => a.id === ev.id)) continue
      if (
        samePeriodGroup(candidate, ev) &&
        periodsTouchOrOverlap(mergedStart, mergedEnd, ev.start_date, ev.end_date)
      ) {
        if (ev.start_date < mergedStart) mergedStart = ev.start_date
        if (ev.end_date > mergedEnd) mergedEnd = ev.end_date
        if (!mergedNote && ev.noteText) mergedNote = ev.noteText
        absorbed.push(ev)
        changed = true
      }
    }
  }

  const payload = {
    title: cleanTitle,
    kind,
    start_date: mergedStart,
    end_date: mergedEnd,
    notes: encodeEventNotes(color, mergedNote),
  }

  if (id) {
    await updateCalendarEvent(id, payload)
    for (const o of absorbed) await deleteCalendarEvent(o.id)
  } else if (absorbed.length) {
    const keeper = absorbed[0]
    await updateCalendarEvent(keeper.id, payload)
    for (const o of absorbed.slice(1)) await deleteCalendarEvent(o.id)
  } else {
    await addCalendarEvent(payload)
  }
}

async function mergeAllAdjacentPeriods(events) {
  const sorted = [...events].sort((a, b) => a.start_date.localeCompare(b.start_date))
  const groups = []
  for (const ev of sorted) {
    const target = groups.find(
      (g) => samePeriodGroup(g, ev) && periodsTouchOrOverlap(g.start_date, g.end_date, ev.start_date, ev.end_date)
    )
    if (target) {
      if (ev.start_date < target.start_date) target.start_date = ev.start_date
      if (ev.end_date > target.end_date) target.end_date = ev.end_date
      if (!target.noteText && ev.noteText) target.noteText = ev.noteText
      target.absorbed.push(ev)
    } else {
      groups.push({ ...ev, absorbed: [] })
    }
  }

  for (const g of groups) {
    if (!g.absorbed.length) continue
    await updateCalendarEvent(g.id, {
      start_date: g.start_date,
      end_date: g.end_date,
      notes: encodeEventNotes(g.color, g.noteText),
    })
    for (const o of g.absorbed) await deleteCalendarEvent(o.id)
  }
}

const THEMES = [
  { id: 'orange', label: 'Arancione', color: '#ff5a1f' },
  { id: 'purple', label: 'Viola', color: '#a855f7' },
  { id: 'green', label: 'Verde', color: '#10b981' },
  { id: 'blue', label: 'Blu', color: '#3b82f6' },
]

function applySavedTheme() {
  const saved = localStorage.getItem('sm-theme') || 'orange'
  document.documentElement.dataset.theme = saved
  return saved
}

export async function renderHome(root, session) {
  const today = todayISO()
  const activeTheme = applySavedTheme()
  const [, tm, td] = today.split('-').map(Number)
  const monthShort = MESI[tm - 1].slice(0, 3).toUpperCase()

  root.innerHTML = `
    <main class="home">
      <header class="bento-topbar">
        <div class="bento-brand">
          <span class="bento-brand-dot"></span>
          <span>Study Manager</span>
        </div>

        <nav class="bento-nav-pill" aria-label="Sezioni">
          ${SECTIONS.map(
            (s) => `<a class="bento-nav-item" href="#${s.id}"><span class="bento-tile-dot" style="background:${s.color}"></span><span>${s.label}</span></a>`
          ).join('')}
        </nav>

        <div class="bento-controls">
          <div class="theme-switcher" role="group" aria-label="Tema colore">
            ${THEMES.map(
              (t) => `<button type="button" class="theme-dot ${t.id === activeTheme ? 'active' : ''}" data-theme-id="${t.id}" title="${t.label}" style="background:${t.color}"></button>`
            ).join('')}
          </div>
          <a href="#impostazioni" class="muted" style="text-decoration:none;">Impostazioni</a>
          <button id="logout" class="ghost">Esci</button>
        </div>
      </header>

      <div class="bento-grid">
        <section class="card bento-hero">
          <div class="bento-hero-inner">
            <div class="bento-hero-left">
              <div class="bento-date-badge">${monthShort} <span>${td}</span></div>
              <div class="bento-hero-sub">
                <span>Ciao, <strong id="user-name"></strong></span>
                <span class="muted">•</span>
                <div id="year" class="muted year"></div>
                <div id="semester-wrap"></div>
              </div>
            </div>
            <div class="pill stats" id="home-stats">
              <span><strong>0 h</strong> studiate</span>
              <span><strong>0%</strong> programma</span>
              <span><strong>0</strong> attività</span>
              <span><strong>0</strong> ripassi</span>
              <span><strong>0</strong> sessioni</span>
            </div>
          </div>
        </section>

        <div class="bento-main-split">
          <div class="bento-col bento-col-left">
            <section class="card bento-calendar">
              <div id="calendar"></div>
            </section>

            <section class="card bento-day-detail">
              <div id="day-detail" class="day-detail"></div>
            </section>
          </div>

          <div class="bento-col bento-col-right">
            <section class="card bento-daily" id="home-daily"></section>
            <section class="card home-upcoming bento-upcoming" id="home-upcoming"></section>
            <section class="card home-ann-card bento-annotations" id="home-annotations"></section>
          </div>
        </div>
      </div>

      <div id="periods-modal-root"></div>
    </main>
  `

  root.querySelectorAll('.theme-dot').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.themeId
      document.documentElement.dataset.theme = id
      localStorage.setItem('sm-theme', id)
      root.querySelectorAll('.theme-dot').forEach((b) => b.classList.toggle('active', b === btn))
    })
  })

  root.querySelector('#user-name').textContent = session.user.email.split('@')[0]
  root.querySelector('#logout').addEventListener('click', () => signOut())

  const state = {
    session,
    selectedDate: today,
    selectedSemesterId: 'all',
    periodsModalOpen: false,
    dayNoteSubjectId: '',
    editingAnn: null,
    year: null,
    semesters: [],
    subjects: [],
    items: [],
    exams: [],
    sessions: [],
    tasks: [],
    reviews: [],
    annotations: [],
    events: [],
    timetable: [],
    dailyActivities: [],
    dailyLogs: [],
    dailyLogMap: new Map(),
    calCtrl: null,
  }

  const onEsc = (e) => {
    if (!root.isConnected) {
      window.removeEventListener('keydown', onEsc)
      return
    }
    if (e.key === 'Escape' && state.periodsModalOpen) {
      state.periodsModalOpen = false
      renderPeriodsModal(root, state)
    }
  }
  window.addEventListener('keydown', onEsc)

  await loadAll(root, state)
}

async function loadAll(root, state) {
  const userId = state.session.user.id
  const [
    profile,
    year,
    subjects,
    items,
    exams,
    sessions,
    tasks,
    reviews,
    annotations,
    events,
    timetable,
    dailyActivities,
    dailyLogs,
  ] = await Promise.all([
    getProfile(userId).catch(() => null),
    getCurrentYear().catch(() => null),
    listAllSubjects().catch(() => []),
    listAllProgramItems().catch(() => []),
    listExams().catch(() => []),
    listStudySessions().catch(() => []),
    listTasks().catch(() => []),
    listReviews().catch(() => []),
    listAnnotations().catch(() => []),
    listCalendarEvents().catch(() => []),
    listAllTimetableBlocks().catch(() => []),
    listDailyActivities().catch(() => []),
    listDailyActivityLogs().catch(() => []),
  ])

  if (!root.querySelector('#calendar')) return

  if (profile?.display_name) {
    root.querySelector('#user-name').textContent = profile.display_name
  }

  state.year = year
  state.semesters = year ? await listSemesters(year.id).catch(() => []) : []
  state.subjects = subjects
  state.items = items
  state.exams = exams
  state.sessions = sessions
  state.tasks = tasks
  state.reviews = reviews
  state.annotations = annotations
  state.events = events.map(parseEventMeta)
  state.timetable = timetable
  state.dailyActivities = dailyActivities
  state.dailyLogs = dailyLogs
  state.dailyLogMap = buildLogMap(dailyLogs)

  if (state.selectedSemesterId === 'all' && state.semesters.length === 1) {
    state.selectedSemesterId = state.semesters[0].id
  }

  renderYearHeader(root, state)
  renderStatsBar(root, state)
  renderHomeDaily(root, state)
  renderUpcomingOverview(root, state)
  renderHomeAnnotations(root, state)

  state.calCtrl = renderCalendar(root.querySelector('#calendar'), {
    initialDate: state.selectedDate,
    getDayMeta: (iso) => getDayMeta(iso, state),
    onSelect: (iso) => {
      state.selectedDate = iso
      renderDayDetail(root, state)
    },
    onManagePeriods: () => {
      state.periodsModalOpen = true
      renderPeriodsModal(root, state)
    },
    onPeriodRange: async (start, end, draft) => {
      try {
        const kind = draft?.kind || 'event'
        const color = draft?.color || defaultEventColor(kind)
        await saveOrMergePeriod(state, {
          id: draft?.eventId || null,
          title: draft?.title,
          kind,
          start_date: start,
          end_date: end,
          color,
          noteText: draft?.noteText || '',
        })
        state.selectedDate = start
        await loadAll(root, state)
      } catch (err) {
        alert('Errore: ' + err.message)
      }
    },
  })

  renderDayDetail(root, state)
  renderPeriodsModal(root, state)
}

function getDayMeta(iso, state) {
  const dow = (new Date(iso + 'T12:00:00').getDay() + 6) % 7

  const periods = state.events.filter((ev) => ev.start_date <= iso && ev.end_date >= iso)
  const holidays = periods.filter((ev) => ev.kind === 'holiday')
  const events = periods.filter((ev) => ev.kind !== 'holiday')

  const exams = []
  for (const ex of state.exams) {
    for (const appt of ex.exam_appointments || []) {
      if (appt.exam_date === iso) {
        exams.push({
          examId: ex.id,
          examTitle: ex.title,
          color: ex.subjects?.color || '#ff5a5f',
          label: appt.label,
          time: appt.exam_time,
          location: appt.location,
          outcome: appt.outcome,
        })
      }
    }
  }

  const plannedSessions = state.sessions.filter(
    (s) => s.status === 'planned' && s.planned_date === iso
  )
  const completedSessions = state.sessions.filter(
    (s) =>
      s.status === 'completed' &&
      String(s.ended_at || s.started_at || s.created_at).slice(0, 10) === iso
  )
  const reviews = state.reviews.filter((r) => r.due_date === iso)
  const tasks = state.tasks.filter((t) => t.due_date === iso)
  const annotations = state.annotations.filter((a) => a.note_date === iso)
  const lessons = state.timetable
    .filter((b) => b.day_of_week === dow)
    .sort((a, b) => a.start_minutes - b.start_minutes)
  const dailyActivities = state.dailyActivities.filter(
    (a) => isActivityScheduledOn(a, iso) || isLogDone(state.dailyLogMap, a.id, iso)
  )

  return {
    isHoliday: holidays.length > 0,
    periods,
    holidays,
    events,
    exams,
    plannedSessions,
    completedSessions,
    reviews,
    tasks,
    annotations,
    lessons,
    dailyActivities,
  }
}

function renderYearHeader(root, state) {
  const yearEl = root.querySelector('#year')
  const semWrap = root.querySelector('#semester-wrap')
  if (!yearEl || !semWrap) return

  if (!state.year) {
    semWrap.innerHTML = ''
    yearEl.innerHTML =
      '<button type="button" class="ghost" id="create-year">Crea anno accademico 2026/2027</button>'
    yearEl.querySelector('#create-year').addEventListener('click', async () => {
      const { error } = await supabase
        .from('academic_years')
        .insert({ label: '2026/2027', is_current: true })
      if (error) yearEl.textContent = 'Errore: ' + error.message
      else loadAll(root, state)
    })
    return
  }

  yearEl.textContent = `Anno accademico ${state.year.label}`

  if (state.semesters.length > 1) {
    semWrap.innerHTML = `
      <select id="home-sem-select" aria-label="Filtra semestre">
        <option value="all" ${state.selectedSemesterId === 'all' ? 'selected' : ''}>Tutti i semestri</option>
        ${state.semesters
          .map(
            (s) =>
              `<option value="${s.id}" ${s.id === state.selectedSemesterId ? 'selected' : ''}>${esc(s.name)}</option>`
          )
          .join('')}
      </select>
    `
    semWrap.querySelector('#home-sem-select').addEventListener('change', (e) => {
      state.selectedSemesterId = e.target.value
      renderStatsBar(root, state)
    })
  } else if (state.semesters.length === 1) {
    semWrap.innerHTML = `<span class="muted">${esc(state.semesters[0].name)}</span>`
  } else {
    semWrap.innerHTML = ''
  }
}

function renderStatsBar(root, state) {
  const statsEl = root.querySelector('#home-stats')
  if (!statsEl) return

  const semSubjects =
    state.selectedSemesterId === 'all'
      ? state.subjects
      : state.subjects.filter((s) => s.semester_id === state.selectedSemesterId)
  const semSubjIds = new Set(semSubjects.map((s) => s.id))

  const completedSessions = state.sessions.filter(
    (s) =>
      s.status === 'completed' &&
      (state.selectedSemesterId === 'all' || !s.subject_id || semSubjIds.has(s.subject_id))
  )
  const totalMins = completedSessions.reduce((sum, s) => sum + (s.duration_minutes || 0), 0)

  const progValues = semSubjects
    .map((s) => subjectProgress(buildTree(state.items.filter((i) => i.subject_id === s.id))))
    .filter((v) => v != null)
  const avgProg = progValues.length
    ? Math.round(progValues.reduce((a, b) => a + b, 0) / progValues.length)
    : 0

  const relevantTasks = state.tasks.filter(
    (t) => state.selectedSemesterId === 'all' || !t.subject_id || semSubjIds.has(t.subject_id)
  )
  const doneTasks = relevantTasks.filter((t) => t.is_done).length

  const today = todayISO()
  const overdueReviews = state.reviews.filter(
    (r) =>
      r.status === 'pending' &&
      r.due_date < today &&
      (state.selectedSemesterId === 'all' ||
        !r.program_items?.subject_id ||
        semSubjIds.has(r.program_items.subject_id))
  ).length

  statsEl.innerHTML = `
    <span><strong>${formatHours(totalMins)}</strong> studiate</span>
    <span><strong>${avgProg}%</strong> programma</span>
    <span><strong>${doneTasks}/${relevantTasks.length}</strong> attività</span>
    <span><strong class="${overdueReviews ? 'home-warn' : ''}">${overdueReviews}</strong> ripassi in ritardo</span>
    <span><strong>${completedSessions.length}</strong> sessioni</span>
  `
}

function renderHomeDaily(root, state) {
  const el = root.querySelector('#home-daily')
  if (!el) return
  const today = todayISO()
  const acts = state.dailyActivities.filter((a) => isActivityScheduledOn(a, today))
  const doneCount = acts.filter((a) => isLogDone(state.dailyLogMap, a.id, today)).length
  const pct = acts.length ? Math.round((doneCount / acts.length) * 100) : 0

  el.innerHTML = `
    <div class="home-ov-head">
      <h3>Attività giornaliere</h3>
      <div class="bento-daily-meta">
        <span class="badge">${doneCount}/${acts.length}</span>
        <a class="home-ov-link" href="#attivita-giornaliere">Gestisci ›</a>
      </div>
    </div>
    <div class="bento-progress-track">
      <div class="bento-progress-fill" style="width:${pct}%"></div>
    </div>
    ${
      acts.length
        ? `<ul class="bento-daily-list">
            ${acts
              .map((a) => {
                const done = isLogDone(state.dailyLogMap, a.id, today)
                return `
                  <li class="bento-daily-item${done ? ' done' : ''}">
                    <label>
                      <input type="checkbox" data-home-daily="${a.id}" ${done ? 'checked' : ''} />
                      <span class="dot" style="background:${esc(a.color || '#7fd6a0')}"></span>
                      <span class="bento-daily-title">${esc(a.title)}</span>
                    </label>
                  </li>
                `
              })
              .join('')}
          </ul>`
        : '<p class="muted home-ov-empty">Nessuna attività programmata per oggi.</p>'
    }
  `

  el.querySelectorAll('[data-home-daily]').forEach((cb) =>
    cb.addEventListener('change', async () => {
      try {
        await setDailyActivityLog(cb.dataset.homeDaily, today, cb.checked)
        await loadAll(root, state)
      } catch (err) {
        alert('Errore: ' + err.message)
      }
    })
  )
}

function renderUpcomingOverview(root, state) {
  const el = root.querySelector('#home-upcoming')
  if (!el) return
  const today = todayISO()
  const todayMid = new Date(today + 'T12:00:00')

  const upcomingExams = []
  for (const ex of state.exams) {
    if (ex.status === 'passed') continue
    for (const appt of ex.exam_appointments || []) {
      if (appt.outcome === 'scheduled' && appt.exam_date >= today) {
        const days = Math.round((new Date(appt.exam_date + 'T12:00:00') - todayMid) / 86400000)
        upcomingExams.push({
          title: ex.title,
          label: appt.label,
          date: appt.exam_date,
          days,
          color: ex.subjects?.color || '#ff5a5f',
        })
      }
    }
  }
  upcomingExams.sort((a, b) => a.date.localeCompare(b.date))

  const nextPlanned = state.sessions
    .filter((s) => s.status === 'planned' && (!s.planned_date || s.planned_date >= today))
    .sort((a, b) => (a.planned_date || '9').localeCompare(b.planned_date || '9'))
    .slice(0, 3)

  const openTasks = state.tasks
    .filter((t) => !t.is_done)
    .sort((a, b) => (a.due_date || '9').localeCompare(b.due_date || '9'))
    .slice(0, 3)

  el.innerHTML = `
    <div class="home-ov-grid">
      <div class="home-ov-col">
        <div class="home-ov-head">
          <h3>Prossimi esami</h3>
          <a href="#esami" class="home-ov-link">Apri ›</a>
        </div>
        ${
          upcomingExams.length
            ? `<div class="home-ov-list">
                ${upcomingExams
                  .slice(0, 3)
                  .map(
                    (x) => `
                  <div class="home-ov-item">
                    <span class="dot" style="background:${esc(x.color)}"></span>
                    <div class="home-ov-main">
                      <strong>${esc(x.title)}</strong>
                      <small class="muted">${esc(x.label)} · ${formatDateShort(x.date)}</small>
                    </div>
                    <span class="badge home-ov-badge">${x.days === 0 ? 'oggi' : x.days === 1 ? 'domani' : `tra ${x.days} g`}</span>
                  </div>`
                  )
                  .join('')}
              </div>`
            : '<p class="muted home-ov-empty">Nessun appello imminente.</p>'
        }
      </div>

      <div class="home-ov-col">
        <div class="home-ov-head">
          <h3>Prossime sessioni</h3>
          <a href="#sessioni" class="home-ov-link">Apri ›</a>
        </div>
        ${
          nextPlanned.length
            ? `<div class="home-ov-list">
                ${nextPlanned
                  .map(
                    (s) => `
                  <div class="home-ov-item">
                    <span class="dot" style="background:${esc(s.subjects?.color || '#4f8cff')}"></span>
                    <div class="home-ov-main">
                      <strong>${esc(s.subjects?.name || 'Sessione')}</strong>
                      ${s.notes ? `<small class="muted">${esc(s.notes)}</small>` : ''}
                    </div>
                    <span class="badge home-ov-badge">${s.planned_date ? formatDateShort(s.planned_date) : 'Da datare'}</span>
                  </div>`
                  )
                  .join('')}
              </div>`
            : '<p class="muted home-ov-empty">Nessuna sessione programmata.</p>'
        }
      </div>

      <div class="home-ov-col">
        <div class="home-ov-head">
          <h3>Attività prioritarie</h3>
          <a href="#cose-da-fare" class="home-ov-link">Apri ›</a>
        </div>
        ${
          openTasks.length
            ? `<div class="home-ov-list">
                ${openTasks
                  .map(
                    (t) => `
                  <div class="home-ov-item">
                    <span class="dot" style="background:${esc(t.subjects?.color || '#ffa545')}"></span>
                    <div class="home-ov-main">
                      <strong>${esc(t.title)}</strong>
                      ${t.subjects ? `<small class="muted">${esc(t.subjects.name)}</small>` : ''}
                    </div>
                    ${t.due_date ? `<span class="badge home-ov-badge">${formatDateShort(t.due_date)}</span>` : ''}
                  </div>`
                  )
                  .join('')}
              </div>`
            : '<p class="muted home-ov-empty">Nessuna attività aperta.</p>'
        }
      </div>
    </div>
  `
}

function renderHomeAnnotations(root, state) {
  const el = root.querySelector('#home-annotations')
  if (!el) return

  const visible = state.annotations.filter(
    (a) => !(a.program_item_id && a.content?.startsWith('• '))
  )
  const openDeepen = visible.filter((a) => a.kind === 'deepen' && !a.is_resolved)
  const recent = visible.filter((a) => !(a.kind === 'deepen' && !a.is_resolved)).slice(0, 5)

  el.innerHTML = `
    <div class="home-ov-head home-ann-head">
      <h3>Annotazioni e approfondimenti</h3>
      <a href="#annotazioni" class="home-ov-link">Tutte (${state.annotations.length}) ›</a>
    </div>

    <div class="home-ann-cols">
      <div class="home-ann-col">
        <h4>Da approfondire (${openDeepen.length})</h4>
        ${
          openDeepen.length
            ? `<div class="home-ann-list">
                ${openDeepen
                  .slice(0, 5)
                  .map(
                    (a) => `
                  <div class="home-ann-item" style="--c:${esc(a.subjects?.color || '#ffd23f')}">
                    <div class="home-ann-meta">
                      <span class="dot" style="background:${esc(a.subjects?.color || '#ffd23f')}"></span>
                      <strong>${esc(a.subjects?.name || 'Generale')}</strong>
                      ${a.program_items?.title ? `<span class="badge">${esc(a.program_items.title)}</span>` : ''}
                      <span class="muted">${formatDateShort(a.note_date)}</span>
                      <span class="set-spacer"></span>
                      <button type="button" class="ghost day-mini-btn" data-home-resolve="${a.id}">Risolvi</button>
                      <button type="button" class="ghost day-mini-btn" data-home-edit-ann="${a.id}" aria-label="Modifica">✎</button>
                    </div>
                    ${
                      state.editingAnn?.location === 'home' && state.editingAnn?.id === a.id
                        ? annotationEditFormHTML(state.editingAnn, state.subjects, state.items, 'home-ann-edit-form')
                        : `<p class="home-ann-text">${esc(a.content)}</p>`
                    }
                  </div>`
                  )
                  .join('')}
              </div>`
            : '<p class="muted home-ov-empty">Nessun punto aperto da approfondire.</p>'
        }
      </div>

      <div class="home-ann-col">
        <h4>Ultime annotazioni</h4>
        ${
          recent.length
            ? `<div class="home-ann-list">
                ${recent
                  .map(
                    (a) => `
                  <div class="home-ann-item${a.is_resolved ? ' resolved' : ''}" style="--c:${esc(a.subjects?.color || '#4f8cff')}">
                    <div class="home-ann-meta">
                      <span class="dot" style="background:${esc(a.subjects?.color || '#4f8cff')}"></span>
                      <strong>${esc(a.subjects?.name || 'Generale')}</strong>
                      <span class="badge">${esc(ANN_KINDS[a.kind] || 'Nota')}</span>
                      ${a.program_items?.title ? `<span class="badge">${esc(a.program_items.title)}</span>` : ''}
                      <span class="muted">${formatDateShort(a.note_date)}</span>
                      <span class="set-spacer"></span>
                      <button type="button" class="ghost day-mini-btn" data-home-edit-ann="${a.id}" aria-label="Modifica">✎</button>
                    </div>
                    ${
                      state.editingAnn?.location === 'home' && state.editingAnn?.id === a.id
                        ? annotationEditFormHTML(state.editingAnn, state.subjects, state.items, 'home-ann-edit-form')
                        : `<p class="home-ann-text">${esc(a.content)}</p>`
                    }
                  </div>`
                  )
                  .join('')}
              </div>`
            : '<p class="muted home-ov-empty">Ancora nessuna annotazione salvata.</p>'
        }
      </div>
    </div>
  `

  el.querySelectorAll('[data-home-resolve]').forEach((btn) =>
    btn.addEventListener('click', async () => {
      try {
        await updateAnnotation(btn.dataset.homeResolve, { is_resolved: true })
        await loadAll(root, state)
      } catch (err) {
        alert('Errore: ' + err.message)
      }
    })
  )

  el.querySelectorAll('[data-home-edit-ann]').forEach((btn) =>
    btn.addEventListener('click', () => {
      const target = state.annotations.find((a) => a.id === btn.dataset.homeEditAnn)
      if (!target) return
      state.editingAnn =
        state.editingAnn?.location === 'home' && state.editingAnn?.id === target.id
          ? null
          : createAnnotationDraft(target, { location: 'home' })
      renderHomeAnnotations(root, state)
      el.querySelector('#home-ann-edit-form textarea')?.focus()
    })
  )

  if (state.editingAnn?.location === 'home') {
    bindAnnotationEditForm(el.querySelector('#home-ann-edit-form'), state.editingAnn, {
      onSubjectChange: () => renderHomeAnnotations(root, state),
      onCancel: () => {
        state.editingAnn = null
        renderHomeAnnotations(root, state)
      },
      onSave: async (id, patch) => {
        try {
          await updateAnnotation(id, patch)
          state.editingAnn = null
          await loadAll(root, state)
        } catch (err) {
          alert('Errore: ' + err.message)
        }
      },
    })
  }
}

function renderPeriodsModal(root, state) {
  const modalRoot = root.querySelector('#periods-modal-root')
  if (!modalRoot) return
  if (!state.periodsModalOpen) {
    modalRoot.innerHTML = ''
    return
  }

  const iso = state.selectedDate || todayISO()
  const showMergeAll = hasMergeablePeriods(state.events)

  modalRoot.innerHTML = `
    <div class="sub-modal-backdrop" data-per-backdrop>
      <div class="sub-modal card per-modal" role="dialog" aria-modal="true" aria-labelledby="per-modal-title">
        <div class="sub-modal-head">
          <div class="sub-modal-title-wrap">
            <h2 id="per-modal-title">Periodi e impegni</h2>
          </div>
          <button type="button" class="ghost sub-row-btn" data-per-close aria-label="Chiudi">✕</button>
        </div>

        <div class="sub-modal-body stack">
          <form id="per-add-form" class="per-box stack">
            <span class="sub-field-lbl">Nuovo periodo</span>
            <div class="per-row">
              <input type="color" name="color" value="#5fd0d0" aria-label="Colore riquadro" title="Colore riquadro" />
              <input type="text" name="title" placeholder="Nome (es. Vacanza, Sessione)" required />
              <select name="kind" aria-label="Tipo">
                <option value="event">Periodo / Impegno</option>
                <option value="holiday">Vacanza (sospende lezioni)</option>
              </select>
            </div>
            <div class="per-swatches">
              ${PERIOD_PALETTE.map(
                (c) =>
                  `<button type="button" class="per-swatch" style="background:${c}" data-pick-color="${c}" aria-label="Colore ${c}"></button>`
              ).join('')}
            </div>
            <div class="per-date-line">
              <span class="sub-field-lbl">Dal</span>
              <input type="date" name="start_date" value="${iso}" required aria-label="Data inizio" />
              <span class="muted">→</span>
              <span class="sub-field-lbl">Al</span>
              <input type="date" name="end_date" value="${iso}" required aria-label="Data fine" />
            </div>
            <div class="per-row">
              <input type="text" name="note_text" placeholder="Note (facoltative)" />
              <button type="submit" class="per-btn-sm">Aggiungi</button>
              <button type="button" class="ghost per-btn-sm" id="per-pick-calendar" title="Scegli inizio e fine cliccando sul calendario">Sul calendario</button>
            </div>
          </form>

          <div class="stack">
            <div class="per-list-head">
              <span class="sub-field-lbl">Gruppi salvati (${state.events.length})</span>
              ${
                showMergeAll
                  ? '<button type="button" class="ghost day-mini-btn" id="per-merge-all">Unisci adiacenti</button>'
                  : ''
              }
            </div>
            ${
              state.events.length
                ? state.events
                    .map(
                      (ev) => `
                  <form class="per-edit-card" data-per-edit="${ev.id}" style="border-left: 4px solid ${esc(ev.color)}">
                    <div class="per-row">
                      <input type="color" name="color" value="${esc(ev.color)}" aria-label="Colore" />
                      <input type="text" name="title" value="${esc(ev.title)}" required aria-label="Nome periodo" />
                      <select name="kind" aria-label="Tipo">
                        <option value="event" ${ev.kind === 'event' ? 'selected' : ''}>Periodo</option>
                        <option value="holiday" ${ev.kind === 'holiday' ? 'selected' : ''}>Vacanza</option>
                      </select>
                    </div>
                    <div class="per-date-line">
                      <input type="date" name="start_date" value="${ev.start_date}" required aria-label="Dal" />
                      <span class="muted">→</span>
                      <input type="date" name="end_date" value="${ev.end_date}" required aria-label="Al" />
                      <button type="button" class="ghost day-mini-btn" data-per-pick="${ev.id}" title="Estendi o ridimensiona cliccando sul calendario">📅</button>
                    </div>
                    <div class="per-row">
                      <input type="text" name="note_text" value="${esc(ev.noteText)}" placeholder="Note" aria-label="Note" />
                      <button type="submit" class="ghost day-mini-btn">Salva</button>
                      <button type="button" class="ghost day-mini-btn sub-danger-btn" data-per-del="${ev.id}" aria-label="Elimina">✕</button>
                    </div>
                  </form>`
                    )
                    .join('')
                : '<p class="muted">Nessun periodo salvato.</p>'
            }
          </div>
        </div>
      </div>
    </div>
  `

  const close = () => {
    state.periodsModalOpen = false
    renderPeriodsModal(root, state)
  }

  modalRoot.querySelector('[data-per-backdrop]').addEventListener('click', (e) => {
    if (e.target.matches('[data-per-backdrop]') || e.target.closest('[data-per-close]')) {
      close()
    }
  })

  const addForm = modalRoot.querySelector('#per-add-form')
  addForm.querySelector('select[name="kind"]').addEventListener('change', (e) => {
    addForm.elements.color.value = defaultEventColor(e.target.value)
  })
  addForm.querySelectorAll('[data-pick-color]').forEach((btn) =>
    btn.addEventListener('click', () => {
      addForm.elements.color.value = btn.dataset.pickColor
    })
  )

  modalRoot.querySelector('#per-pick-calendar').addEventListener('click', () => {
    const draft = {
      title: addForm.elements.title.value.trim() || (addForm.elements.kind.value === 'holiday' ? 'Vacanza' : 'Periodo'),
      kind: addForm.elements.kind.value,
      color: addForm.elements.color.value,
      noteText: addForm.elements.note_text.value.trim(),
    }
    close()
    state.calCtrl?.startPeriodRange(draft)
    root.querySelector('#calendar')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
  })

  modalRoot.querySelectorAll('[data-per-pick]').forEach((btn) =>
    btn.addEventListener('click', () => {
      const form = btn.closest('form')
      const id = btn.dataset.perPick
      const draft = {
        eventId: id,
        title: form.elements.title.value.trim(),
        kind: form.elements.kind.value,
        color: form.elements.color.value,
        noteText: form.elements.note_text.value.trim(),
      }
      close()
      state.calCtrl?.startPeriodRange(draft)
      root.querySelector('#calendar')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
    })
  )

  modalRoot.querySelector('#per-merge-all')?.addEventListener('click', async () => {
    try {
      await mergeAllAdjacentPeriods(state.events)
      await loadAll(root, state)
    } catch (err) {
      alert('Errore: ' + err.message)
    }
  })

  addForm.addEventListener('submit', async (e) => {
    e.preventDefault()
    const start = addForm.elements.start_date.value || iso
    const end =
      addForm.elements.end_date.value && addForm.elements.end_date.value >= start
        ? addForm.elements.end_date.value
        : start
    try {
      await saveOrMergePeriod(state, {
        title: addForm.elements.title.value.trim(),
        kind: addForm.elements.kind.value,
        start_date: start,
        end_date: end,
        color: addForm.elements.color.value,
        noteText: addForm.elements.note_text.value,
      })
      state.selectedDate = start
      await loadAll(root, state)
    } catch (err) {
      alert('Errore: ' + err.message)
    }
  })

  modalRoot.querySelectorAll('[data-per-edit]').forEach((form) =>
    form.addEventListener('submit', async (e) => {
      e.preventDefault()
      const id = form.dataset.perEdit
      const start = form.elements.start_date.value
      const end =
        form.elements.end_date.value && form.elements.end_date.value >= start
          ? form.elements.end_date.value
          : start
      try {
        await saveOrMergePeriod(state, {
          id,
          title: form.elements.title.value.trim(),
          kind: form.elements.kind.value,
          start_date: start,
          end_date: end,
          color: form.elements.color.value,
          noteText: form.elements.note_text.value,
        })
        await loadAll(root, state)
      } catch (err) {
        alert('Errore: ' + err.message)
      }
    })
  )

  modalRoot.querySelectorAll('[data-per-del]').forEach((btn) =>
    btn.addEventListener('click', async () => {
      if (!confirm('Eliminare questo periodo?')) return
      try {
        await deleteCalendarEvent(btn.dataset.perDel)
        await loadAll(root, state)
      } catch (err) {
        alert('Errore: ' + err.message)
      }
    })
  )
}

function renderDayDetail(root, state) {
  const el = root.querySelector('#day-detail')
  if (!el) return
  const iso = state.selectedDate
  const today = todayISO()
  const meta = getDayMeta(iso, state)

  const dayAnnotations = meta.annotations.filter(
    (a) => !(a.program_item_id && a.content?.startsWith('• '))
  )
  const overdueReviewsForToday =
    iso === today ? state.reviews.filter((r) => r.status === 'pending' && r.due_date < today) : []
  const allDayReviews = [...overdueReviewsForToday, ...meta.reviews]
  const formItems = state.dayNoteSubjectId
    ? state.items.filter((i) => i.subject_id === state.dayNoteSubjectId)
    : []

  el.innerHTML = `
    <div class="day-head">
      <div class="day-head-info">
        <h3>${iso === today ? 'Oggi · ' : ''}${esc(formatDateLong(iso))}</h3>
        ${
          meta.periods.length
            ? `<div class="day-period-badges">
                ${meta.periods
                  .map(
                    (p) =>
                      `<span class="badge" style="border-color:${esc(p.color)}; color:${esc(p.color)}">${esc(p.title)}</span>`
                  )
                  .join('')}
              </div>`
            : ''
        }
      </div>
    </div>

    <div class="day-sections">
      <div class="day-block">
        <h4>1. Impegni ed esami</h4>
        ${
          meta.exams.length || meta.periods.length
            ? `<ul class="day-list">
                ${meta.exams
                  .map(
                    (ex) => `
                  <li class="day-exam-item" style="--c:${esc(ex.color)}">
                    <strong>Esame: ${esc(ex.examTitle)}</strong> (${esc(ex.label)}${ex.time ? ` · ${ex.time.slice(0, 5)}` : ''}${ex.location ? ` · ${esc(ex.location)}` : ''})
                    <a href="#esami">Apri</a>
                  </li>
                `
                  )
                  .join('')}
                ${meta.periods
                  .map(
                    (p) => `
                  <li>
                    <span class="dot day-inline-dot" style="background:${esc(p.color)}"></span>
                    <strong>${esc(p.title)}</strong>
                    <span class="muted">(${formatDateShort(p.start_date)}${p.end_date !== p.start_date ? ` → ${formatDateShort(p.end_date)}` : ''})</span>
                    ${p.noteText ? `<span class="muted">· ${esc(p.noteText)}</span>` : ''}
                  </li>
                `
                  )
                  .join('')}
              </ul>`
            : '<p class="muted">Nessun impegno o esame.</p>'
        }
      </div>

      <div class="day-block">
        <h4>2. Sessioni programmate</h4>
        ${
          meta.plannedSessions.length
            ? `<ul class="day-list">
                ${meta.plannedSessions
                  .map(
                    (s) => `
                  <li>
                    <strong>${esc(s.subjects?.name || 'Sessione di studio')}</strong>
                    ${s.planned_start ? `· ${s.planned_start.slice(0, 5)}` : ''}
                    ${s.notes ? `<span class="muted">· ${esc(s.notes)}</span>` : ''}
                    <a href="#sessioni">Vai a Sessioni</a>
                  </li>
                `
                  )
                  .join('')}
              </ul>`
            : '<p class="muted">Nessuna sessione programmata.</p>'
        }
      </div>

      <div class="day-block">
        <h4>3. Attività da completare</h4>
        ${
          meta.tasks.length
            ? `<ul class="day-list">
                ${meta.tasks
                  .map(
                    (t) => `
                  <li class="day-check-item${t.is_done ? ' done' : ''}">
                    <label>
                      <input type="checkbox" data-day-task="${t.id}" ${t.is_done ? 'checked' : ''} />
                      <span>${esc(t.title)}</span>
                      ${t.subjects ? `<small class="muted">(${esc(t.subjects.name)})</small>` : ''}
                    </label>
                  </li>
                `
                  )
                  .join('')}
              </ul>`
            : '<p class="muted">Nessuna attività in scadenza.</p>'
        }
      </div>

      <div class="day-block">
        <h4>4. Ripassi previsti</h4>
        ${
          allDayReviews.length
            ? `<ul class="day-list">
                ${allDayReviews
                  .map((r) => {
                    const overdue = r.status === 'pending' && r.due_date < today
                    return `
                      <li class="${overdue ? 'day-overdue' : ''}">
                        <strong>${esc(r.program_items?.title || 'Argomento')}</strong>
                        ${r.program_items?.subjects ? `<span class="muted">· ${esc(r.program_items.subjects.name)}</span>` : ''}
                        <span class="badge">${overdue ? 'In ritardo' : r.status === 'completed' ? 'Svolto' : 'Previsto'}</span>
                        <a href="#ripassi">Apri</a>
                      </li>
                    `
                  })
                  .join('')}
              </ul>`
            : '<p class="muted">Nessun ripasso previsto.</p>'
        }
      </div>

      <div class="day-block day-block-wide day-ann-block">
        <div class="day-ann-head">
          <h4>5. Annotazioni e cose da approfondire (${dayAnnotations.length})</h4>
          <a href="#annotazioni" class="home-ov-link">Archivio completo ›</a>
        </div>
        ${
          dayAnnotations.length
            ? `<div class="day-ann-list">
                ${dayAnnotations
                  .map(
                    (n) => `
                  <div class="day-ann-item${n.is_resolved ? ' resolved' : ''}" style="--c:${esc(n.subjects?.color || '#4f8cff')}">
                    <div class="day-ann-meta">
                      <span class="dot" style="background:${esc(n.subjects?.color || '#4f8cff')}"></span>
                      <strong>${esc(n.subjects?.name || 'Generale')}</strong>
                      <span class="badge">${esc(ANN_KINDS[n.kind] || 'Nota')}</span>
                      ${n.program_items?.title ? `<span class="badge">${esc(n.program_items.title)}</span>` : ''}
                      <span class="set-spacer"></span>
                      ${
                        n.kind === 'deepen'
                          ? `<button type="button" class="ghost day-mini-btn" data-day-resolve="${n.id}" data-resolved="${n.is_resolved ? '1' : '0'}">${n.is_resolved ? 'Risolto ✓' : 'Risolvi'}</button>`
                          : ''
                      }
                      <button type="button" class="ghost day-mini-btn" data-day-edit-ann="${n.id}" aria-label="Modifica">✎</button>
                      <button type="button" class="ghost day-mini-btn" data-day-del-ann="${n.id}" aria-label="Elimina">✕</button>
                    </div>
                    ${
                      state.editingAnn?.location === 'day' && state.editingAnn?.id === n.id
                        ? annotationEditFormHTML(state.editingAnn, state.subjects, state.items, 'day-ann-edit-form')
                        : `<p class="day-ann-text">${esc(n.content)}</p>`
                    }
                  </div>`
                  )
                  .join('')}
              </div>`
            : '<p class="muted">Nessuna annotazione per questa giornata.</p>'
        }
        <form id="day-note-form" class="day-note-form stack">
          <div class="row">
            <select name="kind" aria-label="Tipo annotazione">
              <option value="lesson">Lezione</option>
              <option value="deepen">Da approfondire</option>
              <option value="general">Nota</option>
            </select>
            <select name="subject_id" id="day-note-subj" aria-label="Materia">
              <option value="">Materia (facoltativa)</option>
              ${state.subjects
                .map(
                  (s) =>
                    `<option value="${s.id}" ${s.id === state.dayNoteSubjectId ? 'selected' : ''}>${esc(s.name)}</option>`
                )
                .join('')}
            </select>
            <select name="program_item_id" aria-label="Argomento">
              <option value="">Argomento (facoltativo)</option>
              ${formItems.map((i) => `<option value="${i.id}">${esc(i.title)}</option>`).join('')}
            </select>
          </div>
          <textarea name="content" rows="2" placeholder="Scrivi un'annotazione della lezione, un dubbio da approfondire o una nota..." required></textarea>
          <div class="row">
            <button type="submit">Salva annotazione</button>
          </div>
        </form>
      </div>

      <div class="day-block">
        <h4>6. Sessioni effettivamente svolte</h4>
        ${
          meta.completedSessions.length
            ? `<ul class="day-list">
                ${meta.completedSessions
                  .map(
                    (s) => `
                  <li>
                    <strong>${esc(s.subjects?.name || 'Sessione libera')}</strong> · ${s.duration_minutes} min
                    ${s.comprehension_rating ? `· ${s.comprehension_rating}/5` : ''}
                    ${s.notes ? `<div class="muted">${esc(s.notes)}</div>` : ''}
                  </li>
                `
                  )
                  .join('')}
              </ul>`
            : '<p class="muted">Nessuna sessione svolta in questa giornata.</p>'
        }
      </div>

      <div class="day-block">
        <h4>7. Orario giornaliero</h4>
        ${
          meta.isHoliday
            ? '<p class="muted">Giorno di vacanza: lezioni ordinarie sospese.</p>'
            : meta.lessons.length
              ? `<div class="day-timetable">
                  ${meta.lessons
                    .map(
                      (b) => `
                    <span class="day-tt-pill" style="border-left:4px solid ${esc(b.color)}">
                      <strong>${fromMinutes(b.start_minutes)}–${fromMinutes(b.end_minutes)}</strong> ${esc(b.title)}
                    </span>
                  `
                    )
                    .join('')}
                </div>`
              : '<p class="muted">Nessun blocco in orario per questo giorno.</p>'
        }
      </div>

      <div class="day-block">
        <div class="day-ann-head">
          <h4>8. Attività giornaliere (${meta.dailyActivities.filter((a) => isLogDone(state.dailyLogMap, a.id, iso)).length}/${meta.dailyActivities.length})</h4>
          <a href="#attivita-giornaliere" class="home-ov-link">Gestisci ›</a>
        </div>
        ${
          meta.dailyActivities.length
            ? `<ul class="day-list">
                ${meta.dailyActivities
                  .map((a) => {
                    const done = isLogDone(state.dailyLogMap, a.id, iso)
                    return `
                      <li class="day-check-item${done ? ' done' : ''}">
                        <label>
                          <input type="checkbox" data-day-daily-act="${a.id}" ${done ? 'checked' : ''} />
                          <span class="dot" style="background:${esc(a.color || '#7fd6a0')}"></span>
                          <span>${esc(a.title)}</span>
                        </label>
                      </li>
                    `
                  })
                  .join('')}
              </ul>`
            : '<p class="muted">Nessuna attività giornaliera per questo giorno.</p>'
        }
      </div>
    </div>
  `

  el.querySelectorAll('[data-day-daily-act]').forEach((cb) =>
    cb.addEventListener('change', async () => {
      try {
        await setDailyActivityLog(cb.dataset.dayDailyAct, iso, cb.checked)
        await loadAll(root, state)
      } catch (err) {
        alert('Errore: ' + err.message)
      }
    })
  )

  el.querySelectorAll('[data-day-task]').forEach((cb) =>
    cb.addEventListener('change', async () => {
      const id = cb.dataset.dayTask
      const isDone = cb.checked
      const task = state.tasks.find((t) => t.id === id)
      try {
        await updateTask(id, { is_done: isDone })
        for (const s of task?.task_subitems || []) {
          if (s.is_done !== isDone) await updateTaskSubitem(s.id, { is_done: isDone })
        }
        await loadAll(root, state)
      } catch (err) {
        alert('Errore: ' + err.message)
      }
    })
  )

  el.querySelectorAll('[data-day-resolve]').forEach((btn) =>
    btn.addEventListener('click', async () => {
      try {
        await updateAnnotation(btn.dataset.dayResolve, {
          is_resolved: btn.dataset.resolved !== '1',
        })
        await loadAll(root, state)
      } catch (err) {
        alert('Errore: ' + err.message)
      }
    })
  )

  el.querySelectorAll('[data-day-edit-ann]').forEach((btn) =>
    btn.addEventListener('click', () => {
      const target = state.annotations.find((a) => a.id === btn.dataset.dayEditAnn)
      if (!target) return
      state.editingAnn =
        state.editingAnn?.location === 'day' && state.editingAnn?.id === target.id
          ? null
          : createAnnotationDraft(target, { location: 'day' })
      renderDayDetail(root, state)
      el.querySelector('#day-ann-edit-form textarea')?.focus()
    })
  )

  if (state.editingAnn?.location === 'day') {
    bindAnnotationEditForm(el.querySelector('#day-ann-edit-form'), state.editingAnn, {
      onSubjectChange: () => renderDayDetail(root, state),
      onCancel: () => {
        state.editingAnn = null
        renderDayDetail(root, state)
      },
      onSave: async (id, patch) => {
        try {
          await updateAnnotation(id, patch)
          state.editingAnn = null
          await loadAll(root, state)
        } catch (err) {
          alert('Errore: ' + err.message)
        }
      },
    })
  }

  el.querySelectorAll('[data-day-del-ann]').forEach((btn) =>
    btn.addEventListener('click', async () => {
      if (!confirm('Eliminare questa annotazione?')) return
      try {
        await deleteAnnotation(btn.dataset.dayDelAnn)
        if (state.editingAnn?.id === btn.dataset.dayDelAnn) state.editingAnn = null
        await loadAll(root, state)
      } catch (err) {
        alert('Errore: ' + err.message)
      }
    })
  )

  el.querySelector('#day-note-subj').addEventListener('change', (e) => {
    state.dayNoteSubjectId = e.target.value
    const form = el.querySelector('#day-note-form')
    const kindVal = form.elements.kind.value
    const textVal = form.elements.content.value
    renderDayDetail(root, state)
    const nextForm = el.querySelector('#day-note-form')
    if (nextForm) {
      nextForm.elements.kind.value = kindVal
      nextForm.elements.content.value = textVal
    }
  })

  el.querySelector('#day-note-form').addEventListener('submit', async (e) => {
    e.preventDefault()
    const f = e.target
    try {
      await addAnnotation({
        note_date: iso,
        kind: f.kind.value,
        subject_id: f.subject_id.value || null,
        program_item_id: f.program_item_id.value || null,
        content: f.content.value.trim(),
      })
      await loadAll(root, state)
    } catch (err) {
      alert('Errore: ' + err.message)
    }
  })
}
