// Obiettivi del piano: quanta teoria, quanti esercizi e quanti ripassi di una materia si vogliono preparare
// (exams.plan_goals, barre in cima al Piano). Funzioni pure. La percentuale è su tutto il lavoro della
// materia, compreso quello già fatto, così non cambia da un giorno all'altro. Quello che sta oltre
// l'obiettivo non si propone, né nel piano né negli extra.

export const GOALS = { teoria: 'Teoria', esercizi: 'Esercizi', ripassi: 'Ripassi' }
export const GOAL_STEP = 5
// Parte degli esercizi di un capitolo raro che si toglie prima di toccare gli altri capitoli
const RARE_PART = 0.5
const SECOND_ROUND = new Set(['quesiti', 'domande'])
// Un avanzo più corto non merita una voce del piano
const MIN_LEFT = 15

const sum = (list, fn) => list.reduce((tot, x) => tot + fn(x), 0)

// Obiettivi di un esame: 100 dove non si è scelto niente
export function goalsOf(saved) {
  const value = (v) => (Number.isFinite(v) ? Math.min(100, Math.max(0, v)) : 100)
  return Object.fromEntries(Object.keys(GOALS).map((k) => [k, value(saved?.[k])]))
}

export const isFull = (goals) => Object.values(goals).every((v) => v === 100)

// Quanto conta un capitolo di teoria: il suo peso all'esame, o quello di un capitolo che si appoggia a lui
function theoryValues(theory) {
  const values = new Map(theory.map((n) => [n, n.exam_weight || 0]))
  const raise = (note, value, seen) => {
    for (const base of theory.filter((n) => (note.needs || []).includes(n.chapter) && !seen.includes(n))) {
      if (values.get(base) < value) values.set(base, value)
      raise(base, value, [...seen, base])
    }
  }
  for (const n of theory) raise(n, n.exam_weight || 0, [n])
  return values
}

// Capitoli interi fino ad avvicinarsi il più possibile a `goal` (0-100) del totale: prima quelli già cominciati, poi chi esce di più.
// Un capitolo scelto a mano per un giorno resta sempre.
function keepChapters(theory, goal, { size, isStarted, values }) {
  const rank = (n) => (isStarted(n) ? 0 : 1)
  const order = [...theory].sort((a, b) => rank(a) - rank(b) || values.get(b) - values.get(a))
  const wanted = (sum(theory, size) * goal) / 100
  const kept = new Set(theory.filter((n) => n.plan_pin))
  let covered = sum([...kept], size)
  for (const n of order) {
    if (kept.has(n)) continue
    if (covered + size(n) / 2 > wanted) break
    kept.add(n)
    covered += size(n)
  }
  return goal === 100 ? new Set(theory) : kept
}

// Minuti di pratica da fare in tutto di ogni nota. Si toglie prima da quesiti e domande dei capitoli che
// escono di rado (focus sotto 1), dal più raro, poi da metà dei loro esercizi, infine da tutto il resto.
function practiceMinutes(practice, goal, whole, focus) {
  const minutes = new Map(practice.map((n) => [n, whole.get(n)]))
  let cut = (sum(practice, (n) => whole.get(n)) * (100 - goal)) / 100
  const take = (n, m) => {
    minutes.set(n, minutes.get(n) - m)
    cut -= m
  }
  const rare = practice.filter((n) => (focus.get(n.id) ?? 1) < 1).sort((a, b) => a.exam_weight - b.exam_weight)
  for (const n of rare.filter((x) => SECOND_ROUND.has(x.kind))) take(n, Math.min(cut, minutes.get(n)))
  const drills = rare.filter((n) => !SECOND_ROUND.has(n.kind))
  for (const [list, part] of [[drills, RARE_PART], [practice, 1]]) {
    const pool = sum(list, (n) => minutes.get(n) * part)
    const share = pool ? Math.min(1, cut / pool) : 0
    for (const n of list) take(n, minutes.get(n) * part * share)
  }
  return minutes
}

// Obiettivi applicati alle note. left e whole: Map nota (o fase) → minuti che mancano e minuti in tutto,
// focus: Map id → quanto esce un capitolo di pratica rispetto alla media (vedi focusOf). Restituisce:
// - limits: Map nota (o fase) → minuti che mancano per arrivare all'obiettivo
// - unread e unreviewed: note di teoria fuori dall'obiettivo di teoria e da quello dei ripassi
// - totals: Map materia → { teoria, esercizi, ripassi }, ognuno { whole, left }. I ripassi si contano
//   sulla sola teoria che si vuole studiare
export function applyGoals({ notes, exams, left, whole, focus }) {
  const limits = new Map(left)
  const unread = new Set()
  const unreviewed = new Set()
  const totals = new Map()
  const total = (list) => ({ whole: sum(list, (n) => whole.get(n)), left: sum(list, (n) => left.get(n)) })
  const isStarted = (n) => left.get(n) < whole.get(n)
  for (const { subjectId, goals } of exams) {
    const own = notes.filter((n) => n.subject_id === subjectId && n.kind !== 'simulazione' && !n.outside)
    const theory = own.filter((n) => n.kind === 'teoria')
    const practice = own.filter((n) => n.kind !== 'teoria')
    const values = theoryValues(theory)
    const read = keepChapters(theory, goals.teoria, { size: (n) => whole.get(n), isStarted, values })
    const phases = (n) => n.phases || []
    const reviewed = keepChapters([...read], goals.ripassi, {
      // Senza argomenti nel Programma non ci sono fasi: valgono le parole della nota
      size: (n) => sum(phases(n), (p) => whole.get(p)) || whole.get(n),
      isStarted: (n) => phases(n).some(isStarted),
      values,
    })
    for (const n of theory) {
      if (!read.has(n)) {
        unread.add(n)
        limits.set(n, 0)
      }
      if (!reviewed.has(n)) {
        unreviewed.add(n)
        for (const p of phases(n)) limits.set(p, 0)
      }
    }
    if (goals.esercizi < 100) {
      const minutes = practiceMinutes(practice, goals.esercizi, whole, focus)
      for (const n of practice.filter((x) => !x.plan_pin)) {
        const limit = Math.max(0, Math.round(minutes.get(n) - (whole.get(n) - left.get(n))))
        if (limit < left.get(n)) limits.set(n, limit < MIN_LEFT ? 0 : limit)
      }
    }
    totals.set(subjectId, { teoria: total(theory), esercizi: total(practice), ripassi: total([...read].flatMap(phases)) })
  }
  return { limits, unread, unreviewed, totals }
}
