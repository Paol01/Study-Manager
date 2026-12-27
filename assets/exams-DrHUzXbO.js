import{Et as e,Ht as t,I as n,L as r,Ot as i,cn as a,ct as o,dt as s,g as c,gt as l,h as u,lt as d}from"./index-DPqLTEfg.js";import{o as f,r as p,t as m}from"./confirm-DoTiNOz6.js";import{r as h}from"./reviews-Ca7tYJRx.js";import{a as g,c as _,i as v,l as y,n as b,o as x,r as S,s as C,u as w}from"./exams-BxVSOLDj.js";import{i as T,n as E,r as D,t as O}from"./outcome-BUBq7znq.js";var k=[{id:`upcoming`,label:`Da sostenere`},{id:`backlog`,label:`Arretrato`},{id:`passed`,label:`Superato`}],A=[{id:`scheduled`,label:`Programmato`},{id:`passed`,label:`Superato`},{id:`failed`,label:`Non superato`},{id:`absent`,label:`Assente`},{id:`withdrawn`,label:`Ritirato`}],j=`#4f8cff`,M=26;function ee(){let e=new Date;return f(e.getFullYear(),e.getMonth(),e.getDate())}function N(e,t){let n=h(t,e);return n===0?`oggi`:n===1?`domani`:n>1?`tra ${n} g`:n===-1?`ieri`:`${Math.abs(n)} g fa`}function P(e){let[,t,n]=e.split(`-`).map(Number);return`${n} ${p[t-1].slice(0,3).toLowerCase()}`}function F(e,t=1){return e.toLocaleString(`it-IT`,{maximumFractionDigits:t})}function I(e){return`${F(e/60,e>=600?0:1)} h`}function L(e){let t=F(e*7);return t===`1`?`1 argomento a settimana`:`${t} argomenti a settimana`}function R(e){let t=Number(e.slice(8));return`entro ${t===8||t===11?`l’`:`il `}${P(e)}`}function z(e){return e.subjects?.color||j}async function B(e){e.innerHTML=`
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
  `;let t={error:``,openEdits:new Set,addOpen:!1,guesses:new Map};try{await V(t),$(e,t)}catch(t){e.querySelector(`#ex-status`).textContent=`Errore: `+t.message}}async function V(t){let[n,r,a,c,u,f]=await Promise.all([d(),l(),o(),i().catch(()=>[]),e().catch(()=>[]),s().catch(()=>[])]);Object.assign(t,{subjects:n,exams:r,items:a,sessions:c,reviews:u,annotations:f})}function H(e,t){return e.exams.filter(e=>e.status!==`passed`).map(n=>({exam:n,upcoming:S(n,t),situation:n.subject_id?y({...e,subjectId:n.subject_id,today:t}):null})).sort((e,t)=>(e.upcoming[0]?.exam_date||`9`).localeCompare(t.upcoming[0]?.exam_date||`9`))}function U(e){return e.exams.filter(e=>e.status===`passed`).map(e=>({grade:x(e.grade),cfu:b(e)}))}function W(e,t,n,r){let i=n.find(e=>e.upcoming.length),a=U(t),o=w(a),s=a.reduce((e,t)=>e+t.cfu,0),c=t.exams.reduce((e,t)=>e+b(t),0);e.querySelector(`#ex-status`).textContent=i?`Prossimo: ${i.exam.title}, ${P(i.upcoming[0].exam_date)}`:n.length?`Nessun appello in programma`:`Nessun esame da sostenere`;let l=e.querySelector(`#ex-stats`);l.hidden=!1,l.innerHTML=`
    ${i?`<span><strong>${h(r,i.upcoming[0].exam_date)}</strong> giorni al prossimo</span>`:``}
    <span><strong>${n.length}</strong> da sostenere</span>
    <span><strong>${F(s)}/${F(c)}</strong> CFU</span>
    <span><strong>${o?F(o,2):`—`}</strong> media</span>
  `}function G(e,t){let n=e.filter(e=>e.upcoming.length);if(!n.length)return``;let r=n.flatMap(e=>e.upcoming.map(e=>e.exam_date)).sort().at(-1),i=Math.max(14,Math.ceil(h(t,r)*1.06)),o=e=>h(t,e)/i*100,s=[],[c,l]=t.split(`-`).map(Number);for(let e=1;;e++){let n=new Date(c,l-1+e,1),r=f(n.getFullYear(),n.getMonth(),1);if(h(t,r)>i)break;s.push({iso:r,label:p[n.getMonth()]})}let u=n.filter(e=>e.situation?.remaining).map(e=>({date:e.upcoming[0].exam_date,remaining:e.situation.remaining})),d=u.length>1?v(u,t):0;return`
    <section class="card ex-timeline-card">
      <h2>Calendario degli appelli</h2>
      ${d?`<p class="muted ex-desc">Per finire tutti i programmi in tempo per i primi appelli il ritmo complessivo è di circa <strong>${L(d)}</strong>. Un argomento in corso conta per metà.</p>`:``}
      <div class="ex-timeline">
        <div class="ex-lane ex-lane-axis" aria-hidden="true">
          <span></span>
          <div class="ex-track">
            <small style="left:0">Oggi</small>
            ${s.filter(e=>o(e.iso)>6).map(e=>`<small style="left:${o(e.iso)}%">${e.label}</small>`).join(``)}
          </div>
        </div>
        ${n.map(({exam:e,upcoming:n})=>`
          <div class="ex-lane" style="--c:${a(z(e))}">
            <span class="ex-lane-name" title="${a(e.title)}">${a(e.title)}</span>
            <div class="ex-track">
              ${s.map(e=>`<b style="left:${o(e.iso)}%"></b>`).join(``)}
              <i class="ex-run" style="width:${o(n[0].exam_date)}%"></i>
              ${n.map((e,n)=>`
                <span class="ex-dot${n?` later`:``}" style="left:${o(e.exam_date)}%" title="${a(`${e.label} · ${P(e.exam_date)} · ${N(e.exam_date,t)}`)}">
                  <em>${P(e.exam_date)}</em>
                </span>`).join(``)}
            </div>
          </div>`).join(``)}
      </div>
    </section>
  `}function K(e,t){let n=_(e);return`
    <details class="rev-more ex-edit" data-edit="${e.id}" ${t.openEdits.has(e.id)?`open`:``}>
      <summary>Modifica esame e appelli</summary>
      <div class="ex-edit-body">
        <div class="ex-fields">
          <select data-exam-status="${e.id}" aria-label="Stato esame">
            ${k.map(t=>`<option value="${t.id}" ${t.id===e.status?`selected`:``}>${t.label}</option>`).join(``)}
          </select>
          <input type="text" data-exam-field="grade" data-id="${e.id}" value="${a(e.grade||``)}" placeholder="Voto (es. 28, 30L)" aria-label="Voto" />
          <input type="text" class="ex-wide" data-exam-field="notes" data-id="${e.id}" value="${a(e.notes||``)}" placeholder="Note (docente, modalità…)" aria-label="Note" />
        </div>
        ${n.map(t=>`
          <div class="ex-appt-edit">
            <span><strong>${a(t.label)}</strong> <span class="muted">${P(t.exam_date)} ${t.exam_date.slice(0,4)}</span></span>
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
  `}function q(e,t,n,r){if(!t)return`<p class="muted ex-desc">Collega una materia per vedere a che punto è la preparazione.</p>`;if(!t.total)return`<p class="muted ex-desc">Inserisci gli argomenti nel <a href="#programma/${e.subject_id}">Programma</a> per vedere se sei in tempo.</p>`;let i=n?g(t.remaining,n.exam_date,r):null,a=t.recentMinutes?`Negli ultimi 14 giorni: ${t.recentPace?L(t.recentPace):`nessun argomento collegato alle sessioni`}, ${I(t.recentMinutes)} di studio.`:`Negli ultimi 14 giorni non hai registrato sessioni.`;return`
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
  `}function J({exam:e,upcoming:t,situation:n},r,i){let o=t[0],s=o?h(i,o.exam_date):null,c=b(e),l=o&&n?C(n,g(n.remaining,o.exam_date,i)):null,u=n?[n.minutes?`<a href="#statistiche" class="badge">${I(n.minutes)} studiate</a>`:``,n.lateReviews?`<a href="#ripassi" class="badge badge-late">${n.lateReviews} ${n.lateReviews===1?`ripasso`:`ripassi`} in ritardo</a>`:``,n.doubts?`<a href="#annotazioni" class="badge">${n.doubts} ${n.doubts===1?`dubbio aperto`:`dubbi aperti`}</a>`:``].join(``):``;return`
    <article class="card ex-card" id="exam-${e.id}" style="--c:${a(z(e))}">
      <div class="ex-count">
        ${o?`<strong>${s===0?`Oggi`:s}</strong>${s?`<span>${s===1?`giorno`:`giorni`}</span>`:``}`:`<span>Nessun appello</span>`}
      </div>
      <div class="ex-main">
        <div class="ex-head">
          <h3>${a(e.title)}</h3>
          ${c?`<span class="muted">${F(c)} CFU</span>`:``}
          ${e.status===`backlog`?`<span class="badge badge-late">Arretrato</span>`:``}
          ${l?`<span class="badge ex-verdict ${l.id}">${l.label}</span>`:``}
        </div>
        ${q(e,n,o,i)}
        ${t.length?`<div class="ex-appts">
                ${t.map(e=>{let t=n?.remaining?g(n.remaining,e.exam_date,i):null,r=[e.exam_time?.slice(0,5),e.location].filter(Boolean).join(` · `);return`
                      <div class="ex-appt">
                        <strong>${P(e.exam_date)}</strong>
                        <span>${a(e.label)}${r?` · ${a(r)}`:``}</span>
                        <small class="muted">${N(e.exam_date,i)}${t?` · ${L(t.perDay)}`:``}</small>
                      </div>`}).join(``)}
              </div>`:``}
        ${e.notes?`<p class="muted ex-desc">${a(e.notes)}</p>`:``}
        <div class="ex-links">
          ${u}
          ${e.subject_id?`<a href="#programma/${e.subject_id}" class="home-ov-link">Programma ›</a>`:``}
          <a href="#sessioni" class="home-ov-link">Studia ›</a>
        </div>
        ${K(e,r)}
      </div>
    </article>
  `}function Y(e){return e.exams.filter(e=>e.status!==`passed`&&b(e)>0)}function X(e){return w([...U(e),...Y(e).map(t=>({grade:e.guesses.get(t.id)??M,cfu:b(t)}))])}function Z(e){let t=X(e),n=w(U(e));return`
    <div><strong>${F(t,2)}</strong><span class="muted">media prevista${n?` (ora ${F(n,2)})`:``}</span></div>
    <div><strong>${F(t/30*110,1)}</strong><span class="muted">in centodecimi</span></div>
  `}function Q(e){let t=Y(e);return t.length?`
    <section class="card">
      <h2>Simulatore della media</h2>
      <p class="muted ex-desc">Prova i voti che speri di prendere: gli esami con più CFU pesano di più. Non viene salvato nulla.</p>
      <div class="ex-sim-result" id="ex-sim-result">${Z(e)}</div>
      ${t.map(t=>{let n=e.guesses.get(t.id)??M;return`
            <label class="ex-sim-row" style="--c:${a(z(t))}">
              <span title="${a(t.title)}">${a(t.title)}</span>
              <input type="range" min="18" max="30" step="1" value="${n}" data-guess="${t.id}" />
              <output>${n}</output>
            </label>`}).join(``)}
    </section>
  `:``}function te(e){let t=e.exams.filter(e=>e.status===`passed`).sort((e,t)=>(t.passed_on||``).localeCompare(e.passed_on||``));return t.length?`
    <section class="card">
      <h2>Superati (${t.length})</h2>
      <div class="rev-list">
        ${t.map(t=>`
          <div class="ex-passed" style="--c:${a(z(t))}">
            <div class="ex-passed-head">
              <div class="rev-info">
                <strong>${a(t.title)}</strong>
                <span class="muted">${[b(t)?`${F(b(t))} CFU`:``,t.passed_on?`${P(t.passed_on)} ${t.passed_on.slice(0,4)}`:``].filter(Boolean).join(` · `)}</span>
              </div>
              <strong class="ex-grade">${a(t.grade||`—`)}</strong>
            </div>
            ${K(t,e)}
          </div>`).join(``)}
      </div>
    </section>
  `:``}function ne(e){let t=new Set(e.exams.map(e=>e.subject_id)),n=e.subjects.filter(e=>!t.has(e.id)),r=e.subjects.filter(e=>t.has(e.id)),i=e=>`<option value="${e.id}" data-name="${a(e.name)}" data-cfu="${e.cfu??``}">${a(e.name)}</option>`;return`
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
    ${t.error?`<p class="muted tt-err">${a(t.error)}</p>`:``}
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
  `,re(e,i,t)}function re(e,i,a){let o=async t=>{try{await t(),await V(a),a.error=``}catch(e){a.error=`Errore: `+e.message}$(e,a)};O(i,a.exams,o),i.querySelectorAll(`[data-edit]`).forEach(e=>e.addEventListener(`toggle`,()=>{e.open?a.openEdits.add(e.dataset.edit):a.openEdits.delete(e.dataset.edit)})),i.querySelectorAll(`[data-guess]`).forEach(e=>e.addEventListener(`input`,()=>{a.guesses.set(e.dataset.guess,Number(e.value)),e.nextElementSibling.textContent=e.value,i.querySelector(`#ex-sim-result`).innerHTML=Z(a)})),i.querySelectorAll(`[data-exam-status]`).forEach(e=>e.addEventListener(`change`,()=>o(()=>t(e.dataset.examStatus,{status:e.value})))),i.querySelectorAll(`[data-exam-field]`).forEach(e=>e.addEventListener(`change`,()=>o(()=>t(e.dataset.id,{[e.dataset.examField]:e.value.trim()||null})))),i.querySelectorAll(`[data-exam-del]`).forEach(e=>e.addEventListener(`click`,async()=>{await m(`Eliminare questo esame e tutti i suoi appelli?`)&&o(()=>n(e.dataset.examDel))})),i.querySelectorAll(`[data-appt-outcome]`).forEach(e=>e.addEventListener(`change`,()=>o(()=>{let t=a.exams.find(t=>t.id===e.dataset.examId),n=t.exam_appointments.find(t=>t.id===e.dataset.apptOutcome);return T({exam:t,appt:n,outcome:e.value})}))),i.querySelectorAll(`[data-appt-del]`).forEach(e=>e.addEventListener(`click`,async()=>{await m(`Eliminare questo appello?`)&&o(()=>r(e.dataset.apptDel))})),i.querySelectorAll(`[data-add-appt]`).forEach(e=>e.addEventListener(`submit`,t=>{t.preventDefault(),e.querySelector(`button`).disabled=!0,o(()=>c(e.dataset.addAppt,{label:e.label.value.trim()||`Appello`,exam_date:e.exam_date.value,exam_time:e.exam_time.value||null,location:e.location.value.trim()||null}))}));let s=i.querySelector(`#exam-form`);s.closest(`details`).addEventListener(`toggle`,e=>{a.addOpen=e.target.open}),s.subject_id.addEventListener(`change`,()=>{let e=s.subject_id.selectedOptions[0];e?.value&&((!s.title.value.trim()||s.title.dataset.auto)&&(s.title.value=e.dataset.name,s.title.dataset.auto=`1`),(!s.cfu.value||s.cfu.dataset.auto)&&(s.cfu.value=e.dataset.cfu,s.cfu.dataset.auto=`1`))}),s.title.addEventListener(`input`,()=>delete s.title.dataset.auto),s.cfu.addEventListener(`input`,()=>delete s.cfu.dataset.auto),s.addEventListener(`submit`,e=>{e.preventDefault();let t={subject_id:s.subject_id.value||null,title:s.title.value.trim(),cfu:s.cfu.value?Number(s.cfu.value):null,status:s.status.value,notes:s.notes.value.trim()||null},n=[s.first_date.value,s.second_date.value].filter(Boolean);s.querySelector(`button`).disabled=!0,o(async()=>{let e=await u(t);for(let[t,r]of n.entries())await c(e.id,{label:`${t+1}° appello`,exam_date:r});a.addOpen=!1})})}export{B as renderExams};