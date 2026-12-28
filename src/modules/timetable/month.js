import { DOW_SHORT, shiftISO, todayISO } from '../../utils/daily.js'
import { MESI } from '../../utils/dates.js'
import { isHoliday, monthMondays } from '../../utils/timetable.js'
import { formatHours, formatWeekRange } from './format.js'
import { isPast } from './studied.js'
import { assign, modelOptions } from './weeks.js'

// Vista mensile: quale modello usa ogni settimana e quante ore di studio escono,
// con quelle studiate davvero fino a oggi

function weekRowHTML(state, monday, month) {
  const { schedule } = state
  const today = todayISO()
  let total = 0
  let done = 0
  const cells = DOW_SHORT.map((label, i) => {
    const iso = shiftISO(monday, i)
    const holiday = isHoliday(state.periods, iso)
    const minutes = holiday ? 0 : schedule.studyMinutesOn(iso)
    const custom = schedule.customDay(iso)
    const others = schedule.blocksOn(iso).filter((b) => !b.is_study).length
    total += minutes
    const past = isPast(state, iso)
    const studied = past ? state.studied.on(iso) : 0
    done += studied
    const planned = holiday ? 'vac.' : minutes ? formatHours(minutes) : '–'
    const cls = ['tt-month-day']
    if (iso === today) cls.push('today')
    if (iso.slice(0, 7) !== month) cls.push('is-out')
    if (custom) cls.push('is-custom')
    if (past) cls.push('is-past')
    return `<span class="${cls.join(' ')}" title="${label} ${Number(iso.slice(8))}${past ? `, ${formatHours(studied)} studiate` : ''}${holiday ? ', vacanza' : minutes ? `, ${formatHours(minutes)} previste` : ''}${custom ? ', diverso dal modello' : ''}${others ? `, ${others} ${others === 1 ? 'impegno' : 'impegni'}` : ''}">
      <small>${Number(iso.slice(8))}</small>
      ${past ? `<b>${studied || minutes ? formatHours(studied) : '–'}</b>${minutes || holiday ? `<small>${minutes ? '<i>su </i>' : ''}${planned}</small>` : ''}` : `<b>${planned}</b>`}
    </span>`
  }).join('')
  const weekId = schedule.weekIdOn(monday)
  const range = formatWeekRange(monday)
  return `
    <div class="tt-month-row">
      <div class="tt-month-week">
        <strong>${range}</strong>
        <select data-assign="${monday}" data-saves aria-label="Modello per ${range}">
          <option value="">Nessun modello</option>
          ${modelOptions(state, weekId)}
        </select>
      </div>
      <button type="button" class="ghost tt-month-days" data-open-week="${monday}" aria-label="Apri la settimana ${range}">${cells}</button>
      <span class="tt-month-total">${isPast(state, monday) ? `<strong>${formatHours(done)}</strong> <small class="muted">${total ? `studiate <span>su ${formatHours(total)}</span>` : 'studiate'}</small>` : `<strong>${formatHours(total)}</strong> <small class="muted">previste</small>`}</span>
    </div>`
}

export function renderMonthHTML(state) {
  const [year, month] = state.month.split('-').map(Number)
  const mondays = monthMondays(year, month - 1)
  return `
    <section class="card tt-month">
      <div class="tt-month-nav">
        <button type="button" class="ghost" data-month="-1" aria-label="Mese precedente">‹</button>
        <h2>${MESI[month - 1]} ${year}</h2>
        <button type="button" class="ghost" data-month="1" aria-label="Mese successivo">›</button>
      </div>
      <p class="muted tt-month-hint">${state.studied ? 'Fino a oggi ogni giorno mostra le ore studiate davvero e sotto quelle previste, poi solo quelle previste.' : 'Ogni giorno mostra le ore di studio previste.'} Tocca una settimana per aprirla e modificarla.</p>
      <div class="tt-month-row tt-month-head" aria-hidden="true">
        <span></span>
        <div class="tt-month-days">${DOW_SHORT.map((d) => `<span>${d}</span>`).join('')}</div>
        <span></span>
      </div>
      ${mondays.map((m) => weekRowHTML(state, m, state.month)).join('')}
    </section>`
}

export function bindMonth(body, state, { redraw, run }) {
  body.querySelectorAll('[data-month]').forEach((btn) =>
    btn.addEventListener('click', () => {
      const [y, m] = state.month.split('-').map(Number)
      const d = new Date(y, m - 1 + Number(btn.dataset.month), 1, 12)
      state.month = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`
      redraw()
    })
  )
  body.querySelectorAll('[data-assign]').forEach((sel) =>
    sel.addEventListener('change', () => run(() => assign(state, [sel.dataset.assign], sel.value || null)))
  )
  body.querySelectorAll('[data-open-week]').forEach((btn) =>
    btn.addEventListener('click', () => {
      state.tab = 'week'
      state.monday = btn.dataset.openWeek
      state.selectedId = null
      state.error = ''
      redraw()
    })
  )
}
