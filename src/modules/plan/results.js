import { esc } from '../../utils/html.js'
import { pendingResults } from '../../utils/plan.js'
import { saveResult } from './state.js'

// Voti delle simulazioni: domanda dopo averne finita una e riepilogo per materia

const number = (n) => n.toLocaleString('it-IT', { maximumFractionDigits: 2 })
export const resultText = ({ score, max }) => `${number(score)}/${number(max)}`

const withResult = (state, subjectId) =>
  state.notes
    .filter((n) => n.subject_id === subjectId && n.result)
    .sort((a, b) => a.result.day.localeCompare(b.result.day) || a.position - b.position)

export function resultsLine(state, subjectId) {
  const list = withResult(state, subjectId)
  return list.length ? `<p class="pl-meta">Simulazioni: ${list.map((n) => resultText(n.result)).join(', ')}</p>` : ''
}

export function resultsHTML(state) {
  const waiting = pendingResults(state.notes).filter((n) => !state.askLater.has(n.id))
  const editing = state.notes.find((n) => n.id === state.editResult)
  return (editing ? [editing] : waiting).map((n) => formHTML(state, n)).join('')
}

function formHTML(state, note) {
  const { name, color } = state.subjects.get(note.subject_id) || { name: 'Materia', color: '#888' }
  const max = note.result?.max ?? withResult(state, note.subject_id).at(-1)?.result.max ?? ''
  const theory = state.notes.filter((n) => n.subject_id === note.subject_id && n.kind === 'teoria')
  return `
    <form class="card pl-result" data-result="${note.id}" style="--subj:${esc(color || '#888')}">
      <h2>Com’è andata ${esc(note.title)}?</h2>
      <p class="muted">${esc(name)}</p>
      <div class="pl-score">
        <label>Punti <input name="score" type="number" min="0" step="any" inputmode="decimal" required value="${note.result?.score ?? ''}" /></label>
        <label>su <input name="max" type="number" min="1" step="any" inputmode="decimal" required value="${max}" /></label>
      </div>
      ${
        theory.length
          ? `<fieldset>
               <legend>Su quali argomenti hai perso punti?</legend>
               <p class="muted">Tornano nel piano con più tempo, esercizi compresi. Se è andato tutto bene, non spuntare niente.</p>
               <ul>${theory
                 .map(
                   (n) =>
                     `<li><label><input type="checkbox" name="weak" value="${n.id}" ${note.result?.weak.includes(n.id) ? 'checked' : ''} /><span>${esc(n.title)}</span></label></li>`
                 )
                 .join('')}</ul>
             </fieldset>`
          : ''
      }
      <div class="pl-result-actions">
        <button type="submit">Salva</button>
        <button type="button" class="ghost" data-result-later>${note.result ? 'Annulla' : 'Più tardi'}</button>
      </div>
    </form>`
}

// save(azione) salva, rifà i conti e ridisegna; redraw ridisegna soltanto
export function bindResults(body, state, { save, redraw }) {
  body.querySelectorAll('[data-result]').forEach((form) => {
    const note = state.notes.find((n) => n.id === form.dataset.result)
    form.max.addEventListener('input', () => form.score.setCustomValidity(''))
    form.score.addEventListener('input', () => form.score.setCustomValidity(''))
    form.addEventListener('submit', (e) => {
      e.preventDefault()
      const data = new FormData(form)
      const result = { score: Number(data.get('score')), max: Number(data.get('max')), weak: data.getAll('weak') }
      if (result.score > result.max) {
        form.score.setCustomValidity('I punti superano il massimo.')
        return form.score.reportValidity()
      }
      save(async () => {
        await saveResult(state, note, result)
        state.editResult = null
      })
    })
    form.querySelector('[data-result-later]').addEventListener('click', () => {
      state.askLater.add(note.id)
      state.editResult = null
      redraw()
    })
  })
  body.querySelectorAll('[data-edit-result]').forEach((btn) =>
    btn.addEventListener('click', () => {
      state.editResult = btn.dataset.editResult
      redraw()
      body.querySelector('[data-result]')?.scrollIntoView({ block: 'center' })
    })
  )
}
