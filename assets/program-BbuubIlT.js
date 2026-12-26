import{At as e,D as t,Et as n,F as r,It as i,K as a,L as o,P as s,Q as c,Qt as l,X as u,Xt as d,_ as f,_t as ee,a as te,at as ne,bt as re,f as ie,gt as ae,ht as oe,kt as se,lt as ce,mt as le,p as ue,q as de,r as p,ut as fe,vt as pe,w as me,xt as he,z as ge,zt as _e}from"./index-Ckc8v_qd.js";import{a as m,l as ve,n as h,o as g,r as ye,s as _,t as v}from"./calculations-BiiBCiSM.js";import{d as be,f as y}from"./daily-DsKnjPgC.js";import{i as xe,n as Se,r as b,t as Ce}from"./points-BZ7Bd5ev.js";import{a as we,c as Te,i as Ee,l as De,n as Oe,o as ke,r as x,s as Ae,t as S}from"./reviews-CqmuxTNR.js";import{t as C}from"./obsidian-DWl3mOwL.js";import{t as w}from"./confirm-C3wNthEt.js";function T(e){return v.map(t=>`<option value="${t.id}" ${t.id===e?`selected`:``}>${t.label}</option>`).join(``)}function E(e){return v.find(t=>t.id===e)?.label||``}function D(e){return h.map(t=>`<option value="${t.id}" ${t.id===e?`selected`:``}>${t.label}</option>`).join(``)}function O(e){return e.children?.length?e.children.flatMap(O):[e]}function k(e){let t=Math.max(0,Math.min(100,e??0)),n=_(t);return`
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
  `}var A=e=>`sm-collapsed-${e}`;function je(e){try{return new Set(JSON.parse(localStorage.getItem(A(e))||`[]`))}catch{return new Set}}function Me(e,t){try{localStorage.setItem(A(e),JSON.stringify([...t]))}catch{}}function j(e){let t=e.find(e=>e.kind===`general`)||null;return{personalNote:t,extraNotes:e.filter(e=>e!==t)}}var M={deepen:`Da approfondire`,lesson:`Lezione`,general:`Nota`};function N(e){return e<0?`in ritardo di ${-e} g`:e===0?`oggi`:e===1?`domani`:`tra ${e} g`}function P(e,t){let n=t.index.pendingOf(e.id);if(n){let t=x(y(),n.due_date);return`<button type="button" class="sub-rev${t<0?` is-late`:t===0?` is-today`:``}" data-open-review="${e.id}" title="Ripasso ${N(t)}: apri">↻ ${t<0?`${-t} g fa`:N(t)}</button>`}let r=t.selectionByItem.get(e.id);if(r)return`<button type="button" class="sub-rev" data-open-review="${e.id}" title="${r.first_review_generated?`Nessun ripasso in programma`:`Il primo ripasso parte quando lo segni come «Studiato»`}">↻ ${r.first_review_generated?`fermo`:`in attesa`}</button>`;let i=t.suggestionByItem.get(e.id);return i?`<button type="button" class="sub-rev is-new" data-start-review="${e.id}" title="${l(`${i.reasons.join(`, `)}. Primo ripasso ${N(x(y(),i.due_date))}`)}">+ Ripasso</button>`:``}function F(e,t,n){let r=n.addingPointTo===e.id;return!t.length&&!r?``:`
    <ul class="sub-points">
      ${t.map(e=>`
        <li class="${e.is_known?`known`:``}">
          <label title="Spunta quando la sai">
            <input type="checkbox" data-point-known="${e.id}" ${e.is_known?`checked`:``} />
            <span>${l(e.text)}</span>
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
  `}var I=e=>/^https:\/\//i.test(String(e));function L(e){return e.filter(e=>I(e.url)).map(e=>`<li><a href="${l(e.url)}" target="_blank" rel="noopener noreferrer">${l(e.title)}</a></li>`).join(``)}function R({icon:e,cls:t,what:n,n:r,links:i}){if(!i.length)return``;let a=e=>e.external?` target="_blank" rel="noopener noreferrer"`:``;if(i.length===1){let r=i[0];return`<a class="sub-pdf-direct ${t}" href="${l(r.href)}"${a(r)} title="Apri ${n}: ${l(r.title)}" aria-label="Apri ${n} ${l(r.title)}">${e}</a>`}return`
    <details class="sub-pdf ${t}">
      <summary title="${i.length} link: ${n}" aria-label="${n} di ${l(r.title)} (${i.length})">${e}<small>${i.length}</small></summary>
      <ul class="sub-pdf-list">${i.map(e=>`<li><a href="${l(e.href)}"${a(e)}>${l(e.title)}</a></li>`).join(``)}</ul>
    </details>`}function z(e,t){return R({icon:`📄`,cls:`is-pdf`,what:`il PDF`,n:e,links:(t||[]).filter(e=>I(e.url)).map(e=>({title:e.title,href:e.url,external:!0}))})}function B(e,t){let n=new Set,r=[],i=(e,t)=>{t&&!n.has(t)&&(n.add(t),r.push({title:e,href:C(t)}))};i(V(e.obsidian_path),e.obsidian_path);for(let e of t||[])e.kind===`nota`&&i(e.title,e.vault_path);return R({icon:`◆`,cls:`is-obsidian`,what:`la nota in Obsidian`,n:e,links:r})}function Ne(e,t){return R({icon:`🗒`,cls:`is-cheatsheet`,what:`il cheatsheet in Obsidian`,n:e,links:(t||[]).filter(e=>e.kind===`cheatsheet`).map(e=>({title:e.title,href:C(e.vault_path)}))})}var V=e=>String(e||``).split(`/`).pop().replace(/\.(md|pdf)$/i,``),H=[{id:`teoria`,label:`Domande di teoria e quesiti`},{id:`esercizi`,label:`Esercizi`},{id:`esami`,label:`Esami`},{id:`guide`,label:`Formulari e guide`},{id:null,label:`Altro`}];function U(e){if(!e.length)return``;let t=new Map;for(let n of e){let e=n.group_label||`Note`;t.has(e)||t.set(e,[]),t.get(e).push(n)}return`
    <section class="prog-study-notes">
      <h4>◆ Note di studio <span class="muted">(si aprono in Obsidian)</span></h4>
      ${[...t].map(([e,t])=>`
        <h5>${l(e)}</h5>
        <ul class="sub-pdf-list">${t.map(e=>`<li><a href="${l(C(e.vault_path))}">${l(e.title)}</a></li>`).join(``)}</ul>`).join(``)}
    </section>`}function W(e,t){if(e=(e||[]).filter(e=>I(e.url)),t||=[],!e.length&&!t.length)return``;let n=new Set(H.map(e=>e.id).filter(Boolean)),r=H.map(t=>({...t,files:e.filter(e=>t.id?e.category===t.id:!n.has(e.category))})).filter(e=>e.files.length);return`
    <details class="prog-material">
      <summary>📄 Materiale d'esame <span class="muted">${e.length+t.length}</span></summary>
      <div class="prog-material-groups">
        ${r.map(e=>`
          <section>
            <h4>${l(e.label)}</h4>
            <ul class="sub-pdf-list">${L(e.files)}</ul>
          </section>`).join(``)}
      </div>
      ${U(t)}
    </details>`}function G(e,t,n=0){if(t.visible&&!t.visible.has(e.id))return``;let r=e.children.length>0,i=r?g(e):m(e),a=t.pointsByItem.get(e.id)||[],{personalNote:o,extraNotes:s}=j(t.annotationsByItem.get(e.id)||[]),c=a.length>0||!!o||s.length>0,u=!t.visible&&t.addingPointTo!==e.id&&t.collapsed.has(e.id),d=a.filter(e=>e.is_known).length,f=a.length?d?`${d}/${a.length}`:a.length:`+`;return`
    <li class="${u?`collapsed`:``}">
      <div class="node-row${n?` is-sub`:``}" ${t.isEditing?`draggable="true"`:``} data-id="${e.id}">
        ${t.isEditing?`<span class="grip" title="Trascina per spostare">⠿</span>`:``}
        ${r||c?`<button type="button" class="ghost toggle" data-toggle="${e.id}" aria-expanded="${!u}" aria-label="${u?`Apri`:`Chiudi`} ${l(e.title)}">▾</button>`:`<span class="toggle-spacer"></span>`}
        <button type="button" class="node-title" data-open-item="${e.id}">
          ${l(e.title)}${e.kind===`topic`?``:` <small>${l(E(e.kind))}</small>`}
        </button>
        <div class="sub-row-right">
          ${P(e,t)}
          ${B(e,t.notesByItem?.get(e.id))}
          ${z(e,t.filesByItem?.get(e.id))}
          ${Ne(e,t.notesByItem?.get(e.id))}
          ${t.isEditing?`<button type="button" class="sub-count${a.length?` has-points`:``}" data-add-point="${e.id}" title="${a.length?`${a.length} voci nell’elenco, ${d} già sapute. Aggiungine un’altra`:`Crea un elenco (es. le definizioni)`}" aria-label="Aggiungi voce all’elenco di ${l(e.title)}">☰ ${f}</button>`:a.length?`<span class="sub-count has-points" title="${a.length} voci nell’elenco, ${d} già sapute. Per aggiungerne usa Modifica">☰ ${f}</span>`:``}
          ${r?k(i):`${e.completion_pct==null?``:`<span class="sub-pct" title="Percentuale impostata a mano o dal voto di una sessione">${i}%</span>`}
                <select class="sub-status-select" data-status="${e.id}" style="--sc:${_(i)}" aria-label="Stato di ${l(e.title)}">${D(e.status)}</select>`}
          ${t.isEditing?`<button type="button" class="ghost sub-row-btn" data-add="${e.id}" title="Aggiungi sotto-argomento">+</button>
                 <button type="button" class="ghost sub-row-btn" data-del="${e.id}" title="Elimina">✕</button>`:``}
        </div>
      </div>
      <div class="sub-details">
        ${o?`<button type="button" class="sub-note" data-open-item="${e.id}" title="Modifica la nota">${l(o.content.trim())}</button>`:``}
        ${F(e,a,t)}
        ${s.map(e=>`<a class="sub-note${e.is_resolved?` done`:``}" href="#annotazioni" title="Apri le annotazioni"><span class="badge">${M[e.kind]}</span> ${l(e.content)}</a>`).join(``)}
      </div>
      ${r?`<ul class="tree">${e.children.map(e=>G(e,t,n+1)).join(``)}</ul>`:``}
    </li>`}function Pe({subject:e,roots:t,showAddRoot:n,ctx:r}){let i=t.map(e=>G(e,r)).join(``);return`
    ${W(r.materialBySubject?.get(e.id),r.studyNotesBySubject?.get(e.id))}
    ${n||r.isEditing?`<form class="prog-inline-add-box prog-add-root" data-parent="" data-subject-id="${e.id}">
            <input name="title" placeholder="Nuovo argomento (es. Limiti)" aria-label="Nuovo argomento" required />
            <select name="kind" aria-label="Tipo">${T(`topic`)}</select>
            <button type="submit">Aggiungi</button>
          </form>`:``}
    ${i.trim()?`<ul class="tree root">${i}</ul>`:`<p class="muted prog-empty">${t.length?`Nessun argomento con questo filtro.`:`Nessun argomento. Premi <strong>+ Argomento</strong> per aggiungere il primo.`}</p>`}
  `}function K(e,t,n){return`
    <div class="sub-list-box">
      <span class="sub-field-lbl">Elenco (definizioni, proprietà, funzioni…)</span>
      ${t.length?`<ul class="sub-checklist">
              ${t.map(e=>n===e.id?`<li class="sub-check-item">
                        <form class="row sub-inline-edit-form" data-edit-point-form="${e.id}">
                          <input type="text" name="text" value="${l(e.text)}" required aria-label="Modifica voce" />
                          <button type="submit" class="day-mini-btn">Salva</button>
                          <button type="button" class="ghost day-mini-btn" data-cancel-edit>Annulla</button>
                        </form>
                      </li>`:`<li class="sub-check-item${e.is_known?` known`:``}">
                        <label title="Spunta quando la sai">
                          <input type="checkbox" data-point-known="${e.id}" ${e.is_known?`checked`:``} />
                          <span>${l(e.text)}</span>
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
  `}function Fe(e,t,n){return`
    <form id="sub-personal-note-form" class="stack" data-note-item="${e.id}" data-note-id="${t?.id||``}">
      <label class="sub-field-lbl" for="sub-personal-note-input">Nota personale</label>
      <textarea id="sub-personal-note-input" name="content" rows="3" placeholder="Scrivi qui le tue note per questo argomento…">${l(t?.content||``)}</textarea>
      <div class="row"><button type="submit">Salva nota</button></div>
    </form>
    ${n.length?`<div class="sub-list-box">
            <span class="sub-field-lbl">Annotazioni collegate</span>
            <ul class="sub-checklist">
              ${n.map(e=>`
                <li class="sub-check-item${e.is_resolved?` known`:``}">
                  <span class="sub-extra-text"><span class="badge">${M[e.kind]}</span> ${l(e.content)}</span>
                  ${e.kind===`deepen`?`<button type="button" class="ghost day-mini-btn" data-resolve="${e.id}" data-resolved="${e.is_resolved?`1`:``}">${e.is_resolved?`Risolto ✓`:`Risolvi`}</button>`:``}
                </li>`).join(``)}
            </ul>
            <a href="#annotazioni" class="home-ov-link">Modificale nelle Annotazioni ›</a>
          </div>`:``}
  `}function Ie(e,t){let n=t.index.pendingOf(e.id),r=t.selectionByItem.get(e.id),{memory:i,recall:a,startDate:o,canStart:s}=t.reviewOf(e),c=t.index.reviewsOf(e.id).map(e=>e.rating).filter(e=>e!=null),u=n?x(y(),n.due_date):null,d=[n&&`Prossimo ripasso ${N(u)}`,i&&`memoria stimata ${i.pct}%`,c.length?`voti: ${c.slice(-5).join(`, `)}`:`mai ripassato`].filter(Boolean);return`
    <p class="muted sub-rev-facts">${l(d.join(` · `))}</p>
    ${b(a,e.id)}
    ${n?`<form class="rev-complete-form" data-rev-complete="${n.id}">
            <fieldset class="rev-rate">
              <legend class="muted">Com’è andata?</legend>
              ${S.map(e=>`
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
  `}function Le(e,t,n){let r=e.children.length>0,i=h.find(t=>t.id===e.status)?.pct??0;return`
    <form id="sub-rename-form" class="row" data-rename="${e.id}">
      <input type="text" name="title" value="${l(e.title)}" placeholder="Titolo argomento" aria-label="Titolo" required />
      <select name="kind" aria-label="Tipo">${T(e.kind)}</select>
      <button type="submit">Salva</button>
    </form>

    ${r?`<div class="sub-list-box">
            <span class="sub-field-lbl">Segna tutti i sotto-argomenti come (ora ${n}%)</span>
            <div class="sub-quick-pills">
              ${h.map(t=>`<button type="button" class="ghost sub-qpill" data-bulk-status="${e.id}" data-val="${t.id}" style="--qc:${_(t.pct)}">${l(t.label)}</button>`).join(``)}
            </div>
          </div>`:`<div class="sub-status-grid">
            <label class="sub-field-col">
              <span class="sub-field-lbl">Stato</span>
              <select data-status="${e.id}" aria-label="Stato">${D(e.status)}</select>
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
        <select name="kind" aria-label="Tipo">${T(`topic`)}</select>
        <button type="submit" class="ghost">+ Aggiungi</button>
      </form>
    </div>

    <div class="sub-danger-row">
      <button type="button" class="ghost sub-danger-btn" data-del="${e.id}">Elimina argomento</button>
    </div>
  `}var Re=[{id:`notes`,label:`Elenco e note`},{id:`review`,label:`Ripasso`},{id:`settings`,label:`Modifica e stato`}];function ze({node:e,subject:t,modalTab:n,editingId:r,ctx:i}){if(!e||!t)return``;let a=e.children.length?g(e):m(e),{personalNote:o,extraNotes:s}=j(i.annotationsByItem.get(e.id)||[]),c=n===`review`?Ie(e,i):n===`settings`?Le(e,t,a):K(e,i.pointsByItem.get(e.id)||[],r)+Fe(e,o,s);return`
    <div class="sub-modal-backdrop" data-modal-backdrop>
      <div class="sub-modal card" role="dialog" aria-modal="true" aria-labelledby="sub-modal-title" tabindex="-1" style="--subj:${l(t.color)};border-color:${l(t.color)}">
        <div class="sub-modal-head">
          <div class="sub-modal-title-wrap">
            <h2 id="sub-modal-title">${l(e.title)}</h2>
            <span class="badge">${l(E(e.kind))}</span>
            <span class="badge" style="border-color:${l(t.color)}">${l(t.name)}</span>
          </div>
          <div class="sub-modal-head-right">
            ${k(a)}
            <button type="button" class="ghost sub-row-btn" data-modal-close aria-label="Chiudi">✕</button>
          </div>
        </div>
        <div class="sub-tabs">
          ${Re.map(e=>`<button type="button" class="ghost sub-tab${n===e.id?` active`:``}" data-tab="${e.id}" aria-pressed="${n===e.id}">${e.label}</button>`).join(``)}
        </div>
        ${i.error?`<p class="tt-err" role="alert">${l(i.error)}</p>`:``}
        <div class="sub-modal-body stack">${c}</div>
      </div>
    </div>
  `}var Be=[`#4f8cff`,`#e0a0dc`,`#f4c6aa`,`#7fd6a0`,`#f2d35c`,`#ff7b7b`,`#5fd0d0`,`#a98bff`],q=`sm-prog-collapsed`,Ve=[{id:`all`,label:`Tutto`},{id:`todo`,label:`Da finire`},{id:`review`,label:`Da ripassare`},{id:`suggest`,label:`Da mettere nei ripassi`}];function He(){try{return new Set(JSON.parse(localStorage.getItem(q)||`[]`))}catch{return new Set}}function J(e){try{localStorage.setItem(q,JSON.stringify([...e]))}catch{}}async function Y(h,g=null){h.innerHTML=`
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
  `;let v=h.querySelector(`.prog-page`),b=v.querySelector(`#prog-status`),S=v.querySelector(`#prog-body`),C={semesterId:null,focusSubjectId:g,showAddSubject:!1,manageSubjects:!1,collapsedSubjects:He(),collapsedNodesBySubject:new Map,editingSubjects:new Set,addingRootSubjects:new Set,filter:`all`,search:``,addingPointTo:null,modalSubjectId:null,modalItemId:null,modalTab:`notes`,editingId:null,error:``,subjects:[],items:[],selections:[],reviews:[],sessions:[],exams:[],annotations:[],points:[],files:[],notes:[],intervals:{low:1,mid:3,high:7},rootsBySubject:new Map,byIdBySubject:new Map};g&&C.collapsedSubjects.has(g)&&(C.collapsedSubjects.delete(g),J(C.collapsedSubjects));let E=e=>(C.collapsedNodesBySubject.has(e)||C.collapsedNodesBySubject.set(e,je(e)),C.collapsedNodesBySubject.get(e)),D=()=>C.subjects.map(e=>e.id),k={items:()=>fe(D()),annotations:()=>ne(D()),points:()=>ae(D()),files:()=>le(D()),notes:()=>oe(D()),selections:ee,reviews:pe,sessions:re,exams:ce},A=[`selections`,`reviews`];async function j(e){await Promise.all(e.map(async e=>{C[e]=await k[e]()})),e.includes(`items`)&&N()}async function M(){let e=await he(C.semesterId);if(C.focusSubjectId&&!e.some(e=>e.id===C.focusSubjectId)){let t=await c(C.focusSubjectId).catch(()=>null);t&&(e=[...e,t])}C.subjects=e}function N(){C.rootsBySubject=new Map,C.byIdBySubject=new Map;for(let e of C.subjects){let t=ye(C.items.filter(t=>t.subject_id===e.id)),n=new Map,r=e=>e.forEach(e=>{n.set(e.id,e),r(e.children)});r(t),C.rootsBySubject.set(e.id,t),C.byIdBySubject.set(e.id,n)}C.modalItemId&&!P(C.modalItemId)&&G()}let P=e=>{for(let t of C.byIdBySubject.values())if(t.has(e))return t.get(e);return null};function F(){let e=y(),t=Oe(C),n=Te(C.reviews,e),r=Ae(De({items:C.items,selections:C.selections,exams:C.exams,eligible:p,index:t,today:e}),n,e),i=new Map;for(let e of C.annotations)e.program_item_id&&(i.has(e.program_item_id)||i.set(e.program_item_id,[]),i.get(e.program_item_id).push(e));let a=new Map(r.map(e=>[e.item.id,e])),o=Ce(C.points),s=new Map,c=new Map;for(let e of C.files){let t=e.program_item_id?s:c,n=e.program_item_id||e.subject_id;t.has(n)||t.set(n,[]),t.get(n).push(e)}let l=new Map,u=new Map;for(let e of C.notes){let t=e.program_item_id?l:u,n=e.program_item_id||e.subject_id;t.has(n)||t.set(n,[]),t.get(n).push(e)}return{filesByItem:s,materialBySubject:c,notesByItem:l,studyNotesBySubject:u,today:e,index:t,load:n,suggestionByItem:a,annotationsByItem:i,pointsByItem:o,examDates:we(C.exams,e),selectionByItem:new Map(C.selections.map(e=>[e.program_item_id,e])),isDue:n=>{let r=t.pendingOf(n);return!!r&&r.due_date<=e},reviewOf:n=>({memory:Ee(n,t,e),recall:Se(n.id,C.items,o),startDate:a.get(n.id)?.due_date||be(e,C.intervals.low),canStart:t.inSession(n.id)||O(n).every(e=>p.has(e.status))})}}let I=null;function L(e){let t=C.search.trim().toLowerCase();if(C.filter===`all`&&!t)return null;let n=e=>C.filter===`todo`?!e.children.length&&m(e)<100:C.filter===`review`?I.isDue(e.id):C.filter!==`suggest`||I.suggestionByItem.has(e.id),r=e=>!t||e.title.toLowerCase().includes(t)||(I.pointsByItem.get(e.id)||[]).some(e=>e.text.toLowerCase().includes(t))||(I.filesByItem.get(e.id)||[]).some(e=>e.title.toLowerCase().includes(t))||(I.notesByItem.get(e.id)||[]).some(e=>e.title.toLowerCase().includes(t)),i=new Set,a=(e,o,s)=>{let c=n(e)||o&&C.filter!==`todo`,l=r(e)||s&&!!t,u=e.children.map(e=>a(e,c,l)).some(Boolean),d=c&&l||u;return d&&i.add(e.id),d};return e.forEach(e=>a(e,!1,!1)),i}function R(){let e=C.subjects.flatMap(e=>C.rootsBySubject.get(e.id).flatMap(O)),t=C.subjects.map(e=>ve(C.rootsBySubject.get(e.id))).filter(e=>e!=null),n=t.length?Math.round(t.reduce((e,t)=>e+t,0)/t.length):0,r=C.items.map(e=>e.id),i={todo:e.filter(e=>m(e)<100).length,review:r.filter(I.isDue).length,suggest:I.suggestionByItem.size},a=C.points.filter(e=>P(e.item_id)),o=v.querySelector(`#prog-stats`);o.hidden=!C.subjects.length,o.innerHTML=`
      <span><strong>${n}%</strong> avanzamento medio</span>
      <span><strong>${e.length-i.todo}/${e.length}</strong> argomenti completati</span>
      <span><strong class="${i.review?`home-warn`:``}">${i.review}</strong> da ripassare</span>
      <span><strong>${a.filter(e=>e.is_known).length}/${a.length}</strong> voci che sai già</span>
    `,v.querySelector(`#prog-filters`).innerHTML=Ve.map(e=>`<button type="button" class="td-chip${e.id===C.filter?` active`:``}" data-filter="${e.id}" aria-pressed="${e.id===C.filter}">${e.label}${e.id===`all`?``:` <b>${i[e.id]}</b>`}</button>`).join(``);let s=v.querySelector(`#prog-manage-toggle`);s.textContent=C.manageSubjects?`Fine`:`Gestisci`,s.classList.toggle(`active`,C.manageSubjects),v.querySelector(`#prog-add-toggle`).classList.toggle(`active`,C.showAddSubject);let c=v.querySelector(`#prog-toggle-all`);c.hidden=!C.subjects.length,c.textContent=z()?`Comprimi tutto`:`Espandi tutto`}let z=()=>C.subjects.every(e=>!C.collapsedSubjects.has(e.id));function B(){return`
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
            ${Be.map((e,t)=>`
              <label class="swatch" style="background:${e}">
                <input type="radio" name="color" value="${e}" ${t===0?`checked`:``} />
              </label>`).join(``)}
          </div>
          <button type="submit">Aggiungi materia</button>
        </form>
      </section>
    `}function Ne(e){let t=C.rootsBySubject.get(e.id)||[],n=L(t),r=!!n||!C.collapsedSubjects.has(e.id),i=C.editingSubjects.has(e.id),a=C.addingRootSubjects.has(e.id),o=ve(t),s=[...C.byIdBySubject.get(e.id).keys()].filter(I.isDue).length,c=I.examDates.get(e.id),u=c?x(I.today,c):null,d=[e.cfu&&`${e.cfu} CFU`,c&&(u===0?`esame oggi`:u===1?`esame domani`:`esame tra ${u} g`)].filter(Boolean);return`
      <article
        class="card prog-card${r?` is-open`:``}${i?` is-editing`:``}"
        id="prog-card-${e.id}"
        data-subject-card="${e.id}"
        style="--subj:${l(e.color)}; border-color: color-mix(in srgb, ${l(e.color)} 55%, var(--border))"
      >
        <div class="prog-card-head">
          <div class="prog-card-head-top">
            <button type="button" class="prog-card-toggle" data-subj-toggle="${e.id}" aria-expanded="${r}">
              <span class="prog-chevron" aria-hidden="true">▾</span>
              <span class="dot" style="background:${l(e.color)}"></span>
              <span class="prog-card-title">${l(e.name)}</span>
            </button>
            <span class="pct" style="color:${o==null?`var(--muted)`:_(o)}">${o==null?`—`:o+`%`}</span>
          </div>
          <div class="prog-card-sub">
            <span class="muted">${l(d.join(` · `))}</span>
            ${s?`<a href="#ripassi" class="badge badge-late">${s} da ripassare</a>`:``}
            <div class="prog-card-actions">
              ${/^https?:\/\//i.test(e.drive_url||``)?`<a href="${l(e.drive_url)}" class="prog-drive-link" target="_blank" rel="noopener noreferrer">Drive</a>`:``}
              <button type="button" class="ghost sub-top-btn${a?` active`:``}" data-subj-add-root="${e.id}">+ Argomento</button>
              <button type="button" class="ghost sub-top-btn${i?` active`:``}" data-subj-edit="${e.id}" title="Riordina, aggiungi ed elimina">${i?`Fine`:`Modifica`}</button>
              ${C.manageSubjects?`<button type="button" class="ghost sub-row-btn sub-danger-btn" data-del-subject="${e.id}" aria-label="Elimina materia" title="Elimina materia">✕</button>`:``}
            </div>
          </div>
          <div class="bar"><span style="width:${o??0}%; background:${_(o??0)}"></span></div>
        </div>
        ${r?`<div class="prog-card-body">${Pe({subject:e,roots:t,showAddRoot:a,ctx:{...I,visible:n,isEditing:i,collapsed:E(e.id),addingPointTo:C.addingPointTo}})}</div>`:``}
      </article>
    `}let V=null;function H({preserveScroll:e=!0}={}){if(!S.isConnected)return;let t=window.scrollY,n=S.querySelector(`.sub-modal`),r=n?.scrollTop||0,i=S.querySelector(`#sub-personal-note-input`),a=i&&i.value!==i.defaultValue?{item:i.form.dataset.noteItem,text:i.value}:null;I=F(),R();let o=C.subjects.find(e=>e.id===C.modalSubjectId);if(S.innerHTML=`
      ${C.showAddSubject?B():``}
      ${C.error?`<p class="tt-err" role="alert">${l(C.error)}</p>`:``}
      ${C.subjects.length?`<div class="prog-grid">${C.subjects.map(Ne).join(``)}</div>`:`<section class="card"><p class="muted">Nessuna materia. Premi <strong>+ Materia</strong> in alto per aggiungere la prima.</p></section>`}
      ${ze({node:C.modalItemId?P(C.modalItemId):null,subject:o,modalTab:C.modalTab,editingId:C.editingId,ctx:{...I,error:C.error}})}
    `,a&&a.item===C.modalItemId){let e=S.querySelector(`#sub-personal-note-input`);e&&(e.value=a.text)}let s=S.querySelector(`.sub-modal`);s&&(s.scrollTop=r),e&&window.scrollTo(0,t),s&&!n?(V=C.modalItemId,s.focus({preventScroll:!0})):!s&&n&&V&&(S.querySelector(`[data-open-item="${V}"]`)?.focus({preventScroll:!0}),V=null)}let U=async(e,t)=>{C.error=``;try{await e(),await j(t)}catch(e){C.error=`Errore: `+e.message}return H(),!C.error};function W(e,t){C.modalSubjectId=P(e)?.subject_id||null,C.modalItemId=e,C.modalTab=t,C.editingId=null,C.error=``,H()}function G(){C.modalItemId=null,C.modalSubjectId=null,C.editingId=null}let K=(e,t)=>t?C.byIdBySubject.get(e)?.get(t)?.children||[]:C.rootsBySubject.get(e)||[],Fe=(e,t,n)=>{let r=C.byIdBySubject.get(e);if(!r)return!1;for(let e=r.get(t);e;e=r.get(e.parent_id))if(e.id===n)return!0;return!1};async function Ie(e,t,n,r){let a=C.byIdBySubject.get(e),o=a?.get(t),s=a?.get(n);if(!o||!s)return;let c=r===`inside`?n:s.parent_id??null,l=K(e,c).filter(e=>e.id!==t),u=l.length;r!==`inside`&&(u=l.findIndex(e=>e.id===n)+ +(r===`after`)),l.splice(u,0,o),await Promise.all(l.map((e,n)=>e.id===t?i(e.id,{parent_id:c,position:n}):e.position===n?null:i(e.id,{position:n})))}async function Le(e){await s(e.id)}async function Re(e){await ge(e),C.collapsedSubjects.delete(e),C.editingSubjects.delete(e),C.addingRootSubjects.delete(e),J(C.collapsedSubjects),await M()}async function q(e,t){await i(e,{status:t,completion_pct:null}),await n(e,t,C.intervals.low).catch(()=>null)}let Y=(e,t)=>ke({review:e,rating:t,index:I.index,load:I.load,examDate:I.examDates.get(e.program_items?.subject_id),intervals:C.intervals,today:I.today}),Ue=(e,t)=>{let n=I.selectionByItem.get(e)?.review_type||(P(e).kind===`exercise`?`exercises`:`theory`);return U(()=>se([{program_item_id:e,review_type:n,due_date:t}]),A)};v.querySelector(`#prog-search`).oninput=e=>{C.search=e.target.value,H()},v.querySelector(`#prog-filters`).onclick=e=>{let t=e.target.closest(`[data-filter]`);t&&(C.filter=t.dataset.filter,H())},v.querySelector(`#prog-add-toggle`).onclick=()=>{C.showAddSubject=!C.showAddSubject,H(),C.showAddSubject&&S.querySelector(`#subject-form input[name="name"]`)?.focus()},v.querySelector(`#prog-manage-toggle`).onclick=()=>{C.manageSubjects=!C.manageSubjects,H()},v.querySelector(`#prog-toggle-all`).onclick=()=>{z()?C.subjects.forEach(e=>C.collapsedSubjects.add(e.id)):C.collapsedSubjects.clear(),J(C.collapsedSubjects),H()};async function We(e,t,n){let r=xe(t);r.length&&await U(()=>ue(e,r),[`points`])&&S.querySelector(n)?.focus({preventScroll:!0})}S.onsubmit=n=>{n.preventDefault();let r=n.target,a=r.querySelector(`[type="submit"]`),o=()=>{a&&(a.disabled=!0)};if(r.id===`subject-form`)return o(),U(async()=>{let e=await f(C.semesterId,{name:r.name.value.trim(),color:r.color.value,cfu:r.cfu.value?Number(r.cfu.value):null,drive_url:r.drive_url.value.trim()||null});e?.id&&(C.collapsedSubjects.delete(e.id),J(C.collapsedSubjects)),C.showAddSubject=!1,await M()},[`items`]);if(r.id===`sub-personal-note-form`){let{noteItem:n,noteId:i}=r.dataset,a=r.elements.content.value.trim();return o(),U(async()=>{a?i?await e(i,{content:a}):await te({note_date:y(),subject_id:P(n).subject_id,program_item_id:n,kind:`general`,content:a}):i&&await t(i),r.elements.content.defaultValue=r.elements.content.value},[`annotations`])}if(r.dataset.addPointForm)return o(),We(r.dataset.addPointForm,r.elements.text.value,`[data-add-point-form] input`);if(r.id===`sub-points-form`)return o(),We(r.dataset.item,r.elements.text.value,`#sub-points-form textarea`);if(r.dataset.editPointForm){let e=r.elements.text.value.trim();return e?U(async()=>{await _e(r.dataset.editPointForm,{text:e}),C.editingId=null},[`points`]):void 0}if(r.dataset.revComplete){let e=C.reviews.find(e=>e.id===r.dataset.revComplete),t=Number(r.elements.rating.value);return o(),U(()=>me(e,{rating:t,notes:r.elements.notes.value.trim()||null,nextDate:Y(e,t).date}),A)}if(r.dataset.revStart)return o(),Ue(r.dataset.revStart,r.elements.due_date.value);if(r.id===`sub-rename-form`){let e=r.elements.title.value.trim();return e?U(()=>i(r.dataset.rename,{title:e,kind:r.elements.kind.value}),[`items`]):void 0}if(r.dataset.parent!==void 0){let e=r.dataset.parent||null,t=r.dataset.subjectId,n=r.elements.title.value.trim();return n?(o(),U(()=>ie(t,e,n,r.elements.kind.value,K(t,e).length),[`items`]).then(()=>{let n=e?`.sub-modal [data-parent="${e}"] input`:`[data-subject-card="${t}"] .prog-add-root input`;S.querySelector(n)?.focus({preventScroll:!0})})):void 0}};let Ge={subjToggle(e){C.collapsedSubjects.delete(e)||C.collapsedSubjects.add(e),J(C.collapsedSubjects),H()},subjAddRoot(e){let t=C.collapsedSubjects.delete(e);t&&J(C.collapsedSubjects),(t||!C.addingRootSubjects.delete(e))&&C.addingRootSubjects.add(e),H(),S.querySelector(`[data-subject-card="${e}"] .prog-add-root input`)?.focus()},subjEdit(e){let t=C.collapsedSubjects.delete(e);t&&J(C.collapsedSubjects),(t||!C.editingSubjects.delete(e))&&C.editingSubjects.add(e),H()},async delSubject(e){await w(`Eliminare la materia? Verranno eliminati anche argomenti, elenchi e dati collegati.`)&&U(()=>Re(e),[`items`,`annotations`,`points`,`exams`,`sessions`,...A])},toggle(e,t){let n=t.closest(`[data-subject-card]`).dataset.subjectCard,r=E(n),i=t.closest(`li`).classList.toggle(`collapsed`);t.setAttribute(`aria-expanded`,String(!i));let a=P(e)?.title||``;t.setAttribute(`aria-label`,`${i?`Apri`:`Chiudi`} ${a}`),i?r.add(e):r.delete(e),Me(n,r)},openItem(e){W(e,`notes`)},openReview(e){W(e,`review`)},startReview(e,t){t.disabled=!0,Ue(e,I.suggestionByItem.get(e).due_date)},addPoint(e){C.addingPointTo=C.addingPointTo===e?null:e,H(),S.querySelector(`[data-add-point-form] input`)?.focus({preventScroll:!0})},addPointClose(){C.addingPointTo=null,H()},tab(e){C.modalTab=e,H()},edit(e){C.editingId=e,H(),S.querySelector(`[data-edit-point-form] input`)?.focus()},cancelEdit(){C.editingId=null,H()},delPoint(e){U(()=>r([e]),[`points`])},resolve(t,n){U(()=>e(t,{is_resolved:!n.dataset.resolved}),[`annotations`])},bulkStatus(e,t){let n=O(P(e));U(()=>Promise.all(n.map(e=>q(e.id,t.dataset.val))),[`items`,...A])},follow(e){U(()=>d(e,P(e).kind===`exercise`?`exercises`:`theory`),A)},async unfollow(e){await w(`Togliere questo argomento dai ripassi? Si eliminano anche i ripassi già fatti e i loro voti.`)&&U(()=>o(e),A)},async del(e){await w(`Eliminare questo argomento con i suoi sotto-argomenti e i loro elenchi?`)&&U(()=>Le(P(e)),[`items`,`annotations`,`points`,...A])},add(e,t){let n=t.closest(`li`);if(n.querySelector(`:scope > .inline-add`))return;let r=document.createElement(`form`);r.className=`row inline-add`,r.dataset.parent=e,r.dataset.subjectId=P(e).subject_id,r.innerHTML=`
        <input name="title" placeholder="Nuovo sotto-argomento" aria-label="Nuovo sotto-argomento" required />
        <select name="kind" aria-label="Tipo">${T(`topic`)}</select>
        <button type="submit">Aggiungi</button>
        <button type="button" class="ghost" data-cancel>Annulla</button>
      `,n.querySelector(`.node-row`).after(r),r.elements.title.focus()},cancel(e,t){t.closest(`form`).remove()}},Ke=(e=null)=>S.querySelectorAll(`details.sub-pdf[open]`).forEach(t=>{t!==e&&(t.open=!1)});S.addEventListener(`toggle`,e=>{e.target.matches?.(`details.sub-pdf`)&&e.target.open&&Ke(e.target)},!0),v.addEventListener(`click`,e=>{e.target.closest(`details.sub-pdf`)||Ke()}),S.onclick=e=>{if(e.target.matches(`[data-modal-backdrop]`)||e.target.closest(`[data-modal-close]`)){G(),H();return}if(e.target.closest(`#prog-close-add`)){C.showAddSubject=!1,H();return}let t=e.target.closest(`button`),n=t&&Object.keys(Ge).find(e=>e in t.dataset);n&&Ge[n](t.dataset[n],t)},S.onchange=e=>{let t=e.target,{pointKnown:n,status:r,pct:a}=t.dataset;if(n)U(()=>_e(n,{is_known:t.checked}),[`points`]);else if(r)U(()=>q(r,t.value),[`items`,...A]);else if(a){let e=t.value.trim(),n=e===``?null:Math.min(100,Math.max(0,Math.round(Number(e))));U(()=>i(a,{completion_pct:n}),[`items`])}else if(t.name===`rating`){let e=t.closest(`[data-rev-complete]`),{days:n,why:r}=Y(C.reviews.find(t=>t.id===e.dataset.revComplete),Number(t.value));e.querySelector(`[data-rev-next]`).textContent=`Prossimo ripasso tra ${n} g${r?` · ${r}`:``}`}};let X=null,Z=null,Q=()=>S.querySelectorAll(`.drop-before, .drop-after, .drop-inside`).forEach(e=>e.classList.remove(`drop-before`,`drop-after`,`drop-inside`)),qe=(e,t)=>{let n=t.getBoundingClientRect(),r=(e.clientY-n.top)/n.height;return r<.3?`before`:r>.7?`after`:`inside`};S.ondragstart=e=>{let t=e.target.closest?.(`.node-row`),n=t?.closest(`[data-subject-card]`)?.dataset.subjectCard;t&&n&&C.editingSubjects.has(n)&&(X=t.dataset.id,Z=n,e.dataTransfer.effectAllowed=`move`,e.dataTransfer.setData(`text/plain`,X),t.classList.add(`dragging`))},S.ondragend=()=>{X=null,Z=null,S.querySelectorAll(`.dragging`).forEach(e=>e.classList.remove(`dragging`)),Q()};let Je=e=>{let t=e.target.closest?.(`.node-row`),n=t?.closest(`[data-subject-card]`)?.dataset.subjectCard;return t&&X&&n===Z&&!Fe(n,t.dataset.id,X)?t:null};S.ondragover=e=>{let t=Je(e);t&&(e.preventDefault(),Q(),t.classList.add(`drop-`+qe(e,t)))},S.ondrop=e=>{let t=Je(e);if(!t)return;e.preventDefault();let n=qe(e,t),r=X,i=Z;X=null,Z=null,Q(),U(()=>Ie(i,r,t.dataset.id,n),[`items`])};let $=e=>{if(!S.isConnected){window.removeEventListener(`keydown`,$);return}if(e.key!==`Escape`)return;let t=S.querySelector(`details.sub-pdf[open]`);if(t)t.open=!1,t.querySelector(`summary`)?.focus();else{if(C.modalItemId)G();else if(C.addingPointTo)C.addingPointTo=null;else return;H()}};window.addEventListener(`keydown`,$);try{let e=await a();if(!e){b.textContent=`Prima crea l’anno accademico dalla Home.`;return}let t=await de(e.id);if(C.semesterId=t.id,await M(),await Promise.all([j([`items`,`annotations`,`points`]),...[`selections`,`reviews`,`sessions`,`exams`,`files`,`notes`].map(e=>j([e]).catch(()=>null)),u().then(e=>{C.intervals=e}).catch(()=>null)]),b.textContent=`${t.name} · Anno accademico ${e.label}`,v.querySelector(`#prog-tools`).hidden=!1,H({preserveScroll:!1}),g){let e=S.querySelector(`#prog-card-${g}`);e&&(e.scrollIntoView({behavior:`smooth`,block:`start`}),e.classList.add(`prog-card-focus`),setTimeout(()=>e.classList.remove(`prog-card-focus`),1600))}}catch(e){b.textContent=`Errore: `+e.message}}export{Y as renderProgram};