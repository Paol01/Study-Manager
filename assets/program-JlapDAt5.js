import{A as e,B as t,Et as n,H as r,It as i,M as a,P as o,Rt as s,S as c,Tt as l,W as u,Z as d,at as f,b as ee,ct as te,d as ne,dt as re,f as ie,ft as ae,g as oe,ht as se,i as ce,k as le,lt as ue,n as de,nt as fe,ot as pe,st as me,tt as he,vt as ge,yt as p,z as _e}from"./index-BMKiOgNn.js";import{a as m,l as h,n as g,o as _,r as ve,s as v,t as y}from"./calculations-BiiBCiSM.js";import{d as b,u as ye}from"./daily-nTGnYa7O.js";import{i as be,n as xe,r as x,t as Se}from"./points-sPjg2nkj.js";import{a as Ce,c as we,i as Te,l as Ee,n as De,o as Oe,r as S,s as ke,t as C}from"./reviews-DOyTPykb.js";import{t as w}from"./confirm-CGpIMiui.js";var T=`Dispensa 1`;function E(e){let t=String(e).replace(/\.md$/i,``);return`obsidian://open?vault=${encodeURIComponent(T)}&file=${encodeURIComponent(t)}`}function D(e){return y.map(t=>`<option value="${t.id}" ${t.id===e?`selected`:``}>${t.label}</option>`).join(``)}function O(e){return y.find(t=>t.id===e)?.label||``}function k(e){return g.map(t=>`<option value="${t.id}" ${t.id===e?`selected`:``}>${t.label}</option>`).join(``)}function A(e){return e.children?.length?e.children.flatMap(A):[e]}function j(e){let t=Math.max(0,Math.min(100,e??0)),n=v(t);return`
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
  `}var M=e=>`sm-collapsed-${e}`;function Ae(e){try{return new Set(JSON.parse(localStorage.getItem(M(e))||`[]`))}catch{return new Set}}function je(e,t){try{localStorage.setItem(M(e),JSON.stringify([...t]))}catch{}}function N(e){let t=e.find(e=>e.kind===`general`)||null;return{personalNote:t,extraNotes:e.filter(e=>e!==t)}}var P={deepen:`Da approfondire`,lesson:`Lezione`,general:`Nota`};function F(e){return e<0?`in ritardo di ${-e} g`:e===0?`oggi`:e===1?`domani`:`tra ${e} g`}function I(e,t){let n=t.index.pendingOf(e.id);if(n){let t=S(b(),n.due_date);return`<button type="button" class="sub-rev${t<0?` is-late`:t===0?` is-today`:``}" data-open-review="${e.id}" title="Ripasso ${F(t)}: apri">↻ ${t<0?`${-t} g fa`:F(t)}</button>`}let r=t.selectionByItem.get(e.id);if(r)return`<button type="button" class="sub-rev" data-open-review="${e.id}" title="${r.first_review_generated?`Nessun ripasso in programma`:`Il primo ripasso parte quando lo segni come «Studiato»`}">↻ ${r.first_review_generated?`fermo`:`in attesa`}</button>`;let i=t.suggestionByItem.get(e.id);return i?`<button type="button" class="sub-rev is-new" data-start-review="${e.id}" title="${s(`${i.reasons.join(`, `)}. Primo ripasso ${F(S(b(),i.due_date))}`)}">+ Ripasso</button>`:``}function L(e,t,n){let r=n.addingPointTo===e.id;return!t.length&&!r?``:`
    <ul class="sub-points">
      ${t.map(e=>`
        <li class="${e.is_known?`known`:``}">
          <label title="Spunta quando la sai">
            <input type="checkbox" data-point-known="${e.id}" ${e.is_known?`checked`:``} />
            <span>${s(e.text)}</span>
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
  `}var R=e=>/^https:\/\//i.test(String(e));function Me(e){return e.filter(e=>R(e.url)).map(e=>`<li><a href="${s(e.url)}" target="_blank" rel="noopener noreferrer">${s(e.title)}</a></li>`).join(``)}function z({icon:e,cls:t,what:n,n:r,links:i}){if(!i.length)return``;let a=e=>e.external?` target="_blank" rel="noopener noreferrer"`:``;if(i.length===1){let r=i[0];return`<a class="sub-pdf-direct ${t}" href="${s(r.href)}"${a(r)} title="Apri ${n}: ${s(r.title)}" aria-label="Apri ${n} ${s(r.title)}">${e}</a>`}return`
    <details class="sub-pdf ${t}">
      <summary title="${i.length} link: ${n}" aria-label="${n} di ${s(r.title)} (${i.length})">${e}<small>${i.length}</small></summary>
      <ul class="sub-pdf-list">${i.map(e=>`<li><a href="${s(e.href)}"${a(e)}>${s(e.title)}</a></li>`).join(``)}</ul>
    </details>`}function Ne(e,t){return z({icon:`📄`,cls:`is-pdf`,what:`il PDF`,n:e,links:(t||[]).filter(e=>R(e.url)).map(e=>({title:e.title,href:e.url,external:!0}))})}function Pe(e,t){let n=new Set,r=[],i=(e,t)=>{t&&!n.has(t)&&(n.add(t),r.push({title:e,href:E(t)}))};i(V(e.obsidian_path),e.obsidian_path);for(let e of t||[])e.kind===`nota`&&i(e.title,e.vault_path);return z({icon:`◆`,cls:`is-obsidian`,what:`la nota in Obsidian`,n:e,links:r})}function B(e,t){return z({icon:`🗒`,cls:`is-cheatsheet`,what:`il cheatsheet in Obsidian`,n:e,links:(t||[]).filter(e=>e.kind===`cheatsheet`).map(e=>({title:e.title,href:E(e.vault_path)}))})}var V=e=>String(e||``).split(`/`).pop().replace(/\.(md|pdf)$/i,``),H=[{id:`teoria`,label:`Domande di teoria e quesiti`},{id:`esercizi`,label:`Esercizi`},{id:`esami`,label:`Esami`},{id:`guide`,label:`Formulari e guide`},{id:null,label:`Altro`}];function U(e){if(!e.length)return``;let t=new Map;for(let n of e){let e=n.group_label||`Note`;t.has(e)||t.set(e,[]),t.get(e).push(n)}return`
    <section class="prog-study-notes">
      <h4>◆ Note di studio <span class="muted">(si aprono in Obsidian)</span></h4>
      ${[...t].map(([e,t])=>`
        <h5>${s(e)}</h5>
        <ul class="sub-pdf-list">${t.map(e=>`<li><a href="${s(E(e.vault_path))}">${s(e.title)}</a></li>`).join(``)}</ul>`).join(``)}
    </section>`}function W(e,t){if(e=(e||[]).filter(e=>R(e.url)),t||=[],!e.length&&!t.length)return``;let n=new Set(H.map(e=>e.id).filter(Boolean)),r=H.map(t=>({...t,files:e.filter(e=>t.id?e.category===t.id:!n.has(e.category))})).filter(e=>e.files.length);return`
    <details class="prog-material">
      <summary>📄 Materiale d'esame <span class="muted">${e.length+t.length}</span></summary>
      <div class="prog-material-groups">
        ${r.map(e=>`
          <section>
            <h4>${s(e.label)}</h4>
            <ul class="sub-pdf-list">${Me(e.files)}</ul>
          </section>`).join(``)}
      </div>
      ${U(t)}
    </details>`}function G(e,t,n=0){if(t.visible&&!t.visible.has(e.id))return``;let r=e.children.length>0,i=r?_(e):m(e),a=t.pointsByItem.get(e.id)||[],{personalNote:o,extraNotes:c}=N(t.annotationsByItem.get(e.id)||[]),l=a.length>0||!!o||c.length>0,u=!t.visible&&t.addingPointTo!==e.id&&t.collapsed.has(e.id),d=a.filter(e=>e.is_known).length,f=a.length?d?`${d}/${a.length}`:a.length:`+`;return`
    <li class="${u?`collapsed`:``}">
      <div class="node-row${n?` is-sub`:``}" ${t.isEditing?`draggable="true"`:``} data-id="${e.id}">
        ${t.isEditing?`<span class="grip" title="Trascina per spostare">⠿</span>`:``}
        ${r||l?`<button type="button" class="ghost toggle" data-toggle="${e.id}" aria-expanded="${!u}" aria-label="${u?`Apri`:`Chiudi`} ${s(e.title)}">▾</button>`:`<span class="toggle-spacer"></span>`}
        <button type="button" class="node-title" data-open-item="${e.id}">
          ${s(e.title)}${e.kind===`topic`?``:` <small>${s(O(e.kind))}</small>`}
        </button>
        <div class="sub-row-right">
          ${I(e,t)}
          ${Pe(e,t.notesByItem?.get(e.id))}
          ${Ne(e,t.filesByItem?.get(e.id))}
          ${B(e,t.notesByItem?.get(e.id))}
          ${t.isEditing?`<button type="button" class="sub-count${a.length?` has-points`:``}" data-add-point="${e.id}" title="${a.length?`${a.length} voci nell’elenco, ${d} già sapute. Aggiungine un’altra`:`Crea un elenco (es. le definizioni)`}" aria-label="Aggiungi voce all’elenco di ${s(e.title)}">☰ ${f}</button>`:a.length?`<span class="sub-count has-points" title="${a.length} voci nell’elenco, ${d} già sapute. Per aggiungerne usa Modifica">☰ ${f}</span>`:``}
          ${r?j(i):`${e.completion_pct==null?``:`<span class="sub-pct" title="Percentuale impostata a mano o dal voto di una sessione">${i}%</span>`}
                <select class="sub-status-select" data-status="${e.id}" style="--sc:${v(i)}" aria-label="Stato di ${s(e.title)}">${k(e.status)}</select>`}
          ${t.isEditing?`<button type="button" class="ghost sub-row-btn" data-add="${e.id}" title="Aggiungi sotto-argomento">+</button>
                 <button type="button" class="ghost sub-row-btn" data-del="${e.id}" title="Elimina">✕</button>`:``}
        </div>
      </div>
      <div class="sub-details">
        ${o?`<button type="button" class="sub-note" data-open-item="${e.id}" title="Modifica la nota">${s(o.content.trim())}</button>`:``}
        ${L(e,a,t)}
        ${c.map(e=>`<a class="sub-note${e.is_resolved?` done`:``}" href="#annotazioni" title="Apri le annotazioni"><span class="badge">${P[e.kind]}</span> ${s(e.content)}</a>`).join(``)}
      </div>
      ${r?`<ul class="tree">${e.children.map(e=>G(e,t,n+1)).join(``)}</ul>`:``}
    </li>`}function Fe({subject:e,roots:t,showAddRoot:n,ctx:r}){let i=t.map(e=>G(e,r)).join(``);return`
    ${W(r.materialBySubject?.get(e.id),r.studyNotesBySubject?.get(e.id))}
    ${n||r.isEditing?`<form class="prog-inline-add-box prog-add-root" data-parent="" data-subject-id="${e.id}">
            <input name="title" placeholder="Nuovo argomento (es. Limiti)" aria-label="Nuovo argomento" required />
            <select name="kind" aria-label="Tipo">${D(`topic`)}</select>
            <button type="submit">Aggiungi</button>
          </form>`:``}
    ${i.trim()?`<ul class="tree root">${i}</ul>`:`<p class="muted prog-empty">${t.length?`Nessun argomento con questo filtro.`:`Nessun argomento. Premi <strong>+ Argomento</strong> per aggiungere il primo.`}</p>`}
  `}function K(e,t,n){return`
    <div class="sub-list-box">
      <span class="sub-field-lbl">Elenco (definizioni, proprietà, funzioni…)</span>
      ${t.length?`<ul class="sub-checklist">
              ${t.map(e=>n===e.id?`<li class="sub-check-item">
                        <form class="row sub-inline-edit-form" data-edit-point-form="${e.id}">
                          <input type="text" name="text" value="${s(e.text)}" required aria-label="Modifica voce" />
                          <button type="submit" class="day-mini-btn">Salva</button>
                          <button type="button" class="ghost day-mini-btn" data-cancel-edit>Annulla</button>
                        </form>
                      </li>`:`<li class="sub-check-item${e.is_known?` known`:``}">
                        <label title="Spunta quando la sai">
                          <input type="checkbox" data-point-known="${e.id}" ${e.is_known?`checked`:``} />
                          <span>${s(e.text)}</span>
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
      <textarea id="sub-personal-note-input" name="content" rows="3" placeholder="Scrivi qui le tue note per questo argomento…">${s(t?.content||``)}</textarea>
      <div class="row"><button type="submit">Salva nota</button></div>
    </form>
    ${n.length?`<div class="sub-list-box">
            <span class="sub-field-lbl">Annotazioni collegate</span>
            <ul class="sub-checklist">
              ${n.map(e=>`
                <li class="sub-check-item${e.is_resolved?` known`:``}">
                  <span class="sub-extra-text"><span class="badge">${P[e.kind]}</span> ${s(e.content)}</span>
                  ${e.kind===`deepen`?`<button type="button" class="ghost day-mini-btn" data-resolve="${e.id}" data-resolved="${e.is_resolved?`1`:``}">${e.is_resolved?`Risolto ✓`:`Risolvi`}</button>`:``}
                </li>`).join(``)}
            </ul>
            <a href="#annotazioni" class="home-ov-link">Modificale nelle Annotazioni ›</a>
          </div>`:``}
  `}function Le(e,t){let n=t.index.pendingOf(e.id),r=t.selectionByItem.get(e.id),{memory:i,recall:a,startDate:o,canStart:c}=t.reviewOf(e),l=t.index.reviewsOf(e.id).map(e=>e.rating).filter(e=>e!=null),u=n?S(b(),n.due_date):null,d=[n&&`Prossimo ripasso ${F(u)}`,i&&`memoria stimata ${i.pct}%`,l.length?`voti: ${l.slice(-5).join(`, `)}`:`mai ripassato`].filter(Boolean);return`
    <p class="muted sub-rev-facts">${s(d.join(` · `))}</p>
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
          </form>`:c||r?.first_review_generated?`<form class="row sub-rev-start" data-rev-start="${e.id}">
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
  `}function Re(e,t,n){let r=e.children.length>0,i=g.find(t=>t.id===e.status)?.pct??0;return`
    <form id="sub-rename-form" class="row" data-rename="${e.id}">
      <input type="text" name="title" value="${s(e.title)}" placeholder="Titolo argomento" aria-label="Titolo" required />
      <select name="kind" aria-label="Tipo">${D(e.kind)}</select>
      <button type="submit">Salva</button>
    </form>

    ${r?`<div class="sub-list-box">
            <span class="sub-field-lbl">Segna tutti i sotto-argomenti come (ora ${n}%)</span>
            <div class="sub-quick-pills">
              ${g.map(t=>`<button type="button" class="ghost sub-qpill" data-bulk-status="${e.id}" data-val="${t.id}" style="--qc:${v(t.pct)}">${s(t.label)}</button>`).join(``)}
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
  `}var q=[{id:`notes`,label:`Elenco e note`},{id:`review`,label:`Ripasso`},{id:`settings`,label:`Modifica e stato`}];function ze({node:e,subject:t,modalTab:n,editingId:r,ctx:i}){if(!e||!t)return``;let a=e.children.length?_(e):m(e),{personalNote:o,extraNotes:c}=N(i.annotationsByItem.get(e.id)||[]),l=n===`review`?Le(e,i):n===`settings`?Re(e,t,a):K(e,i.pointsByItem.get(e.id)||[],r)+Ie(e,o,c);return`
    <div class="sub-modal-backdrop" data-modal-backdrop>
      <div class="sub-modal card" role="dialog" aria-modal="true" aria-labelledby="sub-modal-title" tabindex="-1" style="--subj:${s(t.color)};border-color:${s(t.color)}">
        <div class="sub-modal-head">
          <div class="sub-modal-title-wrap">
            <h2 id="sub-modal-title">${s(e.title)}</h2>
            <span class="badge">${s(O(e.kind))}</span>
            <span class="badge" style="border-color:${s(t.color)}">${s(t.name)}</span>
          </div>
          <div class="sub-modal-head-right">
            ${j(a)}
            <button type="button" class="ghost sub-row-btn" data-modal-close aria-label="Chiudi">✕</button>
          </div>
        </div>
        <div class="sub-tabs">
          ${q.map(e=>`<button type="button" class="ghost sub-tab${n===e.id?` active`:``}" data-tab="${e.id}" aria-pressed="${n===e.id}">${e.label}</button>`).join(``)}
        </div>
        ${i.error?`<p class="tt-err" role="alert">${s(i.error)}</p>`:``}
        <div class="sub-modal-body stack">${l}</div>
      </div>
    </div>
  `}var Be=[`#4f8cff`,`#e0a0dc`,`#f4c6aa`,`#7fd6a0`,`#f2d35c`,`#ff7b7b`,`#5fd0d0`,`#a98bff`],J=`sm-prog-collapsed`,Ve=[{id:`all`,label:`Tutto`},{id:`todo`,label:`Da finire`},{id:`review`,label:`Da ripassare`},{id:`suggest`,label:`Da mettere nei ripassi`}];function He(){try{return new Set(JSON.parse(localStorage.getItem(J)||`[]`))}catch{return new Set}}function Y(e){try{localStorage.setItem(J,JSON.stringify([...e]))}catch{}}async function X(g,_=null){g.innerHTML=`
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
  `;let y=g.querySelector(`.prog-page`),x=y.querySelector(`#prog-status`),C=y.querySelector(`#prog-body`),T={semesterId:null,focusSubjectId:_,showAddSubject:!1,manageSubjects:!1,collapsedSubjects:He(),collapsedNodesBySubject:new Map,editingSubjects:new Set,addingRootSubjects:new Set,filter:`all`,search:``,addingPointTo:null,modalSubjectId:null,modalItemId:null,modalTab:`notes`,editingId:null,error:``,subjects:[],items:[],selections:[],reviews:[],sessions:[],exams:[],annotations:[],points:[],files:[],notes:[],intervals:{low:1,mid:3,high:7},rootsBySubject:new Map,byIdBySubject:new Map};_&&T.collapsedSubjects.has(_)&&(T.collapsedSubjects.delete(_),Y(T.collapsedSubjects));let E=e=>(T.collapsedNodesBySubject.has(e)||T.collapsedNodesBySubject.set(e,Ae(e)),T.collapsedNodesBySubject.get(e)),O=()=>T.subjects.map(e=>e.id),k={items:()=>fe(O()),annotations:()=>d(O()),points:()=>me(O()),files:()=>f(O()),notes:()=>pe(O()),selections:te,reviews:ue,sessions:re,exams:he},j=[`selections`,`reviews`];async function M(e){await Promise.all(e.map(async e=>{T[e]=await k[e]()})),e.includes(`items`)&&P()}async function N(){let e=await ae(T.semesterId);if(T.focusSubjectId&&!e.some(e=>e.id===T.focusSubjectId)){let t=await u(T.focusSubjectId).catch(()=>null);t&&(e=[...e,t])}T.subjects=e}function P(){T.rootsBySubject=new Map,T.byIdBySubject=new Map;for(let e of T.subjects){let t=ve(T.items.filter(t=>t.subject_id===e.id)),n=new Map,r=e=>e.forEach(e=>{n.set(e.id,e),r(e.children)});r(t),T.rootsBySubject.set(e.id,t),T.byIdBySubject.set(e.id,n)}T.modalItemId&&!F(T.modalItemId)&&W()}let F=e=>{for(let t of T.byIdBySubject.values())if(t.has(e))return t.get(e);return null};function I(){let e=b(),t=De(T),n=we(T.reviews,e),r=ke(Ee({items:T.items,selections:T.selections,exams:T.exams,eligible:de,index:t,today:e}),n,e),i=new Map;for(let e of T.annotations)e.program_item_id&&(i.has(e.program_item_id)||i.set(e.program_item_id,[]),i.get(e.program_item_id).push(e));let a=new Map(r.map(e=>[e.item.id,e])),o=Se(T.points),s=new Map,c=new Map;for(let e of T.files){let t=e.program_item_id?s:c,n=e.program_item_id||e.subject_id;t.has(n)||t.set(n,[]),t.get(n).push(e)}let l=new Map,u=new Map;for(let e of T.notes){let t=e.program_item_id?l:u,n=e.program_item_id||e.subject_id;t.has(n)||t.set(n,[]),t.get(n).push(e)}return{filesByItem:s,materialBySubject:c,notesByItem:l,studyNotesBySubject:u,today:e,index:t,load:n,suggestionByItem:a,annotationsByItem:i,pointsByItem:o,examDates:Ce(T.exams,e),selectionByItem:new Map(T.selections.map(e=>[e.program_item_id,e])),isDue:n=>{let r=t.pendingOf(n);return!!r&&r.due_date<=e},reviewOf:n=>({memory:Te(n,t,e),recall:xe(n.id,T.items,o),startDate:a.get(n.id)?.due_date||ye(e,T.intervals.low),canStart:t.inSession(n.id)||A(n).every(e=>de.has(e.status))})}}let L=null;function R(e){let t=T.search.trim().toLowerCase();if(T.filter===`all`&&!t)return null;let n=e=>T.filter===`todo`?!e.children.length&&m(e)<100:T.filter===`review`?L.isDue(e.id):T.filter!==`suggest`||L.suggestionByItem.has(e.id),r=e=>!t||e.title.toLowerCase().includes(t)||(L.pointsByItem.get(e.id)||[]).some(e=>e.text.toLowerCase().includes(t))||(L.filesByItem.get(e.id)||[]).some(e=>e.title.toLowerCase().includes(t))||(L.notesByItem.get(e.id)||[]).some(e=>e.title.toLowerCase().includes(t)),i=new Set,a=(e,o,s)=>{let c=n(e)||o&&T.filter!==`todo`,l=r(e)||s&&!!t,u=e.children.map(e=>a(e,c,l)).some(Boolean),d=c&&l||u;return d&&i.add(e.id),d};return e.forEach(e=>a(e,!1,!1)),i}function Me(){let e=T.subjects.flatMap(e=>T.rootsBySubject.get(e.id).flatMap(A)),t=T.subjects.map(e=>h(T.rootsBySubject.get(e.id))).filter(e=>e!=null),n=t.length?Math.round(t.reduce((e,t)=>e+t,0)/t.length):0,r=T.items.map(e=>e.id),i={todo:e.filter(e=>m(e)<100).length,review:r.filter(L.isDue).length,suggest:L.suggestionByItem.size},a=T.points.filter(e=>F(e.item_id)),o=y.querySelector(`#prog-stats`);o.hidden=!T.subjects.length,o.innerHTML=`
      <span><strong>${n}%</strong> avanzamento medio</span>
      <span><strong>${e.length-i.todo}/${e.length}</strong> argomenti completati</span>
      <span><strong class="${i.review?`home-warn`:``}">${i.review}</strong> da ripassare</span>
      <span><strong>${a.filter(e=>e.is_known).length}/${a.length}</strong> voci che sai già</span>
    `,y.querySelector(`#prog-filters`).innerHTML=Ve.map(e=>`<button type="button" class="td-chip${e.id===T.filter?` active`:``}" data-filter="${e.id}" aria-pressed="${e.id===T.filter}">${e.label}${e.id===`all`?``:` <b>${i[e.id]}</b>`}</button>`).join(``);let s=y.querySelector(`#prog-manage-toggle`);s.textContent=T.manageSubjects?`Fine`:`Gestisci`,s.classList.toggle(`active`,T.manageSubjects),y.querySelector(`#prog-add-toggle`).classList.toggle(`active`,T.showAddSubject);let c=y.querySelector(`#prog-toggle-all`);c.hidden=!T.subjects.length,c.textContent=z()?`Comprimi tutto`:`Espandi tutto`}let z=()=>T.subjects.every(e=>!T.collapsedSubjects.has(e.id));function Ne(){return`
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
    `}function Pe(e){let t=T.rootsBySubject.get(e.id)||[],n=R(t),r=!!n||!T.collapsedSubjects.has(e.id),i=T.editingSubjects.has(e.id),a=T.addingRootSubjects.has(e.id),o=h(t),c=[...T.byIdBySubject.get(e.id).keys()].filter(L.isDue).length,l=L.examDates.get(e.id),u=l?S(L.today,l):null,d=[e.cfu&&`${e.cfu} CFU`,l&&(u===0?`esame oggi`:u===1?`esame domani`:`esame tra ${u} g`)].filter(Boolean);return`
      <article
        class="card prog-card${r?` is-open`:``}${i?` is-editing`:``}"
        id="prog-card-${e.id}"
        data-subject-card="${e.id}"
        style="--subj:${s(e.color)}; border-color: color-mix(in srgb, ${s(e.color)} 55%, var(--border))"
      >
        <div class="prog-card-head">
          <div class="prog-card-head-top">
            <button type="button" class="prog-card-toggle" data-subj-toggle="${e.id}" aria-expanded="${r}">
              <span class="prog-chevron" aria-hidden="true">▾</span>
              <span class="dot" style="background:${s(e.color)}"></span>
              <span class="prog-card-title">${s(e.name)}</span>
            </button>
            <span class="pct" style="color:${o==null?`var(--muted)`:v(o)}">${o==null?`—`:o+`%`}</span>
          </div>
          <div class="prog-card-sub">
            <span class="muted">${s(d.join(` · `))}</span>
            ${c?`<a href="#ripassi" class="badge badge-late">${c} da ripassare</a>`:``}
            <div class="prog-card-actions">
              ${/^https?:\/\//i.test(e.drive_url||``)?`<a href="${s(e.drive_url)}" class="prog-drive-link" target="_blank" rel="noopener noreferrer">Drive</a>`:``}
              <button type="button" class="ghost sub-top-btn${a?` active`:``}" data-subj-add-root="${e.id}">+ Argomento</button>
              <button type="button" class="ghost sub-top-btn${i?` active`:``}" data-subj-edit="${e.id}" title="Riordina, aggiungi ed elimina">${i?`Fine`:`Modifica`}</button>
              ${T.manageSubjects?`<button type="button" class="ghost sub-row-btn sub-danger-btn" data-del-subject="${e.id}" aria-label="Elimina materia" title="Elimina materia">✕</button>`:``}
            </div>
          </div>
          <div class="bar"><span style="width:${o??0}%; background:${v(o??0)}"></span></div>
        </div>
        ${r?`<div class="prog-card-body">${Fe({subject:e,roots:t,showAddRoot:a,ctx:{...L,visible:n,isEditing:i,collapsed:E(e.id),addingPointTo:T.addingPointTo}})}</div>`:``}
      </article>
    `}let B=null;function V({preserveScroll:e=!0}={}){if(!C.isConnected)return;let t=window.scrollY,n=C.querySelector(`.sub-modal`),r=n?.scrollTop||0,i=C.querySelector(`#sub-personal-note-input`),a=i&&i.value!==i.defaultValue?{item:i.form.dataset.noteItem,text:i.value}:null;L=I(),Me();let o=T.subjects.find(e=>e.id===T.modalSubjectId);if(C.innerHTML=`
      ${T.showAddSubject?Ne():``}
      ${T.error?`<p class="tt-err" role="alert">${s(T.error)}</p>`:``}
      ${T.subjects.length?`<div class="prog-grid">${T.subjects.map(Pe).join(``)}</div>`:`<section class="card"><p class="muted">Nessuna materia. Premi <strong>+ Materia</strong> in alto per aggiungere la prima.</p></section>`}
      ${ze({node:T.modalItemId?F(T.modalItemId):null,subject:o,modalTab:T.modalTab,editingId:T.editingId,ctx:{...L,error:T.error}})}
    `,a&&a.item===T.modalItemId){let e=C.querySelector(`#sub-personal-note-input`);e&&(e.value=a.text)}let c=C.querySelector(`.sub-modal`);c&&(c.scrollTop=r),e&&window.scrollTo(0,t),c&&!n?(B=T.modalItemId,c.focus({preventScroll:!0})):!c&&n&&B&&(C.querySelector(`[data-open-item="${B}"]`)?.focus({preventScroll:!0}),B=null)}let H=async(e,t)=>{T.error=``;try{await e(),await M(t)}catch(e){T.error=`Errore: `+e.message}return V(),!T.error};function U(e,t){T.modalSubjectId=F(e)?.subject_id||null,T.modalItemId=e,T.modalTab=t,T.editingId=null,T.error=``,V()}function W(){T.modalItemId=null,T.modalSubjectId=null,T.editingId=null}let G=(e,t)=>t?T.byIdBySubject.get(e)?.get(t)?.children||[]:T.rootsBySubject.get(e)||[],K=(e,t,n)=>{let r=T.byIdBySubject.get(e);if(!r)return!1;for(let e=r.get(t);e;e=r.get(e.parent_id))if(e.id===n)return!0;return!1};async function Ie(e,t,n,r){let i=T.byIdBySubject.get(e),a=i?.get(t),o=i?.get(n);if(!a||!o)return;let s=r===`inside`?n:o.parent_id??null,c=G(e,s).filter(e=>e.id!==t),u=c.length;r!==`inside`&&(u=c.findIndex(e=>e.id===n)+ +(r===`after`)),c.splice(u,0,a),await Promise.all(c.map((e,n)=>e.id===t?l(e.id,{parent_id:s,position:n}):e.position===n?null:l(e.id,{position:n})))}async function Le(e){await le(e.id)}async function Re(e){await o(e),T.collapsedSubjects.delete(e),T.editingSubjects.delete(e),T.addingRootSubjects.delete(e),Y(T.collapsedSubjects),await N()}async function q(e,t){await l(e,{status:t,completion_pct:null}),await se(e,t,T.intervals.low).catch(()=>null)}let J=(e,t)=>Oe({review:e,rating:t,index:L.index,load:L.load,examDate:L.examDates.get(e.program_items?.subject_id),intervals:T.intervals,today:L.today}),X=(e,t)=>{let n=L.selectionByItem.get(e)?.review_type||(F(e).kind===`exercise`?`exercises`:`theory`);return H(()=>ge([{program_item_id:e,review_type:n,due_date:t}]),j)};y.querySelector(`#prog-search`).oninput=e=>{T.search=e.target.value,V()},y.querySelector(`#prog-filters`).onclick=e=>{let t=e.target.closest(`[data-filter]`);t&&(T.filter=t.dataset.filter,V())},y.querySelector(`#prog-add-toggle`).onclick=()=>{T.showAddSubject=!T.showAddSubject,V(),T.showAddSubject&&C.querySelector(`#subject-form input[name="name"]`)?.focus()},y.querySelector(`#prog-manage-toggle`).onclick=()=>{T.manageSubjects=!T.manageSubjects,V()},y.querySelector(`#prog-toggle-all`).onclick=()=>{z()?T.subjects.forEach(e=>T.collapsedSubjects.add(e.id)):T.collapsedSubjects.clear(),Y(T.collapsedSubjects),V()};async function Ue(e,t,n){let r=be(t);r.length&&await H(()=>ie(e,r),[`points`])&&C.querySelector(n)?.focus({preventScroll:!0})}C.onsubmit=e=>{e.preventDefault();let t=e.target,r=t.querySelector(`[type="submit"]`),i=()=>{r&&(r.disabled=!0)};if(t.id===`subject-form`)return i(),H(async()=>{let e=await oe(T.semesterId,{name:t.name.value.trim(),color:t.color.value,cfu:t.cfu.value?Number(t.cfu.value):null,drive_url:t.drive_url.value.trim()||null});e?.id&&(T.collapsedSubjects.delete(e.id),Y(T.collapsedSubjects)),T.showAddSubject=!1,await N()},[`items`]);if(t.id===`sub-personal-note-form`){let{noteItem:e,noteId:n}=t.dataset,r=t.elements.content.value.trim();return i(),H(async()=>{r?n?await p(n,{content:r}):await ce({note_date:b(),subject_id:F(e).subject_id,program_item_id:e,kind:`general`,content:r}):n&&await c(n),t.elements.content.defaultValue=t.elements.content.value},[`annotations`])}if(t.dataset.addPointForm)return i(),Ue(t.dataset.addPointForm,t.elements.text.value,`[data-add-point-form] input`);if(t.id===`sub-points-form`)return i(),Ue(t.dataset.item,t.elements.text.value,`#sub-points-form textarea`);if(t.dataset.editPointForm){let e=t.elements.text.value.trim();return e?H(async()=>{await n(t.dataset.editPointForm,{text:e}),T.editingId=null},[`points`]):void 0}if(t.dataset.revComplete){let e=T.reviews.find(e=>e.id===t.dataset.revComplete),n=Number(t.elements.rating.value);return i(),H(()=>ee(e,{rating:n,notes:t.elements.notes.value.trim()||null,nextDate:J(e,n).date}),j)}if(t.dataset.revStart)return i(),X(t.dataset.revStart,t.elements.due_date.value);if(t.id===`sub-rename-form`){let e=t.elements.title.value.trim();return e?H(()=>l(t.dataset.rename,{title:e,kind:t.elements.kind.value}),[`items`]):void 0}if(t.dataset.parent!==void 0){let e=t.dataset.parent||null,n=t.dataset.subjectId,r=t.elements.title.value.trim();return r?(i(),H(()=>ne(n,e,r,t.elements.kind.value,G(n,e).length),[`items`]).then(()=>{let t=e?`.sub-modal [data-parent="${e}"] input`:`[data-subject-card="${n}"] .prog-add-root input`;C.querySelector(t)?.focus({preventScroll:!0})})):void 0}};let We={subjToggle(e){T.collapsedSubjects.delete(e)||T.collapsedSubjects.add(e),Y(T.collapsedSubjects),V()},subjAddRoot(e){let t=T.collapsedSubjects.delete(e);t&&Y(T.collapsedSubjects),(t||!T.addingRootSubjects.delete(e))&&T.addingRootSubjects.add(e),V(),C.querySelector(`[data-subject-card="${e}"] .prog-add-root input`)?.focus()},subjEdit(e){let t=T.collapsedSubjects.delete(e);t&&Y(T.collapsedSubjects),(t||!T.editingSubjects.delete(e))&&T.editingSubjects.add(e),V()},async delSubject(e){await w(`Eliminare la materia? Verranno eliminati anche argomenti, elenchi e dati collegati.`)&&H(()=>Re(e),[`items`,`annotations`,`points`,`exams`,`sessions`,...j])},toggle(e,t){let n=t.closest(`[data-subject-card]`).dataset.subjectCard,r=E(n),i=t.closest(`li`).classList.toggle(`collapsed`);t.setAttribute(`aria-expanded`,String(!i));let a=F(e)?.title||``;t.setAttribute(`aria-label`,`${i?`Apri`:`Chiudi`} ${a}`),i?r.add(e):r.delete(e),je(n,r)},openItem(e){U(e,`notes`)},openReview(e){U(e,`review`)},startReview(e,t){t.disabled=!0,X(e,L.suggestionByItem.get(e).due_date)},addPoint(e){T.addingPointTo=T.addingPointTo===e?null:e,V(),C.querySelector(`[data-add-point-form] input`)?.focus({preventScroll:!0})},addPointClose(){T.addingPointTo=null,V()},tab(e){T.modalTab=e,V()},edit(e){T.editingId=e,V(),C.querySelector(`[data-edit-point-form] input`)?.focus()},cancelEdit(){T.editingId=null,V()},delPoint(t){H(()=>e([t]),[`points`])},resolve(e,t){H(()=>p(e,{is_resolved:!t.dataset.resolved}),[`annotations`])},bulkStatus(e,t){let n=A(F(e));H(()=>Promise.all(n.map(e=>q(e.id,t.dataset.val))),[`items`,...j])},follow(e){H(()=>i(e,F(e).kind===`exercise`?`exercises`:`theory`),j)},async unfollow(e){await w(`Togliere questo argomento dai ripassi? Si eliminano anche i ripassi già fatti e i loro voti.`)&&H(()=>a(e),j)},async del(e){await w(`Eliminare questo argomento con i suoi sotto-argomenti e i loro elenchi?`)&&H(()=>Le(F(e)),[`items`,`annotations`,`points`,...j])},add(e,t){let n=t.closest(`li`);if(n.querySelector(`:scope > .inline-add`))return;let r=document.createElement(`form`);r.className=`row inline-add`,r.dataset.parent=e,r.dataset.subjectId=F(e).subject_id,r.innerHTML=`
        <input name="title" placeholder="Nuovo sotto-argomento" aria-label="Nuovo sotto-argomento" required />
        <select name="kind" aria-label="Tipo">${D(`topic`)}</select>
        <button type="submit">Aggiungi</button>
        <button type="button" class="ghost" data-cancel>Annulla</button>
      `,n.querySelector(`.node-row`).after(r),r.elements.title.focus()},cancel(e,t){t.closest(`form`).remove()}},Ge=(e=null)=>C.querySelectorAll(`details.sub-pdf[open]`).forEach(t=>{t!==e&&(t.open=!1)});C.addEventListener(`toggle`,e=>{e.target.matches?.(`details.sub-pdf`)&&e.target.open&&Ge(e.target)},!0),y.addEventListener(`click`,e=>{e.target.closest(`details.sub-pdf`)||Ge()}),C.onclick=e=>{if(e.target.matches(`[data-modal-backdrop]`)||e.target.closest(`[data-modal-close]`)){W(),V();return}if(e.target.closest(`#prog-close-add`)){T.showAddSubject=!1,V();return}let t=e.target.closest(`button`),n=t&&Object.keys(We).find(e=>e in t.dataset);n&&We[n](t.dataset[n],t)},C.onchange=e=>{let t=e.target,{pointKnown:r,status:i,pct:a}=t.dataset;if(r)H(()=>n(r,{is_known:t.checked}),[`points`]);else if(i)H(()=>q(i,t.value),[`items`,...j]);else if(a){let e=t.value.trim(),n=e===``?null:Math.min(100,Math.max(0,Math.round(Number(e))));H(()=>l(a,{completion_pct:n}),[`items`])}else if(t.name===`rating`){let e=t.closest(`[data-rev-complete]`),{days:n,why:r}=J(T.reviews.find(t=>t.id===e.dataset.revComplete),Number(t.value));e.querySelector(`[data-rev-next]`).textContent=`Prossimo ripasso tra ${n} g${r?` · ${r}`:``}`}};let Z=null,Q=null,$=()=>C.querySelectorAll(`.drop-before, .drop-after, .drop-inside`).forEach(e=>e.classList.remove(`drop-before`,`drop-after`,`drop-inside`)),Ke=(e,t)=>{let n=t.getBoundingClientRect(),r=(e.clientY-n.top)/n.height;return r<.3?`before`:r>.7?`after`:`inside`};C.ondragstart=e=>{let t=e.target.closest?.(`.node-row`),n=t?.closest(`[data-subject-card]`)?.dataset.subjectCard;t&&n&&T.editingSubjects.has(n)&&(Z=t.dataset.id,Q=n,e.dataTransfer.effectAllowed=`move`,e.dataTransfer.setData(`text/plain`,Z),t.classList.add(`dragging`))},C.ondragend=()=>{Z=null,Q=null,C.querySelectorAll(`.dragging`).forEach(e=>e.classList.remove(`dragging`)),$()};let qe=e=>{let t=e.target.closest?.(`.node-row`),n=t?.closest(`[data-subject-card]`)?.dataset.subjectCard;return t&&Z&&n===Q&&!K(n,t.dataset.id,Z)?t:null};C.ondragover=e=>{let t=qe(e);t&&(e.preventDefault(),$(),t.classList.add(`drop-`+Ke(e,t)))},C.ondrop=e=>{let t=qe(e);if(!t)return;e.preventDefault();let n=Ke(e,t),r=Z,i=Q;Z=null,Q=null,$(),H(()=>Ie(i,r,t.dataset.id,n),[`items`])};let Je=e=>{if(!C.isConnected){window.removeEventListener(`keydown`,Je);return}if(e.key!==`Escape`)return;let t=C.querySelector(`details.sub-pdf[open]`);if(t)t.open=!1,t.querySelector(`summary`)?.focus();else{if(T.modalItemId)W();else if(T.addingPointTo)T.addingPointTo=null;else return;V()}};window.addEventListener(`keydown`,Je);try{let e=await _e();if(!e){x.textContent=`Prima crea l’anno accademico dalla Home.`;return}let n=await t(e.id);if(T.semesterId=n.id,await N(),await Promise.all([M([`items`,`annotations`,`points`]),...[`selections`,`reviews`,`sessions`,`exams`,`files`,`notes`].map(e=>M([e]).catch(()=>null)),r().then(e=>{T.intervals=e}).catch(()=>null)]),x.textContent=`${n.name} · Anno accademico ${e.label}`,y.querySelector(`#prog-tools`).hidden=!1,V({preserveScroll:!1}),_){let e=C.querySelector(`#prog-card-${_}`);e&&(e.scrollIntoView({behavior:`smooth`,block:`start`}),e.classList.add(`prog-card-focus`),setTimeout(()=>e.classList.remove(`prog-card-focus`),1600))}}catch(e){x.textContent=`Errore: `+e.message}}export{X as renderProgram};