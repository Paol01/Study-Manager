import{C as e,Ct as t,H as n,Jt as r,K as i,S as a,St as o,U as s,Ut as c,W as l,Wt as u,b as d,nt as f,q as p,w as m,x as h,xt as g,yt as _}from"./index-DLnmk3jv.js";import{d as v,f as y,n as b}from"./daily-Cu3jKPiZ.js";import{a as x,i as S,n as C,r as w,t as T}from"./timetable-B8Wqe3GK.js";import{r as E,t as D}from"./confirm-BXfZixQx.js";function O(e){let t=Math.floor(e/60),n=Math.round(e%60);return!t&&n?`${n}m`:n?`${t}h ${n}m`:`${t}h`}function k(e){let t=e=>`${Number(e.slice(8))} ${E[Number(e.slice(5,7))-1].slice(0,3).toLowerCase()}`;return`${t(e)} – ${t(v(e,6))}`}var A=(e,t)=>e.blocks.filter(e=>e.week_id===t),j=({subject_id:e,day_of_week:t,start_minutes:n,end_minutes:r,title:i,color:a,is_study:o})=>({subject_id:e,day_of_week:t,start_minutes:n,end_minutes:r,title:i,color:a,is_study:o});function ee(e){let t=e.weekForm,n=!t.id;return`
    <form class="tt-week-form" id="tt-week-form">
      <input type="text" name="name" value="${r(t.name)}" placeholder="Es. Sessione esami" aria-label="Nome della settimana tipo" required maxlength="60" />
      ${n&&e.weeks.length?`<select name="from" aria-label="Da cosa partire">
               <option value="">Parti da vuota</option>
               ${e.weeks.map(e=>`
                 <option value="${e.id}|all">Copia di ${r(e.name)}</option>
                 <option value="${e.id}|nolessons">Copia di ${r(e.name)}, senza lezioni</option>`).join(``)}
             </select>`:``}
      <button type="submit" data-saves>${n?`Crea`:`Salva`}</button>
      <button type="button" class="ghost" data-week-cancel>Annulla</button>
    </form>`}function M(e){let t=e.weeks.map(t=>{let n=t.id===e.view.weekId;return`<button type="button" class="ghost tt-week-chip${n?` active`:``}" data-week="${t.id}" aria-pressed="${n}">
        ${r(t.name)} <small>${O(x(A(e,t.id)))} di studio</small>
      </button>`}).join(``),n=e.view.weekId?`<span class="tt-week-actions">
         <button type="button" class="ghost day-mini-btn" data-week-rename>Rinomina</button>
         <button type="button" class="ghost day-mini-btn sub-danger-btn" data-week-delete data-saves>Elimina</button>
       </span>`:``;return`
    <section class="card tt-weeks">
      ${e.weeks.length?t:`<p class="muted">Crea la prima settimana tipo, poi assegnala alle settimane dal Mese.</p>`}
      ${e.weekForm?ee(e):`<button type="button" class="ghost" data-week-new>+ Nuova settimana</button>${n}`}
    </section>`}function te(t,n,{redraw:r,run:i}){let a=n.weeks.find(e=>e.id===n.view.weekId);t.querySelectorAll(`[data-week]`).forEach(e=>e.addEventListener(`click`,()=>{n.view={weekId:e.dataset.week},n.weekForm=null,n.selectedId=null,n.error=``,r()}));let o=e=>{n.weekForm=e,r(),t.querySelector(`#tt-week-form [name="name"]`)?.focus()};t.querySelector(`[data-week-new]`)?.addEventListener(`click`,()=>o({id:null,name:``})),t.querySelector(`[data-week-rename]`)?.addEventListener(`click`,()=>o({id:a.id,name:a.name})),t.querySelector(`[data-week-cancel]`)?.addEventListener(`click`,()=>{n.weekForm=null,r()}),t.querySelector(`#tt-week-form`)?.addEventListener(`submit`,t=>{t.preventDefault();let r=t.target.name.value.trim();if(!r)return;let[o,s]=(t.target.from?.value||``).split(`|`),{id:c}=n.weekForm;n.weekForm.name=r,i(async()=>{if(c){Object.assign(a,await u(c,{name:r})),n.weekForm=null;return}let t=Math.max(-1,...n.weeks.map(e=>e.position))+1,i=await e({name:r,position:t});n.weeks.push(i),n.view={weekId:i.id},n.selectedId=null,n.weekForm=null;let l=A(n,o).filter(e=>s===`all`||!e.subject_id||e.is_study);n.blocks.push(...await h(n.semesterId,l.map(e=>({...j(e),week_id:i.id}))))})}),t.querySelector(`[data-week-delete]`)?.addEventListener(`click`,async()=>{let e=n.plan.filter(e=>e.week_id===a.id).length,t=e?` È assegnata a ${e} ${e===1?`settimana, che resterà`:`settimane, che resteranno`} senza orario.`:``;await D(`Eliminare «${a.name}» con tutti i suoi blocchi?${t}`)&&i(async()=>{await l(a.id),n.weeks=n.weeks.filter(e=>e.id!==a.id),n.blocks=n.blocks.filter(e=>e.week_id!==a.id),n.plan=n.plan.filter(e=>e.week_id!==a.id),n.view={weekId:n.weeks[0]?.id??null},n.selectedId=null})})}function ne(e){return`
    <section class="card tt-days">
      <h2>Giorni</h2>
      <p class="muted">Un giorno personalizzato cambia da solo, senza toccare la settimana tipo.</p>
      <ul>${b.map((t,n)=>{let r=v(e.view.monday,n),i=e.schedule.customDay(r),a=e.schedule.studyMinutesOn(r);return`
      <li>
        <span><strong>${t} ${Number(r.slice(8))}</strong> <small class="muted">${a?`${O(a)} di studio`:`niente studio`}</small></span>
        <button type="button" class="ghost day-mini-btn" data-saves data-day-toggle="${r}">${i?`Torna alla settimana tipo`:`Personalizza`}</button>
      </li>`}).join(``)}</ul>
    </section>`}function re(e,t,{run:n}){e.querySelectorAll(`[data-day-toggle]`).forEach(e=>e.addEventListener(`click`,async()=>{let r=e.dataset.dayToggle,i=t.schedule.customDay(r);if(i){if(!await D(`Annullare le modifiche di questo giorno e tornare alla settimana tipo?`,{ok:`Torna alla settimana tipo`}))return;n(async()=>{await s(i.id),t.days=t.days.filter(e=>e.id!==i.id),t.blocks=t.blocks.filter(e=>e.day_id!==i.id)});return}let o=t.schedule.blocksOn(r);n(async()=>{let e=await a(r);try{let n=await h(t.semesterId,o.map(t=>({...j(t),day_id:e.id})));t.days.push(e),t.blocks.push(...n)}catch(t){throw await s(e.id).catch(()=>{}),t}t.draft.day_of_week=b.findIndex((e,n)=>v(t.view.monday,n)===r),t.mobileDay=t.draft.day_of_week})}))}var ie=30;function ae(e,t){return e.weeks.map(e=>`<option value="${e.id}" ${e.id===t?`selected`:``}>${r(e.name)}</option>`).join(``)}function oe(e,t,n){let{schedule:r}=e,i=y(),a=0,o=b.map((e,o)=>{let s=v(t,o),c=r.studyMinutesOn(s),l=r.customDay(s),u=r.blocksOn(s).filter(e=>!e.is_study).length;a+=c;let d=[`tt-month-day`];return s===i&&d.push(`today`),s.slice(0,7)!==n&&d.push(`is-out`),l&&d.push(`is-custom`),`<span class="${d.join(` `)}" title="${e} ${Number(s.slice(8))}${l?`, personalizzato`:``}${u?`, ${u} ${u===1?`impegno`:`impegni`}`:``}">
      <small>${Number(s.slice(8))}</small>
      <b>${c?O(c):`–`}</b>
    </span>`}).join(``),s=r.weekIdOn(t),c=k(t);return`
    <div class="tt-month-row">
      <div class="tt-month-week">
        <strong>${c}</strong>
        <select data-assign="${t}" data-saves aria-label="Settimana tipo per ${c}">
          <option value="">Nessun orario</option>
          ${ae(e,s)}
        </select>
      </div>
      <button type="button" class="ghost tt-month-days" data-open-week="${t}" aria-label="Apri la settimana ${c}">${o}</button>
      <span class="tt-month-total"><strong>${O(a)}</strong> <small class="muted">di studio</small></span>
    </div>`}function se(e){let[t,n]=e.month.split(`-`).map(Number),r=w(t,n-1);return`
    ${e.weeks.length?`<form class="card tt-assign" id="tt-assign">
             <label>Usa <select name="week">${ae(e,e.view.weekId)}</select></label>
             <label>dalla settimana del <input type="date" name="from" value="${e.assignFrom||y()}" required /></label>
             <label>per <input type="number" name="count" value="1" min="1" max="${ie}" required /> settimane</label>
             <label><select name="every" aria-label="Ripetizione"><option value="1">di seguito</option><option value="2">una sì e una no</option></select></label>
             <button type="submit" data-saves>Assegna</button>
           </form>`:`<p class="card muted">Prima crea una settimana tipo.</p>`}
    <section class="card tt-month">
      <div class="tt-month-nav">
        <button type="button" class="ghost" data-month="-1" aria-label="Mese precedente">‹</button>
        <h2>${E[n-1]} ${t}</h2>
        <button type="button" class="ghost" data-month="1" aria-label="Mese successivo">›</button>
      </div>
      <p class="muted tt-month-hint">Ogni giorno mostra le ore di studio. Tocca una settimana per aprirla e cambiare un solo giorno.</p>
      <div class="tt-month-row tt-month-head" aria-hidden="true">
        <span></span>
        <div class="tt-month-days">${b.map(e=>`<span>${e}</span>`).join(``)}</div>
        <span></span>
      </div>
      ${r.map(t=>oe(e,t,e.month)).join(``)}
    </section>`}function ce(e,t,{redraw:n,run:r}){let i=(e,n)=>r(async()=>{await m(e,n),t.plan=await o()});e.querySelectorAll(`[data-month]`).forEach(e=>e.addEventListener(`click`,()=>{let[r,i]=t.month.split(`-`).map(Number),a=new Date(r,i-1+Number(e.dataset.month),1,12);t.month=`${a.getFullYear()}-${String(a.getMonth()+1).padStart(2,`0`)}`,n()})),e.querySelectorAll(`[data-assign]`).forEach(e=>e.addEventListener(`change`,()=>i([e.dataset.assign],e.value||null))),e.querySelectorAll(`[data-open-week]`).forEach(e=>e.addEventListener(`click`,()=>{t.tab=`week`,t.view={monday:e.dataset.openWeek},t.selectedId=null,t.error=``,n()})),e.querySelector(`#tt-assign`)?.addEventListener(`submit`,async e=>{e.preventDefault();let n=e.target,r=n.week.value,a=S(n.from.value,Number(n.count.value),Number(n.every.value)),o=a.filter(e=>{let n=t.schedule.weekIdOn(e);return n&&n!==r}).length;(!o||await D(`${o===1?`Una settimana ha`:`${o} settimane hanno`} già un altro orario. Vuoi sostituirlo?`,{ok:`Sostituisci`}))&&(t.assignFrom=n.from.value,t.month=n.from.value.slice(0,7),t.view={weekId:r},i(a,r))})}var le=7,N=48,P=15,F=15,I=420,L=1380,R=[`Lun`,`Mar`,`Mer`,`Gio`,`Ven`,`Sab`,`Dom`],ue=[{study:!0,label:`Studio`},{study:!1,label:`Lezione o impegno`}],de=[{mins:30,label:`30m`},{mins:60,label:`1h`},{mins:90,label:`1h30`},{mins:120,label:`2h`},{mins:180,label:`3h`}],fe=[`#4a78d0`,`#e0a0dc`,`#f4c6aa`,`#7fd6a0`,`#f2d35c`,`#ff7b7b`,`#5fd0d0`,`#a98bff`];function z(e){let[t,n]=e.split(`:`).map(Number);return t*60+n}function B(e){let t=Math.max(0,Math.min(1440,Math.round(e)));return`${String(Math.floor(t/60)).padStart(2,`0`)}:${String(t%60).padStart(2,`0`)}`}function V(e){return Math.round(e/P)*P}function H(e,t,n){return Math.max(t,Math.min(n,e))}function U(e){return/^#[0-9a-fA-F]{6}$/.test(e||``)?e.toLowerCase():`#4a78d0`}function W(e){if(!/^#[0-9a-fA-F]{6}$/.test(e||``))return`#ffffff`;let t=parseInt(e.slice(1,3),16),n=parseInt(e.slice(3,5),16),r=parseInt(e.slice(5,7),16);return(t*299+n*587+r*114)/1e3>150?`#101a3a`:`#ffffff`}function G(){return(new Date().getDay()+6)%7}function K(e){return I+e/N*60}function q(e){return(e-I)/60*N}function J(e,t,n){return`${B(e)}–${B(t)}${n?` · studio`:``}`}function Y(e,t){return e.view.monday?v(e.view.monday,t):null}function X(e,t){let n=Y(e,t);return!n||!!e.schedule.customDay(n)}function Z(e,t){let n=Y(e,t);return n?{week_id:null,day_id:e.schedule.customDay(n)?.id??null}:{week_id:e.view.weekId,day_id:null}}function Q(e){return e.view.monday?R.flatMap((t,n)=>e.schedule.blocksOn(Y(e,n))):e.blocks.filter(t=>t.week_id===e.view.weekId)}function pe(e){let t=C(y());return e.view.monday?e.view.monday===t?G():-1:e.schedule.weekIdOn(t)===e.view.weekId?G():-1}function me(e){let t=e.map(e=>({block:e,a:Math.max(e.start_minutes,I),end:Math.min(e.end_minutes,L)})).filter(e=>e.end>e.a).sort((e,t)=>e.a-t.a||t.end-e.end),n=new Map,r=[],i=-1,a=()=>{if(!r.length)return;let e=[];for(let t of r){let n=e.findIndex(e=>e<=t.a);n===-1?(n=e.length,e.push(t.end)):e[n]=t.end,t.col=n}let t=e.length;for(let e of r)n.set(String(e.block.id),{col:e.col,totalCols:t});r=[],i=-1};for(let e of t)r.length&&e.a>=i&&a(),r.push(e),i=Math.max(i,e.end);return a(),n}async function he(e){e.innerHTML=`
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
  `;let r=e.querySelector(`#tt-status`),a=e.querySelector(`#tt-body`),s=e.querySelector(`#tt-add-quick`);try{let e=await i();if(!e){r.textContent=`Prima crea l’anno accademico dalla Home.`;return}let c=await p(e.id);r.textContent=`${c.name} · Anno accademico ${e.label}`;let[l,u,m,h,v]=await Promise.all([_(c.id),f(),t(),o(),g()]);if(!a.isConnected)return;let b={semesterId:c.id,subjects:l,blocks:u,weeks:m,plan:h,days:v,schedule:null,tab:`week`,view:{weekId:null},month:y().slice(0,7),weekForm:null,busy:!1,selectedId:null,draft:{title:``,subject_id:null,color:`#4a78d0`,day_of_week:G(),start_minutes:540,end_minutes:600,is_study:!0},focusTitleOnDraw:!1,error:``};b.schedule=T(b);let x=b.schedule.weekIdOn(C(y()));b.view.weekId=m.some(e=>e.id===x)?x:m[0]?.id??null;let S=async(e={},t=!0)=>{b.error=``;let n=e.day_of_week??b.draft.day_of_week;if(!X(b,n)){b.error=`${R[n]} segue la settimana tipo: premi «Personalizza» per cambiarlo.`,$(a,b,S);return}let r=e.is_study??b.draft.is_study,i=H(e.start_minutes??b.draft.start_minutes,I,1365),o=H(e.end_minutes??i+60,i+F,L),s=b.subjects.find(t=>t.id===(e.subject_id??b.draft.subject_id)),c=(e.title??b.draft.title??``).trim(),l=c||s?.name||(r?`Studio`:`Nuovo blocco`),u=U(e.color??(s?.color||b.draft.color));try{let f=await d(b.semesterId,{...Z(b,n),day_of_week:n,start_minutes:i,end_minutes:o,title:l,color:u,subject_id:e.subject_id===void 0?b.draft.subject_id:e.subject_id,is_study:r});b.blocks.push(f),b.selectedId=f.id,b.focusTitleOnDraw=t&&!c&&!s,$(a,b,S)}catch(e){b.error=`Errore: `+e.message,$(a,b,S)}};s.onclick=()=>S({},!0),$(a,b,S);let w=()=>{a.isConnected?!document.hidden&&!a.contains(document.activeElement)&&$(a,b,S):document.removeEventListener(`visibilitychange`,w)};document.addEventListener(`visibilitychange`,w);let E=async e=>{if(!a.isConnected)window.removeEventListener(`keydown`,E);else if(e.key===`Escape`&&b.selectedId!=null)b.selectedId=null,$(a,b,S);else if((e.key===`Delete`||e.key===`Backspace`)&&b.selectedId!=null&&![`INPUT`,`TEXTAREA`,`SELECT`].includes(document.activeElement?.tagName)){let t=b.blocks.find(e=>String(e.id)===String(b.selectedId));if(!t)return;e.preventDefault(),b.error=``;try{await n(t.id),b.blocks=b.blocks.filter(e=>e.id!==t.id),b.selectedId=null,$(a,b,S)}catch(e){b.error=`Errore: `+e.message,$(a,b,S)}}};window.addEventListener(`keydown`,E)}catch(e){r.textContent=`Errore: `+e.message}}function ge(e){let t=new Date,n=pe(e),i=t.getHours()*60+t.getMinutes(),a=Array.from({length:17},(e,t)=>{let n=le+t;return`<span style="top:${t*N}px">${String(n).padStart(2,`0`)}</span>`}).join(``),o=e.mobileDay??G(),s=R.map((t,r)=>`<div class="${r===n?`today`:``}${r===o?` is-focus`:``}" data-day-head="${r}" role="button" tabindex="0" aria-pressed="${r===o}">${t}${e.view.monday?` ${Number(Y(e,r).slice(8))}`:``}</div>`).join(``),c=Q(e);return`
    <div class="tt-grid-wrap" id="tt-grid-wrap" data-focus-day="${o}">
      <div class="sh">
        <div></div>
        ${s}
      </div>
      <div class="sb">
        <div class="sl" style="height:768px">${a}</div>
        ${R.map((t,a)=>{let o=!X(e,a),s=c.filter(e=>e.day_of_week===a),l=me(s),u=s.map(t=>{let n=Math.max(t.start_minutes,I),i=Math.min(t.end_minutes,L);if(i<=n)return``;let a=q(n),s=Math.max(18,q(i)-a-1),c=U(t.color),u=W(c),d=l.get(String(t.id))||{col:0,totalCols:1},f=d.col/d.totalCols*100,p=100/d.totalCols;return`
          <div
            class="bl${!o&&e.selectedId!=null&&String(t.id)===String(e.selectedId)?` sel`:``}${s<30?` is-compact`:``}"
            data-block="${t.id}"
            ${o?``:`tabindex="0" role="button"`}
            aria-label="${r(t.title)} ${B(t.start_minutes)}-${B(t.end_minutes)}"
            style="top:${a}px;height:${s}px;left:calc(${f}% + 2px);width:calc(${p}% - 4px);background:${c};color:${u}"
          >
            <div class="bl-handle top" data-resize="top" title="Trascina per cambiare l'ora di inizio"></div>
            <div class="bl-content">
              <span class="bl-title">${r(t.title)}</span>
              <small class="bl-time">${J(t.start_minutes,t.end_minutes,t.is_study)}</small>
            </div>
            <div class="bl-handle bottom" data-resize="bottom" title="Trascina per allungare o accorciare"></div>
          </div>
        `}).join(``),d=a===n&&i>=I&&i<L?`<div class="nowl" style="top:${q(i)}px"></div>`:``;return`<div class="scol${a===n?` today`:``}${o?` is-locked`:``}" data-day="${a}" style="height:768px">${u}${d}</div>`}).join(``)}
      </div>
    </div>
  `}function _e(e,t){let n=!!e,i=e||t.draft,a=U(i.color),o=Math.max(F,i.end_minutes-i.start_minutes),s=[...new Set([...fe,...t.subjects.map(e=>U(e.color)).filter(Boolean)])].slice(0,10),c=`
    <div class="tt-chips">
      <button
        type="button"
        class="ghost tt-chip${i.subject_id?``:` active`}"
        data-pick-subject=""
      >Personale</button>
      ${t.subjects.map(e=>{let t=i.subject_id===e.id,n=U(e.color);return`
            <button
              type="button"
              class="ghost tt-chip${t?` active`:``}"
              data-pick-subject="${e.id}"
              style="--chip-c:${n}"
            >
              <span class="dot" style="background:${n}"></span>
              <span>${r(e.name)}</span>
            </button>
          `}).join(``)}
    </div>
  `,l=`
    <div class="tt-day-pills" role="group" aria-label="Giorno della settimana">
      ${R.map((e,n)=>`
          <button
            type="button"
            class="ghost tt-pill${Number(i.day_of_week)===n?` active`:``}"
            data-pick-day="${n}"
            ${X(t,n)?``:`disabled title="Segue la settimana tipo"`}
          >${e}</button>
        `).join(``)}
    </div>
  `,u=`
    <div class="tt-dur-pills">
      ${de.map(e=>`
          <button
            type="button"
            class="ghost tt-pill${o===e.mins?` active`:``}"
            data-pick-dur="${e.mins}"
          >${e.label}</button>
        `).join(``)}
    </div>
  `,d=`
    <div class="tt-kind-pills" role="group" aria-label="Tipo di blocco">
      ${ue.map(e=>`
          <button
            type="button"
            class="ghost tt-pill${!!i.is_study===e.study?` active`:``}"
            data-pick-study="${e.study?`1`:``}"
            aria-pressed="${!!i.is_study===e.study}"
          >${e.label}</button>
        `).join(``)}
    </div>
  `,f=`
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
    <section class="card tt-panel${n?` is-editing`:``}" id="tt-panel">
      <div class="tt-panel-head">
        <div class="tt-panel-title">
          <span class="dot" style="background:${a}"></span>
          <h2>${n?`Modifica blocco`:`Crea blocco`}</h2>
        </div>
        ${n?`<div class="tt-panel-head-actions">
                 <button type="button" class="ghost day-mini-btn" data-action="duplicate" title="Duplica blocco">Duplica</button>
                 <button type="button" class="ghost day-mini-btn sub-danger-btn" data-action="delete" title="Elimina blocco">Elimina</button>
                 <button type="button" class="ghost day-mini-btn" data-action="close" aria-label="Chiudi">✕</button>
               </div>`:``}
      </div>

      <div class="stack tt-panel-stack">
        ${n?``:`<p class="muted tt-create-hint">Scegli una materia e trascina o clicca direttamente sulla griglia, oppure compila qui sotto.</p>`}

        <div class="tt-field-group">
          <span class="sub-field-lbl">Tipo</span>
          ${d}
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
            value="${r(i.title)}"
            placeholder="${n?`Nome blocco`:`Es. Lezione, Ripasso, Palestra…`}"
          />
        </div>

        <div class="tt-field-group">
          <span class="sub-field-lbl">Giorno</span>
          ${l}
        </div>

        <div class="tt-field-group">
          <span class="sub-field-lbl">Orario e durata</span>
          <div class="tt-time-row">
            <input type="time" step="900" data-field="start_minutes" value="${B(i.start_minutes)}" aria-label="Inizio" />
            <span class="muted">→</span>
            <input type="time" step="900" data-field="end_minutes" value="${B(i.end_minutes)}" aria-label="Fine" />
          </div>
          ${u}
        </div>

        <div class="tt-field-group">
          <span class="sub-field-lbl">Colore</span>
          ${f}
        </div>

        ${n?``:`<button type="button" id="tt-create-submit">+ Aggiungi all'orario</button>`}
      </div>
    </section>
  `}function ve(e,t){let n=e.closest(`.tt-page`),r=n?.querySelector(`#tt-stats`);if(!r)return;let i=t.tab===`week`&&!!(t.view.monday||t.view.weekId);if(r.hidden=!i,n.querySelector(`#tt-add-quick`).hidden=!i||!R.some((e,n)=>X(t,n)),!i)return;let a=Q(t),o=a.filter(e=>!e.is_study).reduce((e,t)=>e+t.end_minutes-t.start_minutes,0),s=new Set(a.filter(e=>e.is_study).map(e=>e.day_of_week)).size;r.innerHTML=`
    <span><strong>${O(x(a))}</strong> di studio</span>
    <span><strong>${O(o)}</strong> di lezioni e impegni</span>
    <span><strong>${7-s}</strong> ${7-s==1?`giorno`:`giorni`} senza studio</span>
  `}function ye(e){let t=Q(e).filter(e=>e.end_minutes<=I||e.start_minutes>=L);return t.length?`<p class="tt-hidden-blocks"><span class="muted">Fuori dalla griglia:</span> ${t.map(t=>{let n=`${R[t.day_of_week]} ${B(t.start_minutes)}–${B(t.end_minutes)} ${r(t.title)}`;return X(e,t.day_of_week)?`<button type="button" class="ghost tt-pill" data-select-block="${t.id}">${n}</button>`:`<span>${n}</span>`}).join(` `)}</p>`:``}function $(e,t,n){t.schedule=T(t),ve(e,t);let i=()=>$(e,t,n),a=async n=>{if(!t.busy){t.busy=!0,t.error=``,e.querySelectorAll(`[data-saves]`).forEach(e=>e.disabled=!0);try{await n()}catch(e){t.error=`Errore: `+e.message}finally{t.busy=!1,e.isConnected&&i()}}},o=`
    ${t.error?`<p class="muted tt-err" role="alert">${r(t.error)}</p>`:``}
    <div class="tt-tabs" role="group" aria-label="Vista dell'orario">
      <button type="button" class="ghost tt-tab${t.tab===`week`?` active`:``}" data-tab="week" aria-pressed="${t.tab===`week`}">Settimane tipo</button>
      <button type="button" class="ghost tt-tab${t.tab===`month`?` active`:``}" data-tab="month" aria-pressed="${t.tab===`month`}">Mese</button>
    </div>`,s=()=>e.querySelectorAll(`[data-tab]`).forEach(e=>e.addEventListener(`click`,()=>{t.tab=e.dataset.tab,t.selectedId=null,t.error=``,t.view.monday&&(t.view={weekId:t.weeks[0]?.id??null}),i()}));if(t.tab===`month`){t.selectedId=null,e.innerHTML=o+se(t),s(),ce(e,t,{redraw:i,run:a});return}if(!t.view.monday&&!t.view.weekId){e.innerHTML=o+M(t),s(),te(e,t,{redraw:i,run:a});return}let c=t.selectedId==null?null:t.blocks.find(e=>String(e.id)===String(t.selectedId))||null;c&&(t.mobileDay=c.day_of_week);let l=R.map((e,t)=>t).filter(e=>X(t,e));if(l.length&&!l.includes(t.draft.day_of_week)&&(t.draft.day_of_week=l[0]),e.innerHTML=`
    ${o}
    ${t.view.monday?`<section class="card tt-weeks">
             <button type="button" class="ghost" data-back-month>‹ Mese</button>
             <strong>Settimana ${k(t.view.monday)}</strong>
             <span class="muted">${r(t.weeks.find(e=>e.id===t.schedule.weekIdOn(t.view.monday))?.name||`Nessuna settimana tipo`)}</span>
           </section>`:M(t)}
    <div class="tt-layout">
      <section class="card tt-grid-card">
        <div class="tt-grid-hint">
          <span><span class="tt-hint-phone">Tocca un giorno per vederlo · </span>${l.length?`Trascina i blocchi per spostarli · Usa i bordi superiore/inferiore per allungarli · Clicca o trascina su uno spazio vuoto per crearne uno nuovo`:`Questa settimana segue la settimana tipo: per cambiare un solo giorno premi «Personalizza»`}</span>
        </div>
        ${ye(t)}
        ${ge(t)}
      </section>
      <aside class="tt-sidebar">
        ${t.view.monday&&!c?ne(t):``}
        ${l.length?_e(c,t):``}
      </aside>
    </div>
  `,s(),te(e,t,{redraw:i,run:a}),re(e,t,{redraw:i,run:a}),e.querySelector(`[data-back-month]`)?.addEventListener(`click`,()=>{t.tab=`month`,t.view={weekId:t.weeks[0]?.id??null},i()}),e.querySelectorAll(`[data-select-block]`).forEach(e=>e.addEventListener(`click`,()=>{t.selectedId=e.dataset.selectBlock,i()})),t.focusTitleOnDraw){t.focusTitleOnDraw=!1;let n=e.querySelector(`#tt-title-input`);n&&(n.focus(),n.select())}be(e,t,n),xe(e,t,c,n)}function be(e,t,n){let i=e.querySelector(`#tt-grid-wrap`);if(!i)return;let a=[...i.querySelectorAll(`.scol[data-day]`)],o=[...i.querySelectorAll(`[data-day-head]`)],s=()=>{a.forEach(e=>e.classList.remove(`drop-target`)),o.forEach(e=>e.classList.remove(`drop-target`))},l=e=>{s(),a[e]?.classList.add(`drop-target`),o[e]?.classList.add(`drop-target`)},u=e=>{let t=a.map((e,t)=>({i:t,r:e.getBoundingClientRect()})).filter(e=>e.r.width>0);for(let{i:n,r}of t)if(e>=r.left&&e<=r.right)return n;return t.length?e<t[0].r.left?t[0].i:t[t.length-1].i:0},d=e=>{t.mobileDay=e,i.dataset.focusDay=String(e),o.forEach((t,n)=>{t.classList.toggle(`is-focus`,n===e),t.setAttribute(`aria-pressed`,String(n===e))})};o.forEach((e,t)=>{e.addEventListener(`click`,()=>d(t)),e.addEventListener(`keydown`,e=>{(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),d(t))})}),i.querySelectorAll(`[data-block]`).forEach(r=>{r.addEventListener(`keydown`,i=>{(i.key===`Enter`||i.key===` `)&&(i.preventDefault(),t.selectedId=r.dataset.block,t.error=``,$(e,t,n))})});let f=!1;i.addEventListener(`pointerdown`,i=>{if(i.button!==0&&i.pointerType===`mouse`)return;let o=i.target.closest(`[data-resize]`),d=i.target.closest(`[data-block]`);if(i.target.closest(`.scol.is-locked`))return;if(o&&d){let r=t.blocks.find(e=>String(e.id)===String(d.dataset.block));if(!r)return;i.preventDefault(),i.stopPropagation();let a=o.dataset.resize,s=r.start_minutes,l=r.end_minutes,u=s,p=l,m=i.clientY,h=d.querySelector(`.bl-time`);d.classList.add(`is-interacting`),document.body.classList.add(`tt-resizing`);let g=e=>{let t=(e.clientY-m)/N*60;a===`bottom`?p=H(V(l+t),s+F,L):u=H(V(s+t),I,l-F);let n=q(u),i=Math.max(18,q(p)-n-1);d.style.top=`${n}px`,d.style.height=`${i}px`,d.classList.toggle(`is-compact`,i<30),h&&(h.textContent=J(u,p,r.is_study))},_=()=>{window.removeEventListener(`pointermove`,g),window.removeEventListener(`pointerup`,y),window.removeEventListener(`pointercancel`,v),d.classList.remove(`is-interacting`),document.body.classList.remove(`tt-resizing`)},v=()=>{_(),$(e,t,n)},y=async()=>{if(_(),f=!0,setTimeout(()=>{f=!1},50),u===s&&p===l)t.selectedId=r.id,$(e,t,n);else{t.selectedId=r.id,r.start_minutes=u,r.end_minutes=p,$(e,t,n);try{let e=await c(r.id,{start_minutes:u,end_minutes:p});Object.assign(r,e)}catch(i){r.start_minutes=s,r.end_minutes=l,t.error=`Errore: `+i.message,$(e,t,n)}}};window.addEventListener(`pointermove`,g),window.addEventListener(`pointerup`,y),window.addEventListener(`pointercancel`,v);return}if(d){let r=t.blocks.find(e=>String(e.id)===String(d.dataset.block));if(!r)return;i.preventDefault();let o=r.day_of_week,p=r.start_minutes,m=r.end_minutes,h=m-p,g=o,_=p,v=m,y=!1,b=i.clientX,x=i.clientY,S=d.querySelector(`.bl-time`),C=e=>{if(!y&&Math.hypot(e.clientX-b,e.clientY-x)<4)return;y||(y=!0,d.classList.add(`is-interacting`),document.body.classList.add(`tt-moving`),d.style.left=`2px`,d.style.width=`calc(100% - 4px)`);let n=u(e.clientX);n!==g&&a[n]&&X(t,n)&&(g=n,a[n].appendChild(d)),l(g);let i=(e.clientY-x)/N*60;_=H(V(p+i),I,L-h),v=_+h,d.style.top=`${q(_)}px`,S&&(S.textContent=J(_,v,r.is_study))},w=()=>{window.removeEventListener(`pointermove`,C),window.removeEventListener(`pointerup`,E),window.removeEventListener(`pointercancel`,T),d.classList.remove(`is-interacting`),document.body.classList.remove(`tt-moving`),s()},T=()=>{w(),$(e,t,n)},E=async()=>{if(w(),y&&(f=!0,setTimeout(()=>{f=!1},50)),!y){t.selectedId=r.id,t.error=``,$(e,t,n);return}if(t.selectedId=r.id,g===o&&_===p&&v===m){$(e,t,n);return}let i={week_id:r.week_id,day_id:r.day_id},a=Z(t,g);Object.assign(r,a),r.day_of_week=g,r.start_minutes=_,r.end_minutes=v,$(e,t,n);try{let e=await c(r.id,{...a,day_of_week:g,start_minutes:_,end_minutes:v});Object.assign(r,e)}catch(a){Object.assign(r,i),r.day_of_week=o,r.start_minutes=p,r.end_minutes=m,t.error=`Errore: `+a.message,$(e,t,n)}};window.addEventListener(`pointermove`,C),window.addEventListener(`pointerup`,E),window.addEventListener(`pointercancel`,T);return}let p=i.target.closest(`.scol[data-day]`);if(p&&i.pointerType===`mouse`){i.preventDefault();let e=Number(p.dataset.day),a=p.getBoundingClientRect(),o=H(V(K(i.clientY-a.top)),I,1365),c=o,u=H(o+60,o+F,L),d=!1,m=document.createElement(`div`),h=t.subjects.find(e=>e.id===t.draft.subject_id),g=U(h?.color||t.draft.color),_=t.draft.title.trim()||h?.name||(t.draft.is_study?`Studio`:`Nuovo blocco`);m.className=`bl tt-draft`,m.style.background=g,m.style.color=W(g),m.innerHTML=`<div class="bl-content"><span class="bl-title">${r(_)}</span><small class="bl-time"></small></div>`;let v=()=>{let e=q(c),t=Math.max(18,q(u)-e-1);m.style.top=`${e}px`,m.style.height=`${t}px`,m.querySelector(`.bl-time`).textContent=`${B(c)}–${B(u)}`},y=i.clientY,b=t=>{if(!d&&Math.abs(t.clientY-y)>=8&&(d=!0,p.appendChild(m),l(e)),!d)return;let n=H(V(K(t.clientY-a.top)),I,L);n>=o?(c=o,u=H(Math.max(o+F,n),435,L)):(c=H(n,I,o-F),u=o),v()},x=()=>{window.removeEventListener(`pointermove`,b),window.removeEventListener(`pointerup`,C),window.removeEventListener(`pointercancel`,S),m.remove(),s()},S=()=>x(),C=()=>{x(),f=!0,setTimeout(()=>{f=!1},50),n({day_of_week:e,start_minutes:c,end_minutes:u})};window.addEventListener(`pointermove`,b),window.addEventListener(`pointerup`,C),window.addEventListener(`pointercancel`,S)}}),i.addEventListener(`click`,e=>{if(f||e.target.closest(`[data-block]`))return;let t=e.target.closest(`.scol[data-day]`);if(!t||t.classList.contains(`is-locked`))return;let r=Number(t.dataset.day),i=t.getBoundingClientRect(),a=H(V(K(e.clientY-i.top)),I,1365);n({day_of_week:r,start_minutes:a,end_minutes:H(a+60,a+F,L)})})}function xe(e,t,r,i){let a=e.querySelector(`#tt-panel`);if(!a)return;let o=!!r,s=async n=>{if(!o){Object.assign(t.draft,n),$(e,t,i);return}t.error=``;let a={...r};Object.assign(r,n),$(e,t,i);try{let e=await c(r.id,n);Object.assign(r,e)}catch(n){Object.assign(r,a),t.error=`Errore: `+n.message,$(e,t,i)}},l=a.querySelector(`[data-field="title"]`);l&&(l.addEventListener(`input`,n=>{if(!o){t.draft.title=n.target.value;return}let i=n.target.value.trim()||`Senza nome`,a=e.querySelector(`[data-block="${r.id}"] .bl-title`);a&&(a.textContent=i)}),l.addEventListener(`change`,e=>{if(!o){t.draft.title=e.target.value;return}let n=e.target.value.trim()||`Senza nome`;n!==r.title&&s({title:n})}),l.addEventListener(`keydown`,e=>{e.key===`Enter`&&(e.preventDefault(),o?l.blur():i())})),a.querySelector(`[data-field="color"]`)?.addEventListener(`change`,e=>{s({color:e.target.value})}),a.querySelectorAll(`[data-pick-color]`).forEach(e=>e.addEventListener(`click`,()=>{s({color:e.dataset.pickColor})})),a.querySelectorAll(`[data-pick-subject]`).forEach(e=>e.addEventListener(`click`,()=>{let n=e.dataset.pickSubject||null,i=o?r:t.draft,a=t.subjects.find(e=>e.id===i.subject_id),c=t.subjects.find(e=>e.id===n),l={subject_id:n};if(c){l.color=U(c.color);let e=(i.title||``).trim();(!e||e===`Nuovo`||e===`Nuovo blocco`||e===`Senza nome`||a&&e===a.name)&&(l.title=c.name)}else!o&&a&&i.title===a.name&&(l.title=``);s(l)})),a.querySelectorAll(`[data-pick-day]`).forEach(e=>e.addEventListener(`click`,()=>{let n=Number(e.dataset.pickDay);s(o?{day_of_week:n,...Z(t,n)}:{day_of_week:n})})),a.querySelectorAll(`[data-pick-dur]`).forEach(e=>e.addEventListener(`click`,()=>{let n=Number(e.dataset.pickDur),i=(o?r:t.draft).start_minutes,a=i+n;a>L&&(a=L,i=Math.max(I,a-n)),s({start_minutes:i,end_minutes:a})})),a.querySelectorAll(`[data-pick-study]`).forEach(e=>e.addEventListener(`click`,()=>{s({is_study:!!e.dataset.pickStudy})})),a.querySelector(`[data-field="start_minutes"]`)?.addEventListener(`change`,e=>{if(!e.target.value)return;let n=o?r:t.draft,i=H(z(e.target.value),0,1425),a=n.end_minutes;a<=i&&(a=Math.min(1440,i+60)),a<=i||s({start_minutes:i,end_minutes:a})}),a.querySelector(`[data-field="end_minutes"]`)?.addEventListener(`change`,e=>{if(!e.target.value)return;let n=o?r:t.draft,i=H(z(e.target.value),F,1440),a=n.start_minutes;i<=a&&(a=Math.max(0,i-60)),i<=a||s({start_minutes:a,end_minutes:i})}),a.querySelector(`#tt-create-submit`)?.addEventListener(`click`,()=>{i({},!1)}),a.querySelector(`[data-action="duplicate"]`)?.addEventListener(`click`,async()=>{if(!r)return;let e=r.end_minutes-r.start_minutes,n=r.day_of_week,a=r.end_minutes,o=a+e;o>L&&(X(t,(n+1)%7)&&(n=(n+1)%7),a=r.start_minutes,o=r.end_minutes),await i({day_of_week:n,start_minutes:a,end_minutes:o,title:r.title,color:r.color,subject_id:r.subject_id,is_study:r.is_study},!1)}),a.querySelector(`[data-action="delete"]`)?.addEventListener(`click`,async()=>{if(r){t.error=``;try{await n(r.id),t.blocks=t.blocks.filter(e=>e.id!==r.id),t.selectedId=null,$(e,t,i)}catch(n){t.error=`Errore: `+n.message,$(e,t,i)}}}),a.querySelector(`[data-action="close"]`)?.addEventListener(`click`,()=>{t.selectedId=null,$(e,t,i)})}export{he as renderTimetable};