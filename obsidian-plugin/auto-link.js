// Collega da solo gli argomenti del Programma alle note di teoria della stessa materia.
// Funzioni pure: confrontano le parole del titolo dell'argomento con titolo, paragrafi e testo
// delle note. Un argomento segue anche quelli vicini nella stessa lezione, di solito nella stessa nota.

const STOP = new Set(
  (
    'teorema teoremi proposizione definizione definizioni lemma corollario lezione dimostrazione esercizio esercizi ' +
    'esempio esempi proprieta della delle dello degli dalla dalle dagli nella nelle negli alla alle agli con per tra ' +
    'fra sono una uno come cosa quando dato dati'
  ).split(' ')
)
const TITLE_WEIGHT = 4
const SECTION_WEIGHT = 2.5
const TEXT_WEIGHT = 0.4
const TEXT_MAX = 2
const NEAR = 0.3
// Sotto questi valori l'argomento resta da collegare a mano: meglio nessuna nota che quella sbagliata
const MIN_SCORE = 1
const MIN_LEAD = 1.2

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

// Map: parola → quanto conta in una nota
function noteWeights({ name, sections, text }) {
  const weights = new Map()
  const add = (word, weight) => weights.set(word, Math.max(weights.get(word) || 0, weight))
  for (const w of stems(name)) add(w, TITLE_WEIGHT)
  for (const s of sections) for (const w of stems(s.title)) add(w, SECTION_WEIGHT)
  const counts = new Map()
  for (const w of stems(text)) counts.set(w, (counts.get(w) || 0) + 1)
  for (const [w, n] of counts) add(w, Math.min(TEXT_MAX, TEXT_WEIGHT * Math.log2(1 + n)))
  return weights
}

// Argomenti senza una nota loro o di un gruppo sopra: quelli da collegare.
// skip: id già collegati da soli una volta, che non si toccano più (forse sono stati scollegati a mano).
export function unlinkedItems(items, programNotes, skip) {
  const byId = new Map(items.map((i) => [i.id, i]))
  const groups = new Set(items.map((i) => i.parent_id))
  const linked = new Set(programNotes.map((n) => n.program_item_id))
  const hasNote = (item) => {
    for (let node = item, guard = 10; node && guard > 0; node = byId.get(node.parent_id), guard--) {
      if (node.obsidian_path || linked.has(node.id)) return true
    }
    return false
  }
  return items.filter((i) => !groups.has(i.id) && !skip.has(i.id) && stems(i.title).length && !hasNote(i))
}

// Abbinamenti sicuri per gli argomenti `targets` di una materia: [{ id, path }].
// items: tutti gli argomenti della materia, in ordine. notes: [{ path, name, sections, text }].
export function matchNotes(items, targets, notes) {
  if (!notes.length) return []
  const docs = notes.map(noteWeights)
  const spread = new Map()
  for (const doc of docs) for (const w of doc.keys()) spread.set(w, (spread.get(w) || 0) + 1)
  const own = new Map(
    items.map(({ id, title }) => {
      const words = [...new Set(stems(title))]
      const score = (doc) =>
        words.reduce((tot, w) => tot + (doc.has(w) ? doc.get(w) * Math.log(1 + notes.length / spread.get(w)) : 0), 0)
      return [id, docs.map((doc) => score(doc) / Math.sqrt(words.length || 1))]
    })
  )
  const out = []
  for (const item of targets) {
    const siblings = item.parent_id ? items.filter((i) => i.parent_id === item.parent_id) : []
    const place = siblings.indexOf(item)
    const ranked = notes
      .map((note, n) => {
        let near = own.get(item.parent_id)?.[n] || 0
        siblings.forEach((s, i) => {
          if (s !== item) near += own.get(s.id)[n] / (1 + Math.abs(i - place))
        })
        return { path: note.path, score: own.get(item.id)[n] + NEAR * near }
      })
      .sort((a, b) => b.score - a.score)
    const [best, second] = ranked
    if (best.score >= MIN_SCORE && best.score >= MIN_LEAD * (second?.score || 0)) out.push({ id: item.id, path: best.path })
  }
  return out
}
