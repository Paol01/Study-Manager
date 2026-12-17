import { MESI, monthGrid, toISO } from '../../utils/dates.js'
import { esc } from '../../utils/html.js'

const LEGEND = [
  { cls: 'exam', label: 'Esami', color: '#ff5a5f' },
  { cls: 'session', label: 'Sessioni', color: '#4f8cff' },
  { cls: 'review', label: 'Ripassi', color: '#e0a0dc' },
  { cls: 'task', label: 'Scadenze', color: '#ffa545' },
  { cls: 'lesson', label: 'Lezioni', color: '#7fd6a0' },
  { cls: 'note', label: 'Annotazioni', color: '#ffd23f' },
  { cls: 'period', label: 'Impegni / Periodi', color: '#5fd0d0' },
  { cls: 'holiday', label: 'Vacanza', color: '#c5c9d3' },
]

function formatShortIT(iso) {
  const [y, m, d] = iso.split('-').map(Number)
  return `${d} ${MESI[m - 1].slice(0, 3).toLowerCase()} ${y}`
}

function hexToRgba(hex, alpha) {
  const m = String(hex || '').trim().match(/^#([0-9a-f]{6})$/i)
  if (!m) return `rgba(197, 201, 211, ${alpha})`
  const n = parseInt(m[1], 16)
  const r = (n >> 16) & 255
  const g = (n >> 8) & 255
  const b = n & 255
  return `rgba(${r}, ${g}, ${b}, ${alpha})`
}

export function renderCalendar(
  container,
  { initialDate, getDayMeta, onSelect, onManagePeriods, onPeriodRange } = {}
) {
  const now = new Date()
  const todayISO = toISO(now.getFullYear(), now.getMonth(), now.getDate())
  let selected = initialDate || todayISO
  const [initY, initM] = selected.split('-').map(Number)
  let year = initY || now.getFullYear()
  let month = (initM || now.getMonth() + 1) - 1

  let rangeMode = false
  let rangeDraft = null
  let rangeStart = null
  let hoverISO = null
  let resizeObs = null
  let cellPeriods = new Map()

  function paintPeriodBars() {
    const daysWrap = container.querySelector('.cal-days')
    const svg = container.querySelector('.cal-holiday-svg')
    if (!daysWrap || !svg) return

    const dayEls = Array.from(daysWrap.querySelectorAll('.cal-cell'))
    const R = Math.floor(dayEls.length / 7)
    if (!R || !dayEls[0] || dayEls[0].offsetWidth === 0) return

    const w = daysWrap.clientWidth
    const h = daysWrap.clientHeight
    svg.setAttribute('viewBox', `0 0 ${w} ${h}`)

    const rects = []

    // Per ogni settimana (riga r) disegna un rettangolo orizzontale per ogni periodo contiguo
    for (let r = 0; r < R; r++) {
      const rowRuns = []
      const rowPeriods = new Map()
      for (let c = 0; c < 7; c++) {
        const el = dayEls[r * 7 + c]
        const iso = el?.dataset?.date
        if (!iso) continue
        for (const p of cellPeriods.get(iso) || []) {
          if (!rowPeriods.has(p.id)) rowPeriods.set(p.id, p)
        }
      }

      // Le vacanze sono solo uno sfondo tenue: vanno disegnate prima dei bordi degli altri periodi
      const ordered = [...rowPeriods.values()].sort(
        (a, b) => (b.kind === 'holiday') - (a.kind === 'holiday')
      )
      for (const p of ordered) {
        let c = 0
        while (c < 7) {
          const iso = dayEls[r * 7 + c]?.dataset?.date
          const hasP = Boolean(iso && (cellPeriods.get(iso) || []).some((x) => x.id === p.id))
          if (!hasP) {
            c++
            continue
          }
          const cStart = c
          while (c + 1 < 7) {
            const nextIso = dayEls[r * 7 + c + 1]?.dataset?.date
            const nextHas = Boolean(
              nextIso && (cellPeriods.get(nextIso) || []).some((x) => x.id === p.id)
            )
            if (!nextHas) break
            c++
          }
          const cEnd = c
          c++

          if (p.kind === 'holiday') {
            rowRuns.push({ p, cStart, cEnd, level: -1 })
            continue
          }

          // Calcola l'inset solo se questo tratto si sovrappone ad altri periodi già posizionati nella stessa riga
          let overlapLevel = 0
          for (const prev of rowRuns) {
            if (cStart <= prev.cEnd && cEnd >= prev.cStart && prev.level === overlapLevel) {
              overlapLevel++
            }
          }
          rowRuns.push({ p, cStart, cEnd, level: overlapLevel })
        }
      }

      for (const { p, cStart, cEnd, level } of rowRuns) {
        const firstEl = dayEls[r * 7 + cStart]
        const lastEl = dayEls[r * 7 + cEnd]
        const isHoliday = p.kind === 'holiday'
        const inset = Math.min(Math.max(level, 0), 2) * 2.5
        const pad = 2
        const rx = Math.max(6, 11 - inset)
        const x = firstEl.offsetLeft - pad + inset
        const y = firstEl.offsetTop - pad + inset
        const rw = lastEl.offsetLeft + lastEl.offsetWidth - firstEl.offsetLeft + pad * 2 - inset * 2
        const rh = firstEl.offsetHeight + pad * 2 - inset * 2

        const color = p.color || (p.kind === 'holiday' ? '#c5c9d3' : '#5fd0d0')
        rects.push(
          `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${rw.toFixed(1)}" height="${rh.toFixed(1)}" rx="${rx}" ${
            isHoliday
              ? `fill="${hexToRgba(color, 0.1)}"`
              : `fill="none" stroke="${esc(color)}" stroke-width="1.5" stroke-opacity="0.8"`
          } />`
        )
      }

      // Anteprima selezione intervallo per singola settimana
      let c = 0
      while (c < 7) {
        if (!dayEls[r * 7 + c]?.classList.contains('holiday-preview')) {
          c++
          continue
        }
        const cStart = c
        while (c + 1 < 7 && dayEls[r * 7 + c + 1]?.classList.contains('holiday-preview')) c++
        const cEnd = c
        c++

        const firstEl = dayEls[r * 7 + cStart]
        const lastEl = dayEls[r * 7 + cEnd]
        const pad = 2
        const x = firstEl.offsetLeft - pad
        const y = firstEl.offsetTop - pad
        const rw = lastEl.offsetLeft + lastEl.offsetWidth - firstEl.offsetLeft + pad * 2
        const rh = firstEl.offsetHeight + pad * 2
        const pColor = rangeDraft?.color || '#e6e9f0'

        rects.push(
          `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${rw.toFixed(1)}" height="${rh.toFixed(1)}" rx="11" fill="${hexToRgba(pColor, 0.08)}" stroke="${esc(pColor)}" stroke-width="2" stroke-dasharray="5 4" />`
        )
      }
    }

    svg.innerHTML = rects.join('')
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
    paintPeriodBars()
  }

  function draw() {
    const cells = monthGrid(year, month)
    const isCurrentMonth = year === now.getFullYear() && month === now.getMonth()
    const pStart = rangeMode && rangeStart ? (hoverISO && hoverISO < rangeStart ? hoverISO : rangeStart) : null
    const pEnd = rangeMode && rangeStart ? (hoverISO && hoverISO > rangeStart ? hoverISO : rangeStart) : null
    cellPeriods = new Map()

    container.innerHTML = `
      <div class="cal-head">
        <button type="button" class="icon-btn" data-nav="-1" aria-label="Mese precedente">‹</button>
        <div class="cal-title-wrap">
          <strong>${MESI[month]} ${year}</strong>
          ${!isCurrentMonth ? '<button type="button" class="ghost cal-today-btn" data-today>Oggi</button>' : ''}
        </div>
        <div class="cal-head-right">
          ${
            onManagePeriods
              ? '<button type="button" class="ghost cal-periods-btn" data-periods-btn title="Gestisci periodi e impegni">⚙</button>'
              : ''
          }
          <button type="button" class="icon-btn" data-nav="1" aria-label="Mese successivo">›</button>
        </div>
      </div>
      ${
        rangeMode
          ? `<div class="cal-range-hint">
              <span>
                ${
                  rangeStart
                    ? `Inizio <strong>${esc(rangeDraft?.title || 'Periodo')}</strong>: ${formatShortIT(rangeStart)} — clicca la data di fine`
                    : `Clicca la data di inizio per <strong>${esc(rangeDraft?.title || 'Periodo')}</strong>`
                }
              </span>
              <button type="button" class="ghost day-mini-btn" data-cancel-range>Annulla</button>
            </div>`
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
            const periods = meta.periods || []
            if (periods.length) cellPeriods.set(iso, periods)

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

            const examPill = meta.exams?.length
              ? `<span class="cal-exam-pill">${esc(meta.exams[0].examTitle)}</span>`
              : ''

            const periodTip = periods.length ? periods.map((p) => p.title).join(', ') : ''

            return `
              <button type="button" class="${cls.join(' ')}" data-date="${iso}"${periodTip ? ` title="${esc(periodTip)}"` : ''}>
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
      resizeObs = new ResizeObserver(() => paintPeriodBars())
      resizeObs.observe(daysWrap)
    }
    requestAnimationFrame(paintPeriodBars)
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
    const periodsBtn = e.target.closest('[data-periods-btn]')
    if (periodsBtn) {
      onManagePeriods?.()
      return
    }
    const cancelRange = e.target.closest('[data-cancel-range]')
    if (cancelRange) {
      rangeMode = false
      rangeDraft = null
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
          const draft = rangeDraft
          rangeMode = false
          rangeDraft = null
          rangeStart = null
          hoverISO = null
          selected = start
          draw()
          onPeriodRange?.(start, end, draft)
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
    startPeriodRange: (draft = null, startISO = null) => {
      rangeMode = true
      rangeDraft = draft
      rangeStart = startISO
      hoverISO = startISO
      draw()
    },
  }
}
