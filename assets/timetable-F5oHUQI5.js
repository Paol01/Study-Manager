import{D as e,Dt as t,E as n,Et as r,G as i,Hn as a,J as o,Jt as s,O as c,Ot as l,T as u,U as d,Un as f,Vn as p,W as m,Y as h,Yt as g,it as _,jn as v,qn as y,st as b,ut as x,wt as S}from"./index-BlWhp9Rk.js";import{n as C}from"./scene-CnOH7x2a.js";import{i as w}from"./exams-9sqNkQ8G.js";import{a as T,i as E,n as D,o as ee,r as O,s as te,t as ne}from"./timetable-CGDZ0b2X.js";import{t as k}from"./confirm-DOs5ch40.js";import{n as A,t as j}from"./format-BcJEth0r.js";var M=(e,t)=>p(e.monday,t),re=e=>e.schedule.weekIdOn(e.monday);function N(e,t){return e.schedule.customDay(M(e,t))}function P(e,t){return e.scope===`day`||!!(N(e,t)||re(e))}function F(e,t,n){return e.scope===`day`||!!N(e,n)==!!t.day_id}function I(e,t){let n=N(e,t);return n?{week_id:null,day_id:n.id}:{week_id:re(e),day_id:null}}var L=({subject_id:e,day_of_week:t,start_minutes:n,end_minutes:r,title:i,color:a,is_study:o})=>({subject_id:e,day_of_week:t,start_minutes:n,end_minutes:r,title:i,color:a,is_study:o});function ie(e){e.schedule=ne(e)}async function R(e,t){if(N(e,t))return;let r=M(e,t),i=e.schedule.blocksOn(r),a=await n(r);try{let t=i.map(()=>crypto.randomUUID()),n=await u(e.semesterId,i.map((e,n)=>({...L(e),id:t[n],day_id:a.id})));i.forEach((i,a)=>e.copies.set(`${r} ${i.id}`,n.find(e=>e.id===t[a]))),e.days.push(a),e.blocks.push(...n),ie(e)}catch(e){throw await m(a.id).catch(()=>{}),e}}async function ae(e,t){if(e.scope!==`day`||t.day_id)return t;let n=`${M(e,t.day_of_week)} ${t.id}`;return await R(e,t.day_of_week),e.copies.get(n)}async function oe(e,t,n){let r=await ae(e,t);e.selectedId=r.id;let i=n.day_of_week!==void 0&&n.day_of_week!==r.day_of_week;i&&e.scope===`day`&&await R(e,n.day_of_week);let a=i?{...n,...I(e,n.day_of_week)}:n;Object.assign(r,await s(r.id,a))}async function se(e,t,n){if(e.scope===`day`)for(let n of t)await R(e,n);let r=await u(e.semesterId,t.map(t=>({...n,day_of_week:t,...I(e,t)})));return e.blocks.push(...r),r}async function ce(e,t){let n=await ae(e,t);await d([n.id]),e.blocks=e.blocks.filter(e=>e.id!==n.id),e.selectedId=null}async function le(e,t,n){let r=e.schedule.blocksOn(M(e,t)).map(L);for(let t of n){e.scope===`day`&&await R(e,t);let n=e.schedule.blocksOn(M(e,t)).map(e=>e.id),i=await u(e.semesterId,r.map(n=>({...n,day_of_week:t,...I(e,t)})));e.blocks.push(...i),await d(n),e.blocks=e.blocks.filter(e=>!n.includes(e.id)),ie(e)}}async function ue(e,t){let n=N(e,t);await m(n.id),e.days=e.days.filter(e=>e.id!==n.id),e.blocks=e.blocks.filter(e=>e.day_id!==n.id)}function de(e,t){return e.weeks.map(e=>`<option value="${e.id}" ${e.id===t?`selected`:``}>${y(e.name)}</option>`).join(``)}var z=e=>e.weeks.find(t=>t.id===e.schedule.weekIdOn(e.monday))||null;async function B(e,n,r){await c(n,r),e.plan=await t()}function fe(e){let t=z(e),n=(t,n)=>`<button type="button" class="ghost tt-pill${e.scope===t?` active`:``}" data-scope="${t}" aria-pressed="${e.scope===t}">${n}</button>`;return`
    <section class="card tt-weekbar">
      <div class="tt-weekbar-row">
        <button type="button" class="ghost" data-go="-7" aria-label="Settimana precedente">‹</button>
        <h2>${A(e.monday)}</h2>
        <button type="button" class="ghost" data-go="7" aria-label="Settimana successiva">›</button>
        ${e.monday===E(a())?``:`<button type="button" class="ghost day-mini-btn" data-go="0">Oggi</button>`}
        <label class="tt-model">Modello
          <select data-model data-saves aria-label="Modello di questa settimana">
            <option value="">Nessuno</option>
            ${de(e,t?.id)}
            <option value="new">+ Nuovo modello…</option>
          </select>
        </label>
        ${t?`<form class="tt-until" id="tt-until">
                 <label>Ripeti fino al <input type="date" name="until" min="${e.monday}" value="${e.until>e.monday?e.until:p(e.monday,6)}" required /></label>
                 <button type="submit" class="ghost" data-saves>Applica</button>
               </form>`:``}
      </div>
      ${e.newModel?`<form class="tt-weekbar-row tt-week-form" id="tt-week-form">
               <input type="text" name="name" placeholder="Nome, es. Sessione esami" aria-label="Nome del modello" required maxlength="60" />
               <select name="from" aria-label="Da cosa partire">
                 <option value="">Parti da vuoto</option>
                 ${e.weeks.map(e=>`<option value="${e.id}">Copia di ${y(e.name)}</option>`).join(``)}
               </select>
               <button type="submit" data-saves>Crea e usa in questa settimana</button>
               <button type="button" class="ghost" data-new-cancel>Annulla</button>
             </form>`:``}
      ${t?`<div class="tt-weekbar-row" role="group" aria-label="Quanto valgono le modifiche">
               <span class="tt-scope-lbl">Quando modifico, cambia:</span>
               ${n(`all`,`Ogni settimana «${y(t.name)}»`)}
               ${n(`day`,`Solo quel giorno`)}
             </div>`:e.newModel?``:`<p class="tt-empty">Questa settimana è vuota. ${e.weeks.length?`Scegli un modello qui sopra`:`Crea un modello`} per riempirla.</p>`}
    </section>`}function pe(e){let t=e.schedule.weekIdOn(e.monday);return e.blocks.filter(n=>{let r=N(e,n.day_of_week),i=n.day_id?r?.id===n.day_id:t&&n.week_id===t,a=D(n.title);return i&&!n.subject_id&&a!==null&&a!==n.is_study})}function me(e){let t=pe(e);return t.length?`
    <div class="tt-notice" role="status">
      <p><strong>Controlla il tipo:</strong> ${t.map(e=>`${v[e.day_of_week]} ${y(e.title)} ${e.is_study?`conta come studio`:`non conta come studio`}`).join(` · `)}</p>
      <button type="button" data-fix-kind data-saves>Correggi</button>
    </div>`:``}function he(e){let t=v.map((e,t)=>({d:e,i:t})).filter(({i:t})=>P(e,t)),n=z(e),r=t.some(({i:t})=>t===e.copyFrom)?e.copyFrom:t[0]?.i??0;return`
    ${t.length?`<details class="card tt-tools" data-tool="copy" ${e.openTool===`copy`?`open`:``}>
             <summary>Copia un giorno intero</summary>
             <form id="tt-copy-day">
               <label>Copia <select name="from">${t.map(({d:e,i:t})=>`<option value="${t}" ${t===r?`selected`:``}>${e}</option>`).join(``)}</select> su</label>
               <div class="tt-copy-days">${t.map(({d:e,i:t})=>`<label class="tt-check"><input type="checkbox" name="to" value="${t}" /> ${e}</label>`).join(``)}</div>
               <button type="submit" data-saves>Copia</button>
             </form>
           </details>`:``}
    ${n?`<details class="card tt-tools" data-tool="model" ${e.openTool===`model`?`open`:``}>
             <summary>Modello «${y(n.name)}»</summary>
             <form id="tt-rename">
               <input type="text" name="name" value="${y(n.name)}" aria-label="Nome del modello" required maxlength="60" />
               <button type="submit" class="ghost" data-saves>Rinomina</button>
             </form>
             <button type="button" class="ghost sub-danger-btn" data-model-delete data-saves>Elimina modello</button>
           </details>`:``}`}function ge(t,n,{redraw:r,run:o}){let c=z(n),l=(e,n,r)=>t.querySelectorAll(e).forEach(e=>e.addEventListener(n,t=>r(t,e)));l(`[data-go]`,`click`,(e,t)=>{let i=Number(t.dataset.go);n.monday=i?p(n.monday,i):E(a()),n.selectedId=null,n.newModel=!1,n.error=``,r()}),l(`[data-scope]`,`click`,(e,t)=>{n.scope=t.dataset.scope,r()}),l(`[data-model]`,`change`,(e,i)=>{i.value===`new`?(n.newModel=!0,r(),t.querySelector(`#tt-week-form [name="name"]`)?.focus()):(n.selectedId=null,o(()=>B(n,[n.monday],i.value||null)))}),l(`[data-new-cancel]`,`click`,()=>{n.newModel=!1,r()}),l(`#tt-week-form`,`submit`,(t,r)=>{t.preventDefault();let i=r.name.value.trim();if(!i)return;let a=n.blocks.filter(e=>r.from.value&&e.week_id===r.from.value);o(async()=>{let t=Math.max(-1,...n.weeks.map(e=>e.position))+1,r=await e({name:i,position:t});n.weeks.push(r),n.newModel=!1,n.scope=`all`,n.selectedId=null,n.blocks.push(...await u(n.semesterId,a.map(e=>({...L(e),week_id:r.id})))),await B(n,[n.monday],r.id)})}),l(`#tt-until`,`submit`,async(e,t)=>{e.preventDefault();let r=t.until.value,i=T(n.monday,r),a=i.filter(e=>{let t=n.schedule.weekIdOn(e);return t&&t!==c.id}).length;(!a||await k(`${a===1?`Una settimana usa`:`${a} settimane usano`} un altro modello. Vuoi sostituirlo con «${c.name}»?`,{ok:`Sostituisci`}))&&(n.until=r,o(async()=>{await B(n,i,c.id),n.message=`«${c.name}» vale ora per ${i.length===1?`questa settimana`:`${i.length} settimane, da ${A(i[0])} a ${A(i.at(-1))}`}.`}))}),l(`[data-fix-kind]`,`click`,()=>o(async()=>{for(let e of pe(n))Object.assign(e,await s(e.id,{is_study:D(e.title)}))})),l(`[data-attach-day]`,`click`,async(e,t)=>{let r=Number(t.dataset.attachDay);await k(`Annullare le modifiche di ${v[r]} e tornare al modello?`,{ok:`Torna al modello`})&&(n.selectedId=null,o(()=>ue(n,r)))}),l(`.tt-tools`,`toggle`,(e,t)=>{t.open?n.openTool=t.dataset.tool:n.openTool===t.dataset.tool&&(n.openTool=null)}),l(`#tt-copy-day`,`submit`,async(e,t)=>{e.preventDefault();let r=Number(t.from.value),i=[...t.querySelectorAll(`[name="to"]:checked`)].map(e=>Number(e.value)).filter(e=>e!==r);if(!i.length)return;let a=i.map(e=>v[e]).join(`, `);await k(`Sostituire i blocchi di ${a} con quelli di ${v[r]}?`,{ok:`Copia`})&&(n.copyFrom=r,n.selectedId=null,o(()=>le(n,r,i)))}),l(`#tt-rename`,`submit`,(e,t)=>{e.preventDefault();let n=t.name.value.trim();n&&o(async()=>Object.assign(c,await g(c.id,{name:n})))}),l(`[data-model-delete]`,`click`,async()=>{let e=n.plan.filter(e=>e.week_id===c.id).length;await k(`Eliminare il modello «${c.name}» con tutti i suoi blocchi? ${e===1?`La settimana che lo usa resterà vuota`:`Le ${e} settimane che lo usano resteranno vuote`}.`)&&o(async()=>{await i(c.id),n.weeks=n.weeks.filter(e=>e.id!==c.id),n.blocks=n.blocks.filter(e=>e.week_id!==c.id),n.plan=n.plan.filter(e=>e.week_id!==c.id),n.selectedId=null})})}function _e(e,t,n){let{schedule:r}=e,i=a(),o=0,s=v.map((a,s)=>{let c=p(t,s),l=O(e.periods,c),u=l?0:r.studyMinutesOn(c),d=r.customDay(c),f=r.blocksOn(c).filter(e=>!e.is_study).length;o+=u;let m=[`tt-month-day`];return c===i&&m.push(`today`),c.slice(0,7)!==n&&m.push(`is-out`),d&&m.push(`is-custom`),`<span class="${m.join(` `)}" title="${a} ${Number(c.slice(8))}${l?`, vacanza`:``}${d?`, diverso dal modello`:``}${f?`, ${f} ${f===1?`impegno`:`impegni`}`:``}">
      <small>${Number(c.slice(8))}</small>
      <b>${l?`vac.`:u?j(u):`–`}</b>
    </span>`}).join(``),c=r.weekIdOn(t),l=A(t);return`
    <div class="tt-month-row">
      <div class="tt-month-week">
        <strong>${l}</strong>
        <select data-assign="${t}" data-saves aria-label="Modello per ${l}">
          <option value="">Nessun modello</option>
          ${de(e,c)}
        </select>
      </div>
      <button type="button" class="ghost tt-month-days" data-open-week="${t}" aria-label="Apri la settimana ${l}">${s}</button>
      <span class="tt-month-total"><strong>${j(o)}</strong> <small class="muted">di studio</small></span>
    </div>`}function ve(e){let[t,n]=e.month.split(`-`).map(Number),r=ee(t,n-1);return`
    <section class="card tt-month">
      <div class="tt-month-nav">
        <button type="button" class="ghost" data-month="-1" aria-label="Mese precedente">‹</button>
        <h2>${f[n-1]} ${t}</h2>
        <button type="button" class="ghost" data-month="1" aria-label="Mese successivo">›</button>
      </div>
      <p class="muted tt-month-hint">Ogni giorno mostra le ore di studio. Tocca una settimana per aprirla e modificarla.</p>
      <div class="tt-month-row tt-month-head" aria-hidden="true">
        <span></span>
        <div class="tt-month-days">${v.map(e=>`<span>${e}</span>`).join(``)}</div>
        <span></span>
      </div>
      ${r.map(t=>_e(e,t,e.month)).join(``)}
    </section>`}function ye(e,t,{redraw:n,run:r}){e.querySelectorAll(`[data-month]`).forEach(e=>e.addEventListener(`click`,()=>{let[r,i]=t.month.split(`-`).map(Number),a=new Date(r,i-1+Number(e.dataset.month),1,12);t.month=`${a.getFullYear()}-${String(a.getMonth()+1).padStart(2,`0`)}`,n()})),e.querySelectorAll(`[data-assign]`).forEach(e=>e.addEventListener(`change`,()=>r(()=>B(t,[e.dataset.assign],e.value||null)))),e.querySelectorAll(`[data-open-week]`).forEach(e=>e.addEventListener(`click`,()=>{t.tab=`week`,t.monday=e.dataset.openWeek,t.selectedId=null,t.error=``,n()}))}var be=7,V=48,xe=15,H=15,U=420,W=1380,G=[`Lun`,`Mar`,`Mer`,`Gio`,`Ven`,`Sab`,`Dom`],Se=[{study:!0,label:`Studio`},{study:!1,label:`Lezione o impegno`}],Ce=[{mins:30,label:`30m`},{mins:60,label:`1h`},{mins:90,label:`1h30`},{mins:120,label:`2h`},{mins:180,label:`3h`}],we=[`#4a78d0`,`#e0a0dc`,`#f4c6aa`,`#7fd6a0`,`#f2d35c`,`#ff7b7b`,`#5fd0d0`,`#a98bff`];function K(e){let[t,n]=e.split(`:`).map(Number);return t*60+n}function q(e){let t=Math.max(0,Math.min(1440,Math.round(e)));return`${String(Math.floor(t/60)).padStart(2,`0`)}:${String(t%60).padStart(2,`0`)}`}function J(e){return Math.round(e/xe)*xe}function Y(e,t,n){return Math.max(t,Math.min(n,e))}function X(e){return/^#[0-9a-fA-F]{6}$/.test(e||``)?e.toLowerCase():`#4a78d0`}function Te(e){if(!/^#[0-9a-fA-F]{6}$/.test(e||``))return`#ffffff`;let t=parseInt(e.slice(1,3),16),n=parseInt(e.slice(3,5),16),r=parseInt(e.slice(5,7),16);return(t*299+n*587+r*114)/1e3>150?`#101a3a`:`#ffffff`}function Z(){return(new Date().getDay()+6)%7}function Ee(e){return U+e/V*60}function Q(e){return(e-U)/60*V}function De(e,t,n){return`${q(e)}–${q(t)}${n?` · studio`:``}`}function Oe(e){return G.flatMap((t,n)=>e.schedule.blocksOn(M(e,n)))}function ke(e){return e.monday===E(a())?Z():-1}function Ae(e){let t=e.map(e=>({block:e,a:Math.max(e.start_minutes,U),end:Math.min(e.end_minutes,W)})).filter(e=>e.end>e.a).sort((e,t)=>e.a-t.a||t.end-e.end),n=new Map,r=[],i=-1,a=()=>{if(!r.length)return;let e=[];for(let t of r){let n=e.findIndex(e=>e<=t.a);n===-1?(n=e.length,e.push(t.end)):e[n]=t.end,t.col=n}let t=e.length;for(let e of r)n.set(String(e.block.id),{col:e.col,totalCols:t});r=[],i=-1};for(let e of t)r.length&&e.a>=i&&a(),r.push(e),i=Math.max(i,e.end);return a(),n}async function je(e){e.innerHTML=`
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
  `;let n=e.querySelector(`#tt-status`),i=e.querySelector(`#tt-body`),s=e.querySelector(`#tt-add-quick`);try{let e=await o();if(!e){n.textContent=`Prima crea l’anno accademico dalla Home.`;return}let c=await h(e.id);n.textContent=`${c.name} · Anno accademico ${e.label}`;let[u,d,f,p,m,g,v]=await Promise.all([S(c.id),_(),l(),t(),r(),x(),b()]);if(!i.isConnected)return;let y={semesterId:c.id,subjects:u,blocks:d,weeks:f,plan:p,days:m,periods:v,schedule:null,tab:`week`,monday:E(a()),scope:`all`,until:[...w(g,a()).values()].sort().at(-1)||``,newModel:!1,openTool:null,message:``,month:a().slice(0,7),queue:Promise.resolve(),copies:new Map,selectedId:null,draft:{title:``,subject_id:null,color:`#4a78d0`,days:[Z()],start_minutes:540,end_minutes:600,is_study:!0},focusTitleOnDraw:!1,error:``},C=(e={},t=!0)=>{let n=e.day_of_week==null?y.draft.days:[e.day_of_week];if(!n.length||n.some(e=>!P(y,e))){y.error=n.length?`Prima scegli un modello per questa settimana.`:`Scegli almeno un giorno.`,$(i,y,C);return}let r=e.is_study??y.draft.is_study,a=Y(e.start_minutes??y.draft.start_minutes,0,1425),o=Y(e.end_minutes??y.draft.end_minutes,a+H,1440),s=e.subject_id===void 0?y.draft.subject_id:e.subject_id,c=y.subjects.find(e=>e.id===s),l=(e.title??y.draft.title??``).trim();return y.run(async()=>{let i=await se(y,n,{start_minutes:a,end_minutes:o,title:l||c?.name||(r?`Studio`:`Impegno`),color:X(e.color??(c?.color||y.draft.color)),subject_id:s,is_study:r});y.draft.title=``,y.selectedId=i.length===1?i[0].id:null,y.focusTitleOnDraw=t&&i.length===1&&!l&&!c})};s.onclick=()=>C({},!0),$(i,y,C);let T=()=>{i.isConnected?!document.hidden&&!i.contains(document.activeElement)&&$(i,y,C):document.removeEventListener(`visibilitychange`,T)};document.addEventListener(`visibilitychange`,T);let D=e=>{if(!i.isConnected)window.removeEventListener(`keydown`,D);else if(e.key===`Escape`&&y.selectedId!=null)y.selectedId=null,$(i,y,C);else if((e.key===`Delete`||e.key===`Backspace`)&&y.selectedId!=null&&![`INPUT`,`TEXTAREA`,`SELECT`].includes(document.activeElement?.tagName)){let t=y.blocks.find(e=>String(e.id)===String(y.selectedId));if(!t||y.tab!==`week`)return;e.preventDefault(),y.run(()=>ce(y,t))}};window.addEventListener(`keydown`,D)}catch(e){n.textContent=`Errore: `+e.message}}function Me(e,t){if(O(e.periods,M(e,t)))return`vacanza`;let n=e.schedule.studyMinutesOn(M(e,t));return n?`${j(n)}<i> studio</i>`:`–`}function Ne(e){let t=new Date,n=ke(e),r=t.getHours()*60+t.getMinutes(),i=Array.from({length:17},(e,t)=>{let n=be+t;return`<span style="top:${t*V}px">${String(n).padStart(2,`0`)}</span>`}).join(``),a=e.mobileDay??Z(),o=G.map((t,r)=>`<div class="${r===n?`today`:``}${r===a?` is-focus`:``}" data-day-head="${r}" role="button" tabindex="0" aria-pressed="${r===a}">
        ${t} ${Number(M(e,r).slice(8))}
        <small>${Me(e,r)}</small>
        ${N(e,r)?`<button type="button" class="tt-day-only" data-attach-day="${r}" data-saves title="Questo giorno è diverso dal modello. Tocca per tornare al modello">diverso ↺</button>`:``}
      </div>`).join(``),s=Oe(e);return`
    <div class="tt-grid-wrap" id="tt-grid-wrap" data-focus-day="${a}">
      <div class="sh">
        <div></div>
        ${o}
      </div>
      <div class="sb">
        <div class="sl" style="height:768px">${i}</div>
        ${G.map((t,i)=>{let a=!P(e,i),o=s.filter(e=>e.day_of_week===i),c=Ae(o),l=o.map(t=>{let n=Math.max(t.start_minutes,U),r=Math.min(t.end_minutes,W);if(r<=n)return``;let i=Q(n),o=Math.max(18,Q(r)-i-1),s=X(t.color),l=Te(s),u=c.get(String(t.id))||{col:0,totalCols:1},d=u.col/u.totalCols*100,f=100/u.totalCols,p=!a&&e.selectedId!=null&&String(t.id)===String(e.selectedId);return`
          <div
            class="bl${t.is_study?``:` is-other`}${p?` sel`:``}${o<30?` is-compact`:``}"
            data-block="${t.id}"
            ${a?``:`tabindex="0" role="button"`}
            aria-label="${y(t.title)} ${q(t.start_minutes)}-${q(t.end_minutes)}"
            style="top:${i}px;height:${o}px;left:calc(${d}% + 2px);width:calc(${f}% - 4px);--block:${s};background:${s};color:${l}"
          >
            <div class="bl-handle top" data-resize="top" title="Trascina per cambiare l'ora di inizio"></div>
            <div class="bl-content">
              <span class="bl-title">${y(t.title)}</span>
              <small class="bl-time">${De(t.start_minutes,t.end_minutes,t.is_study)}</small>
            </div>
            <div class="bl-handle bottom" data-resize="bottom" title="Trascina per allungare o accorciare"></div>
          </div>
        `}).join(``),u=i===n&&r>=U&&r<W?`<div class="nowl" style="top:${Q(r)}px"></div>`:``;return`<div class="scol${i===n?` today`:``}${a?` is-locked`:``}" data-day="${i}" style="height:768px">${l}${u}</div>`}).join(``)}
      </div>
    </div>
  `}function Pe(e,t){let n=!!e,r=e||t.draft,i=X(r.color),a=Math.max(H,r.end_minutes-r.start_minutes),o=[...new Set([...we,...t.subjects.map(e=>X(e.color)).filter(Boolean)])].slice(0,10),s=`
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
              <span>${y(e.name)}</span>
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
            ${(n?F(t,e,i):P(t,i))?``:`disabled`}
          >${r}</button>
        `).join(``)}
    </div>
  `,u=`
    <div class="tt-dur-pills">
      ${Ce.map(e=>`
          <button
            type="button"
            class="ghost tt-pill${a===e.mins?` active`:``}"
            data-pick-dur="${e.mins}"
          >${e.label}</button>
        `).join(``)}
    </div>
  `,d=`
    <div class="tt-kind-pills" role="group" aria-label="Tipo di blocco">
      ${Se.map(e=>`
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
            value="${y(r.title)}"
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
  `}function Fe(e,t){let n=e.closest(`.tt-page`),r=n?.querySelector(`#tt-stats`);if(!r)return;let i=t.tab===`week`;if(r.hidden=!i,n.querySelector(`#tt-add-quick`).hidden=!i||!G.some((e,n)=>P(t,n)),!i)return;let a=Oe(t),o=a.filter(e=>!e.is_study).reduce((e,t)=>e+t.end_minutes-t.start_minutes,0),s=a.filter(e=>e.is_study&&!O(t.periods,M(t,e.day_of_week))),c=new Set(s.map(e=>e.day_of_week)).size;r.innerHTML=`
    <span><strong>${j(te(s))}</strong> di studio</span>
    <span><strong>${j(o)}</strong> di lezioni e impegni</span>
    <span><strong>${7-c}</strong> ${7-c==1?`giorno`:`giorni`} senza studio</span>
  `}function Ie(e){let t=Oe(e).filter(e=>e.end_minutes<=U||e.start_minutes>=W);return t.length?`<p class="tt-hidden-blocks"><span class="muted">Fuori dalla griglia:</span> ${t.map(t=>{let n=`${G[t.day_of_week]} ${q(t.start_minutes)}–${q(t.end_minutes)} ${y(t.title)}`;return P(e,t.day_of_week)?`<button type="button" class="ghost tt-pill" data-select-block="${t.id}">${n}</button>`:`<span>${n}</span>`}).join(` `)}</p>`:``}function $(e,t,n){t.schedule=ne(t),Fe(e,t),C(`orario`,t);let r=()=>$(e,t,n),i=r=>(e.querySelectorAll(`[data-saves]`).forEach(e=>e.disabled=!0),t.queue=t.queue.then(async()=>{t.error=``,t.message=``;try{await r()}catch(e){t.error=`Errore: `+e.message}e.isConnected&&$(e,t,n)}),t.queue);t.run=i;let a=`
    ${t.error?`<p class="muted tt-err" role="alert">${y(t.error)}</p>`:``}
    ${t.message?`<p class="tt-msg" role="status">${y(t.message)}</p>`:``}
    <div class="tt-tabs" role="group" aria-label="Vista dell'orario">
      <button type="button" class="ghost tt-tab${t.tab===`week`?` active`:``}" data-tab="week" aria-pressed="${t.tab===`week`}">Settimana</button>
      <button type="button" class="ghost tt-tab${t.tab===`month`?` active`:``}" data-tab="month" aria-pressed="${t.tab===`month`}">Mese</button>
    </div>`,o=()=>e.querySelectorAll(`[data-tab]`).forEach(e=>e.addEventListener(`click`,()=>{t.tab=e.dataset.tab,t.selectedId=null,t.error=``,t.message=``,t.tab===`month`&&(t.month=M(t,3).slice(0,7)),r()}));if(t.tab===`month`){t.selectedId=null,e.innerHTML=a+ve(t),o(),ye(e,t,{redraw:r,run:i});return}let s=t.selectedId==null?null:t.blocks.find(e=>String(e.id)===String(t.selectedId))||null;s&&(t.mobileDay=s.day_of_week);let c=G.map((e,t)=>t).filter(e=>P(t,e));if(t.draft.days=t.draft.days.filter(e=>c.includes(e)),e.innerHTML=`
    ${a}
    ${fe(t)}
    ${me(t)}
    <div class="tt-layout">
      <section class="card tt-grid-card">
        <div class="tt-grid-hint">
          <span><span class="tt-hint-phone">Tocca un giorno per vederlo · </span>${c.length?`Trascina sul vuoto per creare · Trascina un blocco per spostarlo · Tocca un blocco per modificarlo`:`Scegli un modello per iniziare`}</span>
          <span class="tt-legend"><i></i> studio <i class="is-other"></i> lezioni e impegni</span>
        </div>
        ${Ie(t)}
        ${Ne(t)}
      </section>
      <aside class="tt-sidebar">
        ${c.length?Pe(s,t):``}
        ${s?``:he(t)}
      </aside>
    </div>
  `,o(),ge(e,t,{redraw:r,run:i}),e.querySelectorAll(`[data-select-block]`).forEach(e=>e.addEventListener(`click`,()=>{t.selectedId=e.dataset.selectBlock,r()})),t.focusTitleOnDraw){t.focusTitleOnDraw=!1;let n=e.querySelector(`#tt-title-input`);n&&(n.focus(),n.select())}Le(e,t,n),Re(e,t,s,n)}function Le(e,t,n){let r=e.querySelector(`#tt-grid-wrap`);if(!r)return;let i=[...r.querySelectorAll(`.scol[data-day]`)],a=[...r.querySelectorAll(`[data-day-head]`)],o=()=>{i.forEach(e=>e.classList.remove(`drop-target`)),a.forEach(e=>e.classList.remove(`drop-target`))},s=e=>{o(),i[e]?.classList.add(`drop-target`),a[e]?.classList.add(`drop-target`)},c=e=>{let t=i.map((e,t)=>({i:t,r:e.getBoundingClientRect()})).filter(e=>e.r.width>0);for(let{i:n,r}of t)if(e>=r.left&&e<=r.right)return n;return t.length?e<t[0].r.left?t[0].i:t[t.length-1].i:0},l=e=>{t.mobileDay=e,r.dataset.focusDay=String(e),a.forEach((t,n)=>{t.classList.toggle(`is-focus`,n===e),t.setAttribute(`aria-pressed`,String(n===e))})};a.forEach((e,t)=>{e.addEventListener(`click`,()=>l(t)),e.addEventListener(`keydown`,n=>{n.target===e&&(n.key===`Enter`||n.key===` `)&&(n.preventDefault(),l(t))})}),r.querySelectorAll(`[data-block]`).forEach(r=>{r.addEventListener(`keydown`,i=>{(i.key===`Enter`||i.key===` `)&&(i.preventDefault(),t.selectedId=r.dataset.block,t.error=``,$(e,t,n))})});let u=!1;r.addEventListener(`pointerdown`,r=>{if(r.button!==0&&r.pointerType===`mouse`)return;let a=r.target.closest(`[data-resize]`),l=r.target.closest(`[data-block]`);if(r.target.closest(`.scol.is-locked`))return;if(a&&l){let i=t.blocks.find(e=>String(e.id)===String(l.dataset.block));if(!i)return;r.preventDefault(),r.stopPropagation();let o=a.dataset.resize,s=i.start_minutes,c=i.end_minutes,d=s,f=c,p=r.clientY,m=l.querySelector(`.bl-time`);l.classList.add(`is-interacting`),document.body.classList.add(`tt-resizing`);let h=e=>{let t=(e.clientY-p)/V*60;o===`bottom`?f=Y(J(c+t),s+H,W):d=Y(J(s+t),U,c-H);let n=Q(d),r=Math.max(18,Q(f)-n-1);l.style.top=`${n}px`,l.style.height=`${r}px`,l.classList.toggle(`is-compact`,r<30),m&&(m.textContent=De(d,f,i.is_study))},g=()=>{window.removeEventListener(`pointermove`,h),window.removeEventListener(`pointerup`,v),window.removeEventListener(`pointercancel`,_),l.classList.remove(`is-interacting`),document.body.classList.remove(`tt-resizing`)},_=()=>{g(),$(e,t,n)},v=()=>{g(),u=!0,setTimeout(()=>{u=!1},50),d===s&&f===c?(t.selectedId=i.id,$(e,t,n)):t.run(()=>oe(t,i,{start_minutes:d,end_minutes:f}))};window.addEventListener(`pointermove`,h),window.addEventListener(`pointerup`,v),window.addEventListener(`pointercancel`,_);return}if(l){let a=t.blocks.find(e=>String(e.id)===String(l.dataset.block));if(!a)return;r.preventDefault();let d=a.day_of_week,f=a.start_minutes,p=a.end_minutes,m=p-f,h=d,g=f,_=p,v=!1,y=r.clientX,b=r.clientY,x=l.querySelector(`.bl-time`),S=e=>{if(!v&&Math.hypot(e.clientX-y,e.clientY-b)<4)return;v||(v=!0,l.classList.add(`is-interacting`),document.body.classList.add(`tt-moving`),l.style.left=`2px`,l.style.width=`calc(100% - 4px)`);let n=c(e.clientX);n!==h&&i[n]&&F(t,a,n)&&(h=n,i[n].appendChild(l)),s(h);let r=(e.clientY-b)/V*60;g=Y(J(f+r),U,W-m),_=g+m,l.style.top=`${Q(g)}px`,x&&(x.textContent=De(g,_,a.is_study))},C=()=>{window.removeEventListener(`pointermove`,S),window.removeEventListener(`pointerup`,T),window.removeEventListener(`pointercancel`,w),l.classList.remove(`is-interacting`),document.body.classList.remove(`tt-moving`),o()},w=()=>{C(),$(e,t,n)},T=()=>{C(),v&&(u=!0,setTimeout(()=>{u=!1},50)),v?(t.selectedId=a.id,h===d&&g===f&&_===p?$(e,t,n):t.run(()=>oe(t,a,{day_of_week:h,start_minutes:g,end_minutes:_}))):(t.selectedId=a.id,t.error=``,$(e,t,n))};window.addEventListener(`pointermove`,S),window.addEventListener(`pointerup`,T),window.addEventListener(`pointercancel`,w);return}let d=r.target.closest(`.scol[data-day]`);if(d&&r.pointerType===`mouse`){r.preventDefault();let e=Number(d.dataset.day),i=d.getBoundingClientRect(),a=Y(J(Ee(r.clientY-i.top)),U,1365),c=a,l=Y(a+60,a+H,W),f=!1,p=document.createElement(`div`),m=t.subjects.find(e=>e.id===t.draft.subject_id),h=X(m?.color||t.draft.color),g=t.draft.title.trim()||m?.name||(t.draft.is_study?`Studio`:`Nuovo blocco`);p.className=`bl tt-draft`,p.style.background=h,p.style.color=Te(h),p.innerHTML=`<div class="bl-content"><span class="bl-title">${y(g)}</span><small class="bl-time"></small></div>`;let _=()=>{let e=Q(c),t=Math.max(18,Q(l)-e-1);p.style.top=`${e}px`,p.style.height=`${t}px`,p.querySelector(`.bl-time`).textContent=`${q(c)}–${q(l)}`},v=r.clientY,b=t=>{if(!f&&Math.abs(t.clientY-v)>=8&&(f=!0,d.appendChild(p),s(e)),!f)return;let n=Y(J(Ee(t.clientY-i.top)),U,W);n>=a?(c=a,l=Y(Math.max(a+H,n),435,W)):(c=Y(n,U,a-H),l=a),_()},x=()=>{window.removeEventListener(`pointermove`,b),window.removeEventListener(`pointerup`,C),window.removeEventListener(`pointercancel`,S),p.remove(),o()},S=()=>x(),C=()=>{x(),u=!0,setTimeout(()=>{u=!1},50),n({day_of_week:e,start_minutes:c,end_minutes:l})};window.addEventListener(`pointermove`,b),window.addEventListener(`pointerup`,C),window.addEventListener(`pointercancel`,S)}}),r.addEventListener(`click`,e=>{if(u||e.target.closest(`[data-block]`))return;let t=e.target.closest(`.scol[data-day]`);if(!t||t.classList.contains(`is-locked`))return;let r=Number(t.dataset.day),i=t.getBoundingClientRect(),a=Y(J(Ee(e.clientY-i.top)),U,1365);n({day_of_week:r,start_minutes:a,end_minutes:Y(a+60,a+H,W)})})}function Re(e,t,n,r){let i=e.querySelector(`#tt-panel`);if(!i)return;let a=!!n,o=i=>{a?t.run(()=>oe(t,n,i)):(Object.assign(t.draft,i),$(e,t,r))},s=e=>{let t=D(e);return t===null?{title:e}:{title:e,is_study:t}},c=()=>i.querySelectorAll(`[data-pick-study]`).forEach(e=>{let n=!!e.dataset.pickStudy===t.draft.is_study;e.classList.toggle(`active`,n),e.setAttribute(`aria-pressed`,String(n))}),l=i.querySelector(`[data-field="title"]`);l&&(l.addEventListener(`input`,r=>{if(!a){t.draft.title=r.target.value;return}let i=r.target.value.trim()||`Senza nome`,o=e.querySelector(`[data-block="${n.id}"] .bl-title`);o&&(o.textContent=i)}),l.addEventListener(`change`,e=>{let r=e.target.value.trim();a?(r||`Senza nome`)!==n.title&&o(s(r||`Senza nome`)):(Object.assign(t.draft,s(r)),c())}),l.addEventListener(`keydown`,e=>{e.key===`Enter`&&(e.preventDefault(),l.blur(),a||r())})),i.querySelector(`[data-field="color"]`)?.addEventListener(`change`,e=>{o({color:e.target.value})}),i.querySelectorAll(`[data-pick-color]`).forEach(e=>e.addEventListener(`click`,()=>{o({color:e.dataset.pickColor})})),i.querySelectorAll(`[data-pick-subject]`).forEach(e=>e.addEventListener(`click`,()=>{let r=e.dataset.pickSubject||null,i=a?n:t.draft,s=t.subjects.find(e=>e.id===i.subject_id),c=t.subjects.find(e=>e.id===r),l={subject_id:r};if(c){l.color=X(c.color);let e=(i.title||``).trim();(!e||e===`Nuovo`||e===`Nuovo blocco`||e===`Senza nome`||s&&e===s.name)&&(l.title=c.name)}else!a&&s&&i.title===s.name&&(l.title=``);o(l)})),i.querySelectorAll(`[data-pick-day]`).forEach(e=>e.addEventListener(`click`,()=>{let r=Number(e.dataset.pickDay);if(a){r!==n.day_of_week&&o({day_of_week:r});return}let{days:i}=t.draft;o({days:i.includes(r)?i.filter(e=>e!==r):[...i,r].sort()})})),i.querySelectorAll(`[data-pick-dur]`).forEach(e=>e.addEventListener(`click`,()=>{let r=Number(e.dataset.pickDur),i=(a?n:t.draft).start_minutes,s=i+r;s>W&&(s=W,i=Math.max(U,s-r)),o({start_minutes:i,end_minutes:s})})),i.querySelectorAll(`[data-pick-study]`).forEach(e=>e.addEventListener(`click`,()=>{o({is_study:!!e.dataset.pickStudy})})),i.querySelector(`[data-field="start_minutes"]`)?.addEventListener(`blur`,e=>{let r=a?n:t.draft;if(!e.target.value||K(e.target.value)===r.start_minutes)return;let i=Y(K(e.target.value),0,1425),s=r.end_minutes;s<=i&&(s=Math.min(1440,i+60)),s<=i||o({start_minutes:i,end_minutes:s})}),i.querySelector(`[data-field="end_minutes"]`)?.addEventListener(`blur`,e=>{let r=a?n:t.draft;if(!e.target.value||K(e.target.value)===r.end_minutes)return;let i=Y(K(e.target.value),H,1440),s=r.start_minutes;i<=s&&(s=Math.max(0,i-60)),i<=s||o({start_minutes:s,end_minutes:i})}),i.querySelector(`#tt-create-submit`)?.addEventListener(`click`,()=>{r({},!1)}),i.querySelector(`[data-action="duplicate"]`)?.addEventListener(`click`,()=>{if(!n)return;let e=n.end_minutes-n.start_minutes,i=n.day_of_week,a=n.end_minutes,o=a+e;o>W&&(F(t,n,(i+1)%7)&&(i=(i+1)%7),a=n.start_minutes,o=n.end_minutes),r({day_of_week:i,start_minutes:a,end_minutes:o,title:n.title,color:n.color,subject_id:n.subject_id,is_study:n.is_study},!1)}),i.querySelector(`[data-action="delete"]`)?.addEventListener(`click`,()=>{t.run(()=>ce(t,n))}),i.querySelector(`[data-action="close"]`)?.addEventListener(`click`,()=>{t.selectedId=null,$(e,t,r)})}export{je as renderTimetable};