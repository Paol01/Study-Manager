import{Ct as e,N as t,Nt as n,O as r,R as i,St as a,U as o,V as s,X as c,at as l,ct as u,d,et as ee,ft as te,gt as f,h as ne,ht as re,it as ie,j as ae,k as oe,lt as se,ot as ce,r as le,t as p,tt as ue,u as de,x as fe,y as pe,z as me}from"./database-CCw-XWzw.js";import{a as m,i as h,n as g,o as _,r as he,s as v,t as y}from"./calculations-Bfpc_gBe.js";import{d as b,u as ge}from"./daily-DmHzClZ5.js";import{t as x}from"./index-bNWKfuO2.js";import{i as _e,n as ve,r as S,t as ye}from"./points-CxcbuIBl.js";import{c as be,i as xe,l as Se,n as Ce,o as we,r as C,s as Te,t as w,u as Ee}from"./reviews-DQqRIbch.js";import{t as T}from"./confirm-CrQZpuSF.js";function E(e){return y.map(t=>`<option value="${t.id}" ${t.id===e?`selected`:``}>${t.label}</option>`).join(``)}function D(e){return y.find(t=>t.id===e)?.label||``}function O(e){return g.map(t=>`<option value="${t.id}" ${t.id===e?`selected`:``}>${t.label}</option>`).join(``)}function k(e){return e.children?.length?e.children.flatMap(k):[e]}function A(e){let t=Math.max(0,Math.min(100,e??0)),n=_(t);return`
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
  `}var j=e=>`sm-collapsed-${e}`;function De(e){try{return new Set(JSON.parse(localStorage.getItem(j(e))||`[]`))}catch{return new Set}}function Oe(e,t){try{localStorage.setItem(j(e),JSON.stringify([...t]))}catch{}}function M(e){let t=e.find(e=>e.kind===`general`)||null;return{personalNote:t,extraNotes:e.filter(e=>e!==t)}}var N={deepen:`Da approfondire`,lesson:`Lezione`,general:`Nota`};function P(e){return e<0?`in ritardo di ${-e} g`:e===0?`oggi`:e===1?`domani`:`tra ${e} g`}function F(e,t){let n=t.index.pendingOf(e.id);if(n){let t=C(b(),n.due_date);return`<button type="button" class="sub-rev${t<0?` is-late`:t===0?` is-today`:``}" data-open-review="${e.id}" title="Ripasso ${P(t)}: apri">↻ ${t<0?`${-t} g fa`:P(t)}</button>`}let r=t.selectionByItem.get(e.id);if(r)return`<button type="button" class="sub-rev" data-open-review="${e.id}" title="${r.first_review_generated?`Nessun ripasso in programma`:`Il primo ripasso parte quando lo segni come «Studiato»`}">↻ ${r.first_review_generated?`fermo`:`in attesa`}</button>`;let i=t.suggestionByItem.get(e.id);return i?`<button type="button" class="sub-rev is-new" data-start-review="${e.id}" title="${x(`${i.reasons.join(`, `)}. Primo ripasso ${P(C(b(),i.due_date))}`)}">+ Ripasso</button>`:``}function I(e,t,n){let r=n.addingPointTo===e.id;return!t.length&&!r?``:`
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
  `}function L(e,t,n=0){if(t.visible&&!t.visible.has(e.id))return``;let r=e.children.length>0,i=r?m(e):h(e),a=t.pointsByItem.get(e.id)||[],{personalNote:o,extraNotes:s}=M(t.annotationsByItem.get(e.id)||[]),c=a.length>0||!!o||s.length>0,l=!t.visible&&t.addingPointTo!==e.id&&t.collapsed.has(e.id),u=a.filter(e=>e.is_known).length,d=a.length?u?`${u}/${a.length}`:a.length:`+`;return`
    <li class="${l?`collapsed`:``}">
      <div class="node-row${n?` is-sub`:``}" ${t.isEditing?`draggable="true"`:``} data-id="${e.id}">
        ${t.isEditing?`<span class="grip" title="Trascina per spostare">⠿</span>`:``}
        ${r||c?`<button type="button" class="ghost toggle" data-toggle="${e.id}" aria-label="Apri o chiudi">▾</button>`:`<span class="toggle-spacer"></span>`}
        <button type="button" class="node-title" data-open-item="${e.id}">
          ${x(e.title)}${e.kind===`topic`?``:` <small>${x(D(e.kind))}</small>`}
        </button>
        <div class="sub-row-right">
          ${F(e,t)}
          <button type="button" class="sub-count${a.length?` has-points`:``}" data-add-point="${e.id}" title="${a.length?`${a.length} voci nell’elenco, ${u} già sapute. Aggiungine un’altra`:`Crea un elenco (es. le definizioni)`}" aria-label="Aggiungi voce all’elenco di ${x(e.title)}">☰ ${d}</button>
          ${r?A(i):`${e.completion_pct==null?``:`<span class="sub-pct" title="Percentuale impostata a mano">${i}%</span>`}
                <select class="sub-status-select" data-status="${e.id}" style="--sc:${_(i)}" aria-label="Stato di ${x(e.title)}">${O(e.status)}</select>`}
          ${t.isEditing?`<button type="button" class="ghost sub-row-btn" data-add="${e.id}" title="Aggiungi sotto-argomento">+</button>
                 <button type="button" class="ghost sub-row-btn" data-del="${e.id}" title="Elimina">✕</button>`:``}
        </div>
      </div>
      <div class="sub-details">
        ${o?`<button type="button" class="sub-note" data-open-item="${e.id}" title="Modifica la nota">${x(o.content.trim())}</button>`:``}
        ${I(e,a,t)}
        ${s.map(e=>`<a class="sub-note${e.is_resolved?` done`:``}" href="#annotazioni" title="Apri le annotazioni"><span class="badge">${N[e.kind]}</span> ${x(e.content)}</a>`).join(``)}
      </div>
      ${r?`<ul class="tree">${e.children.map(e=>L(e,t,n+1)).join(``)}</ul>`:``}
    </li>`}function ke({subject:e,roots:t,showAddRoot:n,ctx:r}){let i=t.map(e=>L(e,r)).join(``);return`
    ${n||r.isEditing?`<form class="prog-inline-add-box prog-add-root" data-parent="" data-subject-id="${e.id}">
            <input name="title" placeholder="Nuovo argomento (es. Limiti)" aria-label="Nuovo argomento" required />
            <select name="kind" aria-label="Tipo">${E(`topic`)}</select>
            <button type="submit">Aggiungi</button>
          </form>`:``}
    ${i.trim()?`<ul class="tree root">${i}</ul>`:`<p class="muted prog-empty">${t.length?`Nessun argomento con questo filtro.`:`Nessun argomento. Premi <strong>+ Argomento</strong> per aggiungere il primo.`}</p>`}
  `}function R(e,t,n){return`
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
  `}function z(e,t,n){return`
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
                  <span class="sub-extra-text"><span class="badge">${N[e.kind]}</span> ${x(e.content)}</span>
                  ${e.kind===`deepen`?`<button type="button" class="ghost day-mini-btn" data-resolve="${e.id}" data-resolved="${e.is_resolved?`1`:``}">${e.is_resolved?`Risolto ✓`:`Risolvi`}</button>`:``}
                </li>`).join(``)}
            </ul>
            <a href="#annotazioni" class="home-ov-link">Modificale nelle Annotazioni ›</a>
          </div>`:``}
  `}function B(e,t){let n=t.index.pendingOf(e.id),r=t.selectionByItem.get(e.id),{memory:i,recall:a,startDate:o,canStart:s}=t.reviewOf(e),c=t.index.reviewsOf(e.id).map(e=>e.rating).filter(e=>e!=null),l=n?C(b(),n.due_date):null,u=[n&&`Prossimo ripasso ${P(l)}`,i&&`memoria stimata ${i.pct}%`,c.length?`voti: ${c.slice(-5).join(`, `)}`:`mai ripassato`].filter(Boolean);return`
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
  `}function V(e,t,n){let r=e.children.length>0,i=g.find(t=>t.id===e.status)?.pct??0;return`
    <form id="sub-rename-form" class="row" data-rename="${e.id}">
      <input type="text" name="title" value="${x(e.title)}" placeholder="Titolo argomento" aria-label="Titolo" required />
      <select name="kind" aria-label="Tipo">${E(e.kind)}</select>
      <button type="submit">Salva</button>
    </form>

    ${r?`<div class="sub-list-box">
            <span class="sub-field-lbl">Segna tutti i sotto-argomenti come (ora ${n}%)</span>
            <div class="sub-quick-pills">
              ${g.map(t=>`<button type="button" class="ghost sub-qpill" data-bulk-status="${e.id}" data-val="${t.id}" style="--qc:${_(t.pct)}">${x(t.label)}</button>`).join(``)}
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
        <input name="title" placeholder="Titolo del sotto-argomento" required />
        <select name="kind" aria-label="Tipo">${E(`topic`)}</select>
        <button type="submit" class="ghost">+ Aggiungi</button>
      </form>
    </div>

    <div class="sub-danger-row">
      <button type="button" class="ghost sub-danger-btn" data-del="${e.id}">Elimina argomento</button>
    </div>
  `}var H=[{id:`notes`,label:`Elenco e note`},{id:`review`,label:`Ripasso`},{id:`settings`,label:`Modifica e stato`}];function Ae({node:e,subject:t,modalTab:n,editingId:r,ctx:i}){if(!e||!t)return``;let a=e.children.length?m(e):h(e),{personalNote:o,extraNotes:s}=M(i.annotationsByItem.get(e.id)||[]),c=n===`review`?B(e,i):n===`settings`?V(e,t,a):R(e,i.pointsByItem.get(e.id)||[],r)+z(e,o,s);return`
    <div class="sub-modal-backdrop" data-modal-backdrop>
      <div class="sub-modal card" role="dialog" aria-modal="true" aria-labelledby="sub-modal-title" style="--subj:${x(t.color)};border-color:${x(t.color)}">
        <div class="sub-modal-head">
          <div class="sub-modal-title-wrap">
            <h2 id="sub-modal-title">${x(e.title)}</h2>
            <span class="badge">${x(D(e.kind))}</span>
            <span class="badge" style="border-color:${x(t.color)}">${x(t.name)}</span>
          </div>
          <div class="sub-modal-head-right">
            ${A(a)}
            <button type="button" class="ghost sub-row-btn" data-modal-close aria-label="Chiudi">✕</button>
          </div>
        </div>
        <div class="sub-tabs">
          ${H.map(e=>`<button type="button" class="ghost sub-tab${n===e.id?` active`:``}" data-tab="${e.id}" aria-pressed="${n===e.id}">${e.label}</button>`).join(``)}
        </div>
        ${i.error?`<p class="tt-err" role="alert">${x(i.error)}</p>`:``}
        <div class="sub-modal-body stack">${c}</div>
      </div>
    </div>
  `}var je=[`#4f8cff`,`#e0a0dc`,`#f4c6aa`,`#7fd6a0`,`#f2d35c`,`#ff7b7b`,`#5fd0d0`,`#a98bff`],U=`sm-prog-collapsed`,Me=[{id:`all`,label:`Tutto`},{id:`todo`,label:`Da finire`},{id:`review`,label:`Da ripassare`},{id:`suggest`,label:`Da mettere nei ripassi`}];function Ne(){try{return new Set(JSON.parse(localStorage.getItem(U)||`[]`))}catch{return new Set}}function W(e){try{localStorage.setItem(U,JSON.stringify([...e]))}catch{}}async function G(m,g=null){m.innerHTML=`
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
  `;let y=m.querySelector(`.prog-page`),S=y.querySelector(`#prog-status`),w=y.querySelector(`#prog-body`),D={semesterId:null,focusSubjectId:g,showAddSubject:!1,manageSubjects:!1,collapsedSubjects:Ne(),collapsedNodesBySubject:new Map,editingSubjects:new Set,addingRootSubjects:new Set,filter:`all`,search:``,addingPointTo:null,modalSubjectId:null,modalItemId:null,modalTab:`notes`,editingId:null,error:``,subjects:[],items:[],selections:[],reviews:[],sessions:[],exams:[],annotations:[],points:[],intervals:{low:1,mid:3,high:7},rootsBySubject:new Map,byIdBySubject:new Map};g&&D.collapsedSubjects.has(g)&&(D.collapsedSubjects.delete(g),W(D.collapsedSubjects));let O=e=>(D.collapsedNodesBySubject.has(e)||D.collapsedNodesBySubject.set(e,De(e)),D.collapsedNodesBySubject.get(e)),A=()=>D.subjects.map(e=>e.id),j={items:()=>ue(A()),annotations:()=>c(A()),points:ie,selections:l,reviews:ce,sessions:u,exams:ee},M=[`selections`,`reviews`];async function N(e){await Promise.all(e.map(async e=>{D[e]=await j[e]()})),e.includes(`items`)&&F()}async function P(){let e=await se(D.semesterId);if(D.focusSubjectId&&!e.some(e=>e.id===D.focusSubjectId)){let t=await o(D.focusSubjectId).catch(()=>null);t&&(e=[...e,t])}D.subjects=e}function F(){D.rootsBySubject=new Map,D.byIdBySubject=new Map;for(let e of D.subjects){let t=he(D.items.filter(t=>t.subject_id===e.id)),n=new Map,r=e=>e.forEach(e=>{n.set(e.id,e),r(e.children)});r(t),D.rootsBySubject.set(e.id,t),D.byIdBySubject.set(e.id,n)}D.modalItemId&&!I(D.modalItemId)&&J()}let I=e=>{for(let t of D.byIdBySubject.values())if(t.has(e))return t.get(e);return null};function L(){let e=b(),t=Ce(D),n=Se(D.reviews,e),r=be(Ee({items:D.items,selections:D.selections,exams:D.exams,eligible:p,index:t,today:e}),n,e),i=new Map;for(let e of D.annotations)e.program_item_id&&(i.has(e.program_item_id)||i.set(e.program_item_id,[]),i.get(e.program_item_id).push(e));let a=new Map(r.map(e=>[e.item.id,e])),o=ye(D.points);return{today:e,index:t,load:n,suggestionByItem:a,annotationsByItem:i,pointsByItem:o,examDates:we(D.exams,e),selectionByItem:new Map(D.selections.map(e=>[e.program_item_id,e])),isDue:n=>{let r=t.pendingOf(n);return!!r&&r.due_date<=e},reviewOf:n=>({memory:xe(n,t,e),recall:ve(n.id,D.items,o),startDate:a.get(n.id)?.due_date||ge(e,D.intervals.low),canStart:t.inSession(n.id)||k(n).every(e=>p.has(e.status))})}}let R=null;function z(e){let t=D.search.trim().toLowerCase();if(D.filter===`all`&&!t)return null;let n=e=>D.filter===`todo`?!e.children.length&&h(e)<100:D.filter===`review`?R.isDue(e.id):D.filter!==`suggest`||R.suggestionByItem.has(e.id),r=e=>!t||e.title.toLowerCase().includes(t)||(R.pointsByItem.get(e.id)||[]).some(e=>e.text.toLowerCase().includes(t)),i=new Set,a=(e,o,s)=>{let c=n(e)||o&&D.filter!==`todo`,l=r(e)||s&&!!t,u=e.children.map(e=>a(e,c,l)).some(Boolean),d=c&&l||u;return d&&i.add(e.id),d};return e.forEach(e=>a(e,!1,!1)),i}function B(){let e=D.subjects.flatMap(e=>D.rootsBySubject.get(e.id).flatMap(k)),t=D.subjects.map(e=>v(D.rootsBySubject.get(e.id))).filter(e=>e!=null),n=t.length?Math.round(t.reduce((e,t)=>e+t,0)/t.length):0,r=D.items.map(e=>e.id),i={todo:e.filter(e=>h(e)<100).length,review:r.filter(R.isDue).length,suggest:R.suggestionByItem.size},a=D.points.filter(e=>I(e.item_id)),o=y.querySelector(`#prog-stats`);o.hidden=!D.subjects.length,o.innerHTML=`
      <span><strong>${n}%</strong> avanzamento medio</span>
      <span><strong>${e.length-i.todo}/${e.length}</strong> argomenti completati</span>
      <span><strong class="${i.review?`home-warn`:``}">${i.review}</strong> da ripassare</span>
      <span><strong>${a.filter(e=>e.is_known).length}/${a.length}</strong> voci che sai già</span>
    `,y.querySelector(`#prog-filters`).innerHTML=Me.map(e=>`<button type="button" class="td-chip${e.id===D.filter?` active`:``}" data-filter="${e.id}" aria-pressed="${e.id===D.filter}">${e.label}${e.id===`all`?``:` <b>${i[e.id]}</b>`}</button>`).join(``);let s=y.querySelector(`#prog-manage-toggle`);s.textContent=D.manageSubjects?`Fine`:`Gestisci`,s.classList.toggle(`active`,D.manageSubjects),y.querySelector(`#prog-add-toggle`).classList.toggle(`active`,D.showAddSubject);let c=y.querySelector(`#prog-toggle-all`);c.hidden=!D.subjects.length,c.textContent=V()?`Comprimi tutto`:`Espandi tutto`}let V=()=>D.subjects.every(e=>!D.collapsedSubjects.has(e.id));function H(){return`
      <section class="card sub-add-card prog-new-subj-card">
        <div class="sub-add-head">
          <h2>Nuova materia</h2>
          <button type="button" class="ghost day-mini-btn" id="prog-close-add">Chiudi</button>
        </div>
        <form id="subject-form" class="stack">
          <input name="name" placeholder="Nome (es. Analisi Matematica 1)" required />
          <div class="row">
            <input name="cfu" type="number" step="0.5" min="0" placeholder="CFU" />
            <input name="drive_url" type="url" placeholder="Link cartella Drive (facoltativo)" />
          </div>
          <div class="row swatches">
            ${je.map((e,t)=>`
              <label class="swatch" style="background:${e}">
                <input type="radio" name="color" value="${e}" ${t===0?`checked`:``} />
              </label>`).join(``)}
          </div>
          <button type="submit">Aggiungi materia</button>
        </form>
      </section>
    `}function U(e){let t=D.rootsBySubject.get(e.id)||[],n=z(t),r=!!n||!D.collapsedSubjects.has(e.id),i=D.editingSubjects.has(e.id),a=D.addingRootSubjects.has(e.id),o=v(t),s=[...D.byIdBySubject.get(e.id).keys()].filter(R.isDue).length,c=R.examDates.get(e.id),l=c?C(R.today,c):null,u=[e.cfu&&`${e.cfu} CFU`,c&&(l===0?`esame oggi`:l===1?`esame domani`:`esame tra ${l} g`)].filter(Boolean);return`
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
            <span class="pct" style="color:${o==null?`var(--muted)`:_(o)}">${o==null?`—`:o+`%`}</span>
          </div>
          <div class="prog-card-sub">
            <span class="muted">${x(u.join(` · `))}</span>
            ${s?`<a href="#ripassi" class="badge badge-late">${s} da ripassare</a>`:``}
            <div class="prog-card-actions">
              ${e.drive_url?`<a href="${x(e.drive_url)}" class="prog-drive-link" target="_blank" rel="noopener">Drive</a>`:``}
              <button type="button" class="ghost sub-top-btn${a?` active`:``}" data-subj-add-root="${e.id}">+ Argomento</button>
              <button type="button" class="ghost sub-top-btn${i?` active`:``}" data-subj-edit="${e.id}" title="Riordina, aggiungi ed elimina">${i?`Fine`:`Modifica`}</button>
              ${D.manageSubjects?`<button type="button" class="ghost sub-row-btn sub-danger-btn" data-del-subject="${e.id}" aria-label="Elimina materia" title="Elimina materia">✕</button>`:``}
            </div>
          </div>
          <div class="bar"><span style="width:${o??0}%; background:${_(o??0)}"></span></div>
        </div>
        ${r?`<div class="prog-card-body">${ke({subject:e,roots:t,showAddRoot:a,ctx:{...R,visible:n,isEditing:i,collapsed:O(e.id),addingPointTo:D.addingPointTo}})}</div>`:``}
      </article>
    `}function G({preserveScroll:e=!0}={}){if(!w.isConnected)return;let t=window.scrollY,n=w.querySelector(`.sub-modal`)?.scrollTop||0,r=w.querySelector(`#sub-personal-note-input`),i=r&&r.value!==r.defaultValue?{item:r.form.dataset.noteItem,text:r.value}:null;R=L(),B();let a=D.subjects.find(e=>e.id===D.modalSubjectId);if(w.innerHTML=`
      ${D.showAddSubject?H():``}
      ${D.error?`<p class="tt-err" role="alert">${x(D.error)}</p>`:``}
      ${D.subjects.length?`<div class="prog-grid">${D.subjects.map(U).join(``)}</div>`:`<section class="card"><p class="muted">Nessuna materia. Premi <strong>+ Materia</strong> in alto per aggiungere la prima.</p></section>`}
      ${Ae({node:D.modalItemId?I(D.modalItemId):null,subject:a,modalTab:D.modalTab,editingId:D.editingId,ctx:{...R,error:D.error}})}
    `,i&&i.item===D.modalItemId){let e=w.querySelector(`#sub-personal-note-input`);e&&(e.value=i.text)}let o=w.querySelector(`.sub-modal`);o&&(o.scrollTop=n),e&&window.scrollTo(0,t)}let K=async(e,t)=>{D.error=``;try{await e(),await N(t)}catch(e){D.error=`Errore: `+e.message}return G(),!D.error};function q(e,t){D.modalSubjectId=I(e)?.subject_id||null,D.modalItemId=e,D.modalTab=t,D.editingId=null,D.error=``,G()}function J(){D.modalItemId=null,D.modalSubjectId=null,D.editingId=null}let Y=(e,t)=>t?D.byIdBySubject.get(e)?.get(t)?.children||[]:D.rootsBySubject.get(e)||[],Pe=(e,t,n)=>{let r=D.byIdBySubject.get(e);if(!r)return!1;for(let e=r.get(t);e;e=r.get(e.parent_id))if(e.id===n)return!0;return!1};async function Fe(e,t,n,r){let i=D.byIdBySubject.get(e),o=i?.get(t),s=i?.get(n);if(!o||!s)return;let c=r===`inside`?n:s.parent_id??null,l=Y(e,c).filter(e=>e.id!==t),u=l.length;r!==`inside`&&(u=l.findIndex(e=>e.id===n)+ +(r===`after`)),l.splice(u,0,o),await Promise.all(l.map((e,n)=>e.id===t?a(e.id,{parent_id:c,position:n}):e.position===n?null:a(e.id,{position:n})))}async function Ie(e){await r(e.id)}async function Le(e){await t(e),D.collapsedSubjects.delete(e),D.editingSubjects.delete(e),D.addingRootSubjects.delete(e),W(D.collapsedSubjects),await P()}async function Re(e,t){await a(e,{status:t,completion_pct:null}),await te(e,t,D.intervals.low).catch(()=>null)}let ze=(e,t)=>Te({review:e,rating:t,index:R.index,load:R.load,examDate:R.examDates.get(e.program_items?.subject_id),intervals:D.intervals,today:R.today}),Be=(e,t)=>{let n=R.selectionByItem.get(e)?.review_type||(I(e).kind===`exercise`?`exercises`:`theory`);return K(()=>re([{program_item_id:e,review_type:n,due_date:t}]),M)};y.querySelector(`#prog-search`).oninput=e=>{D.search=e.target.value,G()},y.querySelector(`#prog-filters`).onclick=e=>{let t=e.target.closest(`[data-filter]`);t&&(D.filter=t.dataset.filter,G())},y.querySelector(`#prog-add-toggle`).onclick=()=>{D.showAddSubject=!D.showAddSubject,G(),D.showAddSubject&&w.querySelector(`#subject-form input[name="name"]`)?.focus()},y.querySelector(`#prog-manage-toggle`).onclick=()=>{D.manageSubjects=!D.manageSubjects,G()},y.querySelector(`#prog-toggle-all`).onclick=()=>{V()?D.subjects.forEach(e=>D.collapsedSubjects.add(e.id)):D.collapsedSubjects.clear(),W(D.collapsedSubjects),G()};async function Ve(e,t,n){let r=_e(t);r.length&&await K(()=>d(e,r),[`points`])&&w.querySelector(n)?.focus({preventScroll:!0})}w.onsubmit=t=>{t.preventDefault();let n=t.target,r=n.querySelector(`[type="submit"]`),i=()=>{r&&(r.disabled=!0)};if(n.id===`subject-form`)return i(),K(async()=>{let e=await ne(D.semesterId,{name:n.name.value.trim(),color:n.color.value,cfu:n.cfu.value?Number(n.cfu.value):null,drive_url:n.drive_url.value.trim()||null});e?.id&&(D.collapsedSubjects.delete(e.id),W(D.collapsedSubjects)),D.showAddSubject=!1,await P()},[`items`]);if(n.id===`sub-personal-note-form`){let{noteItem:e,noteId:t}=n.dataset,r=n.elements.content.value.trim();return i(),K(async()=>{r?t?await f(t,{content:r}):await le({note_date:b(),subject_id:I(e).subject_id,program_item_id:e,kind:`general`,content:r}):t&&await fe(t),n.elements.content.defaultValue=n.elements.content.value},[`annotations`])}if(n.dataset.addPointForm)return i(),Ve(n.dataset.addPointForm,n.elements.text.value,`[data-add-point-form] input`);if(n.id===`sub-points-form`)return i(),Ve(n.dataset.item,n.elements.text.value,`#sub-points-form textarea`);if(n.dataset.editPointForm){let t=n.elements.text.value.trim();return t?K(async()=>{await e(n.dataset.editPointForm,{text:t}),D.editingId=null},[`points`]):void 0}if(n.dataset.revComplete){let e=D.reviews.find(e=>e.id===n.dataset.revComplete),t=Number(n.elements.rating.value);return i(),K(()=>pe(e,{rating:t,notes:n.elements.notes.value.trim()||null,nextDate:ze(e,t).date}),M)}if(n.dataset.revStart)return i(),Be(n.dataset.revStart,n.elements.due_date.value);if(n.id===`sub-rename-form`){let e=n.elements.title.value.trim();return e?K(()=>a(n.dataset.rename,{title:e,kind:n.elements.kind.value}),[`items`]):void 0}if(n.dataset.parent!==void 0){let e=n.dataset.parent||null,t=n.dataset.subjectId,r=n.elements.title.value.trim();return r?(i(),K(()=>de(t,e,r,n.elements.kind.value,Y(t,e).length),[`items`]).then(()=>{let n=e?`.sub-modal [data-parent="${e}"] input`:`[data-subject-card="${t}"] .prog-add-root input`;w.querySelector(n)?.focus({preventScroll:!0})})):void 0}};let He={subjToggle(e){D.collapsedSubjects.delete(e)||D.collapsedSubjects.add(e),W(D.collapsedSubjects),G()},subjAddRoot(e){let t=D.collapsedSubjects.delete(e);t&&W(D.collapsedSubjects),(t||!D.addingRootSubjects.delete(e))&&D.addingRootSubjects.add(e),G(),w.querySelector(`[data-subject-card="${e}"] .prog-add-root input`)?.focus()},subjEdit(e){let t=D.collapsedSubjects.delete(e);t&&W(D.collapsedSubjects),(t||!D.editingSubjects.delete(e))&&D.editingSubjects.add(e),G()},async delSubject(e){await T(`Eliminare la materia? Verranno eliminati anche argomenti, elenchi e dati collegati.`)&&K(()=>Le(e),[`items`,`annotations`,`points`,`exams`,`sessions`,...M])},toggle(e,t){let n=t.closest(`[data-subject-card]`).dataset.subjectCard,r=O(n);t.closest(`li`).classList.toggle(`collapsed`)?r.add(e):r.delete(e),Oe(n,r)},openItem(e){q(e,`notes`)},openReview(e){q(e,`review`)},startReview(e,t){t.disabled=!0,Be(e,R.suggestionByItem.get(e).due_date)},addPoint(e){D.addingPointTo=D.addingPointTo===e?null:e,G(),w.querySelector(`[data-add-point-form] input`)?.focus({preventScroll:!0})},addPointClose(){D.addingPointTo=null,G()},tab(e){D.modalTab=e,G()},edit(e){D.editingId=e,G(),w.querySelector(`[data-edit-point-form] input`)?.focus()},cancelEdit(){D.editingId=null,G()},delPoint(e){K(()=>oe([e]),[`points`])},resolve(e,t){K(()=>f(e,{is_resolved:!t.dataset.resolved}),[`annotations`])},bulkStatus(e,t){let n=k(I(e));K(()=>Promise.all(n.map(e=>Re(e.id,t.dataset.val))),[`items`,...M])},follow(e){K(()=>n(e,I(e).kind===`exercise`?`exercises`:`theory`),M)},async unfollow(e){await T(`Togliere questo argomento dai ripassi? Si eliminano anche i ripassi già fatti e i loro voti.`)&&K(()=>ae(e),M)},async del(e){await T(`Eliminare questo argomento con i suoi sotto-argomenti e i loro elenchi?`)&&K(()=>Ie(I(e)),[`items`,`annotations`,`points`,...M])},add(e,t){let n=t.closest(`li`);if(n.querySelector(`:scope > .inline-add`))return;let r=document.createElement(`form`);r.className=`row inline-add`,r.dataset.parent=e,r.dataset.subjectId=I(e).subject_id,r.innerHTML=`
        <input name="title" placeholder="Nuovo sotto-argomento" required />
        <select name="kind" aria-label="Tipo">${E(`topic`)}</select>
        <button type="submit">Aggiungi</button>
        <button type="button" class="ghost" data-cancel>Annulla</button>
      `,n.querySelector(`.node-row`).after(r),r.elements.title.focus()},cancel(e,t){t.closest(`form`).remove()}};w.onclick=e=>{if(e.target.matches(`[data-modal-backdrop]`)||e.target.closest(`[data-modal-close]`)){J(),G();return}if(e.target.closest(`#prog-close-add`)){D.showAddSubject=!1,G();return}let t=e.target.closest(`button`),n=t&&Object.keys(He).find(e=>e in t.dataset);n&&He[n](t.dataset[n],t)},w.onchange=t=>{let n=t.target,{pointKnown:r,status:i,pct:o}=n.dataset;if(r)K(()=>e(r,{is_known:n.checked}),[`points`]);else if(i)K(()=>Re(i,n.value),[`items`,...M]);else if(o){let e=n.value.trim(),t=e===``?null:Math.min(100,Math.max(0,Math.round(Number(e))));K(()=>a(o,{completion_pct:t}),[`items`])}else if(n.name===`rating`){let e=n.closest(`[data-rev-complete]`),{days:t,why:r}=ze(D.reviews.find(t=>t.id===e.dataset.revComplete),Number(n.value));e.querySelector(`[data-rev-next]`).textContent=`Prossimo ripasso tra ${t} g${r?` · ${r}`:``}`}};let X=null,Z=null,Q=()=>w.querySelectorAll(`.drop-before, .drop-after, .drop-inside`).forEach(e=>e.classList.remove(`drop-before`,`drop-after`,`drop-inside`)),Ue=(e,t)=>{let n=t.getBoundingClientRect(),r=(e.clientY-n.top)/n.height;return r<.3?`before`:r>.7?`after`:`inside`};w.ondragstart=e=>{let t=e.target.closest?.(`.node-row`),n=t?.closest(`[data-subject-card]`)?.dataset.subjectCard;t&&n&&D.editingSubjects.has(n)&&(X=t.dataset.id,Z=n,e.dataTransfer.effectAllowed=`move`,e.dataTransfer.setData(`text/plain`,X),t.classList.add(`dragging`))},w.ondragend=()=>{X=null,Z=null,w.querySelectorAll(`.dragging`).forEach(e=>e.classList.remove(`dragging`)),Q()};let We=e=>{let t=e.target.closest?.(`.node-row`),n=t?.closest(`[data-subject-card]`)?.dataset.subjectCard;return t&&X&&n===Z&&!Pe(n,t.dataset.id,X)?t:null};w.ondragover=e=>{let t=We(e);t&&(e.preventDefault(),Q(),t.classList.add(`drop-`+Ue(e,t)))},w.ondrop=e=>{let t=We(e);if(!t)return;e.preventDefault();let n=Ue(e,t),r=X,i=Z;X=null,Z=null,Q(),K(()=>Fe(i,r,t.dataset.id,n),[`items`])};let $=e=>{if(!w.isConnected)window.removeEventListener(`keydown`,$);else if(e.key===`Escape`){if(D.modalItemId)J();else if(D.addingPointTo)D.addingPointTo=null;else return;G()}};window.addEventListener(`keydown`,$);try{let e=await i();if(!e){S.textContent=`Prima crea l’anno accademico dalla Home.`;return}let t=await me(e.id);if(D.semesterId=t.id,await P(),await Promise.all([N([`items`,`annotations`,`points`]),...[`selections`,`reviews`,`sessions`,`exams`].map(e=>N([e]).catch(()=>null)),s().then(e=>{D.intervals=e}).catch(()=>null)]),S.textContent=`${t.name} · Anno accademico ${e.label}`,y.querySelector(`#prog-tools`).hidden=!1,G({preserveScroll:!1}),g){let e=w.querySelector(`#prog-card-${g}`);e&&(e.scrollIntoView({behavior:`smooth`,block:`start`}),e.classList.add(`prog-card-focus`),setTimeout(()=>e.classList.remove(`prog-card-focus`),1600))}}catch(e){S.textContent=`Errore: `+e.message}}export{G as renderProgram};