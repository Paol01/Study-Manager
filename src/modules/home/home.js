import {
  getCurrentYear,
  addAcademicYear,
  listSemesters,
  listAllSubjects,
  listAllProgramItems,
  listExams,
  listFixedPlanDays,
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
  listAllTimetableBlocks,
  listTimetablePlan,
  listTimetableDays,
  listDailyActivities,
  listDailyActivityLogs,
  setDailyActivityLog,
  getProfile,
} from '../../services/database.js'
import { isActivityScheduledOn, buildLogMap, isLogDone } from '../../utils/daily.js'
import { buildSchedule } from '../../utils/timetable.js'
import { buildTree, subjectProgress } from '../../utils/calculations.js'
import { MESI, toISO, localDate } from '../../utils/dates.js'
import { esc } from '../../utils/html.js'
import { sceneData } from '../../utils/scene.js'
import { withPlanTime } from '../../utils/study-time.js'
import {
  ANN_KINDS,
  createAnnotationDraft,
  annotationEditFormHTML,
  bindAnnotationEditForm,
  splitInlineList,
} from '../../utils/annotations.js'
import { renderCalendar } from '../calendar/calendar.js'
import { renderPlanCard } from '../plan/home-card.js'
import { formatHours } from '../timetable/format.js'
import { parsePeriod } from '../calendar/periods.js'
import { applyTheme, getSavedTheme } from '../../utils/theme.js'
import { askConfirm, showAlert } from '../../utils/confirm.js'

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

export async function renderHome(root, session) {
  const today = todayISO()
  applyTheme(getSavedTheme())
  const [, tm, td] = today.split('-').map(Number)
  const monthShort = MESI[tm - 1].slice(0, 3).toUpperCase()

  root.innerHTML = `
    <main class="home">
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
              <span><strong>0</strong> cose da fare</span>
              <span><strong>0</strong> ripassi</span>
              <span><strong>0</strong> sessioni</span>
            </div>
          </div>
          <div id="home-notice" class="home-notice" hidden></div>
        </section>

        <section class="card home-plan" id="home-plan" hidden></section>

        <div class="bento-main-split">
          <div class="bento-col bento-col-left">
            <section class="card bento-calendar">
              <div id="calendar"></div>
            </section>

            <section class="card home-ann-card bento-annotations" id="home-annotations"></section>
            <section class="card bento-daily" id="home-daily"></section>
          </div>

          <div class="bento-col bento-col-right">
            <section class="card bento-day-detail">
              <div id="day-detail" class="day-detail"></div>
            </section>
            <section class="card home-upcoming bento-upcoming" id="home-upcoming"></section>
          </div>
        </div>
      </div>
    </main>
  `

  root.querySelector('#user-name').textContent = session.user.email.split('@')[0]

  const state = {
    session,
    selectedDate: today,
    selectedSemesterId: 'all',
    dayNoteSubjectId: '',
    editingAnn: null,
    year: null,
    semesters: [],
    subjects: [],
    items: [],
    exams: [],
    sessions: [],
    planDays: [],
    tasks: [],
    reviews: [],
    annotations: [],
    events: [],
    schedule: buildSchedule({ blocks: [], plan: [], days: [] }),
    dailyActivities: [],
    dailyLogs: [],
    dailyLogMap: new Map(),
    calCtrl: null,
  }

  if (!(await loadAll(root, state))) return
  await drawPlan(root, state)
}

// Un caricamento alla volta: aprire il piano può salvare quello di oggi
function drawPlan(root, state) {
  state.planQueue = (state.planQueue || Promise.resolve()).then(() => {
    const el = root.querySelector('#home-plan')
    return (
      el &&
      renderPlanCard(el, state, (row) => {
        // Una spunta cambia anche i minuti studiati in cima alla pagina
        const timed = state.sessions.filter((s) => !s.from_plan)
        state.planDays = [...state.planDays.filter((d) => d.day !== row.day), row]
        state.sessions = withPlanTime(timed, state.planDays, state.subjects)
        renderStatsBar(root, state)
      })
    )
  })
  return state.planQueue
}

// true quando gli esami e l'Orario, da cui dipende il piano, sono caricati
async function loadAll(root, state) {
  const userId = state.session.user.id
  // se una lista non si carica la pagina resta usabile, ma lo segnaliamo invece di mostrarla vuota
  let failed = 0
  const soft = (p, fallback) => p.catch(() => (failed++, fallback))
  const [
    profile,
    year,
    subjects,
    items,
    exams,
    sessions,
    planDays,
    tasks,
    reviews,
    annotations,
    events,
    timetable,
    timetablePlan,
    timetableDays,
    dailyActivities,
    dailyLogs,
  ] = await Promise.all([
    soft(getProfile(userId), null),
    soft(getCurrentYear(), null),
    soft(listAllSubjects(), []),
    soft(listAllProgramItems(), []),
    soft(listExams(), []),
    soft(listStudySessions(), []),
    soft(listFixedPlanDays(), []),
    soft(listTasks(), []),
    soft(listReviews(), []),
    soft(listAnnotations(), []),
    soft(listCalendarEvents(), []),
    soft(listAllTimetableBlocks(), []),
    soft(listTimetablePlan(), []),
    soft(listTimetableDays(), []),
    soft(listDailyActivities(), []),
    soft(listDailyActivityLogs(), []),
  ])

  if (!root.querySelector('#calendar')) return false

  if (profile?.display_name) {
    root.querySelector('#user-name').textContent = profile.display_name
  }

  renderHomeNotice(root, state, failed)

  state.year = year
  state.semesters = year ? await listSemesters(year.id).catch(() => []) : []
  state.subjects = subjects
  state.items = items
  state.exams = exams
  state.sessions = withPlanTime(sessions, planDays, subjects)
  state.planDays = planDays
  state.tasks = tasks
  state.reviews = reviews
  state.annotations = annotations
  state.events = events.map(parsePeriod)
  state.schedule = buildSchedule({ blocks: timetable, plan: timetablePlan, days: timetableDays, events: state.events })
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

  if (state.calCtrl) {
    state.calCtrl.refresh()
  } else {
    state.calCtrl = renderCalendar(root.querySelector('#calendar'), {
      initialDate: state.selectedDate,
      getDayMeta: (iso) => getDayMeta(iso, state),
      getPeriods: () => state.events,
      onSelect: (iso) => {
        state.selectedDate = iso
        renderDayDetail(root, state)
      },
      // Ricarica anche dopo un errore: una parte delle modifiche può essere già salvata
      onChange: async (action) => {
        try {
          return await action()
        } finally {
          // Una vacanza cambia anche il Piano
          if (await loadAll(root, state)) drawPlan(root, state)
        }
      },
    })
  }

  renderDayDetail(root, state)
  return !failed
}

const BACKUP_KEY = 'sm-last-backup'
const BACKUP_DAYS = 14

// Avviso in cima alla home: dati non caricati oppure backup vecchio
function renderHomeNotice(root, state, failed) {
  const el = root.querySelector('#home-notice')
  if (!el) return
  if (failed) {
    el.hidden = false
    el.innerHTML = `<span>⚠️ Alcuni dati non si sono caricati: controlla la connessione.</span>
      <button type="button" class="ghost" id="home-retry">Riprova</button>`
    el.querySelector('#home-retry').addEventListener('click', () => loadAll(root, state))
    return
  }
  const last = localStorage.getItem(BACKUP_KEY)
  const days = last ? Math.floor((Date.now() - new Date(last).getTime()) / 86400000) : null
  if (days !== null && days < BACKUP_DAYS) {
    el.hidden = true
    el.innerHTML = ''
    return
  }
  el.hidden = false
  el.innerHTML = `<span>💾 ${days === null ? 'Da questo dispositivo non hai ancora fatto un backup.' : `L’ultimo backup è di ${days} giorni fa.`}</span>
    <a href="#impostazioni" class="home-notice-link">Fai un backup</a>`
}

function getDayMeta(iso, state) {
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
      localDate(s.ended_at || s.started_at || s.created_at) === iso
  )
  const reviews = state.reviews.filter((r) => r.due_date === iso)
  const tasks = state.tasks.filter((t) => t.due_date === iso)
  const annotations = state.annotations.filter((a) => a.note_date === iso)
  const lessons = state.schedule.blocksOn(iso)
  const dailyActivities = state.dailyActivities.filter(
    (a) => isActivityScheduledOn(a, iso) || isLogDone(state.dailyLogMap, a.id, iso)
  )

  return {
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
      try {
        await addAcademicYear('2026/2027', true)
      } catch (err) {
        yearEl.textContent = 'Errore: ' + err.message
        return
      }
      loadAll(root, state)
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
  sceneData('home', { subjects: semSubjects, items: state.items, exams: state.exams })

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
  const reviewsToday = state.reviews.filter(
    (r) =>
      r.status === 'pending' &&
      r.due_date === today &&
      (state.selectedSemesterId === 'all' ||
        !r.program_items?.subject_id ||
        semSubjIds.has(r.program_items.subject_id))
  ).length

  statsEl.innerHTML = `
    <span><strong>${formatHours(totalMins)}</strong> studiate</span>
    <span><strong>${avgProg}%</strong> programma</span>
    <span><strong>${doneTasks}/${relevantTasks.length}</strong> cose da fare</span>
    <span><strong>${reviewsToday}</strong> ${reviewsToday === 1 ? 'argomento' : 'argomenti'} da ripassare</span>
    <span><strong>${completedSessions.filter((s) => !s.from_plan).length}</strong> sessioni</span>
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
        showAlert('Errore: ' + err.message)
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
                    ${t.due_date ? `<span class="badge home-ov-badge${t.due_date < today ? ' badge-late' : ''}">${t.due_date < today ? 'Scaduta · ' : ''}${formatDateShort(t.due_date)}</span>` : ''}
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

  const openDeepen = state.annotations.filter((a) => a.kind === 'deepen' && !a.is_resolved)
  const recent = state.annotations.filter((a) => !(a.kind === 'deepen' && !a.is_resolved)).slice(0, 5)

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
                        : `<p class="home-ann-text">${esc(splitInlineList(a.content))}</p>`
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
                        : `<p class="home-ann-text">${esc(splitInlineList(a.content))}</p>`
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

  el.querySelectorAll('.home-ann-text').forEach((p) => {
    if (p.scrollHeight <= p.clientHeight + 1) return
    const btn = document.createElement('button')
    btn.type = 'button'
    btn.className = 'home-ann-more'
    btn.textContent = 'Mostra tutto'
    btn.addEventListener('click', () => {
      btn.textContent = p.classList.toggle('expanded') ? 'Mostra meno' : 'Mostra tutto'
    })
    p.after(btn)
  })

  el.querySelectorAll('[data-home-resolve]').forEach((btn) =>
    btn.addEventListener('click', async () => {
      try {
        await updateAnnotation(btn.dataset.homeResolve, { is_resolved: true })
        await loadAll(root, state)
      } catch (err) {
        showAlert('Errore: ' + err.message)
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
          showAlert('Errore: ' + err.message)
        }
      },
    })
  }
}

function renderDayDetail(root, state) {
  const el = root.querySelector('#day-detail')
  if (!el) return
  const iso = state.selectedDate
  const today = todayISO()
  const meta = getDayMeta(iso, state)

  const dayAnnotations = meta.annotations
  const overdueTasksForToday =
    iso === today
      ? state.tasks
          .filter((t) => !t.is_done && t.due_date && t.due_date < today)
          .sort((a, b) => a.due_date.localeCompare(b.due_date))
      : []
  const allDayTasks = [...overdueTasksForToday, ...meta.tasks]
  // Le attività giornaliere di oggi hanno già il loro riquadro nella home
  const dayIsEmpty = ![
    meta.exams,
    meta.periods,
    meta.lessons,
    meta.plannedSessions,
    allDayTasks,
    meta.reviews,
    meta.completedSessions,
    iso === today ? [] : meta.dailyActivities,
  ].some((list) => list.length)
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
      ${dayIsEmpty ? '<p class="muted day-empty">Niente in programma per questa giornata.</p>' : ''}
      ${
        meta.exams.length || meta.periods.length
          ? `<div class="day-block">
        <h4>Impegni ed esami</h4>
        <ul class="day-list">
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
              </ul>
      </div>`
          : ''
      }
      ${
        meta.lessons.length
          ? `<div class="day-block">
        <h4>Orario</h4>
        <div class="day-timetable">
          ${meta.lessons
            .map(
              (b) => `
            <span class="day-tt-pill" style="border-left:4px solid ${esc(b.color)}">
              <strong>${fromMinutes(b.start_minutes)}–${fromMinutes(b.end_minutes)}</strong> ${esc(b.title)}
            </span>
          `
            )
            .join('')}
        </div>
      </div>`
          : ''
      }
      ${
        meta.plannedSessions.length
          ? `<div class="day-block">
        <h4>Sessioni programmate</h4>
        <ul class="day-list">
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
              </ul>
      </div>`
          : ''
      }
      ${
        allDayTasks.length
          ? `<div class="day-block">
        <h4>Attività da completare</h4>
        <ul class="day-list">
                ${allDayTasks
                  .map(
                    (t) => `
                  <li class="day-check-item${t.is_done ? ' done' : ''}">
                    <label>
                      <input type="checkbox" data-day-task="${t.id}" ${t.is_done ? 'checked' : ''} />
                      <span>${esc(t.title)}</span>
                      ${t.subjects ? `<small class="muted">(${esc(t.subjects.name)})</small>` : ''}
                      ${!t.is_done && t.due_date < today ? `<small class="badge badge-late">Scaduta · ${formatDateShort(t.due_date)}</small>` : ''}
                    </label>
                  </li>
                `
                  )
                  .join('')}
              </ul>
      </div>`
          : ''
      }
      ${
        meta.reviews.length
          ? `<div class="day-block">
        <h4>Ripassi previsti</h4>
        <ul class="day-list">
                ${meta.reviews
                  .map(
                    (r) => `
                      <li>
                        <strong>${esc(r.program_items?.title || 'Argomento')}</strong>
                        ${r.program_items?.subjects ? `<span class="muted">· ${esc(r.program_items.subjects.name)}</span>` : ''}
                        <span class="badge">${r.status === 'completed' ? 'Svolto' : 'Previsto'}</span>
                        <a href="#ripassi">Apri</a>
                      </li>
                    `
                  )
                  .join('')}
              </ul>
      </div>`
          : ''
      }
      ${
        meta.completedSessions.length
          ? `<div class="day-block">
        <h4>Studio svolto</h4>
        <ul class="day-list">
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
              </ul>
      </div>`
          : ''
      }
      ${
        iso !== today && meta.dailyActivities.length
          ? `<div class="day-block">
        <div class="day-ann-head">
          <h4>Attività giornaliere (${meta.dailyActivities.filter((a) => isLogDone(state.dailyLogMap, a.id, iso)).length}/${meta.dailyActivities.length})</h4>
          <a href="#attivita-giornaliere" class="home-ov-link">Gestisci ›</a>
        </div>
        <ul class="day-list">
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
              </ul>
      </div>`
          : ''
      }
      <div class="day-block day-block-wide day-ann-block">
        <div class="day-ann-head">
          <h4>Annotazioni e cose da approfondire (${dayAnnotations.length})</h4>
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
                        : `<p class="day-ann-text">${esc(splitInlineList(n.content))}</p>`
                    }
                  </div>`
                  )
                  .join('')}
              </div>`
            : ''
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
          <textarea name="content" rows="2" aria-label="Testo dell'annotazione" placeholder="Scrivi un'annotazione della lezione, un dubbio da approfondire o una nota..." required></textarea>
          <div class="row">
            <button type="submit">Salva annotazione</button>
          </div>
        </form>
      </div>
    </div>
  `

  el.querySelectorAll('[data-day-daily-act]').forEach((cb) =>
    cb.addEventListener('change', async () => {
      try {
        await setDailyActivityLog(cb.dataset.dayDailyAct, iso, cb.checked)
        await loadAll(root, state)
      } catch (err) {
        showAlert('Errore: ' + err.message)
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
        showAlert('Errore: ' + err.message)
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
        showAlert('Errore: ' + err.message)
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
          showAlert('Errore: ' + err.message)
        }
      },
    })
  }

  el.querySelectorAll('[data-day-del-ann]').forEach((btn) =>
    btn.addEventListener('click', async () => {
      if (!await askConfirm('Eliminare questa annotazione?')) return
      try {
        await deleteAnnotation(btn.dataset.dayDelAnn)
        if (state.editingAnn?.id === btn.dataset.dayDelAnn) state.editingAnn = null
        await loadAll(root, state)
      } catch (err) {
        showAlert('Errore: ' + err.message)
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
      showAlert('Errore: ' + err.message)
    }
  })
}
