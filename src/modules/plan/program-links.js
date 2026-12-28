import { esc } from '../../utils/html.js'
import { flashcardsUrl } from '../../utils/obsidian.js'
import { placesOf } from '../../utils/plan-program.js'

// Rimandi dal Piano al Programma: la lezione, o il tema, da cui viene ogni voce.

// Lezioni mostrate in una riga: le altre si aprono con un clic
const MAX_PLACES = 6

// «Lezione 15» non va a capo prima del numero
const glue = (text) => text.replace(/ (?=\d)/g, '\u00a0')

const placeLink = (place, label = place.title) =>
  `<a class="pl-prog" href="#programma/${place.subject_id}/${place.id}" title="Apri nel Programma: ${esc(place.title)}">${esc(glue(label))}</a>`

// «Flashcard (17)»: le carte di tutta la lezione, anche se nella voce c'è solo un suo argomento o se la
// lezione sta in più note
function cardsHTML(state, place) {
  const keys = new Set()
  const notes = state.notes.filter((note) => {
    if (note.subject_id !== place.subject_id) return false
    const own = Object.entries(note.topic_cards || {}).flatMap(([id, cards]) => (state.places.get(id) === place ? cards : []))
    own.forEach((key) => keys.add(key))
    return own.length > 0
  })
  if (!keys.size) return ''
  return ` · <a class="pl-cards" href="${esc(flashcardsUrl(notes, { only: [...keys] }))}" title="Apri in Obsidian le flashcard di ${esc(place.title)}">Flashcard (${keys.size})</a>`
}

// Argomenti divisi per lezione, ognuna con le sue flashcard. topics: [{ id, html }], id = argomento del
// Programma, se c'è. Senza collegamenti al Programma resta il solo elenco.
export function byPlaceHTML(state, topics) {
  const groups = new Map()
  for (const topic of topics) {
    const place = state.places.get(topic.id) || null
    groups.set(place, [...(groups.get(place) || []), topic])
  }
  const text = (list) => list.map((t) => t.html).join(' · ')
  return [...groups]
    .map(([place, list]) => {
      if (!place) return groups.size > 1 ? `<div class="pl-lesson">${text(list)}</div>` : text(list)
      // Un argomento che nel Programma non sta in un gruppo ha già il suo titolo nell'elenco
      const alone = list.length === 1 && list[0].id === place.id
      return `<div class="pl-lesson">${placeLink(place, alone ? 'Nel Programma' : place.title)}${cardsHTML(state, place)}: ${text(list)}</div>`
    })
    .join('')
}

// «Nel Programma: Lezione 15 · Lezione 17» per le voci che non elencano argomenti del Programma
export function placesHTML(state, notes) {
  const links = placesOf(notes, state).map((p) => placeLink(p))
  if (!links.length) return ''
  const rest = links.length > MAX_PLACES + 1 ? links.splice(MAX_PLACES) : []
  const more = rest.length ? `<details class="pl-more"><summary>e altre ${rest.length} parti</summary>${rest.join(' · ')}</details>` : ''
  return `<div class="pl-lesson"><span class="muted">Nel Programma:</span> ${links.join(' · ')}${more}</div>`
}
