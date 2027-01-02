import './styles/main.css'
import './styles/liquid-glass.css'
import './styles/sobrio.css'
import './styles/stili-3d.css'
import './styles/effetti.css'
import { applyMotion, changePage, moveMark, navState, watchMotion } from './utils/motion.js'
import { applyTheme, getSavedTheme, applyStyle, getSavedStyle, STYLES_3D } from './utils/theme.js'
import { onAuthChange, signOut } from './services/auth.js'
import { renderLogin } from './modules/auth/login.js'
import { esc } from './utils/html.js'
import { connectWidget, disconnectWidget } from './services/widget.js'
import { watchPauses } from './modules/sessions/timer.js'

// Ogni pagina è un file a parte che il browser scarica la prima volta che la si apre
const PAGES = {
  home: () => import('./modules/home/home.js').then((m) => m.renderHome),
  orario: () => import('./modules/timetable/timetable.js').then((m) => m.renderTimetable),
  piano: () => import('./modules/plan/plan.js').then((m) => m.renderPlan),
  programma: () => import('./modules/program/program.js').then((m) => m.renderProgram),
  sessioni: () => import('./modules/sessions/sessions.js').then((m) => m.renderSessions),
  'cose-da-fare': () => import('./modules/todos/todos.js').then((m) => m.renderTodos),
  ripassi: () => import('./modules/reviews/reviews.js').then((m) => m.renderReviews),
  esami: () => import('./modules/exams/exams.js').then((m) => m.renderExams),
  annotazioni: () => import('./modules/annotations/annotations.js').then((m) => m.renderAnnotations),
  mail: () => import('./modules/mail/mail.js').then((m) => m.renderMail),
  statistiche: () => import('./modules/statistics/statistics.js').then((m) => m.renderStatistics),
  'attivita-giornaliere': () => import('./modules/daily/daily.js').then((m) => m.renderDailyActivities),
  impostazioni: () => import('./modules/settings/settings.js').then((m) => m.renderSettings),
  palestra: () => import('./modules/gym/gym.js').then((m) => m.renderGym),
  altro: () => import('./modules/more/more.js').then((m) => m.renderMore),
}

// Titolo della scheda del browser per ogni pagina
const PAGE_TITLES = {
  home: 'Home',
  orario: 'Orario',
  piano: 'Piano',
  programma: 'Programma',
  sessioni: 'Sessioni',
  'cose-da-fare': 'Cose da fare',
  ripassi: 'Ripassi',
  esami: 'Esami',
  annotazioni: 'Annotazioni',
  mail: 'Mail',
  statistiche: 'Statistiche',
  'attivita-giornaliere': 'Attività giornaliere',
  impostazioni: 'Impostazioni',
  palestra: 'Palestra',
  altro: 'Altro',
}

// `tab`: sul telefono la voce sta nella barra in basso (stile sobrio), le altre nella pagina «Altro»
const NAV_SECTIONS = [
  { id: 'home', label: 'Home', color: 'var(--home-accent)', tab: true },
  { id: 'orario', label: 'Orario', color: '#a8c8f0', tab: true },
  { id: 'piano', label: 'Piano', color: '#8fd6d2', tab: true },
  { id: 'programma', label: 'Programma', color: '#e0a0dc' },
  { id: 'sessioni', label: 'Sessioni', color: '#b4b4b4' },
  { id: 'cose-da-fare', label: 'Cose da fare', color: '#9fe3b4' },
  { id: 'ripassi', label: 'Ripassi', color: '#f7a6a6' },
  { id: 'esami', label: 'Esami', color: '#f4c6aa' },
  { id: 'annotazioni', label: 'Annotazioni', color: '#b8d8f8' },
  { id: 'mail', label: 'Mail', color: '#c9b8f0' },
  { id: 'statistiche', label: 'Statistiche', color: '#fbfb9c', tab: true },
]

const ICON_ATTRS =
  'viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"'
const ICON_SETTINGS = `<svg ${ICON_ATTRS}><path d="M4 6h8M16 6h4M4 12h2M10 12h10M4 18h10M18 18h2"/><circle cx="14" cy="6" r="2"/><circle cx="8" cy="12" r="2"/><circle cx="16" cy="18" r="2"/></svg>`
const ICON_GYM = `<svg ${ICON_ATTRS}><path d="M6.5 6.5v11M17.5 6.5v11M3.5 9v6M20.5 9v6M6.5 12h11"/></svg>`
const ICON_LOGOUT = `<svg ${ICON_ATTRS}><path d="M9 4H5v16h4M15 8l4 4-4 4M19 12H9"/></svg>`

// Icone delle voci di menu: si vedono solo nello stile sobrio
const icon = (d) => `<svg ${ICON_ATTRS}><path d="${d}"/></svg>`
const NAV_ICONS = {
  home: icon('M4 11l8-7 8 7v9H4z'),
  orario: icon('M4 6h16v14H4zM4 10h16M8 3v4M16 3v4'),
  piano: icon('M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01'),
  programma: icon('M5 4h14v16H5zM9 8h6M9 12h6'),
  sessioni: icon('M12 7v5l3 2M21 12a9 9 0 11-18 0 9 9 0 0118 0z'),
  'cose-da-fare': icon('M4 12l5 5L20 6'),
  ripassi: icon('M4 12a8 8 0 0114-5l2 2M20 4v5h-5M20 12a8 8 0 01-14 5l-2-2M4 20v-5h5'),
  esami: icon('M3 9l9-5 9 5-9 5zM7 12v5c3 2 7 2 10 0v-5'),
  annotazioni: icon('M4 20l1-5L16 4l4 4L9 19z'),
  mail: icon('M3 6h18v12H3zM3 7l9 7 9-7'),
  statistiche: icon('M5 20V11M12 20V4M19 20v-6'),
  altro: icon('M5 12h.01M12 12h.01M19 12h.01'),
}
const MORE_SECTIONS = [
  ...NAV_SECTIONS.filter((s) => !s.tab).map((s) => ({ id: s.id, label: s.label, icon: NAV_ICONS[s.id] })),
  { id: 'palestra', label: 'Palestra', icon: ICON_GYM },
  { id: 'impostazioni', label: 'Impostazioni', icon: ICON_SETTINGS },
]

const app = document.getElementById('app')
applyTheme(getSavedTheme())
applyStyle(getSavedStyle())
applyMotion()

let session = null
let rendered = false
let navbarObserver = null
let routeCount = 0
let lastPage = null
const loadedPages = new Set()

// Un modulo inviato più volte di fila (doppio clic, Invio ripetuto) salvava più righe uguali,
// ad esempio la stessa sessione di studio tre volte. Finché il salvataggio non ridisegna la
// pagina, lo stesso modulo non si può reinviare; si sblocca se lo si modifica o dopo 10 secondi.
const SUBMIT_LOCK_MS = 10000
const submittedAt = new WeakMap()
document.addEventListener(
  'submit',
  (e) => {
    const form = e.target
    if (!session) return // il login gestisce da sé il pulsante e i nuovi tentativi
    const last = submittedAt.get(form)
    if (last && Date.now() - last < SUBMIT_LOCK_MS) {
      e.preventDefault()
      e.stopImmediatePropagation()
      return
    }
    submittedAt.set(form, Date.now())
  },
  true
)
const unlockForm = (e) => {
  const form = e.target.form || e.target.closest?.('form')
  if (form) submittedAt.delete(form)
}
document.addEventListener('input', unlockForm, true)
document.addEventListener('change', unlockForm, true)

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
    watchMotion(view)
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
  const inMore = current === 'altro' || MORE_SECTIONS.some((s) => s.id === current)
  navbar.innerHTML = `
    <div class="bento-topbar">
      <a href="#home" class="bento-brand">
        <span class="bento-brand-dot"></span>
        <span>Study Manager</span>
      </a>

      <nav class="bento-nav-pill" aria-label="Sezioni">
        ${NAV_SECTIONS.map(
          (s) => `<a class="bento-nav-item${s.tab ? ' is-tab' : ''}${current === s.id ? ' active' : ''}" href="#${s.id}"${current === s.id ? ' aria-current="page"' : ''}><span class="bento-tile-dot" style="background:${s.color}"></span>${NAV_ICONS[s.id]}<span>${s.label}</span></a>`
        ).join('')}
        <a class="bento-nav-item bento-nav-more${inMore ? ' active' : ''}" href="#altro"${current === 'altro' ? ' aria-current="page"' : ''}>${NAV_ICONS.altro}<span>Altro</span></a>
      </nav>

      <div class="bento-controls">
        <a href="#palestra" class="bento-icon-btn${current === 'palestra' ? ' active' : ''}" title="Palestra" aria-label="Palestra"${current === 'palestra' ? ' aria-current="page"' : ''}>${ICON_GYM}<span>Palestra</span></a>
        <a href="#impostazioni" class="bento-icon-btn${current === 'impostazioni' ? ' active' : ''}" title="Impostazioni" aria-label="Impostazioni"${current === 'impostazioni' ? ' aria-current="page"' : ''}>${ICON_SETTINGS}<span>Impostazioni</span></a>
        <button type="button" id="global-logout" class="bento-icon-btn" title="Esci" aria-label="Esci">${ICON_LOGOUT}<span>Esci</span></button>
      </div>
    </div>
  `
  navbar.querySelector('#global-logout').addEventListener('click', () => signOut())
  // Sul telefono il menu scorre di lato: la voce attiva va resa visibile
  const pill = navbar.querySelector('.bento-nav-pill')
  const active = pill.querySelector('.bento-nav-item.active')
  if (active && pill.scrollWidth > pill.clientWidth) {
    const a = active.getBoundingClientRect()
    const p = pill.getBoundingClientRect()
    pill.scrollLeft += a.left - p.left - (pill.clientWidth - a.width) / 2
  }
  syncNavbarHeight(navbar)
}

function route() {
  if (!session) return renderLogin(app)
  const { navbar, view } = ensureShell()
  const [page, id, itemId] = location.hash.replace('#', '').split('/')
  const activePage = NAV_SECTIONS.some((s) => s.id === page) || ['impostazioni', 'palestra', 'altro'].includes(page) ? page : 'home'
  const before = navState(navbar)
  renderNavbar(navbar, activePage)

  const key = PAGES[page] ? page : 'home'
  document.title = `${PAGE_TITLES[key]} · Study Manager`
  const isNew = key !== lastPage
  const mark = isNew ? moveMark(navbar, before) : null
  const routeId = ++routeCount
  // Con le transizioni la pagina di prima resta visibile finché la nuova non è pronta
  if (!loadedPages.has(key) && !mark?.waits) view.innerHTML = '<p class="muted page-loading">Caricamento…</p>'
  PAGES[key]()
    .then((render) => {
      loadedPages.add(key)
      // se nel frattempo si è cambiata pagina, questa non va più disegnata
      if (routeId !== routeCount) return
      const draw = () => {
        if (routeId !== routeCount) return null
        // Cambiando pagina si riparte dall'alto (prima restava lo scorrimento della pagina precedente)
        if (isNew) window.scrollTo(0, 0)
        lastPage = key
        const args = { programma: [id || null, itemId || null], home: [session], impostazioni: [session], altro: [MORE_SECTIONS] }
        const drawn = render(view, ...(args[key] || []))
        const style = getSavedStyle()
        if (STYLES_3D.includes(style)) {
          import('./modules/scene/scenes.js').then((m) => routeId === routeCount && m.addScene(view, key, style))
        }
        // Una pagina lasciata prima che arrivino i dati non trova più i suoi elementi: non è un errore da mostrare
        return Promise.resolve(drawn).catch((err) => routeId === routeCount && console.error(err))
      }
      return isNew ? changePage(mark, draw) : void draw()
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
    if (changed) setTimeout(s ? connectWidget : disconnectWidget, 0)
    // Le pause delle sessioni che seguono il Piano partono in qualunque pagina
    if (s) watchPauses()
  }
})

window.addEventListener('hashchange', route)

// Il file di una pagina si scarica già quando si preme il suo link: all'apertura è quasi sempre pronto
document.addEventListener('pointerdown', (e) => {
  const page = e.target.closest?.('a[href^="#"]')?.hash.slice(1).split('/')[0]
  if (session && PAGES[page]) PAGES[page]().catch(() => {})
})

// Clic su un riquadro del widget di Windows con il sito già aperto
navigator.serviceWorker?.addEventListener('message', (e) => {
  if (PAGES[e.data?.apri]) location.hash = e.data.apri
})
