import{C as e,Ct as t,Dn as n,Fn as r,Gt as i,H as a,In as o,Nn as s,Pn as c,V as l,Wt as u,at as d,nt as f,rt as p,ut as m,w as h,xt as g,yt as ee,zn as _}from"./index-CjGw1f1h.js";import{n as v,t as y}from"./options-Cmg9cXCq.js";import{o as b,r as x}from"./calculations-BiiBCiSM.js";import{i as S,r as C,t as w}from"./exams-CYA1liGG.js";import{t as te}from"./confirm-B8yMesck.js";var T={high:{label:`Alta`,rank:0},medium:{label:`Media`,rank:1},low:{label:`Bassa`,rank:2}},E=[{id:`late`,label:`In ritardo`},{id:`today`,label:`Oggi`},{id:`week`,label:`Prossimi 7 giorni`},{id:`later`,label:`Più avanti`},{id:`none`,label:`Senza scadenza`}],D=7,O=14;function k(e,t){if(!e)return`none`;let r=n(t,e);return r<0?`late`:r===0?`today`:r<=7?`week`:`later`}function A(e,t=80){let n=String(e||``).split(`
`).map(e=>e.replace(/^[\s•-]+/,``).trim()).find(Boolean);return n?n.length>t?n.slice(0,t-1).trimEnd()+`…`:n:``}function j({tasks:e,reviews:t,sessions:n,exams:r},i){let a=s(i,D),o=s(i,O),c=e.filter(e=>!e.is_done).map(e=>({type:`task`,date:e.due_date,title:e.title,subject:e.subjects,priority:e.priority,task:e}));for(let e of t)e.status!==`pending`||e.due_date>a||c.push({type:`review`,date:e.due_date,title:e.program_items?.title||`Argomento`,subject:e.program_items?.subjects,href:`#ripassi`});for(let e of n){if(e.status!==`planned`||!e.planned_date||e.planned_date>a)continue;let t=(e.session_items||[]).map(e=>e.program_items?.title).filter(Boolean);c.push({type:`session`,date:e.planned_date,title:t.join(`, `)||A(e.notes)||`Sessione di studio`,subject:e.subjects,detail:e.planned_start?`ore ${e.planned_start.slice(0,5)}`:``,href:`#sessioni`})}for(let e of r){let t={type:`exam`,subject:e.subjects,href:`#esami`};for(let n of w(e,i))c.push({...t,date:n.exam_date,title:`Registra l’esito: ${e.title}`});if(e.status!==`passed`)for(let n of C(e,i))n.exam_date>o||c.push({...t,date:n.exam_date,title:e.title,detail:n.exam_time?`ore ${n.exam_time.slice(0,5)}`:``})}return c}var M=e=>T[e.priority]?.rank??T.medium.rank;function N(e){return(t,n)=>{let r=(t.date||`9999`).localeCompare(n.date||`9999`);return t.date&&n.date&&t.date<e&&n.date<e?M(t)-M(n)||r:r||M(t)-M(n)}}function P({subjects:e,items:t,tasks:n,annotations:r,sessions:i,exams:a},c){let l=n.filter(e=>!e.is_done),u=new Set(l.map(e=>e.program_item_id).filter(Boolean)),d=new Set(l.map(e=>e.title)),f=S(a,c),p=s(c,-30);return e.map(e=>{let n=x(t.filter(t=>t.subject_id===e.id)).map(e=>({node:e,pct:b(e)})),a=n.filter(e=>e.pct<100),s=(e,{node:t},n)=>({title:`${e} ${t.title}`,reason:n,itemId:t.id}),c=[...a.filter(e=>e.pct>0).map(e=>s(`Finire`,e,`fatto al ${e.pct}%`)),...n.filter(e=>e.pct===100&&e.node.status===`to_consolidate`).map(e=>s(`Consolidare`,e,`segnato come da consolidare`)),...a.filter(e=>e.pct===0).slice(0,1).map(e=>s(`Iniziare`,e,`prossimo nel programma`))].filter(e=>!u.has(e.itemId)),l=[...r.filter(t=>t.subject_id===e.id&&t.kind===`deepen`&&!t.is_resolved).map(e=>({text:A(e.content),reason:`dalle annotazioni`,itemId:e.program_item_id})),...i.filter(t=>t.subject_id===e.id&&t.difficulties&&o(t.started_at||t.created_at)>=p).map(e=>({text:A(e.difficulties),reason:`difficoltà in una sessione`,itemId:null}))].filter(e=>e.text).map(e=>({title:`Chiarire: ${e.text}`,reason:e.reason,itemId:e.itemId}));return{subject:e,suggestions:[...c.slice(0,2),...l,...c.slice(2)].filter(e=>!d.has(e.title)),total:n.length,missing:a.length,examDate:f.get(e.id)||null}}).filter(e=>e.suggestions.length).sort((e,t)=>(e.examDate||`9999`).localeCompare(t.examDate||`9999`))}var F=`sm-todos-view`,I=3,L={review:`Ripasso`,session:`Sessione`,exam:`Esame`};function R(){return{title:``,subject_id:``,program_item_id:``,priority:`medium`,due_date:``,estimated_hours:``}}function ne(){try{let e=JSON.parse(localStorage.getItem(F))||{};return{groupBy:e.groupBy===`subject`?`subject`:`when`,showOthers:e.showOthers!==!1}}catch{return{groupBy:`when`,showOthers:!0}}}function z({groupBy:e,showOthers:t}){localStorage.setItem(F,JSON.stringify({groupBy:e,showOthers:t}))}function B(e){let[,t,n]=e.split(`-`).map(Number);return`${n} ${r[t-1].slice(0,3).toLowerCase()}`}function V(e){return e<0?`In ritardo di ${-e} g`:e===0?`Oggi`:e===1?`Domani`:`Tra ${e} g`}function H(e){return`${Number(e.toFixed(1)).toLocaleString(`it-IT`)} h`}function U(e){return[...e.task_subitems||[]].sort((e,t)=>e.position-t.position)}function W(e){return e.reduce((e,t)=>e+Number(t.task?.estimated_hours||0),0)}async function G(e){e.innerHTML=`
    <main class="td-page">
      <div class="bento-grid">
        <section class="card bento-hero">
          <div class="bento-hero-inner">
            <div class="bento-hero-left">
              <div class="bento-date-badge st-hero-badge">Cose da fare</div>
              <div class="bento-hero-sub"><span id="td-status" class="muted">Caricamento…</span></div>
            </div>
            <div class="pill stats" id="td-stats" hidden></div>
          </div>
        </section>
        <div id="td-body" class="bento-main-split" hidden>
          <div class="bento-col">
            <section class="card" id="td-compose"></section>
            <section class="card" id="td-list"></section>
          </div>
          <div class="bento-col">
            <section class="card" id="td-suggest"></section>
            <section class="card" id="td-done"></section>
          </div>
        </div>
      </div>
    </main>
  `;let n=e.querySelector(`#td-status`);try{let[r,i,a,o,s,c,l]=await Promise.all([p(),f(),t(),ee().catch(()=>[]),g().catch(()=>[]),m().catch(()=>[]),d().catch(()=>[])]);if(!n.isConnected)return;let u={subjects:r,items:i,tasks:a,reviews:o,sessions:s,exams:c,annotations:l,...ne(),filterSubject:`all`,openId:null,moreSuggestions:new Set,suggestionGroups:[],showDone:!1,draft:R(),error:``},h=e.querySelector(`.td-page`);h.querySelector(`#td-body`).hidden=!1,Y(h,u),Q(h,u),he(h,u),ve(h,u),ge(h,u)}catch(e){n.textContent=`Errore: `+e.message}}async function K(e,n,r){n.error=``;try{await r(),n.tasks=await t()}catch(e){n.error=`Errore: `+e.message}return Q(e,n),!n.error}function q(e){return Object.entries(T).map(([t,n])=>`<option value="${t}" ${t===e?`selected`:``}>${n.label}</option>`).join(``)}function J(e){let t=c();return[{label:`Oggi`,value:t},{label:`Domani`,value:s(t,1)},{label:`Tra una settimana`,value:s(t,7)},{label:`Nessuna`,value:``}].map(t=>`<button type="button" class="td-chip${t.value===(e||``)?` active`:``}" data-quick="${t.value}">${t.label}</button>`).join(``)}function Y(e,t){let n=t.draft;e.querySelector(`#td-compose`).innerHTML=`
    <form id="td-form" class="td-form">
      <div class="td-form-main">
        <input type="text" name="title" value="${_(n.title)}" placeholder="Cosa devi fare?" aria-label="Nuova attività" required />
        <button type="submit">Aggiungi</button>
      </div>
      <div class="td-dates">
        <span class="muted">Scadenza</span>
        ${J(n.due_date)}
        <input type="date" name="due_date" value="${n.due_date}" aria-label="Scadenza" />
      </div>
      <div class="td-fields">
        <label>Materia <select name="subject_id">${y(t.subjects,n.subject_id)}</select></label>
        <label>Argomento
          <select name="program_item_id" ${n.subject_id?``:`disabled`}>${v(t.items,n.subject_id,n.program_item_id)}</select>
        </label>
        <label>Importanza <select name="priority">${q(n.priority)}</select></label>
        <label>Ore stimate <input type="number" name="estimated_hours" value="${_(n.estimated_hours)}" min="0" max="999" step="0.5" placeholder="—" /></label>
      </div>
    </form>
  `}function X(e){return _(e.filter(Boolean).join(` · `))}function Z(e,t){if(!e.date)return``;let r=n(t,e.date);return`<span class="badge${r<0?` badge-late`:r===0?` td-badge-today`:``}" title="${_(B(e.date))}">${V(r)}</span>`}function re(e,t){return`
    <a class="td-row td-other" href="${e.href}">
      <span class="td-mark"><span class="dot" style="background:${_(e.subject?.color||`#4f8cff`)}"></span></span>
      <span class="td-text">
        <strong>${_(e.title)}</strong>
        <small class="muted">${X([L[e.type],e.subject?.name,e.detail])}</small>
      </span>
      ${Z(e,t)}
      <span class="td-go">Apri ›</span>
    </a>
  `}function ie(e,t){return`
    <div class="td-edit">
      <div class="td-steps">
        ${U(e).map(e=>`
          <div class="td-step${e.is_done?` done`:``}">
            <input type="checkbox" data-sub-done="${e.id}" ${e.is_done?`checked`:``} aria-label="Passo fatto: ${_(e.title)}" />
            <input type="text" data-sub-title="${e.id}" value="${_(e.title)}" aria-label="Titolo del passo" />
            <button type="button" class="td-x" data-sub-del="${e.id}" aria-label="Elimina passo: ${_(e.title)}">✕</button>
          </div>`).join(``)}
        <form class="td-step" data-add-sub>
          <input type="text" name="title" placeholder="Dividi in passi più piccoli…" aria-label="Nuovo passo" required />
          <button type="submit" class="ghost">+ Passo</button>
        </form>
      </div>
      <label class="td-title-field">Titolo <input type="text" data-field="title" value="${_(e.title)}" /></label>
      <div class="td-dates">
        <span class="muted">Scadenza</span>
        ${J(e.due_date)}
        <input type="date" data-field="due_date" value="${e.due_date||``}" aria-label="Scadenza" />
      </div>
      <div class="td-fields">
        <label>Materia <select data-field="subject_id">${y(t.subjects,e.subject_id)}</select></label>
        <label>Argomento
          <select data-field="program_item_id" ${e.subject_id?``:`disabled`}>${v(t.items,e.subject_id,e.program_item_id)}</select>
        </label>
        <label>Importanza <select data-field="priority">${q(e.priority)}</select></label>
        <label>Ore stimate <input type="number" data-field="estimated_hours" value="${Number(e.estimated_hours)||``}" min="0" max="999" step="0.5" placeholder="—" /></label>
      </div>
      <div class="td-edit-end">
        <button type="button" class="ghost" data-task-del>Elimina attività</button>
        <button type="button" class="ghost" data-toggle>Chiudi</button>
      </div>
    </div>
  `}function ae(e){let t=U(e);if(!t.length)return``;let n=t.filter(e=>e.is_done).length,r=t.find(e=>!e.is_done);return`
    <small class="td-prog">
      <span class="td-bar"><i style="width:${Math.round(100*n/t.length)}%"></i></span>
      ${n}/${t.length} passi${r?` · prossimo: ${_(r.title)}`:``}
    </small>
  `}function oe(e,t,n){let{task:r}=e,i=t.openId===r.id,a=Number(r.estimated_hours||0),o=r.program_items?.title,s=[r.subjects?.name||`Senza materia`,o!==r.title&&o,a>0&&`circa ${H(a)}`];return`
    <article class="td-item${i?` open`:``}" data-task="${r.id}" style="--c:${_(r.subjects?.color||`#4f8cff`)}">
      <div class="td-row">
        <span class="td-mark"><input type="checkbox" data-task-done aria-label="Fatto: ${_(r.title)}" /></span>
        <button type="button" class="td-text" data-toggle aria-expanded="${i}" title="Passi e dettagli">
          <strong>${_(r.title)}</strong>
          <small class="muted">${X(s)}</small>
          ${ae(r)}
        </button>
        ${r.priority===`high`?`<span class="badge td-badge-high">Importante</span>`:``}
        ${r.priority===`low`?`<span class="badge">Non urgente</span>`:``}
        ${Z(e,n)}
        ${e.date&&e.date<n?`<button type="button" class="ghost td-move" data-move-today>Sposta a oggi</button>`:``}
      </div>
      ${i?ie(r,t):``}
    </article>
  `}function se(e,t,n){return t.groupBy===`subject`?[...t.subjects,{id:null,name:`Senza materia`}].map(t=>({id:t.id,label:t.name,color:t.color,entries:e.filter(e=>(e.subject?.id||null)===t.id)})):E.map(t=>({...t,entries:e.filter(e=>k(e.date,n)===t.id)}))}function ce(e,t){let n=t=>e.filter(e=>(e.subject?.id||`none`)===t).length;return[{id:`all`,label:`Tutte`,n:e.length},...t.subjects.map(e=>({id:e.id,label:e.name,color:e.color,n:n(e.id)})),{id:`none`,label:`Senza materia`,n:n(`none`)}].filter(e=>e.n||e.id===`all`||e.id===t.filterSubject).map(e=>`
      <button type="button" class="td-chip${e.id===t.filterSubject?` active`:``}" data-filter="${e.id}" aria-pressed="${e.id===t.filterSubject}">
        ${e.color?`<span class="dot" style="background:${_(e.color)}"></span>`:``}${_(e.label)} <b>${e.n}</b>
      </button>`).join(``)}function le(e,t,n){let r=W(e.entries),i=e.id===`late`?e.entries.filter(e=>e.type===`task`).length:0;return`
    <section class="td-group${e.id===`late`?` is-late`:``}">
      <h2>
        ${e.color?`<span class="dot" style="background:${_(e.color)}"></span>`:``}${_(e.label)}
        <span class="muted">${e.entries.length}${r?` · circa ${H(r)}`:``}</span>
        ${i>1?`<button type="button" class="ghost td-move" data-move-all>Sposta tutte le attività a oggi</button>`:``}
      </h2>
      ${e.entries.map(e=>e.type===`task`?oe(e,t,n):re(e,n)).join(``)}
    </section>
  `}function ue(e,t,n){let r=e.showOthers?t:t.filter(e=>e.type===`task`),i=se(r.filter(t=>e.filterSubject===`all`||(t.subject?.id||`none`)===e.filterSubject).sort(N(n)),e,n).filter(e=>e.entries.length),a=e.filterSubject===`all`?`Niente da fare. Scrivi una nuova attività qui sopra o prendine una dai suggerimenti.`:`Niente da fare per questa materia.`;return`
    <div class="td-tools">
      <div class="td-seg" role="group" aria-label="Raggruppa">
        <button type="button" data-group="when" aria-pressed="${e.groupBy===`when`}">Per scadenza</button>
        <button type="button" data-group="subject" aria-pressed="${e.groupBy===`subject`}">Per materia</button>
      </div>
      <label class="td-others"><input type="checkbox" data-others ${e.showOthers?`checked`:``} /> Mostra anche ripassi, sessioni ed esami</label>
    </div>
    <div class="td-chips">${ce(r,e)}</div>
    ${e.error?`<p class="tt-err" role="alert">${_(e.error)}</p>`:``}
    ${i.map(t=>le(t,e,n)).join(``)||`<p class="muted td-empty">${a}</p>`}
  `}function de(e,t,r){let{subject:i,suggestions:a}=e,o=t.moreSuggestions.has(i.id),s=o?a:a.slice(0,I),c=e.examDate?n(r,e.examDate):null,l=c===0?`esame oggi`:c===1?`esame domani`:`esame tra ${c} g`;return`
    <div class="td-sug" data-sug-subject="${i.id}">
      <div class="td-sug-head">
        <span class="dot" style="background:${_(i.color||`#4f8cff`)}"></span>
        <strong>${_(i.name)}</strong>
        <small class="muted">${X([c!=null&&l,e.missing&&`${e.missing} di ${e.total} da completare`])}</small>
      </div>
      ${s.map((e,t)=>`
        <div class="td-sug-row">
          <span class="td-text"><span>${_(e.title)}</span><small class="muted">${_(e.reason)}</small></span>
          <button type="button" class="ghost" data-sug="${t}" title="Prepara l’attività" aria-label="Prepara l’attività: ${_(e.title)}">+</button>
        </div>`).join(``)}
      ${a.length>I?`<button type="button" class="home-ann-more" data-sug-more>${o?`Mostra meno`:`Mostra tutti (${a.length})`}</button>`:``}
    </div>
  `}function fe(e,t){let n=e.suggestionGroups;return`
    <h2>Cosa manca nelle materie</h2>
    <p class="muted td-desc">${n.length?`Dal programma, dalle annotazioni e dalle sessioni. Premi «+» per farne un’attività e scegli la scadenza.`:`Nessun suggerimento: il programma è completo o ogni lezione ha già la sua attività.`}</p>
    ${n.map(n=>de(n,e,t)).join(``)}
  `}function pe(e){let t=e.tasks.filter(e=>e.is_done).sort((e,t)=>(t.due_date||t.created_at).localeCompare(e.due_date||e.created_at));return`
    <details class="td-done" ${e.showDone?`open`:``}>
      <summary>Completate (${t.length})</summary>
      ${t.map(e=>`
          <div class="td-done-row" data-task="${e.id}">
            <input type="checkbox" data-task-done checked aria-label="Riapri: ${_(e.title)}" title="Togli la spunta per riaprirla" />
            <span class="td-text"><span>${_(e.title)}</span><small class="muted">${X([e.subjects?.name,e.due_date&&`scadenza ${B(e.due_date)}`])}</small></span>
            <button type="button" class="td-x" data-task-del aria-label="Elimina: ${_(e.title)}">✕</button>
          </div>`).join(``)||`<p class="muted">Ancora nessuna.</p>`}
    </details>
  `}function me(e,t,n){let r=e=>t.filter(t=>k(t.date,n)===e).length,i=r(`late`),a=r(`today`),o=i+a;e.querySelector(`#td-status`).textContent=o?`${o} ${o===1?`cosa`:`cose`} da fare entro oggi`:`Niente in scadenza oggi`;let s=e.querySelector(`#td-stats`);s.hidden=!1,s.innerHTML=`
    <span><strong class="${i?`home-warn`:``}">${i}</strong> in ritardo</span>
    <span><strong>${a}</strong> per oggi</span>
    <span><strong>${r(`week`)}</strong> nei prossimi 7 giorni</span>
    <span><strong>${H(W(t))}</strong> di attività aperte</span>
  `}function Q(e,t){let n=c(),r=j(t,n);t.suggestionGroups=P(t,n),me(e,r,n),e.querySelector(`#td-list`).innerHTML=ue(t,r,n),e.querySelector(`#td-suggest`).innerHTML=fe(t,n),e.querySelector(`#td-done`).innerHTML=pe(t)}function he(t,n){let r=t.querySelector(`#td-compose`),i=()=>r.querySelectorAll(`[data-quick]`).forEach(e=>e.classList.toggle(`active`,e.dataset.quick===n.draft.due_date));r.addEventListener(`input`,e=>{let{name:t,value:a}=e.target;if(n.draft[t]=a,t===`due_date`&&i(),t===`subject_id`){n.draft.program_item_id=``;let e=r.querySelector(`[name="program_item_id"]`);e.disabled=!a,e.innerHTML=v(n.items,a,``)}}),r.addEventListener(`click`,e=>{let t=e.target.closest(`[data-quick]`);t&&(n.draft.due_date=t.dataset.quick,r.querySelector(`[name="due_date"]`).value=t.dataset.quick,i())}),r.addEventListener(`submit`,async i=>{i.preventDefault();let a=n.draft,o=a.title.trim();if(!o)return;let s=r.querySelector(`[type="submit"]`);s.disabled=!0;let c=await K(t,n,()=>e({title:o,subject_id:a.subject_id||null,program_item_id:a.program_item_id||null,priority:a.priority,due_date:a.due_date||null,estimated_hours:parseFloat(a.estimated_hours)||0}));s.disabled=!1,c&&(n.draft=R(),Y(t,n),r.querySelector(`[name="title"]`).focus())})}function ge(e,t){e.querySelector(`#td-suggest`).addEventListener(`click`,n=>{let r=n.target.closest(`button`);if(!r)return;let{sugSubject:i}=r.closest(`[data-sug-subject]`).dataset;if(`sugMore`in r.dataset){t.moreSuggestions.delete(i)||t.moreSuggestions.add(i),Q(e,t);return}let a=t.suggestionGroups.find(e=>e.subject.id===i).suggestions[r.dataset.sug];t.draft={...R(),title:a.title,subject_id:i,program_item_id:a.itemId||``},Y(e,t);let o=e.querySelector(`#td-compose`);o.querySelector(`[name="title"]`).focus({preventScroll:!0}),o.scrollIntoView({block:`center`})})}async function $(e,t){await u(e.id,{is_done:t});for(let n of e.task_subitems||[])n.is_done!==t&&await i(n.id,{is_done:t})}function _e(e,t){return e===`estimated_hours`?{estimated_hours:parseFloat(t)||0}:e===`subject_id`?{subject_id:t||null,program_item_id:null}:{[e]:t||null}}function ve(e,t){let n=e.querySelector(`#td-list`),r=e.querySelector(`#td-done`),o=e=>t.tasks.find(t=>t.id===e.closest(`[data-task]`)?.dataset.task),s=n=>K(e,t,n),d=async e=>{await te(`Eliminare «${e.title}»?`)&&s(()=>l(e.id))},f=()=>{let e=c(),n=t.tasks.filter(n=>!n.is_done&&n.due_date&&n.due_date<e&&(t.filterSubject===`all`||(n.subject_id||`none`)===t.filterSubject));s(()=>Promise.all(n.map(t=>u(t.id,{due_date:e}))))};n.addEventListener(`click`,r=>{let i=r.target.closest(`button`);if(!i)return;let l=o(i),{group:p,filter:m,quick:h,subDel:g}=i.dataset;p?(t.groupBy=p,z(t),Q(e,t)):m?(t.filterSubject=m,Q(e,t)):`toggle`in i.dataset?(t.openId=t.openId===l.id?null:l.id,Q(e,t),n.querySelector(`[data-task="${l.id}"] .td-text`)?.focus({preventScroll:!0})):h===void 0?`moveToday`in i.dataset?s(()=>u(l.id,{due_date:c()})):`moveAll`in i.dataset?f():g?s(()=>a(g)):`taskDel`in i.dataset&&d(l):s(()=>u(l.id,{due_date:h||null}))}),n.addEventListener(`change`,n=>{let r=n.target,a=o(r),{field:c,subDone:l,subTitle:d}=r.dataset;if(`others`in r.dataset)t.showOthers=r.checked,z(t),Q(e,t);else if(`taskDone`in r.dataset)s(()=>$(a,r.checked));else if(c){let e=r.value.trim();c===`title`&&!e?r.value=a.title:s(()=>u(a.id,_e(c,e)))}else if(l){let{checked:e}=r,t=a.task_subitems.every(t=>t.id===l?e:t.is_done);s(async()=>{await i(l,{is_done:e}),t!==a.is_done&&await u(a.id,{is_done:t})})}else if(d){let e=r.value.trim();e?s(()=>i(d,{title:e})):r.value=a.task_subitems.find(e=>e.id===d).title}}),n.addEventListener(`submit`,async e=>{e.preventDefault();let t=o(e.target),r=e.target.elements.title.value.trim();if(!r)return;let i=Math.max(-1,...(t.task_subitems||[]).map(e=>e.position))+1;await s(()=>h(t.id,{title:r,position:i}))&&n.querySelector(`[data-task="${t.id}"] [data-add-sub] input`)?.focus()}),r.addEventListener(`change`,e=>{let t=o(e.target);t&&s(()=>$(t,e.target.checked))}),r.addEventListener(`click`,e=>{let t=e.target.closest(`[data-task-del]`);t&&d(o(t))}),r.addEventListener(`toggle`,e=>{t.showDone=e.target.open},!0)}export{G as renderTodos};