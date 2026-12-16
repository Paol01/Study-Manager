export const THEMES = [
  { id: 'orange', label: 'Arancione' },
  { id: 'purple', label: 'Viola' },
  { id: 'green', label: 'Verde' },
  { id: 'blue', label: 'Blu' },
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
