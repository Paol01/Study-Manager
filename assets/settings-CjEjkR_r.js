import{Bn as e,Ct as t,Ht as n,K as r,Kn as i,Q as a,Un as o,Vn as s,Wn as c,Wt as l,Xn as u,Xt as d,Yn as f,Yt as p,Z as m,b as h,bt as g,et as _,k as v,kt as y,qn as b,tt as x,u as S,zn as C}from"./index-DiT_X4GX.js";import{t as w}from"./confirm-4lrRyYa9.js";async function T(e,t){e.innerHTML=`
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
  `;let n=e.querySelector(`#set-status`),r=e.querySelector(`#set-body`);try{await E(n,r,t)}catch(e){n.textContent=`Errore: `+e.message}}async function E(e,n,r,i=``){let o=r.user.id,[s,c,l]=await Promise.all([x(),m(o),a(o).catch(()=>null)]),u=s.find(e=>e.is_current)||s[0]||null,d=u?await g(u.id):[],f={};for(let e of d)f[e.id]=await t(e.id);e.textContent=u?`Anno attivo: ${u.label}`:`Nessun anno accademico configurato`;let p=e.closest(`.set-page`)?.querySelector(`#set-stats`);if(p){let e=Object.values(f).flat(),t=e.reduce((e,t)=>e+(Number(t.cfu)||0),0);p.innerHTML=`
      <span><strong>${s.length}</strong> anni</span>
      <span><strong>${d.length}</strong> semestri</span>
      <span><strong>${e.length}</strong> materie</span>
      <span><strong>${t.toLocaleString(`it-IT`)}</strong> CFU</span>
    `,p.hidden=!u}D(e,n,r,{years:s,currentYear:u,semesters:d,subjectsBySemester:f,profile:c,settings:l||{daily_goal_minutes:180},msg:i})}function D(t,a,m,g){let{years:x,currentYear:T,semesters:O,subjectsBySemester:k,profile:A,settings:j}=g,M=O.flatMap(e=>(k[e.id]||[]).map(t=>({...t,semesterName:e.name})));a.innerHTML=`
    ${g.msg?`<p class="muted set-msg">${e(g.msg)}</p>`:``}

    <div class="bento-main-split set-split">
      <div class="bento-col">
    <section class="card">
      <h2>Account</h2>
      <p class="muted">Accesso effettuato come <strong>${e(m.user.email)}</strong></p>
      <form id="set-profile-form" class="row">
        <input
          type="text"
          name="display_name"
          value="${e(A?.display_name||``)}"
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
          <option value="sobrio" ${b()===`sobrio`?`selected`:``}>Nuovo (sobrio)</option>
          <option value="citta" ${b()===`citta`?`selected`:``}>Città 3D</option>
          <option value="classico" ${b()===`classico`?`selected`:``}>Vecchio (classico)</option>
        </select>
      </div>
      <p class="muted set-row">Colore del sito</p>
      ${f()}
      <div class="set-row" id="set-glass-row" ${b()===`classico`?``:`hidden`}>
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
              ${x.map(t=>`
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
    ${T?`<section class="card">
             <h2>Semestri · ${e(T.label)}</h2>
             ${O.length?`<div class="stack">
                     ${O.map(t=>`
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
      ${M.length?`<div class="stack">
              ${M.map(t=>`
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
  `,a.querySelector(`#set-logout`).addEventListener(`click`,()=>s()),u(a),a.querySelector(`#set-style`).addEventListener(`change`,e=>{let t=c(e.target.value);a.querySelector(`#set-glass-row`).hidden=t!==`classico`}),a.querySelector(`#set-glass`).addEventListener(`change`,e=>{o(e.target.checked)}),a.querySelector(`#set-profile-form`).addEventListener(`submit`,async e=>{e.preventDefault();try{await p(m.user.id,e.target.display_name.value.trim()||null),await E(t,a,m,`Profilo salvato.`)}catch(e){g.msg=`Errore profilo: `+e.message,D(t,a,m,g)}}),a.querySelector(`#set-year-form`).addEventListener(`submit`,async e=>{e.preventDefault();let n=e.target;try{await S(n.label.value.trim(),n.make_current.checked),await E(t,a,m)}catch(e){g.msg=`Errore anno: `+e.message,D(t,a,m,g)}}),a.querySelectorAll(`[data-year-current]`).forEach(e=>e.addEventListener(`click`,async()=>{try{await y(e.dataset.yearCurrent),await E(t,a,m)}catch(e){g.msg=`Errore: `+e.message,D(t,a,m,g)}})),a.querySelectorAll(`[data-year-del]`).forEach(e=>e.addEventListener(`click`,async()=>{if(await w(`Eliminare questo anno accademico e i relativi semestri/materie?`))try{await v(e.dataset.yearDel),await E(t,a,m)}catch(e){g.msg=`Errore: `+e.message,D(t,a,m,g)}})),a.querySelector(`#set-sem-form`)?.addEventListener(`submit`,async e=>{e.preventDefault();try{await h(T.id,e.target.name.value.trim()),await E(t,a,m)}catch(e){g.msg=`Errore semestre: `+e.message,D(t,a,m,g)}}),a.querySelectorAll(`[data-sem-name]`).forEach(e=>e.addEventListener(`change`,async()=>{let r=e.value.trim();if(r)try{await n(e.dataset.semName,{name:r}),await E(t,a,m)}catch(e){g.msg=`Errore semestre: `+e.message,D(t,a,m,g)}})),a.querySelectorAll(`[data-subj-row]`).forEach(e=>{let n=e.dataset.subjRow,r=async e=>{try{await l(n,e)}catch(e){g.msg=`Errore materia: `+e.message,D(t,a,m,g)}};e.querySelector(`[data-subj-color]`).addEventListener(`change`,e=>r({color:e.target.value})),e.querySelector(`[data-subj-name]`).addEventListener(`change`,e=>{let t=e.target.value.trim();t&&r({name:t})}),e.querySelector(`[data-subj-cfu]`).addEventListener(`change`,e=>r({cfu:e.target.value?Number(e.target.value):null})),e.querySelector(`[data-subj-drive]`).addEventListener(`change`,e=>r({drive_url:e.target.value.trim()||null}))}),a.querySelector(`#set-pref-form`).addEventListener(`submit`,async e=>{e.preventDefault();let n=e.target;try{g.settings=await d(m.user.id,{daily_goal_minutes:Number(n.daily_goal_minutes.value)||0}),g.msg=`Preferenze salvate.`,D(t,a,m,g)}catch(e){g.msg=`Errore preferenze: `+e.message,D(t,a,m,g)}}),a.querySelector(`#set-export`).addEventListener(`click`,async()=>{try{let e=await r(),n={exported_at:new Date().toISOString(),version:1,data:e},i=new Blob([JSON.stringify(n,null,2)],{type:`application/json`}),o=URL.createObjectURL(i),s=document.createElement(`a`),c=new Date;s.href=o,s.download=`study-manager-backup-${C(c.getFullYear(),c.getMonth(),c.getDate())}.json`,s.click(),URL.revokeObjectURL(o),localStorage.setItem(`sm-last-backup`,n.exported_at),g.msg=`Backup esportato.`,D(t,a,m,g)}catch(e){g.msg=`Errore esportazione: `+e.message,D(t,a,m,g)}}),a.querySelector(`#set-import`).addEventListener(`change`,async e=>{let n=e.target.files?.[0];if(n){if(!await w(`Ripristinare i dati dal file selezionato? I record con lo stesso ID verranno aggiornati.`))e.target.value=``;else try{let e=JSON.parse(await n.text()),r=e?.data||e,i=await _(r),o=Object.entries(i).map(([e,t])=>`${e}: ${t}`).join(`, `);await E(t,a,m,o?`Ripristino completato (${o}).`:`Nessun dato da ripristinare.`)}catch(e){g.msg=`Errore ripristino: `+e.message,D(t,a,m,g)}}})}export{T as renderSettings};