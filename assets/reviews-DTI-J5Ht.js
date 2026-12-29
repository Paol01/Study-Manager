import{On as e,Sn as t,Xn as n,bt as r,gn as i,nr as a,nt as o,rt as s,ut as c}from"./index-CKf_7Zfm.js";import{n as l}from"./scene-CnOH7x2a.js";import{n as u}from"./obsidian-CnmXyIRf.js";import{a as d,b as f,v as p,x as m,y as h}from"./program-links-KPMdh_l_.js";import{n as g,t as _}from"./review-oo4Oywos.js";import{i as v,w as y}from"./state-ClENDS7_.js";import{n as b}from"./plan-link-CA-UNMe8.js";import{t as x}from"./format-CLLtr3Xp.js";var S=5,C=8,w=(e,t)=>new Date(e+`T12:00:00`).toLocaleDateString(`it-IT`,t),T=e=>w(e,{weekday:`long`,day:`numeric`,month:`long`}),E=e=>w(e,{day:`numeric`,month:`short`}),D=e=>[`ripasso`,`mescolate`,`rifai`].includes(e.type),O=e=>e?`${e} ${e===1?`argomento`:`argomenti`}`:`ancora nessuno`;async function k(e){e.innerHTML=`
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
  `;let t=e.querySelector(`#rev-status`),n=e.querySelector(`#rev-body`);try{let[e,r,i]=await Promise.all([s(),o(),c()]),a={plan:await b({exams:i,subjects:e,items:r}),history:await A(),busy:!1,error:``};n.isConnected&&j(t,n,a)}catch(e){t.textContent=`Errore: `+e.message}}var A=async()=>(await r()).filter(e=>e.status===`completed`).reverse();function j(e,t,n){let{plan:r}=n,i=(r?.planDay?.items||[]).filter(D);l(`ripassi`,{plan:r,isReview:D}),e.textContent=r?M(i):`I ripassi partono dal Piano di studio.`,t.innerHTML=`
    ${n.error?`<p class="muted tt-err" role="alert">${a(n.error)}</p>`:``}
    <div class="pl-cols">
      <div>
        ${r?F(r,i)+L(r):`<section class="card"><p>Non c’è nessun esame da programmare. Aggiungi un appello in <a class="rev-link" href="#esami">Esami</a> e scegli la materia nel <a class="rev-link" href="#piano">Piano</a>: i ripassi arrivano da soli.</p></section>`}
      </div>
      <aside>
        ${r?R(r):``}
        ${z(n.history)}
      </aside>
    </div>`,r&&B(e,t,n)}function M(e){let t=e.filter(e=>!e.done);return t.length?`Oggi ${x(f(t))} di ripasso.`:e.length?`Per oggi hai ripassato tutto.`:`Oggi niente da ripassare.`}var N=(e,t)=>e.subjects.get(t)||{name:`Materia`,color:`#888`},P=(e,t)=>`--subj:${a(N(e,t).color||`#888`)}`;function F(e,t){return`
    <section class="card pl-day">
      <div class="pl-day-head"><h2>Oggi</h2>${t.length?`<span class="muted">${x(f(t))}</span>`:``}</div>
      ${t.length?`<ul class="pl-acts">${t.map(t=>I(e,t)).join(``)}</ul>`:`<p class="muted">Ogni argomento finito nel Piano arriva qui subito con le sue flashcard, poi dopo 2, 7 e 18 giorni.</p>`}
    </section>`}function I(e,t){return`
    <li class="pl-act${t.done?` is-done`:``}" style="${P(e,t.subject_id)}">
      <h3>${a(d(e,[t]))}</h3>
      <p class="pl-meta">${a(N(e,t.subject_id).name)} · ${h(t)?``:`${m(t)} · `}${x(f([t]))}</p>
      <ul class="pl-rows">
        <li class="pl-row${t.done?` is-done`:``}">
          <label class="pl-time"><input type="checkbox" data-done="${t.id}" ${t.done?`checked`:``} aria-label="Fatto dalle ${p(t.start)} alle ${p(t.end)}" />${p(t.start)}–${p(t.end)}</label>
          <div class="pl-topics">${g(e,t)}</div>
        </li>
      </ul>
    </li>`}function L(e){let t=e.rest.days.map(({day:e,items:t})=>({day:e,items:t.filter(e=>e.type===`rifai`||e.type===`ripasso`&&!e.fresh)})).filter(e=>e.items.length);if(!t.length)return``;let r=({day:t,items:r})=>`
    <li>
      <h3>${t===n(e.today,1)?`Domani`:T(t)}</h3>
      ${r.map(t=>`<p style="${P(e,t.subject_id)}"><strong>${a(N(e,t.subject_id).name)}</strong> <span class="muted">${t.type===`rifai`?`Esercizi da rifare · `:``}${x(f([t]))}</span><br />${a(d(e,[t]))}</p>`).join(``)}
    </li>`,i=t.slice(S);return`
    <section class="card">
      <div class="pl-day-head"><h2>Prossimi giorni</h2></div>
      <ul class="rev-days">${t.slice(0,S).map(r).join(``)}</ul>
      ${i.length?`<details class="pl-more"><summary>Fino agli esami: altri ${i.length} giorni</summary><ul class="rev-days">${i.map(r).join(``)}</ul></details>`:``}
      <p class="muted pl-hint">Si aggiornano da soli con il <a class="rev-link" href="#piano">Piano</a>. Quasi ogni giorno ci sono anche 10-20 minuti di carte mescolate.</p>
    </section>`}function R(n){let r=t(n.exams,n.today).map(({subjectId:e})=>({subjectId:e,notes:n.notes.filter(t=>t.subject_id===e&&t.kind===`teoria`&&t.finished_on)})),o=t=>{let r=i(t);if(!r)return`ripassi finiti`;let a=e(t);return`${a===1?`ultimo ripasso`:`${a} ripassi, il prossimo`} ${r<=n.today?`da fare adesso`:`il ${E(r)}`}`};return`
    <section class="card rev-topics">
      <h2>Argomenti finiti</h2>
      ${r.map(({subjectId:e,notes:t})=>{let r=`<strong>${a(N(n,e).name)}</strong> <span class="muted">${O(t.length)}</span>`;return t.length?`<details style="${P(n,e)}"><summary>${r}</summary>
                <ul>${t.map(e=>`<li><a href="${a(u(e.vault_path))}" title="Apri in Obsidian">${a(e.title)}</a><small class="muted">${o(e)}</small></li>`).join(``)}</ul>
              </details>`:`<p style="${P(n,e)}">${r}</p>`}).join(``)}
    </section>`}function z(e){if(!e.length)return``;let t=e=>`
    <li><span>${a(e.program_items?.title||`Argomento`)}</span>
      <small class="muted">${E(e.due_date)}${e.ratingLabel?` · ${a(e.ratingLabel)}`:``}</small></li>`,n=e.slice(C);return`
    <section class="card rev-topics">
      <h2>Già ripassati</h2>
      <ul>${e.slice(0,C).map(t).join(``)}</ul>
      ${n.length?`<details class="pl-more"><summary>e altri ${n.length}</summary><ul>${n.map(t).join(``)}</ul></details>`:``}
    </section>`}function B(e,t,n){let r=async r=>{if(!n.busy){n.busy=!0,t.querySelectorAll(`button, input`).forEach(e=>e.disabled=!0);try{await r(),v(n.plan),n.history=await A(),n.error=``}catch(e){n.error=`Errore: `+e.message}n.busy=!1,t.isConnected&&j(e,t,n)}};t.querySelectorAll(`[data-done]`).forEach(e=>e.addEventListener(`change`,()=>r(()=>y(n.plan,[e.dataset.done],e.checked)))),_(t,n.plan,r)}export{k as renderReviews};