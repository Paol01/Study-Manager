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

// Prossima lezione, saltando le vacanze e la sessione d'esame
function nextLesson(data, now) {
  const minute = now.getHours() * 60 + now.getMinutes()
  for (let i = 0; i < 120; i++) {
    const date = plusDays(now, i)
    const day = iso(date)
    if (data.off.some((o) => day >= o.a && day <= o.b)) continue
    const weekday = (date.getDay() + 6) % 7
    const block = data.blocks.find((b) => b.d === weekday && (i > 0 || b.e > minute))
    if (!block) continue
    if (i === 0 && block.s <= minute) return { title: block.t, when: `in corso fino alle ${clock(block.e)}` }
    const label = i === 0 ? 'oggi' : i === 1 ? 'domani' : i < 7 ? GIORNI[weekday] : shortDate(day)
    return { title: block.t, when: `${label} alle ${clock(block.s)}` }
  }
  return { title: 'Nessuna lezione', when: '' }
}

function view(data, now = new Date()) {
  const exams = data.exams.map((e) => ({ ...e, left: daysTo(e.d, now) })).filter((e) => e.left >= 0)
  const next = exams[0]
  const minutes = data.days.find((x) => x.d === iso(now))?.m || 0
  const goal = data.goal || 180
  const filled = Math.min(10, Math.round((minutes / goal) * 10))
  const timer = data.timer
  const running = timer?.base && now - timer.base < 12 * 3600000
  const lesson = nextLesson(data, now)
  return {
    pronto: true,
    esame: next ? next.t : 'Nessun esame in programma',
    giorni: next ? inDays(next.left) : '',
    data: next ? `${shortDate(next.d)} · ${next.l}` : '',
    altri: exams.slice(1, 4).map((e) => ({ nome: e.t, giorni: e.left < 2 ? inDays(e.left) : `${e.left} g` })),
    studio: `${hours(minutes)} di ${hours(goal)}`,
    barra: '●'.repeat(filled) + '○'.repeat(10 - filled),
    timer: running
      ? `Timer dalle ${clock(new Date(timer.base).getHours() * 60 + new Date(timer.base).getMinutes())}${timer.name ? ` · ${timer.name}` : ''}`
      : timer?.el
        ? `Timer in pausa a ${hours(Math.floor(timer.el / 60000))}`
        : '',
    lezione: lesson.title,
    quando: lesson.when,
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
  await self.widgets.updateByTag(TAG, { template, data: JSON.stringify(data ? view(data) : { pronto: false }) })
}

async function installWidget() {
  try {
    await self.registration.periodicSync?.register(TAG, { minInterval: 15 * 60 * 1000 })
  } catch {
    // aggiornamento periodico non concesso: restano apertura della bacheca e pulsante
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
  if (e.action === 'aggiorna') e.waitUntil(updateWidget())
  else if (['esami', 'sessioni', 'orario', 'home'].includes(e.action)) e.waitUntil(openPage(e.action))
})
