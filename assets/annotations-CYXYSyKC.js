import{K as e,Y as t,d as n,q as r,r as i,ut as a,vt as o,x as s}from"./database-BhY1vtEu.js";import{d as c}from"./daily-CEUs49_O.js";import{i as l,r as u,t as d}from"./confirm-BZAqM0l2.js";import{t as f}from"./index-DVwB47iV.js";import{n as p,t as m}from"./options-Cag6tBVZ.js";import{i as h}from"./points-Botvsthu.js";import{a as g,i as _,n as v,r as y,t as b}from"./annotations-CJvraJNe.js";var x=[{id:`all`,label:`Tutte`},{id:`deepen`,label:`Da approfondire`},{id:`lesson`,label:`Lezioni`},{id:`general`,label:`Note`},{id:`session`,label:`Dalle sessioni`}];function S(e){let[t,n,r]=e.split(`-`).map(Number);return`${r} ${u[n-1].slice(0,3).toLowerCase()} ${t}`}async function C(n){n.innerHTML=`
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
  `;let i=n.querySelector(`.ann-page`);try{let n={subjects:[],items:[],annotations:[],sessions:[],q:``,filterSubject:`all`,filterType:`all`,showResolved:!1,editing:null,error:``},[o,s,c,l]=await Promise.all([r(),e(),t(),a().catch(()=>[])]);if(!i.isConnected)return;Object.assign(n,{subjects:o,items:s,annotations:c,sessions:l}),i.querySelector(`#ann-body`).hidden=!1,D(i,n),A(i,n),j(i,n),M(i,n)}catch(e){i.querySelector(`#ann-status`).textContent=`Errore: `+e.message}}async function w(e,n,r){n.error=``;try{await r(),n.annotations=await t()}catch(e){n.error=`Errore: `+e.message}return A(e,n),!n.error}function T(e){let t=e.annotations.map(e=>({id:e.id,type:e.kind,date:e.note_date,subject:e.subjects,itemId:e.program_item_id,topics:e.program_items?.title?[e.program_items.title]:[],content:e.content,isResolved:e.kind===`deepen`&&e.is_resolved})),n=e.sessions.filter(e=>e.status===`completed`&&(e.difficulties||e.to_review||e.notes)).map(e=>({type:`session`,date:l(e.ended_at||e.started_at||e.created_at),subject:e.subjects,topics:(e.session_items||[]).map(e=>e.program_items?.title).filter(Boolean),rating:e.comprehension_rating,parts:[[`Difficoltà`,e.difficulties],[`Da rivedere`,e.to_review],[`Osservazioni`,e.notes]].filter(([,e])=>e),isResolved:!1}));return[...t,...n].sort((e,t)=>t.date.localeCompare(e.date))}function E(e,t){return!t||[e.content,...(e.parts||[]).map(([,e])=>e),e.subject?.name,...e.topics,S(e.date)].filter(Boolean).join(` `).toLowerCase().includes(t)}function D(e,t){e.querySelector(`#ann-compose`).innerHTML=`
    <h2>Nuova annotazione</h2>
    <form id="ann-form" class="ann-form">
      <div class="ann-kinds">
        ${Object.entries(b).map(([e,t],n)=>`
          <label class="td-chip"><input type="radio" name="kind" value="${e}" ${n===0?`checked`:``} />${t}</label>`).join(``)}
      </div>
      <textarea name="content" rows="5" placeholder="Cosa è stato spiegato a lezione, un concetto da approfondire, un’idea…" aria-label="Testo" required></textarea>
      <label>Materia <select name="subject_id">${m(t.subjects,``)}</select></label>
      <label>Argomento <select name="program_item_id" disabled>${p([],``,``)}</select></label>
      <label>Data <input type="date" name="note_date" value="${c()}" required /></label>
      <button type="submit" class="bento-primary-btn">Salva annotazione</button>
    </form>
    <p class="muted ann-hint">Definizioni ed elenchi di un argomento si scrivono nel <a href="#programma">Programma</a>.</p>
  `}function O(e,t){let n=!!e.id&&t.editing?.id===e.id,r=e.type!==`session`,i=e.topics.map(t=>e.subject?`<a class="badge" href="#programma/${e.subject.id}">${f(t)}</a>`:`<span class="badge">${f(t)}</span>`).join(``);return`
    <article class="ann-card${e.isResolved?` resolved`:``}" style="--c:${f(e.subject?.color||`#4f8cff`)}" ${r?`data-ann="${e.id}"`:``}>
      <div class="ann-head">
        <strong>${f(e.subject?.name||`Generale`)}</strong>
        <span class="muted">${r?b[e.type]:`Sessione`} · ${S(e.date)}${e.rating?` · capito ${e.rating}/5`:``}</span>
      </div>
      ${n?v(t.editing,t.subjects,t.items,`ann-edit-form`):`
            ${r?`<p class="ann-text">${f(g(e.content))}</p>`:e.parts.map(([e,t])=>`<p class="ann-text"><strong>${e}:</strong> ${f(t)}</p>`).join(``)}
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
  `}function A(e,t){let n=T(t),r=e=>n.filter(t=>t.type===e&&!t.isResolved).length,i=r(`deepen`);e.querySelector(`#ann-status`).textContent=i?`${i} ${i===1?`cosa`:`cose`} da approfondire`:`Niente da approfondire`;let a=e.querySelector(`#ann-stats`);a.hidden=!1,a.innerHTML=`
    <span><strong class="${i?`home-warn`:``}">${i}</strong> da approfondire</span>
    <span><strong>${r(`lesson`)}</strong> di lezione</span>
    <span><strong>${r(`general`)}</strong> note</span>
    <span><strong>${r(`session`)}</strong> dalle sessioni</span>
  `;let s=t.q.trim().toLowerCase(),c=n.filter(e=>t.filterSubject===`all`||(e.subject?.id||`none`)===t.filterSubject),l=c.filter(e=>(t.filterType===`all`||e.type===t.filterType)&&E(e,s)),d=l.filter(e=>e.type===`deepen`&&!e.isResolved),p=l.filter(e=>e.isResolved),m=new Map;for(let e of l){if(e.type===`deepen`)continue;let t=e.date.slice(0,7);m.has(t)||m.set(t,[]),m.get(t).push(e)}let h=e=>n.filter(t=>(t.subject?.id||`none`)===e).length,g=[{id:`all`,name:`Tutte le materie`},...t.subjects.filter(e=>h(e.id)),...h(`none`)?[{id:`none`,name:`Generali`}]:[]],_=(e,t,n,r)=>`<button type="button" class="td-chip${n?` active`:``}" ${e}="${t}" aria-pressed="${n}">${r}</button>`;e.querySelector(`#ann-list`).innerHTML=`
    <div class="td-chips">
      ${x.map(e=>{let n=e.id===`all`?c.length:c.filter(t=>t.type===e.id).length;return _(`data-type`,e.id,e.id===t.filterType,`${e.label} <b>${n}</b>`)}).join(``)}
    </div>
    <div class="td-chips">
      ${g.map(e=>_(`data-subject`,e.id,e.id===t.filterSubject,`${e.color?`<span class="dot" style="background:${f(e.color)}"></span>`:``}${f(e.name)}`)).join(``)}
    </div>
    ${t.error?`<p class="tt-err" role="alert">${f(t.error)}</p>`:``}
    ${d.length?k(`Da approfondire`,d,t):``}
    ${[...m].map(([e,n])=>k(`${u[Number(e.slice(5))-1]} ${e.slice(0,4)}`,n,t)).join(``)}
    ${p.length?`<details class="ann-resolved" ${t.showResolved?`open`:``}>
            <summary>Approfondimenti risolti (${p.length})</summary>
            <div class="ann-grid">${p.map(e=>O(e,t)).join(``)}</div>
          </details>`:``}
    ${l.length?``:`<p class="muted td-empty">${n.length?`Nessuna annotazione con questi filtri.`:`Ancora nessuna annotazione.`}</p>`}
  `,y(e.querySelector(`#ann-edit-form`),t.editing,{onSubjectChange:()=>A(e,t),onCancel:()=>{t.editing=null,A(e,t)},onSave:(n,r)=>w(e,t,async()=>{await o(n,r),t.editing=null})})}function j(e,t){let n=e.querySelector(`#ann-form`);n.elements.subject_id.addEventListener(`change`,e=>{let r=n.elements.program_item_id;r.disabled=!e.target.value,r.innerHTML=p(t.items,e.target.value,``)}),n.addEventListener(`submit`,async r=>{r.preventDefault();let a=n.elements,o=a.content.value.trim();if(!o)return;let s=n.querySelector(`[type="submit"]`);s.disabled=!0;let l=await w(e,t,()=>i({note_date:a.note_date.value||c(),kind:a.kind.value,subject_id:a.subject_id.value||null,program_item_id:a.program_item_id.value||null,content:o}));s.disabled=!1,l&&(a.content.value=``),a.content.focus()})}function M(e,t){let n=e.querySelector(`#ann-list`);e.querySelector(`#ann-q`).addEventListener(`input`,n=>{t.q=n.target.value,A(e,t)}),n.addEventListener(`click`,async r=>{let i=r.target.closest(`button`);if(!i)return;let{type:a,subject:c}=i.dataset;if(a||c){a?t.filterType=a:t.filterSubject=c,A(e,t);return}let l=t.annotations.find(e=>e.id===i.closest(`[data-ann]`)?.dataset.ann);l&&(`resolve`in i.dataset?w(e,t,()=>o(l.id,{is_resolved:!l.is_resolved})):`edit`in i.dataset?(t.editing=_(l),A(e,t),n.querySelector(`#ann-edit-form textarea`)?.focus()):`delete`in i.dataset?await d(`Eliminare questa annotazione?`)&&w(e,t,()=>s(l.id)):`toProgram`in i.dataset&&N(e,t,l))}),n.addEventListener(`toggle`,e=>{t.showResolved=e.target.open},!0)}async function N(e,t,r){let i=h(g(r.content)),a=t.items.find(e=>e.id===r.program_item_id);if(!i.length||!a)return;let o=i.map(e=>`• ${e}`).join(`
`);await d(`Spostare nell’elenco di «${a.title}»?\n\n${o}\n\nL’annotazione verrà tolta da qui.`)&&w(e,t,async()=>{await n(a.id,i),await s(r.id)})}export{C as renderAnnotations};