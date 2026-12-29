import{Dn as e,Kn as t,Qn as n,bt as r,hn as i,nt as a,rt as o,ut as s,xn as c}from"./index-BTOgwDG8.js";import{n as l}from"./scene-CnOH7x2a.js";import{n as u}from"./obsidian-CnmXyIRf.js";import{a as d,b as f,v as p,x as m,y as h}from"./program-links-2egT4fRp.js";import{n as g,t as _}from"./review-BqZyFBn0.js";import{C as v,i as y}from"./state-BNSRGu2h.js";import{n as b}from"./plan-link-NwhO2Ep1.js";import{t as x}from"./format-puiS_jlO.js";var S=5,C=8,w=(e,t)=>new Date(e+`T12:00:00`).toLocaleDateString(`it-IT`,t),T=e=>w(e,{weekday:`long`,day:`numeric`,month:`long`}),E=e=>w(e,{day:`numeric`,month:`short`}),D=e=>[`ripasso`,`mescolate`,`rifai`].includes(e.type),O=e=>e?`${e} ${e===1?`argomento`:`argomenti`}`:`ancora nessuno`;async function k(e){e.innerHTML=`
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
  `;let t=e.querySelector(`#rev-status`),n=e.querySelector(`#rev-body`);try{let[e,r,i]=await Promise.all([o(),a(),s()]),c={plan:await b({exams:i,subjects:e,items:r}),history:await A(),busy:!1,error:``};n.isConnected&&j(t,n,c)}catch(e){t.textContent=`Errore: `+e.message}}var A=async()=>(await r()).filter(e=>e.status===`completed`).reverse();function j(e,t,r){let{plan:i}=r,a=(i?.planDay?.items||[]).filter(D);l(`ripassi`,{plan:i,isReview:D}),e.textContent=i?M(a):`I ripassi partono dal Piano di studio.`,t.innerHTML=`
    ${r.error?`<p class="muted tt-err" role="alert">${n(r.error)}</p>`:``}
    <div class="pl-cols">
      <div>
        ${i?F(i,a)+L(i):`<section class="card"><p>Non c’è nessun esame da programmare. Aggiungi un appello in <a class="rev-link" href="#esami">Esami</a> e scegli la materia nel <a class="rev-link" href="#piano">Piano</a>: i ripassi arrivano da soli.</p></section>`}
      </div>
      <aside>
        ${i?R(i):``}
        ${z(r.history)}
      </aside>
    </div>`,i&&B(e,t,r)}function M(e){let t=e.filter(e=>!e.done);return t.length?`Oggi ${x(f(t))} di ripasso.`:e.length?`Per oggi hai ripassato tutto.`:`Oggi niente da ripassare.`}var N=(e,t)=>e.subjects.get(t)||{name:`Materia`,color:`#888`},P=(e,t)=>`--subj:${n(N(e,t).color||`#888`)}`;function F(e,t){return`
    <section class="card pl-day">
      <div class="pl-day-head"><h2>Oggi</h2>${t.length?`<span class="muted">${x(f(t))}</span>`:``}</div>
      ${t.length?`<ul class="pl-acts">${t.map(t=>I(e,t)).join(``)}</ul>`:`<p class="muted">Ogni argomento finito nel Piano arriva qui subito con le sue flashcard, poi dopo 2, 7 e 18 giorni.</p>`}
    </section>`}function I(e,t){return`
    <li class="pl-act${t.done?` is-done`:``}" style="${P(e,t.subject_id)}">
      <h3>${n(d(e,[t]))}</h3>
      <p class="pl-meta">${n(N(e,t.subject_id).name)} · ${h(t)?``:`${m(t)} · `}${x(f([t]))}</p>
      <ul class="pl-rows">
        <li class="pl-row${t.done?` is-done`:``}">
          <label class="pl-time"><input type="checkbox" data-done="${t.id}" ${t.done?`checked`:``} aria-label="Fatto dalle ${p(t.start)} alle ${p(t.end)}" />${p(t.start)}–${p(t.end)}</label>
          <div class="pl-topics">${g(e,t)}</div>
        </li>
      </ul>
    </li>`}function L(e){let r=e.rest.days.map(({day:e,items:t})=>({day:e,items:t.filter(e=>e.type===`rifai`||e.type===`ripasso`&&!e.fresh)})).filter(e=>e.items.length);if(!r.length)return``;let i=({day:r,items:i})=>`
    <li>
      <h3>${r===t(e.today,1)?`Domani`:T(r)}</h3>
      ${i.map(t=>`<p style="${P(e,t.subject_id)}"><strong>${n(N(e,t.subject_id).name)}</strong> <span class="muted">${t.type===`rifai`?`Esercizi da rifare · `:``}${x(f([t]))}</span><br />${n(d(e,[t]))}</p>`).join(``)}
    </li>`,a=r.slice(S);return`
    <section class="card">
      <div class="pl-day-head"><h2>Prossimi giorni</h2></div>
      <ul class="rev-days">${r.slice(0,S).map(i).join(``)}</ul>
      ${a.length?`<details class="pl-more"><summary>Fino agli esami: altri ${a.length} giorni</summary><ul class="rev-days">${a.map(i).join(``)}</ul></details>`:``}
      <p class="muted pl-hint">Si aggiornano da soli con il <a class="rev-link" href="#piano">Piano</a>. Quasi ogni giorno ci sono anche 10-20 minuti di carte mescolate.</p>
    </section>`}function R(t){let r=c(t.exams,t.today).map(({subjectId:e})=>({subjectId:e,notes:t.notes.filter(t=>t.subject_id===e&&t.kind===`teoria`&&t.finished_on)})),a=n=>{let r=i(n);if(!r)return`ripassi finiti`;let a=e(n);return`${a===1?`ultimo ripasso`:`${a} ripassi, il prossimo`} ${r<=t.today?`da fare adesso`:`il ${E(r)}`}`};return`
    <section class="card rev-topics">
      <h2>Argomenti finiti</h2>
      ${r.map(({subjectId:e,notes:r})=>{let i=`<strong>${n(N(t,e).name)}</strong> <span class="muted">${O(r.length)}</span>`;return r.length?`<details style="${P(t,e)}"><summary>${i}</summary>
                <ul>${r.map(e=>`<li><a href="${n(u(e.vault_path))}" title="Apri in Obsidian">${n(e.title)}</a><small class="muted">${a(e)}</small></li>`).join(``)}</ul>
              </details>`:`<p style="${P(t,e)}">${i}</p>`}).join(``)}
    </section>`}function z(e){if(!e.length)return``;let t=e=>`
    <li><span>${n(e.program_items?.title||`Argomento`)}</span>
      <small class="muted">${E(e.due_date)}${e.ratingLabel?` · ${n(e.ratingLabel)}`:``}</small></li>`,r=e.slice(C);return`
    <section class="card rev-topics">
      <h2>Già ripassati</h2>
      <ul>${e.slice(0,C).map(t).join(``)}</ul>
      ${r.length?`<details class="pl-more"><summary>e altri ${r.length}</summary><ul>${r.map(t).join(``)}</ul></details>`:``}
    </section>`}function B(e,t,n){let r=async r=>{if(!n.busy){n.busy=!0,t.querySelectorAll(`button, input`).forEach(e=>e.disabled=!0);try{await r(),y(n.plan),n.history=await A(),n.error=``}catch(e){n.error=`Errore: `+e.message}n.busy=!1,t.isConnected&&j(e,t,n)}};t.querySelectorAll(`[data-done]`).forEach(e=>e.addEventListener(`change`,()=>r(()=>v(n.plan,[e.dataset.done],e.checked)))),_(t,n.plan,r)}export{k as renderReviews};