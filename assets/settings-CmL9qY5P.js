import{Dt as e,It as t,M as n,Qt as r,S as i,Z as a,_n as o,an as s,cn as c,d as l,dn as u,en as d,fn as f,hn as p,it as m,kt as h,ln as g,mn as _,nt as v,ot as y,sn as b,st as x,vn as S}from"./index-DPqLTEfg.js";import{o as C,t as w}from"./confirm-DoTiNOz6.js";async function T(e,t){e.innerHTML=`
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
  `;let n=e.querySelector(`#set-status`),r=e.querySelector(`#set-body`);try{await E(n,r,t)}catch(e){n.textContent=`Errore: `+e.message}}async function E(t,n,r,i=``){let a=r.user.id,[o,s,c]=await Promise.all([x(),v(a),m(a).catch(()=>null)]),l=o.find(e=>e.is_current)||o[0]||null,u=l?await e(l.id):[],d={};for(let e of u)d[e.id]=await h(e.id);t.textContent=l?`Anno attivo: ${l.label}`:`Nessun anno accademico configurato`;let f=t.closest(`.set-page`)?.querySelector(`#set-stats`);if(f){let e=Object.values(d).flat(),t=e.reduce((e,t)=>e+(Number(t.cfu)||0),0);f.innerHTML=`
      <span><strong>${o.length}</strong> anni</span>
      <span><strong>${u.length}</strong> semestri</span>
      <span><strong>${e.length}</strong> materie</span>
      <span><strong>${t.toLocaleString(`it-IT`)}</strong> CFU</span>
    `,f.hidden=!l}D(t,n,r,{years:o,currentYear:l,semesters:u,subjectsBySemester:d,profile:s,settings:c||{review_interval_low:1,review_interval_mid:3,review_interval_high:7,daily_goal_minutes:180},msg:i})}function D(e,m,h,v){let{years:x,currentYear:T,semesters:O,subjectsBySemester:k,profile:A,settings:j}=v,M=O.flatMap(e=>(k[e.id]||[]).map(t=>({...t,semesterName:e.name})));m.innerHTML=`
    ${v.msg?`<p class="muted set-msg">${c(v.msg)}</p>`:``}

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
          <option value="sobrio" ${p()===`sobrio`?`selected`:``}>Nuovo (sobrio)</option>
          <option value="classico" ${p()===`classico`?`selected`:``}>Vecchio (classico)</option>
        </select>
      </div>
      <p class="muted set-row">Colore del sito</p>
      ${o()}
      <div class="set-row" id="set-glass-row" ${p()===`classico`?``:`hidden`}>
        <label for="set-glass" class="muted">Effetto vetro (liquid glass)</label>
        <input type="checkbox" id="set-glass" ${_()?`checked`:``} />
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
  `,m.querySelector(`#set-logout`).addEventListener(`click`,()=>g()),S(m),m.querySelector(`#set-style`).addEventListener(`change`,e=>{let t=f(e.target.value);m.querySelector(`#set-glass-row`).hidden=t!==`classico`}),m.querySelector(`#set-glass`).addEventListener(`change`,e=>{u(e.target.checked)}),m.querySelector(`#set-profile-form`).addEventListener(`submit`,async t=>{t.preventDefault();try{await s(h.user.id,t.target.display_name.value.trim()||null),await E(e,m,h,`Profilo salvato.`)}catch(t){v.msg=`Errore profilo: `+t.message,D(e,m,h,v)}}),m.querySelector(`#set-year-form`).addEventListener(`submit`,async t=>{t.preventDefault();let n=t.target;try{await l(n.label.value.trim(),n.make_current.checked),await E(e,m,h)}catch(t){v.msg=`Errore anno: `+t.message,D(e,m,h,v)}}),m.querySelectorAll(`[data-year-current]`).forEach(n=>n.addEventListener(`click`,async()=>{try{await t(n.dataset.yearCurrent),await E(e,m,h)}catch(t){v.msg=`Errore: `+t.message,D(e,m,h,v)}})),m.querySelectorAll(`[data-year-del]`).forEach(t=>t.addEventListener(`click`,async()=>{if(await w(`Eliminare questo anno accademico e i relativi semestri/materie?`))try{await n(t.dataset.yearDel),await E(e,m,h)}catch(t){v.msg=`Errore: `+t.message,D(e,m,h,v)}})),m.querySelector(`#set-sem-form`)?.addEventListener(`submit`,async t=>{t.preventDefault();try{await i(T.id,t.target.name.value.trim()),await E(e,m,h)}catch(t){v.msg=`Errore semestre: `+t.message,D(e,m,h,v)}}),m.querySelectorAll(`[data-sem-name]`).forEach(t=>t.addEventListener(`change`,async()=>{let n=t.value.trim();if(n)try{await r(t.dataset.semName,{name:n}),await E(e,m,h)}catch(t){v.msg=`Errore semestre: `+t.message,D(e,m,h,v)}})),m.querySelectorAll(`[data-subj-row]`).forEach(t=>{let n=t.dataset.subjRow,r=async t=>{try{await d(n,t)}catch(t){v.msg=`Errore materia: `+t.message,D(e,m,h,v)}};t.querySelector(`[data-subj-color]`).addEventListener(`change`,e=>r({color:e.target.value})),t.querySelector(`[data-subj-name]`).addEventListener(`change`,e=>{let t=e.target.value.trim();t&&r({name:t})}),t.querySelector(`[data-subj-cfu]`).addEventListener(`change`,e=>r({cfu:e.target.value?Number(e.target.value):null})),t.querySelector(`[data-subj-drive]`).addEventListener(`change`,e=>r({drive_url:e.target.value.trim()||null}))}),m.querySelector(`#set-pref-form`).addEventListener(`submit`,async t=>{t.preventDefault();let n=t.target;try{v.settings=await b(h.user.id,{review_interval_low:Number(n.review_interval_low.value)||1,review_interval_mid:Number(n.review_interval_mid.value)||3,review_interval_high:Number(n.review_interval_high.value)||7,daily_goal_minutes:Number(n.daily_goal_minutes.value)||0}),v.msg=`Preferenze salvate.`,D(e,m,h,v)}catch(t){v.msg=`Errore preferenze: `+t.message,D(e,m,h,v)}}),m.querySelector(`#set-export`).addEventListener(`click`,async()=>{try{let t=await a(),n={exported_at:new Date().toISOString(),version:1,data:t},r=new Blob([JSON.stringify(n,null,2)],{type:`application/json`}),i=URL.createObjectURL(r),o=document.createElement(`a`),s=new Date;o.href=i,o.download=`study-manager-backup-${C(s.getFullYear(),s.getMonth(),s.getDate())}.json`,o.click(),URL.revokeObjectURL(i),localStorage.setItem(`sm-last-backup`,n.exported_at),v.msg=`Backup esportato.`,D(e,m,h,v)}catch(t){v.msg=`Errore esportazione: `+t.message,D(e,m,h,v)}}),m.querySelector(`#set-import`).addEventListener(`change`,async t=>{let n=t.target.files?.[0];if(n){if(!await w(`Ripristinare i dati dal file selezionato? I record con lo stesso ID verranno aggiornati.`))t.target.value=``;else try{let t=JSON.parse(await n.text()),r=t?.data||t,i=await y(r),a=Object.entries(i).map(([e,t])=>`${e}: ${t}`).join(`, `);await E(e,m,h,a?`Ripristino completato (${a}).`:`Nessun dato da ripristinare.`)}catch(t){v.msg=`Errore ripristino: `+t.message,D(e,m,h,v)}}})}export{T as renderSettings};