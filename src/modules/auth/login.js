import { sendMagicLink } from '../../services/auth.js'

export function renderLogin(root) {
  root.innerHTML = `
    <main class="login">
      <h1>Study Manager</h1>
      <p class="muted">Inserisci la tua email: ti invio un link per accedere.</p>
      <form id="login-form">
        <input id="email" type="email" placeholder="nome@email.it" required autocomplete="email" />
        <button type="submit">Invia link di accesso</button>
      </form>
      <p id="login-msg" class="muted"></p>
    </main>
  `

  const form = root.querySelector('#login-form')
  const msg = root.querySelector('#login-msg')

  form.addEventListener('submit', async (e) => {
    e.preventDefault()
    const button = form.querySelector('button')
    button.disabled = true
    msg.textContent = 'Invio in corso…'

    const { error } = await sendMagicLink(form.email.value.trim())

    if (error) {
      msg.textContent = 'Errore: ' + error.message
      button.disabled = false
    } else {
      msg.textContent = 'Link inviato. Controlla la posta (anche lo spam) e aprilo su questo dispositivo.'
    }
  })
}