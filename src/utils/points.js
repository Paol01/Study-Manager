import { buildTree } from './calculations.js'
import { esc } from './html.js'

// Voci degli elenchi del programma (definizioni, proprietà, funzioni… di un argomento).
// Stanno nella tabella "program_points"; services/database.js le restituisce come
// { id, item_id, text, is_known }, già nell'ordine dell'elenco.

// Un testo incollato diventa una voce per riga, senza trattini, punti o numeri iniziali
export function splitPoints(text) {
  return String(text || '')
    .split('\n')
    .map((l) => l.replace(/^\s*(?:[•*–-]|\d+[.)])\s+/, '').trim())
    .filter(Boolean)
}

export function groupPoints(points) {
  const map = new Map()
  for (const p of points) {
    if (!map.has(p.item_id)) map.set(p.item_id, [])
    map.get(p.item_id).push(p)
  }
  return map
}

// Voci di un argomento e di tutti i suoi sotto-argomenti, nell'ordine del programma
export function pointsUnder(itemId, items, pointsByItem) {
  const groups = []
  const visit = (nodes, inside) => {
    for (const n of nodes) {
      const isIn = inside || n.id === itemId
      const points = isIn ? pointsByItem.get(n.id) : null
      if (points?.length) groups.push({ item: n, points })
      visit(n.children, isIn)
    }
  }
  visit(buildTree(items), false)
  return groups
}

// Elenco chiuso da aprire durante un ripasso, per provare prima a ricordare da soli
export function recallHTML(groups, itemId) {
  const total = groups.reduce((sum, g) => sum + g.points.length, 0)
  if (!total) return ''
  return `
    <details class="recall">
      <summary>Cosa devi ricordare (${total} ${total === 1 ? 'voce' : 'voci'})</summary>
      ${groups
        .map(
          (g) => `
        ${g.item.id === itemId ? '' : `<strong class="recall-title">${esc(g.item.title)}</strong>`}
        <ul>${g.points.map((p) => `<li class="${p.is_known ? 'known' : ''}">${esc(p.text)}${p.is_known ? ' <small>la so</small>' : ''}</li>`).join('')}</ul>`
        )
        .join('')}
    </details>
  `
}
