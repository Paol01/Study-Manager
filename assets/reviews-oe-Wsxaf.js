import{$t as e,Et as t,Ht as n,I as r,L as i,Vt as a,Z as o,Zt as s,_t as c,bt as l,gt as u,it as d,kt as f,lt as p,m,nt as h,r as g,tn as _,tt as v,vt as y,w as b}from"./index-CEX9TA-x.js";import{n as x}from"./calculations-BiiBCiSM.js";import{d as S}from"./daily-BRyJ3Rvd.js";import{i as C,o as ee,r as w,t as T}from"./confirm-DPdcaec5.js";import{a as te,c as ne,i as E,l as D,n as O,o as k,s as A,t as j}from"./reviews-B8dcTnsq.js";import{n as M,r as N,t as P}from"./points-Ce29lQ4h.js";var F=[{id:`theory`,label:`Ripasso teorico`,short:`Teoria`},{id:`exercises`,label:`Consolidamento tramite esercizi`,short:`Esercizi`}],I=6,L=5,R=14,z=[`dom`,`lun`,`mar`,`mer`,`gio`,`ven`,`sab`];function B(e){let t=new Date;return t.setDate(t.getDate()+e),ee(t.getFullYear(),t.getMonth(),t.getDate())}function V(e){let t=new Date,n=new Date(t.getFullYear(),t.getMonth(),t.getDate(),12,0,0),r=new Date(e+`T12:00:00`);return Math.round((r-n)/864e5)}function H(e){if(!e)return``;let[t,n,r]=e.split(`-`).map(Number);return`${r} ${w[n-1].slice(0,3).toLowerCase()} ${t}`}function U(e){let[,t,n]=e.split(`-`).map(Number);return`${n} ${w[t-1].slice(0,3).toLowerCase()}`}function W(e){return F.map(t=>`<option value="${t.id}" ${t.id===e?`selected`:``}>${t.label}</option>`).join(``)}function G(e){return x.find(t=>t.id===e)?.label||e}async function K(e){e.innerHTML=`
    <main class="rev-page">
      <div class="bento-grid">
        <section class="card bento-hero">
          <div class="bento-hero-inner">
            <div class="bento-hero-left">
              <div class="bento-date-badge st-hero-badge">Ripassi</div>
              <div class="bento-hero-sub"><span id="rev-status" class="muted">Caricamento…</span></div>
            </div>
            <div class="pill stats" id="rev-stats" hidden></div>
          </div>
        </section>
        <div id="rev-body"></div>
      </div>
    </main>
  `;let t=e.querySelector(`#rev-status`),n=e.querySelector(`#rev-body`);try{let{data:{session:t}}=await _.auth.getSession(),r={userId:t?.user?.id,subjects:[],items:[],selections:[],reviews:[],sessions:[],exams:[],annotations:[],points:[],showAllSuggestions:!1,previewPlan:!1,intervals:{low:1,mid:3,high:7},addSubjectId:``,error:``};await q(r),$(e,n,r)}catch(e){t.textContent=`Errore: `+e.message}}async function q(e){let[n,r,i,a,s,f,m,g,_]=await Promise.all([h(),v(),c(),y(),l().catch(()=>[]),p().catch(()=>[]),d().catch(()=>[]),u().catch(()=>[]),e.userId?o(e.userId).catch(()=>null):Promise.resolve(null)]);e.intervals={low:_?.review_interval_low??1,mid:_?.review_interval_mid??3,high:_?.review_interval_high??7};let b=!1;for(let n of i)!n.first_review_generated&&n.program_items&&await t(n.program_item_id,n.program_items.status,e.intervals.low)&&(b=!0);e.subjects=n,e.sessions=s,e.exams=f,e.annotations=m,e.points=g,e.items=r,e.selections=b?await c():i,e.reviews=b?await y():a,!e.addSubjectId&&n.length&&(e.addSubjectId=n[0].id)}function J(e,t){let n=t.reviews.filter(e=>e.status===`pending`),r=t.reviews.filter(e=>e.status===`completed`&&e.rating!=null),i=n.map(e=>V(e.due_date)),a=i.filter(e=>e<0).length,o=i.filter(e=>e===0).length,s=i.filter(e=>e>0&&e<=7).length,c=r.length?(r.reduce((e,t)=>e+t.rating,0)/r.length).toFixed(1):`—`,l=a+o;e.querySelector(`#rev-status`).textContent=l?`${l} ${l===1?`ripasso`:`ripassi`} da fare oggi`:`Sei in pari: niente da ripassare oggi`;let u=e.querySelector(`#rev-stats`);u.hidden=!1,u.innerHTML=`
    <span><strong class="${a?`home-warn`:``}">${a}</strong> in ritardo</span>
    <span><strong>${o}</strong> per oggi</span>
    <span><strong>${s}</strong> nei prossimi 7 giorni</span>
    <span><strong>${c}</strong> voto medio</span>
  `}function Y(e){let t=B(0),n=O(e),r=ne(e.reviews,t),i=A(D({items:e.items,selections:e.selections,exams:e.exams,eligible:g,index:n,today:t}),r,t),a=P(e.points);return{today:t,index:n,load:r,suggestions:i,pointsOf:t=>M(t,e.items,a),examDates:te(e.exams,t)}}function X(e,t,n,{today:r,index:i,load:a,examDates:o}){let s=o.get(e.program_items?.subject_id),{date:c,days:l,why:u}=k({review:e,rating:t,index:i,load:a,examDate:s,intervals:n.intervals,today:r});return{date:c,text:`Prossimo ripasso: ${H(c)} (tra ${l} g)${u?` · ${u}`:``}`}}function Z(e){return e?`
    <span class="rev-memory${e.pct<70?` low`:e.pct<85?` mid`:``}" title="Stima in base a quando l’hai studiato o ripassato, ai voti e allo stato">
      <span class="rev-memory-bar"><i style="width:${e.pct}%"></i></span>
      Memoria ~${e.pct}%
    </span>
  `:``}function re(t,n){let{today:r,suggestions:i,examDates:a}=n,o=new Map(t.subjects.map(e=>[e.id,e])),s=t.reviews.filter(e=>e.status===`pending`);return`
    <div class="rev-agenda">
      ${Array.from({length:R},(n,c)=>{let l=S(r,c),u=s.filter(e=>(e.due_date<r?r:e.due_date)===l).map(e=>({color:e.program_items?.subjects?.color,title:e.program_items?.title,ghost:!1}));if(t.previewPlan)for(let e of i)e.due_date===l&&u.push({color:o.get(e.item.subject_id)?.color,title:e.item.title,ghost:!0});let d=[...a].filter(([,e])=>e===l).map(([e])=>o.get(e)?.name||`Esame`),f=[...d.map(e=>`Esame: ${e}`),...u.map(e=>e.title)].filter(Boolean).join(`
`);return`
          <div class="rev-day${c===0?` is-today`:``}${d.length?` has-exam`:``}" title="${e(f||`Nessun ripasso`)}">
            <small class="muted">${c===0?`oggi`:z[new Date(l+`T12:00:00`).getDay()]}</small>
            <strong>${Number(l.slice(8))}</strong>
            <span class="rev-day-dots">${u.map(t=>`<i class="${t.ghost?`ghost-dot`:``}" style="--c:${e(t.color||`#4f8cff`)}"></i>`).join(``)}</span>
            ${d.length?`<small class="rev-day-exam">Esame</small>`:``}
          </div>
        `}).join(``)}
    </div>
  `}function ie(t,n){let{suggestions:r}=n,i=new Map(t.subjects.map(e=>[e.id,e]));if(!r.length)return`<p class="muted">Tutto ciò che hai studiato è già nei ripassi. I nuovi argomenti compaiono dopo una sessione di studio o quando li segni come «Studiato».</p>`;let a=t.showAllSuggestions?r:r.slice(0,L),o=r.reduce((e,t)=>t.due_date>e?t.due_date:e,``);return`
    ${t.previewPlan?`<div class="rev-plan">
            <p><strong>${r.length} ripassi</strong>, distribuiti fino al ${U(o)}. Li vedi in anteprima nel calendario qui sopra.</p>
            <div class="row">
              <button type="button" data-plan-confirm>Conferma</button>
              <button type="button" class="ghost" data-plan-toggle>Annulla</button>
            </div>
          </div>`:``}
    <div class="rev-list">
      ${a.map(t=>{let r=i.get(t.item.subject_id);return`
            <div class="rev-row">
              <span class="dot" style="background:${e(r?.color||`#4f8cff`)}"></span>
              <div class="rev-info">
                <strong>${e(t.item.title)}</strong>
                <span class="muted">${e([r?.name,...t.reasons].filter(Boolean).join(` · `))}</span>
                ${Z(t.memory)}
              </div>
              <button type="button" class="ghost" data-suggest-add="${t.item.id}" title="Metti nei ripassi">+ ${t.due_date===n.today?`Oggi`:U(t.due_date)}</button>
            </div>
          `}).join(``)}
    </div>
    ${r.length>L?`<button type="button" class="home-ann-more" data-suggest-more>${t.showAllSuggestions?`Mostra meno`:`Mostra tutti (${r.length})`}</button>`:``}
  `}function ae(e){return e<0?`In ritardo di ${Math.abs(e)} g`:e===0?`Oggi`:e===1?`Domani`:`Tra ${e} g`}function oe(t,n,r){let i=V(t.due_date),a=t.program_items?.subjects,o=F.find(e=>e.id===t.review_type),{index:s,today:c}=r,l=t.program_items?E(t.program_items,s,c):null,u=s.reviewsOf(t.program_item_id).at(-1)?.date||C(t.created_at),d=s.sessionsOf(t.program_item_id).filter(e=>e.rating!=null&&e.date>u).at(-1),f=[a?.name,o?.short,n.length?`Voti precedenti: ${n.join(`, `)}`:`Primo ripasso`].filter(Boolean);return`
    <article class="rev-card" style="--c:${e(a?.color||`#4f8cff`)}">
      <div class="rev-head">
        <div class="rev-info">
          <strong>${e(t.program_items?.title||`Argomento`)}</strong>
          <span class="muted">${e(f.join(` · `))}</span>
          ${Z(l)}
        </div>
        <span class="badge${i<0?` badge-late`:``}" title="Previsto per il ${e(H(t.due_date))}">${ae(i)}</span>
      </div>
      ${d?`<div class="rev-hint">
              <span>L’hai già studiato il ${U(d.date)} in una sessione, con ${d.rating}/5.</span>
              <button type="button" class="ghost" data-rev-use="${d.rating}">Usa questo voto</button>
            </div>`:``}
      ${N(r.pointsOf(t.program_item_id),t.program_item_id)}
      <form class="rev-complete-form" data-rev-complete="${t.id}">
        <fieldset class="rev-rate">
          <legend class="muted">Com'è andata?</legend>
          ${j.map(e=>`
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
      </form>
      <details class="rev-more">
        <summary>Sposta o modifica</summary>
        <div class="rev-controls">
          <input type="date" data-rev-date="${t.id}" value="${t.due_date}" aria-label="Data ripasso" />
          <select data-rev-type="${t.id}" aria-label="Tipologia">${W(t.review_type)}</select>
          <button type="button" class="ghost" data-rev-del="${t.id}">Elimina</button>
        </div>
      </details>
    </article>
  `}function se(t,n){let r=t.program_items,i=r?.subjects,a=g.has(r?.status),o=!n&&t.first_review_generated,s=n?`${V(n.due_date)<0?`In ritardo dal`:`Prossimo:`} ${U(n.due_date)}`:o?`Nessun ripasso in programma`:a?`Pronto`:`In attesa: ora è «${G(r?.status)}»`;return`
    <div class="rev-row">
      <span class="dot" style="background:${e(i?.color||`#4f8cff`)}"></span>
      <div class="rev-info">
        <strong>${e(r?.title||`Argomento`)}</strong>
        <span class="muted">${i?`${e(i.name)} · `:``}${e(s)}</span>
      </div>
      ${o?`<button type="button" class="ghost" data-sel-plan="${t.id}">Programma</button>`:``}
      <select data-sel-type="${t.id}" aria-label="Tipo predefinito" title="Tipo predefinito">
        ${F.map(e=>`<option value="${e.id}" ${e.id===t.review_type?`selected`:``}>${e.short}</option>`).join(``)}
      </select>
      <button type="button" class="ghost" data-sel-del="${t.program_item_id}" title="Rimuovi" aria-label="Rimuovi selezione">✕</button>
    </div>
  `}function Q(t){let n=t.program_items?.subjects,r=F.find(e=>e.id===t.review_type)?.short||t.review_type;return`
    <div class="rev-row">
      <span class="dot" style="background:${e(n?.color||`#4f8cff`)}"></span>
      <div class="rev-info">
        <strong>${e(t.program_items?.title||`Argomento`)}</strong>
        <span class="muted">${n?`${e(n.name)} · `:``}${e(r)} · ${H(C(t.completed_at||t.due_date))}</span>
        ${t.notes?`<small>${e(t.notes)}</small>`:``}
      </div>
      ${t.rating?`<span class="badge">${t.rating}/5</span>`:``}
    </div>
  `}function $(t,o,c){J(t,c);let l=Y(c),u=c.reviews.filter(e=>e.status===`pending`).sort((e,t)=>e.due_date.localeCompare(t.due_date)),d=c.reviews.filter(e=>e.status===`completed`).sort((e,t)=>(t.completed_at||t.due_date).localeCompare(e.completed_at||e.due_date)),p=[{title:`In ritardo`,reviews:u.filter(e=>V(e.due_date)<0)},{title:`Oggi`,reviews:u.filter(e=>V(e.due_date)===0)},{title:`Prossimi`,reviews:u.filter(e=>V(e.due_date)>0)}].filter(e=>e.reviews.length),h=new Map;for(let e of[...d].reverse()){if(e.rating==null)continue;let t=h.get(e.program_item_id)||[];t.push(e.rating),h.set(e.program_item_id,t)}let _=new Set(c.selections.map(e=>e.program_item_id)),v=c.items.filter(e=>e.subject_id===c.addSubjectId&&!_.has(e.id)),y=[[`Già studiati`,v.filter(e=>g.has(e.status))],[`Non ancora studiati`,v.filter(e=>!g.has(e.status))]].filter(([,e])=>e.length);o.innerHTML=`
    ${c.error?`<p class="muted tt-err">${e(c.error)}</p>`:``}
    <section class="card rev-agenda-card">
      <h2>Prossime due settimane</h2>
      ${re(c,l)}
    </section>
    <div class="bento-main-split">
      <div class="bento-col">
        <section class="card">
          <h2>Da ripassare</h2>
          ${p.length?p.map(e=>`
                <h3 class="rev-group">${e.title} (${e.reviews.length})</h3>
                <div class="stack">
                  ${e.reviews.map(e=>oe(e,(h.get(e.program_item_id)||[]).slice(-5),l)).join(``)}
                </div>`).join(``):`<p class="muted">Nessun ripasso programmato. Parti dai suggerimenti qui accanto.</p>`}
        </section>
      </div>

      <div class="bento-col">
        <section class="card">
          <div class="home-ov-head">
            <h2>Suggeriti per te${l.suggestions.length?` (${l.suggestions.length})`:``}</h2>
            ${l.suggestions.length>1&&!c.previewPlan?`<button type="button" class="ghost rev-plan-btn" data-plan-toggle>Pianifica tutti</button>`:``}
          </div>
          <p class="muted rev-desc">Argomenti studiati nelle sessioni o segnati come «Studiato» che non stai ancora ripassando, dal più urgente. Non più di 4 ripassi al giorno, se c’è spazio prima dell’esame.</p>
          ${ie(c,l)}
        </section>

        <section class="card">
          <h2>Argomenti seguiti (${c.selections.length})</h2>
          <p class="muted rev-desc">Il primo ripasso si crea da solo quando l’argomento è almeno «Studiato».</p>
          ${c.selections.length?`<div class="rev-list">
                  ${c.selections.map(e=>se(e,u.find(t=>t.program_item_id===e.program_item_id))).join(``)}
                </div>`:`<p class="muted">Nessun argomento selezionato.</p>`}
          <details class="rev-more" ${c.addOpen?`open`:``}>
            <summary>Aggiungi un argomento a mano</summary>
          <form id="rev-add-sel" class="rev-add-form">
            <select name="subject_id" id="rev-add-subj" aria-label="Materia">
              ${c.subjects.length?c.subjects.map(t=>`<option value="${t.id}" ${t.id===c.addSubjectId?`selected`:``}>${e(t.name)}</option>`).join(``):`<option value="">Nessuna materia</option>`}
            </select>
            <select name="program_item_id" aria-label="Argomento" required>
              ${y.length?y.map(([t,n])=>`
                    <optgroup label="${t}">
                      ${n.map(t=>`<option value="${t.id}">${e(t.title)} (${G(t.status)})</option>`).join(``)}
                    </optgroup>`).join(``):`<option value="">Nessun argomento disponibile</option>`}
            </select>
            <select name="review_type" aria-label="Tipologia">${W(`theory`)}</select>
            <button type="submit" ${v.length?``:`disabled`}>Aggiungi</button>
          </form>
          </details>
        </section>

        <section class="card">
          <h2>Storico (${d.length})</h2>
          ${d.length?`<div class="rev-list">${d.slice(0,I).map(Q).join(``)}</div>`:`<p class="muted">Nessun ripasso completato finora.</p>`}
          ${d.length>I?`<details class="rev-more">
                  <summary>Mostra i precedenti</summary>
                  <div class="rev-list">${d.slice(I,30).map(Q).join(``)}</div>
                </details>`:``}
        </section>
      </div>
    </div>
  `;let x=async e=>{try{await e(),await q(c),c.error=``}catch(e){c.error=`Errore: `+e.message}$(t,o,c)},S=e=>({program_item_id:e.item.id,review_type:e.type,due_date:e.due_date});o.querySelectorAll(`[data-suggest-add]`).forEach(e=>e.addEventListener(`click`,()=>{let t=l.suggestions.find(t=>t.item.id===e.dataset.suggestAdd);e.disabled=!0,x(()=>f([S(t)]))})),o.querySelector(`[data-suggest-more]`)?.addEventListener(`click`,()=>{c.showAllSuggestions=!c.showAllSuggestions,$(t,o,c)}),o.querySelectorAll(`[data-plan-toggle]`).forEach(e=>e.addEventListener(`click`,()=>{c.previewPlan=!c.previewPlan,$(t,o,c)})),o.querySelector(`[data-plan-confirm]`)?.addEventListener(`click`,e=>{e.target.disabled=!0,x(async()=>{await f(l.suggestions.map(S)),c.previewPlan=!1})}),o.querySelectorAll(`[data-rev-use]`).forEach(e=>e.addEventListener(`click`,()=>e.closest(`.rev-card`).querySelector(`input[name="rating"][value="${e.dataset.revUse}"]`).click())),o.querySelector(`#rev-add-subj`).addEventListener(`change`,e=>{c.addSubjectId=e.target.value,c.addOpen=!0,$(t,o,c)}),o.querySelector(`#rev-add-sel`).addEventListener(`submit`,e=>{e.preventDefault();let t=e.target;t.program_item_id.value&&x(()=>s(t.program_item_id.value,t.review_type.value))}),o.querySelectorAll(`[data-sel-type]`).forEach(e=>e.addEventListener(`change`,()=>x(()=>n(e.dataset.selType,{review_type:e.value})))),o.querySelectorAll(`[data-sel-plan]`).forEach(e=>e.addEventListener(`click`,()=>{let t=c.selections.find(t=>t.id===e.dataset.selPlan);e.disabled=!0,x(()=>m({selection_id:t.id,program_item_id:t.program_item_id,review_type:t.review_type,due_date:B(c.intervals.low),status:`pending`}))})),o.querySelectorAll(`[data-sel-del]`).forEach(e=>e.addEventListener(`click`,async()=>{await T(`Rimuovere questo argomento dalla selezione dei ripassi?`)&&x(()=>i(e.dataset.selDel))})),o.querySelectorAll(`[data-rev-date]`).forEach(e=>e.addEventListener(`change`,()=>{e.value&&x(()=>a(e.dataset.revDate,{due_date:e.value}))})),o.querySelectorAll(`[data-rev-type]`).forEach(e=>e.addEventListener(`change`,()=>x(()=>a(e.dataset.revType,{review_type:e.value})))),o.querySelectorAll(`[data-rev-del]`).forEach(e=>e.addEventListener(`click`,async()=>{await T(`Eliminare questo ripasso? L’argomento resterà senza ripassi in programma.`)&&x(()=>r(e.dataset.revDel))})),o.querySelectorAll(`[data-rev-complete]`).forEach(e=>{let t=c.reviews.find(t=>t.id===e.dataset.revComplete);e.addEventListener(`change`,()=>{e.rating.value&&(e.querySelector(`[data-rev-next]`).textContent=X(t,Number(e.rating.value),c,l).text)}),e.addEventListener(`submit`,n=>{n.preventDefault();let r=Number(e.rating.value),i=e.notes.value.trim()||null;e.querySelector(`button[type="submit"]`).disabled=!0,x(()=>b(t,{rating:r,notes:i,nextDate:X(t,r,c,l).date}))})})}export{K as renderReviews};