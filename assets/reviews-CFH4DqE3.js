import{Bn as e,Pn as t,_n as n,fn as r,ln as i,nt as a,rt as o,ut as s,yt as c}from"./index-UtSgYtft.js";import{n as l}from"./scene-CnOH7x2a.js";import{n as u}from"./obsidian-DHUaQ9iF.js";import{a as d,i as f,n as p,r as m,t as h}from"./format-CeBkuaCm.js";import{n as g,t as _}from"./review-DukZ1-6m.js";import{f as v,r as y}from"./state-D2nARft8.js";import{t as b}from"./plan-link-rs5hDXDO.js";import{t as x}from"./format-BpJM7fpo.js";var S=5,C=8,w=(e,t)=>new Date(e+`T12:00:00`).toLocaleDateString(`it-IT`,t),T=e=>w(e,{weekday:`long`,day:`numeric`,month:`long`}),E=e=>w(e,{day:`numeric`,month:`short`}),D=e=>[`ripasso`,`mescolate`,`rifai`].includes(e.type),O=e=>e?`${e} ${e===1?`argomento`:`argomenti`}`:`ancora nessuno`;async function k(e){e.innerHTML=`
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
  `;let t=e.querySelector(`#rev-status`),n=e.querySelector(`#rev-body`);try{let[e,r,i]=await Promise.all([o(),a(),s()]),c={plan:await b({exams:i,subjects:e,items:r}),history:await A(),busy:!1,error:``};n.isConnected&&j(t,n,c)}catch(e){t.textContent=`Errore: `+e.message}}var A=async()=>(await c()).filter(e=>e.status===`completed`).reverse();function j(t,n,r){let{plan:i}=r,a=(i?.planDay?.items||[]).filter(D);l(`ripassi`,{plan:i,isReview:D}),t.textContent=i?M(a):`I ripassi partono dal Piano di studio.`,n.innerHTML=`
    ${r.error?`<p class="muted tt-err" role="alert">${e(r.error)}</p>`:``}
    <div class="pl-cols">
      <div>
        ${i?F(i,a)+L(i):`<section class="card"><p>Non c’è nessun esame da programmare. Aggiungi un appello in <a class="rev-link" href="#esami">Esami</a> e scegli la materia nel <a class="rev-link" href="#piano">Piano</a>: i ripassi arrivano da soli.</p></section>`}
      </div>
      <aside>
        ${i?R(i):``}
        ${z(r.history)}
      </aside>
    </div>`,i&&B(t,n,r)}function M(e){let t=e.filter(e=>!e.done);return t.length?`Oggi ${x(f(t))} di ripasso.`:e.length?`Per oggi hai ripassato tutto.`:`Oggi niente da ripassare.`}var N=(e,t)=>e.subjects.get(t)||{name:`Materia`,color:`#888`},P=(t,n)=>`--subj:${e(N(t,n).color||`#888`)}`;function F(e,t){return`
    <section class="card pl-day">
      <div class="pl-day-head"><h2>Oggi</h2>${t.length?`<span class="muted">${x(f(t))}</span>`:``}</div>
      ${t.length?`<ul class="pl-acts">${t.map(t=>I(e,t)).join(``)}</ul>`:`<p class="muted">Ogni argomento finito nel Piano arriva qui subito con le sue flashcard, poi dopo 2, 7 e 18 giorni.</p>`}
    </section>`}function I(t,n){return`
    <li class="pl-act${n.done?` is-done`:``}" style="${P(t,n.subject_id)}">
      <h3>${e(p(n)?d(n):m(t.notes,n))}</h3>
      <p class="pl-meta">${e(N(t,n.subject_id).name)} · ${p(n)?``:`${d(n)} · `}${x(f([n]))}</p>
      <ul class="pl-rows">
        <li class="pl-row${n.done?` is-done`:``}">
          <label class="pl-time"><input type="checkbox" data-done="${n.id}" ${n.done?`checked`:``} aria-label="Fatto dalle ${h(n.start)} alle ${h(n.end)}" />${h(n.start)}–${h(n.end)}</label>
          <div class="pl-topics">${g(t,n)}</div>
        </li>
      </ul>
    </li>`}function L(n){let r=n.rest.days.map(({day:e,items:t})=>({day:e,items:t.filter(e=>e.type===`rifai`||e.type===`ripasso`&&!e.fresh)})).filter(e=>e.items.length);if(!r.length)return``;let i=({day:r,items:i})=>`
    <li>
      <h3>${r===t(n.today,1)?`Domani`:T(r)}</h3>
      ${i.map(t=>{let r=t.note_ids.map(e=>n.notes.find(t=>t.id===e)?.title).filter(Boolean);return`<p style="${P(n,t.subject_id)}"><strong>${e(N(n,t.subject_id).name)}</strong> <span class="muted">${t.type===`rifai`?`Esercizi da rifare · `:``}${x(f([t]))}</span><br />${e(r.join(` · `))}</p>`}).join(``)}
    </li>`,a=r.slice(S);return`
    <section class="card">
      <div class="pl-day-head"><h2>Prossimi giorni</h2></div>
      <ul class="rev-days">${r.slice(0,S).map(i).join(``)}</ul>
      ${a.length?`<details class="pl-more"><summary>Fino agli esami: altri ${a.length} giorni</summary><ul class="rev-days">${a.map(i).join(``)}</ul></details>`:``}
      <p class="muted pl-hint">Si aggiornano da soli con il <a class="rev-link" href="#piano">Piano</a>. Quasi ogni giorno ci sono anche 10-20 minuti di carte mescolate.</p>
    </section>`}function R(t){let a=r(t.exams,t.today).map(({subjectId:e})=>({subjectId:e,notes:t.notes.filter(t=>t.subject_id===e&&t.kind===`teoria`&&t.finished_on)})),o=e=>{let r=i(e);if(!r)return`ripassi finiti`;let a=n(e);return`${a===1?`ultimo ripasso`:`${a} ripassi, il prossimo`} ${r<=t.today?`da fare adesso`:`il ${E(r)}`}`};return`
    <section class="card rev-topics">
      <h2>Argomenti finiti</h2>
      ${a.map(({subjectId:n,notes:r})=>{let i=`<strong>${e(N(t,n).name)}</strong> <span class="muted">${O(r.length)}</span>`;return r.length?`<details style="${P(t,n)}"><summary>${i}</summary>
                <ul>${r.map(t=>`<li><a href="${e(u(t.vault_path))}" title="Apri in Obsidian">${e(t.title)}</a><small class="muted">${o(t)}</small></li>`).join(``)}</ul>
              </details>`:`<p style="${P(t,n)}">${i}</p>`}).join(``)}
    </section>`}function z(t){if(!t.length)return``;let n=t=>`
    <li><span>${e(t.program_items?.title||`Argomento`)}</span>
      <small class="muted">${E(t.due_date)}${t.ratingLabel?` · ${e(t.ratingLabel)}`:``}</small></li>`,r=t.slice(C);return`
    <section class="card rev-topics">
      <h2>Già ripassati</h2>
      <ul>${t.slice(0,C).map(n).join(``)}</ul>
      ${r.length?`<details class="pl-more"><summary>e altri ${r.length}</summary><ul>${r.map(n).join(``)}</ul></details>`:``}
    </section>`}function B(e,t,n){let r=async r=>{if(!n.busy){n.busy=!0,t.querySelectorAll(`button, input`).forEach(e=>e.disabled=!0);try{await r(),y(n.plan),n.history=await A(),n.error=``}catch(e){n.error=`Errore: `+e.message}n.busy=!1,t.isConnected&&j(e,t,n)}};t.querySelectorAll(`[data-done]`).forEach(e=>e.addEventListener(`change`,()=>r(()=>v(n.plan,e.dataset.done,e.checked)))),_(t,n.plan,r)}export{k as renderReviews};