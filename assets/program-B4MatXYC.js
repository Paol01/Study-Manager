import{Ct as e,N as t,O as n,Pt as r,R as i,U as a,V as o,X as s,_t as c,at as l,d as u,et as d,gt as ee,h as te,it as ne,j as re,k as ie,lt as ae,ot as oe,pt as se,r as ce,st as le,t as f,tt as ue,u as de,ut as fe,wt as p,x as pe,y as me,z as he}from"./database-sEftyrsx.js";import{a as m,c as ge,i as h,n as g,o as _,r as _e,t as v}from"./calculations-CkTRocv9.js";import{d as y,u as ve}from"./daily-CgGmcdeJ.js";import{t as b}from"./index-DPtrEf4b.js";import{i as ye,n as be,r as x,t as xe}from"./points-CTBiHJUJ.js";import{a as Se,c as Ce,i as we,l as Te,n as Ee,o as De,r as S,s as Oe,t as C}from"./reviews-BM6CuWwi.js";import{t as w}from"./confirm-DYNaxy8u.js";var T=`Dispensa 1`;function E(e){let t=String(e).replace(/\.md$/i,``);return`obsidian://open?vault=${encodeURIComponent(T)}&file=${encodeURIComponent(t)}`}function D(e){return v.map(t=>`<option value="${t.id}" ${t.id===e?`selected`:``}>${t.label}</option>`).join(``)}function O(e){return v.find(t=>t.id===e)?.label||``}function k(e){return g.map(t=>`<option value="${t.id}" ${t.id===e?`selected`:``}>${t.label}</option>`).join(``)}function A(e){return e.children?.length?e.children.flatMap(A):[e]}function j(e){let t=Math.max(0,Math.min(100,e??0)),n=_(t);return`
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
  `}var M=e=>`sm-collapsed-${e}`;function ke(e){try{return new Set(JSON.parse(localStorage.getItem(M(e))||`[]`))}catch{return new Set}}function Ae(e,t){try{localStorage.setItem(M(e),JSON.stringify([...t]))}catch{}}function N(e){let t=e.find(e=>e.kind===`general`)||null;return{personalNote:t,extraNotes:e.filter(e=>e!==t)}}var P={deepen:`Da approfondire`,lesson:`Lezione`,general:`Nota`};function F(e){return e<0?`in ritardo di ${-e} g`:e===0?`oggi`:e===1?`domani`:`tra ${e} g`}function I(e,t){let n=t.index.pendingOf(e.id);if(n){let t=S(y(),n.due_date);return`<button type="button" class="sub-rev${t<0?` is-late`:t===0?` is-today`:``}" data-open-review="${e.id}" title="Ripasso ${F(t)}: apri">↻ ${t<0?`${-t} g fa`:F(t)}</button>`}let r=t.selectionByItem.get(e.id);if(r)return`<button type="button" class="sub-rev" data-open-review="${e.id}" title="${r.first_review_generated?`Nessun ripasso in programma`:`Il primo ripasso parte quando lo segni come «Studiato»`}">↻ ${r.first_review_generated?`fermo`:`in attesa`}</button>`;let i=t.suggestionByItem.get(e.id);return i?`<button type="button" class="sub-rev is-new" data-start-review="${e.id}" title="${b(`${i.reasons.join(`, `)}. Primo ripasso ${F(S(y(),i.due_date))}`)}">+ Ripasso</button>`:``}function L(e,t,n){let r=n.addingPointTo===e.id;return!t.length&&!r?``:`
    <ul class="sub-points">
      ${t.map(e=>`
        <li class="${e.is_known?`known`:``}">
          <label title="Spunta quando la sai">
            <input type="checkbox" data-point-known="${e.id}" ${e.is_known?`checked`:``} />
            <span>${b(e.text)}</span>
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
  `}var R=e=>/^https:\/\//i.test(String(e));function z(e){return e.filter(e=>R(e.url)).map(e=>`<li><a href="${b(e.url)}" target="_blank" rel="noopener noreferrer">${b(e.title)}</a></li>`).join(``)}function B(e,t){if(t=(t||[]).filter(e=>R(e.url)),!t.length)return``;if(t.length===1){let e=t[0];return`<a class="sub-pdf-direct" href="${b(e.url)}" target="_blank" rel="noopener noreferrer" title="Apri il PDF: ${b(e.title)}" aria-label="Apri il PDF ${b(e.title)}">📄</a>`}return`
    <details class="sub-pdf">
      <summary title="${t.length===1?`Apri il PDF`:`${t.length} PDF`}" aria-label="PDF di ${b(e.title)}">📄${t.length>1?`<small>${t.length}</small>`:``}</summary>
      <ul class="sub-pdf-list">${z(t)}</ul>
    </details>`}var V=[{id:`teoria`,label:`Domande di teoria e quesiti`},{id:`esercizi`,label:`Esercizi`},{id:`esami`,label:`Esami`},{id:`guide`,label:`Formulari e guide`},{id:null,label:`Altro`}];function je(e){if(!e?.length)return``;let t=new Set(V.map(e=>e.id).filter(Boolean)),n=V.map(n=>({...n,files:e.filter(e=>n.id?e.category===n.id:!t.has(e.category))})).filter(e=>e.files.length);return`
    <details class="prog-material">
      <summary>📄 Materiale d'esame <span class="muted">${e.length}</span></summary>
      <div class="prog-material-groups">
        ${n.map(e=>`
          <section>
            <h4>${b(e.label)}</h4>
            <ul class="sub-pdf-list">${z(e.files)}</ul>
          </section>`).join(``)}
      </div>
    </details>`}function H(e,t,n=0){if(t.visible&&!t.visible.has(e.id))return``;let r=e.children.length>0,i=r?m(e):h(e),a=t.pointsByItem.get(e.id)||[],{personalNote:o,extraNotes:s}=N(t.annotationsByItem.get(e.id)||[]),c=a.length>0||!!o||s.length>0,l=!t.visible&&t.addingPointTo!==e.id&&t.collapsed.has(e.id),u=a.filter(e=>e.is_known).length,d=a.length?u?`${u}/${a.length}`:a.length:`+`;return`
    <li class="${l?`collapsed`:``}">
      <div class="node-row${n?` is-sub`:``}" ${t.isEditing?`draggable="true"`:``} data-id="${e.id}">
        ${t.isEditing?`<span class="grip" title="Trascina per spostare">⠿</span>`:``}
        ${r||c?`<button type="button" class="ghost toggle" data-toggle="${e.id}" aria-expanded="${!l}" aria-label="${l?`Apri`:`Chiudi`} ${b(e.title)}">▾</button>`:`<span class="toggle-spacer"></span>`}
        <button type="button" class="node-title" data-open-item="${e.id}">
          ${b(e.title)}${e.kind===`topic`?``:` <small>${b(O(e.kind))}</small>`}
        </button>
        <div class="sub-row-right">
          ${I(e,t)}
          ${e.obsidian_path?`<a class="sub-obsidian" href="${b(E(e.obsidian_path))}" title="Apri la nota in Obsidian: ${b(e.obsidian_path)}" aria-label="Apri in Obsidian la nota di ${b(e.title)}">◆</a>`:``}
          ${B(e,t.filesByItem?.get(e.id))}
          <button type="button" class="sub-count${a.length?` has-points`:``}" data-add-point="${e.id}" title="${a.length?`${a.length} voci nell’elenco, ${u} già sapute. Aggiungine un’altra`:`Crea un elenco (es. le definizioni)`}" aria-label="Aggiungi voce all’elenco di ${b(e.title)}">☰ ${d}</button>
          ${r?j(i):`${e.completion_pct==null?``:`<span class="sub-pct" title="Percentuale impostata a mano o dal voto di una sessione">${i}%</span>`}
                <select class="sub-status-select" data-status="${e.id}" style="--sc:${_(i)}" aria-label="Stato di ${b(e.title)}">${k(e.status)}</select>`}
          ${t.isEditing?`<button type="button" class="ghost sub-row-btn" data-add="${e.id}" title="Aggiungi sotto-argomento">+</button>
                 <button type="button" class="ghost sub-row-btn" data-del="${e.id}" title="Elimina">✕</button>`:``}
        </div>
      </div>
      <div class="sub-details">
        ${o?`<button type="button" class="sub-note" data-open-item="${e.id}" title="Modifica la nota">${b(o.content.trim())}</button>`:``}
        ${L(e,a,t)}
        ${s.map(e=>`<a class="sub-note${e.is_resolved?` done`:``}" href="#annotazioni" title="Apri le annotazioni"><span class="badge">${P[e.kind]}</span> ${b(e.content)}</a>`).join(``)}
      </div>
      ${r?`<ul class="tree">${e.children.map(e=>H(e,t,n+1)).join(``)}</ul>`:``}
    </li>`}function Me({subject:e,roots:t,showAddRoot:n,ctx:r}){let i=t.map(e=>H(e,r)).join(``);return`
    ${je(r.materialBySubject?.get(e.id))}
    ${n||r.isEditing?`<form class="prog-inline-add-box prog-add-root" data-parent="" data-subject-id="${e.id}">
            <input name="title" placeholder="Nuovo argomento (es. Limiti)" aria-label="Nuovo argomento" required />
            <select name="kind" aria-label="Tipo">${D(`topic`)}</select>
            <button type="submit">Aggiungi</button>
          </form>`:``}
    ${i.trim()?`<ul class="tree root">${i}</ul>`:`<p class="muted prog-empty">${t.length?`Nessun argomento con questo filtro.`:`Nessun argomento. Premi <strong>+ Argomento</strong> per aggiungere il primo.`}</p>`}
  `}function U(e,t,n){return`
    <div class="sub-list-box">
      <span class="sub-field-lbl">Elenco (definizioni, proprietà, funzioni…)</span>
      ${t.length?`<ul class="sub-checklist">
              ${t.map(e=>n===e.id?`<li class="sub-check-item">
                        <form class="row sub-inline-edit-form" data-edit-point-form="${e.id}">
                          <input type="text" name="text" value="${b(e.text)}" required aria-label="Modifica voce" />
                          <button type="submit" class="day-mini-btn">Salva</button>
                          <button type="button" class="ghost day-mini-btn" data-cancel-edit>Annulla</button>
                        </form>
                      </li>`:`<li class="sub-check-item${e.is_known?` known`:``}">
                        <label title="Spunta quando la sai">
                          <input type="checkbox" data-point-known="${e.id}" ${e.is_known?`checked`:``} />
                          <span>${b(e.text)}</span>
                        </label>
                        <button type="button" class="ghost day-mini-btn" data-edit="${e.id}" aria-label="Modifica voce">✎</button>
                        <button type="button" class="ghost day-mini-btn" data-del-point="${e.id}" aria-label="Elimina voce">✕</button>
                      </li>`).join(``)}
            </ul>`:`<p class="muted sub-empty-note">Nessuna voce. Resta solo nel Programma e ti viene riproposta durante i ripassi.</p>`}
      <form id="sub-points-form" class="sub-points-form" data-item="${e.id}">
        <textarea name="text" rows="2" placeholder="Una voce per riga: puoi incollare un elenco intero" aria-label="Nuove voci" required></textarea>
        <button type="submit" class="ghost">+ Aggiungi</button>
      </form>
    </div>
  `}function W(e,t,n){return`
    <form id="sub-personal-note-form" class="stack" data-note-item="${e.id}" data-note-id="${t?.id||``}">
      <label class="sub-field-lbl" for="sub-personal-note-input">Nota personale</label>
      <textarea id="sub-personal-note-input" name="content" rows="3" placeholder="Scrivi qui le tue note per questo argomento…">${b(t?.content||``)}</textarea>
      <div class="row"><button type="submit">Salva nota</button></div>
    </form>
    ${n.length?`<div class="sub-list-box">
            <span class="sub-field-lbl">Annotazioni collegate</span>
            <ul class="sub-checklist">
              ${n.map(e=>`
                <li class="sub-check-item${e.is_resolved?` known`:``}">
                  <span class="sub-extra-text"><span class="badge">${P[e.kind]}</span> ${b(e.content)}</span>
                  ${e.kind===`deepen`?`<button type="button" class="ghost day-mini-btn" data-resolve="${e.id}" data-resolved="${e.is_resolved?`1`:``}">${e.is_resolved?`Risolto ✓`:`Risolvi`}</button>`:``}
                </li>`).join(``)}
            </ul>
            <a href="#annotazioni" class="home-ov-link">Modificale nelle Annotazioni ›</a>
          </div>`:``}
  `}function G(e,t){let n=t.index.pendingOf(e.id),r=t.selectionByItem.get(e.id),{memory:i,recall:a,startDate:o,canStart:s}=t.reviewOf(e),c=t.index.reviewsOf(e.id).map(e=>e.rating).filter(e=>e!=null),l=n?S(y(),n.due_date):null,u=[n&&`Prossimo ripasso ${F(l)}`,i&&`memoria stimata ${i.pct}%`,c.length?`voti: ${c.slice(-5).join(`, `)}`:`mai ripassato`].filter(Boolean);return`
    <p class="muted sub-rev-facts">${b(u.join(` · `))}</p>
    ${x(a,e.id)}
    ${n?`<form class="rev-complete-form" data-rev-complete="${n.id}">
            <fieldset class="rev-rate">
              <legend class="muted">Com’è andata?</legend>
              ${C.map(e=>`
                <label>
                  <input type="radio" name="rating" value="${e.value}" required />
                  <span><b>${e.value}</b> ${e.label}</span>
                </label>`).join(``)}
            </fieldset>
            <div class="rev-finish">
              <input type="text" name="notes" placeholder="Note (facoltative)" aria-label="Note" />
              <button type="submit">Completa</button>
            </div>
            <small class="muted" data-rev-next aria-live="polite">Il voto decide la data del prossimo ripasso.</small>
          </form>`:s||r?.first_review_generated?`<form class="row sub-rev-start" data-rev-start="${e.id}">
              <label class="sub-field-col"><span class="sub-field-lbl">Primo ripasso</span>
                <input type="date" name="due_date" value="${o}" min="${y()}" required />
              </label>
              <button type="submit">Metti nei ripassi</button>
            </form>`:r?`<p class="muted">È tra gli argomenti seguiti: il primo ripasso parte da solo quando lo segni come «Studiato».</p>`:`<p class="muted">Non risulta ancora studiato. Puoi seguirlo da ora: il primo ripasso parte da solo quando lo segni come «Studiato».</p>
               <button type="button" data-follow="${e.id}">Segui nei ripassi</button>`}
    <div class="row sub-rev-end">
      <a href="#ripassi" class="home-ov-link">Tutti i ripassi ›</a>
      ${r?`<button type="button" class="ghost sub-danger-btn" data-unfollow="${e.id}">Togli dai ripassi</button>`:``}
    </div>
  `}function K(e,t,n){let r=e.children.length>0,i=g.find(t=>t.id===e.status)?.pct??0;return`
    <form id="sub-rename-form" class="row" data-rename="${e.id}">
      <input type="text" name="title" value="${b(e.title)}" placeholder="Titolo argomento" aria-label="Titolo" required />
      <select name="kind" aria-label="Tipo">${D(e.kind)}</select>
      <button type="submit">Salva</button>
    </form>

    ${r?`<div class="sub-list-box">
            <span class="sub-field-lbl">Segna tutti i sotto-argomenti come (ora ${n}%)</span>
            <div class="sub-quick-pills">
              ${g.map(t=>`<button type="button" class="ghost sub-qpill" data-bulk-status="${e.id}" data-val="${t.id}" style="--qc:${_(t.pct)}">${b(t.label)}</button>`).join(``)}
            </div>
          </div>`:`<div class="sub-status-grid">
            <label class="sub-field-col">
              <span class="sub-field-lbl">Stato</span>
              <select data-status="${e.id}" aria-label="Stato">${k(e.status)}</select>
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
        <select name="kind" aria-label="Tipo">${D(`topic`)}</select>
        <button type="submit" class="ghost">+ Aggiungi</button>
      </form>
    </div>

    <div class="sub-danger-row">
      <button type="button" class="ghost sub-danger-btn" data-del="${e.id}">Elimina argomento</button>
    </div>
  `}var q=[{id:`notes`,label:`Elenco e note`},{id:`review`,label:`Ripasso`},{id:`settings`,label:`Modifica e stato`}];function Ne({node:e,subject:t,modalTab:n,editingId:r,ctx:i}){if(!e||!t)return``;let a=e.children.length?m(e):h(e),{personalNote:o,extraNotes:s}=N(i.annotationsByItem.get(e.id)||[]),c=n===`review`?G(e,i):n===`settings`?K(e,t,a):U(e,i.pointsByItem.get(e.id)||[],r)+W(e,o,s);return`
    <div class="sub-modal-backdrop" data-modal-backdrop>
      <div class="sub-modal card" role="dialog" aria-modal="true" aria-labelledby="sub-modal-title" tabindex="-1" style="--subj:${b(t.color)};border-color:${b(t.color)}">
        <div class="sub-modal-head">
          <div class="sub-modal-title-wrap">
            <h2 id="sub-modal-title">${b(e.title)}</h2>
            <span class="badge">${b(O(e.kind))}</span>
            <span class="badge" style="border-color:${b(t.color)}">${b(t.name)}</span>
          </div>
          <div class="sub-modal-head-right">
            ${j(a)}
            <button type="button" class="ghost sub-row-btn" data-modal-close aria-label="Chiudi">✕</button>
          </div>
        </div>
        <div class="sub-tabs">
          ${q.map(e=>`<button type="button" class="ghost sub-tab${n===e.id?` active`:``}" data-tab="${e.id}" aria-pressed="${n===e.id}">${e.label}</button>`).join(``)}
        </div>
        ${i.error?`<p class="tt-err" role="alert">${b(i.error)}</p>`:``}
        <div class="sub-modal-body stack">${c}</div>
      </div>
    </div>
  `}var Pe=[`#4f8cff`,`#e0a0dc`,`#f4c6aa`,`#7fd6a0`,`#f2d35c`,`#ff7b7b`,`#5fd0d0`,`#a98bff`],J=`sm-prog-collapsed`,Fe=[{id:`all`,label:`Tutto`},{id:`todo`,label:`Da finire`},{id:`review`,label:`Da ripassare`},{id:`suggest`,label:`Da mettere nei ripassi`}];function Ie(){try{return new Set(JSON.parse(localStorage.getItem(J)||`[]`))}catch{return new Set}}function Y(e){try{localStorage.setItem(J,JSON.stringify([...e]))}catch{}}async function Le(m,g=null){m.innerHTML=`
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
  `;let v=m.querySelector(`.prog-page`),x=v.querySelector(`#prog-status`),C=v.querySelector(`#prog-body`),T={semesterId:null,focusSubjectId:g,showAddSubject:!1,manageSubjects:!1,collapsedSubjects:Ie(),collapsedNodesBySubject:new Map,editingSubjects:new Set,addingRootSubjects:new Set,filter:`all`,search:``,addingPointTo:null,modalSubjectId:null,modalItemId:null,modalTab:`notes`,editingId:null,error:``,subjects:[],items:[],selections:[],reviews:[],sessions:[],exams:[],annotations:[],points:[],files:[],intervals:{low:1,mid:3,high:7},rootsBySubject:new Map,byIdBySubject:new Map};g&&T.collapsedSubjects.has(g)&&(T.collapsedSubjects.delete(g),Y(T.collapsedSubjects));let E=e=>(T.collapsedNodesBySubject.has(e)||T.collapsedNodesBySubject.set(e,ke(e)),T.collapsedNodesBySubject.get(e)),O=()=>T.subjects.map(e=>e.id),k={items:()=>ue(O()),annotations:()=>s(O()),points:l,files:ne,selections:oe,reviews:le,sessions:ae,exams:d},j=[`selections`,`reviews`];async function M(e){await Promise.all(e.map(async e=>{T[e]=await k[e]()})),e.includes(`items`)&&P()}async function N(){let e=await fe(T.semesterId);if(T.focusSubjectId&&!e.some(e=>e.id===T.focusSubjectId)){let t=await a(T.focusSubjectId).catch(()=>null);t&&(e=[...e,t])}T.subjects=e}function P(){T.rootsBySubject=new Map,T.byIdBySubject=new Map;for(let e of T.subjects){let t=_e(T.items.filter(t=>t.subject_id===e.id)),n=new Map,r=e=>e.forEach(e=>{n.set(e.id,e),r(e.children)});r(t),T.rootsBySubject.set(e.id,t),T.byIdBySubject.set(e.id,n)}T.modalItemId&&!F(T.modalItemId)&&K()}let F=e=>{for(let t of T.byIdBySubject.values())if(t.has(e))return t.get(e);return null};function I(){let e=y(),t=Ee(T),n=Ce(T.reviews,e),r=Oe(Te({items:T.items,selections:T.selections,exams:T.exams,eligible:f,index:t,today:e}),n,e),i=new Map;for(let e of T.annotations)e.program_item_id&&(i.has(e.program_item_id)||i.set(e.program_item_id,[]),i.get(e.program_item_id).push(e));let a=new Map(r.map(e=>[e.item.id,e])),o=xe(T.points),s=new Map,c=new Map;for(let e of T.files){let t=e.program_item_id?s:c,n=e.program_item_id||e.subject_id;t.has(n)||t.set(n,[]),t.get(n).push(e)}return{filesByItem:s,materialBySubject:c,today:e,index:t,load:n,suggestionByItem:a,annotationsByItem:i,pointsByItem:o,examDates:Se(T.exams,e),selectionByItem:new Map(T.selections.map(e=>[e.program_item_id,e])),isDue:n=>{let r=t.pendingOf(n);return!!r&&r.due_date<=e},reviewOf:n=>({memory:we(n,t,e),recall:be(n.id,T.items,o),startDate:a.get(n.id)?.due_date||ve(e,T.intervals.low),canStart:t.inSession(n.id)||A(n).every(e=>f.has(e.status))})}}let L=null;function R(e){let t=T.search.trim().toLowerCase();if(T.filter===`all`&&!t)return null;let n=e=>T.filter===`todo`?!e.children.length&&h(e)<100:T.filter===`review`?L.isDue(e.id):T.filter!==`suggest`||L.suggestionByItem.has(e.id),r=e=>!t||e.title.toLowerCase().includes(t)||(L.pointsByItem.get(e.id)||[]).some(e=>e.text.toLowerCase().includes(t))||(L.filesByItem.get(e.id)||[]).some(e=>e.title.toLowerCase().includes(t)),i=new Set,a=(e,o,s)=>{let c=n(e)||o&&T.filter!==`todo`,l=r(e)||s&&!!t,u=e.children.map(e=>a(e,c,l)).some(Boolean),d=c&&l||u;return d&&i.add(e.id),d};return e.forEach(e=>a(e,!1,!1)),i}function z(){let e=T.subjects.flatMap(e=>T.rootsBySubject.get(e.id).flatMap(A)),t=T.subjects.map(e=>ge(T.rootsBySubject.get(e.id))).filter(e=>e!=null),n=t.length?Math.round(t.reduce((e,t)=>e+t,0)/t.length):0,r=T.items.map(e=>e.id),i={todo:e.filter(e=>h(e)<100).length,review:r.filter(L.isDue).length,suggest:L.suggestionByItem.size},a=T.points.filter(e=>F(e.item_id)),o=v.querySelector(`#prog-stats`);o.hidden=!T.subjects.length,o.innerHTML=`
      <span><strong>${n}%</strong> avanzamento medio</span>
      <span><strong>${e.length-i.todo}/${e.length}</strong> argomenti completati</span>
      <span><strong class="${i.review?`home-warn`:``}">${i.review}</strong> da ripassare</span>
      <span><strong>${a.filter(e=>e.is_known).length}/${a.length}</strong> voci che sai già</span>
    `,v.querySelector(`#prog-filters`).innerHTML=Fe.map(e=>`<button type="button" class="td-chip${e.id===T.filter?` active`:``}" data-filter="${e.id}" aria-pressed="${e.id===T.filter}">${e.label}${e.id===`all`?``:` <b>${i[e.id]}</b>`}</button>`).join(``);let s=v.querySelector(`#prog-manage-toggle`);s.textContent=T.manageSubjects?`Fine`:`Gestisci`,s.classList.toggle(`active`,T.manageSubjects),v.querySelector(`#prog-add-toggle`).classList.toggle(`active`,T.showAddSubject);let c=v.querySelector(`#prog-toggle-all`);c.hidden=!T.subjects.length,c.textContent=B()?`Comprimi tutto`:`Espandi tutto`}let B=()=>T.subjects.every(e=>!T.collapsedSubjects.has(e.id));function V(){return`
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
            ${Pe.map((e,t)=>`
              <label class="swatch" style="background:${e}">
                <input type="radio" name="color" value="${e}" ${t===0?`checked`:``} />
              </label>`).join(``)}
          </div>
          <button type="submit">Aggiungi materia</button>
        </form>
      </section>
    `}function je(e){let t=T.rootsBySubject.get(e.id)||[],n=R(t),r=!!n||!T.collapsedSubjects.has(e.id),i=T.editingSubjects.has(e.id),a=T.addingRootSubjects.has(e.id),o=ge(t),s=[...T.byIdBySubject.get(e.id).keys()].filter(L.isDue).length,c=L.examDates.get(e.id),l=c?S(L.today,c):null,u=[e.cfu&&`${e.cfu} CFU`,c&&(l===0?`esame oggi`:l===1?`esame domani`:`esame tra ${l} g`)].filter(Boolean);return`
      <article
        class="card prog-card${r?` is-open`:``}${i?` is-editing`:``}"
        id="prog-card-${e.id}"
        data-subject-card="${e.id}"
        style="--subj:${b(e.color)}; border-color: color-mix(in srgb, ${b(e.color)} 55%, var(--border))"
      >
        <div class="prog-card-head">
          <div class="prog-card-head-top">
            <button type="button" class="prog-card-toggle" data-subj-toggle="${e.id}" aria-expanded="${r}">
              <span class="prog-chevron" aria-hidden="true">▾</span>
              <span class="dot" style="background:${b(e.color)}"></span>
              <span class="prog-card-title">${b(e.name)}</span>
            </button>
            <span class="pct" style="color:${o==null?`var(--muted)`:_(o)}">${o==null?`—`:o+`%`}</span>
          </div>
          <div class="prog-card-sub">
            <span class="muted">${b(u.join(` · `))}</span>
            ${s?`<a href="#ripassi" class="badge badge-late">${s} da ripassare</a>`:``}
            <div class="prog-card-actions">
              ${/^https?:\/\//i.test(e.drive_url||``)?`<a href="${b(e.drive_url)}" class="prog-drive-link" target="_blank" rel="noopener noreferrer">Drive</a>`:``}
              <button type="button" class="ghost sub-top-btn${a?` active`:``}" data-subj-add-root="${e.id}">+ Argomento</button>
              <button type="button" class="ghost sub-top-btn${i?` active`:``}" data-subj-edit="${e.id}" title="Riordina, aggiungi ed elimina">${i?`Fine`:`Modifica`}</button>
              ${T.manageSubjects?`<button type="button" class="ghost sub-row-btn sub-danger-btn" data-del-subject="${e.id}" aria-label="Elimina materia" title="Elimina materia">✕</button>`:``}
            </div>
          </div>
          <div class="bar"><span style="width:${o??0}%; background:${_(o??0)}"></span></div>
        </div>
        ${r?`<div class="prog-card-body">${Me({subject:e,roots:t,showAddRoot:a,ctx:{...L,visible:n,isEditing:i,collapsed:E(e.id),addingPointTo:T.addingPointTo}})}</div>`:``}
      </article>
    `}let H=null;function U({preserveScroll:e=!0}={}){if(!C.isConnected)return;let t=window.scrollY,n=C.querySelector(`.sub-modal`),r=n?.scrollTop||0,i=C.querySelector(`#sub-personal-note-input`),a=i&&i.value!==i.defaultValue?{item:i.form.dataset.noteItem,text:i.value}:null;L=I(),z();let o=T.subjects.find(e=>e.id===T.modalSubjectId);if(C.innerHTML=`
      ${T.showAddSubject?V():``}
      ${T.error?`<p class="tt-err" role="alert">${b(T.error)}</p>`:``}
      ${T.subjects.length?`<div class="prog-grid">${T.subjects.map(je).join(``)}</div>`:`<section class="card"><p class="muted">Nessuna materia. Premi <strong>+ Materia</strong> in alto per aggiungere la prima.</p></section>`}
      ${Ne({node:T.modalItemId?F(T.modalItemId):null,subject:o,modalTab:T.modalTab,editingId:T.editingId,ctx:{...L,error:T.error}})}
    `,a&&a.item===T.modalItemId){let e=C.querySelector(`#sub-personal-note-input`);e&&(e.value=a.text)}let s=C.querySelector(`.sub-modal`);s&&(s.scrollTop=r),e&&window.scrollTo(0,t),s&&!n?(H=T.modalItemId,s.focus({preventScroll:!0})):!s&&n&&H&&(C.querySelector(`[data-open-item="${H}"]`)?.focus({preventScroll:!0}),H=null)}let W=async(e,t)=>{T.error=``;try{await e(),await M(t)}catch(e){T.error=`Errore: `+e.message}return U(),!T.error};function G(e,t){T.modalSubjectId=F(e)?.subject_id||null,T.modalItemId=e,T.modalTab=t,T.editingId=null,T.error=``,U()}function K(){T.modalItemId=null,T.modalSubjectId=null,T.editingId=null}let q=(e,t)=>t?T.byIdBySubject.get(e)?.get(t)?.children||[]:T.rootsBySubject.get(e)||[],J=(e,t,n)=>{let r=T.byIdBySubject.get(e);if(!r)return!1;for(let e=r.get(t);e;e=r.get(e.parent_id))if(e.id===n)return!0;return!1};async function Le(t,n,r,i){let a=T.byIdBySubject.get(t),o=a?.get(n),s=a?.get(r);if(!o||!s)return;let c=i===`inside`?r:s.parent_id??null,l=q(t,c).filter(e=>e.id!==n),u=l.length;i!==`inside`&&(u=l.findIndex(e=>e.id===r)+ +(i===`after`)),l.splice(u,0,o),await Promise.all(l.map((t,r)=>t.id===n?e(t.id,{parent_id:c,position:r}):t.position===r?null:e(t.id,{position:r})))}async function Re(e){await n(e.id)}async function ze(e){await t(e),T.collapsedSubjects.delete(e),T.editingSubjects.delete(e),T.addingRootSubjects.delete(e),Y(T.collapsedSubjects),await N()}async function Be(t,n){await e(t,{status:n,completion_pct:null}),await se(t,n,T.intervals.low).catch(()=>null)}let Ve=(e,t)=>De({review:e,rating:t,index:L.index,load:L.load,examDate:L.examDates.get(e.program_items?.subject_id),intervals:T.intervals,today:L.today}),He=(e,t)=>{let n=L.selectionByItem.get(e)?.review_type||(F(e).kind===`exercise`?`exercises`:`theory`);return W(()=>ee([{program_item_id:e,review_type:n,due_date:t}]),j)};v.querySelector(`#prog-search`).oninput=e=>{T.search=e.target.value,U()},v.querySelector(`#prog-filters`).onclick=e=>{let t=e.target.closest(`[data-filter]`);t&&(T.filter=t.dataset.filter,U())},v.querySelector(`#prog-add-toggle`).onclick=()=>{T.showAddSubject=!T.showAddSubject,U(),T.showAddSubject&&C.querySelector(`#subject-form input[name="name"]`)?.focus()},v.querySelector(`#prog-manage-toggle`).onclick=()=>{T.manageSubjects=!T.manageSubjects,U()},v.querySelector(`#prog-toggle-all`).onclick=()=>{B()?T.subjects.forEach(e=>T.collapsedSubjects.add(e.id)):T.collapsedSubjects.clear(),Y(T.collapsedSubjects),U()};async function Ue(e,t,n){let r=ye(t);r.length&&await W(()=>u(e,r),[`points`])&&C.querySelector(n)?.focus({preventScroll:!0})}C.onsubmit=t=>{t.preventDefault();let n=t.target,r=n.querySelector(`[type="submit"]`),i=()=>{r&&(r.disabled=!0)};if(n.id===`subject-form`)return i(),W(async()=>{let e=await te(T.semesterId,{name:n.name.value.trim(),color:n.color.value,cfu:n.cfu.value?Number(n.cfu.value):null,drive_url:n.drive_url.value.trim()||null});e?.id&&(T.collapsedSubjects.delete(e.id),Y(T.collapsedSubjects)),T.showAddSubject=!1,await N()},[`items`]);if(n.id===`sub-personal-note-form`){let{noteItem:e,noteId:t}=n.dataset,r=n.elements.content.value.trim();return i(),W(async()=>{r?t?await c(t,{content:r}):await ce({note_date:y(),subject_id:F(e).subject_id,program_item_id:e,kind:`general`,content:r}):t&&await pe(t),n.elements.content.defaultValue=n.elements.content.value},[`annotations`])}if(n.dataset.addPointForm)return i(),Ue(n.dataset.addPointForm,n.elements.text.value,`[data-add-point-form] input`);if(n.id===`sub-points-form`)return i(),Ue(n.dataset.item,n.elements.text.value,`#sub-points-form textarea`);if(n.dataset.editPointForm){let e=n.elements.text.value.trim();return e?W(async()=>{await p(n.dataset.editPointForm,{text:e}),T.editingId=null},[`points`]):void 0}if(n.dataset.revComplete){let e=T.reviews.find(e=>e.id===n.dataset.revComplete),t=Number(n.elements.rating.value);return i(),W(()=>me(e,{rating:t,notes:n.elements.notes.value.trim()||null,nextDate:Ve(e,t).date}),j)}if(n.dataset.revStart)return i(),He(n.dataset.revStart,n.elements.due_date.value);if(n.id===`sub-rename-form`){let t=n.elements.title.value.trim();return t?W(()=>e(n.dataset.rename,{title:t,kind:n.elements.kind.value}),[`items`]):void 0}if(n.dataset.parent!==void 0){let e=n.dataset.parent||null,t=n.dataset.subjectId,r=n.elements.title.value.trim();return r?(i(),W(()=>de(t,e,r,n.elements.kind.value,q(t,e).length),[`items`]).then(()=>{let n=e?`.sub-modal [data-parent="${e}"] input`:`[data-subject-card="${t}"] .prog-add-root input`;C.querySelector(n)?.focus({preventScroll:!0})})):void 0}};let We={subjToggle(e){T.collapsedSubjects.delete(e)||T.collapsedSubjects.add(e),Y(T.collapsedSubjects),U()},subjAddRoot(e){let t=T.collapsedSubjects.delete(e);t&&Y(T.collapsedSubjects),(t||!T.addingRootSubjects.delete(e))&&T.addingRootSubjects.add(e),U(),C.querySelector(`[data-subject-card="${e}"] .prog-add-root input`)?.focus()},subjEdit(e){let t=T.collapsedSubjects.delete(e);t&&Y(T.collapsedSubjects),(t||!T.editingSubjects.delete(e))&&T.editingSubjects.add(e),U()},async delSubject(e){await w(`Eliminare la materia? Verranno eliminati anche argomenti, elenchi e dati collegati.`)&&W(()=>ze(e),[`items`,`annotations`,`points`,`exams`,`sessions`,...j])},toggle(e,t){let n=t.closest(`[data-subject-card]`).dataset.subjectCard,r=E(n),i=t.closest(`li`).classList.toggle(`collapsed`);t.setAttribute(`aria-expanded`,String(!i));let a=F(e)?.title||``;t.setAttribute(`aria-label`,`${i?`Apri`:`Chiudi`} ${a}`),i?r.add(e):r.delete(e),Ae(n,r)},openItem(e){G(e,`notes`)},openReview(e){G(e,`review`)},startReview(e,t){t.disabled=!0,He(e,L.suggestionByItem.get(e).due_date)},addPoint(e){T.addingPointTo=T.addingPointTo===e?null:e,U(),C.querySelector(`[data-add-point-form] input`)?.focus({preventScroll:!0})},addPointClose(){T.addingPointTo=null,U()},tab(e){T.modalTab=e,U()},edit(e){T.editingId=e,U(),C.querySelector(`[data-edit-point-form] input`)?.focus()},cancelEdit(){T.editingId=null,U()},delPoint(e){W(()=>ie([e]),[`points`])},resolve(e,t){W(()=>c(e,{is_resolved:!t.dataset.resolved}),[`annotations`])},bulkStatus(e,t){let n=A(F(e));W(()=>Promise.all(n.map(e=>Be(e.id,t.dataset.val))),[`items`,...j])},follow(e){W(()=>r(e,F(e).kind===`exercise`?`exercises`:`theory`),j)},async unfollow(e){await w(`Togliere questo argomento dai ripassi? Si eliminano anche i ripassi già fatti e i loro voti.`)&&W(()=>re(e),j)},async del(e){await w(`Eliminare questo argomento con i suoi sotto-argomenti e i loro elenchi?`)&&W(()=>Re(F(e)),[`items`,`annotations`,`points`,...j])},add(e,t){let n=t.closest(`li`);if(n.querySelector(`:scope > .inline-add`))return;let r=document.createElement(`form`);r.className=`row inline-add`,r.dataset.parent=e,r.dataset.subjectId=F(e).subject_id,r.innerHTML=`
        <input name="title" placeholder="Nuovo sotto-argomento" aria-label="Nuovo sotto-argomento" required />
        <select name="kind" aria-label="Tipo">${D(`topic`)}</select>
        <button type="submit">Aggiungi</button>
        <button type="button" class="ghost" data-cancel>Annulla</button>
      `,n.querySelector(`.node-row`).after(r),r.elements.title.focus()},cancel(e,t){t.closest(`form`).remove()}},Ge=(e=null)=>C.querySelectorAll(`details.sub-pdf[open]`).forEach(t=>{t!==e&&(t.open=!1)});C.addEventListener(`toggle`,e=>{e.target.matches?.(`details.sub-pdf`)&&e.target.open&&Ge(e.target)},!0),v.addEventListener(`click`,e=>{e.target.closest(`details.sub-pdf`)||Ge()}),C.onclick=e=>{if(e.target.matches(`[data-modal-backdrop]`)||e.target.closest(`[data-modal-close]`)){K(),U();return}if(e.target.closest(`#prog-close-add`)){T.showAddSubject=!1,U();return}let t=e.target.closest(`button`),n=t&&Object.keys(We).find(e=>e in t.dataset);n&&We[n](t.dataset[n],t)},C.onchange=t=>{let n=t.target,{pointKnown:r,status:i,pct:a}=n.dataset;if(r)W(()=>p(r,{is_known:n.checked}),[`points`]);else if(i)W(()=>Be(i,n.value),[`items`,...j]);else if(a){let t=n.value.trim(),r=t===``?null:Math.min(100,Math.max(0,Math.round(Number(t))));W(()=>e(a,{completion_pct:r}),[`items`])}else if(n.name===`rating`){let e=n.closest(`[data-rev-complete]`),{days:t,why:r}=Ve(T.reviews.find(t=>t.id===e.dataset.revComplete),Number(n.value));e.querySelector(`[data-rev-next]`).textContent=`Prossimo ripasso tra ${t} g${r?` · ${r}`:``}`}};let X=null,Z=null,Q=()=>C.querySelectorAll(`.drop-before, .drop-after, .drop-inside`).forEach(e=>e.classList.remove(`drop-before`,`drop-after`,`drop-inside`)),Ke=(e,t)=>{let n=t.getBoundingClientRect(),r=(e.clientY-n.top)/n.height;return r<.3?`before`:r>.7?`after`:`inside`};C.ondragstart=e=>{let t=e.target.closest?.(`.node-row`),n=t?.closest(`[data-subject-card]`)?.dataset.subjectCard;t&&n&&T.editingSubjects.has(n)&&(X=t.dataset.id,Z=n,e.dataTransfer.effectAllowed=`move`,e.dataTransfer.setData(`text/plain`,X),t.classList.add(`dragging`))},C.ondragend=()=>{X=null,Z=null,C.querySelectorAll(`.dragging`).forEach(e=>e.classList.remove(`dragging`)),Q()};let qe=e=>{let t=e.target.closest?.(`.node-row`),n=t?.closest(`[data-subject-card]`)?.dataset.subjectCard;return t&&X&&n===Z&&!J(n,t.dataset.id,X)?t:null};C.ondragover=e=>{let t=qe(e);t&&(e.preventDefault(),Q(),t.classList.add(`drop-`+Ke(e,t)))},C.ondrop=e=>{let t=qe(e);if(!t)return;e.preventDefault();let n=Ke(e,t),r=X,i=Z;X=null,Z=null,Q(),W(()=>Le(i,r,t.dataset.id,n),[`items`])};let $=e=>{if(!C.isConnected){window.removeEventListener(`keydown`,$);return}if(e.key!==`Escape`)return;let t=C.querySelector(`details.sub-pdf[open]`);if(t)t.open=!1,t.querySelector(`summary`)?.focus();else{if(T.modalItemId)K();else if(T.addingPointTo)T.addingPointTo=null;else return;U()}};window.addEventListener(`keydown`,$);try{let e=await i();if(!e){x.textContent=`Prima crea l’anno accademico dalla Home.`;return}let t=await he(e.id);if(T.semesterId=t.id,await N(),await Promise.all([M([`items`,`annotations`,`points`]),...[`selections`,`reviews`,`sessions`,`exams`,`files`].map(e=>M([e]).catch(()=>null)),o().then(e=>{T.intervals=e}).catch(()=>null)]),x.textContent=`${t.name} · Anno accademico ${e.label}`,v.querySelector(`#prog-tools`).hidden=!1,U({preserveScroll:!1}),g){let e=C.querySelector(`#prog-card-${g}`);e&&(e.scrollIntoView({behavior:`smooth`,block:`start`}),e.classList.add(`prog-card-focus`),setTimeout(()=>e.classList.remove(`prog-card-focus`),1600))}}catch(e){x.textContent=`Errore: `+e.message}}export{Le as renderProgram};