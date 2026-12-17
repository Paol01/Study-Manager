import { esc } from './html.js'
import { subjectOptions, topicOptions } from './options.js'

export const ANN_KINDS = {
  lesson: 'Lezione',
  deepen: 'Da approfondire',
  general: 'Nota',
}

// Mostra su righe separate gli elenchi scritti di seguito ("- Uno - Due"). Va a capo solo
// prima di una parola con la maiuscola, per non spezzare formule come "a - b".
export function splitInlineList(text) {
  const value = String(text || '')
  return /^\s*- /.test(value) ? value.replace(/[ \t]+- +(?=\p{Lu}\p{L})/gu, '\n- ') : value
}

export function createAnnotationDraft(ann, extra = {}) {
  return {
    id: ann.id,
    note_date: ann.note_date || '',
    kind: ann.kind || 'general',
    subject_id: ann.subject_id || '',
    program_item_id: ann.program_item_id || '',
    content: ann.content || '',
    ...extra,
  }
}

export function annotationEditFormHTML(draft, subjects, items, formId) {
  return `
    <form id="${esc(formId)}" class="ann-edit-form stack" data-ann-edit-id="${esc(draft.id)}">
      <div class="row">
        <input type="date" name="note_date" value="${esc(draft.note_date)}" aria-label="Data" required />
        <select name="kind" aria-label="Tipologia">
          ${Object.entries(ANN_KINDS)
            .map(
              ([id, label]) =>
                `<option value="${id}" ${id === draft.kind ? 'selected' : ''}>${label}</option>`
            )
            .join('')}
        </select>
        <select name="subject_id" aria-label="Materia">
          ${subjectOptions(subjects, draft.subject_id)}
        </select>
        <select name="program_item_id" aria-label="Argomento">
          ${topicOptions(items, draft.subject_id, draft.program_item_id)}
        </select>
      </div>
      <textarea name="content" rows="3" required aria-label="Testo annotazione">${esc(draft.content)}</textarea>
      <div class="row">
        <button type="submit">Salva</button>
        <button type="button" class="ghost" data-ann-edit-cancel>Annulla</button>
      </div>
    </form>
  `
}

export function bindAnnotationEditForm(form, draft, { onSubjectChange, onCancel, onSave }) {
  if (!form) return
  const syncDraft = () => {
    draft.note_date = form.elements.note_date.value
    draft.kind = form.elements.kind.value
    draft.subject_id = form.elements.subject_id.value
    draft.program_item_id = form.elements.program_item_id.value
    draft.content = form.elements.content.value
  }

  form.elements.subject_id.addEventListener('change', () => {
    syncDraft()
    draft.program_item_id = ''
    onSubjectChange()
  })

  form.querySelector('[data-ann-edit-cancel]')?.addEventListener('click', () => {
    onCancel()
  })

  form.addEventListener('submit', async (e) => {
    e.preventDefault()
    syncDraft()
    const content = draft.content.trim()
    if (!content) return
    await onSave(draft.id, {
      note_date: draft.note_date,
      kind: draft.kind,
      subject_id: draft.subject_id || null,
      program_item_id: draft.program_item_id || null,
      content,
    })
  })
}
