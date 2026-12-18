import {
  listDailyActivities,
  addDailyActivity,
  updateDailyActivity,
  deleteDailyActivity,
  listDailyActivityLogs,
  setDailyActivityLog,
} from '../../services/database.js'
import {
  DOW_SHORT,
  ALL_DAYS,
  todayISO,
  shiftISO,
  normalizeDays,
  isActivityScheduledOn,
  formatDaysSummary,
  buildLogMap,
  isLogDone,
  activityStreak,
  completionRate,
} from '../../utils/daily.js'
import { MESI } from '../../utils/dates.js'
import { esc } from '../../utils/html.js'
import { askConfirm } from '../../utils/confirm.js'

const WEEKDAYS_IT = ['domenica', 'lunedì', 'martedì', 'mercoledì', 'giovedì', 'venerdì', 'sabato']

function formatDateLong(iso) {
  const [y, m, d] = iso.split('-').map(Number)
  const dt = new Date(y, m - 1, d, 12, 0, 0)
  return `${WEEKDAYS_IT[dt.getDay()]} ${d} ${MESI[m - 1].toLowerCase()} ${y}`
}

function dayPillsHTML(selectedDays, inputName = 'days') {
  const active = new Set(normalizeDays(selectedDays))
  return `
    <div class="da-days-picker">
      ${DOW_SHORT.map(
        (lbl, idx) => `
        <label class="da-day-pill">
          <input type="checkbox" name="${esc(inputName)}" value="${idx}" ${active.has(idx) ? 'checked' : ''} />
          <span>${lbl}</span>
        </label>
      `
      ).join('')}
    </div>
  `
}

function readSelectedDays(form, inputName = 'days') {
  const checked = [...form.querySelectorAll(`input[name="${inputName}"]:checked`)].map((x) =>
    Number(x.value)
  )
  return checked.length ? checked : [...ALL_DAYS]
}

function applyDayPreset(form, preset, inputName = 'days') {
  const target =
    preset === 'weekdays'
      ? new Set([0, 1, 2, 3, 4])
      : preset === 'weekend'
        ? new Set([5, 6])
        : new Set(ALL_DAYS)
  form.querySelectorAll(`input[name="${inputName}"]`).forEach((cb) => {
    cb.checked = target.has(Number(cb.value))
  })
}

export async function renderDailyActivities(root) {
  root.innerHTML = `
    <main class="da-page">
      <div class="bento-grid">
        <section class="card bento-hero">
          <div class="bento-hero-inner">
            <div class="bento-hero-left">
              <div class="bento-date-badge st-hero-badge">Attività giornaliere</div>
              <div class="bento-hero-sub">
                <span id="da-status" class="muted">Caricamento…</span>
                <a href="#statistiche" class="home-ov-link">Statistiche ›</a>
              </div>
            </div>
            <div class="pill stats" id="da-stats" hidden></div>
          </div>
        </section>
        <div id="da-body"></div>
      </div>
    </main>
  `

  const status = root.querySelector('#da-status')
  const body = root.querySelector('#da-body')

  try {
    const state = {
      selectedDate: todayISO(),
      activities: [],
      logs: [],
      logMap: new Map(),
      showUnscheduled: false,
      editingId: null,
      error: '',
    }
    await reload(state)
    updateStatus(status, state)
    draw(status, body, state)
  } catch (err) {
    const msg = err.message || String(err)
    status.textContent = 'Errore: ' + msg
    if (/daily_activit/i.test(msg)) {
      body.innerHTML = `
        <section class="card">
          <p class="muted">Tabella <code>daily_activities</code> non ancora creata su Supabase. Esegui lo script <code>supabase/daily_activities.sql</code> nell’SQL Editor di Supabase e ricarica la pagina.</p>
        </section>
      `
    }
  }
}

async function reload(state) {
  const [activities, logs] = await Promise.all([
    listDailyActivities(),
    listDailyActivityLogs(),
  ])
  state.activities = activities
  state.logs = logs
  state.logMap = buildLogMap(logs)
}

function updateStatus(status, state) {
  const today = todayISO()
  const scheduledToday = state.activities.filter((a) => isActivityScheduledOn(a, today))
  const doneToday = scheduledToday.filter((a) => isLogDone(state.logMap, a.id, today)).length
  const active = state.activities.filter((a) => a.is_active !== false)
  const paused = state.activities.length - active.length
  status.textContent = state.activities.length
    ? `${active.length} attive${paused ? ` · ${paused} in pausa` : ''}`
    : 'Nessuna attività: creane una qui sotto'

  const stats = status.closest('.da-page')?.querySelector('#da-stats')
  if (!stats) return
  stats.hidden = !state.activities.length
  if (stats.hidden) return
  const week = completionRate(state.activities, state.logMap, today, 7)
  const bestStreak = Math.max(0, ...active.map((a) => activityStreak(a, state.logMap, today)))
  stats.innerHTML = `
    <span><strong>${doneToday}/${scheduledToday.length}</strong> oggi</span>
    <span><strong>${week == null ? '—' : week + '%'}</strong> ultimi 7 giorni</span>
    <span><strong>${bestStreak}</strong> serie migliore</span>
  `
}

function streakBadge(act, state) {
  const n = activityStreak(act, state.logMap, todayISO())
  return n >= 2 ? `<span class="badge da-streak" title="Giorni previsti completati di fila">${n} di fila</span>` : ''
}

function draw(status, body, state) {
  const iso = state.selectedDate
  const today = todayISO()
  const isToday = iso === today

  const activeActivities = state.activities.filter((a) => a.is_active !== false)
  const scheduled = activeActivities.filter((a) => isActivityScheduledOn(a, iso))
  const unscheduled = activeActivities.filter((a) => !isActivityScheduledOn(a, iso))
  const extraDone = state.activities.filter(
    (a) => !isActivityScheduledOn(a, iso) && isLogDone(state.logMap, a.id, iso)
  )

  const checklist = state.showUnscheduled
    ? [...scheduled, ...unscheduled, ...extraDone.filter((a) => a.is_active === false)]
    : [...scheduled, ...extraDone]

  const doneScheduled = scheduled.filter((a) => isLogDone(state.logMap, a.id, iso)).length
  const pct = scheduled.length ? Math.round((doneScheduled / scheduled.length) * 100) : 0

  body.innerHTML = `
    ${state.error ? `<p class="muted tt-err">${esc(state.error)}</p>` : ''}
    <div class="bento-main-split">
    <div class="bento-col">
    <section class="card">
      <div class="da-date-bar">
        <div class="da-date-nav">
          <button type="button" class="ghost day-mini-btn" id="da-prev-day" aria-label="Giorno precedente">‹</button>
          <input type="date" id="da-date" value="${esc(iso)}" aria-label="Seleziona giorno" />
          <button type="button" class="ghost day-mini-btn" id="da-next-day" aria-label="Giorno successivo">›</button>
          ${!isToday ? '<button type="button" class="ghost day-mini-btn" id="da-today">Oggi</button>' : ''}
        </div>
      </div>

      <div class="da-day-head">
        <h2>${isToday ? 'Oggi · ' : ''}${esc(formatDateLong(iso))}</h2>
        <span class="badge">${doneScheduled}/${scheduled.length} previste</span>
      </div>

      ${
        scheduled.length
          ? `<div class="pr">
              <div class="pb"><i style="width:${pct}%;background:#6fd49b"></i></div>
              <span>${pct}%</span>
            </div>`
          : ''
      }

      ${
        checklist.length
          ? `<ul class="da-checklist">
              ${checklist
                .map((act) => {
                  const checked = isLogDone(state.logMap, act.id, iso)
                  const isSched = isActivityScheduledOn(act, iso)
                  return `
                    <li class="da-item${checked ? ' done' : ''}" style="--c:${esc(act.color || '#7fd6a0')}">
                      <label class="da-item-label">
                        <input type="checkbox" data-da-toggle="${act.id}" ${checked ? 'checked' : ''} />
                        <span class="dot" style="background:${esc(act.color || '#7fd6a0')}"></span>
                        <span class="da-item-title">${esc(act.title)}</span>
                      </label>
                      ${!isSched ? '<span class="badge">Fuori programma</span>' : ''}
                      ${isToday ? streakBadge(act, state) : ''}
                      <span class="muted da-days-badge">${esc(formatDaysSummary(act.days_of_week))}</span>
                    </li>
                  `
                })
                .join('')}
            </ul>`
          : '<p class="muted">Nessuna attività prevista per questo giorno. Aggiungine una qui sotto!</p>'
      }

      ${
        unscheduled.length
          ? `<label class="da-show-extra">
              <input type="checkbox" id="da-show-unscheduled" ${state.showUnscheduled ? 'checked' : ''} />
              <span class="muted">Mostra anche attività non previste oggi (${unscheduled.length})</span>
            </label>`
          : ''
      }
    </section>
    </div>

    <div class="bento-col">
    <section class="card">
      <h2>Nuova attività</h2>
      <form id="da-add-form" class="stack">
        <div class="row">
          <input type="color" name="color" value="#7fd6a0" class="da-color-inp" aria-label="Colore" title="Colore" />
          <input type="text" name="title" placeholder="Es. Lavaggio piatti, Palestra, Corsa mattutina" required aria-label="Nome attività" />
          <button type="submit">Aggiungi</button>
        </div>
        <div class="da-days-row">
          <span class="muted da-days-lbl">Giorni:</span>
          ${dayPillsHTML(ALL_DAYS, 'days')}
          <div class="da-presets">
            <button type="button" class="ghost day-mini-btn" data-preset="all">Tutti</button>
            <button type="button" class="ghost day-mini-btn" data-preset="weekdays">Lun–Ven</button>
            <button type="button" class="ghost day-mini-btn" data-preset="weekend">Weekend</button>
          </div>
        </div>
      </form>
    </section>

    <section class="card">
      <h2>Gestisci attività (${state.activities.length})</h2>
      ${
        state.activities.length
          ? `<div class="stack">
              ${state.activities
                .map((act, idx) => {
                  const isEditing = state.editingId === act.id
                  if (isEditing) {
                    return `
                      <form class="da-manage-card da-edit-form stack" data-da-edit-form="${act.id}" style="--c:${esc(act.color || '#7fd6a0')}">
                        <div class="row">
                          <input type="color" name="color" value="${esc(act.color || '#7fd6a0')}" class="da-color-inp" aria-label="Colore" />
                          <input type="text" name="title" value="${esc(act.title)}" required aria-label="Nome attività" />
                        </div>
                        <div class="da-days-row">
                          <span class="muted da-days-lbl">Giorni:</span>
                          ${dayPillsHTML(act.days_of_week, 'edit_days')}
                          <div class="da-presets">
                            <button type="button" class="ghost day-mini-btn" data-edit-preset="all">Tutti</button>
                            <button type="button" class="ghost day-mini-btn" data-edit-preset="weekdays">Lun–Ven</button>
                            <button type="button" class="ghost day-mini-btn" data-edit-preset="weekend">Weekend</button>
                          </div>
                        </div>
                        <div class="row">
                          <button type="submit">Salva</button>
                          <button type="button" class="ghost" data-da-cancel-edit>Annulla</button>
                        </div>
                      </form>
                    `
                  }
                  return `
                    <div class="da-manage-row${act.is_active === false ? ' paused' : ''}" style="--c:${esc(act.color || '#7fd6a0')}">
                      <span class="dot" style="background:${esc(act.color || '#7fd6a0')}"></span>
                      <div class="da-manage-info">
                        <strong>${esc(act.title)}</strong>
                        <span class="muted">${esc(formatDaysSummary(act.days_of_week))}${act.is_active === false ? ' · In pausa' : ''}</span>
                      </div>
                      ${streakBadge(act, state)}
                      <div class="da-manage-actions">
                        <button type="button" class="ghost day-mini-btn" data-da-move="${act.id}" data-dir="-1" ${idx === 0 ? 'disabled' : ''} aria-label="Sposta su">↑</button>
                        <button type="button" class="ghost day-mini-btn" data-da-move="${act.id}" data-dir="1" ${idx === state.activities.length - 1 ? 'disabled' : ''} aria-label="Sposta giù">↓</button>
                        <button type="button" class="ghost day-mini-btn" data-da-active="${act.id}" data-val="${act.is_active === false ? '1' : '0'}">${act.is_active === false ? 'Riattiva' : 'Pausa'}</button>
                        <button type="button" class="ghost day-mini-btn" data-da-edit="${act.id}" aria-label="Modifica">✎</button>
                        <button type="button" class="ghost day-mini-btn sub-danger-btn" data-da-del="${act.id}" aria-label="Elimina">✕</button>
                      </div>
                    </div>
                  `
                })
                .join('')}
            </div>`
          : '<p class="muted">Nessuna attività configurata finora.</p>'
      }
    </section>
    </div>
    </div>
  `

  body.querySelector('#da-prev-day').addEventListener('click', () => {
    state.selectedDate = shiftISO(state.selectedDate, -1)
    draw(status, body, state)
  })
  body.querySelector('#da-next-day').addEventListener('click', () => {
    state.selectedDate = shiftISO(state.selectedDate, 1)
    draw(status, body, state)
  })
  body.querySelector('#da-today')?.addEventListener('click', () => {
    state.selectedDate = todayISO()
    draw(status, body, state)
  })
  body.querySelector('#da-date').addEventListener('change', (e) => {
    if (!e.target.value) return
    state.selectedDate = e.target.value
    draw(status, body, state)
  })

  body.querySelector('#da-show-unscheduled')?.addEventListener('change', (e) => {
    state.showUnscheduled = e.target.checked
    draw(status, body, state)
  })

  body.querySelectorAll('[data-da-toggle]').forEach((cb) =>
    cb.addEventListener('change', async () => {
      state.error = ''
      try {
        await setDailyActivityLog(cb.dataset.daToggle, state.selectedDate, cb.checked)
        await reload(state)
        updateStatus(status, state)
        draw(status, body, state)
      } catch (err) {
        state.error = 'Errore: ' + err.message
        draw(status, body, state)
      }
    })
  )

  const addForm = body.querySelector('#da-add-form')
  addForm.querySelectorAll('[data-preset]').forEach((btn) =>
    btn.addEventListener('click', () => applyDayPreset(addForm, btn.dataset.preset, 'days'))
  )
  addForm.addEventListener('submit', async (e) => {
    e.preventDefault()
    const title = addForm.elements.title.value.trim()
    if (!title) return
    state.error = ''
    try {
      await addDailyActivity({
        title,
        color: addForm.elements.color.value || '#7fd6a0',
        days_of_week: readSelectedDays(addForm, 'days'),
        position: state.activities.length,
      })
      await reload(state)
      updateStatus(status, state)
      draw(status, body, state)
    } catch (err) {
      state.error = 'Errore: ' + err.message
      draw(status, body, state)
    }
  })

  body.querySelectorAll('[data-da-edit]').forEach((btn) =>
    btn.addEventListener('click', () => {
      state.editingId = btn.dataset.daEdit
      draw(status, body, state)
      body.querySelector('[data-da-edit-form] input[name="title"]')?.focus()
    })
  )

  body.querySelector('[data-da-cancel-edit]')?.addEventListener('click', () => {
    state.editingId = null
    draw(status, body, state)
  })

  const editForm = body.querySelector('[data-da-edit-form]')
  if (editForm) {
    editForm.querySelectorAll('[data-edit-preset]').forEach((btn) =>
      btn.addEventListener('click', () =>
        applyDayPreset(editForm, btn.dataset.editPreset, 'edit_days')
      )
    )
    editForm.addEventListener('submit', async (e) => {
      e.preventDefault()
      const id = editForm.dataset.daEditForm
      const title = editForm.elements.title.value.trim()
      if (!title) return
      state.error = ''
      try {
        await updateDailyActivity(id, {
          title,
          color: editForm.elements.color.value || '#7fd6a0',
          days_of_week: readSelectedDays(editForm, 'edit_days'),
        })
        state.editingId = null
        await reload(state)
        updateStatus(status, state)
        draw(status, body, state)
      } catch (err) {
        state.error = 'Errore: ' + err.message
        draw(status, body, state)
      }
    })
  }

  body.querySelectorAll('[data-da-active]').forEach((btn) =>
    btn.addEventListener('click', async () => {
      state.error = ''
      try {
        await updateDailyActivity(btn.dataset.daActive, { is_active: btn.dataset.val === '1' })
        await reload(state)
        updateStatus(status, state)
        draw(status, body, state)
      } catch (err) {
        state.error = 'Errore: ' + err.message
        draw(status, body, state)
      }
    })
  )

  body.querySelectorAll('[data-da-move]').forEach((btn) =>
    btn.addEventListener('click', async () => {
      const id = btn.dataset.daMove
      const dir = Number(btn.dataset.dir)
      const idx = state.activities.findIndex((a) => a.id === id)
      const targetIdx = idx + dir
      if (idx < 0 || targetIdx < 0 || targetIdx >= state.activities.length) return
      const reordered = [...state.activities]
      const [moved] = reordered.splice(idx, 1)
      reordered.splice(targetIdx, 0, moved)
      state.error = ''
      try {
        await Promise.all(
          reordered.map((a, i) =>
            a.position !== i ? updateDailyActivity(a.id, { position: i }) : null
          )
        )
        await reload(state)
        draw(status, body, state)
      } catch (err) {
        state.error = 'Errore: ' + err.message
        draw(status, body, state)
      }
    })
  )

  body.querySelectorAll('[data-da-del]').forEach((btn) =>
    btn.addEventListener('click', async () => {
      if (!await askConfirm('Eliminare questa attività giornaliera e tutto il suo storico?')) return
      state.error = ''
      try {
        await deleteDailyActivity(btn.dataset.daDel)
        await reload(state)
        updateStatus(status, state)
        draw(status, body, state)
      } catch (err) {
        state.error = 'Errore: ' + err.message
        draw(status, body, state)
      }
    })
  )
}
