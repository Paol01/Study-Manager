import{At as e,Dt as t,K as n,M as r,ct as i,et as a,kt as o,m as s,q as c,ut as l}from"./database-CCw-XWzw.js";import{a as u,r as d,t as f}from"./confirm-CrQZpuSF.js";import{t as p}from"./index-bNWKfuO2.js";var m=`sm-active-session`,h=[`Studio teorico`,`Riscrittura appunti`,`Revisione`,`Esercizi`,`Dimostrazioni`,`Comprensione`,`Riproduzione`,`Ripasso programmato`];function g(){try{let e=localStorage.getItem(m);return e?JSON.parse(e):null}catch{return null}}function _(e){try{e?localStorage.setItem(m,JSON.stringify(e)):localStorage.removeItem(m)}catch{}}function v(e){if(!e||!Array.isArray(e.segments))return 0;let t=Date.now();return e.segments.reduce((e,n)=>e+Math.max(0,(n.end??t)-n.start),0)}function y(e){let t=Math.floor(e/1e3);return[Math.floor(t/3600),Math.floor(t%3600/60),t%60].map(e=>String(e).padStart(2,`0`)).join(`:`)}function b(e){if(!e)return`0 min`;let t=Math.floor(e/60),n=e%60;return t?n?`${t}h ${n}m`:`${t}h`:`${n} min`}function x(e){if(!e)return``;let t=String(e).slice(0,10),[n,r,i]=t.split(`-`).map(Number);return!n||!r||!i?t:`${i} ${d[r-1].slice(0,3).toLowerCase()} ${n}`}function S(){let e=new Date;return u(e.getFullYear(),e.getMonth(),e.getDate())}function C(e,t,n,r,i){let a=[],o=new Date,s=new Date(o.getFullYear(),o.getMonth(),o.getDate(),12,0,0),c=new Map(e.map(e=>[e.id,e]));for(let e of n){if(e.status===`passed`)continue;let n=[...e.exam_appointments||[]].filter(e=>e.outcome===`scheduled`).sort((e,t)=>e.exam_date.localeCompare(t.exam_date)).find(e=>new Date(e.exam_date+`T12:00:00`)>=s);if(!n)continue;let r=Math.round((new Date(n.exam_date+`T12:00:00`)-s)/864e5);if(r>21)continue;let o=`exam-${e.id}`;if(i.has(o))continue;let l=e.subject_id?c.get(e.subject_id):null,u=e.subject_id?t.filter(t=>t.subject_id===e.subject_id&&(t.status===`to_consolidate`||t.status===`in_progress`||t.status===`not_started`)).slice(0,3):[];a.push({key:o,title:`Prepara esame: ${e.title}`,reason:r===0?`Appello oggi`:r===1?`Appello domani`:`Appello tra ${r} giorni`,subjectId:l?.id||null,color:l?.color||`#4f8cff`,itemIds:u.map(e=>e.id),itemLabels:u.map(e=>e.title)})}let l=new Set(r.filter(e=>e.status===`completed`).slice(0,5).map(e=>e.subject_id).filter(Boolean));for(let n of e){let e=t.filter(e=>e.subject_id===n.id),r=e.filter(e=>e.status===`to_consolidate`),o=e.filter(e=>e.status===`not_started`),s=`subj-${n.id}`;if(!i.has(s)){if(r.length){let e=r.slice(0,3);a.push({key:s,title:`Consolida ${n.name}`,reason:`${r.length} argomenti da consolidare`,subjectId:n.id,color:n.color,itemIds:e.map(e=>e.id),itemLabels:e.map(e=>e.title)})}else if(o.length&&!l.has(n.id)){let e=o.slice(0,2);a.push({key:s,title:`Riprendi ${n.name}`,reason:`${o.length} argomenti non ancora iniziati`,subjectId:n.id,color:n.color,itemIds:e.map(e=>e.id),itemLabels:e.map(e=>e.title)})}}}return a.slice(0,5)}async function w(e){e.innerHTML=`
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
  `;let t=e.querySelector(`#ses-status`),n=e.querySelector(`#ses-hero-stats`),r=e.querySelector(`#ses-body`);try{let e={subjects:[],items:[],exams:[],sessions:[],tasks:[],dismissed:new Set,active:g(),guidedSubjectId:``,plannedSubjectId:``,error:``,tickTimer:null};await T(e),E(t,n,e),M(t,n,r,e)}catch(e){t.textContent=`Errore: `+e.message}}async function T(e){let[t,r,o,s,u]=await Promise.all([c(),n(),a(),i(),l().catch(()=>[])]);e.subjects=t,e.items=r,e.exams=o,e.sessions=s,e.tasks=u,!e.guidedSubjectId&&t.length&&(e.guidedSubjectId=t[0].id),!e.plannedSubjectId&&t.length&&(e.plannedSubjectId=t[0].id)}function E(e,t,n){let r=n.sessions.filter(e=>e.status===`completed`),i=r.reduce((e,t)=>e+(t.duration_minutes||0),0),a=n.sessions.filter(e=>e.status===`planned`).length,o=Date.now()-6048e5,s=r.filter(e=>new Date(e.ended_at||e.started_at||e.created_at).getTime()>=o).reduce((e,t)=>e+(t.duration_minutes||0),0);if(e.textContent=r.length?`Ultimi 7 giorni: ${b(s)} di studio`:`Nessuna sessione svolta finora`,t){let e=n.active?.status===`running`?`In corso`:n.active?.status===`paused`?`In pausa`:n.active?.status===`summary`?`Riepilogo`:`Pronto`;t.innerHTML=`
      <span><strong>${r.length}</strong> svolte</span>
      <span><strong>${b(i)}</strong> totali</span>
      <span><strong>${a}</strong> programmate</span>
      <span><strong>${e}</strong> timer</span>
    `,t.hidden=!1}}function D({plannedId:e=null,mode:t=`guided`,subjectId:n=null,itemIds:r=[],activityTypes:i=[],notes:a=``}){let o=Date.now(),s={plannedId:e,mode:t,subjectId:n,itemIds:r,activityTypes:i,notes:a,startedAt:o,segments:[{start:o,end:null}],status:`running`};return _(s),s}function O(e){let t=e.active;if(!t){let t=[`<option value="">Nessuna materia (generica)</option>`,...e.subjects.map(t=>`<option value="${t.id}" ${t.id===e.guidedSubjectId?`selected`:``}>${p(t.name)}</option>`)].join(``),n=e.items.filter(t=>t.subject_id===e.guidedSubjectId);return`
      <section class="card ses-panel ses-start-card">
        <div class="home-ov-head">
          <h2>Nuova sessione</h2>
          <button type="button" class="ghost day-mini-btn" id="ses-start-free">Avvio rapido (libera)</button>
        </div>
        <form id="ses-guided-form" class="stack ses-guided-form">
          <select name="subject_id" id="ses-guided-subject" aria-label="Materia">${t}</select>
          ${n.length?`<div class="ses-checklist">
                   <span class="muted">Argomenti da trattare (facoltativo):</span>
                   <div class="ses-chips">
                     ${n.map(e=>`
                       <label class="ses-chip">
                         <input type="checkbox" name="item_id" value="${e.id}" />
                         <span>${p(e.title)}</span>
                       </label>
                     `).join(``)}
                   </div>
                 </div>`:``}
          <div class="ses-checklist">
            <span class="muted">Attività previste (facoltativo):</span>
            <div class="ses-chips">
              ${h.map(e=>`
                <label class="ses-chip">
                  <input type="checkbox" name="activity_type" value="${p(e)}" />
                  <span>${p(e)}</span>
                </label>
              `).join(``)}
            </div>
          </div>
          <button type="submit" class="bento-primary-btn">Avvia sessione guidata</button>
        </form>
      </section>
    `}let n=e.subjects.find(e=>e.id===t.subjectId);if(t.status===`running`||t.status===`paused`){let r=t.status===`running`,i=e.items.filter(e=>(t.itemIds||[]).includes(e.id)).map(e=>e.title);return`
      <section class="card ses-timer-card">
        <div class="ses-timer-top">
          <span class="badge">${t.mode===`free`?`Sessione libera`:`Sessione guidata`}</span>
          ${n?`<span class="ses-subj-pill"><span class="dot" style="background:${p(n.color)}"></span>${p(n.name)}</span>`:``}
        </div>
        <div class="ses-clock" id="ses-clock">${y(v(t))}</div>
        ${i.length?`<p class="muted ses-active-topics">${i.map(e=>p(e)).join(` · `)}</p>`:``}
        <div class="row ses-timer-actions">
          ${r?`<button type="button" id="ses-pause">Pausa</button>`:`<button type="button" id="ses-resume">Riprendi</button>`}
          <button type="button" class="ghost" id="ses-finish">Termina</button>
          <button type="button" class="ghost" id="ses-cancel">Annulla</button>
        </div>
      </section>
    `}let r=Math.max(1,Math.round(v(t)/6e4)),i=t.subjectId||``,a=e.items.filter(e=>e.subject_id===i);return`
    <section class="card ses-summary-card">
      <h2>Riepilogo sessione</h2>
      <form id="ses-summary-form" class="stack">
        <div class="row">
          <select name="subject_id" id="ses-sum-subject" aria-label="Materia">
            <option value="">Nessuna materia</option>
            ${e.subjects.map(e=>`<option value="${e.id}" ${e.id===i?`selected`:``}>${p(e.name)}</option>`).join(``)}
          </select>
          <label class="ses-inline-field">
            <span class="muted">Durata (min)</span>
            <input type="number" name="duration_minutes" min="1" value="${r}" required />
          </label>
          <label class="ses-inline-field">
            <span class="muted">Comprensione (1–5)</span>
            <select name="comprehension_rating">
              <option value="">—</option>
              ${[1,2,3,4,5].map(e=>`<option value="${e}">${e} / 5</option>`).join(``)}
            </select>
          </label>
        </div>

        <div id="ses-sum-items-wrap">
          ${a.length?`<div class="ses-checklist">
                   <span class="muted">Argomenti trattati:</span>
                   <div class="ses-chips">
                     ${a.map(e=>`
                       <label class="ses-chip">
                         <input type="checkbox" name="item_id" value="${e.id}" ${(t.itemIds||[]).includes(e.id)?`checked`:``} />
                         <span>${p(e.title)}</span>
                       </label>
                     `).join(``)}
                   </div>
                 </div>`:``}
        </div>

        <div class="ses-checklist">
          <span class="muted">Attività svolte:</span>
          <div class="ses-chips">
            ${h.map(e=>`
              <label class="ses-chip">
                <input type="checkbox" name="activity_type" value="${p(e)}" ${(t.activityTypes||[]).includes(e)?`checked`:``} />
                <span>${p(e)}</span>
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
                      <span>${p(e.title)}</span>
                    </label>
                  `).join(``)}
                </div>
              </div>
            `:``})()}

        <input type="text" name="difficulties" placeholder="Difficoltà incontrate (facoltativo)" />
        <input type="text" name="to_review" placeholder="Concetti da rivedere (facoltativo)" />
        <textarea name="notes" rows="2" placeholder="Annotazioni sulla sessione (facoltativo)">${p(t.notes||``)}</textarea>

        <div class="row">
          <button type="submit" class="bento-primary-btn">Salva sessione</button>
          <button type="button" class="ghost" id="ses-back-timer">Riprendi timer</button>
          <button type="button" class="ghost" id="ses-discard">Scarta</button>
        </div>
      </form>
    </section>
  `}function k(e){let t=C(e.subjects,e.items,e.exams,e.sessions,e.dismissed);return t.length?`
    <section class="card ses-panel">
      <div class="home-ov-head">
        <h2>Sessioni suggerite</h2>
        <span class="badge">${t.length}</span>
      </div>
      <div class="ses-items-grid">
        ${t.map(e=>`
          <div class="ses-item" style="--c:${p(e.color)}">
            <div class="ses-item-main">
              <strong>${p(e.title)}</strong>
              <span class="muted">${p(e.reason)}${e.itemLabels.length?` · ${e.itemLabels.map(p).join(`, `)}`:``}</span>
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
  `:``}function A(e){let t=e.sessions.filter(e=>e.status===`planned`).sort((e,t)=>(e.planned_date||`9`).localeCompare(t.planned_date||`9`)),n=[`<option value="">Materia (facoltativa)</option>`,...e.subjects.map(t=>`<option value="${t.id}" ${t.id===e.plannedSubjectId?`selected`:``}>${p(t.name)}</option>`)].join(``);return`
    <section class="card ses-panel">
      <div class="home-ov-head">
        <h2>Sessioni programmate</h2>
        <span class="badge">${t.length}</span>
      </div>
      ${t.length?`<div class="ses-items-grid">
              ${t.map(t=>{let n=t.subjects?.color||`#4f8cff`,r=(t.session_items||[]).map(e=>e.program_items?.title).filter(Boolean),i=[t.planned_date?x(t.planned_date):`Da datare`,t.planned_start?t.planned_start.slice(0,5):``,t.planned_end?`–${t.planned_end.slice(0,5)}`:``].filter(Boolean).join(` `);return`
                    <div class="ses-item" style="--c:${p(n)}">
                      <div class="ses-item-main">
                        <strong>${p(t.subjects?.name||`Sessione di studio`)}</strong>
                        <span class="muted">${p(i)}${r.length?` · ${r.map(p).join(`, `)}`:``}</span>
                        ${t.notes?`<small class="muted">${p(t.notes)}</small>`:``}
                      </div>
                      <div class="row">
                        <button type="button" class="bento-primary-btn" data-plan-start="${t.id}" ${e.active?`disabled`:``}>Avvia</button>
                        <button type="button" class="ghost" data-plan-del="${t.id}" aria-label="Elimina">✕</button>
                      </div>
                    </div>
                  `}).join(``)}
            </div>`:`<p class="muted st-empty">Nessuna sessione programmata.</p>`}

      <form id="ses-plan-form" class="ses-plan-form">
        <select name="subject_id" aria-label="Materia">${n}</select>
        <input type="date" name="planned_date" value="${S()}" aria-label="Data" />
        <input type="time" name="planned_start" aria-label="Ora inizio" />
        <input type="time" name="planned_end" aria-label="Ora fine" />
        <input type="text" name="notes" placeholder="Obiettivo / nota (facoltativo)" />
        <button type="submit" class="bento-primary-btn">+ Programma</button>
      </form>
    </section>
  `}function j(e){let t=e.sessions.filter(e=>e.status===`completed`);return`
    <section class="card ses-panel">
      <div class="home-ov-head">
        <h2>Storico sessioni</h2>
        <span class="badge">${t.length}</span>
      </div>
      ${t.length?`<div class="ses-arch-grid">
              ${t.map(e=>{let t=e.subjects?.color||`#4f8cff`,n=(e.session_items||[]).map(e=>e.program_items?.title).filter(Boolean),r=x(e.ended_at||e.started_at||e.created_at);return`
                    <details class="ses-arch" style="--c:${p(t)}">
                      <summary>
                        <span class="dot" style="background:${p(t)}"></span>
                        <strong>${p(e.subjects?.name||`Sessione libera`)}</strong>
                        <span class="muted">${p(r)}</span>
                        <span class="badge">${b(e.duration_minutes)}</span>
                        ${e.comprehension_rating?`<span class="badge">${e.comprehension_rating}/5</span>`:``}
                      </summary>
                      <div class="ses-arch-body">
                        ${n.length?`<p><strong>Argomenti:</strong> ${n.map(p).join(`, `)}</p>`:``}
                        ${e.activity_types?.length?`<p><strong>Attività:</strong> ${e.activity_types.map(p).join(`, `)}</p>`:``}
                        ${e.difficulties?`<p><strong>Difficoltà:</strong> ${p(e.difficulties)}</p>`:``}
                        ${e.to_review?`<p><strong>Da rivedere:</strong> ${p(e.to_review)}</p>`:``}
                        ${e.notes?`<p><strong>Note:</strong> ${p(e.notes)}</p>`:``}
                        <button type="button" class="ghost day-mini-btn" data-arch-del="${e.id}">Elimina dallo storico</button>
                      </div>
                    </details>
                  `}).join(``)}
            </div>`:`<p class="muted st-empty">Nessuna sessione completata registrata.</p>`}
    </section>
  `}function M(n,i,a,c){c.tickTimer&&=(clearInterval(c.tickTimer),null),E(n,i,c);let l=k(c);a.innerHTML=`
    ${c.error?`<p class="muted tt-err">${p(c.error)}</p>`:``}
    <div class="ses-main-split">
      <div class="bento-col ses-col-left">
        ${O(c)}
        ${l}
      </div>
      <div class="bento-col ses-col-right">
        ${A(c)}
      </div>
    </div>
    ${j(c)}
  `,c.active?.status===`running`&&(c.tickTimer=setInterval(()=>{if(!a.isConnected){clearInterval(c.tickTimer),c.tickTimer=null;return}let e=a.querySelector(`#ses-clock`);e&&(e.textContent=y(v(c.active)))},500));let u=a.querySelector(`#ses-guided-subject`);u&&u.addEventListener(`change`,()=>{c.guidedSubjectId=u.value,M(n,i,a,c)}),a.querySelector(`#ses-start-free`)?.addEventListener(`click`,()=>{c.active=D({mode:`free`,subjectId:null}),M(n,i,a,c)}),a.querySelector(`#ses-guided-form`)?.addEventListener(`submit`,e=>{e.preventDefault();let t=e.target,r=[...t.querySelectorAll(`[name="item_id"]:checked`)].map(e=>e.value),o=[...t.querySelectorAll(`[name="activity_type"]:checked`)].map(e=>e.value);c.active=D({mode:`guided`,subjectId:t.subject_id.value||null,itemIds:r,activityTypes:o}),M(n,i,a,c)}),a.querySelector(`#ses-pause`)?.addEventListener(`click`,()=>{let e=c.active.segments,t=e[e.length-1];t&&!t.end&&(t.end=Date.now()),c.active.status=`paused`,_(c.active),M(n,i,a,c)}),a.querySelector(`#ses-resume`)?.addEventListener(`click`,()=>{c.active.segments.push({start:Date.now(),end:null}),c.active.status=`running`,_(c.active),M(n,i,a,c)}),a.querySelector(`#ses-finish`)?.addEventListener(`click`,()=>{let e=c.active.segments,t=e[e.length-1];t&&!t.end&&(t.end=Date.now()),c.active.status=`summary`,_(c.active),M(n,i,a,c)}),a.querySelector(`#ses-cancel`)?.addEventListener(`click`,async()=>{await f(`Annullare la sessione in corso?`)&&(c.active=null,_(null),M(n,i,a,c))});let d=a.querySelector(`#ses-sum-subject`);d&&d.addEventListener(`change`,()=>{c.active.subjectId=d.value||null,c.active.itemIds=[],_(c.active),M(n,i,a,c)}),a.querySelector(`#ses-back-timer`)?.addEventListener(`click`,()=>{c.active.segments.push({start:Date.now(),end:null}),c.active.status=`running`,_(c.active),M(n,i,a,c)}),a.querySelector(`#ses-discard`)?.addEventListener(`click`,async()=>{await f(`Scartare la sessione senza salvarla?`)&&(c.active=null,_(null),M(n,i,a,c))}),a.querySelector(`#ses-summary-form`)?.addEventListener(`submit`,async r=>{r.preventDefault();let l=r.target,u=[...l.querySelectorAll(`[name="item_id"]:checked`)].map(e=>e.value),d=[...l.querySelectorAll(`[name="activity_type"]:checked`)].map(e=>e.value),f=l.comprehension_rating.value?Number(l.comprehension_rating.value):null,p={subject_id:l.subject_id.value||null,mode:c.active.mode,status:`completed`,started_at:new Date(c.active.startedAt).toISOString(),ended_at:new Date().toISOString(),duration_minutes:Number(l.duration_minutes.value)||1,activity_types:d,comprehension_rating:f,difficulties:l.difficulties.value.trim()||null,to_review:l.to_review.value.trim()||null,notes:l.notes.value.trim()||null};try{c.active.plannedId?await t(c.active.plannedId,p,u):await s(p,u);let r=[...l.querySelectorAll(`[name="done_task_id"]:checked`)].map(e=>e.value);for(let t of r){await o(t,{is_done:!0});let n=(c.tasks||[]).find(e=>e.id===t);for(let t of n?.task_subitems||[])t.is_done||await e(t.id,{is_done:!0})}c.active=null,_(null),c.error=``,await T(c),M(n,i,a,c)}catch(e){c.error=`Errore salvataggio: `+e.message,M(n,i,a,c)}});let m=C(c.subjects,c.items,c.exams,c.sessions,c.dismissed),h=new Map(m.map(e=>[e.key,e]));a.querySelectorAll(`[data-sug-start]`).forEach(e=>e.addEventListener(`click`,()=>{let t=h.get(e.dataset.sugStart);t&&(c.active=D({mode:`guided`,subjectId:t.subjectId,itemIds:t.itemIds,notes:t.title}),M(n,i,a,c))})),a.querySelectorAll(`[data-sug-plan]`).forEach(e=>e.addEventListener(`click`,async()=>{let t=h.get(e.dataset.sugPlan);if(t)try{await s({subject_id:t.subjectId,mode:`guided`,status:`planned`,planned_date:S(),notes:t.title},t.itemIds),c.dismissed.add(t.key),await T(c),M(n,i,a,c)}catch(e){c.error=`Errore: `+e.message,M(n,i,a,c)}})),a.querySelectorAll(`[data-sug-dismiss]`).forEach(e=>e.addEventListener(`click`,()=>{c.dismissed.add(e.dataset.sugDismiss),M(n,i,a,c)})),a.querySelector(`#ses-plan-form`)?.addEventListener(`submit`,async e=>{e.preventDefault();let t=e.target;try{await s({subject_id:t.subject_id.value||null,mode:`guided`,status:`planned`,planned_date:t.planned_date.value||null,planned_start:t.planned_start.value||null,planned_end:t.planned_end.value||null,notes:t.notes.value.trim()||null}),await T(c),M(n,i,a,c)}catch(e){c.error=`Errore: `+e.message,M(n,i,a,c)}}),a.querySelectorAll(`[data-plan-start]`).forEach(e=>e.addEventListener(`click`,()=>{let t=c.sessions.find(t=>t.id===e.dataset.planStart);t&&(c.active=D({plannedId:t.id,mode:t.mode||`guided`,subjectId:t.subject_id,itemIds:(t.session_items||[]).map(e=>e.program_item_id),notes:t.notes||``}),M(n,i,a,c))})),a.querySelectorAll(`[data-plan-del], [data-arch-del]`).forEach(e=>e.addEventListener(`click`,async()=>{let t=e.dataset.planDel||e.dataset.archDel;if(await f(`Eliminare questa sessione?`))try{await r(t),await T(c),M(n,i,a,c)}catch(e){c.error=`Errore: `+e.message,M(n,i,a,c)}}))}export{w as renderSessions};