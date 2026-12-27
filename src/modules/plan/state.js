import {
  fixPlanDay,
  savePlanDrafts,
  updateItem,
  updatePlanDay,
  updatePlanNote,
  updatePlanNotes,
} from '../../services/database.js'
import { shiftISO, todayISO } from '../../utils/daily.js'
import { afterItems, buildPlan, extraPlan, planExams, planWithMoreTime, progressPatch, weakPatches } from '../../utils/plan.js'
import {
  followProgram,
  isOutdated,
  itemsToMark,
  levelFromProgram,
  levelPatch,
  programLinks,
  topicsPatch,
} from '../../utils/plan-program.js'

// Stato del piano e salvataggi: li usano la pagina Piano e il riquadro della Home

// Studio in più al giorno provato nel riepilogo quando non entra tutto
const EXTRA_MINUTES = [60, 120]
// Giorni successivi salvati come bozza: li leggono i widget prima che si apra il sito
const DRAFT_DAYS = 7

export const nowMinutes = () => {
  const d = new Date()
  return Math.ceil((d.getHours() * 60 + d.getMinutes()) / 5) * 5
}

// data: { today, notes, exams, subjects (Map), schedule, items, programNotes, planDay }.
// La prima volta che si apre il sito il piano di oggi si fissa: poi cambia solo a richiesta.
export async function openPlan({ items, programNotes, planDay, ...data }) {
  const state = {
    ...data,
    links: programLinks(data.notes, items, programNotes),
    planDay: planDay?.draft ? null : planDay,
    rest: null,
    moreTime: [],
  }
  await syncProgram(state)
  // Il piano di oggi si rifà da adesso se un suo argomento è cambiato nel Programma
  if (state.planDay?.items.some((i) => isOutdated(i, state.notes))) {
    await recomputeToday(state)
    return state
  }
  if (!state.planDay) {
    // Una bozza può essere già stata seguita dal widget: si tiene la giornata intera
    const planned = todayItems(state, [], planDay?.items.length ? 0 : nowMinutes())
    if (planned.length) state.planDay = await fixPlanDay(state.today, planned, null)
  }
  computeRest(state)
  // Gli extra di oggi si fissano come il piano; null = mai calcolati per questo giorno
  if (state.planDay && !state.planDay.extras) await fixExtras(state, [])
  return state
}

const patchNotes = async (state, ids, patch) => {
  await updatePlanNotes(ids, patch)
  for (const note of state.notes) if (ids.includes(note.id)) Object.assign(note, patch)
}

// Porta nel piano quello che è cambiato nel Programma: livelli delle note e stato degli argomenti
async function syncProgram(state) {
  const groups = new Map()
  for (const note of state.notes) {
    const patch = levelPatch(note, levelFromProgram(state.links.get(note.id)))
    if (!patch) continue
    const key = JSON.stringify(patch)
    groups.set(key, { patch, ids: [...(groups.get(key)?.ids || []), note.id] })
  }
  for (const { ids, patch } of groups.values()) await patchNotes(state, ids, patch)
  followProgram(state.notes, state.links)
  for (const note of state.notes) {
    const patch = topicsPatch(note, state.today)
    if (patch) await patchNotes(state, [note.id], patch)
  }
  followProgram(state.notes, state.links)
}

// Voci di oggi da `from` (minuti) in poi; quelle già fatte restano dove sono
function todayItems(state, done, from) {
  const plan = buildPlan({
    notes: state.notes,
    exams: planExams(state.exams, state.today),
    blocksOn: state.schedule.blocksOn,
    from: state.today,
    fromMinutes: Math.max(from, ...done.map((i) => i.end)),
  })
  const items = plan.days[0]?.items || []
  return [...done, ...items.map((i) => ({ ...i, id: crypto.randomUUID(), done: false }))]
}

// Rifà il piano di oggi da adesso, tenendo le voci già fatte
export async function recomputeToday(state) {
  followProgram(state.notes, state.links)
  const next = todayItems(state, (state.planDay?.items || []).filter((i) => i.done), nowMinutes())
  const done = (state.planDay?.extras || []).filter((i) => i.done)
  if (state.planDay) state.planDay = await updatePlanDay(state.planDay.id, { items: next })
  else if (next.length) state.planDay = await fixPlanDay(state.today, next, null)
  computeRest(state)
  if (state.planDay) await fixExtras(state, done)
}

// Calcola e salva gli extra di oggi, tenendo quelli già fatti
async function fixExtras(state, done) {
  const open = extrasByDay(state, done).get(state.today) || []
  const extras = [...done, ...open.map((i) => ({ ...i, id: crypto.randomUUID(), done: false }))]
  state.planDay = await updatePlanDay(state.planDay.id, { extras })
  state.extras = extrasByDay(state, extras)
}

// Extra di ogni giorno: today sono quelli già fissati per oggi, che gli altri giorni non ripetono
function extrasByDay(state, today) {
  const open = (state.planDay?.items || []).filter((i) => !i.done)
  const fixed = today.filter((i) => !i.done)
  const days = [{ day: state.today, items: [...open, ...fixed] }, ...state.rest.days]
  return extraPlan({
    notes: state.notes,
    exams: planExams(state.exams, state.today),
    days,
    blocksOn: state.schedule.blocksOn,
  })
}

export function computeRest(state) {
  // Le note possono essere state rilette o spuntate: gli argomenti si ricavano di nuovo
  followProgram(state.notes, state.links)
  const items = state.planDay?.items || []
  const options = {
    notes: afterItems(state.notes, items, state.today),
    exams: planExams(state.exams, state.today),
    blocksOn: state.schedule.blocksOn,
    from: shiftISO(state.today, 1),
  }
  state.rest = buildPlan(options)
  // Se non entra tutto, dice quanto servirebbe studiare in più
  state.moreTime = state.rest.share < 100 ? EXTRA_MINUTES.map((m) => planWithMoreTime(options, m)) : []
  state.extras = extrasByDay(state, state.planDay?.extras || [])
  saveDrafts(state)
}

// Le bozze servono solo ai widget: se non si salvano il sito funziona lo stesso
function saveDrafts(state) {
  const planned = new Map(state.rest.days.map((d) => [d.day, d.items]))
  const rows = Array.from({ length: DRAFT_DAYS }, (_, i) => shiftISO(state.today, i + 1))
    // Una pagina rimasta aperta dopo mezzanotte non deve toccare il piano già fissato di oggi
    .filter((day) => day > todayISO())
    .map((day) => ({ day, items: planned.get(day) || [], draft: true }))
  const key = JSON.stringify(rows)
  if (!rows.length || key === state.drafts) return
  state.drafts = key
  savePlanDrafts(rows).catch(() => (state.drafts = ''))
}

// Segna fatta (o annulla) una voce di oggi. Una nota di teoria finita segna come studiati anche i
// suoi argomenti nel Programma: item.program ricorda com'erano, per poterlo annullare.
export async function setItemDone(state, id, done) {
  const field = state.planDay.items.some((i) => i.id === id) ? 'items' : 'extras'
  const list = state.planDay[field] || []
  const item = list.find((i) => i.id === id)
  if (!item || item.done === done) return
  const topics = [...state.links.values()].flatMap((l) => l.items)
  // Annullando, prima gli argomenti tornano com'erano: da loro dipende quanto dura la nota
  const back = done
    ? []
    : (item.program || [])
        .map(({ id: topicId, ...before }) => [topics.find((t) => t.id === topicId), before])
        .filter(([t]) => t?.status === 'studied')
  await patchTopics(back)
  followProgram(state.notes, state.links)
  const patches = state.notes
    // Il ripasso finale elenca le note ma non ne cambia l'avanzamento
    .filter((n) => item.type !== 'finale' && item.note_ids.includes(n.id))
    .map((n) => [n, progressPatch(n, item, state.today, done)])
  const after = state.notes.map((n) => ({ ...n, ...patches.find(([note]) => note === n)?.[1] }))
  const marked = done && item.type === 'teoria' ? after.filter((n) => item.note_ids.includes(n.id) && n.finished_on) : []
  const changes = marked.flatMap((n) => itemsToMark(n, after, state.links)).map((t) => [t, { status: 'studied', completion_pct: null }])
  const next = { ...item, done }
  delete next.program
  if (changes.length) {
    next.program = changes.map(([t]) => ({ id: t.id, status: t.status, completion_pct: t.completion_pct }))
  }
  state.planDay = await updatePlanDay(state.planDay.id, { [field]: list.map((i) => (i === item ? next : i)) })
  await patchTopics(changes)
  // Gli argomenti si salvano con il loro stato di adesso: un cambio fatto dal piano non va riletto
  followProgram(state.notes, state.links)
  for (const [note, patch] of patches) {
    Object.assign(note, await updatePlanNote(note.id, { ...patch, ...(note.program ? { topics: note.program } : {}) }))
  }
  if (!back.length && !changes.length) return
  for (const note of state.notes) {
    const level = levelFromProgram(state.links.get(note.id))
    if (level !== null && level !== note.program_level) await patchNotes(state, [note.id], { program_level: level })
  }
}

async function patchTopics(changes) {
  for (const [topic, patch] of changes) {
    await updateItem(topic.id, patch)
    Object.assign(topic, patch)
  }
}

// Voto di una simulazione. Gli argomenti andati male tornano nel piano; correggendo il voto
// contano solo quelli aggiunti.
export async function saveResult(state, simulation, { score, max, weak }) {
  const before = simulation.result?.day >= simulation.finished_on ? simulation.result.weak : []
  const notes = state.notes.filter((n) => n.subject_id === simulation.subject_id)
  for (const { ids, patch } of weakPatches(notes, weak.filter((id) => !before.includes(id)))) {
    await patchNotes(state, ids, patch)
  }
  await patchNotes(state, [simulation.id], { result: { score, max, weak, day: state.today } })
}
