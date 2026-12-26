import{$ as e,Bt as t,Ct as n,J as r,L as i,Nt as a,Rt as o,Vt as s,_t as c,et as l,g as u,n as d,qt as f,r as p,st as m,t as h,yt as g}from"./index-CBl_CZcr.js";import{c as _,i as v,r as y}from"./calculations-BiiBCiSM.js";import{i as b,o as x,r as S,t as C}from"./confirm-D0ZW_XSU.js";var w=`sm-active-session`,T=[`Studio teorico`,`Riscrittura appunti`,`Revisione`,`Esercizi`,`Dimostrazioni`,`Comprensione`,`Riproduzione`,`Ripasso programmato`];function E(){try{let e=localStorage.getItem(w);return e?JSON.parse(e):null}catch{return null}}function D(e){try{e?localStorage.setItem(w,JSON.stringify(e)):localStorage.removeItem(w)}catch{}}function O(e){D(e),d(e)}function k(e){if(!e||!Array.isArray(e.segments))return 0;let t=Date.now();return e.segments.reduce((e,n)=>e+Math.max(0,(n.end??t)-n.start),0)}function A(e){let t=Math.floor(e/1e3);return[Math.floor(t/3600),Math.floor(t%3600/60),t%60].map(e=>String(e).padStart(2,`0`)).join(`:`)}function j(e){if(!e)return`0 min`;let t=Math.floor(e/60),n=e%60;return t?n?`${t}h ${n}m`:`${t}h`:`${n} min`}function M(e){if(!e)return``;let t=b(e),[n,r,i]=t.split(`-`).map(Number);return!n||!r||!i?t:`${i} ${S[r-1].slice(0,3).toLowerCase()} ${n}`}function N(){let e=new Date;return x(e.getFullYear(),e.getMonth(),e.getDate())}function P(e,t,n,r,i){let a=[],o=new Date,s=new Date(o.getFullYear(),o.getMonth(),o.getDate(),12,0,0),c=new Map(e.map(e=>[e.id,e]));for(let e of n){if(e.status===`passed`)continue;let n=[...e.exam_appointments||[]].filter(e=>e.outcome===`scheduled`).sort((e,t)=>e.exam_date.localeCompare(t.exam_date)).find(e=>new Date(e.exam_date+`T12:00:00`)>=s);if(!n)continue;let r=Math.round((new Date(n.exam_date+`T12:00:00`)-s)/864e5);if(r>21)continue;let o=`exam-${e.id}`;if(i.has(o))continue;let l=e.subject_id?c.get(e.subject_id):null,u=e.subject_id?t.filter(t=>t.subject_id===e.subject_id&&(t.status===`to_consolidate`||t.status===`in_progress`||t.status===`not_started`)).slice(0,3):[];a.push({key:o,title:`Prepara esame: ${e.title}`,reason:r===0?`Appello oggi`:r===1?`Appello domani`:`Appello tra ${r} giorni`,subjectId:l?.id||null,color:l?.color||`#4f8cff`,itemIds:u.map(e=>e.id),itemLabels:u.map(e=>e.title)})}let l=new Set(r.filter(e=>e.status===`completed`).slice(0,5).map(e=>e.subject_id).filter(Boolean));for(let n of e){let e=t.filter(e=>e.subject_id===n.id),r=e.filter(e=>e.status===`to_consolidate`),o=e.filter(e=>e.status===`not_started`),s=`subj-${n.id}`;if(!i.has(s)){if(r.length){let e=r.slice(0,3);a.push({key:s,title:`Consolida ${n.name}`,reason:`${r.length} argomenti da consolidare`,subjectId:n.id,color:n.color,itemIds:e.map(e=>e.id),itemLabels:e.map(e=>e.title)})}else if(o.length&&!l.has(n.id)){let e=o.slice(0,2);a.push({key:s,title:`Riprendi ${n.name}`,reason:`${o.length} argomenti non ancora iniziati`,subjectId:n.id,color:n.color,itemIds:e.map(e=>e.id),itemLabels:e.map(e=>e.title)})}}}return a.slice(0,5)}async function F(e){e.innerHTML=`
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
  `;let t=e.querySelector(`#ses-status`),n=e.querySelector(`#ses-hero-stats`),r=e.querySelector(`#ses-body`);try{let e={subjects:[],items:[],exams:[],sessions:[],tasks:[],dismissed:new Set,active:E(),guidedSubjectId:``,guidedPicker:H(),summaryPicker:null,plannedSubjectId:``,error:``,tickTimer:null};await L(e),R(t,n,e),$(t,n,r,e);let i=async()=>{let i=await h(()=>e.active).catch(()=>void 0);if(i===void 0||!r.isConnected)return;let a=e.active&&!i,o=e.active?.status!==i?.status||e.active?.subjectId!==i?.subjectId||e.active?.startedAt!==i?.startedAt;e.active=i,D(i),(!i||i.status!==`summary`||o)&&(e.summaryPicker=null),a&&await L(e).catch(()=>null),$(t,n,r,e)},a=()=>{r.isConnected?document.visibilityState===`visible`&&i():document.removeEventListener(`visibilitychange`,a)};document.addEventListener(`visibilitychange`,a),await i()}catch(e){t.textContent=`Errore: `+e.message}}async function I(e,t){let i=new Map(e.map(e=>[e.id,e])),o=new Set(e.map(e=>e.parent_id).filter(Boolean)),s=t.filter(e=>i.has(e.id)&&!o.has(e.id)).map(e=>({id:e.id,patch:_(i.get(e.id),e.rating)})).filter(e=>e.patch);if(!s.length)return;let c=await r().catch(()=>({low:1}));for(let{id:e,patch:t}of s)await a(e,t),p.has(t.status)&&await n(e,t.status,c.low).catch(()=>null)}async function L(t){let[n,r,i,a,o]=await Promise.all([l(),e(),m(),c(),g().catch(()=>[])]);t.subjects=n,t.items=r,t.exams=i,t.sessions=a,t.tasks=o,!t.guidedSubjectId&&n.length&&(t.guidedSubjectId=n[0].id),!t.plannedSubjectId&&n.length&&(t.plannedSubjectId=n[0].id)}function R(e,t,n){let r=n.sessions.filter(e=>e.status===`completed`),i=r.reduce((e,t)=>e+(t.duration_minutes||0),0),a=n.sessions.filter(e=>e.status===`planned`).length,o=Date.now()-6048e5,s=r.filter(e=>new Date(e.ended_at||e.started_at||e.created_at).getTime()>=o).reduce((e,t)=>e+(t.duration_minutes||0),0);if(e.textContent=r.length?`Ultimi 7 giorni: ${j(s)} di studio`:`Nessuna sessione svolta finora`,t){let e=n.active?.status===`running`?`In corso`:n.active?.status===`paused`?`In pausa`:n.active?.status===`summary`?`Riepilogo`:`Pronto`;t.innerHTML=`
      <span><strong>${r.length}</strong> svolte</span>
      <span><strong>${j(i)}</strong> totali</span>
      <span><strong>${a}</strong> programmate</span>
      <span><strong>${e}</strong> timer</span>
    `,t.hidden=!1}}function z({plannedId:e=null,mode:t=`guided`,subjectId:n=null,itemIds:r=[],activityTypes:i=[],notes:a=``}){let o=Date.now(),s={plannedId:e,mode:t,subjectId:n,itemIds:r,activityTypes:i,notes:a,startedAt:o,segments:[{start:o,end:null}],status:`running`};return O(s),s}function B(e,t){let n=y(e.items.filter(e=>e.subject_id===t));return{roots:n,topics:v(n)}}function V(e,t){return B(e,t).topics}function H(e=!1){return{open:e,query:``,collapsed:new Set}}function U(e){return String(e||``).toLowerCase().normalize(`NFD`).replace(/[\u0300-\u036f]/g,``).trim()}function W(e,t){return e>0?`${e} scelt${e===1?`o`:`i`} su ${t}`:`${t} argoment${t===1?`o`:`i`}`}function G(e,t,n){let r=new Set,i=(e,a,o)=>{let s=!1;for(let c of e){let e=!t||U(c.title).includes(t);if(t){let t=i(c.children,!1,o||e);(o||e||t)&&(r.add(c.id),s=!0)}else a||r.add(c.id),i(c.children,a||n.has(c.id),!1)}return s};return i(e,!1,!1),r}function K(e){return e.map(e=>`
      <span class="ses-picked-tag">
        <span>${f(e.title)}</span>
        <button type="button" class="ses-picked-x" data-topic-remove="${f(e.id)}" aria-label="Togli ${f(e.title)}">×</button>
      </span>`).join(``)}function q({idPrefix:e,roots:t,topics:n,selectedIds:r,subjectColor:i,picker:a,showRatings:o,hint:s}){if(!n.length)return``;let c=new Set(r||[]),l=n.filter(({item:e})=>c.has(e.id)).map(({item:e})=>e),u=n.filter(({item:e})=>e.children.length>0).map(({item:e})=>e.id),d=u.length>0,p=U(a.query),m=G(t,p,a.collapsed),h=d&&u.every(e=>a.collapsed.has(e));return`
    <div class="ses-picker" data-topic-picker="${e}" style="--c:${f(i||`var(--home-accent)`)}">
      <div class="ses-picker-head">
        <div class="ses-picker-title">
          <span class="ses-picker-label">Argomenti</span>
          <span class="badge ses-picker-count${l.length?` has-selection`:``}" data-picker-count>${W(l.length,n.length)}</span>
        </div>
        <button type="button" class="ghost ses-picker-toggle" data-picker-toggle aria-expanded="${a.open?`true`:`false`}">${a.open?`Chiudi ▴`:`Scegli ▾`}</button>
      </div>
      <div class="ses-picker-tags" data-picker-tags ${l.length?``:`hidden`}>
        ${K(l)}
      </div>
      <div class="ses-picker-panel" data-picker-panel ${a.open?``:`hidden`}>
        ${s?`<span class="muted ses-picker-hint">${f(s)}</span>`:``}
        <div class="ses-picker-tools">
          <input type="search" class="ses-picker-search" data-picker-search placeholder="Cerca argomento…" aria-label="Cerca argomento" value="${f(a.query)}" />
          <div class="ses-picker-actions">
            ${d?`<button type="button" class="ghost ses-picker-action" data-picker-collapse-all ${p?`disabled`:``}>${h?`Espandi tutto`:`Comprimi tutto`}</button>`:``}
            <button type="button" class="ghost ses-picker-action" data-picker-clear ${l.length?``:`disabled`}>Togli tutte le spunte</button>
          </div>
        </div>
        <div class="ses-topics" data-picker-list>
          ${n.map(({item:e,depth:t})=>{let n=e.children.length>0,r=!p&&n&&a.collapsed.has(e.id),i=!m.has(e.id),s=c.has(e.id);return`
                <div class="ses-topic-row${n?` is-group`:``}" style="--depth:${t}" data-topic-row="${f(e.id)}" ${i?`hidden`:``}>
                  ${d?n?`<button type="button" class="ghost ses-topic-toggle" data-topic-toggle="${f(e.id)}" aria-expanded="${!r}" aria-label="${r?`Apri`:`Chiudi`} ${f(e.title)}" ${p?`disabled`:``}>${r?`▸`:`▾`}</button>`:`<span class="ses-topic-spacer" aria-hidden="true"></span>`:``}
                  <label class="ses-topic${n?` ses-topic-group`:``}">
                    <input type="checkbox" name="item_id" value="${f(e.id)}" ${o?`data-parent="${f(e.parent_id||``)}"`:``} ${s?`checked`:``} />
                    <span>${f(e.title)}</span>
                    ${o&&!n?`<select class="ses-chip-rate" data-item-rating="${f(e.id)}" aria-label="Voto per ${f(e.title)}">
                             <option value="">—</option>
                             ${[1,2,3,4,5].map(e=>`<option value="${e}">${e}</option>`).join(``)}
                           </select>`:``}
                  </label>
                </div>
              `}).join(``)}
        </div>
        <p class="muted ses-picker-empty" data-picker-empty ${m.size?`hidden`:``}>Nessun argomento trovato.</p>
      </div>
    </div>
  `}function J(e){if(!e)return()=>!1;let t=!1;return e.addEventListener(`pointerdown`,e=>{t=!!e.target.closest(`[type="submit"]`)}),e.addEventListener(`focusin`,e=>{e.target.matches(`[data-picker-search]`)&&(t=!1)}),e.addEventListener(`input`,e=>{e.target.matches(`[data-picker-search]`)&&(t=!1)}),()=>{let e=!!document.activeElement?.matches(`[data-picker-search]`)&&!t;return t=!1,e}}function Y({pickerEl:e,roots:t,topics:n,picker:r}){if(!e)return null;let i=e.querySelector(`[data-picker-toggle]`),a=e.querySelector(`[data-picker-count]`),o=e.querySelector(`[data-picker-tags]`),s=e.querySelector(`[data-picker-panel]`),c=e.querySelector(`[data-picker-search]`),l=e.querySelector(`[data-picker-collapse-all]`),u=e.querySelector(`[data-picker-clear]`),d=e.querySelector(`[data-picker-empty]`),f=new Map([...e.querySelectorAll(`[data-topic-row]`)].map(e=>[e.dataset.topicRow,e])),p=new Map([...e.querySelectorAll(`[data-topic-toggle]`)].map(e=>[e.dataset.topicToggle,e])),m=[...e.querySelectorAll(`input[name="item_id"]`)],h=new Map(n.map(({item:e})=>[e.id,e])),g=n.filter(({item:e})=>e.children.length>0).map(({item:e})=>e.id),_=()=>{let e=m.filter(e=>e.checked).map(e=>h.get(e.value)).filter(Boolean);a.textContent=W(e.length,n.length),a.classList.toggle(`has-selection`,e.length>0),o.innerHTML=K(e),o.hidden=e.length===0,u.disabled=e.length===0},v=()=>{let e=U(r.query),n=G(t,e,r.collapsed);for(let[e,t]of f)t.hidden=!n.has(e);for(let[t,n]of p){let i=!e&&r.collapsed.has(t),a=h.get(t)?.title||``;n.textContent=i?`▸`:`▾`,n.setAttribute(`aria-expanded`,String(!i)),n.setAttribute(`aria-label`,`${i?`Apri`:`Chiudi`} ${a}`),n.disabled=!!e}if(l){let t=g.length>0&&g.every(e=>r.collapsed.has(e));l.textContent=t?`Espandi tutto`:`Comprimi tutto`,l.disabled=!!e}d.hidden=n.size>0};i.addEventListener(`click`,()=>{r.open=!r.open,s.hidden=!r.open,i.textContent=r.open?`Chiudi ▴`:`Scegli ▾`,i.setAttribute(`aria-expanded`,String(r.open))});let y=e=>{(e.key===`Enter`||e.code===`Enter`||e.code===`NumpadEnter`||e.keyCode===13||e.which===13)&&(e.preventDefault(),e.stopPropagation())};return c.addEventListener(`keydown`,y),c.addEventListener(`keypress`,y),c.addEventListener(`input`,()=>{r.query=c.value,v()}),e.addEventListener(`click`,e=>{let t=e.target.closest(`[data-topic-remove]`);if(t){let e=m.find(e=>e.value===t.dataset.topicRemove);e&&e.checked&&(e.checked=!1,e.dispatchEvent(new Event(`change`,{bubbles:!0})));return}let n=e.target.closest(`[data-topic-toggle]`);if(n&&!U(r.query)){let e=n.dataset.topicToggle;r.collapsed.has(e)?r.collapsed.delete(e):r.collapsed.add(e),v()}}),l?.addEventListener(`click`,()=>{U(r.query)||(g.length>0&&g.every(e=>r.collapsed.has(e))?r.collapsed.clear():g.forEach(e=>r.collapsed.add(e)),v())}),u.addEventListener(`click`,()=>{for(let e of m)e.checked=!1;_()}),{syncSelection:_}}function X(e){let t=e.active;if(!t){let t=[`<option value="">Nessuna materia (generica)</option>`,...e.subjects.map(t=>`<option value="${t.id}" ${t.id===e.guidedSubjectId?`selected`:``}>${f(t.name)}</option>`)].join(``),n=e.subjects.find(t=>t.id===e.guidedSubjectId),{roots:r,topics:i}=B(e,e.guidedSubjectId);return`
      <section class="card ses-panel ses-start-card">
        <div class="home-ov-head">
          <h2>Nuova sessione</h2>
          <button type="button" class="ghost day-mini-btn" id="ses-start-free">Avvio rapido (libera)</button>
        </div>
        <form id="ses-guided-form" class="stack ses-guided-form">
          <select name="subject_id" id="ses-guided-subject" aria-label="Materia">${t}</select>
          ${q({idPrefix:`guided`,roots:r,topics:i,selectedIds:[],subjectColor:n?.color,picker:e.guidedPicker,showRatings:!1,hint:`Argomenti da trattare (facoltativo):`})}
          <div class="ses-checklist">
            <span class="muted">Attività previste (facoltativo):</span>
            <div class="ses-chips">
              ${T.map(e=>`
                <label class="ses-chip">
                  <input type="checkbox" name="activity_type" value="${f(e)}" />
                  <span>${f(e)}</span>
                </label>
              `).join(``)}
            </div>
          </div>
          <button type="submit" class="bento-primary-btn">Avvia sessione guidata</button>
        </form>
      </section>
    `}let n=e.subjects.find(e=>e.id===t.subjectId);if(t.status===`running`||t.status===`paused`){let r=t.status===`running`,i=V(e,t.subjectId).filter(({item:e})=>(t.itemIds||[]).includes(e.id)).map(({item:e})=>e.title);return`
      <section class="card ses-timer-card">
        <div class="ses-timer-top">
          <span class="badge">${t.mode===`free`?`Sessione libera`:`Sessione guidata`}</span>
          ${n?`<span class="ses-subj-pill"><span class="dot" style="background:${f(n.color)}"></span>${f(n.name)}</span>`:``}
        </div>
        <div class="ses-clock" id="ses-clock">${A(k(t))}</div>
        ${i.length?`<p class="muted ses-active-topics">${i.map(e=>f(e)).join(` · `)}</p>`:``}
        <div class="row ses-timer-actions">
          ${r?`<button type="button" id="ses-pause">Pausa</button>`:`<button type="button" id="ses-resume">Riprendi</button>`}
          <button type="button" class="ghost" id="ses-finish">Termina</button>
          <button type="button" class="ghost" id="ses-cancel">Annulla</button>
        </div>
      </section>
    `}let r=Math.max(1,Math.round(k(t)/6e4)),i=t.subjectId||``,{roots:a,topics:o}=B(e,i),s=t.itemIds||[];if(!e.summaryPicker){let t=new Set(o.map(({item:e})=>e.id));e.summaryPicker=H(s.some(e=>t.has(e)))}return`
    <section class="card ses-summary-card">
      <h2>Riepilogo sessione</h2>
      <form id="ses-summary-form" class="stack">
        <div class="row">
          <select name="subject_id" id="ses-sum-subject" aria-label="Materia">
            <option value="">Nessuna materia</option>
            ${e.subjects.map(e=>`<option value="${e.id}" ${e.id===i?`selected`:``}>${f(e.name)}</option>`).join(``)}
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
          ${q({idPrefix:`summary`,roots:a,topics:o,selectedIds:s,subjectColor:n?.color,picker:e.summaryPicker,showRatings:!0,hint:`Argomenti trattati e voto di quanto ti sono venuti bene:`})}
        </div>

        <div class="ses-checklist">
          <span class="muted">Attività svolte:</span>
          <div class="ses-chips">
            ${T.map(e=>`
              <label class="ses-chip">
                <input type="checkbox" name="activity_type" value="${f(e)}" ${(t.activityTypes||[]).includes(e)?`checked`:``} />
                <span>${f(e)}</span>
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
                      <span>${f(e.title)}</span>
                    </label>
                  `).join(``)}
                </div>
              </div>
            `:``})()}

        <input type="text" name="difficulties" placeholder="Difficoltà incontrate (facoltativo)" />
        <input type="text" name="to_review" placeholder="Concetti da rivedere (facoltativo)" />
        <textarea name="notes" rows="2" placeholder="Annotazioni sulla sessione (facoltativo)">${f(t.notes||``)}</textarea>

        <div class="row">
          <button type="submit" class="bento-primary-btn">Salva sessione</button>
          <button type="button" class="ghost" id="ses-back-timer">Riprendi timer</button>
          <button type="button" class="ghost" id="ses-discard">Scarta</button>
        </div>
      </form>
    </section>
  `}function Z(e){let t=P(e.subjects,e.items,e.exams,e.sessions,e.dismissed);return t.length?`
    <section class="card ses-panel">
      <div class="home-ov-head">
        <h2>Sessioni suggerite</h2>
        <span class="badge">${t.length}</span>
      </div>
      <div class="ses-items-grid">
        ${t.map(e=>`
          <div class="ses-item" style="--c:${f(e.color)}">
            <div class="ses-item-main">
              <strong>${f(e.title)}</strong>
              <span class="muted">${f(e.reason)}${e.itemLabels.length?` · ${e.itemLabels.map(f).join(`, `)}`:``}</span>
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
  `:``}function Q(e,t,n){let r=e.subjects?.color||`#4f8cff`,i=(e.session_items||[]).map(e=>e.program_items?.title).filter(Boolean),a=[e.planned_start?e.planned_start.slice(0,5):``,e.planned_end?`–${e.planned_end.slice(0,5)}`:``].filter(Boolean).join(` `),o=n?a:[e.planned_date?M(e.planned_date):`Da datare`,a].filter(Boolean).join(` `),s=[o?f(o):``,i.map(f).join(`, `)].filter(Boolean).join(` · `);return`
    <div class="ses-item" style="--c:${f(r)}">
      <div class="ses-item-main">
        <div class="ses-item-top">
          <strong>${f(e.subjects?.name||`Sessione di studio`)}</strong>
          ${n?`<span class="badge badge-late">Scaduta il ${f(M(e.planned_date))}</span>`:``}
        </div>
        ${s?`<span class="muted">${s}</span>`:``}
        ${e.notes?`<small class="muted">${f(e.notes)}</small>`:``}
      </div>
      <div class="row">
        ${n?`<button type="button" class="ghost" data-plan-today="${e.id}">Sposta a oggi</button>
               <button type="button" class="ghost" data-plan-cancel="${e.id}">Annulla</button>`:``}
        <button type="button" class="bento-primary-btn" data-plan-start="${e.id}" ${t.active?`disabled`:``}>Avvia</button>
        <button type="button" class="ghost" data-plan-del="${e.id}" aria-label="Elimina">✕</button>
      </div>
    </div>
  `}function ee(e){let t=N(),n=e.sessions.filter(e=>e.status===`planned`).sort((e,t)=>(e.planned_date||`9`).localeCompare(t.planned_date||`9`)),r=n.filter(e=>e.planned_date&&e.planned_date<t),i=n.filter(e=>!e.planned_date||e.planned_date>=t),a=[`<option value="">Materia (facoltativa)</option>`,...e.subjects.map(t=>`<option value="${t.id}" ${t.id===e.plannedSubjectId?`selected`:``}>${f(t.name)}</option>`)].join(``);return`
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
                ${r.map(t=>Q(t,e,!0)).join(``)}
              </div>
            </div>`:``}
      ${i.length?`<div class="ses-items-grid">
              ${i.map(t=>Q(t,e,!1)).join(``)}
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
  `}function te(e){let t=e.sessions.filter(e=>e.status===`completed`);return`
    <section class="card ses-panel">
      <div class="home-ov-head">
        <h2>Storico sessioni</h2>
        <span class="badge">${t.length}</span>
      </div>
      ${t.length?`<div class="ses-arch-grid">
              ${t.map(e=>{let t=e.subjects?.color||`#4f8cff`,n=(e.session_items||[]).map(e=>e.program_items?.title).filter(Boolean),r=M(e.ended_at||e.started_at||e.created_at);return`
                    <details class="ses-arch" style="--c:${f(t)}">
                      <summary>
                        <span class="dot" style="background:${f(t)}"></span>
                        <strong>${f(e.subjects?.name||`Sessione libera`)}</strong>
                        <span class="muted">${f(r)}</span>
                        <span class="badge">${j(e.duration_minutes)}</span>
                        ${e.comprehension_rating?`<span class="badge">${e.comprehension_rating}/5</span>`:``}
                      </summary>
                      <div class="ses-arch-body">
                        ${n.length?`<p><strong>Argomenti:</strong> ${n.map(f).join(`, `)}</p>`:``}
                        ${e.activity_types?.length?`<p><strong>Attività:</strong> ${e.activity_types.map(f).join(`, `)}</p>`:``}
                        ${e.difficulties?`<p><strong>Difficoltà:</strong> ${f(e.difficulties)}</p>`:``}
                        ${e.to_review?`<p><strong>Da rivedere:</strong> ${f(e.to_review)}</p>`:``}
                        ${e.notes?`<p><strong>Note:</strong> ${f(e.notes)}</p>`:``}
                        <button type="button" class="ghost day-mini-btn" data-arch-del="${e.id}">Elimina dallo storico</button>
                      </div>
                    </details>
                  `}).join(``)}
            </div>`:`<p class="muted st-empty">Nessuna sessione completata registrata.</p>`}
    </section>
  `}function $(e,n,r,a){a.tickTimer&&=(clearInterval(a.tickTimer),null),R(e,n,a);let c=Z(a);r.innerHTML=`
    ${a.error?`<p class="muted tt-err">${f(a.error)}</p>`:``}
    <div class="ses-main-split">
      <div class="bento-col ses-col-left">
        ${X(a)}
        ${c}
      </div>
      <div class="bento-col ses-col-right">
        ${ee(a)}
      </div>
    </div>
    ${te(a)}
  `,a.active?.status===`running`&&(a.tickTimer=setInterval(()=>{if(!r.isConnected){clearInterval(a.tickTimer),a.tickTimer=null;return}let e=r.querySelector(`#ses-clock`);e&&(e.textContent=A(k(a.active)))},500));let l=r.querySelector(`#ses-guided-subject`);l&&l.addEventListener(`change`,()=>{a.guidedSubjectId=l.value,a.guidedPicker=H(),$(e,n,r,a)});let d=B(a,a.guidedSubjectId),p=Y({pickerEl:r.querySelector(`[data-topic-picker="guided"]`),roots:d.roots,topics:d.topics,picker:a.guidedPicker}),m=r.querySelector(`#ses-guided-form`),h=J(m);m?.addEventListener(`change`,e=>{e.target.name===`item_id`&&p?.syncSelection()}),r.querySelector(`#ses-start-free`)?.addEventListener(`click`,()=>{a.guidedPicker=H(),a.summaryPicker=null,a.active=z({mode:`free`,subjectId:null}),$(e,n,r,a)}),m?.addEventListener(`submit`,t=>{if(t.preventDefault(),h())return;let i=t.target,o=[...i.querySelectorAll(`[name="item_id"]:checked`)].map(e=>e.value),s=[...i.querySelectorAll(`[name="activity_type"]:checked`)].map(e=>e.value);a.guidedPicker=H(),a.summaryPicker=null,a.active=z({mode:`guided`,subjectId:i.subject_id.value||null,itemIds:o,activityTypes:s}),$(e,n,r,a)}),r.querySelector(`#ses-pause`)?.addEventListener(`click`,()=>{let t=a.active.segments,i=t[t.length-1];i&&!i.end&&(i.end=Date.now()),a.active.status=`paused`,O(a.active),$(e,n,r,a)}),r.querySelector(`#ses-resume`)?.addEventListener(`click`,()=>{a.active.segments.push({start:Date.now(),end:null}),a.active.status=`running`,O(a.active),$(e,n,r,a)}),r.querySelector(`#ses-finish`)?.addEventListener(`click`,()=>{let t=a.active.segments,i=t[t.length-1];i&&!i.end&&(i.end=Date.now()),a.active.status=`summary`,a.summaryPicker=null,O(a.active),$(e,n,r,a)}),r.querySelector(`#ses-cancel`)?.addEventListener(`click`,async()=>{await C(`Annullare la sessione in corso?`)&&(a.active=null,a.summaryPicker=null,O(null),$(e,n,r,a))});let g=r.querySelector(`#ses-sum-subject`);g&&g.addEventListener(`change`,()=>{a.active.subjectId=g.value||null,a.active.itemIds=[],a.summaryPicker=null,O(a.active),$(e,n,r,a)}),r.querySelector(`#ses-back-timer`)?.addEventListener(`click`,()=>{a.active.segments.push({start:Date.now(),end:null}),a.active.status=`running`,a.summaryPicker=null,O(a.active),$(e,n,r,a)}),r.querySelector(`#ses-discard`)?.addEventListener(`click`,async()=>{await C(`Scartare la sessione senza salvarla?`)&&(a.active=null,a.summaryPicker=null,O(null),$(e,n,r,a))});let _=a.active?.status===`summary`?B(a,a.active.subjectId||``):{roots:[],topics:[]},v=a.active?.status===`summary`?Y({pickerEl:r.querySelector(`[data-topic-picker="summary"]`),roots:_.roots,topics:_.topics,picker:a.summaryPicker}):null,y=r.querySelector(`#ses-summary-form`),b=J(y);y?.addEventListener(`change`,e=>{let t=e.target;if(t.name===`item_id`){let e=[...y.querySelectorAll(`[name="item_id"]`)],n=r=>{for(let i of e)i.dataset.parent===r&&(i.checked=t.checked,n(i.value))};n(t.value),v?.syncSelection()}else t.id===`ses-sum-rating`?y.querySelectorAll(`[data-item-rating]`).forEach(e=>{e.dataset.touched||(e.value=t.value)}):t.dataset.itemRating&&(t.dataset.touched=`1`)}),y?.addEventListener(`submit`,async i=>{if(i.preventDefault(),b())return;let c=i.target;c.querySelectorAll(`[type="submit"]`).forEach(e=>e.disabled=!0);let l=c.comprehension_rating.value?Number(c.comprehension_rating.value):null,d=[...c.querySelectorAll(`[name="item_id"]:checked`)].map(e=>{let t=c.querySelector(`[data-item-rating="${e.value}"]`);return{id:e.value,rating:t?.value?Number(t.value):l}}),f=[...c.querySelectorAll(`[name="activity_type"]:checked`)].map(e=>e.value),p={subject_id:c.subject_id.value||null,mode:a.active.mode,status:`completed`,started_at:new Date(a.active.startedAt).toISOString(),ended_at:new Date().toISOString(),duration_minutes:Number(c.duration_minutes.value)||1,activity_types:f,comprehension_rating:l,difficulties:c.difficulties.value.trim()||null,to_review:c.to_review.value.trim()||null,notes:c.notes.value.trim()||null};try{a.active.plannedId?await o(a.active.plannedId,p,d):await u(p,d),await I(a.items,d);let i=[...c.querySelectorAll(`[name="done_task_id"]:checked`)].map(e=>e.value);for(let e of i){await t(e,{is_done:!0});let n=(a.tasks||[]).find(t=>t.id===e);for(let e of n?.task_subitems||[])e.is_done||await s(e.id,{is_done:!0})}a.active=null,a.summaryPicker=null,O(null),a.error=``,await L(a),$(e,n,r,a)}catch(t){a.error=`Errore salvataggio: `+t.message,$(e,n,r,a)}});let x=P(a.subjects,a.items,a.exams,a.sessions,a.dismissed),S=new Map(x.map(e=>[e.key,e]));r.querySelectorAll(`[data-sug-start]`).forEach(t=>t.addEventListener(`click`,()=>{let i=S.get(t.dataset.sugStart);i&&(a.guidedPicker=H(),a.summaryPicker=null,a.active=z({mode:`guided`,subjectId:i.subjectId,itemIds:i.itemIds,notes:i.title}),$(e,n,r,a))})),r.querySelectorAll(`[data-sug-plan]`).forEach(t=>t.addEventListener(`click`,async()=>{let i=S.get(t.dataset.sugPlan);if(i&&!t.disabled){t.disabled=!0;try{await u({subject_id:i.subjectId,mode:`guided`,status:`planned`,planned_date:N(),notes:i.title},i.itemIds),a.dismissed.add(i.key),await L(a),$(e,n,r,a)}catch(t){a.error=`Errore: `+t.message,$(e,n,r,a)}}})),r.querySelectorAll(`[data-sug-dismiss]`).forEach(t=>t.addEventListener(`click`,()=>{a.dismissed.add(t.dataset.sugDismiss),$(e,n,r,a)})),r.querySelector(`#ses-plan-form`)?.addEventListener(`submit`,async t=>{t.preventDefault();let i=t.target;try{await u({subject_id:i.subject_id.value||null,mode:`guided`,status:`planned`,planned_date:i.planned_date.value||null,planned_start:i.planned_start.value||null,planned_end:i.planned_end.value||null,notes:i.notes.value.trim()||null}),await L(a),$(e,n,r,a)}catch(t){a.error=`Errore: `+t.message,$(e,n,r,a)}});let w=async(t,i,s)=>{if(!t.disabled){t.closest(`.row`)?.querySelectorAll(`button`).forEach(e=>e.disabled=!0);try{await o(i,s),a.error=``,await L(a),$(e,n,r,a)}catch(t){a.error=`Errore: `+t.message,$(e,n,r,a)}}};r.querySelectorAll(`[data-plan-today]`).forEach(e=>e.addEventListener(`click`,()=>w(e,e.dataset.planToday,{planned_date:N()}))),r.querySelectorAll(`[data-plan-cancel]`).forEach(e=>e.addEventListener(`click`,()=>w(e,e.dataset.planCancel,{status:`cancelled`}))),r.querySelectorAll(`[data-plan-start]`).forEach(t=>t.addEventListener(`click`,()=>{let i=a.sessions.find(e=>e.id===t.dataset.planStart);i&&(a.guidedPicker=H(),a.summaryPicker=null,a.active=z({plannedId:i.id,mode:i.mode||`guided`,subjectId:i.subject_id,itemIds:(i.session_items||[]).map(e=>e.program_item_id),notes:i.notes||``}),$(e,n,r,a))})),r.querySelectorAll(`[data-plan-del], [data-arch-del]`).forEach(t=>t.addEventListener(`click`,async()=>{let o=t.dataset.planDel||t.dataset.archDel;if(await C(`Eliminare questa sessione?`))try{await i(o),await L(a),$(e,n,r,a)}catch(t){a.error=`Errore: `+t.message,$(e,n,r,a)}}))}export{F as renderSessions};