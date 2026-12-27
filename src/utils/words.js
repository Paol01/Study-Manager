// Confronto fra titoli: lo usano il Piano e il plugin Obsidian

const STOP = new Set(
  (
    'teorema teoremi proposizione definizione definizioni lemma corollario lezione dimostrazione esercizio esercizi ' +
    'esempio esempi proprieta della delle dello degli dalla dalle dagli nella nelle negli alla alle agli con per tra ' +
    'fra sono una uno come cosa quando dato dati'
  ).split(' ')
)

// Parole importanti ridotte alla radice: «matrice» e «matrici» sono la stessa
export function stems(text) {
  return (text || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter((w) => (w.length > 2 || /\d[a-z]|[a-z]\d/.test(w)) && !STOP.has(w) && !/^\d+$/.test(w))
    .map((w) => (w.length > 5 ? w.slice(0, Math.min(7, Math.max(5, w.length - 3))) : w.length > 3 ? w.slice(0, -1) : w))
}
