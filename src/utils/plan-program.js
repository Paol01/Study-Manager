import { minutesLeft } from './plan.js'

// Collegamento fra le note di teoria del Piano e gli argomenti del Programma: funzioni pure.
// Una nota è collegata agli argomenti che la aprono (program_items.obsidian_path) e a quelli
// che la elencano fra le loro note (program_notes).

const LEVEL_OF_STATUS = { not_started: 0, in_progress: 1, studied: 2, to_consolidate: 2, mastered: 3 }
const isStudied = (item) => LEVEL_OF_STATUS[item.status] >= 2

// Map: id della nota → { items, partial }. partial: la nota copre anche un gruppo del Programma
// che contiene argomenti di altre note; il gruppo non ha un suo stato e conta come non studiato.
export function programLinks(notes, items, programNotes) {
  const byId = new Map(items.map((i) => [i.id, i]))
  const childrenOf = (item) => items.filter((i) => i.parent_id === item.id)
  const byPath = new Map()
  const add = (path, item) => {
    if (path && item) byPath.set(path, (byPath.get(path) || new Set()).add(item))
  }
  for (const item of items) add(item.obsidian_path, item)
  for (const row of programNotes) if (row.kind === 'nota') add(row.vault_path, byId.get(row.program_item_id))
  const links = new Map()
  for (const note of notes) {
    const linked = byPath.get(note.vault_path)
    if (note.kind !== 'teoria' || !linked) continue
    links.set(note.id, {
      items: [...linked].filter((i) => !childrenOf(i).length),
      partial: [...linked].some((i) => childrenOf(i).some((c) => !linked.has(c))),
    })
  }
  return links
}

// Livello secondo il Programma. null: nessun argomento con uno stato, il livello si sceglie a mano
export function levelFromProgram(link) {
  if (!link?.items.length) return null
  const levels = [...link.items.map((i) => LEVEL_OF_STATUS[i.status] ?? 0), ...(link.partial ? [0] : [])]
  const lowest = Math.min(...levels)
  if (lowest >= 2) return lowest
  return levels.reduce((tot, l) => tot + l, 0) / levels.length >= 0.5 ? 1 : 0
}

// Modifica da salvare quando il Programma è cambiato dall'ultima volta (program_level), o null.
// Un argomento andato avanti può solo togliere lavoro e uno tornato indietro solo rimetterne:
// così il tempo già studiato nel Piano e i livelli scelti a mano non si perdono.
export function levelPatch(note, level) {
  if (level === null || note.program_level === level) return null
  const seen = { program_level: level }
  const reset = { level, minutes_done: 0, finished_on: null, reviews_done: 0 }
  const change = minutesLeft({ ...note, ...reset }) - minutesLeft(note)
  const first = note.program_level === null
  const forward = first || level > note.program_level
  if (forward ? change < 0 : change > 0) return { ...seen, ...reset }
  return seen
}

// Argomenti da segnare come studiati quando `note` è finita: quelli le cui note sono tutte finite
export function itemsToMark(note, notes, links) {
  return (links.get(note.id)?.items || []).filter(
    (item) =>
      !isStudied(item) && notes.every((n) => !links.get(n.id)?.items.includes(item) || minutesLeft(n) === 0)
  )
}
