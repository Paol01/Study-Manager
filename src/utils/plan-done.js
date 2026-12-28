import {
  isReview,
  minutesLeft,
  NO_REVIEWS,
  noteMinutes,
  NOT_MOVED,
  REDO_KINDS,
  redoPatch,
  ROUNDING,
  sectionProgress,
  sectionSpans,
  topicsOf,
} from './plan.js'
import { isStudied } from './plan-program.js'

// Quello che si è fatto davvero di una nota, argomento per argomento: funzioni pure.
// Un argomento si riconosce dal suo id nel Programma o, nelle note senza Programma, dal titolo.

// Voci di cui si può dire cosa si è fatto: ripassi e simulazioni hanno già i loro voti
export const STUDY_KINDS = new Set(['teoria', 'esercizi', 'codice', 'quesiti', 'domande'])

export const topicKey = (topic) => topic.id || topic.title

// Argomenti ancora da fare di una nota, con i minuti previsti: [{ id, title, key, part, minutes }]
export function openTopics(note) {
  const spans = sectionSpans(topicsOf(note), noteMinutes(note))
  return sectionProgress(note).flatMap((s, i) => {
    const span = spans.find((x) => x.section === topicsOf(note)[i])
    if (!span || s.part >= 1) return []
    return [{ id: s.id, title: s.title, key: topicKey(s), part: s.part, minutes: (span.end - span.start) * (1 - s.part) }]
  })
}

// Argomenti scelti, come si salvano nella voce: part è quanto ne era già stato studiato, per annullarla
export function chosenTopics(note, keys) {
  return sectionProgress(note)
    .filter((s) => !s.known && s.part < 1 && keys.includes(topicKey(s)))
    .map(({ id, title, part }) => ({ ...(id ? { id } : {}), title, part, again: false }))
}

const currentParts = (note) => new Map(sectionProgress(note).map((s) => [topicKey(s), s.part]))

// Quanto è studiato ogni argomento dopo aver fatto `topics`: Map chiave → parte (0-1)
export function partsOf(note, topics) {
  const parts = currentParts(note)
  for (const t of topics) parts.set(topicKey(t), 1)
  return parts
}

// Lo stesso senza più la voce `item`
export function undoneParts(note, item) {
  const parts = currentParts(note)
  for (const t of item.topics || []) parts.set(topicKey(t), t.part || 0)
  return parts
}

// Modifica da salvare quando gli argomenti di una nota sono fatti come dice `parts`. Quelli finiti vanno
// davanti: i minuti fatti si contano dall'inizio. full: i minuti della nota prima di segnarla, che restano
// contati quando è finita; from: i minuti da rimettere annullando una nota senza sotto-argomenti.
export function donePatch(note, parts, { day, full = 0, from = 0, done }) {
  const total = noteMinutes(note)
  const sections = topicsOf(note)
  const partOf = (s) => parts.get(topicKey(s)) || 0
  const place = (s) => (partOf(s) >= 1 ? 0 : partOf(s) > 0 ? 1 : 2)
  const ordered = [...sections].sort((a, b) => place(a) - place(b))
  const spans = sectionSpans(ordered, total)
  const complete = sections.length ? spans.length > 0 && spans.every((s) => partOf(s.section) >= 1) : done
  const studied = sections.length ? spans.reduce((tot, s) => tot + (s.end - s.start) * partOf(s.section), 0) : from
  const minutes = complete ? Math.max(full, total) : Math.min(Math.floor(studied + 0.01), Math.max(0, total - ROUNDING))
  return {
    ...(done ? NOT_MOVED : {}),
    ...(sections.length ? { [note.program ? 'topics' : 'sections']: ordered } : {}),
    minutes_done: minutes,
    finished_on: complete ? note.finished_on || day : null,
    ...(REDO_KINDS.has(note.kind) ? redoPatch(note, minutes, day, done) : complete ? {} : NO_REVIEWS),
  }
}

// Argomenti di teoria che il piano voleva far studiare (items) e che nel Programma adesso sono studiati:
// [{ note, keys, minutes }]. skip: gli id di quelli segnati dal Piano stesso.
export function passedTopics(items, notes, skip) {
  const found = new Map()
  for (const item of items.filter((i) => i.type === 'teoria')) {
    const note = notes.find((n) => n.id === item.note_ids[0])
    const passed = (item.topics || []).filter(({ title, review }) => {
      const topic = note?.program?.find((t) => t.title === title)
      return topic && !review && !skip.has(topic.id) && isStudied(topic) && (isReview(topic) || !topic.missing)
    })
    if (!passed.length) continue
    const minutes = Math.max(5, Math.round(((item.end - item.start) * passed.length) / item.topics.length / 5) * 5)
    const entry = found.get(note) || { note, keys: [], minutes: 0 }
    entry.keys.push(...passed.map(({ title }) => note.program.find((t) => t.title === title).id))
    entry.minutes += minutes
    found.set(note, entry)
  }
  return [...found.values()]
}

export const canRecord = (note) => STUDY_KINDS.has(note.kind) && !note.outside && minutesLeft(note) > 0
