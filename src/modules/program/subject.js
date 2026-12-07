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
} from '../../services/database.js'
import { buildTree, nodeProgress, subjectProgress, leafPct, pctColor, STATUSES, KINDS } from '../../utils/calculations.js'
import { esc } from '../../utils/html.js'

export async function renderSubject(root, subjectId) {
  root.innerHTML = `
    <main>
      <header class="topbar">
        <a href="#programma" class="back">‹ Programma</a>
        <strong id="sub-title">…</strong>
        <span id="sub-pct" class="pct"></span>
      </header>
      <div id="sub-body"></div>
    </main>
  `
  const body = root.querySelector('#sub-body')
  try {
    const subject = await getSubject(subjectId)
    root.querySelector('#sub-title').textContent = subject.name
    await draw(root, body, subjectId)
  } catch (err) {
    body.innerHTML = `<p class="muted">Errore: ${esc(err.message)}</p>`
  }
}

function kindOptions(selected) {
  return KINDS.map(
    (k) => `<option value="${k.id}" ${k.id === selected ? 'selected' : ''}>${k.label}</option>`
  ).join('')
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

function rowHTML(n, collapsed, selectedReviewIds) {
  const isGroup = n.children.length > 0
  const pct = isGroup ? nodeProgress(n) : leafPct(n)
  const autoPct = STATUSES.find((s) => s.id === n.status)?.pct ?? 0

  const control = isGroup
    ? `<span class="pct">${pct}%</span>`
    : `<select data-status="${n.id}" aria-label="Stato">
         ${STATUSES.map(
           (s) => `<option value="${s.id}" ${s.id === n.status ? 'selected' : ''}>${s.label}</option>`
         ).join('')}
       </select>
       <input class="pct-input" type="number" min="0" max="100" step="5"
              data-pct="${n.id}" value="${n.completion_pct ?? ''}" placeholder="${autoPct}"
              title="Percentuale manuale (vuoto = automatica)" aria-label="Percentuale" />`

  const toggle = isGroup
    ? `<button class="ghost toggle" data-toggle="${n.id}" aria-label="Apri o chiudi">▾</button>`
    : `<span class="toggle-spacer"></span>`

  const isRev = selectedReviewIds.has(n.id)

  return `
    <li class="${isGroup && collapsed.has(n.id) ? 'collapsed' : ''}">
      <div class="node-row" draggable="true" data-id="${n.id}">
        <span class="grip" title="Trascina per spostare">⠿</span>
        ${toggle}
        <span class="pct-dot" style="background:${pctColor(pct)}" title="${pct}%"></span>
        <span class="node-title">${esc(n.title)}</span>
        <select data-kind="${n.id}" aria-label="Tipo">${kindOptions(n.kind)}</select>
        ${control}
        <button type="button" class="ghost rev-toggle${isRev ? ' active' : ''}" data-rev-toggle="${n.id}" title="${isRev ? 'Rimuovi dai ripassi' : 'Includi nei ripassi'}" aria-pressed="${isRev}">↻</button>
        <button class="ghost" data-add="${n.id}" title="Aggiungi sotto-elemento">+</button>
        <button class="ghost" data-del="${n.id}" title="Elimina">✕</button>
      </div>
      ${
        n.children.length
          ? `<ul class="tree">${n.children.map((c) => rowHTML(c, collapsed, selectedReviewIds)).join('')}</ul>`
          : ''
      }
    </li>`
}

async function draw(root, body, subjectId) {
  const [items, selections] = await Promise.all([
    listItems(subjectId),
    listReviewSelections().catch(() => []),
  ])
  const roots = buildTree(items)
  const selectedReviewIds = new Set(selections.map((s) => s.program_item_id))
  const collapsed = loadCollapsed(subjectId)

  // Indici utili per spostamenti e controlli
  const byId = new Map()
  const index = (nodes) => nodes.forEach((n) => { byId.set(n.id, n); index(n.children) })
  index(roots)
  const siblingsOf = (parentId) => (parentId ? byId.get(parentId).children : roots)
  const isInside = (nodeId, ancestorId) => {
    for (let cur = byId.get(nodeId); cur; cur = byId.get(cur.parent_id)) {
      if (cur.id === ancestorId) return true
    }
    return false
  }

  const total = subjectProgress(roots)
  root.querySelector('#sub-pct').textContent = total == null ? '' : total + '%'

  body.innerHTML = `
    <section class="card">
      ${
        roots.length
          ? `<ul class="tree root">${roots.map((n) => rowHTML(n, collapsed, selectedReviewIds)).join('')}</ul>`
          : '<p class="muted">Il programma è vuoto. Aggiungi il primo argomento.</p>'
      }
    </section>

    <section class="card">
      <h2>Nuovo elemento</h2>
      <form class="row" data-parent="">
        <input name="title" placeholder="Titolo (es. Limiti)" required />
        <select name="kind">${kindOptions('topic')}</select>
        <button type="submit">Aggiungi</button>
      </form>
      <p id="item-msg" class="muted"></p>
    </section>
  `

  const msg = body.querySelector('#item-msg')
  const run = async (fn) => {
    try {
      await fn()
      await draw(root, body, subjectId)
    } catch (err) {
      msg.textContent = 'Errore: ' + err.message
    }
  }

  // Sposta un elemento: prima/dopo il bersaglio, oppure dentro come figlio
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

  // Aggiunta (elemento principale o sotto-elemento)
  body.onsubmit = (e) => {
    e.preventDefault()
    const form = e.target
    const parentId = form.dataset.parent || null
    const title = form.elements.title.value.trim()
    if (!title) return
    run(() =>
      addItem(subjectId, parentId, title, form.elements.kind.value, siblingsOf(parentId).length)
    )
  }

  body.onclick = (e) => {
    const add = e.target.closest('[data-add]')
        const tog = e.target.closest('[data-toggle]')
    if (tog) {
      const id = tog.dataset.toggle
      if (collapsed.has(id)) collapsed.delete(id)
      else collapsed.add(id)
      tog.closest('li').classList.toggle('collapsed', collapsed.has(id))
      saveCollapsed(subjectId, collapsed)
      return
    }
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
      run(async () => {
        if (selectedReviewIds.has(id)) {
          await deleteReviewSelectionByItem(id)
        } else {
          await upsertReviewSelection(id, 'theory')
          if (node) await maybeGenerateFirstReview(id, node.status).catch(() => null)
        }
      })
      return
    }
    const del = e.target.closest('[data-del]')
    if (del && confirm('Eliminare questo elemento e tutti i suoi sotto-elementi?')) {
      run(() => deleteItem(del.dataset.del))
    }
  }

    body.onchange = (e) => {
    const status = e.target.closest('[data-status]')
    if (status) {
      // Cambiare lo stato riporta la percentuale in automatico e controlla la soglia ripassi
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
    const kind = e.target.closest('[data-kind]')
    if (kind) run(() => updateItem(kind.dataset.kind, { kind: kind.value }))
  }

  // Trascinamento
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
    const row = e.target.closest?.('.node-row')
    if (!row || !dragId || isInside(row.dataset.id, dragId)) return
    e.preventDefault()
    clearMarks()
    row.classList.add('drop-' + zoneOf(e, row))
  }

  body.ondrop = (e) => {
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