import { supabase } from '../../config/supabase.js'
import { signOut } from '../../services/auth.js'

export function renderHome(root, session) {
  root.innerHTML = `
    <main class="home">
      <header class="topbar">
        <div>
          <strong>Study Manager</strong>
          <div class="muted" id="user-email"></div>
        </div>
        <button id="logout">Esci</button>
      </header>
      <section class="card">
        <h2>Verifica collegamento</h2>
        <p id="db-check" class="muted">Controllo in corso…</p>
      </section>
    </main>
  `

  root.querySelector('#user-email').textContent = session.user.email
  root.querySelector('#logout').addEventListener('click', () => signOut())

  // Controllo che database e policy RLS rispondano
  supabase
    .from('profiles')
    .select('id')
    .then(({ data, error }) => {
      const el = root.querySelector('#db-check')
      if (!el) return
      el.textContent = error
        ? 'Errore database: ' + error.message
        : `Database raggiunto. Profili visibili: ${data.length} (deve essere 1).`
    })
}