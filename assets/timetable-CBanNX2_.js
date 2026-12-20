import{I as e,Mt as t,R as n,ft as r,ut as i,v as a,z as o}from"./database-sEftyrsx.js";import{t as s}from"./index-DPtrEf4b.js";var c=7,l=48,u=15,d=15,f=420,p=1380,m=[`Lun`,`Mar`,`Mer`,`Gio`,`Ven`,`Sab`,`Dom`],h=[{id:`weekly`,label:`Ogni sett.`},{id:`biweekly`,label:`Ogni 2 sett.`},{id:`once`,label:`Solo questa`}],g=[{mins:30,label:`30m`},{mins:60,label:`1h`},{mins:90,label:`1h30`},{mins:120,label:`2h`},{mins:180,label:`3h`}],_=[`#4a78d0`,`#e0a0dc`,`#f4c6aa`,`#7fd6a0`,`#f2d35c`,`#ff7b7b`,`#5fd0d0`,`#a98bff`];function v(e){let[t,n]=e.split(`:`).map(Number);return t*60+n}function y(e){let t=Math.max(0,Math.min(1440,Math.round(e)));return`${String(Math.floor(t/60)).padStart(2,`0`)}:${String(t%60).padStart(2,`0`)}`}function b(e){return Math.round(e/u)*u}function x(e,t,n){return Math.max(t,Math.min(n,e))}function S(e){return/^#[0-9a-fA-F]{6}$/.test(e||``)?e.toLowerCase():`#4a78d0`}function C(e){if(!/^#[0-9a-fA-F]{6}$/.test(e||``))return`#ffffff`;let t=parseInt(e.slice(1,3),16),n=parseInt(e.slice(3,5),16),r=parseInt(e.slice(5,7),16);return(t*299+n*587+r*114)/1e3>150?`#101a3a`:`#ffffff`}function w(){return(new Date().getDay()+6)%7}function T(e){return f+e/l*60}function E(e){return(e-f)/60*l}function D(e,t,n){let r=n===`biweekly`?` · 2 sett.`:n===`once`?` · 1x`:``;return`${y(e)}–${y(t)}${r}`}function O(e){let t=e.map(e=>({block:e,a:Math.max(e.start_minutes,f),end:Math.min(e.end_minutes,p)})).filter(e=>e.end>e.a).sort((e,t)=>e.a-t.a||t.end-e.end),n=new Map,r=[],i=-1,a=()=>{if(!r.length)return;let e=[];for(let t of r){let n=e.findIndex(e=>e<=t.a);n===-1?(n=e.length,e.push(t.end)):e[n]=t.end,t.col=n}let t=e.length;for(let e of r)n.set(String(e.block.id),{col:e.col,totalCols:t});r=[],i=-1};for(let e of t)r.length&&e.a>=i&&a(),r.push(e),i=Math.max(i,e.end);return a(),n}async function k(t){t.innerHTML=`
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
  `;let s=t.querySelector(`#tt-status`),c=t.querySelector(`#tt-body`),l=t.querySelector(`#tt-add-quick`);try{let t=await n();if(!t){s.textContent=`Prima crea l’anno accademico dalla Home.`;return}let u=await o(t.id);s.textContent=`${u.name} · Anno accademico ${t.label}`;let[m,h]=await Promise.all([i(u.id),r(u.id)]),g={semesterId:u.id,subjects:m,blocks:h,selectedId:null,draft:{title:``,subject_id:null,color:`#4a78d0`,day_of_week:w(),start_minutes:540,end_minutes:600,recurrence:`weekly`},focusTitleOnDraw:!1,error:``},_=async(e={},t=!0)=>{g.error=``;let n=x(e.start_minutes??g.draft.start_minutes,f,1365),r=x(e.end_minutes??n+60,n+d,p),i=g.subjects.find(t=>t.id===(e.subject_id??g.draft.subject_id)),o=(e.title??g.draft.title??``).trim(),s=o||i?.name||`Nuovo blocco`,l=S(e.color??(i?.color||g.draft.color));try{let u=await a(g.semesterId,{day_of_week:e.day_of_week??g.draft.day_of_week,start_minutes:n,end_minutes:r,title:s,color:l,subject_id:e.subject_id===void 0?g.draft.subject_id:e.subject_id,recurrence:e.recurrence??g.draft.recurrence});g.blocks.push(u),g.selectedId=u.id,g.focusTitleOnDraw=t&&!o&&!i,P(c,g,_)}catch(e){g.error=`Errore: `+e.message,P(c,g,_)}};l.hidden=!1,l.onclick=()=>_({},!0),P(c,g,_);let v=()=>{c.isConnected?document.hidden||P(c,g,_):document.removeEventListener(`visibilitychange`,v)};document.addEventListener(`visibilitychange`,v);let y=async t=>{if(!c.isConnected)window.removeEventListener(`keydown`,y);else if(t.key===`Escape`&&g.selectedId!=null)g.selectedId=null,P(c,g,_);else if((t.key===`Delete`||t.key===`Backspace`)&&g.selectedId!=null&&![`INPUT`,`TEXTAREA`,`SELECT`].includes(document.activeElement?.tagName)){let n=g.blocks.find(e=>String(e.id)===String(g.selectedId));if(!n)return;t.preventDefault(),g.error=``;try{await e(n.id),g.blocks=g.blocks.filter(e=>e.id!==n.id),g.selectedId=null,P(c,g,_)}catch(e){g.error=`Errore: `+e.message,P(c,g,_)}}};window.addEventListener(`keydown`,y)}catch(e){s.textContent=`Errore: `+e.message}}function A(e){let t=new Date,n=w(),r=t.getHours()*60+t.getMinutes(),i=Array.from({length:17},(e,t)=>{let n=c+t;return`<span style="top:${t*l}px">${String(n).padStart(2,`0`)}</span>`}).join(``),a=e.mobileDay??n;return`
    <div class="tt-grid-wrap" id="tt-grid-wrap" data-focus-day="${a}">
      <div class="sh">
        <div></div>
        ${m.map((e,t)=>`<div class="${t===n?`today`:``}${t===a?` is-focus`:``}" data-day-head="${t}" role="button" tabindex="0" aria-pressed="${t===a}">${e}</div>`).join(``)}
      </div>
      <div class="sb">
        <div class="sl" style="height:768px">${i}</div>
        ${m.map((t,i)=>{let a=e.blocks.filter(e=>e.day_of_week===i),o=O(a),c=a.map(t=>{let n=Math.max(t.start_minutes,f),r=Math.min(t.end_minutes,p);if(r<=n)return``;let i=E(n),a=Math.max(18,E(r)-i-1),c=S(t.color),l=C(c),u=o.get(String(t.id))||{col:0,totalCols:1},d=u.col/u.totalCols*100,m=100/u.totalCols;return`
          <div
            class="bl${e.selectedId!=null&&String(t.id)===String(e.selectedId)?` sel`:``}${a<30?` is-compact`:``}"
            data-block="${t.id}"
            tabindex="0"
            role="button"
            aria-label="${s(t.title)} ${y(t.start_minutes)}-${y(t.end_minutes)}"
            style="top:${i}px;height:${a}px;left:calc(${d}% + 2px);width:calc(${m}% - 4px);background:${c};color:${l}"
          >
            <div class="bl-handle top" data-resize="top" title="Trascina per cambiare l'ora di inizio"></div>
            <div class="bl-content">
              <span class="bl-title">${s(t.title)}</span>
              <small class="bl-time">${D(t.start_minutes,t.end_minutes,t.recurrence)}</small>
            </div>
            <div class="bl-handle bottom" data-resize="bottom" title="Trascina per allungare o accorciare"></div>
          </div>
        `}).join(``),l=i===n&&r>=f&&r<p?`<div class="nowl" style="top:${E(r)}px"></div>`:``;return`<div class="scol${i===n?` today`:``}" data-day="${i}" style="height:768px">${c}${l}</div>`}).join(``)}
      </div>
    </div>
  `}function j(e,t){let n=!!e,r=e||t.draft,i=S(r.color),a=Math.max(d,r.end_minutes-r.start_minutes),o=[...new Set([..._,...t.subjects.map(e=>S(e.color)).filter(Boolean)])].slice(0,10),c=`
    <div class="tt-chips">
      <button
        type="button"
        class="ghost tt-chip${r.subject_id?``:` active`}"
        data-pick-subject=""
      >Personale</button>
      ${t.subjects.map(e=>{let t=r.subject_id===e.id,n=S(e.color);return`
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
  `,l=`
    <div class="tt-day-pills" role="group" aria-label="Giorno della settimana">
      ${m.map((e,t)=>`
          <button
            type="button"
            class="ghost tt-pill${Number(r.day_of_week)===t?` active`:``}"
            data-pick-day="${t}"
          >${e}</button>
        `).join(``)}
    </div>
  `,u=`
    <div class="tt-dur-pills">
      ${g.map(e=>`
          <button
            type="button"
            class="ghost tt-pill${a===e.mins?` active`:``}"
            data-pick-dur="${e.mins}"
          >${e.label}</button>
        `).join(``)}
    </div>
  `,f=`
    <div class="tt-rec-pills">
      ${h.map(e=>`
          <button
            type="button"
            class="ghost tt-pill${(r.recurrence||`weekly`)===e.id?` active`:``}"
            data-pick-rec="${e.id}"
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
            <input type="time" step="900" data-field="start_minutes" value="${y(r.start_minutes)}" aria-label="Inizio" />
            <span class="muted">→</span>
            <input type="time" step="900" data-field="end_minutes" value="${y(r.end_minutes)}" aria-label="Fine" />
          </div>
          ${u}
        </div>

        <div class="tt-field-group">
          <span class="sub-field-lbl">Colore</span>
          ${p}
        </div>

        <div class="tt-field-group">
          <span class="sub-field-lbl">Ricorrenza</span>
          ${f}
        </div>

        ${n?``:`<button type="button" id="tt-create-submit">+ Aggiungi all'orario</button>`}
      </div>
    </section>
  `}function M(e){let t=Math.floor(e/60),n=Math.round(e%60);return n?`${t}h ${n}m`:`${t}h`}function N(e,t){let n=e.closest(`.tt-page`)?.querySelector(`#tt-stats`);if(!n)return;let r={weekly:1,biweekly:.5,once:0},i=t.blocks.reduce((e,t)=>e+(t.end_minutes-t.start_minutes)*(r[t.recurrence]??1),0),a=new Set(t.blocks.map(e=>e.subject_id).filter(Boolean)).size,o=new Set(t.blocks.map(e=>e.day_of_week)),s=[0,1,2,3,4].filter(e=>!o.has(e)).length;n.innerHTML=`
    <span><strong>${M(i)}</strong> a settimana</span>
    <span><strong>${t.blocks.length}</strong> blocchi</span>
    <span><strong>${a}</strong> materie</span>
    <span><strong>${s}</strong> giorni liberi</span>
  `,n.hidden=!1}function P(e,t,n){N(e,t);let r=t.selectedId==null?null:t.blocks.find(e=>String(e.id)===String(t.selectedId))||null;if(r&&(t.mobileDay=r.day_of_week),e.innerHTML=`
    ${t.error?`<p class="muted tt-err">${s(t.error)}</p>`:``}
    <div class="tt-layout">
      <section class="card tt-grid-card">
        <div class="tt-grid-hint">
          <span><span class="tt-hint-phone">Tocca un giorno per vederlo · </span>Trascina i blocchi per spostarli · Usa i bordi superiore/inferiore per allungarli · Clicca o trascina su uno spazio vuoto per crearne uno nuovo</span>
        </div>
        ${A(t)}
      </section>
      <aside class="tt-sidebar">
        ${j(r,t)}
      </aside>
    </div>
  `,t.focusTitleOnDraw){t.focusTitleOnDraw=!1;let n=e.querySelector(`#tt-title-input`);n&&(n.focus(),n.select())}F(e,t,n),I(e,t,r,n)}function F(e,n,r){let i=e.querySelector(`#tt-grid-wrap`);if(!i)return;let a=[...i.querySelectorAll(`.scol[data-day]`)],o=[...i.querySelectorAll(`[data-day-head]`)],c=()=>{a.forEach(e=>e.classList.remove(`drop-target`)),o.forEach(e=>e.classList.remove(`drop-target`))},u=e=>{c(),a[e]?.classList.add(`drop-target`),o[e]?.classList.add(`drop-target`)},m=e=>{let t=a.map((e,t)=>({i:t,r:e.getBoundingClientRect()})).filter(e=>e.r.width>0);for(let{i:n,r}of t)if(e>=r.left&&e<=r.right)return n;return t.length?e<t[0].r.left?t[0].i:t[t.length-1].i:0},h=e=>{n.mobileDay=e,i.dataset.focusDay=String(e),o.forEach((t,n)=>{t.classList.toggle(`is-focus`,n===e),t.setAttribute(`aria-pressed`,String(n===e))})};o.forEach((e,t)=>{e.addEventListener(`click`,()=>h(t)),e.addEventListener(`keydown`,e=>{(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),h(t))})}),i.querySelectorAll(`[data-block]`).forEach(t=>{t.addEventListener(`keydown`,i=>{(i.key===`Enter`||i.key===` `)&&(i.preventDefault(),n.selectedId=t.dataset.block,n.error=``,P(e,n,r))})});let g=!1;i.addEventListener(`pointerdown`,i=>{if(i.button!==0&&i.pointerType===`mouse`)return;let o=i.target.closest(`[data-resize]`),h=i.target.closest(`[data-block]`);if(o&&h){let a=n.blocks.find(e=>String(e.id)===String(h.dataset.block));if(!a)return;i.preventDefault(),i.stopPropagation();let s=o.dataset.resize,c=a.start_minutes,u=a.end_minutes,m=c,_=u,v=i.clientY,y=h.querySelector(`.bl-time`);h.classList.add(`is-interacting`),document.body.classList.add(`tt-resizing`);let S=e=>{let t=(e.clientY-v)/l*60;s===`bottom`?_=x(b(u+t),c+d,p):m=x(b(c+t),f,u-d);let n=E(m),r=Math.max(18,E(_)-n-1);h.style.top=`${n}px`,h.style.height=`${r}px`,h.classList.toggle(`is-compact`,r<30),y&&(y.textContent=D(m,_,a.recurrence))},C=()=>{window.removeEventListener(`pointermove`,S),window.removeEventListener(`pointerup`,T),window.removeEventListener(`pointercancel`,w),h.classList.remove(`is-interacting`),document.body.classList.remove(`tt-resizing`)},w=()=>{C(),P(e,n,r)},T=async()=>{if(C(),g=!0,setTimeout(()=>{g=!1},50),m===c&&_===u)n.selectedId=a.id,P(e,n,r);else{n.selectedId=a.id,a.start_minutes=m,a.end_minutes=_,P(e,n,r);try{let e=await t(a.id,{start_minutes:m,end_minutes:_});Object.assign(a,e)}catch(t){a.start_minutes=c,a.end_minutes=u,n.error=`Errore: `+t.message,P(e,n,r)}}};window.addEventListener(`pointermove`,S),window.addEventListener(`pointerup`,T),window.addEventListener(`pointercancel`,w);return}if(h){let o=n.blocks.find(e=>String(e.id)===String(h.dataset.block));if(!o)return;i.preventDefault();let s=o.day_of_week,d=o.start_minutes,_=o.end_minutes,v=_-d,y=s,S=d,C=_,w=!1,T=i.clientX,O=i.clientY,k=h.querySelector(`.bl-time`),A=e=>{if(!w&&Math.hypot(e.clientX-T,e.clientY-O)<4)return;w||(w=!0,h.classList.add(`is-interacting`),document.body.classList.add(`tt-moving`),h.style.left=`2px`,h.style.width=`calc(100% - 4px)`);let t=m(e.clientX);t!==y&&a[t]&&(y=t,a[t].appendChild(h)),u(y);let n=(e.clientY-O)/l*60;S=x(b(d+n),f,p-v),C=S+v,h.style.top=`${E(S)}px`,k&&(k.textContent=D(S,C,o.recurrence))},j=()=>{window.removeEventListener(`pointermove`,A),window.removeEventListener(`pointerup`,N),window.removeEventListener(`pointercancel`,M),h.classList.remove(`is-interacting`),document.body.classList.remove(`tt-moving`),c()},M=()=>{j(),P(e,n,r)},N=async()=>{if(j(),w&&(g=!0,setTimeout(()=>{g=!1},50)),!w)n.selectedId=o.id,n.error=``,P(e,n,r);else if(n.selectedId=o.id,y===s&&S===d&&C===_)P(e,n,r);else{o.day_of_week=y,o.start_minutes=S,o.end_minutes=C,P(e,n,r);try{let e=await t(o.id,{day_of_week:y,start_minutes:S,end_minutes:C});Object.assign(o,e)}catch(t){o.day_of_week=s,o.start_minutes=d,o.end_minutes=_,n.error=`Errore: `+t.message,P(e,n,r)}}};window.addEventListener(`pointermove`,A),window.addEventListener(`pointerup`,N),window.addEventListener(`pointercancel`,M);return}let _=i.target.closest(`.scol[data-day]`);if(_&&i.pointerType===`mouse`){i.preventDefault();let e=Number(_.dataset.day),t=_.getBoundingClientRect(),a=x(b(T(i.clientY-t.top)),f,1365),o=a,l=x(a+60,a+d,p),m=!1,h=document.createElement(`div`),v=n.subjects.find(e=>e.id===n.draft.subject_id),w=S(v?.color||n.draft.color),D=n.draft.title.trim()||v?.name||`Nuovo blocco`;h.className=`bl tt-draft`,h.style.background=w,h.style.color=C(w),h.innerHTML=`<div class="bl-content"><span class="bl-title">${s(D)}</span><small class="bl-time"></small></div>`;let O=()=>{let e=E(o),t=Math.max(18,E(l)-e-1);h.style.top=`${e}px`,h.style.height=`${t}px`,h.querySelector(`.bl-time`).textContent=`${y(o)}–${y(l)}`},k=i.clientY,A=n=>{if(!m&&Math.abs(n.clientY-k)>=8&&(m=!0,_.appendChild(h),u(e)),!m)return;let r=x(b(T(n.clientY-t.top)),f,p);r>=a?(o=a,l=x(Math.max(a+d,r),435,p)):(o=x(r,f,a-d),l=a),O()},j=()=>{window.removeEventListener(`pointermove`,A),window.removeEventListener(`pointerup`,N),window.removeEventListener(`pointercancel`,M),h.remove(),c()},M=()=>j(),N=()=>{j(),g=!0,setTimeout(()=>{g=!1},50),r({day_of_week:e,start_minutes:o,end_minutes:l})};window.addEventListener(`pointermove`,A),window.addEventListener(`pointerup`,N),window.addEventListener(`pointercancel`,M)}}),i.addEventListener(`click`,e=>{if(g||e.target.closest(`[data-block]`))return;let t=e.target.closest(`.scol[data-day]`);if(!t)return;let n=Number(t.dataset.day),i=t.getBoundingClientRect(),a=x(b(T(e.clientY-i.top)),f,1365);r({day_of_week:n,start_minutes:a,end_minutes:x(a+60,a+d,p)})})}function I(n,r,i,a){let o=n.querySelector(`#tt-panel`);if(!o)return;let s=!!i,c=async e=>{if(!s){Object.assign(r.draft,e),P(n,r,a);return}r.error=``;let o={...i};Object.assign(i,e),P(n,r,a);try{let n=await t(i.id,e);Object.assign(i,n)}catch(e){Object.assign(i,o),r.error=`Errore: `+e.message,P(n,r,a)}},l=o.querySelector(`[data-field="title"]`);l&&(l.addEventListener(`input`,e=>{if(!s){r.draft.title=e.target.value;return}let t=e.target.value.trim()||`Senza nome`,a=n.querySelector(`[data-block="${i.id}"] .bl-title`);a&&(a.textContent=t)}),l.addEventListener(`change`,e=>{if(!s){r.draft.title=e.target.value;return}let t=e.target.value.trim()||`Senza nome`;t!==i.title&&c({title:t})}),l.addEventListener(`keydown`,e=>{e.key===`Enter`&&(e.preventDefault(),s?l.blur():a())})),o.querySelector(`[data-field="color"]`)?.addEventListener(`change`,e=>{c({color:e.target.value})}),o.querySelectorAll(`[data-pick-color]`).forEach(e=>e.addEventListener(`click`,()=>{c({color:e.dataset.pickColor})})),o.querySelectorAll(`[data-pick-subject]`).forEach(e=>e.addEventListener(`click`,()=>{let t=e.dataset.pickSubject||null,n=s?i:r.draft,a=r.subjects.find(e=>e.id===n.subject_id),o=r.subjects.find(e=>e.id===t),l={subject_id:t};if(o){l.color=S(o.color);let e=(n.title||``).trim();(!e||e===`Nuovo`||e===`Nuovo blocco`||e===`Senza nome`||a&&e===a.name)&&(l.title=o.name)}else!s&&a&&n.title===a.name&&(l.title=``);c(l)})),o.querySelectorAll(`[data-pick-day]`).forEach(e=>e.addEventListener(`click`,()=>{c({day_of_week:Number(e.dataset.pickDay)})})),o.querySelectorAll(`[data-pick-dur]`).forEach(e=>e.addEventListener(`click`,()=>{let t=Number(e.dataset.pickDur),n=(s?i:r.draft).start_minutes,a=n+t;a>p&&(a=p,n=Math.max(f,a-t)),c({start_minutes:n,end_minutes:a})})),o.querySelectorAll(`[data-pick-rec]`).forEach(e=>e.addEventListener(`click`,()=>{c({recurrence:e.dataset.pickRec})})),o.querySelector(`[data-field="start_minutes"]`)?.addEventListener(`change`,e=>{if(!e.target.value)return;let t=s?i:r.draft,n=x(v(e.target.value),0,1425),a=t.end_minutes;a<=n&&(a=Math.min(1440,n+60)),a<=n||c({start_minutes:n,end_minutes:a})}),o.querySelector(`[data-field="end_minutes"]`)?.addEventListener(`change`,e=>{if(!e.target.value)return;let t=s?i:r.draft,n=x(v(e.target.value),d,1440),a=t.start_minutes;n<=a&&(a=Math.max(0,n-60)),n<=a||c({start_minutes:a,end_minutes:n})}),o.querySelector(`#tt-create-submit`)?.addEventListener(`click`,()=>{a({},!1)}),o.querySelector(`[data-action="duplicate"]`)?.addEventListener(`click`,async()=>{if(!i)return;let e=i.end_minutes-i.start_minutes,t=i.day_of_week,n=i.end_minutes,r=n+e;r>p&&(t=(t+1)%7,n=i.start_minutes,r=i.end_minutes),await a({day_of_week:t,start_minutes:n,end_minutes:r,title:i.title,color:i.color,subject_id:i.subject_id,recurrence:i.recurrence},!1)}),o.querySelector(`[data-action="delete"]`)?.addEventListener(`click`,async()=>{if(i){r.error=``;try{await e(i.id),r.blocks=r.blocks.filter(e=>e.id!==i.id),r.selectedId=null,P(n,r,a)}catch(e){r.error=`Errore: `+e.message,P(n,r,a)}}}),o.querySelector(`[data-action="close"]`)?.addEventListener(`click`,()=>{r.selectedId=null,P(n,r,a)})}export{k as renderTimetable};