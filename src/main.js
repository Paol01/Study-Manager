import './styles/main.css'
import { onAuthChange } from './services/auth.js'
import { renderLogin } from './modules/auth/login.js'
import { renderHome } from './modules/home/home.js'
import { renderProgram } from './modules/program/program.js'
import { renderSubject } from './modules/program/subject.js'
import { renderTimetable } from './modules/timetable/timetable.js'
import { renderExams } from './modules/exams/exams.js'
import { renderSessions } from './modules/sessions/sessions.js'
import { renderSettings } from './modules/settings/settings.js'
import { renderTodos } from './modules/todos/todos.js'
import { renderReviews } from './modules/reviews/reviews.js'
import { renderAnnotations } from './modules/annotations/annotations.js'
import { renderStatistics } from './modules/statistics/statistics.js'
import { renderDailyActivities } from './modules/daily/daily.js'

const app = document.getElementById('app')

let session = null
let rendered = false

function route() {
  if (!session) return renderLogin(app)
  const [page, id] = location.hash.replace('#', '').split('/')
  if (page === 'orario') renderTimetable(app)
  else if (page === 'esami') renderExams(app)
  else if (page === 'sessioni') renderSessions(app)
  else if (page === 'cose-da-fare') renderTodos(app)
  else if (page === 'ripassi') renderReviews(app)
  else if (page === 'annotazioni') renderAnnotations(app)
  else if (page === 'statistiche') renderStatistics(app)
  else if (page === 'attivita-giornaliere') renderDailyActivities(app)
  else if (page === 'impostazioni') renderSettings(app, session)
  else if (page === 'programma' && id) renderSubject(app, id)
  else if (page === 'programma') renderProgram(app)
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