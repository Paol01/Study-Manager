export const THEMES = [
  { id: 'orange', label: 'Arancione' },
  { id: 'purple', label: 'Viola' },
  { id: 'green', label: 'Verde' },
  { id: 'blue', label: 'Blu' },
  { id: 'teal', label: 'Turchese' },
  { id: 'pink', label: 'Rosa' },
]

// Il Terminale ha un colore suo, verde se non lo si cambia; gli altri stili condividono lo stesso
const themeKey = () => (getSavedStyle() === 'terminale' ? 'sm-theme-terminale' : 'sm-theme')

export function getSavedTheme() {
  return localStorage.getItem(themeKey()) || (getSavedStyle() === 'terminale' ? 'green' : 'orange')
}

export function applyTheme(themeId) {
  const valid = THEMES.some((t) => t.id === themeId) ? themeId : 'orange'
  document.documentElement.dataset.theme = valid
  localStorage.setItem(themeKey(), valid)
  return valid
}

// Stile del sito: "sobrio" (sobrio.css, predefinito), quelli con la scena 3D (sobrio con sopra stili-3d.css)
// oppure "classico", quello di prima del 26/12/2026
export const STYLES_3D = ['citta', 'terminale']
const STYLES = ['sobrio', ...STYLES_3D, 'classico']

export function getSavedStyle() {
  const saved = localStorage.getItem('sm-stile')
  return STYLES.includes(saved) ? saved : 'sobrio'
}

export function applyStyle(style) {
  const valid = STYLES.includes(style) ? style : 'sobrio'
  localStorage.setItem('sm-stile', valid)
  // Gli stili 3D usano menu e disposizione del sobrio e cambiano solo l'aspetto
  const is3D = STYLES_3D.includes(valid)
  document.documentElement.dataset.stile = is3D ? 'sobrio' : valid
  document.documentElement.classList.toggle('tre-d', is3D)
  for (const s of STYLES_3D) document.documentElement.classList.toggle(s, s === valid)
  applyTheme(getSavedTheme())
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
