export function renderPlaceholder(root, title) {
  root.innerHTML = `
    <main>
      <header class="topbar">
        <a href="#home" class="back">‹ Home</a>
        <strong>${title}</strong>
        <span></span>
      </header>
      <section class="card">
        <p class="muted">Sezione in costruzione.</p>
      </section>
    </main>
  `
}