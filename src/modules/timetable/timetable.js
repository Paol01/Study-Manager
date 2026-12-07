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
const HPX = 44
const DAYS = ['lun', 'mar', 'mer', 'gio', 'ven', 'sab', 'dom']
const RECURRENCES = [
  { id: 'weekly', label: 'Ogni settimana' },
  { id: 'biweekly', label: 'Ogni 2 settimane' },
  { id: 'once', label: 'Solo questa settimana' },
]

function toMinutes(hhmm) {
  const [h, m] = hhmm.split(':').map(Number)
  return h * 60 + m
}

function fromMinutes(total) {
  const h = String(Math.floor(total / 60)).padStart(2, '0')
  const m = String(total % 60).padStart(2, '0')
  return `${h}:${m}`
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

export async function renderTimetable(root) {
  root.innerHTML = `
    <main>
      <header class="topbar">
        <a href="#home" class="back">‹ Home</a>
        <strong>Orario</strong>
        <span></span>
      </header>
      <p id="tt-status" class="muted">Caricamento…</p>
      <div id="tt-body"></div>
    </main>
  `

  const status = root.querySelector('#tt-status')
  const body = root.querySelector('#tt-body')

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
      error: '',
    }

    draw(body, state)

    const onVis = () => {
      if (!body.isConnected) {
        document.removeEventListener('visibilitychange', onVis)
        return
      }
      if (!document.hidden) draw(body, state)
    }
    document.addEventListener('visibilitychange', onVis)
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
    return `<span style="top:${idx * HPX}px">${h}</span>`
  }).join('')

  const dayHeaders = DAYS.map(
    (d, i) => `<div class="${i === td ? 'today' : ''}">${d}</div>`
  ).join('')

  const dayColumns = DAYS.map((_, i) => {
    const dayBlocks = state.blocks
      .filter((b) => b.day_of_week === i)
      .map((b) => {
        const a = Math.max(b.start_minutes, HS * 60)
        const end = Math.min(b.end_minutes, HE * 60)
        if (end <= a) return ''
        const top = ((a - HS * 60) / 60) * HPX
        const height = Math.max(18, ((end - a) / 60) * HPX - 1)
        const bg = /^#[0-9a-fA-F]{6}$/.test(b.color || '') ? b.color : '#4a78d0'
        const fg = contrastText(bg)
        const recSuffix =
          b.recurrence === 'biweekly' ? ' · 2 sett.' : b.recurrence === 'once' ? ' · 1x' : ''
        return `
          <div
            class="bl${state.selectedId != null && String(b.id) === String(state.selectedId) ? ' sel' : ''}"
            data-block="${b.id}"
            tabindex="0"
            role="button"
            aria-label="${esc(b.title)} ${fromMinutes(b.start_minutes)}-${fromMinutes(b.end_minutes)}"
            style="top:${top}px;height:${height}px;background:${bg};color:${fg}"
          >
            ${esc(b.title)}<small>${fromMinutes(b.start_minutes)}–${fromMinutes(b.end_minutes)}${recSuffix}</small>
          </div>
        `
      })
      .join('')

    const nowLine =
      i === td && nm >= HS * 60 && nm < HE * 60
        ? `<div class="nowl" style="top:${((nm - HS * 60) / 60) * HPX}px"></div>`
        : ''

    return `<div class="scol${i === td ? ' today' : ''}" style="height:${gridHeight}px">${dayBlocks}${nowLine}</div>`
  }).join('')

  return `
    <div class="sh">
      <div></div>
      ${dayHeaders}
    </div>
    <div class="sb">
      <div class="sl" style="height:${gridHeight}px">${hourLabels}</div>
      ${dayColumns}
    </div>
  `
}

function renderPanelHTML(block, subjects) {
  if (!block) return ''
  const subjectOptions = [
    `<option value="">Personale / Nessuna materia</option>`,
    ...subjects.map(
      (s) =>
        `<option value="${s.id}" ${s.id === block.subject_id ? 'selected' : ''}>${esc(s.name)}</option>`
    ),
  ].join('')

  const dayOptions = DAYS.map(
    (d, i) => `<option value="${i}" ${i === block.day_of_week ? 'selected' : ''}>${d}</option>`
  ).join('')

  const recOptions = RECURRENCES.map(
    (r) =>
      `<option value="${r.id}" ${(block.recurrence || 'weekly') === r.id ? 'selected' : ''}>${r.label}</option>`
  ).join('')

  const safeColor = /^#[0-9a-fA-F]{6}$/.test(block.color || '') ? block.color : '#4a78d0'

  return `
    <section class="card tt-panel" id="tt-panel">
      <h2>Modifica blocco</h2>
      <div class="tt-row">
        <input type="text" data-field="title" value="${esc(block.title)}" aria-label="Nome" placeholder="Nome blocco" />
        <input type="color" data-field="color" value="${safeColor}" aria-label="Colore" />
      </div>
      <div class="tt-row">
        <select data-field="subject_id" aria-label="Materia">${subjectOptions}</select>
        <select data-field="recurrence" aria-label="Ricorrenza">${recOptions}</select>
      </div>
      <div class="tt-row">
        <select data-field="day_of_week" aria-label="Giorno">${dayOptions}</select>
        <input type="time" step="900" data-field="start_minutes" value="${fromMinutes(block.start_minutes)}" aria-label="Inizio" />
        <input type="time" step="900" data-field="end_minutes" value="${fromMinutes(block.end_minutes)}" aria-label="Fine" />
        <button type="button" class="ghost" data-action="delete">Elimina</button>
        <button type="button" class="ghost" data-action="close">Chiudi</button>
      </div>
    </section>
  `
}

function draw(body, state) {
  const selectedBlock =
    state.selectedId != null
      ? state.blocks.find((b) => String(b.id) === String(state.selectedId)) || null
      : null

  body.innerHTML = `
    <section class="card">
      <div class="tt-bar">
        <button type="button" id="tt-add">+ Nuovo blocco</button>
        <span class="muted">${state.blocks.length ? 'Tocca un blocco per modificarlo' : 'Nessun blocco inserito'}</span>
      </div>
      ${state.error ? `<p class="muted tt-err">${esc(state.error)}</p>` : ''}
      ${renderGridHTML(state)}
    </section>
    ${renderPanelHTML(selectedBlock, state.subjects)}
  `

  body.querySelector('#tt-add').addEventListener('click', async () => {
    state.error = ''
    try {
      const created = await addTimetableBlock(state.semesterId, {
        day_of_week: todayDow(),
        start_minutes: 540,
        end_minutes: 600,
        title: 'Nuovo',
        color: '#4a78d0',
        subject_id: null,
        recurrence: 'weekly',
      })
      state.blocks.push(created)
      state.selectedId = created.id
      draw(body, state)
      body.querySelector('#tt-panel')?.scrollIntoView({ block: 'nearest' })
    } catch (err) {
      state.error = 'Errore: ' + err.message
      draw(body, state)
    }
  })

  body.querySelectorAll('[data-block]').forEach((el) => {
    const select = () => {
      state.selectedId = el.dataset.block
      state.error = ''
      draw(body, state)
      body.querySelector('#tt-panel')?.scrollIntoView({ block: 'nearest' })
    }
    el.addEventListener('click', select)
    el.addEventListener('keydown', (ev) => {
      if (ev.key === 'Enter' || ev.key === ' ') {
        ev.preventDefault()
        select()
      }
    })
  })

  const panel = body.querySelector('#tt-panel')
  if (!panel || !selectedBlock) return

  async function savePatch(patch) {
    state.error = ''
    try {
      const updated = await updateTimetableBlock(selectedBlock.id, patch)
      Object.assign(selectedBlock, updated)
      draw(body, state)
    } catch (err) {
      state.error = 'Errore: ' + err.message
      draw(body, state)
    }
  }

  panel.querySelector('[data-field="title"]').addEventListener('change', (e) => {
    const title = e.target.value.trim() || 'Senza nome'
    savePatch({ title })
  })

  panel.querySelector('[data-field="color"]').addEventListener('change', (e) => {
    savePatch({ color: e.target.value })
  })

  panel.querySelector('[data-field="subject_id"]').addEventListener('change', (e) => {
    const subjectId = e.target.value || null
    const patch = { subject_id: subjectId }
    if (subjectId) {
      const subj = state.subjects.find((s) => s.id === subjectId)
      if (subj) {
        if (/^#[0-9a-fA-F]{6}$/.test(subj.color || '')) patch.color = subj.color
        if (selectedBlock.title === 'Nuovo' || selectedBlock.title === 'Senza nome') {
          patch.title = subj.name
        }
      }
    }
    savePatch(patch)
  })

  panel.querySelector('[data-field="recurrence"]').addEventListener('change', (e) => {
    savePatch({ recurrence: e.target.value })
  })

  panel.querySelector('[data-field="day_of_week"]').addEventListener('change', (e) => {
    savePatch({ day_of_week: Number(e.target.value) })
  })

  panel.querySelector('[data-field="start_minutes"]').addEventListener('change', (e) => {
    if (!e.target.value) return
    const start = toMinutes(e.target.value)
    let end = selectedBlock.end_minutes
    if (end <= start) end = Math.min(24 * 60, start + 30)
    if (end <= start) return
    savePatch({ start_minutes: start, end_minutes: end })
  })

  panel.querySelector('[data-field="end_minutes"]').addEventListener('change', (e) => {
    if (!e.target.value) return
    const end = toMinutes(e.target.value)
    let start = selectedBlock.start_minutes
    if (end <= start) start = Math.max(0, end - 30)
    if (end <= start) return
    savePatch({ start_minutes: start, end_minutes: end })
  })

  panel.querySelector('[data-action="delete"]').addEventListener('click', async () => {
    state.error = ''
    try {
      await deleteTimetableBlock(selectedBlock.id)
      state.blocks = state.blocks.filter((b) => b.id !== selectedBlock.id)
      state.selectedId = null
      draw(body, state)
    } catch (err) {
      state.error = 'Errore: ' + err.message
      draw(body, state)
    }
  })

  panel.querySelector('[data-action="close"]').addEventListener('click', () => {
    state.selectedId = null
    draw(body, state)
  })
}
