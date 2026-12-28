import {
  listAllSubjects,
  listAllProgramItems,
  listTasks,
  addTask,
  updateTask,
  deleteTask,
  addTaskSubitem,
  updateTaskSubitem,
  deleteTaskSubitem,
  listReviews,
  listStudySessions,
  listExams,
  listAnnotations,
} from '../../services/database.js'
import { daysBetween, shiftISO, todayISO } from '../../utils/daily.js'
import { MESI } from '../../utils/dates.js'
import { esc } from '../../utils/html.js'
import { sceneData } from '../../utils/scene.js'
import { subjectOptions, topicOptions } from '../../utils/options.js'
import { BUCKETS, PRIORITIES, agendaEntries, bucketOf, compareEntries, suggestTasks } from '../../utils/todos.js'
import { askConfirm } from '../../utils/confirm.js'

const VIEW_KEY = 'sm-todos-view'
const SUGGESTIONS_VISIBLE = 3
const TYPE_LABELS = { review: 'Ripasso', session: 'Sessione', exam: 'Esame' }

function emptyDraft() {
  return { title: '', subject_id: '', program_item_id: '', priority: 'medium', due_date: '', estimated_hours: '' }
}

function loadView() {
  try {
    const saved = JSON.parse(localStorage.getItem(VIEW_KEY)) || {}
    return { groupBy: saved.groupBy === 'subject' ? 'subject' : 'when', showOthers: saved.showOthers !== false }
  } catch {
    return { groupBy: 'when', showOthers: true }
  }
}

function saveView({ groupBy, showOthers }) {
  localStorage.setItem(VIEW_KEY, JSON.stringify({ groupBy, showOthers }))
}

function formatDay(iso) {
  const [, m, d] = iso.split('-').map(Number)
  return `${d} ${MESI[m - 1].slice(0, 3).toLowerCase()}`
}

function dueLabel(days) {
  if (days < 0) return `In ritardo di ${-days} g`
  if (days === 0) return 'Oggi'
  if (days === 1) return 'Domani'
  return `Tra ${days} g`
}

function formatHours(hours) {
  return `${Number(hours.toFixed(1)).toLocaleString('it-IT')} h`
}

function subitemsOf(task) {
  return [...(task.task_subitems || [])].sort((a, b) => a.position - b.position)
}

function totalHours(entries) {
  return entries.reduce((sum, e) => sum + Number(e.task?.estimated_hours || 0), 0)
}

export async function renderTodos(root) {
  root.innerHTML = `
    <main class="td-page">
      <div class="bento-grid">
        <section class="card bento-hero">
          <div class="bento-hero-inner">
            <div class="bento-hero-left">
              <div class="bento-date-badge st-hero-badge">Cose da fare</div>
              <div class="bento-hero-sub"><span id="td-status" class="muted">Caricamento…</span></div>
            </div>
            <div class="pill stats" id="td-stats" hidden></div>
          </div>
        </section>
        <div id="td-body" class="bento-main-split" hidden>
          <div class="bento-col">
            <section class="card" id="td-compose"></section>
            <section class="card" id="td-list"></section>
          </div>
          <div class="bento-col">
            <section class="card" id="td-suggest"></section>
            <section class="card" id="td-done"></section>
          </div>
        </div>
      </div>
    </main>
  `

  const status = root.querySelector('#td-status')
  try {
    const [subjects, items, tasks, reviews, sessions, exams, annotations] = await Promise.all([
      listAllSubjects(),
      listAllProgramItems(),
      listTasks(),
      listReviews().catch(() => []),
      listStudySessions().catch(() => []),
      listExams().catch(() => []),
      listAnnotations().catch(() => []),
    ])
    // Nel frattempo l'utente può aver cambiato pagina
    if (!status.isConnected) return
    const state = {
      subjects,
      items,
      tasks,
      reviews,
      sessions,
      exams,
      annotations,
      ...loadView(),
      filterSubject: 'all',
      openId: null,
      moreSuggestions: new Set(),
      suggestionGroups: [],
      showDone: false,
      draft: emptyDraft(),
      error: '',
    }
    // Il contenitore della pagina resta lo stesso tra una rotta e l'altra: si lavora su <main>
    const page = root.querySelector('.td-page')
    page.querySelector('#td-body').hidden = false
    drawCompose(page, state)
    draw(page, state)
    bindCompose(page, state)
    bindTasks(page, state)
    bindSuggestions(page, state)
  } catch (err) {
    status.textContent = 'Errore: ' + err.message
  }
}

// Esegue una modifica, ricarica le attività e ridisegna. Restituisce false se è fallita.
async function run(page, state, action) {
  state.error = ''
  try {
    await action()
    state.tasks = await listTasks()
  } catch (err) {
    state.error = 'Errore: ' + err.message
  }
  draw(page, state)
  return !state.error
}

/* --- Opzioni dei menu a tendina --- */

function priorityOptions(selected) {
  return Object.entries(PRIORITIES)
    .map(([id, p]) => `<option value="${id}" ${id === selected ? 'selected' : ''}>${p.label}</option>`)
    .join('')
}

function quickDatesHTML(selected) {
  const today = todayISO()
  return [
    { label: 'Oggi', value: today },
    { label: 'Domani', value: shiftISO(today, 1) },
    { label: 'Tra una settimana', value: shiftISO(today, 7) },
    { label: 'Nessuna', value: '' },
  ]
    .map(
      (q) =>
        `<button type="button" class="td-chip${q.value === (selected || '') ? ' active' : ''}" data-quick="${q.value}">${q.label}</button>`
    )
    .join('')
}

/* --- Nuova attività --- */

function drawCompose(page, state) {
  const d = state.draft
  page.querySelector('#td-compose').innerHTML = `
    <form id="td-form" class="td-form">
      <div class="td-form-main">
        <input type="text" name="title" value="${esc(d.title)}" placeholder="Cosa devi fare?" aria-label="Nuova attività" required />
        <button type="submit">Aggiungi</button>
      </div>
      <div class="td-dates">
        <span class="muted">Scadenza</span>
        ${quickDatesHTML(d.due_date)}
        <input type="date" name="due_date" value="${d.due_date}" aria-label="Scadenza" />
      </div>
      <div class="td-fields">
        <label>Materia <select name="subject_id">${subjectOptions(state.subjects, d.subject_id)}</select></label>
        <label>Argomento
          <select name="program_item_id" ${d.subject_id ? '' : 'disabled'}>${topicOptions(state.items, d.subject_id, d.program_item_id)}</select>
        </label>
        <label>Importanza <select name="priority">${priorityOptions(d.priority)}</select></label>
        <label>Ore stimate <input type="number" name="estimated_hours" value="${esc(d.estimated_hours)}" min="0" max="999" step="0.5" placeholder="—" /></label>
      </div>
    </form>
  `
}

/* --- Elenco --- */

function metaText(parts) {
  return esc(parts.filter(Boolean).join(' · '))
}

function dueBadge(entry, today) {
  if (!entry.date) return ''
  const days = daysBetween(today, entry.date)
  const tone = days < 0 ? ' badge-late' : days === 0 ? ' td-badge-today' : ''
  return `<span class="badge${tone}" title="${esc(formatDay(entry.date))}">${dueLabel(days)}</span>`
}

// Voce di un'altra sezione: si gestisce nella sua pagina
function otherRowHTML(entry, today) {
  return `
    <a class="td-row td-other" href="${entry.href}">
      <span class="td-mark"><span class="dot" style="background:${esc(entry.subject?.color || '#4f8cff')}"></span></span>
      <span class="td-text">
        <strong>${esc(entry.title)}</strong>
        <small class="muted">${metaText([TYPE_LABELS[entry.type], entry.subject?.name, entry.detail])}</small>
      </span>
      ${dueBadge(entry, today)}
      <span class="td-go">Apri ›</span>
    </a>
  `
}

function editorHTML(task, state) {
  return `
    <div class="td-edit">
      <div class="td-steps">
        ${subitemsOf(task)
          .map(
            (s) => `
          <div class="td-step${s.is_done ? ' done' : ''}">
            <input type="checkbox" data-sub-done="${s.id}" ${s.is_done ? 'checked' : ''} aria-label="Passo fatto: ${esc(s.title)}" />
            <input type="text" data-sub-title="${s.id}" value="${esc(s.title)}" aria-label="Titolo del passo" />
            <button type="button" class="td-x" data-sub-del="${s.id}" aria-label="Elimina passo: ${esc(s.title)}">✕</button>
          </div>`
          )
          .join('')}
        <form class="td-step" data-add-sub>
          <input type="text" name="title" placeholder="Dividi in passi più piccoli…" aria-label="Nuovo passo" required />
          <button type="submit" class="ghost">+ Passo</button>
        </form>
      </div>
      <label class="td-title-field">Titolo <input type="text" data-field="title" value="${esc(task.title)}" /></label>
      <div class="td-dates">
        <span class="muted">Scadenza</span>
        ${quickDatesHTML(task.due_date)}
        <input type="date" data-field="due_date" value="${task.due_date || ''}" aria-label="Scadenza" />
      </div>
      <div class="td-fields">
        <label>Materia <select data-field="subject_id">${subjectOptions(state.subjects, task.subject_id)}</select></label>
        <label>Argomento
          <select data-field="program_item_id" ${task.subject_id ? '' : 'disabled'}>${topicOptions(state.items, task.subject_id, task.program_item_id)}</select>
        </label>
        <label>Importanza <select data-field="priority">${priorityOptions(task.priority)}</select></label>
        <label>Ore stimate <input type="number" data-field="estimated_hours" value="${Number(task.estimated_hours) || ''}" min="0" max="999" step="0.5" placeholder="—" /></label>
      </div>
      <div class="td-edit-end">
        <button type="button" class="ghost" data-task-del>Elimina attività</button>
        <button type="button" class="ghost" data-toggle>Chiudi</button>
      </div>
    </div>
  `
}

function stepsHTML(task) {
  const steps = subitemsOf(task)
  if (!steps.length) return ''
  const done = steps.filter((s) => s.is_done).length
  const next = steps.find((s) => !s.is_done)
  return `
    <small class="td-prog">
      <span class="td-bar"><i style="width:${Math.round((100 * done) / steps.length)}%"></i></span>
      ${done}/${steps.length} passi${next ? ` · prossimo: ${esc(next.title)}` : ''}
    </small>
  `
}

function taskRowHTML(entry, state, today) {
  const { task } = entry
  const isOpen = state.openId === task.id
  const hours = Number(task.estimated_hours || 0)
  const topic = task.program_items?.title
  const meta = [
    task.subjects?.name || 'Senza materia',
    topic !== task.title && topic,
    hours > 0 && `circa ${formatHours(hours)}`,
  ]
  return `
    <article class="td-item${isOpen ? ' open' : ''}" data-task="${task.id}" style="--c:${esc(task.subjects?.color || '#4f8cff')}">
      <div class="td-row">
        <span class="td-mark"><input type="checkbox" data-task-done aria-label="Fatto: ${esc(task.title)}" /></span>
        <button type="button" class="td-text" data-toggle aria-expanded="${isOpen}" title="Passi e dettagli">
          <strong>${esc(task.title)}</strong>
          <small class="muted">${metaText(meta)}</small>
          ${stepsHTML(task)}
        </button>
        ${task.priority === 'high' ? '<span class="badge td-badge-high">Importante</span>' : ''}
        ${task.priority === 'low' ? '<span class="badge">Non urgente</span>' : ''}
        ${dueBadge(entry, today)}
        ${entry.date && entry.date < today ? '<button type="button" class="ghost td-move" data-move-today>Sposta a oggi</button>' : ''}
      </div>
      ${isOpen ? editorHTML(task, state) : ''}
    </article>
  `
}

function groupEntries(entries, state, today) {
  if (state.groupBy === 'subject') {
    return [...state.subjects, { id: null, name: 'Senza materia' }].map((s) => ({
      id: s.id,
      label: s.name,
      color: s.color,
      entries: entries.filter((e) => (e.subject?.id || null) === s.id),
    }))
  }
  return BUCKETS.map((b) => ({ ...b, entries: entries.filter((e) => bucketOf(e.date, today) === b.id) }))
}

function filterChipsHTML(entries, state) {
  const count = (id) => entries.filter((e) => (e.subject?.id || 'none') === id).length
  return [
    { id: 'all', label: 'Tutte', n: entries.length },
    ...state.subjects.map((s) => ({ id: s.id, label: s.name, color: s.color, n: count(s.id) })),
    { id: 'none', label: 'Senza materia', n: count('none') },
  ]
    .filter((c) => c.n || c.id === 'all' || c.id === state.filterSubject)
    .map(
      (c) => `
      <button type="button" class="td-chip${c.id === state.filterSubject ? ' active' : ''}" data-filter="${c.id}" aria-pressed="${c.id === state.filterSubject}">
        ${c.color ? `<span class="dot" style="background:${esc(c.color)}"></span>` : ''}${esc(c.label)} <b>${c.n}</b>
      </button>`
    )
    .join('')
}

function groupHTML(group, state, today) {
  const hours = totalHours(group.entries)
  const lateTasks = group.id === 'late' ? group.entries.filter((e) => e.type === 'task').length : 0
  return `
    <section class="td-group${group.id === 'late' ? ' is-late' : ''}">
      <h2>
        ${group.color ? `<span class="dot" style="background:${esc(group.color)}"></span>` : ''}${esc(group.label)}
        <span class="muted">${group.entries.length}${hours ? ` · circa ${formatHours(hours)}` : ''}</span>
        ${lateTasks > 1 ? '<button type="button" class="ghost td-move" data-move-all>Sposta tutte le attività a oggi</button>' : ''}
      </h2>
      ${group.entries.map((e) => (e.type === 'task' ? taskRowHTML(e, state, today) : otherRowHTML(e, today))).join('')}
    </section>
  `
}

function listHTML(state, allEntries, today) {
  const entries = state.showOthers ? allEntries : allEntries.filter((e) => e.type === 'task')
  const visible = entries
    .filter((e) => state.filterSubject === 'all' || (e.subject?.id || 'none') === state.filterSubject)
    .sort(compareEntries(today))
  const groups = groupEntries(visible, state, today).filter((g) => g.entries.length)
  const emptyText =
    state.filterSubject === 'all'
      ? 'Niente da fare. Scrivi una nuova attività qui sopra o prendine una dai suggerimenti.'
      : 'Niente da fare per questa materia.'

  return `
    <div class="td-tools">
      <div class="td-seg" role="group" aria-label="Raggruppa">
        <button type="button" data-group="when" aria-pressed="${state.groupBy === 'when'}">Per scadenza</button>
        <button type="button" data-group="subject" aria-pressed="${state.groupBy === 'subject'}">Per materia</button>
      </div>
      <label class="td-others"><input type="checkbox" data-others ${state.showOthers ? 'checked' : ''} /> Mostra anche ripassi, sessioni ed esami</label>
    </div>
    <div class="td-chips">${filterChipsHTML(entries, state)}</div>
    ${state.error ? `<p class="tt-err" role="alert">${esc(state.error)}</p>` : ''}
    ${groups.map((g) => groupHTML(g, state, today)).join('') || `<p class="muted td-empty">${emptyText}</p>`}
  `
}

/* --- Colonna laterale --- */

function suggestionGroupHTML(group, state, today) {
  const { subject, suggestions } = group
  const showAll = state.moreSuggestions.has(subject.id)
  const visible = showAll ? suggestions : suggestions.slice(0, SUGGESTIONS_VISIBLE)
  const days = group.examDate ? daysBetween(today, group.examDate) : null
  const examText = days === 0 ? 'esame oggi' : days === 1 ? 'esame domani' : `esame tra ${days} g`
  return `
    <div class="td-sug" data-sug-subject="${subject.id}">
      <div class="td-sug-head">
        <span class="dot" style="background:${esc(subject.color || '#4f8cff')}"></span>
        <strong>${esc(subject.name)}</strong>
        <small class="muted">${metaText([
          days != null && examText,
          group.missing && `${group.missing} di ${group.total} da completare`,
        ])}</small>
      </div>
      ${visible
        .map(
          (s, i) => `
        <div class="td-sug-row">
          <span class="td-text"><span>${esc(s.title)}</span><small class="muted">${esc(s.reason)}</small></span>
          <button type="button" class="ghost" data-sug="${i}" title="Prepara l’attività" aria-label="Prepara l’attività: ${esc(s.title)}">+</button>
        </div>`
        )
        .join('')}
      ${
        suggestions.length > SUGGESTIONS_VISIBLE
          ? `<button type="button" class="home-ann-more" data-sug-more>${showAll ? 'Mostra meno' : `Mostra tutti (${suggestions.length})`}</button>`
          : ''
      }
    </div>
  `
}

function suggestionsHTML(state, today) {
  const groups = state.suggestionGroups
  return `
    <h2>Cosa manca nelle materie</h2>
    <p class="muted td-desc">${
      groups.length
        ? 'Dal programma, dalle annotazioni e dalle sessioni. Premi «+» per farne un’attività e scegli la scadenza.'
        : 'Nessun suggerimento: il programma è completo o ogni lezione ha già la sua attività.'
    }</p>
    ${groups.map((g) => suggestionGroupHTML(g, state, today)).join('')}
  `
}

function doneHTML(state) {
  const done = state.tasks
    .filter((t) => t.is_done)
    .sort((a, b) => (b.due_date || b.created_at).localeCompare(a.due_date || a.created_at))
  return `
    <details class="td-done" ${state.showDone ? 'open' : ''}>
      <summary>Completate (${done.length})</summary>
      ${
        done
          .map(
            (t) => `
          <div class="td-done-row" data-task="${t.id}">
            <input type="checkbox" data-task-done checked aria-label="Riapri: ${esc(t.title)}" title="Togli la spunta per riaprirla" />
            <span class="td-text"><span>${esc(t.title)}</span><small class="muted">${metaText([t.subjects?.name, t.due_date && `scadenza ${formatDay(t.due_date)}`])}</small></span>
            <button type="button" class="td-x" data-task-del aria-label="Elimina: ${esc(t.title)}">✕</button>
          </div>`
          )
          .join('') || '<p class="muted">Ancora nessuna.</p>'
      }
    </details>
  `
}

function drawHeader(page, entries, today) {
  const count = (id) => entries.filter((e) => bucketOf(e.date, today) === id).length
  const late = count('late')
  const dueToday = count('today')
  const toDo = late + dueToday
  page.querySelector('#td-status').textContent = toDo
    ? `${toDo} ${toDo === 1 ? 'cosa' : 'cose'} da fare entro oggi`
    : 'Niente in scadenza oggi'
  const stats = page.querySelector('#td-stats')
  stats.hidden = false
  stats.innerHTML = `
    <span><strong class="${late ? 'home-warn' : ''}">${late}</strong> in ritardo</span>
    <span><strong>${dueToday}</strong> per oggi</span>
    <span><strong>${count('week')}</strong> nei prossimi 7 giorni</span>
    <span><strong>${formatHours(totalHours(entries))}</strong> di attività aperte</span>
  `
}

function draw(page, state) {
  const today = todayISO()
  const entries = agendaEntries(state, today)
  state.suggestionGroups = suggestTasks(state, today)
  drawHeader(page, entries, today)
  sceneData('cose-da-fare', state)
  page.querySelector('#td-list').innerHTML = listHTML(state, entries, today)
  page.querySelector('#td-suggest').innerHTML = suggestionsHTML(state, today)
  page.querySelector('#td-done').innerHTML = doneHTML(state)
}

/* --- Eventi: si ascoltano una volta sola sui riquadri, che non vengono ricreati --- */

function bindCompose(page, state) {
  const compose = page.querySelector('#td-compose')
  const syncDates = () =>
    compose
      .querySelectorAll('[data-quick]')
      .forEach((b) => b.classList.toggle('active', b.dataset.quick === state.draft.due_date))

  compose.addEventListener('input', (e) => {
    const { name, value } = e.target
    state.draft[name] = value
    if (name === 'due_date') syncDates()
    if (name === 'subject_id') {
      state.draft.program_item_id = ''
      const topic = compose.querySelector('[name="program_item_id"]')
      topic.disabled = !value
      topic.innerHTML = topicOptions(state.items, value, '')
    }
  })

  compose.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-quick]')
    if (!btn) return
    state.draft.due_date = btn.dataset.quick
    compose.querySelector('[name="due_date"]').value = btn.dataset.quick
    syncDates()
  })

  compose.addEventListener('submit', async (e) => {
    e.preventDefault()
    const d = state.draft
    const title = d.title.trim()
    if (!title) return
    const button = compose.querySelector('[type="submit"]')
    button.disabled = true
    const ok = await run(page, state, () =>
      addTask({
        title,
        subject_id: d.subject_id || null,
        program_item_id: d.program_item_id || null,
        priority: d.priority,
        due_date: d.due_date || null,
        estimated_hours: parseFloat(d.estimated_hours) || 0,
      })
    )
    button.disabled = false
    if (!ok) return
    state.draft = emptyDraft()
    drawCompose(page, state)
    compose.querySelector('[name="title"]').focus()
  })
}

function bindSuggestions(page, state) {
  page.querySelector('#td-suggest').addEventListener('click', (e) => {
    const btn = e.target.closest('button')
    if (!btn) return
    const { sugSubject } = btn.closest('[data-sug-subject]').dataset
    if ('sugMore' in btn.dataset) {
      if (!state.moreSuggestions.delete(sugSubject)) state.moreSuggestions.add(sugSubject)
      draw(page, state)
      return
    }
    const group = state.suggestionGroups.find((g) => g.subject.id === sugSubject)
    const s = group.suggestions[btn.dataset.sug]
    state.draft = { ...emptyDraft(), title: s.title, subject_id: sugSubject, program_item_id: s.itemId || '' }
    drawCompose(page, state)
    const compose = page.querySelector('#td-compose')
    compose.querySelector('[name="title"]').focus({ preventScroll: true })
    compose.scrollIntoView({ block: 'center' })
  })
}

async function setTaskDone(task, isDone) {
  await updateTask(task.id, { is_done: isDone })
  for (const s of task.task_subitems || []) {
    if (s.is_done !== isDone) await updateTaskSubitem(s.id, { is_done: isDone })
  }
}

function fieldPatch(field, value) {
  if (field === 'estimated_hours') return { estimated_hours: parseFloat(value) || 0 }
  if (field === 'subject_id') return { subject_id: value || null, program_item_id: null }
  return { [field]: value || null }
}

function bindTasks(page, state) {
  const list = page.querySelector('#td-list')
  const done = page.querySelector('#td-done')
  const taskOf = (el) => state.tasks.find((t) => t.id === el.closest('[data-task]')?.dataset.task)
  const act = (action) => run(page, state, action)

  const removeTask = async (task) => {
    if (await askConfirm(`Eliminare «${task.title}»?`)) act(() => deleteTask(task.id))
  }

  const moveLateToToday = () => {
    const today = todayISO()
    const late = state.tasks.filter(
      (t) =>
        !t.is_done &&
        t.due_date &&
        t.due_date < today &&
        (state.filterSubject === 'all' || (t.subject_id || 'none') === state.filterSubject)
    )
    act(() => Promise.all(late.map((t) => updateTask(t.id, { due_date: today }))))
  }

  list.addEventListener('click', (e) => {
    const btn = e.target.closest('button')
    if (!btn) return
    const task = taskOf(btn)
    const { group, filter, quick, subDel } = btn.dataset
    if (group) {
      state.groupBy = group
      saveView(state)
      draw(page, state)
    } else if (filter) {
      state.filterSubject = filter
      draw(page, state)
    } else if ('toggle' in btn.dataset) {
      state.openId = state.openId === task.id ? null : task.id
      draw(page, state)
      list.querySelector(`[data-task="${task.id}"] .td-text`)?.focus({ preventScroll: true })
    } else if (quick !== undefined) {
      act(() => updateTask(task.id, { due_date: quick || null }))
    } else if ('moveToday' in btn.dataset) {
      act(() => updateTask(task.id, { due_date: todayISO() }))
    } else if ('moveAll' in btn.dataset) {
      moveLateToToday()
    } else if (subDel) {
      act(() => deleteTaskSubitem(subDel))
    } else if ('taskDel' in btn.dataset) {
      removeTask(task)
    }
  })

  list.addEventListener('change', (e) => {
    const el = e.target
    const task = taskOf(el)
    const { field, subDone, subTitle } = el.dataset
    if ('others' in el.dataset) {
      state.showOthers = el.checked
      saveView(state)
      draw(page, state)
    } else if ('taskDone' in el.dataset) {
      act(() => setTaskDone(task, el.checked))
    } else if (field) {
      const value = el.value.trim()
      if (field === 'title' && !value) el.value = task.title
      else act(() => updateTask(task.id, fieldPatch(field, value)))
    } else if (subDone) {
      const { checked } = el
      const allDone = task.task_subitems.every((s) => (s.id === subDone ? checked : s.is_done))
      act(async () => {
        await updateTaskSubitem(subDone, { is_done: checked })
        if (allDone !== task.is_done) await updateTask(task.id, { is_done: allDone })
      })
    } else if (subTitle) {
      const title = el.value.trim()
      if (title) act(() => updateTaskSubitem(subTitle, { title }))
      else el.value = task.task_subitems.find((s) => s.id === subTitle).title
    }
  })

  list.addEventListener('submit', async (e) => {
    e.preventDefault()
    const task = taskOf(e.target)
    const title = e.target.elements.title.value.trim()
    if (!title) return
    const position = Math.max(-1, ...(task.task_subitems || []).map((s) => s.position)) + 1
    if (await act(() => addTaskSubitem(task.id, { title, position }))) {
      list.querySelector(`[data-task="${task.id}"] [data-add-sub] input`)?.focus()
    }
  })

  done.addEventListener('change', (e) => {
    const task = taskOf(e.target)
    if (task) act(() => setTaskDone(task, e.target.checked))
  })
  done.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-task-del]')
    if (btn) removeTask(taskOf(btn))
  })
  // "toggle" non risale il DOM: va ascoltato in cattura
  done.addEventListener(
    'toggle',
    (e) => {
      state.showDone = e.target.open
    },
    true
  )
}
