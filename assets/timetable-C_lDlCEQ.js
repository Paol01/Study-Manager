import{Ct as e,D as t,Dt as n,E as r,Et as i,G as a,Hn as o,J as s,Jn as c,Jt as l,Mn as u,O as d,Ot as f,T as p,U as m,Un as h,W as g,Wn as _,Y as v,Yt as y,dt as b,it as x,st as S,ut as C,wt as w}from"./index-8xkimYvo.js";import{n as T}from"./scene-CnOH7x2a.js";import{i as ee}from"./exams-DeaKALzp.js";import{a as E,i as D,n as O,o as te,r as k,s as ne,t as re}from"./timetable-DYlQ6cSf.js";import{t as A}from"./confirm-D7u7YXdP.js";import{n as j,s as ie,t as M}from"./format-BEsUS-zG.js";var N=(e,t)=>o(e.monday,t),ae=e=>e.schedule.weekIdOn(e.monday);function P(e,t){return e.schedule.customDay(N(e,t))}function F(e,t){return e.scope===`day`||!!(P(e,t)||ae(e))}function oe(e,t,n){return e.scope===`day`||!!P(e,n)==!!t.day_id}function se(e,t){let n=P(e,t);return n?{week_id:null,day_id:n.id}:{week_id:ae(e),day_id:null}}var ce=({subject_id:e,day_of_week:t,start_minutes:n,end_minutes:r,title:i,color:a,is_study:o})=>({subject_id:e,day_of_week:t,start_minutes:n,end_minutes:r,title:i,color:a,is_study:o});function le(e){e.schedule=re(e)}async function I(e,t){if(P(e,t))return;let n=N(e,t),i=e.schedule.blocksOn(n),a=await r(n);try{let t=i.map(()=>crypto.randomUUID()),r=await p(e.semesterId,i.map((e,n)=>({...ce(e),id:t[n],day_id:a.id})));i.forEach((i,a)=>e.copies.set(`${n} ${i.id}`,r.find(e=>e.id===t[a]))),e.days.push(a),e.blocks.push(...r),le(e)}catch(e){throw await g(a.id).catch(()=>{}),e}}async function ue(e,t){if(e.scope!==`day`||t.day_id)return t;let n=`${N(e,t.day_of_week)} ${t.id}`;return await I(e,t.day_of_week),e.copies.get(n)}async function L(e,t,n){let r=await ue(e,t);e.selectedId=r.id;let i=n.day_of_week!==void 0&&n.day_of_week!==r.day_of_week;i&&e.scope===`day`&&await I(e,n.day_of_week);let a=i?{...n,...se(e,n.day_of_week)}:n;Object.assign(r,await l(r.id,a))}async function de(e,t,n){if(e.scope===`day`)for(let n of t)await I(e,n);let r=await p(e.semesterId,t.map(t=>({...n,day_of_week:t,...se(e,t)})));return e.blocks.push(...r),r}async function fe(e,t){let n=await ue(e,t);await m([n.id]),e.blocks=e.blocks.filter(e=>e.id!==n.id),e.selectedId=null}async function pe(e,t,n){let r=e.schedule.blocksOn(N(e,t)).map(ce);for(let t of n){e.scope===`day`&&await I(e,t);let n=e.schedule.blocksOn(N(e,t)).map(e=>e.id),i=await p(e.semesterId,r.map(n=>({...n,day_of_week:t,...se(e,t)})));e.blocks.push(...i),await m(n),e.blocks=e.blocks.filter(e=>!n.includes(e.id)),le(e)}}async function me(e,t){let n=P(e,t);await g(n.id),e.days=e.days.filter(e=>e.id!==n.id),e.blocks=e.blocks.filter(e=>e.day_id!==n.id)}function he(e,t){return e.weeks.map(e=>`<option value="${e.id}" ${e.id===t?`selected`:``}>${c(e.name)}</option>`).join(``)}var R=e=>e.weeks.find(t=>t.id===e.schedule.weekIdOn(e.monday))||null;async function z(e,t,r){await d(t,r),e.plan=await n()}function ge(e){let t=R(e),n=(t,n)=>`<button type="button" class="ghost tt-pill${e.scope===t?` active`:``}" data-scope="${t}" aria-pressed="${e.scope===t}">${n}</button>`;return`
    <section class="card tt-weekbar">
      <div class="tt-weekbar-row">
        <button type="button" class="ghost" data-go="-7" aria-label="Settimana precedente">‹</button>
        <h2>${j(e.monday)}</h2>
        <button type="button" class="ghost" data-go="7" aria-label="Settimana successiva">›</button>
        ${e.monday===D(h())?``:`<button type="button" class="ghost day-mini-btn" data-go="0">Oggi</button>`}
        <label class="tt-model">Modello
          <select data-model data-saves aria-label="Modello di questa settimana">
            <option value="">Nessuno</option>
            ${he(e,t?.id)}
            <option value="new">+ Nuovo modello…</option>
          </select>
        </label>
        ${t?`<form class="tt-until" id="tt-until">
                 <label>Ripeti fino al <input type="date" name="until" min="${e.monday}" value="${e.until>e.monday?e.until:o(e.monday,6)}" required /></label>
                 <button type="submit" class="ghost" data-saves>Applica</button>
               </form>`:``}
      </div>
      ${e.newModel?`<form class="tt-weekbar-row tt-week-form" id="tt-week-form">
               <input type="text" name="name" placeholder="Nome, es. Sessione esami" aria-label="Nome del modello" required maxlength="60" />
               <select name="from" aria-label="Da cosa partire">
                 <option value="">Parti da vuoto</option>
                 ${e.weeks.map(e=>`<option value="${e.id}">Copia di ${c(e.name)}</option>`).join(``)}
               </select>
               <button type="submit" data-saves>Crea e usa in questa settimana</button>
               <button type="button" class="ghost" data-new-cancel>Annulla</button>
             </form>`:``}
      ${t?`<div class="tt-weekbar-row" role="group" aria-label="Quanto valgono le modifiche">
               <span class="tt-scope-lbl">Quando modifico, cambia:</span>
               ${n(`all`,`Ogni settimana «${c(t.name)}»`)}
               ${n(`day`,`Solo quel giorno`)}
             </div>`:e.newModel?``:`<p class="tt-empty">Questa settimana è vuota. ${e.weeks.length?`Scegli un modello qui sopra`:`Crea un modello`} per riempirla.</p>`}
    </section>`}function _e(e){let t=e.schedule.weekIdOn(e.monday);return e.blocks.filter(n=>{let r=P(e,n.day_of_week),i=n.day_id?r?.id===n.day_id:t&&n.week_id===t,a=O(n.title);return i&&!n.subject_id&&a!==null&&a!==n.is_study})}function ve(e){let t=_e(e);return t.length?`
    <div class="tt-notice" role="status">
      <p><strong>Controlla il tipo:</strong> ${t.map(e=>`${u[e.day_of_week]} ${c(e.title)} ${e.is_study?`conta come studio`:`non conta come studio`}`).join(` · `)}</p>
      <button type="button" data-fix-kind data-saves>Correggi</button>
    </div>`:``}function ye(e){let t=u.map((e,t)=>({d:e,i:t})).filter(({i:t})=>F(e,t)),n=R(e),r=t.some(({i:t})=>t===e.copyFrom)?e.copyFrom:t[0]?.i??0;return`
    ${t.length?`<details class="card tt-tools" data-tool="copy" ${e.openTool===`copy`?`open`:``}>
             <summary>Copia un giorno intero</summary>
             <form id="tt-copy-day">
               <label>Copia <select name="from">${t.map(({d:e,i:t})=>`<option value="${t}" ${t===r?`selected`:``}>${e}</option>`).join(``)}</select> su</label>
               <div class="tt-copy-days">${t.map(({d:e,i:t})=>`<label class="tt-check"><input type="checkbox" name="to" value="${t}" /> ${e}</label>`).join(``)}</div>
               <button type="submit" data-saves>Copia</button>
             </form>
           </details>`:``}
    ${n?`<details class="card tt-tools" data-tool="model" ${e.openTool===`model`?`open`:``}>
             <summary>Modello «${c(n.name)}»</summary>
             <form id="tt-rename">
               <input type="text" name="name" value="${c(n.name)}" aria-label="Nome del modello" required maxlength="60" />
               <button type="submit" class="ghost" data-saves>Rinomina</button>
             </form>
             <button type="button" class="ghost sub-danger-btn" data-model-delete data-saves>Elimina modello</button>
           </details>`:``}`}function be(e,n,{redraw:r,run:i}){let s=R(n),c=(t,n,r)=>e.querySelectorAll(t).forEach(e=>e.addEventListener(n,t=>r(t,e)));c(`[data-go]`,`click`,(e,t)=>{let i=Number(t.dataset.go);n.monday=i?o(n.monday,i):D(h()),n.selectedId=null,n.newModel=!1,n.error=``,r()}),c(`[data-scope]`,`click`,(e,t)=>{n.scope=t.dataset.scope,r()}),c(`[data-model]`,`change`,(t,a)=>{a.value===`new`?(n.newModel=!0,r(),e.querySelector(`#tt-week-form [name="name"]`)?.focus()):(n.selectedId=null,i(()=>z(n,[n.monday],a.value||null)))}),c(`[data-new-cancel]`,`click`,()=>{n.newModel=!1,r()}),c(`#tt-week-form`,`submit`,(e,r)=>{e.preventDefault();let a=r.name.value.trim();if(!a)return;let o=n.blocks.filter(e=>r.from.value&&e.week_id===r.from.value);i(async()=>{let e=Math.max(-1,...n.weeks.map(e=>e.position))+1,r=await t({name:a,position:e});n.weeks.push(r),n.newModel=!1,n.scope=`all`,n.selectedId=null,n.blocks.push(...await p(n.semesterId,o.map(e=>({...ce(e),week_id:r.id})))),await z(n,[n.monday],r.id)})}),c(`#tt-until`,`submit`,async(e,t)=>{e.preventDefault();let r=t.until.value,a=E(n.monday,r),o=a.filter(e=>{let t=n.schedule.weekIdOn(e);return t&&t!==s.id}).length;(!o||await A(`${o===1?`Una settimana usa`:`${o} settimane usano`} un altro modello. Vuoi sostituirlo con «${s.name}»?`,{ok:`Sostituisci`}))&&(n.until=r,i(async()=>{await z(n,a,s.id),n.message=`«${s.name}» vale ora per ${a.length===1?`questa settimana`:`${a.length} settimane, da ${j(a[0])} a ${j(a.at(-1))}`}.`}))}),c(`[data-fix-kind]`,`click`,()=>i(async()=>{for(let e of _e(n))Object.assign(e,await l(e.id,{is_study:O(e.title)}))})),c(`[data-attach-day]`,`click`,async(e,t)=>{let r=Number(t.dataset.attachDay);await A(`Annullare le modifiche di ${u[r]} e tornare al modello?`,{ok:`Torna al modello`})&&(n.selectedId=null,i(()=>me(n,r)))}),c(`.tt-tools`,`toggle`,(e,t)=>{t.open?n.openTool=t.dataset.tool:n.openTool===t.dataset.tool&&(n.openTool=null)}),c(`#tt-copy-day`,`submit`,async(e,t)=>{e.preventDefault();let r=Number(t.from.value),a=[...t.querySelectorAll(`[name="to"]:checked`)].map(e=>Number(e.value)).filter(e=>e!==r);if(!a.length)return;let o=a.map(e=>u[e]).join(`, `);await A(`Sostituire i blocchi di ${o} con quelli di ${u[r]}?`,{ok:`Copia`})&&(n.copyFrom=r,n.selectedId=null,i(()=>pe(n,r,a)))}),c(`#tt-rename`,`submit`,(e,t)=>{e.preventDefault();let n=t.name.value.trim();n&&i(async()=>Object.assign(s,await y(s.id,{name:n})))}),c(`[data-model-delete]`,`click`,async()=>{let e=n.plan.filter(e=>e.week_id===s.id).length;await A(`Eliminare il modello «${s.name}» con tutti i suoi blocchi? ${e===1?`La settimana che lo usa resterà vuota`:`Le ${e} settimane che lo usano resteranno vuote`}.`)&&i(async()=>{await a(s.id),n.weeks=n.weeks.filter(e=>e.id!==s.id),n.blocks=n.blocks.filter(e=>e.week_id!==s.id),n.plan=n.plan.filter(e=>e.week_id!==s.id),n.selectedId=null})})}function xe(e,t){let n=ie(e,t);return{on:e=>n.get(e)||0}}var B=(e,t)=>!!e.studied&&t<=h();function Se(e,t,n){let{schedule:r}=e,i=h(),a=0,s=0,c=u.map((c,l)=>{let u=o(t,l),d=k(e.periods,u),f=d?0:r.studyMinutesOn(u),p=r.customDay(u),m=r.blocksOn(u).filter(e=>!e.is_study).length;a+=f;let h=B(e,u),g=h?e.studied.on(u):0;s+=g;let _=d?`vac.`:f?M(f):`–`,v=[`tt-month-day`];return u===i&&v.push(`today`),u.slice(0,7)!==n&&v.push(`is-out`),p&&v.push(`is-custom`),h&&v.push(`is-past`),`<span class="${v.join(` `)}" title="${c} ${Number(u.slice(8))}${h?`, ${M(g)} studiate`:``}${d?`, vacanza`:f?`, ${M(f)} previste`:``}${p?`, diverso dal modello`:``}${m?`, ${m} ${m===1?`impegno`:`impegni`}`:``}">
      <small>${Number(u.slice(8))}</small>
      ${h?`<b>${g||f?M(g):`–`}</b>${f||d?`<small>${f?`<i>su </i>`:``}${_}</small>`:``}`:`<b>${_}</b>`}
    </span>`}).join(``),l=r.weekIdOn(t),d=j(t);return`
    <div class="tt-month-row">
      <div class="tt-month-week">
        <strong>${d}</strong>
        <select data-assign="${t}" data-saves aria-label="Modello per ${d}">
          <option value="">Nessun modello</option>
          ${he(e,l)}
        </select>
      </div>
      <button type="button" class="ghost tt-month-days" data-open-week="${t}" aria-label="Apri la settimana ${d}">${c}</button>
      <span class="tt-month-total">${B(e,t)?`<strong>${M(s)}</strong> <small class="muted">${a?`studiate <span>su ${M(a)}</span>`:`studiate`}</small>`:`<strong>${M(a)}</strong> <small class="muted">previste</small>`}</span>
    </div>`}function Ce(e){let[t,n]=e.month.split(`-`).map(Number),r=te(t,n-1);return`
    <section class="card tt-month">
      <div class="tt-month-nav">
        <button type="button" class="ghost" data-month="-1" aria-label="Mese precedente">‹</button>
        <h2>${_[n-1]} ${t}</h2>
        <button type="button" class="ghost" data-month="1" aria-label="Mese successivo">›</button>
      </div>
      <p class="muted tt-month-hint">${e.studied?`Fino a oggi ogni giorno mostra le ore studiate davvero e sotto quelle previste, poi solo quelle previste.`:`Ogni giorno mostra le ore di studio previste.`} Tocca una settimana per aprirla e modificarla.</p>
      <div class="tt-month-row tt-month-head" aria-hidden="true">
        <span></span>
        <div class="tt-month-days">${u.map(e=>`<span>${e}</span>`).join(``)}</div>
        <span></span>
      </div>
      ${r.map(t=>Se(e,t,e.month)).join(``)}
    </section>`}function we(e,t,{redraw:n,run:r}){e.querySelectorAll(`[data-month]`).forEach(e=>e.addEventListener(`click`,()=>{let[r,i]=t.month.split(`-`).map(Number),a=new Date(r,i-1+Number(e.dataset.month),1,12);t.month=`${a.getFullYear()}-${String(a.getMonth()+1).padStart(2,`0`)}`,n()})),e.querySelectorAll(`[data-assign]`).forEach(e=>e.addEventListener(`change`,()=>r(()=>z(t,[e.dataset.assign],e.value||null)))),e.querySelectorAll(`[data-open-week]`).forEach(e=>e.addEventListener(`click`,()=>{t.tab=`week`,t.monday=e.dataset.openWeek,t.selectedId=null,t.error=``,n()}))}var Te=7,V=48,Ee=15,H=15,U=420,W=1380,G=[`Lun`,`Mar`,`Mer`,`Gio`,`Ven`,`Sab`,`Dom`],De=[{study:!0,label:`Studio`},{study:!1,label:`Lezione o impegno`}],Oe=[{mins:30,label:`30m`},{mins:60,label:`1h`},{mins:90,label:`1h30`},{mins:120,label:`2h`},{mins:180,label:`3h`}],ke=[`#4a78d0`,`#e0a0dc`,`#f4c6aa`,`#7fd6a0`,`#f2d35c`,`#ff7b7b`,`#5fd0d0`,`#a98bff`];function K(e){let[t,n]=e.split(`:`).map(Number);return t*60+n}function q(e){let t=Math.max(0,Math.min(1440,Math.round(e)));return`${String(Math.floor(t/60)).padStart(2,`0`)}:${String(t%60).padStart(2,`0`)}`}function J(e){return Math.round(e/Ee)*Ee}function Y(e,t,n){return Math.max(t,Math.min(n,e))}function X(e){return/^#[0-9a-fA-F]{6}$/.test(e||``)?e.toLowerCase():`#4a78d0`}function Ae(e){if(!/^#[0-9a-fA-F]{6}$/.test(e||``))return`#ffffff`;let t=parseInt(e.slice(1,3),16),n=parseInt(e.slice(3,5),16),r=parseInt(e.slice(5,7),16);return(t*299+n*587+r*114)/1e3>150?`#101a3a`:`#ffffff`}function je(){return(new Date().getDay()+6)%7}function Me(e){return U+e/V*60}function Z(e){return(e-U)/60*V}function Ne(e,t,n){return`${q(e)}–${q(t)}${n?` · studio`:``}`}function Q(e){return G.flatMap((t,n)=>e.schedule.blocksOn(N(e,n)))}function Pe(e){return e.monday===D(h())?je():-1}function Fe(e){let t=e.map(e=>({block:e,a:Math.max(e.start_minutes,U),end:Math.min(e.end_minutes,W)})).filter(e=>e.end>e.a).sort((e,t)=>e.a-t.a||t.end-e.end),n=new Map,r=[],i=-1,a=()=>{if(!r.length)return;let e=[];for(let t of r){let n=e.findIndex(e=>e<=t.a);n===-1?(n=e.length,e.push(t.end)):e[n]=t.end,t.col=n}let t=e.length;for(let e of r)n.set(String(e.block.id),{col:e.col,totalCols:t});r=[],i=-1};for(let e of t)r.length&&e.a>=i&&a(),r.push(e),i=Math.max(i,e.end);return a(),n}async function Ie(t){t.innerHTML=`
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
  `;let r=t.querySelector(`#tt-status`),a=t.querySelector(`#tt-body`),o=t.querySelector(`#tt-add-quick`);try{let t=await s();if(!t){r.textContent=`Prima crea l’anno accademico dalla Home.`;return}let c=await v(t.id);r.textContent=`${c.name} · Anno accademico ${t.label}`;let[l,u,d,p,m,g,_,y,T]=await Promise.all([w(c.id),x(),f(),n(),i(),C(),S(),e().catch(()=>null),b().catch(()=>null)]);if(!a.isConnected)return;let E={semesterId:c.id,subjects:l,blocks:u,weeks:d,plan:p,days:m,periods:_,studied:y&&T?xe(y,T):null,schedule:null,tab:`week`,monday:D(h()),scope:`all`,until:[...ee(g,h()).values()].sort().at(-1)||``,newModel:!1,openTool:null,message:``,month:h().slice(0,7),queue:Promise.resolve(),copies:new Map,selectedId:null,draft:{title:``,subject_id:null,color:`#4a78d0`,days:[je()],start_minutes:540,end_minutes:600,is_study:!0},focusTitleOnDraw:!1,error:``},O=(e={},t=!0)=>{let n=e.day_of_week==null?E.draft.days:[e.day_of_week];if(!n.length||n.some(e=>!F(E,e))){E.error=n.length?`Prima scegli un modello per questa settimana.`:`Scegli almeno un giorno.`,$(a,E,O);return}let r=e.is_study??E.draft.is_study,i=Y(e.start_minutes??E.draft.start_minutes,0,1425),o=Y(e.end_minutes??E.draft.end_minutes,i+H,1440),s=e.subject_id===void 0?E.draft.subject_id:e.subject_id,c=E.subjects.find(e=>e.id===s),l=(e.title??E.draft.title??``).trim();return E.run(async()=>{let a=await de(E,n,{start_minutes:i,end_minutes:o,title:l||c?.name||(r?`Studio`:`Impegno`),color:X(e.color??(c?.color||E.draft.color)),subject_id:s,is_study:r});E.draft.title=``,E.selectedId=a.length===1?a[0].id:null,E.focusTitleOnDraw=t&&a.length===1&&!l&&!c})};o.onclick=()=>O({},!0),$(a,E,O);let te=()=>{a.isConnected?!document.hidden&&!a.contains(document.activeElement)&&$(a,E,O):document.removeEventListener(`visibilitychange`,te)};document.addEventListener(`visibilitychange`,te);let k=e=>{if(!a.isConnected)window.removeEventListener(`keydown`,k);else if(e.key===`Escape`&&E.selectedId!=null)E.selectedId=null,$(a,E,O);else if((e.key===`Delete`||e.key===`Backspace`)&&E.selectedId!=null&&![`INPUT`,`TEXTAREA`,`SELECT`].includes(document.activeElement?.tagName)){let t=E.blocks.find(e=>String(e.id)===String(E.selectedId));if(!t||E.tab!==`week`)return;e.preventDefault(),E.run(()=>fe(E,t))}};window.addEventListener(`keydown`,k)}catch(e){r.textContent=`Errore: `+e.message}}function Le(e,t){let n=N(e,t),r=k(e.periods,n),i=r?0:e.schedule.studyMinutesOn(n),a=B(e,n)?e.studied.on(n):null;return a||i&&a!=null?`<b>${M(a)}<i> fatte</i></b> <span>${r?`vacanza`:i?`<i>su </i>${M(i)}`:``}</span>`:r?`vacanza`:i?`${M(i)}<i> studio</i>`:`–`}function Re(e){let t=new Date,n=Pe(e),r=t.getHours()*60+t.getMinutes(),i=Array.from({length:17},(e,t)=>{let n=Te+t;return`<span style="top:${t*V}px">${String(n).padStart(2,`0`)}</span>`}).join(``),a=e.mobileDay??je(),o=G.map((t,r)=>`<div class="${r===n?`today`:``}${r===a?` is-focus`:``}" data-day-head="${r}" role="button" tabindex="0" aria-pressed="${r===a}">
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
        ${G.map((t,i)=>{let a=!F(e,i),o=s.filter(e=>e.day_of_week===i),l=Fe(o),u=o.map(t=>{let n=Math.max(t.start_minutes,U),r=Math.min(t.end_minutes,W);if(r<=n)return``;let i=Z(n),o=Math.max(18,Z(r)-i-1),s=X(t.color),u=Ae(s),d=l.get(String(t.id))||{col:0,totalCols:1},f=d.col/d.totalCols*100,p=100/d.totalCols,m=!a&&e.selectedId!=null&&String(t.id)===String(e.selectedId);return`
          <div
            class="bl${t.is_study?``:` is-other`}${m?` sel`:``}${o<30?` is-compact`:``}"
            data-block="${t.id}"
            ${a?``:`tabindex="0" role="button"`}
            aria-label="${c(t.title)} ${q(t.start_minutes)}-${q(t.end_minutes)}"
            style="top:${i}px;height:${o}px;left:calc(${f}% + 2px);width:calc(${p}% - 4px);--block:${s};background:${s};color:${u}"
          >
            <div class="bl-handle top" data-resize="top" title="Trascina per cambiare l'ora di inizio"></div>
            <div class="bl-content">
              <span class="bl-title">${c(t.title)}</span>
              <small class="bl-time">${Ne(t.start_minutes,t.end_minutes,t.is_study)}</small>
            </div>
            <div class="bl-handle bottom" data-resize="bottom" title="Trascina per allungare o accorciare"></div>
          </div>
        `}).join(``),d=i===n&&r>=U&&r<W?`<div class="nowl" style="top:${Z(r)}px"></div>`:``;return`<div class="scol${i===n?` today`:``}${a?` is-locked`:``}" data-day="${i}" style="height:768px">${u}${d}</div>`}).join(``)}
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
              <span>${c(e.name)}</span>
            </button>
          `}).join(``)}
    </div>
  `,l=r=>n?e.day_of_week===r:t.draft.days.includes(r),u=`
    <div class="tt-day-pills" role="group" aria-label="Giorno della settimana">
      ${G.map((r,i)=>`
          <button
            type="button"
            class="ghost tt-pill${l(i)?` active`:``}"
            data-pick-day="${i}"
            aria-pressed="${l(i)}"
            ${(n?oe(t,e,i):F(t,i))?``:`disabled`}
          >${r}</button>
        `).join(``)}
    </div>
  `,d=`
    <div class="tt-dur-pills">
      ${Oe.map(e=>`
          <button
            type="button"
            class="ghost tt-pill${a===e.mins?` active`:``}"
            data-pick-dur="${e.mins}"
          >${e.label}</button>
        `).join(``)}
    </div>
  `,f=`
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
  `,p=`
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
          ${f}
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
            value="${c(r.title)}"
            placeholder="Es. Studio, Ripasso, Palestra…"
          />
        </div>

        <div class="tt-field-group">
          <span class="sub-field-lbl">${n?`Giorno`:`Giorni`}</span>
          ${u}
        </div>

        <div class="tt-field-group">
          <span class="sub-field-lbl">Orario e durata</span>
          <div class="tt-time-row">
            <input type="time" step="900" data-field="start_minutes" value="${q(r.start_minutes)}" aria-label="Inizio" />
            <span class="muted">→</span>
            <input type="time" step="900" data-field="end_minutes" value="${q(r.end_minutes)}" aria-label="Fine" />
          </div>
          ${d}
        </div>

        <div class="tt-field-group">
          <span class="sub-field-lbl">Colore</span>
          ${p}
        </div>

        ${n?``:`<button type="button" id="tt-create-submit" data-saves>+ Aggiungi all'orario</button>`}
      </div>
    </section>
  `}function Be(e,t){let n=e.closest(`.tt-page`),r=n?.querySelector(`#tt-stats`);if(!r)return;let i=t.tab===`week`;if(r.hidden=!i,n.querySelector(`#tt-add-quick`).hidden=!i||!G.some((e,n)=>F(t,n)),!i)return;let a=Q(t),o=a.filter(e=>!e.is_study).reduce((e,t)=>e+t.end_minutes-t.start_minutes,0),s=a.filter(e=>e.is_study&&!k(t.periods,N(t,e.day_of_week))),c=new Set(s.map(e=>e.day_of_week)).size,l=B(t,t.monday)?G.reduce((e,n,r)=>e+t.studied.on(N(t,r)),0):null;r.innerHTML=`
    ${l==null?``:`<span><strong>${M(l)}</strong> studiate</span>`}
    <span><strong>${M(ne(s))}</strong> ${l==null?`di studio`:`previste`}</span>
    <span><strong>${M(o)}</strong> di lezioni e impegni</span>
    <span><strong>${7-c}</strong> ${7-c==1?`giorno`:`giorni`} senza studio</span>
  `}function Ve(e){let t=Q(e).filter(e=>e.end_minutes<=U||e.start_minutes>=W);return t.length?`<p class="tt-hidden-blocks"><span class="muted">Fuori dalla griglia:</span> ${t.map(t=>{let n=`${G[t.day_of_week]} ${q(t.start_minutes)}–${q(t.end_minutes)} ${c(t.title)}`;return F(e,t.day_of_week)?`<button type="button" class="ghost tt-pill" data-select-block="${t.id}">${n}</button>`:`<span>${n}</span>`}).join(` `)}</p>`:``}function $(e,t,n){t.schedule=re(t),Be(e,t),T(`orario`,t);let r=()=>$(e,t,n),i=r=>(e.querySelectorAll(`[data-saves]`).forEach(e=>e.disabled=!0),t.queue=t.queue.then(async()=>{t.error=``,t.message=``;try{await r()}catch(e){t.error=`Errore: `+e.message}e.isConnected&&$(e,t,n)}),t.queue);t.run=i;let a=`
    ${t.error?`<p class="muted tt-err" role="alert">${c(t.error)}</p>`:``}
    ${t.message?`<p class="tt-msg" role="status">${c(t.message)}</p>`:``}
    <div class="tt-tabs" role="group" aria-label="Vista dell'orario">
      <button type="button" class="ghost tt-tab${t.tab===`week`?` active`:``}" data-tab="week" aria-pressed="${t.tab===`week`}">Settimana</button>
      <button type="button" class="ghost tt-tab${t.tab===`month`?` active`:``}" data-tab="month" aria-pressed="${t.tab===`month`}">Mese</button>
    </div>`,o=()=>e.querySelectorAll(`[data-tab]`).forEach(e=>e.addEventListener(`click`,()=>{t.tab=e.dataset.tab,t.selectedId=null,t.error=``,t.message=``,t.tab===`month`&&(t.month=N(t,3).slice(0,7)),r()}));if(t.tab===`month`){t.selectedId=null,e.innerHTML=a+Ce(t),o(),we(e,t,{redraw:r,run:i});return}let s=t.selectedId==null?null:t.blocks.find(e=>String(e.id)===String(t.selectedId))||null;s&&(t.mobileDay=s.day_of_week);let l=G.map((e,t)=>t).filter(e=>F(t,e));if(t.draft.days=t.draft.days.filter(e=>l.includes(e)),e.innerHTML=`
    ${a}
    ${ge(t)}
    ${ve(t)}
    <div class="tt-layout">
      <section class="card tt-grid-card">
        <div class="tt-grid-hint">
          <span><span class="tt-hint-phone">Tocca un giorno per vederlo · </span>${l.length?`Trascina sul vuoto per creare · Trascina un blocco per spostarlo · Tocca un blocco per modificarlo`:`Scegli un modello per iniziare`}</span>
          <span class="tt-legend"><i></i> studio <i class="is-other"></i> lezioni e impegni</span>
        </div>
        ${Ve(t)}
        ${Re(t)}
      </section>
      <aside class="tt-sidebar">
        ${l.length?ze(s,t):``}
        ${s?``:ye(t)}
      </aside>
    </div>
  `,o(),be(e,t,{redraw:r,run:i}),e.querySelectorAll(`[data-select-block]`).forEach(e=>e.addEventListener(`click`,()=>{t.selectedId=e.dataset.selectBlock,r()})),t.focusTitleOnDraw){t.focusTitleOnDraw=!1;let n=e.querySelector(`#tt-title-input`);n&&(n.focus(),n.select())}He(e,t,n),Ue(e,t,s,n)}function He(e,t,n){let r=e.querySelector(`#tt-grid-wrap`);if(!r)return;let i=[...r.querySelectorAll(`.scol[data-day]`)],a=[...r.querySelectorAll(`[data-day-head]`)],o=()=>{i.forEach(e=>e.classList.remove(`drop-target`)),a.forEach(e=>e.classList.remove(`drop-target`))},s=e=>{o(),i[e]?.classList.add(`drop-target`),a[e]?.classList.add(`drop-target`)},l=e=>{let t=i.map((e,t)=>({i:t,r:e.getBoundingClientRect()})).filter(e=>e.r.width>0);for(let{i:n,r}of t)if(e>=r.left&&e<=r.right)return n;return t.length?e<t[0].r.left?t[0].i:t[t.length-1].i:0},u=e=>{t.mobileDay=e,r.dataset.focusDay=String(e),a.forEach((t,n)=>{t.classList.toggle(`is-focus`,n===e),t.setAttribute(`aria-pressed`,String(n===e))})};a.forEach((e,t)=>{e.addEventListener(`click`,()=>u(t)),e.addEventListener(`keydown`,n=>{n.target===e&&(n.key===`Enter`||n.key===` `)&&(n.preventDefault(),u(t))})}),r.querySelectorAll(`[data-block]`).forEach(r=>{r.addEventListener(`keydown`,i=>{(i.key===`Enter`||i.key===` `)&&(i.preventDefault(),t.selectedId=r.dataset.block,t.error=``,$(e,t,n))})});let d=!1;r.addEventListener(`pointerdown`,r=>{if(r.button!==0&&r.pointerType===`mouse`)return;let a=r.target.closest(`[data-resize]`),u=r.target.closest(`[data-block]`);if(r.target.closest(`.scol.is-locked`))return;if(a&&u){let i=t.blocks.find(e=>String(e.id)===String(u.dataset.block));if(!i)return;r.preventDefault(),r.stopPropagation();let o=a.dataset.resize,s=i.start_minutes,c=i.end_minutes,l=s,f=c,p=r.clientY,m=u.querySelector(`.bl-time`);u.classList.add(`is-interacting`),document.body.classList.add(`tt-resizing`);let h=e=>{let t=(e.clientY-p)/V*60;o===`bottom`?f=Y(J(c+t),s+H,W):l=Y(J(s+t),U,c-H);let n=Z(l),r=Math.max(18,Z(f)-n-1);u.style.top=`${n}px`,u.style.height=`${r}px`,u.classList.toggle(`is-compact`,r<30),m&&(m.textContent=Ne(l,f,i.is_study))},g=()=>{window.removeEventListener(`pointermove`,h),window.removeEventListener(`pointerup`,v),window.removeEventListener(`pointercancel`,_),u.classList.remove(`is-interacting`),document.body.classList.remove(`tt-resizing`)},_=()=>{g(),$(e,t,n)},v=()=>{g(),d=!0,setTimeout(()=>{d=!1},50),l===s&&f===c?(t.selectedId=i.id,$(e,t,n)):t.run(()=>L(t,i,{start_minutes:l,end_minutes:f}))};window.addEventListener(`pointermove`,h),window.addEventListener(`pointerup`,v),window.addEventListener(`pointercancel`,_);return}if(u){let a=t.blocks.find(e=>String(e.id)===String(u.dataset.block));if(!a)return;r.preventDefault();let c=a.day_of_week,f=a.start_minutes,p=a.end_minutes,m=p-f,h=c,g=f,_=p,v=!1,y=r.clientX,b=r.clientY,x=u.querySelector(`.bl-time`),S=e=>{if(!v&&Math.hypot(e.clientX-y,e.clientY-b)<4)return;v||(v=!0,u.classList.add(`is-interacting`),document.body.classList.add(`tt-moving`),u.style.left=`2px`,u.style.width=`calc(100% - 4px)`);let n=l(e.clientX);n!==h&&i[n]&&oe(t,a,n)&&(h=n,i[n].appendChild(u)),s(h);let r=(e.clientY-b)/V*60;g=Y(J(f+r),U,W-m),_=g+m,u.style.top=`${Z(g)}px`,x&&(x.textContent=Ne(g,_,a.is_study))},C=()=>{window.removeEventListener(`pointermove`,S),window.removeEventListener(`pointerup`,T),window.removeEventListener(`pointercancel`,w),u.classList.remove(`is-interacting`),document.body.classList.remove(`tt-moving`),o()},w=()=>{C(),$(e,t,n)},T=()=>{C(),v&&(d=!0,setTimeout(()=>{d=!1},50)),v?(t.selectedId=a.id,h===c&&g===f&&_===p?$(e,t,n):t.run(()=>L(t,a,{day_of_week:h,start_minutes:g,end_minutes:_}))):(t.selectedId=a.id,t.error=``,$(e,t,n))};window.addEventListener(`pointermove`,S),window.addEventListener(`pointerup`,T),window.addEventListener(`pointercancel`,w);return}let f=r.target.closest(`.scol[data-day]`);if(f&&r.pointerType===`mouse`){r.preventDefault();let e=Number(f.dataset.day),i=f.getBoundingClientRect(),a=Y(J(Me(r.clientY-i.top)),U,1365),l=a,u=Y(a+60,a+H,W),p=!1,m=document.createElement(`div`),h=t.subjects.find(e=>e.id===t.draft.subject_id),g=X(h?.color||t.draft.color),_=t.draft.title.trim()||h?.name||(t.draft.is_study?`Studio`:`Nuovo blocco`);m.className=`bl tt-draft`,m.style.background=g,m.style.color=Ae(g),m.innerHTML=`<div class="bl-content"><span class="bl-title">${c(_)}</span><small class="bl-time"></small></div>`;let v=()=>{let e=Z(l),t=Math.max(18,Z(u)-e-1);m.style.top=`${e}px`,m.style.height=`${t}px`,m.querySelector(`.bl-time`).textContent=`${q(l)}–${q(u)}`},y=r.clientY,b=t=>{if(!p&&Math.abs(t.clientY-y)>=8&&(p=!0,f.appendChild(m),s(e)),!p)return;let n=Y(J(Me(t.clientY-i.top)),U,W);n>=a?(l=a,u=Y(Math.max(a+H,n),435,W)):(l=Y(n,U,a-H),u=a),v()},x=()=>{window.removeEventListener(`pointermove`,b),window.removeEventListener(`pointerup`,C),window.removeEventListener(`pointercancel`,S),m.remove(),o()},S=()=>x(),C=()=>{x(),d=!0,setTimeout(()=>{d=!1},50),n({day_of_week:e,start_minutes:l,end_minutes:u})};window.addEventListener(`pointermove`,b),window.addEventListener(`pointerup`,C),window.addEventListener(`pointercancel`,S)}}),r.addEventListener(`click`,e=>{if(d||e.target.closest(`[data-block]`))return;let t=e.target.closest(`.scol[data-day]`);if(!t||t.classList.contains(`is-locked`))return;let r=Number(t.dataset.day),i=t.getBoundingClientRect(),a=Y(J(Me(e.clientY-i.top)),U,1365);n({day_of_week:r,start_minutes:a,end_minutes:Y(a+60,a+H,W)})})}function Ue(e,t,n,r){let i=e.querySelector(`#tt-panel`);if(!i)return;let a=!!n,o=i=>{a?t.run(()=>L(t,n,i)):(Object.assign(t.draft,i),$(e,t,r))},s=e=>{let t=O(e);return t===null?{title:e}:{title:e,is_study:t}},c=()=>i.querySelectorAll(`[data-pick-study]`).forEach(e=>{let n=!!e.dataset.pickStudy===t.draft.is_study;e.classList.toggle(`active`,n),e.setAttribute(`aria-pressed`,String(n))}),l=i.querySelector(`[data-field="title"]`);l&&(l.addEventListener(`input`,r=>{if(!a){t.draft.title=r.target.value;return}let i=r.target.value.trim()||`Senza nome`,o=e.querySelector(`[data-block="${n.id}"] .bl-title`);o&&(o.textContent=i)}),l.addEventListener(`change`,e=>{let r=e.target.value.trim();a?(r||`Senza nome`)!==n.title&&o(s(r||`Senza nome`)):(Object.assign(t.draft,s(r)),c())}),l.addEventListener(`keydown`,e=>{e.key===`Enter`&&(e.preventDefault(),l.blur(),a||r())})),i.querySelector(`[data-field="color"]`)?.addEventListener(`change`,e=>{o({color:e.target.value})}),i.querySelectorAll(`[data-pick-color]`).forEach(e=>e.addEventListener(`click`,()=>{o({color:e.dataset.pickColor})})),i.querySelectorAll(`[data-pick-subject]`).forEach(e=>e.addEventListener(`click`,()=>{let r=e.dataset.pickSubject||null,i=a?n:t.draft,s=t.subjects.find(e=>e.id===i.subject_id),c=t.subjects.find(e=>e.id===r),l={subject_id:r};if(c){l.color=X(c.color);let e=(i.title||``).trim();(!e||e===`Nuovo`||e===`Nuovo blocco`||e===`Senza nome`||s&&e===s.name)&&(l.title=c.name)}else!a&&s&&i.title===s.name&&(l.title=``);o(l)})),i.querySelectorAll(`[data-pick-day]`).forEach(e=>e.addEventListener(`click`,()=>{let r=Number(e.dataset.pickDay);if(a){r!==n.day_of_week&&o({day_of_week:r});return}let{days:i}=t.draft;o({days:i.includes(r)?i.filter(e=>e!==r):[...i,r].sort()})})),i.querySelectorAll(`[data-pick-dur]`).forEach(e=>e.addEventListener(`click`,()=>{let r=Number(e.dataset.pickDur),i=(a?n:t.draft).start_minutes,s=i+r;s>W&&(s=W,i=Math.max(U,s-r)),o({start_minutes:i,end_minutes:s})})),i.querySelectorAll(`[data-pick-study]`).forEach(e=>e.addEventListener(`click`,()=>{o({is_study:!!e.dataset.pickStudy})})),i.querySelector(`[data-field="start_minutes"]`)?.addEventListener(`blur`,e=>{let r=a?n:t.draft;if(!e.target.value||K(e.target.value)===r.start_minutes)return;let i=Y(K(e.target.value),0,1425),s=r.end_minutes;s<=i&&(s=Math.min(1440,i+60)),s<=i||o({start_minutes:i,end_minutes:s})}),i.querySelector(`[data-field="end_minutes"]`)?.addEventListener(`blur`,e=>{let r=a?n:t.draft;if(!e.target.value||K(e.target.value)===r.end_minutes)return;let i=Y(K(e.target.value),H,1440),s=r.start_minutes;i<=s&&(s=Math.max(0,i-60)),i<=s||o({start_minutes:s,end_minutes:i})}),i.querySelector(`#tt-create-submit`)?.addEventListener(`click`,()=>{r({},!1)}),i.querySelector(`[data-action="duplicate"]`)?.addEventListener(`click`,()=>{if(!n)return;let e=n.end_minutes-n.start_minutes,i=n.day_of_week,a=n.end_minutes,o=a+e;o>W&&(oe(t,n,(i+1)%7)&&(i=(i+1)%7),a=n.start_minutes,o=n.end_minutes),r({day_of_week:i,start_minutes:a,end_minutes:o,title:n.title,color:n.color,subject_id:n.subject_id,is_study:n.is_study},!1)}),i.querySelector(`[data-action="delete"]`)?.addEventListener(`click`,()=>{t.run(()=>fe(t,n))}),i.querySelector(`[data-action="close"]`)?.addEventListener(`click`,()=>{t.selectedId=null,$(e,t,r)})}export{Ie as renderTimetable};