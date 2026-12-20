export const MESI = [
  'Gennaio', 'Febbraio', 'Marzo', 'Aprile', 'Maggio', 'Giugno',
  'Luglio', 'Agosto', 'Settembre', 'Ottobre', 'Novembre', 'Dicembre',
]

// Celle del mese con settimana che parte da lunedì (null = cella vuota)
export function monthGrid(year, month) {
  const offset = (new Date(year, month, 1).getDay() + 6) % 7
  const days = new Date(year, month + 1, 0).getDate()
  const cells = Array(offset).fill(null)
  for (let d = 1; d <= days; d++) cells.push(d)
  while (cells.length % 7 !== 0) cells.push(null)
  return cells
}

export function toISO(year, month, day) {
  return `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`
}

// Data locale (fuso del browser) di un timestamp di Supabase, che arriva in UTC:
// una sessione finita a mezzanotte e mezza va contata nel giorno giusto.
// Le date semplici (YYYY-MM-DD) restano invariate.
export function localDate(value) {
  if (value == null || value === '') return ''
  const text = String(value)
  if (text.length <= 10) return text
  const d = new Date(text)
  if (Number.isNaN(d.getTime())) return text.slice(0, 10)
  return toISO(d.getFullYear(), d.getMonth(), d.getDate())
}