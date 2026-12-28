export const STATUSES = [
  { id: 'not_started', label: 'Non iniziato', pct: 0 },
  { id: 'in_progress', label: 'In corso', pct: 50 },
  { id: 'studied', label: 'Studiato', pct: 100 },
  { id: 'to_consolidate', label: 'Da consolidare', pct: 100 },
  { id: 'mastered', label: 'Padroneggiato', pct: 100 },
]

export const KINDS = [
  { id: 'topic', label: 'Argomento' },
  { id: 'exercise', label: 'Esercizio' },
  { id: 'proof', label: 'Dimostrazione' },
  { id: 'other', label: 'Altro' },
]

// Trasforma la lista piatta in un albero
export function buildTree(items) {
  const byId = new Map(items.map((i) => [i.id, { ...i, children: [] }]))
  const roots = []
  for (const node of byId.values()) {
    const parent = node.parent_id && byId.get(node.parent_id)
    if (parent) parent.children.push(node)
    else roots.push(node)
  }
  return roots
}

// Elementi nell'ordine del programma: ogni argomento è seguito dai suoi sottoargomenti
export function flattenTree(nodes, depth = 0) {
  return nodes.flatMap((n) => [{ item: n, depth }, ...flattenTree(n.children, depth + 1)])
}

// Percentuale di un elemento senza figli: valore manuale, altrimenti derivato dallo stato
export function leafPct(item) {
  if (item.completion_pct != null) return item.completion_pct
  return STATUSES.find((s) => s.id === item.status)?.pct ?? 0
}

function leaves(node) {
  return node.children.length ? node.children.flatMap(leaves) : [node]
}

function average(list) {
  return Math.round(list.reduce((sum, l) => sum + leafPct(l), 0) / list.length)
}

// Un gruppo vale la media delle sue foglie: nessun doppio conteggio
export function nodeProgress(node) {
  return average(leaves(node))
}

export function subjectProgress(roots) {
  const all = roots.flatMap(leaves)
  return all.length ? average(all) : null
}

// Colore continuo: 0% rosso, 50% arancio/giallo, 100% verde
export function pctColor(pct) {
  const p = Math.max(0, Math.min(100, pct ?? 0))
  return `hsl(${Math.round(p * 1.2)} 70% 45%)`
}