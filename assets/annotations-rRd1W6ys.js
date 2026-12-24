import{J as e,Rt as t,S as n,X as r,dt as i,f as a,i as o,q as s,yt as c}from"./index-BMKiOgNn.js";import{d as l}from"./daily-nTGnYa7O.js";import{i as u,r as d,t as f}from"./confirm-CGpIMiui.js";import{n as p,t as m}from"./options-C7_-swWI.js";import{i as h}from"./points-sPjg2nkj.js";import{a as g,i as _,n as v,r as y,t as b}from"./annotations-C1k4MFb4.js";var x=[{id:`all`,label:`Tutte`},{id:`deepen`,label:`Da approfondire`},{id:`lesson`,label:`Lezioni`},{id:`general`,label:`Note`},{id:`session`,label:`Dalle sessioni`}];function S(e){let[t,n,r]=e.split(`-`).map(Number);return`${r} ${d[n-1].slice(0,3).toLowerCase()} ${t}`}async function C(t){t.innerHTML=`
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
  `;let n=t.querySelector(`.ann-page`);try{let t={subjects:[],items:[],annotations:[],sessions:[],q:``,filterSubject:`all`,filterType:`all`,showResolved:!1,editing:null,error:``},[a,o,c,l]=await Promise.all([e(),s(),r(),i().catch(()=>[])]);if(!n.isConnected)return;Object.assign(t,{subjects:a,items:o,annotations:c,sessions:l}),n.querySelector(`#ann-body`).hidden=!1,D(n,t),A(n,t),j(n,t),M(n,t)}catch(e){n.querySelector(`#ann-status`).textContent=`Errore: `+e.message}}async function w(e,t,n){t.error=``;try{await n(),t.annotations=await r()}catch(e){t.error=`Errore: `+e.message}return A(e,t),!t.error}function T(e){let t=e.annotations.map(e=>({id:e.id,type:e.kind,date:e.note_date,subject:e.subjects,itemId:e.program_item_id,topics:e.program_items?.title?[e.program_items.title]:[],content:e.content,isResolved:e.kind===`deepen`&&e.is_resolved})),n=e.sessions.filter(e=>e.status===`completed`&&(e.difficulties||e.to_review||e.notes)).map(e=>({type:`session`,date:u(e.ended_at||e.started_at||e.created_at),subject:e.subjects,topics:(e.session_items||[]).map(e=>e.program_items?.title).filter(Boolean),rating:e.comprehension_rating,parts:[[`Difficoltà`,e.difficulties],[`Da rivedere`,e.to_review],[`Osservazioni`,e.notes]].filter(([,e])=>e),isResolved:!1}));return[...t,...n].sort((e,t)=>t.date.localeCompare(e.date))}function E(e,t){return!t||[e.content,...(e.parts||[]).map(([,e])=>e),e.subject?.name,...e.topics,S(e.date)].filter(Boolean).join(` `).toLowerCase().includes(t)}function D(e,t){e.querySelector(`#ann-compose`).innerHTML=`
    <h2>Nuova annotazione</h2>
    <form id="ann-form" class="ann-form">
      <div class="ann-kinds">
        ${Object.entries(b).map(([e,t],n)=>`
          <label class="td-chip"><input type="radio" name="kind" value="${e}" ${n===0?`checked`:``} />${t}</label>`).join(``)}
      </div>
      <textarea name="content" rows="5" placeholder="Cosa è stato spiegato a lezione, un concetto da approfondire, un’idea…" aria-label="Testo" required></textarea>
      <label>Materia <select name="subject_id">${m(t.subjects,``)}</select></label>
      <label>Argomento <select name="program_item_id" disabled>${p([],``,``)}</select></label>
      <label>Data <input type="date" name="note_date" value="${l()}" required /></label>
      <button type="submit" class="bento-primary-btn">Salva annotazione</button>
    </form>
    <p class="muted ann-hint">Definizioni ed elenchi di un argomento si scrivono nel <a href="#programma">Programma</a>.</p>
  `}function O(e,n){let r=!!e.id&&n.editing?.id===e.id,i=e.type!==`session`,a=e.topics.map(n=>e.subject?`<a class="badge" href="#programma/${e.subject.id}">${t(n)}</a>`:`<span class="badge">${t(n)}</span>`).join(``);return`
    <article class="ann-card${e.isResolved?` resolved`:``}" style="--c:${t(e.subject?.color||`#4f8cff`)}" ${i?`data-ann="${e.id}"`:``}>
      <div class="ann-head">
        <strong>${t(e.subject?.name||`Generale`)}</strong>
        <span class="muted">${i?b[e.type]:`Sessione`} · ${S(e.date)}${e.rating?` · capito ${e.rating}/5`:``}</span>
      </div>
      ${r?v(n.editing,n.subjects,n.items,`ann-edit-form`):`
            ${i?`<p class="ann-text">${t(g(e.content))}</p>`:e.parts.map(([e,n])=>`<p class="ann-text"><strong>${e}:</strong> ${t(n)}</p>`).join(``)}
            ${a?`<div class="ann-topics-row">${a}</div>`:``}
            ${i?`<div class="ann-actions">
                    ${e.type===`deepen`?`<button type="button" class="ghost" data-resolve>${e.isResolved?`Riapri`:`Risolvi`}</button>`:``}
                    <button type="button" class="ghost" data-edit>Modifica</button>
                    ${e.itemId?`<button type="button" class="ghost" data-to-program title="Ne fa voci dell’elenco di questo argomento e la toglie da qui">Sposta nel programma</button>`:``}
                    <button type="button" class="ghost ann-del" data-delete>Elimina</button>
                  </div>`:``}`}
    </article>
  `}function k(e,t,n){return`
    <h2 class="ann-group">${e} <span class="muted">${t.length}</span></h2>
    <div class="ann-grid">${t.map(e=>O(e,n)).join(``)}</div>
  `}function A(e,n){let r=T(n),i=e=>r.filter(t=>t.type===e&&!t.isResolved).length,a=i(`deepen`);e.querySelector(`#ann-status`).textContent=a?`${a} ${a===1?`cosa`:`cose`} da approfondire`:`Niente da approfondire`;let o=e.querySelector(`#ann-stats`);o.hidden=!1,o.innerHTML=`
    <span><strong class="${a?`home-warn`:``}">${a}</strong> da approfondire</span>
    <span><strong>${i(`lesson`)}</strong> di lezione</span>
    <span><strong>${i(`general`)}</strong> note</span>
    <span><strong>${i(`session`)}</strong> dalle sessioni</span>
  `;let s=n.q.trim().toLowerCase(),l=r.filter(e=>n.filterSubject===`all`||(e.subject?.id||`none`)===n.filterSubject),u=l.filter(e=>(n.filterType===`all`||e.type===n.filterType)&&E(e,s)),f=u.filter(e=>e.type===`deepen`&&!e.isResolved),p=u.filter(e=>e.isResolved),m=new Map;for(let e of u){if(e.type===`deepen`)continue;let t=e.date.slice(0,7);m.has(t)||m.set(t,[]),m.get(t).push(e)}let h=e=>r.filter(t=>(t.subject?.id||`none`)===e).length,g=[{id:`all`,name:`Tutte le materie`},...n.subjects.filter(e=>h(e.id)),...h(`none`)?[{id:`none`,name:`Generali`}]:[]],_=(e,t,n,r)=>`<button type="button" class="td-chip${n?` active`:``}" ${e}="${t}" aria-pressed="${n}">${r}</button>`;e.querySelector(`#ann-list`).innerHTML=`
    <div class="td-chips">
      ${x.map(e=>{let t=e.id===`all`?l.length:l.filter(t=>t.type===e.id).length;return _(`data-type`,e.id,e.id===n.filterType,`${e.label} <b>${t}</b>`)}).join(``)}
    </div>
    <div class="td-chips">
      ${g.map(e=>_(`data-subject`,e.id,e.id===n.filterSubject,`${e.color?`<span class="dot" style="background:${t(e.color)}"></span>`:``}${t(e.name)}`)).join(``)}
    </div>
    ${n.error?`<p class="tt-err" role="alert">${t(n.error)}</p>`:``}
    ${f.length?k(`Da approfondire`,f,n):``}
    ${[...m].map(([e,t])=>k(`${d[Number(e.slice(5))-1]} ${e.slice(0,4)}`,t,n)).join(``)}
    ${p.length?`<details class="ann-resolved" ${n.showResolved?`open`:``}>
            <summary>Approfondimenti risolti (${p.length})</summary>
            <div class="ann-grid">${p.map(e=>O(e,n)).join(``)}</div>
          </details>`:``}
    ${u.length?``:`<p class="muted td-empty">${r.length?`Nessuna annotazione con questi filtri.`:`Ancora nessuna annotazione.`}</p>`}
  `,y(e.querySelector(`#ann-edit-form`),n.editing,{onSubjectChange:()=>A(e,n),onCancel:()=>{n.editing=null,A(e,n)},onSave:(t,r)=>w(e,n,async()=>{await c(t,r),n.editing=null})})}function j(e,t){let n=e.querySelector(`#ann-form`);n.elements.subject_id.addEventListener(`change`,e=>{let r=n.elements.program_item_id;r.disabled=!e.target.value,r.innerHTML=p(t.items,e.target.value,``)}),n.addEventListener(`submit`,async r=>{r.preventDefault();let i=n.elements,a=i.content.value.trim();if(!a)return;let s=n.querySelector(`[type="submit"]`);s.disabled=!0;let c=await w(e,t,()=>o({note_date:i.note_date.value||l(),kind:i.kind.value,subject_id:i.subject_id.value||null,program_item_id:i.program_item_id.value||null,content:a}));s.disabled=!1,c&&(i.content.value=``),i.content.focus()})}function M(e,t){let r=e.querySelector(`#ann-list`);e.querySelector(`#ann-q`).addEventListener(`input`,n=>{t.q=n.target.value,A(e,t)}),r.addEventListener(`click`,async i=>{let a=i.target.closest(`button`);if(!a)return;let{type:o,subject:s}=a.dataset;if(o||s){o?t.filterType=o:t.filterSubject=s,A(e,t);return}let l=t.annotations.find(e=>e.id===a.closest(`[data-ann]`)?.dataset.ann);l&&(`resolve`in a.dataset?w(e,t,()=>c(l.id,{is_resolved:!l.is_resolved})):`edit`in a.dataset?(t.editing=_(l),A(e,t),r.querySelector(`#ann-edit-form textarea`)?.focus()):`delete`in a.dataset?await f(`Eliminare questa annotazione?`)&&w(e,t,()=>n(l.id)):`toProgram`in a.dataset&&N(e,t,l))}),r.addEventListener(`toggle`,e=>{t.showResolved=e.target.open},!0)}async function N(e,t,r){let i=h(g(r.content)),o=t.items.find(e=>e.id===r.program_item_id);if(!i.length||!o)return;let s=i.map(e=>`• ${e}`).join(`
`);await f(`Spostare nell’elenco di «${o.title}»?\n\n${s}\n\nL’annotazione verrà tolta da qui.`)&&w(e,t,async()=>{await a(o.id,i),await n(r.id)})}export{C as renderAnnotations};