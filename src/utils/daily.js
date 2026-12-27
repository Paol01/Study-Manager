import { toISO, localDate } from './dates.js'

export const DOW_SHORT = ['Lun', 'Mar', 'Mer', 'Gio', 'Ven', 'Sab', 'Dom']
export const ALL_DAYS = [0, 1, 2, 3, 4, 5, 6]

export function todayISO() {
  const d = new Date()
  return toISO(d.getFullYear(), d.getMonth(), d.getDate())
}

export function shiftISO(iso, deltaDays) {
  const [y, m, d] = iso.split('-').map(Number)
  const dt = new Date(y, m - 1, d + deltaDays, 12, 0, 0)
  return toISO(dt.getFullYear(), dt.getMonth(), dt.getDate())
}

export function daysBetween(fromISO, toISODate) {
  return Math.round((new Date(toISODate + 'T12:00:00') - new Date(fromISO + 'T12:00:00')) / 86400000)
}

export function isoDow(iso) {
  return (new Date(iso + 'T12:00:00').getDay() + 6) % 7
}

export function normalizeDays(days) {
  if (!Array.isArray(days) || !days.length) return [...ALL_DAYS]
  return [...new Set(days.map(Number).filter((n) => n >= 0 && n <= 6))].sort((a, b) => a - b)
}

export function isActivityScheduledOn(activity, iso) {
  if (activity.is_active === false) return false
  const days = normalizeDays(activity.days_of_week)
  return days.includes(isoDow(iso))
}

export function formatDaysSummary(days) {
  const norm = normalizeDays(days)
  if (norm.length === 7) return 'Tutti i giorni'
  if (norm.join(',') === '0,1,2,3,4') return 'Lun–Ven'
  if (norm.join(',') === '5,6') return 'Weekend'
  return norm.map((d) => DOW_SHORT[d]).join(', ')
}

export function buildLogMap(logs) {
  const map = new Map()
  for (const log of logs || []) {
    if (log.is_done) {
      map.set(`${log.activity_id}|${String(log.log_date).slice(0, 10)}`, true)
    }
  }
  return map
}

export function isLogDone(logMap, activityId, iso) {
  return Boolean(logMap.get(`${activityId}|${iso}`))
}

// Giorni previsti consecutivi completati fino a oggi. Se oggi non è ancora
// spuntata la serie non si interrompe: si conta da ieri.
export function activityStreak(activity, logMap, today, maxDays = 366) {
  if (activity.is_active === false) return 0
  let streak = 0
  for (let i = 0; i < maxDays; i++) {
    const iso = shiftISO(today, -i)
    if (activity.created_at && iso < localDate(activity.created_at)) break
    if (!isActivityScheduledOn(activity, iso)) continue
    if (isLogDone(logMap, activity.id, iso)) streak++
    else if (i > 0) break
  }
  return streak
}

// Quota delle attività previste negli ultimi `days` giorni (oggi compreso) che è stata completata
export function completionRate(activities, logMap, today, days = 7) {
  let planned = 0
  let done = 0
  for (let i = 0; i < days; i++) {
    const iso = shiftISO(today, -i)
    for (const act of activities) {
      // I giorni prima della creazione non contano come mancati
      if (act.created_at && iso < localDate(act.created_at)) continue
      if (!isActivityScheduledOn(act, iso)) continue
      planned++
      if (isLogDone(logMap, act.id, iso)) done++
    }
  }
  return planned ? Math.round((done / planned) * 100) : null
}
