import { MESI, monthGrid, toISO } from '../../utils/dates.js'

export function renderCalendar(container, { onSelect } = {}) {
  const now = new Date()
  const todayISO = toISO(now.getFullYear(), now.getMonth(), now.getDate())
  let year = now.getFullYear()
  let month = now.getMonth()
  let selected = todayISO

  function draw() {
    const cells = monthGrid(year, month)
    container.innerHTML = `
      <div class="cal-head">
        <button class="icon-btn" data-nav="-1" aria-label="Mese precedente">‹</button>
        <strong>${MESI[month]} ${year}</strong>
        <button class="icon-btn" data-nav="1" aria-label="Mese successivo">›</button>
      </div>
      <div class="cal-grid">
        ${['L', 'M', 'M', 'G', 'V', 'S', 'D'].map((l) => `<div class="cal-dow">${l}</div>`).join('')}
        ${cells
          .map((d) => {
            if (d === null) return '<div class="cal-cell empty"></div>'
            const iso = toISO(year, month, d)
            const cls = ['cal-cell']
            if (iso === todayISO) cls.push('today')
            if (iso === selected) cls.push('selected')
            return `<button class="${cls.join(' ')}" data-date="${iso}">${d}</button>`
          })
          .join('')}
      </div>
    `
  }

  container.onclick = (e) => {
    const nav = e.target.closest('[data-nav]')
    if (nav) {
      month += Number(nav.dataset.nav)
      if (month < 0) { month = 11; year-- }
      if (month > 11) { month = 0; year++ }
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
}