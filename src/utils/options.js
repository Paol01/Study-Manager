import { buildTree } from './calculations.js'
import { esc } from './html.js'

// Opzioni dei menu a tendina condivise tra le pagine.

export function subjectOptions(subjects, selected) {
  return `<option value="">Nessuna materia</option>${subjects
    .map((s) => `<option value="${s.id}" ${s.id === selected ? 'selected' : ''}>${esc(s.name)}</option>`)
    .join('')}`
}

// Argomenti di una materia nell'ordine del programma, rientrati in base al livello
export function topicOptions(items, subjectId, selected) {
  const walk = (nodes, depth) =>
    nodes
      .map(
        (n) =>
          `<option value="${n.id}" ${n.id === selected ? 'selected' : ''}>${'– '.repeat(depth)}${esc(n.title)}</option>${walk(n.children, depth + 1)}`
      )
      .join('')
  const tree = subjectId ? buildTree(items.filter((i) => i.subject_id === subjectId)) : []
  return `<option value="">${subjectId ? 'Nessun argomento' : 'Scegli prima la materia'}</option>${walk(tree, 0)}`
}
