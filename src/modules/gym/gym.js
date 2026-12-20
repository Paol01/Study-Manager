import {
  listGymExercises,
  addGymExercise,
  updateGymExercise,
  deleteGymExercise,
  listGymSets,
  addGymSet,
  deleteGymSet,
} from '../../services/database.js'
import { todayISO, shiftISO } from '../../utils/daily.js'
import { MESI } from '../../utils/dates.js'
import { esc } from '../../utils/html.js'
import {
  MUSCLES,
  formatKg,
  workoutDates,
  setsOfDay,
  exerciseHistory,
  lastSetsBefore,
} from '../../utils/gym.js'
import { EXERCISE_GUIDES, REGION_LABELS, findGuide, guideRegions } from '../../utils/gym-guide.js'

const MUSCLES_KEY = 'sm-gym-muscles'
import { bodyMapSVG } from './body-map.js'
import { askConfirm } from '../../utils/confirm.js'

const WEEKDAYS_IT = ['domenica', 'lunedì', 'martedì', 'mercoledì', 'giovedì', 'venerdì', 'sabato']

function formatDateLong(iso) {
  const [y, m, d] = iso.split('-').map(Number)
  const dt = new Date(y, m - 1, d, 12, 0, 0)
  return `${WEEKDAYS_IT[dt.getDay()]} ${d} ${MESI[m - 1].toLowerCase()}`
}

function formatDateShort(iso) {
  const [, m, d] = iso.split('-').map(Number)
  return `${d} ${MESI[m - 1].slice(0, 3).toLowerCase()}`
}

function daysBetween(fromIso, toIso) {
  return Math.round((new Date(toIso + 'T12:00:00') - new Date(fromIso + 'T12:00:00')) / 86400000)
}

export async function renderGym(root) {
  root.innerHTML = `
    <main class="gym-page">
      <div class="bento-grid">
        <section class="card bento-hero">
          <div class="bento-hero-inner">
            <div class="bento-hero-left">
              <div class="bento-date-badge st-hero-badge">Palestra</div>
              <div class="bento-hero-sub">
                <span id="gym-status" class="muted">Caricamento…</span>
              </div>
            </div>
            <div class="pill stats" id="gym-stats" hidden></div>
          </div>
        </section>
        <div id="gym-body"></div>
      </div>
    </main>
  `

  const status = root.querySelector('#gym-status')
  const body = root.querySelector('#gym-body')

  try {
    const [exercises, sets] = await Promise.all([listGymExercises(), listGymSets()])
    const state = {
      exercises,
      sets,
      date: todayISO(),
      muscles: null,
      openGuides: new Set(),
      drafts: new Map(),
      chartExercise: '',
      metric: 'max',
      editingId: null,
      manageOpen: !exercises.length,
      error: '',
    }
    draw(status, body, state)
  } catch (err) {
    const msg = err.message || String(err)
    status.textContent = 'Errore: ' + msg
    if (/gym_/i.test(msg)) {
      body.innerHTML = `
        <section class="card">
          <p class="muted">Tabelle della palestra non ancora create su Supabase. Esegui lo script <code>supabase/gym.sql</code> nell’SQL Editor di Supabase e ricarica la pagina.</p>
        </section>
      `
    }
  }
}

function updateStatus(status, state) {
  const dates = workoutDates(state.sets)
  const today = todayISO()
  if (!state.exercises.length) status.textContent = 'Aggiungi i tuoi esercizi per iniziare'
  else if (!dates.length) status.textContent = 'Nessun allenamento registrato'
  else {
    const ago = daysBetween(dates[0], today)
    status.textContent = `Ultimo allenamento: ${ago === 0 ? 'oggi' : ago === 1 ? 'ieri' : `${ago} giorni fa`}`
  }

  const stats = status.closest('.gym-page')?.querySelector('#gym-stats')
  if (!stats) return
  stats.hidden = !dates.length
  if (stats.hidden) return
  const month = today.slice(0, 7)
  const last30 = shiftISO(today, -29)
  stats.innerHTML = `
    <span><strong>${dates.filter((d) => d.startsWith(month)).length}</strong> questo mese</span>
    <span><strong>${dates.filter((d) => d >= last30).length}</strong> ultimi 30 giorni</span>
    <span><strong>${dates.length}</strong> in totale</span>
  `
}

function exerciseOptions(exercises, selectedId) {
  return MUSCLES.map((muscle) => {
    const list = exercises.filter((e) => (e.muscle || 'Altro') === muscle)
    if (!list.length) return ''
    return `<optgroup label="${esc(muscle)}">${list
      .map((e) => `<option value="${esc(e.id)}"${e.id === selectedId ? ' selected' : ''}>${esc(e.name)}</option>`)
      .join('')}</optgroup>`
  }).join('')
}

function muscleOptions(selected) {
  return MUSCLES.map((m) => `<option${m === selected ? ' selected' : ''}>${esc(m)}</option>`).join('')
}

function setRow(s, index) {
  return `<li class="gym-set-row">
    <span class="gym-set-n">${index + 1}</span>
    <span class="gym-set-val"><strong>${Number(s.weight_kg) ? esc(formatKg(s.weight_kg)) : 'corpo libero'}</strong> × ${esc(s.reps)}</span>
    <button type="button" class="gym-set-del" data-del-set="${esc(s.id)}" aria-label="Elimina serie" title="Elimina serie">×</button>
  </li>`
}

// Muscoli allenati nel giorno: quelli delle serie già segnate, altrimenti l'ultima scelta
function defaultMuscles(state, exById) {
  const done = setsOfDay(state.sets, state.date).map((g) => exById.get(g.exerciseId)?.muscle).filter(Boolean)
  if (done.length) return new Set(done)
  try {
    return new Set(JSON.parse(localStorage.getItem(MUSCLES_KEY) || '[]'))
  } catch {
    return new Set()
  }
}

// Valori proposti per la prossima serie: la serie corrispondente dell'ultima volta
function suggestion(state, ex, todaySets) {
  const draft = state.drafts.get(ex.id)
  if (draft) return draft
  const prev = lastSetsBefore(state.sets, ex.id, state.date)
  const s = prev?.sets[todaySets.length] || todaySets[todaySets.length - 1] || prev?.sets[prev.sets.length - 1]
  return s ? { weight: Number(s.weight_kg), reps: s.reps } : { weight: '', reps: '' }
}

function exerciseCard(state, ex) {
  const todaySets =
    setsOfDay(state.sets, state.date).find((g) => g.exerciseId === ex.id)?.sets || []
  const prev = lastSetsBefore(state.sets, ex.id, state.date)
  const next = suggestion(state, ex, todaySets)
  const open = state.openGuides.has(ex.id)
  return `
    <article class="gym-ex-card${todaySets.length ? ' started' : ''}${open ? ' open' : ''}">
      <header class="gym-ex-head">
        <strong>${esc(ex.name)}</strong>
        ${todaySets.length ? `<span class="badge">${todaySets.length} serie</span>` : ''}
        <button type="button" class="gym-help${open ? ' active' : ''}" data-toggle-guide="${esc(ex.id)}" aria-expanded="${open}" title="Come si fa">?</button>
      </header>
      ${open ? guideHTML(ex) : ''}
      ${todaySets.length ? `<ol class="gym-set-list">${todaySets.map(setRow).join('')}</ol>` : ''}
      <form class="gym-next" data-next="${esc(ex.id)}">
        <span class="gym-set-n">${todaySets.length + 1}</span>
        <label class="gym-num"><input type="number" name="weight" min="0" step="0.5" inputmode="decimal" value="${esc(next.weight)}" placeholder="0" aria-label="Peso in kg" required /><span>kg</span></label>
        <label class="gym-num"><input type="number" name="reps" min="1" step="1" inputmode="numeric" value="${esc(next.reps)}" placeholder="0" aria-label="Ripetizioni" required /><span>rip.</span></label>
        <button type="submit" class="gym-ok" aria-label="Segna la serie" title="Segna la serie">✓</button>
      </form>
      ${
        prev
          ? `<p class="muted gym-hint">Ultima volta (${esc(formatDateShort(prev.date))}): ${prev.sets
              .map((s) => `${Number(s.weight_kg) ? esc(formatKg(s.weight_kg)) : 'c.l.'} × ${esc(s.reps)}`)
              .join(' · ')}</p>`
          : '<p class="muted gym-hint">Prima volta: scrivi peso e ripetizioni e premi ✓</p>'
      }
    </article>
  `
}

function workoutCard(state) {
  const iso = state.date
  const isToday = iso === todayISO()
  const available = MUSCLES.filter((m) => state.exercises.some((e) => (e.muscle || 'Altro') === m))
  // esercizi già fatti in un muscolo non scelto restano visibili
  const doneIds = new Set(setsOfDay(state.sets, iso).map((g) => g.exerciseId))
  const shown = state.exercises.filter((e) => state.muscles.has(e.muscle || 'Altro') || doneIds.has(e.id))
  const ordered = MUSCLES.flatMap((m) => shown.filter((e) => (e.muscle || 'Altro') === m))

  return `
    <section class="card gym-workout">
      <div class="gym-workout-head">
        <h2 class="gym-day-title">${isToday ? 'Oggi · ' : ''}${esc(formatDateLong(iso))}</h2>
        <div class="gym-date-nav">
          <button type="button" class="ghost day-mini-btn" id="gym-prev" aria-label="Giorno precedente">‹</button>
          <input type="date" id="gym-date" value="${esc(iso)}" aria-label="Giorno dell'allenamento" />
          <button type="button" class="ghost day-mini-btn" id="gym-next" aria-label="Giorno successivo">›</button>
          ${!isToday ? '<button type="button" class="ghost day-mini-btn" id="gym-today">Oggi</button>' : ''}
        </div>
      </div>
      ${
        available.length
          ? `<p class="gym-ask">Cosa alleni${isToday ? ' oggi' : ''}?</p>
            <div class="gym-muscle-chips">${available
              .map(
                (m) => `<button type="button" class="gym-chip${state.muscles.has(m) ? ' active' : ''}" data-muscle="${esc(m)}" aria-pressed="${state.muscles.has(m)}">${esc(m)}</button>`
              )
              .join('')}</div>`
          : '<p class="muted">Aggiungi i tuoi esercizi in «Gestisci esercizi» qui sotto.</p>'
      }
      ${
        ordered.length
          ? `<div class="gym-ex-grid">${ordered.map((e) => exerciseCard(state, e)).join('')}</div>`
          : available.length
            ? '<p class="muted gym-empty">Tocca uno o più muscoli per vedere i loro esercizi.</p>'
            : ''
      }
    </section>
  `
}

function historyCard(state, exById) {
  const dates = workoutDates(state.sets).slice(0, 12)
  if (!dates.length) return ''
  return `
    <section class="card">
      <h2>Allenamenti recenti</h2>
      <ul class="gym-history">${dates
        .map((d) => {
          const groups = setsOfDay(state.sets, d)
          const muscles = [...new Set(groups.map((g) => exById.get(g.exerciseId)?.muscle).filter(Boolean))]
          const nSets = groups.reduce((n, g) => n + g.sets.length, 0)
          return `<li><button type="button" class="gym-history-row${d === state.date ? ' active' : ''}" data-open-date="${esc(d)}">
            <span class="gym-history-date">${esc(formatDateLong(d))}</span>
            <span class="muted">${esc(muscles.join(', '))}</span>
            <span class="badge">${groups.length} esercizi · ${nSets} serie</span>
          </button></li>`
        })
        .join('')}</ul>
    </section>
  `
}

// Grafico a linea di un solo esercizio, un punto per allenamento
function chartSVG(points, metric) {
  const W = 560
  const H = 220
  const pad = { l: 44, r: 14, t: 12, b: 26 }
  const values = points.map((p) => p[metric])
  const maxV = Math.max(...values)
  const minV = Math.min(...values)
  const span = maxV - minV || Math.max(maxV * 0.2, 5)
  const lo = Math.max(0, minV - span * 0.15)
  const hi = maxV + span * 0.15
  const x = (i) => pad.l + (points.length === 1 ? (W - pad.l - pad.r) / 2 : (i * (W - pad.l - pad.r)) / (points.length - 1))
  const y = (v) => pad.t + (1 - (v - lo) / (hi - lo)) * (H - pad.t - pad.b)
  // Tacche "tonde" (1, 2, 2,5, 5 × 10^k) tra lo e hi
  const raw = (hi - lo) / 4
  const mag = 10 ** Math.floor(Math.log10(raw))
  const step = [1, 2, 2.5, 5, 10]
    .map((m) => m * mag)
    .reduce((best, v) => (Math.abs(v - raw) < Math.abs(best - raw) ? v : best))
  const ticks = []
  for (let t = Math.ceil(lo / step) * step; t <= hi; t += step) ticks.push(t)
  const fmt = (v) => String(Math.round(v * 10) / 10).replace('.', ',')
  const line = points.map((p, i) => `${x(i).toFixed(1)},${y(p[metric]).toFixed(1)}`).join(' ')
  const last = points.length - 1

  return `
    <svg class="gym-chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="Andamento ${metric === 'max' ? 'del peso massimo' : 'del volume'}">
      ${ticks
        .map(
          (t) => `<line class="gym-grid" x1="${pad.l}" x2="${W - pad.r}" y1="${y(t).toFixed(1)}" y2="${y(t).toFixed(1)}" />
          <text class="gym-axis" x="${pad.l - 8}" y="${(y(t) + 4).toFixed(1)}" text-anchor="end">${fmt(t)}</text>`
        )
        .join('')}
      <text class="gym-axis" x="${x(0)}" y="${H - 6}" text-anchor="${points.length === 1 ? 'middle' : 'start'}">${esc(formatDateShort(points[0].date))}</text>
      ${last > 0 ? `<text class="gym-axis" x="${x(last)}" y="${H - 6}" text-anchor="end">${esc(formatDateShort(points[last].date))}</text>` : ''}
      ${points.length > 1 ? `<polyline class="gym-line" points="${line}" />` : ''}
      ${points
        .map(
          (p, i) => `<g class="gym-pt" data-i="${i}">
            <circle class="gym-hit" cx="${x(i).toFixed(1)}" cy="${y(p[metric]).toFixed(1)}" r="12" />
            <circle class="gym-dot" cx="${x(i).toFixed(1)}" cy="${y(p[metric]).toFixed(1)}" r="4.5" />
          </g>`
        )
        .join('')}
    </svg>
  `
}

function progressCard(state, exById) {
  const done = state.exercises.filter((e) => state.sets.some((s) => s.exercise_id === e.id))
  if (!done.length) {
    return `<section class="card"><h2>Progressi</h2><p class="muted">Il grafico compare dopo il primo allenamento registrato.</p></section>`
  }
  if (!exById.has(state.chartExercise) || !done.some((e) => e.id === state.chartExercise)) {
    state.chartExercise = done[0].id
  }
  const points = exerciseHistory(state.sets, state.chartExercise)
  const best = Math.max(...points.map((p) => p.max))
  const bestPoint = points.find((p) => p.max === best)
  const first = points[0][state.metric]
  const lastP = points[points.length - 1][state.metric]
  const diff = lastP - first
  const unit = state.metric === 'max' ? 'kg' : 'kg totali'

  return `
    <section class="card">
      <div class="gym-card-head">
        <h2>Progressi</h2>
        <div class="gym-toggle" role="group" aria-label="Misura">
          <button type="button" data-metric="max" class="${state.metric === 'max' ? 'active' : ''}">Peso massimo</button>
          <button type="button" data-metric="volume" class="${state.metric === 'volume' ? 'active' : ''}">Volume</button>
        </div>
      </div>
      <select id="gym-chart-ex" aria-label="Esercizio del grafico">${exerciseOptions(done, state.chartExercise)}</select>
      <div class="gym-chart-wrap">
        ${chartSVG(points, state.metric)}
        <div class="gym-tip" id="gym-tip" hidden></div>
      </div>
      <div class="gym-chart-foot">
        <span>Record: <strong>${esc(formatKg(best))}</strong> <span class="muted">(${esc(formatDateShort(bestPoint.date))})</span></span>
        ${
          points.length > 1
            ? `<span>Dal primo allenamento: <strong>${diff >= 0 ? '+' : '−'}${esc(Math.abs(Math.round(diff * 10) / 10))} ${unit}</strong></span>`
            : ''
        }
      </div>
      <p class="muted gym-note">${state.metric === 'max' ? 'Il peso più alto sollevato in ogni allenamento.' : 'Volume = somma di peso × ripetizioni di tutte le serie dell’allenamento.'}</p>
    </section>
  `
}

function regionChips(list) {
  return list.map((r) => `<span class="badge">${esc(REGION_LABELS[r] || r)}</span>`).join(' ')
}

// Spiegazione dell'esercizio, aperta con il pulsante "?" dentro la sua scheda
function guideHTML(ex) {
  const guide = findGuide(ex.name, ex.muscle)
  const { primary, secondary } = guideRegions(ex.name, ex.muscle)
  const list = (title, items, tag = 'ul') =>
    items.length ? `<h3>${title}</h3><${tag} class="gym-guide-list">${items.map((t) => `<li>${esc(t)}</li>`).join('')}</${tag}>` : ''
  return `
    <div class="gym-guide">
      <div class="gym-guide-top">
        ${bodyMapSVG(primary, secondary)}
        <div class="gym-guide-muscles">
          ${primary.length ? `<div><span class="gym-key on"></span>Principali<div>${regionChips(primary)}</div></div>` : ''}
          ${secondary.length ? `<div><span class="gym-key half"></span>Secondari<div>${regionChips(secondary)}</div></div>` : ''}
        </div>
      </div>
      <div class="gym-guide-text">
        ${
          guide
            ? list('Come si fa', guide.steps, 'ol') + list('Consigli', guide.tips) + list('Errori da evitare', guide.errors)
            : '<p class="muted gym-note">Questo esercizio non è nella libreria: scrivi qui sotto i tuoi consigli.</p>'
        }
        <h3>Le tue note</h3>
        <form class="gym-notes" data-notes="${esc(ex.id)}">
          <textarea name="notes" rows="2" placeholder="Regolazioni della macchina, consigli dell’istruttore…">${esc(ex.notes || '')}</textarea>
          <button type="submit" class="ghost day-mini-btn">Salva note</button>
        </form>
      </div>
    </div>
  `
}

function exercisesCard(state) {
  const rows = MUSCLES.map((muscle) => {
    const list = state.exercises.filter((e) => (e.muscle || 'Altro') === muscle)
    if (!list.length) return ''
    return `<div class="gym-muscle">
      <h3>${esc(muscle)}</h3>
      <ul class="gym-ex-list">${list
        .map((e) =>
          state.editingId === e.id
            ? `<li><form class="gym-ex-edit" data-edit-form="${esc(e.id)}">
                <input type="text" name="exname" value="${esc(e.name)}" required maxlength="80" />
                <select name="muscle">${muscleOptions(e.muscle)}</select>
                <button type="submit">Salva</button>
                <button type="button" class="ghost" data-cancel-edit>Annulla</button>
              </form></li>`
            : `<li class="gym-ex-row">
                <span>${esc(e.name)}</span>
                <span class="gym-ex-actions">
                  <button type="button" class="ghost day-mini-btn" data-edit="${esc(e.id)}">Modifica</button>
                  <button type="button" class="ghost day-mini-btn" data-del-ex="${esc(e.id)}">Elimina</button>
                </span>
              </li>`
        )
        .join('')}</ul>
    </div>`
  }).join('')

  return `
    <details class="card gym-manage" id="gym-manage"${state.manageOpen ? ' open' : ''}>
      <summary><h2>Gestisci esercizi</h2><span class="muted">${state.exercises.length} esercizi</span></summary>
      <form id="gym-ex-form" class="gym-ex-form">
        <input type="text" name="exname" list="gym-lib" placeholder="Nuovo esercizio (es. Panca piana)" aria-label="Nuovo esercizio" required maxlength="80" autocomplete="off" />
        <datalist id="gym-lib">${EXERCISE_GUIDES.map((x) => `<option value="${esc(x.name)}">${esc(x.muscle)}</option>`).join('')}</datalist>
        <select name="muscle" aria-label="Muscolo">${muscleOptions('Petto')}</select>
        <button type="submit">Aggiungi</button>
      </form>
      <p class="muted gym-note">Scrivendo il nome ti suggerisco gli esercizi della libreria, che hanno già la spiegazione pronta.</p>
      ${rows || '<p class="muted">Ancora nessun esercizio.</p>'}
    </details>
  `
}

function draw(status, body, state) {
  updateStatus(status, state)
  const exById = new Map(state.exercises.map((e) => [e.id, e]))
  if (!state.muscles) state.muscles = defaultMuscles(state, exById)

  body.innerHTML = `
    ${state.error ? `<p class="tt-err">${esc(state.error)}</p>` : ''}
    ${workoutCard(state)}
    <div class="bento-main-split gym-lower">
      <div class="bento-col">
        ${progressCard(state, exById)}
      </div>
      <div class="bento-col">
        ${historyCard(state, exById)}
        ${exercisesCard(state)}
      </div>
    </div>
  `

  const redraw = () => draw(status, body, state)
  const act = async (fn) => {
    state.error = ''
    try {
      await fn()
    } catch (err) {
      state.error = 'Errore: ' + (err.message || String(err))
    }
    redraw()
  }
  const goTo = (iso) => {
    if (!iso) return
    state.date = iso
    state.muscles = null
    state.drafts.clear()
    redraw()
  }

  // Giorno e muscoli
  body.querySelector('#gym-prev').addEventListener('click', () => goTo(shiftISO(state.date, -1)))
  body.querySelector('#gym-next').addEventListener('click', () => goTo(shiftISO(state.date, 1)))
  body.querySelector('#gym-today')?.addEventListener('click', () => goTo(todayISO()))
  body.querySelector('#gym-date').addEventListener('change', (e) => goTo(e.target.value))
  body.querySelectorAll('[data-open-date]').forEach((btn) =>
    btn.addEventListener('click', () => {
      goTo(btn.dataset.openDate)
      body.querySelector('.gym-workout')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    })
  )
  body.querySelectorAll('[data-muscle]').forEach((btn) =>
    btn.addEventListener('click', () => {
      const m = btn.dataset.muscle
      if (state.muscles.has(m)) state.muscles.delete(m)
      else state.muscles.add(m)
      localStorage.setItem(MUSCLES_KEY, JSON.stringify([...state.muscles]))
      redraw()
    })
  )

  // Serie
  body.querySelectorAll('form[data-next]').forEach((form) => {
    const exerciseId = form.dataset.next
    // i valori scritti e non ancora salvati sopravvivono ai ridisegni
    form.addEventListener('input', () =>
      state.drafts.set(exerciseId, { weight: form.weight.value, reps: form.reps.value })
    )
    form.addEventListener('submit', (e) => {
      e.preventDefault()
      const weight = Number(String(form.weight.value).replace(',', '.'))
      const reps = Math.round(Number(form.reps.value))
      if (!(weight >= 0) || !(reps > 0)) return
      const position = state.sets.filter((s) => s.performed_on === state.date).length
      act(async () => {
        const row = await addGymSet({ exercise_id: exerciseId, performed_on: state.date, weight_kg: weight, reps, position })
        state.sets = [row, ...state.sets]
        state.drafts.delete(exerciseId)
        state.chartExercise = exerciseId
      })
    })
  })
  body.querySelectorAll('[data-del-set]').forEach((btn) =>
    btn.addEventListener('click', () => {
      const id = btn.dataset.delSet
      act(async () => {
        await deleteGymSet(id)
        state.sets = state.sets.filter((s) => s.id !== id)
      })
    })
  )

  // Spiegazioni e note
  body.querySelectorAll('[data-toggle-guide]').forEach((btn) =>
    btn.addEventListener('click', () => {
      const id = btn.dataset.toggleGuide
      if (state.openGuides.has(id)) state.openGuides.delete(id)
      else state.openGuides.add(id)
      redraw()
    })
  )
  body.querySelectorAll('form[data-notes]').forEach((form) =>
    form.addEventListener('submit', (e) => {
      e.preventDefault()
      const id = form.dataset.notes
      const notes = form.notes.value.trim() || null
      act(async () => {
        const row = await updateGymExercise(id, { notes })
        state.exercises = state.exercises.map((x) => (x.id === id ? row : x))
      })
    })
  )

  // Progressi
  body.querySelector('#gym-chart-ex')?.addEventListener('change', (e) => {
    state.chartExercise = e.target.value
    redraw()
  })
  body.querySelectorAll('[data-metric]').forEach((btn) =>
    btn.addEventListener('click', () => {
      state.metric = btn.dataset.metric
      redraw()
    })
  )
  const tip = body.querySelector('#gym-tip')
  if (tip) {
    const points = exerciseHistory(state.sets, state.chartExercise)
    const wrap = tip.parentElement
    body.querySelectorAll('.gym-pt').forEach((g) => {
      g.addEventListener('mouseenter', () => {
        const p = points[Number(g.dataset.i)]
        const dot = g.querySelector('.gym-dot').getBoundingClientRect()
        const box = wrap.getBoundingClientRect()
        tip.innerHTML = `<strong>${esc(formatDateShort(p.date))}</strong><br>Peso massimo ${esc(formatKg(p.max))}<br>Volume ${esc(Math.round(p.volume))} kg · ${p.sets} serie`
        tip.hidden = false
        const left = Math.min(Math.max(dot.left - box.left + dot.width / 2, 70), box.width - 70)
        tip.style.left = `${left}px`
        tip.style.top = `${dot.top - box.top}px`
        g.classList.add('hover')
      })
      g.addEventListener('mouseleave', () => {
        tip.hidden = true
        g.classList.remove('hover')
      })
    })
  }

  // Gestione esercizi
  body.querySelector('#gym-manage').addEventListener('toggle', (e) => {
    state.manageOpen = e.target.open
  })
  const exForm = body.querySelector('#gym-ex-form')
  exForm.exname.addEventListener('input', () => {
    const guide = findGuide(exForm.exname.value)
    if (guide) exForm.muscle.value = guide.muscle
  })
  exForm.addEventListener('submit', (e) => {
    e.preventDefault()
    const name = exForm.exname.value.trim()
    if (!name) return
    const muscle = exForm.muscle.value
    const position = state.exercises.filter((x) => x.muscle === muscle).length
    act(async () => {
      const row = await addGymExercise({ name, muscle, position })
      state.exercises = [...state.exercises, row]
    })
  })
  body.querySelectorAll('[data-edit]').forEach((btn) =>
    btn.addEventListener('click', () => {
      state.editingId = btn.dataset.edit
      redraw()
    })
  )
  body.querySelector('[data-cancel-edit]')?.addEventListener('click', () => {
    state.editingId = null
    redraw()
  })
  body.querySelectorAll('[data-edit-form]').forEach((form) =>
    form.addEventListener('submit', (e) => {
      e.preventDefault()
      const id = form.dataset.editForm
      const name = form.exname.value.trim()
      if (!name) return
      act(async () => {
        const row = await updateGymExercise(id, { name, muscle: form.muscle.value })
        state.exercises = state.exercises.map((x) => (x.id === id ? row : x))
        state.editingId = null
      })
    })
  )
  body.querySelectorAll('[data-del-ex]').forEach((btn) =>
    btn.addEventListener('click', async () => {
      const ex = state.exercises.find((x) => x.id === btn.dataset.delEx)
      if (!ex) return
      const n = state.sets.filter((s) => s.exercise_id === ex.id).length
      const msg = n ? `Eliminare «${ex.name}» e le sue ${n} serie registrate?` : `Eliminare «${ex.name}»?`
      if (!await askConfirm(msg)) return
      act(async () => {
        await deleteGymExercise(ex.id)
        state.exercises = state.exercises.filter((x) => x.id !== ex.id)
        state.sets = state.sets.filter((s) => s.exercise_id !== ex.id)
      })
    })
  )
}
