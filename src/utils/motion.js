import { getSavedStyle } from './theme.js'

// Transizioni ed effetti dello stile sobrio (effetti.css). Le pagine non ne sanno niente: un osservatore guarda
// cosa cambia nella pagina e anima solo quello che è nuovo o diverso, quindi un ridisegno identico resta fermo.
// Si spengono in Impostazioni e se il dispositivo chiede meno movimento.
const EASE = 'cubic-bezier(.2, .8, .2, 1)'
const ENTER_MS = 1400 // dopo l'apertura di una pagina i riquadri che arrivano entrano in scena
const BLOCKS = '.bento-hero-left, .pill, .card, .tt-tabs, .prog-tools, .st-periods'
const NUMBERS = '.stats strong, .st-kpi strong'
const ROWS = '.node-row, .td-item, .ses-item, .ann-card, .da-item'
const LISTS = '.home-plan-list, .pl-day, .bento-daily-list'
const calm = matchMedia('(prefers-reduced-motion: reduce)')

let enterUntil = 0
let direction = 1
let shown = new Set() // riquadri già entrati
let sizes = new Map() // barre, anelli e colonne: ultima misura
let numbers = new Map() // ultimo testo di ogni numero
let rows = null // righe degli elenchi già viste
const counting = new WeakSet()

export const getSavedMotion = () => localStorage.getItem('sm-effetti') !== '0'
export function applyMotion(on = getSavedMotion()) {
  localStorage.setItem('sm-effetti', on ? '1' : '0')
  document.documentElement.classList.toggle('effetti', on && getSavedStyle() === 'sobrio')
}
const active = () => document.documentElement.classList.contains('effetti') && !calm.matches
const phone = () => innerWidth <= 1060
const play = (el, frames, duration, options) => el.animate(frames, { duration, easing: EASE, fill: 'backwards', ...options })

// Riquadri: entrano uno dopo l'altro, dal lato della voce di menu verso cui ci si sposta
function enterBlocks(view) {
  const axis = phone() ? 'X' : 'Y'
  let order = 0
  view.querySelectorAll(BLOCKS).forEach((el, i) => {
    if (el.parentElement.closest('.card:not(.bento-hero)') || el.matches('.bento-hero') || shown.has(i)) return
    shown.add(i)
    if (el.getBoundingClientRect().top > innerHeight) return
    play(el, [{ opacity: 0, transform: `translate${axis}(${direction * 26}px)` }, { opacity: 1, transform: 'none' }], 420, { delay: Math.min(order++, 7) * 45 })
  })
}

// Barre, colonne e anelli: partono da zero la prima volta, poi dalla misura che avevano
function growBars(view, entering) {
  const grow = (selector, read, frame) =>
    view.querySelectorAll(selector).forEach((el, i) => {
      const key = `${selector}${i}`
      const now = read(el)
      const before = sizes.get(key)
      sizes.set(key, now)
      if (!now || now === before || (before === undefined && !entering) || el.getBoundingClientRect().top > innerHeight) return
      play(el, [frame(before || '0'), frame(now)], 750, { delay: before === undefined ? 160 + Math.min(i, 14) * 28 : 0 })
    })
  grow('.bento-progress-fill, .pl-bar > i', (el) => el.style.width, (width) => ({ width }))
  grow('.st-bar i', (el) => el.style.height, (height) => ({ height }))
  grow('circle[stroke-dasharray$=" 100"]', (el) => el.getAttribute('stroke-dasharray'), (v) => ({ strokeDasharray: v === '0' ? '0 100' : v }))
}

// Numeri: contano da zero quando la pagina si apre, danno un colpetto quando cambiano
function countNumbers(view, entering) {
  view.querySelectorAll(NUMBERS).forEach((el, i) => {
    if (counting.has(el)) return
    const text = el.textContent
    const before = numbers.get(i)
    numbers.set(i, text)
    if (before !== undefined && before !== text && !entering) {
      play(el, [{ transform: 'none' }, { transform: 'scale(1.28)', color: 'var(--home-accent)' }, { transform: 'none' }], 480)
      return
    }
    const target = parseInt(text, 10)
    if (!entering || before !== undefined || !/^\d+(?!\d*[-/:])/.test(text) || target < 3) return
    counting.add(el)
    const start = performance.now()
    const step = (now) => {
      const u = Math.min(1, (now - start) / 700)
      el.textContent = u < 1 ? text.replace(/^\d+/, Math.round(target * (1 - (1 - u) ** 3))) : text
      if (u < 1 && el.isConnected) requestAnimationFrame(step)
      else counting.delete(el)
    }
    step(start)
  })
}

// Righe che compaiono aprendo una lezione o aggiungendo qualcosa
function slideRows(view, entering) {
  const now = new Set()
  let order = 0
  view.querySelectorAll(ROWS).forEach((el) => {
    const key = el.dataset.id || el.textContent.trim().slice(0, 80)
    now.add(key)
    if (entering || !rows || rows.has(key) || order > 20) return
    play(el, [{ opacity: 0, transform: 'translateY(-10px)' }, { opacity: 1, transform: 'none' }], 260, { delay: order++ * 22 })
  })
  rows = now
}

function look(view) {
  if (!active()) return
  const entering = performance.now() < enterUntil
  if (entering) enterBlocks(view)
  growBars(view, entering)
  countNumbers(view, entering)
  slideRows(view, entering)
}

export function watchMotion(view) {
  // Il richiamo arriva prima che il browser disegni: niente si vede fuori posto
  new MutationObserver(() => look(view)).observe(view, { childList: true, subtree: true })
  view.addEventListener('change', onCheck, true)
}

// Cambio di pagina: il segno del menu scivola dalla vecchia voce alla nuova
const places = (navbar) => [...navbar.querySelectorAll('.bento-nav-item, .bento-icon-btn')].filter((el) => el.offsetParent)
export function navState(navbar) {
  const items = places(navbar)
  const index = items.findIndex((el) => el.classList.contains('active'))
  return index < 0 ? null : { index, rect: items[index].getBoundingClientRect() }
}
export function enterPage(navbar, before) {
  enterUntil = performance.now() + ENTER_MS
  shown = new Set()
  sizes = new Map()
  numbers = new Map()
  rows = null
  if (!active() || !before) return
  const after = navState(navbar)
  if (!after || after.index === before.index) return
  direction = Math.sign(after.index - before.index)
  const a = before.rect
  const b = after.rect
  const ghost = document.createElement('span')
  ghost.className = 'nav-ghost'
  Object.assign(ghost.style, { left: `${b.left}px`, top: `${b.top}px`, width: `${b.width}px`, height: `${b.height}px` })
  navbar.append(ghost)
  navbar.classList.add('is-moving')
  play(ghost, [{ transform: `translate(${a.left - b.left}px, ${a.top - b.top}px)` }, { transform: 'none' }], 340).finished.finally(() => {
    ghost.remove()
    navbar.classList.remove('is-moving')
  })
}

// Spunte: scintille dal punto toccato; quando l'elenco è finito, la festa è più grande
function onCheck(e) {
  const box = e.target
  if (!active() || box.type !== 'checkbox' || !box.checked) return
  const list = box.closest(LISTS)
  if (!list) return
  const r = box.getBoundingClientRect()
  const color = getComputedStyle(box.closest('[style*="--subj"]') || box).getPropertyValue('--subj') || 'var(--home-accent)'
  sparks(r.left + r.width / 2, r.top + r.height / 2, 9, 34, [color, 'var(--home-accent)'])
  const selector = LISTS.split(', ').find((s) => list.matches(s))
  setTimeout(() => {
    const boxes = [...document.querySelectorAll(`${selector} input[type="checkbox"]`)]
    if (boxes.length > 1 && boxes.every((b) => b.checked)) sparks(innerWidth / 2, innerHeight * 0.42, 70, Math.min(innerWidth, 900) * 0.45, ['var(--home-accent)', '#ffffff', color])
  }, 500)
}

function sparks(x, y, count, reach, colors) {
  const layer = document.createElement('div')
  layer.className = 'sparks'
  layer.setAttribute('aria-hidden', 'true')
  document.body.append(layer)
  const big = count > 20
  const all = Array.from({ length: count }, (_, i) => {
    const s = document.createElement('i')
    Object.assign(s.style, { left: `${x}px`, top: `${y}px`, background: colors[i % colors.length] })
    layer.append(s)
    const a = (i / count) * Math.PI * 2 + Math.random() * 0.5
    const d = reach * (big ? 0.25 + Math.random() * 0.75 : 0.8 + Math.random() * 0.4)
    const to = `translate(${Math.cos(a) * d}px, ${Math.sin(a) * d}px)`
    return play(s, [{ transform: 'translate(0, 0) scale(1)', opacity: 1 }, { transform: `${to} scale(1) rotate(${a}rad)`, opacity: 1, offset: 0.6 }, { transform: `${to} translateY(${big ? 90 : 8}px) scale(0) rotate(${a * 3}rad)`, opacity: 0 }], big ? 1500 : 560).finished
  })
  Promise.allSettled(all).then(() => layer.remove())
}

// Un riflesso leggero segue il puntatore sui riquadri
document.addEventListener(
  'pointermove',
  (e) => {
    if (e.pointerType !== 'mouse' || !active()) return
    const card = e.target.closest?.('.card:not(.bento-hero)')
    if (!card) return
    const r = card.getBoundingClientRect()
    card.style.setProperty('--mx', `${e.clientX - r.left}px`)
    card.style.setProperty('--my', `${e.clientY - r.top}px`)
  },
  { passive: true }
)
