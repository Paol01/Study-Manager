import { buildTree, flattenTree } from './calculations.js'
import { chapterOf, firstPractice, isPhase, MASTERED, minutesLeft, noteFor, noteMinutes, ROUNDING, sectionProgress, withParts, withPhases } from './plan.js'
import { stems } from './words.js'

// Collegamento fra le note di teoria del Piano e gli argomenti del Programma: funzioni pure.
// Una nota è collegata agli argomenti che la aprono (program_items.obsidian_path) e a quelli
// che la elencano fra le loro note (program_notes).

const LEVEL_OF_STATUS = { not_started: 0, in_progress: 1, studied: 2, to_consolidate: 2, mastered: 3 }
// Gli stati del Programma come fasi dello studio, nell'ordine del metodo (vedi MASTERED in plan.js)
const STEPS = ['not_started', 'in_progress', 'studied', 'to_consolidate', 'mastered']
const stepOf = (status) => Math.max(0, STEPS.indexOf(status))
const STEP_OF_LEVEL = [0, 1, 2, MASTERED]
// Dove porta ogni fase della teoria. A «Padroneggiato» ci si arriva solo dicendolo
const REACHED = { teoria: 'in_progress', rivedi: 'studied', memorizza: 'to_consolidate' }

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

// Cambi di stato dopo aver fatto una fase (kind) degli argomenti `ids` di una nota: [[argomento, stato]].
// Uno stato già più avanti resta. Un argomento di più note aspetta di essere riscritto in tutte.
export function phaseChanges(note, kind, ids, notes, links) {
  const status = REACHED[kind]
  const isOpenIn = (n, id) => n.id !== note.id && links.has(n.id) && sectionProgress(n).some((t) => t.id === id && t.missing && !t.known && t.part < 1)
  return (links.get(note.id)?.items || [])
    .filter((item) => ids.includes(item.id) && stepOf(item.status) < stepOf(status))
    .filter((item) => kind !== 'teoria' || !notes.some((n) => isOpenIn(n, item.id)))
    .map((item) => [item, status])
}

const chapterNotes = (note, notes) => notes.filter((n) => n.chapter && chapterOf(n) === chapterOf(note))

// Cambi di stato dopo degli esercizi: finita la prima parte gli argomenti del capitolo sono «Studiato»,
// finito il resto, con la teoria ripassata, «Da consolidare». next: quello che dice già la voce del piano,
// che può avere meno esercizi della nota intera.
export function practiceChanges(note, notes, links, next = null) {
  if (!note.staged && !note.program) return []
  const own = chapterNotes(note, notes)
  const theory = own.filter((n) => n.program)
  // Prima si finisce di riscrivere le lezioni del capitolo
  if (theory.some((n) => minutesLeft(n) > 0)) return []
  const practice = own.filter((n) => !n.program && n.kind !== 'teoria')
  const first = firstPractice(practice.map((n) => ({ id: n.id, kind: n.kind, minutes: noteMinutes(n) })))
  const topics = theory.flatMap((n) => n.program.filter((t) => !t.known))
  const changes = new Map()
  const move = (from, status) => {
    for (const t of topics.filter(from)) {
      const item = theory.flatMap((n) => links.get(n.id)?.items || []).find((i) => i.id === t.id)
      if (item && stepOf(item.status) < stepOf(status)) changes.set(item, status)
    }
  }
  if (next || practice.every((n) => n.finished_on || n.minutes_done + ROUNDING >= (first.get(n.id) || 0))) move((t) => t.step === 1, 'studied')
  if (next === 'to_consolidate' || practice.every((n) => minutesLeft(n) === 0)) move((t) => t.step === 2 && t.re, 'to_consolidate')
  return [...changes]
}

// Segni di una fase sugli argomenti `ids` di una nota, che lo stato nel Programma non dice: teoria già
// ripassata (re), giorno in cui si è memorizzato (memo) e fase raggiunta quando il livello della nota la
// tiene indietro (up, dopo un esame andato male).
export function markPhase(note, kind, ids, day, known = false) {
  const mark = kind === 'rivedi' ? { re: true, up: 2 } : { memo: day, up: known ? MASTERED : 3 }
  return note.program.map((t) => (ids.includes(t.id) ? { ...t, ...mark, step: Math.max(t.step, mark.up) } : t))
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

// Rimette le spunte «so già», le scelte a mano (pin), i segni delle fasi (markPhase) e l'ordine salvati; gli argomenti nuovi entrano dopo quello che li precede
function withSaved(topics, saved) {
  if (!saved?.length) return topics
  const out = saved.flatMap(({ id, known, part, pin, re, memo, up, step }) => {
    const topic = topics.find((t) => t.id === id)
    const marks = Object.entries({ known, part, pin, re, memo, up }).filter(([, value]) => value)
    return topic ? [{ ...topic, ...Object.fromEntries(marks), was: step }] : []
  })
  topics.forEach((topic, i) => {
    if (out.some((t) => t.id === topic.id)) return
    out.splice(out.findIndex((t) => t.id === topics[i - 1]?.id) + 1, 0, topic)
  })
  return out
}

// La fase di ogni argomento (step) viene dal suo stato; da riscrivere (missing) sono solo quelli non
// iniziati. Un livello della nota diverso da quello del Programma, scelto a mano o messo dopo un esame o
// una simulazione andati male, vale per tutti: toglie lavoro o ne rimette, finché la nota non è finita.
function withSteps(topics, note) {
  const chosen = STEP_OF_LEVEL[note.level]
  const { level, program_level: seen } = note
  const isBack = seen !== null && level < seen && !note.finished_on
  return topics.map(({ was, up, re, memo, ...t }) => {
    let step = stepOf(t.status)
    if (seen !== null && level > seen) step = Math.max(step, chosen)
    if (isBack) step = Math.max(Math.min(step, chosen), up || 0)
    // Tornando indietro nel Programma i segni delle fasi non valgono più
    const same = was === undefined || was <= step
    return {
      ...t,
      ...(isBack && up ? { up } : {}),
      ...(re && same && step >= 2 ? { re } : {}),
      ...(memo && same && step >= 3 ? { memo } : {}),
      step,
      missing: step ? 0 : 1,
    }
  })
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
  // Tutto riscritto, anche se segnato a mano: cominciano le flashcard. Non se è già tutto padroneggiato
  const isOver = note.program.every((t) => t.known || t.step === MASTERED)
  return withParts(note, sections, parts, note.finished_on || (isOver ? null : day))
}

// Voci di oggi ancora da fare che non corrispondono più al Programma: un argomento che ha già passato
// quella fase, o esercizi di un capitolo che non ne ha più bisogno
export function isOutdated(item, notes) {
  if (item.done) return false
  const note = noteFor(notes, item)
  if (note?.staged) return minutesLeft(note) === 0
  if (!note?.program || !(item.type === 'teoria' || isPhase(item.type))) return false
  // Voci salvate prima che il piano fosse diviso per lezioni, o prima delle fasi
  if (!item.cover) return true
  return (item.topics || []).some(({ title }) => {
    const topic = note.program.find((t) => t.title === title)
    return !topic || topic.known || !topic.missing
  })
}

// Il Piano segue il Programma. Aggiunge alle note (solo in memoria):
// - program: gli argomenti del Programma di una nota di teoria, al posto dei suoi paragrafi;
// - phases: le fasi dopo la riscrittura (withPhases);
// - staged: pratica di un capitolo che segue le fasi;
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
    note.program = link ? withSteps(withSaved(programTopics(note.sections || [], link.items), note.topics), note) : null
    note.outside = subjects.has(note.subject_id) && (note.kind === 'teoria' ? !link : outside.has(key(note)))
    note.staged = note.kind !== 'teoria' && note.kind !== 'simulazione' && Boolean(note.chapter) && chapters.has(key(note))
    withPhases(note)
  }
  for (const chapter of new Set(notes.filter((n) => n.staged).map(key))) skipPractice(notes.filter((n) => key(n) === chapter))
}

// Esercizi che lo stato degli argomenti dice già fatti, anche se non sono segnati nel piano: chi segna
// «Studiato» ha fatto i primi, chi segna «Padroneggiato» tutti. Se nel piano ce n'è di segnati, contano
// quelli, tranne per gli argomenti padroneggiati. Solo in memoria (raised), finché la nota non si salva.
function skipPractice(notes) {
  const topics = notes.flatMap((n) => (n.program || []).filter((t) => !t.known))
  const words = (list) => list.reduce((tot, t) => tot + t.words, 0)
  const part = (step) => (topics.length ? words(topics.filter((t) => t.step >= step)) / words(topics) : 0)
  const practice = notes.filter((n) => n.staged)
  for (const n of practice) {
    if (n.raised && n.raised.to === n.minutes_done) n.minutes_done = n.raised.from
    n.raised = null
  }
  const isNew = practice.every((n) => !n.minutes_done && !n.finished_on)
  const first = firstPractice(practice.map((n) => ({ id: n.id, kind: n.kind, minutes: noteMinutes(n) })))
  for (const n of practice.filter((x) => !x.finished_on)) {
    const total = noteMinutes(n)
    const early = first.get(n.id) || 0
    const to = Math.round(Math.max(total * part(MASTERED), isNew ? early * part(2) + (total - early) * part(3) : 0))
    if (to > n.minutes_done) Object.assign(n, { raised: { from: n.minutes_done, to }, minutes_done: to })
  }
}
