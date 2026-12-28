import { supabase } from '../../config/supabase.js'
import {
  listAcademicYears,
  listSemesters,
  listAllSubjects,
  listAllProgramItems,
  listFixedPlanDays,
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
  normalizeDays,
  isActivityScheduledOn,
  formatDaysSummary,
  buildLogMap,
  isLogDone,
} from '../../utils/daily.js'
import { MESI, toISO, localDate } from '../../utils/dates.js'
import { esc } from '../../utils/html.js'
import { sceneData } from '../../utils/scene.js'
import { withPlanTime } from '../../utils/study-time.js'
import { formatHours } from '../timetable/format.js'
import { showAlert } from '../../utils/confirm.js'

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
  return localDate(s.ended_at || s.started_at || s.created_at)
}

// Sul grafico lo spazio è poco: ore con un decimale
function formatShort(mins) {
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
    const d = localDate(r.completed_at || r.due_date)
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

const DAY_NAMES = ['dom', 'lun', 'mar', 'mer', 'gio', 'ven', 'sab']

function mondayOf(iso) {
  const dow = (new Date(iso + 'T12:00:00').getDay() + 6) % 7
  return shiftISO(iso, -dow)
}

// Barre del grafico principale, coerenti con il periodo scelto:
// giorni per oggi/settimana/mese, settimane per semestre/anno, mesi per tutto.
function buildTrend(period, filteredSessions, allCompletedSessions) {
  const today = isoToday()
  const source = period === 'day' ? allCompletedSessions : filteredSessions
  const minsByDate = new Map()
  for (const s of source) {
    const d = sessionDateISO(s)
    minsByDate.set(d, (minsByDate.get(d) || 0) + (s.duration_minutes || 0))
  }
  const firstDate = [...minsByDate.keys()].sort()[0] || today
  const dayBar = (iso, shortLabel) => ({
    label: `${DAY_NAMES[new Date(iso + 'T12:00:00').getDay()]} ${formatDateShort(iso)}`,
    shortLabel,
    minutes: minsByDate.get(iso) || 0,
    isCurrent: iso === today,
    isFuture: iso > today,
  })

  if (period === 'day' || period === 'week') {
    const start = period === 'day' ? shiftISO(today, -6) : mondayOf(today)
    return {
      title: period === 'day' ? 'Ultimi 7 giorni' : 'Questa settimana',
      unit: 'giorno',
      bars: buildDateRange(start, shiftISO(start, 6)).map((iso) =>
        dayBar(iso, DAY_NAMES[new Date(iso + 'T12:00:00').getDay()])
      ),
    }
  }

  if (period === 'month') {
    const [y, m] = today.split('-').map(Number)
    return {
      title: `${MESI[m - 1]} ${y}`,
      unit: 'giorno',
      bars: buildDateRange(toISO(y, m - 1, 1), toISO(y, m - 1, new Date(y, m, 0).getDate())).map(
        (iso) => dayBar(iso, String(Number(iso.slice(8, 10))))
      ),
    }
  }

  if (period === 'all') {
    const now = new Date()
    const [fy, fm] = firstDate.split('-').map(Number)
    const count = Math.max(6, (now.getFullYear() - fy) * 12 + now.getMonth() - (fm - 1) + 1)
    const bars = Array.from({ length: count }, (_, idx) => {
      const dt = new Date(now.getFullYear(), now.getMonth() - (count - 1 - idx), 1)
      const prefix = toISO(dt.getFullYear(), dt.getMonth(), 1).slice(0, 7)
      let minutes = 0
      for (const [d, mins] of minsByDate) if (d.startsWith(prefix)) minutes += mins
      return {
        label: `${MESI[dt.getMonth()]} ${dt.getFullYear()}`,
        shortLabel: MESI[dt.getMonth()].slice(0, 3).toLowerCase(),
        minutes,
        isCurrent: idx === count - 1,
      }
    })
    return { title: 'Mese per mese', unit: 'mese', bars }
  }

  // Semestre e anno: dalla settimana della prima sessione, con almeno 8 settimane visibili
  const minStart = shiftISO(mondayOf(today), -7 * 7)
  const firstWeek = mondayOf(firstDate)
  const bars = []
  for (
    let start = firstWeek < minStart ? firstWeek : minStart;
    start <= today;
    start = shiftISO(start, 7)
  ) {
    const end = shiftISO(start, 6)
    let minutes = 0
    for (const [d, mins] of minsByDate) if (d >= start && d <= end) minutes += mins
    bars.push({
      label: `${formatDateShort(start)} – ${formatDateShort(end)}`,
      shortLabel: formatDateShort(start),
      minutes,
      isCurrent: end >= today,
    })
  }
  return { title: 'Settimana per settimana', unit: 'settimana', bars }
}

function renderTrendChart({ bars, unit }, goalMins) {
  const goal = unit === 'giorno' ? goalMins || 0 : 0
  const peak = Math.max(goal, ...bars.map((b) => b.minutes), 60)
  const step =
    [30, 60, 120, 180, 300, 600, 1200, 1800, 3000, 6000].find((v) => peak / v <= 4) ||
    Math.ceil(peak / 240) * 60
  const max = Math.ceil(peak / step) * step
  const ticks = Array.from({ length: max / step + 1 }, (_, i) => i * step)
  const labelEvery = Math.ceil(bars.length / (unit === 'giorno' ? 16 : 10))
  const showValues = bars.length <= 8

  return `
    <div class="st-chart" style="--n:${bars.length}">
      <div class="st-plot">
        ${ticks
          .map(
            (t) =>
              `<span class="st-grid" style="bottom:${(t / max) * 100}%"><i>${formatShort(t)}</i></span>`
          )
          .join('')}
        ${goal ? `<span class="st-goal" style="bottom:${(goal / max) * 100}%"></span>` : ''}
        <div class="st-bars">
          ${bars
            .map((b, idx) => {
              const side = idx < 2 ? ' tip-left' : idx >= bars.length - 2 ? ' tip-right' : ''
              const text = `${b.label}: ${formatHours(b.minutes)}`
              return `
                <div class="st-bar${b.isCurrent ? ' is-current' : ''}${b.isFuture ? ' is-future' : ''}${side}"
                  ${b.isFuture ? '' : `tabindex="0" role="img" aria-label="${esc(text)}" data-tip="${esc(text)}"`}>
                  ${showValues && b.minutes ? `<span class="st-bar-val">${formatShort(b.minutes)}</span>` : ''}
                  <i style="height:${(b.minutes / max) * 100}%"></i>
                </div>
              `
            })
            .join('')}
        </div>
      </div>
      <div class="st-axis" aria-hidden="true">
        ${bars
          .map(
            (b, idx) =>
              `<span class="${b.isCurrent ? 'is-current' : ''}">${idx % labelEvery === 0 ? esc(b.shortLabel) : ''}</span>`
          )
          .join('')}
      </div>
    </div>
  `
}

function trendSummary({ bars, unit }) {
  // Settimane e mesi vuoti prima della prima sessione non abbassano la media
  const firstUsed = unit === 'giorno' ? 0 : Math.max(0, bars.findIndex((b) => b.minutes > 0))
  const past = bars.slice(firstUsed).filter((b) => !b.isFuture)
  const total = past.reduce((sum, b) => sum + b.minutes, 0)
  if (!total) return 'Nessuna sessione registrata in questo intervallo.'
  const best = past.reduce((a, b) => (b.minutes > a.minutes ? b : a))
  return `Media ${formatHours(Math.round(total / past.length))} per ${unit} · Migliore: ${best.label} (${formatHours(best.minutes)})`
}

// Confronto con lo stesso punto del periodo precedente (es. lunedì–giovedì della settimana scorsa)
function compareWithPrevious(period, totalMinutes, allCompletedSessions) {
  const today = isoToday()
  let start
  let end
  let name
  if (period === 'day') {
    start = end = shiftISO(today, -1)
    name = 'ieri'
  } else if (period === 'week') {
    start = shiftISO(mondayOf(today), -7)
    end = shiftISO(today, -7)
    name = 'alla settimana scorsa'
  } else if (period === 'month') {
    const [y, m, d] = today.split('-').map(Number)
    const prev = new Date(y, m - 2, 1)
    const lastDay = new Date(y, m - 1, 0).getDate()
    start = toISO(prev.getFullYear(), prev.getMonth(), 1)
    end = toISO(prev.getFullYear(), prev.getMonth(), Math.min(d, lastDay))
    name = 'al mese scorso'
  } else {
    return null
  }
  const prevMinutes = allCompletedSessions
    .filter((s) => sessionDateISO(s) >= start && sessionDateISO(s) <= end)
    .reduce((sum, s) => sum + (s.duration_minutes || 0), 0)
  const diff = totalMinutes - prevMinutes
  const range = start === end ? formatDateShort(start) : `${formatDateShort(start)} – ${formatDateShort(end)}`
  return {
    up: diff > 0,
    text: diff
      ? `${diff > 0 ? '▲' : '▼'} ${formatHours(Math.abs(diff))} in ${diff > 0 ? 'più' : 'meno'} rispetto ${period === 'day' ? 'a ' : ''}${name}`
      : `Come ${period === 'day' ? 'ieri' : period === 'week' ? 'la settimana scorsa' : 'il mese scorso'}`,
    title: `Confronto con ${range}: ${formatHours(prevMinutes)}`,
  }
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
    ...state.dailyActivities.map((a) => localDate(a.created_at)),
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
        <div class="home-ov-head">
          <h2>Attività giornaliere</h2>
          <a href="#attivita-giornaliere" class="home-ov-link">Configura attività ›</a>
        </div>
        <p class="muted st-empty">Nessuna attività giornaliera configurata. Aggiungine una nella sezione <a href="#attivita-giornaliere">Attività giornaliere</a> per tracciarne lo svolgimento giorno per giorno.</p>
      </section>
    `
  }

  const today = isoToday()
  const gridDates = dailyGridDates(state)
  const summaryDates = dailySummaryDates(state, context, gridDates)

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
                  const dowLbl = DAY_NAMES[d.getDay()]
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
    <main class="st-page">
      <div class="bento-grid">
        <section class="card bento-hero st-hero">
          <div class="bento-hero-inner">
            <div class="bento-hero-left">
              <div class="bento-date-badge st-hero-badge">Statistiche</div>
              <div class="bento-hero-sub">
                <span id="st-status" class="muted">Caricamento…</span>
                <span id="st-context" class="muted"></span>
              </div>
            </div>
            <div id="st-periods-slot"></div>
          </div>
        </section>
        <div id="st-body" class="st-body"></div>
      </div>
    </main>
  `

  const status = root.querySelector('#st-status')
  const contextEl = root.querySelector('#st-context')
  const periodsSlot = root.querySelector('#st-periods-slot')
  const body = root.querySelector('#st-body')

  try {
    const {
      data: { session },
    } = await supabase.auth.getSession()
    const userId = session?.user?.id

    const [years, subjects, items, timed, planDays, reviews, dailyActivities, dailyLogs, settings] = await Promise.all([
      listAcademicYears(),
      listAllSubjects(),
      listAllProgramItems(),
      listStudySessions().catch(() => []),
      listFixedPlanDays().catch(() => []),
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
      // Con lo studio segnato solo nel Piano (from_plan): conta nelle ore, non nel numero di sessioni
      sessions: withPlanTime(timed, planDays, subjects),
      reviews,
      dailyActivities,
      dailyLogs,
      dailyLogMap: buildLogMap(dailyLogs),
      dailyOffset: 0,
      editingDailyId: null,
      dailyGoalMinutes: settings?.daily_goal_minutes ?? 180,
    }

    draw(status, contextEl, periodsSlot, body, state)
  } catch (err) {
    status.textContent = 'Errore: ' + err.message
  }
}

function draw(status, contextEl, periodsSlot, body, state) {
  sceneData('statistiche', state)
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
  const timed = filteredSessions.filter((s) => !s.from_plan)
  const timedMinutes = timed.reduce((sum, s) => sum + (s.duration_minutes || 0), 0)
  const today = isoToday()
  const reviewsToday = state.reviews.filter((r) => r.status === 'pending' && r.due_date === today).length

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

  const periodLabel = PERIODS.find((p) => p.id === state.period)?.label || ''
  status.textContent = `${periodLabel} · ${timed.length} sessioni · ${formatHours(totalMinutes)}`
  const ctxParts = []
  if (state.currentYear?.label) ctxParts.push(`Anno ${state.currentYear.label}`)
  if (state.currentSemester?.name) ctxParts.push(state.currentSemester.name)
  contextEl.textContent = ctxParts.length ? `• ${ctxParts.join(' · ')}` : ''

  periodsSlot.innerHTML = `
    <div class="bento-nav-pill st-periods" role="group" aria-label="Periodo">
      ${PERIODS.map(
        (p) =>
          `<button type="button" class="bento-nav-item st-period-btn${p.id === state.period ? ' active' : ''}" data-period="${p.id}">${p.label}</button>`
      ).join('')}
    </div>
  `
  periodsSlot.querySelectorAll('[data-period]').forEach((btn) =>
    btn.addEventListener('click', () => {
      state.period = btn.dataset.period
      state.dailyOffset = 0
      draw(status, contextEl, periodsSlot, body, state)
    })
  )

  // Ore per materia
  const minsBySubject = new Map()
  let noSubjMins = 0
  for (const s of filteredSessions) {
    if (!s.subject_id) noSubjMins += s.duration_minutes || 0
    else minsBySubject.set(s.subject_id, (minsBySubject.get(s.subject_id) || 0) + (s.duration_minutes || 0))
  }
  const subjectsByTime = [...visibleSubjects].sort(
    (a, b) => (minsBySubject.get(b.id) || 0) - (minsBySubject.get(a.id) || 0)
  )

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

  const trend = buildTrend(state.period, filteredSessions, allCompletedSessions)
  const comparison = compareWithPrevious(state.period, totalMinutes, allCompletedSessions)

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
    .sort((a, b) => (b.status === 'in_progress') - (a.status === 'in_progress'))

  // Argomenti difficili (valutazione <= 2 in sessioni o ripassi)
  const difficultItemMap = new Map()
  for (const s of allCompletedSessions) {
    for (const si of s.session_items || []) {
      // Voto dell'argomento se c'è, altrimenti quello della sessione (sessioni vecchie)
      const rating = si.rating ?? s.comprehension_rating
      if (rating != null && rating <= 2 && si.program_items?.title) {
        const sid = s.subject_id || ''
        difficultItemMap.set(si.program_item_id, {
          title: si.program_items.title,
          subject: s.subjects?.name || subjectMap.get(sid)?.name || '',
          subjectId: sid,
          color: s.subjects?.color || subjectMap.get(sid)?.color || '#ff6b5e',
          reason: `Comprensione ${rating}/5`,
        })
      }
    }
  }
  for (const r of state.reviews) {
    if (r.status === 'completed' && r.rating != null && r.rating <= 2 && r.program_items?.title) {
      const sid = r.program_items?.subject_id || ''
      difficultItemMap.set(r.program_item_id, {
        title: r.program_items.title,
        subject: r.program_items.subjects?.name || subjectMap.get(sid)?.name || '',
        subjectId: sid,
        color: r.program_items.subjects?.color || subjectMap.get(sid)?.color || '#ff6b5e',
        reason: `Ripasso ${r.rating}/5`,
      })
    }
  }
  const difficultItems = [...difficultItemMap.values()]

  const avgCompPct = avgComprehension === '—' ? 0 : Math.round((Number(avgComprehension) / 5) * 100)
  const dailyGoalPct =
    state.period === 'day' && state.dailyGoalMinutes > 0
      ? Math.min(100, Math.round((totalMinutes / state.dailyGoalMinutes) * 100))
      : null

  body.innerHTML = `
    <div class="st-kpis">
      <div class="card st-kpi">
        <div class="st-kpi-head">
          <span class="muted">Ore di studio</span>
          <span class="badge">${timed.length} sessioni</span>
        </div>
        <strong>${formatHours(totalMinutes)}</strong>
        ${
          dailyGoalPct != null
            ? `<div class="bento-progress-track"><div class="bento-progress-fill" style="width:${dailyGoalPct}%"></div></div>
               <small class="muted">${dailyGoalPct}% dell'obiettivo (${formatHours(state.dailyGoalMinutes)})</small>`
            : ''
        }
        ${
          comparison
            ? `<small class="${comparison.up ? 'st-up' : 'muted'}" title="${esc(comparison.title)}">${esc(comparison.text)}</small>`
            : `<small class="muted">${timed.length ? `In media ${formatHours(Math.round(timedMinutes / timed.length))} a sessione` : 'Nessuna sessione nel periodo'}</small>`
        }
      </div>

      <div class="card st-kpi">
        <div class="st-kpi-head">
          <span class="muted">Giorni di studio</span>
          <span class="badge">Serie ${streak.current} g</span>
        </div>
        <strong>${activeDates.size}</strong>
        <small class="muted">Serie più lunga: ${streak.best} ${streak.best === 1 ? 'giorno' : 'giorni'}</small>
      </div>

      <div class="card st-kpi">
        <div class="st-kpi-head">
          <span class="muted">Ripassi</span>
          <a href="#ripassi" class="home-ov-link">Apri ›</a>
        </div>
        <strong>${completedReviews.length} svolti</strong>
        <small class="muted">${reviewsToday} da fare oggi</small>
      </div>

      <div class="card st-kpi">
        <div class="st-kpi-head">
          <span class="muted">Comprensione media</span>
          <span class="badge">${ratedSes.length} valutazioni</span>
        </div>
        <strong>${avgComprehension === '—' ? '—' : `${avgComprehension}/5`}</strong>
        <div class="bento-progress-track"><div class="bento-progress-fill" style="width:${avgCompPct}%"></div></div>
      </div>
    </div>

    <div class="st-charts-row">
      <section class="card st-panel">
        <div class="home-ov-head">
          <h2>Ore di studio · ${esc(trend.title)}</h2>
          ${trend.unit === 'giorno' && state.dailyGoalMinutes ? `<span class="st-goal-key muted">Obiettivo ${formatHours(state.dailyGoalMinutes)} al giorno</span>` : ''}
        </div>
        <p class="muted st-panel-desc">${esc(trendSummary(trend))}</p>
        ${renderTrendChart(trend, state.dailyGoalMinutes)}
      </section>

      <section class="card st-panel">
        <div class="home-ov-head">
          <h2>Tipologia di attività</h2>
          <a href="#sessioni" class="home-ov-link">Sessioni ›</a>
        </div>
        ${
          activityEntries.length
            ? `<div class="st-bars-list">
                ${activityEntries
                  .map(([label, v]) => {
                    const pct = Math.round((v.mins / maxActMins) * 100)
                    return `
                      <div class="st-hrow st-hrow-tile">
                        <span class="st-hlabel" title="${esc(label)}">${esc(label)}</span>
                        <span class="badge">${v.count}</span>
                        <div class="pb"><i style="width:${pct}%;background:var(--home-accent)"></i></div>
                        <span class="st-hval">${formatHours(v.mins)}</span>
                      </div>
                    `
                  })
                  .join('')}
              </div>`
            : '<p class="muted st-empty">Nessuna attività classificata nelle sessioni del periodo.</p>'
        }
      </section>
    </div>

    <section class="card st-panel">
      <div class="home-ov-head">
        <h2>Materie</h2>
        <a href="#programma" class="home-ov-link">Programma ›</a>
      </div>
      <p class="muted st-panel-desc">Le ore seguono il periodo scelto; programma e preparazione sono complessivi. La preparazione combina padronanza degli argomenti, esercitazione e valutazioni di sessioni e ripassi.</p>
      ${
        visibleSubjects.length
          ? `<div class="st-prep-grid">
              ${subjectsByTime
                .map((s) => {
                  const sItems = state.items.filter((i) => i.subject_id === s.id)
                  const progPct = subjectProgress(buildTree(sItems))
                  const sSessions = allCompletedSessions.filter((x) => x.subject_id === s.id && !x.from_plan)
                  const sReviews = state.reviews.filter(
                    (r) => r.status === 'completed' && r.program_items?.subject_id === s.id
                  )
                  const prepPct = effectivePreparationScore(sItems, sSessions, sReviews)
                  const mins = minsBySubject.get(s.id) || 0
                  const share = totalMinutes ? Math.round((mins / totalMinutes) * 100) : 0
                  return `
                    <div class="st-prep-card" style="--c:${esc(s.color)}">
                      <div class="st-prep-head">
                        <a href="#programma/${s.id}" class="st-prep-link" title="${esc(s.name)}">${esc(s.name)}</a>
                        <span class="st-prep-hours"><strong>${formatHours(mins)}</strong>${mins ? ` <small class="muted">${share}% del tempo</small>` : ''}</span>
                      </div>
                      <div class="st-prep-bars">
                        ${[
                          ['Programma', progPct],
                          ['Preparazione', prepPct],
                        ]
                          .map(
                            ([label, pct]) => `
                          <div class="st-hrow">
                            <span class="muted st-sub-lbl">${label}</span>
                            <div class="pb"><i style="width:${pct ?? 0}%"></i></div>
                            <span class="st-hval">${pct != null ? pct + '%' : '—'}</span>
                          </div>`
                          )
                          .join('')}
                      </div>
                    </div>
                  `
                })
                .join('')}
            </div>`
          : '<p class="muted st-empty">Nessuna materia configurata.</p>'
      }
      ${noSubjMins ? `<p class="muted st-empty">Sessioni libere, senza materia: ${formatHours(noSubjMins)}</p>` : ''}
    </section>

    ${renderDailyActivitiesCard(state, context)}

    <div class="${difficultItems.length ? 'st-two-col' : ''}">
      <section class="card st-panel">
        <div class="home-ov-head">
          <h2>Argomenti trascurati</h2>
          <span class="badge">${neglectedItems.length > 8 ? `8 di ${neglectedItems.length}` : neglectedItems.length}</span>
        </div>
        <p class="muted st-panel-desc">Non iniziati o in corso, senza nessuna sessione di studio collegata.${difficultItems.length ? '' : ' Nessun argomento difficile segnalato (valutazioni fino a 2 su 5).'}</p>
        ${
          neglectedItems.length
            ? `<div class="st-focus-grid">
                ${neglectedItems
                  .slice(0, 8)
                  .map((i) => {
                    const subj = subjectMap.get(i.subject_id)
                    const statusLbl = i.status === 'in_progress' ? 'In corso' : 'Non iniziato'
                    return `
                      <a href="#programma/${i.subject_id}" class="home-ov-item st-focus-item">
                        <span class="dot" style="background:${esc(subj?.color || 'var(--home-accent)')}"></span>
                        <div class="home-ov-main">
                          <strong>${esc(i.title)}</strong>
                          ${subj ? `<small class="muted">${esc(subj.name)}</small>` : ''}
                        </div>
                        <span class="badge home-ov-badge">${statusLbl}</span>
                      </a>
                    `
                  })
                  .join('')}
              </div>`
            : '<p class="muted st-empty">Nessun argomento trascurato rilevato.</p>'
        }
      </section>

      ${
        difficultItems.length
          ? `<section class="card st-panel">
        <div class="home-ov-head">
          <h2>Argomenti difficili</h2>
          <span class="badge">${difficultItems.length > 8 ? `8 di ${difficultItems.length}` : difficultItems.length}</span>
        </div>
        <p class="muted st-panel-desc">Valutati al massimo 2 su 5 in una sessione o in un ripasso.</p>
        <div class="st-focus-grid">
                ${difficultItems
                  .slice(0, 8)
                  .map(
                    (d) => `
                      <a href="${d.subjectId ? `#programma/${d.subjectId}` : '#annotazioni'}" class="home-ov-item st-focus-item">
                        <span class="dot" style="background:${esc(d.color)}"></span>
                        <div class="home-ov-main">
                          <strong>${esc(d.title)}</strong>
                          ${d.subject ? `<small class="muted">${esc(d.subject)}</small>` : ''}
                        </div>
                        <span class="badge home-ov-badge st-warn-badge">${esc(d.reason)}</span>
                      </a>
                    `
                  )
                  .join('')}
              </div>
      </section>`
          : ''
      }
    </div>
  `

  const redrawPreservingTableScroll = () => {
    const prevScroll = body.querySelector('#st-da-scroll')?.scrollLeft || 0
    draw(status, contextEl, periodsSlot, body, state)
    const nextWrap = body.querySelector('#st-da-scroll')
    if (nextWrap) nextWrap.scrollLeft = prevScroll
  }

  body.querySelector('#st-da-prev')?.addEventListener('click', () => {
    state.dailyOffset += 1
    draw(status, contextEl, periodsSlot, body, state)
  })
  body.querySelector('#st-da-next')?.addEventListener('click', () => {
    if (state.dailyOffset > 0) state.dailyOffset -= 1
    draw(status, contextEl, periodsSlot, body, state)
  })
  body.querySelector('#st-da-today')?.addEventListener('click', () => {
    state.dailyOffset = 0
    draw(status, contextEl, periodsSlot, body, state)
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
        showAlert('Errore: ' + err.message)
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
      showAlert('Errore: ' + err.message)
    }
  })
}
