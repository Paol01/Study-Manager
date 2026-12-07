import './styles/main.css'
import { onAuthChange } from './services/auth.js'
import { renderLogin } from './modules/auth/login.js'
import { renderHome } from './modules/home/home.js'

const app = document.getElementById('app')

onAuthChange((session) => {
  // setTimeout evita di chiamare Supabase dentro il callback di autenticazione
  setTimeout(() => (session ? renderHome(app, session) : renderLogin(app)), 0)
})