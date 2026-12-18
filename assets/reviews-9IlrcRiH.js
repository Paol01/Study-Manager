import{r as e,t}from"./index-BA5UHQA8.js";import{A as n,H as r,K as i,Nt as a,Tt as o,Y as s,at as c,ct as l,et as u,f as d,ft as f,ht as p,it as m,j as h,ot as g,q as _,t as v,wt as y,y as b}from"./database-CWiHRr35.js";import{n as x}from"./calculations-Bfpc_gBe.js";import{u as S}from"./daily-CSBfg5bG.js";import{a as ee,r as C,t as w}from"./confirm-BGGY-SRR.js";import{a as te,c as T,i as E,l as D,n as O,o as k,s as A,t as j,u as M}from"./reviews-HIm6UGrF.js";import{n as N,r as P,t as ne}from"./points-DnLuVhXm.js";var F=[{id:`theory`,label:`Ripasso teorico`,short:`Teoria`},{id:`exercises`,label:`Consolidamento tramite esercizi`,short:`Esercizi`}],I=6,L=5,R=14,z=[`dom`,`lun`,`mar`,`mer`,`gio`,`ven`,`sab`];function B(e){let t=new Date;return t.setDate(t.getDate()+e),ee(t.getFullYear(),t.getMonth(),t.getDate())}function V(e){let t=new Date,n=new Date(t.getFullYear(),t.getMonth(),t.getDate(),12,0,0),r=new Date(e+`T12:00:00`);return Math.round((r-n)/864e5)}function H(e){if(!e)return``;let[t,n,r]=e.split(`-`).map(Number);return`${r} ${C[n-1].slice(0,3).toLowerCase()} ${t}`}function U(e){let[,t,n]=e.split(`-`).map(Number);return`${n} ${C[t-1].slice(0,3).toLowerCase()}`}function W(e){return F.map(t=>`<option value="${t.id}" ${t.id===e?`selected`:``}>${t.label}</option>`).join(``)}function G(e){return x.find(t=>t.id===e)?.label||e}async function K(t){t.innerHTML=`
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
  `;let n=t.querySelector(`#rev-status`),r=t.querySelector(`#rev-body`);try{let{data:{session:n}}=await e.auth.getSession(),i={userId:n?.user?.id,subjects:[],items:[],selections:[],reviews:[],sessions:[],exams:[],annotations:[],points:[],showAllSuggestions:!1,previewPlan:!1,intervals:{low:1,mid:3,high:7},addSubjectId:``,error:``};await q(i),$(t,r,i)}catch(e){n.textContent=`Errore: `+e.message}}async function q(e){let[t,n,a,o,d,p,h,v,y]=await Promise.all([_(),i(),c(),g(),l().catch(()=>[]),u().catch(()=>[]),s().catch(()=>[]),m().catch(()=>[]),e.userId?r(e.userId).catch(()=>null):Promise.resolve(null)]);e.intervals={low:y?.review_interval_low??1,mid:y?.review_interval_mid??3,high:y?.review_interval_high??7};let b=!1;for(let t of a)!t.first_review_generated&&t.program_items&&await f(t.program_item_id,t.program_items.status,e.intervals.low)&&(b=!0);e.subjects=t,e.sessions=d,e.exams=p,e.annotations=h,e.points=v,e.items=n,e.selections=b?await c():a,e.reviews=b?await g():o,!e.addSubjectId&&t.length&&(e.addSubjectId=t[0].id)}function J(e,t){let n=t.reviews.filter(e=>e.status===`pending`),r=t.reviews.filter(e=>e.status===`completed`&&e.rating!=null),i=n.map(e=>V(e.due_date)),a=i.filter(e=>e<0).length,o=i.filter(e=>e===0).length,s=i.filter(e=>e>0&&e<=7).length,c=r.length?(r.reduce((e,t)=>e+t.rating,0)/r.length).toFixed(1):`—`,l=a+o;e.querySelector(`#rev-status`).textContent=l?`${l} ${l===1?`ripasso`:`ripassi`} da fare oggi`:`Sei in pari: niente da ripassare oggi`;let u=e.querySelector(`#rev-stats`);u.hidden=!1,u.innerHTML=`
    <span><strong class="${a?`home-warn`:``}">${a}</strong> in ritardo</span>
    <span><strong>${o}</strong> per oggi</span>
    <span><strong>${s}</strong> nei prossimi 7 giorni</span>
    <span><strong>${c}</strong> voto medio</span>
  `}function Y(e){let t=B(0),n=O(e),r=D(e.reviews,t),i=T(M({items:e.items,selections:e.selections,exams:e.exams,eligible:v,index:n,today:t}),r,t),a=ne(e.points);return{today:t,index:n,load:r,suggestions:i,pointsOf:t=>N(t,e.items,a),examDates:k(e.exams,t)}}function X(e,t,n,{today:r,index:i,load:a,examDates:o}){let s=o.get(e.program_items?.subject_id),{date:c,days:l,why:u}=A({review:e,rating:t,index:i,load:a,examDate:s,intervals:n.intervals,today:r});return{date:c,text:`Prossimo ripasso: ${H(c)} (tra ${l} g)${u?` · ${u}`:``}`}}function Z(e){return e?`
    <span class="rev-memory${e.pct<70?` low`:e.pct<85?` mid`:``}" title="Stima in base a quando l’hai studiato o ripassato, ai voti e allo stato">
      <span class="rev-memory-bar"><i style="width:${e.pct}%"></i></span>
      Memoria ~${e.pct}%
    </span>
  `:``}function re(e,n){let{today:r,suggestions:i,examDates:a}=n,o=new Map(e.subjects.map(e=>[e.id,e])),s=e.reviews.filter(e=>e.status===`pending`);return`
    <div class="rev-agenda">
      ${Array.from({length:R},(n,c)=>{let l=S(r,c),u=s.filter(e=>(e.due_date<r?r:e.due_date)===l).map(e=>({color:e.program_items?.subjects?.color,title:e.program_items?.title,ghost:!1}));if(e.previewPlan)for(let e of i)e.due_date===l&&u.push({color:o.get(e.item.subject_id)?.color,title:e.item.title,ghost:!0});let d=[...a].filter(([,e])=>e===l).map(([e])=>o.get(e)?.name||`Esame`),f=[...d.map(e=>`Esame: ${e}`),...u.map(e=>e.title)].filter(Boolean).join(`
`);return`
          <div class="rev-day${c===0?` is-today`:``}${d.length?` has-exam`:``}" title="${t(f||`Nessun ripasso`)}">
            <small class="muted">${c===0?`oggi`:z[new Date(l+`T12:00:00`).getDay()]}</small>
            <strong>${Number(l.slice(8))}</strong>
            <span class="rev-day-dots">${u.map(e=>`<i class="${e.ghost?`ghost-dot`:``}" style="--c:${t(e.color||`#4f8cff`)}"></i>`).join(``)}</span>
            ${d.length?`<small class="rev-day-exam">Esame</small>`:``}
          </div>
        `}).join(``)}
    </div>
  `}function ie(e,n){let{suggestions:r}=n,i=new Map(e.subjects.map(e=>[e.id,e]));if(!r.length)return`<p class="muted">Tutto ciò che hai studiato è già nei ripassi. I nuovi argomenti compaiono dopo una sessione di studio o quando li segni come «Studiato».</p>`;let a=e.showAllSuggestions?r:r.slice(0,L),o=r.reduce((e,t)=>t.due_date>e?t.due_date:e,``);return`
    ${e.previewPlan?`<div class="rev-plan">
            <p><strong>${r.length} ripassi</strong>, distribuiti fino al ${U(o)}. Li vedi in anteprima nel calendario qui sopra.</p>
            <div class="row">
              <button type="button" data-plan-confirm>Conferma</button>
              <button type="button" class="ghost" data-plan-toggle>Annulla</button>
            </div>
          </div>`:``}
    <div class="rev-list">
      ${a.map(e=>{let r=i.get(e.item.subject_id);return`
            <div class="rev-row">
              <span class="dot" style="background:${t(r?.color||`#4f8cff`)}"></span>
              <div class="rev-info">
                <strong>${t(e.item.title)}</strong>
                <span class="muted">${t([r?.name,...e.reasons].filter(Boolean).join(` · `))}</span>
                ${Z(e.memory)}
              </div>
              <button type="button" class="ghost" data-suggest-add="${e.item.id}" title="Metti nei ripassi">+ ${e.due_date===n.today?`Oggi`:U(e.due_date)}</button>
            </div>
          `}).join(``)}
    </div>
    ${r.length>L?`<button type="button" class="home-ann-more" data-suggest-more>${e.showAllSuggestions?`Mostra meno`:`Mostra tutti (${r.length})`}</button>`:``}
  `}function ae(e){return e<0?`In ritardo di ${Math.abs(e)} g`:e===0?`Oggi`:e===1?`Domani`:`Tra ${e} g`}function oe(e,n,r){let i=V(e.due_date),a=e.program_items?.subjects,o=F.find(t=>t.id===e.review_type),{index:s,today:c}=r,l=e.program_items?E(e.program_items,s,c):null,u=s.reviewsOf(e.program_item_id).at(-1)?.date||te(e.created_at),d=s.sessionsOf(e.program_item_id).filter(e=>e.rating!=null&&e.date>u).at(-1),f=[a?.name,o?.short,n.length?`Voti precedenti: ${n.join(`, `)}`:`Primo ripasso`].filter(Boolean);return`
    <article class="rev-card" style="--c:${t(a?.color||`#4f8cff`)}">
      <div class="rev-head">
        <div class="rev-info">
          <strong>${t(e.program_items?.title||`Argomento`)}</strong>
          <span class="muted">${t(f.join(` · `))}</span>
          ${Z(l)}
        </div>
        <span class="badge${i<0?` badge-late`:``}" title="Previsto per il ${t(H(e.due_date))}">${ae(i)}</span>
      </div>
      ${d?`<div class="rev-hint">
              <span>L’hai già studiato il ${U(d.date)} in una sessione, con ${d.rating}/5.</span>
              <button type="button" class="ghost" data-rev-use="${d.rating}">Usa questo voto</button>
            </div>`:``}
      ${P(r.pointsOf(e.program_item_id),e.program_item_id)}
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
  `}function se(e,n){let r=e.program_items,i=r?.subjects,a=v.has(r?.status),o=!n&&e.first_review_generated,s=n?`${V(n.due_date)<0?`In ritardo dal`:`Prossimo:`} ${U(n.due_date)}`:o?`Nessun ripasso in programma`:a?`Pronto`:`In attesa: ora è «${G(r?.status)}»`;return`
    <div class="rev-row">
      <span class="dot" style="background:${t(i?.color||`#4f8cff`)}"></span>
      <div class="rev-info">
        <strong>${t(r?.title||`Argomento`)}</strong>
        <span class="muted">${i?`${t(i.name)} · `:``}${t(s)}</span>
      </div>
      ${o?`<button type="button" class="ghost" data-sel-plan="${e.id}">Programma</button>`:``}
      <select data-sel-type="${e.id}" aria-label="Tipo predefinito" title="Tipo predefinito">
        ${F.map(t=>`<option value="${t.id}" ${t.id===e.review_type?`selected`:``}>${t.short}</option>`).join(``)}
      </select>
      <button type="button" class="ghost" data-sel-del="${e.program_item_id}" title="Rimuovi" aria-label="Rimuovi selezione">✕</button>
    </div>
  `}function Q(e){let n=e.program_items?.subjects,r=F.find(t=>t.id===e.review_type)?.short||e.review_type;return`
    <div class="rev-row">
      <span class="dot" style="background:${t(n?.color||`#4f8cff`)}"></span>
      <div class="rev-info">
        <strong>${t(e.program_items?.title||`Argomento`)}</strong>
        <span class="muted">${n?`${t(n.name)} · `:``}${t(r)} · ${H((e.completed_at||e.due_date).slice(0,10))}</span>
        ${e.notes?`<small>${t(e.notes)}</small>`:``}
      </div>
      ${e.rating?`<span class="badge">${e.rating}/5</span>`:``}
    </div>
  `}function $(e,r,i){J(e,i);let s=Y(i),c=i.reviews.filter(e=>e.status===`pending`).sort((e,t)=>e.due_date.localeCompare(t.due_date)),l=i.reviews.filter(e=>e.status===`completed`).sort((e,t)=>(t.completed_at||t.due_date).localeCompare(e.completed_at||e.due_date)),u=[{title:`In ritardo`,reviews:c.filter(e=>V(e.due_date)<0)},{title:`Oggi`,reviews:c.filter(e=>V(e.due_date)===0)},{title:`Prossimi`,reviews:c.filter(e=>V(e.due_date)>0)}].filter(e=>e.reviews.length),f=new Map;for(let e of[...l].reverse()){if(e.rating==null)continue;let t=f.get(e.program_item_id)||[];t.push(e.rating),f.set(e.program_item_id,t)}let m=new Set(i.selections.map(e=>e.program_item_id)),g=i.items.filter(e=>e.subject_id===i.addSubjectId&&!m.has(e.id)),_=[[`Già studiati`,g.filter(e=>v.has(e.status))],[`Non ancora studiati`,g.filter(e=>!v.has(e.status))]].filter(([,e])=>e.length);r.innerHTML=`
    ${i.error?`<p class="muted tt-err">${t(i.error)}</p>`:``}
    <section class="card rev-agenda-card">
      <h2>Prossime due settimane</h2>
      ${re(i,s)}
    </section>
    <div class="bento-main-split">
      <div class="bento-col">
        <section class="card">
          <h2>Da ripassare</h2>
          ${u.length?u.map(e=>`
                <h3 class="rev-group">${e.title} (${e.reviews.length})</h3>
                <div class="stack">
                  ${e.reviews.map(e=>oe(e,(f.get(e.program_item_id)||[]).slice(-5),s)).join(``)}
                </div>`).join(``):`<p class="muted">Nessun ripasso programmato. Parti dai suggerimenti qui accanto.</p>`}
        </section>
      </div>

      <div class="bento-col">
        <section class="card">
          <div class="home-ov-head">
            <h2>Suggeriti per te${s.suggestions.length?` (${s.suggestions.length})`:``}</h2>
            ${s.suggestions.length>1&&!i.previewPlan?`<button type="button" class="ghost rev-plan-btn" data-plan-toggle>Pianifica tutti</button>`:``}
          </div>
          <p class="muted rev-desc">Argomenti studiati nelle sessioni o segnati come «Studiato» che non stai ancora ripassando, dal più urgente. Non più di 4 ripassi al giorno, se c’è spazio prima dell’esame.</p>
          ${ie(i,s)}
        </section>

        <section class="card">
          <h2>Argomenti seguiti (${i.selections.length})</h2>
          <p class="muted rev-desc">Il primo ripasso si crea da solo quando l’argomento è almeno «Studiato».</p>
          ${i.selections.length?`<div class="rev-list">
                  ${i.selections.map(e=>se(e,c.find(t=>t.program_item_id===e.program_item_id))).join(``)}
                </div>`:`<p class="muted">Nessun argomento selezionato.</p>`}
          <details class="rev-more" ${i.addOpen?`open`:``}>
            <summary>Aggiungi un argomento a mano</summary>
          <form id="rev-add-sel" class="rev-add-form">
            <select name="subject_id" id="rev-add-subj" aria-label="Materia">
              ${i.subjects.length?i.subjects.map(e=>`<option value="${e.id}" ${e.id===i.addSubjectId?`selected`:``}>${t(e.name)}</option>`).join(``):`<option value="">Nessuna materia</option>`}
            </select>
            <select name="program_item_id" aria-label="Argomento" required>
              ${_.length?_.map(([e,n])=>`
                    <optgroup label="${e}">
                      ${n.map(e=>`<option value="${e.id}">${t(e.title)} (${G(e.status)})</option>`).join(``)}
                    </optgroup>`).join(``):`<option value="">Nessun argomento disponibile</option>`}
            </select>
            <select name="review_type" aria-label="Tipologia">${W(`theory`)}</select>
            <button type="submit" ${g.length?``:`disabled`}>Aggiungi</button>
          </form>
          </details>
        </section>

        <section class="card">
          <h2>Storico (${l.length})</h2>
          ${l.length?`<div class="rev-list">${l.slice(0,I).map(Q).join(``)}</div>`:`<p class="muted">Nessun ripasso completato finora.</p>`}
          ${l.length>I?`<details class="rev-more">
                  <summary>Mostra i precedenti</summary>
                  <div class="rev-list">${l.slice(I,30).map(Q).join(``)}</div>
                </details>`:``}
        </section>
      </div>
    </div>
  `;let x=async t=>{try{await t(),await q(i),i.error=``}catch(e){i.error=`Errore: `+e.message}$(e,r,i)},S=e=>({program_item_id:e.item.id,review_type:e.type,due_date:e.due_date});r.querySelectorAll(`[data-suggest-add]`).forEach(e=>e.addEventListener(`click`,()=>{let t=s.suggestions.find(t=>t.item.id===e.dataset.suggestAdd);e.disabled=!0,x(()=>p([S(t)]))})),r.querySelector(`[data-suggest-more]`)?.addEventListener(`click`,()=>{i.showAllSuggestions=!i.showAllSuggestions,$(e,r,i)}),r.querySelectorAll(`[data-plan-toggle]`).forEach(t=>t.addEventListener(`click`,()=>{i.previewPlan=!i.previewPlan,$(e,r,i)})),r.querySelector(`[data-plan-confirm]`)?.addEventListener(`click`,e=>{e.target.disabled=!0,x(async()=>{await p(s.suggestions.map(S)),i.previewPlan=!1})}),r.querySelectorAll(`[data-rev-use]`).forEach(e=>e.addEventListener(`click`,()=>e.closest(`.rev-card`).querySelector(`input[name="rating"][value="${e.dataset.revUse}"]`).click())),r.querySelector(`#rev-add-subj`).addEventListener(`change`,t=>{i.addSubjectId=t.target.value,i.addOpen=!0,$(e,r,i)}),r.querySelector(`#rev-add-sel`).addEventListener(`submit`,e=>{e.preventDefault();let t=e.target;t.program_item_id.value&&x(()=>a(t.program_item_id.value,t.review_type.value))}),r.querySelectorAll(`[data-sel-type]`).forEach(e=>e.addEventListener(`change`,()=>x(()=>o(e.dataset.selType,{review_type:e.value})))),r.querySelectorAll(`[data-sel-plan]`).forEach(e=>e.addEventListener(`click`,()=>{let t=i.selections.find(t=>t.id===e.dataset.selPlan);e.disabled=!0,x(()=>d({selection_id:t.id,program_item_id:t.program_item_id,review_type:t.review_type,due_date:B(i.intervals.low),status:`pending`}))})),r.querySelectorAll(`[data-sel-del]`).forEach(e=>e.addEventListener(`click`,async()=>{await w(`Rimuovere questo argomento dalla selezione dei ripassi?`)&&x(()=>h(e.dataset.selDel))})),r.querySelectorAll(`[data-rev-date]`).forEach(e=>e.addEventListener(`change`,()=>{e.value&&x(()=>y(e.dataset.revDate,{due_date:e.value}))})),r.querySelectorAll(`[data-rev-type]`).forEach(e=>e.addEventListener(`change`,()=>x(()=>y(e.dataset.revType,{review_type:e.value})))),r.querySelectorAll(`[data-rev-del]`).forEach(e=>e.addEventListener(`click`,async()=>{await w(`Eliminare questo ripasso? L’argomento resterà senza ripassi in programma.`)&&x(()=>n(e.dataset.revDel))})),r.querySelectorAll(`[data-rev-complete]`).forEach(e=>{let t=i.reviews.find(t=>t.id===e.dataset.revComplete);e.addEventListener(`change`,()=>{e.rating.value&&(e.querySelector(`[data-rev-next]`).textContent=X(t,Number(e.rating.value),i,s).text)}),e.addEventListener(`submit`,n=>{n.preventDefault();let r=Number(e.rating.value),a=e.notes.value.trim()||null;e.querySelector(`button[type="submit"]`).disabled=!0,x(()=>b(t,{rating:r,notes:a,nextDate:X(t,r,i,s).date}))})})}export{K as renderReviews};