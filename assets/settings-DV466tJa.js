import{Bn as e,Gn as t,Hn as n,Jn as r,Jt as i,K as a,Kn as o,Ot as s,Q as c,Rn as l,St as u,Un as d,Ut as f,Vt as p,Yn as m,Yt as h,Z as g,b as _,bt as v,et as y,k as b,tt as x,u as S,zn as C}from"./index-CjGw1f1h.js";import{t as w}from"./confirm-B8yMesck.js";async function T(e,t){e.innerHTML=`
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
  `;let n=e.querySelector(`#set-status`),r=e.querySelector(`#set-body`);try{await E(n,r,t)}catch(e){n.textContent=`Errore: `+e.message}}async function E(e,t,n,r=``){let i=n.user.id,[a,o,s]=await Promise.all([x(),g(i),c(i).catch(()=>null)]),l=a.find(e=>e.is_current)||a[0]||null,d=l?await v(l.id):[],f={};for(let e of d)f[e.id]=await u(e.id);e.textContent=l?`Anno attivo: ${l.label}`:`Nessun anno accademico configurato`;let p=e.closest(`.set-page`)?.querySelector(`#set-stats`);if(p){let e=Object.values(f).flat(),t=e.reduce((e,t)=>e+(Number(t.cfu)||0),0);p.innerHTML=`
      <span><strong>${a.length}</strong> anni</span>
      <span><strong>${d.length}</strong> semestri</span>
      <span><strong>${e.length}</strong> materie</span>
      <span><strong>${t.toLocaleString(`it-IT`)}</strong> CFU</span>
    `,p.hidden=!l}D(e,t,n,{years:a,currentYear:l,semesters:d,subjectsBySemester:f,profile:o,settings:s||{daily_goal_minutes:180},msg:r})}function D(c,u,g,v){let{years:x,currentYear:T,semesters:O,subjectsBySemester:k,profile:A,settings:j}=v,M=O.flatMap(e=>(k[e.id]||[]).map(t=>({...t,semesterName:e.name})));u.innerHTML=`
    ${v.msg?`<p class="muted set-msg">${C(v.msg)}</p>`:``}

    <div class="bento-main-split set-split">
      <div class="bento-col">
    <section class="card">
      <h2>Account</h2>
      <p class="muted">Accesso effettuato come <strong>${C(g.user.email)}</strong></p>
      <form id="set-profile-form" class="row">
        <input
          type="text"
          name="display_name"
          value="${C(A?.display_name||``)}"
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
          <option value="sobrio" ${o()===`sobrio`?`selected`:``}>Nuovo (sobrio)</option>
          <option value="classico" ${o()===`classico`?`selected`:``}>Vecchio (classico)</option>
        </select>
      </div>
      <p class="muted set-row">Colore del sito</p>
      ${r()}
      <div class="set-row" id="set-glass-row" ${o()===`classico`?``:`hidden`}>
        <label for="set-glass" class="muted">Effetto vetro (liquid glass)</label>
        <input type="checkbox" id="set-glass" ${t()?`checked`:``} />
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
                  <strong>${C(e.label)}</strong>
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
             <h2>Semestri · ${C(T.label)}</h2>
             ${O.length?`<div class="stack">
                     ${O.map(e=>`
                       <div class="set-row">
                         <input type="text" data-sem-name="${e.id}" value="${C(e.name)}" aria-label="Nome semestre" />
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
                  <input type="text" data-subj-name="${e.id}" value="${C(e.name)}" aria-label="Nome materia" />
                  <input type="number" step="0.5" min="0" data-subj-cfu="${e.id}" value="${e.cfu??``}" placeholder="CFU" class="set-cfu" aria-label="CFU" />
                  <input type="url" data-subj-drive="${e.id}" value="${C(e.drive_url||``)}" placeholder="Link Drive" aria-label="Link Drive" />
                  <a href="#programma/${e.id}" class="set-link">Programma</a>
                </div>
              `).join(``)}
            </div>`:`<p class="muted">Nessuna materia nell’anno corrente. Aggiungile dalla sezione Programma.</p>`}
    </section>
  `,u.querySelector(`#set-logout`).addEventListener(`click`,()=>e()),m(u),u.querySelector(`#set-style`).addEventListener(`change`,e=>{let t=d(e.target.value);u.querySelector(`#set-glass-row`).hidden=t!==`classico`}),u.querySelector(`#set-glass`).addEventListener(`change`,e=>{n(e.target.checked)}),u.querySelector(`#set-profile-form`).addEventListener(`submit`,async e=>{e.preventDefault();try{await i(g.user.id,e.target.display_name.value.trim()||null),await E(c,u,g,`Profilo salvato.`)}catch(e){v.msg=`Errore profilo: `+e.message,D(c,u,g,v)}}),u.querySelector(`#set-year-form`).addEventListener(`submit`,async e=>{e.preventDefault();let t=e.target;try{await S(t.label.value.trim(),t.make_current.checked),await E(c,u,g)}catch(e){v.msg=`Errore anno: `+e.message,D(c,u,g,v)}}),u.querySelectorAll(`[data-year-current]`).forEach(e=>e.addEventListener(`click`,async()=>{try{await s(e.dataset.yearCurrent),await E(c,u,g)}catch(e){v.msg=`Errore: `+e.message,D(c,u,g,v)}})),u.querySelectorAll(`[data-year-del]`).forEach(e=>e.addEventListener(`click`,async()=>{if(await w(`Eliminare questo anno accademico e i relativi semestri/materie?`))try{await b(e.dataset.yearDel),await E(c,u,g)}catch(e){v.msg=`Errore: `+e.message,D(c,u,g,v)}})),u.querySelector(`#set-sem-form`)?.addEventListener(`submit`,async e=>{e.preventDefault();try{await _(T.id,e.target.name.value.trim()),await E(c,u,g)}catch(e){v.msg=`Errore semestre: `+e.message,D(c,u,g,v)}}),u.querySelectorAll(`[data-sem-name]`).forEach(e=>e.addEventListener(`change`,async()=>{let t=e.value.trim();if(t)try{await p(e.dataset.semName,{name:t}),await E(c,u,g)}catch(e){v.msg=`Errore semestre: `+e.message,D(c,u,g,v)}})),u.querySelectorAll(`[data-subj-row]`).forEach(e=>{let t=e.dataset.subjRow,n=async e=>{try{await f(t,e)}catch(e){v.msg=`Errore materia: `+e.message,D(c,u,g,v)}};e.querySelector(`[data-subj-color]`).addEventListener(`change`,e=>n({color:e.target.value})),e.querySelector(`[data-subj-name]`).addEventListener(`change`,e=>{let t=e.target.value.trim();t&&n({name:t})}),e.querySelector(`[data-subj-cfu]`).addEventListener(`change`,e=>n({cfu:e.target.value?Number(e.target.value):null})),e.querySelector(`[data-subj-drive]`).addEventListener(`change`,e=>n({drive_url:e.target.value.trim()||null}))}),u.querySelector(`#set-pref-form`).addEventListener(`submit`,async e=>{e.preventDefault();let t=e.target;try{v.settings=await h(g.user.id,{daily_goal_minutes:Number(t.daily_goal_minutes.value)||0}),v.msg=`Preferenze salvate.`,D(c,u,g,v)}catch(e){v.msg=`Errore preferenze: `+e.message,D(c,u,g,v)}}),u.querySelector(`#set-export`).addEventListener(`click`,async()=>{try{let e=await a(),t={exported_at:new Date().toISOString(),version:1,data:e},n=new Blob([JSON.stringify(t,null,2)],{type:`application/json`}),r=URL.createObjectURL(n),i=document.createElement(`a`),o=new Date;i.href=r,i.download=`study-manager-backup-${l(o.getFullYear(),o.getMonth(),o.getDate())}.json`,i.click(),URL.revokeObjectURL(r),localStorage.setItem(`sm-last-backup`,t.exported_at),v.msg=`Backup esportato.`,D(c,u,g,v)}catch(e){v.msg=`Errore esportazione: `+e.message,D(c,u,g,v)}}),u.querySelector(`#set-import`).addEventListener(`change`,async e=>{let t=e.target.files?.[0];if(t){if(!await w(`Ripristinare i dati dal file selezionato? I record con lo stesso ID verranno aggiornati.`))e.target.value=``;else try{let e=JSON.parse(await t.text()),n=e?.data||e,r=await y(n),i=Object.entries(r).map(([e,t])=>`${e}: ${t}`).join(`, `);await E(c,u,g,i?`Ripristino completato (${i}).`:`Nessun dato da ripristinare.`)}catch(e){v.msg=`Errore ripristino: `+e.message,D(c,u,g,v)}}})}export{T as renderSettings};