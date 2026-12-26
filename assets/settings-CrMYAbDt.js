import{$ as e,$t as t,Bt as n,E as r,G as i,Gt as a,J as o,Jt as s,Q as c,Qt as l,Rt as u,Tt as d,X as f,Yt as p,Zt as m,_t as h,en as g,h as _,i as v,qt as y,tn as b,yt as x}from"./index-DLnmk3jv.js";import{o as S,t as C}from"./confirm-BXfZixQx.js";async function w(e,t){e.innerHTML=`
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
  `;let n=e.querySelector(`#set-status`),r=e.querySelector(`#set-body`);try{await T(n,r,t)}catch(e){n.textContent=`Errore: `+e.message}}async function T(t,n,r,i=``){let a=r.user.id,[s,c,l]=await Promise.all([e(),o(a),f(a).catch(()=>null)]),u=s.find(e=>e.is_current)||s[0]||null,d=u?await h(u.id):[],p={};for(let e of d)p[e.id]=await x(e.id);t.textContent=u?`Anno attivo: ${u.label}`:`Nessun anno accademico configurato`;let m=t.closest(`.set-page`)?.querySelector(`#set-stats`);if(m){let e=Object.values(p).flat(),t=e.reduce((e,t)=>e+(Number(t.cfu)||0),0);m.innerHTML=`
      <span><strong>${s.length}</strong> anni</span>
      <span><strong>${d.length}</strong> semestri</span>
      <span><strong>${e.length}</strong> materie</span>
      <span><strong>${t.toLocaleString(`it-IT`)}</strong> CFU</span>
    `,m.hidden=!u}E(t,n,r,{years:s,currentYear:u,semesters:d,subjectsBySemester:p,profile:c,settings:l||{review_interval_low:1,review_interval_mid:3,review_interval_high:7,daily_goal_minutes:180},msg:i})}function E(e,o,f,h){let{years:x,currentYear:w,semesters:D,subjectsBySemester:O,profile:k,settings:A}=h,j=D.flatMap(e=>(O[e.id]||[]).map(t=>({...t,semesterName:e.name})));o.innerHTML=`
    ${h.msg?`<p class="muted set-msg">${s(h.msg)}</p>`:``}

    <div class="bento-main-split set-split">
      <div class="bento-col">
    <section class="card">
      <h2>Account</h2>
      <p class="muted">Accesso effettuato come <strong>${s(f.user.email)}</strong></p>
      <form id="set-profile-form" class="row">
        <input
          type="text"
          name="display_name"
          value="${s(k?.display_name||``)}"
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
          ${m.map(e=>`<option value="${e.id}" ${e.id===b()?`selected`:``}>${e.label}</option>`).join(``)}
        </select>
      </div>
      <div class="set-row">
        <label for="set-glass" class="muted">Effetto vetro (liquid glass)</label>
        <input type="checkbox" id="set-glass" ${g()?`checked`:``} />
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
      ${x.length?`<div class="stack">
              ${x.map(e=>`
                <div class="set-row">
                  <strong>${s(e.label)}</strong>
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
             <h2>Semestri · ${s(w.label)}</h2>
             ${D.length?`<div class="stack">
                     ${D.map(e=>`
                       <div class="set-row">
                         <input type="text" data-sem-name="${e.id}" value="${s(e.name)}" aria-label="Nome semestre" />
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
                  <input type="text" data-subj-name="${e.id}" value="${s(e.name)}" aria-label="Nome materia" />
                  <input type="number" step="0.5" min="0" data-subj-cfu="${e.id}" value="${e.cfu??``}" placeholder="CFU" class="set-cfu" aria-label="CFU" />
                  <input type="url" data-subj-drive="${e.id}" value="${s(e.drive_url||``)}" placeholder="Link Drive" aria-label="Link Drive" />
                  <a href="#programma/${e.id}" class="set-link">Programma</a>
                </div>
              `).join(``)}
            </div>`:`<p class="muted">Nessuna materia nell’anno corrente. Aggiungile dalla sezione Programma.</p>`}
    </section>
  `,o.querySelector(`#set-logout`).addEventListener(`click`,()=>p()),o.querySelector(`#set-theme-select`).addEventListener(`change`,e=>{t(e.target.value)}),o.querySelector(`#set-glass`).addEventListener(`change`,e=>{l(e.target.checked)}),o.querySelector(`#set-profile-form`).addEventListener(`submit`,async t=>{t.preventDefault();try{await a(f.user.id,t.target.display_name.value.trim()||null),await T(e,o,f,`Profilo salvato.`)}catch(t){h.msg=`Errore profilo: `+t.message,E(e,o,f,h)}}),o.querySelector(`#set-year-form`).addEventListener(`submit`,async t=>{t.preventDefault();let n=t.target;try{await v(n.label.value.trim(),n.make_current.checked),await T(e,o,f)}catch(t){h.msg=`Errore anno: `+t.message,E(e,o,f,h)}}),o.querySelectorAll(`[data-year-current]`).forEach(t=>t.addEventListener(`click`,async()=>{try{await d(t.dataset.yearCurrent),await T(e,o,f)}catch(t){h.msg=`Errore: `+t.message,E(e,o,f,h)}})),o.querySelectorAll(`[data-year-del]`).forEach(t=>t.addEventListener(`click`,async()=>{if(await C(`Eliminare questo anno accademico e i relativi semestri/materie?`))try{await r(t.dataset.yearDel),await T(e,o,f)}catch(t){h.msg=`Errore: `+t.message,E(e,o,f,h)}})),o.querySelector(`#set-sem-form`)?.addEventListener(`submit`,async t=>{t.preventDefault();try{await _(w.id,t.target.name.value.trim()),await T(e,o,f)}catch(t){h.msg=`Errore semestre: `+t.message,E(e,o,f,h)}}),o.querySelectorAll(`[data-sem-name]`).forEach(t=>t.addEventListener(`change`,async()=>{let n=t.value.trim();if(n)try{await u(t.dataset.semName,{name:n}),await T(e,o,f)}catch(t){h.msg=`Errore semestre: `+t.message,E(e,o,f,h)}})),o.querySelectorAll(`[data-subj-row]`).forEach(t=>{let r=t.dataset.subjRow,i=async t=>{try{await n(r,t)}catch(t){h.msg=`Errore materia: `+t.message,E(e,o,f,h)}};t.querySelector(`[data-subj-color]`).addEventListener(`change`,e=>i({color:e.target.value})),t.querySelector(`[data-subj-name]`).addEventListener(`change`,e=>{let t=e.target.value.trim();t&&i({name:t})}),t.querySelector(`[data-subj-cfu]`).addEventListener(`change`,e=>i({cfu:e.target.value?Number(e.target.value):null})),t.querySelector(`[data-subj-drive]`).addEventListener(`change`,e=>i({drive_url:e.target.value.trim()||null}))}),o.querySelector(`#set-pref-form`).addEventListener(`submit`,async t=>{t.preventDefault();let n=t.target;try{h.settings=await y(f.user.id,{review_interval_low:Number(n.review_interval_low.value)||1,review_interval_mid:Number(n.review_interval_mid.value)||3,review_interval_high:Number(n.review_interval_high.value)||7,daily_goal_minutes:Number(n.daily_goal_minutes.value)||0}),h.msg=`Preferenze salvate.`,E(e,o,f,h)}catch(t){h.msg=`Errore preferenze: `+t.message,E(e,o,f,h)}}),o.querySelector(`#set-export`).addEventListener(`click`,async()=>{try{let t=await i(),n={exported_at:new Date().toISOString(),version:1,data:t},r=new Blob([JSON.stringify(n,null,2)],{type:`application/json`}),a=URL.createObjectURL(r),s=document.createElement(`a`),c=new Date;s.href=a,s.download=`study-manager-backup-${S(c.getFullYear(),c.getMonth(),c.getDate())}.json`,s.click(),URL.revokeObjectURL(a),localStorage.setItem(`sm-last-backup`,n.exported_at),h.msg=`Backup esportato.`,E(e,o,f,h)}catch(t){h.msg=`Errore esportazione: `+t.message,E(e,o,f,h)}}),o.querySelector(`#set-import`).addEventListener(`change`,async t=>{let n=t.target.files?.[0];if(n){if(!await C(`Ripristinare i dati dal file selezionato? I record con lo stesso ID verranno aggiornati.`))t.target.value=``;else try{let t=JSON.parse(await n.text()),r=t?.data||t,i=await c(r),a=Object.entries(i).map(([e,t])=>`${e}: ${t}`).join(`, `);await T(e,o,f,a?`Ripristino completato (${a}).`:`Nessun dato da ripristinare.`)}catch(t){h.msg=`Errore ripristino: `+t.message,E(e,o,f,h)}}})}export{w as renderSettings};