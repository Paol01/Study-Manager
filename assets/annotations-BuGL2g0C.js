import{A as e,At as t,Fn as n,Nn as r,Pn as i,Rn as a,at as o,d as s,nt as c,rt as l,xt as u,y as d}from"./index-f9FE3Rh0.js";import{n as f,t as p}from"./options-BSRDLgQ0.js";import{n as m}from"./points-DH3goV85.js";import{a as h,i as g,n as _,r as v,t as y}from"./annotations-DCgIwcBR.js";import{t as b}from"./confirm-guJeu356.js";var x=[{id:`all`,label:`Tutte`},{id:`deepen`,label:`Da approfondire`},{id:`lesson`,label:`Lezioni`},{id:`general`,label:`Note`},{id:`session`,label:`Dalle sessioni`}];function S(e){let[t,n,r]=e.split(`-`).map(Number);return`${r} ${i[n-1].slice(0,3).toLowerCase()} ${t}`}async function C(e){e.innerHTML=`
    <main class="ann-page">
      <div class="bento-grid">
        <section class="card bento-hero">
          <div class="bento-hero-inner">
            <div class="bento-hero-left">
              <div class="bento-date-badge st-hero-badge">Annotazioni</div>
              <div class="bento-hero-sub"><span id="ann-status" class="muted">Caricamento…</span></div>
            </div>
            <div class="pill stats" id="ann-stats" hidden></div>
          </div>
        </section>
        <div class="ann-main-split" id="ann-body" hidden>
          <section class="card" id="ann-compose"></section>
          <section class="card">
            <input type="search" id="ann-q" placeholder="Cerca per testo, argomento, materia o data…" aria-label="Cerca nelle annotazioni" />
            <div id="ann-list"></div>
          </section>
        </div>
      </div>
    </main>
  `;let t=e.querySelector(`.ann-page`);try{let e={subjects:[],items:[],annotations:[],sessions:[],q:``,filterSubject:`all`,filterType:`all`,showResolved:!1,editing:null,error:``},[n,r,i,a]=await Promise.all([l(),c(),o(),u().catch(()=>[])]);if(!t.isConnected)return;Object.assign(e,{subjects:n,items:r,annotations:i,sessions:a}),t.querySelector(`#ann-body`).hidden=!1,D(t,e),A(t,e),j(t,e),M(t,e)}catch(e){t.querySelector(`#ann-status`).textContent=`Errore: `+e.message}}async function w(e,t,n){t.error=``;try{await n(),t.annotations=await o()}catch(e){t.error=`Errore: `+e.message}return A(e,t),!t.error}function T(e){let t=e.annotations.map(e=>({id:e.id,type:e.kind,date:e.note_date,subject:e.subjects,itemId:e.program_item_id,topics:e.program_items?.title?[e.program_items.title]:[],content:e.content,isResolved:e.kind===`deepen`&&e.is_resolved})),r=e.sessions.filter(e=>e.status===`completed`&&(e.difficulties||e.to_review||e.notes)).map(e=>({type:`session`,date:n(e.ended_at||e.started_at||e.created_at),subject:e.subjects,topics:(e.session_items||[]).map(e=>e.program_items?.title).filter(Boolean),rating:e.comprehension_rating,parts:[[`Difficoltà`,e.difficulties],[`Da rivedere`,e.to_review],[`Osservazioni`,e.notes]].filter(([,e])=>e),isResolved:!1}));return[...t,...r].sort((e,t)=>t.date.localeCompare(e.date))}function E(e,t){return!t||[e.content,...(e.parts||[]).map(([,e])=>e),e.subject?.name,...e.topics,S(e.date)].filter(Boolean).join(` `).toLowerCase().includes(t)}function D(e,t){e.querySelector(`#ann-compose`).innerHTML=`
    <h2>Nuova annotazione</h2>
    <form id="ann-form" class="ann-form">
      <div class="ann-kinds">
        ${Object.entries(y).map(([e,t],n)=>`
          <label class="td-chip"><input type="radio" name="kind" value="${e}" ${n===0?`checked`:``} />${t}</label>`).join(``)}
      </div>
      <textarea name="content" rows="5" placeholder="Cosa è stato spiegato a lezione, un concetto da approfondire, un’idea…" aria-label="Testo" required></textarea>
      <label>Materia <select name="subject_id">${p(t.subjects,``)}</select></label>
      <label>Argomento <select name="program_item_id" disabled>${f([],``,``)}</select></label>
      <label>Data <input type="date" name="note_date" value="${r()}" required /></label>
      <button type="submit" class="bento-primary-btn">Salva annotazione</button>
    </form>
    <p class="muted ann-hint">Definizioni ed elenchi di un argomento si scrivono nel <a href="#programma">Programma</a>.</p>
  `}function O(e,t){let n=!!e.id&&t.editing?.id===e.id,r=e.type!==`session`,i=e.topics.map(t=>e.subject?`<a class="badge" href="#programma/${e.subject.id}">${a(t)}</a>`:`<span class="badge">${a(t)}</span>`).join(``);return`
    <article class="ann-card${e.isResolved?` resolved`:``}" style="--c:${a(e.subject?.color||`#4f8cff`)}" ${r?`data-ann="${e.id}"`:``}>
      <div class="ann-head">
        <strong>${a(e.subject?.name||`Generale`)}</strong>
        <span class="muted">${r?y[e.type]:`Sessione`} · ${S(e.date)}${e.rating?` · capito ${e.rating}/5`:``}</span>
      </div>
      ${n?_(t.editing,t.subjects,t.items,`ann-edit-form`):`
            ${r?`<p class="ann-text">${a(h(e.content))}</p>`:e.parts.map(([e,t])=>`<p class="ann-text"><strong>${e}:</strong> ${a(t)}</p>`).join(``)}
            ${i?`<div class="ann-topics-row">${i}</div>`:``}
            ${r?`<div class="ann-actions">
                    ${e.type===`deepen`?`<button type="button" class="ghost" data-resolve>${e.isResolved?`Riapri`:`Risolvi`}</button>`:``}
                    <button type="button" class="ghost" data-edit>Modifica</button>
                    ${e.itemId?`<button type="button" class="ghost" data-to-program title="Ne fa voci dell’elenco di questo argomento e la toglie da qui">Sposta nel programma</button>`:``}
                    <button type="button" class="ghost ann-del" data-delete>Elimina</button>
                  </div>`:``}`}
    </article>
  `}function k(e,t,n){return`
    <h2 class="ann-group">${e} <span class="muted">${t.length}</span></h2>
    <div class="ann-grid">${t.map(e=>O(e,n)).join(``)}</div>
  `}function A(e,n){let r=T(n),o=e=>r.filter(t=>t.type===e&&!t.isResolved).length,s=o(`deepen`);e.querySelector(`#ann-status`).textContent=s?`${s} ${s===1?`cosa`:`cose`} da approfondire`:`Niente da approfondire`;let c=e.querySelector(`#ann-stats`);c.hidden=!1,c.innerHTML=`
    <span><strong class="${s?`home-warn`:``}">${s}</strong> da approfondire</span>
    <span><strong>${o(`lesson`)}</strong> di lezione</span>
    <span><strong>${o(`general`)}</strong> note</span>
    <span><strong>${o(`session`)}</strong> dalle sessioni</span>
  `;let l=n.q.trim().toLowerCase(),u=r.filter(e=>n.filterSubject===`all`||(e.subject?.id||`none`)===n.filterSubject),d=u.filter(e=>(n.filterType===`all`||e.type===n.filterType)&&E(e,l)),f=d.filter(e=>e.type===`deepen`&&!e.isResolved),p=d.filter(e=>e.isResolved),m=new Map;for(let e of d){if(e.type===`deepen`)continue;let t=e.date.slice(0,7);m.has(t)||m.set(t,[]),m.get(t).push(e)}let h=e=>r.filter(t=>(t.subject?.id||`none`)===e).length,g=[{id:`all`,name:`Tutte le materie`},...n.subjects.filter(e=>h(e.id)),...h(`none`)?[{id:`none`,name:`Generali`}]:[]],_=(e,t,n,r)=>`<button type="button" class="td-chip${n?` active`:``}" ${e}="${t}" aria-pressed="${n}">${r}</button>`;e.querySelector(`#ann-list`).innerHTML=`
    <div class="td-chips">
      ${x.map(e=>{let t=e.id===`all`?u.length:u.filter(t=>t.type===e.id).length;return _(`data-type`,e.id,e.id===n.filterType,`${e.label} <b>${t}</b>`)}).join(``)}
    </div>
    <div class="td-chips">
      ${g.map(e=>_(`data-subject`,e.id,e.id===n.filterSubject,`${e.color?`<span class="dot" style="background:${a(e.color)}"></span>`:``}${a(e.name)}`)).join(``)}
    </div>
    ${n.error?`<p class="tt-err" role="alert">${a(n.error)}</p>`:``}
    ${f.length?k(`Da approfondire`,f,n):``}
    ${[...m].map(([e,t])=>k(`${i[Number(e.slice(5))-1]} ${e.slice(0,4)}`,t,n)).join(``)}
    ${p.length?`<details class="ann-resolved" ${n.showResolved?`open`:``}>
            <summary>Approfondimenti risolti (${p.length})</summary>
            <div class="ann-grid">${p.map(e=>O(e,n)).join(``)}</div>
          </details>`:``}
    ${d.length?``:`<p class="muted td-empty">${r.length?`Nessuna annotazione con questi filtri.`:`Ancora nessuna annotazione.`}</p>`}
  `,v(e.querySelector(`#ann-edit-form`),n.editing,{onSubjectChange:()=>A(e,n),onCancel:()=>{n.editing=null,A(e,n)},onSave:(r,i)=>w(e,n,async()=>{await t(r,i),n.editing=null})})}function j(e,t){let n=e.querySelector(`#ann-form`);n.elements.subject_id.addEventListener(`change`,e=>{let r=n.elements.program_item_id;r.disabled=!e.target.value,r.innerHTML=f(t.items,e.target.value,``)}),n.addEventListener(`submit`,async i=>{i.preventDefault();let a=n.elements,o=a.content.value.trim();if(!o)return;let c=n.querySelector(`[type="submit"]`);c.disabled=!0;let l=await w(e,t,()=>s({note_date:a.note_date.value||r(),kind:a.kind.value,subject_id:a.subject_id.value||null,program_item_id:a.program_item_id.value||null,content:o}));c.disabled=!1,l&&(a.content.value=``),a.content.focus()})}function M(n,r){let i=n.querySelector(`#ann-list`);n.querySelector(`#ann-q`).addEventListener(`input`,e=>{r.q=e.target.value,A(n,r)}),i.addEventListener(`click`,async a=>{let o=a.target.closest(`button`);if(!o)return;let{type:s,subject:c}=o.dataset;if(s||c){s?r.filterType=s:r.filterSubject=c,A(n,r);return}let l=r.annotations.find(e=>e.id===o.closest(`[data-ann]`)?.dataset.ann);l&&(`resolve`in o.dataset?w(n,r,()=>t(l.id,{is_resolved:!l.is_resolved})):`edit`in o.dataset?(r.editing=g(l),A(n,r),i.querySelector(`#ann-edit-form textarea`)?.focus()):`delete`in o.dataset?await b(`Eliminare questa annotazione?`)&&w(n,r,()=>e(l.id)):`toProgram`in o.dataset&&N(n,r,l))}),i.addEventListener(`toggle`,e=>{r.showResolved=e.target.open},!0)}async function N(t,n,r){let i=m(h(r.content)),a=n.items.find(e=>e.id===r.program_item_id);if(!i.length||!a)return;let o=i.map(e=>`• ${e}`).join(`
`);await b(`Spostare nell’elenco di «${a.title}»?\n\n${o}\n\nL’annotazione verrà tolta da qui.`)&&w(t,n,async()=>{await d(a.id,i),await e(r.id)})}export{C as renderAnnotations};