import {
  getPlanDay,
  listAllProgramItems,
  listAllSubjects,
  listAllTimetableBlocks,
  listCalendarEvents,
  listExams,
  listPlanNotes,
  listProgramNotes,
  listTimetableDays,
  listTimetablePlan,
  updateExam,
} from '../../services/database.js'
import { askConfirm } from '../../utils/confirm.js'
import { shiftISO, todayISO } from '../../utils/daily.js'
import { esc } from '../../utils/html.js'
import { sceneData } from '../../utils/scene.js'
import { paceOf } from '../../utils/pace.js'
import { obsidianUrl } from '../../utils/obsidian.js'
import {
  allMinutesLeft,
  DIFFICULTIES,
  futureAppointments,
  KINDS,
  LEVELS,
  MASTERED,
  planAppointment,
  planExams,
  sectionPatch,
  sectionProgress,
  topicsOf,
} from '../../utils/plan.js'
import { blocksOf, isBlock, rowsOf, spanOf } from '../../utils/plan-done.js'
import { isFull } from '../../utils/plan-goals.js'
import { buildSchedule, mondayOf, mondaysUntil } from '../../utils/timetable.js'
import { bindOutcomes, outcomeHTML, pendingOutcomes } from '../exams/outcome.js'
import { formatHours, formatWeekRange } from '../timetable/format.js'
import { bindDid, didHTML, didOtherHTML, droppedHTML, memoHTML, pastHTML } from './did.js'
import { clock, isOnManyNotes, itemsMinutes, kindOf } from './format.js'
import { bindGoals, goalsHTML, toPercent } from './goals.js'
import { bindMoves, movedHTML, moveHTML } from './move.js'
import { byPlaceHTML, isTheory, titleHTML, placesHTML } from './program-links.js'
import { bindRatings, reviewHTML } from './review.js'
import { bindResults, resultsHTML, resultsLine, resultText } from './results.js'
import { computeRest, goalLeft, nowMinutes, openPlan, recomputeToday, reloadNotes, saveNote, studiedFor, studiedOn, tickItem } from './state.js'

const TABS = [
  ['today', 'Oggi'],
  ['calendar', 'Calendario'],
  ['notes', 'Argomenti'],
]

// Argomenti mostrati in una voce: gli altri si aprono con un clic
const MAX_TOPICS = 6

const byDay = (iso, options) => new Date(iso + 'T12:00:00').toLocaleDateString('it-IT', options)
const longDate = (iso) => byDay(iso, { weekday: 'long', day: 'numeric', month: 'long' })
const shortDate = (iso) => byDay(iso, { day: 'numeric', month: 'short' })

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
    const [notes, exams, subjects, blocks, plan, days, planDay, items, events] = await Promise.all([
      listPlanNotes(),
      listExams(),
      listAllSubjects(),
      listAllTimetableBlocks(),
      listTimetablePlan(),
      listTimetableDays(),
      getPlanDay(today),
      listAllProgramItems(),
      listCalendarEvents(),
    ])
    const programNotes = await listProgramNotes([...new Set(notes.map((n) => n.subject_id))])
    if (!body.isConnected) return
    const opened = await openPlan({
      today,
      notes,
      exams,
      subjects: new Map(subjects.map((s) => [s.id, s])),
      schedule: buildSchedule({ blocks, plan, days, events }),
      planDay,
      items,
      programNotes,
    })
    if (!body.isConnected) return
    const state = Object.assign(opened, {
      tab: 'today',
      askLater: new Set(),
      editResult: null,
      openSubjects: new Set(),
      openNotes: new Set(),
      openWeeks: new Set([mondayOf(today), mondayOf(shiftISO(today, 7))]),
      // Menu «Sposta» aperto e ultima modifica fatta a mano, con come annullarla
      moving: null,
      moved: null,
      // Riquadro «cosa ho fatto» aperto e giorni passati aperti nel Calendario
      did: null,
      pastOpen: false,
      error: '',
      queue: Promise.resolve(),
    })
    draw(status, body, state)
  } catch (err) {
    status.textContent = 'Errore: ' + (err.message || String(err))
  }
}

// «Studiando di più ogni giorno: con 1h arrivi al 50% degli esercizi, con 2h entra tutto.»
function moreTimeText({ share, missing }, moreTime) {
  const better = moreTime.filter((m) => !m.missing && (missing || m.share > share))
  const useful = better.filter((m, i) => m.share > (better[i - 1]?.share ?? -1))
  if (!useful.length) return ''
  const result = (m) => (m.share === 100 ? 'entra tutto' : m.practice ? `arrivi ${toPercent(m.practice)} degli esercizi` : 'entra solo la teoria')
  return ` Studiando di più ogni giorno: con ${useful.map((m) => `${formatHours(m.minutes)} ${result(m)}`).join(', con ')}.`
}

// Dice perché i prossimi giorni sono più corti dell'Orario
function hoursText({ hours }) {
  if (!hours || hours.share === 1) return ''
  return ` Negli ultimi giorni hai studiato in media ${formatHours(hours.real)} su ${formatHours(hours.planned)}: da domani il piano conta su circa ${percent(Math.round(hours.share * 100))} delle ore, il resto è negli extra.`
}

const percent = (share) => `${[8, 11].includes(share) || (share >= 80 && share < 90) ? 'l’' : 'il '}${share}%`

// Una frase su quanto il piano copre: è la prima cosa da sapere
function summary(state) {
  const exams = planExams(state.exams, state.today)
  if (!state.notes.length) return 'Non ci sono ancora note da studiare nel piano.'
  if (!exams.length) return 'Nessun esame nel piano: scegli qui sotto quali programmare.'
  const { share, practice, missing, cut, unplaced } = state.rest
  // Un Orario ancora da compilare spiega le ore mancanti meglio di ogni altro avviso
  const empty = mondaysUntil(mondayOf(state.today), shiftISO(exams.at(-1).date, -1)).find(
    (m) => m > state.today && !state.schedule.weekIdOn(m)
  )
  const sims = empty
    ? ` Attenzione: l’Orario è vuoto nella settimana ${formatWeekRange(empty)}.`
    : unplaced.length
      ? ` ${unplaced.length === 1 ? 'Una simulazione non trova' : `${unplaced.length} simulazioni non trovano`} un blocco di 3 ore libero.`
      : ''
  const more = `${empty ? '' : moreTimeText(state.rest, state.moreTime)}${hoursText(state)}`
  if (missing) return `Le ore non bastano per tutto: il piano fa stare il possibile, prima la teoria.${more}${sims}`
  if (share < 100) {
    const theory = exams.every((e) => e.goals.teoria === 100) ? 'tutta la teoria' : 'la teoria che hai scelto'
    return `Entra ${theory} e arrivi ${toPercent(practice)} degli esercizi: per il tuo obiettivo ne restano fuori ${formatHours(cut)}.${more}${sims}`
  }
  return `${exams.every((e) => isFull(e.goals)) ? 'Entra tutto, esercizi compresi.' : 'Con le tue ore arrivi ai tuoi obiettivi.'}${hoursText(state)}${sims}`
}

// Cosa entra nel piano di una materia, in poche parole
function coverage(state, exam) {
  const id = exam.subject_id
  const { shares, reach, missingTheory, unplaced } = state.rest
  const { goals } = planExams([exam], state.today)[0]
  if (!state.notes.some((n) => n.subject_id === id)) return 'Nessun argomento caricato: per ora non c’è niente da programmare'
  if (!shares.has(id)) return 'Nel piano'
  const theory = missingTheory.get(id) || 0
  const share = shares.get(id)
  const sims = unplaced.filter((n) => n.subject_id === id).length
  const text = theory
    ? `Restano fuori ${formatHours(theory)} di teoria e gli esercizi`
    : share === 100
      ? isFull(goals)
        ? 'Entra tutto'
        : 'Arrivi ai tuoi obiettivi'
      : `${goals.teoria === 100 ? 'Tutta la teoria' : 'La teoria scelta'}; arrivi ${toPercent(reach.get(id).esercizi)} degli esercizi`
  return sims ? `${text}; ${sims === 1 ? '1 simulazione fuori' : `${sims} simulazioni fuori`}` : text
}

// Gli esami da programmare: ogni scelta rifà subito il conto
function chooserHTML(state) {
  const exams = state.exams.filter((e) => e.subject_id && e.status !== 'passed')
  if (!exams.length) return ''
  return `
    <section class="card pl-choose">
      <h2>Esami da programmare</h2>
      <ul>
        ${exams
          .map((exam) => {
            const dates = futureAppointments(exam, state.today)
            const chosen = planAppointment(exam, state.today)
            const shown = chosen || dates.find((a) => a.id === exam.plan_appointment_id) || dates[0]
            const name = esc(subjectOf(state, exam.subject_id).name)
            return `
              <li class="${chosen ? '' : 'is-off'}" style="${colorOf(state, exam.subject_id)}">
                <label class="pl-pick"><input type="checkbox" data-include="${exam.id}" ${chosen ? 'checked' : ''} ${dates.length ? '' : 'disabled'} /><strong>${name}</strong></label>
                ${
                  dates.length
                    ? `<select data-exam="${exam.id}" aria-label="Appello di ${name}">${options(
                        dates.map((a) => [a.id, `${a.label || 'Appello'}, ${shortDate(a.exam_date)}`]),
                        shown.id
                      )}</select>`
                    : '<a href="#esami">Aggiungi un appello</a>'
                }
                ${chosen ? `<label class="pl-redo"><input type="checkbox" data-redo="${exam.id}" ${exam.plan_redo === false ? '' : 'checked'} />Rifai gli esercizi</label>` : ''}
                <span class="muted">${chosen ? coverage(state, exam) : dates.length ? 'Fuori dal piano' : 'Nessun appello in programma'}</span>
              </li>`
          })
          .join('')}
      </ul>
    </section>`
}

function draw(status, body, state) {
  status.textContent = summary(state)
  sceneData('piano', state)
  body.innerHTML = `
    ${state.error ? `<p class="muted tt-err" role="alert">${esc(state.error)}</p>` : ''}
    ${pendingOutcomes(state.exams, state.today)
      .filter(({ exam, appt }) => !exam.plan_excluded && !state.askLater.has(appt.id))
      .map((p) => outcomeHTML(p, { later: true }))
      .join('')}
    ${resultsHTML(state)}
    ${movedHTML(state)}
    ${droppedHTML(state)}
    ${chooserHTML(state)}
    ${goalsHTML(state, { nameOf: (id) => subjectOf(state, id).name, colorOf: (id) => colorOf(state, id) })}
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

const subjectOf = (state, id) => state.subjects.get(id) || { name: 'Materia', color: '#888' }
const colorOf = (state, id) => `--subj:${esc(subjectOf(state, id).color || '#888')}`

function noteLink(note, title = note.title, heading = '') {
  return `<a href="${esc(obsidianUrl(note.vault_path, heading))}" title="Apri in Obsidian">${esc(title)}</a>`
}

const itemNotes = (state, item) => item.note_ids.map((id) => state.notes.find((n) => n.id === id)).filter(Boolean)

// Sotto-argomenti di una o più voci sulla stessa nota, senza ripetizioni, con il rimando al Programma
function topicsText(state, items) {
  const [item] = items
  if (item.type === 'correzione') return 'Rivedi gli errori e scrivi il voto'
  const notes = itemNotes(state, item)
  if (item.type === 'finale') {
    const text = 'Formule, errori tipici e correzioni delle simulazioni'
    return notes.length ? `${text}: ${notes.map((n) => noteLink(n)).join(' · ')}` : text
  }
  if (['ripasso', 'mescolate', 'rifai'].includes(item.type)) return reviewHTML(state, item) + (titleHTML(state, items)?.all ? '' : placesHTML(state, notes))
  if (!notes.length) return ''
  // Sotto il nome delle lezioni esercizi e domande hanno la loro nota
  const under = (text) => (title && !isTheory(item) ? `${noteLink(notes[0])}${text ? `: ${text}` : ''}` : text)
  // Di voci segnate insieme si vedono le lezioni, anche se i loro argomenti stanno in più note
  const parts = isBlock(items) ? items.map((i) => topicLinks(state, [i])) : [topicLinks(state, items)]
  const links = parts.flatMap((p) => p.links)
  // La teoria mostra la lezione di ogni argomento, le altre voci quelle del loro capitolo
  const title = titleHTML(state, items)
  const others = isTheory(item) && links.length ? items.filter((i) => !isTheory(i)) : items
  const foot = others.length ? placesHTML(state, title?.all ? [] : [...new Set(others.flatMap((i) => itemNotes(state, i)))]) : ''
  if (links.length <= MAX_TOPICS + 1) return under(byPlaceHTML(state, links, Boolean(title))) + foot
  const rest = links.slice(MAX_TOPICS)
  return `${under(byPlaceHTML(state, links.slice(0, MAX_TOPICS), Boolean(title)))}<details class="pl-more"><summary>e altri ${rest.length} argomenti</summary>${byPlaceHTML(state, rest, Boolean(title))}</details>${foot}`
}

// Argomenti di una o più voci sulla stessa nota, senza ripetizioni: { links: [{ id, html }] }
function topicLinks(state, items) {
  const [note] = itemNotes(state, items[0])
  if (!note) return { links: [] }
  const topics = new Map()
  for (const t of items.flatMap((i) => i.topics || [])) if (!topics.has(t.title)) topics.set(t.title, t)
  const links = [...topics.values()].map(({ title, again }) => {
    const topic = topicsOf(note).find((s) => s.title === title)
    const link = noteLink(note, title, topic?.anchor ?? title)
    return { id: topic?.id, html: link + (again ? ' (continua)' : '') }
  })
  return { links }
}

// Le lezioni del Programma; per le voci che non ne hanno, la nota
function activityTitle(state, items) {
  const [item] = items
  const title = titleHTML(state, items)
  if (title) return title.html
  if (isOnManyNotes(item)) return kindOf(item)
  const [note] = itemNotes(state, item)
  return note ? noteLink(note) : 'Nota eliminata'
}

// Le voci di fila sulla stessa nota, separate solo dalle pause, diventano un'attività sola,
// come quelle della stessa lezione
function activities(items) {
  const out = []
  for (const block of blocksOf(items)) {
    if (block.length > 1) {
      out.push(block)
      continue
    }
    const [item] = block
    const last = out.at(-1) && !isBlock(out.at(-1)) ? out.at(-1)[0] : null
    const same = last && last.type === item.type && last.subject_id === item.subject_id
    if (same && last.note_ids.join() === item.note_ids.join()) out.at(-1).push(item)
    else out.push([item])
  }
  return out
}

function activityMeta(state, items, day) {
  const [item] = items
  const chosen = itemNotes(state, item).some((n) => n.plan_pin && n.plan_from <= day && n.kind === item.type)
  const kind = isOnManyNotes(item) ? '' : `${[...new Set(items.map(kindOf))].join(', ')} · `
  return `<span class="pl-subject">${esc(subjectOf(state, item.subject_id).name)}</span> · ${kind}${formatHours(itemsMinutes(items))}${chosen ? ' · scelto da te' : ''}`
}

// Attività con una riga per ogni tratto di studio; nel piano di oggi ogni tratto si spunta
function activityHTML(state, items, day, checkable) {
  return `
    <li class="pl-act${items.every((i) => i.done) ? ' is-done' : ''}" style="${colorOf(state, items[0].subject_id)}">
      <h3>${activityTitle(state, items)}</h3>
      <p class="pl-meta">${activityMeta(state, items, day)}</p>
      ${moveHTML(state, items, day)}
      <ul class="pl-rows">${rowsOf(items)
        .map((part) => {
          const { start, end } = spanOf(part)
          const done = part.every((i) => i.done)
          const time = `${clock(start)}–${clock(end)}`
          return `
            <li class="pl-row${done ? ' is-done' : ''}">
              ${
                checkable
                  ? `<label class="pl-time"><input type="checkbox" data-done="${part.map((i) => i.id).join()}" ${done ? 'checked' : ''} aria-label="Fatto dalle ${clock(start)} alle ${clock(end)}" />${time}</label>`
                  : `<span class="pl-time">${time}</span>`
              }
              <div class="pl-topics">${topicsText(state, part)}</div>
            </li>`
        })
        .join('')}</ul>
      ${checkable ? memoHTML(items, day) : ''}
      ${checkable ? didHTML(state, items, day) : ''}
    </li>`
}

function dayHTML(state, items, day, { title, checkable = false, note = '', foot = '', extra = '' }) {
  // Anche le cose in più, se fatte, sono studio di oggi
  const more = checkable ? itemsMinutes((state.planDay?.extras || []).filter((i) => i.done)) : 0
  const marked = itemsMinutes(items.filter((i) => i.done)) + more
  const studied = checkable ? studiedOn(state, day) : 0
  // Due voci fatte nello stesso orario contano una volta sola
  const done = Math.min(marked, studied)
  const total = formatHours(itemsMinutes(items) + more - (checkable ? marked - done : 0))
  return `
    <section class="card pl-day">
      <div class="pl-day-head">
        <h2>${title}</h2>
        ${items.length || more ? `<span class="muted">${checkable ? `${formatHours(done)} fatte su ${total}` : total}</span>` : ''}
      </div>
      ${checkable && Math.abs(studied - done) >= 5 ? `<p class="muted">In tutto oggi hai studiato ${formatHours(studied)}, fra Piano e timer.</p>` : ''}
      ${note}
      ${items.length ? `<ul class="pl-acts">${activities(items).map((a) => activityHTML(state, a, day, checkable)).join('')}</ul>` : ''}
      ${foot}
      ${extra}
    </section>`
}

// Extra del giorno: si fanno solo se avanza tempo e portano la preparazione verso gli obiettivi scelti
function extrasHTML(state, items, checkable = false) {
  if (!items?.length) return ''
  return `
    <div class="pl-extra">
      <div class="pl-extra-head"><h3>Per arrivare al tuo obiettivo</h3><span>${formatHours(itemsMinutes(items))}</span></div>
      ${checkable ? '<p class="muted">Solo se ti avanza tempo: quello che non fai si divide nei giorni dopo.</p>' : ''}
      <ul>${items
        .map((i) => {
          const text = `<strong>${activityTitle(state, [i])}</strong> <span class="pl-meta">${esc(subjectOf(state, i.subject_id).name)} · ${kindOf(i)} · ${formatHours(itemsMinutes([i]))}</span>`
          const topics = topicsText(state, [i])
          return `
            <li class="${i.done ? 'is-done' : ''}">
              ${checkable ? `<input type="checkbox" data-done="${i.id}" ${i.done ? 'checked' : ''} aria-label="Fatto in più" />` : ''}
              <div>${text}${topics ? `<div class="pl-topics">${topics}</div>` : ''}</div>
            </li>`
        })
        .join('')}</ul>
    </div>`
}

// Frase sotto il piano di oggi quando gli extra di oggi non ci sono
function noExtrasText(state) {
  const next = [...state.extras.keys()].filter((d) => d > state.today).sort()[0]
  return next ? `<p class="muted pl-extra-none">Gli extra per arrivare al tuo obiettivo cominciano ${longDate(next)}.</p>` : ''
}

function daysTo(state, date) {
  const days = Math.round((new Date(date + 'T12:00:00') - new Date(state.today + 'T12:00:00')) / 86400000)
  return days === 1 ? 'domani' : `tra ${days} giorni`
}

// Quanto manca a ogni esame del piano e quanto è già stato studiato
function examsHTML(state) {
  const exams = planExams(state.exams, state.today)
  if (!exams.length) return ''
  return `
    <section class="card pl-exams">
      <h2>Esami</h2>
      ${exams
        .map((e) => {
          const notes = state.notes.filter((n) => n.subject_id === e.subjectId)
          const left = notes.reduce((tot, n) => tot + goalLeft(state, n), 0)
          const { total, today } = studiedFor(state, e.subjectId)
          const studied = total ? `${formatHours(total)} studiate in tutto${today ? `, ${formatHours(today)} oggi` : ''} · ` : ''
          const part = total + left ? Math.round((total / (total + left)) * 100) : 100
          return `
            <div class="pl-goal" style="${colorOf(state, e.subjectId)}">
              <div class="pl-goal-head"><strong>${esc(subjectOf(state, e.subjectId).name)}</strong><span>${daysTo(state, e.date)}</span></div>
              <div class="pl-bar" role="img" aria-label="Studiato il ${part}%"><i style="width:${part}%"></i></div>
              <p class="pl-meta">${shortDate(e.date)} · ${studied}${formatHours(left)} da fare</p>
              ${resultsLine(state, e.subjectId)}
            </div>`
        })
        .join('')}
    </section>`
}

const HOLIDAY_NOTE =
  '<p>Oggi è vacanza: lo studio passa agli altri giorni. Per studiare lo stesso, togli la vacanza dal calendario della <a href="#home">Home</a>.</p>'

function todayHTML(state) {
  const items = state.planDay?.items || []
  const next = state.rest.days.find((d) => d.items.length)
  const exam = state.exams.find((e) =>
    (e.exam_appointments || []).some((a) => a.exam_date === state.today && a.outcome === 'scheduled' && !e.plan_excluded)
  )
  const holiday = state.schedule.isHoliday(state.today)
  const examNote = exam ? `<p><strong>Oggi hai l’esame di ${esc(exam.title)}.</strong></p>` : ''
  const nextExtra = next ? extrasHTML(state, state.extras.get(next.day)) : ''
  const nextDay = next ? dayHTML(state, next.items, next.day, { title: longDate(next.day), extra: nextExtra }) : ''
  const extras = state.planDay?.extras || []
  const late = items.some((i) => !i.done && i.end <= nowMinutes())
  const button = `<button type="button" class="ghost" data-recompute>${items.length ? 'Ricalcola da adesso' : 'Controlla di nuovo'}</button>`
  if (!items.length) {
    return `
      <div class="pl-cols">
        <div>
          <section class="card pl-rest">
            ${examNote}
            ${
              holiday
                ? HOLIDAY_NOTE
                : `<p>Per il resto di oggi non c’è niente nel piano. Le ore di studio vengono dall’<a href="#orario">Orario</a>.</p>${button}`
            }
            ${didOtherHTML(state, state.today)}
          </section>
          ${extras.length ? `<section class="card">${extrasHTML(state, extras, true)}</section>` : ''}
          ${nextDay}
        </div>
        <aside>${examsHTML(state)}</aside>
      </div>`
  }
  return `
    <div class="pl-cols">
      <div>
        ${dayHTML(state, items, state.today, {
          title: longDate(state.today),
          checkable: true,
          note: examNote + (holiday ? HOLIDAY_NOTE : ''),
          foot: holiday ? didOtherHTML(state, state.today) : `${didOtherHTML(state, state.today)}<div class="pl-foot"><span class="muted">${late ? 'Per spostare più avanti le voci già passate, ricalcola.' : 'Quello che non spunti torna nei prossimi giorni.'}</span>${button}</div>`,
          extra: extrasHTML(state, extras, true) || noExtrasText(state),
        })}
        ${next ? `<section class="card pl-next"><div class="pl-day-head"><h2>${longDate(next.day)}</h2><span class="muted">${formatHours(itemsMinutes(next.items))}</span></div>${briefHTML(state, next.items, next.day)}${nextExtra}</section>` : ''}
      </div>
      <aside>
        ${examsHTML(state)}
      </aside>
    </div>`
}

// Attività di un giorno in breve: titolo, durata e sotto-argomenti
function briefHTML(state, items, day) {
  return `<ul class="pl-brief">${activities(items)
    .map(
      (a) => `
        <li class="pl-act" style="${colorOf(state, a[0].subject_id)}">
          <h4>${activityTitle(state, a)}</h4>
          <p class="pl-meta">${clock(a[0].start)}–${clock(a.at(-1).end)} · ${activityMeta(state, a, day)}</p>
          ${moveHTML(state, a, day)}
          <div class="pl-topics">${topicsText(state, a)}</div>
        </li>`
    )
    .join('')}</ul>`
}

function calendarHTML(state) {
  const { days } = state.rest
  if (!days.length) return pastHTML(state) + '<p class="muted">Non ci sono giorni da programmare.</p>'
  const examsOn = new Map()
  for (const e of planExams(state.exams, state.today)) {
    examsOn.set(e.date, [...(examsOn.get(e.date) || []), subjectOf(state, e.subjectId).name])
  }
  const all = new Map(days.map((d) => [d.day, d.items]))
  const lastExam = [...examsOn.keys()].at(-1)
  if (lastExam && !all.has(lastExam)) all.set(lastExam, [])
  const weeks = new Map()
  for (const [day, items] of all) {
    const monday = mondayOf(day)
    weeks.set(monday, [...(weeks.get(monday) || []), { day, items, exam: examsOn.get(day) }])
  }
  return pastHTML(state) + [...weeks]
    .map(([monday, list]) => {
      const exams = list.flatMap((d) => d.exam || [])
      return `
        <details class="card pl-week" data-week="${monday}" ${state.openWeeks.has(monday) ? 'open' : ''}>
          <summary><h2>${formatWeekRange(monday)}</h2><span class="muted">${formatHours(list.reduce((tot, d) => tot + itemsMinutes(d.items), 0))}${exams.length ? ` · Esame: ${esc(exams.join(', '))}` : ''}</span></summary>
          ${list
            .map(
              ({ day, items, exam }) => `
                <div class="pl-date${exam ? ' is-exam' : ''}">
                  <div class="pl-date-head"><h3>${byDay(day, { weekday: 'long' })} ${Number(day.slice(8))}</h3>${items.length ? `<span class="muted">${formatHours(itemsMinutes(items))}</span>` : ''}</div>
                  ${exam ? `<p><strong>Esame: ${esc(exam.join(', '))}</strong></p>` : items.length ? briefHTML(state, items, day) + extrasHTML(state, state.extras.get(day)) : `<p class="muted">${state.schedule.isHoliday(day) ? 'Vacanza' : 'Libero'}</p>`}
                </div>`
            )
            .join('')}
        </details>`
    })
    .join('')
}

function options(entries, selected) {
  return entries
    .map(([value, label]) => `<option value="${esc(value)}" ${String(value) === String(selected) ? 'selected' : ''}>${esc(label)}</option>`)
    .join('')
}

// Cosa resta da fare di un argomento del Programma, secondo la sua fase
const NEXT_STEP = ['da riscrivere', 'primi esercizi', 'da ripassare', 'da memorizzare', 'già pronto']

// A che punto è un sotto-argomento, fra parentesi dopo il titolo
function sectionNote(s) {
  if (s.known) return ''
  const text = s.step === 2 && s.re ? 'altri esercizi' : s.step ? NEXT_STEP[s.step] : s.part >= 1 ? 'studiato' : s.part > 0 ? 'iniziato' : ''
  return text && ` <span class="muted">(${text})</span>`
}

// Elenco dei sotto-argomenti: si spuntano quelli che si sanno già
function sectionsHTML(state, note) {
  const sections = sectionProgress(note)
  if (!sections.length) return ''
  const mastered = (s) => s.step === MASTERED
  const known = sections.filter((s) => s.known || mastered(s)).length
  return `
    <details class="pl-secs" data-note="${note.id}" ${state.openNotes.has(note.id) ? 'open' : ''}>
      <summary>${sections.length === 1 ? '1 sotto-argomento' : `${sections.length} sotto-argomenti`}${known ? `, ${known} che sai già` : ''}</summary>
      <p class="muted">Spunta quelli che sai già: escono dal piano.</p>
      <ul>${sections
        .map(
          (s, i) => `
            <li><label><input type="checkbox" data-section="${i}" data-of="${note.id}" ${s.known || mastered(s) ? 'checked' : ''} ${mastered(s) && !s.known ? 'disabled' : ''} />
              <span>${esc(s.title)}${sectionNote(s)}</span></label></li>`
        )
        .join('')}</ul>
    </details>`
}

// La teoria segue gli stati del Programma
const THEORY_LEVELS = ['Non iniziato', 'In corso', 'Studiato', 'Padroneggiato']

function noteRowHTML(state, note) {
  const left = goalLeft(state, note)
  const sim = note.kind === 'simulazione'
  const isOut = !left && !note.outside && allMinutesLeft(note) > 0
  const time = isOut ? 'Fuori dall’obiettivo' : note.outside ? 'Non è nel Programma' : note.finished_on && !left ? `Fatto il ${shortDate(note.finished_on)}` : left ? formatHours(left) : 'Niente da fare'
  return `
    <li class="pl-note">
      <span class="pl-note-title">${noteLink(note)}${note.exam_weight ? ` <span class="muted">· ${note.exam_weight}% dell’esame</span>` : ''}</span>
      <span class="pl-dur">${time}${note.result ? ` · <button type="button" class="pl-link" data-edit-result="${note.id}" aria-label="Correggi il voto di ${esc(note.title)}">${resultText(note.result)}</button>` : ''}</span>
      ${
        sim
          ? ''
          : `<select data-level="${note.id}" aria-label="Livello di ${esc(note.title)}">${options((note.program ? THEORY_LEVELS : LEVELS).map((l, i) => [i, l]), note.level)}</select>
             <select data-difficulty="${note.id}" aria-label="Difficoltà di ${esc(note.title)}">${options(Object.entries(DIFFICULTIES), note.difficulty)}</select>`
      }
      ${sectionsHTML(state, note)}
    </li>`
}

// Quanto il ritmo vero cambia le stime, accanto alle ore da fare
const paceText = (pace) =>
  pace === 1 ? '' : `, durate ${pace > 1 ? 'allungate' : 'accorciate'} del ${Math.round(Math.abs(pace - 1) * 100)}% sui tuoi tempi`

function notesHTML(state) {
  const exams = state.exams.filter((e) => e.subject_id && e.status !== 'passed')
  const hint = state.paces.size
    ? ''
    : '<p class="muted pl-hint">Le durate per ora sono stime. Dopo qualche sessione avviata con «Segui il Piano», in <a href="#sessioni">Sessioni</a>, si regolano sui tuoi tempi.</p>'
  return hint + exams
    .map((exam) => {
      const notes = state.notes.filter((n) => n.subject_id === exam.subject_id)
      const left = notes.reduce((tot, n) => tot + goalLeft(state, n), 0)
      return `
        <section class="card pl-exam" style="${colorOf(state, exam.subject_id)}">
          <div class="pl-exam-head">
            <h2>${esc(subjectOf(state, exam.subject_id).name)}</h2>
          </div>
          ${
            notes.length
              ? `<details data-subject="${exam.subject_id}" ${state.openSubjects.has(exam.subject_id) ? 'open' : ''}>
                   <summary>${notes.length} note, ${formatHours(left)} da fare in tutto</summary>
                   ${notes.some((n) => n.program_level !== null) ? '<p class="muted pl-hint">Il piano segue lo stato nel Programma. «Non iniziato»: riguardi la lezione e la riscrivi. «In corso»: primi esercizi. «Studiato»: ripasso della teoria e altri esercizi. «Da consolidare»: memorizzi teoremi e definizioni. «Padroneggiato»: esce dal piano.</p>' : ''}
                   ${notes.some((n) => n.exam_weight !== null) ? '<p class="muted pl-hint">La percentuale dice quanto un capitolo pesa nei temi d’esame: chi pesa di più viene prima e ha più esercizi. La calcola il plugin Obsidian dai PDF dei temi.</p>' : ''}
                   ${Object.keys(KINDS)
                     .map((kind) => [kind, notes.filter((n) => n.kind === kind)])
                     .filter(([, list]) => list.length)
                     .map(([kind, list]) => `<div class="pl-group"><h3>${kind === 'teoria' ? 'Teoria' : KINDS[kind]}</h3><span class="muted">${formatHours(list.reduce((tot, n) => tot + goalLeft(state, n), 0))} da fare${paceText(paceOf(state.paces, exam.subject_id, kind))}</span></div><ul class="pl-notes">${list.map((n) => noteRowHTML(state, n)).join('')}</ul>`)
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
  const save = (action) =>
    (state.queue = state.queue.then(async () => {
      state.error = ''
      try {
        await action()
        computeRest(state)
      } catch (err) {
        state.error = `Errore: ${err.message}. Ricarica la pagina per vedere i dati salvati.`
      }
      redraw()
    }))
  const patchNote = async (id, patch) => {
    const note = state.notes.find((n) => n.id === id)
    if (note) await saveNote(state, note, patch)
  }

  bindResults(body, state, { save, redraw })
  bindRatings(body, state, save)
  bindMoves(body, state, { save, redraw })
  bindDid(body, state, { save, redraw })
  bindOutcomes(body, state.exams, (action) =>
    save(async () => {
      await action()
      state.exams = await listExams()
      await reloadNotes(state)
      await recomputeToday(state)
    })
  )
  on('[data-outcome-later]', 'click', (btn) => {
    state.askLater.add(btn.closest('[data-confirm]').dataset.confirm)
    redraw()
  })
  on('[data-tab]', 'click', (btn) => {
    state.tab = btn.dataset.tab
    redraw()
  })
  // Gli elenchi aperti restano aperti quando la pagina si ridisegna
  const keepOpen = (key, set) =>
    on(`details[data-${key}]`, 'toggle', (el) => (el.open ? set.add(el.dataset[key]) : set.delete(el.dataset[key])))
  keepOpen('subject', state.openSubjects)
  keepOpen('note', state.openNotes)
  keepOpen('week', state.openWeeks)
  on('[data-done]', 'change', (box) => {
    const done = box.checked
    save(() => tickItem(state, box.dataset.done.split(','), done))
  })
  on('[data-recompute]', 'click', async () => {
    const items = state.planDay?.items || []
    if (
      items.some((i) => !i.done) &&
      !(await askConfirm('Rifare il piano di oggi da adesso? Le voci già segnate come fatte restano.', { ok: 'Ricalcola' }))
    )
      return
    save(() => recomputeToday(state))
  })
  // Cambiare gli esami cambia anche oggi: il piano si rifà da adesso
  const saveExam = (id, patch) =>
    save(async () => {
      await updateExam(id, patch)
      Object.assign(state.exams.find((e) => e.id === id), patch)
      await recomputeToday(state)
    })
  bindGoals(body, state, (changes, after) =>
    save(async () => {
      for (const [id, plan_goals] of changes) {
        await updateExam(id, { plan_goals })
        Object.assign(state.exams.find((e) => e.id === id), { plan_goals })
      }
      await recomputeToday(state)
    }).then(after)
  )
  on('[data-include]', 'change', (box) => saveExam(box.dataset.include, { plan_excluded: !box.checked }))
  on('[data-redo]', 'change', (box) => saveExam(box.dataset.redo, { plan_redo: box.checked }))
  on('[data-exam]', 'change', (sel) => saveExam(sel.dataset.exam, { plan_excluded: false, plan_appointment_id: sel.value }))
  // Un livello nuovo dice quanto manca da adesso: il tempo già contato riparte da zero
  on('[data-level]', 'change', (sel) =>
    save(() =>
      patchNote(sel.dataset.level, { level: Number(sel.value), minutes_done: 0, finished_on: null, reviews_done: 0, review_on: null })
    )
  )
  on('[data-difficulty]', 'change', (sel) =>
    save(() => patchNote(sel.dataset.difficulty, { difficulty: Number(sel.value) }))
  )
  on('[data-section]', 'change', (box) => {
    const known = box.checked
    save(() => {
      const note = state.notes.find((n) => n.id === box.dataset.of)
      return patchNote(note.id, sectionPatch(note, Number(box.dataset.section), known))
    })
  })
}
