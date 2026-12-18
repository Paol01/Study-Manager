import { shiftISO } from './daily.js'
import { toISO } from './dates.js'

// Motore dei ripassi: funzioni pure che ricavano tutto dai dati già presenti
// (stato degli argomenti, sessioni, voti, annotazioni, esami), senza salvare nulla.

export const MAX_REVIEWS_PER_DAY = 4

export const RATINGS = [
  { value: 1, label: 'Difficile' },
  { value: 2, label: 'Da rivedere' },
  { value: 3, label: 'Discreto' },
  { value: 4, label: 'Buono' },
  { value: 5, label: 'Ottimo' },
]

const MAX_INTERVAL = 90

// Giorni dopo i quali la memoria stimata scende al 90%, se non ci sono ancora ripassi
const BASE_STABILITY = { to_consolidate: 2, studied: 4, mastered: 12 }

// Quanto si allunga l'intervallo già superato, in base al voto
const GROWTH = { 3: 1.3, 4: 1.8, 5: 2.3 }

export function daysBetween(fromISO, toISODate) {
  return Math.round((new Date(toISODate + 'T12:00:00') - new Date(fromISO + 'T12:00:00')) / 86400000)
}

// Data locale di un timestamp (le date semplici restano invariate)
export function localDate(value) {
  const text = String(value)
  if (text.length <= 10) return text
  const d = new Date(text)
  return toISO(d.getFullYear(), d.getMonth(), d.getDate())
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

// Voto -> giorni al prossimo ripasso. L'intervallo cresce a ogni ripasso riuscito e, se c'è
// un esame, non supera metà del tempo che manca: i ripassi si infittiscono avvicinandosi.
function nextInterval({ rating, gapDays, intervals, examDays = null }) {
  let days
  if (rating <= 2) days = intervals.low
  else {
    const base = rating === 3 ? intervals.mid : intervals.high
    days = Math.max(base, Math.round(Math.max(0, gapDays) * GROWTH[rating]))
  }
  days = Math.min(days, MAX_INTERVAL)
  if (examDays != null && examDays > 0) days = Math.min(days, Math.floor(examDays / 2))
  return Math.max(1, days)
}

// Data del prossimo ripasso per un voto, con il motivo da mostrare
export function planNextReview({ review, rating, index, load, examDate, intervals, today }) {
  const last = index.reviewsOf(review.program_item_id).at(-1)
  const gapDays = daysBetween(last?.date || localDate(review.created_at), today)
  const examDays = examDate ? daysBetween(today, examDate) : null
  const free = nextInterval({ rating, gapDays, intervals })
  const planned = nextInterval({ rating, gapDays, intervals, examDays })
  const date = balancedDate(today, planned, load)
  const why =
    planned < free
      ? `ravvicinato per l’esame tra ${examDays} g`
      : rating <= 2
        ? 'lo rivedi presto'
        : planned > intervals.high
          ? 'lo ricordi bene, quindi l’intervallo si allunga'
          : ''
  return { date, days: daysBetween(today, date), why }
}

// Se l'intervallo è di almeno 4 giorni, sposta di un giorno per evitare giornate troppo piene
function balancedDate(today, days, load) {
  const target = shiftISO(today, days)
  if (days < 4) return target
  return [target, shiftISO(target, -1), shiftISO(target, 1)].reduce((best, iso) =>
    (load.get(iso) || 0) < (load.get(best) || 0) ? iso : best
  )
}

// Curva dell'oblio semplificata: 90% quando scade l'intervallo previsto
function retention(elapsed, stability) {
  return Math.pow(0.9, Math.max(0, elapsed) / Math.max(1, stability))
}

// Raccoglie per ogni argomento sessioni, ripassi e dubbi aperti
export function buildTopicIndex({ items, sessions, reviews, annotations }) {
  const byId = new Map(items.map((i) => [i.id, i]))
  const parents = new Set(items.map((i) => i.parent_id).filter(Boolean))

  const sessionsByItem = new Map()
  for (const s of sessions) {
    if (s.status !== 'completed') continue
    const date = localDate(s.ended_at || s.started_at || s.created_at)
    for (const si of s.session_items || []) {
      const list = sessionsByItem.get(si.program_item_id) || []
      // Voto dell'argomento se c'è, altrimenti quello della sessione (sessioni vecchie)
      list.push({ date, rating: si.rating ?? s.comprehension_rating })
      sessionsByItem.set(si.program_item_id, list)
    }
  }

  const doneByItem = new Map()
  const pendingByItem = new Map()
  for (const r of reviews) {
    if (r.status === 'pending') pendingByItem.set(r.program_item_id, r)
    else {
      const list = doneByItem.get(r.program_item_id) || []
      list.push({ date: localDate(r.completed_at || r.due_date), rating: r.rating })
      doneByItem.set(r.program_item_id, list)
    }
  }

  const doubts = new Set(
    annotations
      .filter((a) => a.kind === 'deepen' && !a.is_resolved && a.program_item_id)
      .map((a) => a.program_item_id)
  )

  const byDate = (a, b) => a.date.localeCompare(b.date)
  return {
    isLeaf: (id) => !parents.has(id),
    inSession: (id) => sessionsByItem.has(id),
    ancestorsOf(id) {
      const out = []
      for (let cur = byId.get(id)?.parent_id; cur && !out.includes(cur); cur = byId.get(cur)?.parent_id) {
        out.push(cur)
      }
      return out
    },
    hasDoubt: (id) => doubts.has(id),
    pendingOf: (id) => pendingByItem.get(id) || null,
    reviewsOf: (id) => [...(doneByItem.get(id) || [])].sort(byDate),
    // Una sessione collegata a un gruppo vale anche per gli argomenti che contiene
    sessionsOf(id) {
      return [id, ...this.ancestorsOf(id)].flatMap((x) => sessionsByItem.get(x) || []).sort(byDate)
    },
  }
}

// Stima della memoria di un argomento; null se non si sa quando è stato studiato
export function estimateMemory(item, index, today) {
  const done = index.reviewsOf(item.id)
  const studied = index.sessionsOf(item.id)
  const last = [...studied, ...done].sort((a, b) => a.date.localeCompare(b.date)).at(-1)
  if (!last) return null

  const pending = index.pendingOf(item.id)
  const lastReview = done.at(-1)
  let stability = BASE_STABILITY[item.status] ?? 3
  if (lastReview && pending) stability = Math.max(1, daysBetween(lastReview.date, pending.due_date))
  else if (last.rating != null) stability *= last.rating / 3

  const elapsed = Math.max(0, daysBetween(last.date, today))
  return { pct: Math.round(retention(elapsed, stability) * 100), elapsed, stability, lastRating: last.rating }
}

// Argomenti studiati ma fuori dai ripassi, dal più urgente, con i motivi del suggerimento.
// Conta come studiato anche un argomento usato in una sessione completata, qualunque sia il suo stato.
export function suggestTopics({ items, selections, exams, index, eligible, today }) {
  const selected = new Set(selections.map((s) => s.program_item_id))
  const examDates = nextExamBySubject(exams, today)
  const passed = new Set(exams.filter((e) => e.status === 'passed').map((e) => e.subject_id))

  const studied = items.filter(
    (i) =>
      !passed.has(i.subject_id) &&
      (index.inSession(i.id) || (index.isLeaf(i.id) && eligible.has(i.status)))
  )
  // Un gruppo si ripassa intero solo se non ci sono suoi argomenti più precisi
  const covered = new Set(studied.flatMap((i) => index.ancestorsOf(i.id)))

  return studied
    .filter(
      (i) =>
        !covered.has(i.id) &&
        !index.pendingOf(i.id) &&
        ![i.id, ...index.ancestorsOf(i.id)].some((id) => selected.has(id))
    )
    .map((item) => {
      const memory = estimateMemory(item, index, today)
      const examDate = examDates.get(item.subject_id) || null
      const examDays = examDate ? daysBetween(today, examDate) : null
      const reasons = []
      let score = memory ? 100 - memory.pct : 25

      if (item.status === 'to_consolidate') {
        score += 15
        reasons.push('da consolidare')
      } else if (item.status === 'mastered') score -= 10
      if (memory?.lastRating != null && memory.lastRating <= 2) {
        score += 20
        reasons.push(`capito ${memory.lastRating}/5`)
      }
      if (index.hasDoubt(item.id)) {
        score += 12
        reasons.push('hai un dubbio aperto')
      }
      if (memory) {
        reasons.push(
          memory.elapsed === 0
            ? 'studiato oggi'
            : memory.elapsed === 1
              ? 'studiato ieri'
              : `studiato ${memory.elapsed} giorni fa`
        )
      } else reasons.push('mai ripassato')
      if (examDays != null && examDays <= 60) {
        score += ((60 - examDays) / 60) * 30
        reasons.push(examDays === 0 ? 'esame oggi' : `esame tra ${examDays} g`)
      }

      return {
        item,
        memory,
        reasons,
        score,
        examDate,
        // Se la memoria è ancora fresca conviene aspettare che inizi a calare
        waitDays: memory ? Math.max(0, Math.ceil(memory.stability - memory.elapsed)) : 0,
        type: item.kind === 'exercise' ? 'exercises' : 'theory',
      }
    })
    .sort((a, b) => b.score - a.score)
}

// Ripassi già previsti per giorno; gli arretrati pesano su oggi
export function reviewLoad(reviews, today) {
  const load = new Map()
  for (const r of reviews) {
    if (r.status !== 'pending') continue
    const iso = r.due_date < today ? today : r.due_date
    load.set(iso, (load.get(iso) || 0) + 1)
  }
  return load
}

// Distribuisce i suggerimenti nei primi giorni liberi, prima dell'esame quando è possibile
export function planTopics(suggestions, load, today) {
  const used = new Map(load)
  return suggestions.map((s) => {
    const lastUseful =
      s.examDate && s.examDate > today ? Math.max(0, daysBetween(today, s.examDate) - 1) : Infinity
    let offset = Math.min(s.waitDays, lastUseful)
    while ((used.get(shiftISO(today, offset)) || 0) >= MAX_REVIEWS_PER_DAY && offset < lastUseful) offset++
    const due_date = shiftISO(today, offset)
    used.set(due_date, (used.get(due_date) || 0) + 1)
    return { ...s, due_date }
  })
}
