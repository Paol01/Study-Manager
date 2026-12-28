import{An as e,At as t,Bn as n,Cn as r,Dn as i,En as a,Fn as o,In as s,M as c,Nn as l,Nt as u,Pn as d,Tn as f,ct as p,jn as m,kn as h,lt as g,p as _,wn as v}from"./index-D6eqd-8W.js";import{t as y}from"./confirm-DtHpJDZs.js";var b=[`domenica`,`lunedì`,`martedì`,`mercoledì`,`giovedì`,`venerdì`,`sabato`];function x(e){let[t,n,r]=e.split(`-`).map(Number);return`${b[new Date(t,n-1,r,12,0,0).getDay()]} ${r} ${s[n-1].toLowerCase()} ${t}`}function S(e,t=`days`){let r=new Set(l(e));return`
    <div class="da-days-picker">
      ${v.map((e,i)=>`
        <label class="da-day-pill">
          <input type="checkbox" name="${n(t)}" value="${i}" ${r.has(i)?`checked`:``} />
          <span>${e}</span>
        </label>
      `).join(``)}
    </div>
  `}function C(e,t=`days`){let n=[...e.querySelectorAll(`input[name="${t}"]:checked`)].map(e=>Number(e.value));return n.length?n:[...r]}function w(e,t,n=`days`){let i=t===`weekdays`?new Set([0,1,2,3,4]):t===`weekend`?new Set([5,6]):new Set(r);e.querySelectorAll(`input[name="${n}"]`).forEach(e=>{e.checked=i.has(Number(e.value))})}async function T(e){e.innerHTML=`
    <main class="da-page">
      <div class="bento-grid">
        <section class="card bento-hero">
          <div class="bento-hero-inner">
            <div class="bento-hero-left">
              <div class="bento-date-badge st-hero-badge">Attività giornaliere</div>
              <div class="bento-hero-sub">
                <span id="da-status" class="muted">Caricamento…</span>
                <a href="#statistiche" class="home-ov-link">Statistiche ›</a>
              </div>
            </div>
            <div class="pill stats" id="da-stats" hidden></div>
          </div>
        </section>
        <div id="da-body"></div>
      </div>
    </main>
  `;let t=e.querySelector(`#da-status`),n=e.querySelector(`#da-body`);try{let e={selectedDate:o(),activities:[],logs:[],logMap:new Map,showUnscheduled:!1,editingId:null,error:``};await E(e),D(t,e),k(t,n,e)}catch(e){let r=e.message||String(e);t.textContent=`Errore: `+r,/daily_activit/i.test(r)&&(n.innerHTML=`
        <section class="card">
          <p class="muted">Tabella <code>daily_activities</code> non ancora creata su Supabase. Esegui lo script <code>supabase/daily_activities.sql</code> nell’SQL Editor di Supabase e ricarica la pagina.</p>
        </section>
      `)}}async function E(e){let[t,n]=await Promise.all([p(),g()]);e.activities=t,e.logs=n,e.logMap=a(n)}function D(t,n){let r=o(),a=n.activities.filter(t=>e(t,r)),s=a.filter(e=>m(n.logMap,e.id,r)).length,c=n.activities.filter(e=>e.is_active!==!1),l=n.activities.length-c.length;t.textContent=n.activities.length?`${c.length} attive${l?` · ${l} in pausa`:``}`:`Nessuna attività: creane una qui sotto`;let u=t.closest(`.da-page`)?.querySelector(`#da-stats`);if(!u||(u.hidden=!n.activities.length,u.hidden))return;let d=i(n.activities,n.logMap,r,7),p=Math.max(0,...c.map(e=>f(e,n.logMap,r)));u.innerHTML=`
    <span><strong>${s}/${a.length}</strong> oggi</span>
    <span><strong>${d==null?`—`:d+`%`}</strong> ultimi 7 giorni</span>
    <span><strong>${p}</strong> serie migliore</span>
  `}function O(e,t){let n=f(e,t.logMap,o());return n>=2?`<span class="badge da-streak" title="Giorni previsti completati di fila">${n} di fila</span>`:``}function k(i,a,s){let l=s.selectedDate,f=l===o(),p=s.activities.filter(e=>e.is_active!==!1),g=p.filter(t=>e(t,l)),v=p.filter(t=>!e(t,l)),b=s.activities.filter(t=>!e(t,l)&&m(s.logMap,t.id,l)),T=s.showUnscheduled?[...g,...v,...b.filter(e=>e.is_active===!1)]:[...g,...b],A=g.filter(e=>m(s.logMap,e.id,l)).length,j=g.length?Math.round(A/g.length*100):0;a.innerHTML=`
    ${s.error?`<p class="muted tt-err">${n(s.error)}</p>`:``}
    <div class="bento-main-split">
    <div class="bento-col">
    <section class="card">
      <div class="da-date-bar">
        <div class="da-date-nav">
          <button type="button" class="ghost day-mini-btn" id="da-prev-day" aria-label="Giorno precedente">‹</button>
          <input type="date" id="da-date" value="${n(l)}" aria-label="Seleziona giorno" />
          <button type="button" class="ghost day-mini-btn" id="da-next-day" aria-label="Giorno successivo">›</button>
          ${f?``:`<button type="button" class="ghost day-mini-btn" id="da-today">Oggi</button>`}
        </div>
      </div>

      <div class="da-day-head">
        <h2>${f?`Oggi · `:``}${n(x(l))}</h2>
        <span class="badge">${A}/${g.length} previste</span>
      </div>

      ${g.length?`<div class="pr">
              <div class="pb"><i style="width:${j}%;background:#6fd49b"></i></div>
              <span>${j}%</span>
            </div>`:``}

      ${T.length?`<ul class="da-checklist">
              ${T.map(t=>{let r=m(s.logMap,t.id,l),i=e(t,l);return`
                    <li class="da-item${r?` done`:``}" style="--c:${n(t.color||`#7fd6a0`)}">
                      <label class="da-item-label">
                        <input type="checkbox" data-da-toggle="${t.id}" ${r?`checked`:``} />
                        <span class="dot" style="background:${n(t.color||`#7fd6a0`)}"></span>
                        <span class="da-item-title">${n(t.title)}</span>
                      </label>
                      ${i?``:`<span class="badge">Fuori programma</span>`}
                      ${f?O(t,s):``}
                      <span class="muted da-days-badge">${n(h(t.days_of_week))}</span>
                    </li>
                  `}).join(``)}
            </ul>`:`<p class="muted">Nessuna attività prevista per questo giorno. Aggiungine una qui sotto!</p>`}

      ${v.length?`<label class="da-show-extra">
              <input type="checkbox" id="da-show-unscheduled" ${s.showUnscheduled?`checked`:``} />
              <span class="muted">Mostra anche attività non previste oggi (${v.length})</span>
            </label>`:``}
    </section>
    </div>

    <div class="bento-col">
    <section class="card">
      <h2>Nuova attività</h2>
      <form id="da-add-form" class="stack">
        <div class="row">
          <input type="color" name="color" value="#7fd6a0" class="da-color-inp" aria-label="Colore" title="Colore" />
          <input type="text" name="title" placeholder="Es. Lavaggio piatti, Palestra, Corsa mattutina" required aria-label="Nome attività" />
          <button type="submit">Aggiungi</button>
        </div>
        <div class="da-days-row">
          <span class="muted da-days-lbl">Giorni:</span>
          ${S(r,`days`)}
          <div class="da-presets">
            <button type="button" class="ghost day-mini-btn" data-preset="all">Tutti</button>
            <button type="button" class="ghost day-mini-btn" data-preset="weekdays">Lun–Ven</button>
            <button type="button" class="ghost day-mini-btn" data-preset="weekend">Weekend</button>
          </div>
        </div>
      </form>
    </section>

    <section class="card">
      <h2>Gestisci attività (${s.activities.length})</h2>
      ${s.activities.length?`<div class="stack">
              ${s.activities.map((e,t)=>s.editingId===e.id?`
                      <form class="da-manage-card da-edit-form stack" data-da-edit-form="${e.id}" style="--c:${n(e.color||`#7fd6a0`)}">
                        <div class="row">
                          <input type="color" name="color" value="${n(e.color||`#7fd6a0`)}" class="da-color-inp" aria-label="Colore" />
                          <input type="text" name="title" value="${n(e.title)}" required aria-label="Nome attività" />
                        </div>
                        <div class="da-days-row">
                          <span class="muted da-days-lbl">Giorni:</span>
                          ${S(e.days_of_week,`edit_days`)}
                          <div class="da-presets">
                            <button type="button" class="ghost day-mini-btn" data-edit-preset="all">Tutti</button>
                            <button type="button" class="ghost day-mini-btn" data-edit-preset="weekdays">Lun–Ven</button>
                            <button type="button" class="ghost day-mini-btn" data-edit-preset="weekend">Weekend</button>
                          </div>
                        </div>
                        <div class="row">
                          <button type="submit">Salva</button>
                          <button type="button" class="ghost" data-da-cancel-edit>Annulla</button>
                        </div>
                      </form>
                    `:`
                    <div class="da-manage-row${e.is_active===!1?` paused`:``}" style="--c:${n(e.color||`#7fd6a0`)}">
                      <span class="dot" style="background:${n(e.color||`#7fd6a0`)}"></span>
                      <div class="da-manage-info">
                        <strong>${n(e.title)}</strong>
                        <span class="muted">${n(h(e.days_of_week))}${e.is_active===!1?` · In pausa`:``}</span>
                      </div>
                      ${O(e,s)}
                      <div class="da-manage-actions">
                        <button type="button" class="ghost day-mini-btn" data-da-move="${e.id}" data-dir="-1" ${t===0?`disabled`:``} aria-label="Sposta su">↑</button>
                        <button type="button" class="ghost day-mini-btn" data-da-move="${e.id}" data-dir="1" ${t===s.activities.length-1?`disabled`:``} aria-label="Sposta giù">↓</button>
                        <button type="button" class="ghost day-mini-btn" data-da-active="${e.id}" data-val="${e.is_active===!1?`1`:`0`}">${e.is_active===!1?`Riattiva`:`Pausa`}</button>
                        <button type="button" class="ghost day-mini-btn" data-da-edit="${e.id}" aria-label="Modifica">✎</button>
                        <button type="button" class="ghost day-mini-btn sub-danger-btn" data-da-del="${e.id}" aria-label="Elimina">✕</button>
                      </div>
                    </div>
                  `).join(``)}
            </div>`:`<p class="muted">Nessuna attività configurata finora.</p>`}
    </section>
    </div>
    </div>
  `,a.querySelector(`#da-prev-day`).addEventListener(`click`,()=>{s.selectedDate=d(s.selectedDate,-1),k(i,a,s)}),a.querySelector(`#da-next-day`).addEventListener(`click`,()=>{s.selectedDate=d(s.selectedDate,1),k(i,a,s)}),a.querySelector(`#da-today`)?.addEventListener(`click`,()=>{s.selectedDate=o(),k(i,a,s)}),a.querySelector(`#da-date`).addEventListener(`change`,e=>{e.target.value&&(s.selectedDate=e.target.value,k(i,a,s))}),a.querySelector(`#da-show-unscheduled`)?.addEventListener(`change`,e=>{s.showUnscheduled=e.target.checked,k(i,a,s)}),a.querySelectorAll(`[data-da-toggle]`).forEach(e=>e.addEventListener(`change`,async()=>{s.error=``;try{await t(e.dataset.daToggle,s.selectedDate,e.checked),await E(s),D(i,s),k(i,a,s)}catch(e){s.error=`Errore: `+e.message,k(i,a,s)}}));let M=a.querySelector(`#da-add-form`);M.querySelectorAll(`[data-preset]`).forEach(e=>e.addEventListener(`click`,()=>w(M,e.dataset.preset,`days`))),M.addEventListener(`submit`,async e=>{e.preventDefault();let t=M.elements.title.value.trim();if(t){s.error=``;try{await _({title:t,color:M.elements.color.value||`#7fd6a0`,days_of_week:C(M,`days`),position:s.activities.length}),await E(s),D(i,s),k(i,a,s)}catch(e){s.error=`Errore: `+e.message,k(i,a,s)}}}),a.querySelectorAll(`[data-da-edit]`).forEach(e=>e.addEventListener(`click`,()=>{s.editingId=e.dataset.daEdit,k(i,a,s),a.querySelector(`[data-da-edit-form] input[name="title"]`)?.focus()})),a.querySelector(`[data-da-cancel-edit]`)?.addEventListener(`click`,()=>{s.editingId=null,k(i,a,s)});let N=a.querySelector(`[data-da-edit-form]`);N&&(N.querySelectorAll(`[data-edit-preset]`).forEach(e=>e.addEventListener(`click`,()=>w(N,e.dataset.editPreset,`edit_days`))),N.addEventListener(`submit`,async e=>{e.preventDefault();let t=N.dataset.daEditForm,n=N.elements.title.value.trim();if(n){s.error=``;try{await u(t,{title:n,color:N.elements.color.value||`#7fd6a0`,days_of_week:C(N,`edit_days`)}),s.editingId=null,await E(s),D(i,s),k(i,a,s)}catch(e){s.error=`Errore: `+e.message,k(i,a,s)}}})),a.querySelectorAll(`[data-da-active]`).forEach(e=>e.addEventListener(`click`,async()=>{s.error=``;try{await u(e.dataset.daActive,{is_active:e.dataset.val===`1`}),await E(s),D(i,s),k(i,a,s)}catch(e){s.error=`Errore: `+e.message,k(i,a,s)}})),a.querySelectorAll(`[data-da-move]`).forEach(e=>e.addEventListener(`click`,async()=>{let t=e.dataset.daMove,n=Number(e.dataset.dir),r=s.activities.findIndex(e=>e.id===t),o=r+n;if(r<0||o<0||o>=s.activities.length)return;let c=[...s.activities],[l]=c.splice(r,1);c.splice(o,0,l),s.error=``;try{await Promise.all(c.map((e,t)=>e.position===t?null:u(e.id,{position:t}))),await E(s),k(i,a,s)}catch(e){s.error=`Errore: `+e.message,k(i,a,s)}})),a.querySelectorAll(`[data-da-del]`).forEach(e=>e.addEventListener(`click`,async()=>{if(await y(`Eliminare questa attività giornaliera e tutto il suo storico?`)){s.error=``;try{await c(e.dataset.daDel),await E(s),D(i,s),k(i,a,s)}catch(e){s.error=`Errore: `+e.message,k(i,a,s)}}}))}export{T as renderDailyActivities};