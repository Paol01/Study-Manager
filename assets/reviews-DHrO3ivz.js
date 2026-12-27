import{Ct as e,Dt as t,H as n,Lt as r,Nt as i,Tt as a,U as o,Xt as s,Yt as c,an as l,ct as u,dt as d,gt as f,it as p,j as m,ln as h,lt as g,sn as _,u as v,wt as y,x as b}from"./index-BSKSUej3.js";import{n as x}from"./calculations-BiiBCiSM.js";import{d as S}from"./daily-D0EQcoWc.js";import{i as C,o as ee,r as w,t as T}from"./confirm-BrEi4dvH.js";import{a as te,c as ne,i as E,l as D,n as O,o as k,s as A,t as j}from"./reviews-Cn5pMvRx.js";import{n as M,r as N,t as P}from"./points-DsQe3SaO.js";var F=[{id:`theory`,label:`Ripasso teorico`,short:`Teoria`},{id:`exercises`,label:`Consolidamento tramite esercizi`,short:`Esercizi`}],I=6,L=5,R=14,z=[`dom`,`lun`,`mar`,`mer`,`gio`,`ven`,`sab`];function B(e){let t=new Date;return t.setDate(t.getDate()+e),ee(t.getFullYear(),t.getMonth(),t.getDate())}function V(e){let t=new Date,n=new Date(t.getFullYear(),t.getMonth(),t.getDate(),12,0,0),r=new Date(e+`T12:00:00`);return Math.round((r-n)/864e5)}function H(e){if(!e)return``;let[t,n,r]=e.split(`-`).map(Number);return`${r} ${w[n-1].slice(0,3).toLowerCase()} ${t}`}function U(e){let[,t,n]=e.split(`-`).map(Number);return`${n} ${w[t-1].slice(0,3).toLowerCase()}`}function W(e){return F.map(t=>`<option value="${t.id}" ${t.id===e?`selected`:``}>${t.label}</option>`).join(``)}function G(e){return x.find(t=>t.id===e)?.label||e}async function K(e){e.innerHTML=`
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
  `;let t=e.querySelector(`#rev-status`),n=e.querySelector(`#rev-body`);try{let{data:{session:t}}=await h.auth.getSession(),r={userId:t?.user?.id,subjects:[],items:[],selections:[],reviews:[],sessions:[],exams:[],annotations:[],points:[],showAllSuggestions:!1,previewPlan:!1,intervals:{low:1,mid:3,high:7},addSubjectId:``,error:``};await q(r),$(e,n,r)}catch(e){t.textContent=`Errore: `+e.message}}async function q(n){let[r,o,s,c,l,m,h,_,v]=await Promise.all([g(),u(),y(),a(),t().catch(()=>[]),f().catch(()=>[]),d().catch(()=>[]),e().catch(()=>[]),n.userId?p(n.userId).catch(()=>null):Promise.resolve(null)]);n.intervals={low:v?.review_interval_low??1,mid:v?.review_interval_mid??3,high:v?.review_interval_high??7};let b=!1;for(let e of s)!e.first_review_generated&&e.program_items&&await i(e.program_item_id,e.program_items.status,n.intervals.low)&&(b=!0);n.subjects=r,n.sessions=l,n.exams=m,n.annotations=h,n.points=_,n.items=o,n.selections=b?await y():s,n.reviews=b?await a():c,!n.addSubjectId&&r.length&&(n.addSubjectId=r[0].id)}function J(e,t){let n=t.reviews.filter(e=>e.status===`pending`),r=t.reviews.filter(e=>e.status===`completed`&&e.rating!=null),i=n.map(e=>V(e.due_date)),a=i.filter(e=>e<0).length,o=i.filter(e=>e===0).length,s=i.filter(e=>e>0&&e<=7).length,c=r.length?(r.reduce((e,t)=>e+t.rating,0)/r.length).toFixed(1):`—`,l=a+o;e.querySelector(`#rev-status`).textContent=l?`${l} ${l===1?`ripasso`:`ripassi`} da fare oggi`:`Sei in pari: niente da ripassare oggi`;let u=e.querySelector(`#rev-stats`);u.hidden=!1,u.innerHTML=`
    <span><strong class="${a?`home-warn`:``}">${a}</strong> in ritardo</span>
    <span><strong>${o}</strong> per oggi</span>
    <span><strong>${s}</strong> nei prossimi 7 giorni</span>
    <span><strong>${c}</strong> voto medio</span>
  `}function Y(e){let t=B(0),n=O(e),r=ne(e.reviews,t),i=A(D({items:e.items,selections:e.selections,exams:e.exams,eligible:v,index:n,today:t}),r,t),a=P(e.points);return{today:t,index:n,load:r,suggestions:i,pointsOf:t=>M(t,e.items,a),examDates:te(e.exams,t)}}function X(e,t,n,{today:r,index:i,load:a,examDates:o}){let s=o.get(e.program_items?.subject_id),{date:c,days:l,why:u}=k({review:e,rating:t,index:i,load:a,examDate:s,intervals:n.intervals,today:r});return{date:c,text:`Prossimo ripasso: ${H(c)} (tra ${l} g)${u?` · ${u}`:``}`}}function Z(e){return e?`
    <span class="rev-memory${e.pct<70?` low`:e.pct<85?` mid`:``}" title="Stima in base a quando l’hai studiato o ripassato, ai voti e allo stato">
      <span class="rev-memory-bar"><i style="width:${e.pct}%"></i></span>
      Memoria ~${e.pct}%
    </span>
  `:``}function re(e,t){let{today:n,suggestions:r,examDates:i}=t,a=new Map(e.subjects.map(e=>[e.id,e])),o=e.reviews.filter(e=>e.status===`pending`);return`
    <div class="rev-agenda">
      ${Array.from({length:R},(t,s)=>{let c=S(n,s),l=o.filter(e=>(e.due_date<n?n:e.due_date)===c).map(e=>({color:e.program_items?.subjects?.color,title:e.program_items?.title,ghost:!1}));if(e.previewPlan)for(let e of r)e.due_date===c&&l.push({color:a.get(e.item.subject_id)?.color,title:e.item.title,ghost:!0});let u=[...i].filter(([,e])=>e===c).map(([e])=>a.get(e)?.name||`Esame`),d=[...u.map(e=>`Esame: ${e}`),...l.map(e=>e.title)].filter(Boolean).join(`
`);return`
          <div class="rev-day${s===0?` is-today`:``}${u.length?` has-exam`:``}" title="${_(d||`Nessun ripasso`)}">
            <small class="muted">${s===0?`oggi`:z[new Date(c+`T12:00:00`).getDay()]}</small>
            <strong>${Number(c.slice(8))}</strong>
            <span class="rev-day-dots">${l.map(e=>`<i class="${e.ghost?`ghost-dot`:``}" style="--c:${_(e.color||`#4f8cff`)}"></i>`).join(``)}</span>
            ${u.length?`<small class="rev-day-exam">Esame</small>`:``}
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
              <span class="dot" style="background:${_(n?.color||`#4f8cff`)}"></span>
              <div class="rev-info">
                <strong>${_(e.item.title)}</strong>
                <span class="muted">${_([n?.name,...e.reasons].filter(Boolean).join(` · `))}</span>
                ${Z(e.memory)}
              </div>
              <button type="button" class="ghost" data-suggest-add="${e.item.id}" title="Metti nei ripassi">+ ${e.due_date===t.today?`Oggi`:U(e.due_date)}</button>
            </div>
          `}).join(``)}
    </div>
    ${n.length>L?`<button type="button" class="home-ann-more" data-suggest-more>${e.showAllSuggestions?`Mostra meno`:`Mostra tutti (${n.length})`}</button>`:``}
  `}function ae(e){return e<0?`In ritardo di ${Math.abs(e)} g`:e===0?`Oggi`:e===1?`Domani`:`Tra ${e} g`}function oe(e,t,n){let r=V(e.due_date),i=e.program_items?.subjects,a=F.find(t=>t.id===e.review_type),{index:o,today:s}=n,c=e.program_items?E(e.program_items,o,s):null,l=o.reviewsOf(e.program_item_id).at(-1)?.date||C(e.created_at),u=o.sessionsOf(e.program_item_id).filter(e=>e.rating!=null&&e.date>l).at(-1),d=[i?.name,a?.short,t.length?`Voti precedenti: ${t.join(`, `)}`:`Primo ripasso`].filter(Boolean);return`
    <article class="rev-card" style="--c:${_(i?.color||`#4f8cff`)}">
      <div class="rev-head">
        <div class="rev-info">
          <strong>${_(e.program_items?.title||`Argomento`)}</strong>
          <span class="muted">${_(d.join(` · `))}</span>
          ${Z(c)}
        </div>
        <span class="badge${r<0?` badge-late`:``}" title="Previsto per il ${_(H(e.due_date))}">${ae(r)}</span>
      </div>
      ${u?`<div class="rev-hint">
              <span>L’hai già studiato il ${U(u.date)} in una sessione, con ${u.rating}/5.</span>
              <button type="button" class="ghost" data-rev-use="${u.rating}">Usa questo voto</button>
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
  `}function se(e,t){let n=e.program_items,r=n?.subjects,i=v.has(n?.status),a=!t&&e.first_review_generated,o=t?`${V(t.due_date)<0?`In ritardo dal`:`Prossimo:`} ${U(t.due_date)}`:a?`Nessun ripasso in programma`:i?`Pronto`:`In attesa: ora è «${G(n?.status)}»`;return`
    <div class="rev-row">
      <span class="dot" style="background:${_(r?.color||`#4f8cff`)}"></span>
      <div class="rev-info">
        <strong>${_(n?.title||`Argomento`)}</strong>
        <span class="muted">${r?`${_(r.name)} · `:``}${_(o)}</span>
      </div>
      ${a?`<button type="button" class="ghost" data-sel-plan="${e.id}">Programma</button>`:``}
      <select data-sel-type="${e.id}" aria-label="Tipo predefinito" title="Tipo predefinito">
        ${F.map(t=>`<option value="${t.id}" ${t.id===e.review_type?`selected`:``}>${t.short}</option>`).join(``)}
      </select>
      <button type="button" class="ghost" data-sel-del="${e.program_item_id}" title="Rimuovi" aria-label="Rimuovi selezione">✕</button>
    </div>
  `}function Q(e){let t=e.program_items?.subjects,n=F.find(t=>t.id===e.review_type)?.short||e.review_type;return`
    <div class="rev-row">
      <span class="dot" style="background:${_(t?.color||`#4f8cff`)}"></span>
      <div class="rev-info">
        <strong>${_(e.program_items?.title||`Argomento`)}</strong>
        <span class="muted">${t?`${_(t.name)} · `:``}${_(n)} · ${H(C(e.completed_at||e.due_date))}</span>
        ${e.notes?`<small>${_(e.notes)}</small>`:``}
      </div>
      ${e.rating?`<span class="badge">${e.rating}/5</span>`:``}
    </div>
  `}function $(e,t,i){J(e,i);let a=Y(i),u=i.reviews.filter(e=>e.status===`pending`).sort((e,t)=>e.due_date.localeCompare(t.due_date)),d=i.reviews.filter(e=>e.status===`completed`).sort((e,t)=>(t.completed_at||t.due_date).localeCompare(e.completed_at||e.due_date)),f=[{title:`In ritardo`,reviews:u.filter(e=>V(e.due_date)<0)},{title:`Oggi`,reviews:u.filter(e=>V(e.due_date)===0)},{title:`Prossimi`,reviews:u.filter(e=>V(e.due_date)>0)}].filter(e=>e.reviews.length),p=new Map;for(let e of[...d].reverse()){if(e.rating==null)continue;let t=p.get(e.program_item_id)||[];t.push(e.rating),p.set(e.program_item_id,t)}let h=new Set(i.selections.map(e=>e.program_item_id)),g=i.items.filter(e=>e.subject_id===i.addSubjectId&&!h.has(e.id)),y=[[`Già studiati`,g.filter(e=>v.has(e.status))],[`Non ancora studiati`,g.filter(e=>!v.has(e.status))]].filter(([,e])=>e.length);t.innerHTML=`
    ${i.error?`<p class="muted tt-err">${_(i.error)}</p>`:``}
    <section class="card rev-agenda-card">
      <h2>Prossime due settimane</h2>
      ${re(i,a)}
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
            ${a.suggestions.length>1&&!i.previewPlan?`<button type="button" class="ghost rev-plan-btn" data-plan-toggle>Pianifica tutti</button>`:``}
          </div>
          <p class="muted rev-desc">Argomenti studiati nelle sessioni o segnati come «Studiato» che non stai ancora ripassando, dal più urgente. Non più di 4 ripassi al giorno, se c’è spazio prima dell’esame.</p>
          ${ie(i,a)}
        </section>

        <section class="card">
          <h2>Argomenti seguiti (${i.selections.length})</h2>
          <p class="muted rev-desc">Il primo ripasso si crea da solo quando l’argomento è almeno «Studiato».</p>
          ${i.selections.length?`<div class="rev-list">
                  ${i.selections.map(e=>se(e,u.find(t=>t.program_item_id===e.program_item_id))).join(``)}
                </div>`:`<p class="muted">Nessun argomento selezionato.</p>`}
          <details class="rev-more" ${i.addOpen?`open`:``}>
            <summary>Aggiungi un argomento a mano</summary>
          <form id="rev-add-sel" class="rev-add-form">
            <select name="subject_id" id="rev-add-subj" aria-label="Materia">
              ${i.subjects.length?i.subjects.map(e=>`<option value="${e.id}" ${e.id===i.addSubjectId?`selected`:``}>${_(e.name)}</option>`).join(``):`<option value="">Nessuna materia</option>`}
            </select>
            <select name="program_item_id" aria-label="Argomento" required>
              ${y.length?y.map(([e,t])=>`
                    <optgroup label="${e}">
                      ${t.map(e=>`<option value="${e.id}">${_(e.title)} (${G(e.status)})</option>`).join(``)}
                    </optgroup>`).join(``):`<option value="">Nessun argomento disponibile</option>`}
            </select>
            <select name="review_type" aria-label="Tipologia">${W(`theory`)}</select>
            <button type="submit" ${g.length?``:`disabled`}>Aggiungi</button>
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
  `;let x=async n=>{try{await n(),await q(i),i.error=``}catch(e){i.error=`Errore: `+e.message}$(e,t,i)},S=e=>({program_item_id:e.item.id,review_type:e.type,due_date:e.due_date});t.querySelectorAll(`[data-suggest-add]`).forEach(e=>e.addEventListener(`click`,()=>{let t=a.suggestions.find(t=>t.item.id===e.dataset.suggestAdd);e.disabled=!0,x(()=>r([S(t)]))})),t.querySelector(`[data-suggest-more]`)?.addEventListener(`click`,()=>{i.showAllSuggestions=!i.showAllSuggestions,$(e,t,i)}),t.querySelectorAll(`[data-plan-toggle]`).forEach(n=>n.addEventListener(`click`,()=>{i.previewPlan=!i.previewPlan,$(e,t,i)})),t.querySelector(`[data-plan-confirm]`)?.addEventListener(`click`,e=>{e.target.disabled=!0,x(async()=>{await r(a.suggestions.map(S)),i.previewPlan=!1})}),t.querySelectorAll(`[data-rev-use]`).forEach(e=>e.addEventListener(`click`,()=>e.closest(`.rev-card`).querySelector(`input[name="rating"][value="${e.dataset.revUse}"]`).click())),t.querySelector(`#rev-add-subj`).addEventListener(`change`,n=>{i.addSubjectId=n.target.value,i.addOpen=!0,$(e,t,i)}),t.querySelector(`#rev-add-sel`).addEventListener(`submit`,e=>{e.preventDefault();let t=e.target;t.program_item_id.value&&x(()=>l(t.program_item_id.value,t.review_type.value))}),t.querySelectorAll(`[data-sel-type]`).forEach(e=>e.addEventListener(`change`,()=>x(()=>s(e.dataset.selType,{review_type:e.value})))),t.querySelectorAll(`[data-sel-plan]`).forEach(e=>e.addEventListener(`click`,()=>{let t=i.selections.find(t=>t.id===e.dataset.selPlan);e.disabled=!0,x(()=>b({selection_id:t.id,program_item_id:t.program_item_id,review_type:t.review_type,due_date:B(i.intervals.low),status:`pending`}))})),t.querySelectorAll(`[data-sel-del]`).forEach(e=>e.addEventListener(`click`,async()=>{await T(`Rimuovere questo argomento dalla selezione dei ripassi?`)&&x(()=>o(e.dataset.selDel))})),t.querySelectorAll(`[data-rev-date]`).forEach(e=>e.addEventListener(`change`,()=>{e.value&&x(()=>c(e.dataset.revDate,{due_date:e.value}))})),t.querySelectorAll(`[data-rev-type]`).forEach(e=>e.addEventListener(`change`,()=>x(()=>c(e.dataset.revType,{review_type:e.value})))),t.querySelectorAll(`[data-rev-del]`).forEach(e=>e.addEventListener(`click`,async()=>{await T(`Eliminare questo ripasso? L’argomento resterà senza ripassi in programma.`)&&x(()=>n(e.dataset.revDel))})),t.querySelectorAll(`[data-rev-complete]`).forEach(e=>{let t=i.reviews.find(t=>t.id===e.dataset.revComplete);e.addEventListener(`change`,()=>{e.rating.value&&(e.querySelector(`[data-rev-next]`).textContent=X(t,Number(e.rating.value),i,a).text)}),e.addEventListener(`submit`,n=>{n.preventDefault();let r=Number(e.rating.value),o=e.notes.value.trim()||null;e.querySelector(`button[type="submit"]`).disabled=!0,x(()=>m(t,{rating:r,notes:o,nextDate:X(t,r,i,a).date}))})})}export{K as renderReviews};