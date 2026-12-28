import{$ as e,A as t,B as n,Ht as r,In as i,J as a,Jn as o,L as s,Mt as c,R as l,Rt as u,S as d,Un as f,Y as ee,_t as te,bt as ne,d as re,ft as ie,ot as ae,ut as oe,v as se,vt as ce,wt as le,y as ue,yt as de}from"./index-pyeVdbuK.js";import{a as p,l as m,n as h,o as g,r as fe,s as _,t as v}from"./calculations-BiiBCiSM.js";import{n as pe}from"./scene-CnOH7x2a.js";import{n as me,t as he}from"./points-DH3goV85.js";import{i as ge}from"./exams-BfZbsmN8.js";import{n as y}from"./obsidian-CnmXyIRf.js";import{t as b}from"./confirm-BNlPbDA6.js";function x(e){return v.map(t=>`<option value="${t.id}" ${t.id===e?`selected`:``}>${t.label}</option>`).join(``)}function S(e){return v.find(t=>t.id===e)?.label||``}function C(e){return h.map(t=>`<option value="${t.id}" ${t.id===e?`selected`:``}>${t.label}</option>`).join(``)}function w(e){return e.children?.length?e.children.flatMap(w):[e]}function T(e){let t=Math.max(0,Math.min(100,e??0)),n=_(t);return`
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
  `}var E=e=>`sm-open-${e}`;function _e(e){try{return new Set(JSON.parse(localStorage.getItem(E(e))||`[]`))}catch{return new Set}}function D(e,t){try{localStorage.setItem(E(e),JSON.stringify([...t]))}catch{}}function O(e){let t=e.find(e=>e.kind===`general`)||null;return{personalNote:t,extraNotes:e.filter(e=>e!==t)}}var k={deepen:`Da approfondire`,lesson:`Lezione`,general:`Nota`};function A(e,t,n){let r=n.addingPointTo===e.id;return!t.length&&!r?``:`
    <ul class="sub-points">
      ${t.map(e=>`
        <li class="${e.is_known?`known`:``}">
          <label title="Spunta quando la sai">
            <input type="checkbox" data-point-known="${e.id}" ${e.is_known?`checked`:``} />
            <span>${o(e.text)}</span>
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
  `}var j=e=>/^https:\/\//i.test(String(e)),M=e=>(e||[]).filter(e=>j(e.url)||!e.url&&e.vault_path).map(e=>({...e,href:e.url||y(e.vault_path),external:!!e.url})),N=e=>e.external?` target="_blank" rel="noopener noreferrer"`:``;function P(e){return e.map(e=>`<li><a href="${o(e.href)}"${N(e)}>${o(e.title)}</a></li>`).join(``)}function F({icon:e,cls:t,what:n,n:r,links:i}){if(!i.length)return``;if(i.length===1){let r=i[0];return`<a class="sub-pdf-direct ${t}" href="${o(r.href)}"${N(r)} title="Apri ${n}: ${o(r.title)}" aria-label="Apri ${n} ${o(r.title)}">${e}</a>`}return`
    <details class="sub-pdf ${t}">
      <summary title="${i.length} link: ${n}" aria-label="${n} di ${o(r.title)} (${i.length})">${e}<small>${i.length}</small></summary>
      <ul class="sub-pdf-list">${i.map(e=>`<li><a href="${o(e.href)}"${N(e)}>${o(e.title)}</a></li>`).join(``)}</ul>
    </details>`}function I(e,t){let n=M(t);return F({icon:`📄`,cls:`is-pdf`,what:n.some(e=>e.external)?`il PDF`:`il PDF in Obsidian`,n:e,links:n})}function L(e,t){let n=new Set,r=[],i=(e,t)=>{t&&!n.has(t)&&(n.add(t),r.push({title:e,href:y(t)}))};i(z(e.obsidian_path),e.obsidian_path);for(let e of t||[])e.kind===`nota`&&i(e.title,e.vault_path);return F({icon:`◆`,cls:`is-obsidian`,what:`la nota in Obsidian`,n:e,links:r})}function R(e,t){return F({icon:`🗒`,cls:`is-cheatsheet`,what:`il cheatsheet in Obsidian`,n:e,links:(t||[]).filter(e=>e.kind===`cheatsheet`).map(e=>({title:e.title,href:y(e.vault_path)}))})}var z=e=>String(e||``).split(`/`).pop().replace(/\.(md|pdf)$/i,``),B=[{id:`teoria`,label:`Domande di teoria e quesiti`},{id:`esercizi`,label:`Esercizi`},{id:`esami`,label:`Esami`},{id:`guide`,label:`Formulari e guide`},{id:null,label:`Lezioni e altro`}];function V(e){if(!e.length)return``;let t=new Map;for(let n of e){let e=n.group_label||`Note`;t.has(e)||t.set(e,[]),t.get(e).push(n)}return`
    <section class="prog-study-notes">
      <h4>◆ Note di studio <span class="muted">(si aprono in Obsidian)</span></h4>
      ${[...t].map(([e,t])=>`
        <h5>${o(e)}</h5>
        <ul class="sub-pdf-list">${t.map(e=>`<li><a href="${o(y(e.vault_path))}">${o(e.title)}</a></li>`).join(``)}</ul>`).join(``)}
    </section>`}function H(e,t){if(e=M(e),t||=[],!e.length&&!t.length)return``;let n=new Set(B.map(e=>e.id).filter(Boolean)),r=B.map(t=>({...t,files:e.filter(e=>t.id?e.category===t.id:!n.has(e.category))})).filter(e=>e.files.length);return`
    <details class="prog-material">
      <summary>📄 Materiale d'esame <span class="muted">${e.length+t.length}</span></summary>
      <div class="prog-material-groups">
        ${r.map(e=>`
          <section>
            <h4>${o(e.label)}</h4>
            <ul class="sub-pdf-list">${P(e.files)}</ul>
          </section>`).join(``)}
      </div>
      ${V(t)}
    </details>`}function U(e,t,n=0){if(t.visible&&!t.visible.has(e.id))return``;let r=e.children.length>0,i=r?g(e):p(e),a=t.pointsByItem.get(e.id)||[],{personalNote:s,extraNotes:c}=O(t.annotationsByItem.get(e.id)||[]),l=a.length>0||!!s||c.length>0,u=!t.visible&&t.addingPointTo!==e.id&&!t.open.has(e.id),d=a.filter(e=>e.is_known).length,f=a.length?d?`${d}/${a.length}`:a.length:`+`;return`
    <li class="${u?`collapsed`:``}">
      <div class="node-row${n?` is-sub`:``}" ${t.isEditing?`draggable="true"`:``} data-id="${e.id}">
        ${t.isEditing?`<span class="grip" title="Trascina per spostare">⠿</span>`:``}
        ${r||l?`<button type="button" class="ghost toggle" data-toggle="${e.id}" aria-expanded="${!u}" aria-label="${u?`Apri`:`Chiudi`} ${o(e.title)}">▾</button>`:`<span class="toggle-spacer"></span>`}
        <button type="button" class="node-title" data-open-item="${e.id}">
          ${o(e.title)}${e.kind===`topic`?``:` <small>${o(S(e.kind))}</small>`}
          ${r?`<span class="node-summary">${o(e.children.map(e=>e.title).join(` · `))}</span>`:``}
        </button>
        <div class="sub-row-right">
          ${L(e,t.notesByItem?.get(e.id))}
          ${I(e,t.filesByItem?.get(e.id))}
          ${R(e,t.notesByItem?.get(e.id))}
          ${t.isEditing?`<button type="button" class="sub-count${a.length?` has-points`:``}" data-add-point="${e.id}" title="${a.length?`${a.length} voci nell’elenco, ${d} già sapute. Aggiungine un’altra`:`Crea un elenco (es. le definizioni)`}" aria-label="Aggiungi voce all’elenco di ${o(e.title)}">☰ ${f}</button>`:a.length?`<span class="sub-count has-points" title="${a.length} voci nell’elenco, ${d} già sapute. Per aggiungerne usa Modifica">☰ ${f}</span>`:``}
          ${r?T(i):`${e.completion_pct==null?``:`<span class="sub-pct" title="Percentuale impostata a mano o dal voto di una sessione">${i}%</span>`}
                <select class="sub-status-select" data-status="${e.id}" style="--sc:${_(i)}" aria-label="Stato di ${o(e.title)}">${C(e.status)}</select>`}
          ${t.isEditing?`<button type="button" class="ghost sub-row-btn" data-add="${e.id}" title="Aggiungi sotto-argomento">+</button>
                 <button type="button" class="ghost sub-row-btn" data-del="${e.id}" title="Elimina">✕</button>`:``}
        </div>
      </div>
      <div class="sub-details">
        ${s?`<button type="button" class="sub-note" data-open-item="${e.id}" title="Modifica la nota">${o(s.content.trim())}</button>`:``}
        ${A(e,a,t)}
        ${c.map(e=>`<a class="sub-note${e.is_resolved?` done`:``}" href="#annotazioni" title="Apri le annotazioni"><span class="badge">${k[e.kind]}</span> ${o(e.content)}</a>`).join(``)}
      </div>
      ${r?`<ul class="tree">${e.children.map(e=>U(e,t,n+1)).join(``)}</ul>`:``}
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
                          <input type="text" name="text" value="${o(e.text)}" required aria-label="Modifica voce" />
                          <button type="submit" class="day-mini-btn">Salva</button>
                          <button type="button" class="ghost day-mini-btn" data-cancel-edit>Annulla</button>
                        </form>
                      </li>`:`<li class="sub-check-item${e.is_known?` known`:``}">
                        <label title="Spunta quando la sai">
                          <input type="checkbox" data-point-known="${e.id}" ${e.is_known?`checked`:``} />
                          <span>${o(e.text)}</span>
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
      <textarea id="sub-personal-note-input" name="content" rows="3" placeholder="Scrivi qui le tue note per questo argomento…">${o(t?.content||``)}</textarea>
      <div class="row"><button type="submit">Salva nota</button></div>
    </form>
    ${n.length?`<div class="sub-list-box">
            <span class="sub-field-lbl">Annotazioni collegate</span>
            <ul class="sub-checklist">
              ${n.map(e=>`
                <li class="sub-check-item${e.is_resolved?` known`:``}">
                  <span class="sub-extra-text"><span class="badge">${k[e.kind]}</span> ${o(e.content)}</span>
                  ${e.kind===`deepen`?`<button type="button" class="ghost day-mini-btn" data-resolve="${e.id}" data-resolved="${e.is_resolved?`1`:``}">${e.is_resolved?`Risolto ✓`:`Risolvi`}</button>`:``}
                </li>`).join(``)}
            </ul>
            <a href="#annotazioni" class="home-ov-link">Modificale nelle Annotazioni ›</a>
          </div>`:``}
  `}function K(e,t,n){let r=e.children.length>0,i=h.find(t=>t.id===e.status)?.pct??0;return`
    <form id="sub-rename-form" class="row" data-rename="${e.id}">
      <input type="text" name="title" value="${o(e.title)}" placeholder="Titolo argomento" aria-label="Titolo" required />
      <select name="kind" aria-label="Tipo">${x(e.kind)}</select>
      <button type="submit">Salva</button>
    </form>

    ${r?`<div class="sub-list-box">
            <span class="sub-field-lbl">Segna tutti i sotto-argomenti come (ora ${n}%)</span>
            <div class="sub-quick-pills">
              ${h.map(t=>`<button type="button" class="ghost sub-qpill" data-bulk-status="${e.id}" data-val="${t.id}" style="--qc:${_(t.pct)}">${o(t.label)}</button>`).join(``)}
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
  `}var ye=[{id:`notes`,label:`Elenco e note`},{id:`settings`,label:`Modifica e stato`}];function be({node:e,subject:t,modalTab:n,editingId:r,ctx:i}){if(!e||!t)return``;let a=e.children.length?g(e):p(e),{personalNote:s,extraNotes:c}=O(i.annotationsByItem.get(e.id)||[]),l=n===`settings`?K(e,t,a):W(e,i.pointsByItem.get(e.id)||[],r)+G(e,s,c);return`
    <div class="sub-modal-backdrop" data-modal-backdrop>
      <div class="sub-modal card" role="dialog" aria-modal="true" aria-labelledby="sub-modal-title" tabindex="-1" style="--subj:${o(t.color)};border-color:${o(t.color)}">
        <div class="sub-modal-head">
          <div class="sub-modal-title-wrap">
            <h2 id="sub-modal-title">${o(e.title)}</h2>
            <span class="badge">${o(S(e.kind))}</span>
            <span class="badge" style="border-color:${o(t.color)}">${o(t.name)}</span>
          </div>
          <div class="sub-modal-head-right">
            ${T(a)}
            <button type="button" class="ghost sub-row-btn" data-modal-close aria-label="Chiudi">✕</button>
          </div>
        </div>
        <div class="sub-tabs">
          ${ye.map(e=>`<button type="button" class="ghost sub-tab${n===e.id?` active`:``}" data-tab="${e.id}" aria-pressed="${n===e.id}">${e.label}</button>`).join(``)}
        </div>
        ${i.error?`<p class="tt-err" role="alert">${o(i.error)}</p>`:``}
        <div class="sub-modal-body stack">${l}</div>
      </div>
    </div>
  `}var xe=[`#4f8cff`,`#e0a0dc`,`#f4c6aa`,`#7fd6a0`,`#f2d35c`,`#ff7b7b`,`#5fd0d0`,`#a98bff`],q=`sm-prog-collapsed`,Se=[{id:`all`,label:`Tutto`},{id:`todo`,label:`Da finire`}];function Ce(){try{return new Set(JSON.parse(localStorage.getItem(q)||`[]`))}catch{return new Set}}function J(e){try{localStorage.setItem(q,JSON.stringify([...e]))}catch{}}async function Y(h,g=null,v=null){h.innerHTML=`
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
  `;let y=h.querySelector(`.prog-page`),S=y.querySelector(`#prog-status`),C=y.querySelector(`#prog-body`),T={semesterId:null,focusSubjectId:g,showAddSubject:!1,manageSubjects:!1,collapsedSubjects:Ce(),openNodesBySubject:new Map,editingSubjects:new Set,addingRootSubjects:new Set,filter:`all`,search:``,addingPointTo:null,modalSubjectId:null,modalItemId:null,modalTab:`notes`,editingId:null,error:``,subjects:[],items:[],reviews:[],exams:[],annotations:[],points:[],files:[],notes:[],rootsBySubject:new Map,byIdBySubject:new Map};g&&T.collapsedSubjects.has(g)&&(T.collapsedSubjects.delete(g),J(T.collapsedSubjects));let E=e=>(T.openNodesBySubject.has(e)||T.openNodesBySubject.set(e,_e(e)),T.openNodesBySubject.get(e)),O=(e,t)=>D(e,E(e).add(t)),k=e=>[...T.byIdBySubject.get(e).values()].filter(e=>e.children.length),A=e=>k(e).every(t=>E(e).has(t.id)),j=()=>T.subjects.map(e=>e.id),M={items:()=>ie(j()),annotations:()=>ae(j()),points:()=>de(j()),files:()=>te(j()),notes:()=>ce(j()),reviews:ne,exams:oe};async function N(e){await Promise.all(e.map(async e=>{T[e]=await M[e]()})),e.includes(`items`)&&F()}async function P(){let t=await le(T.semesterId);if(T.focusSubjectId&&!t.some(e=>e.id===T.focusSubjectId)){let n=await e(T.focusSubjectId).catch(()=>null);n&&(t=[...t,n])}T.subjects=t}function F(){T.rootsBySubject=new Map,T.byIdBySubject=new Map;for(let e of T.subjects){let t=fe(T.items.filter(t=>t.subject_id===e.id)),n=new Map,r=e=>e.forEach(e=>{n.set(e.id,e),r(e.children)});r(t),T.rootsBySubject.set(e.id,t),T.byIdBySubject.set(e.id,n)}T.modalItemId&&!I(T.modalItemId)&&q()}let I=e=>{for(let t of T.byIdBySubject.values())if(t.has(e))return t.get(e);return null};function L(){let e=f(),t=new Map;for(let e of T.annotations)e.program_item_id&&(t.has(e.program_item_id)||t.set(e.program_item_id,[]),t.get(e.program_item_id).push(e));let n=he(T.points),r=new Map;for(let{status:t,due_date:n,program_items:i}of T.reviews)t===`pending`&&n===e&&r.set(i.subject_id,(r.get(i.subject_id)||0)+1);let i=new Map,a=new Map;for(let e of T.files){let t=e.program_item_id?i:a,n=e.program_item_id||e.subject_id;t.has(n)||t.set(n,[]),t.get(n).push(e)}let o=new Map,s=new Map;for(let e of T.notes){let t=e.program_item_id?o:s,n=e.program_item_id||e.subject_id;t.has(n)||t.set(n,[]),t.get(n).push(e)}return{filesByItem:i,materialBySubject:a,notesByItem:o,studyNotesBySubject:s,today:e,annotationsByItem:t,pointsByItem:n,examDates:ge(T.exams,e),dueBySubject:r}}let R=null;function z(e){let t=T.search.trim().toLowerCase();if(T.filter===`all`&&!t)return null;let n=e=>T.filter!==`todo`||!e.children.length&&p(e)<100,r=e=>!t||e.title.toLowerCase().includes(t)||(R.pointsByItem.get(e.id)||[]).some(e=>e.text.toLowerCase().includes(t))||(R.filesByItem.get(e.id)||[]).some(e=>e.title.toLowerCase().includes(t))||(R.notesByItem.get(e.id)||[]).some(e=>e.title.toLowerCase().includes(t)),i=new Set,a=(e,o,s)=>{let c=n(e)||o&&T.filter!==`todo`,l=r(e)||s&&!!t,u=e.children.map(e=>a(e,c,l)).some(Boolean),d=c&&l||u;return d&&i.add(e.id),d};return e.forEach(e=>a(e,!1,!1)),i}function B(){pe(`programma`,{subjects:T.subjects,roots:T.rootsBySubject});let e=T.subjects.flatMap(e=>T.rootsBySubject.get(e.id).flatMap(w)),t=T.subjects.map(e=>m(T.rootsBySubject.get(e.id))).filter(e=>e!=null),n=t.length?Math.round(t.reduce((e,t)=>e+t,0)/t.length):0,r={todo:e.filter(e=>p(e)<100).length},i=T.subjects.reduce((e,t)=>e+(R.dueBySubject.get(t.id)||0),0),a=T.points.filter(e=>I(e.item_id)),o=y.querySelector(`#prog-stats`);o.hidden=!T.subjects.length,o.innerHTML=`
      <span><strong>${n}%</strong> avanzamento medio</span>
      <span><strong>${e.length-r.todo}/${e.length}</strong> argomenti completati</span>
      <span><strong>${i}</strong> da ripassare oggi</span>
      <span><strong>${a.filter(e=>e.is_known).length}/${a.length}</strong> voci che sai già</span>
    `,y.querySelector(`#prog-filters`).innerHTML=Se.map(e=>`<button type="button" class="td-chip${e.id===T.filter?` active`:``}" data-filter="${e.id}" aria-pressed="${e.id===T.filter}">${e.label}${e.id===`all`?``:` <b>${r[e.id]}</b>`}</button>`).join(``);let s=y.querySelector(`#prog-manage-toggle`);s.textContent=T.manageSubjects?`Fine`:`Gestisci`,s.classList.toggle(`active`,T.manageSubjects),y.querySelector(`#prog-add-toggle`).classList.toggle(`active`,T.showAddSubject);let c=y.querySelector(`#prog-toggle-all`);c.hidden=!T.subjects.length,c.textContent=V()?`Comprimi tutto`:`Espandi tutto`}let V=()=>T.subjects.every(e=>!T.collapsedSubjects.has(e.id));function H(){return`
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
    `}function U(e){let t=T.rootsBySubject.get(e.id)||[],n=z(t),r=!!n||!T.collapsedSubjects.has(e.id),a=T.editingSubjects.has(e.id),s=T.addingRootSubjects.has(e.id),c=m(t),l=R.dueBySubject.get(e.id),u=R.examDates.get(e.id),d=u?i(R.today,u):null,f=[e.cfu&&`${e.cfu} CFU`,u&&(d===0?`esame oggi`:d===1?`esame domani`:`esame tra ${d} g`)].filter(Boolean);return`
      <article
        class="card prog-card${r?` is-open`:``}${a?` is-editing`:``}"
        id="prog-card-${e.id}"
        data-subject-card="${e.id}"
        style="--subj:${o(e.color)}; border-color: color-mix(in srgb, ${o(e.color)} 55%, var(--border))"
      >
        <div class="prog-card-head">
          <div class="prog-card-head-top">
            <button type="button" class="prog-card-toggle" data-subj-toggle="${e.id}" aria-expanded="${r}">
              <span class="prog-chevron" aria-hidden="true">▾</span>
              <span class="dot" style="background:${o(e.color)}"></span>
              <span class="prog-card-title">${o(e.name)}</span>
            </button>
            <span class="pct" style="color:${c==null?`var(--muted)`:_(c)}">${c==null?`—`:c+`%`}</span>
          </div>
          <div class="prog-card-sub">
            <span class="muted">${o(f.join(` · `))}</span>
            ${l?`<a href="#ripassi" class="badge">${l} da ripassare oggi</a>`:``}
            <div class="prog-card-actions">
              ${/^https?:\/\//i.test(e.drive_url||``)?`<a href="${o(e.drive_url)}" class="prog-drive-link" target="_blank" rel="noopener noreferrer">Drive</a>`:``}
              ${r&&!n&&k(e.id).length?`<button type="button" class="ghost sub-top-btn" data-subj-groups="${e.id}" title="Apri o chiudi tutte le lezioni">${A(e.id)?`Comprimi`:`Espandi`}</button>`:``}
              <button type="button" class="ghost sub-top-btn${s?` active`:``}" data-subj-add-root="${e.id}">+ Argomento</button>
              <button type="button" class="ghost sub-top-btn${a?` active`:``}" data-subj-edit="${e.id}" title="Riordina, aggiungi ed elimina">${a?`Fine`:`Modifica`}</button>
              ${T.manageSubjects?`<button type="button" class="ghost sub-row-btn sub-danger-btn" data-del-subject="${e.id}" aria-label="Elimina materia" title="Elimina materia">✕</button>`:``}
            </div>
          </div>
          <div class="bar"><span style="width:${c??0}%; background:${_(c??0)}"></span></div>
        </div>
        ${r?`<div class="prog-card-body">${ve({subject:e,roots:t,showAddRoot:s,ctx:{...R,visible:n,isEditing:a,open:E(e.id),addingPointTo:T.addingPointTo}})}</div>`:``}
      </article>
    `}let W=null;function G({preserveScroll:e=!0}={}){if(!C.isConnected)return;let t=window.scrollY,n=C.querySelector(`.sub-modal`),r=n?.scrollTop||0,i=C.querySelector(`#sub-personal-note-input`),a=i&&i.value!==i.defaultValue?{item:i.form.dataset.noteItem,text:i.value}:null;R=L(),B();let s=T.subjects.find(e=>e.id===T.modalSubjectId);if(C.innerHTML=`
      ${T.showAddSubject?H():``}
      ${T.error?`<p class="tt-err" role="alert">${o(T.error)}</p>`:``}
      ${T.subjects.length?`<div class="prog-grid">${T.subjects.map(U).join(``)}</div>`:`<section class="card"><p class="muted">Nessuna materia. Premi <strong>+ Materia</strong> in alto per aggiungere la prima.</p></section>`}
      ${be({node:T.modalItemId?I(T.modalItemId):null,subject:s,modalTab:T.modalTab,editingId:T.editingId,ctx:{...R,error:T.error}})}
    `,a&&a.item===T.modalItemId){let e=C.querySelector(`#sub-personal-note-input`);e&&(e.value=a.text)}let c=C.querySelector(`.sub-modal`);c&&(c.scrollTop=r),e&&window.scrollTo(0,t),c&&!n?(W=T.modalItemId,c.focus({preventScroll:!0})):!c&&n&&W&&(C.querySelector(`[data-open-item="${W}"]`)?.focus({preventScroll:!0}),W=null)}let K=async(e,t)=>{T.error=``;try{await e(),await N(t)}catch(e){T.error=`Errore: `+e.message}return G(),!T.error};function ye(e,t){T.modalSubjectId=I(e)?.subject_id||null,T.modalItemId=e,T.modalTab=t,T.editingId=null,T.error=``,G()}function q(){T.modalItemId=null,T.modalSubjectId=null,T.editingId=null}let Y=(e,t)=>t?T.byIdBySubject.get(e)?.get(t)?.children||[]:T.rootsBySubject.get(e)||[],we=(e,t,n)=>{let r=T.byIdBySubject.get(e);if(!r)return!1;for(let e=r.get(t);e;e=r.get(e.parent_id))if(e.id===n)return!0;return!1};async function Te(e,t,n,r){let i=T.byIdBySubject.get(e),a=i?.get(t),o=i?.get(n);if(!a||!o)return;let s=r===`inside`?n:o.parent_id??null;s&&O(e,s);let c=Y(e,s).filter(e=>e.id!==t),l=c.length;r!==`inside`&&(l=c.findIndex(e=>e.id===n)+ +(r===`after`)),c.splice(l,0,a),await Promise.all(c.map((e,n)=>e.id===t?u(e.id,{parent_id:s,position:n}):e.position===n?null:u(e.id,{position:n})))}async function Ee(e){await s(e.id)}async function De(e){await n(e),T.collapsedSubjects.delete(e),T.editingSubjects.delete(e),T.addingRootSubjects.delete(e),J(T.collapsedSubjects),await P()}async function Oe(e,t){await u(e,{status:t,completion_pct:null})}y.querySelector(`#prog-search`).oninput=e=>{T.search=e.target.value,G()},y.querySelector(`#prog-filters`).onclick=e=>{let t=e.target.closest(`[data-filter]`);t&&(T.filter=t.dataset.filter,G())},y.querySelector(`#prog-add-toggle`).onclick=()=>{T.showAddSubject=!T.showAddSubject,G(),T.showAddSubject&&C.querySelector(`#subject-form input[name="name"]`)?.focus()},y.querySelector(`#prog-manage-toggle`).onclick=()=>{T.manageSubjects=!T.manageSubjects,G()},y.querySelector(`#prog-toggle-all`).onclick=()=>{V()?T.subjects.forEach(e=>T.collapsedSubjects.add(e.id)):T.collapsedSubjects.clear(),J(T.collapsedSubjects),G()};async function ke(e,t,n){let r=me(t);r.length&&await K(()=>ue(e,r),[`points`])&&C.querySelector(n)?.focus({preventScroll:!0})}C.onsubmit=e=>{e.preventDefault();let n=e.target,i=n.querySelector(`[type="submit"]`),a=()=>{i&&(i.disabled=!0)};if(n.id===`subject-form`)return a(),K(async()=>{let e=await d(T.semesterId,{name:n.name.value.trim(),color:n.color.value,cfu:n.cfu.value?Number(n.cfu.value):null,drive_url:n.drive_url.value.trim()||null});e?.id&&(T.collapsedSubjects.delete(e.id),J(T.collapsedSubjects)),T.showAddSubject=!1,await P()},[`items`]);if(n.id===`sub-personal-note-form`){let{noteItem:e,noteId:r}=n.dataset,i=n.elements.content.value.trim();return a(),K(async()=>{i?r?await c(r,{content:i}):await re({note_date:f(),subject_id:I(e).subject_id,program_item_id:e,kind:`general`,content:i}):r&&await t(r),n.elements.content.defaultValue=n.elements.content.value},[`annotations`])}if(n.dataset.addPointForm)return a(),ke(n.dataset.addPointForm,n.elements.text.value,`[data-add-point-form] input`);if(n.id===`sub-points-form`)return a(),ke(n.dataset.item,n.elements.text.value,`#sub-points-form textarea`);if(n.dataset.editPointForm){let e=n.elements.text.value.trim();return e?K(async()=>{await r(n.dataset.editPointForm,{text:e}),T.editingId=null},[`points`]):void 0}if(n.id===`sub-rename-form`){let e=n.elements.title.value.trim();return e?K(()=>u(n.dataset.rename,{title:e,kind:n.elements.kind.value}),[`items`]):void 0}if(n.dataset.parent!==void 0){let e=n.dataset.parent||null,t=n.dataset.subjectId,r=n.elements.title.value.trim();return r?(a(),e&&O(t,e),K(()=>se(t,e,r,n.elements.kind.value,Y(t,e).length),[`items`]).then(()=>{let n=e?`.sub-modal [data-parent="${e}"] input`:`[data-subject-card="${t}"] .prog-add-root input`;C.querySelector(n)?.focus({preventScroll:!0})})):void 0}};let Ae={subjToggle(e){T.collapsedSubjects.delete(e)||T.collapsedSubjects.add(e),J(T.collapsedSubjects),G()},subjGroups(e){let t=E(e);A(e)?t.clear():k(e).forEach(e=>t.add(e.id)),D(e,t),G()},subjAddRoot(e){let t=T.collapsedSubjects.delete(e);t&&J(T.collapsedSubjects),(t||!T.addingRootSubjects.delete(e))&&T.addingRootSubjects.add(e),G(),C.querySelector(`[data-subject-card="${e}"] .prog-add-root input`)?.focus()},subjEdit(e){let t=T.collapsedSubjects.delete(e);t&&J(T.collapsedSubjects),(t||!T.editingSubjects.delete(e))&&T.editingSubjects.add(e),G()},async delSubject(e){await b(`Eliminare la materia? Verranno eliminati anche argomenti, elenchi e dati collegati.`)&&K(()=>De(e),[`items`,`annotations`,`points`,`exams`,`reviews`])},toggle(e,t){let n=t.closest(`[data-subject-card]`).dataset.subjectCard,r=E(n),i=t.closest(`li`).classList.toggle(`collapsed`);t.setAttribute(`aria-expanded`,String(!i));let a=I(e)?.title||``;t.setAttribute(`aria-label`,`${i?`Apri`:`Chiudi`} ${a}`),i?r.delete(e):r.add(e),D(n,r);let o=C.querySelector(`[data-subj-groups="${n}"]`);o&&(o.textContent=A(n)?`Comprimi`:`Espandi`)},openItem(e){ye(e,`notes`)},addPoint(e){T.addingPointTo=T.addingPointTo===e?null:e,G(),C.querySelector(`[data-add-point-form] input`)?.focus({preventScroll:!0})},addPointClose(){T.addingPointTo=null,G()},tab(e){T.modalTab=e,G()},edit(e){T.editingId=e,G(),C.querySelector(`[data-edit-point-form] input`)?.focus()},cancelEdit(){T.editingId=null,G()},delPoint(e){K(()=>l([e]),[`points`])},resolve(e,t){K(()=>c(e,{is_resolved:!t.dataset.resolved}),[`annotations`])},bulkStatus(e,t){let n=w(I(e));K(()=>Promise.all(n.map(e=>Oe(e.id,t.dataset.val))),[`items`])},async del(e){await b(`Eliminare questo argomento con i suoi sotto-argomenti e i loro elenchi?`)&&K(()=>Ee(I(e)),[`items`,`annotations`,`points`])},add(e,t){let n=t.closest(`li`);if(n.querySelector(`:scope > .inline-add`))return;let r=document.createElement(`form`);r.className=`row inline-add`,r.dataset.parent=e,r.dataset.subjectId=I(e).subject_id,r.innerHTML=`
        <input name="title" placeholder="Nuovo sotto-argomento" aria-label="Nuovo sotto-argomento" required />
        <select name="kind" aria-label="Tipo">${x(`topic`)}</select>
        <button type="submit">Aggiungi</button>
        <button type="button" class="ghost" data-cancel>Annulla</button>
      `,n.querySelector(`.node-row`).after(r),r.elements.title.focus()},cancel(e,t){t.closest(`form`).remove()}},je=(e=null)=>C.querySelectorAll(`details.sub-pdf[open]`).forEach(t=>{t!==e&&(t.open=!1)});C.addEventListener(`toggle`,e=>{e.target.matches?.(`details.sub-pdf`)&&e.target.open&&je(e.target)},!0),y.addEventListener(`click`,e=>{e.target.closest(`details.sub-pdf`)||je()}),C.onclick=e=>{if(e.target.matches(`[data-modal-backdrop]`)||e.target.closest(`[data-modal-close]`)){q(),G();return}if(e.target.closest(`#prog-close-add`)){T.showAddSubject=!1,G();return}let t=e.target.closest(`button`),n=t&&Object.keys(Ae).find(e=>e in t.dataset);n&&Ae[n](t.dataset[n],t)},C.onchange=e=>{let t=e.target,{pointKnown:n,status:i,pct:a}=t.dataset;if(n)K(()=>r(n,{is_known:t.checked}),[`points`]);else if(i)K(()=>Oe(i,t.value),[`items`]);else if(a){let e=t.value.trim(),n=e===``?null:Math.min(100,Math.max(0,Math.round(Number(e))));K(()=>u(a,{completion_pct:n}),[`items`])}};let X=null,Z=null,Q=()=>C.querySelectorAll(`.drop-before, .drop-after, .drop-inside`).forEach(e=>e.classList.remove(`drop-before`,`drop-after`,`drop-inside`)),Me=(e,t)=>{let n=t.getBoundingClientRect(),r=(e.clientY-n.top)/n.height;return r<.3?`before`:r>.7?`after`:`inside`};C.ondragstart=e=>{let t=e.target.closest?.(`.node-row`),n=t?.closest(`[data-subject-card]`)?.dataset.subjectCard;t&&n&&T.editingSubjects.has(n)&&(X=t.dataset.id,Z=n,e.dataTransfer.effectAllowed=`move`,e.dataTransfer.setData(`text/plain`,X),t.classList.add(`dragging`))},C.ondragend=()=>{X=null,Z=null,C.querySelectorAll(`.dragging`).forEach(e=>e.classList.remove(`dragging`)),Q()};let Ne=e=>{let t=e.target.closest?.(`.node-row`),n=t?.closest(`[data-subject-card]`)?.dataset.subjectCard;return t&&X&&n===Z&&!we(n,t.dataset.id,X)?t:null};C.ondragover=e=>{let t=Ne(e);t&&(e.preventDefault(),Q(),t.classList.add(`drop-`+Me(e,t)))},C.ondrop=e=>{let t=Ne(e);if(!t)return;e.preventDefault();let n=Me(e,t),r=X,i=Z;X=null,Z=null,Q(),K(()=>Te(i,r,t.dataset.id,n),[`items`])};let $=e=>{if(!C.isConnected){window.removeEventListener(`keydown`,$);return}if(e.key!==`Escape`)return;let t=C.querySelector(`details.sub-pdf[open]`);if(t)t.open=!1,t.querySelector(`summary`)?.focus();else{if(T.modalItemId)q();else if(T.addingPointTo)T.addingPointTo=null;else return;G()}};window.addEventListener(`keydown`,$);try{let e=await a();if(!e){S.textContent=`Prima crea l’anno accademico dalla Home.`;return}let t=await ee(e.id);T.semesterId=t.id,await P(),await Promise.all([N([`items`,`annotations`,`points`]),...[`reviews`,`exams`,`files`,`notes`].map(e=>N([e]).catch(()=>null))]),S.textContent=`${t.name} · Anno accademico ${e.label}`,y.querySelector(`#prog-tools`).hidden=!1;let n=v&&T.byIdBySubject.get(g)?.get(v);for(let e=n;e;e=I(e.parent_id))e.children.length&&O(g,e.id);G({preserveScroll:!1});let r=n&&C.querySelector(`.node-row[data-id="${n.id}"]`);if(r)r.scrollIntoView({behavior:`smooth`,block:`center`}),r.classList.add(`node-focus`),setTimeout(()=>r.classList.remove(`node-focus`),2400);else if(g){let e=C.querySelector(`#prog-card-${g}`);e&&(e.scrollIntoView({behavior:`smooth`,block:`start`}),e.classList.add(`prog-card-focus`),setTimeout(()=>e.classList.remove(`prog-card-focus`),1600))}}catch(e){S.textContent=`Errore: `+e.message}}export{Y as renderProgram};