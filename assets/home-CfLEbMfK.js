import{$n as e,A as t,At as n,Bn as r,Et as i,Gn as a,Gt as o,Hn as s,In as c,J as l,Kn as u,Kt as d,Ln as f,Mn as p,Mt as m,Qt as h,St as g,Tt as _,Un as v,Vn as y,Wn as ee,X as b,Z as x,_t as S,at as te,bt as ne,ct as re,d as C,f as w,gn as T,ht as E,it as D,j as O,jt as k,lt as A,nr as j,nt as M,rt as ie,st as N,u as ae,ut as P,wt as oe,yt as se}from"./index-dw-Rez_A.js";import{r as ce,t as F}from"./format-DIk9v5nd.js";import{l as le,r as ue}from"./calculations-BiiBCiSM.js";import{n as de}from"./scene-CnOH7x2a.js";import{a as I,i as fe,n as pe,r as me,t as he}from"./annotations-BO1evLPS.js";import{n as L,t as ge}from"./confirm-uSADZOJc.js";import{i as R,n as _e,r as ve,t as z}from"./format-fGLRuumC.js";import{r as ye,s as be,v as xe}from"./state-k2qYLAQO.js";var B=[{key:`holiday`,label:`Vacanza`,color:`#c5c9d3`,style:`fill`,hint:`Niente lezioni: il Piano sposta lo studio negli altri giorni.`},{key:`session`,label:`Sessione`,color:`#5fd0d0`,style:`outline`,hint:`Periodo di esami: le lezioni restano in calendario.`},{key:`event`,label:`Impegno`,color:`#b69cff`,style:`outline`,hint:`Viaggi, visite e simili: le lezioni restano in calendario.`}],Se=[{key:`outline`,label:`Contorno`},{key:`fill`,label:`Sfondo`},{key:`both`,label:`Contorno e sfondo`},{key:`bar`,label:`Striscia`}],Ce=[`#c5c9d3`,`#6fcf97`,`#5fd0d0`,`#b69cff`,`#4f8cff`,`#e0a0dc`,`#ff7b7b`,`#ffa545`,`#ffd23f`],we=60;function V(e){return B.find(t=>t.key===e)||B[2]}function H(e,t){let[n,r,i]=e.split(`-`).map(Number),o=new Date(n,r-1,i+t,12,0,0);return a(o.getFullYear(),o.getMonth(),o.getDate())}function U(e,t){return Math.round((new Date(t+`T12:00:00`)-new Date(e+`T12:00:00`))/864e5)+1}function Te(e){let t=(e.notes||``).match(/^(?:\[color:(#[0-9a-f]{6})\]\s*)?(?:\[type:(session|event)\]\s*)?(?:\[style:(outline|fill|both|bar)\]\s*)?(.*)$/is),n=e.kind===`holiday`?`holiday`:t[2]?.toLowerCase()||(/^sessione/i.test(e.title||``)?`session`:`event`);return{...e,type:n,color:t[1]?.toLowerCase()||V(n).color,style:t[3]?.toLowerCase()||V(n).style,noteText:t[4].trim()}}function Ee({type:e,color:t,style:n,noteText:r}){return[`[color:${t}]`,e===`holiday`?``:`[type:${e}]`,`[style:${n}]`,r].filter(Boolean).join(` `)}function De(e,t){return e.type===t.type&&e.color===t.color&&e.style===t.style&&e.title.trim().toLowerCase()===t.title.trim().toLowerCase()}function W(e,t){let n=V(e),r=t.filter(e=>e.type===n.key&&e.title.toLowerCase()===n.label.toLowerCase()).sort((e,t)=>t.created_at.localeCompare(e.created_at))[0];return{color:(r||n).color,style:(r||n).style}}function Oe(e,t){return t.filter(t=>t.id!==e.id&&t.type===e.type&&t.title.toLowerCase()===e.title.toLowerCase())}async function ke(e){let t=(await N()).map(Te),{start:n,end:r,noteText:i}=e,a=[],o=()=>t.find(t=>t.id!==e.id&&!a.includes(t)&&De(e,t)&&n<=H(t.end_date,1)&&r>=H(t.start_date,-1));for(let e=o();e;e=o())a.push(e),e.start_date<n&&(n=e.start_date),e.end_date>r&&(r=e.end_date),i||=e.noteText;let s={title:e.title,kind:e.type===`holiday`?`holiday`:`event`,start_date:n,end_date:r,notes:Ee({...e,noteText:i})},c=e.id||a.shift()?.id;c?await m(c,s):await w(s);for(let e of a)await O(e.id)}function Ae(e,t,n){let r=[e];if(!n||U(e,t)>6)return r;for(let t=H(e,7);t<=n&&r.length<we;t=H(t,7))r.push(t);return r}async function je(e,t=[]){let n=U(e.start,e.end)-1,r={...e,title:e.title.trim()||V(e.type).label,noteText:e.noteText.trim()};for(let e of t)await m(e.id,{notes:Ee({...e,color:r.color,style:r.style})});let i=e.id?[e.start]:Ae(e.start,e.end,e.repeatUntil);for(let e of i)await ke({...r,start:e,end:H(e,n)})}function Me({title:e,kind:t,start_date:n,end_date:r,subject_id:i,notes:a}){return{title:e,kind:t,start_date:n,end_date:r,subject_id:i,notes:a}}async function G(e){return await O(e.id),()=>w(Me(e))}async function Ne(e,t){let{id:n,start_date:r,end_date:i}=e;if(r===i)return G(e);let a=()=>m(n,{start_date:r,end_date:i});if(t===r)return await m(n,{start_date:H(t,1)}),a;if(t===i)return await m(n,{end_date:H(t,-1)}),a;let o=await w({...Me(e),start_date:H(t,1)});return await m(n,{end_date:H(t,-1)}),async()=>{await a(),await O(o.id)}}var Pe=`draft`,Fe=3,Ie=3,Le=10,Re=e=>e.style===`outline`||e.style===`both`,ze=e=>e.style===`fill`||e.style===`both`,K={session:{label:`Sessioni di studio`,color:`#4f8cff`},review:{label:`Ripassi`,color:`#e0a0dc`},task:{label:`Scadenze`,color:`#ffa545`},lesson:{label:`Orario`,color:`#7fd6a0`},note:{label:`Annotazioni`,color:`#ffd23f`}};function q(e){let[,t,n]=e.split(`-`).map(Number);return`${n} ${s[t-1].slice(0,3).toLowerCase()}`}function J(e,t){let n=U(e,t);return n===1?q(e):`${q(e)} → ${q(t)} · ${n} giorni`}function Be(e,t){return e<=t?{start:e,end:t}:{start:t,end:e}}function Ve(e){let t=[...e].sort((e,t)=>U(t.start_date,t.end_date)-U(e.start_date,e.end_date)),n=new Map;for(let e of t){let t=[...n].filter(([t])=>t.start_date<=e.end_date&&t.end_date>=e.start_date).map(([,e])=>e),r=0;for(;t.includes(r);)r++;n.set(e,r)}return n}function He(e,t){let n=[],r=new Map;e.forEach((e,i)=>{for(let a of e?.periods||[]){let o=e?.iso===a.start_date||e?.iso===t;if(a.style!==`bar`&&!r.has(a.id)&&!o)continue;if(r.has(a.id)){r.get(a.id).to=i;continue}let s={id:a.id,title:a.title,color:a.color,name:a.style!==`bar`,from:i,to:i,start:a.start_date,end:a.end_date};r.set(a.id,s),n.push(s)}}),n.sort((e,t)=>t.to-t.from-(e.to-e.from)||e.from-t.from),e.forEach((e,t)=>{for(let r of e?.meta.exams||[])n.push({exam:!0,title:r.examTitle,color:`#ff5a5f`,from:t,to:t,start:e.iso,end:e.iso})});let i=[];for(let e of n){let t=i.findIndex(t=>t.every(t=>e.to<t.from||e.from>t.to));t<0&&(t=i.push([])-1),i[t].push(e),e.lane=t}return{bars:n,lanes:i.length}}function Ue(e,{initialDate:t,getDayMeta:n,getPeriods:r,onSelect:i,onChange:o}){let c=new Date,l=a(c.getFullYear(),c.getMonth(),c.getDate()),d=t||l,[f,p]=d.split(`-`).map(Number);p--;let m=null,h=null,g=null,_=null,v=!1;e.innerHTML=`
    <div class="cal-head">
      <div class="cal-nav">
        <button type="button" class="icon-btn" data-nav="-1" aria-label="Mese precedente">‹</button>
        <strong class="cal-title"></strong>
        <button type="button" class="icon-btn" data-nav="1" aria-label="Mese successivo">›</button>
        <button type="button" class="ghost cal-head-btn" data-today>Oggi</button>
      </div>
      <button type="button" class="ghost cal-head-btn" data-new-period>+ Segna giorni</button>
    </div>
    <div class="cal-editor"></div>
    <div class="cal-dow-row">
      ${[`lun`,`mar`,`mer`,`gio`,`ven`,`sab`,`dom`].map(e=>`<div class="cal-dow">${e}</div>`).join(``)}
    </div>
    <div class="cal-grid">
      <div class="cal-weeks"></div>
      <svg class="cal-outlines" aria-hidden="true"></svg>
    </div>
    <div class="cal-day-periods"></div>
    <div class="cal-legend">
      ${Object.values(K).map(e=>`<span><i style="background:${e.color}"></i>${e.label}</span>`).join(``)}
      <span class="cal-tip">Trascina sui giorni per segnarli. Clicca un giorno segnato per toglierlo o modificarlo.</span>
    </div>
  `;let y=e.querySelector(`.cal-weeks`),b=e.querySelector(`.cal-outlines`),x=e.querySelector(`.cal-editor`),S=e.querySelector(`.cal-day-periods`);function te(e){let t=[];return e.plannedSessions.length&&t.push(K.session),e.reviews.length&&t.push(K.review),e.tasks.length&&t.push(K.task),e.lessons.length&&t.push(K.lesson),e.annotations.length&&t.push(K.note),t.map(e=>`<i style="background:${e.color}" title="${u(e.label)}"></i>`).join(``)}function ne(e){if(!e)return`<div class="cal-cell empty"></div>`;let t=[`cal-cell`];e.iso===l&&t.push(`today`),e.iso===d&&t.push(`selected`);let n=e.periods.filter(ze).sort((e,t)=>U(e.start_date,e.end_date)-U(t.start_date,t.end_date))[0];return n&&t.push(`filled`),`
      <button type="button" class="${t.join(` `)}" data-date="${e.iso}"${n?` style="--c:${u(n.color)}"`:``}>
        <span class="cal-num">${Number(e.iso.slice(8))}</span>
        <span class="cal-dots">${te(e.meta)}</span>
      </button>`}function re(e,t){let n=[`cal-bar`];e.start===t[e.from].iso&&n.push(`starts`),e.end===t[e.to].iso&&n.push(`ends`),e.exam&&n.push(`exam`),e.name&&n.push(`name`);let r=`--c:${u(e.color)}; grid-column:${e.from+1} / ${e.to+2}; grid-row:${e.lane+1}`;return e.exam?`<span class="${n.join(` `)}" style="${r}">${u(e.title)}</span>`:`<button type="button" class="${n.join(` `)}" style="${r}" data-bar="${u(e.id)}" title="${u(e.title)} (${u(J(e.start,e.end))})">${u(e.title)}</button>`}function C(){let e=r();if(!m)return e;let t={...m,id:Pe,title:m.title.trim()||V(m.type).label,start_date:m.start,end_date:m.end};return[...e.filter(e=>e.id!==m.id),t]}function w(){e.querySelector(`.cal-title`).textContent=`${s[p]} ${f}`,e.querySelector(`[data-today]`).hidden=f===c.getFullYear()&&p===c.getMonth();let t=C(),r=a(f,p,1),i=ee(f,p).map(e=>{if(e===null)return null;let r=a(f,p,e);return{iso:r,meta:n(r),periods:t.filter(e=>e.start_date<=r&&e.end_date>=r)}}),o=``;for(let e=0;e<i.length;e+=7){let t=i.slice(e,e+7),{bars:n,lanes:a}=He(t,r);o+=`
        <div class="cal-week" style="--lanes:${Math.max(a,2)}">
          ${t.map(ne).join(``)}
          <div class="cal-bars">${n.map(e=>re(e,t)).join(``)}</div>
        </div>`}y.innerHTML=o,O(),D(),T()}function T(){let e=m?[]:r().filter(e=>e.start_date<=d&&e.end_date>=d);S.innerHTML=`
      ${e.map(e=>`
        <div class="cal-day-period" style="--c:${u(e.color)}">
          <span><strong>${u(e.title)}</strong> ${u(J(e.start_date,e.end_date))}</span>
          ${e.start_date===e.end_date?``:`<button type="button" class="ghost" data-remove-day="${u(e.id)}">Togli solo il ${u(q(d))}</button>`}
          <button type="button" class="ghost" data-remove="${u(e.id)}">Togli${e.start_date===e.end_date?``:` tutto`}</button>
          <button type="button" class="ghost" data-edit="${u(e.id)}">Modifica</button>
        </div>`).join(``)}
      ${_?`<div class="cal-undo" role="status">${u(_.text)} <button type="button" class="ghost" data-undo>Annulla</button></div>`:``}
    `}async function E(e,t){S.querySelectorAll(`button`).forEach(e=>e.disabled=!0),_=null;try{_={text:e,run:await o(t)}}catch(e){L(`Errore: `+e.message)}T()}function D(){let e=y.getBoundingClientRect();if(!e.width)return;let t=[...y.querySelectorAll(`.cal-week`)].map(e=>[...e.querySelectorAll(`[data-date]`)].map(e=>({iso:e.dataset.date,rect:e.getBoundingClientRect()}))),n=t[0][0].iso,r=t.at(-1).at(-1).iso,i=C().filter(e=>Re(e)&&e.start_date<=r&&e.end_date>=n),a=``;for(let[n,r]of Ve(i)){let i=Fe-r*Ie;for(let r of t){let t=r.filter(e=>e.iso>=n.start_date&&e.iso<=n.end_date);if(!t.length)continue;let[o,s]=[t[0].rect,t.at(-1).rect],c=Math.round(o.left-e.left)-i,l=Math.round(o.top-e.top)-i,d=Math.round(s.right-e.left)+i-c,f=Math.round(o.bottom-e.top)+i-l;a+=`<rect x="${c}" y="${l}" width="${d}" height="${f}" rx="${Le+i}" stroke="${u(n.color)}"${n.id===Pe?` class="draft"`:``} />`}}b.innerHTML=a}function O(){let e=g?.moved?Be(g.from,g.to):m;y.style.setProperty(`--range`,m?.color||B[0].color),y.classList.toggle(`picking`,!!m),y.querySelectorAll(`[data-date]`).forEach(t=>{let n=t.dataset.date;t.classList.toggle(`in-range`,!!(e&&n>=e.start&&n<=e.end))})}function k(e,t){Object.assign(m,Be(e,t));let n=x.querySelector(`form`);n.elements.start.value=m.start,n.elements.end.value=m.end,N(),w()}function A(e){_=null,m={id:null,type:`holiday`,title:``,noteText:``,repeatUntil:``,applyAll:!1,...W(`holiday`,r()),...e},h=null,ie(),w()}function j(){m=null,h=null,x.innerHTML=``,w()}function M(e){let t=r().find(t=>t.id===e);t&&A({id:t.id,type:t.type,title:t.title,color:t.color,style:t.style,noteText:t.noteText,start:t.start_date,end:t.end_date})}function ie(){let e=r().find(e=>e.id===m.id),t=e?Oe(e,r()).length:0,n=m.id?[]:r().filter(e=>e.end_date>=l);x.innerHTML=`
      <form class="cal-form">
        <div class="cal-form-row">
          <div class="cal-types" role="group" aria-label="Tipo">
            ${B.map(e=>`<button type="button" class="cal-type" data-type="${e.key}" style="--c:${e.color}">${e.label}</button>`).join(``)}
          </div>
          <input type="text" name="title" value="${u(m.title)}" aria-label="Nome" maxlength="80" />
          <button type="button" class="ghost cal-close" data-close aria-label="Chiudi">✕</button>
        </div>
        <div class="cal-form-row">
          <label>Dal <input type="date" name="start" value="${m.start}" required /></label>
          <label>al <input type="date" name="end" value="${m.end}" required /></label>
          ${m.id?``:`<label class="cal-repeat">Ripeti ogni settimana fino al <input type="date" name="repeatUntil" /></label>`}
        </div>
        <div class="cal-form-row">
          <div class="cal-types" role="group" aria-label="Evidenziazione">
            ${Se.map(e=>`<button type="button" class="cal-type" data-style="${e.key}"><i class="cal-sample ${e.key}"></i>${e.label}</button>`).join(``)}
          </div>
          <div class="cal-colors" role="group" aria-label="Colore">
            ${Ce.map(e=>`<button type="button" data-color="${e}" style="--c:${e}" aria-label="Colore ${e}"></button>`).join(``)}
            <input type="color" name="color" aria-label="Altro colore" title="Altro colore" />
          </div>
          ${t?`<label><input type="checkbox" name="applyAll" /> Stesso aspetto per tutti i «${u(e.title)}» (${t+1})</label>`:``}
        </div>
        <div class="cal-form-row">
          <input type="text" name="noteText" value="${u(m.noteText)}" placeholder="Note (facoltative)" aria-label="Note" />
          ${m.id?`<button type="button" class="ghost cal-delete" data-delete>Elimina</button>`:``}
          <button type="submit" class="cal-save"></button>
        </div>
        <p class="cal-form-msg" role="status"></p>
        ${n.length?`<details class="cal-marked">
                <summary>Già segnati da oggi in poi (${n.length})</summary>
                <div>${n.map(e=>`<button type="button" class="cal-marked-item" data-edit="${u(e.id)}" style="--c:${u(e.color)}"><strong>${u(e.title)}</strong> ${u(J(e.start_date,e.end_date))}</button>`).join(``)}</div>
              </details>`:``}
      </form>
    `,N()}function N(){let e=x.querySelector(`form`),t=V(m.type);e.elements.title.placeholder=`Nome (${t.label})`,e.querySelectorAll(`[data-type]`).forEach(e=>e.setAttribute(`aria-pressed`,e.dataset.type===m.type)),e.style.setProperty(`--c`,m.color),e.elements.color.value=m.color,e.querySelectorAll(`[data-style]`).forEach(e=>e.setAttribute(`aria-pressed`,e.dataset.style===m.style)),e.querySelectorAll(`[data-color]`).forEach(e=>e.setAttribute(`aria-pressed`,e.dataset.color===m.color));let n=U(m.start,m.end),r=e.querySelector(`.cal-save`);if(m.id)r.textContent=`Salva`;else{e.querySelector(`.cal-repeat`).hidden=n>6;let t=Ae(m.start,m.end,m.repeatUntil).length;r.textContent=t>1?`Segna ${t} settimane`:n===1?`Segna 1 giorno`:`Segna ${n} giorni`}let i=e.querySelector(`.cal-form-msg`);i.classList.remove(`error`),i.textContent=h?`Dal ${q(h)}: ora clicca l'ultimo giorno.`:`${t.hint} Per scegliere le date trascina sui giorni, oppure clicca il primo e l'ultimo.`}async function ae(e){let t=x.querySelector(`form`),n=t.querySelectorAll(`button`);n.forEach(e=>e.disabled=!0);try{await e(),j()}catch(e){n.forEach(e=>e.disabled=!1);let r=t.querySelector(`.cal-form-msg`);r.classList.add(`error`),r.textContent=`Errore: `+e.message}}function P(e){return document.elementsFromPoint(e.clientX,e.clientY).find(e=>e.matches(`.cal-cell[data-date]`)&&y.contains(e))?.dataset.date||null}return y.addEventListener(`pointerdown`,e=>{if(v=!1,e.button!==0||e.pointerType!==`mouse`)return;let t=P(e);if(!t)return;g={from:t,to:t,moved:!1};let n=e=>{let t=P(e);t&&t!==g.to&&(g.to=t,g.moved=!0,O())},r=e=>{window.removeEventListener(`pointermove`,n),window.removeEventListener(`pointerup`,r),window.removeEventListener(`pointercancel`,r);let{to:i,moved:a}=g;g=null,a&&(v=!0,e.type===`pointercancel`||t===i&&!m?O():m?(h=null,k(t,i)):A(Be(t,i)))};window.addEventListener(`pointermove`,n),window.addEventListener(`pointerup`,r),window.addEventListener(`pointercancel`,r)}),y.addEventListener(`click`,e=>{let t=v&&e.detail>0;if(v=!1,t)return;let n=e.target.closest(`[data-bar]`);if(n){M(n.dataset.bar);return}let r=e.target.closest(`[data-date]`)?.dataset.date;if(r){if(m){let e=h;h=e?null:r,k(e||r,r)}else d=r,_=null,w(),i(d)}}),S.addEventListener(`click`,async e=>{let t=e.target.closest(`button`);if(!t)return;if(`undo`in t.dataset){let{run:e}=_;_=null,t.disabled=!0;try{await o(e)}catch(e){L(`Errore: `+e.message)}T();return}let{remove:n,removeDay:i,edit:a}=t.dataset;if(a){M(a);return}let s=r().find(e=>e.id===(n||i));if(!s)return;let c=d;n?E(`«${s.title}» rimosso dal calendario.`,()=>G(s)):E(`${q(c)} tolto da «${s.title}».`,()=>Ne(s,c))}),e.querySelector(`.cal-head`).addEventListener(`click`,e=>{if(e.target.closest(`[data-new-period]`)){m?j():A({start:d,end:d});return}if(e.target.closest(`[data-today]`)){f=c.getFullYear(),p=c.getMonth(),d=l,w(),i(d);return}let t=e.target.closest(`[data-nav]`);if(!t)return;let n=new Date(f,p+Number(t.dataset.nav),1);f=n.getFullYear(),p=n.getMonth(),w()}),x.addEventListener(`click`,e=>{let t=e.target.closest(`button`);if(t&&m){if(`close`in t.dataset)j();else if(t.dataset.edit){let e=r().find(e=>e.id===t.dataset.edit);if(!e)return;f=Number(e.start_date.slice(0,4)),p=Number(e.start_date.slice(5,7))-1,M(e.id)}else if(t.dataset.type){let e=V(t.dataset.type),n=W(m.type,r());m.color===n.color&&m.style===n.style&&Object.assign(m,W(e.key,r())),m.type=e.key,N(),w()}else if(t.dataset.color)m.color=t.dataset.color,N(),w();else if(t.dataset.style)m.style=t.dataset.style,N(),w();else if(`delete`in t.dataset){let e=r().find(e=>e.id===m.id);if(!e)return;j(),E(`«${e.title}» rimosso dal calendario.`,()=>G(e))}}}),x.addEventListener(`input`,e=>{let{name:t,value:n}=e.target;t===`noteText`&&(m.noteText=n),(t===`title`||t===`color`)&&(m[t]=n,t===`color`&&N(),w())}),x.addEventListener(`change`,e=>{let{name:t,value:n}=e.target;t===`applyAll`?m.applyAll=e.target.checked:t===`repeatUntil`?(m.repeatUntil=n,N()):t===`start`&&n?(h=null,k(n,n>m.end?n:m.end)):t===`end`&&n&&(h=null,k(n<m.start?n:m.start,n))}),x.addEventListener(`submit`,e=>{e.preventDefault();let t={...m},n=r().find(e=>e.id===m.id),i=n&&m.applyAll?Oe(n,r()):[];ae(()=>o(()=>je(t,i)))}),e.addEventListener(`keydown`,e=>{e.key===`Escape`&&m&&j()}),w(),new ResizeObserver(D).observe(y),{refresh:w}}async function We(e,t){let n=y();if(T(t.exams,n).length)try{let[r,i]=await Promise.all([E(),b(n)]);if(!r.length)return;let a=await S([...new Set(r.map(e=>e.subject_id))]),o=await be({today:n,notes:r,exams:t.exams,subjects:new Map(t.subjects.map(e=>[e.id,e])),schedule:t.schedule,items:t.items,programNotes:a,planDay:i});e.isConnected&&Ge(e,o)}catch(e){console.warn(`Piano di oggi non caricato:`,e.message)}}function Ge(e,t){let n=t.planDay?.items||[],r=t.rest.days.find(e=>e.items.length);if(e.hidden=!0,!n.length&&!r)return;let i=(t.planDay?.extras||[]).filter(e=>!e.done);e.hidden=!1,e.innerHTML=`
    <div class="home-ov-head">
      <h3>Piano di oggi</h3>
      <div class="bento-daily-meta">
        ${n.length?`<span class="badge">${F(R(n.filter(e=>e.done)))} di ${F(R(n))}</span>`:``}
        <a class="home-ov-link" href="#piano">Apri ›</a>
      </div>
    </div>
    ${n.length?`<ul class="home-plan-list">${n.map(e=>Ke(t,e)).join(``)}</ul>`:`<p class="muted home-ov-empty">${t.schedule.isHoliday(t.today)?`Oggi è vacanza: lo studio passa agli altri giorni.`:`Oggi non c’è niente nel piano.`} ${qe(t,r)}</p>`}
    ${i.length?`<a class="home-plan-extra" href="#piano">In più per arrivare al 100%: ${F(R(i))}, se ti avanza tempo ›</a>`:``}
  `,e.querySelectorAll(`[data-plan-done]`).forEach(n=>n.addEventListener(`change`,async()=>{e.querySelectorAll(`[data-plan-done]`).forEach(e=>e.disabled=!0);try{await xe(t,n.dataset.planDone,n.checked),ye(t)}catch(e){L(`Errore: `+e.message)}e.isConnected&&Ge(e,t)}))}function Ke(e,t){let n=e.subjects.get(t.subject_id)||{name:`Materia`,color:`#888`},r=_e(t)?``:` · ${h[t.type]}`,i=ve(e.notes,t),a=`${z(t.start)}–${z(t.end)}`;return`
    <li class="home-plan-item${t.done?` done`:``}" style="--subj:${u(n.color||`#888`)}">
      <label>
        <input type="checkbox" data-plan-done="${t.id}" ${t.done?`checked`:``} />
        <span class="home-plan-time">${a}</span>
        <span class="home-plan-main"><strong>${u(i)}</strong><small class="muted">${u(n.name)}${r}</small></span>
      </label>
    </li>`}function qe(e,t){let n=t.day===r(e.today,1)?`Domani`:new Date(t.day+`T12:00:00`).toLocaleDateString(`it-IT`,{weekday:`long`,day:`numeric`,month:`long`});return`${n[0].toUpperCase()}${n.slice(1)}: ${F(R(t.items))} di studio, dalle ${z(t.items[0].start)}.`}var Je=[`domenica`,`lunedì`,`martedì`,`mercoledì`,`giovedì`,`venerdì`,`sabato`];function Y(){let e=new Date;return a(e.getFullYear(),e.getMonth(),e.getDate())}function Ye(e){let[t,n,r]=e.split(`-`).map(Number);return`${Je[new Date(t,n-1,r,12,0,0).getDay()]} ${r} ${s[n-1].toLowerCase()} ${t}`}function X(e){if(!e)return``;let[t,n,r]=e.slice(0,10).split(`-`).map(Number);return!t||!n||!r?e:`${r} ${s[n-1].slice(0,3).toLowerCase()}`}function Xe(e){return`${String(Math.floor(e/60)).padStart(2,`0`)}:${String(e%60).padStart(2,`0`)}`}function Ze(e){if(!e)return`0 h`;let t=e/60;return t>=10?`${Math.round(t)} h`:`${t.toFixed(1).replace(/\.0$/,``)} h`}async function Qe(t,n){let r=Y();e(j());let[,i,a]=r.split(`-`).map(Number);t.innerHTML=`
    <main class="home">
      <div class="bento-grid">
        <section class="card bento-hero">
          <div class="bento-hero-inner">
            <div class="bento-hero-left">
              <div class="bento-date-badge">${s[i-1].slice(0,3).toUpperCase()} <span>${a}</span></div>
              <div class="bento-hero-sub">
                <span>Ciao, <strong id="user-name"></strong></span>
                <span class="muted">•</span>
                <div id="year" class="muted year"></div>
                <div id="semester-wrap"></div>
              </div>
            </div>
            <div class="pill stats" id="home-stats">
              <span><strong>0 h</strong> studiate</span>
              <span><strong>0%</strong> programma</span>
              <span><strong>0</strong> cose da fare</span>
              <span><strong>0</strong> ripassi</span>
              <span><strong>0</strong> sessioni</span>
            </div>
          </div>
          <div id="home-notice" class="home-notice" hidden></div>
        </section>

        <section class="card home-plan" id="home-plan" hidden></section>

        <div class="bento-main-split">
          <div class="bento-col bento-col-left">
            <section class="card bento-calendar">
              <div id="calendar"></div>
            </section>

            <section class="card home-ann-card bento-annotations" id="home-annotations"></section>
            <section class="card bento-daily" id="home-daily"></section>
          </div>

          <div class="bento-col bento-col-right">
            <section class="card bento-day-detail">
              <div id="day-detail" class="day-detail"></div>
            </section>
            <section class="card home-upcoming bento-upcoming" id="home-upcoming"></section>
          </div>
        </div>
      </div>
    </main>
  `,t.querySelector(`#user-name`).textContent=n.user.email.split(`@`)[0];let o={session:n,selectedDate:r,selectedSemesterId:`all`,dayNoteSubjectId:``,editingAnn:null,year:null,semesters:[],subjects:[],items:[],exams:[],sessions:[],tasks:[],reviews:[],annotations:[],events:[],schedule:ce({blocks:[],plan:[],days:[]}),dailyActivities:[],dailyLogs:[],dailyLogMap:new Map,calCtrl:null};await Z(t,o)&&await $e(t,o)}function $e(e,t){return t.planQueue=(t.planQueue||Promise.resolve()).then(()=>{let n=e.querySelector(`#home-plan`);return n&&We(n,t)}),t.planQueue}async function Z(e,t){let n=t.session.user.id,r=0,a=(e,t)=>e.catch(()=>(r++,t)),[o,s,c,u,d,f,m,h,v,y,ee,b,S,C,w]=await Promise.all([a(x(n),null),a(l(),null),a(ie(),[]),a(M(),[]),a(P(),[]),a(g(),[]),a(oe(),[]),a(se(),[]),a(te(),[]),a(N(),[]),a(D(),[]),a(i(),[]),a(_(),[]),a(re(),[]),a(A(),[])]);return e.querySelector(`#calendar`)?(o?.display_name&&(e.querySelector(`#user-name`).textContent=o.display_name),nt(e,t,r),t.year=s,t.semesters=s?await ne(s.id).catch(()=>[]):[],t.subjects=c,t.items=u,t.exams=d,t.sessions=f,t.tasks=m,t.reviews=h,t.annotations=v,t.events=y.map(Te),t.schedule=ce({blocks:ee,plan:b,days:S,events:t.events}),t.dailyActivities=C,t.dailyLogs=w,t.dailyLogMap=p(w),t.selectedSemesterId===`all`&&t.semesters.length===1&&(t.selectedSemesterId=t.semesters[0].id),it(e,t),at(e,t),ot(e,t),st(e,t),Q(e,t),t.calCtrl?t.calCtrl.refresh():t.calCtrl=Ue(e.querySelector(`#calendar`),{initialDate:t.selectedDate,getDayMeta:e=>rt(e,t),getPeriods:()=>t.events,onSelect:n=>{t.selectedDate=n,$(e,t)},onChange:async n=>{try{return await n()}finally{await Z(e,t)&&$e(e,t)}}}),$(e,t),!r):!1}var et=`sm-last-backup`,tt=14;function nt(e,t,n){let r=e.querySelector(`#home-notice`);if(!r)return;if(n){r.hidden=!1,r.innerHTML=`<span>⚠️ Alcuni dati non si sono caricati: controlla la connessione.</span>
      <button type="button" class="ghost" id="home-retry">Riprova</button>`,r.querySelector(`#home-retry`).addEventListener(`click`,()=>Z(e,t));return}let i=localStorage.getItem(et),a=i?Math.floor((Date.now()-new Date(i).getTime())/864e5):null;a!==null&&a<tt?(r.hidden=!0,r.innerHTML=``):(r.hidden=!1,r.innerHTML=`<span>💾 ${a===null?`Da questo dispositivo non hai ancora fatto un backup.`:`L’ultimo backup è di ${a} giorni fa.`}</span>
    <a href="#impostazioni" class="home-notice-link">Fai un backup</a>`)}function rt(e,t){let n=t.events.filter(t=>t.start_date<=e&&t.end_date>=e),r=n.filter(e=>e.kind===`holiday`),i=n.filter(e=>e.kind!==`holiday`),a=[];for(let n of t.exams)for(let t of n.exam_appointments||[])t.exam_date===e&&a.push({examId:n.id,examTitle:n.title,color:n.subjects?.color||`#ff5a5f`,label:t.label,time:t.exam_time,location:t.location,outcome:t.outcome});return{periods:n,holidays:r,events:i,exams:a,plannedSessions:t.sessions.filter(t=>t.status===`planned`&&t.planned_date===e),completedSessions:t.sessions.filter(t=>t.status===`completed`&&v(t.ended_at||t.started_at||t.created_at)===e),reviews:t.reviews.filter(t=>t.due_date===e),tasks:t.tasks.filter(t=>t.due_date===e),annotations:t.annotations.filter(t=>t.note_date===e),lessons:t.schedule.blocksOn(e),dailyActivities:t.dailyActivities.filter(n=>c(n,e)||f(t.dailyLogMap,n.id,e))}}function it(e,t){let n=e.querySelector(`#year`),r=e.querySelector(`#semester-wrap`);n&&r&&(t.year?(n.textContent=`Anno accademico ${t.year.label}`,t.semesters.length>1?(r.innerHTML=`
      <select id="home-sem-select" aria-label="Filtra semestre">
        <option value="all" ${t.selectedSemesterId===`all`?`selected`:``}>Tutti i semestri</option>
        ${t.semesters.map(e=>`<option value="${e.id}" ${e.id===t.selectedSemesterId?`selected`:``}>${u(e.name)}</option>`).join(``)}
      </select>
    `,r.querySelector(`#home-sem-select`).addEventListener(`change`,n=>{t.selectedSemesterId=n.target.value,at(e,t)})):r.innerHTML=t.semesters.length===1?`<span class="muted">${u(t.semesters[0].name)}</span>`:``):(r.innerHTML=``,n.innerHTML=`<button type="button" class="ghost" id="create-year">Crea anno accademico 2026/2027</button>`,n.querySelector(`#create-year`).addEventListener(`click`,async()=>{try{await ae(`2026/2027`,!0)}catch(e){n.textContent=`Errore: `+e.message;return}Z(e,t)})))}function at(e,t){let n=e.querySelector(`#home-stats`);if(!n)return;let r=t.selectedSemesterId===`all`?t.subjects:t.subjects.filter(e=>e.semester_id===t.selectedSemesterId),i=new Set(r.map(e=>e.id));de(`home`,{subjects:r,items:t.items,exams:t.exams});let a=t.sessions.filter(e=>e.status===`completed`&&(t.selectedSemesterId===`all`||!e.subject_id||i.has(e.subject_id))),o=a.reduce((e,t)=>e+(t.duration_minutes||0),0),s=r.map(e=>le(ue(t.items.filter(t=>t.subject_id===e.id)))).filter(e=>e!=null),c=s.length?Math.round(s.reduce((e,t)=>e+t,0)/s.length):0,l=t.tasks.filter(e=>t.selectedSemesterId===`all`||!e.subject_id||i.has(e.subject_id)),u=l.filter(e=>e.is_done).length,d=Y(),f=t.reviews.filter(e=>e.status===`pending`&&e.due_date===d&&(t.selectedSemesterId===`all`||!e.program_items?.subject_id||i.has(e.program_items.subject_id))).length;n.innerHTML=`
    <span><strong>${Ze(o)}</strong> studiate</span>
    <span><strong>${c}%</strong> programma</span>
    <span><strong>${u}/${l.length}</strong> cose da fare</span>
    <span><strong>${f}</strong> ${f===1?`argomento`:`argomenti`} da ripassare</span>
    <span><strong>${a.length}</strong> sessioni</span>
  `}function ot(e,t){let r=e.querySelector(`#home-daily`);if(!r)return;let i=Y(),a=t.dailyActivities.filter(e=>c(e,i)),o=a.filter(e=>f(t.dailyLogMap,e.id,i)).length,s=a.length?Math.round(o/a.length*100):0;r.innerHTML=`
    <div class="home-ov-head">
      <h3>Attività giornaliere</h3>
      <div class="bento-daily-meta">
        <span class="badge">${o}/${a.length}</span>
        <a class="home-ov-link" href="#attivita-giornaliere">Gestisci ›</a>
      </div>
    </div>
    <div class="bento-progress-track">
      <div class="bento-progress-fill" style="width:${s}%"></div>
    </div>
    ${a.length?`<ul class="bento-daily-list">
            ${a.map(e=>{let n=f(t.dailyLogMap,e.id,i);return`
                  <li class="bento-daily-item${n?` done`:``}">
                    <label>
                      <input type="checkbox" data-home-daily="${e.id}" ${n?`checked`:``} />
                      <span class="dot" style="background:${u(e.color||`#7fd6a0`)}"></span>
                      <span class="bento-daily-title">${u(e.title)}</span>
                    </label>
                  </li>
                `}).join(``)}
          </ul>`:`<p class="muted home-ov-empty">Nessuna attività programmata per oggi.</p>`}
  `,r.querySelectorAll(`[data-home-daily]`).forEach(r=>r.addEventListener(`change`,async()=>{try{await n(r.dataset.homeDaily,i,r.checked),await Z(e,t)}catch(e){L(`Errore: `+e.message)}}))}function st(e,t){let n=e.querySelector(`#home-upcoming`);if(!n)return;let r=Y(),i=new Date(r+`T12:00:00`),a=[];for(let e of t.exams)if(e.status!==`passed`){for(let t of e.exam_appointments||[])if(t.outcome===`scheduled`&&t.exam_date>=r){let n=Math.round((new Date(t.exam_date+`T12:00:00`)-i)/864e5);a.push({title:e.title,label:t.label,date:t.exam_date,days:n,color:e.subjects?.color||`#ff5a5f`})}}a.sort((e,t)=>e.date.localeCompare(t.date));let o=t.sessions.filter(e=>e.status===`planned`&&(!e.planned_date||e.planned_date>=r)).sort((e,t)=>(e.planned_date||`9`).localeCompare(t.planned_date||`9`)).slice(0,3),s=t.tasks.filter(e=>!e.is_done).sort((e,t)=>(e.due_date||`9`).localeCompare(t.due_date||`9`)).slice(0,3);n.innerHTML=`
    <div class="home-ov-grid">
      <div class="home-ov-col">
        <div class="home-ov-head">
          <h3>Prossimi esami</h3>
          <a href="#esami" class="home-ov-link">Apri ›</a>
        </div>
        ${a.length?`<div class="home-ov-list">
                ${a.slice(0,3).map(e=>`
                  <div class="home-ov-item">
                    <span class="dot" style="background:${u(e.color)}"></span>
                    <div class="home-ov-main">
                      <strong>${u(e.title)}</strong>
                      <small class="muted">${u(e.label)} · ${X(e.date)}</small>
                    </div>
                    <span class="badge home-ov-badge">${e.days===0?`oggi`:e.days===1?`domani`:`tra ${e.days} g`}</span>
                  </div>`).join(``)}
              </div>`:`<p class="muted home-ov-empty">Nessun appello imminente.</p>`}
      </div>

      <div class="home-ov-col">
        <div class="home-ov-head">
          <h3>Prossime sessioni</h3>
          <a href="#sessioni" class="home-ov-link">Apri ›</a>
        </div>
        ${o.length?`<div class="home-ov-list">
                ${o.map(e=>`
                  <div class="home-ov-item">
                    <span class="dot" style="background:${u(e.subjects?.color||`#4f8cff`)}"></span>
                    <div class="home-ov-main">
                      <strong>${u(e.subjects?.name||`Sessione`)}</strong>
                      ${e.notes?`<small class="muted">${u(e.notes)}</small>`:``}
                    </div>
                    <span class="badge home-ov-badge">${e.planned_date?X(e.planned_date):`Da datare`}</span>
                  </div>`).join(``)}
              </div>`:`<p class="muted home-ov-empty">Nessuna sessione programmata.</p>`}
      </div>

      <div class="home-ov-col">
        <div class="home-ov-head">
          <h3>Attività prioritarie</h3>
          <a href="#cose-da-fare" class="home-ov-link">Apri ›</a>
        </div>
        ${s.length?`<div class="home-ov-list">
                ${s.map(e=>`
                  <div class="home-ov-item">
                    <span class="dot" style="background:${u(e.subjects?.color||`#ffa545`)}"></span>
                    <div class="home-ov-main">
                      <strong>${u(e.title)}</strong>
                      ${e.subjects?`<small class="muted">${u(e.subjects.name)}</small>`:``}
                    </div>
                    ${e.due_date?`<span class="badge home-ov-badge${e.due_date<r?` badge-late`:``}">${e.due_date<r?`Scaduta · `:``}${X(e.due_date)}</span>`:``}
                  </div>`).join(``)}
              </div>`:`<p class="muted home-ov-empty">Nessuna attività aperta.</p>`}
      </div>
    </div>
  `}function Q(e,t){let n=e.querySelector(`#home-annotations`);if(!n)return;let r=t.annotations.filter(e=>e.kind===`deepen`&&!e.is_resolved),i=t.annotations.filter(e=>!(e.kind===`deepen`&&!e.is_resolved)).slice(0,5);n.innerHTML=`
    <div class="home-ov-head home-ann-head">
      <h3>Annotazioni e approfondimenti</h3>
      <a href="#annotazioni" class="home-ov-link">Tutte (${t.annotations.length}) ›</a>
    </div>

    <div class="home-ann-cols">
      <div class="home-ann-col">
        <h4>Da approfondire (${r.length})</h4>
        ${r.length?`<div class="home-ann-list">
                ${r.slice(0,5).map(e=>`
                  <div class="home-ann-item" style="--c:${u(e.subjects?.color||`#ffd23f`)}">
                    <div class="home-ann-meta">
                      <span class="dot" style="background:${u(e.subjects?.color||`#ffd23f`)}"></span>
                      <strong>${u(e.subjects?.name||`Generale`)}</strong>
                      ${e.program_items?.title?`<span class="badge">${u(e.program_items.title)}</span>`:``}
                      <span class="muted">${X(e.note_date)}</span>
                      <span class="set-spacer"></span>
                      <button type="button" class="ghost day-mini-btn" data-home-resolve="${e.id}">Risolvi</button>
                      <button type="button" class="ghost day-mini-btn" data-home-edit-ann="${e.id}" aria-label="Modifica">✎</button>
                    </div>
                    ${t.editingAnn?.location===`home`&&t.editingAnn?.id===e.id?pe(t.editingAnn,t.subjects,t.items,`home-ann-edit-form`):`<p class="home-ann-text">${u(I(e.content))}</p>`}
                  </div>`).join(``)}
              </div>`:`<p class="muted home-ov-empty">Nessun punto aperto da approfondire.</p>`}
      </div>

      <div class="home-ann-col">
        <h4>Ultime annotazioni</h4>
        ${i.length?`<div class="home-ann-list">
                ${i.map(e=>`
                  <div class="home-ann-item${e.is_resolved?` resolved`:``}" style="--c:${u(e.subjects?.color||`#4f8cff`)}">
                    <div class="home-ann-meta">
                      <span class="dot" style="background:${u(e.subjects?.color||`#4f8cff`)}"></span>
                      <strong>${u(e.subjects?.name||`Generale`)}</strong>
                      <span class="badge">${u(he[e.kind]||`Nota`)}</span>
                      ${e.program_items?.title?`<span class="badge">${u(e.program_items.title)}</span>`:``}
                      <span class="muted">${X(e.note_date)}</span>
                      <span class="set-spacer"></span>
                      <button type="button" class="ghost day-mini-btn" data-home-edit-ann="${e.id}" aria-label="Modifica">✎</button>
                    </div>
                    ${t.editingAnn?.location===`home`&&t.editingAnn?.id===e.id?pe(t.editingAnn,t.subjects,t.items,`home-ann-edit-form`):`<p class="home-ann-text">${u(I(e.content))}</p>`}
                  </div>`).join(``)}
              </div>`:`<p class="muted home-ov-empty">Ancora nessuna annotazione salvata.</p>`}
      </div>
    </div>
  `,n.querySelectorAll(`.home-ann-text`).forEach(e=>{if(e.scrollHeight<=e.clientHeight+1)return;let t=document.createElement(`button`);t.type=`button`,t.className=`home-ann-more`,t.textContent=`Mostra tutto`,t.addEventListener(`click`,()=>{t.textContent=e.classList.toggle(`expanded`)?`Mostra meno`:`Mostra tutto`}),e.after(t)}),n.querySelectorAll(`[data-home-resolve]`).forEach(n=>n.addEventListener(`click`,async()=>{try{await k(n.dataset.homeResolve,{is_resolved:!0}),await Z(e,t)}catch(e){L(`Errore: `+e.message)}})),n.querySelectorAll(`[data-home-edit-ann]`).forEach(r=>r.addEventListener(`click`,()=>{let i=t.annotations.find(e=>e.id===r.dataset.homeEditAnn);i&&(t.editingAnn=t.editingAnn?.location===`home`&&t.editingAnn?.id===i.id?null:fe(i,{location:`home`}),Q(e,t),n.querySelector(`#home-ann-edit-form textarea`)?.focus())})),t.editingAnn?.location===`home`&&me(n.querySelector(`#home-ann-edit-form`),t.editingAnn,{onSubjectChange:()=>Q(e,t),onCancel:()=>{t.editingAnn=null,Q(e,t)},onSave:async(n,r)=>{try{await k(n,r),t.editingAnn=null,await Z(e,t)}catch(e){L(`Errore: `+e.message)}}})}function $(e,r){let i=e.querySelector(`#day-detail`);if(!i)return;let a=r.selectedDate,s=Y(),c=rt(a,r),l=c.annotations,p=[...a===s?r.tasks.filter(e=>!e.is_done&&e.due_date&&e.due_date<s).sort((e,t)=>e.due_date.localeCompare(t.due_date)):[],...c.tasks],m=![c.exams,c.periods,c.lessons,c.plannedSessions,p,c.reviews,c.completedSessions,a===s?[]:c.dailyActivities].some(e=>e.length),h=r.dayNoteSubjectId?r.items.filter(e=>e.subject_id===r.dayNoteSubjectId):[];i.innerHTML=`
    <div class="day-head">
      <div class="day-head-info">
        <h3>${a===s?`Oggi · `:``}${u(Ye(a))}</h3>
        ${c.periods.length?`<div class="day-period-badges">
                ${c.periods.map(e=>`<span class="badge" style="border-color:${u(e.color)}; color:${u(e.color)}">${u(e.title)}</span>`).join(``)}
              </div>`:``}
      </div>
    </div>

    <div class="day-sections">
      ${m?`<p class="muted day-empty">Niente in programma per questa giornata.</p>`:``}
      ${c.exams.length||c.periods.length?`<div class="day-block">
        <h4>Impegni ed esami</h4>
        <ul class="day-list">
                ${c.exams.map(e=>`
                  <li class="day-exam-item" style="--c:${u(e.color)}">
                    <strong>Esame: ${u(e.examTitle)}</strong> (${u(e.label)}${e.time?` · ${e.time.slice(0,5)}`:``}${e.location?` · ${u(e.location)}`:``})
                    <a href="#esami">Apri</a>
                  </li>
                `).join(``)}
                ${c.periods.map(e=>`
                  <li>
                    <span class="dot day-inline-dot" style="background:${u(e.color)}"></span>
                    <strong>${u(e.title)}</strong>
                    <span class="muted">(${X(e.start_date)}${e.end_date===e.start_date?``:` → ${X(e.end_date)}`})</span>
                    ${e.noteText?`<span class="muted">· ${u(e.noteText)}</span>`:``}
                  </li>
                `).join(``)}
              </ul>
      </div>`:``}
      ${c.lessons.length?`<div class="day-block">
        <h4>Orario</h4>
        <div class="day-timetable">
          ${c.lessons.map(e=>`
            <span class="day-tt-pill" style="border-left:4px solid ${u(e.color)}">
              <strong>${Xe(e.start_minutes)}–${Xe(e.end_minutes)}</strong> ${u(e.title)}
            </span>
          `).join(``)}
        </div>
      </div>`:``}
      ${c.plannedSessions.length?`<div class="day-block">
        <h4>Sessioni programmate</h4>
        <ul class="day-list">
                ${c.plannedSessions.map(e=>`
                  <li>
                    <strong>${u(e.subjects?.name||`Sessione di studio`)}</strong>
                    ${e.planned_start?`· ${e.planned_start.slice(0,5)}`:``}
                    ${e.notes?`<span class="muted">· ${u(e.notes)}</span>`:``}
                    <a href="#sessioni">Vai a Sessioni</a>
                  </li>
                `).join(``)}
              </ul>
      </div>`:``}
      ${p.length?`<div class="day-block">
        <h4>Attività da completare</h4>
        <ul class="day-list">
                ${p.map(e=>`
                  <li class="day-check-item${e.is_done?` done`:``}">
                    <label>
                      <input type="checkbox" data-day-task="${e.id}" ${e.is_done?`checked`:``} />
                      <span>${u(e.title)}</span>
                      ${e.subjects?`<small class="muted">(${u(e.subjects.name)})</small>`:``}
                      ${!e.is_done&&e.due_date<s?`<small class="badge badge-late">Scaduta · ${X(e.due_date)}</small>`:``}
                    </label>
                  </li>
                `).join(``)}
              </ul>
      </div>`:``}
      ${c.reviews.length?`<div class="day-block">
        <h4>Ripassi previsti</h4>
        <ul class="day-list">
                ${c.reviews.map(e=>`
                      <li>
                        <strong>${u(e.program_items?.title||`Argomento`)}</strong>
                        ${e.program_items?.subjects?`<span class="muted">· ${u(e.program_items.subjects.name)}</span>`:``}
                        <span class="badge">${e.status===`completed`?`Svolto`:`Previsto`}</span>
                        <a href="#ripassi">Apri</a>
                      </li>
                    `).join(``)}
              </ul>
      </div>`:``}
      ${c.completedSessions.length?`<div class="day-block">
        <h4>Sessioni effettivamente svolte</h4>
        <ul class="day-list">
                ${c.completedSessions.map(e=>`
                  <li>
                    <strong>${u(e.subjects?.name||`Sessione libera`)}</strong> · ${e.duration_minutes} min
                    ${e.comprehension_rating?`· ${e.comprehension_rating}/5`:``}
                    ${e.notes?`<div class="muted">${u(e.notes)}</div>`:``}
                  </li>
                `).join(``)}
              </ul>
      </div>`:``}
      ${a!==s&&c.dailyActivities.length?`<div class="day-block">
        <div class="day-ann-head">
          <h4>Attività giornaliere (${c.dailyActivities.filter(e=>f(r.dailyLogMap,e.id,a)).length}/${c.dailyActivities.length})</h4>
          <a href="#attivita-giornaliere" class="home-ov-link">Gestisci ›</a>
        </div>
        <ul class="day-list">
                ${c.dailyActivities.map(e=>{let t=f(r.dailyLogMap,e.id,a);return`
                      <li class="day-check-item${t?` done`:``}">
                        <label>
                          <input type="checkbox" data-day-daily-act="${e.id}" ${t?`checked`:``} />
                          <span class="dot" style="background:${u(e.color||`#7fd6a0`)}"></span>
                          <span>${u(e.title)}</span>
                        </label>
                      </li>
                    `}).join(``)}
              </ul>
      </div>`:``}
      <div class="day-block day-block-wide day-ann-block">
        <div class="day-ann-head">
          <h4>Annotazioni e cose da approfondire (${l.length})</h4>
          <a href="#annotazioni" class="home-ov-link">Archivio completo ›</a>
        </div>
        ${l.length?`<div class="day-ann-list">
                ${l.map(e=>`
                  <div class="day-ann-item${e.is_resolved?` resolved`:``}" style="--c:${u(e.subjects?.color||`#4f8cff`)}">
                    <div class="day-ann-meta">
                      <span class="dot" style="background:${u(e.subjects?.color||`#4f8cff`)}"></span>
                      <strong>${u(e.subjects?.name||`Generale`)}</strong>
                      <span class="badge">${u(he[e.kind]||`Nota`)}</span>
                      ${e.program_items?.title?`<span class="badge">${u(e.program_items.title)}</span>`:``}
                      <span class="set-spacer"></span>
                      ${e.kind===`deepen`?`<button type="button" class="ghost day-mini-btn" data-day-resolve="${e.id}" data-resolved="${e.is_resolved?`1`:`0`}">${e.is_resolved?`Risolto ✓`:`Risolvi`}</button>`:``}
                      <button type="button" class="ghost day-mini-btn" data-day-edit-ann="${e.id}" aria-label="Modifica">✎</button>
                      <button type="button" class="ghost day-mini-btn" data-day-del-ann="${e.id}" aria-label="Elimina">✕</button>
                    </div>
                    ${r.editingAnn?.location===`day`&&r.editingAnn?.id===e.id?pe(r.editingAnn,r.subjects,r.items,`day-ann-edit-form`):`<p class="day-ann-text">${u(I(e.content))}</p>`}
                  </div>`).join(``)}
              </div>`:``}
        <form id="day-note-form" class="day-note-form stack">
          <div class="row">
            <select name="kind" aria-label="Tipo annotazione">
              <option value="lesson">Lezione</option>
              <option value="deepen">Da approfondire</option>
              <option value="general">Nota</option>
            </select>
            <select name="subject_id" id="day-note-subj" aria-label="Materia">
              <option value="">Materia (facoltativa)</option>
              ${r.subjects.map(e=>`<option value="${e.id}" ${e.id===r.dayNoteSubjectId?`selected`:``}>${u(e.name)}</option>`).join(``)}
            </select>
            <select name="program_item_id" aria-label="Argomento">
              <option value="">Argomento (facoltativo)</option>
              ${h.map(e=>`<option value="${e.id}">${u(e.title)}</option>`).join(``)}
            </select>
          </div>
          <textarea name="content" rows="2" aria-label="Testo dell'annotazione" placeholder="Scrivi un'annotazione della lezione, un dubbio da approfondire o una nota..." required></textarea>
          <div class="row">
            <button type="submit">Salva annotazione</button>
          </div>
        </form>
      </div>
    </div>
  `,i.querySelectorAll(`[data-day-daily-act]`).forEach(t=>t.addEventListener(`change`,async()=>{try{await n(t.dataset.dayDailyAct,a,t.checked),await Z(e,r)}catch(e){L(`Errore: `+e.message)}})),i.querySelectorAll(`[data-day-task]`).forEach(t=>t.addEventListener(`change`,async()=>{let n=t.dataset.dayTask,i=t.checked,a=r.tasks.find(e=>e.id===n);try{await o(n,{is_done:i});for(let e of a?.task_subitems||[])e.is_done!==i&&await d(e.id,{is_done:i});await Z(e,r)}catch(e){L(`Errore: `+e.message)}})),i.querySelectorAll(`[data-day-resolve]`).forEach(t=>t.addEventListener(`click`,async()=>{try{await k(t.dataset.dayResolve,{is_resolved:t.dataset.resolved!==`1`}),await Z(e,r)}catch(e){L(`Errore: `+e.message)}})),i.querySelectorAll(`[data-day-edit-ann]`).forEach(t=>t.addEventListener(`click`,()=>{let n=r.annotations.find(e=>e.id===t.dataset.dayEditAnn);n&&(r.editingAnn=r.editingAnn?.location===`day`&&r.editingAnn?.id===n.id?null:fe(n,{location:`day`}),$(e,r),i.querySelector(`#day-ann-edit-form textarea`)?.focus())})),r.editingAnn?.location===`day`&&me(i.querySelector(`#day-ann-edit-form`),r.editingAnn,{onSubjectChange:()=>$(e,r),onCancel:()=>{r.editingAnn=null,$(e,r)},onSave:async(t,n)=>{try{await k(t,n),r.editingAnn=null,await Z(e,r)}catch(e){L(`Errore: `+e.message)}}}),i.querySelectorAll(`[data-day-del-ann]`).forEach(n=>n.addEventListener(`click`,async()=>{if(await ge(`Eliminare questa annotazione?`))try{await t(n.dataset.dayDelAnn),r.editingAnn?.id===n.dataset.dayDelAnn&&(r.editingAnn=null),await Z(e,r)}catch(e){L(`Errore: `+e.message)}})),i.querySelector(`#day-note-subj`).addEventListener(`change`,t=>{r.dayNoteSubjectId=t.target.value;let n=i.querySelector(`#day-note-form`),a=n.elements.kind.value,o=n.elements.content.value;$(e,r);let s=i.querySelector(`#day-note-form`);s&&(s.elements.kind.value=a,s.elements.content.value=o)}),i.querySelector(`#day-note-form`).addEventListener(`submit`,async t=>{t.preventDefault();let n=t.target;try{await C({note_date:a,kind:n.kind.value,subject_id:n.subject_id.value||null,program_item_id:n.program_item_id.value||null,content:n.content.value.trim()}),await Z(e,r)}catch(e){L(`Errore: `+e.message)}})}export{Qe as renderHome};