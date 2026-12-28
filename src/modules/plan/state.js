import {
  fixPlanDay,
  listPlanDays,
  listPlanNotes,
  listSessionMinutes,
  savePlanDrafts,
  updateItem,
  updatePlanDay,
  updatePlanNote,
  updatePlanNotes,
} from '../../services/database.js'
import { shiftISO, todayISO } from '../../utils/daily.js'
import { realHours, shareMinutes, shortenDay, studyPaces, toSaved, withPace } from '../../utils/pace.js'
import {
  afterItems,
  buildPlan,
  extraPlan,
  minutesLeft,
  PIN_MINUTES,
  planExams,
  planWithMoreTime,
  progressPatch,
  reviewPatch,
  weakPatches,
} from '../../utils/plan.js'
import {
  followProgram,
  isOutdated,
  itemsToMark,
  levelFromProgram,
  levelPatch,
  programLinks,
  programPlaces,
  topicsPatch,
} from '../../utils/plan-program.js'

// Stato del piano e salvataggi: li usano la pagina Piano e il riquadro della Home

// Studio in più al giorno provato nel riepilogo quando non entra tutto
const EXTRA_MINUTES = [60, 120]
// Giorni successivi salvati come bozza: li leggono i widget prima che si apra il sito
const DRAFT_DAYS = 7
// Giorni passati da cui si ricava il ritmo di studio
const PACE_DAYS = 60
// Giorni passati da cui si ricavano le ore vere: pochi, così il piano segue le abitudini di adesso
const HOURS_DAYS = 14

export const nowMinutes = () => {
  const d = new Date()
  return Math.ceil((d.getHours() * 60 + d.getMinutes()) / 5) * 5
}

// data: { today, notes, exams, subjects (Map), schedule, items, programNotes, planDay }.
// La prima volta che si apre il sito il piano di oggi si fissa: poi cambia solo a richiesta.
export async function openPlan({ items, programNotes, planDay, ...data }) {
  // Il ritmo viene dai giorni passati, così resta fermo per tutta la giornata
  const since = shiftISO(data.today, -HOURS_DAYS)
  const [past, sessions] = await Promise.all([
    listPlanDays(shiftISO(data.today, -PACE_DAYS), data.today),
    listSessionMinutes(since),
  ])
  const paces = studyPaces(past)
  const hours = realHours(past.filter((d) => d.day >= since), data.schedule.studyMinutesOn, sessions)
  const notes = data.notes.map((n) => withPace(n, paces))
  const state = {
    ...data,
    paces,
    hours,
    notes,
    links: programLinks(notes, items, programNotes),
    places: programPlaces(items),
    planDay: planDay?.draft ? null : planDay,
    rest: null,
    moreTime: [],
  }
  await syncProgram(state)
  if (state.schedule.isHoliday(state.today)) {
    await clearToday(state, planDay)
    computeRest(state)
    return state
  }
  // Il piano di oggi si rifà da adesso se un suo argomento è cambiato nel Programma o se oggi non è
  // più vacanza (vedi clearToday)
  const cleared = state.planDay && !state.planDay.extras && state.planDay.items.every((i) => i.done)
  if (cleared || state.planDay?.items.some((i) => isOutdated(i, state.notes))) {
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

// Oggi è vacanza: restano solo le voci già fatte. Senza extra (null) il giorno si riconosce e, se la
// vacanza si toglie, si rifà.
async function clearToday(state, row) {
  const isOpen = (i) => !i.done
  if (row?.items.some(isOpen) || row?.extras?.some(isOpen)) {
    const extras = (row.extras || []).filter((i) => i.done)
    row = await updatePlanDay(row.id, { items: row.items.filter((i) => i.done), extras: extras.length ? extras : null })
  }
  state.planDay = row?.draft ? null : row
}

// Legge di nuovo le note dal database, con il ritmo di questo piano
export async function reloadNotes(state) {
  state.notes = (await listPlanNotes()).map((n) => withPace(n, state.paces))
}

// Salva una nota sola; `patch` ha i minuti al ritmo di chi studia, come le note in memoria
export async function saveNote(state, note, patch) {
  Object.assign(note, withPace(await updatePlanNote(note.id, toSaved(patch, note.pace)), state.paces))
}

// Stessa modifica per più note: minutes_done può essere solo 0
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
    if (patch) await saveNote(state, note, patch)
  }
  followProgram(state.notes, state.links)
}

// Ore su cui conta il piano: oggi tutte quelle dell'Orario, nei giorni dopo quelle che si studiano
// davvero. Quello che resta fuori va negli extra.
const plannedBlocks = (state) => (day) => {
  const blocks = state.schedule.blocksOn(day)
  return day > state.today && state.hours ? shortenDay(blocks, state.hours.share) : blocks
}

// Voci di oggi da `from` (minuti) in poi; quelle già fatte restano dove sono
function todayItems(state, done, from) {
  const plan = buildPlan({
    notes: state.notes,
    exams: planExams(state.exams, state.today),
    blocksOn: plannedBlocks(state),
    from: state.today,
    fromMinutes: Math.max(from, ...done.map((i) => i.end)),
  })
  const items = plan.days[0]?.items || []
  return [...done, ...items.map((i) => ({ ...i, id: crypto.randomUUID(), done: false }))]
}

// Rifà il piano di oggi da adesso, tenendo le voci già fatte
export async function recomputeToday(state) {
  if (state.schedule.isHoliday(state.today)) {
    await clearToday(state, state.planDay)
    return computeRest(state)
  }
  followProgram(state.notes, state.links)
  const next = todayItems(state, (state.planDay?.items || []).filter((i) => i.done), nowMinutes())
  // Restano anche le voci aggiunte a mano che non hanno trovato posto fra le ore di oggi
  const isPlanned = (i) => next.some((x) => !x.done && x.note_ids.includes(i.note_ids[0]))
  const kept = (state.planDay?.extras || []).filter((i) => i.done || (i.added && !isPlanned(i)))
  if (state.planDay) state.planDay = await updatePlanDay(state.planDay.id, { items: next })
  else if (next.length) state.planDay = await fixPlanDay(state.today, next, null)
  computeRest(state)
  if (state.planDay) await fixExtras(state, kept)
}

// Calcola e salva gli extra di oggi, tenendo quelli già fatti o aggiunti a mano
async function fixExtras(state, kept) {
  const open = extrasByDay(state, kept).get(state.today) || []
  const extras = [...kept, ...open.map((i) => ({ ...i, id: crypto.randomUUID(), done: false }))]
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
    blocksOn: plannedBlocks(state),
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
    // Ripasso finale e carte mescolate elencano le note ma non ne cambiano l'avanzamento
    .filter((n) => item.type !== 'finale' && item.note_ids.includes(n.id))
    .map((n) => [n, progressPatch(n, item, state.today, done)])
  const after = state.notes.map((n) => ({ ...n, ...patches.find(([note]) => note === n)?.[1] }))
  const marked = done && item.type === 'teoria' ? after.filter((n) => item.note_ids.includes(n.id) && n.finished_on) : []
  const changes = marked.flatMap((n) => itemsToMark(n, after, state.links)).map((t) => [t, { status: 'studied', completion_pct: null }])
  const next = { ...item, done }
  delete next.program
  // Un ripasso ricorda com'erano gli argomenti, per annullarlo o cambiare com'è andato
  delete next.before
  delete next.ratings
  if (done && (item.type === 'ripasso' || item.type === 'rifai')) {
    next.before = Object.fromEntries(patches.map(([n]) => [n.id, { reviews_done: n.reviews_done, review_on: n.review_on }]))
    next.ratings = Object.fromEntries(patches.map(([n]) => [n.id, 'bene']))
  }
  if (changes.length) {
    next.program = changes.map(([t]) => ({ id: t.id, status: t.status, completion_pct: t.completion_pct }))
  }
  state.planDay = await updatePlanDay(state.planDay.id, { [field]: list.map((i) => (i === item ? next : i)) })
  await patchTopics(changes)
  // Gli argomenti si salvano con il loro stato di adesso: un cambio fatto dal piano non va riletto
  followProgram(state.notes, state.links)
  for (const [note, patch] of patches) {
    await saveNote(state, note, { ...patch, ...(note.program ? { topics: note.program } : {}) })
  }
  if (!back.length && !changes.length) return
  for (const note of state.notes) {
    const level = levelFromProgram(state.links.get(note.id))
    if (level !== null && level !== note.program_level) await patchNotes(state, [note.id], { program_level: level })
  }
}

// Com'è andato il ripasso di un argomento (REVIEW_RATINGS): decide quando torna. Segna fatta la voce, se non lo era.
export async function rateReview(state, id, noteId, rating) {
  await setItemDone(state, id, true)
  const { items } = state.planDay
  const item = items.find((i) => i.id === id)
  const note = state.notes.find((n) => n.id === noteId)
  const before = item?.before?.[noteId]
  if (!note || !before) return
  const next = { ...item, ratings: { ...item.ratings, [noteId]: rating } }
  state.planDay = await updatePlanDay(state.planDay.id, { items: items.map((i) => (i === item ? next : i)) })
  await saveNote(state, note, reviewPatch({ ...note, ...before }, state.today, rating))
}

// Aggiunge alle voci di oggi i minuti veri di una sessione che ha seguito il Piano (ids: le sue voci).
// Se nessuna è stata finita restano sulla prima, e contano quando si finirà.
export async function addRealMinutes(state, ids, minutes) {
  const fields = ['items', 'extras']
  const own = fields.flatMap((f) => state.planDay?.[f] || []).filter((i) => ids.includes(i.id))
  if (!own.length || !minutes) return
  const done = own.filter((i) => i.done)
  const times = shareMinutes(done.length ? done : own.slice(0, 1), minutes, state.paces)
  const patch = {}
  for (const f of fields) {
    const list = state.planDay[f]
    if (list?.some((i) => times.has(i.id))) patch[f] = list.map((i) => ({ ...i, ...times.get(i.id) }))
  }
  state.planDay = await updatePlanDay(state.planDay.id, patch)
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

// Sposta una voce in un altro giorno (day) oppure soltanto via da oggi (day nullo): il piano rimette a
// posto il resto. Restituisce com'erano le note, per annullare; le carte mescolate si tolgono e basta.
export async function moveItem(state, item, day) {
  if (item.type === 'mescolate') {
    state.planDay = await updatePlanDay(state.planDay.id, { items: state.planDay.items.filter((i) => i.id !== item.id) })
    return null
  }
  const from = day || shiftISO(state.today, 1)
  const isReview = item.type === 'ripasso' || item.type === 'rifai'
  const patch = isReview ? { review_on: from } : { plan_from: from, plan_pin: Boolean(day) }
  const before = state.notes
    .filter((n) => item.note_ids.includes(n.id))
    .map((n) => [n.id, Object.fromEntries(Object.keys(patch).map((key) => [key, n[key]]))])
  await patchNotes(state, item.note_ids, patch)
  if (item.id || day === state.today) await recomputeToday(state)
  return before
}

export async function undoMove(state, before) {
  for (const [id, patch] of before) await patchNotes(state, [id], patch)
  const ids = before.map(([id]) => id)
  if (state.planDay?.extras) {
    state.planDay.extras = state.planDay.extras.filter((i) => i.done || !i.added || !ids.includes(i.note_ids[0]))
  }
  await recomputeToday(state)
}

// Mette una nota nel piano di oggi, da adesso. Se le ore di studio sono finite sta fra le cose in più.
export async function addToToday(state, note) {
  const type = note.kind
  const before = await moveItem(state, { type, note_ids: [note.id] }, state.today)
  const isOpen = (i) => !i.done && i.type === type && i.note_ids[0] === note.id
  if (state.planDay?.items.some(isOpen)) return before
  const minutes = Math.min(PIN_MINUTES, minutesLeft(note))
  const added = { id: crypto.randomUUID(), type, subject_id: note.subject_id, note_ids: [note.id], start: 0, end: minutes, done: false, added: true }
  if (!state.planDay) state.planDay = await fixPlanDay(state.today, [], null)
  const others = (state.planDay.extras || []).filter((i) => !isOpen(i))
  state.planDay = await updatePlanDay(state.planDay.id, { extras: [added, ...others] })
  return before
}
