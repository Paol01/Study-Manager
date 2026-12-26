import { assignTimetableWeek, listTimetablePlan } from '../../services/database.js'
import { askConfirm } from '../../utils/confirm.js'
import { DOW_SHORT, shiftISO, todayISO } from '../../utils/daily.js'
import { MESI } from '../../utils/dates.js'
import { esc } from '../../utils/html.js'
import { monthMondays, repeatedMondays } from '../../utils/timetable.js'
import { formatHours, formatWeekRange } from './format.js'

// Vista mensile: quale settimana tipo vale in ogni settimana e quante ore di studio escono

const MAX_REPEATS = 30

function weekOptions(state, selected) {
  return state.weeks
    .map((w) => `<option value="${w.id}" ${w.id === selected ? 'selected' : ''}>${esc(w.name)}</option>`)
    .join('')
}

function weekRowHTML(state, monday, month) {
  const { schedule } = state
  const today = todayISO()
  let total = 0
  const cells = DOW_SHORT.map((label, i) => {
    const iso = shiftISO(monday, i)
    const minutes = schedule.studyMinutesOn(iso)
    const custom = schedule.customDay(iso)
    const others = schedule.blocksOn(iso).filter((b) => !b.is_study).length
    total += minutes
    const cls = ['tt-month-day']
    if (iso === today) cls.push('today')
    if (iso.slice(0, 7) !== month) cls.push('is-out')
    if (custom) cls.push('is-custom')
    return `<span class="${cls.join(' ')}" title="${label} ${Number(iso.slice(8))}${custom ? ', personalizzato' : ''}${others ? `, ${others} ${others === 1 ? 'impegno' : 'impegni'}` : ''}">
      <small>${Number(iso.slice(8))}</small>
      <b>${minutes ? formatHours(minutes) : '–'}</b>
    </span>`
  }).join('')
  const weekId = schedule.weekIdOn(monday)
  const range = formatWeekRange(monday)
  return `
    <div class="tt-month-row">
      <div class="tt-month-week">
        <strong>${range}</strong>
        <select data-assign="${monday}" data-saves aria-label="Settimana tipo per ${range}">
          <option value="">Nessun orario</option>
          ${weekOptions(state, weekId)}
        </select>
      </div>
      <button type="button" class="ghost tt-month-days" data-open-week="${monday}" aria-label="Apri la settimana ${range}">${cells}</button>
      <span class="tt-month-total"><strong>${formatHours(total)}</strong> <small class="muted">di studio</small></span>
    </div>`
}

export function renderMonthHTML(state) {
  const [year, month] = state.month.split('-').map(Number)
  const mondays = monthMondays(year, month - 1)
  return `
    ${
      state.weeks.length
        ? `<form class="card tt-assign" id="tt-assign">
             <label>Usa <select name="week">${weekOptions(state, state.view.weekId)}</select></label>
             <label>dalla settimana del <input type="date" name="from" value="${state.assignFrom || todayISO()}" required /></label>
             <label>per <input type="number" name="count" value="1" min="1" max="${MAX_REPEATS}" required /> settimane</label>
             <label><select name="every" aria-label="Ripetizione"><option value="1">di seguito</option><option value="2">una sì e una no</option></select></label>
             <button type="submit" data-saves>Assegna</button>
           </form>`
        : '<p class="card muted">Prima crea una settimana tipo.</p>'
    }
    <section class="card tt-month">
      <div class="tt-month-nav">
        <button type="button" class="ghost" data-month="-1" aria-label="Mese precedente">‹</button>
        <h2>${MESI[month - 1]} ${year}</h2>
        <button type="button" class="ghost" data-month="1" aria-label="Mese successivo">›</button>
      </div>
      <p class="muted tt-month-hint">Ogni giorno mostra le ore di studio. Tocca una settimana per aprirla e cambiare un solo giorno.</p>
      <div class="tt-month-row tt-month-head" aria-hidden="true">
        <span></span>
        <div class="tt-month-days">${DOW_SHORT.map((d) => `<span>${d}</span>`).join('')}</div>
        <span></span>
      </div>
      ${mondays.map((m) => weekRowHTML(state, m, state.month)).join('')}
    </section>`
}

export function bindMonth(body, state, { redraw, run }) {
  const assign = (mondays, weekId) =>
    run(async () => {
      await assignTimetableWeek(mondays, weekId)
      state.plan = await listTimetablePlan()
    })

  body.querySelectorAll('[data-month]').forEach((btn) =>
    btn.addEventListener('click', () => {
      const [y, m] = state.month.split('-').map(Number)
      const d = new Date(y, m - 1 + Number(btn.dataset.month), 1, 12)
      state.month = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`
      redraw()
    })
  )
  body.querySelectorAll('[data-assign]').forEach((sel) =>
    sel.addEventListener('change', () => assign([sel.dataset.assign], sel.value || null))
  )
  body.querySelectorAll('[data-open-week]').forEach((btn) =>
    btn.addEventListener('click', () => {
      state.tab = 'week'
      state.view = { monday: btn.dataset.openWeek }
      state.selectedId = null
      state.error = ''
      redraw()
    })
  )
  body.querySelector('#tt-assign')?.addEventListener('submit', async (e) => {
    e.preventDefault()
    const f = e.target
    const weekId = f.week.value
    const mondays = repeatedMondays(f.from.value, Number(f.count.value), Number(f.every.value))
    const replaced = mondays.filter((m) => {
      const current = state.schedule.weekIdOn(m)
      return current && current !== weekId
    }).length
    if (
      replaced &&
      !(await askConfirm(
        `${replaced === 1 ? 'Una settimana ha' : `${replaced} settimane hanno`} già un altro orario. Vuoi sostituirlo?`,
        { ok: 'Sostituisci' }
      ))
    )
      return
    state.assignFrom = f.from.value
    state.month = f.from.value.slice(0, 7)
    state.view = { weekId }
    assign(mondays, weekId)
  })
}
