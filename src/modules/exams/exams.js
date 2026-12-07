import {
  listAllSubjects,
  listItemsForSubjects,
  listExams,
  addExam,
  updateExam,
  deleteExam,
  addExamAppointment,
  updateExamAppointment,
  deleteExamAppointment,
} from '../../services/database.js'
import { buildTree, subjectProgress, pctColor } from '../../utils/calculations.js'
import { MESI } from '../../utils/dates.js'
import { esc } from '../../utils/html.js'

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

function daysUntil(dateStr) {
  if (!dateStr) return null
  const now = new Date()
  const todayMid = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 12, 0, 0)
  const target = new Date(dateStr + 'T12:00:00')
  return Math.round((target - todayMid) / 86400000)
}

function countdownText(dateStr) {
  const d = daysUntil(dateStr)
  if (d == null) return ''
  if (d === 0) return 'oggi'
  if (d === 1) return 'domani'
  if (d > 1) return `tra ${d} g`
  if (d === -1) return 'ieri'
  return `${Math.abs(d)} g fa`
}

function formatDateShort(dateStr) {
  if (!dateStr) return ''
  const [y, m, d] = dateStr.split('-').map(Number)
  return `${d} ${MESI[m - 1].slice(0, 3).toLowerCase()} ${y}`
}

function sortedAppointments(exam) {
  return [...(exam.exam_appointments || [])].sort((a, b) =>
    a.exam_date.localeCompare(b.exam_date)
  )
}

function nextScheduledAppointment(exam) {
  const appts = sortedAppointments(exam)
  return (
    appts.find((a) => a.outcome === 'scheduled' && (daysUntil(a.exam_date) ?? -1) >= 0) ||
    appts.find((a) => a.outcome === 'scheduled') ||
    null
  )
}

function parseNumericGrade(grade) {
  if (!grade) return null
  const m = String(grade).trim().match(/^(\d{1,2})\s*(l|lode)?$/i)
  if (!m) return null
  const n = Number(m[1])
  return n >= 18 && n <= 30 ? n : null
}

function donutSVG(pct, color, label) {
  const val = pct ?? 0
  return `
    <svg viewBox="0 0 36 36" role="img" aria-label="${esc(label)} ${pct != null ? pct + '%' : ''}">
      <circle cx="18" cy="18" r="15.9155" fill="none" stroke="var(--border)" stroke-width="4.5" />
      <circle
        cx="18" cy="18" r="15.9155" fill="none"
        stroke="${esc(color)}" stroke-width="4.5"
        stroke-dasharray="${val} ${100 - val}"
        transform="rotate(-90 18 18)"
      />
      <text x="18" y="20.6" text-anchor="middle" font-size="8" font-weight="800" fill="var(--text)">
        ${pct != null ? pct + '%' : '—'}
      </text>
    </svg>
  `
}

export async function renderExams(root) {
  root.innerHTML = `
    <main>
      <header class="topbar">
        <a href="#home" class="back">‹ Home</a>
        <strong>Esami</strong>
        <span></span>
      </header>
      <p id="ex-status" class="muted">Caricamento…</p>
      <div id="ex-body"></div>
    </main>
  `

  const status = root.querySelector('#ex-status')
  const body = root.querySelector('#ex-body')

  try {
    await refresh(status, body)
  } catch (err) {
    status.textContent = 'Errore: ' + err.message
  }
}

async function refresh(status, body) {
  const [subjects, exams] = await Promise.all([listAllSubjects(), listExams()])
  const subjectIds = [...new Set(exams.map((e) => e.subject_id).filter(Boolean))]
  const items = await listItemsForSubjects(subjectIds)

  const progressBySubject = {}
  for (const sid of subjectIds) {
    progressBySubject[sid] = subjectProgress(buildTree(items.filter((i) => i.subject_id === sid)))
  }

  const passedExams = exams.filter((e) => e.status === 'passed')
  let passedCfu = 0
  let weightedSum = 0
  let weightedCfu = 0
  for (const e of passedExams) {
    const cfu = Number(e.cfu ?? e.subjects?.cfu ?? 0)
    if (cfu > 0) passedCfu += cfu
    const g = parseNumericGrade(e.grade)
    if (g != null && cfu > 0) {
      weightedSum += g * cfu
      weightedCfu += cfu
    }
  }
  const avg = weightedCfu > 0 ? (weightedSum / weightedCfu).toFixed(2) : null
  const summaryParts = [
    `${exams.filter((e) => e.status === 'upcoming').length} da sostenere`,
    `${exams.filter((e) => e.status === 'backlog').length} arretrati`,
    `${passedExams.length} superati`,
  ]
  if (passedCfu > 0) summaryParts.push(`${passedCfu} CFU`)
  if (avg) summaryParts.push(`Media ${avg}`)
  status.textContent = summaryParts.join(' · ')

  draw(status, body, { subjects, exams, progressBySubject, error: '' })
}

function renderOverviewHTML(exams, progressBySubject) {
  const active = exams
    .filter((e) => e.status !== 'passed')
    .map((e) => ({ exam: e, next: nextScheduledAppointment(e) }))
    .sort((a, b) => {
      if (a.next && b.next) return a.next.exam_date.localeCompare(b.next.exam_date)
      return a.next ? -1 : b.next ? 1 : 0
    })

  if (!active.length) return ''

  return `
    <div class="ex-overview">
      ${active
        .map(({ exam, next }) => {
          const color = exam.subjects?.color || '#4f8cff'
          const pct = exam.subject_id ? progressBySubject[exam.subject_id] ?? null : null
          const info = next
            ? `${formatDateShort(next.exam_date).replace(/ \d{4}$/, '')} · ${countdownText(next.exam_date)}`
            : exam.status === 'backlog'
              ? 'Arretrato'
              : 'Nessun appello'
          return `
            <button type="button" class="ex-mini" data-jump="exam-${exam.id}">
              ${donutSVG(pct, color, exam.title)}
              <strong style="color:${esc(color)}">${esc(exam.title)}</strong>
              <small>${esc(info)}</small>
            </button>
          `
        })
        .join('')}
    </div>
  `
}

function renderExamCardHTML(exam, progressBySubject) {
  const color = exam.subjects?.color || '#4f8cff'
  const cfu = exam.cfu ?? exam.subjects?.cfu
  const pct = exam.subject_id ? progressBySubject[exam.subject_id] ?? null : null
  const appts = sortedAppointments(exam)

  return `
    <article class="ex-card" id="exam-${exam.id}" style="--c:${esc(color)}">
      <div class="ex-head">
        <span class="dot" style="background:${esc(color)}"></span>
        <strong class="ex-title">${esc(exam.title)}</strong>
        ${cfu ? `<span class="badge">${esc(cfu)} CFU</span>` : ''}
        ${
          exam.subject_id
            ? `<a class="ex-prog-link" href="#programma/${exam.subject_id}">
                 Programma${pct != null ? ` · <span style="color:${pctColor(pct)}">${pct}%</span>` : ''}
               </a>`
            : ''
        }
        <button type="button" class="ghost" data-exam-del="${exam.id}" aria-label="Elimina esame">✕</button>
      </div>

      <div class="ex-meta">
        <select data-exam-status="${exam.id}" aria-label="Stato esame">
          ${EXAM_STATUSES.map(
            (s) => `<option value="${s.id}" ${s.id === exam.status ? 'selected' : ''}>${s.label}</option>`
          ).join('')}
        </select>
        <input
          type="text"
          class="ex-grade"
          data-exam-grade="${exam.id}"
          value="${esc(exam.grade || '')}"
          placeholder="Voto (es. 28, 30L)"
          aria-label="Voto"
        />
        <input
          type="text"
          class="ex-notes"
          data-exam-notes="${exam.id}"
          value="${esc(exam.notes || '')}"
          placeholder="Note (docente, modalità, ecc.)"
          aria-label="Note"
        />
      </div>

      <div class="ex-appts">
        ${
          appts.length
            ? appts
                .map((a) => {
                  const timeStr = a.exam_time ? ` · ${a.exam_time.slice(0, 5)}` : ''
                  const locStr = a.location ? ` · ${esc(a.location)}` : ''
                  const cd = a.outcome === 'scheduled' ? countdownText(a.exam_date) : ''
                  const pastWarn =
                    a.outcome === 'scheduled' && (daysUntil(a.exam_date) ?? 0) < 0 ? ' is-past' : ''
                  return `
                    <div class="ex-appt${pastWarn}">
                      <span class="ex-appt-label">${esc(a.label)}</span>
                      <span class="ex-appt-date">${formatDateShort(a.exam_date)}${timeStr}${locStr}</span>
                      ${cd ? `<span class="badge">${esc(cd)}</span>` : ''}
                      <select data-appt-outcome="${a.id}" data-exam-id="${exam.id}" data-appt-date="${a.exam_date}" aria-label="Esito appello">
                        ${APPT_OUTCOMES.map(
                          (o) =>
                            `<option value="${o.id}" ${o.id === a.outcome ? 'selected' : ''}>${o.label}</option>`
                        ).join('')}
                      </select>
                      <button type="button" class="ghost" data-appt-del="${a.id}" aria-label="Elimina appello">✕</button>
                    </div>
                  `
                })
                .join('')
            : '<p class="muted ex-no-appts">Nessun appello registrato.</p>'
        }

        <form class="ex-add-appt" data-add-appt="${exam.id}">
          <input name="label" value="${appts.length + 1}° appello" placeholder="Etichetta" aria-label="Etichetta appello" required />
          <input name="exam_date" type="date" aria-label="Data appello" required />
          <input name="exam_time" type="time" aria-label="Ora appello" />
          <input name="location" type="text" placeholder="Aula/Note" aria-label="Luogo appello" />
          <button type="submit">+ Appello</button>
        </form>
      </div>
    </article>
  `
}

function renderGroupHTML(title, emptyText, list, progressBySubject) {
  return `
    <section class="card">
      <h2>${title} (${list.length})</h2>
      ${
        list.length
          ? `<div class="stack">${list.map((e) => renderExamCardHTML(e, progressBySubject)).join('')}</div>`
          : `<p class="muted">${emptyText}</p>`
      }
    </section>
  `
}

function draw(status, body, state) {
  const upcoming = state.exams.filter((e) => e.status === 'upcoming')
  const backlog = state.exams.filter((e) => e.status === 'backlog')
  const passed = state.exams.filter((e) => e.status === 'passed')

  body.innerHTML = `
    ${renderOverviewHTML(state.exams, state.progressBySubject)}
    ${state.error ? `<p class="muted tt-err">${esc(state.error)}</p>` : ''}
    ${renderGroupHTML('Esami da sostenere', 'Nessun esame da sostenere.', upcoming, state.progressBySubject)}
    ${renderGroupHTML('Esami arretrati', 'Nessun esame arretrato.', backlog, state.progressBySubject)}
    ${renderGroupHTML('Esami superati', 'Nessun esame ancora superato.', passed, state.progressBySubject)}

    <section class="card">
      <h2>Nuovo esame</h2>
      <form id="exam-form" class="stack">
        <select name="subject_id" aria-label="Materia collegata">
          <option value="">Nessuna materia collegata (manuale / arretrato)</option>
          ${state.subjects
            .map(
              (s) =>
                `<option value="${s.id}" data-name="${esc(s.name)}" data-cfu="${s.cfu ?? ''}">${esc(s.name)}${s.cfu ? ` (${s.cfu} CFU)` : ''}</option>`
            )
            .join('')}
        </select>
        <div class="row">
          <input name="title" placeholder="Nome esame (es. Analisi Matematica 1)" required />
          <input name="cfu" type="number" step="0.5" min="0" placeholder="CFU" style="flex:0 1 90px" />
          <select name="status" aria-label="Stato">
            ${EXAM_STATUSES.map((s) => `<option value="${s.id}">${s.label}</option>`).join('')}
          </select>
        </div>
        <div class="row ex-dates-row">
          <label class="ex-date-field">
            <span class="muted">1° appello</span>
            <input name="first_date" type="date" />
          </label>
          <label class="ex-date-field">
            <span class="muted">2° appello</span>
            <input name="second_date" type="date" />
          </label>
        </div>
        <input name="notes" placeholder="Note (facoltativo)" />
        <button type="submit">Aggiungi esame</button>
        <p id="exam-form-msg" class="muted"></p>
      </form>
    </section>
  `

  body.querySelectorAll('[data-jump]').forEach((btn) =>
    btn.addEventListener('click', () => {
      document.getElementById(btn.dataset.jump)?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    })
  )

  const form = body.querySelector('#exam-form')
  const formMsg = body.querySelector('#exam-form-msg')
  const subjectSelect = form.querySelector('[name="subject_id"]')

  subjectSelect.addEventListener('change', () => {
    const opt = subjectSelect.selectedOptions[0]
    if (!opt || !opt.value) return
    if (!form.title.value.trim() || form.title.dataset.auto === '1') {
      form.title.value = opt.dataset.name || ''
      form.title.dataset.auto = '1'
    }
    if (!form.cfu.value || form.cfu.dataset.auto === '1') {
      form.cfu.value = opt.dataset.cfu || ''
      form.cfu.dataset.auto = '1'
    }
  })
  form.title.addEventListener('input', () => delete form.title.dataset.auto)
  form.cfu.addEventListener('input', () => delete form.cfu.dataset.auto)

  form.addEventListener('submit', async (e) => {
    e.preventDefault()
    formMsg.textContent = ''
    try {
      const created = await addExam({
        subject_id: form.subject_id.value || null,
        title: form.title.value.trim(),
        cfu: form.cfu.value ? Number(form.cfu.value) : null,
        status: form.status.value,
        notes: form.notes.value.trim() || null,
      })
      const appts = []
      if (form.first_date.value) appts.push(['1° appello', form.first_date.value])
      if (form.second_date.value) appts.push(['2° appello', form.second_date.value])
      for (const [label, exam_date] of appts) {
        await addExamAppointment(created.id, { label, exam_date })
      }
      await refresh(status, body)
    } catch (err) {
      formMsg.textContent = 'Errore: ' + err.message
    }
  })

  body.querySelectorAll('[data-exam-status]').forEach((sel) =>
    sel.addEventListener('change', async () => {
      try {
        await updateExam(sel.dataset.examStatus, { status: sel.value })
        await refresh(status, body)
      } catch (err) {
        state.error = 'Errore: ' + err.message
        draw(status, body, state)
      }
    })
  )

  body.querySelectorAll('[data-exam-grade]').forEach((inp) =>
    inp.addEventListener('change', async () => {
      try {
        const grade = inp.value.trim() || null
        await updateExam(inp.dataset.examGrade, { grade })
        await refresh(status, body)
      } catch (err) {
        state.error = 'Errore: ' + err.message
        draw(status, body, state)
      }
    })
  )

  body.querySelectorAll('[data-exam-notes]').forEach((inp) =>
    inp.addEventListener('change', async () => {
      try {
        await updateExam(inp.dataset.examNotes, { notes: inp.value.trim() || null })
      } catch (err) {
        state.error = 'Errore: ' + err.message
        draw(status, body, state)
      }
    })
  )

  body.querySelectorAll('[data-exam-del]').forEach((btn) =>
    btn.addEventListener('click', async () => {
      if (!confirm('Eliminare questo esame e tutti i suoi appelli?')) return
      try {
        await deleteExam(btn.dataset.examDel)
        await refresh(status, body)
      } catch (err) {
        state.error = 'Errore: ' + err.message
        draw(status, body, state)
      }
    })
  )

  body.querySelectorAll('[data-add-appt]').forEach((f) =>
    f.addEventListener('submit', async (e) => {
      e.preventDefault()
      try {
        await addExamAppointment(f.dataset.addAppt, {
          label: f.label.value.trim() || 'Appello',
          exam_date: f.exam_date.value,
          exam_time: f.exam_time.value || null,
          location: f.location.value.trim() || null,
        })
        await refresh(status, body)
      } catch (err) {
        state.error = 'Errore: ' + err.message
        draw(status, body, state)
      }
    })
  )

  body.querySelectorAll('[data-appt-outcome]').forEach((sel) =>
    sel.addEventListener('change', async () => {
      try {
        await updateExamAppointment(sel.dataset.apptOutcome, { outcome: sel.value })
        if (sel.value === 'passed') {
          await updateExam(sel.dataset.examId, {
            status: 'passed',
            passed_on: sel.dataset.apptDate || null,
          })
        }
        await refresh(status, body)
      } catch (err) {
        state.error = 'Errore: ' + err.message
        draw(status, body, state)
      }
    })
  )

  body.querySelectorAll('[data-appt-del]').forEach((btn) =>
    btn.addEventListener('click', async () => {
      try {
        await deleteExamAppointment(btn.dataset.apptDel)
        await refresh(status, body)
      } catch (err) {
        state.error = 'Errore: ' + err.message
        draw(status, body, state)
      }
    })
  )
}
