import { shiftISO } from './daily.js'
import { applyGoals, goalsOf } from './plan-goals.js'

// Calcolo del piano di studio: funzioni pure, nessun accesso ai dati.
// Il tempo di una nota è parole x minuti ogni 1000 parole x difficoltà x quanto manca (livello),
// corretto con il ritmo vero di chi studia (note.pace, vedi utils/pace.js).
// Il calendario parte dagli esami: prima si riservano ripasso finale e simulazioni, poi si
// riempiono i giorni con teoria, esercizi e ripassi. Se le ore non bastano, i capitoli di una
// materia perdono tutti la stessa parte di esercizi; la teoria resta intera. Fra i piani possibili
// si tiene quello che perde meno (planCost).
// Ogni capitolo segue le fasi del metodo di studio (PHASES): si riscrivono le lezioni, si fanno i primi
// esercizi, si ripassa la teoria, si fanno gli altri esercizi e alla fine si memorizza.

export const LEVELS = ['Da iniziare', 'Visto', 'Quasi pronto', 'Pronto']
export const DIFFICULTIES = { 1: 'Facile', 2: 'Normale', 3: 'Difficile' }
export const KINDS = {
  teoria: 'Riguarda e riscrivi',
  esercizi: 'Esercizi',
  codice: 'Codice',
  quesiti: 'Quesiti',
  domande: 'Domande di teoria',
  rivedi: 'Ripasso della teoria',
  memorizza: 'Memorizzazione',
  simulazione: 'Simulazione',
  correzione: 'Correzione',
  ripasso: 'Ripasso',
  mescolate: 'Carte mescolate',
  rifai: 'Esercizi da rifare',
  finale: 'Ripasso finale',
}

// A che punto è un argomento del Programma (step): 0 non iniziato, 1 in corso (appunti riscritti),
// 2 studiato (primi esercizi), 3 da consolidare (teoria ripassata e altri esercizi), 4 padroneggiato
export const MASTERED = 4
// Fasi della teoria dopo averla riscritta, con gli argomenti che ne hanno ancora bisogno.
// re: teoria già ripassata, in attesa degli altri esercizi.
const PHASES = {
  rivedi: (t) => t.step <= 2 && !t.re,
  memorizza: (t) => t.step < MASTERED,
}
export const isPhase = (kind) => kind in PHASES
// Parte degli esercizi di un capitolo da fare prima di ripassare la teoria
const FIRST_PART = 0.5
const DRILLS = new Set(['esercizi', 'codice'])

// Quanto manca a ogni livello, da Da iniziare a Pronto
export const MISSING = [1, 0.5, 0.2, 0]
const DIFFICULTY_FACTOR = { 1: 0.75, 2: 1, 3: 1.35 }
const MINUTES_PER_1000 = { teoria: 120, esercizi: 45, codice: 60, quesiti: 30, domande: 30, rivedi: 18, memorizza: 18 }
const SIMULATION_MINUTES = 180
const CORRECTION_MINUTES = 45
const STUDY_STRETCH = 90 // si studia al massimo un'ora e mezza di fila
const BREAK = 15
const MIN_PIECE = 15
// Minuti persi negli arrotondamenti, quando il ritmo di una nota non è 1: non sono lavoro da fare
export const ROUNDING = 3
// La pausa si sposta fino a questi minuti per cadere alla fine di un argomento, invece di spezzarlo
const BREAK_SHIFT = 15
// Ripassi di un argomento finito: le sue flashcard subito dopo lo studio (0) e dopo questi giorni. Subito
// se ne fa una parte, la volta dopo ci sono ancora molte carte nuove. Senza flashcard si rilegge la nota,
// a partire dal secondo giorno.
const REVIEW_AFTER_DAYS = [0, 2, 7, 18]
const REVIEW_MINUTES = 10
const REVIEW_TIMES = [
  { perCard: 0.5, max: 10 },
  { perCard: 0.4, max: 15 },
  { perCard: 0.25, max: 10 },
  { perCard: 0.25, max: 10 },
]
const REVIEW_MIN = 5
// Come va un ripasso: Male torna domani, Così così fra tre giorni, Bene al prossimo della serie
export const REVIEW_RATINGS = { male: 'Male', cosi: 'Così così', bene: 'Bene' }
const AGAIN_AFTER_DAYS = { male: 1, cosi: 3 }
export const NOT_MOVED = { plan_from: null, plan_pin: false }
export const NO_REVIEWS = { reviews_done: 0, review_on: null }
// Carte mescolate: ogni giorno un po' di flashcard degli argomenti già studiati di una materia, a turno
const MIX = { min: 10, max: 20, perCard: 0.25, minCards: 10, minFree: 60 }
export const CARDS_PER_MINUTE = 2
const MAX_REVIEWS_PER_DAY = 5
// Esercizi già fatti: qualche giorno dopo se ne rifanno due senza la soluzione, una volta per capitolo e
// al massimo un capitolo al giorno. Solo per le materie in cui serve (exams.plan_redo).
export const REDO_KINDS = new Set(['esercizi', 'codice'])
const REDO_AFTER_DAYS = 4
const REDO_MINUTES = 20
const THEORY_SHARE = 0.55
// Se le simulazioni cadono prima di aver finito questa parte di teoria, la teoria di quella materia
// va più veloce e le simulazioni si raccolgono negli ultimi giorni
const SIMULATION_THEORY = 0.85
const FAST_THEORY_SHARE = 0.85
// Pratica alternata: ogni due voci di esercizi (capitoli nuovi) una di quesiti o domande su un
// capitolo già esercitato, che fa anche da ripasso. Così le simulazioni arrivano su argomenti provati.
const SECOND_ROUND = new Set(['quesiti', 'domande'])
const DRILLS_IN_ROW = 2
// Parte di ogni giorno che va agli esami successivi al più vicino, così nessuna materia resta ferma
const OTHERS_SHARE = 0.1
const OTHERS_MIN = 45
const OTHERS_MAX = 120
// Con tre o più esami: parte del tempo degli altri esami (e minimo al giorno) per ognuno dei più lontani
const FAR_SHARE = 0.3
const FAR_MIN = 30
const SHARE_STEP = 5
const NEXT_EXAM_WEIGHT = 1.3
// Un minuto di ripasso della teoria o di memorizzazione vale più di uno di esercizi
const PHASE_WEIGHT = 2
const RETAKE_SIMULATIONS = 2
// Extra per arrivare agli obiettivi: un pezzo dura al massimo un tratto di studio; le simulazioni che non
// trovano posto nel piano si propongono solo negli ultimi giorni utili
const EXTRA_MIN = 5
const EXTRA_SIMULATION_DAYS = 10
// Ordine con i pesi dei temi d'esame (exam_weight): un argomento è nuovo se ne manca più di questa parte
const NEW_TOPIC = 0.75
// Quanto il peso cambia la parte di esercizi di un capitolo, rispetto alla media della materia
const FOCUS_MIN = 0.5
const FOCUS_MAX = 1.8
const LEAST_PRACTICE = 30
// Una nota scelta a mano per un giorno (plan_pin) ne prende al massimo un tratto di studio, se non si sono
// scelti anche i suoi argomenti (pin)
export const PIN_MINUTES = STUDY_STRETCH
// Giorni prima dell'esame in cui cadono le simulazioni, dalla più vicina
const SIMULATION_DAYS = [2, 3, 5, 7, 8, 10, 12, 14]
const CLOSE_SIMULATION_DAYS = [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14]
// Gli altri giorni si usano solo se nei primi non c'è posto per tutte
const SPREAD_SIMULATION_DAYS = [...new Set([...SIMULATION_DAYS, ...CLOSE_SIMULATION_DAYS])]

const round5 = (n) => Math.round(n / 5) * 5
const sum = (list, fn) => list.reduce((tot, x, i) => tot + fn(x, i), 0)

// Sotto-argomenti di una nota: quelli del Programma (vedi followProgram) o, senza, i suoi paragrafi
export const topicsOf = (note) => note.program || note.sections || []

// Le fasi dopo la riscrittura, nella forma di una nota: stesso id, argomenti con quanto manca a ciascuna.
// Così durata, argomenti e voci si calcolano come per le altre. Ogni volta si ricavano dagli argomenti.
export function withPhases(note) {
  note.phases = note.program
    ? Object.entries(PHASES).map(([kind, isOpen]) => {
        const program = note.program.map((t) => ({ ...t, missing: isOpen(t) ? 1 : 0 }))
        // Quello che non si è memorizzato bene torna il giorno dopo
        const last = kind === 'memorizza' ? note.program.reduce((max, t) => (t.memo > max && t.step < MASTERED ? t.memo : max), '') : ''
        const next = last && shiftISO(last, 1)
        return {
          ...note,
          phases: undefined,
          kind,
          program,
          pace: 1,
          minutes_done: 0,
          finished_on: null,
          plan_from: next > (note.plan_from || '') ? next : note.plan_from,
        }
      })
    : []
  return note
}

// La nota di cui parla una voce del piano, o la sua fase
export function noteFor(notes, item, id = item.note_ids[0]) {
  const note = notes.find((n) => n.id === id)
  return (isPhase(item.type) && note?.phases?.find((p) => p.kind === item.type)) || note
}

// Minuti che mancano a una nota, con tutte le sue fasi
export const allMinutesLeft = (note) => minutesLeft(note) + sum(note.phases || [], minutesLeft)

export const chapterOf = (note) => `${note.subject_id} ${note.chapter}`

// Esercizi di un capitolo da fare prima di ripassare la teoria: Map id → minuti, dall'inizio di ogni nota.
// list: [{ id, kind, minutes }]. Senza esercizi né codice valgono quesiti e domande.
export function firstPractice(list) {
  const drills = list.filter((n) => DRILLS.has(n.kind))
  const used = drills.length ? drills : list
  let left = sum(used, (n) => n.minutes) * FIRST_PART
  return new Map(
    used.map((n) => {
      const minutes = Math.min(n.minutes, left)
      left -= minutes
      // Un avanzo sotto il quarto d'ora si fa insieme al resto
      return [n.id, !minutes ? 0 : n.minutes - minutes < MIN_PIECE ? n.minutes : Math.max(MIN_PIECE, round5(minutes))]
    })
  )
}

// Minuti che servono in tutto per una nota, al livello e alla difficoltà impostati
export function noteMinutes(note) {
  if (note.outside) return 0
  // Con gli argomenti del Programma ognuno ha il suo «quanto manca», già contato in toStudyPart
  const missing = note.program ? 1 : MISSING[note.level]
  if (!missing) return 0
  if (note.kind === 'simulazione') return SIMULATION_MINUTES
  const part = toStudyPart(note)
  if (!part) return 0
  const minutes = (note.words / 1000) * MINUTES_PER_1000[note.kind] * DIFFICULTY_FACTOR[note.difficulty] * missing * part
  return Math.max(MIN_PIECE, round5(minutes * (note.pace || 1)))
}

// Minuti di una nota (o di una sua fase) contando anche quello che si è già studiato o che si sapeva
const wholeMinutes = (note) =>
  noteMinutes({
    ...note,
    level: 0,
    program: note.program?.map((t) => ({ ...t, missing: 1, known: false })),
    sections: note.sections?.map((s) => ({ ...s, known: false })),
  })

// Parole di un sotto-argomento che restano da studiare: nessuna se si sa già
const openWords = (s) => (s.known ? 0 : s.words * (s.missing ?? 1))

// Quanta parte della nota resta togliendo quello che si sa già (0-1)
function toStudyPart(note) {
  const sections = topicsOf(note)
  const total = sum(sections, (s) => s.words)
  return total ? sum(sections, openWords) / total : 1
}

// Ordine di studio di una materia. Senza i pesi dei temi d'esame resta quello delle lezioni.
// Con i pesi: prima la teoria già cominciata, poi gli argomenti mai affrontati che escono all'esame, dal
// più frequente, poi quelli già visti (contano il peso e quanto manca), in fondo quelli che non escono.
// Prima di un argomento vengono i capitoli che gli servono (needs), se c'è ancora da studiarli.
// Gli esercizi seguono solo il peso: cominciano comunque dopo la teoria del loro capitolo.
function studyOrder(works) {
  if (!works.some((w) => w.note.exam_weight !== null && w.note.exam_weight !== undefined)) return works
  const weight = (w) => w.note.exam_weight || 0
  const missing = ({ note }) => (note.program ? toStudyPart(note) : MISSING[note.level])
  const group = (w) => (w.note.minutes_done && w.left ? 0 : !weight(w) ? 3 : missing(w) > NEW_TOPIC ? 1 : 2)
  const value = (w) => (group(w) === 2 ? weight(w) * missing(w) * DIFFICULTY_FACTOR[w.note.difficulty] : weight(w))
  const theory = works.filter((w) => w.theory).sort((a, b) => group(a) - group(b) || value(b) - value(a))
  const out = new Set()
  // Una base già vista basta riguardarla: di quello che serve a lei si anticipa solo il primo passo
  const add = (w, visiting = [], seen = false) => {
    if (out.has(w) || visiting.includes(w)) return
    for (const chapter of w.note.needs || []) {
      const base = theory.find((x) => x.chapter === chapter)
      if (!base?.left) continue
      const known = missing(base) <= NEW_TOPIC
      if (known && seen) out.add(base)
      else add(base, [...visiting, w], known)
    }
    out.add(w)
  }
  // Fra quelle cominciate prima chi si appoggia alle altre: una base ripresa per lei, appena spuntata in
  // parte, non deve far tornare davanti anche tutte le sue
  const needs = (w, other, visiting = []) =>
    (w.note.needs || []).some((chapter) => {
      const base = theory.find((x) => x.chapter === chapter)
      return base && base !== w && !visiting.includes(base) && (base === other || needs(base, other, [...visiting, base]))
    })
  const started = theory.filter((w) => !group(w))
  started.filter((w) => !started.some((x) => x !== w && needs(x, w))).forEach((w) => add(w))
  theory.forEach((w) => add(w))
  return [...out, ...works.filter((w) => !w.theory).sort((a, b) => weight(b) - weight(a))]
}

// Quanto un capitolo merita più (o meno) esercizi della media della sua materia, in base ai temi d'esame
function focusOf(notes, minutes) {
  const practice = notes.filter((n) => isPractice(n) && n.exam_weight !== null && n.exam_weight !== undefined)
  const totals = new Map()
  for (const n of practice) {
    const t = totals.get(n.subject_id) || { minutes: 0, points: 0 }
    totals.set(n.subject_id, { minutes: t.minutes + minutes.get(n), points: t.points + minutes.get(n) * n.exam_weight })
  }
  return new Map(
    practice.map((n) => {
      const { minutes: all, points } = totals.get(n.subject_id)
      return [n.id, points ? Math.min(FOCUS_MAX, Math.max(FOCUS_MIN, Math.sqrt((n.exam_weight * all) / points))) : 1]
    })
  )
}

// Sotto-argomenti da studiare con il loro posto [start, end] dentro i minuti della nota
export function sectionSpans(sections, minutes) {
  const open = (sections || []).filter((s) => openWords(s) > 0)
  const total = sum(open, openWords)
  let words = 0
  return open.map((section) => {
    const start = (words / total) * minutes
    words += openWords(section)
    return { section, start, end: (words / total) * minutes }
  })
}


// Sotto-argomenti che cadono fra due momenti dello studio di una nota: [{ title, again }].
// again segna quelli cominciati nella voce precedente. Una parte minima non conta,
// e quello a cui mancano meno di ROUNDING minuti è già finito, come in sectionProgress().
function topicsBetween(spans, from, to) {
  const enough = (s) => Math.min(5, (s.end - s.start) / 2)
  const overlap = (s) => Math.min(s.end, to) - Math.max(s.start, from)
  const isOver = (s) => s.start < from && s.end - from < ROUNDING
  let found = spans.filter((s) => overlap(s) >= enough(s) && !isOver(s))
  if (!found.length && spans.length) found = [[...spans].sort((a, b) => overlap(b) - overlap(a))[0]]
  return found.map((s) => ({
    title: s.section.title,
    again: from - s.start >= enough(s),
  }))
}

// Gli stessi argomenti con i loro minuti e quanto ne copre la voce (da from a upto, 0-1), per dividerla
// fra le lezioni (plan-lessons.js). hidden: una parte minima, che conta ma non si mostra.
export function piecesBetween(spans, from, to) {
  const shown = topicsBetween(spans, from, to)
  return spans.flatMap((s) => {
    const [start, end] = [Math.max(s.start, from), Math.min(s.end, to)]
    if (end <= start) return []
    const { id, title } = s.section
    const topic = shown.find((t) => t.title === title)
    const part = (m) => (m - s.start) / (s.end - s.start)
    return [{ ...(topic || { title, again: false, hidden: true }), id, minutes: end - start, from: part(start), upto: s.end - to < ROUNDING ? 1 : part(end) }]
  })
}

// Sotto-argomenti di una nota con quanto ne è già stato studiato (part, 0-1)
export function sectionProgress(note) {
  const spans = sectionSpans(topicsOf(note), noteMinutes(note))
  return topicsOf(note).map((section) => {
    if (section.known) return { ...section, part: section.part || 0 }
    const span = spans.find((s) => s.section === section)
    const length = span ? span.end - span.start : 0
    const part = note.finished_on ? 1 : length ? Math.min(1, Math.max(0, (note.minutes_done - span.start) / length)) : 0
    const complete = span && part > 0 && span.end - note.minutes_done < ROUNDING
    return { ...section, part: complete ? 1 : part }
  })
}

// Modifica da salvare quando si segna (o si toglie) un sotto-argomento che si sa già.
// Il tempo già dedicato resta contato: part conserva quello del sotto-argomento segnato,
// così togliere la spunta rimette tutto com'era.
export function sectionPatch(note, index, known) {
  const progress = sectionProgress(note)
  const parts = new Map()
  const sections = progress.map(({ part, ...s }, i) => {
    const section = i === index ? { ...s, known, ...(known && part ? { part } : {}) } : topicsOf(note)[i]
    parts.set(section, part)
    return section
  })
  // Un sotto-argomento da riprendere va dopo quelli già studiati: è il prossimo da fare
  if (!known && parts.get(sections[index]) < 1) {
    const lastStudied = sections.findLastIndex((s) => !s.known && parts.get(s) >= 1)
    if (lastStudied > index) sections.splice(lastStudied, 0, ...sections.splice(index, 1))
  }
  return withParts(note, sections, parts, note.finished_on)
}

// Modifica da salvare con i sotto-argomenti `sections` e quanto ne è stato studiato (parts).
// finishedOn: il giorno da scrivere se non resta più niente da studiare.
export function withParts(note, sections, parts, finishedOn) {
  const total = noteMinutes({ ...note, ...(note.program ? { program: sections } : { sections }) })
  const spans = sectionSpans(sections, total)
  const complete = spans.length ? spans.every((s) => parts.get(s.section) >= 1) : Boolean(finishedOn)
  const studied = sum(spans, (s) => (s.end - s.start) * parts.get(s.section))
  return {
    // Le spunte sugli argomenti del Programma stanno a parte: sections segue la nota nel vault
    [note.program ? 'topics' : 'sections']: sections,
    // Quello che manca può essere poco: togliere altri minuti farebbe tornare da fare gli ultimi argomenti studiati
    minutes_done: complete ? Math.max(total, note.finished_on ? note.minutes_done : 0) : Math.min(Math.floor(studied + 0.01), Math.max(0, total - ROUNDING)),
    finished_on: complete ? finishedOn : null,
    ...(complete && note.finished_on ? {} : NO_REVIEWS),
  }
}

export function minutesLeft(note) {
  return note.finished_on ? 0 : Math.max(0, noteMinutes(note) - note.minutes_done)
}

// Minuti per finire gli argomenti scelti a mano (pin), compreso quello già cominciato che viene prima. 0 = nessuno
function chosenMinutes(note) {
  const chosen = sectionSpans(topicsOf(note), noteMinutes(note)).filter((s) => s.section.pin && s.end - note.minutes_done >= ROUNDING)
  return note.finished_on || !chosen.length ? 0 : chosen.at(-1).end - note.minutes_done
}

// Quanto studiarne nel giorno scelto a mano (plan_pin)
function pinMinutes(note) {
  const chosen = chosenMinutes(note)
  return chosen ? Math.max(MIN_PIECE, Math.ceil(chosen / 5) * 5) : PIN_MINUTES
}

// Mette davanti, fra gli argomenti mai cominciati, quelli scelti (keys: gli id). Quelli già scelti per lo
// stesso giorno restano.
export function pinTopics(note, keys) {
  const topics = sectionProgress(note).map((s, i) => {
    const { pin, ...topic } = topicsOf(note)[i]
    return { topic: keys.includes(topic.id) || (note.plan_pin && pin) ? { ...topic, pin: true } : topic, part: s.part }
  })
  const place = ({ topic, part }) => (part > 0 || topic.known ? 0 : topic.pin ? 1 : 2)
  return topics.sort((a, b) => place(a) - place(b)).map((t) => t.topic)
}

// Modifica da salvare quando si segna fatta (o si annulla) una voce del piano
export function progressPatch(note, item, day, done) {
  // Di una simulazione reviews_done dice se è già stata corretta
  if (item.type === 'finale' || item.type === 'mescolate' || isPhase(item.type)) return {}
  if (item.type === 'correzione') return { reviews_done: Math.max(0, note.reviews_done + (done ? 1 : -1)) }
  if (item.type === 'ripasso' || item.type === 'rifai') {
    if (done) return reviewPatch(note, day, item.ratings?.[note.id])
    return item.before?.[note.id] || { reviews_done: Math.max(0, note.reviews_done - 1), review_on: null }
  }
  const minutes = Math.max(0, note.minutes_done + (done ? 1 : -1) * (item.minutes || item.end - item.start))
  // Fatta la voce, la scelta di un giorno per questa nota ha finito il suo compito
  // finché non restano argomenti scelti ancora da fare
  const left = note.plan_pin && chosenMinutes({ ...note, minutes_done: minutes }) > 0
  const moved = done && !left && (note.plan_from || note.plan_pin) ? NOT_MOVED : {}
  const finished = noteMinutes(note) - minutes < ROUNDING
  return {
    ...moved,
    minutes_done: minutes,
    finished_on: finished ? note.finished_on || day : null,
    ...(REDO_KINDS.has(note.kind) ? redoPatch(note, minutes, day, done) : finished ? {} : NO_REVIEWS),
  }
}

// Gli esercizi si rifanno qualche giorno dopo l'ultima volta, anche se il capitolo non è finito: il piano
// può lasciarne fuori una parte. Una volta rifatti basta.
export function redoPatch(note, minutes, day, done) {
  if (!minutes) return NO_REVIEWS
  return done && !note.reviews_done ? { review_on: shiftISO(day, REDO_AFTER_DAYS) } : {}
}

// A che ripasso è arrivato un argomento: senza flashcard si salta quello subito dopo lo studio
const reviewStep = ({ cards, reviews_done }) => (cards ? reviews_done : Math.max(1, reviews_done))

// Giorno del prossimo ripasso di un argomento finito, o null se non ne ha più
export function nextReview(note) {
  if (!note.finished_on || !reviewsLeft(note)) return null
  return note.review_on || shiftISO(note.finished_on, REVIEW_AFTER_DAYS[reviewStep(note)])
}

export const reviewsLeft = (note) => Math.max(0, REVIEW_AFTER_DAYS.length - reviewStep(note))

// Modifica da salvare dopo un ripasso fatto il giorno `day` e andato come dice `rating`
export function reviewPatch(note, day, rating = 'bene') {
  if (rating === 'bene' && REDO_KINDS.has(note.kind)) return { reviews_done: 1, review_on: null }
  const n = reviewStep(note)
  if (rating !== 'bene') return { reviews_done: note.reviews_done, review_on: shiftISO(day, AGAIN_AFTER_DAYS[rating]) }
  const gap = REVIEW_AFTER_DAYS[n + 1] - REVIEW_AFTER_DAYS[n]
  return { reviews_done: n + 1, review_on: gap ? shiftISO(day, gap) : null }
}

function reviewMinutes({ cards, reviews_done }) {
  if (!cards) return REVIEW_MINUTES
  const { perCard, max } = REVIEW_TIMES[reviews_done]
  return Math.min(max, Math.max(REVIEW_MIN, round5(cards * perCard)))
}

const allReviewMinutes = ({ cards }) => sum(REVIEW_TIMES, (_, i) => (cards || i ? reviewMinutes({ cards, reviews_done: i }) : 0))

// Obiettivi scelti per ogni esame (barre del Piano), applicati alle note: vedi applyGoals()
export function goalLimits(notes, exams) {
  const all = notes.flatMap((n) => [n, ...(n.phases || [])])
  const minutes = new Map(all.map((n) => [n, noteMinutes(n)]))
  const left = new Map(all.map((n) => [n, minutesLeft(n)]))
  const whole = new Map(all.map((n) => [n, Math.max(left.get(n), wholeMinutes(n))]))
  const focus = focusOf(notes, minutes)
  const goals = applyGoals({ notes, exams, left, whole, focus })
  // Minuti di una nota fino all'obiettivo, compresi quelli già fatti
  const upTo = (n) => (goals.limits.get(n) < left.get(n) ? n.minutes_done + goals.limits.get(n) : minutes.get(n))
  return { ...goals, minutes, focus, upTo: new Map(all.map((n) => [n, upTo(n)])) }
}

const RESET = { minutes_done: 0, finished_on: null, review_on: null }
const isPractice = (n) => !['teoria', 'simulazione'].includes(n.kind)
const studied = (n) => (n.program ? n.level >= 2 : n.finished_on || n.level === 3 || n.minutes_done * 2 >= noteMinutes(n))
const ids = (list) => list.map((n) => n.id)

// Modifiche alle note di una materia dopo un appello non superato: [{ ids, patch }].
// Il lavoro torna in forma ridotta, perché di solito nel frattempo c'è un altro esame: la teoria
// si ripassa una volta (Quasi pronto), gli esercizi si rifanno a metà (Visto, oppure la seconda metà se il
// capitolo segue le fasi: staged) e delle simulazioni si ripetono le ultime. Quello che non era ancora studiato e i sotto-argomenti già saputi restano.
export function retakePatches(notes) {
  const theory = notes.filter((n) => n.kind === 'teoria' && studied(n))
  const practice = notes.filter((n) => isPractice(n) && n.level < 3 && studied(n))
  const simulations = notes.filter((n) => n.kind === 'simulazione' && n.finished_on).slice(-RETAKE_SIMULATIONS)
  return [
    { ids: ids(theory), patch: { ...RESET, level: 2, reviews_done: REVIEW_AFTER_DAYS.length } },
    { ids: ids(practice.filter((n) => n.level === 0 && !n.staged)), patch: { ...RESET, level: 1, reviews_done: 0 } },
    { ids: ids(practice.filter((n) => n.level > 0 || n.staged)), patch: { ...RESET, reviews_done: 0 } },
    { ids: ids(simulations), patch: { ...RESET, reviews_done: 0 } },
  ].filter((p) => p.ids.length)
}

// Simulazioni finite di cui non si è ancora scritto il voto
export function pendingResults(notes) {
  return notes.filter((n) => n.kind === 'simulazione' && n.finished_on && !(n.result?.day >= n.finished_on))
}

// Modifiche dopo una simulazione andata male su certe note di teoria (weak: id): [{ ids, patch }].
// Quello che era già studiato torna nel piano: un ripasso della teoria e metà degli esercizi del suo
// capitolo. Quello che è ancora da studiare diventa più difficile e riceve più tempo.
export function weakPatches(notes, weak) {
  const theory = notes.filter((n) => n.kind === 'teoria' && weak.includes(n.id))
  const chapters = new Set(theory.map((n) => n.chapter))
  const practice = notes.filter((n) => isPractice(n) && chapters.has(n.chapter))
  const open = [...theory, ...practice].filter((n) => !studied(n))
  return [
    { ids: ids(theory.filter(studied)), patch: { ...RESET, level: 2, reviews_done: REVIEW_AFTER_DAYS.length } },
    { ids: ids(practice.filter((n) => studied(n) && !n.staged)), patch: { ...RESET, level: 1, reviews_done: 0 } },
    { ids: ids(practice.filter((n) => studied(n) && n.staged)), patch: { ...RESET, reviews_done: 0 } },
    { ids: ids(open.filter((n) => n.difficulty === 1)), patch: { difficulty: 2 } },
    { ids: ids(open.filter((n) => n.difficulty === 2)), patch: { difficulty: 3 } },
  ].filter((p) => p.ids.length)
}

// Esami che contano per il piano: { subjectId, date, redo, goals }, dal più vicino. redo: si rifanno gli
// esercizi; goals: quanto si vuole preparare (plan-goals.js)
export function planExams(exams, today) {
  return exams
    .map((exam) => ({ exam, appointment: planAppointment(exam, today) }))
    .filter(({ appointment }) => appointment)
    .map(({ exam, appointment }) => ({ subjectId: exam.subject_id, date: appointment.exam_date, redo: exam.plan_redo !== false, goals: goalsOf(exam.plan_goals) }))
    .sort((a, b) => a.date.localeCompare(b.date))
}

export function futureAppointments(exam, today) {
  return (exam.exam_appointments || [])
    .filter((a) => a.outcome === 'scheduled' && a.exam_date > today)
    .sort((a, b) => a.exam_date.localeCompare(b.exam_date))
}

export function planAppointment(exam, today) {
  if (exam.plan_excluded || exam.status === 'passed' || !exam.subject_id) return null
  const list = futureAppointments(exam, today)
  return list.find((a) => a.id === exam.plan_appointment_id) || list[0] || null
}

// Blocchi di studio del giorno senza sovrapposizioni, da `from` (minuti) in poi
function studyBlocks(blocks, from) {
  const out = []
  for (const b of blocks.filter((x) => x.is_study).sort((a, c) => a.start_minutes - c.start_minutes)) {
    const start = Math.max(b.start_minutes, from, out.at(-1)?.end ?? 0)
    if (b.end_minutes - start >= MIN_PIECE) out.push({ start, end: b.end_minutes })
  }
  return out
}

// Divide un blocco in tratti di studio separati dalle pause (block: l'inizio del blocco)
function stretches({ start, end }) {
  const out = []
  for (let s = start; end - s >= MIN_PIECE; s += STUDY_STRETCH + BREAK) {
    out.push({ start: s, end: Math.min(end, s + STUDY_STRETCH), block: start })
  }
  return out
}

// Toglie dal blocco più lungo il posto per una simulazione; null se non ci sta
function placeSimulation(blocks) {
  const longest = [...blocks].sort((a, b) => b.end - b.start - (a.end - a.start))[0]
  if (!longest || longest.end - longest.start < SIMULATION_MINUTES) return null
  const end = longest.start + SIMULATION_MINUTES
  return {
    slot: { start: longest.start, end },
    rest: blocks.map((b) => (b === longest ? { start: end + BREAK, end: b.end } : b)),
  }
}

// Riserva il tempo per correggere una simulazione nel primo blocco con abbastanza posto:
// day.fixed riceve la voce e il blocco si accorcia. false se quel giorno non ci sta.
function placeCorrection(day, sim) {
  const last = Math.max(0, ...day.fixed.filter((f) => f.note_ids.includes(sim.id)).map((f) => f.end))
  const block = day.blocks.find((b) => b.start >= last && b.end - b.start >= CORRECTION_MINUTES)
  if (!block) return false
  const end = block.start + CORRECTION_MINUTES
  day.fixed.push({ type: 'correzione', subject_id: sim.subject_id, note_ids: [sim.id], start: block.start, end })
  day.blocks = day.blocks.map((b) => (b === block ? { start: end, end: b.end } : b))
  return true
}

// Ripasso finale: ogni tratto della vigilia ha le sue note di teoria, in proporzione alla durata.
// Prima gli argomenti andati male nelle simulazioni, poi i difficili; quelli già pronti restano fuori.
function finalReview(notes, subjectId, slots) {
  const own = notes.filter((n) => n.subject_id === subjectId)
  const weak = new Set(own.flatMap((n) => n.result?.weak || []))
  const isKnown = (n) => n.outside || n.level === 3 || (n.program?.length && n.program.every((t) => t.known || t.step === MASTERED))
  const urgency = (n) => (weak.has(n.id) ? 10 : 0) + n.difficulty + (n.exam_weight || 0) / 100
  const theory = own.filter((n) => n.kind === 'teoria' && !isKnown(n)).sort((a, b) => urgency(b) - urgency(a))
  const total = sum(slots, (s) => s.end - s.start)
  let minutes = 0
  return slots.map(({ start, end }) => {
    const first = Math.round((minutes / total) * theory.length)
    minutes += end - start
    const last = Math.round((minutes / total) * theory.length)
    return { start, end, type: 'finale', subject_id: subjectId, note_ids: ids(theory.slice(first, last)) }
  })
}

// Struttura dei giorni: tratti liberi, simulazioni e ripassi finali già al loro posto.
// simulationDays: Map materia → giorni prima dell'esame in cui provare le simulazioni (vedi bestPlan).
// Se in un giorno c'è un blocco abbastanza lungo per una simulazione
export const fitsSimulation = (blocks) => Boolean(placeSimulation(studyBlocks(blocks, 0)))

function buildDays({ notes, exams, goals, blocksOn, from, fromMinutes }, simulationDays) {
  const last = exams.at(-1).date
  const examDays = new Set(exams.map((e) => e.date))
  const days = new Map()
  for (let day = from; day < last; day = shiftISO(day, 1)) {
    const blocks = examDays.has(day) ? [] : studyBlocks(blocksOn(day), day === from ? fromMinutes : 0)
    days.set(day, { day, blocks, fixed: [], slots: [] })
  }
  const taken = new Set()
  for (const { subjectId, date } of exams) {
    const eve = days.get(shiftISO(date, -1))
    if (!eve || taken.has(eve.day)) continue
    taken.add(eve.day)
    eve.fixed = finalReview(notes.filter((n) => !goals.unread.has(n)), subjectId, eve.blocks.flatMap(stretches))
    eve.blocks = []
  }
  const unplaced = []
  const correct = (sim, since, date) =>
    [...days.values()].some((d) => d.day >= since && d.day < shiftISO(date, -1) && placeCorrection(d, sim))
  exams.forEach(({ subjectId, date }) => {
    // Simulazioni già fatte e non ancora corrette
    notes
      .filter((n) => n.kind === 'simulazione' && n.subject_id === subjectId && n.finished_on && !n.reviews_done)
      .forEach((n) => correct(n, from, date))
    const all = notes.filter((n) => n.kind === 'simulazione' && n.subject_id === subjectId && minutesLeft(n) > 0)
    const put = (sim, d) => {
      const { slot, rest } = placeSimulation(d.blocks)
      d.blocks = rest
      d.fixed.push({ ...slot, type: 'simulazione', subject_id: subjectId, note_ids: [sim.id] })
      taken.add(d.day)
    }
    // Prima quelle con un giorno scelto a mano, se ci stanno
    const moved = all.filter((sim) => {
      const d = sim.plan_pin && sim.plan_from < shiftISO(date, -1) && days.get(sim.plan_from)
      if (!d || taken.has(d.day) || !placeSimulation(d.blocks)) return false
      put(sim, d)
      return true
    })
    const sims = all.filter((sim) => !moved.includes(sim))
    const free = (simulationDays.get(subjectId) || SIMULATION_DAYS).map((d) => days.get(shiftISO(date, -d))).filter(
      (d) => d && !taken.has(d.day) && placeSimulation(d.blocks)
    )
    // La più difficile (l'ultima) va più vicina all'esame
    const chosen = free.slice(0, sims.length).sort((a, b) => a.day.localeCompare(b.day))
    sims.forEach((sim, i) => {
      const d = chosen[i]
      if (d) put(sim, d)
      else unplaced.push(sim)
    })
    // Le correzioni dopo: non devono occupare il posto di un'altra simulazione
    moved.forEach((sim) => correct(sim, sim.plan_from, date))
    sims.forEach((sim, i) => chosen[i] && correct(sim, chosen[i].day, date))
  })
  for (const d of days.values()) d.slots = d.blocks.flatMap(stretches)
  return { days: [...days.values()], unplaced }
}

const slotMinutes = (d) => sum(d.slots, (s) => s.end - s.start)

const dayNumber = (day) => Math.round(new Date(day + 'T12:00:00').getTime() / 86400000)

// Carte mescolate di un giorno: { subjectId, works, minutes }, o null se non c'è abbastanza da mescolare.
// Le materie si alternano in base alla data, così ricalcolando il piano il turno non cambia.
function mixOf(day, free, subjects) {
  if (free < MIX.minFree) return null
  const ready = subjects
    .map(({ subjectId, works }) => ({
      subjectId,
      // Le carte già ripassate oggi non si ripetono
      works: works.filter((w) => w.cards && w.reviewedOn !== day && (w.known || (w.finished_on && w.finished_on < day))),
    }))
    .map((s) => ({ ...s, cards: sum(s.works, (w) => w.cards) }))
    .filter((s) => s.cards >= MIX.minCards)
  if (!ready.length) return null
  const { subjectId, works, cards } = ready[dayNumber(day) % ready.length]
  return { subjectId, works, minutes: Math.min(MIX.max, Math.max(MIX.min, round5(cards * MIX.perCard))) }
}

// Due tipi di esercizio da rifare fra quelli già fatti di un capitolo, diversi a seconda del giorno
function redoTopics({ note, target, left }, day) {
  const isExercise = ({ title }) => /^(tipo|esercizio|esempio|laboratorio) /i.test(title)
  const spans = sectionSpans(topicsOf(note), target)
  const seen = topicsBetween(spans, 0, target - left).filter(isExercise)
  const first = dayNumber(day) % (seen.length || 1)
  const second = (first + Math.ceil(seen.length / 2)) % (seen.length || 1)
  return [...new Set([first, second])].filter((i) => seen[i]).map((i) => ({ title: seen[i].title, again: false }))
}

// Sposta la pausa dopo slots[i] di `minutes` (negativi: prima), con tutto quello che segue nello stesso
// blocco. false se dopo non c'è una pausa.
function moveBreak(slots, i, minutes) {
  const follows = (k) => slots[k]?.block === slots[k - 1].block && slots[k].start - slots[k - 1].end === BREAK
  if (!follows(i + 1)) return false
  let last = i + 1
  while (follows(last + 1)) last++
  slots[i].end += minutes
  for (let k = i + 1; k <= last; k++) {
    slots[k].start += minutes
    if (k < last) slots[k].end += minutes
  }
  return true
}

// Un tentativo con la quota di esercizi di ogni materia (shares: id → 0-100) e una parte minima del giorno per gli altri esami
// Le materie con le simulazioni raccolte alla fine danno più spazio alla teoria, per finirla prima
// withTopics: aggiunge alle voci i sotto-argomenti, che nei tentativi intermedi non servono.
function attempt({ frame, notes, exams, simulationDays }, { shares, othersShare }, withTopics = false) {
  const works = notes
    .filter((n) => n.kind !== 'simulazione')
    .flatMap((n) => [n, ...(n.phases || [])])
    .map((n) => {
      const theory = n.kind === 'teoria'
      const phase = isPhase(n.kind)
      // Un avanzo di esercizi sotto il quarto d'ora non merita una voce del piano
      const full = frame.goals.upTo.get(n)
      // I capitoli che escono di più all'esame perdono meno esercizi degli altri: di quelli che escono di
      // rado saltano prima quesiti e domande
      const own = frame.goals.focus.get(n.id) || 1
      const focus = SECOND_ROUND.has(n.kind) && own < 1 ? own / 2 : own
      const share = shares.get(n.subject_id) / 100
      // Un capitolo che esce all'esame non resta mai del tutto senza esercizi, se ce n'è per qualcuno
      // e qualche primo esercizio c'è sempre, perché apre le altre fasi
      const isDrill = share > 0 && !SECOND_ROUND.has(n.kind)
      const least = !isDrill ? 0 : Math.min(full, n.exam_weight ? LEAST_PRACTICE : n.staged ? MIN_PIECE : 0)
      // Una pratica scelta a mano si fa anche se la quota l'avrebbe lasciata fuori
      const wanted = n.plan_pin ? Math.min(full, n.minutes_done + pinMinutes(n)) : 0
      const target = theory || phase ? full : Math.max(least, wanted, round5(full * share ** (1 / focus)))
      const left = n.finished_on ? 0 : Math.max(0, target - n.minutes_done)
      return {
        id: n.id,
        subject_id: n.subject_id,
        kind: n.kind,
        theory,
        phase,
        focus,
        chapter: n.chapter,
        left: left >= MIN_PIECE ? left : (theory || phase) && left ? MIN_PIECE : 0,
        // Esercizi da fare prima di ripassare la teoria
        first: 0,
        target,
        full,
        // Pratica lasciata fuori dalla quota: riempie il tempo che nessuno usa
        spare: theory || phase || n.finished_on ? 0 : Math.max(0, full - Math.max(target, n.minutes_done)),
        note: n,
        finished_on: n.finished_on,
        reviews_done: n.reviews_done,
        review_on: n.review_on,
        cards: theory && !frame.goals.unreviewed.has(n) ? n.cards || 0 : 0,
        // Argomenti saputi già prima di cominciare: niente da studiare, ma le carte si mescolano
        known: theory && !n.outside && !frame.goals.minutes.get(n),
        // Fuori dall'obiettivo dei ripassi: niente flashcard
        skipCards: frame.goals.unreviewed.has(n),
        // Spostata a mano: non prima di questo giorno, e con pin quel giorno viene per prima
        from: n.plan_from || '',
        pin: n.plan_pin ? pinMinutes(n) : 0,
        reviewedOn: null,
        doneOn: null,
      }
    })
  const bySubject = new Map(
    exams.map(({ subjectId }) => {
      const list = studyOrder(works.filter((w) => w.subject_id === subjectId))
      return [subjectId, list.sort((a, b) => SECOND_ROUND.has(a.kind) - SECOND_ROUND.has(b.kind))]
    })
  )
  // Le fasi valgono per capitolo: esercizi e ripassi aspettano tutte le sue lezioni
  const chapters = new Map()
  for (const w of works) {
    const key = chapterOf(w)
    const c = chapters.get(key) || chapters.set(key, { theory: [], rivedi: [], memorizza: [], practice: [] }).get(key)
    c[w.theory ? 'theory' : w.phase ? w.kind : 'practice'].push(w)
    w.stage = c
  }
  for (const c of chapters.values()) {
    c.staged = c.rivedi.length > 0
    // Un tratto scelto a mano per la nota vale per la prima fase ancora aperta
    const seen = new Set()
    for (const w of [...c.theory, ...c.rivedi, ...c.memorizza]) {
      if (seen.has(w.id)) w.pin = 0
      else if (w.left) seen.add(w.id)
    }
    if (!c.theory.some((w) => (w.note.program || []).some((t) => !t.known && t.step <= 1))) continue
    const first = firstPractice(c.practice.map((w) => ({ id: w.id, kind: w.kind, minutes: w.target })))
    for (const w of c.practice) {
      const minutes = Math.min(w.left, (first.get(w.id) || 0) - w.note.minutes_done)
      w.first = minutes >= MIN_PIECE ? (w.left - minutes < MIN_PIECE ? w.left : minutes) : 0
    }
  }

  // Quanto lavoro di ogni esame non entra dopo l'esame precedente e va anticipato
  const early = new Map()
  let spill = 0
  for (let i = exams.length - 1; i >= 0; i--) {
    const previous = exams[i - 1]?.date || ''
    const window = frame.days.filter((d) => d.day > previous && d.day < exams[i].date)
    const list = bySubject.get(exams[i].subjectId)
    const reviews = sum(list.filter((w) => w.theory && w.left > 0 && !w.skipCards), allReviewMinutes)
    const free = sum(window, slotMinutes)
    early.set(exams[i].date, free ? Math.min(0.9, Math.max(othersShare, spill / free)) : 0)
    spill = Math.max(0, sum(list, (w) => w.left) + reviews + spill - free)
  }

  const theoryLeft = (subjectId) => sum(bySubject.get(subjectId), (w) => (w.theory ? w.left : 0))
  const theoryAtStart = new Map(exams.map((e) => [e.subjectId, theoryLeft(e.subjectId)]))
  // Quanta teoria manca quando arriva ogni simulazione, oltre la parte accettata (somma)
  const tooEarly = new Map(exams.map((e) => [e.subjectId, 0]))

  const result = []
  for (const d of frame.days) {
    for (const { subject_id: id } of d.fixed.filter((f) => f.type === 'simulazione')) {
      const open = theoryLeft(id) / (theoryAtStart.get(id) || 1)
      tooEarly.set(id, tooEarly.get(id) + Math.max(0, open - (1 - SIMULATION_THEORY)))
    }
    const upcoming = exams.filter((e) => e.date > d.day)
    const slots = d.slots.map((s) => ({ ...s }))
    const items = [...d.fixed]
    let free = slotMinutes(d)

    // Ripassi e carte mescolate: nel primo blocco breve del giorno, altrimenti in fondo
    const place = (minutes, item) => {
      const fits = (s) => s.end - s.start >= minutes
      const short = slots.find((s) => s.end - s.start <= 60 && fits(s))
      const slot = short || [...slots].reverse().find(fits)
      if (!slot) return false
      const start = short ? slot.start : slot.end - minutes
      items.push({ ...item, start, end: start + minutes })
      if (short) slot.start += minutes
      else slot.end -= minutes
      free -= minutes
      return true
    }
    let forReviews = free / 2
    const due = upcoming
      .flatMap((e) => bySubject.get(e.subjectId))
      .filter((w) => {
        const on = w.theory && !w.skipCards && nextReview(w)
        if (!on || on > d.day) return false
        forReviews -= reviewMinutes(w)
        return forReviews >= 0
      })
      .slice(0, MAX_REVIEWS_PER_DAY)
    for (const e of upcoming) {
      const own = due.filter((w) => w.subject_id === e.subjectId)
      const minutes = Math.max(MIX.min, sum(own, reviewMinutes))
      if (!own.length || !place(minutes, { type: 'ripasso', subject_id: e.subjectId, note_ids: own.map((w) => w.id) })) continue
      for (const w of own) Object.assign(w, reviewPatch(w, d.day), { reviewedOn: d.day })
    }
    const redo = upcoming
      .filter((e) => e.redo)
      .flatMap((e) => bySubject.get(e.subjectId))
      .filter((w) => REDO_KINDS.has(w.kind) && !w.reviews_done && w.review_on && w.review_on <= d.day)
      .sort((a, b) => a.review_on.localeCompare(b.review_on))[0]
    if (redo && free >= MIX.minFree) {
      const topics = withTopics ? { topics: redoTopics(redo, d.day) } : {}
      if (place(REDO_MINUTES, { type: 'rifai', subject_id: redo.subject_id, note_ids: [redo.id], ...topics })) redo.reviews_done = 1
    }
    const mix = mixOf(d.day, free, upcoming.map((e) => ({ subjectId: e.subjectId, works: bySubject.get(e.subjectId) })))
    if (mix) place(mix.minutes, { type: 'mescolate', subject_id: mix.subjectId, note_ids: mix.works.map((w) => w.id) })

    // La parte degli altri esami si decide giorno per giorno, senza riporti: il piano si
    // ricalcola ogni mattina e un riporto ripartirebbe sempre da zero
    const quota = round5(free * early.get(upcoming[0].date))
    const main = bySubject.get(upcoming[0].subjectId)
    const others = upcoming.slice(1).flatMap((e) => bySubject.get(e.subjectId))
    const othersLeft = sum(others, (w) => w.left)
    let forOthers = quota ? Math.min(Math.max(quota, OTHERS_MIN), OTHERS_MAX, round5(free / 2), othersLeft) : 0
    let forMain = free - forOthers
    // Con tre o più esami ognuno di quelli lontani ha il suo tempo, il resto va al secondo.
    // Se il primo è quasi finito, il tempo che lascia si divide anch'esso.
    const forOther = new Map()
    if (quota && upcoming.length > 2) {
      const spare = Math.max(0, forMain - sum(main, (w) => w.left))
      const far = upcoming.slice(2)
      const each = Math.max(FAR_MIN, round5((forOthers + spare) * FAR_SHARE))
      forOthers = Math.max(forOthers, Math.min(FAR_MIN * (far.length + 1), round5(free / 2), othersLeft))
      forMain = free - forOthers
      for (const e of far) forOther.set(e.subjectId, Math.min(each, sum(bySubject.get(e.subjectId), (w) => w.left)))
    }
    // Le altre materie aprono il secondo blocco del giorno: in fondo sarebbero le prime a saltare
    const othersFrom = d.blocks[1]?.start ?? Infinity
    const theoryLimit = forMain * (simulationDays.get(upcoming[0].subjectId) === CLOSE_SIMULATION_DAYS ? FAST_THEORY_SHARE : THEORY_SHARE)
    let theoryDone = 0

    let drills = 0
    const isOpen = (w) => w.left > 0 || w.doneOn === d.day
    const isToday = (w) => w.left > 0 && w.from <= d.day
    const pinned = () => upcoming.flatMap((e) => bySubject.get(e.subjectId)).find((w) => w.pin >= MIN_PIECE && isToday(w))
    const sameChapter = (a, b) => a.chapter === b.chapter && a.subject_id === b.subject_id
    const hasLeft = (w) => w.left > 0
    // La pratica di un capitolo comincia almeno il giorno dopo la fine della sua teoria. Poi le fasi in
    // ordine: primi esercizi, ripasso della teoria, altri esercizi e, da un altro giorno, la memorizzazione
    const isReady = (w) => {
      if (w.theory || !isToday(w)) return false
      const { stage } = w
      if (stage.theory.some(isOpen)) return false
      if (!stage.staged || w.first) return true
      if (stage.practice.some((p) => p.first)) return false
      if (w.kind === 'rivedi') return true
      if (stage.rivedi.some(hasLeft)) return false
      if (w.kind === 'memorizza') return !stage.rivedi.some(isOpen) && !stage.practice.some(hasLeft)
      return !SECOND_ROUND.has(w.kind) || !stage.practice.some((p) => DRILLS.has(p.kind) && hasLeft(p))
    }
    // Seconda parte del lavoro di un capitolo, che fa anche da ripasso
    const isLate = (w) => (w.stage.staged ? !w.first && w.kind !== 'rivedi' : SECOND_ROUND.has(w.kind))
    const next = (list, theoryFirst) => {
      const theory = list.find((w) => w.theory && isToday(w))
      const ready = list.filter(isReady)
      let practice = ready.find((w) => !isLate(w)) || ready[0]
      if (practice && !isLate(practice) && drills >= DRILLS_IN_ROW) {
        const isDrill = (w) => DRILLS.has(w.kind)
        const second = ready.find(
          (w) =>
            isLate(w) &&
            w.subject_id === practice.subject_id &&
            (w.stage.staged || !list.some((x) => isDrill(x) && sameChapter(x, w) && isOpen(x)))
        )
        practice = second || practice
      }
      return theoryFirst ? theory || practice : practice || theory
    }

    // Tempo che resterebbe vuoto: va alla pratica che la quota aveva lasciato fuori
    const fill = () => {
      for (const e of upcoming) {
        const list = bySubject.get(e.subjectId)
        const work = list.find(
          (w) => w.spare >= MIN_PIECE && !w.left && w.from <= d.day && !list.some((t) => t.theory && sameChapter(t, w) && isOpen(t))
        )
        if (!work) continue
        work.target = work.full
        work.left = work.spare
        work.spare = 0
        return work
      }
      return null
    }

    // Flashcard di un argomento appena finito: subito dopo, o all'inizio del prossimo tratto. Se oggi non
    // c'è più posto restano fra i ripassi di domani.
    const justFinished = []
    const placeCards = (slot) => {
      while (justFinished.length) {
        const [work] = justFinished
        const minutes = reviewMinutes(work)
        if (slot.end - slot.start < minutes) return
        justFinished.shift()
        items.push({ type: 'ripasso', fresh: true, subject_id: work.subject_id, note_ids: [work.id], start: slot.start, end: slot.start + minutes })
        slot.start += minutes
        if (main.includes(work)) forMain -= minutes
        else forOthers -= minutes
        Object.assign(work, reviewPatch(work, d.day), { reviewedOn: d.day })
      }
    }

    for (const [i, slot] of slots.entries()) {
      placeCards(slot)
      while (slot.end - slot.start >= MIN_PIECE) {
        const othersTurn = slot.start >= othersFrom && forOthers >= MIN_PIECE
        const chosen = pinned()
        let work = chosen || (forMain >= MIN_PIECE && !othersTurn ? next(main, theoryDone < theoryLimit) : null)
        let secondary = Boolean(chosen) && !main.includes(chosen)
        if (!work) {
          const far = [...forOther].find(([, minutes]) => minutes >= MIN_PIECE)
          work = (far && next(bySubject.get(far[0]), true)) || next(others, true)
          secondary = true
        }
        // Finito il tempo degli altri esami, quello che avanza torna al primo
        if (!work) work = next(main, false) || fill()
        if (!work) break
        if (!work.theory) drills = isLate(work) ? 0 : drills + 1
        // Dei primi esercizi si fa solo la loro parte
        const part = work.first || work.left
        const over = part - (slot.end - slot.start)
        if (over > 0 && over <= BREAK_SHIFT) moveBreak(slots, i, Math.ceil(over / 5) * 5)
        let minutes = Math.min(part, slot.end - slot.start)
        if (chosen) minutes = Math.min(minutes, chosen.pin)
        else if (!secondary && forOthers >= MIN_PIECE && forMain >= MIN_PIECE) minutes = Math.min(minutes, round5(forMain))
        const reserved = secondary ? forOther.get(work.subject_id) || 0 : 0
        if (reserved >= MIN_PIECE && !chosen) minutes = Math.min(minutes, reserved)
        else if (othersTurn && !chosen) minutes = Math.min(minutes, round5(forOthers))
        // Niente avanzi più corti di un quarto d'ora: si accorcia questa voce o si allunga l'avanzo
        const rest = part - minutes
        const short = rest > 0 && rest < MIN_PIECE ? MIN_PIECE - rest : 0
        if (short && minutes - short >= MIN_PIECE) minutes -= short
        const from = work.target - work.left
        items.push({
          type: work.kind,
          subject_id: work.subject_id,
          note_ids: [work.id],
          start: slot.start,
          end: slot.start + minutes,
          ...(work.first ? { first: true } : {}),
          ...(withTopics ? { pieces: piecesBetween(sectionSpans(topicsOf(work.note), work.target), from, from + minutes) } : {}),
        })
        slot.start += minutes
        work.left -= minutes
        if (work.first) work.first = work.first - minutes >= MIN_PIECE ? work.first - minutes : 0
        const reached = reachedBy(work, items.at(-1))
        if (reached) items.at(-1).next = reached
        // Fatto il suo tratto, il resto di una nota scelta a mano torna nell'ordine del piano
        if (chosen) work.pin = Math.max(0, work.pin - minutes)
        if (REDO_KINDS.has(work.kind) && !work.reviews_done) work.review_on = shiftISO(d.day, REDO_AFTER_DAYS)
        if (work.left > 0) work.left = Math.max(MIN_PIECE, work.left)
        if (secondary) {
          forOthers -= minutes
          if (reserved) forOther.set(work.subject_id, reserved - minutes)
        } else {
          forMain -= minutes
          if (work.theory) theoryDone += minutes
        }
        if (work.left <= 0) {
          work.doneOn = d.day
          if (work.theory) {
            work.finished_on = d.day
            if (work.cards && !work.reviews_done) justFinished.push(work)
            placeCards(slot)
          } else if (work.kind === 'memorizza') {
            // Le carte appena memorizzate cominciano i loro ripassi, se non l'avevano già fatto
            const theory = work.stage.theory.find((t) => t.id === work.id)
            if (theory.cards && !theory.finished_on) Object.assign(theory, { finished_on: d.day, reviews_done: 1, review_on: null })
          }
          // Finito un argomento a ridosso della pausa, la pausa si anticipa
          const left = slot.end - slot.start
          if (left > 0 && left <= BREAK_SHIFT && moveBreak(slots, i, -left)) break
        }
      }
    }
    // Il lavoro di una materia dopo il suo esame non serve più
    for (const e of exams) {
      if (e.date === shiftISO(d.day, 1)) {
        for (const w of bySubject.get(e.subjectId)) {
          w.missed = w.left
          w.left = 0
        }
      }
    }
    items.sort((a, b) => a.start - b.start)
    result.push({ day: d.day, items })
  }
  // Gli avanzi di un quarto d'ora non contano come lavoro che non entra
  const missedTheory = (list) => sum(list, (w) => (w.theory && w.missed > MIN_PIECE ? w.missed : 0))
  const missedPhases = (list) => sum(list, (w) => (w.phase ? w.missed || 0 : 0))
  const practice = works.filter((w) => !w.theory && !w.phase && !w.note.finished_on)
  const out = (w) => Math.min(w.full, w.spare + (w.missed || 0))
  return {
    days: result,
    missing: missedTheory(works),
    missingTheory: new Map([...bySubject].map(([id, list]) => [id, missedTheory(list)])),
    missingPhases: new Map([...bySubject].map(([id, list]) => [id, missedPhases(list)])),
    // Pratica che resta fuori, per materia
    cuts: new Map(exams.map((e) => [e.subjectId, sum(practice.filter((w) => w.subject_id === e.subjectId), out)])),
    // Quanto si perde a lasciarla fuori: i primi esercizi di un capitolo valgono più degli ultimi,
    // quindi è meglio un po' di pratica in tutti i capitoli che tutta in pochi
    // All'esame più vicino contano di più: per gli altri c'è ancora tempo di recuperare
    loss: sum(practice, (w) => {
      const lost = Math.max(1, w.focus) * (w.full - Math.sqrt(w.full * (w.full - out(w))))
      return w.subject_id === exams[0].subjectId ? lost * NEXT_EXAM_WEIGHT : lost
    }),
    tooEarly,
  }
}

// Stato a cui arrivano nel Programma gli argomenti di un capitolo quando si fa questa voce, l'ultima della sua fase
function reachedBy({ stage, first, theory, kind }, item) {
  if (!stage.staged || theory || kind === 'memorizza') return null
  if (item.first) return first || stage.practice.some((p) => p.first) ? null : 'studied'
  return [...stage.rivedi, ...stage.practice].some((w) => w.left > 0) ? null : 'to_consolidate'
}

// Piano migliore con una certa disposizione delle simulazioni: senza un'indicazione valgono i giorni
// di SIMULATION_DAYS.
// Prova tutte le quote di esercizi uguali per tutti gli esami, poi alza o abbassa quelle delle singole
// materie finché il piano migliora.
function bestPlan(options, simulationDays) {
  const { notes, exams } = options
  const { days, unplaced } = buildDays(options, simulationDays)
  const frame = { days, goals: options.goals }
  const setup = { frame, notes, exams, simulationDays }
  const tryShares = (shares, othersShare) => {
    const plan = { setup, shares, othersShare, unplaced, ...attempt(setup, { shares, othersShare }) }
    return { ...plan, cost: planCost(plan) }
  }
  let best = null
  // Se non entra tutta la teoria, tutto il tempo va prima all'esame più vicino
  for (const othersShare of [OTHERS_SHARE, 0]) {
    for (let share = 100; share >= 0 && !(best && !best.cost); share -= SHARE_STEP) {
      const plan = tryShares(new Map(exams.map((e) => [e.subjectId, share])), othersShare)
      if (!best || plan.cost < best.cost) best = plan
    }
    if (!best.missing) break
  }
  let open = exams.length > 1 ? exams.flatMap((e) => [[e.subjectId, SHARE_STEP], [e.subjectId, -SHARE_STEP]]) : []
  while (open.length) {
    open = open.filter(([id, step]) => {
      const share = best.shares.get(id) + step
      if (share < 0 || share > 100) return false
      const plan = tryShares(new Map(best.shares).set(id, share), best.othersShare)
      if (plan.cost >= best.cost) return false
      best = plan
      return true
    })
  }
  return best
}

// Quanto perde un piano, in minuti: teoria che non entra, ripassi e memorizzazione saltati, simulazioni
// senza posto o su argomenti non ancora studiati, esercizi lasciati fuori
function planCost({ missing, missingPhases, tooEarly, unplaced, loss }) {
  const early = sum([...tooEarly.values()], (n) => n)
  return missing * 10 + sum([...missingPhases.values()], (n) => n) * PHASE_WEIGHT + (unplaced.length + early) * SIMULATION_MINUTES + loss
}

// Piano da `from` all'ultimo esame. blocksOn(iso) dà i blocchi dell'Orario di un giorno,
// fromMinutes l'ora da cui contare il primo giorno. Restituisce:
// - days: [{ day, items }]; le voci di una nota hanno pieces, da togliere con byLesson() o withCover()
// - share: parte degli esercizi rimasti, fino agli obiettivi, che entra (0-100); cut: i minuti di esercizi che restano fuori
// - shares: la stessa quota materia per materia (Map id → 0-100)
// - reach: dove si arriva, Map id → { teoria, esercizi, ripassi } (0-100 di tutto il lavoro della materia, con
//   quello già fatto; null se non ce n'è); practice: lo stesso per gli esercizi di tutte le materie insieme
// - missing e missingTheory (Map per materia): minuti di teoria che non entrano nemmeno senza esercizi;
//   missingPhases: lo stesso per ripasso della teoria e memorizzazione
// - unplaced: simulazioni senza un posto
export function buildPlan({ notes, exams, blocksOn, from, fromMinutes = 0 }) {
  const active = exams.filter((e) => e.date > from)
  if (!active.length) {
    return { days: [], share: 100, shares: new Map(), reach: new Map(), practice: null, missing: 0, missingTheory: new Map(), missingPhases: new Map(), cut: 0, unplaced: [] }
  }
  const subjects = new Set(active.map((e) => e.subjectId))
  const used = notes.filter((n) => subjects.has(n.subject_id))
  const goals = goalLimits(used, active)
  const options = { notes: used, exams: active, goals, blocksOn, from, fromMinutes }
  let simulationDays = new Map()
  let best = bestPlan(options, simulationDays)
  // Una simulazione su argomenti non ancora studiati serve a poco: si prova a finire prima la teoria.
  // Se una non trova posto si provano altri giorni. Si tiene la disposizione che perde meno.
  for (const { subjectId } of active) {
    for (const choice of [SPREAD_SIMULATION_DAYS, CLOSE_SIMULATION_DAYS]) {
      const isOut = best.unplaced.some((n) => n.subject_id === subjectId)
      if (!isOut && (choice === SPREAD_SIMULATION_DAYS || !best.tooEarly.get(subjectId))) continue
      const trial = new Map(simulationDays).set(subjectId, choice)
      const next = bestPlan(options, trial)
      if (next.cost < best.cost) [best, simulationDays] = [next, trial]
    }
  }
  const { missing, missingTheory, missingPhases, cuts, unplaced } = best
  const { days } = attempt(best.setup, best, true)
  const practice = used.filter((n) => isPractice(n) && !n.finished_on)
  const shareOf = (list, cut) => (cut >= EXTRA_MIN ? Math.floor((1 - cut / sum(list, (n) => goals.limits.get(n))) * 100) : 100)
  const cut = sum([...cuts.values()], (m) => m)
  // Minuti fatti alla fine, sul totale: quello che manca adesso, meno quello che il piano fa entrare
  const inGoal = (id, test) => sum(used.filter((n) => n.subject_id === id).flatMap((n) => [n, ...(n.phases || [])]).filter(test), (n) => goals.limits.get(n))
  const percentOf = ({ whole, left }, planned) => (whole ? Math.min(100, Math.max(0, Math.floor(((whole - left + planned) / whole) * 100 + 0.01))) : null)
  const drillsIn = (id) => inGoal(id, (n) => isPractice(n) && !isPhase(n.kind)) - cuts.get(id)
  const reach = new Map(
    active.map(({ subjectId: id }) => {
      const { teoria, esercizi, ripassi } = goals.totals.get(id)
      return [
        id,
        {
          teoria: percentOf(teoria, inGoal(id, (n) => n.kind === 'teoria') - missingTheory.get(id)),
          esercizi: percentOf(esercizi, drillsIn(id)),
          ripassi: percentOf(ripassi, inGoal(id, (n) => isPhase(n.kind)) - missingPhases.get(id)),
        },
      ]
    })
  )
  const drills = active.map(({ subjectId }) => goals.totals.get(subjectId).esercizi)
  return {
    days,
    share: shareOf(practice, cut),
    shares: new Map([...cuts].map(([id, m]) => [id, shareOf(practice.filter((n) => n.subject_id === id), m)])),
    reach,
    practice: percentOf({ whole: sum(drills, (d) => d.whole), left: sum(drills, (d) => d.left) }, sum(active, (e) => drillsIn(e.subjectId))),
    missing,
    missingTheory,
    missingPhases,
    cut,
    unplaced,
  }
}

// Quanto entrerebbe con `minutes` di studio in più in ogni giorno che ha già ore di studio.
// Le ore aggiunte stanno dopo mezzanotte solo per non sovrapporsi: contano come durata.
export function planWithMoreTime(options, minutes) {
  const extra = { is_study: true, start_minutes: 24 * 60, end_minutes: 24 * 60 + minutes }
  const blocksOn = (day) => {
    const blocks = options.blocksOn(day)
    return blocks.some((b) => b.is_study) ? [...blocks, extra] : blocks
  }
  const { share, practice, missing } = buildPlan({ ...options, blocksOn })
  return { minutes, share, practice, missing }
}

// Note come saranno a fine giornata se si completa quello che resta da fare oggi
export function afterItems(notes, items, day) {
  const byId = new Map(notes.map((n) => [n.id, n]))
  for (const item of items.filter((i) => !i.done)) {
    for (const id of item.note_ids) {
      const note = byId.get(id)
      if (note) byId.set(id, { ...note, ...progressPatch(note, item, day, true) })
    }
    if (isPhase(item.type)) {
      const note = byId.get(item.note_ids[0])
      const seen = new Set((item.cover || []).filter(([, upto]) => upto >= 1).map(([key]) => key))
      const mark = item.type === 'rivedi' ? { re: true } : { step: MASTERED }
      if (note?.program) byId.set(note.id, withPhases({ ...note, program: note.program.map((t) => (seen.has(t.id) ? { ...t, ...mark } : t)) }))
    }
    // Finiti i primi esercizi il capitolo passa alla fase dopo, qualunque sia la loro quota domani
    if (item.next === 'studied') {
      const chapter = chapterOf(byId.get(item.note_ids[0]) || {})
      for (const note of [...byId.values()].filter((n) => n.program && chapterOf(n) === chapter)) {
        byId.set(note.id, withPhases({ ...note, program: note.program.map((t) => ({ ...t, step: Math.max(2, t.step) })) }))
      }
    }
  }
  return [...byId.values()]
}

// Lavoro in più per arrivare agli obiettivi: quello che il piano lascia fuori (esercizi, teoria e
// simulazioni), diviso fra i giorni di studio di ogni esame. days: [{ day, items }] con le voci
// ancora da fare. Un esercizio si propone quando il piano ne ha finito la sua parte e la teoria del
// capitolo è stata studiata. Restituisce una Map giorno → voci: contano come durata, senza orario
// (start è sempre 0).
export function extraPlan({ notes, exams, days, blocksOn }) {
  const { limits, upTo } = goalLimits(notes, exams)
  const planned = new Map()
  for (const { day, items } of days) {
    for (const item of items.filter((i) => !['ripasso', 'mescolate', 'rifai', 'correzione', 'finale'].includes(i.type))) {
      for (const id of item.note_ids) {
        const key = `${id} ${item.type}`
        planned.set(key, { minutes: (planned.get(key)?.minutes || 0) + item.end - item.start, last: day })
      }
    }
  }
  const examDays = new Set(exams.map((e) => e.date))
  const out = new Map()
  for (const { subjectId, date } of exams) {
    const window = days.filter(
      (d) => d.day < shiftISO(date, -1) && !examDays.has(d.day) && blocksOn(d.day).some((b) => b.is_study)
    )
    const own = notes.filter((n) => n.subject_id === subjectId).flatMap((n) => [n, ...(n.phases || [])])
    const plannedFor = (n) => planned.get(`${n.id} ${n.kind}`)
    const tasks = own
      .map((note) => ({
        note,
        left: limits.get(note) - (plannedFor(note)?.minutes || 0),
        last: plannedFor(note)?.last || '',
      }))
      .filter((t) => t.left >= EXTRA_MIN)
      // Prima i capitoli finiti da più tempo, e fra questi la teoria e gli esercizi
      .sort((a, b) => rank(a.note) - rank(b.note) || a.last.localeCompare(b.last))
    const theoryDone = new Map(
      own
        .filter((n) => n.kind === 'teoria')
        .map((n) => [n, tasks.some((t) => t.note === n) ? '9999' : plannedFor(n)?.last || ''])
    )
    window.forEach(({ day }, i) => {
      const isReady = ({ note, left, last }) => {
        if (left < EXTRA_MIN || last > day) return false
        if (note.kind === 'teoria') return true
        if (note.kind === 'simulazione') return window.length - i <= EXTRA_SIMULATION_DAYS
        return ![...theoryDone].some(([t, done]) => t.chapter === note.chapter && done >= day)
      }
      let quota = sum(tasks, (t) => t.left) / (window.length - i)
      while (quota >= EXTRA_MIN) {
        const task = tasks.find(isReady)
        if (!task) break
        const { note, left } = task
        let minutes = note.kind === 'simulazione' ? left : Math.min(left, STUDY_STRETCH, Math.max(MIN_PIECE, round5(quota)))
        if (left - minutes < MIN_PIECE) minutes = left
        const from = upTo.get(note) - left
        const pieces = piecesBetween(sectionSpans(topicsOf(note), noteMinutes(note)), from, from + minutes)
        const item = { type: note.kind, subject_id: subjectId, note_ids: [note.id], start: 0, end: minutes, pieces }
        out.set(day, [...(out.get(day) || []), item])
        task.left -= minutes
        quota -= minutes
        if (task.left < EXTRA_MIN && theoryDone.has(note)) theoryDone.set(note, day)
      }
    })
  }
  return out
}

const rank = (note) => (note.kind === 'teoria' ? 0 : note.kind === 'simulazione' ? 2 : 1)
