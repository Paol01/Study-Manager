import{D as e,Dt as t,F as n,Ft as r,Jt as i,K as a,Kt as o,L as s,Ot as c,P as l,Pt as u,T as d,Y as f,Z as ee,_ as te,a as ne,ct as re,f as ie,ft as ae,gt as oe,ht as se,it as ce,lt as le,mt as ue,p as de,pt as fe,q as pe,r as me,vt as he,wt as ge,yt as _e,z as ve}from"./index-DLnmk3jv.js";import{a as p,l as ye,n as m,o as h,r as be,s as g,t as _}from"./calculations-BiiBCiSM.js";import{d as xe,f as v}from"./daily-Cu3jKPiZ.js";import{i as Se,n as Ce,r as y,t as we}from"./points-h1oEDjiP.js";import{a as Te,c as Ee,i as De,l as Oe,n as ke,o as Ae,r as b,s as je,t as x}from"./reviews-BtuqosK0.js";import{t as S}from"./confirm-BXfZixQx.js";var C=`Dispensa 1`;function w(e){let t=String(e).replace(/\.md$/i,``);return`obsidian://open?vault=${encodeURIComponent(C)}&file=${encodeURIComponent(t)}`}function T(e){return _.map(t=>`<option value="${t.id}" ${t.id===e?`selected`:``}>${t.label}</option>`).join(``)}function E(e){return _.find(t=>t.id===e)?.label||``}function D(e){return m.map(t=>`<option value="${t.id}" ${t.id===e?`selected`:``}>${t.label}</option>`).join(``)}function O(e){return e.children?.length?e.children.flatMap(O):[e]}function k(e){let t=Math.max(0,Math.min(100,e??0)),n=g(t);return`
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
  `}var A=e=>`sm-collapsed-${e}`;function Me(e){try{return new Set(JSON.parse(localStorage.getItem(A(e))||`[]`))}catch{return new Set}}function Ne(e,t){try{localStorage.setItem(A(e),JSON.stringify([...t]))}catch{}}function j(e){let t=e.find(e=>e.kind===`general`)||null;return{personalNote:t,extraNotes:e.filter(e=>e!==t)}}var M={deepen:`Da approfondire`,lesson:`Lezione`,general:`Nota`};function N(e){return e<0?`in ritardo di ${-e} g`:e===0?`oggi`:e===1?`domani`:`tra ${e} g`}function P(e,t){let n=t.index.pendingOf(e.id);if(n){let t=b(v(),n.due_date);return`<button type="button" class="sub-rev${t<0?` is-late`:t===0?` is-today`:``}" data-open-review="${e.id}" title="Ripasso ${N(t)}: apri">↻ ${t<0?`${-t} g fa`:N(t)}</button>`}let r=t.selectionByItem.get(e.id);if(r)return`<button type="button" class="sub-rev" data-open-review="${e.id}" title="${r.first_review_generated?`Nessun ripasso in programma`:`Il primo ripasso parte quando lo segni come «Studiato»`}">↻ ${r.first_review_generated?`fermo`:`in attesa`}</button>`;let a=t.suggestionByItem.get(e.id);return a?`<button type="button" class="sub-rev is-new" data-start-review="${e.id}" title="${i(`${a.reasons.join(`, `)}. Primo ripasso ${N(b(v(),a.due_date))}`)}">+ Ripasso</button>`:``}function F(e,t,n){let r=n.addingPointTo===e.id;return!t.length&&!r?``:`
    <ul class="sub-points">
      ${t.map(e=>`
        <li class="${e.is_known?`known`:``}">
          <label title="Spunta quando la sai">
            <input type="checkbox" data-point-known="${e.id}" ${e.is_known?`checked`:``} />
            <span>${i(e.text)}</span>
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
  `}var I=e=>/^https:\/\//i.test(String(e));function L(e){return e.filter(e=>I(e.url)).map(e=>`<li><a href="${i(e.url)}" target="_blank" rel="noopener noreferrer">${i(e.title)}</a></li>`).join(``)}function R({icon:e,cls:t,what:n,n:r,links:a}){if(!a.length)return``;let o=e=>e.external?` target="_blank" rel="noopener noreferrer"`:``;if(a.length===1){let r=a[0];return`<a class="sub-pdf-direct ${t}" href="${i(r.href)}"${o(r)} title="Apri ${n}: ${i(r.title)}" aria-label="Apri ${n} ${i(r.title)}">${e}</a>`}return`
    <details class="sub-pdf ${t}">
      <summary title="${a.length} link: ${n}" aria-label="${n} di ${i(r.title)} (${a.length})">${e}<small>${a.length}</small></summary>
      <ul class="sub-pdf-list">${a.map(e=>`<li><a href="${i(e.href)}"${o(e)}>${i(e.title)}</a></li>`).join(``)}</ul>
    </details>`}function z(e,t){return R({icon:`📄`,cls:`is-pdf`,what:`il PDF`,n:e,links:(t||[]).filter(e=>I(e.url)).map(e=>({title:e.title,href:e.url,external:!0}))})}function B(e,t){let n=new Set,r=[],i=(e,t)=>{t&&!n.has(t)&&(n.add(t),r.push({title:e,href:w(t)}))};i(H(e.obsidian_path),e.obsidian_path);for(let e of t||[])e.kind===`nota`&&i(e.title,e.vault_path);return R({icon:`◆`,cls:`is-obsidian`,what:`la nota in Obsidian`,n:e,links:r})}function V(e,t){return R({icon:`🗒`,cls:`is-cheatsheet`,what:`il cheatsheet in Obsidian`,n:e,links:(t||[]).filter(e=>e.kind===`cheatsheet`).map(e=>({title:e.title,href:w(e.vault_path)}))})}var H=e=>String(e||``).split(`/`).pop().replace(/\.(md|pdf)$/i,``),U=[{id:`teoria`,label:`Domande di teoria e quesiti`},{id:`esercizi`,label:`Esercizi`},{id:`esami`,label:`Esami`},{id:`guide`,label:`Formulari e guide`},{id:null,label:`Altro`}];function W(e){if(!e.length)return``;let t=new Map;for(let n of e){let e=n.group_label||`Note`;t.has(e)||t.set(e,[]),t.get(e).push(n)}return`
    <section class="prog-study-notes">
      <h4>◆ Note di studio <span class="muted">(si aprono in Obsidian)</span></h4>
      ${[...t].map(([e,t])=>`
        <h5>${i(e)}</h5>
        <ul class="sub-pdf-list">${t.map(e=>`<li><a href="${i(w(e.vault_path))}">${i(e.title)}</a></li>`).join(``)}</ul>`).join(``)}
    </section>`}function G(e,t){if(e=(e||[]).filter(e=>I(e.url)),t||=[],!e.length&&!t.length)return``;let n=new Set(U.map(e=>e.id).filter(Boolean)),r=U.map(t=>({...t,files:e.filter(e=>t.id?e.category===t.id:!n.has(e.category))})).filter(e=>e.files.length);return`
    <details class="prog-material">
      <summary>📄 Materiale d'esame <span class="muted">${e.length+t.length}</span></summary>
      <div class="prog-material-groups">
        ${r.map(e=>`
          <section>
            <h4>${i(e.label)}</h4>
            <ul class="sub-pdf-list">${L(e.files)}</ul>
          </section>`).join(``)}
      </div>
      ${W(t)}
    </details>`}function K(e,t,n=0){if(t.visible&&!t.visible.has(e.id))return``;let r=e.children.length>0,a=r?h(e):p(e),o=t.pointsByItem.get(e.id)||[],{personalNote:s,extraNotes:c}=j(t.annotationsByItem.get(e.id)||[]),l=o.length>0||!!s||c.length>0,u=!t.visible&&t.addingPointTo!==e.id&&t.collapsed.has(e.id),d=o.filter(e=>e.is_known).length,f=o.length?d?`${d}/${o.length}`:o.length:`+`;return`
    <li class="${u?`collapsed`:``}">
      <div class="node-row${n?` is-sub`:``}" ${t.isEditing?`draggable="true"`:``} data-id="${e.id}">
        ${t.isEditing?`<span class="grip" title="Trascina per spostare">⠿</span>`:``}
        ${r||l?`<button type="button" class="ghost toggle" data-toggle="${e.id}" aria-expanded="${!u}" aria-label="${u?`Apri`:`Chiudi`} ${i(e.title)}">▾</button>`:`<span class="toggle-spacer"></span>`}
        <button type="button" class="node-title" data-open-item="${e.id}">
          ${i(e.title)}${e.kind===`topic`?``:` <small>${i(E(e.kind))}</small>`}
        </button>
        <div class="sub-row-right">
          ${P(e,t)}
          ${B(e,t.notesByItem?.get(e.id))}
          ${z(e,t.filesByItem?.get(e.id))}
          ${V(e,t.notesByItem?.get(e.id))}
          ${t.isEditing?`<button type="button" class="sub-count${o.length?` has-points`:``}" data-add-point="${e.id}" title="${o.length?`${o.length} voci nell’elenco, ${d} già sapute. Aggiungine un’altra`:`Crea un elenco (es. le definizioni)`}" aria-label="Aggiungi voce all’elenco di ${i(e.title)}">☰ ${f}</button>`:o.length?`<span class="sub-count has-points" title="${o.length} voci nell’elenco, ${d} già sapute. Per aggiungerne usa Modifica">☰ ${f}</span>`:``}
          ${r?k(a):`${e.completion_pct==null?``:`<span class="sub-pct" title="Percentuale impostata a mano o dal voto di una sessione">${a}%</span>`}
                <select class="sub-status-select" data-status="${e.id}" style="--sc:${g(a)}" aria-label="Stato di ${i(e.title)}">${D(e.status)}</select>`}
          ${t.isEditing?`<button type="button" class="ghost sub-row-btn" data-add="${e.id}" title="Aggiungi sotto-argomento">+</button>
                 <button type="button" class="ghost sub-row-btn" data-del="${e.id}" title="Elimina">✕</button>`:``}
        </div>
      </div>
      <div class="sub-details">
        ${s?`<button type="button" class="sub-note" data-open-item="${e.id}" title="Modifica la nota">${i(s.content.trim())}</button>`:``}
        ${F(e,o,t)}
        ${c.map(e=>`<a class="sub-note${e.is_resolved?` done`:``}" href="#annotazioni" title="Apri le annotazioni"><span class="badge">${M[e.kind]}</span> ${i(e.content)}</a>`).join(``)}
      </div>
      ${r?`<ul class="tree">${e.children.map(e=>K(e,t,n+1)).join(``)}</ul>`:``}
    </li>`}function Pe({subject:e,roots:t,showAddRoot:n,ctx:r}){let i=t.map(e=>K(e,r)).join(``);return`
    ${G(r.materialBySubject?.get(e.id),r.studyNotesBySubject?.get(e.id))}
    ${n||r.isEditing?`<form class="prog-inline-add-box prog-add-root" data-parent="" data-subject-id="${e.id}">
            <input name="title" placeholder="Nuovo argomento (es. Limiti)" aria-label="Nuovo argomento" required />
            <select name="kind" aria-label="Tipo">${T(`topic`)}</select>
            <button type="submit">Aggiungi</button>
          </form>`:``}
    ${i.trim()?`<ul class="tree root">${i}</ul>`:`<p class="muted prog-empty">${t.length?`Nessun argomento con questo filtro.`:`Nessun argomento. Premi <strong>+ Argomento</strong> per aggiungere il primo.`}</p>`}
  `}function Fe(e,t,n){return`
    <div class="sub-list-box">
      <span class="sub-field-lbl">Elenco (definizioni, proprietà, funzioni…)</span>
      ${t.length?`<ul class="sub-checklist">
              ${t.map(e=>n===e.id?`<li class="sub-check-item">
                        <form class="row sub-inline-edit-form" data-edit-point-form="${e.id}">
                          <input type="text" name="text" value="${i(e.text)}" required aria-label="Modifica voce" />
                          <button type="submit" class="day-mini-btn">Salva</button>
                          <button type="button" class="ghost day-mini-btn" data-cancel-edit>Annulla</button>
                        </form>
                      </li>`:`<li class="sub-check-item${e.is_known?` known`:``}">
                        <label title="Spunta quando la sai">
                          <input type="checkbox" data-point-known="${e.id}" ${e.is_known?`checked`:``} />
                          <span>${i(e.text)}</span>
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
  `}function Ie(e,t,n){return`
    <form id="sub-personal-note-form" class="stack" data-note-item="${e.id}" data-note-id="${t?.id||``}">
      <label class="sub-field-lbl" for="sub-personal-note-input">Nota personale</label>
      <textarea id="sub-personal-note-input" name="content" rows="3" placeholder="Scrivi qui le tue note per questo argomento…">${i(t?.content||``)}</textarea>
      <div class="row"><button type="submit">Salva nota</button></div>
    </form>
    ${n.length?`<div class="sub-list-box">
            <span class="sub-field-lbl">Annotazioni collegate</span>
            <ul class="sub-checklist">
              ${n.map(e=>`
                <li class="sub-check-item${e.is_resolved?` known`:``}">
                  <span class="sub-extra-text"><span class="badge">${M[e.kind]}</span> ${i(e.content)}</span>
                  ${e.kind===`deepen`?`<button type="button" class="ghost day-mini-btn" data-resolve="${e.id}" data-resolved="${e.is_resolved?`1`:``}">${e.is_resolved?`Risolto ✓`:`Risolvi`}</button>`:``}
                </li>`).join(``)}
            </ul>
            <a href="#annotazioni" class="home-ov-link">Modificale nelle Annotazioni ›</a>
          </div>`:``}
  `}function Le(e,t){let n=t.index.pendingOf(e.id),r=t.selectionByItem.get(e.id),{memory:a,recall:o,startDate:s,canStart:c}=t.reviewOf(e),l=t.index.reviewsOf(e.id).map(e=>e.rating).filter(e=>e!=null),u=n?b(v(),n.due_date):null,d=[n&&`Prossimo ripasso ${N(u)}`,a&&`memoria stimata ${a.pct}%`,l.length?`voti: ${l.slice(-5).join(`, `)}`:`mai ripassato`].filter(Boolean);return`
    <p class="muted sub-rev-facts">${i(d.join(` · `))}</p>
    ${y(o,e.id)}
    ${n?`<form class="rev-complete-form" data-rev-complete="${n.id}">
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
          </form>`:c||r?.first_review_generated?`<form class="row sub-rev-start" data-rev-start="${e.id}">
              <label class="sub-field-col"><span class="sub-field-lbl">Primo ripasso</span>
                <input type="date" name="due_date" value="${s}" min="${v()}" required />
              </label>
              <button type="submit">Metti nei ripassi</button>
            </form>`:r?`<p class="muted">È tra gli argomenti seguiti: il primo ripasso parte da solo quando lo segni come «Studiato».</p>`:`<p class="muted">Non risulta ancora studiato. Puoi seguirlo da ora: il primo ripasso parte da solo quando lo segni come «Studiato».</p>
               <button type="button" data-follow="${e.id}">Segui nei ripassi</button>`}
    <div class="row sub-rev-end">
      <a href="#ripassi" class="home-ov-link">Tutti i ripassi ›</a>
      ${r?`<button type="button" class="ghost sub-danger-btn" data-unfollow="${e.id}">Togli dai ripassi</button>`:``}
    </div>
  `}function Re(e,t,n){let r=e.children.length>0,a=m.find(t=>t.id===e.status)?.pct??0;return`
    <form id="sub-rename-form" class="row" data-rename="${e.id}">
      <input type="text" name="title" value="${i(e.title)}" placeholder="Titolo argomento" aria-label="Titolo" required />
      <select name="kind" aria-label="Tipo">${T(e.kind)}</select>
      <button type="submit">Salva</button>
    </form>

    ${r?`<div class="sub-list-box">
            <span class="sub-field-lbl">Segna tutti i sotto-argomenti come (ora ${n}%)</span>
            <div class="sub-quick-pills">
              ${m.map(t=>`<button type="button" class="ghost sub-qpill" data-bulk-status="${e.id}" data-val="${t.id}" style="--qc:${g(t.pct)}">${i(t.label)}</button>`).join(``)}
            </div>
          </div>`:`<div class="sub-status-grid">
            <label class="sub-field-col">
              <span class="sub-field-lbl">Stato</span>
              <select data-status="${e.id}" aria-label="Stato">${D(e.status)}</select>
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
        <select name="kind" aria-label="Tipo">${T(`topic`)}</select>
        <button type="submit" class="ghost">+ Aggiungi</button>
      </form>
    </div>

    <div class="sub-danger-row">
      <button type="button" class="ghost sub-danger-btn" data-del="${e.id}">Elimina argomento</button>
    </div>
  `}var q=[{id:`notes`,label:`Elenco e note`},{id:`review`,label:`Ripasso`},{id:`settings`,label:`Modifica e stato`}];function ze({node:e,subject:t,modalTab:n,editingId:r,ctx:a}){if(!e||!t)return``;let o=e.children.length?h(e):p(e),{personalNote:s,extraNotes:c}=j(a.annotationsByItem.get(e.id)||[]),l=n===`review`?Le(e,a):n===`settings`?Re(e,t,o):Fe(e,a.pointsByItem.get(e.id)||[],r)+Ie(e,s,c);return`
    <div class="sub-modal-backdrop" data-modal-backdrop>
      <div class="sub-modal card" role="dialog" aria-modal="true" aria-labelledby="sub-modal-title" tabindex="-1" style="--subj:${i(t.color)};border-color:${i(t.color)}">
        <div class="sub-modal-head">
          <div class="sub-modal-title-wrap">
            <h2 id="sub-modal-title">${i(e.title)}</h2>
            <span class="badge">${i(E(e.kind))}</span>
            <span class="badge" style="border-color:${i(t.color)}">${i(t.name)}</span>
          </div>
          <div class="sub-modal-head-right">
            ${k(o)}
            <button type="button" class="ghost sub-row-btn" data-modal-close aria-label="Chiudi">✕</button>
          </div>
        </div>
        <div class="sub-tabs">
          ${q.map(e=>`<button type="button" class="ghost sub-tab${n===e.id?` active`:``}" data-tab="${e.id}" aria-pressed="${n===e.id}">${e.label}</button>`).join(``)}
        </div>
        ${a.error?`<p class="tt-err" role="alert">${i(a.error)}</p>`:``}
        <div class="sub-modal-body stack">${l}</div>
      </div>
    </div>
  `}var Be=[`#4f8cff`,`#e0a0dc`,`#f4c6aa`,`#7fd6a0`,`#f2d35c`,`#ff7b7b`,`#5fd0d0`,`#a98bff`],J=`sm-prog-collapsed`,Ve=[{id:`all`,label:`Tutto`},{id:`todo`,label:`Da finire`},{id:`review`,label:`Da ripassare`},{id:`suggest`,label:`Da mettere nei ripassi`}];function He(){try{return new Set(JSON.parse(localStorage.getItem(J)||`[]`))}catch{return new Set}}function Y(e){try{localStorage.setItem(J,JSON.stringify([...e]))}catch{}}async function X(m,h=null){m.innerHTML=`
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
  `;let _=m.querySelector(`.prog-page`),y=_.querySelector(`#prog-status`),x=_.querySelector(`#prog-body`),C={semesterId:null,focusSubjectId:h,showAddSubject:!1,manageSubjects:!1,collapsedSubjects:He(),collapsedNodesBySubject:new Map,editingSubjects:new Set,addingRootSubjects:new Set,filter:`all`,search:``,addingPointTo:null,modalSubjectId:null,modalItemId:null,modalTab:`notes`,editingId:null,error:``,subjects:[],items:[],selections:[],reviews:[],sessions:[],exams:[],annotations:[],points:[],files:[],notes:[],intervals:{low:1,mid:3,high:7},rootsBySubject:new Map,byIdBySubject:new Map};h&&C.collapsedSubjects.has(h)&&(C.collapsedSubjects.delete(h),Y(C.collapsedSubjects));let w=e=>(C.collapsedNodesBySubject.has(e)||C.collapsedNodesBySubject.set(e,Me(e)),C.collapsedNodesBySubject.get(e)),E=()=>C.subjects.map(e=>e.id),D={items:()=>le(E()),annotations:()=>ce(E()),points:()=>ue(E()),files:()=>ae(E()),notes:()=>fe(E()),selections:se,reviews:oe,sessions:he,exams:re},k=[`selections`,`reviews`];async function A(e){await Promise.all(e.map(async e=>{C[e]=await D[e]()})),e.includes(`items`)&&M()}async function j(){let e=await _e(C.semesterId);if(C.focusSubjectId&&!e.some(e=>e.id===C.focusSubjectId)){let t=await ee(C.focusSubjectId).catch(()=>null);t&&(e=[...e,t])}C.subjects=e}function M(){C.rootsBySubject=new Map,C.byIdBySubject=new Map;for(let e of C.subjects){let t=be(C.items.filter(t=>t.subject_id===e.id)),n=new Map,r=e=>e.forEach(e=>{n.set(e.id,e),r(e.children)});r(t),C.rootsBySubject.set(e.id,t),C.byIdBySubject.set(e.id,n)}C.modalItemId&&!N(C.modalItemId)&&G()}let N=e=>{for(let t of C.byIdBySubject.values())if(t.has(e))return t.get(e);return null};function P(){let e=v(),t=ke(C),n=Ee(C.reviews,e),r=je(Oe({items:C.items,selections:C.selections,exams:C.exams,eligible:me,index:t,today:e}),n,e),i=new Map;for(let e of C.annotations)e.program_item_id&&(i.has(e.program_item_id)||i.set(e.program_item_id,[]),i.get(e.program_item_id).push(e));let a=new Map(r.map(e=>[e.item.id,e])),o=we(C.points),s=new Map,c=new Map;for(let e of C.files){let t=e.program_item_id?s:c,n=e.program_item_id||e.subject_id;t.has(n)||t.set(n,[]),t.get(n).push(e)}let l=new Map,u=new Map;for(let e of C.notes){let t=e.program_item_id?l:u,n=e.program_item_id||e.subject_id;t.has(n)||t.set(n,[]),t.get(n).push(e)}return{filesByItem:s,materialBySubject:c,notesByItem:l,studyNotesBySubject:u,today:e,index:t,load:n,suggestionByItem:a,annotationsByItem:i,pointsByItem:o,examDates:Te(C.exams,e),selectionByItem:new Map(C.selections.map(e=>[e.program_item_id,e])),isDue:n=>{let r=t.pendingOf(n);return!!r&&r.due_date<=e},reviewOf:n=>({memory:De(n,t,e),recall:Ce(n.id,C.items,o),startDate:a.get(n.id)?.due_date||xe(e,C.intervals.low),canStart:t.inSession(n.id)||O(n).every(e=>me.has(e.status))})}}let F=null;function I(e){let t=C.search.trim().toLowerCase();if(C.filter===`all`&&!t)return null;let n=e=>C.filter===`todo`?!e.children.length&&p(e)<100:C.filter===`review`?F.isDue(e.id):C.filter!==`suggest`||F.suggestionByItem.has(e.id),r=e=>!t||e.title.toLowerCase().includes(t)||(F.pointsByItem.get(e.id)||[]).some(e=>e.text.toLowerCase().includes(t))||(F.filesByItem.get(e.id)||[]).some(e=>e.title.toLowerCase().includes(t))||(F.notesByItem.get(e.id)||[]).some(e=>e.title.toLowerCase().includes(t)),i=new Set,a=(e,o,s)=>{let c=n(e)||o&&C.filter!==`todo`,l=r(e)||s&&!!t,u=e.children.map(e=>a(e,c,l)).some(Boolean),d=c&&l||u;return d&&i.add(e.id),d};return e.forEach(e=>a(e,!1,!1)),i}function L(){let e=C.subjects.flatMap(e=>C.rootsBySubject.get(e.id).flatMap(O)),t=C.subjects.map(e=>ye(C.rootsBySubject.get(e.id))).filter(e=>e!=null),n=t.length?Math.round(t.reduce((e,t)=>e+t,0)/t.length):0,r=C.items.map(e=>e.id),i={todo:e.filter(e=>p(e)<100).length,review:r.filter(F.isDue).length,suggest:F.suggestionByItem.size},a=C.points.filter(e=>N(e.item_id)),o=_.querySelector(`#prog-stats`);o.hidden=!C.subjects.length,o.innerHTML=`
      <span><strong>${n}%</strong> avanzamento medio</span>
      <span><strong>${e.length-i.todo}/${e.length}</strong> argomenti completati</span>
      <span><strong class="${i.review?`home-warn`:``}">${i.review}</strong> da ripassare</span>
      <span><strong>${a.filter(e=>e.is_known).length}/${a.length}</strong> voci che sai già</span>
    `,_.querySelector(`#prog-filters`).innerHTML=Ve.map(e=>`<button type="button" class="td-chip${e.id===C.filter?` active`:``}" data-filter="${e.id}" aria-pressed="${e.id===C.filter}">${e.label}${e.id===`all`?``:` <b>${i[e.id]}</b>`}</button>`).join(``);let s=_.querySelector(`#prog-manage-toggle`);s.textContent=C.manageSubjects?`Fine`:`Gestisci`,s.classList.toggle(`active`,C.manageSubjects),_.querySelector(`#prog-add-toggle`).classList.toggle(`active`,C.showAddSubject);let c=_.querySelector(`#prog-toggle-all`);c.hidden=!C.subjects.length,c.textContent=R()?`Comprimi tutto`:`Espandi tutto`}let R=()=>C.subjects.every(e=>!C.collapsedSubjects.has(e.id));function z(){return`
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
    `}function B(e){let t=C.rootsBySubject.get(e.id)||[],n=I(t),r=!!n||!C.collapsedSubjects.has(e.id),a=C.editingSubjects.has(e.id),o=C.addingRootSubjects.has(e.id),s=ye(t),c=[...C.byIdBySubject.get(e.id).keys()].filter(F.isDue).length,l=F.examDates.get(e.id),u=l?b(F.today,l):null,d=[e.cfu&&`${e.cfu} CFU`,l&&(u===0?`esame oggi`:u===1?`esame domani`:`esame tra ${u} g`)].filter(Boolean);return`
      <article
        class="card prog-card${r?` is-open`:``}${a?` is-editing`:``}"
        id="prog-card-${e.id}"
        data-subject-card="${e.id}"
        style="--subj:${i(e.color)}; border-color: color-mix(in srgb, ${i(e.color)} 55%, var(--border))"
      >
        <div class="prog-card-head">
          <div class="prog-card-head-top">
            <button type="button" class="prog-card-toggle" data-subj-toggle="${e.id}" aria-expanded="${r}">
              <span class="prog-chevron" aria-hidden="true">▾</span>
              <span class="dot" style="background:${i(e.color)}"></span>
              <span class="prog-card-title">${i(e.name)}</span>
            </button>
            <span class="pct" style="color:${s==null?`var(--muted)`:g(s)}">${s==null?`—`:s+`%`}</span>
          </div>
          <div class="prog-card-sub">
            <span class="muted">${i(d.join(` · `))}</span>
            ${c?`<a href="#ripassi" class="badge badge-late">${c} da ripassare</a>`:``}
            <div class="prog-card-actions">
              ${/^https?:\/\//i.test(e.drive_url||``)?`<a href="${i(e.drive_url)}" class="prog-drive-link" target="_blank" rel="noopener noreferrer">Drive</a>`:``}
              <button type="button" class="ghost sub-top-btn${o?` active`:``}" data-subj-add-root="${e.id}">+ Argomento</button>
              <button type="button" class="ghost sub-top-btn${a?` active`:``}" data-subj-edit="${e.id}" title="Riordina, aggiungi ed elimina">${a?`Fine`:`Modifica`}</button>
              ${C.manageSubjects?`<button type="button" class="ghost sub-row-btn sub-danger-btn" data-del-subject="${e.id}" aria-label="Elimina materia" title="Elimina materia">✕</button>`:``}
            </div>
          </div>
          <div class="bar"><span style="width:${s??0}%; background:${g(s??0)}"></span></div>
        </div>
        ${r?`<div class="prog-card-body">${Pe({subject:e,roots:t,showAddRoot:o,ctx:{...F,visible:n,isEditing:a,collapsed:w(e.id),addingPointTo:C.addingPointTo}})}</div>`:``}
      </article>
    `}let V=null;function H({preserveScroll:e=!0}={}){if(!x.isConnected)return;let t=window.scrollY,n=x.querySelector(`.sub-modal`),r=n?.scrollTop||0,a=x.querySelector(`#sub-personal-note-input`),o=a&&a.value!==a.defaultValue?{item:a.form.dataset.noteItem,text:a.value}:null;F=P(),L();let s=C.subjects.find(e=>e.id===C.modalSubjectId);if(x.innerHTML=`
      ${C.showAddSubject?z():``}
      ${C.error?`<p class="tt-err" role="alert">${i(C.error)}</p>`:``}
      ${C.subjects.length?`<div class="prog-grid">${C.subjects.map(B).join(``)}</div>`:`<section class="card"><p class="muted">Nessuna materia. Premi <strong>+ Materia</strong> in alto per aggiungere la prima.</p></section>`}
      ${ze({node:C.modalItemId?N(C.modalItemId):null,subject:s,modalTab:C.modalTab,editingId:C.editingId,ctx:{...F,error:C.error}})}
    `,o&&o.item===C.modalItemId){let e=x.querySelector(`#sub-personal-note-input`);e&&(e.value=o.text)}let c=x.querySelector(`.sub-modal`);c&&(c.scrollTop=r),e&&window.scrollTo(0,t),c&&!n?(V=C.modalItemId,c.focus({preventScroll:!0})):!c&&n&&V&&(x.querySelector(`[data-open-item="${V}"]`)?.focus({preventScroll:!0}),V=null)}let U=async(e,t)=>{C.error=``;try{await e(),await A(t)}catch(e){C.error=`Errore: `+e.message}return H(),!C.error};function W(e,t){C.modalSubjectId=N(e)?.subject_id||null,C.modalItemId=e,C.modalTab=t,C.editingId=null,C.error=``,H()}function G(){C.modalItemId=null,C.modalSubjectId=null,C.editingId=null}let K=(e,t)=>t?C.byIdBySubject.get(e)?.get(t)?.children||[]:C.rootsBySubject.get(e)||[],Fe=(e,t,n)=>{let r=C.byIdBySubject.get(e);if(!r)return!1;for(let e=r.get(t);e;e=r.get(e.parent_id))if(e.id===n)return!0;return!1};async function Ie(e,t,n,r){let i=C.byIdBySubject.get(e),a=i?.get(t),o=i?.get(n);if(!a||!o)return;let s=r===`inside`?n:o.parent_id??null,c=K(e,s).filter(e=>e.id!==t),l=c.length;r!==`inside`&&(l=c.findIndex(e=>e.id===n)+ +(r===`after`)),c.splice(l,0,a),await Promise.all(c.map((e,n)=>e.id===t?u(e.id,{parent_id:s,position:n}):e.position===n?null:u(e.id,{position:n})))}async function Le(e){await l(e.id)}async function Re(e){await ve(e),C.collapsedSubjects.delete(e),C.editingSubjects.delete(e),C.addingRootSubjects.delete(e),Y(C.collapsedSubjects),await j()}async function q(e,t){await u(e,{status:t,completion_pct:null}),await ge(e,t,C.intervals.low).catch(()=>null)}let J=(e,t)=>Ae({review:e,rating:t,index:F.index,load:F.load,examDate:F.examDates.get(e.program_items?.subject_id),intervals:C.intervals,today:F.today}),X=(e,n)=>{let r=F.selectionByItem.get(e)?.review_type||(N(e).kind===`exercise`?`exercises`:`theory`);return U(()=>t([{program_item_id:e,review_type:r,due_date:n}]),k)};_.querySelector(`#prog-search`).oninput=e=>{C.search=e.target.value,H()},_.querySelector(`#prog-filters`).onclick=e=>{let t=e.target.closest(`[data-filter]`);t&&(C.filter=t.dataset.filter,H())},_.querySelector(`#prog-add-toggle`).onclick=()=>{C.showAddSubject=!C.showAddSubject,H(),C.showAddSubject&&x.querySelector(`#subject-form input[name="name"]`)?.focus()},_.querySelector(`#prog-manage-toggle`).onclick=()=>{C.manageSubjects=!C.manageSubjects,H()},_.querySelector(`#prog-toggle-all`).onclick=()=>{R()?C.subjects.forEach(e=>C.collapsedSubjects.add(e.id)):C.collapsedSubjects.clear(),Y(C.collapsedSubjects),H()};async function Ue(e,t,n){let r=Se(t);r.length&&await U(()=>de(e,r),[`points`])&&x.querySelector(n)?.focus({preventScroll:!0})}x.onsubmit=t=>{t.preventDefault();let n=t.target,i=n.querySelector(`[type="submit"]`),a=()=>{i&&(i.disabled=!0)};if(n.id===`subject-form`)return a(),U(async()=>{let e=await te(C.semesterId,{name:n.name.value.trim(),color:n.color.value,cfu:n.cfu.value?Number(n.cfu.value):null,drive_url:n.drive_url.value.trim()||null});e?.id&&(C.collapsedSubjects.delete(e.id),Y(C.collapsedSubjects)),C.showAddSubject=!1,await j()},[`items`]);if(n.id===`sub-personal-note-form`){let{noteItem:t,noteId:r}=n.dataset,i=n.elements.content.value.trim();return a(),U(async()=>{i?r?await c(r,{content:i}):await ne({note_date:v(),subject_id:N(t).subject_id,program_item_id:t,kind:`general`,content:i}):r&&await e(r),n.elements.content.defaultValue=n.elements.content.value},[`annotations`])}if(n.dataset.addPointForm)return a(),Ue(n.dataset.addPointForm,n.elements.text.value,`[data-add-point-form] input`);if(n.id===`sub-points-form`)return a(),Ue(n.dataset.item,n.elements.text.value,`#sub-points-form textarea`);if(n.dataset.editPointForm){let e=n.elements.text.value.trim();return e?U(async()=>{await r(n.dataset.editPointForm,{text:e}),C.editingId=null},[`points`]):void 0}if(n.dataset.revComplete){let e=C.reviews.find(e=>e.id===n.dataset.revComplete),t=Number(n.elements.rating.value);return a(),U(()=>d(e,{rating:t,notes:n.elements.notes.value.trim()||null,nextDate:J(e,t).date}),k)}if(n.dataset.revStart)return a(),X(n.dataset.revStart,n.elements.due_date.value);if(n.id===`sub-rename-form`){let e=n.elements.title.value.trim();return e?U(()=>u(n.dataset.rename,{title:e,kind:n.elements.kind.value}),[`items`]):void 0}if(n.dataset.parent!==void 0){let e=n.dataset.parent||null,t=n.dataset.subjectId,r=n.elements.title.value.trim();return r?(a(),U(()=>ie(t,e,r,n.elements.kind.value,K(t,e).length),[`items`]).then(()=>{let n=e?`.sub-modal [data-parent="${e}"] input`:`[data-subject-card="${t}"] .prog-add-root input`;x.querySelector(n)?.focus({preventScroll:!0})})):void 0}};let We={subjToggle(e){C.collapsedSubjects.delete(e)||C.collapsedSubjects.add(e),Y(C.collapsedSubjects),H()},subjAddRoot(e){let t=C.collapsedSubjects.delete(e);t&&Y(C.collapsedSubjects),(t||!C.addingRootSubjects.delete(e))&&C.addingRootSubjects.add(e),H(),x.querySelector(`[data-subject-card="${e}"] .prog-add-root input`)?.focus()},subjEdit(e){let t=C.collapsedSubjects.delete(e);t&&Y(C.collapsedSubjects),(t||!C.editingSubjects.delete(e))&&C.editingSubjects.add(e),H()},async delSubject(e){await S(`Eliminare la materia? Verranno eliminati anche argomenti, elenchi e dati collegati.`)&&U(()=>Re(e),[`items`,`annotations`,`points`,`exams`,`sessions`,...k])},toggle(e,t){let n=t.closest(`[data-subject-card]`).dataset.subjectCard,r=w(n),i=t.closest(`li`).classList.toggle(`collapsed`);t.setAttribute(`aria-expanded`,String(!i));let a=N(e)?.title||``;t.setAttribute(`aria-label`,`${i?`Apri`:`Chiudi`} ${a}`),i?r.add(e):r.delete(e),Ne(n,r)},openItem(e){W(e,`notes`)},openReview(e){W(e,`review`)},startReview(e,t){t.disabled=!0,X(e,F.suggestionByItem.get(e).due_date)},addPoint(e){C.addingPointTo=C.addingPointTo===e?null:e,H(),x.querySelector(`[data-add-point-form] input`)?.focus({preventScroll:!0})},addPointClose(){C.addingPointTo=null,H()},tab(e){C.modalTab=e,H()},edit(e){C.editingId=e,H(),x.querySelector(`[data-edit-point-form] input`)?.focus()},cancelEdit(){C.editingId=null,H()},delPoint(e){U(()=>n([e]),[`points`])},resolve(e,t){U(()=>c(e,{is_resolved:!t.dataset.resolved}),[`annotations`])},bulkStatus(e,t){let n=O(N(e));U(()=>Promise.all(n.map(e=>q(e.id,t.dataset.val))),[`items`,...k])},follow(e){U(()=>o(e,N(e).kind===`exercise`?`exercises`:`theory`),k)},async unfollow(e){await S(`Togliere questo argomento dai ripassi? Si eliminano anche i ripassi già fatti e i loro voti.`)&&U(()=>s(e),k)},async del(e){await S(`Eliminare questo argomento con i suoi sotto-argomenti e i loro elenchi?`)&&U(()=>Le(N(e)),[`items`,`annotations`,`points`,...k])},add(e,t){let n=t.closest(`li`);if(n.querySelector(`:scope > .inline-add`))return;let r=document.createElement(`form`);r.className=`row inline-add`,r.dataset.parent=e,r.dataset.subjectId=N(e).subject_id,r.innerHTML=`
        <input name="title" placeholder="Nuovo sotto-argomento" aria-label="Nuovo sotto-argomento" required />
        <select name="kind" aria-label="Tipo">${T(`topic`)}</select>
        <button type="submit">Aggiungi</button>
        <button type="button" class="ghost" data-cancel>Annulla</button>
      `,n.querySelector(`.node-row`).after(r),r.elements.title.focus()},cancel(e,t){t.closest(`form`).remove()}},Ge=(e=null)=>x.querySelectorAll(`details.sub-pdf[open]`).forEach(t=>{t!==e&&(t.open=!1)});x.addEventListener(`toggle`,e=>{e.target.matches?.(`details.sub-pdf`)&&e.target.open&&Ge(e.target)},!0),_.addEventListener(`click`,e=>{e.target.closest(`details.sub-pdf`)||Ge()}),x.onclick=e=>{if(e.target.matches(`[data-modal-backdrop]`)||e.target.closest(`[data-modal-close]`)){G(),H();return}if(e.target.closest(`#prog-close-add`)){C.showAddSubject=!1,H();return}let t=e.target.closest(`button`),n=t&&Object.keys(We).find(e=>e in t.dataset);n&&We[n](t.dataset[n],t)},x.onchange=e=>{let t=e.target,{pointKnown:n,status:i,pct:a}=t.dataset;if(n)U(()=>r(n,{is_known:t.checked}),[`points`]);else if(i)U(()=>q(i,t.value),[`items`,...k]);else if(a){let e=t.value.trim(),n=e===``?null:Math.min(100,Math.max(0,Math.round(Number(e))));U(()=>u(a,{completion_pct:n}),[`items`])}else if(t.name===`rating`){let e=t.closest(`[data-rev-complete]`),{days:n,why:r}=J(C.reviews.find(t=>t.id===e.dataset.revComplete),Number(t.value));e.querySelector(`[data-rev-next]`).textContent=`Prossimo ripasso tra ${n} g${r?` · ${r}`:``}`}};let Z=null,Q=null,$=()=>x.querySelectorAll(`.drop-before, .drop-after, .drop-inside`).forEach(e=>e.classList.remove(`drop-before`,`drop-after`,`drop-inside`)),Ke=(e,t)=>{let n=t.getBoundingClientRect(),r=(e.clientY-n.top)/n.height;return r<.3?`before`:r>.7?`after`:`inside`};x.ondragstart=e=>{let t=e.target.closest?.(`.node-row`),n=t?.closest(`[data-subject-card]`)?.dataset.subjectCard;t&&n&&C.editingSubjects.has(n)&&(Z=t.dataset.id,Q=n,e.dataTransfer.effectAllowed=`move`,e.dataTransfer.setData(`text/plain`,Z),t.classList.add(`dragging`))},x.ondragend=()=>{Z=null,Q=null,x.querySelectorAll(`.dragging`).forEach(e=>e.classList.remove(`dragging`)),$()};let qe=e=>{let t=e.target.closest?.(`.node-row`),n=t?.closest(`[data-subject-card]`)?.dataset.subjectCard;return t&&Z&&n===Q&&!Fe(n,t.dataset.id,Z)?t:null};x.ondragover=e=>{let t=qe(e);t&&(e.preventDefault(),$(),t.classList.add(`drop-`+Ke(e,t)))},x.ondrop=e=>{let t=qe(e);if(!t)return;e.preventDefault();let n=Ke(e,t),r=Z,i=Q;Z=null,Q=null,$(),U(()=>Ie(i,r,t.dataset.id,n),[`items`])};let Je=e=>{if(!x.isConnected){window.removeEventListener(`keydown`,Je);return}if(e.key!==`Escape`)return;let t=x.querySelector(`details.sub-pdf[open]`);if(t)t.open=!1,t.querySelector(`summary`)?.focus();else{if(C.modalItemId)G();else if(C.addingPointTo)C.addingPointTo=null;else return;H()}};window.addEventListener(`keydown`,Je);try{let e=await a();if(!e){y.textContent=`Prima crea l’anno accademico dalla Home.`;return}let t=await pe(e.id);if(C.semesterId=t.id,await j(),await Promise.all([A([`items`,`annotations`,`points`]),...[`selections`,`reviews`,`sessions`,`exams`,`files`,`notes`].map(e=>A([e]).catch(()=>null)),f().then(e=>{C.intervals=e}).catch(()=>null)]),y.textContent=`${t.name} · Anno accademico ${e.label}`,_.querySelector(`#prog-tools`).hidden=!1,H({preserveScroll:!1}),h){let e=x.querySelector(`#prog-card-${h}`);e&&(e.scrollIntoView({behavior:`smooth`,block:`start`}),e.classList.add(`prog-card-focus`),setTimeout(()=>e.classList.remove(`prog-card-focus`),1600))}}catch(e){y.textContent=`Errore: `+e.message}}export{X as renderProgram};