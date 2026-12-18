import { esc } from './html.js'

// Finestre di conferma e di avviso nello stile dell'app, al posto di window.confirm.
// Restituisce una Promise<boolean>: true se si preme il pulsante di conferma.
export function askConfirm(message, { ok = 'Conferma', cancel = 'Annulla' } = {}) {
  const danger = /^(eliminare|scartare|annullare|rimuovere|togliere)/i.test(message.trim())
  const okLabel = ok === 'Conferma' && danger ? 'Elimina' : ok
  return openDialog(message, okLabel, cancel, danger)
}

// Messaggio nello stile dell'app, al posto di window.alert (un solo pulsante "OK").
export function showAlert(message) {
  return openDialog(message, 'OK', null, false)
}

function openDialog(message, okLabel, cancel, danger) {
  return new Promise((resolve) => {
    const backdrop = document.createElement('div')
    backdrop.className = 'sub-modal-backdrop confirm-backdrop'
    backdrop.innerHTML = `
      <div class="sub-modal card confirm-modal" role="alertdialog" aria-modal="true" aria-labelledby="confirm-msg">
        <p id="confirm-msg" class="confirm-msg">${esc(message)}</p>
        <div class="confirm-actions">
          ${cancel ? `<button type="button" class="ghost" data-confirm="no">${esc(cancel)}</button>` : ''}
          <button type="button" class="${danger ? 'confirm-danger' : ''}" data-confirm="yes">${esc(okLabel)}</button>
        </div>
      </div>`
    const previous = document.activeElement
    const close = (value) => {
      document.removeEventListener('keydown', onKey, true)
      backdrop.remove()
      if (previous && typeof previous.focus === 'function') previous.focus()
      resolve(value)
    }
    const onKey = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        e.stopPropagation()
        close(false)
      }
    }
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) close(false)
    })
    backdrop.querySelector('[data-confirm="no"]')?.addEventListener('click', () => close(false))
    backdrop.querySelector('[data-confirm="yes"]').addEventListener('click', () => close(true))
    document.addEventListener('keydown', onKey, true)
    document.body.appendChild(backdrop)
    backdrop.querySelector('[data-confirm="yes"]').focus()
  })
}
