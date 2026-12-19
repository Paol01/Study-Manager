// Collegamento con il vault Obsidian sul PC: il link obsidian:// apre la nota nell'app.
export const OBSIDIAN_VAULT = 'Dispensa 1'

export function obsidianUrl(path) {
  const file = String(path).replace(/\.md$/i, '')
  return `obsidian://open?vault=${encodeURIComponent(OBSIDIAN_VAULT)}&file=${encodeURIComponent(file)}`
}
