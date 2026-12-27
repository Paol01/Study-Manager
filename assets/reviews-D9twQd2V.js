import{Nn as e,cn as t,dn as n,gn as r,nt as i,rt as a,ut as o,yt as s,zn as c}from"./index-CjGw1f1h.js";import{n as l}from"./obsidian-DHUaQ9iF.js";import{_ as u,f as d,g as f,h as p,r as m,v as h,y as g}from"./state-Bts3-B3n.js";import{n as _,t as v}from"./review-Gh6tK-4-.js";import{t as y}from"./plan-link-sizsL32S.js";import{t as b}from"./format-CRCA3ozs.js";var x=5,S=8,C=(e,t)=>new Date(e+`T12:00:00`).toLocaleDateString(`it-IT`,t),w=e=>C(e,{weekday:`long`,day:`numeric`,month:`long`}),T=e=>C(e,{day:`numeric`,month:`short`}),E=e=>[`ripasso`,`mescolate`,`rifai`].includes(e.type),D=e=>e?`${e} ${e===1?`argomento`:`argomenti`}`:`ancora nessuno`;async function O(e){e.innerHTML=`
    <main class="pl-page rev-page">
      <div class="bento-grid">
        <section class="card bento-hero">
          <div class="bento-hero-inner">
            <div class="bento-hero-left">
              <div class="bento-date-badge st-hero-badge">Ripassi</div>
              <div class="bento-hero-sub"><span id="rev-status" class="muted">Caricamento…</span></div>
            </div>
          </div>
        </section>
        <div id="rev-body"></div>
      </div>
    </main>
  `;let t=e.querySelector(`#rev-status`),n=e.querySelector(`#rev-body`);try{let[e,r,s]=await Promise.all([a(),i(),o()]),c={plan:await y({exams:s,subjects:e,items:r}),history:await k(),busy:!1,error:``};n.isConnected&&A(t,n,c)}catch(e){t.textContent=`Errore: `+e.message}}var k=async()=>(await s()).filter(e=>e.status===`completed`).reverse();function A(e,t,n){let{plan:r}=n,i=(r?.planDay?.items||[]).filter(E);e.textContent=r?j(i):`I ripassi partono dal Piano di studio.`,t.innerHTML=`
    ${n.error?`<p class="muted tt-err" role="alert">${c(n.error)}</p>`:``}
    <div class="pl-cols">
      <div>
        ${r?P(r,i)+I(r):`<section class="card"><p>Non c’è nessun esame da programmare. Aggiungi un appello in <a class="rev-link" href="#esami">Esami</a> e scegli la materia nel <a class="rev-link" href="#piano">Piano</a>: i ripassi arrivano da soli.</p></section>`}
      </div>
      <aside>
        ${r?L(r):``}
        ${R(n.history)}
      </aside>
    </div>`,r&&z(e,t,n)}function j(e){let t=e.filter(e=>!e.done);return t.length?`Oggi ${b(h(t))} di ripasso.`:e.length?`Per oggi hai ripassato tutto.`:`Oggi niente da ripassare.`}var M=(e,t)=>e.subjects.get(t)||{name:`Materia`,color:`#888`},N=(e,t)=>`--subj:${c(M(e,t).color||`#888`)}`;function P(e,t){return`
    <section class="card pl-day">
      <div class="pl-day-head"><h2>Oggi</h2>${t.length?`<span class="muted">${b(h(t))}</span>`:``}</div>
      ${t.length?`<ul class="pl-acts">${t.map(t=>F(e,t)).join(``)}</ul>`:`<p class="muted">Ogni argomento finito nel Piano arriva qui subito con le sue flashcard, poi dopo 2, 7 e 18 giorni.</p>`}
    </section>`}function F(e,t){return`
    <li class="pl-act${t.done?` is-done`:``}" style="${N(e,t.subject_id)}">
      <h3>${c(f(t)?g(t):u(e.notes,t))}</h3>
      <p class="pl-meta">${c(M(e,t.subject_id).name)} · ${f(t)?``:`${g(t)} · `}${b(h([t]))}</p>
      <ul class="pl-rows">
        <li class="pl-row${t.done?` is-done`:``}">
          <label class="pl-time"><input type="checkbox" data-done="${t.id}" ${t.done?`checked`:``} aria-label="Fatto dalle ${p(t.start)} alle ${p(t.end)}" />${p(t.start)}–${p(t.end)}</label>
          <div class="pl-topics">${_(e,t)}</div>
        </li>
      </ul>
    </li>`}function I(t){let n=t.rest.days.map(({day:e,items:t})=>({day:e,items:t.filter(e=>e.type===`rifai`||e.type===`ripasso`&&!e.fresh)})).filter(e=>e.items.length);if(!n.length)return``;let r=({day:n,items:r})=>`
    <li>
      <h3>${n===e(t.today,1)?`Domani`:w(n)}</h3>
      ${r.map(e=>{let n=e.note_ids.map(e=>t.notes.find(t=>t.id===e)?.title).filter(Boolean);return`<p style="${N(t,e.subject_id)}"><strong>${c(M(t,e.subject_id).name)}</strong> <span class="muted">${e.type===`rifai`?`Esercizi da rifare · `:``}${b(h([e]))}</span><br />${c(n.join(` · `))}</p>`}).join(``)}
    </li>`,i=n.slice(x);return`
    <section class="card">
      <div class="pl-day-head"><h2>Prossimi giorni</h2></div>
      <ul class="rev-days">${n.slice(0,x).map(r).join(``)}</ul>
      ${i.length?`<details class="pl-more"><summary>Fino agli esami: altri ${i.length} giorni</summary><ul class="rev-days">${i.map(r).join(``)}</ul></details>`:``}
      <p class="muted pl-hint">Si aggiornano da soli con il <a class="rev-link" href="#piano">Piano</a>. Quasi ogni giorno ci sono anche 10-20 minuti di carte mescolate.</p>
    </section>`}function L(e){let i=n(e.exams,e.today).map(({subjectId:t})=>({subjectId:t,notes:e.notes.filter(e=>e.subject_id===t&&e.kind===`teoria`&&e.finished_on)})),a=n=>{let i=t(n);if(!i)return`ripassi finiti`;let a=r(n);return`${a===1?`ultimo ripasso`:`${a} ripassi, il prossimo`} ${i<=e.today?`da fare adesso`:`il ${T(i)}`}`};return`
    <section class="card rev-topics">
      <h2>Argomenti finiti</h2>
      ${i.map(({subjectId:t,notes:n})=>{let r=`<strong>${c(M(e,t).name)}</strong> <span class="muted">${D(n.length)}</span>`;return n.length?`<details style="${N(e,t)}"><summary>${r}</summary>
                <ul>${n.map(e=>`<li><a href="${c(l(e.vault_path))}" title="Apri in Obsidian">${c(e.title)}</a><small class="muted">${a(e)}</small></li>`).join(``)}</ul>
              </details>`:`<p style="${N(e,t)}">${r}</p>`}).join(``)}
    </section>`}function R(e){if(!e.length)return``;let t=e=>`
    <li><span>${c(e.program_items?.title||`Argomento`)}</span>
      <small class="muted">${T(e.due_date)}${e.ratingLabel?` · ${c(e.ratingLabel)}`:``}</small></li>`,n=e.slice(S);return`
    <section class="card rev-topics">
      <h2>Già ripassati</h2>
      <ul>${e.slice(0,S).map(t).join(``)}</ul>
      ${n.length?`<details class="pl-more"><summary>e altri ${n.length}</summary><ul>${n.map(t).join(``)}</ul></details>`:``}
    </section>`}function z(e,t,n){let r=async r=>{if(!n.busy){n.busy=!0,t.querySelectorAll(`button, input`).forEach(e=>e.disabled=!0);try{await r(),m(n.plan),n.history=await k(),n.error=``}catch(e){n.error=`Errore: `+e.message}n.busy=!1,t.isConnected&&A(e,t,n)}};t.querySelectorAll(`[data-done]`).forEach(e=>e.addEventListener(`change`,()=>r(()=>d(n.plan,e.dataset.done,e.checked)))),v(t,n.plan,r)}export{O as renderReviews};