import{Mt as e,Ot as t,Qt as n,ct as r,k as i,s as a,st as o}from"./index-Ckc8v_qd.js";import{a as s,c,d as l,f as u,i as d,n as f,o as p,r as m,s as h,t as g,u as _}from"./daily-DsKnjPgC.js";import{r as v,t as y}from"./confirm-C3wNthEt.js";var b=[`domenica`,`lunedì`,`martedì`,`mercoledì`,`giovedì`,`venerdì`,`sabato`];function x(e){let[t,n,r]=e.split(`-`).map(Number);return`${b[new Date(t,n-1,r,12,0,0).getDay()]} ${r} ${v[n-1].toLowerCase()} ${t}`}function S(e,t=`days`){let r=new Set(_(e));return`
    <div class="da-days-picker">
      ${f.map((e,i)=>`
        <label class="da-day-pill">
          <input type="checkbox" name="${n(t)}" value="${i}" ${r.has(i)?`checked`:``} />
          <span>${e}</span>
        </label>
      `).join(``)}
    </div>
  `}function C(e,t=`days`){let n=[...e.querySelectorAll(`input[name="${t}"]:checked`)].map(e=>Number(e.value));return n.length?n:[...g]}function w(e,t,n=`days`){let r=t===`weekdays`?new Set([0,1,2,3,4]):t===`weekend`?new Set([5,6]):new Set(g);e.querySelectorAll(`input[name="${n}"]`).forEach(e=>{e.checked=r.has(Number(e.value))})}async function T(e){e.innerHTML=`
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
      `)}}async function E(e){let[t,n]=await Promise.all([o(),r()]);e.activities=t,e.logs=n,e.logMap=d(n)}function D(e,t){let n=u(),r=t.activities.filter(e=>h(e,n)),i=r.filter(e=>c(t.logMap,e.id,n)).length,a=t.activities.filter(e=>e.is_active!==!1),o=t.activities.length-a.length;e.textContent=t.activities.length?`${a.length} attive${o?` · ${o} in pausa`:``}`:`Nessuna attività: creane una qui sotto`;let l=e.closest(`.da-page`)?.querySelector(`#da-stats`);if(!l||(l.hidden=!t.activities.length,l.hidden))return;let d=s(t.activities,t.logMap,n,7),f=Math.max(0,...a.map(e=>m(e,t.logMap,n)));l.innerHTML=`
    <span><strong>${i}/${r.length}</strong> oggi</span>
    <span><strong>${d==null?`—`:d+`%`}</strong> ultimi 7 giorni</span>
    <span><strong>${f}</strong> serie migliore</span>
  `}function O(e,t){let n=m(e,t.logMap,u());return n>=2?`<span class="badge da-streak" title="Giorni previsti completati di fila">${n} di fila</span>`:``}function k(r,o,s){let d=s.selectedDate,f=d===u(),m=s.activities.filter(e=>e.is_active!==!1),_=m.filter(e=>h(e,d)),v=m.filter(e=>!h(e,d)),b=s.activities.filter(e=>!h(e,d)&&c(s.logMap,e.id,d)),T=s.showUnscheduled?[..._,...v,...b.filter(e=>e.is_active===!1)]:[..._,...b],A=_.filter(e=>c(s.logMap,e.id,d)).length,j=_.length?Math.round(A/_.length*100):0;o.innerHTML=`
    ${s.error?`<p class="muted tt-err">${n(s.error)}</p>`:``}
    <div class="bento-main-split">
    <div class="bento-col">
    <section class="card">
      <div class="da-date-bar">
        <div class="da-date-nav">
          <button type="button" class="ghost day-mini-btn" id="da-prev-day" aria-label="Giorno precedente">‹</button>
          <input type="date" id="da-date" value="${n(d)}" aria-label="Seleziona giorno" />
          <button type="button" class="ghost day-mini-btn" id="da-next-day" aria-label="Giorno successivo">›</button>
          ${f?``:`<button type="button" class="ghost day-mini-btn" id="da-today">Oggi</button>`}
        </div>
      </div>

      <div class="da-day-head">
        <h2>${f?`Oggi · `:``}${n(x(d))}</h2>
        <span class="badge">${A}/${_.length} previste</span>
      </div>

      ${_.length?`<div class="pr">
              <div class="pb"><i style="width:${j}%;background:#6fd49b"></i></div>
              <span>${j}%</span>
            </div>`:``}

      ${T.length?`<ul class="da-checklist">
              ${T.map(e=>{let t=c(s.logMap,e.id,d),r=h(e,d);return`
                    <li class="da-item${t?` done`:``}" style="--c:${n(e.color||`#7fd6a0`)}">
                      <label class="da-item-label">
                        <input type="checkbox" data-da-toggle="${e.id}" ${t?`checked`:``} />
                        <span class="dot" style="background:${n(e.color||`#7fd6a0`)}"></span>
                        <span class="da-item-title">${n(e.title)}</span>
                      </label>
                      ${r?``:`<span class="badge">Fuori programma</span>`}
                      ${f?O(e,s):``}
                      <span class="muted da-days-badge">${n(p(e.days_of_week))}</span>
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
          ${S(g,`days`)}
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
                        <span class="muted">${n(p(e.days_of_week))}${e.is_active===!1?` · In pausa`:``}</span>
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
  `,o.querySelector(`#da-prev-day`).addEventListener(`click`,()=>{s.selectedDate=l(s.selectedDate,-1),k(r,o,s)}),o.querySelector(`#da-next-day`).addEventListener(`click`,()=>{s.selectedDate=l(s.selectedDate,1),k(r,o,s)}),o.querySelector(`#da-today`)?.addEventListener(`click`,()=>{s.selectedDate=u(),k(r,o,s)}),o.querySelector(`#da-date`).addEventListener(`change`,e=>{e.target.value&&(s.selectedDate=e.target.value,k(r,o,s))}),o.querySelector(`#da-show-unscheduled`)?.addEventListener(`change`,e=>{s.showUnscheduled=e.target.checked,k(r,o,s)}),o.querySelectorAll(`[data-da-toggle]`).forEach(e=>e.addEventListener(`change`,async()=>{s.error=``;try{await t(e.dataset.daToggle,s.selectedDate,e.checked),await E(s),D(r,s),k(r,o,s)}catch(e){s.error=`Errore: `+e.message,k(r,o,s)}}));let M=o.querySelector(`#da-add-form`);M.querySelectorAll(`[data-preset]`).forEach(e=>e.addEventListener(`click`,()=>w(M,e.dataset.preset,`days`))),M.addEventListener(`submit`,async e=>{e.preventDefault();let t=M.elements.title.value.trim();if(t){s.error=``;try{await a({title:t,color:M.elements.color.value||`#7fd6a0`,days_of_week:C(M,`days`),position:s.activities.length}),await E(s),D(r,s),k(r,o,s)}catch(e){s.error=`Errore: `+e.message,k(r,o,s)}}}),o.querySelectorAll(`[data-da-edit]`).forEach(e=>e.addEventListener(`click`,()=>{s.editingId=e.dataset.daEdit,k(r,o,s),o.querySelector(`[data-da-edit-form] input[name="title"]`)?.focus()})),o.querySelector(`[data-da-cancel-edit]`)?.addEventListener(`click`,()=>{s.editingId=null,k(r,o,s)});let N=o.querySelector(`[data-da-edit-form]`);N&&(N.querySelectorAll(`[data-edit-preset]`).forEach(e=>e.addEventListener(`click`,()=>w(N,e.dataset.editPreset,`edit_days`))),N.addEventListener(`submit`,async t=>{t.preventDefault();let n=N.dataset.daEditForm,i=N.elements.title.value.trim();if(i){s.error=``;try{await e(n,{title:i,color:N.elements.color.value||`#7fd6a0`,days_of_week:C(N,`edit_days`)}),s.editingId=null,await E(s),D(r,s),k(r,o,s)}catch(e){s.error=`Errore: `+e.message,k(r,o,s)}}})),o.querySelectorAll(`[data-da-active]`).forEach(t=>t.addEventListener(`click`,async()=>{s.error=``;try{await e(t.dataset.daActive,{is_active:t.dataset.val===`1`}),await E(s),D(r,s),k(r,o,s)}catch(e){s.error=`Errore: `+e.message,k(r,o,s)}})),o.querySelectorAll(`[data-da-move]`).forEach(t=>t.addEventListener(`click`,async()=>{let n=t.dataset.daMove,i=Number(t.dataset.dir),a=s.activities.findIndex(e=>e.id===n),c=a+i;if(a<0||c<0||c>=s.activities.length)return;let l=[...s.activities],[u]=l.splice(a,1);l.splice(c,0,u),s.error=``;try{await Promise.all(l.map((t,n)=>t.position===n?null:e(t.id,{position:n}))),await E(s),k(r,o,s)}catch(e){s.error=`Errore: `+e.message,k(r,o,s)}})),o.querySelectorAll(`[data-da-del]`).forEach(e=>e.addEventListener(`click`,async()=>{if(await y(`Eliminare questa attività giornaliera e tutto il suo storico?`)){s.error=``;try{await i(e.dataset.daDel),await E(s),D(r,s),k(r,o,s)}catch(e){s.error=`Errore: `+e.message,k(r,o,s)}}}))}export{T as renderDailyActivities};