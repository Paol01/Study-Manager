import { signOut } from '../../services/auth.js'
import {
  listAcademicYears,
  addAcademicYear,
  setCurrentAcademicYear,
  deleteAcademicYear,
  listSemesters,
  addSemester,
  updateSemester,
  listSubjects,
  updateSubject,
  getProfile,
  upsertProfile,
  getSettings,
  upsertSettings,
  exportAllData,
  importBackupData,
} from '../../services/database.js'
import { toISO } from '../../utils/dates.js'
import { esc } from '../../utils/html.js'
import { themeButtonsHTML, wireThemeButtons, getSavedStyle, applyStyle, getSavedGlass, applyGlass } from '../../utils/theme.js'
import { askConfirm } from '../../utils/confirm.js'

export async function renderSettings(root, session) {
  root.innerHTML = `
    <main class="set-page">
      <div class="bento-grid">
        <section class="card bento-hero">
          <div class="bento-hero-inner">
            <div class="bento-hero-left">
              <div class="bento-date-badge st-hero-badge">Impostazioni</div>
              <div class="bento-hero-sub"><span id="set-status" class="muted">Caricamento…</span></div>
            </div>
            <div class="pill stats" id="set-stats" hidden></div>
          </div>
        </section>
        <div id="set-body"></div>
      </div>
    </main>
  `

  const status = root.querySelector('#set-status')
  const body = root.querySelector('#set-body')

  try {
    await refresh(status, body, session)
  } catch (err) {
    status.textContent = 'Errore: ' + err.message
  }
}

// msg sopravvive al ricaricamento, così le conferme restano visibili
async function refresh(status, body, session, msg = '') {
  const userId = session.user.id
  const [years, profile, settingsRow] = await Promise.all([
    listAcademicYears(),
    getProfile(userId),
    getSettings(userId).catch(() => null),
  ])

  const currentYear = years.find((y) => y.is_current) || years[0] || null
  const semesters = currentYear ? await listSemesters(currentYear.id) : []
  const subjectsBySemester = {}
  for (const sem of semesters) {
    subjectsBySemester[sem.id] = await listSubjects(sem.id)
  }

  status.textContent = currentYear
    ? `Anno attivo: ${currentYear.label}`
    : 'Nessun anno accademico configurato'

  const stats = status.closest('.set-page')?.querySelector('#set-stats')
  if (stats) {
    const subjects = Object.values(subjectsBySemester).flat()
    const cfu = subjects.reduce((sum, s) => sum + (Number(s.cfu) || 0), 0)
    stats.innerHTML = `
      <span><strong>${years.length}</strong> anni</span>
      <span><strong>${semesters.length}</strong> semestri</span>
      <span><strong>${subjects.length}</strong> materie</span>
      <span><strong>${cfu.toLocaleString('it-IT')}</strong> CFU</span>
    `
    stats.hidden = !currentYear
  }

  draw(status, body, session, {
    years,
    currentYear,
    semesters,
    subjectsBySemester,
    profile,
    settings: settingsRow || {
      review_interval_low: 1,
      review_interval_mid: 3,
      review_interval_high: 7,
      daily_goal_minutes: 180,
    },
    msg,
  })
}

function draw(status, body, session, state) {
  const { years, currentYear, semesters, subjectsBySemester, profile, settings } = state
  const allCurrentSubjects = semesters.flatMap((sem) =>
    (subjectsBySemester[sem.id] || []).map((s) => ({ ...s, semesterName: sem.name }))
  )

  body.innerHTML = `
    ${state.msg ? `<p class="muted set-msg">${esc(state.msg)}</p>` : ''}

    <div class="bento-main-split set-split">
      <div class="bento-col">
    <section class="card">
      <h2>Account</h2>
      <p class="muted">Accesso effettuato come <strong>${esc(session.user.email)}</strong></p>
      <form id="set-profile-form" class="row">
        <input
          type="text"
          name="display_name"
          value="${esc(profile?.display_name || '')}"
          placeholder="Nome visualizzato"
          aria-label="Nome visualizzato"
        />
        <button type="submit">Salva profilo</button>
        <button type="button" class="ghost" id="set-logout">Esci</button>
      </form>
    </section>
    <section class="card">
      <h2>Aspetto</h2>
      <div class="set-row">
        <label for="set-style" class="muted">Stile</label>
        <select id="set-style">
          <option value="sobrio" ${getSavedStyle() === 'sobrio' ? 'selected' : ''}>Nuovo (sobrio)</option>
          <option value="classico" ${getSavedStyle() === 'classico' ? 'selected' : ''}>Vecchio (classico)</option>
        </select>
      </div>
      <p class="muted set-row">Colore del sito</p>
      ${themeButtonsHTML()}
      <div class="set-row" id="set-glass-row" ${getSavedStyle() === 'classico' ? '' : 'hidden'}>
        <label for="set-glass" class="muted">Effetto vetro (liquid glass)</label>
        <input type="checkbox" id="set-glass" ${getSavedGlass() ? 'checked' : ''} />
      </div>
    </section>
    <section class="card">
      <h2>Ripassi e obiettivo giornaliero</h2>
      <p class="muted">I giorni qui sotto sono la base: con voti buoni l’intervallo si allunga a ogni ripasso, mentre vicino all’esame si accorcia.</p>
      <form id="set-pref-form" class="stack">
        <div class="set-pref-grid">
          <label class="ex-date-field">
            <span class="muted">Valutazione bassa (giorni)</span>
            <input type="number" name="review_interval_low" min="1" value="${settings.review_interval_low}" required />
          </label>
          <label class="ex-date-field">
            <span class="muted">Valutazione media (giorni)</span>
            <input type="number" name="review_interval_mid" min="1" value="${settings.review_interval_mid}" required />
          </label>
          <label class="ex-date-field">
            <span class="muted">Valutazione alta (giorni)</span>
            <input type="number" name="review_interval_high" min="1" value="${settings.review_interval_high}" required />
          </label>
          <label class="ex-date-field">
            <span class="muted">Obiettivo giornaliero (min)</span>
            <input type="number" name="daily_goal_minutes" min="0" step="15" value="${settings.daily_goal_minutes}" required />
          </label>
        </div>
        <button type="submit">Salva preferenze</button>
      </form>
    </section>
    <section class="card">
      <h2>Backup e ripristino dati</h2>
      <p class="muted">Esporta tutti i dati (materie, programmi, orario, esami, sessioni) in un file JSON o ripristina un backup precedente.</p>
      <div class="row">
        <button type="button" id="set-export">Esporta backup (.json)</button>
        <label class="ghost set-import-btn">
          <span>Ripristina da backup (.json)</span>
          <input type="file" id="set-import" accept="application/json,.json" hidden />
        </label>
      </div>
    </section>
      </div>
      <div class="bento-col">
    <section class="card">
      <h2>Anni accademici</h2>
      ${
        years.length
          ? `<div class="stack">
              ${years
                .map(
                  (y) => `
                <div class="set-row">
                  <strong>${esc(y.label)}</strong>
                  ${y.is_current ? '<span class="badge set-active-badge">Attuale</span>' : ''}
                  <span class="set-spacer"></span>
                  ${
                    !y.is_current
                      ? `<button type="button" class="ghost" data-year-current="${y.id}">Imposta attuale</button>`
                      : ''
                  }
                  <button type="button" class="ghost" data-year-del="${y.id}" aria-label="Elimina anno">✕</button>
                </div>
              `
                )
                .join('')}
            </div>`
          : '<p class="muted">Nessun anno accademico creato.</p>'
      }
      <form id="set-year-form" class="row">
        <input type="text" name="label" placeholder="Nuovo anno (es. 2027/2028)" aria-label="Nuovo anno accademico" required />
        <label class="set-check">
          <input type="checkbox" name="make_current" checked />
          <span>Imposta come attuale</span>
        </label>
        <button type="submit">+ Anno</button>
      </form>
    </section>
    ${
      currentYear
        ? `<section class="card">
             <h2>Semestri · ${esc(currentYear.label)}</h2>
             ${
               semesters.length
                 ? `<div class="stack">
                     ${semesters
                       .map(
                         (sem) => `
                       <div class="set-row">
                         <input type="text" data-sem-name="${sem.id}" value="${esc(sem.name)}" aria-label="Nome semestre" />
                       </div>
                     `
                       )
                       .join('')}
                   </div>`
                 : '<p class="muted">Nessun semestre per questo anno.</p>'
             }
             <form id="set-sem-form" class="row">
               <input type="text" name="name" placeholder="Nuovo semestre (es. Secondo semestre)" aria-label="Nuovo semestre" required />
               <button type="submit">+ Semestre</button>
             </form>
           </section>`
        : ''
    }
      </div>
    </div>

    <section class="card set-subjects">
      <h2>Materie e colori</h2>
      ${
        allCurrentSubjects.length
          ? `<div class="stack">
              ${allCurrentSubjects
                .map(
                  (s) => `
                <div class="set-subj" data-subj-row="${s.id}">
                  <input type="color" data-subj-color="${s.id}" value="${/^#[0-9a-fA-F]{6}$/.test(s.color || '') ? s.color : '#4f8cff'}" aria-label="Colore materia" />
                  <input type="text" data-subj-name="${s.id}" value="${esc(s.name)}" aria-label="Nome materia" />
                  <input type="number" step="0.5" min="0" data-subj-cfu="${s.id}" value="${s.cfu ?? ''}" placeholder="CFU" class="set-cfu" aria-label="CFU" />
                  <input type="url" data-subj-drive="${s.id}" value="${esc(s.drive_url || '')}" placeholder="Link Drive" aria-label="Link Drive" />
                  <a href="#programma/${s.id}" class="set-link">Programma</a>
                </div>
              `
                )
                .join('')}
            </div>`
          : '<p class="muted">Nessuna materia nell’anno corrente. Aggiungile dalla sezione Programma.</p>'
      }
    </section>
  `

  body.querySelector('#set-logout').addEventListener('click', () => signOut())

  wireThemeButtons(body)

  body.querySelector('#set-style').addEventListener('change', (e) => {
    const style = applyStyle(e.target.value)
    body.querySelector('#set-glass-row').hidden = style !== 'classico'
  })

  body.querySelector('#set-glass').addEventListener('change', (e) => {
    applyGlass(e.target.checked)
  })

  body.querySelector('#set-profile-form').addEventListener('submit', async (e) => {
    e.preventDefault()
    try {
      await upsertProfile(session.user.id, e.target.display_name.value.trim() || null)
      await refresh(status, body, session, 'Profilo salvato.')
    } catch (err) {
      state.msg = 'Errore profilo: ' + err.message
      draw(status, body, session, state)
    }
  })

  body.querySelector('#set-year-form').addEventListener('submit', async (e) => {
    e.preventDefault()
    const f = e.target
    try {
      await addAcademicYear(f.label.value.trim(), f.make_current.checked)
      await refresh(status, body, session)
    } catch (err) {
      state.msg = 'Errore anno: ' + err.message
      draw(status, body, session, state)
    }
  })

  body.querySelectorAll('[data-year-current]').forEach((btn) =>
    btn.addEventListener('click', async () => {
      try {
        await setCurrentAcademicYear(btn.dataset.yearCurrent)
        await refresh(status, body, session)
      } catch (err) {
        state.msg = 'Errore: ' + err.message
        draw(status, body, session, state)
      }
    })
  )

  body.querySelectorAll('[data-year-del]').forEach((btn) =>
    btn.addEventListener('click', async () => {
      if (!await askConfirm('Eliminare questo anno accademico e i relativi semestri/materie?')) return
      try {
        await deleteAcademicYear(btn.dataset.yearDel)
        await refresh(status, body, session)
      } catch (err) {
        state.msg = 'Errore: ' + err.message
        draw(status, body, session, state)
      }
    })
  )

  body.querySelector('#set-sem-form')?.addEventListener('submit', async (e) => {
    e.preventDefault()
    try {
      await addSemester(currentYear.id, e.target.name.value.trim())
      await refresh(status, body, session)
    } catch (err) {
      state.msg = 'Errore semestre: ' + err.message
      draw(status, body, session, state)
    }
  })

  body.querySelectorAll('[data-sem-name]').forEach((inp) =>
    inp.addEventListener('change', async () => {
      const name = inp.value.trim()
      if (!name) return
      try {
        await updateSemester(inp.dataset.semName, { name })
        await refresh(status, body, session)
      } catch (err) {
        state.msg = 'Errore semestre: ' + err.message
        draw(status, body, session, state)
      }
    })
  )

  body.querySelectorAll('[data-subj-row]').forEach((row) => {
    const id = row.dataset.subjRow
    const saveSubj = async (patch) => {
      try {
        await updateSubject(id, patch)
      } catch (err) {
        state.msg = 'Errore materia: ' + err.message
        draw(status, body, session, state)
      }
    }
    row.querySelector('[data-subj-color]').addEventListener('change', (e) =>
      saveSubj({ color: e.target.value })
    )
    row.querySelector('[data-subj-name]').addEventListener('change', (e) => {
      const name = e.target.value.trim()
      if (name) saveSubj({ name })
    })
    row.querySelector('[data-subj-cfu]').addEventListener('change', (e) =>
      saveSubj({ cfu: e.target.value ? Number(e.target.value) : null })
    )
    row.querySelector('[data-subj-drive]').addEventListener('change', (e) =>
      saveSubj({ drive_url: e.target.value.trim() || null })
    )
  })

  body.querySelector('#set-pref-form').addEventListener('submit', async (e) => {
    e.preventDefault()
    const f = e.target
    try {
      const saved = await upsertSettings(session.user.id, {
        review_interval_low: Number(f.review_interval_low.value) || 1,
        review_interval_mid: Number(f.review_interval_mid.value) || 3,
        review_interval_high: Number(f.review_interval_high.value) || 7,
        daily_goal_minutes: Number(f.daily_goal_minutes.value) || 0,
      })
      state.settings = saved
      state.msg = 'Preferenze salvate.'
      draw(status, body, session, state)
    } catch (err) {
      state.msg = 'Errore preferenze: ' + err.message
      draw(status, body, session, state)
    }
  })

  body.querySelector('#set-export').addEventListener('click', async () => {
    try {
      const data = await exportAllData()
      const payload = {
        exported_at: new Date().toISOString(),
        version: 1,
        data,
      }
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' })
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      const d = new Date()
      a.href = url
      a.download = `study-manager-backup-${toISO(d.getFullYear(), d.getMonth(), d.getDate())}.json`
      a.click()
      URL.revokeObjectURL(url)
      // la home usa questa data per ricordare di rifare il backup
      localStorage.setItem('sm-last-backup', payload.exported_at)
      state.msg = 'Backup esportato.'
      draw(status, body, session, state)
    } catch (err) {
      state.msg = 'Errore esportazione: ' + err.message
      draw(status, body, session, state)
    }
  })

  body.querySelector('#set-import').addEventListener('change', async (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    if (!await askConfirm('Ripristinare i dati dal file selezionato? I record con lo stesso ID verranno aggiornati.')) {
      e.target.value = ''
      return
    }
    try {
      const parsed = JSON.parse(await file.text())
      const backupData = parsed?.data || parsed
      const counts = await importBackupData(backupData)
      const summary = Object.entries(counts)
        .map(([k, v]) => `${k}: ${v}`)
        .join(', ')
      await refresh(
        status,
        body,
        session,
        summary ? `Ripristino completato (${summary}).` : 'Nessun dato da ripristinare.'
      )
    } catch (err) {
      state.msg = 'Errore ripristino: ' + err.message
      draw(status, body, session, state)
    }
  })
}
