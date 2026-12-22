import{K as e,M as t,Mt as n,V as r,et as i,ft as a,jt as o,kt as s,m as c,mt as l,q as u,t as d,ut as f,wt as p}from"./database-BhY1vtEu.js";import{c as m,i as h,r as g}from"./calculations-BiiBCiSM.js";import{i as _,o as v,r as y,t as b}from"./confirm-BZAqM0l2.js";import{t as x}from"./index-DVwB47iV.js";var S=`sm-active-session`,C=[`Studio teorico`,`Riscrittura appunti`,`Revisione`,`Esercizi`,`Dimostrazioni`,`Comprensione`,`Riproduzione`,`Ripasso programmato`];function w(){try{let e=localStorage.getItem(S);return e?JSON.parse(e):null}catch{return null}}function T(e){try{e?localStorage.setItem(S,JSON.stringify(e)):localStorage.removeItem(S)}catch{}}function E(e){if(!e||!Array.isArray(e.segments))return 0;let t=Date.now();return e.segments.reduce((e,n)=>e+Math.max(0,(n.end??t)-n.start),0)}function D(e){let t=Math.floor(e/1e3);return[Math.floor(t/3600),Math.floor(t%3600/60),t%60].map(e=>String(e).padStart(2,`0`)).join(`:`)}function O(e){if(!e)return`0 min`;let t=Math.floor(e/60),n=e%60;return t?n?`${t}h ${n}m`:`${t}h`:`${n} min`}function k(e){if(!e)return``;let t=_(e),[n,r,i]=t.split(`-`).map(Number);return!n||!r||!i?t:`${i} ${y[r-1].slice(0,3).toLowerCase()} ${n}`}function A(){let e=new Date;return v(e.getFullYear(),e.getMonth(),e.getDate())}function j(e,t,n,r,i){let a=[],o=new Date,s=new Date(o.getFullYear(),o.getMonth(),o.getDate(),12,0,0),c=new Map(e.map(e=>[e.id,e]));for(let e of n){if(e.status===`passed`)continue;let n=[...e.exam_appointments||[]].filter(e=>e.outcome===`scheduled`).sort((e,t)=>e.exam_date.localeCompare(t.exam_date)).find(e=>new Date(e.exam_date+`T12:00:00`)>=s);if(!n)continue;let r=Math.round((new Date(n.exam_date+`T12:00:00`)-s)/864e5);if(r>21)continue;let o=`exam-${e.id}`;if(i.has(o))continue;let l=e.subject_id?c.get(e.subject_id):null,u=e.subject_id?t.filter(t=>t.subject_id===e.subject_id&&(t.status===`to_consolidate`||t.status===`in_progress`||t.status===`not_started`)).slice(0,3):[];a.push({key:o,title:`Prepara esame: ${e.title}`,reason:r===0?`Appello oggi`:r===1?`Appello domani`:`Appello tra ${r} giorni`,subjectId:l?.id||null,color:l?.color||`#4f8cff`,itemIds:u.map(e=>e.id),itemLabels:u.map(e=>e.title)})}let l=new Set(r.filter(e=>e.status===`completed`).slice(0,5).map(e=>e.subject_id).filter(Boolean));for(let n of e){let e=t.filter(e=>e.subject_id===n.id),r=e.filter(e=>e.status===`to_consolidate`),o=e.filter(e=>e.status===`not_started`),s=`subj-${n.id}`;if(!i.has(s)){if(r.length){let e=r.slice(0,3);a.push({key:s,title:`Consolida ${n.name}`,reason:`${r.length} argomenti da consolidare`,subjectId:n.id,color:n.color,itemIds:e.map(e=>e.id),itemLabels:e.map(e=>e.title)})}else if(o.length&&!l.has(n.id)){let e=o.slice(0,2);a.push({key:s,title:`Riprendi ${n.name}`,reason:`${o.length} argomenti non ancora iniziati`,subjectId:n.id,color:n.color,itemIds:e.map(e=>e.id),itemLabels:e.map(e=>e.title)})}}}return a.slice(0,5)}async function M(e){e.innerHTML=`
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
  `;let t=e.querySelector(`#ses-status`),n=e.querySelector(`#ses-hero-stats`),r=e.querySelector(`#ses-body`);try{let e={subjects:[],items:[],exams:[],sessions:[],tasks:[],dismissed:new Set,active:w(),guidedSubjectId:``,plannedSubjectId:``,error:``,tickTimer:null};await P(e),F(t,n,e),H(t,n,r,e)}catch(e){t.textContent=`Errore: `+e.message}}async function N(e,t){let n=new Map(e.map(e=>[e.id,e])),i=new Set(e.map(e=>e.parent_id).filter(Boolean)),a=t.filter(e=>n.has(e.id)&&!i.has(e.id)).map(e=>({id:e.id,patch:m(n.get(e.id),e.rating)})).filter(e=>e.patch);if(!a.length)return;let o=await r().catch(()=>({low:1}));for(let{id:e,patch:t}of a)await p(e,t),d.has(t.status)&&await l(e,t.status,o.low).catch(()=>null)}async function P(t){let[n,r,o,s,c]=await Promise.all([u(),e(),i(),f(),a().catch(()=>[])]);t.subjects=n,t.items=r,t.exams=o,t.sessions=s,t.tasks=c,!t.guidedSubjectId&&n.length&&(t.guidedSubjectId=n[0].id),!t.plannedSubjectId&&n.length&&(t.plannedSubjectId=n[0].id)}function F(e,t,n){let r=n.sessions.filter(e=>e.status===`completed`),i=r.reduce((e,t)=>e+(t.duration_minutes||0),0),a=n.sessions.filter(e=>e.status===`planned`).length,o=Date.now()-6048e5,s=r.filter(e=>new Date(e.ended_at||e.started_at||e.created_at).getTime()>=o).reduce((e,t)=>e+(t.duration_minutes||0),0);if(e.textContent=r.length?`Ultimi 7 giorni: ${O(s)} di studio`:`Nessuna sessione svolta finora`,t){let e=n.active?.status===`running`?`In corso`:n.active?.status===`paused`?`In pausa`:n.active?.status===`summary`?`Riepilogo`:`Pronto`;t.innerHTML=`
      <span><strong>${r.length}</strong> svolte</span>
      <span><strong>${O(i)}</strong> totali</span>
      <span><strong>${a}</strong> programmate</span>
      <span><strong>${e}</strong> timer</span>
    `,t.hidden=!1}}function I({plannedId:e=null,mode:t=`guided`,subjectId:n=null,itemIds:r=[],activityTypes:i=[],notes:a=``}){let o=Date.now(),s={plannedId:e,mode:t,subjectId:n,itemIds:r,activityTypes:i,notes:a,startedAt:o,segments:[{start:o,end:null}],status:`running`};return T(s),s}function L(e,t){return h(g(e.items.filter(e=>e.subject_id===t)))}function R(e){let t=e.active;if(!t){let t=[`<option value="">Nessuna materia (generica)</option>`,...e.subjects.map(t=>`<option value="${t.id}" ${t.id===e.guidedSubjectId?`selected`:``}>${x(t.name)}</option>`)].join(``),n=L(e,e.guidedSubjectId);return`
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
                         <span>${x(e.title)}</span>
                       </label>
                     `).join(``)}
                   </div>
                 </div>`:``}
          <div class="ses-checklist">
            <span class="muted">Attività previste (facoltativo):</span>
            <div class="ses-chips">
              ${C.map(e=>`
                <label class="ses-chip">
                  <input type="checkbox" name="activity_type" value="${x(e)}" />
                  <span>${x(e)}</span>
                </label>
              `).join(``)}
            </div>
          </div>
          <button type="submit" class="bento-primary-btn">Avvia sessione guidata</button>
        </form>
      </section>
    `}let n=e.subjects.find(e=>e.id===t.subjectId);if(t.status===`running`||t.status===`paused`){let r=t.status===`running`,i=L(e,t.subjectId).filter(({item:e})=>(t.itemIds||[]).includes(e.id)).map(({item:e})=>e.title);return`
      <section class="card ses-timer-card">
        <div class="ses-timer-top">
          <span class="badge">${t.mode===`free`?`Sessione libera`:`Sessione guidata`}</span>
          ${n?`<span class="ses-subj-pill"><span class="dot" style="background:${x(n.color)}"></span>${x(n.name)}</span>`:``}
        </div>
        <div class="ses-clock" id="ses-clock">${D(E(t))}</div>
        ${i.length?`<p class="muted ses-active-topics">${i.map(e=>x(e)).join(` · `)}</p>`:``}
        <div class="row ses-timer-actions">
          ${r?`<button type="button" id="ses-pause">Pausa</button>`:`<button type="button" id="ses-resume">Riprendi</button>`}
          <button type="button" class="ghost" id="ses-finish">Termina</button>
          <button type="button" class="ghost" id="ses-cancel">Annulla</button>
        </div>
      </section>
    `}let r=Math.max(1,Math.round(E(t)/6e4)),i=t.subjectId||``,a=L(e,i);return`
    <section class="card ses-summary-card">
      <h2>Riepilogo sessione</h2>
      <form id="ses-summary-form" class="stack">
        <div class="row">
          <select name="subject_id" id="ses-sum-subject" aria-label="Materia">
            <option value="">Nessuna materia</option>
            ${e.subjects.map(e=>`<option value="${e.id}" ${e.id===i?`selected`:``}>${x(e.name)}</option>`).join(``)}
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
                         <span>${x(e.title)}</span>
                         ${r?``:`<select class="ses-chip-rate" data-item-rating="${e.id}" aria-label="Voto per ${x(e.title)}">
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
            ${C.map(e=>`
              <label class="ses-chip">
                <input type="checkbox" name="activity_type" value="${x(e)}" ${(t.activityTypes||[]).includes(e)?`checked`:``} />
                <span>${x(e)}</span>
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
                      <span>${x(e.title)}</span>
                    </label>
                  `).join(``)}
                </div>
              </div>
            `:``})()}

        <input type="text" name="difficulties" placeholder="Difficoltà incontrate (facoltativo)" />
        <input type="text" name="to_review" placeholder="Concetti da rivedere (facoltativo)" />
        <textarea name="notes" rows="2" placeholder="Annotazioni sulla sessione (facoltativo)">${x(t.notes||``)}</textarea>

        <div class="row">
          <button type="submit" class="bento-primary-btn">Salva sessione</button>
          <button type="button" class="ghost" id="ses-back-timer">Riprendi timer</button>
          <button type="button" class="ghost" id="ses-discard">Scarta</button>
        </div>
      </form>
    </section>
  `}function z(e){let t=j(e.subjects,e.items,e.exams,e.sessions,e.dismissed);return t.length?`
    <section class="card ses-panel">
      <div class="home-ov-head">
        <h2>Sessioni suggerite</h2>
        <span class="badge">${t.length}</span>
      </div>
      <div class="ses-items-grid">
        ${t.map(e=>`
          <div class="ses-item" style="--c:${x(e.color)}">
            <div class="ses-item-main">
              <strong>${x(e.title)}</strong>
              <span class="muted">${x(e.reason)}${e.itemLabels.length?` · ${e.itemLabels.map(x).join(`, `)}`:``}</span>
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
  `:``}function B(e){let t=e.sessions.filter(e=>e.status===`planned`).sort((e,t)=>(e.planned_date||`9`).localeCompare(t.planned_date||`9`)),n=[`<option value="">Materia (facoltativa)</option>`,...e.subjects.map(t=>`<option value="${t.id}" ${t.id===e.plannedSubjectId?`selected`:``}>${x(t.name)}</option>`)].join(``);return`
    <section class="card ses-panel">
      <div class="home-ov-head">
        <h2>Sessioni programmate</h2>
        <span class="badge">${t.length}</span>
      </div>
      ${t.length?`<div class="ses-items-grid">
              ${t.map(t=>{let n=t.subjects?.color||`#4f8cff`,r=(t.session_items||[]).map(e=>e.program_items?.title).filter(Boolean),i=[t.planned_date?k(t.planned_date):`Da datare`,t.planned_start?t.planned_start.slice(0,5):``,t.planned_end?`–${t.planned_end.slice(0,5)}`:``].filter(Boolean).join(` `);return`
                    <div class="ses-item" style="--c:${x(n)}">
                      <div class="ses-item-main">
                        <strong>${x(t.subjects?.name||`Sessione di studio`)}</strong>
                        <span class="muted">${x(i)}${r.length?` · ${r.map(x).join(`, `)}`:``}</span>
                        ${t.notes?`<small class="muted">${x(t.notes)}</small>`:``}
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
        <input type="date" name="planned_date" value="${A()}" aria-label="Data" />
        <input type="time" name="planned_start" aria-label="Ora inizio" />
        <input type="time" name="planned_end" aria-label="Ora fine" />
        <input type="text" name="notes" placeholder="Obiettivo / nota (facoltativo)" aria-label="Obiettivo o nota della sessione" />
        <button type="submit" class="bento-primary-btn">+ Programma</button>
      </form>
    </section>
  `}function V(e){let t=e.sessions.filter(e=>e.status===`completed`);return`
    <section class="card ses-panel">
      <div class="home-ov-head">
        <h2>Storico sessioni</h2>
        <span class="badge">${t.length}</span>
      </div>
      ${t.length?`<div class="ses-arch-grid">
              ${t.map(e=>{let t=e.subjects?.color||`#4f8cff`,n=(e.session_items||[]).map(e=>e.program_items?.title).filter(Boolean),r=k(e.ended_at||e.started_at||e.created_at);return`
                    <details class="ses-arch" style="--c:${x(t)}">
                      <summary>
                        <span class="dot" style="background:${x(t)}"></span>
                        <strong>${x(e.subjects?.name||`Sessione libera`)}</strong>
                        <span class="muted">${x(r)}</span>
                        <span class="badge">${O(e.duration_minutes)}</span>
                        ${e.comprehension_rating?`<span class="badge">${e.comprehension_rating}/5</span>`:``}
                      </summary>
                      <div class="ses-arch-body">
                        ${n.length?`<p><strong>Argomenti:</strong> ${n.map(x).join(`, `)}</p>`:``}
                        ${e.activity_types?.length?`<p><strong>Attività:</strong> ${e.activity_types.map(x).join(`, `)}</p>`:``}
                        ${e.difficulties?`<p><strong>Difficoltà:</strong> ${x(e.difficulties)}</p>`:``}
                        ${e.to_review?`<p><strong>Da rivedere:</strong> ${x(e.to_review)}</p>`:``}
                        ${e.notes?`<p><strong>Note:</strong> ${x(e.notes)}</p>`:``}
                        <button type="button" class="ghost day-mini-btn" data-arch-del="${e.id}">Elimina dallo storico</button>
                      </div>
                    </details>
                  `}).join(``)}
            </div>`:`<p class="muted st-empty">Nessuna sessione completata registrata.</p>`}
    </section>
  `}function H(e,r,i,a){a.tickTimer&&=(clearInterval(a.tickTimer),null),F(e,r,a);let l=z(a);i.innerHTML=`
    ${a.error?`<p class="muted tt-err">${x(a.error)}</p>`:``}
    <div class="ses-main-split">
      <div class="bento-col ses-col-left">
        ${R(a)}
        ${l}
      </div>
      <div class="bento-col ses-col-right">
        ${B(a)}
      </div>
    </div>
    ${V(a)}
  `,a.active?.status===`running`&&(a.tickTimer=setInterval(()=>{if(!i.isConnected){clearInterval(a.tickTimer),a.tickTimer=null;return}let e=i.querySelector(`#ses-clock`);e&&(e.textContent=D(E(a.active)))},500));let u=i.querySelector(`#ses-guided-subject`);u&&u.addEventListener(`change`,()=>{a.guidedSubjectId=u.value,H(e,r,i,a)}),i.querySelector(`#ses-start-free`)?.addEventListener(`click`,()=>{a.active=I({mode:`free`,subjectId:null}),H(e,r,i,a)}),i.querySelector(`#ses-guided-form`)?.addEventListener(`submit`,t=>{t.preventDefault();let n=t.target,o=[...n.querySelectorAll(`[name="item_id"]:checked`)].map(e=>e.value),s=[...n.querySelectorAll(`[name="activity_type"]:checked`)].map(e=>e.value);a.active=I({mode:`guided`,subjectId:n.subject_id.value||null,itemIds:o,activityTypes:s}),H(e,r,i,a)}),i.querySelector(`#ses-pause`)?.addEventListener(`click`,()=>{let t=a.active.segments,n=t[t.length-1];n&&!n.end&&(n.end=Date.now()),a.active.status=`paused`,T(a.active),H(e,r,i,a)}),i.querySelector(`#ses-resume`)?.addEventListener(`click`,()=>{a.active.segments.push({start:Date.now(),end:null}),a.active.status=`running`,T(a.active),H(e,r,i,a)}),i.querySelector(`#ses-finish`)?.addEventListener(`click`,()=>{let t=a.active.segments,n=t[t.length-1];n&&!n.end&&(n.end=Date.now()),a.active.status=`summary`,T(a.active),H(e,r,i,a)}),i.querySelector(`#ses-cancel`)?.addEventListener(`click`,async()=>{await b(`Annullare la sessione in corso?`)&&(a.active=null,T(null),H(e,r,i,a))});let d=i.querySelector(`#ses-sum-subject`);d&&d.addEventListener(`change`,()=>{a.active.subjectId=d.value||null,a.active.itemIds=[],T(a.active),H(e,r,i,a)}),i.querySelector(`#ses-back-timer`)?.addEventListener(`click`,()=>{a.active.segments.push({start:Date.now(),end:null}),a.active.status=`running`,T(a.active),H(e,r,i,a)}),i.querySelector(`#ses-discard`)?.addEventListener(`click`,async()=>{await b(`Scartare la sessione senza salvarla?`)&&(a.active=null,T(null),H(e,r,i,a))});let f=i.querySelector(`#ses-summary-form`);f?.addEventListener(`change`,e=>{let t=e.target;if(t.name===`item_id`){let e=[...f.querySelectorAll(`[name="item_id"]`)],n=r=>{for(let i of e)i.dataset.parent===r&&(i.checked=t.checked,n(i.value))};n(t.value)}else t.id===`ses-sum-rating`?f.querySelectorAll(`[data-item-rating]`).forEach(e=>{e.dataset.touched||(e.value=t.value)}):t.dataset.itemRating&&(t.dataset.touched=`1`)}),f?.addEventListener(`submit`,async t=>{t.preventDefault();let l=t.target;l.querySelectorAll(`[type="submit"]`).forEach(e=>e.disabled=!0);let u=l.comprehension_rating.value?Number(l.comprehension_rating.value):null,d=[...l.querySelectorAll(`[name="item_id"]:checked`)].map(e=>{let t=l.querySelector(`[data-item-rating="${e.value}"]`);return{id:e.value,rating:t?.value?Number(t.value):u}}),f=[...l.querySelectorAll(`[name="activity_type"]:checked`)].map(e=>e.value),p={subject_id:l.subject_id.value||null,mode:a.active.mode,status:`completed`,started_at:new Date(a.active.startedAt).toISOString(),ended_at:new Date().toISOString(),duration_minutes:Number(l.duration_minutes.value)||1,activity_types:f,comprehension_rating:u,difficulties:l.difficulties.value.trim()||null,to_review:l.to_review.value.trim()||null,notes:l.notes.value.trim()||null};try{a.active.plannedId?await s(a.active.plannedId,p,d):await c(p,d),await N(a.items,d);let t=[...l.querySelectorAll(`[name="done_task_id"]:checked`)].map(e=>e.value);for(let e of t){await o(e,{is_done:!0});let t=(a.tasks||[]).find(t=>t.id===e);for(let e of t?.task_subitems||[])e.is_done||await n(e.id,{is_done:!0})}a.active=null,T(null),a.error=``,await P(a),H(e,r,i,a)}catch(t){a.error=`Errore salvataggio: `+t.message,H(e,r,i,a)}});let p=j(a.subjects,a.items,a.exams,a.sessions,a.dismissed),m=new Map(p.map(e=>[e.key,e]));i.querySelectorAll(`[data-sug-start]`).forEach(t=>t.addEventListener(`click`,()=>{let n=m.get(t.dataset.sugStart);n&&(a.active=I({mode:`guided`,subjectId:n.subjectId,itemIds:n.itemIds,notes:n.title}),H(e,r,i,a))})),i.querySelectorAll(`[data-sug-plan]`).forEach(t=>t.addEventListener(`click`,async()=>{let n=m.get(t.dataset.sugPlan);if(n&&!t.disabled){t.disabled=!0;try{await c({subject_id:n.subjectId,mode:`guided`,status:`planned`,planned_date:A(),notes:n.title},n.itemIds),a.dismissed.add(n.key),await P(a),H(e,r,i,a)}catch(t){a.error=`Errore: `+t.message,H(e,r,i,a)}}})),i.querySelectorAll(`[data-sug-dismiss]`).forEach(t=>t.addEventListener(`click`,()=>{a.dismissed.add(t.dataset.sugDismiss),H(e,r,i,a)})),i.querySelector(`#ses-plan-form`)?.addEventListener(`submit`,async t=>{t.preventDefault();let n=t.target;try{await c({subject_id:n.subject_id.value||null,mode:`guided`,status:`planned`,planned_date:n.planned_date.value||null,planned_start:n.planned_start.value||null,planned_end:n.planned_end.value||null,notes:n.notes.value.trim()||null}),await P(a),H(e,r,i,a)}catch(t){a.error=`Errore: `+t.message,H(e,r,i,a)}}),i.querySelectorAll(`[data-plan-start]`).forEach(t=>t.addEventListener(`click`,()=>{let n=a.sessions.find(e=>e.id===t.dataset.planStart);n&&(a.active=I({plannedId:n.id,mode:n.mode||`guided`,subjectId:n.subject_id,itemIds:(n.session_items||[]).map(e=>e.program_item_id),notes:n.notes||``}),H(e,r,i,a))})),i.querySelectorAll(`[data-plan-del], [data-arch-del]`).forEach(n=>n.addEventListener(`click`,async()=>{let o=n.dataset.planDel||n.dataset.archDel;if(await b(`Eliminare questa sessione?`))try{await t(o),await P(a),H(e,r,i,a)}catch(t){a.error=`Errore: `+t.message,H(e,r,i,a)}}))}export{M as renderSessions};