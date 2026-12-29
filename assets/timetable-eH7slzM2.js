import{Ct as e,D as t,Dt as n,E as r,Et as i,G as a,In as o,J as s,Jn as c,Jt as l,Kn as u,O as d,Ot as f,Qn as p,T as m,U as h,W as g,Y as _,Yt as v,dt as ee,it as y,qn as b,st as x,ut as S,wt as C}from"./index-BTOgwDG8.js";import{n as w}from"./scene-CnOH7x2a.js";import{i as te}from"./exams-CEB8uI5B.js";import{a as T,i as E,n as D,o as O,r as k,s as ne,t as re}from"./timetable-BG_cD_XA.js";import{t as A}from"./confirm-DxPpLno5.js";import{n as j,s as ie,t as M}from"./format-puiS_jlO.js";var N=(e,t)=>u(e.monday,t),ae=e=>e.schedule.weekIdOn(e.monday);function P(e,t){return e.schedule.customDay(N(e,t))}function F(e,t){return e.scope===`day`||!!(P(e,t)||ae(e))}function I(e,t,n){return e.scope===`day`||!!P(e,n)==!!t.day_id}function oe(e,t){let n=P(e,t);return n?{week_id:null,day_id:n.id}:{week_id:ae(e),day_id:null}}var se=({subject_id:e,day_of_week:t,start_minutes:n,end_minutes:r,title:i,color:a,is_study:o})=>({subject_id:e,day_of_week:t,start_minutes:n,end_minutes:r,title:i,color:a,is_study:o});function ce(e){e.schedule=re(e)}async function L(e,t){if(P(e,t))return;let n=N(e,t),i=e.schedule.blocksOn(n),a=await r(n);try{let t=i.map(()=>crypto.randomUUID()),r=await m(e.semesterId,i.map((e,n)=>({...se(e),id:t[n],day_id:a.id})));i.forEach((i,a)=>e.copies.set(`${n} ${i.id}`,r.find(e=>e.id===t[a]))),e.days.push(a),e.blocks.push(...r),ce(e)}catch(e){throw await g(a.id).catch(()=>{}),e}}async function le(e,t){if(e.scope!==`day`||t.day_id)return t;let n=`${N(e,t.day_of_week)} ${t.id}`;return await L(e,t.day_of_week),e.copies.get(n)}async function R(e,t,n){let r=await le(e,t);e.selectedId=r.id;let i=n.day_of_week!==void 0&&n.day_of_week!==r.day_of_week;i&&e.scope===`day`&&await L(e,n.day_of_week);let a=i?{...n,...oe(e,n.day_of_week)}:n;Object.assign(r,await l(r.id,a))}async function ue(e,t,n){if(e.scope===`day`)for(let n of t)await L(e,n);let r=await m(e.semesterId,t.map(t=>({...n,day_of_week:t,...oe(e,t)})));return e.blocks.push(...r),r}async function de(e,t){let n=await le(e,t);await h([n.id]),e.blocks=e.blocks.filter(e=>e.id!==n.id),e.selectedId=null}async function fe(e,t,n){let r=e.schedule.blocksOn(N(e,t)).map(se);for(let t of n){e.scope===`day`&&await L(e,t);let n=e.schedule.blocksOn(N(e,t)).map(e=>e.id),i=await m(e.semesterId,r.map(n=>({...n,day_of_week:t,...oe(e,t)})));e.blocks.push(...i),await h(n),e.blocks=e.blocks.filter(e=>!n.includes(e.id)),ce(e)}}async function pe(e,t){let n=P(e,t);await g(n.id),e.days=e.days.filter(e=>e.id!==n.id),e.blocks=e.blocks.filter(e=>e.day_id!==n.id)}function me(e,t){return e.weeks.map(e=>`<option value="${e.id}" ${e.id===t?`selected`:``}>${p(e.name)}</option>`).join(``)}var z=e=>e.weeks.find(t=>t.id===e.schedule.weekIdOn(e.monday))||null;async function B(e,t,r){await d(t,r),e.plan=await n()}function he(e){let t=z(e),n=(t,n)=>`<button type="button" class="ghost tt-pill${e.scope===t?` active`:``}" data-scope="${t}" aria-pressed="${e.scope===t}">${n}</button>`;return`
    <section class="card tt-weekbar">
      <div class="tt-weekbar-row">
        <button type="button" class="ghost" data-go="-7" aria-label="Settimana precedente">‹</button>
        <h2>${j(e.monday)}</h2>
        <button type="button" class="ghost" data-go="7" aria-label="Settimana successiva">›</button>
        ${e.monday===E(b())?``:`<button type="button" class="ghost day-mini-btn" data-go="0">Oggi</button>`}
        <label class="tt-model">Modello
          <select data-model data-saves aria-label="Modello di questa settimana">
            <option value="">Nessuno</option>
            ${me(e,t?.id)}
            <option value="new">+ Nuovo modello…</option>
          </select>
        </label>
        ${t?`<form class="tt-until" id="tt-until">
                 <label>Ripeti fino al <input type="date" name="until" min="${e.monday}" value="${e.until>e.monday?e.until:u(e.monday,6)}" required /></label>
                 <button type="submit" class="ghost" data-saves>Applica</button>
               </form>`:``}
      </div>
      ${e.newModel?`<form class="tt-weekbar-row tt-week-form" id="tt-week-form">
               <input type="text" name="name" placeholder="Nome, es. Sessione esami" aria-label="Nome del modello" required maxlength="60" />
               <select name="from" aria-label="Da cosa partire">
                 <option value="">Parti da vuoto</option>
                 ${e.weeks.map(e=>`<option value="${e.id}">Copia di ${p(e.name)}</option>`).join(``)}
               </select>
               <button type="submit" data-saves>Crea e usa in questa settimana</button>
               <button type="button" class="ghost" data-new-cancel>Annulla</button>
             </form>`:``}
      ${t?`<div class="tt-weekbar-row" role="group" aria-label="Quanto valgono le modifiche">
               <span class="tt-scope-lbl">Quando modifico, cambia:</span>
               ${n(`all`,`Ogni settimana «${p(t.name)}»`)}
               ${n(`day`,`Solo quel giorno`)}
             </div>`:e.newModel?``:`<p class="tt-empty">Questa settimana è vuota. ${e.weeks.length?`Scegli un modello qui sopra`:`Crea un modello`} per riempirla.</p>`}
    </section>`}function ge(e){let t=e.schedule.weekIdOn(e.monday);return e.blocks.filter(n=>{let r=P(e,n.day_of_week),i=n.day_id?r?.id===n.day_id:t&&n.week_id===t,a=D(n.title);return i&&!n.subject_id&&a!==null&&a!==n.is_study})}function _e(e){let t=ge(e);return t.length?`
    <div class="tt-notice" role="status">
      <p><strong>Controlla il tipo:</strong> ${t.map(e=>`${o[e.day_of_week]} ${p(e.title)} ${e.is_study?`conta come studio`:`non conta come studio`}`).join(` · `)}</p>
      <button type="button" data-fix-kind data-saves>Correggi</button>
    </div>`:``}function ve(e){let t=o.map((e,t)=>({d:e,i:t})).filter(({i:t})=>F(e,t)),n=z(e),r=t.some(({i:t})=>t===e.copyFrom)?e.copyFrom:t[0]?.i??0;return`
    ${t.length?`<details class="card tt-tools" data-tool="copy" ${e.openTool===`copy`?`open`:``}>
             <summary>Copia un giorno intero</summary>
             <form id="tt-copy-day">
               <label>Copia <select name="from">${t.map(({d:e,i:t})=>`<option value="${t}" ${t===r?`selected`:``}>${e}</option>`).join(``)}</select> su</label>
               <div class="tt-copy-days">${t.map(({d:e,i:t})=>`<label class="tt-check"><input type="checkbox" name="to" value="${t}" /> ${e}</label>`).join(``)}</div>
               <button type="submit" data-saves>Copia</button>
             </form>
           </details>`:``}
    ${n?`<details class="card tt-tools" data-tool="model" ${e.openTool===`model`?`open`:``}>
             <summary>Modello «${p(n.name)}»</summary>
             <form id="tt-rename">
               <input type="text" name="name" value="${p(n.name)}" aria-label="Nome del modello" required maxlength="60" />
               <button type="submit" class="ghost" data-saves>Rinomina</button>
             </form>
             <button type="button" class="ghost sub-danger-btn" data-model-delete data-saves>Elimina modello</button>
           </details>`:``}`}function ye(e,n,{redraw:r,run:i}){let s=z(n),c=(t,n,r)=>e.querySelectorAll(t).forEach(e=>e.addEventListener(n,t=>r(t,e)));c(`[data-go]`,`click`,(e,t)=>{let i=Number(t.dataset.go);n.monday=i?u(n.monday,i):E(b()),n.selectedId=null,n.newModel=!1,n.error=``,r()}),c(`[data-scope]`,`click`,(e,t)=>{n.scope=t.dataset.scope,r()}),c(`[data-model]`,`change`,(t,a)=>{a.value===`new`?(n.newModel=!0,r(),e.querySelector(`#tt-week-form [name="name"]`)?.focus()):(n.selectedId=null,i(()=>B(n,[n.monday],a.value||null)))}),c(`[data-new-cancel]`,`click`,()=>{n.newModel=!1,r()}),c(`#tt-week-form`,`submit`,(e,r)=>{e.preventDefault();let a=r.name.value.trim();if(!a)return;let o=n.blocks.filter(e=>r.from.value&&e.week_id===r.from.value);i(async()=>{let e=Math.max(-1,...n.weeks.map(e=>e.position))+1,r=await t({name:a,position:e});n.weeks.push(r),n.newModel=!1,n.scope=`all`,n.selectedId=null,n.blocks.push(...await m(n.semesterId,o.map(e=>({...se(e),week_id:r.id})))),await B(n,[n.monday],r.id)})}),c(`#tt-until`,`submit`,async(e,t)=>{e.preventDefault();let r=t.until.value,a=T(n.monday,r),o=a.filter(e=>{let t=n.schedule.weekIdOn(e);return t&&t!==s.id}).length;(!o||await A(`${o===1?`Una settimana usa`:`${o} settimane usano`} un altro modello. Vuoi sostituirlo con «${s.name}»?`,{ok:`Sostituisci`}))&&(n.until=r,i(async()=>{await B(n,a,s.id),n.message=`«${s.name}» vale ora per ${a.length===1?`questa settimana`:`${a.length} settimane, da ${j(a[0])} a ${j(a.at(-1))}`}.`}))}),c(`[data-fix-kind]`,`click`,()=>i(async()=>{for(let e of ge(n))Object.assign(e,await l(e.id,{is_study:D(e.title)}))})),c(`[data-attach-day]`,`click`,async(e,t)=>{let r=Number(t.dataset.attachDay);await A(`Annullare le modifiche di ${o[r]} e tornare al modello?`,{ok:`Torna al modello`})&&(n.selectedId=null,i(()=>pe(n,r)))}),c(`.tt-tools`,`toggle`,(e,t)=>{t.open?n.openTool=t.dataset.tool:n.openTool===t.dataset.tool&&(n.openTool=null)}),c(`#tt-copy-day`,`submit`,async(e,t)=>{e.preventDefault();let r=Number(t.from.value),a=[...t.querySelectorAll(`[name="to"]:checked`)].map(e=>Number(e.value)).filter(e=>e!==r);if(!a.length)return;let s=a.map(e=>o[e]).join(`, `);await A(`Sostituire i blocchi di ${s} con quelli di ${o[r]}?`,{ok:`Copia`})&&(n.copyFrom=r,n.selectedId=null,i(()=>fe(n,r,a)))}),c(`#tt-rename`,`submit`,(e,t)=>{e.preventDefault();let n=t.name.value.trim();n&&i(async()=>Object.assign(s,await v(s.id,{name:n})))}),c(`[data-model-delete]`,`click`,async()=>{let e=n.plan.filter(e=>e.week_id===s.id).length;await A(`Eliminare il modello «${s.name}» con tutti i suoi blocchi? ${e===1?`La settimana che lo usa resterà vuota`:`Le ${e} settimane che lo usano resteranno vuote`}.`)&&i(async()=>{await a(s.id),n.weeks=n.weeks.filter(e=>e.id!==s.id),n.blocks=n.blocks.filter(e=>e.week_id!==s.id),n.plan=n.plan.filter(e=>e.week_id!==s.id),n.selectedId=null})})}function be(e,t){let n=ie(e,t);return{on:e=>n.get(e)||0}}var V=(e,t)=>!!e.studied&&t<=b();function xe(e,t,n){let{schedule:r}=e,i=b(),a=0,s=0,c=o.map((o,c)=>{let l=u(t,c),d=k(e.periods,l),f=d?0:r.studyMinutesOn(l),p=r.customDay(l),m=r.blocksOn(l).filter(e=>!e.is_study).length;a+=f;let h=V(e,l),g=h?e.studied.on(l):0;s+=g;let _=d?`vac.`:f?M(f):`–`,v=[`tt-month-day`];return l===i&&v.push(`today`),l.slice(0,7)!==n&&v.push(`is-out`),p&&v.push(`is-custom`),h&&v.push(`is-past`),`<span class="${v.join(` `)}" title="${o} ${Number(l.slice(8))}${h?`, ${M(g)} studiate`:``}${d?`, vacanza`:f?`, ${M(f)} previste`:``}${p?`, diverso dal modello`:``}${m?`, ${m} ${m===1?`impegno`:`impegni`}`:``}">
      <small>${Number(l.slice(8))}</small>
      ${h?`<b>${g||f?M(g):`–`}</b>${f||d?`<small>${f?`<i>su </i>`:``}${_}</small>`:``}`:`<b>${_}</b>`}
    </span>`}).join(``),l=r.weekIdOn(t),d=j(t);return`
    <div class="tt-month-row">
      <div class="tt-month-week">
        <strong>${d}</strong>
        <select data-assign="${t}" data-saves aria-label="Modello per ${d}">
          <option value="">Nessun modello</option>
          ${me(e,l)}
        </select>
      </div>
      <button type="button" class="ghost tt-month-days" data-open-week="${t}" aria-label="Apri la settimana ${d}">${c}</button>
      <span class="tt-month-total">${V(e,t)?`<strong>${M(s)}</strong> <small class="muted">${a?`studiate <span>su ${M(a)}</span>`:`studiate`}</small>`:`<strong>${M(a)}</strong> <small class="muted">previste</small>`}</span>
    </div>`}function Se(e){let[t,n]=e.month.split(`-`).map(Number),r=O(t,n-1);return`
    <section class="card tt-month">
      <div class="tt-month-nav">
        <button type="button" class="ghost" data-month="-1" aria-label="Mese precedente">‹</button>
        <h2>${c[n-1]} ${t}</h2>
        <button type="button" class="ghost" data-month="1" aria-label="Mese successivo">›</button>
      </div>
      <p class="muted tt-month-hint">${e.studied?`Fino a oggi ogni giorno mostra le ore studiate davvero e sotto quelle previste, poi solo quelle previste.`:`Ogni giorno mostra le ore di studio previste.`} Tocca una settimana per aprirla e modificarla.</p>
      <div class="tt-month-row tt-month-head" aria-hidden="true">
        <span></span>
        <div class="tt-month-days">${o.map(e=>`<span>${e}</span>`).join(``)}</div>
        <span></span>
      </div>
      ${r.map(t=>xe(e,t,e.month)).join(``)}
    </section>`}function Ce(e,t,{redraw:n,run:r}){e.querySelectorAll(`[data-month]`).forEach(e=>e.addEventListener(`click`,()=>{let[r,i]=t.month.split(`-`).map(Number),a=new Date(r,i-1+Number(e.dataset.month),1,12);t.month=`${a.getFullYear()}-${String(a.getMonth()+1).padStart(2,`0`)}`,n()})),e.querySelectorAll(`[data-assign]`).forEach(e=>e.addEventListener(`change`,()=>r(()=>B(t,[e.dataset.assign],e.value||null)))),e.querySelectorAll(`[data-open-week]`).forEach(e=>e.addEventListener(`click`,()=>{t.tab=`week`,t.monday=e.dataset.openWeek,t.selectedId=null,t.error=``,n()}))}var we=7,H=48,Te=15,U=15,W=420,G=1380,K=[`Lun`,`Mar`,`Mer`,`Gio`,`Ven`,`Sab`,`Dom`],Ee=[{study:!0,label:`Studio`},{study:!1,label:`Lezione o impegno`}],De=[{mins:30,label:`30m`},{mins:60,label:`1h`},{mins:90,label:`1h30`},{mins:120,label:`2h`},{mins:180,label:`3h`}],Oe=[`#4a78d0`,`#e0a0dc`,`#f4c6aa`,`#7fd6a0`,`#f2d35c`,`#ff7b7b`,`#5fd0d0`,`#a98bff`];function q(e){let[t,n]=e.split(`:`).map(Number);return t*60+n}function J(e){let t=Math.max(0,Math.min(1440,Math.round(e)));return`${String(Math.floor(t/60)).padStart(2,`0`)}:${String(t%60).padStart(2,`0`)}`}function Y(e){return Math.round(e/Te)*Te}function X(e,t,n){return Math.max(t,Math.min(n,e))}function Z(e){return/^#[0-9a-fA-F]{6}$/.test(e||``)?e.toLowerCase():`#4a78d0`}function ke(e){if(!/^#[0-9a-fA-F]{6}$/.test(e||``))return`#ffffff`;let t=parseInt(e.slice(1,3),16),n=parseInt(e.slice(3,5),16),r=parseInt(e.slice(5,7),16);return(t*299+n*587+r*114)/1e3>150?`#101a3a`:`#ffffff`}function Ae(){return(new Date().getDay()+6)%7}function je(e){return W+e/H*60}function Q(e){return(e-W)/60*H}function Me(e,t,n){return`${J(e)}–${J(t)}${n?` · studio`:``}`}function Ne(e){return K.flatMap((t,n)=>e.schedule.blocksOn(N(e,n)))}function Pe(e){return e.monday===E(b())?Ae():-1}function Fe(e){let t=e.map(e=>({block:e,a:Math.max(e.start_minutes,W),end:Math.min(e.end_minutes,G)})).filter(e=>e.end>e.a).sort((e,t)=>e.a-t.a||t.end-e.end),n=new Map,r=[],i=-1,a=()=>{if(!r.length)return;let e=[];for(let t of r){let n=e.findIndex(e=>e<=t.a);n===-1?(n=e.length,e.push(t.end)):e[n]=t.end,t.col=n}let t=e.length;for(let e of r)n.set(String(e.block.id),{col:e.col,totalCols:t});r=[],i=-1};for(let e of t)r.length&&e.a>=i&&a(),r.push(e),i=Math.max(i,e.end);return a(),n}async function Ie(t){t.innerHTML=`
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
  `;let r=t.querySelector(`#tt-status`),a=t.querySelector(`#tt-body`),o=t.querySelector(`#tt-add-quick`);try{let t=await s();if(!t){r.textContent=`Prima crea l’anno accademico dalla Home.`;return}let c=await _(t.id);r.textContent=`${c.name} · Anno accademico ${t.label}`;let[l,u,d,p,m,h,g,v,w]=await Promise.all([C(c.id),y(),f(),n(),i(),S(),x(),e().catch(()=>null),ee().catch(()=>null)]);if(!a.isConnected)return;let T={semesterId:c.id,subjects:l,blocks:u,weeks:d,plan:p,days:m,periods:g,studied:v&&w?be(v,w):null,schedule:null,tab:`week`,monday:E(b()),scope:`all`,until:[...te(h,b()).values()].sort().at(-1)||``,newModel:!1,openTool:null,message:``,month:b().slice(0,7),queue:Promise.resolve(),copies:new Map,selectedId:null,draft:{title:``,subject_id:null,color:`#4a78d0`,days:[Ae()],start_minutes:540,end_minutes:600,is_study:!0},focusTitleOnDraw:!1,error:``},D=(e={},t=!0)=>{let n=e.day_of_week==null?T.draft.days:[e.day_of_week];if(!n.length||n.some(e=>!F(T,e))){T.error=n.length?`Prima scegli un modello per questa settimana.`:`Scegli almeno un giorno.`,$(a,T,D);return}let r=e.is_study??T.draft.is_study,i=X(e.start_minutes??T.draft.start_minutes,0,1425),o=X(e.end_minutes??T.draft.end_minutes,i+U,1440),s=e.subject_id===void 0?T.draft.subject_id:e.subject_id,c=T.subjects.find(e=>e.id===s),l=(e.title??T.draft.title??``).trim();return T.run(async()=>{let a=await ue(T,n,{start_minutes:i,end_minutes:o,title:l||c?.name||(r?`Studio`:`Impegno`),color:Z(e.color??(c?.color||T.draft.color)),subject_id:s,is_study:r});T.draft.title=``,T.selectedId=a.length===1?a[0].id:null,T.focusTitleOnDraw=t&&a.length===1&&!l&&!c})};o.onclick=()=>D({},!0),$(a,T,D);let O=()=>{a.isConnected?!document.hidden&&!a.contains(document.activeElement)&&$(a,T,D):document.removeEventListener(`visibilitychange`,O)};document.addEventListener(`visibilitychange`,O);let k=e=>{if(!a.isConnected)window.removeEventListener(`keydown`,k);else if(e.key===`Escape`&&T.selectedId!=null)T.selectedId=null,$(a,T,D);else if((e.key===`Delete`||e.key===`Backspace`)&&T.selectedId!=null&&![`INPUT`,`TEXTAREA`,`SELECT`].includes(document.activeElement?.tagName)){let t=T.blocks.find(e=>String(e.id)===String(T.selectedId));if(!t||T.tab!==`week`)return;e.preventDefault(),T.run(()=>de(T,t))}};window.addEventListener(`keydown`,k)}catch(e){r.textContent=`Errore: `+e.message}}function Le(e,t){let n=N(e,t),r=k(e.periods,n),i=r?0:e.schedule.studyMinutesOn(n),a=V(e,n)?e.studied.on(n):null;return a||i&&a!=null?`<b>${M(a)}<i> fatte</i></b> <span>${r?`vacanza`:i?`<i>su </i>${M(i)}`:``}</span>`:r?`vacanza`:i?`${M(i)}<i> studio</i>`:`–`}function Re(e){let t=new Date,n=Pe(e),r=t.getHours()*60+t.getMinutes(),i=Array.from({length:17},(e,t)=>{let n=we+t;return`<span style="top:${t*H}px">${String(n).padStart(2,`0`)}</span>`}).join(``),a=e.mobileDay??Ae(),o=K.map((t,r)=>`<div class="${r===n?`today`:``}${r===a?` is-focus`:``}" data-day-head="${r}" role="button" tabindex="0" aria-pressed="${r===a}">
        ${t} ${Number(N(e,r).slice(8))}
        <small>${Le(e,r)}</small>
        ${P(e,r)?`<button type="button" class="tt-day-only" data-attach-day="${r}" data-saves title="Questo giorno è diverso dal modello. Tocca per tornare al modello">diverso ↺</button>`:``}
      </div>`).join(``),s=Ne(e);return`
    <div class="tt-grid-wrap" id="tt-grid-wrap" data-focus-day="${a}">
      <div class="sh">
        <div></div>
        ${o}
      </div>
      <div class="sb">
        <div class="sl" style="height:768px">${i}</div>
        ${K.map((t,i)=>{let a=!F(e,i),o=s.filter(e=>e.day_of_week===i),c=Fe(o),l=o.map(t=>{let n=Math.max(t.start_minutes,W),r=Math.min(t.end_minutes,G);if(r<=n)return``;let i=Q(n),o=Math.max(18,Q(r)-i-1),s=Z(t.color),l=ke(s),u=c.get(String(t.id))||{col:0,totalCols:1},d=u.col/u.totalCols*100,f=100/u.totalCols,m=!a&&e.selectedId!=null&&String(t.id)===String(e.selectedId);return`
          <div
            class="bl${t.is_study?``:` is-other`}${m?` sel`:``}${o<30?` is-compact`:``}"
            data-block="${t.id}"
            ${a?``:`tabindex="0" role="button"`}
            aria-label="${p(t.title)} ${J(t.start_minutes)}-${J(t.end_minutes)}"
            style="top:${i}px;height:${o}px;left:calc(${d}% + 2px);width:calc(${f}% - 4px);--block:${s};background:${s};color:${l}"
          >
            <div class="bl-handle top" data-resize="top" title="Trascina per cambiare l'ora di inizio"></div>
            <div class="bl-content">
              <span class="bl-title">${p(t.title)}</span>
              <small class="bl-time">${Me(t.start_minutes,t.end_minutes,t.is_study)}</small>
            </div>
            <div class="bl-handle bottom" data-resize="bottom" title="Trascina per allungare o accorciare"></div>
          </div>
        `}).join(``),u=i===n&&r>=W&&r<G?`<div class="nowl" style="top:${Q(r)}px"></div>`:``;return`<div class="scol${i===n?` today`:``}${a?` is-locked`:``}" data-day="${i}" style="height:768px">${l}${u}</div>`}).join(``)}
      </div>
    </div>
  `}function ze(e,t){let n=!!e,r=e||t.draft,i=Z(r.color),a=Math.max(U,r.end_minutes-r.start_minutes),o=[...new Set([...Oe,...t.subjects.map(e=>Z(e.color)).filter(Boolean)])].slice(0,10),s=`
    <div class="tt-chips">
      <button
        type="button"
        class="ghost tt-chip${r.subject_id?``:` active`}"
        data-pick-subject=""
      >Personale</button>
      ${t.subjects.map(e=>{let t=r.subject_id===e.id,n=Z(e.color);return`
            <button
              type="button"
              class="ghost tt-chip${t?` active`:``}"
              data-pick-subject="${e.id}"
              style="--chip-c:${n}"
            >
              <span class="dot" style="background:${n}"></span>
              <span>${p(e.name)}</span>
            </button>
          `}).join(``)}
    </div>
  `,c=r=>n?e.day_of_week===r:t.draft.days.includes(r),l=`
    <div class="tt-day-pills" role="group" aria-label="Giorno della settimana">
      ${K.map((r,i)=>`
          <button
            type="button"
            class="ghost tt-pill${c(i)?` active`:``}"
            data-pick-day="${i}"
            aria-pressed="${c(i)}"
            ${(n?I(t,e,i):F(t,i))?``:`disabled`}
          >${r}</button>
        `).join(``)}
    </div>
  `,u=`
    <div class="tt-dur-pills">
      ${De.map(e=>`
          <button
            type="button"
            class="ghost tt-pill${a===e.mins?` active`:``}"
            data-pick-dur="${e.mins}"
          >${e.label}</button>
        `).join(``)}
    </div>
  `,d=`
    <div class="tt-kind-pills" role="group" aria-label="Tipo di blocco">
      ${Ee.map(e=>`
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
            value="${p(r.title)}"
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
            <input type="time" step="900" data-field="start_minutes" value="${J(r.start_minutes)}" aria-label="Inizio" />
            <span class="muted">→</span>
            <input type="time" step="900" data-field="end_minutes" value="${J(r.end_minutes)}" aria-label="Fine" />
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
  `}function Be(e,t){let n=e.closest(`.tt-page`),r=n?.querySelector(`#tt-stats`);if(!r)return;let i=t.tab===`week`;if(r.hidden=!i,n.querySelector(`#tt-add-quick`).hidden=!i||!K.some((e,n)=>F(t,n)),!i)return;let a=Ne(t),o=a.filter(e=>!e.is_study).reduce((e,t)=>e+t.end_minutes-t.start_minutes,0),s=a.filter(e=>e.is_study&&!k(t.periods,N(t,e.day_of_week))),c=new Set(s.map(e=>e.day_of_week)).size,l=V(t,t.monday)?K.reduce((e,n,r)=>e+t.studied.on(N(t,r)),0):null;r.innerHTML=`
    ${l==null?``:`<span><strong>${M(l)}</strong> studiate</span>`}
    <span><strong>${M(ne(s))}</strong> ${l==null?`di studio`:`previste`}</span>
    <span><strong>${M(o)}</strong> di lezioni e impegni</span>
    <span><strong>${7-c}</strong> ${7-c==1?`giorno`:`giorni`} senza studio</span>
  `}function Ve(e){let t=Ne(e).filter(e=>e.end_minutes<=W||e.start_minutes>=G);return t.length?`<p class="tt-hidden-blocks"><span class="muted">Fuori dalla griglia:</span> ${t.map(t=>{let n=`${K[t.day_of_week]} ${J(t.start_minutes)}–${J(t.end_minutes)} ${p(t.title)}`;return F(e,t.day_of_week)?`<button type="button" class="ghost tt-pill" data-select-block="${t.id}">${n}</button>`:`<span>${n}</span>`}).join(` `)}</p>`:``}function $(e,t,n){t.schedule=re(t),Be(e,t),w(`orario`,t);let r=()=>$(e,t,n),i=r=>(e.querySelectorAll(`[data-saves]`).forEach(e=>e.disabled=!0),t.queue=t.queue.then(async()=>{t.error=``,t.message=``;try{await r()}catch(e){t.error=`Errore: `+e.message}e.isConnected&&$(e,t,n)}),t.queue);t.run=i;let a=`
    ${t.error?`<p class="muted tt-err" role="alert">${p(t.error)}</p>`:``}
    ${t.message?`<p class="tt-msg" role="status">${p(t.message)}</p>`:``}
    <div class="tt-tabs" role="group" aria-label="Vista dell'orario">
      <button type="button" class="ghost tt-tab${t.tab===`week`?` active`:``}" data-tab="week" aria-pressed="${t.tab===`week`}">Settimana</button>
      <button type="button" class="ghost tt-tab${t.tab===`month`?` active`:``}" data-tab="month" aria-pressed="${t.tab===`month`}">Mese</button>
    </div>`,o=()=>e.querySelectorAll(`[data-tab]`).forEach(e=>e.addEventListener(`click`,()=>{t.tab=e.dataset.tab,t.selectedId=null,t.error=``,t.message=``,t.tab===`month`&&(t.month=N(t,3).slice(0,7)),r()}));if(t.tab===`month`){t.selectedId=null,e.innerHTML=a+Se(t),o(),Ce(e,t,{redraw:r,run:i});return}let s=t.selectedId==null?null:t.blocks.find(e=>String(e.id)===String(t.selectedId))||null;s&&(t.mobileDay=s.day_of_week);let c=K.map((e,t)=>t).filter(e=>F(t,e));if(t.draft.days=t.draft.days.filter(e=>c.includes(e)),e.innerHTML=`
    ${a}
    ${he(t)}
    ${_e(t)}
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
        ${s?``:ve(t)}
      </aside>
    </div>
  `,o(),ye(e,t,{redraw:r,run:i}),e.querySelectorAll(`[data-select-block]`).forEach(e=>e.addEventListener(`click`,()=>{t.selectedId=e.dataset.selectBlock,r()})),t.focusTitleOnDraw){t.focusTitleOnDraw=!1;let n=e.querySelector(`#tt-title-input`);n&&(n.focus(),n.select())}He(e,t,n),Ue(e,t,s,n)}function He(e,t,n){let r=e.querySelector(`#tt-grid-wrap`);if(!r)return;let i=[...r.querySelectorAll(`.scol[data-day]`)],a=[...r.querySelectorAll(`[data-day-head]`)],o=()=>{i.forEach(e=>e.classList.remove(`drop-target`)),a.forEach(e=>e.classList.remove(`drop-target`))},s=e=>{o(),i[e]?.classList.add(`drop-target`),a[e]?.classList.add(`drop-target`)},c=e=>{let t=i.map((e,t)=>({i:t,r:e.getBoundingClientRect()})).filter(e=>e.r.width>0);for(let{i:n,r}of t)if(e>=r.left&&e<=r.right)return n;return t.length?e<t[0].r.left?t[0].i:t[t.length-1].i:0},l=e=>{t.mobileDay=e,r.dataset.focusDay=String(e),a.forEach((t,n)=>{t.classList.toggle(`is-focus`,n===e),t.setAttribute(`aria-pressed`,String(n===e))})};a.forEach((e,t)=>{e.addEventListener(`click`,()=>l(t)),e.addEventListener(`keydown`,n=>{n.target===e&&(n.key===`Enter`||n.key===` `)&&(n.preventDefault(),l(t))})}),r.querySelectorAll(`[data-block]`).forEach(r=>{r.addEventListener(`keydown`,i=>{(i.key===`Enter`||i.key===` `)&&(i.preventDefault(),t.selectedId=r.dataset.block,t.error=``,$(e,t,n))})});let u=!1;r.addEventListener(`pointerdown`,r=>{if(r.button!==0&&r.pointerType===`mouse`)return;let a=r.target.closest(`[data-resize]`),l=r.target.closest(`[data-block]`);if(r.target.closest(`.scol.is-locked`))return;if(a&&l){let i=t.blocks.find(e=>String(e.id)===String(l.dataset.block));if(!i)return;r.preventDefault(),r.stopPropagation();let o=a.dataset.resize,s=i.start_minutes,c=i.end_minutes,d=s,f=c,p=r.clientY,m=l.querySelector(`.bl-time`);l.classList.add(`is-interacting`),document.body.classList.add(`tt-resizing`);let h=e=>{let t=(e.clientY-p)/H*60;o===`bottom`?f=X(Y(c+t),s+U,G):d=X(Y(s+t),W,c-U);let n=Q(d),r=Math.max(18,Q(f)-n-1);l.style.top=`${n}px`,l.style.height=`${r}px`,l.classList.toggle(`is-compact`,r<30),m&&(m.textContent=Me(d,f,i.is_study))},g=()=>{window.removeEventListener(`pointermove`,h),window.removeEventListener(`pointerup`,v),window.removeEventListener(`pointercancel`,_),l.classList.remove(`is-interacting`),document.body.classList.remove(`tt-resizing`)},_=()=>{g(),$(e,t,n)},v=()=>{g(),u=!0,setTimeout(()=>{u=!1},50),d===s&&f===c?(t.selectedId=i.id,$(e,t,n)):t.run(()=>R(t,i,{start_minutes:d,end_minutes:f}))};window.addEventListener(`pointermove`,h),window.addEventListener(`pointerup`,v),window.addEventListener(`pointercancel`,_);return}if(l){let a=t.blocks.find(e=>String(e.id)===String(l.dataset.block));if(!a)return;r.preventDefault();let d=a.day_of_week,f=a.start_minutes,p=a.end_minutes,m=p-f,h=d,g=f,_=p,v=!1,ee=r.clientX,y=r.clientY,b=l.querySelector(`.bl-time`),x=e=>{if(!v&&Math.hypot(e.clientX-ee,e.clientY-y)<4)return;v||(v=!0,l.classList.add(`is-interacting`),document.body.classList.add(`tt-moving`),l.style.left=`2px`,l.style.width=`calc(100% - 4px)`);let n=c(e.clientX);n!==h&&i[n]&&I(t,a,n)&&(h=n,i[n].appendChild(l)),s(h);let r=(e.clientY-y)/H*60;g=X(Y(f+r),W,G-m),_=g+m,l.style.top=`${Q(g)}px`,b&&(b.textContent=Me(g,_,a.is_study))},S=()=>{window.removeEventListener(`pointermove`,x),window.removeEventListener(`pointerup`,w),window.removeEventListener(`pointercancel`,C),l.classList.remove(`is-interacting`),document.body.classList.remove(`tt-moving`),o()},C=()=>{S(),$(e,t,n)},w=()=>{S(),v&&(u=!0,setTimeout(()=>{u=!1},50)),v?(t.selectedId=a.id,h===d&&g===f&&_===p?$(e,t,n):t.run(()=>R(t,a,{day_of_week:h,start_minutes:g,end_minutes:_}))):(t.selectedId=a.id,t.error=``,$(e,t,n))};window.addEventListener(`pointermove`,x),window.addEventListener(`pointerup`,w),window.addEventListener(`pointercancel`,C);return}let d=r.target.closest(`.scol[data-day]`);if(d&&r.pointerType===`mouse`){r.preventDefault();let e=Number(d.dataset.day),i=d.getBoundingClientRect(),a=X(Y(je(r.clientY-i.top)),W,1365),c=a,l=X(a+60,a+U,G),f=!1,m=document.createElement(`div`),h=t.subjects.find(e=>e.id===t.draft.subject_id),g=Z(h?.color||t.draft.color),_=t.draft.title.trim()||h?.name||(t.draft.is_study?`Studio`:`Nuovo blocco`);m.className=`bl tt-draft`,m.style.background=g,m.style.color=ke(g),m.innerHTML=`<div class="bl-content"><span class="bl-title">${p(_)}</span><small class="bl-time"></small></div>`;let v=()=>{let e=Q(c),t=Math.max(18,Q(l)-e-1);m.style.top=`${e}px`,m.style.height=`${t}px`,m.querySelector(`.bl-time`).textContent=`${J(c)}–${J(l)}`},ee=r.clientY,y=t=>{if(!f&&Math.abs(t.clientY-ee)>=8&&(f=!0,d.appendChild(m),s(e)),!f)return;let n=X(Y(je(t.clientY-i.top)),W,G);n>=a?(c=a,l=X(Math.max(a+U,n),435,G)):(c=X(n,W,a-U),l=a),v()},b=()=>{window.removeEventListener(`pointermove`,y),window.removeEventListener(`pointerup`,S),window.removeEventListener(`pointercancel`,x),m.remove(),o()},x=()=>b(),S=()=>{b(),u=!0,setTimeout(()=>{u=!1},50),n({day_of_week:e,start_minutes:c,end_minutes:l})};window.addEventListener(`pointermove`,y),window.addEventListener(`pointerup`,S),window.addEventListener(`pointercancel`,x)}}),r.addEventListener(`click`,e=>{if(u||e.target.closest(`[data-block]`))return;let t=e.target.closest(`.scol[data-day]`);if(!t||t.classList.contains(`is-locked`))return;let r=Number(t.dataset.day),i=t.getBoundingClientRect(),a=X(Y(je(e.clientY-i.top)),W,1365);n({day_of_week:r,start_minutes:a,end_minutes:X(a+60,a+U,G)})})}function Ue(e,t,n,r){let i=e.querySelector(`#tt-panel`);if(!i)return;let a=!!n,o=i=>{a?t.run(()=>R(t,n,i)):(Object.assign(t.draft,i),$(e,t,r))},s=e=>{let t=D(e);return t===null?{title:e}:{title:e,is_study:t}},c=()=>i.querySelectorAll(`[data-pick-study]`).forEach(e=>{let n=!!e.dataset.pickStudy===t.draft.is_study;e.classList.toggle(`active`,n),e.setAttribute(`aria-pressed`,String(n))}),l=i.querySelector(`[data-field="title"]`);l&&(l.addEventListener(`input`,r=>{if(!a){t.draft.title=r.target.value;return}let i=r.target.value.trim()||`Senza nome`,o=e.querySelector(`[data-block="${n.id}"] .bl-title`);o&&(o.textContent=i)}),l.addEventListener(`change`,e=>{let r=e.target.value.trim();a?(r||`Senza nome`)!==n.title&&o(s(r||`Senza nome`)):(Object.assign(t.draft,s(r)),c())}),l.addEventListener(`keydown`,e=>{e.key===`Enter`&&(e.preventDefault(),l.blur(),a||r())})),i.querySelector(`[data-field="color"]`)?.addEventListener(`change`,e=>{o({color:e.target.value})}),i.querySelectorAll(`[data-pick-color]`).forEach(e=>e.addEventListener(`click`,()=>{o({color:e.dataset.pickColor})})),i.querySelectorAll(`[data-pick-subject]`).forEach(e=>e.addEventListener(`click`,()=>{let r=e.dataset.pickSubject||null,i=a?n:t.draft,s=t.subjects.find(e=>e.id===i.subject_id),c=t.subjects.find(e=>e.id===r),l={subject_id:r};if(c){l.color=Z(c.color);let e=(i.title||``).trim();(!e||e===`Nuovo`||e===`Nuovo blocco`||e===`Senza nome`||s&&e===s.name)&&(l.title=c.name)}else!a&&s&&i.title===s.name&&(l.title=``);o(l)})),i.querySelectorAll(`[data-pick-day]`).forEach(e=>e.addEventListener(`click`,()=>{let r=Number(e.dataset.pickDay);if(a){r!==n.day_of_week&&o({day_of_week:r});return}let{days:i}=t.draft;o({days:i.includes(r)?i.filter(e=>e!==r):[...i,r].sort()})})),i.querySelectorAll(`[data-pick-dur]`).forEach(e=>e.addEventListener(`click`,()=>{let r=Number(e.dataset.pickDur),i=(a?n:t.draft).start_minutes,s=i+r;s>G&&(s=G,i=Math.max(W,s-r)),o({start_minutes:i,end_minutes:s})})),i.querySelectorAll(`[data-pick-study]`).forEach(e=>e.addEventListener(`click`,()=>{o({is_study:!!e.dataset.pickStudy})})),i.querySelector(`[data-field="start_minutes"]`)?.addEventListener(`blur`,e=>{let r=a?n:t.draft;if(!e.target.value||q(e.target.value)===r.start_minutes)return;let i=X(q(e.target.value),0,1425),s=r.end_minutes;s<=i&&(s=Math.min(1440,i+60)),s<=i||o({start_minutes:i,end_minutes:s})}),i.querySelector(`[data-field="end_minutes"]`)?.addEventListener(`blur`,e=>{let r=a?n:t.draft;if(!e.target.value||q(e.target.value)===r.end_minutes)return;let i=X(q(e.target.value),U,1440),s=r.start_minutes;i<=s&&(s=Math.max(0,i-60)),i<=s||o({start_minutes:s,end_minutes:i})}),i.querySelector(`#tt-create-submit`)?.addEventListener(`click`,()=>{r({},!1)}),i.querySelector(`[data-action="duplicate"]`)?.addEventListener(`click`,()=>{if(!n)return;let e=n.end_minutes-n.start_minutes,i=n.day_of_week,a=n.end_minutes,o=a+e;o>G&&(I(t,n,(i+1)%7)&&(i=(i+1)%7),a=n.start_minutes,o=n.end_minutes),r({day_of_week:i,start_minutes:a,end_minutes:o,title:n.title,color:n.color,subject_id:n.subject_id,is_study:n.is_study},!1)}),i.querySelector(`[data-action="delete"]`)?.addEventListener(`click`,()=>{t.run(()=>de(t,n))}),i.querySelector(`[data-action="close"]`)?.addEventListener(`click`,()=>{t.selectedId=null,$(e,t,r)})}export{Ie as renderTimetable};