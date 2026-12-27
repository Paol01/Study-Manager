// Tempi veri dello studio: funzioni pure. Le voci del Piano fatte con una sessione conservano i
// minuti veri (real) e quelli della stima (base); da qui si ricava quanto allungare o accorciare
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
    if (!item.done || !item.real || !item.base || !TYPES.includes(item.type)) continue
    const ratio = item.real / item.base
    if (ratio < RATIO_MIN || ratio > RATIO_MAX) continue
    const key = paceKey(item.subject_id, item.type)
    const t = totals.get(key) || { count: 0, real: 0, base: 0 }
    totals.set(key, { count: t.count + 1, real: t.real + item.real, base: t.base + item.base })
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
        base: Math.round((i.end - i.start) / paceOf(paces, i.subject_id, i.type)),
      },
    ])
  )
}
