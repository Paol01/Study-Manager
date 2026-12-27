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
