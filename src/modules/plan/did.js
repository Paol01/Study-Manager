import { shiftISO } from '../../utils/daily.js'
import { esc } from '../../utils/html.js'
import { minutesLeft, planExams } from '../../utils/plan.js'
import { canRecord, openTopics, STUDY_KINDS, topicKey } from '../../utils/plan-done.js'
import { formatHours } from '../timetable/format.js'
import { itemsMinutes, itemTitle, kindOf } from './format.js'
import { dayRow, EDIT_DAYS, recomputeToday, removeDone, saveDone } from './state.js'

// «Cosa ho fatto»: dire quali argomenti si sono fatti davvero e in quanto tempo, oggi o in un giorno passato.
// state.did è il riquadro aperto: { day, noteId, itemId, picked, minutes }. itemId: la voce fatta da correggere.

const round5 = (n) => Math.max(5, Math.round(n / 5) * 5)
const noteOf = (state, id) => state.notes.find((n) => n.id === id)
const dayName = (iso) =>
  new Date(iso + 'T12:00:00').toLocaleDateString('it-IT', { weekday: 'long', day: 'numeric', month: 'long' })

const isStudy = (item) => STUDY_KINDS.has(item.type)

// Riquadro con gli argomenti da spuntare e i minuti veri
function formHTML(state) {
  const { noteId, itemId, picked, minutes, day } = state.did
  const note = noteOf(state, noteId)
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
             <ul>${topics
               .map(
                 (t) =>
                   `<li><label><input type="checkbox" data-did-topic="${esc(t.key)}" data-min="${t.minutes}" ${picked.has(t.key) ? 'checked' : ''} /><span>${esc(t.title)}</span></label></li>`
               )
               .join('')}</ul>`
          : `<p>Hai fatto <strong>${esc(note.title)}</strong>.</p>`
      }
      <div class="pl-did-foot">
        <label>In quanti minuti? <input type="number" data-did-minutes min="1" max="720" inputmode="numeric" value="${minutes}" /></label>
        <button type="button" data-did-save>Salva</button>
        <button type="button" class="ghost" data-did-close>Annulla</button>
        ${item ? '<button type="button" class="ghost" data-did-remove>Non l’ho fatto</button>' : ''}
      </div>
      <p class="muted pl-did-error" role="alert" hidden></p>
    </div>`
}

// Le voci del piano hanno solo il titolo dell'argomento, quelle inserite a mano anche il suo id
const ownKey = (note, topic) => topicKey((note.program || []).find((t) => t.title === topic.title) || topic)

function findDone(state, day, id) {
  const row = dayRow(state, day)
  return [...(row?.items || []), ...(row?.extras || [])].find((i) => i.id === id)
}

const isOpen = (state, key) => state.did?.key === key

// Sotto un'attività di oggi: dire cosa si è fatto se è da fare, correggerlo se è già fatta
export function didHTML(state, items, day) {
  if (day > state.today || !isStudy(items[0]) || !noteOf(state, items[0].note_ids[0])) return ''
  const open = items.filter((i) => !i.done)
  const button = (key, label) =>
    `<button type="button" class="pl-link pl-did-open" data-did="${esc(key)}" aria-expanded="${isOpen(state, key)}">${label}</button>${isOpen(state, key) ? formHTML(state) : ''}`
  const done = items.filter((i) => i.done)
  return [
    ...done.map((i) => button(`${day}|${i.id}`, done.length + open.length > 1 ? `Modifica quello che hai fatto (${formatHours(itemsMinutes([i]))})` : 'Modifica')),
    ...(open.length ? [button(`${day}|${open.map((i) => i.id).join(',')}`, 'Ho finito prima, o solo una parte')] : []),
  ].join('')
}

// Note da scegliere: quelle con qualcosa ancora da fare, divise per materia
export function noteOptions(state, isShown) {
  return planExams(state.exams, state.today)
    .map(({ subjectId }) => ({
      name: state.subjects.get(subjectId)?.name || 'Materia',
      notes: state.notes.filter((n) => n.subject_id === subjectId && isShown(n)),
    }))
    .filter((g) => g.notes.length)
    .map((g) => `<optgroup label="${esc(g.name)}">${g.notes.map((n) => `<option value="${n.id}">${esc(n.title)}</option>`).join('')}</optgroup>`)
    .join('')
}

// «Ho fatto anche…» sotto un giorno
export function didOtherHTML(state, day) {
  const options = noteOptions(state, canRecord)
  if (!options) return ''
  const key = `${day}|+`
  return `
    <div class="pl-add">
      <label>Ho fatto anche <select data-did-note="${day}"><option value="">Scegli un argomento…</option>${options}</select></label>
    </div>
    ${isOpen(state, key) ? formHTML(state) : ''}`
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
            `<li><span>${esc(itemTitle(state.notes, i))} <span class="muted">· ${kindOf(i)} · ${formatHours(itemsMinutes([i]))}</span></span><button type="button" class="ghost" data-dropped="${i.id}">L’ho fatta</button></li>`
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
          return `
            <div class="pl-date">
              <div class="pl-date-head"><h3>${dayName(day)}</h3>${done.length ? `<span class="muted">${formatHours(itemsMinutes(done))}</span>` : ''}</div>
              <div>
                ${
                  done.length
                    ? `<ul class="pl-brief">${done
                        .map(
                          (i) => `
                            <li class="pl-act" style="--subj:${esc(state.subjects.get(i.subject_id)?.color || '#888')}">
                              <h4>${esc(itemTitle(state.notes, i))}</h4>
                              <p class="pl-meta">${kindOf(i)} · ${formatHours(itemsMinutes([i]))}</p>
                              ${i.manual && i.topics.length ? `<div class="pl-topics">${i.topics.map((t) => esc(t.title)).join(' · ')}</div>` : ''}
                              ${didHTML(state, [i], day)}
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

export function bindDid(body, state, { save, redraw }) {
  const on = (sel, type, fn) => body.querySelectorAll(sel).forEach((el) => el.addEventListener(type, () => fn(el)))
  const show = (did) => {
    state.did = did
    redraw()
    const form = body.querySelector('.pl-did')
    form?.scrollIntoView({ block: 'nearest' })
    form?.querySelector('input')?.focus({ preventScroll: true })
  }
  on('[data-past]', 'toggle', (el) => (state.pastOpen = el.open))
  on('[data-did]', 'click', ({ dataset: { did: key } }) => {
    if (isOpen(state, key)) return show(null)
    const [day, ids] = key.split('|')
    const row = dayRow(state, day)
    const items = [...row.items, ...(row.extras || [])].filter((i) => ids.split(',').includes(i.id))
    const note = noteOf(state, items[0].note_ids[0])
    const topics = items.flatMap((i) => i.topics || [])
    const picked = new Set(topics.length ? topics.map((t) => ownKey(note, t)) : openTopics(note).map((t) => t.key))
    show({ key, day, noteId: note.id, itemId: items[0].done ? items[0].id : null, picked, minutes: itemsMinutes(items) })
  })
  on('[data-did-note]', 'change', (select) => {
    const note = noteOf(state, select.value)
    if (!note) return
    const day = select.dataset.didNote
    show({ key: `${day}|+`, day, noteId: note.id, itemId: null, picked: new Set(), minutes: round5(minutesLeft(note)) })
  })
  on('[data-did-close]', 'click', () => show(null))
  on('[data-dropped-close]', 'click', () => {
    state.dropped = []
    redraw()
  })
  on('[data-dropped]', 'click', (btn) => {
    const item = state.dropped.find((i) => i.id === btn.dataset.dropped)
    const note = noteOf(state, item.note_ids[0])
    const keys = item.topics?.length ? item.topics.map((t) => ownKey(note, t)) : openTopics(note).map((t) => t.key)
    save(async () => {
      state.dropped = state.dropped.filter((i) => i !== item)
      await saveDone(state, state.today, { note, keys, minutes: itemsMinutes([item]) })
    })
  })

  const form = body.querySelector('.pl-did')
  if (!form) return
  const { did } = state
  const boxes = [...form.querySelectorAll('[data-did-topic]')]
  const all = form.querySelector('[data-did-all]')
  const minutes = form.querySelector('[data-did-minutes]')
  const error = form.querySelector('.pl-did-error')
  // Finché non si scrivono i minuti a mano, seguono gli argomenti scelti
  let typed = Boolean(did.itemId)
  minutes.addEventListener('input', () => (typed = true))
  const changed = () => {
    did.picked = new Set(boxes.filter((b) => b.checked).map((b) => b.dataset.didTopic))
    if (all) all.checked = boxes.every((b) => b.checked)
    if (!typed) minutes.value = round5(boxes.filter((b) => b.checked).reduce((tot, b) => tot + Number(b.dataset.min), 0))
  }
  boxes.forEach((b) => b.addEventListener('change', changed))
  all?.addEventListener('change', () => {
    boxes.forEach((b) => (b.checked = all.checked))
    changed()
  })
  form.querySelector('[data-did-save]').addEventListener('click', () => {
    const time = Math.round(Number(minutes.value))
    const problem = boxes.length && !did.picked.size ? 'Scegli almeno un argomento.' : time >= 1 && time <= 720 ? '' : 'Scrivi i minuti, da 1 a 720.'
    error.textContent = problem
    error.hidden = !problem
    if (problem) return
    state.did = null
    save(() => saveDone(state, did.day, { replace: did.itemId, note: noteOf(state, did.noteId), keys: [...did.picked], minutes: time }))
  })
  form.querySelector('[data-did-remove]')?.addEventListener('click', () => {
    state.did = null
    save(async () => {
      await removeDone(state, did.day, did.itemId)
      await recomputeToday(state)
    })
  })
}
