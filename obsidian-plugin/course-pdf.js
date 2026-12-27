// Regole per collegare da soli i PDF del corso (tabella program_files). Funzioni pure.
// I PDF stanno in «<Materia>/Materiale del corso». Quelli delle lezioni vanno sulla loro lezione del
// Programma, gli altri nel Materiale d'esame divisi per tipo. url resta vuoto: si aprono in Obsidian.
import { stems } from '../src/utils/words.js'
import { normalizeName } from './plan-notes.js'

const MATERIAL_FOLDER = /^materiale\b/
// Libri, vecchie versioni e raccolte di più lezioni; i cheatsheet si collegano come tali
const SKIP_FOLDERS = /^(libri|versione|vecchie versioni)\b/
const SKIP_NAMES = /^lezioni\b|\bcheatsheet$/
const LESSON_FOLDER = /^lezioni?\b/
const LESSON_NAME = /^(?:lezione|lez)[\s_.-]*0*(\d+)(?!\d)/
const NUMBERED = /^0*(\d+)\s*(?:bis|tris|ter|[a-z])?\s*[-–_.]/
const CATEGORIES = [
  [/\besam[ei]\b|\btem[ai] d'esame\b|\bappell[oi]\b|\bprov[ae] (in itinere|parzial[ei])\b|\bparzial[ei]\b/, 'esami'],
  [/\besercizi|\besercitazion|\blaborator/, 'esercizi'],
  [/\bdomande\b|\bquesiti\b/, 'teoria'],
]
const GUIDES = /^(presentazione|programma|modalita|formulario|guida)\b/
const TITLE_WEIGHT = 2
const MIN_LEAD = 1.2

const plain = (text) =>
  text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[’`]/g, "'")
    .toLowerCase()
    .trim()
const compareNames = (a, b) => a.localeCompare(b, 'it', { numeric: true })

// { folder, title, lesson: numero o null, isLesson, category }, oppure null se non è un PDF del corso
export function classifyPdf(path) {
  const parts = path.split('/')
  if (!/\.pdf$/i.test(path) || parts.length < 3 || /^[_.]/.test(parts[0])) return null
  const [folder, material, ...rest] = parts
  if (!MATERIAL_FOLDER.test(normalizeName(material))) return null
  const title = rest.pop().replace(/\.pdf$/i, '').trim()
  const name = plain(title)
  const folders = rest.map(normalizeName)
  if (SKIP_NAMES.test(name) || folders.some((f) => SKIP_FOLDERS.test(f))) return null
  const named = name.match(LESSON_NAME)
  const isLesson = !!named || folders.some((f) => LESSON_FOLDER.test(f))
  const number = named || (isLesson && name.match(NUMBERED))
  // La cartella conta più del nome, tranne che per guide e formulari
  const kindOf = (text) => CATEGORIES.find(([re]) => re.test(text))?.[1]
  const category = isLesson ? null : GUIDES.test(name) ? 'guide' : folders.map(kindOf).find(Boolean) || kindOf(name) || 'guide'
  return { folder, title, isLesson, lesson: number ? Number(number[1]) : null, category }
}

const lessonNumber = (title) => {
  const found = plain(title).match(LESSON_NAME)
  return found ? Number(found[1]) : null
}

// Argomento a cui va il PDF di una lezione: quello con lo stesso numero oppure, se il Programma non
// è diviso in lezioni, quello con il titolo più simile. null se non si capisce.
function lessonItem(file, items) {
  const lessons = items.filter((i) => lessonNumber(i.title) !== null)
  if (lessons.length && file.lesson !== null) return lessons.find((i) => lessonNumber(i.title) === file.lesson) || null
  const words = [...new Set(stems(file.title))]
  const docs = items.map((item) => {
    const inside = new Set(items.filter((i) => i.parent_id === item.id).flatMap((i) => stems(i.title)))
    return { item, title: new Set(stems(item.title)), inside }
  })
  const spread = (w) => docs.filter((d) => d.title.has(w) || d.inside.has(w)).length
  const weight = new Map(words.map((w) => [w, Math.log(1 + items.length / (spread(w) || 1))]))
  const ranked = docs
    .map(({ item, title, inside }) => {
      const found = words.reduce((tot, w) => tot + weight.get(w) * (title.has(w) ? TITLE_WEIGHT : inside.has(w) ? 1 : 0), 0)
      // A parità vale il titolo più corto, cioè più vicino a quello del PDF
      return { item, inTitle: words.some((w) => title.has(w)), score: found / Math.sqrt(title.size || 1) }
    })
    .filter((r) => r.inTitle)
    .sort((a, b) => b.score - a.score)
  const [best, second] = ranked
  return best && best.score >= MIN_LEAD * (second?.score || 0) ? best.item : null
}

// PDF da aggiungere e da spostare per una materia.
// files: PDF della materia [{ path, ...classifyPdf }], rows: sue righe di program_files,
// items: suoi argomenti, skip: percorsi già aggiunti una volta (se mancano sono stati tolti a mano).
// Restituisce { inserts, moves: [{ id, program_item_id }] }: una lezione senza il suo argomento sta
// nel Materiale d'esame e si sposta quando l'argomento compare.
export function pdfChanges({ subjectId, files, rows, items, skip }) {
  const inserts = []
  const moves = []
  for (const file of [...files].sort((a, b) => compareNames(a.path, b.path))) {
    const row = rows.find((r) => r.vault_path === file.path)
    const waiting = row && !row.url && !row.program_item_id && file.isLesson
    if (row ? !waiting : skip.has(file.path)) continue
    const item = file.isLesson ? lessonItem(file, items) : null
    if (!row) {
      inserts.push({
        subject_id: subjectId,
        program_item_id: item?.id ?? null,
        title: file.title,
        category: file.category,
        vault_path: file.path,
        position: inserts.length,
      })
    } else if (item) moves.push({ id: row.id, program_item_id: item.id })
  }
  return { inserts, moves }
}
