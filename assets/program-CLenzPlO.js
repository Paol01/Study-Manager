import{$ as e,A as t,B as n,Bn as r,Ct as i,Fn as a,J as o,L as s,Lt as c,On as l,R as u,S as d,Vt as f,Y as ee,_t as te,d as ne,dt as re,gt as ie,jt as p,ot as ae,ut as oe,v as se,vt as ce,y as le,yt as ue}from"./index-D9mVFlrp.js";import{a as m,l as de,n as h,o as g,r as fe,s as _,t as v}from"./calculations-BiiBCiSM.js";import{n as pe}from"./scene-CnOH7x2a.js";import{n as me,t as he}from"./points-DH3goV85.js";import{i as ge}from"./exams-CWB_9jCF.js";import{n as y}from"./obsidian-DHUaQ9iF.js";import{t as b}from"./confirm-BEri0ciD.js";function x(e){return v.map(t=>`<option value="${t.id}" ${t.id===e?`selected`:``}>${t.label}</option>`).join(``)}function S(e){return v.find(t=>t.id===e)?.label||``}function C(e){return h.map(t=>`<option value="${t.id}" ${t.id===e?`selected`:``}>${t.label}</option>`).join(``)}function w(e){return e.children?.length?e.children.flatMap(w):[e]}function T(e){let t=Math.max(0,Math.min(100,e??0)),n=_(t);return`
    <svg class="sub-donut" viewBox="0 0 36 36" role="img" aria-label="${t}%">
      <circle cx="18" cy="18" r="14" fill="none" stroke="${n}" stroke-opacity="0.24" stroke-width="5" />
      ${t>0?`<circle
              cx="18" cy="18" r="14" fill="none"
              stroke="${n}" stroke-width="5"
              stroke-dasharray="${t} 100"
              pathLength="100"
              stroke-linecap="round"
              transform="rotate(-90 18 18)"
            />`:``}
      <text x="18" y="20.8" text-anchor="middle" font-size="9" font-weight="800" fill="var(--text)">
        ${t}%
      </text>
    </svg>
  `}var E=e=>`sm-open-${e}`;function _e(e){try{return new Set(JSON.parse(localStorage.getItem(E(e))||`[]`))}catch{return new Set}}function D(e,t){try{localStorage.setItem(E(e),JSON.stringify([...t]))}catch{}}function O(e){let t=e.find(e=>e.kind===`general`)||null;return{personalNote:t,extraNotes:e.filter(e=>e!==t)}}var k={deepen:`Da approfondire`,lesson:`Lezione`,general:`Nota`};function A(e,t,n){let i=n.addingPointTo===e.id;return!t.length&&!i?``:`
    <ul class="sub-points">
      ${t.map(e=>`
        <li class="${e.is_known?`known`:``}">
          <label title="Spunta quando la sai">
            <input type="checkbox" data-point-known="${e.id}" ${e.is_known?`checked`:``} />
            <span>${r(e.text)}</span>
          </label>
        </li>`).join(``)}
      ${i?`<li>
              <form class="sub-point-add" data-add-point-form="${e.id}">
                <input type="text" name="text" placeholder="Es. Definizione di massimo" aria-label="Nuova voce dell’elenco" required />
                <button type="submit" class="ghost">Aggiungi</button>
                <button type="button" class="ghost" data-add-point-close>Fine</button>
              </form>
            </li>`:``}
    </ul>
  `}var j=e=>/^https:\/\//i.test(String(e)),M=e=>(e||[]).filter(e=>j(e.url)||!e.url&&e.vault_path).map(e=>({...e,href:e.url||y(e.vault_path),external:!!e.url})),N=e=>e.external?` target="_blank" rel="noopener noreferrer"`:``;function P(e){return e.map(e=>`<li><a href="${r(e.href)}"${N(e)}>${r(e.title)}</a></li>`).join(``)}function F({icon:e,cls:t,what:n,n:i,links:a}){if(!a.length)return``;if(a.length===1){let i=a[0];return`<a class="sub-pdf-direct ${t}" href="${r(i.href)}"${N(i)} title="Apri ${n}: ${r(i.title)}" aria-label="Apri ${n} ${r(i.title)}">${e}</a>`}return`
    <details class="sub-pdf ${t}">
      <summary title="${a.length} link: ${n}" aria-label="${n} di ${r(i.title)} (${a.length})">${e}<small>${a.length}</small></summary>
      <ul class="sub-pdf-list">${a.map(e=>`<li><a href="${r(e.href)}"${N(e)}>${r(e.title)}</a></li>`).join(``)}</ul>
    </details>`}function I(e,t){let n=M(t);return F({icon:`📄`,cls:`is-pdf`,what:n.some(e=>e.external)?`il PDF`:`il PDF in Obsidian`,n:e,links:n})}function L(e,t){let n=new Set,r=[],i=(e,t)=>{t&&!n.has(t)&&(n.add(t),r.push({title:e,href:y(t)}))};i(z(e.obsidian_path),e.obsidian_path);for(let e of t||[])e.kind===`nota`&&i(e.title,e.vault_path);return F({icon:`◆`,cls:`is-obsidian`,what:`la nota in Obsidian`,n:e,links:r})}function R(e,t){return F({icon:`🗒`,cls:`is-cheatsheet`,what:`il cheatsheet in Obsidian`,n:e,links:(t||[]).filter(e=>e.kind===`cheatsheet`).map(e=>({title:e.title,href:y(e.vault_path)}))})}var z=e=>String(e||``).split(`/`).pop().replace(/\.(md|pdf)$/i,``),B=[{id:`teoria`,label:`Domande di teoria e quesiti`},{id:`esercizi`,label:`Esercizi`},{id:`esami`,label:`Esami`},{id:`guide`,label:`Formulari e guide`},{id:null,label:`Lezioni e altro`}];function V(e){if(!e.length)return``;let t=new Map;for(let n of e){let e=n.group_label||`Note`;t.has(e)||t.set(e,[]),t.get(e).push(n)}return`
    <section class="prog-study-notes">
      <h4>◆ Note di studio <span class="muted">(si aprono in Obsidian)</span></h4>
      ${[...t].map(([e,t])=>`
        <h5>${r(e)}</h5>
        <ul class="sub-pdf-list">${t.map(e=>`<li><a href="${r(y(e.vault_path))}">${r(e.title)}</a></li>`).join(``)}</ul>`).join(``)}
    </section>`}function H(e,t){if(e=M(e),t||=[],!e.length&&!t.length)return``;let n=new Set(B.map(e=>e.id).filter(Boolean)),i=B.map(t=>({...t,files:e.filter(e=>t.id?e.category===t.id:!n.has(e.category))})).filter(e=>e.files.length);return`
    <details class="prog-material">
      <summary>📄 Materiale d'esame <span class="muted">${e.length+t.length}</span></summary>
      <div class="prog-material-groups">
        ${i.map(e=>`
          <section>
            <h4>${r(e.label)}</h4>
            <ul class="sub-pdf-list">${P(e.files)}</ul>
          </section>`).join(``)}
      </div>
      ${V(t)}
    </details>`}function U(e,t,n=0){if(t.visible&&!t.visible.has(e.id))return``;let i=e.children.length>0,a=i?g(e):m(e),o=t.pointsByItem.get(e.id)||[],{personalNote:s,extraNotes:c}=O(t.annotationsByItem.get(e.id)||[]),l=o.length>0||!!s||c.length>0,u=!t.visible&&t.addingPointTo!==e.id&&!t.open.has(e.id),d=o.filter(e=>e.is_known).length,f=o.length?d?`${d}/${o.length}`:o.length:`+`;return`
    <li class="${u?`collapsed`:``}">
      <div class="node-row${n?` is-sub`:``}" ${t.isEditing?`draggable="true"`:``} data-id="${e.id}">
        ${t.isEditing?`<span class="grip" title="Trascina per spostare">⠿</span>`:``}
        ${i||l?`<button type="button" class="ghost toggle" data-toggle="${e.id}" aria-expanded="${!u}" aria-label="${u?`Apri`:`Chiudi`} ${r(e.title)}">▾</button>`:`<span class="toggle-spacer"></span>`}
        <button type="button" class="node-title" data-open-item="${e.id}">
          ${r(e.title)}${e.kind===`topic`?``:` <small>${r(S(e.kind))}</small>`}
          ${i?`<span class="node-summary">${r(e.children.map(e=>e.title).join(` · `))}</span>`:``}
        </button>
        <div class="sub-row-right">
          ${L(e,t.notesByItem?.get(e.id))}
          ${I(e,t.filesByItem?.get(e.id))}
          ${R(e,t.notesByItem?.get(e.id))}
          ${t.isEditing?`<button type="button" class="sub-count${o.length?` has-points`:``}" data-add-point="${e.id}" title="${o.length?`${o.length} voci nell’elenco, ${d} già sapute. Aggiungine un’altra`:`Crea un elenco (es. le definizioni)`}" aria-label="Aggiungi voce all’elenco di ${r(e.title)}">☰ ${f}</button>`:o.length?`<span class="sub-count has-points" title="${o.length} voci nell’elenco, ${d} già sapute. Per aggiungerne usa Modifica">☰ ${f}</span>`:``}
          ${i?T(a):`${e.completion_pct==null?``:`<span class="sub-pct" title="Percentuale impostata a mano o dal voto di una sessione">${a}%</span>`}
                <select class="sub-status-select" data-status="${e.id}" style="--sc:${_(a)}" aria-label="Stato di ${r(e.title)}">${C(e.status)}</select>`}
          ${t.isEditing?`<button type="button" class="ghost sub-row-btn" data-add="${e.id}" title="Aggiungi sotto-argomento">+</button>
                 <button type="button" class="ghost sub-row-btn" data-del="${e.id}" title="Elimina">✕</button>`:``}
        </div>
      </div>
      <div class="sub-details">
        ${s?`<button type="button" class="sub-note" data-open-item="${e.id}" title="Modifica la nota">${r(s.content.trim())}</button>`:``}
        ${A(e,o,t)}
        ${c.map(e=>`<a class="sub-note${e.is_resolved?` done`:``}" href="#annotazioni" title="Apri le annotazioni"><span class="badge">${k[e.kind]}</span> ${r(e.content)}</a>`).join(``)}
      </div>
      ${i?`<ul class="tree">${e.children.map(e=>U(e,t,n+1)).join(``)}</ul>`:``}
    </li>`}function ve({subject:e,roots:t,showAddRoot:n,ctx:r}){let i=t.map(e=>U(e,r)).join(``);return`
    ${H(r.materialBySubject?.get(e.id),r.studyNotesBySubject?.get(e.id))}
    ${n||r.isEditing?`<form class="prog-inline-add-box prog-add-root" data-parent="" data-subject-id="${e.id}">
            <input name="title" placeholder="Nuovo argomento (es. Limiti)" aria-label="Nuovo argomento" required />
            <select name="kind" aria-label="Tipo">${x(`topic`)}</select>
            <button type="submit">Aggiungi</button>
          </form>`:``}
    ${i.trim()?`<ul class="tree root">${i}</ul>`:`<p class="muted prog-empty">${t.length?`Nessun argomento con questo filtro.`:`Nessun argomento. Premi <strong>+ Argomento</strong> per aggiungere il primo.`}</p>`}
  `}function W(e,t,n){return`
    <div class="sub-list-box">
      <span class="sub-field-lbl">Elenco (definizioni, proprietà, funzioni…)</span>
      ${t.length?`<ul class="sub-checklist">
              ${t.map(e=>n===e.id?`<li class="sub-check-item">
                        <form class="row sub-inline-edit-form" data-edit-point-form="${e.id}">
                          <input type="text" name="text" value="${r(e.text)}" required aria-label="Modifica voce" />
                          <button type="submit" class="day-mini-btn">Salva</button>
                          <button type="button" class="ghost day-mini-btn" data-cancel-edit>Annulla</button>
                        </form>
                      </li>`:`<li class="sub-check-item${e.is_known?` known`:``}">
                        <label title="Spunta quando la sai">
                          <input type="checkbox" data-point-known="${e.id}" ${e.is_known?`checked`:``} />
                          <span>${r(e.text)}</span>
                        </label>
                        <button type="button" class="ghost day-mini-btn" data-edit="${e.id}" aria-label="Modifica voce">✎</button>
                        <button type="button" class="ghost day-mini-btn" data-del-point="${e.id}" aria-label="Elimina voce">✕</button>
                      </li>`).join(``)}
            </ul>`:`<p class="muted sub-empty-note">Nessuna voce. Resta solo nel Programma.</p>`}
      <form id="sub-points-form" class="sub-points-form" data-item="${e.id}">
        <textarea name="text" rows="2" placeholder="Una voce per riga: puoi incollare un elenco intero" aria-label="Nuove voci" required></textarea>
        <button type="submit" class="ghost">+ Aggiungi</button>
      </form>
    </div>
  `}function G(e,t,n){return`
    <form id="sub-personal-note-form" class="stack" data-note-item="${e.id}" data-note-id="${t?.id||``}">
      <label class="sub-field-lbl" for="sub-personal-note-input">Nota personale</label>
      <textarea id="sub-personal-note-input" name="content" rows="3" placeholder="Scrivi qui le tue note per questo argomento…">${r(t?.content||``)}</textarea>
      <div class="row"><button type="submit">Salva nota</button></div>
    </form>
    ${n.length?`<div class="sub-list-box">
            <span class="sub-field-lbl">Annotazioni collegate</span>
            <ul class="sub-checklist">
              ${n.map(e=>`
                <li class="sub-check-item${e.is_resolved?` known`:``}">
                  <span class="sub-extra-text"><span class="badge">${k[e.kind]}</span> ${r(e.content)}</span>
                  ${e.kind===`deepen`?`<button type="button" class="ghost day-mini-btn" data-resolve="${e.id}" data-resolved="${e.is_resolved?`1`:``}">${e.is_resolved?`Risolto ✓`:`Risolvi`}</button>`:``}
                </li>`).join(``)}
            </ul>
            <a href="#annotazioni" class="home-ov-link">Modificale nelle Annotazioni ›</a>
          </div>`:``}
  `}function ye(e,t,n){let i=e.children.length>0,a=h.find(t=>t.id===e.status)?.pct??0;return`
    <form id="sub-rename-form" class="row" data-rename="${e.id}">
      <input type="text" name="title" value="${r(e.title)}" placeholder="Titolo argomento" aria-label="Titolo" required />
      <select name="kind" aria-label="Tipo">${x(e.kind)}</select>
      <button type="submit">Salva</button>
    </form>

    ${i?`<div class="sub-list-box">
            <span class="sub-field-lbl">Segna tutti i sotto-argomenti come (ora ${n}%)</span>
            <div class="sub-quick-pills">
              ${h.map(t=>`<button type="button" class="ghost sub-qpill" data-bulk-status="${e.id}" data-val="${t.id}" style="--qc:${_(t.pct)}">${r(t.label)}</button>`).join(``)}
            </div>
          </div>`:`<div class="sub-status-grid">
            <label class="sub-field-col">
              <span class="sub-field-lbl">Stato</span>
              <select data-status="${e.id}" aria-label="Stato">${C(e.status)}</select>
            </label>
            <label class="sub-field-col">
              <span class="sub-field-lbl">Percentuale manuale (%)</span>
              <input class="pct-input" type="number" min="0" max="100" step="5"
                     data-pct="${e.id}" value="${e.completion_pct??``}" placeholder="Auto (${a}%)"
                     aria-label="Percentuale" />
            </label>
          </div>`}

    <div class="sub-list-box">
      <span class="sub-field-lbl">Aggiungi sotto-argomento</span>
      <form class="row sub-list-form" data-parent="${e.id}" data-subject-id="${t.id}">
        <input name="title" placeholder="Titolo del sotto-argomento" aria-label="Titolo del sotto-argomento" required />
        <select name="kind" aria-label="Tipo">${x(`topic`)}</select>
        <button type="submit" class="ghost">+ Aggiungi</button>
      </form>
    </div>

    <div class="sub-danger-row">
      <button type="button" class="ghost sub-danger-btn" data-del="${e.id}">Elimina argomento</button>
    </div>
  `}var K=[{id:`notes`,label:`Elenco e note`},{id:`settings`,label:`Modifica e stato`}];function be({node:e,subject:t,modalTab:n,editingId:i,ctx:a}){if(!e||!t)return``;let o=e.children.length?g(e):m(e),{personalNote:s,extraNotes:c}=O(a.annotationsByItem.get(e.id)||[]),l=n===`settings`?ye(e,t,o):W(e,a.pointsByItem.get(e.id)||[],i)+G(e,s,c);return`
    <div class="sub-modal-backdrop" data-modal-backdrop>
      <div class="sub-modal card" role="dialog" aria-modal="true" aria-labelledby="sub-modal-title" tabindex="-1" style="--subj:${r(t.color)};border-color:${r(t.color)}">
        <div class="sub-modal-head">
          <div class="sub-modal-title-wrap">
            <h2 id="sub-modal-title">${r(e.title)}</h2>
            <span class="badge">${r(S(e.kind))}</span>
            <span class="badge" style="border-color:${r(t.color)}">${r(t.name)}</span>
          </div>
          <div class="sub-modal-head-right">
            ${T(o)}
            <button type="button" class="ghost sub-row-btn" data-modal-close aria-label="Chiudi">✕</button>
          </div>
        </div>
        <div class="sub-tabs">
          ${K.map(e=>`<button type="button" class="ghost sub-tab${n===e.id?` active`:``}" data-tab="${e.id}" aria-pressed="${n===e.id}">${e.label}</button>`).join(``)}
        </div>
        ${a.error?`<p class="tt-err" role="alert">${r(a.error)}</p>`:``}
        <div class="sub-modal-body stack">${l}</div>
      </div>
    </div>
  `}var xe=[`#4f8cff`,`#e0a0dc`,`#f4c6aa`,`#7fd6a0`,`#f2d35c`,`#ff7b7b`,`#5fd0d0`,`#a98bff`],q=`sm-prog-collapsed`,Se=[{id:`all`,label:`Tutto`},{id:`todo`,label:`Da finire`}];function Ce(){try{return new Set(JSON.parse(localStorage.getItem(q)||`[]`))}catch{return new Set}}function J(e){try{localStorage.setItem(q,JSON.stringify([...e]))}catch{}}async function we(h,g=null){h.innerHTML=`
    <main class="prog-page">
      <div class="bento-grid">
        <section class="card bento-hero">
          <div class="bento-hero-inner">
            <div class="bento-hero-left">
              <div class="bento-date-badge st-hero-badge">Programma</div>
              <div class="bento-hero-sub"><span id="prog-status" class="muted">Caricamento…</span></div>
            </div>
            <div class="pill stats" id="prog-stats" hidden></div>
          </div>
        </section>
        <div class="prog-tools" id="prog-tools" hidden>
          <input type="search" id="prog-search" placeholder="Cerca argomenti, definizioni e PDF…" aria-label="Cerca nel programma" />
          <div class="td-chips" id="prog-filters"></div>
          <div class="sub-top-actions prog-top-actions">
            <button type="button" class="ghost sub-top-btn" id="prog-toggle-all">Comprimi tutto</button>
            <button type="button" class="ghost sub-top-btn" id="prog-add-toggle">+ Materia</button>
            <button type="button" class="ghost sub-top-btn" id="prog-manage-toggle">Gestisci</button>
          </div>
        </div>
        <div id="prog-body"></div>
      </div>
    </main>
  `;let v=h.querySelector(`.prog-page`),y=v.querySelector(`#prog-status`),S=v.querySelector(`#prog-body`),C={semesterId:null,focusSubjectId:g,showAddSubject:!1,manageSubjects:!1,collapsedSubjects:Ce(),openNodesBySubject:new Map,editingSubjects:new Set,addingRootSubjects:new Set,filter:`all`,search:``,addingPointTo:null,modalSubjectId:null,modalItemId:null,modalTab:`notes`,editingId:null,error:``,subjects:[],items:[],reviews:[],exams:[],annotations:[],points:[],files:[],notes:[],rootsBySubject:new Map,byIdBySubject:new Map};g&&C.collapsedSubjects.has(g)&&(C.collapsedSubjects.delete(g),J(C.collapsedSubjects));let T=e=>(C.openNodesBySubject.has(e)||C.openNodesBySubject.set(e,_e(e)),C.openNodesBySubject.get(e)),E=(e,t)=>D(e,T(e).add(t)),O=e=>[...C.byIdBySubject.get(e).values()].filter(e=>e.children.length),k=e=>O(e).every(t=>T(e).has(t.id)),A=()=>C.subjects.map(e=>e.id),j={items:()=>re(A()),annotations:()=>ae(A()),points:()=>ce(A()),files:()=>ie(A()),notes:()=>te(A()),reviews:ue,exams:oe};async function M(e){await Promise.all(e.map(async e=>{C[e]=await j[e]()})),e.includes(`items`)&&P()}async function N(){let t=await i(C.semesterId);if(C.focusSubjectId&&!t.some(e=>e.id===C.focusSubjectId)){let n=await e(C.focusSubjectId).catch(()=>null);n&&(t=[...t,n])}C.subjects=t}function P(){C.rootsBySubject=new Map,C.byIdBySubject=new Map;for(let e of C.subjects){let t=fe(C.items.filter(t=>t.subject_id===e.id)),n=new Map,r=e=>e.forEach(e=>{n.set(e.id,e),r(e.children)});r(t),C.rootsBySubject.set(e.id,t),C.byIdBySubject.set(e.id,n)}C.modalItemId&&!F(C.modalItemId)&&K()}let F=e=>{for(let t of C.byIdBySubject.values())if(t.has(e))return t.get(e);return null};function I(){let e=a(),t=new Map;for(let e of C.annotations)e.program_item_id&&(t.has(e.program_item_id)||t.set(e.program_item_id,[]),t.get(e.program_item_id).push(e));let n=he(C.points),r=new Map;for(let{status:t,due_date:n,program_items:i}of C.reviews)t===`pending`&&n===e&&r.set(i.subject_id,(r.get(i.subject_id)||0)+1);let i=new Map,o=new Map;for(let e of C.files){let t=e.program_item_id?i:o,n=e.program_item_id||e.subject_id;t.has(n)||t.set(n,[]),t.get(n).push(e)}let s=new Map,c=new Map;for(let e of C.notes){let t=e.program_item_id?s:c,n=e.program_item_id||e.subject_id;t.has(n)||t.set(n,[]),t.get(n).push(e)}return{filesByItem:i,materialBySubject:o,notesByItem:s,studyNotesBySubject:c,today:e,annotationsByItem:t,pointsByItem:n,examDates:ge(C.exams,e),dueBySubject:r}}let L=null;function R(e){let t=C.search.trim().toLowerCase();if(C.filter===`all`&&!t)return null;let n=e=>C.filter!==`todo`||!e.children.length&&m(e)<100,r=e=>!t||e.title.toLowerCase().includes(t)||(L.pointsByItem.get(e.id)||[]).some(e=>e.text.toLowerCase().includes(t))||(L.filesByItem.get(e.id)||[]).some(e=>e.title.toLowerCase().includes(t))||(L.notesByItem.get(e.id)||[]).some(e=>e.title.toLowerCase().includes(t)),i=new Set,a=(e,o,s)=>{let c=n(e)||o&&C.filter!==`todo`,l=r(e)||s&&!!t,u=e.children.map(e=>a(e,c,l)).some(Boolean),d=c&&l||u;return d&&i.add(e.id),d};return e.forEach(e=>a(e,!1,!1)),i}function z(){pe(`programma`,{subjects:C.subjects,roots:C.rootsBySubject});let e=C.subjects.flatMap(e=>C.rootsBySubject.get(e.id).flatMap(w)),t=C.subjects.map(e=>de(C.rootsBySubject.get(e.id))).filter(e=>e!=null),n=t.length?Math.round(t.reduce((e,t)=>e+t,0)/t.length):0,r={todo:e.filter(e=>m(e)<100).length},i=C.subjects.reduce((e,t)=>e+(L.dueBySubject.get(t.id)||0),0),a=C.points.filter(e=>F(e.item_id)),o=v.querySelector(`#prog-stats`);o.hidden=!C.subjects.length,o.innerHTML=`
      <span><strong>${n}%</strong> avanzamento medio</span>
      <span><strong>${e.length-r.todo}/${e.length}</strong> argomenti completati</span>
      <span><strong>${i}</strong> da ripassare oggi</span>
      <span><strong>${a.filter(e=>e.is_known).length}/${a.length}</strong> voci che sai già</span>
    `,v.querySelector(`#prog-filters`).innerHTML=Se.map(e=>`<button type="button" class="td-chip${e.id===C.filter?` active`:``}" data-filter="${e.id}" aria-pressed="${e.id===C.filter}">${e.label}${e.id===`all`?``:` <b>${r[e.id]}</b>`}</button>`).join(``);let s=v.querySelector(`#prog-manage-toggle`);s.textContent=C.manageSubjects?`Fine`:`Gestisci`,s.classList.toggle(`active`,C.manageSubjects),v.querySelector(`#prog-add-toggle`).classList.toggle(`active`,C.showAddSubject);let c=v.querySelector(`#prog-toggle-all`);c.hidden=!C.subjects.length,c.textContent=B()?`Comprimi tutto`:`Espandi tutto`}let B=()=>C.subjects.every(e=>!C.collapsedSubjects.has(e.id));function V(){return`
      <section class="card sub-add-card prog-new-subj-card">
        <div class="sub-add-head">
          <h2>Nuova materia</h2>
          <button type="button" class="ghost day-mini-btn" id="prog-close-add">Chiudi</button>
        </div>
        <form id="subject-form" class="stack">
          <input name="name" placeholder="Nome (es. Analisi Matematica 1)" aria-label="Nome della materia" required />
          <div class="row">
            <input name="cfu" type="number" step="0.5" min="0" placeholder="CFU" aria-label="CFU" />
            <input name="drive_url" type="url" placeholder="Link cartella Drive (facoltativo)" aria-label="Link della cartella Drive" />
          </div>
          <div class="row swatches">
            ${xe.map((e,t)=>`
              <label class="swatch" style="background:${e}">
                <input type="radio" name="color" value="${e}" ${t===0?`checked`:``} />
              </label>`).join(``)}
          </div>
          <button type="submit">Aggiungi materia</button>
        </form>
      </section>
    `}function H(e){let t=C.rootsBySubject.get(e.id)||[],n=R(t),i=!!n||!C.collapsedSubjects.has(e.id),a=C.editingSubjects.has(e.id),o=C.addingRootSubjects.has(e.id),s=de(t),c=L.dueBySubject.get(e.id),u=L.examDates.get(e.id),d=u?l(L.today,u):null,f=[e.cfu&&`${e.cfu} CFU`,u&&(d===0?`esame oggi`:d===1?`esame domani`:`esame tra ${d} g`)].filter(Boolean);return`
      <article
        class="card prog-card${i?` is-open`:``}${a?` is-editing`:``}"
        id="prog-card-${e.id}"
        data-subject-card="${e.id}"
        style="--subj:${r(e.color)}; border-color: color-mix(in srgb, ${r(e.color)} 55%, var(--border))"
      >
        <div class="prog-card-head">
          <div class="prog-card-head-top">
            <button type="button" class="prog-card-toggle" data-subj-toggle="${e.id}" aria-expanded="${i}">
              <span class="prog-chevron" aria-hidden="true">▾</span>
              <span class="dot" style="background:${r(e.color)}"></span>
              <span class="prog-card-title">${r(e.name)}</span>
            </button>
            <span class="pct" style="color:${s==null?`var(--muted)`:_(s)}">${s==null?`—`:s+`%`}</span>
          </div>
          <div class="prog-card-sub">
            <span class="muted">${r(f.join(` · `))}</span>
            ${c?`<a href="#ripassi" class="badge">${c} da ripassare oggi</a>`:``}
            <div class="prog-card-actions">
              ${/^https?:\/\//i.test(e.drive_url||``)?`<a href="${r(e.drive_url)}" class="prog-drive-link" target="_blank" rel="noopener noreferrer">Drive</a>`:``}
              ${i&&!n&&O(e.id).length?`<button type="button" class="ghost sub-top-btn" data-subj-groups="${e.id}" title="Apri o chiudi tutte le lezioni">${k(e.id)?`Comprimi`:`Espandi`}</button>`:``}
              <button type="button" class="ghost sub-top-btn${o?` active`:``}" data-subj-add-root="${e.id}">+ Argomento</button>
              <button type="button" class="ghost sub-top-btn${a?` active`:``}" data-subj-edit="${e.id}" title="Riordina, aggiungi ed elimina">${a?`Fine`:`Modifica`}</button>
              ${C.manageSubjects?`<button type="button" class="ghost sub-row-btn sub-danger-btn" data-del-subject="${e.id}" aria-label="Elimina materia" title="Elimina materia">✕</button>`:``}
            </div>
          </div>
          <div class="bar"><span style="width:${s??0}%; background:${_(s??0)}"></span></div>
        </div>
        ${i?`<div class="prog-card-body">${ve({subject:e,roots:t,showAddRoot:o,ctx:{...L,visible:n,isEditing:a,open:T(e.id),addingPointTo:C.addingPointTo}})}</div>`:``}
      </article>
    `}let U=null;function W({preserveScroll:e=!0}={}){if(!S.isConnected)return;let t=window.scrollY,n=S.querySelector(`.sub-modal`),i=n?.scrollTop||0,a=S.querySelector(`#sub-personal-note-input`),o=a&&a.value!==a.defaultValue?{item:a.form.dataset.noteItem,text:a.value}:null;L=I(),z();let s=C.subjects.find(e=>e.id===C.modalSubjectId);if(S.innerHTML=`
      ${C.showAddSubject?V():``}
      ${C.error?`<p class="tt-err" role="alert">${r(C.error)}</p>`:``}
      ${C.subjects.length?`<div class="prog-grid">${C.subjects.map(H).join(``)}</div>`:`<section class="card"><p class="muted">Nessuna materia. Premi <strong>+ Materia</strong> in alto per aggiungere la prima.</p></section>`}
      ${be({node:C.modalItemId?F(C.modalItemId):null,subject:s,modalTab:C.modalTab,editingId:C.editingId,ctx:{...L,error:C.error}})}
    `,o&&o.item===C.modalItemId){let e=S.querySelector(`#sub-personal-note-input`);e&&(e.value=o.text)}let c=S.querySelector(`.sub-modal`);c&&(c.scrollTop=i),e&&window.scrollTo(0,t),c&&!n?(U=C.modalItemId,c.focus({preventScroll:!0})):!c&&n&&U&&(S.querySelector(`[data-open-item="${U}"]`)?.focus({preventScroll:!0}),U=null)}let G=async(e,t)=>{C.error=``;try{await e(),await M(t)}catch(e){C.error=`Errore: `+e.message}return W(),!C.error};function ye(e,t){C.modalSubjectId=F(e)?.subject_id||null,C.modalItemId=e,C.modalTab=t,C.editingId=null,C.error=``,W()}function K(){C.modalItemId=null,C.modalSubjectId=null,C.editingId=null}let q=(e,t)=>t?C.byIdBySubject.get(e)?.get(t)?.children||[]:C.rootsBySubject.get(e)||[],we=(e,t,n)=>{let r=C.byIdBySubject.get(e);if(!r)return!1;for(let e=r.get(t);e;e=r.get(e.parent_id))if(e.id===n)return!0;return!1};async function Te(e,t,n,r){let i=C.byIdBySubject.get(e),a=i?.get(t),o=i?.get(n);if(!a||!o)return;let s=r===`inside`?n:o.parent_id??null;s&&E(e,s);let l=q(e,s).filter(e=>e.id!==t),u=l.length;r!==`inside`&&(u=l.findIndex(e=>e.id===n)+ +(r===`after`)),l.splice(u,0,a),await Promise.all(l.map((e,n)=>e.id===t?c(e.id,{parent_id:s,position:n}):e.position===n?null:c(e.id,{position:n})))}async function Ee(e){await s(e.id)}async function De(e){await n(e),C.collapsedSubjects.delete(e),C.editingSubjects.delete(e),C.addingRootSubjects.delete(e),J(C.collapsedSubjects),await N()}async function Y(e,t){await c(e,{status:t,completion_pct:null})}v.querySelector(`#prog-search`).oninput=e=>{C.search=e.target.value,W()},v.querySelector(`#prog-filters`).onclick=e=>{let t=e.target.closest(`[data-filter]`);t&&(C.filter=t.dataset.filter,W())},v.querySelector(`#prog-add-toggle`).onclick=()=>{C.showAddSubject=!C.showAddSubject,W(),C.showAddSubject&&S.querySelector(`#subject-form input[name="name"]`)?.focus()},v.querySelector(`#prog-manage-toggle`).onclick=()=>{C.manageSubjects=!C.manageSubjects,W()},v.querySelector(`#prog-toggle-all`).onclick=()=>{B()?C.subjects.forEach(e=>C.collapsedSubjects.add(e.id)):C.collapsedSubjects.clear(),J(C.collapsedSubjects),W()};async function Oe(e,t,n){let r=me(t);r.length&&await G(()=>le(e,r),[`points`])&&S.querySelector(n)?.focus({preventScroll:!0})}S.onsubmit=e=>{e.preventDefault();let n=e.target,r=n.querySelector(`[type="submit"]`),i=()=>{r&&(r.disabled=!0)};if(n.id===`subject-form`)return i(),G(async()=>{let e=await d(C.semesterId,{name:n.name.value.trim(),color:n.color.value,cfu:n.cfu.value?Number(n.cfu.value):null,drive_url:n.drive_url.value.trim()||null});e?.id&&(C.collapsedSubjects.delete(e.id),J(C.collapsedSubjects)),C.showAddSubject=!1,await N()},[`items`]);if(n.id===`sub-personal-note-form`){let{noteItem:e,noteId:r}=n.dataset,o=n.elements.content.value.trim();return i(),G(async()=>{o?r?await p(r,{content:o}):await ne({note_date:a(),subject_id:F(e).subject_id,program_item_id:e,kind:`general`,content:o}):r&&await t(r),n.elements.content.defaultValue=n.elements.content.value},[`annotations`])}if(n.dataset.addPointForm)return i(),Oe(n.dataset.addPointForm,n.elements.text.value,`[data-add-point-form] input`);if(n.id===`sub-points-form`)return i(),Oe(n.dataset.item,n.elements.text.value,`#sub-points-form textarea`);if(n.dataset.editPointForm){let e=n.elements.text.value.trim();return e?G(async()=>{await f(n.dataset.editPointForm,{text:e}),C.editingId=null},[`points`]):void 0}if(n.id===`sub-rename-form`){let e=n.elements.title.value.trim();return e?G(()=>c(n.dataset.rename,{title:e,kind:n.elements.kind.value}),[`items`]):void 0}if(n.dataset.parent!==void 0){let e=n.dataset.parent||null,t=n.dataset.subjectId,r=n.elements.title.value.trim();return r?(i(),e&&E(t,e),G(()=>se(t,e,r,n.elements.kind.value,q(t,e).length),[`items`]).then(()=>{let n=e?`.sub-modal [data-parent="${e}"] input`:`[data-subject-card="${t}"] .prog-add-root input`;S.querySelector(n)?.focus({preventScroll:!0})})):void 0}};let ke={subjToggle(e){C.collapsedSubjects.delete(e)||C.collapsedSubjects.add(e),J(C.collapsedSubjects),W()},subjGroups(e){let t=T(e);k(e)?t.clear():O(e).forEach(e=>t.add(e.id)),D(e,t),W()},subjAddRoot(e){let t=C.collapsedSubjects.delete(e);t&&J(C.collapsedSubjects),(t||!C.addingRootSubjects.delete(e))&&C.addingRootSubjects.add(e),W(),S.querySelector(`[data-subject-card="${e}"] .prog-add-root input`)?.focus()},subjEdit(e){let t=C.collapsedSubjects.delete(e);t&&J(C.collapsedSubjects),(t||!C.editingSubjects.delete(e))&&C.editingSubjects.add(e),W()},async delSubject(e){await b(`Eliminare la materia? Verranno eliminati anche argomenti, elenchi e dati collegati.`)&&G(()=>De(e),[`items`,`annotations`,`points`,`exams`,`reviews`])},toggle(e,t){let n=t.closest(`[data-subject-card]`).dataset.subjectCard,r=T(n),i=t.closest(`li`).classList.toggle(`collapsed`);t.setAttribute(`aria-expanded`,String(!i));let a=F(e)?.title||``;t.setAttribute(`aria-label`,`${i?`Apri`:`Chiudi`} ${a}`),i?r.delete(e):r.add(e),D(n,r);let o=S.querySelector(`[data-subj-groups="${n}"]`);o&&(o.textContent=k(n)?`Comprimi`:`Espandi`)},openItem(e){ye(e,`notes`)},addPoint(e){C.addingPointTo=C.addingPointTo===e?null:e,W(),S.querySelector(`[data-add-point-form] input`)?.focus({preventScroll:!0})},addPointClose(){C.addingPointTo=null,W()},tab(e){C.modalTab=e,W()},edit(e){C.editingId=e,W(),S.querySelector(`[data-edit-point-form] input`)?.focus()},cancelEdit(){C.editingId=null,W()},delPoint(e){G(()=>u([e]),[`points`])},resolve(e,t){G(()=>p(e,{is_resolved:!t.dataset.resolved}),[`annotations`])},bulkStatus(e,t){let n=w(F(e));G(()=>Promise.all(n.map(e=>Y(e.id,t.dataset.val))),[`items`])},async del(e){await b(`Eliminare questo argomento con i suoi sotto-argomenti e i loro elenchi?`)&&G(()=>Ee(F(e)),[`items`,`annotations`,`points`])},add(e,t){let n=t.closest(`li`);if(n.querySelector(`:scope > .inline-add`))return;let r=document.createElement(`form`);r.className=`row inline-add`,r.dataset.parent=e,r.dataset.subjectId=F(e).subject_id,r.innerHTML=`
        <input name="title" placeholder="Nuovo sotto-argomento" aria-label="Nuovo sotto-argomento" required />
        <select name="kind" aria-label="Tipo">${x(`topic`)}</select>
        <button type="submit">Aggiungi</button>
        <button type="button" class="ghost" data-cancel>Annulla</button>
      `,n.querySelector(`.node-row`).after(r),r.elements.title.focus()},cancel(e,t){t.closest(`form`).remove()}},Ae=(e=null)=>S.querySelectorAll(`details.sub-pdf[open]`).forEach(t=>{t!==e&&(t.open=!1)});S.addEventListener(`toggle`,e=>{e.target.matches?.(`details.sub-pdf`)&&e.target.open&&Ae(e.target)},!0),v.addEventListener(`click`,e=>{e.target.closest(`details.sub-pdf`)||Ae()}),S.onclick=e=>{if(e.target.matches(`[data-modal-backdrop]`)||e.target.closest(`[data-modal-close]`)){K(),W();return}if(e.target.closest(`#prog-close-add`)){C.showAddSubject=!1,W();return}let t=e.target.closest(`button`),n=t&&Object.keys(ke).find(e=>e in t.dataset);n&&ke[n](t.dataset[n],t)},S.onchange=e=>{let t=e.target,{pointKnown:n,status:r,pct:i}=t.dataset;if(n)G(()=>f(n,{is_known:t.checked}),[`points`]);else if(r)G(()=>Y(r,t.value),[`items`]);else if(i){let e=t.value.trim(),n=e===``?null:Math.min(100,Math.max(0,Math.round(Number(e))));G(()=>c(i,{completion_pct:n}),[`items`])}};let X=null,Z=null,Q=()=>S.querySelectorAll(`.drop-before, .drop-after, .drop-inside`).forEach(e=>e.classList.remove(`drop-before`,`drop-after`,`drop-inside`)),je=(e,t)=>{let n=t.getBoundingClientRect(),r=(e.clientY-n.top)/n.height;return r<.3?`before`:r>.7?`after`:`inside`};S.ondragstart=e=>{let t=e.target.closest?.(`.node-row`),n=t?.closest(`[data-subject-card]`)?.dataset.subjectCard;t&&n&&C.editingSubjects.has(n)&&(X=t.dataset.id,Z=n,e.dataTransfer.effectAllowed=`move`,e.dataTransfer.setData(`text/plain`,X),t.classList.add(`dragging`))},S.ondragend=()=>{X=null,Z=null,S.querySelectorAll(`.dragging`).forEach(e=>e.classList.remove(`dragging`)),Q()};let Me=e=>{let t=e.target.closest?.(`.node-row`),n=t?.closest(`[data-subject-card]`)?.dataset.subjectCard;return t&&X&&n===Z&&!we(n,t.dataset.id,X)?t:null};S.ondragover=e=>{let t=Me(e);t&&(e.preventDefault(),Q(),t.classList.add(`drop-`+je(e,t)))},S.ondrop=e=>{let t=Me(e);if(!t)return;e.preventDefault();let n=je(e,t),r=X,i=Z;X=null,Z=null,Q(),G(()=>Te(i,r,t.dataset.id,n),[`items`])};let $=e=>{if(!S.isConnected){window.removeEventListener(`keydown`,$);return}if(e.key!==`Escape`)return;let t=S.querySelector(`details.sub-pdf[open]`);if(t)t.open=!1,t.querySelector(`summary`)?.focus();else{if(C.modalItemId)K();else if(C.addingPointTo)C.addingPointTo=null;else return;W()}};window.addEventListener(`keydown`,$);try{let e=await o();if(!e){y.textContent=`Prima crea l’anno accademico dalla Home.`;return}let t=await ee(e.id);if(C.semesterId=t.id,await N(),await Promise.all([M([`items`,`annotations`,`points`]),...[`reviews`,`exams`,`files`,`notes`].map(e=>M([e]).catch(()=>null))]),y.textContent=`${t.name} · Anno accademico ${e.label}`,v.querySelector(`#prog-tools`).hidden=!1,W({preserveScroll:!1}),g){let e=S.querySelector(`#prog-card-${g}`);e&&(e.scrollIntoView({behavior:`smooth`,block:`start`}),e.classList.add(`prog-card-focus`),setTimeout(()=>e.classList.remove(`prog-card-focus`),1600))}}catch(e){y.textContent=`Errore: `+e.message}}export{we as renderProgram};