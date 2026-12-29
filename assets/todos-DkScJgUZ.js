import{$n as e,C as t,Ct as n,Gn as r,H as i,Kt as a,Qn as o,Tt as s,V as c,Zn as l,at as u,bt as d,er as f,nt as p,qt as m,rr as h,rt as g,ut as _,w as v}from"./index-DvzCA3UF.js";import{n as y}from"./scene-CnOH7x2a.js";import{n as b,t as x}from"./options-DCcK2sH8.js";import{o as S,r as ee}from"./calculations-DVm9LM0d.js";import{i as te,r as C,t as w}from"./exams-DayS30zA.js";import{t as T}from"./confirm-CGFEXS7W.js";var E={high:{label:`Alta`,rank:0},medium:{label:`Media`,rank:1},low:{label:`Bassa`,rank:2}},D=[{id:`late`,label:`In ritardo`},{id:`today`,label:`Oggi`},{id:`week`,label:`Prossimi 7 giorni`},{id:`later`,label:`Più avanti`},{id:`none`,label:`Senza scadenza`}],O=7,k=14;function A(e,t){if(!e)return`none`;let n=r(t,e);return n<0?`late`:n===0?`today`:n<=7?`week`:`later`}function j(e,t=80){let n=String(e||``).split(`
`).map(e=>e.replace(/^[\s•-]+/,``).trim()).find(Boolean);return n?n.length>t?n.slice(0,t-1).trimEnd()+`…`:n:``}function M({tasks:e,reviews:t,sessions:n,exams:r},i){let a=l(i,O),o=l(i,k),s=e.filter(e=>!e.is_done).map(e=>({type:`task`,date:e.due_date,title:e.title,subject:e.subjects,priority:e.priority,task:e}));for(let e of t)e.status!==`pending`||e.due_date>a||s.push({type:`review`,date:e.due_date,title:e.program_items?.title||`Argomento`,subject:e.program_items?.subjects,href:`#ripassi`});for(let e of n){if(e.status!==`planned`||!e.planned_date||e.planned_date>a)continue;let t=(e.session_items||[]).map(e=>e.program_items?.title).filter(Boolean);s.push({type:`session`,date:e.planned_date,title:t.join(`, `)||j(e.notes)||`Sessione di studio`,subject:e.subjects,detail:e.planned_start?`ore ${e.planned_start.slice(0,5)}`:``,href:`#sessioni`})}for(let e of r){let t={type:`exam`,subject:e.subjects,href:`#esami`};for(let n of w(e,i))s.push({...t,date:n.exam_date,title:`Registra l’esito: ${e.title}`});if(e.status!==`passed`)for(let n of C(e,i))n.exam_date>o||s.push({...t,date:n.exam_date,title:e.title,detail:n.exam_time?`ore ${n.exam_time.slice(0,5)}`:``})}return s}var N=e=>E[e.priority]?.rank??E.medium.rank;function ne(e){return(t,n)=>{let r=(t.date||`9999`).localeCompare(n.date||`9999`);return t.date&&n.date&&t.date<e&&n.date<e?N(t)-N(n)||r:r||N(t)-N(n)}}function re({subjects:e,items:t,tasks:n,annotations:r,sessions:i,exams:a},o){let s=n.filter(e=>!e.is_done),c=new Set(s.map(e=>e.program_item_id).filter(Boolean)),u=new Set(s.map(e=>e.title)),d=te(a,o),p=l(o,-30);return e.map(e=>{let n=ee(t.filter(t=>t.subject_id===e.id)).map(e=>({node:e,pct:S(e)})),a=n.filter(e=>e.pct<100),o=(e,{node:t},n)=>({title:`${e} ${t.title}`,reason:n,itemId:t.id}),s=[...a.filter(e=>e.pct>0).map(e=>o(`Finire`,e,`fatto al ${e.pct}%`)),...n.filter(e=>e.pct===100&&e.node.status===`to_consolidate`).map(e=>o(`Consolidare`,e,`segnato come da consolidare`)),...a.filter(e=>e.pct===0).slice(0,1).map(e=>o(`Iniziare`,e,`prossimo nel programma`))].filter(e=>!c.has(e.itemId)),l=[...r.filter(t=>t.subject_id===e.id&&t.kind===`deepen`&&!t.is_resolved).map(e=>({text:j(e.content),reason:`dalle annotazioni`,itemId:e.program_item_id})),...i.filter(t=>t.subject_id===e.id&&t.difficulties&&f(t.started_at||t.created_at)>=p).map(e=>({text:j(e.difficulties),reason:`difficoltà in una sessione`,itemId:null}))].filter(e=>e.text).map(e=>({title:`Chiarire: ${e.text}`,reason:e.reason,itemId:e.itemId}));return{subject:e,suggestions:[...s.slice(0,2),...l,...s.slice(2)].filter(e=>!u.has(e.title)),total:n.length,missing:a.length,examDate:d.get(e.id)||null}}).filter(e=>e.suggestions.length).sort((e,t)=>(e.examDate||`9999`).localeCompare(t.examDate||`9999`))}var P=`sm-todos-view`,F=3,ie={review:`Ripasso`,session:`Sessione`,exam:`Esame`};function I(){return{title:``,subject_id:``,program_item_id:``,priority:`medium`,due_date:``,estimated_hours:``}}function L(){try{let e=JSON.parse(localStorage.getItem(P))||{};return{groupBy:e.groupBy===`subject`?`subject`:`when`,showOthers:e.showOthers!==!1}}catch{return{groupBy:`when`,showOthers:!0}}}function R({groupBy:e,showOthers:t}){localStorage.setItem(P,JSON.stringify({groupBy:e,showOthers:t}))}function z(t){let[,n,r]=t.split(`-`).map(Number);return`${r} ${e[n-1].slice(0,3).toLowerCase()}`}function B(e){return e<0?`In ritardo di ${-e} g`:e===0?`Oggi`:e===1?`Domani`:`Tra ${e} g`}function V(e){return`${Number(e.toFixed(1)).toLocaleString(`it-IT`)} h`}function H(e){return[...e.task_subitems||[]].sort((e,t)=>e.position-t.position)}function U(e){return e.reduce((e,t)=>e+Number(t.task?.estimated_hours||0),0)}async function W(e){e.innerHTML=`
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
  `;let t=e.querySelector(`#td-status`);try{let[r,i,a,o,c,l,f]=await Promise.all([g(),p(),s(),d().catch(()=>[]),n().catch(()=>[]),_().catch(()=>[]),u().catch(()=>[])]);if(!t.isConnected)return;let m={subjects:r,items:i,tasks:a,reviews:o,sessions:c,exams:l,annotations:f,...L(),filterSubject:`all`,openId:null,moreSuggestions:new Set,suggestionGroups:[],showDone:!1,draft:I(),error:``},h=e.querySelector(`.td-page`);h.querySelector(`#td-body`).hidden=!1,J(h,m),Q(h,m),ge(h,m),ye(h,m),_e(h,m)}catch(e){t.textContent=`Errore: `+e.message}}async function G(e,t,n){t.error=``;try{await n(),t.tasks=await s()}catch(e){t.error=`Errore: `+e.message}return Q(e,t),!t.error}function K(e){return Object.entries(E).map(([t,n])=>`<option value="${t}" ${t===e?`selected`:``}>${n.label}</option>`).join(``)}function q(e){let t=o();return[{label:`Oggi`,value:t},{label:`Domani`,value:l(t,1)},{label:`Tra una settimana`,value:l(t,7)},{label:`Nessuna`,value:``}].map(t=>`<button type="button" class="td-chip${t.value===(e||``)?` active`:``}" data-quick="${t.value}">${t.label}</button>`).join(``)}function J(e,t){let n=t.draft;e.querySelector(`#td-compose`).innerHTML=`
    <form id="td-form" class="td-form">
      <div class="td-form-main">
        <input type="text" name="title" value="${h(n.title)}" placeholder="Cosa devi fare?" aria-label="Nuova attività" required />
        <button type="submit">Aggiungi</button>
      </div>
      <div class="td-dates">
        <span class="muted">Scadenza</span>
        ${q(n.due_date)}
        <input type="date" name="due_date" value="${n.due_date}" aria-label="Scadenza" />
      </div>
      <div class="td-fields">
        <label>Materia <select name="subject_id">${x(t.subjects,n.subject_id)}</select></label>
        <label>Argomento
          <select name="program_item_id" ${n.subject_id?``:`disabled`}>${b(t.items,n.subject_id,n.program_item_id)}</select>
        </label>
        <label>Importanza <select name="priority">${K(n.priority)}</select></label>
        <label>Ore stimate <input type="number" name="estimated_hours" value="${h(n.estimated_hours)}" min="0" max="999" step="0.5" placeholder="—" /></label>
      </div>
    </form>
  `}function Y(e){return h(e.filter(Boolean).join(` · `))}function X(e,t){if(!e.date)return``;let n=r(t,e.date);return`<span class="badge${n<0?` badge-late`:n===0?` td-badge-today`:``}" title="${h(z(e.date))}">${B(n)}</span>`}function ae(e,t){return`
    <a class="td-row td-other" href="${e.href}">
      <span class="td-mark"><span class="dot" style="background:${h(e.subject?.color||`#4f8cff`)}"></span></span>
      <span class="td-text">
        <strong>${h(e.title)}</strong>
        <small class="muted">${Y([ie[e.type],e.subject?.name,e.detail])}</small>
      </span>
      ${X(e,t)}
      <span class="td-go">Apri ›</span>
    </a>
  `}function oe(e,t){return`
    <div class="td-edit">
      <div class="td-steps">
        ${H(e).map(e=>`
          <div class="td-step${e.is_done?` done`:``}">
            <input type="checkbox" data-sub-done="${e.id}" ${e.is_done?`checked`:``} aria-label="Passo fatto: ${h(e.title)}" />
            <input type="text" data-sub-title="${e.id}" value="${h(e.title)}" aria-label="Titolo del passo" />
            <button type="button" class="td-x" data-sub-del="${e.id}" aria-label="Elimina passo: ${h(e.title)}">✕</button>
          </div>`).join(``)}
        <form class="td-step" data-add-sub>
          <input type="text" name="title" placeholder="Dividi in passi più piccoli…" aria-label="Nuovo passo" required />
          <button type="submit" class="ghost">+ Passo</button>
        </form>
      </div>
      <label class="td-title-field">Titolo <input type="text" data-field="title" value="${h(e.title)}" /></label>
      <div class="td-dates">
        <span class="muted">Scadenza</span>
        ${q(e.due_date)}
        <input type="date" data-field="due_date" value="${e.due_date||``}" aria-label="Scadenza" />
      </div>
      <div class="td-fields">
        <label>Materia <select data-field="subject_id">${x(t.subjects,e.subject_id)}</select></label>
        <label>Argomento
          <select data-field="program_item_id" ${e.subject_id?``:`disabled`}>${b(t.items,e.subject_id,e.program_item_id)}</select>
        </label>
        <label>Importanza <select data-field="priority">${K(e.priority)}</select></label>
        <label>Ore stimate <input type="number" data-field="estimated_hours" value="${Number(e.estimated_hours)||``}" min="0" max="999" step="0.5" placeholder="—" /></label>
      </div>
      <div class="td-edit-end">
        <button type="button" class="ghost" data-task-del>Elimina attività</button>
        <button type="button" class="ghost" data-toggle>Chiudi</button>
      </div>
    </div>
  `}function se(e){let t=H(e);if(!t.length)return``;let n=t.filter(e=>e.is_done).length,r=t.find(e=>!e.is_done);return`
    <small class="td-prog">
      <span class="td-bar"><i style="width:${Math.round(100*n/t.length)}%"></i></span>
      ${n}/${t.length} passi${r?` · prossimo: ${h(r.title)}`:``}
    </small>
  `}function ce(e,t,n){let{task:r}=e,i=t.openId===r.id,a=Number(r.estimated_hours||0),o=r.program_items?.title,s=[r.subjects?.name||`Senza materia`,o!==r.title&&o,a>0&&`circa ${V(a)}`];return`
    <article class="td-item${i?` open`:``}" data-task="${r.id}" style="--c:${h(r.subjects?.color||`#4f8cff`)}">
      <div class="td-row">
        <span class="td-mark"><input type="checkbox" data-task-done aria-label="Fatto: ${h(r.title)}" /></span>
        <button type="button" class="td-text" data-toggle aria-expanded="${i}" title="Passi e dettagli">
          <strong>${h(r.title)}</strong>
          <small class="muted">${Y(s)}</small>
          ${se(r)}
        </button>
        ${r.priority===`high`?`<span class="badge td-badge-high">Importante</span>`:``}
        ${r.priority===`low`?`<span class="badge">Non urgente</span>`:``}
        ${X(e,n)}
        ${e.date&&e.date<n?`<button type="button" class="ghost td-move" data-move-today>Sposta a oggi</button>`:``}
      </div>
      ${i?oe(r,t):``}
    </article>
  `}function le(e,t,n){return t.groupBy===`subject`?[...t.subjects,{id:null,name:`Senza materia`}].map(t=>({id:t.id,label:t.name,color:t.color,entries:e.filter(e=>(e.subject?.id||null)===t.id)})):D.map(t=>({...t,entries:e.filter(e=>A(e.date,n)===t.id)}))}function ue(e,t){let n=t=>e.filter(e=>(e.subject?.id||`none`)===t).length;return[{id:`all`,label:`Tutte`,n:e.length},...t.subjects.map(e=>({id:e.id,label:e.name,color:e.color,n:n(e.id)})),{id:`none`,label:`Senza materia`,n:n(`none`)}].filter(e=>e.n||e.id===`all`||e.id===t.filterSubject).map(e=>`
      <button type="button" class="td-chip${e.id===t.filterSubject?` active`:``}" data-filter="${e.id}" aria-pressed="${e.id===t.filterSubject}">
        ${e.color?`<span class="dot" style="background:${h(e.color)}"></span>`:``}${h(e.label)} <b>${e.n}</b>
      </button>`).join(``)}function de(e,t,n){let r=U(e.entries),i=e.id===`late`?e.entries.filter(e=>e.type===`task`).length:0;return`
    <section class="td-group${e.id===`late`?` is-late`:``}">
      <h2>
        ${e.color?`<span class="dot" style="background:${h(e.color)}"></span>`:``}${h(e.label)}
        <span class="muted">${e.entries.length}${r?` · circa ${V(r)}`:``}</span>
        ${i>1?`<button type="button" class="ghost td-move" data-move-all>Sposta tutte le attività a oggi</button>`:``}
      </h2>
      ${e.entries.map(e=>e.type===`task`?ce(e,t,n):ae(e,n)).join(``)}
    </section>
  `}function fe(e,t,n){let r=e.showOthers?t:t.filter(e=>e.type===`task`),i=le(r.filter(t=>e.filterSubject===`all`||(t.subject?.id||`none`)===e.filterSubject).sort(ne(n)),e,n).filter(e=>e.entries.length),a=e.filterSubject===`all`?`Niente da fare. Scrivi una nuova attività qui sopra o prendine una dai suggerimenti.`:`Niente da fare per questa materia.`;return`
    <div class="td-tools">
      <div class="td-seg" role="group" aria-label="Raggruppa">
        <button type="button" data-group="when" aria-pressed="${e.groupBy===`when`}">Per scadenza</button>
        <button type="button" data-group="subject" aria-pressed="${e.groupBy===`subject`}">Per materia</button>
      </div>
      <label class="td-others"><input type="checkbox" data-others ${e.showOthers?`checked`:``} /> Mostra anche ripassi, sessioni ed esami</label>
    </div>
    <div class="td-chips">${ue(r,e)}</div>
    ${e.error?`<p class="tt-err" role="alert">${h(e.error)}</p>`:``}
    ${i.map(t=>de(t,e,n)).join(``)||`<p class="muted td-empty">${a}</p>`}
  `}function pe(e,t,n){let{subject:i,suggestions:a}=e,o=t.moreSuggestions.has(i.id),s=o?a:a.slice(0,F),c=e.examDate?r(n,e.examDate):null,l=c===0?`esame oggi`:c===1?`esame domani`:`esame tra ${c} g`;return`
    <div class="td-sug" data-sug-subject="${i.id}">
      <div class="td-sug-head">
        <span class="dot" style="background:${h(i.color||`#4f8cff`)}"></span>
        <strong>${h(i.name)}</strong>
        <small class="muted">${Y([c!=null&&l,e.missing&&`${e.missing} di ${e.total} da completare`])}</small>
      </div>
      ${s.map((e,t)=>`
        <div class="td-sug-row">
          <span class="td-text"><span>${h(e.title)}</span><small class="muted">${h(e.reason)}</small></span>
          <button type="button" class="ghost" data-sug="${t}" title="Prepara l’attività" aria-label="Prepara l’attività: ${h(e.title)}">+</button>
        </div>`).join(``)}
      ${a.length>F?`<button type="button" class="home-ann-more" data-sug-more>${o?`Mostra meno`:`Mostra tutti (${a.length})`}</button>`:``}
    </div>
  `}function me(e,t){let n=e.suggestionGroups;return`
    <h2>Cosa manca nelle materie</h2>
    <p class="muted td-desc">${n.length?`Dal programma, dalle annotazioni e dalle sessioni. Premi «+» per farne un’attività e scegli la scadenza.`:`Nessun suggerimento: il programma è completo o ogni lezione ha già la sua attività.`}</p>
    ${n.map(n=>pe(n,e,t)).join(``)}
  `}function he(e){let t=e.tasks.filter(e=>e.is_done).sort((e,t)=>(t.due_date||t.created_at).localeCompare(e.due_date||e.created_at));return`
    <details class="td-done" ${e.showDone?`open`:``}>
      <summary>Completate (${t.length})</summary>
      ${t.map(e=>`
          <div class="td-done-row" data-task="${e.id}">
            <input type="checkbox" data-task-done checked aria-label="Riapri: ${h(e.title)}" title="Togli la spunta per riaprirla" />
            <span class="td-text"><span>${h(e.title)}</span><small class="muted">${Y([e.subjects?.name,e.due_date&&`scadenza ${z(e.due_date)}`])}</small></span>
            <button type="button" class="td-x" data-task-del aria-label="Elimina: ${h(e.title)}">✕</button>
          </div>`).join(``)||`<p class="muted">Ancora nessuna.</p>`}
    </details>
  `}function Z(e,t,n){let r=e=>t.filter(t=>A(t.date,n)===e).length,i=r(`late`),a=r(`today`),o=i+a;e.querySelector(`#td-status`).textContent=o?`${o} ${o===1?`cosa`:`cose`} da fare entro oggi`:`Niente in scadenza oggi`;let s=e.querySelector(`#td-stats`);s.hidden=!1,s.innerHTML=`
    <span><strong class="${i?`home-warn`:``}">${i}</strong> in ritardo</span>
    <span><strong>${a}</strong> per oggi</span>
    <span><strong>${r(`week`)}</strong> nei prossimi 7 giorni</span>
    <span><strong>${V(U(t))}</strong> di attività aperte</span>
  `}function Q(e,t){let n=o(),r=M(t,n);t.suggestionGroups=re(t,n),Z(e,r,n),y(`cose-da-fare`,t),e.querySelector(`#td-list`).innerHTML=fe(t,r,n),e.querySelector(`#td-suggest`).innerHTML=me(t,n),e.querySelector(`#td-done`).innerHTML=he(t)}function ge(e,n){let r=e.querySelector(`#td-compose`),i=()=>r.querySelectorAll(`[data-quick]`).forEach(e=>e.classList.toggle(`active`,e.dataset.quick===n.draft.due_date));r.addEventListener(`input`,e=>{let{name:t,value:a}=e.target;if(n.draft[t]=a,t===`due_date`&&i(),t===`subject_id`){n.draft.program_item_id=``;let e=r.querySelector(`[name="program_item_id"]`);e.disabled=!a,e.innerHTML=b(n.items,a,``)}}),r.addEventListener(`click`,e=>{let t=e.target.closest(`[data-quick]`);t&&(n.draft.due_date=t.dataset.quick,r.querySelector(`[name="due_date"]`).value=t.dataset.quick,i())}),r.addEventListener(`submit`,async i=>{i.preventDefault();let a=n.draft,o=a.title.trim();if(!o)return;let s=r.querySelector(`[type="submit"]`);s.disabled=!0;let c=await G(e,n,()=>t({title:o,subject_id:a.subject_id||null,program_item_id:a.program_item_id||null,priority:a.priority,due_date:a.due_date||null,estimated_hours:parseFloat(a.estimated_hours)||0}));s.disabled=!1,c&&(n.draft=I(),J(e,n),r.querySelector(`[name="title"]`).focus())})}function _e(e,t){e.querySelector(`#td-suggest`).addEventListener(`click`,n=>{let r=n.target.closest(`button`);if(!r)return;let{sugSubject:i}=r.closest(`[data-sug-subject]`).dataset;if(`sugMore`in r.dataset){t.moreSuggestions.delete(i)||t.moreSuggestions.add(i),Q(e,t);return}let a=t.suggestionGroups.find(e=>e.subject.id===i).suggestions[r.dataset.sug];t.draft={...I(),title:a.title,subject_id:i,program_item_id:a.itemId||``},J(e,t);let o=e.querySelector(`#td-compose`);o.querySelector(`[name="title"]`).focus({preventScroll:!0}),o.scrollIntoView({block:`center`})})}async function $(e,t){await a(e.id,{is_done:t});for(let n of e.task_subitems||[])n.is_done!==t&&await m(n.id,{is_done:t})}function ve(e,t){return e===`estimated_hours`?{estimated_hours:parseFloat(t)||0}:e===`subject_id`?{subject_id:t||null,program_item_id:null}:{[e]:t||null}}function ye(e,t){let n=e.querySelector(`#td-list`),r=e.querySelector(`#td-done`),s=e=>t.tasks.find(t=>t.id===e.closest(`[data-task]`)?.dataset.task),l=n=>G(e,t,n),u=async e=>{await T(`Eliminare «${e.title}»?`)&&l(()=>c(e.id))},d=()=>{let e=o(),n=t.tasks.filter(n=>!n.is_done&&n.due_date&&n.due_date<e&&(t.filterSubject===`all`||(n.subject_id||`none`)===t.filterSubject));l(()=>Promise.all(n.map(t=>a(t.id,{due_date:e}))))};n.addEventListener(`click`,r=>{let c=r.target.closest(`button`);if(!c)return;let f=s(c),{group:p,filter:m,quick:h,subDel:g}=c.dataset;p?(t.groupBy=p,R(t),Q(e,t)):m?(t.filterSubject=m,Q(e,t)):`toggle`in c.dataset?(t.openId=t.openId===f.id?null:f.id,Q(e,t),n.querySelector(`[data-task="${f.id}"] .td-text`)?.focus({preventScroll:!0})):h===void 0?`moveToday`in c.dataset?l(()=>a(f.id,{due_date:o()})):`moveAll`in c.dataset?d():g?l(()=>i(g)):`taskDel`in c.dataset&&u(f):l(()=>a(f.id,{due_date:h||null}))}),n.addEventListener(`change`,n=>{let r=n.target,i=s(r),{field:o,subDone:c,subTitle:u}=r.dataset;if(`others`in r.dataset)t.showOthers=r.checked,R(t),Q(e,t);else if(`taskDone`in r.dataset)l(()=>$(i,r.checked));else if(o){let e=r.value.trim();o===`title`&&!e?r.value=i.title:l(()=>a(i.id,ve(o,e)))}else if(c){let{checked:e}=r,t=i.task_subitems.every(t=>t.id===c?e:t.is_done);l(async()=>{await m(c,{is_done:e}),t!==i.is_done&&await a(i.id,{is_done:t})})}else if(u){let e=r.value.trim();e?l(()=>m(u,{title:e})):r.value=i.task_subitems.find(e=>e.id===u).title}}),n.addEventListener(`submit`,async e=>{e.preventDefault();let t=s(e.target),r=e.target.elements.title.value.trim();if(!r)return;let i=Math.max(-1,...(t.task_subitems||[]).map(e=>e.position))+1;await l(()=>v(t.id,{title:r,position:i}))&&n.querySelector(`[data-task="${t.id}"] [data-add-sub] input`)?.focus()}),r.addEventListener(`change`,e=>{let t=s(e.target);t&&l(()=>$(t,e.target.checked))}),r.addEventListener(`click`,e=>{let t=e.target.closest(`[data-task-del]`);t&&u(s(t))}),r.addEventListener(`toggle`,e=>{t.showDone=e.target.open},!0)}export{W as renderTodos};