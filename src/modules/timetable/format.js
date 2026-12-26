import { MESI } from '../../utils/dates.js'
import { shiftISO } from '../../utils/daily.js'

export function formatHours(mins) {
  const h = Math.floor(mins / 60)
  const m = Math.round(mins % 60)
  if (!h && m) return `${m}m`
  return m ? `${h}h ${m}m` : `${h}h`
}

// "28 dic – 3 gen"
export function formatWeekRange(monday) {
  const short = (iso) => `${Number(iso.slice(8))} ${MESI[Number(iso.slice(5, 7)) - 1].slice(0, 3).toLowerCase()}`
  return `${short(monday)} – ${short(shiftISO(monday, 6))}`
}
