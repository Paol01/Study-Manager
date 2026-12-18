import{a as e,i as t,n,o as r,t as i}from"./index-BA5UHQA8.js";import{B as a,Et as o,G as s,H as c,L as l,Mt as u,Ot as d,Pt as f,W as p,b as m,lt as h,n as g,p as _,pt as v,st as y}from"./database-CWiHRr35.js";import{a as b,t as x}from"./confirm-BGGY-SRR.js";async function S(e,t){e.innerHTML=`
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
  `;let n=e.querySelector(`#set-status`),r=e.querySelector(`#set-body`);try{await C(n,r,t)}catch(e){n.textContent=`Errore: `+e.message}}async function C(e,t,n,r=``){let i=n.user.id,[o,l,u]=await Promise.all([s(),a(i),c(i).catch(()=>null)]),d=o.find(e=>e.is_current)||o[0]||null,f=d?await y(d.id):[],p={};for(let e of f)p[e.id]=await h(e.id);e.textContent=d?`Anno attivo: ${d.label}`:`Nessun anno accademico configurato`;let m=e.closest(`.set-page`)?.querySelector(`#set-stats`);if(m){let e=Object.values(p).flat(),t=e.reduce((e,t)=>e+(Number(t.cfu)||0),0);m.innerHTML=`
      <span><strong>${o.length}</strong> anni</span>
      <span><strong>${f.length}</strong> semestri</span>
      <span><strong>${e.length}</strong> materie</span>
      <span><strong>${t.toLocaleString(`it-IT`)}</strong> CFU</span>
    `,m.hidden=!d}w(e,t,n,{years:o,currentYear:d,semesters:f,subjectsBySemester:p,profile:l,settings:u||{review_interval_low:1,review_interval_mid:3,review_interval_high:7,daily_goal_minutes:180},msg:r})}function w(a,s,c,h){let{years:y,currentYear:S,semesters:T,subjectsBySemester:E,profile:D,settings:O}=h,k=T.flatMap(e=>(E[e.id]||[]).map(t=>({...t,semesterName:e.name})));s.innerHTML=`
    ${h.msg?`<p class="muted set-msg">${i(h.msg)}</p>`:``}

    <div class="bento-main-split set-split">
      <div class="bento-col">
    <section class="card">
      <h2>Account</h2>
      <p class="muted">Accesso effettuato come <strong>${i(c.user.email)}</strong></p>
      <form id="set-profile-form" class="row">
        <input
          type="text"
          name="display_name"
          value="${i(D?.display_name||``)}"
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
          ${t.map(e=>`<option value="${e.id}" ${e.id===r()?`selected`:``}>${e.label}</option>`).join(``)}
        </select>
      </div>
    </section>
    <section class="card">
      <h2>Ripassi e obiettivo giornaliero</h2>
      <p class="muted">I giorni qui sotto sono la base: con voti buoni l’intervallo si allunga a ogni ripasso, mentre vicino all’esame si accorcia.</p>
      <form id="set-pref-form" class="stack">
        <div class="set-pref-grid">
          <label class="ex-date-field">
            <span class="muted">Valutazione bassa (giorni)</span>
            <input type="number" name="review_interval_low" min="1" value="${O.review_interval_low}" required />
          </label>
          <label class="ex-date-field">
            <span class="muted">Valutazione media (giorni)</span>
            <input type="number" name="review_interval_mid" min="1" value="${O.review_interval_mid}" required />
          </label>
          <label class="ex-date-field">
            <span class="muted">Valutazione alta (giorni)</span>
            <input type="number" name="review_interval_high" min="1" value="${O.review_interval_high}" required />
          </label>
          <label class="ex-date-field">
            <span class="muted">Obiettivo giornaliero (min)</span>
            <input type="number" name="daily_goal_minutes" min="0" step="15" value="${O.daily_goal_minutes}" required />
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
                  <strong>${i(e.label)}</strong>
                  ${e.is_current?`<span class="badge set-active-badge">Attuale</span>`:``}
                  <span class="set-spacer"></span>
                  ${e.is_current?``:`<button type="button" class="ghost" data-year-current="${e.id}">Imposta attuale</button>`}
                  <button type="button" class="ghost" data-year-del="${e.id}" aria-label="Elimina anno">✕</button>
                </div>
              `).join(``)}
            </div>`:`<p class="muted">Nessun anno accademico creato.</p>`}
      <form id="set-year-form" class="row">
        <input type="text" name="label" placeholder="Nuovo anno (es. 2027/2028)" required />
        <label class="set-check">
          <input type="checkbox" name="make_current" checked />
          <span>Imposta come attuale</span>
        </label>
        <button type="submit">+ Anno</button>
      </form>
    </section>
    ${S?`<section class="card">
             <h2>Semestri · ${i(S.label)}</h2>
             ${T.length?`<div class="stack">
                     ${T.map(e=>`
                       <div class="set-row">
                         <input type="text" data-sem-name="${e.id}" value="${i(e.name)}" aria-label="Nome semestre" />
                       </div>
                     `).join(``)}
                   </div>`:`<p class="muted">Nessun semestre per questo anno.</p>`}
             <form id="set-sem-form" class="row">
               <input type="text" name="name" placeholder="Nuovo semestre (es. Secondo semestre)" required />
               <button type="submit">+ Semestre</button>
             </form>
           </section>`:``}
      </div>
    </div>

    <section class="card set-subjects">
      <h2>Materie e colori</h2>
      ${k.length?`<div class="stack">
              ${k.map(e=>`
                <div class="set-subj" data-subj-row="${e.id}">
                  <input type="color" data-subj-color="${e.id}" value="${/^#[0-9a-fA-F]{6}$/.test(e.color||``)?e.color:`#4f8cff`}" aria-label="Colore materia" />
                  <input type="text" data-subj-name="${e.id}" value="${i(e.name)}" aria-label="Nome materia" />
                  <input type="number" step="0.5" min="0" data-subj-cfu="${e.id}" value="${e.cfu??``}" placeholder="CFU" class="set-cfu" aria-label="CFU" />
                  <input type="url" data-subj-drive="${e.id}" value="${i(e.drive_url||``)}" placeholder="Link Drive" aria-label="Link Drive" />
                  <a href="#programma/${e.id}" class="set-link">Programma</a>
                </div>
              `).join(``)}
            </div>`:`<p class="muted">Nessuna materia nell’anno corrente. Aggiungile dalla sezione Programma.</p>`}
    </section>
  `,s.querySelector(`#set-logout`).addEventListener(`click`,()=>n()),s.querySelector(`#set-theme-select`).addEventListener(`change`,t=>{e(t.target.value)}),s.querySelector(`#set-profile-form`).addEventListener(`submit`,async e=>{e.preventDefault();try{await u(c.user.id,e.target.display_name.value.trim()||null),await C(a,s,c,`Profilo salvato.`)}catch(e){h.msg=`Errore profilo: `+e.message,w(a,s,c,h)}}),s.querySelector(`#set-year-form`).addEventListener(`submit`,async e=>{e.preventDefault();let t=e.target;try{await g(t.label.value.trim(),t.make_current.checked),await C(a,s,c)}catch(e){h.msg=`Errore anno: `+e.message,w(a,s,c,h)}}),s.querySelectorAll(`[data-year-current]`).forEach(e=>e.addEventListener(`click`,async()=>{try{await v(e.dataset.yearCurrent),await C(a,s,c)}catch(e){h.msg=`Errore: `+e.message,w(a,s,c,h)}})),s.querySelectorAll(`[data-year-del]`).forEach(e=>e.addEventListener(`click`,async()=>{if(await x(`Eliminare questo anno accademico e i relativi semestri/materie?`))try{await m(e.dataset.yearDel),await C(a,s,c)}catch(e){h.msg=`Errore: `+e.message,w(a,s,c,h)}})),s.querySelector(`#set-sem-form`)?.addEventListener(`submit`,async e=>{e.preventDefault();try{await _(S.id,e.target.name.value.trim()),await C(a,s,c)}catch(e){h.msg=`Errore semestre: `+e.message,w(a,s,c,h)}}),s.querySelectorAll(`[data-sem-name]`).forEach(e=>e.addEventListener(`change`,async()=>{let t=e.value.trim();if(t)try{await o(e.dataset.semName,{name:t}),await C(a,s,c)}catch(e){h.msg=`Errore semestre: `+e.message,w(a,s,c,h)}})),s.querySelectorAll(`[data-subj-row]`).forEach(e=>{let t=e.dataset.subjRow,n=async e=>{try{await d(t,e)}catch(e){h.msg=`Errore materia: `+e.message,w(a,s,c,h)}};e.querySelector(`[data-subj-color]`).addEventListener(`change`,e=>n({color:e.target.value})),e.querySelector(`[data-subj-name]`).addEventListener(`change`,e=>{let t=e.target.value.trim();t&&n({name:t})}),e.querySelector(`[data-subj-cfu]`).addEventListener(`change`,e=>n({cfu:e.target.value?Number(e.target.value):null})),e.querySelector(`[data-subj-drive]`).addEventListener(`change`,e=>n({drive_url:e.target.value.trim()||null}))}),s.querySelector(`#set-pref-form`).addEventListener(`submit`,async e=>{e.preventDefault();let t=e.target;try{h.settings=await f(c.user.id,{review_interval_low:Number(t.review_interval_low.value)||1,review_interval_mid:Number(t.review_interval_mid.value)||3,review_interval_high:Number(t.review_interval_high.value)||7,daily_goal_minutes:Number(t.daily_goal_minutes.value)||0}),h.msg=`Preferenze salvate.`,w(a,s,c,h)}catch(e){h.msg=`Errore preferenze: `+e.message,w(a,s,c,h)}}),s.querySelector(`#set-export`).addEventListener(`click`,async()=>{try{let e=await l(),t={exported_at:new Date().toISOString(),version:1,data:e},n=new Blob([JSON.stringify(t,null,2)],{type:`application/json`}),r=URL.createObjectURL(n),i=document.createElement(`a`),o=new Date;i.href=r,i.download=`study-manager-backup-${b(o.getFullYear(),o.getMonth(),o.getDate())}.json`,i.click(),URL.revokeObjectURL(r),localStorage.setItem(`sm-last-backup`,t.exported_at),h.msg=`Backup esportato.`,w(a,s,c,h)}catch(e){h.msg=`Errore esportazione: `+e.message,w(a,s,c,h)}}),s.querySelector(`#set-import`).addEventListener(`change`,async e=>{let t=e.target.files?.[0];if(t){if(!await x(`Ripristinare i dati dal file selezionato? I record con lo stesso ID verranno aggiornati.`))e.target.value=``;else try{let e=JSON.parse(await t.text()),n=e?.data||e,r=await p(n),i=Object.entries(r).map(([e,t])=>`${e}: ${t}`).join(`, `);await C(a,s,c,i?`Ripristino completato (${i}).`:`Nessun dato da ripristinare.`)}catch(e){h.msg=`Errore ripristino: `+e.message,w(a,s,c,h)}}})}export{S as renderSettings};