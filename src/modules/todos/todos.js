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
} from '../../services/database.js'
import { esc } from '../../utils/html.js'

const PRIORITIES = {
  high: { label: 'Alta', color: '#ff6b5e', rank: 0 },
  medium: { label: 'Media', color: '#ffa545', rank: 1 },
  low: { label: 'Bassa', color: '#ffd23f', rank: 2 },
}

function dueDays(dueStr) {
  if (!dueStr) return null
  const now = new Date()
  const todayMid = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 12, 0, 0)
  const target = new Date(dueStr + 'T12:00:00')
  return Math.round((target - todayMid) / 86400000)
}

function dueColor(task) {
  if (task.is_done) return '#6fd49b'
  if (!task.due_date) return 'var(--border)'
  const n = dueDays(task.due_date)
  return n <= 2 ? '#ff6b5e' : n <= 7 ? '#ffa545' : '#ffd23f'
}

function dueText(task) {
  if (!task.due_date || task.is_done) return ''
  const n = dueDays(task.due_date)
  if (n < 0) return 'scaduto'
  if (n === 0) return 'oggi'
  if (n === 1) return 'domani'
  return `tra ${n} g`
}

function taskProgress(task) {
  const subs = task.task_subitems || []
  if (!subs.length) return task.is_done ? 100 : 0
  return Math.round((100 * subs.filter((s) => s.is_done).length) / subs.length)
}

export async function renderTodos(root) {
  root.innerHTML = `
    <main>
      <header class="topbar">
        <a href="#home" class="back">‹ Home</a>
        <strong>Cose da fare</strong>
        <span></span>
      </header>
      <p id="td-status" class="muted">Caricamento…</p>
      <div id="td-body"></div>
    </main>
  `

  const status = root.querySelector('#td-status')
  const body = root.querySelector('#td-body')

  try {
    const state = {
      subjects: [],
      items: [],
      tasks: [],
      sort: 'due',
      filterSubject: 'all',
      filterPriority: 'all',
      filterStatus: 'all',
      filterDue: 'all',
      formSubjectId: '',
      error: '',
    }
    await reload(state)
    updateStatus(status, state)
    draw(status, body, state)
  } catch (err) {
    status.textContent = 'Errore: ' + err.message
  }
}

async function reload(state) {
  const [subjects, items, tasks] = await Promise.all([
    listAllSubjects(),
    listAllProgramItems(),
    listTasks(),
  ])
  state.subjects = subjects
  state.items = items
  state.tasks = tasks
}

function updateStatus(status, state) {
  const open = state.tasks.filter((t) => !t.is_done)
  const hours = open.reduce((sum, t) => sum + Number(t.estimated_hours || 0), 0)
  status.textContent = `${open.length} da fare · circa ${Number(hours.toFixed(1))} h`
}

function compareTasks(a, b, sort) {
  if (!!a.is_done !== !!b.is_done) return a.is_done ? 1 : -1
  let r = 0
  const da = a.due_date || '9999-12-31'
  const db = b.due_date || '9999-12-31'
  if (sort === 'pri') {
    r = (PRIORITIES[a.priority]?.rank ?? 9) - (PRIORITIES[b.priority]?.rank ?? 9)
  } else if (sort === 'h') {
    r = Number(a.estimated_hours || 0) - Number(b.estimated_hours || 0)
  } else if (sort === 'm') {
    r = (a.subjects?.name || 'zzz').localeCompare(b.subjects?.name || 'zzz')
  }
  return r || da.localeCompare(db)
}

function filterTasks(tasks, state) {
  return tasks.filter((t) => {
    if (state.filterSubject !== 'all') {
      if (state.filterSubject === 'none' && t.subject_id) return false
      if (state.filterSubject !== 'none' && t.subject_id !== state.filterSubject) return false
    }
    if (state.filterPriority !== 'all' && t.priority !== state.filterPriority) return false
    if (state.filterStatus === 'open' && t.is_done) return false
    if (state.filterStatus === 'done' && !t.is_done) return false
    if (state.filterDue === 'overdue' && (!t.due_date || t.is_done || (dueDays(t.due_date) ?? 0) >= 0)) return false
    if (state.filterDue === 'with_due' && !t.due_date) return false
    if (state.filterDue === 'no_due' && t.due_date) return false
    return true
  })
}

function draw(status, body, state) {
  const formItems = state.items.filter((i) => i.subject_id === state.formSubjectId)
  const visible = filterTasks(state.tasks, state)
    .slice()
    .sort((a, b) => compareTasks(a, b, state.sort))

  body.innerHTML = `
    <form id="td-form" class="tdf">
      <input type="text" name="title" placeholder="Cosa devi fare? (es. sistemare appunti lez. 6)" aria-label="Nuova attività" required />
      <select name="subject_id" id="td-form-subj" aria-label="Materia">
        <option value="">Nessuna materia</option>
        ${state.subjects
          .map(
            (s) =>
              `<option value="${s.id}" ${s.id === state.formSubjectId ? 'selected' : ''}>${esc(s.name)}</option>`
          )
          .join('')}
      </select>
      <select name="program_item_id" aria-label="Argomento collegato">
        <option value="">Argomento (facoltativo)</option>
        ${formItems.map((i) => `<option value="${i.id}">${esc(i.title)}</option>`).join('')}
      </select>
      <select name="priority" aria-label="Importanza">
        ${Object.entries(PRIORITIES)
          .map(
            ([id, p]) =>
              `<option value="${id}" ${id === 'medium' ? 'selected' : ''}>${p.label}</option>`
          )
          .join('')}
      </select>
      <input type="date" name="due_date" aria-label="Scadenza" />
      <input type="number" name="estimated_hours" min="0" step="0.5" placeholder="Ore" aria-label="Ore stimate" />
      <button type="submit">Aggiungi</button>
    </form>

    <div class="tdo">
      <select id="td-sort" aria-label="Ordina per">
        <option value="due" ${state.sort === 'due' ? 'selected' : ''}>Ordina: Scadenza</option>
        <option value="pri" ${state.sort === 'pri' ? 'selected' : ''}>Ordina: Importanza</option>
        <option value="h" ${state.sort === 'h' ? 'selected' : ''}>Ordina: Tempo stimato</option>
        <option value="m" ${state.sort === 'm' ? 'selected' : ''}>Ordina: Materia</option>
      </select>
      <select id="td-f-subj" aria-label="Filtra materia">
        <option value="all" ${state.filterSubject === 'all' ? 'selected' : ''}>Tutte le materie</option>
        <option value="none" ${state.filterSubject === 'none' ? 'selected' : ''}>Senza materia</option>
        ${state.subjects
          .map(
            (s) =>
              `<option value="${s.id}" ${state.filterSubject === s.id ? 'selected' : ''}>${esc(s.name)}</option>`
          )
          .join('')}
      </select>
      <select id="td-f-pri" aria-label="Filtra priorità">
        <option value="all" ${state.filterPriority === 'all' ? 'selected' : ''}>Tutte le priorità</option>
        ${Object.entries(PRIORITIES)
          .map(
            ([id, p]) =>
              `<option value="${id}" ${state.filterPriority === id ? 'selected' : ''}>${p.label}</option>`
          )
          .join('')}
      </select>
      <select id="td-f-status" aria-label="Filtra stato">
        <option value="all" ${state.filterStatus === 'all' ? 'selected' : ''}>Tutte</option>
        <option value="open" ${state.filterStatus === 'open' ? 'selected' : ''}>Aperte</option>
        <option value="done" ${state.filterStatus === 'done' ? 'selected' : ''}>Completate</option>
      </select>
      <select id="td-f-due" aria-label="Filtra scadenza">
        <option value="all" ${state.filterDue === 'all' ? 'selected' : ''}>Tutte le scadenze</option>
        <option value="overdue" ${state.filterDue === 'overdue' ? 'selected' : ''}>Scadute</option>
        <option value="with_due" ${state.filterDue === 'with_due' ? 'selected' : ''}>Con scadenza</option>
        <option value="no_due" ${state.filterDue === 'no_due' ? 'selected' : ''}>Senza scadenza</option>
      </select>
    </div>

    ${state.error ? `<p class="muted tt-err">${esc(state.error)}</p>` : ''}

    ${
      visible.length
        ? visible
            .map((t) => {
              const color = t.subjects?.color || '#4f8cff'
              const pri = PRIORITIES[t.priority] || PRIORITIES.medium
              const subs = [...(t.task_subitems || [])].sort((a, b) => a.position - b.position)
              const pct = taskProgress(t)
              const dTxt = dueText(t)
              return `
                <article class="td${t.is_done ? ' done' : ''}" style="--c:${esc(color)}">
                  <div class="tdh">
                    <input type="checkbox" data-task-done="${t.id}" ${t.is_done ? 'checked' : ''} aria-label="Completata" />
                    <span class="dot" style="background:${t.is_done ? '#6fd49b' : pri.color}" title="Importanza: ${pri.label}"></span>
                    <input type="text" data-task-title="${t.id}" value="${esc(t.title)}" aria-label="Titolo attività" />
                    <button type="button" class="ghost" data-task-del="${t.id}" aria-label="Elimina">✕</button>
                  </div>

                  <div class="tdm">
                    ${t.subjects ? `<span class="tag">${esc(t.subjects.name)}</span>` : ''}
                    ${t.program_items ? `<span class="badge">${esc(t.program_items.title)}</span>` : ''}
                    <select data-task-pri="${t.id}" aria-label="Importanza">
                      ${Object.entries(PRIORITIES)
                        .map(
                          ([id, p]) =>
                            `<option value="${id}" ${id === t.priority ? 'selected' : ''}>${p.label}</option>`
                        )
                        .join('')}
                    </select>
                    <input
                      type="date"
                      data-task-due="${t.id}"
                      value="${t.due_date || ''}"
                      style="border:2px solid ${dueColor(t)}"
                      aria-label="Scadenza"
                    />
                    ${dTxt ? `<span class="badge">${esc(dTxt)}</span>` : ''}
                    <input
                      type="number"
                      min="0"
                      step="0.5"
                      data-task-hours="${t.id}"
                      value="${t.estimated_hours || ''}"
                      placeholder="Ore"
                      aria-label="Ore stimate"
                    />
                    <span>h</span>
                  </div>

                  <div class="pr">
                    <div class="pb"><i style="width:${pct}%"></i></div>
                    <span>${pct}%</span>
                  </div>

                  ${subs
                    .map(
                      (s) => `
                    <div class="us${s.is_done ? ' done' : ''}">
                      <input type="checkbox" data-sub-done="${s.id}" data-task-id="${t.id}" ${s.is_done ? 'checked' : ''} aria-label="Sotto-attività fatta" />
                      <input type="text" data-sub-title="${s.id}" value="${esc(s.title)}" aria-label="Titolo sotto-attività" />
                      <button type="button" class="ghost" data-sub-del="${s.id}" aria-label="Elimina sotto-attività">✕</button>
                    </div>
                  `
                    )
                    .join('')}

                  <form class="us td-add-sub" data-add-sub="${t.id}">
                    <span class="dot" style="visibility:hidden"></span>
                    <input type="text" name="title" placeholder="Sotto-passo (opzionale)" aria-label="Nuovo sotto-passo" />
                    <button type="submit" class="ghost">+ Sotto-passo</button>
                  </form>
                </article>
              `
            })
            .join('')
        : '<section class="card"><p class="muted">Nessuna attività trovata con questi filtri.</p></section>'
    }
  `

  const form = body.querySelector('#td-form')
  form.querySelector('#td-form-subj').addEventListener('change', (e) => {
    state.formSubjectId = e.target.value
    draw(status, body, state)
  })

  form.addEventListener('submit', async (e) => {
    e.preventDefault()
    const f = e.target
    state.error = ''
    try {
      await addTask({
        title: f.title.value.trim(),
        subject_id: f.subject_id.value || null,
        program_item_id: f.program_item_id.value || null,
        priority: f.priority.value,
        due_date: f.due_date.value || null,
        estimated_hours: parseFloat(f.estimated_hours.value) || 0,
      })
      await reload(state)
      updateStatus(status, state)
      draw(status, body, state)
    } catch (err) {
      state.error = 'Errore: ' + err.message
      draw(status, body, state)
    }
  })

  body.querySelector('#td-sort').addEventListener('change', (e) => {
    state.sort = e.target.value
    draw(status, body, state)
  })
  body.querySelector('#td-f-subj').addEventListener('change', (e) => {
    state.filterSubject = e.target.value
    draw(status, body, state)
  })
  body.querySelector('#td-f-pri').addEventListener('change', (e) => {
    state.filterPriority = e.target.value
    draw(status, body, state)
  })
  body.querySelector('#td-f-status').addEventListener('change', (e) => {
    state.filterStatus = e.target.value
    draw(status, body, state)
  })
  body.querySelector('#td-f-due').addEventListener('change', (e) => {
    state.filterDue = e.target.value
    draw(status, body, state)
  })

  body.querySelectorAll('[data-task-done]').forEach((cb) =>
    cb.addEventListener('change', async () => {
      const id = cb.dataset.taskDone
      const isDone = cb.checked
      const task = state.tasks.find((t) => t.id === id)
      try {
        await updateTask(id, { is_done: isDone })
        for (const s of task?.task_subitems || []) {
          if (s.is_done !== isDone) await updateTaskSubitem(s.id, { is_done: isDone })
        }
        await reload(state)
        updateStatus(status, state)
        draw(status, body, state)
      } catch (err) {
        state.error = 'Errore: ' + err.message
        draw(status, body, state)
      }
    })
  )

  body.querySelectorAll('[data-task-title]').forEach((inp) =>
    inp.addEventListener('change', async () => {
      const title = inp.value.trim()
      if (!title) return
      try {
        await updateTask(inp.dataset.taskTitle, { title })
      } catch (err) {
        state.error = 'Errore: ' + err.message
        draw(status, body, state)
      }
    })
  )

  body.querySelectorAll('[data-task-pri]').forEach((sel) =>
    sel.addEventListener('change', async () => {
      try {
        await updateTask(sel.dataset.taskPri, { priority: sel.value })
        await reload(state)
        draw(status, body, state)
      } catch (err) {
        state.error = 'Errore: ' + err.message
        draw(status, body, state)
      }
    })
  )

  body.querySelectorAll('[data-task-due]').forEach((inp) =>
    inp.addEventListener('change', async () => {
      try {
        await updateTask(inp.dataset.taskDue, { due_date: inp.value || null })
        await reload(state)
        draw(status, body, state)
      } catch (err) {
        state.error = 'Errore: ' + err.message
        draw(status, body, state)
      }
    })
  )

  body.querySelectorAll('[data-task-hours]').forEach((inp) =>
    inp.addEventListener('change', async () => {
      try {
        await updateTask(inp.dataset.taskHours, { estimated_hours: parseFloat(inp.value) || 0 })
        await reload(state)
        updateStatus(status, state)
        draw(status, body, state)
      } catch (err) {
        state.error = 'Errore: ' + err.message
        draw(status, body, state)
      }
    })
  )

  body.querySelectorAll('[data-task-del]').forEach((btn) =>
    btn.addEventListener('click', async () => {
      if (!confirm('Eliminare questa attività?')) return
      try {
        await deleteTask(btn.dataset.taskDel)
        await reload(state)
        updateStatus(status, state)
        draw(status, body, state)
      } catch (err) {
        state.error = 'Errore: ' + err.message
        draw(status, body, state)
      }
    })
  )

  body.querySelectorAll('[data-add-sub]').forEach((f) =>
    f.addEventListener('submit', async (e) => {
      e.preventDefault()
      const title = f.title.value.trim()
      if (!title) return
      const taskId = f.dataset.addSub
      const task = state.tasks.find((t) => t.id === taskId)
      try {
        await addTaskSubitem(taskId, {
          title,
          position: (task?.task_subitems || []).length,
        })
        await updateTask(taskId, { is_done: false })
        await reload(state)
        updateStatus(status, state)
        draw(status, body, state)
      } catch (err) {
        state.error = 'Errore: ' + err.message
        draw(status, body, state)
      }
    })
  )

  body.querySelectorAll('[data-sub-done]').forEach((cb) =>
    cb.addEventListener('change', async () => {
      const subId = cb.dataset.subDone
      const taskId = cb.dataset.taskId
      const task = state.tasks.find((t) => t.id === taskId)
      try {
        await updateTaskSubitem(subId, { is_done: cb.checked })
        const allDone = (task?.task_subitems || []).every((s) =>
          s.id === subId ? cb.checked : s.is_done
        )
        await updateTask(taskId, { is_done: allDone })
        await reload(state)
        updateStatus(status, state)
        draw(status, body, state)
      } catch (err) {
        state.error = 'Errore: ' + err.message
        draw(status, body, state)
      }
    })
  )

  body.querySelectorAll('[data-sub-title]').forEach((inp) =>
    inp.addEventListener('change', async () => {
      const title = inp.value.trim()
      if (!title) return
      try {
        await updateTaskSubitem(inp.dataset.subTitle, { title })
      } catch (err) {
        state.error = 'Errore: ' + err.message
        draw(status, body, state)
      }
    })
  )

  body.querySelectorAll('[data-sub-del]').forEach((btn) =>
    btn.addEventListener('click', async () => {
      try {
        await deleteTaskSubitem(btn.dataset.subDel)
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
