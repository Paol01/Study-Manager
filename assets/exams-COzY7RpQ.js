import{Ct as e,Ft as t,In as n,Jn as r,N as i,P as a,Wn as o,at as s,bt as c,dt as l,h as u,m as d,nt as f,qn as p,rt as m,ut as h}from"./index-B4elws94.js";import{a as g,c as _,d as v,l as y,n as b,o as x,r as S,s as C,u as w}from"./exams-6V0ZmKv7.js";import{a as T}from"./study-time-BICTvDaB.js";import{t as E}from"./format-_YBXHWDr.js";import{n as ee}from"./scene-CnOH7x2a.js";import{t as D}from"./confirm-CtCJi4HV.js";import{i as O,n as k,r as A,t as j}from"./outcome-Du_YsAiP.js";var M=[{id:`upcoming`,label:`Da sostenere`},{id:`backlog`,label:`Arretrato`},{id:`passed`,label:`Superato`}],te=[{id:`scheduled`,label:`Programmato`},{id:`passed`,label:`Superato`},{id:`failed`,label:`Non superato`},{id:`absent`,label:`Assente`},{id:`withdrawn`,label:`Ritirato`}],N=`#4f8cff`,P=26;function F(){let e=new Date;return p(e.getFullYear(),e.getMonth(),e.getDate())}function I(e,t){let r=n(t,e);return r===0?`oggi`:r===1?`domani`:r>1?`tra ${r} g`:r===-1?`ieri`:`${Math.abs(r)} g fa`}function L(e){let[,t,n]=e.split(`-`).map(Number);return`${n} ${o[t-1].slice(0,3).toLowerCase()}`}function R(e,t=1){return e.toLocaleString(`it-IT`,{maximumFractionDigits:t})}function z(e){let t=R(e*7);return t===`1`?`1 argomento a settimana`:`${t} argomenti a settimana`}function B(e){let t=Number(e.slice(8));return`entro ${t===8||t===11?`l’`:`il `}${L(e)}`}function V(e){return e.subjects?.color||N}async function H(e){e.innerHTML=`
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
  `;let t={error:``,openEdits:new Set,addOpen:!1,guesses:new Map};try{await U(t),$(e,t)}catch(t){e.querySelector(`#ex-status`).textContent=`Errore: `+t.message}}async function U(t){let[n,r,i,a,o,u,d]=await Promise.all([m(),h(),f(),e().catch(()=>[]),l().catch(()=>[]),c().catch(()=>[]),s().catch(()=>[])]),p=T(a,o,n);Object.assign(t,{subjects:n,exams:r,items:i,sessions:p,reviews:u,annotations:d})}function W(e,t){return e.exams.filter(e=>e.status!==`passed`).map(n=>({exam:n,upcoming:S(n,t),situation:n.subject_id?w({...e,subjectId:n.subject_id,today:t}):null})).sort((e,t)=>(e.upcoming[0]?.exam_date||`9`).localeCompare(t.upcoming[0]?.exam_date||`9`))}function G(e){return e.exams.filter(e=>e.status===`passed`).map(e=>({grade:C(e.grade),cfu:b(e)}))}function K(e,t,r,i){let a=r.find(e=>e.upcoming.length),o=G(t),s=v(o),c=o.reduce((e,t)=>e+t.cfu,0),l=t.exams.reduce((e,t)=>e+b(t),0);e.querySelector(`#ex-status`).textContent=a?`Prossimo: ${a.exam.title}, ${L(a.upcoming[0].exam_date)}`:r.length?`Nessun appello in programma`:`Nessun esame da sostenere`;let u=e.querySelector(`#ex-stats`);u.hidden=!1,u.innerHTML=`
    ${a?`<span><strong>${n(i,a.upcoming[0].exam_date)}</strong> giorni al prossimo</span>`:``}
    <span><strong>${r.length}</strong> da sostenere</span>
    <span><strong>${R(c)}/${R(l)}</strong> CFU</span>
    <span><strong>${s?R(s,2):`—`}</strong> media</span>
  `}function q(e,t){let i=e.filter(e=>e.upcoming.length);if(!i.length)return``;let a=i.flatMap(e=>e.upcoming.map(e=>e.exam_date)).sort().at(-1),s=Math.max(14,Math.ceil(n(t,a)*1.06)),c=e=>n(t,e)/s*100,l=[],[u,d]=t.split(`-`).map(Number);for(let e=1;;e++){let r=new Date(u,d-1+e,1),i=p(r.getFullYear(),r.getMonth(),1);if(n(t,i)>s)break;l.push({iso:i,label:o[r.getMonth()]})}let f=i.filter(e=>e.situation?.remaining).map(e=>({date:e.upcoming[0].exam_date,remaining:e.situation.remaining})),m=f.length>1?g(f,t):0;return`
    <section class="card ex-timeline-card">
      <h2>Calendario degli appelli</h2>
      ${m?`<p class="muted ex-desc">Per finire tutti i programmi in tempo per i primi appelli il ritmo complessivo è di circa <strong>${z(m)}</strong>. Un argomento in corso conta per metà.</p>`:``}
      <div class="ex-timeline">
        <div class="ex-lane ex-lane-axis" aria-hidden="true">
          <span></span>
          <div class="ex-track">
            <small style="left:0">Oggi</small>
            ${l.filter(e=>c(e.iso)>6).map(e=>`<small style="left:${c(e.iso)}%">${e.label}</small>`).join(``)}
          </div>
        </div>
        ${i.map(({exam:e,upcoming:n})=>`
          <div class="ex-lane" style="--c:${r(V(e))}">
            <span class="ex-lane-name" title="${r(e.title)}">${r(e.title)}</span>
            <div class="ex-track">
              ${l.map(e=>`<b style="left:${c(e.iso)}%"></b>`).join(``)}
              <i class="ex-run" style="width:${c(n[0].exam_date)}%"></i>
              ${n.map((e,n)=>`
                <span class="ex-dot${n?` later`:``}" style="left:${c(e.exam_date)}%" title="${r(`${e.label} · ${L(e.exam_date)} · ${I(e.exam_date,t)}`)}">
                  <em>${L(e.exam_date)}</em>
                </span>`).join(``)}
            </div>
          </div>`).join(``)}
      </div>
    </section>
  `}function J(e,t){let n=y(e);return`
    <details class="rev-more ex-edit" data-edit="${e.id}" ${t.openEdits.has(e.id)?`open`:``}>
      <summary>Modifica esame e appelli</summary>
      <div class="ex-edit-body">
        <div class="ex-fields">
          <select data-exam-status="${e.id}" aria-label="Stato esame">
            ${M.map(t=>`<option value="${t.id}" ${t.id===e.status?`selected`:``}>${t.label}</option>`).join(``)}
          </select>
          <input type="text" data-exam-field="grade" data-id="${e.id}" value="${r(e.grade||``)}" placeholder="Voto (es. 28, 30L)" aria-label="Voto" />
          <input type="text" class="ex-wide" data-exam-field="notes" data-id="${e.id}" value="${r(e.notes||``)}" placeholder="Note (docente, modalità…)" aria-label="Note" />
        </div>
        ${n.map(t=>`
          <div class="ex-appt-edit">
            <span><strong>${r(t.label)}</strong> <span class="muted">${L(t.exam_date)} ${t.exam_date.slice(0,4)}</span></span>
            <select data-appt-outcome="${t.id}" data-exam-id="${e.id}" aria-label="Esito appello">
              ${te.map(e=>`<option value="${e.id}" ${e.id===t.outcome?`selected`:``}>${e.label}</option>`).join(``)}
            </select>
            <button type="button" class="ghost" data-appt-del="${t.id}" aria-label="Elimina appello">✕</button>
          </div>`).join(``)}
        <form class="ex-fields" data-add-appt="${e.id}">
          <input name="label" value="${n.length+1}° appello" aria-label="Etichetta appello" required />
          <input name="exam_date" type="date" aria-label="Data appello" required />
          <input name="exam_time" type="time" aria-label="Ora appello" />
          <input name="location" placeholder="Aula" aria-label="Luogo appello" />
          <button type="submit">Aggiungi appello</button>
        </form>
        <button type="button" class="ghost ex-delete" data-exam-del="${e.id}">Elimina esame</button>
      </div>
    </details>
  `}function Y(e,t,n,r){if(!t)return`<p class="muted ex-desc">Collega una materia per vedere a che punto è la preparazione.</p>`;if(!t.total)return`<p class="muted ex-desc">Inserisci gli argomenti nel <a href="#programma/${e.subject_id}">Programma</a> per vedere se sei in tempo.</p>`;let i=n?x(t.remaining,n.exam_date,r):null,a=t.recentMinutes?`Negli ultimi 14 giorni: ${t.recentPace?z(t.recentPace):`nessun argomento collegato alle sessioni`}, ${E(t.recentMinutes)} di studio.`:`Negli ultimi 14 giorni non hai registrato sessioni.`;return`
    <div class="ex-progress">
      <div class="pb"><i style="width:${t.progress}%"></i></div>
      <strong>${t.progress}%</strong>
    </div>
    <p class="muted ex-desc">
      ${t.done} di ${t.total} argomenti completati${t.started?`, ${t.started} in corso`:``}.
    </p>
    ${i&&t.remaining?`<div class="ex-pace">
            <p>Ritmo necessario: <strong>${z(i.perDay)}</strong>, per finire ${B(i.finishBy)} e lasciare ${i.buffer===1?`un giorno`:`${i.buffer} giorni`} al ripasso.</p>
            <p class="muted">${a}</p>
          </div>`:``}
  `}function X({exam:e,upcoming:t,situation:i},a,o){let s=t[0],c=s?n(o,s.exam_date):null,l=b(e),u=s&&i?_(i,x(i.remaining,s.exam_date,o)):null,d=i?[i.minutes?`<a href="#statistiche" class="badge">${E(i.minutes)} studiate</a>`:``,i.reviewsToday?`<a href="#ripassi" class="badge">${i.reviewsToday} da ripassare oggi</a>`:``,i.doubts?`<a href="#annotazioni" class="badge">${i.doubts} ${i.doubts===1?`dubbio aperto`:`dubbi aperti`}</a>`:``].join(``):``;return`
    <article class="card ex-card" id="exam-${e.id}" style="--c:${r(V(e))}">
      <div class="ex-count">
        ${s?`<strong>${c===0?`Oggi`:c}</strong>${c?`<span>${c===1?`giorno`:`giorni`}</span>`:``}`:`<span>Nessun appello</span>`}
      </div>
      <div class="ex-main">
        <div class="ex-head">
          <h3>${r(e.title)}</h3>
          ${l?`<span class="muted">${R(l)} CFU</span>`:``}
          ${e.status===`backlog`?`<span class="badge badge-late">Arretrato</span>`:``}
          ${u?`<span class="badge ex-verdict ${u.id}">${u.label}</span>`:``}
        </div>
        ${Y(e,i,s,o)}
        ${t.length?`<div class="ex-appts">
                ${t.map(e=>{let t=i?.remaining?x(i.remaining,e.exam_date,o):null,n=[e.exam_time?.slice(0,5),e.location].filter(Boolean).join(` · `);return`
                      <div class="ex-appt">
                        <strong>${L(e.exam_date)}</strong>
                        <span>${r(e.label)}${n?` · ${r(n)}`:``}</span>
                        <small class="muted">${I(e.exam_date,o)}${t?` · ${z(t.perDay)}`:``}</small>
                      </div>`}).join(``)}
              </div>`:``}
        ${e.notes?`<p class="muted ex-desc">${r(e.notes)}</p>`:``}
        <div class="ex-links">
          ${d}
          ${e.subject_id?`<a href="#programma/${e.subject_id}" class="home-ov-link">Programma ›</a>`:``}
          <a href="#sessioni" class="home-ov-link">Studia ›</a>
        </div>
        ${J(e,a)}
      </div>
    </article>
  `}function Z(e){return e.exams.filter(e=>e.status!==`passed`&&b(e)>0)}function ne(e){return v([...G(e),...Z(e).map(t=>({grade:e.guesses.get(t.id)??P,cfu:b(t)}))])}function Q(e){let t=ne(e),n=v(G(e));return`
    <div><strong>${R(t,2)}</strong><span class="muted">media prevista${n?` (ora ${R(n,2)})`:``}</span></div>
    <div><strong>${R(t/30*110,1)}</strong><span class="muted">in centodecimi</span></div>
  `}function re(e){let t=Z(e);return t.length?`
    <section class="card">
      <h2>Simulatore della media</h2>
      <p class="muted ex-desc">Prova i voti che speri di prendere: gli esami con più CFU pesano di più. Non viene salvato nulla.</p>
      <div class="ex-sim-result" id="ex-sim-result">${Q(e)}</div>
      ${t.map(t=>{let n=e.guesses.get(t.id)??P;return`
            <label class="ex-sim-row" style="--c:${r(V(t))}">
              <span title="${r(t.title)}">${r(t.title)}</span>
              <input type="range" min="18" max="30" step="1" value="${n}" data-guess="${t.id}" />
              <output>${n}</output>
            </label>`}).join(``)}
    </section>
  `:``}function ie(e){let t=e.exams.filter(e=>e.status===`passed`).sort((e,t)=>(t.passed_on||``).localeCompare(e.passed_on||``));return t.length?`
    <section class="card">
      <h2>Superati (${t.length})</h2>
      <div class="rev-list">
        ${t.map(t=>`
          <div class="ex-passed" style="--c:${r(V(t))}">
            <div class="ex-passed-head">
              <div class="rev-info">
                <strong>${r(t.title)}</strong>
                <span class="muted">${[b(t)?`${R(b(t))} CFU`:``,t.passed_on?`${L(t.passed_on)} ${t.passed_on.slice(0,4)}`:``].filter(Boolean).join(` · `)}</span>
              </div>
              <strong class="ex-grade">${r(t.grade||`—`)}</strong>
            </div>
            ${J(t,e)}
          </div>`).join(``)}
      </div>
    </section>
  `:``}function ae(e){let t=new Set(e.exams.map(e=>e.subject_id)),n=e.subjects.filter(e=>!t.has(e.id)),i=e.subjects.filter(e=>t.has(e.id)),a=e=>`<option value="${e.id}" data-name="${r(e.name)}" data-cfu="${e.cfu??``}">${r(e.name)}</option>`;return`
    <section class="card">
      <details class="rev-more ex-new" ${e.addOpen||!e.exams.length?`open`:``}>
        <summary>Aggiungi un esame</summary>
        <form id="exam-form" class="ex-fields">
          <select name="subject_id" class="ex-wide" aria-label="Materia collegata">
            <option value="">Nessuna materia collegata</option>
            ${n.length?`<optgroup label="Senza esame">${n.map(a).join(``)}</optgroup>`:``}
            ${i.length?`<optgroup label="Con un esame già inserito">${i.map(a).join(``)}</optgroup>`:``}
          </select>
          <input name="title" class="ex-wide" placeholder="Nome esame" aria-label="Nome esame" required />
          <input name="cfu" type="number" step="0.5" min="0" placeholder="CFU" aria-label="CFU" />
          <select name="status" aria-label="Stato">
            ${M.map(e=>`<option value="${e.id}">${e.label}</option>`).join(``)}
          </select>
          <label class="ex-date-field"><span class="muted">1° appello</span><input name="first_date" type="date" /></label>
          <label class="ex-date-field"><span class="muted">2° appello</span><input name="second_date" type="date" /></label>
          <input name="notes" class="ex-wide" placeholder="Note (facoltative)" aria-label="Note" />
          <button type="submit" class="ex-wide">Aggiungi esame</button>
        </form>
      </details>
    </section>
  `}function $(e,t){let n=F(),i=W(t,n),a=e.querySelector(`#ex-body`);K(e,t,i,n),ee(`esami`,t),a.innerHTML=`
    ${t.error?`<p class="muted tt-err">${r(t.error)}</p>`:``}
    ${A(t.exams,n).map(e=>k(e)).join(``)}
    ${q(i,n)}
    <div class="bento-main-split">
      <div class="bento-col">
        ${i.length?i.map(e=>X(e,t,n)).join(``):`<section class="card"><p class="muted ex-desc">Nessun esame da sostenere. Aggiungine uno qui accanto.</p></section>`}
      </div>
      <div class="bento-col">
        ${re(t)}
        ${ie(t)}
        ${ae(t)}
      </div>
    </div>
  `,oe(e,a,t)}function oe(e,n,r){let o=async t=>{try{await t(),await U(r),r.error=``}catch(e){r.error=`Errore: `+e.message}$(e,r)};j(n,r.exams,o),n.querySelectorAll(`[data-edit]`).forEach(e=>e.addEventListener(`toggle`,()=>{e.open?r.openEdits.add(e.dataset.edit):r.openEdits.delete(e.dataset.edit)})),n.querySelectorAll(`[data-guess]`).forEach(e=>e.addEventListener(`input`,()=>{r.guesses.set(e.dataset.guess,Number(e.value)),e.nextElementSibling.textContent=e.value,n.querySelector(`#ex-sim-result`).innerHTML=Q(r)})),n.querySelectorAll(`[data-exam-status]`).forEach(e=>e.addEventListener(`change`,()=>o(()=>t(e.dataset.examStatus,{status:e.value})))),n.querySelectorAll(`[data-exam-field]`).forEach(e=>e.addEventListener(`change`,()=>o(()=>t(e.dataset.id,{[e.dataset.examField]:e.value.trim()||null})))),n.querySelectorAll(`[data-exam-del]`).forEach(e=>e.addEventListener(`click`,async()=>{await D(`Eliminare questo esame e tutti i suoi appelli?`)&&o(()=>i(e.dataset.examDel))})),n.querySelectorAll(`[data-appt-outcome]`).forEach(e=>e.addEventListener(`change`,()=>o(()=>{let t=r.exams.find(t=>t.id===e.dataset.examId),n=t.exam_appointments.find(t=>t.id===e.dataset.apptOutcome);return O({exam:t,appt:n,outcome:e.value})}))),n.querySelectorAll(`[data-appt-del]`).forEach(e=>e.addEventListener(`click`,async()=>{await D(`Eliminare questo appello?`)&&o(()=>a(e.dataset.apptDel))})),n.querySelectorAll(`[data-add-appt]`).forEach(e=>e.addEventListener(`submit`,t=>{t.preventDefault(),e.querySelector(`button`).disabled=!0,o(()=>u(e.dataset.addAppt,{label:e.label.value.trim()||`Appello`,exam_date:e.exam_date.value,exam_time:e.exam_time.value||null,location:e.location.value.trim()||null}))}));let s=n.querySelector(`#exam-form`);s.closest(`details`).addEventListener(`toggle`,e=>{r.addOpen=e.target.open}),s.subject_id.addEventListener(`change`,()=>{let e=s.subject_id.selectedOptions[0];e?.value&&((!s.title.value.trim()||s.title.dataset.auto)&&(s.title.value=e.dataset.name,s.title.dataset.auto=`1`),(!s.cfu.value||s.cfu.dataset.auto)&&(s.cfu.value=e.dataset.cfu,s.cfu.dataset.auto=`1`))}),s.title.addEventListener(`input`,()=>delete s.title.dataset.auto),s.cfu.addEventListener(`input`,()=>delete s.cfu.dataset.auto),s.addEventListener(`submit`,e=>{e.preventDefault();let t={subject_id:s.subject_id.value||null,title:s.title.value.trim(),cfu:s.cfu.value?Number(s.cfu.value):null,status:s.status.value,notes:s.notes.value.trim()||null},n=[s.first_date.value,s.second_date.value].filter(Boolean);s.querySelector(`button`).disabled=!0,o(async()=>{let e=await d(t);for(let[t,r]of n.entries())await u(e.id,{label:`${t+1}° appello`,exam_date:r});r.addOpen=!1})})}export{H as renderExams};