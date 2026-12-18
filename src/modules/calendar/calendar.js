import { MESI, monthGrid, toISO } from '../../utils/dates.js'
import { esc } from '../../utils/html.js'
import {
  PERIOD_TYPES,
  PERIOD_STYLES,
  PERIOD_COLORS,
  MAX_REPEAT_DAYS,
  periodType,
  periodSiblings,
  defaultLook,
  periodDays,
  repeatStarts,
  savePeriod,
  deletePeriod,
  removeDay,
} from './periods.js'
import { showAlert } from '../../utils/confirm.js'

const DRAFT_ID = 'draft'
const OUTLINE_OUT = 3 // distanza del contorno dalle celle
const OUTLINE_STEP = 3 // rientro di ogni contorno sovrapposto a un altro
const CELL_RADIUS = 10

const hasOutline = (p) => p.style === 'outline' || p.style === 'both'
const hasFill = (p) => p.style === 'fill' || p.style === 'both'

const DOTS = {
  session: { label: 'Sessioni di studio', color: '#4f8cff' },
  review: { label: 'Ripassi', color: '#e0a0dc' },
  task: { label: 'Scadenze', color: '#ffa545' },
  lesson: { label: 'Lezioni', color: '#7fd6a0' },
  note: { label: 'Annotazioni', color: '#ffd23f' },
}

function shortDate(iso) {
  const [, m, d] = iso.split('-').map(Number)
  return `${d} ${MESI[m - 1].slice(0, 3).toLowerCase()}`
}

function rangeLabel(start, end) {
  const n = periodDays(start, end)
  return n === 1 ? shortDate(start) : `${shortDate(start)} → ${shortDate(end)} · ${n} giorni`
}

function ordered(a, b) {
  return a <= b ? { start: a, end: b } : { start: b, end: a }
}

// Profondità dei contorni: i periodi più lunghi restano fuori, quelli sovrapposti rientrano
function outlineLevels(periods) {
  const sorted = [...periods].sort(
    (a, b) => periodDays(b.start_date, b.end_date) - periodDays(a.start_date, a.end_date)
  )
  const levels = new Map()
  for (const p of sorted) {
    const taken = [...levels]
      .filter(([o]) => o.start_date <= p.end_date && o.end_date >= p.start_date)
      .map(([, level]) => level)
    let level = 0
    while (taken.includes(level)) level++
    levels.set(p, level)
  }
  return levels
}

// Scritte di una settimana: strisce ed esami, più il nome dei periodi a contorno o sfondo dove iniziano
function weekBars(days, firstISO) {
  const bars = []
  const byId = new Map()
  days.forEach((day, col) => {
    for (const p of day?.periods || []) {
      const nameHere = day?.iso === p.start_date || day?.iso === firstISO
      if (p.style !== 'bar' && !byId.has(p.id) && !nameHere) continue
      if (byId.has(p.id)) {
        byId.get(p.id).to = col
        continue
      }
      const bar = { id: p.id, title: p.title, color: p.color, name: p.style !== 'bar', from: col, to: col, start: p.start_date, end: p.end_date }
      byId.set(p.id, bar)
      bars.push(bar)
    }
  })
  bars.sort((a, b) => b.to - b.from - (a.to - a.from) || a.from - b.from)
  days.forEach((day, col) => {
    for (const ex of day?.meta.exams || []) {
      bars.push({ exam: true, title: ex.examTitle, color: '#ff5a5f', from: col, to: col, start: day.iso, end: day.iso })
    }
  })

  const lanes = []
  for (const bar of bars) {
    let lane = lanes.findIndex((used) => used.every((b) => bar.to < b.from || bar.from > b.to))
    if (lane < 0) lane = lanes.push([]) - 1
    lanes[lane].push(bar)
    bar.lane = lane
  }
  return { bars, lanes: lanes.length }
}

export function renderCalendar(
  container,
  { initialDate, getDayMeta, getPeriods, onSelect, onChange }
) {
  const now = new Date()
  const todayISO = toISO(now.getFullYear(), now.getMonth(), now.getDate())
  let selected = initialDate || todayISO
  let [year, month] = selected.split('-').map(Number)
  month--

  let draft = null // periodo aperto nel riquadro di modifica
  let anchor = null // primo giorno cliccato, in attesa dell'ultimo
  let drag = null // trascinamento in corso: { from, to, moved }
  let undo = null // ultima rimozione annullabile: { text, run }
  let dragged = false // ignora il clic che chiude un trascinamento

  container.innerHTML = `
    <div class="cal-head">
      <div class="cal-nav">
        <button type="button" class="icon-btn" data-nav="-1" aria-label="Mese precedente">‹</button>
        <strong class="cal-title"></strong>
        <button type="button" class="icon-btn" data-nav="1" aria-label="Mese successivo">›</button>
        <button type="button" class="ghost cal-head-btn" data-today>Oggi</button>
      </div>
      <button type="button" class="ghost cal-head-btn" data-new-period>+ Segna giorni</button>
    </div>
    <div class="cal-editor"></div>
    <div class="cal-dow-row">
      ${['lun', 'mar', 'mer', 'gio', 'ven', 'sab', 'dom'].map((l) => `<div class="cal-dow">${l}</div>`).join('')}
    </div>
    <div class="cal-grid">
      <div class="cal-weeks"></div>
      <svg class="cal-outlines" aria-hidden="true"></svg>
    </div>
    <div class="cal-day-periods"></div>
    <div class="cal-legend">
      ${Object.values(DOTS).map((d) => `<span><i style="background:${d.color}"></i>${d.label}</span>`).join('')}
      <span class="cal-tip">Trascina sui giorni per segnarli. Clicca un giorno segnato per toglierlo o modificarlo.</span>
    </div>
  `
  const weeksEl = container.querySelector('.cal-weeks')
  const outlinesEl = container.querySelector('.cal-outlines')
  const editorEl = container.querySelector('.cal-editor')
  const dayPeriodsEl = container.querySelector('.cal-day-periods')

  function dayDots(meta) {
    const dots = []
    if (meta.plannedSessions.length) dots.push(DOTS.session)
    if (meta.reviews.length) {
      const late = meta.reviews.some((r) => r.due_date < todayISO && r.status === 'pending')
      dots.push(late ? { label: 'Ripasso in ritardo', color: '#ff3b30' } : DOTS.review)
    }
    if (meta.tasks.length) dots.push(DOTS.task)
    if (meta.lessons.length && !meta.isHoliday) dots.push(DOTS.lesson)
    if (meta.annotations.length) dots.push(DOTS.note)
    return dots.map((d) => `<i style="background:${d.color}" title="${esc(d.label)}"></i>`).join('')
  }

  function cellHTML(day) {
    if (!day) return '<div class="cal-cell empty"></div>'
    const cls = ['cal-cell']
    if (day.iso === todayISO) cls.push('today')
    if (day.iso === selected) cls.push('selected')
    // Con più sfondi sullo stesso giorno vince il periodo più breve
    const filled = day.periods
      .filter(hasFill)
      .sort((a, b) => periodDays(a.start_date, a.end_date) - periodDays(b.start_date, b.end_date))[0]
    if (filled) cls.push('filled')
    return `
      <button type="button" class="${cls.join(' ')}" data-date="${day.iso}"${filled ? ` style="--c:${esc(filled.color)}"` : ''}>
        <span class="cal-num">${Number(day.iso.slice(8))}</span>
        <span class="cal-dots">${dayDots(day.meta)}</span>
      </button>`
  }

  function barHTML(bar, days) {
    const cls = ['cal-bar']
    if (bar.start === days[bar.from].iso) cls.push('starts')
    if (bar.end === days[bar.to].iso) cls.push('ends')
    if (bar.exam) cls.push('exam')
    if (bar.name) cls.push('name')
    const style = `--c:${esc(bar.color)}; grid-column:${bar.from + 1} / ${bar.to + 2}; grid-row:${bar.lane + 1}`
    if (bar.exam) return `<span class="${cls.join(' ')}" style="${style}">${esc(bar.title)}</span>`
    return `<button type="button" class="${cls.join(' ')}" style="${style}" data-bar="${esc(bar.id)}" title="${esc(bar.title)} (${esc(rangeLabel(bar.start, bar.end))})">${esc(bar.title)}</button>`
  }

  // Periodi salvati, con quello in modifica al posto della sua versione salvata
  function shownPeriods() {
    const saved = getPeriods()
    if (!draft) return saved
    const preview = {
      ...draft,
      id: DRAFT_ID,
      title: draft.title.trim() || periodType(draft.type).label,
      start_date: draft.start,
      end_date: draft.end,
    }
    return [...saved.filter((p) => p.id !== draft.id), preview]
  }

  function drawWeeks() {
    container.querySelector('.cal-title').textContent = `${MESI[month]} ${year}`
    container.querySelector('[data-today]').hidden = year === now.getFullYear() && month === now.getMonth()

    const periods = shownPeriods()
    const firstISO = toISO(year, month, 1)
    const days = monthGrid(year, month).map((d) => {
      if (d === null) return null
      const iso = toISO(year, month, d)
      return {
        iso,
        meta: getDayMeta(iso),
        periods: periods.filter((p) => p.start_date <= iso && p.end_date >= iso),
      }
    })
    let html = ''
    for (let i = 0; i < days.length; i += 7) {
      const week = days.slice(i, i + 7)
      const { bars, lanes } = weekBars(week, firstISO)
      html += `
        <div class="cal-week" style="--lanes:${Math.max(lanes, 2)}">
          ${week.map(cellHTML).join('')}
          <div class="cal-bars">${bars.map((b) => barHTML(b, week)).join('')}</div>
        </div>`
    }
    weeksEl.innerHTML = html
    paintRange()
    paintOutlines()
    drawDayPeriods()
  }

  // Periodi del giorno selezionato, con le azioni rapide
  function drawDayPeriods() {
    const periods = draft ? [] : getPeriods().filter((p) => p.start_date <= selected && p.end_date >= selected)
    dayPeriodsEl.innerHTML = `
      ${periods
        .map(
          (p) => `
        <div class="cal-day-period" style="--c:${esc(p.color)}">
          <span><strong>${esc(p.title)}</strong> ${esc(rangeLabel(p.start_date, p.end_date))}</span>
          ${
            p.start_date === p.end_date
              ? ''
              : `<button type="button" class="ghost" data-remove-day="${esc(p.id)}">Togli solo il ${esc(shortDate(selected))}</button>`
          }
          <button type="button" class="ghost" data-remove="${esc(p.id)}">Togli${p.start_date === p.end_date ? '' : ' tutto'}</button>
          <button type="button" class="ghost" data-edit="${esc(p.id)}">Modifica</button>
        </div>`
        )
        .join('')}
      ${undo ? `<div class="cal-undo" role="status">${esc(undo.text)} <button type="button" class="ghost" data-undo>Annulla</button></div>` : ''}
    `
  }

  // Le rimozioni sono immediate: al posto della conferma si possono annullare
  async function removeWithUndo(text, action) {
    dayPeriodsEl.querySelectorAll('button').forEach((b) => (b.disabled = true))
    undo = null
    try {
      const run = await onChange(action)
      undo = { text, run }
    } catch (err) {
      showAlert('Errore: ' + err.message)
    }
    drawDayPeriods()
  }

  // Contorni disegnati sulle posizioni reali delle celle: un riquadro chiuso per ogni settimana
  function paintOutlines() {
    const base = weeksEl.getBoundingClientRect()
    if (!base.width) return
    const weeks = [...weeksEl.querySelectorAll('.cal-week')].map((week) =>
      [...week.querySelectorAll('[data-date]')].map((el) => ({ iso: el.dataset.date, rect: el.getBoundingClientRect() }))
    )
    const firstISO = weeks[0][0].iso
    const lastISO = weeks.at(-1).at(-1).iso
    const visible = shownPeriods().filter(
      (p) => hasOutline(p) && p.start_date <= lastISO && p.end_date >= firstISO
    )

    let html = ''
    for (const [p, level] of outlineLevels(visible)) {
      const out = OUTLINE_OUT - level * OUTLINE_STEP
      for (const week of weeks) {
        const cells = week.filter((c) => c.iso >= p.start_date && c.iso <= p.end_date)
        if (!cells.length) continue
        const [a, b] = [cells[0].rect, cells.at(-1).rect]
        const x = Math.round(a.left - base.left) - out
        const y = Math.round(a.top - base.top) - out
        const width = Math.round(b.right - base.left) + out - x
        const height = Math.round(a.bottom - base.top) + out - y
        html += `<rect x="${x}" y="${y}" width="${width}" height="${height}" rx="${CELL_RADIUS + out}" stroke="${esc(p.color)}"${p.id === DRAFT_ID ? ' class="draft"' : ''} />`
      }
    }
    outlinesEl.innerHTML = html
  }

  // Evidenzia i giorni scelti senza ridisegnare la griglia
  function paintRange() {
    const range = drag?.moved ? ordered(drag.from, drag.to) : draft
    weeksEl.style.setProperty('--range', draft?.color || PERIOD_TYPES[0].color)
    weeksEl.classList.toggle('picking', Boolean(draft))
    weeksEl.querySelectorAll('[data-date]').forEach((el) => {
      const iso = el.dataset.date
      el.classList.toggle('in-range', Boolean(range && iso >= range.start && iso <= range.end))
    })
  }

  function setRange(a, b) {
    Object.assign(draft, ordered(a, b))
    const form = editorEl.querySelector('form')
    form.elements.start.value = draft.start
    form.elements.end.value = draft.end
    syncEditor()
    drawWeeks()
  }

  function openEditor(next) {
    undo = null
    draft = {
      id: null,
      type: 'holiday',
      title: '',
      noteText: '',
      repeatUntil: '',
      applyAll: false,
      ...defaultLook('holiday', getPeriods()),
      ...next,
    }
    anchor = null
    drawEditor()
    drawWeeks()
  }

  function closeEditor() {
    draft = null
    anchor = null
    editorEl.innerHTML = ''
    drawWeeks()
  }

  function editPeriod(id) {
    const p = getPeriods().find((x) => x.id === id)
    if (!p) return
    openEditor({
      id: p.id,
      type: p.type,
      title: p.title,
      color: p.color,
      style: p.style,
      noteText: p.noteText,
      start: p.start_date,
      end: p.end_date,
    })
  }

  function drawEditor() {
    const saved = getPeriods().find((p) => p.id === draft.id)
    const siblings = saved ? periodSiblings(saved, getPeriods()).length : 0
    const marked = draft.id ? [] : getPeriods().filter((p) => p.end_date >= todayISO)
    editorEl.innerHTML = `
      <form class="cal-form">
        <div class="cal-form-row">
          <div class="cal-types" role="group" aria-label="Tipo">
            ${PERIOD_TYPES.map(
              (t) => `<button type="button" class="cal-type" data-type="${t.key}" style="--c:${t.color}">${t.label}</button>`
            ).join('')}
          </div>
          <input type="text" name="title" value="${esc(draft.title)}" aria-label="Nome" maxlength="80" />
          <button type="button" class="ghost cal-close" data-close aria-label="Chiudi">✕</button>
        </div>
        <div class="cal-form-row">
          <label>Dal <input type="date" name="start" value="${draft.start}" required /></label>
          <label>al <input type="date" name="end" value="${draft.end}" required /></label>
          ${
            draft.id
              ? ''
              : '<label class="cal-repeat">Ripeti ogni settimana fino al <input type="date" name="repeatUntil" /></label>'
          }
        </div>
        <div class="cal-form-row">
          <div class="cal-types" role="group" aria-label="Evidenziazione">
            ${PERIOD_STYLES.map(
              (st) => `<button type="button" class="cal-type" data-style="${st.key}"><i class="cal-sample ${st.key}"></i>${st.label}</button>`
            ).join('')}
          </div>
          <div class="cal-colors" role="group" aria-label="Colore">
            ${PERIOD_COLORS.map(
              (c) => `<button type="button" data-color="${c}" style="--c:${c}" aria-label="Colore ${c}"></button>`
            ).join('')}
            <input type="color" name="color" aria-label="Altro colore" title="Altro colore" />
          </div>
          ${
            siblings
              ? `<label><input type="checkbox" name="applyAll" /> Stesso aspetto per tutti i «${esc(saved.title)}» (${siblings + 1})</label>`
              : ''
          }
        </div>
        <div class="cal-form-row">
          <input type="text" name="noteText" value="${esc(draft.noteText)}" placeholder="Note (facoltative)" aria-label="Note" />
          ${draft.id ? '<button type="button" class="ghost cal-delete" data-delete>Elimina</button>' : ''}
          <button type="submit" class="cal-save"></button>
        </div>
        <p class="cal-form-msg" role="status"></p>
        ${
          marked.length
            ? `<details class="cal-marked">
                <summary>Già segnati da oggi in poi (${marked.length})</summary>
                <div>${marked
                  .map(
                    (p) =>
                      `<button type="button" class="cal-marked-item" data-edit="${esc(p.id)}" style="--c:${esc(p.color)}"><strong>${esc(p.title)}</strong> ${esc(rangeLabel(p.start_date, p.end_date))}</button>`
                  )
                  .join('')}</div>
              </details>`
            : ''
        }
      </form>
    `
    syncEditor()
  }

  // Allinea il riquadro al periodo in modifica, senza perdere ciò che si sta scrivendo
  function syncEditor() {
    const form = editorEl.querySelector('form')
    const type = periodType(draft.type)
    form.elements.title.placeholder = `Nome (${type.label})`
    form.querySelectorAll('[data-type]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.type === draft.type))
    form.style.setProperty('--c', draft.color)
    form.elements.color.value = draft.color
    form.querySelectorAll('[data-style]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.style === draft.style))
    form.querySelectorAll('[data-color]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.color === draft.color))

    const days = periodDays(draft.start, draft.end)
    const save = form.querySelector('.cal-save')
    if (draft.id) {
      save.textContent = 'Salva'
    } else {
      form.querySelector('.cal-repeat').hidden = days > MAX_REPEAT_DAYS
      const times = repeatStarts(draft.start, draft.end, draft.repeatUntil).length
      if (times > 1) save.textContent = `Segna ${times} settimane`
      else save.textContent = days === 1 ? 'Segna 1 giorno' : `Segna ${days} giorni`
    }

    const msg = form.querySelector('.cal-form-msg')
    msg.classList.remove('error')
    msg.textContent = anchor
      ? `Dal ${shortDate(anchor)}: ora clicca l'ultimo giorno.`
      : `${type.hint} Per scegliere le date trascina sui giorni, oppure clicca il primo e l'ultimo.`
  }

  async function runAction(action) {
    const form = editorEl.querySelector('form')
    const buttons = form.querySelectorAll('button')
    buttons.forEach((b) => (b.disabled = true))
    try {
      await action()
      closeEditor()
    } catch (err) {
      buttons.forEach((b) => (b.disabled = false))
      const msg = form.querySelector('.cal-form-msg')
      msg.classList.add('error')
      msg.textContent = 'Errore: ' + err.message
    }
  }

  // Le strisce coprono in parte i giorni: cerca la cella sotto il puntatore
  function dateAt(e) {
    const cell = document
      .elementsFromPoint(e.clientX, e.clientY)
      .find((el) => el.matches('.cal-cell[data-date]') && weeksEl.contains(el))
    return cell?.dataset.date || null
  }

  weeksEl.addEventListener('pointerdown', (e) => {
    dragged = false
    if (e.button !== 0 || e.pointerType !== 'mouse') return
    const from = dateAt(e)
    if (!from) return
    drag = { from, to: from, moved: false }

    const onMove = (ev) => {
      const iso = dateAt(ev)
      if (!iso || iso === drag.to) return
      drag.to = iso
      drag.moved = true
      paintRange()
    }
    const onEnd = (ev) => {
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerup', onEnd)
      window.removeEventListener('pointercancel', onEnd)
      const { to, moved } = drag
      drag = null
      if (!moved) return
      dragged = true
      if (ev.type === 'pointercancel' || (from === to && !draft)) {
        paintRange()
      } else if (draft) {
        anchor = null
        setRange(from, to)
      } else {
        openEditor(ordered(from, to))
      }
    }
    window.addEventListener('pointermove', onMove)
    window.addEventListener('pointerup', onEnd)
    window.addEventListener('pointercancel', onEnd)
  })

  weeksEl.addEventListener('click', (e) => {
    const skip = dragged && e.detail > 0
    dragged = false
    if (skip) return

    const bar = e.target.closest('[data-bar]')
    if (bar) {
      editPeriod(bar.dataset.bar)
      return
    }
    const iso = e.target.closest('[data-date]')?.dataset.date
    if (!iso) return
    if (draft) {
      const first = anchor
      anchor = first ? null : iso
      setRange(first || iso, iso)
      return
    }
    selected = iso
    undo = null
    drawWeeks()
    onSelect(selected)
  })

  dayPeriodsEl.addEventListener('click', async (e) => {
    const btn = e.target.closest('button')
    if (!btn) return
    if ('undo' in btn.dataset) {
      const { run } = undo
      undo = null
      btn.disabled = true
      try {
        await onChange(run)
      } catch (err) {
        showAlert('Errore: ' + err.message)
      }
      drawDayPeriods()
      return
    }
    const { remove, removeDay: removeDayId, edit } = btn.dataset
    if (edit) {
      editPeriod(edit)
      return
    }
    const p = getPeriods().find((x) => x.id === (remove || removeDayId))
    if (!p) return
    const day = selected
    if (remove) removeWithUndo(`«${p.title}» rimosso dal calendario.`, () => deletePeriod(p))
    else removeWithUndo(`${shortDate(day)} tolto da «${p.title}».`, () => removeDay(p, day))
  })

  container.querySelector('.cal-head').addEventListener('click', (e) => {
    if (e.target.closest('[data-new-period]')) {
      if (draft) closeEditor()
      else openEditor({ start: selected, end: selected })
      return
    }
    if (e.target.closest('[data-today]')) {
      year = now.getFullYear()
      month = now.getMonth()
      selected = todayISO
      drawWeeks()
      onSelect(selected)
      return
    }
    const nav = e.target.closest('[data-nav]')
    if (!nav) return
    const target = new Date(year, month + Number(nav.dataset.nav), 1)
    year = target.getFullYear()
    month = target.getMonth()
    drawWeeks()
  })

  editorEl.addEventListener('click', (e) => {
    const btn = e.target.closest('button')
    if (!btn || !draft) return
    if ('close' in btn.dataset) {
      closeEditor()
    } else if (btn.dataset.edit) {
      const p = getPeriods().find((x) => x.id === btn.dataset.edit)
      if (!p) return
      year = Number(p.start_date.slice(0, 4))
      month = Number(p.start_date.slice(5, 7)) - 1
      editPeriod(p.id)
    } else if (btn.dataset.type) {
      const next = periodType(btn.dataset.type)
      // L'aspetto segue il tipo, a meno che non sia stato scelto a mano
      const look = defaultLook(draft.type, getPeriods())
      if (draft.color === look.color && draft.style === look.style) {
        Object.assign(draft, defaultLook(next.key, getPeriods()))
      }
      draft.type = next.key
      syncEditor()
      drawWeeks()
    } else if (btn.dataset.color) {
      draft.color = btn.dataset.color
      syncEditor()
      drawWeeks()
    } else if (btn.dataset.style) {
      draft.style = btn.dataset.style
      syncEditor()
      drawWeeks()
    } else if ('delete' in btn.dataset) {
      const p = getPeriods().find((x) => x.id === draft.id)
      if (!p) return
      closeEditor()
      removeWithUndo(`«${p.title}» rimosso dal calendario.`, () => deletePeriod(p))
    }
  })

  editorEl.addEventListener('input', (e) => {
    const { name, value } = e.target
    if (name === 'noteText') draft.noteText = value
    if (name === 'title' || name === 'color') {
      draft[name] = value
      if (name === 'color') syncEditor()
      drawWeeks()
    }
  })

  // Le date si leggono a modifica conclusa: mentre si digita l'anno il valore è provvisorio
  editorEl.addEventListener('change', (e) => {
    const { name, value } = e.target
    if (name === 'applyAll') {
      draft.applyAll = e.target.checked
    } else if (name === 'repeatUntil') {
      draft.repeatUntil = value
      syncEditor()
    } else if (name === 'start' && value) {
      anchor = null
      setRange(value, value > draft.end ? value : draft.end)
    } else if (name === 'end' && value) {
      anchor = null
      setRange(value < draft.start ? value : draft.start, value)
    }
  })

  editorEl.addEventListener('submit', (e) => {
    e.preventDefault()
    const period = { ...draft }
    const saved = getPeriods().find((p) => p.id === draft.id)
    const siblings = saved && draft.applyAll ? periodSiblings(saved, getPeriods()) : []
    runAction(() => onChange(() => savePeriod(period, siblings)))
  })

  container.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && draft) closeEditor()
  })

  drawWeeks()
  new ResizeObserver(paintOutlines).observe(weeksEl)
  return { refresh: drawWeeks }
}
