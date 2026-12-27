import { minutesLeft } from './plan.js'

// Collegamento fra le note di teoria del Piano e gli argomenti del Programma: funzioni pure.
// Una nota è collegata agli argomenti che la aprono (program_items.obsidian_path) e a quelli
// che la elencano fra le loro note (program_notes).

const LEVEL_OF_STATUS = { not_started: 0, in_progress: 1, studied: 2, to_consolidate: 2, mastered: 3 }
const isStudied = (item) => LEVEL_OF_STATUS[item.status] >= 2

// Map: id della nota → { items }. Un gruppo del Programma (es. «Lezione 4») non ha un suo stato:
// se è collegato a una nota, vale per i suoi argomenti che non hanno già una nota loro.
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
  for (const item of items) {
    if (groups.has(item.id)) continue
    let node = item
    while (node && !pathsOf.has(node.id)) node = byId.get(node.parent_id)
    for (const path of node ? pathsOf.get(node.id) : []) {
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

// Livello secondo il Programma. null: nessun argomento con uno stato, il livello si sceglie a mano
export function levelFromProgram(link) {
  if (!link?.items.length) return null
  const levels = link.items.map((i) => LEVEL_OF_STATUS[i.status] ?? 0)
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
