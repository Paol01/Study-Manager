import{Et as e,J as t,Nt as n,P as r,Pt as i,U as a,Y as o,ft as s,g as c,gt as l,jt as u,mt as d,n as f,nt as p,r as m,t as h,zt as g}from"./index-CK41r66S.js";import{c as _,i as v,r as y}from"./calculations-BiiBCiSM.js";import{i as b,o as x,r as S,t as C}from"./confirm-wZbUO5f7.js";var w=`sm-active-session`,T=[`Studio teorico`,`Riscrittura appunti`,`Revisione`,`Esercizi`,`Dimostrazioni`,`Comprensione`,`Riproduzione`,`Ripasso programmato`];function E(){try{let e=localStorage.getItem(w);return e?JSON.parse(e):null}catch{return null}}function D(e){try{e?localStorage.setItem(w,JSON.stringify(e)):localStorage.removeItem(w)}catch{}}function O(e){D(e),f(e)}function k(e){if(!e||!Array.isArray(e.segments))return 0;let t=Date.now();return e.segments.reduce((e,n)=>e+Math.max(0,(n.end??t)-n.start),0)}function A(e){let t=Math.floor(e/1e3);return[Math.floor(t/3600),Math.floor(t%3600/60),t%60].map(e=>String(e).padStart(2,`0`)).join(`:`)}function j(e){if(!e)return`0 min`;let t=Math.floor(e/60),n=e%60;return t?n?`${t}h ${n}m`:`${t}h`:`${n} min`}function M(e){if(!e)return``;let t=b(e),[n,r,i]=t.split(`-`).map(Number);return!n||!r||!i?t:`${i} ${S[r-1].slice(0,3).toLowerCase()} ${n}`}function N(){let e=new Date;return x(e.getFullYear(),e.getMonth(),e.getDate())}function P(e,t,n,r,i){let a=[],o=new Date,s=new Date(o.getFullYear(),o.getMonth(),o.getDate(),12,0,0),c=new Map(e.map(e=>[e.id,e]));for(let e of n){if(e.status===`passed`)continue;let n=[...e.exam_appointments||[]].filter(e=>e.outcome===`scheduled`).sort((e,t)=>e.exam_date.localeCompare(t.exam_date)).find(e=>new Date(e.exam_date+`T12:00:00`)>=s);if(!n)continue;let r=Math.round((new Date(n.exam_date+`T12:00:00`)-s)/864e5);if(r>21)continue;let o=`exam-${e.id}`;if(i.has(o))continue;let l=e.subject_id?c.get(e.subject_id):null,u=e.subject_id?t.filter(t=>t.subject_id===e.subject_id&&(t.status===`to_consolidate`||t.status===`in_progress`||t.status===`not_started`)).slice(0,3):[];a.push({key:o,title:`Prepara esame: ${e.title}`,reason:r===0?`Appello oggi`:r===1?`Appello domani`:`Appello tra ${r} giorni`,subjectId:l?.id||null,color:l?.color||`#4f8cff`,itemIds:u.map(e=>e.id),itemLabels:u.map(e=>e.title)})}let l=new Set(r.filter(e=>e.status===`completed`).slice(0,5).map(e=>e.subject_id).filter(Boolean));for(let n of e){let e=t.filter(e=>e.subject_id===n.id),r=e.filter(e=>e.status===`to_consolidate`),o=e.filter(e=>e.status===`not_started`),s=`subj-${n.id}`;if(!i.has(s)){if(r.length){let e=r.slice(0,3);a.push({key:s,title:`Consolida ${n.name}`,reason:`${r.length} argomenti da consolidare`,subjectId:n.id,color:n.color,itemIds:e.map(e=>e.id),itemLabels:e.map(e=>e.title)})}else if(o.length&&!l.has(n.id)){let e=o.slice(0,2);a.push({key:s,title:`Riprendi ${n.name}`,reason:`${o.length} argomenti non ancora iniziati`,subjectId:n.id,color:n.color,itemIds:e.map(e=>e.id),itemLabels:e.map(e=>e.title)})}}}return a.slice(0,5)}async function F(e){e.innerHTML=`
    <main class="ses-page">
      <div class="bento-grid">
        <section class="card bento-hero">
          <div class="bento-hero-inner">
            <div class="bento-hero-left">
              <div class="bento-date-badge st-hero-badge">Sessioni</div>
              <div class="bento-hero-sub">
                <span id="ses-status" class="muted">Caricamento…</span>
              </div>
            </div>
            <div class="pill stats" id="ses-hero-stats" hidden></div>
          </div>
        </section>
        <div id="ses-body" class="ses-body"></div>
      </div>
    </main>
  `;let t=e.querySelector(`#ses-status`),n=e.querySelector(`#ses-hero-stats`),r=e.querySelector(`#ses-body`);try{let e={subjects:[],items:[],exams:[],sessions:[],tasks:[],dismissed:new Set,active:E(),guidedSubjectId:``,plannedSubjectId:``,error:``,tickTimer:null};await L(e),R(t,n,e),K(t,n,r,e);let i=async()=>{let i=await h(()=>e.active).catch(()=>void 0);if(i===void 0||!r.isConnected)return;let a=e.active&&!i;e.active=i,D(i),a&&await L(e).catch(()=>null),K(t,n,r,e)},a=()=>{r.isConnected?document.visibilityState===`visible`&&i():document.removeEventListener(`visibilitychange`,a)};document.addEventListener(`visibilitychange`,a),await i()}catch(e){t.textContent=`Errore: `+e.message}}async function I(t,n){let r=new Map(t.map(e=>[e.id,e])),i=new Set(t.map(e=>e.parent_id).filter(Boolean)),o=n.filter(e=>r.has(e.id)&&!i.has(e.id)).map(e=>({id:e.id,patch:_(r.get(e.id),e.rating)})).filter(e=>e.patch);if(!o.length)return;let s=await a().catch(()=>({low:1}));for(let{id:t,patch:n}of o)await e(t,n),m.has(n.status)&&await l(t,n.status,s.low).catch(()=>null)}async function L(e){let[n,r,i,a,c]=await Promise.all([o(),t(),p(),s(),d().catch(()=>[])]);e.subjects=n,e.items=r,e.exams=i,e.sessions=a,e.tasks=c,!e.guidedSubjectId&&n.length&&(e.guidedSubjectId=n[0].id),!e.plannedSubjectId&&n.length&&(e.plannedSubjectId=n[0].id)}function R(e,t,n){let r=n.sessions.filter(e=>e.status===`completed`),i=r.reduce((e,t)=>e+(t.duration_minutes||0),0),a=n.sessions.filter(e=>e.status===`planned`).length,o=Date.now()-6048e5,s=r.filter(e=>new Date(e.ended_at||e.started_at||e.created_at).getTime()>=o).reduce((e,t)=>e+(t.duration_minutes||0),0);if(e.textContent=r.length?`Ultimi 7 giorni: ${j(s)} di studio`:`Nessuna sessione svolta finora`,t){let e=n.active?.status===`running`?`In corso`:n.active?.status===`paused`?`In pausa`:n.active?.status===`summary`?`Riepilogo`:`Pronto`;t.innerHTML=`
      <span><strong>${r.length}</strong> svolte</span>
      <span><strong>${j(i)}</strong> totali</span>
      <span><strong>${a}</strong> programmate</span>
      <span><strong>${e}</strong> timer</span>
    `,t.hidden=!1}}function z({plannedId:e=null,mode:t=`guided`,subjectId:n=null,itemIds:r=[],activityTypes:i=[],notes:a=``}){let o=Date.now(),s={plannedId:e,mode:t,subjectId:n,itemIds:r,activityTypes:i,notes:a,startedAt:o,segments:[{start:o,end:null}],status:`running`};return O(s),s}function B(e,t){return v(y(e.items.filter(e=>e.subject_id===t)))}function V(e){let t=e.active;if(!t){let t=[`<option value="">Nessuna materia (generica)</option>`,...e.subjects.map(t=>`<option value="${t.id}" ${t.id===e.guidedSubjectId?`selected`:``}>${g(t.name)}</option>`)].join(``),n=B(e,e.guidedSubjectId);return`
      <section class="card ses-panel ses-start-card">
        <div class="home-ov-head">
          <h2>Nuova sessione</h2>
          <button type="button" class="ghost day-mini-btn" id="ses-start-free">Avvio rapido (libera)</button>
        </div>
        <form id="ses-guided-form" class="stack ses-guided-form">
          <select name="subject_id" id="ses-guided-subject" aria-label="Materia">${t}</select>
          ${n.length?`<div class="ses-checklist">
                   <span class="muted">Argomenti da trattare (facoltativo):</span>
                   <div class="ses-topics">
                     ${n.map(({item:e,depth:t})=>`
                       <label class="ses-topic${e.children.length?` ses-topic-group`:``}" style="--depth:${t}">
                         <input type="checkbox" name="item_id" value="${e.id}" />
                         <span>${g(e.title)}</span>
                       </label>
                     `).join(``)}
                   </div>
                 </div>`:``}
          <div class="ses-checklist">
            <span class="muted">Attività previste (facoltativo):</span>
            <div class="ses-chips">
              ${T.map(e=>`
                <label class="ses-chip">
                  <input type="checkbox" name="activity_type" value="${g(e)}" />
                  <span>${g(e)}</span>
                </label>
              `).join(``)}
            </div>
          </div>
          <button type="submit" class="bento-primary-btn">Avvia sessione guidata</button>
        </form>
      </section>
    `}let n=e.subjects.find(e=>e.id===t.subjectId);if(t.status===`running`||t.status===`paused`){let r=t.status===`running`,i=B(e,t.subjectId).filter(({item:e})=>(t.itemIds||[]).includes(e.id)).map(({item:e})=>e.title);return`
      <section class="card ses-timer-card">
        <div class="ses-timer-top">
          <span class="badge">${t.mode===`free`?`Sessione libera`:`Sessione guidata`}</span>
          ${n?`<span class="ses-subj-pill"><span class="dot" style="background:${g(n.color)}"></span>${g(n.name)}</span>`:``}
        </div>
        <div class="ses-clock" id="ses-clock">${A(k(t))}</div>
        ${i.length?`<p class="muted ses-active-topics">${i.map(e=>g(e)).join(` · `)}</p>`:``}
        <div class="row ses-timer-actions">
          ${r?`<button type="button" id="ses-pause">Pausa</button>`:`<button type="button" id="ses-resume">Riprendi</button>`}
          <button type="button" class="ghost" id="ses-finish">Termina</button>
          <button type="button" class="ghost" id="ses-cancel">Annulla</button>
        </div>
      </section>
    `}let r=Math.max(1,Math.round(k(t)/6e4)),i=t.subjectId||``,a=B(e,i);return`
    <section class="card ses-summary-card">
      <h2>Riepilogo sessione</h2>
      <form id="ses-summary-form" class="stack">
        <div class="row">
          <select name="subject_id" id="ses-sum-subject" aria-label="Materia">
            <option value="">Nessuna materia</option>
            ${e.subjects.map(e=>`<option value="${e.id}" ${e.id===i?`selected`:``}>${g(e.name)}</option>`).join(``)}
          </select>
          <label class="ses-inline-field">
            <span class="muted">Durata (min)</span>
            <input type="number" name="duration_minutes" min="1" value="${r}" required />
          </label>
          <label class="ses-inline-field">
            <span class="muted">Comprensione (1–5)</span>
            <select name="comprehension_rating" id="ses-sum-rating">
              <option value="">—</option>
              ${[1,2,3,4,5].map(e=>`<option value="${e}">${e} / 5</option>`).join(``)}
            </select>
          </label>
        </div>

        <div id="ses-sum-items-wrap">
          ${a.length?`<div class="ses-checklist">
                   <span class="muted">Argomenti trattati e voto di quanto ti sono venuti bene:</span>
                   <div class="ses-topics">
                     ${a.map(({item:e,depth:n})=>{let r=e.children.length>0;return`
                       <label class="ses-topic${r?` ses-topic-group`:``}" style="--depth:${n}">
                         <input type="checkbox" name="item_id" value="${e.id}" data-parent="${e.parent_id||``}" ${(t.itemIds||[]).includes(e.id)?`checked`:``} />
                         <span>${g(e.title)}</span>
                         ${r?``:`<select class="ses-chip-rate" data-item-rating="${e.id}" aria-label="Voto per ${g(e.title)}">
                                  <option value="">—</option>
                                  ${[1,2,3,4,5].map(e=>`<option value="${e}">${e}</option>`).join(``)}
                                </select>`}
                       </label>
                     `}).join(``)}
                   </div>
                 </div>`:``}
        </div>

        <div class="ses-checklist">
          <span class="muted">Attività svolte:</span>
          <div class="ses-chips">
            ${T.map(e=>`
              <label class="ses-chip">
                <input type="checkbox" name="activity_type" value="${g(e)}" ${(t.activityTypes||[]).includes(e)?`checked`:``} />
                <span>${g(e)}</span>
              </label>
            `).join(``)}
          </div>
        </div>

        ${(()=>{let t=(e.tasks||[]).filter(e=>!e.is_done&&(!i||!e.subject_id||e.subject_id===i));return t.length?`
              <div class="ses-checklist">
                <span class="muted">Segna come completate (Cose da fare):</span>
                <div class="ses-chips">
                  ${t.map(e=>`
                    <label class="ses-chip">
                      <input type="checkbox" name="done_task_id" value="${e.id}" />
                      <span>${g(e.title)}</span>
                    </label>
                  `).join(``)}
                </div>
              </div>
            `:``})()}

        <input type="text" name="difficulties" placeholder="Difficoltà incontrate (facoltativo)" />
        <input type="text" name="to_review" placeholder="Concetti da rivedere (facoltativo)" />
        <textarea name="notes" rows="2" placeholder="Annotazioni sulla sessione (facoltativo)">${g(t.notes||``)}</textarea>

        <div class="row">
          <button type="submit" class="bento-primary-btn">Salva sessione</button>
          <button type="button" class="ghost" id="ses-back-timer">Riprendi timer</button>
          <button type="button" class="ghost" id="ses-discard">Scarta</button>
        </div>
      </form>
    </section>
  `}function H(e){let t=P(e.subjects,e.items,e.exams,e.sessions,e.dismissed);return t.length?`
    <section class="card ses-panel">
      <div class="home-ov-head">
        <h2>Sessioni suggerite</h2>
        <span class="badge">${t.length}</span>
      </div>
      <div class="ses-items-grid">
        ${t.map(e=>`
          <div class="ses-item" style="--c:${g(e.color)}">
            <div class="ses-item-main">
              <strong>${g(e.title)}</strong>
              <span class="muted">${g(e.reason)}${e.itemLabels.length?` · ${e.itemLabels.map(g).join(`, `)}`:``}</span>
            </div>
            <div class="row">
              <button type="button" class="bento-primary-btn" data-sug-start="${e.key}">Avvia</button>
              <button type="button" class="ghost" data-sug-plan="${e.key}">Programma</button>
              <button type="button" class="ghost" data-sug-dismiss="${e.key}" aria-label="Ignora">✕</button>
            </div>
          </div>
        `).join(``)}
      </div>
    </section>
  `:``}function U(e,t,n){let r=e.subjects?.color||`#4f8cff`,i=(e.session_items||[]).map(e=>e.program_items?.title).filter(Boolean),a=[e.planned_start?e.planned_start.slice(0,5):``,e.planned_end?`–${e.planned_end.slice(0,5)}`:``].filter(Boolean).join(` `),o=n?a:[e.planned_date?M(e.planned_date):`Da datare`,a].filter(Boolean).join(` `),s=[o?g(o):``,i.map(g).join(`, `)].filter(Boolean).join(` · `);return`
    <div class="ses-item" style="--c:${g(r)}">
      <div class="ses-item-main">
        <div class="ses-item-top">
          <strong>${g(e.subjects?.name||`Sessione di studio`)}</strong>
          ${n?`<span class="badge badge-late">Scaduta il ${g(M(e.planned_date))}</span>`:``}
        </div>
        ${s?`<span class="muted">${s}</span>`:``}
        ${e.notes?`<small class="muted">${g(e.notes)}</small>`:``}
      </div>
      <div class="row">
        ${n?`<button type="button" class="ghost" data-plan-today="${e.id}">Sposta a oggi</button>
               <button type="button" class="ghost" data-plan-cancel="${e.id}">Annulla</button>`:``}
        <button type="button" class="bento-primary-btn" data-plan-start="${e.id}" ${t.active?`disabled`:``}>Avvia</button>
        <button type="button" class="ghost" data-plan-del="${e.id}" aria-label="Elimina">✕</button>
      </div>
    </div>
  `}function W(e){let t=N(),n=e.sessions.filter(e=>e.status===`planned`).sort((e,t)=>(e.planned_date||`9`).localeCompare(t.planned_date||`9`)),r=n.filter(e=>e.planned_date&&e.planned_date<t),i=n.filter(e=>!e.planned_date||e.planned_date>=t),a=[`<option value="">Materia (facoltativa)</option>`,...e.subjects.map(t=>`<option value="${t.id}" ${t.id===e.plannedSubjectId?`selected`:``}>${g(t.name)}</option>`)].join(``);return`
    <section class="card ses-panel">
      <div class="home-ov-head">
        <h2>Sessioni programmate</h2>
        <div class="ses-head-badges">
          ${r.length?`<span class="badge badge-late">${r.length} ${r.length===1?`scaduta`:`scadute`}</span>`:``}
          <span class="badge">${n.length}</span>
        </div>
      </div>
      ${r.length?`<div class="ses-overdue-box">
              <div class="home-ov-head">
                <h3 class="st-warn">Scadute</h3>
              </div>
              <div class="ses-items-grid">
                ${r.map(t=>U(t,e,!0)).join(``)}
              </div>
            </div>`:``}
      ${i.length?`<div class="ses-items-grid">
              ${i.map(t=>U(t,e,!1)).join(``)}
            </div>`:r.length?``:`<p class="muted st-empty">Nessuna sessione programmata.</p>`}

      <form id="ses-plan-form" class="ses-plan-form">
        <select name="subject_id" aria-label="Materia">${a}</select>
        <input type="date" name="planned_date" value="${t}" aria-label="Data" />
        <input type="time" name="planned_start" aria-label="Ora inizio" />
        <input type="time" name="planned_end" aria-label="Ora fine" />
        <input type="text" name="notes" placeholder="Obiettivo / nota (facoltativo)" aria-label="Obiettivo o nota della sessione" />
        <button type="submit" class="bento-primary-btn">+ Programma</button>
      </form>
    </section>
  `}function G(e){let t=e.sessions.filter(e=>e.status===`completed`);return`
    <section class="card ses-panel">
      <div class="home-ov-head">
        <h2>Storico sessioni</h2>
        <span class="badge">${t.length}</span>
      </div>
      ${t.length?`<div class="ses-arch-grid">
              ${t.map(e=>{let t=e.subjects?.color||`#4f8cff`,n=(e.session_items||[]).map(e=>e.program_items?.title).filter(Boolean),r=M(e.ended_at||e.started_at||e.created_at);return`
                    <details class="ses-arch" style="--c:${g(t)}">
                      <summary>
                        <span class="dot" style="background:${g(t)}"></span>
                        <strong>${g(e.subjects?.name||`Sessione libera`)}</strong>
                        <span class="muted">${g(r)}</span>
                        <span class="badge">${j(e.duration_minutes)}</span>
                        ${e.comprehension_rating?`<span class="badge">${e.comprehension_rating}/5</span>`:``}
                      </summary>
                      <div class="ses-arch-body">
                        ${n.length?`<p><strong>Argomenti:</strong> ${n.map(g).join(`, `)}</p>`:``}
                        ${e.activity_types?.length?`<p><strong>Attività:</strong> ${e.activity_types.map(g).join(`, `)}</p>`:``}
                        ${e.difficulties?`<p><strong>Difficoltà:</strong> ${g(e.difficulties)}</p>`:``}
                        ${e.to_review?`<p><strong>Da rivedere:</strong> ${g(e.to_review)}</p>`:``}
                        ${e.notes?`<p><strong>Note:</strong> ${g(e.notes)}</p>`:``}
                        <button type="button" class="ghost day-mini-btn" data-arch-del="${e.id}">Elimina dallo storico</button>
                      </div>
                    </details>
                  `}).join(``)}
            </div>`:`<p class="muted st-empty">Nessuna sessione completata registrata.</p>`}
    </section>
  `}function K(e,t,a,o){o.tickTimer&&=(clearInterval(o.tickTimer),null),R(e,t,o);let s=H(o);a.innerHTML=`
    ${o.error?`<p class="muted tt-err">${g(o.error)}</p>`:``}
    <div class="ses-main-split">
      <div class="bento-col ses-col-left">
        ${V(o)}
        ${s}
      </div>
      <div class="bento-col ses-col-right">
        ${W(o)}
      </div>
    </div>
    ${G(o)}
  `,o.active?.status===`running`&&(o.tickTimer=setInterval(()=>{if(!a.isConnected){clearInterval(o.tickTimer),o.tickTimer=null;return}let e=a.querySelector(`#ses-clock`);e&&(e.textContent=A(k(o.active)))},500));let l=a.querySelector(`#ses-guided-subject`);l&&l.addEventListener(`change`,()=>{o.guidedSubjectId=l.value,K(e,t,a,o)}),a.querySelector(`#ses-start-free`)?.addEventListener(`click`,()=>{o.active=z({mode:`free`,subjectId:null}),K(e,t,a,o)}),a.querySelector(`#ses-guided-form`)?.addEventListener(`submit`,n=>{n.preventDefault();let r=n.target,i=[...r.querySelectorAll(`[name="item_id"]:checked`)].map(e=>e.value),s=[...r.querySelectorAll(`[name="activity_type"]:checked`)].map(e=>e.value);o.active=z({mode:`guided`,subjectId:r.subject_id.value||null,itemIds:i,activityTypes:s}),K(e,t,a,o)}),a.querySelector(`#ses-pause`)?.addEventListener(`click`,()=>{let n=o.active.segments,r=n[n.length-1];r&&!r.end&&(r.end=Date.now()),o.active.status=`paused`,O(o.active),K(e,t,a,o)}),a.querySelector(`#ses-resume`)?.addEventListener(`click`,()=>{o.active.segments.push({start:Date.now(),end:null}),o.active.status=`running`,O(o.active),K(e,t,a,o)}),a.querySelector(`#ses-finish`)?.addEventListener(`click`,()=>{let n=o.active.segments,r=n[n.length-1];r&&!r.end&&(r.end=Date.now()),o.active.status=`summary`,O(o.active),K(e,t,a,o)}),a.querySelector(`#ses-cancel`)?.addEventListener(`click`,async()=>{await C(`Annullare la sessione in corso?`)&&(o.active=null,O(null),K(e,t,a,o))});let d=a.querySelector(`#ses-sum-subject`);d&&d.addEventListener(`change`,()=>{o.active.subjectId=d.value||null,o.active.itemIds=[],O(o.active),K(e,t,a,o)}),a.querySelector(`#ses-back-timer`)?.addEventListener(`click`,()=>{o.active.segments.push({start:Date.now(),end:null}),o.active.status=`running`,O(o.active),K(e,t,a,o)}),a.querySelector(`#ses-discard`)?.addEventListener(`click`,async()=>{await C(`Scartare la sessione senza salvarla?`)&&(o.active=null,O(null),K(e,t,a,o))});let f=a.querySelector(`#ses-summary-form`);f?.addEventListener(`change`,e=>{let t=e.target;if(t.name===`item_id`){let e=[...f.querySelectorAll(`[name="item_id"]`)],n=r=>{for(let i of e)i.dataset.parent===r&&(i.checked=t.checked,n(i.value))};n(t.value)}else t.id===`ses-sum-rating`?f.querySelectorAll(`[data-item-rating]`).forEach(e=>{e.dataset.touched||(e.value=t.value)}):t.dataset.itemRating&&(t.dataset.touched=`1`)}),f?.addEventListener(`submit`,async r=>{r.preventDefault();let s=r.target;s.querySelectorAll(`[type="submit"]`).forEach(e=>e.disabled=!0);let l=s.comprehension_rating.value?Number(s.comprehension_rating.value):null,d=[...s.querySelectorAll(`[name="item_id"]:checked`)].map(e=>{let t=s.querySelector(`[data-item-rating="${e.value}"]`);return{id:e.value,rating:t?.value?Number(t.value):l}}),f=[...s.querySelectorAll(`[name="activity_type"]:checked`)].map(e=>e.value),p={subject_id:s.subject_id.value||null,mode:o.active.mode,status:`completed`,started_at:new Date(o.active.startedAt).toISOString(),ended_at:new Date().toISOString(),duration_minutes:Number(s.duration_minutes.value)||1,activity_types:f,comprehension_rating:l,difficulties:s.difficulties.value.trim()||null,to_review:s.to_review.value.trim()||null,notes:s.notes.value.trim()||null};try{o.active.plannedId?await u(o.active.plannedId,p,d):await c(p,d),await I(o.items,d);let r=[...s.querySelectorAll(`[name="done_task_id"]:checked`)].map(e=>e.value);for(let e of r){await n(e,{is_done:!0});let t=(o.tasks||[]).find(t=>t.id===e);for(let e of t?.task_subitems||[])e.is_done||await i(e.id,{is_done:!0})}o.active=null,O(null),o.error=``,await L(o),K(e,t,a,o)}catch(n){o.error=`Errore salvataggio: `+n.message,K(e,t,a,o)}});let p=P(o.subjects,o.items,o.exams,o.sessions,o.dismissed),m=new Map(p.map(e=>[e.key,e]));a.querySelectorAll(`[data-sug-start]`).forEach(n=>n.addEventListener(`click`,()=>{let r=m.get(n.dataset.sugStart);r&&(o.active=z({mode:`guided`,subjectId:r.subjectId,itemIds:r.itemIds,notes:r.title}),K(e,t,a,o))})),a.querySelectorAll(`[data-sug-plan]`).forEach(n=>n.addEventListener(`click`,async()=>{let r=m.get(n.dataset.sugPlan);if(r&&!n.disabled){n.disabled=!0;try{await c({subject_id:r.subjectId,mode:`guided`,status:`planned`,planned_date:N(),notes:r.title},r.itemIds),o.dismissed.add(r.key),await L(o),K(e,t,a,o)}catch(n){o.error=`Errore: `+n.message,K(e,t,a,o)}}})),a.querySelectorAll(`[data-sug-dismiss]`).forEach(n=>n.addEventListener(`click`,()=>{o.dismissed.add(n.dataset.sugDismiss),K(e,t,a,o)})),a.querySelector(`#ses-plan-form`)?.addEventListener(`submit`,async n=>{n.preventDefault();let r=n.target;try{await c({subject_id:r.subject_id.value||null,mode:`guided`,status:`planned`,planned_date:r.planned_date.value||null,planned_start:r.planned_start.value||null,planned_end:r.planned_end.value||null,notes:r.notes.value.trim()||null}),await L(o),K(e,t,a,o)}catch(n){o.error=`Errore: `+n.message,K(e,t,a,o)}});let h=async(n,r,i)=>{if(!n.disabled){n.closest(`.row`)?.querySelectorAll(`button`).forEach(e=>e.disabled=!0);try{await u(r,i),o.error=``,await L(o),K(e,t,a,o)}catch(n){o.error=`Errore: `+n.message,K(e,t,a,o)}}};a.querySelectorAll(`[data-plan-today]`).forEach(e=>e.addEventListener(`click`,()=>h(e,e.dataset.planToday,{planned_date:N()}))),a.querySelectorAll(`[data-plan-cancel]`).forEach(e=>e.addEventListener(`click`,()=>h(e,e.dataset.planCancel,{status:`cancelled`}))),a.querySelectorAll(`[data-plan-start]`).forEach(n=>n.addEventListener(`click`,()=>{let r=o.sessions.find(e=>e.id===n.dataset.planStart);r&&(o.active=z({plannedId:r.id,mode:r.mode||`guided`,subjectId:r.subject_id,itemIds:(r.session_items||[]).map(e=>e.program_item_id),notes:r.notes||``}),K(e,t,a,o))})),a.querySelectorAll(`[data-plan-del], [data-arch-del]`).forEach(n=>n.addEventListener(`click`,async()=>{let i=n.dataset.planDel||n.dataset.archDel;if(await C(`Eliminare questa sessione?`))try{await r(i),await L(o),K(e,t,a,o)}catch(n){o.error=`Errore: `+n.message,K(e,t,a,o)}}))}export{F as renderSessions};