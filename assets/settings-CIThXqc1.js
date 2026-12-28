import{Ct as e,Gn as t,Ht as n,K as r,Kn as i,Q as a,Qn as o,Wt as s,Xn as c,Xt as l,Yn as u,Yt as d,Z as f,Zn as p,b as m,bt as h,er as g,et as _,ir as v,k as y,kt as b,nr as x,qn as S,rr as C,tr as w,tt as T,u as E}from"./index-DHnH3nA8.js";import{t as D}from"./confirm-poZdUdRg.js";async function O(e,t){e.innerHTML=`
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
  `;let n=e.querySelector(`#set-status`),r=e.querySelector(`#set-body`);try{await k(n,r,t)}catch(e){n.textContent=`Errore: `+e.message}}async function k(t,n,r,i=``){let o=r.user.id,[s,c,l]=await Promise.all([T(),f(o),a(o).catch(()=>null)]),u=s.find(e=>e.is_current)||s[0]||null,d=u?await h(u.id):[],p={};for(let t of d)p[t.id]=await e(t.id);t.textContent=u?`Anno attivo: ${u.label}`:`Nessun anno accademico configurato`;let m=t.closest(`.set-page`)?.querySelector(`#set-stats`);if(m){let e=Object.values(p).flat(),t=e.reduce((e,t)=>e+(Number(t.cfu)||0),0);m.innerHTML=`
      <span><strong>${s.length}</strong> anni</span>
      <span><strong>${d.length}</strong> semestri</span>
      <span><strong>${e.length}</strong> materie</span>
      <span><strong>${t.toLocaleString(`it-IT`)}</strong> CFU</span>
    `,m.hidden=!u}A(t,n,r,{years:s,currentYear:u,semesters:d,subjectsBySemester:p,profile:c,settings:l||{daily_goal_minutes:180},msg:i})}function A(e,a,f,h){let{years:T,currentYear:O,semesters:j,subjectsBySemester:M,profile:N,settings:P}=h,F=j.flatMap(e=>(M[e.id]||[]).map(t=>({...t,semesterName:e.name})));a.innerHTML=`
    ${h.msg?`<p class="muted set-msg">${i(h.msg)}</p>`:``}

    <div class="bento-main-split set-split">
      <div class="bento-col">
    <section class="card">
      <h2>Account</h2>
      <p class="muted">Accesso effettuato come <strong>${i(f.user.email)}</strong></p>
      <form id="set-profile-form" class="row">
        <input
          type="text"
          name="display_name"
          value="${i(N?.display_name||``)}"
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
          <option value="sobrio" ${w()===`sobrio`?`selected`:``}>Nuovo (sobrio)</option>
          <option value="citta" ${w()===`citta`?`selected`:``}>Città 3D</option>
          <option value="terminale" ${w()===`terminale`?`selected`:``}>Terminale 3D</option>
          <option value="classico" ${w()===`classico`?`selected`:``}>Vecchio (classico)</option>
        </select>
      </div>
      <p class="muted set-row">Colore del sito</p>
      ${C()}
      <div class="set-row" id="set-motion-row" ${w()===`classico`?`hidden`:``}>
        <label for="set-motion" class="muted">Transizioni ed effetti</label>
        <input type="checkbox" id="set-motion" ${c()?`checked`:``} />
      </div>
      <div class="set-row" id="set-glass-row" ${w()===`classico`?``:`hidden`}>
        <label for="set-glass" class="muted">Effetto vetro (liquid glass)</label>
        <input type="checkbox" id="set-glass" ${g()?`checked`:``} />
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
      ${T.length?`<div class="stack">
              ${T.map(e=>`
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
        <input type="text" name="label" placeholder="Nuovo anno (es. 2027/2028)" aria-label="Nuovo anno accademico" required />
        <label class="set-check">
          <input type="checkbox" name="make_current" checked />
          <span>Imposta come attuale</span>
        </label>
        <button type="submit">+ Anno</button>
      </form>
    </section>
    ${O?`<section class="card">
             <h2>Semestri · ${i(O.label)}</h2>
             ${j.length?`<div class="stack">
                     ${j.map(e=>`
                       <div class="set-row">
                         <input type="text" data-sem-name="${e.id}" value="${i(e.name)}" aria-label="Nome semestre" />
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
                  <input type="text" data-subj-name="${e.id}" value="${i(e.name)}" aria-label="Nome materia" />
                  <input type="number" step="0.5" min="0" data-subj-cfu="${e.id}" value="${e.cfu??``}" placeholder="CFU" class="set-cfu" aria-label="CFU" />
                  <input type="url" data-subj-drive="${e.id}" value="${i(e.drive_url||``)}" placeholder="Link Drive" aria-label="Link Drive" />
                  <a href="#programma/${e.id}" class="set-link">Programma</a>
                </div>
              `).join(``)}
            </div>`:`<p class="muted">Nessuna materia nell’anno corrente. Aggiungile dalla sezione Programma.</p>`}
    </section>
  `,a.querySelector(`#set-logout`).addEventListener(`click`,()=>S()),v(a),a.querySelector(`#set-style`).addEventListener(`change`,e=>{let t=o(e.target.value);u(),a.querySelector(`#set-glass-row`).hidden=t!==`classico`,a.querySelector(`#set-motion-row`).hidden=t===`classico`,a.querySelectorAll(`[data-theme-pick]`).forEach(e=>e.setAttribute(`aria-pressed`,String(e.dataset.themePick===x())))}),a.querySelector(`#set-motion`).addEventListener(`change`,e=>u(e.target.checked)),a.querySelector(`#set-glass`).addEventListener(`change`,e=>{p(e.target.checked)}),a.querySelector(`#set-profile-form`).addEventListener(`submit`,async t=>{t.preventDefault();try{await d(f.user.id,t.target.display_name.value.trim()||null),await k(e,a,f,`Profilo salvato.`)}catch(t){h.msg=`Errore profilo: `+t.message,A(e,a,f,h)}}),a.querySelector(`#set-year-form`).addEventListener(`submit`,async t=>{t.preventDefault();let n=t.target;try{await E(n.label.value.trim(),n.make_current.checked),await k(e,a,f)}catch(t){h.msg=`Errore anno: `+t.message,A(e,a,f,h)}}),a.querySelectorAll(`[data-year-current]`).forEach(t=>t.addEventListener(`click`,async()=>{try{await b(t.dataset.yearCurrent),await k(e,a,f)}catch(t){h.msg=`Errore: `+t.message,A(e,a,f,h)}})),a.querySelectorAll(`[data-year-del]`).forEach(t=>t.addEventListener(`click`,async()=>{if(await D(`Eliminare questo anno accademico e i relativi semestri/materie?`))try{await y(t.dataset.yearDel),await k(e,a,f)}catch(t){h.msg=`Errore: `+t.message,A(e,a,f,h)}})),a.querySelector(`#set-sem-form`)?.addEventListener(`submit`,async t=>{t.preventDefault();try{await m(O.id,t.target.name.value.trim()),await k(e,a,f)}catch(t){h.msg=`Errore semestre: `+t.message,A(e,a,f,h)}}),a.querySelectorAll(`[data-sem-name]`).forEach(t=>t.addEventListener(`change`,async()=>{let r=t.value.trim();if(r)try{await n(t.dataset.semName,{name:r}),await k(e,a,f)}catch(t){h.msg=`Errore semestre: `+t.message,A(e,a,f,h)}})),a.querySelectorAll(`[data-subj-row]`).forEach(t=>{let n=t.dataset.subjRow,r=async t=>{try{await s(n,t)}catch(t){h.msg=`Errore materia: `+t.message,A(e,a,f,h)}};t.querySelector(`[data-subj-color]`).addEventListener(`change`,e=>r({color:e.target.value})),t.querySelector(`[data-subj-name]`).addEventListener(`change`,e=>{let t=e.target.value.trim();t&&r({name:t})}),t.querySelector(`[data-subj-cfu]`).addEventListener(`change`,e=>r({cfu:e.target.value?Number(e.target.value):null})),t.querySelector(`[data-subj-drive]`).addEventListener(`change`,e=>r({drive_url:e.target.value.trim()||null}))}),a.querySelector(`#set-pref-form`).addEventListener(`submit`,async t=>{t.preventDefault();let n=t.target;try{h.settings=await l(f.user.id,{daily_goal_minutes:Number(n.daily_goal_minutes.value)||0}),h.msg=`Preferenze salvate.`,A(e,a,f,h)}catch(t){h.msg=`Errore preferenze: `+t.message,A(e,a,f,h)}}),a.querySelector(`#set-export`).addEventListener(`click`,async()=>{try{let n=await r(),i={exported_at:new Date().toISOString(),version:1,data:n},o=new Blob([JSON.stringify(i,null,2)],{type:`application/json`}),s=URL.createObjectURL(o),c=document.createElement(`a`),l=new Date;c.href=s,c.download=`study-manager-backup-${t(l.getFullYear(),l.getMonth(),l.getDate())}.json`,c.click(),URL.revokeObjectURL(s),localStorage.setItem(`sm-last-backup`,i.exported_at),h.msg=`Backup esportato.`,A(e,a,f,h)}catch(t){h.msg=`Errore esportazione: `+t.message,A(e,a,f,h)}}),a.querySelector(`#set-import`).addEventListener(`change`,async t=>{let n=t.target.files?.[0];if(n){if(!await D(`Ripristinare i dati dal file selezionato? I record con lo stesso ID verranno aggiornati.`))t.target.value=``;else try{let t=JSON.parse(await n.text()),r=t?.data||t,i=await _(r),o=Object.entries(i).map(([e,t])=>`${e}: ${t}`).join(`, `);await k(e,a,f,o?`Ripristino completato (${o}).`:`Nessun dato da ripristinare.`)}catch(t){h.msg=`Errore ripristino: `+t.message,A(e,a,f,h)}}})}export{O as renderSettings};