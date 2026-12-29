import { shiftISO } from './daily.js'
import { afterItems, isPhase, minutesLeft, noteFor, noteMinutes, PIN_MINUTES, piecesBetween, sectionSpans, topicsOf, withPhases } from './plan.js'
import { coveredParts, donePatch, openTopics, shareTime } from './plan-done.js'

// Voci di oggi da fare a un'ora scelta dallo studente (timed): funzioni pure. Stanno in plan_days.items come
// le altre, ma un ricalcolo non le sposta: il piano si mette intorno. L'orario è quello scelto, anche se la
// stima è diversa: work sono i minuti di lavoro che la voce copre secondo la stima.

// Una voce più corta non vale un orario
export const MIN_TIMED = 15
// Dopo una voce con il suo orario si stacca, e prima se si studia già da un po'
const BREAK = 15
const LONG_STUDY = 60

export const isTimed = (item) => Boolean(item.timed) && !item.done

const topicsFrom = (list) => ({
  topics: list.map(({ id, title, part }) => ({ id, title, again: part > 0 })),
  cover: list.map((t) => [t.id, 1]),
})

// Orario di una cosa da fare, in minuti: { start, end } o { problem }; {} se non se n'è scelto uno.
// Basta l'inizio: la fine viene da minutes, il tempo previsto. busy: le voci di oggi con un orario fermo.
export function timedSpan({ from, to, minutes, now, busy }) {
  if (from === null && to === null) return {}
  if (from === null) return { problem: 'Scrivi anche a che ora vuoi cominciare.' }
  const end = to ?? from + Math.max(MIN_TIMED, minutes)
  if (end <= from) return { problem: 'L’ora di fine deve venire dopo quella di inizio.' }
  if (end >= 24 * 60) return { problem: 'Così esce dalla giornata: controlla l’orario.' }
  if (end - from < MIN_TIMED) return { problem: `Servono almeno ${MIN_TIMED} minuti.` }
  if (end <= now) return { problem: 'Quest’orario è già passato: se l’hai fatto, scegli «L’ho già fatto».' }
  const clash = busy.find((i) => i.start < end && i.end > from)
  return clash ? { clash } : { start: from, end }
}

// Voci da aggiungere. topics: argomenti scelti ({ key, note, minutes }, vedi openTopics); note: una nota di
// esercizi o domande, o di teoria senza Programma. Una voce per nota, una dopo l'altra nell'orario; quelle
// degli argomenti hanno lo stesso group, perché per chi studia sono una cosa sola.
export function timedItems(topics, note, { start, end }) {
  const total = end - start
  const work = note ? Math.min(minutesLeft(note), topics.length ? PIN_MINUTES : total) : 0
  const entries = shareTime([...topics, ...(note ? [{ note, key: null, minutes: work }] : [])], total, { start, end })
  const group = entries.filter((e) => e.note !== note).length > 1 ? crypto.randomUUID() : null
  return entries.map(({ note: own, keys, start: from, end: to }) => {
    const item = { id: crypto.randomUUID(), type: own.kind, subject_id: own.subject_id, note_ids: [own.id], start: from, end: to, done: false, timed: true }
    if (own !== note) {
      const chosen = openTopics(own).filter((t) => keys.includes(t.key))
      return { ...item, ...topicsFrom(chosen), work: Math.round(chosen.reduce((tot, t) => tot + t.minutes, 0)), ...(group ? { group } : {}) }
    }
    const minutes = Math.min(minutesLeft(own), to - from)
    const pieces = piecesBetween(sectionSpans(topicsOf(own), noteMinutes(own)), own.minutes_done, own.minutes_done + minutes)
    return { ...item, topics: pieces.filter((p) => !p.hidden).map(({ title, again }) => ({ title, again })), work: minutes }
  })
}

// Le voci con un orario che valgono ancora: gli argomenti finiti nel frattempo escono dalla loro voce,
// e una voce senza più niente da fare sparisce
export function openTimed(items, notes, now) {
  return items
    .filter((i) => isTimed(i) && i.end > now)
    .flatMap((item) => {
      const note = noteFor(notes, item)
      if (!note || !minutesLeft(note)) return []
      if (!item.cover) return [item]
      const left = openTopics(note).filter((t) => item.cover.some(([key]) => key === t.key))
      return left.length ? [{ ...item, ...topicsFrom(left) }] : []
    })
}

// Le note come saranno dopo quelle voci. Degli argomenti contano quelli scelti, ovunque siano nella nota
export function afterTimed(notes, items, day) {
  return items.filter(isTimed).reduce((list, item) => {
    const note = list.find((n) => n.id === item.note_ids[0])
    if (!note) return list
    if (!item.cover || isPhase(item.type)) return afterItems(list, [{ ...item, start: 0, end: item.work }], day)
    const patch = donePatch(note, coveredParts(note, item), { day, full: noteMinutes(note), done: true })
    const next = { ...note, ...patch, ...(note.program ? { program: patch.topics } : {}) }
    return list.map((n) => (n === note ? withPhases(next) : n))
  }, notes)
}

// Le note per il resto di oggi: quello che ha già un orario non si ripete. Una nota che con quella voce
// finisce aspetta domani, altrimenti le sue flashcard e i suoi esercizi potrebbero venire prima dello studio.
export function besideTimed(notes, items, day) {
  const timed = new Set(items.filter(isTimed).map((i) => i.note_ids[0]))
  const after = afterTimed(notes, items, day)
  return notes.map((note, i) => {
    if (!timed.has(note.id)) return note
    const ends = items.some((x) => isTimed(x) && x.note_ids[0] === note.id && !minutesLeft(noteFor(after, x)))
    return ends && !minutesLeft(after[i]) ? withPhases({ ...note, plan_from: shiftISO(day, 1), plan_pin: false }) : after[i]
  })
}

// Le ore di studio senza quelle già occupate da una voce con il suo orario
export function freeBlocks(blocks, items) {
  return items.filter(isTimed).reduce(
    (list, { start, end }) =>
      list.flatMap((b) => {
        if (!b.is_study || b.end_minutes <= start || b.start_minutes >= end + BREAK) return [b]
        const before = start - b.start_minutes > LONG_STUDY ? start - BREAK : start
        return [
          { ...b, end_minutes: before },
          { ...b, start_minutes: end + BREAK },
        ].filter((x) => x.end_minutes > x.start_minutes)
      }),
    blocks
  )
}

// Le voci di un giorno divise dove c'è una voce con il suo orario: niente può scavalcarla
export function aroundTimed(items, timed) {
  const starts = timed.map((i) => i.start).sort((a, b) => a - b)
  const parts = new Map()
  for (const item of items) {
    const key = starts.filter((s) => s <= item.start).length
    parts.set(key, [...(parts.get(key) || []), item])
  }
  return [...parts].sort(([a], [b]) => a - b).map(([, list]) => list)
}
