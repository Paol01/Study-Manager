import { sendMagicLink, signInWithPassword } from '../../services/auth.js'

export function renderLogin(root) {
  root.innerHTML = `
    <main class="login">
      <h1>Study Manager</h1>
      <p class="muted">Accedi per continuare.</p>

      <form id="login-form" class="stack">
        <input name="email" type="email" placeholder="Email" required autocomplete="username" />
        <input name="password" type="password" placeholder="Password" required autocomplete="current-password" />
        <button type="submit">Accedi</button>
      </form>

      <p class="muted">
        Oppure <button type="button" id="magic" class="link">ricevi un link via email</button>
      </p>
      <p id="login-msg" class="muted"></p>
    </main>
  `

  const form = root.querySelector('#login-form')
  const msg = root.querySelector('#login-msg')

  form.addEventListener('submit', async (e) => {
    e.preventDefault()
    const button = form.querySelector('button[type="submit"]')
    button.disabled = true
    msg.textContent = 'Accesso in corso…'

    const { error } = await signInWithPassword(form.email.value.trim(), form.password.value)

    // Se l'accesso riesce, onAuthChange in main.js mostra la Home
    if (error) {
      msg.textContent = 'Errore: ' + error.message
      button.disabled = false
    }
  })

  root.querySelector('#magic').addEventListener('click', async () => {
    const email = form.email.value.trim()
    if (!email) {
      msg.textContent = 'Scrivi prima la tua email.'
      return
    }
    msg.textContent = 'Invio in corso…'
    const { error } = await sendMagicLink(email)
    msg.textContent = error
      ? 'Errore: ' + error.message
      : 'Link inviato. Controlla la posta (anche lo spam).'
  })
}