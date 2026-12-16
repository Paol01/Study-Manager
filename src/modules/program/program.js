import {
  getCurrentYear,
  getOrCreateSemester,
  listSubjects,
  getSubject,
  addSubject,
  deleteSubject,
  listFullItemsForSubjects,
  listReviewSelections,
  upsertReviewSelection,
  deleteReviewSelectionByItem,
  maybeGenerateFirstReview,
  listAnnotationsForSubjects,
  addItem,
  updateItem,
  deleteItem,
  addAnnotation,
  updateAnnotation,
  deleteAnnotation,
} from '../../services/database.js'
import { buildTree, subjectProgress, pctColor } from '../../utils/calculations.js'
import { esc } from '../../utils/html.js'
import {
  LIST_PREFIX,
  todayISO,
  kindOptions,
  collectLeafDescendants,
  loadCollapsed,
  saveCollapsed,
  subjectTreeHTML,
  subjectModalHTML,
} from './subject.js'

const PALETTE = ['#4f8cff', '#e0a0dc', '#f4c6aa', '#7fd6a0', '#f2d35c', '#ff7b7b', '#5fd0d0', '#a98bff']
const PROG_COLLAPSED_KEY = 'sm-prog-collapsed'

function loadCollapsedSubjects() {
  try {
    return new Set(JSON.parse(localStorage.getItem(PROG_COLLAPSED_KEY) || '[]'))
  } catch {
    return new Set()
  }
}

function saveCollapsedSubjects(set) {
  try {
    localStorage.setItem(PROG_COLLAPSED_KEY, JSON.stringify([...set]))
  } catch {}
}

/**
 * Renderizza la sezione Programma con tutte le materie disposte orizzontalmente a tendina.
 * @param {HTMLElement} root
 * @param {string|null} focusSubjectId
 */
export async function renderProgram(root, focusSubjectId = null) {
  root.innerHTML = `
    <main class="prog-page">
      <header class="topbar prog-topbar">
        <div class="prog-title-block">
          <strong>Programma</strong>
          <span id="prog-status" class="muted">Caricamento…</span>
        </div>
        <div class="sub-top-actions prog-top-actions">
          <button type="button" class="ghost sub-top-btn" id="prog-toggle-all" title="Espandi o comprimi tutti i programmi">Comprimi tutto</button>
          <button type="button" class="ghost sub-top-btn" id="prog-add-toggle" title="Nuova materia">+ Materia</button>
          <button type="button" class="ghost sub-top-btn" id="prog-manage-toggle" title="Gestisci elenco materie">Gestisci</button>
        </div>
      </header>
      <div id="prog-body"></div>
    </main>
  `

  const status = root.querySelector('#prog-status')
  const body = root.querySelector('#prog-body')

  const state = {
    semesterId: null,
    focusSubjectId,
    showAddSubject: false,
    manageSubjects: false,
    collapsedSubjects: loadCollapsedSubjects(),
    collapsedNodesBySubject: new Map(),
    editingSubjects: new Set(),
    addingRootSubjects: new Set(),
    modalSubjectId: null,
    modalItemId: null,
    modalTab: 'notes',
    editingAnnId: null,
    error: '',
    subjects: [],
    rootsBySubject: new Map(),
    byIdBySubject: new Map(),
    progressBySubject: new Map(),
    selectedReviewIds: new Set(),
    annotationsByItem: new Map(),
  }

  if (focusSubjectId && state.collapsedSubjects.has(focusSubjectId)) {
    state.collapsedSubjects.delete(focusSubjectId)
    saveCollapsedSubjects(state.collapsedSubjects)
  }

  const getCollapsedNodes = (sid) => {
    if (!state.collapsedNodesBySubject.has(sid)) {
      state.collapsedNodesBySubject.set(sid, loadCollapsed(sid))
    }
    return state.collapsedNodesBySubject.get(sid)
  }

  async function fetchData() {
    let subjects = await listSubjects(state.semesterId)
    if (state.focusSubjectId && !subjects.some((s) => s.id === state.focusSubjectId)) {
      const extra = await getSubject(state.focusSubjectId).catch(() => null)
      if (extra) subjects = [...subjects, extra]
    }
    const subjectIds = subjects.map((s) => s.id)

    const [items, selections, annotations] = await Promise.all([
      listFullItemsForSubjects(subjectIds),
      listReviewSelections().catch(() => []),
      listAnnotationsForSubjects(subjectIds).catch(() => []),
    ])

    state.subjects = subjects
    state.selectedReviewIds = new Set(selections.map((s) => s.program_item_id))

    const annotationsByItem = new Map()
    for (const a of annotations) {
      if (!a.program_item_id) continue
      if (!annotationsByItem.has(a.program_item_id)) annotationsByItem.set(a.program_item_id, [])
      annotationsByItem.get(a.program_item_id).push(a)
    }
    state.annotationsByItem = annotationsByItem

    const itemsBySubject = new Map()
    for (const item of items) {
      if (!itemsBySubject.has(item.subject_id)) itemsBySubject.set(item.subject_id, [])
      itemsBySubject.get(item.subject_id).push(item)
    }

    const rootsBySubject = new Map()
    const byIdBySubject = new Map()
    const progressBySubject = new Map()

    for (const s of subjects) {
      const roots = buildTree(itemsBySubject.get(s.id) || [])
      const byId = new Map()
      const index = (nodes) =>
        nodes.forEach((n) => {
          byId.set(n.id, n)
          index(n.children)
        })
      index(roots)
      rootsBySubject.set(s.id, roots)
      byIdBySubject.set(s.id, byId)
      progressBySubject.set(s.id, subjectProgress(roots))
    }

    state.rootsBySubject = rootsBySubject
    state.byIdBySubject = byIdBySubject
    state.progressBySubject = progressBySubject

    if (
      state.modalItemId &&
      (!state.modalSubjectId || !byIdBySubject.get(state.modalSubjectId)?.has(state.modalItemId))
    ) {
      state.modalItemId = null
      state.modalSubjectId = null
    }
  }

  function syncTopButtons() {
    const addBtn = root.querySelector('#prog-add-toggle')
    const manageBtn = root.querySelector('#prog-manage-toggle')
    const toggleAllBtn = root.querySelector('#prog-toggle-all')

    if (addBtn) addBtn.classList.toggle('active', state.showAddSubject)
    if (manageBtn) {
      manageBtn.textContent = state.manageSubjects ? 'Fine' : 'Gestisci'
      manageBtn.classList.toggle('active', state.manageSubjects)
    }
    if (toggleAllBtn) {
      const hasSubjects = state.subjects.length > 0
      toggleAllBtn.hidden = !hasSubjects
      const allOpen = hasSubjects && state.subjects.every((s) => !state.collapsedSubjects.has(s.id))
      toggleAllBtn.textContent = allOpen ? 'Comprimi tutto' : 'Espandi tutto'
    }
  }

  function renderView({ preserveScroll = true } = {}) {
    const prevScroll = preserveScroll ? window.scrollY : null
    syncTopButtons()

    const modalSubject = state.modalSubjectId
      ? state.subjects.find((s) => s.id === state.modalSubjectId) || null
      : null
    const modalNode =
      modalSubject && state.modalItemId
        ? state.byIdBySubject.get(modalSubject.id)?.get(state.modalItemId) || null
        : null

    body.innerHTML = `
      ${
        state.showAddSubject
          ? `<section class="card sub-add-card prog-new-subj-card">
              <div class="sub-add-head">
                <h2>Nuova materia</h2>
                <button type="button" class="ghost day-mini-btn" id="prog-close-add">Chiudi</button>
              </div>
              <form id="subject-form" class="stack">
                <input name="name" placeholder="Nome (es. Analisi Matematica 1)" required />
                <div class="row">
                  <input name="cfu" type="number" step="0.5" min="0" placeholder="CFU" />
                  <input name="drive_url" type="url" placeholder="Link cartella Drive (facoltativo)" />
                </div>
                <div class="row swatches">
                  ${PALETTE.map(
                    (c, i) => `
                    <label class="swatch" style="background:${c}">
                      <input type="radio" name="color" value="${c}" ${i === 0 ? 'checked' : ''} />
                    </label>`
                  ).join('')}
                </div>
                <button type="submit">Aggiungi materia</button>
              </form>
            </section>`
          : ''
      }

      ${state.error ? `<p class="muted tt-err">${esc(state.error)}</p>` : ''}

      ${
        state.subjects.length
          ? `<div class="prog-grid">
              ${state.subjects
                .map((s) => {
                  const isOpen = !state.collapsedSubjects.has(s.id)
                  const isEditing = state.editingSubjects.has(s.id)
                  const showAddRoot = state.addingRootSubjects.has(s.id)
                  const pct = state.progressBySubject.get(s.id)
                  const roots = state.rootsBySubject.get(s.id) || []
                  const collapsedNodes = getCollapsedNodes(s.id)

                  return `
                    <article
                      class="card prog-card${isOpen ? ' is-open' : ''}${isEditing ? ' is-editing' : ''}"
                      id="prog-card-${s.id}"
                      data-subject-card="${s.id}"
                      style="--subj:${esc(s.color)}; border-color: color-mix(in srgb, ${esc(s.color)} 55%, var(--border))"
                    >
                      <div class="prog-card-head">
                        <div class="prog-card-head-top">
                          <button
                            type="button"
                            class="prog-card-toggle"
                            data-subj-toggle="${s.id}"
                            aria-expanded="${isOpen}"
                            title="${isOpen ? 'Comprimi programma' : 'Espandi programma'}"
                          >
                            <span class="prog-chevron" aria-hidden="true">▾</span>
                            <span class="dot" style="background:${esc(s.color)}"></span>
                            <span class="prog-card-title">${esc(s.name)}</span>
                            ${s.cfu ? `<span class="badge">${esc(s.cfu)} CFU</span>` : ''}
                          </button>
                          <div class="prog-card-actions">
                            ${
                              s.drive_url
                                ? `<a href="${esc(s.drive_url)}" class="prog-drive-link" target="_blank" rel="noopener">Drive</a>`
                                : ''
                            }
                            <span class="pct" style="color:${pct != null ? pctColor(pct) : 'var(--muted)'}">
                              ${pct != null ? pct + '%' : '—'}
                            </span>
                            <button
                              type="button"
                              class="ghost sub-top-btn${showAddRoot ? ' active' : ''}"
                              data-subj-add-root="${s.id}"
                              title="Nuovo argomento"
                            >+</button>
                            <button
                              type="button"
                              class="ghost sub-top-btn${isEditing ? ' active' : ''}"
                              data-subj-edit="${s.id}"
                              title="Modifica ordine ed elementi"
                            >${isEditing ? 'Fine' : 'Modifica'}</button>
                            ${
                              state.manageSubjects
                                ? `<button type="button" class="ghost sub-row-btn sub-danger-btn" data-del-subject="${s.id}" aria-label="Elimina materia" title="Elimina materia">✕</button>`
                                : ''
                            }
                          </div>
                        </div>
                        <div class="bar">
                          <span style="width:${pct ?? 0}%; background:${pctColor(pct ?? 0)}"></span>
                        </div>
                      </div>
                      ${
                        isOpen
                          ? `<div class="prog-card-body">
                              ${subjectTreeHTML({
                                subject: s,
                                roots,
                                collapsed: collapsedNodes,
                                selectedReviewIds: state.selectedReviewIds,
                                annotationsByItem: state.annotationsByItem,
                                isEditing,
                                showAddRoot,
                              })}
                            </div>`
                          : ''
                      }
                    </article>
                  `
                })
                .join('')}
            </div>`
          : '<section class="card"><p class="muted">Nessuna materia. Premi <strong>+ Materia</strong> in alto per aggiungere la prima.</p></section>'
      }

      ${subjectModalHTML({
        node: modalNode,
        subject: modalSubject,
        modalTab: state.modalTab,
        editingAnnId: state.editingAnnId,
        selectedReviewIds: state.selectedReviewIds,
        annotationsByItem: state.annotationsByItem,
      })}
    `

    if (prevScroll !== null) {
      window.scrollTo(0, prevScroll)
    }
  }

  const run = async (fn) => {
    state.error = ''
    try {
      await fn()
      await fetchData()
      renderView()
    } catch (err) {
      state.error = 'Errore: ' + err.message
      renderView()
    }
  }

  const siblingsOf = (subjectId, parentId) =>
    parentId
      ? state.byIdBySubject.get(subjectId)?.get(parentId)?.children || []
      : state.rootsBySubject.get(subjectId) || []

  const isInside = (subjectId, nodeId, ancestorId) => {
    const byId = state.byIdBySubject.get(subjectId)
    if (!byId) return false
    for (let cur = byId.get(nodeId); cur; cur = byId.get(cur.parent_id)) {
      if (cur.id === ancestorId) return true
    }
    return false
  }

  async function move(subjectId, dragId, targetId, zone) {
    const byId = state.byIdBySubject.get(subjectId)
    const dragged = byId?.get(dragId)
    const target = byId?.get(targetId)
    if (!dragged || !target) return
    const newParentId = zone === 'inside' ? targetId : target.parent_id ?? null

    const list = siblingsOf(subjectId, newParentId).filter((n) => n.id !== dragId)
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

  root.querySelector('#prog-add-toggle').onclick = () => {
    state.showAddSubject = !state.showAddSubject
    renderView()
    if (state.showAddSubject) body.querySelector('#subject-form input[name="name"]')?.focus()
  }

  root.querySelector('#prog-manage-toggle').onclick = () => {
    state.manageSubjects = !state.manageSubjects
    renderView()
  }

  root.querySelector('#prog-toggle-all').onclick = () => {
    const allOpen = state.subjects.every((s) => !state.collapsedSubjects.has(s.id))
    if (allOpen) {
      state.subjects.forEach((s) => state.collapsedSubjects.add(s.id))
    } else {
      state.collapsedSubjects.clear()
    }
    saveCollapsedSubjects(state.collapsedSubjects)
    renderView()
  }

  body.onsubmit = (e) => {
    e.preventDefault()
    const form = e.target

    if (form.id === 'subject-form') {
      state.error = ''
      return run(async () => {
        const created = await addSubject(state.semesterId, {
          name: form.name.value.trim(),
          color: form.color.value,
          cfu: form.cfu.value ? Number(form.cfu.value) : null,
          drive_url: form.drive_url.value.trim() || null,
        })
        if (created?.id) {
          state.collapsedSubjects.delete(created.id)
          saveCollapsedSubjects(state.collapsedSubjects)
        }
        state.showAddSubject = false
      })
    }

    if (form.id === 'sub-personal-note-form') {
      const itemId = form.dataset.noteItem
      const noteId = form.dataset.noteId
      const sid = state.modalSubjectId
      const content = form.elements.content.value.trim()
      return run(async () => {
        if (!content) {
          if (noteId) await deleteAnnotation(noteId)
        } else if (noteId) {
          await updateAnnotation(noteId, { content })
        } else {
          await addAnnotation({
            note_date: todayISO(),
            subject_id: sid,
            program_item_id: itemId,
            kind: 'general',
            content,
          })
        }
      })
    }

    if (form.id === 'sub-list-add-form') {
      const itemId = form.dataset.listItem
      const sid = state.modalSubjectId
      const text = form.elements.item_text.value.trim()
      if (!text) return
      return run(async () => {
        await addAnnotation({
          note_date: todayISO(),
          subject_id: sid,
          program_item_id: itemId,
          kind: 'general',
          content: LIST_PREFIX + text,
          is_resolved: false,
        })
      }).then(() => {
        body.querySelector('#sub-list-add-form input[name="item_text"]')?.focus()
      })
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
      const sid = form.dataset.subjectId || form.closest('[data-subject-card]')?.dataset.subjectCard || state.modalSubjectId
      const title = form.elements.title.value.trim()
      if (!title || !sid) return
      return run(async () => {
        await addItem(sid, parentId, title, form.elements.kind.value, siblingsOf(sid, parentId).length)
        if (!parentId) state.addingRootSubjects.delete(sid)
      })
    }
  }

  body.onclick = (e) => {
    if (e.target.closest('#prog-close-add')) {
      state.showAddSubject = false
      renderView()
      return
    }

    const subjToggle = e.target.closest('[data-subj-toggle]')
    if (subjToggle) {
      const sid = subjToggle.dataset.subjToggle
      if (state.collapsedSubjects.has(sid)) state.collapsedSubjects.delete(sid)
      else state.collapsedSubjects.add(sid)
      saveCollapsedSubjects(state.collapsedSubjects)
      renderView()
      return
    }

    const subjAddRoot = e.target.closest('[data-subj-add-root]')
    if (subjAddRoot) {
      const sid = subjAddRoot.dataset.subjAddRoot
      const wasCollapsed = state.collapsedSubjects.has(sid)
      if (wasCollapsed) {
        state.collapsedSubjects.delete(sid)
        saveCollapsedSubjects(state.collapsedSubjects)
        state.addingRootSubjects.add(sid)
      } else if (state.addingRootSubjects.has(sid)) {
        state.addingRootSubjects.delete(sid)
      } else {
        state.addingRootSubjects.add(sid)
      }
      renderView()
      if (state.addingRootSubjects.has(sid)) {
        const input = body.querySelector(`[data-subject-card="${sid}"] .sub-add-card input[name="title"]`)
        input?.focus()
      }
      return
    }

    const closeAddRoot = e.target.closest('[data-close-add-root]')
    if (closeAddRoot) {
      state.addingRootSubjects.delete(closeAddRoot.dataset.closeAddRoot)
      renderView()
      return
    }

    const subjEdit = e.target.closest('[data-subj-edit]')
    if (subjEdit) {
      const sid = subjEdit.dataset.subjEdit
      if (state.collapsedSubjects.has(sid)) {
        state.collapsedSubjects.delete(sid)
        saveCollapsedSubjects(state.collapsedSubjects)
        state.editingSubjects.add(sid)
      } else if (state.editingSubjects.has(sid)) {
        state.editingSubjects.delete(sid)
      } else {
        state.editingSubjects.add(sid)
      }
      renderView()
      return
    }

    const delSubject = e.target.closest('[data-del-subject]')
    if (delSubject) {
      if (!confirm('Eliminare la materia? Verranno eliminati anche i dati collegati.')) return
      const sid = delSubject.dataset.delSubject
      return run(async () => {
        await deleteSubject(sid)
        state.collapsedSubjects.delete(sid)
        state.editingSubjects.delete(sid)
        state.addingRootSubjects.delete(sid)
        saveCollapsedSubjects(state.collapsedSubjects)
      })
    }

    if (e.target.matches('[data-modal-backdrop]') || e.target.closest('[data-modal-close]')) {
      state.modalItemId = null
      state.modalSubjectId = null
      state.editingAnnId = null
      renderView()
      return
    }

    const editAnn = e.target.closest('[data-edit-ann]')
    if (editAnn) {
      state.editingAnnId =
        state.editingAnnId === editAnn.dataset.editAnn ? null : editAnn.dataset.editAnn
      renderView()
      const el = body.querySelector('[data-edit-ann-form] input[name="content"], [data-edit-ann-form] textarea[name="content"]')
      el?.focus()
      return
    }

    if (e.target.closest('[data-cancel-edit-ann]')) {
      state.editingAnnId = null
      renderView()
      return
    }

    const tabBtn = e.target.closest('[data-tab]')
    if (tabBtn) {
      state.modalTab = tabBtn.dataset.tab
      renderView()
      return
    }

    const tog = e.target.closest('[data-toggle]')
    if (tog) {
      const sid = tog.closest('[data-subject-card]')?.dataset.subjectCard
      if (!sid) return
      const collapsed = getCollapsedNodes(sid)
      const id = tog.dataset.toggle
      if (collapsed.has(id)) collapsed.delete(id)
      else collapsed.add(id)
      tog.closest('li').classList.toggle('collapsed', collapsed.has(id))
      saveCollapsed(sid, collapsed)
      return
    }

    const bulkStatusBtn = e.target.closest('[data-bulk-status]')
    if (bulkStatusBtn) {
      const sid = state.modalSubjectId
      const node = state.byIdBySubject.get(sid)?.get(bulkStatusBtn.dataset.bulkStatus)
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
      state.modalSubjectId = openNotes.closest('[data-subject-card]')?.dataset.subjectCard || null
      state.modalItemId = openNotes.dataset.openNotes
      state.modalTab = 'notes'
      state.editingAnnId = null
      renderView()
      return
    }

    const openSettings = e.target.closest('[data-open-settings]')
    if (openSettings) {
      state.modalSubjectId = openSettings.closest('[data-subject-card]')?.dataset.subjectCard || null
      state.modalItemId = openSettings.dataset.openSettings
      state.modalTab = 'settings'
      state.editingAnnId = null
      renderView()
      return
    }

    const add = e.target.closest('[data-add]')
    if (add) {
      const li = add.closest('li')
      const sid = add.closest('[data-subject-card]')?.dataset.subjectCard
      if (!li || !sid || li.querySelector(':scope > .inline-add')) return
      const form = document.createElement('form')
      form.className = 'row inline-add'
      form.dataset.parent = add.dataset.add
      form.dataset.subjectId = sid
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
      const sid = state.modalSubjectId
      const node = state.byIdBySubject.get(sid)?.get(id)
      return run(async () => {
        if (state.selectedReviewIds.has(id)) {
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
        if (state.modalItemId === id) {
          state.modalItemId = null
          state.modalSubjectId = null
        }
        return run(() => deleteItem(id))
      }
      return
    }

    const inlineMeta = e.target.closest('[data-inline-meta]')
    if (inlineMeta && !e.target.closest('label, input, button')) {
      state.modalSubjectId = inlineMeta.closest('[data-subject-card]')?.dataset.subjectCard || null
      state.modalItemId = inlineMeta.dataset.inlineMeta
      state.modalTab = 'notes'
      state.editingAnnId = null
      renderView()
      return
    }

    const row = e.target.closest('.node-row')
    if (row && !e.target.closest('button, input, select, .grip')) {
      state.modalSubjectId = row.closest('[data-subject-card]')?.dataset.subjectCard || null
      state.modalItemId = row.dataset.id
      state.modalTab = 'notes'
      state.editingAnnId = null
      renderView()
    }
  }

  body.onchange = (e) => {
    const toggleAnnCb = e.target.closest('input[data-toggle-ann]')
    if (toggleAnnCb) {
      return run(() => updateAnnotation(toggleAnnCb.dataset.toggleAnn, { is_resolved: toggleAnnCb.checked }))
    }

    const statusEl = e.target.closest('[data-status]')
    if (statusEl) {
      const id = statusEl.dataset.status
      const newStatus = statusEl.value
      return run(async () => {
        await updateItem(id, { status: newStatus, completion_pct: null })
        await maybeGenerateFirstReview(id, newStatus).catch(() => null)
      })
    }

    const pctEl = e.target.closest('[data-pct]')
    if (pctEl) {
      const raw = pctEl.value.trim()
      const value = raw === '' ? null : Math.min(100, Math.max(0, Math.round(Number(raw))))
      return run(() => updateItem(pctEl.dataset.pct, { completion_pct: value }))
    }
  }

  // Trascinamento isolato per singola materia attiva in modalità Modifica
  let dragId = null
  let dragSubjectId = null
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
    const row = e.target.closest?.('.node-row')
    const sid = row?.closest('[data-subject-card]')?.dataset.subjectCard
    if (!row || !sid || !state.editingSubjects.has(sid)) return
    dragId = row.dataset.id
    dragSubjectId = sid
    e.dataTransfer.effectAllowed = 'move'
    e.dataTransfer.setData('text/plain', dragId)
    row.classList.add('dragging')
  }

  body.ondragend = () => {
    dragId = null
    dragSubjectId = null
    body.querySelectorAll('.dragging').forEach((el) => el.classList.remove('dragging'))
    clearMarks()
  }

  body.ondragover = (e) => {
    const row = e.target.closest?.('.node-row')
    const sid = row?.closest('[data-subject-card]')?.dataset.subjectCard
    if (!row || !sid || sid !== dragSubjectId || !state.editingSubjects.has(sid) || !dragId || isInside(sid, row.dataset.id, dragId)) {
      return
    }
    e.preventDefault()
    clearMarks()
    row.classList.add('drop-' + zoneOf(e, row))
  }

  body.ondrop = (e) => {
    const row = e.target.closest?.('.node-row')
    const sid = row?.closest('[data-subject-card]')?.dataset.subjectCard
    if (!row || !sid || sid !== dragSubjectId || !state.editingSubjects.has(sid) || !dragId || isInside(sid, row.dataset.id, dragId)) {
      return
    }
    e.preventDefault()
    const zone = zoneOf(e, row)
    const id = dragId
    dragId = null
    dragSubjectId = null
    clearMarks()
    run(() => move(sid, id, row.dataset.id, zone))
  }

  const onEsc = (e) => {
    if (!body.isConnected) {
      window.removeEventListener('keydown', onEsc)
      return
    }
    if (e.key === 'Escape' && state.modalItemId) {
      state.modalItemId = null
      state.modalSubjectId = null
      state.editingAnnId = null
      renderView()
    }
  }
  window.addEventListener('keydown', onEsc)

  try {
    const year = await getCurrentYear()
    if (!year) {
      status.textContent = 'Prima crea l’anno accademico dalla Home.'
      return
    }
    const semester = await getOrCreateSemester(year.id)
    state.semesterId = semester.id
    status.textContent = `${semester.name} · Anno accademico ${year.label}`
    await fetchData()
    renderView({ preserveScroll: false })

    if (focusSubjectId) {
      const card = body.querySelector(`#prog-card-${focusSubjectId}`)
      if (card) {
        card.scrollIntoView({ behavior: 'smooth', block: 'start' })
        card.classList.add('prog-card-focus')
        setTimeout(() => card.classList.remove('prog-card-focus'), 1600)
      }
    }
  } catch (err) {
    status.textContent = 'Errore: ' + err.message
  }
}
