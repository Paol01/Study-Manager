import{$t as e,Et as t,It as n,Kt as r,R as i,St as a,Wt as o,X as s,bt as c,g as l,lt as u,n as d,nt as f,qt as p,r as m,t as h,tt as g}from"./index-CEX9TA-x.js";import{c as _,i as v,r as y}from"./calculations-BiiBCiSM.js";import{i as b,o as x,r as S,t as C}from"./confirm-DPdcaec5.js";var w=`sm-active-session`,T=[`Studio teorico`,`Riscrittura appunti`,`Revisione`,`Esercizi`,`Dimostrazioni`,`Comprensione`,`Riproduzione`,`Ripasso programmato`];function E(){try{let e=localStorage.getItem(w);return e?JSON.parse(e):null}catch{return null}}function D(e){try{e?localStorage.setItem(w,JSON.stringify(e)):localStorage.removeItem(w)}catch{}}function O(e){D(e),d(e)}function k(e){if(!e||!Array.isArray(e.segments))return 0;let t=Date.now();return e.segments.reduce((e,n)=>e+Math.max(0,(n.end??t)-n.start),0)}function A(e){let t=Math.floor(e/1e3);return[Math.floor(t/3600),Math.floor(t%3600/60),t%60].map(e=>String(e).padStart(2,`0`)).join(`:`)}function j(e){if(!e)return`0 min`;let t=Math.floor(e/60),n=e%60;return t?n?`${t}h ${n}m`:`${t}h`:`${n} min`}function M(e){if(!e)return``;let t=b(e),[n,r,i]=t.split(`-`).map(Number);return!n||!r||!i?t:`${i} ${S[r-1].slice(0,3).toLowerCase()} ${n}`}function N(){let e=new Date;return x(e.getFullYear(),e.getMonth(),e.getDate())}function P(e,t,n,r,i){let a=[],o=new Date,s=new Date(o.getFullYear(),o.getMonth(),o.getDate(),12,0,0),c=new Map(e.map(e=>[e.id,e]));for(let e of n){if(e.status===`passed`)continue;let n=[...e.exam_appointments||[]].filter(e=>e.outcome===`scheduled`).sort((e,t)=>e.exam_date.localeCompare(t.exam_date)).find(e=>new Date(e.exam_date+`T12:00:00`)>=s);if(!n)continue;let r=Math.round((new Date(n.exam_date+`T12:00:00`)-s)/864e5);if(r>21)continue;let o=`exam-${e.id}`;if(i.has(o))continue;let l=e.subject_id?c.get(e.subject_id):null,u=e.subject_id?t.filter(t=>t.subject_id===e.subject_id&&(t.status===`to_consolidate`||t.status===`in_progress`||t.status===`not_started`)).slice(0,3):[];a.push({key:o,title:`Prepara esame: ${e.title}`,reason:r===0?`Appello oggi`:r===1?`Appello domani`:`Appello tra ${r} giorni`,subjectId:l?.id||null,color:l?.color||`#4f8cff`,itemIds:u.map(e=>e.id),itemLabels:u.map(e=>e.title)})}let l=new Set(r.filter(e=>e.status===`completed`).slice(0,5).map(e=>e.subject_id).filter(Boolean));for(let n of e){let e=t.filter(e=>e.subject_id===n.id),r=e.filter(e=>e.status===`to_consolidate`),o=e.filter(e=>e.status===`not_started`),s=`subj-${n.id}`;if(!i.has(s)){if(r.length){let e=r.slice(0,3);a.push({key:s,title:`Consolida ${n.name}`,reason:`${r.length} argomenti da consolidare`,subjectId:n.id,color:n.color,itemIds:e.map(e=>e.id),itemLabels:e.map(e=>e.title)})}else if(o.length&&!l.has(n.id)){let e=o.slice(0,2);a.push({key:s,title:`Riprendi ${n.name}`,reason:`${o.length} argomenti non ancora iniziati`,subjectId:n.id,color:n.color,itemIds:e.map(e=>e.id),itemLabels:e.map(e=>e.title)})}}}return a.slice(0,5)}async function F(e){e.innerHTML=`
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
  `;let t=e.querySelector(`#ses-status`),n=e.querySelector(`#ses-hero-stats`),r=e.querySelector(`#ses-body`);try{let e={subjects:[],items:[],exams:[],sessions:[],tasks:[],dismissed:new Set,active:E(),guidedSubjectId:``,guidedPicker:H(),summaryPicker:null,plannedSubjectId:``,error:``,tickTimer:null};await L(e),R(t,n,e),$(t,n,r,e);let i=async()=>{let i=await h(()=>e.active).catch(()=>void 0);if(i===void 0||!r.isConnected)return;let a=e.active&&!i,o=e.active?.status!==i?.status||e.active?.subjectId!==i?.subjectId||e.active?.startedAt!==i?.startedAt;e.active=i,D(i),(!i||i.status!==`summary`||o)&&(e.summaryPicker=null),a&&await L(e).catch(()=>null),$(t,n,r,e)},a=()=>{r.isConnected?document.visibilityState===`visible`&&i():document.removeEventListener(`visibilitychange`,a)};document.addEventListener(`visibilitychange`,a),await i()}catch(e){t.textContent=`Errore: `+e.message}}async function I(e,r){let i=new Map(e.map(e=>[e.id,e])),a=new Set(e.map(e=>e.parent_id).filter(Boolean)),o=r.filter(e=>i.has(e.id)&&!a.has(e.id)).map(e=>({id:e.id,patch:_(i.get(e.id),e.rating)})).filter(e=>e.patch);if(!o.length)return;let c=await s().catch(()=>({low:1}));for(let{id:e,patch:r}of o)await n(e,r),m.has(r.status)&&await t(e,r.status,c.low).catch(()=>null)}async function L(e){let[t,n,r,i,o]=await Promise.all([f(),g(),u(),c(),a().catch(()=>[])]);e.subjects=t,e.items=n,e.exams=r,e.sessions=i,e.tasks=o,!e.guidedSubjectId&&t.length&&(e.guidedSubjectId=t[0].id),!e.plannedSubjectId&&t.length&&(e.plannedSubjectId=t[0].id)}function R(e,t,n){let r=n.sessions.filter(e=>e.status===`completed`),i=r.reduce((e,t)=>e+(t.duration_minutes||0),0),a=n.sessions.filter(e=>e.status===`planned`).length,o=Date.now()-6048e5,s=r.filter(e=>new Date(e.ended_at||e.started_at||e.created_at).getTime()>=o).reduce((e,t)=>e+(t.duration_minutes||0),0);if(e.textContent=r.length?`Ultimi 7 giorni: ${j(s)} di studio`:`Nessuna sessione svolta finora`,t){let e=n.active?.status===`running`?`In corso`:n.active?.status===`paused`?`In pausa`:n.active?.status===`summary`?`Riepilogo`:`Pronto`;t.innerHTML=`
      <span><strong>${r.length}</strong> svolte</span>
      <span><strong>${j(i)}</strong> totali</span>
      <span><strong>${a}</strong> programmate</span>
      <span><strong>${e}</strong> timer</span>
    `,t.hidden=!1}}function z({plannedId:e=null,mode:t=`guided`,subjectId:n=null,itemIds:r=[],activityTypes:i=[],notes:a=``}){let o=Date.now(),s={plannedId:e,mode:t,subjectId:n,itemIds:r,activityTypes:i,notes:a,startedAt:o,segments:[{start:o,end:null}],status:`running`};return O(s),s}function B(e,t){let n=y(e.items.filter(e=>e.subject_id===t));return{roots:n,topics:v(n)}}function V(e,t){return B(e,t).topics}function H(e=!1){return{open:e,query:``,collapsed:new Set}}function U(e){return String(e||``).toLowerCase().normalize(`NFD`).replace(/[\u0300-\u036f]/g,``).trim()}function W(e,t){return e>0?`${e} scelt${e===1?`o`:`i`} su ${t}`:`${t} argoment${t===1?`o`:`i`}`}function G(e,t,n){let r=new Set,i=(e,a,o)=>{let s=!1;for(let c of e){let e=!t||U(c.title).includes(t);if(t){let t=i(c.children,!1,o||e);(o||e||t)&&(r.add(c.id),s=!0)}else a||r.add(c.id),i(c.children,a||n.has(c.id),!1)}return s};return i(e,!1,!1),r}function K(t){return t.map(t=>`
      <span class="ses-picked-tag">
        <span>${e(t.title)}</span>
        <button type="button" class="ses-picked-x" data-topic-remove="${e(t.id)}" aria-label="Togli ${e(t.title)}">×</button>
      </span>`).join(``)}function q({idPrefix:t,roots:n,topics:r,selectedIds:i,subjectColor:a,picker:o,showRatings:s,hint:c}){if(!r.length)return``;let l=new Set(i||[]),u=r.filter(({item:e})=>l.has(e.id)).map(({item:e})=>e),d=r.filter(({item:e})=>e.children.length>0).map(({item:e})=>e.id),f=d.length>0,p=U(o.query),m=G(n,p,o.collapsed),h=f&&d.every(e=>o.collapsed.has(e));return`
    <div class="ses-picker" data-topic-picker="${t}" style="--c:${e(a||`var(--home-accent)`)}">
      <div class="ses-picker-head">
        <div class="ses-picker-title">
          <span class="ses-picker-label">Argomenti</span>
          <span class="badge ses-picker-count${u.length?` has-selection`:``}" data-picker-count>${W(u.length,r.length)}</span>
        </div>
        <button type="button" class="ghost ses-picker-toggle" data-picker-toggle aria-expanded="${o.open?`true`:`false`}">${o.open?`Chiudi ▴`:`Scegli ▾`}</button>
      </div>
      <div class="ses-picker-tags" data-picker-tags ${u.length?``:`hidden`}>
        ${K(u)}
      </div>
      <div class="ses-picker-panel" data-picker-panel ${o.open?``:`hidden`}>
        ${c?`<span class="muted ses-picker-hint">${e(c)}</span>`:``}
        <div class="ses-picker-tools">
          <input type="search" class="ses-picker-search" data-picker-search placeholder="Cerca argomento…" aria-label="Cerca argomento" value="${e(o.query)}" />
          <div class="ses-picker-actions">
            ${f?`<button type="button" class="ghost ses-picker-action" data-picker-collapse-all ${p?`disabled`:``}>${h?`Espandi tutto`:`Comprimi tutto`}</button>`:``}
            <button type="button" class="ghost ses-picker-action" data-picker-clear ${u.length?``:`disabled`}>Togli tutte le spunte</button>
          </div>
        </div>
        <div class="ses-topics" data-picker-list>
          ${r.map(({item:t,depth:n})=>{let r=t.children.length>0,i=!p&&r&&o.collapsed.has(t.id),a=!m.has(t.id),c=l.has(t.id);return`
                <div class="ses-topic-row${r?` is-group`:``}" style="--depth:${n}" data-topic-row="${e(t.id)}" ${a?`hidden`:``}>
                  ${f?r?`<button type="button" class="ghost ses-topic-toggle" data-topic-toggle="${e(t.id)}" aria-expanded="${!i}" aria-label="${i?`Apri`:`Chiudi`} ${e(t.title)}" ${p?`disabled`:``}>${i?`▸`:`▾`}</button>`:`<span class="ses-topic-spacer" aria-hidden="true"></span>`:``}
                  <label class="ses-topic${r?` ses-topic-group`:``}">
                    <input type="checkbox" name="item_id" value="${e(t.id)}" ${s?`data-parent="${e(t.parent_id||``)}"`:``} ${c?`checked`:``} />
                    <span>${e(t.title)}</span>
                    ${s&&!r?`<select class="ses-chip-rate" data-item-rating="${e(t.id)}" aria-label="Voto per ${e(t.title)}">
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
  `}function J(e){if(!e)return()=>!1;let t=!1;return e.addEventListener(`pointerdown`,e=>{t=!!e.target.closest(`[type="submit"]`)}),e.addEventListener(`focusin`,e=>{e.target.matches(`[data-picker-search]`)&&(t=!1)}),e.addEventListener(`input`,e=>{e.target.matches(`[data-picker-search]`)&&(t=!1)}),()=>{let e=!!document.activeElement?.matches(`[data-picker-search]`)&&!t;return t=!1,e}}function Y({pickerEl:e,roots:t,topics:n,picker:r}){if(!e)return null;let i=e.querySelector(`[data-picker-toggle]`),a=e.querySelector(`[data-picker-count]`),o=e.querySelector(`[data-picker-tags]`),s=e.querySelector(`[data-picker-panel]`),c=e.querySelector(`[data-picker-search]`),l=e.querySelector(`[data-picker-collapse-all]`),u=e.querySelector(`[data-picker-clear]`),d=e.querySelector(`[data-picker-empty]`),f=new Map([...e.querySelectorAll(`[data-topic-row]`)].map(e=>[e.dataset.topicRow,e])),p=new Map([...e.querySelectorAll(`[data-topic-toggle]`)].map(e=>[e.dataset.topicToggle,e])),m=[...e.querySelectorAll(`input[name="item_id"]`)],h=new Map(n.map(({item:e})=>[e.id,e])),g=n.filter(({item:e})=>e.children.length>0).map(({item:e})=>e.id),_=()=>{let e=m.filter(e=>e.checked).map(e=>h.get(e.value)).filter(Boolean);a.textContent=W(e.length,n.length),a.classList.toggle(`has-selection`,e.length>0),o.innerHTML=K(e),o.hidden=e.length===0,u.disabled=e.length===0},v=()=>{let e=U(r.query),n=G(t,e,r.collapsed);for(let[e,t]of f)t.hidden=!n.has(e);for(let[t,n]of p){let i=!e&&r.collapsed.has(t),a=h.get(t)?.title||``;n.textContent=i?`▸`:`▾`,n.setAttribute(`aria-expanded`,String(!i)),n.setAttribute(`aria-label`,`${i?`Apri`:`Chiudi`} ${a}`),n.disabled=!!e}if(l){let t=g.length>0&&g.every(e=>r.collapsed.has(e));l.textContent=t?`Espandi tutto`:`Comprimi tutto`,l.disabled=!!e}d.hidden=n.size>0};i.addEventListener(`click`,()=>{r.open=!r.open,s.hidden=!r.open,i.textContent=r.open?`Chiudi ▴`:`Scegli ▾`,i.setAttribute(`aria-expanded`,String(r.open))});let y=e=>{(e.key===`Enter`||e.code===`Enter`||e.code===`NumpadEnter`||e.keyCode===13||e.which===13)&&(e.preventDefault(),e.stopPropagation())};return c.addEventListener(`keydown`,y),c.addEventListener(`keypress`,y),c.addEventListener(`input`,()=>{r.query=c.value,v()}),e.addEventListener(`click`,e=>{let t=e.target.closest(`[data-topic-remove]`);if(t){let e=m.find(e=>e.value===t.dataset.topicRemove);e&&e.checked&&(e.checked=!1,e.dispatchEvent(new Event(`change`,{bubbles:!0})));return}let n=e.target.closest(`[data-topic-toggle]`);if(n&&!U(r.query)){let e=n.dataset.topicToggle;r.collapsed.has(e)?r.collapsed.delete(e):r.collapsed.add(e),v()}}),l?.addEventListener(`click`,()=>{U(r.query)||(g.length>0&&g.every(e=>r.collapsed.has(e))?r.collapsed.clear():g.forEach(e=>r.collapsed.add(e)),v())}),u.addEventListener(`click`,()=>{for(let e of m)e.checked=!1;_()}),{syncSelection:_}}function X(t){let n=t.active;if(!n){let n=[`<option value="">Nessuna materia (generica)</option>`,...t.subjects.map(n=>`<option value="${n.id}" ${n.id===t.guidedSubjectId?`selected`:``}>${e(n.name)}</option>`)].join(``),r=t.subjects.find(e=>e.id===t.guidedSubjectId),{roots:i,topics:a}=B(t,t.guidedSubjectId);return`
      <section class="card ses-panel ses-start-card">
        <div class="home-ov-head">
          <h2>Nuova sessione</h2>
          <button type="button" class="ghost day-mini-btn" id="ses-start-free">Avvio rapido (libera)</button>
        </div>
        <form id="ses-guided-form" class="stack ses-guided-form">
          <select name="subject_id" id="ses-guided-subject" aria-label="Materia">${n}</select>
          ${q({idPrefix:`guided`,roots:i,topics:a,selectedIds:[],subjectColor:r?.color,picker:t.guidedPicker,showRatings:!1,hint:`Argomenti da trattare (facoltativo):`})}
          <div class="ses-checklist">
            <span class="muted">Attività previste (facoltativo):</span>
            <div class="ses-chips">
              ${T.map(t=>`
                <label class="ses-chip">
                  <input type="checkbox" name="activity_type" value="${e(t)}" />
                  <span>${e(t)}</span>
                </label>
              `).join(``)}
            </div>
          </div>
          <button type="submit" class="bento-primary-btn">Avvia sessione guidata</button>
        </form>
      </section>
    `}let r=t.subjects.find(e=>e.id===n.subjectId);if(n.status===`running`||n.status===`paused`){let i=n.status===`running`,a=V(t,n.subjectId).filter(({item:e})=>(n.itemIds||[]).includes(e.id)).map(({item:e})=>e.title);return`
      <section class="card ses-timer-card">
        <div class="ses-timer-top">
          <span class="badge">${n.mode===`free`?`Sessione libera`:`Sessione guidata`}</span>
          ${r?`<span class="ses-subj-pill"><span class="dot" style="background:${e(r.color)}"></span>${e(r.name)}</span>`:``}
        </div>
        <div class="ses-clock" id="ses-clock">${A(k(n))}</div>
        ${a.length?`<p class="muted ses-active-topics">${a.map(t=>e(t)).join(` · `)}</p>`:``}
        <div class="row ses-timer-actions">
          ${i?`<button type="button" id="ses-pause">Pausa</button>`:`<button type="button" id="ses-resume">Riprendi</button>`}
          <button type="button" class="ghost" id="ses-finish">Termina</button>
          <button type="button" class="ghost" id="ses-cancel">Annulla</button>
        </div>
      </section>
    `}let i=Math.max(1,Math.round(k(n)/6e4)),a=n.subjectId||``,{roots:o,topics:s}=B(t,a),c=n.itemIds||[];if(!t.summaryPicker){let e=new Set(s.map(({item:e})=>e.id));t.summaryPicker=H(c.some(t=>e.has(t)))}return`
    <section class="card ses-summary-card">
      <h2>Riepilogo sessione</h2>
      <form id="ses-summary-form" class="stack">
        <div class="row">
          <select name="subject_id" id="ses-sum-subject" aria-label="Materia">
            <option value="">Nessuna materia</option>
            ${t.subjects.map(t=>`<option value="${t.id}" ${t.id===a?`selected`:``}>${e(t.name)}</option>`).join(``)}
          </select>
          <label class="ses-inline-field">
            <span class="muted">Durata (min)</span>
            <input type="number" name="duration_minutes" min="1" value="${i}" required />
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
          ${q({idPrefix:`summary`,roots:o,topics:s,selectedIds:c,subjectColor:r?.color,picker:t.summaryPicker,showRatings:!0,hint:`Argomenti trattati e voto di quanto ti sono venuti bene:`})}
        </div>

        <div class="ses-checklist">
          <span class="muted">Attività svolte:</span>
          <div class="ses-chips">
            ${T.map(t=>`
              <label class="ses-chip">
                <input type="checkbox" name="activity_type" value="${e(t)}" ${(n.activityTypes||[]).includes(t)?`checked`:``} />
                <span>${e(t)}</span>
              </label>
            `).join(``)}
          </div>
        </div>

        ${(()=>{let n=(t.tasks||[]).filter(e=>!e.is_done&&(!a||!e.subject_id||e.subject_id===a));return n.length?`
              <div class="ses-checklist">
                <span class="muted">Segna come completate (Cose da fare):</span>
                <div class="ses-chips">
                  ${n.map(t=>`
                    <label class="ses-chip">
                      <input type="checkbox" name="done_task_id" value="${t.id}" />
                      <span>${e(t.title)}</span>
                    </label>
                  `).join(``)}
                </div>
              </div>
            `:``})()}

        <input type="text" name="difficulties" placeholder="Difficoltà incontrate (facoltativo)" />
        <input type="text" name="to_review" placeholder="Concetti da rivedere (facoltativo)" />
        <textarea name="notes" rows="2" placeholder="Annotazioni sulla sessione (facoltativo)">${e(n.notes||``)}</textarea>

        <div class="row">
          <button type="submit" class="bento-primary-btn">Salva sessione</button>
          <button type="button" class="ghost" id="ses-back-timer">Riprendi timer</button>
          <button type="button" class="ghost" id="ses-discard">Scarta</button>
        </div>
      </form>
    </section>
  `}function Z(t){let n=P(t.subjects,t.items,t.exams,t.sessions,t.dismissed);return n.length?`
    <section class="card ses-panel">
      <div class="home-ov-head">
        <h2>Sessioni suggerite</h2>
        <span class="badge">${n.length}</span>
      </div>
      <div class="ses-items-grid">
        ${n.map(t=>`
          <div class="ses-item" style="--c:${e(t.color)}">
            <div class="ses-item-main">
              <strong>${e(t.title)}</strong>
              <span class="muted">${e(t.reason)}${t.itemLabels.length?` · ${t.itemLabels.map(e).join(`, `)}`:``}</span>
            </div>
            <div class="row">
              <button type="button" class="bento-primary-btn" data-sug-start="${t.key}">Avvia</button>
              <button type="button" class="ghost" data-sug-plan="${t.key}">Programma</button>
              <button type="button" class="ghost" data-sug-dismiss="${t.key}" aria-label="Ignora">✕</button>
            </div>
          </div>
        `).join(``)}
      </div>
    </section>
  `:``}function Q(t,n,r){let i=t.subjects?.color||`#4f8cff`,a=(t.session_items||[]).map(e=>e.program_items?.title).filter(Boolean),o=[t.planned_start?t.planned_start.slice(0,5):``,t.planned_end?`–${t.planned_end.slice(0,5)}`:``].filter(Boolean).join(` `),s=r?o:[t.planned_date?M(t.planned_date):`Da datare`,o].filter(Boolean).join(` `),c=[s?e(s):``,a.map(e).join(`, `)].filter(Boolean).join(` · `);return`
    <div class="ses-item" style="--c:${e(i)}">
      <div class="ses-item-main">
        <div class="ses-item-top">
          <strong>${e(t.subjects?.name||`Sessione di studio`)}</strong>
          ${r?`<span class="badge badge-late">Scaduta il ${e(M(t.planned_date))}</span>`:``}
        </div>
        ${c?`<span class="muted">${c}</span>`:``}
        ${t.notes?`<small class="muted">${e(t.notes)}</small>`:``}
      </div>
      <div class="row">
        ${r?`<button type="button" class="ghost" data-plan-today="${t.id}">Sposta a oggi</button>
               <button type="button" class="ghost" data-plan-cancel="${t.id}">Annulla</button>`:``}
        <button type="button" class="bento-primary-btn" data-plan-start="${t.id}" ${n.active?`disabled`:``}>Avvia</button>
        <button type="button" class="ghost" data-plan-del="${t.id}" aria-label="Elimina">✕</button>
      </div>
    </div>
  `}function ee(t){let n=N(),r=t.sessions.filter(e=>e.status===`planned`).sort((e,t)=>(e.planned_date||`9`).localeCompare(t.planned_date||`9`)),i=r.filter(e=>e.planned_date&&e.planned_date<n),a=r.filter(e=>!e.planned_date||e.planned_date>=n),o=[`<option value="">Materia (facoltativa)</option>`,...t.subjects.map(n=>`<option value="${n.id}" ${n.id===t.plannedSubjectId?`selected`:``}>${e(n.name)}</option>`)].join(``);return`
    <section class="card ses-panel">
      <div class="home-ov-head">
        <h2>Sessioni programmate</h2>
        <div class="ses-head-badges">
          ${i.length?`<span class="badge badge-late">${i.length} ${i.length===1?`scaduta`:`scadute`}</span>`:``}
          <span class="badge">${r.length}</span>
        </div>
      </div>
      ${i.length?`<div class="ses-overdue-box">
              <div class="home-ov-head">
                <h3 class="st-warn">Scadute</h3>
              </div>
              <div class="ses-items-grid">
                ${i.map(e=>Q(e,t,!0)).join(``)}
              </div>
            </div>`:``}
      ${a.length?`<div class="ses-items-grid">
              ${a.map(e=>Q(e,t,!1)).join(``)}
            </div>`:i.length?``:`<p class="muted st-empty">Nessuna sessione programmata.</p>`}

      <form id="ses-plan-form" class="ses-plan-form">
        <select name="subject_id" aria-label="Materia">${o}</select>
        <input type="date" name="planned_date" value="${n}" aria-label="Data" />
        <input type="time" name="planned_start" aria-label="Ora inizio" />
        <input type="time" name="planned_end" aria-label="Ora fine" />
        <input type="text" name="notes" placeholder="Obiettivo / nota (facoltativo)" aria-label="Obiettivo o nota della sessione" />
        <button type="submit" class="bento-primary-btn">+ Programma</button>
      </form>
    </section>
  `}function te(t){let n=t.sessions.filter(e=>e.status===`completed`);return`
    <section class="card ses-panel">
      <div class="home-ov-head">
        <h2>Storico sessioni</h2>
        <span class="badge">${n.length}</span>
      </div>
      ${n.length?`<div class="ses-arch-grid">
              ${n.map(t=>{let n=t.subjects?.color||`#4f8cff`,r=(t.session_items||[]).map(e=>e.program_items?.title).filter(Boolean),i=M(t.ended_at||t.started_at||t.created_at);return`
                    <details class="ses-arch" style="--c:${e(n)}">
                      <summary>
                        <span class="dot" style="background:${e(n)}"></span>
                        <strong>${e(t.subjects?.name||`Sessione libera`)}</strong>
                        <span class="muted">${e(i)}</span>
                        <span class="badge">${j(t.duration_minutes)}</span>
                        ${t.comprehension_rating?`<span class="badge">${t.comprehension_rating}/5</span>`:``}
                      </summary>
                      <div class="ses-arch-body">
                        ${r.length?`<p><strong>Argomenti:</strong> ${r.map(e).join(`, `)}</p>`:``}
                        ${t.activity_types?.length?`<p><strong>Attività:</strong> ${t.activity_types.map(e).join(`, `)}</p>`:``}
                        ${t.difficulties?`<p><strong>Difficoltà:</strong> ${e(t.difficulties)}</p>`:``}
                        ${t.to_review?`<p><strong>Da rivedere:</strong> ${e(t.to_review)}</p>`:``}
                        ${t.notes?`<p><strong>Note:</strong> ${e(t.notes)}</p>`:``}
                        <button type="button" class="ghost day-mini-btn" data-arch-del="${t.id}">Elimina dallo storico</button>
                      </div>
                    </details>
                  `}).join(``)}
            </div>`:`<p class="muted st-empty">Nessuna sessione completata registrata.</p>`}
    </section>
  `}function $(t,n,a,s){s.tickTimer&&=(clearInterval(s.tickTimer),null),R(t,n,s);let c=Z(s);a.innerHTML=`
    ${s.error?`<p class="muted tt-err">${e(s.error)}</p>`:``}
    <div class="ses-main-split">
      <div class="bento-col ses-col-left">
        ${X(s)}
        ${c}
      </div>
      <div class="bento-col ses-col-right">
        ${ee(s)}
      </div>
    </div>
    ${te(s)}
  `,s.active?.status===`running`&&(s.tickTimer=setInterval(()=>{if(!a.isConnected){clearInterval(s.tickTimer),s.tickTimer=null;return}let e=a.querySelector(`#ses-clock`);e&&(e.textContent=A(k(s.active)))},500));let u=a.querySelector(`#ses-guided-subject`);u&&u.addEventListener(`change`,()=>{s.guidedSubjectId=u.value,s.guidedPicker=H(),$(t,n,a,s)});let d=B(s,s.guidedSubjectId),f=Y({pickerEl:a.querySelector(`[data-topic-picker="guided"]`),roots:d.roots,topics:d.topics,picker:s.guidedPicker}),m=a.querySelector(`#ses-guided-form`),h=J(m);m?.addEventListener(`change`,e=>{e.target.name===`item_id`&&f?.syncSelection()}),a.querySelector(`#ses-start-free`)?.addEventListener(`click`,()=>{s.guidedPicker=H(),s.summaryPicker=null,s.active=z({mode:`free`,subjectId:null}),$(t,n,a,s)}),m?.addEventListener(`submit`,e=>{if(e.preventDefault(),h())return;let r=e.target,i=[...r.querySelectorAll(`[name="item_id"]:checked`)].map(e=>e.value),o=[...r.querySelectorAll(`[name="activity_type"]:checked`)].map(e=>e.value);s.guidedPicker=H(),s.summaryPicker=null,s.active=z({mode:`guided`,subjectId:r.subject_id.value||null,itemIds:i,activityTypes:o}),$(t,n,a,s)}),a.querySelector(`#ses-pause`)?.addEventListener(`click`,()=>{let e=s.active.segments,r=e[e.length-1];r&&!r.end&&(r.end=Date.now()),s.active.status=`paused`,O(s.active),$(t,n,a,s)}),a.querySelector(`#ses-resume`)?.addEventListener(`click`,()=>{s.active.segments.push({start:Date.now(),end:null}),s.active.status=`running`,O(s.active),$(t,n,a,s)}),a.querySelector(`#ses-finish`)?.addEventListener(`click`,()=>{let e=s.active.segments,r=e[e.length-1];r&&!r.end&&(r.end=Date.now()),s.active.status=`summary`,s.summaryPicker=null,O(s.active),$(t,n,a,s)}),a.querySelector(`#ses-cancel`)?.addEventListener(`click`,async()=>{await C(`Annullare la sessione in corso?`)&&(s.active=null,s.summaryPicker=null,O(null),$(t,n,a,s))});let g=a.querySelector(`#ses-sum-subject`);g&&g.addEventListener(`change`,()=>{s.active.subjectId=g.value||null,s.active.itemIds=[],s.summaryPicker=null,O(s.active),$(t,n,a,s)}),a.querySelector(`#ses-back-timer`)?.addEventListener(`click`,()=>{s.active.segments.push({start:Date.now(),end:null}),s.active.status=`running`,s.summaryPicker=null,O(s.active),$(t,n,a,s)}),a.querySelector(`#ses-discard`)?.addEventListener(`click`,async()=>{await C(`Scartare la sessione senza salvarla?`)&&(s.active=null,s.summaryPicker=null,O(null),$(t,n,a,s))});let _=s.active?.status===`summary`?B(s,s.active.subjectId||``):{roots:[],topics:[]},v=s.active?.status===`summary`?Y({pickerEl:a.querySelector(`[data-topic-picker="summary"]`),roots:_.roots,topics:_.topics,picker:s.summaryPicker}):null,y=a.querySelector(`#ses-summary-form`),b=J(y);y?.addEventListener(`change`,e=>{let t=e.target;if(t.name===`item_id`){let e=[...y.querySelectorAll(`[name="item_id"]`)],n=r=>{for(let i of e)i.dataset.parent===r&&(i.checked=t.checked,n(i.value))};n(t.value),v?.syncSelection()}else t.id===`ses-sum-rating`?y.querySelectorAll(`[data-item-rating]`).forEach(e=>{e.dataset.touched||(e.value=t.value)}):t.dataset.itemRating&&(t.dataset.touched=`1`)}),y?.addEventListener(`submit`,async e=>{if(e.preventDefault(),b())return;let i=e.target;i.querySelectorAll(`[type="submit"]`).forEach(e=>e.disabled=!0);let c=i.comprehension_rating.value?Number(i.comprehension_rating.value):null,u=[...i.querySelectorAll(`[name="item_id"]:checked`)].map(e=>{let t=i.querySelector(`[data-item-rating="${e.value}"]`);return{id:e.value,rating:t?.value?Number(t.value):c}}),d=[...i.querySelectorAll(`[name="activity_type"]:checked`)].map(e=>e.value),f={subject_id:i.subject_id.value||null,mode:s.active.mode,status:`completed`,started_at:new Date(s.active.startedAt).toISOString(),ended_at:new Date().toISOString(),duration_minutes:Number(i.duration_minutes.value)||1,activity_types:d,comprehension_rating:c,difficulties:i.difficulties.value.trim()||null,to_review:i.to_review.value.trim()||null,notes:i.notes.value.trim()||null};try{s.active.plannedId?await o(s.active.plannedId,f,u):await l(f,u),await I(s.items,u);let e=[...i.querySelectorAll(`[name="done_task_id"]:checked`)].map(e=>e.value);for(let t of e){await r(t,{is_done:!0});let e=(s.tasks||[]).find(e=>e.id===t);for(let t of e?.task_subitems||[])t.is_done||await p(t.id,{is_done:!0})}s.active=null,s.summaryPicker=null,O(null),s.error=``,await L(s),$(t,n,a,s)}catch(e){s.error=`Errore salvataggio: `+e.message,$(t,n,a,s)}});let x=P(s.subjects,s.items,s.exams,s.sessions,s.dismissed),S=new Map(x.map(e=>[e.key,e]));a.querySelectorAll(`[data-sug-start]`).forEach(e=>e.addEventListener(`click`,()=>{let r=S.get(e.dataset.sugStart);r&&(s.guidedPicker=H(),s.summaryPicker=null,s.active=z({mode:`guided`,subjectId:r.subjectId,itemIds:r.itemIds,notes:r.title}),$(t,n,a,s))})),a.querySelectorAll(`[data-sug-plan]`).forEach(e=>e.addEventListener(`click`,async()=>{let r=S.get(e.dataset.sugPlan);if(r&&!e.disabled){e.disabled=!0;try{await l({subject_id:r.subjectId,mode:`guided`,status:`planned`,planned_date:N(),notes:r.title},r.itemIds),s.dismissed.add(r.key),await L(s),$(t,n,a,s)}catch(e){s.error=`Errore: `+e.message,$(t,n,a,s)}}})),a.querySelectorAll(`[data-sug-dismiss]`).forEach(e=>e.addEventListener(`click`,()=>{s.dismissed.add(e.dataset.sugDismiss),$(t,n,a,s)})),a.querySelector(`#ses-plan-form`)?.addEventListener(`submit`,async e=>{e.preventDefault();let r=e.target;try{await l({subject_id:r.subject_id.value||null,mode:`guided`,status:`planned`,planned_date:r.planned_date.value||null,planned_start:r.planned_start.value||null,planned_end:r.planned_end.value||null,notes:r.notes.value.trim()||null}),await L(s),$(t,n,a,s)}catch(e){s.error=`Errore: `+e.message,$(t,n,a,s)}});let w=async(e,r,i)=>{if(!e.disabled){e.closest(`.row`)?.querySelectorAll(`button`).forEach(e=>e.disabled=!0);try{await o(r,i),s.error=``,await L(s),$(t,n,a,s)}catch(e){s.error=`Errore: `+e.message,$(t,n,a,s)}}};a.querySelectorAll(`[data-plan-today]`).forEach(e=>e.addEventListener(`click`,()=>w(e,e.dataset.planToday,{planned_date:N()}))),a.querySelectorAll(`[data-plan-cancel]`).forEach(e=>e.addEventListener(`click`,()=>w(e,e.dataset.planCancel,{status:`cancelled`}))),a.querySelectorAll(`[data-plan-start]`).forEach(e=>e.addEventListener(`click`,()=>{let r=s.sessions.find(t=>t.id===e.dataset.planStart);r&&(s.guidedPicker=H(),s.summaryPicker=null,s.active=z({plannedId:r.id,mode:r.mode||`guided`,subjectId:r.subject_id,itemIds:(r.session_items||[]).map(e=>e.program_item_id),notes:r.notes||``}),$(t,n,a,s))})),a.querySelectorAll(`[data-plan-del], [data-arch-del]`).forEach(e=>e.addEventListener(`click`,async()=>{let r=e.dataset.planDel||e.dataset.archDel;if(await C(`Eliminare questa sessione?`))try{await i(r),await L(s),$(t,n,a,s)}catch(e){s.error=`Errore: `+e.message,$(t,n,a,s)}}))}export{F as renderSessions};