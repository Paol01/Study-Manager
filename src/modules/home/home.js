import { supabase } from '../../config/supabase.js'
import { signOut } from '../../services/auth.js'
import { renderCalendar } from '../calendar/calendar.js'

const SECTIONS = [
  { id: 'orario', label: 'Orario', color: '#a8c8f0' },
  { id: 'programma', label: 'Programma', color: '#e0a0dc' },
  { id: 'sessioni', label: 'Sessioni', color: '#b4b4b4' },
  { id: 'cose-da-fare', label: 'Cose da fare', color: '#9fe3b4' },
  { id: 'ripassi', label: 'Ripassi', color: '#f7a6a6' },
  { id: 'esami', label: 'Esami', color: '#f4c6aa' },
  { id: 'annotazioni', label: 'Annotazioni', color: '#b8d8f8' },
  { id: 'statistiche', label: 'Statistiche', color: '#fbfb9c' },
]

export function renderHome(root, session) {
  root.innerHTML = `
    <main class="home">
      <header class="home-top">
        <div class="pill" id="user-name"></div>
        <div class="pill stats">
          <span><strong>0 h</strong> studiate</span>
          <span><strong>0%</strong> programma</span>
          <span><strong>0</strong> attività</span>
        </div>
      </header>

      <div id="year" class="muted year"></div>

      <section class="card">
        <div id="calendar"></div>
        <p id="day-info" class="muted"></p>
      </section>

      <nav class="tiles">
        ${SECTIONS.map(
          (s) => `<a class="tile" href="#${s.id}" style="background:${s.color}">${s.label}</a>`
        ).join('')}
      </nav>

      <footer class="home-bottom">
        <a href="#impostazioni" class="muted">Impostazioni</a>
        <button id="logout" class="ghost">Esci</button>
      </footer>
    </main>
  `

  root.querySelector('#user-name').textContent = session.user.email.split('@')[0]
  root.querySelector('#logout').addEventListener('click', () => signOut())

  const dayInfo = root.querySelector('#day-info')
  renderCalendar(root.querySelector('#calendar'), {
    onSelect: (iso) => {
      dayInfo.textContent = `Giorno selezionato: ${iso}. Qui vedremo lezioni, scadenze ed esami.`
    },
  })

  loadYear(root)
}

async function loadYear(root) {
  const el = root.querySelector('#year')
  if (!el) return

  const { data, error } = await supabase
    .from('academic_years')
    .select('id,label')
    .eq('is_current', true)
    .maybeSingle()

  if (error) {
    el.textContent = 'Errore: ' + error.message
    return
  }
  if (data) {
    el.textContent = 'Anno accademico ' + data.label
    return
  }

  el.innerHTML = '<button class="ghost" id="create-year">Crea anno accademico 2026/2027</button>'
  el.querySelector('#create-year').addEventListener('click', async () => {
    const { error: insertError } = await supabase
      .from('academic_years')
      .insert({ label: '2026/2027', is_current: true })
    if (insertError) el.textContent = 'Errore: ' + insertError.message
    else loadYear(root)
  })
}