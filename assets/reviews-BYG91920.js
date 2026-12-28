import{Hn as e,Jn as t,bt as n,nt as r,pn as i,rt as a,ut as o,vn as s,wn as c}from"./index-DjBhWBII.js";import{n as l}from"./scene-CnOH7x2a.js";import{n as u}from"./obsidian-CnmXyIRf.js";import{a as d,i as f,n as p,r as m,t as h}from"./format-Cjjww9m9.js";import{n as g,t as _}from"./review-Con5V6KF.js";import{i as v,x as y}from"./state-CMdHyYr0.js";import{n as b}from"./plan-link-BegtdDzQ.js";import{t as x}from"./format-DgSRRK-8.js";var S=5,C=8,w=(e,t)=>new Date(e+`T12:00:00`).toLocaleDateString(`it-IT`,t),T=e=>w(e,{weekday:`long`,day:`numeric`,month:`long`}),E=e=>w(e,{day:`numeric`,month:`short`}),D=e=>[`ripasso`,`mescolate`,`rifai`].includes(e.type),O=e=>e?`${e} ${e===1?`argomento`:`argomenti`}`:`ancora nessuno`;async function k(e){e.innerHTML=`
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
  `;let t=e.querySelector(`#rev-status`),n=e.querySelector(`#rev-body`);try{let[e,i,s]=await Promise.all([a(),r(),o()]),c={plan:await b({exams:s,subjects:e,items:i}),history:await A(),busy:!1,error:``};n.isConnected&&j(t,n,c)}catch(e){t.textContent=`Errore: `+e.message}}var A=async()=>(await n()).filter(e=>e.status===`completed`).reverse();function j(e,n,r){let{plan:i}=r,a=(i?.planDay?.items||[]).filter(D);l(`ripassi`,{plan:i,isReview:D}),e.textContent=i?M(a):`I ripassi partono dal Piano di studio.`,n.innerHTML=`
    ${r.error?`<p class="muted tt-err" role="alert">${t(r.error)}</p>`:``}
    <div class="pl-cols">
      <div>
        ${i?F(i,a)+L(i):`<section class="card"><p>Non c’è nessun esame da programmare. Aggiungi un appello in <a class="rev-link" href="#esami">Esami</a> e scegli la materia nel <a class="rev-link" href="#piano">Piano</a>: i ripassi arrivano da soli.</p></section>`}
      </div>
      <aside>
        ${i?R(i):``}
        ${z(r.history)}
      </aside>
    </div>`,i&&B(e,n,r)}function M(e){let t=e.filter(e=>!e.done);return t.length?`Oggi ${x(f(t))} di ripasso.`:e.length?`Per oggi hai ripassato tutto.`:`Oggi niente da ripassare.`}var N=(e,t)=>e.subjects.get(t)||{name:`Materia`,color:`#888`},P=(e,n)=>`--subj:${t(N(e,n).color||`#888`)}`;function F(e,t){return`
    <section class="card pl-day">
      <div class="pl-day-head"><h2>Oggi</h2>${t.length?`<span class="muted">${x(f(t))}</span>`:``}</div>
      ${t.length?`<ul class="pl-acts">${t.map(t=>I(e,t)).join(``)}</ul>`:`<p class="muted">Ogni argomento finito nel Piano arriva qui subito con le sue flashcard, poi dopo 2, 7 e 18 giorni.</p>`}
    </section>`}function I(e,n){return`
    <li class="pl-act${n.done?` is-done`:``}" style="${P(e,n.subject_id)}">
      <h3>${t(p(n)?d(n):m(e.notes,n))}</h3>
      <p class="pl-meta">${t(N(e,n.subject_id).name)} · ${p(n)?``:`${d(n)} · `}${x(f([n]))}</p>
      <ul class="pl-rows">
        <li class="pl-row${n.done?` is-done`:``}">
          <label class="pl-time"><input type="checkbox" data-done="${n.id}" ${n.done?`checked`:``} aria-label="Fatto dalle ${h(n.start)} alle ${h(n.end)}" />${h(n.start)}–${h(n.end)}</label>
          <div class="pl-topics">${g(e,n)}</div>
        </li>
      </ul>
    </li>`}function L(n){let r=n.rest.days.map(({day:e,items:t})=>({day:e,items:t.filter(e=>e.type===`rifai`||e.type===`ripasso`&&!e.fresh)})).filter(e=>e.items.length);if(!r.length)return``;let i=({day:r,items:i})=>`
    <li>
      <h3>${r===e(n.today,1)?`Domani`:T(r)}</h3>
      ${i.map(e=>{let r=e.note_ids.map(e=>n.notes.find(t=>t.id===e)?.title).filter(Boolean);return`<p style="${P(n,e.subject_id)}"><strong>${t(N(n,e.subject_id).name)}</strong> <span class="muted">${e.type===`rifai`?`Esercizi da rifare · `:``}${x(f([e]))}</span><br />${t(r.join(` · `))}</p>`}).join(``)}
    </li>`,a=r.slice(S);return`
    <section class="card">
      <div class="pl-day-head"><h2>Prossimi giorni</h2></div>
      <ul class="rev-days">${r.slice(0,S).map(i).join(``)}</ul>
      ${a.length?`<details class="pl-more"><summary>Fino agli esami: altri ${a.length} giorni</summary><ul class="rev-days">${a.map(i).join(``)}</ul></details>`:``}
      <p class="muted pl-hint">Si aggiornano da soli con il <a class="rev-link" href="#piano">Piano</a>. Quasi ogni giorno ci sono anche 10-20 minuti di carte mescolate.</p>
    </section>`}function R(e){let n=s(e.exams,e.today).map(({subjectId:t})=>({subjectId:t,notes:e.notes.filter(e=>e.subject_id===t&&e.kind===`teoria`&&e.finished_on)})),r=t=>{let n=i(t);if(!n)return`ripassi finiti`;let r=c(t);return`${r===1?`ultimo ripasso`:`${r} ripassi, il prossimo`} ${n<=e.today?`da fare adesso`:`il ${E(n)}`}`};return`
    <section class="card rev-topics">
      <h2>Argomenti finiti</h2>
      ${n.map(({subjectId:n,notes:i})=>{let a=`<strong>${t(N(e,n).name)}</strong> <span class="muted">${O(i.length)}</span>`;return i.length?`<details style="${P(e,n)}"><summary>${a}</summary>
                <ul>${i.map(e=>`<li><a href="${t(u(e.vault_path))}" title="Apri in Obsidian">${t(e.title)}</a><small class="muted">${r(e)}</small></li>`).join(``)}</ul>
              </details>`:`<p style="${P(e,n)}">${a}</p>`}).join(``)}
    </section>`}function z(e){if(!e.length)return``;let n=e=>`
    <li><span>${t(e.program_items?.title||`Argomento`)}</span>
      <small class="muted">${E(e.due_date)}${e.ratingLabel?` · ${t(e.ratingLabel)}`:``}</small></li>`,r=e.slice(C);return`
    <section class="card rev-topics">
      <h2>Già ripassati</h2>
      <ul>${e.slice(0,C).map(n).join(``)}</ul>
      ${r.length?`<details class="pl-more"><summary>e altri ${r.length}</summary><ul>${r.map(n).join(``)}</ul></details>`:``}
    </section>`}function B(e,t,n){let r=async r=>{if(!n.busy){n.busy=!0,t.querySelectorAll(`button, input`).forEach(e=>e.disabled=!0);try{await r(),v(n.plan),n.history=await A(),n.error=``}catch(e){n.error=`Errore: `+e.message}n.busy=!1,t.isConnected&&j(e,t,n)}};t.querySelectorAll(`[data-done]`).forEach(e=>e.addEventListener(`change`,()=>r(()=>y(n.plan,e.dataset.done,e.checked)))),_(t,n.plan,r)}export{k as renderReviews};