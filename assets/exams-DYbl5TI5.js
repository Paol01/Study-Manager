import{K as e,T as t,Y as n,bt as r,ct as i,et as a,o,ot as s,q as c,s as l,w as u,yt as d}from"./database-aoIXfjfV.js";import{r as f,t as p}from"./dates-B9klx9LO.js";import{r as m}from"./reviews-DeyDskse.js";import{a as h,c as g,i as _,l as v,n as y,o as b,r as x,s as S,t as ee,u as C}from"./exams-CVrH5lcD.js";import{t as w}from"./index-DzED_M2S.js";var T=[{id:`upcoming`,label:`Da sostenere`},{id:`backlog`,label:`Arretrato`},{id:`passed`,label:`Superato`}],E=[{id:`scheduled`,label:`Programmato`},{id:`passed`,label:`Superato`},{id:`failed`,label:`Non superato`},{id:`absent`,label:`Assente`},{id:`withdrawn`,label:`Ritirato`}],D=`#4f8cff`,O=26;function k(){let e=new Date;return f(e.getFullYear(),e.getMonth(),e.getDate())}function A(e,t){let n=m(t,e);return n===0?`oggi`:n===1?`domani`:n>1?`tra ${n} g`:n===-1?`ieri`:`${Math.abs(n)} g fa`}function j(e){let[,t,n]=e.split(`-`).map(Number);return`${n} ${p[t-1].slice(0,3).toLowerCase()}`}function M(e,t=1){return e.toLocaleString(`it-IT`,{maximumFractionDigits:t})}function N(e){return`${M(e/60,e>=600?0:1)} h`}function P(e){let t=M(e*7);return t===`1`?`1 argomento a settimana`:`${t} argomenti a settimana`}function F(e){let t=Number(e.slice(8));return`entro ${t===8||t===11?`l’`:`il `}${j(e)}`}function I(e){return e.subjects?.color||D}async function L(e){e.innerHTML=`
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
  `;let t={error:``,openEdits:new Set,addOpen:!1,guesses:new Map};try{await R(t),$(e,t)}catch(t){e.querySelector(`#ex-status`).textContent=`Errore: `+t.message}}async function R(t){let[r,o,l,u,d,f]=await Promise.all([c(),a(),e(),i().catch(()=>[]),s().catch(()=>[]),n().catch(()=>[])]);Object.assign(t,{subjects:r,exams:o,items:l,sessions:u,reviews:d,annotations:f})}function z(e,t){return e.exams.filter(e=>e.status!==`passed`).map(n=>({exam:n,upcoming:x(n,t),situation:n.subject_id?v({...e,subjectId:n.subject_id,today:t}):null})).sort((e,t)=>(e.upcoming[0]?.exam_date||`9`).localeCompare(t.upcoming[0]?.exam_date||`9`))}function B(e){return e.exams.filter(e=>e.status===`passed`).map(e=>({grade:b(e.grade),cfu:y(e)}))}function V(e,t,n,r){let i=n.find(e=>e.upcoming.length),a=B(t),o=C(a),s=a.reduce((e,t)=>e+t.cfu,0),c=t.exams.reduce((e,t)=>e+y(t),0);e.querySelector(`#ex-status`).textContent=i?`Prossimo: ${i.exam.title}, ${j(i.upcoming[0].exam_date)}`:n.length?`Nessun appello in programma`:`Nessun esame da sostenere`;let l=e.querySelector(`#ex-stats`);l.hidden=!1,l.innerHTML=`
    ${i?`<span><strong>${m(r,i.upcoming[0].exam_date)}</strong> giorni al prossimo</span>`:``}
    <span><strong>${n.length}</strong> da sostenere</span>
    <span><strong>${M(s)}/${M(c)}</strong> CFU</span>
    <span><strong>${o?M(o,2):`—`}</strong> media</span>
  `}function H(e,t){let n=e.filter(e=>e.upcoming.length);if(!n.length)return``;let r=n.flatMap(e=>e.upcoming.map(e=>e.exam_date)).sort().at(-1),i=Math.max(14,Math.ceil(m(t,r)*1.06)),a=e=>m(t,e)/i*100,o=[],[s,c]=t.split(`-`).map(Number);for(let e=1;;e++){let n=new Date(s,c-1+e,1),r=f(n.getFullYear(),n.getMonth(),1);if(m(t,r)>i)break;o.push({iso:r,label:p[n.getMonth()]})}let l=n.filter(e=>e.situation?.remaining).map(e=>({date:e.upcoming[0].exam_date,remaining:e.situation.remaining})),u=l.length>1?_(l,t):0;return`
    <section class="card ex-timeline-card">
      <h2>Calendario degli appelli</h2>
      ${u?`<p class="muted ex-desc">Per finire tutti i programmi in tempo per i primi appelli il ritmo complessivo è di circa <strong>${P(u)}</strong>. Un argomento in corso conta per metà.</p>`:``}
      <div class="ex-timeline">
        <div class="ex-lane ex-lane-axis" aria-hidden="true">
          <span></span>
          <div class="ex-track">
            <small style="left:0">Oggi</small>
            ${o.filter(e=>a(e.iso)>6).map(e=>`<small style="left:${a(e.iso)}%">${e.label}</small>`).join(``)}
          </div>
        </div>
        ${n.map(({exam:e,upcoming:n})=>`
          <div class="ex-lane" style="--c:${w(I(e))}">
            <span class="ex-lane-name" title="${w(e.title)}">${w(e.title)}</span>
            <div class="ex-track">
              ${o.map(e=>`<b style="left:${a(e.iso)}%"></b>`).join(``)}
              <i class="ex-run" style="width:${a(n[0].exam_date)}%"></i>
              ${n.map((e,n)=>`
                <span class="ex-dot${n?` later`:``}" style="left:${a(e.exam_date)}%" title="${w(`${e.label} · ${j(e.exam_date)} · ${A(e.exam_date,t)}`)}">
                  <em>${j(e.exam_date)}</em>
                </span>`).join(``)}
            </div>
          </div>`).join(``)}
      </div>
    </section>
  `}function U(e,t){return e.exams.flatMap(e=>ee(e,t).map(t=>({exam:e,appt:t}))).map(({exam:e,appt:t})=>`
      <form class="card ex-confirm" data-confirm="${t.id}" data-exam-id="${e.id}">
        <div>
          <strong>Com’è andato ${w(e.title)}?</strong>
          <span class="muted">${w(t.label)} del ${j(t.exam_date)}</span>
        </div>
        <div class="ex-confirm-actions">
          <input name="grade" placeholder="Voto (es. 28, 30L)" aria-label="Voto" />
          <button type="submit">Superato</button>
          <button type="button" class="ghost" data-outcome="failed">Non superato</button>
          <button type="button" class="ghost" data-outcome="absent">Assente</button>
        </div>
      </form>`).join(``)}function W(e,t){let n=g(e);return`
    <details class="rev-more ex-edit" data-edit="${e.id}" ${t.openEdits.has(e.id)?`open`:``}>
      <summary>Modifica esame e appelli</summary>
      <div class="ex-edit-body">
        <div class="ex-fields">
          <select data-exam-status="${e.id}" aria-label="Stato esame">
            ${T.map(t=>`<option value="${t.id}" ${t.id===e.status?`selected`:``}>${t.label}</option>`).join(``)}
          </select>
          <input type="text" data-exam-field="grade" data-id="${e.id}" value="${w(e.grade||``)}" placeholder="Voto (es. 28, 30L)" aria-label="Voto" />
          <input type="text" class="ex-wide" data-exam-field="notes" data-id="${e.id}" value="${w(e.notes||``)}" placeholder="Note (docente, modalità…)" aria-label="Note" />
        </div>
        ${n.map(t=>`
          <div class="ex-appt-edit">
            <span><strong>${w(t.label)}</strong> <span class="muted">${j(t.exam_date)} ${t.exam_date.slice(0,4)}</span></span>
            <select data-appt-outcome="${t.id}" data-exam-id="${e.id}" data-appt-date="${t.exam_date}" aria-label="Esito appello">
              ${E.map(e=>`<option value="${e.id}" ${e.id===t.outcome?`selected`:``}>${e.label}</option>`).join(``)}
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
  `}function G(e,t,n,r){if(!t)return`<p class="muted ex-desc">Collega una materia per vedere a che punto è la preparazione.</p>`;if(!t.total)return`<p class="muted ex-desc">Inserisci gli argomenti nel <a href="#programma/${e.subject_id}">Programma</a> per vedere se sei in tempo.</p>`;let i=n?h(t.remaining,n.exam_date,r):null,a=t.recentMinutes?`Negli ultimi 14 giorni: ${t.recentPace?P(t.recentPace):`nessun argomento collegato alle sessioni`}, ${N(t.recentMinutes)} di studio.`:`Negli ultimi 14 giorni non hai registrato sessioni.`;return`
    <div class="ex-progress">
      <div class="pb"><i style="width:${t.progress}%"></i></div>
      <strong>${t.progress}%</strong>
    </div>
    <p class="muted ex-desc">
      ${t.done} di ${t.total} argomenti completati${t.started?`, ${t.started} in corso`:``}.
    </p>
    ${i&&t.remaining?`<div class="ex-pace">
            <p>Ritmo necessario: <strong>${P(i.perDay)}</strong>, per finire ${F(i.finishBy)} e lasciare ${i.buffer===1?`un giorno`:`${i.buffer} giorni`} al ripasso.</p>
            <p class="muted">${a}</p>
          </div>`:``}
  `}function K({exam:e,upcoming:t,situation:n},r,i){let a=t[0],o=a?m(i,a.exam_date):null,s=y(e),c=a&&n?S(n,h(n.remaining,a.exam_date,i)):null,l=n?[n.minutes?`<a href="#statistiche" class="badge">${N(n.minutes)} studiate</a>`:``,n.lateReviews?`<a href="#ripassi" class="badge badge-late">${n.lateReviews} ${n.lateReviews===1?`ripasso`:`ripassi`} in ritardo</a>`:``,n.doubts?`<a href="#annotazioni" class="badge">${n.doubts} ${n.doubts===1?`dubbio aperto`:`dubbi aperti`}</a>`:``].join(``):``;return`
    <article class="card ex-card" id="exam-${e.id}" style="--c:${w(I(e))}">
      <div class="ex-count">
        ${a?`<strong>${o===0?`Oggi`:o}</strong>${o?`<span>${o===1?`giorno`:`giorni`}</span>`:``}`:`<span>Nessun appello</span>`}
      </div>
      <div class="ex-main">
        <div class="ex-head">
          <h3>${w(e.title)}</h3>
          ${s?`<span class="muted">${M(s)} CFU</span>`:``}
          ${e.status===`backlog`?`<span class="badge badge-late">Arretrato</span>`:``}
          ${c?`<span class="badge ex-verdict ${c.id}">${c.label}</span>`:``}
        </div>
        ${G(e,n,a,i)}
        ${t.length?`<div class="ex-appts">
                ${t.map(e=>{let t=n?.remaining?h(n.remaining,e.exam_date,i):null,r=[e.exam_time?.slice(0,5),e.location].filter(Boolean).join(` · `);return`
                      <div class="ex-appt">
                        <strong>${j(e.exam_date)}</strong>
                        <span>${w(e.label)}${r?` · ${w(r)}`:``}</span>
                        <small class="muted">${A(e.exam_date,i)}${t?` · ${P(t.perDay)}`:``}</small>
                      </div>`}).join(``)}
              </div>`:``}
        ${e.notes?`<p class="muted ex-desc">${w(e.notes)}</p>`:``}
        <div class="ex-links">
          ${l}
          ${e.subject_id?`<a href="#programma/${e.subject_id}" class="home-ov-link">Programma ›</a>`:``}
          <a href="#sessioni" class="home-ov-link">Studia ›</a>
        </div>
        ${W(e,r)}
      </div>
    </article>
  `}function q(e){return e.exams.filter(e=>e.status!==`passed`&&y(e)>0)}function J(e){return C([...B(e),...q(e).map(t=>({grade:e.guesses.get(t.id)??O,cfu:y(t)}))])}function Y(e){let t=J(e),n=C(B(e));return`
    <div><strong>${M(t,2)}</strong><span class="muted">media prevista${n?` (ora ${M(n,2)})`:``}</span></div>
    <div><strong>${M(t/30*110,1)}</strong><span class="muted">in centodecimi</span></div>
  `}function X(e){let t=q(e);return t.length?`
    <section class="card">
      <h2>Simulatore della media</h2>
      <p class="muted ex-desc">Prova i voti che speri di prendere: gli esami con più CFU pesano di più. Non viene salvato nulla.</p>
      <div class="ex-sim-result" id="ex-sim-result">${Y(e)}</div>
      ${t.map(t=>{let n=e.guesses.get(t.id)??O;return`
            <label class="ex-sim-row" style="--c:${w(I(t))}">
              <span title="${w(t.title)}">${w(t.title)}</span>
              <input type="range" min="18" max="30" step="1" value="${n}" data-guess="${t.id}" />
              <output>${n}</output>
            </label>`}).join(``)}
    </section>
  `:``}function Z(e){let t=e.exams.filter(e=>e.status===`passed`).sort((e,t)=>(t.passed_on||``).localeCompare(e.passed_on||``));return t.length?`
    <section class="card">
      <h2>Superati (${t.length})</h2>
      <div class="rev-list">
        ${t.map(t=>`
          <div class="ex-passed" style="--c:${w(I(t))}">
            <div class="ex-passed-head">
              <div class="rev-info">
                <strong>${w(t.title)}</strong>
                <span class="muted">${[y(t)?`${M(y(t))} CFU`:``,t.passed_on?`${j(t.passed_on)} ${t.passed_on.slice(0,4)}`:``].filter(Boolean).join(` · `)}</span>
              </div>
              <strong class="ex-grade">${w(t.grade||`—`)}</strong>
            </div>
            ${W(t,e)}
          </div>`).join(``)}
      </div>
    </section>
  `:``}function Q(e){let t=new Set(e.exams.map(e=>e.subject_id)),n=e.subjects.filter(e=>!t.has(e.id)),r=e.subjects.filter(e=>t.has(e.id)),i=e=>`<option value="${e.id}" data-name="${w(e.name)}" data-cfu="${e.cfu??``}">${w(e.name)}</option>`;return`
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
            ${T.map(e=>`<option value="${e.id}">${e.label}</option>`).join(``)}
          </select>
          <label class="ex-date-field"><span class="muted">1° appello</span><input name="first_date" type="date" /></label>
          <label class="ex-date-field"><span class="muted">2° appello</span><input name="second_date" type="date" /></label>
          <input name="notes" class="ex-wide" placeholder="Note (facoltative)" aria-label="Note" />
          <button type="submit" class="ex-wide">Aggiungi esame</button>
        </form>
      </details>
    </section>
  `}function $(e,t){let n=k(),r=z(t,n),i=e.querySelector(`#ex-body`);V(e,t,r,n),i.innerHTML=`
    ${t.error?`<p class="muted tt-err">${w(t.error)}</p>`:``}
    ${U(t,n)}
    ${H(r,n)}
    <div class="bento-main-split">
      <div class="bento-col">
        ${r.length?r.map(e=>K(e,t,n)).join(``):`<section class="card"><p class="muted ex-desc">Nessun esame da sostenere. Aggiungine uno qui accanto.</p></section>`}
      </div>
      <div class="bento-col">
        ${X(t)}
        ${Z(t)}
        ${Q(t)}
      </div>
    </div>
  `,te(e,i,t)}function te(e,n,i){let a=async t=>{try{await t(),await R(i),i.error=``}catch(e){i.error=`Errore: `+e.message}$(e,i)},s=async(e,t,n,i,a)=>{await r(t,{outcome:i}),i===`passed`&&await d(e,{status:`passed`,passed_on:n,...a===void 0?{}:{grade:a}})};n.querySelectorAll(`[data-confirm]`).forEach(e=>{let{confirm:t,examId:n}=e.dataset,r=i.exams.find(e=>e.id===n).exam_appointments.find(e=>e.id===t);e.addEventListener(`submit`,i=>{i.preventDefault();let o=e.grade.value.trim()||null;a(()=>s(n,t,r.exam_date,`passed`,o))}),e.querySelectorAll(`[data-outcome]`).forEach(e=>e.addEventListener(`click`,()=>a(()=>s(n,t,r.exam_date,e.dataset.outcome))))}),n.querySelectorAll(`[data-edit]`).forEach(e=>e.addEventListener(`toggle`,()=>{e.open?i.openEdits.add(e.dataset.edit):i.openEdits.delete(e.dataset.edit)})),n.querySelectorAll(`[data-guess]`).forEach(e=>e.addEventListener(`input`,()=>{i.guesses.set(e.dataset.guess,Number(e.value)),e.nextElementSibling.textContent=e.value,n.querySelector(`#ex-sim-result`).innerHTML=Y(i)})),n.querySelectorAll(`[data-exam-status]`).forEach(e=>e.addEventListener(`change`,()=>a(()=>d(e.dataset.examStatus,{status:e.value})))),n.querySelectorAll(`[data-exam-field]`).forEach(e=>e.addEventListener(`change`,()=>a(()=>d(e.dataset.id,{[e.dataset.examField]:e.value.trim()||null})))),n.querySelectorAll(`[data-exam-del]`).forEach(e=>e.addEventListener(`click`,()=>{confirm(`Eliminare questo esame e tutti i suoi appelli?`)&&a(()=>u(e.dataset.examDel))})),n.querySelectorAll(`[data-appt-outcome]`).forEach(e=>e.addEventListener(`change`,()=>a(()=>s(e.dataset.examId,e.dataset.apptOutcome,e.dataset.apptDate,e.value)))),n.querySelectorAll(`[data-appt-del]`).forEach(e=>e.addEventListener(`click`,()=>{confirm(`Eliminare questo appello?`)&&a(()=>t(e.dataset.apptDel))})),n.querySelectorAll(`[data-add-appt]`).forEach(e=>e.addEventListener(`submit`,t=>{t.preventDefault(),e.querySelector(`button`).disabled=!0,a(()=>l(e.dataset.addAppt,{label:e.label.value.trim()||`Appello`,exam_date:e.exam_date.value,exam_time:e.exam_time.value||null,location:e.location.value.trim()||null}))}));let c=n.querySelector(`#exam-form`);c.closest(`details`).addEventListener(`toggle`,e=>{i.addOpen=e.target.open}),c.subject_id.addEventListener(`change`,()=>{let e=c.subject_id.selectedOptions[0];e?.value&&((!c.title.value.trim()||c.title.dataset.auto)&&(c.title.value=e.dataset.name,c.title.dataset.auto=`1`),(!c.cfu.value||c.cfu.dataset.auto)&&(c.cfu.value=e.dataset.cfu,c.cfu.dataset.auto=`1`))}),c.title.addEventListener(`input`,()=>delete c.title.dataset.auto),c.cfu.addEventListener(`input`,()=>delete c.cfu.dataset.auto),c.addEventListener(`submit`,e=>{e.preventDefault();let t={subject_id:c.subject_id.value||null,title:c.title.value.trim(),cfu:c.cfu.value?Number(c.cfu.value):null,status:c.status.value,notes:c.notes.value.trim()||null},n=[c.first_date.value,c.second_date.value].filter(Boolean);c.querySelector(`button`).disabled=!0,a(async()=>{let e=await o(t);for(let[t,r]of n.entries())await l(e.id,{label:`${t+1}° appello`,exam_date:r});i.addOpen=!1})})}export{L as renderExams};