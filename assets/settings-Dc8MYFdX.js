import{$n as e,At as t,Gt as n,Jn as r,K as i,Kn as a,Q as o,Qn as s,Ut as c,Xn as l,Xt as u,Z as d,Zn as f,Zt as p,ar as m,b as h,et as g,ir as _,k as v,nr as y,qn as b,rr as x,tr as S,tt as C,u as w,wt as T,xt as E}from"./index-BlWhp9Rk.js";import{t as D}from"./confirm-DOs5ch40.js";async function O(e,t){e.innerHTML=`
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
  `;let n=e.querySelector(`#set-status`),r=e.querySelector(`#set-body`);try{await k(n,r,t)}catch(e){n.textContent=`Errore: `+e.message}}async function k(e,t,n,r=``){let i=n.user.id,[a,s,c]=await Promise.all([C(),d(i),o(i).catch(()=>null)]),l=a.find(e=>e.is_current)||a[0]||null,u=l?await E(l.id):[],f={};for(let e of u)f[e.id]=await T(e.id);e.textContent=l?`Anno attivo: ${l.label}`:`Nessun anno accademico configurato`;let p=e.closest(`.set-page`)?.querySelector(`#set-stats`);if(p){let e=Object.values(f).flat(),t=e.reduce((e,t)=>e+(Number(t.cfu)||0),0);p.innerHTML=`
      <span><strong>${a.length}</strong> anni</span>
      <span><strong>${u.length}</strong> semestri</span>
      <span><strong>${e.length}</strong> materie</span>
      <span><strong>${t.toLocaleString(`it-IT`)}</strong> CFU</span>
    `,p.hidden=!l}A(e,t,n,{years:a,currentYear:l,semesters:u,subjectsBySemester:f,profile:s,settings:c||{daily_goal_minutes:180},msg:r})}function A(o,d,C,T){let{years:E,currentYear:O,semesters:j,subjectsBySemester:M,profile:N,settings:P}=T,F=j.flatMap(e=>(M[e.id]||[]).map(t=>({...t,semesterName:e.name})));d.innerHTML=`
    ${T.msg?`<p class="muted set-msg">${b(T.msg)}</p>`:``}

    <div class="bento-main-split set-split">
      <div class="bento-col">
    <section class="card">
      <h2>Account</h2>
      <p class="muted">Accesso effettuato come <strong>${b(C.user.email)}</strong></p>
      <form id="set-profile-form" class="row">
        <input
          type="text"
          name="display_name"
          value="${b(N?.display_name||``)}"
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
          <option value="sobrio" ${y()===`sobrio`?`selected`:``}>Nuovo (sobrio)</option>
          <option value="citta" ${y()===`citta`?`selected`:``}>Città 3D</option>
          <option value="terminale" ${y()===`terminale`?`selected`:``}>Terminale 3D</option>
          <option value="classico" ${y()===`classico`?`selected`:``}>Vecchio (classico)</option>
        </select>
      </div>
      <p class="muted set-row">Colore del sito</p>
      ${_()}
      <div class="set-row" id="set-motion-row" ${y()===`classico`?`hidden`:``}>
        <label for="set-motion" class="muted">Transizioni ed effetti</label>
        <input type="checkbox" id="set-motion" ${f()?`checked`:``} />
      </div>
      <div class="set-row" id="set-glass-row" ${y()===`classico`?``:`hidden`}>
        <label for="set-glass" class="muted">Effetto vetro (liquid glass)</label>
        <input type="checkbox" id="set-glass" ${S()?`checked`:``} />
      </div>
    </section>
    <section class="card">
      <h2>Obiettivo giornaliero</h2>
      <p class="muted">I minuti di studio a cui vuoi arrivare ogni giorno. I ripassi li decide il Piano.</p>
      <form id="set-pref-form" class="stack">
        <div class="set-pref-grid">
          <label class="ex-date-field">
            <span class="muted">Obiettivo giornaliero (min)</span>
            <input type="number" name="daily_goal_minutes" min="0" step="15" value="${P.daily_goal_minutes}" required />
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
      ${E.length?`<div class="stack">
              ${E.map(e=>`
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
    ${O?`<section class="card">
             <h2>Semestri · ${b(O.label)}</h2>
             ${j.length?`<div class="stack">
                     ${j.map(e=>`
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
      ${F.length?`<div class="stack">
              ${F.map(e=>`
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
  `,d.querySelector(`#set-logout`).addEventListener(`click`,()=>r()),m(d),d.querySelector(`#set-style`).addEventListener(`change`,t=>{let n=e(t.target.value);l(),d.querySelector(`#set-glass-row`).hidden=n!==`classico`,d.querySelector(`#set-motion-row`).hidden=n===`classico`,d.querySelectorAll(`[data-theme-pick]`).forEach(e=>e.setAttribute(`aria-pressed`,String(e.dataset.themePick===x())))}),d.querySelector(`#set-motion`).addEventListener(`change`,e=>l(e.target.checked)),d.querySelector(`#set-glass`).addEventListener(`change`,e=>{s(e.target.checked)}),d.querySelector(`#set-profile-form`).addEventListener(`submit`,async e=>{e.preventDefault();try{await u(C.user.id,e.target.display_name.value.trim()||null),await k(o,d,C,`Profilo salvato.`)}catch(e){T.msg=`Errore profilo: `+e.message,A(o,d,C,T)}}),d.querySelector(`#set-year-form`).addEventListener(`submit`,async e=>{e.preventDefault();let t=e.target;try{await w(t.label.value.trim(),t.make_current.checked),await k(o,d,C)}catch(e){T.msg=`Errore anno: `+e.message,A(o,d,C,T)}}),d.querySelectorAll(`[data-year-current]`).forEach(e=>e.addEventListener(`click`,async()=>{try{await t(e.dataset.yearCurrent),await k(o,d,C)}catch(e){T.msg=`Errore: `+e.message,A(o,d,C,T)}})),d.querySelectorAll(`[data-year-del]`).forEach(e=>e.addEventListener(`click`,async()=>{if(await D(`Eliminare questo anno accademico e i relativi semestri/materie?`))try{await v(e.dataset.yearDel),await k(o,d,C)}catch(e){T.msg=`Errore: `+e.message,A(o,d,C,T)}})),d.querySelector(`#set-sem-form`)?.addEventListener(`submit`,async e=>{e.preventDefault();try{await h(O.id,e.target.name.value.trim()),await k(o,d,C)}catch(e){T.msg=`Errore semestre: `+e.message,A(o,d,C,T)}}),d.querySelectorAll(`[data-sem-name]`).forEach(e=>e.addEventListener(`change`,async()=>{let t=e.value.trim();if(t)try{await c(e.dataset.semName,{name:t}),await k(o,d,C)}catch(e){T.msg=`Errore semestre: `+e.message,A(o,d,C,T)}})),d.querySelectorAll(`[data-subj-row]`).forEach(e=>{let t=e.dataset.subjRow,r=async e=>{try{await n(t,e)}catch(e){T.msg=`Errore materia: `+e.message,A(o,d,C,T)}};e.querySelector(`[data-subj-color]`).addEventListener(`change`,e=>r({color:e.target.value})),e.querySelector(`[data-subj-name]`).addEventListener(`change`,e=>{let t=e.target.value.trim();t&&r({name:t})}),e.querySelector(`[data-subj-cfu]`).addEventListener(`change`,e=>r({cfu:e.target.value?Number(e.target.value):null})),e.querySelector(`[data-subj-drive]`).addEventListener(`change`,e=>r({drive_url:e.target.value.trim()||null}))}),d.querySelector(`#set-pref-form`).addEventListener(`submit`,async e=>{e.preventDefault();let t=e.target;try{T.settings=await p(C.user.id,{daily_goal_minutes:Number(t.daily_goal_minutes.value)||0}),T.msg=`Preferenze salvate.`,A(o,d,C,T)}catch(e){T.msg=`Errore preferenze: `+e.message,A(o,d,C,T)}}),d.querySelector(`#set-export`).addEventListener(`click`,async()=>{try{let e=await i(),t={exported_at:new Date().toISOString(),version:1,data:e},n=new Blob([JSON.stringify(t,null,2)],{type:`application/json`}),r=URL.createObjectURL(n),s=document.createElement(`a`),c=new Date;s.href=r,s.download=`study-manager-backup-${a(c.getFullYear(),c.getMonth(),c.getDate())}.json`,s.click(),URL.revokeObjectURL(r),localStorage.setItem(`sm-last-backup`,t.exported_at),T.msg=`Backup esportato.`,A(o,d,C,T)}catch(e){T.msg=`Errore esportazione: `+e.message,A(o,d,C,T)}}),d.querySelector(`#set-import`).addEventListener(`change`,async e=>{let t=e.target.files?.[0];if(t){if(!await D(`Ripristinare i dati dal file selezionato? I record con lo stesso ID verranno aggiornati.`))e.target.value=``;else try{let e=JSON.parse(await t.text()),n=e?.data||e,r=await g(n),i=Object.entries(r).map(([e,t])=>`${e}: ${t}`).join(`, `);await k(o,d,C,i?`Ripristino completato (${i}).`:`Nessun dato da ripristinare.`)}catch(e){T.msg=`Errore ripristino: `+e.message,A(o,d,C,T)}}})}export{O as renderSettings};