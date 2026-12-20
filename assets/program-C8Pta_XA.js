import{Ct as e,N as t,O as n,Pt as r,R as i,U as a,V as o,X as s,_t as c,at as l,d as u,et as d,gt as ee,h as te,it as ne,j as re,k as ie,lt as ae,ot as oe,pt as se,r as ce,st as le,t as f,tt as ue,u as de,ut as fe,wt as p,x as pe,y as me,z as he}from"./database-ONUE4xvD.js";import{a as m,c as h,i as g,n as _,o as v,r as ge,t as y}from"./calculations-CkTRocv9.js";import{d as b,u as _e}from"./daily-Cen_V0vZ.js";import{t as x}from"./index-Ba0GNrlT.js";import{i as ve,n as ye,r as S,t as be}from"./points-SSivkt6C.js";import{a as xe,c as Se,i as Ce,l as we,n as Te,o as Ee,r as C,s as De,t as w}from"./reviews-CbAg6iw9.js";import{t as T}from"./confirm-_e689h9l.js";var E=`Dispensa 1`;function D(e){let t=String(e).replace(/\.md$/i,``);return`obsidian://open?vault=${encodeURIComponent(E)}&file=${encodeURIComponent(t)}`}function O(e){return y.map(t=>`<option value="${t.id}" ${t.id===e?`selected`:``}>${t.label}</option>`).join(``)}function k(e){return y.find(t=>t.id===e)?.label||``}function A(e){return _.map(t=>`<option value="${t.id}" ${t.id===e?`selected`:``}>${t.label}</option>`).join(``)}function j(e){return e.children?.length?e.children.flatMap(j):[e]}function M(e){let t=Math.max(0,Math.min(100,e??0)),n=v(t);return`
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
  `}var N=e=>`sm-collapsed-${e}`;function Oe(e){try{return new Set(JSON.parse(localStorage.getItem(N(e))||`[]`))}catch{return new Set}}function ke(e,t){try{localStorage.setItem(N(e),JSON.stringify([...t]))}catch{}}function P(e){let t=e.find(e=>e.kind===`general`)||null;return{personalNote:t,extraNotes:e.filter(e=>e!==t)}}var F={deepen:`Da approfondire`,lesson:`Lezione`,general:`Nota`};function I(e){return e<0?`in ritardo di ${-e} g`:e===0?`oggi`:e===1?`domani`:`tra ${e} g`}function L(e,t){let n=t.index.pendingOf(e.id);if(n){let t=C(b(),n.due_date);return`<button type="button" class="sub-rev${t<0?` is-late`:t===0?` is-today`:``}" data-open-review="${e.id}" title="Ripasso ${I(t)}: apri">↻ ${t<0?`${-t} g fa`:I(t)}</button>`}let r=t.selectionByItem.get(e.id);if(r)return`<button type="button" class="sub-rev" data-open-review="${e.id}" title="${r.first_review_generated?`Nessun ripasso in programma`:`Il primo ripasso parte quando lo segni come «Studiato»`}">↻ ${r.first_review_generated?`fermo`:`in attesa`}</button>`;let i=t.suggestionByItem.get(e.id);return i?`<button type="button" class="sub-rev is-new" data-start-review="${e.id}" title="${x(`${i.reasons.join(`, `)}. Primo ripasso ${I(C(b(),i.due_date))}`)}">+ Ripasso</button>`:``}function R(e,t,n){let r=n.addingPointTo===e.id;return!t.length&&!r?``:`
    <ul class="sub-points">
      ${t.map(e=>`
        <li class="${e.is_known?`known`:``}">
          <label title="Spunta quando la sai">
            <input type="checkbox" data-point-known="${e.id}" ${e.is_known?`checked`:``} />
            <span>${x(e.text)}</span>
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
  `}var Ae=e=>/^https:\/\//i.test(String(e));function z(e){return e.filter(e=>Ae(e.url)).map(e=>`<li><a href="${x(e.url)}" target="_blank" rel="noopener noreferrer">${x(e.title)}</a></li>`).join(``)}function B(e,t){return t?.length?`
    <details class="sub-pdf">
      <summary title="${t.length===1?`Apri il PDF`:`${t.length} PDF`}" aria-label="PDF di ${x(e.title)}">📄${t.length>1?`<small>${t.length}</small>`:``}</summary>
      <ul class="sub-pdf-list">${z(t)}</ul>
    </details>`:``}var V=[{id:`teoria`,label:`Domande di teoria e quesiti`},{id:`esercizi`,label:`Esercizi`},{id:`esami`,label:`Esami`},{id:`guide`,label:`Formulari e guide`},{id:null,label:`Altro`}];function je(e){if(!e?.length)return``;let t=new Set(V.map(e=>e.id).filter(Boolean)),n=V.map(n=>({...n,files:e.filter(e=>n.id?e.category===n.id:!t.has(e.category))})).filter(e=>e.files.length);return`
    <details class="prog-material">
      <summary>📄 Materiale d'esame <span class="muted">${e.length}</span></summary>
      <div class="prog-material-groups">
        ${n.map(e=>`
          <section>
            <h4>${x(e.label)}</h4>
            <ul class="sub-pdf-list">${z(e.files)}</ul>
          </section>`).join(``)}
      </div>
    </details>`}function H(e,t,n=0){if(t.visible&&!t.visible.has(e.id))return``;let r=e.children.length>0,i=r?m(e):g(e),a=t.pointsByItem.get(e.id)||[],{personalNote:o,extraNotes:s}=P(t.annotationsByItem.get(e.id)||[]),c=a.length>0||!!o||s.length>0,l=!t.visible&&t.addingPointTo!==e.id&&t.collapsed.has(e.id),u=a.filter(e=>e.is_known).length,d=a.length?u?`${u}/${a.length}`:a.length:`+`;return`
    <li class="${l?`collapsed`:``}">
      <div class="node-row${n?` is-sub`:``}" ${t.isEditing?`draggable="true"`:``} data-id="${e.id}">
        ${t.isEditing?`<span class="grip" title="Trascina per spostare">⠿</span>`:``}
        ${r||c?`<button type="button" class="ghost toggle" data-toggle="${e.id}" aria-expanded="${!l}" aria-label="${l?`Apri`:`Chiudi`} ${x(e.title)}">▾</button>`:`<span class="toggle-spacer"></span>`}
        <button type="button" class="node-title" data-open-item="${e.id}">
          ${x(e.title)}${e.kind===`topic`?``:` <small>${x(k(e.kind))}</small>`}
        </button>
        <div class="sub-row-right">
          ${L(e,t)}
          ${e.obsidian_path?`<a class="sub-obsidian" href="${x(D(e.obsidian_path))}" title="Apri la nota in Obsidian: ${x(e.obsidian_path)}" aria-label="Apri in Obsidian la nota di ${x(e.title)}">◆</a>`:``}
          ${B(e,t.filesByItem?.get(e.id))}
          <button type="button" class="sub-count${a.length?` has-points`:``}" data-add-point="${e.id}" title="${a.length?`${a.length} voci nell’elenco, ${u} già sapute. Aggiungine un’altra`:`Crea un elenco (es. le definizioni)`}" aria-label="Aggiungi voce all’elenco di ${x(e.title)}">☰ ${d}</button>
          ${r?M(i):`${e.completion_pct==null?``:`<span class="sub-pct" title="Percentuale impostata a mano o dal voto di una sessione">${i}%</span>`}
                <select class="sub-status-select" data-status="${e.id}" style="--sc:${v(i)}" aria-label="Stato di ${x(e.title)}">${A(e.status)}</select>`}
          ${t.isEditing?`<button type="button" class="ghost sub-row-btn" data-add="${e.id}" title="Aggiungi sotto-argomento">+</button>
                 <button type="button" class="ghost sub-row-btn" data-del="${e.id}" title="Elimina">✕</button>`:``}
        </div>
      </div>
      <div class="sub-details">
        ${o?`<button type="button" class="sub-note" data-open-item="${e.id}" title="Modifica la nota">${x(o.content.trim())}</button>`:``}
        ${R(e,a,t)}
        ${s.map(e=>`<a class="sub-note${e.is_resolved?` done`:``}" href="#annotazioni" title="Apri le annotazioni"><span class="badge">${F[e.kind]}</span> ${x(e.content)}</a>`).join(``)}
      </div>
      ${r?`<ul class="tree">${e.children.map(e=>H(e,t,n+1)).join(``)}</ul>`:``}
    </li>`}function Me({subject:e,roots:t,showAddRoot:n,ctx:r}){let i=t.map(e=>H(e,r)).join(``);return`
    ${je(r.materialBySubject?.get(e.id))}
    ${n||r.isEditing?`<form class="prog-inline-add-box prog-add-root" data-parent="" data-subject-id="${e.id}">
            <input name="title" placeholder="Nuovo argomento (es. Limiti)" aria-label="Nuovo argomento" required />
            <select name="kind" aria-label="Tipo">${O(`topic`)}</select>
            <button type="submit">Aggiungi</button>
          </form>`:``}
    ${i.trim()?`<ul class="tree root">${i}</ul>`:`<p class="muted prog-empty">${t.length?`Nessun argomento con questo filtro.`:`Nessun argomento. Premi <strong>+ Argomento</strong> per aggiungere il primo.`}</p>`}
  `}function U(e,t,n){return`
    <div class="sub-list-box">
      <span class="sub-field-lbl">Elenco (definizioni, proprietà, funzioni…)</span>
      ${t.length?`<ul class="sub-checklist">
              ${t.map(e=>n===e.id?`<li class="sub-check-item">
                        <form class="row sub-inline-edit-form" data-edit-point-form="${e.id}">
                          <input type="text" name="text" value="${x(e.text)}" required aria-label="Modifica voce" />
                          <button type="submit" class="day-mini-btn">Salva</button>
                          <button type="button" class="ghost day-mini-btn" data-cancel-edit>Annulla</button>
                        </form>
                      </li>`:`<li class="sub-check-item${e.is_known?` known`:``}">
                        <label title="Spunta quando la sai">
                          <input type="checkbox" data-point-known="${e.id}" ${e.is_known?`checked`:``} />
                          <span>${x(e.text)}</span>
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
      <textarea id="sub-personal-note-input" name="content" rows="3" placeholder="Scrivi qui le tue note per questo argomento…">${x(t?.content||``)}</textarea>
      <div class="row"><button type="submit">Salva nota</button></div>
    </form>
    ${n.length?`<div class="sub-list-box">
            <span class="sub-field-lbl">Annotazioni collegate</span>
            <ul class="sub-checklist">
              ${n.map(e=>`
                <li class="sub-check-item${e.is_resolved?` known`:``}">
                  <span class="sub-extra-text"><span class="badge">${F[e.kind]}</span> ${x(e.content)}</span>
                  ${e.kind===`deepen`?`<button type="button" class="ghost day-mini-btn" data-resolve="${e.id}" data-resolved="${e.is_resolved?`1`:``}">${e.is_resolved?`Risolto ✓`:`Risolvi`}</button>`:``}
                </li>`).join(``)}
            </ul>
            <a href="#annotazioni" class="home-ov-link">Modificale nelle Annotazioni ›</a>
          </div>`:``}
  `}function G(e,t){let n=t.index.pendingOf(e.id),r=t.selectionByItem.get(e.id),{memory:i,recall:a,startDate:o,canStart:s}=t.reviewOf(e),c=t.index.reviewsOf(e.id).map(e=>e.rating).filter(e=>e!=null),l=n?C(b(),n.due_date):null,u=[n&&`Prossimo ripasso ${I(l)}`,i&&`memoria stimata ${i.pct}%`,c.length?`voti: ${c.slice(-5).join(`, `)}`:`mai ripassato`].filter(Boolean);return`
    <p class="muted sub-rev-facts">${x(u.join(` · `))}</p>
    ${S(a,e.id)}
    ${n?`<form class="rev-complete-form" data-rev-complete="${n.id}">
            <fieldset class="rev-rate">
              <legend class="muted">Com’è andata?</legend>
              ${w.map(e=>`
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
                <input type="date" name="due_date" value="${o}" min="${b()}" required />
              </label>
              <button type="submit">Metti nei ripassi</button>
            </form>`:r?`<p class="muted">È tra gli argomenti seguiti: il primo ripasso parte da solo quando lo segni come «Studiato».</p>`:`<p class="muted">Non risulta ancora studiato. Puoi seguirlo da ora: il primo ripasso parte da solo quando lo segni come «Studiato».</p>
               <button type="button" data-follow="${e.id}">Segui nei ripassi</button>`}
    <div class="row sub-rev-end">
      <a href="#ripassi" class="home-ov-link">Tutti i ripassi ›</a>
      ${r?`<button type="button" class="ghost sub-danger-btn" data-unfollow="${e.id}">Togli dai ripassi</button>`:``}
    </div>
  `}function K(e,t,n){let r=e.children.length>0,i=_.find(t=>t.id===e.status)?.pct??0;return`
    <form id="sub-rename-form" class="row" data-rename="${e.id}">
      <input type="text" name="title" value="${x(e.title)}" placeholder="Titolo argomento" aria-label="Titolo" required />
      <select name="kind" aria-label="Tipo">${O(e.kind)}</select>
      <button type="submit">Salva</button>
    </form>

    ${r?`<div class="sub-list-box">
            <span class="sub-field-lbl">Segna tutti i sotto-argomenti come (ora ${n}%)</span>
            <div class="sub-quick-pills">
              ${_.map(t=>`<button type="button" class="ghost sub-qpill" data-bulk-status="${e.id}" data-val="${t.id}" style="--qc:${v(t.pct)}">${x(t.label)}</button>`).join(``)}
            </div>
          </div>`:`<div class="sub-status-grid">
            <label class="sub-field-col">
              <span class="sub-field-lbl">Stato</span>
              <select data-status="${e.id}" aria-label="Stato">${A(e.status)}</select>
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
        <select name="kind" aria-label="Tipo">${O(`topic`)}</select>
        <button type="submit" class="ghost">+ Aggiungi</button>
      </form>
    </div>

    <div class="sub-danger-row">
      <button type="button" class="ghost sub-danger-btn" data-del="${e.id}">Elimina argomento</button>
    </div>
  `}var q=[{id:`notes`,label:`Elenco e note`},{id:`review`,label:`Ripasso`},{id:`settings`,label:`Modifica e stato`}];function Ne({node:e,subject:t,modalTab:n,editingId:r,ctx:i}){if(!e||!t)return``;let a=e.children.length?m(e):g(e),{personalNote:o,extraNotes:s}=P(i.annotationsByItem.get(e.id)||[]),c=n===`review`?G(e,i):n===`settings`?K(e,t,a):U(e,i.pointsByItem.get(e.id)||[],r)+W(e,o,s);return`
    <div class="sub-modal-backdrop" data-modal-backdrop>
      <div class="sub-modal card" role="dialog" aria-modal="true" aria-labelledby="sub-modal-title" tabindex="-1" style="--subj:${x(t.color)};border-color:${x(t.color)}">
        <div class="sub-modal-head">
          <div class="sub-modal-title-wrap">
            <h2 id="sub-modal-title">${x(e.title)}</h2>
            <span class="badge">${x(k(e.kind))}</span>
            <span class="badge" style="border-color:${x(t.color)}">${x(t.name)}</span>
          </div>
          <div class="sub-modal-head-right">
            ${M(a)}
            <button type="button" class="ghost sub-row-btn" data-modal-close aria-label="Chiudi">✕</button>
          </div>
        </div>
        <div class="sub-tabs">
          ${q.map(e=>`<button type="button" class="ghost sub-tab${n===e.id?` active`:``}" data-tab="${e.id}" aria-pressed="${n===e.id}">${e.label}</button>`).join(``)}
        </div>
        ${i.error?`<p class="tt-err" role="alert">${x(i.error)}</p>`:``}
        <div class="sub-modal-body stack">${c}</div>
      </div>
    </div>
  `}var Pe=[`#4f8cff`,`#e0a0dc`,`#f4c6aa`,`#7fd6a0`,`#f2d35c`,`#ff7b7b`,`#5fd0d0`,`#a98bff`],J=`sm-prog-collapsed`,Fe=[{id:`all`,label:`Tutto`},{id:`todo`,label:`Da finire`},{id:`review`,label:`Da ripassare`},{id:`suggest`,label:`Da mettere nei ripassi`}];function Ie(){try{return new Set(JSON.parse(localStorage.getItem(J)||`[]`))}catch{return new Set}}function Y(e){try{localStorage.setItem(J,JSON.stringify([...e]))}catch{}}async function Le(m,_=null){m.innerHTML=`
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
          <input type="search" id="prog-search" placeholder="Cerca argomenti e definizioni…" aria-label="Cerca nel programma" />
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
  `;let y=m.querySelector(`.prog-page`),S=y.querySelector(`#prog-status`),w=y.querySelector(`#prog-body`),E={semesterId:null,focusSubjectId:_,showAddSubject:!1,manageSubjects:!1,collapsedSubjects:Ie(),collapsedNodesBySubject:new Map,editingSubjects:new Set,addingRootSubjects:new Set,filter:`all`,search:``,addingPointTo:null,modalSubjectId:null,modalItemId:null,modalTab:`notes`,editingId:null,error:``,subjects:[],items:[],selections:[],reviews:[],sessions:[],exams:[],annotations:[],points:[],files:[],intervals:{low:1,mid:3,high:7},rootsBySubject:new Map,byIdBySubject:new Map};_&&E.collapsedSubjects.has(_)&&(E.collapsedSubjects.delete(_),Y(E.collapsedSubjects));let D=e=>(E.collapsedNodesBySubject.has(e)||E.collapsedNodesBySubject.set(e,Oe(e)),E.collapsedNodesBySubject.get(e)),k=()=>E.subjects.map(e=>e.id),A={items:()=>ue(k()),annotations:()=>s(k()),points:l,files:ne,selections:oe,reviews:le,sessions:ae,exams:d},M=[`selections`,`reviews`];async function N(e){await Promise.all(e.map(async e=>{E[e]=await A[e]()})),e.includes(`items`)&&F()}async function P(){let e=await fe(E.semesterId);if(E.focusSubjectId&&!e.some(e=>e.id===E.focusSubjectId)){let t=await a(E.focusSubjectId).catch(()=>null);t&&(e=[...e,t])}E.subjects=e}function F(){E.rootsBySubject=new Map,E.byIdBySubject=new Map;for(let e of E.subjects){let t=ge(E.items.filter(t=>t.subject_id===e.id)),n=new Map,r=e=>e.forEach(e=>{n.set(e.id,e),r(e.children)});r(t),E.rootsBySubject.set(e.id,t),E.byIdBySubject.set(e.id,n)}E.modalItemId&&!I(E.modalItemId)&&K()}let I=e=>{for(let t of E.byIdBySubject.values())if(t.has(e))return t.get(e);return null};function L(){let e=b(),t=Te(E),n=Se(E.reviews,e),r=De(we({items:E.items,selections:E.selections,exams:E.exams,eligible:f,index:t,today:e}),n,e),i=new Map;for(let e of E.annotations)e.program_item_id&&(i.has(e.program_item_id)||i.set(e.program_item_id,[]),i.get(e.program_item_id).push(e));let a=new Map(r.map(e=>[e.item.id,e])),o=be(E.points),s=new Map,c=new Map;for(let e of E.files){let t=e.program_item_id?s:c,n=e.program_item_id||e.subject_id;t.has(n)||t.set(n,[]),t.get(n).push(e)}return{filesByItem:s,materialBySubject:c,today:e,index:t,load:n,suggestionByItem:a,annotationsByItem:i,pointsByItem:o,examDates:xe(E.exams,e),selectionByItem:new Map(E.selections.map(e=>[e.program_item_id,e])),isDue:n=>{let r=t.pendingOf(n);return!!r&&r.due_date<=e},reviewOf:n=>({memory:Ce(n,t,e),recall:ye(n.id,E.items,o),startDate:a.get(n.id)?.due_date||_e(e,E.intervals.low),canStart:t.inSession(n.id)||j(n).every(e=>f.has(e.status))})}}let R=null;function Ae(e){let t=E.search.trim().toLowerCase();if(E.filter===`all`&&!t)return null;let n=e=>E.filter===`todo`?!e.children.length&&g(e)<100:E.filter===`review`?R.isDue(e.id):E.filter!==`suggest`||R.suggestionByItem.has(e.id),r=e=>!t||e.title.toLowerCase().includes(t)||(R.pointsByItem.get(e.id)||[]).some(e=>e.text.toLowerCase().includes(t)),i=new Set,a=(e,o,s)=>{let c=n(e)||o&&E.filter!==`todo`,l=r(e)||s&&!!t,u=e.children.map(e=>a(e,c,l)).some(Boolean),d=c&&l||u;return d&&i.add(e.id),d};return e.forEach(e=>a(e,!1,!1)),i}function z(){let e=E.subjects.flatMap(e=>E.rootsBySubject.get(e.id).flatMap(j)),t=E.subjects.map(e=>h(E.rootsBySubject.get(e.id))).filter(e=>e!=null),n=t.length?Math.round(t.reduce((e,t)=>e+t,0)/t.length):0,r=E.items.map(e=>e.id),i={todo:e.filter(e=>g(e)<100).length,review:r.filter(R.isDue).length,suggest:R.suggestionByItem.size},a=E.points.filter(e=>I(e.item_id)),o=y.querySelector(`#prog-stats`);o.hidden=!E.subjects.length,o.innerHTML=`
      <span><strong>${n}%</strong> avanzamento medio</span>
      <span><strong>${e.length-i.todo}/${e.length}</strong> argomenti completati</span>
      <span><strong class="${i.review?`home-warn`:``}">${i.review}</strong> da ripassare</span>
      <span><strong>${a.filter(e=>e.is_known).length}/${a.length}</strong> voci che sai già</span>
    `,y.querySelector(`#prog-filters`).innerHTML=Fe.map(e=>`<button type="button" class="td-chip${e.id===E.filter?` active`:``}" data-filter="${e.id}" aria-pressed="${e.id===E.filter}">${e.label}${e.id===`all`?``:` <b>${i[e.id]}</b>`}</button>`).join(``);let s=y.querySelector(`#prog-manage-toggle`);s.textContent=E.manageSubjects?`Fine`:`Gestisci`,s.classList.toggle(`active`,E.manageSubjects),y.querySelector(`#prog-add-toggle`).classList.toggle(`active`,E.showAddSubject);let c=y.querySelector(`#prog-toggle-all`);c.hidden=!E.subjects.length,c.textContent=B()?`Comprimi tutto`:`Espandi tutto`}let B=()=>E.subjects.every(e=>!E.collapsedSubjects.has(e.id));function V(){return`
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
    `}function je(e){let t=E.rootsBySubject.get(e.id)||[],n=Ae(t),r=!!n||!E.collapsedSubjects.has(e.id),i=E.editingSubjects.has(e.id),a=E.addingRootSubjects.has(e.id),o=h(t),s=[...E.byIdBySubject.get(e.id).keys()].filter(R.isDue).length,c=R.examDates.get(e.id),l=c?C(R.today,c):null,u=[e.cfu&&`${e.cfu} CFU`,c&&(l===0?`esame oggi`:l===1?`esame domani`:`esame tra ${l} g`)].filter(Boolean);return`
      <article
        class="card prog-card${r?` is-open`:``}${i?` is-editing`:``}"
        id="prog-card-${e.id}"
        data-subject-card="${e.id}"
        style="--subj:${x(e.color)}; border-color: color-mix(in srgb, ${x(e.color)} 55%, var(--border))"
      >
        <div class="prog-card-head">
          <div class="prog-card-head-top">
            <button type="button" class="prog-card-toggle" data-subj-toggle="${e.id}" aria-expanded="${r}">
              <span class="prog-chevron" aria-hidden="true">▾</span>
              <span class="dot" style="background:${x(e.color)}"></span>
              <span class="prog-card-title">${x(e.name)}</span>
            </button>
            <span class="pct" style="color:${o==null?`var(--muted)`:v(o)}">${o==null?`—`:o+`%`}</span>
          </div>
          <div class="prog-card-sub">
            <span class="muted">${x(u.join(` · `))}</span>
            ${s?`<a href="#ripassi" class="badge badge-late">${s} da ripassare</a>`:``}
            <div class="prog-card-actions">
              ${/^https?:\/\//i.test(e.drive_url||``)?`<a href="${x(e.drive_url)}" class="prog-drive-link" target="_blank" rel="noopener noreferrer">Drive</a>`:``}
              <button type="button" class="ghost sub-top-btn${a?` active`:``}" data-subj-add-root="${e.id}">+ Argomento</button>
              <button type="button" class="ghost sub-top-btn${i?` active`:``}" data-subj-edit="${e.id}" title="Riordina, aggiungi ed elimina">${i?`Fine`:`Modifica`}</button>
              ${E.manageSubjects?`<button type="button" class="ghost sub-row-btn sub-danger-btn" data-del-subject="${e.id}" aria-label="Elimina materia" title="Elimina materia">✕</button>`:``}
            </div>
          </div>
          <div class="bar"><span style="width:${o??0}%; background:${v(o??0)}"></span></div>
        </div>
        ${r?`<div class="prog-card-body">${Me({subject:e,roots:t,showAddRoot:a,ctx:{...R,visible:n,isEditing:i,collapsed:D(e.id),addingPointTo:E.addingPointTo}})}</div>`:``}
      </article>
    `}let H=null;function U({preserveScroll:e=!0}={}){if(!w.isConnected)return;let t=window.scrollY,n=w.querySelector(`.sub-modal`),r=n?.scrollTop||0,i=w.querySelector(`#sub-personal-note-input`),a=i&&i.value!==i.defaultValue?{item:i.form.dataset.noteItem,text:i.value}:null;R=L(),z();let o=E.subjects.find(e=>e.id===E.modalSubjectId);if(w.innerHTML=`
      ${E.showAddSubject?V():``}
      ${E.error?`<p class="tt-err" role="alert">${x(E.error)}</p>`:``}
      ${E.subjects.length?`<div class="prog-grid">${E.subjects.map(je).join(``)}</div>`:`<section class="card"><p class="muted">Nessuna materia. Premi <strong>+ Materia</strong> in alto per aggiungere la prima.</p></section>`}
      ${Ne({node:E.modalItemId?I(E.modalItemId):null,subject:o,modalTab:E.modalTab,editingId:E.editingId,ctx:{...R,error:E.error}})}
    `,a&&a.item===E.modalItemId){let e=w.querySelector(`#sub-personal-note-input`);e&&(e.value=a.text)}let s=w.querySelector(`.sub-modal`);s&&(s.scrollTop=r),e&&window.scrollTo(0,t),s&&!n?(H=E.modalItemId,s.focus({preventScroll:!0})):!s&&n&&H&&(w.querySelector(`[data-open-item="${H}"]`)?.focus({preventScroll:!0}),H=null)}let W=async(e,t)=>{E.error=``;try{await e(),await N(t)}catch(e){E.error=`Errore: `+e.message}return U(),!E.error};function G(e,t){E.modalSubjectId=I(e)?.subject_id||null,E.modalItemId=e,E.modalTab=t,E.editingId=null,E.error=``,U()}function K(){E.modalItemId=null,E.modalSubjectId=null,E.editingId=null}let q=(e,t)=>t?E.byIdBySubject.get(e)?.get(t)?.children||[]:E.rootsBySubject.get(e)||[],J=(e,t,n)=>{let r=E.byIdBySubject.get(e);if(!r)return!1;for(let e=r.get(t);e;e=r.get(e.parent_id))if(e.id===n)return!0;return!1};async function Le(t,n,r,i){let a=E.byIdBySubject.get(t),o=a?.get(n),s=a?.get(r);if(!o||!s)return;let c=i===`inside`?r:s.parent_id??null,l=q(t,c).filter(e=>e.id!==n),u=l.length;i!==`inside`&&(u=l.findIndex(e=>e.id===r)+ +(i===`after`)),l.splice(u,0,o),await Promise.all(l.map((t,r)=>t.id===n?e(t.id,{parent_id:c,position:r}):t.position===r?null:e(t.id,{position:r})))}async function Re(e){await n(e.id)}async function ze(e){await t(e),E.collapsedSubjects.delete(e),E.editingSubjects.delete(e),E.addingRootSubjects.delete(e),Y(E.collapsedSubjects),await P()}async function Be(t,n){await e(t,{status:n,completion_pct:null}),await se(t,n,E.intervals.low).catch(()=>null)}let Ve=(e,t)=>Ee({review:e,rating:t,index:R.index,load:R.load,examDate:R.examDates.get(e.program_items?.subject_id),intervals:E.intervals,today:R.today}),He=(e,t)=>{let n=R.selectionByItem.get(e)?.review_type||(I(e).kind===`exercise`?`exercises`:`theory`);return W(()=>ee([{program_item_id:e,review_type:n,due_date:t}]),M)};y.querySelector(`#prog-search`).oninput=e=>{E.search=e.target.value,U()},y.querySelector(`#prog-filters`).onclick=e=>{let t=e.target.closest(`[data-filter]`);t&&(E.filter=t.dataset.filter,U())},y.querySelector(`#prog-add-toggle`).onclick=()=>{E.showAddSubject=!E.showAddSubject,U(),E.showAddSubject&&w.querySelector(`#subject-form input[name="name"]`)?.focus()},y.querySelector(`#prog-manage-toggle`).onclick=()=>{E.manageSubjects=!E.manageSubjects,U()},y.querySelector(`#prog-toggle-all`).onclick=()=>{B()?E.subjects.forEach(e=>E.collapsedSubjects.add(e.id)):E.collapsedSubjects.clear(),Y(E.collapsedSubjects),U()};async function Ue(e,t,n){let r=ve(t);r.length&&await W(()=>u(e,r),[`points`])&&w.querySelector(n)?.focus({preventScroll:!0})}w.onsubmit=t=>{t.preventDefault();let n=t.target,r=n.querySelector(`[type="submit"]`),i=()=>{r&&(r.disabled=!0)};if(n.id===`subject-form`)return i(),W(async()=>{let e=await te(E.semesterId,{name:n.name.value.trim(),color:n.color.value,cfu:n.cfu.value?Number(n.cfu.value):null,drive_url:n.drive_url.value.trim()||null});e?.id&&(E.collapsedSubjects.delete(e.id),Y(E.collapsedSubjects)),E.showAddSubject=!1,await P()},[`items`]);if(n.id===`sub-personal-note-form`){let{noteItem:e,noteId:t}=n.dataset,r=n.elements.content.value.trim();return i(),W(async()=>{r?t?await c(t,{content:r}):await ce({note_date:b(),subject_id:I(e).subject_id,program_item_id:e,kind:`general`,content:r}):t&&await pe(t),n.elements.content.defaultValue=n.elements.content.value},[`annotations`])}if(n.dataset.addPointForm)return i(),Ue(n.dataset.addPointForm,n.elements.text.value,`[data-add-point-form] input`);if(n.id===`sub-points-form`)return i(),Ue(n.dataset.item,n.elements.text.value,`#sub-points-form textarea`);if(n.dataset.editPointForm){let e=n.elements.text.value.trim();return e?W(async()=>{await p(n.dataset.editPointForm,{text:e}),E.editingId=null},[`points`]):void 0}if(n.dataset.revComplete){let e=E.reviews.find(e=>e.id===n.dataset.revComplete),t=Number(n.elements.rating.value);return i(),W(()=>me(e,{rating:t,notes:n.elements.notes.value.trim()||null,nextDate:Ve(e,t).date}),M)}if(n.dataset.revStart)return i(),He(n.dataset.revStart,n.elements.due_date.value);if(n.id===`sub-rename-form`){let t=n.elements.title.value.trim();return t?W(()=>e(n.dataset.rename,{title:t,kind:n.elements.kind.value}),[`items`]):void 0}if(n.dataset.parent!==void 0){let e=n.dataset.parent||null,t=n.dataset.subjectId,r=n.elements.title.value.trim();return r?(i(),W(()=>de(t,e,r,n.elements.kind.value,q(t,e).length),[`items`]).then(()=>{let n=e?`.sub-modal [data-parent="${e}"] input`:`[data-subject-card="${t}"] .prog-add-root input`;w.querySelector(n)?.focus({preventScroll:!0})})):void 0}};let We={subjToggle(e){E.collapsedSubjects.delete(e)||E.collapsedSubjects.add(e),Y(E.collapsedSubjects),U()},subjAddRoot(e){let t=E.collapsedSubjects.delete(e);t&&Y(E.collapsedSubjects),(t||!E.addingRootSubjects.delete(e))&&E.addingRootSubjects.add(e),U(),w.querySelector(`[data-subject-card="${e}"] .prog-add-root input`)?.focus()},subjEdit(e){let t=E.collapsedSubjects.delete(e);t&&Y(E.collapsedSubjects),(t||!E.editingSubjects.delete(e))&&E.editingSubjects.add(e),U()},async delSubject(e){await T(`Eliminare la materia? Verranno eliminati anche argomenti, elenchi e dati collegati.`)&&W(()=>ze(e),[`items`,`annotations`,`points`,`exams`,`sessions`,...M])},toggle(e,t){let n=t.closest(`[data-subject-card]`).dataset.subjectCard,r=D(n),i=t.closest(`li`).classList.toggle(`collapsed`);t.setAttribute(`aria-expanded`,String(!i));let a=I(e)?.title||``;t.setAttribute(`aria-label`,`${i?`Apri`:`Chiudi`} ${a}`),i?r.add(e):r.delete(e),ke(n,r)},openItem(e){G(e,`notes`)},openReview(e){G(e,`review`)},startReview(e,t){t.disabled=!0,He(e,R.suggestionByItem.get(e).due_date)},addPoint(e){E.addingPointTo=E.addingPointTo===e?null:e,U(),w.querySelector(`[data-add-point-form] input`)?.focus({preventScroll:!0})},addPointClose(){E.addingPointTo=null,U()},tab(e){E.modalTab=e,U()},edit(e){E.editingId=e,U(),w.querySelector(`[data-edit-point-form] input`)?.focus()},cancelEdit(){E.editingId=null,U()},delPoint(e){W(()=>ie([e]),[`points`])},resolve(e,t){W(()=>c(e,{is_resolved:!t.dataset.resolved}),[`annotations`])},bulkStatus(e,t){let n=j(I(e));W(()=>Promise.all(n.map(e=>Be(e.id,t.dataset.val))),[`items`,...M])},follow(e){W(()=>r(e,I(e).kind===`exercise`?`exercises`:`theory`),M)},async unfollow(e){await T(`Togliere questo argomento dai ripassi? Si eliminano anche i ripassi già fatti e i loro voti.`)&&W(()=>re(e),M)},async del(e){await T(`Eliminare questo argomento con i suoi sotto-argomenti e i loro elenchi?`)&&W(()=>Re(I(e)),[`items`,`annotations`,`points`,...M])},add(e,t){let n=t.closest(`li`);if(n.querySelector(`:scope > .inline-add`))return;let r=document.createElement(`form`);r.className=`row inline-add`,r.dataset.parent=e,r.dataset.subjectId=I(e).subject_id,r.innerHTML=`
        <input name="title" placeholder="Nuovo sotto-argomento" aria-label="Nuovo sotto-argomento" required />
        <select name="kind" aria-label="Tipo">${O(`topic`)}</select>
        <button type="submit">Aggiungi</button>
        <button type="button" class="ghost" data-cancel>Annulla</button>
      `,n.querySelector(`.node-row`).after(r),r.elements.title.focus()},cancel(e,t){t.closest(`form`).remove()}},Ge=(e=null)=>w.querySelectorAll(`details.sub-pdf[open]`).forEach(t=>{t!==e&&(t.open=!1)});w.addEventListener(`toggle`,e=>{e.target.matches?.(`details.sub-pdf`)&&e.target.open&&Ge(e.target)},!0),y.addEventListener(`click`,e=>{e.target.closest(`details.sub-pdf`)||Ge()}),w.onclick=e=>{if(e.target.matches(`[data-modal-backdrop]`)||e.target.closest(`[data-modal-close]`)){K(),U();return}if(e.target.closest(`#prog-close-add`)){E.showAddSubject=!1,U();return}let t=e.target.closest(`button`),n=t&&Object.keys(We).find(e=>e in t.dataset);n&&We[n](t.dataset[n],t)},w.onchange=t=>{let n=t.target,{pointKnown:r,status:i,pct:a}=n.dataset;if(r)W(()=>p(r,{is_known:n.checked}),[`points`]);else if(i)W(()=>Be(i,n.value),[`items`,...M]);else if(a){let t=n.value.trim(),r=t===``?null:Math.min(100,Math.max(0,Math.round(Number(t))));W(()=>e(a,{completion_pct:r}),[`items`])}else if(n.name===`rating`){let e=n.closest(`[data-rev-complete]`),{days:t,why:r}=Ve(E.reviews.find(t=>t.id===e.dataset.revComplete),Number(n.value));e.querySelector(`[data-rev-next]`).textContent=`Prossimo ripasso tra ${t} g${r?` · ${r}`:``}`}};let X=null,Z=null,Q=()=>w.querySelectorAll(`.drop-before, .drop-after, .drop-inside`).forEach(e=>e.classList.remove(`drop-before`,`drop-after`,`drop-inside`)),Ke=(e,t)=>{let n=t.getBoundingClientRect(),r=(e.clientY-n.top)/n.height;return r<.3?`before`:r>.7?`after`:`inside`};w.ondragstart=e=>{let t=e.target.closest?.(`.node-row`),n=t?.closest(`[data-subject-card]`)?.dataset.subjectCard;t&&n&&E.editingSubjects.has(n)&&(X=t.dataset.id,Z=n,e.dataTransfer.effectAllowed=`move`,e.dataTransfer.setData(`text/plain`,X),t.classList.add(`dragging`))},w.ondragend=()=>{X=null,Z=null,w.querySelectorAll(`.dragging`).forEach(e=>e.classList.remove(`dragging`)),Q()};let qe=e=>{let t=e.target.closest?.(`.node-row`),n=t?.closest(`[data-subject-card]`)?.dataset.subjectCard;return t&&X&&n===Z&&!J(n,t.dataset.id,X)?t:null};w.ondragover=e=>{let t=qe(e);t&&(e.preventDefault(),Q(),t.classList.add(`drop-`+Ke(e,t)))},w.ondrop=e=>{let t=qe(e);if(!t)return;e.preventDefault();let n=Ke(e,t),r=X,i=Z;X=null,Z=null,Q(),W(()=>Le(i,r,t.dataset.id,n),[`items`])};let $=e=>{if(!w.isConnected){window.removeEventListener(`keydown`,$);return}if(e.key!==`Escape`)return;let t=w.querySelector(`details.sub-pdf[open]`);if(t)t.open=!1,t.querySelector(`summary`)?.focus();else{if(E.modalItemId)K();else if(E.addingPointTo)E.addingPointTo=null;else return;U()}};window.addEventListener(`keydown`,$);try{let e=await i();if(!e){S.textContent=`Prima crea l’anno accademico dalla Home.`;return}let t=await he(e.id);if(E.semesterId=t.id,await P(),await Promise.all([N([`items`,`annotations`,`points`]),...[`selections`,`reviews`,`sessions`,`exams`,`files`].map(e=>N([e]).catch(()=>null)),o().then(e=>{E.intervals=e}).catch(()=>null)]),S.textContent=`${t.name} · Anno accademico ${e.label}`,y.querySelector(`#prog-tools`).hidden=!1,U({preserveScroll:!1}),_){let e=w.querySelector(`#prog-card-${_}`);e&&(e.scrollIntoView({behavior:`smooth`,block:`start`}),e.classList.add(`prog-card-focus`),setTimeout(()=>e.classList.remove(`prog-card-focus`),1600))}}catch(e){S.textContent=`Errore: `+e.message}}export{Le as renderProgram};