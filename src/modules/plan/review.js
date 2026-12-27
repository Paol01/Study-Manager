import { esc } from '../../utils/html.js'
import { flashcardsUrl, obsidianUrl } from '../../utils/obsidian.js'
import { CARDS_PER_MINUTE, REVIEW_RATINGS, topicsOf } from '../../utils/plan.js'
import { rateReview } from './state.js'

// Ripassi del Piano: carte da aprire in Obsidian e com'è andata. Li usano Piano e Ripassi.

const noteLink = (note) => `<a href="${esc(obsidianUrl(note.vault_path))}" title="Apri in Obsidian">${esc(note.title)}</a>`

// «Rifai senza guardare la soluzione: Tipo A · Tipo D»
function redoHTML(item, note) {
  const links = (item.topics || []).map((t) => {
    const anchor = topicsOf(note).find((s) => s.title === t.title)?.anchor ?? t.title
    return `<a href="${esc(obsidianUrl(note.vault_path, anchor))}" title="Apri in Obsidian">${esc(t.title)}</a>`
  })
  const what = links.length > 1 ? 'un esercizio per tipo' : 'due esercizi'
  return `Rifai ${what}, senza guardare la soluzione${links.length ? `: ${links.join(' · ')}` : ''}`
}

const cardsLink = (url, label) => `<a class="pl-cards" href="${esc(url)}" title="Apri in Obsidian">${label}</a>`

// «Male · Così così · Bene» per un argomento ripassato oggi
function ratingHTML(item, note) {
  const chosen = item.ratings?.[note.id]
  return `
    <span class="pl-rate" role="group" aria-label="Com’è andato ${esc(note.title)}">${Object.entries(REVIEW_RATINGS)
      .map(
        ([id, label]) =>
          `<button type="button" data-rate="${id}" data-rate-item="${item.id}" data-rate-note="${note.id}" aria-pressed="${chosen === id}">${label}</button>`
      )
      .join('')}</span>`
}

// Argomenti di un ripasso, o quanti se ne mescolano, con il link alle carte.
// Una voce salvata per oggi (ha un id) e fatta chiede anche com'è andata.
export function reviewHTML(state, item) {
  const notes = item.note_ids.map((id) => state.notes.find((n) => n.id === id)).filter(Boolean)
  if (!notes.length) return ''
  if (item.type === 'mescolate') {
    const limit = (item.end - item.start) * CARDS_PER_MINUTE
    const total = notes.reduce((tot, n) => tot + (n.cards || 0), 0)
    const from = notes.length === 1 ? noteLink(notes[0]) : `${notes.length} argomenti già studiati`
    return `${Math.min(limit, total)} carte a caso da ${from}. ${cardsLink(flashcardsUrl(notes, { limit, mix: true }), 'Apri le carte')}`
  }
  if (item.type === 'rifai' && !(item.id && item.done && item.before)) return redoHTML(item, notes[0])
  const withCards = notes.filter((n) => n.cards)
  // Subito dopo lo studio solo una parte: le altre arrivano al primo ripasso
  const limit = item.fresh ? (item.end - item.start) * CARDS_PER_MINUTE : 0
  const link = withCards.length ? ` ${cardsLink(flashcardsUrl(withCards, { limit }), 'Apri le carte')}` : ''
  if (!item.id || !item.done || !item.before) return notes.map(noteLink).join(' · ') + link
  return `
    <ul class="pl-rates">${notes.map((n) => `<li><span>${noteLink(n)}</span>${ratingHTML(item, n)}</li>`).join('')}</ul>
    <p class="muted">Male torna domani, Così così fra tre giorni.</p>`
}

// save: esegue un salvataggio alla volta e ridisegna
export function bindRatings(body, state, save) {
  body.querySelectorAll('[data-rate]').forEach((btn) =>
    btn.addEventListener('click', () => {
      const { rate, rateItem, rateNote } = btn.dataset
      save(() => rateReview(state, rateItem, rateNote, rate))
    })
  )
}
