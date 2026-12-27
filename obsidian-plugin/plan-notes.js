// Regole per portare le note del vault nel piano di studio del sito (tabella plan_notes).
// Funzioni pure, senza Obsidian né Supabase: main.js legge i file e salva le differenze.
//
// Una materia è una cartella principale con lo stesso nome che ha sul sito, anche con un numero
// davanti («4 Fisica»). Il tipo di una nota dipende dalla sottocartella in cui sta (vedi KINDS).

const KINDS = [
  [/^teoria$/, 'teoria'],
  [/^(teoria|domande)\b/, 'domande'],
  [/^quesiti\b/, 'quesiti'],
  [/^esercizi\b/, 'esercizi'],
  [/^(codici|laboratori)\b/, 'codice'],
  [/^(temi d'esame|simulazioni)\b/, 'simulazione'],
]
// Guide, indici e raccolte: non sono argomenti da studiare
const SKIP_NAMES = /^(00 |0\.0 )|^(indice|guida)\b|\bprompt$|\banni passati$/i
const SKIP_SECTIONS = new Set(['Collegamenti', 'Come usare questa nota', 'La tipologia'])
// Titoli che fanno solo da contenitore: i sotto-argomenti sono i paragrafi ### dentro
const CONTAINERS = new Set(['', 'Esercizi', 'Teoremi'])
// Posto di ogni tipo dopo la teoria del suo capitolo
const KIND_OFFSET = { esercizi: 1, domande: 2, quesiti: 3, codice: 4 }
const POSITION_STEP = 10
const FREE_PRACTICE = 500
const SIMULATIONS = 900
// Le piccole correzioni di una nota non cambiano il piano e non meritano un salvataggio
const MIN_WORDS_CHANGE = 20
// Una nota appena creata entra quando c'è qualcosa da studiare
const MIN_NEW_WORDS = 50

const countWords = (text) => text.split(/\s+/).filter(Boolean).length
const withoutNumber = (name) => name.replace(/^\d+(\.\d+)*\s+/, '')
const compareCodes = (a, b) => a.localeCompare(b, 'it', { numeric: true })

export function normalizeName(name) {
  return withoutNumber(name)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[’`]/g, "'")
    .toLowerCase()
    .trim()
}

// Dove sta una nota: { folder, group, name, kind }, oppure null se non riguarda il piano
export function classify(path) {
  const parts = path.split('/')
  if (!/\.md$/i.test(path) || parts.length < 3) return null
  const [folder, ...rest] = parts
  const name = rest.pop().replace(/\.md$/i, '')
  if (/^[_.]/.test(folder) || SKIP_NAMES.test(name)) return null
  const inNotes = rest[0]?.toLowerCase() === 'note'
  if (inNotes) rest.shift()
  // Le note messe direttamente in «Note» sono teoria
  if (!rest.length) return inNotes ? { folder, group: '', name, kind: 'teoria' } : null
  const group = normalizeName(rest[0])
  const kind = KINDS.find(([re]) => re.test(group))?.[1]
  if (!kind) return null
  // In «Codici» stanno anche esempi sparsi: contano solo i laboratori
  if (group.startsWith('codici') && !/^laboratorio\b/i.test(name)) return null
  return { folder, group: rest[0], name, kind }
}

export function noteTitle(name) {
  return name.replace(/^S\d+ (.+) - Soluzioni$/, '$1')
}

// «1.2», «T03»…: il codice con cui comincia il nome della nota
function codeOf(name) {
  return name.match(/^([A-Za-z]?\d+(?:\.\d+)*)(?=\s|$)/)?.[1] || null
}

function cleanTitle(title) {
  return title
    .replaceAll('$x \\to 0$', 'x → 0')
    .replaceAll('$1^\\infty$', '1^∞')
    .replaceAll('$\\mathbb{R}^2$', 'R²')
    .replaceAll('$\\mathbb{R}^3$', 'R³')
    .replace(/\s*(⭐|\(\*+\))\s*$/, '')
    .replace(/^\d+\. /, '')
    .replace(/\[\[(?:[^\]|]*\|)?([^\]]*)\]\]/g, '$1')
    .replaceAll('**', '')
    .trim()
}

// Parole, sotto-argomenti ([{ title, words, anchor? }]) e note collegate di un file
export function readNote(name, text) {
  const body = text.replace(/\r\n/g, '\n').replace(/^---\n[\s\S]*?\n---\n/, '')
  const tree = []
  let code = false
  for (const line of body.split('\n')) {
    if (line.startsWith('```')) code = !code
    const [, level, title] = (!code && line.match(/^(##|###) (.*\S)/)) || []
    if (level === '##') {
      tree.push({ title, words: 0, children: [] })
    } else if (level) {
      if (!tree.length) tree.push({ title: '', words: 0, children: [] })
      tree.at(-1).children.push({ title, words: 0 })
    } else if (tree.length) {
      const words = countWords(line)
      tree.at(-1).words += words
      if (tree.at(-1).children.length) tree.at(-1).children.at(-1).words += words
    }
  }
  const sections = []
  for (const part of tree) {
    if (SKIP_SECTIONS.has(part.title) || part.title === name.split(' - ')[0]) continue
    for (const { title: anchor, words } of CONTAINERS.has(part.title) && part.children.length ? part.children : [part]) {
      const title = cleanTitle(anchor)
      // Due paragrafi con lo stesso titolo contano come uno solo
      const same = sections.find((s) => s.title === title)
      if (same) same.words += words
      else if (title) sections.push({ title, words, ...(title === anchor ? {} : { anchor }) })
    }
  }
  const links = [...body.matchAll(/\[\[([^\]|#]+)/g)].map((m) => m[1].trim().split('/').pop().replace(/\.md$/i, ''))
  return { words: countWords(text), sections, links }
}

// Sotto-argomenti aggiornati: quelli già salvati tengono il loro posto e la spunta «so già»;
// quelli nuovi entrano dove stanno nella nota, o in fondo se la nota è già cominciata
export function mergeSections(saved, fresh, started) {
  const removed = saved.filter((s) => !fresh.some((f) => f.title === s.title))
  const added = fresh.filter((f) => !saved.some((s) => s.title === f.title))
  // Un titolo sparito e uno comparso nello stesso posto: è lo stesso paragrafo rinominato
  const renamed =
    removed.length === 1 && added.length === 1 && saved.length === fresh.length && fresh.indexOf(added[0]) === saved.indexOf(removed[0])
  const out = []
  for (const old of saved) {
    const now = fresh.find((f) => f.title === old.title) || (renamed ? added[0] : null)
    if (!now) continue
    const { anchor: _anchor, ...kept } = old
    out.push({ ...kept, ...now })
  }
  if (renamed) return out
  for (const section of added) {
    const before = fresh[fresh.indexOf(section) - 1]
    const index = started ? out.length : before ? out.findIndex((s) => s.title === before.title) + 1 : 0
    out.splice(index, 0, section)
  }
  return out
}

function sectionsChanged(saved, next) {
  return (
    saved.length !== next.length ||
    next.some((s, i) => s.title !== saved[i].title || (s.anchor || '') !== (saved[i].anchor || ''))
  )
}

// Parole importanti di un titolo, ridotte all'inizio: «matrice» e «matrici» sono la stessa
const titleStems = (name) => new Set((normalizeName(name).match(/[a-z]{4,}/g) || []).map((w) => w.slice(0, 5)))

// Capitolo di teoria di una nota di esercizi: stesso codice (E1.2 → 1.2), altrimenti la teoria con
// il titolo più simile o più citata nella nota; a parità l'ultima, così gli esercizi vengono dopo
function practiceChapter(file, theory) {
  const code = codeOf(file.name)?.replace(/^[A-Za-z]/, '')
  const same = code?.includes('.') && theory.find((t) => t.chapter === code)
  if (same) return same.chapter
  const stems = titleStems(file.name)
  const best = theory
    .map((t) => ({
      ...t,
      alike: [...titleStems(t.name)].filter((w) => stems.has(w)).length,
      cited: file.links.filter((l) => l === t.name).length,
    }))
    .filter((t) => t.alike || t.cited)
    .sort((a, b) => b.alike - a.alike || b.cited - a.cited || b.position - a.position)[0]
  return best?.chapter ?? null
}

// Aggiunge a ogni nota nuova di una materia capitolo e posto nel piano
function placeNew(files, rows) {
  const theory = rows
    .filter((r) => r.kind === 'teoria')
    .map((r) => ({ chapter: r.chapter, position: r.position, name: r.vault_path.split('/').pop().replace(/\.md$/i, '') }))
  const isTheory = (f) => f.kind === 'teoria'
  const placed = []
  for (const file of files.filter(isTheory).sort((a, b) => compareCodes(a.name, b.name))) {
    const chapter = codeOf(file.name) || file.name
    const before = theory.filter((t) => compareCodes(t.name, file.name) < 0).sort((a, b) => b.position - a.position)[0]
    const last = theory.reduce((max, t) => Math.max(max, t.position), -POSITION_STEP)
    const position = !before && theory.length ? 0 : !before || before.position === last ? last + POSITION_STEP : before.position + POSITION_STEP / 2
    theory.push({ chapter, position, name: file.name })
    placed.push({ file, chapter, position })
  }
  let simulations = rows.filter((r) => r.kind === 'simulazione').reduce((max, r) => Math.max(max, r.position), SIMULATIONS)
  let free = rows.filter((r) => !r.chapter && r.kind !== 'simulazione').reduce((max, r) => Math.max(max, r.position), FREE_PRACTICE)
  for (const file of files.filter((f) => !isTheory(f)).sort((a, b) => compareCodes(a.name, b.name))) {
    if (file.kind === 'simulazione') {
      placed.push({ file, chapter: null, position: ++simulations })
      continue
    }
    const chapter = practiceChapter(file, theory)
    const position = chapter === null ? ++free : theory.find((t) => t.chapter === chapter).position + KIND_OFFSET[file.kind]
    placed.push({ file, chapter, position })
  }
  return placed
}

// Materia di una cartella principale: scelta a mano, già usata nel piano o con lo stesso nome
export function subjectOfFolder(folder, { rows, subjects, folders = {} }) {
  const known = rows.find((r) => r.vault_path.startsWith(`${folder}/`))
  const id = folders[folder] || known?.subject_id || subjects.find((s) => normalizeName(s.name) === normalizeName(folder))?.id
  return subjects.some((s) => s.id === id) ? id : null
}

// Differenze fra vault e piano.
// files: [{ path, name, folder, group, kind, words, sections, links, cards }], rows: righe di plan_notes,
// subjects: [{ id, name }], folders: scelte fatte a mano { cartella: id materia }.
// Restituisce { inserts, updates: [{ id, patch }], missing: righe senza file, unknown: cartelle senza materia }.
export function planChanges({ files, rows, subjects, folders = {} }) {
  const byPath = new Map(rows.map((r) => [r.vault_path, r]))
  const paths = new Set(files.map((f) => f.path))
  let missing = rows.filter((r) => !paths.has(r.vault_path))
  const updates = []
  const fresh = new Map()
  const unknown = new Set()

  for (const file of files) {
    const subjectId = subjectOfFolder(file.folder, { rows, subjects, folders })
    let row = byPath.get(file.path)
    const moved = {}
    if (!row) {
      if (!subjectId) {
        unknown.add(file.folder)
        continue
      }
      // Spostata fuori da Obsidian: stesso nome, stessa materia e il vecchio file non c'è più
      const twins = missing.filter((r) => r.subject_id === subjectId && r.vault_path.split('/').pop() === file.path.split('/').pop())
      if (twins.length === 1) {
        row = twins[0]
        missing = missing.filter((r) => r !== row)
        moved.vault_path = file.path
      }
    }
    if (!row) {
      if (file.words < MIN_NEW_WORDS) continue
      if (!fresh.has(subjectId)) fresh.set(subjectId, [])
      fresh.get(subjectId).push(file)
      continue
    }
    const saved = row.sections || []
    // Le simulazioni durano sempre tre ore: non hanno sotto-argomenti
    const sections = row.kind === 'simulazione' ? saved : mergeSections(saved, file.sections, row.minutes_done > 0)
    const cards = file.cards === row.cards ? null : { cards: file.cards }
    if (Math.abs(file.words - row.words) >= MIN_WORDS_CHANGE || sectionsChanged(saved, sections)) {
      updates.push({ id: row.id, patch: { ...moved, ...cards, words: file.words, sections } })
    } else if (moved.vault_path || cards) {
      updates.push({ id: row.id, patch: { ...moved, ...cards } })
    }
  }

  const inserts = []
  for (const [subjectId, list] of fresh) {
    const own = rows.filter((r) => r.subject_id === subjectId)
    // Nella stessa cartella vale il tipo già usato (gli esercizi di informatica sono «codice»)
    const sibling = (f) => own.find((r) => r.vault_path.slice(0, r.vault_path.lastIndexOf('/')) === f.path.slice(0, f.path.lastIndexOf('/')))
    const typed = list.map((f) => ({ ...f, kind: sibling(f)?.kind || f.kind }))
    for (const { file, chapter, position } of placeNew(typed, own)) {
      inserts.push({
        subject_id: subjectId,
        kind: file.kind,
        title: noteTitle(file.name),
        chapter,
        vault_path: file.path,
        words: file.words,
        sections: file.kind === 'simulazione' ? [] : file.sections,
        position,
        cards: file.cards,
      })
    }
  }
  return { inserts, updates, missing, unknown: [...unknown] }
}
