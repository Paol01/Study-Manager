// Collegamento con il vault Obsidian sul PC: il link obsidian:// apre la nota nell'app.
export const OBSIDIAN_VAULT = 'Dispensa 1'

// Flashcard di certe note della stessa materia: le apre il plugin Study Manager (obsidian-plugin/flashcards.js).
// Le note si indicano con il loro codice («1.2», «T03»), se ce l'hanno, per non allungare troppo il link.
// limit: numero massimo di carte (0 = tutte), mix: mescolate, only: codici delle sole carte da aprire.
export function flashcardsUrl(notes, { limit = 0, mix = false, only = [] } = {}) {
  const [folder] = notes[0].vault_path.split('/')
  const keys = notes.map((n) => {
    const name = n.vault_path.split('/').pop().replace(/\.md$/i, '')
    return name.match(/^[A-Za-z]?\d+(?:\.\d+)*(?=\s)/)?.[0] || name
  })
  const params = { vault: OBSIDIAN_VAULT, materia: folder, note: keys.join('|'), ...(limit ? { carte: limit } : {}), ...(mix ? { mescola: 1 } : {}), ...(only.length ? { solo: only.join('|') } : {}) }
  return `obsidian://study-manager-carte?${Object.entries(params)
    .map(([key, value]) => `${key}=${encodeURIComponent(value)}`)
    .join('&')}`
}

export function obsidianUrl(path, heading = '') {
  const file = String(path).replace(/\.md$/i, '') + (heading ? `#${heading}` : '')
  return `obsidian://open?vault=${encodeURIComponent(OBSIDIAN_VAULT)}&file=${encodeURIComponent(file)}`
}
