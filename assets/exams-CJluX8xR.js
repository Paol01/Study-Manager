import{$t as e,A as t,Nt as n,bt as r,c as i,it as a,j as o,l as s,lt as c,nt as l,tt as u,vt as d}from"./index-CEX9TA-x.js";import{o as f,r as p,t as m}from"./confirm-DPdcaec5.js";import{r as h}from"./reviews-B8dcTnsq.js";import{a as g,c as _,i as v,l as y,n as b,o as x,r as S,s as C,u as w}from"./exams-tg9IA964.js";import{i as T,n as E,r as D,t as O}from"./outcome-DANrVaZ2.js";var k=[{id:`upcoming`,label:`Da sostenere`},{id:`backlog`,label:`Arretrato`},{id:`passed`,label:`Superato`}],A=[{id:`scheduled`,label:`Programmato`},{id:`passed`,label:`Superato`},{id:`failed`,label:`Non superato`},{id:`absent`,label:`Assente`},{id:`withdrawn`,label:`Ritirato`}],j=`#4f8cff`,M=26;function ee(){let e=new Date;return f(e.getFullYear(),e.getMonth(),e.getDate())}function N(e,t){let n=h(t,e);return n===0?`oggi`:n===1?`domani`:n>1?`tra ${n} g`:n===-1?`ieri`:`${Math.abs(n)} g fa`}function P(e){let[,t,n]=e.split(`-`).map(Number);return`${n} ${p[t-1].slice(0,3).toLowerCase()}`}function F(e,t=1){return e.toLocaleString(`it-IT`,{maximumFractionDigits:t})}function I(e){return`${F(e/60,e>=600?0:1)} h`}function L(e){let t=F(e*7);return t===`1`?`1 argomento a settimana`:`${t} argomenti a settimana`}function R(e){let t=Number(e.slice(8));return`entro ${t===8||t===11?`l’`:`il `}${P(e)}`}function z(e){return e.subjects?.color||j}async function B(e){e.innerHTML=`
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
  `;let t={error:``,openEdits:new Set,addOpen:!1,guesses:new Map};try{await V(t),$(e,t)}catch(t){e.querySelector(`#ex-status`).textContent=`Errore: `+t.message}}async function V(e){let[t,n,i,o,s,f]=await Promise.all([l(),c(),u(),r().catch(()=>[]),d().catch(()=>[]),a().catch(()=>[])]);Object.assign(e,{subjects:t,exams:n,items:i,sessions:o,reviews:s,annotations:f})}function H(e,t){return e.exams.filter(e=>e.status!==`passed`).map(n=>({exam:n,upcoming:S(n,t),situation:n.subject_id?y({...e,subjectId:n.subject_id,today:t}):null})).sort((e,t)=>(e.upcoming[0]?.exam_date||`9`).localeCompare(t.upcoming[0]?.exam_date||`9`))}function U(e){return e.exams.filter(e=>e.status===`passed`).map(e=>({grade:x(e.grade),cfu:b(e)}))}function W(e,t,n,r){let i=n.find(e=>e.upcoming.length),a=U(t),o=w(a),s=a.reduce((e,t)=>e+t.cfu,0),c=t.exams.reduce((e,t)=>e+b(t),0);e.querySelector(`#ex-status`).textContent=i?`Prossimo: ${i.exam.title}, ${P(i.upcoming[0].exam_date)}`:n.length?`Nessun appello in programma`:`Nessun esame da sostenere`;let l=e.querySelector(`#ex-stats`);l.hidden=!1,l.innerHTML=`
    ${i?`<span><strong>${h(r,i.upcoming[0].exam_date)}</strong> giorni al prossimo</span>`:``}
    <span><strong>${n.length}</strong> da sostenere</span>
    <span><strong>${F(s)}/${F(c)}</strong> CFU</span>
    <span><strong>${o?F(o,2):`—`}</strong> media</span>
  `}function G(t,n){let r=t.filter(e=>e.upcoming.length);if(!r.length)return``;let i=r.flatMap(e=>e.upcoming.map(e=>e.exam_date)).sort().at(-1),a=Math.max(14,Math.ceil(h(n,i)*1.06)),o=e=>h(n,e)/a*100,s=[],[c,l]=n.split(`-`).map(Number);for(let e=1;;e++){let t=new Date(c,l-1+e,1),r=f(t.getFullYear(),t.getMonth(),1);if(h(n,r)>a)break;s.push({iso:r,label:p[t.getMonth()]})}let u=r.filter(e=>e.situation?.remaining).map(e=>({date:e.upcoming[0].exam_date,remaining:e.situation.remaining})),d=u.length>1?v(u,n):0;return`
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
        ${r.map(({exam:t,upcoming:r})=>`
          <div class="ex-lane" style="--c:${e(z(t))}">
            <span class="ex-lane-name" title="${e(t.title)}">${e(t.title)}</span>
            <div class="ex-track">
              ${s.map(e=>`<b style="left:${o(e.iso)}%"></b>`).join(``)}
              <i class="ex-run" style="width:${o(r[0].exam_date)}%"></i>
              ${r.map((t,r)=>`
                <span class="ex-dot${r?` later`:``}" style="left:${o(t.exam_date)}%" title="${e(`${t.label} · ${P(t.exam_date)} · ${N(t.exam_date,n)}`)}">
                  <em>${P(t.exam_date)}</em>
                </span>`).join(``)}
            </div>
          </div>`).join(``)}
      </div>
    </section>
  `}function K(t,n){let r=_(t);return`
    <details class="rev-more ex-edit" data-edit="${t.id}" ${n.openEdits.has(t.id)?`open`:``}>
      <summary>Modifica esame e appelli</summary>
      <div class="ex-edit-body">
        <div class="ex-fields">
          <select data-exam-status="${t.id}" aria-label="Stato esame">
            ${k.map(e=>`<option value="${e.id}" ${e.id===t.status?`selected`:``}>${e.label}</option>`).join(``)}
          </select>
          <input type="text" data-exam-field="grade" data-id="${t.id}" value="${e(t.grade||``)}" placeholder="Voto (es. 28, 30L)" aria-label="Voto" />
          <input type="text" class="ex-wide" data-exam-field="notes" data-id="${t.id}" value="${e(t.notes||``)}" placeholder="Note (docente, modalità…)" aria-label="Note" />
        </div>
        ${r.map(n=>`
          <div class="ex-appt-edit">
            <span><strong>${e(n.label)}</strong> <span class="muted">${P(n.exam_date)} ${n.exam_date.slice(0,4)}</span></span>
            <select data-appt-outcome="${n.id}" data-exam-id="${t.id}" aria-label="Esito appello">
              ${A.map(e=>`<option value="${e.id}" ${e.id===n.outcome?`selected`:``}>${e.label}</option>`).join(``)}
            </select>
            <button type="button" class="ghost" data-appt-del="${n.id}" aria-label="Elimina appello">✕</button>
          </div>`).join(``)}
        <form class="ex-fields" data-add-appt="${t.id}">
          <input name="label" value="${r.length+1}° appello" aria-label="Etichetta appello" required />
          <input name="exam_date" type="date" aria-label="Data appello" required />
          <input name="exam_time" type="time" aria-label="Ora appello" />
          <input name="location" placeholder="Aula" aria-label="Luogo appello" />
          <button type="submit">Aggiungi appello</button>
        </form>
        <button type="button" class="ghost ex-delete" data-exam-del="${t.id}">Elimina esame</button>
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
  `}function J({exam:t,upcoming:n,situation:r},i,a){let o=n[0],s=o?h(a,o.exam_date):null,c=b(t),l=o&&r?C(r,g(r.remaining,o.exam_date,a)):null,u=r?[r.minutes?`<a href="#statistiche" class="badge">${I(r.minutes)} studiate</a>`:``,r.lateReviews?`<a href="#ripassi" class="badge badge-late">${r.lateReviews} ${r.lateReviews===1?`ripasso`:`ripassi`} in ritardo</a>`:``,r.doubts?`<a href="#annotazioni" class="badge">${r.doubts} ${r.doubts===1?`dubbio aperto`:`dubbi aperti`}</a>`:``].join(``):``;return`
    <article class="card ex-card" id="exam-${t.id}" style="--c:${e(z(t))}">
      <div class="ex-count">
        ${o?`<strong>${s===0?`Oggi`:s}</strong>${s?`<span>${s===1?`giorno`:`giorni`}</span>`:``}`:`<span>Nessun appello</span>`}
      </div>
      <div class="ex-main">
        <div class="ex-head">
          <h3>${e(t.title)}</h3>
          ${c?`<span class="muted">${F(c)} CFU</span>`:``}
          ${t.status===`backlog`?`<span class="badge badge-late">Arretrato</span>`:``}
          ${l?`<span class="badge ex-verdict ${l.id}">${l.label}</span>`:``}
        </div>
        ${q(t,r,o,a)}
        ${n.length?`<div class="ex-appts">
                ${n.map(t=>{let n=r?.remaining?g(r.remaining,t.exam_date,a):null,i=[t.exam_time?.slice(0,5),t.location].filter(Boolean).join(` · `);return`
                      <div class="ex-appt">
                        <strong>${P(t.exam_date)}</strong>
                        <span>${e(t.label)}${i?` · ${e(i)}`:``}</span>
                        <small class="muted">${N(t.exam_date,a)}${n?` · ${L(n.perDay)}`:``}</small>
                      </div>`}).join(``)}
              </div>`:``}
        ${t.notes?`<p class="muted ex-desc">${e(t.notes)}</p>`:``}
        <div class="ex-links">
          ${u}
          ${t.subject_id?`<a href="#programma/${t.subject_id}" class="home-ov-link">Programma ›</a>`:``}
          <a href="#sessioni" class="home-ov-link">Studia ›</a>
        </div>
        ${K(t,i)}
      </div>
    </article>
  `}function Y(e){return e.exams.filter(e=>e.status!==`passed`&&b(e)>0)}function X(e){return w([...U(e),...Y(e).map(t=>({grade:e.guesses.get(t.id)??M,cfu:b(t)}))])}function Z(e){let t=X(e),n=w(U(e));return`
    <div><strong>${F(t,2)}</strong><span class="muted">media prevista${n?` (ora ${F(n,2)})`:``}</span></div>
    <div><strong>${F(t/30*110,1)}</strong><span class="muted">in centodecimi</span></div>
  `}function Q(t){let n=Y(t);return n.length?`
    <section class="card">
      <h2>Simulatore della media</h2>
      <p class="muted ex-desc">Prova i voti che speri di prendere: gli esami con più CFU pesano di più. Non viene salvato nulla.</p>
      <div class="ex-sim-result" id="ex-sim-result">${Z(t)}</div>
      ${n.map(n=>{let r=t.guesses.get(n.id)??M;return`
            <label class="ex-sim-row" style="--c:${e(z(n))}">
              <span title="${e(n.title)}">${e(n.title)}</span>
              <input type="range" min="18" max="30" step="1" value="${r}" data-guess="${n.id}" />
              <output>${r}</output>
            </label>`}).join(``)}
    </section>
  `:``}function te(t){let n=t.exams.filter(e=>e.status===`passed`).sort((e,t)=>(t.passed_on||``).localeCompare(e.passed_on||``));return n.length?`
    <section class="card">
      <h2>Superati (${n.length})</h2>
      <div class="rev-list">
        ${n.map(n=>`
          <div class="ex-passed" style="--c:${e(z(n))}">
            <div class="ex-passed-head">
              <div class="rev-info">
                <strong>${e(n.title)}</strong>
                <span class="muted">${[b(n)?`${F(b(n))} CFU`:``,n.passed_on?`${P(n.passed_on)} ${n.passed_on.slice(0,4)}`:``].filter(Boolean).join(` · `)}</span>
              </div>
              <strong class="ex-grade">${e(n.grade||`—`)}</strong>
            </div>
            ${K(n,t)}
          </div>`).join(``)}
      </div>
    </section>
  `:``}function ne(t){let n=new Set(t.exams.map(e=>e.subject_id)),r=t.subjects.filter(e=>!n.has(e.id)),i=t.subjects.filter(e=>n.has(e.id)),a=t=>`<option value="${t.id}" data-name="${e(t.name)}" data-cfu="${t.cfu??``}">${e(t.name)}</option>`;return`
    <section class="card">
      <details class="rev-more ex-new" ${t.addOpen||!t.exams.length?`open`:``}>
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
  `}function $(t,n){let r=ee(),i=H(n,r),a=t.querySelector(`#ex-body`);W(t,n,i,r),a.innerHTML=`
    ${n.error?`<p class="muted tt-err">${e(n.error)}</p>`:``}
    ${D(n.exams,r).map(e=>E(e)).join(``)}
    ${G(i,r)}
    <div class="bento-main-split">
      <div class="bento-col">
        ${i.length?i.map(e=>J(e,n,r)).join(``):`<section class="card"><p class="muted ex-desc">Nessun esame da sostenere. Aggiungine uno qui accanto.</p></section>`}
      </div>
      <div class="bento-col">
        ${Q(n)}
        ${te(n)}
        ${ne(n)}
      </div>
    </div>
  `,re(t,a,n)}function re(e,r,a){let c=async t=>{try{await t(),await V(a),a.error=``}catch(e){a.error=`Errore: `+e.message}$(e,a)};O(r,a.exams,c),r.querySelectorAll(`[data-edit]`).forEach(e=>e.addEventListener(`toggle`,()=>{e.open?a.openEdits.add(e.dataset.edit):a.openEdits.delete(e.dataset.edit)})),r.querySelectorAll(`[data-guess]`).forEach(e=>e.addEventListener(`input`,()=>{a.guesses.set(e.dataset.guess,Number(e.value)),e.nextElementSibling.textContent=e.value,r.querySelector(`#ex-sim-result`).innerHTML=Z(a)})),r.querySelectorAll(`[data-exam-status]`).forEach(e=>e.addEventListener(`change`,()=>c(()=>n(e.dataset.examStatus,{status:e.value})))),r.querySelectorAll(`[data-exam-field]`).forEach(e=>e.addEventListener(`change`,()=>c(()=>n(e.dataset.id,{[e.dataset.examField]:e.value.trim()||null})))),r.querySelectorAll(`[data-exam-del]`).forEach(e=>e.addEventListener(`click`,async()=>{await m(`Eliminare questo esame e tutti i suoi appelli?`)&&c(()=>t(e.dataset.examDel))})),r.querySelectorAll(`[data-appt-outcome]`).forEach(e=>e.addEventListener(`change`,()=>c(()=>{let t=a.exams.find(t=>t.id===e.dataset.examId),n=t.exam_appointments.find(t=>t.id===e.dataset.apptOutcome);return T({exam:t,appt:n,outcome:e.value})}))),r.querySelectorAll(`[data-appt-del]`).forEach(e=>e.addEventListener(`click`,async()=>{await m(`Eliminare questo appello?`)&&c(()=>o(e.dataset.apptDel))})),r.querySelectorAll(`[data-add-appt]`).forEach(e=>e.addEventListener(`submit`,t=>{t.preventDefault(),e.querySelector(`button`).disabled=!0,c(()=>s(e.dataset.addAppt,{label:e.label.value.trim()||`Appello`,exam_date:e.exam_date.value,exam_time:e.exam_time.value||null,location:e.location.value.trim()||null}))}));let l=r.querySelector(`#exam-form`);l.closest(`details`).addEventListener(`toggle`,e=>{a.addOpen=e.target.open}),l.subject_id.addEventListener(`change`,()=>{let e=l.subject_id.selectedOptions[0];e?.value&&((!l.title.value.trim()||l.title.dataset.auto)&&(l.title.value=e.dataset.name,l.title.dataset.auto=`1`),(!l.cfu.value||l.cfu.dataset.auto)&&(l.cfu.value=e.dataset.cfu,l.cfu.dataset.auto=`1`))}),l.title.addEventListener(`input`,()=>delete l.title.dataset.auto),l.cfu.addEventListener(`input`,()=>delete l.cfu.dataset.auto),l.addEventListener(`submit`,e=>{e.preventDefault();let t={subject_id:l.subject_id.value||null,title:l.title.value.trim(),cfu:l.cfu.value?Number(l.cfu.value):null,status:l.status.value,notes:l.notes.value.trim()||null},n=[l.first_date.value,l.second_date.value].filter(Boolean);l.querySelector(`button`).disabled=!0,c(async()=>{let e=await i(t);for(let[t,r]of n.entries())await s(e.id,{label:`${t+1}° appello`,exam_date:r});a.addOpen=!1})})}export{B as renderExams};