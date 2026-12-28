import { buildTree, flattenTree } from './calculations.js'
import { isReview, minutesLeft, MISSING, sectionProgress, withParts } from './plan.js'
import { stems } from './words.js'

// Collegamento fra le note di teoria del Piano e gli argomenti del Programma: funzioni pure.
// Una nota è collegata agli argomenti che la aprono (program_items.obsidian_path) e a quelli
// che la elencano fra le loro note (program_notes).

const LEVEL_OF_STATUS = { not_started: 0, in_progress: 1, studied: 2, to_consolidate: 2, mastered: 3 }
export const isStudied = (item) => LEVEL_OF_STATUS[item.status] >= 2

// Map: id della nota → { items }. Un gruppo del Programma (es. «Lezione 4») non ha un suo stato:
// se è collegato a una nota, vale per i suoi argomenti che non hanno già una nota loro.
// Gli argomenti di una nota sono nell'ordine del Programma.
export function programLinks(notes, items, programNotes) {
  const byId = new Map(items.map((i) => [i.id, i]))
  const groups = new Set(items.map((i) => i.parent_id))
  const pathsOf = new Map()
  const add = (path, item) => {
    if (path && item) pathsOf.set(item.id, (pathsOf.get(item.id) || new Set()).add(path))
  }
  for (const item of items) add(item.obsidian_path, item)
  for (const row of programNotes) if (row.kind === 'nota') add(row.vault_path, byId.get(row.program_item_id))

  const byPath = new Map()
  for (const { item: node } of flattenTree(buildTree(items))) {
    const item = byId.get(node.id)
    if (groups.has(item.id)) continue
    let owner = item
    while (owner && !pathsOf.has(owner.id)) owner = byId.get(owner.parent_id)
    for (const path of owner ? pathsOf.get(owner.id) : []) {
      if (!byPath.has(path)) byPath.set(path, [])
      byPath.get(path).push(item)
    }
  }
  const links = new Map()
  for (const note of notes) {
    if (note.kind === 'teoria' && byPath.has(note.vault_path)) links.set(note.id, { items: byPath.get(note.vault_path) })
  }
  return links
}

// Map: id dell'argomento → gruppo principale in cui sta (es. «Lezione 4»), o l'argomento stesso se
// non sta in un gruppo. I gruppi sono nell'ordine del Programma.
export function programPlaces(items) {
  const places = new Map()
  for (const root of buildTree(items)) for (const { item } of flattenTree([root])) places.set(item.id, root)
  return places
}

// Gruppi del Programma da cui vengono delle note, senza ripetizioni e nell'ordine del Programma.
// Esercizi, quesiti e domande seguono la teoria del loro capitolo.
export function placesOf(wanted, { notes, links, places }) {
  const theory = wanted.flatMap((note) =>
    note.kind === 'teoria'
      ? [note]
      : notes.filter((n) => n.kind === 'teoria' && n.chapter && n.chapter === note.chapter && n.subject_id === note.subject_id)
  )
  const found = new Set(theory.flatMap((n) => links.get(n.id)?.items || []).map((i) => places.get(i.id)))
  return [...new Set(places.values())].filter((p) => found.has(p))
}

// Livello secondo il Programma. null: nessun argomento con uno stato, il livello si sceglie a mano
export function levelFromProgram(link) {
  if (!link?.items.length) return null
  const levels = link.items.map((i) => LEVEL_OF_STATUS[i.status] ?? 0)
  const lowest = Math.min(...levels)
  if (lowest >= 2) return lowest
  return levels.reduce((tot, l) => tot + l, 0) / levels.length >= 0.5 ? 1 : 0
}

// Modifica da salvare quando il livello della nota nel Programma è cambiato (program_level), o null.
// Un livello più avanti scelto a mano resta, finché nel Programma non si torna indietro.
export function levelPatch(note, level) {
  if (level === null || note.program_level === level) return null
  const back = note.program_level !== null && level < note.program_level
  return { program_level: level, level: back ? level : Math.max(level, note.level) }
}

// Argomenti da segnare come studiati quando `note` è finita: quelli le cui note sono tutte finite
export function itemsToMark(note, notes, links) {
  return (links.get(note.id)?.items || []).filter(
    (item) =>
      !isStudied(item) && notes.every((n) => !links.get(n.id)?.items.includes(item) || minutesLeft(n) === 0)
  )
}

const SHORT_STOP = new Set('ad ai al ci da di ed il in la le lo ma ne no se si su un'.split(' '))
const wordsAlike = (a, b) => a === b || (Math.min(a.length, b.length) > 4 && (a.startsWith(b) || b.startsWith(a)))
// Nei titoli contano anche le parole di due lettere, come «if» e «do»
export const titleWords = (title) => [
  ...new Set([...stems(title), ...(title.toLowerCase().match(/\b[a-z]{2}\b/g) || []).filter((w) => !SHORT_STOP.has(w))]),
]

// Paragrafo della nota che parla di un argomento: { index, sure }, index -1 se non c'è.
// Una parola che sta in più titoli conta meno; sure = il titolo corrisponde almeno per metà.
function paragraphOf(item, titles) {
  const words = titleWords(item.title)
  const hits = titles.map((t) => words.filter((word) => t.some((w) => wordsAlike(w, word))))
  const times = (word) => hits.filter((h) => h.includes(word)).length
  const scores = hits.map((h) => h.reduce((tot, word) => tot + 1 / times(word), 0))
  const best = Math.max(0, ...scores)
  const index = best ? scores.indexOf(best) : -1
  return { index, sure: index >= 0 && hits[index].length * 2 >= words.length }
}

// Quanto possono crescere, rispetto alla media, gli argomenti che non hanno un loro paragrafo
const LOOSE_MAX = 1.5

// Argomenti del Programma di una nota, nella forma dei sotto-argomenti del Piano:
// [{ id, title, status, words, anchor }]. Le parole di ogni paragrafo si dividono fra i suoi argomenti.
// Quelle dei paragrafi che non corrispondono a nessun titolo vanno agli argomenti rimasti senza
// paragrafo e, quando avanzano, a quelli del paragrafo prima (o dopo). Il totale resta quello della nota.
function programTopics(sections, items) {
  const titles = sections.map((s) => titleWords(s.title))
  const place = items.map((i) => paragraphOf(i, titles))
  const topics = items.map(({ id, title }, i) => {
    const section = place[i].sure ? sections[place[i].index] : null
    return { id, title, status: items[i].status, words: 0, anchor: section ? section.anchor || section.title : '' }
  })
  const inside = (index) => topics.filter((_, i) => place[i].index === index)
  const near = (index) => {
    const taken = sections.map((_, i) => i).filter((i) => inside(i).length)
    const other = taken.findLast((i) => i < index) ?? taken[0]
    return other === undefined ? [] : inside(other)
  }
  const share = (list, words) => list.forEach((t) => (t.words += words / list.length))
  const count = (list) => list.reduce((tot, s) => tot + s.words, 0)

  const loose = inside(-1)
  const orphans = sections.filter((_, i) => !inside(i).length)
  const room = (LOOSE_MAX * count(sections) * loose.length) / topics.length
  const toLoose = loose.length === topics.length ? 1 : Math.min(1, room / (count(orphans) || 1))
  sections.forEach((section, index) => {
    if (!orphans.includes(section)) return share(inside(index), section.words)
    share(loose, section.words * toLoose)
    share(near(index), section.words * (1 - toLoose))
  })
  // Un argomento rimasto senza parole vale quanto il più breve degli altri
  const shortest = Math.min(...topics.filter((t) => t.words).map((t) => t.words))
  for (const t of topics) t.words = Math.max(1, Math.round(t.words || (Number.isFinite(shortest) ? shortest : 1)))
  return topics
}

// Rimette le spunte «so già», le scelte a mano (pin) e l'ordine salvati; gli argomenti nuovi entrano dopo quello che li precede
function withSaved(topics, saved) {
  if (!saved?.length) return topics
  const out = saved.flatMap(({ id, known, part, pin }) => {
    const topic = topics.find((t) => t.id === id)
    return topic ? [{ ...topic, ...(known ? { known } : {}), ...(part ? { part } : {}), ...(pin ? { pin } : {}) }] : []
  })
  topics.forEach((topic, i) => {
    if (out.some((t) => t.id === topic.id)) return
    out.splice(out.findIndex((t) => t.id === topics[i - 1]?.id) + 1, 0, topic)
  })
  return out
}

// Ogni argomento conta secondo il suo stato: quello padroneggiato non entra nel piano, quello
// studiato si ripassa. Un livello della nota diverso da quello del Programma, scelto a mano o messo
// dopo un esame o una simulazione andati male, vale per tutti: toglie lavoro o ne rimette.
function withMissing(topics, note) {
  const chosen = MISSING[note.level]
  const { level, program_level: seen } = note
  const limit = seen === null || level === seen ? (m) => m : level > seen ? (m) => Math.min(m, chosen) : (m) => Math.max(m, chosen)
  return topics.map((t) => ({ ...t, missing: limit(MISSING[LEVEL_OF_STATUS[t.status] ?? 0]) }))
}

// Modifica da salvare quando in una nota già cominciata gli argomenti sono cambiati nel Programma
// dall'ultimo salvataggio (note.topics), o null. Il tempo degli altri argomenti resta contato.
export function topicsPatch(note, day) {
  const saved = note.topics
  if (!note.program || !saved?.length || !(note.minutes_done || note.finished_on)) return null
  const before = new Map(sectionProgress({ ...note, program: saved }).map((s) => [s.id, s]))
  const same = (t) => before.has(t.id) && (before.get(t.id).status ?? t.status) === t.status
  if (note.program.every(same) && saved.length === note.program.length) return null
  const parts = new Map(
    note.program.map((t) => {
      const old = before.get(t.id)
      if (!old || same(t)) return [t, old?.part || 0]
      // Segnare «Studiato» un argomento già fatto nel piano lo conferma soltanto
      const forward = LEVEL_OF_STATUS[t.status] > LEVEL_OF_STATUS[old.status]
      return [t, forward && old.part >= 1 ? 1 : 0]
    })
  )
  // Prima quelli finiti, poi quello cominciato: i minuti fatti si contano dall'inizio
  const place = (t) => (parts.get(t) >= 1 ? 0 : parts.get(t) > 0 ? 1 : 2)
  const sections = [...note.program].sort((a, b) => place(a) - place(b))
  return withParts(note, sections, parts, note.finished_on || day)
}

// Voci di oggi ancora da fare che non corrispondono più al Programma: un argomento uscito dal
// piano, o che adesso è solo da ripassare (o non lo è più)
export function isOutdated(item, notes) {
  if (item.done || item.type !== 'teoria') return false
  const note = notes.find((n) => n.id === item.note_ids[0])
  if (!note?.program) return false
  // Voci salvate prima che il piano fosse diviso per lezioni
  if (!item.cover) return true
  return (item.topics || []).some(({ title, review }) => {
    const topic = note.program.find((t) => t.title === title)
    return !topic || topic.known || !topic.missing || isReview(topic) !== Boolean(review)
  })
}

// Il Piano segue il Programma. Aggiunge alle note (solo in memoria):
// - program: gli argomenti del Programma di una nota di teoria, al posto dei suoi paragrafi;
// - outside: la nota non ha argomenti nel Programma (o è pratica di un capitolo che non ne ha).
// Una materia senza nessun collegamento segue ancora i paragrafi delle note.
export function followProgram(notes, links) {
  const linked = notes.filter((n) => links.has(n.id))
  const subjects = new Set(linked.map((n) => n.subject_id))
  const key = (n) => `${n.subject_id} ${n.chapter}`
  const chapters = new Set(linked.map(key))
  const outside = new Set(notes.filter((n) => n.kind === 'teoria' && !chapters.has(key(n))).map(key))
  for (const note of notes) {
    const link = links.get(note.id)
    note.program = link ? withMissing(withSaved(programTopics(note.sections || [], link.items), note.topics), note) : null
    note.outside = subjects.has(note.subject_id) && (note.kind === 'teoria' ? !link : outside.has(key(note)))
  }
}
