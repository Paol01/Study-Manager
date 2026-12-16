import { nodeProgress, leafPct, pctColor, STATUSES, KINDS } from '../../utils/calculations.js'
import { toISO } from '../../utils/dates.js'
import { esc } from '../../utils/html.js'

export const LIST_PREFIX = '• '

export function todayISO() {
  const d = new Date()
  return toISO(d.getFullYear(), d.getMonth(), d.getDate())
}

export function kindOptions(selected) {
  return KINDS.map(
    (k) => `<option value="${k.id}" ${k.id === selected ? 'selected' : ''}>${k.label}</option>`
  ).join('')
}

function kindLabel(id) {
  return KINDS.find((k) => k.id === id)?.label || ''
}

export function collectLeafDescendants(node) {
  if (!node.children?.length) return [node]
  return node.children.flatMap(collectLeafDescendants)
}

export function ciambellinaSVG(pct) {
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

export function loadCollapsed(subjectId) {
  try {
    return new Set(JSON.parse(localStorage.getItem(storeKey(subjectId)) || '[]'))
  } catch {
    return new Set()
  }
}

export function saveCollapsed(subjectId, set) {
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

function rowHTML(n, collapsed, selectedReviewIds, annotationsByItem, editMode, depth = 0) {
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
              .map((c) => rowHTML(c, collapsed, selectedReviewIds, annotationsByItem, editMode, depth + 1))
              .join('')}</ul>`
          : ''
      }
    </li>`
}

/**
 * Renderizza il form inline di aggiunta argomento e l'albero gerarchico per una materia.
 */
export function subjectTreeHTML({
  subject,
  roots,
  collapsed,
  selectedReviewIds,
  annotationsByItem,
  isEditing,
  showAddRoot,
}) {
  return `
    ${
      showAddRoot || isEditing
        ? `<div class="prog-inline-add-box sub-add-card">
            <div class="sub-add-head">
              <span class="sub-field-lbl">Nuovo argomento</span>
              ${
                showAddRoot && !isEditing
                  ? `<button type="button" class="ghost day-mini-btn" data-close-add-root="${subject.id}">Chiudi</button>`
                  : ''
              }
            </div>
            <form class="row" data-parent="" data-subject-id="${subject.id}">
              <input name="title" placeholder="Titolo (es. Limiti)" required />
              <select name="kind">${kindOptions('topic')}</select>
              <button type="submit">Aggiungi</button>
            </form>
          </div>`
        : ''
    }

    ${
      roots.length
        ? `<ul class="tree root">${roots
            .map((n) => rowHTML(n, collapsed, selectedReviewIds, annotationsByItem, isEditing))
            .join('')}</ul>`
        : '<p class="muted prog-empty">Nessun argomento. Premi <strong>+</strong> in alto sulla materia per aggiungerne uno.</p>'
    }
  `
}

/**
 * Renderizza il modale opaco (senza glass effect) per note, elenco e impostazioni di un argomento.
 */
export function subjectModalHTML({
  node,
  subject,
  modalTab,
  editingAnnId,
  selectedReviewIds,
  annotationsByItem,
}) {
  if (!node || !subject) return ''
  const isGroup = node.children.length > 0
  const pct = isGroup ? nodeProgress(node) : leafPct(node)
  const autoPct = STATUSES.find((s) => s.id === node.status)?.pct ?? 0
  const isRev = selectedReviewIds.has(node.id)
  const { personalNote, listItems, extraNotes } = splitItemAnnotations(
    annotationsByItem.get(node.id) || []
  )

  return `
    <div class="sub-modal-backdrop" data-modal-backdrop>
      <div class="sub-modal card" role="dialog" aria-modal="true" aria-labelledby="sub-modal-title" style="border-color:${esc(subject.color)}">
        <div class="sub-modal-head">
          <div class="sub-modal-title-wrap">
            <h2 id="sub-modal-title">${esc(node.title)}</h2>
            <span class="badge">${esc(kindLabel(node.kind))}</span>
            <span class="badge" style="border-color:${esc(subject.color)}">${esc(subject.name)}</span>
          </div>
          <div class="sub-modal-head-right">
            ${ciambellinaSVG(pct)}
            <button type="button" class="ghost sub-row-btn" data-modal-close aria-label="Chiudi">✕</button>
          </div>
        </div>

        <div class="sub-tabs" role="tablist">
          <button type="button" class="ghost sub-tab${modalTab === 'notes' ? ' active' : ''}" data-tab="notes">
            Note & Elenco
          </button>
          <button type="button" class="ghost sub-tab${modalTab === 'settings' ? ' active' : ''}" data-tab="settings">
            Modifica & Stato
          </button>
        </div>

        ${
          modalTab === 'notes'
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
                              if (editingAnnId === item.id) {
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
                              if (editingAnnId === a.id) {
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
                  <form class="row sub-list-form" data-parent="${node.id}" data-subject-id="${subject.id}">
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
