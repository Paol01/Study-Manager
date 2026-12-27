import { getWidgetToken, getSharedTimer, setSharedTimer } from './database.js'

// Collega il sito ai widget (telefono e bacheca di Windows).
// I widget non fanno il login: leggono i dati dalla funzione Supabase "widget" con un link segreto.

const FEED_CACHE = 'sm-widget'
const FEED_KEY = 'widget-feed'

// La bacheca dei widget esiste solo in Edge su Windows: altrove il service worker non serve
function supportsBoard() {
  const ua = navigator.userAgent
  return 'serviceWorker' in navigator && 'caches' in window && ua.includes('Edg/') && ua.includes('Windows')
}

function feedKey() {
  return new URL(import.meta.env.BASE_URL + FEED_KEY, location.origin).href
}

async function refreshBoard() {
  if (!supportsBoard()) return
  const registration = await navigator.serviceWorker.getRegistration(import.meta.env.BASE_URL)
  registration?.active?.postMessage('widget-refresh')
}

export async function connectWidget() {
  if (!supportsBoard() || !import.meta.env.PROD) return
  try {
    const token = await getWidgetToken()
    if (!token) return
    const url = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/widget/${token}`
    const cache = await caches.open(FEED_CACHE)
    await cache.put(feedKey(), new Response(JSON.stringify({ url })))
    await navigator.serviceWorker.register(`${import.meta.env.BASE_URL}sw.js`)
    await navigator.serviceWorker.ready
    await refreshBoard()
  } catch (err) {
    // il widget è un extra: il sito deve funzionare anche se non si collega
    console.warn('Widget non collegato:', err.message)
  }
}

// All'uscita dall'account il widget di Windows non deve più mostrare i dati
export async function disconnectWidget() {
  if (!supportsBoard()) return
  try {
    await caches.delete(FEED_CACHE)
    await refreshBoard()
  } catch {}
}

// ---------- Timer condiviso con i widget ----------
// Il timer del sito sta in localStorage; una copia sta nel database, dove la leggono e la
// cambiano anche i widget. SYNC_KEY ricorda l'ultima versione vista: se nel database ce n'è
// un'altra, il timer è stato toccato da un widget o da un altro dispositivo.
const SYNC_KEY = 'sm-timer-sync'

function lastSync() {
  try {
    return localStorage.getItem(SYNC_KEY)
  } catch {
    return null
  }
}

function rememberSync(version) {
  try {
    if (version) localStorage.setItem(SYNC_KEY, version)
  } catch {}
}

function toShared(active) {
  if (active?.status !== 'running' && active?.status !== 'paused') return null
  const now = Date.now()
  const elapsed = (active.segments || []).reduce((sum, s) => sum + Math.max(0, (s.end ?? now) - s.start), 0)
  return {
    ...(active.status === 'running' ? { base: now - elapsed } : { el: elapsed }),
    started: active.startedAt,
    sid: active.subjectId || null,
    pid: active.plannedId || null,
    items: active.itemIds || [],
    // Voce del Piano seguita (modules/sessions/timer.js): i widget la conservano senza usarla
    ...(active.plan ? { plan: active.plan } : {}),
  }
}

function fromShared(timer, local) {
  if (!timer) return null
  const now = Date.now()
  // stessa sessione: si tengono le attività e le note scelte sul sito
  const same = local && local.startedAt === timer.started ? local : {}
  return {
    mode: timer.sid ? 'guided' : 'free',
    activityTypes: [],
    notes: '',
    ...same,
    plannedId: timer.pid || null,
    subjectId: timer.sid || null,
    itemIds: timer.items || [],
    ...(timer.plan ? { plan: timer.plan } : {}),
    startedAt: timer.started || timer.base || now - timer.el,
    segments: timer.base ? [{ start: timer.base, end: null }] : [{ start: now - timer.el, end: now }],
    status: timer.base ? 'running' : 'paused',
  }
}

// Le scritture vanno in fila: con pausa e ripresa ravvicinate deve restare l'ultima
let queue = Promise.resolve()

export function pushTimer(active) {
  const timer = toShared(active)
  queue = queue
    .then(async () => {
      rememberSync((await setSharedTimer(timer))?.updated_at)
      await refreshBoard()
    })
    .catch((err) => console.warn('Timer non inviato ai widget:', err.message))
}

// Restituisce il timer cambiato altrove, oppure undefined se quello del sito è già aggiornato
export async function pullTimer(getLocal) {
  await queue
  const row = await getSharedTimer()
  if (!row || row.updated_at === lastSync()) return undefined
  const local = getLocal()
  // il riepilogo aperto non si butta: va prima salvato o scartato
  if (local?.status === 'summary') return undefined
  // primo collegamento: un timer già avviato sul sito vale più di un database vuoto
  if (!lastSync() && local && !row.timer) {
    pushTimer(local)
    return undefined
  }
  rememberSync(row.updated_at)
  if (!row.timer && !local) return undefined
  return fromShared(row.timer, local)
}
