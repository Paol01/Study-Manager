import{$ as e,A as t,D as n,J as r,Mt as i,Nt as a,O as o,X as s,Y as c,cn as l,et as u,gt as d,in as f,jt as p,k as m,kt as h,pt as g,rn as _,ut as v}from"./index-DPqLTEfg.js";import{d as y,f as b,n as x}from"./daily-VoIvH0LI.js";import{a as S}from"./reviews-Ca7tYJRx.js";import{a as C,c as w,i as T,l as E,n as D,o as O,r as ee,s as te,t as k}from"./format-CkCJLQar.js";import{r as ne,t as A}from"./confirm-DoTiNOz6.js";var j=(e,t)=>y(e.monday,t),re=e=>e.schedule.weekIdOn(e.monday);function M(e,t){return e.schedule.customDay(j(e,t))}function N(e,t){return e.scope===`day`||!!(M(e,t)||re(e))}function P(e,t,n){return e.scope===`day`||!!M(e,n)==!!t.day_id}function F(e,t){let n=M(e,t);return n?{week_id:null,day_id:n.id}:{week_id:re(e),day_id:null}}var I=({subject_id:e,day_of_week:t,start_minutes:n,end_minutes:r,title:i,color:a,is_study:o})=>({subject_id:e,day_of_week:t,start_minutes:n,end_minutes:r,title:i,color:a,is_study:o});function ie(e){e.schedule=ee(e)}async function L(e,t){if(M(e,t))return;let r=j(e,t),i=e.schedule.blocksOn(r),a=await o(r);try{let t=i.map(()=>crypto.randomUUID()),o=await n(e.semesterId,i.map((e,n)=>({...I(e),id:t[n],day_id:a.id})));i.forEach((n,i)=>e.copies.set(`${r} ${n.id}`,o.find(e=>e.id===t[i]))),e.days.push(a),e.blocks.push(...o),ie(e)}catch(e){throw await c(a.id).catch(()=>{}),e}}async function ae(e,t){if(e.scope!==`day`||t.day_id)return t;let n=`${j(e,t.day_of_week)} ${t.id}`;return await L(e,t.day_of_week),e.copies.get(n)}async function R(e,t,n){let r=await ae(e,t);e.selectedId=r.id;let i=n.day_of_week!==void 0&&n.day_of_week!==r.day_of_week;i&&e.scope===`day`&&await L(e,n.day_of_week);let a=i?{...n,...F(e,n.day_of_week)}:n;Object.assign(r,await _(r.id,a))}async function oe(e,t,r){if(e.scope===`day`)for(let n of t)await L(e,n);let i=await n(e.semesterId,t.map(t=>({...r,day_of_week:t,...F(e,t)})));return e.blocks.push(...i),i}async function se(e,t){let n=await ae(e,t);await r([n.id]),e.blocks=e.blocks.filter(e=>e.id!==n.id),e.selectedId=null}async function ce(e,t,i){let a=e.schedule.blocksOn(j(e,t)).map(I);for(let t of i){e.scope===`day`&&await L(e,t);let i=e.schedule.blocksOn(j(e,t)).map(e=>e.id),o=await n(e.semesterId,a.map(n=>({...n,day_of_week:t,...F(e,t)})));e.blocks.push(...o),await r(i),e.blocks=e.blocks.filter(e=>!i.includes(e.id)),ie(e)}}async function le(e,t){let n=M(e,t);await c(n.id),e.days=e.days.filter(e=>e.id!==n.id),e.blocks=e.blocks.filter(e=>e.day_id!==n.id)}function ue(e,t){return e.weeks.map(e=>`<option value="${e.id}" ${e.id===t?`selected`:``}>${l(e.name)}</option>`).join(``)}var z=e=>e.weeks.find(t=>t.id===e.schedule.weekIdOn(e.monday))||null;async function B(e,n,r){await t(n,r),e.plan=await i()}function de(e){let t=z(e),n=(t,n)=>`<button type="button" class="ghost tt-pill${e.scope===t?` active`:``}" data-scope="${t}" aria-pressed="${e.scope===t}">${n}</button>`;return`
    <section class="card tt-weekbar">
      <div class="tt-weekbar-row">
        <button type="button" class="ghost" data-go="-7" aria-label="Settimana precedente">‹</button>
        <h2>${D(e.monday)}</h2>
        <button type="button" class="ghost" data-go="7" aria-label="Settimana successiva">›</button>
        ${e.monday===O(b())?``:`<button type="button" class="ghost day-mini-btn" data-go="0">Oggi</button>`}
        <label class="tt-model">Modello
          <select data-model data-saves aria-label="Modello di questa settimana">
            <option value="">Nessuno</option>
            ${ue(e,t?.id)}
            <option value="new">+ Nuovo modello…</option>
          </select>
        </label>
        ${t?`<form class="tt-until" id="tt-until">
                 <label>Ripeti fino al <input type="date" name="until" min="${e.monday}" value="${e.until>e.monday?e.until:y(e.monday,6)}" required /></label>
                 <button type="submit" class="ghost" data-saves>Applica</button>
               </form>`:``}
      </div>
      ${e.newModel?`<form class="tt-weekbar-row tt-week-form" id="tt-week-form">
               <input type="text" name="name" placeholder="Nome, es. Sessione esami" aria-label="Nome del modello" required maxlength="60" />
               <select name="from" aria-label="Da cosa partire">
                 <option value="">Parti da vuoto</option>
                 ${e.weeks.map(e=>`<option value="${e.id}">Copia di ${l(e.name)}</option>`).join(``)}
               </select>
               <button type="submit" data-saves>Crea e usa in questa settimana</button>
               <button type="button" class="ghost" data-new-cancel>Annulla</button>
             </form>`:``}
      ${t?`<div class="tt-weekbar-row" role="group" aria-label="Quanto valgono le modifiche">
               <span class="tt-scope-lbl">Quando modifico, cambia:</span>
               ${n(`all`,`Ogni settimana «${l(t.name)}»`)}
               ${n(`day`,`Solo quel giorno`)}
             </div>`:e.newModel?``:`<p class="tt-empty">Questa settimana è vuota. ${e.weeks.length?`Scegli un modello qui sopra`:`Crea un modello`} per riempirla.</p>`}
    </section>`}function fe(e){let t=e.schedule.weekIdOn(e.monday);return e.blocks.filter(n=>{let r=M(e,n.day_of_week),i=n.day_id?r?.id===n.day_id:t&&n.week_id===t,a=T(n.title);return i&&!n.subject_id&&a!==null&&a!==n.is_study})}function pe(e){let t=fe(e);return t.length?`
    <div class="tt-notice" role="status">
      <p><strong>Controlla il tipo:</strong> ${t.map(e=>`${x[e.day_of_week]} ${l(e.title)} ${e.is_study?`conta come studio`:`non conta come studio`}`).join(` · `)}</p>
      <button type="button" data-fix-kind data-saves>Correggi</button>
    </div>`:``}function me(e){let t=x.map((e,t)=>({d:e,i:t})).filter(({i:t})=>N(e,t)),n=z(e),r=t.some(({i:t})=>t===e.copyFrom)?e.copyFrom:t[0]?.i??0;return`
    ${t.length?`<details class="card tt-tools" data-tool="copy" ${e.openTool===`copy`?`open`:``}>
             <summary>Copia un giorno intero</summary>
             <form id="tt-copy-day">
               <label>Copia <select name="from">${t.map(({d:e,i:t})=>`<option value="${t}" ${t===r?`selected`:``}>${e}</option>`).join(``)}</select> su</label>
               <div class="tt-copy-days">${t.map(({d:e,i:t})=>`<label class="tt-check"><input type="checkbox" name="to" value="${t}" /> ${e}</label>`).join(``)}</div>
               <button type="submit" data-saves>Copia</button>
             </form>
           </details>`:``}
    ${n?`<details class="card tt-tools" data-tool="model" ${e.openTool===`model`?`open`:``}>
             <summary>Modello «${l(n.name)}»</summary>
             <form id="tt-rename">
               <input type="text" name="name" value="${l(n.name)}" aria-label="Nome del modello" required maxlength="60" />
               <button type="submit" class="ghost" data-saves>Rinomina</button>
             </form>
             <button type="button" class="ghost sub-danger-btn" data-model-delete data-saves>Elimina modello</button>
           </details>`:``}`}function he(e,t,{redraw:r,run:i}){let a=z(t),o=(t,n,r)=>e.querySelectorAll(t).forEach(e=>e.addEventListener(n,t=>r(t,e)));o(`[data-go]`,`click`,(e,n)=>{let i=Number(n.dataset.go);t.monday=i?y(t.monday,i):O(b()),t.selectedId=null,t.newModel=!1,t.error=``,r()}),o(`[data-scope]`,`click`,(e,n)=>{t.scope=n.dataset.scope,r()}),o(`[data-model]`,`change`,(n,a)=>{a.value===`new`?(t.newModel=!0,r(),e.querySelector(`#tt-week-form [name="name"]`)?.focus()):(t.selectedId=null,i(()=>B(t,[t.monday],a.value||null)))}),o(`[data-new-cancel]`,`click`,()=>{t.newModel=!1,r()}),o(`#tt-week-form`,`submit`,(e,r)=>{e.preventDefault();let a=r.name.value.trim();if(!a)return;let o=t.blocks.filter(e=>r.from.value&&e.week_id===r.from.value);i(async()=>{let e=Math.max(-1,...t.weeks.map(e=>e.position))+1,r=await m({name:a,position:e});t.weeks.push(r),t.newModel=!1,t.scope=`all`,t.selectedId=null,t.blocks.push(...await n(t.semesterId,o.map(e=>({...I(e),week_id:r.id})))),await B(t,[t.monday],r.id)})}),o(`#tt-until`,`submit`,async(e,n)=>{e.preventDefault();let r=n.until.value,o=te(t.monday,r),s=o.filter(e=>{let n=t.schedule.weekIdOn(e);return n&&n!==a.id}).length;(!s||await A(`${s===1?`Una settimana usa`:`${s} settimane usano`} un altro modello. Vuoi sostituirlo con «${a.name}»?`,{ok:`Sostituisci`}))&&(t.until=r,i(async()=>{await B(t,o,a.id),t.message=`«${a.name}» vale ora per ${o.length===1?`questa settimana`:`${o.length} settimane, da ${D(o[0])} a ${D(o.at(-1))}`}.`}))}),o(`[data-fix-kind]`,`click`,()=>i(async()=>{for(let e of fe(t))Object.assign(e,await _(e.id,{is_study:T(e.title)}))})),o(`[data-attach-day]`,`click`,async(e,n)=>{let r=Number(n.dataset.attachDay);await A(`Annullare le modifiche di ${x[r]} e tornare al modello?`,{ok:`Torna al modello`})&&(t.selectedId=null,i(()=>le(t,r)))}),o(`.tt-tools`,`toggle`,(e,n)=>{n.open?t.openTool=n.dataset.tool:t.openTool===n.dataset.tool&&(t.openTool=null)}),o(`#tt-copy-day`,`submit`,async(e,n)=>{e.preventDefault();let r=Number(n.from.value),a=[...n.querySelectorAll(`[name="to"]:checked`)].map(e=>Number(e.value)).filter(e=>e!==r);if(!a.length)return;let o=a.map(e=>x[e]).join(`, `);await A(`Sostituire i blocchi di ${o} con quelli di ${x[r]}?`,{ok:`Copia`})&&(t.copyFrom=r,t.selectedId=null,i(()=>ce(t,r,a)))}),o(`#tt-rename`,`submit`,(e,t)=>{e.preventDefault();let n=t.name.value.trim();n&&i(async()=>Object.assign(a,await f(a.id,{name:n})))}),o(`[data-model-delete]`,`click`,async()=>{let e=t.plan.filter(e=>e.week_id===a.id).length;await A(`Eliminare il modello «${a.name}» con tutti i suoi blocchi? ${e===1?`La settimana che lo usa resterà vuota`:`Le ${e} settimane che lo usano resteranno vuote`}.`)&&i(async()=>{await s(a.id),t.weeks=t.weeks.filter(e=>e.id!==a.id),t.blocks=t.blocks.filter(e=>e.week_id!==a.id),t.plan=t.plan.filter(e=>e.week_id!==a.id),t.selectedId=null})})}function ge(e,t,n){let{schedule:r}=e,i=b(),a=0,o=x.map((o,s)=>{let c=y(t,s),l=C(e.periods,c),u=l?0:r.studyMinutesOn(c),d=r.customDay(c),f=r.blocksOn(c).filter(e=>!e.is_study).length;a+=u;let p=[`tt-month-day`];return c===i&&p.push(`today`),c.slice(0,7)!==n&&p.push(`is-out`),d&&p.push(`is-custom`),`<span class="${p.join(` `)}" title="${o} ${Number(c.slice(8))}${l?`, vacanza`:``}${d?`, diverso dal modello`:``}${f?`, ${f} ${f===1?`impegno`:`impegni`}`:``}">
      <small>${Number(c.slice(8))}</small>
      <b>${l?`vac.`:u?k(u):`–`}</b>
    </span>`}).join(``),s=r.weekIdOn(t),c=D(t);return`
    <div class="tt-month-row">
      <div class="tt-month-week">
        <strong>${c}</strong>
        <select data-assign="${t}" data-saves aria-label="Modello per ${c}">
          <option value="">Nessun modello</option>
          ${ue(e,s)}
        </select>
      </div>
      <button type="button" class="ghost tt-month-days" data-open-week="${t}" aria-label="Apri la settimana ${c}">${o}</button>
      <span class="tt-month-total"><strong>${k(a)}</strong> <small class="muted">di studio</small></span>
    </div>`}function _e(e){let[t,n]=e.month.split(`-`).map(Number),r=w(t,n-1);return`
    <section class="card tt-month">
      <div class="tt-month-nav">
        <button type="button" class="ghost" data-month="-1" aria-label="Mese precedente">‹</button>
        <h2>${ne[n-1]} ${t}</h2>
        <button type="button" class="ghost" data-month="1" aria-label="Mese successivo">›</button>
      </div>
      <p class="muted tt-month-hint">Ogni giorno mostra le ore di studio. Tocca una settimana per aprirla e modificarla.</p>
      <div class="tt-month-row tt-month-head" aria-hidden="true">
        <span></span>
        <div class="tt-month-days">${x.map(e=>`<span>${e}</span>`).join(``)}</div>
        <span></span>
      </div>
      ${r.map(t=>ge(e,t,e.month)).join(``)}
    </section>`}function ve(e,t,{redraw:n,run:r}){e.querySelectorAll(`[data-month]`).forEach(e=>e.addEventListener(`click`,()=>{let[r,i]=t.month.split(`-`).map(Number),a=new Date(r,i-1+Number(e.dataset.month),1,12);t.month=`${a.getFullYear()}-${String(a.getMonth()+1).padStart(2,`0`)}`,n()})),e.querySelectorAll(`[data-assign]`).forEach(e=>e.addEventListener(`change`,()=>r(()=>B(t,[e.dataset.assign],e.value||null)))),e.querySelectorAll(`[data-open-week]`).forEach(e=>e.addEventListener(`click`,()=>{t.tab=`week`,t.monday=e.dataset.openWeek,t.selectedId=null,t.error=``,n()}))}var ye=7,V=48,be=15,H=15,U=420,W=1380,G=[`Lun`,`Mar`,`Mer`,`Gio`,`Ven`,`Sab`,`Dom`],xe=[{study:!0,label:`Studio`},{study:!1,label:`Lezione o impegno`}],Se=[{mins:30,label:`30m`},{mins:60,label:`1h`},{mins:90,label:`1h30`},{mins:120,label:`2h`},{mins:180,label:`3h`}],Ce=[`#4a78d0`,`#e0a0dc`,`#f4c6aa`,`#7fd6a0`,`#f2d35c`,`#ff7b7b`,`#5fd0d0`,`#a98bff`];function K(e){let[t,n]=e.split(`:`).map(Number);return t*60+n}function q(e){let t=Math.max(0,Math.min(1440,Math.round(e)));return`${String(Math.floor(t/60)).padStart(2,`0`)}:${String(t%60).padStart(2,`0`)}`}function J(e){return Math.round(e/be)*be}function Y(e,t,n){return Math.max(t,Math.min(n,e))}function X(e){return/^#[0-9a-fA-F]{6}$/.test(e||``)?e.toLowerCase():`#4a78d0`}function we(e){if(!/^#[0-9a-fA-F]{6}$/.test(e||``))return`#ffffff`;let t=parseInt(e.slice(1,3),16),n=parseInt(e.slice(3,5),16),r=parseInt(e.slice(5,7),16);return(t*299+n*587+r*114)/1e3>150?`#101a3a`:`#ffffff`}function Z(){return(new Date().getDay()+6)%7}function Te(e){return U+e/V*60}function Q(e){return(e-U)/60*V}function Ee(e,t,n){return`${q(e)}–${q(t)}${n?` · studio`:``}`}function De(e){return G.flatMap((t,n)=>e.schedule.blocksOn(j(e,n)))}function Oe(e){return e.monday===O(b())?Z():-1}function ke(e){let t=e.map(e=>({block:e,a:Math.max(e.start_minutes,U),end:Math.min(e.end_minutes,W)})).filter(e=>e.end>e.a).sort((e,t)=>e.a-t.a||t.end-e.end),n=new Map,r=[],i=-1,a=()=>{if(!r.length)return;let e=[];for(let t of r){let n=e.findIndex(e=>e<=t.a);n===-1?(n=e.length,e.push(t.end)):e[n]=t.end,t.col=n}let t=e.length;for(let e of r)n.set(String(e.block.id),{col:e.col,totalCols:t});r=[],i=-1};for(let e of t)r.length&&e.a>=i&&a(),r.push(e),i=Math.max(i,e.end);return a(),n}async function Ae(t){t.innerHTML=`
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
  `;let n=t.querySelector(`#tt-status`),r=t.querySelector(`#tt-body`),o=t.querySelector(`#tt-add-quick`);try{let t=await e();if(!t){n.textContent=`Prima crea l’anno accademico dalla Home.`;return}let s=await u(t.id);n.textContent=`${s.name} · Anno accademico ${t.label}`;let[c,l,f,m,_,y,x]=await Promise.all([h(s.id),v(),a(),i(),p(),d(),g()]);if(!r.isConnected)return;let C={semesterId:s.id,subjects:c,blocks:l,weeks:f,plan:m,days:_,periods:x,schedule:null,tab:`week`,monday:O(b()),scope:`all`,until:[...S(y,b()).values()].sort().at(-1)||``,newModel:!1,openTool:null,message:``,month:b().slice(0,7),queue:Promise.resolve(),copies:new Map,selectedId:null,draft:{title:``,subject_id:null,color:`#4a78d0`,days:[Z()],start_minutes:540,end_minutes:600,is_study:!0},focusTitleOnDraw:!1,error:``},w=(e={},t=!0)=>{let n=e.day_of_week==null?C.draft.days:[e.day_of_week];if(!n.length||n.some(e=>!N(C,e))){C.error=n.length?`Prima scegli un modello per questa settimana.`:`Scegli almeno un giorno.`,$(r,C,w);return}let i=e.is_study??C.draft.is_study,a=Y(e.start_minutes??C.draft.start_minutes,0,1425),o=Y(e.end_minutes??C.draft.end_minutes,a+H,1440),s=e.subject_id===void 0?C.draft.subject_id:e.subject_id,c=C.subjects.find(e=>e.id===s),l=(e.title??C.draft.title??``).trim();return C.run(async()=>{let r=await oe(C,n,{start_minutes:a,end_minutes:o,title:l||c?.name||(i?`Studio`:`Impegno`),color:X(e.color??(c?.color||C.draft.color)),subject_id:s,is_study:i});C.draft.title=``,C.selectedId=r.length===1?r[0].id:null,C.focusTitleOnDraw=t&&r.length===1&&!l&&!c})};o.onclick=()=>w({},!0),$(r,C,w);let T=()=>{r.isConnected?!document.hidden&&!r.contains(document.activeElement)&&$(r,C,w):document.removeEventListener(`visibilitychange`,T)};document.addEventListener(`visibilitychange`,T);let E=e=>{if(!r.isConnected)window.removeEventListener(`keydown`,E);else if(e.key===`Escape`&&C.selectedId!=null)C.selectedId=null,$(r,C,w);else if((e.key===`Delete`||e.key===`Backspace`)&&C.selectedId!=null&&![`INPUT`,`TEXTAREA`,`SELECT`].includes(document.activeElement?.tagName)){let t=C.blocks.find(e=>String(e.id)===String(C.selectedId));if(!t||C.tab!==`week`)return;e.preventDefault(),C.run(()=>se(C,t))}};window.addEventListener(`keydown`,E)}catch(e){n.textContent=`Errore: `+e.message}}function je(e,t){if(C(e.periods,j(e,t)))return`vacanza`;let n=e.schedule.studyMinutesOn(j(e,t));return n?`${k(n)}<i> studio</i>`:`–`}function Me(e){let t=new Date,n=Oe(e),r=t.getHours()*60+t.getMinutes(),i=Array.from({length:17},(e,t)=>{let n=ye+t;return`<span style="top:${t*V}px">${String(n).padStart(2,`0`)}</span>`}).join(``),a=e.mobileDay??Z(),o=G.map((t,r)=>`<div class="${r===n?`today`:``}${r===a?` is-focus`:``}" data-day-head="${r}" role="button" tabindex="0" aria-pressed="${r===a}">
        ${t} ${Number(j(e,r).slice(8))}
        <small>${je(e,r)}</small>
        ${M(e,r)?`<button type="button" class="tt-day-only" data-attach-day="${r}" data-saves title="Questo giorno è diverso dal modello. Tocca per tornare al modello">diverso ↺</button>`:``}
      </div>`).join(``),s=De(e);return`
    <div class="tt-grid-wrap" id="tt-grid-wrap" data-focus-day="${a}">
      <div class="sh">
        <div></div>
        ${o}
      </div>
      <div class="sb">
        <div class="sl" style="height:768px">${i}</div>
        ${G.map((t,i)=>{let a=!N(e,i),o=s.filter(e=>e.day_of_week===i),c=ke(o),u=o.map(t=>{let n=Math.max(t.start_minutes,U),r=Math.min(t.end_minutes,W);if(r<=n)return``;let i=Q(n),o=Math.max(18,Q(r)-i-1),s=X(t.color),u=we(s),d=c.get(String(t.id))||{col:0,totalCols:1},f=d.col/d.totalCols*100,p=100/d.totalCols,m=!a&&e.selectedId!=null&&String(t.id)===String(e.selectedId);return`
          <div
            class="bl${t.is_study?``:` is-other`}${m?` sel`:``}${o<30?` is-compact`:``}"
            data-block="${t.id}"
            ${a?``:`tabindex="0" role="button"`}
            aria-label="${l(t.title)} ${q(t.start_minutes)}-${q(t.end_minutes)}"
            style="top:${i}px;height:${o}px;left:calc(${f}% + 2px);width:calc(${p}% - 4px);--block:${s};background:${s};color:${u}"
          >
            <div class="bl-handle top" data-resize="top" title="Trascina per cambiare l'ora di inizio"></div>
            <div class="bl-content">
              <span class="bl-title">${l(t.title)}</span>
              <small class="bl-time">${Ee(t.start_minutes,t.end_minutes,t.is_study)}</small>
            </div>
            <div class="bl-handle bottom" data-resize="bottom" title="Trascina per allungare o accorciare"></div>
          </div>
        `}).join(``),d=i===n&&r>=U&&r<W?`<div class="nowl" style="top:${Q(r)}px"></div>`:``;return`<div class="scol${i===n?` today`:``}${a?` is-locked`:``}" data-day="${i}" style="height:768px">${u}${d}</div>`}).join(``)}
      </div>
    </div>
  `}function Ne(e,t){let n=!!e,r=e||t.draft,i=X(r.color),a=Math.max(H,r.end_minutes-r.start_minutes),o=[...new Set([...Ce,...t.subjects.map(e=>X(e.color)).filter(Boolean)])].slice(0,10),s=`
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
              <span>${l(e.name)}</span>
            </button>
          `}).join(``)}
    </div>
  `,c=r=>n?e.day_of_week===r:t.draft.days.includes(r),u=`
    <div class="tt-day-pills" role="group" aria-label="Giorno della settimana">
      ${G.map((r,i)=>`
          <button
            type="button"
            class="ghost tt-pill${c(i)?` active`:``}"
            data-pick-day="${i}"
            aria-pressed="${c(i)}"
            ${(n?P(t,e,i):N(t,i))?``:`disabled`}
          >${r}</button>
        `).join(``)}
    </div>
  `,d=`
    <div class="tt-dur-pills">
      ${Se.map(e=>`
          <button
            type="button"
            class="ghost tt-pill${a===e.mins?` active`:``}"
            data-pick-dur="${e.mins}"
          >${e.label}</button>
        `).join(``)}
    </div>
  `,f=`
    <div class="tt-kind-pills" role="group" aria-label="Tipo di blocco">
      ${xe.map(e=>`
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
            value="${l(r.title)}"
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
  `}function Pe(e,t){let n=e.closest(`.tt-page`),r=n?.querySelector(`#tt-stats`);if(!r)return;let i=t.tab===`week`;if(r.hidden=!i,n.querySelector(`#tt-add-quick`).hidden=!i||!G.some((e,n)=>N(t,n)),!i)return;let a=De(t),o=a.filter(e=>!e.is_study).reduce((e,t)=>e+t.end_minutes-t.start_minutes,0),s=a.filter(e=>e.is_study&&!C(t.periods,j(t,e.day_of_week))),c=new Set(s.map(e=>e.day_of_week)).size;r.innerHTML=`
    <span><strong>${k(E(s))}</strong> di studio</span>
    <span><strong>${k(o)}</strong> di lezioni e impegni</span>
    <span><strong>${7-c}</strong> ${7-c==1?`giorno`:`giorni`} senza studio</span>
  `}function Fe(e){let t=De(e).filter(e=>e.end_minutes<=U||e.start_minutes>=W);return t.length?`<p class="tt-hidden-blocks"><span class="muted">Fuori dalla griglia:</span> ${t.map(t=>{let n=`${G[t.day_of_week]} ${q(t.start_minutes)}–${q(t.end_minutes)} ${l(t.title)}`;return N(e,t.day_of_week)?`<button type="button" class="ghost tt-pill" data-select-block="${t.id}">${n}</button>`:`<span>${n}</span>`}).join(` `)}</p>`:``}function $(e,t,n){t.schedule=ee(t),Pe(e,t);let r=()=>$(e,t,n),i=r=>(e.querySelectorAll(`[data-saves]`).forEach(e=>e.disabled=!0),t.queue=t.queue.then(async()=>{t.error=``,t.message=``;try{await r()}catch(e){t.error=`Errore: `+e.message}e.isConnected&&$(e,t,n)}),t.queue);t.run=i;let a=`
    ${t.error?`<p class="muted tt-err" role="alert">${l(t.error)}</p>`:``}
    ${t.message?`<p class="tt-msg" role="status">${l(t.message)}</p>`:``}
    <div class="tt-tabs" role="group" aria-label="Vista dell'orario">
      <button type="button" class="ghost tt-tab${t.tab===`week`?` active`:``}" data-tab="week" aria-pressed="${t.tab===`week`}">Settimana</button>
      <button type="button" class="ghost tt-tab${t.tab===`month`?` active`:``}" data-tab="month" aria-pressed="${t.tab===`month`}">Mese</button>
    </div>`,o=()=>e.querySelectorAll(`[data-tab]`).forEach(e=>e.addEventListener(`click`,()=>{t.tab=e.dataset.tab,t.selectedId=null,t.error=``,t.message=``,t.tab===`month`&&(t.month=j(t,3).slice(0,7)),r()}));if(t.tab===`month`){t.selectedId=null,e.innerHTML=a+_e(t),o(),ve(e,t,{redraw:r,run:i});return}let s=t.selectedId==null?null:t.blocks.find(e=>String(e.id)===String(t.selectedId))||null;s&&(t.mobileDay=s.day_of_week);let c=G.map((e,t)=>t).filter(e=>N(t,e));if(t.draft.days=t.draft.days.filter(e=>c.includes(e)),e.innerHTML=`
    ${a}
    ${de(t)}
    ${pe(t)}
    <div class="tt-layout">
      <section class="card tt-grid-card">
        <div class="tt-grid-hint">
          <span><span class="tt-hint-phone">Tocca un giorno per vederlo · </span>${c.length?`Trascina sul vuoto per creare · Trascina un blocco per spostarlo · Tocca un blocco per modificarlo`:`Scegli un modello per iniziare`}</span>
          <span class="tt-legend"><i></i> studio <i class="is-other"></i> lezioni e impegni</span>
        </div>
        ${Fe(t)}
        ${Me(t)}
      </section>
      <aside class="tt-sidebar">
        ${c.length?Ne(s,t):``}
        ${s?``:me(t)}
      </aside>
    </div>
  `,o(),he(e,t,{redraw:r,run:i}),e.querySelectorAll(`[data-select-block]`).forEach(e=>e.addEventListener(`click`,()=>{t.selectedId=e.dataset.selectBlock,r()})),t.focusTitleOnDraw){t.focusTitleOnDraw=!1;let n=e.querySelector(`#tt-title-input`);n&&(n.focus(),n.select())}Ie(e,t,n),Le(e,t,s,n)}function Ie(e,t,n){let r=e.querySelector(`#tt-grid-wrap`);if(!r)return;let i=[...r.querySelectorAll(`.scol[data-day]`)],a=[...r.querySelectorAll(`[data-day-head]`)],o=()=>{i.forEach(e=>e.classList.remove(`drop-target`)),a.forEach(e=>e.classList.remove(`drop-target`))},s=e=>{o(),i[e]?.classList.add(`drop-target`),a[e]?.classList.add(`drop-target`)},c=e=>{let t=i.map((e,t)=>({i:t,r:e.getBoundingClientRect()})).filter(e=>e.r.width>0);for(let{i:n,r}of t)if(e>=r.left&&e<=r.right)return n;return t.length?e<t[0].r.left?t[0].i:t[t.length-1].i:0},u=e=>{t.mobileDay=e,r.dataset.focusDay=String(e),a.forEach((t,n)=>{t.classList.toggle(`is-focus`,n===e),t.setAttribute(`aria-pressed`,String(n===e))})};a.forEach((e,t)=>{e.addEventListener(`click`,()=>u(t)),e.addEventListener(`keydown`,n=>{n.target===e&&(n.key===`Enter`||n.key===` `)&&(n.preventDefault(),u(t))})}),r.querySelectorAll(`[data-block]`).forEach(r=>{r.addEventListener(`keydown`,i=>{(i.key===`Enter`||i.key===` `)&&(i.preventDefault(),t.selectedId=r.dataset.block,t.error=``,$(e,t,n))})});let d=!1;r.addEventListener(`pointerdown`,r=>{if(r.button!==0&&r.pointerType===`mouse`)return;let a=r.target.closest(`[data-resize]`),u=r.target.closest(`[data-block]`);if(r.target.closest(`.scol.is-locked`))return;if(a&&u){let i=t.blocks.find(e=>String(e.id)===String(u.dataset.block));if(!i)return;r.preventDefault(),r.stopPropagation();let o=a.dataset.resize,s=i.start_minutes,c=i.end_minutes,l=s,f=c,p=r.clientY,m=u.querySelector(`.bl-time`);u.classList.add(`is-interacting`),document.body.classList.add(`tt-resizing`);let h=e=>{let t=(e.clientY-p)/V*60;o===`bottom`?f=Y(J(c+t),s+H,W):l=Y(J(s+t),U,c-H);let n=Q(l),r=Math.max(18,Q(f)-n-1);u.style.top=`${n}px`,u.style.height=`${r}px`,u.classList.toggle(`is-compact`,r<30),m&&(m.textContent=Ee(l,f,i.is_study))},g=()=>{window.removeEventListener(`pointermove`,h),window.removeEventListener(`pointerup`,v),window.removeEventListener(`pointercancel`,_),u.classList.remove(`is-interacting`),document.body.classList.remove(`tt-resizing`)},_=()=>{g(),$(e,t,n)},v=()=>{g(),d=!0,setTimeout(()=>{d=!1},50),l===s&&f===c?(t.selectedId=i.id,$(e,t,n)):t.run(()=>R(t,i,{start_minutes:l,end_minutes:f}))};window.addEventListener(`pointermove`,h),window.addEventListener(`pointerup`,v),window.addEventListener(`pointercancel`,_);return}if(u){let a=t.blocks.find(e=>String(e.id)===String(u.dataset.block));if(!a)return;r.preventDefault();let l=a.day_of_week,f=a.start_minutes,p=a.end_minutes,m=p-f,h=l,g=f,_=p,v=!1,y=r.clientX,b=r.clientY,x=u.querySelector(`.bl-time`),S=e=>{if(!v&&Math.hypot(e.clientX-y,e.clientY-b)<4)return;v||(v=!0,u.classList.add(`is-interacting`),document.body.classList.add(`tt-moving`),u.style.left=`2px`,u.style.width=`calc(100% - 4px)`);let n=c(e.clientX);n!==h&&i[n]&&P(t,a,n)&&(h=n,i[n].appendChild(u)),s(h);let r=(e.clientY-b)/V*60;g=Y(J(f+r),U,W-m),_=g+m,u.style.top=`${Q(g)}px`,x&&(x.textContent=Ee(g,_,a.is_study))},C=()=>{window.removeEventListener(`pointermove`,S),window.removeEventListener(`pointerup`,T),window.removeEventListener(`pointercancel`,w),u.classList.remove(`is-interacting`),document.body.classList.remove(`tt-moving`),o()},w=()=>{C(),$(e,t,n)},T=()=>{C(),v&&(d=!0,setTimeout(()=>{d=!1},50)),v?(t.selectedId=a.id,h===l&&g===f&&_===p?$(e,t,n):t.run(()=>R(t,a,{day_of_week:h,start_minutes:g,end_minutes:_}))):(t.selectedId=a.id,t.error=``,$(e,t,n))};window.addEventListener(`pointermove`,S),window.addEventListener(`pointerup`,T),window.addEventListener(`pointercancel`,w);return}let f=r.target.closest(`.scol[data-day]`);if(f&&r.pointerType===`mouse`){r.preventDefault();let e=Number(f.dataset.day),i=f.getBoundingClientRect(),a=Y(J(Te(r.clientY-i.top)),U,1365),c=a,u=Y(a+60,a+H,W),p=!1,m=document.createElement(`div`),h=t.subjects.find(e=>e.id===t.draft.subject_id),g=X(h?.color||t.draft.color),_=t.draft.title.trim()||h?.name||(t.draft.is_study?`Studio`:`Nuovo blocco`);m.className=`bl tt-draft`,m.style.background=g,m.style.color=we(g),m.innerHTML=`<div class="bl-content"><span class="bl-title">${l(_)}</span><small class="bl-time"></small></div>`;let v=()=>{let e=Q(c),t=Math.max(18,Q(u)-e-1);m.style.top=`${e}px`,m.style.height=`${t}px`,m.querySelector(`.bl-time`).textContent=`${q(c)}–${q(u)}`},y=r.clientY,b=t=>{if(!p&&Math.abs(t.clientY-y)>=8&&(p=!0,f.appendChild(m),s(e)),!p)return;let n=Y(J(Te(t.clientY-i.top)),U,W);n>=a?(c=a,u=Y(Math.max(a+H,n),435,W)):(c=Y(n,U,a-H),u=a),v()},x=()=>{window.removeEventListener(`pointermove`,b),window.removeEventListener(`pointerup`,C),window.removeEventListener(`pointercancel`,S),m.remove(),o()},S=()=>x(),C=()=>{x(),d=!0,setTimeout(()=>{d=!1},50),n({day_of_week:e,start_minutes:c,end_minutes:u})};window.addEventListener(`pointermove`,b),window.addEventListener(`pointerup`,C),window.addEventListener(`pointercancel`,S)}}),r.addEventListener(`click`,e=>{if(d||e.target.closest(`[data-block]`))return;let t=e.target.closest(`.scol[data-day]`);if(!t||t.classList.contains(`is-locked`))return;let r=Number(t.dataset.day),i=t.getBoundingClientRect(),a=Y(J(Te(e.clientY-i.top)),U,1365);n({day_of_week:r,start_minutes:a,end_minutes:Y(a+60,a+H,W)})})}function Le(e,t,n,r){let i=e.querySelector(`#tt-panel`);if(!i)return;let a=!!n,o=i=>{a?t.run(()=>R(t,n,i)):(Object.assign(t.draft,i),$(e,t,r))},s=e=>{let t=T(e);return t===null?{title:e}:{title:e,is_study:t}},c=()=>i.querySelectorAll(`[data-pick-study]`).forEach(e=>{let n=!!e.dataset.pickStudy===t.draft.is_study;e.classList.toggle(`active`,n),e.setAttribute(`aria-pressed`,String(n))}),l=i.querySelector(`[data-field="title"]`);l&&(l.addEventListener(`input`,r=>{if(!a){t.draft.title=r.target.value;return}let i=r.target.value.trim()||`Senza nome`,o=e.querySelector(`[data-block="${n.id}"] .bl-title`);o&&(o.textContent=i)}),l.addEventListener(`change`,e=>{let r=e.target.value.trim();a?(r||`Senza nome`)!==n.title&&o(s(r||`Senza nome`)):(Object.assign(t.draft,s(r)),c())}),l.addEventListener(`keydown`,e=>{e.key===`Enter`&&(e.preventDefault(),l.blur(),a||r())})),i.querySelector(`[data-field="color"]`)?.addEventListener(`change`,e=>{o({color:e.target.value})}),i.querySelectorAll(`[data-pick-color]`).forEach(e=>e.addEventListener(`click`,()=>{o({color:e.dataset.pickColor})})),i.querySelectorAll(`[data-pick-subject]`).forEach(e=>e.addEventListener(`click`,()=>{let r=e.dataset.pickSubject||null,i=a?n:t.draft,s=t.subjects.find(e=>e.id===i.subject_id),c=t.subjects.find(e=>e.id===r),l={subject_id:r};if(c){l.color=X(c.color);let e=(i.title||``).trim();(!e||e===`Nuovo`||e===`Nuovo blocco`||e===`Senza nome`||s&&e===s.name)&&(l.title=c.name)}else!a&&s&&i.title===s.name&&(l.title=``);o(l)})),i.querySelectorAll(`[data-pick-day]`).forEach(e=>e.addEventListener(`click`,()=>{let r=Number(e.dataset.pickDay);if(a){r!==n.day_of_week&&o({day_of_week:r});return}let{days:i}=t.draft;o({days:i.includes(r)?i.filter(e=>e!==r):[...i,r].sort()})})),i.querySelectorAll(`[data-pick-dur]`).forEach(e=>e.addEventListener(`click`,()=>{let r=Number(e.dataset.pickDur),i=(a?n:t.draft).start_minutes,s=i+r;s>W&&(s=W,i=Math.max(U,s-r)),o({start_minutes:i,end_minutes:s})})),i.querySelectorAll(`[data-pick-study]`).forEach(e=>e.addEventListener(`click`,()=>{o({is_study:!!e.dataset.pickStudy})})),i.querySelector(`[data-field="start_minutes"]`)?.addEventListener(`blur`,e=>{let r=a?n:t.draft;if(!e.target.value||K(e.target.value)===r.start_minutes)return;let i=Y(K(e.target.value),0,1425),s=r.end_minutes;s<=i&&(s=Math.min(1440,i+60)),s<=i||o({start_minutes:i,end_minutes:s})}),i.querySelector(`[data-field="end_minutes"]`)?.addEventListener(`blur`,e=>{let r=a?n:t.draft;if(!e.target.value||K(e.target.value)===r.end_minutes)return;let i=Y(K(e.target.value),H,1440),s=r.start_minutes;i<=s&&(s=Math.max(0,i-60)),i<=s||o({start_minutes:s,end_minutes:i})}),i.querySelector(`#tt-create-submit`)?.addEventListener(`click`,()=>{r({},!1)}),i.querySelector(`[data-action="duplicate"]`)?.addEventListener(`click`,()=>{if(!n)return;let e=n.end_minutes-n.start_minutes,i=n.day_of_week,a=n.end_minutes,o=a+e;o>W&&(P(t,n,(i+1)%7)&&(i=(i+1)%7),a=n.start_minutes,o=n.end_minutes),r({day_of_week:i,start_minutes:a,end_minutes:o,title:n.title,color:n.color,subject_id:n.subject_id,is_study:n.is_study},!1)}),i.querySelector(`[data-action="delete"]`)?.addEventListener(`click`,()=>{t.run(()=>se(t,n))}),i.querySelector(`[data-action="close"]`)?.addEventListener(`click`,()=>{t.selectedId=null,$(e,t,r)})}export{Ae as renderTimetable};