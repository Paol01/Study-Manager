import { getSavedStyle } from './theme.js'

// Transizioni ed effetti dello stile sobrio e di quelli 3D (effetti.css). Le pagine non ne sanno niente: un
// osservatore guarda cosa cambia nella pagina e anima solo quello che è nuovo, diverso o spostato, quindi un
// ridisegno identico resta fermo. Si spengono in Impostazioni e se il dispositivo chiede meno movimento.
const EASE = 'cubic-bezier(.2, .8, .2, 1)'
const ENTER_MS = 1400 // dopo l'apertura di una pagina i riquadri che arrivano entrano in scena
const WAIT_MS = 350 // quanto si aspettano i dati della pagina nuova prima di mostrarla comunque
const BLOCKS = '.bento-hero-left, .pill, .card, .tt-tabs, .prog-tools, .st-periods'
const NUMBERS = '.stats strong, .st-kpi strong'
const ROWS = '.node-row, .td-item, .ses-item, .ann-card, .da-item, .pl-act, .home-plan-item'
const LISTS = '.home-plan-list, .pl-day, .bento-daily-list'
const TITLES = '.card h2, .card h3'
const NOISE = '01<>/\\|{}[]#$%*+=?'
const calm = matchMedia('(prefers-reduced-motion: reduce)')

let enterUntil = 0
let direction = 1
let sliding = false // la pagina nuova sta entrando con una transizione del browser
let origin = null // riquadro da cui si è aperta la pagina
let transition = null
let shown = new Set() // riquadri già entrati
let sizes = new Map() // barre, anelli e colonne: ultima misura
let numbers = new Map() // ultimo testo di ogni numero
let titles = new Set() // titoli già decifrati (Terminale)
let rows = null // righe degli elenchi già viste
let spots = new Map() // dove stava ogni riquadro e ogni riga
let ticked = null // voce appena spuntata
const writing = new WeakMap() // elementi con il testo animato → ultimo testo scritto

export const getSavedMotion = () => localStorage.getItem('sm-effetti') !== '0'
export function applyMotion(on = getSavedMotion()) {
  localStorage.setItem('sm-effetti', on ? '1' : '0')
  document.documentElement.classList.toggle('effetti', on && getSavedStyle() !== 'classico')
}
const active = () => document.documentElement.classList.contains('effetti') && !calm.matches
const terminal = () => document.documentElement.classList.contains('terminale')
const phone = () => innerWidth <= 1060
const play = (el, frames, duration, options) => el.animate(frames, { duration, easing: EASE, fill: 'backwards', ...options })

// Testo che cambia a ogni fotogramma fino a quello vero. Se nel frattempo la pagina lo riscrive, si ferma.
function write(el, text, duration, at) {
  let start = 0
  writing.set(el, text)
  const step = (now) => {
    start ||= now
    if (!el.isConnected || el.textContent !== writing.get(el)) return writing.delete(el)
    const u = Math.min(1, (now - start) / duration)
    const next = u < 1 ? at(u) : text
    if (next !== el.textContent) el.textContent = next
    writing.set(el, next)
    if (u < 1) requestAnimationFrame(step)
    else setTimeout(() => writing.delete(el))
  }
  requestAnimationFrame(step)
}
const decode = (el, text, duration) =>
  write(el, text, duration, (u) => [...text].map((c, i) => (c === ' ' || i < u * text.length ? c : NOISE[(Math.random() * NOISE.length) | 0])).join(''))

// Riquadri: entrano uno dopo l'altro, dal lato della voce di menu verso cui ci si sposta
function enterBlocks(view) {
  const axis = phone() ? 'X' : 'Y'
  let order = 0
  view.querySelectorAll(BLOCKS).forEach((el, i) => {
    if (el.parentElement.closest('.card:not(.bento-hero)') || el.matches('.bento-hero') || shown.has(i)) return
    shown.add(i)
    if (el.getBoundingClientRect().top > innerHeight) return
    const n = Math.min(order++, 7)
    if (terminal()) {
      // Stampati dall'alto in basso, una riga alla volta
      const steps = Math.min(16, Math.max(3, Math.round(el.offsetHeight / 24)))
      play(el, [{ clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0 0)' }], steps * 26, { easing: `steps(${steps})`, delay: 60 + n * 70 })
    } else if (sliding) {
      // La pagina scorre già tutta: i riquadri la seguono, ognuno un po' più indietro
      play(el, [{ transform: `translate${axis}(${direction * (18 + n * 16)}px)` }, { transform: 'none' }], 480 + n * 45)
    } else play(el, [{ opacity: 0, transform: `translate${axis}(${direction * 26}px)` }, { opacity: 1, transform: 'none' }], 420, { delay: n * 45 })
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
    if (writing.has(el)) return
    const text = el.textContent
    const before = numbers.get(i)
    numbers.set(i, text)
    if (before !== undefined && before !== text && !entering) {
      play(el, [{ transform: 'none' }, { transform: 'scale(1.28)', color: 'var(--home-accent)' }, { transform: 'none' }], 480)
      return
    }
    const target = parseInt(text, 10)
    if (!entering || before !== undefined || !/^\d+(?!\d*[-/:])/.test(text) || target < 3) return
    if (terminal()) decode(el, text, 600)
    else write(el, text, 700, (u) => text.replace(/^\d+/, Math.round(target * (1 - (1 - u) ** 3))))
  })
}

// Terminale: i titoli arrivano come caratteri a caso e si decifrano, quello della pagina si batte a macchina
function decodeTitles(view) {
  view.querySelectorAll(TITLES).forEach((el, i) => {
    if (titles.has(i) || el.childElementCount || writing.has(el) || el.getBoundingClientRect().top > innerHeight) return
    titles.add(i)
    decode(el, el.textContent, 520)
  })
  const title = view.querySelector('.bento-date-badge')
  if (!title || titles.has('page')) return
  titles.add('page')
  const steps = title.textContent.trim().length + 2
  play(title, [{ clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0 0 0)' }], steps * 34, { easing: `steps(${steps})`, delay: 90 })
}

// Righe che compaiono aprendo una lezione o aggiungendo qualcosa
function slideRows(view, entering) {
  const now = new Set()
  let order = 0
  view.querySelectorAll(ROWS).forEach((el) => {
    if (!el.offsetParent) return
    const key = keyOf(el)
    now.add(key)
    if (entering || !rows || rows.has(key) || order > 20) return
    play(el, [{ opacity: 0, transform: 'translateY(-10px)' }, { opacity: 1, transform: 'none' }], 260, { delay: order++ * 22 })
  })
  rows = now
}

const keyOf = (el) => el.dataset.id || el.dataset.task || el.textContent.trim().slice(0, 80)

// Dove sta ogni riquadro e ogni riga, rispetto al riquadro o alla riga che lo contiene
function measure(view) {
  const now = new Map()
  const rects = new Map()
  const rectOf = (el) => rects.get(el) || rects.set(el, el.getBoundingClientRect()).get(el)
  view.querySelectorAll(`.card, ${ROWS}`).forEach((el, i) => {
    if (i > 700) return
    const box = el.parentElement.closest(`.card, ${ROWS}`) || view
    const card = el.matches('.card') && !el.matches(ROWS)
    const key = card ? `card${el.id || el.className}${el.querySelector('h2, h3')?.textContent || i}` : `row${keyOf(el)}`
    const a = rectOf(el)
    const b = rectOf(box)
    // Una riga chiusa non ha un posto; due voci con lo stesso testo non si distinguono: restano ferme
    now.set(key, !a.width || now.has(key) ? null : { el, x: a.left - b.left, y: a.top - b.top, top: a.top })
  })
  return now
}

// Quello che ha cambiato posto ci arriva scorrendo, invece di saltarci
function moveSpots(view, entering) {
  const now = measure(view)
  if (!entering) {
    for (const [key, to] of now) {
      const from = spots.get(key)
      if (!from || !to) continue
      const dx = from.x - to.x
      const dy = from.y - to.y
      if (Math.abs(dx) + Math.abs(dy) < 3 || Math.abs(dy) > 1600 || to.top > innerHeight + 200 || to.el.getAnimations().length) continue
      play(to.el, [{ transform: `translate(${dx}px, ${dy}px)` }, { transform: 'none' }], 360, { fill: 'none' })
    }
  }
  spots = now
}

// La voce appena spuntata è attraversata da una luce del colore della materia
function washTicked(view) {
  if (!ticked || performance.now() - ticked.at > 4000) return
  const el = [...view.querySelectorAll('.done, .is-done')].find((x) => x.textContent.trim().slice(0, 80) === ticked.text)
  if (!el) return
  const image = `linear-gradient(100deg, transparent 20%, color-mix(in srgb, ${ticked.color} 55%, transparent) 50%, transparent 80%)`
  const frame = (x) => ({ backgroundImage: image, backgroundRepeat: 'no-repeat', backgroundSize: '60% 100%', backgroundPosition: `${x}% 0` })
  play(el, [frame(-160), frame(260)], 760, { easing: terminal() ? 'steps(14)' : 'ease-out' })
  const box = el.querySelector('input[type="checkbox"]')
  if (box && !terminal()) play(box, [{ transform: 'scale(.5)' }, { transform: 'scale(1.35)' }, { transform: 'none' }], 420)
  ticked = null
}

function look(view) {
  if (!active()) return
  const entering = performance.now() < enterUntil
  moveSpots(view, entering)
  if (entering) {
    enterBlocks(view)
    if (terminal()) decodeTitles(view)
  }
  growBars(view, entering)
  countNumbers(view, entering)
  slideRows(view, entering)
  washTicked(view)
}

export function watchMotion(view) {
  // Il richiamo arriva prima che il browser disegni: niente si vede fuori posto
  new MutationObserver((changes) => changes.some((c) => !writing.has(c.target)) && look(view)).observe(view, { childList: true, subtree: true })
  view.addEventListener('change', onCheck, true)
  const before = (e) => {
    if (!active()) return
    spots = measure(view)
    const card = e.target.closest?.('a[href^="#"]')?.closest('.card:not(.bento-hero)')
    if (card) origin = { rect: card.getBoundingClientRect(), at: performance.now() }
  }
  view.addEventListener('click', before, true)
  view.addEventListener('change', before, true)
}

// Cambio di pagina: il segno del menu scivola dalla vecchia voce alla nuova
const places = (navbar) => [...navbar.querySelectorAll('.bento-nav-item, .bento-icon-btn')].filter((el) => el.offsetParent)
export function navState(navbar) {
  const items = places(navbar)
  const index = items.findIndex((el) => el.classList.contains('active'))
  return index < 0 ? null : { index, rect: items[index].getBoundingClientRect() }
}
// Prepara il segno al posto vecchio; parte insieme alla pagina. `waits`: la pagina di prima resta fino alla nuova.
export function moveMark(navbar, before) {
  navbar.classList.remove('is-moving')
  const mark = { waits: false, start() {} }
  if (!active() || !before) return mark
  mark.waits = !!document.startViewTransition && document.visibilityState === 'visible'
  const after = navState(navbar)
  if (!after || after.index === before.index) return mark
  direction = Math.sign(after.index - before.index)
  const a = before.rect
  const b = after.rect
  const ghost = document.createElement('span')
  ghost.className = 'nav-ghost'
  Object.assign(ghost.style, { left: `${b.left}px`, top: `${b.top}px`, width: `${b.width}px`, height: `${b.height}px` })
  navbar.append(ghost)
  navbar.classList.add('is-moving')
  // Il segno si allunga verso la voce nuova e poi si raccoglie
  const flat = phone()
  const far = flat ? 1 + Math.abs(a.left - b.left) / 90 : 1 + Math.abs(a.top - b.top) / 160
  const half = `translate(${(a.left - b.left) / 2}px, ${(a.top - b.top) / 2}px) scale${flat ? 'X' : 'Y'}(${Math.min(far, 3)})`
  const slide = play(ghost, [{ transform: `translate(${a.left - b.left}px, ${a.top - b.top}px)` }, { transform: half }, { transform: 'none' }], 380, { easing: 'ease-in-out' })
  slide.pause()
  slide.finished
    .then(() => {
      ghost.remove()
      navbar.classList.remove('is-moving')
    })
    .catch(() => {})
  mark.start = () => slide.play()
  return mark
}

function resetPage() {
  enterUntil = performance.now() + ENTER_MS
  shown = new Set()
  sizes = new Map()
  numbers = new Map()
  titles = new Set()
  spots = new Map()
  rows = null
}

// Cambio di pagina. Il browser fotografa quella vecchia, `draw` disegna la nuova e le due si muovono insieme.
export function changePage(mark, draw) {
  transition?.skipTransition()
  transition = null
  if (!mark.waits) {
    resetPage()
    mark.start()
    draw()
    return null
  }
  const from = origin && performance.now() - origin.at < 1500 ? origin.rect : null
  origin = null
  let line = null
  const mine = document.startViewTransition(async () => {
    resetPage()
    sliding = true
    const drawn = draw()
    await Promise.race([drawn, new Promise((done) => setTimeout(done, WAIT_MS))])
    if (terminal()) {
      line = document.createElement('div')
      line.className = 'crt-line'
      document.body.append(line)
    }
    enterUntil = performance.now() + ENTER_MS
    mark.start()
  })
  transition = mine
  mine.ready
    .then(() => movePages(from))
    .catch(() => {})
    .finally(() => (sliding = false))
  mine.finished
    .catch(() => {})
    .finally(() => {
      line?.remove()
      if (transition === mine) transition = null
    })
  return mine.updateCallbackDone
}

function movePages(from) {
  const move = (part, frames, duration, easing = EASE) => document.documentElement.animate(frames, { duration, easing, fill: 'both', pseudoElement: `::view-transition-${part}` })
  if (terminal()) {
    // La pagina vecchia si disturba, poi una riga luminosa scende e stampa la nuova
    move('old(root)', [{ transform: 'none', filter: 'none' }, { transform: 'translateX(-9px) skewX(-2deg)', filter: 'brightness(1.8) contrast(1.4)' }, { transform: 'translateX(7px)', filter: 'brightness(.7)' }, { transform: 'none', filter: 'brightness(.45)' }], 170, 'steps(3)')
    move('new(root)', [{ clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0 0)' }], 430, 'steps(22)')
    move('group(linea)', [{ transform: 'translateY(0)' }, { transform: `translateY(${innerHeight}px)` }], 430, 'steps(22)')
    return
  }
  if (from) {
    // Aperta da un riquadro: la pagina nuova si allarga da lì
    const cut = `inset(${Math.max(0, from.top)}px ${Math.max(0, innerWidth - from.right)}px ${Math.max(0, innerHeight - from.bottom)}px ${Math.max(0, from.left)}px round 14px)`
    move('old(root)', [{ filter: 'none', transform: 'none' }, { filter: 'brightness(.45)', transform: 'scale(.97)' }], 460)
    move('new(root)', [{ clipPath: cut, opacity: 0 }, { opacity: 1, offset: 0.25 }, { clipPath: 'inset(0 0 0 0 round 0)', opacity: 1 }], 480, 'cubic-bezier(.4, 0, .1, 1)')
    return
  }
  if (phone()) {
    move('old(root)', [{ transform: 'none', filter: 'none' }, { transform: `translateX(${-direction * 28}%)`, filter: 'brightness(.4)' }], 400)
    move('new(root)', [{ transform: `translateX(${direction * 100}%)` }, { transform: 'none' }], 400)
    return
  }
  move('old(root)', [{ transform: 'none', opacity: 1 }, { transform: `translateY(${-direction * 36}px) scale(.965)`, opacity: 0 }], 260, 'ease-in')
  move('new(root)', [{ transform: `translateY(${direction * 90}px)`, opacity: 0 }, { transform: 'none', opacity: 1 }], 500)
}

// Spunte: scintille dal punto toccato; quando l'elenco è finito, la festa è più grande
function onCheck(e) {
  const box = e.target
  if (!active() || box.type !== 'checkbox' || !box.checked) return
  const list = box.closest(LISTS)
  if (!list) return
  const r = box.getBoundingClientRect()
  const x = r.left + r.width / 2
  const y = r.top + r.height / 2
  const row = box.closest('[style*="--subj"], [style*="--c:"]')
  const css = getComputedStyle(row || box)
  const color = css.getPropertyValue('--subj') || css.getPropertyValue('--c') || 'var(--home-accent)'
  ticked = { text: (box.closest('li, .home-plan-item, .pl-row') || box.parentElement).textContent.trim().slice(0, 80), color, at: performance.now() }
  if (terminal()) message('+1 OK', x, y)
  else {
    ring(x, y, 46, 480, color)
    sparks(x, y, 10, 38, [color, 'var(--home-accent)'])
  }
  const selector = LISTS.split(', ').find((s) => list.matches(s))
  setTimeout(() => {
    const boxes = [...document.querySelectorAll(`${selector} input[type="checkbox"]`)]
    if (boxes.length > 1 && boxes.every((b) => b.checked)) celebrate(selector === '.bento-daily-list' ? 'ATTIVITÀ COMPLETATE' : 'PIANO COMPLETATO', color)
  }, 500)
}

// Elenco finito: tre onde dal centro e coriandoli, oppure il messaggio del Terminale
function celebrate(text, color) {
  if (terminal()) return message(text)
  const x = innerWidth / 2
  const y = innerHeight * 0.42
  const reach = Math.min(innerWidth, 900)
  ;['var(--home-accent)', color, '#ffffff'].forEach((c, i) => ring(x, y, reach * (0.95 - i * 0.2), 1100, c, i * 130))
  sparks(x, y, 80, reach * 0.48, ['var(--home-accent)', '#ffffff', color])
}

function overlay(name) {
  const el = document.createElement('div')
  el.className = name
  el.setAttribute('aria-hidden', 'true')
  document.body.append(el)
  return el
}

function ring(x, y, size, duration, color, delay = 0) {
  const el = overlay('tick-ring')
  Object.assign(el.style, { left: `${x - size / 2}px`, top: `${y - size / 2}px`, width: `${size}px`, height: `${size}px`, borderColor: color })
  play(el, [{ transform: 'scale(0)', opacity: 0.9 }, { transform: 'scale(1)', opacity: 0 }], duration, { delay }).finished.finally(() => el.remove())
}

// Terminale: un avviso accanto alla casella o, senza posizione, in mezzo allo schermo
function message(text, x, y) {
  const big = x === undefined
  const el = overlay(big ? 'tty tty-big' : 'tty')
  if (!big) Object.assign(el.style, { left: `${x + 18}px`, top: `${y - 10}px` })
  el.textContent = text
  decode(el, text, big ? 700 : 220)
  const frames = big
    ? [{ clipPath: 'inset(50% 0)' }, { clipPath: 'inset(0 0)', offset: 0.12 }, { clipPath: 'inset(0 0)', offset: 0.9 }, { clipPath: 'inset(50% 0)' }]
    : [{ transform: 'none', opacity: 1 }, { transform: 'translateY(-14px)', opacity: 1, offset: 0.7 }, { transform: 'translateY(-22px)', opacity: 0 }]
  play(el, frames, big ? 2300 : 900, { easing: big ? 'linear' : EASE }).finished.finally(() => el.remove())
}

function sparks(x, y, count, reach, colors) {
  const layer = overlay('sparks')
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

// Un riflesso leggero segue il puntatore sui riquadri; quelli piccoli e senza campi si inclinano appena
let tilted = null
const straighten = () => {
  tilted?.style.removeProperty('--tilt')
  tilted = null
}
document.addEventListener(
  'pointermove',
  (e) => {
    if (e.pointerType !== 'mouse' || !active()) return
    const card = e.target.closest?.('.card:not(.bento-hero)')
    if (card !== tilted) straighten()
    if (!card) return
    const r = card.getBoundingClientRect()
    card.style.setProperty('--mx', `${e.clientX - r.left}px`)
    card.style.setProperty('--my', `${e.clientY - r.top}px`)
    if (terminal() || (card !== tilted && (r.height > 420 || r.width > 700 || card.querySelector('.card, select, textarea, input:not([type="checkbox"])')))) return
    tilted = card
    const x = (e.clientX - r.left) / r.width - 0.5
    const y = (e.clientY - r.top) / r.height - 0.5
    card.style.setProperty('--tilt', `perspective(900px) rotateX(${(-y * 4).toFixed(2)}deg) rotateY(${(x * 4).toFixed(2)}deg)`)
  },
  { passive: true }
)
document.documentElement.addEventListener('pointerleave', straighten)
