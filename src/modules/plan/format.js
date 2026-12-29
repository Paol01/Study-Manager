import { KINDS } from '../../utils/plan.js'
import { itemMinutes } from '../../utils/study-time.js'

export const clock = (m) => `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`

// Voci su più note insieme: come titolo hanno il loro tipo
const ON_MANY_NOTES = new Set(['finale', 'ripasso', 'mescolate'])
export const isOnManyNotes = (item) => ON_MANY_NOTES.has(item.type)

// Come si chiama una voce: le carte subito dopo lo studio (fresh) non sono ancora un ripasso, e gli esercizi
// prima di ripassare la teoria (first) sono i primi del capitolo
export const kindOf = (item) => (item.fresh ? 'Flashcard' : item.first ? 'Primi esercizi' : KINDS[item.type])

// Tipo di voce del piano → attività della sessione
export const ACTIVITY_OF_TYPE = {
  teoria: 'Studio teorico',
  esercizi: 'Esercizi',
  codice: 'Esercizi',
  quesiti: 'Esercizi',
  domande: 'Riproduzione',
  rivedi: 'Revisione',
  memorizza: 'Riproduzione',
  simulazione: 'Esercizi',
  correzione: 'Revisione',
  ripasso: 'Ripasso programmato',
  mescolate: 'Ripasso programmato',
  rifai: 'Esercizi',
  finale: 'Ripasso programmato',
}

export const itemsMinutes = (items) => items.reduce((tot, i) => tot + itemMinutes(i), 0)

// Titolo di una voce del piano, senza link
export function itemTitle(notes, item) {
  if (isOnManyNotes(item)) return kindOf(item)
  return notes.find((n) => n.id === item.note_ids[0])?.title || 'Nota eliminata'
}
