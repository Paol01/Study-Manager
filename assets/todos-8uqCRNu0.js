import{B as e,Jt as t,St as n,bt as r,en as i,it as a,lt as o,nt as s,qt as c,tt as l,v as u,vt as d,y as f,z as p}from"./index-2qat61fV.js";import{d as m,f as h}from"./daily-Bs7qTIWS.js";import{i as g,r as _,t as ee}from"./confirm-Bgue9Tf2.js";import{n as v,t as y}from"./options-Brrv6TMP.js";import{a as b,r as x}from"./reviews-C59GYKqh.js";import{o as S,r as C}from"./calculations-BiiBCiSM.js";import{r as w,t as T}from"./exams-DBVxg-06.js";var E={high:{label:`Alta`,rank:0},medium:{label:`Media`,rank:1},low:{label:`Bassa`,rank:2}},te=[{id:`late`,label:`In ritardo`},{id:`today`,label:`Oggi`},{id:`week`,label:`Prossimi 7 giorni`},{id:`later`,label:`Più avanti`},{id:`none`,label:`Senza scadenza`}],ne=7,D=14;function O(e,t){if(!e)return`none`;let n=x(t,e);return n<0?`late`:n===0?`today`:n<=7?`week`:`later`}function k(e,t=80){let n=String(e||``).split(`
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
  `;let t=e.querySelector(`#td-status`);try{let[i,c,u,f,p,m,h]=await Promise.all([s(),l(),n(),d().catch(()=>[]),r().catch(()=>[]),o().catch(()=>[]),a().catch(()=>[])]);if(!t.isConnected)return;let g={subjects:i,items:c,tasks:u,reviews:f,sessions:p,exams:m,annotations:h,...re(),filterSubject:`all`,openId:null,moreSuggestions:new Set,suggestionGroups:[],showDone:!1,draft:L(),error:``},_=e.querySelector(`.td-page`);_.querySelector(`#td-body`).hidden=!1,J(_,g),Q(_,g),he(_,g),ve(_,g),ge(_,g)}catch(e){t.textContent=`Errore: `+e.message}}async function G(e,t,r){t.error=``;try{await r(),t.tasks=await n()}catch(e){t.error=`Errore: `+e.message}return Q(e,t),!t.error}function K(e){return Object.entries(E).map(([t,n])=>`<option value="${t}" ${t===e?`selected`:``}>${n.label}</option>`).join(``)}function q(e){let t=h();return[{label:`Oggi`,value:t},{label:`Domani`,value:m(t,1)},{label:`Tra una settimana`,value:m(t,7)},{label:`Nessuna`,value:``}].map(t=>`<button type="button" class="td-chip${t.value===(e||``)?` active`:``}" data-quick="${t.value}">${t.label}</button>`).join(``)}function J(e,t){let n=t.draft;e.querySelector(`#td-compose`).innerHTML=`
    <form id="td-form" class="td-form">
      <div class="td-form-main">
        <input type="text" name="title" value="${i(n.title)}" placeholder="Cosa devi fare? (es. sistemare appunti lez. 6)" aria-label="Nuova attività" required />
        <button type="submit">Aggiungi</button>
      </div>
      <div class="td-dates">
        <span class="muted">Scadenza</span>
        ${q(n.due_date)}
        <input type="date" name="due_date" value="${n.due_date}" aria-label="Scadenza" />
      </div>
      <div class="td-fields">
        <label>Materia <select name="subject_id">${y(t.subjects,n.subject_id)}</select></label>
        <label>Argomento
          <select name="program_item_id" ${n.subject_id?``:`disabled`}>${v(t.items,n.subject_id,n.program_item_id)}</select>
        </label>
        <label>Importanza <select name="priority">${K(n.priority)}</select></label>
        <label>Ore stimate <input type="number" name="estimated_hours" value="${i(n.estimated_hours)}" min="0" max="999" step="0.5" placeholder="—" /></label>
      </div>
    </form>
  `}function Y(e){return i(e.filter(Boolean).join(` · `))}function X(e,t){if(!e.date)return``;let n=x(t,e.date);return`<span class="badge${n<0?` badge-late`:n===0?` td-badge-today`:``}" title="${i(z(e.date))}">${B(n)}</span>`}function ie(e,t){return`
    <a class="td-row td-other" href="${e.href}">
      <span class="td-mark"><span class="dot" style="background:${i(e.subject?.color||`#4f8cff`)}"></span></span>
      <span class="td-text">
        <strong>${i(e.title)}</strong>
        <small class="muted">${Y([I[e.type],e.subject?.name,e.detail])}</small>
      </span>
      ${X(e,t)}
      <span class="td-go">Apri ›</span>
    </a>
  `}function ae(e,t){return`
    <div class="td-edit">
      <div class="td-steps">
        ${H(e).map(e=>`
          <div class="td-step${e.is_done?` done`:``}">
            <input type="checkbox" data-sub-done="${e.id}" ${e.is_done?`checked`:``} aria-label="Passo fatto: ${i(e.title)}" />
            <input type="text" data-sub-title="${e.id}" value="${i(e.title)}" aria-label="Titolo del passo" />
            <button type="button" class="td-x" data-sub-del="${e.id}" aria-label="Elimina passo: ${i(e.title)}">✕</button>
          </div>`).join(``)}
        <form class="td-step" data-add-sub>
          <input type="text" name="title" placeholder="Dividi in passi più piccoli…" aria-label="Nuovo passo" required />
          <button type="submit" class="ghost">+ Passo</button>
        </form>
      </div>
      <label class="td-title-field">Titolo <input type="text" data-field="title" value="${i(e.title)}" /></label>
      <div class="td-dates">
        <span class="muted">Scadenza</span>
        ${q(e.due_date)}
        <input type="date" data-field="due_date" value="${e.due_date||``}" aria-label="Scadenza" />
      </div>
      <div class="td-fields">
        <label>Materia <select data-field="subject_id">${y(t.subjects,e.subject_id)}</select></label>
        <label>Argomento
          <select data-field="program_item_id" ${e.subject_id?``:`disabled`}>${v(t.items,e.subject_id,e.program_item_id)}</select>
        </label>
        <label>Importanza <select data-field="priority">${K(e.priority)}</select></label>
        <label>Ore stimate <input type="number" data-field="estimated_hours" value="${Number(e.estimated_hours)||``}" min="0" max="999" step="0.5" placeholder="—" /></label>
      </div>
      <div class="td-edit-end">
        <button type="button" class="ghost" data-task-del>Elimina attività</button>
        <button type="button" class="ghost" data-toggle>Chiudi</button>
      </div>
    </div>
  `}function oe(e){let t=H(e);if(!t.length)return``;let n=t.filter(e=>e.is_done).length,r=t.find(e=>!e.is_done);return`
    <small class="td-prog">
      <span class="td-bar"><i style="width:${Math.round(100*n/t.length)}%"></i></span>
      ${n}/${t.length} passi${r?` · prossimo: ${i(r.title)}`:``}
    </small>
  `}function se(e,t,n){let{task:r}=e,a=t.openId===r.id,o=Number(r.estimated_hours||0),s=r.program_items?.title,c=[r.subjects?.name||`Senza materia`,s!==r.title&&s,o>0&&`circa ${V(o)}`];return`
    <article class="td-item${a?` open`:``}" data-task="${r.id}" style="--c:${i(r.subjects?.color||`#4f8cff`)}">
      <div class="td-row">
        <span class="td-mark"><input type="checkbox" data-task-done aria-label="Fatto: ${i(r.title)}" /></span>
        <button type="button" class="td-text" data-toggle aria-expanded="${a}" title="Passi e dettagli">
          <strong>${i(r.title)}</strong>
          <small class="muted">${Y(c)}</small>
          ${oe(r)}
        </button>
        ${r.priority===`high`?`<span class="badge td-badge-high">Importante</span>`:``}
        ${r.priority===`low`?`<span class="badge">Non urgente</span>`:``}
        ${X(e,n)}
        ${e.date&&e.date<n?`<button type="button" class="ghost td-move" data-move-today>Sposta a oggi</button>`:``}
      </div>
      ${a?ae(r,t):``}
    </article>
  `}function ce(e,t,n){return t.groupBy===`subject`?[...t.subjects,{id:null,name:`Senza materia`}].map(t=>({id:t.id,label:t.name,color:t.color,entries:e.filter(e=>(e.subject?.id||null)===t.id)})):te.map(t=>({...t,entries:e.filter(e=>O(e.date,n)===t.id)}))}function le(e,t){let n=t=>e.filter(e=>(e.subject?.id||`none`)===t).length;return[{id:`all`,label:`Tutte`,n:e.length},...t.subjects.map(e=>({id:e.id,label:e.name,color:e.color,n:n(e.id)})),{id:`none`,label:`Senza materia`,n:n(`none`)}].filter(e=>e.n||e.id===`all`||e.id===t.filterSubject).map(e=>`
      <button type="button" class="td-chip${e.id===t.filterSubject?` active`:``}" data-filter="${e.id}" aria-pressed="${e.id===t.filterSubject}">
        ${e.color?`<span class="dot" style="background:${i(e.color)}"></span>`:``}${i(e.label)} <b>${e.n}</b>
      </button>`).join(``)}function ue(e,t,n){let r=U(e.entries),a=e.id===`late`?e.entries.filter(e=>e.type===`task`).length:0;return`
    <section class="td-group${e.id===`late`?` is-late`:``}">
      <h2>
        ${e.color?`<span class="dot" style="background:${i(e.color)}"></span>`:``}${i(e.label)}
        <span class="muted">${e.entries.length}${r?` · circa ${V(r)}`:``}</span>
        ${a>1?`<button type="button" class="ghost td-move" data-move-all>Sposta tutte le attività a oggi</button>`:``}
      </h2>
      ${e.entries.map(e=>e.type===`task`?se(e,t,n):ie(e,n)).join(``)}
    </section>
  `}function de(e,t,n){let r=e.showOthers?t:t.filter(e=>e.type===`task`),a=ce(r.filter(t=>e.filterSubject===`all`||(t.subject?.id||`none`)===e.filterSubject).sort(M(n)),e,n).filter(e=>e.entries.length),o=e.filterSubject===`all`?`Niente da fare. Scrivi una nuova attività qui sopra o prendine una dai suggerimenti.`:`Niente da fare per questa materia.`;return`
    <div class="td-tools">
      <div class="td-seg" role="group" aria-label="Raggruppa">
        <button type="button" data-group="when" aria-pressed="${e.groupBy===`when`}">Per scadenza</button>
        <button type="button" data-group="subject" aria-pressed="${e.groupBy===`subject`}">Per materia</button>
      </div>
      <label class="td-others"><input type="checkbox" data-others ${e.showOthers?`checked`:``} /> Mostra anche ripassi, sessioni ed esami</label>
    </div>
    <div class="td-chips">${le(r,e)}</div>
    ${e.error?`<p class="tt-err" role="alert">${i(e.error)}</p>`:``}
    ${a.map(t=>ue(t,e,n)).join(``)||`<p class="muted td-empty">${o}</p>`}
  `}function fe(e,t,n){let{subject:r,suggestions:a}=e,o=t.moreSuggestions.has(r.id),s=o?a:a.slice(0,F),c=e.examDate?x(n,e.examDate):null,l=c===0?`esame oggi`:c===1?`esame domani`:`esame tra ${c} g`;return`
    <div class="td-sug" data-sug-subject="${r.id}">
      <div class="td-sug-head">
        <span class="dot" style="background:${i(r.color||`#4f8cff`)}"></span>
        <strong>${i(r.name)}</strong>
        <small class="muted">${Y([c!=null&&l,e.missing&&`${e.missing} di ${e.total} da completare`])}</small>
      </div>
      ${s.map((e,t)=>`
        <div class="td-sug-row">
          <span class="td-text"><span>${i(e.title)}</span><small class="muted">${i(e.reason)}</small></span>
          <button type="button" class="ghost" data-sug="${t}" title="Prepara l’attività" aria-label="Prepara l’attività: ${i(e.title)}">+</button>
        </div>`).join(``)}
      ${a.length>F?`<button type="button" class="home-ann-more" data-sug-more>${o?`Mostra meno`:`Mostra tutti (${a.length})`}</button>`:``}
    </div>
  `}function Z(e,t){let n=e.suggestionGroups;return`
    <h2>Cosa manca nelle materie</h2>
    <p class="muted td-desc">${n.length?`Dal programma, dalle annotazioni e dalle sessioni. Premi «+» per farne un’attività e scegli la scadenza.`:`Nessun suggerimento: il programma è completo o ogni lezione ha già la sua attività.`}</p>
    ${n.map(n=>fe(n,e,t)).join(``)}
  `}function pe(e){let t=e.tasks.filter(e=>e.is_done).sort((e,t)=>(t.due_date||t.created_at).localeCompare(e.due_date||e.created_at));return`
    <details class="td-done" ${e.showDone?`open`:``}>
      <summary>Completate (${t.length})</summary>
      ${t.map(e=>`
          <div class="td-done-row" data-task="${e.id}">
            <input type="checkbox" data-task-done checked aria-label="Riapri: ${i(e.title)}" title="Togli la spunta per riaprirla" />
            <span class="td-text"><span>${i(e.title)}</span><small class="muted">${Y([e.subjects?.name,e.due_date&&`scadenza ${z(e.due_date)}`])}</small></span>
            <button type="button" class="td-x" data-task-del aria-label="Elimina: ${i(e.title)}">✕</button>
          </div>`).join(``)||`<p class="muted">Ancora nessuna.</p>`}
    </details>
  `}function me(e,t,n){let r=e=>t.filter(t=>O(t.date,n)===e).length,i=r(`late`),a=r(`today`),o=i+a;e.querySelector(`#td-status`).textContent=o?`${o} ${o===1?`cosa`:`cose`} da fare entro oggi`:`Niente in scadenza oggi`;let s=e.querySelector(`#td-stats`);s.hidden=!1,s.innerHTML=`
    <span><strong class="${i?`home-warn`:``}">${i}</strong> in ritardo</span>
    <span><strong>${a}</strong> per oggi</span>
    <span><strong>${r(`week`)}</strong> nei prossimi 7 giorni</span>
    <span><strong>${V(U(t))}</strong> di attività aperte</span>
  `}function Q(e,t){let n=h(),r=A(t,n);t.suggestionGroups=N(t,n),me(e,r,n),e.querySelector(`#td-list`).innerHTML=de(t,r,n),e.querySelector(`#td-suggest`).innerHTML=Z(t,n),e.querySelector(`#td-done`).innerHTML=pe(t)}function he(e,t){let n=e.querySelector(`#td-compose`),r=()=>n.querySelectorAll(`[data-quick]`).forEach(e=>e.classList.toggle(`active`,e.dataset.quick===t.draft.due_date));n.addEventListener(`input`,e=>{let{name:i,value:a}=e.target;if(t.draft[i]=a,i===`due_date`&&r(),i===`subject_id`){t.draft.program_item_id=``;let e=n.querySelector(`[name="program_item_id"]`);e.disabled=!a,e.innerHTML=v(t.items,a,``)}}),n.addEventListener(`click`,e=>{let i=e.target.closest(`[data-quick]`);i&&(t.draft.due_date=i.dataset.quick,n.querySelector(`[name="due_date"]`).value=i.dataset.quick,r())}),n.addEventListener(`submit`,async r=>{r.preventDefault();let i=t.draft,a=i.title.trim();if(!a)return;let o=n.querySelector(`[type="submit"]`);o.disabled=!0;let s=await G(e,t,()=>u({title:a,subject_id:i.subject_id||null,program_item_id:i.program_item_id||null,priority:i.priority,due_date:i.due_date||null,estimated_hours:parseFloat(i.estimated_hours)||0}));o.disabled=!1,s&&(t.draft=L(),J(e,t),n.querySelector(`[name="title"]`).focus())})}function ge(e,t){e.querySelector(`#td-suggest`).addEventListener(`click`,n=>{let r=n.target.closest(`button`);if(!r)return;let{sugSubject:i}=r.closest(`[data-sug-subject]`).dataset;if(`sugMore`in r.dataset){t.moreSuggestions.delete(i)||t.moreSuggestions.add(i),Q(e,t);return}let a=t.suggestionGroups.find(e=>e.subject.id===i).suggestions[r.dataset.sug];t.draft={...L(),title:a.title,subject_id:i,program_item_id:a.itemId||``},J(e,t);let o=e.querySelector(`#td-compose`);o.querySelector(`[name="title"]`).focus({preventScroll:!0}),o.scrollIntoView({block:`center`})})}async function $(e,n){await c(e.id,{is_done:n});for(let r of e.task_subitems||[])r.is_done!==n&&await t(r.id,{is_done:n})}function _e(e,t){return e===`estimated_hours`?{estimated_hours:parseFloat(t)||0}:e===`subject_id`?{subject_id:t||null,program_item_id:null}:{[e]:t||null}}function ve(n,r){let i=n.querySelector(`#td-list`),a=n.querySelector(`#td-done`),o=e=>r.tasks.find(t=>t.id===e.closest(`[data-task]`)?.dataset.task),s=e=>G(n,r,e),l=async e=>{await ee(`Eliminare «${e.title}»?`)&&s(()=>p(e.id))},u=()=>{let e=h(),t=r.tasks.filter(t=>!t.is_done&&t.due_date&&t.due_date<e&&(r.filterSubject===`all`||(t.subject_id||`none`)===r.filterSubject));s(()=>Promise.all(t.map(t=>c(t.id,{due_date:e}))))};i.addEventListener(`click`,t=>{let a=t.target.closest(`button`);if(!a)return;let d=o(a),{group:f,filter:p,quick:m,subDel:g}=a.dataset;f?(r.groupBy=f,R(r),Q(n,r)):p?(r.filterSubject=p,Q(n,r)):`toggle`in a.dataset?(r.openId=r.openId===d.id?null:d.id,Q(n,r),i.querySelector(`[data-task="${d.id}"] .td-text`)?.focus({preventScroll:!0})):m===void 0?`moveToday`in a.dataset?s(()=>c(d.id,{due_date:h()})):`moveAll`in a.dataset?u():g?s(()=>e(g)):`taskDel`in a.dataset&&l(d):s(()=>c(d.id,{due_date:m||null}))}),i.addEventListener(`change`,e=>{let i=e.target,a=o(i),{field:l,subDone:u,subTitle:d}=i.dataset;if(`others`in i.dataset)r.showOthers=i.checked,R(r),Q(n,r);else if(`taskDone`in i.dataset)s(()=>$(a,i.checked));else if(l){let e=i.value.trim();l===`title`&&!e?i.value=a.title:s(()=>c(a.id,_e(l,e)))}else if(u){let{checked:e}=i,n=a.task_subitems.every(t=>t.id===u?e:t.is_done);s(async()=>{await t(u,{is_done:e}),n!==a.is_done&&await c(a.id,{is_done:n})})}else if(d){let e=i.value.trim();e?s(()=>t(d,{title:e})):i.value=a.task_subitems.find(e=>e.id===d).title}}),i.addEventListener(`submit`,async e=>{e.preventDefault();let t=o(e.target),n=e.target.elements.title.value.trim();if(!n)return;let r=Math.max(-1,...(t.task_subitems||[]).map(e=>e.position))+1;await s(()=>f(t.id,{title:n,position:r}))&&i.querySelector(`[data-task="${t.id}"] [data-add-sub] input`)?.focus()}),a.addEventListener(`change`,e=>{let t=o(e.target);t&&s(()=>$(t,e.target.checked))}),a.addEventListener(`click`,e=>{let t=e.target.closest(`[data-task-del]`);t&&l(o(t))}),a.addEventListener(`toggle`,e=>{r.showDone=e.target.open},!0)}export{W as renderTodos};