import{Bn as e,Ct as t,D as n,Dt as r,E as i,Et as a,G as o,J as s,Jt as c,O as l,Ot as u,Qn as d,T as f,U as p,W as m,Xn as h,Y as g,Yt as _,Zn as v,dt as y,it as b,nr as x,st as S,ut as C,wt as w}from"./index-CKf_7Zfm.js";import{n as T}from"./scene-CnOH7x2a.js";import{i as ee}from"./exams-Cn8IHm7j.js";import{a as E,i as D,n as O,o as te,r as k,s as ne,t as re}from"./timetable-633apngd.js";import{t as A}from"./confirm-CvY14wMW.js";import{n as j,s as ie,t as M}from"./format-CLLtr3Xp.js";var N=(e,t)=>h(e.monday,t),ae=e=>e.schedule.weekIdOn(e.monday);function P(e,t){return e.schedule.customDay(N(e,t))}function F(e,t){return e.scope===`day`||!!(P(e,t)||ae(e))}function oe(e,t,n){return e.scope===`day`||!!P(e,n)==!!t.day_id}function se(e,t){let n=P(e,t);return n?{week_id:null,day_id:n.id}:{week_id:ae(e),day_id:null}}var ce=({subject_id:e,day_of_week:t,start_minutes:n,end_minutes:r,title:i,color:a,is_study:o})=>({subject_id:e,day_of_week:t,start_minutes:n,end_minutes:r,title:i,color:a,is_study:o});function le(e){e.schedule=re(e)}async function I(e,t){if(P(e,t))return;let n=N(e,t),r=e.schedule.blocksOn(n),a=await i(n);try{let t=r.map(()=>crypto.randomUUID()),i=await f(e.semesterId,r.map((e,n)=>({...ce(e),id:t[n],day_id:a.id})));r.forEach((r,a)=>e.copies.set(`${n} ${r.id}`,i.find(e=>e.id===t[a]))),e.days.push(a),e.blocks.push(...i),le(e)}catch(e){throw await m(a.id).catch(()=>{}),e}}async function ue(e,t){if(e.scope!==`day`||t.day_id)return t;let n=`${N(e,t.day_of_week)} ${t.id}`;return await I(e,t.day_of_week),e.copies.get(n)}async function L(e,t,n){let r=await ue(e,t);e.selectedId=r.id;let i=n.day_of_week!==void 0&&n.day_of_week!==r.day_of_week;i&&e.scope===`day`&&await I(e,n.day_of_week);let a=i?{...n,...se(e,n.day_of_week)}:n;Object.assign(r,await c(r.id,a))}async function de(e,t,n){if(e.scope===`day`)for(let n of t)await I(e,n);let r=await f(e.semesterId,t.map(t=>({...n,day_of_week:t,...se(e,t)})));return e.blocks.push(...r),r}async function fe(e,t){let n=await ue(e,t);await p([n.id]),e.blocks=e.blocks.filter(e=>e.id!==n.id),e.selectedId=null}async function pe(e,t,n){let r=e.schedule.blocksOn(N(e,t)).map(ce);for(let t of n){e.scope===`day`&&await I(e,t);let n=e.schedule.blocksOn(N(e,t)).map(e=>e.id),i=await f(e.semesterId,r.map(n=>({...n,day_of_week:t,...se(e,t)})));e.blocks.push(...i),await p(n),e.blocks=e.blocks.filter(e=>!n.includes(e.id)),le(e)}}async function me(e,t){let n=P(e,t);await m(n.id),e.days=e.days.filter(e=>e.id!==n.id),e.blocks=e.blocks.filter(e=>e.day_id!==n.id)}function he(e,t){return e.weeks.map(e=>`<option value="${e.id}" ${e.id===t?`selected`:``}>${x(e.name)}</option>`).join(``)}var R=e=>e.weeks.find(t=>t.id===e.schedule.weekIdOn(e.monday))||null;async function z(e,t,n){await l(t,n),e.plan=await r()}function ge(e){let t=R(e),n=(t,n)=>`<button type="button" class="ghost tt-pill${e.scope===t?` active`:``}" data-scope="${t}" aria-pressed="${e.scope===t}">${n}</button>`;return`
    <section class="card tt-weekbar">
      <div class="tt-weekbar-row">
        <button type="button" class="ghost" data-go="-7" aria-label="Settimana precedente">‹</button>
        <h2>${j(e.monday)}</h2>
        <button type="button" class="ghost" data-go="7" aria-label="Settimana successiva">›</button>
        ${e.monday===D(v())?``:`<button type="button" class="ghost day-mini-btn" data-go="0">Oggi</button>`}
        <label class="tt-model">Modello
          <select data-model data-saves aria-label="Modello di questa settimana">
            <option value="">Nessuno</option>
            ${he(e,t?.id)}
            <option value="new">+ Nuovo modello…</option>
          </select>
        </label>
        ${t?`<form class="tt-until" id="tt-until">
                 <label>Ripeti fino al <input type="date" name="until" min="${e.monday}" value="${e.until>e.monday?e.until:h(e.monday,6)}" required /></label>
                 <button type="submit" class="ghost" data-saves>Applica</button>
               </form>`:``}
      </div>
      ${e.newModel?`<form class="tt-weekbar-row tt-week-form" id="tt-week-form">
               <input type="text" name="name" placeholder="Nome, es. Sessione esami" aria-label="Nome del modello" required maxlength="60" />
               <select name="from" aria-label="Da cosa partire">
                 <option value="">Parti da vuoto</option>
                 ${e.weeks.map(e=>`<option value="${e.id}">Copia di ${x(e.name)}</option>`).join(``)}
               </select>
               <button type="submit" data-saves>Crea e usa in questa settimana</button>
               <button type="button" class="ghost" data-new-cancel>Annulla</button>
             </form>`:``}
      ${t?`<div class="tt-weekbar-row" role="group" aria-label="Quanto valgono le modifiche">
               <span class="tt-scope-lbl">Quando modifico, cambia:</span>
               ${n(`all`,`Ogni settimana «${x(t.name)}»`)}
               ${n(`day`,`Solo quel giorno`)}
             </div>`:e.newModel?``:`<p class="tt-empty">Questa settimana è vuota. ${e.weeks.length?`Scegli un modello qui sopra`:`Crea un modello`} per riempirla.</p>`}
    </section>`}function _e(e){let t=e.schedule.weekIdOn(e.monday);return e.blocks.filter(n=>{let r=P(e,n.day_of_week),i=n.day_id?r?.id===n.day_id:t&&n.week_id===t,a=O(n.title);return i&&!n.subject_id&&a!==null&&a!==n.is_study})}function ve(t){let n=_e(t);return n.length?`
    <div class="tt-notice" role="status">
      <p><strong>Controlla il tipo:</strong> ${n.map(t=>`${e[t.day_of_week]} ${x(t.title)} ${t.is_study?`conta come studio`:`non conta come studio`}`).join(` · `)}</p>
      <button type="button" data-fix-kind data-saves>Correggi</button>
    </div>`:``}function ye(t){let n=e.map((e,t)=>({d:e,i:t})).filter(({i:e})=>F(t,e)),r=R(t),i=n.some(({i:e})=>e===t.copyFrom)?t.copyFrom:n[0]?.i??0;return`
    ${n.length?`<details class="card tt-tools" data-tool="copy" ${t.openTool===`copy`?`open`:``}>
             <summary>Copia un giorno intero</summary>
             <form id="tt-copy-day">
               <label>Copia <select name="from">${n.map(({d:e,i:t})=>`<option value="${t}" ${t===i?`selected`:``}>${e}</option>`).join(``)}</select> su</label>
               <div class="tt-copy-days">${n.map(({d:e,i:t})=>`<label class="tt-check"><input type="checkbox" name="to" value="${t}" /> ${e}</label>`).join(``)}</div>
               <button type="submit" data-saves>Copia</button>
             </form>
           </details>`:``}
    ${r?`<details class="card tt-tools" data-tool="model" ${t.openTool===`model`?`open`:``}>
             <summary>Modello «${x(r.name)}»</summary>
             <form id="tt-rename">
               <input type="text" name="name" value="${x(r.name)}" aria-label="Nome del modello" required maxlength="60" />
               <button type="submit" class="ghost" data-saves>Rinomina</button>
             </form>
             <button type="button" class="ghost sub-danger-btn" data-model-delete data-saves>Elimina modello</button>
           </details>`:``}`}function be(t,r,{redraw:i,run:a}){let s=R(r),l=(e,n,r)=>t.querySelectorAll(e).forEach(e=>e.addEventListener(n,t=>r(t,e)));l(`[data-go]`,`click`,(e,t)=>{let n=Number(t.dataset.go);r.monday=n?h(r.monday,n):D(v()),r.selectedId=null,r.newModel=!1,r.error=``,i()}),l(`[data-scope]`,`click`,(e,t)=>{r.scope=t.dataset.scope,i()}),l(`[data-model]`,`change`,(e,n)=>{n.value===`new`?(r.newModel=!0,i(),t.querySelector(`#tt-week-form [name="name"]`)?.focus()):(r.selectedId=null,a(()=>z(r,[r.monday],n.value||null)))}),l(`[data-new-cancel]`,`click`,()=>{r.newModel=!1,i()}),l(`#tt-week-form`,`submit`,(e,t)=>{e.preventDefault();let i=t.name.value.trim();if(!i)return;let o=r.blocks.filter(e=>t.from.value&&e.week_id===t.from.value);a(async()=>{let e=Math.max(-1,...r.weeks.map(e=>e.position))+1,t=await n({name:i,position:e});r.weeks.push(t),r.newModel=!1,r.scope=`all`,r.selectedId=null,r.blocks.push(...await f(r.semesterId,o.map(e=>({...ce(e),week_id:t.id})))),await z(r,[r.monday],t.id)})}),l(`#tt-until`,`submit`,async(e,t)=>{e.preventDefault();let n=t.until.value,i=E(r.monday,n),o=i.filter(e=>{let t=r.schedule.weekIdOn(e);return t&&t!==s.id}).length;(!o||await A(`${o===1?`Una settimana usa`:`${o} settimane usano`} un altro modello. Vuoi sostituirlo con «${s.name}»?`,{ok:`Sostituisci`}))&&(r.until=n,a(async()=>{await z(r,i,s.id),r.message=`«${s.name}» vale ora per ${i.length===1?`questa settimana`:`${i.length} settimane, da ${j(i[0])} a ${j(i.at(-1))}`}.`}))}),l(`[data-fix-kind]`,`click`,()=>a(async()=>{for(let e of _e(r))Object.assign(e,await c(e.id,{is_study:O(e.title)}))})),l(`[data-attach-day]`,`click`,async(t,n)=>{let i=Number(n.dataset.attachDay);await A(`Annullare le modifiche di ${e[i]} e tornare al modello?`,{ok:`Torna al modello`})&&(r.selectedId=null,a(()=>me(r,i)))}),l(`.tt-tools`,`toggle`,(e,t)=>{t.open?r.openTool=t.dataset.tool:r.openTool===t.dataset.tool&&(r.openTool=null)}),l(`#tt-copy-day`,`submit`,async(t,n)=>{t.preventDefault();let i=Number(n.from.value),o=[...n.querySelectorAll(`[name="to"]:checked`)].map(e=>Number(e.value)).filter(e=>e!==i);if(!o.length)return;let s=o.map(t=>e[t]).join(`, `);await A(`Sostituire i blocchi di ${s} con quelli di ${e[i]}?`,{ok:`Copia`})&&(r.copyFrom=i,r.selectedId=null,a(()=>pe(r,i,o)))}),l(`#tt-rename`,`submit`,(e,t)=>{e.preventDefault();let n=t.name.value.trim();n&&a(async()=>Object.assign(s,await _(s.id,{name:n})))}),l(`[data-model-delete]`,`click`,async()=>{let e=r.plan.filter(e=>e.week_id===s.id).length;await A(`Eliminare il modello «${s.name}» con tutti i suoi blocchi? ${e===1?`La settimana che lo usa resterà vuota`:`Le ${e} settimane che lo usano resteranno vuote`}.`)&&a(async()=>{await o(s.id),r.weeks=r.weeks.filter(e=>e.id!==s.id),r.blocks=r.blocks.filter(e=>e.week_id!==s.id),r.plan=r.plan.filter(e=>e.week_id!==s.id),r.selectedId=null})})}function xe(e,t){let n=ie(e,t);return{on:e=>n.get(e)||0}}var B=(e,t)=>!!e.studied&&t<=v();function Se(t,n,r){let{schedule:i}=t,a=v(),o=0,s=0,c=e.map((e,c)=>{let l=h(n,c),u=k(t.periods,l),d=u?0:i.studyMinutesOn(l),f=i.customDay(l),p=i.blocksOn(l).filter(e=>!e.is_study).length;o+=d;let m=B(t,l),g=m?t.studied.on(l):0;s+=g;let _=u?`vac.`:d?M(d):`–`,v=[`tt-month-day`];return l===a&&v.push(`today`),l.slice(0,7)!==r&&v.push(`is-out`),f&&v.push(`is-custom`),m&&v.push(`is-past`),`<span class="${v.join(` `)}" title="${e} ${Number(l.slice(8))}${m?`, ${M(g)} studiate`:``}${u?`, vacanza`:d?`, ${M(d)} previste`:``}${f?`, diverso dal modello`:``}${p?`, ${p} ${p===1?`impegno`:`impegni`}`:``}">
      <small>${Number(l.slice(8))}</small>
      ${m?`<b>${g||d?M(g):`–`}</b>${d||u?`<small>${d?`<i>su </i>`:``}${_}</small>`:``}`:`<b>${_}</b>`}
    </span>`}).join(``),l=i.weekIdOn(n),u=j(n);return`
    <div class="tt-month-row">
      <div class="tt-month-week">
        <strong>${u}</strong>
        <select data-assign="${n}" data-saves aria-label="Modello per ${u}">
          <option value="">Nessun modello</option>
          ${he(t,l)}
        </select>
      </div>
      <button type="button" class="ghost tt-month-days" data-open-week="${n}" aria-label="Apri la settimana ${u}">${c}</button>
      <span class="tt-month-total">${B(t,n)?`<strong>${M(s)}</strong> <small class="muted">${o?`studiate <span>su ${M(o)}</span>`:`studiate`}</small>`:`<strong>${M(o)}</strong> <small class="muted">previste</small>`}</span>
    </div>`}function Ce(t){let[n,r]=t.month.split(`-`).map(Number),i=te(n,r-1);return`
    <section class="card tt-month">
      <div class="tt-month-nav">
        <button type="button" class="ghost" data-month="-1" aria-label="Mese precedente">‹</button>
        <h2>${d[r-1]} ${n}</h2>
        <button type="button" class="ghost" data-month="1" aria-label="Mese successivo">›</button>
      </div>
      <p class="muted tt-month-hint">${t.studied?`Fino a oggi ogni giorno mostra le ore studiate davvero e sotto quelle previste, poi solo quelle previste.`:`Ogni giorno mostra le ore di studio previste.`} Tocca una settimana per aprirla e modificarla.</p>
      <div class="tt-month-row tt-month-head" aria-hidden="true">
        <span></span>
        <div class="tt-month-days">${e.map(e=>`<span>${e}</span>`).join(``)}</div>
        <span></span>
      </div>
      ${i.map(e=>Se(t,e,t.month)).join(``)}
    </section>`}function we(e,t,{redraw:n,run:r}){e.querySelectorAll(`[data-month]`).forEach(e=>e.addEventListener(`click`,()=>{let[r,i]=t.month.split(`-`).map(Number),a=new Date(r,i-1+Number(e.dataset.month),1,12);t.month=`${a.getFullYear()}-${String(a.getMonth()+1).padStart(2,`0`)}`,n()})),e.querySelectorAll(`[data-assign]`).forEach(e=>e.addEventListener(`change`,()=>r(()=>z(t,[e.dataset.assign],e.value||null)))),e.querySelectorAll(`[data-open-week]`).forEach(e=>e.addEventListener(`click`,()=>{t.tab=`week`,t.monday=e.dataset.openWeek,t.selectedId=null,t.error=``,n()}))}var Te=7,V=48,Ee=15,H=15,U=420,W=1380,G=[`Lun`,`Mar`,`Mer`,`Gio`,`Ven`,`Sab`,`Dom`],De=[{study:!0,label:`Studio`},{study:!1,label:`Lezione o impegno`}],Oe=[{mins:30,label:`30m`},{mins:60,label:`1h`},{mins:90,label:`1h30`},{mins:120,label:`2h`},{mins:180,label:`3h`}],ke=[`#4a78d0`,`#e0a0dc`,`#f4c6aa`,`#7fd6a0`,`#f2d35c`,`#ff7b7b`,`#5fd0d0`,`#a98bff`];function K(e){let[t,n]=e.split(`:`).map(Number);return t*60+n}function q(e){let t=Math.max(0,Math.min(1440,Math.round(e)));return`${String(Math.floor(t/60)).padStart(2,`0`)}:${String(t%60).padStart(2,`0`)}`}function J(e){return Math.round(e/Ee)*Ee}function Y(e,t,n){return Math.max(t,Math.min(n,e))}function X(e){return/^#[0-9a-fA-F]{6}$/.test(e||``)?e.toLowerCase():`#4a78d0`}function Ae(e){if(!/^#[0-9a-fA-F]{6}$/.test(e||``))return`#ffffff`;let t=parseInt(e.slice(1,3),16),n=parseInt(e.slice(3,5),16),r=parseInt(e.slice(5,7),16);return(t*299+n*587+r*114)/1e3>150?`#101a3a`:`#ffffff`}function je(){return(new Date().getDay()+6)%7}function Me(e){return U+e/V*60}function Z(e){return(e-U)/60*V}function Ne(e,t,n){return`${q(e)}–${q(t)}${n?` · studio`:``}`}function Q(e){return G.flatMap((t,n)=>e.schedule.blocksOn(N(e,n)))}function Pe(e){return e.monday===D(v())?je():-1}function Fe(e){let t=e.map(e=>({block:e,a:Math.max(e.start_minutes,U),end:Math.min(e.end_minutes,W)})).filter(e=>e.end>e.a).sort((e,t)=>e.a-t.a||t.end-e.end),n=new Map,r=[],i=-1,a=()=>{if(!r.length)return;let e=[];for(let t of r){let n=e.findIndex(e=>e<=t.a);n===-1?(n=e.length,e.push(t.end)):e[n]=t.end,t.col=n}let t=e.length;for(let e of r)n.set(String(e.block.id),{col:e.col,totalCols:t});r=[],i=-1};for(let e of t)r.length&&e.a>=i&&a(),r.push(e),i=Math.max(i,e.end);return a(),n}async function Ie(e){e.innerHTML=`
    <main class="tt-page">
      <div class="bento-grid">
        <section class="card bento-hero">
          <div class="bento-hero-inner">
            <div class="bento-hero-left">
              <div class="bento-date-badge st-hero-badge">Orario</div>
              <div class="bento-hero-sub"><span id="tt-status" class="muted">Caricamento…</span></div>
            </div>
            <div class="tt-hero-right">
              <div class="pill stats" id="tt-stats" hidden></div>
              <button type="button" class="bento-primary-btn" id="tt-add-quick" hidden>+ Nuovo blocco</button>
            </div>
          </div>
        </section>
        <div id="tt-body"></div>
      </div>
    </main>
  `;let n=e.querySelector(`#tt-status`),i=e.querySelector(`#tt-body`),o=e.querySelector(`#tt-add-quick`);try{let e=await s();if(!e){n.textContent=`Prima crea l’anno accademico dalla Home.`;return}let c=await g(e.id);n.textContent=`${c.name} · Anno accademico ${e.label}`;let[l,d,f,p,m,h,_,x,T]=await Promise.all([w(c.id),b(),u(),r(),a(),C(),S(),t().catch(()=>null),y().catch(()=>null)]);if(!i.isConnected)return;let E={semesterId:c.id,subjects:l,blocks:d,weeks:f,plan:p,days:m,periods:_,studied:x&&T?xe(x,T):null,schedule:null,tab:`week`,monday:D(v()),scope:`all`,until:[...ee(h,v()).values()].sort().at(-1)||``,newModel:!1,openTool:null,message:``,month:v().slice(0,7),queue:Promise.resolve(),copies:new Map,selectedId:null,draft:{title:``,subject_id:null,color:`#4a78d0`,days:[je()],start_minutes:540,end_minutes:600,is_study:!0},focusTitleOnDraw:!1,error:``},O=(e={},t=!0)=>{let n=e.day_of_week==null?E.draft.days:[e.day_of_week];if(!n.length||n.some(e=>!F(E,e))){E.error=n.length?`Prima scegli un modello per questa settimana.`:`Scegli almeno un giorno.`,$(i,E,O);return}let r=e.is_study??E.draft.is_study,a=Y(e.start_minutes??E.draft.start_minutes,0,1425),o=Y(e.end_minutes??E.draft.end_minutes,a+H,1440),s=e.subject_id===void 0?E.draft.subject_id:e.subject_id,c=E.subjects.find(e=>e.id===s),l=(e.title??E.draft.title??``).trim();return E.run(async()=>{let i=await de(E,n,{start_minutes:a,end_minutes:o,title:l||c?.name||(r?`Studio`:`Impegno`),color:X(e.color??(c?.color||E.draft.color)),subject_id:s,is_study:r});E.draft.title=``,E.selectedId=i.length===1?i[0].id:null,E.focusTitleOnDraw=t&&i.length===1&&!l&&!c})};o.onclick=()=>O({},!0),$(i,E,O);let te=()=>{i.isConnected?!document.hidden&&!i.contains(document.activeElement)&&$(i,E,O):document.removeEventListener(`visibilitychange`,te)};document.addEventListener(`visibilitychange`,te);let k=e=>{if(!i.isConnected)window.removeEventListener(`keydown`,k);else if(e.key===`Escape`&&E.selectedId!=null)E.selectedId=null,$(i,E,O);else if((e.key===`Delete`||e.key===`Backspace`)&&E.selectedId!=null&&![`INPUT`,`TEXTAREA`,`SELECT`].includes(document.activeElement?.tagName)){let t=E.blocks.find(e=>String(e.id)===String(E.selectedId));if(!t||E.tab!==`week`)return;e.preventDefault(),E.run(()=>fe(E,t))}};window.addEventListener(`keydown`,k)}catch(e){n.textContent=`Errore: `+e.message}}function Le(e,t){let n=N(e,t),r=k(e.periods,n),i=r?0:e.schedule.studyMinutesOn(n),a=B(e,n)?e.studied.on(n):null;return a||i&&a!=null?`<b>${M(a)}<i> fatte</i></b> <span>${r?`vacanza`:i?`<i>su </i>${M(i)}`:``}</span>`:r?`vacanza`:i?`${M(i)}<i> studio</i>`:`–`}function Re(e){let t=new Date,n=Pe(e),r=t.getHours()*60+t.getMinutes(),i=Array.from({length:17},(e,t)=>{let n=Te+t;return`<span style="top:${t*V}px">${String(n).padStart(2,`0`)}</span>`}).join(``),a=e.mobileDay??je(),o=G.map((t,r)=>`<div class="${r===n?`today`:``}${r===a?` is-focus`:``}" data-day-head="${r}" role="button" tabindex="0" aria-pressed="${r===a}">
        ${t} ${Number(N(e,r).slice(8))}
        <small>${Le(e,r)}</small>
        ${P(e,r)?`<button type="button" class="tt-day-only" data-attach-day="${r}" data-saves title="Questo giorno è diverso dal modello. Tocca per tornare al modello">diverso ↺</button>`:``}
      </div>`).join(``),s=Q(e);return`
    <div class="tt-grid-wrap" id="tt-grid-wrap" data-focus-day="${a}">
      <div class="sh">
        <div></div>
        ${o}
      </div>
      <div class="sb">
        <div class="sl" style="height:768px">${i}</div>
        ${G.map((t,i)=>{let a=!F(e,i),o=s.filter(e=>e.day_of_week===i),c=Fe(o),l=o.map(t=>{let n=Math.max(t.start_minutes,U),r=Math.min(t.end_minutes,W);if(r<=n)return``;let i=Z(n),o=Math.max(18,Z(r)-i-1),s=X(t.color),l=Ae(s),u=c.get(String(t.id))||{col:0,totalCols:1},d=u.col/u.totalCols*100,f=100/u.totalCols,p=!a&&e.selectedId!=null&&String(t.id)===String(e.selectedId);return`
          <div
            class="bl${t.is_study?``:` is-other`}${p?` sel`:``}${o<30?` is-compact`:``}"
            data-block="${t.id}"
            ${a?``:`tabindex="0" role="button"`}
            aria-label="${x(t.title)} ${q(t.start_minutes)}-${q(t.end_minutes)}"
            style="top:${i}px;height:${o}px;left:calc(${d}% + 2px);width:calc(${f}% - 4px);--block:${s};background:${s};color:${l}"
          >
            <div class="bl-handle top" data-resize="top" title="Trascina per cambiare l'ora di inizio"></div>
            <div class="bl-content">
              <span class="bl-title">${x(t.title)}</span>
              <small class="bl-time">${Ne(t.start_minutes,t.end_minutes,t.is_study)}</small>
            </div>
            <div class="bl-handle bottom" data-resize="bottom" title="Trascina per allungare o accorciare"></div>
          </div>
        `}).join(``),u=i===n&&r>=U&&r<W?`<div class="nowl" style="top:${Z(r)}px"></div>`:``;return`<div class="scol${i===n?` today`:``}${a?` is-locked`:``}" data-day="${i}" style="height:768px">${l}${u}</div>`}).join(``)}
      </div>
    </div>
  `}function ze(e,t){let n=!!e,r=e||t.draft,i=X(r.color),a=Math.max(H,r.end_minutes-r.start_minutes),o=[...new Set([...ke,...t.subjects.map(e=>X(e.color)).filter(Boolean)])].slice(0,10),s=`
    <div class="tt-chips">
      <button
        type="button"
        class="ghost tt-chip${r.subject_id?``:` active`}"
        data-pick-subject=""
      >Personale</button>
      ${t.subjects.map(e=>{let t=r.subject_id===e.id,n=X(e.color);return`
            <button
              type="button"
              class="ghost tt-chip${t?` active`:``}"
              data-pick-subject="${e.id}"
              style="--chip-c:${n}"
            >
              <span class="dot" style="background:${n}"></span>
              <span>${x(e.name)}</span>
            </button>
          `}).join(``)}
    </div>
  `,c=r=>n?e.day_of_week===r:t.draft.days.includes(r),l=`
    <div class="tt-day-pills" role="group" aria-label="Giorno della settimana">
      ${G.map((r,i)=>`
          <button
            type="button"
            class="ghost tt-pill${c(i)?` active`:``}"
            data-pick-day="${i}"
            aria-pressed="${c(i)}"
            ${(n?oe(t,e,i):F(t,i))?``:`disabled`}
          >${r}</button>
        `).join(``)}
    </div>
  `,u=`
    <div class="tt-dur-pills">
      ${Oe.map(e=>`
          <button
            type="button"
            class="ghost tt-pill${a===e.mins?` active`:``}"
            data-pick-dur="${e.mins}"
          >${e.label}</button>
        `).join(``)}
    </div>
  `,d=`
    <div class="tt-kind-pills" role="group" aria-label="Tipo di blocco">
      ${De.map(e=>`
          <button
            type="button"
            class="ghost tt-pill${!!r.is_study===e.study?` active`:``}"
            data-pick-study="${e.study?`1`:``}"
            aria-pressed="${!!r.is_study===e.study}"
          >${e.label}</button>
        `).join(``)}
    </div>
  `,f=`
    <div class="tt-color-bar">
      ${o.map(e=>`
            <button
              type="button"
              class="tt-swatch${i===e?` active`:``}"
              data-pick-color="${e}"
              style="background:${e}"
              aria-label="Colore ${e}"
            ></button>
          `).join(``)}
      <input type="color" data-field="color" value="${i}" aria-label="Colore personalizzato" title="Scegli colore personalizzato" />
    </div>
  `;return`
    <section class="card tt-panel${n?` is-editing`:``}" id="tt-panel">
      <div class="tt-panel-head">
        <div class="tt-panel-title">
          <span class="dot" style="background:${i}"></span>
          <h2>${n?`Modifica blocco`:`Nuovo blocco`}</h2>
        </div>
        ${n?`<div class="tt-panel-head-actions">
                 <button type="button" class="ghost day-mini-btn" data-action="duplicate" title="Duplica blocco">Duplica</button>
                 <button type="button" class="ghost day-mini-btn sub-danger-btn" data-action="delete" title="Elimina blocco">Elimina</button>
                 <button type="button" class="ghost day-mini-btn" data-action="close" aria-label="Chiudi">✕</button>
               </div>`:``}
      </div>

      <div class="stack tt-panel-stack">
        ${n?`<p class="muted tt-create-hint">${e.day_id?`Le modifiche valgono solo per questo giorno.`:t.scope===`day`?`Le modifiche varranno solo per questo giorno: le altre settimane restano uguali.`:`Le modifiche valgono per tutte le settimane con questo modello.`}</p>`:`<p class="muted tt-create-hint">Trascina sulla griglia, oppure compila qui sotto e scegli anche più giorni insieme.</p>`}

        <div class="tt-field-group">
          <span class="sub-field-lbl">Tipo</span>
          ${d}
        </div>

        <div class="tt-field-group">
          <span class="sub-field-lbl">Materia rapida</span>
          ${s}
        </div>

        <div class="tt-field-group">
          <label class="sub-field-lbl" for="tt-title-input">Titolo</label>
          <input
            id="tt-title-input"
            type="text"
            data-field="title"
            value="${x(r.title)}"
            placeholder="Es. Studio, Ripasso, Palestra…"
          />
        </div>

        <div class="tt-field-group">
          <span class="sub-field-lbl">${n?`Giorno`:`Giorni`}</span>
          ${l}
        </div>

        <div class="tt-field-group">
          <span class="sub-field-lbl">Orario e durata</span>
          <div class="tt-time-row">
            <input type="time" step="900" data-field="start_minutes" value="${q(r.start_minutes)}" aria-label="Inizio" />
            <span class="muted">→</span>
            <input type="time" step="900" data-field="end_minutes" value="${q(r.end_minutes)}" aria-label="Fine" />
          </div>
          ${u}
        </div>

        <div class="tt-field-group">
          <span class="sub-field-lbl">Colore</span>
          ${f}
        </div>

        ${n?``:`<button type="button" id="tt-create-submit" data-saves>+ Aggiungi all'orario</button>`}
      </div>
    </section>
  `}function Be(e,t){let n=e.closest(`.tt-page`),r=n?.querySelector(`#tt-stats`);if(!r)return;let i=t.tab===`week`;if(r.hidden=!i,n.querySelector(`#tt-add-quick`).hidden=!i||!G.some((e,n)=>F(t,n)),!i)return;let a=Q(t),o=a.filter(e=>!e.is_study).reduce((e,t)=>e+t.end_minutes-t.start_minutes,0),s=a.filter(e=>e.is_study&&!k(t.periods,N(t,e.day_of_week))),c=new Set(s.map(e=>e.day_of_week)).size,l=B(t,t.monday)?G.reduce((e,n,r)=>e+t.studied.on(N(t,r)),0):null;r.innerHTML=`
    ${l==null?``:`<span><strong>${M(l)}</strong> studiate</span>`}
    <span><strong>${M(ne(s))}</strong> ${l==null?`di studio`:`previste`}</span>
    <span><strong>${M(o)}</strong> di lezioni e impegni</span>
    <span><strong>${7-c}</strong> ${7-c==1?`giorno`:`giorni`} senza studio</span>
  `}function Ve(e){let t=Q(e).filter(e=>e.end_minutes<=U||e.start_minutes>=W);return t.length?`<p class="tt-hidden-blocks"><span class="muted">Fuori dalla griglia:</span> ${t.map(t=>{let n=`${G[t.day_of_week]} ${q(t.start_minutes)}–${q(t.end_minutes)} ${x(t.title)}`;return F(e,t.day_of_week)?`<button type="button" class="ghost tt-pill" data-select-block="${t.id}">${n}</button>`:`<span>${n}</span>`}).join(` `)}</p>`:``}function $(e,t,n){t.schedule=re(t),Be(e,t),T(`orario`,t);let r=()=>$(e,t,n),i=r=>(e.querySelectorAll(`[data-saves]`).forEach(e=>e.disabled=!0),t.queue=t.queue.then(async()=>{t.error=``,t.message=``;try{await r()}catch(e){t.error=`Errore: `+e.message}e.isConnected&&$(e,t,n)}),t.queue);t.run=i;let a=`
    ${t.error?`<p class="muted tt-err" role="alert">${x(t.error)}</p>`:``}
    ${t.message?`<p class="tt-msg" role="status">${x(t.message)}</p>`:``}
    <div class="tt-tabs" role="group" aria-label="Vista dell'orario">
      <button type="button" class="ghost tt-tab${t.tab===`week`?` active`:``}" data-tab="week" aria-pressed="${t.tab===`week`}">Settimana</button>
      <button type="button" class="ghost tt-tab${t.tab===`month`?` active`:``}" data-tab="month" aria-pressed="${t.tab===`month`}">Mese</button>
    </div>`,o=()=>e.querySelectorAll(`[data-tab]`).forEach(e=>e.addEventListener(`click`,()=>{t.tab=e.dataset.tab,t.selectedId=null,t.error=``,t.message=``,t.tab===`month`&&(t.month=N(t,3).slice(0,7)),r()}));if(t.tab===`month`){t.selectedId=null,e.innerHTML=a+Ce(t),o(),we(e,t,{redraw:r,run:i});return}let s=t.selectedId==null?null:t.blocks.find(e=>String(e.id)===String(t.selectedId))||null;s&&(t.mobileDay=s.day_of_week);let c=G.map((e,t)=>t).filter(e=>F(t,e));if(t.draft.days=t.draft.days.filter(e=>c.includes(e)),e.innerHTML=`
    ${a}
    ${ge(t)}
    ${ve(t)}
    <div class="tt-layout">
      <section class="card tt-grid-card">
        <div class="tt-grid-hint">
          <span><span class="tt-hint-phone">Tocca un giorno per vederlo · </span>${c.length?`Trascina sul vuoto per creare · Trascina un blocco per spostarlo · Tocca un blocco per modificarlo`:`Scegli un modello per iniziare`}</span>
          <span class="tt-legend"><i></i> studio <i class="is-other"></i> lezioni e impegni</span>
        </div>
        ${Ve(t)}
        ${Re(t)}
      </section>
      <aside class="tt-sidebar">
        ${c.length?ze(s,t):``}
        ${s?``:ye(t)}
      </aside>
    </div>
  `,o(),be(e,t,{redraw:r,run:i}),e.querySelectorAll(`[data-select-block]`).forEach(e=>e.addEventListener(`click`,()=>{t.selectedId=e.dataset.selectBlock,r()})),t.focusTitleOnDraw){t.focusTitleOnDraw=!1;let n=e.querySelector(`#tt-title-input`);n&&(n.focus(),n.select())}He(e,t,n),Ue(e,t,s,n)}function He(e,t,n){let r=e.querySelector(`#tt-grid-wrap`);if(!r)return;let i=[...r.querySelectorAll(`.scol[data-day]`)],a=[...r.querySelectorAll(`[data-day-head]`)],o=()=>{i.forEach(e=>e.classList.remove(`drop-target`)),a.forEach(e=>e.classList.remove(`drop-target`))},s=e=>{o(),i[e]?.classList.add(`drop-target`),a[e]?.classList.add(`drop-target`)},c=e=>{let t=i.map((e,t)=>({i:t,r:e.getBoundingClientRect()})).filter(e=>e.r.width>0);for(let{i:n,r}of t)if(e>=r.left&&e<=r.right)return n;return t.length?e<t[0].r.left?t[0].i:t[t.length-1].i:0},l=e=>{t.mobileDay=e,r.dataset.focusDay=String(e),a.forEach((t,n)=>{t.classList.toggle(`is-focus`,n===e),t.setAttribute(`aria-pressed`,String(n===e))})};a.forEach((e,t)=>{e.addEventListener(`click`,()=>l(t)),e.addEventListener(`keydown`,n=>{n.target===e&&(n.key===`Enter`||n.key===` `)&&(n.preventDefault(),l(t))})}),r.querySelectorAll(`[data-block]`).forEach(r=>{r.addEventListener(`keydown`,i=>{(i.key===`Enter`||i.key===` `)&&(i.preventDefault(),t.selectedId=r.dataset.block,t.error=``,$(e,t,n))})});let u=!1;r.addEventListener(`pointerdown`,r=>{if(r.button!==0&&r.pointerType===`mouse`)return;let a=r.target.closest(`[data-resize]`),l=r.target.closest(`[data-block]`);if(r.target.closest(`.scol.is-locked`))return;if(a&&l){let i=t.blocks.find(e=>String(e.id)===String(l.dataset.block));if(!i)return;r.preventDefault(),r.stopPropagation();let o=a.dataset.resize,s=i.start_minutes,c=i.end_minutes,d=s,f=c,p=r.clientY,m=l.querySelector(`.bl-time`);l.classList.add(`is-interacting`),document.body.classList.add(`tt-resizing`);let h=e=>{let t=(e.clientY-p)/V*60;o===`bottom`?f=Y(J(c+t),s+H,W):d=Y(J(s+t),U,c-H);let n=Z(d),r=Math.max(18,Z(f)-n-1);l.style.top=`${n}px`,l.style.height=`${r}px`,l.classList.toggle(`is-compact`,r<30),m&&(m.textContent=Ne(d,f,i.is_study))},g=()=>{window.removeEventListener(`pointermove`,h),window.removeEventListener(`pointerup`,v),window.removeEventListener(`pointercancel`,_),l.classList.remove(`is-interacting`),document.body.classList.remove(`tt-resizing`)},_=()=>{g(),$(e,t,n)},v=()=>{g(),u=!0,setTimeout(()=>{u=!1},50),d===s&&f===c?(t.selectedId=i.id,$(e,t,n)):t.run(()=>L(t,i,{start_minutes:d,end_minutes:f}))};window.addEventListener(`pointermove`,h),window.addEventListener(`pointerup`,v),window.addEventListener(`pointercancel`,_);return}if(l){let a=t.blocks.find(e=>String(e.id)===String(l.dataset.block));if(!a)return;r.preventDefault();let d=a.day_of_week,f=a.start_minutes,p=a.end_minutes,m=p-f,h=d,g=f,_=p,v=!1,y=r.clientX,b=r.clientY,x=l.querySelector(`.bl-time`),S=e=>{if(!v&&Math.hypot(e.clientX-y,e.clientY-b)<4)return;v||(v=!0,l.classList.add(`is-interacting`),document.body.classList.add(`tt-moving`),l.style.left=`2px`,l.style.width=`calc(100% - 4px)`);let n=c(e.clientX);n!==h&&i[n]&&oe(t,a,n)&&(h=n,i[n].appendChild(l)),s(h);let r=(e.clientY-b)/V*60;g=Y(J(f+r),U,W-m),_=g+m,l.style.top=`${Z(g)}px`,x&&(x.textContent=Ne(g,_,a.is_study))},C=()=>{window.removeEventListener(`pointermove`,S),window.removeEventListener(`pointerup`,T),window.removeEventListener(`pointercancel`,w),l.classList.remove(`is-interacting`),document.body.classList.remove(`tt-moving`),o()},w=()=>{C(),$(e,t,n)},T=()=>{C(),v&&(u=!0,setTimeout(()=>{u=!1},50)),v?(t.selectedId=a.id,h===d&&g===f&&_===p?$(e,t,n):t.run(()=>L(t,a,{day_of_week:h,start_minutes:g,end_minutes:_}))):(t.selectedId=a.id,t.error=``,$(e,t,n))};window.addEventListener(`pointermove`,S),window.addEventListener(`pointerup`,T),window.addEventListener(`pointercancel`,w);return}let d=r.target.closest(`.scol[data-day]`);if(d&&r.pointerType===`mouse`){r.preventDefault();let e=Number(d.dataset.day),i=d.getBoundingClientRect(),a=Y(J(Me(r.clientY-i.top)),U,1365),c=a,l=Y(a+60,a+H,W),f=!1,p=document.createElement(`div`),m=t.subjects.find(e=>e.id===t.draft.subject_id),h=X(m?.color||t.draft.color),g=t.draft.title.trim()||m?.name||(t.draft.is_study?`Studio`:`Nuovo blocco`);p.className=`bl tt-draft`,p.style.background=h,p.style.color=Ae(h),p.innerHTML=`<div class="bl-content"><span class="bl-title">${x(g)}</span><small class="bl-time"></small></div>`;let _=()=>{let e=Z(c),t=Math.max(18,Z(l)-e-1);p.style.top=`${e}px`,p.style.height=`${t}px`,p.querySelector(`.bl-time`).textContent=`${q(c)}–${q(l)}`},v=r.clientY,y=t=>{if(!f&&Math.abs(t.clientY-v)>=8&&(f=!0,d.appendChild(p),s(e)),!f)return;let n=Y(J(Me(t.clientY-i.top)),U,W);n>=a?(c=a,l=Y(Math.max(a+H,n),435,W)):(c=Y(n,U,a-H),l=a),_()},b=()=>{window.removeEventListener(`pointermove`,y),window.removeEventListener(`pointerup`,C),window.removeEventListener(`pointercancel`,S),p.remove(),o()},S=()=>b(),C=()=>{b(),u=!0,setTimeout(()=>{u=!1},50),n({day_of_week:e,start_minutes:c,end_minutes:l})};window.addEventListener(`pointermove`,y),window.addEventListener(`pointerup`,C),window.addEventListener(`pointercancel`,S)}}),r.addEventListener(`click`,e=>{if(u||e.target.closest(`[data-block]`))return;let t=e.target.closest(`.scol[data-day]`);if(!t||t.classList.contains(`is-locked`))return;let r=Number(t.dataset.day),i=t.getBoundingClientRect(),a=Y(J(Me(e.clientY-i.top)),U,1365);n({day_of_week:r,start_minutes:a,end_minutes:Y(a+60,a+H,W)})})}function Ue(e,t,n,r){let i=e.querySelector(`#tt-panel`);if(!i)return;let a=!!n,o=i=>{a?t.run(()=>L(t,n,i)):(Object.assign(t.draft,i),$(e,t,r))},s=e=>{let t=O(e);return t===null?{title:e}:{title:e,is_study:t}},c=()=>i.querySelectorAll(`[data-pick-study]`).forEach(e=>{let n=!!e.dataset.pickStudy===t.draft.is_study;e.classList.toggle(`active`,n),e.setAttribute(`aria-pressed`,String(n))}),l=i.querySelector(`[data-field="title"]`);l&&(l.addEventListener(`input`,r=>{if(!a){t.draft.title=r.target.value;return}let i=r.target.value.trim()||`Senza nome`,o=e.querySelector(`[data-block="${n.id}"] .bl-title`);o&&(o.textContent=i)}),l.addEventListener(`change`,e=>{let r=e.target.value.trim();a?(r||`Senza nome`)!==n.title&&o(s(r||`Senza nome`)):(Object.assign(t.draft,s(r)),c())}),l.addEventListener(`keydown`,e=>{e.key===`Enter`&&(e.preventDefault(),l.blur(),a||r())})),i.querySelector(`[data-field="color"]`)?.addEventListener(`change`,e=>{o({color:e.target.value})}),i.querySelectorAll(`[data-pick-color]`).forEach(e=>e.addEventListener(`click`,()=>{o({color:e.dataset.pickColor})})),i.querySelectorAll(`[data-pick-subject]`).forEach(e=>e.addEventListener(`click`,()=>{let r=e.dataset.pickSubject||null,i=a?n:t.draft,s=t.subjects.find(e=>e.id===i.subject_id),c=t.subjects.find(e=>e.id===r),l={subject_id:r};if(c){l.color=X(c.color);let e=(i.title||``).trim();(!e||e===`Nuovo`||e===`Nuovo blocco`||e===`Senza nome`||s&&e===s.name)&&(l.title=c.name)}else!a&&s&&i.title===s.name&&(l.title=``);o(l)})),i.querySelectorAll(`[data-pick-day]`).forEach(e=>e.addEventListener(`click`,()=>{let r=Number(e.dataset.pickDay);if(a){r!==n.day_of_week&&o({day_of_week:r});return}let{days:i}=t.draft;o({days:i.includes(r)?i.filter(e=>e!==r):[...i,r].sort()})})),i.querySelectorAll(`[data-pick-dur]`).forEach(e=>e.addEventListener(`click`,()=>{let r=Number(e.dataset.pickDur),i=(a?n:t.draft).start_minutes,s=i+r;s>W&&(s=W,i=Math.max(U,s-r)),o({start_minutes:i,end_minutes:s})})),i.querySelectorAll(`[data-pick-study]`).forEach(e=>e.addEventListener(`click`,()=>{o({is_study:!!e.dataset.pickStudy})})),i.querySelector(`[data-field="start_minutes"]`)?.addEventListener(`blur`,e=>{let r=a?n:t.draft;if(!e.target.value||K(e.target.value)===r.start_minutes)return;let i=Y(K(e.target.value),0,1425),s=r.end_minutes;s<=i&&(s=Math.min(1440,i+60)),s<=i||o({start_minutes:i,end_minutes:s})}),i.querySelector(`[data-field="end_minutes"]`)?.addEventListener(`blur`,e=>{let r=a?n:t.draft;if(!e.target.value||K(e.target.value)===r.end_minutes)return;let i=Y(K(e.target.value),H,1440),s=r.start_minutes;i<=s&&(s=Math.max(0,i-60)),i<=s||o({start_minutes:s,end_minutes:i})}),i.querySelector(`#tt-create-submit`)?.addEventListener(`click`,()=>{r({},!1)}),i.querySelector(`[data-action="duplicate"]`)?.addEventListener(`click`,()=>{if(!n)return;let e=n.end_minutes-n.start_minutes,i=n.day_of_week,a=n.end_minutes,o=a+e;o>W&&(oe(t,n,(i+1)%7)&&(i=(i+1)%7),a=n.start_minutes,o=n.end_minutes),r({day_of_week:i,start_minutes:a,end_minutes:o,title:n.title,color:n.color,subject_id:n.subject_id,is_study:n.is_study},!1)}),i.querySelector(`[data-action="delete"]`)?.addEventListener(`click`,()=>{t.run(()=>fe(t,n))}),i.querySelector(`[data-action="close"]`)?.addEventListener(`click`,()=>{t.selectedId=null,$(e,t,r)})}export{Ie as renderTimetable};