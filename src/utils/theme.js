export const THEMES = [
  { id: 'orange', label: 'Arancione' },
  { id: 'purple', label: 'Viola' },
  { id: 'green', label: 'Verde' },
  { id: 'blue', label: 'Blu' },
  { id: 'teal', label: 'Turchese' },
  { id: 'pink', label: 'Rosa' },
]

export function getSavedTheme() {
  return localStorage.getItem('sm-theme') || 'orange'
}

export function applyTheme(themeId) {
  const valid = THEMES.some((t) => t.id === themeId) ? themeId : 'orange'
  document.documentElement.dataset.theme = valid
  localStorage.setItem('sm-theme', valid)
  return valid
}

// Stile del sito: "sobrio" (sobrio.css, predefinito), "citta" (sobrio con sopra citta.css e la scena 3D)
// oppure "classico", quello di prima del 26/12/2026
const STYLES = ['sobrio', 'citta', 'classico']

export function getSavedStyle() {
  const saved = localStorage.getItem('sm-stile')
  return STYLES.includes(saved) ? saved : 'sobrio'
}

export function applyStyle(style) {
  const valid = STYLES.includes(style) ? style : 'sobrio'
  localStorage.setItem('sm-stile', valid)
  // La Città usa menu e disposizione del sobrio e cambia solo l'aspetto
  document.documentElement.dataset.stile = valid === 'citta' ? 'sobrio' : valid
  document.documentElement.classList.toggle('citta', valid === 'citta')
  applyGlass(getSavedGlass())
  return valid
}

// Effetto "liquid glass" (spento di default), salvato come preferenza del browser: vale solo nello stile classico
export function getSavedGlass() {
  return localStorage.getItem('sm-glass') === '1'
}

export function applyGlass(on) {
  document.documentElement.classList.toggle('liquid-glass', !!on && getSavedStyle() === 'classico')
  localStorage.setItem('sm-glass', on ? '1' : '0')
  return !!on
}

// Pulsanti per scegliere il colore, usati in Impostazioni e nella pagina Altro
export function themeButtonsHTML() {
  return `<div class="theme-picks" role="group" aria-label="Colore del sito">
    ${THEMES.map(
      (t) => `<button type="button" class="ghost theme-pick" data-theme-pick="${t.id}" aria-pressed="${t.id === getSavedTheme()}">${t.label}</button>`
    ).join('')}
  </div>`
}

export function wireThemeButtons(root) {
  const picks = root.querySelectorAll('[data-theme-pick]')
  picks.forEach((btn) =>
    btn.addEventListener('click', () => {
      const id = applyTheme(btn.dataset.themePick)
      picks.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.themePick === id)))
    })
  )
}
