/* global URL */
// Prototipo "liquid glass": stessa app, ma con dati di prova e senza login.
// Avvio: npx vite --config prototipo/vite.config.js
import { defineConfig } from 'vite'
import { fileURLToPath } from 'node:url'

const here = (p) => fileURLToPath(new URL(p, import.meta.url))

export default defineConfig({
  root: here('..'),
  base: '/Study-Manager/',
  plugins: [
    {
      name: 'dati-di-prova',
      enforce: 'pre',
      resolveId(source) {
        if (source.endsWith('services/database.js')) return here('./database.mock.js')
        if (source.endsWith('services/auth.js')) return here('./auth.mock.js')
        if (source.endsWith('config/supabase.js')) return here('./supabase.mock.js')
        return null
      },
    },
    {
      name: 'liquid-glass',
      // Aggiunge lo stile di prova. Con ?vetro=0 nell'indirizzo si vede lo stile attuale.
      transformIndexHtml(html) {
        return html
          .replace(
            '</head>',
            `  <link rel="stylesheet" href="/Study-Manager/prototipo/liquid-glass.css" />
    <script>
      if (!/[?&]vetro=0/.test(location.search) && localStorage.getItem('sm-glass') !== '0') {
        document.documentElement.classList.add('liquid-glass')
      }
    </script>
  </head>`
          )
          .replace('<body>', '<body>\n    <div class="lg-backdrop" aria-hidden="true"><i></i><i></i><i></i><i></i></div>')
      },
    },
  ],
})
