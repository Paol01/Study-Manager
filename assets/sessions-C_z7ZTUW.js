import{At as e,Dt as t,K as n,M as r,St as i,V as a,ct as o,et as s,ft as c,kt as l,m as u,q as d,t as f,ut as p}from"./database-CZ_Nuscu.js";import{s as m}from"./calculations-CkTRocv9.js";import{a as h,r as g,t as _}from"./confirm-MwgI7coW.js";import{t as v}from"./index-En2tCb-T.js";var y=`sm-active-session`,b=[`Studio teorico`,`Riscrittura appunti`,`Revisione`,`Esercizi`,`Dimostrazioni`,`Comprensione`,`Riproduzione`,`Ripasso programmato`];function x(){try{let e=localStorage.getItem(y);return e?JSON.parse(e):null}catch{return null}}function S(e){try{e?localStorage.setItem(y,JSON.stringify(e)):localStorage.removeItem(y)}catch{}}function C(e){if(!e||!Array.isArray(e.segments))return 0;let t=Date.now();return e.segments.reduce((e,n)=>e+Math.max(0,(n.end??t)-n.start),0)}function w(e){let t=Math.floor(e/1e3);return[Math.floor(t/3600),Math.floor(t%3600/60),t%60].map(e=>String(e).padStart(2,`0`)).join(`:`)}function T(e){if(!e)return`0 min`;let t=Math.floor(e/60),n=e%60;return t?n?`${t}h ${n}m`:`${t}h`:`${n} min`}function E(e){if(!e)return``;let t=String(e).slice(0,10),[n,r,i]=t.split(`-`).map(Number);return!n||!r||!i?t:`${i} ${g[r-1].slice(0,3).toLowerCase()} ${n}`}function D(){let e=new Date;return h(e.getFullYear(),e.getMonth(),e.getDate())}function O(e,t,n,r,i){let a=[],o=new Date,s=new Date(o.getFullYear(),o.getMonth(),o.getDate(),12,0,0),c=new Map(e.map(e=>[e.id,e]));for(let e of n){if(e.status===`passed`)continue;let n=[...e.exam_appointments||[]].filter(e=>e.outcome===`scheduled`).sort((e,t)=>e.exam_date.localeCompare(t.exam_date)).find(e=>new Date(e.exam_date+`T12:00:00`)>=s);if(!n)continue;let r=Math.round((new Date(n.exam_date+`T12:00:00`)-s)/864e5);if(r>21)continue;let o=`exam-${e.id}`;if(i.has(o))continue;let l=e.subject_id?c.get(e.subject_id):null,u=e.subject_id?t.filter(t=>t.subject_id===e.subject_id&&(t.status===`to_consolidate`||t.status===`in_progress`||t.status===`not_started`)).slice(0,3):[];a.push({key:o,title:`Prepara esame: ${e.title}`,reason:r===0?`Appello oggi`:r===1?`Appello domani`:`Appello tra ${r} giorni`,subjectId:l?.id||null,color:l?.color||`#4f8cff`,itemIds:u.map(e=>e.id),itemLabels:u.map(e=>e.title)})}let l=new Set(r.filter(e=>e.status===`completed`).slice(0,5).map(e=>e.subject_id).filter(Boolean));for(let n of e){let e=t.filter(e=>e.subject_id===n.id),r=e.filter(e=>e.status===`to_consolidate`),o=e.filter(e=>e.status===`not_started`),s=`subj-${n.id}`;if(!i.has(s)){if(r.length){let e=r.slice(0,3);a.push({key:s,title:`Consolida ${n.name}`,reason:`${r.length} argomenti da consolidare`,subjectId:n.id,color:n.color,itemIds:e.map(e=>e.id),itemLabels:e.map(e=>e.title)})}else if(o.length&&!l.has(n.id)){let e=o.slice(0,2);a.push({key:s,title:`Riprendi ${n.name}`,reason:`${o.length} argomenti non ancora iniziati`,subjectId:n.id,color:n.color,itemIds:e.map(e=>e.id),itemLabels:e.map(e=>e.title)})}}}return a.slice(0,5)}async function k(e){e.innerHTML=`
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
  `;let t=e.querySelector(`#ses-status`),n=e.querySelector(`#ses-hero-stats`),r=e.querySelector(`#ses-body`);try{let e={subjects:[],items:[],exams:[],sessions:[],tasks:[],dismissed:new Set,active:x(),guidedSubjectId:``,plannedSubjectId:``,error:``,tickTimer:null};await j(e),M(t,n,e),R(t,n,r,e)}catch(e){t.textContent=`Errore: `+e.message}}async function A(e,t){let n=new Map(e.map(e=>[e.id,e])),r=new Set(e.map(e=>e.parent_id).filter(Boolean)),o=t.filter(e=>n.has(e.id)&&!r.has(e.id)).map(e=>({id:e.id,patch:m(n.get(e.id),e.rating)})).filter(e=>e.patch);if(!o.length)return;let s=await a().catch(()=>({low:1}));for(let{id:e,patch:t}of o)await i(e,t),f.has(t.status)&&await c(e,t.status,s.low).catch(()=>null)}async function j(e){let[t,r,i,a,c]=await Promise.all([d(),n(),s(),o(),p().catch(()=>[])]);e.subjects=t,e.items=r,e.exams=i,e.sessions=a,e.tasks=c,!e.guidedSubjectId&&t.length&&(e.guidedSubjectId=t[0].id),!e.plannedSubjectId&&t.length&&(e.plannedSubjectId=t[0].id)}function M(e,t,n){let r=n.sessions.filter(e=>e.status===`completed`),i=r.reduce((e,t)=>e+(t.duration_minutes||0),0),a=n.sessions.filter(e=>e.status===`planned`).length,o=Date.now()-6048e5,s=r.filter(e=>new Date(e.ended_at||e.started_at||e.created_at).getTime()>=o).reduce((e,t)=>e+(t.duration_minutes||0),0);if(e.textContent=r.length?`Ultimi 7 giorni: ${T(s)} di studio`:`Nessuna sessione svolta finora`,t){let e=n.active?.status===`running`?`In corso`:n.active?.status===`paused`?`In pausa`:n.active?.status===`summary`?`Riepilogo`:`Pronto`;t.innerHTML=`
      <span><strong>${r.length}</strong> svolte</span>
      <span><strong>${T(i)}</strong> totali</span>
      <span><strong>${a}</strong> programmate</span>
      <span><strong>${e}</strong> timer</span>
    `,t.hidden=!1}}function N({plannedId:e=null,mode:t=`guided`,subjectId:n=null,itemIds:r=[],activityTypes:i=[],notes:a=``}){let o=Date.now(),s={plannedId:e,mode:t,subjectId:n,itemIds:r,activityTypes:i,notes:a,startedAt:o,segments:[{start:o,end:null}],status:`running`};return S(s),s}function P(e){let t=e.active;if(!t){let t=[`<option value="">Nessuna materia (generica)</option>`,...e.subjects.map(t=>`<option value="${t.id}" ${t.id===e.guidedSubjectId?`selected`:``}>${v(t.name)}</option>`)].join(``),n=e.items.filter(t=>t.subject_id===e.guidedSubjectId);return`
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
                         <span>${v(e.title)}</span>
                       </label>
                     `).join(``)}
                   </div>
                 </div>`:``}
          <div class="ses-checklist">
            <span class="muted">Attività previste (facoltativo):</span>
            <div class="ses-chips">
              ${b.map(e=>`
                <label class="ses-chip">
                  <input type="checkbox" name="activity_type" value="${v(e)}" />
                  <span>${v(e)}</span>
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
          ${n?`<span class="ses-subj-pill"><span class="dot" style="background:${v(n.color)}"></span>${v(n.name)}</span>`:``}
        </div>
        <div class="ses-clock" id="ses-clock">${w(C(t))}</div>
        ${i.length?`<p class="muted ses-active-topics">${i.map(e=>v(e)).join(` · `)}</p>`:``}
        <div class="row ses-timer-actions">
          ${r?`<button type="button" id="ses-pause">Pausa</button>`:`<button type="button" id="ses-resume">Riprendi</button>`}
          <button type="button" class="ghost" id="ses-finish">Termina</button>
          <button type="button" class="ghost" id="ses-cancel">Annulla</button>
        </div>
      </section>
    `}let r=Math.max(1,Math.round(C(t)/6e4)),i=t.subjectId||``,a=e.items.filter(e=>e.subject_id===i),o=new Set(a.map(e=>e.parent_id).filter(Boolean));return`
    <section class="card ses-summary-card">
      <h2>Riepilogo sessione</h2>
      <form id="ses-summary-form" class="stack">
        <div class="row">
          <select name="subject_id" id="ses-sum-subject" aria-label="Materia">
            <option value="">Nessuna materia</option>
            ${e.subjects.map(e=>`<option value="${e.id}" ${e.id===i?`selected`:``}>${v(e.name)}</option>`).join(``)}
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
                   <div class="ses-chips">
                     ${a.map(e=>{let n=o.has(e.id);return`
                       <label class="ses-chip${n?` ses-chip-group`:``}">
                         <input type="checkbox" name="item_id" value="${e.id}" data-parent="${e.parent_id||``}" ${(t.itemIds||[]).includes(e.id)?`checked`:``} />
                         <span>${v(e.title)}</span>
                         ${n?``:`<select class="ses-chip-rate" data-item-rating="${e.id}" aria-label="Voto per ${v(e.title)}">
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
            ${b.map(e=>`
              <label class="ses-chip">
                <input type="checkbox" name="activity_type" value="${v(e)}" ${(t.activityTypes||[]).includes(e)?`checked`:``} />
                <span>${v(e)}</span>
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
                      <span>${v(e.title)}</span>
                    </label>
                  `).join(``)}
                </div>
              </div>
            `:``})()}

        <input type="text" name="difficulties" placeholder="Difficoltà incontrate (facoltativo)" />
        <input type="text" name="to_review" placeholder="Concetti da rivedere (facoltativo)" />
        <textarea name="notes" rows="2" placeholder="Annotazioni sulla sessione (facoltativo)">${v(t.notes||``)}</textarea>

        <div class="row">
          <button type="submit" class="bento-primary-btn">Salva sessione</button>
          <button type="button" class="ghost" id="ses-back-timer">Riprendi timer</button>
          <button type="button" class="ghost" id="ses-discard">Scarta</button>
        </div>
      </form>
    </section>
  `}function F(e){let t=O(e.subjects,e.items,e.exams,e.sessions,e.dismissed);return t.length?`
    <section class="card ses-panel">
      <div class="home-ov-head">
        <h2>Sessioni suggerite</h2>
        <span class="badge">${t.length}</span>
      </div>
      <div class="ses-items-grid">
        ${t.map(e=>`
          <div class="ses-item" style="--c:${v(e.color)}">
            <div class="ses-item-main">
              <strong>${v(e.title)}</strong>
              <span class="muted">${v(e.reason)}${e.itemLabels.length?` · ${e.itemLabels.map(v).join(`, `)}`:``}</span>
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
  `:``}function I(e){let t=e.sessions.filter(e=>e.status===`planned`).sort((e,t)=>(e.planned_date||`9`).localeCompare(t.planned_date||`9`)),n=[`<option value="">Materia (facoltativa)</option>`,...e.subjects.map(t=>`<option value="${t.id}" ${t.id===e.plannedSubjectId?`selected`:``}>${v(t.name)}</option>`)].join(``);return`
    <section class="card ses-panel">
      <div class="home-ov-head">
        <h2>Sessioni programmate</h2>
        <span class="badge">${t.length}</span>
      </div>
      ${t.length?`<div class="ses-items-grid">
              ${t.map(t=>{let n=t.subjects?.color||`#4f8cff`,r=(t.session_items||[]).map(e=>e.program_items?.title).filter(Boolean),i=[t.planned_date?E(t.planned_date):`Da datare`,t.planned_start?t.planned_start.slice(0,5):``,t.planned_end?`–${t.planned_end.slice(0,5)}`:``].filter(Boolean).join(` `);return`
                    <div class="ses-item" style="--c:${v(n)}">
                      <div class="ses-item-main">
                        <strong>${v(t.subjects?.name||`Sessione di studio`)}</strong>
                        <span class="muted">${v(i)}${r.length?` · ${r.map(v).join(`, `)}`:``}</span>
                        ${t.notes?`<small class="muted">${v(t.notes)}</small>`:``}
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
        <input type="date" name="planned_date" value="${D()}" aria-label="Data" />
        <input type="time" name="planned_start" aria-label="Ora inizio" />
        <input type="time" name="planned_end" aria-label="Ora fine" />
        <input type="text" name="notes" placeholder="Obiettivo / nota (facoltativo)" />
        <button type="submit" class="bento-primary-btn">+ Programma</button>
      </form>
    </section>
  `}function L(e){let t=e.sessions.filter(e=>e.status===`completed`);return`
    <section class="card ses-panel">
      <div class="home-ov-head">
        <h2>Storico sessioni</h2>
        <span class="badge">${t.length}</span>
      </div>
      ${t.length?`<div class="ses-arch-grid">
              ${t.map(e=>{let t=e.subjects?.color||`#4f8cff`,n=(e.session_items||[]).map(e=>e.program_items?.title).filter(Boolean),r=E(e.ended_at||e.started_at||e.created_at);return`
                    <details class="ses-arch" style="--c:${v(t)}">
                      <summary>
                        <span class="dot" style="background:${v(t)}"></span>
                        <strong>${v(e.subjects?.name||`Sessione libera`)}</strong>
                        <span class="muted">${v(r)}</span>
                        <span class="badge">${T(e.duration_minutes)}</span>
                        ${e.comprehension_rating?`<span class="badge">${e.comprehension_rating}/5</span>`:``}
                      </summary>
                      <div class="ses-arch-body">
                        ${n.length?`<p><strong>Argomenti:</strong> ${n.map(v).join(`, `)}</p>`:``}
                        ${e.activity_types?.length?`<p><strong>Attività:</strong> ${e.activity_types.map(v).join(`, `)}</p>`:``}
                        ${e.difficulties?`<p><strong>Difficoltà:</strong> ${v(e.difficulties)}</p>`:``}
                        ${e.to_review?`<p><strong>Da rivedere:</strong> ${v(e.to_review)}</p>`:``}
                        ${e.notes?`<p><strong>Note:</strong> ${v(e.notes)}</p>`:``}
                        <button type="button" class="ghost day-mini-btn" data-arch-del="${e.id}">Elimina dallo storico</button>
                      </div>
                    </details>
                  `}).join(``)}
            </div>`:`<p class="muted st-empty">Nessuna sessione completata registrata.</p>`}
    </section>
  `}function R(n,i,a,o){o.tickTimer&&=(clearInterval(o.tickTimer),null),M(n,i,o);let s=F(o);a.innerHTML=`
    ${o.error?`<p class="muted tt-err">${v(o.error)}</p>`:``}
    <div class="ses-main-split">
      <div class="bento-col ses-col-left">
        ${P(o)}
        ${s}
      </div>
      <div class="bento-col ses-col-right">
        ${I(o)}
      </div>
    </div>
    ${L(o)}
  `,o.active?.status===`running`&&(o.tickTimer=setInterval(()=>{if(!a.isConnected){clearInterval(o.tickTimer),o.tickTimer=null;return}let e=a.querySelector(`#ses-clock`);e&&(e.textContent=w(C(o.active)))},500));let c=a.querySelector(`#ses-guided-subject`);c&&c.addEventListener(`change`,()=>{o.guidedSubjectId=c.value,R(n,i,a,o)}),a.querySelector(`#ses-start-free`)?.addEventListener(`click`,()=>{o.active=N({mode:`free`,subjectId:null}),R(n,i,a,o)}),a.querySelector(`#ses-guided-form`)?.addEventListener(`submit`,e=>{e.preventDefault();let t=e.target,r=[...t.querySelectorAll(`[name="item_id"]:checked`)].map(e=>e.value),s=[...t.querySelectorAll(`[name="activity_type"]:checked`)].map(e=>e.value);o.active=N({mode:`guided`,subjectId:t.subject_id.value||null,itemIds:r,activityTypes:s}),R(n,i,a,o)}),a.querySelector(`#ses-pause`)?.addEventListener(`click`,()=>{let e=o.active.segments,t=e[e.length-1];t&&!t.end&&(t.end=Date.now()),o.active.status=`paused`,S(o.active),R(n,i,a,o)}),a.querySelector(`#ses-resume`)?.addEventListener(`click`,()=>{o.active.segments.push({start:Date.now(),end:null}),o.active.status=`running`,S(o.active),R(n,i,a,o)}),a.querySelector(`#ses-finish`)?.addEventListener(`click`,()=>{let e=o.active.segments,t=e[e.length-1];t&&!t.end&&(t.end=Date.now()),o.active.status=`summary`,S(o.active),R(n,i,a,o)}),a.querySelector(`#ses-cancel`)?.addEventListener(`click`,async()=>{await _(`Annullare la sessione in corso?`)&&(o.active=null,S(null),R(n,i,a,o))});let d=a.querySelector(`#ses-sum-subject`);d&&d.addEventListener(`change`,()=>{o.active.subjectId=d.value||null,o.active.itemIds=[],S(o.active),R(n,i,a,o)}),a.querySelector(`#ses-back-timer`)?.addEventListener(`click`,()=>{o.active.segments.push({start:Date.now(),end:null}),o.active.status=`running`,S(o.active),R(n,i,a,o)}),a.querySelector(`#ses-discard`)?.addEventListener(`click`,async()=>{await _(`Scartare la sessione senza salvarla?`)&&(o.active=null,S(null),R(n,i,a,o))});let f=a.querySelector(`#ses-summary-form`);f?.addEventListener(`change`,e=>{let t=e.target;if(t.name===`item_id`){let e=[...f.querySelectorAll(`[name="item_id"]`)],n=r=>{for(let i of e)i.dataset.parent===r&&(i.checked=t.checked,n(i.value))};n(t.value)}else t.id===`ses-sum-rating`?f.querySelectorAll(`[data-item-rating]`).forEach(e=>{e.dataset.touched||(e.value=t.value)}):t.dataset.itemRating&&(t.dataset.touched=`1`)}),f?.addEventListener(`submit`,async r=>{r.preventDefault();let s=r.target,c=s.comprehension_rating.value?Number(s.comprehension_rating.value):null,d=[...s.querySelectorAll(`[name="item_id"]:checked`)].map(e=>{let t=s.querySelector(`[data-item-rating="${e.value}"]`);return{id:e.value,rating:t?.value?Number(t.value):c}}),f=[...s.querySelectorAll(`[name="activity_type"]:checked`)].map(e=>e.value),p={subject_id:s.subject_id.value||null,mode:o.active.mode,status:`completed`,started_at:new Date(o.active.startedAt).toISOString(),ended_at:new Date().toISOString(),duration_minutes:Number(s.duration_minutes.value)||1,activity_types:f,comprehension_rating:c,difficulties:s.difficulties.value.trim()||null,to_review:s.to_review.value.trim()||null,notes:s.notes.value.trim()||null};try{o.active.plannedId?await t(o.active.plannedId,p,d):await u(p,d),await A(o.items,d);let r=[...s.querySelectorAll(`[name="done_task_id"]:checked`)].map(e=>e.value);for(let t of r){await l(t,{is_done:!0});let n=(o.tasks||[]).find(e=>e.id===t);for(let t of n?.task_subitems||[])t.is_done||await e(t.id,{is_done:!0})}o.active=null,S(null),o.error=``,await j(o),R(n,i,a,o)}catch(e){o.error=`Errore salvataggio: `+e.message,R(n,i,a,o)}});let p=O(o.subjects,o.items,o.exams,o.sessions,o.dismissed),m=new Map(p.map(e=>[e.key,e]));a.querySelectorAll(`[data-sug-start]`).forEach(e=>e.addEventListener(`click`,()=>{let t=m.get(e.dataset.sugStart);t&&(o.active=N({mode:`guided`,subjectId:t.subjectId,itemIds:t.itemIds,notes:t.title}),R(n,i,a,o))})),a.querySelectorAll(`[data-sug-plan]`).forEach(e=>e.addEventListener(`click`,async()=>{let t=m.get(e.dataset.sugPlan);if(t)try{await u({subject_id:t.subjectId,mode:`guided`,status:`planned`,planned_date:D(),notes:t.title},t.itemIds),o.dismissed.add(t.key),await j(o),R(n,i,a,o)}catch(e){o.error=`Errore: `+e.message,R(n,i,a,o)}})),a.querySelectorAll(`[data-sug-dismiss]`).forEach(e=>e.addEventListener(`click`,()=>{o.dismissed.add(e.dataset.sugDismiss),R(n,i,a,o)})),a.querySelector(`#ses-plan-form`)?.addEventListener(`submit`,async e=>{e.preventDefault();let t=e.target;try{await u({subject_id:t.subject_id.value||null,mode:`guided`,status:`planned`,planned_date:t.planned_date.value||null,planned_start:t.planned_start.value||null,planned_end:t.planned_end.value||null,notes:t.notes.value.trim()||null}),await j(o),R(n,i,a,o)}catch(e){o.error=`Errore: `+e.message,R(n,i,a,o)}}),a.querySelectorAll(`[data-plan-start]`).forEach(e=>e.addEventListener(`click`,()=>{let t=o.sessions.find(t=>t.id===e.dataset.planStart);t&&(o.active=N({plannedId:t.id,mode:t.mode||`guided`,subjectId:t.subject_id,itemIds:(t.session_items||[]).map(e=>e.program_item_id),notes:t.notes||``}),R(n,i,a,o))})),a.querySelectorAll(`[data-plan-del], [data-arch-del]`).forEach(e=>e.addEventListener(`click`,async()=>{let t=e.dataset.planDel||e.dataset.archDel;if(await _(`Eliminare questa sessione?`))try{await r(t),await j(o),R(n,i,a,o)}catch(e){o.error=`Errore: `+e.message,R(n,i,a,o)}}))}export{k as renderSessions};