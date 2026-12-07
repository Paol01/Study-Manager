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
  listCalendarEvents,
  addCalendarEvent,
  updateCalendarEvent,
  deleteCalendarEvent,
  listAllTimetableBlocks,
  getProfile,
} from '../../services/database.js'
import { buildTree, subjectProgress } from '../../utils/calculations.js'
import { MESI, toISO } from '../../utils/dates.js'
import { esc } from '../../utils/html.js'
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

function fromMinutes(total) {
  return `${String(Math.floor(total / 60)).padStart(2, '0')}:${String(total % 60).padStart(2, '0')}`
}

function formatHours(mins) {
  if (!mins) return '0 h'
  const h = mins / 60
  return h >= 10 ? `${Math.round(h)} h` : `${h.toFixed(1).replace(/\.0$/, '')} h`
}

export async function renderHome(root, session) {
  const today = todayISO()
  root.innerHTML = `
    <main class="home">
      <header class="home-top">
        <div class="pill" id="user-name"></div>
        <div class="pill stats" id="home-stats">
          <span><strong>0 h</strong> studiate</span>
          <span><strong>0%</strong> programma</span>
          <span><strong>0</strong> attività</span>
          <span><strong>0</strong> ripassi</span>
          <span><strong>0</strong> sessioni</span>
        </div>
      </header>

      <div class="home-year-row">
        <div id="year" class="muted year"></div>
        <div id="semester-wrap"></div>
      </div>

      <section class="card">
        <div id="calendar"></div>
        <div id="day-detail" class="day-detail"></div>
      </section>

      <section class="card home-upcoming" id="home-upcoming"></section>

      <nav class="tiles">
        ${SECTIONS.map(
          (s) => `<a class="tile" href="#${s.id}" style="background:${s.color}">${s.label}</a>`
        ).join('')}
      </nav>

      <footer class="home-bottom">
        <a href="#impostazioni" class="muted">Impostazioni</a>
        <button id="logout" class="ghost">Esci</button>
      </footer>
    </main>
  `

  root.querySelector('#user-name').textContent = session.user.email.split('@')[0]
  root.querySelector('#logout').addEventListener('click', () => signOut())

  const state = {
    session,
    selectedDate: today,
    selectedSemesterId: 'all',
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
    calCtrl: null,
  }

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
  state.events = events
  state.timetable = timetable

  if (state.selectedSemesterId === 'all' && state.semesters.length === 1) {
    state.selectedSemesterId = state.semesters[0].id
  }

  renderYearHeader(root, state)
  renderStatsBar(root, state)
  renderUpcomingOverview(root, state)

  state.calCtrl = renderCalendar(root.querySelector('#calendar'), {
    initialDate: state.selectedDate,
    getDayMeta: (iso) => getDayMeta(iso, state),
    onSelect: (iso) => {
      state.selectedDate = iso
      renderDayDetail(root, state)
    },
    onHolidayRange: async (start, end) => {
      try {
        await addCalendarEvent({
          title: 'Vacanza',
          kind: 'holiday',
          start_date: start,
          end_date: end,
        })
        state.selectedDate = start
        await loadAll(root, state)
      } catch (err) {
        alert('Errore: ' + err.message)
      }
    },
  })

  renderDayDetail(root, state)
}

function getDayMeta(iso, state) {
  const dow = (new Date(iso + 'T12:00:00').getDay() + 6) % 7

  const dayEventsAll = state.events.filter((ev) => ev.start_date <= iso && ev.end_date >= iso)
  const holidays = dayEventsAll.filter((ev) => ev.kind === 'holiday')
  const events = dayEventsAll.filter((ev) => ev.kind !== 'holiday')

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

  return {
    isHoliday: holidays.length > 0,
    holidays,
    events,
    exams,
    plannedSessions,
    completedSessions,
    reviews,
    tasks,
    annotations,
    lessons,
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
        upcomingExams.push({ title: ex.title, label: appt.label, date: appt.exam_date, days })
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
      <div>
        <h3>Prossimi esami</h3>
        ${
          upcomingExams.length
            ? `<ul class="home-mini-list">
                ${upcomingExams
                  .slice(0, 3)
                  .map(
                    (x) =>
                      `<li><strong>${esc(x.title)}</strong> · <span class="muted">${esc(x.label)} (${x.days === 0 ? 'oggi' : x.days === 1 ? 'domani' : `tra ${x.days} g`})</span></li>`
                  )
                  .join('')}
              </ul>`
            : '<p class="muted">Nessun appello imminente.</p>'
        }
      </div>
      <div>
        <h3>Sessioni programmate</h3>
        ${
          nextPlanned.length
            ? `<ul class="home-mini-list">
                ${nextPlanned
                  .map(
                    (s) =>
                      `<li><strong>${esc(s.subjects?.name || 'Sessione')}</strong> · <span class="muted">${s.planned_date || 'Da datare'}</span></li>`
                  )
                  .join('')}
              </ul>`
            : '<p class="muted">Nessuna sessione programmata.</p>'
        }
      </div>
      <div>
        <h3>Attività prioritarie</h3>
        ${
          openTasks.length
            ? `<ul class="home-mini-list">
                ${openTasks
                  .map(
                    (t) =>
                      `<li><strong>${esc(t.title)}</strong>${t.due_date ? ` <span class="muted">· ${t.due_date}</span>` : ''}</li>`
                  )
                  .join('')}
              </ul>`
            : '<p class="muted">Nessuna attività aperta.</p>'
        }
      </div>
    </div>
  `
}

function renderDayDetail(root, state) {
  const el = root.querySelector('#day-detail')
  if (!el) return
  const iso = state.selectedDate
  const today = todayISO()
  const meta = getDayMeta(iso, state)

  const lessonNotes = meta.annotations.filter(
    (a) => a.kind !== 'deepen' && !(a.program_item_id && a.content?.startsWith('• '))
  )
  const deepenNotes = meta.annotations.filter((a) => a.kind === 'deepen')
  const overdueReviewsForToday =
    iso === today ? state.reviews.filter((r) => r.status === 'pending' && r.due_date < today) : []
  const allDayReviews = [...overdueReviewsForToday, ...meta.reviews]

  el.innerHTML = `
    <div class="day-head">
      <div>
        <h3>${iso === today ? 'Oggi · ' : ''}${esc(formatDateLong(iso))}</h3>
        ${meta.isHoliday ? '<span class="badge day-hol-badge">Periodo di vacanza</span>' : ''}
      </div>
      <div class="row">
        <button type="button" class="ghost" id="day-toggle-holiday">${meta.isHoliday ? 'Rimuovi vacanza' : 'Segna vacanza'}</button>
      </div>
    </div>

    <div class="day-sections">
      <div class="day-block">
        <h4>1. Impegni ed esami</h4>
        ${
          meta.exams.length || meta.events.length || meta.holidays.length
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
                ${meta.holidays
                  .map(
                    (h) => `
                  <li class="day-hol-row">
                    <strong>Vacanza:</strong> ${esc(h.title)}
                    <div class="day-hol-dates">
                      <input type="date" value="${h.start_date}" data-hol-start="${h.id}" aria-label="Inizio vacanza" />
                      <span>→</span>
                      <input type="date" value="${h.end_date}" data-hol-end="${h.id}" aria-label="Fine vacanza" />
                      <button type="button" class="ghost day-mini-btn" data-save-hol="${h.id}">Salva</button>
                      <button type="button" class="ghost day-mini-btn" data-del-event="${h.id}" aria-label="Elimina">✕</button>
                    </div>
                  </li>
                `
                  )
                  .join('')}
                ${meta.events
                  .map(
                    (ev) => `
                  <li>
                    <strong>${esc(ev.title)}</strong>${ev.notes ? ` <span class="muted">· ${esc(ev.notes)}</span>` : ''}
                    <button type="button" class="ghost day-mini-btn" data-del-event="${ev.id}">✕</button>
                  </li>
                `
                  )
                  .join('')}
              </ul>`
            : '<p class="muted">Nessun impegno o esame.</p>'
        }
        <form id="day-event-form" class="day-inline-form">
          <select name="kind" aria-label="Tipo">
            <option value="event">Impegno</option>
            <option value="holiday">Vacanza (intervallo)</option>
          </select>
          <input type="text" name="title" placeholder="Titolo (es. Ricevimento / Vacanze)" required />
          <input type="date" name="start_date" value="${iso}" aria-label="Dal" title="Data inizio" />
          <input type="date" name="end_date" value="${iso}" aria-label="Al" title="Data fine" />
          <button type="submit" class="ghost">+ Aggiungi</button>
        </form>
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
        <h4>4. Cose da approfondire</h4>
        ${
          deepenNotes.length
            ? `<ul class="day-list">
                ${deepenNotes
                  .map(
                    (n) => `
                  <li class="${n.is_resolved ? 'done' : ''}">
                    <span>${esc(n.content)}</span>
                    ${n.subjects ? `<small class="muted">(${esc(n.subjects.name)})</small>` : ''}
                    <button type="button" class="ghost day-mini-btn" data-day-resolve="${n.id}" data-resolved="${n.is_resolved ? '1' : '0'}">${n.is_resolved ? 'Risolto ✓' : 'Risolvi'}</button>
                  </li>
                `
                  )
                  .join('')}
              </ul>`
            : '<p class="muted">Nessun approfondimento per questa giornata.</p>'
        }
      </div>

      <div class="day-block">
        <h4>5. Ripassi previsti</h4>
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
        <h4>7. Annotazioni delle lezioni</h4>
        ${
          lessonNotes.length
            ? `<ul class="day-list">
                ${lessonNotes
                  .map(
                    (n) => `
                  <li>
                    ${n.subjects ? `<strong>${esc(n.subjects.name)}:</strong> ` : ''}${esc(n.content)}
                  </li>
                `
                  )
                  .join('')}
              </ul>`
            : '<p class="muted">Nessuna annotazione per questa giornata.</p>'
        }
        <form id="day-note-form" class="day-inline-form">
          <select name="kind" aria-label="Tipo annotazione">
            <option value="lesson">Lezione</option>
            <option value="deepen">Da approfondire</option>
            <option value="general">Nota</option>
          </select>
          <select name="subject_id" aria-label="Materia">
            <option value="">Materia (facoltativa)</option>
            ${state.subjects.map((s) => `<option value="${s.id}">${esc(s.name)}</option>`).join('')}
          </select>
          <input type="text" name="content" placeholder="Aggiungi annotazione rapida..." required />
          <button type="submit" class="ghost">Salva</button>
        </form>
      </div>

      <div class="day-block">
        <h4>8. Orario giornaliero</h4>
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
    </div>
  `

  el.querySelector('#day-toggle-holiday').addEventListener('click', async () => {
    try {
      if (meta.holidays.length) {
        for (const h of meta.holidays) await deleteCalendarEvent(h.id)
        await loadAll(root, state)
      } else {
        state.calCtrl?.startHolidayRange(iso)
        root.querySelector('#calendar')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
      }
    } catch (err) {
      alert('Errore: ' + err.message)
    }
  })

  el.querySelectorAll('[data-save-hol]').forEach((btn) =>
    btn.addEventListener('click', async () => {
      const id = btn.dataset.saveHol
      const sInp = el.querySelector(`[data-hol-start="${id}"]`)
      const eInp = el.querySelector(`[data-hol-end="${id}"]`)
      const startDate = sInp?.value || iso
      const endDate = eInp?.value && eInp.value >= startDate ? eInp.value : startDate
      try {
        await updateCalendarEvent(id, { start_date: startDate, end_date: endDate })
        await loadAll(root, state)
      } catch (err) {
        alert('Errore: ' + err.message)
      }
    })
  )

  el.querySelectorAll('[data-del-event]').forEach((btn) =>
    btn.addEventListener('click', async () => {
      try {
        await deleteCalendarEvent(btn.dataset.delEvent)
        await loadAll(root, state)
      } catch (err) {
        alert('Errore: ' + err.message)
      }
    })
  )

  el.querySelector('#day-event-form').addEventListener('submit', async (e) => {
    e.preventDefault()
    const f = e.target
    const startDate = f.start_date.value || iso
    const endDate = f.end_date.value && f.end_date.value >= startDate ? f.end_date.value : startDate
    try {
      await addCalendarEvent({
        title: f.title.value.trim(),
        kind: f.kind.value,
        start_date: startDate,
        end_date: endDate,
      })
      await loadAll(root, state)
    } catch (err) {
      alert('Errore: ' + err.message)
    }
  })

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

  el.querySelector('#day-note-form').addEventListener('submit', async (e) => {
    e.preventDefault()
    const f = e.target
    try {
      await addAnnotation({
        note_date: iso,
        kind: f.kind.value,
        subject_id: f.subject_id.value || null,
        content: f.content.value.trim(),
      })
      await loadAll(root, state)
    } catch (err) {
      alert('Errore: ' + err.message)
    }
  })
}
