import{Ft as e,N as t,O as n,R as r,Tt as i,U as a,V as o,X as s,_t as c,at as l,ct as u,d,dt as ee,et as te,h as ne,it as re,j as ie,k as ae,mt as oe,ot as se,r as ce,st as le,t as ue,tt as de,u as fe,ut as pe,vt as me,wt as f,x as he,y as ge,z as _e}from"./database-BhY1vtEu.js";import{a as p,l as ve,n as m,o as h,r as ye,s as g,t as _}from"./calculations-BiiBCiSM.js";import{d as v,u as be}from"./daily-CEUs49_O.js";import{t as y}from"./index-DVwB47iV.js";import{i as xe,n as Se,r as b,t as Ce}from"./points-Botvsthu.js";import{a as we,c as Te,i as Ee,l as De,n as Oe,o as ke,r as x,s as Ae,t as S}from"./reviews-DoX5nVLJ.js";import{t as C}from"./confirm-BZAqM0l2.js";var w=`Dispensa 1`;function T(e){let t=String(e).replace(/\.md$/i,``);return`obsidian://open?vault=${encodeURIComponent(w)}&file=${encodeURIComponent(t)}`}function E(e){return _.map(t=>`<option value="${t.id}" ${t.id===e?`selected`:``}>${t.label}</option>`).join(``)}function D(e){return _.find(t=>t.id===e)?.label||``}function O(e){return m.map(t=>`<option value="${t.id}" ${t.id===e?`selected`:``}>${t.label}</option>`).join(``)}function k(e){return e.children?.length?e.children.flatMap(k):[e]}function A(e){let t=Math.max(0,Math.min(100,e??0)),n=g(t);return`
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
  `}var j=e=>`sm-collapsed-${e}`;function je(e){try{return new Set(JSON.parse(localStorage.getItem(j(e))||`[]`))}catch{return new Set}}function Me(e,t){try{localStorage.setItem(j(e),JSON.stringify([...t]))}catch{}}function M(e){let t=e.find(e=>e.kind===`general`)||null;return{personalNote:t,extraNotes:e.filter(e=>e!==t)}}var N={deepen:`Da approfondire`,lesson:`Lezione`,general:`Nota`};function P(e){return e<0?`in ritardo di ${-e} g`:e===0?`oggi`:e===1?`domani`:`tra ${e} g`}function Ne(e,t){let n=t.index.pendingOf(e.id);if(n){let t=x(v(),n.due_date);return`<button type="button" class="sub-rev${t<0?` is-late`:t===0?` is-today`:``}" data-open-review="${e.id}" title="Ripasso ${P(t)}: apri">↻ ${t<0?`${-t} g fa`:P(t)}</button>`}let r=t.selectionByItem.get(e.id);if(r)return`<button type="button" class="sub-rev" data-open-review="${e.id}" title="${r.first_review_generated?`Nessun ripasso in programma`:`Il primo ripasso parte quando lo segni come «Studiato»`}">↻ ${r.first_review_generated?`fermo`:`in attesa`}</button>`;let i=t.suggestionByItem.get(e.id);return i?`<button type="button" class="sub-rev is-new" data-start-review="${e.id}" title="${y(`${i.reasons.join(`, `)}. Primo ripasso ${P(x(v(),i.due_date))}`)}">+ Ripasso</button>`:``}function F(e,t,n){let r=n.addingPointTo===e.id;return!t.length&&!r?``:`
    <ul class="sub-points">
      ${t.map(e=>`
        <li class="${e.is_known?`known`:``}">
          <label title="Spunta quando la sai">
            <input type="checkbox" data-point-known="${e.id}" ${e.is_known?`checked`:``} />
            <span>${y(e.text)}</span>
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
  `}var I=e=>/^https:\/\//i.test(String(e));function Pe(e){return e.filter(e=>I(e.url)).map(e=>`<li><a href="${y(e.url)}" target="_blank" rel="noopener noreferrer">${y(e.title)}</a></li>`).join(``)}function L({icon:e,cls:t,what:n,n:r,links:i}){if(!i.length)return``;let a=e=>e.external?` target="_blank" rel="noopener noreferrer"`:``;if(i.length===1){let r=i[0];return`<a class="sub-pdf-direct ${t}" href="${y(r.href)}"${a(r)} title="Apri ${n}: ${y(r.title)}" aria-label="Apri ${n} ${y(r.title)}">${e}</a>`}return`
    <details class="sub-pdf ${t}">
      <summary title="${i.length} link: ${n}" aria-label="${n} di ${y(r.title)} (${i.length})">${e}<small>${i.length}</small></summary>
      <ul class="sub-pdf-list">${i.map(e=>`<li><a href="${y(e.href)}"${a(e)}>${y(e.title)}</a></li>`).join(``)}</ul>
    </details>`}function Fe(e,t){return L({icon:`📄`,cls:`is-pdf`,what:`il PDF`,n:e,links:(t||[]).filter(e=>I(e.url)).map(e=>({title:e.title,href:e.url,external:!0}))})}function Ie(e,t){let n=new Set,r=[],i=(e,t)=>{t&&!n.has(t)&&(n.add(t),r.push({title:e,href:T(t)}))};i(z(e.obsidian_path),e.obsidian_path);for(let e of t||[])e.kind===`nota`&&i(e.title,e.vault_path);return L({icon:`◆`,cls:`is-obsidian`,what:`la nota in Obsidian`,n:e,links:r})}function R(e,t){return L({icon:`🗒`,cls:`is-cheatsheet`,what:`il cheatsheet in Obsidian`,n:e,links:(t||[]).filter(e=>e.kind===`cheatsheet`).map(e=>({title:e.title,href:T(e.vault_path)}))})}var z=e=>String(e||``).split(`/`).pop().replace(/\.(md|pdf)$/i,``),B=[{id:`teoria`,label:`Domande di teoria e quesiti`},{id:`esercizi`,label:`Esercizi`},{id:`esami`,label:`Esami`},{id:`guide`,label:`Formulari e guide`},{id:null,label:`Altro`}];function V(e){if(!e.length)return``;let t=new Map;for(let n of e){let e=n.group_label||`Note`;t.has(e)||t.set(e,[]),t.get(e).push(n)}return`
    <section class="prog-study-notes">
      <h4>◆ Note di studio <span class="muted">(si aprono in Obsidian)</span></h4>
      ${[...t].map(([e,t])=>`
        <h5>${y(e)}</h5>
        <ul class="sub-pdf-list">${t.map(e=>`<li><a href="${y(T(e.vault_path))}">${y(e.title)}</a></li>`).join(``)}</ul>`).join(``)}
    </section>`}function H(e,t){if(e=(e||[]).filter(e=>I(e.url)),t||=[],!e.length&&!t.length)return``;let n=new Set(B.map(e=>e.id).filter(Boolean)),r=B.map(t=>({...t,files:e.filter(e=>t.id?e.category===t.id:!n.has(e.category))})).filter(e=>e.files.length);return`
    <details class="prog-material">
      <summary>📄 Materiale d'esame <span class="muted">${e.length+t.length}</span></summary>
      <div class="prog-material-groups">
        ${r.map(e=>`
          <section>
            <h4>${y(e.label)}</h4>
            <ul class="sub-pdf-list">${Pe(e.files)}</ul>
          </section>`).join(``)}
      </div>
      ${V(t)}
    </details>`}function U(e,t,n=0){if(t.visible&&!t.visible.has(e.id))return``;let r=e.children.length>0,i=r?h(e):p(e),a=t.pointsByItem.get(e.id)||[],{personalNote:o,extraNotes:s}=M(t.annotationsByItem.get(e.id)||[]),c=a.length>0||!!o||s.length>0,l=!t.visible&&t.addingPointTo!==e.id&&t.collapsed.has(e.id),u=a.filter(e=>e.is_known).length,d=a.length?u?`${u}/${a.length}`:a.length:`+`;return`
    <li class="${l?`collapsed`:``}">
      <div class="node-row${n?` is-sub`:``}" ${t.isEditing?`draggable="true"`:``} data-id="${e.id}">
        ${t.isEditing?`<span class="grip" title="Trascina per spostare">⠿</span>`:``}
        ${r||c?`<button type="button" class="ghost toggle" data-toggle="${e.id}" aria-expanded="${!l}" aria-label="${l?`Apri`:`Chiudi`} ${y(e.title)}">▾</button>`:`<span class="toggle-spacer"></span>`}
        <button type="button" class="node-title" data-open-item="${e.id}">
          ${y(e.title)}${e.kind===`topic`?``:` <small>${y(D(e.kind))}</small>`}
        </button>
        <div class="sub-row-right">
          ${Ne(e,t)}
          ${Ie(e,t.notesByItem?.get(e.id))}
          ${Fe(e,t.filesByItem?.get(e.id))}
          ${R(e,t.notesByItem?.get(e.id))}
          ${t.isEditing?`<button type="button" class="sub-count${a.length?` has-points`:``}" data-add-point="${e.id}" title="${a.length?`${a.length} voci nell’elenco, ${u} già sapute. Aggiungine un’altra`:`Crea un elenco (es. le definizioni)`}" aria-label="Aggiungi voce all’elenco di ${y(e.title)}">☰ ${d}</button>`:a.length?`<span class="sub-count has-points" title="${a.length} voci nell’elenco, ${u} già sapute. Per aggiungerne usa Modifica">☰ ${d}</span>`:``}
          ${r?A(i):`${e.completion_pct==null?``:`<span class="sub-pct" title="Percentuale impostata a mano o dal voto di una sessione">${i}%</span>`}
                <select class="sub-status-select" data-status="${e.id}" style="--sc:${g(i)}" aria-label="Stato di ${y(e.title)}">${O(e.status)}</select>`}
          ${t.isEditing?`<button type="button" class="ghost sub-row-btn" data-add="${e.id}" title="Aggiungi sotto-argomento">+</button>
                 <button type="button" class="ghost sub-row-btn" data-del="${e.id}" title="Elimina">✕</button>`:``}
        </div>
      </div>
      <div class="sub-details">
        ${o?`<button type="button" class="sub-note" data-open-item="${e.id}" title="Modifica la nota">${y(o.content.trim())}</button>`:``}
        ${F(e,a,t)}
        ${s.map(e=>`<a class="sub-note${e.is_resolved?` done`:``}" href="#annotazioni" title="Apri le annotazioni"><span class="badge">${N[e.kind]}</span> ${y(e.content)}</a>`).join(``)}
      </div>
      ${r?`<ul class="tree">${e.children.map(e=>U(e,t,n+1)).join(``)}</ul>`:``}
    </li>`}function Le({subject:e,roots:t,showAddRoot:n,ctx:r}){let i=t.map(e=>U(e,r)).join(``);return`
    ${H(r.materialBySubject?.get(e.id),r.studyNotesBySubject?.get(e.id))}
    ${n||r.isEditing?`<form class="prog-inline-add-box prog-add-root" data-parent="" data-subject-id="${e.id}">
            <input name="title" placeholder="Nuovo argomento (es. Limiti)" aria-label="Nuovo argomento" required />
            <select name="kind" aria-label="Tipo">${E(`topic`)}</select>
            <button type="submit">Aggiungi</button>
          </form>`:``}
    ${i.trim()?`<ul class="tree root">${i}</ul>`:`<p class="muted prog-empty">${t.length?`Nessun argomento con questo filtro.`:`Nessun argomento. Premi <strong>+ Argomento</strong> per aggiungere il primo.`}</p>`}
  `}function Re(e,t,n){return`
    <div class="sub-list-box">
      <span class="sub-field-lbl">Elenco (definizioni, proprietà, funzioni…)</span>
      ${t.length?`<ul class="sub-checklist">
              ${t.map(e=>n===e.id?`<li class="sub-check-item">
                        <form class="row sub-inline-edit-form" data-edit-point-form="${e.id}">
                          <input type="text" name="text" value="${y(e.text)}" required aria-label="Modifica voce" />
                          <button type="submit" class="day-mini-btn">Salva</button>
                          <button type="button" class="ghost day-mini-btn" data-cancel-edit>Annulla</button>
                        </form>
                      </li>`:`<li class="sub-check-item${e.is_known?` known`:``}">
                        <label title="Spunta quando la sai">
                          <input type="checkbox" data-point-known="${e.id}" ${e.is_known?`checked`:``} />
                          <span>${y(e.text)}</span>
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
  `}function ze(e,t,n){return`
    <form id="sub-personal-note-form" class="stack" data-note-item="${e.id}" data-note-id="${t?.id||``}">
      <label class="sub-field-lbl" for="sub-personal-note-input">Nota personale</label>
      <textarea id="sub-personal-note-input" name="content" rows="3" placeholder="Scrivi qui le tue note per questo argomento…">${y(t?.content||``)}</textarea>
      <div class="row"><button type="submit">Salva nota</button></div>
    </form>
    ${n.length?`<div class="sub-list-box">
            <span class="sub-field-lbl">Annotazioni collegate</span>
            <ul class="sub-checklist">
              ${n.map(e=>`
                <li class="sub-check-item${e.is_resolved?` known`:``}">
                  <span class="sub-extra-text"><span class="badge">${N[e.kind]}</span> ${y(e.content)}</span>
                  ${e.kind===`deepen`?`<button type="button" class="ghost day-mini-btn" data-resolve="${e.id}" data-resolved="${e.is_resolved?`1`:``}">${e.is_resolved?`Risolto ✓`:`Risolvi`}</button>`:``}
                </li>`).join(``)}
            </ul>
            <a href="#annotazioni" class="home-ov-link">Modificale nelle Annotazioni ›</a>
          </div>`:``}
  `}function W(e,t){let n=t.index.pendingOf(e.id),r=t.selectionByItem.get(e.id),{memory:i,recall:a,startDate:o,canStart:s}=t.reviewOf(e),c=t.index.reviewsOf(e.id).map(e=>e.rating).filter(e=>e!=null),l=n?x(v(),n.due_date):null,u=[n&&`Prossimo ripasso ${P(l)}`,i&&`memoria stimata ${i.pct}%`,c.length?`voti: ${c.slice(-5).join(`, `)}`:`mai ripassato`].filter(Boolean);return`
    <p class="muted sub-rev-facts">${y(u.join(` · `))}</p>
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
                <input type="date" name="due_date" value="${o}" min="${v()}" required />
              </label>
              <button type="submit">Metti nei ripassi</button>
            </form>`:r?`<p class="muted">È tra gli argomenti seguiti: il primo ripasso parte da solo quando lo segni come «Studiato».</p>`:`<p class="muted">Non risulta ancora studiato. Puoi seguirlo da ora: il primo ripasso parte da solo quando lo segni come «Studiato».</p>
               <button type="button" data-follow="${e.id}">Segui nei ripassi</button>`}
    <div class="row sub-rev-end">
      <a href="#ripassi" class="home-ov-link">Tutti i ripassi ›</a>
      ${r?`<button type="button" class="ghost sub-danger-btn" data-unfollow="${e.id}">Togli dai ripassi</button>`:``}
    </div>
  `}function G(e,t,n){let r=e.children.length>0,i=m.find(t=>t.id===e.status)?.pct??0;return`
    <form id="sub-rename-form" class="row" data-rename="${e.id}">
      <input type="text" name="title" value="${y(e.title)}" placeholder="Titolo argomento" aria-label="Titolo" required />
      <select name="kind" aria-label="Tipo">${E(e.kind)}</select>
      <button type="submit">Salva</button>
    </form>

    ${r?`<div class="sub-list-box">
            <span class="sub-field-lbl">Segna tutti i sotto-argomenti come (ora ${n}%)</span>
            <div class="sub-quick-pills">
              ${m.map(t=>`<button type="button" class="ghost sub-qpill" data-bulk-status="${e.id}" data-val="${t.id}" style="--qc:${g(t.pct)}">${y(t.label)}</button>`).join(``)}
            </div>
          </div>`:`<div class="sub-status-grid">
            <label class="sub-field-col">
              <span class="sub-field-lbl">Stato</span>
              <select data-status="${e.id}" aria-label="Stato">${O(e.status)}</select>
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
        <select name="kind" aria-label="Tipo">${E(`topic`)}</select>
        <button type="submit" class="ghost">+ Aggiungi</button>
      </form>
    </div>

    <div class="sub-danger-row">
      <button type="button" class="ghost sub-danger-btn" data-del="${e.id}">Elimina argomento</button>
    </div>
  `}var K=[{id:`notes`,label:`Elenco e note`},{id:`review`,label:`Ripasso`},{id:`settings`,label:`Modifica e stato`}];function Be({node:e,subject:t,modalTab:n,editingId:r,ctx:i}){if(!e||!t)return``;let a=e.children.length?h(e):p(e),{personalNote:o,extraNotes:s}=M(i.annotationsByItem.get(e.id)||[]),c=n===`review`?W(e,i):n===`settings`?G(e,t,a):Re(e,i.pointsByItem.get(e.id)||[],r)+ze(e,o,s);return`
    <div class="sub-modal-backdrop" data-modal-backdrop>
      <div class="sub-modal card" role="dialog" aria-modal="true" aria-labelledby="sub-modal-title" tabindex="-1" style="--subj:${y(t.color)};border-color:${y(t.color)}">
        <div class="sub-modal-head">
          <div class="sub-modal-title-wrap">
            <h2 id="sub-modal-title">${y(e.title)}</h2>
            <span class="badge">${y(D(e.kind))}</span>
            <span class="badge" style="border-color:${y(t.color)}">${y(t.name)}</span>
          </div>
          <div class="sub-modal-head-right">
            ${A(a)}
            <button type="button" class="ghost sub-row-btn" data-modal-close aria-label="Chiudi">✕</button>
          </div>
        </div>
        <div class="sub-tabs">
          ${K.map(e=>`<button type="button" class="ghost sub-tab${n===e.id?` active`:``}" data-tab="${e.id}" aria-pressed="${n===e.id}">${e.label}</button>`).join(``)}
        </div>
        ${i.error?`<p class="tt-err" role="alert">${y(i.error)}</p>`:``}
        <div class="sub-modal-body stack">${c}</div>
      </div>
    </div>
  `}var Ve=[`#4f8cff`,`#e0a0dc`,`#f4c6aa`,`#7fd6a0`,`#f2d35c`,`#ff7b7b`,`#5fd0d0`,`#a98bff`],q=`sm-prog-collapsed`,He=[{id:`all`,label:`Tutto`},{id:`todo`,label:`Da finire`},{id:`review`,label:`Da ripassare`},{id:`suggest`,label:`Da mettere nei ripassi`}];function Ue(){try{return new Set(JSON.parse(localStorage.getItem(q)||`[]`))}catch{return new Set}}function J(e){try{localStorage.setItem(q,JSON.stringify([...e]))}catch{}}async function Y(m,h=null){m.innerHTML=`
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
  `;let _=m.querySelector(`.prog-page`),b=_.querySelector(`#prog-status`),S=_.querySelector(`#prog-body`),w={semesterId:null,focusSubjectId:h,showAddSubject:!1,manageSubjects:!1,collapsedSubjects:Ue(),collapsedNodesBySubject:new Map,editingSubjects:new Set,addingRootSubjects:new Set,filter:`all`,search:``,addingPointTo:null,modalSubjectId:null,modalItemId:null,modalTab:`notes`,editingId:null,error:``,subjects:[],items:[],selections:[],reviews:[],sessions:[],exams:[],annotations:[],points:[],files:[],notes:[],intervals:{low:1,mid:3,high:7},rootsBySubject:new Map,byIdBySubject:new Map};h&&w.collapsedSubjects.has(h)&&(w.collapsedSubjects.delete(h),J(w.collapsedSubjects));let T=e=>(w.collapsedNodesBySubject.has(e)||w.collapsedNodesBySubject.set(e,je(e)),w.collapsedNodesBySubject.get(e)),D=()=>w.subjects.map(e=>e.id),O={items:()=>de(D()),annotations:()=>s(D()),points:()=>se(D()),files:()=>re(D()),notes:()=>l(D()),selections:le,reviews:u,sessions:pe,exams:te},A=[`selections`,`reviews`];async function j(e){await Promise.all(e.map(async e=>{w[e]=await O[e]()})),e.includes(`items`)&&N()}async function M(){let e=await ee(w.semesterId);if(w.focusSubjectId&&!e.some(e=>e.id===w.focusSubjectId)){let t=await a(w.focusSubjectId).catch(()=>null);t&&(e=[...e,t])}w.subjects=e}function N(){w.rootsBySubject=new Map,w.byIdBySubject=new Map;for(let e of w.subjects){let t=ye(w.items.filter(t=>t.subject_id===e.id)),n=new Map,r=e=>e.forEach(e=>{n.set(e.id,e),r(e.children)});r(t),w.rootsBySubject.set(e.id,t),w.byIdBySubject.set(e.id,n)}w.modalItemId&&!P(w.modalItemId)&&H()}let P=e=>{for(let t of w.byIdBySubject.values())if(t.has(e))return t.get(e);return null};function Ne(){let e=v(),t=Oe(w),n=Te(w.reviews,e),r=Ae(De({items:w.items,selections:w.selections,exams:w.exams,eligible:ue,index:t,today:e}),n,e),i=new Map;for(let e of w.annotations)e.program_item_id&&(i.has(e.program_item_id)||i.set(e.program_item_id,[]),i.get(e.program_item_id).push(e));let a=new Map(r.map(e=>[e.item.id,e])),o=Ce(w.points),s=new Map,c=new Map;for(let e of w.files){let t=e.program_item_id?s:c,n=e.program_item_id||e.subject_id;t.has(n)||t.set(n,[]),t.get(n).push(e)}let l=new Map,u=new Map;for(let e of w.notes){let t=e.program_item_id?l:u,n=e.program_item_id||e.subject_id;t.has(n)||t.set(n,[]),t.get(n).push(e)}return{filesByItem:s,materialBySubject:c,notesByItem:l,studyNotesBySubject:u,today:e,index:t,load:n,suggestionByItem:a,annotationsByItem:i,pointsByItem:o,examDates:we(w.exams,e),selectionByItem:new Map(w.selections.map(e=>[e.program_item_id,e])),isDue:n=>{let r=t.pendingOf(n);return!!r&&r.due_date<=e},reviewOf:n=>({memory:Ee(n,t,e),recall:Se(n.id,w.items,o),startDate:a.get(n.id)?.due_date||be(e,w.intervals.low),canStart:t.inSession(n.id)||k(n).every(e=>ue.has(e.status))})}}let F=null;function I(e){let t=w.search.trim().toLowerCase();if(w.filter===`all`&&!t)return null;let n=e=>w.filter===`todo`?!e.children.length&&p(e)<100:w.filter===`review`?F.isDue(e.id):w.filter!==`suggest`||F.suggestionByItem.has(e.id),r=e=>!t||e.title.toLowerCase().includes(t)||(F.pointsByItem.get(e.id)||[]).some(e=>e.text.toLowerCase().includes(t))||(F.filesByItem.get(e.id)||[]).some(e=>e.title.toLowerCase().includes(t))||(F.notesByItem.get(e.id)||[]).some(e=>e.title.toLowerCase().includes(t)),i=new Set,a=(e,o,s)=>{let c=n(e)||o&&w.filter!==`todo`,l=r(e)||s&&!!t,u=e.children.map(e=>a(e,c,l)).some(Boolean),d=c&&l||u;return d&&i.add(e.id),d};return e.forEach(e=>a(e,!1,!1)),i}function Pe(){let e=w.subjects.flatMap(e=>w.rootsBySubject.get(e.id).flatMap(k)),t=w.subjects.map(e=>ve(w.rootsBySubject.get(e.id))).filter(e=>e!=null),n=t.length?Math.round(t.reduce((e,t)=>e+t,0)/t.length):0,r=w.items.map(e=>e.id),i={todo:e.filter(e=>p(e)<100).length,review:r.filter(F.isDue).length,suggest:F.suggestionByItem.size},a=w.points.filter(e=>P(e.item_id)),o=_.querySelector(`#prog-stats`);o.hidden=!w.subjects.length,o.innerHTML=`
      <span><strong>${n}%</strong> avanzamento medio</span>
      <span><strong>${e.length-i.todo}/${e.length}</strong> argomenti completati</span>
      <span><strong class="${i.review?`home-warn`:``}">${i.review}</strong> da ripassare</span>
      <span><strong>${a.filter(e=>e.is_known).length}/${a.length}</strong> voci che sai già</span>
    `,_.querySelector(`#prog-filters`).innerHTML=He.map(e=>`<button type="button" class="td-chip${e.id===w.filter?` active`:``}" data-filter="${e.id}" aria-pressed="${e.id===w.filter}">${e.label}${e.id===`all`?``:` <b>${i[e.id]}</b>`}</button>`).join(``);let s=_.querySelector(`#prog-manage-toggle`);s.textContent=w.manageSubjects?`Fine`:`Gestisci`,s.classList.toggle(`active`,w.manageSubjects),_.querySelector(`#prog-add-toggle`).classList.toggle(`active`,w.showAddSubject);let c=_.querySelector(`#prog-toggle-all`);c.hidden=!w.subjects.length,c.textContent=L()?`Comprimi tutto`:`Espandi tutto`}let L=()=>w.subjects.every(e=>!w.collapsedSubjects.has(e.id));function Fe(){return`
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
    `}function Ie(e){let t=w.rootsBySubject.get(e.id)||[],n=I(t),r=!!n||!w.collapsedSubjects.has(e.id),i=w.editingSubjects.has(e.id),a=w.addingRootSubjects.has(e.id),o=ve(t),s=[...w.byIdBySubject.get(e.id).keys()].filter(F.isDue).length,c=F.examDates.get(e.id),l=c?x(F.today,c):null,u=[e.cfu&&`${e.cfu} CFU`,c&&(l===0?`esame oggi`:l===1?`esame domani`:`esame tra ${l} g`)].filter(Boolean);return`
      <article
        class="card prog-card${r?` is-open`:``}${i?` is-editing`:``}"
        id="prog-card-${e.id}"
        data-subject-card="${e.id}"
        style="--subj:${y(e.color)}; border-color: color-mix(in srgb, ${y(e.color)} 55%, var(--border))"
      >
        <div class="prog-card-head">
          <div class="prog-card-head-top">
            <button type="button" class="prog-card-toggle" data-subj-toggle="${e.id}" aria-expanded="${r}">
              <span class="prog-chevron" aria-hidden="true">▾</span>
              <span class="dot" style="background:${y(e.color)}"></span>
              <span class="prog-card-title">${y(e.name)}</span>
            </button>
            <span class="pct" style="color:${o==null?`var(--muted)`:g(o)}">${o==null?`—`:o+`%`}</span>
          </div>
          <div class="prog-card-sub">
            <span class="muted">${y(u.join(` · `))}</span>
            ${s?`<a href="#ripassi" class="badge badge-late">${s} da ripassare</a>`:``}
            <div class="prog-card-actions">
              ${/^https?:\/\//i.test(e.drive_url||``)?`<a href="${y(e.drive_url)}" class="prog-drive-link" target="_blank" rel="noopener noreferrer">Drive</a>`:``}
              <button type="button" class="ghost sub-top-btn${a?` active`:``}" data-subj-add-root="${e.id}">+ Argomento</button>
              <button type="button" class="ghost sub-top-btn${i?` active`:``}" data-subj-edit="${e.id}" title="Riordina, aggiungi ed elimina">${i?`Fine`:`Modifica`}</button>
              ${w.manageSubjects?`<button type="button" class="ghost sub-row-btn sub-danger-btn" data-del-subject="${e.id}" aria-label="Elimina materia" title="Elimina materia">✕</button>`:``}
            </div>
          </div>
          <div class="bar"><span style="width:${o??0}%; background:${g(o??0)}"></span></div>
        </div>
        ${r?`<div class="prog-card-body">${Le({subject:e,roots:t,showAddRoot:a,ctx:{...F,visible:n,isEditing:i,collapsed:T(e.id),addingPointTo:w.addingPointTo}})}</div>`:``}
      </article>
    `}let R=null;function z({preserveScroll:e=!0}={}){if(!S.isConnected)return;let t=window.scrollY,n=S.querySelector(`.sub-modal`),r=n?.scrollTop||0,i=S.querySelector(`#sub-personal-note-input`),a=i&&i.value!==i.defaultValue?{item:i.form.dataset.noteItem,text:i.value}:null;F=Ne(),Pe();let o=w.subjects.find(e=>e.id===w.modalSubjectId);if(S.innerHTML=`
      ${w.showAddSubject?Fe():``}
      ${w.error?`<p class="tt-err" role="alert">${y(w.error)}</p>`:``}
      ${w.subjects.length?`<div class="prog-grid">${w.subjects.map(Ie).join(``)}</div>`:`<section class="card"><p class="muted">Nessuna materia. Premi <strong>+ Materia</strong> in alto per aggiungere la prima.</p></section>`}
      ${Be({node:w.modalItemId?P(w.modalItemId):null,subject:o,modalTab:w.modalTab,editingId:w.editingId,ctx:{...F,error:w.error}})}
    `,a&&a.item===w.modalItemId){let e=S.querySelector(`#sub-personal-note-input`);e&&(e.value=a.text)}let s=S.querySelector(`.sub-modal`);s&&(s.scrollTop=r),e&&window.scrollTo(0,t),s&&!n?(R=w.modalItemId,s.focus({preventScroll:!0})):!s&&n&&R&&(S.querySelector(`[data-open-item="${R}"]`)?.focus({preventScroll:!0}),R=null)}let B=async(e,t)=>{w.error=``;try{await e(),await j(t)}catch(e){w.error=`Errore: `+e.message}return z(),!w.error};function V(e,t){w.modalSubjectId=P(e)?.subject_id||null,w.modalItemId=e,w.modalTab=t,w.editingId=null,w.error=``,z()}function H(){w.modalItemId=null,w.modalSubjectId=null,w.editingId=null}let U=(e,t)=>t?w.byIdBySubject.get(e)?.get(t)?.children||[]:w.rootsBySubject.get(e)||[],Re=(e,t,n)=>{let r=w.byIdBySubject.get(e);if(!r)return!1;for(let e=r.get(t);e;e=r.get(e.parent_id))if(e.id===n)return!0;return!1};async function ze(e,t,n,r){let i=w.byIdBySubject.get(e),a=i?.get(t),o=i?.get(n);if(!a||!o)return;let s=r===`inside`?n:o.parent_id??null,c=U(e,s).filter(e=>e.id!==t),l=c.length;r!==`inside`&&(l=c.findIndex(e=>e.id===n)+ +(r===`after`)),c.splice(l,0,a),await Promise.all(c.map((e,n)=>e.id===t?f(e.id,{parent_id:s,position:n}):e.position===n?null:f(e.id,{position:n})))}async function W(e){await n(e.id)}async function G(e){await t(e),w.collapsedSubjects.delete(e),w.editingSubjects.delete(e),w.addingRootSubjects.delete(e),J(w.collapsedSubjects),await M()}async function K(e,t){await f(e,{status:t,completion_pct:null}),await oe(e,t,w.intervals.low).catch(()=>null)}let q=(e,t)=>ke({review:e,rating:t,index:F.index,load:F.load,examDate:F.examDates.get(e.program_items?.subject_id),intervals:w.intervals,today:F.today}),Y=(e,t)=>{let n=F.selectionByItem.get(e)?.review_type||(P(e).kind===`exercise`?`exercises`:`theory`);return B(()=>c([{program_item_id:e,review_type:n,due_date:t}]),A)};_.querySelector(`#prog-search`).oninput=e=>{w.search=e.target.value,z()},_.querySelector(`#prog-filters`).onclick=e=>{let t=e.target.closest(`[data-filter]`);t&&(w.filter=t.dataset.filter,z())},_.querySelector(`#prog-add-toggle`).onclick=()=>{w.showAddSubject=!w.showAddSubject,z(),w.showAddSubject&&S.querySelector(`#subject-form input[name="name"]`)?.focus()},_.querySelector(`#prog-manage-toggle`).onclick=()=>{w.manageSubjects=!w.manageSubjects,z()},_.querySelector(`#prog-toggle-all`).onclick=()=>{L()?w.subjects.forEach(e=>w.collapsedSubjects.add(e.id)):w.collapsedSubjects.clear(),J(w.collapsedSubjects),z()};async function We(e,t,n){let r=xe(t);r.length&&await B(()=>d(e,r),[`points`])&&S.querySelector(n)?.focus({preventScroll:!0})}S.onsubmit=e=>{e.preventDefault();let t=e.target,n=t.querySelector(`[type="submit"]`),r=()=>{n&&(n.disabled=!0)};if(t.id===`subject-form`)return r(),B(async()=>{let e=await ne(w.semesterId,{name:t.name.value.trim(),color:t.color.value,cfu:t.cfu.value?Number(t.cfu.value):null,drive_url:t.drive_url.value.trim()||null});e?.id&&(w.collapsedSubjects.delete(e.id),J(w.collapsedSubjects)),w.showAddSubject=!1,await M()},[`items`]);if(t.id===`sub-personal-note-form`){let{noteItem:e,noteId:n}=t.dataset,i=t.elements.content.value.trim();return r(),B(async()=>{i?n?await me(n,{content:i}):await ce({note_date:v(),subject_id:P(e).subject_id,program_item_id:e,kind:`general`,content:i}):n&&await he(n),t.elements.content.defaultValue=t.elements.content.value},[`annotations`])}if(t.dataset.addPointForm)return r(),We(t.dataset.addPointForm,t.elements.text.value,`[data-add-point-form] input`);if(t.id===`sub-points-form`)return r(),We(t.dataset.item,t.elements.text.value,`#sub-points-form textarea`);if(t.dataset.editPointForm){let e=t.elements.text.value.trim();return e?B(async()=>{await i(t.dataset.editPointForm,{text:e}),w.editingId=null},[`points`]):void 0}if(t.dataset.revComplete){let e=w.reviews.find(e=>e.id===t.dataset.revComplete),n=Number(t.elements.rating.value);return r(),B(()=>ge(e,{rating:n,notes:t.elements.notes.value.trim()||null,nextDate:q(e,n).date}),A)}if(t.dataset.revStart)return r(),Y(t.dataset.revStart,t.elements.due_date.value);if(t.id===`sub-rename-form`){let e=t.elements.title.value.trim();return e?B(()=>f(t.dataset.rename,{title:e,kind:t.elements.kind.value}),[`items`]):void 0}if(t.dataset.parent!==void 0){let e=t.dataset.parent||null,n=t.dataset.subjectId,i=t.elements.title.value.trim();return i?(r(),B(()=>fe(n,e,i,t.elements.kind.value,U(n,e).length),[`items`]).then(()=>{let t=e?`.sub-modal [data-parent="${e}"] input`:`[data-subject-card="${n}"] .prog-add-root input`;S.querySelector(t)?.focus({preventScroll:!0})})):void 0}};let Ge={subjToggle(e){w.collapsedSubjects.delete(e)||w.collapsedSubjects.add(e),J(w.collapsedSubjects),z()},subjAddRoot(e){let t=w.collapsedSubjects.delete(e);t&&J(w.collapsedSubjects),(t||!w.addingRootSubjects.delete(e))&&w.addingRootSubjects.add(e),z(),S.querySelector(`[data-subject-card="${e}"] .prog-add-root input`)?.focus()},subjEdit(e){let t=w.collapsedSubjects.delete(e);t&&J(w.collapsedSubjects),(t||!w.editingSubjects.delete(e))&&w.editingSubjects.add(e),z()},async delSubject(e){await C(`Eliminare la materia? Verranno eliminati anche argomenti, elenchi e dati collegati.`)&&B(()=>G(e),[`items`,`annotations`,`points`,`exams`,`sessions`,...A])},toggle(e,t){let n=t.closest(`[data-subject-card]`).dataset.subjectCard,r=T(n),i=t.closest(`li`).classList.toggle(`collapsed`);t.setAttribute(`aria-expanded`,String(!i));let a=P(e)?.title||``;t.setAttribute(`aria-label`,`${i?`Apri`:`Chiudi`} ${a}`),i?r.add(e):r.delete(e),Me(n,r)},openItem(e){V(e,`notes`)},openReview(e){V(e,`review`)},startReview(e,t){t.disabled=!0,Y(e,F.suggestionByItem.get(e).due_date)},addPoint(e){w.addingPointTo=w.addingPointTo===e?null:e,z(),S.querySelector(`[data-add-point-form] input`)?.focus({preventScroll:!0})},addPointClose(){w.addingPointTo=null,z()},tab(e){w.modalTab=e,z()},edit(e){w.editingId=e,z(),S.querySelector(`[data-edit-point-form] input`)?.focus()},cancelEdit(){w.editingId=null,z()},delPoint(e){B(()=>ae([e]),[`points`])},resolve(e,t){B(()=>me(e,{is_resolved:!t.dataset.resolved}),[`annotations`])},bulkStatus(e,t){let n=k(P(e));B(()=>Promise.all(n.map(e=>K(e.id,t.dataset.val))),[`items`,...A])},follow(t){B(()=>e(t,P(t).kind===`exercise`?`exercises`:`theory`),A)},async unfollow(e){await C(`Togliere questo argomento dai ripassi? Si eliminano anche i ripassi già fatti e i loro voti.`)&&B(()=>ie(e),A)},async del(e){await C(`Eliminare questo argomento con i suoi sotto-argomenti e i loro elenchi?`)&&B(()=>W(P(e)),[`items`,`annotations`,`points`,...A])},add(e,t){let n=t.closest(`li`);if(n.querySelector(`:scope > .inline-add`))return;let r=document.createElement(`form`);r.className=`row inline-add`,r.dataset.parent=e,r.dataset.subjectId=P(e).subject_id,r.innerHTML=`
        <input name="title" placeholder="Nuovo sotto-argomento" aria-label="Nuovo sotto-argomento" required />
        <select name="kind" aria-label="Tipo">${E(`topic`)}</select>
        <button type="submit">Aggiungi</button>
        <button type="button" class="ghost" data-cancel>Annulla</button>
      `,n.querySelector(`.node-row`).after(r),r.elements.title.focus()},cancel(e,t){t.closest(`form`).remove()}},X=(e=null)=>S.querySelectorAll(`details.sub-pdf[open]`).forEach(t=>{t!==e&&(t.open=!1)});S.addEventListener(`toggle`,e=>{e.target.matches?.(`details.sub-pdf`)&&e.target.open&&X(e.target)},!0),_.addEventListener(`click`,e=>{e.target.closest(`details.sub-pdf`)||X()}),S.onclick=e=>{if(e.target.matches(`[data-modal-backdrop]`)||e.target.closest(`[data-modal-close]`)){H(),z();return}if(e.target.closest(`#prog-close-add`)){w.showAddSubject=!1,z();return}let t=e.target.closest(`button`),n=t&&Object.keys(Ge).find(e=>e in t.dataset);n&&Ge[n](t.dataset[n],t)},S.onchange=e=>{let t=e.target,{pointKnown:n,status:r,pct:a}=t.dataset;if(n)B(()=>i(n,{is_known:t.checked}),[`points`]);else if(r)B(()=>K(r,t.value),[`items`,...A]);else if(a){let e=t.value.trim(),n=e===``?null:Math.min(100,Math.max(0,Math.round(Number(e))));B(()=>f(a,{completion_pct:n}),[`items`])}else if(t.name===`rating`){let e=t.closest(`[data-rev-complete]`),{days:n,why:r}=q(w.reviews.find(t=>t.id===e.dataset.revComplete),Number(t.value));e.querySelector(`[data-rev-next]`).textContent=`Prossimo ripasso tra ${n} g${r?` · ${r}`:``}`}};let Z=null,Q=null,$=()=>S.querySelectorAll(`.drop-before, .drop-after, .drop-inside`).forEach(e=>e.classList.remove(`drop-before`,`drop-after`,`drop-inside`)),Ke=(e,t)=>{let n=t.getBoundingClientRect(),r=(e.clientY-n.top)/n.height;return r<.3?`before`:r>.7?`after`:`inside`};S.ondragstart=e=>{let t=e.target.closest?.(`.node-row`),n=t?.closest(`[data-subject-card]`)?.dataset.subjectCard;t&&n&&w.editingSubjects.has(n)&&(Z=t.dataset.id,Q=n,e.dataTransfer.effectAllowed=`move`,e.dataTransfer.setData(`text/plain`,Z),t.classList.add(`dragging`))},S.ondragend=()=>{Z=null,Q=null,S.querySelectorAll(`.dragging`).forEach(e=>e.classList.remove(`dragging`)),$()};let qe=e=>{let t=e.target.closest?.(`.node-row`),n=t?.closest(`[data-subject-card]`)?.dataset.subjectCard;return t&&Z&&n===Q&&!Re(n,t.dataset.id,Z)?t:null};S.ondragover=e=>{let t=qe(e);t&&(e.preventDefault(),$(),t.classList.add(`drop-`+Ke(e,t)))},S.ondrop=e=>{let t=qe(e);if(!t)return;e.preventDefault();let n=Ke(e,t),r=Z,i=Q;Z=null,Q=null,$(),B(()=>ze(i,r,t.dataset.id,n),[`items`])};let Je=e=>{if(!S.isConnected){window.removeEventListener(`keydown`,Je);return}if(e.key!==`Escape`)return;let t=S.querySelector(`details.sub-pdf[open]`);if(t)t.open=!1,t.querySelector(`summary`)?.focus();else{if(w.modalItemId)H();else if(w.addingPointTo)w.addingPointTo=null;else return;z()}};window.addEventListener(`keydown`,Je);try{let e=await r();if(!e){b.textContent=`Prima crea l’anno accademico dalla Home.`;return}let t=await _e(e.id);if(w.semesterId=t.id,await M(),await Promise.all([j([`items`,`annotations`,`points`]),...[`selections`,`reviews`,`sessions`,`exams`,`files`,`notes`].map(e=>j([e]).catch(()=>null)),o().then(e=>{w.intervals=e}).catch(()=>null)]),b.textContent=`${t.name} · Anno accademico ${e.label}`,_.querySelector(`#prog-tools`).hidden=!1,z({preserveScroll:!1}),h){let e=S.querySelector(`#prog-card-${h}`);e&&(e.scrollIntoView({behavior:`smooth`,block:`start`}),e.classList.add(`prog-card-focus`),setTimeout(()=>e.classList.remove(`prog-card-focus`),1600))}}catch(e){b.textContent=`Errore: `+e.message}}export{Y as renderProgram};