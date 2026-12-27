import { pullTimer, pushTimer } from '../../services/widget.js'

// Timer della sessione in corso. Sta in localStorage, con una copia nel database per i widget.
// active.plan c'è quando la sessione segue il Piano:
// { day, title, stretches: [{ id, start, min, pause }], passed, rest }
// - stretches: le voci del piano, con i minuti da studiare e quelli di pausa che seguono (0 = nessuna);
// - passed: quante sono già arrivate alla fine; rest: la pausa in corso { at, until, late }.

const TIMER_KEY = 'sm-active-session'
export const TIMER_EVENT = 'sm-timer'
const MINUTE = 60000
// Oltre questi minuti lo stacco è un pezzo di giornata (es. il pranzo), non una pausa da contare
const LONG_PAUSE = 30
const LATE = 2 * MINUTE

export function loadActiveTimer() {
  try {
    const raw = localStorage.getItem(TIMER_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

export function storeActiveTimer(active) {
  try {
    if (active) localStorage.setItem(TIMER_KEY, JSON.stringify(active))
    else localStorage.removeItem(TIMER_KEY)
  } catch {}
}

export function saveActiveTimer(active) {
  storeActiveTimer(active)
  pushTimer(active)
}

export function elapsedMs(active, now = Date.now()) {
  if (!active || !Array.isArray(active.segments)) return 0
  return active.segments.reduce((sum, s) => sum + Math.max(0, (s.end ?? now) - s.start), 0)
}

// Minuti di studio alla fine di ogni voce del piano, dall'inizio della sessione
export function stretchEnds(plan) {
  let total = 0
  return plan.stretches.map((s) => (total += s.min))
}

// Pausa del piano già arrivata: { passed, at }, o null. Conta i minuti studiati, non l'orologio.
export function duePause(active, now = Date.now()) {
  if (active?.status !== 'running' || !active.plan) return null
  const elapsed = elapsedMs(active, now)
  const ends = stretchEnds(active.plan)
  const index = active.plan.stretches.findIndex((s, i) => i >= active.plan.passed && s.pause > 0)
  if (index < 0 || elapsed < ends[index] * MINUTE) return null
  return { passed: index + 1, at: now - (elapsed - ends[index] * MINUTE) }
}

// Ferma il timer nel momento in cui è cominciata la pausa, anche se il sito era chiuso
export function startPause(active, { passed, at }, now = Date.now()) {
  const last = active.segments.at(-1)
  last.end = Math.max(at, last.start)
  active.status = 'paused'
  const { pause } = active.plan.stretches[passed - 1]
  active.plan.passed = passed
  active.plan.rest = {
    at: last.end,
    until: pause > LONG_PAUSE ? null : last.end + pause * MINUTE,
    late: now - last.end > LATE,
  }
}

// Riprende a contare; since: da quando (la pausa saltata conta come studio)
export function resumeTimer(active, since = Date.now()) {
  active.segments.push({ start: since, end: null })
  active.status = 'running'
  if (!active.plan) return
  active.plan.rest = null
  // Le pause passate mentre si continuava a studiare non tornano indietro
  const minutes = elapsedMs(active) / MINUTE
  const reached = stretchEnds(active.plan).filter((end) => end <= minutes).length
  active.plan.passed = Math.max(active.plan.passed, reached)
}

let audio = null

// Da chiamare in un clic: il browser lascia suonare e avvisare solo dopo un gesto
export function allowAlerts() {
  try {
    audio ??= new AudioContext()
    audio.resume()
    if (window.Notification?.permission === 'default') Notification.requestPermission()
  } catch {}
}

function alertUser(text) {
  try {
    if (audio?.state === 'running') {
      for (const [delay, pitch] of [[0, 660], [0.25, 880]]) {
        const tone = audio.createOscillator()
        const gain = audio.createGain()
        tone.frequency.value = pitch
        gain.gain.setValueAtTime(0.15, audio.currentTime + delay)
        gain.gain.exponentialRampToValueAtTime(0.001, audio.currentTime + delay + 0.4)
        tone.connect(gain).connect(audio.destination)
        tone.start(audio.currentTime + delay)
        tone.stop(audio.currentTime + delay + 0.4)
      }
    }
    // Su Android l'avviso da pagina non esiste e lancia un errore: resta il suono
    if (window.Notification?.permission === 'granted') new Notification('Study Manager', { body: text, tag: 'sm-timer' })
  } catch {}
}

let watching = false

// Controlla ogni secondo, in qualunque pagina del sito, se è ora della pausa o se è finita
export function watchPauses() {
  if (watching) return
  watching = true
  let busy = false
  let ended = null
  setInterval(async () => {
    if (busy) return
    const active = loadActiveTimer()
    const until = active?.status === 'paused' ? active.plan?.rest?.until : null
    if (until && Date.now() >= until && ended !== until) {
      // Una pausa finita a sito chiuso si vede nella pagina, senza suonare
      if (Date.now() - until < LATE) alertUser('Pausa finita: quando vuoi, riprendi.')
      ended = until
      window.dispatchEvent(new Event(TIMER_EVENT))
    }
    if (!duePause(active)) return
    busy = true
    try {
      // Un widget può aver già fermato o salvato il timer: vale quello che ha fatto
      const shared = await pullTimer(loadActiveTimer).catch(() => undefined)
      if (shared !== undefined) storeActiveTimer(shared)
      const current = loadActiveTimer()
      const due = duePause(current)
      if (due) {
        startPause(current, due)
        saveActiveTimer(current)
        if (!current.plan.rest.late) alertUser('È ora della pausa.')
      }
      if (due || shared !== undefined) window.dispatchEvent(new Event(TIMER_EVENT))
    } finally {
      busy = false
    }
  }, 1000)
}
