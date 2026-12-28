import { getPlanDay, listPlanNotes, listProgramNotes } from '../../services/database.js'
import { showAlert } from '../../utils/confirm.js'
import { shiftISO, todayISO } from '../../utils/daily.js'
import { esc } from '../../utils/html.js'
import { KINDS, planExams } from '../../utils/plan.js'
import { blocksOf, rowsOf, spanOf } from '../../utils/plan-done.js'
import { clock, isOnManyNotes, itemsMinutes } from './format.js'
import { titleOf } from './program-links.js'
import { formatHours } from '../timetable/format.js'
import { computeRest, openPlan, studiedOn, tickItem } from './state.js'

// Riquadro «Piano di oggi» della Home: si carica dopo il resto e, se qualcosa non va, resta nascosto.
// home: { exams, subjects, items, schedule } già caricati dalla Home.
// onDone(giorno): chiamata dopo ogni spunta.
export async function renderPlanCard(el, home, onDone) {
  const today = todayISO()
  if (!planExams(home.exams, today).length) return
  try {
    const [notes, planDay] = await Promise.all([listPlanNotes(), getPlanDay(today)])
    if (!notes.length) return
    const programNotes = await listProgramNotes([...new Set(notes.map((n) => n.subject_id))])
    const state = await openPlan({
      today,
      notes,
      exams: home.exams,
      subjects: new Map(home.subjects.map((s) => [s.id, s])),
      schedule: home.schedule,
      items: home.items,
      programNotes,
      planDay,
    })
    if (el.isConnected) draw(el, state, onDone)
  } catch (err) {
    console.warn('Piano di oggi non caricato:', err.message)
  }
}

function draw(el, state, onDone) {
  const items = state.planDay?.items || []
  const next = state.rest.days.find((d) => d.items.length)
  el.hidden = true
  if (!items.length && !next) return
  const extras = (state.planDay?.extras || []).filter((i) => !i.done)
  const more = itemsMinutes((state.planDay?.extras || []).filter((i) => i.done))
  const marked = itemsMinutes(items.filter((i) => i.done)) + more
  // Come nella pagina Piano: due voci fatte nello stesso orario contano una volta sola
  const done = Math.min(marked, studiedOn(state, state.today))
  el.hidden = false
  el.innerHTML = `
    <div class="home-ov-head">
      <h3>Piano di oggi</h3>
      <div class="bento-daily-meta">
        ${items.length ? `<span class="badge">${formatHours(done)} di ${formatHours(itemsMinutes(items) + more - (marked - done))}</span>` : ''}
        <a class="home-ov-link" href="#piano">Apri ›</a>
      </div>
    </div>
    ${
      items.length
        ? `<ul class="home-plan-list">${blocksOf(items).flatMap(rowsOf).sort((a, b) => a[0].start - b[0].start).map((b) => rowHTML(state, b)).join('')}</ul>`
        : `<p class="muted home-ov-empty">${state.schedule.isHoliday(state.today) ? 'Oggi è vacanza: lo studio passa agli altri giorni.' : 'Oggi non c’è niente nel piano.'} ${nextText(state, next)}</p>`
    }
    ${extras.length ? `<a class="home-plan-extra" href="#piano">In più per arrivare al 100%: ${formatHours(itemsMinutes(extras))}, se ti avanza tempo ›</a>` : ''}
  `
  el.querySelectorAll('[data-plan-done]').forEach((box) =>
    box.addEventListener('change', async () => {
      // Un salvataggio alla volta
      el.querySelectorAll('[data-plan-done]').forEach((b) => (b.disabled = true))
      try {
        await tickItem(state, box.dataset.planDone.split(','), box.checked)
        computeRest(state)
        onDone(state.planDay)
      } catch (err) {
        showAlert('Errore: ' + err.message)
      }
      if (el.isConnected) draw(el, state, onDone)
    })
  )
}

// Una voce, o più voci della stessa lezione
function rowHTML(state, items) {
  const [item] = items
  const subject = state.subjects.get(item.subject_id) || { name: 'Materia', color: '#888' }
  const kind = isOnManyNotes(item) ? '' : ` · ${[...new Set(items.map((i) => KINDS[i.type]))].join(', ')}`
  const title = titleOf(state, items)
  const { start, end } = spanOf(items)
  const time = `${clock(start)}–${clock(end)}`
  return `
    <li class="home-plan-item${item.done ? ' done' : ''}" style="--subj:${esc(subject.color || '#888')}">
      <label>
        <input type="checkbox" data-plan-done="${items.map((i) => i.id).join()}" ${item.done ? 'checked' : ''} />
        <span class="home-plan-time">${time}</span>
        <span class="home-plan-main"><strong>${esc(title)}</strong><small class="muted">${esc(subject.name)}${kind}</small></span>
      </label>
    </li>`
}

function nextText(state, next) {
  const day =
    next.day === shiftISO(state.today, 1)
      ? 'Domani'
      : new Date(next.day + 'T12:00:00').toLocaleDateString('it-IT', { weekday: 'long', day: 'numeric', month: 'long' })
  return `${day[0].toUpperCase()}${day.slice(1)}: ${formatHours(itemsMinutes(next.items))} di studio, dalle ${clock(next.items[0].start)}.`
}
