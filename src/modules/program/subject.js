import {
  getSubject,
  listItems,
  addItem,
  updateItem,
  deleteItem,
  listReviewSelections,
  upsertReviewSelection,
  deleteReviewSelectionByItem,
  maybeGenerateFirstReview,
  listAnnotationsBySubject,
  addAnnotation,
  updateAnnotation,
  deleteAnnotation,
} from '../../services/database.js'
import { buildTree, nodeProgress, leafPct, subjectProgress, pctColor, STATUSES, KINDS } from '../../utils/calculations.js'
import { toISO } from '../../utils/dates.js'
import { esc } from '../../utils/html.js'

const LIST_PREFIX = '• '

export async function renderSubject(root, subjectId) {
  root.innerHTML = `
    <main>
      <header class="topbar">
        <a href="#programma" class="back">‹ Programma</a>
        <strong id="sub-title">…</strong>
        <div class="sub-top-actions">
          <span id="sub-pct" class="pct"></span>
          <button type="button" class="ghost sub-top-btn" id="sub-add-top" title="Nuovo argomento">+</button>
          <button type="button" class="ghost sub-top-btn" id="sub-edit-toggle" title="Modifica ordine ed elementi">Modifica</button>
        </div>
      </header>
      <div id="sub-body"></div>
    </main>
  `
  const body = root.querySelector('#sub-body')
  const state = {
    subject: null,
    editMode: false,
    showAddRoot: false,
    modalItemId: null,
    modalTab: 'notes',
    editingAnnId: null,
    error: '',
  }

  try {
    state.subject = await getSubject(subjectId)
    root.querySelector('#sub-title').textContent = state.subject.name
    await draw(root, body, subjectId, state)

    const onEsc = (e) => {
      if (!body.isConnected) {
        window.removeEventListener('keydown', onEsc)
        return
      }
      if (e.key === 'Escape' && state.modalItemId) {
        state.modalItemId = null
        draw(root, body, subjectId, state)
      }
    }
    window.addEventListener('keydown', onEsc)
  } catch (err) {
    body.innerHTML = `<p class="muted">Errore: ${esc(err.message)}</p>`
  }
}

function todayISO() {
  const d = new Date()
  return toISO(d.getFullYear(), d.getMonth(), d.getDate())
}

function kindOptions(selected) {
  return KINDS.map(
    (k) => `<option value="${k.id}" ${k.id === selected ? 'selected' : ''}>${k.label}</option>`
  ).join('')
}

function kindLabel(id) {
  return KINDS.find((k) => k.id === id)?.label || ''
}

function collectLeafDescendants(node) {
  if (!node.children?.length) return [node]
  return node.children.flatMap(collectLeafDescendants)
}

function ciambellinaSVG(pct) {
  const val = Math.max(0, Math.min(100, pct ?? 0))
  const color = pctColor(val)
  return `
    <svg class="sub-donut" viewBox="0 0 36 36" role="img" aria-label="${val}%">
      <circle cx="18" cy="18" r="14" fill="none" stroke="${color}" stroke-opacity="0.24" stroke-width="5" />
      ${
        val > 0
          ? `<circle
              cx="18" cy="18" r="14" fill="none"
              stroke="${color}" stroke-width="5"
              stroke-dasharray="${val} 100"
              pathLength="100"
              stroke-linecap="round"
              transform="rotate(-90 18 18)"
            />`
          : ''
      }
      <text x="18" y="20.8" text-anchor="middle" font-size="9" font-weight="800" fill="var(--text)">
        ${val}%
      </text>
    </svg>
  `
}

const storeKey = (id) => `sm-collapsed-${id}`

function loadCollapsed(subjectId) {
  try {
    return new Set(JSON.parse(localStorage.getItem(storeKey(subjectId)) || '[]'))
  } catch {
    return new Set()
  }
}

function saveCollapsed(subjectId, set) {
  try {
    localStorage.setItem(storeKey(subjectId), JSON.stringify([...set]))
  } catch {}
}

function splitItemAnnotations(anns) {
  let personalNote = null
  const listItems = []
  const extraNotes = []

  for (const a of anns) {
    if (a.kind === 'general' && a.content?.startsWith(LIST_PREFIX)) {
      listItems.push(a)
    } else if (a.kind === 'general' && !personalNote) {
      personalNote = a
    } else {
      extraNotes.push(a)
    }
  }
  return { personalNote, listItems, extraNotes }
}

function inlineMetaHTML(n, personalNote, listItems, extraNotes, isSub) {
  if (!personalNote && !listItems.length && !extraNotes.length) return ''
  return `
    <div class="sub-inline-meta${isSub ? ' is-sub' : ''}" data-inline-meta="${n.id}">
      ${personalNote ? `<p class="sub-inline-note">${esc(personalNote.content)}</p>` : ''}
      ${
        listItems.length
          ? `<ul class="sub-inline-list">
              ${listItems
                .map((item) => {
                  const label = item.content.slice(LIST_PREFIX.length)
                  return `
                    <li class="sub-inline-li${item.is_resolved ? ' done' : ''}">
                      <label>
                        <input type="checkbox" data-toggle-ann="${item.id}" ${item.is_resolved ? 'checked' : ''} />
                        <span>${esc(label)}</span>
                      </label>
                    </li>`
                })
                .join('')}
            </ul>`
          : ''
      }
      ${
        extraNotes.length
          ? `<div class="sub-inline-extras">
              ${extraNotes
                .map(
                  (a) =>
                    `<div class="sub-inline-extra${a.is_resolved ? ' done' : ''}"><span class="badge">${a.kind === 'deepen' ? 'Da approfondire' : 'Lezione'}</span> <span>${esc(a.content)}</span></div>`
                )
                .join('')}
            </div>`
          : ''
      }
    </div>
  `
}

function rowHTML(n, collapsed, selectedReviewIds, annotationsByItem, state, depth = 0) {
  const isGroup = n.children.length > 0
  const isSub = depth > 0
  const pct = isGroup ? nodeProgress(n) : leafPct(n)
  const toggle = isGroup
    ? `<button type="button" class="ghost toggle" data-toggle="${n.id}" aria-label="Apri o chiudi">▾</button>`
    : `<span class="toggle-spacer"></span>`

  const isRev = selectedReviewIds.has(n.id)
  const itemAnns = annotationsByItem.get(n.id) || []
  const { personalNote, listItems, extraNotes } = splitItemAnnotations(itemAnns)
  const noteCount = (personalNote ? 1 : 0) + listItems.length + extraNotes.length
  const editMode = state.editMode

  return `
    <li class="${isGroup && collapsed.has(n.id) ? 'collapsed' : ''}">
      <div class="node-row${isSub ? ' is-sub' : ''}${editMode ? ' is-editing' : ''}" ${editMode ? 'draggable="true"' : ''} data-id="${n.id}">
        ${editMode ? '<span class="grip" title="Trascina per spostare">⠿</span>' : ''}
        ${toggle}
        <span class="node-title">${esc(n.title)}</span>
        ${n.kind !== 'topic' ? `<span class="badge sub-kind-badge">${esc(kindLabel(n.kind))}</span>` : ''}
        ${isRev ? '<span class="badge sub-rev-badge" title="Incluso nei ripassi">↻</span>' : ''}
        <div class="sub-row-right">
          ${
            noteCount
              ? `<button type="button" class="ghost sub-note-btn has-notes" data-open-notes="${n.id}" title="Modifica note ed elenco (${noteCount})">📝 ${noteCount}</button>`
              : editMode
                ? ''
                : `<button type="button" class="ghost sub-note-btn" data-open-notes="${n.id}" title="Aggiungi note o elenco">📝</button>`
          }
          ${
            !isGroup
              ? `<select class="sub-status-select" data-status="${n.id}" style="--sc:${pctColor(pct)}" aria-label="Stato">
                  ${STATUSES.map(
                    (s) => `<option value="${s.id}" ${s.id === n.status ? 'selected' : ''}>${s.label}</option>`
                  ).join('')}
                </select>`
              : ''
          }
          ${
            editMode
              ? `
                <button type="button" class="ghost sub-row-btn" data-open-settings="${n.id}" title="Modifica argomento">✎</button>
                <button type="button" class="ghost sub-row-btn" data-add="${n.id}" title="Aggiungi sotto-elemento">+</button>
                <button type="button" class="ghost sub-row-btn" data-del="${n.id}" title="Elimina">✕</button>
              `
              : ''
          }
          <button type="button" class="sub-donut-btn" data-open-settings="${n.id}" title="${pct}% · Apri dettagli">
            ${ciambellinaSVG(pct)}
          </button>
        </div>
      </div>
      ${inlineMetaHTML(n, personalNote, listItems, extraNotes, isSub)}
      ${
        n.children.length
          ? `<ul class="tree">${n.children
              .map((c) => rowHTML(c, collapsed, selectedReviewIds, annotationsByItem, state, depth + 1))
              .join('')}</ul>`
          : ''
      }
    </li>`
}

function modalHTML(node, state, selectedReviewIds, annotationsByItem) {
  if (!node) return ''
  const isGroup = node.children.length > 0
  const pct = isGroup ? nodeProgress(node) : leafPct(node)
  const autoPct = STATUSES.find((s) => s.id === node.status)?.pct ?? 0
  const isRev = selectedReviewIds.has(node.id)
  const { personalNote, listItems, extraNotes } = splitItemAnnotations(
    annotationsByItem.get(node.id) || []
  )

  return `
    <div class="sub-modal-backdrop" data-modal-backdrop>
      <div class="sub-modal card" role="dialog" aria-modal="true" aria-labelledby="sub-modal-title" style="border-color:${esc(state.subject.color)}">
        <div class="sub-modal-head">
          <div class="sub-modal-title-wrap">
            <h2 id="sub-modal-title">${esc(node.title)}</h2>
            <span class="badge">${esc(kindLabel(node.kind))}</span>
          </div>
          <div class="sub-modal-head-right">
            ${ciambellinaSVG(pct)}
            <button type="button" class="ghost sub-row-btn" data-modal-close aria-label="Chiudi">✕</button>
          </div>
        </div>

        <div class="sub-tabs" role="tablist">
          <button type="button" class="ghost sub-tab${state.modalTab === 'notes' ? ' active' : ''}" data-tab="notes">
            Note & Elenco
          </button>
          <button type="button" class="ghost sub-tab${state.modalTab === 'settings' ? ' active' : ''}" data-tab="settings">
            Modifica & Stato
          </button>
        </div>

        ${
          state.modalTab === 'notes'
            ? `
              <div class="sub-modal-body stack">
                <form id="sub-personal-note-form" class="stack" data-note-item="${node.id}" data-note-id="${personalNote?.id || ''}">
                  <label class="sub-field-lbl" for="sub-personal-note-input">Nota personale</label>
                  <textarea id="sub-personal-note-input" name="content" rows="4" placeholder="Scrivi qui le tue note personali per questo argomento...">${esc(personalNote?.content || '')}</textarea>
                  <div class="row">
                    <button type="submit">Salva nota</button>
                    ${
                      personalNote
                        ? `<button type="button" class="ghost" data-del-ann="${personalNote.id}">Svuota nota</button>`
                        : ''
                    }
                  </div>
                </form>

                <div class="sub-list-box">
                  <span class="sub-field-lbl">Elenco</span>
                  ${
                    listItems.length
                      ? `<ul class="sub-checklist">
                          ${listItems
                            .map((item) => {
                              const label = item.content.slice(LIST_PREFIX.length)
                              if (state.editingAnnId === item.id) {
                                return `
                                  <li class="sub-check-item">
                                    <form class="row sub-inline-edit-form" data-edit-ann-form="${item.id}" data-is-list="1">
                                      <input type="text" name="content" value="${esc(label)}" required aria-label="Modifica voce elenco" />
                                      <button type="submit" class="day-mini-btn">Salva</button>
                                      <button type="button" class="ghost day-mini-btn" data-cancel-edit-ann>Annulla</button>
                                    </form>
                                  </li>
                                `
                              }
                              return `
                                <li class="sub-check-item${item.is_resolved ? ' done' : ''}">
                                  <label>
                                    <input type="checkbox" data-toggle-ann="${item.id}" data-resolved="${item.is_resolved ? '1' : '0'}" ${item.is_resolved ? 'checked' : ''} />
                                    <span>${esc(label)}</span>
                                  </label>
                                  <button type="button" class="ghost day-mini-btn" data-edit-ann="${item.id}" aria-label="Modifica voce">✎</button>
                                  <button type="button" class="ghost day-mini-btn" data-del-ann="${item.id}" aria-label="Elimina voce">✕</button>
                                </li>
                              `
                            })
                            .join('')}
                        </ul>`
                      : '<p class="muted sub-empty-note">Nessuna voce nell’elenco.</p>'
                  }
                  <form id="sub-list-add-form" class="row sub-list-form" data-list-item="${node.id}">
                    <input type="text" name="item_text" placeholder="Aggiungi punto all’elenco..." required />
                    <button type="submit" class="ghost">+ Aggiungi</button>
                  </form>
                </div>

                ${
                  extraNotes.length
                    ? `<div class="sub-list-box">
                        <span class="sub-field-lbl">Altre annotazioni collegate</span>
                        <ul class="sub-checklist">
                          ${extraNotes
                            .map((a) => {
                              if (state.editingAnnId === a.id) {
                                return `
                                  <li class="sub-check-item">
                                    <form class="stack sub-inline-edit-form" data-edit-ann-form="${a.id}" data-is-list="0">
                                      <div class="row">
                                        <input type="date" name="note_date" value="${esc(a.note_date || todayISO())}" required aria-label="Data" />
                                        <select name="kind" aria-label="Tipo">
                                          <option value="lesson" ${a.kind === 'lesson' ? 'selected' : ''}>Lezione</option>
                                          <option value="deepen" ${a.kind === 'deepen' ? 'selected' : ''}>Da approfondire</option>
                                          <option value="general" ${a.kind === 'general' ? 'selected' : ''}>Nota</option>
                                        </select>
                                      </div>
                                      <textarea name="content" rows="2" required aria-label="Testo annotazione">${esc(a.content)}</textarea>
                                      <div class="row">
                                        <button type="submit" class="day-mini-btn">Salva</button>
                                        <button type="button" class="ghost day-mini-btn" data-cancel-edit-ann>Annulla</button>
                                      </div>
                                    </form>
                                  </li>
                                `
                              }
                              return `
                                <li class="sub-check-item${a.is_resolved ? ' done' : ''}">
                                  <span class="sub-extra-text">
                                    <span class="badge">${a.kind === 'deepen' ? 'Da approfondire' : 'Lezione'}</span>
                                    ${esc(a.content)}
                                  </span>
                                  ${
                                    a.kind === 'deepen'
                                      ? `<button type="button" class="ghost day-mini-btn" data-toggle-ann="${a.id}" data-resolved="${a.is_resolved ? '1' : '0'}">${a.is_resolved ? '✓' : 'Risolvi'}</button>`
                                      : ''
                                  }
                                  <button type="button" class="ghost day-mini-btn" data-edit-ann="${a.id}" aria-label="Modifica">✎</button>
                                  <button type="button" class="ghost day-mini-btn" data-del-ann="${a.id}" aria-label="Elimina">✕</button>
                                </li>
                              `
                            })
                            .join('')}
                        </ul>
                      </div>`
                    : ''
                }
              </div>
            `
            : `
              <div class="sub-modal-body stack">
                <form id="sub-rename-form" class="row" data-rename="${node.id}">
                  <input type="text" name="title" value="${esc(node.title)}" placeholder="Titolo argomento" required />
                  <select name="kind" aria-label="Tipo">${kindOptions(node.kind)}</select>
                  <button type="submit">Salva</button>
                </form>

                ${
                  isGroup
                    ? `<div class="sub-list-box">
                        <span class="sub-field-lbl">Avanzamento gruppo (${pct}% dalla media dei sotto-argomenti)</span>
                        <div class="sub-quick-pills">
                          ${STATUSES.map(
                            (s) =>
                              `<button type="button" class="ghost sub-qpill" data-bulk-status="${node.id}" data-val="${s.id}" style="--qc:${pctColor(s.pct)}">Segna tutti: ${esc(s.label)}</button>`
                          ).join('')}
                        </div>
                      </div>`
                    : `<div class="sub-status-grid">
                        <label class="sub-field-col">
                          <span class="sub-field-lbl">Stato</span>
                          <select data-status="${node.id}" aria-label="Stato">
                            ${STATUSES.map(
                              (s) => `<option value="${s.id}" ${s.id === node.status ? 'selected' : ''}>${s.label}</option>`
                            ).join('')}
                          </select>
                        </label>
                        <label class="sub-field-col">
                          <span class="sub-field-lbl">Percentuale manuale (%)</span>
                          <input class="pct-input" type="number" min="0" max="100" step="5"
                                 data-pct="${node.id}" value="${node.completion_pct ?? ''}" placeholder="Auto (${autoPct}%)"
                                 aria-label="Percentuale" />
                        </label>
                      </div>`
                }

                <div class="row sub-modal-actions">
                  <button type="button" class="ghost rev-toggle${isRev ? ' active' : ''}" data-rev-toggle="${node.id}" aria-pressed="${isRev}">
                    ↻ ${isRev ? 'Incluso nei ripassi' : 'Includi nei ripassi'}
                  </button>
                </div>

                <div class="sub-list-box">
                  <span class="sub-field-lbl">Aggiungi sotto-argomento</span>
                  <form class="row sub-list-form" data-parent="${node.id}">
                    <input name="title" placeholder="Titolo sotto-elemento" required />
                    <select name="kind">${kindOptions('topic')}</select>
                    <button type="submit" class="ghost">+ Aggiungi</button>
                  </form>
                </div>

                <div class="sub-danger-row">
                  <button type="button" class="ghost sub-danger-btn" data-del="${node.id}">Elimina argomento</button>
                </div>
              </div>
            `
        }
      </div>
    </div>
  `
}

async function draw(root, body, subjectId, state) {
  const [items, selections, annotations] = await Promise.all([
    listItems(subjectId),
    listReviewSelections().catch(() => []),
    listAnnotationsBySubject(subjectId).catch(() => []),
  ])

  const roots = buildTree(items)
  const selectedReviewIds = new Set(selections.map((s) => s.program_item_id))
  const collapsed = loadCollapsed(subjectId)

  const annotationsByItem = new Map()
  for (const a of annotations) {
    if (!a.program_item_id) continue
    if (!annotationsByItem.has(a.program_item_id)) annotationsByItem.set(a.program_item_id, [])
    annotationsByItem.get(a.program_item_id).push(a)
  }

  const byId = new Map()
  const index = (nodes) =>
    nodes.forEach((n) => {
      byId.set(n.id, n)
      index(n.children)
    })
  index(roots)

  if (state.modalItemId && !byId.has(state.modalItemId)) {
    state.modalItemId = null
  }

  const siblingsOf = (parentId) => (parentId ? byId.get(parentId).children : roots)
  const isInside = (nodeId, ancestorId) => {
    for (let cur = byId.get(nodeId); cur; cur = byId.get(cur.parent_id)) {
      if (cur.id === ancestorId) return true
    }
    return false
  }

  const total = subjectProgress(roots)
  root.querySelector('#sub-pct').textContent = total == null ? '' : total + '%'

  const editToggleBtn = root.querySelector('#sub-edit-toggle')
  if (editToggleBtn) {
    editToggleBtn.textContent = state.editMode ? 'Fine' : 'Modifica'
    editToggleBtn.classList.toggle('active', state.editMode)
  }
  const addTopBtn = root.querySelector('#sub-add-top')
  if (addTopBtn) {
    addTopBtn.classList.toggle('active', state.showAddRoot)
  }

  const subjectColor = state.subject?.color || 'var(--accent)'

  body.innerHTML = `
    ${
      state.showAddRoot || state.editMode
        ? `<section class="card sub-add-card">
            <div class="sub-add-head">
              <h2>Nuovo argomento</h2>
              ${
                state.showAddRoot && !state.editMode
                  ? '<button type="button" class="ghost day-mini-btn" id="sub-close-add-root">Chiudi</button>'
                  : ''
              }
            </div>
            <form class="row" data-parent="">
              <input name="title" placeholder="Titolo (es. Limiti)" required />
              <select name="kind">${kindOptions('topic')}</select>
              <button type="submit">Aggiungi</button>
            </form>
          </section>`
        : ''
    }

    ${state.error ? `<p class="muted tt-err">${esc(state.error)}</p>` : ''}

    <section class="card sub-tree-card" style="--subj:${esc(subjectColor)}; border-color:${esc(subjectColor)}">
      ${
        roots.length
          ? `<ul class="tree root">${roots
              .map((n) => rowHTML(n, collapsed, selectedReviewIds, annotationsByItem, state))
              .join('')}</ul>`
          : '<p class="muted">Il programma è vuoto. Premi <strong>+</strong> in alto per aggiungere il primo argomento.</p>'
      }
    </section>

    ${modalHTML(state.modalItemId ? byId.get(state.modalItemId) : null, state, selectedReviewIds, annotationsByItem)}
  `

  const run = async (fn) => {
    state.error = ''
    try {
      await fn()
      await draw(root, body, subjectId, state)
    } catch (err) {
      state.error = 'Errore: ' + err.message
      await draw(root, body, subjectId, state)
    }
  }

  if (addTopBtn) {
    addTopBtn.onclick = () => {
      state.showAddRoot = !state.showAddRoot
      draw(root, body, subjectId, state).then(() => {
        if (state.showAddRoot) body.querySelector('.sub-add-card input[name="title"]')?.focus()
      })
    }
  }

  if (editToggleBtn) {
    editToggleBtn.onclick = () => {
      state.editMode = !state.editMode
      draw(root, body, subjectId, state)
    }
  }

  async function move(dragId, targetId, zone) {
    const dragged = byId.get(dragId)
    const target = byId.get(targetId)
    const newParentId = zone === 'inside' ? targetId : target.parent_id ?? null

    const list = siblingsOf(newParentId).filter((n) => n.id !== dragId)
    let at = list.length
    if (zone !== 'inside') at = list.findIndex((n) => n.id === targetId) + (zone === 'after' ? 1 : 0)
    list.splice(at, 0, dragged)

    await Promise.all(
      list.map((n, i) => {
        if (n.id === dragId) return updateItem(n.id, { parent_id: newParentId, position: i })
        if (n.position !== i) return updateItem(n.id, { position: i })
        return null
      })
    )
  }

  body.onsubmit = (e) => {
    e.preventDefault()
    const form = e.target

    if (form.id === 'sub-personal-note-form') {
      const itemId = form.dataset.noteItem
      const noteId = form.dataset.noteId
      const content = form.elements.content.value.trim()
      return run(async () => {
        if (!content) {
          if (noteId) await deleteAnnotation(noteId)
        } else if (noteId) {
          await updateAnnotation(noteId, { content })
        } else {
          await addAnnotation({
            note_date: todayISO(),
            subject_id: subjectId,
            program_item_id: itemId,
            kind: 'general',
            content,
          })
        }
      })
    }

    if (form.id === 'sub-list-add-form') {
      const itemId = form.dataset.listItem
      const text = form.elements.item_text.value.trim()
      if (!text) return
      return run(() =>
        addAnnotation({
          note_date: todayISO(),
          subject_id: subjectId,
          program_item_id: itemId,
          kind: 'general',
          content: LIST_PREFIX + text,
          is_resolved: false,
        })
      )
    }

    if (form.dataset.editAnnForm) {
      const id = form.dataset.editAnnForm
      const isList = form.dataset.isList === '1'
      const rawContent = form.elements.content.value.trim()
      if (!rawContent) return
      const patch = isList
        ? { content: LIST_PREFIX + rawContent }
        : {
            note_date: form.elements.note_date?.value || todayISO(),
            kind: form.elements.kind?.value || 'general',
            content: rawContent,
          }
      return run(async () => {
        await updateAnnotation(id, patch)
        state.editingAnnId = null
      })
    }

    if (form.id === 'sub-rename-form') {
      const id = form.dataset.rename
      const title = form.elements.title.value.trim()
      if (!title) return
      return run(() => updateItem(id, { title, kind: form.elements.kind.value }))
    }

    if (form.dataset.parent !== undefined) {
      const parentId = form.dataset.parent || null
      const title = form.elements.title.value.trim()
      if (!title) return
      return run(async () => {
        await addItem(subjectId, parentId, title, form.elements.kind.value, siblingsOf(parentId).length)
        if (!parentId) state.showAddRoot = false
      })
    }
  }

  body.onclick = (e) => {
    if (e.target.closest('#sub-close-add-root')) {
      state.showAddRoot = false
      draw(root, body, subjectId, state)
      return
    }

    if (e.target.matches('[data-modal-backdrop]') || e.target.closest('[data-modal-close]')) {
      state.modalItemId = null
      state.editingAnnId = null
      draw(root, body, subjectId, state)
      return
    }

    const editAnn = e.target.closest('[data-edit-ann]')
    if (editAnn) {
      state.editingAnnId =
        state.editingAnnId === editAnn.dataset.editAnn ? null : editAnn.dataset.editAnn
      draw(root, body, subjectId, state).then(() => {
        const el = body.querySelector('[data-edit-ann-form] input[name="content"], [data-edit-ann-form] textarea[name="content"]')
        el?.focus()
      })
      return
    }

    if (e.target.closest('[data-cancel-edit-ann]')) {
      state.editingAnnId = null
      draw(root, body, subjectId, state)
      return
    }

    const tabBtn = e.target.closest('[data-tab]')
    if (tabBtn) {
      state.modalTab = tabBtn.dataset.tab
      draw(root, body, subjectId, state)
      return
    }

    const tog = e.target.closest('[data-toggle]')
    if (tog) {
      const id = tog.dataset.toggle
      if (collapsed.has(id)) collapsed.delete(id)
      else collapsed.add(id)
      tog.closest('li').classList.toggle('collapsed', collapsed.has(id))
      saveCollapsed(subjectId, collapsed)
      return
    }

    const bulkStatusBtn = e.target.closest('[data-bulk-status]')
    if (bulkStatusBtn) {
      const node = byId.get(bulkStatusBtn.dataset.bulkStatus)
      const newStatus = bulkStatusBtn.dataset.val
      if (!node) return
      const leaves = collectLeafDescendants(node)
      return run(async () => {
        await Promise.all(
          leaves.map(async (leaf) => {
            await updateItem(leaf.id, { status: newStatus, completion_pct: null })
            await maybeGenerateFirstReview(leaf.id, newStatus).catch(() => null)
          })
        )
      })
    }

    const openNotes = e.target.closest('[data-open-notes]')
    if (openNotes) {
      state.modalItemId = openNotes.dataset.openNotes
      state.modalTab = 'notes'
      draw(root, body, subjectId, state)
      return
    }

    const openSettings = e.target.closest('[data-open-settings]')
    if (openSettings) {
      state.modalItemId = openSettings.dataset.openSettings
      state.modalTab = 'settings'
      draw(root, body, subjectId, state)
      return
    }

    const add = e.target.closest('[data-add]')
    if (add) {
      const li = add.closest('li')
      if (li.querySelector(':scope > .inline-add')) return
      const form = document.createElement('form')
      form.className = 'row inline-add'
      form.dataset.parent = add.dataset.add
      form.innerHTML = `
        <input name="title" placeholder="Nuovo sotto-elemento" required />
        <select name="kind">${kindOptions('topic')}</select>
        <button type="submit">Aggiungi</button>
        <button type="button" class="ghost" data-cancel>Annulla</button>
      `
      li.querySelector('.node-row').after(form)
      form.elements.title.focus()
      return
    }

    const cancel = e.target.closest('[data-cancel]')
    if (cancel) {
      cancel.closest('form').remove()
      return
    }

    const rev = e.target.closest('[data-rev-toggle]')
    if (rev) {
      const id = rev.dataset.revToggle
      const node = byId.get(id)
      return run(async () => {
        if (selectedReviewIds.has(id)) {
          await deleteReviewSelectionByItem(id)
        } else {
          await upsertReviewSelection(id, 'theory')
          if (node) await maybeGenerateFirstReview(id, node.status).catch(() => null)
        }
      })
    }

    const delAnn = e.target.closest('[data-del-ann]')
    if (delAnn) {
      return run(() => deleteAnnotation(delAnn.dataset.delAnn))
    }

    const toggleAnnBtn = e.target.closest('button[data-toggle-ann]')
    if (toggleAnnBtn) {
      const next = toggleAnnBtn.dataset.resolved !== '1'
      return run(() => updateAnnotation(toggleAnnBtn.dataset.toggleAnn, { is_resolved: next }))
    }

    const del = e.target.closest('[data-del]')
    if (del) {
      if (confirm('Eliminare questo elemento e tutti i suoi sotto-elementi?')) {
        const id = del.dataset.del
        if (state.modalItemId === id) state.modalItemId = null
        return run(() => deleteItem(id))
      }
      return
    }

    const inlineMeta = e.target.closest('[data-inline-meta]')
    if (inlineMeta && !e.target.closest('label, input, button')) {
      state.modalItemId = inlineMeta.dataset.inlineMeta
      state.modalTab = 'notes'
      draw(root, body, subjectId, state)
      return
    }

    // Cliccando la riga (al di fuori di bottoni, input e select) si apre la scheda Note & Elenco
    const row = e.target.closest('.node-row')
    if (row && !e.target.closest('button, input, select, .grip')) {
      state.modalItemId = row.dataset.id
      state.modalTab = 'notes'
      draw(root, body, subjectId, state)
    }
  }

  body.onchange = (e) => {
    const toggleAnnCb = e.target.closest('input[data-toggle-ann]')
    if (toggleAnnCb) {
      return run(() => updateAnnotation(toggleAnnCb.dataset.toggleAnn, { is_resolved: toggleAnnCb.checked }))
    }

    const status = e.target.closest('[data-status]')
    if (status) {
      const id = status.dataset.status
      const newStatus = status.value
      return run(async () => {
        await updateItem(id, { status: newStatus, completion_pct: null })
        await maybeGenerateFirstReview(id, newStatus).catch(() => null)
      })
    }

    const pct = e.target.closest('[data-pct]')
    if (pct) {
      const raw = pct.value.trim()
      const value = raw === '' ? null : Math.min(100, Math.max(0, Math.round(Number(raw))))
      return run(() => updateItem(pct.dataset.pct, { completion_pct: value }))
    }
  }

  // Trascinamento attivo in modalità Modifica
  let dragId = null
  const clearMarks = () =>
    body
      .querySelectorAll('.drop-before, .drop-after, .drop-inside')
      .forEach((el) => el.classList.remove('drop-before', 'drop-after', 'drop-inside'))

  const zoneOf = (e, row) => {
    const r = row.getBoundingClientRect()
    const ratio = (e.clientY - r.top) / r.height
    return ratio < 0.3 ? 'before' : ratio > 0.7 ? 'after' : 'inside'
  }

  body.ondragstart = (e) => {
    if (!state.editMode) return
    const row = e.target.closest?.('.node-row')
    if (!row) return
    dragId = row.dataset.id
    e.dataTransfer.effectAllowed = 'move'
    e.dataTransfer.setData('text/plain', dragId)
    row.classList.add('dragging')
  }

  body.ondragend = () => {
    dragId = null
    body.querySelectorAll('.dragging').forEach((el) => el.classList.remove('dragging'))
    clearMarks()
  }

  body.ondragover = (e) => {
    if (!state.editMode) return
    const row = e.target.closest?.('.node-row')
    if (!row || !dragId || isInside(row.dataset.id, dragId)) return
    e.preventDefault()
    clearMarks()
    row.classList.add('drop-' + zoneOf(e, row))
  }

  body.ondrop = (e) => {
    if (!state.editMode) return
    const row = e.target.closest?.('.node-row')
    if (!row || !dragId || isInside(row.dataset.id, dragId)) return
    e.preventDefault()
    const zone = zoneOf(e, row)
    const id = dragId
    dragId = null
    clearMarks()
    run(() => move(id, row.dataset.id, zone))
  }
}
