// Regole per preparare le cartelle di una materia nuova. Funzioni pure: main.js crea quello che manca.
//
// Una materia aggiunta sul sito riceve «4 Fisica 1» con le sottocartelle di MODEL, che hanno i nomi
// riconosciuti da plan-notes.js (tipo delle note) e course-pdf.js (tipo dei PDF).
import { normalizeName, subjectOfFolder } from './plan-notes.js'

const NOTES = [
  ['Teoria', 'una nota per argomento, con il numero del capitolo davanti (`1.1 Titolo`); i cheatsheet vanno in `Cheatsheet`'],
  ['Esercizi per tipologia', 'esercizi svolti, con il numero della teoria (`E1.1 Titolo`)'],
  ['Quesiti', 'domande a risposta chiusa'],
  ['Domande di teoria', 'definizioni, enunciati e dimostrazioni da saper scrivere'],
  ['Ripasso', 'flashcard, errori tipici e formulario'],
  ["Simulazioni d'esame", 'compiti di prova con le soluzioni'],
]
const MATERIAL = [
  ['Lezioni', 'PDF delle lezioni (`Lezione 1 …`)'],
  ['Esercitazioni', 'PDF degli esercizi del corso'],
  ['Esami', "temi d'esame degli anni passati"],
  ['Libri', 'libri di testo, che non arrivano sul sito'],
]
const NOTES_ROOT = 'Note'
const MATERIAL_ROOT = 'Materiale del corso'

const numberOf = (folder) => Number(folder.match(/^(\d+)\s/)?.[1] || 0)

// Nome della materia usabile come cartella e nei collegamenti di Obsidian
export function folderName(name) {
  return name
    .replace(/[\\/:*?"<>|#^[\]]/g, ' ')
    .replace(/\s+/g, ' ')
    .replace(/^[\s._]+|[\s.]+$/g, '')
}

// Cartelle e indice di una materia: { folder, folders: [percorsi, dal più esterno], index: { path, text } }
function layout(folder, number, name) {
  const notes = NOTES.map(([title, what], i) => [`${NOTES_ROOT}/${number}.${i} ${title}`, what])
  const material = MATERIAL.map(([title, what]) => [`${MATERIAL_ROOT}/${title}`, what])
  const row = ([path, what]) => `- **${path.split('/')[1]}**: ${what}`
  return {
    folder,
    folders: ['', NOTES_ROOT, ...notes.map(([p]) => p), `${notes[0][0]}/Cheatsheet`, MATERIAL_ROOT, ...material.map(([p]) => p)].map((p) =>
      p ? `${folder}/${p}` : folder
    ),
    index: {
      path: `${folder}/00 Indice ${name}.md`,
      text: [`# ${name}`, '', '## Note', ...notes.map(row), '', '## Materiale del corso', ...material.map(row), ''].join('\n'),
    },
  }
}

// Materie da preparare: [{ id, name, folder, folders, index }].
// roots: cartelle principali del vault [{ name, children: nomi delle sottocartelle }],
// subjects: [{ id, name }] dalla più vecchia, rows: righe di plan_notes, folders: { cartella: id materia },
// made: id delle materie già preparate una volta (se la cartella non c'è più è stata tolta a mano),
// started: id di quelle cominciate, da completare se la creazione si è interrotta.
export function newSubjectFolders({ roots, subjects, rows, folders = {}, made = [], started = [] }) {
  const owner = new Map(roots.map((r) => [r.name, subjectOfFolder(r.name, { rows, subjects, folders })]))
  // Senza numeri davanti alle cartelle vale quante materie ci sono già, anche se non ancora scaricate
  const present = new Set([...owner.values(), ...rows.map((r) => r.subject_id)].filter(Boolean))
  let last = Math.max(present.size, ...roots.map((r) => numberOf(r.name)))
  const out = []
  for (const { id, name } of subjects) {
    const clean = folderName(name)
    // Con note già nel piano la cartella esiste, ma forse OneDrive non l'ha ancora scaricata
    if (!clean || made.includes(id) || rows.some((r) => r.subject_id === id)) continue
    const own = roots.filter((r) => owner.get(r.name) === id)
    // Una cartella già organizzata non si tocca; una vuota fatta a mano si completa
    if (!started.includes(id) && own.some((r) => r.children.some((c) => ['note', 'materiale del corso'].includes(normalizeName(c))))) continue
    const number = numberOf(own[0]?.name || '') || ++last
    out.push({ id, name, ...layout(own[0]?.name || `${number} ${clean}`, number, clean) })
  }
  return out
}
