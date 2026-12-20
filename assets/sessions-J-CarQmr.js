import{At as e,Ct as t,K as n,M as r,Ot as i,V as a,dt as o,et as s,jt as c,lt as l,m as u,pt as d,q as f,t as p}from"./database-sEftyrsx.js";import{s as m}from"./calculations-CkTRocv9.js";import{i as h,o as g,r as _,t as v}from"./confirm-DYNaxy8u.js";import{t as y}from"./index-DPtrEf4b.js";var b=`sm-active-session`,x=[`Studio teorico`,`Riscrittura appunti`,`Revisione`,`Esercizi`,`Dimostrazioni`,`Comprensione`,`Riproduzione`,`Ripasso programmato`];function S(){try{let e=localStorage.getItem(b);return e?JSON.parse(e):null}catch{return null}}function C(e){try{e?localStorage.setItem(b,JSON.stringify(e)):localStorage.removeItem(b)}catch{}}function w(e){if(!e||!Array.isArray(e.segments))return 0;let t=Date.now();return e.segments.reduce((e,n)=>e+Math.max(0,(n.end??t)-n.start),0)}function T(e){let t=Math.floor(e/1e3);return[Math.floor(t/3600),Math.floor(t%3600/60),t%60].map(e=>String(e).padStart(2,`0`)).join(`:`)}function E(e){if(!e)return`0 min`;let t=Math.floor(e/60),n=e%60;return t?n?`${t}h ${n}m`:`${t}h`:`${n} min`}function D(e){if(!e)return``;let t=h(e),[n,r,i]=t.split(`-`).map(Number);return!n||!r||!i?t:`${i} ${_[r-1].slice(0,3).toLowerCase()} ${n}`}function O(){let e=new Date;return g(e.getFullYear(),e.getMonth(),e.getDate())}function k(e,t,n,r,i){let a=[],o=new Date,s=new Date(o.getFullYear(),o.getMonth(),o.getDate(),12,0,0),c=new Map(e.map(e=>[e.id,e]));for(let e of n){if(e.status===`passed`)continue;let n=[...e.exam_appointments||[]].filter(e=>e.outcome===`scheduled`).sort((e,t)=>e.exam_date.localeCompare(t.exam_date)).find(e=>new Date(e.exam_date+`T12:00:00`)>=s);if(!n)continue;let r=Math.round((new Date(n.exam_date+`T12:00:00`)-s)/864e5);if(r>21)continue;let o=`exam-${e.id}`;if(i.has(o))continue;let l=e.subject_id?c.get(e.subject_id):null,u=e.subject_id?t.filter(t=>t.subject_id===e.subject_id&&(t.status===`to_consolidate`||t.status===`in_progress`||t.status===`not_started`)).slice(0,3):[];a.push({key:o,title:`Prepara esame: ${e.title}`,reason:r===0?`Appello oggi`:r===1?`Appello domani`:`Appello tra ${r} giorni`,subjectId:l?.id||null,color:l?.color||`#4f8cff`,itemIds:u.map(e=>e.id),itemLabels:u.map(e=>e.title)})}let l=new Set(r.filter(e=>e.status===`completed`).slice(0,5).map(e=>e.subject_id).filter(Boolean));for(let n of e){let e=t.filter(e=>e.subject_id===n.id),r=e.filter(e=>e.status===`to_consolidate`),o=e.filter(e=>e.status===`not_started`),s=`subj-${n.id}`;if(!i.has(s)){if(r.length){let e=r.slice(0,3);a.push({key:s,title:`Consolida ${n.name}`,reason:`${r.length} argomenti da consolidare`,subjectId:n.id,color:n.color,itemIds:e.map(e=>e.id),itemLabels:e.map(e=>e.title)})}else if(o.length&&!l.has(n.id)){let e=o.slice(0,2);a.push({key:s,title:`Riprendi ${n.name}`,reason:`${o.length} argomenti non ancora iniziati`,subjectId:n.id,color:n.color,itemIds:e.map(e=>e.id),itemLabels:e.map(e=>e.title)})}}}return a.slice(0,5)}async function A(e){e.innerHTML=`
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
  `;let t=e.querySelector(`#ses-status`),n=e.querySelector(`#ses-hero-stats`),r=e.querySelector(`#ses-body`);try{let e={subjects:[],items:[],exams:[],sessions:[],tasks:[],dismissed:new Set,active:S(),guidedSubjectId:``,plannedSubjectId:``,error:``,tickTimer:null};await M(e),N(t,n,e),z(t,n,r,e)}catch(e){t.textContent=`Errore: `+e.message}}async function j(e,n){let r=new Map(e.map(e=>[e.id,e])),i=new Set(e.map(e=>e.parent_id).filter(Boolean)),o=n.filter(e=>r.has(e.id)&&!i.has(e.id)).map(e=>({id:e.id,patch:m(r.get(e.id),e.rating)})).filter(e=>e.patch);if(!o.length)return;let s=await a().catch(()=>({low:1}));for(let{id:e,patch:n}of o)await t(e,n),p.has(n.status)&&await d(e,n.status,s.low).catch(()=>null)}async function M(e){let[t,r,i,a,c]=await Promise.all([f(),n(),s(),l(),o().catch(()=>[])]);e.subjects=t,e.items=r,e.exams=i,e.sessions=a,e.tasks=c,!e.guidedSubjectId&&t.length&&(e.guidedSubjectId=t[0].id),!e.plannedSubjectId&&t.length&&(e.plannedSubjectId=t[0].id)}function N(e,t,n){let r=n.sessions.filter(e=>e.status===`completed`),i=r.reduce((e,t)=>e+(t.duration_minutes||0),0),a=n.sessions.filter(e=>e.status===`planned`).length,o=Date.now()-6048e5,s=r.filter(e=>new Date(e.ended_at||e.started_at||e.created_at).getTime()>=o).reduce((e,t)=>e+(t.duration_minutes||0),0);if(e.textContent=r.length?`Ultimi 7 giorni: ${E(s)} di studio`:`Nessuna sessione svolta finora`,t){let e=n.active?.status===`running`?`In corso`:n.active?.status===`paused`?`In pausa`:n.active?.status===`summary`?`Riepilogo`:`Pronto`;t.innerHTML=`
      <span><strong>${r.length}</strong> svolte</span>
      <span><strong>${E(i)}</strong> totali</span>
      <span><strong>${a}</strong> programmate</span>
      <span><strong>${e}</strong> timer</span>
    `,t.hidden=!1}}function P({plannedId:e=null,mode:t=`guided`,subjectId:n=null,itemIds:r=[],activityTypes:i=[],notes:a=``}){let o=Date.now(),s={plannedId:e,mode:t,subjectId:n,itemIds:r,activityTypes:i,notes:a,startedAt:o,segments:[{start:o,end:null}],status:`running`};return C(s),s}function F(e){let t=e.active;if(!t){let t=[`<option value="">Nessuna materia (generica)</option>`,...e.subjects.map(t=>`<option value="${t.id}" ${t.id===e.guidedSubjectId?`selected`:``}>${y(t.name)}</option>`)].join(``),n=e.items.filter(t=>t.subject_id===e.guidedSubjectId);return`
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
                         <span>${y(e.title)}</span>
                       </label>
                     `).join(``)}
                   </div>
                 </div>`:``}
          <div class="ses-checklist">
            <span class="muted">Attività previste (facoltativo):</span>
            <div class="ses-chips">
              ${x.map(e=>`
                <label class="ses-chip">
                  <input type="checkbox" name="activity_type" value="${y(e)}" />
                  <span>${y(e)}</span>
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
          ${n?`<span class="ses-subj-pill"><span class="dot" style="background:${y(n.color)}"></span>${y(n.name)}</span>`:``}
        </div>
        <div class="ses-clock" id="ses-clock">${T(w(t))}</div>
        ${i.length?`<p class="muted ses-active-topics">${i.map(e=>y(e)).join(` · `)}</p>`:``}
        <div class="row ses-timer-actions">
          ${r?`<button type="button" id="ses-pause">Pausa</button>`:`<button type="button" id="ses-resume">Riprendi</button>`}
          <button type="button" class="ghost" id="ses-finish">Termina</button>
          <button type="button" class="ghost" id="ses-cancel">Annulla</button>
        </div>
      </section>
    `}let r=Math.max(1,Math.round(w(t)/6e4)),i=t.subjectId||``,a=e.items.filter(e=>e.subject_id===i),o=new Set(a.map(e=>e.parent_id).filter(Boolean));return`
    <section class="card ses-summary-card">
      <h2>Riepilogo sessione</h2>
      <form id="ses-summary-form" class="stack">
        <div class="row">
          <select name="subject_id" id="ses-sum-subject" aria-label="Materia">
            <option value="">Nessuna materia</option>
            ${e.subjects.map(e=>`<option value="${e.id}" ${e.id===i?`selected`:``}>${y(e.name)}</option>`).join(``)}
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
                         <span>${y(e.title)}</span>
                         ${n?``:`<select class="ses-chip-rate" data-item-rating="${e.id}" aria-label="Voto per ${y(e.title)}">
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
            ${x.map(e=>`
              <label class="ses-chip">
                <input type="checkbox" name="activity_type" value="${y(e)}" ${(t.activityTypes||[]).includes(e)?`checked`:``} />
                <span>${y(e)}</span>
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
                      <span>${y(e.title)}</span>
                    </label>
                  `).join(``)}
                </div>
              </div>
            `:``})()}

        <input type="text" name="difficulties" placeholder="Difficoltà incontrate (facoltativo)" />
        <input type="text" name="to_review" placeholder="Concetti da rivedere (facoltativo)" />
        <textarea name="notes" rows="2" placeholder="Annotazioni sulla sessione (facoltativo)">${y(t.notes||``)}</textarea>

        <div class="row">
          <button type="submit" class="bento-primary-btn">Salva sessione</button>
          <button type="button" class="ghost" id="ses-back-timer">Riprendi timer</button>
          <button type="button" class="ghost" id="ses-discard">Scarta</button>
        </div>
      </form>
    </section>
  `}function I(e){let t=k(e.subjects,e.items,e.exams,e.sessions,e.dismissed);return t.length?`
    <section class="card ses-panel">
      <div class="home-ov-head">
        <h2>Sessioni suggerite</h2>
        <span class="badge">${t.length}</span>
      </div>
      <div class="ses-items-grid">
        ${t.map(e=>`
          <div class="ses-item" style="--c:${y(e.color)}">
            <div class="ses-item-main">
              <strong>${y(e.title)}</strong>
              <span class="muted">${y(e.reason)}${e.itemLabels.length?` · ${e.itemLabels.map(y).join(`, `)}`:``}</span>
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
  `:``}function L(e){let t=e.sessions.filter(e=>e.status===`planned`).sort((e,t)=>(e.planned_date||`9`).localeCompare(t.planned_date||`9`)),n=[`<option value="">Materia (facoltativa)</option>`,...e.subjects.map(t=>`<option value="${t.id}" ${t.id===e.plannedSubjectId?`selected`:``}>${y(t.name)}</option>`)].join(``);return`
    <section class="card ses-panel">
      <div class="home-ov-head">
        <h2>Sessioni programmate</h2>
        <span class="badge">${t.length}</span>
      </div>
      ${t.length?`<div class="ses-items-grid">
              ${t.map(t=>{let n=t.subjects?.color||`#4f8cff`,r=(t.session_items||[]).map(e=>e.program_items?.title).filter(Boolean),i=[t.planned_date?D(t.planned_date):`Da datare`,t.planned_start?t.planned_start.slice(0,5):``,t.planned_end?`–${t.planned_end.slice(0,5)}`:``].filter(Boolean).join(` `);return`
                    <div class="ses-item" style="--c:${y(n)}">
                      <div class="ses-item-main">
                        <strong>${y(t.subjects?.name||`Sessione di studio`)}</strong>
                        <span class="muted">${y(i)}${r.length?` · ${r.map(y).join(`, `)}`:``}</span>
                        ${t.notes?`<small class="muted">${y(t.notes)}</small>`:``}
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
        <input type="date" name="planned_date" value="${O()}" aria-label="Data" />
        <input type="time" name="planned_start" aria-label="Ora inizio" />
        <input type="time" name="planned_end" aria-label="Ora fine" />
        <input type="text" name="notes" placeholder="Obiettivo / nota (facoltativo)" aria-label="Obiettivo o nota della sessione" />
        <button type="submit" class="bento-primary-btn">+ Programma</button>
      </form>
    </section>
  `}function R(e){let t=e.sessions.filter(e=>e.status===`completed`);return`
    <section class="card ses-panel">
      <div class="home-ov-head">
        <h2>Storico sessioni</h2>
        <span class="badge">${t.length}</span>
      </div>
      ${t.length?`<div class="ses-arch-grid">
              ${t.map(e=>{let t=e.subjects?.color||`#4f8cff`,n=(e.session_items||[]).map(e=>e.program_items?.title).filter(Boolean),r=D(e.ended_at||e.started_at||e.created_at);return`
                    <details class="ses-arch" style="--c:${y(t)}">
                      <summary>
                        <span class="dot" style="background:${y(t)}"></span>
                        <strong>${y(e.subjects?.name||`Sessione libera`)}</strong>
                        <span class="muted">${y(r)}</span>
                        <span class="badge">${E(e.duration_minutes)}</span>
                        ${e.comprehension_rating?`<span class="badge">${e.comprehension_rating}/5</span>`:``}
                      </summary>
                      <div class="ses-arch-body">
                        ${n.length?`<p><strong>Argomenti:</strong> ${n.map(y).join(`, `)}</p>`:``}
                        ${e.activity_types?.length?`<p><strong>Attività:</strong> ${e.activity_types.map(y).join(`, `)}</p>`:``}
                        ${e.difficulties?`<p><strong>Difficoltà:</strong> ${y(e.difficulties)}</p>`:``}
                        ${e.to_review?`<p><strong>Da rivedere:</strong> ${y(e.to_review)}</p>`:``}
                        ${e.notes?`<p><strong>Note:</strong> ${y(e.notes)}</p>`:``}
                        <button type="button" class="ghost day-mini-btn" data-arch-del="${e.id}">Elimina dallo storico</button>
                      </div>
                    </details>
                  `}).join(``)}
            </div>`:`<p class="muted st-empty">Nessuna sessione completata registrata.</p>`}
    </section>
  `}function z(t,n,a,o){o.tickTimer&&=(clearInterval(o.tickTimer),null),N(t,n,o);let s=I(o);a.innerHTML=`
    ${o.error?`<p class="muted tt-err">${y(o.error)}</p>`:``}
    <div class="ses-main-split">
      <div class="bento-col ses-col-left">
        ${F(o)}
        ${s}
      </div>
      <div class="bento-col ses-col-right">
        ${L(o)}
      </div>
    </div>
    ${R(o)}
  `,o.active?.status===`running`&&(o.tickTimer=setInterval(()=>{if(!a.isConnected){clearInterval(o.tickTimer),o.tickTimer=null;return}let e=a.querySelector(`#ses-clock`);e&&(e.textContent=T(w(o.active)))},500));let l=a.querySelector(`#ses-guided-subject`);l&&l.addEventListener(`change`,()=>{o.guidedSubjectId=l.value,z(t,n,a,o)}),a.querySelector(`#ses-start-free`)?.addEventListener(`click`,()=>{o.active=P({mode:`free`,subjectId:null}),z(t,n,a,o)}),a.querySelector(`#ses-guided-form`)?.addEventListener(`submit`,e=>{e.preventDefault();let r=e.target,i=[...r.querySelectorAll(`[name="item_id"]:checked`)].map(e=>e.value),s=[...r.querySelectorAll(`[name="activity_type"]:checked`)].map(e=>e.value);o.active=P({mode:`guided`,subjectId:r.subject_id.value||null,itemIds:i,activityTypes:s}),z(t,n,a,o)}),a.querySelector(`#ses-pause`)?.addEventListener(`click`,()=>{let e=o.active.segments,r=e[e.length-1];r&&!r.end&&(r.end=Date.now()),o.active.status=`paused`,C(o.active),z(t,n,a,o)}),a.querySelector(`#ses-resume`)?.addEventListener(`click`,()=>{o.active.segments.push({start:Date.now(),end:null}),o.active.status=`running`,C(o.active),z(t,n,a,o)}),a.querySelector(`#ses-finish`)?.addEventListener(`click`,()=>{let e=o.active.segments,r=e[e.length-1];r&&!r.end&&(r.end=Date.now()),o.active.status=`summary`,C(o.active),z(t,n,a,o)}),a.querySelector(`#ses-cancel`)?.addEventListener(`click`,async()=>{await v(`Annullare la sessione in corso?`)&&(o.active=null,C(null),z(t,n,a,o))});let d=a.querySelector(`#ses-sum-subject`);d&&d.addEventListener(`change`,()=>{o.active.subjectId=d.value||null,o.active.itemIds=[],C(o.active),z(t,n,a,o)}),a.querySelector(`#ses-back-timer`)?.addEventListener(`click`,()=>{o.active.segments.push({start:Date.now(),end:null}),o.active.status=`running`,C(o.active),z(t,n,a,o)}),a.querySelector(`#ses-discard`)?.addEventListener(`click`,async()=>{await v(`Scartare la sessione senza salvarla?`)&&(o.active=null,C(null),z(t,n,a,o))});let f=a.querySelector(`#ses-summary-form`);f?.addEventListener(`change`,e=>{let t=e.target;if(t.name===`item_id`){let e=[...f.querySelectorAll(`[name="item_id"]`)],n=r=>{for(let i of e)i.dataset.parent===r&&(i.checked=t.checked,n(i.value))};n(t.value)}else t.id===`ses-sum-rating`?f.querySelectorAll(`[data-item-rating]`).forEach(e=>{e.dataset.touched||(e.value=t.value)}):t.dataset.itemRating&&(t.dataset.touched=`1`)}),f?.addEventListener(`submit`,async r=>{r.preventDefault();let s=r.target;s.querySelectorAll(`[type="submit"]`).forEach(e=>e.disabled=!0);let l=s.comprehension_rating.value?Number(s.comprehension_rating.value):null,d=[...s.querySelectorAll(`[name="item_id"]:checked`)].map(e=>{let t=s.querySelector(`[data-item-rating="${e.value}"]`);return{id:e.value,rating:t?.value?Number(t.value):l}}),f=[...s.querySelectorAll(`[name="activity_type"]:checked`)].map(e=>e.value),p={subject_id:s.subject_id.value||null,mode:o.active.mode,status:`completed`,started_at:new Date(o.active.startedAt).toISOString(),ended_at:new Date().toISOString(),duration_minutes:Number(s.duration_minutes.value)||1,activity_types:f,comprehension_rating:l,difficulties:s.difficulties.value.trim()||null,to_review:s.to_review.value.trim()||null,notes:s.notes.value.trim()||null};try{o.active.plannedId?await i(o.active.plannedId,p,d):await u(p,d),await j(o.items,d);let r=[...s.querySelectorAll(`[name="done_task_id"]:checked`)].map(e=>e.value);for(let t of r){await e(t,{is_done:!0});let n=(o.tasks||[]).find(e=>e.id===t);for(let e of n?.task_subitems||[])e.is_done||await c(e.id,{is_done:!0})}o.active=null,C(null),o.error=``,await M(o),z(t,n,a,o)}catch(e){o.error=`Errore salvataggio: `+e.message,z(t,n,a,o)}});let p=k(o.subjects,o.items,o.exams,o.sessions,o.dismissed),m=new Map(p.map(e=>[e.key,e]));a.querySelectorAll(`[data-sug-start]`).forEach(e=>e.addEventListener(`click`,()=>{let r=m.get(e.dataset.sugStart);r&&(o.active=P({mode:`guided`,subjectId:r.subjectId,itemIds:r.itemIds,notes:r.title}),z(t,n,a,o))})),a.querySelectorAll(`[data-sug-plan]`).forEach(e=>e.addEventListener(`click`,async()=>{let r=m.get(e.dataset.sugPlan);if(r&&!e.disabled){e.disabled=!0;try{await u({subject_id:r.subjectId,mode:`guided`,status:`planned`,planned_date:O(),notes:r.title},r.itemIds),o.dismissed.add(r.key),await M(o),z(t,n,a,o)}catch(e){o.error=`Errore: `+e.message,z(t,n,a,o)}}})),a.querySelectorAll(`[data-sug-dismiss]`).forEach(e=>e.addEventListener(`click`,()=>{o.dismissed.add(e.dataset.sugDismiss),z(t,n,a,o)})),a.querySelector(`#ses-plan-form`)?.addEventListener(`submit`,async e=>{e.preventDefault();let r=e.target;try{await u({subject_id:r.subject_id.value||null,mode:`guided`,status:`planned`,planned_date:r.planned_date.value||null,planned_start:r.planned_start.value||null,planned_end:r.planned_end.value||null,notes:r.notes.value.trim()||null}),await M(o),z(t,n,a,o)}catch(e){o.error=`Errore: `+e.message,z(t,n,a,o)}}),a.querySelectorAll(`[data-plan-start]`).forEach(e=>e.addEventListener(`click`,()=>{let r=o.sessions.find(t=>t.id===e.dataset.planStart);r&&(o.active=P({plannedId:r.id,mode:r.mode||`guided`,subjectId:r.subject_id,itemIds:(r.session_items||[]).map(e=>e.program_item_id),notes:r.notes||``}),z(t,n,a,o))})),a.querySelectorAll(`[data-plan-del], [data-arch-del]`).forEach(e=>e.addEventListener(`click`,async()=>{let i=e.dataset.planDel||e.dataset.archDel;if(await v(`Eliminare questa sessione?`))try{await r(i),await M(o),z(t,n,a,o)}catch(e){o.error=`Errore: `+e.message,z(t,n,a,o)}}))}export{A as renderSessions};