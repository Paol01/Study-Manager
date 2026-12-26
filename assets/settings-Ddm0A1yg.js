import{$t as e,Jt as t,Kt as n,Lt as r,Q as i,Qt as a,T as o,W as s,Wt as c,Xt as l,Y as u,Z as d,Zt as f,en as p,gt as m,h,i as g,q as _,qt as v,vt as y,wt as b,zt as x}from"./index-CBl_CZcr.js";import{o as S,t as C}from"./confirm-D0ZW_XSU.js";async function w(e,t){e.innerHTML=`
    <main class="set-page">
      <div class="bento-grid">
        <section class="card bento-hero">
          <div class="bento-hero-inner">
            <div class="bento-hero-left">
              <div class="bento-date-badge st-hero-badge">Impostazioni</div>
              <div class="bento-hero-sub"><span id="set-status" class="muted">Caricamento…</span></div>
            </div>
            <div class="pill stats" id="set-stats" hidden></div>
          </div>
        </section>
        <div id="set-body"></div>
      </div>
    </main>
  `;let n=e.querySelector(`#set-status`),r=e.querySelector(`#set-body`);try{await T(n,r,t)}catch(e){n.textContent=`Errore: `+e.message}}async function T(e,t,n,r=``){let a=n.user.id,[o,s,c]=await Promise.all([i(),_(a),u(a).catch(()=>null)]),l=o.find(e=>e.is_current)||o[0]||null,d=l?await m(l.id):[],f={};for(let e of d)f[e.id]=await y(e.id);e.textContent=l?`Anno attivo: ${l.label}`:`Nessun anno accademico configurato`;let p=e.closest(`.set-page`)?.querySelector(`#set-stats`);if(p){let e=Object.values(f).flat(),t=e.reduce((e,t)=>e+(Number(t.cfu)||0),0);p.innerHTML=`
      <span><strong>${o.length}</strong> anni</span>
      <span><strong>${d.length}</strong> semestri</span>
      <span><strong>${e.length}</strong> materie</span>
      <span><strong>${t.toLocaleString(`it-IT`)}</strong> CFU</span>
    `,p.hidden=!l}E(e,t,n,{years:o,currentYear:l,semesters:d,subjectsBySemester:f,profile:s,settings:c||{review_interval_low:1,review_interval_mid:3,review_interval_high:7,daily_goal_minutes:180},msg:r})}function E(i,u,m,_){let{years:y,currentYear:w,semesters:D,subjectsBySemester:O,profile:k,settings:A}=_,j=D.flatMap(e=>(O[e.id]||[]).map(t=>({...t,semesterName:e.name})));u.innerHTML=`
    ${_.msg?`<p class="muted set-msg">${v(_.msg)}</p>`:``}

    <div class="bento-main-split set-split">
      <div class="bento-col">
    <section class="card">
      <h2>Account</h2>
      <p class="muted">Accesso effettuato come <strong>${v(m.user.email)}</strong></p>
      <form id="set-profile-form" class="row">
        <input
          type="text"
          name="display_name"
          value="${v(k?.display_name||``)}"
          placeholder="Nome visualizzato"
          aria-label="Nome visualizzato"
        />
        <button type="submit">Salva profilo</button>
        <button type="button" class="ghost" id="set-logout">Esci</button>
      </form>
    </section>
    <section class="card">
      <h2>Aspetto</h2>
      <div class="set-row">
        <label for="set-theme-select" class="muted">Colore tema e sfondo</label>
        <select id="set-theme-select" aria-label="Colore tema e sfondo">
          ${l.map(e=>`<option value="${e.id}" ${e.id===p()?`selected`:``}>${e.label}</option>`).join(``)}
        </select>
      </div>
      <div class="set-row">
        <label for="set-glass" class="muted">Effetto vetro (liquid glass)</label>
        <input type="checkbox" id="set-glass" ${e()?`checked`:``} />
      </div>
    </section>
    <section class="card">
      <h2>Ripassi e obiettivo giornaliero</h2>
      <p class="muted">I giorni qui sotto sono la base: con voti buoni l’intervallo si allunga a ogni ripasso, mentre vicino all’esame si accorcia.</p>
      <form id="set-pref-form" class="stack">
        <div class="set-pref-grid">
          <label class="ex-date-field">
            <span class="muted">Valutazione bassa (giorni)</span>
            <input type="number" name="review_interval_low" min="1" value="${A.review_interval_low}" required />
          </label>
          <label class="ex-date-field">
            <span class="muted">Valutazione media (giorni)</span>
            <input type="number" name="review_interval_mid" min="1" value="${A.review_interval_mid}" required />
          </label>
          <label class="ex-date-field">
            <span class="muted">Valutazione alta (giorni)</span>
            <input type="number" name="review_interval_high" min="1" value="${A.review_interval_high}" required />
          </label>
          <label class="ex-date-field">
            <span class="muted">Obiettivo giornaliero (min)</span>
            <input type="number" name="daily_goal_minutes" min="0" step="15" value="${A.daily_goal_minutes}" required />
          </label>
        </div>
        <button type="submit">Salva preferenze</button>
      </form>
    </section>
    <section class="card">
      <h2>Backup e ripristino dati</h2>
      <p class="muted">Esporta tutti i dati (materie, programmi, orario, esami, sessioni) in un file JSON o ripristina un backup precedente.</p>
      <div class="row">
        <button type="button" id="set-export">Esporta backup (.json)</button>
        <label class="ghost set-import-btn">
          <span>Ripristina da backup (.json)</span>
          <input type="file" id="set-import" accept="application/json,.json" hidden />
        </label>
      </div>
    </section>
      </div>
      <div class="bento-col">
    <section class="card">
      <h2>Anni accademici</h2>
      ${y.length?`<div class="stack">
              ${y.map(e=>`
                <div class="set-row">
                  <strong>${v(e.label)}</strong>
                  ${e.is_current?`<span class="badge set-active-badge">Attuale</span>`:``}
                  <span class="set-spacer"></span>
                  ${e.is_current?``:`<button type="button" class="ghost" data-year-current="${e.id}">Imposta attuale</button>`}
                  <button type="button" class="ghost" data-year-del="${e.id}" aria-label="Elimina anno">✕</button>
                </div>
              `).join(``)}
            </div>`:`<p class="muted">Nessun anno accademico creato.</p>`}
      <form id="set-year-form" class="row">
        <input type="text" name="label" placeholder="Nuovo anno (es. 2027/2028)" aria-label="Nuovo anno accademico" required />
        <label class="set-check">
          <input type="checkbox" name="make_current" checked />
          <span>Imposta come attuale</span>
        </label>
        <button type="submit">+ Anno</button>
      </form>
    </section>
    ${w?`<section class="card">
             <h2>Semestri · ${v(w.label)}</h2>
             ${D.length?`<div class="stack">
                     ${D.map(e=>`
                       <div class="set-row">
                         <input type="text" data-sem-name="${e.id}" value="${v(e.name)}" aria-label="Nome semestre" />
                       </div>
                     `).join(``)}
                   </div>`:`<p class="muted">Nessun semestre per questo anno.</p>`}
             <form id="set-sem-form" class="row">
               <input type="text" name="name" placeholder="Nuovo semestre (es. Secondo semestre)" aria-label="Nuovo semestre" required />
               <button type="submit">+ Semestre</button>
             </form>
           </section>`:``}
      </div>
    </div>

    <section class="card set-subjects">
      <h2>Materie e colori</h2>
      ${j.length?`<div class="stack">
              ${j.map(e=>`
                <div class="set-subj" data-subj-row="${e.id}">
                  <input type="color" data-subj-color="${e.id}" value="${/^#[0-9a-fA-F]{6}$/.test(e.color||``)?e.color:`#4f8cff`}" aria-label="Colore materia" />
                  <input type="text" data-subj-name="${e.id}" value="${v(e.name)}" aria-label="Nome materia" />
                  <input type="number" step="0.5" min="0" data-subj-cfu="${e.id}" value="${e.cfu??``}" placeholder="CFU" class="set-cfu" aria-label="CFU" />
                  <input type="url" data-subj-drive="${e.id}" value="${v(e.drive_url||``)}" placeholder="Link Drive" aria-label="Link Drive" />
                  <a href="#programma/${e.id}" class="set-link">Programma</a>
                </div>
              `).join(``)}
            </div>`:`<p class="muted">Nessuna materia nell’anno corrente. Aggiungile dalla sezione Programma.</p>`}
    </section>
  `,u.querySelector(`#set-logout`).addEventListener(`click`,()=>t()),u.querySelector(`#set-theme-select`).addEventListener(`change`,e=>{a(e.target.value)}),u.querySelector(`#set-glass`).addEventListener(`change`,e=>{f(e.target.checked)}),u.querySelector(`#set-profile-form`).addEventListener(`submit`,async e=>{e.preventDefault();try{await c(m.user.id,e.target.display_name.value.trim()||null),await T(i,u,m,`Profilo salvato.`)}catch(e){_.msg=`Errore profilo: `+e.message,E(i,u,m,_)}}),u.querySelector(`#set-year-form`).addEventListener(`submit`,async e=>{e.preventDefault();let t=e.target;try{await g(t.label.value.trim(),t.make_current.checked),await T(i,u,m)}catch(e){_.msg=`Errore anno: `+e.message,E(i,u,m,_)}}),u.querySelectorAll(`[data-year-current]`).forEach(e=>e.addEventListener(`click`,async()=>{try{await b(e.dataset.yearCurrent),await T(i,u,m)}catch(e){_.msg=`Errore: `+e.message,E(i,u,m,_)}})),u.querySelectorAll(`[data-year-del]`).forEach(e=>e.addEventListener(`click`,async()=>{if(await C(`Eliminare questo anno accademico e i relativi semestri/materie?`))try{await o(e.dataset.yearDel),await T(i,u,m)}catch(e){_.msg=`Errore: `+e.message,E(i,u,m,_)}})),u.querySelector(`#set-sem-form`)?.addEventListener(`submit`,async e=>{e.preventDefault();try{await h(w.id,e.target.name.value.trim()),await T(i,u,m)}catch(e){_.msg=`Errore semestre: `+e.message,E(i,u,m,_)}}),u.querySelectorAll(`[data-sem-name]`).forEach(e=>e.addEventListener(`change`,async()=>{let t=e.value.trim();if(t)try{await r(e.dataset.semName,{name:t}),await T(i,u,m)}catch(e){_.msg=`Errore semestre: `+e.message,E(i,u,m,_)}})),u.querySelectorAll(`[data-subj-row]`).forEach(e=>{let t=e.dataset.subjRow,n=async e=>{try{await x(t,e)}catch(e){_.msg=`Errore materia: `+e.message,E(i,u,m,_)}};e.querySelector(`[data-subj-color]`).addEventListener(`change`,e=>n({color:e.target.value})),e.querySelector(`[data-subj-name]`).addEventListener(`change`,e=>{let t=e.target.value.trim();t&&n({name:t})}),e.querySelector(`[data-subj-cfu]`).addEventListener(`change`,e=>n({cfu:e.target.value?Number(e.target.value):null})),e.querySelector(`[data-subj-drive]`).addEventListener(`change`,e=>n({drive_url:e.target.value.trim()||null}))}),u.querySelector(`#set-pref-form`).addEventListener(`submit`,async e=>{e.preventDefault();let t=e.target;try{_.settings=await n(m.user.id,{review_interval_low:Number(t.review_interval_low.value)||1,review_interval_mid:Number(t.review_interval_mid.value)||3,review_interval_high:Number(t.review_interval_high.value)||7,daily_goal_minutes:Number(t.daily_goal_minutes.value)||0}),_.msg=`Preferenze salvate.`,E(i,u,m,_)}catch(e){_.msg=`Errore preferenze: `+e.message,E(i,u,m,_)}}),u.querySelector(`#set-export`).addEventListener(`click`,async()=>{try{let e=await s(),t={exported_at:new Date().toISOString(),version:1,data:e},n=new Blob([JSON.stringify(t,null,2)],{type:`application/json`}),r=URL.createObjectURL(n),a=document.createElement(`a`),o=new Date;a.href=r,a.download=`study-manager-backup-${S(o.getFullYear(),o.getMonth(),o.getDate())}.json`,a.click(),URL.revokeObjectURL(r),localStorage.setItem(`sm-last-backup`,t.exported_at),_.msg=`Backup esportato.`,E(i,u,m,_)}catch(e){_.msg=`Errore esportazione: `+e.message,E(i,u,m,_)}}),u.querySelector(`#set-import`).addEventListener(`change`,async e=>{let t=e.target.files?.[0];if(t){if(!await C(`Ripristinare i dati dal file selezionato? I record con lo stesso ID verranno aggiornati.`))e.target.value=``;else try{let e=JSON.parse(await t.text()),n=e?.data||e,r=await d(n),a=Object.entries(r).map(([e,t])=>`${e}: ${t}`).join(`, `);await T(i,u,m,a?`Ripristino completato (${a}).`:`Nessun dato da ripristinare.`)}catch(e){_.msg=`Errore ripristino: `+e.message,E(i,u,m,_)}}})}export{w as renderSettings};