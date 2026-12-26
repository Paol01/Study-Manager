import {
  addTimetableBlocks,
  addTimetableDay,
  addTimetableWeek,
  deleteTimetableDay,
  deleteTimetableWeek,
  updateTimetableWeek,
} from '../../services/database.js'
import { askConfirm } from '../../utils/confirm.js'
import { DOW_SHORT, shiftISO } from '../../utils/daily.js'
import { esc } from '../../utils/html.js'
import { weekStudyMinutes } from '../../utils/timetable.js'
import { formatHours } from './format.js'

// Barra delle settimane tipo e pannello dei giorni personalizzati

const blocksOfWeek = (state, weekId) => state.blocks.filter((b) => b.week_id === weekId)

const copyOf = ({ subject_id, day_of_week, start_minutes, end_minutes, title, color, is_study }) => ({
  subject_id,
  day_of_week,
  start_minutes,
  end_minutes,
  title,
  color,
  is_study,
})

function weekFormHTML(state) {
  const form = state.weekForm
  const isNew = !form.id
  return `
    <form class="tt-week-form" id="tt-week-form">
      <input type="text" name="name" value="${esc(form.name)}" placeholder="Es. Sessione esami" aria-label="Nome della settimana tipo" required maxlength="60" />
      ${
        isNew && state.weeks.length
          ? `<select name="from" aria-label="Da cosa partire">
               <option value="">Parti da vuota</option>
               ${state.weeks
                 .map(
                   (w) => `
                 <option value="${w.id}|all">Copia di ${esc(w.name)}</option>
                 <option value="${w.id}|nolessons">Copia di ${esc(w.name)}, senza lezioni</option>`
                 )
                 .join('')}
             </select>`
          : ''
      }
      <button type="submit" data-saves>${isNew ? 'Crea' : 'Salva'}</button>
      <button type="button" class="ghost" data-week-cancel>Annulla</button>
    </form>`
}

export function renderWeeksBarHTML(state) {
  const chips = state.weeks
    .map((w) => {
      const active = w.id === state.view.weekId
      return `<button type="button" class="ghost tt-week-chip${active ? ' active' : ''}" data-week="${w.id}" aria-pressed="${active}">
        ${esc(w.name)} <small>${formatHours(weekStudyMinutes(blocksOfWeek(state, w.id)))} di studio</small>
      </button>`
    })
    .join('')
  const actions = state.view.weekId
    ? `<span class="tt-week-actions">
         <button type="button" class="ghost day-mini-btn" data-week-rename>Rinomina</button>
         <button type="button" class="ghost day-mini-btn sub-danger-btn" data-week-delete data-saves>Elimina</button>
       </span>`
    : ''
  return `
    <section class="card tt-weeks">
      ${state.weeks.length ? chips : '<p class="muted">Crea la prima settimana tipo, poi assegnala alle settimane dal Mese.</p>'}
      ${state.weekForm ? weekFormHTML(state) : `<button type="button" class="ghost" data-week-new>+ Nuova settimana</button>${actions}`}
    </section>`
}

export function bindWeeksBar(body, state, { redraw, run }) {
  const current = state.weeks.find((w) => w.id === state.view.weekId)

  body.querySelectorAll('[data-week]').forEach((btn) =>
    btn.addEventListener('click', () => {
      state.view = { weekId: btn.dataset.week }
      state.weekForm = null
      state.selectedId = null
      state.error = ''
      redraw()
    })
  )

  const openForm = (form) => {
    state.weekForm = form
    redraw()
    body.querySelector('#tt-week-form [name="name"]')?.focus()
  }
  body.querySelector('[data-week-new]')?.addEventListener('click', () => openForm({ id: null, name: '' }))
  body
    .querySelector('[data-week-rename]')
    ?.addEventListener('click', () => openForm({ id: current.id, name: current.name }))
  body.querySelector('[data-week-cancel]')?.addEventListener('click', () => {
    state.weekForm = null
    redraw()
  })

  body.querySelector('#tt-week-form')?.addEventListener('submit', (e) => {
    e.preventDefault()
    const name = e.target.name.value.trim()
    if (!name) return
    const [fromId, mode] = (e.target.from?.value || '').split('|')
    const { id } = state.weekForm
    state.weekForm.name = name
    run(async () => {
      if (id) {
        Object.assign(current, await updateTimetableWeek(id, { name }))
        state.weekForm = null
        return
      }
      const position = Math.max(-1, ...state.weeks.map((w) => w.position)) + 1
      const week = await addTimetableWeek({ name, position })
      state.weeks.push(week)
      state.view = { weekId: week.id }
      state.selectedId = null
      state.weekForm = null
      // Lezione = blocco di una materia che non è studio
      const source = blocksOfWeek(state, fromId).filter((b) => mode === 'all' || !b.subject_id || b.is_study)
      state.blocks.push(
        ...(await addTimetableBlocks(
          state.semesterId,
          source.map((b) => ({ ...copyOf(b), week_id: week.id }))
        ))
      )
    })
  })

  body.querySelector('[data-week-delete]')?.addEventListener('click', async () => {
    const used = state.plan.filter((p) => p.week_id === current.id).length
    const where = used ? ` È assegnata a ${used} ${used === 1 ? 'settimana, che resterà' : 'settimane, che resteranno'} senza orario.` : ''
    if (!(await askConfirm(`Eliminare «${current.name}» con tutti i suoi blocchi?${where}`))) return
    run(async () => {
      await deleteTimetableWeek(current.id)
      state.weeks = state.weeks.filter((w) => w.id !== current.id)
      state.blocks = state.blocks.filter((b) => b.week_id !== current.id)
      state.plan = state.plan.filter((p) => p.week_id !== current.id)
      state.view = { weekId: state.weeks[0]?.id ?? null }
      state.selectedId = null
    })
  })
}

/* --- Giorni di una settimana vera --- */

export function renderDaysPanelHTML(state) {
  const rows = DOW_SHORT.map((label, i) => {
    const iso = shiftISO(state.view.monday, i)
    const custom = state.schedule.customDay(iso)
    const minutes = state.schedule.studyMinutesOn(iso)
    return `
      <li>
        <span><strong>${label} ${Number(iso.slice(8))}</strong> <small class="muted">${minutes ? `${formatHours(minutes)} di studio` : 'niente studio'}</small></span>
        <button type="button" class="ghost day-mini-btn" data-saves data-day-toggle="${iso}">${custom ? 'Torna alla settimana tipo' : 'Personalizza'}</button>
      </li>`
  }).join('')
  return `
    <section class="card tt-days">
      <h2>Giorni</h2>
      <p class="muted">Un giorno personalizzato cambia da solo, senza toccare la settimana tipo.</p>
      <ul>${rows}</ul>
    </section>`
}

export function bindDaysPanel(body, state, { run }) {
  body.querySelectorAll('[data-day-toggle]').forEach((btn) =>
    btn.addEventListener('click', async () => {
      const iso = btn.dataset.dayToggle
      const custom = state.schedule.customDay(iso)
      if (custom) {
        if (!(await askConfirm('Annullare le modifiche di questo giorno e tornare alla settimana tipo?', { ok: 'Torna alla settimana tipo' }))) return
        run(async () => {
          await deleteTimetableDay(custom.id)
          state.days = state.days.filter((d) => d.id !== custom.id)
          state.blocks = state.blocks.filter((b) => b.day_id !== custom.id)
        })
        return
      }
      // Si parte dai blocchi che il giorno ha adesso
      const source = state.schedule.blocksOn(iso)
      run(async () => {
        const day = await addTimetableDay(iso)
        try {
          const copies = await addTimetableBlocks(
            state.semesterId,
            source.map((b) => ({ ...copyOf(b), day_id: day.id }))
          )
          state.days.push(day)
          state.blocks.push(...copies)
        } catch (err) {
          // Senza i blocchi il giorno risulterebbe libero: meglio annullare
          await deleteTimetableDay(day.id).catch(() => {})
          throw err
        }
        state.draft.day_of_week = DOW_SHORT.findIndex((_, i) => shiftISO(state.view.monday, i) === iso)
        state.mobileDay = state.draft.day_of_week
      })
    })
  )
}
