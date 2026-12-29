import{$n as e,A as t,Ct as n,Mt as r,Qn as i,Zn as a,at as o,d as s,nr as c,nt as l,rt as u,y as d}from"./index-CKf_7Zfm.js";import{n as f,t as p}from"./options-DvTOyXiS.js";import{n as m}from"./points-DH3goV85.js";import{a as h,i as g,n as _,r as v,t as y}from"./annotations-0r45LzKv.js";import{t as b}from"./confirm-CvY14wMW.js";var x=[{id:`all`,label:`Tutte`},{id:`deepen`,label:`Da approfondire`},{id:`lesson`,label:`Lezioni`},{id:`general`,label:`Note`},{id:`session`,label:`Dalle sessioni`}];function S(e){let[t,n,r]=e.split(`-`).map(Number);return`${r} ${i[n-1].slice(0,3).toLowerCase()} ${t}`}async function C(e){e.innerHTML=`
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
  `;let t=e.querySelector(`.ann-page`);try{let e={subjects:[],items:[],annotations:[],sessions:[],q:``,filterSubject:`all`,filterType:`all`,showResolved:!1,editing:null,error:``},[r,i,a,s]=await Promise.all([u(),l(),o(),n().catch(()=>[])]);if(!t.isConnected)return;Object.assign(e,{subjects:r,items:i,annotations:a,sessions:s}),t.querySelector(`#ann-body`).hidden=!1,D(t,e),A(t,e),j(t,e),M(t,e)}catch(e){t.querySelector(`#ann-status`).textContent=`Errore: `+e.message}}async function w(e,t,n){t.error=``;try{await n(),t.annotations=await o()}catch(e){t.error=`Errore: `+e.message}return A(e,t),!t.error}function T(t){let n=t.annotations.map(e=>({id:e.id,type:e.kind,date:e.note_date,subject:e.subjects,itemId:e.program_item_id,topics:e.program_items?.title?[e.program_items.title]:[],content:e.content,isResolved:e.kind===`deepen`&&e.is_resolved})),r=t.sessions.filter(e=>e.status===`completed`&&(e.difficulties||e.to_review||e.notes)).map(t=>({type:`session`,date:e(t.ended_at||t.started_at||t.created_at),subject:t.subjects,topics:(t.session_items||[]).map(e=>e.program_items?.title).filter(Boolean),rating:t.comprehension_rating,parts:[[`Difficoltà`,t.difficulties],[`Da rivedere`,t.to_review],[`Osservazioni`,t.notes]].filter(([,e])=>e),isResolved:!1}));return[...n,...r].sort((e,t)=>t.date.localeCompare(e.date))}function E(e,t){return!t||[e.content,...(e.parts||[]).map(([,e])=>e),e.subject?.name,...e.topics,S(e.date)].filter(Boolean).join(` `).toLowerCase().includes(t)}function D(e,t){e.querySelector(`#ann-compose`).innerHTML=`
    <h2>Nuova annotazione</h2>
    <form id="ann-form" class="ann-form">
      <div class="ann-kinds">
        ${Object.entries(y).map(([e,t],n)=>`
          <label class="td-chip"><input type="radio" name="kind" value="${e}" ${n===0?`checked`:``} />${t}</label>`).join(``)}
      </div>
      <textarea name="content" rows="5" placeholder="Cosa è stato spiegato a lezione, un concetto da approfondire, un’idea…" aria-label="Testo" required></textarea>
      <label>Materia <select name="subject_id">${p(t.subjects,``)}</select></label>
      <label>Argomento <select name="program_item_id" disabled>${f([],``,``)}</select></label>
      <label>Data <input type="date" name="note_date" value="${a()}" required /></label>
      <button type="submit" class="bento-primary-btn">Salva annotazione</button>
    </form>
    <p class="muted ann-hint">Definizioni ed elenchi di un argomento si scrivono nel <a href="#programma">Programma</a>.</p>
  `}function O(e,t){let n=!!e.id&&t.editing?.id===e.id,r=e.type!==`session`,i=e.topics.map(t=>e.subject?`<a class="badge" href="#programma/${e.subject.id}">${c(t)}</a>`:`<span class="badge">${c(t)}</span>`).join(``);return`
    <article class="ann-card${e.isResolved?` resolved`:``}" style="--c:${c(e.subject?.color||`#4f8cff`)}" ${r?`data-ann="${e.id}"`:``}>
      <div class="ann-head">
        <strong>${c(e.subject?.name||`Generale`)}</strong>
        <span class="muted">${r?y[e.type]:`Sessione`} · ${S(e.date)}${e.rating?` · capito ${e.rating}/5`:``}</span>
      </div>
      ${n?_(t.editing,t.subjects,t.items,`ann-edit-form`):`
            ${r?`<p class="ann-text">${c(h(e.content))}</p>`:e.parts.map(([e,t])=>`<p class="ann-text"><strong>${e}:</strong> ${c(t)}</p>`).join(``)}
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
  `}function A(e,t){let n=T(t),a=e=>n.filter(t=>t.type===e&&!t.isResolved).length,o=a(`deepen`);e.querySelector(`#ann-status`).textContent=o?`${o} ${o===1?`cosa`:`cose`} da approfondire`:`Niente da approfondire`;let s=e.querySelector(`#ann-stats`);s.hidden=!1,s.innerHTML=`
    <span><strong class="${o?`home-warn`:``}">${o}</strong> da approfondire</span>
    <span><strong>${a(`lesson`)}</strong> di lezione</span>
    <span><strong>${a(`general`)}</strong> note</span>
    <span><strong>${a(`session`)}</strong> dalle sessioni</span>
  `;let l=t.q.trim().toLowerCase(),u=n.filter(e=>t.filterSubject===`all`||(e.subject?.id||`none`)===t.filterSubject),d=u.filter(e=>(t.filterType===`all`||e.type===t.filterType)&&E(e,l)),f=d.filter(e=>e.type===`deepen`&&!e.isResolved),p=d.filter(e=>e.isResolved),m=new Map;for(let e of d){if(e.type===`deepen`)continue;let t=e.date.slice(0,7);m.has(t)||m.set(t,[]),m.get(t).push(e)}let h=e=>n.filter(t=>(t.subject?.id||`none`)===e).length,g=[{id:`all`,name:`Tutte le materie`},...t.subjects.filter(e=>h(e.id)),...h(`none`)?[{id:`none`,name:`Generali`}]:[]],_=(e,t,n,r)=>`<button type="button" class="td-chip${n?` active`:``}" ${e}="${t}" aria-pressed="${n}">${r}</button>`;e.querySelector(`#ann-list`).innerHTML=`
    <div class="td-chips">
      ${x.map(e=>{let n=e.id===`all`?u.length:u.filter(t=>t.type===e.id).length;return _(`data-type`,e.id,e.id===t.filterType,`${e.label} <b>${n}</b>`)}).join(``)}
    </div>
    <div class="td-chips">
      ${g.map(e=>_(`data-subject`,e.id,e.id===t.filterSubject,`${e.color?`<span class="dot" style="background:${c(e.color)}"></span>`:``}${c(e.name)}`)).join(``)}
    </div>
    ${t.error?`<p class="tt-err" role="alert">${c(t.error)}</p>`:``}
    ${f.length?k(`Da approfondire`,f,t):``}
    ${[...m].map(([e,n])=>k(`${i[Number(e.slice(5))-1]} ${e.slice(0,4)}`,n,t)).join(``)}
    ${p.length?`<details class="ann-resolved" ${t.showResolved?`open`:``}>
            <summary>Approfondimenti risolti (${p.length})</summary>
            <div class="ann-grid">${p.map(e=>O(e,t)).join(``)}</div>
          </details>`:``}
    ${d.length?``:`<p class="muted td-empty">${n.length?`Nessuna annotazione con questi filtri.`:`Ancora nessuna annotazione.`}</p>`}
  `,v(e.querySelector(`#ann-edit-form`),t.editing,{onSubjectChange:()=>A(e,t),onCancel:()=>{t.editing=null,A(e,t)},onSave:(n,i)=>w(e,t,async()=>{await r(n,i),t.editing=null})})}function j(e,t){let n=e.querySelector(`#ann-form`);n.elements.subject_id.addEventListener(`change`,e=>{let r=n.elements.program_item_id;r.disabled=!e.target.value,r.innerHTML=f(t.items,e.target.value,``)}),n.addEventListener(`submit`,async r=>{r.preventDefault();let i=n.elements,o=i.content.value.trim();if(!o)return;let c=n.querySelector(`[type="submit"]`);c.disabled=!0;let l=await w(e,t,()=>s({note_date:i.note_date.value||a(),kind:i.kind.value,subject_id:i.subject_id.value||null,program_item_id:i.program_item_id.value||null,content:o}));c.disabled=!1,l&&(i.content.value=``),i.content.focus()})}function M(e,n){let i=e.querySelector(`#ann-list`);e.querySelector(`#ann-q`).addEventListener(`input`,t=>{n.q=t.target.value,A(e,n)}),i.addEventListener(`click`,async a=>{let o=a.target.closest(`button`);if(!o)return;let{type:s,subject:c}=o.dataset;if(s||c){s?n.filterType=s:n.filterSubject=c,A(e,n);return}let l=n.annotations.find(e=>e.id===o.closest(`[data-ann]`)?.dataset.ann);l&&(`resolve`in o.dataset?w(e,n,()=>r(l.id,{is_resolved:!l.is_resolved})):`edit`in o.dataset?(n.editing=g(l),A(e,n),i.querySelector(`#ann-edit-form textarea`)?.focus()):`delete`in o.dataset?await b(`Eliminare questa annotazione?`)&&w(e,n,()=>t(l.id)):`toProgram`in o.dataset&&N(e,n,l))}),i.addEventListener(`toggle`,e=>{n.showResolved=e.target.open},!0)}async function N(e,n,r){let i=m(h(r.content)),a=n.items.find(e=>e.id===r.program_item_id);if(!i.length||!a)return;let o=i.map(e=>`• ${e}`).join(`
`);await b(`Spostare nell’elenco di «${a.title}»?\n\n${o}\n\nL’annotazione verrà tolta da qui.`)&&w(e,n,async()=>{await d(a.id,i),await t(r.id)})}export{C as renderAnnotations};