// Service worker usato solo per il widget nella bacheca di Windows 11.
// Non intercetta le richieste del sito: nessuna pagina viene messa in cache.
const TAGS = ['esami', 'studio', 'oggi']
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

// "Geometria e algebra lineare" -> "GAL"
const brief = (t) => {
  const words = t.split(/\s+/).filter((w) => w.length > 1)
  return words.length > 2 ? words.map((w) => w[0]).join('').toUpperCase() : t
}

// Prossime lezioni, saltando le vacanze e la sessione d'esame.
// I blocchi ricevuti valgono solo per i prossimi 7 giorni (settimane tipo dell'Orario).
function nextLessons(data, now, count) {
  const minute = now.getHours() * 60 + now.getMinutes()
  const out = []
  for (let i = 0; i < 7 && out.length < count; i++) {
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
const VIOLA = ['#7c3aed', '#a855f7', '#e879f9']
const TRACCIA = 'rgba(150, 130, 200, 0.28)'
const SCALA = 2

async function picture(width, height, draw) {
  if (typeof OffscreenCanvas === 'undefined') return ''
  try {
    const canvas = new OffscreenCanvas(width * SCALA, height * SCALA)
    const c = canvas.getContext('2d')
    c.scale(SCALA, SCALA)
    draw(c)
    const bytes = new Uint8Array(await (await canvas.convertToBlob({ type: 'image/png' })).arrayBuffer())
    let text = ''
    for (let i = 0; i < bytes.length; i += 8192) text += String.fromCharCode(...bytes.subarray(i, i + 8192))
    return `data:image/png;base64,${btoa(text)}`
  } catch {
    return '' // senza disegno il widget mostra comunque i testi
  }
}

function gradient(c, x0, y0, x1, y1, colors = VIOLA) {
  const g = c.createLinearGradient(x0, y0, x1, y1)
  colors.forEach((color, i) => g.addColorStop(i / (colors.length - 1), color))
  return g
}

function pill(c, x, y, w, h, fill) {
  c.fillStyle = fill
  c.beginPath()
  c.roundRect(x, y, w, h, Math.min(w, h) / 2)
  c.fill()
}

// Anello luminoso su un disco viola scuro: il testo al centro resta leggibile con ogni tema
function ring(pct, value, label) {
  const S = 124
  return picture(S, S, (c) => {
    const glow = c.createRadialGradient(S / 2, S / 2, 6, S / 2, S / 2, S / 2)
    glow.addColorStop(0, '#3b1d6e')
    glow.addColorStop(0.75, '#1a0f30')
    glow.addColorStop(1, '#150c26')
    c.fillStyle = glow
    c.beginPath()
    c.arc(S / 2, S / 2, S / 2 - 1, 0, Math.PI * 2)
    c.fill()
    const arc = (from, to, stroke) => {
      c.strokeStyle = stroke
      c.lineWidth = 10
      c.lineCap = 'round'
      c.beginPath()
      c.arc(S / 2, S / 2, S / 2 - 9, from, to)
      c.stroke()
    }
    arc(0, Math.PI * 2, 'rgba(167, 139, 250, 0.2)')
    const start = -Math.PI / 2
    c.shadowColor = '#a855f7'
    c.shadowBlur = 8 * SCALA
    arc(start, start + Math.PI * 2 * Math.max(0.005, Math.min(1, pct / 100)), gradient(c, 0, 0, S, S))
    c.shadowBlur = 0
    c.textAlign = 'center'
    c.fillStyle = '#f7f5ff'
    c.font = `700 ${value.length > 4 ? 22 : 32}px "Segoe UI", system-ui, sans-serif`
    c.fillText(value, S / 2, S / 2 + 7)
    c.fillStyle = '#c9b8ea'
    c.font = '400 13px "Segoe UI", system-ui, sans-serif'
    c.fillText(label, S / 2, S / 2 + 26)
  })
}

const meter = (pct) =>
  picture(256, 6, (c) => {
    pill(c, 0, 0, 256, 6, TRACCIA)
    if (pct > 0) pill(c, 0, 0, Math.max(8, (256 * Math.min(100, pct)) / 100), 6, gradient(c, 0, 0, 256, 0))
  })

const minutesOf = (data, day) => data.days.find((x) => x.d === day)?.m || 0

function bars(data, now, goal) {
  const minutes = Array.from({ length: 14 }, (_, i) => minutesOf(data, iso(plusDays(now, i - 13))))
  const top = Math.max(goal, ...minutes)
  return picture(268, 72, (c) => {
    minutes.forEach((m, i) => {
      const h = m ? Math.max(12, (72 * m) / top) : 10
      pill(c, i * 19.8, 72 - h, 10, h, m ? gradient(c, 0, 72 - h, 0, 72, ['#e879f9', '#7c3aed']) : TRACCIA)
    })
  })
}

async function viewEsami(data, now) {
  const progress = new Map(data.subjects.map((s) => [s.id, s.p]))
  const exams = data.exams
    .map((e) => ({ ...e, left: daysTo(e.d, now), p: progress.get(e.sid) ?? null }))
    .filter((e) => e.left >= 0)
  const next = exams[0]
  const seen = new Set(next ? [next.t] : [])
  const rows = await Promise.all(
    exams.slice(1, 6).map(async (e) => {
      const again = seen.has(e.t)
      seen.add(e.t)
      return {
        nome: brief(e.t) + (again ? ` · ${e.l.split(' ')[0]}` : ''),
        quando: shortDate(e.d),
        giorni: e.left < 2 ? inDays(e.left) : `${e.left} g`,
        quota: e.p == null ? '' : `${e.p}%`,
        barra: await meter(e.p ?? 0),
      }
    })
  )
  const pace = next && next.left > 0 && next.p != null ? (100 - next.p) / next.left : null
  return {
    nome: next ? next.t : 'Nessun esame',
    data: next ? `${shortDate(next.d)} · ${next.l}` : '',
    giorni: next ? inDays(next.left) : '',
    quota: next?.p != null ? `${next.p}% del programma` : '',
    ritmo: pace ? `Ritmo: ${pace.toLocaleString('it-IT', { maximumFractionDigits: 1 })}% al giorno` : '',
    anello: await ring(next?.p ?? 0, next ? String(next.left) : '–', next?.left === 1 ? 'giorno' : 'giorni'),
    altri: rows,
  }
}

async function viewStudio(data, now) {
  const goal = data.goal || 180
  const today = minutesOf(data, iso(now))
  const week = Array.from({ length: 7 }, (_, i) => minutesOf(data, iso(plusDays(now, -i))))
  const total = week.reduce((a, b) => a + b, 0)
  const timer = data.timer
  const running = timer?.base && now - timer.base < 12 * 3600000
  const started = running ? new Date(timer.base) : null
  return {
    titolo: running ? `Timer dalle ${clock(started.getHours() * 60 + started.getMinutes())}` : timer?.el ? 'Timer in pausa' : 'Studio oggi',
    materia: (running || timer?.el) && timer.name ? timer.name : `Obiettivo ${hours(goal)}`,
    oggi: hours(today),
    settimana: `7 giorni: ${hours(total)}`,
    media: `Media: ${hours(Math.round(total / 7))} al giorno`,
    raggiunto: `Obiettivo: ${week.filter((m) => m >= goal).length} su 7`,
    anello: await ring((today / goal) * 100, hours(today).replace(/^(\d+h) (\d+)m$/, '$1$2'), `di ${hours(goal)}`),
    barre: await bars(data, now, goal),
  }
}

const dueText = (left) =>
  left == null ? '' : left < -1 ? `${-left} giorni fa` : left === -1 ? 'ieri' : left < 2 ? inDays(left).toLowerCase() : `tra ${left} giorni`

// Voci del piano di studio di oggi ancora da fare, da quella in corso in poi; le voci di fila
// sullo stesso argomento diventano una riga sola
function studyPlan(data, now) {
  const minute = now.getHours() * 60 + now.getMinutes()
  const out = []
  for (const x of data.plan || []) {
    if (x.d !== iso(now) || x.ok || x.e <= minute) continue
    const last = out.at(-1)
    if (last && last.t === x.t && last.n === x.n) last.e = x.e
    else out.push({ ...x })
  }
  return out.map((x) => ({
    segno: x.s <= minute ? '▶' : '▷',
    titolo: x.t,
    info: [`${clock(x.s)}–${clock(x.e)}`, x.n ? brief(x.n) : ''].filter(Boolean).join(' · '),
    colore: 'Default',
  }))
}

async function viewOggi(data, now) {
  const row = (x, kind) => {
    const left = x.d ? daysTo(x.d, now) : null
    return {
      segno: kind === 'ripasso' ? '↻' : '○',
      titolo: x.t,
      info: [x.s ? brief(x.s) : '', kind, dueText(left)].filter(Boolean).join(' · '),
      colore: left != null && left < 0 ? 'Attention' : 'Default',
    }
  }
  const plan = studyPlan(data, now)
  const open = [...data.tasks.map((t) => row(t, '')), ...data.reviews.map((r) => row(r, 'ripasso'))]
  const today = iso(now)
  const planned = (a, date) => !a.w?.length || a.w.includes((date.getDay() + 6) % 7)
  const daily = data.daily.filter((a) => planned(a, now))
  const [lesson] = nextLessons(data, now, 1)
  const week = (a) => Array.from({ length: 7 }, (_, i) => a.log.includes(iso(plusDays(now, -i)))).filter(Boolean).length
  const made = daily.filter((a) => a.log.includes(today)).length
  const total = daily.length + open.length
  const late = [...data.tasks, ...data.reviews].filter((x) => x.d && daysTo(x.d, now) < 0).length
  return {
    anello: await ring(total ? (made / total) * 100 : 0, `${made}/${total}`, 'fatte'),
    ritardo: late ? `${late} in ritardo` : '',
    titolo: open.length === 1 ? '1 cosa aperta' : `${open.length} cose aperte`,
    vuoto: open.length || plan.length ? '' : 'Tutto fatto',
    pagina: plan.length ? 'piano' : 'cose-da-fare',
    cose: [...plan, ...open].slice(0, 3),
    tutte: [...plan, ...open].slice(0, 3),
    attivita: `Attività di oggi ${made}/${daily.length}`,
    abitudini: await Promise.all(
      daily.slice(0, 3).map(async (a) => ({
        nome: a.t,
        giorni: `${week(a)}/7`,
        barra: await meter((week(a) / 7) * 100),
      }))
    ),
    lezione: lesson ? `Lezione: ${lesson.title}` : 'Nessuna lezione',
    quando: lesson ? (lesson.live ? `fino alle ${lesson.end}` : `${lesson.label} ${lesson.start}`) : '',
  }
}

const VIEWS = { esami: viewEsami, studio: viewStudio, oggi: viewOggi }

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

async function updateWidgets(tags = TAGS) {
  if (!self.widgets) return
  const placed = []
  for (const tag of tags) {
    const widget = await self.widgets.getByTag(tag)
    if (widget?.instances?.length) placed.push(tag)
  }
  if (!placed.length) return
  const data = await loadData()
  await Promise.all(
    placed.map(async (tag) => {
      const template = await (await fetch(at(`widgets/${tag}.json`))).text()
      const view = data ? { pronto: true, ...(await VIEWS[tag](data, new Date())) } : { pronto: false }
      await self.widgets.updateByTag(tag, { template, data: JSON.stringify(view) })
    })
  )
}

async function installWidget(tag) {
  try {
    await self.registration.periodicSync?.register('widget', { minInterval: 15 * 60 * 1000 })
  } catch {
    // aggiornamento periodico non concesso: resta quello all'apertura della bacheca
  }
  await updateWidgets([tag])
}

async function openPage(page) {
  const windows = await self.clients.matchAll({ type: 'window', includeUncontrolled: true })
  const open = windows.find((c) => c.url.startsWith(self.registration.scope))
  if (!open) return self.clients.openWindow(at(`#${page}`))
  await open.focus()
  open.postMessage({ apri: page })
}

self.addEventListener('install', () => self.skipWaiting())
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim().then(() => updateWidgets())))
self.addEventListener('message', (e) => {
  if (e.data === 'widget-refresh') e.waitUntil(updateWidgets())
})
self.addEventListener('periodicsync', (e) => {
  if (e.tag === 'widget') e.waitUntil(updateWidgets())
})
self.addEventListener('widgetinstall', (e) => e.waitUntil(installWidget(e.widget.definition.tag)))
self.addEventListener('widgetresume', (e) => e.waitUntil(updateWidgets()))
self.addEventListener('widgetclick', (e) => {
  if (['esami', 'sessioni', 'orario', 'piano', 'cose-da-fare', 'attivita-giornaliere'].includes(e.action)) e.waitUntil(openPage(e.action))
})
