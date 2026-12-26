import{C as e,G as t,H as n,Ht as r,K as i,S as a,St as o,U as s,Ut as c,V as l,b as u,bt as d,qt as f,st as p,tt as m,vt as h,x as g,xt as _}from"./index-CBl_CZcr.js";import{d as v,f as y,n as b}from"./daily-BoY2_iSM.js";import{a as x}from"./reviews-DmZfqv7x.js";import{a as S,i as C,n as w,o as T,r as E,t as ee}from"./timetable-Cgu46tBy.js";import{r as te,t as D}from"./confirm-D0ZW_XSU.js";var O=(e,t)=>v(e.monday,t),ne=e=>e.schedule.weekIdOn(e.monday);function k(e,t){return e.schedule.customDay(O(e,t))}function A(e,t){return e.scope===`day`||!!(k(e,t)||ne(e))}function re(e,t,n){return e.scope===`day`||!!k(e,n)==!!t.day_id}function j(e,t){let n=k(e,t);return n?{week_id:null,day_id:n.id}:{week_id:ne(e),day_id:null}}var M=({subject_id:e,day_of_week:t,start_minutes:n,end_minutes:r,title:i,color:a,is_study:o})=>({subject_id:e,day_of_week:t,start_minutes:n,end_minutes:r,title:i,color:a,is_study:o});function ie(e){e.schedule=ee(e)}async function N(e,t){if(k(e,t))return;let r=O(e,t),i=e.schedule.blocksOn(r),a=await g(r);try{let t=i.map(()=>crypto.randomUUID()),n=await u(e.semesterId,i.map((e,n)=>({...M(e),id:t[n],day_id:a.id})));i.forEach((i,a)=>e.copies.set(`${r} ${i.id}`,n.find(e=>e.id===t[a]))),e.days.push(a),e.blocks.push(...n),ie(e)}catch(e){throw await n(a.id).catch(()=>{}),e}}async function ae(e,t){if(e.scope!==`day`||t.day_id)return t;let n=`${O(e,t.day_of_week)} ${t.id}`;return await N(e,t.day_of_week),e.copies.get(n)}async function P(e,t,n){let i=await ae(e,t);e.selectedId=i.id;let a=n.day_of_week!==void 0&&n.day_of_week!==i.day_of_week;a&&e.scope===`day`&&await N(e,n.day_of_week);let o=a?{...n,...j(e,n.day_of_week)}:n;Object.assign(i,await r(i.id,o))}async function oe(e,t,n){if(e.scope===`day`)for(let n of t)await N(e,n);let r=await u(e.semesterId,t.map(t=>({...n,day_of_week:t,...j(e,t)})));return e.blocks.push(...r),r}async function se(e,t){let n=await ae(e,t);await l([n.id]),e.blocks=e.blocks.filter(e=>e.id!==n.id),e.selectedId=null}async function ce(e,t,n){let r=e.schedule.blocksOn(O(e,t)).map(M);for(let t of n){e.scope===`day`&&await N(e,t);let n=e.schedule.blocksOn(O(e,t)).map(e=>e.id),i=await u(e.semesterId,r.map(n=>({...n,day_of_week:t,...j(e,t)})));e.blocks.push(...i),await l(n),e.blocks=e.blocks.filter(e=>!n.includes(e.id)),ie(e)}}async function le(e,t){let r=k(e,t);await n(r.id),e.days=e.days.filter(e=>e.id!==r.id),e.blocks=e.blocks.filter(e=>e.day_id!==r.id)}function F(e){let t=Math.floor(e/60),n=Math.round(e%60);return!t&&n?`${n}m`:n?`${t}h ${n}m`:`${t}h`}function I(e){let t=e=>`${Number(e.slice(8))} ${te[Number(e.slice(5,7))-1].slice(0,3).toLowerCase()}`;return`${t(e)} – ${t(v(e,6))}`}function ue(e,t){return e.weeks.map(e=>`<option value="${e.id}" ${e.id===t?`selected`:``}>${f(e.name)}</option>`).join(``)}var L=e=>e.weeks.find(t=>t.id===e.schedule.weekIdOn(e.monday))||null;async function R(t,n,r){await e(n,r),t.plan=await _()}function de(e){let t=L(e),n=(t,n)=>`<button type="button" class="ghost tt-pill${e.scope===t?` active`:``}" data-scope="${t}" aria-pressed="${e.scope===t}">${n}</button>`;return`
    <section class="card tt-weekbar">
      <div class="tt-weekbar-row">
        <button type="button" class="ghost" data-go="-7" aria-label="Settimana precedente">‹</button>
        <h2>${I(e.monday)}</h2>
        <button type="button" class="ghost" data-go="7" aria-label="Settimana successiva">›</button>
        ${e.monday===E(y())?``:`<button type="button" class="ghost day-mini-btn" data-go="0">Oggi</button>`}
        <label class="tt-model">Modello
          <select data-model data-saves aria-label="Modello di questa settimana">
            <option value="">Nessuno</option>
            ${ue(e,t?.id)}
            <option value="new">+ Nuovo modello…</option>
          </select>
        </label>
        ${t?`<form class="tt-until" id="tt-until">
                 <label>Ripeti fino al <input type="date" name="until" min="${e.monday}" value="${e.until>e.monday?e.until:v(e.monday,6)}" required /></label>
                 <button type="submit" class="ghost" data-saves>Applica</button>
               </form>`:``}
      </div>
      ${e.newModel?`<form class="tt-weekbar-row tt-week-form" id="tt-week-form">
               <input type="text" name="name" placeholder="Nome, es. Sessione esami" aria-label="Nome del modello" required maxlength="60" />
               <select name="from" aria-label="Da cosa partire">
                 <option value="">Parti da vuoto</option>
                 ${e.weeks.map(e=>`<option value="${e.id}">Copia di ${f(e.name)}</option>`).join(``)}
               </select>
               <button type="submit" data-saves>Crea e usa in questa settimana</button>
               <button type="button" class="ghost" data-new-cancel>Annulla</button>
             </form>`:``}
      ${t?`<div class="tt-weekbar-row" role="group" aria-label="Quanto valgono le modifiche">
               <span class="tt-scope-lbl">Quando modifico, cambia:</span>
               ${n(`all`,`Ogni settimana «${f(t.name)}»`)}
               ${n(`day`,`Solo quel giorno`)}
             </div>`:e.newModel?``:`<p class="tt-empty">Questa settimana è vuota. ${e.weeks.length?`Scegli un modello qui sopra`:`Crea un modello`} per riempirla.</p>`}
    </section>`}function fe(e){let t=e.schedule.weekIdOn(e.monday);return e.blocks.filter(n=>{let r=k(e,n.day_of_week),i=n.day_id?r?.id===n.day_id:t&&n.week_id===t,a=w(n.title);return i&&!n.subject_id&&a!==null&&a!==n.is_study})}function pe(e){let t=fe(e);return t.length?`
    <div class="tt-notice" role="status">
      <p><strong>Controlla il tipo:</strong> ${t.map(e=>`${b[e.day_of_week]} ${f(e.title)} ${e.is_study?`conta come studio`:`non conta come studio`}`).join(` · `)}</p>
      <button type="button" data-fix-kind data-saves>Correggi</button>
    </div>`:``}function me(e){let t=b.map((e,t)=>({d:e,i:t})).filter(({i:t})=>A(e,t)),n=L(e),r=t.some(({i:t})=>t===e.copyFrom)?e.copyFrom:t[0]?.i??0;return`
    ${t.length?`<details class="card tt-tools" data-tool="copy" ${e.openTool===`copy`?`open`:``}>
             <summary>Copia un giorno intero</summary>
             <form id="tt-copy-day">
               <label>Copia <select name="from">${t.map(({d:e,i:t})=>`<option value="${t}" ${t===r?`selected`:``}>${e}</option>`).join(``)}</select> su</label>
               <div class="tt-copy-days">${t.map(({d:e,i:t})=>`<label class="tt-check"><input type="checkbox" name="to" value="${t}" /> ${e}</label>`).join(``)}</div>
               <button type="submit" data-saves>Copia</button>
             </form>
           </details>`:``}
    ${n?`<details class="card tt-tools" data-tool="model" ${e.openTool===`model`?`open`:``}>
             <summary>Modello «${f(n.name)}»</summary>
             <form id="tt-rename">
               <input type="text" name="name" value="${f(n.name)}" aria-label="Nome del modello" required maxlength="60" />
               <button type="submit" class="ghost" data-saves>Rinomina</button>
             </form>
             <button type="button" class="ghost sub-danger-btn" data-model-delete data-saves>Elimina modello</button>
           </details>`:``}`}function he(e,t,{redraw:n,run:i}){let o=L(t),l=(t,n,r)=>e.querySelectorAll(t).forEach(e=>e.addEventListener(n,t=>r(t,e)));l(`[data-go]`,`click`,(e,r)=>{let i=Number(r.dataset.go);t.monday=i?v(t.monday,i):E(y()),t.selectedId=null,t.newModel=!1,t.error=``,n()}),l(`[data-scope]`,`click`,(e,r)=>{t.scope=r.dataset.scope,n()}),l(`[data-model]`,`change`,(r,a)=>{a.value===`new`?(t.newModel=!0,n(),e.querySelector(`#tt-week-form [name="name"]`)?.focus()):(t.selectedId=null,i(()=>R(t,[t.monday],a.value||null)))}),l(`[data-new-cancel]`,`click`,()=>{t.newModel=!1,n()}),l(`#tt-week-form`,`submit`,(e,n)=>{e.preventDefault();let r=n.name.value.trim();if(!r)return;let o=t.blocks.filter(e=>n.from.value&&e.week_id===n.from.value);i(async()=>{let e=Math.max(-1,...t.weeks.map(e=>e.position))+1,n=await a({name:r,position:e});t.weeks.push(n),t.newModel=!1,t.scope=`all`,t.selectedId=null,t.blocks.push(...await u(t.semesterId,o.map(e=>({...M(e),week_id:n.id})))),await R(t,[t.monday],n.id)})}),l(`#tt-until`,`submit`,async(e,n)=>{e.preventDefault();let r=n.until.value,a=C(t.monday,r),s=a.filter(e=>{let n=t.schedule.weekIdOn(e);return n&&n!==o.id}).length;(!s||await D(`${s===1?`Una settimana usa`:`${s} settimane usano`} un altro modello. Vuoi sostituirlo con «${o.name}»?`,{ok:`Sostituisci`}))&&(t.until=r,i(async()=>{await R(t,a,o.id),t.message=`«${o.name}» vale ora per ${a.length===1?`questa settimana`:`${a.length} settimane, da ${I(a[0])} a ${I(a.at(-1))}`}.`}))}),l(`[data-fix-kind]`,`click`,()=>i(async()=>{for(let e of fe(t))Object.assign(e,await r(e.id,{is_study:w(e.title)}))})),l(`[data-attach-day]`,`click`,async(e,n)=>{let r=Number(n.dataset.attachDay);await D(`Annullare le modifiche di ${b[r]} e tornare al modello?`,{ok:`Torna al modello`})&&(t.selectedId=null,i(()=>le(t,r)))}),l(`.tt-tools`,`toggle`,(e,n)=>{n.open?t.openTool=n.dataset.tool:t.openTool===n.dataset.tool&&(t.openTool=null)}),l(`#tt-copy-day`,`submit`,async(e,n)=>{e.preventDefault();let r=Number(n.from.value),a=[...n.querySelectorAll(`[name="to"]:checked`)].map(e=>Number(e.value)).filter(e=>e!==r);if(!a.length)return;let o=a.map(e=>b[e]).join(`, `);await D(`Sostituire i blocchi di ${o} con quelli di ${b[r]}?`,{ok:`Copia`})&&(t.copyFrom=r,t.selectedId=null,i(()=>ce(t,r,a)))}),l(`#tt-rename`,`submit`,(e,t)=>{e.preventDefault();let n=t.name.value.trim();n&&i(async()=>Object.assign(o,await c(o.id,{name:n})))}),l(`[data-model-delete]`,`click`,async()=>{let e=t.plan.filter(e=>e.week_id===o.id).length;await D(`Eliminare il modello «${o.name}» con tutti i suoi blocchi? ${e===1?`La settimana che lo usa resterà vuota`:`Le ${e} settimane che lo usano resteranno vuote`}.`)&&i(async()=>{await s(o.id),t.weeks=t.weeks.filter(e=>e.id!==o.id),t.blocks=t.blocks.filter(e=>e.week_id!==o.id),t.plan=t.plan.filter(e=>e.week_id!==o.id),t.selectedId=null})})}function ge(e,t,n){let{schedule:r}=e,i=y(),a=0,o=b.map((e,o)=>{let s=v(t,o),c=r.studyMinutesOn(s),l=r.customDay(s),u=r.blocksOn(s).filter(e=>!e.is_study).length;a+=c;let d=[`tt-month-day`];return s===i&&d.push(`today`),s.slice(0,7)!==n&&d.push(`is-out`),l&&d.push(`is-custom`),`<span class="${d.join(` `)}" title="${e} ${Number(s.slice(8))}${l?`, diverso dal modello`:``}${u?`, ${u} ${u===1?`impegno`:`impegni`}`:``}">
      <small>${Number(s.slice(8))}</small>
      <b>${c?F(c):`–`}</b>
    </span>`}).join(``),s=r.weekIdOn(t),c=I(t);return`
    <div class="tt-month-row">
      <div class="tt-month-week">
        <strong>${c}</strong>
        <select data-assign="${t}" data-saves aria-label="Modello per ${c}">
          <option value="">Nessun modello</option>
          ${ue(e,s)}
        </select>
      </div>
      <button type="button" class="ghost tt-month-days" data-open-week="${t}" aria-label="Apri la settimana ${c}">${o}</button>
      <span class="tt-month-total"><strong>${F(a)}</strong> <small class="muted">di studio</small></span>
    </div>`}function _e(e){let[t,n]=e.month.split(`-`).map(Number),r=S(t,n-1);return`
    <section class="card tt-month">
      <div class="tt-month-nav">
        <button type="button" class="ghost" data-month="-1" aria-label="Mese precedente">‹</button>
        <h2>${te[n-1]} ${t}</h2>
        <button type="button" class="ghost" data-month="1" aria-label="Mese successivo">›</button>
      </div>
      <p class="muted tt-month-hint">Ogni giorno mostra le ore di studio. Tocca una settimana per aprirla e modificarla.</p>
      <div class="tt-month-row tt-month-head" aria-hidden="true">
        <span></span>
        <div class="tt-month-days">${b.map(e=>`<span>${e}</span>`).join(``)}</div>
        <span></span>
      </div>
      ${r.map(t=>ge(e,t,e.month)).join(``)}
    </section>`}function ve(e,t,{redraw:n,run:r}){e.querySelectorAll(`[data-month]`).forEach(e=>e.addEventListener(`click`,()=>{let[r,i]=t.month.split(`-`).map(Number),a=new Date(r,i-1+Number(e.dataset.month),1,12);t.month=`${a.getFullYear()}-${String(a.getMonth()+1).padStart(2,`0`)}`,n()})),e.querySelectorAll(`[data-assign]`).forEach(e=>e.addEventListener(`change`,()=>r(()=>R(t,[e.dataset.assign],e.value||null)))),e.querySelectorAll(`[data-open-week]`).forEach(e=>e.addEventListener(`click`,()=>{t.tab=`week`,t.monday=e.dataset.openWeek,t.selectedId=null,t.error=``,n()}))}var ye=7,z=48,be=15,B=15,V=420,H=1380,U=[`Lun`,`Mar`,`Mer`,`Gio`,`Ven`,`Sab`,`Dom`],xe=[{study:!0,label:`Studio`},{study:!1,label:`Lezione o impegno`}],Se=[{mins:30,label:`30m`},{mins:60,label:`1h`},{mins:90,label:`1h30`},{mins:120,label:`2h`},{mins:180,label:`3h`}],Ce=[`#4a78d0`,`#e0a0dc`,`#f4c6aa`,`#7fd6a0`,`#f2d35c`,`#ff7b7b`,`#5fd0d0`,`#a98bff`];function W(e){let[t,n]=e.split(`:`).map(Number);return t*60+n}function G(e){let t=Math.max(0,Math.min(1440,Math.round(e)));return`${String(Math.floor(t/60)).padStart(2,`0`)}:${String(t%60).padStart(2,`0`)}`}function K(e){return Math.round(e/be)*be}function q(e,t,n){return Math.max(t,Math.min(n,e))}function J(e){return/^#[0-9a-fA-F]{6}$/.test(e||``)?e.toLowerCase():`#4a78d0`}function we(e){if(!/^#[0-9a-fA-F]{6}$/.test(e||``))return`#ffffff`;let t=parseInt(e.slice(1,3),16),n=parseInt(e.slice(3,5),16),r=parseInt(e.slice(5,7),16);return(t*299+n*587+r*114)/1e3>150?`#101a3a`:`#ffffff`}function Y(){return(new Date().getDay()+6)%7}function X(e){return V+e/z*60}function Z(e){return(e-V)/60*z}function Q(e,t,n){return`${G(e)}–${G(t)}${n?` · studio`:``}`}function Te(e){return U.flatMap((t,n)=>e.schedule.blocksOn(O(e,n)))}function Ee(e){return e.monday===E(y())?Y():-1}function De(e){let t=e.map(e=>({block:e,a:Math.max(e.start_minutes,V),end:Math.min(e.end_minutes,H)})).filter(e=>e.end>e.a).sort((e,t)=>e.a-t.a||t.end-e.end),n=new Map,r=[],i=-1,a=()=>{if(!r.length)return;let e=[];for(let t of r){let n=e.findIndex(e=>e<=t.a);n===-1?(n=e.length,e.push(t.end)):e[n]=t.end,t.col=n}let t=e.length;for(let e of r)n.set(String(e.block.id),{col:e.col,totalCols:t});r=[],i=-1};for(let e of t)r.length&&e.a>=i&&a(),r.push(e),i=Math.max(i,e.end);return a(),n}async function Oe(e){e.innerHTML=`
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
  `;let n=e.querySelector(`#tt-status`),r=e.querySelector(`#tt-body`),a=e.querySelector(`#tt-add-quick`);try{let e=await t();if(!e){n.textContent=`Prima crea l’anno accademico dalla Home.`;return}let s=await i(e.id);n.textContent=`${s.name} · Anno accademico ${e.label}`;let[c,l,u,f,g,v]=await Promise.all([h(s.id),m(),o(),_(),d(),p()]);if(!r.isConnected)return;let b={semesterId:s.id,subjects:c,blocks:l,weeks:u,plan:f,days:g,schedule:null,tab:`week`,monday:E(y()),scope:`all`,until:[...x(v,y()).values()].sort().at(-1)||``,newModel:!1,openTool:null,message:``,month:y().slice(0,7),queue:Promise.resolve(),copies:new Map,selectedId:null,draft:{title:``,subject_id:null,color:`#4a78d0`,days:[Y()],start_minutes:540,end_minutes:600,is_study:!0},focusTitleOnDraw:!1,error:``},S=(e={},t=!0)=>{let n=e.day_of_week==null?b.draft.days:[e.day_of_week];if(!n.length||n.some(e=>!A(b,e))){b.error=n.length?`Prima scegli un modello per questa settimana.`:`Scegli almeno un giorno.`,$(r,b,S);return}let i=e.is_study??b.draft.is_study,a=q(e.start_minutes??b.draft.start_minutes,0,1425),o=q(e.end_minutes??b.draft.end_minutes,a+B,1440),s=e.subject_id===void 0?b.draft.subject_id:e.subject_id,c=b.subjects.find(e=>e.id===s),l=(e.title??b.draft.title??``).trim();return b.run(async()=>{let r=await oe(b,n,{start_minutes:a,end_minutes:o,title:l||c?.name||(i?`Studio`:`Impegno`),color:J(e.color??(c?.color||b.draft.color)),subject_id:s,is_study:i});b.draft.title=``,b.selectedId=r.length===1?r[0].id:null,b.focusTitleOnDraw=t&&r.length===1&&!l&&!c})};a.onclick=()=>S({},!0),$(r,b,S);let C=()=>{r.isConnected?!document.hidden&&!r.contains(document.activeElement)&&$(r,b,S):document.removeEventListener(`visibilitychange`,C)};document.addEventListener(`visibilitychange`,C);let w=e=>{if(!r.isConnected)window.removeEventListener(`keydown`,w);else if(e.key===`Escape`&&b.selectedId!=null)b.selectedId=null,$(r,b,S);else if((e.key===`Delete`||e.key===`Backspace`)&&b.selectedId!=null&&![`INPUT`,`TEXTAREA`,`SELECT`].includes(document.activeElement?.tagName)){let t=b.blocks.find(e=>String(e.id)===String(b.selectedId));if(!t||b.tab!==`week`)return;e.preventDefault(),b.run(()=>se(b,t))}};window.addEventListener(`keydown`,w)}catch(e){n.textContent=`Errore: `+e.message}}function ke(e,t){let n=e.schedule.studyMinutesOn(O(e,t));return n?`${F(n)}<i> studio</i>`:`–`}function Ae(e){let t=new Date,n=Ee(e),r=t.getHours()*60+t.getMinutes(),i=Array.from({length:17},(e,t)=>{let n=ye+t;return`<span style="top:${t*z}px">${String(n).padStart(2,`0`)}</span>`}).join(``),a=e.mobileDay??Y(),o=U.map((t,r)=>`<div class="${r===n?`today`:``}${r===a?` is-focus`:``}" data-day-head="${r}" role="button" tabindex="0" aria-pressed="${r===a}">
        ${t} ${Number(O(e,r).slice(8))}
        <small>${ke(e,r)}</small>
        ${k(e,r)?`<button type="button" class="tt-day-only" data-attach-day="${r}" data-saves title="Questo giorno è diverso dal modello. Tocca per tornare al modello">diverso ↺</button>`:``}
      </div>`).join(``),s=Te(e);return`
    <div class="tt-grid-wrap" id="tt-grid-wrap" data-focus-day="${a}">
      <div class="sh">
        <div></div>
        ${o}
      </div>
      <div class="sb">
        <div class="sl" style="height:768px">${i}</div>
        ${U.map((t,i)=>{let a=!A(e,i),o=s.filter(e=>e.day_of_week===i),c=De(o),l=o.map(t=>{let n=Math.max(t.start_minutes,V),r=Math.min(t.end_minutes,H);if(r<=n)return``;let i=Z(n),o=Math.max(18,Z(r)-i-1),s=J(t.color),l=we(s),u=c.get(String(t.id))||{col:0,totalCols:1},d=u.col/u.totalCols*100,p=100/u.totalCols,m=!a&&e.selectedId!=null&&String(t.id)===String(e.selectedId);return`
          <div
            class="bl${t.is_study?``:` is-other`}${m?` sel`:``}${o<30?` is-compact`:``}"
            data-block="${t.id}"
            ${a?``:`tabindex="0" role="button"`}
            aria-label="${f(t.title)} ${G(t.start_minutes)}-${G(t.end_minutes)}"
            style="top:${i}px;height:${o}px;left:calc(${d}% + 2px);width:calc(${p}% - 4px);background:${s};color:${l}"
          >
            <div class="bl-handle top" data-resize="top" title="Trascina per cambiare l'ora di inizio"></div>
            <div class="bl-content">
              <span class="bl-title">${f(t.title)}</span>
              <small class="bl-time">${Q(t.start_minutes,t.end_minutes,t.is_study)}</small>
            </div>
            <div class="bl-handle bottom" data-resize="bottom" title="Trascina per allungare o accorciare"></div>
          </div>
        `}).join(``),u=i===n&&r>=V&&r<H?`<div class="nowl" style="top:${Z(r)}px"></div>`:``;return`<div class="scol${i===n?` today`:``}${a?` is-locked`:``}" data-day="${i}" style="height:768px">${l}${u}</div>`}).join(``)}
      </div>
    </div>
  `}function je(e,t){let n=!!e,r=e||t.draft,i=J(r.color),a=Math.max(B,r.end_minutes-r.start_minutes),o=[...new Set([...Ce,...t.subjects.map(e=>J(e.color)).filter(Boolean)])].slice(0,10),s=`
    <div class="tt-chips">
      <button
        type="button"
        class="ghost tt-chip${r.subject_id?``:` active`}"
        data-pick-subject=""
      >Personale</button>
      ${t.subjects.map(e=>{let t=r.subject_id===e.id,n=J(e.color);return`
            <button
              type="button"
              class="ghost tt-chip${t?` active`:``}"
              data-pick-subject="${e.id}"
              style="--chip-c:${n}"
            >
              <span class="dot" style="background:${n}"></span>
              <span>${f(e.name)}</span>
            </button>
          `}).join(``)}
    </div>
  `,c=r=>n?e.day_of_week===r:t.draft.days.includes(r),l=`
    <div class="tt-day-pills" role="group" aria-label="Giorno della settimana">
      ${U.map((r,i)=>`
          <button
            type="button"
            class="ghost tt-pill${c(i)?` active`:``}"
            data-pick-day="${i}"
            aria-pressed="${c(i)}"
            ${(n?re(t,e,i):A(t,i))?``:`disabled`}
          >${r}</button>
        `).join(``)}
    </div>
  `,u=`
    <div class="tt-dur-pills">
      ${Se.map(e=>`
          <button
            type="button"
            class="ghost tt-pill${a===e.mins?` active`:``}"
            data-pick-dur="${e.mins}"
          >${e.label}</button>
        `).join(``)}
    </div>
  `,d=`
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
            value="${f(r.title)}"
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
            <input type="time" step="900" data-field="start_minutes" value="${G(r.start_minutes)}" aria-label="Inizio" />
            <span class="muted">→</span>
            <input type="time" step="900" data-field="end_minutes" value="${G(r.end_minutes)}" aria-label="Fine" />
          </div>
          ${u}
        </div>

        <div class="tt-field-group">
          <span class="sub-field-lbl">Colore</span>
          ${p}
        </div>

        ${n?``:`<button type="button" id="tt-create-submit" data-saves>+ Aggiungi all'orario</button>`}
      </div>
    </section>
  `}function Me(e,t){let n=e.closest(`.tt-page`),r=n?.querySelector(`#tt-stats`);if(!r)return;let i=t.tab===`week`;if(r.hidden=!i,n.querySelector(`#tt-add-quick`).hidden=!i||!U.some((e,n)=>A(t,n)),!i)return;let a=Te(t),o=a.filter(e=>!e.is_study).reduce((e,t)=>e+t.end_minutes-t.start_minutes,0),s=new Set(a.filter(e=>e.is_study).map(e=>e.day_of_week)).size;r.innerHTML=`
    <span><strong>${F(T(a))}</strong> di studio</span>
    <span><strong>${F(o)}</strong> di lezioni e impegni</span>
    <span><strong>${7-s}</strong> ${7-s==1?`giorno`:`giorni`} senza studio</span>
  `}function Ne(e){let t=Te(e).filter(e=>e.end_minutes<=V||e.start_minutes>=H);return t.length?`<p class="tt-hidden-blocks"><span class="muted">Fuori dalla griglia:</span> ${t.map(t=>{let n=`${U[t.day_of_week]} ${G(t.start_minutes)}–${G(t.end_minutes)} ${f(t.title)}`;return A(e,t.day_of_week)?`<button type="button" class="ghost tt-pill" data-select-block="${t.id}">${n}</button>`:`<span>${n}</span>`}).join(` `)}</p>`:``}function $(e,t,n){t.schedule=ee(t),Me(e,t);let r=()=>$(e,t,n),i=r=>(e.querySelectorAll(`[data-saves]`).forEach(e=>e.disabled=!0),t.queue=t.queue.then(async()=>{t.error=``,t.message=``;try{await r()}catch(e){t.error=`Errore: `+e.message}e.isConnected&&$(e,t,n)}),t.queue);t.run=i;let a=`
    ${t.error?`<p class="muted tt-err" role="alert">${f(t.error)}</p>`:``}
    ${t.message?`<p class="tt-msg" role="status">${f(t.message)}</p>`:``}
    <div class="tt-tabs" role="group" aria-label="Vista dell'orario">
      <button type="button" class="ghost tt-tab${t.tab===`week`?` active`:``}" data-tab="week" aria-pressed="${t.tab===`week`}">Settimana</button>
      <button type="button" class="ghost tt-tab${t.tab===`month`?` active`:``}" data-tab="month" aria-pressed="${t.tab===`month`}">Mese</button>
    </div>`,o=()=>e.querySelectorAll(`[data-tab]`).forEach(e=>e.addEventListener(`click`,()=>{t.tab=e.dataset.tab,t.selectedId=null,t.error=``,t.message=``,t.tab===`month`&&(t.month=O(t,3).slice(0,7)),r()}));if(t.tab===`month`){t.selectedId=null,e.innerHTML=a+_e(t),o(),ve(e,t,{redraw:r,run:i});return}let s=t.selectedId==null?null:t.blocks.find(e=>String(e.id)===String(t.selectedId))||null;s&&(t.mobileDay=s.day_of_week);let c=U.map((e,t)=>t).filter(e=>A(t,e));if(t.draft.days=t.draft.days.filter(e=>c.includes(e)),e.innerHTML=`
    ${a}
    ${de(t)}
    ${pe(t)}
    <div class="tt-layout">
      <section class="card tt-grid-card">
        <div class="tt-grid-hint">
          <span><span class="tt-hint-phone">Tocca un giorno per vederlo · </span>${c.length?`Trascina sul vuoto per creare · Trascina un blocco per spostarlo · Tocca un blocco per modificarlo`:`Scegli un modello per iniziare`}</span>
          <span class="tt-legend"><i></i> studio <i class="is-other"></i> lezioni e impegni</span>
        </div>
        ${Ne(t)}
        ${Ae(t)}
      </section>
      <aside class="tt-sidebar">
        ${c.length?je(s,t):``}
        ${s?``:me(t)}
      </aside>
    </div>
  `,o(),he(e,t,{redraw:r,run:i}),e.querySelectorAll(`[data-select-block]`).forEach(e=>e.addEventListener(`click`,()=>{t.selectedId=e.dataset.selectBlock,r()})),t.focusTitleOnDraw){t.focusTitleOnDraw=!1;let n=e.querySelector(`#tt-title-input`);n&&(n.focus(),n.select())}Pe(e,t,n),Fe(e,t,s,n)}function Pe(e,t,n){let r=e.querySelector(`#tt-grid-wrap`);if(!r)return;let i=[...r.querySelectorAll(`.scol[data-day]`)],a=[...r.querySelectorAll(`[data-day-head]`)],o=()=>{i.forEach(e=>e.classList.remove(`drop-target`)),a.forEach(e=>e.classList.remove(`drop-target`))},s=e=>{o(),i[e]?.classList.add(`drop-target`),a[e]?.classList.add(`drop-target`)},c=e=>{let t=i.map((e,t)=>({i:t,r:e.getBoundingClientRect()})).filter(e=>e.r.width>0);for(let{i:n,r}of t)if(e>=r.left&&e<=r.right)return n;return t.length?e<t[0].r.left?t[0].i:t[t.length-1].i:0},l=e=>{t.mobileDay=e,r.dataset.focusDay=String(e),a.forEach((t,n)=>{t.classList.toggle(`is-focus`,n===e),t.setAttribute(`aria-pressed`,String(n===e))})};a.forEach((e,t)=>{e.addEventListener(`click`,()=>l(t)),e.addEventListener(`keydown`,n=>{n.target===e&&(n.key===`Enter`||n.key===` `)&&(n.preventDefault(),l(t))})}),r.querySelectorAll(`[data-block]`).forEach(r=>{r.addEventListener(`keydown`,i=>{(i.key===`Enter`||i.key===` `)&&(i.preventDefault(),t.selectedId=r.dataset.block,t.error=``,$(e,t,n))})});let u=!1;r.addEventListener(`pointerdown`,r=>{if(r.button!==0&&r.pointerType===`mouse`)return;let a=r.target.closest(`[data-resize]`),l=r.target.closest(`[data-block]`);if(r.target.closest(`.scol.is-locked`))return;if(a&&l){let i=t.blocks.find(e=>String(e.id)===String(l.dataset.block));if(!i)return;r.preventDefault(),r.stopPropagation();let o=a.dataset.resize,s=i.start_minutes,c=i.end_minutes,d=s,f=c,p=r.clientY,m=l.querySelector(`.bl-time`);l.classList.add(`is-interacting`),document.body.classList.add(`tt-resizing`);let h=e=>{let t=(e.clientY-p)/z*60;o===`bottom`?f=q(K(c+t),s+B,H):d=q(K(s+t),V,c-B);let n=Z(d),r=Math.max(18,Z(f)-n-1);l.style.top=`${n}px`,l.style.height=`${r}px`,l.classList.toggle(`is-compact`,r<30),m&&(m.textContent=Q(d,f,i.is_study))},g=()=>{window.removeEventListener(`pointermove`,h),window.removeEventListener(`pointerup`,v),window.removeEventListener(`pointercancel`,_),l.classList.remove(`is-interacting`),document.body.classList.remove(`tt-resizing`)},_=()=>{g(),$(e,t,n)},v=()=>{g(),u=!0,setTimeout(()=>{u=!1},50),d===s&&f===c?(t.selectedId=i.id,$(e,t,n)):t.run(()=>P(t,i,{start_minutes:d,end_minutes:f}))};window.addEventListener(`pointermove`,h),window.addEventListener(`pointerup`,v),window.addEventListener(`pointercancel`,_);return}if(l){let a=t.blocks.find(e=>String(e.id)===String(l.dataset.block));if(!a)return;r.preventDefault();let d=a.day_of_week,f=a.start_minutes,p=a.end_minutes,m=p-f,h=d,g=f,_=p,v=!1,y=r.clientX,b=r.clientY,x=l.querySelector(`.bl-time`),S=e=>{if(!v&&Math.hypot(e.clientX-y,e.clientY-b)<4)return;v||(v=!0,l.classList.add(`is-interacting`),document.body.classList.add(`tt-moving`),l.style.left=`2px`,l.style.width=`calc(100% - 4px)`);let n=c(e.clientX);n!==h&&i[n]&&re(t,a,n)&&(h=n,i[n].appendChild(l)),s(h);let r=(e.clientY-b)/z*60;g=q(K(f+r),V,H-m),_=g+m,l.style.top=`${Z(g)}px`,x&&(x.textContent=Q(g,_,a.is_study))},C=()=>{window.removeEventListener(`pointermove`,S),window.removeEventListener(`pointerup`,T),window.removeEventListener(`pointercancel`,w),l.classList.remove(`is-interacting`),document.body.classList.remove(`tt-moving`),o()},w=()=>{C(),$(e,t,n)},T=()=>{C(),v&&(u=!0,setTimeout(()=>{u=!1},50)),v?(t.selectedId=a.id,h===d&&g===f&&_===p?$(e,t,n):t.run(()=>P(t,a,{day_of_week:h,start_minutes:g,end_minutes:_}))):(t.selectedId=a.id,t.error=``,$(e,t,n))};window.addEventListener(`pointermove`,S),window.addEventListener(`pointerup`,T),window.addEventListener(`pointercancel`,w);return}let d=r.target.closest(`.scol[data-day]`);if(d&&r.pointerType===`mouse`){r.preventDefault();let e=Number(d.dataset.day),i=d.getBoundingClientRect(),a=q(K(X(r.clientY-i.top)),V,1365),c=a,l=q(a+60,a+B,H),p=!1,m=document.createElement(`div`),h=t.subjects.find(e=>e.id===t.draft.subject_id),g=J(h?.color||t.draft.color),_=t.draft.title.trim()||h?.name||(t.draft.is_study?`Studio`:`Nuovo blocco`);m.className=`bl tt-draft`,m.style.background=g,m.style.color=we(g),m.innerHTML=`<div class="bl-content"><span class="bl-title">${f(_)}</span><small class="bl-time"></small></div>`;let v=()=>{let e=Z(c),t=Math.max(18,Z(l)-e-1);m.style.top=`${e}px`,m.style.height=`${t}px`,m.querySelector(`.bl-time`).textContent=`${G(c)}–${G(l)}`},y=r.clientY,b=t=>{if(!p&&Math.abs(t.clientY-y)>=8&&(p=!0,d.appendChild(m),s(e)),!p)return;let n=q(K(X(t.clientY-i.top)),V,H);n>=a?(c=a,l=q(Math.max(a+B,n),435,H)):(c=q(n,V,a-B),l=a),v()},x=()=>{window.removeEventListener(`pointermove`,b),window.removeEventListener(`pointerup`,C),window.removeEventListener(`pointercancel`,S),m.remove(),o()},S=()=>x(),C=()=>{x(),u=!0,setTimeout(()=>{u=!1},50),n({day_of_week:e,start_minutes:c,end_minutes:l})};window.addEventListener(`pointermove`,b),window.addEventListener(`pointerup`,C),window.addEventListener(`pointercancel`,S)}}),r.addEventListener(`click`,e=>{if(u||e.target.closest(`[data-block]`))return;let t=e.target.closest(`.scol[data-day]`);if(!t||t.classList.contains(`is-locked`))return;let r=Number(t.dataset.day),i=t.getBoundingClientRect(),a=q(K(X(e.clientY-i.top)),V,1365);n({day_of_week:r,start_minutes:a,end_minutes:q(a+60,a+B,H)})})}function Fe(e,t,n,r){let i=e.querySelector(`#tt-panel`);if(!i)return;let a=!!n,o=i=>{a?t.run(()=>P(t,n,i)):(Object.assign(t.draft,i),$(e,t,r))},s=e=>{let t=w(e);return t===null?{title:e}:{title:e,is_study:t}},c=()=>i.querySelectorAll(`[data-pick-study]`).forEach(e=>{let n=!!e.dataset.pickStudy===t.draft.is_study;e.classList.toggle(`active`,n),e.setAttribute(`aria-pressed`,String(n))}),l=i.querySelector(`[data-field="title"]`);l&&(l.addEventListener(`input`,r=>{if(!a){t.draft.title=r.target.value;return}let i=r.target.value.trim()||`Senza nome`,o=e.querySelector(`[data-block="${n.id}"] .bl-title`);o&&(o.textContent=i)}),l.addEventListener(`change`,e=>{let r=e.target.value.trim();a?(r||`Senza nome`)!==n.title&&o(s(r||`Senza nome`)):(Object.assign(t.draft,s(r)),c())}),l.addEventListener(`keydown`,e=>{e.key===`Enter`&&(e.preventDefault(),l.blur(),a||r())})),i.querySelector(`[data-field="color"]`)?.addEventListener(`change`,e=>{o({color:e.target.value})}),i.querySelectorAll(`[data-pick-color]`).forEach(e=>e.addEventListener(`click`,()=>{o({color:e.dataset.pickColor})})),i.querySelectorAll(`[data-pick-subject]`).forEach(e=>e.addEventListener(`click`,()=>{let r=e.dataset.pickSubject||null,i=a?n:t.draft,s=t.subjects.find(e=>e.id===i.subject_id),c=t.subjects.find(e=>e.id===r),l={subject_id:r};if(c){l.color=J(c.color);let e=(i.title||``).trim();(!e||e===`Nuovo`||e===`Nuovo blocco`||e===`Senza nome`||s&&e===s.name)&&(l.title=c.name)}else!a&&s&&i.title===s.name&&(l.title=``);o(l)})),i.querySelectorAll(`[data-pick-day]`).forEach(e=>e.addEventListener(`click`,()=>{let r=Number(e.dataset.pickDay);if(a){r!==n.day_of_week&&o({day_of_week:r});return}let{days:i}=t.draft;o({days:i.includes(r)?i.filter(e=>e!==r):[...i,r].sort()})})),i.querySelectorAll(`[data-pick-dur]`).forEach(e=>e.addEventListener(`click`,()=>{let r=Number(e.dataset.pickDur),i=(a?n:t.draft).start_minutes,s=i+r;s>H&&(s=H,i=Math.max(V,s-r)),o({start_minutes:i,end_minutes:s})})),i.querySelectorAll(`[data-pick-study]`).forEach(e=>e.addEventListener(`click`,()=>{o({is_study:!!e.dataset.pickStudy})})),i.querySelector(`[data-field="start_minutes"]`)?.addEventListener(`blur`,e=>{let r=a?n:t.draft;if(!e.target.value||W(e.target.value)===r.start_minutes)return;let i=q(W(e.target.value),0,1425),s=r.end_minutes;s<=i&&(s=Math.min(1440,i+60)),s<=i||o({start_minutes:i,end_minutes:s})}),i.querySelector(`[data-field="end_minutes"]`)?.addEventListener(`blur`,e=>{let r=a?n:t.draft;if(!e.target.value||W(e.target.value)===r.end_minutes)return;let i=q(W(e.target.value),B,1440),s=r.start_minutes;i<=s&&(s=Math.max(0,i-60)),i<=s||o({start_minutes:s,end_minutes:i})}),i.querySelector(`#tt-create-submit`)?.addEventListener(`click`,()=>{r({},!1)}),i.querySelector(`[data-action="duplicate"]`)?.addEventListener(`click`,()=>{if(!n)return;let e=n.end_minutes-n.start_minutes,i=n.day_of_week,a=n.end_minutes,o=a+e;o>H&&(re(t,n,(i+1)%7)&&(i=(i+1)%7),a=n.start_minutes,o=n.end_minutes),r({day_of_week:i,start_minutes:a,end_minutes:o,title:n.title,color:n.color,subject_id:n.subject_id,is_study:n.is_study},!1)}),i.querySelector(`[data-action="delete"]`)?.addEventListener(`click`,()=>{t.run(()=>se(t,n))}),i.querySelector(`[data-action="close"]`)?.addEventListener(`click`,()=>{t.selectedId=null,$(e,t,r)})}export{Oe as renderTimetable};