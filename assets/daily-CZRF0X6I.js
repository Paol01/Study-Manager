import{An as e,Cn as t,En as n,Fn as r,M as i,Mn as a,Mt as o,Nn as s,On as c,Pn as l,Sn as u,Tn as d,ct as f,kn as p,kt as m,lt as h,p as g,wn as _,zn as v}from"./index-CjGw1f1h.js";import{t as y}from"./confirm-B8yMesck.js";var b=[`domenica`,`lunedì`,`martedì`,`mercoledì`,`giovedì`,`venerdì`,`sabato`];function x(e){let[t,n,i]=e.split(`-`).map(Number);return`${b[new Date(t,n-1,i,12,0,0).getDay()]} ${i} ${r[n-1].toLowerCase()} ${t}`}function S(e,n=`days`){let r=new Set(a(e));return`
    <div class="da-days-picker">
      ${t.map((e,t)=>`
        <label class="da-day-pill">
          <input type="checkbox" name="${v(n)}" value="${t}" ${r.has(t)?`checked`:``} />
          <span>${e}</span>
        </label>
      `).join(``)}
    </div>
  `}function C(e,t=`days`){let n=[...e.querySelectorAll(`input[name="${t}"]:checked`)].map(e=>Number(e.value));return n.length?n:[...u]}function w(e,t,n=`days`){let r=t===`weekdays`?new Set([0,1,2,3,4]):t===`weekend`?new Set([5,6]):new Set(u);e.querySelectorAll(`input[name="${n}"]`).forEach(e=>{e.checked=r.has(Number(e.value))})}async function T(e){e.innerHTML=`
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
  `;let t=e.querySelector(`#da-status`),n=e.querySelector(`#da-body`);try{let e={selectedDate:l(),activities:[],logs:[],logMap:new Map,showUnscheduled:!1,editingId:null,error:``};await E(e),D(t,e),k(t,n,e)}catch(e){let r=e.message||String(e);t.textContent=`Errore: `+r,/daily_activit/i.test(r)&&(n.innerHTML=`
        <section class="card">
          <p class="muted">Tabella <code>daily_activities</code> non ancora creata su Supabase. Esegui lo script <code>supabase/daily_activities.sql</code> nell’SQL Editor di Supabase e ricarica la pagina.</p>
        </section>
      `)}}async function E(e){let[t,n]=await Promise.all([f(),h()]);e.activities=t,e.logs=n,e.logMap=d(n)}function D(t,r){let i=l(),a=r.activities.filter(e=>p(e,i)),o=a.filter(t=>e(r.logMap,t.id,i)).length,s=r.activities.filter(e=>e.is_active!==!1),c=r.activities.length-s.length;t.textContent=r.activities.length?`${s.length} attive${c?` · ${c} in pausa`:``}`:`Nessuna attività: creane una qui sotto`;let u=t.closest(`.da-page`)?.querySelector(`#da-stats`);if(!u||(u.hidden=!r.activities.length,u.hidden))return;let d=n(r.activities,r.logMap,i,7),f=Math.max(0,...s.map(e=>_(e,r.logMap,i)));u.innerHTML=`
    <span><strong>${o}/${a.length}</strong> oggi</span>
    <span><strong>${d==null?`—`:d+`%`}</strong> ultimi 7 giorni</span>
    <span><strong>${f}</strong> serie migliore</span>
  `}function O(e,t){let n=_(e,t.logMap,l());return n>=2?`<span class="badge da-streak" title="Giorni previsti completati di fila">${n} di fila</span>`:``}function k(t,n,r){let a=r.selectedDate,d=a===l(),f=r.activities.filter(e=>e.is_active!==!1),h=f.filter(e=>p(e,a)),_=f.filter(e=>!p(e,a)),b=r.activities.filter(t=>!p(t,a)&&e(r.logMap,t.id,a)),T=r.showUnscheduled?[...h,..._,...b.filter(e=>e.is_active===!1)]:[...h,...b],A=h.filter(t=>e(r.logMap,t.id,a)).length,j=h.length?Math.round(A/h.length*100):0;n.innerHTML=`
    ${r.error?`<p class="muted tt-err">${v(r.error)}</p>`:``}
    <div class="bento-main-split">
    <div class="bento-col">
    <section class="card">
      <div class="da-date-bar">
        <div class="da-date-nav">
          <button type="button" class="ghost day-mini-btn" id="da-prev-day" aria-label="Giorno precedente">‹</button>
          <input type="date" id="da-date" value="${v(a)}" aria-label="Seleziona giorno" />
          <button type="button" class="ghost day-mini-btn" id="da-next-day" aria-label="Giorno successivo">›</button>
          ${d?``:`<button type="button" class="ghost day-mini-btn" id="da-today">Oggi</button>`}
        </div>
      </div>

      <div class="da-day-head">
        <h2>${d?`Oggi · `:``}${v(x(a))}</h2>
        <span class="badge">${A}/${h.length} previste</span>
      </div>

      ${h.length?`<div class="pr">
              <div class="pb"><i style="width:${j}%;background:#6fd49b"></i></div>
              <span>${j}%</span>
            </div>`:``}

      ${T.length?`<ul class="da-checklist">
              ${T.map(t=>{let n=e(r.logMap,t.id,a),i=p(t,a);return`
                    <li class="da-item${n?` done`:``}" style="--c:${v(t.color||`#7fd6a0`)}">
                      <label class="da-item-label">
                        <input type="checkbox" data-da-toggle="${t.id}" ${n?`checked`:``} />
                        <span class="dot" style="background:${v(t.color||`#7fd6a0`)}"></span>
                        <span class="da-item-title">${v(t.title)}</span>
                      </label>
                      ${i?``:`<span class="badge">Fuori programma</span>`}
                      ${d?O(t,r):``}
                      <span class="muted da-days-badge">${v(c(t.days_of_week))}</span>
                    </li>
                  `}).join(``)}
            </ul>`:`<p class="muted">Nessuna attività prevista per questo giorno. Aggiungine una qui sotto!</p>`}

      ${_.length?`<label class="da-show-extra">
              <input type="checkbox" id="da-show-unscheduled" ${r.showUnscheduled?`checked`:``} />
              <span class="muted">Mostra anche attività non previste oggi (${_.length})</span>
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
          ${S(u,`days`)}
          <div class="da-presets">
            <button type="button" class="ghost day-mini-btn" data-preset="all">Tutti</button>
            <button type="button" class="ghost day-mini-btn" data-preset="weekdays">Lun–Ven</button>
            <button type="button" class="ghost day-mini-btn" data-preset="weekend">Weekend</button>
          </div>
        </div>
      </form>
    </section>

    <section class="card">
      <h2>Gestisci attività (${r.activities.length})</h2>
      ${r.activities.length?`<div class="stack">
              ${r.activities.map((e,t)=>r.editingId===e.id?`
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
                        <span class="muted">${v(c(e.days_of_week))}${e.is_active===!1?` · In pausa`:``}</span>
                      </div>
                      ${O(e,r)}
                      <div class="da-manage-actions">
                        <button type="button" class="ghost day-mini-btn" data-da-move="${e.id}" data-dir="-1" ${t===0?`disabled`:``} aria-label="Sposta su">↑</button>
                        <button type="button" class="ghost day-mini-btn" data-da-move="${e.id}" data-dir="1" ${t===r.activities.length-1?`disabled`:``} aria-label="Sposta giù">↓</button>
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
  `,n.querySelector(`#da-prev-day`).addEventListener(`click`,()=>{r.selectedDate=s(r.selectedDate,-1),k(t,n,r)}),n.querySelector(`#da-next-day`).addEventListener(`click`,()=>{r.selectedDate=s(r.selectedDate,1),k(t,n,r)}),n.querySelector(`#da-today`)?.addEventListener(`click`,()=>{r.selectedDate=l(),k(t,n,r)}),n.querySelector(`#da-date`).addEventListener(`change`,e=>{e.target.value&&(r.selectedDate=e.target.value,k(t,n,r))}),n.querySelector(`#da-show-unscheduled`)?.addEventListener(`change`,e=>{r.showUnscheduled=e.target.checked,k(t,n,r)}),n.querySelectorAll(`[data-da-toggle]`).forEach(e=>e.addEventListener(`change`,async()=>{r.error=``;try{await m(e.dataset.daToggle,r.selectedDate,e.checked),await E(r),D(t,r),k(t,n,r)}catch(e){r.error=`Errore: `+e.message,k(t,n,r)}}));let M=n.querySelector(`#da-add-form`);M.querySelectorAll(`[data-preset]`).forEach(e=>e.addEventListener(`click`,()=>w(M,e.dataset.preset,`days`))),M.addEventListener(`submit`,async e=>{e.preventDefault();let i=M.elements.title.value.trim();if(i){r.error=``;try{await g({title:i,color:M.elements.color.value||`#7fd6a0`,days_of_week:C(M,`days`),position:r.activities.length}),await E(r),D(t,r),k(t,n,r)}catch(e){r.error=`Errore: `+e.message,k(t,n,r)}}}),n.querySelectorAll(`[data-da-edit]`).forEach(e=>e.addEventListener(`click`,()=>{r.editingId=e.dataset.daEdit,k(t,n,r),n.querySelector(`[data-da-edit-form] input[name="title"]`)?.focus()})),n.querySelector(`[data-da-cancel-edit]`)?.addEventListener(`click`,()=>{r.editingId=null,k(t,n,r)});let N=n.querySelector(`[data-da-edit-form]`);N&&(N.querySelectorAll(`[data-edit-preset]`).forEach(e=>e.addEventListener(`click`,()=>w(N,e.dataset.editPreset,`edit_days`))),N.addEventListener(`submit`,async e=>{e.preventDefault();let i=N.dataset.daEditForm,a=N.elements.title.value.trim();if(a){r.error=``;try{await o(i,{title:a,color:N.elements.color.value||`#7fd6a0`,days_of_week:C(N,`edit_days`)}),r.editingId=null,await E(r),D(t,r),k(t,n,r)}catch(e){r.error=`Errore: `+e.message,k(t,n,r)}}})),n.querySelectorAll(`[data-da-active]`).forEach(e=>e.addEventListener(`click`,async()=>{r.error=``;try{await o(e.dataset.daActive,{is_active:e.dataset.val===`1`}),await E(r),D(t,r),k(t,n,r)}catch(e){r.error=`Errore: `+e.message,k(t,n,r)}})),n.querySelectorAll(`[data-da-move]`).forEach(e=>e.addEventListener(`click`,async()=>{let i=e.dataset.daMove,a=Number(e.dataset.dir),s=r.activities.findIndex(e=>e.id===i),c=s+a;if(s<0||c<0||c>=r.activities.length)return;let l=[...r.activities],[u]=l.splice(s,1);l.splice(c,0,u),r.error=``;try{await Promise.all(l.map((e,t)=>e.position===t?null:o(e.id,{position:t}))),await E(r),k(t,n,r)}catch(e){r.error=`Errore: `+e.message,k(t,n,r)}})),n.querySelectorAll(`[data-da-del]`).forEach(e=>e.addEventListener(`click`,async()=>{if(await y(`Eliminare questa attività giornaliera e tutto il suo storico?`)){r.error=``;try{await i(e.dataset.daDel),await E(r),D(t,r),k(t,n,r)}catch(e){r.error=`Errore: `+e.message,k(t,n,r)}}}))}export{T as renderDailyActivities};