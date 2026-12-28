import{Gn as e,Hn as t,Kn as n,N as r,P as i,Pn as a,Pt as o,St as s,at as c,h as l,m as u,nt as d,rt as f,ut as p,yt as m}from"./index-dw-Rez_A.js";import{a as ee,c as h,d as g,l as _,n as v,o as y,r as b,s as x,u as S}from"./exams-CCNyj5cR.js";import{n as C}from"./scene-CnOH7x2a.js";import{t as w}from"./confirm-uSADZOJc.js";import{i as T,n as E,r as D,t as O}from"./outcome-Dt3sHdju.js";var k=[{id:`upcoming`,label:`Da sostenere`},{id:`backlog`,label:`Arretrato`},{id:`passed`,label:`Superato`}],A=[{id:`scheduled`,label:`Programmato`},{id:`passed`,label:`Superato`},{id:`failed`,label:`Non superato`},{id:`absent`,label:`Assente`},{id:`withdrawn`,label:`Ritirato`}],j=`#4f8cff`,M=26;function N(){let t=new Date;return e(t.getFullYear(),t.getMonth(),t.getDate())}function P(e,t){let n=a(t,e);return n===0?`oggi`:n===1?`domani`:n>1?`tra ${n} g`:n===-1?`ieri`:`${Math.abs(n)} g fa`}function F(e){let[,n,r]=e.split(`-`).map(Number);return`${r} ${t[n-1].slice(0,3).toLowerCase()}`}function I(e,t=1){return e.toLocaleString(`it-IT`,{maximumFractionDigits:t})}function L(e){return`${I(e/60,e>=600?0:1)} h`}function R(e){let t=I(e*7);return t===`1`?`1 argomento a settimana`:`${t} argomenti a settimana`}function z(e){let t=Number(e.slice(8));return`entro ${t===8||t===11?`l’`:`il `}${F(e)}`}function B(e){return e.subjects?.color||j}async function V(e){e.innerHTML=`
    <main class="ex-page">
      <div class="bento-grid">
        <section class="card bento-hero">
          <div class="bento-hero-inner">
            <div class="bento-hero-left">
              <div class="bento-date-badge st-hero-badge">Esami</div>
              <div class="bento-hero-sub"><span id="ex-status" class="muted">Caricamento…</span></div>
            </div>
            <div class="pill stats" id="ex-stats" hidden></div>
          </div>
        </section>
        <div id="ex-body" class="ex-body"></div>
      </div>
    </main>
  `;let t={error:``,openEdits:new Set,addOpen:!1,guesses:new Map};try{await H(t),$(e,t)}catch(t){e.querySelector(`#ex-status`).textContent=`Errore: `+t.message}}async function H(e){let[t,n,r,i,a,o]=await Promise.all([f(),p(),d(),s().catch(()=>[]),m().catch(()=>[]),c().catch(()=>[])]);Object.assign(e,{subjects:t,exams:n,items:r,sessions:i,reviews:a,annotations:o})}function U(e,t){return e.exams.filter(e=>e.status!==`passed`).map(n=>({exam:n,upcoming:b(n,t),situation:n.subject_id?S({...e,subjectId:n.subject_id,today:t}):null})).sort((e,t)=>(e.upcoming[0]?.exam_date||`9`).localeCompare(t.upcoming[0]?.exam_date||`9`))}function W(e){return e.exams.filter(e=>e.status===`passed`).map(e=>({grade:x(e.grade),cfu:v(e)}))}function G(e,t,n,r){let i=n.find(e=>e.upcoming.length),o=W(t),s=g(o),c=o.reduce((e,t)=>e+t.cfu,0),l=t.exams.reduce((e,t)=>e+v(t),0);e.querySelector(`#ex-status`).textContent=i?`Prossimo: ${i.exam.title}, ${F(i.upcoming[0].exam_date)}`:n.length?`Nessun appello in programma`:`Nessun esame da sostenere`;let u=e.querySelector(`#ex-stats`);u.hidden=!1,u.innerHTML=`
    ${i?`<span><strong>${a(r,i.upcoming[0].exam_date)}</strong> giorni al prossimo</span>`:``}
    <span><strong>${n.length}</strong> da sostenere</span>
    <span><strong>${I(c)}/${I(l)}</strong> CFU</span>
    <span><strong>${s?I(s,2):`—`}</strong> media</span>
  `}function K(r,i){let o=r.filter(e=>e.upcoming.length);if(!o.length)return``;let s=o.flatMap(e=>e.upcoming.map(e=>e.exam_date)).sort().at(-1),c=Math.max(14,Math.ceil(a(i,s)*1.06)),l=e=>a(i,e)/c*100,u=[],[d,f]=i.split(`-`).map(Number);for(let n=1;;n++){let r=new Date(d,f-1+n,1),o=e(r.getFullYear(),r.getMonth(),1);if(a(i,o)>c)break;u.push({iso:o,label:t[r.getMonth()]})}let p=o.filter(e=>e.situation?.remaining).map(e=>({date:e.upcoming[0].exam_date,remaining:e.situation.remaining})),m=p.length>1?ee(p,i):0;return`
    <section class="card ex-timeline-card">
      <h2>Calendario degli appelli</h2>
      ${m?`<p class="muted ex-desc">Per finire tutti i programmi in tempo per i primi appelli il ritmo complessivo è di circa <strong>${R(m)}</strong>. Un argomento in corso conta per metà.</p>`:``}
      <div class="ex-timeline">
        <div class="ex-lane ex-lane-axis" aria-hidden="true">
          <span></span>
          <div class="ex-track">
            <small style="left:0">Oggi</small>
            ${u.filter(e=>l(e.iso)>6).map(e=>`<small style="left:${l(e.iso)}%">${e.label}</small>`).join(``)}
          </div>
        </div>
        ${o.map(({exam:e,upcoming:t})=>`
          <div class="ex-lane" style="--c:${n(B(e))}">
            <span class="ex-lane-name" title="${n(e.title)}">${n(e.title)}</span>
            <div class="ex-track">
              ${u.map(e=>`<b style="left:${l(e.iso)}%"></b>`).join(``)}
              <i class="ex-run" style="width:${l(t[0].exam_date)}%"></i>
              ${t.map((e,t)=>`
                <span class="ex-dot${t?` later`:``}" style="left:${l(e.exam_date)}%" title="${n(`${e.label} · ${F(e.exam_date)} · ${P(e.exam_date,i)}`)}">
                  <em>${F(e.exam_date)}</em>
                </span>`).join(``)}
            </div>
          </div>`).join(``)}
      </div>
    </section>
  `}function q(e,t){let r=_(e);return`
    <details class="rev-more ex-edit" data-edit="${e.id}" ${t.openEdits.has(e.id)?`open`:``}>
      <summary>Modifica esame e appelli</summary>
      <div class="ex-edit-body">
        <div class="ex-fields">
          <select data-exam-status="${e.id}" aria-label="Stato esame">
            ${k.map(t=>`<option value="${t.id}" ${t.id===e.status?`selected`:``}>${t.label}</option>`).join(``)}
          </select>
          <input type="text" data-exam-field="grade" data-id="${e.id}" value="${n(e.grade||``)}" placeholder="Voto (es. 28, 30L)" aria-label="Voto" />
          <input type="text" class="ex-wide" data-exam-field="notes" data-id="${e.id}" value="${n(e.notes||``)}" placeholder="Note (docente, modalità…)" aria-label="Note" />
        </div>
        ${r.map(t=>`
          <div class="ex-appt-edit">
            <span><strong>${n(t.label)}</strong> <span class="muted">${F(t.exam_date)} ${t.exam_date.slice(0,4)}</span></span>
            <select data-appt-outcome="${t.id}" data-exam-id="${e.id}" aria-label="Esito appello">
              ${A.map(e=>`<option value="${e.id}" ${e.id===t.outcome?`selected`:``}>${e.label}</option>`).join(``)}
            </select>
            <button type="button" class="ghost" data-appt-del="${t.id}" aria-label="Elimina appello">✕</button>
          </div>`).join(``)}
        <form class="ex-fields" data-add-appt="${e.id}">
          <input name="label" value="${r.length+1}° appello" aria-label="Etichetta appello" required />
          <input name="exam_date" type="date" aria-label="Data appello" required />
          <input name="exam_time" type="time" aria-label="Ora appello" />
          <input name="location" placeholder="Aula" aria-label="Luogo appello" />
          <button type="submit">Aggiungi appello</button>
        </form>
        <button type="button" class="ghost ex-delete" data-exam-del="${e.id}">Elimina esame</button>
      </div>
    </details>
  `}function J(e,t,n,r){if(!t)return`<p class="muted ex-desc">Collega una materia per vedere a che punto è la preparazione.</p>`;if(!t.total)return`<p class="muted ex-desc">Inserisci gli argomenti nel <a href="#programma/${e.subject_id}">Programma</a> per vedere se sei in tempo.</p>`;let i=n?y(t.remaining,n.exam_date,r):null,a=t.recentMinutes?`Negli ultimi 14 giorni: ${t.recentPace?R(t.recentPace):`nessun argomento collegato alle sessioni`}, ${L(t.recentMinutes)} di studio.`:`Negli ultimi 14 giorni non hai registrato sessioni.`;return`
    <div class="ex-progress">
      <div class="pb"><i style="width:${t.progress}%"></i></div>
      <strong>${t.progress}%</strong>
    </div>
    <p class="muted ex-desc">
      ${t.done} di ${t.total} argomenti completati${t.started?`, ${t.started} in corso`:``}.
    </p>
    ${i&&t.remaining?`<div class="ex-pace">
            <p>Ritmo necessario: <strong>${R(i.perDay)}</strong>, per finire ${z(i.finishBy)} e lasciare ${i.buffer===1?`un giorno`:`${i.buffer} giorni`} al ripasso.</p>
            <p class="muted">${a}</p>
          </div>`:``}
  `}function Y({exam:e,upcoming:t,situation:r},i,o){let s=t[0],c=s?a(o,s.exam_date):null,l=v(e),u=s&&r?h(r,y(r.remaining,s.exam_date,o)):null,d=r?[r.minutes?`<a href="#statistiche" class="badge">${L(r.minutes)} studiate</a>`:``,r.reviewsToday?`<a href="#ripassi" class="badge">${r.reviewsToday} da ripassare oggi</a>`:``,r.doubts?`<a href="#annotazioni" class="badge">${r.doubts} ${r.doubts===1?`dubbio aperto`:`dubbi aperti`}</a>`:``].join(``):``;return`
    <article class="card ex-card" id="exam-${e.id}" style="--c:${n(B(e))}">
      <div class="ex-count">
        ${s?`<strong>${c===0?`Oggi`:c}</strong>${c?`<span>${c===1?`giorno`:`giorni`}</span>`:``}`:`<span>Nessun appello</span>`}
      </div>
      <div class="ex-main">
        <div class="ex-head">
          <h3>${n(e.title)}</h3>
          ${l?`<span class="muted">${I(l)} CFU</span>`:``}
          ${e.status===`backlog`?`<span class="badge badge-late">Arretrato</span>`:``}
          ${u?`<span class="badge ex-verdict ${u.id}">${u.label}</span>`:``}
        </div>
        ${J(e,r,s,o)}
        ${t.length?`<div class="ex-appts">
                ${t.map(e=>{let t=r?.remaining?y(r.remaining,e.exam_date,o):null,i=[e.exam_time?.slice(0,5),e.location].filter(Boolean).join(` · `);return`
                      <div class="ex-appt">
                        <strong>${F(e.exam_date)}</strong>
                        <span>${n(e.label)}${i?` · ${n(i)}`:``}</span>
                        <small class="muted">${P(e.exam_date,o)}${t?` · ${R(t.perDay)}`:``}</small>
                      </div>`}).join(``)}
              </div>`:``}
        ${e.notes?`<p class="muted ex-desc">${n(e.notes)}</p>`:``}
        <div class="ex-links">
          ${d}
          ${e.subject_id?`<a href="#programma/${e.subject_id}" class="home-ov-link">Programma ›</a>`:``}
          <a href="#sessioni" class="home-ov-link">Studia ›</a>
        </div>
        ${q(e,i)}
      </div>
    </article>
  `}function X(e){return e.exams.filter(e=>e.status!==`passed`&&v(e)>0)}function Z(e){return g([...W(e),...X(e).map(t=>({grade:e.guesses.get(t.id)??M,cfu:v(t)}))])}function Q(e){let t=Z(e),n=g(W(e));return`
    <div><strong>${I(t,2)}</strong><span class="muted">media prevista${n?` (ora ${I(n,2)})`:``}</span></div>
    <div><strong>${I(t/30*110,1)}</strong><span class="muted">in centodecimi</span></div>
  `}function te(e){let t=X(e);return t.length?`
    <section class="card">
      <h2>Simulatore della media</h2>
      <p class="muted ex-desc">Prova i voti che speri di prendere: gli esami con più CFU pesano di più. Non viene salvato nulla.</p>
      <div class="ex-sim-result" id="ex-sim-result">${Q(e)}</div>
      ${t.map(t=>{let r=e.guesses.get(t.id)??M;return`
            <label class="ex-sim-row" style="--c:${n(B(t))}">
              <span title="${n(t.title)}">${n(t.title)}</span>
              <input type="range" min="18" max="30" step="1" value="${r}" data-guess="${t.id}" />
              <output>${r}</output>
            </label>`}).join(``)}
    </section>
  `:``}function ne(e){let t=e.exams.filter(e=>e.status===`passed`).sort((e,t)=>(t.passed_on||``).localeCompare(e.passed_on||``));return t.length?`
    <section class="card">
      <h2>Superati (${t.length})</h2>
      <div class="rev-list">
        ${t.map(t=>`
          <div class="ex-passed" style="--c:${n(B(t))}">
            <div class="ex-passed-head">
              <div class="rev-info">
                <strong>${n(t.title)}</strong>
                <span class="muted">${[v(t)?`${I(v(t))} CFU`:``,t.passed_on?`${F(t.passed_on)} ${t.passed_on.slice(0,4)}`:``].filter(Boolean).join(` · `)}</span>
              </div>
              <strong class="ex-grade">${n(t.grade||`—`)}</strong>
            </div>
            ${q(t,e)}
          </div>`).join(``)}
      </div>
    </section>
  `:``}function re(e){let t=new Set(e.exams.map(e=>e.subject_id)),r=e.subjects.filter(e=>!t.has(e.id)),i=e.subjects.filter(e=>t.has(e.id)),a=e=>`<option value="${e.id}" data-name="${n(e.name)}" data-cfu="${e.cfu??``}">${n(e.name)}</option>`;return`
    <section class="card">
      <details class="rev-more ex-new" ${e.addOpen||!e.exams.length?`open`:``}>
        <summary>Aggiungi un esame</summary>
        <form id="exam-form" class="ex-fields">
          <select name="subject_id" class="ex-wide" aria-label="Materia collegata">
            <option value="">Nessuna materia collegata</option>
            ${r.length?`<optgroup label="Senza esame">${r.map(a).join(``)}</optgroup>`:``}
            ${i.length?`<optgroup label="Con un esame già inserito">${i.map(a).join(``)}</optgroup>`:``}
          </select>
          <input name="title" class="ex-wide" placeholder="Nome esame" aria-label="Nome esame" required />
          <input name="cfu" type="number" step="0.5" min="0" placeholder="CFU" aria-label="CFU" />
          <select name="status" aria-label="Stato">
            ${k.map(e=>`<option value="${e.id}">${e.label}</option>`).join(``)}
          </select>
          <label class="ex-date-field"><span class="muted">1° appello</span><input name="first_date" type="date" /></label>
          <label class="ex-date-field"><span class="muted">2° appello</span><input name="second_date" type="date" /></label>
          <input name="notes" class="ex-wide" placeholder="Note (facoltative)" aria-label="Note" />
          <button type="submit" class="ex-wide">Aggiungi esame</button>
        </form>
      </details>
    </section>
  `}function $(e,t){let r=N(),i=U(t,r),a=e.querySelector(`#ex-body`);G(e,t,i,r),C(`esami`,t),a.innerHTML=`
    ${t.error?`<p class="muted tt-err">${n(t.error)}</p>`:``}
    ${D(t.exams,r).map(e=>E(e)).join(``)}
    ${K(i,r)}
    <div class="bento-main-split">
      <div class="bento-col">
        ${i.length?i.map(e=>Y(e,t,r)).join(``):`<section class="card"><p class="muted ex-desc">Nessun esame da sostenere. Aggiungine uno qui accanto.</p></section>`}
      </div>
      <div class="bento-col">
        ${te(t)}
        ${ne(t)}
        ${re(t)}
      </div>
    </div>
  `,ie(e,a,t)}function ie(e,t,n){let a=async t=>{try{await t(),await H(n),n.error=``}catch(e){n.error=`Errore: `+e.message}$(e,n)};O(t,n.exams,a),t.querySelectorAll(`[data-edit]`).forEach(e=>e.addEventListener(`toggle`,()=>{e.open?n.openEdits.add(e.dataset.edit):n.openEdits.delete(e.dataset.edit)})),t.querySelectorAll(`[data-guess]`).forEach(e=>e.addEventListener(`input`,()=>{n.guesses.set(e.dataset.guess,Number(e.value)),e.nextElementSibling.textContent=e.value,t.querySelector(`#ex-sim-result`).innerHTML=Q(n)})),t.querySelectorAll(`[data-exam-status]`).forEach(e=>e.addEventListener(`change`,()=>a(()=>o(e.dataset.examStatus,{status:e.value})))),t.querySelectorAll(`[data-exam-field]`).forEach(e=>e.addEventListener(`change`,()=>a(()=>o(e.dataset.id,{[e.dataset.examField]:e.value.trim()||null})))),t.querySelectorAll(`[data-exam-del]`).forEach(e=>e.addEventListener(`click`,async()=>{await w(`Eliminare questo esame e tutti i suoi appelli?`)&&a(()=>r(e.dataset.examDel))})),t.querySelectorAll(`[data-appt-outcome]`).forEach(e=>e.addEventListener(`change`,()=>a(()=>{let t=n.exams.find(t=>t.id===e.dataset.examId),r=t.exam_appointments.find(t=>t.id===e.dataset.apptOutcome);return T({exam:t,appt:r,outcome:e.value})}))),t.querySelectorAll(`[data-appt-del]`).forEach(e=>e.addEventListener(`click`,async()=>{await w(`Eliminare questo appello?`)&&a(()=>i(e.dataset.apptDel))})),t.querySelectorAll(`[data-add-appt]`).forEach(e=>e.addEventListener(`submit`,t=>{t.preventDefault(),e.querySelector(`button`).disabled=!0,a(()=>l(e.dataset.addAppt,{label:e.label.value.trim()||`Appello`,exam_date:e.exam_date.value,exam_time:e.exam_time.value||null,location:e.location.value.trim()||null}))}));let s=t.querySelector(`#exam-form`);s.closest(`details`).addEventListener(`toggle`,e=>{n.addOpen=e.target.open}),s.subject_id.addEventListener(`change`,()=>{let e=s.subject_id.selectedOptions[0];e?.value&&((!s.title.value.trim()||s.title.dataset.auto)&&(s.title.value=e.dataset.name,s.title.dataset.auto=`1`),(!s.cfu.value||s.cfu.dataset.auto)&&(s.cfu.value=e.dataset.cfu,s.cfu.dataset.auto=`1`))}),s.title.addEventListener(`input`,()=>delete s.title.dataset.auto),s.cfu.addEventListener(`input`,()=>delete s.cfu.dataset.auto),s.addEventListener(`submit`,e=>{e.preventDefault();let t={subject_id:s.subject_id.value||null,title:s.title.value.trim(),cfu:s.cfu.value?Number(s.cfu.value):null,status:s.status.value,notes:s.notes.value.trim()||null},r=[s.first_date.value,s.second_date.value].filter(Boolean);s.querySelector(`button`).disabled=!0,a(async()=>{let e=await u(t);for(let[t,n]of r.entries())await l(e.id,{label:`${t+1}° appello`,exam_date:n});n.addOpen=!1})})}export{V as renderExams};