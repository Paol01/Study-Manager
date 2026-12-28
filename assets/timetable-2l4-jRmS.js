import{Bn as e,Ct as t,D as n,Dt as r,E as i,Et as a,Fn as o,G as s,In as c,J as l,Jt as u,O as d,Pn as f,T as p,Tt as m,U as h,W as g,Y as _,it as v,qt as y,st as b,ut as x,wn as S}from"./index-D9mVFlrp.js";import{n as C}from"./scene-CnOH7x2a.js";import{i as w}from"./exams-CWB_9jCF.js";import{a as T,c as E,i as D,l as ee,n as O,o as k,r as te,s as ne,t as A}from"./format-BCWRWQSE.js";import{t as j}from"./confirm-BEri0ciD.js";var M=(e,t)=>f(e.monday,t),re=e=>e.schedule.weekIdOn(e.monday);function N(e,t){return e.schedule.customDay(M(e,t))}function P(e,t){return e.scope===`day`||!!(N(e,t)||re(e))}function F(e,t,n){return e.scope===`day`||!!N(e,n)==!!t.day_id}function I(e,t){let n=N(e,t);return n?{week_id:null,day_id:n.id}:{week_id:re(e),day_id:null}}var ie=({subject_id:e,day_of_week:t,start_minutes:n,end_minutes:r,title:i,color:a,is_study:o})=>({subject_id:e,day_of_week:t,start_minutes:n,end_minutes:r,title:i,color:a,is_study:o});function ae(e){e.schedule=te(e)}async function L(e,t){if(N(e,t))return;let n=M(e,t),r=e.schedule.blocksOn(n),a=await i(n);try{let t=r.map(()=>crypto.randomUUID()),i=await p(e.semesterId,r.map((e,n)=>({...ie(e),id:t[n],day_id:a.id})));r.forEach((r,a)=>e.copies.set(`${n} ${r.id}`,i.find(e=>e.id===t[a]))),e.days.push(a),e.blocks.push(...i),ae(e)}catch(e){throw await g(a.id).catch(()=>{}),e}}async function oe(e,t){if(e.scope!==`day`||t.day_id)return t;let n=`${M(e,t.day_of_week)} ${t.id}`;return await L(e,t.day_of_week),e.copies.get(n)}async function se(e,t,n){let r=await oe(e,t);e.selectedId=r.id;let i=n.day_of_week!==void 0&&n.day_of_week!==r.day_of_week;i&&e.scope===`day`&&await L(e,n.day_of_week);let a=i?{...n,...I(e,n.day_of_week)}:n;Object.assign(r,await y(r.id,a))}async function ce(e,t,n){if(e.scope===`day`)for(let n of t)await L(e,n);let r=await p(e.semesterId,t.map(t=>({...n,day_of_week:t,...I(e,t)})));return e.blocks.push(...r),r}async function le(e,t){let n=await oe(e,t);await h([n.id]),e.blocks=e.blocks.filter(e=>e.id!==n.id),e.selectedId=null}async function ue(e,t,n){let r=e.schedule.blocksOn(M(e,t)).map(ie);for(let t of n){e.scope===`day`&&await L(e,t);let n=e.schedule.blocksOn(M(e,t)).map(e=>e.id),i=await p(e.semesterId,r.map(n=>({...n,day_of_week:t,...I(e,t)})));e.blocks.push(...i),await h(n),e.blocks=e.blocks.filter(e=>!n.includes(e.id)),ae(e)}}async function de(e,t){let n=N(e,t);await g(n.id),e.days=e.days.filter(e=>e.id!==n.id),e.blocks=e.blocks.filter(e=>e.day_id!==n.id)}function fe(t,n){return t.weeks.map(t=>`<option value="${t.id}" ${t.id===n?`selected`:``}>${e(t.name)}</option>`).join(``)}var R=e=>e.weeks.find(t=>t.id===e.schedule.weekIdOn(e.monday))||null;async function z(e,t,n){await d(t,n),e.plan=await a()}function pe(t){let n=R(t),r=(e,n)=>`<button type="button" class="ghost tt-pill${t.scope===e?` active`:``}" data-scope="${e}" aria-pressed="${t.scope===e}">${n}</button>`;return`
    <section class="card tt-weekbar">
      <div class="tt-weekbar-row">
        <button type="button" class="ghost" data-go="-7" aria-label="Settimana precedente">‹</button>
        <h2>${O(t.monday)}</h2>
        <button type="button" class="ghost" data-go="7" aria-label="Settimana successiva">›</button>
        ${t.monday===k(o())?``:`<button type="button" class="ghost day-mini-btn" data-go="0">Oggi</button>`}
        <label class="tt-model">Modello
          <select data-model data-saves aria-label="Modello di questa settimana">
            <option value="">Nessuno</option>
            ${fe(t,n?.id)}
            <option value="new">+ Nuovo modello…</option>
          </select>
        </label>
        ${n?`<form class="tt-until" id="tt-until">
                 <label>Ripeti fino al <input type="date" name="until" min="${t.monday}" value="${t.until>t.monday?t.until:f(t.monday,6)}" required /></label>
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
    </section>`}function me(e){let t=e.schedule.weekIdOn(e.monday);return e.blocks.filter(n=>{let r=N(e,n.day_of_week),i=n.day_id?r?.id===n.day_id:t&&n.week_id===t,a=D(n.title);return i&&!n.subject_id&&a!==null&&a!==n.is_study})}function he(t){let n=me(t);return n.length?`
    <div class="tt-notice" role="status">
      <p><strong>Controlla il tipo:</strong> ${n.map(t=>`${S[t.day_of_week]} ${e(t.title)} ${t.is_study?`conta come studio`:`non conta come studio`}`).join(` · `)}</p>
      <button type="button" data-fix-kind data-saves>Correggi</button>
    </div>`:``}function ge(t){let n=S.map((e,t)=>({d:e,i:t})).filter(({i:e})=>P(t,e)),r=R(t),i=n.some(({i:e})=>e===t.copyFrom)?t.copyFrom:n[0]?.i??0;return`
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
           </details>`:``}`}function _e(e,t,{redraw:r,run:i}){let a=R(t),c=(t,n,r)=>e.querySelectorAll(t).forEach(e=>e.addEventListener(n,t=>r(t,e)));c(`[data-go]`,`click`,(e,n)=>{let i=Number(n.dataset.go);t.monday=i?f(t.monday,i):k(o()),t.selectedId=null,t.newModel=!1,t.error=``,r()}),c(`[data-scope]`,`click`,(e,n)=>{t.scope=n.dataset.scope,r()}),c(`[data-model]`,`change`,(n,a)=>{a.value===`new`?(t.newModel=!0,r(),e.querySelector(`#tt-week-form [name="name"]`)?.focus()):(t.selectedId=null,i(()=>z(t,[t.monday],a.value||null)))}),c(`[data-new-cancel]`,`click`,()=>{t.newModel=!1,r()}),c(`#tt-week-form`,`submit`,(e,r)=>{e.preventDefault();let a=r.name.value.trim();if(!a)return;let o=t.blocks.filter(e=>r.from.value&&e.week_id===r.from.value);i(async()=>{let e=Math.max(-1,...t.weeks.map(e=>e.position))+1,r=await n({name:a,position:e});t.weeks.push(r),t.newModel=!1,t.scope=`all`,t.selectedId=null,t.blocks.push(...await p(t.semesterId,o.map(e=>({...ie(e),week_id:r.id})))),await z(t,[t.monday],r.id)})}),c(`#tt-until`,`submit`,async(e,n)=>{e.preventDefault();let r=n.until.value,o=ne(t.monday,r),s=o.filter(e=>{let n=t.schedule.weekIdOn(e);return n&&n!==a.id}).length;(!s||await j(`${s===1?`Una settimana usa`:`${s} settimane usano`} un altro modello. Vuoi sostituirlo con «${a.name}»?`,{ok:`Sostituisci`}))&&(t.until=r,i(async()=>{await z(t,o,a.id),t.message=`«${a.name}» vale ora per ${o.length===1?`questa settimana`:`${o.length} settimane, da ${O(o[0])} a ${O(o.at(-1))}`}.`}))}),c(`[data-fix-kind]`,`click`,()=>i(async()=>{for(let e of me(t))Object.assign(e,await y(e.id,{is_study:D(e.title)}))})),c(`[data-attach-day]`,`click`,async(e,n)=>{let r=Number(n.dataset.attachDay);await j(`Annullare le modifiche di ${S[r]} e tornare al modello?`,{ok:`Torna al modello`})&&(t.selectedId=null,i(()=>de(t,r)))}),c(`.tt-tools`,`toggle`,(e,n)=>{n.open?t.openTool=n.dataset.tool:t.openTool===n.dataset.tool&&(t.openTool=null)}),c(`#tt-copy-day`,`submit`,async(e,n)=>{e.preventDefault();let r=Number(n.from.value),a=[...n.querySelectorAll(`[name="to"]:checked`)].map(e=>Number(e.value)).filter(e=>e!==r);if(!a.length)return;let o=a.map(e=>S[e]).join(`, `);await j(`Sostituire i blocchi di ${o} con quelli di ${S[r]}?`,{ok:`Copia`})&&(t.copyFrom=r,t.selectedId=null,i(()=>ue(t,r,a)))}),c(`#tt-rename`,`submit`,(e,t)=>{e.preventDefault();let n=t.name.value.trim();n&&i(async()=>Object.assign(a,await u(a.id,{name:n})))}),c(`[data-model-delete]`,`click`,async()=>{let e=t.plan.filter(e=>e.week_id===a.id).length;await j(`Eliminare il modello «${a.name}» con tutti i suoi blocchi? ${e===1?`La settimana che lo usa resterà vuota`:`Le ${e} settimane che lo usano resteranno vuote`}.`)&&i(async()=>{await s(a.id),t.weeks=t.weeks.filter(e=>e.id!==a.id),t.blocks=t.blocks.filter(e=>e.week_id!==a.id),t.plan=t.plan.filter(e=>e.week_id!==a.id),t.selectedId=null})})}function ve(e,t,n){let{schedule:r}=e,i=o(),a=0,s=S.map((o,s)=>{let c=f(t,s),l=T(e.periods,c),u=l?0:r.studyMinutesOn(c),d=r.customDay(c),p=r.blocksOn(c).filter(e=>!e.is_study).length;a+=u;let m=[`tt-month-day`];return c===i&&m.push(`today`),c.slice(0,7)!==n&&m.push(`is-out`),d&&m.push(`is-custom`),`<span class="${m.join(` `)}" title="${o} ${Number(c.slice(8))}${l?`, vacanza`:``}${d?`, diverso dal modello`:``}${p?`, ${p} ${p===1?`impegno`:`impegni`}`:``}">
      <small>${Number(c.slice(8))}</small>
      <b>${l?`vac.`:u?A(u):`–`}</b>
    </span>`}).join(``),c=r.weekIdOn(t),l=O(t);return`
    <div class="tt-month-row">
      <div class="tt-month-week">
        <strong>${l}</strong>
        <select data-assign="${t}" data-saves aria-label="Modello per ${l}">
          <option value="">Nessun modello</option>
          ${fe(e,c)}
        </select>
      </div>
      <button type="button" class="ghost tt-month-days" data-open-week="${t}" aria-label="Apri la settimana ${l}">${s}</button>
      <span class="tt-month-total"><strong>${A(a)}</strong> <small class="muted">di studio</small></span>
    </div>`}function ye(e){let[t,n]=e.month.split(`-`).map(Number),r=E(t,n-1);return`
    <section class="card tt-month">
      <div class="tt-month-nav">
        <button type="button" class="ghost" data-month="-1" aria-label="Mese precedente">‹</button>
        <h2>${c[n-1]} ${t}</h2>
        <button type="button" class="ghost" data-month="1" aria-label="Mese successivo">›</button>
      </div>
      <p class="muted tt-month-hint">Ogni giorno mostra le ore di studio. Tocca una settimana per aprirla e modificarla.</p>
      <div class="tt-month-row tt-month-head" aria-hidden="true">
        <span></span>
        <div class="tt-month-days">${S.map(e=>`<span>${e}</span>`).join(``)}</div>
        <span></span>
      </div>
      ${r.map(t=>ve(e,t,e.month)).join(``)}
    </section>`}function be(e,t,{redraw:n,run:r}){e.querySelectorAll(`[data-month]`).forEach(e=>e.addEventListener(`click`,()=>{let[r,i]=t.month.split(`-`).map(Number),a=new Date(r,i-1+Number(e.dataset.month),1,12);t.month=`${a.getFullYear()}-${String(a.getMonth()+1).padStart(2,`0`)}`,n()})),e.querySelectorAll(`[data-assign]`).forEach(e=>e.addEventListener(`change`,()=>r(()=>z(t,[e.dataset.assign],e.value||null)))),e.querySelectorAll(`[data-open-week]`).forEach(e=>e.addEventListener(`click`,()=>{t.tab=`week`,t.monday=e.dataset.openWeek,t.selectedId=null,t.error=``,n()}))}var xe=7,B=48,Se=15,V=15,H=420,U=1380,W=[`Lun`,`Mar`,`Mer`,`Gio`,`Ven`,`Sab`,`Dom`],Ce=[{study:!0,label:`Studio`},{study:!1,label:`Lezione o impegno`}],we=[{mins:30,label:`30m`},{mins:60,label:`1h`},{mins:90,label:`1h30`},{mins:120,label:`2h`},{mins:180,label:`3h`}],Te=[`#4a78d0`,`#e0a0dc`,`#f4c6aa`,`#7fd6a0`,`#f2d35c`,`#ff7b7b`,`#5fd0d0`,`#a98bff`];function G(e){let[t,n]=e.split(`:`).map(Number);return t*60+n}function K(e){let t=Math.max(0,Math.min(1440,Math.round(e)));return`${String(Math.floor(t/60)).padStart(2,`0`)}:${String(t%60).padStart(2,`0`)}`}function q(e){return Math.round(e/Se)*Se}function J(e,t,n){return Math.max(t,Math.min(n,e))}function Y(e){return/^#[0-9a-fA-F]{6}$/.test(e||``)?e.toLowerCase():`#4a78d0`}function Ee(e){if(!/^#[0-9a-fA-F]{6}$/.test(e||``))return`#ffffff`;let t=parseInt(e.slice(1,3),16),n=parseInt(e.slice(3,5),16),r=parseInt(e.slice(5,7),16);return(t*299+n*587+r*114)/1e3>150?`#101a3a`:`#ffffff`}function X(){return(new Date().getDay()+6)%7}function De(e){return H+e/B*60}function Z(e){return(e-H)/60*B}function Oe(e,t,n){return`${K(e)}–${K(t)}${n?` · studio`:``}`}function Q(e){return W.flatMap((t,n)=>e.schedule.blocksOn(M(e,n)))}function ke(e){return e.monday===k(o())?X():-1}function Ae(e){let t=e.map(e=>({block:e,a:Math.max(e.start_minutes,H),end:Math.min(e.end_minutes,U)})).filter(e=>e.end>e.a).sort((e,t)=>e.a-t.a||t.end-e.end),n=new Map,r=[],i=-1,a=()=>{if(!r.length)return;let e=[];for(let t of r){let n=e.findIndex(e=>e<=t.a);n===-1?(n=e.length,e.push(t.end)):e[n]=t.end,t.col=n}let t=e.length;for(let e of r)n.set(String(e.block.id),{col:e.col,totalCols:t});r=[],i=-1};for(let e of t)r.length&&e.a>=i&&a(),r.push(e),i=Math.max(i,e.end);return a(),n}async function je(e){e.innerHTML=`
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
  `;let n=e.querySelector(`#tt-status`),i=e.querySelector(`#tt-body`),s=e.querySelector(`#tt-add-quick`);try{let e=await l();if(!e){n.textContent=`Prima crea l’anno accademico dalla Home.`;return}let c=await _(e.id);n.textContent=`${c.name} · Anno accademico ${e.label}`;let[u,d,f,p,h,g,y]=await Promise.all([t(c.id),v(),r(),a(),m(),x(),b()]);if(!i.isConnected)return;let S={semesterId:c.id,subjects:u,blocks:d,weeks:f,plan:p,days:h,periods:y,schedule:null,tab:`week`,monday:k(o()),scope:`all`,until:[...w(g,o()).values()].sort().at(-1)||``,newModel:!1,openTool:null,message:``,month:o().slice(0,7),queue:Promise.resolve(),copies:new Map,selectedId:null,draft:{title:``,subject_id:null,color:`#4a78d0`,days:[X()],start_minutes:540,end_minutes:600,is_study:!0},focusTitleOnDraw:!1,error:``},C=(e={},t=!0)=>{let n=e.day_of_week==null?S.draft.days:[e.day_of_week];if(!n.length||n.some(e=>!P(S,e))){S.error=n.length?`Prima scegli un modello per questa settimana.`:`Scegli almeno un giorno.`,$(i,S,C);return}let r=e.is_study??S.draft.is_study,a=J(e.start_minutes??S.draft.start_minutes,0,1425),o=J(e.end_minutes??S.draft.end_minutes,a+V,1440),s=e.subject_id===void 0?S.draft.subject_id:e.subject_id,c=S.subjects.find(e=>e.id===s),l=(e.title??S.draft.title??``).trim();return S.run(async()=>{let i=await ce(S,n,{start_minutes:a,end_minutes:o,title:l||c?.name||(r?`Studio`:`Impegno`),color:Y(e.color??(c?.color||S.draft.color)),subject_id:s,is_study:r});S.draft.title=``,S.selectedId=i.length===1?i[0].id:null,S.focusTitleOnDraw=t&&i.length===1&&!l&&!c})};s.onclick=()=>C({},!0),$(i,S,C);let T=()=>{i.isConnected?!document.hidden&&!i.contains(document.activeElement)&&$(i,S,C):document.removeEventListener(`visibilitychange`,T)};document.addEventListener(`visibilitychange`,T);let E=e=>{if(!i.isConnected)window.removeEventListener(`keydown`,E);else if(e.key===`Escape`&&S.selectedId!=null)S.selectedId=null,$(i,S,C);else if((e.key===`Delete`||e.key===`Backspace`)&&S.selectedId!=null&&![`INPUT`,`TEXTAREA`,`SELECT`].includes(document.activeElement?.tagName)){let t=S.blocks.find(e=>String(e.id)===String(S.selectedId));if(!t||S.tab!==`week`)return;e.preventDefault(),S.run(()=>le(S,t))}};window.addEventListener(`keydown`,E)}catch(e){n.textContent=`Errore: `+e.message}}function Me(e,t){if(T(e.periods,M(e,t)))return`vacanza`;let n=e.schedule.studyMinutesOn(M(e,t));return n?`${A(n)}<i> studio</i>`:`–`}function Ne(t){let n=new Date,r=ke(t),i=n.getHours()*60+n.getMinutes(),a=Array.from({length:17},(e,t)=>{let n=xe+t;return`<span style="top:${t*B}px">${String(n).padStart(2,`0`)}</span>`}).join(``),o=t.mobileDay??X(),s=W.map((e,n)=>`<div class="${n===r?`today`:``}${n===o?` is-focus`:``}" data-day-head="${n}" role="button" tabindex="0" aria-pressed="${n===o}">
        ${e} ${Number(M(t,n).slice(8))}
        <small>${Me(t,n)}</small>
        ${N(t,n)?`<button type="button" class="tt-day-only" data-attach-day="${n}" data-saves title="Questo giorno è diverso dal modello. Tocca per tornare al modello">diverso ↺</button>`:``}
      </div>`).join(``),c=Q(t);return`
    <div class="tt-grid-wrap" id="tt-grid-wrap" data-focus-day="${o}">
      <div class="sh">
        <div></div>
        ${s}
      </div>
      <div class="sb">
        <div class="sl" style="height:768px">${a}</div>
        ${W.map((n,a)=>{let o=!P(t,a),s=c.filter(e=>e.day_of_week===a),l=Ae(s),u=s.map(n=>{let r=Math.max(n.start_minutes,H),i=Math.min(n.end_minutes,U);if(i<=r)return``;let a=Z(r),s=Math.max(18,Z(i)-a-1),c=Y(n.color),u=Ee(c),d=l.get(String(n.id))||{col:0,totalCols:1},f=d.col/d.totalCols*100,p=100/d.totalCols,m=!o&&t.selectedId!=null&&String(n.id)===String(t.selectedId);return`
          <div
            class="bl${n.is_study?``:` is-other`}${m?` sel`:``}${s<30?` is-compact`:``}"
            data-block="${n.id}"
            ${o?``:`tabindex="0" role="button"`}
            aria-label="${e(n.title)} ${K(n.start_minutes)}-${K(n.end_minutes)}"
            style="top:${a}px;height:${s}px;left:calc(${f}% + 2px);width:calc(${p}% - 4px);--block:${c};background:${c};color:${u}"
          >
            <div class="bl-handle top" data-resize="top" title="Trascina per cambiare l'ora di inizio"></div>
            <div class="bl-content">
              <span class="bl-title">${e(n.title)}</span>
              <small class="bl-time">${Oe(n.start_minutes,n.end_minutes,n.is_study)}</small>
            </div>
            <div class="bl-handle bottom" data-resize="bottom" title="Trascina per allungare o accorciare"></div>
          </div>
        `}).join(``),d=a===r&&i>=H&&i<U?`<div class="nowl" style="top:${Z(i)}px"></div>`:``;return`<div class="scol${a===r?` today`:``}${o?` is-locked`:``}" data-day="${a}" style="height:768px">${u}${d}</div>`}).join(``)}
      </div>
    </div>
  `}function Pe(t,n){let r=!!t,i=t||n.draft,a=Y(i.color),o=Math.max(V,i.end_minutes-i.start_minutes),s=[...new Set([...Te,...n.subjects.map(e=>Y(e.color)).filter(Boolean)])].slice(0,10),c=`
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
            ${(r?F(n,t,i):P(n,i))?``:`disabled`}
          >${e}</button>
        `).join(``)}
    </div>
  `,d=`
    <div class="tt-dur-pills">
      ${we.map(e=>`
          <button
            type="button"
            class="ghost tt-pill${o===e.mins?` active`:``}"
            data-pick-dur="${e.mins}"
          >${e.label}</button>
        `).join(``)}
    </div>
  `,f=`
    <div class="tt-kind-pills" role="group" aria-label="Tipo di blocco">
      ${Ce.map(e=>`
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
  `}function Fe(e,t){let n=e.closest(`.tt-page`),r=n?.querySelector(`#tt-stats`);if(!r)return;let i=t.tab===`week`;if(r.hidden=!i,n.querySelector(`#tt-add-quick`).hidden=!i||!W.some((e,n)=>P(t,n)),!i)return;let a=Q(t),o=a.filter(e=>!e.is_study).reduce((e,t)=>e+t.end_minutes-t.start_minutes,0),s=a.filter(e=>e.is_study&&!T(t.periods,M(t,e.day_of_week))),c=new Set(s.map(e=>e.day_of_week)).size;r.innerHTML=`
    <span><strong>${A(ee(s))}</strong> di studio</span>
    <span><strong>${A(o)}</strong> di lezioni e impegni</span>
    <span><strong>${7-c}</strong> ${7-c==1?`giorno`:`giorni`} senza studio</span>
  `}function Ie(t){let n=Q(t).filter(e=>e.end_minutes<=H||e.start_minutes>=U);return n.length?`<p class="tt-hidden-blocks"><span class="muted">Fuori dalla griglia:</span> ${n.map(n=>{let r=`${W[n.day_of_week]} ${K(n.start_minutes)}–${K(n.end_minutes)} ${e(n.title)}`;return P(t,n.day_of_week)?`<button type="button" class="ghost tt-pill" data-select-block="${n.id}">${r}</button>`:`<span>${r}</span>`}).join(` `)}</p>`:``}function $(t,n,r){n.schedule=te(n),Fe(t,n),C(`orario`,n);let i=()=>$(t,n,r),a=e=>(t.querySelectorAll(`[data-saves]`).forEach(e=>e.disabled=!0),n.queue=n.queue.then(async()=>{n.error=``,n.message=``;try{await e()}catch(e){n.error=`Errore: `+e.message}t.isConnected&&$(t,n,r)}),n.queue);n.run=a;let o=`
    ${n.error?`<p class="muted tt-err" role="alert">${e(n.error)}</p>`:``}
    ${n.message?`<p class="tt-msg" role="status">${e(n.message)}</p>`:``}
    <div class="tt-tabs" role="group" aria-label="Vista dell'orario">
      <button type="button" class="ghost tt-tab${n.tab===`week`?` active`:``}" data-tab="week" aria-pressed="${n.tab===`week`}">Settimana</button>
      <button type="button" class="ghost tt-tab${n.tab===`month`?` active`:``}" data-tab="month" aria-pressed="${n.tab===`month`}">Mese</button>
    </div>`,s=()=>t.querySelectorAll(`[data-tab]`).forEach(e=>e.addEventListener(`click`,()=>{n.tab=e.dataset.tab,n.selectedId=null,n.error=``,n.message=``,n.tab===`month`&&(n.month=M(n,3).slice(0,7)),i()}));if(n.tab===`month`){n.selectedId=null,t.innerHTML=o+ye(n),s(),be(t,n,{redraw:i,run:a});return}let c=n.selectedId==null?null:n.blocks.find(e=>String(e.id)===String(n.selectedId))||null;c&&(n.mobileDay=c.day_of_week);let l=W.map((e,t)=>t).filter(e=>P(n,e));if(n.draft.days=n.draft.days.filter(e=>l.includes(e)),t.innerHTML=`
    ${o}
    ${pe(n)}
    ${he(n)}
    <div class="tt-layout">
      <section class="card tt-grid-card">
        <div class="tt-grid-hint">
          <span><span class="tt-hint-phone">Tocca un giorno per vederlo · </span>${l.length?`Trascina sul vuoto per creare · Trascina un blocco per spostarlo · Tocca un blocco per modificarlo`:`Scegli un modello per iniziare`}</span>
          <span class="tt-legend"><i></i> studio <i class="is-other"></i> lezioni e impegni</span>
        </div>
        ${Ie(n)}
        ${Ne(n)}
      </section>
      <aside class="tt-sidebar">
        ${l.length?Pe(c,n):``}
        ${c?``:ge(n)}
      </aside>
    </div>
  `,s(),_e(t,n,{redraw:i,run:a}),t.querySelectorAll(`[data-select-block]`).forEach(e=>e.addEventListener(`click`,()=>{n.selectedId=e.dataset.selectBlock,i()})),n.focusTitleOnDraw){n.focusTitleOnDraw=!1;let e=t.querySelector(`#tt-title-input`);e&&(e.focus(),e.select())}Le(t,n,r),Re(t,n,c,r)}function Le(t,n,r){let i=t.querySelector(`#tt-grid-wrap`);if(!i)return;let a=[...i.querySelectorAll(`.scol[data-day]`)],o=[...i.querySelectorAll(`[data-day-head]`)],s=()=>{a.forEach(e=>e.classList.remove(`drop-target`)),o.forEach(e=>e.classList.remove(`drop-target`))},c=e=>{s(),a[e]?.classList.add(`drop-target`),o[e]?.classList.add(`drop-target`)},l=e=>{let t=a.map((e,t)=>({i:t,r:e.getBoundingClientRect()})).filter(e=>e.r.width>0);for(let{i:n,r}of t)if(e>=r.left&&e<=r.right)return n;return t.length?e<t[0].r.left?t[0].i:t[t.length-1].i:0},u=e=>{n.mobileDay=e,i.dataset.focusDay=String(e),o.forEach((t,n)=>{t.classList.toggle(`is-focus`,n===e),t.setAttribute(`aria-pressed`,String(n===e))})};o.forEach((e,t)=>{e.addEventListener(`click`,()=>u(t)),e.addEventListener(`keydown`,n=>{n.target===e&&(n.key===`Enter`||n.key===` `)&&(n.preventDefault(),u(t))})}),i.querySelectorAll(`[data-block]`).forEach(e=>{e.addEventListener(`keydown`,i=>{(i.key===`Enter`||i.key===` `)&&(i.preventDefault(),n.selectedId=e.dataset.block,n.error=``,$(t,n,r))})});let d=!1;i.addEventListener(`pointerdown`,i=>{if(i.button!==0&&i.pointerType===`mouse`)return;let o=i.target.closest(`[data-resize]`),u=i.target.closest(`[data-block]`);if(i.target.closest(`.scol.is-locked`))return;if(o&&u){let e=n.blocks.find(e=>String(e.id)===String(u.dataset.block));if(!e)return;i.preventDefault(),i.stopPropagation();let a=o.dataset.resize,s=e.start_minutes,c=e.end_minutes,l=s,f=c,p=i.clientY,m=u.querySelector(`.bl-time`);u.classList.add(`is-interacting`),document.body.classList.add(`tt-resizing`);let h=t=>{let n=(t.clientY-p)/B*60;a===`bottom`?f=J(q(c+n),s+V,U):l=J(q(s+n),H,c-V);let r=Z(l),i=Math.max(18,Z(f)-r-1);u.style.top=`${r}px`,u.style.height=`${i}px`,u.classList.toggle(`is-compact`,i<30),m&&(m.textContent=Oe(l,f,e.is_study))},g=()=>{window.removeEventListener(`pointermove`,h),window.removeEventListener(`pointerup`,v),window.removeEventListener(`pointercancel`,_),u.classList.remove(`is-interacting`),document.body.classList.remove(`tt-resizing`)},_=()=>{g(),$(t,n,r)},v=()=>{g(),d=!0,setTimeout(()=>{d=!1},50),l===s&&f===c?(n.selectedId=e.id,$(t,n,r)):n.run(()=>se(n,e,{start_minutes:l,end_minutes:f}))};window.addEventListener(`pointermove`,h),window.addEventListener(`pointerup`,v),window.addEventListener(`pointercancel`,_);return}if(u){let e=n.blocks.find(e=>String(e.id)===String(u.dataset.block));if(!e)return;i.preventDefault();let o=e.day_of_week,f=e.start_minutes,p=e.end_minutes,m=p-f,h=o,g=f,_=p,v=!1,y=i.clientX,b=i.clientY,x=u.querySelector(`.bl-time`),S=t=>{if(!v&&Math.hypot(t.clientX-y,t.clientY-b)<4)return;v||(v=!0,u.classList.add(`is-interacting`),document.body.classList.add(`tt-moving`),u.style.left=`2px`,u.style.width=`calc(100% - 4px)`);let r=l(t.clientX);r!==h&&a[r]&&F(n,e,r)&&(h=r,a[r].appendChild(u)),c(h);let i=(t.clientY-b)/B*60;g=J(q(f+i),H,U-m),_=g+m,u.style.top=`${Z(g)}px`,x&&(x.textContent=Oe(g,_,e.is_study))},C=()=>{window.removeEventListener(`pointermove`,S),window.removeEventListener(`pointerup`,T),window.removeEventListener(`pointercancel`,w),u.classList.remove(`is-interacting`),document.body.classList.remove(`tt-moving`),s()},w=()=>{C(),$(t,n,r)},T=()=>{C(),v&&(d=!0,setTimeout(()=>{d=!1},50)),v?(n.selectedId=e.id,h===o&&g===f&&_===p?$(t,n,r):n.run(()=>se(n,e,{day_of_week:h,start_minutes:g,end_minutes:_}))):(n.selectedId=e.id,n.error=``,$(t,n,r))};window.addEventListener(`pointermove`,S),window.addEventListener(`pointerup`,T),window.addEventListener(`pointercancel`,w);return}let f=i.target.closest(`.scol[data-day]`);if(f&&i.pointerType===`mouse`){i.preventDefault();let t=Number(f.dataset.day),a=f.getBoundingClientRect(),o=J(q(De(i.clientY-a.top)),H,1365),l=o,u=J(o+60,o+V,U),p=!1,m=document.createElement(`div`),h=n.subjects.find(e=>e.id===n.draft.subject_id),g=Y(h?.color||n.draft.color),_=n.draft.title.trim()||h?.name||(n.draft.is_study?`Studio`:`Nuovo blocco`);m.className=`bl tt-draft`,m.style.background=g,m.style.color=Ee(g),m.innerHTML=`<div class="bl-content"><span class="bl-title">${e(_)}</span><small class="bl-time"></small></div>`;let v=()=>{let e=Z(l),t=Math.max(18,Z(u)-e-1);m.style.top=`${e}px`,m.style.height=`${t}px`,m.querySelector(`.bl-time`).textContent=`${K(l)}–${K(u)}`},y=i.clientY,b=e=>{if(!p&&Math.abs(e.clientY-y)>=8&&(p=!0,f.appendChild(m),c(t)),!p)return;let n=J(q(De(e.clientY-a.top)),H,U);n>=o?(l=o,u=J(Math.max(o+V,n),435,U)):(l=J(n,H,o-V),u=o),v()},x=()=>{window.removeEventListener(`pointermove`,b),window.removeEventListener(`pointerup`,C),window.removeEventListener(`pointercancel`,S),m.remove(),s()},S=()=>x(),C=()=>{x(),d=!0,setTimeout(()=>{d=!1},50),r({day_of_week:t,start_minutes:l,end_minutes:u})};window.addEventListener(`pointermove`,b),window.addEventListener(`pointerup`,C),window.addEventListener(`pointercancel`,S)}}),i.addEventListener(`click`,e=>{if(d||e.target.closest(`[data-block]`))return;let t=e.target.closest(`.scol[data-day]`);if(!t||t.classList.contains(`is-locked`))return;let n=Number(t.dataset.day),i=t.getBoundingClientRect(),a=J(q(De(e.clientY-i.top)),H,1365);r({day_of_week:n,start_minutes:a,end_minutes:J(a+60,a+V,U)})})}function Re(e,t,n,r){let i=e.querySelector(`#tt-panel`);if(!i)return;let a=!!n,o=i=>{a?t.run(()=>se(t,n,i)):(Object.assign(t.draft,i),$(e,t,r))},s=e=>{let t=D(e);return t===null?{title:e}:{title:e,is_study:t}},c=()=>i.querySelectorAll(`[data-pick-study]`).forEach(e=>{let n=!!e.dataset.pickStudy===t.draft.is_study;e.classList.toggle(`active`,n),e.setAttribute(`aria-pressed`,String(n))}),l=i.querySelector(`[data-field="title"]`);l&&(l.addEventListener(`input`,r=>{if(!a){t.draft.title=r.target.value;return}let i=r.target.value.trim()||`Senza nome`,o=e.querySelector(`[data-block="${n.id}"] .bl-title`);o&&(o.textContent=i)}),l.addEventListener(`change`,e=>{let r=e.target.value.trim();a?(r||`Senza nome`)!==n.title&&o(s(r||`Senza nome`)):(Object.assign(t.draft,s(r)),c())}),l.addEventListener(`keydown`,e=>{e.key===`Enter`&&(e.preventDefault(),l.blur(),a||r())})),i.querySelector(`[data-field="color"]`)?.addEventListener(`change`,e=>{o({color:e.target.value})}),i.querySelectorAll(`[data-pick-color]`).forEach(e=>e.addEventListener(`click`,()=>{o({color:e.dataset.pickColor})})),i.querySelectorAll(`[data-pick-subject]`).forEach(e=>e.addEventListener(`click`,()=>{let r=e.dataset.pickSubject||null,i=a?n:t.draft,s=t.subjects.find(e=>e.id===i.subject_id),c=t.subjects.find(e=>e.id===r),l={subject_id:r};if(c){l.color=Y(c.color);let e=(i.title||``).trim();(!e||e===`Nuovo`||e===`Nuovo blocco`||e===`Senza nome`||s&&e===s.name)&&(l.title=c.name)}else!a&&s&&i.title===s.name&&(l.title=``);o(l)})),i.querySelectorAll(`[data-pick-day]`).forEach(e=>e.addEventListener(`click`,()=>{let r=Number(e.dataset.pickDay);if(a){r!==n.day_of_week&&o({day_of_week:r});return}let{days:i}=t.draft;o({days:i.includes(r)?i.filter(e=>e!==r):[...i,r].sort()})})),i.querySelectorAll(`[data-pick-dur]`).forEach(e=>e.addEventListener(`click`,()=>{let r=Number(e.dataset.pickDur),i=(a?n:t.draft).start_minutes,s=i+r;s>U&&(s=U,i=Math.max(H,s-r)),o({start_minutes:i,end_minutes:s})})),i.querySelectorAll(`[data-pick-study]`).forEach(e=>e.addEventListener(`click`,()=>{o({is_study:!!e.dataset.pickStudy})})),i.querySelector(`[data-field="start_minutes"]`)?.addEventListener(`blur`,e=>{let r=a?n:t.draft;if(!e.target.value||G(e.target.value)===r.start_minutes)return;let i=J(G(e.target.value),0,1425),s=r.end_minutes;s<=i&&(s=Math.min(1440,i+60)),s<=i||o({start_minutes:i,end_minutes:s})}),i.querySelector(`[data-field="end_minutes"]`)?.addEventListener(`blur`,e=>{let r=a?n:t.draft;if(!e.target.value||G(e.target.value)===r.end_minutes)return;let i=J(G(e.target.value),V,1440),s=r.start_minutes;i<=s&&(s=Math.max(0,i-60)),i<=s||o({start_minutes:s,end_minutes:i})}),i.querySelector(`#tt-create-submit`)?.addEventListener(`click`,()=>{r({},!1)}),i.querySelector(`[data-action="duplicate"]`)?.addEventListener(`click`,()=>{if(!n)return;let e=n.end_minutes-n.start_minutes,i=n.day_of_week,a=n.end_minutes,o=a+e;o>U&&(F(t,n,(i+1)%7)&&(i=(i+1)%7),a=n.start_minutes,o=n.end_minutes),r({day_of_week:i,start_minutes:a,end_minutes:o,title:n.title,color:n.color,subject_id:n.subject_id,is_study:n.is_study},!1)}),i.querySelector(`[data-action="delete"]`)?.addEventListener(`click`,()=>{t.run(()=>le(t,n))}),i.querySelector(`[data-action="close"]`)?.addEventListener(`click`,()=>{t.selectedId=null,$(e,t,r)})}export{je as renderTimetable};