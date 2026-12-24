// Service worker usato solo per il widget nella bacheca di Windows 11.
// Non intercetta le richieste del sito: nessuna pagina viene messa in cache.
const TAG = 'studio'
const CACHE = 'sm-widget'
const at = (path) => new URL(path, self.registration.scope).href

const GIORNI = ['lun', 'mar', 'mer', 'gio', 'ven', 'sab', 'dom']
const MESI = ['gen', 'feb', 'mar', 'apr', 'mag', 'giu', 'lug', 'ago', 'set', 'ott', 'nov', 'dic']

const two = (n) => String(n).padStart(2, '0')
const iso = (d) => `${d.getFullYear()}-${two(d.getMonth() + 1)}-${two(d.getDate())}`
const plusDays = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n)
const daysTo = (day, now) => {
  const [y, m, g] = day.split('-').map(Number)
  return Math.round((Date.UTC(y, m - 1, g) - Date.UTC(now.getFullYear(), now.getMonth(), now.getDate())) / 86400000)
}
const shortDate = (day) => {
  const [, m, g] = day.split('-').map(Number)
  return `${g} ${MESI[m - 1]}`
}
const clock = (min) => `${Math.floor(min / 60)}:${two(min % 60)}`
const hours = (min) => (min < 60 ? `${min}m` : `${Math.floor(min / 60)}h${min % 60 ? ` ${min % 60}m` : ''}`)
const inDays = (n) => (n === 0 ? 'Oggi' : n === 1 ? 'Domani' : `${n} giorni`)

// "Geometria e algebra lineare" -> "GAL"; da "Laboratorio FDI" -> "FDI"
const brief = (t) => {
  const words = t.split(/\s+/).filter((w) => w.length > 1)
  return words.length > 2 ? words.map((w) => w[0]).join('').toUpperCase() : t
}
const code = (t) => t.match(/\b[A-Z][A-Z0-9]+\b/)?.[0] ?? t

// Prossime lezioni, saltando le vacanze e la sessione d'esame
function nextLessons(data, now, count) {
  const minute = now.getHours() * 60 + now.getMinutes()
  const out = []
  for (let i = 0; i < 120 && out.length < count; i++) {
    const date = plusDays(now, i)
    const day = iso(date)
    if (data.off.some((o) => day >= o.a && day <= o.b)) continue
    const weekday = (date.getDay() + 6) % 7
    for (const b of data.blocks) {
      if (b.d !== weekday || (i === 0 && b.e <= minute) || out.length >= count) continue
      const label = i === 0 ? 'oggi' : i === 1 ? 'domani' : i < 7 ? GIORNI[weekday] : shortDate(day)
      out.push({ title: b.t, day, label, start: clock(b.s), end: clock(b.e), live: i === 0 && b.s <= minute })
    }
  }
  return out
}

// I disegni sono immagini create qui: le Adaptive Card non hanno grafici.
// Il grigio è semitrasparente, così va bene con il tema chiaro e con quello scuro.
const VIOLA = '#a855f7'
const TRACCIA = 'rgba(140, 140, 160, 0.35)'
const PUNTO = '#8a8a9c'
const SCALA = 3

async function picture(width, height, draw) {
  if (typeof OffscreenCanvas === 'undefined') return ''
  try {
    const canvas = new OffscreenCanvas(width * SCALA, height * SCALA)
    const c = canvas.getContext('2d')
    c.scale(SCALA, SCALA)
    draw(c)
    const bytes = new Uint8Array(await (await canvas.convertToBlob({ type: 'image/png' })).arrayBuffer())
    return `data:image/png;base64,${btoa(String.fromCharCode(...bytes))}`
  } catch {
    return '' // senza disegno il widget mostra comunque i testi
  }
}

function pill(c, x, y, w, h, color) {
  c.fillStyle = color
  c.beginPath()
  c.roundRect(x, y, w, h, Math.min(w, h) / 2)
  c.fill()
}

// Prossimi tre appelli su una linea che parte da oggi
function examLine(exams) {
  if (!exams.length) return ''
  const seen = exams.slice(0, 3)
  const span = Math.max(1, seen[seen.length - 1].left)
  return picture(112, 12, (c) => {
    pill(c, 0, 3.5, 112, 5, TRACCIA)
    for (const e of [...seen].reverse()) pill(c, (102 * e.left) / span, 1, 10, 10, e === seen[0] ? VIOLA : PUNTO)
  })
}

// Una barra per ciascuno degli ultimi 7 giorni, oggi a destra
function weekBars(data, now, goal) {
  const minutes = Array.from({ length: 7 }, (_, i) => data.days.find((x) => x.d === iso(plusDays(now, i - 6)))?.m || 0)
  const top = Math.max(goal, ...minutes)
  return picture(112, 34, (c) => {
    minutes.forEach((m, i) => {
      const h = m ? Math.max(9, (34 * m) / top) : 9
      pill(c, i * 17, 34 - h, 9, h, m ? VIOLA : TRACCIA)
    })
  })
}

async function view(data, now = new Date()) {
  const exams = data.exams.map((e) => ({ ...e, left: daysTo(e.d, now) })).filter((e) => e.left >= 0)
  const next = exams[0]
  const minutes = data.days.find((x) => x.d === iso(now))?.m || 0
  const goal = data.goal || 180
  const timer = data.timer
  const running = timer?.base && now - timer.base < 12 * 3600000
  const started = running ? new Date(timer.base) : null
  const [lesson, after] = nextLessons(data, now, 2)
  const [linea, settimana] = await Promise.all([examLine(exams), weekBars(data, now, goal)])
  return {
    pronto: true,
    esame: next ? next.t : 'Esami',
    giorni: next ? inDays(next.left) : 'Nessuno',
    data: next ? shortDate(next.d) : '',
    altri: exams.slice(1, 5).map((e) => ({ nome: e.t, quando: shortDate(e.d), giorni: e.left < 2 ? inDays(e.left) : `${e.left} g` })),
    studioNome: running ? `Timer dalle ${clock(started.getHours() * 60 + started.getMinutes())}` : timer?.el ? 'Timer in pausa' : 'Studio oggi',
    studio: hours(minutes),
    studioInfo: running && timer.name ? brief(timer.name) : `di ${hours(goal)}`,
    lezioneNome: lesson?.live ? 'Lezione ora' : 'Prossima lezione',
    lezione: lesson ? lesson.title : 'Nessuna',
    quando: lesson ? (lesson.live ? `fino alle ${lesson.end}` : `${lesson.label} ${lesson.start}`) : '',
    quandoBreve: lesson ? (lesson.live ? 'ora' : lesson.label) : '',
    poi: after ? `poi ${code(after.title)} ${after.day === lesson.day ? after.start : after.label}` : '',
    linea,
    settimana,
  }
}

// Dati freschi dalla funzione Supabase; senza rete si usano gli ultimi salvati
async function loadData() {
  const cache = await caches.open(CACHE)
  const saved = await cache.match(at('widget-feed'))
  if (!saved) return null
  const { url } = await saved.json()
  try {
    const res = await fetch(url, { cache: 'no-store' })
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    const data = await res.json()
    await cache.put(at('widget-dati'), new Response(JSON.stringify(data)))
    return data
  } catch {
    const last = await cache.match(at('widget-dati'))
    return last ? last.json() : null
  }
}

async function updateWidget() {
  if (!self.widgets) return
  const widget = await self.widgets.getByTag(TAG)
  if (!widget?.instances?.length) return
  const [template, data] = await Promise.all([fetch(at('widgets/studio.json')).then((r) => r.text()), loadData()])
  await self.widgets.updateByTag(TAG, { template, data: JSON.stringify(data ? await view(data) : { pronto: false }) })
}

async function installWidget() {
  try {
    await self.registration.periodicSync?.register(TAG, { minInterval: 15 * 60 * 1000 })
  } catch {
    // aggiornamento periodico non concesso: resta quello all'apertura della bacheca
  }
  await updateWidget()
}

async function openPage(page) {
  const windows = await self.clients.matchAll({ type: 'window', includeUncontrolled: true })
  const open = windows.find((c) => c.url.startsWith(self.registration.scope))
  if (!open) return self.clients.openWindow(at(`#${page}`))
  await open.focus()
  open.postMessage({ apri: page })
}

self.addEventListener('install', () => self.skipWaiting())
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim().then(updateWidget)))
self.addEventListener('message', (e) => {
  if (e.data === 'widget-refresh') e.waitUntil(updateWidget())
})
self.addEventListener('periodicsync', (e) => {
  if (e.tag === TAG) e.waitUntil(updateWidget())
})
self.addEventListener('widgetinstall', (e) => e.waitUntil(installWidget()))
self.addEventListener('widgetresume', (e) => e.waitUntil(updateWidget()))
self.addEventListener('widgetclick', (e) => {
  if (['esami', 'sessioni', 'orario'].includes(e.action)) e.waitUntil(openPage(e.action))
})
