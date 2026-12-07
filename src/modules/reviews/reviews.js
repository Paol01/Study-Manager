import { supabase } from '../../config/supabase.js'
import {
  listAllSubjects,
  listAllProgramItems,
  listReviewSelections,
  upsertReviewSelection,
  updateReviewSelection,
  deleteReviewSelectionByItem,
  listReviews,
  addReview,
  updateReview,
  deleteReview,
  maybeGenerateFirstReview,
  getSettings,
  REVIEW_ELIGIBLE_STATUSES,
} from '../../services/database.js'
import { STATUSES } from '../../utils/calculations.js'
import { MESI, toISO } from '../../utils/dates.js'
import { esc } from '../../utils/html.js'

const REVIEW_TYPES = [
  { id: 'theory', label: 'Ripasso teorico' },
  { id: 'exercises', label: 'Consolidamento tramite esercizi' },
]

function todayISO() {
  const d = new Date()
  return toISO(d.getFullYear(), d.getMonth(), d.getDate())
}

function addDays(days) {
  const d = new Date()
  d.setDate(d.getDate() + days)
  return toISO(d.getFullYear(), d.getMonth(), d.getDate())
}

function daysDiff(dateStr) {
  const now = new Date()
  const todayMid = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 12, 0, 0)
  const target = new Date(dateStr + 'T12:00:00')
  return Math.round((target - todayMid) / 86400000)
}

function formatDateIT(dateStr) {
  if (!dateStr) return ''
  const [y, m, d] = dateStr.split('-').map(Number)
  return `${d} ${MESI[m - 1].slice(0, 3).toLowerCase()} ${y}`
}

function statusLabel(statusId) {
  return STATUSES.find((s) => s.id === statusId)?.label || statusId
}

export async function renderReviews(root) {
  root.innerHTML = `
    <main>
      <header class="topbar">
        <a href="#home" class="back">‹ Home</a>
        <strong>Ripassi</strong>
        <span></span>
      </header>
      <p id="rev-status" class="muted">Caricamento…</p>
      <div id="rev-body"></div>
    </main>
  `

  const status = root.querySelector('#rev-status')
  const body = root.querySelector('#rev-body')

  try {
    const {
      data: { session },
    } = await supabase.auth.getSession()
    const userId = session?.user?.id
    const state = {
      userId,
      subjects: [],
      items: [],
      selections: [],
      reviews: [],
      intervals: { low: 1, mid: 3, high: 7 },
      addSubjectId: '',
      error: '',
    }
    await reload(state)
    updateStatus(status, state)
    draw(status, body, state)
  } catch (err) {
    status.textContent = 'Errore: ' + err.message
  }
}

async function reload(state) {
  const [subjects, items, selections, reviews, settings] = await Promise.all([
    listAllSubjects(),
    listAllProgramItems(),
    listReviewSelections(),
    listReviews(),
    state.userId ? getSettings(state.userId).catch(() => null) : Promise.resolve(null),
  ])
  state.intervals = {
    low: settings?.review_interval_low ?? 1,
    mid: settings?.review_interval_mid ?? 3,
    high: settings?.review_interval_high ?? 7,
  }

  // Sincronizza eventuali argomenti selezionati che hanno raggiunto la soglia
  let generatedAny = false
  for (const sel of selections) {
    if (!sel.first_review_generated && sel.program_items) {
      const created = await maybeGenerateFirstReview(
        sel.program_item_id,
        sel.program_items.status,
        state.intervals.low
      )
      if (created) generatedAny = true
    }
  }

  state.subjects = subjects
  state.items = items
  state.selections = generatedAny ? await listReviewSelections() : selections
  state.reviews = generatedAny ? await listReviews() : reviews
  if (!state.addSubjectId && subjects.length) state.addSubjectId = subjects[0].id
}

function updateStatus(status, state) {
  const pending = state.reviews.filter((r) => r.status === 'pending')
  const overdue = pending.filter((r) => daysDiff(r.due_date) < 0)
  const completed = state.reviews.filter((r) => r.status === 'completed')
  status.textContent = `${pending.length} da fare (${overdue.length} in ritardo) · ${completed.length} completati · ${state.selections.length} argomenti selezionati`
}

function nextIntervalDays(rating, intervals) {
  if (rating <= 2) return intervals.low
  if (rating === 3) return intervals.mid
  return intervals.high
}

function draw(status, body, state) {
  const today = todayISO()
  const pending = state.reviews
    .filter((r) => r.status === 'pending')
    .sort((a, b) => a.due_date.localeCompare(b.due_date))
  const completed = state.reviews
    .filter((r) => r.status === 'completed')
    .sort((a, b) => (b.completed_at || b.due_date).localeCompare(a.completed_at || a.due_date))

  const selectedIds = new Set(state.selections.map((s) => s.program_item_id))
  const availableItems = state.items.filter(
    (i) => i.subject_id === state.addSubjectId && !selectedIds.has(i.id)
  )

  body.innerHTML = `
    ${state.error ? `<p class="muted tt-err">${esc(state.error)}</p>` : ''}

    <section class="card">
      <h2>Ripassi programmati (${pending.length})</h2>
      ${
        pending.length
          ? `<div class="stack">
              ${pending
                .map((r) => {
                  const diff = daysDiff(r.due_date)
                  const isOverdue = diff < 0
                  const isToday = diff === 0
                  const subj = r.program_items?.subjects
                  const color = subj?.color || '#4f8cff'
                  const dueBadge = isOverdue
                    ? `In ritardo (${Math.abs(diff)} g)`
                    : isToday
                      ? 'Oggi'
                      : diff === 1
                        ? 'Domani'
                        : `Tra ${diff} g`
                  return `
                    <article class="rev-card${isOverdue ? ' overdue' : isToday ? ' today' : ''}" style="--c:${esc(color)}">
                      <div class="rev-head">
                        <span class="dot" style="background:${esc(color)}"></span>
                        <strong>${esc(r.program_items?.title || 'Argomento')}</strong>
                        ${subj ? `<span class="muted">${esc(subj.name)}</span>` : ''}
                        <span class="badge rev-due-badge">${esc(dueBadge)}</span>
                        <button type="button" class="ghost" data-rev-del="${r.id}" aria-label="Elimina ripasso">✕</button>
                      </div>
                      <div class="rev-controls">
                        <input type="date" data-rev-date="${r.id}" value="${r.due_date}" aria-label="Data ripasso" />
                        <select data-rev-type="${r.id}" aria-label="Tipologia">
                          ${REVIEW_TYPES.map(
                            (t) =>
                              `<option value="${t.id}" ${t.id === r.review_type ? 'selected' : ''}>${t.label}</option>`
                          ).join('')}
                        </select>
                      </div>
                      <form class="rev-complete-form" data-rev-complete="${r.id}" data-item-id="${r.program_item_id}" data-sel-id="${r.selection_id || ''}" data-type="${r.review_type}">
                        <select name="rating" aria-label="Valutazione" required>
                          <option value="1">1 · Difficile (+${state.intervals.low}g)</option>
                          <option value="2">2 · Da rivedere (+${state.intervals.low}g)</option>
                          <option value="3" selected>3 · Discreto (+${state.intervals.mid}g)</option>
                          <option value="4">4 · Buono (+${state.intervals.high}g)</option>
                          <option value="5">5 · Ottimo (+${state.intervals.high}g)</option>
                        </select>
                        <input type="text" name="notes" placeholder="Note ripasso (facoltativo)" />
                        <button type="submit">Completa ripasso</button>
                      </form>
                    </article>
                  `
                })
                .join('')}
            </div>`
          : '<p class="muted">Nessun ripasso programmato al momento.</p>'
      }
    </section>

    <section class="card">
      <h2>Argomenti selezionati per i ripassi (${state.selections.length})</h2>
      <p class="muted">Il primo ripasso viene generato automaticamente quando l’argomento raggiunge almeno lo stato «Studiato».</p>
      ${
        state.selections.length
          ? `<div class="stack rev-sel-list">
              ${state.selections
                .map((sel) => {
                  const item = sel.program_items
                  const subj = item?.subjects
                  const eligible = REVIEW_ELIGIBLE_STATUSES.has(item?.status)
                  const stateTxt = sel.first_review_generated
                    ? 'Attivo'
                    : eligible
                      ? 'Pronto'
                      : `In attesa (ora: ${statusLabel(item?.status)})`
                  return `
                    <div class="rev-sel-row" style="--c:${esc(subj?.color || '#4f8cff')}">
                      <span class="dot" style="background:${esc(subj?.color || '#4f8cff')}"></span>
                      <div class="rev-sel-info">
                        <strong>${esc(item?.title || 'Argomento')}</strong>
                        <span class="muted">${subj ? `${esc(subj.name)} · ` : ''}${esc(stateTxt)}</span>
                      </div>
                      <select data-sel-type="${sel.id}" aria-label="Tipo predefinito">
                        ${REVIEW_TYPES.map(
                          (t) =>
                            `<option value="${t.id}" ${t.id === sel.review_type ? 'selected' : ''}>${t.label}</option>`
                        ).join('')}
                      </select>
                      <button type="button" class="ghost" data-sel-del="${sel.program_item_id}" aria-label="Rimuovi selezione">✕</button>
                    </div>
                  `
                })
                .join('')}
            </div>`
          : '<p class="muted">Nessun argomento selezionato.</p>'
      }

      <form id="rev-add-sel" class="row rev-add-form">
        <select name="subject_id" id="rev-add-subj" aria-label="Materia">
          ${
            state.subjects.length
              ? state.subjects
                  .map(
                    (s) =>
                      `<option value="${s.id}" ${s.id === state.addSubjectId ? 'selected' : ''}>${esc(s.name)}</option>`
                  )
                  .join('')
              : '<option value="">Nessuna materia</option>'
          }
        </select>
        <select name="program_item_id" aria-label="Argomento" required>
          ${
            availableItems.length
              ? availableItems
                  .map((i) => `<option value="${i.id}">${esc(i.title)} (${statusLabel(i.status)})</option>`)
                  .join('')
              : '<option value="">Nessun argomento disponibile</option>'
          }
        </select>
        <select name="review_type" aria-label="Tipologia">
          ${REVIEW_TYPES.map((t) => `<option value="${t.id}">${t.label}</option>`).join('')}
        </select>
        <button type="submit" ${availableItems.length ? '' : 'disabled'}>+ Seleziona</button>
      </form>
    </section>

    <section class="card">
      <h2>Storico ripassi (${completed.length})</h2>
      ${
        completed.length
          ? `<div class="stack">
              ${completed
                .slice(0, 30)
                .map((r) => {
                  const subj = r.program_items?.subjects
                  const typeLabel =
                    REVIEW_TYPES.find((t) => t.id === r.review_type)?.label || r.review_type
                  return `
                    <div class="rev-hist-row">
                      <span class="dot" style="background:${esc(subj?.color || '#4f8cff')}"></span>
                      <div class="rev-sel-info">
                        <strong>${esc(r.program_items?.title || 'Argomento')}</strong>
                        <span class="muted">${subj ? `${esc(subj.name)} · ` : ''}${esc(typeLabel)} · ${formatDateIT((r.completed_at || r.due_date).slice(0, 10))}</span>
                        ${r.notes ? `<small class="muted">${esc(r.notes)}</small>` : ''}
                      </div>
                      ${r.rating ? `<span class="badge">${r.rating}/5</span>` : ''}
                    </div>
                  `
                })
                .join('')}
            </div>`
          : '<p class="muted">Nessun ripasso completato finora.</p>'
      }
    </section>
  `

  body.querySelector('#rev-add-subj')?.addEventListener('change', (e) => {
    state.addSubjectId = e.target.value
    draw(status, body, state)
  })

  body.querySelector('#rev-add-sel')?.addEventListener('submit', async (e) => {
    e.preventDefault()
    const f = e.target
    if (!f.program_item_id.value) return
    try {
      await upsertReviewSelection(f.program_item_id.value, f.review_type.value)
      await reload(state)
      updateStatus(status, state)
      draw(status, body, state)
    } catch (err) {
      state.error = 'Errore: ' + err.message
      draw(status, body, state)
    }
  })

  body.querySelectorAll('[data-sel-type]').forEach((sel) =>
    sel.addEventListener('change', async () => {
      try {
        await updateReviewSelection(sel.dataset.selType, { review_type: sel.value })
        await reload(state)
        draw(status, body, state)
      } catch (err) {
        state.error = 'Errore: ' + err.message
        draw(status, body, state)
      }
    })
  )

  body.querySelectorAll('[data-sel-del]').forEach((btn) =>
    btn.addEventListener('click', async () => {
      if (!confirm('Rimuovere questo argomento dalla selezione dei ripassi?')) return
      try {
        await deleteReviewSelectionByItem(btn.dataset.selDel)
        await reload(state)
        updateStatus(status, state)
        draw(status, body, state)
      } catch (err) {
        state.error = 'Errore: ' + err.message
        draw(status, body, state)
      }
    })
  )

  body.querySelectorAll('[data-rev-date]').forEach((inp) =>
    inp.addEventListener('change', async () => {
      if (!inp.value) return
      try {
        await updateReview(inp.dataset.revDate, { due_date: inp.value })
        await reload(state)
        updateStatus(status, state)
        draw(status, body, state)
      } catch (err) {
        state.error = 'Errore: ' + err.message
        draw(status, body, state)
      }
    })
  )

  body.querySelectorAll('[data-rev-type]').forEach((sel) =>
    sel.addEventListener('change', async () => {
      try {
        await updateReview(sel.dataset.revType, { review_type: sel.value })
        await reload(state)
        draw(status, body, state)
      } catch (err) {
        state.error = 'Errore: ' + err.message
        draw(status, body, state)
      }
    })
  )

  body.querySelectorAll('[data-rev-del]').forEach((btn) =>
    btn.addEventListener('click', async () => {
      try {
        await deleteReview(btn.dataset.revDel)
        await reload(state)
        updateStatus(status, state)
        draw(status, body, state)
      } catch (err) {
        state.error = 'Errore: ' + err.message
        draw(status, body, state)
      }
    })
  )

  body.querySelectorAll('[data-rev-complete]').forEach((f) =>
    f.addEventListener('submit', async (e) => {
      e.preventDefault()
      const reviewId = f.dataset.revComplete
      const itemId = f.dataset.itemId
      const selId = f.dataset.selId || null
      const type = f.dataset.type || 'theory'
      const rating = Number(f.rating.value)
      const notes = f.notes.value.trim() || null
      try {
        await updateReview(reviewId, {
          status: 'completed',
          rating,
          notes,
          completed_at: new Date().toISOString(),
        })
        const days = nextIntervalDays(rating, state.intervals)
        await addReview({
          selection_id: selId,
          program_item_id: itemId,
          review_type: type,
          due_date: addDays(days),
          status: 'pending',
        })
        await reload(state)
        updateStatus(status, state)
        draw(status, body, state)
      } catch (err) {
        state.error = 'Errore: ' + err.message
        draw(status, body, state)
      }
    })
  )
}
