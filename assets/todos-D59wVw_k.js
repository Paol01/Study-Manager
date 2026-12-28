import{C as e,Ct as t,Gn as n,H as r,Hn as i,In as a,Jn as o,Kt as s,Tt as c,Un as l,V as u,Wn as d,at as f,bt as p,nt as m,qt as h,rt as g,ut as _,w as v}from"./index-BGncIphr.js";import{n as y}from"./scene-CnOH7x2a.js";import{n as b,t as x}from"./options-CQLMi3G8.js";import{o as S,r as ee}from"./calculations-DVm9LM0d.js";import{i as te,r as C,t as w}from"./exams-BDXX4MiS.js";import{t as T}from"./confirm-CQ8vxxLT.js";var E={high:{label:`Alta`,rank:0},medium:{label:`Media`,rank:1},low:{label:`Bassa`,rank:2}},D=[{id:`late`,label:`In ritardo`},{id:`today`,label:`Oggi`},{id:`week`,label:`Prossimi 7 giorni`},{id:`later`,label:`Più avanti`},{id:`none`,label:`Senza scadenza`}],O=7,k=14;function A(e,t){if(!e)return`none`;let n=a(t,e);return n<0?`late`:n===0?`today`:n<=7?`week`:`later`}function j(e,t=80){let n=String(e||``).split(`
`).map(e=>e.replace(/^[\s•-]+/,``).trim()).find(Boolean);return n?n.length>t?n.slice(0,t-1).trimEnd()+`…`:n:``}function M({tasks:e,reviews:t,sessions:n,exams:r},a){let o=i(a,O),s=i(a,k),c=e.filter(e=>!e.is_done).map(e=>({type:`task`,date:e.due_date,title:e.title,subject:e.subjects,priority:e.priority,task:e}));for(let e of t)e.status!==`pending`||e.due_date>o||c.push({type:`review`,date:e.due_date,title:e.program_items?.title||`Argomento`,subject:e.program_items?.subjects,href:`#ripassi`});for(let e of n){if(e.status!==`planned`||!e.planned_date||e.planned_date>o)continue;let t=(e.session_items||[]).map(e=>e.program_items?.title).filter(Boolean);c.push({type:`session`,date:e.planned_date,title:t.join(`, `)||j(e.notes)||`Sessione di studio`,subject:e.subjects,detail:e.planned_start?`ore ${e.planned_start.slice(0,5)}`:``,href:`#sessioni`})}for(let e of r){let t={type:`exam`,subject:e.subjects,href:`#esami`};for(let n of w(e,a))c.push({...t,date:n.exam_date,title:`Registra l’esito: ${e.title}`});if(e.status!==`passed`)for(let n of C(e,a))n.exam_date>s||c.push({...t,date:n.exam_date,title:e.title,detail:n.exam_time?`ore ${n.exam_time.slice(0,5)}`:``})}return c}var N=e=>E[e.priority]?.rank??E.medium.rank;function ne(e){return(t,n)=>{let r=(t.date||`9999`).localeCompare(n.date||`9999`);return t.date&&n.date&&t.date<e&&n.date<e?N(t)-N(n)||r:r||N(t)-N(n)}}function re({subjects:e,items:t,tasks:r,annotations:a,sessions:o,exams:s},c){let l=r.filter(e=>!e.is_done),u=new Set(l.map(e=>e.program_item_id).filter(Boolean)),d=new Set(l.map(e=>e.title)),f=te(s,c),p=i(c,-30);return e.map(e=>{let r=ee(t.filter(t=>t.subject_id===e.id)).map(e=>({node:e,pct:S(e)})),i=r.filter(e=>e.pct<100),s=(e,{node:t},n)=>({title:`${e} ${t.title}`,reason:n,itemId:t.id}),c=[...i.filter(e=>e.pct>0).map(e=>s(`Finire`,e,`fatto al ${e.pct}%`)),...r.filter(e=>e.pct===100&&e.node.status===`to_consolidate`).map(e=>s(`Consolidare`,e,`segnato come da consolidare`)),...i.filter(e=>e.pct===0).slice(0,1).map(e=>s(`Iniziare`,e,`prossimo nel programma`))].filter(e=>!u.has(e.itemId)),l=[...a.filter(t=>t.subject_id===e.id&&t.kind===`deepen`&&!t.is_resolved).map(e=>({text:j(e.content),reason:`dalle annotazioni`,itemId:e.program_item_id})),...o.filter(t=>t.subject_id===e.id&&t.difficulties&&n(t.started_at||t.created_at)>=p).map(e=>({text:j(e.difficulties),reason:`difficoltà in una sessione`,itemId:null}))].filter(e=>e.text).map(e=>({title:`Chiarire: ${e.text}`,reason:e.reason,itemId:e.itemId}));return{subject:e,suggestions:[...c.slice(0,2),...l,...c.slice(2)].filter(e=>!d.has(e.title)),total:r.length,missing:i.length,examDate:f.get(e.id)||null}}).filter(e=>e.suggestions.length).sort((e,t)=>(e.examDate||`9999`).localeCompare(t.examDate||`9999`))}var P=`sm-todos-view`,F=3,ie={review:`Ripasso`,session:`Sessione`,exam:`Esame`};function I(){return{title:``,subject_id:``,program_item_id:``,priority:`medium`,due_date:``,estimated_hours:``}}function L(){try{let e=JSON.parse(localStorage.getItem(P))||{};return{groupBy:e.groupBy===`subject`?`subject`:`when`,showOthers:e.showOthers!==!1}}catch{return{groupBy:`when`,showOthers:!0}}}function R({groupBy:e,showOthers:t}){localStorage.setItem(P,JSON.stringify({groupBy:e,showOthers:t}))}function z(e){let[,t,n]=e.split(`-`).map(Number);return`${n} ${d[t-1].slice(0,3).toLowerCase()}`}function B(e){return e<0?`In ritardo di ${-e} g`:e===0?`Oggi`:e===1?`Domani`:`Tra ${e} g`}function V(e){return`${Number(e.toFixed(1)).toLocaleString(`it-IT`)} h`}function H(e){return[...e.task_subitems||[]].sort((e,t)=>e.position-t.position)}function U(e){return e.reduce((e,t)=>e+Number(t.task?.estimated_hours||0),0)}async function W(e){e.innerHTML=`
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
  `;let n=e.querySelector(`#td-status`);try{let[r,i,a,o,s,l,u]=await Promise.all([g(),m(),c(),p().catch(()=>[]),t().catch(()=>[]),_().catch(()=>[]),f().catch(()=>[])]);if(!n.isConnected)return;let d={subjects:r,items:i,tasks:a,reviews:o,sessions:s,exams:l,annotations:u,...L(),filterSubject:`all`,openId:null,moreSuggestions:new Set,suggestionGroups:[],showDone:!1,draft:I(),error:``},h=e.querySelector(`.td-page`);h.querySelector(`#td-body`).hidden=!1,J(h,d),Q(h,d),ge(h,d),ye(h,d),_e(h,d)}catch(e){n.textContent=`Errore: `+e.message}}async function G(e,t,n){t.error=``;try{await n(),t.tasks=await c()}catch(e){t.error=`Errore: `+e.message}return Q(e,t),!t.error}function K(e){return Object.entries(E).map(([t,n])=>`<option value="${t}" ${t===e?`selected`:``}>${n.label}</option>`).join(``)}function q(e){let t=l();return[{label:`Oggi`,value:t},{label:`Domani`,value:i(t,1)},{label:`Tra una settimana`,value:i(t,7)},{label:`Nessuna`,value:``}].map(t=>`<button type="button" class="td-chip${t.value===(e||``)?` active`:``}" data-quick="${t.value}">${t.label}</button>`).join(``)}function J(e,t){let n=t.draft;e.querySelector(`#td-compose`).innerHTML=`
    <form id="td-form" class="td-form">
      <div class="td-form-main">
        <input type="text" name="title" value="${o(n.title)}" placeholder="Cosa devi fare?" aria-label="Nuova attività" required />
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
        <label>Ore stimate <input type="number" name="estimated_hours" value="${o(n.estimated_hours)}" min="0" max="999" step="0.5" placeholder="—" /></label>
      </div>
    </form>
  `}function Y(e){return o(e.filter(Boolean).join(` · `))}function X(e,t){if(!e.date)return``;let n=a(t,e.date);return`<span class="badge${n<0?` badge-late`:n===0?` td-badge-today`:``}" title="${o(z(e.date))}">${B(n)}</span>`}function ae(e,t){return`
    <a class="td-row td-other" href="${e.href}">
      <span class="td-mark"><span class="dot" style="background:${o(e.subject?.color||`#4f8cff`)}"></span></span>
      <span class="td-text">
        <strong>${o(e.title)}</strong>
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
            <input type="checkbox" data-sub-done="${e.id}" ${e.is_done?`checked`:``} aria-label="Passo fatto: ${o(e.title)}" />
            <input type="text" data-sub-title="${e.id}" value="${o(e.title)}" aria-label="Titolo del passo" />
            <button type="button" class="td-x" data-sub-del="${e.id}" aria-label="Elimina passo: ${o(e.title)}">✕</button>
          </div>`).join(``)}
        <form class="td-step" data-add-sub>
          <input type="text" name="title" placeholder="Dividi in passi più piccoli…" aria-label="Nuovo passo" required />
          <button type="submit" class="ghost">+ Passo</button>
        </form>
      </div>
      <label class="td-title-field">Titolo <input type="text" data-field="title" value="${o(e.title)}" /></label>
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
      ${n}/${t.length} passi${r?` · prossimo: ${o(r.title)}`:``}
    </small>
  `}function ce(e,t,n){let{task:r}=e,i=t.openId===r.id,a=Number(r.estimated_hours||0),s=r.program_items?.title,c=[r.subjects?.name||`Senza materia`,s!==r.title&&s,a>0&&`circa ${V(a)}`];return`
    <article class="td-item${i?` open`:``}" data-task="${r.id}" style="--c:${o(r.subjects?.color||`#4f8cff`)}">
      <div class="td-row">
        <span class="td-mark"><input type="checkbox" data-task-done aria-label="Fatto: ${o(r.title)}" /></span>
        <button type="button" class="td-text" data-toggle aria-expanded="${i}" title="Passi e dettagli">
          <strong>${o(r.title)}</strong>
          <small class="muted">${Y(c)}</small>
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
        ${e.color?`<span class="dot" style="background:${o(e.color)}"></span>`:``}${o(e.label)} <b>${e.n}</b>
      </button>`).join(``)}function de(e,t,n){let r=U(e.entries),i=e.id===`late`?e.entries.filter(e=>e.type===`task`).length:0;return`
    <section class="td-group${e.id===`late`?` is-late`:``}">
      <h2>
        ${e.color?`<span class="dot" style="background:${o(e.color)}"></span>`:``}${o(e.label)}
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
    ${e.error?`<p class="tt-err" role="alert">${o(e.error)}</p>`:``}
    ${i.map(t=>de(t,e,n)).join(``)||`<p class="muted td-empty">${a}</p>`}
  `}function pe(e,t,n){let{subject:r,suggestions:i}=e,s=t.moreSuggestions.has(r.id),c=s?i:i.slice(0,F),l=e.examDate?a(n,e.examDate):null,u=l===0?`esame oggi`:l===1?`esame domani`:`esame tra ${l} g`;return`
    <div class="td-sug" data-sug-subject="${r.id}">
      <div class="td-sug-head">
        <span class="dot" style="background:${o(r.color||`#4f8cff`)}"></span>
        <strong>${o(r.name)}</strong>
        <small class="muted">${Y([l!=null&&u,e.missing&&`${e.missing} di ${e.total} da completare`])}</small>
      </div>
      ${c.map((e,t)=>`
        <div class="td-sug-row">
          <span class="td-text"><span>${o(e.title)}</span><small class="muted">${o(e.reason)}</small></span>
          <button type="button" class="ghost" data-sug="${t}" title="Prepara l’attività" aria-label="Prepara l’attività: ${o(e.title)}">+</button>
        </div>`).join(``)}
      ${i.length>F?`<button type="button" class="home-ann-more" data-sug-more>${s?`Mostra meno`:`Mostra tutti (${i.length})`}</button>`:``}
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
            <input type="checkbox" data-task-done checked aria-label="Riapri: ${o(e.title)}" title="Togli la spunta per riaprirla" />
            <span class="td-text"><span>${o(e.title)}</span><small class="muted">${Y([e.subjects?.name,e.due_date&&`scadenza ${z(e.due_date)}`])}</small></span>
            <button type="button" class="td-x" data-task-del aria-label="Elimina: ${o(e.title)}">✕</button>
          </div>`).join(``)||`<p class="muted">Ancora nessuna.</p>`}
    </details>
  `}function Z(e,t,n){let r=e=>t.filter(t=>A(t.date,n)===e).length,i=r(`late`),a=r(`today`),o=i+a;e.querySelector(`#td-status`).textContent=o?`${o} ${o===1?`cosa`:`cose`} da fare entro oggi`:`Niente in scadenza oggi`;let s=e.querySelector(`#td-stats`);s.hidden=!1,s.innerHTML=`
    <span><strong class="${i?`home-warn`:``}">${i}</strong> in ritardo</span>
    <span><strong>${a}</strong> per oggi</span>
    <span><strong>${r(`week`)}</strong> nei prossimi 7 giorni</span>
    <span><strong>${V(U(t))}</strong> di attività aperte</span>
  `}function Q(e,t){let n=l(),r=M(t,n);t.suggestionGroups=re(t,n),Z(e,r,n),y(`cose-da-fare`,t),e.querySelector(`#td-list`).innerHTML=fe(t,r,n),e.querySelector(`#td-suggest`).innerHTML=me(t,n),e.querySelector(`#td-done`).innerHTML=he(t)}function ge(t,n){let r=t.querySelector(`#td-compose`),i=()=>r.querySelectorAll(`[data-quick]`).forEach(e=>e.classList.toggle(`active`,e.dataset.quick===n.draft.due_date));r.addEventListener(`input`,e=>{let{name:t,value:a}=e.target;if(n.draft[t]=a,t===`due_date`&&i(),t===`subject_id`){n.draft.program_item_id=``;let e=r.querySelector(`[name="program_item_id"]`);e.disabled=!a,e.innerHTML=b(n.items,a,``)}}),r.addEventListener(`click`,e=>{let t=e.target.closest(`[data-quick]`);t&&(n.draft.due_date=t.dataset.quick,r.querySelector(`[name="due_date"]`).value=t.dataset.quick,i())}),r.addEventListener(`submit`,async i=>{i.preventDefault();let a=n.draft,o=a.title.trim();if(!o)return;let s=r.querySelector(`[type="submit"]`);s.disabled=!0;let c=await G(t,n,()=>e({title:o,subject_id:a.subject_id||null,program_item_id:a.program_item_id||null,priority:a.priority,due_date:a.due_date||null,estimated_hours:parseFloat(a.estimated_hours)||0}));s.disabled=!1,c&&(n.draft=I(),J(t,n),r.querySelector(`[name="title"]`).focus())})}function _e(e,t){e.querySelector(`#td-suggest`).addEventListener(`click`,n=>{let r=n.target.closest(`button`);if(!r)return;let{sugSubject:i}=r.closest(`[data-sug-subject]`).dataset;if(`sugMore`in r.dataset){t.moreSuggestions.delete(i)||t.moreSuggestions.add(i),Q(e,t);return}let a=t.suggestionGroups.find(e=>e.subject.id===i).suggestions[r.dataset.sug];t.draft={...I(),title:a.title,subject_id:i,program_item_id:a.itemId||``},J(e,t);let o=e.querySelector(`#td-compose`);o.querySelector(`[name="title"]`).focus({preventScroll:!0}),o.scrollIntoView({block:`center`})})}async function $(e,t){await s(e.id,{is_done:t});for(let n of e.task_subitems||[])n.is_done!==t&&await h(n.id,{is_done:t})}function ve(e,t){return e===`estimated_hours`?{estimated_hours:parseFloat(t)||0}:e===`subject_id`?{subject_id:t||null,program_item_id:null}:{[e]:t||null}}function ye(e,t){let n=e.querySelector(`#td-list`),i=e.querySelector(`#td-done`),a=e=>t.tasks.find(t=>t.id===e.closest(`[data-task]`)?.dataset.task),o=n=>G(e,t,n),c=async e=>{await T(`Eliminare «${e.title}»?`)&&o(()=>u(e.id))},d=()=>{let e=l(),n=t.tasks.filter(n=>!n.is_done&&n.due_date&&n.due_date<e&&(t.filterSubject===`all`||(n.subject_id||`none`)===t.filterSubject));o(()=>Promise.all(n.map(t=>s(t.id,{due_date:e}))))};n.addEventListener(`click`,i=>{let u=i.target.closest(`button`);if(!u)return;let f=a(u),{group:p,filter:m,quick:h,subDel:g}=u.dataset;p?(t.groupBy=p,R(t),Q(e,t)):m?(t.filterSubject=m,Q(e,t)):`toggle`in u.dataset?(t.openId=t.openId===f.id?null:f.id,Q(e,t),n.querySelector(`[data-task="${f.id}"] .td-text`)?.focus({preventScroll:!0})):h===void 0?`moveToday`in u.dataset?o(()=>s(f.id,{due_date:l()})):`moveAll`in u.dataset?d():g?o(()=>r(g)):`taskDel`in u.dataset&&c(f):o(()=>s(f.id,{due_date:h||null}))}),n.addEventListener(`change`,n=>{let r=n.target,i=a(r),{field:c,subDone:l,subTitle:u}=r.dataset;if(`others`in r.dataset)t.showOthers=r.checked,R(t),Q(e,t);else if(`taskDone`in r.dataset)o(()=>$(i,r.checked));else if(c){let e=r.value.trim();c===`title`&&!e?r.value=i.title:o(()=>s(i.id,ve(c,e)))}else if(l){let{checked:e}=r,t=i.task_subitems.every(t=>t.id===l?e:t.is_done);o(async()=>{await h(l,{is_done:e}),t!==i.is_done&&await s(i.id,{is_done:t})})}else if(u){let e=r.value.trim();e?o(()=>h(u,{title:e})):r.value=i.task_subitems.find(e=>e.id===u).title}}),n.addEventListener(`submit`,async e=>{e.preventDefault();let t=a(e.target),r=e.target.elements.title.value.trim();if(!r)return;let i=Math.max(-1,...(t.task_subitems||[]).map(e=>e.position))+1;await o(()=>v(t.id,{title:r,position:i}))&&n.querySelector(`[data-task="${t.id}"] [data-add-sub] input`)?.focus()}),i.addEventListener(`change`,e=>{let t=a(e.target);t&&o(()=>$(t,e.target.checked))}),i.addEventListener(`click`,e=>{let t=e.target.closest(`[data-task-del]`);t&&c(a(t))}),i.addEventListener(`toggle`,e=>{t.showDone=e.target.open},!0)}export{W as renderTodos};