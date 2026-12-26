import{$t as e,C as t,Ct as n,H as r,Jt as i,K as a,S as o,Tt as s,U as c,W as l,Yt as u,b as d,lt as f,q as p,rt as m,wt as h,x as g,xt as _}from"./index-CEX9TA-x.js";import{d as v,f as y,n as b}from"./daily-BRyJ3Rvd.js";import{a as x}from"./reviews-B8dcTnsq.js";import{a as S,i as C,n as w,o as T,r as E,t as ee}from"./timetable-CboniiLO.js";import{r as te,t as D}from"./confirm-DPdcaec5.js";import{n as O,t as k}from"./format-C85jV6Fl.js";var A=(e,t)=>v(e.monday,t),ne=e=>e.schedule.weekIdOn(e.monday);function j(e,t){return e.schedule.customDay(A(e,t))}function M(e,t){return e.scope===`day`||!!(j(e,t)||ne(e))}function N(e,t,n){return e.scope===`day`||!!j(e,n)==!!t.day_id}function P(e,t){let n=j(e,t);return n?{week_id:null,day_id:n.id}:{week_id:ne(e),day_id:null}}var F=({subject_id:e,day_of_week:t,start_minutes:n,end_minutes:r,title:i,color:a,is_study:o})=>({subject_id:e,day_of_week:t,start_minutes:n,end_minutes:r,title:i,color:a,is_study:o});function re(e){e.schedule=ee(e)}async function I(e,t){if(j(e,t))return;let n=A(e,t),r=e.schedule.blocksOn(n),i=await g(n);try{let t=r.map(()=>crypto.randomUUID()),a=await d(e.semesterId,r.map((e,n)=>({...F(e),id:t[n],day_id:i.id})));r.forEach((r,i)=>e.copies.set(`${n} ${r.id}`,a.find(e=>e.id===t[i]))),e.days.push(i),e.blocks.push(...a),re(e)}catch(e){throw await c(i.id).catch(()=>{}),e}}async function ie(e,t){if(e.scope!==`day`||t.day_id)return t;let n=`${A(e,t.day_of_week)} ${t.id}`;return await I(e,t.day_of_week),e.copies.get(n)}async function L(e,t,n){let r=await ie(e,t);e.selectedId=r.id;let a=n.day_of_week!==void 0&&n.day_of_week!==r.day_of_week;a&&e.scope===`day`&&await I(e,n.day_of_week);let o=a?{...n,...P(e,n.day_of_week)}:n;Object.assign(r,await i(r.id,o))}async function ae(e,t,n){if(e.scope===`day`)for(let n of t)await I(e,n);let r=await d(e.semesterId,t.map(t=>({...n,day_of_week:t,...P(e,t)})));return e.blocks.push(...r),r}async function oe(e,t){let n=await ie(e,t);await r([n.id]),e.blocks=e.blocks.filter(e=>e.id!==n.id),e.selectedId=null}async function se(e,t,n){let i=e.schedule.blocksOn(A(e,t)).map(F);for(let t of n){e.scope===`day`&&await I(e,t);let n=e.schedule.blocksOn(A(e,t)).map(e=>e.id),a=await d(e.semesterId,i.map(n=>({...n,day_of_week:t,...P(e,t)})));e.blocks.push(...a),await r(n),e.blocks=e.blocks.filter(e=>!n.includes(e.id)),re(e)}}async function ce(e,t){let n=j(e,t);await c(n.id),e.days=e.days.filter(e=>e.id!==n.id),e.blocks=e.blocks.filter(e=>e.day_id!==n.id)}function le(t,n){return t.weeks.map(t=>`<option value="${t.id}" ${t.id===n?`selected`:``}>${e(t.name)}</option>`).join(``)}var R=e=>e.weeks.find(t=>t.id===e.schedule.weekIdOn(e.monday))||null;async function z(e,n,r){await t(n,r),e.plan=await h()}function ue(t){let n=R(t),r=(e,n)=>`<button type="button" class="ghost tt-pill${t.scope===e?` active`:``}" data-scope="${e}" aria-pressed="${t.scope===e}">${n}</button>`;return`
    <section class="card tt-weekbar">
      <div class="tt-weekbar-row">
        <button type="button" class="ghost" data-go="-7" aria-label="Settimana precedente">‹</button>
        <h2>${O(t.monday)}</h2>
        <button type="button" class="ghost" data-go="7" aria-label="Settimana successiva">›</button>
        ${t.monday===E(y())?``:`<button type="button" class="ghost day-mini-btn" data-go="0">Oggi</button>`}
        <label class="tt-model">Modello
          <select data-model data-saves aria-label="Modello di questa settimana">
            <option value="">Nessuno</option>
            ${le(t,n?.id)}
            <option value="new">+ Nuovo modello…</option>
          </select>
        </label>
        ${n?`<form class="tt-until" id="tt-until">
                 <label>Ripeti fino al <input type="date" name="until" min="${t.monday}" value="${t.until>t.monday?t.until:v(t.monday,6)}" required /></label>
                 <button type="submit" class="ghost" data-saves>Applica</button>
               </form>`:``}
      </div>
      ${t.newModel?`<form class="tt-weekbar-row tt-week-form" id="tt-week-form">
               <input type="text" name="name" placeholder="Nome, es. Sessione esami" aria-label="Nome del modello" required maxlength="60" />
               <select name="from" aria-label="Da cosa partire">
                 <option value="">Parti da vuoto</option>
                 ${t.weeks.map(t=>`<option value="${t.id}">Copia di ${e(t.name)}</option>`).join(``)}
               </select>
               <button type="submit" data-saves>Crea e usa in questa settimana</button>
               <button type="button" class="ghost" data-new-cancel>Annulla</button>
             </form>`:``}
      ${n?`<div class="tt-weekbar-row" role="group" aria-label="Quanto valgono le modifiche">
               <span class="tt-scope-lbl">Quando modifico, cambia:</span>
               ${r(`all`,`Ogni settimana «${e(n.name)}»`)}
               ${r(`day`,`Solo quel giorno`)}
             </div>`:t.newModel?``:`<p class="tt-empty">Questa settimana è vuota. ${t.weeks.length?`Scegli un modello qui sopra`:`Crea un modello`} per riempirla.</p>`}
    </section>`}function de(e){let t=e.schedule.weekIdOn(e.monday);return e.blocks.filter(n=>{let r=j(e,n.day_of_week),i=n.day_id?r?.id===n.day_id:t&&n.week_id===t,a=w(n.title);return i&&!n.subject_id&&a!==null&&a!==n.is_study})}function fe(t){let n=de(t);return n.length?`
    <div class="tt-notice" role="status">
      <p><strong>Controlla il tipo:</strong> ${n.map(t=>`${b[t.day_of_week]} ${e(t.title)} ${t.is_study?`conta come studio`:`non conta come studio`}`).join(` · `)}</p>
      <button type="button" data-fix-kind data-saves>Correggi</button>
    </div>`:``}function pe(t){let n=b.map((e,t)=>({d:e,i:t})).filter(({i:e})=>M(t,e)),r=R(t),i=n.some(({i:e})=>e===t.copyFrom)?t.copyFrom:n[0]?.i??0;return`
    ${n.length?`<details class="card tt-tools" data-tool="copy" ${t.openTool===`copy`?`open`:``}>
             <summary>Copia un giorno intero</summary>
             <form id="tt-copy-day">
               <label>Copia <select name="from">${n.map(({d:e,i:t})=>`<option value="${t}" ${t===i?`selected`:``}>${e}</option>`).join(``)}</select> su</label>
               <div class="tt-copy-days">${n.map(({d:e,i:t})=>`<label class="tt-check"><input type="checkbox" name="to" value="${t}" /> ${e}</label>`).join(``)}</div>
               <button type="submit" data-saves>Copia</button>
             </form>
           </details>`:``}
    ${r?`<details class="card tt-tools" data-tool="model" ${t.openTool===`model`?`open`:``}>
             <summary>Modello «${e(r.name)}»</summary>
             <form id="tt-rename">
               <input type="text" name="name" value="${e(r.name)}" aria-label="Nome del modello" required maxlength="60" />
               <button type="submit" class="ghost" data-saves>Rinomina</button>
             </form>
             <button type="button" class="ghost sub-danger-btn" data-model-delete data-saves>Elimina modello</button>
           </details>`:``}`}function me(e,t,{redraw:n,run:r}){let a=R(t),s=(t,n,r)=>e.querySelectorAll(t).forEach(e=>e.addEventListener(n,t=>r(t,e)));s(`[data-go]`,`click`,(e,r)=>{let i=Number(r.dataset.go);t.monday=i?v(t.monday,i):E(y()),t.selectedId=null,t.newModel=!1,t.error=``,n()}),s(`[data-scope]`,`click`,(e,r)=>{t.scope=r.dataset.scope,n()}),s(`[data-model]`,`change`,(i,a)=>{a.value===`new`?(t.newModel=!0,n(),e.querySelector(`#tt-week-form [name="name"]`)?.focus()):(t.selectedId=null,r(()=>z(t,[t.monday],a.value||null)))}),s(`[data-new-cancel]`,`click`,()=>{t.newModel=!1,n()}),s(`#tt-week-form`,`submit`,(e,n)=>{e.preventDefault();let i=n.name.value.trim();if(!i)return;let a=t.blocks.filter(e=>n.from.value&&e.week_id===n.from.value);r(async()=>{let e=Math.max(-1,...t.weeks.map(e=>e.position))+1,n=await o({name:i,position:e});t.weeks.push(n),t.newModel=!1,t.scope=`all`,t.selectedId=null,t.blocks.push(...await d(t.semesterId,a.map(e=>({...F(e),week_id:n.id})))),await z(t,[t.monday],n.id)})}),s(`#tt-until`,`submit`,async(e,n)=>{e.preventDefault();let i=n.until.value,o=C(t.monday,i),s=o.filter(e=>{let n=t.schedule.weekIdOn(e);return n&&n!==a.id}).length;(!s||await D(`${s===1?`Una settimana usa`:`${s} settimane usano`} un altro modello. Vuoi sostituirlo con «${a.name}»?`,{ok:`Sostituisci`}))&&(t.until=i,r(async()=>{await z(t,o,a.id),t.message=`«${a.name}» vale ora per ${o.length===1?`questa settimana`:`${o.length} settimane, da ${O(o[0])} a ${O(o.at(-1))}`}.`}))}),s(`[data-fix-kind]`,`click`,()=>r(async()=>{for(let e of de(t))Object.assign(e,await i(e.id,{is_study:w(e.title)}))})),s(`[data-attach-day]`,`click`,async(e,n)=>{let i=Number(n.dataset.attachDay);await D(`Annullare le modifiche di ${b[i]} e tornare al modello?`,{ok:`Torna al modello`})&&(t.selectedId=null,r(()=>ce(t,i)))}),s(`.tt-tools`,`toggle`,(e,n)=>{n.open?t.openTool=n.dataset.tool:t.openTool===n.dataset.tool&&(t.openTool=null)}),s(`#tt-copy-day`,`submit`,async(e,n)=>{e.preventDefault();let i=Number(n.from.value),a=[...n.querySelectorAll(`[name="to"]:checked`)].map(e=>Number(e.value)).filter(e=>e!==i);if(!a.length)return;let o=a.map(e=>b[e]).join(`, `);await D(`Sostituire i blocchi di ${o} con quelli di ${b[i]}?`,{ok:`Copia`})&&(t.copyFrom=i,t.selectedId=null,r(()=>se(t,i,a)))}),s(`#tt-rename`,`submit`,(e,t)=>{e.preventDefault();let n=t.name.value.trim();n&&r(async()=>Object.assign(a,await u(a.id,{name:n})))}),s(`[data-model-delete]`,`click`,async()=>{let e=t.plan.filter(e=>e.week_id===a.id).length;await D(`Eliminare il modello «${a.name}» con tutti i suoi blocchi? ${e===1?`La settimana che lo usa resterà vuota`:`Le ${e} settimane che lo usano resteranno vuote`}.`)&&r(async()=>{await l(a.id),t.weeks=t.weeks.filter(e=>e.id!==a.id),t.blocks=t.blocks.filter(e=>e.week_id!==a.id),t.plan=t.plan.filter(e=>e.week_id!==a.id),t.selectedId=null})})}function he(e,t,n){let{schedule:r}=e,i=y(),a=0,o=b.map((e,o)=>{let s=v(t,o),c=r.studyMinutesOn(s),l=r.customDay(s),u=r.blocksOn(s).filter(e=>!e.is_study).length;a+=c;let d=[`tt-month-day`];return s===i&&d.push(`today`),s.slice(0,7)!==n&&d.push(`is-out`),l&&d.push(`is-custom`),`<span class="${d.join(` `)}" title="${e} ${Number(s.slice(8))}${l?`, diverso dal modello`:``}${u?`, ${u} ${u===1?`impegno`:`impegni`}`:``}">
      <small>${Number(s.slice(8))}</small>
      <b>${c?k(c):`–`}</b>
    </span>`}).join(``),s=r.weekIdOn(t),c=O(t);return`
    <div class="tt-month-row">
      <div class="tt-month-week">
        <strong>${c}</strong>
        <select data-assign="${t}" data-saves aria-label="Modello per ${c}">
          <option value="">Nessun modello</option>
          ${le(e,s)}
        </select>
      </div>
      <button type="button" class="ghost tt-month-days" data-open-week="${t}" aria-label="Apri la settimana ${c}">${o}</button>
      <span class="tt-month-total"><strong>${k(a)}</strong> <small class="muted">di studio</small></span>
    </div>`}function ge(e){let[t,n]=e.month.split(`-`).map(Number),r=S(t,n-1);return`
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
      ${r.map(t=>he(e,t,e.month)).join(``)}
    </section>`}function _e(e,t,{redraw:n,run:r}){e.querySelectorAll(`[data-month]`).forEach(e=>e.addEventListener(`click`,()=>{let[r,i]=t.month.split(`-`).map(Number),a=new Date(r,i-1+Number(e.dataset.month),1,12);t.month=`${a.getFullYear()}-${String(a.getMonth()+1).padStart(2,`0`)}`,n()})),e.querySelectorAll(`[data-assign]`).forEach(e=>e.addEventListener(`change`,()=>r(()=>z(t,[e.dataset.assign],e.value||null)))),e.querySelectorAll(`[data-open-week]`).forEach(e=>e.addEventListener(`click`,()=>{t.tab=`week`,t.monday=e.dataset.openWeek,t.selectedId=null,t.error=``,n()}))}var ve=7,B=48,ye=15,V=15,H=420,U=1380,W=[`Lun`,`Mar`,`Mer`,`Gio`,`Ven`,`Sab`,`Dom`],be=[{study:!0,label:`Studio`},{study:!1,label:`Lezione o impegno`}],xe=[{mins:30,label:`30m`},{mins:60,label:`1h`},{mins:90,label:`1h30`},{mins:120,label:`2h`},{mins:180,label:`3h`}],Se=[`#4a78d0`,`#e0a0dc`,`#f4c6aa`,`#7fd6a0`,`#f2d35c`,`#ff7b7b`,`#5fd0d0`,`#a98bff`];function G(e){let[t,n]=e.split(`:`).map(Number);return t*60+n}function K(e){let t=Math.max(0,Math.min(1440,Math.round(e)));return`${String(Math.floor(t/60)).padStart(2,`0`)}:${String(t%60).padStart(2,`0`)}`}function q(e){return Math.round(e/ye)*ye}function J(e,t,n){return Math.max(t,Math.min(n,e))}function Y(e){return/^#[0-9a-fA-F]{6}$/.test(e||``)?e.toLowerCase():`#4a78d0`}function Ce(e){if(!/^#[0-9a-fA-F]{6}$/.test(e||``))return`#ffffff`;let t=parseInt(e.slice(1,3),16),n=parseInt(e.slice(3,5),16),r=parseInt(e.slice(5,7),16);return(t*299+n*587+r*114)/1e3>150?`#101a3a`:`#ffffff`}function X(){return(new Date().getDay()+6)%7}function Z(e){return H+e/B*60}function Q(e){return(e-H)/60*B}function we(e,t,n){return`${K(e)}–${K(t)}${n?` · studio`:``}`}function Te(e){return W.flatMap((t,n)=>e.schedule.blocksOn(A(e,n)))}function Ee(e){return e.monday===E(y())?X():-1}function De(e){let t=e.map(e=>({block:e,a:Math.max(e.start_minutes,H),end:Math.min(e.end_minutes,U)})).filter(e=>e.end>e.a).sort((e,t)=>e.a-t.a||t.end-e.end),n=new Map,r=[],i=-1,a=()=>{if(!r.length)return;let e=[];for(let t of r){let n=e.findIndex(e=>e<=t.a);n===-1?(n=e.length,e.push(t.end)):e[n]=t.end,t.col=n}let t=e.length;for(let e of r)n.set(String(e.block.id),{col:e.col,totalCols:t});r=[],i=-1};for(let e of t)r.length&&e.a>=i&&a(),r.push(e),i=Math.max(i,e.end);return a(),n}async function Oe(e){e.innerHTML=`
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
  `;let t=e.querySelector(`#tt-status`),r=e.querySelector(`#tt-body`),i=e.querySelector(`#tt-add-quick`);try{let e=await a();if(!e){t.textContent=`Prima crea l’anno accademico dalla Home.`;return}let o=await p(e.id);t.textContent=`${o.name} · Anno accademico ${e.label}`;let[c,l,u,d,g,v]=await Promise.all([_(o.id),m(),s(),h(),n(),f()]);if(!r.isConnected)return;let b={semesterId:o.id,subjects:c,blocks:l,weeks:u,plan:d,days:g,schedule:null,tab:`week`,monday:E(y()),scope:`all`,until:[...x(v,y()).values()].sort().at(-1)||``,newModel:!1,openTool:null,message:``,month:y().slice(0,7),queue:Promise.resolve(),copies:new Map,selectedId:null,draft:{title:``,subject_id:null,color:`#4a78d0`,days:[X()],start_minutes:540,end_minutes:600,is_study:!0},focusTitleOnDraw:!1,error:``},S=(e={},t=!0)=>{let n=e.day_of_week==null?b.draft.days:[e.day_of_week];if(!n.length||n.some(e=>!M(b,e))){b.error=n.length?`Prima scegli un modello per questa settimana.`:`Scegli almeno un giorno.`,$(r,b,S);return}let i=e.is_study??b.draft.is_study,a=J(e.start_minutes??b.draft.start_minutes,0,1425),o=J(e.end_minutes??b.draft.end_minutes,a+V,1440),s=e.subject_id===void 0?b.draft.subject_id:e.subject_id,c=b.subjects.find(e=>e.id===s),l=(e.title??b.draft.title??``).trim();return b.run(async()=>{let r=await ae(b,n,{start_minutes:a,end_minutes:o,title:l||c?.name||(i?`Studio`:`Impegno`),color:Y(e.color??(c?.color||b.draft.color)),subject_id:s,is_study:i});b.draft.title=``,b.selectedId=r.length===1?r[0].id:null,b.focusTitleOnDraw=t&&r.length===1&&!l&&!c})};i.onclick=()=>S({},!0),$(r,b,S);let C=()=>{r.isConnected?!document.hidden&&!r.contains(document.activeElement)&&$(r,b,S):document.removeEventListener(`visibilitychange`,C)};document.addEventListener(`visibilitychange`,C);let w=e=>{if(!r.isConnected)window.removeEventListener(`keydown`,w);else if(e.key===`Escape`&&b.selectedId!=null)b.selectedId=null,$(r,b,S);else if((e.key===`Delete`||e.key===`Backspace`)&&b.selectedId!=null&&![`INPUT`,`TEXTAREA`,`SELECT`].includes(document.activeElement?.tagName)){let t=b.blocks.find(e=>String(e.id)===String(b.selectedId));if(!t||b.tab!==`week`)return;e.preventDefault(),b.run(()=>oe(b,t))}};window.addEventListener(`keydown`,w)}catch(e){t.textContent=`Errore: `+e.message}}function ke(e,t){let n=e.schedule.studyMinutesOn(A(e,t));return n?`${k(n)}<i> studio</i>`:`–`}function Ae(t){let n=new Date,r=Ee(t),i=n.getHours()*60+n.getMinutes(),a=Array.from({length:17},(e,t)=>{let n=ve+t;return`<span style="top:${t*B}px">${String(n).padStart(2,`0`)}</span>`}).join(``),o=t.mobileDay??X(),s=W.map((e,n)=>`<div class="${n===r?`today`:``}${n===o?` is-focus`:``}" data-day-head="${n}" role="button" tabindex="0" aria-pressed="${n===o}">
        ${e} ${Number(A(t,n).slice(8))}
        <small>${ke(t,n)}</small>
        ${j(t,n)?`<button type="button" class="tt-day-only" data-attach-day="${n}" data-saves title="Questo giorno è diverso dal modello. Tocca per tornare al modello">diverso ↺</button>`:``}
      </div>`).join(``),c=Te(t);return`
    <div class="tt-grid-wrap" id="tt-grid-wrap" data-focus-day="${o}">
      <div class="sh">
        <div></div>
        ${s}
      </div>
      <div class="sb">
        <div class="sl" style="height:768px">${a}</div>
        ${W.map((n,a)=>{let o=!M(t,a),s=c.filter(e=>e.day_of_week===a),l=De(s),u=s.map(n=>{let r=Math.max(n.start_minutes,H),i=Math.min(n.end_minutes,U);if(i<=r)return``;let a=Q(r),s=Math.max(18,Q(i)-a-1),c=Y(n.color),u=Ce(c),d=l.get(String(n.id))||{col:0,totalCols:1},f=d.col/d.totalCols*100,p=100/d.totalCols,m=!o&&t.selectedId!=null&&String(n.id)===String(t.selectedId);return`
          <div
            class="bl${n.is_study?``:` is-other`}${m?` sel`:``}${s<30?` is-compact`:``}"
            data-block="${n.id}"
            ${o?``:`tabindex="0" role="button"`}
            aria-label="${e(n.title)} ${K(n.start_minutes)}-${K(n.end_minutes)}"
            style="top:${a}px;height:${s}px;left:calc(${f}% + 2px);width:calc(${p}% - 4px);background:${c};color:${u}"
          >
            <div class="bl-handle top" data-resize="top" title="Trascina per cambiare l'ora di inizio"></div>
            <div class="bl-content">
              <span class="bl-title">${e(n.title)}</span>
              <small class="bl-time">${we(n.start_minutes,n.end_minutes,n.is_study)}</small>
            </div>
            <div class="bl-handle bottom" data-resize="bottom" title="Trascina per allungare o accorciare"></div>
          </div>
        `}).join(``),d=a===r&&i>=H&&i<U?`<div class="nowl" style="top:${Q(i)}px"></div>`:``;return`<div class="scol${a===r?` today`:``}${o?` is-locked`:``}" data-day="${a}" style="height:768px">${u}${d}</div>`}).join(``)}
      </div>
    </div>
  `}function je(t,n){let r=!!t,i=t||n.draft,a=Y(i.color),o=Math.max(V,i.end_minutes-i.start_minutes),s=[...new Set([...Se,...n.subjects.map(e=>Y(e.color)).filter(Boolean)])].slice(0,10),c=`
    <div class="tt-chips">
      <button
        type="button"
        class="ghost tt-chip${i.subject_id?``:` active`}"
        data-pick-subject=""
      >Personale</button>
      ${n.subjects.map(t=>{let n=i.subject_id===t.id,r=Y(t.color);return`
            <button
              type="button"
              class="ghost tt-chip${n?` active`:``}"
              data-pick-subject="${t.id}"
              style="--chip-c:${r}"
            >
              <span class="dot" style="background:${r}"></span>
              <span>${e(t.name)}</span>
            </button>
          `}).join(``)}
    </div>
  `,l=e=>r?t.day_of_week===e:n.draft.days.includes(e),u=`
    <div class="tt-day-pills" role="group" aria-label="Giorno della settimana">
      ${W.map((e,i)=>`
          <button
            type="button"
            class="ghost tt-pill${l(i)?` active`:``}"
            data-pick-day="${i}"
            aria-pressed="${l(i)}"
            ${(r?N(n,t,i):M(n,i))?``:`disabled`}
          >${e}</button>
        `).join(``)}
    </div>
  `,d=`
    <div class="tt-dur-pills">
      ${xe.map(e=>`
          <button
            type="button"
            class="ghost tt-pill${o===e.mins?` active`:``}"
            data-pick-dur="${e.mins}"
          >${e.label}</button>
        `).join(``)}
    </div>
  `,f=`
    <div class="tt-kind-pills" role="group" aria-label="Tipo di blocco">
      ${be.map(e=>`
          <button
            type="button"
            class="ghost tt-pill${!!i.is_study===e.study?` active`:``}"
            data-pick-study="${e.study?`1`:``}"
            aria-pressed="${!!i.is_study===e.study}"
          >${e.label}</button>
        `).join(``)}
    </div>
  `,p=`
    <div class="tt-color-bar">
      ${s.map(e=>`
            <button
              type="button"
              class="tt-swatch${a===e?` active`:``}"
              data-pick-color="${e}"
              style="background:${e}"
              aria-label="Colore ${e}"
            ></button>
          `).join(``)}
      <input type="color" data-field="color" value="${a}" aria-label="Colore personalizzato" title="Scegli colore personalizzato" />
    </div>
  `;return`
    <section class="card tt-panel${r?` is-editing`:``}" id="tt-panel">
      <div class="tt-panel-head">
        <div class="tt-panel-title">
          <span class="dot" style="background:${a}"></span>
          <h2>${r?`Modifica blocco`:`Nuovo blocco`}</h2>
        </div>
        ${r?`<div class="tt-panel-head-actions">
                 <button type="button" class="ghost day-mini-btn" data-action="duplicate" title="Duplica blocco">Duplica</button>
                 <button type="button" class="ghost day-mini-btn sub-danger-btn" data-action="delete" title="Elimina blocco">Elimina</button>
                 <button type="button" class="ghost day-mini-btn" data-action="close" aria-label="Chiudi">✕</button>
               </div>`:``}
      </div>

      <div class="stack tt-panel-stack">
        ${r?`<p class="muted tt-create-hint">${t.day_id?`Le modifiche valgono solo per questo giorno.`:n.scope===`day`?`Le modifiche varranno solo per questo giorno: le altre settimane restano uguali.`:`Le modifiche valgono per tutte le settimane con questo modello.`}</p>`:`<p class="muted tt-create-hint">Trascina sulla griglia, oppure compila qui sotto e scegli anche più giorni insieme.</p>`}

        <div class="tt-field-group">
          <span class="sub-field-lbl">Tipo</span>
          ${f}
        </div>

        <div class="tt-field-group">
          <span class="sub-field-lbl">Materia rapida</span>
          ${c}
        </div>

        <div class="tt-field-group">
          <label class="sub-field-lbl" for="tt-title-input">Titolo</label>
          <input
            id="tt-title-input"
            type="text"
            data-field="title"
            value="${e(i.title)}"
            placeholder="Es. Studio, Ripasso, Palestra…"
          />
        </div>

        <div class="tt-field-group">
          <span class="sub-field-lbl">${r?`Giorno`:`Giorni`}</span>
          ${u}
        </div>

        <div class="tt-field-group">
          <span class="sub-field-lbl">Orario e durata</span>
          <div class="tt-time-row">
            <input type="time" step="900" data-field="start_minutes" value="${K(i.start_minutes)}" aria-label="Inizio" />
            <span class="muted">→</span>
            <input type="time" step="900" data-field="end_minutes" value="${K(i.end_minutes)}" aria-label="Fine" />
          </div>
          ${d}
        </div>

        <div class="tt-field-group">
          <span class="sub-field-lbl">Colore</span>
          ${p}
        </div>

        ${r?``:`<button type="button" id="tt-create-submit" data-saves>+ Aggiungi all'orario</button>`}
      </div>
    </section>
  `}function Me(e,t){let n=e.closest(`.tt-page`),r=n?.querySelector(`#tt-stats`);if(!r)return;let i=t.tab===`week`;if(r.hidden=!i,n.querySelector(`#tt-add-quick`).hidden=!i||!W.some((e,n)=>M(t,n)),!i)return;let a=Te(t),o=a.filter(e=>!e.is_study).reduce((e,t)=>e+t.end_minutes-t.start_minutes,0),s=new Set(a.filter(e=>e.is_study).map(e=>e.day_of_week)).size;r.innerHTML=`
    <span><strong>${k(T(a))}</strong> di studio</span>
    <span><strong>${k(o)}</strong> di lezioni e impegni</span>
    <span><strong>${7-s}</strong> ${7-s==1?`giorno`:`giorni`} senza studio</span>
  `}function Ne(t){let n=Te(t).filter(e=>e.end_minutes<=H||e.start_minutes>=U);return n.length?`<p class="tt-hidden-blocks"><span class="muted">Fuori dalla griglia:</span> ${n.map(n=>{let r=`${W[n.day_of_week]} ${K(n.start_minutes)}–${K(n.end_minutes)} ${e(n.title)}`;return M(t,n.day_of_week)?`<button type="button" class="ghost tt-pill" data-select-block="${n.id}">${r}</button>`:`<span>${r}</span>`}).join(` `)}</p>`:``}function $(t,n,r){n.schedule=ee(n),Me(t,n);let i=()=>$(t,n,r),a=e=>(t.querySelectorAll(`[data-saves]`).forEach(e=>e.disabled=!0),n.queue=n.queue.then(async()=>{n.error=``,n.message=``;try{await e()}catch(e){n.error=`Errore: `+e.message}t.isConnected&&$(t,n,r)}),n.queue);n.run=a;let o=`
    ${n.error?`<p class="muted tt-err" role="alert">${e(n.error)}</p>`:``}
    ${n.message?`<p class="tt-msg" role="status">${e(n.message)}</p>`:``}
    <div class="tt-tabs" role="group" aria-label="Vista dell'orario">
      <button type="button" class="ghost tt-tab${n.tab===`week`?` active`:``}" data-tab="week" aria-pressed="${n.tab===`week`}">Settimana</button>
      <button type="button" class="ghost tt-tab${n.tab===`month`?` active`:``}" data-tab="month" aria-pressed="${n.tab===`month`}">Mese</button>
    </div>`,s=()=>t.querySelectorAll(`[data-tab]`).forEach(e=>e.addEventListener(`click`,()=>{n.tab=e.dataset.tab,n.selectedId=null,n.error=``,n.message=``,n.tab===`month`&&(n.month=A(n,3).slice(0,7)),i()}));if(n.tab===`month`){n.selectedId=null,t.innerHTML=o+ge(n),s(),_e(t,n,{redraw:i,run:a});return}let c=n.selectedId==null?null:n.blocks.find(e=>String(e.id)===String(n.selectedId))||null;c&&(n.mobileDay=c.day_of_week);let l=W.map((e,t)=>t).filter(e=>M(n,e));if(n.draft.days=n.draft.days.filter(e=>l.includes(e)),t.innerHTML=`
    ${o}
    ${ue(n)}
    ${fe(n)}
    <div class="tt-layout">
      <section class="card tt-grid-card">
        <div class="tt-grid-hint">
          <span><span class="tt-hint-phone">Tocca un giorno per vederlo · </span>${l.length?`Trascina sul vuoto per creare · Trascina un blocco per spostarlo · Tocca un blocco per modificarlo`:`Scegli un modello per iniziare`}</span>
          <span class="tt-legend"><i></i> studio <i class="is-other"></i> lezioni e impegni</span>
        </div>
        ${Ne(n)}
        ${Ae(n)}
      </section>
      <aside class="tt-sidebar">
        ${l.length?je(c,n):``}
        ${c?``:pe(n)}
      </aside>
    </div>
  `,s(),me(t,n,{redraw:i,run:a}),t.querySelectorAll(`[data-select-block]`).forEach(e=>e.addEventListener(`click`,()=>{n.selectedId=e.dataset.selectBlock,i()})),n.focusTitleOnDraw){n.focusTitleOnDraw=!1;let e=t.querySelector(`#tt-title-input`);e&&(e.focus(),e.select())}Pe(t,n,r),Fe(t,n,c,r)}function Pe(t,n,r){let i=t.querySelector(`#tt-grid-wrap`);if(!i)return;let a=[...i.querySelectorAll(`.scol[data-day]`)],o=[...i.querySelectorAll(`[data-day-head]`)],s=()=>{a.forEach(e=>e.classList.remove(`drop-target`)),o.forEach(e=>e.classList.remove(`drop-target`))},c=e=>{s(),a[e]?.classList.add(`drop-target`),o[e]?.classList.add(`drop-target`)},l=e=>{let t=a.map((e,t)=>({i:t,r:e.getBoundingClientRect()})).filter(e=>e.r.width>0);for(let{i:n,r}of t)if(e>=r.left&&e<=r.right)return n;return t.length?e<t[0].r.left?t[0].i:t[t.length-1].i:0},u=e=>{n.mobileDay=e,i.dataset.focusDay=String(e),o.forEach((t,n)=>{t.classList.toggle(`is-focus`,n===e),t.setAttribute(`aria-pressed`,String(n===e))})};o.forEach((e,t)=>{e.addEventListener(`click`,()=>u(t)),e.addEventListener(`keydown`,n=>{n.target===e&&(n.key===`Enter`||n.key===` `)&&(n.preventDefault(),u(t))})}),i.querySelectorAll(`[data-block]`).forEach(e=>{e.addEventListener(`keydown`,i=>{(i.key===`Enter`||i.key===` `)&&(i.preventDefault(),n.selectedId=e.dataset.block,n.error=``,$(t,n,r))})});let d=!1;i.addEventListener(`pointerdown`,i=>{if(i.button!==0&&i.pointerType===`mouse`)return;let o=i.target.closest(`[data-resize]`),u=i.target.closest(`[data-block]`);if(i.target.closest(`.scol.is-locked`))return;if(o&&u){let e=n.blocks.find(e=>String(e.id)===String(u.dataset.block));if(!e)return;i.preventDefault(),i.stopPropagation();let a=o.dataset.resize,s=e.start_minutes,c=e.end_minutes,l=s,f=c,p=i.clientY,m=u.querySelector(`.bl-time`);u.classList.add(`is-interacting`),document.body.classList.add(`tt-resizing`);let h=t=>{let n=(t.clientY-p)/B*60;a===`bottom`?f=J(q(c+n),s+V,U):l=J(q(s+n),H,c-V);let r=Q(l),i=Math.max(18,Q(f)-r-1);u.style.top=`${r}px`,u.style.height=`${i}px`,u.classList.toggle(`is-compact`,i<30),m&&(m.textContent=we(l,f,e.is_study))},g=()=>{window.removeEventListener(`pointermove`,h),window.removeEventListener(`pointerup`,v),window.removeEventListener(`pointercancel`,_),u.classList.remove(`is-interacting`),document.body.classList.remove(`tt-resizing`)},_=()=>{g(),$(t,n,r)},v=()=>{g(),d=!0,setTimeout(()=>{d=!1},50),l===s&&f===c?(n.selectedId=e.id,$(t,n,r)):n.run(()=>L(n,e,{start_minutes:l,end_minutes:f}))};window.addEventListener(`pointermove`,h),window.addEventListener(`pointerup`,v),window.addEventListener(`pointercancel`,_);return}if(u){let e=n.blocks.find(e=>String(e.id)===String(u.dataset.block));if(!e)return;i.preventDefault();let o=e.day_of_week,f=e.start_minutes,p=e.end_minutes,m=p-f,h=o,g=f,_=p,v=!1,y=i.clientX,b=i.clientY,x=u.querySelector(`.bl-time`),S=t=>{if(!v&&Math.hypot(t.clientX-y,t.clientY-b)<4)return;v||(v=!0,u.classList.add(`is-interacting`),document.body.classList.add(`tt-moving`),u.style.left=`2px`,u.style.width=`calc(100% - 4px)`);let r=l(t.clientX);r!==h&&a[r]&&N(n,e,r)&&(h=r,a[r].appendChild(u)),c(h);let i=(t.clientY-b)/B*60;g=J(q(f+i),H,U-m),_=g+m,u.style.top=`${Q(g)}px`,x&&(x.textContent=we(g,_,e.is_study))},C=()=>{window.removeEventListener(`pointermove`,S),window.removeEventListener(`pointerup`,T),window.removeEventListener(`pointercancel`,w),u.classList.remove(`is-interacting`),document.body.classList.remove(`tt-moving`),s()},w=()=>{C(),$(t,n,r)},T=()=>{C(),v&&(d=!0,setTimeout(()=>{d=!1},50)),v?(n.selectedId=e.id,h===o&&g===f&&_===p?$(t,n,r):n.run(()=>L(n,e,{day_of_week:h,start_minutes:g,end_minutes:_}))):(n.selectedId=e.id,n.error=``,$(t,n,r))};window.addEventListener(`pointermove`,S),window.addEventListener(`pointerup`,T),window.addEventListener(`pointercancel`,w);return}let f=i.target.closest(`.scol[data-day]`);if(f&&i.pointerType===`mouse`){i.preventDefault();let t=Number(f.dataset.day),a=f.getBoundingClientRect(),o=J(q(Z(i.clientY-a.top)),H,1365),l=o,u=J(o+60,o+V,U),p=!1,m=document.createElement(`div`),h=n.subjects.find(e=>e.id===n.draft.subject_id),g=Y(h?.color||n.draft.color),_=n.draft.title.trim()||h?.name||(n.draft.is_study?`Studio`:`Nuovo blocco`);m.className=`bl tt-draft`,m.style.background=g,m.style.color=Ce(g),m.innerHTML=`<div class="bl-content"><span class="bl-title">${e(_)}</span><small class="bl-time"></small></div>`;let v=()=>{let e=Q(l),t=Math.max(18,Q(u)-e-1);m.style.top=`${e}px`,m.style.height=`${t}px`,m.querySelector(`.bl-time`).textContent=`${K(l)}–${K(u)}`},y=i.clientY,b=e=>{if(!p&&Math.abs(e.clientY-y)>=8&&(p=!0,f.appendChild(m),c(t)),!p)return;let n=J(q(Z(e.clientY-a.top)),H,U);n>=o?(l=o,u=J(Math.max(o+V,n),435,U)):(l=J(n,H,o-V),u=o),v()},x=()=>{window.removeEventListener(`pointermove`,b),window.removeEventListener(`pointerup`,C),window.removeEventListener(`pointercancel`,S),m.remove(),s()},S=()=>x(),C=()=>{x(),d=!0,setTimeout(()=>{d=!1},50),r({day_of_week:t,start_minutes:l,end_minutes:u})};window.addEventListener(`pointermove`,b),window.addEventListener(`pointerup`,C),window.addEventListener(`pointercancel`,S)}}),i.addEventListener(`click`,e=>{if(d||e.target.closest(`[data-block]`))return;let t=e.target.closest(`.scol[data-day]`);if(!t||t.classList.contains(`is-locked`))return;let n=Number(t.dataset.day),i=t.getBoundingClientRect(),a=J(q(Z(e.clientY-i.top)),H,1365);r({day_of_week:n,start_minutes:a,end_minutes:J(a+60,a+V,U)})})}function Fe(e,t,n,r){let i=e.querySelector(`#tt-panel`);if(!i)return;let a=!!n,o=i=>{a?t.run(()=>L(t,n,i)):(Object.assign(t.draft,i),$(e,t,r))},s=e=>{let t=w(e);return t===null?{title:e}:{title:e,is_study:t}},c=()=>i.querySelectorAll(`[data-pick-study]`).forEach(e=>{let n=!!e.dataset.pickStudy===t.draft.is_study;e.classList.toggle(`active`,n),e.setAttribute(`aria-pressed`,String(n))}),l=i.querySelector(`[data-field="title"]`);l&&(l.addEventListener(`input`,r=>{if(!a){t.draft.title=r.target.value;return}let i=r.target.value.trim()||`Senza nome`,o=e.querySelector(`[data-block="${n.id}"] .bl-title`);o&&(o.textContent=i)}),l.addEventListener(`change`,e=>{let r=e.target.value.trim();a?(r||`Senza nome`)!==n.title&&o(s(r||`Senza nome`)):(Object.assign(t.draft,s(r)),c())}),l.addEventListener(`keydown`,e=>{e.key===`Enter`&&(e.preventDefault(),l.blur(),a||r())})),i.querySelector(`[data-field="color"]`)?.addEventListener(`change`,e=>{o({color:e.target.value})}),i.querySelectorAll(`[data-pick-color]`).forEach(e=>e.addEventListener(`click`,()=>{o({color:e.dataset.pickColor})})),i.querySelectorAll(`[data-pick-subject]`).forEach(e=>e.addEventListener(`click`,()=>{let r=e.dataset.pickSubject||null,i=a?n:t.draft,s=t.subjects.find(e=>e.id===i.subject_id),c=t.subjects.find(e=>e.id===r),l={subject_id:r};if(c){l.color=Y(c.color);let e=(i.title||``).trim();(!e||e===`Nuovo`||e===`Nuovo blocco`||e===`Senza nome`||s&&e===s.name)&&(l.title=c.name)}else!a&&s&&i.title===s.name&&(l.title=``);o(l)})),i.querySelectorAll(`[data-pick-day]`).forEach(e=>e.addEventListener(`click`,()=>{let r=Number(e.dataset.pickDay);if(a){r!==n.day_of_week&&o({day_of_week:r});return}let{days:i}=t.draft;o({days:i.includes(r)?i.filter(e=>e!==r):[...i,r].sort()})})),i.querySelectorAll(`[data-pick-dur]`).forEach(e=>e.addEventListener(`click`,()=>{let r=Number(e.dataset.pickDur),i=(a?n:t.draft).start_minutes,s=i+r;s>U&&(s=U,i=Math.max(H,s-r)),o({start_minutes:i,end_minutes:s})})),i.querySelectorAll(`[data-pick-study]`).forEach(e=>e.addEventListener(`click`,()=>{o({is_study:!!e.dataset.pickStudy})})),i.querySelector(`[data-field="start_minutes"]`)?.addEventListener(`blur`,e=>{let r=a?n:t.draft;if(!e.target.value||G(e.target.value)===r.start_minutes)return;let i=J(G(e.target.value),0,1425),s=r.end_minutes;s<=i&&(s=Math.min(1440,i+60)),s<=i||o({start_minutes:i,end_minutes:s})}),i.querySelector(`[data-field="end_minutes"]`)?.addEventListener(`blur`,e=>{let r=a?n:t.draft;if(!e.target.value||G(e.target.value)===r.end_minutes)return;let i=J(G(e.target.value),V,1440),s=r.start_minutes;i<=s&&(s=Math.max(0,i-60)),i<=s||o({start_minutes:s,end_minutes:i})}),i.querySelector(`#tt-create-submit`)?.addEventListener(`click`,()=>{r({},!1)}),i.querySelector(`[data-action="duplicate"]`)?.addEventListener(`click`,()=>{if(!n)return;let e=n.end_minutes-n.start_minutes,i=n.day_of_week,a=n.end_minutes,o=a+e;o>U&&(N(t,n,(i+1)%7)&&(i=(i+1)%7),a=n.start_minutes,o=n.end_minutes),r({day_of_week:i,start_minutes:a,end_minutes:o,title:n.title,color:n.color,subject_id:n.subject_id,is_study:n.is_study},!1)}),i.querySelector(`[data-action="delete"]`)?.addEventListener(`click`,()=>{t.run(()=>oe(t,n))}),i.querySelector(`[data-action="close"]`)?.addEventListener(`click`,()=>{t.selectedId=null,$(e,t,r)})}export{Oe as renderTimetable};