// Quanto pesa ogni capitolo nei temi d'esame (plan_notes.exam_weight, in % dei punti) e quali capitoli
// servono prima di un altro (plan_notes.needs). Funzioni pure: main.js legge i PDF e salva le differenze.
//
// I temi sono i PDF di tipo «esami» (course-pdf.js). Ogni quesito va al capitolo che usa le sue stesse
// parole: quelle della nota di teoria e dei suoi esercizi. Vale per ogni materia che ha note divise in
// capitoli e almeno qualche tema con il testo selezionabile; le scansioni si saltano.
import { stems } from '../src/utils/words.js'

const QUESTION = /^\s*(?:(?:domanda|esercizio|quesito|problema)\s*\d+|(?:[A-Z]\s?[.-]?\s?)?\d{1,2}\s?[.)]\s)/i
const POINTS = /punt[io]\s*\]?\s*[:=]?\s*(\d+(?:[.,]\d+)?)|(\d+(?:[.,]\d+)?)\s*punt/i
// I punti stanno nelle prime righe del quesito
const POINTS_LINES = 3
// Le prove a metà corso chiedono solo una parte del programma
const PARTIAL = /parzial|it[ie]nere/i
const HEAD_CHARS = 400
// Fuori da questi limiti non è un tema d'esame, ma un programma o una raccolta
const MIN_QUESTIONS = 3
const MAX_QUESTIONS = 40
// Con meno temi le percentuali sarebbero a caso
const MIN_EXAMS = 3
// I temi cambiano con gli anni: contano gli ultimi, a partire dal più recente
const RECENT_YEARS = 2
const SAME_EXAM = 0.8
// Di un quesito bastano le prime parole: dopo ci sono risposte e soluzioni
const WORDS_KEPT = 80
const WORDS_USED = 40
const MIN_WORDS = 2
const MIN_RARITY = 0.2
const TITLE_BONUS = 20
const SMOOTHING = 300
// Una piccola oscillazione dopo la correzione di una nota non merita un salvataggio
const MIN_CHANGE = 2

const PRACTICE = new Set(['esercizi', 'quesiti', 'domande', 'codice'])
const REQUIRES = /(?:^|[-·])[ \t]*\**(prerequisiti|prima|usa)\**[ \t]*:([^\n]*?)(?=\s·\s*\**\p{L}[^[\]:·]*:|$)/gimu

// Righe di una pagina dal testo di pdf.js: non sempre segna la fine della riga, quindi conta l'altezza
export function pageText(items) {
  let text = ''
  let y = null
  for (const item of items) {
    if (item.str === undefined) continue
    const height = item.transform[5]
    if (y !== null && item.str.trim() && Math.abs(height - y) > 6 && !text.endsWith('\n')) text += '\n'
    text += item.str
    if (item.hasEOL) text += '\n'
    if (item.str.trim()) y = height
  }
  return text
}

function yearOf(path, text) {
  const inName = [...path.split('/').pop().matchAll(/20\d\d/g)].at(-1) || path.match(/20\d\d(?!.*20\d\d)/)
  if (inName) return Number(inName[0])
  const short = path.match(/[\s-](\d\d)\.pdf$/i)
  return short ? 2000 + Number(short[1]) : Number(text.slice(0, HEAD_CHARS).match(/20\d\d/)?.[0] || 0)
}

// Tema d'esame ridotto a quello che serve: { year, partial, questions: [{ points, words }] }
export function readExam(path, text) {
  const blocks = []
  for (const line of text.split('\n')) {
    if (QUESTION.test(line)) blocks.push([])
    blocks.at(-1)?.push(line)
  }
  const pointsOf = (lines) => {
    const found = lines.slice(0, POINTS_LINES).join(' ').match(POINTS)
    return found ? Number((found[1] || found[2]).replace(',', '.')) : null
  }
  // Se i quesiti hanno i punti, un numero senza punti è una domanda o una soluzione di quello prima
  const scored = blocks.filter(pointsOf).length >= MIN_QUESTIONS
  const joined = []
  for (const lines of blocks) {
    if (scored && joined.length && !pointsOf(lines)) joined.at(-1).push(...lines)
    else joined.push([...lines])
  }
  return {
    year: yearOf(path, text),
    partial: PARTIAL.test(path.split('/').pop()) || PARTIAL.test(text.slice(0, HEAD_CHARS)),
    questions: joined.map((lines) => ({
      points: pointsOf(lines),
      words: [...new Set(stems(lines.join('\n')))].slice(0, WORDS_KEPT),
    })),
  }
}

// Temi da contare: completi, recenti e ognuno una volta sola (lo stesso tema con e senza soluzioni)
export function chooseExams(exams) {
  const valid = exams.filter((e) => e.questions.length >= MIN_QUESTIONS && e.questions.length <= MAX_QUESTIONS)
  const complete = valid.filter((e) => !e.partial)
  const usable = complete.length >= MIN_EXAMS ? complete : valid
  const last = Math.max(...usable.map((e) => e.year))
  const recent = usable.filter((e) => e.year > last - RECENT_YEARS)
  const chosen = []
  for (const exam of recent.length >= MIN_EXAMS ? recent : usable) {
    const words = new Set(exam.questions.flatMap((q) => q.words))
    const same = chosen.some((c) => {
      const common = [...words].filter((w) => c.words.has(w)).length
      return common / (words.size + c.words.size - common) >= SAME_EXAM
    })
    if (!same) chosen.push({ exam, words })
  }
  return chosen.map((c) => c.exam)
}

function countWords(text, title) {
  const words = new Map()
  const add = (w, n) => words.set(w, (words.get(w) || 0) + n)
  stems(text).forEach((w) => add(w, 1))
  stems(title).forEach((w) => add(w, TITLE_BONUS))
  return words
}

const total = (words) => [...words.values()].reduce((a, b) => a + b, 0)

// Quanto conta ogni parola nei quesiti, da 0 a 1: quelle che ci sono quasi sempre («nessuna delle
// altre risposte è corretta») non dicono di che cosa parlano
function rarity(questions) {
  const spread = new Map()
  for (const { words } of questions) for (const w of words) spread.set(w, (spread.get(w) || 0) + 1)
  return (w) => Math.log(questions.length / (spread.get(w) || 1)) / Math.log(questions.length)
}

// chapters: [{ chapter, title, text }]. Restituisce la funzione che dà il capitolo di un quesito, o null
function classifier(chapters, questions) {
  const weightOf = rarity(questions)
  const docs = chapters.map(({ chapter, title, text }) => {
    const words = countWords(text, title)
    return { chapter, words, length: total(words) }
  })
  const all = new Map()
  for (const { words } of docs) for (const [w, n] of words) all.set(w, (all.get(w) || 0) + n)
  const size = total(all)
  return (question) => {
    const known = question.words.filter((w) => all.has(w) && weightOf(w) >= MIN_RARITY).slice(0, WORDS_USED)
    if (known.length < MIN_WORDS) return null
    let best = null
    for (const { chapter, words, length } of docs) {
      const score = known.reduce((tot, w) => {
        const usual = all.get(w) / size
        return tot + weightOf(w) * Math.log(((words.get(w) || 0) + SMOOTHING * usual) / (length + SMOOTHING) / usual)
      }, 0)
      if (!best || score > best.score) best = { chapter, score }
    }
    return best.chapter
  }
}

// Peso di ogni capitolo: Map capitolo → % media dei punti di un tema. null se i temi non bastano.
export function examWeights(chapters, exams) {
  const chosen = chooseExams(exams)
  if (chosen.length < MIN_EXAMS || chapters.length < 2) return null
  const chapterOf = classifier(chapters, chosen.flatMap((e) => e.questions))
  const weights = new Map(chapters.map((c) => [c.chapter, 0]))
  for (const { questions } of chosen) {
    const placed = questions.map((q) => ({ chapter: chapterOf(q), points: q.points ?? 1 })).filter((q) => q.chapter !== null)
    const points = placed.reduce((tot, q) => tot + q.points, 0)
    for (const q of placed) weights.set(q.chapter, weights.get(q.chapter) + (100 * q.points) / points / chosen.length)
  }
  return weights
}

// Capitoli che servono prima di ognuno: Map capitolo → [capitoli]. Valgono i «Prerequisiti» scritti
// nella nota oppure, se non ci sono, «Prima» e «Usa». Se la materia non ne ha, il capitolo precedente.
// theory: [{ chapter, name, text }] nell'ordine delle lezioni
export function chapterNeeds(theory) {
  const byName = new Map(theory.map((t) => [t.name, t.chapter]))
  const found = theory.map((t) => {
    const labels = [...t.text.matchAll(REQUIRES)].map((m) => ({ label: m[1].toLowerCase(), text: m[2] }))
    const explicit = labels.filter((l) => l.label === 'prerequisiti')
    const chapters = (explicit.length ? explicit : labels)
      .flatMap((l) => [...l.text.matchAll(/\[\[([^\]|#]+)/g)])
      .map((m) => byName.get(m[1].trim().split('/').pop().replace(/\.md$/i, '')))
      .filter((c) => c !== undefined && c !== t.chapter)
    return [t.chapter, [...new Set(chapters)]]
  })
  if (found.some(([, needs]) => needs.length)) {
    // Due note che si richiamano a vicenda: vale l'ordine delle lezioni
    const needs = new Map(found)
    const order = theory.map((t) => t.chapter)
    const isLoop = (c, base) => order.indexOf(base) > order.indexOf(c) && needs.get(base).includes(c)
    return new Map(found.map(([c, list]) => [c, list.filter((base) => !isLoop(c, base))]))
  }
  return new Map(theory.map((t, i) => [t.chapter, i ? [theory[i - 1].chapter] : []]))
}

// Righe del piano di una materia da aggiornare. rows: sue righe di plan_notes, files: Map percorso →
// { name, text }, exams: temi letti con readExam. Restituisce { updates: [{ id, patch }], exams: quanti temi }.
export function weightChanges(rows, files, exams) {
  const theory = rows
    .filter((r) => r.kind === 'teoria' && r.chapter && files.has(r.vault_path))
    .sort((a, b) => a.position - b.position)
    .map((r) => ({ chapter: r.chapter, ...files.get(r.vault_path) }))
  const practice = (chapter) =>
    rows.filter((r) => r.chapter === chapter && PRACTICE.has(r.kind) && files.has(r.vault_path)).map((r) => files.get(r.vault_path).text)
  const weights = examWeights(
    theory.map((t) => ({ chapter: t.chapter, title: t.name, text: [t.text, ...practice(t.chapter)].join('\n') })),
    exams
  )
  const needs = chapterNeeds(theory)
  const updates = []
  for (const row of rows) {
    const patch = {}
    if (weights?.has(row.chapter)) {
      const weight = Math.round(weights.get(row.chapter))
      const saved = row.exam_weight
      if (saved === null || Math.abs(weight - saved) >= MIN_CHANGE || !weight !== !saved) patch.exam_weight = weight
    }
    const wanted = row.kind === 'teoria' ? needs.get(row.chapter) : null
    if (wanted && wanted.join('|') !== (row.needs || []).join('|')) patch.needs = wanted
    if (Object.keys(patch).length) updates.push({ id: row.id, patch })
  }
  return { updates, exams: weights ? chooseExams(exams).length : 0 }
}
