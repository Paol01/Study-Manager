import './styles/main.css'
import { onAuthChange } from './services/auth.js'
import { renderLogin } from './modules/auth/login.js'
import { renderHome } from './modules/home/home.js'
import { renderPlaceholder } from './modules/shared/placeholder.js'
import { renderProgram } from './modules/program/program.js'

const app = document.getElementById('app')

const TITLES = {
  orario: 'Orario',
  programma: 'Programma',
  sessioni: 'Sessioni',
  esami: 'Esami',
  statistiche: 'Statistiche',
  impostazioni: 'Impostazioni',
}

let session = null
let rendered = false

function route() {
  if (!session) return renderLogin(app)
  const page = location.hash.replace('#', '')
  if (page === 'programma') renderProgram(app)
  else if (TITLES[page]) renderPlaceholder(app, TITLES[page])
  else renderHome(app, session)
}

onAuthChange((s) => {
  const changed = (s?.user?.id ?? null) !== (session?.user?.id ?? null)
  session = s
  if (changed || !rendered) {
    rendered = true
    // setTimeout evita di chiamare Supabase dentro il callback di autenticazione
    setTimeout(route, 0)
  }
})

window.addEventListener('hashchange', route)