import{Ht as e,Jt as t,Pt as n,R as r,Vt as i,Y as a,bt as o,ct as s,et as c,g as l,n as u,r as d,t as f,tt as p,vt as m,wt as h,zt as g}from"./index-DLnmk3jv.js";import{c as _,i as v,r as y}from"./calculations-BiiBCiSM.js";import{i as b,o as x,r as S,t as C}from"./confirm-BXfZixQx.js";var w=`sm-active-session`,T=[`Studio teorico`,`Riscrittura appunti`,`Revisione`,`Esercizi`,`Dimostrazioni`,`Comprensione`,`Riproduzione`,`Ripasso programmato`];function E(){try{let e=localStorage.getItem(w);return e?JSON.parse(e):null}catch{return null}}function D(e){try{e?localStorage.setItem(w,JSON.stringify(e)):localStorage.removeItem(w)}catch{}}function O(e){D(e),u(e)}function k(e){if(!e||!Array.isArray(e.segments))return 0;let t=Date.now();return e.segments.reduce((e,n)=>e+Math.max(0,(n.end??t)-n.start),0)}function A(e){let t=Math.floor(e/1e3);return[Math.floor(t/3600),Math.floor(t%3600/60),t%60].map(e=>String(e).padStart(2,`0`)).join(`:`)}function j(e){if(!e)return`0 min`;let t=Math.floor(e/60),n=e%60;return t?n?`${t}h ${n}m`:`${t}h`:`${n} min`}function M(e){if(!e)return``;let t=b(e),[n,r,i]=t.split(`-`).map(Number);return!n||!r||!i?t:`${i} ${S[r-1].slice(0,3).toLowerCase()} ${n}`}function N(){let e=new Date;return x(e.getFullYear(),e.getMonth(),e.getDate())}function P(e,t,n,r,i){let a=[],o=new Date,s=new Date(o.getFullYear(),o.getMonth(),o.getDate(),12,0,0),c=new Map(e.map(e=>[e.id,e]));for(let e of n){if(e.status===`passed`)continue;let n=[...e.exam_appointments||[]].filter(e=>e.outcome===`scheduled`).sort((e,t)=>e.exam_date.localeCompare(t.exam_date)).find(e=>new Date(e.exam_date+`T12:00:00`)>=s);if(!n)continue;let r=Math.round((new Date(n.exam_date+`T12:00:00`)-s)/864e5);if(r>21)continue;let o=`exam-${e.id}`;if(i.has(o))continue;let l=e.subject_id?c.get(e.subject_id):null,u=e.subject_id?t.filter(t=>t.subject_id===e.subject_id&&(t.status===`to_consolidate`||t.status===`in_progress`||t.status===`not_started`)).slice(0,3):[];a.push({key:o,title:`Prepara esame: ${e.title}`,reason:r===0?`Appello oggi`:r===1?`Appello domani`:`Appello tra ${r} giorni`,subjectId:l?.id||null,color:l?.color||`#4f8cff`,itemIds:u.map(e=>e.id),itemLabels:u.map(e=>e.title)})}let l=new Set(r.filter(e=>e.status===`completed`).slice(0,5).map(e=>e.subject_id).filter(Boolean));for(let n of e){let e=t.filter(e=>e.subject_id===n.id),r=e.filter(e=>e.status===`to_consolidate`),o=e.filter(e=>e.status===`not_started`),s=`subj-${n.id}`;if(!i.has(s)){if(r.length){let e=r.slice(0,3);a.push({key:s,title:`Consolida ${n.name}`,reason:`${r.length} argomenti da consolidare`,subjectId:n.id,color:n.color,itemIds:e.map(e=>e.id),itemLabels:e.map(e=>e.title)})}else if(o.length&&!l.has(n.id)){let e=o.slice(0,2);a.push({key:s,title:`Riprendi ${n.name}`,reason:`${o.length} argomenti non ancora iniziati`,subjectId:n.id,color:n.color,itemIds:e.map(e=>e.id),itemLabels:e.map(e=>e.title)})}}}return a.slice(0,5)}async function F(e){e.innerHTML=`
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
  `;let t=e.querySelector(`#ses-status`),n=e.querySelector(`#ses-hero-stats`),r=e.querySelector(`#ses-body`);try{let e={subjects:[],items:[],exams:[],sessions:[],tasks:[],dismissed:new Set,active:E(),guidedSubjectId:``,guidedPicker:H(),summaryPicker:null,plannedSubjectId:``,error:``,tickTimer:null};await L(e),R(t,n,e),$(t,n,r,e);let i=async()=>{let i=await f(()=>e.active).catch(()=>void 0);if(i===void 0||!r.isConnected)return;let a=e.active&&!i,o=e.active?.status!==i?.status||e.active?.subjectId!==i?.subjectId||e.active?.startedAt!==i?.startedAt;e.active=i,D(i),(!i||i.status!==`summary`||o)&&(e.summaryPicker=null),a&&await L(e).catch(()=>null),$(t,n,r,e)},a=()=>{r.isConnected?document.visibilityState===`visible`&&i():document.removeEventListener(`visibilitychange`,a)};document.addEventListener(`visibilitychange`,a),await i()}catch(e){t.textContent=`Errore: `+e.message}}async function I(e,t){let r=new Map(e.map(e=>[e.id,e])),i=new Set(e.map(e=>e.parent_id).filter(Boolean)),o=t.filter(e=>r.has(e.id)&&!i.has(e.id)).map(e=>({id:e.id,patch:_(r.get(e.id),e.rating)})).filter(e=>e.patch);if(!o.length)return;let s=await a().catch(()=>({low:1}));for(let{id:e,patch:t}of o)await n(e,t),d.has(t.status)&&await h(e,t.status,s.low).catch(()=>null)}async function L(e){let[t,n,r,i,a]=await Promise.all([p(),c(),s(),m(),o().catch(()=>[])]);e.subjects=t,e.items=n,e.exams=r,e.sessions=i,e.tasks=a,!e.guidedSubjectId&&t.length&&(e.guidedSubjectId=t[0].id),!e.plannedSubjectId&&t.length&&(e.plannedSubjectId=t[0].id)}function R(e,t,n){let r=n.sessions.filter(e=>e.status===`completed`),i=r.reduce((e,t)=>e+(t.duration_minutes||0),0),a=n.sessions.filter(e=>e.status===`planned`).length,o=Date.now()-6048e5,s=r.filter(e=>new Date(e.ended_at||e.started_at||e.created_at).getTime()>=o).reduce((e,t)=>e+(t.duration_minutes||0),0);if(e.textContent=r.length?`Ultimi 7 giorni: ${j(s)} di studio`:`Nessuna sessione svolta finora`,t){let e=n.active?.status===`running`?`In corso`:n.active?.status===`paused`?`In pausa`:n.active?.status===`summary`?`Riepilogo`:`Pronto`;t.innerHTML=`
      <span><strong>${r.length}</strong> svolte</span>
      <span><strong>${j(i)}</strong> totali</span>
      <span><strong>${a}</strong> programmate</span>
      <span><strong>${e}</strong> timer</span>
    `,t.hidden=!1}}function z({plannedId:e=null,mode:t=`guided`,subjectId:n=null,itemIds:r=[],activityTypes:i=[],notes:a=``}){let o=Date.now(),s={plannedId:e,mode:t,subjectId:n,itemIds:r,activityTypes:i,notes:a,startedAt:o,segments:[{start:o,end:null}],status:`running`};return O(s),s}function B(e,t){let n=y(e.items.filter(e=>e.subject_id===t));return{roots:n,topics:v(n)}}function V(e,t){return B(e,t).topics}function H(e=!1){return{open:e,query:``,collapsed:new Set}}function U(e){return String(e||``).toLowerCase().normalize(`NFD`).replace(/[\u0300-\u036f]/g,``).trim()}function W(e,t){return e>0?`${e} scelt${e===1?`o`:`i`} su ${t}`:`${t} argoment${t===1?`o`:`i`}`}function G(e,t,n){let r=new Set,i=(e,a,o)=>{let s=!1;for(let c of e){let e=!t||U(c.title).includes(t);if(t){let t=i(c.children,!1,o||e);(o||e||t)&&(r.add(c.id),s=!0)}else a||r.add(c.id),i(c.children,a||n.has(c.id),!1)}return s};return i(e,!1,!1),r}function K(e){return e.map(e=>`
      <span class="ses-picked-tag">
        <span>${t(e.title)}</span>
        <button type="button" class="ses-picked-x" data-topic-remove="${t(e.id)}" aria-label="Togli ${t(e.title)}">×</button>
      </span>`).join(``)}function q({idPrefix:e,roots:n,topics:r,selectedIds:i,subjectColor:a,picker:o,showRatings:s,hint:c}){if(!r.length)return``;let l=new Set(i||[]),u=r.filter(({item:e})=>l.has(e.id)).map(({item:e})=>e),d=r.filter(({item:e})=>e.children.length>0).map(({item:e})=>e.id),f=d.length>0,p=U(o.query),m=G(n,p,o.collapsed),h=f&&d.every(e=>o.collapsed.has(e));return`
    <div class="ses-picker" data-topic-picker="${e}" style="--c:${t(a||`var(--home-accent)`)}">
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
        ${c?`<span class="muted ses-picker-hint">${t(c)}</span>`:``}
        <div class="ses-picker-tools">
          <input type="search" class="ses-picker-search" data-picker-search placeholder="Cerca argomento…" aria-label="Cerca argomento" value="${t(o.query)}" />
          <div class="ses-picker-actions">
            ${f?`<button type="button" class="ghost ses-picker-action" data-picker-collapse-all ${p?`disabled`:``}>${h?`Espandi tutto`:`Comprimi tutto`}</button>`:``}
            <button type="button" class="ghost ses-picker-action" data-picker-clear ${u.length?``:`disabled`}>Togli tutte le spunte</button>
          </div>
        </div>
        <div class="ses-topics" data-picker-list>
          ${r.map(({item:e,depth:n})=>{let r=e.children.length>0,i=!p&&r&&o.collapsed.has(e.id),a=!m.has(e.id),c=l.has(e.id);return`
                <div class="ses-topic-row${r?` is-group`:``}" style="--depth:${n}" data-topic-row="${t(e.id)}" ${a?`hidden`:``}>
                  ${f?r?`<button type="button" class="ghost ses-topic-toggle" data-topic-toggle="${t(e.id)}" aria-expanded="${!i}" aria-label="${i?`Apri`:`Chiudi`} ${t(e.title)}" ${p?`disabled`:``}>${i?`▸`:`▾`}</button>`:`<span class="ses-topic-spacer" aria-hidden="true"></span>`:``}
                  <label class="ses-topic${r?` ses-topic-group`:``}">
                    <input type="checkbox" name="item_id" value="${t(e.id)}" ${s?`data-parent="${t(e.parent_id||``)}"`:``} ${c?`checked`:``} />
                    <span>${t(e.title)}</span>
                    ${s&&!r?`<select class="ses-chip-rate" data-item-rating="${t(e.id)}" aria-label="Voto per ${t(e.title)}">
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
  `}function J(e){if(!e)return()=>!1;let t=!1;return e.addEventListener(`pointerdown`,e=>{t=!!e.target.closest(`[type="submit"]`)}),e.addEventListener(`focusin`,e=>{e.target.matches(`[data-picker-search]`)&&(t=!1)}),e.addEventListener(`input`,e=>{e.target.matches(`[data-picker-search]`)&&(t=!1)}),()=>{let e=!!document.activeElement?.matches(`[data-picker-search]`)&&!t;return t=!1,e}}function Y({pickerEl:e,roots:t,topics:n,picker:r}){if(!e)return null;let i=e.querySelector(`[data-picker-toggle]`),a=e.querySelector(`[data-picker-count]`),o=e.querySelector(`[data-picker-tags]`),s=e.querySelector(`[data-picker-panel]`),c=e.querySelector(`[data-picker-search]`),l=e.querySelector(`[data-picker-collapse-all]`),u=e.querySelector(`[data-picker-clear]`),d=e.querySelector(`[data-picker-empty]`),f=new Map([...e.querySelectorAll(`[data-topic-row]`)].map(e=>[e.dataset.topicRow,e])),p=new Map([...e.querySelectorAll(`[data-topic-toggle]`)].map(e=>[e.dataset.topicToggle,e])),m=[...e.querySelectorAll(`input[name="item_id"]`)],h=new Map(n.map(({item:e})=>[e.id,e])),g=n.filter(({item:e})=>e.children.length>0).map(({item:e})=>e.id),_=()=>{let e=m.filter(e=>e.checked).map(e=>h.get(e.value)).filter(Boolean);a.textContent=W(e.length,n.length),a.classList.toggle(`has-selection`,e.length>0),o.innerHTML=K(e),o.hidden=e.length===0,u.disabled=e.length===0},v=()=>{let e=U(r.query),n=G(t,e,r.collapsed);for(let[e,t]of f)t.hidden=!n.has(e);for(let[t,n]of p){let i=!e&&r.collapsed.has(t),a=h.get(t)?.title||``;n.textContent=i?`▸`:`▾`,n.setAttribute(`aria-expanded`,String(!i)),n.setAttribute(`aria-label`,`${i?`Apri`:`Chiudi`} ${a}`),n.disabled=!!e}if(l){let t=g.length>0&&g.every(e=>r.collapsed.has(e));l.textContent=t?`Espandi tutto`:`Comprimi tutto`,l.disabled=!!e}d.hidden=n.size>0};i.addEventListener(`click`,()=>{r.open=!r.open,s.hidden=!r.open,i.textContent=r.open?`Chiudi ▴`:`Scegli ▾`,i.setAttribute(`aria-expanded`,String(r.open))});let y=e=>{(e.key===`Enter`||e.code===`Enter`||e.code===`NumpadEnter`||e.keyCode===13||e.which===13)&&(e.preventDefault(),e.stopPropagation())};return c.addEventListener(`keydown`,y),c.addEventListener(`keypress`,y),c.addEventListener(`input`,()=>{r.query=c.value,v()}),e.addEventListener(`click`,e=>{let t=e.target.closest(`[data-topic-remove]`);if(t){let e=m.find(e=>e.value===t.dataset.topicRemove);e&&e.checked&&(e.checked=!1,e.dispatchEvent(new Event(`change`,{bubbles:!0})));return}let n=e.target.closest(`[data-topic-toggle]`);if(n&&!U(r.query)){let e=n.dataset.topicToggle;r.collapsed.has(e)?r.collapsed.delete(e):r.collapsed.add(e),v()}}),l?.addEventListener(`click`,()=>{U(r.query)||(g.length>0&&g.every(e=>r.collapsed.has(e))?r.collapsed.clear():g.forEach(e=>r.collapsed.add(e)),v())}),u.addEventListener(`click`,()=>{for(let e of m)e.checked=!1;_()}),{syncSelection:_}}function X(e){let n=e.active;if(!n){let n=[`<option value="">Nessuna materia (generica)</option>`,...e.subjects.map(n=>`<option value="${n.id}" ${n.id===e.guidedSubjectId?`selected`:``}>${t(n.name)}</option>`)].join(``),r=e.subjects.find(t=>t.id===e.guidedSubjectId),{roots:i,topics:a}=B(e,e.guidedSubjectId);return`
      <section class="card ses-panel ses-start-card">
        <div class="home-ov-head">
          <h2>Nuova sessione</h2>
          <button type="button" class="ghost day-mini-btn" id="ses-start-free">Avvio rapido (libera)</button>
        </div>
        <form id="ses-guided-form" class="stack ses-guided-form">
          <select name="subject_id" id="ses-guided-subject" aria-label="Materia">${n}</select>
          ${q({idPrefix:`guided`,roots:i,topics:a,selectedIds:[],subjectColor:r?.color,picker:e.guidedPicker,showRatings:!1,hint:`Argomenti da trattare (facoltativo):`})}
          <div class="ses-checklist">
            <span class="muted">Attività previste (facoltativo):</span>
            <div class="ses-chips">
              ${T.map(e=>`
                <label class="ses-chip">
                  <input type="checkbox" name="activity_type" value="${t(e)}" />
                  <span>${t(e)}</span>
                </label>
              `).join(``)}
            </div>
          </div>
          <button type="submit" class="bento-primary-btn">Avvia sessione guidata</button>
        </form>
      </section>
    `}let r=e.subjects.find(e=>e.id===n.subjectId);if(n.status===`running`||n.status===`paused`){let i=n.status===`running`,a=V(e,n.subjectId).filter(({item:e})=>(n.itemIds||[]).includes(e.id)).map(({item:e})=>e.title);return`
      <section class="card ses-timer-card">
        <div class="ses-timer-top">
          <span class="badge">${n.mode===`free`?`Sessione libera`:`Sessione guidata`}</span>
          ${r?`<span class="ses-subj-pill"><span class="dot" style="background:${t(r.color)}"></span>${t(r.name)}</span>`:``}
        </div>
        <div class="ses-clock" id="ses-clock">${A(k(n))}</div>
        ${a.length?`<p class="muted ses-active-topics">${a.map(e=>t(e)).join(` · `)}</p>`:``}
        <div class="row ses-timer-actions">
          ${i?`<button type="button" id="ses-pause">Pausa</button>`:`<button type="button" id="ses-resume">Riprendi</button>`}
          <button type="button" class="ghost" id="ses-finish">Termina</button>
          <button type="button" class="ghost" id="ses-cancel">Annulla</button>
        </div>
      </section>
    `}let i=Math.max(1,Math.round(k(n)/6e4)),a=n.subjectId||``,{roots:o,topics:s}=B(e,a),c=n.itemIds||[];if(!e.summaryPicker){let t=new Set(s.map(({item:e})=>e.id));e.summaryPicker=H(c.some(e=>t.has(e)))}return`
    <section class="card ses-summary-card">
      <h2>Riepilogo sessione</h2>
      <form id="ses-summary-form" class="stack">
        <div class="row">
          <select name="subject_id" id="ses-sum-subject" aria-label="Materia">
            <option value="">Nessuna materia</option>
            ${e.subjects.map(e=>`<option value="${e.id}" ${e.id===a?`selected`:``}>${t(e.name)}</option>`).join(``)}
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
          ${q({idPrefix:`summary`,roots:o,topics:s,selectedIds:c,subjectColor:r?.color,picker:e.summaryPicker,showRatings:!0,hint:`Argomenti trattati e voto di quanto ti sono venuti bene:`})}
        </div>

        <div class="ses-checklist">
          <span class="muted">Attività svolte:</span>
          <div class="ses-chips">
            ${T.map(e=>`
              <label class="ses-chip">
                <input type="checkbox" name="activity_type" value="${t(e)}" ${(n.activityTypes||[]).includes(e)?`checked`:``} />
                <span>${t(e)}</span>
              </label>
            `).join(``)}
          </div>
        </div>

        ${(()=>{let n=(e.tasks||[]).filter(e=>!e.is_done&&(!a||!e.subject_id||e.subject_id===a));return n.length?`
              <div class="ses-checklist">
                <span class="muted">Segna come completate (Cose da fare):</span>
                <div class="ses-chips">
                  ${n.map(e=>`
                    <label class="ses-chip">
                      <input type="checkbox" name="done_task_id" value="${e.id}" />
                      <span>${t(e.title)}</span>
                    </label>
                  `).join(``)}
                </div>
              </div>
            `:``})()}

        <input type="text" name="difficulties" placeholder="Difficoltà incontrate (facoltativo)" />
        <input type="text" name="to_review" placeholder="Concetti da rivedere (facoltativo)" />
        <textarea name="notes" rows="2" placeholder="Annotazioni sulla sessione (facoltativo)">${t(n.notes||``)}</textarea>

        <div class="row">
          <button type="submit" class="bento-primary-btn">Salva sessione</button>
          <button type="button" class="ghost" id="ses-back-timer">Riprendi timer</button>
          <button type="button" class="ghost" id="ses-discard">Scarta</button>
        </div>
      </form>
    </section>
  `}function Z(e){let n=P(e.subjects,e.items,e.exams,e.sessions,e.dismissed);return n.length?`
    <section class="card ses-panel">
      <div class="home-ov-head">
        <h2>Sessioni suggerite</h2>
        <span class="badge">${n.length}</span>
      </div>
      <div class="ses-items-grid">
        ${n.map(e=>`
          <div class="ses-item" style="--c:${t(e.color)}">
            <div class="ses-item-main">
              <strong>${t(e.title)}</strong>
              <span class="muted">${t(e.reason)}${e.itemLabels.length?` · ${e.itemLabels.map(t).join(`, `)}`:``}</span>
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
  `:``}function Q(e,n,r){let i=e.subjects?.color||`#4f8cff`,a=(e.session_items||[]).map(e=>e.program_items?.title).filter(Boolean),o=[e.planned_start?e.planned_start.slice(0,5):``,e.planned_end?`–${e.planned_end.slice(0,5)}`:``].filter(Boolean).join(` `),s=r?o:[e.planned_date?M(e.planned_date):`Da datare`,o].filter(Boolean).join(` `),c=[s?t(s):``,a.map(t).join(`, `)].filter(Boolean).join(` · `);return`
    <div class="ses-item" style="--c:${t(i)}">
      <div class="ses-item-main">
        <div class="ses-item-top">
          <strong>${t(e.subjects?.name||`Sessione di studio`)}</strong>
          ${r?`<span class="badge badge-late">Scaduta il ${t(M(e.planned_date))}</span>`:``}
        </div>
        ${c?`<span class="muted">${c}</span>`:``}
        ${e.notes?`<small class="muted">${t(e.notes)}</small>`:``}
      </div>
      <div class="row">
        ${r?`<button type="button" class="ghost" data-plan-today="${e.id}">Sposta a oggi</button>
               <button type="button" class="ghost" data-plan-cancel="${e.id}">Annulla</button>`:``}
        <button type="button" class="bento-primary-btn" data-plan-start="${e.id}" ${n.active?`disabled`:``}>Avvia</button>
        <button type="button" class="ghost" data-plan-del="${e.id}" aria-label="Elimina">✕</button>
      </div>
    </div>
  `}function ee(e){let n=N(),r=e.sessions.filter(e=>e.status===`planned`).sort((e,t)=>(e.planned_date||`9`).localeCompare(t.planned_date||`9`)),i=r.filter(e=>e.planned_date&&e.planned_date<n),a=r.filter(e=>!e.planned_date||e.planned_date>=n),o=[`<option value="">Materia (facoltativa)</option>`,...e.subjects.map(n=>`<option value="${n.id}" ${n.id===e.plannedSubjectId?`selected`:``}>${t(n.name)}</option>`)].join(``);return`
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
                ${i.map(t=>Q(t,e,!0)).join(``)}
              </div>
            </div>`:``}
      ${a.length?`<div class="ses-items-grid">
              ${a.map(t=>Q(t,e,!1)).join(``)}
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
  `}function te(e){let n=e.sessions.filter(e=>e.status===`completed`);return`
    <section class="card ses-panel">
      <div class="home-ov-head">
        <h2>Storico sessioni</h2>
        <span class="badge">${n.length}</span>
      </div>
      ${n.length?`<div class="ses-arch-grid">
              ${n.map(e=>{let n=e.subjects?.color||`#4f8cff`,r=(e.session_items||[]).map(e=>e.program_items?.title).filter(Boolean),i=M(e.ended_at||e.started_at||e.created_at);return`
                    <details class="ses-arch" style="--c:${t(n)}">
                      <summary>
                        <span class="dot" style="background:${t(n)}"></span>
                        <strong>${t(e.subjects?.name||`Sessione libera`)}</strong>
                        <span class="muted">${t(i)}</span>
                        <span class="badge">${j(e.duration_minutes)}</span>
                        ${e.comprehension_rating?`<span class="badge">${e.comprehension_rating}/5</span>`:``}
                      </summary>
                      <div class="ses-arch-body">
                        ${r.length?`<p><strong>Argomenti:</strong> ${r.map(t).join(`, `)}</p>`:``}
                        ${e.activity_types?.length?`<p><strong>Attività:</strong> ${e.activity_types.map(t).join(`, `)}</p>`:``}
                        ${e.difficulties?`<p><strong>Difficoltà:</strong> ${t(e.difficulties)}</p>`:``}
                        ${e.to_review?`<p><strong>Da rivedere:</strong> ${t(e.to_review)}</p>`:``}
                        ${e.notes?`<p><strong>Note:</strong> ${t(e.notes)}</p>`:``}
                        <button type="button" class="ghost day-mini-btn" data-arch-del="${e.id}">Elimina dallo storico</button>
                      </div>
                    </details>
                  `}).join(``)}
            </div>`:`<p class="muted st-empty">Nessuna sessione completata registrata.</p>`}
    </section>
  `}function $(n,a,o,s){s.tickTimer&&=(clearInterval(s.tickTimer),null),R(n,a,s);let c=Z(s);o.innerHTML=`
    ${s.error?`<p class="muted tt-err">${t(s.error)}</p>`:``}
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
  `,s.active?.status===`running`&&(s.tickTimer=setInterval(()=>{if(!o.isConnected){clearInterval(s.tickTimer),s.tickTimer=null;return}let e=o.querySelector(`#ses-clock`);e&&(e.textContent=A(k(s.active)))},500));let u=o.querySelector(`#ses-guided-subject`);u&&u.addEventListener(`change`,()=>{s.guidedSubjectId=u.value,s.guidedPicker=H(),$(n,a,o,s)});let d=B(s,s.guidedSubjectId),f=Y({pickerEl:o.querySelector(`[data-topic-picker="guided"]`),roots:d.roots,topics:d.topics,picker:s.guidedPicker}),p=o.querySelector(`#ses-guided-form`),m=J(p);p?.addEventListener(`change`,e=>{e.target.name===`item_id`&&f?.syncSelection()}),o.querySelector(`#ses-start-free`)?.addEventListener(`click`,()=>{s.guidedPicker=H(),s.summaryPicker=null,s.active=z({mode:`free`,subjectId:null}),$(n,a,o,s)}),p?.addEventListener(`submit`,e=>{if(e.preventDefault(),m())return;let t=e.target,r=[...t.querySelectorAll(`[name="item_id"]:checked`)].map(e=>e.value),i=[...t.querySelectorAll(`[name="activity_type"]:checked`)].map(e=>e.value);s.guidedPicker=H(),s.summaryPicker=null,s.active=z({mode:`guided`,subjectId:t.subject_id.value||null,itemIds:r,activityTypes:i}),$(n,a,o,s)}),o.querySelector(`#ses-pause`)?.addEventListener(`click`,()=>{let e=s.active.segments,t=e[e.length-1];t&&!t.end&&(t.end=Date.now()),s.active.status=`paused`,O(s.active),$(n,a,o,s)}),o.querySelector(`#ses-resume`)?.addEventListener(`click`,()=>{s.active.segments.push({start:Date.now(),end:null}),s.active.status=`running`,O(s.active),$(n,a,o,s)}),o.querySelector(`#ses-finish`)?.addEventListener(`click`,()=>{let e=s.active.segments,t=e[e.length-1];t&&!t.end&&(t.end=Date.now()),s.active.status=`summary`,s.summaryPicker=null,O(s.active),$(n,a,o,s)}),o.querySelector(`#ses-cancel`)?.addEventListener(`click`,async()=>{await C(`Annullare la sessione in corso?`)&&(s.active=null,s.summaryPicker=null,O(null),$(n,a,o,s))});let h=o.querySelector(`#ses-sum-subject`);h&&h.addEventListener(`change`,()=>{s.active.subjectId=h.value||null,s.active.itemIds=[],s.summaryPicker=null,O(s.active),$(n,a,o,s)}),o.querySelector(`#ses-back-timer`)?.addEventListener(`click`,()=>{s.active.segments.push({start:Date.now(),end:null}),s.active.status=`running`,s.summaryPicker=null,O(s.active),$(n,a,o,s)}),o.querySelector(`#ses-discard`)?.addEventListener(`click`,async()=>{await C(`Scartare la sessione senza salvarla?`)&&(s.active=null,s.summaryPicker=null,O(null),$(n,a,o,s))});let _=s.active?.status===`summary`?B(s,s.active.subjectId||``):{roots:[],topics:[]},v=s.active?.status===`summary`?Y({pickerEl:o.querySelector(`[data-topic-picker="summary"]`),roots:_.roots,topics:_.topics,picker:s.summaryPicker}):null,y=o.querySelector(`#ses-summary-form`),b=J(y);y?.addEventListener(`change`,e=>{let t=e.target;if(t.name===`item_id`){let e=[...y.querySelectorAll(`[name="item_id"]`)],n=r=>{for(let i of e)i.dataset.parent===r&&(i.checked=t.checked,n(i.value))};n(t.value),v?.syncSelection()}else t.id===`ses-sum-rating`?y.querySelectorAll(`[data-item-rating]`).forEach(e=>{e.dataset.touched||(e.value=t.value)}):t.dataset.itemRating&&(t.dataset.touched=`1`)}),y?.addEventListener(`submit`,async t=>{if(t.preventDefault(),b())return;let r=t.target;r.querySelectorAll(`[type="submit"]`).forEach(e=>e.disabled=!0);let c=r.comprehension_rating.value?Number(r.comprehension_rating.value):null,u=[...r.querySelectorAll(`[name="item_id"]:checked`)].map(e=>{let t=r.querySelector(`[data-item-rating="${e.value}"]`);return{id:e.value,rating:t?.value?Number(t.value):c}}),d=[...r.querySelectorAll(`[name="activity_type"]:checked`)].map(e=>e.value),f={subject_id:r.subject_id.value||null,mode:s.active.mode,status:`completed`,started_at:new Date(s.active.startedAt).toISOString(),ended_at:new Date().toISOString(),duration_minutes:Number(r.duration_minutes.value)||1,activity_types:d,comprehension_rating:c,difficulties:r.difficulties.value.trim()||null,to_review:r.to_review.value.trim()||null,notes:r.notes.value.trim()||null};try{s.active.plannedId?await g(s.active.plannedId,f,u):await l(f,u),await I(s.items,u);let t=[...r.querySelectorAll(`[name="done_task_id"]:checked`)].map(e=>e.value);for(let n of t){await i(n,{is_done:!0});let t=(s.tasks||[]).find(e=>e.id===n);for(let n of t?.task_subitems||[])n.is_done||await e(n.id,{is_done:!0})}s.active=null,s.summaryPicker=null,O(null),s.error=``,await L(s),$(n,a,o,s)}catch(e){s.error=`Errore salvataggio: `+e.message,$(n,a,o,s)}});let x=P(s.subjects,s.items,s.exams,s.sessions,s.dismissed),S=new Map(x.map(e=>[e.key,e]));o.querySelectorAll(`[data-sug-start]`).forEach(e=>e.addEventListener(`click`,()=>{let t=S.get(e.dataset.sugStart);t&&(s.guidedPicker=H(),s.summaryPicker=null,s.active=z({mode:`guided`,subjectId:t.subjectId,itemIds:t.itemIds,notes:t.title}),$(n,a,o,s))})),o.querySelectorAll(`[data-sug-plan]`).forEach(e=>e.addEventListener(`click`,async()=>{let t=S.get(e.dataset.sugPlan);if(t&&!e.disabled){e.disabled=!0;try{await l({subject_id:t.subjectId,mode:`guided`,status:`planned`,planned_date:N(),notes:t.title},t.itemIds),s.dismissed.add(t.key),await L(s),$(n,a,o,s)}catch(e){s.error=`Errore: `+e.message,$(n,a,o,s)}}})),o.querySelectorAll(`[data-sug-dismiss]`).forEach(e=>e.addEventListener(`click`,()=>{s.dismissed.add(e.dataset.sugDismiss),$(n,a,o,s)})),o.querySelector(`#ses-plan-form`)?.addEventListener(`submit`,async e=>{e.preventDefault();let t=e.target;try{await l({subject_id:t.subject_id.value||null,mode:`guided`,status:`planned`,planned_date:t.planned_date.value||null,planned_start:t.planned_start.value||null,planned_end:t.planned_end.value||null,notes:t.notes.value.trim()||null}),await L(s),$(n,a,o,s)}catch(e){s.error=`Errore: `+e.message,$(n,a,o,s)}});let w=async(e,t,r)=>{if(!e.disabled){e.closest(`.row`)?.querySelectorAll(`button`).forEach(e=>e.disabled=!0);try{await g(t,r),s.error=``,await L(s),$(n,a,o,s)}catch(e){s.error=`Errore: `+e.message,$(n,a,o,s)}}};o.querySelectorAll(`[data-plan-today]`).forEach(e=>e.addEventListener(`click`,()=>w(e,e.dataset.planToday,{planned_date:N()}))),o.querySelectorAll(`[data-plan-cancel]`).forEach(e=>e.addEventListener(`click`,()=>w(e,e.dataset.planCancel,{status:`cancelled`}))),o.querySelectorAll(`[data-plan-start]`).forEach(e=>e.addEventListener(`click`,()=>{let t=s.sessions.find(t=>t.id===e.dataset.planStart);t&&(s.guidedPicker=H(),s.summaryPicker=null,s.active=z({plannedId:t.id,mode:t.mode||`guided`,subjectId:t.subject_id,itemIds:(t.session_items||[]).map(e=>e.program_item_id),notes:t.notes||``}),$(n,a,o,s))})),o.querySelectorAll(`[data-plan-del], [data-arch-del]`).forEach(e=>e.addEventListener(`click`,async()=>{let t=e.dataset.planDel||e.dataset.archDel;if(await C(`Eliminare questa sessione?`))try{await r(t),await L(s),$(n,a,o,s)}catch(e){s.error=`Errore: `+e.message,$(n,a,o,s)}}))}export{F as renderSessions};