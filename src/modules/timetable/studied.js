import { todayISO } from '../../utils/daily.js'
import { studyMinutes } from '../../utils/study-time.js'

// Ore studiate davvero nell'Orario: lo stesso conto unico fra timer e Piano delle altre pagine

export function studiedTime(sessions, planDays) {
  const minutes = studyMinutes(sessions, planDays)
  return { on: (iso) => minutes.get(iso) || 0 }
}

// Un giorno di cui si mostrano le ore studiate: fino a oggi, se i dati si sono letti
export const isPast = (state, iso) => Boolean(state.studied) && iso <= todayISO()
