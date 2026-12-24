import { getWidgetToken, getSubjectName, setWidgetTimer } from './database.js'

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

// Le scritture vanno in fila: con pausa e ripresa ravvicinate deve restare l'ultima
let queue = Promise.resolve()

// Copia nel database lo stato del timer, che altrimenti sta solo in questo browser
export function syncWidgetTimer(active) {
  const status = active?.status
  const now = Date.now()
  const elapsed = (active?.segments || []).reduce((sum, s) => sum + Math.max(0, (s.end ?? now) - s.start), 0)
  const subjectId = active?.subjectId || null
  queue = queue
    .then(async () => {
      let timer = null
      if (status === 'running') timer = { base: now - elapsed, name: subjectId ? await getSubjectName(subjectId) : null }
      else if (status === 'paused') timer = { el: elapsed }
      await setWidgetTimer(timer)
      await refreshBoard()
    })
    .catch((err) => console.warn('Timer non inviato al widget:', err.message))
}
