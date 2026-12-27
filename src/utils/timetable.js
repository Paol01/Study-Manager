import { isoDow, shiftISO } from './daily.js'

// Orario a settimane tipo: funzioni pure, nessun accesso ai dati.
// Un giorno usa i suoi blocchi se è personalizzato, altrimenti quelli della settimana tipo
// assegnata alla sua settimana. Senza settimana assegnata non c'è nessun blocco.
// In vacanza (events: i periodi del calendario) restano solo gli impegni: niente lezioni né studio.

export function mondayOf(iso) {
  return shiftISO(iso, -isoDow(iso))
}

export const isHoliday = (events, iso) =>
  events.some((e) => e.kind === 'holiday' && e.start_date <= iso && e.end_date >= iso)

export function buildSchedule({ blocks, plan, days, events = [] }) {
  const weekByMonday = new Map(plan.map((p) => [p.week_start, p.week_id]))
  const dayByDate = new Map(days.map((d) => [d.day, d]))
  const byStart = (a, b) => a.start_minutes - b.start_minutes

  const weekIdOn = (iso) => weekByMonday.get(mondayOf(iso)) || null
  const customDay = (iso) => dayByDate.get(iso) || null
  const blocksOn = (iso) => {
    const custom = customDay(iso)
    const weekId = weekIdOn(iso)
    const dow = isoDow(iso)
    const off = isHoliday(events, iso)
    return blocks
      .filter((b) =>
        custom ? b.day_id === custom.id : weekId != null && b.week_id === weekId && b.day_of_week === dow
      )
      .filter((b) => !off || !(b.subject_id || b.is_study))
      .sort(byStart)
  }
  return { weekIdOn, customDay, blocksOn, isHoliday: (iso) => isHoliday(events, iso), studyMinutesOn: (iso) => studyMinutes(blocksOn(iso)) }
}

// Minuti di studio dei blocchi di un giorno: le sovrapposizioni contano una volta sola
export function studyMinutes(dayBlocks) {
  let total = 0
  let end = 0
  for (const b of dayBlocks.filter((x) => x.is_study).sort((a, c) => a.start_minutes - c.start_minutes)) {
    total += Math.max(0, b.end_minutes - Math.max(end, b.start_minutes))
    end = Math.max(end, b.end_minutes)
  }
  return total
}

// Minuti di studio di una settimana tipo
export function weekStudyMinutes(blocks) {
  let total = 0
  for (let d = 0; d < 7; d++) total += studyMinutes(blocks.filter((b) => b.day_of_week === d))
  return total
}

// Lunedì di tutte le settimane che toccano un mese (month parte da 0)
export function monthMondays(year, month) {
  const pad = (n) => String(n).padStart(2, '0')
  const first = `${year}-${pad(month + 1)}-01`
  const last = `${year}-${pad(month + 1)}-${pad(new Date(year, month + 1, 0).getDate())}`
  const out = []
  for (let m = mondayOf(first); m <= last; m = shiftISO(m, 7)) out.push(m)
  return out
}

// Lunedì di tutte le settimane da `monday` a quella che contiene `untilISO`
export function mondaysUntil(monday, untilISO) {
  const out = []
  for (let m = monday; m <= untilISO; m = shiftISO(m, 7)) out.push(m)
  return out
}

// Tipo probabile di un blocco dal titolo: true studio, false impegno, null non si capisce
export function guessIsStudy(title) {
  const t = (title || '').trim().toLowerCase()
  if (/^(studi|ripass|eserciz|simulazion)/.test(t)) return true
  if (/palestra|allenament|scuola guida|lavoro|pranzo|cena|visita|lezion|laborator|esercitaz/.test(t)) return false
  return null
}
