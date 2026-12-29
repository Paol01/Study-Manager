import { esc } from '../../utils/html.js'
import { planExams } from '../../utils/plan.js'
import { GOAL_STEP, goalsOf, GOALS } from '../../utils/plan-goals.js'

// Barre «Quanto vuoi preparare» in cima al Piano: un obiettivo per teoria, esercizi e ripassi di ogni esame.
// Il pieno della barra dice dove si arriva con le ore dell'Orario.

const HINTS = {
  teoria: 'Le lezioni da riguardare e riscrivere',
  esercizi: 'Esercizi, codice, quesiti e domande di teoria',
  ripassi: 'Ripasso della teoria, memorizzazione e flashcard',
}
// Riquadro aperto o chiuso: resta come lo si è lasciato
const OPEN_KEY = 'sm-obiettivi'
const isOpen = () => (localStorage.getItem(OPEN_KEY) ?? (innerWidth > 640 ? 'aperto' : 'chiuso')) === 'aperto'
// Attesa dopo l'ultimo spostamento: si salvano insieme le barre mosse una dopo l'altra
const WAIT_MS = 700

// «l’80%», «il 35%» con la preposizione: «arrivi all’80%»
export const toPercent = (n) => `${[1, 8, 11].includes(n) || (n >= 80 && n < 90) ? 'all’' : 'al '}${n}%`

// isShort: le ore non bastano. Senza, la differenza viene solo dai capitoli, che si tengono o si tolgono interi
function resultText(goal, reach, isShort) {
  if (reach === goal) return 'ci arrivi'
  return isShort ? `con le tue ore ${reach}%` : `arrivi ${toPercent(reach)}`
}

function barHTML(exam, name, key, goal, reach, isShort) {
  return `
    <label class="pl-goal-bar" title="${HINTS[key]}">
      <span class="pl-goal-name">${GOALS[key]}</span>
      <input type="range" min="0" max="100" step="${GOAL_STEP}" value="${goal}" data-goal="${key}" data-of-exam="${exam.id}"
        style="--goal:${goal / 100};--reach:${reach / 100}" aria-label="${GOALS[key]} di ${name}: quanto vuoi preparare" aria-valuetext="${goal}%" />
      <span class="pl-goal-text"><strong>${goal}%</strong> <span class="muted">${resultText(goal, reach, isShort)}</span></span>
    </label>`
}

export function goalsHTML(state, { nameOf, colorOf }) {
  const planned = planExams(state.exams, state.today).filter((e) => state.rest.reach.has(e.subjectId))
  const exams = planned
    .map((e) => ({ ...e, exam: state.exams.find((x) => x.subject_id === e.subjectId && !x.plan_excluded && x.status !== 'passed') }))
    // Una materia senza note non ha niente da scegliere
    .filter((e) => e.exam && Object.values(state.rest.reach.get(e.subjectId)).some((r) => r !== null))
  if (!exams.length) return ''
  return `
    <details class="card pl-goals" ${isOpen() ? 'open' : ''}>
      <summary><h2>Quanto vuoi preparare</h2></summary>
      <p class="muted">Trascina le barre fino al tuo obiettivo. La parte piena è dove arrivi con le tue ore, contando quello che hai già fatto; quello che manca va nel riquadro «Per arrivare al tuo obiettivo». Se abbassi una barra si tolgono per primi gli argomenti che escono di rado.</p>
      ${exams
        .map(({ exam, goals, subjectId }) => {
          const reach = state.rest.reach.get(subjectId)
          const { missingTheory, missingPhases, shares } = state.rest
          const isShort = { teoria: missingTheory.get(subjectId) > 0, esercizi: shares.get(subjectId) < 100, ripassi: missingPhases.get(subjectId) > 0 }
          const name = esc(nameOf(subjectId))
          return `
            <div class="pl-goal-exam" role="group" aria-label="${name}" style="${colorOf(subjectId)}">
              <h3>${name}</h3>
              ${Object.keys(GOALS)
                .filter((key) => reach[key] !== null)
                .map((key) => barHTML(exam, name, key, goals[key], reach[key], isShort[key]))
                .join('')}
            </div>`
        })
        .join('')}
    </details>`
}

// saveGoals(changes): salva gli obiettivi nuovi, [[id esame, plan_goals]], e rifà il piano
export function bindGoals(body, state, saveGoals) {
  const box = body.querySelector('.pl-goals')
  if (!box) return
  box.addEventListener('toggle', () => localStorage.setItem(OPEN_KEY, box.open ? 'aperto' : 'chiuso'))
  let timer = null
  const drafts = new Map()
  const send = () => {
    if (!drafts.size) return
    const changes = [...drafts]
    drafts.clear()
    // Il piano si ridisegna: chi usa la tastiera resta sulla sua barra
    const { goal, ofExam } = document.activeElement?.dataset || {}
    saveGoals(changes, () => goal && body.querySelector(`[data-goal="${goal}"][data-of-exam="${ofExam}"]`)?.focus({ preventScroll: true }))
  }
  const wait = () => {
    clearTimeout(timer)
    timer = setTimeout(send, WAIT_MS)
  }
  box.querySelectorAll('[data-goal]').forEach((input) => {
    input.addEventListener('pointerdown', () => clearTimeout(timer))
    input.addEventListener('input', () => {
      clearTimeout(timer)
      const value = Number(input.value)
      input.style.setProperty('--goal', value / 100)
      input.setAttribute('aria-valuetext', `${value}%`)
      const text = input.parentElement.querySelector('.pl-goal-text')
      text.querySelector('strong').textContent = `${value}%`
      text.querySelector('.muted').textContent = ''
    })
    input.addEventListener('change', () => {
      const id = input.dataset.ofExam
      const old = goalsOf(state.exams.find((e) => e.id === id).plan_goals)
      drafts.set(id, { ...old, ...drafts.get(id), [input.dataset.goal]: Number(input.value) })
      wait()
    })
    // Una barra toccata senza spostarla non deve bloccare quelle mosse prima
    input.addEventListener('pointerup', () => drafts.size && wait())
  })
}
