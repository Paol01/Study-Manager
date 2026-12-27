import{Mn as e,Rn as t,hn as n,nt as r,rt as i,sn as a,un as o,ut as s,yt as c}from"./index-f9FE3Rh0.js";import{n as l}from"./obsidian-DHUaQ9iF.js";import{f as u,g as d,h as f,m as p,n as m,p as h,u as g}from"./state-DJcVBjHU.js";import{n as _,t as v}from"./review-BrFe6nu8.js";import{t as y}from"./plan-link-PxZ55Gjc.js";import{t as b}from"./format-CyoNWhzn.js";var x=5,S=8,C=(e,t)=>new Date(e+`T12:00:00`).toLocaleDateString(`it-IT`,t),w=e=>C(e,{weekday:`long`,day:`numeric`,month:`long`}),T=e=>C(e,{day:`numeric`,month:`short`}),E=e=>[`ripasso`,`mescolate`,`rifai`].includes(e.type),D=e=>e?`${e} ${e===1?`argomento`:`argomenti`}`:`ancora nessuno`;async function O(e){e.innerHTML=`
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
  `;let t=e.querySelector(`#rev-status`),n=e.querySelector(`#rev-body`);try{let[e,a,o]=await Promise.all([i(),r(),s()]),c={plan:await y({exams:o,subjects:e,items:a}),history:await k(),busy:!1,error:``};n.isConnected&&A(t,n,c)}catch(e){t.textContent=`Errore: `+e.message}}var k=async()=>(await c()).filter(e=>e.status===`completed`).reverse();function A(e,n,r){let{plan:i}=r,a=(i?.planDay?.items||[]).filter(E);e.textContent=i?j(a):`I ripassi partono dal Piano di studio.`,n.innerHTML=`
    ${r.error?`<p class="muted tt-err" role="alert">${t(r.error)}</p>`:``}
    <div class="pl-cols">
      <div>
        ${i?P(i,a)+I(i):`<section class="card"><p>Non c’è nessun esame da programmare. Aggiungi un appello in <a class="rev-link" href="#esami">Esami</a> e scegli la materia nel <a class="rev-link" href="#piano">Piano</a>: i ripassi arrivano da soli.</p></section>`}
      </div>
      <aside>
        ${i?L(i):``}
        ${R(r.history)}
      </aside>
    </div>`,i&&z(e,n,r)}function j(e){let t=e.filter(e=>!e.done);return t.length?`Oggi ${b(f(t))} di ripasso.`:e.length?`Per oggi hai ripassato tutto.`:`Oggi niente da ripassare.`}var M=(e,t)=>e.subjects.get(t)||{name:`Materia`,color:`#888`},N=(e,n)=>`--subj:${t(M(e,n).color||`#888`)}`;function P(e,t){return`
    <section class="card pl-day">
      <div class="pl-day-head"><h2>Oggi</h2>${t.length?`<span class="muted">${b(f(t))}</span>`:``}</div>
      ${t.length?`<ul class="pl-acts">${t.map(t=>F(e,t)).join(``)}</ul>`:`<p class="muted">Ogni argomento finito nel Piano arriva qui subito con le sue flashcard, poi dopo 2, 7 e 18 giorni.</p>`}
    </section>`}function F(e,n){return`
    <li class="pl-act${n.done?` is-done`:``}" style="${N(e,n.subject_id)}">
      <h3>${t(h(n)?d(n):p(e.notes,n))}</h3>
      <p class="pl-meta">${t(M(e,n.subject_id).name)} · ${h(n)?``:`${d(n)} · `}${b(f([n]))}</p>
      <ul class="pl-rows">
        <li class="pl-row${n.done?` is-done`:``}">
          <label class="pl-time"><input type="checkbox" data-done="${n.id}" ${n.done?`checked`:``} aria-label="Fatto dalle ${u(n.start)} alle ${u(n.end)}" />${u(n.start)}–${u(n.end)}</label>
          <div class="pl-topics">${_(e,n)}</div>
        </li>
      </ul>
    </li>`}function I(n){let r=n.rest.days.map(({day:e,items:t})=>({day:e,items:t.filter(e=>e.type===`rifai`||e.type===`ripasso`&&!e.fresh)})).filter(e=>e.items.length);if(!r.length)return``;let i=({day:r,items:i})=>`
    <li>
      <h3>${r===e(n.today,1)?`Domani`:w(r)}</h3>
      ${i.map(e=>{let r=e.note_ids.map(e=>n.notes.find(t=>t.id===e)?.title).filter(Boolean);return`<p style="${N(n,e.subject_id)}"><strong>${t(M(n,e.subject_id).name)}</strong> <span class="muted">${e.type===`rifai`?`Esercizi da rifare · `:``}${b(f([e]))}</span><br />${t(r.join(` · `))}</p>`}).join(``)}
    </li>`,a=r.slice(x);return`
    <section class="card">
      <div class="pl-day-head"><h2>Prossimi giorni</h2></div>
      <ul class="rev-days">${r.slice(0,x).map(i).join(``)}</ul>
      ${a.length?`<details class="pl-more"><summary>Fino agli esami: altri ${a.length} giorni</summary><ul class="rev-days">${a.map(i).join(``)}</ul></details>`:``}
      <p class="muted pl-hint">Si aggiornano da soli con il <a class="rev-link" href="#piano">Piano</a>. Quasi ogni giorno ci sono anche 10-20 minuti di carte mescolate.</p>
    </section>`}function L(e){let r=o(e.exams,e.today).map(({subjectId:t})=>({subjectId:t,notes:e.notes.filter(e=>e.subject_id===t&&e.kind===`teoria`&&e.finished_on)})),i=t=>{let r=a(t);if(!r)return`ripassi finiti`;let i=n(t);return`${i===1?`ultimo ripasso`:`${i} ripassi, il prossimo`} ${r<=e.today?`da fare adesso`:`il ${T(r)}`}`};return`
    <section class="card rev-topics">
      <h2>Argomenti finiti</h2>
      ${r.map(({subjectId:n,notes:r})=>{let a=`<strong>${t(M(e,n).name)}</strong> <span class="muted">${D(r.length)}</span>`;return r.length?`<details style="${N(e,n)}"><summary>${a}</summary>
                <ul>${r.map(e=>`<li><a href="${t(l(e.vault_path))}" title="Apri in Obsidian">${t(e.title)}</a><small class="muted">${i(e)}</small></li>`).join(``)}</ul>
              </details>`:`<p style="${N(e,n)}">${a}</p>`}).join(``)}
    </section>`}function R(e){if(!e.length)return``;let n=e=>`
    <li><span>${t(e.program_items?.title||`Argomento`)}</span>
      <small class="muted">${T(e.due_date)}${e.ratingLabel?` · ${t(e.ratingLabel)}`:``}</small></li>`,r=e.slice(S);return`
    <section class="card rev-topics">
      <h2>Già ripassati</h2>
      <ul>${e.slice(0,S).map(n).join(``)}</ul>
      ${r.length?`<details class="pl-more"><summary>e altri ${r.length}</summary><ul>${r.map(n).join(``)}</ul></details>`:``}
    </section>`}function z(e,t,n){let r=async r=>{if(!n.busy){n.busy=!0,t.querySelectorAll(`button, input`).forEach(e=>e.disabled=!0);try{await r(),m(n.plan),n.history=await k(),n.error=``}catch(e){n.error=`Errore: `+e.message}n.busy=!1,t.isConnected&&A(e,t,n)}};t.querySelectorAll(`[data-done]`).forEach(e=>e.addEventListener(`change`,()=>r(()=>g(n.plan,e.dataset.done,e.checked)))),v(t,n.plan,r)}export{O as renderReviews};