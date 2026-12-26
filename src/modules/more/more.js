import { signOut } from '../../services/auth.js'
import { themeButtonsHTML, wireThemeButtons } from '../../utils/theme.js'

// Pagina «Altro» del menu in basso (telefono, stile sobrio): le sezioni che non stanno nella barra e il colore.
// sections: [{ id, label, icon }] già pronte da main.js.
export function renderMore(root, sections) {
  root.innerHTML = `
    <main class="set-page more-page">
      <div class="bento-grid">
        <section class="card bento-hero">
          <div class="bento-hero-inner"><h1 class="bento-date-badge">Altro</h1></div>
        </section>
        <nav class="card more-list" aria-label="Altre sezioni">
          ${sections.map((s) => `<a href="#${s.id}">${s.icon}<span>${s.label}</span></a>`).join('')}
        </nav>
        <section class="card">
          <h2>Colore del sito</h2>
          ${themeButtonsHTML()}
        </section>
        <button type="button" class="ghost more-logout" id="more-logout">Esci</button>
      </div>
    </main>
  `
  wireThemeButtons(root)
  root.querySelector('#more-logout').addEventListener('click', () => signOut())
}
