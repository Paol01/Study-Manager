import{$ as e,$t as t,Kt as n,Ot as r,T as i,W as a,Wt as o,Y as s,Z as c,Zt as l,en as u,et as d,h as f,i as p,in as m,ln as h,on as g,rn as _,sn as v,tn as y,un as b,xt as x,yt as S}from"./index-DzbSysGQ.js";import{o as C,t as w}from"./confirm-20xiC0Nv.js";async function T(e,t){e.innerHTML=`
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
  `;let n=e.querySelector(`#set-status`),r=e.querySelector(`#set-body`);try{await E(n,r,t)}catch(e){n.textContent=`Errore: `+e.message}}async function E(e,t,n,r=``){let i=n.user.id,[a,o,l]=await Promise.all([d(),s(i),c(i).catch(()=>null)]),u=a.find(e=>e.is_current)||a[0]||null,f=u?await S(u.id):[],p={};for(let e of f)p[e.id]=await x(e.id);e.textContent=u?`Anno attivo: ${u.label}`:`Nessun anno accademico configurato`;let m=e.closest(`.set-page`)?.querySelector(`#set-stats`);if(m){let e=Object.values(p).flat(),t=e.reduce((e,t)=>e+(Number(t.cfu)||0),0);m.innerHTML=`
      <span><strong>${a.length}</strong> anni</span>
      <span><strong>${f.length}</strong> semestri</span>
      <span><strong>${e.length}</strong> materie</span>
      <span><strong>${t.toLocaleString(`it-IT`)}</strong> CFU</span>
    `,m.hidden=!u}D(e,t,n,{years:a,currentYear:u,semesters:f,subjectsBySemester:p,profile:o,settings:l||{review_interval_low:1,review_interval_mid:3,review_interval_high:7,daily_goal_minutes:180},msg:r})}function D(s,c,d,x){let{years:S,currentYear:T,semesters:O,subjectsBySemester:k,profile:A,settings:j}=x,M=O.flatMap(e=>(k[e.id]||[]).map(t=>({...t,semesterName:e.name})));c.innerHTML=`
    ${x.msg?`<p class="muted set-msg">${u(x.msg)}</p>`:``}

    <div class="bento-main-split set-split">
      <div class="bento-col">
    <section class="card">
      <h2>Account</h2>
      <p class="muted">Accesso effettuato come <strong>${u(d.user.email)}</strong></p>
      <form id="set-profile-form" class="row">
        <input
          type="text"
          name="display_name"
          value="${u(A?.display_name||``)}"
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
          <option value="sobrio" ${v()===`sobrio`?`selected`:``}>Nuovo (sobrio)</option>
          <option value="classico" ${v()===`classico`?`selected`:``}>Vecchio (classico)</option>
        </select>
      </div>
      <p class="muted set-row">Colore del sito</p>
      ${h()}
      <div class="set-row" id="set-glass-row" ${v()===`classico`?``:`hidden`}>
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
      ${S.length?`<div class="stack">
              ${S.map(e=>`
                <div class="set-row">
                  <strong>${u(e.label)}</strong>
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
             <h2>Semestri · ${u(T.label)}</h2>
             ${O.length?`<div class="stack">
                     ${O.map(e=>`
                       <div class="set-row">
                         <input type="text" data-sem-name="${e.id}" value="${u(e.name)}" aria-label="Nome semestre" />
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
                  <input type="text" data-subj-name="${e.id}" value="${u(e.name)}" aria-label="Nome materia" />
                  <input type="number" step="0.5" min="0" data-subj-cfu="${e.id}" value="${e.cfu??``}" placeholder="CFU" class="set-cfu" aria-label="CFU" />
                  <input type="url" data-subj-drive="${e.id}" value="${u(e.drive_url||``)}" placeholder="Link Drive" aria-label="Link Drive" />
                  <a href="#programma/${e.id}" class="set-link">Programma</a>
                </div>
              `).join(``)}
            </div>`:`<p class="muted">Nessuna materia nell’anno corrente. Aggiungile dalla sezione Programma.</p>`}
    </section>
  `,c.querySelector(`#set-logout`).addEventListener(`click`,()=>y()),b(c),c.querySelector(`#set-style`).addEventListener(`change`,e=>{let t=m(e.target.value);c.querySelector(`#set-glass-row`).hidden=t!==`classico`}),c.querySelector(`#set-glass`).addEventListener(`change`,e=>{_(e.target.checked)}),c.querySelector(`#set-profile-form`).addEventListener(`submit`,async e=>{e.preventDefault();try{await l(d.user.id,e.target.display_name.value.trim()||null),await E(s,c,d,`Profilo salvato.`)}catch(e){x.msg=`Errore profilo: `+e.message,D(s,c,d,x)}}),c.querySelector(`#set-year-form`).addEventListener(`submit`,async e=>{e.preventDefault();let t=e.target;try{await p(t.label.value.trim(),t.make_current.checked),await E(s,c,d)}catch(e){x.msg=`Errore anno: `+e.message,D(s,c,d,x)}}),c.querySelectorAll(`[data-year-current]`).forEach(e=>e.addEventListener(`click`,async()=>{try{await r(e.dataset.yearCurrent),await E(s,c,d)}catch(e){x.msg=`Errore: `+e.message,D(s,c,d,x)}})),c.querySelectorAll(`[data-year-del]`).forEach(e=>e.addEventListener(`click`,async()=>{if(await w(`Eliminare questo anno accademico e i relativi semestri/materie?`))try{await i(e.dataset.yearDel),await E(s,c,d)}catch(e){x.msg=`Errore: `+e.message,D(s,c,d,x)}})),c.querySelector(`#set-sem-form`)?.addEventListener(`submit`,async e=>{e.preventDefault();try{await f(T.id,e.target.name.value.trim()),await E(s,c,d)}catch(e){x.msg=`Errore semestre: `+e.message,D(s,c,d,x)}}),c.querySelectorAll(`[data-sem-name]`).forEach(e=>e.addEventListener(`change`,async()=>{let t=e.value.trim();if(t)try{await o(e.dataset.semName,{name:t}),await E(s,c,d)}catch(e){x.msg=`Errore semestre: `+e.message,D(s,c,d,x)}})),c.querySelectorAll(`[data-subj-row]`).forEach(e=>{let t=e.dataset.subjRow,r=async e=>{try{await n(t,e)}catch(e){x.msg=`Errore materia: `+e.message,D(s,c,d,x)}};e.querySelector(`[data-subj-color]`).addEventListener(`change`,e=>r({color:e.target.value})),e.querySelector(`[data-subj-name]`).addEventListener(`change`,e=>{let t=e.target.value.trim();t&&r({name:t})}),e.querySelector(`[data-subj-cfu]`).addEventListener(`change`,e=>r({cfu:e.target.value?Number(e.target.value):null})),e.querySelector(`[data-subj-drive]`).addEventListener(`change`,e=>r({drive_url:e.target.value.trim()||null}))}),c.querySelector(`#set-pref-form`).addEventListener(`submit`,async e=>{e.preventDefault();let n=e.target;try{x.settings=await t(d.user.id,{review_interval_low:Number(n.review_interval_low.value)||1,review_interval_mid:Number(n.review_interval_mid.value)||3,review_interval_high:Number(n.review_interval_high.value)||7,daily_goal_minutes:Number(n.daily_goal_minutes.value)||0}),x.msg=`Preferenze salvate.`,D(s,c,d,x)}catch(e){x.msg=`Errore preferenze: `+e.message,D(s,c,d,x)}}),c.querySelector(`#set-export`).addEventListener(`click`,async()=>{try{let e=await a(),t={exported_at:new Date().toISOString(),version:1,data:e},n=new Blob([JSON.stringify(t,null,2)],{type:`application/json`}),r=URL.createObjectURL(n),i=document.createElement(`a`),o=new Date;i.href=r,i.download=`study-manager-backup-${C(o.getFullYear(),o.getMonth(),o.getDate())}.json`,i.click(),URL.revokeObjectURL(r),localStorage.setItem(`sm-last-backup`,t.exported_at),x.msg=`Backup esportato.`,D(s,c,d,x)}catch(e){x.msg=`Errore esportazione: `+e.message,D(s,c,d,x)}}),c.querySelector(`#set-import`).addEventListener(`change`,async t=>{let n=t.target.files?.[0];if(n){if(!await w(`Ripristinare i dati dal file selezionato? I record con lo stesso ID verranno aggiornati.`))t.target.value=``;else try{let t=JSON.parse(await n.text()),r=t?.data||t,i=await e(r),a=Object.entries(i).map(([e,t])=>`${e}: ${t}`).join(`, `);await E(s,c,d,a?`Ripristino completato (${a}).`:`Nessun dato da ripristinare.`)}catch(e){x.msg=`Errore ripristino: `+e.message,D(s,c,d,x)}}})}export{T as renderSettings};