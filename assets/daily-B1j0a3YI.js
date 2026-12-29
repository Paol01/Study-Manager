import{$n as e,Bn as t,Hn as n,Jn as r,Kn as i,M as a,Pt as o,Qn as s,Un as c,Vn as l,Wn as u,Xn as d,Zn as f,ct as p,jt as m,lt as h,p as g,qn as _,rr as v}from"./index-DvzCA3UF.js";import{t as y}from"./confirm-CGFEXS7W.js";var b=[`domenica`,`lunedì`,`martedì`,`mercoledì`,`giovedì`,`venerdì`,`sabato`];function x(t){let[n,r,i]=t.split(`-`).map(Number);return`${b[new Date(n,r-1,i,12,0,0).getDay()]} ${i} ${e[r-1].toLowerCase()} ${n}`}function S(e,t=`days`){let n=new Set(d(e));return`
    <div class="da-days-picker">
      ${l.map((e,r)=>`
        <label class="da-day-pill">
          <input type="checkbox" name="${v(t)}" value="${r}" ${n.has(r)?`checked`:``} />
          <span>${e}</span>
        </label>
      `).join(``)}
    </div>
  `}function C(e,n=`days`){let r=[...e.querySelectorAll(`input[name="${n}"]:checked`)].map(e=>Number(e.value));return r.length?r:[...t]}function w(e,n,r=`days`){let i=n===`weekdays`?new Set([0,1,2,3,4]):n===`weekend`?new Set([5,6]):new Set(t);e.querySelectorAll(`input[name="${r}"]`).forEach(e=>{e.checked=i.has(Number(e.value))})}async function T(e){e.innerHTML=`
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
  `;let t=e.querySelector(`#da-status`),n=e.querySelector(`#da-body`);try{let e={selectedDate:s(),activities:[],logs:[],logMap:new Map,showUnscheduled:!1,editingId:null,error:``};await E(e),D(t,e),k(t,n,e)}catch(e){let r=e.message||String(e);t.textContent=`Errore: `+r,/daily_activit/i.test(r)&&(n.innerHTML=`
        <section class="card">
          <p class="muted">Tabella <code>daily_activities</code> non ancora creata su Supabase. Esegui lo script <code>supabase/daily_activities.sql</code> nell’SQL Editor di Supabase e ricarica la pagina.</p>
        </section>
      `)}}async function E(e){let[t,n]=await Promise.all([p(),h()]);e.activities=t,e.logs=n,e.logMap=c(n)}function D(e,t){let i=s(),a=t.activities.filter(e=>_(e,i)),o=a.filter(e=>r(t.logMap,e.id,i)).length,c=t.activities.filter(e=>e.is_active!==!1),l=t.activities.length-c.length;e.textContent=t.activities.length?`${c.length} attive${l?` · ${l} in pausa`:``}`:`Nessuna attività: creane una qui sotto`;let d=e.closest(`.da-page`)?.querySelector(`#da-stats`);if(!d||(d.hidden=!t.activities.length,d.hidden))return;let f=u(t.activities,t.logMap,i,7),p=Math.max(0,...c.map(e=>n(e,t.logMap,i)));d.innerHTML=`
    <span><strong>${o}/${a.length}</strong> oggi</span>
    <span><strong>${f==null?`—`:f+`%`}</strong> ultimi 7 giorni</span>
    <span><strong>${p}</strong> serie migliore</span>
  `}function O(e,t){let r=n(e,t.logMap,s());return r>=2?`<span class="badge da-streak" title="Giorni previsti completati di fila">${r} di fila</span>`:``}function k(e,n,c){let l=c.selectedDate,u=l===s(),d=c.activities.filter(e=>e.is_active!==!1),p=d.filter(e=>_(e,l)),h=d.filter(e=>!_(e,l)),b=c.activities.filter(e=>!_(e,l)&&r(c.logMap,e.id,l)),T=c.showUnscheduled?[...p,...h,...b.filter(e=>e.is_active===!1)]:[...p,...b],A=p.filter(e=>r(c.logMap,e.id,l)).length,j=p.length?Math.round(A/p.length*100):0;n.innerHTML=`
    ${c.error?`<p class="muted tt-err">${v(c.error)}</p>`:``}
    <div class="bento-main-split">
    <div class="bento-col">
    <section class="card">
      <div class="da-date-bar">
        <div class="da-date-nav">
          <button type="button" class="ghost day-mini-btn" id="da-prev-day" aria-label="Giorno precedente">‹</button>
          <input type="date" id="da-date" value="${v(l)}" aria-label="Seleziona giorno" />
          <button type="button" class="ghost day-mini-btn" id="da-next-day" aria-label="Giorno successivo">›</button>
          ${u?``:`<button type="button" class="ghost day-mini-btn" id="da-today">Oggi</button>`}
        </div>
      </div>

      <div class="da-day-head">
        <h2>${u?`Oggi · `:``}${v(x(l))}</h2>
        <span class="badge">${A}/${p.length} previste</span>
      </div>

      ${p.length?`<div class="pr">
              <div class="pb"><i style="width:${j}%;background:#6fd49b"></i></div>
              <span>${j}%</span>
            </div>`:``}

      ${T.length?`<ul class="da-checklist">
              ${T.map(e=>{let t=r(c.logMap,e.id,l),n=_(e,l);return`
                    <li class="da-item${t?` done`:``}" style="--c:${v(e.color||`#7fd6a0`)}">
                      <label class="da-item-label">
                        <input type="checkbox" data-da-toggle="${e.id}" ${t?`checked`:``} />
                        <span class="dot" style="background:${v(e.color||`#7fd6a0`)}"></span>
                        <span class="da-item-title">${v(e.title)}</span>
                      </label>
                      ${n?``:`<span class="badge">Fuori programma</span>`}
                      ${u?O(e,c):``}
                      <span class="muted da-days-badge">${v(i(e.days_of_week))}</span>
                    </li>
                  `}).join(``)}
            </ul>`:`<p class="muted">Nessuna attività prevista per questo giorno. Aggiungine una qui sotto!</p>`}

      ${h.length?`<label class="da-show-extra">
              <input type="checkbox" id="da-show-unscheduled" ${c.showUnscheduled?`checked`:``} />
              <span class="muted">Mostra anche attività non previste oggi (${h.length})</span>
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
          ${S(t,`days`)}
          <div class="da-presets">
            <button type="button" class="ghost day-mini-btn" data-preset="all">Tutti</button>
            <button type="button" class="ghost day-mini-btn" data-preset="weekdays">Lun–Ven</button>
            <button type="button" class="ghost day-mini-btn" data-preset="weekend">Weekend</button>
          </div>
        </div>
      </form>
    </section>

    <section class="card">
      <h2>Gestisci attività (${c.activities.length})</h2>
      ${c.activities.length?`<div class="stack">
              ${c.activities.map((e,t)=>c.editingId===e.id?`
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
                        <span class="muted">${v(i(e.days_of_week))}${e.is_active===!1?` · In pausa`:``}</span>
                      </div>
                      ${O(e,c)}
                      <div class="da-manage-actions">
                        <button type="button" class="ghost day-mini-btn" data-da-move="${e.id}" data-dir="-1" ${t===0?`disabled`:``} aria-label="Sposta su">↑</button>
                        <button type="button" class="ghost day-mini-btn" data-da-move="${e.id}" data-dir="1" ${t===c.activities.length-1?`disabled`:``} aria-label="Sposta giù">↓</button>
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
  `,n.querySelector(`#da-prev-day`).addEventListener(`click`,()=>{c.selectedDate=f(c.selectedDate,-1),k(e,n,c)}),n.querySelector(`#da-next-day`).addEventListener(`click`,()=>{c.selectedDate=f(c.selectedDate,1),k(e,n,c)}),n.querySelector(`#da-today`)?.addEventListener(`click`,()=>{c.selectedDate=s(),k(e,n,c)}),n.querySelector(`#da-date`).addEventListener(`change`,t=>{t.target.value&&(c.selectedDate=t.target.value,k(e,n,c))}),n.querySelector(`#da-show-unscheduled`)?.addEventListener(`change`,t=>{c.showUnscheduled=t.target.checked,k(e,n,c)}),n.querySelectorAll(`[data-da-toggle]`).forEach(t=>t.addEventListener(`change`,async()=>{c.error=``;try{await m(t.dataset.daToggle,c.selectedDate,t.checked),await E(c),D(e,c),k(e,n,c)}catch(t){c.error=`Errore: `+t.message,k(e,n,c)}}));let M=n.querySelector(`#da-add-form`);M.querySelectorAll(`[data-preset]`).forEach(e=>e.addEventListener(`click`,()=>w(M,e.dataset.preset,`days`))),M.addEventListener(`submit`,async t=>{t.preventDefault();let r=M.elements.title.value.trim();if(r){c.error=``;try{await g({title:r,color:M.elements.color.value||`#7fd6a0`,days_of_week:C(M,`days`),position:c.activities.length}),await E(c),D(e,c),k(e,n,c)}catch(t){c.error=`Errore: `+t.message,k(e,n,c)}}}),n.querySelectorAll(`[data-da-edit]`).forEach(t=>t.addEventListener(`click`,()=>{c.editingId=t.dataset.daEdit,k(e,n,c),n.querySelector(`[data-da-edit-form] input[name="title"]`)?.focus()})),n.querySelector(`[data-da-cancel-edit]`)?.addEventListener(`click`,()=>{c.editingId=null,k(e,n,c)});let N=n.querySelector(`[data-da-edit-form]`);N&&(N.querySelectorAll(`[data-edit-preset]`).forEach(e=>e.addEventListener(`click`,()=>w(N,e.dataset.editPreset,`edit_days`))),N.addEventListener(`submit`,async t=>{t.preventDefault();let r=N.dataset.daEditForm,i=N.elements.title.value.trim();if(i){c.error=``;try{await o(r,{title:i,color:N.elements.color.value||`#7fd6a0`,days_of_week:C(N,`edit_days`)}),c.editingId=null,await E(c),D(e,c),k(e,n,c)}catch(t){c.error=`Errore: `+t.message,k(e,n,c)}}})),n.querySelectorAll(`[data-da-active]`).forEach(t=>t.addEventListener(`click`,async()=>{c.error=``;try{await o(t.dataset.daActive,{is_active:t.dataset.val===`1`}),await E(c),D(e,c),k(e,n,c)}catch(t){c.error=`Errore: `+t.message,k(e,n,c)}})),n.querySelectorAll(`[data-da-move]`).forEach(t=>t.addEventListener(`click`,async()=>{let r=t.dataset.daMove,i=Number(t.dataset.dir),a=c.activities.findIndex(e=>e.id===r),s=a+i;if(a<0||s<0||s>=c.activities.length)return;let l=[...c.activities],[u]=l.splice(a,1);l.splice(s,0,u),c.error=``;try{await Promise.all(l.map((e,t)=>e.position===t?null:o(e.id,{position:t}))),await E(c),k(e,n,c)}catch(t){c.error=`Errore: `+t.message,k(e,n,c)}})),n.querySelectorAll(`[data-da-del]`).forEach(t=>t.addEventListener(`click`,async()=>{if(await y(`Eliminare questa attività giornaliera e tutto il suo storico?`)){c.error=``;try{await a(t.dataset.daDel),await E(c),D(e,c),k(e,n,c)}catch(t){c.error=`Errore: `+t.message,k(e,n,c)}}}))}export{T as renderDailyActivities};