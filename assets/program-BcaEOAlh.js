import{$ as e,A as t,At as n,B as r,Bt as i,En as a,It as o,J as s,L as c,Nn as l,R as u,Rn as d,S as f,St as ee,Y as te,_t as ne,d as re,dt as ie,gt as ae,ot as oe,ut as se,v as ce,vt as le,y as ue,yt as de}from"./index-f9FE3Rh0.js";import{a as p,l as m,n as h,o as g,r as fe,s as _,t as v}from"./calculations-BiiBCiSM.js";import{n as pe,t as me}from"./points-DH3goV85.js";import{i as he}from"./exams-qZTXNSzg.js";import{n as y}from"./obsidian-DHUaQ9iF.js";import{t as b}from"./confirm-guJeu356.js";function x(e){return v.map(t=>`<option value="${t.id}" ${t.id===e?`selected`:``}>${t.label}</option>`).join(``)}function S(e){return v.find(t=>t.id===e)?.label||``}function C(e){return h.map(t=>`<option value="${t.id}" ${t.id===e?`selected`:``}>${t.label}</option>`).join(``)}function w(e){return e.children?.length?e.children.flatMap(w):[e]}function T(e){let t=Math.max(0,Math.min(100,e??0)),n=_(t);return`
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
  `}var E=e=>`sm-open-${e}`;function ge(e){try{return new Set(JSON.parse(localStorage.getItem(E(e))||`[]`))}catch{return new Set}}function D(e,t){try{localStorage.setItem(E(e),JSON.stringify([...t]))}catch{}}function O(e){let t=e.find(e=>e.kind===`general`)||null;return{personalNote:t,extraNotes:e.filter(e=>e!==t)}}var k={deepen:`Da approfondire`,lesson:`Lezione`,general:`Nota`};function A(e,t,n){let r=n.addingPointTo===e.id;return!t.length&&!r?``:`
    <ul class="sub-points">
      ${t.map(e=>`
        <li class="${e.is_known?`known`:``}">
          <label title="Spunta quando la sai">
            <input type="checkbox" data-point-known="${e.id}" ${e.is_known?`checked`:``} />
            <span>${d(e.text)}</span>
          </label>
        </li>`).join(``)}
      ${r?`<li>
              <form class="sub-point-add" data-add-point-form="${e.id}">
                <input type="text" name="text" placeholder="Es. Definizione di massimo" aria-label="Nuova voce dell’elenco" required />
                <button type="submit" class="ghost">Aggiungi</button>
                <button type="button" class="ghost" data-add-point-close>Fine</button>
              </form>
            </li>`:``}
    </ul>
  `}var j=e=>/^https:\/\//i.test(String(e)),M=e=>(e||[]).filter(e=>j(e.url)||!e.url&&e.vault_path).map(e=>({...e,href:e.url||y(e.vault_path),external:!!e.url})),N=e=>e.external?` target="_blank" rel="noopener noreferrer"`:``;function P(e){return e.map(e=>`<li><a href="${d(e.href)}"${N(e)}>${d(e.title)}</a></li>`).join(``)}function F({icon:e,cls:t,what:n,n:r,links:i}){if(!i.length)return``;if(i.length===1){let r=i[0];return`<a class="sub-pdf-direct ${t}" href="${d(r.href)}"${N(r)} title="Apri ${n}: ${d(r.title)}" aria-label="Apri ${n} ${d(r.title)}">${e}</a>`}return`
    <details class="sub-pdf ${t}">
      <summary title="${i.length} link: ${n}" aria-label="${n} di ${d(r.title)} (${i.length})">${e}<small>${i.length}</small></summary>
      <ul class="sub-pdf-list">${i.map(e=>`<li><a href="${d(e.href)}"${N(e)}>${d(e.title)}</a></li>`).join(``)}</ul>
    </details>`}function I(e,t){let n=M(t);return F({icon:`📄`,cls:`is-pdf`,what:n.some(e=>e.external)?`il PDF`:`il PDF in Obsidian`,n:e,links:n})}function L(e,t){let n=new Set,r=[],i=(e,t)=>{t&&!n.has(t)&&(n.add(t),r.push({title:e,href:y(t)}))};i(z(e.obsidian_path),e.obsidian_path);for(let e of t||[])e.kind===`nota`&&i(e.title,e.vault_path);return F({icon:`◆`,cls:`is-obsidian`,what:`la nota in Obsidian`,n:e,links:r})}function R(e,t){return F({icon:`🗒`,cls:`is-cheatsheet`,what:`il cheatsheet in Obsidian`,n:e,links:(t||[]).filter(e=>e.kind===`cheatsheet`).map(e=>({title:e.title,href:y(e.vault_path)}))})}var z=e=>String(e||``).split(`/`).pop().replace(/\.(md|pdf)$/i,``),B=[{id:`teoria`,label:`Domande di teoria e quesiti`},{id:`esercizi`,label:`Esercizi`},{id:`esami`,label:`Esami`},{id:`guide`,label:`Formulari e guide`},{id:null,label:`Lezioni e altro`}];function V(e){if(!e.length)return``;let t=new Map;for(let n of e){let e=n.group_label||`Note`;t.has(e)||t.set(e,[]),t.get(e).push(n)}return`
    <section class="prog-study-notes">
      <h4>◆ Note di studio <span class="muted">(si aprono in Obsidian)</span></h4>
      ${[...t].map(([e,t])=>`
        <h5>${d(e)}</h5>
        <ul class="sub-pdf-list">${t.map(e=>`<li><a href="${d(y(e.vault_path))}">${d(e.title)}</a></li>`).join(``)}</ul>`).join(``)}
    </section>`}function H(e,t){if(e=M(e),t||=[],!e.length&&!t.length)return``;let n=new Set(B.map(e=>e.id).filter(Boolean)),r=B.map(t=>({...t,files:e.filter(e=>t.id?e.category===t.id:!n.has(e.category))})).filter(e=>e.files.length);return`
    <details class="prog-material">
      <summary>📄 Materiale d'esame <span class="muted">${e.length+t.length}</span></summary>
      <div class="prog-material-groups">
        ${r.map(e=>`
          <section>
            <h4>${d(e.label)}</h4>
            <ul class="sub-pdf-list">${P(e.files)}</ul>
          </section>`).join(``)}
      </div>
      ${V(t)}
    </details>`}function U(e,t,n=0){if(t.visible&&!t.visible.has(e.id))return``;let r=e.children.length>0,i=r?g(e):p(e),a=t.pointsByItem.get(e.id)||[],{personalNote:o,extraNotes:s}=O(t.annotationsByItem.get(e.id)||[]),c=a.length>0||!!o||s.length>0,l=!t.visible&&t.addingPointTo!==e.id&&!t.open.has(e.id),u=a.filter(e=>e.is_known).length,f=a.length?u?`${u}/${a.length}`:a.length:`+`;return`
    <li class="${l?`collapsed`:``}">
      <div class="node-row${n?` is-sub`:``}" ${t.isEditing?`draggable="true"`:``} data-id="${e.id}">
        ${t.isEditing?`<span class="grip" title="Trascina per spostare">⠿</span>`:``}
        ${r||c?`<button type="button" class="ghost toggle" data-toggle="${e.id}" aria-expanded="${!l}" aria-label="${l?`Apri`:`Chiudi`} ${d(e.title)}">▾</button>`:`<span class="toggle-spacer"></span>`}
        <button type="button" class="node-title" data-open-item="${e.id}">
          ${d(e.title)}${e.kind===`topic`?``:` <small>${d(S(e.kind))}</small>`}
          ${r?`<span class="node-summary">${d(e.children.map(e=>e.title).join(` · `))}</span>`:``}
        </button>
        <div class="sub-row-right">
          ${L(e,t.notesByItem?.get(e.id))}
          ${I(e,t.filesByItem?.get(e.id))}
          ${R(e,t.notesByItem?.get(e.id))}
          ${t.isEditing?`<button type="button" class="sub-count${a.length?` has-points`:``}" data-add-point="${e.id}" title="${a.length?`${a.length} voci nell’elenco, ${u} già sapute. Aggiungine un’altra`:`Crea un elenco (es. le definizioni)`}" aria-label="Aggiungi voce all’elenco di ${d(e.title)}">☰ ${f}</button>`:a.length?`<span class="sub-count has-points" title="${a.length} voci nell’elenco, ${u} già sapute. Per aggiungerne usa Modifica">☰ ${f}</span>`:``}
          ${r?T(i):`${e.completion_pct==null?``:`<span class="sub-pct" title="Percentuale impostata a mano o dal voto di una sessione">${i}%</span>`}
                <select class="sub-status-select" data-status="${e.id}" style="--sc:${_(i)}" aria-label="Stato di ${d(e.title)}">${C(e.status)}</select>`}
          ${t.isEditing?`<button type="button" class="ghost sub-row-btn" data-add="${e.id}" title="Aggiungi sotto-argomento">+</button>
                 <button type="button" class="ghost sub-row-btn" data-del="${e.id}" title="Elimina">✕</button>`:``}
        </div>
      </div>
      <div class="sub-details">
        ${o?`<button type="button" class="sub-note" data-open-item="${e.id}" title="Modifica la nota">${d(o.content.trim())}</button>`:``}
        ${A(e,a,t)}
        ${s.map(e=>`<a class="sub-note${e.is_resolved?` done`:``}" href="#annotazioni" title="Apri le annotazioni"><span class="badge">${k[e.kind]}</span> ${d(e.content)}</a>`).join(``)}
      </div>
      ${r?`<ul class="tree">${e.children.map(e=>U(e,t,n+1)).join(``)}</ul>`:``}
    </li>`}function _e({subject:e,roots:t,showAddRoot:n,ctx:r}){let i=t.map(e=>U(e,r)).join(``);return`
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
                          <input type="text" name="text" value="${d(e.text)}" required aria-label="Modifica voce" />
                          <button type="submit" class="day-mini-btn">Salva</button>
                          <button type="button" class="ghost day-mini-btn" data-cancel-edit>Annulla</button>
                        </form>
                      </li>`:`<li class="sub-check-item${e.is_known?` known`:``}">
                        <label title="Spunta quando la sai">
                          <input type="checkbox" data-point-known="${e.id}" ${e.is_known?`checked`:``} />
                          <span>${d(e.text)}</span>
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
      <textarea id="sub-personal-note-input" name="content" rows="3" placeholder="Scrivi qui le tue note per questo argomento…">${d(t?.content||``)}</textarea>
      <div class="row"><button type="submit">Salva nota</button></div>
    </form>
    ${n.length?`<div class="sub-list-box">
            <span class="sub-field-lbl">Annotazioni collegate</span>
            <ul class="sub-checklist">
              ${n.map(e=>`
                <li class="sub-check-item${e.is_resolved?` known`:``}">
                  <span class="sub-extra-text"><span class="badge">${k[e.kind]}</span> ${d(e.content)}</span>
                  ${e.kind===`deepen`?`<button type="button" class="ghost day-mini-btn" data-resolve="${e.id}" data-resolved="${e.is_resolved?`1`:``}">${e.is_resolved?`Risolto ✓`:`Risolvi`}</button>`:``}
                </li>`).join(``)}
            </ul>
            <a href="#annotazioni" class="home-ov-link">Modificale nelle Annotazioni ›</a>
          </div>`:``}
  `}function K(e,t,n){let r=e.children.length>0,i=h.find(t=>t.id===e.status)?.pct??0;return`
    <form id="sub-rename-form" class="row" data-rename="${e.id}">
      <input type="text" name="title" value="${d(e.title)}" placeholder="Titolo argomento" aria-label="Titolo" required />
      <select name="kind" aria-label="Tipo">${x(e.kind)}</select>
      <button type="submit">Salva</button>
    </form>

    ${r?`<div class="sub-list-box">
            <span class="sub-field-lbl">Segna tutti i sotto-argomenti come (ora ${n}%)</span>
            <div class="sub-quick-pills">
              ${h.map(t=>`<button type="button" class="ghost sub-qpill" data-bulk-status="${e.id}" data-val="${t.id}" style="--qc:${_(t.pct)}">${d(t.label)}</button>`).join(``)}
            </div>
          </div>`:`<div class="sub-status-grid">
            <label class="sub-field-col">
              <span class="sub-field-lbl">Stato</span>
              <select data-status="${e.id}" aria-label="Stato">${C(e.status)}</select>
            </label>
            <label class="sub-field-col">
              <span class="sub-field-lbl">Percentuale manuale (%)</span>
              <input class="pct-input" type="number" min="0" max="100" step="5"
                     data-pct="${e.id}" value="${e.completion_pct??``}" placeholder="Auto (${i}%)"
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
  `}var q=[{id:`notes`,label:`Elenco e note`},{id:`settings`,label:`Modifica e stato`}];function ve({node:e,subject:t,modalTab:n,editingId:r,ctx:i}){if(!e||!t)return``;let a=e.children.length?g(e):p(e),{personalNote:o,extraNotes:s}=O(i.annotationsByItem.get(e.id)||[]),c=n===`settings`?K(e,t,a):W(e,i.pointsByItem.get(e.id)||[],r)+G(e,o,s);return`
    <div class="sub-modal-backdrop" data-modal-backdrop>
      <div class="sub-modal card" role="dialog" aria-modal="true" aria-labelledby="sub-modal-title" tabindex="-1" style="--subj:${d(t.color)};border-color:${d(t.color)}">
        <div class="sub-modal-head">
          <div class="sub-modal-title-wrap">
            <h2 id="sub-modal-title">${d(e.title)}</h2>
            <span class="badge">${d(S(e.kind))}</span>
            <span class="badge" style="border-color:${d(t.color)}">${d(t.name)}</span>
          </div>
          <div class="sub-modal-head-right">
            ${T(a)}
            <button type="button" class="ghost sub-row-btn" data-modal-close aria-label="Chiudi">✕</button>
          </div>
        </div>
        <div class="sub-tabs">
          ${q.map(e=>`<button type="button" class="ghost sub-tab${n===e.id?` active`:``}" data-tab="${e.id}" aria-pressed="${n===e.id}">${e.label}</button>`).join(``)}
        </div>
        ${i.error?`<p class="tt-err" role="alert">${d(i.error)}</p>`:``}
        <div class="sub-modal-body stack">${c}</div>
      </div>
    </div>
  `}var ye=[`#4f8cff`,`#e0a0dc`,`#f4c6aa`,`#7fd6a0`,`#f2d35c`,`#ff7b7b`,`#5fd0d0`,`#a98bff`],J=`sm-prog-collapsed`,be=[{id:`all`,label:`Tutto`},{id:`todo`,label:`Da finire`}];function xe(){try{return new Set(JSON.parse(localStorage.getItem(J)||`[]`))}catch{return new Set}}function Y(e){try{localStorage.setItem(J,JSON.stringify([...e]))}catch{}}async function Se(h,g=null){h.innerHTML=`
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
  `;let v=h.querySelector(`.prog-page`),y=v.querySelector(`#prog-status`),S=v.querySelector(`#prog-body`),C={semesterId:null,focusSubjectId:g,showAddSubject:!1,manageSubjects:!1,collapsedSubjects:xe(),openNodesBySubject:new Map,editingSubjects:new Set,addingRootSubjects:new Set,filter:`all`,search:``,addingPointTo:null,modalSubjectId:null,modalItemId:null,modalTab:`notes`,editingId:null,error:``,subjects:[],items:[],reviews:[],exams:[],annotations:[],points:[],files:[],notes:[],rootsBySubject:new Map,byIdBySubject:new Map};g&&C.collapsedSubjects.has(g)&&(C.collapsedSubjects.delete(g),Y(C.collapsedSubjects));let T=e=>(C.openNodesBySubject.has(e)||C.openNodesBySubject.set(e,ge(e)),C.openNodesBySubject.get(e)),E=(e,t)=>D(e,T(e).add(t)),O=e=>[...C.byIdBySubject.get(e).values()].filter(e=>e.children.length),k=e=>O(e).every(t=>T(e).has(t.id)),A=()=>C.subjects.map(e=>e.id),j={items:()=>ie(A()),annotations:()=>oe(A()),points:()=>le(A()),files:()=>ae(A()),notes:()=>ne(A()),reviews:de,exams:se};async function M(e){await Promise.all(e.map(async e=>{C[e]=await j[e]()})),e.includes(`items`)&&P()}async function N(){let t=await ee(C.semesterId);if(C.focusSubjectId&&!t.some(e=>e.id===C.focusSubjectId)){let n=await e(C.focusSubjectId).catch(()=>null);n&&(t=[...t,n])}C.subjects=t}function P(){C.rootsBySubject=new Map,C.byIdBySubject=new Map;for(let e of C.subjects){let t=fe(C.items.filter(t=>t.subject_id===e.id)),n=new Map,r=e=>e.forEach(e=>{n.set(e.id,e),r(e.children)});r(t),C.rootsBySubject.set(e.id,t),C.byIdBySubject.set(e.id,n)}C.modalItemId&&!F(C.modalItemId)&&q()}let F=e=>{for(let t of C.byIdBySubject.values())if(t.has(e))return t.get(e);return null};function I(){let e=l(),t=new Map;for(let e of C.annotations)e.program_item_id&&(t.has(e.program_item_id)||t.set(e.program_item_id,[]),t.get(e.program_item_id).push(e));let n=me(C.points),r=new Map;for(let{status:t,due_date:n,program_items:i}of C.reviews)t===`pending`&&n===e&&r.set(i.subject_id,(r.get(i.subject_id)||0)+1);let i=new Map,a=new Map;for(let e of C.files){let t=e.program_item_id?i:a,n=e.program_item_id||e.subject_id;t.has(n)||t.set(n,[]),t.get(n).push(e)}let o=new Map,s=new Map;for(let e of C.notes){let t=e.program_item_id?o:s,n=e.program_item_id||e.subject_id;t.has(n)||t.set(n,[]),t.get(n).push(e)}return{filesByItem:i,materialBySubject:a,notesByItem:o,studyNotesBySubject:s,today:e,annotationsByItem:t,pointsByItem:n,examDates:he(C.exams,e),dueBySubject:r}}let L=null;function R(e){let t=C.search.trim().toLowerCase();if(C.filter===`all`&&!t)return null;let n=e=>C.filter!==`todo`||!e.children.length&&p(e)<100,r=e=>!t||e.title.toLowerCase().includes(t)||(L.pointsByItem.get(e.id)||[]).some(e=>e.text.toLowerCase().includes(t))||(L.filesByItem.get(e.id)||[]).some(e=>e.title.toLowerCase().includes(t))||(L.notesByItem.get(e.id)||[]).some(e=>e.title.toLowerCase().includes(t)),i=new Set,a=(e,o,s)=>{let c=n(e)||o&&C.filter!==`todo`,l=r(e)||s&&!!t,u=e.children.map(e=>a(e,c,l)).some(Boolean),d=c&&l||u;return d&&i.add(e.id),d};return e.forEach(e=>a(e,!1,!1)),i}function z(){let e=C.subjects.flatMap(e=>C.rootsBySubject.get(e.id).flatMap(w)),t=C.subjects.map(e=>m(C.rootsBySubject.get(e.id))).filter(e=>e!=null),n=t.length?Math.round(t.reduce((e,t)=>e+t,0)/t.length):0,r={todo:e.filter(e=>p(e)<100).length},i=C.subjects.reduce((e,t)=>e+(L.dueBySubject.get(t.id)||0),0),a=C.points.filter(e=>F(e.item_id)),o=v.querySelector(`#prog-stats`);o.hidden=!C.subjects.length,o.innerHTML=`
      <span><strong>${n}%</strong> avanzamento medio</span>
      <span><strong>${e.length-r.todo}/${e.length}</strong> argomenti completati</span>
      <span><strong>${i}</strong> da ripassare oggi</span>
      <span><strong>${a.filter(e=>e.is_known).length}/${a.length}</strong> voci che sai già</span>
    `,v.querySelector(`#prog-filters`).innerHTML=be.map(e=>`<button type="button" class="td-chip${e.id===C.filter?` active`:``}" data-filter="${e.id}" aria-pressed="${e.id===C.filter}">${e.label}${e.id===`all`?``:` <b>${r[e.id]}</b>`}</button>`).join(``);let s=v.querySelector(`#prog-manage-toggle`);s.textContent=C.manageSubjects?`Fine`:`Gestisci`,s.classList.toggle(`active`,C.manageSubjects),v.querySelector(`#prog-add-toggle`).classList.toggle(`active`,C.showAddSubject);let c=v.querySelector(`#prog-toggle-all`);c.hidden=!C.subjects.length,c.textContent=B()?`Comprimi tutto`:`Espandi tutto`}let B=()=>C.subjects.every(e=>!C.collapsedSubjects.has(e.id));function V(){return`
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
            ${ye.map((e,t)=>`
              <label class="swatch" style="background:${e}">
                <input type="radio" name="color" value="${e}" ${t===0?`checked`:``} />
              </label>`).join(``)}
          </div>
          <button type="submit">Aggiungi materia</button>
        </form>
      </section>
    `}function H(e){let t=C.rootsBySubject.get(e.id)||[],n=R(t),r=!!n||!C.collapsedSubjects.has(e.id),i=C.editingSubjects.has(e.id),o=C.addingRootSubjects.has(e.id),s=m(t),c=L.dueBySubject.get(e.id),l=L.examDates.get(e.id),u=l?a(L.today,l):null,f=[e.cfu&&`${e.cfu} CFU`,l&&(u===0?`esame oggi`:u===1?`esame domani`:`esame tra ${u} g`)].filter(Boolean);return`
      <article
        class="card prog-card${r?` is-open`:``}${i?` is-editing`:``}"
        id="prog-card-${e.id}"
        data-subject-card="${e.id}"
        style="--subj:${d(e.color)}; border-color: color-mix(in srgb, ${d(e.color)} 55%, var(--border))"
      >
        <div class="prog-card-head">
          <div class="prog-card-head-top">
            <button type="button" class="prog-card-toggle" data-subj-toggle="${e.id}" aria-expanded="${r}">
              <span class="prog-chevron" aria-hidden="true">▾</span>
              <span class="dot" style="background:${d(e.color)}"></span>
              <span class="prog-card-title">${d(e.name)}</span>
            </button>
            <span class="pct" style="color:${s==null?`var(--muted)`:_(s)}">${s==null?`—`:s+`%`}</span>
          </div>
          <div class="prog-card-sub">
            <span class="muted">${d(f.join(` · `))}</span>
            ${c?`<a href="#ripassi" class="badge">${c} da ripassare oggi</a>`:``}
            <div class="prog-card-actions">
              ${/^https?:\/\//i.test(e.drive_url||``)?`<a href="${d(e.drive_url)}" class="prog-drive-link" target="_blank" rel="noopener noreferrer">Drive</a>`:``}
              ${r&&!n&&O(e.id).length?`<button type="button" class="ghost sub-top-btn" data-subj-groups="${e.id}" title="Apri o chiudi tutte le lezioni">${k(e.id)?`Comprimi`:`Espandi`}</button>`:``}
              <button type="button" class="ghost sub-top-btn${o?` active`:``}" data-subj-add-root="${e.id}">+ Argomento</button>
              <button type="button" class="ghost sub-top-btn${i?` active`:``}" data-subj-edit="${e.id}" title="Riordina, aggiungi ed elimina">${i?`Fine`:`Modifica`}</button>
              ${C.manageSubjects?`<button type="button" class="ghost sub-row-btn sub-danger-btn" data-del-subject="${e.id}" aria-label="Elimina materia" title="Elimina materia">✕</button>`:``}
            </div>
          </div>
          <div class="bar"><span style="width:${s??0}%; background:${_(s??0)}"></span></div>
        </div>
        ${r?`<div class="prog-card-body">${_e({subject:e,roots:t,showAddRoot:o,ctx:{...L,visible:n,isEditing:i,open:T(e.id),addingPointTo:C.addingPointTo}})}</div>`:``}
      </article>
    `}let U=null;function W({preserveScroll:e=!0}={}){if(!S.isConnected)return;let t=window.scrollY,n=S.querySelector(`.sub-modal`),r=n?.scrollTop||0,i=S.querySelector(`#sub-personal-note-input`),a=i&&i.value!==i.defaultValue?{item:i.form.dataset.noteItem,text:i.value}:null;L=I(),z();let o=C.subjects.find(e=>e.id===C.modalSubjectId);if(S.innerHTML=`
      ${C.showAddSubject?V():``}
      ${C.error?`<p class="tt-err" role="alert">${d(C.error)}</p>`:``}
      ${C.subjects.length?`<div class="prog-grid">${C.subjects.map(H).join(``)}</div>`:`<section class="card"><p class="muted">Nessuna materia. Premi <strong>+ Materia</strong> in alto per aggiungere la prima.</p></section>`}
      ${ve({node:C.modalItemId?F(C.modalItemId):null,subject:o,modalTab:C.modalTab,editingId:C.editingId,ctx:{...L,error:C.error}})}
    `,a&&a.item===C.modalItemId){let e=S.querySelector(`#sub-personal-note-input`);e&&(e.value=a.text)}let s=S.querySelector(`.sub-modal`);s&&(s.scrollTop=r),e&&window.scrollTo(0,t),s&&!n?(U=C.modalItemId,s.focus({preventScroll:!0})):!s&&n&&U&&(S.querySelector(`[data-open-item="${U}"]`)?.focus({preventScroll:!0}),U=null)}let G=async(e,t)=>{C.error=``;try{await e(),await M(t)}catch(e){C.error=`Errore: `+e.message}return W(),!C.error};function K(e,t){C.modalSubjectId=F(e)?.subject_id||null,C.modalItemId=e,C.modalTab=t,C.editingId=null,C.error=``,W()}function q(){C.modalItemId=null,C.modalSubjectId=null,C.editingId=null}let J=(e,t)=>t?C.byIdBySubject.get(e)?.get(t)?.children||[]:C.rootsBySubject.get(e)||[],Se=(e,t,n)=>{let r=C.byIdBySubject.get(e);if(!r)return!1;for(let e=r.get(t);e;e=r.get(e.parent_id))if(e.id===n)return!0;return!1};async function Ce(e,t,n,r){let i=C.byIdBySubject.get(e),a=i?.get(t),s=i?.get(n);if(!a||!s)return;let c=r===`inside`?n:s.parent_id??null;c&&E(e,c);let l=J(e,c).filter(e=>e.id!==t),u=l.length;r!==`inside`&&(u=l.findIndex(e=>e.id===n)+ +(r===`after`)),l.splice(u,0,a),await Promise.all(l.map((e,n)=>e.id===t?o(e.id,{parent_id:c,position:n}):e.position===n?null:o(e.id,{position:n})))}async function we(e){await c(e.id)}async function Te(e){await r(e),C.collapsedSubjects.delete(e),C.editingSubjects.delete(e),C.addingRootSubjects.delete(e),Y(C.collapsedSubjects),await N()}async function Ee(e,t){await o(e,{status:t,completion_pct:null})}v.querySelector(`#prog-search`).oninput=e=>{C.search=e.target.value,W()},v.querySelector(`#prog-filters`).onclick=e=>{let t=e.target.closest(`[data-filter]`);t&&(C.filter=t.dataset.filter,W())},v.querySelector(`#prog-add-toggle`).onclick=()=>{C.showAddSubject=!C.showAddSubject,W(),C.showAddSubject&&S.querySelector(`#subject-form input[name="name"]`)?.focus()},v.querySelector(`#prog-manage-toggle`).onclick=()=>{C.manageSubjects=!C.manageSubjects,W()},v.querySelector(`#prog-toggle-all`).onclick=()=>{B()?C.subjects.forEach(e=>C.collapsedSubjects.add(e.id)):C.collapsedSubjects.clear(),Y(C.collapsedSubjects),W()};async function De(e,t,n){let r=pe(t);r.length&&await G(()=>ue(e,r),[`points`])&&S.querySelector(n)?.focus({preventScroll:!0})}S.onsubmit=e=>{e.preventDefault();let r=e.target,a=r.querySelector(`[type="submit"]`),s=()=>{a&&(a.disabled=!0)};if(r.id===`subject-form`)return s(),G(async()=>{let e=await f(C.semesterId,{name:r.name.value.trim(),color:r.color.value,cfu:r.cfu.value?Number(r.cfu.value):null,drive_url:r.drive_url.value.trim()||null});e?.id&&(C.collapsedSubjects.delete(e.id),Y(C.collapsedSubjects)),C.showAddSubject=!1,await N()},[`items`]);if(r.id===`sub-personal-note-form`){let{noteItem:e,noteId:i}=r.dataset,a=r.elements.content.value.trim();return s(),G(async()=>{a?i?await n(i,{content:a}):await re({note_date:l(),subject_id:F(e).subject_id,program_item_id:e,kind:`general`,content:a}):i&&await t(i),r.elements.content.defaultValue=r.elements.content.value},[`annotations`])}if(r.dataset.addPointForm)return s(),De(r.dataset.addPointForm,r.elements.text.value,`[data-add-point-form] input`);if(r.id===`sub-points-form`)return s(),De(r.dataset.item,r.elements.text.value,`#sub-points-form textarea`);if(r.dataset.editPointForm){let e=r.elements.text.value.trim();return e?G(async()=>{await i(r.dataset.editPointForm,{text:e}),C.editingId=null},[`points`]):void 0}if(r.id===`sub-rename-form`){let e=r.elements.title.value.trim();return e?G(()=>o(r.dataset.rename,{title:e,kind:r.elements.kind.value}),[`items`]):void 0}if(r.dataset.parent!==void 0){let e=r.dataset.parent||null,t=r.dataset.subjectId,n=r.elements.title.value.trim();return n?(s(),e&&E(t,e),G(()=>ce(t,e,n,r.elements.kind.value,J(t,e).length),[`items`]).then(()=>{let n=e?`.sub-modal [data-parent="${e}"] input`:`[data-subject-card="${t}"] .prog-add-root input`;S.querySelector(n)?.focus({preventScroll:!0})})):void 0}};let Oe={subjToggle(e){C.collapsedSubjects.delete(e)||C.collapsedSubjects.add(e),Y(C.collapsedSubjects),W()},subjGroups(e){let t=T(e);k(e)?t.clear():O(e).forEach(e=>t.add(e.id)),D(e,t),W()},subjAddRoot(e){let t=C.collapsedSubjects.delete(e);t&&Y(C.collapsedSubjects),(t||!C.addingRootSubjects.delete(e))&&C.addingRootSubjects.add(e),W(),S.querySelector(`[data-subject-card="${e}"] .prog-add-root input`)?.focus()},subjEdit(e){let t=C.collapsedSubjects.delete(e);t&&Y(C.collapsedSubjects),(t||!C.editingSubjects.delete(e))&&C.editingSubjects.add(e),W()},async delSubject(e){await b(`Eliminare la materia? Verranno eliminati anche argomenti, elenchi e dati collegati.`)&&G(()=>Te(e),[`items`,`annotations`,`points`,`exams`,`reviews`])},toggle(e,t){let n=t.closest(`[data-subject-card]`).dataset.subjectCard,r=T(n),i=t.closest(`li`).classList.toggle(`collapsed`);t.setAttribute(`aria-expanded`,String(!i));let a=F(e)?.title||``;t.setAttribute(`aria-label`,`${i?`Apri`:`Chiudi`} ${a}`),i?r.delete(e):r.add(e),D(n,r);let o=S.querySelector(`[data-subj-groups="${n}"]`);o&&(o.textContent=k(n)?`Comprimi`:`Espandi`)},openItem(e){K(e,`notes`)},addPoint(e){C.addingPointTo=C.addingPointTo===e?null:e,W(),S.querySelector(`[data-add-point-form] input`)?.focus({preventScroll:!0})},addPointClose(){C.addingPointTo=null,W()},tab(e){C.modalTab=e,W()},edit(e){C.editingId=e,W(),S.querySelector(`[data-edit-point-form] input`)?.focus()},cancelEdit(){C.editingId=null,W()},delPoint(e){G(()=>u([e]),[`points`])},resolve(e,t){G(()=>n(e,{is_resolved:!t.dataset.resolved}),[`annotations`])},bulkStatus(e,t){let n=w(F(e));G(()=>Promise.all(n.map(e=>Ee(e.id,t.dataset.val))),[`items`])},async del(e){await b(`Eliminare questo argomento con i suoi sotto-argomenti e i loro elenchi?`)&&G(()=>we(F(e)),[`items`,`annotations`,`points`])},add(e,t){let n=t.closest(`li`);if(n.querySelector(`:scope > .inline-add`))return;let r=document.createElement(`form`);r.className=`row inline-add`,r.dataset.parent=e,r.dataset.subjectId=F(e).subject_id,r.innerHTML=`
        <input name="title" placeholder="Nuovo sotto-argomento" aria-label="Nuovo sotto-argomento" required />
        <select name="kind" aria-label="Tipo">${x(`topic`)}</select>
        <button type="submit">Aggiungi</button>
        <button type="button" class="ghost" data-cancel>Annulla</button>
      `,n.querySelector(`.node-row`).after(r),r.elements.title.focus()},cancel(e,t){t.closest(`form`).remove()}},ke=(e=null)=>S.querySelectorAll(`details.sub-pdf[open]`).forEach(t=>{t!==e&&(t.open=!1)});S.addEventListener(`toggle`,e=>{e.target.matches?.(`details.sub-pdf`)&&e.target.open&&ke(e.target)},!0),v.addEventListener(`click`,e=>{e.target.closest(`details.sub-pdf`)||ke()}),S.onclick=e=>{if(e.target.matches(`[data-modal-backdrop]`)||e.target.closest(`[data-modal-close]`)){q(),W();return}if(e.target.closest(`#prog-close-add`)){C.showAddSubject=!1,W();return}let t=e.target.closest(`button`),n=t&&Object.keys(Oe).find(e=>e in t.dataset);n&&Oe[n](t.dataset[n],t)},S.onchange=e=>{let t=e.target,{pointKnown:n,status:r,pct:a}=t.dataset;if(n)G(()=>i(n,{is_known:t.checked}),[`points`]);else if(r)G(()=>Ee(r,t.value),[`items`]);else if(a){let e=t.value.trim(),n=e===``?null:Math.min(100,Math.max(0,Math.round(Number(e))));G(()=>o(a,{completion_pct:n}),[`items`])}};let X=null,Z=null,Q=()=>S.querySelectorAll(`.drop-before, .drop-after, .drop-inside`).forEach(e=>e.classList.remove(`drop-before`,`drop-after`,`drop-inside`)),Ae=(e,t)=>{let n=t.getBoundingClientRect(),r=(e.clientY-n.top)/n.height;return r<.3?`before`:r>.7?`after`:`inside`};S.ondragstart=e=>{let t=e.target.closest?.(`.node-row`),n=t?.closest(`[data-subject-card]`)?.dataset.subjectCard;t&&n&&C.editingSubjects.has(n)&&(X=t.dataset.id,Z=n,e.dataTransfer.effectAllowed=`move`,e.dataTransfer.setData(`text/plain`,X),t.classList.add(`dragging`))},S.ondragend=()=>{X=null,Z=null,S.querySelectorAll(`.dragging`).forEach(e=>e.classList.remove(`dragging`)),Q()};let je=e=>{let t=e.target.closest?.(`.node-row`),n=t?.closest(`[data-subject-card]`)?.dataset.subjectCard;return t&&X&&n===Z&&!Se(n,t.dataset.id,X)?t:null};S.ondragover=e=>{let t=je(e);t&&(e.preventDefault(),Q(),t.classList.add(`drop-`+Ae(e,t)))},S.ondrop=e=>{let t=je(e);if(!t)return;e.preventDefault();let n=Ae(e,t),r=X,i=Z;X=null,Z=null,Q(),G(()=>Ce(i,r,t.dataset.id,n),[`items`])};let $=e=>{if(!S.isConnected){window.removeEventListener(`keydown`,$);return}if(e.key!==`Escape`)return;let t=S.querySelector(`details.sub-pdf[open]`);if(t)t.open=!1,t.querySelector(`summary`)?.focus();else{if(C.modalItemId)q();else if(C.addingPointTo)C.addingPointTo=null;else return;W()}};window.addEventListener(`keydown`,$);try{let e=await s();if(!e){y.textContent=`Prima crea l’anno accademico dalla Home.`;return}let t=await te(e.id);if(C.semesterId=t.id,await N(),await Promise.all([M([`items`,`annotations`,`points`]),...[`reviews`,`exams`,`files`,`notes`].map(e=>M([e]).catch(()=>null))]),y.textContent=`${t.name} · Anno accademico ${e.label}`,v.querySelector(`#prog-tools`).hidden=!1,W({preserveScroll:!1}),g){let e=S.querySelector(`#prog-card-${g}`);e&&(e.scrollIntoView({behavior:`smooth`,block:`start`}),e.classList.add(`prog-card-focus`),setTimeout(()=>e.classList.remove(`prog-card-focus`),1600))}}catch(e){y.textContent=`Errore: `+e.message}}export{Se as renderProgram};