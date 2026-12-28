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

// Minuti che la stima dava a quello che si è fatto, senza il ritmo di chi studia: confrontati con quelli
// veri lo aggiornano. null se c'è anche solo un ripasso veloce, che non dice quanto dura studiare.
export function expectedMinutes(note, keys) {
  const chosen = openTopics(note).filter((t) => keys.includes(t.key))
  if (chosen.some((t) => isReview(topicsOf(note).find((s) => topicKey(s) === t.key)))) return null
  const minutes = topicsOf(note).length ? chosen.reduce((tot, t) => tot + t.minutes, 0) : minutesLeft(note)
  return Math.round(minutes / (note.pace || 1)) || null
}

// Argomenti scelti, come si salvano nella voce: part è quanto ne era già stato studiato, per annullarla.
// statuses (id → stato del Programma): lo stato scelto a fine sessione, che resta scritto in set.
export function chosenTopics(note, keys, statuses = {}) {
  return sectionProgress(note)
    .filter((s) => !s.known && s.part < 1 && keys.includes(topicKey(s)))
    .map(({ id, title, part }) => ({ ...(id ? { id } : {}), title, part, again: false, ...(statuses[id] ? { set: statuses[id] } : {}) }))
}

const currentParts = (note) => new Map(sectionProgress(note).map((s) => [topicKey(s), s.part]))

// Un argomento lasciato «In corso»: ci si è studiato, ma non è finito
export const isStarted = (topic) => topic.set === 'in_progress'

// Quanto è studiato ogni argomento dopo aver fatto `topics`: Map chiave → parte (0-1)
export function partsOf(note, topics) {
  const parts = currentParts(note)
  for (const t of topics) if (!isStarted(t)) parts.set(topicKey(t), 1)
  return parts
}

// Lo stesso dopo una voce del piano, che di ogni argomento può farne una parte (cover, vedi plan-lessons.js)
export function coveredParts(note, item) {
  const parts = currentParts(note)
  for (const [key, upto] of item.cover) if (parts.has(key)) parts.set(key, Math.max(parts.get(key), upto))
  return parts
}

// Com'erano gli argomenti di una voce del piano prima di farla (was: [chiave, parte])
export const partsBefore = (note, item) => new Map([...currentParts(note), ...(item.was || [])])
export const wasParts = (note, item) => item.cover.map(([key]) => [key, currentParts(note).get(key) || 0])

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
    // Degli argomenti scelti per oggi (pin) possono restarne altri da fare
    ...(done && !(note.plan_pin && spans.some((s) => s.section.pin && partOf(s.section) < 1)) ? NOT_MOVED : {}),
    ...(sections.length ? { [note.program ? 'topics' : 'sections']: ordered } : {}),
    minutes_done: minutes,
    finished_on: complete ? note.finished_on || day : null,
    ...(REDO_KINDS.has(note.kind) ? redoPatch(note, minutes, day, done) : complete ? {} : NO_REVIEWS),
  }
}

// Voci della stessa lezione o segnate insieme: una nota ciascuna nei dati, ma una cosa sola per chi studia.
// group è lo stesso per tutte; quelle segnate prima hanno in comune la sessione.
const blockId = (item) => item?.group || (item?.done && item.manual && item.session) || null
export const isBlock = (items) => items.length > 1 && blockId(items[0]) !== null && items.every((i) => blockId(i) === blockId(items[0]))

// Voci di un giorno con quelle della stessa lezione riunite: [[voce, …], …]
export function blocksOf(items) {
  const found = new Map()
  for (const item of items) {
    const key = blockId(item) || item
    found.set(key, [...(found.get(key) || []), item])
  }
  return [...found.values()]
}

// Tratti di studio di voci riunite: si dividono dove c'è una pausa o dove una è fatta e l'altra no
export function rowsOf(items) {
  const rows = []
  for (const item of items) {
    const last = rows.at(-1)?.at(-1)
    if (last && last.end === item.start && Boolean(last.done) === Boolean(item.done) && blockId(last) && blockId(last) === blockId(item)) rows.at(-1).push(item)
    else rows.push([item])
  }
  return rows
}

// Orario di una o più voci, dalla prima all'ultima
export const spanOf = (items) => ({ start: Math.min(...items.map((i) => i.start)), end: Math.max(...items.map((i) => i.end)) })

export const canRecord = (note) => STUDY_KINDS.has(note.kind) && !note.outside && minutesLeft(note) > 0

// Divide i minuti veri fra le note degli argomenti scelti ([{ note, key, minutes }]), in proporzione a
// quelli previsti: [{ note, keys, minutes }]. La somma resta quella scritta. Con `time` ({ start, end })
// le note stanno una dopo l'altra in quell'orario, che può contenere anche delle pause.
export function shareTime(topics, total, time) {
  const found = new Map()
  for (const { note, key, minutes } of topics) {
    const entry = found.get(note) || { note, keys: [], expected: 0 }
    entry.keys.push(key)
    entry.expected += minutes
    found.set(note, entry)
  }
  const entries = [...found.values()]
  const lengths = divide(total, entries.map((e) => e.expected))
  const spans = time ? divide(time.end - time.start, lengths) : []
  let start = time?.start
  return entries.map(({ note, keys }, i) => {
    const entry = { note, keys, minutes: lengths[i] }
    if (!time) return entry
    start += spans[i]
    return { ...entry, start: start - spans[i], end: start }
  })
}

// Parti intere di `total` in proporzione ai pesi, almeno 1 ciascuna
export function divide(total, weights) {
  let left = total
  let rest = weights.reduce((tot, w) => tot + w, 0)
  return weights.map((w) => {
    const part = Math.max(1, Math.round((left * w) / (rest || 1)))
    left = Math.max(0, left - part)
    rest -= w
    return part
  })
}

// Orario di quello che si è fatto (minuti dalla mezzanotte, null se non si sa) e minuti studiati:
// { start, end, minutes } oppure { problem }. Basta un orario solo: l'altro viene dai minuti.
// Senza orari start ed end mancano, e la voce va nel primo posto libero. latest: non oltre quest'ora.
export function doneTime({ from, to, minutes, latest }) {
  if (from === null && to === null) return minutes >= 1 && minutes <= 720 ? { minutes } : { problem: 'Scrivi a che ora l’hai fatto, o almeno i minuti.' }
  if (from !== null && to !== null && to <= from) return { problem: 'L’ora di fine deve venire dopo quella di inizio.' }
  if ((from === null || to === null) && !(minutes >= 1)) return { problem: `Scrivi anche l’ora di ${to === null ? 'fine' : 'inizio'}, o i minuti.` }
  const start = from ?? to - minutes
  const end = to ?? from + minutes
  if (start < 0 || end > 24 * 60) return { problem: 'Così esce dalla giornata: controlla orario e minuti.' }
  if (end > latest) return { problem: 'Così finisce più tardi di adesso: controlla l’orario.' }
  const studied = minutes || end - start
  if (studied > end - start) return { problem: `In quell’orario ci stanno ${end - start} minuti, non ${studied}.` }
  return { start, end, minutes: studied }
}

// Voci già fatte che cadono in un orario
export const doneBetween = (items, start, end) => items.filter((i) => i.done && i.start < end && i.end > start)

// Fine dell'ultimo posto libero lungo `minutes`, prima di `latest`: due cose non si fanno insieme.
// Se non c'è posto resta `latest`.
export function freeEnd(items, minutes, latest) {
  let end = latest
  for (const item of items.filter((i) => i.done).toSorted((a, b) => b.end - a.end)) {
    if (item.start < end && item.end > end - minutes) end = item.start
  }
  return end >= minutes ? end : latest
}
