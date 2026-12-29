import{$n as e,Ct as t,Kt as n,Rt as r,Tt as i,Wt as a,a as o,dt as s,er as c,i as l,l as u,n as d,nr as f,nt as p,o as m,qt as h,r as g,rr as _,rt as v,s as y,t as b,ut as x,x as S,z as ee}from"./index-DvzCA3UF.js";import{i as C,n as w,r as T}from"./calculations-DVm9LM0d.js";import{n as te}from"./scene-CnOH7x2a.js";import{A as E}from"./program-links-F8RLCiVb.js";import{l as D,o as ne}from"./format-CAvMsMzz.js";import{t as O}from"./confirm-CGFEXS7W.js";import{a as k,c as re,d as ie,i as A,l as ae,n as oe,o as j,r as se,s as M,t as N,u as ce}from"./plan-link-CAKTguOo.js";var P=[`Studio teorico`,`Riscrittura appunti`,`Revisione`,`Esercizi`,`Dimostrazioni`,`Comprensione`,`Riproduzione`,`Ripasso programmato`],le=w.filter(e=>e.id!==`not_started`);function F(e){let t=Math.floor(e/1e3);return[Math.floor(t/3600),Math.floor(t%3600/60),t%60].map(e=>String(e).padStart(2,`0`)).join(`:`)}function I(e){if(!e)return`0 min`;let t=Math.floor(e/60),n=e%60;return t?n?`${t}h ${n}m`:`${t}h`:`${n} min`}function L(t){if(!t)return``;let n=c(t),[r,i,a]=n.split(`-`).map(Number);return!r||!i||!a?n:`${a} ${e[i-1].slice(0,3).toLowerCase()} ${r}`}function R(){let e=new Date;return f(e.getFullYear(),e.getMonth(),e.getDate())}function z(e,t,n,r,i){let a=[],o=new Date,s=new Date(o.getFullYear(),o.getMonth(),o.getDate(),12,0,0),c=new Map(e.map(e=>[e.id,e]));for(let e of n){if(e.status===`passed`)continue;let n=[...e.exam_appointments||[]].filter(e=>e.outcome===`scheduled`).sort((e,t)=>e.exam_date.localeCompare(t.exam_date)).find(e=>new Date(e.exam_date+`T12:00:00`)>=s);if(!n)continue;let r=Math.round((new Date(n.exam_date+`T12:00:00`)-s)/864e5);if(r>21)continue;let o=`exam-${e.id}`;if(i.has(o))continue;let l=e.subject_id?c.get(e.subject_id):null,u=e.subject_id?t.filter(t=>t.subject_id===e.subject_id&&(t.status===`to_consolidate`||t.status===`in_progress`||t.status===`not_started`)).slice(0,3):[];a.push({key:o,title:`Prepara esame: ${e.title}`,reason:r===0?`Appello oggi`:r===1?`Appello domani`:`Appello tra ${r} giorni`,subjectId:l?.id||null,color:l?.color||`#4f8cff`,itemIds:u.map(e=>e.id),itemLabels:u.map(e=>e.title)})}let l=new Set(r.filter(e=>e.status===`completed`).slice(0,5).map(e=>e.subject_id).filter(Boolean));for(let n of e){let e=t.filter(e=>e.subject_id===n.id),r=e.filter(e=>e.status===`to_consolidate`),o=e.filter(e=>e.status===`not_started`),s=`subj-${n.id}`;if(!i.has(s)){if(r.length){let e=r.slice(0,3);a.push({key:s,title:`Consolida ${n.name}`,reason:`${r.length} argomenti da consolidare`,subjectId:n.id,color:n.color,itemIds:e.map(e=>e.id),itemLabels:e.map(e=>e.title)})}else if(o.length&&!l.has(n.id)){let e=o.slice(0,2);a.push({key:s,title:`Riprendi ${n.name}`,reason:`${o.length} argomenti non ancora iniziati`,subjectId:n.id,color:n.color,itemIds:e.map(e=>e.id),itemLabels:e.map(e=>e.title)})}}}return a.slice(0,5)}async function ue(e){e.innerHTML=`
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
  `;let t=e.querySelector(`#ses-status`),n=e.querySelector(`#ses-hero-stats`),r=e.querySelector(`#ses-body`);try{let e={subjects:[],items:[],exams:[],sessions:[],tasks:[],dismissed:new Set,active:l(),plan:null,planPick:``,guidedSubjectId:``,guidedPicker:W(),summaryPicker:null,plannedSubjectId:``,error:``,tickTimer:null};await B(e),V(t,n,e),$(t,n,r,e);let i=async()=>{e.plan=await oe(e).catch(e=>(console.warn(`Piano non caricato in Sessioni:`,e.message),null))};e.reloadPlan=i;let a=async a=>{let o=e.active&&!a,s=e.active?.status!==a?.status||e.active?.subjectId!==a?.subjectId||e.active?.startedAt!==a?.startedAt;e.active=a,y(a),(!a||a.status!==`summary`||s)&&(e.summaryPicker=null),o&&(await B(e).catch(()=>null),e.plan&&await i()),$(t,n,r,e)},o=async()=>{let t=await u(()=>e.active).catch(()=>void 0);t!==void 0&&r.isConnected&&await a(t)},s=()=>{r.isConnected?e.active?.status!==`summary`&&a(l()):window.removeEventListener(b,s)};window.addEventListener(b,s);let c=()=>{r.isConnected?document.visibilityState===`visible`&&o():document.removeEventListener(`visibilitychange`,c)};document.addEventListener(`visibilitychange`,c),await o(),await i(),e.plan&&r.isConnected&&Ee(t,n,r,e)}catch(e){t.textContent=`Errore: `+e.message}}async function de(e,t){for(let n of e){let e=t[n.id];e&&e!==n.status&&await r(n.id,{status:e,completion_pct:null})}}async function B(e){let[n,r,a,o,c,l]=await Promise.all([v(),p(),x(),t(),s().catch(()=>[]),i().catch(()=>[])]);e.subjects=n,e.items=r,e.exams=a,e.sessions=o,e.planDays=c,e.studied=D(o,c,n).filter(e=>e.status===`completed`),e.tasks=l,!e.guidedSubjectId&&n.length&&(e.guidedSubjectId=n[0].id),!e.plannedSubjectId&&n.length&&(e.plannedSubjectId=n[0].id)}function V(e,t,n){let r=n.sessions.filter(e=>e.status===`completed`),i=n.studied.reduce((e,t)=>e+(t.duration_minutes||0),0),a=n.sessions.filter(e=>e.status===`planned`).length,o=Date.now()-6048e5,s=n.studied.filter(e=>new Date(e.ended_at||e.started_at||e.created_at).getTime()>=o).reduce((e,t)=>e+(t.duration_minutes||0),0);if(e.textContent=n.studied.length?`Ultimi 7 giorni: ${I(s)} di studio`:`Nessuna sessione svolta finora`,t){let e=n.active?.status===`running`?`In corso`:n.active?.status===`paused`?`In pausa`:n.active?.status===`summary`?`Riepilogo`:`Pronto`;t.innerHTML=`
      <span><strong>${r.length}</strong> svolte</span>
      <span><strong>${I(i)}</strong> totali</span>
      <span><strong>${a}</strong> programmate</span>
      <span><strong>${e}</strong> timer</span>
    `,t.hidden=!1}}function H({plannedId:e=null,mode:t=`guided`,subjectId:n=null,itemIds:r=[],activityTypes:i=[],notes:a=``,plan:o=null}){let s=Date.now(),c={plannedId:e,mode:t,subjectId:n,itemIds:r,activityTypes:i,notes:a,startedAt:s,segments:[{start:s,end:null}],status:`running`,...o?{plan:o}:{}};return m(c),c}function U(e,t){let n=T(e.items.filter(e=>e.subject_id===t));return{roots:n,topics:C(n)}}function fe(e,t){return U(e,t).topics}function W(e=!1){return{open:e,query:``,collapsed:new Set}}function G(e){return String(e||``).toLowerCase().normalize(`NFD`).replace(/[\u0300-\u036f]/g,``).trim()}function K(e,t){return e>0?`${e} scelt${e===1?`o`:`i`} su ${t}`:`${t} argoment${t===1?`o`:`i`}`}function q(e,t,n){let r=new Set,i=(e,a,o)=>{let s=!1;for(let c of e){let e=!t||G(c.title).includes(t);if(t){let t=i(c.children,!1,o||e);(o||e||t)&&(r.add(c.id),s=!0)}else a||r.add(c.id),i(c.children,a||n.has(c.id),!1)}return s};return i(e,!1,!1),r}function J(e){return e.map(e=>`
      <span class="ses-picked-tag">
        <span>${_(e.title)}</span>
        <button type="button" class="ses-picked-x" data-topic-remove="${_(e.id)}" aria-label="Togli ${_(e.title)}">×</button>
      </span>`).join(``)}var Y=()=>le.map(e=>`<option value="${e.id}">${e.label}</option>`).join(``);function X({idPrefix:e,roots:t,topics:n,selectedIds:r,subjectColor:i,picker:a,showStatuses:o,hint:s}){if(!n.length)return``;let c=new Set(r||[]),l=n.filter(({item:e})=>c.has(e.id)).map(({item:e})=>e),u=n.filter(({item:e})=>e.children.length>0).map(({item:e})=>e.id),d=u.length>0,f=G(a.query),p=q(t,f,a.collapsed),m=d&&u.every(e=>a.collapsed.has(e));return`
    <div class="ses-picker" data-topic-picker="${e}" style="--c:${_(i||`var(--home-accent)`)}">
      <div class="ses-picker-head">
        <div class="ses-picker-title">
          <span class="ses-picker-label">Argomenti</span>
          <span class="badge ses-picker-count${l.length?` has-selection`:``}" data-picker-count>${K(l.length,n.length)}</span>
        </div>
        <button type="button" class="ghost ses-picker-toggle" data-picker-toggle aria-expanded="${a.open?`true`:`false`}">${a.open?`Chiudi ▴`:`Scegli ▾`}</button>
      </div>
      <div class="ses-picker-tags" data-picker-tags ${l.length?``:`hidden`}>
        ${J(l)}
      </div>
      <div class="ses-picker-panel" data-picker-panel ${a.open?``:`hidden`}>
        ${s?`<span class="muted ses-picker-hint">${_(s)}</span>`:``}
        <div class="ses-picker-tools">
          <input type="search" class="ses-picker-search" data-picker-search placeholder="Cerca argomento…" aria-label="Cerca argomento" value="${_(a.query)}" />
          <div class="ses-picker-actions">
            ${d?`<button type="button" class="ghost ses-picker-action" data-picker-collapse-all ${f?`disabled`:``}>${m?`Espandi tutto`:`Comprimi tutto`}</button>`:``}
            <button type="button" class="ghost ses-picker-action" data-picker-clear ${l.length?``:`disabled`}>Togli tutte le spunte</button>
          </div>
        </div>
        <div class="ses-topics" data-picker-list>
          ${n.map(({item:e,depth:t})=>{let n=e.children.length>0,r=!f&&n&&a.collapsed.has(e.id),i=!p.has(e.id),s=c.has(e.id);return`
                <div class="ses-topic-row${n?` is-group`:``}" style="--depth:${t}" data-topic-row="${_(e.id)}" ${i?`hidden`:``}>
                  ${d?n?`<button type="button" class="ghost ses-topic-toggle" data-topic-toggle="${_(e.id)}" aria-expanded="${!r}" aria-label="${r?`Apri`:`Chiudi`} ${_(e.title)}" ${f?`disabled`:``}>${r?`▸`:`▾`}</button>`:`<span class="ses-topic-spacer" aria-hidden="true"></span>`:``}
                  <label class="ses-topic${n?` ses-topic-group`:``}">
                    <input type="checkbox" name="item_id" value="${_(e.id)}" ${o?`data-parent="${_(e.parent_id||``)}"`:``} ${s?`checked`:``} />
                    <span>${_(e.title)}</span>
                    ${o&&!n?`<select class="ses-chip-rate" data-item-status="${_(e.id)}" aria-label="Stato di ${_(e.title)}">
                             <option value="">Stato…</option>
                             ${Y()}
                           </select>`:``}
                  </label>
                </div>
              `}).join(``)}
        </div>
        <p class="muted ses-picker-empty" data-picker-empty ${p.size?`hidden`:``}>Nessun argomento trovato.</p>
      </div>
    </div>
  `}var pe=e=>e.segments?.at(-1)?.end||Date.now(),me=e=>new Date(e).getHours()*60+new Date(e).getMinutes(),Z=e=>new Date(e).toTimeString().slice(0,5),Q=({value:e})=>e?Number(e.slice(0,2))*60+Number(e.slice(3,5)):null;function he(e,t){let n=Number(e.duration_minutes.value)||1,r=pe(t);if(e.from.value===Z(t.startedAt)&&e.to.value===Z(r))return{startedAt:Math.min(t.startedAt,r-n*6e4),endedAt:r};let i=new Date(r).setHours(0,0,0,0),a=c(new Date(r))===R()?me(Date.now())+1:1440,o=E({from:Q(e.from),to:Q(e.to),minutes:n,latest:a});return o.problem?o:o.end===void 0?{problem:`Scrivi a che ora hai studiato.`}:{startedAt:i+o.start*6e4,endedAt:i+o.end*6e4}}function ge(e){let t=[...e.querySelectorAll(`[name="item_id"]:checked`)].map(e=>e.value),n=[...e.querySelectorAll(`[data-item-status]`)].filter(e=>t.includes(e.dataset.itemStatus)),r=e.querySelector(`[name="practice_note"]`)?.value,i=[...e.querySelectorAll(`[name="practice_topic"]:checked`)].map(e=>e.value);return{itemIds:t,statuses:Object.fromEntries(n.map(e=>[e.dataset.itemStatus,e.value])),missing:n.filter(e=>!e.value),practice:r?{noteId:r,keys:i}:null}}function _e(e,{startedAt:t,endedAt:n},r){let i=c(new Date(n)),a=new Date(`${i}T00:00:00`).getTime(),o=Math.max(0,(t-a)/6e4),s=e.studied.filter(t=>t.id!==e.active.plannedId),l=ne(s,i,o,(n-a)/6e4);if(!l.length)return``;let u=e=>`${String(Math.floor(e/60)).padStart(2,`0`)}:${String(Math.floor(e%60)).padStart(2,`0`)}`;return`In quell’orario hai già segnato: ${l.map(({row:e,start:t,end:n})=>`${e.subjects?.name||`studio`} ${u(Math.max(0,t))}–${u(n)} (${I(e.duration_minutes)})`).join(`, `)}. Se sono le stesse ore, conterebbero due volte: torna indietro, scarta questa sessione e aggiungi nel Piano gli argomenti che mancano. Se sono altre ${I(r)}, correggi l’orario o salvale lo stesso.`}function ve(e,t){let n=e.querySelector(`#ses-sum-error`);n.textContent=t,n.hidden=!t}function ye(e){if(!e)return()=>!1;let t=!1;return e.addEventListener(`pointerdown`,e=>{t=!!e.target.closest(`[type="submit"]`)}),e.addEventListener(`focusin`,e=>{e.target.matches(`[data-picker-search]`)&&(t=!1)}),e.addEventListener(`input`,e=>{e.target.matches(`[data-picker-search]`)&&(t=!1)}),()=>{let e=!!document.activeElement?.matches(`[data-picker-search]`)&&!t;return t=!1,e}}function be({pickerEl:e,roots:t,topics:n,picker:r}){if(!e)return null;let i=e.querySelector(`[data-picker-toggle]`),a=e.querySelector(`[data-picker-count]`),o=e.querySelector(`[data-picker-tags]`),s=e.querySelector(`[data-picker-panel]`),c=e.querySelector(`[data-picker-search]`),l=e.querySelector(`[data-picker-collapse-all]`),u=e.querySelector(`[data-picker-clear]`),d=e.querySelector(`[data-picker-empty]`),f=new Map([...e.querySelectorAll(`[data-topic-row]`)].map(e=>[e.dataset.topicRow,e])),p=new Map([...e.querySelectorAll(`[data-topic-toggle]`)].map(e=>[e.dataset.topicToggle,e])),m=[...e.querySelectorAll(`input[name="item_id"]`)],h=new Map(n.map(({item:e})=>[e.id,e])),g=n.filter(({item:e})=>e.children.length>0).map(({item:e})=>e.id),_=()=>{let e=m.filter(e=>e.checked).map(e=>h.get(e.value)).filter(Boolean);a.textContent=K(e.length,n.length),a.classList.toggle(`has-selection`,e.length>0),o.innerHTML=J(e),o.hidden=e.length===0,u.disabled=e.length===0},v=()=>{let e=G(r.query),n=q(t,e,r.collapsed);for(let[e,t]of f)t.hidden=!n.has(e);for(let[t,n]of p){let i=!e&&r.collapsed.has(t),a=h.get(t)?.title||``;n.textContent=i?`▸`:`▾`,n.setAttribute(`aria-expanded`,String(!i)),n.setAttribute(`aria-label`,`${i?`Apri`:`Chiudi`} ${a}`),n.disabled=!!e}if(l){let t=g.length>0&&g.every(e=>r.collapsed.has(e));l.textContent=t?`Espandi tutto`:`Comprimi tutto`,l.disabled=!!e}d.hidden=n.size>0};i.addEventListener(`click`,()=>{r.open=!r.open,s.hidden=!r.open,i.textContent=r.open?`Chiudi ▴`:`Scegli ▾`,i.setAttribute(`aria-expanded`,String(r.open))});let y=e=>{(e.key===`Enter`||e.code===`Enter`||e.code===`NumpadEnter`||e.keyCode===13||e.which===13)&&(e.preventDefault(),e.stopPropagation())};return c.addEventListener(`keydown`,y),c.addEventListener(`keypress`,y),c.addEventListener(`input`,()=>{r.query=c.value,v()}),e.addEventListener(`click`,e=>{let t=e.target.closest(`[data-topic-remove]`);if(t){let e=m.find(e=>e.value===t.dataset.topicRemove);e&&e.checked&&(e.checked=!1,e.dispatchEvent(new Event(`change`,{bubbles:!0})));return}let n=e.target.closest(`[data-topic-toggle]`);if(n&&!G(r.query)){let e=n.dataset.topicToggle;r.collapsed.has(e)?r.collapsed.delete(e):r.collapsed.add(e),v()}}),l?.addEventListener(`click`,()=>{G(r.query)||(g.length>0&&g.every(e=>r.collapsed.has(e))?r.collapsed.clear():g.forEach(e=>r.collapsed.add(e)),v())}),u.addEventListener(`click`,()=>{for(let e of m)e.checked=!1;_()}),{syncSelection:_,reveal:e=>{r.open||i.click(),r.query=c.value=``,r.collapsed.clear(),v(),e.forEach(e=>e.setAttribute(`aria-invalid`,`true`)),e[0].focus()}}}function xe(e){let t=e.active;if(!t){let t=[`<option value="">Nessuna materia (generica)</option>`,...e.subjects.map(t=>`<option value="${t.id}" ${t.id===e.guidedSubjectId?`selected`:``}>${_(t.name)}</option>`)].join(``),n=e.subjects.find(t=>t.id===e.guidedSubjectId),{roots:r,topics:i}=U(e,e.guidedSubjectId);return`
      <section class="card ses-panel ses-start-card">
        <div class="home-ov-head">
          <h2>Nuova sessione</h2>
          <button type="button" class="ghost day-mini-btn" id="ses-start-free">Avvio rapido (libera)</button>
        </div>
        <div id="ses-plan-slot">${A(e.plan,e.planPick)}</div>
        <form id="ses-guided-form" class="stack ses-guided-form">
          <select name="subject_id" id="ses-guided-subject" aria-label="Materia">${t}</select>
          ${X({idPrefix:`guided`,roots:r,topics:i,selectedIds:[],subjectColor:n?.color,picker:e.guidedPicker,showRatings:!1,hint:`Argomenti da trattare (facoltativo):`})}
          <div class="ses-checklist">
            <span class="muted">Attività previste (facoltativo):</span>
            <div class="ses-chips">
              ${P.map(e=>`
                <label class="ses-chip">
                  <input type="checkbox" name="activity_type" value="${_(e)}" />
                  <span>${_(e)}</span>
                </label>
              `).join(``)}
            </div>
          </div>
          <button type="submit" class="bento-primary-btn">Avvia sessione guidata</button>
        </form>
      </section>
    `}let n=e.subjects.find(e=>e.id===t.subjectId);if(t.status===`running`||t.status===`paused`){let r=t.status===`running`,i=fe(e,t.subjectId).filter(({item:e})=>(t.itemIds||[]).includes(e.id)).map(({item:e})=>e.title);return`
      <section class="card ses-timer-card">
        <div class="ses-timer-top">
          <span class="badge">${t.mode===`free`?`Sessione libera`:`Sessione guidata`}</span>
          ${n?`<span class="ses-subj-pill"><span class="dot" style="background:${_(n.color)}"></span>${_(n.name)}</span>`:``}
        </div>
        <div class="ses-clock" id="ses-clock">${F(g(t))}</div>
        ${i.length?`<p class="muted ses-active-topics">${i.map(e=>_(e)).join(` · `)}</p>`:``}
        ${t.plan?`<p class="ses-plan-line"><strong>${_(t.plan.title)}</strong><span id="ses-plan-text">${_(j(t))}</span></p>`:``}
        <div class="row ses-timer-actions">
          ${r?`<button type="button" id="ses-pause">Pausa</button>`:`<button type="button" id="ses-resume">Riprendi</button>`}
          ${!r&&t.plan?.rest?.late?`<button type="button" class="ghost" id="ses-kept-going">Ho continuato a studiare</button>`:``}
          <button type="button" class="ghost" id="ses-finish">Termina</button>
          <button type="button" class="ghost" id="ses-cancel">Annulla</button>
        </div>
      </section>
    `}let r=Math.max(1,Math.round(g(t)/6e4)),i=t.subjectId||``,{roots:a,topics:o}=U(e,i),s=t.itemIds||[];if(!e.summaryPicker){let t=new Set(o.map(({item:e})=>e.id));e.summaryPicker=W(s.some(e=>t.has(e)))}return`
    <section class="card ses-summary-card">
      <h2>Riepilogo sessione</h2>
      <form id="ses-summary-form" class="stack">
        <div class="row">
          <select name="subject_id" id="ses-sum-subject" aria-label="Materia">
            <option value="">Nessuna materia</option>
            ${e.subjects.map(e=>`<option value="${e.id}" ${e.id===i?`selected`:``}>${_(e.name)}</option>`).join(``)}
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
          ${o.length?`<label class="ses-inline-field">
            <span class="muted">Stato per tutti gli argomenti</span>
            <select id="ses-sum-status"><option value="">Uno per uno</option>${Y()}</select>
          </label>`:``}
        </div>

        <div class="row ses-times">
          <label class="ses-inline-field"><span class="muted">Dalle</span><input type="time" name="from" value="${Z(t.startedAt)}" /></label>
          <label class="ses-inline-field"><span class="muted">alle</span><input type="time" name="to" value="${Z(pe(t))}" /></label>
        </div>

        <div id="ses-sum-items-wrap">
          ${X({idPrefix:`summary`,roots:a,topics:o,selectedIds:s,subjectColor:n?.color,picker:e.summaryPicker,showStatuses:!0,hint:`Spunta gli argomenti trattati e scegli a che punto sono: Programma e Piano si aggiornano da soli.`})}
        </div>

        <div id="ses-practice-slot">${M(t,e.plan)}</div>

        <div class="ses-checklist">
          <span class="muted">Attività svolte:</span>
          <div class="ses-chips">
            ${P.map(e=>`
              <label class="ses-chip">
                <input type="checkbox" name="activity_type" value="${_(e)}" ${(t.activityTypes||[]).includes(e)?`checked`:``} />
                <span>${_(e)}</span>
              </label>
            `).join(``)}
          </div>
        </div>

        <div id="ses-plan-marks">${k(t,e.plan)}</div>

        ${(()=>{let t=(e.tasks||[]).filter(e=>!e.is_done&&(!i||!e.subject_id||e.subject_id===i));return t.length?`
              <div class="ses-checklist">
                <span class="muted">Segna come completate (Cose da fare):</span>
                <div class="ses-chips">
                  ${t.map(e=>`
                    <label class="ses-chip">
                      <input type="checkbox" name="done_task_id" value="${e.id}" />
                      <span>${_(e.title)}</span>
                    </label>
                  `).join(``)}
                </div>
              </div>
            `:``})()}

        <input type="text" name="difficulties" placeholder="Difficoltà incontrate (facoltativo)" />
        <input type="text" name="to_review" placeholder="Concetti da rivedere (facoltativo)" />
        <textarea name="notes" rows="2" placeholder="Annotazioni sulla sessione (facoltativo)">${_(t.notes||``)}</textarea>

        <p class="tt-err" id="ses-sum-error" role="alert" hidden></p>
        <div class="row">
          <button type="submit" class="bento-primary-btn">Salva sessione</button>
          <button type="button" class="ghost" id="ses-back-timer">Riprendi timer</button>
          <button type="button" class="ghost" id="ses-discard">Scarta</button>
        </div>
      </form>
    </section>
  `}function Se(e){let t=z(e.subjects,e.items,e.exams,e.sessions,e.dismissed);return t.length?`
    <section class="card ses-panel">
      <div class="home-ov-head">
        <h2>Sessioni suggerite</h2>
        <span class="badge">${t.length}</span>
      </div>
      <div class="ses-items-grid">
        ${t.map(e=>`
          <div class="ses-item" style="--c:${_(e.color)}">
            <div class="ses-item-main">
              <strong>${_(e.title)}</strong>
              <span class="muted">${_(e.reason)}${e.itemLabels.length?` · ${e.itemLabels.map(_).join(`, `)}`:``}</span>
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
  `:``}function Ce(e,t,n){let r=e.subjects?.color||`#4f8cff`,i=(e.session_items||[]).map(e=>e.program_items?.title).filter(Boolean),a=[e.planned_start?e.planned_start.slice(0,5):``,e.planned_end?`–${e.planned_end.slice(0,5)}`:``].filter(Boolean).join(` `),o=n?a:[e.planned_date?L(e.planned_date):`Da datare`,a].filter(Boolean).join(` `),s=[o?_(o):``,i.map(_).join(`, `)].filter(Boolean).join(` · `);return`
    <div class="ses-item" style="--c:${_(r)}">
      <div class="ses-item-main">
        <div class="ses-item-top">
          <strong>${_(e.subjects?.name||`Sessione di studio`)}</strong>
          ${n?`<span class="badge badge-late">Scaduta il ${_(L(e.planned_date))}</span>`:``}
        </div>
        ${s?`<span class="muted">${s}</span>`:``}
        ${e.notes?`<small class="muted">${_(e.notes)}</small>`:``}
      </div>
      <div class="row">
        ${n?`<button type="button" class="ghost" data-plan-today="${e.id}">Sposta a oggi</button>
               <button type="button" class="ghost" data-plan-cancel="${e.id}">Annulla</button>`:``}
        <button type="button" class="bento-primary-btn" data-plan-start="${e.id}" ${t.active?`disabled`:``}>Avvia</button>
        <button type="button" class="ghost" data-plan-del="${e.id}" aria-label="Elimina">✕</button>
      </div>
    </div>
  `}function we(e){let t=R(),n=e.sessions.filter(e=>e.status===`planned`).sort((e,t)=>(e.planned_date||`9`).localeCompare(t.planned_date||`9`)),r=n.filter(e=>e.planned_date&&e.planned_date<t),i=n.filter(e=>!e.planned_date||e.planned_date>=t),a=[`<option value="">Materia (facoltativa)</option>`,...e.subjects.map(t=>`<option value="${t.id}" ${t.id===e.plannedSubjectId?`selected`:``}>${_(t.name)}</option>`)].join(``);return`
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
                ${r.map(t=>Ce(t,e,!0)).join(``)}
              </div>
            </div>`:``}
      ${i.length?`<div class="ses-items-grid">
              ${i.map(t=>Ce(t,e,!1)).join(``)}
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
  `}function Te(e){let t=e.sessions.filter(e=>e.status===`completed`);return`
    <section class="card ses-panel">
      <div class="home-ov-head">
        <h2>Storico sessioni</h2>
        <span class="badge">${t.length}</span>
      </div>
      ${t.length?`<div class="ses-arch-grid">
              ${t.map(e=>{let t=e.subjects?.color||`#4f8cff`,n=(e.session_items||[]).map(e=>e.program_items?.title).filter(Boolean),r=L(e.ended_at||e.started_at||e.created_at);return`
                    <details class="ses-arch" style="--c:${_(t)}">
                      <summary>
                        <span class="dot" style="background:${_(t)}"></span>
                        <strong>${_(e.subjects?.name||`Sessione libera`)}</strong>
                        <span class="muted">${_(r)}</span>
                        <span class="badge">${I(e.duration_minutes)}</span>
                        ${e.comprehension_rating?`<span class="badge">${e.comprehension_rating}/5</span>`:``}
                      </summary>
                      <div class="ses-arch-body">
                        ${n.length?`<p><strong>Argomenti:</strong> ${n.map(_).join(`, `)}</p>`:``}
                        ${e.activity_types?.length?`<p><strong>Attività:</strong> ${e.activity_types.map(_).join(`, `)}</p>`:``}
                        ${e.difficulties?`<p><strong>Difficoltà:</strong> ${_(e.difficulties)}</p>`:``}
                        ${e.to_review?`<p><strong>Da rivedere:</strong> ${_(e.to_review)}</p>`:``}
                        ${e.notes?`<p><strong>Note:</strong> ${_(e.notes)}</p>`:``}
                        <button type="button" class="ghost day-mini-btn" data-arch-del="${e.id}">Elimina dallo storico</button>
                      </div>
                    </details>
                  `}).join(``)}
            </div>`:`<p class="muted st-empty">Nessuna sessione completata registrata.</p>`}
    </section>
  `}function Ee(e,t,n,r){let i=n.querySelector(`#ses-plan-slot`);i&&(i.innerHTML=A(r.plan,r.planPick),De(e,t,n,r));let a=n.querySelector(`#ses-plan-marks`);a&&(a.innerHTML=k(r.active,r.plan));let o=n.querySelector(`#ses-practice-slot`);o&&(o.innerHTML=M(r.active,r.plan),N(o,r.plan))}function De(e,t,n,r){n.querySelector(`#ses-plan-pick`)?.addEventListener(`change`,i=>{r.planPick=i.target.value,Ee(e,t,n,r),n.querySelector(`#ses-plan-pick`).focus()}),n.querySelector(`#ses-plan-go`)?.addEventListener(`click`,()=>{let i=se(r.plan).find(e=>e.key===n.querySelector(`#ses-plan-pick`).value);i&&(d(),r.planPick=``,r.guidedPicker=W(),r.summaryPicker=null,r.active=H(ie(r.plan,i)),$(e,t,n,r))})}function $(e,t,r,i){i.tickTimer&&=(clearInterval(i.tickTimer),null),V(e,t,i),te(`sessioni`,i);let s=Se(i);r.innerHTML=`
    ${i.error?`<p class="muted tt-err">${_(i.error)}</p>`:``}
    <div class="ses-main-split">
      <div class="bento-col ses-col-left">
        ${xe(i)}
        ${s}
      </div>
      <div class="bento-col ses-col-right">
        ${we(i)}
      </div>
    </div>
    ${Te(i)}
  `,De(e,t,r,i),(i.active?.status===`running`||i.active?.status===`paused`&&i.active.plan?.rest?.until)&&(i.tickTimer=setInterval(()=>{if(!r.isConnected){clearInterval(i.tickTimer),i.tickTimer=null;return}let e=r.querySelector(`#ses-clock`);e&&(e.textContent=F(g(i.active)));let t=r.querySelector(`#ses-plan-text`);t&&(t.textContent=j(i.active))},500));let c=r.querySelector(`#ses-guided-subject`);c&&c.addEventListener(`change`,()=>{i.guidedSubjectId=c.value,i.guidedPicker=W(),$(e,t,r,i)});let l=U(i,i.guidedSubjectId),u=be({pickerEl:r.querySelector(`[data-topic-picker="guided"]`),roots:l.roots,topics:l.topics,picker:i.guidedPicker}),f=r.querySelector(`#ses-guided-form`),p=ye(f);f?.addEventListener(`change`,e=>{e.target.name===`item_id`&&u?.syncSelection()}),r.querySelector(`#ses-start-free`)?.addEventListener(`click`,()=>{i.guidedPicker=W(),i.summaryPicker=null,i.active=H({mode:`free`,subjectId:null}),$(e,t,r,i)}),f?.addEventListener(`submit`,n=>{if(n.preventDefault(),p())return;let a=n.target,o=[...a.querySelectorAll(`[name="item_id"]:checked`)].map(e=>e.value),s=[...a.querySelectorAll(`[name="activity_type"]:checked`)].map(e=>e.value);i.guidedPicker=W(),i.summaryPicker=null,i.active=H({mode:`guided`,subjectId:a.subject_id.value||null,itemIds:o,activityTypes:s}),$(e,t,r,i)}),r.querySelector(`#ses-pause`)?.addEventListener(`click`,()=>{let n=i.active.segments,a=n[n.length-1];a&&!a.end&&(a.end=Date.now()),i.active.status=`paused`,m(i.active),$(e,t,r,i)}),r.querySelector(`#ses-resume`)?.addEventListener(`click`,()=>{d(),o(i.active),m(i.active),$(e,t,r,i)}),r.querySelector(`#ses-kept-going`)?.addEventListener(`click`,()=>{d(),o(i.active,i.active.plan.rest.at),m(i.active),$(e,t,r,i)}),r.querySelector(`#ses-finish`)?.addEventListener(`click`,()=>{let n=i.active.segments,a=n[n.length-1];a&&!a.end&&(a.end=Date.now()),i.active.status=`summary`,i.summaryPicker=null,m(i.active),$(e,t,r,i)}),r.querySelector(`#ses-cancel`)?.addEventListener(`click`,async()=>{await O(`Annullare la sessione in corso?`)&&(i.active=null,i.summaryPicker=null,m(null),$(e,t,r,i))});let v=r.querySelector(`#ses-sum-subject`);v&&v.addEventListener(`change`,()=>{i.active.subjectId=v.value||null,i.active.itemIds=[],i.summaryPicker=null,m(i.active),$(e,t,r,i)}),r.querySelector(`#ses-back-timer`)?.addEventListener(`click`,()=>{o(i.active),i.summaryPicker=null,m(i.active),$(e,t,r,i)}),r.querySelector(`#ses-discard`)?.addEventListener(`click`,async()=>{await O(`Scartare la sessione senza salvarla?`)&&(i.active=null,i.summaryPicker=null,m(null),$(e,t,r,i))});let b=i.active?.status===`summary`?U(i,i.active.subjectId||``):{roots:[],topics:[]},x=i.active?.status===`summary`?be({pickerEl:r.querySelector(`[data-topic-picker="summary"]`),roots:b.roots,topics:b.topics,picker:i.summaryPicker}):null,C=r.querySelector(`#ses-summary-form`),w=ye(C);C&&i.plan&&N(C,i.plan),C?.addEventListener(`change`,e=>{let t=e.target;if(t.name===`item_id`){let e=[...C.querySelectorAll(`[name="item_id"]`)],n=r=>{for(let i of e)i.dataset.parent===r&&(i.checked=t.checked,n(i.value))};n(t.value),x?.syncSelection()}else if(t.id===`ses-sum-status`)C.querySelectorAll(`[data-item-status]`).forEach(e=>{e.dataset.touched||(e.value=t.value),e.value&&e.removeAttribute(`aria-invalid`)});else if(t.name===`from`||t.name===`to`){let e=Q(C.to)-Q(C.from);C.from.value&&e>0&&(C.duration_minutes.value=e)}else t.dataset.itemStatus&&(t.dataset.touched=`1`,t.removeAttribute(`aria-invalid`))}),C?.addEventListener(`submit`,async o=>{if(o.preventDefault(),w())return;let s=o.target,c=ge(s),l=he(s,i.active),u=c.missing.length?`Scegli lo stato di: ${c.missing.map(e=>i.items.find(t=>t.id===e.dataset.itemStatus)?.title).join(`, `)}.`:c.practice&&s.querySelector(`[name="practice_topic"]`)&&!c.practice.keys.length?`Scegli quali esercizi o domande hai fatto.`:l.problem||``;if(ve(s,u),c.missing.length&&x?.reveal(c.missing),u)return;let d=[...s.querySelectorAll(`[name="plan_item_id"]:checked`)].map(e=>e.value);if(!c.itemIds.length&&!c.practice&&!d.length&&!await O(`Non hai scelto cosa hai studiato: conteranno solo i minuti, e Programma e Piano resteranno come sono.`,{ok:`Salva lo stesso`,cancel:`Torna indietro`}))return;let f=_e(i,l,Number(s.duration_minutes.value)||1);if(f&&!await O(f,{ok:`Sono ore in più`,cancel:`Torna indietro`}))return;let p=s.querySelectorAll(`button`);p.forEach(e=>e.disabled=!0);let g=s.comprehension_rating.value?Number(s.comprehension_rating.value):null,_=[...s.querySelectorAll(`[name="activity_type"]:checked`)].map(e=>e.value),v={subject_id:s.subject_id.value||null,mode:i.active.mode,status:`completed`,started_at:new Date(l.startedAt).toISOString(),ended_at:new Date(l.endedAt).toISOString(),duration_minutes:Number(s.duration_minutes.value)||1,activity_types:_,comprehension_rating:g,difficulties:s.difficulties.value.trim()||null,to_review:s.to_review.value.trim()||null,notes:s.notes.value.trim()||null};try{if(i.active.plannedId)await a(i.active.plannedId,v,c.itemIds);else{let e=await S(v,c.itemIds);i.active.plannedId=e.id,y(i.active)}if(i.plan&&i.plan.today===R()||await i.reloadPlan?.(),i.plan){let e={id:i.active.plannedId,subjectId:v.subject_id,startedAt:v.started_at,endedAt:v.ended_at,minutes:v.duration_minutes};await re(i.plan,i.active,{session:e,itemIds:d,statuses:c.statuses,practice:c.practice})}await de(i.items,c.statuses);let o=[...s.querySelectorAll(`[name="done_task_id"]:checked`)].map(e=>e.value);for(let e of o){await n(e,{is_done:!0});let t=(i.tasks||[]).find(t=>t.id===e);for(let e of t?.task_subitems||[])e.is_done||await h(e.id,{is_done:!0})}i.active=null,i.summaryPicker=null,m(null),i.error=``,await B(i),i.plan&&await i.reloadPlan(),$(e,t,r,i)}catch(e){ve(s,`Errore salvataggio: ${e.message}. Riprova.`),p.forEach(e=>e.disabled=!1)}});let T=z(i.subjects,i.items,i.exams,i.sessions,i.dismissed),E=new Map(T.map(e=>[e.key,e]));r.querySelectorAll(`[data-sug-start]`).forEach(n=>n.addEventListener(`click`,()=>{let a=E.get(n.dataset.sugStart);a&&(i.guidedPicker=W(),i.summaryPicker=null,i.active=H({mode:`guided`,subjectId:a.subjectId,itemIds:a.itemIds,notes:a.title}),$(e,t,r,i))})),r.querySelectorAll(`[data-sug-plan]`).forEach(n=>n.addEventListener(`click`,async()=>{let a=E.get(n.dataset.sugPlan);if(a&&!n.disabled){n.disabled=!0;try{await S({subject_id:a.subjectId,mode:`guided`,status:`planned`,planned_date:R(),notes:a.title},a.itemIds),i.dismissed.add(a.key),await B(i),$(e,t,r,i)}catch(n){i.error=`Errore: `+n.message,$(e,t,r,i)}}})),r.querySelectorAll(`[data-sug-dismiss]`).forEach(n=>n.addEventListener(`click`,()=>{i.dismissed.add(n.dataset.sugDismiss),$(e,t,r,i)})),r.querySelector(`#ses-plan-form`)?.addEventListener(`submit`,async n=>{n.preventDefault();let a=n.target;try{await S({subject_id:a.subject_id.value||null,mode:`guided`,status:`planned`,planned_date:a.planned_date.value||null,planned_start:a.planned_start.value||null,planned_end:a.planned_end.value||null,notes:a.notes.value.trim()||null}),await B(i),$(e,t,r,i)}catch(n){i.error=`Errore: `+n.message,$(e,t,r,i)}});let D=async(n,o,s)=>{if(!n.disabled){n.closest(`.row`)?.querySelectorAll(`button`).forEach(e=>e.disabled=!0);try{await a(o,s),i.error=``,await B(i),$(e,t,r,i)}catch(n){i.error=`Errore: `+n.message,$(e,t,r,i)}}};r.querySelectorAll(`[data-plan-today]`).forEach(e=>e.addEventListener(`click`,()=>D(e,e.dataset.planToday,{planned_date:R()}))),r.querySelectorAll(`[data-plan-cancel]`).forEach(e=>e.addEventListener(`click`,()=>D(e,e.dataset.planCancel,{status:`cancelled`}))),r.querySelectorAll(`[data-plan-start]`).forEach(n=>n.addEventListener(`click`,()=>{let a=i.sessions.find(e=>e.id===n.dataset.planStart);a&&(i.guidedPicker=W(),i.summaryPicker=null,i.active=H({plannedId:a.id,mode:a.mode||`guided`,subjectId:a.subject_id,itemIds:(a.session_items||[]).map(e=>e.program_item_id),notes:a.notes||``}),$(e,t,r,i))})),r.querySelectorAll(`[data-plan-del], [data-arch-del]`).forEach(n=>n.addEventListener(`click`,async()=>{let a=n.dataset.planDel||n.dataset.archDel,o=ce(i.planDays,a),s=o.length?` Quello che ha segnato nel Piano torna da fare.`:``;if(await O(`Eliminare questa sessione?${s}`))try{o.length&&(await i.reloadPlan?.(),i.plan&&await ae(i.plan,o)),await ee(a),await B(i),o.length&&await i.reloadPlan?.(),$(e,t,r,i)}catch(n){i.error=`Errore: `+n.message,$(e,t,r,i)}}))}export{ue as renderSessions};