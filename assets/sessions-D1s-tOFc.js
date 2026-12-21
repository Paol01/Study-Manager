import{K as e,M as t,Mt as n,V as r,et as i,ft as a,jt as o,kt as s,m as c,mt as l,q as u,t as d,ut as f,wt as p}from"./database-1TtP1bZm.js";import{s as m}from"./calculations-CkTRocv9.js";import{i as h,o as g,r as _,t as v}from"./confirm-CVw7z2r4.js";import{t as y}from"./index-dTVke-3L.js";var b=`sm-active-session`,x=[`Studio teorico`,`Riscrittura appunti`,`Revisione`,`Esercizi`,`Dimostrazioni`,`Comprensione`,`Riproduzione`,`Ripasso programmato`];function S(){try{let e=localStorage.getItem(b);return e?JSON.parse(e):null}catch{return null}}function C(e){try{e?localStorage.setItem(b,JSON.stringify(e)):localStorage.removeItem(b)}catch{}}function w(e){if(!e||!Array.isArray(e.segments))return 0;let t=Date.now();return e.segments.reduce((e,n)=>e+Math.max(0,(n.end??t)-n.start),0)}function T(e){let t=Math.floor(e/1e3);return[Math.floor(t/3600),Math.floor(t%3600/60),t%60].map(e=>String(e).padStart(2,`0`)).join(`:`)}function E(e){if(!e)return`0 min`;let t=Math.floor(e/60),n=e%60;return t?n?`${t}h ${n}m`:`${t}h`:`${n} min`}function D(e){if(!e)return``;let t=h(e),[n,r,i]=t.split(`-`).map(Number);return!n||!r||!i?t:`${i} ${_[r-1].slice(0,3).toLowerCase()} ${n}`}function O(){let e=new Date;return g(e.getFullYear(),e.getMonth(),e.getDate())}function k(e,t,n,r,i){let a=[],o=new Date,s=new Date(o.getFullYear(),o.getMonth(),o.getDate(),12,0,0),c=new Map(e.map(e=>[e.id,e]));for(let e of n){if(e.status===`passed`)continue;let n=[...e.exam_appointments||[]].filter(e=>e.outcome===`scheduled`).sort((e,t)=>e.exam_date.localeCompare(t.exam_date)).find(e=>new Date(e.exam_date+`T12:00:00`)>=s);if(!n)continue;let r=Math.round((new Date(n.exam_date+`T12:00:00`)-s)/864e5);if(r>21)continue;let o=`exam-${e.id}`;if(i.has(o))continue;let l=e.subject_id?c.get(e.subject_id):null,u=e.subject_id?t.filter(t=>t.subject_id===e.subject_id&&(t.status===`to_consolidate`||t.status===`in_progress`||t.status===`not_started`)).slice(0,3):[];a.push({key:o,title:`Prepara esame: ${e.title}`,reason:r===0?`Appello oggi`:r===1?`Appello domani`:`Appello tra ${r} giorni`,subjectId:l?.id||null,color:l?.color||`#4f8cff`,itemIds:u.map(e=>e.id),itemLabels:u.map(e=>e.title)})}let l=new Set(r.filter(e=>e.status===`completed`).slice(0,5).map(e=>e.subject_id).filter(Boolean));for(let n of e){let e=t.filter(e=>e.subject_id===n.id),r=e.filter(e=>e.status===`to_consolidate`),o=e.filter(e=>e.status===`not_started`),s=`subj-${n.id}`;if(!i.has(s)){if(r.length){let e=r.slice(0,3);a.push({key:s,title:`Consolida ${n.name}`,reason:`${r.length} argomenti da consolidare`,subjectId:n.id,color:n.color,itemIds:e.map(e=>e.id),itemLabels:e.map(e=>e.title)})}else if(o.length&&!l.has(n.id)){let e=o.slice(0,2);a.push({key:s,title:`Riprendi ${n.name}`,reason:`${o.length} argomenti non ancora iniziati`,subjectId:n.id,color:n.color,itemIds:e.map(e=>e.id),itemLabels:e.map(e=>e.title)})}}}return a.slice(0,5)}async function A(e){e.innerHTML=`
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
  `;let t=e.querySelector(`#ses-status`),n=e.querySelector(`#ses-hero-stats`),r=e.querySelector(`#ses-body`);try{let e={subjects:[],items:[],exams:[],sessions:[],tasks:[],dismissed:new Set,active:S(),guidedSubjectId:``,plannedSubjectId:``,error:``,tickTimer:null};await M(e),N(t,n,e),z(t,n,r,e)}catch(e){t.textContent=`Errore: `+e.message}}async function j(e,t){let n=new Map(e.map(e=>[e.id,e])),i=new Set(e.map(e=>e.parent_id).filter(Boolean)),a=t.filter(e=>n.has(e.id)&&!i.has(e.id)).map(e=>({id:e.id,patch:m(n.get(e.id),e.rating)})).filter(e=>e.patch);if(!a.length)return;let o=await r().catch(()=>({low:1}));for(let{id:e,patch:t}of a)await p(e,t),d.has(t.status)&&await l(e,t.status,o.low).catch(()=>null)}async function M(t){let[n,r,o,s,c]=await Promise.all([u(),e(),i(),f(),a().catch(()=>[])]);t.subjects=n,t.items=r,t.exams=o,t.sessions=s,t.tasks=c,!t.guidedSubjectId&&n.length&&(t.guidedSubjectId=n[0].id),!t.plannedSubjectId&&n.length&&(t.plannedSubjectId=n[0].id)}function N(e,t,n){let r=n.sessions.filter(e=>e.status===`completed`),i=r.reduce((e,t)=>e+(t.duration_minutes||0),0),a=n.sessions.filter(e=>e.status===`planned`).length,o=Date.now()-6048e5,s=r.filter(e=>new Date(e.ended_at||e.started_at||e.created_at).getTime()>=o).reduce((e,t)=>e+(t.duration_minutes||0),0);if(e.textContent=r.length?`Ultimi 7 giorni: ${E(s)} di studio`:`Nessuna sessione svolta finora`,t){let e=n.active?.status===`running`?`In corso`:n.active?.status===`paused`?`In pausa`:n.active?.status===`summary`?`Riepilogo`:`Pronto`;t.innerHTML=`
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
  `}function z(e,r,i,a){a.tickTimer&&=(clearInterval(a.tickTimer),null),N(e,r,a);let l=I(a);i.innerHTML=`
    ${a.error?`<p class="muted tt-err">${y(a.error)}</p>`:``}
    <div class="ses-main-split">
      <div class="bento-col ses-col-left">
        ${F(a)}
        ${l}
      </div>
      <div class="bento-col ses-col-right">
        ${L(a)}
      </div>
    </div>
    ${R(a)}
  `,a.active?.status===`running`&&(a.tickTimer=setInterval(()=>{if(!i.isConnected){clearInterval(a.tickTimer),a.tickTimer=null;return}let e=i.querySelector(`#ses-clock`);e&&(e.textContent=T(w(a.active)))},500));let u=i.querySelector(`#ses-guided-subject`);u&&u.addEventListener(`change`,()=>{a.guidedSubjectId=u.value,z(e,r,i,a)}),i.querySelector(`#ses-start-free`)?.addEventListener(`click`,()=>{a.active=P({mode:`free`,subjectId:null}),z(e,r,i,a)}),i.querySelector(`#ses-guided-form`)?.addEventListener(`submit`,t=>{t.preventDefault();let n=t.target,o=[...n.querySelectorAll(`[name="item_id"]:checked`)].map(e=>e.value),s=[...n.querySelectorAll(`[name="activity_type"]:checked`)].map(e=>e.value);a.active=P({mode:`guided`,subjectId:n.subject_id.value||null,itemIds:o,activityTypes:s}),z(e,r,i,a)}),i.querySelector(`#ses-pause`)?.addEventListener(`click`,()=>{let t=a.active.segments,n=t[t.length-1];n&&!n.end&&(n.end=Date.now()),a.active.status=`paused`,C(a.active),z(e,r,i,a)}),i.querySelector(`#ses-resume`)?.addEventListener(`click`,()=>{a.active.segments.push({start:Date.now(),end:null}),a.active.status=`running`,C(a.active),z(e,r,i,a)}),i.querySelector(`#ses-finish`)?.addEventListener(`click`,()=>{let t=a.active.segments,n=t[t.length-1];n&&!n.end&&(n.end=Date.now()),a.active.status=`summary`,C(a.active),z(e,r,i,a)}),i.querySelector(`#ses-cancel`)?.addEventListener(`click`,async()=>{await v(`Annullare la sessione in corso?`)&&(a.active=null,C(null),z(e,r,i,a))});let d=i.querySelector(`#ses-sum-subject`);d&&d.addEventListener(`change`,()=>{a.active.subjectId=d.value||null,a.active.itemIds=[],C(a.active),z(e,r,i,a)}),i.querySelector(`#ses-back-timer`)?.addEventListener(`click`,()=>{a.active.segments.push({start:Date.now(),end:null}),a.active.status=`running`,C(a.active),z(e,r,i,a)}),i.querySelector(`#ses-discard`)?.addEventListener(`click`,async()=>{await v(`Scartare la sessione senza salvarla?`)&&(a.active=null,C(null),z(e,r,i,a))});let f=i.querySelector(`#ses-summary-form`);f?.addEventListener(`change`,e=>{let t=e.target;if(t.name===`item_id`){let e=[...f.querySelectorAll(`[name="item_id"]`)],n=r=>{for(let i of e)i.dataset.parent===r&&(i.checked=t.checked,n(i.value))};n(t.value)}else t.id===`ses-sum-rating`?f.querySelectorAll(`[data-item-rating]`).forEach(e=>{e.dataset.touched||(e.value=t.value)}):t.dataset.itemRating&&(t.dataset.touched=`1`)}),f?.addEventListener(`submit`,async t=>{t.preventDefault();let l=t.target;l.querySelectorAll(`[type="submit"]`).forEach(e=>e.disabled=!0);let u=l.comprehension_rating.value?Number(l.comprehension_rating.value):null,d=[...l.querySelectorAll(`[name="item_id"]:checked`)].map(e=>{let t=l.querySelector(`[data-item-rating="${e.value}"]`);return{id:e.value,rating:t?.value?Number(t.value):u}}),f=[...l.querySelectorAll(`[name="activity_type"]:checked`)].map(e=>e.value),p={subject_id:l.subject_id.value||null,mode:a.active.mode,status:`completed`,started_at:new Date(a.active.startedAt).toISOString(),ended_at:new Date().toISOString(),duration_minutes:Number(l.duration_minutes.value)||1,activity_types:f,comprehension_rating:u,difficulties:l.difficulties.value.trim()||null,to_review:l.to_review.value.trim()||null,notes:l.notes.value.trim()||null};try{a.active.plannedId?await s(a.active.plannedId,p,d):await c(p,d),await j(a.items,d);let t=[...l.querySelectorAll(`[name="done_task_id"]:checked`)].map(e=>e.value);for(let e of t){await o(e,{is_done:!0});let t=(a.tasks||[]).find(t=>t.id===e);for(let e of t?.task_subitems||[])e.is_done||await n(e.id,{is_done:!0})}a.active=null,C(null),a.error=``,await M(a),z(e,r,i,a)}catch(t){a.error=`Errore salvataggio: `+t.message,z(e,r,i,a)}});let p=k(a.subjects,a.items,a.exams,a.sessions,a.dismissed),m=new Map(p.map(e=>[e.key,e]));i.querySelectorAll(`[data-sug-start]`).forEach(t=>t.addEventListener(`click`,()=>{let n=m.get(t.dataset.sugStart);n&&(a.active=P({mode:`guided`,subjectId:n.subjectId,itemIds:n.itemIds,notes:n.title}),z(e,r,i,a))})),i.querySelectorAll(`[data-sug-plan]`).forEach(t=>t.addEventListener(`click`,async()=>{let n=m.get(t.dataset.sugPlan);if(n&&!t.disabled){t.disabled=!0;try{await c({subject_id:n.subjectId,mode:`guided`,status:`planned`,planned_date:O(),notes:n.title},n.itemIds),a.dismissed.add(n.key),await M(a),z(e,r,i,a)}catch(t){a.error=`Errore: `+t.message,z(e,r,i,a)}}})),i.querySelectorAll(`[data-sug-dismiss]`).forEach(t=>t.addEventListener(`click`,()=>{a.dismissed.add(t.dataset.sugDismiss),z(e,r,i,a)})),i.querySelector(`#ses-plan-form`)?.addEventListener(`submit`,async t=>{t.preventDefault();let n=t.target;try{await c({subject_id:n.subject_id.value||null,mode:`guided`,status:`planned`,planned_date:n.planned_date.value||null,planned_start:n.planned_start.value||null,planned_end:n.planned_end.value||null,notes:n.notes.value.trim()||null}),await M(a),z(e,r,i,a)}catch(t){a.error=`Errore: `+t.message,z(e,r,i,a)}}),i.querySelectorAll(`[data-plan-start]`).forEach(t=>t.addEventListener(`click`,()=>{let n=a.sessions.find(e=>e.id===t.dataset.planStart);n&&(a.active=P({plannedId:n.id,mode:n.mode||`guided`,subjectId:n.subject_id,itemIds:(n.session_items||[]).map(e=>e.program_item_id),notes:n.notes||``}),z(e,r,i,a))})),i.querySelectorAll(`[data-plan-del], [data-arch-del]`).forEach(n=>n.addEventListener(`click`,async()=>{let o=n.dataset.planDel||n.dataset.archDel;if(await v(`Eliminare questa sessione?`))try{await t(o),await M(a),z(e,r,i,a)}catch(t){a.error=`Errore: `+t.message,z(e,r,i,a)}}))}export{A as renderSessions};