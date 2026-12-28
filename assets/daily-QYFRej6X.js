import{An as e,At as t,Bn as n,Fn as r,Hn as i,In as a,Kn as o,Ln as s,M as c,Mn as l,Nn as u,Nt as d,Vn as f,ct as p,jn as m,kn as h,lt as g,p as _,zn as v}from"./index-dw-Rez_A.js";import{t as y}from"./confirm-uSADZOJc.js";var b=[`domenica`,`lunedì`,`martedì`,`mercoledì`,`giovedì`,`venerdì`,`sabato`];function x(e){let[t,n,r]=e.split(`-`).map(Number);return`${b[new Date(t,n-1,r,12,0,0).getDay()]} ${r} ${i[n-1].toLowerCase()} ${t}`}function S(t,n=`days`){let r=new Set(v(t));return`
    <div class="da-days-picker">
      ${e.map((e,t)=>`
        <label class="da-day-pill">
          <input type="checkbox" name="${o(n)}" value="${t}" ${r.has(t)?`checked`:``} />
          <span>${e}</span>
        </label>
      `).join(``)}
    </div>
  `}function C(e,t=`days`){let n=[...e.querySelectorAll(`input[name="${t}"]:checked`)].map(e=>Number(e.value));return n.length?n:[...h]}function w(e,t,n=`days`){let r=t===`weekdays`?new Set([0,1,2,3,4]):t===`weekend`?new Set([5,6]):new Set(h);e.querySelectorAll(`input[name="${n}"]`).forEach(e=>{e.checked=r.has(Number(e.value))})}async function T(e){e.innerHTML=`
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
  `;let t=e.querySelector(`#da-status`),n=e.querySelector(`#da-body`);try{let e={selectedDate:f(),activities:[],logs:[],logMap:new Map,showUnscheduled:!1,editingId:null,error:``};await E(e),D(t,e),k(t,n,e)}catch(e){let r=e.message||String(e);t.textContent=`Errore: `+r,/daily_activit/i.test(r)&&(n.innerHTML=`
        <section class="card">
          <p class="muted">Tabella <code>daily_activities</code> non ancora creata su Supabase. Esegui lo script <code>supabase/daily_activities.sql</code> nell’SQL Editor di Supabase e ricarica la pagina.</p>
        </section>
      `)}}async function E(e){let[t,n]=await Promise.all([p(),g()]);e.activities=t,e.logs=n,e.logMap=l(n)}function D(e,t){let n=f(),r=t.activities.filter(e=>a(e,n)),i=r.filter(e=>s(t.logMap,e.id,n)).length,o=t.activities.filter(e=>e.is_active!==!1),c=t.activities.length-o.length;e.textContent=t.activities.length?`${o.length} attive${c?` · ${c} in pausa`:``}`:`Nessuna attività: creane una qui sotto`;let l=e.closest(`.da-page`)?.querySelector(`#da-stats`);if(!l||(l.hidden=!t.activities.length,l.hidden))return;let d=u(t.activities,t.logMap,n,7),p=Math.max(0,...o.map(e=>m(e,t.logMap,n)));l.innerHTML=`
    <span><strong>${i}/${r.length}</strong> oggi</span>
    <span><strong>${d==null?`—`:d+`%`}</strong> ultimi 7 giorni</span>
    <span><strong>${p}</strong> serie migliore</span>
  `}function O(e,t){let n=m(e,t.logMap,f());return n>=2?`<span class="badge da-streak" title="Giorni previsti completati di fila">${n} di fila</span>`:``}function k(e,i,l){let u=l.selectedDate,p=u===f(),m=l.activities.filter(e=>e.is_active!==!1),g=m.filter(e=>a(e,u)),v=m.filter(e=>!a(e,u)),b=l.activities.filter(e=>!a(e,u)&&s(l.logMap,e.id,u)),T=l.showUnscheduled?[...g,...v,...b.filter(e=>e.is_active===!1)]:[...g,...b],A=g.filter(e=>s(l.logMap,e.id,u)).length,j=g.length?Math.round(A/g.length*100):0;i.innerHTML=`
    ${l.error?`<p class="muted tt-err">${o(l.error)}</p>`:``}
    <div class="bento-main-split">
    <div class="bento-col">
    <section class="card">
      <div class="da-date-bar">
        <div class="da-date-nav">
          <button type="button" class="ghost day-mini-btn" id="da-prev-day" aria-label="Giorno precedente">‹</button>
          <input type="date" id="da-date" value="${o(u)}" aria-label="Seleziona giorno" />
          <button type="button" class="ghost day-mini-btn" id="da-next-day" aria-label="Giorno successivo">›</button>
          ${p?``:`<button type="button" class="ghost day-mini-btn" id="da-today">Oggi</button>`}
        </div>
      </div>

      <div class="da-day-head">
        <h2>${p?`Oggi · `:``}${o(x(u))}</h2>
        <span class="badge">${A}/${g.length} previste</span>
      </div>

      ${g.length?`<div class="pr">
              <div class="pb"><i style="width:${j}%;background:#6fd49b"></i></div>
              <span>${j}%</span>
            </div>`:``}

      ${T.length?`<ul class="da-checklist">
              ${T.map(e=>{let t=s(l.logMap,e.id,u),n=a(e,u);return`
                    <li class="da-item${t?` done`:``}" style="--c:${o(e.color||`#7fd6a0`)}">
                      <label class="da-item-label">
                        <input type="checkbox" data-da-toggle="${e.id}" ${t?`checked`:``} />
                        <span class="dot" style="background:${o(e.color||`#7fd6a0`)}"></span>
                        <span class="da-item-title">${o(e.title)}</span>
                      </label>
                      ${n?``:`<span class="badge">Fuori programma</span>`}
                      ${p?O(e,l):``}
                      <span class="muted da-days-badge">${o(r(e.days_of_week))}</span>
                    </li>
                  `}).join(``)}
            </ul>`:`<p class="muted">Nessuna attività prevista per questo giorno. Aggiungine una qui sotto!</p>`}

      ${v.length?`<label class="da-show-extra">
              <input type="checkbox" id="da-show-unscheduled" ${l.showUnscheduled?`checked`:``} />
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
          ${S(h,`days`)}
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
              ${l.activities.map((e,t)=>l.editingId===e.id?`
                      <form class="da-manage-card da-edit-form stack" data-da-edit-form="${e.id}" style="--c:${o(e.color||`#7fd6a0`)}">
                        <div class="row">
                          <input type="color" name="color" value="${o(e.color||`#7fd6a0`)}" class="da-color-inp" aria-label="Colore" />
                          <input type="text" name="title" value="${o(e.title)}" required aria-label="Nome attività" />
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
                    <div class="da-manage-row${e.is_active===!1?` paused`:``}" style="--c:${o(e.color||`#7fd6a0`)}">
                      <span class="dot" style="background:${o(e.color||`#7fd6a0`)}"></span>
                      <div class="da-manage-info">
                        <strong>${o(e.title)}</strong>
                        <span class="muted">${o(r(e.days_of_week))}${e.is_active===!1?` · In pausa`:``}</span>
                      </div>
                      ${O(e,l)}
                      <div class="da-manage-actions">
                        <button type="button" class="ghost day-mini-btn" data-da-move="${e.id}" data-dir="-1" ${t===0?`disabled`:``} aria-label="Sposta su">↑</button>
                        <button type="button" class="ghost day-mini-btn" data-da-move="${e.id}" data-dir="1" ${t===l.activities.length-1?`disabled`:``} aria-label="Sposta giù">↓</button>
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
  `,i.querySelector(`#da-prev-day`).addEventListener(`click`,()=>{l.selectedDate=n(l.selectedDate,-1),k(e,i,l)}),i.querySelector(`#da-next-day`).addEventListener(`click`,()=>{l.selectedDate=n(l.selectedDate,1),k(e,i,l)}),i.querySelector(`#da-today`)?.addEventListener(`click`,()=>{l.selectedDate=f(),k(e,i,l)}),i.querySelector(`#da-date`).addEventListener(`change`,t=>{t.target.value&&(l.selectedDate=t.target.value,k(e,i,l))}),i.querySelector(`#da-show-unscheduled`)?.addEventListener(`change`,t=>{l.showUnscheduled=t.target.checked,k(e,i,l)}),i.querySelectorAll(`[data-da-toggle]`).forEach(n=>n.addEventListener(`change`,async()=>{l.error=``;try{await t(n.dataset.daToggle,l.selectedDate,n.checked),await E(l),D(e,l),k(e,i,l)}catch(t){l.error=`Errore: `+t.message,k(e,i,l)}}));let M=i.querySelector(`#da-add-form`);M.querySelectorAll(`[data-preset]`).forEach(e=>e.addEventListener(`click`,()=>w(M,e.dataset.preset,`days`))),M.addEventListener(`submit`,async t=>{t.preventDefault();let n=M.elements.title.value.trim();if(n){l.error=``;try{await _({title:n,color:M.elements.color.value||`#7fd6a0`,days_of_week:C(M,`days`),position:l.activities.length}),await E(l),D(e,l),k(e,i,l)}catch(t){l.error=`Errore: `+t.message,k(e,i,l)}}}),i.querySelectorAll(`[data-da-edit]`).forEach(t=>t.addEventListener(`click`,()=>{l.editingId=t.dataset.daEdit,k(e,i,l),i.querySelector(`[data-da-edit-form] input[name="title"]`)?.focus()})),i.querySelector(`[data-da-cancel-edit]`)?.addEventListener(`click`,()=>{l.editingId=null,k(e,i,l)});let N=i.querySelector(`[data-da-edit-form]`);N&&(N.querySelectorAll(`[data-edit-preset]`).forEach(e=>e.addEventListener(`click`,()=>w(N,e.dataset.editPreset,`edit_days`))),N.addEventListener(`submit`,async t=>{t.preventDefault();let n=N.dataset.daEditForm,r=N.elements.title.value.trim();if(r){l.error=``;try{await d(n,{title:r,color:N.elements.color.value||`#7fd6a0`,days_of_week:C(N,`edit_days`)}),l.editingId=null,await E(l),D(e,l),k(e,i,l)}catch(t){l.error=`Errore: `+t.message,k(e,i,l)}}})),i.querySelectorAll(`[data-da-active]`).forEach(t=>t.addEventListener(`click`,async()=>{l.error=``;try{await d(t.dataset.daActive,{is_active:t.dataset.val===`1`}),await E(l),D(e,l),k(e,i,l)}catch(t){l.error=`Errore: `+t.message,k(e,i,l)}})),i.querySelectorAll(`[data-da-move]`).forEach(t=>t.addEventListener(`click`,async()=>{let n=t.dataset.daMove,r=Number(t.dataset.dir),a=l.activities.findIndex(e=>e.id===n),o=a+r;if(a<0||o<0||o>=l.activities.length)return;let s=[...l.activities],[c]=s.splice(a,1);s.splice(o,0,c),l.error=``;try{await Promise.all(s.map((e,t)=>e.position===t?null:d(e.id,{position:t}))),await E(l),k(e,i,l)}catch(t){l.error=`Errore: `+t.message,k(e,i,l)}})),i.querySelectorAll(`[data-da-del]`).forEach(t=>t.addEventListener(`click`,async()=>{if(await y(`Eliminare questa attività giornaliera e tutto il suo storico?`)){l.error=``;try{await c(t.dataset.daDel),await E(l),D(e,l),k(e,i,l)}catch(t){l.error=`Errore: `+t.message,k(e,i,l)}}}))}export{T as renderDailyActivities};