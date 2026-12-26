import{$t as e,At as t,Bt as n,D as r,Et as i,F as a,It as o,K as s,L as c,P as l,Q as u,X as d,Zt as f,_ as ee,_t as te,a as ne,at as re,bt as ie,f as ae,gt as oe,ht as se,kt as ce,lt as le,mt as ue,p as de,q as fe,r as pe,ut as me,vt as he,w as ge,xt as _e,z as ve}from"./index-CEX9TA-x.js";import{a as p,l as ye,n as m,o as h,r as be,s as g,t as _}from"./calculations-BiiBCiSM.js";import{d as xe,f as v}from"./daily-BRyJ3Rvd.js";import{i as Se,n as Ce,r as y,t as we}from"./points-Ce29lQ4h.js";import{a as Te,c as Ee,i as De,l as Oe,n as ke,o as Ae,r as b,s as je,t as x}from"./reviews-B8dcTnsq.js";import{t as S}from"./obsidian-apeYSwt8.js";import{t as C}from"./confirm-DPdcaec5.js";function w(e){return _.map(t=>`<option value="${t.id}" ${t.id===e?`selected`:``}>${t.label}</option>`).join(``)}function T(e){return _.find(t=>t.id===e)?.label||``}function E(e){return m.map(t=>`<option value="${t.id}" ${t.id===e?`selected`:``}>${t.label}</option>`).join(``)}function D(e){return e.children?.length?e.children.flatMap(D):[e]}function O(e){let t=Math.max(0,Math.min(100,e??0)),n=g(t);return`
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
  `}var k=e=>`sm-collapsed-${e}`;function Me(e){try{return new Set(JSON.parse(localStorage.getItem(k(e))||`[]`))}catch{return new Set}}function Ne(e,t){try{localStorage.setItem(k(e),JSON.stringify([...t]))}catch{}}function A(e){let t=e.find(e=>e.kind===`general`)||null;return{personalNote:t,extraNotes:e.filter(e=>e!==t)}}var j={deepen:`Da approfondire`,lesson:`Lezione`,general:`Nota`};function M(e){return e<0?`in ritardo di ${-e} g`:e===0?`oggi`:e===1?`domani`:`tra ${e} g`}function N(t,n){let r=n.index.pendingOf(t.id);if(r){let e=b(v(),r.due_date);return`<button type="button" class="sub-rev${e<0?` is-late`:e===0?` is-today`:``}" data-open-review="${t.id}" title="Ripasso ${M(e)}: apri">↻ ${e<0?`${-e} g fa`:M(e)}</button>`}let i=n.selectionByItem.get(t.id);if(i)return`<button type="button" class="sub-rev" data-open-review="${t.id}" title="${i.first_review_generated?`Nessun ripasso in programma`:`Il primo ripasso parte quando lo segni come «Studiato»`}">↻ ${i.first_review_generated?`fermo`:`in attesa`}</button>`;let a=n.suggestionByItem.get(t.id);return a?`<button type="button" class="sub-rev is-new" data-start-review="${t.id}" title="${e(`${a.reasons.join(`, `)}. Primo ripasso ${M(b(v(),a.due_date))}`)}">+ Ripasso</button>`:``}function P(t,n,r){let i=r.addingPointTo===t.id;return!n.length&&!i?``:`
    <ul class="sub-points">
      ${n.map(t=>`
        <li class="${t.is_known?`known`:``}">
          <label title="Spunta quando la sai">
            <input type="checkbox" data-point-known="${t.id}" ${t.is_known?`checked`:``} />
            <span>${e(t.text)}</span>
          </label>
        </li>`).join(``)}
      ${i?`<li>
              <form class="sub-point-add" data-add-point-form="${t.id}">
                <input type="text" name="text" placeholder="Es. Definizione di massimo" aria-label="Nuova voce dell’elenco" required />
                <button type="submit" class="ghost">Aggiungi</button>
                <button type="button" class="ghost" data-add-point-close>Fine</button>
              </form>
            </li>`:``}
    </ul>
  `}var F=e=>/^https:\/\//i.test(String(e));function I(t){return t.filter(e=>F(e.url)).map(t=>`<li><a href="${e(t.url)}" target="_blank" rel="noopener noreferrer">${e(t.title)}</a></li>`).join(``)}function L({icon:t,cls:n,what:r,n:i,links:a}){if(!a.length)return``;let o=e=>e.external?` target="_blank" rel="noopener noreferrer"`:``;if(a.length===1){let i=a[0];return`<a class="sub-pdf-direct ${n}" href="${e(i.href)}"${o(i)} title="Apri ${r}: ${e(i.title)}" aria-label="Apri ${r} ${e(i.title)}">${t}</a>`}return`
    <details class="sub-pdf ${n}">
      <summary title="${a.length} link: ${r}" aria-label="${r} di ${e(i.title)} (${a.length})">${t}<small>${a.length}</small></summary>
      <ul class="sub-pdf-list">${a.map(t=>`<li><a href="${e(t.href)}"${o(t)}>${e(t.title)}</a></li>`).join(``)}</ul>
    </details>`}function R(e,t){return L({icon:`📄`,cls:`is-pdf`,what:`il PDF`,n:e,links:(t||[]).filter(e=>F(e.url)).map(e=>({title:e.title,href:e.url,external:!0}))})}function z(e,t){let n=new Set,r=[],i=(e,t)=>{t&&!n.has(t)&&(n.add(t),r.push({title:e,href:S(t)}))};i(V(e.obsidian_path),e.obsidian_path);for(let e of t||[])e.kind===`nota`&&i(e.title,e.vault_path);return L({icon:`◆`,cls:`is-obsidian`,what:`la nota in Obsidian`,n:e,links:r})}function B(e,t){return L({icon:`🗒`,cls:`is-cheatsheet`,what:`il cheatsheet in Obsidian`,n:e,links:(t||[]).filter(e=>e.kind===`cheatsheet`).map(e=>({title:e.title,href:S(e.vault_path)}))})}var V=e=>String(e||``).split(`/`).pop().replace(/\.(md|pdf)$/i,``),H=[{id:`teoria`,label:`Domande di teoria e quesiti`},{id:`esercizi`,label:`Esercizi`},{id:`esami`,label:`Esami`},{id:`guide`,label:`Formulari e guide`},{id:null,label:`Altro`}];function U(t){if(!t.length)return``;let n=new Map;for(let e of t){let t=e.group_label||`Note`;n.has(t)||n.set(t,[]),n.get(t).push(e)}return`
    <section class="prog-study-notes">
      <h4>◆ Note di studio <span class="muted">(si aprono in Obsidian)</span></h4>
      ${[...n].map(([t,n])=>`
        <h5>${e(t)}</h5>
        <ul class="sub-pdf-list">${n.map(t=>`<li><a href="${e(S(t.vault_path))}">${e(t.title)}</a></li>`).join(``)}</ul>`).join(``)}
    </section>`}function W(t,n){if(t=(t||[]).filter(e=>F(e.url)),n||=[],!t.length&&!n.length)return``;let r=new Set(H.map(e=>e.id).filter(Boolean)),i=H.map(e=>({...e,files:t.filter(t=>e.id?t.category===e.id:!r.has(t.category))})).filter(e=>e.files.length);return`
    <details class="prog-material">
      <summary>📄 Materiale d'esame <span class="muted">${t.length+n.length}</span></summary>
      <div class="prog-material-groups">
        ${i.map(t=>`
          <section>
            <h4>${e(t.label)}</h4>
            <ul class="sub-pdf-list">${I(t.files)}</ul>
          </section>`).join(``)}
      </div>
      ${U(n)}
    </details>`}function G(t,n,r=0){if(n.visible&&!n.visible.has(t.id))return``;let i=t.children.length>0,a=i?h(t):p(t),o=n.pointsByItem.get(t.id)||[],{personalNote:s,extraNotes:c}=A(n.annotationsByItem.get(t.id)||[]),l=o.length>0||!!s||c.length>0,u=!n.visible&&n.addingPointTo!==t.id&&n.collapsed.has(t.id),d=o.filter(e=>e.is_known).length,f=o.length?d?`${d}/${o.length}`:o.length:`+`;return`
    <li class="${u?`collapsed`:``}">
      <div class="node-row${r?` is-sub`:``}" ${n.isEditing?`draggable="true"`:``} data-id="${t.id}">
        ${n.isEditing?`<span class="grip" title="Trascina per spostare">⠿</span>`:``}
        ${i||l?`<button type="button" class="ghost toggle" data-toggle="${t.id}" aria-expanded="${!u}" aria-label="${u?`Apri`:`Chiudi`} ${e(t.title)}">▾</button>`:`<span class="toggle-spacer"></span>`}
        <button type="button" class="node-title" data-open-item="${t.id}">
          ${e(t.title)}${t.kind===`topic`?``:` <small>${e(T(t.kind))}</small>`}
        </button>
        <div class="sub-row-right">
          ${N(t,n)}
          ${z(t,n.notesByItem?.get(t.id))}
          ${R(t,n.filesByItem?.get(t.id))}
          ${B(t,n.notesByItem?.get(t.id))}
          ${n.isEditing?`<button type="button" class="sub-count${o.length?` has-points`:``}" data-add-point="${t.id}" title="${o.length?`${o.length} voci nell’elenco, ${d} già sapute. Aggiungine un’altra`:`Crea un elenco (es. le definizioni)`}" aria-label="Aggiungi voce all’elenco di ${e(t.title)}">☰ ${f}</button>`:o.length?`<span class="sub-count has-points" title="${o.length} voci nell’elenco, ${d} già sapute. Per aggiungerne usa Modifica">☰ ${f}</span>`:``}
          ${i?O(a):`${t.completion_pct==null?``:`<span class="sub-pct" title="Percentuale impostata a mano o dal voto di una sessione">${a}%</span>`}
                <select class="sub-status-select" data-status="${t.id}" style="--sc:${g(a)}" aria-label="Stato di ${e(t.title)}">${E(t.status)}</select>`}
          ${n.isEditing?`<button type="button" class="ghost sub-row-btn" data-add="${t.id}" title="Aggiungi sotto-argomento">+</button>
                 <button type="button" class="ghost sub-row-btn" data-del="${t.id}" title="Elimina">✕</button>`:``}
        </div>
      </div>
      <div class="sub-details">
        ${s?`<button type="button" class="sub-note" data-open-item="${t.id}" title="Modifica la nota">${e(s.content.trim())}</button>`:``}
        ${P(t,o,n)}
        ${c.map(t=>`<a class="sub-note${t.is_resolved?` done`:``}" href="#annotazioni" title="Apri le annotazioni"><span class="badge">${j[t.kind]}</span> ${e(t.content)}</a>`).join(``)}
      </div>
      ${i?`<ul class="tree">${t.children.map(e=>G(e,n,r+1)).join(``)}</ul>`:``}
    </li>`}function Pe({subject:e,roots:t,showAddRoot:n,ctx:r}){let i=t.map(e=>G(e,r)).join(``);return`
    ${W(r.materialBySubject?.get(e.id),r.studyNotesBySubject?.get(e.id))}
    ${n||r.isEditing?`<form class="prog-inline-add-box prog-add-root" data-parent="" data-subject-id="${e.id}">
            <input name="title" placeholder="Nuovo argomento (es. Limiti)" aria-label="Nuovo argomento" required />
            <select name="kind" aria-label="Tipo">${w(`topic`)}</select>
            <button type="submit">Aggiungi</button>
          </form>`:``}
    ${i.trim()?`<ul class="tree root">${i}</ul>`:`<p class="muted prog-empty">${t.length?`Nessun argomento con questo filtro.`:`Nessun argomento. Premi <strong>+ Argomento</strong> per aggiungere il primo.`}</p>`}
  `}function K(t,n,r){return`
    <div class="sub-list-box">
      <span class="sub-field-lbl">Elenco (definizioni, proprietà, funzioni…)</span>
      ${n.length?`<ul class="sub-checklist">
              ${n.map(t=>r===t.id?`<li class="sub-check-item">
                        <form class="row sub-inline-edit-form" data-edit-point-form="${t.id}">
                          <input type="text" name="text" value="${e(t.text)}" required aria-label="Modifica voce" />
                          <button type="submit" class="day-mini-btn">Salva</button>
                          <button type="button" class="ghost day-mini-btn" data-cancel-edit>Annulla</button>
                        </form>
                      </li>`:`<li class="sub-check-item${t.is_known?` known`:``}">
                        <label title="Spunta quando la sai">
                          <input type="checkbox" data-point-known="${t.id}" ${t.is_known?`checked`:``} />
                          <span>${e(t.text)}</span>
                        </label>
                        <button type="button" class="ghost day-mini-btn" data-edit="${t.id}" aria-label="Modifica voce">✎</button>
                        <button type="button" class="ghost day-mini-btn" data-del-point="${t.id}" aria-label="Elimina voce">✕</button>
                      </li>`).join(``)}
            </ul>`:`<p class="muted sub-empty-note">Nessuna voce. Resta solo nel Programma e ti viene riproposta durante i ripassi.</p>`}
      <form id="sub-points-form" class="sub-points-form" data-item="${t.id}">
        <textarea name="text" rows="2" placeholder="Una voce per riga: puoi incollare un elenco intero" aria-label="Nuove voci" required></textarea>
        <button type="submit" class="ghost">+ Aggiungi</button>
      </form>
    </div>
  `}function Fe(t,n,r){return`
    <form id="sub-personal-note-form" class="stack" data-note-item="${t.id}" data-note-id="${n?.id||``}">
      <label class="sub-field-lbl" for="sub-personal-note-input">Nota personale</label>
      <textarea id="sub-personal-note-input" name="content" rows="3" placeholder="Scrivi qui le tue note per questo argomento…">${e(n?.content||``)}</textarea>
      <div class="row"><button type="submit">Salva nota</button></div>
    </form>
    ${r.length?`<div class="sub-list-box">
            <span class="sub-field-lbl">Annotazioni collegate</span>
            <ul class="sub-checklist">
              ${r.map(t=>`
                <li class="sub-check-item${t.is_resolved?` known`:``}">
                  <span class="sub-extra-text"><span class="badge">${j[t.kind]}</span> ${e(t.content)}</span>
                  ${t.kind===`deepen`?`<button type="button" class="ghost day-mini-btn" data-resolve="${t.id}" data-resolved="${t.is_resolved?`1`:``}">${t.is_resolved?`Risolto ✓`:`Risolvi`}</button>`:``}
                </li>`).join(``)}
            </ul>
            <a href="#annotazioni" class="home-ov-link">Modificale nelle Annotazioni ›</a>
          </div>`:``}
  `}function Ie(t,n){let r=n.index.pendingOf(t.id),i=n.selectionByItem.get(t.id),{memory:a,recall:o,startDate:s,canStart:c}=n.reviewOf(t),l=n.index.reviewsOf(t.id).map(e=>e.rating).filter(e=>e!=null),u=r?b(v(),r.due_date):null,d=[r&&`Prossimo ripasso ${M(u)}`,a&&`memoria stimata ${a.pct}%`,l.length?`voti: ${l.slice(-5).join(`, `)}`:`mai ripassato`].filter(Boolean);return`
    <p class="muted sub-rev-facts">${e(d.join(` · `))}</p>
    ${y(o,t.id)}
    ${r?`<form class="rev-complete-form" data-rev-complete="${r.id}">
            <fieldset class="rev-rate">
              <legend class="muted">Com’è andata?</legend>
              ${x.map(e=>`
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
          </form>`:c||i?.first_review_generated?`<form class="row sub-rev-start" data-rev-start="${t.id}">
              <label class="sub-field-col"><span class="sub-field-lbl">Primo ripasso</span>
                <input type="date" name="due_date" value="${s}" min="${v()}" required />
              </label>
              <button type="submit">Metti nei ripassi</button>
            </form>`:i?`<p class="muted">È tra gli argomenti seguiti: il primo ripasso parte da solo quando lo segni come «Studiato».</p>`:`<p class="muted">Non risulta ancora studiato. Puoi seguirlo da ora: il primo ripasso parte da solo quando lo segni come «Studiato».</p>
               <button type="button" data-follow="${t.id}">Segui nei ripassi</button>`}
    <div class="row sub-rev-end">
      <a href="#ripassi" class="home-ov-link">Tutti i ripassi ›</a>
      ${i?`<button type="button" class="ghost sub-danger-btn" data-unfollow="${t.id}">Togli dai ripassi</button>`:``}
    </div>
  `}function Le(t,n,r){let i=t.children.length>0,a=m.find(e=>e.id===t.status)?.pct??0;return`
    <form id="sub-rename-form" class="row" data-rename="${t.id}">
      <input type="text" name="title" value="${e(t.title)}" placeholder="Titolo argomento" aria-label="Titolo" required />
      <select name="kind" aria-label="Tipo">${w(t.kind)}</select>
      <button type="submit">Salva</button>
    </form>

    ${i?`<div class="sub-list-box">
            <span class="sub-field-lbl">Segna tutti i sotto-argomenti come (ora ${r}%)</span>
            <div class="sub-quick-pills">
              ${m.map(n=>`<button type="button" class="ghost sub-qpill" data-bulk-status="${t.id}" data-val="${n.id}" style="--qc:${g(n.pct)}">${e(n.label)}</button>`).join(``)}
            </div>
          </div>`:`<div class="sub-status-grid">
            <label class="sub-field-col">
              <span class="sub-field-lbl">Stato</span>
              <select data-status="${t.id}" aria-label="Stato">${E(t.status)}</select>
            </label>
            <label class="sub-field-col">
              <span class="sub-field-lbl">Percentuale manuale (%)</span>
              <input class="pct-input" type="number" min="0" max="100" step="5"
                     data-pct="${t.id}" value="${t.completion_pct??``}" placeholder="Auto (${a}%)"
                     aria-label="Percentuale" />
            </label>
          </div>`}

    <div class="sub-list-box">
      <span class="sub-field-lbl">Aggiungi sotto-argomento</span>
      <form class="row sub-list-form" data-parent="${t.id}" data-subject-id="${n.id}">
        <input name="title" placeholder="Titolo del sotto-argomento" aria-label="Titolo del sotto-argomento" required />
        <select name="kind" aria-label="Tipo">${w(`topic`)}</select>
        <button type="submit" class="ghost">+ Aggiungi</button>
      </form>
    </div>

    <div class="sub-danger-row">
      <button type="button" class="ghost sub-danger-btn" data-del="${t.id}">Elimina argomento</button>
    </div>
  `}var Re=[{id:`notes`,label:`Elenco e note`},{id:`review`,label:`Ripasso`},{id:`settings`,label:`Modifica e stato`}];function ze({node:t,subject:n,modalTab:r,editingId:i,ctx:a}){if(!t||!n)return``;let o=t.children.length?h(t):p(t),{personalNote:s,extraNotes:c}=A(a.annotationsByItem.get(t.id)||[]),l=r===`review`?Ie(t,a):r===`settings`?Le(t,n,o):K(t,a.pointsByItem.get(t.id)||[],i)+Fe(t,s,c);return`
    <div class="sub-modal-backdrop" data-modal-backdrop>
      <div class="sub-modal card" role="dialog" aria-modal="true" aria-labelledby="sub-modal-title" tabindex="-1" style="--subj:${e(n.color)};border-color:${e(n.color)}">
        <div class="sub-modal-head">
          <div class="sub-modal-title-wrap">
            <h2 id="sub-modal-title">${e(t.title)}</h2>
            <span class="badge">${e(T(t.kind))}</span>
            <span class="badge" style="border-color:${e(n.color)}">${e(n.name)}</span>
          </div>
          <div class="sub-modal-head-right">
            ${O(o)}
            <button type="button" class="ghost sub-row-btn" data-modal-close aria-label="Chiudi">✕</button>
          </div>
        </div>
        <div class="sub-tabs">
          ${Re.map(e=>`<button type="button" class="ghost sub-tab${r===e.id?` active`:``}" data-tab="${e.id}" aria-pressed="${r===e.id}">${e.label}</button>`).join(``)}
        </div>
        ${a.error?`<p class="tt-err" role="alert">${e(a.error)}</p>`:``}
        <div class="sub-modal-body stack">${l}</div>
      </div>
    </div>
  `}var Be=[`#4f8cff`,`#e0a0dc`,`#f4c6aa`,`#7fd6a0`,`#f2d35c`,`#ff7b7b`,`#5fd0d0`,`#a98bff`],q=`sm-prog-collapsed`,Ve=[{id:`all`,label:`Tutto`},{id:`todo`,label:`Da finire`},{id:`review`,label:`Da ripassare`},{id:`suggest`,label:`Da mettere nei ripassi`}];function He(){try{return new Set(JSON.parse(localStorage.getItem(q)||`[]`))}catch{return new Set}}function J(e){try{localStorage.setItem(q,JSON.stringify([...e]))}catch{}}async function Y(m,h=null){m.innerHTML=`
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
  `;let _=m.querySelector(`.prog-page`),y=_.querySelector(`#prog-status`),x=_.querySelector(`#prog-body`),S={semesterId:null,focusSubjectId:h,showAddSubject:!1,manageSubjects:!1,collapsedSubjects:He(),collapsedNodesBySubject:new Map,editingSubjects:new Set,addingRootSubjects:new Set,filter:`all`,search:``,addingPointTo:null,modalSubjectId:null,modalItemId:null,modalTab:`notes`,editingId:null,error:``,subjects:[],items:[],selections:[],reviews:[],sessions:[],exams:[],annotations:[],points:[],files:[],notes:[],intervals:{low:1,mid:3,high:7},rootsBySubject:new Map,byIdBySubject:new Map};h&&S.collapsedSubjects.has(h)&&(S.collapsedSubjects.delete(h),J(S.collapsedSubjects));let T=e=>(S.collapsedNodesBySubject.has(e)||S.collapsedNodesBySubject.set(e,Me(e)),S.collapsedNodesBySubject.get(e)),E=()=>S.subjects.map(e=>e.id),O={items:()=>me(E()),annotations:()=>re(E()),points:()=>oe(E()),files:()=>ue(E()),notes:()=>se(E()),selections:te,reviews:he,sessions:ie,exams:le},k=[`selections`,`reviews`];async function A(e){await Promise.all(e.map(async e=>{S[e]=await O[e]()})),e.includes(`items`)&&M()}async function j(){let e=await _e(S.semesterId);if(S.focusSubjectId&&!e.some(e=>e.id===S.focusSubjectId)){let t=await u(S.focusSubjectId).catch(()=>null);t&&(e=[...e,t])}S.subjects=e}function M(){S.rootsBySubject=new Map,S.byIdBySubject=new Map;for(let e of S.subjects){let t=be(S.items.filter(t=>t.subject_id===e.id)),n=new Map,r=e=>e.forEach(e=>{n.set(e.id,e),r(e.children)});r(t),S.rootsBySubject.set(e.id,t),S.byIdBySubject.set(e.id,n)}S.modalItemId&&!N(S.modalItemId)&&G()}let N=e=>{for(let t of S.byIdBySubject.values())if(t.has(e))return t.get(e);return null};function P(){let e=v(),t=ke(S),n=Ee(S.reviews,e),r=je(Oe({items:S.items,selections:S.selections,exams:S.exams,eligible:pe,index:t,today:e}),n,e),i=new Map;for(let e of S.annotations)e.program_item_id&&(i.has(e.program_item_id)||i.set(e.program_item_id,[]),i.get(e.program_item_id).push(e));let a=new Map(r.map(e=>[e.item.id,e])),o=we(S.points),s=new Map,c=new Map;for(let e of S.files){let t=e.program_item_id?s:c,n=e.program_item_id||e.subject_id;t.has(n)||t.set(n,[]),t.get(n).push(e)}let l=new Map,u=new Map;for(let e of S.notes){let t=e.program_item_id?l:u,n=e.program_item_id||e.subject_id;t.has(n)||t.set(n,[]),t.get(n).push(e)}return{filesByItem:s,materialBySubject:c,notesByItem:l,studyNotesBySubject:u,today:e,index:t,load:n,suggestionByItem:a,annotationsByItem:i,pointsByItem:o,examDates:Te(S.exams,e),selectionByItem:new Map(S.selections.map(e=>[e.program_item_id,e])),isDue:n=>{let r=t.pendingOf(n);return!!r&&r.due_date<=e},reviewOf:n=>({memory:De(n,t,e),recall:Ce(n.id,S.items,o),startDate:a.get(n.id)?.due_date||xe(e,S.intervals.low),canStart:t.inSession(n.id)||D(n).every(e=>pe.has(e.status))})}}let F=null;function I(e){let t=S.search.trim().toLowerCase();if(S.filter===`all`&&!t)return null;let n=e=>S.filter===`todo`?!e.children.length&&p(e)<100:S.filter===`review`?F.isDue(e.id):S.filter!==`suggest`||F.suggestionByItem.has(e.id),r=e=>!t||e.title.toLowerCase().includes(t)||(F.pointsByItem.get(e.id)||[]).some(e=>e.text.toLowerCase().includes(t))||(F.filesByItem.get(e.id)||[]).some(e=>e.title.toLowerCase().includes(t))||(F.notesByItem.get(e.id)||[]).some(e=>e.title.toLowerCase().includes(t)),i=new Set,a=(e,o,s)=>{let c=n(e)||o&&S.filter!==`todo`,l=r(e)||s&&!!t,u=e.children.map(e=>a(e,c,l)).some(Boolean),d=c&&l||u;return d&&i.add(e.id),d};return e.forEach(e=>a(e,!1,!1)),i}function L(){let e=S.subjects.flatMap(e=>S.rootsBySubject.get(e.id).flatMap(D)),t=S.subjects.map(e=>ye(S.rootsBySubject.get(e.id))).filter(e=>e!=null),n=t.length?Math.round(t.reduce((e,t)=>e+t,0)/t.length):0,r=S.items.map(e=>e.id),i={todo:e.filter(e=>p(e)<100).length,review:r.filter(F.isDue).length,suggest:F.suggestionByItem.size},a=S.points.filter(e=>N(e.item_id)),o=_.querySelector(`#prog-stats`);o.hidden=!S.subjects.length,o.innerHTML=`
      <span><strong>${n}%</strong> avanzamento medio</span>
      <span><strong>${e.length-i.todo}/${e.length}</strong> argomenti completati</span>
      <span><strong class="${i.review?`home-warn`:``}">${i.review}</strong> da ripassare</span>
      <span><strong>${a.filter(e=>e.is_known).length}/${a.length}</strong> voci che sai già</span>
    `,_.querySelector(`#prog-filters`).innerHTML=Ve.map(e=>`<button type="button" class="td-chip${e.id===S.filter?` active`:``}" data-filter="${e.id}" aria-pressed="${e.id===S.filter}">${e.label}${e.id===`all`?``:` <b>${i[e.id]}</b>`}</button>`).join(``);let s=_.querySelector(`#prog-manage-toggle`);s.textContent=S.manageSubjects?`Fine`:`Gestisci`,s.classList.toggle(`active`,S.manageSubjects),_.querySelector(`#prog-add-toggle`).classList.toggle(`active`,S.showAddSubject);let c=_.querySelector(`#prog-toggle-all`);c.hidden=!S.subjects.length,c.textContent=R()?`Comprimi tutto`:`Espandi tutto`}let R=()=>S.subjects.every(e=>!S.collapsedSubjects.has(e.id));function z(){return`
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
    `}function B(t){let n=S.rootsBySubject.get(t.id)||[],r=I(n),i=!!r||!S.collapsedSubjects.has(t.id),a=S.editingSubjects.has(t.id),o=S.addingRootSubjects.has(t.id),s=ye(n),c=[...S.byIdBySubject.get(t.id).keys()].filter(F.isDue).length,l=F.examDates.get(t.id),u=l?b(F.today,l):null,d=[t.cfu&&`${t.cfu} CFU`,l&&(u===0?`esame oggi`:u===1?`esame domani`:`esame tra ${u} g`)].filter(Boolean);return`
      <article
        class="card prog-card${i?` is-open`:``}${a?` is-editing`:``}"
        id="prog-card-${t.id}"
        data-subject-card="${t.id}"
        style="--subj:${e(t.color)}; border-color: color-mix(in srgb, ${e(t.color)} 55%, var(--border))"
      >
        <div class="prog-card-head">
          <div class="prog-card-head-top">
            <button type="button" class="prog-card-toggle" data-subj-toggle="${t.id}" aria-expanded="${i}">
              <span class="prog-chevron" aria-hidden="true">▾</span>
              <span class="dot" style="background:${e(t.color)}"></span>
              <span class="prog-card-title">${e(t.name)}</span>
            </button>
            <span class="pct" style="color:${s==null?`var(--muted)`:g(s)}">${s==null?`—`:s+`%`}</span>
          </div>
          <div class="prog-card-sub">
            <span class="muted">${e(d.join(` · `))}</span>
            ${c?`<a href="#ripassi" class="badge badge-late">${c} da ripassare</a>`:``}
            <div class="prog-card-actions">
              ${/^https?:\/\//i.test(t.drive_url||``)?`<a href="${e(t.drive_url)}" class="prog-drive-link" target="_blank" rel="noopener noreferrer">Drive</a>`:``}
              <button type="button" class="ghost sub-top-btn${o?` active`:``}" data-subj-add-root="${t.id}">+ Argomento</button>
              <button type="button" class="ghost sub-top-btn${a?` active`:``}" data-subj-edit="${t.id}" title="Riordina, aggiungi ed elimina">${a?`Fine`:`Modifica`}</button>
              ${S.manageSubjects?`<button type="button" class="ghost sub-row-btn sub-danger-btn" data-del-subject="${t.id}" aria-label="Elimina materia" title="Elimina materia">✕</button>`:``}
            </div>
          </div>
          <div class="bar"><span style="width:${s??0}%; background:${g(s??0)}"></span></div>
        </div>
        ${i?`<div class="prog-card-body">${Pe({subject:t,roots:n,showAddRoot:o,ctx:{...F,visible:r,isEditing:a,collapsed:T(t.id),addingPointTo:S.addingPointTo}})}</div>`:``}
      </article>
    `}let V=null;function H({preserveScroll:t=!0}={}){if(!x.isConnected)return;let n=window.scrollY,r=x.querySelector(`.sub-modal`),i=r?.scrollTop||0,a=x.querySelector(`#sub-personal-note-input`),o=a&&a.value!==a.defaultValue?{item:a.form.dataset.noteItem,text:a.value}:null;F=P(),L();let s=S.subjects.find(e=>e.id===S.modalSubjectId);if(x.innerHTML=`
      ${S.showAddSubject?z():``}
      ${S.error?`<p class="tt-err" role="alert">${e(S.error)}</p>`:``}
      ${S.subjects.length?`<div class="prog-grid">${S.subjects.map(B).join(``)}</div>`:`<section class="card"><p class="muted">Nessuna materia. Premi <strong>+ Materia</strong> in alto per aggiungere la prima.</p></section>`}
      ${ze({node:S.modalItemId?N(S.modalItemId):null,subject:s,modalTab:S.modalTab,editingId:S.editingId,ctx:{...F,error:S.error}})}
    `,o&&o.item===S.modalItemId){let e=x.querySelector(`#sub-personal-note-input`);e&&(e.value=o.text)}let c=x.querySelector(`.sub-modal`);c&&(c.scrollTop=i),t&&window.scrollTo(0,n),c&&!r?(V=S.modalItemId,c.focus({preventScroll:!0})):!c&&r&&V&&(x.querySelector(`[data-open-item="${V}"]`)?.focus({preventScroll:!0}),V=null)}let U=async(e,t)=>{S.error=``;try{await e(),await A(t)}catch(e){S.error=`Errore: `+e.message}return H(),!S.error};function W(e,t){S.modalSubjectId=N(e)?.subject_id||null,S.modalItemId=e,S.modalTab=t,S.editingId=null,S.error=``,H()}function G(){S.modalItemId=null,S.modalSubjectId=null,S.editingId=null}let K=(e,t)=>t?S.byIdBySubject.get(e)?.get(t)?.children||[]:S.rootsBySubject.get(e)||[],Fe=(e,t,n)=>{let r=S.byIdBySubject.get(e);if(!r)return!1;for(let e=r.get(t);e;e=r.get(e.parent_id))if(e.id===n)return!0;return!1};async function Ie(e,t,n,r){let i=S.byIdBySubject.get(e),a=i?.get(t),s=i?.get(n);if(!a||!s)return;let c=r===`inside`?n:s.parent_id??null,l=K(e,c).filter(e=>e.id!==t),u=l.length;r!==`inside`&&(u=l.findIndex(e=>e.id===n)+ +(r===`after`)),l.splice(u,0,a),await Promise.all(l.map((e,n)=>e.id===t?o(e.id,{parent_id:c,position:n}):e.position===n?null:o(e.id,{position:n})))}async function Le(e){await l(e.id)}async function Re(e){await ve(e),S.collapsedSubjects.delete(e),S.editingSubjects.delete(e),S.addingRootSubjects.delete(e),J(S.collapsedSubjects),await j()}async function q(e,t){await o(e,{status:t,completion_pct:null}),await i(e,t,S.intervals.low).catch(()=>null)}let Y=(e,t)=>Ae({review:e,rating:t,index:F.index,load:F.load,examDate:F.examDates.get(e.program_items?.subject_id),intervals:S.intervals,today:F.today}),Ue=(e,t)=>{let n=F.selectionByItem.get(e)?.review_type||(N(e).kind===`exercise`?`exercises`:`theory`);return U(()=>ce([{program_item_id:e,review_type:n,due_date:t}]),k)};_.querySelector(`#prog-search`).oninput=e=>{S.search=e.target.value,H()},_.querySelector(`#prog-filters`).onclick=e=>{let t=e.target.closest(`[data-filter]`);t&&(S.filter=t.dataset.filter,H())},_.querySelector(`#prog-add-toggle`).onclick=()=>{S.showAddSubject=!S.showAddSubject,H(),S.showAddSubject&&x.querySelector(`#subject-form input[name="name"]`)?.focus()},_.querySelector(`#prog-manage-toggle`).onclick=()=>{S.manageSubjects=!S.manageSubjects,H()},_.querySelector(`#prog-toggle-all`).onclick=()=>{R()?S.subjects.forEach(e=>S.collapsedSubjects.add(e.id)):S.collapsedSubjects.clear(),J(S.collapsedSubjects),H()};async function We(e,t,n){let r=Se(t);r.length&&await U(()=>de(e,r),[`points`])&&x.querySelector(n)?.focus({preventScroll:!0})}x.onsubmit=e=>{e.preventDefault();let i=e.target,a=i.querySelector(`[type="submit"]`),s=()=>{a&&(a.disabled=!0)};if(i.id===`subject-form`)return s(),U(async()=>{let e=await ee(S.semesterId,{name:i.name.value.trim(),color:i.color.value,cfu:i.cfu.value?Number(i.cfu.value):null,drive_url:i.drive_url.value.trim()||null});e?.id&&(S.collapsedSubjects.delete(e.id),J(S.collapsedSubjects)),S.showAddSubject=!1,await j()},[`items`]);if(i.id===`sub-personal-note-form`){let{noteItem:e,noteId:n}=i.dataset,a=i.elements.content.value.trim();return s(),U(async()=>{a?n?await t(n,{content:a}):await ne({note_date:v(),subject_id:N(e).subject_id,program_item_id:e,kind:`general`,content:a}):n&&await r(n),i.elements.content.defaultValue=i.elements.content.value},[`annotations`])}if(i.dataset.addPointForm)return s(),We(i.dataset.addPointForm,i.elements.text.value,`[data-add-point-form] input`);if(i.id===`sub-points-form`)return s(),We(i.dataset.item,i.elements.text.value,`#sub-points-form textarea`);if(i.dataset.editPointForm){let e=i.elements.text.value.trim();return e?U(async()=>{await n(i.dataset.editPointForm,{text:e}),S.editingId=null},[`points`]):void 0}if(i.dataset.revComplete){let e=S.reviews.find(e=>e.id===i.dataset.revComplete),t=Number(i.elements.rating.value);return s(),U(()=>ge(e,{rating:t,notes:i.elements.notes.value.trim()||null,nextDate:Y(e,t).date}),k)}if(i.dataset.revStart)return s(),Ue(i.dataset.revStart,i.elements.due_date.value);if(i.id===`sub-rename-form`){let e=i.elements.title.value.trim();return e?U(()=>o(i.dataset.rename,{title:e,kind:i.elements.kind.value}),[`items`]):void 0}if(i.dataset.parent!==void 0){let e=i.dataset.parent||null,t=i.dataset.subjectId,n=i.elements.title.value.trim();return n?(s(),U(()=>ae(t,e,n,i.elements.kind.value,K(t,e).length),[`items`]).then(()=>{let n=e?`.sub-modal [data-parent="${e}"] input`:`[data-subject-card="${t}"] .prog-add-root input`;x.querySelector(n)?.focus({preventScroll:!0})})):void 0}};let Ge={subjToggle(e){S.collapsedSubjects.delete(e)||S.collapsedSubjects.add(e),J(S.collapsedSubjects),H()},subjAddRoot(e){let t=S.collapsedSubjects.delete(e);t&&J(S.collapsedSubjects),(t||!S.addingRootSubjects.delete(e))&&S.addingRootSubjects.add(e),H(),x.querySelector(`[data-subject-card="${e}"] .prog-add-root input`)?.focus()},subjEdit(e){let t=S.collapsedSubjects.delete(e);t&&J(S.collapsedSubjects),(t||!S.editingSubjects.delete(e))&&S.editingSubjects.add(e),H()},async delSubject(e){await C(`Eliminare la materia? Verranno eliminati anche argomenti, elenchi e dati collegati.`)&&U(()=>Re(e),[`items`,`annotations`,`points`,`exams`,`sessions`,...k])},toggle(e,t){let n=t.closest(`[data-subject-card]`).dataset.subjectCard,r=T(n),i=t.closest(`li`).classList.toggle(`collapsed`);t.setAttribute(`aria-expanded`,String(!i));let a=N(e)?.title||``;t.setAttribute(`aria-label`,`${i?`Apri`:`Chiudi`} ${a}`),i?r.add(e):r.delete(e),Ne(n,r)},openItem(e){W(e,`notes`)},openReview(e){W(e,`review`)},startReview(e,t){t.disabled=!0,Ue(e,F.suggestionByItem.get(e).due_date)},addPoint(e){S.addingPointTo=S.addingPointTo===e?null:e,H(),x.querySelector(`[data-add-point-form] input`)?.focus({preventScroll:!0})},addPointClose(){S.addingPointTo=null,H()},tab(e){S.modalTab=e,H()},edit(e){S.editingId=e,H(),x.querySelector(`[data-edit-point-form] input`)?.focus()},cancelEdit(){S.editingId=null,H()},delPoint(e){U(()=>a([e]),[`points`])},resolve(e,n){U(()=>t(e,{is_resolved:!n.dataset.resolved}),[`annotations`])},bulkStatus(e,t){let n=D(N(e));U(()=>Promise.all(n.map(e=>q(e.id,t.dataset.val))),[`items`,...k])},follow(e){U(()=>f(e,N(e).kind===`exercise`?`exercises`:`theory`),k)},async unfollow(e){await C(`Togliere questo argomento dai ripassi? Si eliminano anche i ripassi già fatti e i loro voti.`)&&U(()=>c(e),k)},async del(e){await C(`Eliminare questo argomento con i suoi sotto-argomenti e i loro elenchi?`)&&U(()=>Le(N(e)),[`items`,`annotations`,`points`,...k])},add(e,t){let n=t.closest(`li`);if(n.querySelector(`:scope > .inline-add`))return;let r=document.createElement(`form`);r.className=`row inline-add`,r.dataset.parent=e,r.dataset.subjectId=N(e).subject_id,r.innerHTML=`
        <input name="title" placeholder="Nuovo sotto-argomento" aria-label="Nuovo sotto-argomento" required />
        <select name="kind" aria-label="Tipo">${w(`topic`)}</select>
        <button type="submit">Aggiungi</button>
        <button type="button" class="ghost" data-cancel>Annulla</button>
      `,n.querySelector(`.node-row`).after(r),r.elements.title.focus()},cancel(e,t){t.closest(`form`).remove()}},Ke=(e=null)=>x.querySelectorAll(`details.sub-pdf[open]`).forEach(t=>{t!==e&&(t.open=!1)});x.addEventListener(`toggle`,e=>{e.target.matches?.(`details.sub-pdf`)&&e.target.open&&Ke(e.target)},!0),_.addEventListener(`click`,e=>{e.target.closest(`details.sub-pdf`)||Ke()}),x.onclick=e=>{if(e.target.matches(`[data-modal-backdrop]`)||e.target.closest(`[data-modal-close]`)){G(),H();return}if(e.target.closest(`#prog-close-add`)){S.showAddSubject=!1,H();return}let t=e.target.closest(`button`),n=t&&Object.keys(Ge).find(e=>e in t.dataset);n&&Ge[n](t.dataset[n],t)},x.onchange=e=>{let t=e.target,{pointKnown:r,status:i,pct:a}=t.dataset;if(r)U(()=>n(r,{is_known:t.checked}),[`points`]);else if(i)U(()=>q(i,t.value),[`items`,...k]);else if(a){let e=t.value.trim(),n=e===``?null:Math.min(100,Math.max(0,Math.round(Number(e))));U(()=>o(a,{completion_pct:n}),[`items`])}else if(t.name===`rating`){let e=t.closest(`[data-rev-complete]`),{days:n,why:r}=Y(S.reviews.find(t=>t.id===e.dataset.revComplete),Number(t.value));e.querySelector(`[data-rev-next]`).textContent=`Prossimo ripasso tra ${n} g${r?` · ${r}`:``}`}};let X=null,Z=null,Q=()=>x.querySelectorAll(`.drop-before, .drop-after, .drop-inside`).forEach(e=>e.classList.remove(`drop-before`,`drop-after`,`drop-inside`)),qe=(e,t)=>{let n=t.getBoundingClientRect(),r=(e.clientY-n.top)/n.height;return r<.3?`before`:r>.7?`after`:`inside`};x.ondragstart=e=>{let t=e.target.closest?.(`.node-row`),n=t?.closest(`[data-subject-card]`)?.dataset.subjectCard;t&&n&&S.editingSubjects.has(n)&&(X=t.dataset.id,Z=n,e.dataTransfer.effectAllowed=`move`,e.dataTransfer.setData(`text/plain`,X),t.classList.add(`dragging`))},x.ondragend=()=>{X=null,Z=null,x.querySelectorAll(`.dragging`).forEach(e=>e.classList.remove(`dragging`)),Q()};let Je=e=>{let t=e.target.closest?.(`.node-row`),n=t?.closest(`[data-subject-card]`)?.dataset.subjectCard;return t&&X&&n===Z&&!Fe(n,t.dataset.id,X)?t:null};x.ondragover=e=>{let t=Je(e);t&&(e.preventDefault(),Q(),t.classList.add(`drop-`+qe(e,t)))},x.ondrop=e=>{let t=Je(e);if(!t)return;e.preventDefault();let n=qe(e,t),r=X,i=Z;X=null,Z=null,Q(),U(()=>Ie(i,r,t.dataset.id,n),[`items`])};let $=e=>{if(!x.isConnected){window.removeEventListener(`keydown`,$);return}if(e.key!==`Escape`)return;let t=x.querySelector(`details.sub-pdf[open]`);if(t)t.open=!1,t.querySelector(`summary`)?.focus();else{if(S.modalItemId)G();else if(S.addingPointTo)S.addingPointTo=null;else return;H()}};window.addEventListener(`keydown`,$);try{let e=await s();if(!e){y.textContent=`Prima crea l’anno accademico dalla Home.`;return}let t=await fe(e.id);if(S.semesterId=t.id,await j(),await Promise.all([A([`items`,`annotations`,`points`]),...[`selections`,`reviews`,`sessions`,`exams`,`files`,`notes`].map(e=>A([e]).catch(()=>null)),d().then(e=>{S.intervals=e}).catch(()=>null)]),y.textContent=`${t.name} · Anno accademico ${e.label}`,_.querySelector(`#prog-tools`).hidden=!1,H({preserveScroll:!1}),h){let e=x.querySelector(`#prog-card-${h}`);e&&(e.scrollIntoView({behavior:`smooth`,block:`start`}),e.classList.add(`prog-card-focus`),setTimeout(()=>e.classList.remove(`prog-card-focus`),1600))}}catch(e){y.textContent=`Errore: `+e.message}}export{Y as renderProgram};