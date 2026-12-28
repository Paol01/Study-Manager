import{D as e,Dt as t,E as n,Et as r,G as i,Hn as a,J as o,Jn as s,Jt as c,Mn as l,O as u,Ot as d,T as f,U as p,Un as m,W as h,Wn as g,Y as _,Yt as v,it as y,st as b,ut as x,wt as S}from"./index-BKv-m7LS.js";import{n as C}from"./scene-CnOH7x2a.js";import{i as ee}from"./exams-Cu-sZXbj.js";import{a as w,i as T,n as E,o as te,r as D,s as ne,t as re}from"./timetable-CXYdx3QS.js";import{t as O}from"./confirm-px-1niux.js";import{n as k,t as A}from"./format-DC3oDXi8.js";var j=(e,t)=>a(e.monday,t),ie=e=>e.schedule.weekIdOn(e.monday);function M(e,t){return e.schedule.customDay(j(e,t))}function N(e,t){return e.scope===`day`||!!(M(e,t)||ie(e))}function P(e,t,n){return e.scope===`day`||!!M(e,n)==!!t.day_id}function F(e,t){let n=M(e,t);return n?{week_id:null,day_id:n.id}:{week_id:ie(e),day_id:null}}var I=({subject_id:e,day_of_week:t,start_minutes:n,end_minutes:r,title:i,color:a,is_study:o})=>({subject_id:e,day_of_week:t,start_minutes:n,end_minutes:r,title:i,color:a,is_study:o});function ae(e){e.schedule=re(e)}async function L(e,t){if(M(e,t))return;let r=j(e,t),i=e.schedule.blocksOn(r),a=await n(r);try{let t=i.map(()=>crypto.randomUUID()),n=await f(e.semesterId,i.map((e,n)=>({...I(e),id:t[n],day_id:a.id})));i.forEach((i,a)=>e.copies.set(`${r} ${i.id}`,n.find(e=>e.id===t[a]))),e.days.push(a),e.blocks.push(...n),ae(e)}catch(e){throw await h(a.id).catch(()=>{}),e}}async function oe(e,t){if(e.scope!==`day`||t.day_id)return t;let n=`${j(e,t.day_of_week)} ${t.id}`;return await L(e,t.day_of_week),e.copies.get(n)}async function se(e,t,n){let r=await oe(e,t);e.selectedId=r.id;let i=n.day_of_week!==void 0&&n.day_of_week!==r.day_of_week;i&&e.scope===`day`&&await L(e,n.day_of_week);let a=i?{...n,...F(e,n.day_of_week)}:n;Object.assign(r,await c(r.id,a))}async function ce(e,t,n){if(e.scope===`day`)for(let n of t)await L(e,n);let r=await f(e.semesterId,t.map(t=>({...n,day_of_week:t,...F(e,t)})));return e.blocks.push(...r),r}async function le(e,t){let n=await oe(e,t);await p([n.id]),e.blocks=e.blocks.filter(e=>e.id!==n.id),e.selectedId=null}async function ue(e,t,n){let r=e.schedule.blocksOn(j(e,t)).map(I);for(let t of n){e.scope===`day`&&await L(e,t);let n=e.schedule.blocksOn(j(e,t)).map(e=>e.id),i=await f(e.semesterId,r.map(n=>({...n,day_of_week:t,...F(e,t)})));e.blocks.push(...i),await p(n),e.blocks=e.blocks.filter(e=>!n.includes(e.id)),ae(e)}}async function de(e,t){let n=M(e,t);await h(n.id),e.days=e.days.filter(e=>e.id!==n.id),e.blocks=e.blocks.filter(e=>e.day_id!==n.id)}function fe(e,t){return e.weeks.map(e=>`<option value="${e.id}" ${e.id===t?`selected`:``}>${s(e.name)}</option>`).join(``)}var R=e=>e.weeks.find(t=>t.id===e.schedule.weekIdOn(e.monday))||null;async function z(e,n,r){await u(n,r),e.plan=await t()}function pe(e){let t=R(e),n=(t,n)=>`<button type="button" class="ghost tt-pill${e.scope===t?` active`:``}" data-scope="${t}" aria-pressed="${e.scope===t}">${n}</button>`;return`
    <section class="card tt-weekbar">
      <div class="tt-weekbar-row">
        <button type="button" class="ghost" data-go="-7" aria-label="Settimana precedente">‹</button>
        <h2>${k(e.monday)}</h2>
        <button type="button" class="ghost" data-go="7" aria-label="Settimana successiva">›</button>
        ${e.monday===T(m())?``:`<button type="button" class="ghost day-mini-btn" data-go="0">Oggi</button>`}
        <label class="tt-model">Modello
          <select data-model data-saves aria-label="Modello di questa settimana">
            <option value="">Nessuno</option>
            ${fe(e,t?.id)}
            <option value="new">+ Nuovo modello…</option>
          </select>
        </label>
        ${t?`<form class="tt-until" id="tt-until">
                 <label>Ripeti fino al <input type="date" name="until" min="${e.monday}" value="${e.until>e.monday?e.until:a(e.monday,6)}" required /></label>
                 <button type="submit" class="ghost" data-saves>Applica</button>
               </form>`:``}
      </div>
      ${e.newModel?`<form class="tt-weekbar-row tt-week-form" id="tt-week-form">
               <input type="text" name="name" placeholder="Nome, es. Sessione esami" aria-label="Nome del modello" required maxlength="60" />
               <select name="from" aria-label="Da cosa partire">
                 <option value="">Parti da vuoto</option>
                 ${e.weeks.map(e=>`<option value="${e.id}">Copia di ${s(e.name)}</option>`).join(``)}
               </select>
               <button type="submit" data-saves>Crea e usa in questa settimana</button>
               <button type="button" class="ghost" data-new-cancel>Annulla</button>
             </form>`:``}
      ${t?`<div class="tt-weekbar-row" role="group" aria-label="Quanto valgono le modifiche">
               <span class="tt-scope-lbl">Quando modifico, cambia:</span>
               ${n(`all`,`Ogni settimana «${s(t.name)}»`)}
               ${n(`day`,`Solo quel giorno`)}
             </div>`:e.newModel?``:`<p class="tt-empty">Questa settimana è vuota. ${e.weeks.length?`Scegli un modello qui sopra`:`Crea un modello`} per riempirla.</p>`}
    </section>`}function me(e){let t=e.schedule.weekIdOn(e.monday);return e.blocks.filter(n=>{let r=M(e,n.day_of_week),i=n.day_id?r?.id===n.day_id:t&&n.week_id===t,a=E(n.title);return i&&!n.subject_id&&a!==null&&a!==n.is_study})}function he(e){let t=me(e);return t.length?`
    <div class="tt-notice" role="status">
      <p><strong>Controlla il tipo:</strong> ${t.map(e=>`${l[e.day_of_week]} ${s(e.title)} ${e.is_study?`conta come studio`:`non conta come studio`}`).join(` · `)}</p>
      <button type="button" data-fix-kind data-saves>Correggi</button>
    </div>`:``}function ge(e){let t=l.map((e,t)=>({d:e,i:t})).filter(({i:t})=>N(e,t)),n=R(e),r=t.some(({i:t})=>t===e.copyFrom)?e.copyFrom:t[0]?.i??0;return`
    ${t.length?`<details class="card tt-tools" data-tool="copy" ${e.openTool===`copy`?`open`:``}>
             <summary>Copia un giorno intero</summary>
             <form id="tt-copy-day">
               <label>Copia <select name="from">${t.map(({d:e,i:t})=>`<option value="${t}" ${t===r?`selected`:``}>${e}</option>`).join(``)}</select> su</label>
               <div class="tt-copy-days">${t.map(({d:e,i:t})=>`<label class="tt-check"><input type="checkbox" name="to" value="${t}" /> ${e}</label>`).join(``)}</div>
               <button type="submit" data-saves>Copia</button>
             </form>
           </details>`:``}
    ${n?`<details class="card tt-tools" data-tool="model" ${e.openTool===`model`?`open`:``}>
             <summary>Modello «${s(n.name)}»</summary>
             <form id="tt-rename">
               <input type="text" name="name" value="${s(n.name)}" aria-label="Nome del modello" required maxlength="60" />
               <button type="submit" class="ghost" data-saves>Rinomina</button>
             </form>
             <button type="button" class="ghost sub-danger-btn" data-model-delete data-saves>Elimina modello</button>
           </details>`:``}`}function _e(t,n,{redraw:r,run:o}){let s=R(n),u=(e,n,r)=>t.querySelectorAll(e).forEach(e=>e.addEventListener(n,t=>r(t,e)));u(`[data-go]`,`click`,(e,t)=>{let i=Number(t.dataset.go);n.monday=i?a(n.monday,i):T(m()),n.selectedId=null,n.newModel=!1,n.error=``,r()}),u(`[data-scope]`,`click`,(e,t)=>{n.scope=t.dataset.scope,r()}),u(`[data-model]`,`change`,(e,i)=>{i.value===`new`?(n.newModel=!0,r(),t.querySelector(`#tt-week-form [name="name"]`)?.focus()):(n.selectedId=null,o(()=>z(n,[n.monday],i.value||null)))}),u(`[data-new-cancel]`,`click`,()=>{n.newModel=!1,r()}),u(`#tt-week-form`,`submit`,(t,r)=>{t.preventDefault();let i=r.name.value.trim();if(!i)return;let a=n.blocks.filter(e=>r.from.value&&e.week_id===r.from.value);o(async()=>{let t=Math.max(-1,...n.weeks.map(e=>e.position))+1,r=await e({name:i,position:t});n.weeks.push(r),n.newModel=!1,n.scope=`all`,n.selectedId=null,n.blocks.push(...await f(n.semesterId,a.map(e=>({...I(e),week_id:r.id})))),await z(n,[n.monday],r.id)})}),u(`#tt-until`,`submit`,async(e,t)=>{e.preventDefault();let r=t.until.value,i=w(n.monday,r),a=i.filter(e=>{let t=n.schedule.weekIdOn(e);return t&&t!==s.id}).length;(!a||await O(`${a===1?`Una settimana usa`:`${a} settimane usano`} un altro modello. Vuoi sostituirlo con «${s.name}»?`,{ok:`Sostituisci`}))&&(n.until=r,o(async()=>{await z(n,i,s.id),n.message=`«${s.name}» vale ora per ${i.length===1?`questa settimana`:`${i.length} settimane, da ${k(i[0])} a ${k(i.at(-1))}`}.`}))}),u(`[data-fix-kind]`,`click`,()=>o(async()=>{for(let e of me(n))Object.assign(e,await c(e.id,{is_study:E(e.title)}))})),u(`[data-attach-day]`,`click`,async(e,t)=>{let r=Number(t.dataset.attachDay);await O(`Annullare le modifiche di ${l[r]} e tornare al modello?`,{ok:`Torna al modello`})&&(n.selectedId=null,o(()=>de(n,r)))}),u(`.tt-tools`,`toggle`,(e,t)=>{t.open?n.openTool=t.dataset.tool:n.openTool===t.dataset.tool&&(n.openTool=null)}),u(`#tt-copy-day`,`submit`,async(e,t)=>{e.preventDefault();let r=Number(t.from.value),i=[...t.querySelectorAll(`[name="to"]:checked`)].map(e=>Number(e.value)).filter(e=>e!==r);if(!i.length)return;let a=i.map(e=>l[e]).join(`, `);await O(`Sostituire i blocchi di ${a} con quelli di ${l[r]}?`,{ok:`Copia`})&&(n.copyFrom=r,n.selectedId=null,o(()=>ue(n,r,i)))}),u(`#tt-rename`,`submit`,(e,t)=>{e.preventDefault();let n=t.name.value.trim();n&&o(async()=>Object.assign(s,await v(s.id,{name:n})))}),u(`[data-model-delete]`,`click`,async()=>{let e=n.plan.filter(e=>e.week_id===s.id).length;await O(`Eliminare il modello «${s.name}» con tutti i suoi blocchi? ${e===1?`La settimana che lo usa resterà vuota`:`Le ${e} settimane che lo usano resteranno vuote`}.`)&&o(async()=>{await i(s.id),n.weeks=n.weeks.filter(e=>e.id!==s.id),n.blocks=n.blocks.filter(e=>e.week_id!==s.id),n.plan=n.plan.filter(e=>e.week_id!==s.id),n.selectedId=null})})}function ve(e,t,n){let{schedule:r}=e,i=m(),o=0,s=l.map((s,c)=>{let l=a(t,c),u=D(e.periods,l),d=u?0:r.studyMinutesOn(l),f=r.customDay(l),p=r.blocksOn(l).filter(e=>!e.is_study).length;o+=d;let m=[`tt-month-day`];return l===i&&m.push(`today`),l.slice(0,7)!==n&&m.push(`is-out`),f&&m.push(`is-custom`),`<span class="${m.join(` `)}" title="${s} ${Number(l.slice(8))}${u?`, vacanza`:``}${f?`, diverso dal modello`:``}${p?`, ${p} ${p===1?`impegno`:`impegni`}`:``}">
      <small>${Number(l.slice(8))}</small>
      <b>${u?`vac.`:d?A(d):`–`}</b>
    </span>`}).join(``),c=r.weekIdOn(t),u=k(t);return`
    <div class="tt-month-row">
      <div class="tt-month-week">
        <strong>${u}</strong>
        <select data-assign="${t}" data-saves aria-label="Modello per ${u}">
          <option value="">Nessun modello</option>
          ${fe(e,c)}
        </select>
      </div>
      <button type="button" class="ghost tt-month-days" data-open-week="${t}" aria-label="Apri la settimana ${u}">${s}</button>
      <span class="tt-month-total"><strong>${A(o)}</strong> <small class="muted">di studio</small></span>
    </div>`}function ye(e){let[t,n]=e.month.split(`-`).map(Number),r=te(t,n-1);return`
    <section class="card tt-month">
      <div class="tt-month-nav">
        <button type="button" class="ghost" data-month="-1" aria-label="Mese precedente">‹</button>
        <h2>${g[n-1]} ${t}</h2>
        <button type="button" class="ghost" data-month="1" aria-label="Mese successivo">›</button>
      </div>
      <p class="muted tt-month-hint">Ogni giorno mostra le ore di studio. Tocca una settimana per aprirla e modificarla.</p>
      <div class="tt-month-row tt-month-head" aria-hidden="true">
        <span></span>
        <div class="tt-month-days">${l.map(e=>`<span>${e}</span>`).join(``)}</div>
        <span></span>
      </div>
      ${r.map(t=>ve(e,t,e.month)).join(``)}
    </section>`}function be(e,t,{redraw:n,run:r}){e.querySelectorAll(`[data-month]`).forEach(e=>e.addEventListener(`click`,()=>{let[r,i]=t.month.split(`-`).map(Number),a=new Date(r,i-1+Number(e.dataset.month),1,12);t.month=`${a.getFullYear()}-${String(a.getMonth()+1).padStart(2,`0`)}`,n()})),e.querySelectorAll(`[data-assign]`).forEach(e=>e.addEventListener(`change`,()=>r(()=>z(t,[e.dataset.assign],e.value||null)))),e.querySelectorAll(`[data-open-week]`).forEach(e=>e.addEventListener(`click`,()=>{t.tab=`week`,t.monday=e.dataset.openWeek,t.selectedId=null,t.error=``,n()}))}var xe=7,B=48,Se=15,V=15,H=420,U=1380,W=[`Lun`,`Mar`,`Mer`,`Gio`,`Ven`,`Sab`,`Dom`],Ce=[{study:!0,label:`Studio`},{study:!1,label:`Lezione o impegno`}],we=[{mins:30,label:`30m`},{mins:60,label:`1h`},{mins:90,label:`1h30`},{mins:120,label:`2h`},{mins:180,label:`3h`}],Te=[`#4a78d0`,`#e0a0dc`,`#f4c6aa`,`#7fd6a0`,`#f2d35c`,`#ff7b7b`,`#5fd0d0`,`#a98bff`];function G(e){let[t,n]=e.split(`:`).map(Number);return t*60+n}function K(e){let t=Math.max(0,Math.min(1440,Math.round(e)));return`${String(Math.floor(t/60)).padStart(2,`0`)}:${String(t%60).padStart(2,`0`)}`}function q(e){return Math.round(e/Se)*Se}function J(e,t,n){return Math.max(t,Math.min(n,e))}function Y(e){return/^#[0-9a-fA-F]{6}$/.test(e||``)?e.toLowerCase():`#4a78d0`}function Ee(e){if(!/^#[0-9a-fA-F]{6}$/.test(e||``))return`#ffffff`;let t=parseInt(e.slice(1,3),16),n=parseInt(e.slice(3,5),16),r=parseInt(e.slice(5,7),16);return(t*299+n*587+r*114)/1e3>150?`#101a3a`:`#ffffff`}function X(){return(new Date().getDay()+6)%7}function De(e){return H+e/B*60}function Z(e){return(e-H)/60*B}function Oe(e,t,n){return`${K(e)}–${K(t)}${n?` · studio`:``}`}function Q(e){return W.flatMap((t,n)=>e.schedule.blocksOn(j(e,n)))}function ke(e){return e.monday===T(m())?X():-1}function Ae(e){let t=e.map(e=>({block:e,a:Math.max(e.start_minutes,H),end:Math.min(e.end_minutes,U)})).filter(e=>e.end>e.a).sort((e,t)=>e.a-t.a||t.end-e.end),n=new Map,r=[],i=-1,a=()=>{if(!r.length)return;let e=[];for(let t of r){let n=e.findIndex(e=>e<=t.a);n===-1?(n=e.length,e.push(t.end)):e[n]=t.end,t.col=n}let t=e.length;for(let e of r)n.set(String(e.block.id),{col:e.col,totalCols:t});r=[],i=-1};for(let e of t)r.length&&e.a>=i&&a(),r.push(e),i=Math.max(i,e.end);return a(),n}async function je(e){e.innerHTML=`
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
  `;let n=e.querySelector(`#tt-status`),i=e.querySelector(`#tt-body`),a=e.querySelector(`#tt-add-quick`);try{let e=await o();if(!e){n.textContent=`Prima crea l’anno accademico dalla Home.`;return}let s=await _(e.id);n.textContent=`${s.name} · Anno accademico ${e.label}`;let[c,l,u,f,p,h,g]=await Promise.all([S(s.id),y(),d(),t(),r(),x(),b()]);if(!i.isConnected)return;let v={semesterId:s.id,subjects:c,blocks:l,weeks:u,plan:f,days:p,periods:g,schedule:null,tab:`week`,monday:T(m()),scope:`all`,until:[...ee(h,m()).values()].sort().at(-1)||``,newModel:!1,openTool:null,message:``,month:m().slice(0,7),queue:Promise.resolve(),copies:new Map,selectedId:null,draft:{title:``,subject_id:null,color:`#4a78d0`,days:[X()],start_minutes:540,end_minutes:600,is_study:!0},focusTitleOnDraw:!1,error:``},C=(e={},t=!0)=>{let n=e.day_of_week==null?v.draft.days:[e.day_of_week];if(!n.length||n.some(e=>!N(v,e))){v.error=n.length?`Prima scegli un modello per questa settimana.`:`Scegli almeno un giorno.`,$(i,v,C);return}let r=e.is_study??v.draft.is_study,a=J(e.start_minutes??v.draft.start_minutes,0,1425),o=J(e.end_minutes??v.draft.end_minutes,a+V,1440),s=e.subject_id===void 0?v.draft.subject_id:e.subject_id,c=v.subjects.find(e=>e.id===s),l=(e.title??v.draft.title??``).trim();return v.run(async()=>{let i=await ce(v,n,{start_minutes:a,end_minutes:o,title:l||c?.name||(r?`Studio`:`Impegno`),color:Y(e.color??(c?.color||v.draft.color)),subject_id:s,is_study:r});v.draft.title=``,v.selectedId=i.length===1?i[0].id:null,v.focusTitleOnDraw=t&&i.length===1&&!l&&!c})};a.onclick=()=>C({},!0),$(i,v,C);let w=()=>{i.isConnected?!document.hidden&&!i.contains(document.activeElement)&&$(i,v,C):document.removeEventListener(`visibilitychange`,w)};document.addEventListener(`visibilitychange`,w);let E=e=>{if(!i.isConnected)window.removeEventListener(`keydown`,E);else if(e.key===`Escape`&&v.selectedId!=null)v.selectedId=null,$(i,v,C);else if((e.key===`Delete`||e.key===`Backspace`)&&v.selectedId!=null&&![`INPUT`,`TEXTAREA`,`SELECT`].includes(document.activeElement?.tagName)){let t=v.blocks.find(e=>String(e.id)===String(v.selectedId));if(!t||v.tab!==`week`)return;e.preventDefault(),v.run(()=>le(v,t))}};window.addEventListener(`keydown`,E)}catch(e){n.textContent=`Errore: `+e.message}}function Me(e,t){if(D(e.periods,j(e,t)))return`vacanza`;let n=e.schedule.studyMinutesOn(j(e,t));return n?`${A(n)}<i> studio</i>`:`–`}function Ne(e){let t=new Date,n=ke(e),r=t.getHours()*60+t.getMinutes(),i=Array.from({length:17},(e,t)=>{let n=xe+t;return`<span style="top:${t*B}px">${String(n).padStart(2,`0`)}</span>`}).join(``),a=e.mobileDay??X(),o=W.map((t,r)=>`<div class="${r===n?`today`:``}${r===a?` is-focus`:``}" data-day-head="${r}" role="button" tabindex="0" aria-pressed="${r===a}">
        ${t} ${Number(j(e,r).slice(8))}
        <small>${Me(e,r)}</small>
        ${M(e,r)?`<button type="button" class="tt-day-only" data-attach-day="${r}" data-saves title="Questo giorno è diverso dal modello. Tocca per tornare al modello">diverso ↺</button>`:``}
      </div>`).join(``),c=Q(e);return`
    <div class="tt-grid-wrap" id="tt-grid-wrap" data-focus-day="${a}">
      <div class="sh">
        <div></div>
        ${o}
      </div>
      <div class="sb">
        <div class="sl" style="height:768px">${i}</div>
        ${W.map((t,i)=>{let a=!N(e,i),o=c.filter(e=>e.day_of_week===i),l=Ae(o),u=o.map(t=>{let n=Math.max(t.start_minutes,H),r=Math.min(t.end_minutes,U);if(r<=n)return``;let i=Z(n),o=Math.max(18,Z(r)-i-1),c=Y(t.color),u=Ee(c),d=l.get(String(t.id))||{col:0,totalCols:1},f=d.col/d.totalCols*100,p=100/d.totalCols,m=!a&&e.selectedId!=null&&String(t.id)===String(e.selectedId);return`
          <div
            class="bl${t.is_study?``:` is-other`}${m?` sel`:``}${o<30?` is-compact`:``}"
            data-block="${t.id}"
            ${a?``:`tabindex="0" role="button"`}
            aria-label="${s(t.title)} ${K(t.start_minutes)}-${K(t.end_minutes)}"
            style="top:${i}px;height:${o}px;left:calc(${f}% + 2px);width:calc(${p}% - 4px);--block:${c};background:${c};color:${u}"
          >
            <div class="bl-handle top" data-resize="top" title="Trascina per cambiare l'ora di inizio"></div>
            <div class="bl-content">
              <span class="bl-title">${s(t.title)}</span>
              <small class="bl-time">${Oe(t.start_minutes,t.end_minutes,t.is_study)}</small>
            </div>
            <div class="bl-handle bottom" data-resize="bottom" title="Trascina per allungare o accorciare"></div>
          </div>
        `}).join(``),d=i===n&&r>=H&&r<U?`<div class="nowl" style="top:${Z(r)}px"></div>`:``;return`<div class="scol${i===n?` today`:``}${a?` is-locked`:``}" data-day="${i}" style="height:768px">${u}${d}</div>`}).join(``)}
      </div>
    </div>
  `}function Pe(e,t){let n=!!e,r=e||t.draft,i=Y(r.color),a=Math.max(V,r.end_minutes-r.start_minutes),o=[...new Set([...Te,...t.subjects.map(e=>Y(e.color)).filter(Boolean)])].slice(0,10),c=`
    <div class="tt-chips">
      <button
        type="button"
        class="ghost tt-chip${r.subject_id?``:` active`}"
        data-pick-subject=""
      >Personale</button>
      ${t.subjects.map(e=>{let t=r.subject_id===e.id,n=Y(e.color);return`
            <button
              type="button"
              class="ghost tt-chip${t?` active`:``}"
              data-pick-subject="${e.id}"
              style="--chip-c:${n}"
            >
              <span class="dot" style="background:${n}"></span>
              <span>${s(e.name)}</span>
            </button>
          `}).join(``)}
    </div>
  `,l=r=>n?e.day_of_week===r:t.draft.days.includes(r),u=`
    <div class="tt-day-pills" role="group" aria-label="Giorno della settimana">
      ${W.map((r,i)=>`
          <button
            type="button"
            class="ghost tt-pill${l(i)?` active`:``}"
            data-pick-day="${i}"
            aria-pressed="${l(i)}"
            ${(n?P(t,e,i):N(t,i))?``:`disabled`}
          >${r}</button>
        `).join(``)}
    </div>
  `,d=`
    <div class="tt-dur-pills">
      ${we.map(e=>`
          <button
            type="button"
            class="ghost tt-pill${a===e.mins?` active`:``}"
            data-pick-dur="${e.mins}"
          >${e.label}</button>
        `).join(``)}
    </div>
  `,f=`
    <div class="tt-kind-pills" role="group" aria-label="Tipo di blocco">
      ${Ce.map(e=>`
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
          ${c}
        </div>

        <div class="tt-field-group">
          <label class="sub-field-lbl" for="tt-title-input">Titolo</label>
          <input
            id="tt-title-input"
            type="text"
            data-field="title"
            value="${s(r.title)}"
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
            <input type="time" step="900" data-field="start_minutes" value="${K(r.start_minutes)}" aria-label="Inizio" />
            <span class="muted">→</span>
            <input type="time" step="900" data-field="end_minutes" value="${K(r.end_minutes)}" aria-label="Fine" />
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
  `}function Fe(e,t){let n=e.closest(`.tt-page`),r=n?.querySelector(`#tt-stats`);if(!r)return;let i=t.tab===`week`;if(r.hidden=!i,n.querySelector(`#tt-add-quick`).hidden=!i||!W.some((e,n)=>N(t,n)),!i)return;let a=Q(t),o=a.filter(e=>!e.is_study).reduce((e,t)=>e+t.end_minutes-t.start_minutes,0),s=a.filter(e=>e.is_study&&!D(t.periods,j(t,e.day_of_week))),c=new Set(s.map(e=>e.day_of_week)).size;r.innerHTML=`
    <span><strong>${A(ne(s))}</strong> di studio</span>
    <span><strong>${A(o)}</strong> di lezioni e impegni</span>
    <span><strong>${7-c}</strong> ${7-c==1?`giorno`:`giorni`} senza studio</span>
  `}function Ie(e){let t=Q(e).filter(e=>e.end_minutes<=H||e.start_minutes>=U);return t.length?`<p class="tt-hidden-blocks"><span class="muted">Fuori dalla griglia:</span> ${t.map(t=>{let n=`${W[t.day_of_week]} ${K(t.start_minutes)}–${K(t.end_minutes)} ${s(t.title)}`;return N(e,t.day_of_week)?`<button type="button" class="ghost tt-pill" data-select-block="${t.id}">${n}</button>`:`<span>${n}</span>`}).join(` `)}</p>`:``}function $(e,t,n){t.schedule=re(t),Fe(e,t),C(`orario`,t);let r=()=>$(e,t,n),i=r=>(e.querySelectorAll(`[data-saves]`).forEach(e=>e.disabled=!0),t.queue=t.queue.then(async()=>{t.error=``,t.message=``;try{await r()}catch(e){t.error=`Errore: `+e.message}e.isConnected&&$(e,t,n)}),t.queue);t.run=i;let a=`
    ${t.error?`<p class="muted tt-err" role="alert">${s(t.error)}</p>`:``}
    ${t.message?`<p class="tt-msg" role="status">${s(t.message)}</p>`:``}
    <div class="tt-tabs" role="group" aria-label="Vista dell'orario">
      <button type="button" class="ghost tt-tab${t.tab===`week`?` active`:``}" data-tab="week" aria-pressed="${t.tab===`week`}">Settimana</button>
      <button type="button" class="ghost tt-tab${t.tab===`month`?` active`:``}" data-tab="month" aria-pressed="${t.tab===`month`}">Mese</button>
    </div>`,o=()=>e.querySelectorAll(`[data-tab]`).forEach(e=>e.addEventListener(`click`,()=>{t.tab=e.dataset.tab,t.selectedId=null,t.error=``,t.message=``,t.tab===`month`&&(t.month=j(t,3).slice(0,7)),r()}));if(t.tab===`month`){t.selectedId=null,e.innerHTML=a+ye(t),o(),be(e,t,{redraw:r,run:i});return}let c=t.selectedId==null?null:t.blocks.find(e=>String(e.id)===String(t.selectedId))||null;c&&(t.mobileDay=c.day_of_week);let l=W.map((e,t)=>t).filter(e=>N(t,e));if(t.draft.days=t.draft.days.filter(e=>l.includes(e)),e.innerHTML=`
    ${a}
    ${pe(t)}
    ${he(t)}
    <div class="tt-layout">
      <section class="card tt-grid-card">
        <div class="tt-grid-hint">
          <span><span class="tt-hint-phone">Tocca un giorno per vederlo · </span>${l.length?`Trascina sul vuoto per creare · Trascina un blocco per spostarlo · Tocca un blocco per modificarlo`:`Scegli un modello per iniziare`}</span>
          <span class="tt-legend"><i></i> studio <i class="is-other"></i> lezioni e impegni</span>
        </div>
        ${Ie(t)}
        ${Ne(t)}
      </section>
      <aside class="tt-sidebar">
        ${l.length?Pe(c,t):``}
        ${c?``:ge(t)}
      </aside>
    </div>
  `,o(),_e(e,t,{redraw:r,run:i}),e.querySelectorAll(`[data-select-block]`).forEach(e=>e.addEventListener(`click`,()=>{t.selectedId=e.dataset.selectBlock,r()})),t.focusTitleOnDraw){t.focusTitleOnDraw=!1;let n=e.querySelector(`#tt-title-input`);n&&(n.focus(),n.select())}Le(e,t,n),Re(e,t,c,n)}function Le(e,t,n){let r=e.querySelector(`#tt-grid-wrap`);if(!r)return;let i=[...r.querySelectorAll(`.scol[data-day]`)],a=[...r.querySelectorAll(`[data-day-head]`)],o=()=>{i.forEach(e=>e.classList.remove(`drop-target`)),a.forEach(e=>e.classList.remove(`drop-target`))},c=e=>{o(),i[e]?.classList.add(`drop-target`),a[e]?.classList.add(`drop-target`)},l=e=>{let t=i.map((e,t)=>({i:t,r:e.getBoundingClientRect()})).filter(e=>e.r.width>0);for(let{i:n,r}of t)if(e>=r.left&&e<=r.right)return n;return t.length?e<t[0].r.left?t[0].i:t[t.length-1].i:0},u=e=>{t.mobileDay=e,r.dataset.focusDay=String(e),a.forEach((t,n)=>{t.classList.toggle(`is-focus`,n===e),t.setAttribute(`aria-pressed`,String(n===e))})};a.forEach((e,t)=>{e.addEventListener(`click`,()=>u(t)),e.addEventListener(`keydown`,n=>{n.target===e&&(n.key===`Enter`||n.key===` `)&&(n.preventDefault(),u(t))})}),r.querySelectorAll(`[data-block]`).forEach(r=>{r.addEventListener(`keydown`,i=>{(i.key===`Enter`||i.key===` `)&&(i.preventDefault(),t.selectedId=r.dataset.block,t.error=``,$(e,t,n))})});let d=!1;r.addEventListener(`pointerdown`,r=>{if(r.button!==0&&r.pointerType===`mouse`)return;let a=r.target.closest(`[data-resize]`),u=r.target.closest(`[data-block]`);if(r.target.closest(`.scol.is-locked`))return;if(a&&u){let i=t.blocks.find(e=>String(e.id)===String(u.dataset.block));if(!i)return;r.preventDefault(),r.stopPropagation();let o=a.dataset.resize,s=i.start_minutes,c=i.end_minutes,l=s,f=c,p=r.clientY,m=u.querySelector(`.bl-time`);u.classList.add(`is-interacting`),document.body.classList.add(`tt-resizing`);let h=e=>{let t=(e.clientY-p)/B*60;o===`bottom`?f=J(q(c+t),s+V,U):l=J(q(s+t),H,c-V);let n=Z(l),r=Math.max(18,Z(f)-n-1);u.style.top=`${n}px`,u.style.height=`${r}px`,u.classList.toggle(`is-compact`,r<30),m&&(m.textContent=Oe(l,f,i.is_study))},g=()=>{window.removeEventListener(`pointermove`,h),window.removeEventListener(`pointerup`,v),window.removeEventListener(`pointercancel`,_),u.classList.remove(`is-interacting`),document.body.classList.remove(`tt-resizing`)},_=()=>{g(),$(e,t,n)},v=()=>{g(),d=!0,setTimeout(()=>{d=!1},50),l===s&&f===c?(t.selectedId=i.id,$(e,t,n)):t.run(()=>se(t,i,{start_minutes:l,end_minutes:f}))};window.addEventListener(`pointermove`,h),window.addEventListener(`pointerup`,v),window.addEventListener(`pointercancel`,_);return}if(u){let a=t.blocks.find(e=>String(e.id)===String(u.dataset.block));if(!a)return;r.preventDefault();let s=a.day_of_week,f=a.start_minutes,p=a.end_minutes,m=p-f,h=s,g=f,_=p,v=!1,y=r.clientX,b=r.clientY,x=u.querySelector(`.bl-time`),S=e=>{if(!v&&Math.hypot(e.clientX-y,e.clientY-b)<4)return;v||(v=!0,u.classList.add(`is-interacting`),document.body.classList.add(`tt-moving`),u.style.left=`2px`,u.style.width=`calc(100% - 4px)`);let n=l(e.clientX);n!==h&&i[n]&&P(t,a,n)&&(h=n,i[n].appendChild(u)),c(h);let r=(e.clientY-b)/B*60;g=J(q(f+r),H,U-m),_=g+m,u.style.top=`${Z(g)}px`,x&&(x.textContent=Oe(g,_,a.is_study))},C=()=>{window.removeEventListener(`pointermove`,S),window.removeEventListener(`pointerup`,w),window.removeEventListener(`pointercancel`,ee),u.classList.remove(`is-interacting`),document.body.classList.remove(`tt-moving`),o()},ee=()=>{C(),$(e,t,n)},w=()=>{C(),v&&(d=!0,setTimeout(()=>{d=!1},50)),v?(t.selectedId=a.id,h===s&&g===f&&_===p?$(e,t,n):t.run(()=>se(t,a,{day_of_week:h,start_minutes:g,end_minutes:_}))):(t.selectedId=a.id,t.error=``,$(e,t,n))};window.addEventListener(`pointermove`,S),window.addEventListener(`pointerup`,w),window.addEventListener(`pointercancel`,ee);return}let f=r.target.closest(`.scol[data-day]`);if(f&&r.pointerType===`mouse`){r.preventDefault();let e=Number(f.dataset.day),i=f.getBoundingClientRect(),a=J(q(De(r.clientY-i.top)),H,1365),l=a,u=J(a+60,a+V,U),p=!1,m=document.createElement(`div`),h=t.subjects.find(e=>e.id===t.draft.subject_id),g=Y(h?.color||t.draft.color),_=t.draft.title.trim()||h?.name||(t.draft.is_study?`Studio`:`Nuovo blocco`);m.className=`bl tt-draft`,m.style.background=g,m.style.color=Ee(g),m.innerHTML=`<div class="bl-content"><span class="bl-title">${s(_)}</span><small class="bl-time"></small></div>`;let v=()=>{let e=Z(l),t=Math.max(18,Z(u)-e-1);m.style.top=`${e}px`,m.style.height=`${t}px`,m.querySelector(`.bl-time`).textContent=`${K(l)}–${K(u)}`},y=r.clientY,b=t=>{if(!p&&Math.abs(t.clientY-y)>=8&&(p=!0,f.appendChild(m),c(e)),!p)return;let n=J(q(De(t.clientY-i.top)),H,U);n>=a?(l=a,u=J(Math.max(a+V,n),435,U)):(l=J(n,H,a-V),u=a),v()},x=()=>{window.removeEventListener(`pointermove`,b),window.removeEventListener(`pointerup`,C),window.removeEventListener(`pointercancel`,S),m.remove(),o()},S=()=>x(),C=()=>{x(),d=!0,setTimeout(()=>{d=!1},50),n({day_of_week:e,start_minutes:l,end_minutes:u})};window.addEventListener(`pointermove`,b),window.addEventListener(`pointerup`,C),window.addEventListener(`pointercancel`,S)}}),r.addEventListener(`click`,e=>{if(d||e.target.closest(`[data-block]`))return;let t=e.target.closest(`.scol[data-day]`);if(!t||t.classList.contains(`is-locked`))return;let r=Number(t.dataset.day),i=t.getBoundingClientRect(),a=J(q(De(e.clientY-i.top)),H,1365);n({day_of_week:r,start_minutes:a,end_minutes:J(a+60,a+V,U)})})}function Re(e,t,n,r){let i=e.querySelector(`#tt-panel`);if(!i)return;let a=!!n,o=i=>{a?t.run(()=>se(t,n,i)):(Object.assign(t.draft,i),$(e,t,r))},s=e=>{let t=E(e);return t===null?{title:e}:{title:e,is_study:t}},c=()=>i.querySelectorAll(`[data-pick-study]`).forEach(e=>{let n=!!e.dataset.pickStudy===t.draft.is_study;e.classList.toggle(`active`,n),e.setAttribute(`aria-pressed`,String(n))}),l=i.querySelector(`[data-field="title"]`);l&&(l.addEventListener(`input`,r=>{if(!a){t.draft.title=r.target.value;return}let i=r.target.value.trim()||`Senza nome`,o=e.querySelector(`[data-block="${n.id}"] .bl-title`);o&&(o.textContent=i)}),l.addEventListener(`change`,e=>{let r=e.target.value.trim();a?(r||`Senza nome`)!==n.title&&o(s(r||`Senza nome`)):(Object.assign(t.draft,s(r)),c())}),l.addEventListener(`keydown`,e=>{e.key===`Enter`&&(e.preventDefault(),l.blur(),a||r())})),i.querySelector(`[data-field="color"]`)?.addEventListener(`change`,e=>{o({color:e.target.value})}),i.querySelectorAll(`[data-pick-color]`).forEach(e=>e.addEventListener(`click`,()=>{o({color:e.dataset.pickColor})})),i.querySelectorAll(`[data-pick-subject]`).forEach(e=>e.addEventListener(`click`,()=>{let r=e.dataset.pickSubject||null,i=a?n:t.draft,s=t.subjects.find(e=>e.id===i.subject_id),c=t.subjects.find(e=>e.id===r),l={subject_id:r};if(c){l.color=Y(c.color);let e=(i.title||``).trim();(!e||e===`Nuovo`||e===`Nuovo blocco`||e===`Senza nome`||s&&e===s.name)&&(l.title=c.name)}else!a&&s&&i.title===s.name&&(l.title=``);o(l)})),i.querySelectorAll(`[data-pick-day]`).forEach(e=>e.addEventListener(`click`,()=>{let r=Number(e.dataset.pickDay);if(a){r!==n.day_of_week&&o({day_of_week:r});return}let{days:i}=t.draft;o({days:i.includes(r)?i.filter(e=>e!==r):[...i,r].sort()})})),i.querySelectorAll(`[data-pick-dur]`).forEach(e=>e.addEventListener(`click`,()=>{let r=Number(e.dataset.pickDur),i=(a?n:t.draft).start_minutes,s=i+r;s>U&&(s=U,i=Math.max(H,s-r)),o({start_minutes:i,end_minutes:s})})),i.querySelectorAll(`[data-pick-study]`).forEach(e=>e.addEventListener(`click`,()=>{o({is_study:!!e.dataset.pickStudy})})),i.querySelector(`[data-field="start_minutes"]`)?.addEventListener(`blur`,e=>{let r=a?n:t.draft;if(!e.target.value||G(e.target.value)===r.start_minutes)return;let i=J(G(e.target.value),0,1425),s=r.end_minutes;s<=i&&(s=Math.min(1440,i+60)),s<=i||o({start_minutes:i,end_minutes:s})}),i.querySelector(`[data-field="end_minutes"]`)?.addEventListener(`blur`,e=>{let r=a?n:t.draft;if(!e.target.value||G(e.target.value)===r.end_minutes)return;let i=J(G(e.target.value),V,1440),s=r.start_minutes;i<=s&&(s=Math.max(0,i-60)),i<=s||o({start_minutes:s,end_minutes:i})}),i.querySelector(`#tt-create-submit`)?.addEventListener(`click`,()=>{r({},!1)}),i.querySelector(`[data-action="duplicate"]`)?.addEventListener(`click`,()=>{if(!n)return;let e=n.end_minutes-n.start_minutes,i=n.day_of_week,a=n.end_minutes,o=a+e;o>U&&(P(t,n,(i+1)%7)&&(i=(i+1)%7),a=n.start_minutes,o=n.end_minutes),r({day_of_week:i,start_minutes:a,end_minutes:o,title:n.title,color:n.color,subject_id:n.subject_id,is_study:n.is_study},!1)}),i.querySelector(`[data-action="delete"]`)?.addEventListener(`click`,()=>{t.run(()=>le(t,n))}),i.querySelector(`[data-action="close"]`)?.addEventListener(`click`,()=>{t.selectedId=null,$(e,t,r)})}export{je as renderTimetable};