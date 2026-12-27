import { shiftISO } from '../../utils/daily.js'
import { esc } from '../../utils/html.js'
import { fitsSimulation, minutesLeft, planExams } from '../../utils/plan.js'
import { clock, itemTitle } from './format.js'
import { addToToday, moveItem, undoMove } from './state.js'

// Modifiche a mano del piano: spostare una voce, toglierla da oggi, aggiungere una nota a oggi

// Il ripasso finale sta alla vigilia, la correzione subito dopo la sua simulazione
const FIXED = new Set(['finale', 'correzione'])
const REVIEWS = new Set(['ripasso', 'rifai'])

const dayName = (iso) =>
  new Date(iso + 'T12:00:00').toLocaleDateString('it-IT', { weekday: 'long', day: 'numeric', month: 'long' })

// Giorni in cui si può mettere una voce: con ore di studio e prima della vigilia del suo esame
function daysFor(state, item, current) {
  const exams = planExams(state.exams, state.today)
  const exam = exams.find((e) => e.subjectId === item.subject_id)
  if (!exam) return []
  // Il giorno di un esame e la sua vigilia sono già occupati
  const busy = new Set(exams.flatMap((e) => [e.date, shiftISO(e.date, -1)]))
  const isSimulation = item.type === 'simulazione'
  // Oggi si aggiungono solo le note: una simulazione o un ripasso potrebbero non avere più posto
  const first = isSimulation || REVIEWS.has(item.type) ? shiftISO(state.today, 1) : state.today
  const days = []
  for (let day = first; day < shiftISO(exam.date, -1); day = shiftISO(day, 1)) {
    if (day === current || busy.has(day) || !state.schedule.studyMinutesOn(day)) continue
    if (!isSimulation || fitsSimulation(state.schedule.blocksOn(day))) days.push(day)
  }
  return days
}

const keyOf = (day, item) => `${day}|${item.type}|${item.start}|${item.note_ids[0]}`

// Pulsante «Sposta» di un'attività; il menu si apre per una sola alla volta
export function moveHTML(state, items, day) {
  const item = items.find((i) => !i.done)
  if (!item || item.fresh || FIXED.has(item.type)) return ''
  const isToday = day === state.today
  if (isToday && !item.id) return ''
  const key = keyOf(day, item)
  if (item.type === 'mescolate') {
    return isToday ? `<button type="button" class="pl-link pl-move-open" data-not-today="${esc(key)}">Non oggi</button>` : ''
  }
  const open = state.moving === key
  const button = `<button type="button" class="pl-link pl-move-open" data-move="${esc(key)}" aria-expanded="${open}">Sposta</button>`
  if (!open) return button
  const days = daysFor(state, item, day)
  return `
    ${button}
    <div class="pl-move">
      ${isToday && item.type !== 'simulazione' ? `<button type="button" class="ghost" data-not-today="${esc(key)}">Non oggi</button>` : ''}
      ${
        days.length
          ? `<label>${isToday ? 'oppure' : 'Fallo'} <select data-move-day aria-label="Giorno">${days
              .map((d) => `<option value="${d}">${d === state.today ? 'oggi' : dayName(d)}</option>`)
              .join('')}</select></label>
             <button type="button" class="ghost" data-move-to="${esc(key)}">Sposta qui</button>`
          : '<span class="muted">Non ci sono altri giorni liberi prima dell’esame.</span>'
      }
    </div>`
}

// Note che si possono aggiungere a oggi, divise per materia
export function addHTML(state) {
  const today = new Set((state.planDay?.items || []).filter((i) => !i.done).flatMap((i) => i.note_ids))
  const groups = planExams(state.exams, state.today)
    .map(({ subjectId }) => ({
      name: state.subjects.get(subjectId)?.name || 'Materia',
      notes: state.notes.filter(
        (n) => n.subject_id === subjectId && n.kind !== 'simulazione' && !today.has(n.id) && minutesLeft(n) > 0
      ),
    }))
    .filter((g) => g.notes.length)
  if (!groups.length) return ''
  return `
    <div class="pl-add">
      <label>Aggiungi a oggi <select data-add-note><option value="">Scegli un argomento…</option>${groups
        .map(
          (g) =>
            `<optgroup label="${esc(g.name)}">${g.notes.map((n) => `<option value="${n.id}">${esc(n.title)}</option>`).join('')}</optgroup>`
        )
        .join('')}</select></label>
      <button type="button" class="ghost" data-add>Aggiungi</button>
    </div>`
}

// Dov'è finita la voce appena spostata
function movedText(state, { item, title, day }) {
  const name = `«${esc(title)}»`
  const has = (i) => !i.done && i.type === item.type && i.note_ids.some((id) => item.note_ids.includes(id))
  if (item.type === 'mescolate') return 'Per oggi niente carte mescolate.'
  if (day === state.today) {
    const placed = state.planDay?.items.find(has)
    return placed
      ? `${name}: oggi alle ${clock(placed.start)}.`
      : `${name}: aggiunto a oggi fra le cose in più, perché le ore di studio sono finite.`
  }
  const planned = state.rest.days.find((d) => (!day || d.day >= day) && d.items.some(has))
  if (!planned) return `${name}: non è più nel piano, perché non c’è posto prima dell’esame.`
  if (!day || planned.day === day) return `${name}: ${day ? 'spostato a' : 'non è più oggi, torna'} ${dayName(planned.day)}.`
  return `${name}: ${dayName(day)} non c’è più posto, quindi si fa ${dayName(planned.day)}.`
}

export function movedHTML(state) {
  if (!state.moved) return ''
  return `
    <p class="card pl-moved" role="status"><span>${movedText(state, state.moved)} Il resto del piano si è riordinato.</span>
      ${state.moved.before ? '<button type="button" class="ghost" data-undo-move>Annulla</button>' : ''}</p>`
}

export function bindMoves(body, state, { save, redraw }) {
  const on = (sel, fn) => body.querySelectorAll(sel).forEach((el) => el.addEventListener('click', () => fn(el)))
  const itemOf = (key) => {
    const day = key.split('|')[0]
    const items = day === state.today ? state.planDay.items : state.rest.days.find((d) => d.day === day).items
    return items.find((i) => keyOf(day, i) === key)
  }
  const move = (key, day) => {
    const item = itemOf(key)
    const title = itemTitle(state.notes, item)
    state.moving = null
    state.moved = null
    save(async () => {
      const note = state.notes.find((n) => n.id === item.note_ids[0])
      const before = day === state.today ? await addToToday(state, note) : await moveItem(state, item, day)
      state.moved = { item, title, day, before }
    })
  }
  on('[data-move]', (btn) => {
    state.moving = state.moving === btn.dataset.move ? null : btn.dataset.move
    redraw()
    body.querySelector(`[data-move="${CSS.escape(btn.dataset.move)}"]`)?.focus()
  })
  on('[data-not-today]', (btn) => move(btn.dataset.notToday, null))
  on('[data-move-to]', (btn) => move(btn.dataset.moveTo, body.querySelector('[data-move-day]').value))
  on('[data-add]', () => {
    const note = state.notes.find((n) => n.id === body.querySelector('[data-add-note]').value)
    if (!note) return
    state.moved = null
    save(async () => {
      const before = await addToToday(state, note)
      state.moved = { item: { type: note.kind, note_ids: [note.id] }, title: note.title, day: state.today, before }
    })
  })
  on('[data-undo-move]', () => {
    const { before } = state.moved
    state.moved = null
    save(() => undoMove(state, before))
  })
}
