import{Bn as e,Ct as t,Gn as n,Ht as r,Jn as i,K as a,Kn as o,Q as s,Qn as c,Un as l,Vn as u,Wn as d,Wt as f,Xt as p,Yn as m,Yt as h,Z as g,Zn as _,b as v,bt as y,et as b,k as x,kt as S,tt as C,u as w,zn as T}from"./index-D9mVFlrp.js";import{t as E}from"./confirm-BEri0ciD.js";async function D(e,t){e.innerHTML=`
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
  `;let n=e.querySelector(`#set-status`),r=e.querySelector(`#set-body`);try{await O(n,r,t)}catch(e){n.textContent=`Errore: `+e.message}}async function O(e,n,r,i=``){let a=r.user.id,[o,c,l]=await Promise.all([C(),g(a),s(a).catch(()=>null)]),u=o.find(e=>e.is_current)||o[0]||null,d=u?await y(u.id):[],f={};for(let e of d)f[e.id]=await t(e.id);e.textContent=u?`Anno attivo: ${u.label}`:`Nessun anno accademico configurato`;let p=e.closest(`.set-page`)?.querySelector(`#set-stats`);if(p){let e=Object.values(f).flat(),t=e.reduce((e,t)=>e+(Number(t.cfu)||0),0);p.innerHTML=`
      <span><strong>${o.length}</strong> anni</span>
      <span><strong>${d.length}</strong> semestri</span>
      <span><strong>${e.length}</strong> materie</span>
      <span><strong>${t.toLocaleString(`it-IT`)}</strong> CFU</span>
    `,p.hidden=!u}k(e,n,r,{years:o,currentYear:u,semesters:d,subjectsBySemester:f,profile:c,settings:l||{daily_goal_minutes:180},msg:i})}function k(t,s,g,y){let{years:C,currentYear:D,semesters:A,subjectsBySemester:j,profile:M,settings:N}=y,P=A.flatMap(e=>(j[e.id]||[]).map(t=>({...t,semesterName:e.name})));s.innerHTML=`
    ${y.msg?`<p class="muted set-msg">${e(y.msg)}</p>`:``}

    <div class="bento-main-split set-split">
      <div class="bento-col">
    <section class="card">
      <h2>Account</h2>
      <p class="muted">Accesso effettuato come <strong>${e(g.user.email)}</strong></p>
      <form id="set-profile-form" class="row">
        <input
          type="text"
          name="display_name"
          value="${e(M?.display_name||``)}"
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
          <option value="sobrio" ${m()===`sobrio`?`selected`:``}>Nuovo (sobrio)</option>
          <option value="citta" ${m()===`citta`?`selected`:``}>Città 3D</option>
          <option value="classico" ${m()===`classico`?`selected`:``}>Vecchio (classico)</option>
        </select>
      </div>
      <p class="muted set-row">Colore del sito</p>
      ${_()}
      <div class="set-row" id="set-motion-row" ${m()===`sobrio`?``:`hidden`}>
        <label for="set-motion" class="muted">Transizioni ed effetti</label>
        <input type="checkbox" id="set-motion" ${d()?`checked`:``} />
      </div>
      <div class="set-row" id="set-glass-row" ${m()===`classico`?``:`hidden`}>
        <label for="set-glass" class="muted">Effetto vetro (liquid glass)</label>
        <input type="checkbox" id="set-glass" ${i()?`checked`:``} />
      </div>
    </section>
    <section class="card">
      <h2>Obiettivo giornaliero</h2>
      <p class="muted">I minuti di studio a cui vuoi arrivare ogni giorno. I ripassi li decide il Piano.</p>
      <form id="set-pref-form" class="stack">
        <div class="set-pref-grid">
          <label class="ex-date-field">
            <span class="muted">Obiettivo giornaliero (min)</span>
            <input type="number" name="daily_goal_minutes" min="0" step="15" value="${N.daily_goal_minutes}" required />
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
      ${C.length?`<div class="stack">
              ${C.map(t=>`
                <div class="set-row">
                  <strong>${e(t.label)}</strong>
                  ${t.is_current?`<span class="badge set-active-badge">Attuale</span>`:``}
                  <span class="set-spacer"></span>
                  ${t.is_current?``:`<button type="button" class="ghost" data-year-current="${t.id}">Imposta attuale</button>`}
                  <button type="button" class="ghost" data-year-del="${t.id}" aria-label="Elimina anno">✕</button>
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
    ${D?`<section class="card">
             <h2>Semestri · ${e(D.label)}</h2>
             ${A.length?`<div class="stack">
                     ${A.map(t=>`
                       <div class="set-row">
                         <input type="text" data-sem-name="${t.id}" value="${e(t.name)}" aria-label="Nome semestre" />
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
      ${P.length?`<div class="stack">
              ${P.map(t=>`
                <div class="set-subj" data-subj-row="${t.id}">
                  <input type="color" data-subj-color="${t.id}" value="${/^#[0-9a-fA-F]{6}$/.test(t.color||``)?t.color:`#4f8cff`}" aria-label="Colore materia" />
                  <input type="text" data-subj-name="${t.id}" value="${e(t.name)}" aria-label="Nome materia" />
                  <input type="number" step="0.5" min="0" data-subj-cfu="${t.id}" value="${t.cfu??``}" placeholder="CFU" class="set-cfu" aria-label="CFU" />
                  <input type="url" data-subj-drive="${t.id}" value="${e(t.drive_url||``)}" placeholder="Link Drive" aria-label="Link Drive" />
                  <a href="#programma/${t.id}" class="set-link">Programma</a>
                </div>
              `).join(``)}
            </div>`:`<p class="muted">Nessuna materia nell’anno corrente. Aggiungile dalla sezione Programma.</p>`}
    </section>
  `,s.querySelector(`#set-logout`).addEventListener(`click`,()=>u()),c(s),s.querySelector(`#set-style`).addEventListener(`change`,e=>{let t=o(e.target.value);l(),s.querySelector(`#set-glass-row`).hidden=t!==`classico`,s.querySelector(`#set-motion-row`).hidden=t!==`sobrio`}),s.querySelector(`#set-motion`).addEventListener(`change`,e=>l(e.target.checked)),s.querySelector(`#set-glass`).addEventListener(`change`,e=>{n(e.target.checked)}),s.querySelector(`#set-profile-form`).addEventListener(`submit`,async e=>{e.preventDefault();try{await h(g.user.id,e.target.display_name.value.trim()||null),await O(t,s,g,`Profilo salvato.`)}catch(e){y.msg=`Errore profilo: `+e.message,k(t,s,g,y)}}),s.querySelector(`#set-year-form`).addEventListener(`submit`,async e=>{e.preventDefault();let n=e.target;try{await w(n.label.value.trim(),n.make_current.checked),await O(t,s,g)}catch(e){y.msg=`Errore anno: `+e.message,k(t,s,g,y)}}),s.querySelectorAll(`[data-year-current]`).forEach(e=>e.addEventListener(`click`,async()=>{try{await S(e.dataset.yearCurrent),await O(t,s,g)}catch(e){y.msg=`Errore: `+e.message,k(t,s,g,y)}})),s.querySelectorAll(`[data-year-del]`).forEach(e=>e.addEventListener(`click`,async()=>{if(await E(`Eliminare questo anno accademico e i relativi semestri/materie?`))try{await x(e.dataset.yearDel),await O(t,s,g)}catch(e){y.msg=`Errore: `+e.message,k(t,s,g,y)}})),s.querySelector(`#set-sem-form`)?.addEventListener(`submit`,async e=>{e.preventDefault();try{await v(D.id,e.target.name.value.trim()),await O(t,s,g)}catch(e){y.msg=`Errore semestre: `+e.message,k(t,s,g,y)}}),s.querySelectorAll(`[data-sem-name]`).forEach(e=>e.addEventListener(`change`,async()=>{let n=e.value.trim();if(n)try{await r(e.dataset.semName,{name:n}),await O(t,s,g)}catch(e){y.msg=`Errore semestre: `+e.message,k(t,s,g,y)}})),s.querySelectorAll(`[data-subj-row]`).forEach(e=>{let n=e.dataset.subjRow,r=async e=>{try{await f(n,e)}catch(e){y.msg=`Errore materia: `+e.message,k(t,s,g,y)}};e.querySelector(`[data-subj-color]`).addEventListener(`change`,e=>r({color:e.target.value})),e.querySelector(`[data-subj-name]`).addEventListener(`change`,e=>{let t=e.target.value.trim();t&&r({name:t})}),e.querySelector(`[data-subj-cfu]`).addEventListener(`change`,e=>r({cfu:e.target.value?Number(e.target.value):null})),e.querySelector(`[data-subj-drive]`).addEventListener(`change`,e=>r({drive_url:e.target.value.trim()||null}))}),s.querySelector(`#set-pref-form`).addEventListener(`submit`,async e=>{e.preventDefault();let n=e.target;try{y.settings=await p(g.user.id,{daily_goal_minutes:Number(n.daily_goal_minutes.value)||0}),y.msg=`Preferenze salvate.`,k(t,s,g,y)}catch(e){y.msg=`Errore preferenze: `+e.message,k(t,s,g,y)}}),s.querySelector(`#set-export`).addEventListener(`click`,async()=>{try{let e=await a(),n={exported_at:new Date().toISOString(),version:1,data:e},r=new Blob([JSON.stringify(n,null,2)],{type:`application/json`}),i=URL.createObjectURL(r),o=document.createElement(`a`),c=new Date;o.href=i,o.download=`study-manager-backup-${T(c.getFullYear(),c.getMonth(),c.getDate())}.json`,o.click(),URL.revokeObjectURL(i),localStorage.setItem(`sm-last-backup`,n.exported_at),y.msg=`Backup esportato.`,k(t,s,g,y)}catch(e){y.msg=`Errore esportazione: `+e.message,k(t,s,g,y)}}),s.querySelector(`#set-import`).addEventListener(`change`,async e=>{let n=e.target.files?.[0];if(n){if(!await E(`Ripristinare i dati dal file selezionato? I record con lo stesso ID verranno aggiornati.`))e.target.value=``;else try{let e=JSON.parse(await n.text()),r=e?.data||e,i=await b(r),a=Object.entries(i).map(([e,t])=>`${e}: ${t}`).join(`, `);await O(t,s,g,a?`Ripristino completato (${a}).`:`Nessun dato da ripristinare.`)}catch(e){y.msg=`Errore ripristino: `+e.message,k(t,s,g,y)}}})}export{D as renderSettings};