import { KINDS } from '../../utils/plan.js'

export const clock = (m) => `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`

// Voci su più note insieme: come titolo hanno il loro tipo
const ON_MANY_NOTES = new Set(['finale', 'ripasso', 'mescolate'])
export const isOnManyNotes = (item) => ON_MANY_NOTES.has(item.type)

// Come si chiama una voce: le carte subito dopo lo studio (fresh) non sono ancora un ripasso
export const kindOf = (item) => (item.fresh ? 'Flashcard' : KINDS[item.type])

// Una voce scritta a mano con delle pause dura meno del suo orario: studied sono i minuti studiati
export const itemsMinutes = (items) => items.reduce((tot, i) => tot + (i.studied || i.end - i.start), 0)

// Titolo di una voce del piano, senza link
export function itemTitle(notes, item) {
  if (isOnManyNotes(item)) return kindOf(item)
  return notes.find((n) => n.id === item.note_ids[0])?.title || 'Nota eliminata'
}
