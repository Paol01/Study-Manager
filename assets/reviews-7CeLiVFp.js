import{Et as e,H as t,Ot as n,Pt as r,Rt as i,Tt as a,U as o,Xt as s,Zt as c,cn as l,ct as u,dt as d,gt as f,it as p,j as m,lt as h,on as g,u as _,un as v,wt as y,x as b}from"./index-DPqLTEfg.js";import{n as x}from"./calculations-BiiBCiSM.js";import{d as S}from"./daily-VoIvH0LI.js";import{i as C,o as ee,r as w,t as T}from"./confirm-DoTiNOz6.js";import{a as te,c as ne,i as E,l as D,n as O,o as k,s as A,t as j}from"./reviews-Ca7tYJRx.js";import{n as M,r as N,t as P}from"./points-DdxGfNYf.js";var F=[{id:`theory`,label:`Ripasso teorico`,short:`Teoria`},{id:`exercises`,label:`Consolidamento tramite esercizi`,short:`Esercizi`}],I=6,L=5,R=14,z=[`dom`,`lun`,`mar`,`mer`,`gio`,`ven`,`sab`];function B(e){let t=new Date;return t.setDate(t.getDate()+e),ee(t.getFullYear(),t.getMonth(),t.getDate())}function V(e){let t=new Date,n=new Date(t.getFullYear(),t.getMonth(),t.getDate(),12,0,0),r=new Date(e+`T12:00:00`);return Math.round((r-n)/864e5)}function H(e){if(!e)return``;let[t,n,r]=e.split(`-`).map(Number);return`${r} ${w[n-1].slice(0,3).toLowerCase()} ${t}`}function U(e){let[,t,n]=e.split(`-`).map(Number);return`${n} ${w[t-1].slice(0,3).toLowerCase()}`}function W(e){return F.map(t=>`<option value="${t.id}" ${t.id===e?`selected`:``}>${t.label}</option>`).join(``)}function G(e){return x.find(t=>t.id===e)?.label||e}async function K(e){e.innerHTML=`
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
  `;let t=e.querySelector(`#rev-status`),n=e.querySelector(`#rev-body`);try{let{data:{session:t}}=await v.auth.getSession(),r={userId:t?.user?.id,subjects:[],items:[],selections:[],reviews:[],sessions:[],exams:[],annotations:[],points:[],showAllSuggestions:!1,previewPlan:!1,intervals:{low:1,mid:3,high:7},addSubjectId:``,error:``};await q(r),$(e,n,r)}catch(e){t.textContent=`Errore: `+e.message}}async function q(t){let[i,o,s,c,l,m,g,_,v]=await Promise.all([h(),u(),a(),e(),n().catch(()=>[]),f().catch(()=>[]),d().catch(()=>[]),y().catch(()=>[]),t.userId?p(t.userId).catch(()=>null):Promise.resolve(null)]);t.intervals={low:v?.review_interval_low??1,mid:v?.review_interval_mid??3,high:v?.review_interval_high??7};let b=!1;for(let e of s)!e.first_review_generated&&e.program_items&&await r(e.program_item_id,e.program_items.status,t.intervals.low)&&(b=!0);t.subjects=i,t.sessions=l,t.exams=m,t.annotations=g,t.points=_,t.items=o,t.selections=b?await a():s,t.reviews=b?await e():c,!t.addSubjectId&&i.length&&(t.addSubjectId=i[0].id)}function J(e,t){let n=t.reviews.filter(e=>e.status===`pending`),r=t.reviews.filter(e=>e.status===`completed`&&e.rating!=null),i=n.map(e=>V(e.due_date)),a=i.filter(e=>e<0).length,o=i.filter(e=>e===0).length,s=i.filter(e=>e>0&&e<=7).length,c=r.length?(r.reduce((e,t)=>e+t.rating,0)/r.length).toFixed(1):`—`,l=a+o;e.querySelector(`#rev-status`).textContent=l?`${l} ${l===1?`ripasso`:`ripassi`} da fare oggi`:`Sei in pari: niente da ripassare oggi`;let u=e.querySelector(`#rev-stats`);u.hidden=!1,u.innerHTML=`
    <span><strong class="${a?`home-warn`:``}">${a}</strong> in ritardo</span>
    <span><strong>${o}</strong> per oggi</span>
    <span><strong>${s}</strong> nei prossimi 7 giorni</span>
    <span><strong>${c}</strong> voto medio</span>
  `}function Y(e){let t=B(0),n=O(e),r=ne(e.reviews,t),i=A(D({items:e.items,selections:e.selections,exams:e.exams,eligible:_,index:n,today:t}),r,t),a=P(e.points);return{today:t,index:n,load:r,suggestions:i,pointsOf:t=>M(t,e.items,a),examDates:te(e.exams,t)}}function X(e,t,n,{today:r,index:i,load:a,examDates:o}){let s=o.get(e.program_items?.subject_id),{date:c,days:l,why:u}=k({review:e,rating:t,index:i,load:a,examDate:s,intervals:n.intervals,today:r});return{date:c,text:`Prossimo ripasso: ${H(c)} (tra ${l} g)${u?` · ${u}`:``}`}}function Z(e){return e?`
    <span class="rev-memory${e.pct<70?` low`:e.pct<85?` mid`:``}" title="Stima in base a quando l’hai studiato o ripassato, ai voti e allo stato">
      <span class="rev-memory-bar"><i style="width:${e.pct}%"></i></span>
      Memoria ~${e.pct}%
    </span>
  `:``}function re(e,t){let{today:n,suggestions:r,examDates:i}=t,a=new Map(e.subjects.map(e=>[e.id,e])),o=e.reviews.filter(e=>e.status===`pending`);return`
    <div class="rev-agenda">
      ${Array.from({length:R},(t,s)=>{let c=S(n,s),u=o.filter(e=>(e.due_date<n?n:e.due_date)===c).map(e=>({color:e.program_items?.subjects?.color,title:e.program_items?.title,ghost:!1}));if(e.previewPlan)for(let e of r)e.due_date===c&&u.push({color:a.get(e.item.subject_id)?.color,title:e.item.title,ghost:!0});let d=[...i].filter(([,e])=>e===c).map(([e])=>a.get(e)?.name||`Esame`),f=[...d.map(e=>`Esame: ${e}`),...u.map(e=>e.title)].filter(Boolean).join(`
`);return`
          <div class="rev-day${s===0?` is-today`:``}${d.length?` has-exam`:``}" title="${l(f||`Nessun ripasso`)}">
            <small class="muted">${s===0?`oggi`:z[new Date(c+`T12:00:00`).getDay()]}</small>
            <strong>${Number(c.slice(8))}</strong>
            <span class="rev-day-dots">${u.map(e=>`<i class="${e.ghost?`ghost-dot`:``}" style="--c:${l(e.color||`#4f8cff`)}"></i>`).join(``)}</span>
            ${d.length?`<small class="rev-day-exam">Esame</small>`:``}
          </div>
        `}).join(``)}
    </div>
  `}function ie(e,t){let{suggestions:n}=t,r=new Map(e.subjects.map(e=>[e.id,e]));if(!n.length)return`<p class="muted">Tutto ciò che hai studiato è già nei ripassi. I nuovi argomenti compaiono dopo una sessione di studio o quando li segni come «Studiato».</p>`;let i=e.showAllSuggestions?n:n.slice(0,L),a=n.reduce((e,t)=>t.due_date>e?t.due_date:e,``);return`
    ${e.previewPlan?`<div class="rev-plan">
            <p><strong>${n.length} ripassi</strong>, distribuiti fino al ${U(a)}. Li vedi in anteprima nel calendario qui sopra.</p>
            <div class="row">
              <button type="button" data-plan-confirm>Conferma</button>
              <button type="button" class="ghost" data-plan-toggle>Annulla</button>
            </div>
          </div>`:``}
    <div class="rev-list">
      ${i.map(e=>{let n=r.get(e.item.subject_id);return`
            <div class="rev-row">
              <span class="dot" style="background:${l(n?.color||`#4f8cff`)}"></span>
              <div class="rev-info">
                <strong>${l(e.item.title)}</strong>
                <span class="muted">${l([n?.name,...e.reasons].filter(Boolean).join(` · `))}</span>
                ${Z(e.memory)}
              </div>
              <button type="button" class="ghost" data-suggest-add="${e.item.id}" title="Metti nei ripassi">+ ${e.due_date===t.today?`Oggi`:U(e.due_date)}</button>
            </div>
          `}).join(``)}
    </div>
    ${n.length>L?`<button type="button" class="home-ann-more" data-suggest-more>${e.showAllSuggestions?`Mostra meno`:`Mostra tutti (${n.length})`}</button>`:``}
  `}function ae(e){return e<0?`In ritardo di ${Math.abs(e)} g`:e===0?`Oggi`:e===1?`Domani`:`Tra ${e} g`}function oe(e,t,n){let r=V(e.due_date),i=e.program_items?.subjects,a=F.find(t=>t.id===e.review_type),{index:o,today:s}=n,c=e.program_items?E(e.program_items,o,s):null,u=o.reviewsOf(e.program_item_id).at(-1)?.date||C(e.created_at),d=o.sessionsOf(e.program_item_id).filter(e=>e.rating!=null&&e.date>u).at(-1),f=[i?.name,a?.short,t.length?`Voti precedenti: ${t.join(`, `)}`:`Primo ripasso`].filter(Boolean);return`
    <article class="rev-card" style="--c:${l(i?.color||`#4f8cff`)}">
      <div class="rev-head">
        <div class="rev-info">
          <strong>${l(e.program_items?.title||`Argomento`)}</strong>
          <span class="muted">${l(f.join(` · `))}</span>
          ${Z(c)}
        </div>
        <span class="badge${r<0?` badge-late`:``}" title="Previsto per il ${l(H(e.due_date))}">${ae(r)}</span>
      </div>
      ${d?`<div class="rev-hint">
              <span>L’hai già studiato il ${U(d.date)} in una sessione, con ${d.rating}/5.</span>
              <button type="button" class="ghost" data-rev-use="${d.rating}">Usa questo voto</button>
            </div>`:``}
      ${N(n.pointsOf(e.program_item_id),e.program_item_id)}
      <form class="rev-complete-form" data-rev-complete="${e.id}">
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
          <input type="date" data-rev-date="${e.id}" value="${e.due_date}" aria-label="Data ripasso" />
          <select data-rev-type="${e.id}" aria-label="Tipologia">${W(e.review_type)}</select>
          <button type="button" class="ghost" data-rev-del="${e.id}">Elimina</button>
        </div>
      </details>
    </article>
  `}function se(e,t){let n=e.program_items,r=n?.subjects,i=_.has(n?.status),a=!t&&e.first_review_generated,o=t?`${V(t.due_date)<0?`In ritardo dal`:`Prossimo:`} ${U(t.due_date)}`:a?`Nessun ripasso in programma`:i?`Pronto`:`In attesa: ora è «${G(n?.status)}»`;return`
    <div class="rev-row">
      <span class="dot" style="background:${l(r?.color||`#4f8cff`)}"></span>
      <div class="rev-info">
        <strong>${l(n?.title||`Argomento`)}</strong>
        <span class="muted">${r?`${l(r.name)} · `:``}${l(o)}</span>
      </div>
      ${a?`<button type="button" class="ghost" data-sel-plan="${e.id}">Programma</button>`:``}
      <select data-sel-type="${e.id}" aria-label="Tipo predefinito" title="Tipo predefinito">
        ${F.map(t=>`<option value="${t.id}" ${t.id===e.review_type?`selected`:``}>${t.short}</option>`).join(``)}
      </select>
      <button type="button" class="ghost" data-sel-del="${e.program_item_id}" title="Rimuovi" aria-label="Rimuovi selezione">✕</button>
    </div>
  `}function Q(e){let t=e.program_items?.subjects,n=F.find(t=>t.id===e.review_type)?.short||e.review_type;return`
    <div class="rev-row">
      <span class="dot" style="background:${l(t?.color||`#4f8cff`)}"></span>
      <div class="rev-info">
        <strong>${l(e.program_items?.title||`Argomento`)}</strong>
        <span class="muted">${t?`${l(t.name)} · `:``}${l(n)} · ${H(C(e.completed_at||e.due_date))}</span>
        ${e.notes?`<small>${l(e.notes)}</small>`:``}
      </div>
      ${e.rating?`<span class="badge">${e.rating}/5</span>`:``}
    </div>
  `}function $(e,n,r){J(e,r);let a=Y(r),u=r.reviews.filter(e=>e.status===`pending`).sort((e,t)=>e.due_date.localeCompare(t.due_date)),d=r.reviews.filter(e=>e.status===`completed`).sort((e,t)=>(t.completed_at||t.due_date).localeCompare(e.completed_at||e.due_date)),f=[{title:`In ritardo`,reviews:u.filter(e=>V(e.due_date)<0)},{title:`Oggi`,reviews:u.filter(e=>V(e.due_date)===0)},{title:`Prossimi`,reviews:u.filter(e=>V(e.due_date)>0)}].filter(e=>e.reviews.length),p=new Map;for(let e of[...d].reverse()){if(e.rating==null)continue;let t=p.get(e.program_item_id)||[];t.push(e.rating),p.set(e.program_item_id,t)}let h=new Set(r.selections.map(e=>e.program_item_id)),v=r.items.filter(e=>e.subject_id===r.addSubjectId&&!h.has(e.id)),y=[[`Già studiati`,v.filter(e=>_.has(e.status))],[`Non ancora studiati`,v.filter(e=>!_.has(e.status))]].filter(([,e])=>e.length);n.innerHTML=`
    ${r.error?`<p class="muted tt-err">${l(r.error)}</p>`:``}
    <section class="card rev-agenda-card">
      <h2>Prossime due settimane</h2>
      ${re(r,a)}
    </section>
    <div class="bento-main-split">
      <div class="bento-col">
        <section class="card">
          <h2>Da ripassare</h2>
          ${f.length?f.map(e=>`
                <h3 class="rev-group">${e.title} (${e.reviews.length})</h3>
                <div class="stack">
                  ${e.reviews.map(e=>oe(e,(p.get(e.program_item_id)||[]).slice(-5),a)).join(``)}
                </div>`).join(``):`<p class="muted">Nessun ripasso programmato. Parti dai suggerimenti qui accanto.</p>`}
        </section>
      </div>

      <div class="bento-col">
        <section class="card">
          <div class="home-ov-head">
            <h2>Suggeriti per te${a.suggestions.length?` (${a.suggestions.length})`:``}</h2>
            ${a.suggestions.length>1&&!r.previewPlan?`<button type="button" class="ghost rev-plan-btn" data-plan-toggle>Pianifica tutti</button>`:``}
          </div>
          <p class="muted rev-desc">Argomenti studiati nelle sessioni o segnati come «Studiato» che non stai ancora ripassando, dal più urgente. Non più di 4 ripassi al giorno, se c’è spazio prima dell’esame.</p>
          ${ie(r,a)}
        </section>

        <section class="card">
          <h2>Argomenti seguiti (${r.selections.length})</h2>
          <p class="muted rev-desc">Il primo ripasso si crea da solo quando l’argomento è almeno «Studiato».</p>
          ${r.selections.length?`<div class="rev-list">
                  ${r.selections.map(e=>se(e,u.find(t=>t.program_item_id===e.program_item_id))).join(``)}
                </div>`:`<p class="muted">Nessun argomento selezionato.</p>`}
          <details class="rev-more" ${r.addOpen?`open`:``}>
            <summary>Aggiungi un argomento a mano</summary>
          <form id="rev-add-sel" class="rev-add-form">
            <select name="subject_id" id="rev-add-subj" aria-label="Materia">
              ${r.subjects.length?r.subjects.map(e=>`<option value="${e.id}" ${e.id===r.addSubjectId?`selected`:``}>${l(e.name)}</option>`).join(``):`<option value="">Nessuna materia</option>`}
            </select>
            <select name="program_item_id" aria-label="Argomento" required>
              ${y.length?y.map(([e,t])=>`
                    <optgroup label="${e}">
                      ${t.map(e=>`<option value="${e.id}">${l(e.title)} (${G(e.status)})</option>`).join(``)}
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
  `;let x=async t=>{try{await t(),await q(r),r.error=``}catch(e){r.error=`Errore: `+e.message}$(e,n,r)},S=e=>({program_item_id:e.item.id,review_type:e.type,due_date:e.due_date});n.querySelectorAll(`[data-suggest-add]`).forEach(e=>e.addEventListener(`click`,()=>{let t=a.suggestions.find(t=>t.item.id===e.dataset.suggestAdd);e.disabled=!0,x(()=>i([S(t)]))})),n.querySelector(`[data-suggest-more]`)?.addEventListener(`click`,()=>{r.showAllSuggestions=!r.showAllSuggestions,$(e,n,r)}),n.querySelectorAll(`[data-plan-toggle]`).forEach(t=>t.addEventListener(`click`,()=>{r.previewPlan=!r.previewPlan,$(e,n,r)})),n.querySelector(`[data-plan-confirm]`)?.addEventListener(`click`,e=>{e.target.disabled=!0,x(async()=>{await i(a.suggestions.map(S)),r.previewPlan=!1})}),n.querySelectorAll(`[data-rev-use]`).forEach(e=>e.addEventListener(`click`,()=>e.closest(`.rev-card`).querySelector(`input[name="rating"][value="${e.dataset.revUse}"]`).click())),n.querySelector(`#rev-add-subj`).addEventListener(`change`,t=>{r.addSubjectId=t.target.value,r.addOpen=!0,$(e,n,r)}),n.querySelector(`#rev-add-sel`).addEventListener(`submit`,e=>{e.preventDefault();let t=e.target;t.program_item_id.value&&x(()=>g(t.program_item_id.value,t.review_type.value))}),n.querySelectorAll(`[data-sel-type]`).forEach(e=>e.addEventListener(`change`,()=>x(()=>c(e.dataset.selType,{review_type:e.value})))),n.querySelectorAll(`[data-sel-plan]`).forEach(e=>e.addEventListener(`click`,()=>{let t=r.selections.find(t=>t.id===e.dataset.selPlan);e.disabled=!0,x(()=>b({selection_id:t.id,program_item_id:t.program_item_id,review_type:t.review_type,due_date:B(r.intervals.low),status:`pending`}))})),n.querySelectorAll(`[data-sel-del]`).forEach(e=>e.addEventListener(`click`,async()=>{await T(`Rimuovere questo argomento dalla selezione dei ripassi?`)&&x(()=>o(e.dataset.selDel))})),n.querySelectorAll(`[data-rev-date]`).forEach(e=>e.addEventListener(`change`,()=>{e.value&&x(()=>s(e.dataset.revDate,{due_date:e.value}))})),n.querySelectorAll(`[data-rev-type]`).forEach(e=>e.addEventListener(`change`,()=>x(()=>s(e.dataset.revType,{review_type:e.value})))),n.querySelectorAll(`[data-rev-del]`).forEach(e=>e.addEventListener(`click`,async()=>{await T(`Eliminare questo ripasso? L’argomento resterà senza ripassi in programma.`)&&x(()=>t(e.dataset.revDel))})),n.querySelectorAll(`[data-rev-complete]`).forEach(e=>{let t=r.reviews.find(t=>t.id===e.dataset.revComplete);e.addEventListener(`change`,()=>{e.rating.value&&(e.querySelector(`[data-rev-next]`).textContent=X(t,Number(e.rating.value),r,a).text)}),e.addEventListener(`submit`,n=>{n.preventDefault();let i=Number(e.rating.value),o=e.notes.value.trim()||null;e.querySelector(`button[type="submit"]`).disabled=!0,x(()=>m(t,{rating:i,notes:o,nextDate:X(t,i,r,a).date}))})})}export{K as renderReviews};