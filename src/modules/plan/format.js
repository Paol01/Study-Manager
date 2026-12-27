import { KINDS } from '../../utils/plan.js'

export const clock = (m) => `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`

// Voci su più note insieme: come titolo hanno il loro tipo
const ON_MANY_NOTES = new Set(['finale', 'ripasso', 'mescolate'])
export const isOnManyNotes = (item) => ON_MANY_NOTES.has(item.type)

export const itemsMinutes = (items) => items.reduce((tot, i) => tot + i.end - i.start, 0)

// Titolo di una voce del piano, senza link
export function itemTitle(notes, item) {
  if (isOnManyNotes(item)) return KINDS[item.type]
  return notes.find((n) => n.id === item.note_ids[0])?.title || 'Nota eliminata'
}
