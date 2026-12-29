import{Bn as e,Gn as t,Hn as n,Kn as r,M as i,Pt as a,Qn as o,Un as s,Vn as c,Xn as l,Yn as u,Zn as d,ct as f,jt as p,lt as m,nr as h,p as g,qn as _,zn as v}from"./index-CKf_7Zfm.js";import{t as y}from"./confirm-CvY14wMW.js";var b=[`domenica`,`lunedì`,`martedì`,`mercoledì`,`giovedì`,`venerdì`,`sabato`];function x(e){let[t,n,r]=e.split(`-`).map(Number);return`${b[new Date(t,n-1,r,12,0,0).getDay()]} ${r} ${o[n-1].toLowerCase()} ${t}`}function S(t,n=`days`){let r=new Set(u(t));return`
    <div class="da-days-picker">
      ${e.map((e,t)=>`
        <label class="da-day-pill">
          <input type="checkbox" name="${h(n)}" value="${t}" ${r.has(t)?`checked`:``} />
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
  `;let t=e.querySelector(`#da-status`),n=e.querySelector(`#da-body`);try{let e={selectedDate:d(),activities:[],logs:[],logMap:new Map,showUnscheduled:!1,editingId:null,error:``};await E(e),D(t,e),k(t,n,e)}catch(e){let r=e.message||String(e);t.textContent=`Errore: `+r,/daily_activit/i.test(r)&&(n.innerHTML=`
        <section class="card">
          <p class="muted">Tabella <code>daily_activities</code> non ancora creata su Supabase. Esegui lo script <code>supabase/daily_activities.sql</code> nell’SQL Editor di Supabase e ricarica la pagina.</p>
        </section>
      `)}}async function E(e){let[t,r]=await Promise.all([f(),m()]);e.activities=t,e.logs=r,e.logMap=n(r)}function D(e,t){let n=d(),i=t.activities.filter(e=>r(e,n)),a=i.filter(e=>_(t.logMap,e.id,n)).length,o=t.activities.filter(e=>e.is_active!==!1),l=t.activities.length-o.length;e.textContent=t.activities.length?`${o.length} attive${l?` · ${l} in pausa`:``}`:`Nessuna attività: creane una qui sotto`;let u=e.closest(`.da-page`)?.querySelector(`#da-stats`);if(!u||(u.hidden=!t.activities.length,u.hidden))return;let f=s(t.activities,t.logMap,n,7),p=Math.max(0,...o.map(e=>c(e,t.logMap,n)));u.innerHTML=`
    <span><strong>${a}/${i.length}</strong> oggi</span>
    <span><strong>${f==null?`—`:f+`%`}</strong> ultimi 7 giorni</span>
    <span><strong>${p}</strong> serie migliore</span>
  `}function O(e,t){let n=c(e,t.logMap,d());return n>=2?`<span class="badge da-streak" title="Giorni previsti completati di fila">${n} di fila</span>`:``}function k(e,n,o){let s=o.selectedDate,c=s===d(),u=o.activities.filter(e=>e.is_active!==!1),f=u.filter(e=>r(e,s)),m=u.filter(e=>!r(e,s)),b=o.activities.filter(e=>!r(e,s)&&_(o.logMap,e.id,s)),T=o.showUnscheduled?[...f,...m,...b.filter(e=>e.is_active===!1)]:[...f,...b],A=f.filter(e=>_(o.logMap,e.id,s)).length,j=f.length?Math.round(A/f.length*100):0;n.innerHTML=`
    ${o.error?`<p class="muted tt-err">${h(o.error)}</p>`:``}
    <div class="bento-main-split">
    <div class="bento-col">
    <section class="card">
      <div class="da-date-bar">
        <div class="da-date-nav">
          <button type="button" class="ghost day-mini-btn" id="da-prev-day" aria-label="Giorno precedente">‹</button>
          <input type="date" id="da-date" value="${h(s)}" aria-label="Seleziona giorno" />
          <button type="button" class="ghost day-mini-btn" id="da-next-day" aria-label="Giorno successivo">›</button>
          ${c?``:`<button type="button" class="ghost day-mini-btn" id="da-today">Oggi</button>`}
        </div>
      </div>

      <div class="da-day-head">
        <h2>${c?`Oggi · `:``}${h(x(s))}</h2>
        <span class="badge">${A}/${f.length} previste</span>
      </div>

      ${f.length?`<div class="pr">
              <div class="pb"><i style="width:${j}%;background:#6fd49b"></i></div>
              <span>${j}%</span>
            </div>`:``}

      ${T.length?`<ul class="da-checklist">
              ${T.map(e=>{let n=_(o.logMap,e.id,s),i=r(e,s);return`
                    <li class="da-item${n?` done`:``}" style="--c:${h(e.color||`#7fd6a0`)}">
                      <label class="da-item-label">
                        <input type="checkbox" data-da-toggle="${e.id}" ${n?`checked`:``} />
                        <span class="dot" style="background:${h(e.color||`#7fd6a0`)}"></span>
                        <span class="da-item-title">${h(e.title)}</span>
                      </label>
                      ${i?``:`<span class="badge">Fuori programma</span>`}
                      ${c?O(e,o):``}
                      <span class="muted da-days-badge">${h(t(e.days_of_week))}</span>
                    </li>
                  `}).join(``)}
            </ul>`:`<p class="muted">Nessuna attività prevista per questo giorno. Aggiungine una qui sotto!</p>`}

      ${m.length?`<label class="da-show-extra">
              <input type="checkbox" id="da-show-unscheduled" ${o.showUnscheduled?`checked`:``} />
              <span class="muted">Mostra anche attività non previste oggi (${m.length})</span>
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
      <h2>Gestisci attività (${o.activities.length})</h2>
      ${o.activities.length?`<div class="stack">
              ${o.activities.map((e,n)=>o.editingId===e.id?`
                      <form class="da-manage-card da-edit-form stack" data-da-edit-form="${e.id}" style="--c:${h(e.color||`#7fd6a0`)}">
                        <div class="row">
                          <input type="color" name="color" value="${h(e.color||`#7fd6a0`)}" class="da-color-inp" aria-label="Colore" />
                          <input type="text" name="title" value="${h(e.title)}" required aria-label="Nome attività" />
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
                    <div class="da-manage-row${e.is_active===!1?` paused`:``}" style="--c:${h(e.color||`#7fd6a0`)}">
                      <span class="dot" style="background:${h(e.color||`#7fd6a0`)}"></span>
                      <div class="da-manage-info">
                        <strong>${h(e.title)}</strong>
                        <span class="muted">${h(t(e.days_of_week))}${e.is_active===!1?` · In pausa`:``}</span>
                      </div>
                      ${O(e,o)}
                      <div class="da-manage-actions">
                        <button type="button" class="ghost day-mini-btn" data-da-move="${e.id}" data-dir="-1" ${n===0?`disabled`:``} aria-label="Sposta su">↑</button>
                        <button type="button" class="ghost day-mini-btn" data-da-move="${e.id}" data-dir="1" ${n===o.activities.length-1?`disabled`:``} aria-label="Sposta giù">↓</button>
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
  `,n.querySelector(`#da-prev-day`).addEventListener(`click`,()=>{o.selectedDate=l(o.selectedDate,-1),k(e,n,o)}),n.querySelector(`#da-next-day`).addEventListener(`click`,()=>{o.selectedDate=l(o.selectedDate,1),k(e,n,o)}),n.querySelector(`#da-today`)?.addEventListener(`click`,()=>{o.selectedDate=d(),k(e,n,o)}),n.querySelector(`#da-date`).addEventListener(`change`,t=>{t.target.value&&(o.selectedDate=t.target.value,k(e,n,o))}),n.querySelector(`#da-show-unscheduled`)?.addEventListener(`change`,t=>{o.showUnscheduled=t.target.checked,k(e,n,o)}),n.querySelectorAll(`[data-da-toggle]`).forEach(t=>t.addEventListener(`change`,async()=>{o.error=``;try{await p(t.dataset.daToggle,o.selectedDate,t.checked),await E(o),D(e,o),k(e,n,o)}catch(t){o.error=`Errore: `+t.message,k(e,n,o)}}));let M=n.querySelector(`#da-add-form`);M.querySelectorAll(`[data-preset]`).forEach(e=>e.addEventListener(`click`,()=>w(M,e.dataset.preset,`days`))),M.addEventListener(`submit`,async t=>{t.preventDefault();let r=M.elements.title.value.trim();if(r){o.error=``;try{await g({title:r,color:M.elements.color.value||`#7fd6a0`,days_of_week:C(M,`days`),position:o.activities.length}),await E(o),D(e,o),k(e,n,o)}catch(t){o.error=`Errore: `+t.message,k(e,n,o)}}}),n.querySelectorAll(`[data-da-edit]`).forEach(t=>t.addEventListener(`click`,()=>{o.editingId=t.dataset.daEdit,k(e,n,o),n.querySelector(`[data-da-edit-form] input[name="title"]`)?.focus()})),n.querySelector(`[data-da-cancel-edit]`)?.addEventListener(`click`,()=>{o.editingId=null,k(e,n,o)});let N=n.querySelector(`[data-da-edit-form]`);N&&(N.querySelectorAll(`[data-edit-preset]`).forEach(e=>e.addEventListener(`click`,()=>w(N,e.dataset.editPreset,`edit_days`))),N.addEventListener(`submit`,async t=>{t.preventDefault();let r=N.dataset.daEditForm,i=N.elements.title.value.trim();if(i){o.error=``;try{await a(r,{title:i,color:N.elements.color.value||`#7fd6a0`,days_of_week:C(N,`edit_days`)}),o.editingId=null,await E(o),D(e,o),k(e,n,o)}catch(t){o.error=`Errore: `+t.message,k(e,n,o)}}})),n.querySelectorAll(`[data-da-active]`).forEach(t=>t.addEventListener(`click`,async()=>{o.error=``;try{await a(t.dataset.daActive,{is_active:t.dataset.val===`1`}),await E(o),D(e,o),k(e,n,o)}catch(t){o.error=`Errore: `+t.message,k(e,n,o)}})),n.querySelectorAll(`[data-da-move]`).forEach(t=>t.addEventListener(`click`,async()=>{let r=t.dataset.daMove,i=Number(t.dataset.dir),s=o.activities.findIndex(e=>e.id===r),c=s+i;if(s<0||c<0||c>=o.activities.length)return;let l=[...o.activities],[u]=l.splice(s,1);l.splice(c,0,u),o.error=``;try{await Promise.all(l.map((e,t)=>e.position===t?null:a(e.id,{position:t}))),await E(o),k(e,n,o)}catch(t){o.error=`Errore: `+t.message,k(e,n,o)}})),n.querySelectorAll(`[data-da-del]`).forEach(t=>t.addEventListener(`click`,async()=>{if(await y(`Eliminare questa attività giornaliera e tutto il suo storico?`)){o.error=``;try{await i(t.dataset.daDel),await E(o),D(e,o),k(e,n,o)}catch(t){o.error=`Errore: `+t.message,k(e,n,o)}}}))}export{T as renderDailyActivities};