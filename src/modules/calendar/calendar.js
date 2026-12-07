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

export function renderCalendar(container, { initialDate, getDayMeta, onSelect } = {}) {
  const now = new Date()
  const todayISO = toISO(now.getFullYear(), now.getMonth(), now.getDate())
  let selected = initialDate || todayISO
  const [initY, initM] = selected.split('-').map(Number)
  let year = initY || now.getFullYear()
  let month = (initM || now.getMonth() + 1) - 1

  function draw() {
    const cells = monthGrid(year, month)
    const isCurrentMonth = year === now.getFullYear() && month === now.getMonth()

    container.innerHTML = `
      <div class="cal-head">
        <button type="button" class="icon-btn" data-nav="-1" aria-label="Mese precedente">‹</button>
        <div class="cal-title-wrap">
          <strong>${MESI[month]} ${year}</strong>
          ${!isCurrentMonth ? '<button type="button" class="ghost cal-today-btn" data-today>Oggi</button>' : ''}
        </div>
        <button type="button" class="icon-btn" data-nav="1" aria-label="Mese successivo">›</button>
      </div>
      <div class="cal-grid">
        ${['L', 'M', 'M', 'G', 'V', 'S', 'D'].map((l) => `<div class="cal-dow">${l}</div>`).join('')}
        ${cells
          .map((d) => {
            if (d === null) return '<div class="cal-cell empty"></div>'
            const iso = toISO(year, month, d)
            const meta = getDayMeta ? getDayMeta(iso) : {}
            const cls = ['cal-cell']
            if (iso === todayISO) cls.push('today')
            if (iso === selected) cls.push('selected')
            if (meta.isHoliday) cls.push('holiday')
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
  }

  container.onclick = (e) => {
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
      selected = cell.dataset.date
      draw()
      onSelect?.(selected)
    }
  }

  draw()
  return { refresh: draw, getSelected: () => selected }
}
