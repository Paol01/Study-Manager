import{$ as e,B as t,Ct as n,Et as r,G as i,Gt as a,N as o,Ot as s,Pt as c,Rt as l,St as u,Tt as d,U as ee,V as te,Yt as ne,_t as re,at as ie,b as ae,cn as f,et as oe,f as se,ft as ce,gt as le,j as ue,kt as de,on as fe,rt as pe,u as me,w as he,wt as ge,y as _e,zt as ve}from"./index-DPqLTEfg.js";import{a as p,l as ye,n as m,o as h,r as be,s as g,t as _}from"./calculations-BiiBCiSM.js";import{d as xe,f as v}from"./daily-VoIvH0LI.js";import{i as Se,n as Ce,r as y,t as we}from"./points-DdxGfNYf.js";import{a as Te,c as Ee,i as De,l as Oe,n as ke,o as Ae,r as b,s as je,t as x}from"./reviews-Ca7tYJRx.js";import{t as S}from"./obsidian-apeYSwt8.js";import{t as C}from"./confirm-DoTiNOz6.js";function w(e){return _.map(t=>`<option value="${t.id}" ${t.id===e?`selected`:``}>${t.label}</option>`).join(``)}function T(e){return _.find(t=>t.id===e)?.label||``}function E(e){return m.map(t=>`<option value="${t.id}" ${t.id===e?`selected`:``}>${t.label}</option>`).join(``)}function D(e){return e.children?.length?e.children.flatMap(D):[e]}function O(e){let t=Math.max(0,Math.min(100,e??0)),n=g(t);return`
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
  `}var k=e=>`sm-open-${e}`;function Me(e){try{return new Set(JSON.parse(localStorage.getItem(k(e))||`[]`))}catch{return new Set}}function A(e,t){try{localStorage.setItem(k(e),JSON.stringify([...t]))}catch{}}function j(e){let t=e.find(e=>e.kind===`general`)||null;return{personalNote:t,extraNotes:e.filter(e=>e!==t)}}var M={deepen:`Da approfondire`,lesson:`Lezione`,general:`Nota`};function N(e){return e<0?`in ritardo di ${-e} g`:e===0?`oggi`:e===1?`domani`:`tra ${e} g`}function P(e,t){let n=t.index.pendingOf(e.id);if(n){let t=b(v(),n.due_date);return`<button type="button" class="sub-rev${t<0?` is-late`:t===0?` is-today`:``}" data-open-review="${e.id}" title="Ripasso ${N(t)}: apri">↻ ${t<0?`${-t} g fa`:N(t)}</button>`}let r=t.selectionByItem.get(e.id);if(r)return`<button type="button" class="sub-rev" data-open-review="${e.id}" title="${r.first_review_generated?`Nessun ripasso in programma`:`Il primo ripasso parte quando lo segni come «Studiato»`}">↻ ${r.first_review_generated?`fermo`:`in attesa`}</button>`;let i=t.suggestionByItem.get(e.id);return i?`<button type="button" class="sub-rev is-new" data-start-review="${e.id}" title="${f(`${i.reasons.join(`, `)}. Primo ripasso ${N(b(v(),i.due_date))}`)}">+ Ripasso</button>`:``}function F(e,t,n){let r=n.addingPointTo===e.id;return!t.length&&!r?``:`
    <ul class="sub-points">
      ${t.map(e=>`
        <li class="${e.is_known?`known`:``}">
          <label title="Spunta quando la sai">
            <input type="checkbox" data-point-known="${e.id}" ${e.is_known?`checked`:``} />
            <span>${f(e.text)}</span>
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
  `}var Ne=e=>/^https:\/\//i.test(String(e)),I=e=>(e||[]).filter(e=>Ne(e.url)||!e.url&&e.vault_path).map(e=>({...e,href:e.url||S(e.vault_path),external:!!e.url})),L=e=>e.external?` target="_blank" rel="noopener noreferrer"`:``;function R(e){return e.map(e=>`<li><a href="${f(e.href)}"${L(e)}>${f(e.title)}</a></li>`).join(``)}function z({icon:e,cls:t,what:n,n:r,links:i}){if(!i.length)return``;if(i.length===1){let r=i[0];return`<a class="sub-pdf-direct ${t}" href="${f(r.href)}"${L(r)} title="Apri ${n}: ${f(r.title)}" aria-label="Apri ${n} ${f(r.title)}">${e}</a>`}return`
    <details class="sub-pdf ${t}">
      <summary title="${i.length} link: ${n}" aria-label="${n} di ${f(r.title)} (${i.length})">${e}<small>${i.length}</small></summary>
      <ul class="sub-pdf-list">${i.map(e=>`<li><a href="${f(e.href)}"${L(e)}>${f(e.title)}</a></li>`).join(``)}</ul>
    </details>`}function B(e,t){let n=I(t);return z({icon:`📄`,cls:`is-pdf`,what:n.some(e=>e.external)?`il PDF`:`il PDF in Obsidian`,n:e,links:n})}function V(e,t){let n=new Set,r=[],i=(e,t)=>{t&&!n.has(t)&&(n.add(t),r.push({title:e,href:S(t)}))};i(Fe(e.obsidian_path),e.obsidian_path);for(let e of t||[])e.kind===`nota`&&i(e.title,e.vault_path);return z({icon:`◆`,cls:`is-obsidian`,what:`la nota in Obsidian`,n:e,links:r})}function Pe(e,t){return z({icon:`🗒`,cls:`is-cheatsheet`,what:`il cheatsheet in Obsidian`,n:e,links:(t||[]).filter(e=>e.kind===`cheatsheet`).map(e=>({title:e.title,href:S(e.vault_path)}))})}var Fe=e=>String(e||``).split(`/`).pop().replace(/\.(md|pdf)$/i,``),H=[{id:`teoria`,label:`Domande di teoria e quesiti`},{id:`esercizi`,label:`Esercizi`},{id:`esami`,label:`Esami`},{id:`guide`,label:`Formulari e guide`},{id:null,label:`Lezioni e altro`}];function U(e){if(!e.length)return``;let t=new Map;for(let n of e){let e=n.group_label||`Note`;t.has(e)||t.set(e,[]),t.get(e).push(n)}return`
    <section class="prog-study-notes">
      <h4>◆ Note di studio <span class="muted">(si aprono in Obsidian)</span></h4>
      ${[...t].map(([e,t])=>`
        <h5>${f(e)}</h5>
        <ul class="sub-pdf-list">${t.map(e=>`<li><a href="${f(S(e.vault_path))}">${f(e.title)}</a></li>`).join(``)}</ul>`).join(``)}
    </section>`}function W(e,t){if(e=I(e),t||=[],!e.length&&!t.length)return``;let n=new Set(H.map(e=>e.id).filter(Boolean)),r=H.map(t=>({...t,files:e.filter(e=>t.id?e.category===t.id:!n.has(e.category))})).filter(e=>e.files.length);return`
    <details class="prog-material">
      <summary>📄 Materiale d'esame <span class="muted">${e.length+t.length}</span></summary>
      <div class="prog-material-groups">
        ${r.map(e=>`
          <section>
            <h4>${f(e.label)}</h4>
            <ul class="sub-pdf-list">${R(e.files)}</ul>
          </section>`).join(``)}
      </div>
      ${U(t)}
    </details>`}function G(e,t,n=0){if(t.visible&&!t.visible.has(e.id))return``;let r=e.children.length>0,i=r?h(e):p(e),a=t.pointsByItem.get(e.id)||[],{personalNote:o,extraNotes:s}=j(t.annotationsByItem.get(e.id)||[]),c=a.length>0||!!o||s.length>0,l=!t.visible&&t.addingPointTo!==e.id&&!t.open.has(e.id),u=a.filter(e=>e.is_known).length,d=a.length?u?`${u}/${a.length}`:a.length:`+`;return`
    <li class="${l?`collapsed`:``}">
      <div class="node-row${n?` is-sub`:``}" ${t.isEditing?`draggable="true"`:``} data-id="${e.id}">
        ${t.isEditing?`<span class="grip" title="Trascina per spostare">⠿</span>`:``}
        ${r||c?`<button type="button" class="ghost toggle" data-toggle="${e.id}" aria-expanded="${!l}" aria-label="${l?`Apri`:`Chiudi`} ${f(e.title)}">▾</button>`:`<span class="toggle-spacer"></span>`}
        <button type="button" class="node-title" data-open-item="${e.id}">
          ${f(e.title)}${e.kind===`topic`?``:` <small>${f(T(e.kind))}</small>`}
          ${r?`<span class="node-summary">${f(e.children.map(e=>e.title).join(` · `))}</span>`:``}
        </button>
        <div class="sub-row-right">
          ${P(e,t)}
          ${V(e,t.notesByItem?.get(e.id))}
          ${B(e,t.filesByItem?.get(e.id))}
          ${Pe(e,t.notesByItem?.get(e.id))}
          ${t.isEditing?`<button type="button" class="sub-count${a.length?` has-points`:``}" data-add-point="${e.id}" title="${a.length?`${a.length} voci nell’elenco, ${u} già sapute. Aggiungine un’altra`:`Crea un elenco (es. le definizioni)`}" aria-label="Aggiungi voce all’elenco di ${f(e.title)}">☰ ${d}</button>`:a.length?`<span class="sub-count has-points" title="${a.length} voci nell’elenco, ${u} già sapute. Per aggiungerne usa Modifica">☰ ${d}</span>`:``}
          ${r?O(i):`${e.completion_pct==null?``:`<span class="sub-pct" title="Percentuale impostata a mano o dal voto di una sessione">${i}%</span>`}
                <select class="sub-status-select" data-status="${e.id}" style="--sc:${g(i)}" aria-label="Stato di ${f(e.title)}">${E(e.status)}</select>`}
          ${t.isEditing?`<button type="button" class="ghost sub-row-btn" data-add="${e.id}" title="Aggiungi sotto-argomento">+</button>
                 <button type="button" class="ghost sub-row-btn" data-del="${e.id}" title="Elimina">✕</button>`:``}
        </div>
      </div>
      <div class="sub-details">
        ${o?`<button type="button" class="sub-note" data-open-item="${e.id}" title="Modifica la nota">${f(o.content.trim())}</button>`:``}
        ${F(e,a,t)}
        ${s.map(e=>`<a class="sub-note${e.is_resolved?` done`:``}" href="#annotazioni" title="Apri le annotazioni"><span class="badge">${M[e.kind]}</span> ${f(e.content)}</a>`).join(``)}
      </div>
      ${r?`<ul class="tree">${e.children.map(e=>G(e,t,n+1)).join(``)}</ul>`:``}
    </li>`}function Ie({subject:e,roots:t,showAddRoot:n,ctx:r}){let i=t.map(e=>G(e,r)).join(``);return`
    ${W(r.materialBySubject?.get(e.id),r.studyNotesBySubject?.get(e.id))}
    ${n||r.isEditing?`<form class="prog-inline-add-box prog-add-root" data-parent="" data-subject-id="${e.id}">
            <input name="title" placeholder="Nuovo argomento (es. Limiti)" aria-label="Nuovo argomento" required />
            <select name="kind" aria-label="Tipo">${w(`topic`)}</select>
            <button type="submit">Aggiungi</button>
          </form>`:``}
    ${i.trim()?`<ul class="tree root">${i}</ul>`:`<p class="muted prog-empty">${t.length?`Nessun argomento con questo filtro.`:`Nessun argomento. Premi <strong>+ Argomento</strong> per aggiungere il primo.`}</p>`}
  `}function K(e,t,n){return`
    <div class="sub-list-box">
      <span class="sub-field-lbl">Elenco (definizioni, proprietà, funzioni…)</span>
      ${t.length?`<ul class="sub-checklist">
              ${t.map(e=>n===e.id?`<li class="sub-check-item">
                        <form class="row sub-inline-edit-form" data-edit-point-form="${e.id}">
                          <input type="text" name="text" value="${f(e.text)}" required aria-label="Modifica voce" />
                          <button type="submit" class="day-mini-btn">Salva</button>
                          <button type="button" class="ghost day-mini-btn" data-cancel-edit>Annulla</button>
                        </form>
                      </li>`:`<li class="sub-check-item${e.is_known?` known`:``}">
                        <label title="Spunta quando la sai">
                          <input type="checkbox" data-point-known="${e.id}" ${e.is_known?`checked`:``} />
                          <span>${f(e.text)}</span>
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
      <textarea id="sub-personal-note-input" name="content" rows="3" placeholder="Scrivi qui le tue note per questo argomento…">${f(t?.content||``)}</textarea>
      <div class="row"><button type="submit">Salva nota</button></div>
    </form>
    ${n.length?`<div class="sub-list-box">
            <span class="sub-field-lbl">Annotazioni collegate</span>
            <ul class="sub-checklist">
              ${n.map(e=>`
                <li class="sub-check-item${e.is_resolved?` known`:``}">
                  <span class="sub-extra-text"><span class="badge">${M[e.kind]}</span> ${f(e.content)}</span>
                  ${e.kind===`deepen`?`<button type="button" class="ghost day-mini-btn" data-resolve="${e.id}" data-resolved="${e.is_resolved?`1`:``}">${e.is_resolved?`Risolto ✓`:`Risolvi`}</button>`:``}
                </li>`).join(``)}
            </ul>
            <a href="#annotazioni" class="home-ov-link">Modificale nelle Annotazioni ›</a>
          </div>`:``}
  `}function Le(e,t){let n=t.index.pendingOf(e.id),r=t.selectionByItem.get(e.id),{memory:i,recall:a,startDate:o,canStart:s}=t.reviewOf(e),c=t.index.reviewsOf(e.id).map(e=>e.rating).filter(e=>e!=null),l=n?b(v(),n.due_date):null,u=[n&&`Prossimo ripasso ${N(l)}`,i&&`memoria stimata ${i.pct}%`,c.length?`voti: ${c.slice(-5).join(`, `)}`:`mai ripassato`].filter(Boolean);return`
    <p class="muted sub-rev-facts">${f(u.join(` · `))}</p>
    ${y(a,e.id)}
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
  `}function Re(e,t,n){let r=e.children.length>0,i=m.find(t=>t.id===e.status)?.pct??0;return`
    <form id="sub-rename-form" class="row" data-rename="${e.id}">
      <input type="text" name="title" value="${f(e.title)}" placeholder="Titolo argomento" aria-label="Titolo" required />
      <select name="kind" aria-label="Tipo">${w(e.kind)}</select>
      <button type="submit">Salva</button>
    </form>

    ${r?`<div class="sub-list-box">
            <span class="sub-field-lbl">Segna tutti i sotto-argomenti come (ora ${n}%)</span>
            <div class="sub-quick-pills">
              ${m.map(t=>`<button type="button" class="ghost sub-qpill" data-bulk-status="${e.id}" data-val="${t.id}" style="--qc:${g(t.pct)}">${f(t.label)}</button>`).join(``)}
            </div>
          </div>`:`<div class="sub-status-grid">
            <label class="sub-field-col">
              <span class="sub-field-lbl">Stato</span>
              <select data-status="${e.id}" aria-label="Stato">${E(e.status)}</select>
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
        <select name="kind" aria-label="Tipo">${w(`topic`)}</select>
        <button type="submit" class="ghost">+ Aggiungi</button>
      </form>
    </div>

    <div class="sub-danger-row">
      <button type="button" class="ghost sub-danger-btn" data-del="${e.id}">Elimina argomento</button>
    </div>
  `}var ze=[{id:`notes`,label:`Elenco e note`},{id:`review`,label:`Ripasso`},{id:`settings`,label:`Modifica e stato`}];function Be({node:e,subject:t,modalTab:n,editingId:r,ctx:i}){if(!e||!t)return``;let a=e.children.length?h(e):p(e),{personalNote:o,extraNotes:s}=j(i.annotationsByItem.get(e.id)||[]),c=n===`review`?Le(e,i):n===`settings`?Re(e,t,a):K(e,i.pointsByItem.get(e.id)||[],r)+q(e,o,s);return`
    <div class="sub-modal-backdrop" data-modal-backdrop>
      <div class="sub-modal card" role="dialog" aria-modal="true" aria-labelledby="sub-modal-title" tabindex="-1" style="--subj:${f(t.color)};border-color:${f(t.color)}">
        <div class="sub-modal-head">
          <div class="sub-modal-title-wrap">
            <h2 id="sub-modal-title">${f(e.title)}</h2>
            <span class="badge">${f(T(e.kind))}</span>
            <span class="badge" style="border-color:${f(t.color)}">${f(t.name)}</span>
          </div>
          <div class="sub-modal-head-right">
            ${O(a)}
            <button type="button" class="ghost sub-row-btn" data-modal-close aria-label="Chiudi">✕</button>
          </div>
        </div>
        <div class="sub-tabs">
          ${ze.map(e=>`<button type="button" class="ghost sub-tab${n===e.id?` active`:``}" data-tab="${e.id}" aria-pressed="${n===e.id}">${e.label}</button>`).join(``)}
        </div>
        ${i.error?`<p class="tt-err" role="alert">${f(i.error)}</p>`:``}
        <div class="sub-modal-body stack">${c}</div>
      </div>
    </div>
  `}var Ve=[`#4f8cff`,`#e0a0dc`,`#f4c6aa`,`#7fd6a0`,`#f2d35c`,`#ff7b7b`,`#5fd0d0`,`#a98bff`],J=`sm-prog-collapsed`,He=[{id:`all`,label:`Tutto`},{id:`todo`,label:`Da finire`},{id:`review`,label:`Da ripassare`},{id:`suggest`,label:`Da mettere nei ripassi`}];function Ue(){try{return new Set(JSON.parse(localStorage.getItem(J)||`[]`))}catch{return new Set}}function Y(e){try{localStorage.setItem(J,JSON.stringify([...e]))}catch{}}async function X(m,h=null){m.innerHTML=`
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
  `;let _=m.querySelector(`.prog-page`),y=_.querySelector(`#prog-status`),x=_.querySelector(`#prog-body`),S={semesterId:null,focusSubjectId:h,showAddSubject:!1,manageSubjects:!1,collapsedSubjects:Ue(),openNodesBySubject:new Map,editingSubjects:new Set,addingRootSubjects:new Set,filter:`all`,search:``,addingPointTo:null,modalSubjectId:null,modalItemId:null,modalTab:`notes`,editingId:null,error:``,subjects:[],items:[],selections:[],reviews:[],sessions:[],exams:[],annotations:[],points:[],files:[],notes:[],intervals:{low:1,mid:3,high:7},rootsBySubject:new Map,byIdBySubject:new Map};h&&S.collapsedSubjects.has(h)&&(S.collapsedSubjects.delete(h),Y(S.collapsedSubjects));let T=e=>(S.openNodesBySubject.has(e)||S.openNodesBySubject.set(e,Me(e)),S.openNodesBySubject.get(e)),E=(e,t)=>A(e,T(e).add(t)),O=e=>[...S.byIdBySubject.get(e).values()].filter(e=>e.children.length),k=e=>O(e).every(t=>T(e).has(t.id)),j=()=>S.subjects.map(e=>e.id),M={items:()=>re(j()),annotations:()=>ce(j()),points:()=>ge(j()),files:()=>u(j()),notes:()=>n(j()),selections:d,reviews:r,sessions:s,exams:le},N=[`selections`,`reviews`];async function P(e){await Promise.all(e.map(async e=>{S[e]=await M[e]()})),e.includes(`items`)&&Ne()}async function F(){let e=await de(S.semesterId);if(S.focusSubjectId&&!e.some(e=>e.id===S.focusSubjectId)){let t=await ie(S.focusSubjectId).catch(()=>null);t&&(e=[...e,t])}S.subjects=e}function Ne(){S.rootsBySubject=new Map,S.byIdBySubject=new Map;for(let e of S.subjects){let t=be(S.items.filter(t=>t.subject_id===e.id)),n=new Map,r=e=>e.forEach(e=>{n.set(e.id,e),r(e.children)});r(t),S.rootsBySubject.set(e.id,t),S.byIdBySubject.set(e.id,n)}S.modalItemId&&!I(S.modalItemId)&&K()}let I=e=>{for(let t of S.byIdBySubject.values())if(t.has(e))return t.get(e);return null};function L(){let e=v(),t=ke(S),n=Ee(S.reviews,e),r=je(Oe({items:S.items,selections:S.selections,exams:S.exams,eligible:me,index:t,today:e}),n,e),i=new Map;for(let e of S.annotations)e.program_item_id&&(i.has(e.program_item_id)||i.set(e.program_item_id,[]),i.get(e.program_item_id).push(e));let a=new Map(r.map(e=>[e.item.id,e])),o=we(S.points),s=new Map,c=new Map;for(let e of S.files){let t=e.program_item_id?s:c,n=e.program_item_id||e.subject_id;t.has(n)||t.set(n,[]),t.get(n).push(e)}let l=new Map,u=new Map;for(let e of S.notes){let t=e.program_item_id?l:u,n=e.program_item_id||e.subject_id;t.has(n)||t.set(n,[]),t.get(n).push(e)}return{filesByItem:s,materialBySubject:c,notesByItem:l,studyNotesBySubject:u,today:e,index:t,load:n,suggestionByItem:a,annotationsByItem:i,pointsByItem:o,examDates:Te(S.exams,e),selectionByItem:new Map(S.selections.map(e=>[e.program_item_id,e])),isDue:n=>{let r=t.pendingOf(n);return!!r&&r.due_date<=e},reviewOf:n=>({memory:De(n,t,e),recall:Ce(n.id,S.items,o),startDate:a.get(n.id)?.due_date||xe(e,S.intervals.low),canStart:t.inSession(n.id)||D(n).every(e=>me.has(e.status))})}}let R=null;function z(e){let t=S.search.trim().toLowerCase();if(S.filter===`all`&&!t)return null;let n=e=>S.filter===`todo`?!e.children.length&&p(e)<100:S.filter===`review`?R.isDue(e.id):S.filter!==`suggest`||R.suggestionByItem.has(e.id),r=e=>!t||e.title.toLowerCase().includes(t)||(R.pointsByItem.get(e.id)||[]).some(e=>e.text.toLowerCase().includes(t))||(R.filesByItem.get(e.id)||[]).some(e=>e.title.toLowerCase().includes(t))||(R.notesByItem.get(e.id)||[]).some(e=>e.title.toLowerCase().includes(t)),i=new Set,a=(e,o,s)=>{let c=n(e)||o&&S.filter!==`todo`,l=r(e)||s&&!!t,u=e.children.map(e=>a(e,c,l)).some(Boolean),d=c&&l||u;return d&&i.add(e.id),d};return e.forEach(e=>a(e,!1,!1)),i}function B(){let e=S.subjects.flatMap(e=>S.rootsBySubject.get(e.id).flatMap(D)),t=S.subjects.map(e=>ye(S.rootsBySubject.get(e.id))).filter(e=>e!=null),n=t.length?Math.round(t.reduce((e,t)=>e+t,0)/t.length):0,r=S.items.map(e=>e.id),i={todo:e.filter(e=>p(e)<100).length,review:r.filter(R.isDue).length,suggest:R.suggestionByItem.size},a=S.points.filter(e=>I(e.item_id)),o=_.querySelector(`#prog-stats`);o.hidden=!S.subjects.length,o.innerHTML=`
      <span><strong>${n}%</strong> avanzamento medio</span>
      <span><strong>${e.length-i.todo}/${e.length}</strong> argomenti completati</span>
      <span><strong class="${i.review?`home-warn`:``}">${i.review}</strong> da ripassare</span>
      <span><strong>${a.filter(e=>e.is_known).length}/${a.length}</strong> voci che sai già</span>
    `,_.querySelector(`#prog-filters`).innerHTML=He.map(e=>`<button type="button" class="td-chip${e.id===S.filter?` active`:``}" data-filter="${e.id}" aria-pressed="${e.id===S.filter}">${e.label}${e.id===`all`?``:` <b>${i[e.id]}</b>`}</button>`).join(``);let s=_.querySelector(`#prog-manage-toggle`);s.textContent=S.manageSubjects?`Fine`:`Gestisci`,s.classList.toggle(`active`,S.manageSubjects),_.querySelector(`#prog-add-toggle`).classList.toggle(`active`,S.showAddSubject);let c=_.querySelector(`#prog-toggle-all`);c.hidden=!S.subjects.length,c.textContent=V()?`Comprimi tutto`:`Espandi tutto`}let V=()=>S.subjects.every(e=>!S.collapsedSubjects.has(e.id));function Pe(){return`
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
    `}function Fe(e){let t=S.rootsBySubject.get(e.id)||[],n=z(t),r=!!n||!S.collapsedSubjects.has(e.id),i=S.editingSubjects.has(e.id),a=S.addingRootSubjects.has(e.id),o=ye(t),s=[...S.byIdBySubject.get(e.id).keys()].filter(R.isDue).length,c=R.examDates.get(e.id),l=c?b(R.today,c):null,u=[e.cfu&&`${e.cfu} CFU`,c&&(l===0?`esame oggi`:l===1?`esame domani`:`esame tra ${l} g`)].filter(Boolean);return`
      <article
        class="card prog-card${r?` is-open`:``}${i?` is-editing`:``}"
        id="prog-card-${e.id}"
        data-subject-card="${e.id}"
        style="--subj:${f(e.color)}; border-color: color-mix(in srgb, ${f(e.color)} 55%, var(--border))"
      >
        <div class="prog-card-head">
          <div class="prog-card-head-top">
            <button type="button" class="prog-card-toggle" data-subj-toggle="${e.id}" aria-expanded="${r}">
              <span class="prog-chevron" aria-hidden="true">▾</span>
              <span class="dot" style="background:${f(e.color)}"></span>
              <span class="prog-card-title">${f(e.name)}</span>
            </button>
            <span class="pct" style="color:${o==null?`var(--muted)`:g(o)}">${o==null?`—`:o+`%`}</span>
          </div>
          <div class="prog-card-sub">
            <span class="muted">${f(u.join(` · `))}</span>
            ${s?`<a href="#ripassi" class="badge badge-late">${s} da ripassare</a>`:``}
            <div class="prog-card-actions">
              ${/^https?:\/\//i.test(e.drive_url||``)?`<a href="${f(e.drive_url)}" class="prog-drive-link" target="_blank" rel="noopener noreferrer">Drive</a>`:``}
              ${r&&!n&&O(e.id).length?`<button type="button" class="ghost sub-top-btn" data-subj-groups="${e.id}" title="Apri o chiudi tutte le lezioni">${k(e.id)?`Comprimi`:`Espandi`}</button>`:``}
              <button type="button" class="ghost sub-top-btn${a?` active`:``}" data-subj-add-root="${e.id}">+ Argomento</button>
              <button type="button" class="ghost sub-top-btn${i?` active`:``}" data-subj-edit="${e.id}" title="Riordina, aggiungi ed elimina">${i?`Fine`:`Modifica`}</button>
              ${S.manageSubjects?`<button type="button" class="ghost sub-row-btn sub-danger-btn" data-del-subject="${e.id}" aria-label="Elimina materia" title="Elimina materia">✕</button>`:``}
            </div>
          </div>
          <div class="bar"><span style="width:${o??0}%; background:${g(o??0)}"></span></div>
        </div>
        ${r?`<div class="prog-card-body">${Ie({subject:e,roots:t,showAddRoot:a,ctx:{...R,visible:n,isEditing:i,open:T(e.id),addingPointTo:S.addingPointTo}})}</div>`:``}
      </article>
    `}let H=null;function U({preserveScroll:e=!0}={}){if(!x.isConnected)return;let t=window.scrollY,n=x.querySelector(`.sub-modal`),r=n?.scrollTop||0,i=x.querySelector(`#sub-personal-note-input`),a=i&&i.value!==i.defaultValue?{item:i.form.dataset.noteItem,text:i.value}:null;R=L(),B();let o=S.subjects.find(e=>e.id===S.modalSubjectId);if(x.innerHTML=`
      ${S.showAddSubject?Pe():``}
      ${S.error?`<p class="tt-err" role="alert">${f(S.error)}</p>`:``}
      ${S.subjects.length?`<div class="prog-grid">${S.subjects.map(Fe).join(``)}</div>`:`<section class="card"><p class="muted">Nessuna materia. Premi <strong>+ Materia</strong> in alto per aggiungere la prima.</p></section>`}
      ${Be({node:S.modalItemId?I(S.modalItemId):null,subject:o,modalTab:S.modalTab,editingId:S.editingId,ctx:{...R,error:S.error}})}
    `,a&&a.item===S.modalItemId){let e=x.querySelector(`#sub-personal-note-input`);e&&(e.value=a.text)}let s=x.querySelector(`.sub-modal`);s&&(s.scrollTop=r),e&&window.scrollTo(0,t),s&&!n?(H=S.modalItemId,s.focus({preventScroll:!0})):!s&&n&&H&&(x.querySelector(`[data-open-item="${H}"]`)?.focus({preventScroll:!0}),H=null)}let W=async(e,t)=>{S.error=``;try{await e(),await P(t)}catch(e){S.error=`Errore: `+e.message}return U(),!S.error};function G(e,t){S.modalSubjectId=I(e)?.subject_id||null,S.modalItemId=e,S.modalTab=t,S.editingId=null,S.error=``,U()}function K(){S.modalItemId=null,S.modalSubjectId=null,S.editingId=null}let q=(e,t)=>t?S.byIdBySubject.get(e)?.get(t)?.children||[]:S.rootsBySubject.get(e)||[],Le=(e,t,n)=>{let r=S.byIdBySubject.get(e);if(!r)return!1;for(let e=r.get(t);e;e=r.get(e.parent_id))if(e.id===n)return!0;return!1};async function Re(e,t,n,r){let i=S.byIdBySubject.get(e),o=i?.get(t),s=i?.get(n);if(!o||!s)return;let c=r===`inside`?n:s.parent_id??null;c&&E(e,c);let l=q(e,c).filter(e=>e.id!==t),u=l.length;r!==`inside`&&(u=l.findIndex(e=>e.id===n)+ +(r===`after`)),l.splice(u,0,o),await Promise.all(l.map((e,n)=>e.id===t?a(e.id,{parent_id:c,position:n}):e.position===n?null:a(e.id,{position:n})))}async function ze(e){await t(e.id)}async function J(e){await i(e),S.collapsedSubjects.delete(e),S.editingSubjects.delete(e),S.addingRootSubjects.delete(e),Y(S.collapsedSubjects),await F()}async function X(e,t){await a(e,{status:t,completion_pct:null}),await c(e,t,S.intervals.low).catch(()=>null)}let We=(e,t)=>Ae({review:e,rating:t,index:R.index,load:R.load,examDate:R.examDates.get(e.program_items?.subject_id),intervals:S.intervals,today:R.today}),Ge=(e,t)=>{let n=R.selectionByItem.get(e)?.review_type||(I(e).kind===`exercise`?`exercises`:`theory`);return W(()=>l([{program_item_id:e,review_type:n,due_date:t}]),N)};_.querySelector(`#prog-search`).oninput=e=>{S.search=e.target.value,U()},_.querySelector(`#prog-filters`).onclick=e=>{let t=e.target.closest(`[data-filter]`);t&&(S.filter=t.dataset.filter,U())},_.querySelector(`#prog-add-toggle`).onclick=()=>{S.showAddSubject=!S.showAddSubject,U(),S.showAddSubject&&x.querySelector(`#subject-form input[name="name"]`)?.focus()},_.querySelector(`#prog-manage-toggle`).onclick=()=>{S.manageSubjects=!S.manageSubjects,U()},_.querySelector(`#prog-toggle-all`).onclick=()=>{V()?S.subjects.forEach(e=>S.collapsedSubjects.add(e.id)):S.collapsedSubjects.clear(),Y(S.collapsedSubjects),U()};async function Ke(e,t,n){let r=Se(t);r.length&&await W(()=>ae(e,r),[`points`])&&x.querySelector(n)?.focus({preventScroll:!0})}x.onsubmit=e=>{e.preventDefault();let t=e.target,n=t.querySelector(`[type="submit"]`),r=()=>{n&&(n.disabled=!0)};if(t.id===`subject-form`)return r(),W(async()=>{let e=await he(S.semesterId,{name:t.name.value.trim(),color:t.color.value,cfu:t.cfu.value?Number(t.cfu.value):null,drive_url:t.drive_url.value.trim()||null});e?.id&&(S.collapsedSubjects.delete(e.id),Y(S.collapsedSubjects)),S.showAddSubject=!1,await F()},[`items`]);if(t.id===`sub-personal-note-form`){let{noteItem:e,noteId:n}=t.dataset,i=t.elements.content.value.trim();return r(),W(async()=>{i?n?await ve(n,{content:i}):await se({note_date:v(),subject_id:I(e).subject_id,program_item_id:e,kind:`general`,content:i}):n&&await o(n),t.elements.content.defaultValue=t.elements.content.value},[`annotations`])}if(t.dataset.addPointForm)return r(),Ke(t.dataset.addPointForm,t.elements.text.value,`[data-add-point-form] input`);if(t.id===`sub-points-form`)return r(),Ke(t.dataset.item,t.elements.text.value,`#sub-points-form textarea`);if(t.dataset.editPointForm){let e=t.elements.text.value.trim();return e?W(async()=>{await ne(t.dataset.editPointForm,{text:e}),S.editingId=null},[`points`]):void 0}if(t.dataset.revComplete){let e=S.reviews.find(e=>e.id===t.dataset.revComplete),n=Number(t.elements.rating.value);return r(),W(()=>ue(e,{rating:n,notes:t.elements.notes.value.trim()||null,nextDate:We(e,n).date}),N)}if(t.dataset.revStart)return r(),Ge(t.dataset.revStart,t.elements.due_date.value);if(t.id===`sub-rename-form`){let e=t.elements.title.value.trim();return e?W(()=>a(t.dataset.rename,{title:e,kind:t.elements.kind.value}),[`items`]):void 0}if(t.dataset.parent!==void 0){let e=t.dataset.parent||null,n=t.dataset.subjectId,i=t.elements.title.value.trim();return i?(r(),e&&E(n,e),W(()=>_e(n,e,i,t.elements.kind.value,q(n,e).length),[`items`]).then(()=>{let t=e?`.sub-modal [data-parent="${e}"] input`:`[data-subject-card="${n}"] .prog-add-root input`;x.querySelector(t)?.focus({preventScroll:!0})})):void 0}};let qe={subjToggle(e){S.collapsedSubjects.delete(e)||S.collapsedSubjects.add(e),Y(S.collapsedSubjects),U()},subjGroups(e){let t=T(e);k(e)?t.clear():O(e).forEach(e=>t.add(e.id)),A(e,t),U()},subjAddRoot(e){let t=S.collapsedSubjects.delete(e);t&&Y(S.collapsedSubjects),(t||!S.addingRootSubjects.delete(e))&&S.addingRootSubjects.add(e),U(),x.querySelector(`[data-subject-card="${e}"] .prog-add-root input`)?.focus()},subjEdit(e){let t=S.collapsedSubjects.delete(e);t&&Y(S.collapsedSubjects),(t||!S.editingSubjects.delete(e))&&S.editingSubjects.add(e),U()},async delSubject(e){await C(`Eliminare la materia? Verranno eliminati anche argomenti, elenchi e dati collegati.`)&&W(()=>J(e),[`items`,`annotations`,`points`,`exams`,`sessions`,...N])},toggle(e,t){let n=t.closest(`[data-subject-card]`).dataset.subjectCard,r=T(n),i=t.closest(`li`).classList.toggle(`collapsed`);t.setAttribute(`aria-expanded`,String(!i));let a=I(e)?.title||``;t.setAttribute(`aria-label`,`${i?`Apri`:`Chiudi`} ${a}`),i?r.delete(e):r.add(e),A(n,r);let o=x.querySelector(`[data-subj-groups="${n}"]`);o&&(o.textContent=k(n)?`Comprimi`:`Espandi`)},openItem(e){G(e,`notes`)},openReview(e){G(e,`review`)},startReview(e,t){t.disabled=!0,Ge(e,R.suggestionByItem.get(e).due_date)},addPoint(e){S.addingPointTo=S.addingPointTo===e?null:e,U(),x.querySelector(`[data-add-point-form] input`)?.focus({preventScroll:!0})},addPointClose(){S.addingPointTo=null,U()},tab(e){S.modalTab=e,U()},edit(e){S.editingId=e,U(),x.querySelector(`[data-edit-point-form] input`)?.focus()},cancelEdit(){S.editingId=null,U()},delPoint(e){W(()=>te([e]),[`points`])},resolve(e,t){W(()=>ve(e,{is_resolved:!t.dataset.resolved}),[`annotations`])},bulkStatus(e,t){let n=D(I(e));W(()=>Promise.all(n.map(e=>X(e.id,t.dataset.val))),[`items`,...N])},follow(e){W(()=>fe(e,I(e).kind===`exercise`?`exercises`:`theory`),N)},async unfollow(e){await C(`Togliere questo argomento dai ripassi? Si eliminano anche i ripassi già fatti e i loro voti.`)&&W(()=>ee(e),N)},async del(e){await C(`Eliminare questo argomento con i suoi sotto-argomenti e i loro elenchi?`)&&W(()=>ze(I(e)),[`items`,`annotations`,`points`,...N])},add(e,t){let n=t.closest(`li`);if(n.querySelector(`:scope > .inline-add`))return;let r=document.createElement(`form`);r.className=`row inline-add`,r.dataset.parent=e,r.dataset.subjectId=I(e).subject_id,r.innerHTML=`
        <input name="title" placeholder="Nuovo sotto-argomento" aria-label="Nuovo sotto-argomento" required />
        <select name="kind" aria-label="Tipo">${w(`topic`)}</select>
        <button type="submit">Aggiungi</button>
        <button type="button" class="ghost" data-cancel>Annulla</button>
      `,n.querySelector(`.node-row`).after(r),r.elements.title.focus()},cancel(e,t){t.closest(`form`).remove()}},Je=(e=null)=>x.querySelectorAll(`details.sub-pdf[open]`).forEach(t=>{t!==e&&(t.open=!1)});x.addEventListener(`toggle`,e=>{e.target.matches?.(`details.sub-pdf`)&&e.target.open&&Je(e.target)},!0),_.addEventListener(`click`,e=>{e.target.closest(`details.sub-pdf`)||Je()}),x.onclick=e=>{if(e.target.matches(`[data-modal-backdrop]`)||e.target.closest(`[data-modal-close]`)){K(),U();return}if(e.target.closest(`#prog-close-add`)){S.showAddSubject=!1,U();return}let t=e.target.closest(`button`),n=t&&Object.keys(qe).find(e=>e in t.dataset);n&&qe[n](t.dataset[n],t)},x.onchange=e=>{let t=e.target,{pointKnown:n,status:r,pct:i}=t.dataset;if(n)W(()=>ne(n,{is_known:t.checked}),[`points`]);else if(r)W(()=>X(r,t.value),[`items`,...N]);else if(i){let e=t.value.trim(),n=e===``?null:Math.min(100,Math.max(0,Math.round(Number(e))));W(()=>a(i,{completion_pct:n}),[`items`])}else if(t.name===`rating`){let e=t.closest(`[data-rev-complete]`),{days:n,why:r}=We(S.reviews.find(t=>t.id===e.dataset.revComplete),Number(t.value));e.querySelector(`[data-rev-next]`).textContent=`Prossimo ripasso tra ${n} g${r?` · ${r}`:``}`}};let Z=null,Q=null,$=()=>x.querySelectorAll(`.drop-before, .drop-after, .drop-inside`).forEach(e=>e.classList.remove(`drop-before`,`drop-after`,`drop-inside`)),Ye=(e,t)=>{let n=t.getBoundingClientRect(),r=(e.clientY-n.top)/n.height;return r<.3?`before`:r>.7?`after`:`inside`};x.ondragstart=e=>{let t=e.target.closest?.(`.node-row`),n=t?.closest(`[data-subject-card]`)?.dataset.subjectCard;t&&n&&S.editingSubjects.has(n)&&(Z=t.dataset.id,Q=n,e.dataTransfer.effectAllowed=`move`,e.dataTransfer.setData(`text/plain`,Z),t.classList.add(`dragging`))},x.ondragend=()=>{Z=null,Q=null,x.querySelectorAll(`.dragging`).forEach(e=>e.classList.remove(`dragging`)),$()};let Xe=e=>{let t=e.target.closest?.(`.node-row`),n=t?.closest(`[data-subject-card]`)?.dataset.subjectCard;return t&&Z&&n===Q&&!Le(n,t.dataset.id,Z)?t:null};x.ondragover=e=>{let t=Xe(e);t&&(e.preventDefault(),$(),t.classList.add(`drop-`+Ye(e,t)))},x.ondrop=e=>{let t=Xe(e);if(!t)return;e.preventDefault();let n=Ye(e,t),r=Z,i=Q;Z=null,Q=null,$(),W(()=>Re(i,r,t.dataset.id,n),[`items`])};let Ze=e=>{if(!x.isConnected){window.removeEventListener(`keydown`,Ze);return}if(e.key!==`Escape`)return;let t=x.querySelector(`details.sub-pdf[open]`);if(t)t.open=!1,t.querySelector(`summary`)?.focus();else{if(S.modalItemId)K();else if(S.addingPointTo)S.addingPointTo=null;else return;U()}};window.addEventListener(`keydown`,Ze);try{let t=await e();if(!t){y.textContent=`Prima crea l’anno accademico dalla Home.`;return}let n=await oe(t.id);if(S.semesterId=n.id,await F(),await Promise.all([P([`items`,`annotations`,`points`]),...[`selections`,`reviews`,`sessions`,`exams`,`files`,`notes`].map(e=>P([e]).catch(()=>null)),pe().then(e=>{S.intervals=e}).catch(()=>null)]),y.textContent=`${n.name} · Anno accademico ${t.label}`,_.querySelector(`#prog-tools`).hidden=!1,U({preserveScroll:!1}),h){let e=x.querySelector(`#prog-card-${h}`);e&&(e.scrollIntoView({behavior:`smooth`,block:`start`}),e.classList.add(`prog-card-focus`),setTimeout(()=>e.classList.remove(`prog-card-focus`),1600))}}catch(e){y.textContent=`Errore: `+e.message}}export{X as renderProgram};