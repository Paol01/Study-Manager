import {
  listAllSubjects,
  listAllProgramItems,
  listAnnotations,
  addAnnotation,
  updateAnnotation,
  deleteAnnotation,
  listStudySessions,
} from '../../services/database.js'
import { MESI, toISO } from '../../utils/dates.js'
import { esc } from '../../utils/html.js'
import {
  ANN_KINDS as KINDS,
  createAnnotationDraft,
  annotationEditFormHTML,
  bindAnnotationEditForm,
} from '../../utils/annotations.js'

const SOURCE_FILTERS = [
  { id: 'all', label: 'Tutte' },
  { id: 'deepen_open', label: 'Da approfondire' },
  { id: 'lesson', label: 'Lezioni' },
  { id: 'session', label: 'Note sessioni' },
]

function todayISO() {
  const d = new Date()
  return toISO(d.getFullYear(), d.getMonth(), d.getDate())
}

function formatDateIT(dateStr) {
  if (!dateStr) return ''
  const [y, m, d] = dateStr.slice(0, 10).split('-').map(Number)
  if (!y || !m || !d) return dateStr
  return `${d} ${MESI[m - 1].slice(0, 3).toLowerCase()} ${y}`
}

export async function renderAnnotations(root) {
  root.innerHTML = `
    <main class="ann-page">
      <div class="bento-grid">
        <section class="card bento-hero ann-hero">
          <div class="bento-hero-inner">
            <div class="bento-hero-left">
              <div class="bento-date-badge ann-hero-badge">ANNO<span>TAZIONI</span></div>
              <div class="bento-hero-sub">
                <span id="ann-status" class="muted">Caricamento…</span>
              </div>
            </div>
            <div id="ann-source-pills"></div>
          </div>
        </section>
        <div id="ann-body" class="ann-body"></div>
      </div>
    </main>
  `

  const status = root.querySelector('#ann-status')
  const sourcePills = root.querySelector('#ann-source-pills')
  const body = root.querySelector('#ann-body')

  try {
    const state = {
      subjects: [],
      items: [],
      annotations: [],
      sessionNotes: [],
      q: '',
      filterSubject: 'all',
      filterItem: 'all',
      filterDate: '',
      filterSource: 'all',
      formSubjectId: '',
      editing: null,
      error: '',
    }
    await reload(state)
    updateStatus(status, state)
    draw(status, sourcePills, body, state)
  } catch (err) {
    status.textContent = 'Errore: ' + err.message
  }
}

async function reload(state) {
  const [subjects, items, annotations, sessions] = await Promise.all([
    listAllSubjects(),
    listAllProgramItems(),
    listAnnotations(),
    listStudySessions().catch(() => []),
  ])
  state.subjects = subjects
  state.items = items
  state.annotations = annotations
  state.sessionNotes = sessions
    .filter(
      (s) =>
        s.status === 'completed' &&
        (s.difficulties || s.to_review || s.notes)
    )
    .map((s) => ({
      id: `ses-${s.id}`,
      source: 'session',
      date: (s.ended_at || s.started_at || s.created_at).slice(0, 10),
      subject_id: s.subject_id,
      subject: s.subjects,
      itemIds: (s.session_items || []).map((si) => si.program_item_id),
      itemTitles: (s.session_items || []).map((si) => si.program_items?.title).filter(Boolean),
      rating: s.comprehension_rating,
      difficulties: s.difficulties,
      to_review: s.to_review,
      notes: s.notes,
    }))
}

function updateStatus(status, state) {
  const openDeepen = state.annotations.filter((a) => a.kind === 'deepen' && !a.is_resolved).length
  status.textContent = `${state.annotations.length} annotazioni · ${state.sessionNotes.length} note da sessioni · ${openDeepen} da approfondire`
}

function combinedEntries(state) {
  const manual = state.annotations.map((a) => ({
    id: a.id,
    source: 'annotation',
    kind: a.kind,
    date: a.note_date,
    subject_id: a.subject_id,
    subject: a.subjects,
    itemIds: a.program_item_id ? [a.program_item_id] : [],
    itemTitles: a.program_items?.title ? [a.program_items.title] : [],
    content: a.content,
    is_resolved: a.is_resolved,
  }))
  return [...manual, ...state.sessionNotes].sort((a, b) => b.date.localeCompare(a.date))
}

function matchesFilters(entry, state) {
  if (state.filterSubject !== 'all' && entry.subject_id !== state.filterSubject) return false
  if (state.filterItem !== 'all' && !entry.itemIds.includes(state.filterItem)) return false
  if (state.filterDate && entry.date !== state.filterDate) return false
  if (state.filterSource === 'deepen_open') {
    if (entry.source !== 'annotation' || entry.kind !== 'deepen' || entry.is_resolved) return false
  } else if (state.filterSource === 'lesson') {
    if (entry.source !== 'annotation' || entry.kind !== 'lesson') return false
  } else if (state.filterSource === 'session') {
    if (entry.source !== 'session') return false
  }
  if (state.q.trim()) {
    const q = state.q.trim().toLowerCase()
    const hay = [
      entry.content,
      entry.difficulties,
      entry.to_review,
      entry.notes,
      entry.subject?.name,
      ...entry.itemTitles,
    ]
      .filter(Boolean)
      .join(' ')
      .toLowerCase()
    if (!hay.includes(q)) return false
  }
  return true
}

function draw(status, sourcePills, body, state) {
  const formItems = state.items.filter((i) => i.subject_id === state.formSubjectId)
  const filterItems =
    state.filterSubject === 'all'
      ? state.items
      : state.items.filter((i) => i.subject_id === state.filterSubject)
  const entries = combinedEntries(state).filter((e) => matchesFilters(e, state))
  const hasActiveFilters =
    state.q.trim() ||
    state.filterSubject !== 'all' ||
    state.filterItem !== 'all' ||
    state.filterDate ||
    state.filterSource !== 'all'

  sourcePills.innerHTML = `
    <div class="bento-nav-pill ann-source-pills" role="group" aria-label="Filtra per fonte">
      ${SOURCE_FILTERS.map(
        (f) =>
          `<button type="button" class="bento-nav-item st-period-btn${f.id === state.filterSource ? ' active' : ''}" data-ann-src-pill="${f.id}">${f.label}</button>`
      ).join('')}
    </div>
  `
  sourcePills.querySelectorAll('[data-ann-src-pill]').forEach((btn) =>
    btn.addEventListener('click', () => {
      state.filterSource = btn.dataset.annSrcPill
      draw(status, sourcePills, body, state)
    })
  )

  body.innerHTML = `
    ${state.error ? `<p class="muted tt-err">${esc(state.error)}</p>` : ''}

    <div class="ann-main-split">
      <div class="bento-col ann-col-left">
        <section class="card ann-panel">
          <div class="home-ov-head">
            <h2>Nuova annotazione</h2>
            <span class="badge">Rapida</span>
          </div>
          <form id="ann-form" class="stack ann-form">
            <div class="ann-form-grid">
              <input type="date" name="note_date" value="${todayISO()}" aria-label="Data" required />
              <select name="kind" aria-label="Tipologia">
                ${Object.entries(KINDS)
                  .map(([id, label]) => `<option value="${id}">${label}</option>`)
                  .join('')}
              </select>
              <select name="subject_id" id="ann-form-subj" aria-label="Materia">
                <option value="">Nessuna materia</option>
                ${state.subjects
                  .map(
                    (s) =>
                      `<option value="${s.id}" ${s.id === state.formSubjectId ? 'selected' : ''}>${esc(s.name)}</option>`
                  )
                  .join('')}
              </select>
              <select name="program_item_id" aria-label="Argomento">
                <option value="">Argomento (facoltativo)</option>
                ${formItems.map((i) => `<option value="${i.id}">${esc(i.title)}</option>`).join('')}
              </select>
            </div>
            <textarea name="content" rows="3" placeholder="Argomento trattato a lezione, concetto da approfondire o nota..." required></textarea>
            <button type="submit" class="bento-primary-btn">Salva annotazione</button>
          </form>
        </section>

        <section class="card ann-panel">
          <div class="home-ov-head">
            <h2>Ricerca e filtri</h2>
            ${hasActiveFilters ? '<button type="button" class="ghost day-mini-btn" id="ann-reset-filters">Azzera</button>' : ''}
          </div>
          <div class="ann-filters">
            <input type="search" id="ann-q" value="${esc(state.q)}" placeholder="Cerca nelle annotazioni..." aria-label="Cerca" />
            <div class="ann-filter-grid">
              <select id="ann-f-subj" aria-label="Filtra materia">
                <option value="all" ${state.filterSubject === 'all' ? 'selected' : ''}>Tutte le materie</option>
                ${state.subjects
                  .map(
                    (s) =>
                      `<option value="${s.id}" ${state.filterSubject === s.id ? 'selected' : ''}>${esc(s.name)}</option>`
                  )
                  .join('')}
              </select>
              <select id="ann-f-item" aria-label="Filtra argomento">
                <option value="all" ${state.filterItem === 'all' ? 'selected' : ''}>Tutti gli argomenti</option>
                ${filterItems
                  .map(
                    (i) =>
                      `<option value="${i.id}" ${state.filterItem === i.id ? 'selected' : ''}>${esc(i.title)}</option>`
                  )
                  .join('')}
              </select>
              <input type="date" id="ann-f-date" value="${esc(state.filterDate)}" aria-label="Filtra data" />
              <select id="ann-f-src" aria-label="Filtra tipo">
                <option value="all" ${state.filterSource === 'all' ? 'selected' : ''}>Tutte le fonti</option>
                <option value="deepen_open" ${state.filterSource === 'deepen_open' ? 'selected' : ''}>Da approfondire (aperti)</option>
                <option value="lesson" ${state.filterSource === 'lesson' ? 'selected' : ''}>Lezioni</option>
                <option value="session" ${state.filterSource === 'session' ? 'selected' : ''}>Note delle sessioni</option>
              </select>
            </div>
          </div>
        </section>
      </div>

      <section class="card ann-panel ann-archive-card">
        <div class="home-ov-head">
          <h2>Archivio annotazioni</h2>
          <span class="badge">${entries.length}</span>
        </div>
        ${
          entries.length
            ? `<div class="ann-grid">
                ${entries
                  .map((e) => {
                    const color = e.subject?.color || '#4f8cff'
                    const kindLabel =
                      e.source === 'session' ? 'Sessione' : KINDS[e.kind] || 'Nota'
                    return `
                      <article class="ann-card${e.is_resolved ? ' resolved' : ''}" style="--c:${esc(color)}">
                        <div class="ann-head">
                          <span class="dot" style="background:${esc(color)}"></span>
                          <strong>${esc(e.subject?.name || 'Generale')}</strong>
                          <span class="badge">${esc(kindLabel)}</span>
                          <span class="muted">${formatDateIT(e.date)}</span>
                          ${e.rating ? `<span class="badge">${e.rating}/5</span>` : ''}
                          <span class="set-spacer"></span>
                          ${
                            e.source === 'annotation' && e.kind === 'deepen'
                              ? `<button type="button" class="ghost day-mini-btn" data-ann-resolve="${e.id}" data-resolved="${e.is_resolved ? '1' : '0'}">${e.is_resolved ? 'Risolto ✓' : 'Risolvi'}</button>`
                              : ''
                          }
                          ${
                            e.source === 'annotation'
                              ? `<button type="button" class="ghost day-mini-btn" data-ann-edit="${e.id}" aria-label="Modifica">✎</button>
                                 <button type="button" class="ghost day-mini-btn" data-ann-del="${e.id}" aria-label="Elimina">✕</button>`
                              : ''
                          }
                        </div>
                        ${
                          e.source === 'annotation' && state.editing?.id === e.id
                            ? annotationEditFormHTML(state.editing, state.subjects, state.items, 'ann-edit-form')
                            : `
                              ${
                                e.itemTitles.length
                                  ? `<div class="ann-topics-row">${e.itemTitles
                                      .map((t) => `<span class="badge">${esc(t)}</span>`)
                                      .join('')}</div>`
                                  : ''
                              }
                              ${
                                e.source === 'annotation'
                                  ? `<p class="ann-text">${esc(e.content)}</p>`
                                  : `<div class="ann-ses-notes">
                                       ${e.difficulties ? `<p><strong>Difficoltà:</strong> ${esc(e.difficulties)}</p>` : ''}
                                       ${e.to_review ? `<p><strong>Da rivedere:</strong> ${esc(e.to_review)}</p>` : ''}
                                       ${e.notes ? `<p><strong>Osservazioni:</strong> ${esc(e.notes)}</p>` : ''}
                                     </div>`
                              }
                            `
                        }
                      </article>
                    `
                  })
                  .join('')}
              </div>`
            : '<p class="muted st-empty">Nessuna annotazione trovata.</p>'
        }
      </section>
    </div>
  `

  body.querySelector('#ann-form-subj').addEventListener('change', (e) => {
    state.formSubjectId = e.target.value
    draw(status, sourcePills, body, state)
  })

  body.querySelector('#ann-reset-filters')?.addEventListener('click', () => {
    state.q = ''
    state.filterSubject = 'all'
    state.filterItem = 'all'
    state.filterDate = ''
    state.filterSource = 'all'
    draw(status, sourcePills, body, state)
  })

  body.querySelector('#ann-form').addEventListener('submit', async (e) => {
    e.preventDefault()
    const f = e.target
    try {
      await addAnnotation({
        note_date: f.note_date.value || todayISO(),
        kind: f.kind.value,
        subject_id: f.subject_id.value || null,
        program_item_id: f.program_item_id.value || null,
        content: f.content.value.trim(),
      })
      await reload(state)
      updateStatus(status, state)
      draw(status, sourcePills, body, state)
    } catch (err) {
      state.error = 'Errore: ' + err.message
      draw(status, sourcePills, body, state)
    }
  })

  body.querySelector('#ann-q').addEventListener('input', (e) => {
    state.q = e.target.value
    draw(status, sourcePills, body, state)
    const inp = body.querySelector('#ann-q')
    inp.focus()
    inp.setSelectionRange(inp.value.length, inp.value.length)
  })
  body.querySelector('#ann-f-subj').addEventListener('change', (e) => {
    state.filterSubject = e.target.value
    state.filterItem = 'all'
    draw(status, sourcePills, body, state)
  })
  body.querySelector('#ann-f-item').addEventListener('change', (e) => {
    state.filterItem = e.target.value
    draw(status, sourcePills, body, state)
  })
  body.querySelector('#ann-f-date').addEventListener('change', (e) => {
    state.filterDate = e.target.value
    draw(status, sourcePills, body, state)
  })
  body.querySelector('#ann-f-src').addEventListener('change', (e) => {
    state.filterSource = e.target.value
    draw(status, sourcePills, body, state)
  })

  body.querySelectorAll('[data-ann-resolve]').forEach((btn) =>
    btn.addEventListener('click', async () => {
      const next = btn.dataset.resolved !== '1'
      try {
        await updateAnnotation(btn.dataset.annResolve, { is_resolved: next })
        await reload(state)
        updateStatus(status, state)
        draw(status, sourcePills, body, state)
      } catch (err) {
        state.error = 'Errore: ' + err.message
        draw(status, sourcePills, body, state)
      }
    })
  )

  body.querySelectorAll('[data-ann-edit]').forEach((btn) =>
    btn.addEventListener('click', () => {
      const target = state.annotations.find((a) => a.id === btn.dataset.annEdit)
      if (!target) return
      state.editing =
        state.editing?.id === target.id ? null : createAnnotationDraft(target)
      draw(status, sourcePills, body, state)
      body.querySelector('#ann-edit-form textarea')?.focus()
    })
  )

  if (state.editing) {
    bindAnnotationEditForm(body.querySelector('#ann-edit-form'), state.editing, {
      onSubjectChange: () => draw(status, sourcePills, body, state),
      onCancel: () => {
        state.editing = null
        draw(status, sourcePills, body, state)
      },
      onSave: async (id, patch) => {
        try {
          await updateAnnotation(id, patch)
          state.editing = null
          await reload(state)
          updateStatus(status, state)
          draw(status, sourcePills, body, state)
        } catch (err) {
          state.error = 'Errore: ' + err.message
          draw(status, sourcePills, body, state)
        }
      },
    })
  }

  body.querySelectorAll('[data-ann-del]').forEach((btn) =>
    btn.addEventListener('click', async () => {
      if (!confirm('Eliminare questa annotazione?')) return
      try {
        await deleteAnnotation(btn.dataset.annDel)
        if (state.editing?.id === btn.dataset.annDel) state.editing = null
        await reload(state)
        updateStatus(status, state)
        draw(status, sourcePills, body, state)
      } catch (err) {
        state.error = 'Errore: ' + err.message
        draw(status, sourcePills, body, state)
      }
    })
  )
}
