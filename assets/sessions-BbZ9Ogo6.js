import{Ct as e,Gn as t,Jn as n,Kt as r,Rt as i,Tt as a,Wn as o,Wt as s,a as c,dt as l,i as u,l as d,n as f,nt as p,o as m,qn as h,qt as g,r as _,rt as v,s as y,t as b,ut as x,x as S,z as ee}from"./index-BGncIphr.js";import{i as C,n as w,r as T}from"./calculations-DVm9LM0d.js";import{n as te}from"./scene-CnOH7x2a.js";import{O as E}from"./program-links-sLMKMV_v.js";import{l as D,o as ne}from"./format-CauW1uGo.js";import{t as O}from"./confirm-CQ8vxxLT.js";import{a as k,c as re,d as ie,i as A,l as ae,n as oe,o as j,r as se,s as M,t as N,u as ce}from"./plan-link-B1H0gE7P.js";var P=[`Studio teorico`,`Riscrittura appunti`,`Revisione`,`Esercizi`,`Dimostrazioni`,`Comprensione`,`Riproduzione`,`Ripasso programmato`],le=w.filter(e=>e.id!==`not_started`);function F(e){let t=Math.floor(e/1e3);return[Math.floor(t/3600),Math.floor(t%3600/60),t%60].map(e=>String(e).padStart(2,`0`)).join(`:`)}function I(e){if(!e)return`0 min`;let t=Math.floor(e/60),n=e%60;return t?n?`${t}h ${n}m`:`${t}h`:`${n} min`}function L(e){if(!e)return``;let n=t(e),[r,i,a]=n.split(`-`).map(Number);return!r||!i||!a?n:`${a} ${o[i-1].slice(0,3).toLowerCase()} ${r}`}function R(){let e=new Date;return h(e.getFullYear(),e.getMonth(),e.getDate())}function z(e,t,n,r,i){let a=[],o=new Date,s=new Date(o.getFullYear(),o.getMonth(),o.getDate(),12,0,0),c=new Map(e.map(e=>[e.id,e]));for(let e of n){if(e.status===`passed`)continue;let n=[...e.exam_appointments||[]].filter(e=>e.outcome===`scheduled`).sort((e,t)=>e.exam_date.localeCompare(t.exam_date)).find(e=>new Date(e.exam_date+`T12:00:00`)>=s);if(!n)continue;let r=Math.round((new Date(n.exam_date+`T12:00:00`)-s)/864e5);if(r>21)continue;let o=`exam-${e.id}`;if(i.has(o))continue;let l=e.subject_id?c.get(e.subject_id):null,u=e.subject_id?t.filter(t=>t.subject_id===e.subject_id&&(t.status===`to_consolidate`||t.status===`in_progress`||t.status===`not_started`)).slice(0,3):[];a.push({key:o,title:`Prepara esame: ${e.title}`,reason:r===0?`Appello oggi`:r===1?`Appello domani`:`Appello tra ${r} giorni`,subjectId:l?.id||null,color:l?.color||`#4f8cff`,itemIds:u.map(e=>e.id),itemLabels:u.map(e=>e.title)})}let l=new Set(r.filter(e=>e.status===`completed`).slice(0,5).map(e=>e.subject_id).filter(Boolean));for(let n of e){let e=t.filter(e=>e.subject_id===n.id),r=e.filter(e=>e.status===`to_consolidate`),o=e.filter(e=>e.status===`not_started`),s=`subj-${n.id}`;if(!i.has(s)){if(r.length){let e=r.slice(0,3);a.push({key:s,title:`Consolida ${n.name}`,reason:`${r.length} argomenti da consolidare`,subjectId:n.id,color:n.color,itemIds:e.map(e=>e.id),itemLabels:e.map(e=>e.title)})}else if(o.length&&!l.has(n.id)){let e=o.slice(0,2);a.push({key:s,title:`Riprendi ${n.name}`,reason:`${o.length} argomenti non ancora iniziati`,subjectId:n.id,color:n.color,itemIds:e.map(e=>e.id),itemLabels:e.map(e=>e.title)})}}}return a.slice(0,5)}async function ue(e){e.innerHTML=`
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
  `;let t=e.querySelector(`#ses-status`),n=e.querySelector(`#ses-hero-stats`),r=e.querySelector(`#ses-body`);try{let e={subjects:[],items:[],exams:[],sessions:[],tasks:[],dismissed:new Set,active:u(),plan:null,planPick:``,guidedSubjectId:``,guidedPicker:W(),summaryPicker:null,plannedSubjectId:``,error:``,tickTimer:null};await B(e),V(t,n,e),$(t,n,r,e);let i=async()=>{e.plan=await oe(e).catch(e=>(console.warn(`Piano non caricato in Sessioni:`,e.message),null))};e.reloadPlan=i;let a=async a=>{let o=e.active&&!a,s=e.active?.status!==a?.status||e.active?.subjectId!==a?.subjectId||e.active?.startedAt!==a?.startedAt;e.active=a,y(a),(!a||a.status!==`summary`||s)&&(e.summaryPicker=null),o&&(await B(e).catch(()=>null),e.plan&&await i()),$(t,n,r,e)},o=async()=>{let t=await d(()=>e.active).catch(()=>void 0);t!==void 0&&r.isConnected&&await a(t)},s=()=>{r.isConnected?e.active?.status!==`summary`&&a(u()):window.removeEventListener(b,s)};window.addEventListener(b,s);let c=()=>{r.isConnected?document.visibilityState===`visible`&&o():document.removeEventListener(`visibilitychange`,c)};document.addEventListener(`visibilitychange`,c),await o(),await i(),e.plan&&r.isConnected&&Ee(t,n,r,e)}catch(e){t.textContent=`Errore: `+e.message}}async function de(e,t){for(let n of e){let e=t[n.id];e&&e!==n.status&&await i(n.id,{status:e,completion_pct:null})}}async function B(t){let[n,r,i,o,s,c]=await Promise.all([v(),p(),x(),e(),l().catch(()=>[]),a().catch(()=>[])]);t.subjects=n,t.items=r,t.exams=i,t.sessions=o,t.planDays=s,t.studied=D(o,s,n).filter(e=>e.status===`completed`),t.tasks=c,!t.guidedSubjectId&&n.length&&(t.guidedSubjectId=n[0].id),!t.plannedSubjectId&&n.length&&(t.plannedSubjectId=n[0].id)}function V(e,t,n){let r=n.sessions.filter(e=>e.status===`completed`),i=n.studied.reduce((e,t)=>e+(t.duration_minutes||0),0),a=n.sessions.filter(e=>e.status===`planned`).length,o=Date.now()-6048e5,s=n.studied.filter(e=>new Date(e.ended_at||e.started_at||e.created_at).getTime()>=o).reduce((e,t)=>e+(t.duration_minutes||0),0);if(e.textContent=n.studied.length?`Ultimi 7 giorni: ${I(s)} di studio`:`Nessuna sessione svolta finora`,t){let e=n.active?.status===`running`?`In corso`:n.active?.status===`paused`?`In pausa`:n.active?.status===`summary`?`Riepilogo`:`Pronto`;t.innerHTML=`
      <span><strong>${r.length}</strong> svolte</span>
      <span><strong>${I(i)}</strong> totali</span>
      <span><strong>${a}</strong> programmate</span>
      <span><strong>${e}</strong> timer</span>
    `,t.hidden=!1}}function H({plannedId:e=null,mode:t=`guided`,subjectId:n=null,itemIds:r=[],activityTypes:i=[],notes:a=``,plan:o=null}){let s=Date.now(),c={plannedId:e,mode:t,subjectId:n,itemIds:r,activityTypes:i,notes:a,startedAt:s,segments:[{start:s,end:null}],status:`running`,...o?{plan:o}:{}};return m(c),c}function U(e,t){let n=T(e.items.filter(e=>e.subject_id===t));return{roots:n,topics:C(n)}}function fe(e,t){return U(e,t).topics}function W(e=!1){return{open:e,query:``,collapsed:new Set}}function G(e){return String(e||``).toLowerCase().normalize(`NFD`).replace(/[\u0300-\u036f]/g,``).trim()}function K(e,t){return e>0?`${e} scelt${e===1?`o`:`i`} su ${t}`:`${t} argoment${t===1?`o`:`i`}`}function q(e,t,n){let r=new Set,i=(e,a,o)=>{let s=!1;for(let c of e){let e=!t||G(c.title).includes(t);if(t){let t=i(c.children,!1,o||e);(o||e||t)&&(r.add(c.id),s=!0)}else a||r.add(c.id),i(c.children,a||n.has(c.id),!1)}return s};return i(e,!1,!1),r}function J(e){return e.map(e=>`
      <span class="ses-picked-tag">
        <span>${n(e.title)}</span>
        <button type="button" class="ses-picked-x" data-topic-remove="${n(e.id)}" aria-label="Togli ${n(e.title)}">×</button>
      </span>`).join(``)}var Y=()=>le.map(e=>`<option value="${e.id}">${e.label}</option>`).join(``);function X({idPrefix:e,roots:t,topics:r,selectedIds:i,subjectColor:a,picker:o,showStatuses:s,hint:c}){if(!r.length)return``;let l=new Set(i||[]),u=r.filter(({item:e})=>l.has(e.id)).map(({item:e})=>e),d=r.filter(({item:e})=>e.children.length>0).map(({item:e})=>e.id),f=d.length>0,p=G(o.query),m=q(t,p,o.collapsed),h=f&&d.every(e=>o.collapsed.has(e));return`
    <div class="ses-picker" data-topic-picker="${e}" style="--c:${n(a||`var(--home-accent)`)}">
      <div class="ses-picker-head">
        <div class="ses-picker-title">
          <span class="ses-picker-label">Argomenti</span>
          <span class="badge ses-picker-count${u.length?` has-selection`:``}" data-picker-count>${K(u.length,r.length)}</span>
        </div>
        <button type="button" class="ghost ses-picker-toggle" data-picker-toggle aria-expanded="${o.open?`true`:`false`}">${o.open?`Chiudi ▴`:`Scegli ▾`}</button>
      </div>
      <div class="ses-picker-tags" data-picker-tags ${u.length?``:`hidden`}>
        ${J(u)}
      </div>
      <div class="ses-picker-panel" data-picker-panel ${o.open?``:`hidden`}>
        ${c?`<span class="muted ses-picker-hint">${n(c)}</span>`:``}
        <div class="ses-picker-tools">
          <input type="search" class="ses-picker-search" data-picker-search placeholder="Cerca argomento…" aria-label="Cerca argomento" value="${n(o.query)}" />
          <div class="ses-picker-actions">
            ${f?`<button type="button" class="ghost ses-picker-action" data-picker-collapse-all ${p?`disabled`:``}>${h?`Espandi tutto`:`Comprimi tutto`}</button>`:``}
            <button type="button" class="ghost ses-picker-action" data-picker-clear ${u.length?``:`disabled`}>Togli tutte le spunte</button>
          </div>
        </div>
        <div class="ses-topics" data-picker-list>
          ${r.map(({item:e,depth:t})=>{let r=e.children.length>0,i=!p&&r&&o.collapsed.has(e.id),a=!m.has(e.id),c=l.has(e.id);return`
                <div class="ses-topic-row${r?` is-group`:``}" style="--depth:${t}" data-topic-row="${n(e.id)}" ${a?`hidden`:``}>
                  ${f?r?`<button type="button" class="ghost ses-topic-toggle" data-topic-toggle="${n(e.id)}" aria-expanded="${!i}" aria-label="${i?`Apri`:`Chiudi`} ${n(e.title)}" ${p?`disabled`:``}>${i?`▸`:`▾`}</button>`:`<span class="ses-topic-spacer" aria-hidden="true"></span>`:``}
                  <label class="ses-topic${r?` ses-topic-group`:``}">
                    <input type="checkbox" name="item_id" value="${n(e.id)}" ${s?`data-parent="${n(e.parent_id||``)}"`:``} ${c?`checked`:``} />
                    <span>${n(e.title)}</span>
                    ${s&&!r?`<select class="ses-chip-rate" data-item-status="${n(e.id)}" aria-label="Stato di ${n(e.title)}">
                             <option value="">Stato…</option>
                             ${Y()}
                           </select>`:``}
                  </label>
                </div>
              `}).join(``)}
        </div>
        <p class="muted ses-picker-empty" data-picker-empty ${m.size?`hidden`:``}>Nessun argomento trovato.</p>
      </div>
    </div>
  `}var pe=e=>e.segments?.at(-1)?.end||Date.now(),me=e=>new Date(e).getHours()*60+new Date(e).getMinutes(),Z=e=>new Date(e).toTimeString().slice(0,5),Q=({value:e})=>e?Number(e.slice(0,2))*60+Number(e.slice(3,5)):null;function he(e,n){let r=Number(e.duration_minutes.value)||1,i=pe(n);if(e.from.value===Z(n.startedAt)&&e.to.value===Z(i))return{startedAt:Math.min(n.startedAt,i-r*6e4),endedAt:i};let a=new Date(i).setHours(0,0,0,0),o=t(new Date(i))===R()?me(Date.now())+1:1440,s=E({from:Q(e.from),to:Q(e.to),minutes:r,latest:o});return s.problem?s:s.end===void 0?{problem:`Scrivi a che ora hai studiato.`}:{startedAt:a+s.start*6e4,endedAt:a+s.end*6e4}}function ge(e){let t=[...e.querySelectorAll(`[name="item_id"]:checked`)].map(e=>e.value),n=[...e.querySelectorAll(`[data-item-status]`)].filter(e=>t.includes(e.dataset.itemStatus)),r=e.querySelector(`[name="practice_note"]`)?.value,i=[...e.querySelectorAll(`[name="practice_topic"]:checked`)].map(e=>e.value);return{itemIds:t,statuses:Object.fromEntries(n.map(e=>[e.dataset.itemStatus,e.value])),missing:n.filter(e=>!e.value),practice:r?{noteId:r,keys:i}:null}}function _e(e,{startedAt:n,endedAt:r},i){let a=t(new Date(r)),o=new Date(`${a}T00:00:00`).getTime(),s=Math.max(0,(n-o)/6e4),c=e.studied.filter(t=>t.id!==e.active.plannedId),l=ne(c,a,s,(r-o)/6e4);if(!l.length)return``;let u=e=>`${String(Math.floor(e/60)).padStart(2,`0`)}:${String(Math.floor(e%60)).padStart(2,`0`)}`;return`In quell’orario hai già segnato: ${l.map(({row:e,start:t,end:n})=>`${e.subjects?.name||`studio`} ${u(Math.max(0,t))}–${u(n)} (${I(e.duration_minutes)})`).join(`, `)}. Se sono le stesse ore, conterebbero due volte: torna indietro, scarta questa sessione e aggiungi nel Piano gli argomenti che mancano. Se sono altre ${I(i)}, correggi l’orario o salvale lo stesso.`}function ve(e,t){let n=e.querySelector(`#ses-sum-error`);n.textContent=t,n.hidden=!t}function ye(e){if(!e)return()=>!1;let t=!1;return e.addEventListener(`pointerdown`,e=>{t=!!e.target.closest(`[type="submit"]`)}),e.addEventListener(`focusin`,e=>{e.target.matches(`[data-picker-search]`)&&(t=!1)}),e.addEventListener(`input`,e=>{e.target.matches(`[data-picker-search]`)&&(t=!1)}),()=>{let e=!!document.activeElement?.matches(`[data-picker-search]`)&&!t;return t=!1,e}}function be({pickerEl:e,roots:t,topics:n,picker:r}){if(!e)return null;let i=e.querySelector(`[data-picker-toggle]`),a=e.querySelector(`[data-picker-count]`),o=e.querySelector(`[data-picker-tags]`),s=e.querySelector(`[data-picker-panel]`),c=e.querySelector(`[data-picker-search]`),l=e.querySelector(`[data-picker-collapse-all]`),u=e.querySelector(`[data-picker-clear]`),d=e.querySelector(`[data-picker-empty]`),f=new Map([...e.querySelectorAll(`[data-topic-row]`)].map(e=>[e.dataset.topicRow,e])),p=new Map([...e.querySelectorAll(`[data-topic-toggle]`)].map(e=>[e.dataset.topicToggle,e])),m=[...e.querySelectorAll(`input[name="item_id"]`)],h=new Map(n.map(({item:e})=>[e.id,e])),g=n.filter(({item:e})=>e.children.length>0).map(({item:e})=>e.id),_=()=>{let e=m.filter(e=>e.checked).map(e=>h.get(e.value)).filter(Boolean);a.textContent=K(e.length,n.length),a.classList.toggle(`has-selection`,e.length>0),o.innerHTML=J(e),o.hidden=e.length===0,u.disabled=e.length===0},v=()=>{let e=G(r.query),n=q(t,e,r.collapsed);for(let[e,t]of f)t.hidden=!n.has(e);for(let[t,n]of p){let i=!e&&r.collapsed.has(t),a=h.get(t)?.title||``;n.textContent=i?`▸`:`▾`,n.setAttribute(`aria-expanded`,String(!i)),n.setAttribute(`aria-label`,`${i?`Apri`:`Chiudi`} ${a}`),n.disabled=!!e}if(l){let t=g.length>0&&g.every(e=>r.collapsed.has(e));l.textContent=t?`Espandi tutto`:`Comprimi tutto`,l.disabled=!!e}d.hidden=n.size>0};i.addEventListener(`click`,()=>{r.open=!r.open,s.hidden=!r.open,i.textContent=r.open?`Chiudi ▴`:`Scegli ▾`,i.setAttribute(`aria-expanded`,String(r.open))});let y=e=>{(e.key===`Enter`||e.code===`Enter`||e.code===`NumpadEnter`||e.keyCode===13||e.which===13)&&(e.preventDefault(),e.stopPropagation())};return c.addEventListener(`keydown`,y),c.addEventListener(`keypress`,y),c.addEventListener(`input`,()=>{r.query=c.value,v()}),e.addEventListener(`click`,e=>{let t=e.target.closest(`[data-topic-remove]`);if(t){let e=m.find(e=>e.value===t.dataset.topicRemove);e&&e.checked&&(e.checked=!1,e.dispatchEvent(new Event(`change`,{bubbles:!0})));return}let n=e.target.closest(`[data-topic-toggle]`);if(n&&!G(r.query)){let e=n.dataset.topicToggle;r.collapsed.has(e)?r.collapsed.delete(e):r.collapsed.add(e),v()}}),l?.addEventListener(`click`,()=>{G(r.query)||(g.length>0&&g.every(e=>r.collapsed.has(e))?r.collapsed.clear():g.forEach(e=>r.collapsed.add(e)),v())}),u.addEventListener(`click`,()=>{for(let e of m)e.checked=!1;_()}),{syncSelection:_,reveal:e=>{r.open||i.click(),r.query=c.value=``,r.collapsed.clear(),v(),e.forEach(e=>e.setAttribute(`aria-invalid`,`true`)),e[0].focus()}}}function xe(e){let t=e.active;if(!t){let t=[`<option value="">Nessuna materia (generica)</option>`,...e.subjects.map(t=>`<option value="${t.id}" ${t.id===e.guidedSubjectId?`selected`:``}>${n(t.name)}</option>`)].join(``),r=e.subjects.find(t=>t.id===e.guidedSubjectId),{roots:i,topics:a}=U(e,e.guidedSubjectId);return`
      <section class="card ses-panel ses-start-card">
        <div class="home-ov-head">
          <h2>Nuova sessione</h2>
          <button type="button" class="ghost day-mini-btn" id="ses-start-free">Avvio rapido (libera)</button>
        </div>
        <div id="ses-plan-slot">${A(e.plan,e.planPick)}</div>
        <form id="ses-guided-form" class="stack ses-guided-form">
          <select name="subject_id" id="ses-guided-subject" aria-label="Materia">${t}</select>
          ${X({idPrefix:`guided`,roots:i,topics:a,selectedIds:[],subjectColor:r?.color,picker:e.guidedPicker,showRatings:!1,hint:`Argomenti da trattare (facoltativo):`})}
          <div class="ses-checklist">
            <span class="muted">Attività previste (facoltativo):</span>
            <div class="ses-chips">
              ${P.map(e=>`
                <label class="ses-chip">
                  <input type="checkbox" name="activity_type" value="${n(e)}" />
                  <span>${n(e)}</span>
                </label>
              `).join(``)}
            </div>
          </div>
          <button type="submit" class="bento-primary-btn">Avvia sessione guidata</button>
        </form>
      </section>
    `}let r=e.subjects.find(e=>e.id===t.subjectId);if(t.status===`running`||t.status===`paused`){let i=t.status===`running`,a=fe(e,t.subjectId).filter(({item:e})=>(t.itemIds||[]).includes(e.id)).map(({item:e})=>e.title);return`
      <section class="card ses-timer-card">
        <div class="ses-timer-top">
          <span class="badge">${t.mode===`free`?`Sessione libera`:`Sessione guidata`}</span>
          ${r?`<span class="ses-subj-pill"><span class="dot" style="background:${n(r.color)}"></span>${n(r.name)}</span>`:``}
        </div>
        <div class="ses-clock" id="ses-clock">${F(_(t))}</div>
        ${a.length?`<p class="muted ses-active-topics">${a.map(e=>n(e)).join(` · `)}</p>`:``}
        ${t.plan?`<p class="ses-plan-line"><strong>${n(t.plan.title)}</strong><span id="ses-plan-text">${n(j(t))}</span></p>`:``}
        <div class="row ses-timer-actions">
          ${i?`<button type="button" id="ses-pause">Pausa</button>`:`<button type="button" id="ses-resume">Riprendi</button>`}
          ${!i&&t.plan?.rest?.late?`<button type="button" class="ghost" id="ses-kept-going">Ho continuato a studiare</button>`:``}
          <button type="button" class="ghost" id="ses-finish">Termina</button>
          <button type="button" class="ghost" id="ses-cancel">Annulla</button>
        </div>
      </section>
    `}let i=Math.max(1,Math.round(_(t)/6e4)),a=t.subjectId||``,{roots:o,topics:s}=U(e,a),c=t.itemIds||[];if(!e.summaryPicker){let t=new Set(s.map(({item:e})=>e.id));e.summaryPicker=W(c.some(e=>t.has(e)))}return`
    <section class="card ses-summary-card">
      <h2>Riepilogo sessione</h2>
      <form id="ses-summary-form" class="stack">
        <div class="row">
          <select name="subject_id" id="ses-sum-subject" aria-label="Materia">
            <option value="">Nessuna materia</option>
            ${e.subjects.map(e=>`<option value="${e.id}" ${e.id===a?`selected`:``}>${n(e.name)}</option>`).join(``)}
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
          ${s.length?`<label class="ses-inline-field">
            <span class="muted">Stato per tutti gli argomenti</span>
            <select id="ses-sum-status"><option value="">Uno per uno</option>${Y()}</select>
          </label>`:``}
        </div>

        <div class="row ses-times">
          <label class="ses-inline-field"><span class="muted">Dalle</span><input type="time" name="from" value="${Z(t.startedAt)}" /></label>
          <label class="ses-inline-field"><span class="muted">alle</span><input type="time" name="to" value="${Z(pe(t))}" /></label>
        </div>

        <div id="ses-sum-items-wrap">
          ${X({idPrefix:`summary`,roots:o,topics:s,selectedIds:c,subjectColor:r?.color,picker:e.summaryPicker,showStatuses:!0,hint:`Spunta gli argomenti trattati e scegli a che punto sono: Programma e Piano si aggiornano da soli.`})}
        </div>

        <div id="ses-practice-slot">${M(t,e.plan)}</div>

        <div class="ses-checklist">
          <span class="muted">Attività svolte:</span>
          <div class="ses-chips">
            ${P.map(e=>`
              <label class="ses-chip">
                <input type="checkbox" name="activity_type" value="${n(e)}" ${(t.activityTypes||[]).includes(e)?`checked`:``} />
                <span>${n(e)}</span>
              </label>
            `).join(``)}
          </div>
        </div>

        <div id="ses-plan-marks">${k(t,e.plan)}</div>

        ${(()=>{let t=(e.tasks||[]).filter(e=>!e.is_done&&(!a||!e.subject_id||e.subject_id===a));return t.length?`
              <div class="ses-checklist">
                <span class="muted">Segna come completate (Cose da fare):</span>
                <div class="ses-chips">
                  ${t.map(e=>`
                    <label class="ses-chip">
                      <input type="checkbox" name="done_task_id" value="${e.id}" />
                      <span>${n(e.title)}</span>
                    </label>
                  `).join(``)}
                </div>
              </div>
            `:``})()}

        <input type="text" name="difficulties" placeholder="Difficoltà incontrate (facoltativo)" />
        <input type="text" name="to_review" placeholder="Concetti da rivedere (facoltativo)" />
        <textarea name="notes" rows="2" placeholder="Annotazioni sulla sessione (facoltativo)">${n(t.notes||``)}</textarea>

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
          <div class="ses-item" style="--c:${n(e.color)}">
            <div class="ses-item-main">
              <strong>${n(e.title)}</strong>
              <span class="muted">${n(e.reason)}${e.itemLabels.length?` · ${e.itemLabels.map(n).join(`, `)}`:``}</span>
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
  `:``}function Ce(e,t,r){let i=e.subjects?.color||`#4f8cff`,a=(e.session_items||[]).map(e=>e.program_items?.title).filter(Boolean),o=[e.planned_start?e.planned_start.slice(0,5):``,e.planned_end?`–${e.planned_end.slice(0,5)}`:``].filter(Boolean).join(` `),s=r?o:[e.planned_date?L(e.planned_date):`Da datare`,o].filter(Boolean).join(` `),c=[s?n(s):``,a.map(n).join(`, `)].filter(Boolean).join(` · `);return`
    <div class="ses-item" style="--c:${n(i)}">
      <div class="ses-item-main">
        <div class="ses-item-top">
          <strong>${n(e.subjects?.name||`Sessione di studio`)}</strong>
          ${r?`<span class="badge badge-late">Scaduta il ${n(L(e.planned_date))}</span>`:``}
        </div>
        ${c?`<span class="muted">${c}</span>`:``}
        ${e.notes?`<small class="muted">${n(e.notes)}</small>`:``}
      </div>
      <div class="row">
        ${r?`<button type="button" class="ghost" data-plan-today="${e.id}">Sposta a oggi</button>
               <button type="button" class="ghost" data-plan-cancel="${e.id}">Annulla</button>`:``}
        <button type="button" class="bento-primary-btn" data-plan-start="${e.id}" ${t.active?`disabled`:``}>Avvia</button>
        <button type="button" class="ghost" data-plan-del="${e.id}" aria-label="Elimina">✕</button>
      </div>
    </div>
  `}function we(e){let t=R(),r=e.sessions.filter(e=>e.status===`planned`).sort((e,t)=>(e.planned_date||`9`).localeCompare(t.planned_date||`9`)),i=r.filter(e=>e.planned_date&&e.planned_date<t),a=r.filter(e=>!e.planned_date||e.planned_date>=t),o=[`<option value="">Materia (facoltativa)</option>`,...e.subjects.map(t=>`<option value="${t.id}" ${t.id===e.plannedSubjectId?`selected`:``}>${n(t.name)}</option>`)].join(``);return`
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
                ${i.map(t=>Ce(t,e,!0)).join(``)}
              </div>
            </div>`:``}
      ${a.length?`<div class="ses-items-grid">
              ${a.map(t=>Ce(t,e,!1)).join(``)}
            </div>`:i.length?``:`<p class="muted st-empty">Nessuna sessione programmata.</p>`}

      <form id="ses-plan-form" class="ses-plan-form">
        <select name="subject_id" aria-label="Materia">${o}</select>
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
              ${t.map(e=>{let t=e.subjects?.color||`#4f8cff`,r=(e.session_items||[]).map(e=>e.program_items?.title).filter(Boolean),i=L(e.ended_at||e.started_at||e.created_at);return`
                    <details class="ses-arch" style="--c:${n(t)}">
                      <summary>
                        <span class="dot" style="background:${n(t)}"></span>
                        <strong>${n(e.subjects?.name||`Sessione libera`)}</strong>
                        <span class="muted">${n(i)}</span>
                        <span class="badge">${I(e.duration_minutes)}</span>
                        ${e.comprehension_rating?`<span class="badge">${e.comprehension_rating}/5</span>`:``}
                      </summary>
                      <div class="ses-arch-body">
                        ${r.length?`<p><strong>Argomenti:</strong> ${r.map(n).join(`, `)}</p>`:``}
                        ${e.activity_types?.length?`<p><strong>Attività:</strong> ${e.activity_types.map(n).join(`, `)}</p>`:``}
                        ${e.difficulties?`<p><strong>Difficoltà:</strong> ${n(e.difficulties)}</p>`:``}
                        ${e.to_review?`<p><strong>Da rivedere:</strong> ${n(e.to_review)}</p>`:``}
                        ${e.notes?`<p><strong>Note:</strong> ${n(e.notes)}</p>`:``}
                        <button type="button" class="ghost day-mini-btn" data-arch-del="${e.id}">Elimina dallo storico</button>
                      </div>
                    </details>
                  `}).join(``)}
            </div>`:`<p class="muted st-empty">Nessuna sessione completata registrata.</p>`}
    </section>
  `}function Ee(e,t,n,r){let i=n.querySelector(`#ses-plan-slot`);i&&(i.innerHTML=A(r.plan,r.planPick),De(e,t,n,r));let a=n.querySelector(`#ses-plan-marks`);a&&(a.innerHTML=k(r.active,r.plan));let o=n.querySelector(`#ses-practice-slot`);o&&(o.innerHTML=M(r.active,r.plan),N(o,r.plan))}function De(e,t,n,r){n.querySelector(`#ses-plan-pick`)?.addEventListener(`change`,i=>{r.planPick=i.target.value,Ee(e,t,n,r),n.querySelector(`#ses-plan-pick`).focus()}),n.querySelector(`#ses-plan-go`)?.addEventListener(`click`,()=>{let i=se(r.plan).find(e=>e.key===n.querySelector(`#ses-plan-pick`).value);i&&(f(),r.planPick=``,r.guidedPicker=W(),r.summaryPicker=null,r.active=H(ie(r.plan,i)),$(e,t,n,r))})}function $(e,t,i,a){a.tickTimer&&=(clearInterval(a.tickTimer),null),V(e,t,a),te(`sessioni`,a);let o=Se(a);i.innerHTML=`
    ${a.error?`<p class="muted tt-err">${n(a.error)}</p>`:``}
    <div class="ses-main-split">
      <div class="bento-col ses-col-left">
        ${xe(a)}
        ${o}
      </div>
      <div class="bento-col ses-col-right">
        ${we(a)}
      </div>
    </div>
    ${Te(a)}
  `,De(e,t,i,a),(a.active?.status===`running`||a.active?.status===`paused`&&a.active.plan?.rest?.until)&&(a.tickTimer=setInterval(()=>{if(!i.isConnected){clearInterval(a.tickTimer),a.tickTimer=null;return}let e=i.querySelector(`#ses-clock`);e&&(e.textContent=F(_(a.active)));let t=i.querySelector(`#ses-plan-text`);t&&(t.textContent=j(a.active))},500));let l=i.querySelector(`#ses-guided-subject`);l&&l.addEventListener(`change`,()=>{a.guidedSubjectId=l.value,a.guidedPicker=W(),$(e,t,i,a)});let u=U(a,a.guidedSubjectId),d=be({pickerEl:i.querySelector(`[data-topic-picker="guided"]`),roots:u.roots,topics:u.topics,picker:a.guidedPicker}),p=i.querySelector(`#ses-guided-form`),h=ye(p);p?.addEventListener(`change`,e=>{e.target.name===`item_id`&&d?.syncSelection()}),i.querySelector(`#ses-start-free`)?.addEventListener(`click`,()=>{a.guidedPicker=W(),a.summaryPicker=null,a.active=H({mode:`free`,subjectId:null}),$(e,t,i,a)}),p?.addEventListener(`submit`,n=>{if(n.preventDefault(),h())return;let r=n.target,o=[...r.querySelectorAll(`[name="item_id"]:checked`)].map(e=>e.value),s=[...r.querySelectorAll(`[name="activity_type"]:checked`)].map(e=>e.value);a.guidedPicker=W(),a.summaryPicker=null,a.active=H({mode:`guided`,subjectId:r.subject_id.value||null,itemIds:o,activityTypes:s}),$(e,t,i,a)}),i.querySelector(`#ses-pause`)?.addEventListener(`click`,()=>{let n=a.active.segments,r=n[n.length-1];r&&!r.end&&(r.end=Date.now()),a.active.status=`paused`,m(a.active),$(e,t,i,a)}),i.querySelector(`#ses-resume`)?.addEventListener(`click`,()=>{f(),c(a.active),m(a.active),$(e,t,i,a)}),i.querySelector(`#ses-kept-going`)?.addEventListener(`click`,()=>{f(),c(a.active,a.active.plan.rest.at),m(a.active),$(e,t,i,a)}),i.querySelector(`#ses-finish`)?.addEventListener(`click`,()=>{let n=a.active.segments,r=n[n.length-1];r&&!r.end&&(r.end=Date.now()),a.active.status=`summary`,a.summaryPicker=null,m(a.active),$(e,t,i,a)}),i.querySelector(`#ses-cancel`)?.addEventListener(`click`,async()=>{await O(`Annullare la sessione in corso?`)&&(a.active=null,a.summaryPicker=null,m(null),$(e,t,i,a))});let v=i.querySelector(`#ses-sum-subject`);v&&v.addEventListener(`change`,()=>{a.active.subjectId=v.value||null,a.active.itemIds=[],a.summaryPicker=null,m(a.active),$(e,t,i,a)}),i.querySelector(`#ses-back-timer`)?.addEventListener(`click`,()=>{c(a.active),a.summaryPicker=null,m(a.active),$(e,t,i,a)}),i.querySelector(`#ses-discard`)?.addEventListener(`click`,async()=>{await O(`Scartare la sessione senza salvarla?`)&&(a.active=null,a.summaryPicker=null,m(null),$(e,t,i,a))});let b=a.active?.status===`summary`?U(a,a.active.subjectId||``):{roots:[],topics:[]},x=a.active?.status===`summary`?be({pickerEl:i.querySelector(`[data-topic-picker="summary"]`),roots:b.roots,topics:b.topics,picker:a.summaryPicker}):null,C=i.querySelector(`#ses-summary-form`),w=ye(C);C&&a.plan&&N(C,a.plan),C?.addEventListener(`change`,e=>{let t=e.target;if(t.name===`item_id`){let e=[...C.querySelectorAll(`[name="item_id"]`)],n=r=>{for(let i of e)i.dataset.parent===r&&(i.checked=t.checked,n(i.value))};n(t.value),x?.syncSelection()}else if(t.id===`ses-sum-status`)C.querySelectorAll(`[data-item-status]`).forEach(e=>{e.dataset.touched||(e.value=t.value),e.value&&e.removeAttribute(`aria-invalid`)});else if(t.name===`from`||t.name===`to`){let e=Q(C.to)-Q(C.from);C.from.value&&e>0&&(C.duration_minutes.value=e)}else t.dataset.itemStatus&&(t.dataset.touched=`1`,t.removeAttribute(`aria-invalid`))}),C?.addEventListener(`submit`,async n=>{if(n.preventDefault(),w())return;let o=n.target,c=ge(o),l=he(o,a.active),u=c.missing.length?`Scegli lo stato di: ${c.missing.map(e=>a.items.find(t=>t.id===e.dataset.itemStatus)?.title).join(`, `)}.`:c.practice&&o.querySelector(`[name="practice_topic"]`)&&!c.practice.keys.length?`Scegli quali esercizi o domande hai fatto.`:l.problem||``;if(ve(o,u),c.missing.length&&x?.reveal(c.missing),u)return;let d=[...o.querySelectorAll(`[name="plan_item_id"]:checked`)].map(e=>e.value);if(!c.itemIds.length&&!c.practice&&!d.length&&!await O(`Non hai scelto cosa hai studiato: conteranno solo i minuti, e Programma e Piano resteranno come sono.`,{ok:`Salva lo stesso`,cancel:`Torna indietro`}))return;let f=_e(a,l,Number(o.duration_minutes.value)||1);if(f&&!await O(f,{ok:`Sono ore in più`,cancel:`Torna indietro`}))return;let p=o.querySelectorAll(`button`);p.forEach(e=>e.disabled=!0);let h=o.comprehension_rating.value?Number(o.comprehension_rating.value):null,_=[...o.querySelectorAll(`[name="activity_type"]:checked`)].map(e=>e.value),v={subject_id:o.subject_id.value||null,mode:a.active.mode,status:`completed`,started_at:new Date(l.startedAt).toISOString(),ended_at:new Date(l.endedAt).toISOString(),duration_minutes:Number(o.duration_minutes.value)||1,activity_types:_,comprehension_rating:h,difficulties:o.difficulties.value.trim()||null,to_review:o.to_review.value.trim()||null,notes:o.notes.value.trim()||null};try{if(a.active.plannedId)await s(a.active.plannedId,v,c.itemIds);else{let e=await S(v,c.itemIds);a.active.plannedId=e.id,y(a.active)}if(a.plan&&a.plan.today===R()||await a.reloadPlan?.(),a.plan){let e={id:a.active.plannedId,subjectId:v.subject_id,startedAt:v.started_at,endedAt:v.ended_at,minutes:v.duration_minutes};await re(a.plan,a.active,{session:e,itemIds:d,statuses:c.statuses,practice:c.practice})}await de(a.items,c.statuses);let n=[...o.querySelectorAll(`[name="done_task_id"]:checked`)].map(e=>e.value);for(let e of n){await r(e,{is_done:!0});let t=(a.tasks||[]).find(t=>t.id===e);for(let e of t?.task_subitems||[])e.is_done||await g(e.id,{is_done:!0})}a.active=null,a.summaryPicker=null,m(null),a.error=``,await B(a),a.plan&&await a.reloadPlan(),$(e,t,i,a)}catch(e){ve(o,`Errore salvataggio: ${e.message}. Riprova.`),p.forEach(e=>e.disabled=!1)}});let T=z(a.subjects,a.items,a.exams,a.sessions,a.dismissed),E=new Map(T.map(e=>[e.key,e]));i.querySelectorAll(`[data-sug-start]`).forEach(n=>n.addEventListener(`click`,()=>{let r=E.get(n.dataset.sugStart);r&&(a.guidedPicker=W(),a.summaryPicker=null,a.active=H({mode:`guided`,subjectId:r.subjectId,itemIds:r.itemIds,notes:r.title}),$(e,t,i,a))})),i.querySelectorAll(`[data-sug-plan]`).forEach(n=>n.addEventListener(`click`,async()=>{let r=E.get(n.dataset.sugPlan);if(r&&!n.disabled){n.disabled=!0;try{await S({subject_id:r.subjectId,mode:`guided`,status:`planned`,planned_date:R(),notes:r.title},r.itemIds),a.dismissed.add(r.key),await B(a),$(e,t,i,a)}catch(n){a.error=`Errore: `+n.message,$(e,t,i,a)}}})),i.querySelectorAll(`[data-sug-dismiss]`).forEach(n=>n.addEventListener(`click`,()=>{a.dismissed.add(n.dataset.sugDismiss),$(e,t,i,a)})),i.querySelector(`#ses-plan-form`)?.addEventListener(`submit`,async n=>{n.preventDefault();let r=n.target;try{await S({subject_id:r.subject_id.value||null,mode:`guided`,status:`planned`,planned_date:r.planned_date.value||null,planned_start:r.planned_start.value||null,planned_end:r.planned_end.value||null,notes:r.notes.value.trim()||null}),await B(a),$(e,t,i,a)}catch(n){a.error=`Errore: `+n.message,$(e,t,i,a)}});let D=async(n,r,o)=>{if(!n.disabled){n.closest(`.row`)?.querySelectorAll(`button`).forEach(e=>e.disabled=!0);try{await s(r,o),a.error=``,await B(a),$(e,t,i,a)}catch(n){a.error=`Errore: `+n.message,$(e,t,i,a)}}};i.querySelectorAll(`[data-plan-today]`).forEach(e=>e.addEventListener(`click`,()=>D(e,e.dataset.planToday,{planned_date:R()}))),i.querySelectorAll(`[data-plan-cancel]`).forEach(e=>e.addEventListener(`click`,()=>D(e,e.dataset.planCancel,{status:`cancelled`}))),i.querySelectorAll(`[data-plan-start]`).forEach(n=>n.addEventListener(`click`,()=>{let r=a.sessions.find(e=>e.id===n.dataset.planStart);r&&(a.guidedPicker=W(),a.summaryPicker=null,a.active=H({plannedId:r.id,mode:r.mode||`guided`,subjectId:r.subject_id,itemIds:(r.session_items||[]).map(e=>e.program_item_id),notes:r.notes||``}),$(e,t,i,a))})),i.querySelectorAll(`[data-plan-del], [data-arch-del]`).forEach(n=>n.addEventListener(`click`,async()=>{let r=n.dataset.planDel||n.dataset.archDel,o=ce(a.planDays,r),s=o.length?` Quello che ha segnato nel Piano torna da fare.`:``;if(await O(`Eliminare questa sessione?${s}`))try{o.length&&(await a.reloadPlan?.(),a.plan&&await ae(a.plan,o)),await ee(r),await B(a),o.length&&await a.reloadPlan?.(),$(e,t,i,a)}catch(n){a.error=`Errore: `+n.message,$(e,t,i,a)}}))}export{ue as renderSessions};