import {
  getPlanDay,
  listAllTimetableBlocks,
  listCalendarEvents,
  listPlanNotes,
  listProgramNotes,
  listTimetableDays,
  listTimetablePlan,
} from '../../services/database.js'
import { todayISO } from '../../utils/daily.js'
import { localDate } from '../../utils/dates.js'
import { esc } from '../../utils/html.js'
import { minutesLeft, planExams } from '../../utils/plan.js'
import { openTopics, shareTime } from '../../utils/plan-done.js'
import { buildSchedule } from '../../utils/timetable.js'
import { isOffProgram, noteOptions, openLessonTopics } from '../plan/did.js'
import { ACTIVITY_OF_TYPE, clock, isOnManyNotes, itemsMinutes, kindOf } from '../plan/format.js'
import { isTheory, titleOf } from '../plan/program-links.js'
import { addRealMinutes, computeRest, dayRow, openPlan, recomputeToday, removeDone, reorderToday, saveDoneList, setItemDone } from '../plan/state.js'
import { formatHours } from '../timetable/format.js'
import { elapsedMs, stretchEnds } from './timer.js'

// Collegamento fra Sessioni e Piano: si sceglie una voce di oggi e il timer segue i suoi tempi.

// Una voce vale come studiata anche se mancano questi minuti
const TOLERANCE = 5

// Piano di oggi, o null se non c'è nessun esame da programmare
export async function loadPlan({ exams, subjects, items }) {
  const today = todayISO()
  if (!planExams(exams, today).length) return null
  const [notes, planDay, blocks, plan, days, events] = await Promise.all([
    listPlanNotes(),
    getPlanDay(today),
    listAllTimetableBlocks(),
    listTimetablePlan(),
    listTimetableDays(),
    listCalendarEvents(),
  ])
  if (!notes.length) return null
  const programNotes = await listProgramNotes([...new Set(notes.map((n) => n.subject_id))])
  return openPlan({
    today,
    notes,
    exams,
    subjects: new Map(subjects.map((s) => [s.id, s])),
    schedule: buildSchedule({ blocks, plan, days, events }),
    items,
    programNotes,
    planDay,
  })
}

// Attività di oggi ancora da fare: le voci di fila sulla stessa nota stanno insieme, come nel Piano.
// [{ key, extra, title, subjectId, type, items, stretches }]
export function planActivities(plan) {
  if (!plan?.planDay) return []
  const out = []
  const same = (a, b) => (a.group && a.group === b.group) || (a.type === b.type && a.subject_id === b.subject_id && a.note_ids.join() === b.note_ids.join() && !a.group && !b.group)
  const items = plan.planDay.items
  const add = (item, extra, pause) => {
    const stretch = { id: item.id, start: extra ? null : item.start, min: item.end - item.start, pause }
    out.push({
      key: item.id,
      extra,
      title: titleOf(plan, [item]),
      subjectId: item.subject_id,
      type: item.type,
      items: [item],
      stretches: [stretch],
    })
  }
  items.forEach((item, i) => {
    if (item.done) return
    const pause = Math.max(0, (items[i + 1]?.start ?? item.end) - item.end)
    const before = items[i - 1]
    if (before && !before.done && same(before, item)) {
      const last = out.at(-1)
      last.items.push(item)
      last.title = titleOf(plan, last.items)
      last.stretches.push({ id: item.id, start: item.start, min: item.end - item.start, pause })
    } else add(item, false, pause)
  })
  for (const item of plan.planDay.extras || []) if (!item.done) add(item, true, 0)
  return out
}

// Argomenti del Programma di un'attività di teoria
function topicIds(plan, { type, items }) {
  if (!isTheory({ type })) return []
  const ids = items.flatMap((item) => {
    const note = plan.notes.find((n) => n.id === item.note_ids[0])
    const titles = new Set((item.topics || []).map((t) => t.title))
    return (note?.program || []).filter((t) => titles.has(t.title)).map((t) => t.id)
  })
  return [...new Set(ids)]
}

// Dati con cui avviare il timer
export function sessionFromPlan(plan, activity) {
  return {
    mode: 'guided',
    subjectId: activity.subjectId,
    itemIds: topicIds(plan, activity),
    activityTypes: [ACTIVITY_OF_TYPE[activity.type]].filter(Boolean),
    notes: `Piano: ${activity.title}`,
    plan: { day: plan.today, title: activity.title, stretches: activity.stretches, passed: 0, rest: null },
  }
}

// «50 min, pausa di 15 min, 1h 35m»
function rhythm({ stretches }) {
  // Voci di fila senza pausa in mezzo sono un tratto solo
  const joined = []
  for (const { min, pause } of stretches) {
    const last = joined.at(-1)
    if (last && !last.pause) Object.assign(last, { min: last.min + min, pause })
    else joined.push({ min, pause })
  }
  return joined
    .flatMap(({ min, pause }, i) => {
      const last = i === joined.length - 1
      if (!pause) return [formatHours(min)]
      if (pause > 30) return [formatHours(min), last ? 'poi stacchi' : 'stacco']
      return [formatHours(min), `${last ? 'poi ' : ''}pausa di ${pause} min`]
    })
    .join(', ')
}

// Riquadro «Segui il Piano» in cima a Nuova sessione
export function planStartHTML(plan, chosen) {
  if (!plan?.planDay?.items.length) return ''
  const list = planActivities(plan)
  if (!list.length) return '<p class="muted ses-plan-done">Per oggi nel Piano hai fatto tutto.</p>'
  const current = list.find((a) => a.key === chosen) || list[0]
  const option = (a) => {
    const kind = isOnManyNotes(a) ? '' : ` · ${kindOf(a.items[0])}`
    const time = a.extra ? '' : `${clock(a.items[0].start)} · `
    const subject = plan.subjects.get(a.subjectId)?.name || 'Materia'
    return `<option value="${esc(a.key)}" ${a === current ? 'selected' : ''}>${esc(`${time}${a.title}${kind} · ${subject} · ${formatHours(itemsMinutes(a.items))}`)}</option>`
  }
  const extras = list.filter((a) => a.extra)
  return `
    <div class="ses-plan-start" style="--c:${esc(plan.subjects.get(current.subjectId)?.color || 'var(--home-accent)')}">
      <h3>Segui il Piano</h3>
      <select id="ses-plan-pick" aria-label="Voce del Piano di oggi">
        ${list.filter((a) => !a.extra).map(option).join('')}
        ${extras.length ? `<optgroup label="In più, per arrivare al 100%">${extras.map(option).join('')}</optgroup>` : ''}
      </select>
      <p class="muted">${rhythm(current)}${current.stretches.some((s) => s.pause) ? '. Le pause partono da sole.' : ', senza pause.'}</p>
      <button type="button" class="bento-primary-btn" id="ses-plan-go">Avvia dal Piano</button>
    </div>
    <h3 class="ses-plan-or">Oppure scegli tu</h3>`
}

// Riga del timer: cosa fare adesso, secondo il piano
export function planTimerText(active) {
  const plan = active?.plan
  if (!plan) return ''
  const { rest } = plan
  const finished = plan.passed >= plan.stretches.length
  if (active.status === 'paused' && rest) {
    const left = rest.until ? Math.ceil((rest.until - Date.now()) / 1000) : null
    const text =
      left === null
        ? 'Per ora hai finito: stacca un po’'
        : left > 0
          ? `Pausa: ancora ${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}`
          : 'Pausa finita: quando vuoi, riprendi'
    return finished ? `Voce del Piano finita. ${text}` : text
  }
  const minutes = Math.floor(elapsedMs(active) / 60000)
  const ends = stretchEnds(plan)
  const index = plan.stretches.findIndex((s, i) => i >= plan.passed && s.pause > 0)
  if (minutes >= ends.at(-1)) return 'Tempo previsto dal Piano finito: puoi terminare o andare avanti'
  if (index >= 0) return `Pausa fra ${formatHours(Math.max(1, ends[index] - minutes))}`
  return `Fine prevista fra ${formatHours(Math.max(1, ends.at(-1) - minutes))}`
}

const findItem = (plan, id) => [...(plan?.planDay?.items || []), ...(plan?.planDay?.extras || [])].find((i) => i.id === id)

// Spunte del riepilogo: le voci del piano da segnare fatte, già scelte se il tempo è stato studiato
export function planSummaryHTML(active, plan) {
  const open = (active.plan?.stretches || [])
    .map((s, i) => ({ ...s, end: stretchEnds(active.plan)[i] }))
    .filter((s) => active.plan.day === plan?.today && findItem(plan, s.id)?.done === false)
  if (!open.length) return ''
  const minutes = elapsedMs(active) / 60000
  const label = (s) => (open.length === 1 ? active.plan.title : `${clock(s.start)}–${clock(s.start + s.min)}`)
  return `
    <div class="ses-checklist">
      <span class="muted">Segna fatto nel Piano${open.length > 1 ? ` (${esc(active.plan.title)})` : ''}:</span>
      <div class="ses-chips">
        ${open
          .map(
            (s) => `
          <label class="ses-chip">
            <input type="checkbox" name="plan_item_id" value="${esc(s.id)}" ${minutes >= s.end - TOLERANCE ? 'checked' : ''} />
            <span>${esc(label(s))}</span>
          </label>`
          )
          .join('')}
      </div>
      <small class="muted">I minuti di questa sessione regolano le durate delle prossime voci.</small>
    </div>`
}

// Riepilogo: esercizi, quesiti e domande, che nel Programma non ci sono. Le voci seguite dal timer si
// segnano già con la loro spunta.
export function practiceHTML(active, plan) {
  if (!plan || !active.subjectId) return ''
  const followed = new Set((active.plan?.stretches || []).flatMap((s) => findItem(plan, s.id)?.note_ids || []))
  const options = noteOptions(plan, (n) => n.subject_id === active.subjectId && isOffProgram(n) && !followed.has(n.id))
  if (!options) return ''
  return `
    <div class="ses-checklist">
      <label class="muted" for="ses-practice">Hai fatto anche esercizi, quesiti o domande?</label>
      <select id="ses-practice" name="practice_note"><option value="">Nessuno</option>${options}</select>
      <div class="ses-chips" id="ses-practice-topics"></div>
    </div>`
}

// Parti della nota scelta, da spuntare. Una nota che non ne ha vale intera.
export function bindPractice(root, plan) {
  root.querySelector('#ses-practice')?.addEventListener('change', ({ target }) => {
    const note = plan.notes.find((n) => n.id === target.value)
    root.querySelector('#ses-practice-topics').innerHTML = (note ? openTopics(note) : [])
      .map((t) => `<label class="ses-chip"><input type="checkbox" name="practice_topic" value="${esc(t.key)}" /><span>${esc(t.title)}</span></label>`)
      .join('')
  })
}

// Scrive nel Piano quello che si è fatto in una sessione, con il suo orario. Le voci seguite dal timer
// (itemIds) si spuntano; argomenti e pratica diventano voci fatte legate alla sessione (session).
// session: { id, subjectId, startedAt, endedAt, minutes }; statuses: id dell'argomento → stato scelto;
// practice: { noteId, keys } o null.
export async function recordSession(plan, active, { session, itemIds, statuses, practice }) {
  const ticked = itemIds.map((id) => findItem(plan, id)).filter(Boolean)
  const seen = new Set(ticked.flatMap((i) => (i.topics || []).map((t) => t.title)))
  const topics = openLessonTopics(plan, session.subjectId).filter((t) => statuses[t.id] && !seen.has(t.title))
  const note = practice && plan.notes.find((n) => n.id === practice.noteId)
  if (note) {
    const parts = openTopics(note).filter((t) => practice.keys.includes(t.key))
    topics.push(...(parts.length ? parts : [{ key: null, minutes: minutesLeft(note) }]).map((t) => ({ ...t, note })))
  }
  // I minuti si dividono fra le voci spuntate e il resto, in proporzione a quelli previsti
  const planned = itemsMinutes(ticked)
  const others = topics.reduce((tot, t) => tot + t.minutes, 0)
  const own = topics.length ? Math.round((session.minutes * planned) / (planned + others || 1)) : session.minutes
  if (!topics.length || ticked.length) await markPlanItems(plan, active, itemIds, own)
  if (!topics.length) return
  const day = localDate(session.endedAt)
  const at = (iso) => Math.round((new Date(iso) - new Date(`${day}T00:00:00`)) / 60000)
  const end = Math.max(1, at(session.endedAt))
  const start = Math.max(0, Math.min(at(session.startedAt), end - session.minutes))
  const minutes = Math.max(1, Math.min(session.minutes - own, end - start))
  // Il posto delle voci spuntate resta davanti: queste occupano la fine della sessione
  const from = ticked.length ? Math.max(start, end - minutes) : start
  const entries = shareTime(topics, minutes, { start: from, end })
  await saveDoneList(plan, day, entries.map((e) => ({ ...e, statuses, session: session.id })))
}

// Voci del Piano scritte da una sessione: [{ day, id }]
export const sessionEntries = (planDays, sessionId) =>
  planDays.flatMap(({ day, items }) => (items || []).filter((i) => i.session === sessionId).map(({ id }) => ({ day, id })))

// Toglie dal Piano le voci di una sessione che si sta eliminando: gli argomenti tornano com'erano
export async function removeEntries(plan, entries) {
  for (const { day, id } of entries) await removeDone(plan, day, id)
  if (dayRow(plan, plan.today)) await recomputeToday(plan)
}

// Segna fatte le voci scelte nel riepilogo e ci scrive i minuti veri della sessione
async function markPlanItems(plan, active, itemIds, minutes) {
  if (!plan || active.plan?.day !== plan.today) return
  for (const id of itemIds) await setItemDone(plan, id, true)
  await addRealMinutes(plan, active.plan.stretches.map((s) => s.id), minutes)
  if (!itemIds.length) return
  computeRest(plan)
  await reorderToday(plan)
}
