import {
  listCalendarEvents,
  addCalendarEvent,
  updateCalendarEvent,
  deleteCalendarEvent,
} from '../../services/database.js'
import { toISO } from '../../utils/dates.js'

// Tipi di periodo segnabili sul calendario. Nel database `kind` distingue solo vacanze ed eventi:
// tipo preciso, colore e stile stanno all'inizio delle note, es. "[color:#5fd0d0] [type:session] [style:outline] testo"
export const PERIOD_TYPES = [
  { key: 'holiday', label: 'Vacanza', color: '#c5c9d3', style: 'fill', hint: 'Niente lezioni: il Piano sposta lo studio negli altri giorni.' },
  { key: 'session', label: 'Sessione', color: '#5fd0d0', style: 'outline', hint: 'Periodo di esami: le lezioni restano in calendario.' },
  { key: 'event', label: 'Impegno', color: '#b69cff', style: 'outline', hint: 'Viaggi, visite e simili: le lezioni restano in calendario.' },
]

export const PERIOD_STYLES = [
  { key: 'outline', label: 'Contorno' },
  { key: 'fill', label: 'Sfondo' },
  { key: 'both', label: 'Contorno e sfondo' },
  { key: 'bar', label: 'Striscia' },
]

export const PERIOD_COLORS = ['#c5c9d3', '#6fcf97', '#5fd0d0', '#b69cff', '#4f8cff', '#e0a0dc', '#ff7b7b', '#ffa545', '#ffd23f']

// Oltre i 6 giorni le ripetizioni settimanali si toccherebbero tra loro
export const MAX_REPEAT_DAYS = 6
const MAX_REPEATS = 60

export function periodType(key) {
  return PERIOD_TYPES.find((t) => t.key === key) || PERIOD_TYPES[2]
}

function shiftISO(iso, deltaDays) {
  const [y, m, d] = iso.split('-').map(Number)
  const dt = new Date(y, m - 1, d + deltaDays, 12, 0, 0)
  return toISO(dt.getFullYear(), dt.getMonth(), dt.getDate())
}

export function periodDays(start, end) {
  return Math.round((new Date(end + 'T12:00:00') - new Date(start + 'T12:00:00')) / 86400000) + 1
}

export function parsePeriod(ev) {
  const m = (ev.notes || '').match(/^(?:\[color:(#[0-9a-f]{6})\]\s*)?(?:\[type:(session|event)\]\s*)?(?:\[style:(outline|fill|both|bar)\]\s*)?(.*)$/is)
  const type =
    ev.kind === 'holiday'
      ? 'holiday'
      : m[2]?.toLowerCase() || (/^sessione/i.test(ev.title || '') ? 'session' : 'event')
  return {
    ...ev,
    type,
    color: m[1]?.toLowerCase() || periodType(type).color,
    style: m[3]?.toLowerCase() || periodType(type).style,
    noteText: m[4].trim(),
  }
}

function encodeNotes({ type, color, style, noteText }) {
  return [`[color:${color}]`, type === 'holiday' ? '' : `[type:${type}]`, `[style:${style}]`, noteText]
    .filter(Boolean)
    .join(' ')
}

function sameGroup(a, b) {
  return (
    a.type === b.type &&
    a.color === b.color &&
    a.style === b.style &&
    a.title.trim().toLowerCase() === b.title.trim().toLowerCase()
  )
}

// Aspetto proposto per un nuovo periodo: quello dell'ultimo segnato con il nome standard del tipo
export function defaultLook(typeKey, periods) {
  const type = periodType(typeKey)
  const last = periods
    .filter((p) => p.type === type.key && p.title.toLowerCase() === type.label.toLowerCase())
    .sort((a, b) => b.created_at.localeCompare(a.created_at))[0]
  return { color: (last || type).color, style: (last || type).style }
}

// Altri periodi con lo stesso nome e tipo (es. tutte le «Vacanza»)
export function periodSiblings(period, periods) {
  return periods.filter(
    (p) => p.id !== period.id && p.type === period.type && p.title.toLowerCase() === period.title.toLowerCase()
  )
}

// Salva un periodo unendolo a quelli uguali (nome, tipo e aspetto) che tocca o a cui si sovrappone
async function saveOne(period) {
  const events = (await listCalendarEvents()).map(parsePeriod)
  let { start, end, noteText } = period
  const absorbed = []
  const findNext = () =>
    events.find(
      (ev) =>
        ev.id !== period.id &&
        !absorbed.includes(ev) &&
        sameGroup(period, ev) &&
        start <= shiftISO(ev.end_date, 1) &&
        end >= shiftISO(ev.start_date, -1)
    )
  for (let ev = findNext(); ev; ev = findNext()) {
    absorbed.push(ev)
    if (ev.start_date < start) start = ev.start_date
    if (ev.end_date > end) end = ev.end_date
    noteText = noteText || ev.noteText
  }

  const payload = {
    title: period.title,
    kind: period.type === 'holiday' ? 'holiday' : 'event',
    start_date: start,
    end_date: end,
    notes: encodeNotes({ ...period, noteText }),
  }
  const keepId = period.id || absorbed.shift()?.id
  if (keepId) await updateCalendarEvent(keepId, payload)
  else await addCalendarEvent(payload)
  for (const ev of absorbed) await deleteCalendarEvent(ev.id)
}

// Inizi delle ripetizioni settimanali fino alla data scelta (compreso il primo)
export function repeatStarts(start, end, until) {
  const starts = [start]
  if (!until || periodDays(start, end) > MAX_REPEAT_DAYS) return starts
  for (let s = shiftISO(start, 7); s <= until && starts.length < MAX_REPEATS; s = shiftISO(s, 7)) {
    starts.push(s)
  }
  return starts
}

// `siblings`: periodi a cui dare lo stesso colore e stile
export async function savePeriod(draft, siblings = []) {
  const length = periodDays(draft.start, draft.end) - 1
  const period = {
    ...draft,
    title: draft.title.trim() || periodType(draft.type).label,
    noteText: draft.noteText.trim(),
  }
  for (const p of siblings) {
    await updateCalendarEvent(p.id, { notes: encodeNotes({ ...p, color: period.color, style: period.style }) })
  }
  const starts = draft.id ? [draft.start] : repeatStarts(draft.start, draft.end, draft.repeatUntil)
  for (const start of starts) await saveOne({ ...period, start, end: shiftISO(start, length) })
}

function periodRow({ title, kind, start_date, end_date, subject_id, notes }) {
  return { title, kind, start_date, end_date, subject_id, notes }
}

// Le due rimozioni restituiscono la funzione che le annulla
export async function deletePeriod(period) {
  await deleteCalendarEvent(period.id)
  return () => addCalendarEvent(periodRow(period))
}

// Toglie un solo giorno: accorcia il periodo o, se il giorno è in mezzo, lo divide in due
export async function removeDay(period, iso) {
  const { id, start_date: start, end_date: end } = period
  if (start === end) return deletePeriod(period)
  const restore = () => updateCalendarEvent(id, { start_date: start, end_date: end })
  if (iso === start) {
    await updateCalendarEvent(id, { start_date: shiftISO(iso, 1) })
    return restore
  }
  if (iso === end) {
    await updateCalendarEvent(id, { end_date: shiftISO(iso, -1) })
    return restore
  }
  const rest = await addCalendarEvent({ ...periodRow(period), start_date: shiftISO(iso, 1) })
  await updateCalendarEvent(id, { end_date: shiftISO(iso, -1) })
  return async () => {
    await restore()
    await deleteCalendarEvent(rest.id)
  }
}
