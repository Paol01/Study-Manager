import{Bt as e,Et as t,I as n,L as r,Qt as i,Vt as a,Xt as o,Z as s,_t as c,bt as l,en as u,gt as d,it as f,kt as p,lt as m,m as h,nt as g,r as _,tt as v,vt as y,w as b}from"./index-vSLFDa1z.js";import{n as x}from"./calculations-BiiBCiSM.js";import{d as S}from"./daily-pvFbdjBJ.js";import{i as C,o as ee,r as w,t as T}from"./confirm-wYJ4OGKm.js";import{a as te,c as ne,i as E,l as D,n as O,o as k,s as A,t as j}from"./reviews-CUMTSJ5i.js";import{n as M,r as N,t as P}from"./points-NypL2VEg.js";var F=[{id:`theory`,label:`Ripasso teorico`,short:`Teoria`},{id:`exercises`,label:`Consolidamento tramite esercizi`,short:`Esercizi`}],I=6,L=5,R=14,z=[`dom`,`lun`,`mar`,`mer`,`gio`,`ven`,`sab`];function B(e){let t=new Date;return t.setDate(t.getDate()+e),ee(t.getFullYear(),t.getMonth(),t.getDate())}function V(e){let t=new Date,n=new Date(t.getFullYear(),t.getMonth(),t.getDate(),12,0,0),r=new Date(e+`T12:00:00`);return Math.round((r-n)/864e5)}function H(e){if(!e)return``;let[t,n,r]=e.split(`-`).map(Number);return`${r} ${w[n-1].slice(0,3).toLowerCase()} ${t}`}function U(e){let[,t,n]=e.split(`-`).map(Number);return`${n} ${w[t-1].slice(0,3).toLowerCase()}`}function W(e){return F.map(t=>`<option value="${t.id}" ${t.id===e?`selected`:``}>${t.label}</option>`).join(``)}function G(e){return x.find(t=>t.id===e)?.label||e}async function K(e){e.innerHTML=`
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
  `;let t=e.querySelector(`#rev-status`),n=e.querySelector(`#rev-body`);try{let{data:{session:t}}=await u.auth.getSession(),r={userId:t?.user?.id,subjects:[],items:[],selections:[],reviews:[],sessions:[],exams:[],annotations:[],points:[],showAllSuggestions:!1,previewPlan:!1,intervals:{low:1,mid:3,high:7},addSubjectId:``,error:``};await q(r),$(e,n,r)}catch(e){t.textContent=`Errore: `+e.message}}async function q(e){let[n,r,i,a,o,u,p,h,_]=await Promise.all([g(),v(),c(),y(),l().catch(()=>[]),m().catch(()=>[]),f().catch(()=>[]),d().catch(()=>[]),e.userId?s(e.userId).catch(()=>null):Promise.resolve(null)]);e.intervals={low:_?.review_interval_low??1,mid:_?.review_interval_mid??3,high:_?.review_interval_high??7};let b=!1;for(let n of i)!n.first_review_generated&&n.program_items&&await t(n.program_item_id,n.program_items.status,e.intervals.low)&&(b=!0);e.subjects=n,e.sessions=o,e.exams=u,e.annotations=p,e.points=h,e.items=r,e.selections=b?await c():i,e.reviews=b?await y():a,!e.addSubjectId&&n.length&&(e.addSubjectId=n[0].id)}function J(e,t){let n=t.reviews.filter(e=>e.status===`pending`),r=t.reviews.filter(e=>e.status===`completed`&&e.rating!=null),i=n.map(e=>V(e.due_date)),a=i.filter(e=>e<0).length,o=i.filter(e=>e===0).length,s=i.filter(e=>e>0&&e<=7).length,c=r.length?(r.reduce((e,t)=>e+t.rating,0)/r.length).toFixed(1):`—`,l=a+o;e.querySelector(`#rev-status`).textContent=l?`${l} ${l===1?`ripasso`:`ripassi`} da fare oggi`:`Sei in pari: niente da ripassare oggi`;let u=e.querySelector(`#rev-stats`);u.hidden=!1,u.innerHTML=`
    <span><strong class="${a?`home-warn`:``}">${a}</strong> in ritardo</span>
    <span><strong>${o}</strong> per oggi</span>
    <span><strong>${s}</strong> nei prossimi 7 giorni</span>
    <span><strong>${c}</strong> voto medio</span>
  `}function Y(e){let t=B(0),n=O(e),r=ne(e.reviews,t),i=A(D({items:e.items,selections:e.selections,exams:e.exams,eligible:_,index:n,today:t}),r,t),a=P(e.points);return{today:t,index:n,load:r,suggestions:i,pointsOf:t=>M(t,e.items,a),examDates:te(e.exams,t)}}function X(e,t,n,{today:r,index:i,load:a,examDates:o}){let s=o.get(e.program_items?.subject_id),{date:c,days:l,why:u}=k({review:e,rating:t,index:i,load:a,examDate:s,intervals:n.intervals,today:r});return{date:c,text:`Prossimo ripasso: ${H(c)} (tra ${l} g)${u?` · ${u}`:``}`}}function Z(e){return e?`
    <span class="rev-memory${e.pct<70?` low`:e.pct<85?` mid`:``}" title="Stima in base a quando l’hai studiato o ripassato, ai voti e allo stato">
      <span class="rev-memory-bar"><i style="width:${e.pct}%"></i></span>
      Memoria ~${e.pct}%
    </span>
  `:``}function re(e,t){let{today:n,suggestions:r,examDates:a}=t,o=new Map(e.subjects.map(e=>[e.id,e])),s=e.reviews.filter(e=>e.status===`pending`);return`
    <div class="rev-agenda">
      ${Array.from({length:R},(t,c)=>{let l=S(n,c),u=s.filter(e=>(e.due_date<n?n:e.due_date)===l).map(e=>({color:e.program_items?.subjects?.color,title:e.program_items?.title,ghost:!1}));if(e.previewPlan)for(let e of r)e.due_date===l&&u.push({color:o.get(e.item.subject_id)?.color,title:e.item.title,ghost:!0});let d=[...a].filter(([,e])=>e===l).map(([e])=>o.get(e)?.name||`Esame`),f=[...d.map(e=>`Esame: ${e}`),...u.map(e=>e.title)].filter(Boolean).join(`
`);return`
          <div class="rev-day${c===0?` is-today`:``}${d.length?` has-exam`:``}" title="${i(f||`Nessun ripasso`)}">
            <small class="muted">${c===0?`oggi`:z[new Date(l+`T12:00:00`).getDay()]}</small>
            <strong>${Number(l.slice(8))}</strong>
            <span class="rev-day-dots">${u.map(e=>`<i class="${e.ghost?`ghost-dot`:``}" style="--c:${i(e.color||`#4f8cff`)}"></i>`).join(``)}</span>
            ${d.length?`<small class="rev-day-exam">Esame</small>`:``}
          </div>
        `}).join(``)}
    </div>
  `}function ie(e,t){let{suggestions:n}=t,r=new Map(e.subjects.map(e=>[e.id,e]));if(!n.length)return`<p class="muted">Tutto ciò che hai studiato è già nei ripassi. I nuovi argomenti compaiono dopo una sessione di studio o quando li segni come «Studiato».</p>`;let a=e.showAllSuggestions?n:n.slice(0,L),o=n.reduce((e,t)=>t.due_date>e?t.due_date:e,``);return`
    ${e.previewPlan?`<div class="rev-plan">
            <p><strong>${n.length} ripassi</strong>, distribuiti fino al ${U(o)}. Li vedi in anteprima nel calendario qui sopra.</p>
            <div class="row">
              <button type="button" data-plan-confirm>Conferma</button>
              <button type="button" class="ghost" data-plan-toggle>Annulla</button>
            </div>
          </div>`:``}
    <div class="rev-list">
      ${a.map(e=>{let n=r.get(e.item.subject_id);return`
            <div class="rev-row">
              <span class="dot" style="background:${i(n?.color||`#4f8cff`)}"></span>
              <div class="rev-info">
                <strong>${i(e.item.title)}</strong>
                <span class="muted">${i([n?.name,...e.reasons].filter(Boolean).join(` · `))}</span>
                ${Z(e.memory)}
              </div>
              <button type="button" class="ghost" data-suggest-add="${e.item.id}" title="Metti nei ripassi">+ ${e.due_date===t.today?`Oggi`:U(e.due_date)}</button>
            </div>
          `}).join(``)}
    </div>
    ${n.length>L?`<button type="button" class="home-ann-more" data-suggest-more>${e.showAllSuggestions?`Mostra meno`:`Mostra tutti (${n.length})`}</button>`:``}
  `}function ae(e){return e<0?`In ritardo di ${Math.abs(e)} g`:e===0?`Oggi`:e===1?`Domani`:`Tra ${e} g`}function oe(e,t,n){let r=V(e.due_date),a=e.program_items?.subjects,o=F.find(t=>t.id===e.review_type),{index:s,today:c}=n,l=e.program_items?E(e.program_items,s,c):null,u=s.reviewsOf(e.program_item_id).at(-1)?.date||C(e.created_at),d=s.sessionsOf(e.program_item_id).filter(e=>e.rating!=null&&e.date>u).at(-1),f=[a?.name,o?.short,t.length?`Voti precedenti: ${t.join(`, `)}`:`Primo ripasso`].filter(Boolean);return`
    <article class="rev-card" style="--c:${i(a?.color||`#4f8cff`)}">
      <div class="rev-head">
        <div class="rev-info">
          <strong>${i(e.program_items?.title||`Argomento`)}</strong>
          <span class="muted">${i(f.join(` · `))}</span>
          ${Z(l)}
        </div>
        <span class="badge${r<0?` badge-late`:``}" title="Previsto per il ${i(H(e.due_date))}">${ae(r)}</span>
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
  `}function se(e,t){let n=e.program_items,r=n?.subjects,a=_.has(n?.status),o=!t&&e.first_review_generated,s=t?`${V(t.due_date)<0?`In ritardo dal`:`Prossimo:`} ${U(t.due_date)}`:o?`Nessun ripasso in programma`:a?`Pronto`:`In attesa: ora è «${G(n?.status)}»`;return`
    <div class="rev-row">
      <span class="dot" style="background:${i(r?.color||`#4f8cff`)}"></span>
      <div class="rev-info">
        <strong>${i(n?.title||`Argomento`)}</strong>
        <span class="muted">${r?`${i(r.name)} · `:``}${i(s)}</span>
      </div>
      ${o?`<button type="button" class="ghost" data-sel-plan="${e.id}">Programma</button>`:``}
      <select data-sel-type="${e.id}" aria-label="Tipo predefinito" title="Tipo predefinito">
        ${F.map(t=>`<option value="${t.id}" ${t.id===e.review_type?`selected`:``}>${t.short}</option>`).join(``)}
      </select>
      <button type="button" class="ghost" data-sel-del="${e.program_item_id}" title="Rimuovi" aria-label="Rimuovi selezione">✕</button>
    </div>
  `}function Q(e){let t=e.program_items?.subjects,n=F.find(t=>t.id===e.review_type)?.short||e.review_type;return`
    <div class="rev-row">
      <span class="dot" style="background:${i(t?.color||`#4f8cff`)}"></span>
      <div class="rev-info">
        <strong>${i(e.program_items?.title||`Argomento`)}</strong>
        <span class="muted">${t?`${i(t.name)} · `:``}${i(n)} · ${H(C(e.completed_at||e.due_date))}</span>
        ${e.notes?`<small>${i(e.notes)}</small>`:``}
      </div>
      ${e.rating?`<span class="badge">${e.rating}/5</span>`:``}
    </div>
  `}function $(t,s,c){J(t,c);let l=Y(c),u=c.reviews.filter(e=>e.status===`pending`).sort((e,t)=>e.due_date.localeCompare(t.due_date)),d=c.reviews.filter(e=>e.status===`completed`).sort((e,t)=>(t.completed_at||t.due_date).localeCompare(e.completed_at||e.due_date)),f=[{title:`In ritardo`,reviews:u.filter(e=>V(e.due_date)<0)},{title:`Oggi`,reviews:u.filter(e=>V(e.due_date)===0)},{title:`Prossimi`,reviews:u.filter(e=>V(e.due_date)>0)}].filter(e=>e.reviews.length),m=new Map;for(let e of[...d].reverse()){if(e.rating==null)continue;let t=m.get(e.program_item_id)||[];t.push(e.rating),m.set(e.program_item_id,t)}let g=new Set(c.selections.map(e=>e.program_item_id)),v=c.items.filter(e=>e.subject_id===c.addSubjectId&&!g.has(e.id)),y=[[`Già studiati`,v.filter(e=>_.has(e.status))],[`Non ancora studiati`,v.filter(e=>!_.has(e.status))]].filter(([,e])=>e.length);s.innerHTML=`
    ${c.error?`<p class="muted tt-err">${i(c.error)}</p>`:``}
    <section class="card rev-agenda-card">
      <h2>Prossime due settimane</h2>
      ${re(c,l)}
    </section>
    <div class="bento-main-split">
      <div class="bento-col">
        <section class="card">
          <h2>Da ripassare</h2>
          ${f.length?f.map(e=>`
                <h3 class="rev-group">${e.title} (${e.reviews.length})</h3>
                <div class="stack">
                  ${e.reviews.map(e=>oe(e,(m.get(e.program_item_id)||[]).slice(-5),l)).join(``)}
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
              ${c.subjects.length?c.subjects.map(e=>`<option value="${e.id}" ${e.id===c.addSubjectId?`selected`:``}>${i(e.name)}</option>`).join(``):`<option value="">Nessuna materia</option>`}
            </select>
            <select name="program_item_id" aria-label="Argomento" required>
              ${y.length?y.map(([e,t])=>`
                    <optgroup label="${e}">
                      ${t.map(e=>`<option value="${e.id}">${i(e.title)} (${G(e.status)})</option>`).join(``)}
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
  `;let x=async e=>{try{await e(),await q(c),c.error=``}catch(e){c.error=`Errore: `+e.message}$(t,s,c)},S=e=>({program_item_id:e.item.id,review_type:e.type,due_date:e.due_date});s.querySelectorAll(`[data-suggest-add]`).forEach(e=>e.addEventListener(`click`,()=>{let t=l.suggestions.find(t=>t.item.id===e.dataset.suggestAdd);e.disabled=!0,x(()=>p([S(t)]))})),s.querySelector(`[data-suggest-more]`)?.addEventListener(`click`,()=>{c.showAllSuggestions=!c.showAllSuggestions,$(t,s,c)}),s.querySelectorAll(`[data-plan-toggle]`).forEach(e=>e.addEventListener(`click`,()=>{c.previewPlan=!c.previewPlan,$(t,s,c)})),s.querySelector(`[data-plan-confirm]`)?.addEventListener(`click`,e=>{e.target.disabled=!0,x(async()=>{await p(l.suggestions.map(S)),c.previewPlan=!1})}),s.querySelectorAll(`[data-rev-use]`).forEach(e=>e.addEventListener(`click`,()=>e.closest(`.rev-card`).querySelector(`input[name="rating"][value="${e.dataset.revUse}"]`).click())),s.querySelector(`#rev-add-subj`).addEventListener(`change`,e=>{c.addSubjectId=e.target.value,c.addOpen=!0,$(t,s,c)}),s.querySelector(`#rev-add-sel`).addEventListener(`submit`,e=>{e.preventDefault();let t=e.target;t.program_item_id.value&&x(()=>o(t.program_item_id.value,t.review_type.value))}),s.querySelectorAll(`[data-sel-type]`).forEach(e=>e.addEventListener(`change`,()=>x(()=>a(e.dataset.selType,{review_type:e.value})))),s.querySelectorAll(`[data-sel-plan]`).forEach(e=>e.addEventListener(`click`,()=>{let t=c.selections.find(t=>t.id===e.dataset.selPlan);e.disabled=!0,x(()=>h({selection_id:t.id,program_item_id:t.program_item_id,review_type:t.review_type,due_date:B(c.intervals.low),status:`pending`}))})),s.querySelectorAll(`[data-sel-del]`).forEach(e=>e.addEventListener(`click`,async()=>{await T(`Rimuovere questo argomento dalla selezione dei ripassi?`)&&x(()=>r(e.dataset.selDel))})),s.querySelectorAll(`[data-rev-date]`).forEach(t=>t.addEventListener(`change`,()=>{t.value&&x(()=>e(t.dataset.revDate,{due_date:t.value}))})),s.querySelectorAll(`[data-rev-type]`).forEach(t=>t.addEventListener(`change`,()=>x(()=>e(t.dataset.revType,{review_type:t.value})))),s.querySelectorAll(`[data-rev-del]`).forEach(e=>e.addEventListener(`click`,async()=>{await T(`Eliminare questo ripasso? L’argomento resterà senza ripassi in programma.`)&&x(()=>n(e.dataset.revDel))})),s.querySelectorAll(`[data-rev-complete]`).forEach(e=>{let t=c.reviews.find(t=>t.id===e.dataset.revComplete);e.addEventListener(`change`,()=>{e.rating.value&&(e.querySelector(`[data-rev-next]`).textContent=X(t,Number(e.rating.value),c,l).text)}),e.addEventListener(`submit`,n=>{n.preventDefault();let r=Number(e.rating.value),i=e.notes.value.trim()||null;e.querySelector(`button[type="submit"]`).disabled=!0,x(()=>b(t,{rating:r,notes:i,nextDate:X(t,r,c,l).date}))})})}export{K as renderReviews};