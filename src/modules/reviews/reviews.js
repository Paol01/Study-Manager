import { listAllProgramItems, listAllSubjects, listExams, listReviews } from '../../services/database.js'
import { shiftISO } from '../../utils/daily.js'
import { esc } from '../../utils/html.js'
import { sceneData } from '../../utils/scene.js'
import { obsidianUrl } from '../../utils/obsidian.js'
import { nextReview, planExams, reviewsLeft } from '../../utils/plan.js'
import { clock, isOnManyNotes, itemsMinutes, itemTitle, kindOf } from '../plan/format.js'
import { bindRatings, reviewHTML } from '../plan/review.js'
import { computeRest, setItemDone } from '../plan/state.js'
import { loadPlan } from '../sessions/plan-link.js'
import { formatHours } from '../timetable/format.js'

// I ripassi sono quelli del Piano di studio: qui si vedono tutti insieme, si aprono le carte e si
// segna com'è andata. Spuntarne uno qui o nel Piano è la stessa cosa.

const DAYS_VISIBLE = 5
const HISTORY_VISIBLE = 8

const byDay = (iso, options) => new Date(iso + 'T12:00:00').toLocaleDateString('it-IT', options)
const longDate = (iso) => byDay(iso, { weekday: 'long', day: 'numeric', month: 'long' })
const shortDate = (iso) => byDay(iso, { day: 'numeric', month: 'short' })

const isReview = (item) => ['ripasso', 'mescolate', 'rifai'].includes(item.type)
const topicsCount = (n) => (n ? `${n} ${n === 1 ? 'argomento' : 'argomenti'}` : 'ancora nessuno')

export async function renderReviews(root) {
  root.innerHTML = `
    <main class="pl-page rev-page">
      <div class="bento-grid">
        <section class="card bento-hero">
          <div class="bento-hero-inner">
            <div class="bento-hero-left">
              <div class="bento-date-badge st-hero-badge">Ripassi</div>
              <div class="bento-hero-sub"><span id="rev-status" class="muted">Caricamento…</span></div>
            </div>
          </div>
        </section>
        <div id="rev-body"></div>
      </div>
    </main>
  `
  const status = root.querySelector('#rev-status')
  const body = root.querySelector('#rev-body')
  try {
    const [subjects, items, exams] = await Promise.all([listAllSubjects(), listAllProgramItems(), listExams()])
    const plan = await loadPlan({ exams, subjects, items })
    const state = { plan, history: await loadHistory(), busy: false, error: '' }
    if (body.isConnected) draw(status, body, state)
  } catch (err) {
    status.textContent = 'Errore: ' + err.message
  }
}

const loadHistory = async () => (await listReviews()).filter((r) => r.status === 'completed').reverse()

function draw(status, body, state) {
  const { plan } = state
  const today = (plan?.planDay?.items || []).filter(isReview)
  sceneData('ripassi', { plan, isReview })
  status.textContent = plan ? summary(today) : 'I ripassi partono dal Piano di studio.'
  body.innerHTML = `
    ${state.error ? `<p class="muted tt-err" role="alert">${esc(state.error)}</p>` : ''}
    <div class="pl-cols">
      <div>
        ${
          plan
            ? todayHTML(plan, today) + nextHTML(plan)
            : `<section class="card"><p>Non c’è nessun esame da programmare. Aggiungi un appello in <a class="rev-link" href="#esami">Esami</a> e scegli la materia nel <a class="rev-link" href="#piano">Piano</a>: i ripassi arrivano da soli.</p></section>`
        }
      </div>
      <aside>
        ${plan ? topicsHTML(plan) : ''}
        ${historyHTML(state.history)}
      </aside>
    </div>`
  if (plan) bind(status, body, state)
}

function summary(today) {
  const open = today.filter((i) => !i.done)
  if (open.length) return `Oggi ${formatHours(itemsMinutes(open))} di ripasso.`
  return today.length ? 'Per oggi hai ripassato tutto.' : 'Oggi niente da ripassare.'
}

const subjectOf = (plan, id) => plan.subjects.get(id) || { name: 'Materia', color: '#888' }
const colorOf = (plan, id) => `--subj:${esc(subjectOf(plan, id).color || '#888')}`

function todayHTML(plan, items) {
  return `
    <section class="card pl-day">
      <div class="pl-day-head"><h2>Oggi</h2>${items.length ? `<span class="muted">${formatHours(itemsMinutes(items))}</span>` : ''}</div>
      ${
        items.length
          ? `<ul class="pl-acts">${items.map((i) => itemHTML(plan, i)).join('')}</ul>`
          : `<p class="muted">Ogni argomento finito nel Piano arriva qui subito con le sue flashcard, poi dopo 2, 7 e 18 giorni.</p>`
      }
    </section>`
}

function itemHTML(plan, item) {
  return `
    <li class="pl-act${item.done ? ' is-done' : ''}" style="${colorOf(plan, item.subject_id)}">
      <h3>${esc(isOnManyNotes(item) ? kindOf(item) : itemTitle(plan.notes, item))}</h3>
      <p class="pl-meta">${esc(subjectOf(plan, item.subject_id).name)} · ${isOnManyNotes(item) ? '' : `${kindOf(item)} · `}${formatHours(itemsMinutes([item]))}</p>
      <ul class="pl-rows">
        <li class="pl-row${item.done ? ' is-done' : ''}">
          <label class="pl-time"><input type="checkbox" data-done="${item.id}" ${item.done ? 'checked' : ''} aria-label="Fatto dalle ${clock(item.start)} alle ${clock(item.end)}" />${clock(item.start)}–${clock(item.end)}</label>
          <div class="pl-topics">${reviewHTML(plan, item)}</div>
        </li>
      </ul>
    </li>`
}

// Ripassi dei prossimi giorni, come li prevede il Piano
function nextHTML(plan) {
  const days = plan.rest.days
    .map(({ day, items }) => ({ day, items: items.filter((i) => i.type === 'rifai' || (i.type === 'ripasso' && !i.fresh)) }))
    .filter((d) => d.items.length)
  if (!days.length) return ''
  const row = ({ day, items }) => `
    <li>
      <h3>${day === shiftISO(plan.today, 1) ? 'Domani' : longDate(day)}</h3>
      ${items
        .map((i) => {
          const titles = i.note_ids.map((id) => plan.notes.find((n) => n.id === id)?.title).filter(Boolean)
          return `<p style="${colorOf(plan, i.subject_id)}"><strong>${esc(subjectOf(plan, i.subject_id).name)}</strong> <span class="muted">${i.type === 'rifai' ? 'Esercizi da rifare · ' : ''}${formatHours(itemsMinutes([i]))}</span><br />${esc(titles.join(' · '))}</p>`
        })
        .join('')}
    </li>`
  const rest = days.slice(DAYS_VISIBLE)
  return `
    <section class="card">
      <div class="pl-day-head"><h2>Prossimi giorni</h2></div>
      <ul class="rev-days">${days.slice(0, DAYS_VISIBLE).map(row).join('')}</ul>
      ${rest.length ? `<details class="pl-more"><summary>Fino agli esami: altri ${rest.length} giorni</summary><ul class="rev-days">${rest.map(row).join('')}</ul></details>` : ''}
      <p class="muted pl-hint">Si aggiornano da soli con il <a class="rev-link" href="#piano">Piano</a>. Quasi ogni giorno ci sono anche 10-20 minuti di carte mescolate.</p>
    </section>`
}

// A che punto è ogni argomento di teoria già finito
function topicsHTML(plan) {
  const subjects = planExams(plan.exams, plan.today).map(({ subjectId }) => ({
    subjectId,
    notes: plan.notes.filter((n) => n.subject_id === subjectId && n.kind === 'teoria' && n.finished_on),
  }))
  const text = (n) => {
    const next = nextReview(n)
    if (!next) return 'ripassi finiti'
    const left = reviewsLeft(n)
    return `${left === 1 ? 'ultimo ripasso' : `${left} ripassi, il prossimo`} ${next <= plan.today ? 'da fare adesso' : `il ${shortDate(next)}`}`
  }
  return `
    <section class="card rev-topics">
      <h2>Argomenti finiti</h2>
      ${subjects
        .map(({ subjectId, notes }) => {
          const head = `<strong>${esc(subjectOf(plan, subjectId).name)}</strong> <span class="muted">${topicsCount(notes.length)}</span>`
          return notes.length
            ? `<details style="${colorOf(plan, subjectId)}"><summary>${head}</summary>
                <ul>${notes.map((n) => `<li><a href="${esc(obsidianUrl(n.vault_path))}" title="Apri in Obsidian">${esc(n.title)}</a><small class="muted">${text(n)}</small></li>`).join('')}</ul>
              </details>`
            : `<p style="${colorOf(plan, subjectId)}">${head}</p>`
        })
        .join('')}
    </section>`
}

function historyHTML(history) {
  if (!history.length) return ''
  const row = (r) => `
    <li><span>${esc(r.program_items?.title || 'Argomento')}</span>
      <small class="muted">${shortDate(r.due_date)}${r.ratingLabel ? ` · ${esc(r.ratingLabel)}` : ''}</small></li>`
  const rest = history.slice(HISTORY_VISIBLE)
  return `
    <section class="card rev-topics">
      <h2>Già ripassati</h2>
      <ul>${history.slice(0, HISTORY_VISIBLE).map(row).join('')}</ul>
      ${rest.length ? `<details class="pl-more"><summary>e altri ${rest.length}</summary><ul>${rest.map(row).join('')}</ul></details>` : ''}
    </section>`
}

function bind(status, body, state) {
  // Un salvataggio alla volta
  const save = async (change) => {
    if (state.busy) return
    state.busy = true
    body.querySelectorAll('button, input').forEach((el) => (el.disabled = true))
    try {
      await change()
      computeRest(state.plan)
      state.history = await loadHistory()
      state.error = ''
    } catch (err) {
      state.error = 'Errore: ' + err.message
    }
    state.busy = false
    if (body.isConnected) draw(status, body, state)
  }
  body
    .querySelectorAll('[data-done]')
    .forEach((box) => box.addEventListener('change', () => save(() => setItemDone(state.plan, box.dataset.done, box.checked))))
  bindRatings(body, state.plan, save)
}
