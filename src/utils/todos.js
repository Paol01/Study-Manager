import { buildTree, nodeProgress } from './calculations.js'
import { shiftISO } from './daily.js'
import { appointmentsToConfirm, futureAppointments } from './exams.js'
import { daysBetween, localDate, nextExamBySubject } from './reviews.js'

// Calcoli della sezione Cose da fare: funzioni pure, nessun accesso ai dati.

export const PRIORITIES = {
  high: { label: 'Alta', rank: 0 },
  medium: { label: 'Media', rank: 1 },
  low: { label: 'Bassa', rank: 2 },
}

export const BUCKETS = [
  { id: 'late', label: 'In ritardo' },
  { id: 'today', label: 'Oggi' },
  { id: 'week', label: 'Prossimi 7 giorni' },
  { id: 'later', label: 'Più avanti' },
  { id: 'none', label: 'Senza scadenza' },
]

// Quanto in anticipo compaiono le voci delle altre sezioni
const OTHERS_DAYS = 7
const EXAM_DAYS = 14
// Le difficoltà scritte nelle sessioni più vecchie non vengono più proposte
const DIFFICULTY_DAYS = 30

export function bucketOf(date, today) {
  if (!date) return 'none'
  const days = daysBetween(today, date)
  if (days < 0) return 'late'
  if (days === 0) return 'today'
  return days <= 7 ? 'week' : 'later'
}

// Prima riga utile di un testo libero, senza trattini o punti elenco
function firstLine(text, max = 80) {
  const line = String(text || '')
    .split('\n')
    .map((l) => l.replace(/^[\s•-]+/, '').trim())
    .find(Boolean)
  if (!line) return ''
  return line.length > max ? line.slice(0, max - 1).trimEnd() + '…' : line
}

// Riunisce attività aperte, ripassi, sessioni programmate e appelli in un unico elenco
export function agendaEntries({ tasks, reviews, sessions, exams }, today) {
  const limit = shiftISO(today, OTHERS_DAYS)
  const examLimit = shiftISO(today, EXAM_DAYS)
  const entries = tasks
    .filter((t) => !t.is_done)
    .map((t) => ({ type: 'task', date: t.due_date, title: t.title, subject: t.subjects, priority: t.priority, task: t }))

  for (const r of reviews) {
    if (r.status !== 'pending' || r.due_date > limit) continue
    entries.push({
      type: 'review',
      date: r.due_date,
      title: r.program_items?.title || 'Argomento',
      subject: r.program_items?.subjects,
      href: '#ripassi',
    })
  }
  for (const s of sessions) {
    if (s.status !== 'planned' || !s.planned_date || s.planned_date > limit) continue
    const topics = (s.session_items || []).map((si) => si.program_items?.title).filter(Boolean)
    entries.push({
      type: 'session',
      date: s.planned_date,
      title: topics.join(', ') || firstLine(s.notes) || 'Sessione di studio',
      subject: s.subjects,
      detail: s.planned_start ? `ore ${s.planned_start.slice(0, 5)}` : '',
      href: '#sessioni',
    })
  }
  for (const ex of exams) {
    const exam = { type: 'exam', subject: ex.subjects, href: '#esami' }
    for (const a of appointmentsToConfirm(ex, today)) {
      entries.push({ ...exam, date: a.exam_date, title: `Registra l’esito: ${ex.title}` })
    }
    if (ex.status === 'passed') continue
    for (const a of futureAppointments(ex, today)) {
      if (a.exam_date > examLimit) continue
      entries.push({
        ...exam,
        date: a.exam_date,
        title: ex.title,
        detail: a.exam_time ? `ore ${a.exam_time.slice(0, 5)}` : '',
      })
    }
  }
  return entries
}

const rankOf = (e) => PRIORITIES[e.priority]?.rank ?? PRIORITIES.medium.rank

// Ciò che è già scaduto si ordina per importanza, il resto prima per data
export function compareEntries(today) {
  return (a, b) => {
    const byDate = (a.date || '9999').localeCompare(b.date || '9999')
    const bothLate = a.date && b.date && a.date < today && b.date < today
    return bothLate ? rankOf(a) - rankOf(b) || byDate : byDate || rankOf(a) - rankOf(b)
  }
}

// Per ogni materia, che cosa manca: lezioni da finire, da consolidare o da iniziare,
// dubbi annotati e difficoltà scritte nelle sessioni. Prima le materie con l'esame più vicino.
export function suggestTasks({ subjects, items, tasks, annotations, sessions, exams }, today) {
  const open = tasks.filter((t) => !t.is_done)
  const linked = new Set(open.map((t) => t.program_item_id).filter(Boolean))
  const titles = new Set(open.map((t) => t.title))
  const examDates = nextExamBySubject(exams, today)
  const oldest = shiftISO(today, -DIFFICULTY_DAYS)

  return subjects
    .map((subject) => {
      const roots = buildTree(items.filter((i) => i.subject_id === subject.id)).map((node) => ({
        node,
        pct: nodeProgress(node),
      }))
      const missing = roots.filter((r) => r.pct < 100)
      const topic = (verb, { node }, reason) => ({ title: `${verb} ${node.title}`, reason, itemId: node.id })

      const topics = [
        ...missing.filter((r) => r.pct > 0).map((r) => topic('Finire', r, `fatto al ${r.pct}%`)),
        ...roots
          .filter((r) => r.pct === 100 && r.node.status === 'to_consolidate')
          .map((r) => topic('Consolidare', r, 'segnato come da consolidare')),
        ...missing
          .filter((r) => r.pct === 0)
          .slice(0, 1)
          .map((r) => topic('Iniziare', r, 'prossimo nel programma')),
      ].filter((s) => !linked.has(s.itemId))

      const doubts = [
        ...annotations
          .filter((a) => a.subject_id === subject.id && a.kind === 'deepen' && !a.is_resolved)
          .map((a) => ({ text: firstLine(a.content), reason: 'dalle annotazioni', itemId: a.program_item_id })),
        ...sessions
          .filter(
            (s) => s.subject_id === subject.id && s.difficulties && localDate(s.started_at || s.created_at) >= oldest
          )
          .map((s) => ({ text: firstLine(s.difficulties), reason: 'difficoltà in una sessione', itemId: null })),
      ]
        .filter((d) => d.text)
        .map((d) => ({ title: `Chiarire: ${d.text}`, reason: d.reason, itemId: d.itemId }))

      // I dubbi non devono restare nascosti in fondo a tante lezioni da finire
      const suggestions = [...topics.slice(0, 2), ...doubts, ...topics.slice(2)].filter((s) => !titles.has(s.title))
      return {
        subject,
        suggestions,
        total: roots.length,
        missing: missing.length,
        examDate: examDates.get(subject.id) || null,
      }
    })
    .filter((g) => g.suggestions.length)
    .sort((a, b) => (a.examDate || '9999').localeCompare(b.examDate || '9999'))
}
