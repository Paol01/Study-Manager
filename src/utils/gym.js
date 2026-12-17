// Calcoli della sezione Palestra: le serie dello stesso giorno formano un allenamento.

export const MUSCLES = ['Petto', 'Schiena', 'Spalle', 'Bicipiti', 'Tricipiti', 'Gambe', 'Glutei', 'Addome', 'Altro']

export function formatKg(value) {
  const n = Number(value) || 0
  return `${Number.isInteger(n) ? n : n.toFixed(1).replace('.', ',')} kg`
}

export function setVolume(set) {
  return (Number(set.weight_kg) || 0) * (Number(set.reps) || 0)
}

// Date (ISO) degli allenamenti, dalla più recente
export function workoutDates(sets) {
  return [...new Set(sets.map((s) => s.performed_on))].sort().reverse()
}

// Serie di un giorno raggruppate per esercizio, nell'ordine in cui sono state fatte
export function setsOfDay(sets, iso) {
  const day = sets
    .filter((s) => s.performed_on === iso)
    .sort((a, b) => a.position - b.position || String(a.created_at).localeCompare(String(b.created_at)))
  const groups = new Map()
  for (const s of day) {
    if (!groups.has(s.exercise_id)) groups.set(s.exercise_id, [])
    groups.get(s.exercise_id).push(s)
  }
  return [...groups.entries()].map(([exerciseId, list]) => ({ exerciseId, sets: list }))
}

// Un punto per allenamento: peso massimo, volume (kg × ripetizioni) e serie, dal più vecchio
export function exerciseHistory(sets, exerciseId) {
  const byDate = new Map()
  for (const s of sets) {
    if (s.exercise_id !== exerciseId) continue
    if (!byDate.has(s.performed_on)) byDate.set(s.performed_on, [])
    byDate.get(s.performed_on).push(s)
  }
  return [...byDate.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([date, list]) => ({
      date,
      max: Math.max(...list.map((s) => Number(s.weight_kg) || 0)),
      volume: list.reduce((sum, s) => sum + setVolume(s), 0),
      sets: list.length,
    }))
}

// Ultimo allenamento di un esercizio prima di una data (per ricordare i pesi usati)
export function lastSetsBefore(sets, exerciseId, iso) {
  const dates = workoutDates(sets.filter((s) => s.exercise_id === exerciseId && s.performed_on < iso))
  if (!dates.length) return null
  const day = setsOfDay(sets, dates[0]).find((g) => g.exerciseId === exerciseId)
  return { date: dates[0], sets: day ? day.sets : [] }
}
