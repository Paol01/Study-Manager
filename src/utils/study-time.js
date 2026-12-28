import { localDate } from './dates.js'

// Tempo studiato: funzioni pure. Il timer (study_sessions) e le voci fatte del Piano (plan_days) possono
// parlare delle stesse ore: qui si contano una volta sola, così ogni pagina mostra gli stessi minuti.

// Minuti di una voce del piano. Fatta con il timer valgono quelli veri (real); scritta a mano con delle
// pause quelli studiati (studied), meno del suo orario.
export const itemMinutes = (item) => (item.done && item.real) || item.studied || item.end - item.start

// Scarti di arrotondamento quando i minuti di una sessione si dividono fra più voci
const ROUNDING = 2

const sessionDay = (s) => localDate(s.ended_at || s.started_at || s.created_at)

export const daySessions = (sessions, day) => sessions.filter((s) => sessionDay(s) === day)

// Una sessione sul suo giorno: { subjectId, topics, start, end, left }, in minuti dalla mezzanotte
// (topics: i titoli degli argomenti scelti nel riepilogo; left: minuti non ancora abbinati a una voce).
// Se i minuti scritti a mano non stanno fra inizio e fine, finiscono alla fine.
function onDay(session, day) {
  const midnight = new Date(`${day}T00:00:00`).getTime()
  const at = (value) => (new Date(value).getTime() - midnight) / 60000
  const minutes = session.duration_minutes || 0
  const end = at(session.ended_at || session.started_at || session.created_at)
  const start = Math.min(session.started_at ? at(session.started_at) : end, end - minutes)
  const topics = new Set((session.session_items || []).map((si) => si.program_items?.title).filter(Boolean))
  return { subjectId: session.subject_id, topics, start, end, left: minutes }
}

// Studio già segnato quel giorno (rows: le righe di withPlanTime()) nello stesso orario: [{ row, start, end }]
export function studiedBetween(rows, day, start, end) {
  return rows
    .filter((s) => s.status === 'completed' && sessionDay(s) === day)
    .map((row) => ({ row, ...onDay(row, day) }))
    .filter((t) => Math.min(t.end, end) - Math.max(t.start, start) > ROUNDING)
}

// Una voce senza orario può essere stata studiata in quella sessione? Se la sessione dice quali argomenti ha
// trattato, solo quando ne hanno uno in comune: altrimenti sono ore diverse. Con i minuti veri del timer (real) sì.
const canCover = (timer, item) => item.real || !timer.topics.size || (item.topics || []).some((t) => timer.topics.has(t.title))

// Minuti delle voci fatte di un giorno che il timer non ha contato: [{ item, minutes }].
// sessions: le sessioni svolte quel giorno.
export function offTimer({ day, items, extras }, sessions) {
  const done = [...(items || []), ...(extras || [])].filter((i) => i.done)
  const timers = sessions.map((s) => onDay(s, day))
  const found = []
  const add = (item, minutes) => {
    if (minutes > ROUNDING) found.push({ item, minutes: Math.round(minutes) })
  }
  // Voci scritte a mano con il loro orario: non conta la parte in cui il timer era già acceso, né quella
  // di un'altra voce nello stesso orario
  const placed = done.filter((i) => i.manual && !i.guess)
  for (const [index, item] of placed.entries()) {
    let rest = itemMinutes(item)
    const overlap = (x) => Math.max(0, Math.min(x.end, item.end) - Math.max(x.start, item.start))
    for (const t of timers) {
      // Una sessione può essere stata salvata molto dopo la fine: copre al massimo i suoi minuti
      const part = Math.min(rest, t.left, overlap(t))
      t.left -= part
      rest -= part
    }
    for (const other of placed.slice(0, index)) rest -= Math.min(rest, itemMinutes(other), overlap(other))
    add(item, rest)
  }
  // Delle altre si sa la durata ma non quando: prima usano il tempo del timer sulla stessa materia
  // rimasto libero, poi quello delle sessioni senza materia. Per prime quelle che hanno seguito il timer
  const others = done.filter((i) => !placed.includes(i)).sort((a, b) => Boolean(b.real) - Boolean(a.real))
  for (const item of others) {
    let rest = itemMinutes(item)
    for (const subjectId of [item.subject_id, null]) {
      for (const t of timers.filter((x) => (x.subjectId ?? null) === subjectId && canCover(x, item))) {
        const part = Math.min(rest, t.left)
        t.left -= part
        rest -= part
      }
    }
    add(item, rest)
  }
  return found
}

// Sessioni svolte di ogni giorno
function byDay(sessions) {
  const days = new Map()
  for (const s of sessions) {
    if (s.status === 'completed') days.set(sessionDay(s), [...(days.get(sessionDay(s)) || []), s])
  }
  return days
}

// Minuti studiati in ogni giorno, fra timer e Piano: Map giorno → minuti
export function studyMinutes(sessions, days) {
  const sessionsOn = byDay(sessions)
  const sum = (list, key) => list.reduce((tot, x) => tot + (x[key] || 0), 0)
  const totals = new Map([...sessionsOn].map(([day, list]) => [day, sum(list, 'duration_minutes')]))
  for (const row of days) {
    const rest = sum(offTimer(row, sessionsOn.get(row.day) || []), 'minutes')
    if (rest) totals.set(row.day, (totals.get(row.day) || 0) + rest)
  }
  return totals
}

// Minuti studiati di una materia, fra timer e Piano
export function subjectMinutes(sessions, days, subjectId) {
  return withPlanTime(sessions, days, [])
    .filter((s) => s.subject_id === subjectId && s.status === 'completed')
    .reduce((tot, s) => tot + (s.duration_minutes || 0), 0)
}

// Le sessioni più lo studio segnato solo nel Piano, nella stessa forma e con `from_plan`: sono minuti
// in più, non sessioni da contare o da modificare.
export function withPlanTime(sessions, days, subjects) {
  const sessionsOn = byDay(sessions)
  const subjectOf = new Map(subjects.map((s) => [s.id, s]))
  const at = (day, minutes) => new Date(`${day}T00:00:00`).getTime() + Math.min(minutes, 24 * 60 - 1) * 60000
  const rows = days.flatMap((row) =>
    offTimer(row, sessionsOn.get(row.day) || []).map(({ item, minutes }) => ({
      id: `piano-${item.id}`,
      from_plan: true,
      subject_id: item.subject_id,
      subjects: subjectOf.get(item.subject_id) || null,
      status: 'completed',
      started_at: new Date(at(row.day, item.start)).toISOString(),
      ended_at: new Date(at(row.day, item.end)).toISOString(),
      duration_minutes: minutes,
      activity_types: [],
      session_items: [],
      notes: 'Dal Piano, senza timer',
    }))
  )
  return [...sessions, ...rows]
}
