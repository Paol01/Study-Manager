import {
  listAllSubjects,
  listAllProgramItems,
  listStudySessions,
  listReviews,
  listAnnotations,
  listExams,
  addExam,
  updateExam,
  deleteExam,
  addExamAppointment,
  updateExamAppointment,
  deleteExamAppointment,
} from '../../services/database.js'
import { MESI, toISO } from '../../utils/dates.js'
import { daysBetween } from '../../utils/reviews.js'
import {
  PACE_WINDOW,
  appointmentsToConfirm,
  examCfu,
  futureAppointments,
  overallPace,
  paceFor,
  parseGrade,
  readiness,
  sortedAppointments,
  subjectSituation,
  weightedAverage,
} from '../../utils/exams.js'
import { esc } from '../../utils/html.js'
import { askConfirm } from '../../utils/confirm.js'

const EXAM_STATUSES = [
  { id: 'upcoming', label: 'Da sostenere' },
  { id: 'backlog', label: 'Arretrato' },
  { id: 'passed', label: 'Superato' },
]

const APPT_OUTCOMES = [
  { id: 'scheduled', label: 'Programmato' },
  { id: 'passed', label: 'Superato' },
  { id: 'failed', label: 'Non superato' },
  { id: 'absent', label: 'Assente' },
  { id: 'withdrawn', label: 'Ritirato' },
]

const DEFAULT_COLOR = '#4f8cff'
const DEFAULT_GUESS = 26

function isoToday() {
  const d = new Date()
  return toISO(d.getFullYear(), d.getMonth(), d.getDate())
}

function countdownText(iso, today) {
  const d = daysBetween(today, iso)
  if (d === 0) return 'oggi'
  if (d === 1) return 'domani'
  if (d > 1) return `tra ${d} g`
  return d === -1 ? 'ieri' : `${Math.abs(d)} g fa`
}

function formatDay(iso) {
  const [, m, d] = iso.split('-').map(Number)
  return `${d} ${MESI[m - 1].slice(0, 3).toLowerCase()}`
}

function formatNumber(n, digits = 1) {
  return n.toLocaleString('it-IT', { maximumFractionDigits: digits })
}

function formatHours(mins) {
  return `${formatNumber(mins / 60, mins >= 600 ? 0 : 1)} h`
}

function formatPace(perDay) {
  const weekly = formatNumber(perDay * 7)
  return weekly === '1' ? '1 argomento a settimana' : `${weekly} argomenti a settimana`
}

function byDate(iso) {
  const day = Number(iso.slice(8))
  return `entro ${day === 8 || day === 11 ? 'l’' : 'il '}${formatDay(iso)}`
}

function examColor(exam) {
  return exam.subjects?.color || DEFAULT_COLOR
}

export async function renderExams(root) {
  root.innerHTML = `
    <main class="ex-page">
      <div class="bento-grid">
        <section class="card bento-hero">
          <div class="bento-hero-inner">
            <div class="bento-hero-left">
              <div class="bento-date-badge st-hero-badge">Esami</div>
              <div class="bento-hero-sub"><span id="ex-status" class="muted">Caricamento…</span></div>
            </div>
            <div class="pill stats" id="ex-stats" hidden></div>
          </div>
        </section>
        <div id="ex-body" class="ex-body"></div>
      </div>
    </main>
  `

  const state = { error: '', openEdits: new Set(), addOpen: false, guesses: new Map() }
  try {
    await reload(state)
    draw(root, state)
  } catch (err) {
    root.querySelector('#ex-status').textContent = 'Errore: ' + err.message
  }
}

async function reload(state) {
  const [subjects, exams, items, sessions, reviews, annotations] = await Promise.all([
    listAllSubjects(),
    listExams(),
    listAllProgramItems(),
    listStudySessions().catch(() => []),
    listReviews().catch(() => []),
    listAnnotations().catch(() => []),
  ])
  Object.assign(state, { subjects, exams, items, sessions, reviews, annotations })
}

// Esami ancora da dare, dal più vicino, con tutto ciò che serve a disegnarli
function buildActiveExams(state, today) {
  return state.exams
    .filter((e) => e.status !== 'passed')
    .map((exam) => ({
      exam,
      upcoming: futureAppointments(exam, today),
      situation: exam.subject_id ? subjectSituation({ ...state, subjectId: exam.subject_id, today }) : null,
    }))
    .sort((a, b) =>
      (a.upcoming[0]?.exam_date || '9').localeCompare(b.upcoming[0]?.exam_date || '9')
    )
}

function passedRows(state) {
  return state.exams
    .filter((e) => e.status === 'passed')
    .map((e) => ({ grade: parseGrade(e.grade), cfu: examCfu(e) }))
}

function updateHeader(root, state, active, today) {
  const next = active.find((a) => a.upcoming.length)
  const passed = passedRows(state)
  const average = weightedAverage(passed)
  const cfuDone = passed.reduce((sum, r) => sum + r.cfu, 0)
  const cfuTotal = state.exams.reduce((sum, e) => sum + examCfu(e), 0)

  root.querySelector('#ex-status').textContent = next
    ? `Prossimo: ${next.exam.title}, ${formatDay(next.upcoming[0].exam_date)}`
    : active.length
      ? 'Nessun appello in programma'
      : 'Nessun esame da sostenere'

  const stats = root.querySelector('#ex-stats')
  stats.hidden = false
  stats.innerHTML = `
    ${next ? `<span><strong>${daysBetween(today, next.upcoming[0].exam_date)}</strong> giorni al prossimo</span>` : ''}
    <span><strong>${active.length}</strong> da sostenere</span>
    <span><strong>${formatNumber(cfuDone)}/${formatNumber(cfuTotal)}</strong> CFU</span>
    <span><strong>${average ? formatNumber(average, 2) : '—'}</strong> media</span>
  `
}

/* --- Linea del tempo --- */

function timelineHTML(active, today) {
  const rows = active.filter((a) => a.upcoming.length)
  if (!rows.length) return ''
  const lastDate = rows.flatMap((r) => r.upcoming.map((a) => a.exam_date)).sort().at(-1)
  const span = Math.max(14, Math.ceil(daysBetween(today, lastDate) * 1.06))
  const left = (iso) => (daysBetween(today, iso) / span) * 100

  const months = []
  const [y, m] = today.split('-').map(Number)
  for (let i = 1; ; i++) {
    const dt = new Date(y, m - 1 + i, 1)
    const iso = toISO(dt.getFullYear(), dt.getMonth(), 1)
    if (daysBetween(today, iso) > span) break
    months.push({ iso, label: MESI[dt.getMonth()] })
  }

  const goals = rows
    .filter((r) => r.situation?.remaining)
    .map((r) => ({ date: r.upcoming[0].exam_date, remaining: r.situation.remaining }))
  const total = goals.length > 1 ? overallPace(goals, today) : 0

  return `
    <section class="card ex-timeline-card">
      <h2>Calendario degli appelli</h2>
      ${total ? `<p class="muted ex-desc">Per finire tutti i programmi in tempo per i primi appelli il ritmo complessivo è di circa <strong>${formatPace(total)}</strong>. Un argomento in corso conta per metà.</p>` : ''}
      <div class="ex-timeline">
        <div class="ex-lane ex-lane-axis" aria-hidden="true">
          <span></span>
          <div class="ex-track">
            <small style="left:0">Oggi</small>
            ${months
              .filter((x) => left(x.iso) > 6)
              .map((x) => `<small style="left:${left(x.iso)}%">${x.label}</small>`)
              .join('')}
          </div>
        </div>
        ${rows
          .map(
            ({ exam, upcoming }) => `
          <div class="ex-lane" style="--c:${esc(examColor(exam))}">
            <span class="ex-lane-name" title="${esc(exam.title)}">${esc(exam.title)}</span>
            <div class="ex-track">
              ${months.map((x) => `<b style="left:${left(x.iso)}%"></b>`).join('')}
              <i class="ex-run" style="width:${left(upcoming[0].exam_date)}%"></i>
              ${upcoming
                .map(
                  (a, idx) => `
                <span class="ex-dot${idx ? ' later' : ''}" style="left:${left(a.exam_date)}%" title="${esc(`${a.label} · ${formatDay(a.exam_date)} · ${countdownText(a.exam_date, today)}`)}">
                  <em>${formatDay(a.exam_date)}</em>
                </span>`
                )
                .join('')}
            </div>
          </div>`
          )
          .join('')}
      </div>
    </section>
  `
}

/* --- Esito degli appelli passati --- */

function confirmHTML(state, today) {
  const pending = state.exams.flatMap((exam) =>
    appointmentsToConfirm(exam, today).map((appt) => ({ exam, appt }))
  )
  return pending
    .map(
      ({ exam, appt }) => `
      <form class="card ex-confirm" data-confirm="${appt.id}" data-exam-id="${exam.id}">
        <div>
          <strong>Com’è andato ${esc(exam.title)}?</strong>
          <span class="muted">${esc(appt.label)} del ${formatDay(appt.exam_date)}</span>
        </div>
        <div class="ex-confirm-actions">
          <input name="grade" placeholder="Voto (es. 28, 30L)" aria-label="Voto" />
          <button type="submit">Superato</button>
          <button type="button" class="ghost" data-outcome="failed">Non superato</button>
          <button type="button" class="ghost" data-outcome="absent">Assente</button>
        </div>
      </form>`
    )
    .join('')
}

/* --- Schede --- */

function editHTML(exam, state) {
  const appts = sortedAppointments(exam)
  return `
    <details class="rev-more ex-edit" data-edit="${exam.id}" ${state.openEdits.has(exam.id) ? 'open' : ''}>
      <summary>Modifica esame e appelli</summary>
      <div class="ex-edit-body">
        <div class="ex-fields">
          <select data-exam-status="${exam.id}" aria-label="Stato esame">
            ${EXAM_STATUSES.map(
              (s) => `<option value="${s.id}" ${s.id === exam.status ? 'selected' : ''}>${s.label}</option>`
            ).join('')}
          </select>
          <input type="text" data-exam-field="grade" data-id="${exam.id}" value="${esc(exam.grade || '')}" placeholder="Voto (es. 28, 30L)" aria-label="Voto" />
          <input type="text" class="ex-wide" data-exam-field="notes" data-id="${exam.id}" value="${esc(exam.notes || '')}" placeholder="Note (docente, modalità…)" aria-label="Note" />
        </div>
        ${appts
          .map(
            (a) => `
          <div class="ex-appt-edit">
            <span><strong>${esc(a.label)}</strong> <span class="muted">${formatDay(a.exam_date)} ${a.exam_date.slice(0, 4)}</span></span>
            <select data-appt-outcome="${a.id}" data-exam-id="${exam.id}" data-appt-date="${a.exam_date}" aria-label="Esito appello">
              ${APPT_OUTCOMES.map(
                (o) => `<option value="${o.id}" ${o.id === a.outcome ? 'selected' : ''}>${o.label}</option>`
              ).join('')}
            </select>
            <button type="button" class="ghost" data-appt-del="${a.id}" aria-label="Elimina appello">✕</button>
          </div>`
          )
          .join('')}
        <form class="ex-fields" data-add-appt="${exam.id}">
          <input name="label" value="${appts.length + 1}° appello" aria-label="Etichetta appello" required />
          <input name="exam_date" type="date" aria-label="Data appello" required />
          <input name="exam_time" type="time" aria-label="Ora appello" />
          <input name="location" placeholder="Aula" aria-label="Luogo appello" />
          <button type="submit">Aggiungi appello</button>
        </form>
        <button type="button" class="ghost ex-delete" data-exam-del="${exam.id}">Elimina esame</button>
      </div>
    </details>
  `
}

function situationHTML(exam, situation, next, today) {
  if (!situation) return '<p class="muted ex-desc">Collega una materia per vedere a che punto è la preparazione.</p>'
  if (!situation.total) {
    return `<p class="muted ex-desc">Inserisci gli argomenti nel <a href="#programma/${exam.subject_id}">Programma</a> per vedere se sei in tempo.</p>`
  }
  const pace = next ? paceFor(situation.remaining, next.exam_date, today) : null
  const recent = situation.recentMinutes
    ? `Negli ultimi ${PACE_WINDOW} giorni: ${situation.recentPace ? formatPace(situation.recentPace) : 'nessun argomento collegato alle sessioni'}, ${formatHours(situation.recentMinutes)} di studio.`
    : `Negli ultimi ${PACE_WINDOW} giorni non hai registrato sessioni.`
  return `
    <div class="ex-progress">
      <div class="pb"><i style="width:${situation.progress}%"></i></div>
      <strong>${situation.progress}%</strong>
    </div>
    <p class="muted ex-desc">
      ${situation.done} di ${situation.total} argomenti completati${situation.started ? `, ${situation.started} in corso` : ''}.
    </p>
    ${
      pace && situation.remaining
        ? `<div class="ex-pace">
            <p>Ritmo necessario: <strong>${formatPace(pace.perDay)}</strong>, per finire ${byDate(pace.finishBy)} e lasciare ${pace.buffer === 1 ? 'un giorno' : `${pace.buffer} giorni`} al ripasso.</p>
            <p class="muted">${recent}</p>
          </div>`
        : ''
    }
  `
}

function examCardHTML({ exam, upcoming, situation }, state, today) {
  const next = upcoming[0]
  const days = next ? daysBetween(today, next.exam_date) : null
  const cfu = examCfu(exam)
  const verdict =
    next && situation ? readiness(situation, paceFor(situation.remaining, next.exam_date, today)) : null
  const facts = situation
    ? [
        situation.minutes ? `<a href="#statistiche" class="badge">${formatHours(situation.minutes)} studiate</a>` : '',
        situation.lateReviews
          ? `<a href="#ripassi" class="badge badge-late">${situation.lateReviews} ${situation.lateReviews === 1 ? 'ripasso' : 'ripassi'} in ritardo</a>`
          : '',
        situation.doubts
          ? `<a href="#annotazioni" class="badge">${situation.doubts} ${situation.doubts === 1 ? 'dubbio aperto' : 'dubbi aperti'}</a>`
          : '',
      ].join('')
    : ''

  return `
    <article class="card ex-card" id="exam-${exam.id}" style="--c:${esc(examColor(exam))}">
      <div class="ex-count">
        ${
          next
            ? `<strong>${days === 0 ? 'Oggi' : days}</strong>${days ? `<span>${days === 1 ? 'giorno' : 'giorni'}</span>` : ''}`
            : '<span>Nessun appello</span>'
        }
      </div>
      <div class="ex-main">
        <div class="ex-head">
          <h3>${esc(exam.title)}</h3>
          ${cfu ? `<span class="muted">${formatNumber(cfu)} CFU</span>` : ''}
          ${exam.status === 'backlog' ? '<span class="badge badge-late">Arretrato</span>' : ''}
          ${verdict ? `<span class="badge ex-verdict ${verdict.id}">${verdict.label}</span>` : ''}
        </div>
        ${situationHTML(exam, situation, next, today)}
        ${
          upcoming.length
            ? `<div class="ex-appts">
                ${upcoming
                  .map((a) => {
                    const pace = situation?.remaining ? paceFor(situation.remaining, a.exam_date, today) : null
                    const place = [a.exam_time?.slice(0, 5), a.location].filter(Boolean).join(' · ')
                    return `
                      <div class="ex-appt">
                        <strong>${formatDay(a.exam_date)}</strong>
                        <span>${esc(a.label)}${place ? ` · ${esc(place)}` : ''}</span>
                        <small class="muted">${countdownText(a.exam_date, today)}${pace ? ` · ${formatPace(pace.perDay)}` : ''}</small>
                      </div>`
                  })
                  .join('')}
              </div>`
            : ''
        }
        ${exam.notes ? `<p class="muted ex-desc">${esc(exam.notes)}</p>` : ''}
        <div class="ex-links">
          ${facts}
          ${exam.subject_id ? `<a href="#programma/${exam.subject_id}" class="home-ov-link">Programma ›</a>` : ''}
          <a href="#sessioni" class="home-ov-link">Studia ›</a>
        </div>
        ${editHTML(exam, state)}
      </div>
    </article>
  `
}

/* --- Media e simulatore --- */

function simulatorRows(state) {
  return state.exams.filter((e) => e.status !== 'passed' && examCfu(e) > 0)
}

function simulatedAverage(state) {
  return weightedAverage([
    ...passedRows(state),
    ...simulatorRows(state).map((e) => ({
      grade: state.guesses.get(e.id) ?? DEFAULT_GUESS,
      cfu: examCfu(e),
    })),
  ])
}

function simulatorResultHTML(state) {
  const avg = simulatedAverage(state)
  const now = weightedAverage(passedRows(state))
  return `
    <div><strong>${formatNumber(avg, 2)}</strong><span class="muted">media prevista${now ? ` (ora ${formatNumber(now, 2)})` : ''}</span></div>
    <div><strong>${formatNumber((avg / 30) * 110, 1)}</strong><span class="muted">in centodecimi</span></div>
  `
}

function simulatorHTML(state) {
  const rows = simulatorRows(state)
  if (!rows.length) return ''
  return `
    <section class="card">
      <h2>Simulatore della media</h2>
      <p class="muted ex-desc">Prova i voti che speri di prendere: gli esami con più CFU pesano di più. Non viene salvato nulla.</p>
      <div class="ex-sim-result" id="ex-sim-result">${simulatorResultHTML(state)}</div>
      ${rows
        .map((e) => {
          const value = state.guesses.get(e.id) ?? DEFAULT_GUESS
          return `
            <label class="ex-sim-row" style="--c:${esc(examColor(e))}">
              <span title="${esc(e.title)}">${esc(e.title)}</span>
              <input type="range" min="18" max="30" step="1" value="${value}" data-guess="${e.id}" />
              <output>${value}</output>
            </label>`
        })
        .join('')}
    </section>
  `
}

function passedHTML(state) {
  const passed = state.exams
    .filter((e) => e.status === 'passed')
    .sort((a, b) => (b.passed_on || '').localeCompare(a.passed_on || ''))
  if (!passed.length) return ''
  return `
    <section class="card">
      <h2>Superati (${passed.length})</h2>
      <div class="rev-list">
        ${passed
          .map(
            (e) => `
          <div class="ex-passed" style="--c:${esc(examColor(e))}">
            <div class="ex-passed-head">
              <div class="rev-info">
                <strong>${esc(e.title)}</strong>
                <span class="muted">${[examCfu(e) ? `${formatNumber(examCfu(e))} CFU` : '', e.passed_on ? `${formatDay(e.passed_on)} ${e.passed_on.slice(0, 4)}` : ''].filter(Boolean).join(' · ')}</span>
              </div>
              <strong class="ex-grade">${esc(e.grade || '—')}</strong>
            </div>
            ${editHTML(e, state)}
          </div>`
          )
          .join('')}
      </div>
    </section>
  `
}

function newExamHTML(state) {
  const used = new Set(state.exams.map((e) => e.subject_id))
  const free = state.subjects.filter((s) => !used.has(s.id))
  const others = state.subjects.filter((s) => used.has(s.id))
  const option = (s) =>
    `<option value="${s.id}" data-name="${esc(s.name)}" data-cfu="${s.cfu ?? ''}">${esc(s.name)}</option>`
  return `
    <section class="card">
      <details class="rev-more ex-new" ${state.addOpen || !state.exams.length ? 'open' : ''}>
        <summary>Aggiungi un esame</summary>
        <form id="exam-form" class="ex-fields">
          <select name="subject_id" class="ex-wide" aria-label="Materia collegata">
            <option value="">Nessuna materia collegata</option>
            ${free.length ? `<optgroup label="Senza esame">${free.map(option).join('')}</optgroup>` : ''}
            ${others.length ? `<optgroup label="Con un esame già inserito">${others.map(option).join('')}</optgroup>` : ''}
          </select>
          <input name="title" class="ex-wide" placeholder="Nome esame" aria-label="Nome esame" required />
          <input name="cfu" type="number" step="0.5" min="0" placeholder="CFU" aria-label="CFU" />
          <select name="status" aria-label="Stato">
            ${EXAM_STATUSES.map((s) => `<option value="${s.id}">${s.label}</option>`).join('')}
          </select>
          <label class="ex-date-field"><span class="muted">1° appello</span><input name="first_date" type="date" /></label>
          <label class="ex-date-field"><span class="muted">2° appello</span><input name="second_date" type="date" /></label>
          <input name="notes" class="ex-wide" placeholder="Note (facoltative)" aria-label="Note" />
          <button type="submit" class="ex-wide">Aggiungi esame</button>
        </form>
      </details>
    </section>
  `
}

function draw(root, state) {
  const today = isoToday()
  const active = buildActiveExams(state, today)
  const body = root.querySelector('#ex-body')
  updateHeader(root, state, active, today)

  body.innerHTML = `
    ${state.error ? `<p class="muted tt-err">${esc(state.error)}</p>` : ''}
    ${confirmHTML(state, today)}
    ${timelineHTML(active, today)}
    <div class="bento-main-split">
      <div class="bento-col">
        ${
          active.length
            ? active.map((a) => examCardHTML(a, state, today)).join('')
            : '<section class="card"><p class="muted ex-desc">Nessun esame da sostenere. Aggiungine uno qui accanto.</p></section>'
        }
      </div>
      <div class="bento-col">
        ${simulatorHTML(state)}
        ${passedHTML(state)}
        ${newExamHTML(state)}
      </div>
    </div>
  `

  bindEvents(root, body, state)
}

function bindEvents(root, body, state) {
  // Esegue una modifica, ricarica i dati e ridisegna; in caso di errore lo mostra
  const run = async (action) => {
    try {
      await action()
      await reload(state)
      state.error = ''
    } catch (err) {
      state.error = 'Errore: ' + err.message
    }
    draw(root, state)
  }

  const recordOutcome = async (examId, apptId, date, outcome, grade) => {
    await updateExamAppointment(apptId, { outcome })
    if (outcome !== 'passed') return
    await updateExam(examId, {
      status: 'passed',
      passed_on: date,
      ...(grade !== undefined ? { grade } : {}),
    })
  }

  body.querySelectorAll('[data-confirm]').forEach((form) => {
    const { confirm: apptId, examId } = form.dataset
    const appt = state.exams
      .find((e) => e.id === examId)
      .exam_appointments.find((a) => a.id === apptId)
    form.addEventListener('submit', (e) => {
      e.preventDefault()
      const grade = form.grade.value.trim() || null
      run(() => recordOutcome(examId, apptId, appt.exam_date, 'passed', grade))
    })
    form.querySelectorAll('[data-outcome]').forEach((btn) =>
      btn.addEventListener('click', () =>
        run(() => recordOutcome(examId, apptId, appt.exam_date, btn.dataset.outcome))
      )
    )
  })

  body.querySelectorAll('[data-edit]').forEach((el) =>
    el.addEventListener('toggle', () => {
      if (el.open) state.openEdits.add(el.dataset.edit)
      else state.openEdits.delete(el.dataset.edit)
    })
  )

  body.querySelectorAll('[data-guess]').forEach((inp) =>
    inp.addEventListener('input', () => {
      state.guesses.set(inp.dataset.guess, Number(inp.value))
      inp.nextElementSibling.textContent = inp.value
      body.querySelector('#ex-sim-result').innerHTML = simulatorResultHTML(state)
    })
  )

  body.querySelectorAll('[data-exam-status]').forEach((sel) =>
    sel.addEventListener('change', () =>
      run(() => updateExam(sel.dataset.examStatus, { status: sel.value }))
    )
  )

  body.querySelectorAll('[data-exam-field]').forEach((inp) =>
    inp.addEventListener('change', () =>
      run(() => updateExam(inp.dataset.id, { [inp.dataset.examField]: inp.value.trim() || null }))
    )
  )

  body.querySelectorAll('[data-exam-del]').forEach((btn) =>
    btn.addEventListener('click', async () => {
      if (!await askConfirm('Eliminare questo esame e tutti i suoi appelli?')) return
      run(() => deleteExam(btn.dataset.examDel))
    })
  )

  body.querySelectorAll('[data-appt-outcome]').forEach((sel) =>
    sel.addEventListener('change', () =>
      run(() =>
        recordOutcome(sel.dataset.examId, sel.dataset.apptOutcome, sel.dataset.apptDate, sel.value)
      )
    )
  )

  body.querySelectorAll('[data-appt-del]').forEach((btn) =>
    btn.addEventListener('click', async () => {
      if (!await askConfirm('Eliminare questo appello?')) return
      run(() => deleteExamAppointment(btn.dataset.apptDel))
    })
  )

  body.querySelectorAll('[data-add-appt]').forEach((f) =>
    f.addEventListener('submit', (e) => {
      e.preventDefault()
      f.querySelector('button').disabled = true
      run(() =>
        addExamAppointment(f.dataset.addAppt, {
          label: f.label.value.trim() || 'Appello',
          exam_date: f.exam_date.value,
          exam_time: f.exam_time.value || null,
          location: f.location.value.trim() || null,
        })
      )
    })
  )

  const form = body.querySelector('#exam-form')
  form.closest('details').addEventListener('toggle', (e) => {
    state.addOpen = e.target.open
  })
  form.subject_id.addEventListener('change', () => {
    const opt = form.subject_id.selectedOptions[0]
    if (!opt?.value) return
    if (!form.title.value.trim() || form.title.dataset.auto) {
      form.title.value = opt.dataset.name
      form.title.dataset.auto = '1'
    }
    if (!form.cfu.value || form.cfu.dataset.auto) {
      form.cfu.value = opt.dataset.cfu
      form.cfu.dataset.auto = '1'
    }
  })
  form.title.addEventListener('input', () => delete form.title.dataset.auto)
  form.cfu.addEventListener('input', () => delete form.cfu.dataset.auto)

  form.addEventListener('submit', (e) => {
    e.preventDefault()
    const exam = {
      subject_id: form.subject_id.value || null,
      title: form.title.value.trim(),
      cfu: form.cfu.value ? Number(form.cfu.value) : null,
      status: form.status.value,
      notes: form.notes.value.trim() || null,
    }
    const dates = [form.first_date.value, form.second_date.value].filter(Boolean)
    form.querySelector('button').disabled = true
    run(async () => {
      const created = await addExam(exam)
      for (const [i, exam_date] of dates.entries()) {
        await addExamAppointment(created.id, { label: `${i + 1}° appello`, exam_date })
      }
      state.addOpen = false
    })
  })
}
