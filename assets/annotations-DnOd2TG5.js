import{At as e,D as t,Qt as n,a as r,bt as i,it as a,nt as o,p as s,tt as c}from"./index-CKdPMuTN.js";import{f as l}from"./daily-B6g1PlZP.js";import{i as u,r as d,t as f}from"./confirm-B4rU0X55.js";import{n as p,t as m}from"./options-Cz-8T5fl.js";import{i as h}from"./points-BeMp-A5h.js";import{a as g,i as _,n as v,r as y,t as b}from"./annotations-B6IdVW5e.js";var x=[{id:`all`,label:`Tutte`},{id:`deepen`,label:`Da approfondire`},{id:`lesson`,label:`Lezioni`},{id:`general`,label:`Note`},{id:`session`,label:`Dalle sessioni`}];function S(e){let[t,n,r]=e.split(`-`).map(Number);return`${r} ${d[n-1].slice(0,3).toLowerCase()} ${t}`}async function C(e){e.innerHTML=`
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
  `;let t=e.querySelector(`.ann-page`);try{let e={subjects:[],items:[],annotations:[],sessions:[],q:``,filterSubject:`all`,filterType:`all`,showResolved:!1,editing:null,error:``},[n,r,s,l]=await Promise.all([o(),c(),a(),i().catch(()=>[])]);if(!t.isConnected)return;Object.assign(e,{subjects:n,items:r,annotations:s,sessions:l}),t.querySelector(`#ann-body`).hidden=!1,D(t,e),A(t,e),j(t,e),M(t,e)}catch(e){t.querySelector(`#ann-status`).textContent=`Errore: `+e.message}}async function w(e,t,n){t.error=``;try{await n(),t.annotations=await a()}catch(e){t.error=`Errore: `+e.message}return A(e,t),!t.error}function T(e){let t=e.annotations.map(e=>({id:e.id,type:e.kind,date:e.note_date,subject:e.subjects,itemId:e.program_item_id,topics:e.program_items?.title?[e.program_items.title]:[],content:e.content,isResolved:e.kind===`deepen`&&e.is_resolved})),n=e.sessions.filter(e=>e.status===`completed`&&(e.difficulties||e.to_review||e.notes)).map(e=>({type:`session`,date:u(e.ended_at||e.started_at||e.created_at),subject:e.subjects,topics:(e.session_items||[]).map(e=>e.program_items?.title).filter(Boolean),rating:e.comprehension_rating,parts:[[`Difficoltà`,e.difficulties],[`Da rivedere`,e.to_review],[`Osservazioni`,e.notes]].filter(([,e])=>e),isResolved:!1}));return[...t,...n].sort((e,t)=>t.date.localeCompare(e.date))}function E(e,t){return!t||[e.content,...(e.parts||[]).map(([,e])=>e),e.subject?.name,...e.topics,S(e.date)].filter(Boolean).join(` `).toLowerCase().includes(t)}function D(e,t){e.querySelector(`#ann-compose`).innerHTML=`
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
  `}function O(e,t){let r=!!e.id&&t.editing?.id===e.id,i=e.type!==`session`,a=e.topics.map(t=>e.subject?`<a class="badge" href="#programma/${e.subject.id}">${n(t)}</a>`:`<span class="badge">${n(t)}</span>`).join(``);return`
    <article class="ann-card${e.isResolved?` resolved`:``}" style="--c:${n(e.subject?.color||`#4f8cff`)}" ${i?`data-ann="${e.id}"`:``}>
      <div class="ann-head">
        <strong>${n(e.subject?.name||`Generale`)}</strong>
        <span class="muted">${i?b[e.type]:`Sessione`} · ${S(e.date)}${e.rating?` · capito ${e.rating}/5`:``}</span>
      </div>
      ${r?v(t.editing,t.subjects,t.items,`ann-edit-form`):`
            ${i?`<p class="ann-text">${n(g(e.content))}</p>`:e.parts.map(([e,t])=>`<p class="ann-text"><strong>${e}:</strong> ${n(t)}</p>`).join(``)}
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
  `}function A(t,r){let i=T(r),a=e=>i.filter(t=>t.type===e&&!t.isResolved).length,o=a(`deepen`);t.querySelector(`#ann-status`).textContent=o?`${o} ${o===1?`cosa`:`cose`} da approfondire`:`Niente da approfondire`;let s=t.querySelector(`#ann-stats`);s.hidden=!1,s.innerHTML=`
    <span><strong class="${o?`home-warn`:``}">${o}</strong> da approfondire</span>
    <span><strong>${a(`lesson`)}</strong> di lezione</span>
    <span><strong>${a(`general`)}</strong> note</span>
    <span><strong>${a(`session`)}</strong> dalle sessioni</span>
  `;let c=r.q.trim().toLowerCase(),l=i.filter(e=>r.filterSubject===`all`||(e.subject?.id||`none`)===r.filterSubject),u=l.filter(e=>(r.filterType===`all`||e.type===r.filterType)&&E(e,c)),f=u.filter(e=>e.type===`deepen`&&!e.isResolved),p=u.filter(e=>e.isResolved),m=new Map;for(let e of u){if(e.type===`deepen`)continue;let t=e.date.slice(0,7);m.has(t)||m.set(t,[]),m.get(t).push(e)}let h=e=>i.filter(t=>(t.subject?.id||`none`)===e).length,g=[{id:`all`,name:`Tutte le materie`},...r.subjects.filter(e=>h(e.id)),...h(`none`)?[{id:`none`,name:`Generali`}]:[]],_=(e,t,n,r)=>`<button type="button" class="td-chip${n?` active`:``}" ${e}="${t}" aria-pressed="${n}">${r}</button>`;t.querySelector(`#ann-list`).innerHTML=`
    <div class="td-chips">
      ${x.map(e=>{let t=e.id===`all`?l.length:l.filter(t=>t.type===e.id).length;return _(`data-type`,e.id,e.id===r.filterType,`${e.label} <b>${t}</b>`)}).join(``)}
    </div>
    <div class="td-chips">
      ${g.map(e=>_(`data-subject`,e.id,e.id===r.filterSubject,`${e.color?`<span class="dot" style="background:${n(e.color)}"></span>`:``}${n(e.name)}`)).join(``)}
    </div>
    ${r.error?`<p class="tt-err" role="alert">${n(r.error)}</p>`:``}
    ${f.length?k(`Da approfondire`,f,r):``}
    ${[...m].map(([e,t])=>k(`${d[Number(e.slice(5))-1]} ${e.slice(0,4)}`,t,r)).join(``)}
    ${p.length?`<details class="ann-resolved" ${r.showResolved?`open`:``}>
            <summary>Approfondimenti risolti (${p.length})</summary>
            <div class="ann-grid">${p.map(e=>O(e,r)).join(``)}</div>
          </details>`:``}
    ${u.length?``:`<p class="muted td-empty">${i.length?`Nessuna annotazione con questi filtri.`:`Ancora nessuna annotazione.`}</p>`}
  `,y(t.querySelector(`#ann-edit-form`),r.editing,{onSubjectChange:()=>A(t,r),onCancel:()=>{r.editing=null,A(t,r)},onSave:(n,i)=>w(t,r,async()=>{await e(n,i),r.editing=null})})}function j(e,t){let n=e.querySelector(`#ann-form`);n.elements.subject_id.addEventListener(`change`,e=>{let r=n.elements.program_item_id;r.disabled=!e.target.value,r.innerHTML=p(t.items,e.target.value,``)}),n.addEventListener(`submit`,async i=>{i.preventDefault();let a=n.elements,o=a.content.value.trim();if(!o)return;let s=n.querySelector(`[type="submit"]`);s.disabled=!0;let c=await w(e,t,()=>r({note_date:a.note_date.value||l(),kind:a.kind.value,subject_id:a.subject_id.value||null,program_item_id:a.program_item_id.value||null,content:o}));s.disabled=!1,c&&(a.content.value=``),a.content.focus()})}function M(n,r){let i=n.querySelector(`#ann-list`);n.querySelector(`#ann-q`).addEventListener(`input`,e=>{r.q=e.target.value,A(n,r)}),i.addEventListener(`click`,async a=>{let o=a.target.closest(`button`);if(!o)return;let{type:s,subject:c}=o.dataset;if(s||c){s?r.filterType=s:r.filterSubject=c,A(n,r);return}let l=r.annotations.find(e=>e.id===o.closest(`[data-ann]`)?.dataset.ann);l&&(`resolve`in o.dataset?w(n,r,()=>e(l.id,{is_resolved:!l.is_resolved})):`edit`in o.dataset?(r.editing=_(l),A(n,r),i.querySelector(`#ann-edit-form textarea`)?.focus()):`delete`in o.dataset?await f(`Eliminare questa annotazione?`)&&w(n,r,()=>t(l.id)):`toProgram`in o.dataset&&N(n,r,l))}),i.addEventListener(`toggle`,e=>{r.showResolved=e.target.open},!0)}async function N(e,n,r){let i=h(g(r.content)),a=n.items.find(e=>e.id===r.program_item_id);if(!i.length||!a)return;let o=i.map(e=>`• ${e}`).join(`
`);await f(`Spostare nell’elenco di «${a.title}»?\n\n${o}\n\nL’annotazione verrà tolta da qui.`)&&w(e,n,async()=>{await s(a.id,i),await t(r.id)})}export{C as renderAnnotations};