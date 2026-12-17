// Prototipo: dati di prova al posto di Supabase (solo per l'anteprima "liquid glass")
import { todayISO, shiftISO } from '../src/utils/daily.js'

const T = todayISO()
const d = (n) => shiftISO(T, n)

const SUBJ = {
  an: { id: 's1', name: 'Analisi II', color: '#ff8a5b', semester_id: 'sem1' },
  fi: { id: 's2', name: 'Fisica I', color: '#7cc4ff', semester_id: 'sem1' },
  al: { id: 's3', name: 'Algebra lineare', color: '#c49bff', semester_id: 'sem1' },
  in: { id: 's4', name: 'Informatica', color: '#7fe0a8', semester_id: 'sem1' },
}
const subjects = Object.values(SUBJ)
const items = [
  ['i1', 's1', 'Serie di funzioni', 'mastered'], ['i2', 's1', 'Integrali doppi', 'studied'],
  ['i3', 's1', 'Equazioni differenziali', 'in_progress'], ['i4', 's1', 'Teorema di Stokes', 'not_started'],
  ['i5', 's2', 'Cinematica', 'mastered'], ['i6', 's2', 'Dinamica', 'studied'], ['i7', 's2', 'Termodinamica', 'not_started'],
  ['i8', 's3', 'Spazi vettoriali', 'studied'], ['i9', 's3', 'Autovalori', 'in_progress'],
  ['i10', 's4', 'Ricorsione', 'mastered'], ['i11', 's4', 'Grafi', 'in_progress'],
].map(([id, subject_id, title, status], position) => ({ id, subject_id, title, status, kind: 'topic', parent_id: null, position }))

const exams = [
  { id: 'e1', title: 'Analisi II', status: 'planned', subjects: SUBJ.an, exam_appointments: [{ id: 'a1', label: 'Scritto', exam_date: d(26), exam_time: '09:00', outcome: 'scheduled' }] },
  { id: 'e2', title: 'Fisica I', status: 'planned', subjects: SUBJ.fi, exam_appointments: [{ id: 'a2', label: 'Orale', exam_date: d(34), exam_time: '14:00', outcome: 'scheduled' }] },
  { id: 'e3', title: 'Algebra lineare', status: 'planned', subjects: SUBJ.al, exam_appointments: [{ id: 'a3', label: 'Primo appello', exam_date: d(41), outcome: 'scheduled' }] },
]
const sessions = [
  { id: 'ss1', status: 'planned', planned_date: d(0), subject_id: 's1', subjects: SUBJ.an, notes: 'Esercizi su integrali doppi' },
  { id: 'ss2', status: 'planned', planned_date: d(1), subject_id: 's2', subjects: SUBJ.fi, notes: 'Ripasso dinamica' },
  { id: 'ss3', status: 'planned', planned_date: d(3), subject_id: 's3', subjects: SUBJ.al, notes: 'Autovalori e autovettori' },
  ...Array.from({ length: 18 }, (_, i) => ({
    id: 'c' + i, status: 'completed', subject_id: subjects[i % 4].id, subjects: subjects[i % 4],
    duration_minutes: 45 + (i % 4) * 20, started_at: d(-i - 1) + 'T09:00:00', ended_at: d(-i - 1) + 'T10:30:00',
  })),
]
const tasks = [
  { id: 't1', title: 'Consegnare esercitazione 4', due_date: d(2), is_done: false, subject_id: 's4', subjects: SUBJ.in, task_subitems: [] },
  { id: 't2', title: 'Rivedere appunti lezione 12', due_date: d(-1), is_done: false, subject_id: 's2', subjects: SUBJ.fi, task_subitems: [] },
  { id: 't3', title: 'Prenotare appello', due_date: d(5), is_done: false, subject_id: 's1', subjects: SUBJ.an, task_subitems: [] },
  { id: 't4', title: 'Scaricare dispense', due_date: d(-3), is_done: true, subject_id: 's3', subjects: SUBJ.al, task_subitems: [] },
]
const reviews = [
  { id: 'r1', status: 'pending', due_date: d(0), program_items: { ...items[1], subjects: SUBJ.an } },
  { id: 'r2', status: 'pending', due_date: d(-2), program_items: { ...items[4], subjects: SUBJ.fi } },
]
const annotations = [
  { id: 'n1', kind: 'deepen', is_resolved: false, note_date: d(-1), subjects: SUBJ.an, program_items: { title: 'Integrali doppi' }, content: 'Capire bene il cambio di variabili in coordinate polari e il significato dello jacobiano.' },
  { id: 'n2', kind: 'deepen', is_resolved: false, note_date: d(-3), subjects: SUBJ.fi, program_items: { title: 'Dinamica' }, content: 'Rivedere la differenza tra forze conservative e non conservative.' },
  { id: 'n3', kind: 'note', is_resolved: false, note_date: d(-2), subjects: SUBJ.al, content: 'Il professore ha detto che all\'esame chiede sempre una dimostrazione sugli autovalori.' },
  { id: 'n4', kind: 'note', is_resolved: false, note_date: d(-4), subjects: SUBJ.in, content: 'Ricorsione: disegnare sempre l\'albero delle chiamate prima di scrivere il codice.' },
]
const events = [
  { id: 'ev1', kind: 'holiday', title: 'Vacanze di Natale', start_date: d(6), end_date: d(19), notes: '' },
  { id: 'ev2', kind: 'event', title: 'Sessione invernale', start_date: d(24), end_date: d(55), notes: '[type:session]' },
]
const timetable = [0, 1, 2, 3, 4].flatMap((dow) => [
  { id: 'tt' + dow + 'a', day_of_week: dow, start_minutes: 540, end_minutes: 660, title: subjects[dow % 4].name, subject_id: subjects[dow % 4].id, subjects: subjects[dow % 4] },
  { id: 'tt' + dow + 'b', day_of_week: dow, start_minutes: 840, end_minutes: 960, title: subjects[(dow + 1) % 4].name, subject_id: subjects[(dow + 1) % 4].id, subjects: subjects[(dow + 1) % 4] },
])
const daily = [
  { id: 'da1', title: 'Ripasso flashcard', color: '#ffb86b', is_active: true, days_of_week: [] },
  { id: 'da2', title: 'Leggere 20 pagine', color: '#7cc4ff', is_active: true, days_of_week: [] },
  { id: 'da3', title: 'Esercizi di Analisi', color: '#ff8a5b', is_active: true, days_of_week: [] },
  { id: 'da4', title: 'Camminata 30 minuti', color: '#7fe0a8', is_active: true, days_of_week: [] },
]
let logs = [
  { activity_id: 'da1', log_date: T, is_done: true },
  { activity_id: 'da2', log_date: T, is_done: true },
]

export const getProfile = async () => ({ display_name: 'Paolo' })
export const getCurrentYear = async () => ({ id: 'y1', label: '2026/2027', is_current: true })
export const listSemesters = async () => [{ id: 'sem1', name: 'Primo semestre' }]
export const listAllSubjects = async () => subjects
export const listAllProgramItems = async () => items
export const listExams = async () => exams
export const listStudySessions = async () => sessions
export const listTasks = async () => tasks
export const listReviews = async () => reviews
export const listAnnotations = async () => annotations
export const listCalendarEvents = async () => events
export const listAllTimetableBlocks = async () => timetable
export const listDailyActivities = async () => daily
export const listDailyActivityLogs = async () => logs
export async function setDailyActivityLog(activity_id, log_date, is_done) {
  logs = logs.filter((l) => !(l.activity_id === activity_id && l.log_date === log_date))
  logs.push({ activity_id, log_date, is_done })
}
export async function updateTask(id, patch) {
  Object.assign(tasks.find((t) => t.id === id) || {}, patch)
}

export const REVIEW_ELIGIBLE_STATUSES = new Set(['studied', 'to_consolidate', 'mastered'])

// Tutto il resto: risposta vuota
export const getOrCreateSemester = async () => []
export const listSubjects = async () => []
export const addSubject = async () => []
export const deleteSubject = async () => []
export const getSubject = async () => []
export const listItems = async () => []
export const listFullItemsForSubjects = async () => []
export const listAnnotationsForSubjects = async () => []
export const addItem = async () => []
export const updateItem = async () => []
export const deleteItem = async () => []
export const listTimetableBlocks = async () => []
export const addTimetableBlock = async () => []
export const updateTimetableBlock = async () => []
export const deleteTimetableBlock = async () => []
export const addExam = async () => []
export const updateExam = async () => []
export const deleteExam = async () => []
export const addExamAppointment = async () => []
export const updateExamAppointment = async () => []
export const deleteExamAppointment = async () => []
export const addStudySession = async () => []
export const updateStudySession = async () => []
export const setSessionItems = async () => []
export const deleteStudySession = async () => []
export const listAcademicYears = async () => []
export const addAcademicYear = async () => []
export const setCurrentAcademicYear = async () => []
export const deleteAcademicYear = async () => []
export const addSemester = async () => []
export const updateSemester = async () => []
export const updateSubject = async () => []
export const upsertProfile = async () => []
export const getSettings = async () => []
export const getReviewIntervals = async () => []
export const upsertSettings = async () => []
export const exportAllData = async () => []
export const importBackupData = async () => []
export const addTask = async () => []
export const deleteTask = async () => []
export const addTaskSubitem = async () => []
export const updateTaskSubitem = async () => []
export const deleteTaskSubitem = async () => []
export const listReviewSelections = async () => []
export const upsertReviewSelection = async () => []
export const updateReviewSelection = async () => []
export const deleteReviewSelectionByItem = async () => []
export const addReview = async () => []
export const updateReview = async () => []
export const completeReview = async () => []
export const deleteReview = async () => []
export const maybeGenerateFirstReview = async () => []
export const startReviews = async () => []
export const addAnnotation = async () => []
export const updateAnnotation = async () => []
export const deleteAnnotation = async () => []
export const listProgramPoints = async () => []
export const addProgramPoints = async () => []
export const updateProgramPoint = async () => []
export const deleteProgramPoints = async () => []
export const addCalendarEvent = async () => []
export const updateCalendarEvent = async () => []
export const deleteCalendarEvent = async () => []
export const addDailyActivity = async () => []
export const updateDailyActivity = async () => []
export const deleteDailyActivity = async () => []
