import{An as e,Bn as t,Ct as n,D as r,Dt as i,E as a,Et as o,G as s,Hn as c,J as l,Jt as u,Kn as d,O as f,T as p,Tt as m,U as h,Vn as g,W as _,Y as v,it as y,qt as b,st as x,ut as S}from"./index-DjBAoi4e.js";import{n as C}from"./scene-CnOH7x2a.js";import{i as w}from"./exams-9uVs3h_n.js";import{a as T,c as E,i as D,l as ee,n as O,o as k,r as te,s as ne,t as A}from"./format-DKJftGRI.js";import{t as j}from"./confirm-CMwkx4QW.js";var M=(e,n)=>t(e.monday,n),re=e=>e.schedule.weekIdOn(e.monday);function N(e,t){return e.schedule.customDay(M(e,t))}function P(e,t){return e.scope===`day`||!!(N(e,t)||re(e))}function F(e,t,n){return e.scope===`day`||!!N(e,n)==!!t.day_id}function I(e,t){let n=N(e,t);return n?{week_id:null,day_id:n.id}:{week_id:re(e),day_id:null}}var ie=({subject_id:e,day_of_week:t,start_minutes:n,end_minutes:r,title:i,color:a,is_study:o})=>({subject_id:e,day_of_week:t,start_minutes:n,end_minutes:r,title:i,color:a,is_study:o});function ae(e){e.schedule=te(e)}async function L(e,t){if(N(e,t))return;let n=M(e,t),r=e.schedule.blocksOn(n),i=await a(n);try{let t=r.map(()=>crypto.randomUUID()),a=await p(e.semesterId,r.map((e,n)=>({...ie(e),id:t[n],day_id:i.id})));r.forEach((r,i)=>e.copies.set(`${n} ${r.id}`,a.find(e=>e.id===t[i]))),e.days.push(i),e.blocks.push(...a),ae(e)}catch(e){throw await _(i.id).catch(()=>{}),e}}async function oe(e,t){if(e.scope!==`day`||t.day_id)return t;let n=`${M(e,t.day_of_week)} ${t.id}`;return await L(e,t.day_of_week),e.copies.get(n)}async function R(e,t,n){let r=await oe(e,t);e.selectedId=r.id;let i=n.day_of_week!==void 0&&n.day_of_week!==r.day_of_week;i&&e.scope===`day`&&await L(e,n.day_of_week);let a=i?{...n,...I(e,n.day_of_week)}:n;Object.assign(r,await b(r.id,a))}async function se(e,t,n){if(e.scope===`day`)for(let n of t)await L(e,n);let r=await p(e.semesterId,t.map(t=>({...n,day_of_week:t,...I(e,t)})));return e.blocks.push(...r),r}async function ce(e,t){let n=await oe(e,t);await h([n.id]),e.blocks=e.blocks.filter(e=>e.id!==n.id),e.selectedId=null}async function le(e,t,n){let r=e.schedule.blocksOn(M(e,t)).map(ie);for(let t of n){e.scope===`day`&&await L(e,t);let n=e.schedule.blocksOn(M(e,t)).map(e=>e.id),i=await p(e.semesterId,r.map(n=>({...n,day_of_week:t,...I(e,t)})));e.blocks.push(...i),await h(n),e.blocks=e.blocks.filter(e=>!n.includes(e.id)),ae(e)}}async function ue(e,t){let n=N(e,t);await _(n.id),e.days=e.days.filter(e=>e.id!==n.id),e.blocks=e.blocks.filter(e=>e.day_id!==n.id)}function de(e,t){return e.weeks.map(e=>`<option value="${e.id}" ${e.id===t?`selected`:``}>${d(e.name)}</option>`).join(``)}var z=e=>e.weeks.find(t=>t.id===e.schedule.weekIdOn(e.monday))||null;async function B(e,t,n){await f(t,n),e.plan=await o()}function fe(e){let n=z(e),r=(t,n)=>`<button type="button" class="ghost tt-pill${e.scope===t?` active`:``}" data-scope="${t}" aria-pressed="${e.scope===t}">${n}</button>`;return`
    <section class="card tt-weekbar">
      <div class="tt-weekbar-row">
        <button type="button" class="ghost" data-go="-7" aria-label="Settimana precedente">‹</button>
        <h2>${O(e.monday)}</h2>
        <button type="button" class="ghost" data-go="7" aria-label="Settimana successiva">›</button>
        ${e.monday===k(g())?``:`<button type="button" class="ghost day-mini-btn" data-go="0">Oggi</button>`}
        <label class="tt-model">Modello
          <select data-model data-saves aria-label="Modello di questa settimana">
            <option value="">Nessuno</option>
            ${de(e,n?.id)}
            <option value="new">+ Nuovo modello…</option>
          </select>
        </label>
        ${n?`<form class="tt-until" id="tt-until">
                 <label>Ripeti fino al <input type="date" name="until" min="${e.monday}" value="${e.until>e.monday?e.until:t(e.monday,6)}" required /></label>
                 <button type="submit" class="ghost" data-saves>Applica</button>
               </form>`:``}
      </div>
      ${e.newModel?`<form class="tt-weekbar-row tt-week-form" id="tt-week-form">
               <input type="text" name="name" placeholder="Nome, es. Sessione esami" aria-label="Nome del modello" required maxlength="60" />
               <select name="from" aria-label="Da cosa partire">
                 <option value="">Parti da vuoto</option>
                 ${e.weeks.map(e=>`<option value="${e.id}">Copia di ${d(e.name)}</option>`).join(``)}
               </select>
               <button type="submit" data-saves>Crea e usa in questa settimana</button>
               <button type="button" class="ghost" data-new-cancel>Annulla</button>
             </form>`:``}
      ${n?`<div class="tt-weekbar-row" role="group" aria-label="Quanto valgono le modifiche">
               <span class="tt-scope-lbl">Quando modifico, cambia:</span>
               ${r(`all`,`Ogni settimana «${d(n.name)}»`)}
               ${r(`day`,`Solo quel giorno`)}
             </div>`:e.newModel?``:`<p class="tt-empty">Questa settimana è vuota. ${e.weeks.length?`Scegli un modello qui sopra`:`Crea un modello`} per riempirla.</p>`}
    </section>`}function pe(e){let t=e.schedule.weekIdOn(e.monday);return e.blocks.filter(n=>{let r=N(e,n.day_of_week),i=n.day_id?r?.id===n.day_id:t&&n.week_id===t,a=D(n.title);return i&&!n.subject_id&&a!==null&&a!==n.is_study})}function me(t){let n=pe(t);return n.length?`
    <div class="tt-notice" role="status">
      <p><strong>Controlla il tipo:</strong> ${n.map(t=>`${e[t.day_of_week]} ${d(t.title)} ${t.is_study?`conta come studio`:`non conta come studio`}`).join(` · `)}</p>
      <button type="button" data-fix-kind data-saves>Correggi</button>
    </div>`:``}function he(t){let n=e.map((e,t)=>({d:e,i:t})).filter(({i:e})=>P(t,e)),r=z(t),i=n.some(({i:e})=>e===t.copyFrom)?t.copyFrom:n[0]?.i??0;return`
    ${n.length?`<details class="card tt-tools" data-tool="copy" ${t.openTool===`copy`?`open`:``}>
             <summary>Copia un giorno intero</summary>
             <form id="tt-copy-day">
               <label>Copia <select name="from">${n.map(({d:e,i:t})=>`<option value="${t}" ${t===i?`selected`:``}>${e}</option>`).join(``)}</select> su</label>
               <div class="tt-copy-days">${n.map(({d:e,i:t})=>`<label class="tt-check"><input type="checkbox" name="to" value="${t}" /> ${e}</label>`).join(``)}</div>
               <button type="submit" data-saves>Copia</button>
             </form>
           </details>`:``}
    ${r?`<details class="card tt-tools" data-tool="model" ${t.openTool===`model`?`open`:``}>
             <summary>Modello «${d(r.name)}»</summary>
             <form id="tt-rename">
               <input type="text" name="name" value="${d(r.name)}" aria-label="Nome del modello" required maxlength="60" />
               <button type="submit" class="ghost" data-saves>Rinomina</button>
             </form>
             <button type="button" class="ghost sub-danger-btn" data-model-delete data-saves>Elimina modello</button>
           </details>`:``}`}function ge(n,i,{redraw:a,run:o}){let c=z(i),l=(e,t,r)=>n.querySelectorAll(e).forEach(e=>e.addEventListener(t,t=>r(t,e)));l(`[data-go]`,`click`,(e,n)=>{let r=Number(n.dataset.go);i.monday=r?t(i.monday,r):k(g()),i.selectedId=null,i.newModel=!1,i.error=``,a()}),l(`[data-scope]`,`click`,(e,t)=>{i.scope=t.dataset.scope,a()}),l(`[data-model]`,`change`,(e,t)=>{t.value===`new`?(i.newModel=!0,a(),n.querySelector(`#tt-week-form [name="name"]`)?.focus()):(i.selectedId=null,o(()=>B(i,[i.monday],t.value||null)))}),l(`[data-new-cancel]`,`click`,()=>{i.newModel=!1,a()}),l(`#tt-week-form`,`submit`,(e,t)=>{e.preventDefault();let n=t.name.value.trim();if(!n)return;let a=i.blocks.filter(e=>t.from.value&&e.week_id===t.from.value);o(async()=>{let e=Math.max(-1,...i.weeks.map(e=>e.position))+1,t=await r({name:n,position:e});i.weeks.push(t),i.newModel=!1,i.scope=`all`,i.selectedId=null,i.blocks.push(...await p(i.semesterId,a.map(e=>({...ie(e),week_id:t.id})))),await B(i,[i.monday],t.id)})}),l(`#tt-until`,`submit`,async(e,t)=>{e.preventDefault();let n=t.until.value,r=ne(i.monday,n),a=r.filter(e=>{let t=i.schedule.weekIdOn(e);return t&&t!==c.id}).length;(!a||await j(`${a===1?`Una settimana usa`:`${a} settimane usano`} un altro modello. Vuoi sostituirlo con «${c.name}»?`,{ok:`Sostituisci`}))&&(i.until=n,o(async()=>{await B(i,r,c.id),i.message=`«${c.name}» vale ora per ${r.length===1?`questa settimana`:`${r.length} settimane, da ${O(r[0])} a ${O(r.at(-1))}`}.`}))}),l(`[data-fix-kind]`,`click`,()=>o(async()=>{for(let e of pe(i))Object.assign(e,await b(e.id,{is_study:D(e.title)}))})),l(`[data-attach-day]`,`click`,async(t,n)=>{let r=Number(n.dataset.attachDay);await j(`Annullare le modifiche di ${e[r]} e tornare al modello?`,{ok:`Torna al modello`})&&(i.selectedId=null,o(()=>ue(i,r)))}),l(`.tt-tools`,`toggle`,(e,t)=>{t.open?i.openTool=t.dataset.tool:i.openTool===t.dataset.tool&&(i.openTool=null)}),l(`#tt-copy-day`,`submit`,async(t,n)=>{t.preventDefault();let r=Number(n.from.value),a=[...n.querySelectorAll(`[name="to"]:checked`)].map(e=>Number(e.value)).filter(e=>e!==r);if(!a.length)return;let s=a.map(t=>e[t]).join(`, `);await j(`Sostituire i blocchi di ${s} con quelli di ${e[r]}?`,{ok:`Copia`})&&(i.copyFrom=r,i.selectedId=null,o(()=>le(i,r,a)))}),l(`#tt-rename`,`submit`,(e,t)=>{e.preventDefault();let n=t.name.value.trim();n&&o(async()=>Object.assign(c,await u(c.id,{name:n})))}),l(`[data-model-delete]`,`click`,async()=>{let e=i.plan.filter(e=>e.week_id===c.id).length;await j(`Eliminare il modello «${c.name}» con tutti i suoi blocchi? ${e===1?`La settimana che lo usa resterà vuota`:`Le ${e} settimane che lo usano resteranno vuote`}.`)&&o(async()=>{await s(c.id),i.weeks=i.weeks.filter(e=>e.id!==c.id),i.blocks=i.blocks.filter(e=>e.week_id!==c.id),i.plan=i.plan.filter(e=>e.week_id!==c.id),i.selectedId=null})})}function _e(n,r,i){let{schedule:a}=n,o=g(),s=0,c=e.map((e,c)=>{let l=t(r,c),u=T(n.periods,l),d=u?0:a.studyMinutesOn(l),f=a.customDay(l),p=a.blocksOn(l).filter(e=>!e.is_study).length;s+=d;let m=[`tt-month-day`];return l===o&&m.push(`today`),l.slice(0,7)!==i&&m.push(`is-out`),f&&m.push(`is-custom`),`<span class="${m.join(` `)}" title="${e} ${Number(l.slice(8))}${u?`, vacanza`:``}${f?`, diverso dal modello`:``}${p?`, ${p} ${p===1?`impegno`:`impegni`}`:``}">
      <small>${Number(l.slice(8))}</small>
      <b>${u?`vac.`:d?A(d):`–`}</b>
    </span>`}).join(``),l=a.weekIdOn(r),u=O(r);return`
    <div class="tt-month-row">
      <div class="tt-month-week">
        <strong>${u}</strong>
        <select data-assign="${r}" data-saves aria-label="Modello per ${u}">
          <option value="">Nessun modello</option>
          ${de(n,l)}
        </select>
      </div>
      <button type="button" class="ghost tt-month-days" data-open-week="${r}" aria-label="Apri la settimana ${u}">${c}</button>
      <span class="tt-month-total"><strong>${A(s)}</strong> <small class="muted">di studio</small></span>
    </div>`}function ve(t){let[n,r]=t.month.split(`-`).map(Number),i=E(n,r-1);return`
    <section class="card tt-month">
      <div class="tt-month-nav">
        <button type="button" class="ghost" data-month="-1" aria-label="Mese precedente">‹</button>
        <h2>${c[r-1]} ${n}</h2>
        <button type="button" class="ghost" data-month="1" aria-label="Mese successivo">›</button>
      </div>
      <p class="muted tt-month-hint">Ogni giorno mostra le ore di studio. Tocca una settimana per aprirla e modificarla.</p>
      <div class="tt-month-row tt-month-head" aria-hidden="true">
        <span></span>
        <div class="tt-month-days">${e.map(e=>`<span>${e}</span>`).join(``)}</div>
        <span></span>
      </div>
      ${i.map(e=>_e(t,e,t.month)).join(``)}
    </section>`}function ye(e,t,{redraw:n,run:r}){e.querySelectorAll(`[data-month]`).forEach(e=>e.addEventListener(`click`,()=>{let[r,i]=t.month.split(`-`).map(Number),a=new Date(r,i-1+Number(e.dataset.month),1,12);t.month=`${a.getFullYear()}-${String(a.getMonth()+1).padStart(2,`0`)}`,n()})),e.querySelectorAll(`[data-assign]`).forEach(e=>e.addEventListener(`change`,()=>r(()=>B(t,[e.dataset.assign],e.value||null)))),e.querySelectorAll(`[data-open-week]`).forEach(e=>e.addEventListener(`click`,()=>{t.tab=`week`,t.monday=e.dataset.openWeek,t.selectedId=null,t.error=``,n()}))}var be=7,V=48,xe=15,H=15,U=420,W=1380,G=[`Lun`,`Mar`,`Mer`,`Gio`,`Ven`,`Sab`,`Dom`],Se=[{study:!0,label:`Studio`},{study:!1,label:`Lezione o impegno`}],Ce=[{mins:30,label:`30m`},{mins:60,label:`1h`},{mins:90,label:`1h30`},{mins:120,label:`2h`},{mins:180,label:`3h`}],we=[`#4a78d0`,`#e0a0dc`,`#f4c6aa`,`#7fd6a0`,`#f2d35c`,`#ff7b7b`,`#5fd0d0`,`#a98bff`];function K(e){let[t,n]=e.split(`:`).map(Number);return t*60+n}function q(e){let t=Math.max(0,Math.min(1440,Math.round(e)));return`${String(Math.floor(t/60)).padStart(2,`0`)}:${String(t%60).padStart(2,`0`)}`}function J(e){return Math.round(e/xe)*xe}function Y(e,t,n){return Math.max(t,Math.min(n,e))}function X(e){return/^#[0-9a-fA-F]{6}$/.test(e||``)?e.toLowerCase():`#4a78d0`}function Te(e){if(!/^#[0-9a-fA-F]{6}$/.test(e||``))return`#ffffff`;let t=parseInt(e.slice(1,3),16),n=parseInt(e.slice(3,5),16),r=parseInt(e.slice(5,7),16);return(t*299+n*587+r*114)/1e3>150?`#101a3a`:`#ffffff`}function Z(){return(new Date().getDay()+6)%7}function Ee(e){return U+e/V*60}function Q(e){return(e-U)/60*V}function De(e,t,n){return`${q(e)}–${q(t)}${n?` · studio`:``}`}function Oe(e){return G.flatMap((t,n)=>e.schedule.blocksOn(M(e,n)))}function ke(e){return e.monday===k(g())?Z():-1}function Ae(e){let t=e.map(e=>({block:e,a:Math.max(e.start_minutes,U),end:Math.min(e.end_minutes,W)})).filter(e=>e.end>e.a).sort((e,t)=>e.a-t.a||t.end-e.end),n=new Map,r=[],i=-1,a=()=>{if(!r.length)return;let e=[];for(let t of r){let n=e.findIndex(e=>e<=t.a);n===-1?(n=e.length,e.push(t.end)):e[n]=t.end,t.col=n}let t=e.length;for(let e of r)n.set(String(e.block.id),{col:e.col,totalCols:t});r=[],i=-1};for(let e of t)r.length&&e.a>=i&&a(),r.push(e),i=Math.max(i,e.end);return a(),n}async function je(e){e.innerHTML=`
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
  `;let t=e.querySelector(`#tt-status`),r=e.querySelector(`#tt-body`),a=e.querySelector(`#tt-add-quick`);try{let e=await l();if(!e){t.textContent=`Prima crea l’anno accademico dalla Home.`;return}let s=await v(e.id);t.textContent=`${s.name} · Anno accademico ${e.label}`;let[c,u,d,f,p,h,_]=await Promise.all([n(s.id),y(),i(),o(),m(),S(),x()]);if(!r.isConnected)return;let b={semesterId:s.id,subjects:c,blocks:u,weeks:d,plan:f,days:p,periods:_,schedule:null,tab:`week`,monday:k(g()),scope:`all`,until:[...w(h,g()).values()].sort().at(-1)||``,newModel:!1,openTool:null,message:``,month:g().slice(0,7),queue:Promise.resolve(),copies:new Map,selectedId:null,draft:{title:``,subject_id:null,color:`#4a78d0`,days:[Z()],start_minutes:540,end_minutes:600,is_study:!0},focusTitleOnDraw:!1,error:``},C=(e={},t=!0)=>{let n=e.day_of_week==null?b.draft.days:[e.day_of_week];if(!n.length||n.some(e=>!P(b,e))){b.error=n.length?`Prima scegli un modello per questa settimana.`:`Scegli almeno un giorno.`,$(r,b,C);return}let i=e.is_study??b.draft.is_study,a=Y(e.start_minutes??b.draft.start_minutes,0,1425),o=Y(e.end_minutes??b.draft.end_minutes,a+H,1440),s=e.subject_id===void 0?b.draft.subject_id:e.subject_id,c=b.subjects.find(e=>e.id===s),l=(e.title??b.draft.title??``).trim();return b.run(async()=>{let r=await se(b,n,{start_minutes:a,end_minutes:o,title:l||c?.name||(i?`Studio`:`Impegno`),color:X(e.color??(c?.color||b.draft.color)),subject_id:s,is_study:i});b.draft.title=``,b.selectedId=r.length===1?r[0].id:null,b.focusTitleOnDraw=t&&r.length===1&&!l&&!c})};a.onclick=()=>C({},!0),$(r,b,C);let T=()=>{r.isConnected?!document.hidden&&!r.contains(document.activeElement)&&$(r,b,C):document.removeEventListener(`visibilitychange`,T)};document.addEventListener(`visibilitychange`,T);let E=e=>{if(!r.isConnected)window.removeEventListener(`keydown`,E);else if(e.key===`Escape`&&b.selectedId!=null)b.selectedId=null,$(r,b,C);else if((e.key===`Delete`||e.key===`Backspace`)&&b.selectedId!=null&&![`INPUT`,`TEXTAREA`,`SELECT`].includes(document.activeElement?.tagName)){let t=b.blocks.find(e=>String(e.id)===String(b.selectedId));if(!t||b.tab!==`week`)return;e.preventDefault(),b.run(()=>ce(b,t))}};window.addEventListener(`keydown`,E)}catch(e){t.textContent=`Errore: `+e.message}}function Me(e,t){if(T(e.periods,M(e,t)))return`vacanza`;let n=e.schedule.studyMinutesOn(M(e,t));return n?`${A(n)}<i> studio</i>`:`–`}function Ne(e){let t=new Date,n=ke(e),r=t.getHours()*60+t.getMinutes(),i=Array.from({length:17},(e,t)=>{let n=be+t;return`<span style="top:${t*V}px">${String(n).padStart(2,`0`)}</span>`}).join(``),a=e.mobileDay??Z(),o=G.map((t,r)=>`<div class="${r===n?`today`:``}${r===a?` is-focus`:``}" data-day-head="${r}" role="button" tabindex="0" aria-pressed="${r===a}">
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
        ${G.map((t,i)=>{let a=!P(e,i),o=s.filter(e=>e.day_of_week===i),c=Ae(o),l=o.map(t=>{let n=Math.max(t.start_minutes,U),r=Math.min(t.end_minutes,W);if(r<=n)return``;let i=Q(n),o=Math.max(18,Q(r)-i-1),s=X(t.color),l=Te(s),u=c.get(String(t.id))||{col:0,totalCols:1},f=u.col/u.totalCols*100,p=100/u.totalCols,m=!a&&e.selectedId!=null&&String(t.id)===String(e.selectedId);return`
          <div
            class="bl${t.is_study?``:` is-other`}${m?` sel`:``}${o<30?` is-compact`:``}"
            data-block="${t.id}"
            ${a?``:`tabindex="0" role="button"`}
            aria-label="${d(t.title)} ${q(t.start_minutes)}-${q(t.end_minutes)}"
            style="top:${i}px;height:${o}px;left:calc(${f}% + 2px);width:calc(${p}% - 4px);--block:${s};background:${s};color:${l}"
          >
            <div class="bl-handle top" data-resize="top" title="Trascina per cambiare l'ora di inizio"></div>
            <div class="bl-content">
              <span class="bl-title">${d(t.title)}</span>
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
              <span>${d(e.name)}</span>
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
  `,f=`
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
            value="${d(r.title)}"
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
          ${p}
        </div>

        ${n?``:`<button type="button" id="tt-create-submit" data-saves>+ Aggiungi all'orario</button>`}
      </div>
    </section>
  `}function Fe(e,t){let n=e.closest(`.tt-page`),r=n?.querySelector(`#tt-stats`);if(!r)return;let i=t.tab===`week`;if(r.hidden=!i,n.querySelector(`#tt-add-quick`).hidden=!i||!G.some((e,n)=>P(t,n)),!i)return;let a=Oe(t),o=a.filter(e=>!e.is_study).reduce((e,t)=>e+t.end_minutes-t.start_minutes,0),s=a.filter(e=>e.is_study&&!T(t.periods,M(t,e.day_of_week))),c=new Set(s.map(e=>e.day_of_week)).size;r.innerHTML=`
    <span><strong>${A(ee(s))}</strong> di studio</span>
    <span><strong>${A(o)}</strong> di lezioni e impegni</span>
    <span><strong>${7-c}</strong> ${7-c==1?`giorno`:`giorni`} senza studio</span>
  `}function Ie(e){let t=Oe(e).filter(e=>e.end_minutes<=U||e.start_minutes>=W);return t.length?`<p class="tt-hidden-blocks"><span class="muted">Fuori dalla griglia:</span> ${t.map(t=>{let n=`${G[t.day_of_week]} ${q(t.start_minutes)}–${q(t.end_minutes)} ${d(t.title)}`;return P(e,t.day_of_week)?`<button type="button" class="ghost tt-pill" data-select-block="${t.id}">${n}</button>`:`<span>${n}</span>`}).join(` `)}</p>`:``}function $(e,t,n){t.schedule=te(t),Fe(e,t),C(`orario`,t);let r=()=>$(e,t,n),i=r=>(e.querySelectorAll(`[data-saves]`).forEach(e=>e.disabled=!0),t.queue=t.queue.then(async()=>{t.error=``,t.message=``;try{await r()}catch(e){t.error=`Errore: `+e.message}e.isConnected&&$(e,t,n)}),t.queue);t.run=i;let a=`
    ${t.error?`<p class="muted tt-err" role="alert">${d(t.error)}</p>`:``}
    ${t.message?`<p class="tt-msg" role="status">${d(t.message)}</p>`:``}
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
  `,o(),ge(e,t,{redraw:r,run:i}),e.querySelectorAll(`[data-select-block]`).forEach(e=>e.addEventListener(`click`,()=>{t.selectedId=e.dataset.selectBlock,r()})),t.focusTitleOnDraw){t.focusTitleOnDraw=!1;let n=e.querySelector(`#tt-title-input`);n&&(n.focus(),n.select())}Le(e,t,n),Re(e,t,s,n)}function Le(e,t,n){let r=e.querySelector(`#tt-grid-wrap`);if(!r)return;let i=[...r.querySelectorAll(`.scol[data-day]`)],a=[...r.querySelectorAll(`[data-day-head]`)],o=()=>{i.forEach(e=>e.classList.remove(`drop-target`)),a.forEach(e=>e.classList.remove(`drop-target`))},s=e=>{o(),i[e]?.classList.add(`drop-target`),a[e]?.classList.add(`drop-target`)},c=e=>{let t=i.map((e,t)=>({i:t,r:e.getBoundingClientRect()})).filter(e=>e.r.width>0);for(let{i:n,r}of t)if(e>=r.left&&e<=r.right)return n;return t.length?e<t[0].r.left?t[0].i:t[t.length-1].i:0},l=e=>{t.mobileDay=e,r.dataset.focusDay=String(e),a.forEach((t,n)=>{t.classList.toggle(`is-focus`,n===e),t.setAttribute(`aria-pressed`,String(n===e))})};a.forEach((e,t)=>{e.addEventListener(`click`,()=>l(t)),e.addEventListener(`keydown`,n=>{n.target===e&&(n.key===`Enter`||n.key===` `)&&(n.preventDefault(),l(t))})}),r.querySelectorAll(`[data-block]`).forEach(r=>{r.addEventListener(`keydown`,i=>{(i.key===`Enter`||i.key===` `)&&(i.preventDefault(),t.selectedId=r.dataset.block,t.error=``,$(e,t,n))})});let u=!1;r.addEventListener(`pointerdown`,r=>{if(r.button!==0&&r.pointerType===`mouse`)return;let a=r.target.closest(`[data-resize]`),l=r.target.closest(`[data-block]`);if(r.target.closest(`.scol.is-locked`))return;if(a&&l){let i=t.blocks.find(e=>String(e.id)===String(l.dataset.block));if(!i)return;r.preventDefault(),r.stopPropagation();let o=a.dataset.resize,s=i.start_minutes,c=i.end_minutes,d=s,f=c,p=r.clientY,m=l.querySelector(`.bl-time`);l.classList.add(`is-interacting`),document.body.classList.add(`tt-resizing`);let h=e=>{let t=(e.clientY-p)/V*60;o===`bottom`?f=Y(J(c+t),s+H,W):d=Y(J(s+t),U,c-H);let n=Q(d),r=Math.max(18,Q(f)-n-1);l.style.top=`${n}px`,l.style.height=`${r}px`,l.classList.toggle(`is-compact`,r<30),m&&(m.textContent=De(d,f,i.is_study))},g=()=>{window.removeEventListener(`pointermove`,h),window.removeEventListener(`pointerup`,v),window.removeEventListener(`pointercancel`,_),l.classList.remove(`is-interacting`),document.body.classList.remove(`tt-resizing`)},_=()=>{g(),$(e,t,n)},v=()=>{g(),u=!0,setTimeout(()=>{u=!1},50),d===s&&f===c?(t.selectedId=i.id,$(e,t,n)):t.run(()=>R(t,i,{start_minutes:d,end_minutes:f}))};window.addEventListener(`pointermove`,h),window.addEventListener(`pointerup`,v),window.addEventListener(`pointercancel`,_);return}if(l){let a=t.blocks.find(e=>String(e.id)===String(l.dataset.block));if(!a)return;r.preventDefault();let d=a.day_of_week,f=a.start_minutes,p=a.end_minutes,m=p-f,h=d,g=f,_=p,v=!1,y=r.clientX,b=r.clientY,x=l.querySelector(`.bl-time`),S=e=>{if(!v&&Math.hypot(e.clientX-y,e.clientY-b)<4)return;v||(v=!0,l.classList.add(`is-interacting`),document.body.classList.add(`tt-moving`),l.style.left=`2px`,l.style.width=`calc(100% - 4px)`);let n=c(e.clientX);n!==h&&i[n]&&F(t,a,n)&&(h=n,i[n].appendChild(l)),s(h);let r=(e.clientY-b)/V*60;g=Y(J(f+r),U,W-m),_=g+m,l.style.top=`${Q(g)}px`,x&&(x.textContent=De(g,_,a.is_study))},C=()=>{window.removeEventListener(`pointermove`,S),window.removeEventListener(`pointerup`,T),window.removeEventListener(`pointercancel`,w),l.classList.remove(`is-interacting`),document.body.classList.remove(`tt-moving`),o()},w=()=>{C(),$(e,t,n)},T=()=>{C(),v&&(u=!0,setTimeout(()=>{u=!1},50)),v?(t.selectedId=a.id,h===d&&g===f&&_===p?$(e,t,n):t.run(()=>R(t,a,{day_of_week:h,start_minutes:g,end_minutes:_}))):(t.selectedId=a.id,t.error=``,$(e,t,n))};window.addEventListener(`pointermove`,S),window.addEventListener(`pointerup`,T),window.addEventListener(`pointercancel`,w);return}let f=r.target.closest(`.scol[data-day]`);if(f&&r.pointerType===`mouse`){r.preventDefault();let e=Number(f.dataset.day),i=f.getBoundingClientRect(),a=Y(J(Ee(r.clientY-i.top)),U,1365),c=a,l=Y(a+60,a+H,W),p=!1,m=document.createElement(`div`),h=t.subjects.find(e=>e.id===t.draft.subject_id),g=X(h?.color||t.draft.color),_=t.draft.title.trim()||h?.name||(t.draft.is_study?`Studio`:`Nuovo blocco`);m.className=`bl tt-draft`,m.style.background=g,m.style.color=Te(g),m.innerHTML=`<div class="bl-content"><span class="bl-title">${d(_)}</span><small class="bl-time"></small></div>`;let v=()=>{let e=Q(c),t=Math.max(18,Q(l)-e-1);m.style.top=`${e}px`,m.style.height=`${t}px`,m.querySelector(`.bl-time`).textContent=`${q(c)}–${q(l)}`},y=r.clientY,b=t=>{if(!p&&Math.abs(t.clientY-y)>=8&&(p=!0,f.appendChild(m),s(e)),!p)return;let n=Y(J(Ee(t.clientY-i.top)),U,W);n>=a?(c=a,l=Y(Math.max(a+H,n),435,W)):(c=Y(n,U,a-H),l=a),v()},x=()=>{window.removeEventListener(`pointermove`,b),window.removeEventListener(`pointerup`,C),window.removeEventListener(`pointercancel`,S),m.remove(),o()},S=()=>x(),C=()=>{x(),u=!0,setTimeout(()=>{u=!1},50),n({day_of_week:e,start_minutes:c,end_minutes:l})};window.addEventListener(`pointermove`,b),window.addEventListener(`pointerup`,C),window.addEventListener(`pointercancel`,S)}}),r.addEventListener(`click`,e=>{if(u||e.target.closest(`[data-block]`))return;let t=e.target.closest(`.scol[data-day]`);if(!t||t.classList.contains(`is-locked`))return;let r=Number(t.dataset.day),i=t.getBoundingClientRect(),a=Y(J(Ee(e.clientY-i.top)),U,1365);n({day_of_week:r,start_minutes:a,end_minutes:Y(a+60,a+H,W)})})}function Re(e,t,n,r){let i=e.querySelector(`#tt-panel`);if(!i)return;let a=!!n,o=i=>{a?t.run(()=>R(t,n,i)):(Object.assign(t.draft,i),$(e,t,r))},s=e=>{let t=D(e);return t===null?{title:e}:{title:e,is_study:t}},c=()=>i.querySelectorAll(`[data-pick-study]`).forEach(e=>{let n=!!e.dataset.pickStudy===t.draft.is_study;e.classList.toggle(`active`,n),e.setAttribute(`aria-pressed`,String(n))}),l=i.querySelector(`[data-field="title"]`);l&&(l.addEventListener(`input`,r=>{if(!a){t.draft.title=r.target.value;return}let i=r.target.value.trim()||`Senza nome`,o=e.querySelector(`[data-block="${n.id}"] .bl-title`);o&&(o.textContent=i)}),l.addEventListener(`change`,e=>{let r=e.target.value.trim();a?(r||`Senza nome`)!==n.title&&o(s(r||`Senza nome`)):(Object.assign(t.draft,s(r)),c())}),l.addEventListener(`keydown`,e=>{e.key===`Enter`&&(e.preventDefault(),l.blur(),a||r())})),i.querySelector(`[data-field="color"]`)?.addEventListener(`change`,e=>{o({color:e.target.value})}),i.querySelectorAll(`[data-pick-color]`).forEach(e=>e.addEventListener(`click`,()=>{o({color:e.dataset.pickColor})})),i.querySelectorAll(`[data-pick-subject]`).forEach(e=>e.addEventListener(`click`,()=>{let r=e.dataset.pickSubject||null,i=a?n:t.draft,s=t.subjects.find(e=>e.id===i.subject_id),c=t.subjects.find(e=>e.id===r),l={subject_id:r};if(c){l.color=X(c.color);let e=(i.title||``).trim();(!e||e===`Nuovo`||e===`Nuovo blocco`||e===`Senza nome`||s&&e===s.name)&&(l.title=c.name)}else!a&&s&&i.title===s.name&&(l.title=``);o(l)})),i.querySelectorAll(`[data-pick-day]`).forEach(e=>e.addEventListener(`click`,()=>{let r=Number(e.dataset.pickDay);if(a){r!==n.day_of_week&&o({day_of_week:r});return}let{days:i}=t.draft;o({days:i.includes(r)?i.filter(e=>e!==r):[...i,r].sort()})})),i.querySelectorAll(`[data-pick-dur]`).forEach(e=>e.addEventListener(`click`,()=>{let r=Number(e.dataset.pickDur),i=(a?n:t.draft).start_minutes,s=i+r;s>W&&(s=W,i=Math.max(U,s-r)),o({start_minutes:i,end_minutes:s})})),i.querySelectorAll(`[data-pick-study]`).forEach(e=>e.addEventListener(`click`,()=>{o({is_study:!!e.dataset.pickStudy})})),i.querySelector(`[data-field="start_minutes"]`)?.addEventListener(`blur`,e=>{let r=a?n:t.draft;if(!e.target.value||K(e.target.value)===r.start_minutes)return;let i=Y(K(e.target.value),0,1425),s=r.end_minutes;s<=i&&(s=Math.min(1440,i+60)),s<=i||o({start_minutes:i,end_minutes:s})}),i.querySelector(`[data-field="end_minutes"]`)?.addEventListener(`blur`,e=>{let r=a?n:t.draft;if(!e.target.value||K(e.target.value)===r.end_minutes)return;let i=Y(K(e.target.value),H,1440),s=r.start_minutes;i<=s&&(s=Math.max(0,i-60)),i<=s||o({start_minutes:s,end_minutes:i})}),i.querySelector(`#tt-create-submit`)?.addEventListener(`click`,()=>{r({},!1)}),i.querySelector(`[data-action="duplicate"]`)?.addEventListener(`click`,()=>{if(!n)return;let e=n.end_minutes-n.start_minutes,i=n.day_of_week,a=n.end_minutes,o=a+e;o>W&&(F(t,n,(i+1)%7)&&(i=(i+1)%7),a=n.start_minutes,o=n.end_minutes),r({day_of_week:i,start_minutes:a,end_minutes:o,title:n.title,color:n.color,subject_id:n.subject_id,is_study:n.is_study},!1)}),i.querySelector(`[data-action="delete"]`)?.addEventListener(`click`,()=>{t.run(()=>ce(t,n))}),i.querySelector(`[data-action="close"]`)?.addEventListener(`click`,()=>{t.selectedId=null,$(e,t,r)})}export{je as renderTimetable};