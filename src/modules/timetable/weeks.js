import {
  addTimetableBlocks,
  addTimetableWeek,
  assignTimetableWeek,
  deleteTimetableWeek,
  listTimetablePlan,
  updateTimetableBlock,
  updateTimetableWeek,
} from '../../services/database.js'
import { askConfirm } from '../../utils/confirm.js'
import { DOW_SHORT, shiftISO, todayISO } from '../../utils/daily.js'
import { esc } from '../../utils/html.js'
import { guessIsStudy, mondayOf, mondaysUntil } from '../../utils/timetable.js'
import { attachDay, canEdit, copyDay, copyOf, customDayOf } from './actions.js'
import { formatWeekRange } from './format.js'

// Barra sopra la griglia: quale settimana si guarda, quale modello usa e per quanto valgono
// le modifiche. Sotto, i riquadri laterali per copiare un giorno e gestire i modelli.

export function modelOptions(state, selected) {
  return state.weeks
    .map((w) => `<option value="${w.id}" ${w.id === selected ? 'selected' : ''}>${esc(w.name)}</option>`)
    .join('')
}

const currentModel = (state) => state.weeks.find((w) => w.id === state.schedule.weekIdOn(state.monday)) || null

export async function assign(state, mondays, weekId) {
  await assignTimetableWeek(mondays, weekId)
  state.plan = await listTimetablePlan()
}

export function renderWeekBarHTML(state) {
  const model = currentModel(state)
  const scope = (id, label) =>
    `<button type="button" class="ghost tt-pill${state.scope === id ? ' active' : ''}" data-scope="${id}" aria-pressed="${state.scope === id}">${label}</button>`
  return `
    <section class="card tt-weekbar">
      <div class="tt-weekbar-row">
        <button type="button" class="ghost" data-go="-7" aria-label="Settimana precedente">‹</button>
        <h2>${formatWeekRange(state.monday)}</h2>
        <button type="button" class="ghost" data-go="7" aria-label="Settimana successiva">›</button>
        ${state.monday === mondayOf(todayISO()) ? '' : '<button type="button" class="ghost day-mini-btn" data-go="0">Oggi</button>'}
        <label class="tt-model">Modello
          <select data-model data-saves aria-label="Modello di questa settimana">
            <option value="">Nessuno</option>
            ${modelOptions(state, model?.id)}
            <option value="new">+ Nuovo modello…</option>
          </select>
        </label>
        ${
          model
            ? `<form class="tt-until" id="tt-until">
                 <label>Ripeti fino al <input type="date" name="until" min="${state.monday}" value="${state.until > state.monday ? state.until : shiftISO(state.monday, 6)}" required /></label>
                 <button type="submit" class="ghost" data-saves>Applica</button>
               </form>`
            : ''
        }
      </div>
      ${
        state.newModel
          ? `<form class="tt-weekbar-row tt-week-form" id="tt-week-form">
               <input type="text" name="name" placeholder="Nome, es. Sessione esami" aria-label="Nome del modello" required maxlength="60" />
               <select name="from" aria-label="Da cosa partire">
                 <option value="">Parti da vuoto</option>
                 ${state.weeks.map((w) => `<option value="${w.id}">Copia di ${esc(w.name)}</option>`).join('')}
               </select>
               <button type="submit" data-saves>Crea e usa in questa settimana</button>
               <button type="button" class="ghost" data-new-cancel>Annulla</button>
             </form>`
          : ''
      }
      ${
        model
          ? `<div class="tt-weekbar-row" role="group" aria-label="Quanto valgono le modifiche">
               <span class="tt-scope-lbl">Quando modifico, cambia:</span>
               ${scope('all', `Ogni settimana «${esc(model.name)}»`)}
               ${scope('day', 'Solo quel giorno')}
             </div>`
          : state.newModel
            ? ''
            : `<p class="tt-empty">Questa settimana è vuota. ${state.weeks.length ? 'Scegli un modello qui sopra' : 'Crea un modello'} per riempirla.</p>`
      }
    </section>`
}

// Blocchi il cui titolo non va d'accordo con il tipo: falserebbero le ore di studio
function wrongKind(state) {
  const model = state.schedule.weekIdOn(state.monday)
  return state.blocks.filter((b) => {
    const dow = b.day_of_week
    const custom = customDayOf(state, dow)
    const inWeek = b.day_id ? custom?.id === b.day_id : model && b.week_id === model
    const guess = guessIsStudy(b.title)
    // Un blocco di una materia può chiamarsi come vuole
    return inWeek && !b.subject_id && guess !== null && guess !== b.is_study
  })
}

export function renderKindNoticeHTML(state) {
  const wrong = wrongKind(state)
  if (!wrong.length) return ''
  return `
    <div class="tt-notice" role="status">
      <p><strong>Controlla il tipo:</strong> ${wrong
        .map((b) => `${DOW_SHORT[b.day_of_week]} ${esc(b.title)} ${b.is_study ? 'conta come studio' : 'non conta come studio'}`)
        .join(' · ')}</p>
      <button type="button" data-fix-kind data-saves>Correggi</button>
    </div>`
}

export function renderToolsHTML(state) {
  const days = DOW_SHORT.map((d, i) => ({ d, i })).filter(({ i }) => canEdit(state, i))
  const model = currentModel(state)
  const from = days.some(({ i }) => i === state.copyFrom) ? state.copyFrom : (days[0]?.i ?? 0)
  return `
    ${
      days.length
        ? `<details class="card tt-tools" data-tool="copy" ${state.openTool === 'copy' ? 'open' : ''}>
             <summary>Copia un giorno intero</summary>
             <form id="tt-copy-day">
               <label>Copia <select name="from">${days.map(({ d, i }) => `<option value="${i}" ${i === from ? 'selected' : ''}>${d}</option>`).join('')}</select> su</label>
               <div class="tt-copy-days">${days
                 .map(({ d, i }) => `<label class="tt-check"><input type="checkbox" name="to" value="${i}" /> ${d}</label>`)
                 .join('')}</div>
               <button type="submit" data-saves>Copia</button>
             </form>
           </details>`
        : ''
    }
    ${
      model
        ? `<details class="card tt-tools" data-tool="model" ${state.openTool === 'model' ? 'open' : ''}>
             <summary>Modello «${esc(model.name)}»</summary>
             <form id="tt-rename">
               <input type="text" name="name" value="${esc(model.name)}" aria-label="Nome del modello" required maxlength="60" />
               <button type="submit" class="ghost" data-saves>Rinomina</button>
             </form>
             <button type="button" class="ghost sub-danger-btn" data-model-delete data-saves>Elimina modello</button>
           </details>`
        : ''
    }`
}

export function bindWeekBar(body, state, { redraw, run }) {
  const model = currentModel(state)
  const on = (sel, type, fn) => body.querySelectorAll(sel).forEach((el) => el.addEventListener(type, (e) => fn(e, el)))

  on('[data-go]', 'click', (_, btn) => {
    const step = Number(btn.dataset.go)
    state.monday = step ? shiftISO(state.monday, step) : mondayOf(todayISO())
    state.selectedId = null
    state.newModel = false
    state.error = ''
    redraw()
  })
  on('[data-scope]', 'click', (_, btn) => {
    state.scope = btn.dataset.scope
    redraw()
  })
  on('[data-model]', 'change', (_, sel) => {
    if (sel.value === 'new') {
      state.newModel = true
      redraw()
      body.querySelector('#tt-week-form [name="name"]')?.focus()
      return
    }
    state.selectedId = null
    run(() => assign(state, [state.monday], sel.value || null))
  })
  on('[data-new-cancel]', 'click', () => {
    state.newModel = false
    redraw()
  })
  on('#tt-week-form', 'submit', (e, f) => {
    e.preventDefault()
    const name = f.name.value.trim()
    if (!name) return
    const source = state.blocks.filter((b) => f.from.value && b.week_id === f.from.value)
    run(async () => {
      const position = Math.max(-1, ...state.weeks.map((w) => w.position)) + 1
      const week = await addTimetableWeek({ name, position })
      state.weeks.push(week)
      state.newModel = false
      state.scope = 'all'
      state.selectedId = null
      state.blocks.push(
        ...(await addTimetableBlocks(
          state.semesterId,
          source.map((b) => ({ ...copyOf(b), week_id: week.id }))
        ))
      )
      await assign(state, [state.monday], week.id)
    })
  })
  on('#tt-until', 'submit', async (e, f) => {
    e.preventDefault()
    const until = f.until.value
    const mondays = mondaysUntil(state.monday, until)
    const replaced = mondays.filter((m) => {
      const id = state.schedule.weekIdOn(m)
      return id && id !== model.id
    }).length
    if (
      replaced &&
      !(await askConfirm(
        `${replaced === 1 ? 'Una settimana usa' : `${replaced} settimane usano`} un altro modello. Vuoi sostituirlo con «${model.name}»?`,
        { ok: 'Sostituisci' }
      ))
    )
      return
    state.until = until
    run(async () => {
      await assign(state, mondays, model.id)
      state.message = `«${model.name}» vale ora per ${mondays.length === 1 ? 'questa settimana' : `${mondays.length} settimane, da ${formatWeekRange(mondays[0])} a ${formatWeekRange(mondays.at(-1))}`}.`
    })
  })

  on('[data-fix-kind]', 'click', () =>
    run(async () => {
      for (const b of wrongKind(state)) {
        Object.assign(b, await updateTimetableBlock(b.id, { is_study: guessIsStudy(b.title) }))
      }
    })
  )
  on('[data-attach-day]', 'click', async (_, btn) => {
    const dow = Number(btn.dataset.attachDay)
    if (!(await askConfirm(`Annullare le modifiche di ${DOW_SHORT[dow]} e tornare al modello?`, { ok: 'Torna al modello' }))) return
    state.selectedId = null
    run(() => attachDay(state, dow))
  })

  on('.tt-tools', 'toggle', (_, el) => {
    if (el.open) state.openTool = el.dataset.tool
    else if (state.openTool === el.dataset.tool) state.openTool = null
  })
  on('#tt-copy-day', 'submit', async (e, f) => {
    e.preventDefault()
    const from = Number(f.from.value)
    const targets = [...f.querySelectorAll('[name="to"]:checked')].map((c) => Number(c.value)).filter((d) => d !== from)
    if (!targets.length) return
    const names = targets.map((d) => DOW_SHORT[d]).join(', ')
    if (!(await askConfirm(`Sostituire i blocchi di ${names} con quelli di ${DOW_SHORT[from]}?`, { ok: 'Copia' }))) return
    state.copyFrom = from
    state.selectedId = null
    run(() => copyDay(state, from, targets))
  })
  on('#tt-rename', 'submit', (e, f) => {
    e.preventDefault()
    const name = f.name.value.trim()
    if (name) run(async () => Object.assign(model, await updateTimetableWeek(model.id, { name })))
  })
  on('[data-model-delete]', 'click', async () => {
    const used = state.plan.filter((p) => p.week_id === model.id).length
    if (
      !(await askConfirm(
        `Eliminare il modello «${model.name}» con tutti i suoi blocchi? ${used === 1 ? 'La settimana che lo usa resterà vuota' : `Le ${used} settimane che lo usano resteranno vuote`}.`
      ))
    )
      return
    run(async () => {
      await deleteTimetableWeek(model.id)
      state.weeks = state.weeks.filter((w) => w.id !== model.id)
      state.blocks = state.blocks.filter((b) => b.week_id !== model.id)
      state.plan = state.plan.filter((p) => p.week_id !== model.id)
      state.selectedId = null
    })
  })
}
