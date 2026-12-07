import { getCurrentYear, getOrCreateSemester, listSubjects, addSubject, deleteSubject } from '../../services/database.js'
import { esc } from '../../utils/html.js'

const PALETTE = ['#4f8cff', '#e0a0dc', '#f4c6aa', '#7fd6a0', '#f2d35c', '#ff7b7b', '#5fd0d0', '#a98bff']

export async function renderProgram(root) {
  root.innerHTML = `
    <main>
      <header class="topbar">
        <a href="#home" class="back">‹ Home</a>
        <strong>Programma</strong>
        <span></span>
      </header>
      <p id="prog-status" class="muted">Caricamento…</p>
      <div id="prog-body"></div>
    </main>
  `
  const status = root.querySelector('#prog-status')
  const body = root.querySelector('#prog-body')

  try {
    const year = await getCurrentYear()
    if (!year) {
      status.textContent = 'Prima crea l’anno accademico dalla Home.'
      return
    }
    const semester = await getOrCreateSemester(year.id)
    status.textContent = `${semester.name} · Anno accademico ${year.label}`
    await draw(body, semester.id)
  } catch (err) {
    status.textContent = 'Errore: ' + err.message
  }
}

async function draw(body, semesterId) {
  const subjects = await listSubjects(semesterId)

  body.innerHTML = `
    <section class="card">
      <h2>Materie</h2>
      ${
        subjects.length
          ? `<ul class="subjects">${subjects
              .map(
                (s) => `
            <li class="subject">
              <span class="dot" style="background:${esc(s.color)}"></span>
              <span class="subject-name">${esc(s.name)}</span>
              <span class="muted">${s.cfu ? esc(s.cfu) + ' CFU' : ''}</span>
              ${s.drive_url ? `<a href="${esc(s.drive_url)}" target="_blank" rel="noopener">Drive</a>` : ''}
              <button class="ghost" data-del="${s.id}" aria-label="Elimina">✕</button>
            </li>`
              )
              .join('')}</ul>`
          : '<p class="muted">Nessuna materia. Aggiungi la prima qui sotto.</p>'
      }
    </section>

    <section class="card">
      <h2>Nuova materia</h2>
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
        <p id="form-msg" class="muted"></p>
      </form>
    </section>
  `

  const msg = body.querySelector('#form-msg')

  body.querySelector('#subject-form').addEventListener('submit', async (e) => {
    e.preventDefault()
    const f = e.target
    try {
      await addSubject(semesterId, {
        name: f.name.value.trim(),
        color: f.color.value,
        cfu: f.cfu.value ? Number(f.cfu.value) : null,
        drive_url: f.drive_url.value.trim() || null,
      })
      await draw(body, semesterId)
    } catch (err) {
      msg.textContent = 'Errore: ' + err.message
    }
  })

  body.querySelectorAll('[data-del]').forEach((btn) =>
    btn.addEventListener('click', async () => {
      if (!confirm('Eliminare la materia? Verranno eliminati anche i dati collegati.')) return
      try {
        await deleteSubject(btn.dataset.del)
        await draw(body, semesterId)
      } catch (err) {
        msg.textContent = 'Errore: ' + err.message
      }
    })
  )
}