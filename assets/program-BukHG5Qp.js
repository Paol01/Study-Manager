import{$ as e,A as t,B as n,Ct as r,J as i,Kn as a,L as o,Lt as s,Pn as c,R as l,S as u,Vn as d,Vt as f,Y as ee,_t as te,d as ne,dt as re,gt as ie,jt as p,ot as ae,ut as oe,v as se,vt as ce,y as le,yt as ue}from"./index-DjBAoi4e.js";import{a as m,l as h,n as g,o as _,r as de,s as v,t as y}from"./calculations-BiiBCiSM.js";import{n as fe}from"./scene-CnOH7x2a.js";import{n as pe,t as me}from"./points-DH3goV85.js";import{i as he}from"./exams-9uVs3h_n.js";import{n as b}from"./obsidian-DHUaQ9iF.js";import{t as x}from"./confirm-CMwkx4QW.js";function S(e){return y.map(t=>`<option value="${t.id}" ${t.id===e?`selected`:``}>${t.label}</option>`).join(``)}function C(e){return y.find(t=>t.id===e)?.label||``}function w(e){return g.map(t=>`<option value="${t.id}" ${t.id===e?`selected`:``}>${t.label}</option>`).join(``)}function T(e){return e.children?.length?e.children.flatMap(T):[e]}function E(e){let t=Math.max(0,Math.min(100,e??0)),n=v(t);return`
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
  `}var D=e=>`sm-open-${e}`;function ge(e){try{return new Set(JSON.parse(localStorage.getItem(D(e))||`[]`))}catch{return new Set}}function O(e,t){try{localStorage.setItem(D(e),JSON.stringify([...t]))}catch{}}function k(e){let t=e.find(e=>e.kind===`general`)||null;return{personalNote:t,extraNotes:e.filter(e=>e!==t)}}var A={deepen:`Da approfondire`,lesson:`Lezione`,general:`Nota`};function j(e,t,n){let r=n.addingPointTo===e.id;return!t.length&&!r?``:`
    <ul class="sub-points">
      ${t.map(e=>`
        <li class="${e.is_known?`known`:``}">
          <label title="Spunta quando la sai">
            <input type="checkbox" data-point-known="${e.id}" ${e.is_known?`checked`:``} />
            <span>${a(e.text)}</span>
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
  `}var M=e=>/^https:\/\//i.test(String(e)),N=e=>(e||[]).filter(e=>M(e.url)||!e.url&&e.vault_path).map(e=>({...e,href:e.url||b(e.vault_path),external:!!e.url})),P=e=>e.external?` target="_blank" rel="noopener noreferrer"`:``;function F(e){return e.map(e=>`<li><a href="${a(e.href)}"${P(e)}>${a(e.title)}</a></li>`).join(``)}function I({icon:e,cls:t,what:n,n:r,links:i}){if(!i.length)return``;if(i.length===1){let r=i[0];return`<a class="sub-pdf-direct ${t}" href="${a(r.href)}"${P(r)} title="Apri ${n}: ${a(r.title)}" aria-label="Apri ${n} ${a(r.title)}">${e}</a>`}return`
    <details class="sub-pdf ${t}">
      <summary title="${i.length} link: ${n}" aria-label="${n} di ${a(r.title)} (${i.length})">${e}<small>${i.length}</small></summary>
      <ul class="sub-pdf-list">${i.map(e=>`<li><a href="${a(e.href)}"${P(e)}>${a(e.title)}</a></li>`).join(``)}</ul>
    </details>`}function L(e,t){let n=N(t);return I({icon:`📄`,cls:`is-pdf`,what:n.some(e=>e.external)?`il PDF`:`il PDF in Obsidian`,n:e,links:n})}function R(e,t){let n=new Set,r=[],i=(e,t)=>{t&&!n.has(t)&&(n.add(t),r.push({title:e,href:b(t)}))};i(B(e.obsidian_path),e.obsidian_path);for(let e of t||[])e.kind===`nota`&&i(e.title,e.vault_path);return I({icon:`◆`,cls:`is-obsidian`,what:`la nota in Obsidian`,n:e,links:r})}function z(e,t){return I({icon:`🗒`,cls:`is-cheatsheet`,what:`il cheatsheet in Obsidian`,n:e,links:(t||[]).filter(e=>e.kind===`cheatsheet`).map(e=>({title:e.title,href:b(e.vault_path)}))})}var B=e=>String(e||``).split(`/`).pop().replace(/\.(md|pdf)$/i,``),V=[{id:`teoria`,label:`Domande di teoria e quesiti`},{id:`esercizi`,label:`Esercizi`},{id:`esami`,label:`Esami`},{id:`guide`,label:`Formulari e guide`},{id:null,label:`Lezioni e altro`}];function H(e){if(!e.length)return``;let t=new Map;for(let n of e){let e=n.group_label||`Note`;t.has(e)||t.set(e,[]),t.get(e).push(n)}return`
    <section class="prog-study-notes">
      <h4>◆ Note di studio <span class="muted">(si aprono in Obsidian)</span></h4>
      ${[...t].map(([e,t])=>`
        <h5>${a(e)}</h5>
        <ul class="sub-pdf-list">${t.map(e=>`<li><a href="${a(b(e.vault_path))}">${a(e.title)}</a></li>`).join(``)}</ul>`).join(``)}
    </section>`}function _e(e,t){if(e=N(e),t||=[],!e.length&&!t.length)return``;let n=new Set(V.map(e=>e.id).filter(Boolean)),r=V.map(t=>({...t,files:e.filter(e=>t.id?e.category===t.id:!n.has(e.category))})).filter(e=>e.files.length);return`
    <details class="prog-material">
      <summary>📄 Materiale d'esame <span class="muted">${e.length+t.length}</span></summary>
      <div class="prog-material-groups">
        ${r.map(e=>`
          <section>
            <h4>${a(e.label)}</h4>
            <ul class="sub-pdf-list">${F(e.files)}</ul>
          </section>`).join(``)}
      </div>
      ${H(t)}
    </details>`}function U(e,t,n=0){if(t.visible&&!t.visible.has(e.id))return``;let r=e.children.length>0,i=r?_(e):m(e),o=t.pointsByItem.get(e.id)||[],{personalNote:s,extraNotes:c}=k(t.annotationsByItem.get(e.id)||[]),l=o.length>0||!!s||c.length>0,u=!t.visible&&t.addingPointTo!==e.id&&!t.open.has(e.id),d=o.filter(e=>e.is_known).length,f=o.length?d?`${d}/${o.length}`:o.length:`+`;return`
    <li class="${u?`collapsed`:``}">
      <div class="node-row${n?` is-sub`:``}" ${t.isEditing?`draggable="true"`:``} data-id="${e.id}">
        ${t.isEditing?`<span class="grip" title="Trascina per spostare">⠿</span>`:``}
        ${r||l?`<button type="button" class="ghost toggle" data-toggle="${e.id}" aria-expanded="${!u}" aria-label="${u?`Apri`:`Chiudi`} ${a(e.title)}">▾</button>`:`<span class="toggle-spacer"></span>`}
        <button type="button" class="node-title" data-open-item="${e.id}">
          ${a(e.title)}${e.kind===`topic`?``:` <small>${a(C(e.kind))}</small>`}
          ${r?`<span class="node-summary">${a(e.children.map(e=>e.title).join(` · `))}</span>`:``}
        </button>
        <div class="sub-row-right">
          ${R(e,t.notesByItem?.get(e.id))}
          ${L(e,t.filesByItem?.get(e.id))}
          ${z(e,t.notesByItem?.get(e.id))}
          ${t.isEditing?`<button type="button" class="sub-count${o.length?` has-points`:``}" data-add-point="${e.id}" title="${o.length?`${o.length} voci nell’elenco, ${d} già sapute. Aggiungine un’altra`:`Crea un elenco (es. le definizioni)`}" aria-label="Aggiungi voce all’elenco di ${a(e.title)}">☰ ${f}</button>`:o.length?`<span class="sub-count has-points" title="${o.length} voci nell’elenco, ${d} già sapute. Per aggiungerne usa Modifica">☰ ${f}</span>`:``}
          ${r?E(i):`${e.completion_pct==null?``:`<span class="sub-pct" title="Percentuale impostata a mano o dal voto di una sessione">${i}%</span>`}
                <select class="sub-status-select" data-status="${e.id}" style="--sc:${v(i)}" aria-label="Stato di ${a(e.title)}">${w(e.status)}</select>`}
          ${t.isEditing?`<button type="button" class="ghost sub-row-btn" data-add="${e.id}" title="Aggiungi sotto-argomento">+</button>
                 <button type="button" class="ghost sub-row-btn" data-del="${e.id}" title="Elimina">✕</button>`:``}
        </div>
      </div>
      <div class="sub-details">
        ${s?`<button type="button" class="sub-note" data-open-item="${e.id}" title="Modifica la nota">${a(s.content.trim())}</button>`:``}
        ${j(e,o,t)}
        ${c.map(e=>`<a class="sub-note${e.is_resolved?` done`:``}" href="#annotazioni" title="Apri le annotazioni"><span class="badge">${A[e.kind]}</span> ${a(e.content)}</a>`).join(``)}
      </div>
      ${r?`<ul class="tree">${e.children.map(e=>U(e,t,n+1)).join(``)}</ul>`:``}
    </li>`}function ve({subject:e,roots:t,showAddRoot:n,ctx:r}){let i=t.map(e=>U(e,r)).join(``);return`
    ${_e(r.materialBySubject?.get(e.id),r.studyNotesBySubject?.get(e.id))}
    ${n||r.isEditing?`<form class="prog-inline-add-box prog-add-root" data-parent="" data-subject-id="${e.id}">
            <input name="title" placeholder="Nuovo argomento (es. Limiti)" aria-label="Nuovo argomento" required />
            <select name="kind" aria-label="Tipo">${S(`topic`)}</select>
            <button type="submit">Aggiungi</button>
          </form>`:``}
    ${i.trim()?`<ul class="tree root">${i}</ul>`:`<p class="muted prog-empty">${t.length?`Nessun argomento con questo filtro.`:`Nessun argomento. Premi <strong>+ Argomento</strong> per aggiungere il primo.`}</p>`}
  `}function W(e,t,n){return`
    <div class="sub-list-box">
      <span class="sub-field-lbl">Elenco (definizioni, proprietà, funzioni…)</span>
      ${t.length?`<ul class="sub-checklist">
              ${t.map(e=>n===e.id?`<li class="sub-check-item">
                        <form class="row sub-inline-edit-form" data-edit-point-form="${e.id}">
                          <input type="text" name="text" value="${a(e.text)}" required aria-label="Modifica voce" />
                          <button type="submit" class="day-mini-btn">Salva</button>
                          <button type="button" class="ghost day-mini-btn" data-cancel-edit>Annulla</button>
                        </form>
                      </li>`:`<li class="sub-check-item${e.is_known?` known`:``}">
                        <label title="Spunta quando la sai">
                          <input type="checkbox" data-point-known="${e.id}" ${e.is_known?`checked`:``} />
                          <span>${a(e.text)}</span>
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
      <textarea id="sub-personal-note-input" name="content" rows="3" placeholder="Scrivi qui le tue note per questo argomento…">${a(t?.content||``)}</textarea>
      <div class="row"><button type="submit">Salva nota</button></div>
    </form>
    ${n.length?`<div class="sub-list-box">
            <span class="sub-field-lbl">Annotazioni collegate</span>
            <ul class="sub-checklist">
              ${n.map(e=>`
                <li class="sub-check-item${e.is_resolved?` known`:``}">
                  <span class="sub-extra-text"><span class="badge">${A[e.kind]}</span> ${a(e.content)}</span>
                  ${e.kind===`deepen`?`<button type="button" class="ghost day-mini-btn" data-resolve="${e.id}" data-resolved="${e.is_resolved?`1`:``}">${e.is_resolved?`Risolto ✓`:`Risolvi`}</button>`:``}
                </li>`).join(``)}
            </ul>
            <a href="#annotazioni" class="home-ov-link">Modificale nelle Annotazioni ›</a>
          </div>`:``}
  `}function K(e,t,n){let r=e.children.length>0,i=g.find(t=>t.id===e.status)?.pct??0;return`
    <form id="sub-rename-form" class="row" data-rename="${e.id}">
      <input type="text" name="title" value="${a(e.title)}" placeholder="Titolo argomento" aria-label="Titolo" required />
      <select name="kind" aria-label="Tipo">${S(e.kind)}</select>
      <button type="submit">Salva</button>
    </form>

    ${r?`<div class="sub-list-box">
            <span class="sub-field-lbl">Segna tutti i sotto-argomenti come (ora ${n}%)</span>
            <div class="sub-quick-pills">
              ${g.map(t=>`<button type="button" class="ghost sub-qpill" data-bulk-status="${e.id}" data-val="${t.id}" style="--qc:${v(t.pct)}">${a(t.label)}</button>`).join(``)}
            </div>
          </div>`:`<div class="sub-status-grid">
            <label class="sub-field-col">
              <span class="sub-field-lbl">Stato</span>
              <select data-status="${e.id}" aria-label="Stato">${w(e.status)}</select>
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
        <select name="kind" aria-label="Tipo">${S(`topic`)}</select>
        <button type="submit" class="ghost">+ Aggiungi</button>
      </form>
    </div>

    <div class="sub-danger-row">
      <button type="button" class="ghost sub-danger-btn" data-del="${e.id}">Elimina argomento</button>
    </div>
  `}var ye=[{id:`notes`,label:`Elenco e note`},{id:`settings`,label:`Modifica e stato`}];function be({node:e,subject:t,modalTab:n,editingId:r,ctx:i}){if(!e||!t)return``;let o=e.children.length?_(e):m(e),{personalNote:s,extraNotes:c}=k(i.annotationsByItem.get(e.id)||[]),l=n===`settings`?K(e,t,o):W(e,i.pointsByItem.get(e.id)||[],r)+G(e,s,c);return`
    <div class="sub-modal-backdrop" data-modal-backdrop>
      <div class="sub-modal card" role="dialog" aria-modal="true" aria-labelledby="sub-modal-title" tabindex="-1" style="--subj:${a(t.color)};border-color:${a(t.color)}">
        <div class="sub-modal-head">
          <div class="sub-modal-title-wrap">
            <h2 id="sub-modal-title">${a(e.title)}</h2>
            <span class="badge">${a(C(e.kind))}</span>
            <span class="badge" style="border-color:${a(t.color)}">${a(t.name)}</span>
          </div>
          <div class="sub-modal-head-right">
            ${E(o)}
            <button type="button" class="ghost sub-row-btn" data-modal-close aria-label="Chiudi">✕</button>
          </div>
        </div>
        <div class="sub-tabs">
          ${ye.map(e=>`<button type="button" class="ghost sub-tab${n===e.id?` active`:``}" data-tab="${e.id}" aria-pressed="${n===e.id}">${e.label}</button>`).join(``)}
        </div>
        ${i.error?`<p class="tt-err" role="alert">${a(i.error)}</p>`:``}
        <div class="sub-modal-body stack">${l}</div>
      </div>
    </div>
  `}var xe=[`#4f8cff`,`#e0a0dc`,`#f4c6aa`,`#7fd6a0`,`#f2d35c`,`#ff7b7b`,`#5fd0d0`,`#a98bff`],q=`sm-prog-collapsed`,Se=[{id:`all`,label:`Tutto`},{id:`todo`,label:`Da finire`}];function Ce(){try{return new Set(JSON.parse(localStorage.getItem(q)||`[]`))}catch{return new Set}}function J(e){try{localStorage.setItem(q,JSON.stringify([...e]))}catch{}}async function Y(g,_=null,y=null){g.innerHTML=`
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
  `;let b=g.querySelector(`.prog-page`),C=b.querySelector(`#prog-status`),w=b.querySelector(`#prog-body`),E={semesterId:null,focusSubjectId:_,showAddSubject:!1,manageSubjects:!1,collapsedSubjects:Ce(),openNodesBySubject:new Map,editingSubjects:new Set,addingRootSubjects:new Set,filter:`all`,search:``,addingPointTo:null,modalSubjectId:null,modalItemId:null,modalTab:`notes`,editingId:null,error:``,subjects:[],items:[],reviews:[],exams:[],annotations:[],points:[],files:[],notes:[],rootsBySubject:new Map,byIdBySubject:new Map};_&&E.collapsedSubjects.has(_)&&(E.collapsedSubjects.delete(_),J(E.collapsedSubjects));let D=e=>(E.openNodesBySubject.has(e)||E.openNodesBySubject.set(e,ge(e)),E.openNodesBySubject.get(e)),k=(e,t)=>O(e,D(e).add(t)),A=e=>[...E.byIdBySubject.get(e).values()].filter(e=>e.children.length),j=e=>A(e).every(t=>D(e).has(t.id)),M=()=>E.subjects.map(e=>e.id),N={items:()=>re(M()),annotations:()=>ae(M()),points:()=>ce(M()),files:()=>ie(M()),notes:()=>te(M()),reviews:ue,exams:oe};async function P(e){await Promise.all(e.map(async e=>{E[e]=await N[e]()})),e.includes(`items`)&&I()}async function F(){let t=await r(E.semesterId);if(E.focusSubjectId&&!t.some(e=>e.id===E.focusSubjectId)){let n=await e(E.focusSubjectId).catch(()=>null);n&&(t=[...t,n])}E.subjects=t}function I(){E.rootsBySubject=new Map,E.byIdBySubject=new Map;for(let e of E.subjects){let t=de(E.items.filter(t=>t.subject_id===e.id)),n=new Map,r=e=>e.forEach(e=>{n.set(e.id,e),r(e.children)});r(t),E.rootsBySubject.set(e.id,t),E.byIdBySubject.set(e.id,n)}E.modalItemId&&!L(E.modalItemId)&&q()}let L=e=>{for(let t of E.byIdBySubject.values())if(t.has(e))return t.get(e);return null};function R(){let e=d(),t=new Map;for(let e of E.annotations)e.program_item_id&&(t.has(e.program_item_id)||t.set(e.program_item_id,[]),t.get(e.program_item_id).push(e));let n=me(E.points),r=new Map;for(let{status:t,due_date:n,program_items:i}of E.reviews)t===`pending`&&n===e&&r.set(i.subject_id,(r.get(i.subject_id)||0)+1);let i=new Map,a=new Map;for(let e of E.files){let t=e.program_item_id?i:a,n=e.program_item_id||e.subject_id;t.has(n)||t.set(n,[]),t.get(n).push(e)}let o=new Map,s=new Map;for(let e of E.notes){let t=e.program_item_id?o:s,n=e.program_item_id||e.subject_id;t.has(n)||t.set(n,[]),t.get(n).push(e)}return{filesByItem:i,materialBySubject:a,notesByItem:o,studyNotesBySubject:s,today:e,annotationsByItem:t,pointsByItem:n,examDates:he(E.exams,e),dueBySubject:r}}let z=null;function B(e){let t=E.search.trim().toLowerCase();if(E.filter===`all`&&!t)return null;let n=e=>E.filter!==`todo`||!e.children.length&&m(e)<100,r=e=>!t||e.title.toLowerCase().includes(t)||(z.pointsByItem.get(e.id)||[]).some(e=>e.text.toLowerCase().includes(t))||(z.filesByItem.get(e.id)||[]).some(e=>e.title.toLowerCase().includes(t))||(z.notesByItem.get(e.id)||[]).some(e=>e.title.toLowerCase().includes(t)),i=new Set,a=(e,o,s)=>{let c=n(e)||o&&E.filter!==`todo`,l=r(e)||s&&!!t,u=e.children.map(e=>a(e,c,l)).some(Boolean),d=c&&l||u;return d&&i.add(e.id),d};return e.forEach(e=>a(e,!1,!1)),i}function V(){fe(`programma`,{subjects:E.subjects,roots:E.rootsBySubject});let e=E.subjects.flatMap(e=>E.rootsBySubject.get(e.id).flatMap(T)),t=E.subjects.map(e=>h(E.rootsBySubject.get(e.id))).filter(e=>e!=null),n=t.length?Math.round(t.reduce((e,t)=>e+t,0)/t.length):0,r={todo:e.filter(e=>m(e)<100).length},i=E.subjects.reduce((e,t)=>e+(z.dueBySubject.get(t.id)||0),0),a=E.points.filter(e=>L(e.item_id)),o=b.querySelector(`#prog-stats`);o.hidden=!E.subjects.length,o.innerHTML=`
      <span><strong>${n}%</strong> avanzamento medio</span>
      <span><strong>${e.length-r.todo}/${e.length}</strong> argomenti completati</span>
      <span><strong>${i}</strong> da ripassare oggi</span>
      <span><strong>${a.filter(e=>e.is_known).length}/${a.length}</strong> voci che sai già</span>
    `,b.querySelector(`#prog-filters`).innerHTML=Se.map(e=>`<button type="button" class="td-chip${e.id===E.filter?` active`:``}" data-filter="${e.id}" aria-pressed="${e.id===E.filter}">${e.label}${e.id===`all`?``:` <b>${r[e.id]}</b>`}</button>`).join(``);let s=b.querySelector(`#prog-manage-toggle`);s.textContent=E.manageSubjects?`Fine`:`Gestisci`,s.classList.toggle(`active`,E.manageSubjects),b.querySelector(`#prog-add-toggle`).classList.toggle(`active`,E.showAddSubject);let c=b.querySelector(`#prog-toggle-all`);c.hidden=!E.subjects.length,c.textContent=H()?`Comprimi tutto`:`Espandi tutto`}let H=()=>E.subjects.every(e=>!E.collapsedSubjects.has(e.id));function _e(){return`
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
    `}function U(e){let t=E.rootsBySubject.get(e.id)||[],n=B(t),r=!!n||!E.collapsedSubjects.has(e.id),i=E.editingSubjects.has(e.id),o=E.addingRootSubjects.has(e.id),s=h(t),l=z.dueBySubject.get(e.id),u=z.examDates.get(e.id),d=u?c(z.today,u):null,f=[e.cfu&&`${e.cfu} CFU`,u&&(d===0?`esame oggi`:d===1?`esame domani`:`esame tra ${d} g`)].filter(Boolean);return`
      <article
        class="card prog-card${r?` is-open`:``}${i?` is-editing`:``}"
        id="prog-card-${e.id}"
        data-subject-card="${e.id}"
        style="--subj:${a(e.color)}; border-color: color-mix(in srgb, ${a(e.color)} 55%, var(--border))"
      >
        <div class="prog-card-head">
          <div class="prog-card-head-top">
            <button type="button" class="prog-card-toggle" data-subj-toggle="${e.id}" aria-expanded="${r}">
              <span class="prog-chevron" aria-hidden="true">▾</span>
              <span class="dot" style="background:${a(e.color)}"></span>
              <span class="prog-card-title">${a(e.name)}</span>
            </button>
            <span class="pct" style="color:${s==null?`var(--muted)`:v(s)}">${s==null?`—`:s+`%`}</span>
          </div>
          <div class="prog-card-sub">
            <span class="muted">${a(f.join(` · `))}</span>
            ${l?`<a href="#ripassi" class="badge">${l} da ripassare oggi</a>`:``}
            <div class="prog-card-actions">
              ${/^https?:\/\//i.test(e.drive_url||``)?`<a href="${a(e.drive_url)}" class="prog-drive-link" target="_blank" rel="noopener noreferrer">Drive</a>`:``}
              ${r&&!n&&A(e.id).length?`<button type="button" class="ghost sub-top-btn" data-subj-groups="${e.id}" title="Apri o chiudi tutte le lezioni">${j(e.id)?`Comprimi`:`Espandi`}</button>`:``}
              <button type="button" class="ghost sub-top-btn${o?` active`:``}" data-subj-add-root="${e.id}">+ Argomento</button>
              <button type="button" class="ghost sub-top-btn${i?` active`:``}" data-subj-edit="${e.id}" title="Riordina, aggiungi ed elimina">${i?`Fine`:`Modifica`}</button>
              ${E.manageSubjects?`<button type="button" class="ghost sub-row-btn sub-danger-btn" data-del-subject="${e.id}" aria-label="Elimina materia" title="Elimina materia">✕</button>`:``}
            </div>
          </div>
          <div class="bar"><span style="width:${s??0}%; background:${v(s??0)}"></span></div>
        </div>
        ${r?`<div class="prog-card-body">${ve({subject:e,roots:t,showAddRoot:o,ctx:{...z,visible:n,isEditing:i,open:D(e.id),addingPointTo:E.addingPointTo}})}</div>`:``}
      </article>
    `}let W=null;function G({preserveScroll:e=!0}={}){if(!w.isConnected)return;let t=window.scrollY,n=w.querySelector(`.sub-modal`),r=n?.scrollTop||0,i=w.querySelector(`#sub-personal-note-input`),o=i&&i.value!==i.defaultValue?{item:i.form.dataset.noteItem,text:i.value}:null;z=R(),V();let s=E.subjects.find(e=>e.id===E.modalSubjectId);if(w.innerHTML=`
      ${E.showAddSubject?_e():``}
      ${E.error?`<p class="tt-err" role="alert">${a(E.error)}</p>`:``}
      ${E.subjects.length?`<div class="prog-grid">${E.subjects.map(U).join(``)}</div>`:`<section class="card"><p class="muted">Nessuna materia. Premi <strong>+ Materia</strong> in alto per aggiungere la prima.</p></section>`}
      ${be({node:E.modalItemId?L(E.modalItemId):null,subject:s,modalTab:E.modalTab,editingId:E.editingId,ctx:{...z,error:E.error}})}
    `,o&&o.item===E.modalItemId){let e=w.querySelector(`#sub-personal-note-input`);e&&(e.value=o.text)}let c=w.querySelector(`.sub-modal`);c&&(c.scrollTop=r),e&&window.scrollTo(0,t),c&&!n?(W=E.modalItemId,c.focus({preventScroll:!0})):!c&&n&&W&&(w.querySelector(`[data-open-item="${W}"]`)?.focus({preventScroll:!0}),W=null)}let K=async(e,t)=>{E.error=``;try{await e(),await P(t)}catch(e){E.error=`Errore: `+e.message}return G(),!E.error};function ye(e,t){E.modalSubjectId=L(e)?.subject_id||null,E.modalItemId=e,E.modalTab=t,E.editingId=null,E.error=``,G()}function q(){E.modalItemId=null,E.modalSubjectId=null,E.editingId=null}let Y=(e,t)=>t?E.byIdBySubject.get(e)?.get(t)?.children||[]:E.rootsBySubject.get(e)||[],we=(e,t,n)=>{let r=E.byIdBySubject.get(e);if(!r)return!1;for(let e=r.get(t);e;e=r.get(e.parent_id))if(e.id===n)return!0;return!1};async function Te(e,t,n,r){let i=E.byIdBySubject.get(e),a=i?.get(t),o=i?.get(n);if(!a||!o)return;let c=r===`inside`?n:o.parent_id??null;c&&k(e,c);let l=Y(e,c).filter(e=>e.id!==t),u=l.length;r!==`inside`&&(u=l.findIndex(e=>e.id===n)+ +(r===`after`)),l.splice(u,0,a),await Promise.all(l.map((e,n)=>e.id===t?s(e.id,{parent_id:c,position:n}):e.position===n?null:s(e.id,{position:n})))}async function Ee(e){await o(e.id)}async function De(e){await n(e),E.collapsedSubjects.delete(e),E.editingSubjects.delete(e),E.addingRootSubjects.delete(e),J(E.collapsedSubjects),await F()}async function Oe(e,t){await s(e,{status:t,completion_pct:null})}b.querySelector(`#prog-search`).oninput=e=>{E.search=e.target.value,G()},b.querySelector(`#prog-filters`).onclick=e=>{let t=e.target.closest(`[data-filter]`);t&&(E.filter=t.dataset.filter,G())},b.querySelector(`#prog-add-toggle`).onclick=()=>{E.showAddSubject=!E.showAddSubject,G(),E.showAddSubject&&w.querySelector(`#subject-form input[name="name"]`)?.focus()},b.querySelector(`#prog-manage-toggle`).onclick=()=>{E.manageSubjects=!E.manageSubjects,G()},b.querySelector(`#prog-toggle-all`).onclick=()=>{H()?E.subjects.forEach(e=>E.collapsedSubjects.add(e.id)):E.collapsedSubjects.clear(),J(E.collapsedSubjects),G()};async function ke(e,t,n){let r=pe(t);r.length&&await K(()=>le(e,r),[`points`])&&w.querySelector(n)?.focus({preventScroll:!0})}w.onsubmit=e=>{e.preventDefault();let n=e.target,r=n.querySelector(`[type="submit"]`),i=()=>{r&&(r.disabled=!0)};if(n.id===`subject-form`)return i(),K(async()=>{let e=await u(E.semesterId,{name:n.name.value.trim(),color:n.color.value,cfu:n.cfu.value?Number(n.cfu.value):null,drive_url:n.drive_url.value.trim()||null});e?.id&&(E.collapsedSubjects.delete(e.id),J(E.collapsedSubjects)),E.showAddSubject=!1,await F()},[`items`]);if(n.id===`sub-personal-note-form`){let{noteItem:e,noteId:r}=n.dataset,a=n.elements.content.value.trim();return i(),K(async()=>{a?r?await p(r,{content:a}):await ne({note_date:d(),subject_id:L(e).subject_id,program_item_id:e,kind:`general`,content:a}):r&&await t(r),n.elements.content.defaultValue=n.elements.content.value},[`annotations`])}if(n.dataset.addPointForm)return i(),ke(n.dataset.addPointForm,n.elements.text.value,`[data-add-point-form] input`);if(n.id===`sub-points-form`)return i(),ke(n.dataset.item,n.elements.text.value,`#sub-points-form textarea`);if(n.dataset.editPointForm){let e=n.elements.text.value.trim();return e?K(async()=>{await f(n.dataset.editPointForm,{text:e}),E.editingId=null},[`points`]):void 0}if(n.id===`sub-rename-form`){let e=n.elements.title.value.trim();return e?K(()=>s(n.dataset.rename,{title:e,kind:n.elements.kind.value}),[`items`]):void 0}if(n.dataset.parent!==void 0){let e=n.dataset.parent||null,t=n.dataset.subjectId,r=n.elements.title.value.trim();return r?(i(),e&&k(t,e),K(()=>se(t,e,r,n.elements.kind.value,Y(t,e).length),[`items`]).then(()=>{let n=e?`.sub-modal [data-parent="${e}"] input`:`[data-subject-card="${t}"] .prog-add-root input`;w.querySelector(n)?.focus({preventScroll:!0})})):void 0}};let Ae={subjToggle(e){E.collapsedSubjects.delete(e)||E.collapsedSubjects.add(e),J(E.collapsedSubjects),G()},subjGroups(e){let t=D(e);j(e)?t.clear():A(e).forEach(e=>t.add(e.id)),O(e,t),G()},subjAddRoot(e){let t=E.collapsedSubjects.delete(e);t&&J(E.collapsedSubjects),(t||!E.addingRootSubjects.delete(e))&&E.addingRootSubjects.add(e),G(),w.querySelector(`[data-subject-card="${e}"] .prog-add-root input`)?.focus()},subjEdit(e){let t=E.collapsedSubjects.delete(e);t&&J(E.collapsedSubjects),(t||!E.editingSubjects.delete(e))&&E.editingSubjects.add(e),G()},async delSubject(e){await x(`Eliminare la materia? Verranno eliminati anche argomenti, elenchi e dati collegati.`)&&K(()=>De(e),[`items`,`annotations`,`points`,`exams`,`reviews`])},toggle(e,t){let n=t.closest(`[data-subject-card]`).dataset.subjectCard,r=D(n),i=t.closest(`li`).classList.toggle(`collapsed`);t.setAttribute(`aria-expanded`,String(!i));let a=L(e)?.title||``;t.setAttribute(`aria-label`,`${i?`Apri`:`Chiudi`} ${a}`),i?r.delete(e):r.add(e),O(n,r);let o=w.querySelector(`[data-subj-groups="${n}"]`);o&&(o.textContent=j(n)?`Comprimi`:`Espandi`)},openItem(e){ye(e,`notes`)},addPoint(e){E.addingPointTo=E.addingPointTo===e?null:e,G(),w.querySelector(`[data-add-point-form] input`)?.focus({preventScroll:!0})},addPointClose(){E.addingPointTo=null,G()},tab(e){E.modalTab=e,G()},edit(e){E.editingId=e,G(),w.querySelector(`[data-edit-point-form] input`)?.focus()},cancelEdit(){E.editingId=null,G()},delPoint(e){K(()=>l([e]),[`points`])},resolve(e,t){K(()=>p(e,{is_resolved:!t.dataset.resolved}),[`annotations`])},bulkStatus(e,t){let n=T(L(e));K(()=>Promise.all(n.map(e=>Oe(e.id,t.dataset.val))),[`items`])},async del(e){await x(`Eliminare questo argomento con i suoi sotto-argomenti e i loro elenchi?`)&&K(()=>Ee(L(e)),[`items`,`annotations`,`points`])},add(e,t){let n=t.closest(`li`);if(n.querySelector(`:scope > .inline-add`))return;let r=document.createElement(`form`);r.className=`row inline-add`,r.dataset.parent=e,r.dataset.subjectId=L(e).subject_id,r.innerHTML=`
        <input name="title" placeholder="Nuovo sotto-argomento" aria-label="Nuovo sotto-argomento" required />
        <select name="kind" aria-label="Tipo">${S(`topic`)}</select>
        <button type="submit">Aggiungi</button>
        <button type="button" class="ghost" data-cancel>Annulla</button>
      `,n.querySelector(`.node-row`).after(r),r.elements.title.focus()},cancel(e,t){t.closest(`form`).remove()}},je=(e=null)=>w.querySelectorAll(`details.sub-pdf[open]`).forEach(t=>{t!==e&&(t.open=!1)});w.addEventListener(`toggle`,e=>{e.target.matches?.(`details.sub-pdf`)&&e.target.open&&je(e.target)},!0),b.addEventListener(`click`,e=>{e.target.closest(`details.sub-pdf`)||je()}),w.onclick=e=>{if(e.target.matches(`[data-modal-backdrop]`)||e.target.closest(`[data-modal-close]`)){q(),G();return}if(e.target.closest(`#prog-close-add`)){E.showAddSubject=!1,G();return}let t=e.target.closest(`button`),n=t&&Object.keys(Ae).find(e=>e in t.dataset);n&&Ae[n](t.dataset[n],t)},w.onchange=e=>{let t=e.target,{pointKnown:n,status:r,pct:i}=t.dataset;if(n)K(()=>f(n,{is_known:t.checked}),[`points`]);else if(r)K(()=>Oe(r,t.value),[`items`]);else if(i){let e=t.value.trim(),n=e===``?null:Math.min(100,Math.max(0,Math.round(Number(e))));K(()=>s(i,{completion_pct:n}),[`items`])}};let X=null,Z=null,Q=()=>w.querySelectorAll(`.drop-before, .drop-after, .drop-inside`).forEach(e=>e.classList.remove(`drop-before`,`drop-after`,`drop-inside`)),Me=(e,t)=>{let n=t.getBoundingClientRect(),r=(e.clientY-n.top)/n.height;return r<.3?`before`:r>.7?`after`:`inside`};w.ondragstart=e=>{let t=e.target.closest?.(`.node-row`),n=t?.closest(`[data-subject-card]`)?.dataset.subjectCard;t&&n&&E.editingSubjects.has(n)&&(X=t.dataset.id,Z=n,e.dataTransfer.effectAllowed=`move`,e.dataTransfer.setData(`text/plain`,X),t.classList.add(`dragging`))},w.ondragend=()=>{X=null,Z=null,w.querySelectorAll(`.dragging`).forEach(e=>e.classList.remove(`dragging`)),Q()};let Ne=e=>{let t=e.target.closest?.(`.node-row`),n=t?.closest(`[data-subject-card]`)?.dataset.subjectCard;return t&&X&&n===Z&&!we(n,t.dataset.id,X)?t:null};w.ondragover=e=>{let t=Ne(e);t&&(e.preventDefault(),Q(),t.classList.add(`drop-`+Me(e,t)))},w.ondrop=e=>{let t=Ne(e);if(!t)return;e.preventDefault();let n=Me(e,t),r=X,i=Z;X=null,Z=null,Q(),K(()=>Te(i,r,t.dataset.id,n),[`items`])};let $=e=>{if(!w.isConnected){window.removeEventListener(`keydown`,$);return}if(e.key!==`Escape`)return;let t=w.querySelector(`details.sub-pdf[open]`);if(t)t.open=!1,t.querySelector(`summary`)?.focus();else{if(E.modalItemId)q();else if(E.addingPointTo)E.addingPointTo=null;else return;G()}};window.addEventListener(`keydown`,$);try{let e=await i();if(!e){C.textContent=`Prima crea l’anno accademico dalla Home.`;return}let t=await ee(e.id);E.semesterId=t.id,await F(),await Promise.all([P([`items`,`annotations`,`points`]),...[`reviews`,`exams`,`files`,`notes`].map(e=>P([e]).catch(()=>null))]),C.textContent=`${t.name} · Anno accademico ${e.label}`,b.querySelector(`#prog-tools`).hidden=!1;let n=y&&E.byIdBySubject.get(_)?.get(y);for(let e=n;e;e=L(e.parent_id))e.children.length&&k(_,e.id);G({preserveScroll:!1});let r=n&&w.querySelector(`.node-row[data-id="${n.id}"]`);if(r)r.scrollIntoView({behavior:`smooth`,block:`center`}),r.classList.add(`node-focus`),setTimeout(()=>r.classList.remove(`node-focus`),2400);else if(_){let e=w.querySelector(`#prog-card-${_}`);e&&(e.scrollIntoView({behavior:`smooth`,block:`start`}),e.classList.add(`prog-card-focus`),setTimeout(()=>e.classList.remove(`prog-card-focus`),1600))}}catch(e){C.textContent=`Errore: `+e.message}}export{Y as renderProgram};