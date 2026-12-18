import{K as e,T as t,Y as n,bt as r,ct as i,et as a,o,ot as s,q as c,s as l,w as u,yt as d}from"./database-DBJVpoux.js";import{a as f,r as p,t as m}from"./confirm-DQw7lQ_q.js";import{r as h}from"./reviews-zKXE92q3.js";import{a as g,c as _,i as v,l as ee,n as y,o as b,r as x,s as S,t as C,u as w}from"./exams-B_tCFobM.js";import{t as T}from"./index-BI8v5D_l.js";var E=[{id:`upcoming`,label:`Da sostenere`},{id:`backlog`,label:`Arretrato`},{id:`passed`,label:`Superato`}],D=[{id:`scheduled`,label:`Programmato`},{id:`passed`,label:`Superato`},{id:`failed`,label:`Non superato`},{id:`absent`,label:`Assente`},{id:`withdrawn`,label:`Ritirato`}],O=`#4f8cff`,k=26;function A(){let e=new Date;return f(e.getFullYear(),e.getMonth(),e.getDate())}function j(e,t){let n=h(t,e);return n===0?`oggi`:n===1?`domani`:n>1?`tra ${n} g`:n===-1?`ieri`:`${Math.abs(n)} g fa`}function M(e){let[,t,n]=e.split(`-`).map(Number);return`${n} ${p[t-1].slice(0,3).toLowerCase()}`}function N(e,t=1){return e.toLocaleString(`it-IT`,{maximumFractionDigits:t})}function P(e){return`${N(e/60,e>=600?0:1)} h`}function F(e){let t=N(e*7);return t===`1`?`1 argomento a settimana`:`${t} argomenti a settimana`}function I(e){let t=Number(e.slice(8));return`entro ${t===8||t===11?`l’`:`il `}${M(e)}`}function L(e){return e.subjects?.color||O}async function R(e){e.innerHTML=`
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
  `;let t={error:``,openEdits:new Set,addOpen:!1,guesses:new Map};try{await z(t),$(e,t)}catch(t){e.querySelector(`#ex-status`).textContent=`Errore: `+t.message}}async function z(t){let[r,o,l,u,d,f]=await Promise.all([c(),a(),e(),i().catch(()=>[]),s().catch(()=>[]),n().catch(()=>[])]);Object.assign(t,{subjects:r,exams:o,items:l,sessions:u,reviews:d,annotations:f})}function B(e,t){return e.exams.filter(e=>e.status!==`passed`).map(n=>({exam:n,upcoming:x(n,t),situation:n.subject_id?ee({...e,subjectId:n.subject_id,today:t}):null})).sort((e,t)=>(e.upcoming[0]?.exam_date||`9`).localeCompare(t.upcoming[0]?.exam_date||`9`))}function V(e){return e.exams.filter(e=>e.status===`passed`).map(e=>({grade:b(e.grade),cfu:y(e)}))}function H(e,t,n,r){let i=n.find(e=>e.upcoming.length),a=V(t),o=w(a),s=a.reduce((e,t)=>e+t.cfu,0),c=t.exams.reduce((e,t)=>e+y(t),0);e.querySelector(`#ex-status`).textContent=i?`Prossimo: ${i.exam.title}, ${M(i.upcoming[0].exam_date)}`:n.length?`Nessun appello in programma`:`Nessun esame da sostenere`;let l=e.querySelector(`#ex-stats`);l.hidden=!1,l.innerHTML=`
    ${i?`<span><strong>${h(r,i.upcoming[0].exam_date)}</strong> giorni al prossimo</span>`:``}
    <span><strong>${n.length}</strong> da sostenere</span>
    <span><strong>${N(s)}/${N(c)}</strong> CFU</span>
    <span><strong>${o?N(o,2):`—`}</strong> media</span>
  `}function U(e,t){let n=e.filter(e=>e.upcoming.length);if(!n.length)return``;let r=n.flatMap(e=>e.upcoming.map(e=>e.exam_date)).sort().at(-1),i=Math.max(14,Math.ceil(h(t,r)*1.06)),a=e=>h(t,e)/i*100,o=[],[s,c]=t.split(`-`).map(Number);for(let e=1;;e++){let n=new Date(s,c-1+e,1),r=f(n.getFullYear(),n.getMonth(),1);if(h(t,r)>i)break;o.push({iso:r,label:p[n.getMonth()]})}let l=n.filter(e=>e.situation?.remaining).map(e=>({date:e.upcoming[0].exam_date,remaining:e.situation.remaining})),u=l.length>1?v(l,t):0;return`
    <section class="card ex-timeline-card">
      <h2>Calendario degli appelli</h2>
      ${u?`<p class="muted ex-desc">Per finire tutti i programmi in tempo per i primi appelli il ritmo complessivo è di circa <strong>${F(u)}</strong>. Un argomento in corso conta per metà.</p>`:``}
      <div class="ex-timeline">
        <div class="ex-lane ex-lane-axis" aria-hidden="true">
          <span></span>
          <div class="ex-track">
            <small style="left:0">Oggi</small>
            ${o.filter(e=>a(e.iso)>6).map(e=>`<small style="left:${a(e.iso)}%">${e.label}</small>`).join(``)}
          </div>
        </div>
        ${n.map(({exam:e,upcoming:n})=>`
          <div class="ex-lane" style="--c:${T(L(e))}">
            <span class="ex-lane-name" title="${T(e.title)}">${T(e.title)}</span>
            <div class="ex-track">
              ${o.map(e=>`<b style="left:${a(e.iso)}%"></b>`).join(``)}
              <i class="ex-run" style="width:${a(n[0].exam_date)}%"></i>
              ${n.map((e,n)=>`
                <span class="ex-dot${n?` later`:``}" style="left:${a(e.exam_date)}%" title="${T(`${e.label} · ${M(e.exam_date)} · ${j(e.exam_date,t)}`)}">
                  <em>${M(e.exam_date)}</em>
                </span>`).join(``)}
            </div>
          </div>`).join(``)}
      </div>
    </section>
  `}function W(e,t){return e.exams.flatMap(e=>C(e,t).map(t=>({exam:e,appt:t}))).map(({exam:e,appt:t})=>`
      <form class="card ex-confirm" data-confirm="${t.id}" data-exam-id="${e.id}">
        <div>
          <strong>Com’è andato ${T(e.title)}?</strong>
          <span class="muted">${T(t.label)} del ${M(t.exam_date)}</span>
        </div>
        <div class="ex-confirm-actions">
          <input name="grade" placeholder="Voto (es. 28, 30L)" aria-label="Voto" />
          <button type="submit">Superato</button>
          <button type="button" class="ghost" data-outcome="failed">Non superato</button>
          <button type="button" class="ghost" data-outcome="absent">Assente</button>
        </div>
      </form>`).join(``)}function G(e,t){let n=_(e);return`
    <details class="rev-more ex-edit" data-edit="${e.id}" ${t.openEdits.has(e.id)?`open`:``}>
      <summary>Modifica esame e appelli</summary>
      <div class="ex-edit-body">
        <div class="ex-fields">
          <select data-exam-status="${e.id}" aria-label="Stato esame">
            ${E.map(t=>`<option value="${t.id}" ${t.id===e.status?`selected`:``}>${t.label}</option>`).join(``)}
          </select>
          <input type="text" data-exam-field="grade" data-id="${e.id}" value="${T(e.grade||``)}" placeholder="Voto (es. 28, 30L)" aria-label="Voto" />
          <input type="text" class="ex-wide" data-exam-field="notes" data-id="${e.id}" value="${T(e.notes||``)}" placeholder="Note (docente, modalità…)" aria-label="Note" />
        </div>
        ${n.map(t=>`
          <div class="ex-appt-edit">
            <span><strong>${T(t.label)}</strong> <span class="muted">${M(t.exam_date)} ${t.exam_date.slice(0,4)}</span></span>
            <select data-appt-outcome="${t.id}" data-exam-id="${e.id}" data-appt-date="${t.exam_date}" aria-label="Esito appello">
              ${D.map(e=>`<option value="${e.id}" ${e.id===t.outcome?`selected`:``}>${e.label}</option>`).join(``)}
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
  `}function K(e,t,n,r){if(!t)return`<p class="muted ex-desc">Collega una materia per vedere a che punto è la preparazione.</p>`;if(!t.total)return`<p class="muted ex-desc">Inserisci gli argomenti nel <a href="#programma/${e.subject_id}">Programma</a> per vedere se sei in tempo.</p>`;let i=n?g(t.remaining,n.exam_date,r):null,a=t.recentMinutes?`Negli ultimi 14 giorni: ${t.recentPace?F(t.recentPace):`nessun argomento collegato alle sessioni`}, ${P(t.recentMinutes)} di studio.`:`Negli ultimi 14 giorni non hai registrato sessioni.`;return`
    <div class="ex-progress">
      <div class="pb"><i style="width:${t.progress}%"></i></div>
      <strong>${t.progress}%</strong>
    </div>
    <p class="muted ex-desc">
      ${t.done} di ${t.total} argomenti completati${t.started?`, ${t.started} in corso`:``}.
    </p>
    ${i&&t.remaining?`<div class="ex-pace">
            <p>Ritmo necessario: <strong>${F(i.perDay)}</strong>, per finire ${I(i.finishBy)} e lasciare ${i.buffer===1?`un giorno`:`${i.buffer} giorni`} al ripasso.</p>
            <p class="muted">${a}</p>
          </div>`:``}
  `}function q({exam:e,upcoming:t,situation:n},r,i){let a=t[0],o=a?h(i,a.exam_date):null,s=y(e),c=a&&n?S(n,g(n.remaining,a.exam_date,i)):null,l=n?[n.minutes?`<a href="#statistiche" class="badge">${P(n.minutes)} studiate</a>`:``,n.lateReviews?`<a href="#ripassi" class="badge badge-late">${n.lateReviews} ${n.lateReviews===1?`ripasso`:`ripassi`} in ritardo</a>`:``,n.doubts?`<a href="#annotazioni" class="badge">${n.doubts} ${n.doubts===1?`dubbio aperto`:`dubbi aperti`}</a>`:``].join(``):``;return`
    <article class="card ex-card" id="exam-${e.id}" style="--c:${T(L(e))}">
      <div class="ex-count">
        ${a?`<strong>${o===0?`Oggi`:o}</strong>${o?`<span>${o===1?`giorno`:`giorni`}</span>`:``}`:`<span>Nessun appello</span>`}
      </div>
      <div class="ex-main">
        <div class="ex-head">
          <h3>${T(e.title)}</h3>
          ${s?`<span class="muted">${N(s)} CFU</span>`:``}
          ${e.status===`backlog`?`<span class="badge badge-late">Arretrato</span>`:``}
          ${c?`<span class="badge ex-verdict ${c.id}">${c.label}</span>`:``}
        </div>
        ${K(e,n,a,i)}
        ${t.length?`<div class="ex-appts">
                ${t.map(e=>{let t=n?.remaining?g(n.remaining,e.exam_date,i):null,r=[e.exam_time?.slice(0,5),e.location].filter(Boolean).join(` · `);return`
                      <div class="ex-appt">
                        <strong>${M(e.exam_date)}</strong>
                        <span>${T(e.label)}${r?` · ${T(r)}`:``}</span>
                        <small class="muted">${j(e.exam_date,i)}${t?` · ${F(t.perDay)}`:``}</small>
                      </div>`}).join(``)}
              </div>`:``}
        ${e.notes?`<p class="muted ex-desc">${T(e.notes)}</p>`:``}
        <div class="ex-links">
          ${l}
          ${e.subject_id?`<a href="#programma/${e.subject_id}" class="home-ov-link">Programma ›</a>`:``}
          <a href="#sessioni" class="home-ov-link">Studia ›</a>
        </div>
        ${G(e,r)}
      </div>
    </article>
  `}function J(e){return e.exams.filter(e=>e.status!==`passed`&&y(e)>0)}function Y(e){return w([...V(e),...J(e).map(t=>({grade:e.guesses.get(t.id)??k,cfu:y(t)}))])}function X(e){let t=Y(e),n=w(V(e));return`
    <div><strong>${N(t,2)}</strong><span class="muted">media prevista${n?` (ora ${N(n,2)})`:``}</span></div>
    <div><strong>${N(t/30*110,1)}</strong><span class="muted">in centodecimi</span></div>
  `}function Z(e){let t=J(e);return t.length?`
    <section class="card">
      <h2>Simulatore della media</h2>
      <p class="muted ex-desc">Prova i voti che speri di prendere: gli esami con più CFU pesano di più. Non viene salvato nulla.</p>
      <div class="ex-sim-result" id="ex-sim-result">${X(e)}</div>
      ${t.map(t=>{let n=e.guesses.get(t.id)??k;return`
            <label class="ex-sim-row" style="--c:${T(L(t))}">
              <span title="${T(t.title)}">${T(t.title)}</span>
              <input type="range" min="18" max="30" step="1" value="${n}" data-guess="${t.id}" />
              <output>${n}</output>
            </label>`}).join(``)}
    </section>
  `:``}function Q(e){let t=e.exams.filter(e=>e.status===`passed`).sort((e,t)=>(t.passed_on||``).localeCompare(e.passed_on||``));return t.length?`
    <section class="card">
      <h2>Superati (${t.length})</h2>
      <div class="rev-list">
        ${t.map(t=>`
          <div class="ex-passed" style="--c:${T(L(t))}">
            <div class="ex-passed-head">
              <div class="rev-info">
                <strong>${T(t.title)}</strong>
                <span class="muted">${[y(t)?`${N(y(t))} CFU`:``,t.passed_on?`${M(t.passed_on)} ${t.passed_on.slice(0,4)}`:``].filter(Boolean).join(` · `)}</span>
              </div>
              <strong class="ex-grade">${T(t.grade||`—`)}</strong>
            </div>
            ${G(t,e)}
          </div>`).join(``)}
      </div>
    </section>
  `:``}function te(e){let t=new Set(e.exams.map(e=>e.subject_id)),n=e.subjects.filter(e=>!t.has(e.id)),r=e.subjects.filter(e=>t.has(e.id)),i=e=>`<option value="${e.id}" data-name="${T(e.name)}" data-cfu="${e.cfu??``}">${T(e.name)}</option>`;return`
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
            ${E.map(e=>`<option value="${e.id}">${e.label}</option>`).join(``)}
          </select>
          <label class="ex-date-field"><span class="muted">1° appello</span><input name="first_date" type="date" /></label>
          <label class="ex-date-field"><span class="muted">2° appello</span><input name="second_date" type="date" /></label>
          <input name="notes" class="ex-wide" placeholder="Note (facoltative)" aria-label="Note" />
          <button type="submit" class="ex-wide">Aggiungi esame</button>
        </form>
      </details>
    </section>
  `}function $(e,t){let n=A(),r=B(t,n),i=e.querySelector(`#ex-body`);H(e,t,r,n),i.innerHTML=`
    ${t.error?`<p class="muted tt-err">${T(t.error)}</p>`:``}
    ${W(t,n)}
    ${U(r,n)}
    <div class="bento-main-split">
      <div class="bento-col">
        ${r.length?r.map(e=>q(e,t,n)).join(``):`<section class="card"><p class="muted ex-desc">Nessun esame da sostenere. Aggiungine uno qui accanto.</p></section>`}
      </div>
      <div class="bento-col">
        ${Z(t)}
        ${Q(t)}
        ${te(t)}
      </div>
    </div>
  `,ne(e,i,t)}function ne(e,n,i){let a=async t=>{try{await t(),await z(i),i.error=``}catch(e){i.error=`Errore: `+e.message}$(e,i)},s=async(e,t,n,i,a)=>{await r(t,{outcome:i}),i===`passed`&&await d(e,{status:`passed`,passed_on:n,...a===void 0?{}:{grade:a}})};n.querySelectorAll(`[data-confirm]`).forEach(e=>{let{confirm:t,examId:n}=e.dataset,r=i.exams.find(e=>e.id===n).exam_appointments.find(e=>e.id===t);e.addEventListener(`submit`,i=>{i.preventDefault();let o=e.grade.value.trim()||null;a(()=>s(n,t,r.exam_date,`passed`,o))}),e.querySelectorAll(`[data-outcome]`).forEach(e=>e.addEventListener(`click`,()=>a(()=>s(n,t,r.exam_date,e.dataset.outcome))))}),n.querySelectorAll(`[data-edit]`).forEach(e=>e.addEventListener(`toggle`,()=>{e.open?i.openEdits.add(e.dataset.edit):i.openEdits.delete(e.dataset.edit)})),n.querySelectorAll(`[data-guess]`).forEach(e=>e.addEventListener(`input`,()=>{i.guesses.set(e.dataset.guess,Number(e.value)),e.nextElementSibling.textContent=e.value,n.querySelector(`#ex-sim-result`).innerHTML=X(i)})),n.querySelectorAll(`[data-exam-status]`).forEach(e=>e.addEventListener(`change`,()=>a(()=>d(e.dataset.examStatus,{status:e.value})))),n.querySelectorAll(`[data-exam-field]`).forEach(e=>e.addEventListener(`change`,()=>a(()=>d(e.dataset.id,{[e.dataset.examField]:e.value.trim()||null})))),n.querySelectorAll(`[data-exam-del]`).forEach(e=>e.addEventListener(`click`,async()=>{await m(`Eliminare questo esame e tutti i suoi appelli?`)&&a(()=>u(e.dataset.examDel))})),n.querySelectorAll(`[data-appt-outcome]`).forEach(e=>e.addEventListener(`change`,()=>a(()=>s(e.dataset.examId,e.dataset.apptOutcome,e.dataset.apptDate,e.value)))),n.querySelectorAll(`[data-appt-del]`).forEach(e=>e.addEventListener(`click`,async()=>{await m(`Eliminare questo appello?`)&&a(()=>t(e.dataset.apptDel))})),n.querySelectorAll(`[data-add-appt]`).forEach(e=>e.addEventListener(`submit`,t=>{t.preventDefault(),e.querySelector(`button`).disabled=!0,a(()=>l(e.dataset.addAppt,{label:e.label.value.trim()||`Appello`,exam_date:e.exam_date.value,exam_time:e.exam_time.value||null,location:e.location.value.trim()||null}))}));let c=n.querySelector(`#exam-form`);c.closest(`details`).addEventListener(`toggle`,e=>{i.addOpen=e.target.open}),c.subject_id.addEventListener(`change`,()=>{let e=c.subject_id.selectedOptions[0];e?.value&&((!c.title.value.trim()||c.title.dataset.auto)&&(c.title.value=e.dataset.name,c.title.dataset.auto=`1`),(!c.cfu.value||c.cfu.dataset.auto)&&(c.cfu.value=e.dataset.cfu,c.cfu.dataset.auto=`1`))}),c.title.addEventListener(`input`,()=>delete c.title.dataset.auto),c.cfu.addEventListener(`input`,()=>delete c.cfu.dataset.auto),c.addEventListener(`submit`,e=>{e.preventDefault();let t={subject_id:c.subject_id.value||null,title:c.title.value.trim(),cfu:c.cfu.value?Number(c.cfu.value):null,status:c.status.value,notes:c.notes.value.trim()||null},n=[c.first_date.value,c.second_date.value].filter(Boolean);c.querySelector(`button`).disabled=!0,a(async()=>{let e=await o(t);for(let[t,r]of n.entries())await l(e.id,{label:`${t+1}° appello`,exam_date:r});i.addOpen=!1})})}export{R as renderExams};