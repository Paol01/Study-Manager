import { getCurrentYear, getOrCreateSemester, listSubjects, addSubject, deleteSubject, listItemsForSubjects } from '../../services/database.js'
import { buildTree, subjectProgress, pctColor } from '../../utils/calculations.js'
import { esc } from '../../utils/html.js'

const PALETTE = ['#4f8cff', '#e0a0dc', '#f4c6aa', '#7fd6a0', '#f2d35c', '#ff7b7b', '#5fd0d0', '#a98bff']

export async function renderProgram(root) {
  root.innerHTML = `
    <main>
      <header class="topbar">
        <a href="#home" class="back">‹ Home</a>
        <strong>Programma</strong>
        <div class="sub-top-actions">
          <button type="button" class="ghost sub-top-btn" id="prog-add-toggle" title="Nuova materia">+</button>
          <button type="button" class="ghost sub-top-btn" id="prog-edit-toggle" title="Modifica elenco materie">Modifica</button>
        </div>
      </header>
      <p id="prog-status" class="muted">Caricamento…</p>
      <div id="prog-body"></div>
    </main>
  `
  const status = root.querySelector('#prog-status')
  const body = root.querySelector('#prog-body')
  const state = { showAdd: false, editMode: false, error: '' }

  try {
    const year = await getCurrentYear()
    if (!year) {
      status.textContent = 'Prima crea l’anno accademico dalla Home.'
      return
    }
    const semester = await getOrCreateSemester(year.id)
    status.textContent = `${semester.name} · Anno accademico ${year.label}`
    await draw(root, body, semester.id, state)
  } catch (err) {
    status.textContent = 'Errore: ' + err.message
  }
}

async function draw(root, body, semesterId, state) {
  const subjects = await listSubjects(semesterId)
  const allItems = await listItemsForSubjects(subjects.map((s) => s.id))
  const progress = {}
  for (const s of subjects) {
    progress[s.id] = subjectProgress(buildTree(allItems.filter((i) => i.subject_id === s.id)))
  }

  const addBtn = root.querySelector('#prog-add-toggle')
  const editBtn = root.querySelector('#prog-edit-toggle')
  if (addBtn) addBtn.classList.toggle('active', state.showAdd)
  if (editBtn) {
    editBtn.textContent = state.editMode ? 'Fine' : 'Modifica'
    editBtn.classList.toggle('active', state.editMode)
  }

  body.innerHTML = `
    ${
      state.showAdd
        ? `<section class="card sub-add-card">
            <div class="sub-add-head">
              <h2>Nuova materia</h2>
              <button type="button" class="ghost day-mini-btn" id="prog-close-add">Chiudi</button>
            </div>
            <form id="subject-form" class="stack">
              <input name="name" placeholder="Nome (es. Analisi Matematica 1)" required />
              <div class="row">
                <input name="cfu" type="number" step="0.5" min="0" placeholder="CFU" />
                <input name="drive_url" type="url" placeholder="Link cartella Drive (facoltativo)" />
              </div>
              <div class="row swatches">
                ${PALETTE.map(
                  (c, i) => `
                  <label class="swatch" style="background:${c}">
                    <input type="radio" name="color" value="${c}" ${i === 0 ? 'checked' : ''} />
                  </label>`
                ).join('')}
              </div>
              <button type="submit">Aggiungi materia</button>
            </form>
          </section>`
        : ''
    }

    ${state.error ? `<p class="muted tt-err">${esc(state.error)}</p>` : ''}

    <section class="card">
      <h2>Materie</h2>
      ${
        subjects.length
          ? `<ul class="subjects">${subjects
              .map(
                (s) => `
            <li class="subject" style="--subj:${esc(s.color)}; border: 1px solid color-mix(in srgb, ${esc(s.color)} 55%, var(--border)); border-left: 4px solid ${esc(s.color)}">
              <a class="subject-name" href="#programma/${s.id}">
                ${esc(s.name)}
              </a>

              <span class="pct">
                ${progress[s.id] != null ? progress[s.id] + '%' : '—'}
              </span>

              ${
                s.cfu
                  ? `<span class="muted">${esc(s.cfu)} CFU</span>`
                  : ''
              }

              ${
                s.drive_url
                  ? `<a href="${esc(s.drive_url)}" target="_blank" rel="noopener">Drive</a>`
                  : ''
              }

              ${
                state.editMode
                  ? `<button class="ghost sub-row-btn" data-del="${s.id}" aria-label="Elimina">✕</button>`
                  : ''
              }

              <div class="bar">
                <span
                  style="
                    width:${progress[s.id] ?? 0}%;
                    background:${pctColor(progress[s.id] ?? 0)}
                  "
                ></span>
              </div>
            </li>
          `
              )
              .join('')}</ul>`
          : '<p class="muted">Nessuna materia. Premi <strong>+</strong> in alto per aggiungere la prima.</p>'
      }
    </section>
  `

  if (addBtn) {
    addBtn.onclick = () => {
      state.showAdd = !state.showAdd
      draw(root, body, semesterId, state).then(() => {
        if (state.showAdd) body.querySelector('#subject-form input[name="name"]')?.focus()
      })
    }
  }

  if (editBtn) {
    editBtn.onclick = () => {
      state.editMode = !state.editMode
      draw(root, body, semesterId, state)
    }
  }

  body.querySelector('#prog-close-add')?.addEventListener('click', () => {
    state.showAdd = false
    draw(root, body, semesterId, state)
  })

  body.querySelector('#subject-form')?.addEventListener('submit', async (e) => {
    e.preventDefault()
    const f = e.target
    state.error = ''
    try {
      await addSubject(semesterId, {
        name: f.name.value.trim(),
        color: f.color.value,
        cfu: f.cfu.value ? Number(f.cfu.value) : null,
        drive_url: f.drive_url.value.trim() || null,
      })
      state.showAdd = false
      await draw(root, body, semesterId, state)
    } catch (err) {
      state.error = 'Errore: ' + err.message
      await draw(root, body, semesterId, state)
    }
  })

  body.querySelectorAll('[data-del]').forEach((btn) =>
    btn.addEventListener('click', async () => {
      if (!confirm('Eliminare la materia? Verranno eliminati anche i dati collegati.')) return
      state.error = ''
      try {
        await deleteSubject(btn.dataset.del)
        await draw(root, body, semesterId, state)
      } catch (err) {
        state.error = 'Errore: ' + err.message
        await draw(root, body, semesterId, state)
      }
    })
  )
}
