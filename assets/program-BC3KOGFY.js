import{$ as e,B as t,Ct as n,Dt as r,G as i,Jt as a,Lt as o,N as s,Nt as c,Ot as l,Rt as u,St as d,Tt as ee,U as te,V as ne,Wt as f,_t as re,an as ie,at as ae,b as oe,et as se,f as ce,ft as le,gt as ue,j as de,rt as fe,sn as p,u as pe,w as me,wt as he,xt as ge,y as _e}from"./index-BSKSUej3.js";import{a as m,l as ve,n as h,o as g,r as ye,s as _,t as v}from"./calculations-BiiBCiSM.js";import{d as be,f as y}from"./daily-D0EQcoWc.js";import{i as xe,n as Se,r as b,t as Ce}from"./points-DsQe3SaO.js";import{a as we,c as Te,i as Ee,l as De,n as Oe,o as ke,r as x,s as Ae,t as S}from"./reviews-Cn5pMvRx.js";import{t as C}from"./obsidian-apeYSwt8.js";import{t as w}from"./confirm-BrEi4dvH.js";function T(e){return v.map(t=>`<option value="${t.id}" ${t.id===e?`selected`:``}>${t.label}</option>`).join(``)}function E(e){return v.find(t=>t.id===e)?.label||``}function D(e){return h.map(t=>`<option value="${t.id}" ${t.id===e?`selected`:``}>${t.label}</option>`).join(``)}function O(e){return e.children?.length?e.children.flatMap(O):[e]}function k(e){let t=Math.max(0,Math.min(100,e??0)),n=_(t);return`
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
  `}var A=e=>`sm-open-${e}`;function je(e){try{return new Set(JSON.parse(localStorage.getItem(A(e))||`[]`))}catch{return new Set}}function j(e,t){try{localStorage.setItem(A(e),JSON.stringify([...t]))}catch{}}function M(e){let t=e.find(e=>e.kind===`general`)||null;return{personalNote:t,extraNotes:e.filter(e=>e!==t)}}var N={deepen:`Da approfondire`,lesson:`Lezione`,general:`Nota`};function P(e){return e<0?`in ritardo di ${-e} g`:e===0?`oggi`:e===1?`domani`:`tra ${e} g`}function F(e,t){let n=t.index.pendingOf(e.id);if(n){let t=x(y(),n.due_date);return`<button type="button" class="sub-rev${t<0?` is-late`:t===0?` is-today`:``}" data-open-review="${e.id}" title="Ripasso ${P(t)}: apri">↻ ${t<0?`${-t} g fa`:P(t)}</button>`}let r=t.selectionByItem.get(e.id);if(r)return`<button type="button" class="sub-rev" data-open-review="${e.id}" title="${r.first_review_generated?`Nessun ripasso in programma`:`Il primo ripasso parte quando lo segni come «Studiato»`}">↻ ${r.first_review_generated?`fermo`:`in attesa`}</button>`;let i=t.suggestionByItem.get(e.id);return i?`<button type="button" class="sub-rev is-new" data-start-review="${e.id}" title="${p(`${i.reasons.join(`, `)}. Primo ripasso ${P(x(y(),i.due_date))}`)}">+ Ripasso</button>`:``}function I(e,t,n){let r=n.addingPointTo===e.id;return!t.length&&!r?``:`
    <ul class="sub-points">
      ${t.map(e=>`
        <li class="${e.is_known?`known`:``}">
          <label title="Spunta quando la sai">
            <input type="checkbox" data-point-known="${e.id}" ${e.is_known?`checked`:``} />
            <span>${p(e.text)}</span>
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
  `}var Me=e=>/^https:\/\//i.test(String(e)),L=e=>(e||[]).filter(e=>Me(e.url)||!e.url&&e.vault_path).map(e=>({...e,href:e.url||C(e.vault_path),external:!!e.url})),R=e=>e.external?` target="_blank" rel="noopener noreferrer"`:``;function z(e){return e.map(e=>`<li><a href="${p(e.href)}"${R(e)}>${p(e.title)}</a></li>`).join(``)}function B({icon:e,cls:t,what:n,n:r,links:i}){if(!i.length)return``;if(i.length===1){let r=i[0];return`<a class="sub-pdf-direct ${t}" href="${p(r.href)}"${R(r)} title="Apri ${n}: ${p(r.title)}" aria-label="Apri ${n} ${p(r.title)}">${e}</a>`}return`
    <details class="sub-pdf ${t}">
      <summary title="${i.length} link: ${n}" aria-label="${n} di ${p(r.title)} (${i.length})">${e}<small>${i.length}</small></summary>
      <ul class="sub-pdf-list">${i.map(e=>`<li><a href="${p(e.href)}"${R(e)}>${p(e.title)}</a></li>`).join(``)}</ul>
    </details>`}function Ne(e,t){let n=L(t);return B({icon:`📄`,cls:`is-pdf`,what:n.some(e=>e.external)?`il PDF`:`il PDF in Obsidian`,n:e,links:n})}function V(e,t){let n=new Set,r=[],i=(e,t)=>{t&&!n.has(t)&&(n.add(t),r.push({title:e,href:C(t)}))};i(Fe(e.obsidian_path),e.obsidian_path);for(let e of t||[])e.kind===`nota`&&i(e.title,e.vault_path);return B({icon:`◆`,cls:`is-obsidian`,what:`la nota in Obsidian`,n:e,links:r})}function Pe(e,t){return B({icon:`🗒`,cls:`is-cheatsheet`,what:`il cheatsheet in Obsidian`,n:e,links:(t||[]).filter(e=>e.kind===`cheatsheet`).map(e=>({title:e.title,href:C(e.vault_path)}))})}var Fe=e=>String(e||``).split(`/`).pop().replace(/\.(md|pdf)$/i,``),H=[{id:`teoria`,label:`Domande di teoria e quesiti`},{id:`esercizi`,label:`Esercizi`},{id:`esami`,label:`Esami`},{id:`guide`,label:`Formulari e guide`},{id:null,label:`Lezioni e altro`}];function U(e){if(!e.length)return``;let t=new Map;for(let n of e){let e=n.group_label||`Note`;t.has(e)||t.set(e,[]),t.get(e).push(n)}return`
    <section class="prog-study-notes">
      <h4>◆ Note di studio <span class="muted">(si aprono in Obsidian)</span></h4>
      ${[...t].map(([e,t])=>`
        <h5>${p(e)}</h5>
        <ul class="sub-pdf-list">${t.map(e=>`<li><a href="${p(C(e.vault_path))}">${p(e.title)}</a></li>`).join(``)}</ul>`).join(``)}
    </section>`}function W(e,t){if(e=L(e),t||=[],!e.length&&!t.length)return``;let n=new Set(H.map(e=>e.id).filter(Boolean)),r=H.map(t=>({...t,files:e.filter(e=>t.id?e.category===t.id:!n.has(e.category))})).filter(e=>e.files.length);return`
    <details class="prog-material">
      <summary>📄 Materiale d'esame <span class="muted">${e.length+t.length}</span></summary>
      <div class="prog-material-groups">
        ${r.map(e=>`
          <section>
            <h4>${p(e.label)}</h4>
            <ul class="sub-pdf-list">${z(e.files)}</ul>
          </section>`).join(``)}
      </div>
      ${U(t)}
    </details>`}function G(e,t,n=0){if(t.visible&&!t.visible.has(e.id))return``;let r=e.children.length>0,i=r?g(e):m(e),a=t.pointsByItem.get(e.id)||[],{personalNote:o,extraNotes:s}=M(t.annotationsByItem.get(e.id)||[]),c=a.length>0||!!o||s.length>0,l=!t.visible&&t.addingPointTo!==e.id&&!t.open.has(e.id),u=a.filter(e=>e.is_known).length,d=a.length?u?`${u}/${a.length}`:a.length:`+`;return`
    <li class="${l?`collapsed`:``}">
      <div class="node-row${n?` is-sub`:``}" ${t.isEditing?`draggable="true"`:``} data-id="${e.id}">
        ${t.isEditing?`<span class="grip" title="Trascina per spostare">⠿</span>`:``}
        ${r||c?`<button type="button" class="ghost toggle" data-toggle="${e.id}" aria-expanded="${!l}" aria-label="${l?`Apri`:`Chiudi`} ${p(e.title)}">▾</button>`:`<span class="toggle-spacer"></span>`}
        <button type="button" class="node-title" data-open-item="${e.id}">
          ${p(e.title)}${e.kind===`topic`?``:` <small>${p(E(e.kind))}</small>`}
          ${r?`<span class="node-summary">${p(e.children.map(e=>e.title).join(` · `))}</span>`:``}
        </button>
        <div class="sub-row-right">
          ${F(e,t)}
          ${V(e,t.notesByItem?.get(e.id))}
          ${Ne(e,t.filesByItem?.get(e.id))}
          ${Pe(e,t.notesByItem?.get(e.id))}
          ${t.isEditing?`<button type="button" class="sub-count${a.length?` has-points`:``}" data-add-point="${e.id}" title="${a.length?`${a.length} voci nell’elenco, ${u} già sapute. Aggiungine un’altra`:`Crea un elenco (es. le definizioni)`}" aria-label="Aggiungi voce all’elenco di ${p(e.title)}">☰ ${d}</button>`:a.length?`<span class="sub-count has-points" title="${a.length} voci nell’elenco, ${u} già sapute. Per aggiungerne usa Modifica">☰ ${d}</span>`:``}
          ${r?k(i):`${e.completion_pct==null?``:`<span class="sub-pct" title="Percentuale impostata a mano o dal voto di una sessione">${i}%</span>`}
                <select class="sub-status-select" data-status="${e.id}" style="--sc:${_(i)}" aria-label="Stato di ${p(e.title)}">${D(e.status)}</select>`}
          ${t.isEditing?`<button type="button" class="ghost sub-row-btn" data-add="${e.id}" title="Aggiungi sotto-argomento">+</button>
                 <button type="button" class="ghost sub-row-btn" data-del="${e.id}" title="Elimina">✕</button>`:``}
        </div>
      </div>
      <div class="sub-details">
        ${o?`<button type="button" class="sub-note" data-open-item="${e.id}" title="Modifica la nota">${p(o.content.trim())}</button>`:``}
        ${I(e,a,t)}
        ${s.map(e=>`<a class="sub-note${e.is_resolved?` done`:``}" href="#annotazioni" title="Apri le annotazioni"><span class="badge">${N[e.kind]}</span> ${p(e.content)}</a>`).join(``)}
      </div>
      ${r?`<ul class="tree">${e.children.map(e=>G(e,t,n+1)).join(``)}</ul>`:``}
    </li>`}function Ie({subject:e,roots:t,showAddRoot:n,ctx:r}){let i=t.map(e=>G(e,r)).join(``);return`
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
                          <input type="text" name="text" value="${p(e.text)}" required aria-label="Modifica voce" />
                          <button type="submit" class="day-mini-btn">Salva</button>
                          <button type="button" class="ghost day-mini-btn" data-cancel-edit>Annulla</button>
                        </form>
                      </li>`:`<li class="sub-check-item${e.is_known?` known`:``}">
                        <label title="Spunta quando la sai">
                          <input type="checkbox" data-point-known="${e.id}" ${e.is_known?`checked`:``} />
                          <span>${p(e.text)}</span>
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
  `}function q(e,t,n){return`
    <form id="sub-personal-note-form" class="stack" data-note-item="${e.id}" data-note-id="${t?.id||``}">
      <label class="sub-field-lbl" for="sub-personal-note-input">Nota personale</label>
      <textarea id="sub-personal-note-input" name="content" rows="3" placeholder="Scrivi qui le tue note per questo argomento…">${p(t?.content||``)}</textarea>
      <div class="row"><button type="submit">Salva nota</button></div>
    </form>
    ${n.length?`<div class="sub-list-box">
            <span class="sub-field-lbl">Annotazioni collegate</span>
            <ul class="sub-checklist">
              ${n.map(e=>`
                <li class="sub-check-item${e.is_resolved?` known`:``}">
                  <span class="sub-extra-text"><span class="badge">${N[e.kind]}</span> ${p(e.content)}</span>
                  ${e.kind===`deepen`?`<button type="button" class="ghost day-mini-btn" data-resolve="${e.id}" data-resolved="${e.is_resolved?`1`:``}">${e.is_resolved?`Risolto ✓`:`Risolvi`}</button>`:``}
                </li>`).join(``)}
            </ul>
            <a href="#annotazioni" class="home-ov-link">Modificale nelle Annotazioni ›</a>
          </div>`:``}
  `}function Le(e,t){let n=t.index.pendingOf(e.id),r=t.selectionByItem.get(e.id),{memory:i,recall:a,startDate:o,canStart:s}=t.reviewOf(e),c=t.index.reviewsOf(e.id).map(e=>e.rating).filter(e=>e!=null),l=n?x(y(),n.due_date):null,u=[n&&`Prossimo ripasso ${P(l)}`,i&&`memoria stimata ${i.pct}%`,c.length?`voti: ${c.slice(-5).join(`, `)}`:`mai ripassato`].filter(Boolean);return`
    <p class="muted sub-rev-facts">${p(u.join(` · `))}</p>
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
  `}function Re(e,t,n){let r=e.children.length>0,i=h.find(t=>t.id===e.status)?.pct??0;return`
    <form id="sub-rename-form" class="row" data-rename="${e.id}">
      <input type="text" name="title" value="${p(e.title)}" placeholder="Titolo argomento" aria-label="Titolo" required />
      <select name="kind" aria-label="Tipo">${T(e.kind)}</select>
      <button type="submit">Salva</button>
    </form>

    ${r?`<div class="sub-list-box">
            <span class="sub-field-lbl">Segna tutti i sotto-argomenti come (ora ${n}%)</span>
            <div class="sub-quick-pills">
              ${h.map(t=>`<button type="button" class="ghost sub-qpill" data-bulk-status="${e.id}" data-val="${t.id}" style="--qc:${_(t.pct)}">${p(t.label)}</button>`).join(``)}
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
  `}var ze=[{id:`notes`,label:`Elenco e note`},{id:`review`,label:`Ripasso`},{id:`settings`,label:`Modifica e stato`}];function Be({node:e,subject:t,modalTab:n,editingId:r,ctx:i}){if(!e||!t)return``;let a=e.children.length?g(e):m(e),{personalNote:o,extraNotes:s}=M(i.annotationsByItem.get(e.id)||[]),c=n===`review`?Le(e,i):n===`settings`?Re(e,t,a):K(e,i.pointsByItem.get(e.id)||[],r)+q(e,o,s);return`
    <div class="sub-modal-backdrop" data-modal-backdrop>
      <div class="sub-modal card" role="dialog" aria-modal="true" aria-labelledby="sub-modal-title" tabindex="-1" style="--subj:${p(t.color)};border-color:${p(t.color)}">
        <div class="sub-modal-head">
          <div class="sub-modal-title-wrap">
            <h2 id="sub-modal-title">${p(e.title)}</h2>
            <span class="badge">${p(E(e.kind))}</span>
            <span class="badge" style="border-color:${p(t.color)}">${p(t.name)}</span>
          </div>
          <div class="sub-modal-head-right">
            ${k(a)}
            <button type="button" class="ghost sub-row-btn" data-modal-close aria-label="Chiudi">✕</button>
          </div>
        </div>
        <div class="sub-tabs">
          ${ze.map(e=>`<button type="button" class="ghost sub-tab${n===e.id?` active`:``}" data-tab="${e.id}" aria-pressed="${n===e.id}">${e.label}</button>`).join(``)}
        </div>
        ${i.error?`<p class="tt-err" role="alert">${p(i.error)}</p>`:``}
        <div class="sub-modal-body stack">${c}</div>
      </div>
    </div>
  `}var Ve=[`#4f8cff`,`#e0a0dc`,`#f4c6aa`,`#7fd6a0`,`#f2d35c`,`#ff7b7b`,`#5fd0d0`,`#a98bff`],J=`sm-prog-collapsed`,He=[{id:`all`,label:`Tutto`},{id:`todo`,label:`Da finire`},{id:`review`,label:`Da ripassare`},{id:`suggest`,label:`Da mettere nei ripassi`}];function Ue(){try{return new Set(JSON.parse(localStorage.getItem(J)||`[]`))}catch{return new Set}}function Y(e){try{localStorage.setItem(J,JSON.stringify([...e]))}catch{}}async function X(h,g=null){h.innerHTML=`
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
  `;let v=h.querySelector(`.prog-page`),b=v.querySelector(`#prog-status`),S=v.querySelector(`#prog-body`),C={semesterId:null,focusSubjectId:g,showAddSubject:!1,manageSubjects:!1,collapsedSubjects:Ue(),openNodesBySubject:new Map,editingSubjects:new Set,addingRootSubjects:new Set,filter:`all`,search:``,addingPointTo:null,modalSubjectId:null,modalItemId:null,modalTab:`notes`,editingId:null,error:``,subjects:[],items:[],selections:[],reviews:[],sessions:[],exams:[],annotations:[],points:[],files:[],notes:[],intervals:{low:1,mid:3,high:7},rootsBySubject:new Map,byIdBySubject:new Map};g&&C.collapsedSubjects.has(g)&&(C.collapsedSubjects.delete(g),Y(C.collapsedSubjects));let E=e=>(C.openNodesBySubject.has(e)||C.openNodesBySubject.set(e,je(e)),C.openNodesBySubject.get(e)),D=(e,t)=>j(e,E(e).add(t)),k=e=>[...C.byIdBySubject.get(e).values()].filter(e=>e.children.length),A=e=>k(e).every(t=>E(e).has(t.id)),M=()=>C.subjects.map(e=>e.id),N={items:()=>re(M()),annotations:()=>le(M()),points:()=>n(M()),files:()=>ge(M()),notes:()=>d(M()),selections:he,reviews:ee,sessions:r,exams:ue},P=[`selections`,`reviews`];async function F(e){await Promise.all(e.map(async e=>{C[e]=await N[e]()})),e.includes(`items`)&&Me()}async function I(){let e=await l(C.semesterId);if(C.focusSubjectId&&!e.some(e=>e.id===C.focusSubjectId)){let t=await ae(C.focusSubjectId).catch(()=>null);t&&(e=[...e,t])}C.subjects=e}function Me(){C.rootsBySubject=new Map,C.byIdBySubject=new Map;for(let e of C.subjects){let t=ye(C.items.filter(t=>t.subject_id===e.id)),n=new Map,r=e=>e.forEach(e=>{n.set(e.id,e),r(e.children)});r(t),C.rootsBySubject.set(e.id,t),C.byIdBySubject.set(e.id,n)}C.modalItemId&&!L(C.modalItemId)&&K()}let L=e=>{for(let t of C.byIdBySubject.values())if(t.has(e))return t.get(e);return null};function R(){let e=y(),t=Oe(C),n=Te(C.reviews,e),r=Ae(De({items:C.items,selections:C.selections,exams:C.exams,eligible:pe,index:t,today:e}),n,e),i=new Map;for(let e of C.annotations)e.program_item_id&&(i.has(e.program_item_id)||i.set(e.program_item_id,[]),i.get(e.program_item_id).push(e));let a=new Map(r.map(e=>[e.item.id,e])),o=Ce(C.points),s=new Map,c=new Map;for(let e of C.files){let t=e.program_item_id?s:c,n=e.program_item_id||e.subject_id;t.has(n)||t.set(n,[]),t.get(n).push(e)}let l=new Map,u=new Map;for(let e of C.notes){let t=e.program_item_id?l:u,n=e.program_item_id||e.subject_id;t.has(n)||t.set(n,[]),t.get(n).push(e)}return{filesByItem:s,materialBySubject:c,notesByItem:l,studyNotesBySubject:u,today:e,index:t,load:n,suggestionByItem:a,annotationsByItem:i,pointsByItem:o,examDates:we(C.exams,e),selectionByItem:new Map(C.selections.map(e=>[e.program_item_id,e])),isDue:n=>{let r=t.pendingOf(n);return!!r&&r.due_date<=e},reviewOf:n=>({memory:Ee(n,t,e),recall:Se(n.id,C.items,o),startDate:a.get(n.id)?.due_date||be(e,C.intervals.low),canStart:t.inSession(n.id)||O(n).every(e=>pe.has(e.status))})}}let z=null;function B(e){let t=C.search.trim().toLowerCase();if(C.filter===`all`&&!t)return null;let n=e=>C.filter===`todo`?!e.children.length&&m(e)<100:C.filter===`review`?z.isDue(e.id):C.filter!==`suggest`||z.suggestionByItem.has(e.id),r=e=>!t||e.title.toLowerCase().includes(t)||(z.pointsByItem.get(e.id)||[]).some(e=>e.text.toLowerCase().includes(t))||(z.filesByItem.get(e.id)||[]).some(e=>e.title.toLowerCase().includes(t))||(z.notesByItem.get(e.id)||[]).some(e=>e.title.toLowerCase().includes(t)),i=new Set,a=(e,o,s)=>{let c=n(e)||o&&C.filter!==`todo`,l=r(e)||s&&!!t,u=e.children.map(e=>a(e,c,l)).some(Boolean),d=c&&l||u;return d&&i.add(e.id),d};return e.forEach(e=>a(e,!1,!1)),i}function Ne(){let e=C.subjects.flatMap(e=>C.rootsBySubject.get(e.id).flatMap(O)),t=C.subjects.map(e=>ve(C.rootsBySubject.get(e.id))).filter(e=>e!=null),n=t.length?Math.round(t.reduce((e,t)=>e+t,0)/t.length):0,r=C.items.map(e=>e.id),i={todo:e.filter(e=>m(e)<100).length,review:r.filter(z.isDue).length,suggest:z.suggestionByItem.size},a=C.points.filter(e=>L(e.item_id)),o=v.querySelector(`#prog-stats`);o.hidden=!C.subjects.length,o.innerHTML=`
      <span><strong>${n}%</strong> avanzamento medio</span>
      <span><strong>${e.length-i.todo}/${e.length}</strong> argomenti completati</span>
      <span><strong class="${i.review?`home-warn`:``}">${i.review}</strong> da ripassare</span>
      <span><strong>${a.filter(e=>e.is_known).length}/${a.length}</strong> voci che sai già</span>
    `,v.querySelector(`#prog-filters`).innerHTML=He.map(e=>`<button type="button" class="td-chip${e.id===C.filter?` active`:``}" data-filter="${e.id}" aria-pressed="${e.id===C.filter}">${e.label}${e.id===`all`?``:` <b>${i[e.id]}</b>`}</button>`).join(``);let s=v.querySelector(`#prog-manage-toggle`);s.textContent=C.manageSubjects?`Fine`:`Gestisci`,s.classList.toggle(`active`,C.manageSubjects),v.querySelector(`#prog-add-toggle`).classList.toggle(`active`,C.showAddSubject);let c=v.querySelector(`#prog-toggle-all`);c.hidden=!C.subjects.length,c.textContent=V()?`Comprimi tutto`:`Espandi tutto`}let V=()=>C.subjects.every(e=>!C.collapsedSubjects.has(e.id));function Pe(){return`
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
            ${Ve.map((e,t)=>`
              <label class="swatch" style="background:${e}">
                <input type="radio" name="color" value="${e}" ${t===0?`checked`:``} />
              </label>`).join(``)}
          </div>
          <button type="submit">Aggiungi materia</button>
        </form>
      </section>
    `}function Fe(e){let t=C.rootsBySubject.get(e.id)||[],n=B(t),r=!!n||!C.collapsedSubjects.has(e.id),i=C.editingSubjects.has(e.id),a=C.addingRootSubjects.has(e.id),o=ve(t),s=[...C.byIdBySubject.get(e.id).keys()].filter(z.isDue).length,c=z.examDates.get(e.id),l=c?x(z.today,c):null,u=[e.cfu&&`${e.cfu} CFU`,c&&(l===0?`esame oggi`:l===1?`esame domani`:`esame tra ${l} g`)].filter(Boolean);return`
      <article
        class="card prog-card${r?` is-open`:``}${i?` is-editing`:``}"
        id="prog-card-${e.id}"
        data-subject-card="${e.id}"
        style="--subj:${p(e.color)}; border-color: color-mix(in srgb, ${p(e.color)} 55%, var(--border))"
      >
        <div class="prog-card-head">
          <div class="prog-card-head-top">
            <button type="button" class="prog-card-toggle" data-subj-toggle="${e.id}" aria-expanded="${r}">
              <span class="prog-chevron" aria-hidden="true">▾</span>
              <span class="dot" style="background:${p(e.color)}"></span>
              <span class="prog-card-title">${p(e.name)}</span>
            </button>
            <span class="pct" style="color:${o==null?`var(--muted)`:_(o)}">${o==null?`—`:o+`%`}</span>
          </div>
          <div class="prog-card-sub">
            <span class="muted">${p(u.join(` · `))}</span>
            ${s?`<a href="#ripassi" class="badge badge-late">${s} da ripassare</a>`:``}
            <div class="prog-card-actions">
              ${/^https?:\/\//i.test(e.drive_url||``)?`<a href="${p(e.drive_url)}" class="prog-drive-link" target="_blank" rel="noopener noreferrer">Drive</a>`:``}
              ${r&&!n&&k(e.id).length?`<button type="button" class="ghost sub-top-btn" data-subj-groups="${e.id}" title="Apri o chiudi tutte le lezioni">${A(e.id)?`Comprimi`:`Espandi`}</button>`:``}
              <button type="button" class="ghost sub-top-btn${a?` active`:``}" data-subj-add-root="${e.id}">+ Argomento</button>
              <button type="button" class="ghost sub-top-btn${i?` active`:``}" data-subj-edit="${e.id}" title="Riordina, aggiungi ed elimina">${i?`Fine`:`Modifica`}</button>
              ${C.manageSubjects?`<button type="button" class="ghost sub-row-btn sub-danger-btn" data-del-subject="${e.id}" aria-label="Elimina materia" title="Elimina materia">✕</button>`:``}
            </div>
          </div>
          <div class="bar"><span style="width:${o??0}%; background:${_(o??0)}"></span></div>
        </div>
        ${r?`<div class="prog-card-body">${Ie({subject:e,roots:t,showAddRoot:a,ctx:{...z,visible:n,isEditing:i,open:E(e.id),addingPointTo:C.addingPointTo}})}</div>`:``}
      </article>
    `}let H=null;function U({preserveScroll:e=!0}={}){if(!S.isConnected)return;let t=window.scrollY,n=S.querySelector(`.sub-modal`),r=n?.scrollTop||0,i=S.querySelector(`#sub-personal-note-input`),a=i&&i.value!==i.defaultValue?{item:i.form.dataset.noteItem,text:i.value}:null;z=R(),Ne();let o=C.subjects.find(e=>e.id===C.modalSubjectId);if(S.innerHTML=`
      ${C.showAddSubject?Pe():``}
      ${C.error?`<p class="tt-err" role="alert">${p(C.error)}</p>`:``}
      ${C.subjects.length?`<div class="prog-grid">${C.subjects.map(Fe).join(``)}</div>`:`<section class="card"><p class="muted">Nessuna materia. Premi <strong>+ Materia</strong> in alto per aggiungere la prima.</p></section>`}
      ${Be({node:C.modalItemId?L(C.modalItemId):null,subject:o,modalTab:C.modalTab,editingId:C.editingId,ctx:{...z,error:C.error}})}
    `,a&&a.item===C.modalItemId){let e=S.querySelector(`#sub-personal-note-input`);e&&(e.value=a.text)}let s=S.querySelector(`.sub-modal`);s&&(s.scrollTop=r),e&&window.scrollTo(0,t),s&&!n?(H=C.modalItemId,s.focus({preventScroll:!0})):!s&&n&&H&&(S.querySelector(`[data-open-item="${H}"]`)?.focus({preventScroll:!0}),H=null)}let W=async(e,t)=>{C.error=``;try{await e(),await F(t)}catch(e){C.error=`Errore: `+e.message}return U(),!C.error};function G(e,t){C.modalSubjectId=L(e)?.subject_id||null,C.modalItemId=e,C.modalTab=t,C.editingId=null,C.error=``,U()}function K(){C.modalItemId=null,C.modalSubjectId=null,C.editingId=null}let q=(e,t)=>t?C.byIdBySubject.get(e)?.get(t)?.children||[]:C.rootsBySubject.get(e)||[],Le=(e,t,n)=>{let r=C.byIdBySubject.get(e);if(!r)return!1;for(let e=r.get(t);e;e=r.get(e.parent_id))if(e.id===n)return!0;return!1};async function Re(e,t,n,r){let i=C.byIdBySubject.get(e),a=i?.get(t),o=i?.get(n);if(!a||!o)return;let s=r===`inside`?n:o.parent_id??null;s&&D(e,s);let c=q(e,s).filter(e=>e.id!==t),l=c.length;r!==`inside`&&(l=c.findIndex(e=>e.id===n)+ +(r===`after`)),c.splice(l,0,a),await Promise.all(c.map((e,n)=>e.id===t?f(e.id,{parent_id:s,position:n}):e.position===n?null:f(e.id,{position:n})))}async function ze(e){await t(e.id)}async function J(e){await i(e),C.collapsedSubjects.delete(e),C.editingSubjects.delete(e),C.addingRootSubjects.delete(e),Y(C.collapsedSubjects),await I()}async function X(e,t){await f(e,{status:t,completion_pct:null}),await c(e,t,C.intervals.low).catch(()=>null)}let We=(e,t)=>ke({review:e,rating:t,index:z.index,load:z.load,examDate:z.examDates.get(e.program_items?.subject_id),intervals:C.intervals,today:z.today}),Ge=(e,t)=>{let n=z.selectionByItem.get(e)?.review_type||(L(e).kind===`exercise`?`exercises`:`theory`);return W(()=>o([{program_item_id:e,review_type:n,due_date:t}]),P)};v.querySelector(`#prog-search`).oninput=e=>{C.search=e.target.value,U()},v.querySelector(`#prog-filters`).onclick=e=>{let t=e.target.closest(`[data-filter]`);t&&(C.filter=t.dataset.filter,U())},v.querySelector(`#prog-add-toggle`).onclick=()=>{C.showAddSubject=!C.showAddSubject,U(),C.showAddSubject&&S.querySelector(`#subject-form input[name="name"]`)?.focus()},v.querySelector(`#prog-manage-toggle`).onclick=()=>{C.manageSubjects=!C.manageSubjects,U()},v.querySelector(`#prog-toggle-all`).onclick=()=>{V()?C.subjects.forEach(e=>C.collapsedSubjects.add(e.id)):C.collapsedSubjects.clear(),Y(C.collapsedSubjects),U()};async function Ke(e,t,n){let r=xe(t);r.length&&await W(()=>oe(e,r),[`points`])&&S.querySelector(n)?.focus({preventScroll:!0})}S.onsubmit=e=>{e.preventDefault();let t=e.target,n=t.querySelector(`[type="submit"]`),r=()=>{n&&(n.disabled=!0)};if(t.id===`subject-form`)return r(),W(async()=>{let e=await me(C.semesterId,{name:t.name.value.trim(),color:t.color.value,cfu:t.cfu.value?Number(t.cfu.value):null,drive_url:t.drive_url.value.trim()||null});e?.id&&(C.collapsedSubjects.delete(e.id),Y(C.collapsedSubjects)),C.showAddSubject=!1,await I()},[`items`]);if(t.id===`sub-personal-note-form`){let{noteItem:e,noteId:n}=t.dataset,i=t.elements.content.value.trim();return r(),W(async()=>{i?n?await u(n,{content:i}):await ce({note_date:y(),subject_id:L(e).subject_id,program_item_id:e,kind:`general`,content:i}):n&&await s(n),t.elements.content.defaultValue=t.elements.content.value},[`annotations`])}if(t.dataset.addPointForm)return r(),Ke(t.dataset.addPointForm,t.elements.text.value,`[data-add-point-form] input`);if(t.id===`sub-points-form`)return r(),Ke(t.dataset.item,t.elements.text.value,`#sub-points-form textarea`);if(t.dataset.editPointForm){let e=t.elements.text.value.trim();return e?W(async()=>{await a(t.dataset.editPointForm,{text:e}),C.editingId=null},[`points`]):void 0}if(t.dataset.revComplete){let e=C.reviews.find(e=>e.id===t.dataset.revComplete),n=Number(t.elements.rating.value);return r(),W(()=>de(e,{rating:n,notes:t.elements.notes.value.trim()||null,nextDate:We(e,n).date}),P)}if(t.dataset.revStart)return r(),Ge(t.dataset.revStart,t.elements.due_date.value);if(t.id===`sub-rename-form`){let e=t.elements.title.value.trim();return e?W(()=>f(t.dataset.rename,{title:e,kind:t.elements.kind.value}),[`items`]):void 0}if(t.dataset.parent!==void 0){let e=t.dataset.parent||null,n=t.dataset.subjectId,i=t.elements.title.value.trim();return i?(r(),e&&D(n,e),W(()=>_e(n,e,i,t.elements.kind.value,q(n,e).length),[`items`]).then(()=>{let t=e?`.sub-modal [data-parent="${e}"] input`:`[data-subject-card="${n}"] .prog-add-root input`;S.querySelector(t)?.focus({preventScroll:!0})})):void 0}};let qe={subjToggle(e){C.collapsedSubjects.delete(e)||C.collapsedSubjects.add(e),Y(C.collapsedSubjects),U()},subjGroups(e){let t=E(e);A(e)?t.clear():k(e).forEach(e=>t.add(e.id)),j(e,t),U()},subjAddRoot(e){let t=C.collapsedSubjects.delete(e);t&&Y(C.collapsedSubjects),(t||!C.addingRootSubjects.delete(e))&&C.addingRootSubjects.add(e),U(),S.querySelector(`[data-subject-card="${e}"] .prog-add-root input`)?.focus()},subjEdit(e){let t=C.collapsedSubjects.delete(e);t&&Y(C.collapsedSubjects),(t||!C.editingSubjects.delete(e))&&C.editingSubjects.add(e),U()},async delSubject(e){await w(`Eliminare la materia? Verranno eliminati anche argomenti, elenchi e dati collegati.`)&&W(()=>J(e),[`items`,`annotations`,`points`,`exams`,`sessions`,...P])},toggle(e,t){let n=t.closest(`[data-subject-card]`).dataset.subjectCard,r=E(n),i=t.closest(`li`).classList.toggle(`collapsed`);t.setAttribute(`aria-expanded`,String(!i));let a=L(e)?.title||``;t.setAttribute(`aria-label`,`${i?`Apri`:`Chiudi`} ${a}`),i?r.delete(e):r.add(e),j(n,r);let o=S.querySelector(`[data-subj-groups="${n}"]`);o&&(o.textContent=A(n)?`Comprimi`:`Espandi`)},openItem(e){G(e,`notes`)},openReview(e){G(e,`review`)},startReview(e,t){t.disabled=!0,Ge(e,z.suggestionByItem.get(e).due_date)},addPoint(e){C.addingPointTo=C.addingPointTo===e?null:e,U(),S.querySelector(`[data-add-point-form] input`)?.focus({preventScroll:!0})},addPointClose(){C.addingPointTo=null,U()},tab(e){C.modalTab=e,U()},edit(e){C.editingId=e,U(),S.querySelector(`[data-edit-point-form] input`)?.focus()},cancelEdit(){C.editingId=null,U()},delPoint(e){W(()=>ne([e]),[`points`])},resolve(e,t){W(()=>u(e,{is_resolved:!t.dataset.resolved}),[`annotations`])},bulkStatus(e,t){let n=O(L(e));W(()=>Promise.all(n.map(e=>X(e.id,t.dataset.val))),[`items`,...P])},follow(e){W(()=>ie(e,L(e).kind===`exercise`?`exercises`:`theory`),P)},async unfollow(e){await w(`Togliere questo argomento dai ripassi? Si eliminano anche i ripassi già fatti e i loro voti.`)&&W(()=>te(e),P)},async del(e){await w(`Eliminare questo argomento con i suoi sotto-argomenti e i loro elenchi?`)&&W(()=>ze(L(e)),[`items`,`annotations`,`points`,...P])},add(e,t){let n=t.closest(`li`);if(n.querySelector(`:scope > .inline-add`))return;let r=document.createElement(`form`);r.className=`row inline-add`,r.dataset.parent=e,r.dataset.subjectId=L(e).subject_id,r.innerHTML=`
        <input name="title" placeholder="Nuovo sotto-argomento" aria-label="Nuovo sotto-argomento" required />
        <select name="kind" aria-label="Tipo">${T(`topic`)}</select>
        <button type="submit">Aggiungi</button>
        <button type="button" class="ghost" data-cancel>Annulla</button>
      `,n.querySelector(`.node-row`).after(r),r.elements.title.focus()},cancel(e,t){t.closest(`form`).remove()}},Je=(e=null)=>S.querySelectorAll(`details.sub-pdf[open]`).forEach(t=>{t!==e&&(t.open=!1)});S.addEventListener(`toggle`,e=>{e.target.matches?.(`details.sub-pdf`)&&e.target.open&&Je(e.target)},!0),v.addEventListener(`click`,e=>{e.target.closest(`details.sub-pdf`)||Je()}),S.onclick=e=>{if(e.target.matches(`[data-modal-backdrop]`)||e.target.closest(`[data-modal-close]`)){K(),U();return}if(e.target.closest(`#prog-close-add`)){C.showAddSubject=!1,U();return}let t=e.target.closest(`button`),n=t&&Object.keys(qe).find(e=>e in t.dataset);n&&qe[n](t.dataset[n],t)},S.onchange=e=>{let t=e.target,{pointKnown:n,status:r,pct:i}=t.dataset;if(n)W(()=>a(n,{is_known:t.checked}),[`points`]);else if(r)W(()=>X(r,t.value),[`items`,...P]);else if(i){let e=t.value.trim(),n=e===``?null:Math.min(100,Math.max(0,Math.round(Number(e))));W(()=>f(i,{completion_pct:n}),[`items`])}else if(t.name===`rating`){let e=t.closest(`[data-rev-complete]`),{days:n,why:r}=We(C.reviews.find(t=>t.id===e.dataset.revComplete),Number(t.value));e.querySelector(`[data-rev-next]`).textContent=`Prossimo ripasso tra ${n} g${r?` · ${r}`:``}`}};let Z=null,Q=null,$=()=>S.querySelectorAll(`.drop-before, .drop-after, .drop-inside`).forEach(e=>e.classList.remove(`drop-before`,`drop-after`,`drop-inside`)),Ye=(e,t)=>{let n=t.getBoundingClientRect(),r=(e.clientY-n.top)/n.height;return r<.3?`before`:r>.7?`after`:`inside`};S.ondragstart=e=>{let t=e.target.closest?.(`.node-row`),n=t?.closest(`[data-subject-card]`)?.dataset.subjectCard;t&&n&&C.editingSubjects.has(n)&&(Z=t.dataset.id,Q=n,e.dataTransfer.effectAllowed=`move`,e.dataTransfer.setData(`text/plain`,Z),t.classList.add(`dragging`))},S.ondragend=()=>{Z=null,Q=null,S.querySelectorAll(`.dragging`).forEach(e=>e.classList.remove(`dragging`)),$()};let Xe=e=>{let t=e.target.closest?.(`.node-row`),n=t?.closest(`[data-subject-card]`)?.dataset.subjectCard;return t&&Z&&n===Q&&!Le(n,t.dataset.id,Z)?t:null};S.ondragover=e=>{let t=Xe(e);t&&(e.preventDefault(),$(),t.classList.add(`drop-`+Ye(e,t)))},S.ondrop=e=>{let t=Xe(e);if(!t)return;e.preventDefault();let n=Ye(e,t),r=Z,i=Q;Z=null,Q=null,$(),W(()=>Re(i,r,t.dataset.id,n),[`items`])};let Ze=e=>{if(!S.isConnected){window.removeEventListener(`keydown`,Ze);return}if(e.key!==`Escape`)return;let t=S.querySelector(`details.sub-pdf[open]`);if(t)t.open=!1,t.querySelector(`summary`)?.focus();else{if(C.modalItemId)K();else if(C.addingPointTo)C.addingPointTo=null;else return;U()}};window.addEventListener(`keydown`,Ze);try{let t=await e();if(!t){b.textContent=`Prima crea l’anno accademico dalla Home.`;return}let n=await se(t.id);if(C.semesterId=n.id,await I(),await Promise.all([F([`items`,`annotations`,`points`]),...[`selections`,`reviews`,`sessions`,`exams`,`files`,`notes`].map(e=>F([e]).catch(()=>null)),fe().then(e=>{C.intervals=e}).catch(()=>null)]),b.textContent=`${n.name} · Anno accademico ${t.label}`,v.querySelector(`#prog-tools`).hidden=!1,U({preserveScroll:!1}),g){let e=S.querySelector(`#prog-card-${g}`);e&&(e.scrollIntoView({behavior:`smooth`,block:`start`}),e.classList.add(`prog-card-focus`),setTimeout(()=>e.classList.remove(`prog-card-focus`),1600))}}catch(e){b.textContent=`Errore: `+e.message}}export{X as renderProgram};