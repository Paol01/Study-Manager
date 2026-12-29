import{Fn as e,Gn as t,Hn as n,In as r,Jn as i,Kn as a,Ln as o,M as s,Pt as c,Qn as l,Rn as u,Un as d,Vn as f,ct as p,jt as m,lt as h,p as g,qn as _,zn as v}from"./index-BTOgwDG8.js";import{t as y}from"./confirm-DxPpLno5.js";var b=[`domenica`,`lunedì`,`martedì`,`mercoledì`,`giovedì`,`venerdì`,`sabato`];function x(e){let[t,n,r]=e.split(`-`).map(Number);return`${b[new Date(t,n-1,r,12,0,0).getDay()]} ${r} ${i[n-1].toLowerCase()} ${t}`}function S(e,n=`days`){let i=new Set(t(e));return`
    <div class="da-days-picker">
      ${r.map((e,t)=>`
        <label class="da-day-pill">
          <input type="checkbox" name="${l(n)}" value="${t}" ${i.has(t)?`checked`:``} />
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
  `;let t=e.querySelector(`#da-status`),n=e.querySelector(`#da-body`);try{let e={selectedDate:_(),activities:[],logs:[],logMap:new Map,showUnscheduled:!1,editingId:null,error:``};await E(e),D(t,e),k(t,n,e)}catch(e){let r=e.message||String(e);t.textContent=`Errore: `+r,/daily_activit/i.test(r)&&(n.innerHTML=`
        <section class="card">
          <p class="muted">Tabella <code>daily_activities</code> non ancora creata su Supabase. Esegui lo script <code>supabase/daily_activities.sql</code> nell’SQL Editor di Supabase e ricarica la pagina.</p>
        </section>
      `)}}async function E(e){let[t,n]=await Promise.all([p(),h()]);e.activities=t,e.logs=n,e.logMap=u(n)}function D(e,t){let r=_(),i=t.activities.filter(e=>n(e,r)),a=i.filter(e=>d(t.logMap,e.id,r)).length,s=t.activities.filter(e=>e.is_active!==!1),c=t.activities.length-s.length;e.textContent=t.activities.length?`${s.length} attive${c?` · ${c} in pausa`:``}`:`Nessuna attività: creane una qui sotto`;let l=e.closest(`.da-page`)?.querySelector(`#da-stats`);if(!l||(l.hidden=!t.activities.length,l.hidden))return;let u=v(t.activities,t.logMap,r,7),f=Math.max(0,...s.map(e=>o(e,t.logMap,r)));l.innerHTML=`
    <span><strong>${a}/${i.length}</strong> oggi</span>
    <span><strong>${u==null?`—`:u+`%`}</strong> ultimi 7 giorni</span>
    <span><strong>${f}</strong> serie migliore</span>
  `}function O(e,t){let n=o(e,t.logMap,_());return n>=2?`<span class="badge da-streak" title="Giorni previsti completati di fila">${n} di fila</span>`:``}function k(t,r,i){let o=i.selectedDate,u=o===_(),p=i.activities.filter(e=>e.is_active!==!1),h=p.filter(e=>n(e,o)),v=p.filter(e=>!n(e,o)),b=i.activities.filter(e=>!n(e,o)&&d(i.logMap,e.id,o)),T=i.showUnscheduled?[...h,...v,...b.filter(e=>e.is_active===!1)]:[...h,...b],A=h.filter(e=>d(i.logMap,e.id,o)).length,j=h.length?Math.round(A/h.length*100):0;r.innerHTML=`
    ${i.error?`<p class="muted tt-err">${l(i.error)}</p>`:``}
    <div class="bento-main-split">
    <div class="bento-col">
    <section class="card">
      <div class="da-date-bar">
        <div class="da-date-nav">
          <button type="button" class="ghost day-mini-btn" id="da-prev-day" aria-label="Giorno precedente">‹</button>
          <input type="date" id="da-date" value="${l(o)}" aria-label="Seleziona giorno" />
          <button type="button" class="ghost day-mini-btn" id="da-next-day" aria-label="Giorno successivo">›</button>
          ${u?``:`<button type="button" class="ghost day-mini-btn" id="da-today">Oggi</button>`}
        </div>
      </div>

      <div class="da-day-head">
        <h2>${u?`Oggi · `:``}${l(x(o))}</h2>
        <span class="badge">${A}/${h.length} previste</span>
      </div>

      ${h.length?`<div class="pr">
              <div class="pb"><i style="width:${j}%;background:#6fd49b"></i></div>
              <span>${j}%</span>
            </div>`:``}

      ${T.length?`<ul class="da-checklist">
              ${T.map(e=>{let t=d(i.logMap,e.id,o),r=n(e,o);return`
                    <li class="da-item${t?` done`:``}" style="--c:${l(e.color||`#7fd6a0`)}">
                      <label class="da-item-label">
                        <input type="checkbox" data-da-toggle="${e.id}" ${t?`checked`:``} />
                        <span class="dot" style="background:${l(e.color||`#7fd6a0`)}"></span>
                        <span class="da-item-title">${l(e.title)}</span>
                      </label>
                      ${r?``:`<span class="badge">Fuori programma</span>`}
                      ${u?O(e,i):``}
                      <span class="muted da-days-badge">${l(f(e.days_of_week))}</span>
                    </li>
                  `}).join(``)}
            </ul>`:`<p class="muted">Nessuna attività prevista per questo giorno. Aggiungine una qui sotto!</p>`}

      ${v.length?`<label class="da-show-extra">
              <input type="checkbox" id="da-show-unscheduled" ${i.showUnscheduled?`checked`:``} />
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
      <h2>Gestisci attività (${i.activities.length})</h2>
      ${i.activities.length?`<div class="stack">
              ${i.activities.map((e,t)=>i.editingId===e.id?`
                      <form class="da-manage-card da-edit-form stack" data-da-edit-form="${e.id}" style="--c:${l(e.color||`#7fd6a0`)}">
                        <div class="row">
                          <input type="color" name="color" value="${l(e.color||`#7fd6a0`)}" class="da-color-inp" aria-label="Colore" />
                          <input type="text" name="title" value="${l(e.title)}" required aria-label="Nome attività" />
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
                    <div class="da-manage-row${e.is_active===!1?` paused`:``}" style="--c:${l(e.color||`#7fd6a0`)}">
                      <span class="dot" style="background:${l(e.color||`#7fd6a0`)}"></span>
                      <div class="da-manage-info">
                        <strong>${l(e.title)}</strong>
                        <span class="muted">${l(f(e.days_of_week))}${e.is_active===!1?` · In pausa`:``}</span>
                      </div>
                      ${O(e,i)}
                      <div class="da-manage-actions">
                        <button type="button" class="ghost day-mini-btn" data-da-move="${e.id}" data-dir="-1" ${t===0?`disabled`:``} aria-label="Sposta su">↑</button>
                        <button type="button" class="ghost day-mini-btn" data-da-move="${e.id}" data-dir="1" ${t===i.activities.length-1?`disabled`:``} aria-label="Sposta giù">↓</button>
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
  `,r.querySelector(`#da-prev-day`).addEventListener(`click`,()=>{i.selectedDate=a(i.selectedDate,-1),k(t,r,i)}),r.querySelector(`#da-next-day`).addEventListener(`click`,()=>{i.selectedDate=a(i.selectedDate,1),k(t,r,i)}),r.querySelector(`#da-today`)?.addEventListener(`click`,()=>{i.selectedDate=_(),k(t,r,i)}),r.querySelector(`#da-date`).addEventListener(`change`,e=>{e.target.value&&(i.selectedDate=e.target.value,k(t,r,i))}),r.querySelector(`#da-show-unscheduled`)?.addEventListener(`change`,e=>{i.showUnscheduled=e.target.checked,k(t,r,i)}),r.querySelectorAll(`[data-da-toggle]`).forEach(e=>e.addEventListener(`change`,async()=>{i.error=``;try{await m(e.dataset.daToggle,i.selectedDate,e.checked),await E(i),D(t,i),k(t,r,i)}catch(e){i.error=`Errore: `+e.message,k(t,r,i)}}));let M=r.querySelector(`#da-add-form`);M.querySelectorAll(`[data-preset]`).forEach(e=>e.addEventListener(`click`,()=>w(M,e.dataset.preset,`days`))),M.addEventListener(`submit`,async e=>{e.preventDefault();let n=M.elements.title.value.trim();if(n){i.error=``;try{await g({title:n,color:M.elements.color.value||`#7fd6a0`,days_of_week:C(M,`days`),position:i.activities.length}),await E(i),D(t,i),k(t,r,i)}catch(e){i.error=`Errore: `+e.message,k(t,r,i)}}}),r.querySelectorAll(`[data-da-edit]`).forEach(e=>e.addEventListener(`click`,()=>{i.editingId=e.dataset.daEdit,k(t,r,i),r.querySelector(`[data-da-edit-form] input[name="title"]`)?.focus()})),r.querySelector(`[data-da-cancel-edit]`)?.addEventListener(`click`,()=>{i.editingId=null,k(t,r,i)});let N=r.querySelector(`[data-da-edit-form]`);N&&(N.querySelectorAll(`[data-edit-preset]`).forEach(e=>e.addEventListener(`click`,()=>w(N,e.dataset.editPreset,`edit_days`))),N.addEventListener(`submit`,async e=>{e.preventDefault();let n=N.dataset.daEditForm,a=N.elements.title.value.trim();if(a){i.error=``;try{await c(n,{title:a,color:N.elements.color.value||`#7fd6a0`,days_of_week:C(N,`edit_days`)}),i.editingId=null,await E(i),D(t,i),k(t,r,i)}catch(e){i.error=`Errore: `+e.message,k(t,r,i)}}})),r.querySelectorAll(`[data-da-active]`).forEach(e=>e.addEventListener(`click`,async()=>{i.error=``;try{await c(e.dataset.daActive,{is_active:e.dataset.val===`1`}),await E(i),D(t,i),k(t,r,i)}catch(e){i.error=`Errore: `+e.message,k(t,r,i)}})),r.querySelectorAll(`[data-da-move]`).forEach(e=>e.addEventListener(`click`,async()=>{let n=e.dataset.daMove,a=Number(e.dataset.dir),o=i.activities.findIndex(e=>e.id===n),s=o+a;if(o<0||s<0||s>=i.activities.length)return;let l=[...i.activities],[u]=l.splice(o,1);l.splice(s,0,u),i.error=``;try{await Promise.all(l.map((e,t)=>e.position===t?null:c(e.id,{position:t}))),await E(i),k(t,r,i)}catch(e){i.error=`Errore: `+e.message,k(t,r,i)}})),r.querySelectorAll(`[data-da-del]`).forEach(e=>e.addEventListener(`click`,async()=>{if(await y(`Eliminare questa attività giornaliera e tutto il suo storico?`)){i.error=``;try{await s(e.dataset.daDel),await E(i),D(t,i),k(t,r,i)}catch(e){i.error=`Errore: `+e.message,k(t,r,i)}}}))}export{T as renderDailyActivities};