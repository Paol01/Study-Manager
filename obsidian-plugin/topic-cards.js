import { titleWords } from '../src/utils/plan-program.js'
import { cardKey, cardNote, isDeck, questionOf } from './flashcards.js'

// Flashcard di ogni argomento del Programma: funzioni pure. Una nota ne contiene parecchi, spesso di lezioni
// diverse: ogni carta va all'argomento che le somiglia di più, dalle parole di domanda, paragrafo e risposta.

const QUESTION = 3
const HEADING = 1
const ANSWER = 0.7
// Sotto questo valore la carta resta solo della nota: meglio nessun argomento che quello sbagliato
const MIN_SCORE = 0.25
// Con un punteggio quasi uguale la carta è di tutti e due
const NEAR = 0.9

const alike = (a, b) => a === b || (Math.min(a.length, b.length) > 4 && (a.startsWith(b) || b.startsWith(a)))
const has = (words, word) => words.some((w) => alike(w, word))
// Nelle formule i nomi dei comandi («frac», «lim») non dicono di cosa si parla
const textWords = (text) => titleWords(text.replace(/\$[^$]*\$/g, ' '))

// Carte di un mazzo: [{ note, heading, question, answer, key }]
export function readDeck(text) {
  if (!isDeck(text)) return []
  return text
    .replace(/\r\n/g, '\n')
    .split(/\n\s*\n/)
    .flatMap((block) => {
      const note = /^\?$/m.test(block) && cardNote(block)
      if (!note) return []
      const heading = [...block.matchAll(/^→.*?\[\[[^\]|#]+(?:#([^\]|]+))?/gm)].at(-1)?.[1] || ''
      const answer = block.slice(block.indexOf('\n?\n') + 3).replace(/^→.*$|<!--.*?-->/gm, '')
      return [{ note, heading, question: questionOf(block), answer, key: cardKey(block) }]
    })
}

// Carte di ogni argomento di una nota: { id dell'argomento: [codici] }. topics: [{ id, title }].
export function cardsByTopic(topics, cards) {
  const out = {}
  const add = (topic, card) => (out[topic.id] = [...new Set([...(out[topic.id] || []), card.key])])
  if (topics.length === 1) {
    for (const card of cards) add(topics[0], card)
    return out
  }
  const parts = cards.map((c) => [
    { words: textWords(c.question), weight: QUESTION },
    { words: textWords(c.heading), weight: HEADING },
    { words: textWords(c.answer), weight: ANSWER },
  ])
  const titles = topics.map((t) => titleWords(t.title))
  // Le parole del titolo che nessuna domanda e nessun paragrafo usa non aiutano a scegliere
  const used = titles.map((words) => words.filter((w) => parts.some(([question, heading]) => has(question.words, w) || has(heading.words, w))))
  // Una parola conta meno se sta in tanti titoli o in tante domande
  const rarity = (word) => {
    const inTitles = titles.filter((t) => has(t, word)).length
    const inQuestions = parts.filter(([question]) => has(question.words, word)).length / cards.length
    return 1 / Math.sqrt(inTitles * (1 + 3 * inQuestions))
  }
  cards.forEach((card, i) => {
    const scores = used.map((words, t) => {
      if (!words.length) return 0
      const total = words.reduce((tot, w) => tot + rarity(w), 0) + 0.15 * (titles[t].length - words.length)
      const found = words.reduce((tot, w) => tot + rarity(w) * Math.max(0, ...parts[i].map((p) => (has(p.words, w) ? p.weight : 0))), 0)
      return found / Math.sqrt(total)
    })
    const best = Math.max(...scores)
    if (best > MIN_SCORE) topics.forEach((t, j) => scores[j] >= best * NEAR && add(t, card))
  })
  return out
}

// Righe di plan_notes da aggiornare: [{ id, patch: { topic_cards } }]. links: Map id della nota → { items }
// (programLinks), decks: Map «cartella/nome della nota» → carte.
export function topicCardChanges(rows, links, decks) {
  return rows
    .filter((r) => r.kind === 'teoria')
    .flatMap((row) => {
      const name = row.vault_path.split('/').pop().replace(/\.md$/i, '')
      const cards = decks.get(`${row.vault_path.split('/')[0]}/${name}`) || []
      const topics = links.get(row.id)?.items || []
      const found = topics.length && cards.length ? cardsByTopic(topics, cards) : {}
      const topic_cards = Object.keys(found).length ? found : null
      return sameCards(row.topic_cards, topic_cards) ? [] : [{ id: row.id, patch: { topic_cards } }]
    })
}

// Il database può restituire le chiavi in un altro ordine
function sameCards(a, b) {
  const text = (cards) => JSON.stringify(Object.entries(cards || {}).sort(([x], [y]) => x.localeCompare(y)))
  return text(a) === text(b)
}
