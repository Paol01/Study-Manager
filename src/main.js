import './styles/main.css'
import './styles/liquid-glass.css'
import { applyTheme, getSavedTheme, applyGlass, getSavedGlass } from './utils/theme.js'
import { onAuthChange, signOut } from './services/auth.js'
import { renderLogin } from './modules/auth/login.js'
import { esc } from './utils/html.js'

// Ogni pagina è un file a parte che il browser scarica la prima volta che la si apre
const PAGES = {
  home: () => import('./modules/home/home.js').then((m) => m.renderHome),
  orario: () => import('./modules/timetable/timetable.js').then((m) => m.renderTimetable),
  programma: () => import('./modules/program/program.js').then((m) => m.renderProgram),
  sessioni: () => import('./modules/sessions/sessions.js').then((m) => m.renderSessions),
  'cose-da-fare': () => import('./modules/todos/todos.js').then((m) => m.renderTodos),
  ripassi: () => import('./modules/reviews/reviews.js').then((m) => m.renderReviews),
  esami: () => import('./modules/exams/exams.js').then((m) => m.renderExams),
  annotazioni: () => import('./modules/annotations/annotations.js').then((m) => m.renderAnnotations),
  statistiche: () => import('./modules/statistics/statistics.js').then((m) => m.renderStatistics),
  'attivita-giornaliere': () => import('./modules/daily/daily.js').then((m) => m.renderDailyActivities),
  impostazioni: () => import('./modules/settings/settings.js').then((m) => m.renderSettings),
  palestra: () => import('./modules/gym/gym.js').then((m) => m.renderGym),
}

const NAV_SECTIONS = [
  { id: 'home', label: 'Home', color: 'var(--home-accent)' },
  { id: 'orario', label: 'Orario', color: '#a8c8f0' },
  { id: 'programma', label: 'Programma', color: '#e0a0dc' },
  { id: 'sessioni', label: 'Sessioni', color: '#b4b4b4' },
  { id: 'cose-da-fare', label: 'Cose da fare', color: '#9fe3b4' },
  { id: 'ripassi', label: 'Ripassi', color: '#f7a6a6' },
  { id: 'esami', label: 'Esami', color: '#f4c6aa' },
  { id: 'annotazioni', label: 'Annotazioni', color: '#b8d8f8' },
  { id: 'statistiche', label: 'Statistiche', color: '#fbfb9c' },
]

const ICON_ATTRS =
  'viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"'
const ICON_SETTINGS = `<svg ${ICON_ATTRS}><path d="M4 6h8M16 6h4M4 12h2M10 12h10M4 18h10M18 18h2"/><circle cx="14" cy="6" r="2"/><circle cx="8" cy="12" r="2"/><circle cx="16" cy="18" r="2"/></svg>`
const ICON_GYM = `<svg ${ICON_ATTRS}><path d="M6.5 6.5v11M17.5 6.5v11M3.5 9v6M20.5 9v6M6.5 12h11"/></svg>`
const ICON_LOGOUT = `<svg ${ICON_ATTRS}><path d="M9 4H5v16h4M15 8l4 4-4 4M19 12H9"/></svg>`

const app = document.getElementById('app')
applyTheme(getSavedTheme())
applyGlass(getSavedGlass())

let session = null
let rendered = false
let navbarObserver = null
let routeCount = 0
const loadedPages = new Set()

function syncNavbarHeight(navbar) {
  if (!navbar) return
  document.documentElement.style.setProperty('--navbar-h', `${Math.ceil(navbar.getBoundingClientRect().height)}px`)
}

function ensureShell() {
  let navbar = app.querySelector('#app-navbar')
  let view = app.querySelector('#app-view')
  if (!navbar || !view) {
    app.innerHTML = `<header id="app-navbar" class="app-navbar"></header><div id="app-view"></div>`
    navbar = app.querySelector('#app-navbar')
    view = app.querySelector('#app-view')
    if (navbarObserver) navbarObserver.disconnect()
    if (typeof ResizeObserver !== 'undefined') {
      navbarObserver = new ResizeObserver(() => syncNavbarHeight(navbar))
      navbarObserver.observe(navbar)
    }
  }
  return { navbar, view }
}

function renderNavbar(navbar, activePage) {
  const current = activePage || 'home'
  navbar.innerHTML = `
    <div class="bento-topbar">
      <a href="#home" class="bento-brand">
        <span class="bento-brand-dot"></span>
        <span>Study Manager</span>
      </a>

      <nav class="bento-nav-pill" aria-label="Sezioni">
        ${NAV_SECTIONS.map(
          (s) => `<a class="bento-nav-item${current === s.id ? ' active' : ''}" href="#${s.id}"><span class="bento-tile-dot" style="background:${s.color}"></span><span>${s.label}</span></a>`
        ).join('')}
      </nav>

      <div class="bento-controls">
        <a href="#palestra" class="bento-icon-btn${current === 'palestra' ? ' active' : ''}" title="Palestra" aria-label="Palestra">${ICON_GYM}</a>
        <a href="#impostazioni" class="bento-icon-btn${current === 'impostazioni' ? ' active' : ''}" title="Impostazioni" aria-label="Impostazioni">${ICON_SETTINGS}</a>
        <button type="button" id="global-logout" class="bento-icon-btn" title="Esci" aria-label="Esci">${ICON_LOGOUT}</button>
      </div>
    </div>
  `
  navbar.querySelector('#global-logout').addEventListener('click', () => signOut())
  syncNavbarHeight(navbar)
}

function route() {
  if (!session) return renderLogin(app)
  const { navbar, view } = ensureShell()
  const [page, id] = location.hash.replace('#', '').split('/')
  const activePage = NAV_SECTIONS.some((s) => s.id === page) || page === 'impostazioni' || page === 'palestra' ? page : 'home'
  renderNavbar(navbar, activePage)

  const key = PAGES[page] ? page : 'home'
  const routeId = ++routeCount
  if (!loadedPages.has(key)) view.innerHTML = '<p class="muted page-loading">Caricamento…</p>'
  PAGES[key]()
    .then((render) => {
      loadedPages.add(key)
      // se nel frattempo si è cambiata pagina, questa non va più disegnata
      if (routeId !== routeCount) return
      if (key === 'programma') render(view, id || null)
      else if (key === 'home' || key === 'impostazioni') render(view, session)
      else render(view)
    })
    .catch((err) => {
      if (routeId !== routeCount) return
      // dopo un nuovo deploy i vecchi file delle pagine non esistono più: ricarica il sito
      view.innerHTML = `<p class="muted page-loading">Impossibile aprire la pagina (${esc(err.message || String(err))}). <a href="" id="page-reload">Ricarica</a></p>`
      view.querySelector('#page-reload').addEventListener('click', (e) => {
        e.preventDefault()
        location.reload()
      })
    })
}

onAuthChange((s) => {
  const changed = (s?.user?.id ?? null) !== (session?.user?.id ?? null)
  session = s
  if (changed || !rendered) {
    rendered = true
    // setTimeout evita di chiamare Supabase dentro il callback di autenticazione
    setTimeout(route, 0)
  }
})

window.addEventListener('hashchange', route)