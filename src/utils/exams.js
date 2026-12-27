import { daysBetween, shiftISO } from './daily.js'
import { localDate } from './dates.js'
import { leafPct } from './calculations.js'

// Calcoli della sezione Esami: funzioni pure, nessun accesso ai dati.

export const PACE_WINDOW = 14

export function sortedAppointments(exam) {
  return [...(exam.exam_appointments || [])].sort((a, b) => a.exam_date.localeCompare(b.exam_date))
}

export function futureAppointments(exam, today) {
  return sortedAppointments(exam).filter((a) => a.outcome === 'scheduled' && a.exam_date >= today)
}

// Primo appello utile per ogni materia
export function nextExamBySubject(exams, today) {
  const map = new Map()
  for (const ex of exams) {
    if (!ex.subject_id || ex.status === 'passed') continue
    for (const appt of ex.exam_appointments || []) {
      if (appt.outcome !== 'scheduled' || appt.exam_date < today) continue
      const current = map.get(ex.subject_id)
      if (!current || appt.exam_date < current) map.set(ex.subject_id, appt.exam_date)
    }
  }
  return map
}

// Appelli passati di cui non è ancora stato registrato l'esito
export function appointmentsToConfirm(exam, today) {
  if (exam.status === 'passed') return []
  return sortedAppointments(exam).filter((a) => a.outcome === 'scheduled' && a.exam_date < today)
}

export function parseGrade(grade) {
  const m = String(grade || '').trim().match(/^(\d{1,2})\s*(l|lode)?$/i)
  if (!m) return null
  const n = Number(m[1])
  return n >= 18 && n <= 30 ? n : null
}

export function examCfu(exam) {
  return Number(exam.cfu ?? exam.subjects?.cfu ?? 0) || 0
}

// Media pesata sui CFU; null se non ci sono voti numerici con CFU
export function weightedAverage(rows) {
  const valid = rows.filter((r) => r.grade != null && r.cfu > 0)
  const cfu = valid.reduce((sum, r) => sum + r.cfu, 0)
  return cfu ? valid.reduce((sum, r) => sum + r.grade * r.cfu, 0) / cfu : null
}

// Giorni finali da lasciare al ripasso: circa un sesto del tempo, tra 1 e 7
function reviewBuffer(days) {
  return Math.min(7, Math.max(1, Math.round(days / 6)))
}

// Argomenti al giorno necessari per finire il programma in tempo per una data
export function paceFor(remaining, examDate, today) {
  const days = daysBetween(today, examDate)
  const buffer = reviewBuffer(days)
  const studyDays = Math.max(1, days - buffer)
  return { days, buffer, perDay: remaining / studyDays, finishBy: shiftISO(today, studyDays) }
}

// Situazione di una materia: cosa manca e quanto si è studiato di recente
export function subjectSituation({ subjectId, items, sessions, reviews, annotations, today }) {
  const own = items.filter((i) => i.subject_id === subjectId)
  const parents = new Set(own.map((i) => i.parent_id).filter(Boolean))
  const leaves = own.filter((i) => !parents.has(i.id))
  const done = leaves.filter((i) => leafPct(i) >= 100).length
  const started = leaves.filter((i) => leafPct(i) > 0 && leafPct(i) < 100).length
  const progress = leaves.length
    ? Math.round(leaves.reduce((sum, i) => sum + leafPct(i), 0) / leaves.length)
    : null

  const from = shiftISO(today, -(PACE_WINDOW - 1))
  const ownSessions = sessions.filter((s) => s.status === 'completed' && s.subject_id === subjectId)
  const recent = ownSessions.filter(
    (s) => localDate(s.ended_at || s.started_at || s.created_at) >= from
  )
  const recentTopics = new Set(
    recent.flatMap((s) => (s.session_items || []).map((si) => si.program_item_id))
  )
  const minutes = (list) => list.reduce((sum, s) => sum + (s.duration_minutes || 0), 0)

  return {
    total: leaves.length,
    done,
    started,
    // Lavoro che manca, in argomenti equivalenti: uno a metà vale mezzo argomento
    remaining: leaves.reduce((sum, i) => sum + (100 - Math.min(100, leafPct(i))) / 100, 0),
    progress,
    minutes: minutes(ownSessions),
    recentMinutes: minutes(recent),
    recentPace: recentTopics.size / PACE_WINDOW,
    reviewsToday: reviews.filter(
      (r) => r.status === 'pending' && r.due_date === today && r.program_items?.subject_id === subjectId
    ).length,
    doubts: annotations.filter(
      (a) => a.kind === 'deepen' && !a.is_resolved && a.subject_id === subjectId
    ).length,
  }
}

// Confronta il ritmo recente con quello necessario
export function readiness(situation, pace) {
  if (!situation.total) return { id: 'none', label: 'Programma da inserire' }
  if (!situation.remaining) return { id: 'ok', label: 'Programma completato' }
  const ratio = situation.recentPace / pace.perDay
  if (ratio >= 0.9) return { id: 'ok', label: 'In linea' }
  if (ratio >= 0.5) return { id: 'mid', label: 'Da accelerare' }
  return { id: 'low', label: 'Ritmo insufficiente' }
}

// Ritmo complessivo per finire ogni programma entro la propria scadenza.
// Conta la scadenza più stringente, sommando ciò che va finito prima di ciascuna.
export function overallPace(goals, today) {
  let cumulative = 0
  let max = 0
  for (const g of [...goals].sort((a, b) => a.date.localeCompare(b.date))) {
    cumulative += g.remaining
    max = Math.max(max, paceFor(cumulative, g.date, today).perDay)
  }
  return max
}
