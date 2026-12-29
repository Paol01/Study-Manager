import { shiftISO } from '../../utils/daily.js'
import { esc } from '../../utils/html.js'
import { placesOf } from '../../utils/plan-program.js'
import { allMinutesLeft, minutesLeft, noteFor, PIN_MINUTES, planExams } from '../../utils/plan.js'
import { blocksOf, canRecord, doneBetween, doneTime, isBlock, openTopics, shareTime, spanOf, STUDY_KINDS, topicKey } from '../../utils/plan-done.js'
import { isTimed, timedItems, timedSpan } from '../../utils/plan-timed.js'
import { formatHours } from '../timetable/format.js'
import { clock, itemsMinutes, kindOf } from './format.js'
import { isTheory, titleOf } from './program-links.js'
import { addTimed, addToToday, addTopicsToday, dayRow, EDIT_DAYS, nowMinutes, rateMemo, recomputeToday, removeDone, saveBlock, saveDone, saveDoneList, studiedOn, timedOf } from './state.js'

// «Cosa ho fatto»: dire quali argomenti si sono fatti davvero e in quanto tempo, oggi o in un giorno passato.
// state.did è il riquadro aperto: { key, day, picked, minutes, from, to } (from e to: orario in minuti, null se
// non si sa; typed: i minuti li ha scritti lo studente) con noteId (una nota sola; itemId: la voce
// fatta da correggere), block (gli id di più voci della stessa lezione o segnate insieme) oppure subjectId (gli argomenti di una materia, divisi per lezione come nel Programma;
// todo: invece di dire cosa si è fatto, si sceglie cosa fare oggi).

const round5 = (n) => Math.max(5, Math.round(n / 5) * 5)
const noteOf = (state, id) => state.notes.find((n) => n.id === id)
// La nota di una voce, o la sua fase (noteFor)
const itemNote = (state, item) => noteFor(state.notes, item)
// Cosa si fa di un argomento, se non è riscriverlo
const PHASE_TEXT = { rivedi: 'ripasso della teoria', memorizza: 'da memorizzare' }
const dayName = (iso) =>
  new Date(iso + 'T12:00:00').toLocaleDateString('it-IT', { weekday: 'long', day: 'numeric', month: 'long' })

const isStudy = (item) => STUDY_KINDS.has(item.type)

const topicBox = (state, t) =>
  `<li><label><input type="checkbox" data-did-topic="${esc(t.key)}" data-min="${t.minutes}" data-title="${esc(t.title)}" ${state.did.picked.has(t.key) ? 'checked' : ''} /><span>${esc(t.title)}${PHASE_TEXT[t.note?.kind] ? ` <span class="muted">(${PHASE_TEXT[t.note.kind]})</span>` : ''}</span></label></li>`

const timeInput = (name, value) => `<input type="time" data-did-time="${name}" value="${value === null ? '' : clock(value)}" />`

// Minuti dalla mezzanotte, null se il campo è vuoto
const readTime = ({ value }) => {
  const [h, m] = value.split(':').map(Number)
  return value ? h * 60 + m : null
}

const footHTML = ({ minutes, from, to }, remove = '') => `
  <div class="pl-did-foot pl-did-times">
    <label>Dalle ${timeInput('from', from)}</label>
    <label>alle ${timeInput('to', to)}</label>
    <label>Minuti di studio <input type="number" data-did-minutes min="1" max="720" inputmode="numeric" value="${minutes || ''}" /></label>
  </div>
  <p class="muted pl-did-hint">Se hai fatto delle pause, abbassa i minuti. Se non ricordi l’ora, lasciala vuota.</p>
  <p class="pl-did-clash" role="status" hidden></p>
  <div class="pl-did-foot">
    <button type="button" data-did-save>Salva</button>
    <button type="button" class="ghost" data-did-close>Annulla</button>
    ${remove}
  </div>
  <p class="muted pl-did-error" role="alert" hidden></p>`

// Argomenti di una nota da spuntare: se sono di più lezioni del Programma, divisi per lezione
function boxesHTML(state, topics) {
  const groups = new Map()
  for (const t of topics) {
    const place = state.places.get(t.key) || null
    groups.set(place, [...(groups.get(place) || []), t])
  }
  return [...groups]
    .map(([place, list]) => `${place && place.id !== list[0].key ? `<h5>${esc(place.title)}</h5>` : ''}<ul>${list.map((t) => topicBox(state, t)).join('')}</ul>`)
    .join('')
}

// Riquadro con gli argomenti da spuntare e i minuti veri
function formHTML(state) {
  if (state.did.block) return blockHTML(state)
  const { noteId, type, itemId, picked, day } = state.did
  const note = noteFor(state.notes, { type }, noteId)
  const item = itemId ? findDone(state, day, itemId) : null
  // Correggendo una voce, i suoi argomenti risultano già fatti: si aggiungono in testa
  const own = (item?.topics || []).map((t) => ({ ...t, key: ownKey(note, t), minutes: 0 }))
  const topics = [...own, ...openTopics(note).filter((t) => !own.some((o) => o.key === t.key))]
  return `
    <div class="pl-did" role="group" aria-label="Cosa hai fatto di ${esc(note.title)}">
      ${
        topics.length
          ? `<p>Cosa hai fatto di <strong>${esc(note.title)}</strong>?</p>
             ${topics.length > 1 ? `<label class="pl-did-all"><input type="checkbox" data-did-all ${topics.every((t) => picked.has(t.key)) ? 'checked' : ''} /><span>Tutto</span></label>` : ''}
             ${boxesHTML(state, topics)}`
          : `<p>Hai fatto <strong>${esc(note.title)}</strong>.</p>`
      }
      ${footHTML(state.did, item ? '<button type="button" class="ghost" data-did-remove>Non l’ho fatto</button>' : '')}
    </div>`
}

// Voci segnate insieme: i loro argomenti, più quelli ancora da fare nelle stesse lezioni e note di pratica.
// Una nota senza argomenti si sceglie intera, con il suo id.
function blockTopics(state, { day, block }) {
  const items = block.map((id) => findDone(state, day, id)).filter(Boolean)
  const topics = new Map()
  const add = (note, list) => list.forEach((t) => topics.has(t.key) || topics.set(t.key, { ...t, note }))
  for (const item of items) {
    const note = itemNote(state, item)
    if (!note) continue
    // Di una voce ancora da fare si sa quanto dura ogni argomento
    const minutes = new Map(item.done ? [] : openTopics(note).map((t) => [t.key, t.minutes]))
    const own = (item.topics || []).map((t) => ({ ...t, key: ownKey(note, t) })).map((t) => ({ ...t, minutes: minutes.get(t.key) || 0 }))
    add(note, own.length ? own : [{ key: note.id, title: note.title, minutes: 0 }])
  }
  const picked = new Set(topics.keys())
  const places = new Set([...picked].map((key) => state.places.get(key)).filter(Boolean))
  for (const t of openLessonTopics(state, items[0].subject_id)) if (t.note.kind === items[0].type && places.has(state.places.get(t.id))) add(t.note, [t])
  for (const item of items.filter((i) => !isTheory(i) && i.topics?.length)) {
    const note = noteOf(state, item.note_ids[0])
    if (note) add(note, openTopics(note))
  }
  return { items, picked, topics: [...topics.values()] }
}

function blockHTML(state) {
  const { items, topics } = blockTopics(state, state.did)
  const title = esc(titleOf(state, items))
  return `
    <div class="pl-did" role="group" aria-label="Cosa hai fatto di ${title}">
      <p>Cosa hai fatto di <strong>${title}</strong>?</p>
      <label class="pl-did-all"><input type="checkbox" data-did-all ${topics.every((t) => state.did.picked.has(t.key)) ? 'checked' : ''} /><span>Tutto</span></label>
      ${boxesHTML(state, topics)}
      ${footHTML(state.did, items[0].done ? '<button type="button" class="ghost" data-did-remove>Non l’ho fatto</button>' : '')}
    </div>`
}

// Argomenti scelti correggendo delle voci segnate insieme, quando sono di nuovo da fare
function chosenIn(state, notes, picked) {
  const found = new Map()
  // Le fasi di una nota si ricavano di nuovo a ogni salvataggio
  for (const note of notes.map((n) => noteFor(state.notes, { type: n.kind }, n.id))) {
    if (picked.has(note.id)) found.set(note.id, { key: null, note, minutes: minutesLeft(note) })
    for (const t of openTopics(note)) if (picked.has(t.key) && !found.has(t.key)) found.set(t.key, { ...t, note })
  }
  return [...found.values()]
}

// Le voci del piano hanno solo il titolo dell'argomento, quelle inserite a mano anche il suo id
const ownKey = (note, topic) => topicKey((note.program || []).find((t) => t.title === topic.title) || topic)

function findDone(state, day, id) {
  const row = dayRow(state, day)
  return [...(row?.items || []), ...(row?.extras || [])].find((i) => i.id === id)
}

const isOpen = (state, key) => state.did?.key === key

// Dopo la memorizzazione si chiede com'è andata: solo lo studente può dire «Padroneggiato»
export function memoHTML(items, day) {
  const done = items.filter((i) => i.done && i.type === 'memorizza')
  if (!done.length) return ''
  const chosen = done.every((i) => i.known === done[0].known) ? done[0].known : undefined
  const button = (known, label) =>
    `<button type="button" data-memo="${known}" data-memo-of="${day}|${done.map((i) => i.id).join()}" aria-pressed="${chosen === known}">${label}</button>`
  return `
    <div class="pl-memo"><span>La sai bene, teoria ed esercizi?</span>
      <span class="pl-rate" role="group" aria-label="La sai bene?">${button(true, 'Sì, padroneggiata')}${button(false, 'Non ancora')}</span>
      ${chosen === false ? '<span class="muted">Torna fra i prossimi giorni.</span>' : ''}</div>`
}

// Sotto un'attività di oggi: dire cosa si è fatto se è da fare, correggerlo se è già fatta
export function didHTML(state, items, day) {
  if (day > state.today || !isStudy(items[0]) || !noteOf(state, items[0].note_ids[0])) return ''
  const open = items.filter((i) => !i.done)
  const button = (key, label) =>
    `<button type="button" class="pl-link pl-did-open" data-did="${esc(key)}" aria-expanded="${isOpen(state, key)}">${label}</button>${isOpen(state, key) ? formHTML(state) : ''}`
  const blocks = blocksOf(items.filter((i) => i.done))
  return [
    ...blocks.map((b) => button(`${day}|${b.map((i) => i.id).join()}`, blocks.length + open.length > 1 ? `Modifica quello che hai fatto (${formatHours(itemsMinutes(b))})` : 'Modifica')),
    ...(open.length ? [button(`${day}|${open.map((i) => i.id).join(',')}`, 'Ho finito prima, o solo una parte')] : []),
  ].join('')
}

// « (Lezione 17, Lezione 18)»: da dove vengono, nel Programma, gli esercizi o le domande di una nota
function lessonsText(state, note) {
  const places = note.kind === 'simulazione' ? [] : placesOf([note], state)
  if (!places.length) return ''
  return ` (${places.slice(0, 3).map((p) => p.title.replace(/ \(.*\)$/, '')).join(', ')}${places.length > 3 ? '…' : ''})`
}

// Note da scegliere: quelle con qualcosa ancora da fare, divise per materia
export function noteOptions(state, isShown) {
  return planExams(state.exams, state.today)
    .map(({ subjectId }) => ({
      name: state.subjects.get(subjectId)?.name || 'Materia',
      notes: state.notes.filter((n) => n.subject_id === subjectId && isShown(n)),
    }))
    .filter((g) => g.notes.length)
    .map((g) => `<optgroup label="${esc(g.name)}">${g.notes.map((n) => `<option value="${n.id}">${esc(n.title + lessonsText(state, n))}</option>`).join('')}</optgroup>`)
    .join('')
}

// Gli argomenti di una materia come nel Programma: [{ place, open, done }], una voce per lezione (o tema).
// open sono quelli con una fase della teoria da fare, con la sua nota (noteFor); done gli altri: già
// memorizzati, o in attesa degli esercizi.
function lessonsOf(state, subjectId) {
  const topics = new Map()
  for (const note of state.notes) {
    if (note.subject_id !== subjectId || note.kind !== 'teoria' || !note.program) continue
    const steps = [note, ...note.phases].map((n) => [n, new Map(openTopics(n).map((t) => [t.id, t]))])
    for (const t of note.program) {
      // Un argomento di più note si segna nella prima in cui è ancora da fare
      if (topics.get(t.id)?.open) continue
      const [step, open] = steps.find(([, list]) => list.has(t.id)) || [note, new Map()]
      topics.set(t.id, { ...t, ...open.get(t.id), note: step, open: open.has(t.id) })
    }
  }
  const lessons = new Map()
  for (const [id, place] of state.places) {
    const topic = topics.get(id)
    if (!topic) continue
    if (!lessons.has(place)) lessons.set(place, { place, open: [], done: [] })
    lessons.get(place)[topic.open ? 'open' : 'done'].push(topic)
  }
  return [...lessons.values()]
}

// Argomenti ancora da fare di una materia, con la loro nota: [{ id, key, title, note, minutes }]
export const openLessonTopics = (state, subjectId) => lessonsOf(state, subjectId).flatMap((l) => l.open)

// Quello che nel Programma non c'è: esercizi, codice, quesiti e domande, più la teoria delle materie senza collegamenti
export const isOffProgram = (note) => canRecord(note) && !(note.kind === 'teoria' && note.program)

// today: argomenti che hanno già un orario scelto per oggi, da non scegliere di nuovo
function lessonHTML(state, { place, open: all, done }, today = new Set()) {
  const isToday = (t) => today.has(todayKey(t.note.id, t.title))
  const open = all.filter((t) => !isToday(t))
  const already = all.filter(isToday)
  const titles = [...all, ...done].map((t) => esc(t.title)).join(' · ')
  return `
    <details class="pl-did-lesson" data-did-lesson="${place.id}" ${state.did.lessons.has(place.id) ? 'open' : ''}>
      <summary><strong>${esc(place.title)}</strong><span class="muted">${open.length ? `${open.length} da fare` : already.length ? 'già oggi' : 'tutto fatto'}</span><span class="muted pl-did-hint">${titles}</span></summary>
      ${open.length ? `<ul>${open.map((t) => topicBox(state, t)).join('')}</ul>` : ''}
      ${already.length ? `<p class="muted">Hanno già un orario oggi: ${already.map((t) => esc(t.title)).join(' · ')}</p>` : ''}
      ${done.length ? `<p class="muted">Già fatti: ${done.map((t) => esc(t.title)).join(' · ')}</p>` : ''}
    </details>`
}

// Oggi si possono aggiungere anche cose ancora da fare, se non è vacanza
const canPlan = (state, day) => day === state.today && !state.schedule.isHoliday(day)

const modeHTML = (todo) => `
  <div class="pl-rate pl-did-mode" role="group" aria-label="Cosa vuoi aggiungere">
    <button type="button" data-did-mode="done" aria-pressed="${!todo}">L’ho già fatto</button>
    <button type="button" data-did-mode="todo" aria-pressed="${todo}">Lo faccio oggi</button>
  </div>`

const todayKey = (noteId, title) => `${noteId}|${title}`

const lessonsHTML = (state, lessons, today) => `
  <input type="search" data-did-find placeholder="Cerca un argomento" aria-label="Cerca un argomento" />
  <div class="pl-did-lessons">${lessons.map((l) => lessonHTML(state, l, today)).join('')}</div>
  <p class="muted" data-did-none hidden>Nessun argomento con questo nome.</p>
  <p data-did-chosen role="status" hidden></p>`

// Riquadro per scegliere cosa fare oggi: gli argomenti divisi per lezione, più esercizi o domande
function todoHTML(state) {
  const { subjectId, from, to } = state.did
  // Quello che il piano ha già messo a oggi si può scegliere, per dargli un orario
  const items = timedOf(state)
  const topics = new Set(items.flatMap((i) => (i.topics || []).map((t) => todayKey(i.note_ids[0], t.title))))
  const notes = new Set(items.flatMap((i) => i.note_ids))
  const lessons = lessonsOf(state, subjectId)
  const others = noteOptions(state, (n) => n.subject_id === subjectId && isOffProgram(n) && !notes.has(n.id))
  const isFree = (t) => !topics.has(todayKey(t.note.id, t.title))
  return `
    <div class="pl-did" role="group" aria-label="Aggiungi al piano di oggi">
      ${modeHTML(true)}
      ${others ? `<div class="pl-add"><label>${lessons.length ? 'Esercizi o domande' : 'Cosa vuoi fare?'} <select data-add-note><option value="">${lessons.length ? 'Nessuno' : 'Scegli…'}</option>${others}</select></label></div>` : ''}
      ${lessons.length ? `<p>Apri la lezione e spunta gli argomenti che vuoi fare oggi.</p>${lessonsHTML(state, lessons, topics)}` : ''}
      ${others || lessons.some((l) => l.open.some(isFree)) ? '' : '<p>Quello che resta di questa materia ha già un orario oggi.</p>'}
      <div class="pl-did-foot pl-did-times">
        <label>Dalle ${timeInput('from', from)}</label>
        <label>alle ${timeInput('to', to)}</label>
      </div>
      <p class="muted pl-did-hint">Se scegli un orario resta quello, e il resto di oggi si sposta intorno. Se lo lasci vuoto decide il piano.</p>
      <div class="pl-did-foot">
        <button type="button" data-add>Aggiungi a oggi</button>
        <button type="button" class="ghost" data-did-close>Annulla</button>
      </div>
      <p class="muted pl-did-error" role="alert" hidden></p>
    </div>`
}

// Riquadro con le lezioni di una materia, da aprire per spuntare gli argomenti
function subjectHTML(state) {
  const { day, subjectId, todo } = state.did
  if (todo) return todoHTML(state)
  const lessons = lessonsOf(state, subjectId)
  const others = noteOptions(state, (n) => n.subject_id === subjectId && isOffProgram(n))
  return `
    <div class="pl-did" role="group" aria-label="Cosa hai fatto di ${esc(state.subjects.get(subjectId)?.name || 'questa materia')}">
      ${canPlan(state, day) ? modeHTML(false) : ''}
      ${others ? `<div class="pl-add" data-did-others><label>${lessons.length ? 'Esercizi o domande' : 'Cosa hai fatto?'} <select data-did-note="${day}"><option value="">Scegli…</option>${others}</select></label></div>` : ''}
      ${
        lessons.length
          ? `<p>Apri la lezione e spunta gli argomenti che hai fatto.</p>
             ${lessonsHTML(state, lessons)}
             ${footHTML(state.did)}`
          : '<div><button type="button" class="ghost" data-did-close>Annulla</button></div>'
      }
    </div>`
}

// «Aggiungi» sotto oggi, «Ho fatto anche» sotto un giorno passato: prima la materia, poi gli argomenti
export function didOtherHTML(state, day) {
  const ids = planExams(state.exams, state.today)
    .map((e) => e.subjectId)
    .filter((id) => state.notes.some((n) => n.subject_id === id && !n.outside && n.kind !== 'simulazione' && allMinutesLeft(n)))
  if (!ids.length) return ''
  const isHere = isOpen(state, `${day}|+`)
  const current = isHere ? state.did.subjectId || noteOf(state, state.did.noteId).subject_id : ''
  return `
    <div class="pl-add">
      <label>${canPlan(state, day) ? 'Aggiungi' : 'Ho fatto anche'} <select data-did-subject="${day}"><option value="">Scegli la materia…</option>${ids
        .map((id) => `<option value="${esc(id)}" ${id === current ? 'selected' : ''}>${esc(state.subjects.get(id)?.name || 'Materia')}</option>`)
        .join('')}</select></label>
    </div>
    ${isHere ? (state.did.subjectId ? subjectHTML(state) : formHTML(state)) : ''}`
}

// Voci passate e non spuntate, tolte dal nuovo piano di oggi
export function droppedHTML(state) {
  if (!state.dropped.length) return ''
  return `
    <section class="card pl-dropped" role="status">
      <p>Non le avevi spuntate e il piano le ha rimesse da fare. Le hai fatte?</p>
      <ul>${state.dropped
        .map(
          (i) =>
            `<li><span>${esc(titleOf(state, [i]))} <span class="muted">· ${kindOf(i)} · ${formatHours(itemsMinutes([i]))}</span></span><button type="button" class="ghost" data-dropped="${i.id}">L’ho fatta</button></li>`
        )
        .join('')}</ul>
      <button type="button" class="pl-link" data-dropped-close>No, va bene così</button>
    </section>`
}

// Ultimi giorni, nel Calendario: cosa risulta fatto, da correggere o completare
export function pastHTML(state) {
  const days = Array.from({ length: EDIT_DAYS }, (_, i) => shiftISO(state.today, -i - 1))
  return `
    <details class="card pl-week pl-past" data-past ${state.pastOpen ? 'open' : ''}>
      <summary><h2>Giorni passati</h2><span class="muted">Correggi quello che hai fatto</span></summary>
      ${days
        .map((day) => {
          const row = dayRow(state, day)
          const done = [...(row?.items || []), ...(row?.extras || [])].filter((i) => i.done)
          const studied = studiedOn(state, day)
          return `
            <div class="pl-date">
              <div class="pl-date-head"><h3>${dayName(day)}</h3>${done.length ? `<span class="muted">${formatHours(Math.min(studied, itemsMinutes(done)))}</span>` : ''}</div>
              <div>
                ${
                  studied >= itemsMinutes(done) + 5 ? `<p class="muted">Con il timer hai studiato ${formatHours(studied)} in tutto.</p>` : ''
                }
                ${
                  done.length
                    ? `<ul class="pl-brief">${blocksOf(done)
                        .map((b) => [b, b[0], spanOf(b), b.flatMap((x) => x.topics || [])])
                        .map(
                          ([b, i, { start, end }, topics]) => `
                            <li class="pl-act" style="--subj:${esc(state.subjects.get(i.subject_id)?.color || '#888')}">
                              <h4>${esc(titleOf(state, b))}</h4>
                              <p class="pl-meta">${[...new Set(b.map(kindOf))].join(', ')} · ${formatHours(itemsMinutes(b))}${end > start && hasTime(row, i) ? ` · ${clock(start)}–${clock(end)}` : ''}</p>
                              ${i.manual && topics.length ? `<div class="pl-topics">${topics.map((t) => esc(t.title)).join(' · ')}</div>` : ''}
                              ${memoHTML(b, day)}
                              ${didHTML(state, b, day)}
                            </li>`
                        )
                        .join('')}</ul>`
                    : '<p class="muted">Niente di segnato</p>'
                }
                ${didOtherHTML(state, day)}
              </div>
            </div>`
        })
        .join('')}
    </details>`
}

// Gli extra non hanno un orario: il loro parte da mezzanotte
const hasTime = (row, item) => row.items.includes(item)

// Orario e minuti con cui si apre una voce. Di quelle da fare conta quando dovevano cominciare: se è già
// passato finiscono adesso, o alla loro ora
function timeOf(items, day, row, today) {
  const minutes = itemsMinutes(items)
  const none = { minutes, from: null, to: null }
  // Con il timer si può aver studiato più a lungo del previsto: allora l'orario del piano non vale
  if (!hasTime(row, items[0]) || minutes > items.at(-1).end - items[0].start) return none
  const from = items[0].start
  if (day < today) return { minutes, from, to: items.at(-1).end }
  const now = nowMinutes()
  if (from >= now) return none
  const to = Math.min(items.at(-1).end, now)
  return { minutes: Math.min(minutes, to - from), from, to }
}

export function bindDid(body, state, { save, redraw }) {
  const on = (sel, type, fn) => body.querySelectorAll(sel).forEach((el) => el.addEventListener(type, () => fn(el)))
  const show = (did) => {
    state.did = did
    redraw()
    const form = body.querySelector('.pl-did')
    form?.scrollIntoView({ block: 'nearest' })
    // Sul telefono la ricerca aprirebbe la tastiera sopra le lezioni
    form?.querySelector(did.subjectId ? '[aria-pressed=true], select, summary' : 'input')?.focus({ preventScroll: true })
  }
  on('[data-memo]', 'click', ({ dataset: { memo, memoOf } }) => {
    const [day, ids] = memoOf.split('|')
    save(async () => {
      for (const id of ids.split(',')) await rateMemo(state, day, id, memo === 'true')
    })
  })
  on('[data-past]', 'toggle', (el) => (state.pastOpen = el.open))
  on('[data-did]', 'click', ({ dataset: { did: key } }) => {
    if (isOpen(state, key)) return show(null)
    const [day, ids] = key.split('|')
    const row = dayRow(state, day)
    const items = [...row.items, ...(row.extras || [])].filter((i) => ids.split(',').includes(i.id))
    if (items.length > 1 && isBlock(items)) {
      const block = items.map((i) => i.id)
      return show({ key, day, block, picked: blockTopics(state, { day, block }).picked, typed: Boolean(items[0].done), ...timeOf(items, day, row, state.today) })
    }
    const note = itemNote(state, items[0])
    const topics = items.flatMap((i) => i.topics || [])
    const picked = new Set(topics.length ? topics.map((t) => ownKey(note, t)) : openTopics(note).map((t) => t.key))
    show({ key, day, noteId: note.id, type: note.kind, itemId: items[0].done ? items[0].id : null, picked, typed: Boolean(items[0].done), ...timeOf(items, day, row, state.today) })
  })
  on('[data-did-subject]', 'change', ({ value, dataset: { didSubject: day } }) => {
    show(value ? { key: `${day}|+`, day, subjectId: value, picked: new Set(), lessons: new Set(), minutes: 0, from: null, to: null } : null)
  })
  on('[data-did-mode]', 'click', (btn) => show({ ...state.did, picked: new Set(), minutes: 0, from: null, to: null, typed: false, todo: btn.dataset.didMode === 'todo' }))
  on('[data-did-lesson]', 'toggle', (el) => {
    // Le lezioni aperte dalla ricerca si richiudono da sole
    if (state.did?.lessons && !body.querySelector('[data-did-find]').value) state.did.lessons[el.open ? 'add' : 'delete'](el.dataset.didLesson)
  })
  on('[data-did-note]', 'change', (select) => {
    const note = noteOf(state, select.value)
    if (!note) return
    const day = select.dataset.didNote
    show({ key: `${day}|+`, day, noteId: note.id, itemId: null, picked: new Set(), minutes: round5(minutesLeft(note)), from: null, to: null })
  })
  on('[data-did-close]', 'click', () => show(null))
  on('[data-dropped-close]', 'click', () => {
    state.dropped = []
    redraw()
  })
  on('[data-dropped]', 'click', (btn) => {
    const item = state.dropped.find((i) => i.id === btn.dataset.dropped)
    const note = itemNote(state, item)
    const keys = item.topics?.length ? item.topics.map((t) => ownKey(note, t)) : openTopics(note).map((t) => t.key)
    save(async () => {
      state.dropped = state.dropped.filter((i) => i !== item)
      await saveDone(state, state.today, { note, keys, minutes: itemsMinutes([item]), start: item.start, end: item.end, planned: true })
    })
  })

  const form = body.querySelector('.pl-did')
  if (!form) return
  const { did } = state
  if (did.todo) return bindTodo(form, state, save)
  const boxes = [...form.querySelectorAll('[data-did-topic]')]
  const all = form.querySelector('[data-did-all]')
  const minutes = form.querySelector('[data-did-minutes]')
  // Una materia senza lezioni nel Programma: si sceglie solo una nota
  if (!minutes) return
  const error = form.querySelector('.pl-did-error')
  const clash = form.querySelector('.pl-did-clash')
  const times = [...form.querySelectorAll('[data-did-time]')]
  const latest = did.day === state.today ? nowMinutes() : 24 * 60
  const showClash = () => {
    const row = dayRow(state, did.day)
    const time = did.from === null && did.to === null ? {} : doneTime({ ...did, latest })
    const others = time.end ? doneBetween(row?.items || [], time.start, time.end).filter((i) => i.id !== did.itemId && !did.block?.includes(i.id)) : []
    clash.textContent = others.length
      ? `In quell’orario risulta già fatto: ${blocksOf(others).map((b) => `${titleOf(state, b)} (${clock(spanOf(b).start)}–${clock(spanOf(b).end)})`).join(', ')}.`
      : ''
    clash.hidden = !others.length
  }
  // I minuti seguono l'orario; senza orario, e finché non si scrivono a mano, gli argomenti scelti
  minutes.addEventListener('input', () => {
    did.typed = true
    did.minutes = Math.round(Number(minutes.value)) || 0
    showClash()
  })
  times.forEach((el) =>
    el.addEventListener('input', () => {
      did[el.dataset.didTime] = readTime(el)
      if (did.from !== null && did.to > did.from) {
        did.minutes = did.to - did.from
        did.typed = true
        minutes.value = did.minutes
      }
      showClash()
    })
  )
  showClash()
  const changed = () => {
    did.picked = new Set(boxes.filter((b) => b.checked).map((b) => b.dataset.didTopic))
    if (all) all.checked = boxes.every((b) => b.checked)
    const sum = boxes.filter((b) => b.checked).reduce((tot, b) => tot + Number(b.dataset.min), 0)
    if (!did.typed) {
      did.minutes = did.subjectId && !sum ? 0 : round5(sum)
      minutes.value = did.minutes || ''
      showClash()
    }
    if (did.subjectId) showChosen(form, boxes)
  }
  boxes.forEach((b) => b.addEventListener('change', changed))
  if (did.subjectId) {
    form.querySelector('[data-did-find]')?.addEventListener('input', (e) => findTopics(form, e.target.value, did.lessons))
    if (boxes.length) showChosen(form, boxes)
  }
  all?.addEventListener('change', () => {
    boxes.forEach((b) => (b.checked = all.checked))
    changed()
  })
  form.querySelector('[data-did-save]').addEventListener('click', () => {
    const { problem = '', ...time } = boxes.length && !did.picked.size ? { problem: 'Scegli almeno un argomento.' } : doneTime({ ...did, latest })
    error.textContent = problem
    error.hidden = !problem
    if (problem) return
    if (did.block) {
      const notes = [...new Set(blockTopics(state, did).topics.map((t) => t.note))]
      state.did = null
      return save(() => saveBlock(state, did.day, did.block, () => shareTime(chosenIn(state, notes, did.picked), time.minutes, time.end ? time : null)))
    }
    state.did = null
    if (did.subjectId) {
      // Gli argomenti scelti possono stare in note diverse: ognuna ha la sua voce e la sua parte dei minuti
      const chosen = openLessonTopics(state, did.subjectId).filter((t) => did.picked.has(t.key))
      return save(() => saveDoneList(state, did.day, shareTime(chosen, time.minutes, time.end ? time : null)))
    }
    save(() => saveDone(state, did.day, { replace: did.itemId, note: noteFor(state.notes, { type: did.type }, did.noteId), keys: [...did.picked], ...time }))
  })
  form.querySelector('[data-did-remove]')?.addEventListener('click', () => {
    state.did = null
    save(async () => {
      for (const id of did.block || [did.itemId]) await removeDone(state, did.day, id)
      await recomputeToday(state)
    })
  })
}

// Cosa fare oggi: argomenti di più lezioni e, se si vuole, una nota di esercizi o domande
function bindTodo(form, state, save) {
  const { did } = state
  const boxes = [...form.querySelectorAll('[data-did-topic]')]
  const error = form.querySelector('.pl-did-error')
  boxes.forEach((b) =>
    b.addEventListener('change', () => {
      did.picked = new Set(boxes.filter((x) => x.checked).map((x) => x.dataset.didTopic))
      showChosen(form, boxes)
      error.hidden = true
    })
  )
  form.querySelector('[data-did-find]')?.addEventListener('input', (e) => findTopics(form, e.target.value, did.lessons))
  form.querySelectorAll('[data-did-time]').forEach((el) =>
    el.addEventListener('input', () => {
      did[el.dataset.didTime] = readTime(el)
      error.hidden = true
    })
  )
  const refuse = (text) => {
    error.textContent = text
    error.hidden = false
  }
  form.querySelector('[data-add]').addEventListener('click', () => {
    const note = noteOf(state, form.querySelector('[data-add-note]')?.value)
    const chosen = openLessonTopics(state, did.subjectId).filter((t) => did.picked.has(t.key))
    if (!note && !chosen.length) {
      return refuse(boxes.length ? 'Scegli almeno un argomento o degli esercizi.' : 'Scegli cosa vuoi fare.')
    }
    const minutes = round5(chosen.reduce((tot, t) => tot + t.minutes, 0) + (note ? Math.min(PIN_MINUTES, minutesLeft(note)) : 0))
    const busy = (state.planDay?.items || []).filter((i) => i.done || isTimed(i))
    const { problem, clash, ...span } = timedSpan({ ...did, minutes, now: nowMinutes(), busy })
    if (clash) return refuse(`In quell’orario c’è già ${titleOf(state, [clash])} (${clock(clash.start)}–${clock(clash.end)}).`)
    if (problem) return refuse(problem)
    const timed = timedOf(state)
    if (span.end) {
      const items = timedItems(chosen, note, span)
      if (items.some((i) => i.end <= i.start)) return refuse(`Per tutte queste cose servono più di ${span.end - span.start} minuti.`)
      state.did = null
      state.moved = null
      return save(async () => {
        await addTimed(state, items)
        state.moved = { before: [], timed, title: blocksOf(items).map((b) => titleOf(state, b)).join(' · '), span }
      })
    }
    const picks = [...new Set(chosen.map((t) => t.note))].map((n) => ({ note: n, keys: chosen.filter((t) => t.note === n).map((t) => t.key) }))
    state.did = null
    state.moved = null
    save(async () => {
      const before = [...(picks.length ? await addTopicsToday(state, picks) : []), ...(note ? await addToToday(state, note) : [])]
      state.moved = {
        day: state.today,
        before,
        timed,
        topics: chosen.map((t) => ({ noteId: t.note.id, title: t.title })),
        ...(note ? { item: { type: note.kind, note_ids: [note.id] }, title: note.title } : {}),
      }
    })
  })
}

// Le lezioni si richiudono: gli argomenti scelti restano elencati sopra i minuti
function showChosen(form, boxes) {
  const titles = boxes.filter((b) => b.checked).map((b) => b.dataset.title)
  const line = form.querySelector('[data-did-chosen]')
  // Senza il campo dei minuti si dice quanto tempo ci vorrà
  const minutes = form.querySelector('[data-did-minutes]') ? 0 : round5(boxes.filter((b) => b.checked).reduce((tot, b) => tot + Number(b.dataset.min), 0))
  line.textContent = titles.length ? `Scelti: ${titles.join(' · ')}${minutes ? ` (circa ${formatHours(minutes)})` : ''}` : ''
  line.hidden = !titles.length
  // Scegliere una nota di esercizi cambia riquadro: con degli argomenti già spuntati si perderebbero
  const others = form.querySelector('[data-did-others]')
  if (others) others.hidden = titles.length > 0
}

const plain = (text) => text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()

// Mostra solo gli argomenti che contengono le parole cercate, con le loro lezioni aperte
function findTopics(form, text, opened) {
  const words = plain(text).split(/\s+/).filter(Boolean)
  let found = 0
  for (const lesson of form.querySelectorAll('[data-did-lesson]')) {
    // Cercando «lezione 15» si vede tutta la lezione
    const inTitle = words.length > 0 && words.every((w) => plain(lesson.querySelector('strong').textContent).split(/\s+/).includes(w))
    let shown = 0
    for (const row of lesson.querySelectorAll('li')) {
      row.hidden = !inTitle && !words.every((w) => plain(row.textContent).includes(w))
      if (!row.hidden) shown += 1
    }
    lesson.hidden = words.length > 0 && !inTitle && !shown
    lesson.open = words.length ? !lesson.hidden : opened.has(lesson.dataset.didLesson)
    if (!lesson.hidden) found += 1
  }
  form.querySelector('[data-did-none]').hidden = found > 0
}
