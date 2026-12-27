import{Cn as e,Dn as t,M as n,Mn as r,Mt as i,Nn as a,On as o,Pn as s,Rn as c,Sn as l,Tn as u,ct as d,jn as f,kn as p,kt as m,lt as h,p as g,wn as _,xn as v}from"./index-f9FE3Rh0.js";import{t as y}from"./confirm-guJeu356.js";var b=[`domenica`,`lunedì`,`martedì`,`mercoledì`,`giovedì`,`venerdì`,`sabato`];function x(e){let[t,n,r]=e.split(`-`).map(Number);return`${b[new Date(t,n-1,r,12,0,0).getDay()]} ${r} ${s[n-1].toLowerCase()} ${t}`}function S(e,t=`days`){let n=new Set(f(e));return`
    <div class="da-days-picker">
      ${l.map((e,r)=>`
        <label class="da-day-pill">
          <input type="checkbox" name="${c(t)}" value="${r}" ${n.has(r)?`checked`:``} />
          <span>${e}</span>
        </label>
      `).join(``)}
    </div>
  `}function C(e,t=`days`){let n=[...e.querySelectorAll(`input[name="${t}"]:checked`)].map(e=>Number(e.value));return n.length?n:[...v]}function w(e,t,n=`days`){let r=t===`weekdays`?new Set([0,1,2,3,4]):t===`weekend`?new Set([5,6]):new Set(v);e.querySelectorAll(`input[name="${n}"]`).forEach(e=>{e.checked=r.has(Number(e.value))})}async function T(e){e.innerHTML=`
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
  `;let t=e.querySelector(`#da-status`),n=e.querySelector(`#da-body`);try{let e={selectedDate:a(),activities:[],logs:[],logMap:new Map,showUnscheduled:!1,editingId:null,error:``};await E(e),D(t,e),k(t,n,e)}catch(e){let r=e.message||String(e);t.textContent=`Errore: `+r,/daily_activit/i.test(r)&&(n.innerHTML=`
        <section class="card">
          <p class="muted">Tabella <code>daily_activities</code> non ancora creata su Supabase. Esegui lo script <code>supabase/daily_activities.sql</code> nell’SQL Editor di Supabase e ricarica la pagina.</p>
        </section>
      `)}}async function E(e){let[t,n]=await Promise.all([d(),h()]);e.activities=t,e.logs=n,e.logMap=_(n)}function D(t,n){let r=a(),i=n.activities.filter(e=>o(e,r)),s=i.filter(e=>p(n.logMap,e.id,r)).length,c=n.activities.filter(e=>e.is_active!==!1),l=n.activities.length-c.length;t.textContent=n.activities.length?`${c.length} attive${l?` · ${l} in pausa`:``}`:`Nessuna attività: creane una qui sotto`;let d=t.closest(`.da-page`)?.querySelector(`#da-stats`);if(!d||(d.hidden=!n.activities.length,d.hidden))return;let f=u(n.activities,n.logMap,r,7),m=Math.max(0,...c.map(t=>e(t,n.logMap,r)));d.innerHTML=`
    <span><strong>${s}/${i.length}</strong> oggi</span>
    <span><strong>${f==null?`—`:f+`%`}</strong> ultimi 7 giorni</span>
    <span><strong>${m}</strong> serie migliore</span>
  `}function O(t,n){let r=e(t,n.logMap,a());return r>=2?`<span class="badge da-streak" title="Giorni previsti completati di fila">${r} di fila</span>`:``}function k(e,s,l){let u=l.selectedDate,d=u===a(),f=l.activities.filter(e=>e.is_active!==!1),h=f.filter(e=>o(e,u)),_=f.filter(e=>!o(e,u)),b=l.activities.filter(e=>!o(e,u)&&p(l.logMap,e.id,u)),T=l.showUnscheduled?[...h,..._,...b.filter(e=>e.is_active===!1)]:[...h,...b],A=h.filter(e=>p(l.logMap,e.id,u)).length,j=h.length?Math.round(A/h.length*100):0;s.innerHTML=`
    ${l.error?`<p class="muted tt-err">${c(l.error)}</p>`:``}
    <div class="bento-main-split">
    <div class="bento-col">
    <section class="card">
      <div class="da-date-bar">
        <div class="da-date-nav">
          <button type="button" class="ghost day-mini-btn" id="da-prev-day" aria-label="Giorno precedente">‹</button>
          <input type="date" id="da-date" value="${c(u)}" aria-label="Seleziona giorno" />
          <button type="button" class="ghost day-mini-btn" id="da-next-day" aria-label="Giorno successivo">›</button>
          ${d?``:`<button type="button" class="ghost day-mini-btn" id="da-today">Oggi</button>`}
        </div>
      </div>

      <div class="da-day-head">
        <h2>${d?`Oggi · `:``}${c(x(u))}</h2>
        <span class="badge">${A}/${h.length} previste</span>
      </div>

      ${h.length?`<div class="pr">
              <div class="pb"><i style="width:${j}%;background:#6fd49b"></i></div>
              <span>${j}%</span>
            </div>`:``}

      ${T.length?`<ul class="da-checklist">
              ${T.map(e=>{let n=p(l.logMap,e.id,u),r=o(e,u);return`
                    <li class="da-item${n?` done`:``}" style="--c:${c(e.color||`#7fd6a0`)}">
                      <label class="da-item-label">
                        <input type="checkbox" data-da-toggle="${e.id}" ${n?`checked`:``} />
                        <span class="dot" style="background:${c(e.color||`#7fd6a0`)}"></span>
                        <span class="da-item-title">${c(e.title)}</span>
                      </label>
                      ${r?``:`<span class="badge">Fuori programma</span>`}
                      ${d?O(e,l):``}
                      <span class="muted da-days-badge">${c(t(e.days_of_week))}</span>
                    </li>
                  `}).join(``)}
            </ul>`:`<p class="muted">Nessuna attività prevista per questo giorno. Aggiungine una qui sotto!</p>`}

      ${_.length?`<label class="da-show-extra">
              <input type="checkbox" id="da-show-unscheduled" ${l.showUnscheduled?`checked`:``} />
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
          ${S(v,`days`)}
          <div class="da-presets">
            <button type="button" class="ghost day-mini-btn" data-preset="all">Tutti</button>
            <button type="button" class="ghost day-mini-btn" data-preset="weekdays">Lun–Ven</button>
            <button type="button" class="ghost day-mini-btn" data-preset="weekend">Weekend</button>
          </div>
        </div>
      </form>
    </section>

    <section class="card">
      <h2>Gestisci attività (${l.activities.length})</h2>
      ${l.activities.length?`<div class="stack">
              ${l.activities.map((e,n)=>l.editingId===e.id?`
                      <form class="da-manage-card da-edit-form stack" data-da-edit-form="${e.id}" style="--c:${c(e.color||`#7fd6a0`)}">
                        <div class="row">
                          <input type="color" name="color" value="${c(e.color||`#7fd6a0`)}" class="da-color-inp" aria-label="Colore" />
                          <input type="text" name="title" value="${c(e.title)}" required aria-label="Nome attività" />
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
                    <div class="da-manage-row${e.is_active===!1?` paused`:``}" style="--c:${c(e.color||`#7fd6a0`)}">
                      <span class="dot" style="background:${c(e.color||`#7fd6a0`)}"></span>
                      <div class="da-manage-info">
                        <strong>${c(e.title)}</strong>
                        <span class="muted">${c(t(e.days_of_week))}${e.is_active===!1?` · In pausa`:``}</span>
                      </div>
                      ${O(e,l)}
                      <div class="da-manage-actions">
                        <button type="button" class="ghost day-mini-btn" data-da-move="${e.id}" data-dir="-1" ${n===0?`disabled`:``} aria-label="Sposta su">↑</button>
                        <button type="button" class="ghost day-mini-btn" data-da-move="${e.id}" data-dir="1" ${n===l.activities.length-1?`disabled`:``} aria-label="Sposta giù">↓</button>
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
  `,s.querySelector(`#da-prev-day`).addEventListener(`click`,()=>{l.selectedDate=r(l.selectedDate,-1),k(e,s,l)}),s.querySelector(`#da-next-day`).addEventListener(`click`,()=>{l.selectedDate=r(l.selectedDate,1),k(e,s,l)}),s.querySelector(`#da-today`)?.addEventListener(`click`,()=>{l.selectedDate=a(),k(e,s,l)}),s.querySelector(`#da-date`).addEventListener(`change`,t=>{t.target.value&&(l.selectedDate=t.target.value,k(e,s,l))}),s.querySelector(`#da-show-unscheduled`)?.addEventListener(`change`,t=>{l.showUnscheduled=t.target.checked,k(e,s,l)}),s.querySelectorAll(`[data-da-toggle]`).forEach(t=>t.addEventListener(`change`,async()=>{l.error=``;try{await m(t.dataset.daToggle,l.selectedDate,t.checked),await E(l),D(e,l),k(e,s,l)}catch(t){l.error=`Errore: `+t.message,k(e,s,l)}}));let M=s.querySelector(`#da-add-form`);M.querySelectorAll(`[data-preset]`).forEach(e=>e.addEventListener(`click`,()=>w(M,e.dataset.preset,`days`))),M.addEventListener(`submit`,async t=>{t.preventDefault();let n=M.elements.title.value.trim();if(n){l.error=``;try{await g({title:n,color:M.elements.color.value||`#7fd6a0`,days_of_week:C(M,`days`),position:l.activities.length}),await E(l),D(e,l),k(e,s,l)}catch(t){l.error=`Errore: `+t.message,k(e,s,l)}}}),s.querySelectorAll(`[data-da-edit]`).forEach(t=>t.addEventListener(`click`,()=>{l.editingId=t.dataset.daEdit,k(e,s,l),s.querySelector(`[data-da-edit-form] input[name="title"]`)?.focus()})),s.querySelector(`[data-da-cancel-edit]`)?.addEventListener(`click`,()=>{l.editingId=null,k(e,s,l)});let N=s.querySelector(`[data-da-edit-form]`);N&&(N.querySelectorAll(`[data-edit-preset]`).forEach(e=>e.addEventListener(`click`,()=>w(N,e.dataset.editPreset,`edit_days`))),N.addEventListener(`submit`,async t=>{t.preventDefault();let n=N.dataset.daEditForm,r=N.elements.title.value.trim();if(r){l.error=``;try{await i(n,{title:r,color:N.elements.color.value||`#7fd6a0`,days_of_week:C(N,`edit_days`)}),l.editingId=null,await E(l),D(e,l),k(e,s,l)}catch(t){l.error=`Errore: `+t.message,k(e,s,l)}}})),s.querySelectorAll(`[data-da-active]`).forEach(t=>t.addEventListener(`click`,async()=>{l.error=``;try{await i(t.dataset.daActive,{is_active:t.dataset.val===`1`}),await E(l),D(e,l),k(e,s,l)}catch(t){l.error=`Errore: `+t.message,k(e,s,l)}})),s.querySelectorAll(`[data-da-move]`).forEach(t=>t.addEventListener(`click`,async()=>{let n=t.dataset.daMove,r=Number(t.dataset.dir),a=l.activities.findIndex(e=>e.id===n),o=a+r;if(a<0||o<0||o>=l.activities.length)return;let c=[...l.activities],[u]=c.splice(a,1);c.splice(o,0,u),l.error=``;try{await Promise.all(c.map((e,t)=>e.position===t?null:i(e.id,{position:t}))),await E(l),k(e,s,l)}catch(t){l.error=`Errore: `+t.message,k(e,s,l)}})),s.querySelectorAll(`[data-da-del]`).forEach(t=>t.addEventListener(`click`,async()=>{if(await y(`Eliminare questa attività giornaliera e tutto il suo storico?`)){l.error=``;try{await n(t.dataset.daDel),await E(l),D(e,l),k(e,s,l)}catch(t){l.error=`Errore: `+t.message,k(e,s,l)}}}))}export{T as renderDailyActivities};