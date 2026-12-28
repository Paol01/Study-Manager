import{A as e,An as t,At as n,Bn as r,En as i,Et as a,Fn as o,Gt as s,In as c,J as l,Kt as u,Ln as d,Mt as f,Pn as p,Qt as m,Rn as ee,St as h,Tt as g,X as _,Xn as v,Z as te,_t as y,at as b,bt as ne,ct as re,d as ie,f as x,fn as S,ht as C,it as w,j as T,jn as E,jt as D,lt as O,nt as k,qn as A,rt as ae,st as j,u as oe,ut as M,wt as se,yt as ce,zn as N}from"./index-D9mVFlrp.js";import{r as le,t as P}from"./format-BCWRWQSE.js";import{l as ue,r as de}from"./calculations-BiiBCiSM.js";import{n as fe}from"./scene-CnOH7x2a.js";import{a as F,i as pe,n as I,r as me,t as he}from"./annotations-IrpGDlVJ.js";import{n as L,t as ge}from"./confirm-BEri0ciD.js";import{i as R,n as _e,r as ve,t as z}from"./format-B65t21yI.js";import{f as ye,o as be,r as xe}from"./state-DjsziAAu.js";var B=[{key:`holiday`,label:`Vacanza`,color:`#c5c9d3`,style:`fill`,hint:`Niente lezioni: il Piano sposta lo studio negli altri giorni.`},{key:`session`,label:`Sessione`,color:`#5fd0d0`,style:`outline`,hint:`Periodo di esami: le lezioni restano in calendario.`},{key:`event`,label:`Impegno`,color:`#b69cff`,style:`outline`,hint:`Viaggi, visite e simili: le lezioni restano in calendario.`}],Se=[{key:`outline`,label:`Contorno`},{key:`fill`,label:`Sfondo`},{key:`both`,label:`Contorno e sfondo`},{key:`bar`,label:`Striscia`}],Ce=[`#c5c9d3`,`#6fcf97`,`#5fd0d0`,`#b69cff`,`#4f8cff`,`#e0a0dc`,`#ff7b7b`,`#ffa545`,`#ffd23f`],we=60;function V(e){return B.find(t=>t.key===e)||B[2]}function H(e,t){let[n,r,i]=e.split(`-`).map(Number),a=new Date(n,r-1,i+t,12,0,0);return N(a.getFullYear(),a.getMonth(),a.getDate())}function U(e,t){return Math.round((new Date(t+`T12:00:00`)-new Date(e+`T12:00:00`))/864e5)+1}function Te(e){let t=(e.notes||``).match(/^(?:\[color:(#[0-9a-f]{6})\]\s*)?(?:\[type:(session|event)\]\s*)?(?:\[style:(outline|fill|both|bar)\]\s*)?(.*)$/is),n=e.kind===`holiday`?`holiday`:t[2]?.toLowerCase()||(/^sessione/i.test(e.title||``)?`session`:`event`);return{...e,type:n,color:t[1]?.toLowerCase()||V(n).color,style:t[3]?.toLowerCase()||V(n).style,noteText:t[4].trim()}}function Ee({type:e,color:t,style:n,noteText:r}){return[`[color:${t}]`,e===`holiday`?``:`[type:${e}]`,`[style:${n}]`,r].filter(Boolean).join(` `)}function De(e,t){return e.type===t.type&&e.color===t.color&&e.style===t.style&&e.title.trim().toLowerCase()===t.title.trim().toLowerCase()}function W(e,t){let n=V(e),r=t.filter(e=>e.type===n.key&&e.title.toLowerCase()===n.label.toLowerCase()).sort((e,t)=>t.created_at.localeCompare(e.created_at))[0];return{color:(r||n).color,style:(r||n).style}}function Oe(e,t){return t.filter(t=>t.id!==e.id&&t.type===e.type&&t.title.toLowerCase()===e.title.toLowerCase())}async function ke(e){let t=(await j()).map(Te),{start:n,end:r,noteText:i}=e,a=[],o=()=>t.find(t=>t.id!==e.id&&!a.includes(t)&&De(e,t)&&n<=H(t.end_date,1)&&r>=H(t.start_date,-1));for(let e=o();e;e=o())a.push(e),e.start_date<n&&(n=e.start_date),e.end_date>r&&(r=e.end_date),i||=e.noteText;let s={title:e.title,kind:e.type===`holiday`?`holiday`:`event`,start_date:n,end_date:r,notes:Ee({...e,noteText:i})},c=e.id||a.shift()?.id;c?await f(c,s):await x(s);for(let e of a)await T(e.id)}function Ae(e,t,n){let r=[e];if(!n||U(e,t)>6)return r;for(let t=H(e,7);t<=n&&r.length<we;t=H(t,7))r.push(t);return r}async function je(e,t=[]){let n=U(e.start,e.end)-1,r={...e,title:e.title.trim()||V(e.type).label,noteText:e.noteText.trim()};for(let e of t)await f(e.id,{notes:Ee({...e,color:r.color,style:r.style})});let i=e.id?[e.start]:Ae(e.start,e.end,e.repeatUntil);for(let e of i)await ke({...r,start:e,end:H(e,n)})}function Me({title:e,kind:t,start_date:n,end_date:r,subject_id:i,notes:a}){return{title:e,kind:t,start_date:n,end_date:r,subject_id:i,notes:a}}async function G(e){return await T(e.id),()=>x(Me(e))}async function Ne(e,t){let{id:n,start_date:r,end_date:i}=e;if(r===i)return G(e);let a=()=>f(n,{start_date:r,end_date:i});if(t===r)return await f(n,{start_date:H(t,1)}),a;if(t===i)return await f(n,{end_date:H(t,-1)}),a;let o=await x({...Me(e),start_date:H(t,1)});return await f(n,{end_date:H(t,-1)}),async()=>{await a(),await T(o.id)}}var Pe=`draft`,Fe=3,Ie=3,Le=10,Re=e=>e.style===`outline`||e.style===`both`,ze=e=>e.style===`fill`||e.style===`both`,K={session:{label:`Sessioni di studio`,color:`#4f8cff`},review:{label:`Ripassi`,color:`#e0a0dc`},task:{label:`Scadenze`,color:`#ffa545`},lesson:{label:`Orario`,color:`#7fd6a0`},note:{label:`Annotazioni`,color:`#ffd23f`}};function q(e){let[,t,n]=e.split(`-`).map(Number);return`${n} ${c[t-1].slice(0,3).toLowerCase()}`}function J(e,t){let n=U(e,t);return n===1?q(e):`${q(e)} → ${q(t)} · ${n} giorni`}function Be(e,t){return e<=t?{start:e,end:t}:{start:t,end:e}}function Ve(e){let t=[...e].sort((e,t)=>U(t.start_date,t.end_date)-U(e.start_date,e.end_date)),n=new Map;for(let e of t){let t=[...n].filter(([t])=>t.start_date<=e.end_date&&t.end_date>=e.start_date).map(([,e])=>e),r=0;for(;t.includes(r);)r++;n.set(e,r)}return n}function He(e,t){let n=[],r=new Map;e.forEach((e,i)=>{for(let a of e?.periods||[]){let o=e?.iso===a.start_date||e?.iso===t;if(a.style!==`bar`&&!r.has(a.id)&&!o)continue;if(r.has(a.id)){r.get(a.id).to=i;continue}let s={id:a.id,title:a.title,color:a.color,name:a.style!==`bar`,from:i,to:i,start:a.start_date,end:a.end_date};r.set(a.id,s),n.push(s)}}),n.sort((e,t)=>t.to-t.from-(e.to-e.from)||e.from-t.from),e.forEach((e,t)=>{for(let r of e?.meta.exams||[])n.push({exam:!0,title:r.examTitle,color:`#ff5a5f`,from:t,to:t,start:e.iso,end:e.iso})});let i=[];for(let e of n){let t=i.findIndex(t=>t.every(t=>e.to<t.from||e.from>t.to));t<0&&(t=i.push([])-1),i[t].push(e),e.lane=t}return{bars:n,lanes:i.length}}function Ue(e,{initialDate:t,getDayMeta:n,getPeriods:i,onSelect:a,onChange:o}){let s=new Date,l=N(s.getFullYear(),s.getMonth(),s.getDate()),u=t||l,[d,f]=u.split(`-`).map(Number);f--;let p=null,m=null,h=null,g=null,_=!1;e.innerHTML=`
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
  `;let v=e.querySelector(`.cal-weeks`),te=e.querySelector(`.cal-outlines`),y=e.querySelector(`.cal-editor`),b=e.querySelector(`.cal-day-periods`);function ne(e){let t=[];return e.plannedSessions.length&&t.push(K.session),e.reviews.length&&t.push(K.review),e.tasks.length&&t.push(K.task),e.lessons.length&&t.push(K.lesson),e.annotations.length&&t.push(K.note),t.map(e=>`<i style="background:${e.color}" title="${r(e.label)}"></i>`).join(``)}function re(e){if(!e)return`<div class="cal-cell empty"></div>`;let t=[`cal-cell`];e.iso===l&&t.push(`today`),e.iso===u&&t.push(`selected`);let n=e.periods.filter(ze).sort((e,t)=>U(e.start_date,e.end_date)-U(t.start_date,t.end_date))[0];return n&&t.push(`filled`),`
      <button type="button" class="${t.join(` `)}" data-date="${e.iso}"${n?` style="--c:${r(n.color)}"`:``}>
        <span class="cal-num">${Number(e.iso.slice(8))}</span>
        <span class="cal-dots">${ne(e.meta)}</span>
      </button>`}function ie(e,t){let n=[`cal-bar`];e.start===t[e.from].iso&&n.push(`starts`),e.end===t[e.to].iso&&n.push(`ends`),e.exam&&n.push(`exam`),e.name&&n.push(`name`);let i=`--c:${r(e.color)}; grid-column:${e.from+1} / ${e.to+2}; grid-row:${e.lane+1}`;return e.exam?`<span class="${n.join(` `)}" style="${i}">${r(e.title)}</span>`:`<button type="button" class="${n.join(` `)}" style="${i}" data-bar="${r(e.id)}" title="${r(e.title)} (${r(J(e.start,e.end))})">${r(e.title)}</button>`}function x(){let e=i();if(!p)return e;let t={...p,id:Pe,title:p.title.trim()||V(p.type).label,start_date:p.start,end_date:p.end};return[...e.filter(e=>e.id!==p.id),t]}function S(){e.querySelector(`.cal-title`).textContent=`${c[f]} ${d}`,e.querySelector(`[data-today]`).hidden=d===s.getFullYear()&&f===s.getMonth();let t=x(),r=N(d,f,1),i=ee(d,f).map(e=>{if(e===null)return null;let r=N(d,f,e);return{iso:r,meta:n(r),periods:t.filter(e=>e.start_date<=r&&e.end_date>=r)}}),a=``;for(let e=0;e<i.length;e+=7){let t=i.slice(e,e+7),{bars:n,lanes:o}=He(t,r);a+=`
        <div class="cal-week" style="--lanes:${Math.max(o,2)}">
          ${t.map(re).join(``)}
          <div class="cal-bars">${n.map(e=>ie(e,t)).join(``)}</div>
        </div>`}v.innerHTML=a,E(),T(),C()}function C(){let e=p?[]:i().filter(e=>e.start_date<=u&&e.end_date>=u);b.innerHTML=`
      ${e.map(e=>`
        <div class="cal-day-period" style="--c:${r(e.color)}">
          <span><strong>${r(e.title)}</strong> ${r(J(e.start_date,e.end_date))}</span>
          ${e.start_date===e.end_date?``:`<button type="button" class="ghost" data-remove-day="${r(e.id)}">Togli solo il ${r(q(u))}</button>`}
          <button type="button" class="ghost" data-remove="${r(e.id)}">Togli${e.start_date===e.end_date?``:` tutto`}</button>
          <button type="button" class="ghost" data-edit="${r(e.id)}">Modifica</button>
        </div>`).join(``)}
      ${g?`<div class="cal-undo" role="status">${r(g.text)} <button type="button" class="ghost" data-undo>Annulla</button></div>`:``}
    `}async function w(e,t){b.querySelectorAll(`button`).forEach(e=>e.disabled=!0),g=null;try{g={text:e,run:await o(t)}}catch(e){L(`Errore: `+e.message)}C()}function T(){let e=v.getBoundingClientRect();if(!e.width)return;let t=[...v.querySelectorAll(`.cal-week`)].map(e=>[...e.querySelectorAll(`[data-date]`)].map(e=>({iso:e.dataset.date,rect:e.getBoundingClientRect()}))),n=t[0][0].iso,i=t.at(-1).at(-1).iso,a=x().filter(e=>Re(e)&&e.start_date<=i&&e.end_date>=n),o=``;for(let[n,i]of Ve(a)){let a=Fe-i*Ie;for(let i of t){let t=i.filter(e=>e.iso>=n.start_date&&e.iso<=n.end_date);if(!t.length)continue;let[s,c]=[t[0].rect,t.at(-1).rect],l=Math.round(s.left-e.left)-a,u=Math.round(s.top-e.top)-a,d=Math.round(c.right-e.left)+a-l,f=Math.round(s.bottom-e.top)+a-u;o+=`<rect x="${l}" y="${u}" width="${d}" height="${f}" rx="${Le+a}" stroke="${r(n.color)}"${n.id===Pe?` class="draft"`:``} />`}}te.innerHTML=o}function E(){let e=h?.moved?Be(h.from,h.to):p;v.style.setProperty(`--range`,p?.color||B[0].color),v.classList.toggle(`picking`,!!p),v.querySelectorAll(`[data-date]`).forEach(t=>{let n=t.dataset.date;t.classList.toggle(`in-range`,!!(e&&n>=e.start&&n<=e.end))})}function D(e,t){Object.assign(p,Be(e,t));let n=y.querySelector(`form`);n.elements.start.value=p.start,n.elements.end.value=p.end,j(),S()}function O(e){g=null,p={id:null,type:`holiday`,title:``,noteText:``,repeatUntil:``,applyAll:!1,...W(`holiday`,i()),...e},m=null,ae(),S()}function k(){p=null,m=null,y.innerHTML=``,S()}function A(e){let t=i().find(t=>t.id===e);t&&O({id:t.id,type:t.type,title:t.title,color:t.color,style:t.style,noteText:t.noteText,start:t.start_date,end:t.end_date})}function ae(){let e=i().find(e=>e.id===p.id),t=e?Oe(e,i()).length:0,n=p.id?[]:i().filter(e=>e.end_date>=l);y.innerHTML=`
      <form class="cal-form">
        <div class="cal-form-row">
          <div class="cal-types" role="group" aria-label="Tipo">
            ${B.map(e=>`<button type="button" class="cal-type" data-type="${e.key}" style="--c:${e.color}">${e.label}</button>`).join(``)}
          </div>
          <input type="text" name="title" value="${r(p.title)}" aria-label="Nome" maxlength="80" />
          <button type="button" class="ghost cal-close" data-close aria-label="Chiudi">✕</button>
        </div>
        <div class="cal-form-row">
          <label>Dal <input type="date" name="start" value="${p.start}" required /></label>
          <label>al <input type="date" name="end" value="${p.end}" required /></label>
          ${p.id?``:`<label class="cal-repeat">Ripeti ogni settimana fino al <input type="date" name="repeatUntil" /></label>`}
        </div>
        <div class="cal-form-row">
          <div class="cal-types" role="group" aria-label="Evidenziazione">
            ${Se.map(e=>`<button type="button" class="cal-type" data-style="${e.key}"><i class="cal-sample ${e.key}"></i>${e.label}</button>`).join(``)}
          </div>
          <div class="cal-colors" role="group" aria-label="Colore">
            ${Ce.map(e=>`<button type="button" data-color="${e}" style="--c:${e}" aria-label="Colore ${e}"></button>`).join(``)}
            <input type="color" name="color" aria-label="Altro colore" title="Altro colore" />
          </div>
          ${t?`<label><input type="checkbox" name="applyAll" /> Stesso aspetto per tutti i «${r(e.title)}» (${t+1})</label>`:``}
        </div>
        <div class="cal-form-row">
          <input type="text" name="noteText" value="${r(p.noteText)}" placeholder="Note (facoltative)" aria-label="Note" />
          ${p.id?`<button type="button" class="ghost cal-delete" data-delete>Elimina</button>`:``}
          <button type="submit" class="cal-save"></button>
        </div>
        <p class="cal-form-msg" role="status"></p>
        ${n.length?`<details class="cal-marked">
                <summary>Già segnati da oggi in poi (${n.length})</summary>
                <div>${n.map(e=>`<button type="button" class="cal-marked-item" data-edit="${r(e.id)}" style="--c:${r(e.color)}"><strong>${r(e.title)}</strong> ${r(J(e.start_date,e.end_date))}</button>`).join(``)}</div>
              </details>`:``}
      </form>
    `,j()}function j(){let e=y.querySelector(`form`),t=V(p.type);e.elements.title.placeholder=`Nome (${t.label})`,e.querySelectorAll(`[data-type]`).forEach(e=>e.setAttribute(`aria-pressed`,e.dataset.type===p.type)),e.style.setProperty(`--c`,p.color),e.elements.color.value=p.color,e.querySelectorAll(`[data-style]`).forEach(e=>e.setAttribute(`aria-pressed`,e.dataset.style===p.style)),e.querySelectorAll(`[data-color]`).forEach(e=>e.setAttribute(`aria-pressed`,e.dataset.color===p.color));let n=U(p.start,p.end),r=e.querySelector(`.cal-save`);if(p.id)r.textContent=`Salva`;else{e.querySelector(`.cal-repeat`).hidden=n>6;let t=Ae(p.start,p.end,p.repeatUntil).length;r.textContent=t>1?`Segna ${t} settimane`:n===1?`Segna 1 giorno`:`Segna ${n} giorni`}let i=e.querySelector(`.cal-form-msg`);i.classList.remove(`error`),i.textContent=m?`Dal ${q(m)}: ora clicca l'ultimo giorno.`:`${t.hint} Per scegliere le date trascina sui giorni, oppure clicca il primo e l'ultimo.`}async function oe(e){let t=y.querySelector(`form`),n=t.querySelectorAll(`button`);n.forEach(e=>e.disabled=!0);try{await e(),k()}catch(e){n.forEach(e=>e.disabled=!1);let r=t.querySelector(`.cal-form-msg`);r.classList.add(`error`),r.textContent=`Errore: `+e.message}}function M(e){return document.elementsFromPoint(e.clientX,e.clientY).find(e=>e.matches(`.cal-cell[data-date]`)&&v.contains(e))?.dataset.date||null}return v.addEventListener(`pointerdown`,e=>{if(_=!1,e.button!==0||e.pointerType!==`mouse`)return;let t=M(e);if(!t)return;h={from:t,to:t,moved:!1};let n=e=>{let t=M(e);t&&t!==h.to&&(h.to=t,h.moved=!0,E())},r=e=>{window.removeEventListener(`pointermove`,n),window.removeEventListener(`pointerup`,r),window.removeEventListener(`pointercancel`,r);let{to:i,moved:a}=h;h=null,a&&(_=!0,e.type===`pointercancel`||t===i&&!p?E():p?(m=null,D(t,i)):O(Be(t,i)))};window.addEventListener(`pointermove`,n),window.addEventListener(`pointerup`,r),window.addEventListener(`pointercancel`,r)}),v.addEventListener(`click`,e=>{let t=_&&e.detail>0;if(_=!1,t)return;let n=e.target.closest(`[data-bar]`);if(n){A(n.dataset.bar);return}let r=e.target.closest(`[data-date]`)?.dataset.date;if(r){if(p){let e=m;m=e?null:r,D(e||r,r)}else u=r,g=null,S(),a(u)}}),b.addEventListener(`click`,async e=>{let t=e.target.closest(`button`);if(!t)return;if(`undo`in t.dataset){let{run:e}=g;g=null,t.disabled=!0;try{await o(e)}catch(e){L(`Errore: `+e.message)}C();return}let{remove:n,removeDay:r,edit:a}=t.dataset;if(a){A(a);return}let s=i().find(e=>e.id===(n||r));if(!s)return;let c=u;n?w(`«${s.title}» rimosso dal calendario.`,()=>G(s)):w(`${q(c)} tolto da «${s.title}».`,()=>Ne(s,c))}),e.querySelector(`.cal-head`).addEventListener(`click`,e=>{if(e.target.closest(`[data-new-period]`)){p?k():O({start:u,end:u});return}if(e.target.closest(`[data-today]`)){d=s.getFullYear(),f=s.getMonth(),u=l,S(),a(u);return}let t=e.target.closest(`[data-nav]`);if(!t)return;let n=new Date(d,f+Number(t.dataset.nav),1);d=n.getFullYear(),f=n.getMonth(),S()}),y.addEventListener(`click`,e=>{let t=e.target.closest(`button`);if(t&&p){if(`close`in t.dataset)k();else if(t.dataset.edit){let e=i().find(e=>e.id===t.dataset.edit);if(!e)return;d=Number(e.start_date.slice(0,4)),f=Number(e.start_date.slice(5,7))-1,A(e.id)}else if(t.dataset.type){let e=V(t.dataset.type),n=W(p.type,i());p.color===n.color&&p.style===n.style&&Object.assign(p,W(e.key,i())),p.type=e.key,j(),S()}else if(t.dataset.color)p.color=t.dataset.color,j(),S();else if(t.dataset.style)p.style=t.dataset.style,j(),S();else if(`delete`in t.dataset){let e=i().find(e=>e.id===p.id);if(!e)return;k(),w(`«${e.title}» rimosso dal calendario.`,()=>G(e))}}}),y.addEventListener(`input`,e=>{let{name:t,value:n}=e.target;t===`noteText`&&(p.noteText=n),(t===`title`||t===`color`)&&(p[t]=n,t===`color`&&j(),S())}),y.addEventListener(`change`,e=>{let{name:t,value:n}=e.target;t===`applyAll`?p.applyAll=e.target.checked:t===`repeatUntil`?(p.repeatUntil=n,j()):t===`start`&&n?(m=null,D(n,n>p.end?n:p.end)):t===`end`&&n&&(m=null,D(n<p.start?n:p.start,n))}),y.addEventListener(`submit`,e=>{e.preventDefault();let t={...p},n=i().find(e=>e.id===p.id),r=n&&p.applyAll?Oe(n,i()):[];oe(()=>o(()=>je(t,r)))}),e.addEventListener(`keydown`,e=>{e.key===`Escape`&&p&&k()}),S(),new ResizeObserver(T).observe(v),{refresh:S}}async function We(e,t){let n=o();if(S(t.exams,n).length)try{let[r,i]=await Promise.all([C(),_(n)]);if(!r.length)return;let a=await y([...new Set(r.map(e=>e.subject_id))]),o=await be({today:n,notes:r,exams:t.exams,subjects:new Map(t.subjects.map(e=>[e.id,e])),schedule:t.schedule,items:t.items,programNotes:a,planDay:i});e.isConnected&&Ge(e,o)}catch(e){console.warn(`Piano di oggi non caricato:`,e.message)}}function Ge(e,t){let n=t.planDay?.items||[],r=t.rest.days.find(e=>e.items.length);if(e.hidden=!0,!n.length&&!r)return;let i=(t.planDay?.extras||[]).filter(e=>!e.done);e.hidden=!1,e.innerHTML=`
    <div class="home-ov-head">
      <h3>Piano di oggi</h3>
      <div class="bento-daily-meta">
        ${n.length?`<span class="badge">${P(R(n.filter(e=>e.done)))} di ${P(R(n))}</span>`:``}
        <a class="home-ov-link" href="#piano">Apri ›</a>
      </div>
    </div>
    ${n.length?`<ul class="home-plan-list">${n.map(e=>Ke(t,e)).join(``)}</ul>`:`<p class="muted home-ov-empty">${t.schedule.isHoliday(t.today)?`Oggi è vacanza: lo studio passa agli altri giorni.`:`Oggi non c’è niente nel piano.`} ${qe(t,r)}</p>`}
    ${i.length?`<a class="home-plan-extra" href="#piano">In più per arrivare al 100%: ${P(R(i))}, se ti avanza tempo ›</a>`:``}
  `,e.querySelectorAll(`[data-plan-done]`).forEach(n=>n.addEventListener(`change`,async()=>{e.querySelectorAll(`[data-plan-done]`).forEach(e=>e.disabled=!0);try{await ye(t,n.dataset.planDone,n.checked),xe(t)}catch(e){L(`Errore: `+e.message)}e.isConnected&&Ge(e,t)}))}function Ke(e,t){let n=e.subjects.get(t.subject_id)||{name:`Materia`,color:`#888`},i=_e(t)?``:` · ${m[t.type]}`,a=ve(e.notes,t),o=`${z(t.start)}–${z(t.end)}`;return`
    <li class="home-plan-item${t.done?` done`:``}" style="--subj:${r(n.color||`#888`)}">
      <label>
        <input type="checkbox" data-plan-done="${t.id}" ${t.done?`checked`:``} />
        <span class="home-plan-time">${o}</span>
        <span class="home-plan-main"><strong>${r(a)}</strong><small class="muted">${r(n.name)}${i}</small></span>
      </label>
    </li>`}function qe(e,t){let n=t.day===p(e.today,1)?`Domani`:new Date(t.day+`T12:00:00`).toLocaleDateString(`it-IT`,{weekday:`long`,day:`numeric`,month:`long`});return`${n[0].toUpperCase()}${n.slice(1)}: ${P(R(t.items))} di studio, dalle ${z(t.items[0].start)}.`}var Je=[`domenica`,`lunedì`,`martedì`,`mercoledì`,`giovedì`,`venerdì`,`sabato`];function Y(){let e=new Date;return N(e.getFullYear(),e.getMonth(),e.getDate())}function Ye(e){let[t,n,r]=e.split(`-`).map(Number);return`${Je[new Date(t,n-1,r,12,0,0).getDay()]} ${r} ${c[n-1].toLowerCase()} ${t}`}function X(e){if(!e)return``;let[t,n,r]=e.slice(0,10).split(`-`).map(Number);return!t||!n||!r?e:`${r} ${c[n-1].slice(0,3).toLowerCase()}`}function Xe(e){return`${String(Math.floor(e/60)).padStart(2,`0`)}:${String(e%60).padStart(2,`0`)}`}function Ze(e){if(!e)return`0 h`;let t=e/60;return t>=10?`${Math.round(t)} h`:`${t.toFixed(1).replace(/\.0$/,``)} h`}async function Qe(e,t){let n=Y();A(v());let[,r,i]=n.split(`-`).map(Number);e.innerHTML=`
    <main class="home">
      <div class="bento-grid">
        <section class="card bento-hero">
          <div class="bento-hero-inner">
            <div class="bento-hero-left">
              <div class="bento-date-badge">${c[r-1].slice(0,3).toUpperCase()} <span>${i}</span></div>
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
  `,e.querySelector(`#user-name`).textContent=t.user.email.split(`@`)[0];let a={session:t,selectedDate:n,selectedSemesterId:`all`,dayNoteSubjectId:``,editingAnn:null,year:null,semesters:[],subjects:[],items:[],exams:[],sessions:[],tasks:[],reviews:[],annotations:[],events:[],schedule:le({blocks:[],plan:[],days:[]}),dailyActivities:[],dailyLogs:[],dailyLogMap:new Map,calCtrl:null};await Z(e,a)&&await $e(e,a)}function $e(e,t){return t.planQueue=(t.planQueue||Promise.resolve()).then(()=>{let n=e.querySelector(`#home-plan`);return n&&We(n,t)}),t.planQueue}async function Z(e,t){let n=t.session.user.id,r=0,o=(e,t)=>e.catch(()=>(r++,t)),[s,c,u,d,f,p,m,ee,_,v,y,ie,x,S,C]=await Promise.all([o(te(n),null),o(l(),null),o(ae(),[]),o(k(),[]),o(M(),[]),o(h(),[]),o(se(),[]),o(ce(),[]),o(b(),[]),o(j(),[]),o(w(),[]),o(a(),[]),o(g(),[]),o(re(),[]),o(O(),[])]);return e.querySelector(`#calendar`)?(s?.display_name&&(e.querySelector(`#user-name`).textContent=s.display_name),nt(e,t,r),t.year=c,t.semesters=c?await ne(c.id).catch(()=>[]):[],t.subjects=u,t.items=d,t.exams=f,t.sessions=p,t.tasks=m,t.reviews=ee,t.annotations=_,t.events=v.map(Te),t.schedule=le({blocks:y,plan:ie,days:x,events:t.events}),t.dailyActivities=S,t.dailyLogs=C,t.dailyLogMap=i(C),t.selectedSemesterId===`all`&&t.semesters.length===1&&(t.selectedSemesterId=t.semesters[0].id),it(e,t),at(e,t),ot(e,t),st(e,t),Q(e,t),t.calCtrl?t.calCtrl.refresh():t.calCtrl=Ue(e.querySelector(`#calendar`),{initialDate:t.selectedDate,getDayMeta:e=>rt(e,t),getPeriods:()=>t.events,onSelect:n=>{t.selectedDate=n,$(e,t)},onChange:async n=>{try{return await n()}finally{await Z(e,t)&&$e(e,t)}}}),$(e,t),!r):!1}var et=`sm-last-backup`,tt=14;function nt(e,t,n){let r=e.querySelector(`#home-notice`);if(!r)return;if(n){r.hidden=!1,r.innerHTML=`<span>⚠️ Alcuni dati non si sono caricati: controlla la connessione.</span>
      <button type="button" class="ghost" id="home-retry">Riprova</button>`,r.querySelector(`#home-retry`).addEventListener(`click`,()=>Z(e,t));return}let i=localStorage.getItem(et),a=i?Math.floor((Date.now()-new Date(i).getTime())/864e5):null;a!==null&&a<tt?(r.hidden=!0,r.innerHTML=``):(r.hidden=!1,r.innerHTML=`<span>💾 ${a===null?`Da questo dispositivo non hai ancora fatto un backup.`:`L’ultimo backup è di ${a} giorni fa.`}</span>
    <a href="#impostazioni" class="home-notice-link">Fai un backup</a>`)}function rt(e,n){let r=n.events.filter(t=>t.start_date<=e&&t.end_date>=e),i=r.filter(e=>e.kind===`holiday`),a=r.filter(e=>e.kind!==`holiday`),o=[];for(let t of n.exams)for(let n of t.exam_appointments||[])n.exam_date===e&&o.push({examId:t.id,examTitle:t.title,color:t.subjects?.color||`#ff5a5f`,label:n.label,time:n.exam_time,location:n.location,outcome:n.outcome});return{periods:r,holidays:i,events:a,exams:o,plannedSessions:n.sessions.filter(t=>t.status===`planned`&&t.planned_date===e),completedSessions:n.sessions.filter(t=>t.status===`completed`&&d(t.ended_at||t.started_at||t.created_at)===e),reviews:n.reviews.filter(t=>t.due_date===e),tasks:n.tasks.filter(t=>t.due_date===e),annotations:n.annotations.filter(t=>t.note_date===e),lessons:n.schedule.blocksOn(e),dailyActivities:n.dailyActivities.filter(r=>t(r,e)||E(n.dailyLogMap,r.id,e))}}function it(e,t){let n=e.querySelector(`#year`),i=e.querySelector(`#semester-wrap`);n&&i&&(t.year?(n.textContent=`Anno accademico ${t.year.label}`,t.semesters.length>1?(i.innerHTML=`
      <select id="home-sem-select" aria-label="Filtra semestre">
        <option value="all" ${t.selectedSemesterId===`all`?`selected`:``}>Tutti i semestri</option>
        ${t.semesters.map(e=>`<option value="${e.id}" ${e.id===t.selectedSemesterId?`selected`:``}>${r(e.name)}</option>`).join(``)}
      </select>
    `,i.querySelector(`#home-sem-select`).addEventListener(`change`,n=>{t.selectedSemesterId=n.target.value,at(e,t)})):i.innerHTML=t.semesters.length===1?`<span class="muted">${r(t.semesters[0].name)}</span>`:``):(i.innerHTML=``,n.innerHTML=`<button type="button" class="ghost" id="create-year">Crea anno accademico 2026/2027</button>`,n.querySelector(`#create-year`).addEventListener(`click`,async()=>{try{await oe(`2026/2027`,!0)}catch(e){n.textContent=`Errore: `+e.message;return}Z(e,t)})))}function at(e,t){let n=e.querySelector(`#home-stats`);if(!n)return;let r=t.selectedSemesterId===`all`?t.subjects:t.subjects.filter(e=>e.semester_id===t.selectedSemesterId),i=new Set(r.map(e=>e.id));fe(`home`,{subjects:r,items:t.items,exams:t.exams});let a=t.sessions.filter(e=>e.status===`completed`&&(t.selectedSemesterId===`all`||!e.subject_id||i.has(e.subject_id))),o=a.reduce((e,t)=>e+(t.duration_minutes||0),0),s=r.map(e=>ue(de(t.items.filter(t=>t.subject_id===e.id)))).filter(e=>e!=null),c=s.length?Math.round(s.reduce((e,t)=>e+t,0)/s.length):0,l=t.tasks.filter(e=>t.selectedSemesterId===`all`||!e.subject_id||i.has(e.subject_id)),u=l.filter(e=>e.is_done).length,d=Y(),f=t.reviews.filter(e=>e.status===`pending`&&e.due_date===d&&(t.selectedSemesterId===`all`||!e.program_items?.subject_id||i.has(e.program_items.subject_id))).length;n.innerHTML=`
    <span><strong>${Ze(o)}</strong> studiate</span>
    <span><strong>${c}%</strong> programma</span>
    <span><strong>${u}/${l.length}</strong> cose da fare</span>
    <span><strong>${f}</strong> ${f===1?`argomento`:`argomenti`} da ripassare</span>
    <span><strong>${a.length}</strong> sessioni</span>
  `}function ot(e,i){let a=e.querySelector(`#home-daily`);if(!a)return;let o=Y(),s=i.dailyActivities.filter(e=>t(e,o)),c=s.filter(e=>E(i.dailyLogMap,e.id,o)).length,l=s.length?Math.round(c/s.length*100):0;a.innerHTML=`
    <div class="home-ov-head">
      <h3>Attività giornaliere</h3>
      <div class="bento-daily-meta">
        <span class="badge">${c}/${s.length}</span>
        <a class="home-ov-link" href="#attivita-giornaliere">Gestisci ›</a>
      </div>
    </div>
    <div class="bento-progress-track">
      <div class="bento-progress-fill" style="width:${l}%"></div>
    </div>
    ${s.length?`<ul class="bento-daily-list">
            ${s.map(e=>{let t=E(i.dailyLogMap,e.id,o);return`
                  <li class="bento-daily-item${t?` done`:``}">
                    <label>
                      <input type="checkbox" data-home-daily="${e.id}" ${t?`checked`:``} />
                      <span class="dot" style="background:${r(e.color||`#7fd6a0`)}"></span>
                      <span class="bento-daily-title">${r(e.title)}</span>
                    </label>
                  </li>
                `}).join(``)}
          </ul>`:`<p class="muted home-ov-empty">Nessuna attività programmata per oggi.</p>`}
  `,a.querySelectorAll(`[data-home-daily]`).forEach(t=>t.addEventListener(`change`,async()=>{try{await n(t.dataset.homeDaily,o,t.checked),await Z(e,i)}catch(e){L(`Errore: `+e.message)}}))}function st(e,t){let n=e.querySelector(`#home-upcoming`);if(!n)return;let i=Y(),a=new Date(i+`T12:00:00`),o=[];for(let e of t.exams)if(e.status!==`passed`){for(let t of e.exam_appointments||[])if(t.outcome===`scheduled`&&t.exam_date>=i){let n=Math.round((new Date(t.exam_date+`T12:00:00`)-a)/864e5);o.push({title:e.title,label:t.label,date:t.exam_date,days:n,color:e.subjects?.color||`#ff5a5f`})}}o.sort((e,t)=>e.date.localeCompare(t.date));let s=t.sessions.filter(e=>e.status===`planned`&&(!e.planned_date||e.planned_date>=i)).sort((e,t)=>(e.planned_date||`9`).localeCompare(t.planned_date||`9`)).slice(0,3),c=t.tasks.filter(e=>!e.is_done).sort((e,t)=>(e.due_date||`9`).localeCompare(t.due_date||`9`)).slice(0,3);n.innerHTML=`
    <div class="home-ov-grid">
      <div class="home-ov-col">
        <div class="home-ov-head">
          <h3>Prossimi esami</h3>
          <a href="#esami" class="home-ov-link">Apri ›</a>
        </div>
        ${o.length?`<div class="home-ov-list">
                ${o.slice(0,3).map(e=>`
                  <div class="home-ov-item">
                    <span class="dot" style="background:${r(e.color)}"></span>
                    <div class="home-ov-main">
                      <strong>${r(e.title)}</strong>
                      <small class="muted">${r(e.label)} · ${X(e.date)}</small>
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
        ${s.length?`<div class="home-ov-list">
                ${s.map(e=>`
                  <div class="home-ov-item">
                    <span class="dot" style="background:${r(e.subjects?.color||`#4f8cff`)}"></span>
                    <div class="home-ov-main">
                      <strong>${r(e.subjects?.name||`Sessione`)}</strong>
                      ${e.notes?`<small class="muted">${r(e.notes)}</small>`:``}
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
        ${c.length?`<div class="home-ov-list">
                ${c.map(e=>`
                  <div class="home-ov-item">
                    <span class="dot" style="background:${r(e.subjects?.color||`#ffa545`)}"></span>
                    <div class="home-ov-main">
                      <strong>${r(e.title)}</strong>
                      ${e.subjects?`<small class="muted">${r(e.subjects.name)}</small>`:``}
                    </div>
                    ${e.due_date?`<span class="badge home-ov-badge${e.due_date<i?` badge-late`:``}">${e.due_date<i?`Scaduta · `:``}${X(e.due_date)}</span>`:``}
                  </div>`).join(``)}
              </div>`:`<p class="muted home-ov-empty">Nessuna attività aperta.</p>`}
      </div>
    </div>
  `}function Q(e,t){let n=e.querySelector(`#home-annotations`);if(!n)return;let i=t.annotations.filter(e=>e.kind===`deepen`&&!e.is_resolved),a=t.annotations.filter(e=>!(e.kind===`deepen`&&!e.is_resolved)).slice(0,5);n.innerHTML=`
    <div class="home-ov-head home-ann-head">
      <h3>Annotazioni e approfondimenti</h3>
      <a href="#annotazioni" class="home-ov-link">Tutte (${t.annotations.length}) ›</a>
    </div>

    <div class="home-ann-cols">
      <div class="home-ann-col">
        <h4>Da approfondire (${i.length})</h4>
        ${i.length?`<div class="home-ann-list">
                ${i.slice(0,5).map(e=>`
                  <div class="home-ann-item" style="--c:${r(e.subjects?.color||`#ffd23f`)}">
                    <div class="home-ann-meta">
                      <span class="dot" style="background:${r(e.subjects?.color||`#ffd23f`)}"></span>
                      <strong>${r(e.subjects?.name||`Generale`)}</strong>
                      ${e.program_items?.title?`<span class="badge">${r(e.program_items.title)}</span>`:``}
                      <span class="muted">${X(e.note_date)}</span>
                      <span class="set-spacer"></span>
                      <button type="button" class="ghost day-mini-btn" data-home-resolve="${e.id}">Risolvi</button>
                      <button type="button" class="ghost day-mini-btn" data-home-edit-ann="${e.id}" aria-label="Modifica">✎</button>
                    </div>
                    ${t.editingAnn?.location===`home`&&t.editingAnn?.id===e.id?I(t.editingAnn,t.subjects,t.items,`home-ann-edit-form`):`<p class="home-ann-text">${r(F(e.content))}</p>`}
                  </div>`).join(``)}
              </div>`:`<p class="muted home-ov-empty">Nessun punto aperto da approfondire.</p>`}
      </div>

      <div class="home-ann-col">
        <h4>Ultime annotazioni</h4>
        ${a.length?`<div class="home-ann-list">
                ${a.map(e=>`
                  <div class="home-ann-item${e.is_resolved?` resolved`:``}" style="--c:${r(e.subjects?.color||`#4f8cff`)}">
                    <div class="home-ann-meta">
                      <span class="dot" style="background:${r(e.subjects?.color||`#4f8cff`)}"></span>
                      <strong>${r(e.subjects?.name||`Generale`)}</strong>
                      <span class="badge">${r(he[e.kind]||`Nota`)}</span>
                      ${e.program_items?.title?`<span class="badge">${r(e.program_items.title)}</span>`:``}
                      <span class="muted">${X(e.note_date)}</span>
                      <span class="set-spacer"></span>
                      <button type="button" class="ghost day-mini-btn" data-home-edit-ann="${e.id}" aria-label="Modifica">✎</button>
                    </div>
                    ${t.editingAnn?.location===`home`&&t.editingAnn?.id===e.id?I(t.editingAnn,t.subjects,t.items,`home-ann-edit-form`):`<p class="home-ann-text">${r(F(e.content))}</p>`}
                  </div>`).join(``)}
              </div>`:`<p class="muted home-ov-empty">Ancora nessuna annotazione salvata.</p>`}
      </div>
    </div>
  `,n.querySelectorAll(`.home-ann-text`).forEach(e=>{if(e.scrollHeight<=e.clientHeight+1)return;let t=document.createElement(`button`);t.type=`button`,t.className=`home-ann-more`,t.textContent=`Mostra tutto`,t.addEventListener(`click`,()=>{t.textContent=e.classList.toggle(`expanded`)?`Mostra meno`:`Mostra tutto`}),e.after(t)}),n.querySelectorAll(`[data-home-resolve]`).forEach(n=>n.addEventListener(`click`,async()=>{try{await D(n.dataset.homeResolve,{is_resolved:!0}),await Z(e,t)}catch(e){L(`Errore: `+e.message)}})),n.querySelectorAll(`[data-home-edit-ann]`).forEach(r=>r.addEventListener(`click`,()=>{let i=t.annotations.find(e=>e.id===r.dataset.homeEditAnn);i&&(t.editingAnn=t.editingAnn?.location===`home`&&t.editingAnn?.id===i.id?null:pe(i,{location:`home`}),Q(e,t),n.querySelector(`#home-ann-edit-form textarea`)?.focus())})),t.editingAnn?.location===`home`&&me(n.querySelector(`#home-ann-edit-form`),t.editingAnn,{onSubjectChange:()=>Q(e,t),onCancel:()=>{t.editingAnn=null,Q(e,t)},onSave:async(n,r)=>{try{await D(n,r),t.editingAnn=null,await Z(e,t)}catch(e){L(`Errore: `+e.message)}}})}function $(t,i){let a=t.querySelector(`#day-detail`);if(!a)return;let o=i.selectedDate,c=Y(),l=rt(o,i),d=l.annotations,f=[...o===c?i.tasks.filter(e=>!e.is_done&&e.due_date&&e.due_date<c).sort((e,t)=>e.due_date.localeCompare(t.due_date)):[],...l.tasks],p=![l.exams,l.periods,l.lessons,l.plannedSessions,f,l.reviews,l.completedSessions,o===c?[]:l.dailyActivities].some(e=>e.length),m=i.dayNoteSubjectId?i.items.filter(e=>e.subject_id===i.dayNoteSubjectId):[];a.innerHTML=`
    <div class="day-head">
      <div class="day-head-info">
        <h3>${o===c?`Oggi · `:``}${r(Ye(o))}</h3>
        ${l.periods.length?`<div class="day-period-badges">
                ${l.periods.map(e=>`<span class="badge" style="border-color:${r(e.color)}; color:${r(e.color)}">${r(e.title)}</span>`).join(``)}
              </div>`:``}
      </div>
    </div>

    <div class="day-sections">
      ${p?`<p class="muted day-empty">Niente in programma per questa giornata.</p>`:``}
      ${l.exams.length||l.periods.length?`<div class="day-block">
        <h4>Impegni ed esami</h4>
        <ul class="day-list">
                ${l.exams.map(e=>`
                  <li class="day-exam-item" style="--c:${r(e.color)}">
                    <strong>Esame: ${r(e.examTitle)}</strong> (${r(e.label)}${e.time?` · ${e.time.slice(0,5)}`:``}${e.location?` · ${r(e.location)}`:``})
                    <a href="#esami">Apri</a>
                  </li>
                `).join(``)}
                ${l.periods.map(e=>`
                  <li>
                    <span class="dot day-inline-dot" style="background:${r(e.color)}"></span>
                    <strong>${r(e.title)}</strong>
                    <span class="muted">(${X(e.start_date)}${e.end_date===e.start_date?``:` → ${X(e.end_date)}`})</span>
                    ${e.noteText?`<span class="muted">· ${r(e.noteText)}</span>`:``}
                  </li>
                `).join(``)}
              </ul>
      </div>`:``}
      ${l.lessons.length?`<div class="day-block">
        <h4>Orario</h4>
        <div class="day-timetable">
          ${l.lessons.map(e=>`
            <span class="day-tt-pill" style="border-left:4px solid ${r(e.color)}">
              <strong>${Xe(e.start_minutes)}–${Xe(e.end_minutes)}</strong> ${r(e.title)}
            </span>
          `).join(``)}
        </div>
      </div>`:``}
      ${l.plannedSessions.length?`<div class="day-block">
        <h4>Sessioni programmate</h4>
        <ul class="day-list">
                ${l.plannedSessions.map(e=>`
                  <li>
                    <strong>${r(e.subjects?.name||`Sessione di studio`)}</strong>
                    ${e.planned_start?`· ${e.planned_start.slice(0,5)}`:``}
                    ${e.notes?`<span class="muted">· ${r(e.notes)}</span>`:``}
                    <a href="#sessioni">Vai a Sessioni</a>
                  </li>
                `).join(``)}
              </ul>
      </div>`:``}
      ${f.length?`<div class="day-block">
        <h4>Attività da completare</h4>
        <ul class="day-list">
                ${f.map(e=>`
                  <li class="day-check-item${e.is_done?` done`:``}">
                    <label>
                      <input type="checkbox" data-day-task="${e.id}" ${e.is_done?`checked`:``} />
                      <span>${r(e.title)}</span>
                      ${e.subjects?`<small class="muted">(${r(e.subjects.name)})</small>`:``}
                      ${!e.is_done&&e.due_date<c?`<small class="badge badge-late">Scaduta · ${X(e.due_date)}</small>`:``}
                    </label>
                  </li>
                `).join(``)}
              </ul>
      </div>`:``}
      ${l.reviews.length?`<div class="day-block">
        <h4>Ripassi previsti</h4>
        <ul class="day-list">
                ${l.reviews.map(e=>`
                      <li>
                        <strong>${r(e.program_items?.title||`Argomento`)}</strong>
                        ${e.program_items?.subjects?`<span class="muted">· ${r(e.program_items.subjects.name)}</span>`:``}
                        <span class="badge">${e.status===`completed`?`Svolto`:`Previsto`}</span>
                        <a href="#ripassi">Apri</a>
                      </li>
                    `).join(``)}
              </ul>
      </div>`:``}
      ${l.completedSessions.length?`<div class="day-block">
        <h4>Sessioni effettivamente svolte</h4>
        <ul class="day-list">
                ${l.completedSessions.map(e=>`
                  <li>
                    <strong>${r(e.subjects?.name||`Sessione libera`)}</strong> · ${e.duration_minutes} min
                    ${e.comprehension_rating?`· ${e.comprehension_rating}/5`:``}
                    ${e.notes?`<div class="muted">${r(e.notes)}</div>`:``}
                  </li>
                `).join(``)}
              </ul>
      </div>`:``}
      ${o!==c&&l.dailyActivities.length?`<div class="day-block">
        <div class="day-ann-head">
          <h4>Attività giornaliere (${l.dailyActivities.filter(e=>E(i.dailyLogMap,e.id,o)).length}/${l.dailyActivities.length})</h4>
          <a href="#attivita-giornaliere" class="home-ov-link">Gestisci ›</a>
        </div>
        <ul class="day-list">
                ${l.dailyActivities.map(e=>{let t=E(i.dailyLogMap,e.id,o);return`
                      <li class="day-check-item${t?` done`:``}">
                        <label>
                          <input type="checkbox" data-day-daily-act="${e.id}" ${t?`checked`:``} />
                          <span class="dot" style="background:${r(e.color||`#7fd6a0`)}"></span>
                          <span>${r(e.title)}</span>
                        </label>
                      </li>
                    `}).join(``)}
              </ul>
      </div>`:``}
      <div class="day-block day-block-wide day-ann-block">
        <div class="day-ann-head">
          <h4>Annotazioni e cose da approfondire (${d.length})</h4>
          <a href="#annotazioni" class="home-ov-link">Archivio completo ›</a>
        </div>
        ${d.length?`<div class="day-ann-list">
                ${d.map(e=>`
                  <div class="day-ann-item${e.is_resolved?` resolved`:``}" style="--c:${r(e.subjects?.color||`#4f8cff`)}">
                    <div class="day-ann-meta">
                      <span class="dot" style="background:${r(e.subjects?.color||`#4f8cff`)}"></span>
                      <strong>${r(e.subjects?.name||`Generale`)}</strong>
                      <span class="badge">${r(he[e.kind]||`Nota`)}</span>
                      ${e.program_items?.title?`<span class="badge">${r(e.program_items.title)}</span>`:``}
                      <span class="set-spacer"></span>
                      ${e.kind===`deepen`?`<button type="button" class="ghost day-mini-btn" data-day-resolve="${e.id}" data-resolved="${e.is_resolved?`1`:`0`}">${e.is_resolved?`Risolto ✓`:`Risolvi`}</button>`:``}
                      <button type="button" class="ghost day-mini-btn" data-day-edit-ann="${e.id}" aria-label="Modifica">✎</button>
                      <button type="button" class="ghost day-mini-btn" data-day-del-ann="${e.id}" aria-label="Elimina">✕</button>
                    </div>
                    ${i.editingAnn?.location===`day`&&i.editingAnn?.id===e.id?I(i.editingAnn,i.subjects,i.items,`day-ann-edit-form`):`<p class="day-ann-text">${r(F(e.content))}</p>`}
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
              ${i.subjects.map(e=>`<option value="${e.id}" ${e.id===i.dayNoteSubjectId?`selected`:``}>${r(e.name)}</option>`).join(``)}
            </select>
            <select name="program_item_id" aria-label="Argomento">
              <option value="">Argomento (facoltativo)</option>
              ${m.map(e=>`<option value="${e.id}">${r(e.title)}</option>`).join(``)}
            </select>
          </div>
          <textarea name="content" rows="2" aria-label="Testo dell'annotazione" placeholder="Scrivi un'annotazione della lezione, un dubbio da approfondire o una nota..." required></textarea>
          <div class="row">
            <button type="submit">Salva annotazione</button>
          </div>
        </form>
      </div>
    </div>
  `,a.querySelectorAll(`[data-day-daily-act]`).forEach(e=>e.addEventListener(`change`,async()=>{try{await n(e.dataset.dayDailyAct,o,e.checked),await Z(t,i)}catch(e){L(`Errore: `+e.message)}})),a.querySelectorAll(`[data-day-task]`).forEach(e=>e.addEventListener(`change`,async()=>{let n=e.dataset.dayTask,r=e.checked,a=i.tasks.find(e=>e.id===n);try{await s(n,{is_done:r});for(let e of a?.task_subitems||[])e.is_done!==r&&await u(e.id,{is_done:r});await Z(t,i)}catch(e){L(`Errore: `+e.message)}})),a.querySelectorAll(`[data-day-resolve]`).forEach(e=>e.addEventListener(`click`,async()=>{try{await D(e.dataset.dayResolve,{is_resolved:e.dataset.resolved!==`1`}),await Z(t,i)}catch(e){L(`Errore: `+e.message)}})),a.querySelectorAll(`[data-day-edit-ann]`).forEach(e=>e.addEventListener(`click`,()=>{let n=i.annotations.find(t=>t.id===e.dataset.dayEditAnn);n&&(i.editingAnn=i.editingAnn?.location===`day`&&i.editingAnn?.id===n.id?null:pe(n,{location:`day`}),$(t,i),a.querySelector(`#day-ann-edit-form textarea`)?.focus())})),i.editingAnn?.location===`day`&&me(a.querySelector(`#day-ann-edit-form`),i.editingAnn,{onSubjectChange:()=>$(t,i),onCancel:()=>{i.editingAnn=null,$(t,i)},onSave:async(e,n)=>{try{await D(e,n),i.editingAnn=null,await Z(t,i)}catch(e){L(`Errore: `+e.message)}}}),a.querySelectorAll(`[data-day-del-ann]`).forEach(n=>n.addEventListener(`click`,async()=>{if(await ge(`Eliminare questa annotazione?`))try{await e(n.dataset.dayDelAnn),i.editingAnn?.id===n.dataset.dayDelAnn&&(i.editingAnn=null),await Z(t,i)}catch(e){L(`Errore: `+e.message)}})),a.querySelector(`#day-note-subj`).addEventListener(`change`,e=>{i.dayNoteSubjectId=e.target.value;let n=a.querySelector(`#day-note-form`),r=n.elements.kind.value,o=n.elements.content.value;$(t,i);let s=a.querySelector(`#day-note-form`);s&&(s.elements.kind.value=r,s.elements.content.value=o)}),a.querySelector(`#day-note-form`).addEventListener(`submit`,async e=>{e.preventDefault();let n=e.target;try{await ie({note_date:o,kind:n.kind.value,subject_id:n.subject_id.value||null,program_item_id:n.program_item_id.value||null,content:n.content.value.trim()}),await Z(t,i)}catch(e){L(`Errore: `+e.message)}})}export{Qe as renderHome};