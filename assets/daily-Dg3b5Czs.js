import{An as e,Bn as t,Hn as n,In as r,Ln as i,M as a,Mn as o,Nn as s,Pn as c,Pt as l,Rn as u,Un as d,Vn as f,ct as p,jn as m,jt as h,lt as g,p as _,qn as v}from"./index-BlWhp9Rk.js";import{t as y}from"./confirm-DOs5ch40.js";var b=[`domenica`,`lunedì`,`martedì`,`mercoledì`,`giovedì`,`venerdì`,`sabato`];function x(e){let[t,n,r]=e.split(`-`).map(Number);return`${b[new Date(t,n-1,r,12,0,0).getDay()]} ${r} ${d[n-1].toLowerCase()} ${t}`}function S(e,n=`days`){let r=new Set(t(e));return`
    <div class="da-days-picker">
      ${m.map((e,t)=>`
        <label class="da-day-pill">
          <input type="checkbox" name="${v(n)}" value="${t}" ${r.has(t)?`checked`:``} />
          <span>${e}</span>
        </label>
      `).join(``)}
    </div>
  `}function C(t,n=`days`){let r=[...t.querySelectorAll(`input[name="${n}"]:checked`)].map(e=>Number(e.value));return r.length?r:[...e]}function w(t,n,r=`days`){let i=n===`weekdays`?new Set([0,1,2,3,4]):n===`weekend`?new Set([5,6]):new Set(e);t.querySelectorAll(`input[name="${r}"]`).forEach(e=>{e.checked=i.has(Number(e.value))})}async function T(e){e.innerHTML=`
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
  `;let t=e.querySelector(`#da-status`),r=e.querySelector(`#da-body`);try{let e={selectedDate:n(),activities:[],logs:[],logMap:new Map,showUnscheduled:!1,editingId:null,error:``};await E(e),D(t,e),k(t,r,e)}catch(e){let n=e.message||String(e);t.textContent=`Errore: `+n,/daily_activit/i.test(n)&&(r.innerHTML=`
        <section class="card">
          <p class="muted">Tabella <code>daily_activities</code> non ancora creata su Supabase. Esegui lo script <code>supabase/daily_activities.sql</code> nell’SQL Editor di Supabase e ricarica la pagina.</p>
        </section>
      `)}}async function E(e){let[t,n]=await Promise.all([p(),g()]);e.activities=t,e.logs=n,e.logMap=s(n)}function D(e,t){let r=n(),a=t.activities.filter(e=>i(e,r)),s=a.filter(e=>u(t.logMap,e.id,r)).length,l=t.activities.filter(e=>e.is_active!==!1),d=t.activities.length-l.length;e.textContent=t.activities.length?`${l.length} attive${d?` · ${d} in pausa`:``}`:`Nessuna attività: creane una qui sotto`;let f=e.closest(`.da-page`)?.querySelector(`#da-stats`);if(!f||(f.hidden=!t.activities.length,f.hidden))return;let p=c(t.activities,t.logMap,r,7),m=Math.max(0,...l.map(e=>o(e,t.logMap,r)));f.innerHTML=`
    <span><strong>${s}/${a.length}</strong> oggi</span>
    <span><strong>${p==null?`—`:p+`%`}</strong> ultimi 7 giorni</span>
    <span><strong>${m}</strong> serie migliore</span>
  `}function O(e,t){let r=o(e,t.logMap,n());return r>=2?`<span class="badge da-streak" title="Giorni previsti completati di fila">${r} di fila</span>`:``}function k(t,o,s){let c=s.selectedDate,d=c===n(),p=s.activities.filter(e=>e.is_active!==!1),m=p.filter(e=>i(e,c)),g=p.filter(e=>!i(e,c)),b=s.activities.filter(e=>!i(e,c)&&u(s.logMap,e.id,c)),T=s.showUnscheduled?[...m,...g,...b.filter(e=>e.is_active===!1)]:[...m,...b],A=m.filter(e=>u(s.logMap,e.id,c)).length,j=m.length?Math.round(A/m.length*100):0;o.innerHTML=`
    ${s.error?`<p class="muted tt-err">${v(s.error)}</p>`:``}
    <div class="bento-main-split">
    <div class="bento-col">
    <section class="card">
      <div class="da-date-bar">
        <div class="da-date-nav">
          <button type="button" class="ghost day-mini-btn" id="da-prev-day" aria-label="Giorno precedente">‹</button>
          <input type="date" id="da-date" value="${v(c)}" aria-label="Seleziona giorno" />
          <button type="button" class="ghost day-mini-btn" id="da-next-day" aria-label="Giorno successivo">›</button>
          ${d?``:`<button type="button" class="ghost day-mini-btn" id="da-today">Oggi</button>`}
        </div>
      </div>

      <div class="da-day-head">
        <h2>${d?`Oggi · `:``}${v(x(c))}</h2>
        <span class="badge">${A}/${m.length} previste</span>
      </div>

      ${m.length?`<div class="pr">
              <div class="pb"><i style="width:${j}%;background:#6fd49b"></i></div>
              <span>${j}%</span>
            </div>`:``}

      ${T.length?`<ul class="da-checklist">
              ${T.map(e=>{let t=u(s.logMap,e.id,c),n=i(e,c);return`
                    <li class="da-item${t?` done`:``}" style="--c:${v(e.color||`#7fd6a0`)}">
                      <label class="da-item-label">
                        <input type="checkbox" data-da-toggle="${e.id}" ${t?`checked`:``} />
                        <span class="dot" style="background:${v(e.color||`#7fd6a0`)}"></span>
                        <span class="da-item-title">${v(e.title)}</span>
                      </label>
                      ${n?``:`<span class="badge">Fuori programma</span>`}
                      ${d?O(e,s):``}
                      <span class="muted da-days-badge">${v(r(e.days_of_week))}</span>
                    </li>
                  `}).join(``)}
            </ul>`:`<p class="muted">Nessuna attività prevista per questo giorno. Aggiungine una qui sotto!</p>`}

      ${g.length?`<label class="da-show-extra">
              <input type="checkbox" id="da-show-unscheduled" ${s.showUnscheduled?`checked`:``} />
              <span class="muted">Mostra anche attività non previste oggi (${g.length})</span>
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
          ${S(e,`days`)}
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
                      <form class="da-manage-card da-edit-form stack" data-da-edit-form="${e.id}" style="--c:${v(e.color||`#7fd6a0`)}">
                        <div class="row">
                          <input type="color" name="color" value="${v(e.color||`#7fd6a0`)}" class="da-color-inp" aria-label="Colore" />
                          <input type="text" name="title" value="${v(e.title)}" required aria-label="Nome attività" />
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
                    <div class="da-manage-row${e.is_active===!1?` paused`:``}" style="--c:${v(e.color||`#7fd6a0`)}">
                      <span class="dot" style="background:${v(e.color||`#7fd6a0`)}"></span>
                      <div class="da-manage-info">
                        <strong>${v(e.title)}</strong>
                        <span class="muted">${v(r(e.days_of_week))}${e.is_active===!1?` · In pausa`:``}</span>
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
  `,o.querySelector(`#da-prev-day`).addEventListener(`click`,()=>{s.selectedDate=f(s.selectedDate,-1),k(t,o,s)}),o.querySelector(`#da-next-day`).addEventListener(`click`,()=>{s.selectedDate=f(s.selectedDate,1),k(t,o,s)}),o.querySelector(`#da-today`)?.addEventListener(`click`,()=>{s.selectedDate=n(),k(t,o,s)}),o.querySelector(`#da-date`).addEventListener(`change`,e=>{e.target.value&&(s.selectedDate=e.target.value,k(t,o,s))}),o.querySelector(`#da-show-unscheduled`)?.addEventListener(`change`,e=>{s.showUnscheduled=e.target.checked,k(t,o,s)}),o.querySelectorAll(`[data-da-toggle]`).forEach(e=>e.addEventListener(`change`,async()=>{s.error=``;try{await h(e.dataset.daToggle,s.selectedDate,e.checked),await E(s),D(t,s),k(t,o,s)}catch(e){s.error=`Errore: `+e.message,k(t,o,s)}}));let M=o.querySelector(`#da-add-form`);M.querySelectorAll(`[data-preset]`).forEach(e=>e.addEventListener(`click`,()=>w(M,e.dataset.preset,`days`))),M.addEventListener(`submit`,async e=>{e.preventDefault();let n=M.elements.title.value.trim();if(n){s.error=``;try{await _({title:n,color:M.elements.color.value||`#7fd6a0`,days_of_week:C(M,`days`),position:s.activities.length}),await E(s),D(t,s),k(t,o,s)}catch(e){s.error=`Errore: `+e.message,k(t,o,s)}}}),o.querySelectorAll(`[data-da-edit]`).forEach(e=>e.addEventListener(`click`,()=>{s.editingId=e.dataset.daEdit,k(t,o,s),o.querySelector(`[data-da-edit-form] input[name="title"]`)?.focus()})),o.querySelector(`[data-da-cancel-edit]`)?.addEventListener(`click`,()=>{s.editingId=null,k(t,o,s)});let N=o.querySelector(`[data-da-edit-form]`);N&&(N.querySelectorAll(`[data-edit-preset]`).forEach(e=>e.addEventListener(`click`,()=>w(N,e.dataset.editPreset,`edit_days`))),N.addEventListener(`submit`,async e=>{e.preventDefault();let n=N.dataset.daEditForm,r=N.elements.title.value.trim();if(r){s.error=``;try{await l(n,{title:r,color:N.elements.color.value||`#7fd6a0`,days_of_week:C(N,`edit_days`)}),s.editingId=null,await E(s),D(t,s),k(t,o,s)}catch(e){s.error=`Errore: `+e.message,k(t,o,s)}}})),o.querySelectorAll(`[data-da-active]`).forEach(e=>e.addEventListener(`click`,async()=>{s.error=``;try{await l(e.dataset.daActive,{is_active:e.dataset.val===`1`}),await E(s),D(t,s),k(t,o,s)}catch(e){s.error=`Errore: `+e.message,k(t,o,s)}})),o.querySelectorAll(`[data-da-move]`).forEach(e=>e.addEventListener(`click`,async()=>{let n=e.dataset.daMove,r=Number(e.dataset.dir),i=s.activities.findIndex(e=>e.id===n),a=i+r;if(i<0||a<0||a>=s.activities.length)return;let c=[...s.activities],[u]=c.splice(i,1);c.splice(a,0,u),s.error=``;try{await Promise.all(c.map((e,t)=>e.position===t?null:l(e.id,{position:t}))),await E(s),k(t,o,s)}catch(e){s.error=`Errore: `+e.message,k(t,o,s)}})),o.querySelectorAll(`[data-da-del]`).forEach(e=>e.addEventListener(`click`,async()=>{if(await y(`Eliminare questa attività giornaliera e tutto il suo storico?`)){s.error=``;try{await a(e.dataset.daDel),await E(s),D(t,s),k(t,o,s)}catch(e){s.error=`Errore: `+e.message,k(t,o,s)}}}))}export{T as renderDailyActivities};