import{$t as e,At as t,C as n,Ct as r,Gt as i,Mt as a,Ot as o,Pt as s,W as c,a as l,c as u,cn as d,ct as f,gt as p,i as m,jt as h,l as g,lt as _,n as v,nn as y,o as b,pt as x,r as S,rt as C,s as w,t as T,tn as ee,tt as E,u as te,ut as ne,xt as re}from"./index-DPqLTEfg.js";import{c as ie,i as ae,r as oe}from"./calculations-BiiBCiSM.js";import{i as se,o as ce,r as le,t as D}from"./confirm-DoTiNOz6.js";import{f as ue}from"./daily-VoIvH0LI.js";import{n as de,p as fe}from"./plan-BK6ltDbe.js";import{r as pe,t as O}from"./format-CkCJLQar.js";import{d as k,f as me,i as he,l as ge,n as _e,p as ve,t as ye}from"./state-0BgybOAY.js";var be={teoria:`Studio teorico`,esercizi:`Esercizi`,codice:`Esercizi`,quesiti:`Esercizi`,domande:`Riproduzione`,simulazione:`Esercizi`,correzione:`Revisione`,ripasso:`Ripasso programmato`,finale:`Ripasso programmato`},xe=5;async function Se({exams:e,subjects:t,items:n}){let i=ue();if(!fe(e,i).length)return null;let[o,s,c,l,u,d]=await Promise.all([re(),E(i),ne(),a(),h(),x()]);if(!o.length)return null;let f=await r([...new Set(o.map(e=>e.subject_id))]);return he({today:i,notes:o,exams:e,subjects:new Map(t.map(e=>[e.id,e])),schedule:pe({blocks:c,plan:l,days:u,events:d}),items:n,programNotes:f,planDay:s})}function A(e){if(!e?.planDay)return[];let t=[],n=(e,t)=>e.type===t.type&&e.subject_id===t.subject_id&&e.note_ids.join()===t.note_ids.join(),r=e.planDay.items,i=(n,r,i)=>{let a={id:n.id,start:r?null:n.start,min:n.end-n.start,pause:i};t.push({key:n.id,extra:r,title:me(e.notes,n),subjectId:n.subject_id,type:n.type,items:[n],stretches:[a]})};r.forEach((e,a)=>{if(e.done)return;let o=Math.max(0,(r[a+1]?.start??e.end)-e.end),s=r[a-1];if(s&&!s.done&&n(s,e)){let n=t.at(-1);n.items.push(e),n.stretches.push({id:e.id,start:e.start,min:e.end-e.start,pause:o})}else i(e,!1,o)});for(let t of e.planDay.extras||[])t.done||i(t,!0,0);return t}function Ce(e,{type:t,items:n}){if(t!==`teoria`)return[];let r=e.notes.find(e=>e.id===n[0].note_ids[0]),i=new Set(n.flatMap(e=>e.topics||[]).map(e=>e.title));return(r?.program||[]).filter(e=>i.has(e.title)).map(e=>e.id)}function we(e,t){return{mode:`guided`,subjectId:t.subjectId,itemIds:Ce(e,t),activityTypes:[be[t.type]].filter(Boolean),notes:`Piano: ${t.title}`,plan:{day:e.today,title:t.title,stretches:t.stretches,passed:0,rest:null}}}function Te({stretches:e}){return e.flatMap(({min:t,pause:n},r)=>{let i=r===e.length-1;return n?n>30?[O(t),i?`poi stacchi`:`stacco`]:[O(t),`${i?`poi `:``}pausa di ${n} min`]:[O(t)]}).join(`, `)}function j(e,t){if(!e?.planDay?.items.length)return``;let n=A(e);if(!n.length)return`<p class="muted ses-plan-done">Per oggi nel Piano hai fatto tutto.</p>`;let r=n.find(e=>e.key===t)||n[0],i=t=>{let n=t.type===`finale`||t.type===`ripasso`?``:` · ${de[t.type]}`,i=t.extra?``:`${k(t.items[0].start)} · `,a=e.subjects.get(t.subjectId)?.name||`Materia`;return`<option value="${d(t.key)}" ${t===r?`selected`:``}>${d(`${i}${t.title}${n} · ${a} · ${O(ve(t.items))}`)}</option>`},a=n.filter(e=>e.extra);return`
    <div class="ses-plan-start" style="--c:${d(e.subjects.get(r.subjectId)?.color||`var(--home-accent)`)}">
      <h3>Segui il Piano</h3>
      <select id="ses-plan-pick" aria-label="Voce del Piano di oggi">
        ${n.filter(e=>!e.extra).map(i).join(``)}
        ${a.length?`<optgroup label="In più, per arrivare al 100%">${a.map(i).join(``)}</optgroup>`:``}
      </select>
      <p class="muted">${Te(r)}${r.stretches.some(e=>e.pause)?`. Le pause partono da sole.`:`, senza pause.`}</p>
      <button type="button" class="bento-primary-btn" id="ses-plan-go">Avvia dal Piano</button>
    </div>
    <h3 class="ses-plan-or">Oppure scegli tu</h3>`}function M(e){let t=e?.plan;if(!t)return``;let{rest:n}=t,r=t.passed>=t.stretches.length;if(e.status===`paused`&&n){let e=n.until?Math.ceil((n.until-Date.now())/1e3):null,t=e===null?`Per ora hai finito: stacca un po’`:e>0?`Pausa: ancora ${Math.floor(e/60)}:${String(e%60).padStart(2,`0`)}`:`Pausa finita: quando vuoi, riprendi`;return r?`Voce del Piano finita. ${t}`:t}let i=Math.floor(S(e)/6e4),a=u(t),o=t.stretches.findIndex((e,n)=>n>=t.passed&&e.pause>0);return i>=a.at(-1)?`Tempo previsto dal Piano finito: puoi terminare o andare avanti`:o>=0?`Pausa fra ${O(Math.max(1,a[o]-i))}`:`Fine prevista fra ${O(Math.max(1,a.at(-1)-i))}`}var Ee=(e,t)=>[...e?.planDay?.items||[],...e?.planDay?.extras||[]].find(e=>e.id===t);function N(e,t){let n=(e.plan?.stretches||[]).map((t,n)=>({...t,end:u(e.plan)[n]})).filter(n=>e.plan.day===t?.today&&Ee(t,n.id)?.done===!1);if(!n.length)return``;let r=S(e)/6e4,i=t=>n.length===1?e.plan.title:`${k(t.start)}–${k(t.start+t.min)}`;return`
    <div class="ses-checklist">
      <span class="muted">Segna fatto nel Piano${n.length>1?` (${d(e.plan.title)})`:``}:</span>
      <div class="ses-chips">
        ${n.map(e=>`
          <label class="ses-chip">
            <input type="checkbox" name="plan_item_id" value="${d(e.id)}" ${r>=e.end-xe?`checked`:``} />
            <span>${d(i(e))}</span>
          </label>`).join(``)}
      </div>
      <small class="muted">I minuti di questa sessione regolano le durate delle prossime voci.</small>
    </div>`}async function De(e,t,n,r){if(e&&t.plan?.day===e.today){for(let t of n)await ge(e,t,!0);await ye(e,t.plan.stretches.map(e=>e.id),r),n.length&&_e(e)}}var Oe=[`Studio teorico`,`Riscrittura appunti`,`Revisione`,`Esercizi`,`Dimostrazioni`,`Comprensione`,`Riproduzione`,`Ripasso programmato`];function P(e){let t=Math.floor(e/1e3);return[Math.floor(t/3600),Math.floor(t%3600/60),t%60].map(e=>String(e).padStart(2,`0`)).join(`:`)}function F(e){if(!e)return`0 min`;let t=Math.floor(e/60),n=e%60;return t?n?`${t}h ${n}m`:`${t}h`:`${n} min`}function I(e){if(!e)return``;let t=se(e),[n,r,i]=t.split(`-`).map(Number);return!n||!r||!i?t:`${i} ${le[r-1].slice(0,3).toLowerCase()} ${n}`}function L(){let e=new Date;return ce(e.getFullYear(),e.getMonth(),e.getDate())}function R(e,t,n,r,i){let a=[],o=new Date,s=new Date(o.getFullYear(),o.getMonth(),o.getDate(),12,0,0),c=new Map(e.map(e=>[e.id,e]));for(let e of n){if(e.status===`passed`)continue;let n=[...e.exam_appointments||[]].filter(e=>e.outcome===`scheduled`).sort((e,t)=>e.exam_date.localeCompare(t.exam_date)).find(e=>new Date(e.exam_date+`T12:00:00`)>=s);if(!n)continue;let r=Math.round((new Date(n.exam_date+`T12:00:00`)-s)/864e5);if(r>21)continue;let o=`exam-${e.id}`;if(i.has(o))continue;let l=e.subject_id?c.get(e.subject_id):null,u=e.subject_id?t.filter(t=>t.subject_id===e.subject_id&&(t.status===`to_consolidate`||t.status===`in_progress`||t.status===`not_started`)).slice(0,3):[];a.push({key:o,title:`Prepara esame: ${e.title}`,reason:r===0?`Appello oggi`:r===1?`Appello domani`:`Appello tra ${r} giorni`,subjectId:l?.id||null,color:l?.color||`#4f8cff`,itemIds:u.map(e=>e.id),itemLabels:u.map(e=>e.title)})}let l=new Set(r.filter(e=>e.status===`completed`).slice(0,5).map(e=>e.subject_id).filter(Boolean));for(let n of e){let e=t.filter(e=>e.subject_id===n.id),r=e.filter(e=>e.status===`to_consolidate`),o=e.filter(e=>e.status===`not_started`),s=`subj-${n.id}`;if(!i.has(s)){if(r.length){let e=r.slice(0,3);a.push({key:s,title:`Consolida ${n.name}`,reason:`${r.length} argomenti da consolidare`,subjectId:n.id,color:n.color,itemIds:e.map(e=>e.id),itemLabels:e.map(e=>e.title)})}else if(o.length&&!l.has(n.id)){let e=o.slice(0,2);a.push({key:s,title:`Riprendi ${n.name}`,reason:`${o.length} argomenti non ancora iniziati`,subjectId:n.id,color:n.color,itemIds:e.map(e=>e.id),itemLabels:e.map(e=>e.title)})}}}return a.slice(0,5)}async function ke(e){e.innerHTML=`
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
  `;let t=e.querySelector(`#ses-status`),n=e.querySelector(`#ses-hero-stats`),r=e.querySelector(`#ses-body`);try{let e={subjects:[],items:[],exams:[],sessions:[],tasks:[],dismissed:new Set,active:m(),plan:null,planPick:``,guidedSubjectId:``,guidedPicker:U(),summaryPicker:null,plannedSubjectId:``,error:``,tickTimer:null};await z(e),B(t,n,e),$(t,n,r,e);let i=async()=>{e.plan=await Se(e).catch(e=>(console.warn(`Piano non caricato in Sessioni:`,e.message),null))};e.reloadPlan=i;let a=async a=>{let o=e.active&&!a,s=e.active?.status!==a?.status||e.active?.subjectId!==a?.subjectId||e.active?.startedAt!==a?.startedAt;e.active=a,w(a),(!a||a.status!==`summary`||s)&&(e.summaryPicker=null),o&&(await z(e).catch(()=>null),e.plan&&await i()),$(t,n,r,e)},o=async()=>{let t=await g(()=>e.active).catch(()=>void 0);t!==void 0&&r.isConnected&&await a(t)},s=()=>{r.isConnected?e.active?.status!==`summary`&&a(m()):window.removeEventListener(T,s)};window.addEventListener(T,s);let c=()=>{r.isConnected?document.visibilityState===`visible`&&o():document.removeEventListener(`visibilitychange`,c)};document.addEventListener(`visibilitychange`,c),await o(),await i(),e.plan&&r.isConnected&&Q(t,n,r,e)}catch(e){t.textContent=`Errore: `+e.message}}async function Ae(e,t){let n=new Map(e.map(e=>[e.id,e])),r=new Set(e.map(e=>e.parent_id).filter(Boolean)),a=t.filter(e=>n.has(e.id)&&!r.has(e.id)).map(e=>({id:e.id,patch:ie(n.get(e.id),e.rating)})).filter(e=>e.patch);if(!a.length)return;let o=await C().catch(()=>({low:1}));for(let{id:e,patch:t}of a)await i(e,t),te.has(t.status)&&await s(e,t.status,o.low).catch(()=>null)}async function z(e){let[n,r,i,a,s]=await Promise.all([_(),f(),p(),o(),t().catch(()=>[])]);e.subjects=n,e.items=r,e.exams=i,e.sessions=a,e.tasks=s,!e.guidedSubjectId&&n.length&&(e.guidedSubjectId=n[0].id),!e.plannedSubjectId&&n.length&&(e.plannedSubjectId=n[0].id)}function B(e,t,n){let r=n.sessions.filter(e=>e.status===`completed`),i=r.reduce((e,t)=>e+(t.duration_minutes||0),0),a=n.sessions.filter(e=>e.status===`planned`).length,o=Date.now()-6048e5,s=r.filter(e=>new Date(e.ended_at||e.started_at||e.created_at).getTime()>=o).reduce((e,t)=>e+(t.duration_minutes||0),0);if(e.textContent=r.length?`Ultimi 7 giorni: ${F(s)} di studio`:`Nessuna sessione svolta finora`,t){let e=n.active?.status===`running`?`In corso`:n.active?.status===`paused`?`In pausa`:n.active?.status===`summary`?`Riepilogo`:`Pronto`;t.innerHTML=`
      <span><strong>${r.length}</strong> svolte</span>
      <span><strong>${F(i)}</strong> totali</span>
      <span><strong>${a}</strong> programmate</span>
      <span><strong>${e}</strong> timer</span>
    `,t.hidden=!1}}function V({plannedId:e=null,mode:t=`guided`,subjectId:n=null,itemIds:r=[],activityTypes:i=[],notes:a=``,plan:o=null}){let s=Date.now(),c={plannedId:e,mode:t,subjectId:n,itemIds:r,activityTypes:i,notes:a,startedAt:s,segments:[{start:s,end:null}],status:`running`,...o?{plan:o}:{}};return b(c),c}function H(e,t){let n=oe(e.items.filter(e=>e.subject_id===t));return{roots:n,topics:ae(n)}}function je(e,t){return H(e,t).topics}function U(e=!1){return{open:e,query:``,collapsed:new Set}}function W(e){return String(e||``).toLowerCase().normalize(`NFD`).replace(/[\u0300-\u036f]/g,``).trim()}function G(e,t){return e>0?`${e} scelt${e===1?`o`:`i`} su ${t}`:`${t} argoment${t===1?`o`:`i`}`}function K(e,t,n){let r=new Set,i=(e,a,o)=>{let s=!1;for(let c of e){let e=!t||W(c.title).includes(t);if(t){let t=i(c.children,!1,o||e);(o||e||t)&&(r.add(c.id),s=!0)}else a||r.add(c.id),i(c.children,a||n.has(c.id),!1)}return s};return i(e,!1,!1),r}function q(e){return e.map(e=>`
      <span class="ses-picked-tag">
        <span>${d(e.title)}</span>
        <button type="button" class="ses-picked-x" data-topic-remove="${d(e.id)}" aria-label="Togli ${d(e.title)}">×</button>
      </span>`).join(``)}function J({idPrefix:e,roots:t,topics:n,selectedIds:r,subjectColor:i,picker:a,showRatings:o,hint:s}){if(!n.length)return``;let c=new Set(r||[]),l=n.filter(({item:e})=>c.has(e.id)).map(({item:e})=>e),u=n.filter(({item:e})=>e.children.length>0).map(({item:e})=>e.id),f=u.length>0,p=W(a.query),m=K(t,p,a.collapsed),h=f&&u.every(e=>a.collapsed.has(e));return`
    <div class="ses-picker" data-topic-picker="${e}" style="--c:${d(i||`var(--home-accent)`)}">
      <div class="ses-picker-head">
        <div class="ses-picker-title">
          <span class="ses-picker-label">Argomenti</span>
          <span class="badge ses-picker-count${l.length?` has-selection`:``}" data-picker-count>${G(l.length,n.length)}</span>
        </div>
        <button type="button" class="ghost ses-picker-toggle" data-picker-toggle aria-expanded="${a.open?`true`:`false`}">${a.open?`Chiudi ▴`:`Scegli ▾`}</button>
      </div>
      <div class="ses-picker-tags" data-picker-tags ${l.length?``:`hidden`}>
        ${q(l)}
      </div>
      <div class="ses-picker-panel" data-picker-panel ${a.open?``:`hidden`}>
        ${s?`<span class="muted ses-picker-hint">${d(s)}</span>`:``}
        <div class="ses-picker-tools">
          <input type="search" class="ses-picker-search" data-picker-search placeholder="Cerca argomento…" aria-label="Cerca argomento" value="${d(a.query)}" />
          <div class="ses-picker-actions">
            ${f?`<button type="button" class="ghost ses-picker-action" data-picker-collapse-all ${p?`disabled`:``}>${h?`Espandi tutto`:`Comprimi tutto`}</button>`:``}
            <button type="button" class="ghost ses-picker-action" data-picker-clear ${l.length?``:`disabled`}>Togli tutte le spunte</button>
          </div>
        </div>
        <div class="ses-topics" data-picker-list>
          ${n.map(({item:e,depth:t})=>{let n=e.children.length>0,r=!p&&n&&a.collapsed.has(e.id),i=!m.has(e.id),s=c.has(e.id);return`
                <div class="ses-topic-row${n?` is-group`:``}" style="--depth:${t}" data-topic-row="${d(e.id)}" ${i?`hidden`:``}>
                  ${f?n?`<button type="button" class="ghost ses-topic-toggle" data-topic-toggle="${d(e.id)}" aria-expanded="${!r}" aria-label="${r?`Apri`:`Chiudi`} ${d(e.title)}" ${p?`disabled`:``}>${r?`▸`:`▾`}</button>`:`<span class="ses-topic-spacer" aria-hidden="true"></span>`:``}
                  <label class="ses-topic${n?` ses-topic-group`:``}">
                    <input type="checkbox" name="item_id" value="${d(e.id)}" ${o?`data-parent="${d(e.parent_id||``)}"`:``} ${s?`checked`:``} />
                    <span>${d(e.title)}</span>
                    ${o&&!n?`<select class="ses-chip-rate" data-item-rating="${d(e.id)}" aria-label="Voto per ${d(e.title)}">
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
  `}function Y(e){if(!e)return()=>!1;let t=!1;return e.addEventListener(`pointerdown`,e=>{t=!!e.target.closest(`[type="submit"]`)}),e.addEventListener(`focusin`,e=>{e.target.matches(`[data-picker-search]`)&&(t=!1)}),e.addEventListener(`input`,e=>{e.target.matches(`[data-picker-search]`)&&(t=!1)}),()=>{let e=!!document.activeElement?.matches(`[data-picker-search]`)&&!t;return t=!1,e}}function X({pickerEl:e,roots:t,topics:n,picker:r}){if(!e)return null;let i=e.querySelector(`[data-picker-toggle]`),a=e.querySelector(`[data-picker-count]`),o=e.querySelector(`[data-picker-tags]`),s=e.querySelector(`[data-picker-panel]`),c=e.querySelector(`[data-picker-search]`),l=e.querySelector(`[data-picker-collapse-all]`),u=e.querySelector(`[data-picker-clear]`),d=e.querySelector(`[data-picker-empty]`),f=new Map([...e.querySelectorAll(`[data-topic-row]`)].map(e=>[e.dataset.topicRow,e])),p=new Map([...e.querySelectorAll(`[data-topic-toggle]`)].map(e=>[e.dataset.topicToggle,e])),m=[...e.querySelectorAll(`input[name="item_id"]`)],h=new Map(n.map(({item:e})=>[e.id,e])),g=n.filter(({item:e})=>e.children.length>0).map(({item:e})=>e.id),_=()=>{let e=m.filter(e=>e.checked).map(e=>h.get(e.value)).filter(Boolean);a.textContent=G(e.length,n.length),a.classList.toggle(`has-selection`,e.length>0),o.innerHTML=q(e),o.hidden=e.length===0,u.disabled=e.length===0},v=()=>{let e=W(r.query),n=K(t,e,r.collapsed);for(let[e,t]of f)t.hidden=!n.has(e);for(let[t,n]of p){let i=!e&&r.collapsed.has(t),a=h.get(t)?.title||``;n.textContent=i?`▸`:`▾`,n.setAttribute(`aria-expanded`,String(!i)),n.setAttribute(`aria-label`,`${i?`Apri`:`Chiudi`} ${a}`),n.disabled=!!e}if(l){let t=g.length>0&&g.every(e=>r.collapsed.has(e));l.textContent=t?`Espandi tutto`:`Comprimi tutto`,l.disabled=!!e}d.hidden=n.size>0};i.addEventListener(`click`,()=>{r.open=!r.open,s.hidden=!r.open,i.textContent=r.open?`Chiudi ▴`:`Scegli ▾`,i.setAttribute(`aria-expanded`,String(r.open))});let y=e=>{(e.key===`Enter`||e.code===`Enter`||e.code===`NumpadEnter`||e.keyCode===13||e.which===13)&&(e.preventDefault(),e.stopPropagation())};return c.addEventListener(`keydown`,y),c.addEventListener(`keypress`,y),c.addEventListener(`input`,()=>{r.query=c.value,v()}),e.addEventListener(`click`,e=>{let t=e.target.closest(`[data-topic-remove]`);if(t){let e=m.find(e=>e.value===t.dataset.topicRemove);e&&e.checked&&(e.checked=!1,e.dispatchEvent(new Event(`change`,{bubbles:!0})));return}let n=e.target.closest(`[data-topic-toggle]`);if(n&&!W(r.query)){let e=n.dataset.topicToggle;r.collapsed.has(e)?r.collapsed.delete(e):r.collapsed.add(e),v()}}),l?.addEventListener(`click`,()=>{W(r.query)||(g.length>0&&g.every(e=>r.collapsed.has(e))?r.collapsed.clear():g.forEach(e=>r.collapsed.add(e)),v())}),u.addEventListener(`click`,()=>{for(let e of m)e.checked=!1;_()}),{syncSelection:_}}function Me(e){let t=e.active;if(!t){let t=[`<option value="">Nessuna materia (generica)</option>`,...e.subjects.map(t=>`<option value="${t.id}" ${t.id===e.guidedSubjectId?`selected`:``}>${d(t.name)}</option>`)].join(``),n=e.subjects.find(t=>t.id===e.guidedSubjectId),{roots:r,topics:i}=H(e,e.guidedSubjectId);return`
      <section class="card ses-panel ses-start-card">
        <div class="home-ov-head">
          <h2>Nuova sessione</h2>
          <button type="button" class="ghost day-mini-btn" id="ses-start-free">Avvio rapido (libera)</button>
        </div>
        <div id="ses-plan-slot">${j(e.plan,e.planPick)}</div>
        <form id="ses-guided-form" class="stack ses-guided-form">
          <select name="subject_id" id="ses-guided-subject" aria-label="Materia">${t}</select>
          ${J({idPrefix:`guided`,roots:r,topics:i,selectedIds:[],subjectColor:n?.color,picker:e.guidedPicker,showRatings:!1,hint:`Argomenti da trattare (facoltativo):`})}
          <div class="ses-checklist">
            <span class="muted">Attività previste (facoltativo):</span>
            <div class="ses-chips">
              ${Oe.map(e=>`
                <label class="ses-chip">
                  <input type="checkbox" name="activity_type" value="${d(e)}" />
                  <span>${d(e)}</span>
                </label>
              `).join(``)}
            </div>
          </div>
          <button type="submit" class="bento-primary-btn">Avvia sessione guidata</button>
        </form>
      </section>
    `}let n=e.subjects.find(e=>e.id===t.subjectId);if(t.status===`running`||t.status===`paused`){let r=t.status===`running`,i=je(e,t.subjectId).filter(({item:e})=>(t.itemIds||[]).includes(e.id)).map(({item:e})=>e.title);return`
      <section class="card ses-timer-card">
        <div class="ses-timer-top">
          <span class="badge">${t.mode===`free`?`Sessione libera`:`Sessione guidata`}</span>
          ${n?`<span class="ses-subj-pill"><span class="dot" style="background:${d(n.color)}"></span>${d(n.name)}</span>`:``}
        </div>
        <div class="ses-clock" id="ses-clock">${P(S(t))}</div>
        ${i.length?`<p class="muted ses-active-topics">${i.map(e=>d(e)).join(` · `)}</p>`:``}
        ${t.plan?`<p class="ses-plan-line"><strong>${d(t.plan.title)}</strong><span id="ses-plan-text">${d(M(t))}</span></p>`:``}
        <div class="row ses-timer-actions">
          ${r?`<button type="button" id="ses-pause">Pausa</button>`:`<button type="button" id="ses-resume">Riprendi</button>`}
          ${!r&&t.plan?.rest?.late?`<button type="button" class="ghost" id="ses-kept-going">Ho continuato a studiare</button>`:``}
          <button type="button" class="ghost" id="ses-finish">Termina</button>
          <button type="button" class="ghost" id="ses-cancel">Annulla</button>
        </div>
      </section>
    `}let r=Math.max(1,Math.round(S(t)/6e4)),i=t.subjectId||``,{roots:a,topics:o}=H(e,i),s=t.itemIds||[];if(!e.summaryPicker){let t=new Set(o.map(({item:e})=>e.id));e.summaryPicker=U(s.some(e=>t.has(e)))}return`
    <section class="card ses-summary-card">
      <h2>Riepilogo sessione</h2>
      <form id="ses-summary-form" class="stack">
        <div class="row">
          <select name="subject_id" id="ses-sum-subject" aria-label="Materia">
            <option value="">Nessuna materia</option>
            ${e.subjects.map(e=>`<option value="${e.id}" ${e.id===i?`selected`:``}>${d(e.name)}</option>`).join(``)}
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
          ${J({idPrefix:`summary`,roots:a,topics:o,selectedIds:s,subjectColor:n?.color,picker:e.summaryPicker,showRatings:!0,hint:`Argomenti trattati e voto di quanto ti sono venuti bene:`})}
        </div>

        <div class="ses-checklist">
          <span class="muted">Attività svolte:</span>
          <div class="ses-chips">
            ${Oe.map(e=>`
              <label class="ses-chip">
                <input type="checkbox" name="activity_type" value="${d(e)}" ${(t.activityTypes||[]).includes(e)?`checked`:``} />
                <span>${d(e)}</span>
              </label>
            `).join(``)}
          </div>
        </div>

        <div id="ses-plan-marks">${N(t,e.plan)}</div>

        ${(()=>{let t=(e.tasks||[]).filter(e=>!e.is_done&&(!i||!e.subject_id||e.subject_id===i));return t.length?`
              <div class="ses-checklist">
                <span class="muted">Segna come completate (Cose da fare):</span>
                <div class="ses-chips">
                  ${t.map(e=>`
                    <label class="ses-chip">
                      <input type="checkbox" name="done_task_id" value="${e.id}" />
                      <span>${d(e.title)}</span>
                    </label>
                  `).join(``)}
                </div>
              </div>
            `:``})()}

        <input type="text" name="difficulties" placeholder="Difficoltà incontrate (facoltativo)" />
        <input type="text" name="to_review" placeholder="Concetti da rivedere (facoltativo)" />
        <textarea name="notes" rows="2" placeholder="Annotazioni sulla sessione (facoltativo)">${d(t.notes||``)}</textarea>

        <div class="row">
          <button type="submit" class="bento-primary-btn">Salva sessione</button>
          <button type="button" class="ghost" id="ses-back-timer">Riprendi timer</button>
          <button type="button" class="ghost" id="ses-discard">Scarta</button>
        </div>
      </form>
    </section>
  `}function Ne(e){let t=R(e.subjects,e.items,e.exams,e.sessions,e.dismissed);return t.length?`
    <section class="card ses-panel">
      <div class="home-ov-head">
        <h2>Sessioni suggerite</h2>
        <span class="badge">${t.length}</span>
      </div>
      <div class="ses-items-grid">
        ${t.map(e=>`
          <div class="ses-item" style="--c:${d(e.color)}">
            <div class="ses-item-main">
              <strong>${d(e.title)}</strong>
              <span class="muted">${d(e.reason)}${e.itemLabels.length?` · ${e.itemLabels.map(d).join(`, `)}`:``}</span>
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
  `:``}function Z(e,t,n){let r=e.subjects?.color||`#4f8cff`,i=(e.session_items||[]).map(e=>e.program_items?.title).filter(Boolean),a=[e.planned_start?e.planned_start.slice(0,5):``,e.planned_end?`–${e.planned_end.slice(0,5)}`:``].filter(Boolean).join(` `),o=n?a:[e.planned_date?I(e.planned_date):`Da datare`,a].filter(Boolean).join(` `),s=[o?d(o):``,i.map(d).join(`, `)].filter(Boolean).join(` · `);return`
    <div class="ses-item" style="--c:${d(r)}">
      <div class="ses-item-main">
        <div class="ses-item-top">
          <strong>${d(e.subjects?.name||`Sessione di studio`)}</strong>
          ${n?`<span class="badge badge-late">Scaduta il ${d(I(e.planned_date))}</span>`:``}
        </div>
        ${s?`<span class="muted">${s}</span>`:``}
        ${e.notes?`<small class="muted">${d(e.notes)}</small>`:``}
      </div>
      <div class="row">
        ${n?`<button type="button" class="ghost" data-plan-today="${e.id}">Sposta a oggi</button>
               <button type="button" class="ghost" data-plan-cancel="${e.id}">Annulla</button>`:``}
        <button type="button" class="bento-primary-btn" data-plan-start="${e.id}" ${t.active?`disabled`:``}>Avvia</button>
        <button type="button" class="ghost" data-plan-del="${e.id}" aria-label="Elimina">✕</button>
      </div>
    </div>
  `}function Pe(e){let t=L(),n=e.sessions.filter(e=>e.status===`planned`).sort((e,t)=>(e.planned_date||`9`).localeCompare(t.planned_date||`9`)),r=n.filter(e=>e.planned_date&&e.planned_date<t),i=n.filter(e=>!e.planned_date||e.planned_date>=t),a=[`<option value="">Materia (facoltativa)</option>`,...e.subjects.map(t=>`<option value="${t.id}" ${t.id===e.plannedSubjectId?`selected`:``}>${d(t.name)}</option>`)].join(``);return`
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
                ${r.map(t=>Z(t,e,!0)).join(``)}
              </div>
            </div>`:``}
      ${i.length?`<div class="ses-items-grid">
              ${i.map(t=>Z(t,e,!1)).join(``)}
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
  `}function Fe(e){let t=e.sessions.filter(e=>e.status===`completed`);return`
    <section class="card ses-panel">
      <div class="home-ov-head">
        <h2>Storico sessioni</h2>
        <span class="badge">${t.length}</span>
      </div>
      ${t.length?`<div class="ses-arch-grid">
              ${t.map(e=>{let t=e.subjects?.color||`#4f8cff`,n=(e.session_items||[]).map(e=>e.program_items?.title).filter(Boolean),r=I(e.ended_at||e.started_at||e.created_at);return`
                    <details class="ses-arch" style="--c:${d(t)}">
                      <summary>
                        <span class="dot" style="background:${d(t)}"></span>
                        <strong>${d(e.subjects?.name||`Sessione libera`)}</strong>
                        <span class="muted">${d(r)}</span>
                        <span class="badge">${F(e.duration_minutes)}</span>
                        ${e.comprehension_rating?`<span class="badge">${e.comprehension_rating}/5</span>`:``}
                      </summary>
                      <div class="ses-arch-body">
                        ${n.length?`<p><strong>Argomenti:</strong> ${n.map(d).join(`, `)}</p>`:``}
                        ${e.activity_types?.length?`<p><strong>Attività:</strong> ${e.activity_types.map(d).join(`, `)}</p>`:``}
                        ${e.difficulties?`<p><strong>Difficoltà:</strong> ${d(e.difficulties)}</p>`:``}
                        ${e.to_review?`<p><strong>Da rivedere:</strong> ${d(e.to_review)}</p>`:``}
                        ${e.notes?`<p><strong>Note:</strong> ${d(e.notes)}</p>`:``}
                        <button type="button" class="ghost day-mini-btn" data-arch-del="${e.id}">Elimina dallo storico</button>
                      </div>
                    </details>
                  `}).join(``)}
            </div>`:`<p class="muted st-empty">Nessuna sessione completata registrata.</p>`}
    </section>
  `}function Q(e,t,n,r){let i=n.querySelector(`#ses-plan-slot`);i&&(i.innerHTML=j(r.plan,r.planPick),Ie(e,t,n,r));let a=n.querySelector(`#ses-plan-marks`);a&&(a.innerHTML=N(r.active,r.plan))}function Ie(e,t,n,r){n.querySelector(`#ses-plan-pick`)?.addEventListener(`change`,i=>{r.planPick=i.target.value,Q(e,t,n,r),n.querySelector(`#ses-plan-pick`).focus()}),n.querySelector(`#ses-plan-go`)?.addEventListener(`click`,()=>{let i=A(r.plan).find(e=>e.key===n.querySelector(`#ses-plan-pick`).value);i&&(v(),r.planPick=``,r.guidedPicker=U(),r.summaryPicker=null,r.active=V(we(r.plan,i)),$(e,t,n,r))})}function $(t,r,i,a){a.tickTimer&&=(clearInterval(a.tickTimer),null),B(t,r,a);let o=Ne(a);i.innerHTML=`
    ${a.error?`<p class="muted tt-err">${d(a.error)}</p>`:``}
    <div class="ses-main-split">
      <div class="bento-col ses-col-left">
        ${Me(a)}
        ${o}
      </div>
      <div class="bento-col ses-col-right">
        ${Pe(a)}
      </div>
    </div>
    ${Fe(a)}
  `,Ie(t,r,i,a),(a.active?.status===`running`||a.active?.status===`paused`&&a.active.plan?.rest?.until)&&(a.tickTimer=setInterval(()=>{if(!i.isConnected){clearInterval(a.tickTimer),a.tickTimer=null;return}let e=i.querySelector(`#ses-clock`);e&&(e.textContent=P(S(a.active)));let t=i.querySelector(`#ses-plan-text`);t&&(t.textContent=M(a.active))},500));let s=i.querySelector(`#ses-guided-subject`);s&&s.addEventListener(`change`,()=>{a.guidedSubjectId=s.value,a.guidedPicker=U(),$(t,r,i,a)});let u=H(a,a.guidedSubjectId),f=X({pickerEl:i.querySelector(`[data-topic-picker="guided"]`),roots:u.roots,topics:u.topics,picker:a.guidedPicker}),p=i.querySelector(`#ses-guided-form`),m=Y(p);p?.addEventListener(`change`,e=>{e.target.name===`item_id`&&f?.syncSelection()}),i.querySelector(`#ses-start-free`)?.addEventListener(`click`,()=>{a.guidedPicker=U(),a.summaryPicker=null,a.active=V({mode:`free`,subjectId:null}),$(t,r,i,a)}),p?.addEventListener(`submit`,e=>{if(e.preventDefault(),m())return;let n=e.target,o=[...n.querySelectorAll(`[name="item_id"]:checked`)].map(e=>e.value),s=[...n.querySelectorAll(`[name="activity_type"]:checked`)].map(e=>e.value);a.guidedPicker=U(),a.summaryPicker=null,a.active=V({mode:`guided`,subjectId:n.subject_id.value||null,itemIds:o,activityTypes:s}),$(t,r,i,a)}),i.querySelector(`#ses-pause`)?.addEventListener(`click`,()=>{let e=a.active.segments,n=e[e.length-1];n&&!n.end&&(n.end=Date.now()),a.active.status=`paused`,b(a.active),$(t,r,i,a)}),i.querySelector(`#ses-resume`)?.addEventListener(`click`,()=>{v(),l(a.active),b(a.active),$(t,r,i,a)}),i.querySelector(`#ses-kept-going`)?.addEventListener(`click`,()=>{v(),l(a.active,a.active.plan.rest.at),b(a.active),$(t,r,i,a)}),i.querySelector(`#ses-finish`)?.addEventListener(`click`,()=>{let e=a.active.segments,n=e[e.length-1];n&&!n.end&&(n.end=Date.now()),a.active.status=`summary`,a.summaryPicker=null,b(a.active),$(t,r,i,a)}),i.querySelector(`#ses-cancel`)?.addEventListener(`click`,async()=>{await D(`Annullare la sessione in corso?`)&&(a.active=null,a.summaryPicker=null,b(null),$(t,r,i,a))});let h=i.querySelector(`#ses-sum-subject`);h&&h.addEventListener(`change`,()=>{a.active.subjectId=h.value||null,a.active.itemIds=[],a.summaryPicker=null,b(a.active),$(t,r,i,a)}),i.querySelector(`#ses-back-timer`)?.addEventListener(`click`,()=>{l(a.active),a.summaryPicker=null,b(a.active),$(t,r,i,a)}),i.querySelector(`#ses-discard`)?.addEventListener(`click`,async()=>{await D(`Scartare la sessione senza salvarla?`)&&(a.active=null,a.summaryPicker=null,b(null),$(t,r,i,a))});let g=a.active?.status===`summary`?H(a,a.active.subjectId||``):{roots:[],topics:[]},_=a.active?.status===`summary`?X({pickerEl:i.querySelector(`[data-topic-picker="summary"]`),roots:g.roots,topics:g.topics,picker:a.summaryPicker}):null,x=i.querySelector(`#ses-summary-form`),C=Y(x);x?.addEventListener(`change`,e=>{let t=e.target;if(t.name===`item_id`){let e=[...x.querySelectorAll(`[name="item_id"]`)],n=r=>{for(let i of e)i.dataset.parent===r&&(i.checked=t.checked,n(i.value))};n(t.value),_?.syncSelection()}else t.id===`ses-sum-rating`?x.querySelectorAll(`[data-item-rating]`).forEach(e=>{e.dataset.touched||(e.value=t.value)}):t.dataset.itemRating&&(t.dataset.touched=`1`)}),x?.addEventListener(`submit`,async o=>{if(o.preventDefault(),C())return;let s=o.target;s.querySelectorAll(`[type="submit"]`).forEach(e=>e.disabled=!0);let c=s.comprehension_rating.value?Number(s.comprehension_rating.value):null,l=[...s.querySelectorAll(`[name="item_id"]:checked`)].map(e=>{let t=s.querySelector(`[data-item-rating="${e.value}"]`);return{id:e.value,rating:t?.value?Number(t.value):c}}),u=[...s.querySelectorAll(`[name="activity_type"]:checked`)].map(e=>e.value),d={subject_id:s.subject_id.value||null,mode:a.active.mode,status:`completed`,started_at:new Date(a.active.startedAt).toISOString(),ended_at:new Date().toISOString(),duration_minutes:Number(s.duration_minutes.value)||1,activity_types:u,comprehension_rating:c,difficulties:s.difficulties.value.trim()||null,to_review:s.to_review.value.trim()||null,notes:s.notes.value.trim()||null};try{a.active.plannedId?await e(a.active.plannedId,d,l):await n(d,l);let o=[...s.querySelectorAll(`[name="plan_item_id"]:checked`)].map(e=>e.value);await De(a.plan,a.active,o,d.duration_minutes),await Ae(a.items,l);let c=[...s.querySelectorAll(`[name="done_task_id"]:checked`)].map(e=>e.value);for(let e of c){await ee(e,{is_done:!0});let t=(a.tasks||[]).find(t=>t.id===e);for(let e of t?.task_subitems||[])e.is_done||await y(e.id,{is_done:!0})}a.active=null,a.summaryPicker=null,b(null),a.error=``,await z(a),a.plan&&await a.reloadPlan(),$(t,r,i,a)}catch(e){a.error=`Errore salvataggio: `+e.message,$(t,r,i,a)}});let w=R(a.subjects,a.items,a.exams,a.sessions,a.dismissed),T=new Map(w.map(e=>[e.key,e]));i.querySelectorAll(`[data-sug-start]`).forEach(e=>e.addEventListener(`click`,()=>{let n=T.get(e.dataset.sugStart);n&&(a.guidedPicker=U(),a.summaryPicker=null,a.active=V({mode:`guided`,subjectId:n.subjectId,itemIds:n.itemIds,notes:n.title}),$(t,r,i,a))})),i.querySelectorAll(`[data-sug-plan]`).forEach(e=>e.addEventListener(`click`,async()=>{let o=T.get(e.dataset.sugPlan);if(o&&!e.disabled){e.disabled=!0;try{await n({subject_id:o.subjectId,mode:`guided`,status:`planned`,planned_date:L(),notes:o.title},o.itemIds),a.dismissed.add(o.key),await z(a),$(t,r,i,a)}catch(e){a.error=`Errore: `+e.message,$(t,r,i,a)}}})),i.querySelectorAll(`[data-sug-dismiss]`).forEach(e=>e.addEventListener(`click`,()=>{a.dismissed.add(e.dataset.sugDismiss),$(t,r,i,a)})),i.querySelector(`#ses-plan-form`)?.addEventListener(`submit`,async e=>{e.preventDefault();let o=e.target;try{await n({subject_id:o.subject_id.value||null,mode:`guided`,status:`planned`,planned_date:o.planned_date.value||null,planned_start:o.planned_start.value||null,planned_end:o.planned_end.value||null,notes:o.notes.value.trim()||null}),await z(a),$(t,r,i,a)}catch(e){a.error=`Errore: `+e.message,$(t,r,i,a)}});let E=async(n,o,s)=>{if(!n.disabled){n.closest(`.row`)?.querySelectorAll(`button`).forEach(e=>e.disabled=!0);try{await e(o,s),a.error=``,await z(a),$(t,r,i,a)}catch(e){a.error=`Errore: `+e.message,$(t,r,i,a)}}};i.querySelectorAll(`[data-plan-today]`).forEach(e=>e.addEventListener(`click`,()=>E(e,e.dataset.planToday,{planned_date:L()}))),i.querySelectorAll(`[data-plan-cancel]`).forEach(e=>e.addEventListener(`click`,()=>E(e,e.dataset.planCancel,{status:`cancelled`}))),i.querySelectorAll(`[data-plan-start]`).forEach(e=>e.addEventListener(`click`,()=>{let n=a.sessions.find(t=>t.id===e.dataset.planStart);n&&(a.guidedPicker=U(),a.summaryPicker=null,a.active=V({plannedId:n.id,mode:n.mode||`guided`,subjectId:n.subject_id,itemIds:(n.session_items||[]).map(e=>e.program_item_id),notes:n.notes||``}),$(t,r,i,a))})),i.querySelectorAll(`[data-plan-del], [data-arch-del]`).forEach(e=>e.addEventListener(`click`,async()=>{let n=e.dataset.planDel||e.dataset.archDel;if(await D(`Eliminare questa sessione?`))try{await c(n),await z(a),$(t,r,i,a)}catch(e){a.error=`Errore: `+e.message,$(t,r,i,a)}}))}export{ke as renderSessions};