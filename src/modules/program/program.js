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
  listReviews,
  startReviews,
  completeReview,
  getReviewIntervals,
  listStudySessions,
  listExams,
  listAnnotationsForSubjects,
  addItem,
  updateItem,
  deleteItem,
  addAnnotation,
  updateAnnotation,
  deleteAnnotation,
  listProgramPoints,
  listProgramFiles,
  listProgramNotes,
  addProgramPoints,
  updateProgramPoint,
  deleteProgramPoints,
  REVIEW_ELIGIBLE_STATUSES,
} from '../../services/database.js'
import { buildTree, leafPct, subjectProgress, pctColor } from '../../utils/calculations.js'
import { shiftISO, todayISO } from '../../utils/daily.js'
import { esc } from '../../utils/html.js'
import { groupPoints, pointsUnder, splitPoints } from '../../utils/points.js'
import {
  buildTopicIndex,
  daysBetween,
  estimateMemory,
  nextExamBySubject,
  planNextReview,
  planTopics,
  reviewLoad,
  suggestTopics,
} from '../../utils/reviews.js'
import {
  kindOptions,
  collectLeafDescendants,
  loadOpenNodes,
  saveOpenNodes,
  subjectTreeHTML,
  subjectModalHTML,
} from './subject.js'
import { askConfirm } from '../../utils/confirm.js'

const PALETTE = ['#4f8cff', '#e0a0dc', '#f4c6aa', '#7fd6a0', '#f2d35c', '#ff7b7b', '#5fd0d0', '#a98bff']
const PROG_COLLAPSED_KEY = 'sm-prog-collapsed'

const FILTERS = [
  { id: 'all', label: 'Tutto' },
  { id: 'todo', label: 'Da finire' },
  { id: 'review', label: 'Da ripassare' },
  { id: 'suggest', label: 'Da mettere nei ripassi' },
]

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
      <div class="bento-grid">
        <section class="card bento-hero">
          <div class="bento-hero-inner">
            <div class="bento-hero-left">
              <div class="bento-date-badge st-hero-badge">Programma</div>
              <div class="bento-hero-sub"><span id="prog-status" class="muted">Caricamento…</span></div>
            </div>
            <div class="pill stats" id="prog-stats" hidden></div>
          </div>
        </section>
        <div class="prog-tools" id="prog-tools" hidden>
          <input type="search" id="prog-search" placeholder="Cerca argomenti, definizioni e PDF…" aria-label="Cerca nel programma" />
          <div class="td-chips" id="prog-filters"></div>
          <div class="sub-top-actions prog-top-actions">
            <button type="button" class="ghost sub-top-btn" id="prog-toggle-all">Comprimi tutto</button>
            <button type="button" class="ghost sub-top-btn" id="prog-add-toggle">+ Materia</button>
            <button type="button" class="ghost sub-top-btn" id="prog-manage-toggle">Gestisci</button>
          </div>
        </div>
        <div id="prog-body"></div>
      </div>
    </main>
  `

  const page = root.querySelector('.prog-page')
  const status = page.querySelector('#prog-status')
  const body = page.querySelector('#prog-body')

  const state = {
    semesterId: null,
    focusSubjectId,
    showAddSubject: false,
    manageSubjects: false,
    collapsedSubjects: loadCollapsedSubjects(),
    openNodesBySubject: new Map(),
    editingSubjects: new Set(),
    addingRootSubjects: new Set(),
    filter: 'all',
    search: '',
    addingPointTo: null,
    modalSubjectId: null,
    modalItemId: null,
    modalTab: 'notes',
    editingId: null,
    error: '',
    subjects: [],
    items: [],
    selections: [],
    reviews: [],
    sessions: [],
    exams: [],
    annotations: [],
    points: [],
    files: [],
    notes: [],
    intervals: { low: 1, mid: 3, high: 7 },
    rootsBySubject: new Map(),
    byIdBySubject: new Map(),
  }

  if (focusSubjectId && state.collapsedSubjects.has(focusSubjectId)) {
    state.collapsedSubjects.delete(focusSubjectId)
    saveCollapsedSubjects(state.collapsedSubjects)
  }

  const openNodes = (sid) => {
    if (!state.openNodesBySubject.has(sid)) state.openNodesBySubject.set(sid, loadOpenNodes(sid))
    return state.openNodesBySubject.get(sid)
  }
  const openNode = (sid, id) => saveOpenNodes(sid, openNodes(sid).add(id))
  const groupsOf = (sid) => [...state.byIdBySubject.get(sid).values()].filter((n) => n.children.length)
  const allGroupsOpen = (sid) => groupsOf(sid).every((n) => openNodes(sid).has(n.id))

  /* --- Dati: dopo una modifica si ricaricano solo le parti cambiate --- */

  const subjectIds = () => state.subjects.map((s) => s.id)
  const LOADERS = {
    items: () => listFullItemsForSubjects(subjectIds()),
    annotations: () => listAnnotationsForSubjects(subjectIds()),
    points: () => listProgramPoints(subjectIds()),
    files: () => listProgramFiles(subjectIds()),
    notes: () => listProgramNotes(subjectIds()),
    selections: listReviewSelections,
    reviews: listReviews,
    sessions: listStudySessions,
    exams: listExams,
  }
  const REVIEW_PARTS = ['selections', 'reviews']

  async function load(parts) {
    await Promise.all(
      parts.map(async (part) => {
        state[part] = await LOADERS[part]()
      })
    )
    if (parts.includes('items')) indexItems()
  }

  async function loadSubjects() {
    let subjects = await listSubjects(state.semesterId)
    if (state.focusSubjectId && !subjects.some((s) => s.id === state.focusSubjectId)) {
      const extra = await getSubject(state.focusSubjectId).catch(() => null)
      if (extra) subjects = [...subjects, extra]
    }
    state.subjects = subjects
  }

  function indexItems() {
    state.rootsBySubject = new Map()
    state.byIdBySubject = new Map()
    for (const s of state.subjects) {
      const roots = buildTree(state.items.filter((i) => i.subject_id === s.id))
      const byId = new Map()
      const index = (nodes) =>
        nodes.forEach((n) => {
          byId.set(n.id, n)
          index(n.children)
        })
      index(roots)
      state.rootsBySubject.set(s.id, roots)
      state.byIdBySubject.set(s.id, byId)
    }
    if (state.modalItemId && !nodeOf(state.modalItemId)) closeModal()
  }

  const nodeOf = (id) => {
    for (const byId of state.byIdBySubject.values()) if (byId.has(id)) return byId.get(id)
    return null
  }

  // Tutto ciò che si ricava dai dati: ripassi, suggerimenti, elenchi
  function buildContext() {
    const today = todayISO()
    const index = buildTopicIndex(state)
    const loadByDay = reviewLoad(state.reviews, today)
    const suggestions = planTopics(
      suggestTopics({
        items: state.items,
        selections: state.selections,
        exams: state.exams,
        eligible: REVIEW_ELIGIBLE_STATUSES,
        index,
        today,
      }),
      loadByDay,
      today
    )
    const annotationsByItem = new Map()
    for (const a of state.annotations) {
      if (!a.program_item_id) continue
      if (!annotationsByItem.has(a.program_item_id)) annotationsByItem.set(a.program_item_id, [])
      annotationsByItem.get(a.program_item_id).push(a)
    }
    const suggestionByItem = new Map(suggestions.map((s) => [s.item.id, s]))
    const pointsByItem = groupPoints(state.points)
    const filesByItem = new Map()
    const materialBySubject = new Map()
    for (const f of state.files) {
      const map = f.program_item_id ? filesByItem : materialBySubject
      const key = f.program_item_id || f.subject_id
      if (!map.has(key)) map.set(key, [])
      map.get(key).push(f)
    }
    // Note e cheatsheet del vault: accanto all'argomento o tra le note di studio della materia
    const notesByItem = new Map()
    const studyNotesBySubject = new Map()
    for (const x of state.notes) {
      const map = x.program_item_id ? notesByItem : studyNotesBySubject
      const key = x.program_item_id || x.subject_id
      if (!map.has(key)) map.set(key, [])
      map.get(key).push(x)
    }
    return {
      filesByItem,
      materialBySubject,
      notesByItem,
      studyNotesBySubject,
      today,
      index,
      load: loadByDay,
      suggestionByItem,
      annotationsByItem,
      pointsByItem,
      examDates: nextExamBySubject(state.exams, today),
      selectionByItem: new Map(state.selections.map((s) => [s.program_item_id, s])),
      isDue: (id) => {
        const pending = index.pendingOf(id)
        return !!pending && pending.due_date <= today
      },
      reviewOf: (node) => ({
        memory: estimateMemory(node, index, today),
        recall: pointsUnder(node.id, state.items, pointsByItem),
        startDate: suggestionByItem.get(node.id)?.due_date || shiftISO(today, state.intervals.low),
        canStart:
          index.inSession(node.id) ||
          collectLeafDescendants(node).every((l) => REVIEW_ELIGIBLE_STATUSES.has(l.status)),
      }),
    }
  }
  let ctx = null

  // Argomenti da mostrare con filtro o ricerca: quelli trovati, ciò che contengono e il percorso
  function visibleItems(roots) {
    const q = state.search.trim().toLowerCase()
    if (state.filter === 'all' && !q) return null
    const passesFilter = (n) => {
      if (state.filter === 'todo') return !n.children.length && leafPct(n) < 100
      if (state.filter === 'review') return ctx.isDue(n.id)
      if (state.filter === 'suggest') return ctx.suggestionByItem.has(n.id)
      return true
    }
    // Cerca nel titolo, nelle voci dell'elenco e nei titoli di PDF, note e cheatsheet dell'argomento
    const passesSearch = (n) =>
      !q ||
      n.title.toLowerCase().includes(q) ||
      (ctx.pointsByItem.get(n.id) || []).some((p) => p.text.toLowerCase().includes(q)) ||
      (ctx.filesByItem.get(n.id) || []).some((f) => f.title.toLowerCase().includes(q)) ||
      (ctx.notesByItem.get(n.id) || []).some((x) => x.title.toLowerCase().includes(q))

    const visible = new Set()
    // inFilter e inSearch: un antenato soddisfa già la condizione
    const visit = (n, inFilter, inSearch) => {
      const okFilter = passesFilter(n) || (inFilter && state.filter !== 'todo')
      const okSearch = passesSearch(n) || (inSearch && !!q)
      const childShown = n.children.map((c) => visit(c, okFilter, okSearch)).some(Boolean)
      const shown = (okFilter && okSearch) || childShown
      if (shown) visible.add(n.id)
      return shown
    }
    roots.forEach((n) => visit(n, false, false))
    return visible
  }

  /* --- Disegno --- */

  function drawHeader() {
    const leaves = state.subjects.flatMap((s) => state.rootsBySubject.get(s.id).flatMap(collectLeafDescendants))
    const pcts = state.subjects.map((s) => subjectProgress(state.rootsBySubject.get(s.id))).filter((p) => p != null)
    const avg = pcts.length ? Math.round(pcts.reduce((sum, p) => sum + p, 0) / pcts.length) : 0
    const all = state.items.map((i) => i.id)
    const counts = {
      todo: leaves.filter((n) => leafPct(n) < 100).length,
      review: all.filter(ctx.isDue).length,
      suggest: ctx.suggestionByItem.size,
    }
    const points = state.points.filter((p) => nodeOf(p.item_id))
    const stats = page.querySelector('#prog-stats')
    stats.hidden = !state.subjects.length
    stats.innerHTML = `
      <span><strong>${avg}%</strong> avanzamento medio</span>
      <span><strong>${leaves.length - counts.todo}/${leaves.length}</strong> argomenti completati</span>
      <span><strong class="${counts.review ? 'home-warn' : ''}">${counts.review}</strong> da ripassare</span>
      <span><strong>${points.filter((p) => p.is_known).length}/${points.length}</strong> voci che sai già</span>
    `
    page.querySelector('#prog-filters').innerHTML = FILTERS.map(
      (f) =>
        `<button type="button" class="td-chip${f.id === state.filter ? ' active' : ''}" data-filter="${f.id}" aria-pressed="${f.id === state.filter}">${f.label}${f.id === 'all' ? '' : ` <b>${counts[f.id]}</b>`}</button>`
    ).join('')

    const manageBtn = page.querySelector('#prog-manage-toggle')
    manageBtn.textContent = state.manageSubjects ? 'Fine' : 'Gestisci'
    manageBtn.classList.toggle('active', state.manageSubjects)
    page.querySelector('#prog-add-toggle').classList.toggle('active', state.showAddSubject)
    const toggleAllBtn = page.querySelector('#prog-toggle-all')
    toggleAllBtn.hidden = !state.subjects.length
    toggleAllBtn.textContent = allSubjectsOpen() ? 'Comprimi tutto' : 'Espandi tutto'
  }

  const allSubjectsOpen = () => state.subjects.every((s) => !state.collapsedSubjects.has(s.id))

  function newSubjectHTML() {
    return `
      <section class="card sub-add-card prog-new-subj-card">
        <div class="sub-add-head">
          <h2>Nuova materia</h2>
          <button type="button" class="ghost day-mini-btn" id="prog-close-add">Chiudi</button>
        </div>
        <form id="subject-form" class="stack">
          <input name="name" placeholder="Nome (es. Analisi Matematica 1)" aria-label="Nome della materia" required />
          <div class="row">
            <input name="cfu" type="number" step="0.5" min="0" placeholder="CFU" aria-label="CFU" />
            <input name="drive_url" type="url" placeholder="Link cartella Drive (facoltativo)" aria-label="Link della cartella Drive" />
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
      </section>
    `
  }

  function subjectCardHTML(s) {
    const roots = state.rootsBySubject.get(s.id) || []
    const visible = visibleItems(roots)
    const isOpen = !!visible || !state.collapsedSubjects.has(s.id)
    const isEditing = state.editingSubjects.has(s.id)
    const showAddRoot = state.addingRootSubjects.has(s.id)
    const pct = subjectProgress(roots)
    const ids = [...state.byIdBySubject.get(s.id).keys()]
    const due = ids.filter(ctx.isDue).length
    const examDate = ctx.examDates.get(s.id)
    const examDays = examDate ? daysBetween(ctx.today, examDate) : null
    const facts = [
      s.cfu && `${s.cfu} CFU`,
      examDate && (examDays === 0 ? 'esame oggi' : examDays === 1 ? 'esame domani' : `esame tra ${examDays} g`),
    ].filter(Boolean)

    return `
      <article
        class="card prog-card${isOpen ? ' is-open' : ''}${isEditing ? ' is-editing' : ''}"
        id="prog-card-${s.id}"
        data-subject-card="${s.id}"
        style="--subj:${esc(s.color)}; border-color: color-mix(in srgb, ${esc(s.color)} 55%, var(--border))"
      >
        <div class="prog-card-head">
          <div class="prog-card-head-top">
            <button type="button" class="prog-card-toggle" data-subj-toggle="${s.id}" aria-expanded="${isOpen}">
              <span class="prog-chevron" aria-hidden="true">▾</span>
              <span class="dot" style="background:${esc(s.color)}"></span>
              <span class="prog-card-title">${esc(s.name)}</span>
            </button>
            <span class="pct" style="color:${pct != null ? pctColor(pct) : 'var(--muted)'}">${pct != null ? pct + '%' : '—'}</span>
          </div>
          <div class="prog-card-sub">
            <span class="muted">${esc(facts.join(' · '))}</span>
            ${due ? `<a href="#ripassi" class="badge badge-late">${due} da ripassare</a>` : ''}
            <div class="prog-card-actions">
              ${/^https?:\/\//i.test(s.drive_url || '') ? `<a href="${esc(s.drive_url)}" class="prog-drive-link" target="_blank" rel="noopener noreferrer">Drive</a>` : ''}
              ${
                isOpen && !visible && groupsOf(s.id).length
                  ? `<button type="button" class="ghost sub-top-btn" data-subj-groups="${s.id}" title="Apri o chiudi tutte le lezioni">${allGroupsOpen(s.id) ? 'Comprimi' : 'Espandi'}</button>`
                  : ''
              }
              <button type="button" class="ghost sub-top-btn${showAddRoot ? ' active' : ''}" data-subj-add-root="${s.id}">+ Argomento</button>
              <button type="button" class="ghost sub-top-btn${isEditing ? ' active' : ''}" data-subj-edit="${s.id}" title="Riordina, aggiungi ed elimina">${isEditing ? 'Fine' : 'Modifica'}</button>
              ${
                state.manageSubjects
                  ? `<button type="button" class="ghost sub-row-btn sub-danger-btn" data-del-subject="${s.id}" aria-label="Elimina materia" title="Elimina materia">✕</button>`
                  : ''
              }
            </div>
          </div>
          <div class="bar"><span style="width:${pct ?? 0}%; background:${pctColor(pct ?? 0)}"></span></div>
        </div>
        ${
          isOpen
            ? `<div class="prog-card-body">${subjectTreeHTML({
                subject: s,
                roots,
                showAddRoot,
                ctx: {
                  ...ctx,
                  visible,
                  isEditing,
                  open: openNodes(s.id),
                  addingPointTo: state.addingPointTo,
                },
              })}</div>`
            : ''
        }
      </article>
    `
  }

  let lastModalItemId = null
  function renderView({ preserveScroll = true } = {}) {
    // Nel frattempo l'utente può aver cambiato pagina
    if (!body.isConnected) return
    const prevScroll = window.scrollY
    const prevModal = body.querySelector('.sub-modal')
    const modalScroll = prevModal?.scrollTop || 0
    // Una nota scritta a metà non deve andare persa quando si spunta o si aggiunge una voce
    const note = body.querySelector('#sub-personal-note-input')
    const unsaved =
      note && note.value !== note.defaultValue ? { item: note.form.dataset.noteItem, text: note.value } : null

    ctx = buildContext()
    drawHeader()
    const modalSubject = state.subjects.find((s) => s.id === state.modalSubjectId)

    body.innerHTML = `
      ${state.showAddSubject ? newSubjectHTML() : ''}
      ${state.error ? `<p class="tt-err" role="alert">${esc(state.error)}</p>` : ''}
      ${
        state.subjects.length
          ? `<div class="prog-grid">${state.subjects.map(subjectCardHTML).join('')}</div>`
          : '<section class="card"><p class="muted">Nessuna materia. Premi <strong>+ Materia</strong> in alto per aggiungere la prima.</p></section>'
      }
      ${subjectModalHTML({
        node: state.modalItemId ? nodeOf(state.modalItemId) : null,
        subject: modalSubject,
        modalTab: state.modalTab,
        editingId: state.editingId,
        ctx: { ...ctx, error: state.error },
      })}
    `

    if (unsaved && unsaved.item === state.modalItemId) {
      const next = body.querySelector('#sub-personal-note-input')
      if (next) next.value = unsaved.text
    }
    const modal = body.querySelector('.sub-modal')
    if (modal) modal.scrollTop = modalScroll
    if (preserveScroll) window.scrollTo(0, prevScroll)
    // Tastiera e lettori di schermo: il fuoco entra nella finestra quando si apre
    // e torna sull'argomento da cui la si era aperta quando si chiude.
    if (modal && !prevModal) {
      lastModalItemId = state.modalItemId
      modal.focus({ preventScroll: true })
    } else if (!modal && prevModal && lastModalItemId) {
      body.querySelector(`[data-open-item="${lastModalItemId}"]`)?.focus({ preventScroll: true })
      lastModalItemId = null
    }
  }

  // Esegue una modifica, ricarica le parti indicate e ridisegna. Restituisce false se è fallita.
  const run = async (action, parts) => {
    state.error = ''
    try {
      await action()
      await load(parts)
    } catch (err) {
      state.error = 'Errore: ' + err.message
    }
    renderView()
    return !state.error
  }

  function openModal(itemId, tab) {
    state.modalSubjectId = nodeOf(itemId)?.subject_id || null
    state.modalItemId = itemId
    state.modalTab = tab
    state.editingId = null
    state.error = ''
    renderView()
  }

  function closeModal() {
    state.modalItemId = null
    state.modalSubjectId = null
    state.editingId = null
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
    if (newParentId) openNode(subjectId, newParentId)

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

  // Le voci degli elenchi si cancellano con il loro argomento (on delete cascade)
  async function removeItem(node) {
    await deleteItem(node.id)
  }

  async function removeSubject(sid) {
    await deleteSubject(sid)
    state.collapsedSubjects.delete(sid)
    state.editingSubjects.delete(sid)
    state.addingRootSubjects.delete(sid)
    saveCollapsedSubjects(state.collapsedSubjects)
    await loadSubjects()
  }

  async function setStatus(id, newStatus) {
    await updateItem(id, { status: newStatus, completion_pct: null })
    await maybeGenerateFirstReview(id, newStatus, state.intervals.low).catch(() => null)
  }

  const planFor = (review, rating) =>
    planNextReview({
      review,
      rating,
      index: ctx.index,
      load: ctx.load,
      examDate: ctx.examDates.get(review.program_items?.subject_id),
      intervals: state.intervals,
      today: ctx.today,
    })

  const startReview = (id, dueDate) => {
    const type =
      ctx.selectionByItem.get(id)?.review_type || (nodeOf(id).kind === 'exercise' ? 'exercises' : 'theory')
    return run(
      () => startReviews([{ program_item_id: id, review_type: type, due_date: dueDate }]),
      REVIEW_PARTS
    )
  }

  /* --- Strumenti in alto --- */

  page.querySelector('#prog-search').oninput = (e) => {
    state.search = e.target.value
    renderView()
  }

  page.querySelector('#prog-filters').onclick = (e) => {
    const btn = e.target.closest('[data-filter]')
    if (!btn) return
    state.filter = btn.dataset.filter
    renderView()
  }

  page.querySelector('#prog-add-toggle').onclick = () => {
    state.showAddSubject = !state.showAddSubject
    renderView()
    if (state.showAddSubject) body.querySelector('#subject-form input[name="name"]')?.focus()
  }

  page.querySelector('#prog-manage-toggle').onclick = () => {
    state.manageSubjects = !state.manageSubjects
    renderView()
  }

  page.querySelector('#prog-toggle-all').onclick = () => {
    if (allSubjectsOpen()) state.subjects.forEach((s) => state.collapsedSubjects.add(s.id))
    else state.collapsedSubjects.clear()
    saveCollapsedSubjects(state.collapsedSubjects)
    renderView()
  }

  /* --- Moduli --- */

  async function addPoints(itemId, text, focusSelector) {
    const texts = splitPoints(text)
    if (!texts.length) return
    if (await run(() => addProgramPoints(itemId, texts), ['points'])) {
      body.querySelector(focusSelector)?.focus({ preventScroll: true })
    }
  }

  body.onsubmit = (e) => {
    e.preventDefault()
    const form = e.target
    const submit = form.querySelector('[type="submit"]')
    // Evita un doppio invio: il modulo viene comunque ricreato dal ridisegno
    const lock = () => {
      if (submit) submit.disabled = true
    }

    if (form.id === 'subject-form') {
      lock()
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
        await loadSubjects()
      }, ['items'])
    }

    if (form.id === 'sub-personal-note-form') {
      const { noteItem, noteId } = form.dataset
      const content = form.elements.content.value.trim()
      lock()
      return run(async () => {
        if (!content) {
          if (noteId) await deleteAnnotation(noteId)
        } else if (noteId) {
          await updateAnnotation(noteId, { content })
        } else {
          await addAnnotation({
            note_date: todayISO(),
            subject_id: nodeOf(noteItem).subject_id,
            program_item_id: noteItem,
            kind: 'general',
            content,
          })
        }
        // Salvata: il ridisegno non deve più ripristinarla come bozza
        form.elements.content.defaultValue = form.elements.content.value
      }, ['annotations'])
    }

    if (form.dataset.addPointForm) {
      lock()
      return addPoints(form.dataset.addPointForm, form.elements.text.value, '[data-add-point-form] input')
    }

    if (form.id === 'sub-points-form') {
      lock()
      return addPoints(form.dataset.item, form.elements.text.value, '#sub-points-form textarea')
    }

    if (form.dataset.editPointForm) {
      const text = form.elements.text.value.trim()
      if (!text) return
      return run(async () => {
        await updateProgramPoint(form.dataset.editPointForm, { text })
        state.editingId = null
      }, ['points'])
    }

    if (form.dataset.revComplete) {
      const review = state.reviews.find((r) => r.id === form.dataset.revComplete)
      const rating = Number(form.elements.rating.value)
      lock()
      return run(
        () =>
          completeReview(review, {
            rating,
            notes: form.elements.notes.value.trim() || null,
            nextDate: planFor(review, rating).date,
          }),
        REVIEW_PARTS
      )
    }

    if (form.dataset.revStart) {
      lock()
      return startReview(form.dataset.revStart, form.elements.due_date.value)
    }

    if (form.id === 'sub-rename-form') {
      const title = form.elements.title.value.trim()
      if (!title) return
      return run(() => updateItem(form.dataset.rename, { title, kind: form.elements.kind.value }), ['items'])
    }

    if (form.dataset.parent !== undefined) {
      const parentId = form.dataset.parent || null
      const sid = form.dataset.subjectId
      const title = form.elements.title.value.trim()
      if (!title) return
      lock()
      if (parentId) openNode(sid, parentId)
      return run(
        () => addItem(sid, parentId, title, form.elements.kind.value, siblingsOf(sid, parentId).length),
        ['items']
      ).then(() => {
        const next = parentId
          ? `.sub-modal [data-parent="${parentId}"] input`
          : `[data-subject-card="${sid}"] .prog-add-root input`
        body.querySelector(next)?.focus({ preventScroll: true })
      })
    }
  }

  /* --- Clic --- */

  const CLICKS = {
    subjToggle(sid) {
      if (!state.collapsedSubjects.delete(sid)) state.collapsedSubjects.add(sid)
      saveCollapsedSubjects(state.collapsedSubjects)
      renderView()
    },
    subjGroups(sid) {
      const open = openNodes(sid)
      // Comprimere chiude anche gli elenchi delle voci
      if (allGroupsOpen(sid)) open.clear()
      else groupsOf(sid).forEach((n) => open.add(n.id))
      saveOpenNodes(sid, open)
      renderView()
    },
    subjAddRoot(sid) {
      const wasCollapsed = state.collapsedSubjects.delete(sid)
      if (wasCollapsed) saveCollapsedSubjects(state.collapsedSubjects)
      if (wasCollapsed || !state.addingRootSubjects.delete(sid)) state.addingRootSubjects.add(sid)
      renderView()
      body.querySelector(`[data-subject-card="${sid}"] .prog-add-root input`)?.focus()
    },
    subjEdit(sid) {
      const wasCollapsed = state.collapsedSubjects.delete(sid)
      if (wasCollapsed) saveCollapsedSubjects(state.collapsedSubjects)
      if (wasCollapsed || !state.editingSubjects.delete(sid)) state.editingSubjects.add(sid)
      renderView()
    },
    async delSubject(sid) {
      if (!await askConfirm('Eliminare la materia? Verranno eliminati anche argomenti, elenchi e dati collegati.')) return
      run(() => removeSubject(sid), ['items', 'annotations', 'points', 'exams', 'sessions', ...REVIEW_PARTS])
    },
    toggle(id, btn) {
      const sid = btn.closest('[data-subject-card]').dataset.subjectCard
      const open = openNodes(sid)
      const isCollapsed = btn.closest('li').classList.toggle('collapsed')
      btn.setAttribute('aria-expanded', String(!isCollapsed))
      const title = nodeOf(id)?.title || ''
      btn.setAttribute('aria-label', `${isCollapsed ? 'Apri' : 'Chiudi'} ${title}`)
      if (isCollapsed) open.delete(id)
      else open.add(id)
      saveOpenNodes(sid, open)
      const groupsBtn = body.querySelector(`[data-subj-groups="${sid}"]`)
      if (groupsBtn) groupsBtn.textContent = allGroupsOpen(sid) ? 'Comprimi' : 'Espandi'
    },
    openItem(id) {
      openModal(id, 'notes')
    },
    openReview(id) {
      openModal(id, 'review')
    },
    startReview(id, btn) {
      btn.disabled = true
      startReview(id, ctx.suggestionByItem.get(id).due_date)
    },
    addPoint(id) {
      state.addingPointTo = state.addingPointTo === id ? null : id
      renderView()
      body.querySelector('[data-add-point-form] input')?.focus({ preventScroll: true })
    },
    addPointClose() {
      state.addingPointTo = null
      renderView()
    },
    tab(id) {
      state.modalTab = id
      renderView()
    },
    edit(id) {
      state.editingId = id
      renderView()
      body.querySelector('[data-edit-point-form] input')?.focus()
    },
    cancelEdit() {
      state.editingId = null
      renderView()
    },
    delPoint(id) {
      run(() => deleteProgramPoints([id]), ['points'])
    },
    resolve(id, btn) {
      run(() => updateAnnotation(id, { is_resolved: !btn.dataset.resolved }), ['annotations'])
    },
    bulkStatus(id, btn) {
      const leaves = collectLeafDescendants(nodeOf(id))
      run(() => Promise.all(leaves.map((l) => setStatus(l.id, btn.dataset.val))), ['items', ...REVIEW_PARTS])
    },
    follow(id) {
      run(() => upsertReviewSelection(id, nodeOf(id).kind === 'exercise' ? 'exercises' : 'theory'), REVIEW_PARTS)
    },
    async unfollow(id) {
      if (!await askConfirm('Togliere questo argomento dai ripassi? Si eliminano anche i ripassi già fatti e i loro voti.')) return
      run(() => deleteReviewSelectionByItem(id), REVIEW_PARTS)
    },
    async del(id) {
      if (!await askConfirm('Eliminare questo argomento con i suoi sotto-argomenti e i loro elenchi?')) return
      run(() => removeItem(nodeOf(id)), ['items', 'annotations', 'points', ...REVIEW_PARTS])
    },
    add(id, btn) {
      const li = btn.closest('li')
      if (li.querySelector(':scope > .inline-add')) return
      const form = document.createElement('form')
      form.className = 'row inline-add'
      form.dataset.parent = id
      form.dataset.subjectId = nodeOf(id).subject_id
      form.innerHTML = `
        <input name="title" placeholder="Nuovo sotto-argomento" aria-label="Nuovo sotto-argomento" required />
        <select name="kind" aria-label="Tipo">${kindOptions('topic')}</select>
        <button type="submit">Aggiungi</button>
        <button type="button" class="ghost" data-cancel>Annulla</button>
      `
      li.querySelector('.node-row').after(form)
      form.elements.title.focus()
    },
    cancel(_, btn) {
      btn.closest('form').remove()
    },
  }

  // Elenchi dei PDF accanto agli argomenti: uno aperto alla volta, si chiudono cliccando fuori o con Esc
  const closePdfMenus = (except = null) =>
    body.querySelectorAll('details.sub-pdf[open]').forEach((d) => {
      if (d !== except) d.open = false
    })
  body.addEventListener(
    'toggle',
    (e) => {
      if (e.target.matches?.('details.sub-pdf') && e.target.open) closePdfMenus(e.target)
    },
    true
  )

  page.addEventListener('click', (e) => {
    if (!e.target.closest('details.sub-pdf')) closePdfMenus()
  })

  body.onclick = (e) => {
    if (e.target.matches('[data-modal-backdrop]') || e.target.closest('[data-modal-close]')) {
      closeModal()
      renderView()
      return
    }
    if (e.target.closest('#prog-close-add')) {
      state.showAddSubject = false
      renderView()
      return
    }
    const btn = e.target.closest('button')
    const action = btn && Object.keys(CLICKS).find((name) => name in btn.dataset)
    if (action) CLICKS[action](btn.dataset[action], btn)
  }

  body.onchange = (e) => {
    const el = e.target
    const { pointKnown, status: statusId, pct } = el.dataset
    if (pointKnown) {
      run(() => updateProgramPoint(pointKnown, { is_known: el.checked }), ['points'])
    } else if (statusId) {
      run(() => setStatus(statusId, el.value), ['items', ...REVIEW_PARTS])
    } else if (pct) {
      const raw = el.value.trim()
      const value = raw === '' ? null : Math.min(100, Math.max(0, Math.round(Number(raw))))
      run(() => updateItem(pct, { completion_pct: value }), ['items'])
    } else if (el.name === 'rating') {
      const form = el.closest('[data-rev-complete]')
      const { days, why } = planFor(state.reviews.find((r) => r.id === form.dataset.revComplete), Number(el.value))
      form.querySelector('[data-rev-next]').textContent = `Prossimo ripasso tra ${days} g${why ? ` · ${why}` : ''}`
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

  const dropTarget = (e) => {
    const row = e.target.closest?.('.node-row')
    const sid = row?.closest('[data-subject-card]')?.dataset.subjectCard
    return row && dragId && sid === dragSubjectId && !isInside(sid, row.dataset.id, dragId) ? row : null
  }

  body.ondragover = (e) => {
    const row = dropTarget(e)
    if (!row) return
    e.preventDefault()
    clearMarks()
    row.classList.add('drop-' + zoneOf(e, row))
  }

  body.ondrop = (e) => {
    const row = dropTarget(e)
    if (!row) return
    e.preventDefault()
    const zone = zoneOf(e, row)
    const id = dragId
    const sid = dragSubjectId
    dragId = null
    dragSubjectId = null
    clearMarks()
    run(() => move(sid, id, row.dataset.id, zone), ['items'])
  }

  const onEsc = (e) => {
    if (!body.isConnected) {
      window.removeEventListener('keydown', onEsc)
      return
    }
    if (e.key !== 'Escape') return
    const openPdf = body.querySelector('details.sub-pdf[open]')
    if (openPdf) {
      openPdf.open = false
      openPdf.querySelector('summary')?.focus()
      return
    }
    if (state.modalItemId) closeModal()
    else if (state.addingPointTo) state.addingPointTo = null
    else return
    renderView()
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
    await loadSubjects()
    await Promise.all([
      load(['items', 'annotations', 'points']),
      // Senza questi dati il programma resta comunque utilizzabile
      ...['selections', 'reviews', 'sessions', 'exams', 'files', 'notes'].map((part) => load([part]).catch(() => null)),
      getReviewIntervals()
        .then((intervals) => {
          state.intervals = intervals
        })
        .catch(() => null),
    ])
    status.textContent = `${semester.name} · Anno accademico ${year.label}`
    page.querySelector('#prog-tools').hidden = false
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
