import {
  createPlanDay,
  getPlanDay,
  listAllSubjects,
  listAllTimetableBlocks,
  listExams,
  listPlanNotes,
  listTimetableDays,
  listTimetablePlan,
  updateExam,
  updatePlanDay,
  updatePlanNote,
} from '../../services/database.js'
import { askConfirm } from '../../utils/confirm.js'
import { shiftISO, todayISO } from '../../utils/daily.js'
import { esc } from '../../utils/html.js'
import { obsidianUrl } from '../../utils/obsidian.js'
import {
  afterItems,
  buildPlan,
  DIFFICULTIES,
  futureAppointments,
  KINDS,
  LEVELS,
  minutesLeft,
  planAppointment,
  planExams,
  progressPatch,
} from '../../utils/plan.js'
import { buildSchedule, mondayOf, mondaysUntil } from '../../utils/timetable.js'
import { formatHours, formatWeekRange } from '../timetable/format.js'

const TABS = [
  ['today', 'Oggi'],
  ['calendar', 'Calendario'],
  ['notes', 'Esami e argomenti'],
]

const nowMinutes = () => {
  const d = new Date()
  return Math.ceil((d.getHours() * 60 + d.getMinutes()) / 5) * 5
}
const clock = (m) => `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`
const longDate = (iso) =>
  new Date(iso + 'T12:00:00').toLocaleDateString('it-IT', { weekday: 'long', day: 'numeric', month: 'long' })
const shortDate = (iso) => new Date(iso + 'T12:00:00').toLocaleDateString('it-IT', { day: 'numeric', month: 'short' })

export async function renderPlan(root) {
  root.innerHTML = `
    <main class="pl-page">
      <div class="bento-grid">
        <section class="card bento-hero">
          <div class="bento-hero-inner">
            <div class="bento-hero-left">
              <div class="bento-date-badge st-hero-badge">Piano</div>
              <div class="bento-hero-sub"><span id="pl-status" class="muted">Caricamento…</span></div>
            </div>
          </div>
        </section>
        <div id="pl-body"></div>
      </div>
    </main>
  `
  const status = root.querySelector('#pl-status')
  const body = root.querySelector('#pl-body')
  try {
    const today = todayISO()
    const [notes, exams, subjects, blocks, plan, days, planDay] = await Promise.all([
      listPlanNotes(),
      listExams(),
      listAllSubjects(),
      listAllTimetableBlocks(),
      listTimetablePlan(),
      listTimetableDays(),
      getPlanDay(today),
    ])
    if (!body.isConnected) return
    const state = {
      today,
      notes,
      exams,
      subjects: new Map(subjects.map((s) => [s.id, s])),
      schedule: buildSchedule({ blocks, plan, days }),
      planDay,
      rest: null,
      tab: 'today',
      openSubjects: new Set(),
      error: '',
      queue: Promise.resolve(),
    }
    // La prima volta che si apre la pagina il piano di oggi si fissa: poi cambia solo a richiesta
    if (!state.planDay) {
      const items = todayItems(state, [])
      if (items.length) state.planDay = await createPlanDay(today, items)
      if (!body.isConnected) return
    }
    draw(status, body, state)
  } catch (err) {
    status.textContent = 'Errore: ' + (err.message || String(err))
  }
}

// Voci di oggi da adesso in poi; quelle già fatte restano dove sono
function todayItems(state, done) {
  const plan = buildPlan({
    notes: state.notes,
    exams: planExams(state.exams, state.today),
    blocksOn: state.schedule.blocksOn,
    from: state.today,
    fromMinutes: Math.max(nowMinutes(), ...done.map((i) => i.end)),
  })
  const items = plan.days[0]?.items || []
  return [...done, ...items.map((i) => ({ ...i, id: crypto.randomUUID(), done: false }))]
}

function computeRest(state) {
  const items = state.planDay?.items || []
  state.rest = buildPlan({
    notes: afterItems(state.notes, items, state.today),
    exams: planExams(state.exams, state.today),
    blocksOn: state.schedule.blocksOn,
    from: shiftISO(state.today, 1),
  })
}

// Una frase su quanto il piano copre: è la prima cosa da sapere
function summary(state) {
  const exams = planExams(state.exams, state.today)
  if (!state.notes.length) return 'Non ci sono ancora note da studiare nel piano.'
  if (!exams.length) return 'Nessun esame nel piano: scegli un appello in «Esami e argomenti».'
  const { share, missing, cut, unplaced } = state.rest
  // Un Orario ancora da compilare spiega le ore mancanti meglio di ogni altro avviso
  const empty = mondaysUntil(mondayOf(state.today), shiftISO(exams.at(-1).date, -1)).find(
    (m) => m > state.today && !state.schedule.weekIdOn(m)
  )
  const sims = empty
    ? ` Attenzione: l’Orario è vuoto nella settimana ${formatWeekRange(empty)}.`
    : unplaced.length
      ? ` ${unplaced.length === 1 ? 'Una simulazione non trova' : `${unplaced.length} simulazioni non trovano`} un blocco di 3 ore libero.`
      : ''
  if (missing) return `Le ore non bastano: restano fuori tutti gli esercizi e ${formatHours(missing)} di teoria.${sims}`
  if (share < 100) return `Entra tutta la teoria e il ${share}% degli esercizi: ne restano fuori ${formatHours(cut)}.${sims}`
  return `Entra tutto, esercizi compresi.${sims}`
}

function draw(status, body, state) {
  computeRest(state)
  status.textContent = summary(state)
  body.innerHTML = `
    ${state.error ? `<p class="muted tt-err" role="alert">${esc(state.error)}</p>` : ''}
    <div class="tt-tabs" role="group" aria-label="Vista del piano">
      ${TABS.map(
        ([id, label]) =>
          `<button type="button" class="ghost tt-tab${state.tab === id ? ' active' : ''}" data-tab="${id}" aria-pressed="${state.tab === id}">${label}</button>`
      ).join('')}
    </div>
    ${state.tab === 'today' ? todayHTML(state) : state.tab === 'calendar' ? calendarHTML(state) : notesHTML(state)}
  `
  bind(status, body, state)
}

function subjectTag(state, id) {
  const s = state.subjects.get(id)
  return `<span class="pl-subject"><span class="dot" style="background:${esc(s?.color || '#888')}"></span>${esc(s?.name || 'Materia')}</span>`
}

function noteLink(note) {
  return `<a href="${esc(obsidianUrl(note.vault_path))}" title="Apri in Obsidian">${esc(note.title)}</a>`
}

function itemText(state, item) {
  if (item.type === 'finale') return 'Formule, errori tipici e correzioni delle simulazioni'
  const notes = item.note_ids.map((id) => state.notes.find((n) => n.id === id)).filter(Boolean)
  return notes.map(noteLink).join(', ') || 'Nota eliminata'
}

function itemHTML(state, item, checkable) {
  const label = `${KINDS[item.type]}, ${clock(item.start)}`
  return `
    <li class="pl-item${item.done ? ' is-done' : ''}">
      ${checkable ? `<input type="checkbox" data-done="${item.id}" ${item.done ? 'checked' : ''} aria-label="Fatto: ${esc(label)}" />` : ''}
      <span class="pl-time">${clock(item.start)}–${clock(item.end)}</span>
      <span class="pl-what">${subjectTag(state, item.subject_id)} <b>${KINDS[item.type]}</b> <span>${itemText(state, item)}</span></span>
      <span class="muted pl-dur">${formatHours(item.end - item.start)}</span>
    </li>`
}

const itemsMinutes = (items) => items.reduce((tot, i) => tot + i.end - i.start, 0)

function todayHTML(state) {
  const items = state.planDay?.items || []
  const next = state.rest.days.find((d) => d.items.length)
  const exam = state.exams.find((e) =>
    (e.exam_appointments || []).some((a) => a.exam_date === state.today && a.outcome === 'scheduled' && !e.plan_excluded)
  )
  const done = itemsMinutes(items.filter((i) => i.done))
  return `
    <section class="card pl-day">
      <div class="pl-day-head">
        <h2>${longDate(state.today)}</h2>
        ${items.length ? `<span class="muted">${formatHours(done)} fatte su ${formatHours(itemsMinutes(items))}</span>` : ''}
      </div>
      ${exam ? `<p><strong>Oggi hai l’esame di ${esc(exam.title)}.</strong></p>` : ''}
      ${
        items.length
          ? `<ul class="pl-list">${items.map((i) => itemHTML(state, i, true)).join('')}</ul>
             <p class="muted pl-hint">Segna quello che hai fatto. Quello che resta indietro torna nei prossimi giorni.</p>`
          : `<p class="muted">Per il resto di oggi non c’è niente nel piano. Le ore di studio vengono dall’<a href="#orario">Orario</a>.</p>`
      }
      <button type="button" class="ghost" data-recompute>${items.length ? 'Ricalcola da adesso' : 'Controlla di nuovo'}</button>
    </section>
    ${
      next
        ? `<section class="card pl-day"><div class="pl-day-head"><h2>${longDate(next.day)}</h2><span class="muted">${formatHours(itemsMinutes(next.items))}</span></div>
             <ul class="pl-list">${next.items.map((i) => itemHTML(state, i, false)).join('')}</ul></section>`
        : ''
    }`
}

function calendarHTML(state) {
  const { days } = state.rest
  if (!days.length) return '<p class="muted">Non ci sono giorni da programmare.</p>'
  const examsOn = new Map()
  for (const e of planExams(state.exams, state.today)) {
    examsOn.set(e.date, [...(examsOn.get(e.date) || []), state.subjects.get(e.subjectId)?.name || 'esame'])
  }
  const all = new Map(days.map((d) => [d.day, d.items]))
  const lastExam = [...examsOn.keys()].at(-1)
  if (lastExam && !all.has(lastExam)) all.set(lastExam, [])
  const weeks = new Map()
  for (const [day, items] of all) {
    const monday = mondayOf(day)
    weeks.set(monday, [...(weeks.get(monday) || []), { day, items }])
  }
  return [...weeks]
    .map(
      ([monday, list]) => `
        <h2 class="pl-week">${formatWeekRange(monday)}</h2>
        <div class="pl-days">${list
          .map(({ day, items }) => {
            const exam = examsOn.get(day)
            return `
              <section class="card pl-day${exam ? ' is-exam' : ''}">
                <div class="pl-day-head"><h3>${longDate(day)}</h3><span class="muted">${items.length ? formatHours(itemsMinutes(items)) : ''}</span></div>
                ${
                  exam
                    ? `<p><strong>Esame: ${esc(exam.join(', '))}</strong></p>`
                    : items.length
                      ? `<ul class="pl-list">${items.map((i) => itemHTML(state, i, false)).join('')}</ul>`
                      : '<p class="muted">Libero</p>'
                }
              </section>`
          })
          .join('')}</div>`
    )
    .join('')
}

function options(entries, selected) {
  return entries
    .map(([value, label]) => `<option value="${esc(value)}" ${String(value) === String(selected) ? 'selected' : ''}>${esc(label)}</option>`)
    .join('')
}

function noteRowHTML(note) {
  const left = minutesLeft(note)
  const sim = note.kind === 'simulazione'
  const time = note.finished_on ? `Fatto il ${shortDate(note.finished_on)}` : left ? formatHours(left) : 'Niente da fare'
  return `
    <li class="pl-note">
      <span class="pl-note-title">${noteLink(note)}</span>
      ${
        sim
          ? ''
          : `<select data-level="${note.id}" aria-label="Livello di ${esc(note.title)}">${options(LEVELS.map((l, i) => [i, l]), note.level)}</select>
             <select data-difficulty="${note.id}" aria-label="Difficoltà di ${esc(note.title)}">${options(Object.entries(DIFFICULTIES), note.difficulty)}</select>`
      }
      <span class="muted pl-dur">${time}</span>
    </li>`
}

function notesHTML(state) {
  const exams = state.exams.filter((e) => e.subject_id && e.status !== 'passed')
  return exams
    .map((exam) => {
      const notes = state.notes.filter((n) => n.subject_id === exam.subject_id)
      const chosen = planAppointment(exam, state.today)
      const left = notes.reduce((tot, n) => tot + minutesLeft(n), 0)
      const choices = [
        ...futureAppointments(exam, state.today).map((a) => [a.id, `${a.label || 'Appello'}, ${shortDate(a.exam_date)}`]),
        ['', 'Escluso dal piano'],
      ]
      return `
        <section class="card pl-exam">
          <div class="pl-exam-head">
            <h2>${subjectTag(state, exam.subject_id)}</h2>
            <label>Appello <select data-exam="${exam.id}">${options(choices, chosen?.id || '')}</select></label>
          </div>
          ${
            notes.length
              ? `<details data-subject="${exam.subject_id}" ${state.openSubjects.has(exam.subject_id) ? 'open' : ''}>
                   <summary>${notes.length} note, ${formatHours(left)} da fare in tutto</summary>
                   ${Object.keys(KINDS)
                     .map((kind) => [kind, notes.filter((n) => n.kind === kind)])
                     .filter(([, list]) => list.length)
                     .map(([kind, list]) => `<h3>${KINDS[kind]}</h3><ul class="pl-notes">${list.map(noteRowHTML).join('')}</ul>`)
                     .join('')}
                 </details>`
              : '<p class="muted">Nessuna nota nel piano per questa materia.</p>'
          }
        </section>`
    })
    .join('')
}

function bind(status, body, state) {
  const redraw = () => body.isConnected && draw(status, body, state)
  const on = (sel, type, fn) => body.querySelectorAll(sel).forEach((el) => el.addEventListener(type, () => fn(el)))
  // Un salvataggio alla volta, così due modifiche veloci non si sovrascrivono
  const save = (action) => {
    state.queue = state.queue.then(async () => {
      state.error = ''
      try {
        await action()
      } catch (err) {
        state.error = `Errore: ${err.message}. Ricarica la pagina per vedere i dati salvati.`
      }
      redraw()
    })
  }
  const patchNote = async (id, patch) => {
    const note = state.notes.find((n) => n.id === id)
    if (note) Object.assign(note, await updatePlanNote(id, patch))
  }

  on('[data-tab]', 'click', (btn) => {
    state.tab = btn.dataset.tab
    redraw()
  })
  on('details[data-subject]', 'toggle', (el) => {
    if (el.open) state.openSubjects.add(el.dataset.subject)
    else state.openSubjects.delete(el.dataset.subject)
  })
  on('[data-done]', 'change', (box) => {
    const done = box.checked
    save(async () => {
      const item = state.planDay.items.find((i) => i.id === box.dataset.done)
      if (!item || item.done === done) return
      const items = state.planDay.items.map((i) => (i === item ? { ...i, done } : i))
      state.planDay = await updatePlanDay(state.planDay.id, items)
      for (const id of item.note_ids) {
        const note = state.notes.find((n) => n.id === id)
        if (note) await patchNote(id, progressPatch(note, item, state.today, done))
      }
    })
  })
  on('[data-recompute]', 'click', async () => {
    const items = state.planDay?.items || []
    if (
      items.some((i) => !i.done) &&
      !(await askConfirm('Rifare il piano di oggi da adesso? Le voci già segnate come fatte restano.', { ok: 'Ricalcola' }))
    )
      return
    save(async () => {
      const next = todayItems(state, (state.planDay?.items || []).filter((i) => i.done))
      if (state.planDay) state.planDay = await updatePlanDay(state.planDay.id, next)
      else if (next.length) state.planDay = await createPlanDay(state.today, next)
    })
  })
  on('[data-exam]', 'change', (sel) =>
    save(async () => {
      const patch = { plan_excluded: !sel.value, plan_appointment_id: sel.value || null }
      await updateExam(sel.dataset.exam, patch)
      Object.assign(state.exams.find((e) => e.id === sel.dataset.exam), patch)
    })
  )
  // Un livello nuovo dice quanto manca da adesso: il tempo già contato riparte da zero
  on('[data-level]', 'change', (sel) =>
    save(() =>
      patchNote(sel.dataset.level, { level: Number(sel.value), minutes_done: 0, finished_on: null, reviews_done: 0 })
    )
  )
  on('[data-difficulty]', 'change', (sel) =>
    save(() => patchNote(sel.dataset.difficulty, { difficulty: Number(sel.value) }))
  )
}
