import{Ct as e,Fn as t,Gt as n,Ht as r,It as i,Ln as a,Pn as o,Rn as s,Wt as c,a as l,i as u,l as d,n as f,nt as p,o as m,r as h,rt as g,s as _,t as v,ut as y,x as b,xt as x,z as ee}from"./index-f9FE3Rh0.js";import{c as S,i as C,r as w}from"./calculations-BiiBCiSM.js";import{t as T}from"./confirm-guJeu356.js";import{a as E,i as D,n as O,o as k,r as A,s as te,t as ne}from"./plan-link-PxZ55Gjc.js";var j=[`Studio teorico`,`Riscrittura appunti`,`Revisione`,`Esercizi`,`Dimostrazioni`,`Comprensione`,`Riproduzione`,`Ripasso programmato`];function M(e){let t=Math.floor(e/1e3);return[Math.floor(t/3600),Math.floor(t%3600/60),t%60].map(e=>String(e).padStart(2,`0`)).join(`:`)}function N(e){if(!e)return`0 min`;let t=Math.floor(e/60),n=e%60;return t?n?`${t}h ${n}m`:`${t}h`:`${n} min`}function P(e){if(!e)return``;let n=t(e),[r,i,a]=n.split(`-`).map(Number);return!r||!i||!a?n:`${a} ${o[i-1].slice(0,3).toLowerCase()} ${r}`}function F(){let e=new Date;return a(e.getFullYear(),e.getMonth(),e.getDate())}function I(e,t,n,r,i){let a=[],o=new Date,s=new Date(o.getFullYear(),o.getMonth(),o.getDate(),12,0,0),c=new Map(e.map(e=>[e.id,e]));for(let e of n){if(e.status===`passed`)continue;let n=[...e.exam_appointments||[]].filter(e=>e.outcome===`scheduled`).sort((e,t)=>e.exam_date.localeCompare(t.exam_date)).find(e=>new Date(e.exam_date+`T12:00:00`)>=s);if(!n)continue;let r=Math.round((new Date(n.exam_date+`T12:00:00`)-s)/864e5);if(r>21)continue;let o=`exam-${e.id}`;if(i.has(o))continue;let l=e.subject_id?c.get(e.subject_id):null,u=e.subject_id?t.filter(t=>t.subject_id===e.subject_id&&(t.status===`to_consolidate`||t.status===`in_progress`||t.status===`not_started`)).slice(0,3):[];a.push({key:o,title:`Prepara esame: ${e.title}`,reason:r===0?`Appello oggi`:r===1?`Appello domani`:`Appello tra ${r} giorni`,subjectId:l?.id||null,color:l?.color||`#4f8cff`,itemIds:u.map(e=>e.id),itemLabels:u.map(e=>e.title)})}let l=new Set(r.filter(e=>e.status===`completed`).slice(0,5).map(e=>e.subject_id).filter(Boolean));for(let n of e){let e=t.filter(e=>e.subject_id===n.id),r=e.filter(e=>e.status===`to_consolidate`),o=e.filter(e=>e.status===`not_started`),s=`subj-${n.id}`;if(!i.has(s)){if(r.length){let e=r.slice(0,3);a.push({key:s,title:`Consolida ${n.name}`,reason:`${r.length} argomenti da consolidare`,subjectId:n.id,color:n.color,itemIds:e.map(e=>e.id),itemLabels:e.map(e=>e.title)})}else if(o.length&&!l.has(n.id)){let e=o.slice(0,2);a.push({key:s,title:`Riprendi ${n.name}`,reason:`${o.length} argomenti non ancora iniziati`,subjectId:n.id,color:n.color,itemIds:e.map(e=>e.id),itemLabels:e.map(e=>e.title)})}}}return a.slice(0,5)}async function L(e){e.innerHTML=`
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
  `;let t=e.querySelector(`#ses-status`),n=e.querySelector(`#ses-hero-stats`),r=e.querySelector(`#ses-body`);try{let e={subjects:[],items:[],exams:[],sessions:[],tasks:[],dismissed:new Set,active:u(),plan:null,planPick:``,guidedSubjectId:``,guidedPicker:H(),summaryPicker:null,plannedSubjectId:``,error:``,tickTimer:null};await R(e),z(t,n,e),$(t,n,r,e);let i=async()=>{e.plan=await ne(e).catch(e=>(console.warn(`Piano non caricato in Sessioni:`,e.message),null))};e.reloadPlan=i;let a=async a=>{let o=e.active&&!a,s=e.active?.status!==a?.status||e.active?.subjectId!==a?.subjectId||e.active?.startedAt!==a?.startedAt;e.active=a,_(a),(!a||a.status!==`summary`||s)&&(e.summaryPicker=null),o&&(await R(e).catch(()=>null),e.plan&&await i()),$(t,n,r,e)},o=async()=>{let t=await d(()=>e.active).catch(()=>void 0);t!==void 0&&r.isConnected&&await a(t)},s=()=>{r.isConnected?e.active?.status!==`summary`&&a(u()):window.removeEventListener(v,s)};window.addEventListener(v,s);let c=()=>{r.isConnected?document.visibilityState===`visible`&&o():document.removeEventListener(`visibilitychange`,c)};document.addEventListener(`visibilitychange`,c),await o(),await i(),e.plan&&r.isConnected&&Z(t,n,r,e)}catch(e){t.textContent=`Errore: `+e.message}}async function re(e,t){let n=new Map(e.map(e=>[e.id,e])),r=new Set(e.map(e=>e.parent_id).filter(Boolean)),a=t.filter(e=>n.has(e.id)&&!r.has(e.id)).map(e=>({id:e.id,patch:S(n.get(e.id),e.rating)})).filter(e=>e.patch);for(let{id:e,patch:t}of a)await i(e,t)}async function R(t){let[n,r,i,a,o]=await Promise.all([g(),p(),y(),x(),e().catch(()=>[])]);t.subjects=n,t.items=r,t.exams=i,t.sessions=a,t.tasks=o,!t.guidedSubjectId&&n.length&&(t.guidedSubjectId=n[0].id),!t.plannedSubjectId&&n.length&&(t.plannedSubjectId=n[0].id)}function z(e,t,n){let r=n.sessions.filter(e=>e.status===`completed`),i=r.reduce((e,t)=>e+(t.duration_minutes||0),0),a=n.sessions.filter(e=>e.status===`planned`).length,o=Date.now()-6048e5,s=r.filter(e=>new Date(e.ended_at||e.started_at||e.created_at).getTime()>=o).reduce((e,t)=>e+(t.duration_minutes||0),0);if(e.textContent=r.length?`Ultimi 7 giorni: ${N(s)} di studio`:`Nessuna sessione svolta finora`,t){let e=n.active?.status===`running`?`In corso`:n.active?.status===`paused`?`In pausa`:n.active?.status===`summary`?`Riepilogo`:`Pronto`;t.innerHTML=`
      <span><strong>${r.length}</strong> svolte</span>
      <span><strong>${N(i)}</strong> totali</span>
      <span><strong>${a}</strong> programmate</span>
      <span><strong>${e}</strong> timer</span>
    `,t.hidden=!1}}function B({plannedId:e=null,mode:t=`guided`,subjectId:n=null,itemIds:r=[],activityTypes:i=[],notes:a=``,plan:o=null}){let s=Date.now(),c={plannedId:e,mode:t,subjectId:n,itemIds:r,activityTypes:i,notes:a,startedAt:s,segments:[{start:s,end:null}],status:`running`,...o?{plan:o}:{}};return m(c),c}function V(e,t){let n=w(e.items.filter(e=>e.subject_id===t));return{roots:n,topics:C(n)}}function ie(e,t){return V(e,t).topics}function H(e=!1){return{open:e,query:``,collapsed:new Set}}function U(e){return String(e||``).toLowerCase().normalize(`NFD`).replace(/[\u0300-\u036f]/g,``).trim()}function W(e,t){return e>0?`${e} scelt${e===1?`o`:`i`} su ${t}`:`${t} argoment${t===1?`o`:`i`}`}function G(e,t,n){let r=new Set,i=(e,a,o)=>{let s=!1;for(let c of e){let e=!t||U(c.title).includes(t);if(t){let t=i(c.children,!1,o||e);(o||e||t)&&(r.add(c.id),s=!0)}else a||r.add(c.id),i(c.children,a||n.has(c.id),!1)}return s};return i(e,!1,!1),r}function K(e){return e.map(e=>`
      <span class="ses-picked-tag">
        <span>${s(e.title)}</span>
        <button type="button" class="ses-picked-x" data-topic-remove="${s(e.id)}" aria-label="Togli ${s(e.title)}">×</button>
      </span>`).join(``)}function q({idPrefix:e,roots:t,topics:n,selectedIds:r,subjectColor:i,picker:a,showRatings:o,hint:c}){if(!n.length)return``;let l=new Set(r||[]),u=n.filter(({item:e})=>l.has(e.id)).map(({item:e})=>e),d=n.filter(({item:e})=>e.children.length>0).map(({item:e})=>e.id),f=d.length>0,p=U(a.query),m=G(t,p,a.collapsed),h=f&&d.every(e=>a.collapsed.has(e));return`
    <div class="ses-picker" data-topic-picker="${e}" style="--c:${s(i||`var(--home-accent)`)}">
      <div class="ses-picker-head">
        <div class="ses-picker-title">
          <span class="ses-picker-label">Argomenti</span>
          <span class="badge ses-picker-count${u.length?` has-selection`:``}" data-picker-count>${W(u.length,n.length)}</span>
        </div>
        <button type="button" class="ghost ses-picker-toggle" data-picker-toggle aria-expanded="${a.open?`true`:`false`}">${a.open?`Chiudi ▴`:`Scegli ▾`}</button>
      </div>
      <div class="ses-picker-tags" data-picker-tags ${u.length?``:`hidden`}>
        ${K(u)}
      </div>
      <div class="ses-picker-panel" data-picker-panel ${a.open?``:`hidden`}>
        ${c?`<span class="muted ses-picker-hint">${s(c)}</span>`:``}
        <div class="ses-picker-tools">
          <input type="search" class="ses-picker-search" data-picker-search placeholder="Cerca argomento…" aria-label="Cerca argomento" value="${s(a.query)}" />
          <div class="ses-picker-actions">
            ${f?`<button type="button" class="ghost ses-picker-action" data-picker-collapse-all ${p?`disabled`:``}>${h?`Espandi tutto`:`Comprimi tutto`}</button>`:``}
            <button type="button" class="ghost ses-picker-action" data-picker-clear ${u.length?``:`disabled`}>Togli tutte le spunte</button>
          </div>
        </div>
        <div class="ses-topics" data-picker-list>
          ${n.map(({item:e,depth:t})=>{let n=e.children.length>0,r=!p&&n&&a.collapsed.has(e.id),i=!m.has(e.id),c=l.has(e.id);return`
                <div class="ses-topic-row${n?` is-group`:``}" style="--depth:${t}" data-topic-row="${s(e.id)}" ${i?`hidden`:``}>
                  ${f?n?`<button type="button" class="ghost ses-topic-toggle" data-topic-toggle="${s(e.id)}" aria-expanded="${!r}" aria-label="${r?`Apri`:`Chiudi`} ${s(e.title)}" ${p?`disabled`:``}>${r?`▸`:`▾`}</button>`:`<span class="ses-topic-spacer" aria-hidden="true"></span>`:``}
                  <label class="ses-topic${n?` ses-topic-group`:``}">
                    <input type="checkbox" name="item_id" value="${s(e.id)}" ${o?`data-parent="${s(e.parent_id||``)}"`:``} ${c?`checked`:``} />
                    <span>${s(e.title)}</span>
                    ${o&&!n?`<select class="ses-chip-rate" data-item-rating="${s(e.id)}" aria-label="Voto per ${s(e.title)}">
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
  `}function J(e){if(!e)return()=>!1;let t=!1;return e.addEventListener(`pointerdown`,e=>{t=!!e.target.closest(`[type="submit"]`)}),e.addEventListener(`focusin`,e=>{e.target.matches(`[data-picker-search]`)&&(t=!1)}),e.addEventListener(`input`,e=>{e.target.matches(`[data-picker-search]`)&&(t=!1)}),()=>{let e=!!document.activeElement?.matches(`[data-picker-search]`)&&!t;return t=!1,e}}function Y({pickerEl:e,roots:t,topics:n,picker:r}){if(!e)return null;let i=e.querySelector(`[data-picker-toggle]`),a=e.querySelector(`[data-picker-count]`),o=e.querySelector(`[data-picker-tags]`),s=e.querySelector(`[data-picker-panel]`),c=e.querySelector(`[data-picker-search]`),l=e.querySelector(`[data-picker-collapse-all]`),u=e.querySelector(`[data-picker-clear]`),d=e.querySelector(`[data-picker-empty]`),f=new Map([...e.querySelectorAll(`[data-topic-row]`)].map(e=>[e.dataset.topicRow,e])),p=new Map([...e.querySelectorAll(`[data-topic-toggle]`)].map(e=>[e.dataset.topicToggle,e])),m=[...e.querySelectorAll(`input[name="item_id"]`)],h=new Map(n.map(({item:e})=>[e.id,e])),g=n.filter(({item:e})=>e.children.length>0).map(({item:e})=>e.id),_=()=>{let e=m.filter(e=>e.checked).map(e=>h.get(e.value)).filter(Boolean);a.textContent=W(e.length,n.length),a.classList.toggle(`has-selection`,e.length>0),o.innerHTML=K(e),o.hidden=e.length===0,u.disabled=e.length===0},v=()=>{let e=U(r.query),n=G(t,e,r.collapsed);for(let[e,t]of f)t.hidden=!n.has(e);for(let[t,n]of p){let i=!e&&r.collapsed.has(t),a=h.get(t)?.title||``;n.textContent=i?`▸`:`▾`,n.setAttribute(`aria-expanded`,String(!i)),n.setAttribute(`aria-label`,`${i?`Apri`:`Chiudi`} ${a}`),n.disabled=!!e}if(l){let t=g.length>0&&g.every(e=>r.collapsed.has(e));l.textContent=t?`Espandi tutto`:`Comprimi tutto`,l.disabled=!!e}d.hidden=n.size>0};i.addEventListener(`click`,()=>{r.open=!r.open,s.hidden=!r.open,i.textContent=r.open?`Chiudi ▴`:`Scegli ▾`,i.setAttribute(`aria-expanded`,String(r.open))});let y=e=>{(e.key===`Enter`||e.code===`Enter`||e.code===`NumpadEnter`||e.keyCode===13||e.which===13)&&(e.preventDefault(),e.stopPropagation())};return c.addEventListener(`keydown`,y),c.addEventListener(`keypress`,y),c.addEventListener(`input`,()=>{r.query=c.value,v()}),e.addEventListener(`click`,e=>{let t=e.target.closest(`[data-topic-remove]`);if(t){let e=m.find(e=>e.value===t.dataset.topicRemove);e&&e.checked&&(e.checked=!1,e.dispatchEvent(new Event(`change`,{bubbles:!0})));return}let n=e.target.closest(`[data-topic-toggle]`);if(n&&!U(r.query)){let e=n.dataset.topicToggle;r.collapsed.has(e)?r.collapsed.delete(e):r.collapsed.add(e),v()}}),l?.addEventListener(`click`,()=>{U(r.query)||(g.length>0&&g.every(e=>r.collapsed.has(e))?r.collapsed.clear():g.forEach(e=>r.collapsed.add(e)),v())}),u.addEventListener(`click`,()=>{for(let e of m)e.checked=!1;_()}),{syncSelection:_}}function ae(e){let t=e.active;if(!t){let t=[`<option value="">Nessuna materia (generica)</option>`,...e.subjects.map(t=>`<option value="${t.id}" ${t.id===e.guidedSubjectId?`selected`:``}>${s(t.name)}</option>`)].join(``),n=e.subjects.find(t=>t.id===e.guidedSubjectId),{roots:r,topics:i}=V(e,e.guidedSubjectId);return`
      <section class="card ses-panel ses-start-card">
        <div class="home-ov-head">
          <h2>Nuova sessione</h2>
          <button type="button" class="ghost day-mini-btn" id="ses-start-free">Avvio rapido (libera)</button>
        </div>
        <div id="ses-plan-slot">${D(e.plan,e.planPick)}</div>
        <form id="ses-guided-form" class="stack ses-guided-form">
          <select name="subject_id" id="ses-guided-subject" aria-label="Materia">${t}</select>
          ${q({idPrefix:`guided`,roots:r,topics:i,selectedIds:[],subjectColor:n?.color,picker:e.guidedPicker,showRatings:!1,hint:`Argomenti da trattare (facoltativo):`})}
          <div class="ses-checklist">
            <span class="muted">Attività previste (facoltativo):</span>
            <div class="ses-chips">
              ${j.map(e=>`
                <label class="ses-chip">
                  <input type="checkbox" name="activity_type" value="${s(e)}" />
                  <span>${s(e)}</span>
                </label>
              `).join(``)}
            </div>
          </div>
          <button type="submit" class="bento-primary-btn">Avvia sessione guidata</button>
        </form>
      </section>
    `}let n=e.subjects.find(e=>e.id===t.subjectId);if(t.status===`running`||t.status===`paused`){let r=t.status===`running`,i=ie(e,t.subjectId).filter(({item:e})=>(t.itemIds||[]).includes(e.id)).map(({item:e})=>e.title);return`
      <section class="card ses-timer-card">
        <div class="ses-timer-top">
          <span class="badge">${t.mode===`free`?`Sessione libera`:`Sessione guidata`}</span>
          ${n?`<span class="ses-subj-pill"><span class="dot" style="background:${s(n.color)}"></span>${s(n.name)}</span>`:``}
        </div>
        <div class="ses-clock" id="ses-clock">${M(h(t))}</div>
        ${i.length?`<p class="muted ses-active-topics">${i.map(e=>s(e)).join(` · `)}</p>`:``}
        ${t.plan?`<p class="ses-plan-line"><strong>${s(t.plan.title)}</strong><span id="ses-plan-text">${s(k(t))}</span></p>`:``}
        <div class="row ses-timer-actions">
          ${r?`<button type="button" id="ses-pause">Pausa</button>`:`<button type="button" id="ses-resume">Riprendi</button>`}
          ${!r&&t.plan?.rest?.late?`<button type="button" class="ghost" id="ses-kept-going">Ho continuato a studiare</button>`:``}
          <button type="button" class="ghost" id="ses-finish">Termina</button>
          <button type="button" class="ghost" id="ses-cancel">Annulla</button>
        </div>
      </section>
    `}let r=Math.max(1,Math.round(h(t)/6e4)),i=t.subjectId||``,{roots:a,topics:o}=V(e,i),c=t.itemIds||[];if(!e.summaryPicker){let t=new Set(o.map(({item:e})=>e.id));e.summaryPicker=H(c.some(e=>t.has(e)))}return`
    <section class="card ses-summary-card">
      <h2>Riepilogo sessione</h2>
      <form id="ses-summary-form" class="stack">
        <div class="row">
          <select name="subject_id" id="ses-sum-subject" aria-label="Materia">
            <option value="">Nessuna materia</option>
            ${e.subjects.map(e=>`<option value="${e.id}" ${e.id===i?`selected`:``}>${s(e.name)}</option>`).join(``)}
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
          ${q({idPrefix:`summary`,roots:a,topics:o,selectedIds:c,subjectColor:n?.color,picker:e.summaryPicker,showRatings:!0,hint:`Argomenti trattati e voto di quanto ti sono venuti bene:`})}
        </div>

        <div class="ses-checklist">
          <span class="muted">Attività svolte:</span>
          <div class="ses-chips">
            ${j.map(e=>`
              <label class="ses-chip">
                <input type="checkbox" name="activity_type" value="${s(e)}" ${(t.activityTypes||[]).includes(e)?`checked`:``} />
                <span>${s(e)}</span>
              </label>
            `).join(``)}
          </div>
        </div>

        <div id="ses-plan-marks">${E(t,e.plan)}</div>

        ${(()=>{let t=(e.tasks||[]).filter(e=>!e.is_done&&(!i||!e.subject_id||e.subject_id===i));return t.length?`
              <div class="ses-checklist">
                <span class="muted">Segna come completate (Cose da fare):</span>
                <div class="ses-chips">
                  ${t.map(e=>`
                    <label class="ses-chip">
                      <input type="checkbox" name="done_task_id" value="${e.id}" />
                      <span>${s(e.title)}</span>
                    </label>
                  `).join(``)}
                </div>
              </div>
            `:``})()}

        <input type="text" name="difficulties" placeholder="Difficoltà incontrate (facoltativo)" />
        <input type="text" name="to_review" placeholder="Concetti da rivedere (facoltativo)" />
        <textarea name="notes" rows="2" placeholder="Annotazioni sulla sessione (facoltativo)">${s(t.notes||``)}</textarea>

        <div class="row">
          <button type="submit" class="bento-primary-btn">Salva sessione</button>
          <button type="button" class="ghost" id="ses-back-timer">Riprendi timer</button>
          <button type="button" class="ghost" id="ses-discard">Scarta</button>
        </div>
      </form>
    </section>
  `}function oe(e){let t=I(e.subjects,e.items,e.exams,e.sessions,e.dismissed);return t.length?`
    <section class="card ses-panel">
      <div class="home-ov-head">
        <h2>Sessioni suggerite</h2>
        <span class="badge">${t.length}</span>
      </div>
      <div class="ses-items-grid">
        ${t.map(e=>`
          <div class="ses-item" style="--c:${s(e.color)}">
            <div class="ses-item-main">
              <strong>${s(e.title)}</strong>
              <span class="muted">${s(e.reason)}${e.itemLabels.length?` · ${e.itemLabels.map(s).join(`, `)}`:``}</span>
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
  `:``}function X(e,t,n){let r=e.subjects?.color||`#4f8cff`,i=(e.session_items||[]).map(e=>e.program_items?.title).filter(Boolean),a=[e.planned_start?e.planned_start.slice(0,5):``,e.planned_end?`–${e.planned_end.slice(0,5)}`:``].filter(Boolean).join(` `),o=n?a:[e.planned_date?P(e.planned_date):`Da datare`,a].filter(Boolean).join(` `),c=[o?s(o):``,i.map(s).join(`, `)].filter(Boolean).join(` · `);return`
    <div class="ses-item" style="--c:${s(r)}">
      <div class="ses-item-main">
        <div class="ses-item-top">
          <strong>${s(e.subjects?.name||`Sessione di studio`)}</strong>
          ${n?`<span class="badge badge-late">Scaduta il ${s(P(e.planned_date))}</span>`:``}
        </div>
        ${c?`<span class="muted">${c}</span>`:``}
        ${e.notes?`<small class="muted">${s(e.notes)}</small>`:``}
      </div>
      <div class="row">
        ${n?`<button type="button" class="ghost" data-plan-today="${e.id}">Sposta a oggi</button>
               <button type="button" class="ghost" data-plan-cancel="${e.id}">Annulla</button>`:``}
        <button type="button" class="bento-primary-btn" data-plan-start="${e.id}" ${t.active?`disabled`:``}>Avvia</button>
        <button type="button" class="ghost" data-plan-del="${e.id}" aria-label="Elimina">✕</button>
      </div>
    </div>
  `}function se(e){let t=F(),n=e.sessions.filter(e=>e.status===`planned`).sort((e,t)=>(e.planned_date||`9`).localeCompare(t.planned_date||`9`)),r=n.filter(e=>e.planned_date&&e.planned_date<t),i=n.filter(e=>!e.planned_date||e.planned_date>=t),a=[`<option value="">Materia (facoltativa)</option>`,...e.subjects.map(t=>`<option value="${t.id}" ${t.id===e.plannedSubjectId?`selected`:``}>${s(t.name)}</option>`)].join(``);return`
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
                ${r.map(t=>X(t,e,!0)).join(``)}
              </div>
            </div>`:``}
      ${i.length?`<div class="ses-items-grid">
              ${i.map(t=>X(t,e,!1)).join(``)}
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
  `}function ce(e){let t=e.sessions.filter(e=>e.status===`completed`);return`
    <section class="card ses-panel">
      <div class="home-ov-head">
        <h2>Storico sessioni</h2>
        <span class="badge">${t.length}</span>
      </div>
      ${t.length?`<div class="ses-arch-grid">
              ${t.map(e=>{let t=e.subjects?.color||`#4f8cff`,n=(e.session_items||[]).map(e=>e.program_items?.title).filter(Boolean),r=P(e.ended_at||e.started_at||e.created_at);return`
                    <details class="ses-arch" style="--c:${s(t)}">
                      <summary>
                        <span class="dot" style="background:${s(t)}"></span>
                        <strong>${s(e.subjects?.name||`Sessione libera`)}</strong>
                        <span class="muted">${s(r)}</span>
                        <span class="badge">${N(e.duration_minutes)}</span>
                        ${e.comprehension_rating?`<span class="badge">${e.comprehension_rating}/5</span>`:``}
                      </summary>
                      <div class="ses-arch-body">
                        ${n.length?`<p><strong>Argomenti:</strong> ${n.map(s).join(`, `)}</p>`:``}
                        ${e.activity_types?.length?`<p><strong>Attività:</strong> ${e.activity_types.map(s).join(`, `)}</p>`:``}
                        ${e.difficulties?`<p><strong>Difficoltà:</strong> ${s(e.difficulties)}</p>`:``}
                        ${e.to_review?`<p><strong>Da rivedere:</strong> ${s(e.to_review)}</p>`:``}
                        ${e.notes?`<p><strong>Note:</strong> ${s(e.notes)}</p>`:``}
                        <button type="button" class="ghost day-mini-btn" data-arch-del="${e.id}">Elimina dallo storico</button>
                      </div>
                    </details>
                  `}).join(``)}
            </div>`:`<p class="muted st-empty">Nessuna sessione completata registrata.</p>`}
    </section>
  `}function Z(e,t,n,r){let i=n.querySelector(`#ses-plan-slot`);i&&(i.innerHTML=D(r.plan,r.planPick),Q(e,t,n,r));let a=n.querySelector(`#ses-plan-marks`);a&&(a.innerHTML=E(r.active,r.plan))}function Q(e,t,n,r){n.querySelector(`#ses-plan-pick`)?.addEventListener(`change`,i=>{r.planPick=i.target.value,Z(e,t,n,r),n.querySelector(`#ses-plan-pick`).focus()}),n.querySelector(`#ses-plan-go`)?.addEventListener(`click`,()=>{let i=A(r.plan).find(e=>e.key===n.querySelector(`#ses-plan-pick`).value);i&&(f(),r.planPick=``,r.guidedPicker=H(),r.summaryPicker=null,r.active=B(te(r.plan,i)),$(e,t,n,r))})}function $(e,t,i,a){a.tickTimer&&=(clearInterval(a.tickTimer),null),z(e,t,a);let o=oe(a);i.innerHTML=`
    ${a.error?`<p class="muted tt-err">${s(a.error)}</p>`:``}
    <div class="ses-main-split">
      <div class="bento-col ses-col-left">
        ${ae(a)}
        ${o}
      </div>
      <div class="bento-col ses-col-right">
        ${se(a)}
      </div>
    </div>
    ${ce(a)}
  `,Q(e,t,i,a),(a.active?.status===`running`||a.active?.status===`paused`&&a.active.plan?.rest?.until)&&(a.tickTimer=setInterval(()=>{if(!i.isConnected){clearInterval(a.tickTimer),a.tickTimer=null;return}let e=i.querySelector(`#ses-clock`);e&&(e.textContent=M(h(a.active)));let t=i.querySelector(`#ses-plan-text`);t&&(t.textContent=k(a.active))},500));let u=i.querySelector(`#ses-guided-subject`);u&&u.addEventListener(`change`,()=>{a.guidedSubjectId=u.value,a.guidedPicker=H(),$(e,t,i,a)});let d=V(a,a.guidedSubjectId),p=Y({pickerEl:i.querySelector(`[data-topic-picker="guided"]`),roots:d.roots,topics:d.topics,picker:a.guidedPicker}),g=i.querySelector(`#ses-guided-form`),_=J(g);g?.addEventListener(`change`,e=>{e.target.name===`item_id`&&p?.syncSelection()}),i.querySelector(`#ses-start-free`)?.addEventListener(`click`,()=>{a.guidedPicker=H(),a.summaryPicker=null,a.active=B({mode:`free`,subjectId:null}),$(e,t,i,a)}),g?.addEventListener(`submit`,n=>{if(n.preventDefault(),_())return;let r=n.target,o=[...r.querySelectorAll(`[name="item_id"]:checked`)].map(e=>e.value),s=[...r.querySelectorAll(`[name="activity_type"]:checked`)].map(e=>e.value);a.guidedPicker=H(),a.summaryPicker=null,a.active=B({mode:`guided`,subjectId:r.subject_id.value||null,itemIds:o,activityTypes:s}),$(e,t,i,a)}),i.querySelector(`#ses-pause`)?.addEventListener(`click`,()=>{let n=a.active.segments,r=n[n.length-1];r&&!r.end&&(r.end=Date.now()),a.active.status=`paused`,m(a.active),$(e,t,i,a)}),i.querySelector(`#ses-resume`)?.addEventListener(`click`,()=>{f(),l(a.active),m(a.active),$(e,t,i,a)}),i.querySelector(`#ses-kept-going`)?.addEventListener(`click`,()=>{f(),l(a.active,a.active.plan.rest.at),m(a.active),$(e,t,i,a)}),i.querySelector(`#ses-finish`)?.addEventListener(`click`,()=>{let n=a.active.segments,r=n[n.length-1];r&&!r.end&&(r.end=Date.now()),a.active.status=`summary`,a.summaryPicker=null,m(a.active),$(e,t,i,a)}),i.querySelector(`#ses-cancel`)?.addEventListener(`click`,async()=>{await T(`Annullare la sessione in corso?`)&&(a.active=null,a.summaryPicker=null,m(null),$(e,t,i,a))});let v=i.querySelector(`#ses-sum-subject`);v&&v.addEventListener(`change`,()=>{a.active.subjectId=v.value||null,a.active.itemIds=[],a.summaryPicker=null,m(a.active),$(e,t,i,a)}),i.querySelector(`#ses-back-timer`)?.addEventListener(`click`,()=>{l(a.active),a.summaryPicker=null,m(a.active),$(e,t,i,a)}),i.querySelector(`#ses-discard`)?.addEventListener(`click`,async()=>{await T(`Scartare la sessione senza salvarla?`)&&(a.active=null,a.summaryPicker=null,m(null),$(e,t,i,a))});let y=a.active?.status===`summary`?V(a,a.active.subjectId||``):{roots:[],topics:[]},x=a.active?.status===`summary`?Y({pickerEl:i.querySelector(`[data-topic-picker="summary"]`),roots:y.roots,topics:y.topics,picker:a.summaryPicker}):null,S=i.querySelector(`#ses-summary-form`),C=J(S);S?.addEventListener(`change`,e=>{let t=e.target;if(t.name===`item_id`){let e=[...S.querySelectorAll(`[name="item_id"]`)],n=r=>{for(let i of e)i.dataset.parent===r&&(i.checked=t.checked,n(i.value))};n(t.value),x?.syncSelection()}else t.id===`ses-sum-rating`?S.querySelectorAll(`[data-item-rating]`).forEach(e=>{e.dataset.touched||(e.value=t.value)}):t.dataset.itemRating&&(t.dataset.touched=`1`)}),S?.addEventListener(`submit`,async o=>{if(o.preventDefault(),C())return;let s=o.target;s.querySelectorAll(`[type="submit"]`).forEach(e=>e.disabled=!0);let l=s.comprehension_rating.value?Number(s.comprehension_rating.value):null,u=[...s.querySelectorAll(`[name="item_id"]:checked`)].map(e=>{let t=s.querySelector(`[data-item-rating="${e.value}"]`);return{id:e.value,rating:t?.value?Number(t.value):l}}),d=[...s.querySelectorAll(`[name="activity_type"]:checked`)].map(e=>e.value),f={subject_id:s.subject_id.value||null,mode:a.active.mode,status:`completed`,started_at:new Date(a.active.startedAt).toISOString(),ended_at:new Date().toISOString(),duration_minutes:Number(s.duration_minutes.value)||1,activity_types:d,comprehension_rating:l,difficulties:s.difficulties.value.trim()||null,to_review:s.to_review.value.trim()||null,notes:s.notes.value.trim()||null};try{a.active.plannedId?await r(a.active.plannedId,f,u):await b(f,u);let o=[...s.querySelectorAll(`[name="plan_item_id"]:checked`)].map(e=>e.value);await O(a.plan,a.active,o,f.duration_minutes),await re(a.items,u);let l=[...s.querySelectorAll(`[name="done_task_id"]:checked`)].map(e=>e.value);for(let e of l){await c(e,{is_done:!0});let t=(a.tasks||[]).find(t=>t.id===e);for(let e of t?.task_subitems||[])e.is_done||await n(e.id,{is_done:!0})}a.active=null,a.summaryPicker=null,m(null),a.error=``,await R(a),a.plan&&await a.reloadPlan(),$(e,t,i,a)}catch(n){a.error=`Errore salvataggio: `+n.message,$(e,t,i,a)}});let w=I(a.subjects,a.items,a.exams,a.sessions,a.dismissed),E=new Map(w.map(e=>[e.key,e]));i.querySelectorAll(`[data-sug-start]`).forEach(n=>n.addEventListener(`click`,()=>{let r=E.get(n.dataset.sugStart);r&&(a.guidedPicker=H(),a.summaryPicker=null,a.active=B({mode:`guided`,subjectId:r.subjectId,itemIds:r.itemIds,notes:r.title}),$(e,t,i,a))})),i.querySelectorAll(`[data-sug-plan]`).forEach(n=>n.addEventListener(`click`,async()=>{let r=E.get(n.dataset.sugPlan);if(r&&!n.disabled){n.disabled=!0;try{await b({subject_id:r.subjectId,mode:`guided`,status:`planned`,planned_date:F(),notes:r.title},r.itemIds),a.dismissed.add(r.key),await R(a),$(e,t,i,a)}catch(n){a.error=`Errore: `+n.message,$(e,t,i,a)}}})),i.querySelectorAll(`[data-sug-dismiss]`).forEach(n=>n.addEventListener(`click`,()=>{a.dismissed.add(n.dataset.sugDismiss),$(e,t,i,a)})),i.querySelector(`#ses-plan-form`)?.addEventListener(`submit`,async n=>{n.preventDefault();let r=n.target;try{await b({subject_id:r.subject_id.value||null,mode:`guided`,status:`planned`,planned_date:r.planned_date.value||null,planned_start:r.planned_start.value||null,planned_end:r.planned_end.value||null,notes:r.notes.value.trim()||null}),await R(a),$(e,t,i,a)}catch(n){a.error=`Errore: `+n.message,$(e,t,i,a)}});let D=async(n,o,s)=>{if(!n.disabled){n.closest(`.row`)?.querySelectorAll(`button`).forEach(e=>e.disabled=!0);try{await r(o,s),a.error=``,await R(a),$(e,t,i,a)}catch(n){a.error=`Errore: `+n.message,$(e,t,i,a)}}};i.querySelectorAll(`[data-plan-today]`).forEach(e=>e.addEventListener(`click`,()=>D(e,e.dataset.planToday,{planned_date:F()}))),i.querySelectorAll(`[data-plan-cancel]`).forEach(e=>e.addEventListener(`click`,()=>D(e,e.dataset.planCancel,{status:`cancelled`}))),i.querySelectorAll(`[data-plan-start]`).forEach(n=>n.addEventListener(`click`,()=>{let r=a.sessions.find(e=>e.id===n.dataset.planStart);r&&(a.guidedPicker=H(),a.summaryPicker=null,a.active=B({plannedId:r.id,mode:r.mode||`guided`,subjectId:r.subject_id,itemIds:(r.session_items||[]).map(e=>e.program_item_id),notes:r.notes||``}),$(e,t,i,a))})),i.querySelectorAll(`[data-plan-del], [data-arch-del]`).forEach(n=>n.addEventListener(`click`,async()=>{let r=n.dataset.planDel||n.dataset.archDel;if(await T(`Eliminare questa sessione?`))try{await ee(r),await R(a),$(e,t,i,a)}catch(n){a.error=`Errore: `+n.message,$(e,t,i,a)}}))}export{L as renderSessions};