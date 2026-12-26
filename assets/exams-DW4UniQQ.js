import{A as e,Nt as t,Pt as n,Qt as r,bt as i,c as a,it as o,j as s,l as c,lt as l,nt as u,tt as d,vt as f}from"./index-CKdPMuTN.js";import{o as p,r as m,t as h}from"./confirm-B4rU0X55.js";import{r as g}from"./reviews-BPkVR0Vp.js";import{a as _,c as v,i as y,l as b,n as x,o as S,r as C,s as w,t as T,u as E}from"./exams-CtLAdo18.js";var D=[{id:`upcoming`,label:`Da sostenere`},{id:`backlog`,label:`Arretrato`},{id:`passed`,label:`Superato`}],ee=[{id:`scheduled`,label:`Programmato`},{id:`passed`,label:`Superato`},{id:`failed`,label:`Non superato`},{id:`absent`,label:`Assente`},{id:`withdrawn`,label:`Ritirato`}],O=`#4f8cff`,k=26;function A(){let e=new Date;return p(e.getFullYear(),e.getMonth(),e.getDate())}function j(e,t){let n=g(t,e);return n===0?`oggi`:n===1?`domani`:n>1?`tra ${n} g`:n===-1?`ieri`:`${Math.abs(n)} g fa`}function M(e){let[,t,n]=e.split(`-`).map(Number);return`${n} ${m[t-1].slice(0,3).toLowerCase()}`}function N(e,t=1){return e.toLocaleString(`it-IT`,{maximumFractionDigits:t})}function P(e){return`${N(e/60,e>=600?0:1)} h`}function F(e){let t=N(e*7);return t===`1`?`1 argomento a settimana`:`${t} argomenti a settimana`}function I(e){let t=Number(e.slice(8));return`entro ${t===8||t===11?`l’`:`il `}${M(e)}`}function L(e){return e.subjects?.color||O}async function R(e){e.innerHTML=`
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
  `;let t={error:``,openEdits:new Set,addOpen:!1,guesses:new Map};try{await z(t),$(e,t)}catch(t){e.querySelector(`#ex-status`).textContent=`Errore: `+t.message}}async function z(e){let[t,n,r,a,s,c]=await Promise.all([u(),l(),d(),i().catch(()=>[]),f().catch(()=>[]),o().catch(()=>[])]);Object.assign(e,{subjects:t,exams:n,items:r,sessions:a,reviews:s,annotations:c})}function B(e,t){return e.exams.filter(e=>e.status!==`passed`).map(n=>({exam:n,upcoming:C(n,t),situation:n.subject_id?b({...e,subjectId:n.subject_id,today:t}):null})).sort((e,t)=>(e.upcoming[0]?.exam_date||`9`).localeCompare(t.upcoming[0]?.exam_date||`9`))}function V(e){return e.exams.filter(e=>e.status===`passed`).map(e=>({grade:S(e.grade),cfu:x(e)}))}function H(e,t,n,r){let i=n.find(e=>e.upcoming.length),a=V(t),o=E(a),s=a.reduce((e,t)=>e+t.cfu,0),c=t.exams.reduce((e,t)=>e+x(t),0);e.querySelector(`#ex-status`).textContent=i?`Prossimo: ${i.exam.title}, ${M(i.upcoming[0].exam_date)}`:n.length?`Nessun appello in programma`:`Nessun esame da sostenere`;let l=e.querySelector(`#ex-stats`);l.hidden=!1,l.innerHTML=`
    ${i?`<span><strong>${g(r,i.upcoming[0].exam_date)}</strong> giorni al prossimo</span>`:``}
    <span><strong>${n.length}</strong> da sostenere</span>
    <span><strong>${N(s)}/${N(c)}</strong> CFU</span>
    <span><strong>${o?N(o,2):`—`}</strong> media</span>
  `}function U(e,t){let n=e.filter(e=>e.upcoming.length);if(!n.length)return``;let i=n.flatMap(e=>e.upcoming.map(e=>e.exam_date)).sort().at(-1),a=Math.max(14,Math.ceil(g(t,i)*1.06)),o=e=>g(t,e)/a*100,s=[],[c,l]=t.split(`-`).map(Number);for(let e=1;;e++){let n=new Date(c,l-1+e,1),r=p(n.getFullYear(),n.getMonth(),1);if(g(t,r)>a)break;s.push({iso:r,label:m[n.getMonth()]})}let u=n.filter(e=>e.situation?.remaining).map(e=>({date:e.upcoming[0].exam_date,remaining:e.situation.remaining})),d=u.length>1?y(u,t):0;return`
    <section class="card ex-timeline-card">
      <h2>Calendario degli appelli</h2>
      ${d?`<p class="muted ex-desc">Per finire tutti i programmi in tempo per i primi appelli il ritmo complessivo è di circa <strong>${F(d)}</strong>. Un argomento in corso conta per metà.</p>`:``}
      <div class="ex-timeline">
        <div class="ex-lane ex-lane-axis" aria-hidden="true">
          <span></span>
          <div class="ex-track">
            <small style="left:0">Oggi</small>
            ${s.filter(e=>o(e.iso)>6).map(e=>`<small style="left:${o(e.iso)}%">${e.label}</small>`).join(``)}
          </div>
        </div>
        ${n.map(({exam:e,upcoming:n})=>`
          <div class="ex-lane" style="--c:${r(L(e))}">
            <span class="ex-lane-name" title="${r(e.title)}">${r(e.title)}</span>
            <div class="ex-track">
              ${s.map(e=>`<b style="left:${o(e.iso)}%"></b>`).join(``)}
              <i class="ex-run" style="width:${o(n[0].exam_date)}%"></i>
              ${n.map((e,n)=>`
                <span class="ex-dot${n?` later`:``}" style="left:${o(e.exam_date)}%" title="${r(`${e.label} · ${M(e.exam_date)} · ${j(e.exam_date,t)}`)}">
                  <em>${M(e.exam_date)}</em>
                </span>`).join(``)}
            </div>
          </div>`).join(``)}
      </div>
    </section>
  `}function W(e,t){return e.exams.flatMap(e=>T(e,t).map(t=>({exam:e,appt:t}))).map(({exam:e,appt:t})=>`
      <form class="card ex-confirm" data-confirm="${t.id}" data-exam-id="${e.id}">
        <div>
          <strong>Com’è andato ${r(e.title)}?</strong>
          <span class="muted">${r(t.label)} del ${M(t.exam_date)}</span>
        </div>
        <div class="ex-confirm-actions">
          <input name="grade" placeholder="Voto (es. 28, 30L)" aria-label="Voto" />
          <button type="submit">Superato</button>
          <button type="button" class="ghost" data-outcome="failed">Non superato</button>
          <button type="button" class="ghost" data-outcome="absent">Assente</button>
        </div>
      </form>`).join(``)}function G(e,t){let n=v(e);return`
    <details class="rev-more ex-edit" data-edit="${e.id}" ${t.openEdits.has(e.id)?`open`:``}>
      <summary>Modifica esame e appelli</summary>
      <div class="ex-edit-body">
        <div class="ex-fields">
          <select data-exam-status="${e.id}" aria-label="Stato esame">
            ${D.map(t=>`<option value="${t.id}" ${t.id===e.status?`selected`:``}>${t.label}</option>`).join(``)}
          </select>
          <input type="text" data-exam-field="grade" data-id="${e.id}" value="${r(e.grade||``)}" placeholder="Voto (es. 28, 30L)" aria-label="Voto" />
          <input type="text" class="ex-wide" data-exam-field="notes" data-id="${e.id}" value="${r(e.notes||``)}" placeholder="Note (docente, modalità…)" aria-label="Note" />
        </div>
        ${n.map(t=>`
          <div class="ex-appt-edit">
            <span><strong>${r(t.label)}</strong> <span class="muted">${M(t.exam_date)} ${t.exam_date.slice(0,4)}</span></span>
            <select data-appt-outcome="${t.id}" data-exam-id="${e.id}" data-appt-date="${t.exam_date}" aria-label="Esito appello">
              ${ee.map(e=>`<option value="${e.id}" ${e.id===t.outcome?`selected`:``}>${e.label}</option>`).join(``)}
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
  `}function K(e,t,n,r){if(!t)return`<p class="muted ex-desc">Collega una materia per vedere a che punto è la preparazione.</p>`;if(!t.total)return`<p class="muted ex-desc">Inserisci gli argomenti nel <a href="#programma/${e.subject_id}">Programma</a> per vedere se sei in tempo.</p>`;let i=n?_(t.remaining,n.exam_date,r):null,a=t.recentMinutes?`Negli ultimi 14 giorni: ${t.recentPace?F(t.recentPace):`nessun argomento collegato alle sessioni`}, ${P(t.recentMinutes)} di studio.`:`Negli ultimi 14 giorni non hai registrato sessioni.`;return`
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
  `}function q({exam:e,upcoming:t,situation:n},i,a){let o=t[0],s=o?g(a,o.exam_date):null,c=x(e),l=o&&n?w(n,_(n.remaining,o.exam_date,a)):null,u=n?[n.minutes?`<a href="#statistiche" class="badge">${P(n.minutes)} studiate</a>`:``,n.lateReviews?`<a href="#ripassi" class="badge badge-late">${n.lateReviews} ${n.lateReviews===1?`ripasso`:`ripassi`} in ritardo</a>`:``,n.doubts?`<a href="#annotazioni" class="badge">${n.doubts} ${n.doubts===1?`dubbio aperto`:`dubbi aperti`}</a>`:``].join(``):``;return`
    <article class="card ex-card" id="exam-${e.id}" style="--c:${r(L(e))}">
      <div class="ex-count">
        ${o?`<strong>${s===0?`Oggi`:s}</strong>${s?`<span>${s===1?`giorno`:`giorni`}</span>`:``}`:`<span>Nessun appello</span>`}
      </div>
      <div class="ex-main">
        <div class="ex-head">
          <h3>${r(e.title)}</h3>
          ${c?`<span class="muted">${N(c)} CFU</span>`:``}
          ${e.status===`backlog`?`<span class="badge badge-late">Arretrato</span>`:``}
          ${l?`<span class="badge ex-verdict ${l.id}">${l.label}</span>`:``}
        </div>
        ${K(e,n,o,a)}
        ${t.length?`<div class="ex-appts">
                ${t.map(e=>{let t=n?.remaining?_(n.remaining,e.exam_date,a):null,i=[e.exam_time?.slice(0,5),e.location].filter(Boolean).join(` · `);return`
                      <div class="ex-appt">
                        <strong>${M(e.exam_date)}</strong>
                        <span>${r(e.label)}${i?` · ${r(i)}`:``}</span>
                        <small class="muted">${j(e.exam_date,a)}${t?` · ${F(t.perDay)}`:``}</small>
                      </div>`}).join(``)}
              </div>`:``}
        ${e.notes?`<p class="muted ex-desc">${r(e.notes)}</p>`:``}
        <div class="ex-links">
          ${u}
          ${e.subject_id?`<a href="#programma/${e.subject_id}" class="home-ov-link">Programma ›</a>`:``}
          <a href="#sessioni" class="home-ov-link">Studia ›</a>
        </div>
        ${G(e,i)}
      </div>
    </article>
  `}function J(e){return e.exams.filter(e=>e.status!==`passed`&&x(e)>0)}function Y(e){return E([...V(e),...J(e).map(t=>({grade:e.guesses.get(t.id)??k,cfu:x(t)}))])}function X(e){let t=Y(e),n=E(V(e));return`
    <div><strong>${N(t,2)}</strong><span class="muted">media prevista${n?` (ora ${N(n,2)})`:``}</span></div>
    <div><strong>${N(t/30*110,1)}</strong><span class="muted">in centodecimi</span></div>
  `}function Z(e){let t=J(e);return t.length?`
    <section class="card">
      <h2>Simulatore della media</h2>
      <p class="muted ex-desc">Prova i voti che speri di prendere: gli esami con più CFU pesano di più. Non viene salvato nulla.</p>
      <div class="ex-sim-result" id="ex-sim-result">${X(e)}</div>
      ${t.map(t=>{let n=e.guesses.get(t.id)??k;return`
            <label class="ex-sim-row" style="--c:${r(L(t))}">
              <span title="${r(t.title)}">${r(t.title)}</span>
              <input type="range" min="18" max="30" step="1" value="${n}" data-guess="${t.id}" />
              <output>${n}</output>
            </label>`}).join(``)}
    </section>
  `:``}function Q(e){let t=e.exams.filter(e=>e.status===`passed`).sort((e,t)=>(t.passed_on||``).localeCompare(e.passed_on||``));return t.length?`
    <section class="card">
      <h2>Superati (${t.length})</h2>
      <div class="rev-list">
        ${t.map(t=>`
          <div class="ex-passed" style="--c:${r(L(t))}">
            <div class="ex-passed-head">
              <div class="rev-info">
                <strong>${r(t.title)}</strong>
                <span class="muted">${[x(t)?`${N(x(t))} CFU`:``,t.passed_on?`${M(t.passed_on)} ${t.passed_on.slice(0,4)}`:``].filter(Boolean).join(` · `)}</span>
              </div>
              <strong class="ex-grade">${r(t.grade||`—`)}</strong>
            </div>
            ${G(t,e)}
          </div>`).join(``)}
      </div>
    </section>
  `:``}function te(e){let t=new Set(e.exams.map(e=>e.subject_id)),n=e.subjects.filter(e=>!t.has(e.id)),i=e.subjects.filter(e=>t.has(e.id)),a=e=>`<option value="${e.id}" data-name="${r(e.name)}" data-cfu="${e.cfu??``}">${r(e.name)}</option>`;return`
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
            ${D.map(e=>`<option value="${e.id}">${e.label}</option>`).join(``)}
          </select>
          <label class="ex-date-field"><span class="muted">1° appello</span><input name="first_date" type="date" /></label>
          <label class="ex-date-field"><span class="muted">2° appello</span><input name="second_date" type="date" /></label>
          <input name="notes" class="ex-wide" placeholder="Note (facoltative)" aria-label="Note" />
          <button type="submit" class="ex-wide">Aggiungi esame</button>
        </form>
      </details>
    </section>
  `}function $(e,t){let n=A(),i=B(t,n),a=e.querySelector(`#ex-body`);H(e,t,i,n),a.innerHTML=`
    ${t.error?`<p class="muted tt-err">${r(t.error)}</p>`:``}
    ${W(t,n)}
    ${U(i,n)}
    <div class="bento-main-split">
      <div class="bento-col">
        ${i.length?i.map(e=>q(e,t,n)).join(``):`<section class="card"><p class="muted ex-desc">Nessun esame da sostenere. Aggiungine uno qui accanto.</p></section>`}
      </div>
      <div class="bento-col">
        ${Z(t)}
        ${Q(t)}
        ${te(t)}
      </div>
    </div>
  `,ne(e,a,t)}function ne(r,i,o){let l=async e=>{try{await e(),await z(o),o.error=``}catch(e){o.error=`Errore: `+e.message}$(r,o)},u=async(e,r,i,a,o)=>{await n(r,{outcome:a}),a===`passed`&&await t(e,{status:`passed`,passed_on:i,...o===void 0?{}:{grade:o}})};i.querySelectorAll(`[data-confirm]`).forEach(e=>{let{confirm:t,examId:n}=e.dataset,r=o.exams.find(e=>e.id===n).exam_appointments.find(e=>e.id===t);e.addEventListener(`submit`,i=>{i.preventDefault();let a=e.grade.value.trim()||null;l(()=>u(n,t,r.exam_date,`passed`,a))}),e.querySelectorAll(`[data-outcome]`).forEach(e=>e.addEventListener(`click`,()=>l(()=>u(n,t,r.exam_date,e.dataset.outcome))))}),i.querySelectorAll(`[data-edit]`).forEach(e=>e.addEventListener(`toggle`,()=>{e.open?o.openEdits.add(e.dataset.edit):o.openEdits.delete(e.dataset.edit)})),i.querySelectorAll(`[data-guess]`).forEach(e=>e.addEventListener(`input`,()=>{o.guesses.set(e.dataset.guess,Number(e.value)),e.nextElementSibling.textContent=e.value,i.querySelector(`#ex-sim-result`).innerHTML=X(o)})),i.querySelectorAll(`[data-exam-status]`).forEach(e=>e.addEventListener(`change`,()=>l(()=>t(e.dataset.examStatus,{status:e.value})))),i.querySelectorAll(`[data-exam-field]`).forEach(e=>e.addEventListener(`change`,()=>l(()=>t(e.dataset.id,{[e.dataset.examField]:e.value.trim()||null})))),i.querySelectorAll(`[data-exam-del]`).forEach(t=>t.addEventListener(`click`,async()=>{await h(`Eliminare questo esame e tutti i suoi appelli?`)&&l(()=>e(t.dataset.examDel))})),i.querySelectorAll(`[data-appt-outcome]`).forEach(e=>e.addEventListener(`change`,()=>l(()=>u(e.dataset.examId,e.dataset.apptOutcome,e.dataset.apptDate,e.value)))),i.querySelectorAll(`[data-appt-del]`).forEach(e=>e.addEventListener(`click`,async()=>{await h(`Eliminare questo appello?`)&&l(()=>s(e.dataset.apptDel))})),i.querySelectorAll(`[data-add-appt]`).forEach(e=>e.addEventListener(`submit`,t=>{t.preventDefault(),e.querySelector(`button`).disabled=!0,l(()=>c(e.dataset.addAppt,{label:e.label.value.trim()||`Appello`,exam_date:e.exam_date.value,exam_time:e.exam_time.value||null,location:e.location.value.trim()||null}))}));let d=i.querySelector(`#exam-form`);d.closest(`details`).addEventListener(`toggle`,e=>{o.addOpen=e.target.open}),d.subject_id.addEventListener(`change`,()=>{let e=d.subject_id.selectedOptions[0];e?.value&&((!d.title.value.trim()||d.title.dataset.auto)&&(d.title.value=e.dataset.name,d.title.dataset.auto=`1`),(!d.cfu.value||d.cfu.dataset.auto)&&(d.cfu.value=e.dataset.cfu,d.cfu.dataset.auto=`1`))}),d.title.addEventListener(`input`,()=>delete d.title.dataset.auto),d.cfu.addEventListener(`input`,()=>delete d.cfu.dataset.auto),d.addEventListener(`submit`,e=>{e.preventDefault();let t={subject_id:d.subject_id.value||null,title:d.title.value.trim(),cfu:d.cfu.value?Number(d.cfu.value):null,status:d.status.value,notes:d.notes.value.trim()||null},n=[d.first_date.value,d.second_date.value].filter(Boolean);d.querySelector(`button`).disabled=!0,l(async()=>{let e=await a(t);for(let[t,r]of n.entries())await c(e.id,{label:`${t+1}° appello`,exam_date:r});o.addOpen=!1})})}export{R as renderExams};