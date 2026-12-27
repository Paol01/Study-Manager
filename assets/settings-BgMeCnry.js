import{$t as e,Et as t,Ft as n,M as r,Ot as i,S as a,Z as o,Zt as s,_n as c,cn as l,d as u,dn as d,gn as f,in as p,it as m,mn as h,nt as g,on as _,ot as v,pn as y,sn as b,st as x,un as S}from"./index-BSKSUej3.js";import{o as C,t as w}from"./confirm-BrEi4dvH.js";async function T(e,t){e.innerHTML=`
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
  `;let n=e.querySelector(`#set-status`),r=e.querySelector(`#set-body`);try{await E(n,r,t)}catch(e){n.textContent=`Errore: `+e.message}}async function E(e,n,r,a=``){let o=r.user.id,[s,c,l]=await Promise.all([x(),g(o),m(o).catch(()=>null)]),u=s.find(e=>e.is_current)||s[0]||null,d=u?await t(u.id):[],f={};for(let e of d)f[e.id]=await i(e.id);e.textContent=u?`Anno attivo: ${u.label}`:`Nessun anno accademico configurato`;let p=e.closest(`.set-page`)?.querySelector(`#set-stats`);if(p){let e=Object.values(f).flat(),t=e.reduce((e,t)=>e+(Number(t.cfu)||0),0);p.innerHTML=`
      <span><strong>${s.length}</strong> anni</span>
      <span><strong>${d.length}</strong> semestri</span>
      <span><strong>${e.length}</strong> materie</span>
      <span><strong>${t.toLocaleString(`it-IT`)}</strong> CFU</span>
    `,p.hidden=!u}D(e,n,r,{years:s,currentYear:u,semesters:d,subjectsBySemester:f,profile:c,settings:l||{review_interval_low:1,review_interval_mid:3,review_interval_high:7,daily_goal_minutes:180},msg:a})}function D(t,i,m,g){let{years:x,currentYear:T,semesters:O,subjectsBySemester:k,profile:A,settings:j}=g,M=O.flatMap(e=>(k[e.id]||[]).map(t=>({...t,semesterName:e.name})));i.innerHTML=`
    ${g.msg?`<p class="muted set-msg">${b(g.msg)}</p>`:``}

    <div class="bento-main-split set-split">
      <div class="bento-col">
    <section class="card">
      <h2>Account</h2>
      <p class="muted">Accesso effettuato come <strong>${b(m.user.email)}</strong></p>
      <form id="set-profile-form" class="row">
        <input
          type="text"
          name="display_name"
          value="${b(A?.display_name||``)}"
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
        <label for="set-style" class="muted">Stile</label>
        <select id="set-style">
          <option value="sobrio" ${h()===`sobrio`?`selected`:``}>Nuovo (sobrio)</option>
          <option value="classico" ${h()===`classico`?`selected`:``}>Vecchio (classico)</option>
        </select>
      </div>
      <p class="muted set-row">Colore del sito</p>
      ${f()}
      <div class="set-row" id="set-glass-row" ${h()===`classico`?``:`hidden`}>
        <label for="set-glass" class="muted">Effetto vetro (liquid glass)</label>
        <input type="checkbox" id="set-glass" ${y()?`checked`:``} />
      </div>
    </section>
    <section class="card">
      <h2>Ripassi e obiettivo giornaliero</h2>
      <p class="muted">I giorni qui sotto sono la base: con voti buoni l’intervallo si allunga a ogni ripasso, mentre vicino all’esame si accorcia.</p>
      <form id="set-pref-form" class="stack">
        <div class="set-pref-grid">
          <label class="ex-date-field">
            <span class="muted">Valutazione bassa (giorni)</span>
            <input type="number" name="review_interval_low" min="1" value="${j.review_interval_low}" required />
          </label>
          <label class="ex-date-field">
            <span class="muted">Valutazione media (giorni)</span>
            <input type="number" name="review_interval_mid" min="1" value="${j.review_interval_mid}" required />
          </label>
          <label class="ex-date-field">
            <span class="muted">Valutazione alta (giorni)</span>
            <input type="number" name="review_interval_high" min="1" value="${j.review_interval_high}" required />
          </label>
          <label class="ex-date-field">
            <span class="muted">Obiettivo giornaliero (min)</span>
            <input type="number" name="daily_goal_minutes" min="0" step="15" value="${j.daily_goal_minutes}" required />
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
                  <strong>${b(e.label)}</strong>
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
    ${T?`<section class="card">
             <h2>Semestri · ${b(T.label)}</h2>
             ${O.length?`<div class="stack">
                     ${O.map(e=>`
                       <div class="set-row">
                         <input type="text" data-sem-name="${e.id}" value="${b(e.name)}" aria-label="Nome semestre" />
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
      ${M.length?`<div class="stack">
              ${M.map(e=>`
                <div class="set-subj" data-subj-row="${e.id}">
                  <input type="color" data-subj-color="${e.id}" value="${/^#[0-9a-fA-F]{6}$/.test(e.color||``)?e.color:`#4f8cff`}" aria-label="Colore materia" />
                  <input type="text" data-subj-name="${e.id}" value="${b(e.name)}" aria-label="Nome materia" />
                  <input type="number" step="0.5" min="0" data-subj-cfu="${e.id}" value="${e.cfu??``}" placeholder="CFU" class="set-cfu" aria-label="CFU" />
                  <input type="url" data-subj-drive="${e.id}" value="${b(e.drive_url||``)}" placeholder="Link Drive" aria-label="Link Drive" />
                  <a href="#programma/${e.id}" class="set-link">Programma</a>
                </div>
              `).join(``)}
            </div>`:`<p class="muted">Nessuna materia nell’anno corrente. Aggiungile dalla sezione Programma.</p>`}
    </section>
  `,i.querySelector(`#set-logout`).addEventListener(`click`,()=>l()),c(i),i.querySelector(`#set-style`).addEventListener(`change`,e=>{let t=d(e.target.value);i.querySelector(`#set-glass-row`).hidden=t!==`classico`}),i.querySelector(`#set-glass`).addEventListener(`change`,e=>{S(e.target.checked)}),i.querySelector(`#set-profile-form`).addEventListener(`submit`,async e=>{e.preventDefault();try{await p(m.user.id,e.target.display_name.value.trim()||null),await E(t,i,m,`Profilo salvato.`)}catch(e){g.msg=`Errore profilo: `+e.message,D(t,i,m,g)}}),i.querySelector(`#set-year-form`).addEventListener(`submit`,async e=>{e.preventDefault();let n=e.target;try{await u(n.label.value.trim(),n.make_current.checked),await E(t,i,m)}catch(e){g.msg=`Errore anno: `+e.message,D(t,i,m,g)}}),i.querySelectorAll(`[data-year-current]`).forEach(e=>e.addEventListener(`click`,async()=>{try{await n(e.dataset.yearCurrent),await E(t,i,m)}catch(e){g.msg=`Errore: `+e.message,D(t,i,m,g)}})),i.querySelectorAll(`[data-year-del]`).forEach(e=>e.addEventListener(`click`,async()=>{if(await w(`Eliminare questo anno accademico e i relativi semestri/materie?`))try{await r(e.dataset.yearDel),await E(t,i,m)}catch(e){g.msg=`Errore: `+e.message,D(t,i,m,g)}})),i.querySelector(`#set-sem-form`)?.addEventListener(`submit`,async e=>{e.preventDefault();try{await a(T.id,e.target.name.value.trim()),await E(t,i,m)}catch(e){g.msg=`Errore semestre: `+e.message,D(t,i,m,g)}}),i.querySelectorAll(`[data-sem-name]`).forEach(e=>e.addEventListener(`change`,async()=>{let n=e.value.trim();if(n)try{await s(e.dataset.semName,{name:n}),await E(t,i,m)}catch(e){g.msg=`Errore semestre: `+e.message,D(t,i,m,g)}})),i.querySelectorAll(`[data-subj-row]`).forEach(n=>{let r=n.dataset.subjRow,a=async n=>{try{await e(r,n)}catch(e){g.msg=`Errore materia: `+e.message,D(t,i,m,g)}};n.querySelector(`[data-subj-color]`).addEventListener(`change`,e=>a({color:e.target.value})),n.querySelector(`[data-subj-name]`).addEventListener(`change`,e=>{let t=e.target.value.trim();t&&a({name:t})}),n.querySelector(`[data-subj-cfu]`).addEventListener(`change`,e=>a({cfu:e.target.value?Number(e.target.value):null})),n.querySelector(`[data-subj-drive]`).addEventListener(`change`,e=>a({drive_url:e.target.value.trim()||null}))}),i.querySelector(`#set-pref-form`).addEventListener(`submit`,async e=>{e.preventDefault();let n=e.target;try{g.settings=await _(m.user.id,{review_interval_low:Number(n.review_interval_low.value)||1,review_interval_mid:Number(n.review_interval_mid.value)||3,review_interval_high:Number(n.review_interval_high.value)||7,daily_goal_minutes:Number(n.daily_goal_minutes.value)||0}),g.msg=`Preferenze salvate.`,D(t,i,m,g)}catch(e){g.msg=`Errore preferenze: `+e.message,D(t,i,m,g)}}),i.querySelector(`#set-export`).addEventListener(`click`,async()=>{try{let e=await o(),n={exported_at:new Date().toISOString(),version:1,data:e},r=new Blob([JSON.stringify(n,null,2)],{type:`application/json`}),a=URL.createObjectURL(r),s=document.createElement(`a`),c=new Date;s.href=a,s.download=`study-manager-backup-${C(c.getFullYear(),c.getMonth(),c.getDate())}.json`,s.click(),URL.revokeObjectURL(a),localStorage.setItem(`sm-last-backup`,n.exported_at),g.msg=`Backup esportato.`,D(t,i,m,g)}catch(e){g.msg=`Errore esportazione: `+e.message,D(t,i,m,g)}}),i.querySelector(`#set-import`).addEventListener(`change`,async e=>{let n=e.target.files?.[0];if(n){if(!await w(`Ripristinare i dati dal file selezionato? I record con lo stesso ID verranno aggiornati.`))e.target.value=``;else try{let e=JSON.parse(await n.text()),r=e?.data||e,a=await v(r),o=Object.entries(a).map(([e,t])=>`${e}: ${t}`).join(`, `);await E(t,i,m,o?`Ripristino completato (${o}).`:`Nessun dato da ripristinare.`)}catch(e){g.msg=`Errore ripristino: `+e.message,D(t,i,m,g)}}})}export{T as renderSettings};