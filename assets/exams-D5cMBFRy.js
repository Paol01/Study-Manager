import{En as e,Ln as t,N as n,Nt as r,P as i,Pn as a,Rn as o,at as s,h as c,m as l,nt as u,rt as d,ut as f,xt as p,yt as m}from"./index-f9FE3Rh0.js";import{a as h,c as g,d as _,l as v,n as y,o as b,r as x,s as S,u as C}from"./exams-qZTXNSzg.js";import{t as w}from"./confirm-guJeu356.js";import{i as T,n as E,r as D,t as O}from"./outcome-pSAwAh-R.js";var k=[{id:`upcoming`,label:`Da sostenere`},{id:`backlog`,label:`Arretrato`},{id:`passed`,label:`Superato`}],A=[{id:`scheduled`,label:`Programmato`},{id:`passed`,label:`Superato`},{id:`failed`,label:`Non superato`},{id:`absent`,label:`Assente`},{id:`withdrawn`,label:`Ritirato`}],j=`#4f8cff`,M=26;function ee(){let e=new Date;return t(e.getFullYear(),e.getMonth(),e.getDate())}function N(t,n){let r=e(n,t);return r===0?`oggi`:r===1?`domani`:r>1?`tra ${r} g`:r===-1?`ieri`:`${Math.abs(r)} g fa`}function P(e){let[,t,n]=e.split(`-`).map(Number);return`${n} ${a[t-1].slice(0,3).toLowerCase()}`}function F(e,t=1){return e.toLocaleString(`it-IT`,{maximumFractionDigits:t})}function I(e){return`${F(e/60,e>=600?0:1)} h`}function L(e){let t=F(e*7);return t===`1`?`1 argomento a settimana`:`${t} argomenti a settimana`}function R(e){let t=Number(e.slice(8));return`entro ${t===8||t===11?`l’`:`il `}${P(e)}`}function z(e){return e.subjects?.color||j}async function B(e){e.innerHTML=`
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
  `;let t={error:``,openEdits:new Set,addOpen:!1,guesses:new Map};try{await V(t),$(e,t)}catch(t){e.querySelector(`#ex-status`).textContent=`Errore: `+t.message}}async function V(e){let[t,n,r,i,a,o]=await Promise.all([d(),f(),u(),p().catch(()=>[]),m().catch(()=>[]),s().catch(()=>[])]);Object.assign(e,{subjects:t,exams:n,items:r,sessions:i,reviews:a,annotations:o})}function H(e,t){return e.exams.filter(e=>e.status!==`passed`).map(n=>({exam:n,upcoming:x(n,t),situation:n.subject_id?C({...e,subjectId:n.subject_id,today:t}):null})).sort((e,t)=>(e.upcoming[0]?.exam_date||`9`).localeCompare(t.upcoming[0]?.exam_date||`9`))}function U(e){return e.exams.filter(e=>e.status===`passed`).map(e=>({grade:S(e.grade),cfu:y(e)}))}function W(t,n,r,i){let a=r.find(e=>e.upcoming.length),o=U(n),s=_(o),c=o.reduce((e,t)=>e+t.cfu,0),l=n.exams.reduce((e,t)=>e+y(t),0);t.querySelector(`#ex-status`).textContent=a?`Prossimo: ${a.exam.title}, ${P(a.upcoming[0].exam_date)}`:r.length?`Nessun appello in programma`:`Nessun esame da sostenere`;let u=t.querySelector(`#ex-stats`);u.hidden=!1,u.innerHTML=`
    ${a?`<span><strong>${e(i,a.upcoming[0].exam_date)}</strong> giorni al prossimo</span>`:``}
    <span><strong>${r.length}</strong> da sostenere</span>
    <span><strong>${F(c)}/${F(l)}</strong> CFU</span>
    <span><strong>${s?F(s,2):`—`}</strong> media</span>
  `}function G(n,r){let i=n.filter(e=>e.upcoming.length);if(!i.length)return``;let s=i.flatMap(e=>e.upcoming.map(e=>e.exam_date)).sort().at(-1),c=Math.max(14,Math.ceil(e(r,s)*1.06)),l=t=>e(r,t)/c*100,u=[],[d,f]=r.split(`-`).map(Number);for(let n=1;;n++){let i=new Date(d,f-1+n,1),o=t(i.getFullYear(),i.getMonth(),1);if(e(r,o)>c)break;u.push({iso:o,label:a[i.getMonth()]})}let p=i.filter(e=>e.situation?.remaining).map(e=>({date:e.upcoming[0].exam_date,remaining:e.situation.remaining})),m=p.length>1?h(p,r):0;return`
    <section class="card ex-timeline-card">
      <h2>Calendario degli appelli</h2>
      ${m?`<p class="muted ex-desc">Per finire tutti i programmi in tempo per i primi appelli il ritmo complessivo è di circa <strong>${L(m)}</strong>. Un argomento in corso conta per metà.</p>`:``}
      <div class="ex-timeline">
        <div class="ex-lane ex-lane-axis" aria-hidden="true">
          <span></span>
          <div class="ex-track">
            <small style="left:0">Oggi</small>
            ${u.filter(e=>l(e.iso)>6).map(e=>`<small style="left:${l(e.iso)}%">${e.label}</small>`).join(``)}
          </div>
        </div>
        ${i.map(({exam:e,upcoming:t})=>`
          <div class="ex-lane" style="--c:${o(z(e))}">
            <span class="ex-lane-name" title="${o(e.title)}">${o(e.title)}</span>
            <div class="ex-track">
              ${u.map(e=>`<b style="left:${l(e.iso)}%"></b>`).join(``)}
              <i class="ex-run" style="width:${l(t[0].exam_date)}%"></i>
              ${t.map((e,t)=>`
                <span class="ex-dot${t?` later`:``}" style="left:${l(e.exam_date)}%" title="${o(`${e.label} · ${P(e.exam_date)} · ${N(e.exam_date,r)}`)}">
                  <em>${P(e.exam_date)}</em>
                </span>`).join(``)}
            </div>
          </div>`).join(``)}
      </div>
    </section>
  `}function K(e,t){let n=v(e);return`
    <details class="rev-more ex-edit" data-edit="${e.id}" ${t.openEdits.has(e.id)?`open`:``}>
      <summary>Modifica esame e appelli</summary>
      <div class="ex-edit-body">
        <div class="ex-fields">
          <select data-exam-status="${e.id}" aria-label="Stato esame">
            ${k.map(t=>`<option value="${t.id}" ${t.id===e.status?`selected`:``}>${t.label}</option>`).join(``)}
          </select>
          <input type="text" data-exam-field="grade" data-id="${e.id}" value="${o(e.grade||``)}" placeholder="Voto (es. 28, 30L)" aria-label="Voto" />
          <input type="text" class="ex-wide" data-exam-field="notes" data-id="${e.id}" value="${o(e.notes||``)}" placeholder="Note (docente, modalità…)" aria-label="Note" />
        </div>
        ${n.map(t=>`
          <div class="ex-appt-edit">
            <span><strong>${o(t.label)}</strong> <span class="muted">${P(t.exam_date)} ${t.exam_date.slice(0,4)}</span></span>
            <select data-appt-outcome="${t.id}" data-exam-id="${e.id}" aria-label="Esito appello">
              ${A.map(e=>`<option value="${e.id}" ${e.id===t.outcome?`selected`:``}>${e.label}</option>`).join(``)}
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
  `}function q(e,t,n,r){if(!t)return`<p class="muted ex-desc">Collega una materia per vedere a che punto è la preparazione.</p>`;if(!t.total)return`<p class="muted ex-desc">Inserisci gli argomenti nel <a href="#programma/${e.subject_id}">Programma</a> per vedere se sei in tempo.</p>`;let i=n?b(t.remaining,n.exam_date,r):null,a=t.recentMinutes?`Negli ultimi 14 giorni: ${t.recentPace?L(t.recentPace):`nessun argomento collegato alle sessioni`}, ${I(t.recentMinutes)} di studio.`:`Negli ultimi 14 giorni non hai registrato sessioni.`;return`
    <div class="ex-progress">
      <div class="pb"><i style="width:${t.progress}%"></i></div>
      <strong>${t.progress}%</strong>
    </div>
    <p class="muted ex-desc">
      ${t.done} di ${t.total} argomenti completati${t.started?`, ${t.started} in corso`:``}.
    </p>
    ${i&&t.remaining?`<div class="ex-pace">
            <p>Ritmo necessario: <strong>${L(i.perDay)}</strong>, per finire ${R(i.finishBy)} e lasciare ${i.buffer===1?`un giorno`:`${i.buffer} giorni`} al ripasso.</p>
            <p class="muted">${a}</p>
          </div>`:``}
  `}function J({exam:t,upcoming:n,situation:r},i,a){let s=n[0],c=s?e(a,s.exam_date):null,l=y(t),u=s&&r?g(r,b(r.remaining,s.exam_date,a)):null,d=r?[r.minutes?`<a href="#statistiche" class="badge">${I(r.minutes)} studiate</a>`:``,r.reviewsToday?`<a href="#ripassi" class="badge">${r.reviewsToday} da ripassare oggi</a>`:``,r.doubts?`<a href="#annotazioni" class="badge">${r.doubts} ${r.doubts===1?`dubbio aperto`:`dubbi aperti`}</a>`:``].join(``):``;return`
    <article class="card ex-card" id="exam-${t.id}" style="--c:${o(z(t))}">
      <div class="ex-count">
        ${s?`<strong>${c===0?`Oggi`:c}</strong>${c?`<span>${c===1?`giorno`:`giorni`}</span>`:``}`:`<span>Nessun appello</span>`}
      </div>
      <div class="ex-main">
        <div class="ex-head">
          <h3>${o(t.title)}</h3>
          ${l?`<span class="muted">${F(l)} CFU</span>`:``}
          ${t.status===`backlog`?`<span class="badge badge-late">Arretrato</span>`:``}
          ${u?`<span class="badge ex-verdict ${u.id}">${u.label}</span>`:``}
        </div>
        ${q(t,r,s,a)}
        ${n.length?`<div class="ex-appts">
                ${n.map(e=>{let t=r?.remaining?b(r.remaining,e.exam_date,a):null,n=[e.exam_time?.slice(0,5),e.location].filter(Boolean).join(` · `);return`
                      <div class="ex-appt">
                        <strong>${P(e.exam_date)}</strong>
                        <span>${o(e.label)}${n?` · ${o(n)}`:``}</span>
                        <small class="muted">${N(e.exam_date,a)}${t?` · ${L(t.perDay)}`:``}</small>
                      </div>`}).join(``)}
              </div>`:``}
        ${t.notes?`<p class="muted ex-desc">${o(t.notes)}</p>`:``}
        <div class="ex-links">
          ${d}
          ${t.subject_id?`<a href="#programma/${t.subject_id}" class="home-ov-link">Programma ›</a>`:``}
          <a href="#sessioni" class="home-ov-link">Studia ›</a>
        </div>
        ${K(t,i)}
      </div>
    </article>
  `}function Y(e){return e.exams.filter(e=>e.status!==`passed`&&y(e)>0)}function X(e){return _([...U(e),...Y(e).map(t=>({grade:e.guesses.get(t.id)??M,cfu:y(t)}))])}function Z(e){let t=X(e),n=_(U(e));return`
    <div><strong>${F(t,2)}</strong><span class="muted">media prevista${n?` (ora ${F(n,2)})`:``}</span></div>
    <div><strong>${F(t/30*110,1)}</strong><span class="muted">in centodecimi</span></div>
  `}function Q(e){let t=Y(e);return t.length?`
    <section class="card">
      <h2>Simulatore della media</h2>
      <p class="muted ex-desc">Prova i voti che speri di prendere: gli esami con più CFU pesano di più. Non viene salvato nulla.</p>
      <div class="ex-sim-result" id="ex-sim-result">${Z(e)}</div>
      ${t.map(t=>{let n=e.guesses.get(t.id)??M;return`
            <label class="ex-sim-row" style="--c:${o(z(t))}">
              <span title="${o(t.title)}">${o(t.title)}</span>
              <input type="range" min="18" max="30" step="1" value="${n}" data-guess="${t.id}" />
              <output>${n}</output>
            </label>`}).join(``)}
    </section>
  `:``}function te(e){let t=e.exams.filter(e=>e.status===`passed`).sort((e,t)=>(t.passed_on||``).localeCompare(e.passed_on||``));return t.length?`
    <section class="card">
      <h2>Superati (${t.length})</h2>
      <div class="rev-list">
        ${t.map(t=>`
          <div class="ex-passed" style="--c:${o(z(t))}">
            <div class="ex-passed-head">
              <div class="rev-info">
                <strong>${o(t.title)}</strong>
                <span class="muted">${[y(t)?`${F(y(t))} CFU`:``,t.passed_on?`${P(t.passed_on)} ${t.passed_on.slice(0,4)}`:``].filter(Boolean).join(` · `)}</span>
              </div>
              <strong class="ex-grade">${o(t.grade||`—`)}</strong>
            </div>
            ${K(t,e)}
          </div>`).join(``)}
      </div>
    </section>
  `:``}function ne(e){let t=new Set(e.exams.map(e=>e.subject_id)),n=e.subjects.filter(e=>!t.has(e.id)),r=e.subjects.filter(e=>t.has(e.id)),i=e=>`<option value="${e.id}" data-name="${o(e.name)}" data-cfu="${e.cfu??``}">${o(e.name)}</option>`;return`
    <section class="card">
      <details class="rev-more ex-new" ${e.addOpen||!e.exams.length?`open`:``}>
        <summary>Aggiungi un esame</summary>
        <form id="exam-form" class="ex-fields">
          <select name="subject_id" class="ex-wide" aria-label="Materia collegata">
            <option value="">Nessuna materia collegata</option>
            ${n.length?`<optgroup label="Senza esame">${n.map(i).join(``)}</optgroup>`:``}
            ${r.length?`<optgroup label="Con un esame già inserito">${r.map(i).join(``)}</optgroup>`:``}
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
  `}function $(e,t){let n=ee(),r=H(t,n),i=e.querySelector(`#ex-body`);W(e,t,r,n),i.innerHTML=`
    ${t.error?`<p class="muted tt-err">${o(t.error)}</p>`:``}
    ${D(t.exams,n).map(e=>E(e)).join(``)}
    ${G(r,n)}
    <div class="bento-main-split">
      <div class="bento-col">
        ${r.length?r.map(e=>J(e,t,n)).join(``):`<section class="card"><p class="muted ex-desc">Nessun esame da sostenere. Aggiungine uno qui accanto.</p></section>`}
      </div>
      <div class="bento-col">
        ${Q(t)}
        ${te(t)}
        ${ne(t)}
      </div>
    </div>
  `,re(e,i,t)}function re(e,t,a){let o=async t=>{try{await t(),await V(a),a.error=``}catch(e){a.error=`Errore: `+e.message}$(e,a)};O(t,a.exams,o),t.querySelectorAll(`[data-edit]`).forEach(e=>e.addEventListener(`toggle`,()=>{e.open?a.openEdits.add(e.dataset.edit):a.openEdits.delete(e.dataset.edit)})),t.querySelectorAll(`[data-guess]`).forEach(e=>e.addEventListener(`input`,()=>{a.guesses.set(e.dataset.guess,Number(e.value)),e.nextElementSibling.textContent=e.value,t.querySelector(`#ex-sim-result`).innerHTML=Z(a)})),t.querySelectorAll(`[data-exam-status]`).forEach(e=>e.addEventListener(`change`,()=>o(()=>r(e.dataset.examStatus,{status:e.value})))),t.querySelectorAll(`[data-exam-field]`).forEach(e=>e.addEventListener(`change`,()=>o(()=>r(e.dataset.id,{[e.dataset.examField]:e.value.trim()||null})))),t.querySelectorAll(`[data-exam-del]`).forEach(e=>e.addEventListener(`click`,async()=>{await w(`Eliminare questo esame e tutti i suoi appelli?`)&&o(()=>n(e.dataset.examDel))})),t.querySelectorAll(`[data-appt-outcome]`).forEach(e=>e.addEventListener(`change`,()=>o(()=>{let t=a.exams.find(t=>t.id===e.dataset.examId),n=t.exam_appointments.find(t=>t.id===e.dataset.apptOutcome);return T({exam:t,appt:n,outcome:e.value})}))),t.querySelectorAll(`[data-appt-del]`).forEach(e=>e.addEventListener(`click`,async()=>{await w(`Eliminare questo appello?`)&&o(()=>i(e.dataset.apptDel))})),t.querySelectorAll(`[data-add-appt]`).forEach(e=>e.addEventListener(`submit`,t=>{t.preventDefault(),e.querySelector(`button`).disabled=!0,o(()=>c(e.dataset.addAppt,{label:e.label.value.trim()||`Appello`,exam_date:e.exam_date.value,exam_time:e.exam_time.value||null,location:e.location.value.trim()||null}))}));let s=t.querySelector(`#exam-form`);s.closest(`details`).addEventListener(`toggle`,e=>{a.addOpen=e.target.open}),s.subject_id.addEventListener(`change`,()=>{let e=s.subject_id.selectedOptions[0];e?.value&&((!s.title.value.trim()||s.title.dataset.auto)&&(s.title.value=e.dataset.name,s.title.dataset.auto=`1`),(!s.cfu.value||s.cfu.dataset.auto)&&(s.cfu.value=e.dataset.cfu,s.cfu.dataset.auto=`1`))}),s.title.addEventListener(`input`,()=>delete s.title.dataset.auto),s.cfu.addEventListener(`input`,()=>delete s.cfu.dataset.auto),s.addEventListener(`submit`,e=>{e.preventDefault();let t={subject_id:s.subject_id.value||null,title:s.title.value.trim(),cfu:s.cfu.value?Number(s.cfu.value):null,status:s.status.value,notes:s.notes.value.trim()||null},n=[s.first_date.value,s.second_date.value].filter(Boolean);s.querySelector(`button`).disabled=!0,o(async()=>{let e=await l(t);for(let[t,r]of n.entries())await c(e.id,{label:`${t+1}° appello`,exam_date:r});a.addOpen=!1})})}export{B as renderExams};