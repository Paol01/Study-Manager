import { supabase } from '../../config/supabase.js'
import {
  listAcademicYears,
  listSemesters,
  listAllSubjects,
  listAllProgramItems,
  listStudySessions,
  listReviews,
  listDailyActivities,
  listDailyActivityLogs,
  setDailyActivityLog,
  updateDailyActivity,
  getSettings,
} from '../../services/database.js'
import { buildTree, subjectProgress, pctColor } from '../../utils/calculations.js'
import {
  DOW_SHORT,
  ALL_DAYS,
  shiftISO,
  isoDow,
  normalizeDays,
  isActivityScheduledOn,
  formatDaysSummary,
  buildLogMap,
  isLogDone,
} from '../../utils/daily.js'
import { MESI, toISO } from '../../utils/dates.js'
import { esc } from '../../utils/html.js'

const PERIODS = [
  { id: 'day', label: 'Oggi' },
  { id: 'week', label: 'Settimana' },
  { id: 'month', label: 'Mese' },
  { id: 'semester', label: 'Semestre' },
  { id: 'year', label: 'Anno accademico' },
  { id: 'all', label: 'Tutto' },
]

function isoToday() {
  const d = new Date()
  return toISO(d.getFullYear(), d.getMonth(), d.getDate())
}

function addDaysISO(baseDate, delta) {
  const d = new Date(baseDate)
  d.setDate(d.getDate() + delta)
  return toISO(d.getFullYear(), d.getMonth(), d.getDate())
}

function sessionDateISO(s) {
  return String(s.ended_at || s.started_at || s.created_at).slice(0, 10)
}

function formatHours(mins) {
  if (!mins) return '0 h'
  const h = mins / 60
  return h >= 10 ? `${Math.round(h)} h` : `${h.toFixed(1).replace(/\.0$/, '')} h`
}

function formatDateShort(iso) {
  const [, m, d] = iso.split('-').map(Number)
  return `${d} ${MESI[m - 1].slice(0, 3).toLowerCase()}`
}

function computeStreak(activeDatesSet) {
  if (!activeDatesSet.size) return { current: 0, best: 0 }
  const today = isoToday()
  const yesterday = addDaysISO(new Date(), -1)

  let current = 0
  let cursor = activeDatesSet.has(today) ? today : activeDatesSet.has(yesterday) ? yesterday : null
  if (cursor) {
    let offset = cursor === today ? 0 : -1
    while (activeDatesSet.has(addDaysISO(new Date(), offset))) {
      current++
      offset--
    }
  }

  const sorted = [...activeDatesSet].sort()
  let best = 0
  let run = 0
  let prev = null
  for (const iso of sorted) {
    if (prev && addDaysISO(new Date(prev + 'T12:00:00'), 1) === iso) run++
    else run = 1
    if (run > best) best = run
    prev = iso
  }
  return { current, best }
}

function filterSessionsByPeriod(sessions, period, context) {
  const now = new Date()
  const today = isoToday()
  const startOfWeek = addDaysISO(now, -((now.getDay() + 6) % 7))
  const startOfMonth = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-01`

  return sessions.filter((s) => {
    if (s.status !== 'completed') return false
    const d = sessionDateISO(s)
    if (period === 'day') return d === today
    if (period === 'week') return d >= startOfWeek && d <= today
    if (period === 'month') return d >= startOfMonth && d <= today
    if (period === 'semester') {
      if (!context.semesterSubjectIds.size) return true
      if (s.subject_id && !context.semesterSubjectIds.has(s.subject_id)) return false
      if (context.semester?.starts_on && d < context.semester.starts_on) return false
      if (context.semester?.ends_on && d > context.semester.ends_on) return false
      return true
    }
    if (period === 'year') {
      if (context.yearSubjectIds.size && s.subject_id && !context.yearSubjectIds.has(s.subject_id)) {
        return false
      }
      if (context.year?.starts_on && d < context.year.starts_on) return false
      if (context.year?.ends_on && d > context.year.ends_on) return false
      return true
    }
    return true
  })
}

function filterReviewsByPeriod(reviews, period, context) {
  const now = new Date()
  const today = isoToday()
  const startOfWeek = addDaysISO(now, -((now.getDay() + 6) % 7))
  const startOfMonth = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-01`

  return reviews.filter((r) => {
    if (r.status !== 'completed') return false
    const d = String(r.completed_at || r.due_date).slice(0, 10)
    if (period === 'day') return d === today
    if (period === 'week') return d >= startOfWeek && d <= today
    if (period === 'month') return d >= startOfMonth && d <= today
    if (period === 'semester' && context.semesterSubjectIds.size) {
      const sid = r.program_items?.subject_id
      if (sid && !context.semesterSubjectIds.has(sid)) return false
    }
    if (period === 'year' && context.yearSubjectIds.size) {
      const sid = r.program_items?.subject_id
      if (sid && !context.yearSubjectIds.has(sid)) return false
    }
    return true
  })
}

function effectivePreparationScore(subjItems, subjSessions, subjReviews) {
  if (!subjItems.length && !subjSessions.length && !subjReviews.length) return null
  const parts = []

  // Padronanza degli argomenti (peso maggiore agli argomenti padroneggiati rispetto a solo studiati)
  if (subjItems.length) {
    const weights = {
      not_started: 0,
      in_progress: 20,
      studied: 55,
      to_consolidate: 70,
      mastered: 100,
    }
    const avgMastery =
      subjItems.reduce((sum, i) => sum + (weights[i.status] ?? 0), 0) / subjItems.length
    parts.push(avgMastery)
  }

  // Valutazioni comprensione nelle sessioni (1-5 -> 20-100)
  const ratedSessions = subjSessions.filter((s) => s.comprehension_rating != null)
  if (ratedSessions.length) {
    const avgSes =
      (ratedSessions.reduce((sum, s) => sum + s.comprehension_rating, 0) / ratedSessions.length) *
      20
    parts.push(avgSes)
  }

  // Valutazioni nei ripassi (1-5 -> 20-100)
  const ratedReviews = subjReviews.filter((r) => r.rating != null)
  if (ratedReviews.length) {
    const avgRev =
      (ratedReviews.reduce((sum, r) => sum + r.rating, 0) / ratedReviews.length) * 20
    parts.push(avgRev)
  }

  // Bonus/verifica esercitazione attiva (esercizi, dimostrazioni, riproduzione)
  if (subjSessions.length) {
    const activePractice = subjSessions.filter((s) =>
      (s.activity_types || []).some((t) =>
        ['Esercizi', 'Dimostrazioni', 'Riproduzione'].includes(t)
      )
    ).length
    const ratioPct = Math.min(100, Math.round((activePractice / subjSessions.length) * 100))
    parts.push(ratioPct)
  }

  return parts.length ? Math.round(parts.reduce((a, b) => a + b, 0) / parts.length) : null
}

function renderBarChart(bars, goalMins = 0) {
  const maxMins = Math.max(goalMins || 0, ...bars.map((b) => b.minutes), 60)
  return `
    <div class="st-chart">
      ${bars
        .map((b) => {
          const pct = Math.round((b.minutes / maxMins) * 100)
          return `
            <div class="st-bar-col" title="${esc(b.label)}: ${formatHours(b.minutes)} (${b.minutes} min)">
              <span class="st-bar-val">${b.minutes ? formatHours(b.minutes) : ''}</span>
              <div class="st-bar-track">
                <div class="st-bar-fill" style="height:${pct}%"></div>
              </div>
              <span class="st-bar-lbl">${esc(b.shortLabel)}</span>
            </div>
          `
        })
        .join('')}
    </div>
  `
}

function buildDateRange(startISO, endISO) {
  if (!startISO || !endISO || startISO > endISO) return []
  const out = []
  let cur = startISO
  let guard = 400
  while (cur <= endISO && guard-- > 0) {
    out.push(cur)
    cur = shiftISO(cur, 1)
  }
  return out
}

function computeActivityStreak(activity, logMap, today) {
  let streak = 0
  let started = false
  // Check up to 365 days back; skip unscheduled days without breaking streak
  for (let i = 0; i < 365; i++) {
    const iso = shiftISO(today, -i)
    const scheduled = isActivityScheduledOn(activity, iso)
    const done = isLogDone(logMap, activity.id, iso)
    if (done) {
      streak++
      started = true
    } else if (scheduled) {
      if (i === 0 && !started) {
        // Today not checked yet doesn't break yesterday's streak
        continue
      }
      break
    }
  }
  return streak
}

function dailyGridDates(state) {
  const today = isoToday()
  const offset = state.dailyOffset || 0
  if (state.period === 'day') {
    const d = shiftISO(today, -offset)
    return [d]
  }
  if (state.period === 'week') {
    const end = shiftISO(today, -offset * 7)
    const start = shiftISO(end, -6)
    return buildDateRange(start, end)
  }
  if (state.period === 'month') {
    const now = new Date()
    const targetMonth = new Date(now.getFullYear(), now.getMonth() - offset, 1)
    const y = targetMonth.getFullYear()
    const m = targetMonth.getMonth()
    const start = toISO(y, m, 1)
    const lastDay = toISO(y, m + 1, 0)
    const end = offset === 0 && today < lastDay ? today : lastDay
    return buildDateRange(start, end)
  }
  // semester / year / all: navigable 14-day grid
  const end = shiftISO(today, -offset * 14)
  const start = shiftISO(end, -13)
  return buildDateRange(start, end)
}

function dailySummaryDates(state, context, gridDates) {
  const today = isoToday()
  if (state.period === 'day' || state.period === 'week' || state.period === 'month') {
    return gridDates
  }
  if (state.period === 'semester') {
    const start = context.semester?.starts_on || shiftISO(today, -89)
    const end = context.semester?.ends_on && context.semester.ends_on < today ? context.semester.ends_on : today
    return buildDateRange(start, end)
  }
  if (state.period === 'year') {
    const start = context.year?.starts_on || shiftISO(today, -179)
    const end = context.year?.ends_on && context.year.ends_on < today ? context.year.ends_on : today
    return buildDateRange(start, end)
  }
  // all: from earliest log or activity creation up to today (capped at 365 days)
  const dates = [
    ...state.dailyLogs.map((l) => String(l.log_date).slice(0, 10)),
    ...state.dailyActivities.map((a) => String(a.created_at).slice(0, 10)),
  ].filter(Boolean)
  const minDate = dates.length ? dates.sort()[0] : shiftISO(today, -29)
  const capStart = shiftISO(today, -364)
  return buildDateRange(minDate < capStart ? capStart : minDate, today)
}

function renderDailyActivitiesCard(state, context) {
  const activities = state.dailyActivities.filter((a) => a.is_active !== false)
  if (!activities.length && !state.dailyActivities.length) {
    return `
      <section class="card st-da-card">
        <div class="day-ann-head">
          <h2>Attività giornaliere</h2>
          <a href="#attivita-giornaliere" class="home-ov-link">Configura attività ›</a>
        </div>
        <p class="muted">Nessuna attività giornaliera configurata. Aggiungine una nella sezione <a href="#attivita-giornaliere">Attività giornaliere</a> per tracciarne lo svolgimento giorno per giorno.</p>
      </section>
    `
  }

  const today = isoToday()
  const gridDates = dailyGridDates(state)
  const summaryDates = dailySummaryDates(state, context, gridDates)
  const dayNamesShort = ['dom', 'lun', 'mar', 'mer', 'gio', 'ven', 'sab']

  const rows = state.dailyActivities.filter(
    (a) =>
      a.is_active !== false ||
      gridDates.some((iso) => isLogDone(state.dailyLogMap, a.id, iso))
  )

  let totalScheduledSum = 0
  let totalDoneSum = 0
  const rowStats = new Map()
  for (const act of rows) {
    let sched = 0
    let done = 0
    for (const iso of summaryDates) {
      if (isActivityScheduledOn(act, iso)) sched++
      if (isLogDone(state.dailyLogMap, act.id, iso)) done++
    }
    totalScheduledSum += sched
    totalDoneSum += done
    const pct = sched > 0 ? Math.min(100, Math.round((done / sched) * 100)) : done > 0 ? 100 : 0
    const streak = computeActivityStreak(act, state.dailyLogMap, today)
    rowStats.set(act.id, { sched, done, pct, streak })
  }

  const globalPct = totalScheduledSum > 0 ? Math.round((totalDoneSum / totalScheduledSum) * 100) : 0
  const rangeLabel =
    gridDates.length === 1
      ? formatDateShort(gridDates[0])
      : `${formatDateShort(gridDates[0])} – ${formatDateShort(gridDates[gridDates.length - 1])}`

  const editingAct = state.editingDailyId
    ? state.dailyActivities.find((a) => a.id === state.editingDailyId)
    : null

  return `
    <section class="card st-da-card">
      <div class="st-da-head">
        <div>
          <h2>Attività giornaliere</h2>
          <p class="muted st-da-sub">
            ${totalDoneSum}/${totalScheduledSum} svolte nel periodo (${globalPct}%) · Clicca sulle celle per spuntare giorno per giorno
          </p>
        </div>
        <div class="st-da-nav">
          <button type="button" class="ghost day-mini-btn" id="st-da-prev" title="Periodo precedente">‹</button>
          <span class="muted st-da-range">${esc(rangeLabel)}</span>
          <button type="button" class="ghost day-mini-btn" id="st-da-next" ${state.dailyOffset <= 0 ? 'disabled' : ''} title="Periodo successivo">›</button>
          ${state.dailyOffset > 0 ? '<button type="button" class="ghost day-mini-btn" id="st-da-today">Oggi</button>' : ''}
          <a href="#attivita-giornaliere" class="home-ov-link">Gestisci ›</a>
        </div>
      </div>

      ${
        editingAct
          ? `<form id="st-da-edit-form" class="da-manage-card da-edit-form stack" data-id="${editingAct.id}">
              <div class="row">
                <input type="color" name="color" value="${esc(editingAct.color || '#7fd6a0')}" class="da-color-inp" aria-label="Colore" />
                <input type="text" name="title" value="${esc(editingAct.title)}" required aria-label="Nome attività" />
              </div>
              <div class="da-days-row">
                <span class="muted da-days-lbl">Giorni:</span>
                <div class="da-days-picker">
                  ${DOW_SHORT.map((lbl, idx) => {
                    const checked = normalizeDays(editingAct.days_of_week).includes(idx)
                    return `
                      <label class="da-day-pill">
                        <input type="checkbox" name="st_edit_days" value="${idx}" ${checked ? 'checked' : ''} />
                        <span>${lbl}</span>
                      </label>
                    `
                  }).join('')}
                </div>
              </div>
              <div class="row">
                <button type="submit">Salva modifica</button>
                <button type="button" class="ghost" id="st-da-edit-cancel">Annulla</button>
              </div>
            </form>`
          : ''
      }

      <div class="st-da-table-wrap" id="st-da-scroll">
        <table class="st-da-table">
          <thead>
            <tr>
              <th class="st-da-sticky">Attività</th>
              ${gridDates
                .map((iso) => {
                  const d = new Date(iso + 'T12:00:00')
                  const dowLbl = dayNamesShort[d.getDay()]
                  const dayNum = Number(iso.slice(8, 10))
                  return `<th class="${iso === today ? 'is-today' : ''}" title="${esc(formatDateShort(iso))}">
                    <span>${dowLbl}</span>
                    <strong>${dayNum}</strong>
                  </th>`
                })
                .join('')}
              <th class="st-da-num">Svolte</th>
              <th class="st-da-num">%</th>
              <th class="st-da-num">Serie</th>
            </tr>
          </thead>
          <tbody>
            ${rows
              .map((act) => {
                const st = rowStats.get(act.id)
                return `
                  <tr>
                    <th class="st-da-sticky">
                      <div class="st-da-act-cell">
                        <span class="dot" style="background:${esc(act.color || '#7fd6a0')}"></span>
                        <span class="st-da-act-name" title="${esc(act.title)} (${esc(formatDaysSummary(act.days_of_week))})">${esc(act.title)}</span>
                        <button type="button" class="ghost st-da-edit-btn" data-st-da-edit="${act.id}" title="Modifica attività" aria-label="Modifica ${esc(act.title)}">✎</button>
                      </div>
                    </th>
                    ${gridDates
                      .map((iso) => {
                        const done = isLogDone(state.dailyLogMap, act.id, iso)
                        const sched = isActivityScheduledOn(act, iso)
                        return `
                          <td class="${iso === today ? 'is-today' : ''}">
                            <button
                              type="button"
                              class="st-da-cell${done ? ' done' : ''}${sched ? '' : ' unsched'}"
                              style="--c:${esc(act.color || '#7fd6a0')}"
                              data-st-da-toggle="${act.id}"
                              data-date="${iso}"
                              data-done="${done ? '1' : '0'}"
                              title="${esc(act.title)} · ${formatDateShort(iso)} · ${done ? 'Completata' : sched ? 'Da completare' : 'Non prevista'}"
                              aria-pressed="${done}"
                            >${done ? '✓' : sched ? '' : '·'}</button>
                          </td>
                        `
                      })
                      .join('')}
                    <td class="st-da-num">${st.done}/${st.sched}</td>
                    <td class="st-da-num"><span class="st-da-pct" style="color:${pctColor(st.pct)}">${st.pct}%</span></td>
                    <td class="st-da-num">${st.streak} g</td>
                  </tr>
                `
              })
              .join('')}
          </tbody>
          <tfoot>
            <tr>
              <th class="st-da-sticky">Totale giorno</th>
              ${gridDates
                .map((iso) => {
                  const schedCount = rows.filter((a) => isActivityScheduledOn(a, iso)).length
                  const doneCount = rows.filter((a) => isLogDone(state.dailyLogMap, a.id, iso)).length
                  return `<td class="st-da-foot-cell${iso === today ? ' is-today' : ''}">${doneCount}/${schedCount}</td>`
                })
                .join('')}
              <td class="st-da-num">${totalDoneSum}/${totalScheduledSum}</td>
              <td class="st-da-num">${globalPct}%</td>
              <td class="st-da-num">—</td>
            </tr>
          </tfoot>
        </table>
      </div>
    </section>
  `
}

export async function renderStatistics(root) {
  root.innerHTML = `
    <main>
      <header class="topbar">
        <a href="#home" class="back">‹ Home</a>
        <strong>Statistiche</strong>
        <span></span>
      </header>
      <p id="st-status" class="muted">Caricamento…</p>
      <div id="st-body"></div>
    </main>
  `

  const status = root.querySelector('#st-status')
  const body = root.querySelector('#st-body')

  try {
    const {
      data: { session },
    } = await supabase.auth.getSession()
    const userId = session?.user?.id

    const [years, subjects, items, sessions, reviews, dailyActivities, dailyLogs, settings] = await Promise.all([
      listAcademicYears(),
      listAllSubjects(),
      listAllProgramItems(),
      listStudySessions().catch(() => []),
      listReviews().catch(() => []),
      listDailyActivities().catch(() => []),
      listDailyActivityLogs().catch(() => []),
      userId ? getSettings(userId).catch(() => null) : Promise.resolve(null),
    ])

    const currentYear = years.find((y) => y.is_current) || years[0] || null
    const semesters = currentYear ? await listSemesters(currentYear.id) : []
    const currentSemester = semesters[0] || null

    const semesterSubjectIds = new Set(
      subjects.filter((s) => s.semester_id === currentSemester?.id).map((s) => s.id)
    )
    const yearSemesterIds = new Set(semesters.map((s) => s.id))
    const yearSubjectIds = new Set(
      subjects.filter((s) => yearSemesterIds.has(s.semester_id)).map((s) => s.id)
    )

    const state = {
      period: 'week',
      years,
      currentYear,
      semesters,
      currentSemester,
      semesterSubjectIds,
      yearSubjectIds,
      subjects,
      items,
      sessions,
      reviews,
      dailyActivities,
      dailyLogs,
      dailyLogMap: buildLogMap(dailyLogs),
      dailyOffset: 0,
      editingDailyId: null,
      dailyGoalMinutes: settings?.daily_goal_minutes ?? 180,
    }

    draw(status, body, state)
  } catch (err) {
    status.textContent = 'Errore: ' + err.message
  }
}

function draw(status, body, state) {
  const context = {
    year: state.currentYear,
    semester: state.currentSemester,
    semesterSubjectIds: state.semesterSubjectIds,
    yearSubjectIds: state.yearSubjectIds,
  }

  const filteredSessions = filterSessionsByPeriod(state.sessions, state.period, context)
  const completedReviews = filterReviewsByPeriod(state.reviews, state.period, context)
  const allCompletedSessions = state.sessions.filter((s) => s.status === 'completed')

  const totalMinutes = filteredSessions.reduce((sum, s) => sum + (s.duration_minutes || 0), 0)
  const today = isoToday()
  const overdueReviews = state.reviews.filter((r) => r.status === 'pending' && r.due_date < today)

  const activeDates = new Set(filteredSessions.map(sessionDateISO))
  const allActiveDates = new Set(allCompletedSessions.map(sessionDateISO))
  const streak = computeStreak(allActiveDates)

  // Materie visibili in base al periodo
  const visibleSubjects =
    state.period === 'semester' && state.semesterSubjectIds.size
      ? state.subjects.filter((s) => state.semesterSubjectIds.has(s.id))
      : state.period === 'year' && state.yearSubjectIds.size
        ? state.subjects.filter((s) => state.yearSubjectIds.has(s.id))
        : state.subjects

  // Media globale comprensione
  const ratedSes = filteredSessions.filter((s) => s.comprehension_rating != null)
  const avgComprehension = ratedSes.length
    ? (ratedSes.reduce((sum, s) => sum + s.comprehension_rating, 0) / ratedSes.length).toFixed(1)
    : '—'

  status.textContent = `${PERIODS.find((p) => p.id === state.period)?.label || ''} · ${filteredSessions.length} sessioni · ${formatHours(totalMinutes)}`

  // Ore per materia
  const minsBySubject = new Map()
  let noSubjMins = 0
  for (const s of filteredSessions) {
    if (!s.subject_id) noSubjMins += s.duration_minutes || 0
    else minsBySubject.set(s.subject_id, (minsBySubject.get(s.subject_id) || 0) + (s.duration_minutes || 0))
  }
  const maxSubjMins = Math.max(noSubjMins, ...minsBySubject.values(), 1)

  // Tempo per tipologia di attività
  const activityStats = new Map()
  for (const s of filteredSessions) {
    for (const t of s.activity_types || []) {
      const prev = activityStats.get(t) || { mins: 0, count: 0 }
      activityStats.set(t, { mins: prev.mins + (s.duration_minutes || 0), count: prev.count + 1 })
    }
  }
  const activityEntries = [...activityStats.entries()].sort((a, b) => b[1].mins - a[1].mins)
  const maxActMins = Math.max(...activityEntries.map(([, v]) => v.mins), 1)

  // Andamento settimanale (ultimi 7 giorni)
  const weeklyBars = Array.from({ length: 7 }, (_, idx) => {
    const iso = addDaysISO(new Date(), idx - 6)
    const d = new Date(iso + 'T12:00:00')
    const dayNames = ['dom', 'lun', 'mar', 'mer', 'gio', 'ven', 'sab']
    const mins = allCompletedSessions
      .filter((s) => sessionDateISO(s) === iso)
      .reduce((sum, s) => sum + (s.duration_minutes || 0), 0)
    return {
      label: formatDateShort(iso),
      shortLabel: dayNames[d.getDay()],
      minutes: mins,
    }
  })

  // Andamento mensile (ultimi 6 mesi)
  const now = new Date()
  const monthlyBars = Array.from({ length: 6 }, (_, idx) => {
    const dt = new Date(now.getFullYear(), now.getMonth() - (5 - idx), 1)
    const prefix = `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}`
    const mins = allCompletedSessions
      .filter((s) => sessionDateISO(s).startsWith(prefix))
      .reduce((sum, s) => sum + (s.duration_minutes || 0), 0)
    return {
      label: `${MESI[dt.getMonth()]} ${dt.getFullYear()}`,
      shortLabel: MESI[dt.getMonth()].slice(0, 3),
      minutes: mins,
    }
  })

  // Argomenti trascurati (non iniziati / in corso senza sessioni collegate)
  const studiedItemIds = new Set(
    allCompletedSessions.flatMap((s) => (s.session_items || []).map((si) => si.program_item_id))
  )
  const subjectMap = new Map(state.subjects.map((s) => [s.id, s]))
  const neglectedItems = state.items
    .filter(
      (i) =>
        (i.status === 'not_started' || i.status === 'in_progress') &&
        !studiedItemIds.has(i.id) &&
        (!visibleSubjects.length || visibleSubjects.some((s) => s.id === i.subject_id))
    )
    .slice(0, 8)

  // Argomenti difficili (valutazione <= 2 in sessioni o ripassi)
  const difficultItemMap = new Map()
  for (const s of allCompletedSessions) {
    if (s.comprehension_rating != null && s.comprehension_rating <= 2) {
      for (const si of s.session_items || []) {
        if (si.program_items?.title) {
          difficultItemMap.set(si.program_item_id, {
            title: si.program_items.title,
            subject: s.subjects?.name || '',
            reason: `Comprensione ${s.comprehension_rating}/5`,
          })
        }
      }
    }
  }
  for (const r of state.reviews) {
    if (r.status === 'completed' && r.rating != null && r.rating <= 2 && r.program_items?.title) {
      difficultItemMap.set(r.program_item_id, {
        title: r.program_items.title,
        subject: r.program_items.subjects?.name || '',
        reason: `Ripasso ${r.rating}/5`,
      })
    }
  }
  const difficultItems = [...difficultItemMap.values()].slice(0, 8)

  body.innerHTML = `
    <div class="st-periods" role="group" aria-label="Periodo">
      ${PERIODS.map(
        (p) =>
          `<button type="button" class="${p.id === state.period ? '' : 'ghost'}" data-period="${p.id}">${p.label}</button>`
      ).join('')}
    </div>

    <div class="st-kpis">
      <div class="card st-kpi">
        <span class="muted">Ore di studio</span>
        <strong>${formatHours(totalMinutes)}</strong>
        <small class="muted">${filteredSessions.length} sessioni</small>
      </div>
      <div class="card st-kpi">
        <span class="muted">Costanza</span>
        <strong>${activeDates.size} g</strong>
        <small class="muted">Serie attuale: ${streak.current} g · Record: ${streak.best} g</small>
      </div>
      <div class="card st-kpi">
        <span class="muted">Ripassi</span>
        <strong>${completedReviews.length} svolti</strong>
        <small class="${overdueReviews.length ? 'st-warn' : 'muted'}">${overdueReviews.length} in ritardo</small>
      </div>
      <div class="card st-kpi">
        <span class="muted">Comprensione media</span>
        <strong>${avgComprehension === '—' ? '—' : `${avgComprehension}/5`}</strong>
        <small class="muted">su ${ratedSes.length} valutazioni</small>
      </div>
    </div>

    <section class="card">
      <h2>Andamento ultimi 7 giorni</h2>
      ${renderBarChart(weeklyBars, state.dailyGoalMinutes)}
    </section>

    <section class="card">
      <h2>Andamento mensile (ultimi 6 mesi)</h2>
      ${renderBarChart(monthlyBars)}
    </section>

    ${renderDailyActivitiesCard(state, context)}

    <section class="card">
      <h2>Ore di studio per materia</h2>
      ${
        visibleSubjects.length || noSubjMins
          ? `<div class="stack">
              ${visibleSubjects
                .map((s) => {
                  const mins = minsBySubject.get(s.id) || 0
                  const pct = Math.round((mins / maxSubjMins) * 100)
                  return `
                    <div class="st-hrow">
                      <span class="dot" style="background:${esc(s.color)}"></span>
                      <span class="st-hlabel">${esc(s.name)}</span>
                      <div class="pb"><i style="width:${pct}%;background:${esc(s.color)}"></i></div>
                      <span class="st-hval">${formatHours(mins)}</span>
                    </div>
                  `
                })
                .join('')}
              ${
                noSubjMins
                  ? `<div class="st-hrow">
                       <span class="dot" style="background:var(--muted)"></span>
                       <span class="st-hlabel">Sessioni libere</span>
                       <div class="pb"><i style="width:${Math.round((noSubjMins / maxSubjMins) * 100)}%;background:var(--muted)"></i></div>
                       <span class="st-hval">${formatHours(noSubjMins)}</span>
                     </div>`
                  : ''
              }
            </div>`
          : '<p class="muted">Nessuna materia disponibile.</p>'
      }
    </section>

    <section class="card">
      <h2>Programma vs Preparazione effettiva</h2>
      <p class="muted">Il completamento del programma indica gli argomenti affrontati; la preparazione effettiva combina padronanza, esercitazione e valutazioni di sessioni e ripassi.</p>
      ${
        visibleSubjects.length
          ? `<div class="stack">
              ${visibleSubjects
                .map((s) => {
                  const sItems = state.items.filter((i) => i.subject_id === s.id)
                  const progPct = subjectProgress(buildTree(sItems))
                  const sSessions = allCompletedSessions.filter((x) => x.subject_id === s.id)
                  const sReviews = state.reviews.filter(
                    (r) => r.status === 'completed' && r.program_items?.subject_id === s.id
                  )
                  const prepPct = effectivePreparationScore(sItems, sSessions, sReviews)
                  return `
                    <div class="st-prep-card">
                      <div class="st-prep-head">
                        <span class="dot" style="background:${esc(s.color)}"></span>
                        <strong>${esc(s.name)}</strong>
                      </div>
                      <div class="st-prep-bars">
                        <div class="st-hrow">
                          <span class="muted st-sub-lbl">Programma</span>
                          <div class="pb"><i style="width:${progPct ?? 0}%;background:${pctColor(progPct ?? 0)}"></i></div>
                          <span class="st-hval">${progPct != null ? progPct + '%' : '—'}</span>
                        </div>
                        <div class="st-hrow">
                          <span class="muted st-sub-lbl">Preparazione</span>
                          <div class="pb"><i style="width:${prepPct ?? 0}%;background:${pctColor(prepPct ?? 0)}"></i></div>
                          <span class="st-hval">${prepPct != null ? prepPct + '%' : '—'}</span>
                        </div>
                      </div>
                    </div>
                  `
                })
                .join('')}
            </div>`
          : '<p class="muted">Nessuna materia configurata.</p>'
      }
    </section>

    <section class="card">
      <h2>Tempo per tipologia di attività</h2>
      ${
        activityEntries.length
          ? `<div class="stack">
              ${activityEntries
                .map(([label, v]) => {
                  const pct = Math.round((v.mins / maxActMins) * 100)
                  return `
                    <div class="st-hrow">
                      <span class="st-hlabel">${esc(label)} (${v.count})</span>
                      <div class="pb"><i style="width:${pct}%"></i></div>
                      <span class="st-hval">${formatHours(v.mins)}</span>
                    </div>
                  `
                })
                .join('')}
            </div>`
          : '<p class="muted">Nessuna attività classificata nelle sessioni del periodo.</p>'
      }
    </section>

    <div class="st-two-col">
      <section class="card">
        <h2>Argomenti trascurati</h2>
        ${
          neglectedItems.length
            ? `<ul class="st-list">
                ${neglectedItems
                  .map((i) => {
                    const subj = subjectMap.get(i.subject_id)
                    return `<li><strong>${esc(i.title)}</strong>${subj ? ` <span class="muted">· ${esc(subj.name)}</span>` : ''}</li>`
                  })
                  .join('')}
              </ul>`
            : '<p class="muted">Nessun argomento trascurato rilevato.</p>'
        }
      </section>

      <section class="card">
        <h2>Argomenti difficili</h2>
        ${
          difficultItems.length
            ? `<ul class="st-list">
                ${difficultItems
                  .map(
                    (d) =>
                      `<li><strong>${esc(d.title)}</strong> <span class="muted">· ${d.subject ? `${esc(d.subject)} · ` : ''}${esc(d.reason)}</span></li>`
                  )
                  .join('')}
              </ul>`
            : '<p class="muted">Nessun argomento critico segnalato (valutazione ≤ 2).</p>'
        }
      </section>
    </div>
  `

  body.querySelectorAll('[data-period]').forEach((btn) =>
    btn.addEventListener('click', () => {
      state.period = btn.dataset.period
      state.dailyOffset = 0
      draw(status, body, state)
    })
  )

  const redrawPreservingTableScroll = () => {
    const prevScroll = body.querySelector('#st-da-scroll')?.scrollLeft || 0
    draw(status, body, state)
    const nextWrap = body.querySelector('#st-da-scroll')
    if (nextWrap) nextWrap.scrollLeft = prevScroll
  }

  body.querySelector('#st-da-prev')?.addEventListener('click', () => {
    state.dailyOffset += 1
    draw(status, body, state)
  })
  body.querySelector('#st-da-next')?.addEventListener('click', () => {
    if (state.dailyOffset > 0) state.dailyOffset -= 1
    draw(status, body, state)
  })
  body.querySelector('#st-da-today')?.addEventListener('click', () => {
    state.dailyOffset = 0
    draw(status, body, state)
  })

  body.querySelectorAll('[data-st-da-toggle]').forEach((btn) =>
    btn.addEventListener('click', async () => {
      const actId = btn.dataset.stDaToggle
      const date = btn.dataset.date
      const nextDone = btn.dataset.done !== '1'
      try {
        await setDailyActivityLog(actId, date, nextDone)
        state.dailyLogs = await listDailyActivityLogs()
        state.dailyLogMap = buildLogMap(state.dailyLogs)
        redrawPreservingTableScroll()
      } catch (err) {
        alert('Errore: ' + err.message)
      }
    })
  )

  body.querySelectorAll('[data-st-da-edit]').forEach((btn) =>
    btn.addEventListener('click', () => {
      state.editingDailyId =
        state.editingDailyId === btn.dataset.stDaEdit ? null : btn.dataset.stDaEdit
      redrawPreservingTableScroll()
      body.querySelector('#st-da-edit-form input[name="title"]')?.focus()
    })
  )

  body.querySelector('#st-da-edit-cancel')?.addEventListener('click', () => {
    state.editingDailyId = null
    redrawPreservingTableScroll()
  })

  body.querySelector('#st-da-edit-form')?.addEventListener('submit', async (e) => {
    e.preventDefault()
    const f = e.target
    const title = f.elements.title.value.trim()
    if (!title) return
    const checked = [...f.querySelectorAll('input[name="st_edit_days"]:checked')].map((x) =>
      Number(x.value)
    )
    try {
      await updateDailyActivity(f.dataset.id, {
        title,
        color: f.elements.color.value || '#7fd6a0',
        days_of_week: checked.length ? checked : [...ALL_DAYS],
      })
      state.editingDailyId = null
      state.dailyActivities = await listDailyActivities()
      redrawPreservingTableScroll()
    } catch (err) {
      alert('Errore: ' + err.message)
    }
  })
}
