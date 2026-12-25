import{Et as e,J as t,Nt as n,P as r,Pt as i,U as a,Y as o,ft as s,g as c,gt as l,jt as u,mt as d,n as f,nt as p,r as m,t as h,zt as g}from"./index-D9VKaDtE.js";import{c as _,i as v,r as y}from"./calculations-BiiBCiSM.js";import{i as b,o as x,r as S,t as C}from"./confirm-uYp150wT.js";var w=`sm-active-session`,T=[`Studio teorico`,`Riscrittura appunti`,`Revisione`,`Esercizi`,`Dimostrazioni`,`Comprensione`,`Riproduzione`,`Ripasso programmato`];function E(){try{let e=localStorage.getItem(w);return e?JSON.parse(e):null}catch{return null}}function D(e){try{e?localStorage.setItem(w,JSON.stringify(e)):localStorage.removeItem(w)}catch{}}function O(e){D(e),f(e)}function k(e){if(!e||!Array.isArray(e.segments))return 0;let t=Date.now();return e.segments.reduce((e,n)=>e+Math.max(0,(n.end??t)-n.start),0)}function A(e){let t=Math.floor(e/1e3);return[Math.floor(t/3600),Math.floor(t%3600/60),t%60].map(e=>String(e).padStart(2,`0`)).join(`:`)}function j(e){if(!e)return`0 min`;let t=Math.floor(e/60),n=e%60;return t?n?`${t}h ${n}m`:`${t}h`:`${n} min`}function M(e){if(!e)return``;let t=b(e),[n,r,i]=t.split(`-`).map(Number);return!n||!r||!i?t:`${i} ${S[r-1].slice(0,3).toLowerCase()} ${n}`}function N(){let e=new Date;return x(e.getFullYear(),e.getMonth(),e.getDate())}function P(e,t,n,r,i){let a=[],o=new Date,s=new Date(o.getFullYear(),o.getMonth(),o.getDate(),12,0,0),c=new Map(e.map(e=>[e.id,e]));for(let e of n){if(e.status===`passed`)continue;let n=[...e.exam_appointments||[]].filter(e=>e.outcome===`scheduled`).sort((e,t)=>e.exam_date.localeCompare(t.exam_date)).find(e=>new Date(e.exam_date+`T12:00:00`)>=s);if(!n)continue;let r=Math.round((new Date(n.exam_date+`T12:00:00`)-s)/864e5);if(r>21)continue;let o=`exam-${e.id}`;if(i.has(o))continue;let l=e.subject_id?c.get(e.subject_id):null,u=e.subject_id?t.filter(t=>t.subject_id===e.subject_id&&(t.status===`to_consolidate`||t.status===`in_progress`||t.status===`not_started`)).slice(0,3):[];a.push({key:o,title:`Prepara esame: ${e.title}`,reason:r===0?`Appello oggi`:r===1?`Appello domani`:`Appello tra ${r} giorni`,subjectId:l?.id||null,color:l?.color||`#4f8cff`,itemIds:u.map(e=>e.id),itemLabels:u.map(e=>e.title)})}let l=new Set(r.filter(e=>e.status===`completed`).slice(0,5).map(e=>e.subject_id).filter(Boolean));for(let n of e){let e=t.filter(e=>e.subject_id===n.id),r=e.filter(e=>e.status===`to_consolidate`),o=e.filter(e=>e.status===`not_started`),s=`subj-${n.id}`;if(!i.has(s)){if(r.length){let e=r.slice(0,3);a.push({key:s,title:`Consolida ${n.name}`,reason:`${r.length} argomenti da consolidare`,subjectId:n.id,color:n.color,itemIds:e.map(e=>e.id),itemLabels:e.map(e=>e.title)})}else if(o.length&&!l.has(n.id)){let e=o.slice(0,2);a.push({key:s,title:`Riprendi ${n.name}`,reason:`${o.length} argomenti non ancora iniziati`,subjectId:n.id,color:n.color,itemIds:e.map(e=>e.id),itemLabels:e.map(e=>e.title)})}}}return a.slice(0,5)}async function F(e){e.innerHTML=`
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
  `;let t=e.querySelector(`#ses-status`),n=e.querySelector(`#ses-hero-stats`),r=e.querySelector(`#ses-body`);try{let e={subjects:[],items:[],exams:[],sessions:[],tasks:[],dismissed:new Set,active:E(),guidedSubjectId:``,guidedPicker:H(),summaryPicker:null,plannedSubjectId:``,error:``,tickTimer:null};await L(e),R(t,n,e),$(t,n,r,e);let i=async()=>{let i=await h(()=>e.active).catch(()=>void 0);if(i===void 0||!r.isConnected)return;let a=e.active&&!i,o=e.active?.status!==i?.status||e.active?.subjectId!==i?.subjectId||e.active?.startedAt!==i?.startedAt;e.active=i,D(i),(!i||i.status!==`summary`||o)&&(e.summaryPicker=null),a&&await L(e).catch(()=>null),$(t,n,r,e)},a=()=>{r.isConnected?document.visibilityState===`visible`&&i():document.removeEventListener(`visibilitychange`,a)};document.addEventListener(`visibilitychange`,a),await i()}catch(e){t.textContent=`Errore: `+e.message}}async function I(t,n){let r=new Map(t.map(e=>[e.id,e])),i=new Set(t.map(e=>e.parent_id).filter(Boolean)),o=n.filter(e=>r.has(e.id)&&!i.has(e.id)).map(e=>({id:e.id,patch:_(r.get(e.id),e.rating)})).filter(e=>e.patch);if(!o.length)return;let s=await a().catch(()=>({low:1}));for(let{id:t,patch:n}of o)await e(t,n),m.has(n.status)&&await l(t,n.status,s.low).catch(()=>null)}async function L(e){let[n,r,i,a,c]=await Promise.all([o(),t(),p(),s(),d().catch(()=>[])]);e.subjects=n,e.items=r,e.exams=i,e.sessions=a,e.tasks=c,!e.guidedSubjectId&&n.length&&(e.guidedSubjectId=n[0].id),!e.plannedSubjectId&&n.length&&(e.plannedSubjectId=n[0].id)}function R(e,t,n){let r=n.sessions.filter(e=>e.status===`completed`),i=r.reduce((e,t)=>e+(t.duration_minutes||0),0),a=n.sessions.filter(e=>e.status===`planned`).length,o=Date.now()-6048e5,s=r.filter(e=>new Date(e.ended_at||e.started_at||e.created_at).getTime()>=o).reduce((e,t)=>e+(t.duration_minutes||0),0);if(e.textContent=r.length?`Ultimi 7 giorni: ${j(s)} di studio`:`Nessuna sessione svolta finora`,t){let e=n.active?.status===`running`?`In corso`:n.active?.status===`paused`?`In pausa`:n.active?.status===`summary`?`Riepilogo`:`Pronto`;t.innerHTML=`
      <span><strong>${r.length}</strong> svolte</span>
      <span><strong>${j(i)}</strong> totali</span>
      <span><strong>${a}</strong> programmate</span>
      <span><strong>${e}</strong> timer</span>
    `,t.hidden=!1}}function z({plannedId:e=null,mode:t=`guided`,subjectId:n=null,itemIds:r=[],activityTypes:i=[],notes:a=``}){let o=Date.now(),s={plannedId:e,mode:t,subjectId:n,itemIds:r,activityTypes:i,notes:a,startedAt:o,segments:[{start:o,end:null}],status:`running`};return O(s),s}function B(e,t){let n=y(e.items.filter(e=>e.subject_id===t));return{roots:n,topics:v(n)}}function V(e,t){return B(e,t).topics}function H(e=!1){return{open:e,query:``,collapsed:new Set}}function U(e){return String(e||``).toLowerCase().normalize(`NFD`).replace(/[\u0300-\u036f]/g,``).trim()}function W(e,t){return e>0?`${e} scelt${e===1?`o`:`i`} su ${t}`:`${t} argoment${t===1?`o`:`i`}`}function G(e,t,n){let r=new Set,i=(e,a,o)=>{let s=!1;for(let c of e){let e=!t||U(c.title).includes(t);if(t){let t=i(c.children,!1,o||e);(o||e||t)&&(r.add(c.id),s=!0)}else a||r.add(c.id),i(c.children,a||n.has(c.id),!1)}return s};return i(e,!1,!1),r}function K(e){return e.map(e=>`
      <span class="ses-picked-tag">
        <span>${g(e.title)}</span>
        <button type="button" class="ses-picked-x" data-topic-remove="${g(e.id)}" aria-label="Togli ${g(e.title)}">×</button>
      </span>`).join(``)}function q({idPrefix:e,roots:t,topics:n,selectedIds:r,subjectColor:i,picker:a,showRatings:o,hint:s}){if(!n.length)return``;let c=new Set(r||[]),l=n.filter(({item:e})=>c.has(e.id)).map(({item:e})=>e),u=n.filter(({item:e})=>e.children.length>0).map(({item:e})=>e.id),d=u.length>0,f=U(a.query),p=G(t,f,a.collapsed),m=d&&u.every(e=>a.collapsed.has(e));return`
    <div class="ses-picker" data-topic-picker="${e}" style="--c:${g(i||`var(--home-accent)`)}">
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
        ${s?`<span class="muted ses-picker-hint">${g(s)}</span>`:``}
        <div class="ses-picker-tools">
          <input type="search" class="ses-picker-search" data-picker-search placeholder="Cerca argomento…" aria-label="Cerca argomento" value="${g(a.query)}" />
          <div class="ses-picker-actions">
            ${d?`<button type="button" class="ghost ses-picker-action" data-picker-collapse-all ${f?`disabled`:``}>${m?`Espandi tutto`:`Comprimi tutto`}</button>`:``}
            <button type="button" class="ghost ses-picker-action" data-picker-clear ${l.length?``:`disabled`}>Togli tutte le spunte</button>
          </div>
        </div>
        <div class="ses-topics" data-picker-list>
          ${n.map(({item:e,depth:t})=>{let n=e.children.length>0,r=!f&&n&&a.collapsed.has(e.id),i=!p.has(e.id),s=c.has(e.id);return`
                <div class="ses-topic-row${n?` is-group`:``}" style="--depth:${t}" data-topic-row="${g(e.id)}" ${i?`hidden`:``}>
                  ${d?n?`<button type="button" class="ghost ses-topic-toggle" data-topic-toggle="${g(e.id)}" aria-expanded="${!r}" aria-label="${r?`Apri`:`Chiudi`} ${g(e.title)}" ${f?`disabled`:``}>${r?`▸`:`▾`}</button>`:`<span class="ses-topic-spacer" aria-hidden="true"></span>`:``}
                  <label class="ses-topic${n?` ses-topic-group`:``}">
                    <input type="checkbox" name="item_id" value="${g(e.id)}" ${o?`data-parent="${g(e.parent_id||``)}"`:``} ${s?`checked`:``} />
                    <span>${g(e.title)}</span>
                    ${o&&!n?`<select class="ses-chip-rate" data-item-rating="${g(e.id)}" aria-label="Voto per ${g(e.title)}">
                             <option value="">—</option>
                             ${[1,2,3,4,5].map(e=>`<option value="${e}">${e}</option>`).join(``)}
                           </select>`:``}
                  </label>
                </div>
              `}).join(``)}
        </div>
        <p class="muted ses-picker-empty" data-picker-empty ${p.size?`hidden`:``}>Nessun argomento trovato.</p>
      </div>
    </div>
  `}function J(e){if(!e)return()=>!1;let t=!1;return e.addEventListener(`pointerdown`,e=>{t=!!e.target.closest(`[type="submit"]`)}),e.addEventListener(`focusin`,e=>{e.target.matches(`[data-picker-search]`)&&(t=!1)}),e.addEventListener(`input`,e=>{e.target.matches(`[data-picker-search]`)&&(t=!1)}),()=>{let e=!!document.activeElement?.matches(`[data-picker-search]`)&&!t;return t=!1,e}}function Y({pickerEl:e,roots:t,topics:n,picker:r}){if(!e)return null;let i=e.querySelector(`[data-picker-toggle]`),a=e.querySelector(`[data-picker-count]`),o=e.querySelector(`[data-picker-tags]`),s=e.querySelector(`[data-picker-panel]`),c=e.querySelector(`[data-picker-search]`),l=e.querySelector(`[data-picker-collapse-all]`),u=e.querySelector(`[data-picker-clear]`),d=e.querySelector(`[data-picker-empty]`),f=new Map([...e.querySelectorAll(`[data-topic-row]`)].map(e=>[e.dataset.topicRow,e])),p=new Map([...e.querySelectorAll(`[data-topic-toggle]`)].map(e=>[e.dataset.topicToggle,e])),m=[...e.querySelectorAll(`input[name="item_id"]`)],h=new Map(n.map(({item:e})=>[e.id,e])),g=n.filter(({item:e})=>e.children.length>0).map(({item:e})=>e.id),_=()=>{let e=m.filter(e=>e.checked).map(e=>h.get(e.value)).filter(Boolean);a.textContent=W(e.length,n.length),a.classList.toggle(`has-selection`,e.length>0),o.innerHTML=K(e),o.hidden=e.length===0,u.disabled=e.length===0},v=()=>{let e=U(r.query),n=G(t,e,r.collapsed);for(let[e,t]of f)t.hidden=!n.has(e);for(let[t,n]of p){let i=!e&&r.collapsed.has(t),a=h.get(t)?.title||``;n.textContent=i?`▸`:`▾`,n.setAttribute(`aria-expanded`,String(!i)),n.setAttribute(`aria-label`,`${i?`Apri`:`Chiudi`} ${a}`),n.disabled=!!e}if(l){let t=g.length>0&&g.every(e=>r.collapsed.has(e));l.textContent=t?`Espandi tutto`:`Comprimi tutto`,l.disabled=!!e}d.hidden=n.size>0};i.addEventListener(`click`,()=>{r.open=!r.open,s.hidden=!r.open,i.textContent=r.open?`Chiudi ▴`:`Scegli ▾`,i.setAttribute(`aria-expanded`,String(r.open))});let y=e=>{(e.key===`Enter`||e.code===`Enter`||e.code===`NumpadEnter`||e.keyCode===13||e.which===13)&&(e.preventDefault(),e.stopPropagation())};return c.addEventListener(`keydown`,y),c.addEventListener(`keypress`,y),c.addEventListener(`input`,()=>{r.query=c.value,v()}),e.addEventListener(`click`,e=>{let t=e.target.closest(`[data-topic-remove]`);if(t){let e=m.find(e=>e.value===t.dataset.topicRemove);e&&e.checked&&(e.checked=!1,e.dispatchEvent(new Event(`change`,{bubbles:!0})));return}let n=e.target.closest(`[data-topic-toggle]`);if(n&&!U(r.query)){let e=n.dataset.topicToggle;r.collapsed.has(e)?r.collapsed.delete(e):r.collapsed.add(e),v()}}),l?.addEventListener(`click`,()=>{U(r.query)||(g.length>0&&g.every(e=>r.collapsed.has(e))?r.collapsed.clear():g.forEach(e=>r.collapsed.add(e)),v())}),u.addEventListener(`click`,()=>{for(let e of m)e.checked=!1;_()}),{syncSelection:_}}function X(e){let t=e.active;if(!t){let t=[`<option value="">Nessuna materia (generica)</option>`,...e.subjects.map(t=>`<option value="${t.id}" ${t.id===e.guidedSubjectId?`selected`:``}>${g(t.name)}</option>`)].join(``),n=e.subjects.find(t=>t.id===e.guidedSubjectId),{roots:r,topics:i}=B(e,e.guidedSubjectId);return`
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
                  <input type="checkbox" name="activity_type" value="${g(e)}" />
                  <span>${g(e)}</span>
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
          ${n?`<span class="ses-subj-pill"><span class="dot" style="background:${g(n.color)}"></span>${g(n.name)}</span>`:``}
        </div>
        <div class="ses-clock" id="ses-clock">${A(k(t))}</div>
        ${i.length?`<p class="muted ses-active-topics">${i.map(e=>g(e)).join(` · `)}</p>`:``}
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
            ${e.subjects.map(e=>`<option value="${e.id}" ${e.id===i?`selected`:``}>${g(e.name)}</option>`).join(``)}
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
                <input type="checkbox" name="activity_type" value="${g(e)}" ${(t.activityTypes||[]).includes(e)?`checked`:``} />
                <span>${g(e)}</span>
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
                      <span>${g(e.title)}</span>
                    </label>
                  `).join(``)}
                </div>
              </div>
            `:``})()}

        <input type="text" name="difficulties" placeholder="Difficoltà incontrate (facoltativo)" />
        <input type="text" name="to_review" placeholder="Concetti da rivedere (facoltativo)" />
        <textarea name="notes" rows="2" placeholder="Annotazioni sulla sessione (facoltativo)">${g(t.notes||``)}</textarea>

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
          <div class="ses-item" style="--c:${g(e.color)}">
            <div class="ses-item-main">
              <strong>${g(e.title)}</strong>
              <span class="muted">${g(e.reason)}${e.itemLabels.length?` · ${e.itemLabels.map(g).join(`, `)}`:``}</span>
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
  `:``}function Q(e,t,n){let r=e.subjects?.color||`#4f8cff`,i=(e.session_items||[]).map(e=>e.program_items?.title).filter(Boolean),a=[e.planned_start?e.planned_start.slice(0,5):``,e.planned_end?`–${e.planned_end.slice(0,5)}`:``].filter(Boolean).join(` `),o=n?a:[e.planned_date?M(e.planned_date):`Da datare`,a].filter(Boolean).join(` `),s=[o?g(o):``,i.map(g).join(`, `)].filter(Boolean).join(` · `);return`
    <div class="ses-item" style="--c:${g(r)}">
      <div class="ses-item-main">
        <div class="ses-item-top">
          <strong>${g(e.subjects?.name||`Sessione di studio`)}</strong>
          ${n?`<span class="badge badge-late">Scaduta il ${g(M(e.planned_date))}</span>`:``}
        </div>
        ${s?`<span class="muted">${s}</span>`:``}
        ${e.notes?`<small class="muted">${g(e.notes)}</small>`:``}
      </div>
      <div class="row">
        ${n?`<button type="button" class="ghost" data-plan-today="${e.id}">Sposta a oggi</button>
               <button type="button" class="ghost" data-plan-cancel="${e.id}">Annulla</button>`:``}
        <button type="button" class="bento-primary-btn" data-plan-start="${e.id}" ${t.active?`disabled`:``}>Avvia</button>
        <button type="button" class="ghost" data-plan-del="${e.id}" aria-label="Elimina">✕</button>
      </div>
    </div>
  `}function ee(e){let t=N(),n=e.sessions.filter(e=>e.status===`planned`).sort((e,t)=>(e.planned_date||`9`).localeCompare(t.planned_date||`9`)),r=n.filter(e=>e.planned_date&&e.planned_date<t),i=n.filter(e=>!e.planned_date||e.planned_date>=t),a=[`<option value="">Materia (facoltativa)</option>`,...e.subjects.map(t=>`<option value="${t.id}" ${t.id===e.plannedSubjectId?`selected`:``}>${g(t.name)}</option>`)].join(``);return`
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
                    <details class="ses-arch" style="--c:${g(t)}">
                      <summary>
                        <span class="dot" style="background:${g(t)}"></span>
                        <strong>${g(e.subjects?.name||`Sessione libera`)}</strong>
                        <span class="muted">${g(r)}</span>
                        <span class="badge">${j(e.duration_minutes)}</span>
                        ${e.comprehension_rating?`<span class="badge">${e.comprehension_rating}/5</span>`:``}
                      </summary>
                      <div class="ses-arch-body">
                        ${n.length?`<p><strong>Argomenti:</strong> ${n.map(g).join(`, `)}</p>`:``}
                        ${e.activity_types?.length?`<p><strong>Attività:</strong> ${e.activity_types.map(g).join(`, `)}</p>`:``}
                        ${e.difficulties?`<p><strong>Difficoltà:</strong> ${g(e.difficulties)}</p>`:``}
                        ${e.to_review?`<p><strong>Da rivedere:</strong> ${g(e.to_review)}</p>`:``}
                        ${e.notes?`<p><strong>Note:</strong> ${g(e.notes)}</p>`:``}
                        <button type="button" class="ghost day-mini-btn" data-arch-del="${e.id}">Elimina dallo storico</button>
                      </div>
                    </details>
                  `}).join(``)}
            </div>`:`<p class="muted st-empty">Nessuna sessione completata registrata.</p>`}
    </section>
  `}function $(e,t,a,o){o.tickTimer&&=(clearInterval(o.tickTimer),null),R(e,t,o);let s=Z(o);a.innerHTML=`
    ${o.error?`<p class="muted tt-err">${g(o.error)}</p>`:``}
    <div class="ses-main-split">
      <div class="bento-col ses-col-left">
        ${X(o)}
        ${s}
      </div>
      <div class="bento-col ses-col-right">
        ${ee(o)}
      </div>
    </div>
    ${te(o)}
  `,o.active?.status===`running`&&(o.tickTimer=setInterval(()=>{if(!a.isConnected){clearInterval(o.tickTimer),o.tickTimer=null;return}let e=a.querySelector(`#ses-clock`);e&&(e.textContent=A(k(o.active)))},500));let l=a.querySelector(`#ses-guided-subject`);l&&l.addEventListener(`change`,()=>{o.guidedSubjectId=l.value,o.guidedPicker=H(),$(e,t,a,o)});let d=B(o,o.guidedSubjectId),f=Y({pickerEl:a.querySelector(`[data-topic-picker="guided"]`),roots:d.roots,topics:d.topics,picker:o.guidedPicker}),p=a.querySelector(`#ses-guided-form`),m=J(p);p?.addEventListener(`change`,e=>{e.target.name===`item_id`&&f?.syncSelection()}),a.querySelector(`#ses-start-free`)?.addEventListener(`click`,()=>{o.guidedPicker=H(),o.summaryPicker=null,o.active=z({mode:`free`,subjectId:null}),$(e,t,a,o)}),p?.addEventListener(`submit`,n=>{if(n.preventDefault(),m())return;let r=n.target,i=[...r.querySelectorAll(`[name="item_id"]:checked`)].map(e=>e.value),s=[...r.querySelectorAll(`[name="activity_type"]:checked`)].map(e=>e.value);o.guidedPicker=H(),o.summaryPicker=null,o.active=z({mode:`guided`,subjectId:r.subject_id.value||null,itemIds:i,activityTypes:s}),$(e,t,a,o)}),a.querySelector(`#ses-pause`)?.addEventListener(`click`,()=>{let n=o.active.segments,r=n[n.length-1];r&&!r.end&&(r.end=Date.now()),o.active.status=`paused`,O(o.active),$(e,t,a,o)}),a.querySelector(`#ses-resume`)?.addEventListener(`click`,()=>{o.active.segments.push({start:Date.now(),end:null}),o.active.status=`running`,O(o.active),$(e,t,a,o)}),a.querySelector(`#ses-finish`)?.addEventListener(`click`,()=>{let n=o.active.segments,r=n[n.length-1];r&&!r.end&&(r.end=Date.now()),o.active.status=`summary`,o.summaryPicker=null,O(o.active),$(e,t,a,o)}),a.querySelector(`#ses-cancel`)?.addEventListener(`click`,async()=>{await C(`Annullare la sessione in corso?`)&&(o.active=null,o.summaryPicker=null,O(null),$(e,t,a,o))});let h=a.querySelector(`#ses-sum-subject`);h&&h.addEventListener(`change`,()=>{o.active.subjectId=h.value||null,o.active.itemIds=[],o.summaryPicker=null,O(o.active),$(e,t,a,o)}),a.querySelector(`#ses-back-timer`)?.addEventListener(`click`,()=>{o.active.segments.push({start:Date.now(),end:null}),o.active.status=`running`,o.summaryPicker=null,O(o.active),$(e,t,a,o)}),a.querySelector(`#ses-discard`)?.addEventListener(`click`,async()=>{await C(`Scartare la sessione senza salvarla?`)&&(o.active=null,o.summaryPicker=null,O(null),$(e,t,a,o))});let _=o.active?.status===`summary`?B(o,o.active.subjectId||``):{roots:[],topics:[]},v=o.active?.status===`summary`?Y({pickerEl:a.querySelector(`[data-topic-picker="summary"]`),roots:_.roots,topics:_.topics,picker:o.summaryPicker}):null,y=a.querySelector(`#ses-summary-form`),b=J(y);y?.addEventListener(`change`,e=>{let t=e.target;if(t.name===`item_id`){let e=[...y.querySelectorAll(`[name="item_id"]`)],n=r=>{for(let i of e)i.dataset.parent===r&&(i.checked=t.checked,n(i.value))};n(t.value),v?.syncSelection()}else t.id===`ses-sum-rating`?y.querySelectorAll(`[data-item-rating]`).forEach(e=>{e.dataset.touched||(e.value=t.value)}):t.dataset.itemRating&&(t.dataset.touched=`1`)}),y?.addEventListener(`submit`,async r=>{if(r.preventDefault(),b())return;let s=r.target;s.querySelectorAll(`[type="submit"]`).forEach(e=>e.disabled=!0);let l=s.comprehension_rating.value?Number(s.comprehension_rating.value):null,d=[...s.querySelectorAll(`[name="item_id"]:checked`)].map(e=>{let t=s.querySelector(`[data-item-rating="${e.value}"]`);return{id:e.value,rating:t?.value?Number(t.value):l}}),f=[...s.querySelectorAll(`[name="activity_type"]:checked`)].map(e=>e.value),p={subject_id:s.subject_id.value||null,mode:o.active.mode,status:`completed`,started_at:new Date(o.active.startedAt).toISOString(),ended_at:new Date().toISOString(),duration_minutes:Number(s.duration_minutes.value)||1,activity_types:f,comprehension_rating:l,difficulties:s.difficulties.value.trim()||null,to_review:s.to_review.value.trim()||null,notes:s.notes.value.trim()||null};try{o.active.plannedId?await u(o.active.plannedId,p,d):await c(p,d),await I(o.items,d);let r=[...s.querySelectorAll(`[name="done_task_id"]:checked`)].map(e=>e.value);for(let e of r){await n(e,{is_done:!0});let t=(o.tasks||[]).find(t=>t.id===e);for(let e of t?.task_subitems||[])e.is_done||await i(e.id,{is_done:!0})}o.active=null,o.summaryPicker=null,O(null),o.error=``,await L(o),$(e,t,a,o)}catch(n){o.error=`Errore salvataggio: `+n.message,$(e,t,a,o)}});let x=P(o.subjects,o.items,o.exams,o.sessions,o.dismissed),S=new Map(x.map(e=>[e.key,e]));a.querySelectorAll(`[data-sug-start]`).forEach(n=>n.addEventListener(`click`,()=>{let r=S.get(n.dataset.sugStart);r&&(o.guidedPicker=H(),o.summaryPicker=null,o.active=z({mode:`guided`,subjectId:r.subjectId,itemIds:r.itemIds,notes:r.title}),$(e,t,a,o))})),a.querySelectorAll(`[data-sug-plan]`).forEach(n=>n.addEventListener(`click`,async()=>{let r=S.get(n.dataset.sugPlan);if(r&&!n.disabled){n.disabled=!0;try{await c({subject_id:r.subjectId,mode:`guided`,status:`planned`,planned_date:N(),notes:r.title},r.itemIds),o.dismissed.add(r.key),await L(o),$(e,t,a,o)}catch(n){o.error=`Errore: `+n.message,$(e,t,a,o)}}})),a.querySelectorAll(`[data-sug-dismiss]`).forEach(n=>n.addEventListener(`click`,()=>{o.dismissed.add(n.dataset.sugDismiss),$(e,t,a,o)})),a.querySelector(`#ses-plan-form`)?.addEventListener(`submit`,async n=>{n.preventDefault();let r=n.target;try{await c({subject_id:r.subject_id.value||null,mode:`guided`,status:`planned`,planned_date:r.planned_date.value||null,planned_start:r.planned_start.value||null,planned_end:r.planned_end.value||null,notes:r.notes.value.trim()||null}),await L(o),$(e,t,a,o)}catch(n){o.error=`Errore: `+n.message,$(e,t,a,o)}});let w=async(n,r,i)=>{if(!n.disabled){n.closest(`.row`)?.querySelectorAll(`button`).forEach(e=>e.disabled=!0);try{await u(r,i),o.error=``,await L(o),$(e,t,a,o)}catch(n){o.error=`Errore: `+n.message,$(e,t,a,o)}}};a.querySelectorAll(`[data-plan-today]`).forEach(e=>e.addEventListener(`click`,()=>w(e,e.dataset.planToday,{planned_date:N()}))),a.querySelectorAll(`[data-plan-cancel]`).forEach(e=>e.addEventListener(`click`,()=>w(e,e.dataset.planCancel,{status:`cancelled`}))),a.querySelectorAll(`[data-plan-start]`).forEach(n=>n.addEventListener(`click`,()=>{let r=o.sessions.find(e=>e.id===n.dataset.planStart);r&&(o.guidedPicker=H(),o.summaryPicker=null,o.active=z({plannedId:r.id,mode:r.mode||`guided`,subjectId:r.subject_id,itemIds:(r.session_items||[]).map(e=>e.program_item_id),notes:r.notes||``}),$(e,t,a,o))})),a.querySelectorAll(`[data-plan-del], [data-arch-del]`).forEach(n=>n.addEventListener(`click`,async()=>{let i=n.dataset.planDel||n.dataset.archDel;if(await C(`Eliminare questa sessione?`))try{await r(i),await L(o),$(e,t,a,o)}catch(n){o.error=`Errore: `+n.message,$(e,t,a,o)}}))}export{F as renderSessions};