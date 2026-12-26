import {
  listPlanNotes,
  updateExam,
  updateExamAppointment,
  updatePlanNotes,
} from '../../services/database.js'
import { askConfirm } from '../../utils/confirm.js'
import { appointmentsToConfirm } from '../../utils/exams.js'
import { esc } from '../../utils/html.js'
import { retakePatches } from '../../utils/plan.js'

// Domanda «Com'è andato?» per gli appelli passati senza esito: la usano Esami e Piano

const formatDay = (iso) =>
  new Date(iso + 'T12:00:00').toLocaleDateString('it-IT', { day: 'numeric', month: 'long' })

export function pendingOutcomes(exams, today) {
  return exams.flatMap((exam) => appointmentsToConfirm(exam, today).map((appt) => ({ exam, appt })))
}

// later: mostra anche «Non lo so ancora»
export function outcomeHTML({ exam, appt }, { later = false } = {}) {
  return `
    <form class="card ex-confirm" data-confirm="${appt.id}" data-exam-id="${exam.id}">
      <div>
        <strong>Com’è andato ${esc(exam.title)}?</strong>
        <span class="muted">${esc(appt.label)} del ${formatDay(appt.exam_date)}</span>
      </div>
      <div class="ex-confirm-actions">
        <input name="grade" placeholder="Voto (es. 28, 30L)" aria-label="Voto" />
        <button type="submit">Superato</button>
        <button type="button" class="ghost" data-outcome="failed">Non superato</button>
        <button type="button" class="ghost" data-outcome="absent">Assente</button>
        ${later ? '<button type="button" class="ghost" data-outcome-later>Non lo so ancora</button>' : ''}
      </div>
    </form>`
}

// Dopo un appello non superato il lavoro della materia torna da fare, anche se il prossimo
// appello non ha ancora una data: il piano lo riprende quando la si aggiunge
const needsRetake = (appt, outcome) => outcome === 'failed' && appt.outcome === 'scheduled'

export async function recordOutcome({ exam, appt, outcome, grade }) {
  // Prima le note e poi l'esito: se qualcosa va storto la domanda resta e si può ripetere
  if (exam.subject_id && needsRetake(appt, outcome)) {
    const notes = (await listPlanNotes()).filter((n) => n.subject_id === exam.subject_id)
    for (const { ids, patch } of retakePatches(notes)) await updatePlanNotes(ids, patch)
  }
  await updateExamAppointment(appt.id, { outcome })
  if (outcome !== 'passed') return
  await updateExam(exam.id, {
    status: 'passed',
    passed_on: appt.exam_date,
    ...(grade !== undefined ? { grade } : {}),
  })
}

// run(azione) esegue il salvataggio e ridisegna la pagina
export function bindOutcomes(body, exams, run) {
  body.querySelectorAll('[data-confirm]').forEach((form) => {
    const exam = exams.find((e) => e.id === form.dataset.examId)
    const appt = exam.exam_appointments.find((a) => a.id === form.dataset.confirm)
    form.addEventListener('submit', (e) => {
      e.preventDefault()
      const grade = form.grade.value.trim() || null
      run(() => recordOutcome({ exam, appt, outcome: 'passed', grade }))
    })
    form.querySelectorAll('[data-outcome]').forEach((btn) =>
      btn.addEventListener('click', async () => {
        const { outcome } = btn.dataset
        if (
          needsRetake(appt, outcome) &&
          !(await askConfirm(
            'Segnare l’appello come non superato? Per il prossimo appello il Piano rimette un ripasso della teoria, metà degli esercizi e due simulazioni.',
            { ok: 'Non superato' }
          ))
        )
          return
        run(() => recordOutcome({ exam, appt, outcome }))
      })
    )
  })
}
