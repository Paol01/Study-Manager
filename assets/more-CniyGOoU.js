import{Yn as e,ar as t,or as n}from"./index-DjBhWBII.js";function r(r,i){r.innerHTML=`
    <main class="set-page more-page">
      <div class="bento-grid">
        <section class="card bento-hero">
          <div class="bento-hero-inner"><h1 class="bento-date-badge">Altro</h1></div>
        </section>
        <nav class="card more-list" aria-label="Altre sezioni">
          ${i.map(e=>`<a href="#${e.id}">${e.icon}<span>${e.label}</span></a>`).join(``)}
        </nav>
        <section class="card">
          <h2>Colore del sito</h2>
          ${t()}
        </section>
        <button type="button" class="ghost more-logout" id="more-logout">Esci</button>
      </div>
    </main>
  `,n(r),r.querySelector(`#more-logout`).addEventListener(`click`,()=>e())}export{r as renderMore};