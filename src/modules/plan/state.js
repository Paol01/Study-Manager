import {
  addStudySession,
  deleteStudySession,
  fixPlanDay,
  getPlanDay,
  listPlanDays,
  listPlanNotes,
  listSessionTimes,
  savePlanDrafts,
  updateItem,
  updatePlanDay,
  updatePlanNote,
  updatePlanNotes,
  updateStudySession,
} from '../../services/database.js'
import { shiftISO, todayISO } from '../../utils/daily.js'
import { realHours, shareMinutes, shortenDay, studyPaces, toSaved, withPace } from '../../utils/pace.js'
import {
  afterItems,
  buildPlan,
  extraPlan,
  goalLimits,
  isPhase,
  minutesLeft,
  noteFor,
  noteMinutes,
  NOT_MOVED,
  PIN_MINUTES,
  pinTopics,
  planExams,
  planWithMoreTime,
  progressPatch,
  reviewPatch,
  weakPatches,
} from '../../utils/plan.js'
import { byLesson, withCover } from '../../utils/plan-lessons.js'
import { blocksOf, chosenTopics, coveredParts, donePatch, expectedMinutes, freeEnd, openTopics, partsBefore, partsOf, spanOf, STUDY_KINDS, undoneParts, wasParts } from '../../utils/plan-done.js'
import {
  followProgram,
  isOutdated,
  levelFromProgram,
  levelPatch,
  markPhase,
  phaseChanges,
  practiceChanges,
  programLinks,
  programPlaces,
  topicsPatch,
} from '../../utils/plan-program.js'
import { afterTimed, aroundTimed, besideTimed, freeBlocks, isTimed, openTimed } from '../../utils/plan-timed.js'
import { daySessions, itemMinutes, offTimer, studyMinutes, subjectMinutes } from '../../utils/study-time.js'
import { ACTIVITY_OF_TYPE } from './format.js'
import { titleOf } from './program-links.js'

// Stato del piano e salvataggi: li usano la pagina Piano e il riquadro della Home

// Studio in più al giorno provato nel riepilogo quando non entra tutto
const EXTRA_MINUTES = [60, 120]
// Giorni successivi salvati come bozza: li leggono i widget prima che si apra il sito
const DRAFT_DAYS = 7
// Giorni passati da cui si ricava il ritmo di studio
const PACE_DAYS = 60
// Giorni passati che contano nei minuti studiati per ogni esame
const STUDY_DAYS = 120
// Giorni passati da cui si ricavano le ore vere: pochi, così il piano segue le abitudini di adesso
const HOURS_DAYS = 14
// Giorni passati in cui si può ancora correggere quello che si è fatto
export const EDIT_DAYS = 7
// Una voce spuntata almeno questi minuti prima della sua fine riordina il resto di oggi
const EARLY_MINUTES = 10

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
    listPlanDays(shiftISO(data.today, -STUDY_DAYS), data.today),
    listSessionTimes(shiftISO(data.today, -STUDY_DAYS)),
  ])
  const paces = studyPaces(past.filter((d) => d.day >= shiftISO(data.today, -PACE_DAYS)))
  const hours = realHours(past.filter((d) => d.day >= since), data.schedule.studyMinutesOn, studyMinutes(sessions, past))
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
    sessions,
    past: past.filter((d) => d.day >= shiftISO(data.today, -EDIT_DAYS)),
    older: past.filter((d) => d.day < shiftISO(data.today, -EDIT_DAYS)),
    // Voci passate e non spuntate, tolte da oggi rifacendo il piano
    dropped: [],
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

// Livelli delle note secondo il Programma
async function syncLevels(state) {
  const groups = new Map()
  for (const note of state.notes) {
    const patch = levelPatch(note, levelFromProgram(state.links.get(note.id)))
    if (!patch) continue
    const key = JSON.stringify(patch)
    groups.set(key, { patch, ids: [...(groups.get(key)?.ids || []), note.id] })
  }
  for (const { ids, patch } of groups.values()) await patchNotes(state, ids, patch)
  followProgram(state.notes, state.links)
}

// Porta nel piano quello che è cambiato nel Programma: livelli delle note e stato degli argomenti
async function syncProgram(state) {
  await syncLevels(state)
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

// Le voci di un giorno divise per lezione, con il nome che hanno nelle pagine (label), per i widget
// timed: le voci con un orario scelto a mano, che dividono il giorno.
function lessonItems(state, items, timed = []) {
  return blocksOf(aroundTimed(items, timed).flatMap((part) => byLesson(part, state.places)))
    .flatMap((b) => b.map((i) => ({ ...i, label: titleOf(state, b) })))
    .sort((a, b) => a.start - b.start)
}

// Voci di oggi da `from` (minuti) in poi; quelle già fatte e quelle con un orario scelto a mano (timed)
// restano dove sono
function todayItems(state, done, from, timed = []) {
  const blocks = plannedBlocks(state)
  const plan = buildPlan({
    notes: besideTimed(state.notes, timed, state.today),
    exams: planExams(state.exams, state.today),
    blocksOn: (day) => (day === state.today ? freeBlocks(blocks(day), timed) : blocks(day)),
    from: state.today,
    fromMinutes: from,
  })
  const items = lessonItems(state, plan.days[0]?.items || [], timed).map((i) => ({ ...i, id: crypto.randomUUID(), done: false }))
  const named = blocksOf(timed).flatMap((b) => b.map((i) => ({ ...i, label: titleOf(state, b) })))
  return [...done, ...[...items, ...named].sort((a, b) => a.start - b.start)]
}

// Una voce già fatta non può finire più tardi di adesso, così il suo posto torna libero. Se era già
// cominciata finisce adesso (minutes: la durata prevista, per annullarla), altrimenti si sposta indietro.
function settle(done, now) {
  let end = now
  return done
    .toSorted((a, b) => b.end - a.end)
    .map((item) => {
      if (item.end <= now) return item
      const length = item.end - item.start
      if (now - item.start >= Math.max(EARLY_MINUTES, length / 3)) return { ...item, end: now, minutes: item.minutes || length }
      const start = Math.max(0, end - length)
      end = start
      return { ...item, start, end: start + length }
    })
    .sort((a, b) => a.start - b.start)
}

// Voci di studio già passate, non spuntate, che il nuovo piano toglie da oggi: la pagina chiede se erano fatte
function droppedItems(state, now) {
  const items = state.planDay?.items || []
  const recorded = new Set(items.filter((i) => i.manual || (isTimed(i) && i.end > now)).map((i) => i.note_ids[0]))
  const isOpen = (item) => {
    const note = noteFor(state.notes, item)
    if (!note || !minutesLeft(note)) return false
    const open = openTopics(note)
    return !item.topics?.length || item.topics.some((t) => open.some((o) => o.title === t.title))
  }
  // Di una nota corretta a mano si è già detto cosa si è fatto, di una con un orario quando si farà
  const passed = items.filter((i) => !i.done && i.end <= now && STUDY_KINDS.has(i.type) && !recorded.has(i.note_ids[0]))
  return [...state.dropped, ...passed].filter(isOpen)
}

// Rifà il piano di oggi da adesso, tenendo le voci già fatte e quelle con un orario scelto a mano
export async function recomputeToday(state) {
  if (state.schedule.isHoliday(state.today)) {
    await clearToday(state, state.planDay)
    return computeRest(state)
  }
  followProgram(state.notes, state.links)
  const now = nowMinutes()
  state.dropped = droppedItems(state, now)
  const next = todayItems(state, settle((state.planDay?.items || []).filter((i) => i.done), now), now, openTimed(state.planDay?.items || [], state.notes, now))
  // Restano anche le voci aggiunte a mano che non hanno trovato posto fra le ore di oggi
  const isPlanned = (i) => {
    const same = next.filter((x) => !x.done && x.note_ids.includes(i.note_ids[0]))
    // Di argomenti scelti uno per uno devono esserci tutti
    return same.length > 0 && (i.topics || []).every((t) => same.some((x) => x.topics?.some((y) => y.title === t.title)))
  }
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
  const items = state.planDay?.items || []
  const open = items.filter((i) => !i.done && !isTimed(i))
  const fixed = today.filter((i) => !i.done)
  const days = [{ day: state.today, items: [...open, ...fixed] }, ...state.rest.days]
  const extras = extraPlan({
    notes: afterTimed(state.notes, items, state.today),
    exams: planExams(state.exams, state.today),
    days,
    blocksOn: state.schedule.blocksOn,
  })
  return new Map([...extras].map(([day, items]) => [day, items.map(withCover)]))
}

// Minuti che mancano a una nota, con le sue fasi, per arrivare all'obiettivo scelto per la materia
export const goalLeft = (state, note) =>
  [note, ...(note.phases || [])].reduce((tot, n) => tot + (state.limits.get(n) ?? minutesLeft(n)), 0)

export function computeRest(state) {
  // Le note possono essere state rilette o spuntate: gli argomenti si ricavano di nuovo
  followProgram(state.notes, state.links)
  const items = state.planDay?.items || []
  const options = {
    notes: afterItems(afterTimed(state.notes, items, state.today), items.filter((i) => !isTimed(i)), state.today),
    exams: planExams(state.exams, state.today),
    blocksOn: plannedBlocks(state),
    from: shiftISO(state.today, 1),
  }
  state.rest = buildPlan(options)
  state.rest.days = state.rest.days.map((d) => ({ ...d, items: lessonItems(state, d.items) }))
  // Se non entra tutto, dice quanto servirebbe studiare in più
  state.moreTime = state.rest.share < 100 ? EXTRA_MINUTES.map((m) => planWithMoreTime(options, m)) : []
  state.extras = extrasByDay(state, state.planDay?.extras || [])
  state.limits = goalLimits(state.notes, options.exams).limits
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

// Segna fatta (o annulla) una voce di oggi
export async function setItemDone(state, id, done) {
  const field = state.planDay.items.some((i) => i.id === id) ? 'items' : 'extras'
  const list = state.planDay[field] || []
  const item = list.find((i) => i.id === id)
  if (!item || item.done === done) return
  // Una voce inserita a mano esiste solo perché è stata fatta: togliere la spunta la elimina
  if (item.manual) return removeDone(state, state.today, id)
  await applyItem(state, item, done, state.today, async (next) => {
    state.planDay = await updatePlanDay(state.planDay.id, { [field]: list.map((i) => (i === item ? next : i)) })
  })
}

// Spunta dalle pagine (ids: più di una solo per le voci segnate insieme): se la voce è finita prima del previsto il resto di oggi si riordina da adesso.
// Con altre voci già passate e non spuntate si aspetta: potrebbero essere fatte, e sparirebbero.
export async function tickItem(state, ids, done) {
  const manual = state.planDay.items.some((i) => ids.includes(i.id) && i.manual)
  for (const id of ids) await setItemDone(state, id, done)
  if (manual) await recomputeToday(state)
  else if (done) await reorderToday(state)
}

export async function reorderToday(state) {
  const now = nowMinutes()
  const items = state.planDay?.items || []
  const isEarly = items.some((i) => i.done && i.end > now + EARLY_MINUTES)
  if (isEarly && !items.some((i) => !i.done && i.end <= now)) await recomputeToday(state)
}

// Effetti di una voce fatta (o annullata) su note e Programma. Ogni fase finita fa avanzare lo stato dei
// suoi argomenti nel Programma: item.program ricorda com'erano, per poterlo annullare.
// saveRow salva la voce nel suo giorno.
async function applyItem(state, item, done, day, saveRow) {
  // Annullando, prima gli argomenti tornano com'erano: da loro dipende quanto dura la nota
  const back = done ? [] : topicsBack(state, item)
  // Una lezione può prendere argomenti in mezzo alla nota: contano quelli, non solo i minuti
  followProgram(state.notes, state.links)
  if (isPhase(item.type)) return applyPhase(state, item, done, day, saveRow)
  const covered = item.cover ? state.notes.find((n) => n.id === item.note_ids[0] && n.program) : null
  const parts = covered && (done ? coveredParts(covered, item) : partsBefore(covered, item))
  const was = covered && done ? wasParts(covered, item) : null
  const full = covered ? noteMinutes(covered) : 0
  await patchTopics(back)
  const level = back.length && covered ? levelPatch(covered, levelFromProgram(state.links.get(covered.id))) : null
  Object.assign(covered || {}, level)
  followProgram(state.notes, state.links)
  const patches = state.notes
    // Ripasso finale e carte mescolate elencano le note ma non ne cambiano l'avanzamento
    .filter((n) => item.type !== 'finale' && item.note_ids.includes(n.id))
    .map((n) => [n, n === covered ? { ...level, ...donePatch(n, parts, { day, full, done }) } : progressPatch(n, item, day, done)])
  const after = state.notes.map((n) => ({ ...n, ...patches.find(([note]) => note === n)?.[1] }))
  const changes = !done
    ? []
    : covered
      ? phaseChanges(covered, 'teoria', item.cover.map(([id]) => id).filter((id) => parts.get(id) >= 1), after, state.links)
      : STUDY_KINDS.has(item.type)
        ? practiceChanges(after.find((n) => n.id === item.note_ids[0]) || {}, after, state.links, item.next)
        : []
  const next = { ...item, done }
  delete next.program
  delete next.was
  if (was) next.was = was
  // Una voce accorciata da settle() torna alla durata prevista
  if (!done && item.minutes) {
    next.end = item.start + item.minutes
    delete next.minutes
  }
  // Un ripasso ricorda com'erano gli argomenti, per annullarlo o cambiare com'è andato
  delete next.before
  delete next.ratings
  if (done && (item.type === 'ripasso' || item.type === 'rifai')) {
    next.before = Object.fromEntries(patches.map(([n]) => [n.id, { reviews_done: n.reviews_done, review_on: n.review_on }]))
    next.ratings = Object.fromEntries(patches.map(([n]) => [n.id, 'bene']))
  }
  if (changes.length) next.program = changes.map(([t, status]) => topicBefore(t, status))
  await saveRow(next)
  await patchTopics(changes.map(toStatus))
  // Gli argomenti si salvano con il loro stato di adesso: un cambio fatto dal piano non va riletto. Quelli
  // passati alla fase dopo non hanno più minuti da riscrivere, quindi l'avanzamento si conta di nuovo.
  if (back.length || changes.length) await syncLevels(state)
  for (const [note, before] of patches) {
    const patch = note === covered && changes.length ? donePatch(note, parts, { day, full, done }) : before
    await saveNote(state, note, { ...patch, ...(note.program ? { topics: inOrder(note.program, patch.topics) } : {}) })
  }
  followProgram(state.notes, state.links)
}

// Argomenti finiti da una voce di ripasso della teoria o di memorizzazione
const phaseTopics = (item) =>
  item.cover ? [...new Set(item.cover.filter(([, upto]) => upto >= 1).map(([id]) => id))] : (item.topics || []).map((t) => t.id).filter(Boolean)

const marksOf = (note, ids) => note.program.filter((t) => ids.includes(t.id)).map(({ id, re, memo, up }) => [id, { re, memo, up }])

// Cambi nel Programma dopo una fase della teoria. Se il capitolo non ha altri esercizi va subito avanti.
function changesAfter(state, note, type, ids, next) {
  const marked = { ...note, program: markPhase(note, type, ids, state.today) }
  const notes = state.notes.map((n) => (n === note ? marked : n))
  const own = phaseChanges(note, type, ids, notes, state.links)
  return [...new Map([...own, ...(type === 'rivedi' ? practiceChanges(marked, notes, state.links, next) : [])])]
}

// Una voce di ripasso della teoria o di memorizzazione, fatta o annullata. Quello che lo stato nel
// Programma non dice resta scritto negli argomenti della nota (markPhase); marks: com'erano prima.
async function applyPhase(state, item, done, day, saveRow) {
  const note = state.notes.find((n) => n.id === item.note_ids[0])
  const next = { ...item, done }
  for (const key of ['program', 'marks', 'known', 'started']) delete next[key]
  if (!note?.program) return saveRow(next)
  if (!done) {
    await saveRow(next)
    return undoPhase(state, note, item)
  }
  const ids = phaseTopics(item)
  const changes = changesAfter(state, note, item.type, ids, item.next)
  next.marks = marksOf(note, ids)
  if (changes.length) next.program = changes.map(([t, status]) => topicBefore(t, status))
  if (startsReviews(note, item.type, ids)) next.started = true
  await saveRow(next)
  await patchTopics(changes.map(toStatus))
  await savePhase(state, note, item.type, ids, day, next.started)
}

// Le carte appena memorizzate cominciano i loro ripassi, se la nota non li aveva già
const startsReviews = (note, type, ids) =>
  type === 'memorizza' && note.cards > 0 && !note.finished_on && note.program.every((t) => t.known || t.step >= 3 || ids.includes(t.id))

async function savePhase(state, note, type, ids, day, started, known = false) {
  note.topics = markPhase(note, type, ids, day, known)
  await syncLevels(state)
  await saveNote(state, note, { ...NOT_MOVED, topics: note.program, ...(started ? { finished_on: day, reviews_done: 1, review_on: null } : {}) })
  followProgram(state.notes, state.links)
}

async function undoPhase(state, note, item) {
  await patchTopics(topicsBack(state, item))
  const marks = new Map(item.marks || [])
  note.topics = note.program.map((t) => (marks.has(t.id) ? { ...t, re: undefined, memo: undefined, up: undefined, ...marks.get(t.id), step: undefined } : t))
  if (item.started) Object.assign(note, { finished_on: null })
  await syncLevels(state)
  await saveNote(state, note, { topics: note.program, ...(item.started ? { finished_on: null, reviews_done: 0, review_on: null } : {}) })
  followProgram(state.notes, state.links)
}

// Risposta a «La sai bene?» dopo la memorizzazione: sì = Padroneggiato, no = torna domani
export async function rateMemo(state, day, id, known) {
  const row = dayRow(state, day)
  const field = row.items.some((i) => i.id === id) ? 'items' : 'extras'
  const item = row[field].find((i) => i.id === id)
  const note = state.notes.find((n) => n.id === item.note_ids[0])
  if (!note?.program) return
  const ids = phaseTopics(item)
  const status = known ? 'mastered' : 'to_consolidate'
  const other = known ? 'to_consolidate' : 'mastered'
  const before = new Map((item.program || []).map((b) => [b.id, b]))
  // Un argomento già padroneggiato prima di questa voce resta com'era
  const topics = (state.links.get(note.id)?.items || []).filter((t) => ids.includes(t.id) && t.status === other && (known || before.has(t.id)))
  for (const t of topics) before.set(t.id, { ...topicBefore(t), ...before.get(t.id), to: status })
  const next = { ...item, known, ...(before.size ? { program: [...before.values()] } : {}) }
  await saveRow(state, day, row, { [field]: row[field].map((i) => (i === item ? next : i)) })
  await patchTopics(topics.map((t) => toStatus([t, status])))
  await savePhase(state, note, item.type, ids, day, false, known)
}

// Gli argomenti con il loro stato di adesso, nell'ordine salvato da donePatch()
function inOrder(program, saved) {
  if (!saved) return program
  const at = new Map(saved.map((t, i) => [t.id, i]))
  return [...program].sort((a, b) => at.get(a.id) - at.get(b.id))
}

const toStatus = ([topic, status]) => [topic, { status, completion_pct: null }]
// Com'era un argomento prima di una voce; to: lo stato che gli ha dato (se manca, «Studiato»)
const topicBefore = ({ id, status, completion_pct }, to = 'studied') => ({ id, status, completion_pct, ...(to === 'studied' ? {} : { to }) })

// Argomenti del Programma a cui una voce ha cambiato stato, con quello di prima. Quelli cambiati dopo restano.
function topicsBack(state, item) {
  const topics = [...state.links.values()].flatMap((l) => l.items)
  return (item.program || [])
    .map(({ id, to = 'studied', ...before }) => [topics.find((t) => t.id === id), before, to])
    .filter(([t, , to]) => t?.status === to)
}

/* --- Quello che si è fatto davvero, inserito o corretto a mano --- */

// Voci di un giorno: oggi o uno dei giorni passati (state.past)
export const dayRow = (state, day) => (day === state.today ? state.planDay : state.past.find((d) => d.day === day))

// Minuti studiati in un giorno (oggi o uno di quelli passati), contando anche il timer
export function studiedOn(state, day) {
  const row = dayRow(state, day)
  return studyMinutes(state.sessions, row ? [{ ...row, day }] : []).get(day) || 0
}

// Minuti studiati per una materia, fra Piano e timer. Quelli segnati prima di STUDY_DAYS restano nelle note.
// Restituisce { total, today }: tutti i minuti e quelli di oggi.
export function studiedFor(state, subjectId) {
  const today = state.planDay ? [{ ...state.planDay, day: state.today }] : []
  const days = [...state.older, ...state.past, ...today]
  const inNotes = state.notes.reduce((tot, n) => tot + (n.subject_id === subjectId && n.kind === 'teoria' ? n.minutes_done : 0), 0)
  return {
    total: Math.max(subjectMinutes(state.sessions, days, subjectId), inNotes),
    today: subjectMinutes(daySessions(state.sessions, state.today), today, subjectId),
  }
}

// Riga di un giorno da modificare. Una bozza passata non è mai stata un piano vero: riparte vuota.
async function openRow(state, day) {
  if (day === state.today && state.planDay) return state.planDay
  const row = await getPlanDay(day)
  return row && !row.draft ? row : fixPlanDay(day, [], null)
}

async function saveRow(state, day, row, patch) {
  const saved = await updatePlanDay(row.id, patch)
  if (day === state.today) state.planDay = saved
  else state.past = [...state.past.filter((d) => d.day !== day), saved]
}

// Porta una nota agli argomenti fatti di `parts` (Map chiave → parte, 0-1), dopo un cambio nel Programma
async function saveParts(state, note, parts, options) {
  const level = levelPatch(note, levelFromProgram(state.links.get(note.id)))
  Object.assign(note, level)
  followProgram(state.notes, state.links)
  await saveNote(state, note, { ...level, ...donePatch(note, parts, options) })
  await syncProgram(state)
}

// Dove mettere una cosa fatta di cui non si sa l'ora: oggi nell'ultimo posto libero prima di adesso,
// nei giorni passati dopo le altre
function freeTime(state, day, items, minutes) {
  const last = Math.max(9 * 60, ...items.filter((i) => i.done).map((i) => i.end))
  const end = freeEnd(items, minutes, day === state.today ? nowMinutes() : Math.min(24 * 60, last + minutes))
  const start = Math.max(0, end - minutes)
  return { start, end: start + minutes }
}

// Scrive in un giorno quello che si è fatto di una nota: gli argomenti `keys` in `minutes` minuti veri.
// Gli argomenti avanzano nel Programma come con una voce del piano. note può essere una fase (noteFor). start ed end: a che ora, se si sa; possono
// contenere delle pause, e allora la voce ricorda anche i minuti studiati (studied). guess: l'orario è solo
// un posto libero, non quando si è studiato davvero. planned: i minuti sono quelli previsti, non quelli veri.
// statuses: lo stato scelto per gli argomenti (id → stato) al posto di quello della loro fase; session: la sessione da cui viene la voce;
// group: lo stesso per le voci aggiunte insieme, che si mostrano come una sola.
async function recordDone(state, day, { note: chosen, keys, minutes, start, end, guess = start === undefined, planned = false, statuses = {}, session, group }) {
  // Il salvataggio prima di questo può aver rifatto le fasi della nota
  const type = chosen.kind
  const note = noteFor(state.notes, { type, note_ids: [chosen.id] })
  const own = state.notes.find((n) => n.id === chosen.id)
  const topics = chosenTopics(note, keys, statuses)
  const ids = topics.map((t) => t.id).filter(Boolean)
  const base = planned ? null : expectedMinutes(note, keys)
  const parts = partsOf(note, topics)
  const full = noteMinutes(note)
  const phase = isPhase(type)
  const changed = new Map(phase ? changesAfter(state, own, type, ids) : own.program ? phaseChanges(own, type, ids, state.notes, state.links) : [])
  if (!phase && !own.program) {
    const after = { ...own, ...donePatch(own, parts, { day, full, done: true }) }
    for (const [t, status] of practiceChanges(after, state.notes.map((n) => (n === own ? after : n)), state.links)) changed.set(t, status)
  }
  for (const t of state.links.get(own.id)?.items || []) if (ids.includes(t.id) && statuses[t.id]) changed.set(t, statuses[t.id])
  const changes = [...changed].filter(([t, status]) => t.status !== status)
  const row = await openRow(state, day)
  const time = start === undefined ? freeTime(state, day, row.items, minutes) : { start, end }
  const entry = {
    id: crypto.randomUUID(),
    type: note.kind,
    subject_id: note.subject_id,
    note_ids: [note.id],
    ...time,
    ...(minutes < time.end - time.start ? { studied: minutes } : {}),
    done: true,
    manual: true,
    ...(guess ? { guess } : {}),
    ...(session ? { session } : {}),
    ...(group ? { group } : {}),
    ...(base ? { base } : {}),
    topics,
    // Una nota senza sotto-argomenti si annulla con i minuti di prima
    ...(topics.length ? {} : { from: note.minutes_done }),
    ...(changes.length ? { program: changes.map(([t, status]) => topicBefore(t, status)) } : {}),
    ...(phase ? { marks: marksOf(own, ids) } : {}),
    ...(phase && startsReviews(own, type, ids) ? { started: true } : {}),
  }
  await saveRow(state, day, row, { items: [...row.items, entry].sort((a, b) => a.start - b.start) })
  await patchTopics(changes.map(toStatus))
  if (phase) await savePhase(state, own, type, ids, day, entry.started, ids.length > 0 && ids.every((id) => statuses[id] === 'mastered'))
  else await saveParts(state, own, parts, { day, full, done: true })
  return entry.id
}

const doneItems = (row) => [...(row?.items || []), ...(row?.extras || [])].filter((i) => i.done)

// Dati di una sessione che contiene certe voci di un giorno, dalla prima all'ultima
function sessionRow(state, day, entries, minutes) {
  const at = (m) => new Date(new Date(`${day}T00:00:00`).getTime() + m * 60000).toISOString()
  return {
    subject_id: entries[0].subject_id,
    started_at: at(Math.min(...entries.map((i) => i.start))),
    ended_at: at(Math.min(24 * 60 - 1, Math.max(...entries.map((i) => i.end)))),
    duration_minutes: minutes,
    activity_types: [...new Set(entries.map((i) => ACTIVITY_OF_TYPE[i.type]).filter(Boolean))],
    notes: `Aggiunta dal Piano: ${titleOf(state, entries)}`,
  }
}

const programTopics = (entries) => [...new Set(entries.flatMap((i) => i.topics.map((t) => t.id)).filter(Boolean))]
// La stessa sessione come la legge listSessionTimes()
const asTimes = (session, entries) => ({ ...session, session_items: entries.flatMap((i) => i.topics.filter((t) => t.id).map(({ title }) => ({ program_items: { title } }))) })

// Quello che si aggiunge a mano diventa anche una sessione svolta, legata alle voci (session, con auto).
// Contiene solo i minuti che nessun'altra sessione ha già contato: il totale non cambia.
async function logSession(state, day, ids) {
  const row = dayRow(state, day)
  const rest = offTimer({ ...row, day }, daySessions(state.sessions, day)).filter(({ item }) => ids.includes(item.id))
  const minutes = rest.reduce((tot, r) => tot + r.minutes, 0)
  if (!minutes) return
  const entries = rest.map((r) => r.item)
  const session = await addStudySession(
    { ...sessionRow(state, day, entries, minutes), mode: 'guided', status: 'completed' },
    programTopics(entries)
  )
  state.sessions.push(asTimes(session, entries))
  const linked = new Set(entries.map((i) => i.id))
  await saveRow(state, day, row, { items: row.items.map((i) => (linked.has(i.id) ? { ...i, session: session.id, auto: true } : i)) })
}

// Dopo aver tolto una voce, la sessione creata dal Piano segue quelle rimaste, o sparisce con l'ultima
async function syncSession(state, day, item) {
  if (!item.auto) return
  const entries = doneItems(dayRow(state, day)).filter((i) => i.session === item.session)
  const index = state.sessions.findIndex((s) => s.id === item.session)
  if (!entries.length) {
    await deleteStudySession(item.session)
    if (index >= 0) state.sessions.splice(index, 1)
    return
  }
  if (index < 0) return
  const before = state.sessions[index].duration_minutes
  const minutes = Math.min(before, entries.reduce((tot, i) => tot + itemMinutes(i), 0))
  const session = await updateStudySession(item.session, sessionRow(state, day, entries, minutes), programTopics(entries))
  state.sessions[index] = asTimes(session, entries)
}

// Toglie una voce fatta da un giorno: note e Programma tornano a com'erano senza di lei
export async function removeDone(state, day, id) {
  const row = await openRow(state, day)
  const field = row.items.some((i) => i.id === id) ? 'items' : 'extras'
  const item = row[field]?.find((i) => i.id === id)
  if (!item) return
  const drop = () => saveRow(state, day, row, { [field]: row[field].filter((i) => i !== item) })
  if (!item.manual) return applyItem(state, item, false, day, drop)
  await drop()
  await syncSession(state, day, item)
  const note = state.notes.find((n) => n.id === item.note_ids[0])
  if (!note) return
  if (isPhase(item.type)) return undoPhase(state, note, item)
  const parts = undoneParts(note, item)
  await patchTopics(topicsBack(state, item))
  await saveParts(state, note, parts, { day, from: item.from, done: false })
}

// Salva quello che si è fatto in un giorno, al posto della voce `replace` se c'è, e rimette in ordine oggi
export async function saveDone(state, day, { replace, ...entry }) {
  const list = [...(dayRow(state, day)?.items || []), ...(dayRow(state, day)?.extras || [])]
  const old = list.find((i) => i.id === replace)
  if (old?.done) await removeDone(state, day, old.id)
  // Di una voce spuntata, o messa in un posto libero, l'orario è quello vero solo se è stato cambiato
  const same = old && entry.start === old.start && entry.end === old.end
  // Correggendo la voce di una sessione gli argomenti tengono lo stato scelto allora
  const statuses = Object.fromEntries((old?.topics || []).filter((t) => t.id && t.set).map((t) => [t.id, t.set]))
  const session = old?.auto ? undefined : old?.session
  const next = { ...entry, statuses, session }
  const id = await recordDone(state, day, same && (!old.manual || old.guess) ? { ...next, guess: true } : next)
  // Una voce solo spuntata non diventa una sessione: i suoi minuti sono quelli previsti
  if (!session && !entry.planned) await logSession(state, day, [id])
  await recomputeToday(state)
}

// Salva insieme gli argomenti fatti di più note ([{ note, keys, minutes }]), una voce dopo l'altra:
// chi le ha segnate ne vede una sola, con tutto l'orario
export async function saveDoneList(state, day, entries) {
  const group = entries.length > 1 ? crypto.randomUUID() : undefined
  const total = entries.reduce((tot, e) => tot + e.minutes, 0)
  let { start } = freeTime(state, day, dayRow(state, day)?.items || [], total)
  const ids = []
  for (const entry of entries) {
    const id = await recordDone(state, day, { start, end: start + entry.minutes, guess: entry.start === undefined, group, ...entry })
    if (!entry.session) ids.push(id)
    start += entry.minutes
  }
  if (ids.length) await logSession(state, day, ids)
  await recomputeToday(state)
}

// Corregge delle voci segnate insieme. choose() dà gli argomenti da scrivere al loro posto, come per
// saveDoneList(), e va chiamata quando quelli di prima sono di nuovo da fare.
export async function saveBlock(state, day, ids, choose) {
  const row = dayRow(state, day)
  // Le voci ancora da fare le rimette il piano, con quello che resta
  const old = [...row.items, ...(row.extras || [])].filter((i) => i.done && ids.includes(i.id))
  const statuses = Object.fromEntries(old.flatMap((i) => i.topics || []).filter((t) => t.id && t.set).map((t) => [t.id, t.set]))
  const session = old.find((i) => i.session && !i.auto)?.session
  for (const { id } of old) await removeDone(state, day, id)
  const entries = choose()
  // Un orario mai cambiato resta quello di un posto libero
  const same = old.length > 0 && entries.length > 0 && entries[0].start === spanOf(old).start && entries.at(-1).end === spanOf(old).end
  const guess = same && old.every((i) => i.guess) ? { guess: true } : {}
  await saveDoneList(state, day, entries.map((e) => ({ ...e, ...guess, statuses, session })))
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
  // Una voce con il suo orario lo perde
  const isMoved = (i) => isTimed(i) && (i.id === item.id || (item.group && i.group === item.group))
  if (item.id && state.planDay?.items.some(isMoved)) {
    state.planDay = await updatePlanDay(state.planDay.id, { items: state.planDay.items.filter((i) => !isMoved(i)) })
  }
  if (item.id || day === state.today) await recomputeToday(state)
  return before
}

// Annulla una modifica a mano. before: le note com'erano; timed: le voci con un orario che c'erano prima
export async function undoMove(state, before, timed) {
  for (const [id, patch] of before) await patchNotes(state, [id], patch)
  const ids = before.map(([id]) => id)
  if (state.planDay?.extras) {
    state.planDay.extras = state.planDay.extras.filter((i) => i.done || !i.added || !ids.includes(i.note_ids[0]))
  }
  if (state.planDay) {
    // Quelle spuntate nel frattempo restano fatte
    const kept = state.planDay.items.filter((i) => !isTimed(i))
    const back = timed.filter((t) => !kept.some((i) => i.id === t.id))
    state.planDay = await updatePlanDay(state.planDay.id, { items: [...kept, ...back] })
  }
  await recomputeToday(state)
}

export const timedOf = (state) => (state.planDay?.items || []).filter(isTimed)

// Mette nel piano di oggi delle voci a un'ora precisa (timedItems): il resto della giornata si sposta intorno
export async function addTimed(state, items) {
  if (!state.planDay) state.planDay = await fixPlanDay(state.today, items, null)
  else state.planDay = await updatePlanDay(state.planDay.id, { items: [...state.planDay.items, ...items] })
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

// Mette nel piano di oggi solo certi argomenti del Programma. picks: [{ note, keys }], keys = id degli
// argomenti. Quelli che non trovano posto fra le ore di studio stanno fra le cose in più.
// Restituisce com'erano le note, per annullare.
export async function addTopicsToday(state, picks) {
  const before = picks.map(({ note }) => [note.id, { plan_from: note.plan_from, plan_pin: note.plan_pin, topics: note.topics }])
  for (const { note, keys } of picks) {
    // Scelte di un altro giorno, rimaste da fare, non valgono per oggi
    // Ripasso e memorizzazione vengono dopo: se la nota ha ancora lezioni da riscrivere vanno fra le cose in più
    if (isPhase(note.kind)) {
      const own = state.notes.find((n) => n.id === note.id)
      if (!minutesLeft(own)) await patchNotes(state, [note.id], { plan_from: state.today, plan_pin: true })
      continue
    }
    const isToday = note.plan_pin && note.plan_from <= state.today
    const topics = pinTopics({ ...note, plan_pin: isToday }, keys)
    await patchNotes(state, [note.id], { topics, plan_from: state.today, plan_pin: true })
  }
  await recomputeToday(state)
  const isOpen = (i) => !i.done && (i.type === 'teoria' || isPhase(i.type))
  const added = picks.flatMap(({ note: picked, keys }) => {
    const note = noteFor(state.notes, { type: picked.kind, note_ids: [picked.id] })
    const placed = [...(state.planDay?.items || []), ...(state.planDay?.extras || []).filter((i) => i.added)]
      .filter((i) => isOpen(i) && i.type === note.kind && i.note_ids[0] === note.id)
      .flatMap((i) => (i.topics || []).map((t) => t.title))
    const left = openTopics(note).filter((t) => keys.includes(t.key) && !placed.includes(t.title))
    if (!left.length) return []
    const minutes = Math.max(5, Math.ceil(left.reduce((tot, t) => tot + t.minutes, 0) / 5) * 5)
    const topics = left.map((t) => ({ ...(t.id ? { id: t.id } : {}), title: t.title, again: t.part > 0 }))
    return [{ id: crypto.randomUUID(), type: note.kind, subject_id: note.subject_id, note_ids: [note.id], start: 0, end: minutes, topics, ...(note.program ? { cover: left.map((t) => [t.key, 1]) } : {}), done: false, added: true }]
  })
  if (!added.length) return before
  if (!state.planDay) state.planDay = await fixPlanDay(state.today, [], null)
  // Al posto degli extra che il piano proponeva per le stesse note
  const others = (state.planDay.extras || []).filter((i) => i.added || !isOpen(i) || !added.some((a) => a.type === i.type && a.note_ids[0] === i.note_ids[0]))
  state.planDay = await updatePlanDay(state.planDay.id, { extras: [...added, ...others] })
  return before
}
