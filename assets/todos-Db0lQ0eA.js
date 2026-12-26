import{$t as e,B as t,Kt as n,St as r,V as i,bt as a,it as o,lt as s,nt as c,qt as l,tt as u,v as d,vt as f,y as p}from"./index-CEX9TA-x.js";import{d as m,f as h}from"./daily-BRyJ3Rvd.js";import{i as g,r as _,t as ee}from"./confirm-DPdcaec5.js";import{n as v,t as y}from"./options-BvYnG06S.js";import{a as b,r as x}from"./reviews-B8dcTnsq.js";import{o as S,r as C}from"./calculations-BiiBCiSM.js";import{r as w,t as T}from"./exams-tg9IA964.js";var E={high:{label:`Alta`,rank:0},medium:{label:`Media`,rank:1},low:{label:`Bassa`,rank:2}},te=[{id:`late`,label:`In ritardo`},{id:`today`,label:`Oggi`},{id:`week`,label:`Prossimi 7 giorni`},{id:`later`,label:`Più avanti`},{id:`none`,label:`Senza scadenza`}],ne=7,D=14;function O(e,t){if(!e)return`none`;let n=x(t,e);return n<0?`late`:n===0?`today`:n<=7?`week`:`later`}function k(e,t=80){let n=String(e||``).split(`
`).map(e=>e.replace(/^[\s•-]+/,``).trim()).find(Boolean);return n?n.length>t?n.slice(0,t-1).trimEnd()+`…`:n:``}function A({tasks:e,reviews:t,sessions:n,exams:r},i){let a=m(i,ne),o=m(i,D),s=e.filter(e=>!e.is_done).map(e=>({type:`task`,date:e.due_date,title:e.title,subject:e.subjects,priority:e.priority,task:e}));for(let e of t)e.status!==`pending`||e.due_date>a||s.push({type:`review`,date:e.due_date,title:e.program_items?.title||`Argomento`,subject:e.program_items?.subjects,href:`#ripassi`});for(let e of n){if(e.status!==`planned`||!e.planned_date||e.planned_date>a)continue;let t=(e.session_items||[]).map(e=>e.program_items?.title).filter(Boolean);s.push({type:`session`,date:e.planned_date,title:t.join(`, `)||k(e.notes)||`Sessione di studio`,subject:e.subjects,detail:e.planned_start?`ore ${e.planned_start.slice(0,5)}`:``,href:`#sessioni`})}for(let e of r){let t={type:`exam`,subject:e.subjects,href:`#esami`};for(let n of T(e,i))s.push({...t,date:n.exam_date,title:`Registra l’esito: ${e.title}`});if(e.status!==`passed`)for(let n of w(e,i))n.exam_date>o||s.push({...t,date:n.exam_date,title:e.title,detail:n.exam_time?`ore ${n.exam_time.slice(0,5)}`:``})}return s}var j=e=>E[e.priority]?.rank??E.medium.rank;function M(e){return(t,n)=>{let r=(t.date||`9999`).localeCompare(n.date||`9999`);return t.date&&n.date&&t.date<e&&n.date<e?j(t)-j(n)||r:r||j(t)-j(n)}}function N({subjects:e,items:t,tasks:n,annotations:r,sessions:i,exams:a},o){let s=n.filter(e=>!e.is_done),c=new Set(s.map(e=>e.program_item_id).filter(Boolean)),l=new Set(s.map(e=>e.title)),u=b(a,o),d=m(o,-30);return e.map(e=>{let n=C(t.filter(t=>t.subject_id===e.id)).map(e=>({node:e,pct:S(e)})),a=n.filter(e=>e.pct<100),o=(e,{node:t},n)=>({title:`${e} ${t.title}`,reason:n,itemId:t.id}),s=[...a.filter(e=>e.pct>0).map(e=>o(`Finire`,e,`fatto al ${e.pct}%`)),...n.filter(e=>e.pct===100&&e.node.status===`to_consolidate`).map(e=>o(`Consolidare`,e,`segnato come da consolidare`)),...a.filter(e=>e.pct===0).slice(0,1).map(e=>o(`Iniziare`,e,`prossimo nel programma`))].filter(e=>!c.has(e.itemId)),f=[...r.filter(t=>t.subject_id===e.id&&t.kind===`deepen`&&!t.is_resolved).map(e=>({text:k(e.content),reason:`dalle annotazioni`,itemId:e.program_item_id})),...i.filter(t=>t.subject_id===e.id&&t.difficulties&&g(t.started_at||t.created_at)>=d).map(e=>({text:k(e.difficulties),reason:`difficoltà in una sessione`,itemId:null}))].filter(e=>e.text).map(e=>({title:`Chiarire: ${e.text}`,reason:e.reason,itemId:e.itemId}));return{subject:e,suggestions:[...s.slice(0,2),...f,...s.slice(2)].filter(e=>!l.has(e.title)),total:n.length,missing:a.length,examDate:u.get(e.id)||null}}).filter(e=>e.suggestions.length).sort((e,t)=>(e.examDate||`9999`).localeCompare(t.examDate||`9999`))}var P=`sm-todos-view`,F=3,I={review:`Ripasso`,session:`Sessione`,exam:`Esame`};function L(){return{title:``,subject_id:``,program_item_id:``,priority:`medium`,due_date:``,estimated_hours:``}}function re(){try{let e=JSON.parse(localStorage.getItem(P))||{};return{groupBy:e.groupBy===`subject`?`subject`:`when`,showOthers:e.showOthers!==!1}}catch{return{groupBy:`when`,showOthers:!0}}}function R({groupBy:e,showOthers:t}){localStorage.setItem(P,JSON.stringify({groupBy:e,showOthers:t}))}function z(e){let[,t,n]=e.split(`-`).map(Number);return`${n} ${_[t-1].slice(0,3).toLowerCase()}`}function B(e){return e<0?`In ritardo di ${-e} g`:e===0?`Oggi`:e===1?`Domani`:`Tra ${e} g`}function V(e){return`${Number(e.toFixed(1)).toLocaleString(`it-IT`)} h`}function H(e){return[...e.task_subitems||[]].sort((e,t)=>e.position-t.position)}function U(e){return e.reduce((e,t)=>e+Number(t.task?.estimated_hours||0),0)}async function W(e){e.innerHTML=`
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
  `;let t=e.querySelector(`#td-status`);try{let[n,i,l,d,p,m,h]=await Promise.all([c(),u(),r(),f().catch(()=>[]),a().catch(()=>[]),s().catch(()=>[]),o().catch(()=>[])]);if(!t.isConnected)return;let g={subjects:n,items:i,tasks:l,reviews:d,sessions:p,exams:m,annotations:h,...re(),filterSubject:`all`,openId:null,moreSuggestions:new Set,suggestionGroups:[],showDone:!1,draft:L(),error:``},_=e.querySelector(`.td-page`);_.querySelector(`#td-body`).hidden=!1,J(_,g),Q(_,g),he(_,g),ve(_,g),ge(_,g)}catch(e){t.textContent=`Errore: `+e.message}}async function G(e,t,n){t.error=``;try{await n(),t.tasks=await r()}catch(e){t.error=`Errore: `+e.message}return Q(e,t),!t.error}function K(e){return Object.entries(E).map(([t,n])=>`<option value="${t}" ${t===e?`selected`:``}>${n.label}</option>`).join(``)}function q(e){let t=h();return[{label:`Oggi`,value:t},{label:`Domani`,value:m(t,1)},{label:`Tra una settimana`,value:m(t,7)},{label:`Nessuna`,value:``}].map(t=>`<button type="button" class="td-chip${t.value===(e||``)?` active`:``}" data-quick="${t.value}">${t.label}</button>`).join(``)}function J(t,n){let r=n.draft;t.querySelector(`#td-compose`).innerHTML=`
    <form id="td-form" class="td-form">
      <div class="td-form-main">
        <input type="text" name="title" value="${e(r.title)}" placeholder="Cosa devi fare? (es. sistemare appunti lez. 6)" aria-label="Nuova attività" required />
        <button type="submit">Aggiungi</button>
      </div>
      <div class="td-dates">
        <span class="muted">Scadenza</span>
        ${q(r.due_date)}
        <input type="date" name="due_date" value="${r.due_date}" aria-label="Scadenza" />
      </div>
      <div class="td-fields">
        <label>Materia <select name="subject_id">${y(n.subjects,r.subject_id)}</select></label>
        <label>Argomento
          <select name="program_item_id" ${r.subject_id?``:`disabled`}>${v(n.items,r.subject_id,r.program_item_id)}</select>
        </label>
        <label>Importanza <select name="priority">${K(r.priority)}</select></label>
        <label>Ore stimate <input type="number" name="estimated_hours" value="${e(r.estimated_hours)}" min="0" max="999" step="0.5" placeholder="—" /></label>
      </div>
    </form>
  `}function Y(t){return e(t.filter(Boolean).join(` · `))}function X(t,n){if(!t.date)return``;let r=x(n,t.date);return`<span class="badge${r<0?` badge-late`:r===0?` td-badge-today`:``}" title="${e(z(t.date))}">${B(r)}</span>`}function ie(t,n){return`
    <a class="td-row td-other" href="${t.href}">
      <span class="td-mark"><span class="dot" style="background:${e(t.subject?.color||`#4f8cff`)}"></span></span>
      <span class="td-text">
        <strong>${e(t.title)}</strong>
        <small class="muted">${Y([I[t.type],t.subject?.name,t.detail])}</small>
      </span>
      ${X(t,n)}
      <span class="td-go">Apri ›</span>
    </a>
  `}function ae(t,n){return`
    <div class="td-edit">
      <div class="td-steps">
        ${H(t).map(t=>`
          <div class="td-step${t.is_done?` done`:``}">
            <input type="checkbox" data-sub-done="${t.id}" ${t.is_done?`checked`:``} aria-label="Passo fatto: ${e(t.title)}" />
            <input type="text" data-sub-title="${t.id}" value="${e(t.title)}" aria-label="Titolo del passo" />
            <button type="button" class="td-x" data-sub-del="${t.id}" aria-label="Elimina passo: ${e(t.title)}">✕</button>
          </div>`).join(``)}
        <form class="td-step" data-add-sub>
          <input type="text" name="title" placeholder="Dividi in passi più piccoli…" aria-label="Nuovo passo" required />
          <button type="submit" class="ghost">+ Passo</button>
        </form>
      </div>
      <label class="td-title-field">Titolo <input type="text" data-field="title" value="${e(t.title)}" /></label>
      <div class="td-dates">
        <span class="muted">Scadenza</span>
        ${q(t.due_date)}
        <input type="date" data-field="due_date" value="${t.due_date||``}" aria-label="Scadenza" />
      </div>
      <div class="td-fields">
        <label>Materia <select data-field="subject_id">${y(n.subjects,t.subject_id)}</select></label>
        <label>Argomento
          <select data-field="program_item_id" ${t.subject_id?``:`disabled`}>${v(n.items,t.subject_id,t.program_item_id)}</select>
        </label>
        <label>Importanza <select data-field="priority">${K(t.priority)}</select></label>
        <label>Ore stimate <input type="number" data-field="estimated_hours" value="${Number(t.estimated_hours)||``}" min="0" max="999" step="0.5" placeholder="—" /></label>
      </div>
      <div class="td-edit-end">
        <button type="button" class="ghost" data-task-del>Elimina attività</button>
        <button type="button" class="ghost" data-toggle>Chiudi</button>
      </div>
    </div>
  `}function oe(t){let n=H(t);if(!n.length)return``;let r=n.filter(e=>e.is_done).length,i=n.find(e=>!e.is_done);return`
    <small class="td-prog">
      <span class="td-bar"><i style="width:${Math.round(100*r/n.length)}%"></i></span>
      ${r}/${n.length} passi${i?` · prossimo: ${e(i.title)}`:``}
    </small>
  `}function se(t,n,r){let{task:i}=t,a=n.openId===i.id,o=Number(i.estimated_hours||0),s=i.program_items?.title,c=[i.subjects?.name||`Senza materia`,s!==i.title&&s,o>0&&`circa ${V(o)}`];return`
    <article class="td-item${a?` open`:``}" data-task="${i.id}" style="--c:${e(i.subjects?.color||`#4f8cff`)}">
      <div class="td-row">
        <span class="td-mark"><input type="checkbox" data-task-done aria-label="Fatto: ${e(i.title)}" /></span>
        <button type="button" class="td-text" data-toggle aria-expanded="${a}" title="Passi e dettagli">
          <strong>${e(i.title)}</strong>
          <small class="muted">${Y(c)}</small>
          ${oe(i)}
        </button>
        ${i.priority===`high`?`<span class="badge td-badge-high">Importante</span>`:``}
        ${i.priority===`low`?`<span class="badge">Non urgente</span>`:``}
        ${X(t,r)}
        ${t.date&&t.date<r?`<button type="button" class="ghost td-move" data-move-today>Sposta a oggi</button>`:``}
      </div>
      ${a?ae(i,n):``}
    </article>
  `}function ce(e,t,n){return t.groupBy===`subject`?[...t.subjects,{id:null,name:`Senza materia`}].map(t=>({id:t.id,label:t.name,color:t.color,entries:e.filter(e=>(e.subject?.id||null)===t.id)})):te.map(t=>({...t,entries:e.filter(e=>O(e.date,n)===t.id)}))}function le(t,n){let r=e=>t.filter(t=>(t.subject?.id||`none`)===e).length;return[{id:`all`,label:`Tutte`,n:t.length},...n.subjects.map(e=>({id:e.id,label:e.name,color:e.color,n:r(e.id)})),{id:`none`,label:`Senza materia`,n:r(`none`)}].filter(e=>e.n||e.id===`all`||e.id===n.filterSubject).map(t=>`
      <button type="button" class="td-chip${t.id===n.filterSubject?` active`:``}" data-filter="${t.id}" aria-pressed="${t.id===n.filterSubject}">
        ${t.color?`<span class="dot" style="background:${e(t.color)}"></span>`:``}${e(t.label)} <b>${t.n}</b>
      </button>`).join(``)}function ue(t,n,r){let i=U(t.entries),a=t.id===`late`?t.entries.filter(e=>e.type===`task`).length:0;return`
    <section class="td-group${t.id===`late`?` is-late`:``}">
      <h2>
        ${t.color?`<span class="dot" style="background:${e(t.color)}"></span>`:``}${e(t.label)}
        <span class="muted">${t.entries.length}${i?` · circa ${V(i)}`:``}</span>
        ${a>1?`<button type="button" class="ghost td-move" data-move-all>Sposta tutte le attività a oggi</button>`:``}
      </h2>
      ${t.entries.map(e=>e.type===`task`?se(e,n,r):ie(e,r)).join(``)}
    </section>
  `}function de(t,n,r){let i=t.showOthers?n:n.filter(e=>e.type===`task`),a=ce(i.filter(e=>t.filterSubject===`all`||(e.subject?.id||`none`)===t.filterSubject).sort(M(r)),t,r).filter(e=>e.entries.length),o=t.filterSubject===`all`?`Niente da fare. Scrivi una nuova attività qui sopra o prendine una dai suggerimenti.`:`Niente da fare per questa materia.`;return`
    <div class="td-tools">
      <div class="td-seg" role="group" aria-label="Raggruppa">
        <button type="button" data-group="when" aria-pressed="${t.groupBy===`when`}">Per scadenza</button>
        <button type="button" data-group="subject" aria-pressed="${t.groupBy===`subject`}">Per materia</button>
      </div>
      <label class="td-others"><input type="checkbox" data-others ${t.showOthers?`checked`:``} /> Mostra anche ripassi, sessioni ed esami</label>
    </div>
    <div class="td-chips">${le(i,t)}</div>
    ${t.error?`<p class="tt-err" role="alert">${e(t.error)}</p>`:``}
    ${a.map(e=>ue(e,t,r)).join(``)||`<p class="muted td-empty">${o}</p>`}
  `}function fe(t,n,r){let{subject:i,suggestions:a}=t,o=n.moreSuggestions.has(i.id),s=o?a:a.slice(0,F),c=t.examDate?x(r,t.examDate):null,l=c===0?`esame oggi`:c===1?`esame domani`:`esame tra ${c} g`;return`
    <div class="td-sug" data-sug-subject="${i.id}">
      <div class="td-sug-head">
        <span class="dot" style="background:${e(i.color||`#4f8cff`)}"></span>
        <strong>${e(i.name)}</strong>
        <small class="muted">${Y([c!=null&&l,t.missing&&`${t.missing} di ${t.total} da completare`])}</small>
      </div>
      ${s.map((t,n)=>`
        <div class="td-sug-row">
          <span class="td-text"><span>${e(t.title)}</span><small class="muted">${e(t.reason)}</small></span>
          <button type="button" class="ghost" data-sug="${n}" title="Prepara l’attività" aria-label="Prepara l’attività: ${e(t.title)}">+</button>
        </div>`).join(``)}
      ${a.length>F?`<button type="button" class="home-ann-more" data-sug-more>${o?`Mostra meno`:`Mostra tutti (${a.length})`}</button>`:``}
    </div>
  `}function Z(e,t){let n=e.suggestionGroups;return`
    <h2>Cosa manca nelle materie</h2>
    <p class="muted td-desc">${n.length?`Dal programma, dalle annotazioni e dalle sessioni. Premi «+» per farne un’attività e scegli la scadenza.`:`Nessun suggerimento: il programma è completo o ogni lezione ha già la sua attività.`}</p>
    ${n.map(n=>fe(n,e,t)).join(``)}
  `}function pe(t){let n=t.tasks.filter(e=>e.is_done).sort((e,t)=>(t.due_date||t.created_at).localeCompare(e.due_date||e.created_at));return`
    <details class="td-done" ${t.showDone?`open`:``}>
      <summary>Completate (${n.length})</summary>
      ${n.map(t=>`
          <div class="td-done-row" data-task="${t.id}">
            <input type="checkbox" data-task-done checked aria-label="Riapri: ${e(t.title)}" title="Togli la spunta per riaprirla" />
            <span class="td-text"><span>${e(t.title)}</span><small class="muted">${Y([t.subjects?.name,t.due_date&&`scadenza ${z(t.due_date)}`])}</small></span>
            <button type="button" class="td-x" data-task-del aria-label="Elimina: ${e(t.title)}">✕</button>
          </div>`).join(``)||`<p class="muted">Ancora nessuna.</p>`}
    </details>
  `}function me(e,t,n){let r=e=>t.filter(t=>O(t.date,n)===e).length,i=r(`late`),a=r(`today`),o=i+a;e.querySelector(`#td-status`).textContent=o?`${o} ${o===1?`cosa`:`cose`} da fare entro oggi`:`Niente in scadenza oggi`;let s=e.querySelector(`#td-stats`);s.hidden=!1,s.innerHTML=`
    <span><strong class="${i?`home-warn`:``}">${i}</strong> in ritardo</span>
    <span><strong>${a}</strong> per oggi</span>
    <span><strong>${r(`week`)}</strong> nei prossimi 7 giorni</span>
    <span><strong>${V(U(t))}</strong> di attività aperte</span>
  `}function Q(e,t){let n=h(),r=A(t,n);t.suggestionGroups=N(t,n),me(e,r,n),e.querySelector(`#td-list`).innerHTML=de(t,r,n),e.querySelector(`#td-suggest`).innerHTML=Z(t,n),e.querySelector(`#td-done`).innerHTML=pe(t)}function he(e,t){let n=e.querySelector(`#td-compose`),r=()=>n.querySelectorAll(`[data-quick]`).forEach(e=>e.classList.toggle(`active`,e.dataset.quick===t.draft.due_date));n.addEventListener(`input`,e=>{let{name:i,value:a}=e.target;if(t.draft[i]=a,i===`due_date`&&r(),i===`subject_id`){t.draft.program_item_id=``;let e=n.querySelector(`[name="program_item_id"]`);e.disabled=!a,e.innerHTML=v(t.items,a,``)}}),n.addEventListener(`click`,e=>{let i=e.target.closest(`[data-quick]`);i&&(t.draft.due_date=i.dataset.quick,n.querySelector(`[name="due_date"]`).value=i.dataset.quick,r())}),n.addEventListener(`submit`,async r=>{r.preventDefault();let i=t.draft,a=i.title.trim();if(!a)return;let o=n.querySelector(`[type="submit"]`);o.disabled=!0;let s=await G(e,t,()=>d({title:a,subject_id:i.subject_id||null,program_item_id:i.program_item_id||null,priority:i.priority,due_date:i.due_date||null,estimated_hours:parseFloat(i.estimated_hours)||0}));o.disabled=!1,s&&(t.draft=L(),J(e,t),n.querySelector(`[name="title"]`).focus())})}function ge(e,t){e.querySelector(`#td-suggest`).addEventListener(`click`,n=>{let r=n.target.closest(`button`);if(!r)return;let{sugSubject:i}=r.closest(`[data-sug-subject]`).dataset;if(`sugMore`in r.dataset){t.moreSuggestions.delete(i)||t.moreSuggestions.add(i),Q(e,t);return}let a=t.suggestionGroups.find(e=>e.subject.id===i).suggestions[r.dataset.sug];t.draft={...L(),title:a.title,subject_id:i,program_item_id:a.itemId||``},J(e,t);let o=e.querySelector(`#td-compose`);o.querySelector(`[name="title"]`).focus({preventScroll:!0}),o.scrollIntoView({block:`center`})})}async function $(e,t){await n(e.id,{is_done:t});for(let n of e.task_subitems||[])n.is_done!==t&&await l(n.id,{is_done:t})}function _e(e,t){return e===`estimated_hours`?{estimated_hours:parseFloat(t)||0}:e===`subject_id`?{subject_id:t||null,program_item_id:null}:{[e]:t||null}}function ve(e,r){let a=e.querySelector(`#td-list`),o=e.querySelector(`#td-done`),s=e=>r.tasks.find(t=>t.id===e.closest(`[data-task]`)?.dataset.task),c=t=>G(e,r,t),u=async e=>{await ee(`Eliminare «${e.title}»?`)&&c(()=>t(e.id))},d=()=>{let e=h(),t=r.tasks.filter(t=>!t.is_done&&t.due_date&&t.due_date<e&&(r.filterSubject===`all`||(t.subject_id||`none`)===r.filterSubject));c(()=>Promise.all(t.map(t=>n(t.id,{due_date:e}))))};a.addEventListener(`click`,t=>{let o=t.target.closest(`button`);if(!o)return;let l=s(o),{group:f,filter:p,quick:m,subDel:g}=o.dataset;f?(r.groupBy=f,R(r),Q(e,r)):p?(r.filterSubject=p,Q(e,r)):`toggle`in o.dataset?(r.openId=r.openId===l.id?null:l.id,Q(e,r),a.querySelector(`[data-task="${l.id}"] .td-text`)?.focus({preventScroll:!0})):m===void 0?`moveToday`in o.dataset?c(()=>n(l.id,{due_date:h()})):`moveAll`in o.dataset?d():g?c(()=>i(g)):`taskDel`in o.dataset&&u(l):c(()=>n(l.id,{due_date:m||null}))}),a.addEventListener(`change`,t=>{let i=t.target,a=s(i),{field:o,subDone:u,subTitle:d}=i.dataset;if(`others`in i.dataset)r.showOthers=i.checked,R(r),Q(e,r);else if(`taskDone`in i.dataset)c(()=>$(a,i.checked));else if(o){let e=i.value.trim();o===`title`&&!e?i.value=a.title:c(()=>n(a.id,_e(o,e)))}else if(u){let{checked:e}=i,t=a.task_subitems.every(t=>t.id===u?e:t.is_done);c(async()=>{await l(u,{is_done:e}),t!==a.is_done&&await n(a.id,{is_done:t})})}else if(d){let e=i.value.trim();e?c(()=>l(d,{title:e})):i.value=a.task_subitems.find(e=>e.id===d).title}}),a.addEventListener(`submit`,async e=>{e.preventDefault();let t=s(e.target),n=e.target.elements.title.value.trim();if(!n)return;let r=Math.max(-1,...(t.task_subitems||[]).map(e=>e.position))+1;await c(()=>p(t.id,{title:n,position:r}))&&a.querySelector(`[data-task="${t.id}"] [data-add-sub] input`)?.focus()}),o.addEventListener(`change`,e=>{let t=s(e.target);t&&c(()=>$(t,e.target.checked))}),o.addEventListener(`click`,e=>{let t=e.target.closest(`[data-task-del]`);t&&u(s(t))}),o.addEventListener(`toggle`,e=>{r.showDone=e.target.open},!0)}export{W as renderTodos};