import { itemMinutes } from './study-time.js'

// Tempi veri dello studio: funzioni pure. Le voci del Piano fatte con una sessione conservano i
// minuti veri (real) e quelli della stima (base), quelle scritte a mano (manual) solo la stima, perché i
// loro minuti sono già quelli veri; da qui si ricava quanto allungare o accorciare
// le stime di ogni materia e tipo di nota.

const TYPES = ['teoria', 'esercizi', 'codice', 'quesiti', 'domande']
// Prima di questo numero di voci le stime non cambiano
const MIN_ITEMS = 3
// La stima conta come questi minuti già studiati al suo ritmo: poche voci la spostano poco
const TRUST = 90
const PACE_MIN = 0.6
const PACE_MAX = 1.6
// Rapporti fuori da questi limiti sono un timer dimenticato o una voce spuntata in anticipo
const RATIO_MIN = 0.4
const RATIO_MAX = 2.5

const paceKey = (subjectId, type) => `${subjectId} ${type}`

// Map «materia tipo» → ritmo (1 = come la stima, 1.25 = un quarto in più) dai piani dei giorni passati
export function studyPaces(days) {
  const totals = new Map()
  for (const item of days.flatMap((d) => [...(d.items || []), ...(d.extras || [])])) {
    if (!item.done || !(item.real || item.manual) || !item.base || !TYPES.includes(item.type)) continue
    const minutes = itemMinutes(item)
    const ratio = minutes / item.base
    if (ratio < RATIO_MIN || ratio > RATIO_MAX) continue
    const key = paceKey(item.subject_id, item.type)
    const t = totals.get(key) || { count: 0, real: 0, base: 0 }
    totals.set(key, { count: t.count + 1, real: t.real + minutes, base: t.base + item.base })
  }
  const paces = new Map()
  for (const [key, { count, real, base }] of totals) {
    if (count < MIN_ITEMS) continue
    const pace = Math.min(PACE_MAX, Math.max(PACE_MIN, (real + TRUST) / (base + TRUST)))
    paces.set(key, Math.round(pace * 20) / 20)
  }
  return paces
}

export const paceOf = (paces, subjectId, type) => paces.get(paceKey(subjectId, type)) || 1

// I minuti fatti di una nota sono salvati al ritmo della stima: in memoria seguono quello di chi
// studia (note.pace), così la parte già fatta resta la stessa anche quando il ritmo cambia.
export function withPace(note, paces) {
  const pace = paceOf(paces, note.subject_id, note.kind)
  return { ...note, pace, minutes_done: Math.round(note.minutes_done * pace) }
}

export function toSaved(patch, pace = 1) {
  return 'minutes_done' in patch ? { ...patch, minutes_done: Math.round(patch.minutes_done / pace) } : patch
}

// Divide i minuti veri di una sessione fra le voci fatte, in proporzione alla durata prevista.
// Restituisce una Map id → { real, base } da aggiungere alle voci.
export function shareMinutes(items, minutes, paces) {
  const total = items.reduce((tot, i) => tot + i.end - i.start, 0)
  return new Map(
    items.map((i) => [
      i.id,
      {
        real: (i.real || 0) + Math.round((minutes * (i.end - i.start)) / total),
        // Una voce con l'orario scelto dallo studente ha la sua stima (work)
        base: Math.round((i.work || i.end - i.start) / paceOf(paces, i.subject_id, i.type)),
      },
    ])
  )
}

// Ore vere: quanta parte delle ore di studio dell'Orario si studia davvero.
// Giorni studiati minimi prima di accorciare i prossimi
const MIN_DAYS = 3
// I giorni contano come se prima ce ne fosse stato uno intero di questi minuti: uno storto pesa poco
const TRUST_DAY = 360
const SHARE_MIN = 0.5
// Sopra questa parte lo scarto è normale e il piano resta com'è
const SHARE_FULL = 0.9
// Un'ora e mezza di studio è seguita da un quarto d'ora di pausa
const WORK_PART = 90 / 105

// days: i piani dei giorni passati; plannedOn(iso) i minuti di studio dell'Orario; studied: Map
// giorno → minuti studiati, fra timer e Piano (studyMinutes()). Un giorno senza niente di segnato non si conta: può essere stato
// studiato senza sito. Restituisce null finché non si sa, altrimenti { share, real, planned, days }
// con le medie al giorno.
export function realHours(days, plannedOn, studied) {
  const used = days.flatMap(({ day }) => {
    const planned = plannedOn(day) * WORK_PART
    const real = studied.get(day) || 0
    return planned && real ? [{ planned, real: Math.min(real, planned) }] : []
  })
  if (used.length < MIN_DAYS) return null
  const total = (key) => used.reduce((tot, d) => tot + d[key], 0)
  const share = Math.max(SHARE_MIN, (total('real') + TRUST_DAY) / (total('planned') + TRUST_DAY))
  return {
    share: share >= SHARE_FULL ? 1 : share,
    real: Math.round(total('real') / used.length),
    planned: Math.round(total('planned') / used.length),
    days: used.length,
  }
}

// Blocchi di un giorno con solo la parte `share` dello studio. Si tolgono prima i blocchi corti:
// nei lunghi stanno le simulazioni, che non si possono spezzare.
export function shortenDay(blocks, share) {
  const length = (b) => b.end_minutes - b.start_minutes
  const study = blocks.filter((b) => b.is_study).sort((a, b) => length(b) - length(a))
  let left = Math.round((study.reduce((tot, b) => tot + length(b), 0) * share) / 5) * 5
  const kept = new Map()
  for (const block of study) {
    const minutes = Math.min(left, length(block))
    kept.set(block, minutes)
    left -= minutes
  }
  return blocks
    .filter((b) => kept.get(b) !== 0)
    .map((b) => (kept.has(b) ? { ...b, end_minutes: b.start_minutes + kept.get(b) } : b))
}
