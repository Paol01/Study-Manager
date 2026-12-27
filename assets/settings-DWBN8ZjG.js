import{Gn as e,Hn as t,Jn as n,Jt as r,K as i,Ln as a,Ot as o,Q as s,Rn as c,St as l,Ut as u,Vn as d,Vt as f,Wn as p,Yt as m,Z as h,b as g,bt as _,et as v,k as y,qn as b,tt as x,u as S,zn as C}from"./index-f9FE3Rh0.js";import{t as w}from"./confirm-guJeu356.js";async function T(e,t){e.innerHTML=`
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
  `;let n=e.querySelector(`#set-status`),r=e.querySelector(`#set-body`);try{await E(n,r,t)}catch(e){n.textContent=`Errore: `+e.message}}async function E(e,t,n,r=``){let i=n.user.id,[a,o,c]=await Promise.all([x(),h(i),s(i).catch(()=>null)]),u=a.find(e=>e.is_current)||a[0]||null,d=u?await _(u.id):[],f={};for(let e of d)f[e.id]=await l(e.id);e.textContent=u?`Anno attivo: ${u.label}`:`Nessun anno accademico configurato`;let p=e.closest(`.set-page`)?.querySelector(`#set-stats`);if(p){let e=Object.values(f).flat(),t=e.reduce((e,t)=>e+(Number(t.cfu)||0),0);p.innerHTML=`
      <span><strong>${a.length}</strong> anni</span>
      <span><strong>${d.length}</strong> semestri</span>
      <span><strong>${e.length}</strong> materie</span>
      <span><strong>${t.toLocaleString(`it-IT`)}</strong> CFU</span>
    `,p.hidden=!u}D(e,t,n,{years:a,currentYear:u,semesters:d,subjectsBySemester:f,profile:o,settings:c||{daily_goal_minutes:180},msg:r})}function D(s,l,h,_){let{years:x,currentYear:T,semesters:O,subjectsBySemester:k,profile:A,settings:j}=_,M=O.flatMap(e=>(k[e.id]||[]).map(t=>({...t,semesterName:e.name})));l.innerHTML=`
    ${_.msg?`<p class="muted set-msg">${c(_.msg)}</p>`:``}

    <div class="bento-main-split set-split">
      <div class="bento-col">
    <section class="card">
      <h2>Account</h2>
      <p class="muted">Accesso effettuato come <strong>${c(h.user.email)}</strong></p>
      <form id="set-profile-form" class="row">
        <input
          type="text"
          name="display_name"
          value="${c(A?.display_name||``)}"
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
          <option value="sobrio" ${e()===`sobrio`?`selected`:``}>Nuovo (sobrio)</option>
          <option value="classico" ${e()===`classico`?`selected`:``}>Vecchio (classico)</option>
        </select>
      </div>
      <p class="muted set-row">Colore del sito</p>
      ${b()}
      <div class="set-row" id="set-glass-row" ${e()===`classico`?``:`hidden`}>
        <label for="set-glass" class="muted">Effetto vetro (liquid glass)</label>
        <input type="checkbox" id="set-glass" ${p()?`checked`:``} />
      </div>
    </section>
    <section class="card">
      <h2>Obiettivo giornaliero</h2>
      <p class="muted">I minuti di studio a cui vuoi arrivare ogni giorno. I ripassi li decide il Piano.</p>
      <form id="set-pref-form" class="stack">
        <div class="set-pref-grid">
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
                  <strong>${c(e.label)}</strong>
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
             <h2>Semestri · ${c(T.label)}</h2>
             ${O.length?`<div class="stack">
                     ${O.map(e=>`
                       <div class="set-row">
                         <input type="text" data-sem-name="${e.id}" value="${c(e.name)}" aria-label="Nome semestre" />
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
                  <input type="text" data-subj-name="${e.id}" value="${c(e.name)}" aria-label="Nome materia" />
                  <input type="number" step="0.5" min="0" data-subj-cfu="${e.id}" value="${e.cfu??``}" placeholder="CFU" class="set-cfu" aria-label="CFU" />
                  <input type="url" data-subj-drive="${e.id}" value="${c(e.drive_url||``)}" placeholder="Link Drive" aria-label="Link Drive" />
                  <a href="#programma/${e.id}" class="set-link">Programma</a>
                </div>
              `).join(``)}
            </div>`:`<p class="muted">Nessuna materia nell’anno corrente. Aggiungile dalla sezione Programma.</p>`}
    </section>
  `,l.querySelector(`#set-logout`).addEventListener(`click`,()=>C()),n(l),l.querySelector(`#set-style`).addEventListener(`change`,e=>{let n=t(e.target.value);l.querySelector(`#set-glass-row`).hidden=n!==`classico`}),l.querySelector(`#set-glass`).addEventListener(`change`,e=>{d(e.target.checked)}),l.querySelector(`#set-profile-form`).addEventListener(`submit`,async e=>{e.preventDefault();try{await r(h.user.id,e.target.display_name.value.trim()||null),await E(s,l,h,`Profilo salvato.`)}catch(e){_.msg=`Errore profilo: `+e.message,D(s,l,h,_)}}),l.querySelector(`#set-year-form`).addEventListener(`submit`,async e=>{e.preventDefault();let t=e.target;try{await S(t.label.value.trim(),t.make_current.checked),await E(s,l,h)}catch(e){_.msg=`Errore anno: `+e.message,D(s,l,h,_)}}),l.querySelectorAll(`[data-year-current]`).forEach(e=>e.addEventListener(`click`,async()=>{try{await o(e.dataset.yearCurrent),await E(s,l,h)}catch(e){_.msg=`Errore: `+e.message,D(s,l,h,_)}})),l.querySelectorAll(`[data-year-del]`).forEach(e=>e.addEventListener(`click`,async()=>{if(await w(`Eliminare questo anno accademico e i relativi semestri/materie?`))try{await y(e.dataset.yearDel),await E(s,l,h)}catch(e){_.msg=`Errore: `+e.message,D(s,l,h,_)}})),l.querySelector(`#set-sem-form`)?.addEventListener(`submit`,async e=>{e.preventDefault();try{await g(T.id,e.target.name.value.trim()),await E(s,l,h)}catch(e){_.msg=`Errore semestre: `+e.message,D(s,l,h,_)}}),l.querySelectorAll(`[data-sem-name]`).forEach(e=>e.addEventListener(`change`,async()=>{let t=e.value.trim();if(t)try{await f(e.dataset.semName,{name:t}),await E(s,l,h)}catch(e){_.msg=`Errore semestre: `+e.message,D(s,l,h,_)}})),l.querySelectorAll(`[data-subj-row]`).forEach(e=>{let t=e.dataset.subjRow,n=async e=>{try{await u(t,e)}catch(e){_.msg=`Errore materia: `+e.message,D(s,l,h,_)}};e.querySelector(`[data-subj-color]`).addEventListener(`change`,e=>n({color:e.target.value})),e.querySelector(`[data-subj-name]`).addEventListener(`change`,e=>{let t=e.target.value.trim();t&&n({name:t})}),e.querySelector(`[data-subj-cfu]`).addEventListener(`change`,e=>n({cfu:e.target.value?Number(e.target.value):null})),e.querySelector(`[data-subj-drive]`).addEventListener(`change`,e=>n({drive_url:e.target.value.trim()||null}))}),l.querySelector(`#set-pref-form`).addEventListener(`submit`,async e=>{e.preventDefault();let t=e.target;try{_.settings=await m(h.user.id,{daily_goal_minutes:Number(t.daily_goal_minutes.value)||0}),_.msg=`Preferenze salvate.`,D(s,l,h,_)}catch(e){_.msg=`Errore preferenze: `+e.message,D(s,l,h,_)}}),l.querySelector(`#set-export`).addEventListener(`click`,async()=>{try{let e=await i(),t={exported_at:new Date().toISOString(),version:1,data:e},n=new Blob([JSON.stringify(t,null,2)],{type:`application/json`}),r=URL.createObjectURL(n),o=document.createElement(`a`),c=new Date;o.href=r,o.download=`study-manager-backup-${a(c.getFullYear(),c.getMonth(),c.getDate())}.json`,o.click(),URL.revokeObjectURL(r),localStorage.setItem(`sm-last-backup`,t.exported_at),_.msg=`Backup esportato.`,D(s,l,h,_)}catch(e){_.msg=`Errore esportazione: `+e.message,D(s,l,h,_)}}),l.querySelector(`#set-import`).addEventListener(`change`,async e=>{let t=e.target.files?.[0];if(t){if(!await w(`Ripristinare i dati dal file selezionato? I record con lo stesso ID verranno aggiornati.`))e.target.value=``;else try{let e=JSON.parse(await t.text()),n=e?.data||e,r=await v(n),i=Object.entries(r).map(([e,t])=>`${e}: ${t}`).join(`, `);await E(s,l,h,i?`Ripristino completato (${i}).`:`Nessun dato da ripristinare.`)}catch(e){_.msg=`Errore ripristino: `+e.message,D(s,l,h,_)}}})}export{T as renderSettings};