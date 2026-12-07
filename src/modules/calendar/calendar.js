import { MESI, monthGrid, toISO } from '../../utils/dates.js'
import { esc } from '../../utils/html.js'

const LEGEND = [
  { cls: 'exam', label: 'Esami', color: '#ff5a5f' },
  { cls: 'session', label: 'Sessioni', color: '#4f8cff' },
  { cls: 'review', label: 'Ripassi', color: '#e0a0dc' },
  { cls: 'task', label: 'Scadenze', color: '#ffa545' },
  { cls: 'lesson', label: 'Lezioni', color: '#7fd6a0' },
  { cls: 'note', label: 'Annotazioni', color: '#ffd23f' },
  { cls: 'holiday', label: 'Vacanza', color: '#8b909a' },
]

function formatShortIT(iso) {
  const [y, m, d] = iso.split('-').map(Number)
  return `${d} ${MESI[m - 1].slice(0, 3).toLowerCase()} ${y}`
}

function roundedLoopPath(corners, radius = 10) {
  if (corners.length < 3) return ''
  const n = corners.length
  const parts = []
  for (let i = 0; i < n; i++) {
    const p0 = corners[(i - 1 + n) % n]
    const p1 = corners[i]
    const p2 = corners[(i + 1) % n]
    const v1x = p1.x - p0.x
    const v1y = p1.y - p0.y
    const v2x = p2.x - p1.x
    const v2y = p2.y - p1.y
    const l1 = Math.hypot(v1x, v1y)
    const l2 = Math.hypot(v2x, v2y)
    if (!l1 || !l2) continue
    const r = Math.min(radius, l1 / 2, l2 / 2)
    const ax = p1.x - (v1x / l1) * r
    const ay = p1.y - (v1y / l1) * r
    const bx = p1.x + (v2x / l2) * r
    const by = p1.y + (v2y / l2) * r
    parts.push(i === 0 ? `M ${ax.toFixed(1)} ${ay.toFixed(1)}` : `L ${ax.toFixed(1)} ${ay.toFixed(1)}`)
    parts.push(`Q ${p1.x.toFixed(1)} ${p1.y.toFixed(1)} ${bx.toFixed(1)} ${by.toFixed(1)}`)
  }
  parts.push('Z')
  return parts.join(' ')
}

function buildContoursPath(dayEls, X, Y, R, predicate) {
  const H = Array.from({ length: R }, (_, r) =>
    Array.from({ length: 7 }, (_, c) => Boolean(dayEls[r * 7 + c] && predicate(dayEls[r * 7 + c])))
  )

  const edges = []
  for (let r = 0; r < R; r++) {
    for (let c = 0; c < 7; c++) {
      if (!H[r][c]) continue
      if (r === 0 || !H[r - 1][c]) edges.push({ x1: c, y1: r, x2: c + 1, y2: r, dx: 1, dy: 0 })
      if (c === 6 || !H[r][c + 1]) edges.push({ x1: c + 1, y1: r, x2: c + 1, y2: r + 1, dx: 0, dy: 1 })
      if (r === R - 1 || !H[r + 1][c]) edges.push({ x1: c + 1, y1: r + 1, x2: c, y2: r + 1, dx: -1, dy: 0 })
      if (c === 0 || !H[r][c - 1]) edges.push({ x1: c, y1: r + 1, x2: c, y2: r, dx: 0, dy: -1 })
    }
  }
  if (!edges.length) return ''

  const byStart = new Map()
  edges.forEach((e, idx) => {
    const k = `${e.x1},${e.y1}`
    if (!byStart.has(k)) byStart.set(k, [])
    byStart.get(k).push(idx)
  })

  const used = new Set()
  const paths = []

  for (let i = 0; i < edges.length; i++) {
    if (used.has(i)) continue
    const pts = []
    let curIdx = i
    while (!used.has(curIdx)) {
      used.add(curIdx)
      const e = edges[curIdx]
      pts.push({ gx: e.x1, gy: e.y1 })
      const candidates = (byStart.get(`${e.x2},${e.y2}`) || []).filter((idx) => !used.has(idx))
      if (!candidates.length) break
      if (candidates.length === 1) {
        curIdx = candidates[0]
      } else {
        const pref = [
          [-e.dy, e.dx],
          [e.dx, e.dy],
          [e.dy, -e.dx],
        ]
        curIdx = candidates[0]
        for (const [pdx, pdy] of pref) {
          const found = candidates.find((idx) => edges[idx].dx === pdx && edges[idx].dy === pdy)
          if (found != null) {
            curIdx = found
            break
          }
        }
      }
    }

    const corners = []
    for (let k = 0; k < pts.length; k++) {
      const prev = pts[(k - 1 + pts.length) % pts.length]
      const curr = pts[k]
      const next = pts[(k + 1) % pts.length]
      const dx1 = curr.gx - prev.gx
      const dy1 = curr.gy - prev.gy
      const dx2 = next.gx - curr.gx
      const dy2 = next.gy - curr.gy
      if (dx1 !== dx2 || dy1 !== dy2) {
        corners.push({ x: X[curr.gx], y: Y[curr.gy] })
      }
    }
    const d = roundedLoopPath(corners, 10)
    if (d) paths.push(d)
  }

  return paths.join(' ')
}

export function renderCalendar(
  container,
  { initialDate, getDayMeta, onSelect, onHolidayRange } = {}
) {
  const now = new Date()
  const todayISO = toISO(now.getFullYear(), now.getMonth(), now.getDate())
  let selected = initialDate || todayISO
  const [initY, initM] = selected.split('-').map(Number)
  let year = initY || now.getFullYear()
  let month = (initM || now.getMonth() + 1) - 1

  let rangeMode = false
  let rangeStart = null
  let hoverISO = null
  let resizeObs = null

  function paintHolidayContours() {
    const daysWrap = container.querySelector('.cal-days')
    const svg = container.querySelector('.cal-holiday-svg')
    if (!daysWrap || !svg) return

    const dayEls = Array.from(daysWrap.querySelectorAll('.cal-cell'))
    const R = Math.floor(dayEls.length / 7)
    if (!R || !dayEls[0] || dayEls[0].offsetWidth === 0) return

    const colLeft = Array.from({ length: 7 }, (_, c) => dayEls[c].offsetLeft)
    const colRight = Array.from({ length: 7 }, (_, c) => dayEls[c].offsetLeft + dayEls[c].offsetWidth)
    const rowTop = Array.from({ length: R }, (_, r) => dayEls[r * 7].offsetTop)
    const rowBottom = Array.from({ length: R }, (_, r) => dayEls[r * 7].offsetTop + dayEls[r * 7].offsetHeight)

    const padOut = 3
    const X = [colLeft[0] - padOut]
    for (let c = 1; c < 7; c++) X.push((colRight[c - 1] + colLeft[c]) / 2)
    X.push(colRight[6] + padOut)

    const Y = [rowTop[0] - padOut]
    for (let r = 1; r < R; r++) Y.push((rowBottom[r - 1] + rowTop[r]) / 2)
    Y.push(rowBottom[R - 1] + padOut)

    const w = daysWrap.clientWidth
    const h = daysWrap.clientHeight
    svg.setAttribute('viewBox', `0 0 ${w} ${h}`)

    const holidayPath = buildContoursPath(dayEls, X, Y, R, (el) => el.classList.contains('holiday'))
    const previewPath = buildContoursPath(dayEls, X, Y, R, (el) => el.classList.contains('holiday-preview'))

    svg.innerHTML = `
      ${
        holidayPath
          ? `<path d="${holidayPath}" fill="rgba(197, 201, 211, 0.14)" stroke="#c5c9d3" stroke-width="2" stroke-linejoin="round" fill-rule="evenodd" />`
          : ''
      }
      ${
        previewPath
          ? `<path d="${previewPath}" fill="rgba(197, 201, 211, 0.1)" stroke="#e6e9f0" stroke-width="2" stroke-dasharray="5 4" stroke-linejoin="round" fill-rule="evenodd" />`
          : ''
      }
    `
  }

  function updatePreviewCells() {
    const daysWrap = container.querySelector('.cal-days')
    if (!daysWrap) return
    const pStart = rangeMode && rangeStart ? (hoverISO && hoverISO < rangeStart ? hoverISO : rangeStart) : null
    const pEnd = rangeMode && rangeStart ? (hoverISO && hoverISO > rangeStart ? hoverISO : rangeStart) : null

    daysWrap.querySelectorAll('.cal-cell[data-date]').forEach((el) => {
      const iso = el.dataset.date
      const inPreview = Boolean(pStart && pEnd && iso >= pStart && iso <= pEnd)
      el.classList.toggle('holiday-preview', inPreview)
      el.classList.toggle('holiday-anchor', Boolean(rangeMode && rangeStart && iso === rangeStart))
    })
    paintHolidayContours()
  }

  function draw() {
    const cells = monthGrid(year, month)
    const isCurrentMonth = year === now.getFullYear() && month === now.getMonth()
    const pStart = rangeMode && rangeStart ? (hoverISO && hoverISO < rangeStart ? hoverISO : rangeStart) : null
    const pEnd = rangeMode && rangeStart ? (hoverISO && hoverISO > rangeStart ? hoverISO : rangeStart) : null

    container.innerHTML = `
      <div class="cal-head">
        <button type="button" class="icon-btn" data-nav="-1" aria-label="Mese precedente">‹</button>
        <div class="cal-title-wrap">
          <strong>${MESI[month]} ${year}</strong>
          ${!isCurrentMonth ? '<button type="button" class="ghost cal-today-btn" data-today>Oggi</button>' : ''}
          ${
            onHolidayRange
              ? `<button type="button" class="ghost cal-today-btn cal-hol-btn${rangeMode ? ' active' : ''}" data-hol-mode>${
                  rangeMode ? 'Annulla vacanza' : '+ Vacanza'
                }</button>`
              : ''
          }
        </div>
        <button type="button" class="icon-btn" data-nav="1" aria-label="Mese successivo">›</button>
      </div>
      ${
        rangeMode
          ? `<p class="cal-range-hint">
              ${
                rangeStart
                  ? `Inizio vacanza: <strong>${formatShortIT(rangeStart)}</strong> — clicca il giorno di fine (anche su un altro mese)`
                  : 'Clicca il primo giorno di vacanza sul calendario'
              }
            </p>`
          : ''
      }
      <div class="cal-dow-row">
        ${['L', 'M', 'M', 'G', 'V', 'S', 'D'].map((l) => `<div class="cal-dow">${l}</div>`).join('')}
      </div>
      <div class="cal-days${rangeMode ? ' range-mode' : ''}">
        <svg class="cal-holiday-svg" aria-hidden="true"></svg>
        ${cells
          .map((d) => {
            if (d === null) return '<div class="cal-cell empty"></div>'
            const iso = toISO(year, month, d)
            const meta = getDayMeta ? getDayMeta(iso) : {}
            const cls = ['cal-cell']
            if (iso === todayISO) cls.push('today')
            if (iso === selected) cls.push('selected')
            if (meta.isHoliday) cls.push('holiday')
            if (pStart && pEnd && iso >= pStart && iso <= pEnd) cls.push('holiday-preview')
            if (rangeMode && rangeStart && iso === rangeStart) cls.push('holiday-anchor')
            if (meta.exams?.length) cls.push('has-exam')

            const dots = []
            if (meta.exams?.length) dots.push({ color: '#ff5a5f', title: 'Esame' })
            if (meta.plannedSessions?.length) dots.push({ color: '#4f8cff', title: 'Sessione programmata' })
            if (meta.reviews?.length) {
              const hasOverdue = meta.reviews.some((r) => r.due_date < todayISO && r.status === 'pending')
              dots.push({ color: hasOverdue ? '#ff3b30' : '#e0a0dc', title: hasOverdue ? 'Ripasso in ritardo' : 'Ripasso' })
            }
            if (meta.tasks?.length) dots.push({ color: '#ffa545', title: 'Scadenza attività' })
            if (meta.lessons?.length && !meta.isHoliday) dots.push({ color: '#7fd6a0', title: 'Lezioni' })
            if (meta.annotations?.length) dots.push({ color: '#ffd23f', title: 'Annotazione' })
            if (meta.events?.length) dots.push({ color: '#5fd0d0', title: 'Impegno' })

            const examPill = meta.exams?.length
              ? `<span class="cal-exam-pill">${esc(meta.exams[0].examTitle)}</span>`
              : ''

            return `
              <button type="button" class="${cls.join(' ')}" data-date="${iso}">
                <span class="cal-num">${d}</span>
                ${examPill}
                ${
                  dots.length
                    ? `<span class="cal-dots">${dots
                        .map((dt) => `<i style="background:${dt.color}" title="${esc(dt.title)}"></i>`)
                        .join('')}</span>`
                    : ''
                }
              </button>
            `
          })
          .join('')}
      </div>
      <div class="cal-legend">
        ${LEGEND.map(
          (l) => `<span><i style="background:${l.color}"></i>${l.label}</span>`
        ).join('')}
      </div>
    `

    if (resizeObs) resizeObs.disconnect()
    const daysWrap = container.querySelector('.cal-days')
    if (daysWrap && typeof ResizeObserver !== 'undefined') {
      resizeObs = new ResizeObserver(() => paintHolidayContours())
      resizeObs.observe(daysWrap)
    }
    requestAnimationFrame(paintHolidayContours)
  }

  container.onmouseover = (e) => {
    if (!rangeMode || !rangeStart) return
    const cell = e.target.closest('[data-date]')
    const nextHover = cell ? cell.dataset.date : null
    if (nextHover !== hoverISO) {
      hoverISO = nextHover
      updatePreviewCells()
    }
  }

  container.onmouseleave = () => {
    if (!rangeMode || !rangeStart || !hoverISO) return
    hoverISO = null
    updatePreviewCells()
  }

  container.onclick = (e) => {
    const holBtn = e.target.closest('[data-hol-mode]')
    if (holBtn) {
      rangeMode = !rangeMode
      rangeStart = null
      hoverISO = null
      draw()
      return
    }
    const todayBtn = e.target.closest('[data-today]')
    if (todayBtn) {
      year = now.getFullYear()
      month = now.getMonth()
      selected = todayISO
      draw()
      onSelect?.(selected)
      return
    }
    const nav = e.target.closest('[data-nav]')
    if (nav) {
      month += Number(nav.dataset.nav)
      if (month < 0) {
        month = 11
        year--
      }
      if (month > 11) {
        month = 0
        year++
      }
      draw()
      return
    }
    const cell = e.target.closest('[data-date]')
    if (cell) {
      const iso = cell.dataset.date
      if (rangeMode) {
        if (!rangeStart) {
          rangeStart = iso
          hoverISO = iso
          draw()
        } else {
          const start = rangeStart <= iso ? rangeStart : iso
          const end = rangeStart <= iso ? iso : rangeStart
          rangeMode = false
          rangeStart = null
          hoverISO = null
          selected = start
          draw()
          onHolidayRange?.(start, end)
        }
        return
      }
      selected = iso
      draw()
      onSelect?.(selected)
    }
  }

  draw()
  return {
    refresh: draw,
    getSelected: () => selected,
    startHolidayRange: (startISO = null) => {
      rangeMode = true
      rangeStart = startISO
      hoverISO = startISO
      draw()
    },
  }
}
