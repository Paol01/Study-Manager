import{Fn as e,Hn as t,Jn as n,Ln as r,M as i,Mn as a,Nn as o,Pn as s,Pt as c,Rn as l,Un as u,Vn as d,Wn as f,ct as p,jn as m,jt as h,lt as g,p as _,zn as v}from"./index-8xkimYvo.js";import{t as y}from"./confirm-D7u7YXdP.js";var b=[`domenica`,`lunedì`,`martedì`,`mercoledì`,`giovedì`,`venerdì`,`sabato`];function x(e){let[t,n,r]=e.split(`-`).map(Number);return`${b[new Date(t,n-1,r,12,0,0).getDay()]} ${r} ${f[n-1].toLowerCase()} ${t}`}function S(e,t=`days`){let r=new Set(d(e));return`
    <div class="da-days-picker">
      ${a.map((e,i)=>`
        <label class="da-day-pill">
          <input type="checkbox" name="${n(t)}" value="${i}" ${r.has(i)?`checked`:``} />
          <span>${e}</span>
        </label>
      `).join(``)}
    </div>
  `}function C(e,t=`days`){let n=[...e.querySelectorAll(`input[name="${t}"]:checked`)].map(e=>Number(e.value));return n.length?n:[...m]}function w(e,t,n=`days`){let r=t===`weekdays`?new Set([0,1,2,3,4]):t===`weekend`?new Set([5,6]):new Set(m);e.querySelectorAll(`input[name="${n}"]`).forEach(e=>{e.checked=r.has(Number(e.value))})}async function T(e){e.innerHTML=`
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
  `;let t=e.querySelector(`#da-status`),n=e.querySelector(`#da-body`);try{let e={selectedDate:u(),activities:[],logs:[],logMap:new Map,showUnscheduled:!1,editingId:null,error:``};await E(e),D(t,e),k(t,n,e)}catch(e){let r=e.message||String(e);t.textContent=`Errore: `+r,/daily_activit/i.test(r)&&(n.innerHTML=`
        <section class="card">
          <p class="muted">Tabella <code>daily_activities</code> non ancora creata su Supabase. Esegui lo script <code>supabase/daily_activities.sql</code> nell’SQL Editor di Supabase e ricarica la pagina.</p>
        </section>
      `)}}async function E(e){let[t,n]=await Promise.all([p(),g()]);e.activities=t,e.logs=n,e.logMap=s(n)}function D(t,n){let r=u(),i=n.activities.filter(e=>l(e,r)),a=i.filter(e=>v(n.logMap,e.id,r)).length,s=n.activities.filter(e=>e.is_active!==!1),c=n.activities.length-s.length;t.textContent=n.activities.length?`${s.length} attive${c?` · ${c} in pausa`:``}`:`Nessuna attività: creane una qui sotto`;let d=t.closest(`.da-page`)?.querySelector(`#da-stats`);if(!d||(d.hidden=!n.activities.length,d.hidden))return;let f=e(n.activities,n.logMap,r,7),p=Math.max(0,...s.map(e=>o(e,n.logMap,r)));d.innerHTML=`
    <span><strong>${a}/${i.length}</strong> oggi</span>
    <span><strong>${f==null?`—`:f+`%`}</strong> ultimi 7 giorni</span>
    <span><strong>${p}</strong> serie migliore</span>
  `}function O(e,t){let n=o(e,t.logMap,u());return n>=2?`<span class="badge da-streak" title="Giorni previsti completati di fila">${n} di fila</span>`:``}function k(e,a,o){let s=o.selectedDate,d=s===u(),f=o.activities.filter(e=>e.is_active!==!1),p=f.filter(e=>l(e,s)),g=f.filter(e=>!l(e,s)),b=o.activities.filter(e=>!l(e,s)&&v(o.logMap,e.id,s)),T=o.showUnscheduled?[...p,...g,...b.filter(e=>e.is_active===!1)]:[...p,...b],A=p.filter(e=>v(o.logMap,e.id,s)).length,j=p.length?Math.round(A/p.length*100):0;a.innerHTML=`
    ${o.error?`<p class="muted tt-err">${n(o.error)}</p>`:``}
    <div class="bento-main-split">
    <div class="bento-col">
    <section class="card">
      <div class="da-date-bar">
        <div class="da-date-nav">
          <button type="button" class="ghost day-mini-btn" id="da-prev-day" aria-label="Giorno precedente">‹</button>
          <input type="date" id="da-date" value="${n(s)}" aria-label="Seleziona giorno" />
          <button type="button" class="ghost day-mini-btn" id="da-next-day" aria-label="Giorno successivo">›</button>
          ${d?``:`<button type="button" class="ghost day-mini-btn" id="da-today">Oggi</button>`}
        </div>
      </div>

      <div class="da-day-head">
        <h2>${d?`Oggi · `:``}${n(x(s))}</h2>
        <span class="badge">${A}/${p.length} previste</span>
      </div>

      ${p.length?`<div class="pr">
              <div class="pb"><i style="width:${j}%;background:#6fd49b"></i></div>
              <span>${j}%</span>
            </div>`:``}

      ${T.length?`<ul class="da-checklist">
              ${T.map(e=>{let t=v(o.logMap,e.id,s),i=l(e,s);return`
                    <li class="da-item${t?` done`:``}" style="--c:${n(e.color||`#7fd6a0`)}">
                      <label class="da-item-label">
                        <input type="checkbox" data-da-toggle="${e.id}" ${t?`checked`:``} />
                        <span class="dot" style="background:${n(e.color||`#7fd6a0`)}"></span>
                        <span class="da-item-title">${n(e.title)}</span>
                      </label>
                      ${i?``:`<span class="badge">Fuori programma</span>`}
                      ${d?O(e,o):``}
                      <span class="muted da-days-badge">${n(r(e.days_of_week))}</span>
                    </li>
                  `}).join(``)}
            </ul>`:`<p class="muted">Nessuna attività prevista per questo giorno. Aggiungine una qui sotto!</p>`}

      ${g.length?`<label class="da-show-extra">
              <input type="checkbox" id="da-show-unscheduled" ${o.showUnscheduled?`checked`:``} />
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
          ${S(m,`days`)}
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
              ${o.activities.map((e,t)=>o.editingId===e.id?`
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
                        <span class="muted">${n(r(e.days_of_week))}${e.is_active===!1?` · In pausa`:``}</span>
                      </div>
                      ${O(e,o)}
                      <div class="da-manage-actions">
                        <button type="button" class="ghost day-mini-btn" data-da-move="${e.id}" data-dir="-1" ${t===0?`disabled`:``} aria-label="Sposta su">↑</button>
                        <button type="button" class="ghost day-mini-btn" data-da-move="${e.id}" data-dir="1" ${t===o.activities.length-1?`disabled`:``} aria-label="Sposta giù">↓</button>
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
  `,a.querySelector(`#da-prev-day`).addEventListener(`click`,()=>{o.selectedDate=t(o.selectedDate,-1),k(e,a,o)}),a.querySelector(`#da-next-day`).addEventListener(`click`,()=>{o.selectedDate=t(o.selectedDate,1),k(e,a,o)}),a.querySelector(`#da-today`)?.addEventListener(`click`,()=>{o.selectedDate=u(),k(e,a,o)}),a.querySelector(`#da-date`).addEventListener(`change`,t=>{t.target.value&&(o.selectedDate=t.target.value,k(e,a,o))}),a.querySelector(`#da-show-unscheduled`)?.addEventListener(`change`,t=>{o.showUnscheduled=t.target.checked,k(e,a,o)}),a.querySelectorAll(`[data-da-toggle]`).forEach(t=>t.addEventListener(`change`,async()=>{o.error=``;try{await h(t.dataset.daToggle,o.selectedDate,t.checked),await E(o),D(e,o),k(e,a,o)}catch(t){o.error=`Errore: `+t.message,k(e,a,o)}}));let M=a.querySelector(`#da-add-form`);M.querySelectorAll(`[data-preset]`).forEach(e=>e.addEventListener(`click`,()=>w(M,e.dataset.preset,`days`))),M.addEventListener(`submit`,async t=>{t.preventDefault();let n=M.elements.title.value.trim();if(n){o.error=``;try{await _({title:n,color:M.elements.color.value||`#7fd6a0`,days_of_week:C(M,`days`),position:o.activities.length}),await E(o),D(e,o),k(e,a,o)}catch(t){o.error=`Errore: `+t.message,k(e,a,o)}}}),a.querySelectorAll(`[data-da-edit]`).forEach(t=>t.addEventListener(`click`,()=>{o.editingId=t.dataset.daEdit,k(e,a,o),a.querySelector(`[data-da-edit-form] input[name="title"]`)?.focus()})),a.querySelector(`[data-da-cancel-edit]`)?.addEventListener(`click`,()=>{o.editingId=null,k(e,a,o)});let N=a.querySelector(`[data-da-edit-form]`);N&&(N.querySelectorAll(`[data-edit-preset]`).forEach(e=>e.addEventListener(`click`,()=>w(N,e.dataset.editPreset,`edit_days`))),N.addEventListener(`submit`,async t=>{t.preventDefault();let n=N.dataset.daEditForm,r=N.elements.title.value.trim();if(r){o.error=``;try{await c(n,{title:r,color:N.elements.color.value||`#7fd6a0`,days_of_week:C(N,`edit_days`)}),o.editingId=null,await E(o),D(e,o),k(e,a,o)}catch(t){o.error=`Errore: `+t.message,k(e,a,o)}}})),a.querySelectorAll(`[data-da-active]`).forEach(t=>t.addEventListener(`click`,async()=>{o.error=``;try{await c(t.dataset.daActive,{is_active:t.dataset.val===`1`}),await E(o),D(e,o),k(e,a,o)}catch(t){o.error=`Errore: `+t.message,k(e,a,o)}})),a.querySelectorAll(`[data-da-move]`).forEach(t=>t.addEventListener(`click`,async()=>{let n=t.dataset.daMove,r=Number(t.dataset.dir),i=o.activities.findIndex(e=>e.id===n),s=i+r;if(i<0||s<0||s>=o.activities.length)return;let l=[...o.activities],[u]=l.splice(i,1);l.splice(s,0,u),o.error=``;try{await Promise.all(l.map((e,t)=>e.position===t?null:c(e.id,{position:t}))),await E(o),k(e,a,o)}catch(t){o.error=`Errore: `+t.message,k(e,a,o)}})),a.querySelectorAll(`[data-da-del]`).forEach(t=>t.addEventListener(`click`,async()=>{if(await y(`Eliminare questa attività giornaliera e tutto il suo storico?`)){o.error=``;try{await i(t.dataset.daDel),await E(o),D(e,o),k(e,a,o)}catch(t){o.error=`Errore: `+t.message,k(e,a,o)}}}))}export{T as renderDailyActivities};