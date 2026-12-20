import {
  getCurrentYear,
  getOrCreateSemester,
  listSubjects,
  listTimetableBlocks,
  addTimetableBlock,
  updateTimetableBlock,
  deleteTimetableBlock,
} from '../../services/database.js'
import { esc } from '../../utils/html.js'

const HS = 7
const HE = 23
const HPX = 48
const SNAP = 15
const MIN_DURATION = 15
const MIN_MIN = HS * 60
const MAX_MIN = HE * 60
const DAYS = ['Lun', 'Mar', 'Mer', 'Gio', 'Ven', 'Sab', 'Dom']
const RECURRENCES = [
  { id: 'weekly', label: 'Ogni sett.' },
  { id: 'biweekly', label: 'Ogni 2 sett.' },
  { id: 'once', label: 'Solo questa' },
]
const DURATIONS = [
  { mins: 30, label: '30m' },
  { mins: 60, label: '1h' },
  { mins: 90, label: '1h30' },
  { mins: 120, label: '2h' },
  { mins: 180, label: '3h' },
]
const COLOR_PALETTE = ['#4a78d0', '#e0a0dc', '#f4c6aa', '#7fd6a0', '#f2d35c', '#ff7b7b', '#5fd0d0', '#a98bff']

function toMinutes(hhmm) {
  const [h, m] = hhmm.split(':').map(Number)
  return h * 60 + m
}

function fromMinutes(total) {
  const clamped = Math.max(0, Math.min(24 * 60, Math.round(total)))
  const h = String(Math.floor(clamped / 60)).padStart(2, '0')
  const m = String(clamped % 60).padStart(2, '0')
  return `${h}:${m}`
}

function snapMinutes(mins) {
  return Math.round(mins / SNAP) * SNAP
}

function clamp(val, min, max) {
  return Math.max(min, Math.min(max, val))
}

function safeHex(hex) {
  return /^#[0-9a-fA-F]{6}$/.test(hex || '') ? hex.toLowerCase() : '#4a78d0'
}

function contrastText(hex) {
  if (!/^#[0-9a-fA-F]{6}$/.test(hex || '')) return '#ffffff'
  const r = parseInt(hex.slice(1, 3), 16)
  const g = parseInt(hex.slice(3, 5), 16)
  const b = parseInt(hex.slice(5, 7), 16)
  return (r * 299 + g * 587 + b * 114) / 1000 > 150 ? '#101a3a' : '#ffffff'
}

function todayDow() {
  return (new Date().getDay() + 6) % 7
}

function yToMinutes(y) {
  return MIN_MIN + (y / HPX) * 60
}

function minutesToY(mins) {
  return ((mins - MIN_MIN) / 60) * HPX
}

function formatBlockSubtitle(start, end, recurrence) {
  const recSuffix =
    recurrence === 'biweekly' ? ' · 2 sett.' : recurrence === 'once' ? ' · 1x' : ''
  return `${fromMinutes(start)}–${fromMinutes(end)}${recSuffix}`
}

/**
 * Calcola il posizionamento orizzontale per eventuali blocchi sovrapposti nello stesso giorno.
 */
function layoutDayBlocks(blocks) {
  const visible = blocks
    .map((b) => ({
      block: b,
      a: Math.max(b.start_minutes, MIN_MIN),
      end: Math.min(b.end_minutes, MAX_MIN),
    }))
    .filter((x) => x.end > x.a)
    .sort((x, y) => x.a - y.a || y.end - x.end)

  const layout = new Map()
  let cluster = []
  let clusterEnd = -1

  const flushCluster = () => {
    if (!cluster.length) return
    const colEnds = []
    for (const item of cluster) {
      let col = colEnds.findIndex((e) => e <= item.a)
      if (col === -1) {
        col = colEnds.length
        colEnds.push(item.end)
      } else {
        colEnds[col] = item.end
      }
      item.col = col
    }
    const totalCols = colEnds.length
    for (const item of cluster) {
      layout.set(String(item.block.id), { col: item.col, totalCols })
    }
    cluster = []
    clusterEnd = -1
  }

  for (const item of visible) {
    if (cluster.length && item.a >= clusterEnd) {
      flushCluster()
    }
    cluster.push(item)
    clusterEnd = Math.max(clusterEnd, item.end)
  }
  flushCluster()
  return layout
}

export async function renderTimetable(root) {
  root.innerHTML = `
    <main class="tt-page">
      <div class="bento-grid">
        <section class="card bento-hero">
          <div class="bento-hero-inner">
            <div class="bento-hero-left">
              <div class="bento-date-badge st-hero-badge">Orario</div>
              <div class="bento-hero-sub"><span id="tt-status" class="muted">Caricamento…</span></div>
            </div>
            <div class="tt-hero-right">
              <div class="pill stats" id="tt-stats" hidden></div>
              <button type="button" class="bento-primary-btn" id="tt-add-quick" hidden>+ Nuovo blocco</button>
            </div>
          </div>
        </section>
        <div id="tt-body"></div>
      </div>
    </main>
  `

  const status = root.querySelector('#tt-status')
  const body = root.querySelector('#tt-body')
  const quickAddBtn = root.querySelector('#tt-add-quick')

  try {
    const year = await getCurrentYear()
    if (!year) {
      status.textContent = 'Prima crea l’anno accademico dalla Home.'
      return
    }
    const semester = await getOrCreateSemester(year.id)
    status.textContent = `${semester.name} · Anno accademico ${year.label}`

    const [subjects, blocks] = await Promise.all([
      listSubjects(semester.id),
      listTimetableBlocks(semester.id),
    ])

    const state = {
      semesterId: semester.id,
      subjects,
      blocks,
      selectedId: null,
      draft: {
        title: '',
        subject_id: null,
        color: '#4a78d0',
        day_of_week: todayDow(),
        start_minutes: 9 * 60,
        end_minutes: 10 * 60,
        recurrence: 'weekly',
      },
      focusTitleOnDraw: false,
      error: '',
    }

    const createBlockFromTemplate = async (overrides = {}, focusTitle = true) => {
      state.error = ''
      const start = clamp(overrides.start_minutes ?? state.draft.start_minutes, MIN_MIN, MAX_MIN - MIN_DURATION)
      const end = clamp(overrides.end_minutes ?? start + 60, start + MIN_DURATION, MAX_MIN)
      const subj = state.subjects.find((s) => s.id === (overrides.subject_id ?? state.draft.subject_id))
      const rawTitle = (overrides.title ?? state.draft.title ?? '').trim()
      const title = rawTitle || subj?.name || 'Nuovo blocco'
      const color = safeHex(overrides.color ?? (subj?.color || state.draft.color))

      try {
        const created = await addTimetableBlock(state.semesterId, {
          day_of_week: overrides.day_of_week ?? state.draft.day_of_week,
          start_minutes: start,
          end_minutes: end,
          title,
          color,
          subject_id: overrides.subject_id !== undefined ? overrides.subject_id : state.draft.subject_id,
          recurrence: overrides.recurrence ?? state.draft.recurrence,
        })
        state.blocks.push(created)
        state.selectedId = created.id
        state.focusTitleOnDraw = focusTitle && !rawTitle && !subj
        draw(body, state, createBlockFromTemplate)
      } catch (err) {
        state.error = 'Errore: ' + err.message
        draw(body, state, createBlockFromTemplate)
      }
    }

    quickAddBtn.hidden = false
    quickAddBtn.onclick = () => createBlockFromTemplate({}, true)

    draw(body, state, createBlockFromTemplate)

    const onVis = () => {
      if (!body.isConnected) {
        document.removeEventListener('visibilitychange', onVis)
        return
      }
      if (!document.hidden) draw(body, state, createBlockFromTemplate)
    }
    document.addEventListener('visibilitychange', onVis)

    const onKey = async (e) => {
      if (!body.isConnected) {
        window.removeEventListener('keydown', onKey)
        return
      }
      if (e.key === 'Escape' && state.selectedId != null) {
        state.selectedId = null
        draw(body, state, createBlockFromTemplate)
        return
      }
      if (
        (e.key === 'Delete' || e.key === 'Backspace') &&
        state.selectedId != null &&
        !['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)
      ) {
        const target = state.blocks.find((b) => String(b.id) === String(state.selectedId))
        if (!target) return
        e.preventDefault()
        state.error = ''
        try {
          await deleteTimetableBlock(target.id)
          state.blocks = state.blocks.filter((b) => b.id !== target.id)
          state.selectedId = null
          draw(body, state, createBlockFromTemplate)
        } catch (err) {
          state.error = 'Errore: ' + err.message
          draw(body, state, createBlockFromTemplate)
        }
      }
    }
    window.addEventListener('keydown', onKey)
  } catch (err) {
    status.textContent = 'Errore: ' + err.message
  }
}

function renderGridHTML(state) {
  const now = new Date()
  const td = todayDow()
  const nm = now.getHours() * 60 + now.getMinutes()
  const gridHeight = (HE - HS) * HPX

  const hourLabels = Array.from({ length: HE - HS + 1 }, (_, idx) => {
    const h = HS + idx
    return `<span style="top:${idx * HPX}px">${String(h).padStart(2, '0')}</span>`
  }).join('')

  // Sul telefono si vede un giorno alla volta: le intestazioni servono a sceglierlo
  const focusDay = state.mobileDay ?? td
  const dayHeaders = DAYS.map(
    (d, i) =>
      `<div class="${i === td ? 'today' : ''}${i === focusDay ? ' is-focus' : ''}" data-day-head="${i}" role="button" tabindex="0" aria-pressed="${i === focusDay}">${d}</div>`
  ).join('')

  const dayColumns = DAYS.map((_, i) => {
    const dayList = state.blocks.filter((b) => b.day_of_week === i)
    const layout = layoutDayBlocks(dayList)

    const dayBlocks = dayList
      .map((b) => {
        const a = Math.max(b.start_minutes, MIN_MIN)
        const end = Math.min(b.end_minutes, MAX_MIN)
        if (end <= a) return ''
        const top = minutesToY(a)
        const height = Math.max(18, minutesToY(end) - top - 1)
        const bg = safeHex(b.color)
        const fg = contrastText(bg)
        const pos = layout.get(String(b.id)) || { col: 0, totalCols: 1 }
        const leftPct = (pos.col / pos.totalCols) * 100
        const widthPct = 100 / pos.totalCols
        const isSel = state.selectedId != null && String(b.id) === String(state.selectedId)

        return `
          <div
            class="bl${isSel ? ' sel' : ''}${height < 30 ? ' is-compact' : ''}"
            data-block="${b.id}"
            tabindex="0"
            role="button"
            aria-label="${esc(b.title)} ${fromMinutes(b.start_minutes)}-${fromMinutes(b.end_minutes)}"
            style="top:${top}px;height:${height}px;left:calc(${leftPct}% + 2px);width:calc(${widthPct}% - 4px);background:${bg};color:${fg}"
          >
            <div class="bl-handle top" data-resize="top" title="Trascina per cambiare l'ora di inizio"></div>
            <div class="bl-content">
              <span class="bl-title">${esc(b.title)}</span>
              <small class="bl-time">${formatBlockSubtitle(b.start_minutes, b.end_minutes, b.recurrence)}</small>
            </div>
            <div class="bl-handle bottom" data-resize="bottom" title="Trascina per allungare o accorciare"></div>
          </div>
        `
      })
      .join('')

    const nowLine =
      i === td && nm >= MIN_MIN && nm < MAX_MIN
        ? `<div class="nowl" style="top:${minutesToY(nm)}px"></div>`
        : ''

    return `<div class="scol${i === td ? ' today' : ''}" data-day="${i}" style="height:${gridHeight}px">${dayBlocks}${nowLine}</div>`
  }).join('')

  return `
    <div class="tt-grid-wrap" id="tt-grid-wrap" data-focus-day="${focusDay}">
      <div class="sh">
        <div></div>
        ${dayHeaders}
      </div>
      <div class="sb">
        <div class="sl" style="height:${gridHeight}px">${hourLabels}</div>
        ${dayColumns}
      </div>
    </div>
  `
}

function renderPanelHTML(block, state) {
  const isEditing = Boolean(block)
  const target = block || state.draft
  const safeColor = safeHex(target.color)
  const currentDuration = Math.max(MIN_DURATION, target.end_minutes - target.start_minutes)

  const swatches = [
    ...new Set([
      ...COLOR_PALETTE,
      ...state.subjects.map((s) => safeHex(s.color)).filter(Boolean),
    ]),
  ].slice(0, 10)

  const subjectChips = `
    <div class="tt-chips">
      <button
        type="button"
        class="ghost tt-chip${!target.subject_id ? ' active' : ''}"
        data-pick-subject=""
      >Personale</button>
      ${state.subjects
        .map((s) => {
          const active = target.subject_id === s.id
          const sc = safeHex(s.color)
          return `
            <button
              type="button"
              class="ghost tt-chip${active ? ' active' : ''}"
              data-pick-subject="${s.id}"
              style="--chip-c:${sc}"
            >
              <span class="dot" style="background:${sc}"></span>
              <span>${esc(s.name)}</span>
            </button>
          `
        })
        .join('')}
    </div>
  `

  const dayPills = `
    <div class="tt-day-pills" role="group" aria-label="Giorno della settimana">
      ${DAYS.map(
        (d, i) => `
          <button
            type="button"
            class="ghost tt-pill${Number(target.day_of_week) === i ? ' active' : ''}"
            data-pick-day="${i}"
          >${d}</button>
        `
      ).join('')}
    </div>
  `

  const durationPills = `
    <div class="tt-dur-pills">
      ${DURATIONS.map(
        (d) => `
          <button
            type="button"
            class="ghost tt-pill${currentDuration === d.mins ? ' active' : ''}"
            data-pick-dur="${d.mins}"
          >${d.label}</button>
        `
      ).join('')}
    </div>
  `

  const recurrencePills = `
    <div class="tt-rec-pills">
      ${RECURRENCES.map(
        (r) => `
          <button
            type="button"
            class="ghost tt-pill${(target.recurrence || 'weekly') === r.id ? ' active' : ''}"
            data-pick-rec="${r.id}"
          >${r.label}</button>
        `
      ).join('')}
    </div>
  `

  const colorBar = `
    <div class="tt-color-bar">
      ${swatches
        .map(
          (c) => `
            <button
              type="button"
              class="tt-swatch${safeColor === c ? ' active' : ''}"
              data-pick-color="${c}"
              style="background:${c}"
              aria-label="Colore ${c}"
            ></button>
          `
        )
        .join('')}
      <input type="color" data-field="color" value="${safeColor}" aria-label="Colore personalizzato" title="Scegli colore personalizzato" />
    </div>
  `

  return `
    <section class="card tt-panel${isEditing ? ' is-editing' : ''}" id="tt-panel">
      <div class="tt-panel-head">
        <div class="tt-panel-title">
          <span class="dot" style="background:${safeColor}"></span>
          <h2>${isEditing ? 'Modifica blocco' : 'Crea blocco'}</h2>
        </div>
        ${
          isEditing
            ? `<div class="tt-panel-head-actions">
                 <button type="button" class="ghost day-mini-btn" data-action="duplicate" title="Duplica blocco">Duplica</button>
                 <button type="button" class="ghost day-mini-btn sub-danger-btn" data-action="delete" title="Elimina blocco">Elimina</button>
                 <button type="button" class="ghost day-mini-btn" data-action="close" aria-label="Chiudi">✕</button>
               </div>`
            : ''
        }
      </div>

      <div class="stack tt-panel-stack">
        ${
          !isEditing
            ? `<p class="muted tt-create-hint">Scegli una materia e trascina o clicca direttamente sulla griglia, oppure compila qui sotto.</p>`
            : ''
        }

        <div class="tt-field-group">
          <span class="sub-field-lbl">Materia rapida</span>
          ${subjectChips}
        </div>

        <div class="tt-field-group">
          <label class="sub-field-lbl" for="tt-title-input">Titolo</label>
          <input
            id="tt-title-input"
            type="text"
            data-field="title"
            value="${esc(target.title)}"
            placeholder="${isEditing ? 'Nome blocco' : 'Es. Lezione, Ripasso, Palestra…'}"
          />
        </div>

        <div class="tt-field-group">
          <span class="sub-field-lbl">Giorno</span>
          ${dayPills}
        </div>

        <div class="tt-field-group">
          <span class="sub-field-lbl">Orario e durata</span>
          <div class="tt-time-row">
            <input type="time" step="900" data-field="start_minutes" value="${fromMinutes(target.start_minutes)}" aria-label="Inizio" />
            <span class="muted">→</span>
            <input type="time" step="900" data-field="end_minutes" value="${fromMinutes(target.end_minutes)}" aria-label="Fine" />
          </div>
          ${durationPills}
        </div>

        <div class="tt-field-group">
          <span class="sub-field-lbl">Colore</span>
          ${colorBar}
        </div>

        <div class="tt-field-group">
          <span class="sub-field-lbl">Ricorrenza</span>
          ${recurrencePills}
        </div>

        ${
          !isEditing
            ? `<button type="button" id="tt-create-submit">+ Aggiungi all'orario</button>`
            : ''
        }
      </div>
    </section>
  `
}

function formatHours(mins) {
  const h = Math.floor(mins / 60)
  const m = Math.round(mins % 60)
  return m ? `${h}h ${m}m` : `${h}h`
}

// Numeri del riquadro in alto: le lezioni ogni due settimane contano per metà
function updateStats(body, state) {
  const stats = body.closest('.tt-page')?.querySelector('#tt-stats')
  if (!stats) return
  const weight = { weekly: 1, biweekly: 0.5, once: 0 }
  const weeklyMins = state.blocks.reduce(
    (sum, b) => sum + (b.end_minutes - b.start_minutes) * (weight[b.recurrence] ?? 1),
    0
  )
  const subjects = new Set(state.blocks.map((b) => b.subject_id).filter(Boolean)).size
  const busyDays = new Set(state.blocks.map((b) => b.day_of_week))
  const freeDays = [0, 1, 2, 3, 4].filter((d) => !busyDays.has(d)).length
  stats.innerHTML = `
    <span><strong>${formatHours(weeklyMins)}</strong> a settimana</span>
    <span><strong>${state.blocks.length}</strong> blocchi</span>
    <span><strong>${subjects}</strong> materie</span>
    <span><strong>${freeDays}</strong> giorni liberi</span>
  `
  stats.hidden = false
}

function draw(body, state, createBlockFromTemplate) {
  updateStats(body, state)
  const selectedBlock =
    state.selectedId != null
      ? state.blocks.find((b) => String(b.id) === String(state.selectedId)) || null
      : null
  // Sul telefono resta visibile il giorno del blocco selezionato (anche se lo si sposta di giorno)
  if (selectedBlock) state.mobileDay = selectedBlock.day_of_week

  body.innerHTML = `
    ${state.error ? `<p class="muted tt-err">${esc(state.error)}</p>` : ''}
    <div class="tt-layout">
      <section class="card tt-grid-card">
        <div class="tt-grid-hint">
          <span><span class="tt-hint-phone">Tocca un giorno per vederlo · </span>Trascina i blocchi per spostarli · Usa i bordi superiore/inferiore per allungarli · Clicca o trascina su uno spazio vuoto per crearne uno nuovo</span>
        </div>
        ${renderGridHTML(state)}
      </section>
      <aside class="tt-sidebar">
        ${renderPanelHTML(selectedBlock, state)}
      </aside>
    </div>
  `

  if (state.focusTitleOnDraw) {
    state.focusTitleOnDraw = false
    const inp = body.querySelector('#tt-title-input')
    if (inp) {
      inp.focus()
      inp.select()
    }
  }

  attachGridInteractions(body, state, createBlockFromTemplate)
  attachPanelInteractions(body, state, selectedBlock, createBlockFromTemplate)
}

function attachGridInteractions(body, state, createBlockFromTemplate) {
  const gridWrap = body.querySelector('#tt-grid-wrap')
  if (!gridWrap) return

  const cols = [...gridWrap.querySelectorAll('.scol[data-day]')]
  const heads = [...gridWrap.querySelectorAll('[data-day-head]')]

  const clearColHighlights = () => {
    cols.forEach((c) => c.classList.remove('drop-target'))
    heads.forEach((h) => h.classList.remove('drop-target'))
  }

  const highlightCol = (day) => {
    clearColHighlights()
    cols[day]?.classList.add('drop-target')
    heads[day]?.classList.add('drop-target')
  }

  // Solo le colonne visibili: sul telefono gli altri giorni sono nascosti (larghezza zero)
  const dayFromX = (clientX) => {
    const visible = cols
      .map((c, i) => ({ i, r: c.getBoundingClientRect() }))
      .filter((c) => c.r.width > 0)
    for (const { i, r } of visible) {
      if (clientX >= r.left && clientX <= r.right) return i
    }
    if (visible.length) {
      if (clientX < visible[0].r.left) return visible[0].i
      return visible[visible.length - 1].i
    }
    return 0
  }

  const focusDayOnPhone = (day) => {
    state.mobileDay = day
    gridWrap.dataset.focusDay = String(day)
    heads.forEach((h, i) => {
      h.classList.toggle('is-focus', i === day)
      h.setAttribute('aria-pressed', String(i === day))
    })
  }
  heads.forEach((h, i) => {
    h.addEventListener('click', () => focusDayOnPhone(i))
    h.addEventListener('keydown', (e) => {
      if (e.key !== 'Enter' && e.key !== ' ') return
      e.preventDefault()
      focusDayOnPhone(i)
    })
  })

  // Click per selezione da tastiera
  gridWrap.querySelectorAll('[data-block]').forEach((el) => {
    el.addEventListener('keydown', (ev) => {
      if (ev.key === 'Enter' || ev.key === ' ') {
        ev.preventDefault()
        state.selectedId = el.dataset.block
        state.error = ''
        draw(body, state, createBlockFromTemplate)
      }
    })
  })

  // Interazioni dirette con Pointer Events: resize, move, drag-to-create
  let suppressNextEmptyClick = false

  gridWrap.addEventListener('pointerdown', (e) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return

    const resizeHandle = e.target.closest('[data-resize]')
    const blockEl = e.target.closest('[data-block]')

    // 1) RESIZE (bordo superiore o inferiore)
    if (resizeHandle && blockEl) {
      const block = state.blocks.find((b) => String(b.id) === String(blockEl.dataset.block))
      if (!block) return
      e.preventDefault()
      e.stopPropagation()

      const edge = resizeHandle.dataset.resize
      const origStart = block.start_minutes
      const origEnd = block.end_minutes
      let curStart = origStart
      let curEnd = origEnd
      const startY = e.clientY
      const timeEl = blockEl.querySelector('.bl-time')

      blockEl.classList.add('is-interacting')
      document.body.classList.add('tt-resizing')

      const onMove = (ev) => {
        const deltaMin = ((ev.clientY - startY) / HPX) * 60
        if (edge === 'bottom') {
          curEnd = clamp(snapMinutes(origEnd + deltaMin), origStart + MIN_DURATION, MAX_MIN)
        } else {
          curStart = clamp(snapMinutes(origStart + deltaMin), MIN_MIN, origEnd - MIN_DURATION)
        }
        const top = minutesToY(curStart)
        const height = Math.max(18, minutesToY(curEnd) - top - 1)
        blockEl.style.top = `${top}px`
        blockEl.style.height = `${height}px`
        blockEl.classList.toggle('is-compact', height < 30)
        if (timeEl) timeEl.textContent = formatBlockSubtitle(curStart, curEnd, block.recurrence)
      }

      const cleanup = () => {
        window.removeEventListener('pointermove', onMove)
        window.removeEventListener('pointerup', onUp)
        window.removeEventListener('pointercancel', onCancel)
        blockEl.classList.remove('is-interacting')
        document.body.classList.remove('tt-resizing')
      }

      const onCancel = () => {
        cleanup()
        draw(body, state, createBlockFromTemplate)
      }

      const onUp = async () => {
        cleanup()
        suppressNextEmptyClick = true
        setTimeout(() => {
          suppressNextEmptyClick = false
        }, 50)
        if (curStart === origStart && curEnd === origEnd) {
          state.selectedId = block.id
          draw(body, state, createBlockFromTemplate)
          return
        }
        state.selectedId = block.id
        block.start_minutes = curStart
        block.end_minutes = curEnd
        draw(body, state, createBlockFromTemplate)
        try {
          const updated = await updateTimetableBlock(block.id, {
            start_minutes: curStart,
            end_minutes: curEnd,
          })
          Object.assign(block, updated)
        } catch (err) {
          block.start_minutes = origStart
          block.end_minutes = origEnd
          state.error = 'Errore: ' + err.message
          draw(body, state, createBlockFromTemplate)
        }
      }

      window.addEventListener('pointermove', onMove)
      window.addEventListener('pointerup', onUp)
      window.addEventListener('pointercancel', onCancel)
      return
    }

    // 2) MOVE (trascinamento blocco tra ore e giorni) o CLICK per selezionare
    if (blockEl) {
      const block = state.blocks.find((b) => String(b.id) === String(blockEl.dataset.block))
      if (!block) return
      e.preventDefault()

      const origDay = block.day_of_week
      const origStart = block.start_minutes
      const origEnd = block.end_minutes
      const duration = origEnd - origStart

      let curDay = origDay
      let curStart = origStart
      let curEnd = origEnd
      let moved = false
      const startX = e.clientX
      const startY = e.clientY
      const timeEl = blockEl.querySelector('.bl-time')

      const onMove = (ev) => {
        if (!moved && Math.hypot(ev.clientX - startX, ev.clientY - startY) < 4) return
        if (!moved) {
          moved = true
          blockEl.classList.add('is-interacting')
          document.body.classList.add('tt-moving')
          blockEl.style.left = '2px'
          blockEl.style.width = 'calc(100% - 4px)'
        }

        const nextDay = dayFromX(ev.clientX)
        if (nextDay !== curDay && cols[nextDay]) {
          curDay = nextDay
          cols[nextDay].appendChild(blockEl)
        }
        highlightCol(curDay)

        const deltaMin = ((ev.clientY - startY) / HPX) * 60
        curStart = clamp(snapMinutes(origStart + deltaMin), MIN_MIN, MAX_MIN - duration)
        curEnd = curStart + duration

        blockEl.style.top = `${minutesToY(curStart)}px`
        if (timeEl) timeEl.textContent = formatBlockSubtitle(curStart, curEnd, block.recurrence)
      }

      const cleanup = () => {
        window.removeEventListener('pointermove', onMove)
        window.removeEventListener('pointerup', onUp)
        window.removeEventListener('pointercancel', onCancel)
        blockEl.classList.remove('is-interacting')
        document.body.classList.remove('tt-moving')
        clearColHighlights()
      }

      const onCancel = () => {
        cleanup()
        draw(body, state, createBlockFromTemplate)
      }

      const onUp = async () => {
        cleanup()
        if (moved) {
          suppressNextEmptyClick = true
          setTimeout(() => {
            suppressNextEmptyClick = false
          }, 50)
        }
        if (!moved) {
          state.selectedId = block.id
          state.error = ''
          draw(body, state, createBlockFromTemplate)
          return
        }
        state.selectedId = block.id
        if (curDay === origDay && curStart === origStart && curEnd === origEnd) {
          draw(body, state, createBlockFromTemplate)
          return
        }
        block.day_of_week = curDay
        block.start_minutes = curStart
        block.end_minutes = curEnd
        draw(body, state, createBlockFromTemplate)
        try {
          const updated = await updateTimetableBlock(block.id, {
            day_of_week: curDay,
            start_minutes: curStart,
            end_minutes: curEnd,
          })
          Object.assign(block, updated)
        } catch (err) {
          block.day_of_week = origDay
          block.start_minutes = origStart
          block.end_minutes = origEnd
          state.error = 'Errore: ' + err.message
          draw(body, state, createBlockFromTemplate)
        }
      }

      window.addEventListener('pointermove', onMove)
      window.addEventListener('pointerup', onUp)
      window.addEventListener('pointercancel', onCancel)
      return
    }

    // 3) DRAG-TO-CREATE con mouse su uno spazio vuoto della colonna
    const col = e.target.closest('.scol[data-day]')
    if (col && e.pointerType === 'mouse') {
      e.preventDefault()
      const day = Number(col.dataset.day)
      const rect = col.getBoundingClientRect()
      const anchorMin = clamp(snapMinutes(yToMinutes(e.clientY - rect.top)), MIN_MIN, MAX_MIN - MIN_DURATION)
      let curStart = anchorMin
      let curEnd = clamp(anchorMin + 60, anchorMin + MIN_DURATION, MAX_MIN)
      let dragged = false

      const draftEl = document.createElement('div')
      const subj = state.subjects.find((s) => s.id === state.draft.subject_id)
      const draftColor = safeHex(subj?.color || state.draft.color)
      const draftTitle = state.draft.title.trim() || subj?.name || 'Nuovo blocco'
      draftEl.className = 'bl tt-draft'
      draftEl.style.background = draftColor
      draftEl.style.color = contrastText(draftColor)
      draftEl.innerHTML = `<div class="bl-content"><span class="bl-title">${esc(draftTitle)}</span><small class="bl-time"></small></div>`

      const syncDraftEl = () => {
        const top = minutesToY(curStart)
        const height = Math.max(18, minutesToY(curEnd) - top - 1)
        draftEl.style.top = `${top}px`
        draftEl.style.height = `${height}px`
        draftEl.querySelector('.bl-time').textContent = `${fromMinutes(curStart)}–${fromMinutes(curEnd)}`
      }

      const startY = e.clientY

      const onMove = (ev) => {
        if (!dragged && Math.abs(ev.clientY - startY) >= 8) {
          dragged = true
          col.appendChild(draftEl)
          highlightCol(day)
        }
        if (!dragged) return
        const pointerMin = clamp(snapMinutes(yToMinutes(ev.clientY - rect.top)), MIN_MIN, MAX_MIN)
        if (pointerMin >= anchorMin) {
          curStart = anchorMin
          curEnd = clamp(Math.max(anchorMin + MIN_DURATION, pointerMin), MIN_MIN + MIN_DURATION, MAX_MIN)
        } else {
          curStart = clamp(pointerMin, MIN_MIN, anchorMin - MIN_DURATION)
          curEnd = anchorMin
        }
        syncDraftEl()
      }

      const cleanup = () => {
        window.removeEventListener('pointermove', onMove)
        window.removeEventListener('pointerup', onUp)
        window.removeEventListener('pointercancel', onCancel)
        draftEl.remove()
        clearColHighlights()
      }

      const onCancel = () => cleanup()

      const onUp = () => {
        cleanup()
        suppressNextEmptyClick = true
        setTimeout(() => {
          suppressNextEmptyClick = false
        }, 50)
        createBlockFromTemplate({
          day_of_week: day,
          start_minutes: curStart,
          end_minutes: curEnd,
        })
      }

      window.addEventListener('pointermove', onMove)
      window.addEventListener('pointerup', onUp)
      window.addEventListener('pointercancel', onCancel)
    }
  })

  // Tap per creare su dispositivi touch (dove il drag sullo sfondo scorre la pagina)
  gridWrap.addEventListener('click', (e) => {
    if (suppressNextEmptyClick) return
    if (e.target.closest('[data-block]')) return
    const col = e.target.closest('.scol[data-day]')
    if (!col) return
    const day = Number(col.dataset.day)
    const rect = col.getBoundingClientRect()
    const start = clamp(snapMinutes(yToMinutes(e.clientY - rect.top)), MIN_MIN, MAX_MIN - MIN_DURATION)
    const end = clamp(start + 60, start + MIN_DURATION, MAX_MIN)
    createBlockFromTemplate({ day_of_week: day, start_minutes: start, end_minutes: end })
  })
}

function attachPanelInteractions(body, state, selectedBlock, createBlockFromTemplate) {
  const panel = body.querySelector('#tt-panel')
  if (!panel) return

  const isEditing = Boolean(selectedBlock)

  const applyChange = async (patch) => {
    if (!isEditing) {
      Object.assign(state.draft, patch)
      draw(body, state, createBlockFromTemplate)
      return
    }
    state.error = ''
    const prev = { ...selectedBlock }
    Object.assign(selectedBlock, patch)
    draw(body, state, createBlockFromTemplate)
    try {
      const updated = await updateTimetableBlock(selectedBlock.id, patch)
      Object.assign(selectedBlock, updated)
    } catch (err) {
      Object.assign(selectedBlock, prev)
      state.error = 'Errore: ' + err.message
      draw(body, state, createBlockFromTemplate)
    }
  }

  // Titolo: anteprima live sul blocco nella griglia mentre si scrive, salvataggio al cambio/Enter
  const titleInp = panel.querySelector('[data-field="title"]')
  if (titleInp) {
    titleInp.addEventListener('input', (e) => {
      if (!isEditing) {
        state.draft.title = e.target.value
        return
      }
      const live = e.target.value.trim() || 'Senza nome'
      const titleEl = body.querySelector(`[data-block="${selectedBlock.id}"] .bl-title`)
      if (titleEl) titleEl.textContent = live
    })

    titleInp.addEventListener('change', (e) => {
      if (!isEditing) {
        state.draft.title = e.target.value
        return
      }
      const title = e.target.value.trim() || 'Senza nome'
      if (title !== selectedBlock.title) applyChange({ title })
    })

    titleInp.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault()
        if (isEditing) titleInp.blur()
        else createBlockFromTemplate()
      }
    })
  }

  // Colore personalizzato
  panel.querySelector('[data-field="color"]')?.addEventListener('change', (e) => {
    applyChange({ color: e.target.value })
  })

  // Swatch colore 1-click
  panel.querySelectorAll('[data-pick-color]').forEach((btn) =>
    btn.addEventListener('click', () => {
      applyChange({ color: btn.dataset.pickColor })
    })
  )

  // Materia 1-click
  panel.querySelectorAll('[data-pick-subject]').forEach((btn) =>
    btn.addEventListener('click', () => {
      const subjectId = btn.dataset.pickSubject || null
      const currentTarget = isEditing ? selectedBlock : state.draft
      const prevSubj = state.subjects.find((s) => s.id === currentTarget.subject_id)
      const nextSubj = state.subjects.find((s) => s.id === subjectId)
      const patch = { subject_id: subjectId }

      if (nextSubj) {
        patch.color = safeHex(nextSubj.color)
        const curTitle = (currentTarget.title || '').trim()
        if (
          !curTitle ||
          curTitle === 'Nuovo' ||
          curTitle === 'Nuovo blocco' ||
          curTitle === 'Senza nome' ||
          (prevSubj && curTitle === prevSubj.name)
        ) {
          patch.title = nextSubj.name
        }
      } else if (!isEditing && prevSubj && currentTarget.title === prevSubj.name) {
        patch.title = ''
      }
      applyChange(patch)
    })
  )

  // Giorno 1-click
  panel.querySelectorAll('[data-pick-day]').forEach((btn) =>
    btn.addEventListener('click', () => {
      applyChange({ day_of_week: Number(btn.dataset.pickDay) })
    })
  )

  // Durata rapida 1-click
  panel.querySelectorAll('[data-pick-dur]').forEach((btn) =>
    btn.addEventListener('click', () => {
      const dur = Number(btn.dataset.pickDur)
      const target = isEditing ? selectedBlock : state.draft
      let start = target.start_minutes
      let end = start + dur
      if (end > MAX_MIN) {
        end = MAX_MIN
        start = Math.max(MIN_MIN, end - dur)
      }
      applyChange({ start_minutes: start, end_minutes: end })
    })
  )

  // Ricorrenza 1-click
  panel.querySelectorAll('[data-pick-rec]').forEach((btn) =>
    btn.addEventListener('click', () => {
      applyChange({ recurrence: btn.dataset.pickRec })
    })
  )

  // Input orari inizio/fine
  panel.querySelector('[data-field="start_minutes"]')?.addEventListener('change', (e) => {
    if (!e.target.value) return
    const target = isEditing ? selectedBlock : state.draft
    const start = clamp(toMinutes(e.target.value), 0, 24 * 60 - MIN_DURATION)
    let end = target.end_minutes
    if (end <= start) end = Math.min(24 * 60, start + 60)
    if (end <= start) return
    applyChange({ start_minutes: start, end_minutes: end })
  })

  panel.querySelector('[data-field="end_minutes"]')?.addEventListener('change', (e) => {
    if (!e.target.value) return
    const target = isEditing ? selectedBlock : state.draft
    const end = clamp(toMinutes(e.target.value), MIN_DURATION, 24 * 60)
    let start = target.start_minutes
    if (end <= start) start = Math.max(0, end - 60)
    if (end <= start) return
    applyChange({ start_minutes: start, end_minutes: end })
  })

  // Crea blocco dal pannello
  panel.querySelector('#tt-create-submit')?.addEventListener('click', () => {
    createBlockFromTemplate({}, false)
  })

  // Duplica blocco selezionato (subito dopo o il giorno successivo)
  panel.querySelector('[data-action="duplicate"]')?.addEventListener('click', async () => {
    if (!selectedBlock) return
    const dur = selectedBlock.end_minutes - selectedBlock.start_minutes
    let day = selectedBlock.day_of_week
    let start = selectedBlock.end_minutes
    let end = start + dur
    if (end > MAX_MIN) {
      day = (day + 1) % 7
      start = selectedBlock.start_minutes
      end = selectedBlock.end_minutes
    }
    await createBlockFromTemplate(
      {
        day_of_week: day,
        start_minutes: start,
        end_minutes: end,
        title: selectedBlock.title,
        color: selectedBlock.color,
        subject_id: selectedBlock.subject_id,
        recurrence: selectedBlock.recurrence,
      },
      false
    )
  })

  // Elimina blocco
  panel.querySelector('[data-action="delete"]')?.addEventListener('click', async () => {
    if (!selectedBlock) return
    state.error = ''
    try {
      await deleteTimetableBlock(selectedBlock.id)
      state.blocks = state.blocks.filter((b) => b.id !== selectedBlock.id)
      state.selectedId = null
      draw(body, state, createBlockFromTemplate)
    } catch (err) {
      state.error = 'Errore: ' + err.message
      draw(body, state, createBlockFromTemplate)
    }
  })

  // Chiudi selezione
  panel.querySelector('[data-action="close"]')?.addEventListener('click', () => {
    state.selectedId = null
    draw(body, state, createBlockFromTemplate)
  })
}
