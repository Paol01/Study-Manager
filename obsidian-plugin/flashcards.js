// Flashcard del vault legate alle note del Piano. Le carte le fa ripassare il plugin Spaced Repetition:
// qui si contano, per sapere quanto tempo dare al ripasso, e si apre solo la parte che serve
// (le carte di un argomento oppure un gruppo mescolato). I mazzi non cambiano.
//
// Una carta è di una nota se finisce con il collegamento a quella nota: «→ [[nota#Paragrafo|nota]]».

const SR_ID = 'obsidian-spaced-repetition'
const DECK_TAG = /(^|\s)#flashcards(\/|\s|$)/
// Modalità di Spaced Repetition: Cram ripete le carte senza cambiarne le date
const CRAM = 0
const REVIEW = 1

const baseName = (path) => path.trim().split('/').pop().replace(/\.md$/i, '')

// Nome della nota di una carta, o null
export function cardNote(text) {
  const links = [...text.matchAll(/^→.*?\[\[([^\]|#]+)/gm)]
  return links.length ? baseName(links.at(-1)[1]) : null
}

// Carte di ogni nota in un mazzo: Map nome della nota → numero. Vuota se il file non è un mazzo.
export function countCards(text) {
  const counts = new Map()
  if (!DECK_TAG.test(text)) return counts
  for (const block of text.replace(/\r\n/g, '\n').split(/\n\s*\n/)) {
    const note = /^\?$/m.test(block) && cardNote(block)
    if (note) counts.set(note, (counts.get(note) || 0) + 1)
  }
  return counts
}

// Il sito indica le note con il loro codice («1.2», «T03») o, se non l'hanno, con il nome intero
const isNote = (name, key) => name === key || name.startsWith(`${key} `)

function shuffle(list) {
  const out = [...list]
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[out[i], out[j]] = [out[j], out[i]]
  }
  return out
}

function allCards(deck) {
  return [...deck.dueRepItems, ...deck.newRepItems, ...deck.subdecks.flatMap(allCards)]
}

function deckWithCards(deck) {
  if (deck.dueRepItems.length || deck.newRepItems.length) return deck
  return deck.subdecks.map(deckWithCards).find(Boolean) || null
}

// Carte da ripassare adesso: quelle nuove o scadute; se non ce ne sono si rivedono tutte (cram).
// limit: quante al massimo, prima quelle scadute e poi le nuove, a caso.
export function pickCards(cards, limit) {
  const due = cards.filter((c) => c.isDue)
  const fresh = cards.filter((c) => c.isNew)
  const cram = !due.length && !fresh.length
  if (!limit) return { cards: cram ? cards : [...due, ...fresh], cram }
  const list = cram ? shuffle(cards) : [...shuffle(due), ...shuffle(fresh)]
  return { cards: list.slice(0, limit), cram }
}

// Apre le carte di certe note. folder: cartella della materia, notes: codici o nomi delle note,
// limit: numero di carte (0 = tutte), mix: in ordine casuale, onEnd: chiamata alla fine con il numero di
// carte. Restituisce il messaggio da mostrare, vuoto se non c'è niente da dire.
export async function openCards(app, { folder, notes, limit = 0, mix = false, onEnd }) {
  const sr = app.plugins.plugins[SR_ID]
  if (!sr?.uiManager?.openFlashcardModal || !sr.dataManager?.osrCore) return 'il plugin Spaced Repetition non è attivo'
  if (sr.dataManager.syncLock) return 'Spaced Repetition sta ancora leggendo le carte: riprova fra poco'
  const wanted = (card) => {
    const { note, questionText } = card.question
    const name = note.filePath.startsWith(`${folder}/`) && cardNote(questionText.original)
    return !!name && notes.some((key) => isNote(name, key))
  }

  const ui = sr.uiManager
  // Il lettore di Spaced Repetition si prende da quello che lui stesso prepara
  let loader = null
  ui.openFlashcardModal = (l) => (loader = l)
  try {
    await ui.openDeckContainer(REVIEW)
  } finally {
    delete ui.openFlashcardModal
  }
  if (!loader) return 'non riesco ad aprire Spaced Repetition: nelle sue impostazioni scegli la finestra, non la scheda'

  const tree = sr.dataManager.osrCore.reviewableDeckTree
  const all = allCards(tree).filter(wanted)
  if (!all.length) return 'non trovo carte per questi argomenti'
  const { cards, cram } = pickCards(all, limit)
  const chosen = new Set(cards)

  loader.setReviewMode(cram ? CRAM : REVIEW)
  const orderOf = loader.createDeckTreeIterator.bind(loader)
  loader.createDeckTreeIterator = (settings) =>
    orderOf({ ...settings, flashcardCardOrder: mix ? 'EveryCardRandomDeckAndCard' : 'DueFirstSequential', flashcardDeckOrder: 'PrevDeckComplete_Sequential' })
  let opened = false
  loader.loadReviewQueue = async () => {
    // Finite le carte, Spaced Repetition le rilegge per mostrare i mazzi. Qui tornano subito quelle da
    // ripetere («fra un minuto»); se non ce ne sono il ripasso è finito.
    const isLast = opened
    opened = true
    const again = (c) => !cram && c.hasSchedule && c.scheduleInfo.interval < 1
    const deck = tree.copyWithRepItemFilter((c) => chosen.has(c) && (!isLast || again(c)))
    const rest = deck.copyWithRepItemFilter(() => true)
    if (isLast) {
      const next = deckWithCards(deck)
      setTimeout(() => {
        if (next) return ui.contentManager?._startReviewOfDeck(next)
        activeDocument.querySelector('#sr-modal-view .modal-close-button')?.click()
        onEnd?.(cards.length)
      })
    }
    return loader.getPreparedReviewSequencer(deck, rest, loader.getReviewMode()).reviewSequencer
  }
  ui.openFlashcardModal(loader)
  return cram ? 'erano già tutte ripassate: le rivedi senza cambiare le loro date' : ''
}
