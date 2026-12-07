import { supabase } from '../../config/supabase.js'
import {
  listAcademicYears,
  listSemesters,
  listAllSubjects,
  listAllProgramItems,
  listStudySessions,
  listReviews,
  getSettings,
} from '../../services/database.js'
import { buildTree, subjectProgress, pctColor } from '../../utils/calculations.js'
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

    const [years, subjects, items, sessions, reviews, settings] = await Promise.all([
      listAcademicYears(),
      listAllSubjects(),
      listAllProgramItems(),
      listStudySessions().catch(() => []),
      listReviews().catch(() => []),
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
      draw(status, body, state)
    })
  )
}
