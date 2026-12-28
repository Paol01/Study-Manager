import{$t as e,A as t,Ct as n,Dt as r,Et as i,Gn as a,Hn as o,J as s,Jn as c,Kn as l,Kt as u,Mt as d,Nt as f,Pn as p,Rn as m,Tt as h,Un as g,Wn as _,X as v,Z as y,at as ee,bt as b,ct as x,d as te,dt as ne,f as S,gt as C,ir as w,it as T,j as E,jt as D,lt as O,nt as k,qn as A,qt as j,rt as M,st as N,tr as re,u as P,ut as ie,vn as F,vt as ae,xt as oe,zn as I}from"./index-BGncIphr.js";import{t as se}from"./timetable-BNyRpE3n.js";import{c as ce,r as le}from"./calculations-DVm9LM0d.js";import{n as ue}from"./scene-CnOH7x2a.js";import{l as de,t as L}from"./format-CauW1uGo.js";import{a as R,i as fe,n as z,r as pe,t as me}from"./annotations-ClARxCB3.js";import{n as B,t as he}from"./confirm-CQ8vxxLT.js";import{I as ge,R as _e,_ as ve,g as V,i as ye,v as H,x as be}from"./program-links-sLMKMV_v.js";import{S as xe,c as Se,i as Ce,x as we}from"./state-DLGhhr3C.js";var U=[{key:`holiday`,label:`Vacanza`,color:`#c5c9d3`,style:`fill`,hint:`Niente lezioni: il Piano sposta lo studio negli altri giorni.`},{key:`session`,label:`Sessione`,color:`#5fd0d0`,style:`outline`,hint:`Periodo di esami: le lezioni restano in calendario.`},{key:`event`,label:`Impegno`,color:`#b69cff`,style:`outline`,hint:`Viaggi, visite e simili: le lezioni restano in calendario.`}],Te=[{key:`outline`,label:`Contorno`},{key:`fill`,label:`Sfondo`},{key:`both`,label:`Contorno e sfondo`},{key:`bar`,label:`Striscia`}],Ee=[`#c5c9d3`,`#6fcf97`,`#5fd0d0`,`#b69cff`,`#4f8cff`,`#e0a0dc`,`#ff7b7b`,`#ffa545`,`#ffd23f`],De=60;function W(e){return U.find(t=>t.key===e)||U[2]}function G(e,t){let[n,r,i]=e.split(`-`).map(Number),a=new Date(n,r-1,i+t,12,0,0);return A(a.getFullYear(),a.getMonth(),a.getDate())}function K(e,t){return Math.round((new Date(t+`T12:00:00`)-new Date(e+`T12:00:00`))/864e5)+1}function Oe(e){let t=(e.notes||``).match(/^(?:\[color:(#[0-9a-f]{6})\]\s*)?(?:\[type:(session|event)\]\s*)?(?:\[style:(outline|fill|both|bar)\]\s*)?(.*)$/is),n=e.kind===`holiday`?`holiday`:t[2]?.toLowerCase()||(/^sessione/i.test(e.title||``)?`session`:`event`);return{...e,type:n,color:t[1]?.toLowerCase()||W(n).color,style:t[3]?.toLowerCase()||W(n).style,noteText:t[4].trim()}}function ke({type:e,color:t,style:n,noteText:r}){return[`[color:${t}]`,e===`holiday`?``:`[type:${e}]`,`[style:${n}]`,r].filter(Boolean).join(` `)}function Ae(e,t){return e.type===t.type&&e.color===t.color&&e.style===t.style&&e.title.trim().toLowerCase()===t.title.trim().toLowerCase()}function je(e,t){let n=W(e),r=t.filter(e=>e.type===n.key&&e.title.toLowerCase()===n.label.toLowerCase()).sort((e,t)=>t.created_at.localeCompare(e.created_at))[0];return{color:(r||n).color,style:(r||n).style}}function Me(e,t){return t.filter(t=>t.id!==e.id&&t.type===e.type&&t.title.toLowerCase()===e.title.toLowerCase())}async function Ne(e){let t=(await N()).map(Oe),{start:n,end:r,noteText:i}=e,a=[],o=()=>t.find(t=>t.id!==e.id&&!a.includes(t)&&Ae(e,t)&&n<=G(t.end_date,1)&&r>=G(t.start_date,-1));for(let e=o();e;e=o())a.push(e),e.start_date<n&&(n=e.start_date),e.end_date>r&&(r=e.end_date),i||=e.noteText;let s={title:e.title,kind:e.type===`holiday`?`holiday`:`event`,start_date:n,end_date:r,notes:ke({...e,noteText:i})},c=e.id||a.shift()?.id;c?await f(c,s):await S(s);for(let e of a)await E(e.id)}function Pe(e,t,n){let r=[e];if(!n||K(e,t)>6)return r;for(let t=G(e,7);t<=n&&r.length<De;t=G(t,7))r.push(t);return r}async function Fe(e,t=[]){let n=K(e.start,e.end)-1,r={...e,title:e.title.trim()||W(e.type).label,noteText:e.noteText.trim()};for(let e of t)await f(e.id,{notes:ke({...e,color:r.color,style:r.style})});let i=e.id?[e.start]:Pe(e.start,e.end,e.repeatUntil);for(let e of i)await Ne({...r,start:e,end:G(e,n)})}function Ie({title:e,kind:t,start_date:n,end_date:r,subject_id:i,notes:a}){return{title:e,kind:t,start_date:n,end_date:r,subject_id:i,notes:a}}async function Le(e){return await E(e.id),()=>S(Ie(e))}async function Re(e,t){let{id:n,start_date:r,end_date:i}=e;if(r===i)return Le(e);let a=()=>f(n,{start_date:r,end_date:i});if(t===r)return await f(n,{start_date:G(t,1)}),a;if(t===i)return await f(n,{end_date:G(t,-1)}),a;let o=await S({...Ie(e),start_date:G(t,1)});return await f(n,{end_date:G(t,-1)}),async()=>{await a(),await E(o.id)}}var ze=`draft`,Be=3,Ve=3,He=10,Ue=e=>e.style===`outline`||e.style===`both`,We=e=>e.style===`fill`||e.style===`both`,q={session:{label:`Sessioni di studio`,color:`#4f8cff`},review:{label:`Ripassi`,color:`#e0a0dc`},task:{label:`Scadenze`,color:`#ffa545`},lesson:{label:`Orario`,color:`#7fd6a0`},note:{label:`Annotazioni`,color:`#ffd23f`}};function J(e){let[,t,n]=e.split(`-`).map(Number);return`${n} ${_[t-1].slice(0,3).toLowerCase()}`}function Ge(e,t){let n=K(e,t);return n===1?J(e):`${J(e)} → ${J(t)} · ${n} giorni`}function Ke(e,t){return e<=t?{start:e,end:t}:{start:t,end:e}}function qe(e){let t=[...e].sort((e,t)=>K(t.start_date,t.end_date)-K(e.start_date,e.end_date)),n=new Map;for(let e of t){let t=[...n].filter(([t])=>t.start_date<=e.end_date&&t.end_date>=e.start_date).map(([,e])=>e),r=0;for(;t.includes(r);)r++;n.set(e,r)}return n}function Je(e,t){let n=[],r=new Map;e.forEach((e,i)=>{for(let a of e?.periods||[]){let o=e?.iso===a.start_date||e?.iso===t;if(a.style!==`bar`&&!r.has(a.id)&&!o)continue;if(r.has(a.id)){r.get(a.id).to=i;continue}let s={id:a.id,title:a.title,color:a.color,name:a.style!==`bar`,from:i,to:i,start:a.start_date,end:a.end_date};r.set(a.id,s),n.push(s)}}),n.sort((e,t)=>t.to-t.from-(e.to-e.from)||e.from-t.from),e.forEach((e,t)=>{for(let r of e?.meta.exams||[])n.push({exam:!0,title:r.examTitle,color:`#ff5a5f`,from:t,to:t,start:e.iso,end:e.iso})});let i=[];for(let e of n){let t=i.findIndex(t=>t.every(t=>e.to<t.from||e.from>t.to));t<0&&(t=i.push([])-1),i[t].push(e),e.lane=t}return{bars:n,lanes:i.length}}function Ye(e,{initialDate:t,getDayMeta:n,getPeriods:r,onSelect:i,onChange:a}){let o=new Date,s=A(o.getFullYear(),o.getMonth(),o.getDate()),u=t||s,[d,f]=u.split(`-`).map(Number);f--;let p=null,m=null,h=null,g=null,v=!1;e.innerHTML=`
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
      ${Object.values(q).map(e=>`<span><i style="background:${e.color}"></i>${e.label}</span>`).join(``)}
      <span class="cal-tip">Trascina sui giorni per segnarli. Clicca un giorno segnato per toglierlo o modificarlo.</span>
    </div>
  `;let y=e.querySelector(`.cal-weeks`),ee=e.querySelector(`.cal-outlines`),b=e.querySelector(`.cal-editor`),x=e.querySelector(`.cal-day-periods`);function te(e){let t=[];return e.plannedSessions.length&&t.push(q.session),e.reviews.length&&t.push(q.review),e.tasks.length&&t.push(q.task),e.lessons.length&&t.push(q.lesson),e.annotations.length&&t.push(q.note),t.map(e=>`<i style="background:${e.color}" title="${c(e.label)}"></i>`).join(``)}function ne(e){if(!e)return`<div class="cal-cell empty"></div>`;let t=[`cal-cell`];e.iso===s&&t.push(`today`),e.iso===u&&t.push(`selected`);let n=e.periods.filter(We).sort((e,t)=>K(e.start_date,e.end_date)-K(t.start_date,t.end_date))[0];return n&&t.push(`filled`),`
      <button type="button" class="${t.join(` `)}" data-date="${e.iso}"${n?` style="--c:${c(n.color)}"`:``}>
        <span class="cal-num">${Number(e.iso.slice(8))}</span>
        <span class="cal-dots">${te(e.meta)}</span>
      </button>`}function S(e,t){let n=[`cal-bar`];e.start===t[e.from].iso&&n.push(`starts`),e.end===t[e.to].iso&&n.push(`ends`),e.exam&&n.push(`exam`),e.name&&n.push(`name`);let r=`--c:${c(e.color)}; grid-column:${e.from+1} / ${e.to+2}; grid-row:${e.lane+1}`;return e.exam?`<span class="${n.join(` `)}" style="${r}">${c(e.title)}</span>`:`<button type="button" class="${n.join(` `)}" style="${r}" data-bar="${c(e.id)}" title="${c(e.title)} (${c(Ge(e.start,e.end))})">${c(e.title)}</button>`}function C(){let e=r();if(!p)return e;let t={...p,id:ze,title:p.title.trim()||W(p.type).label,start_date:p.start,end_date:p.end};return[...e.filter(e=>e.id!==p.id),t]}function w(){e.querySelector(`.cal-title`).textContent=`${_[f]} ${d}`,e.querySelector(`[data-today]`).hidden=d===o.getFullYear()&&f===o.getMonth();let t=C(),r=A(d,f,1),i=l(d,f).map(e=>{if(e===null)return null;let r=A(d,f,e);return{iso:r,meta:n(r),periods:t.filter(e=>e.start_date<=r&&e.end_date>=r)}}),a=``;for(let e=0;e<i.length;e+=7){let t=i.slice(e,e+7),{bars:n,lanes:o}=Je(t,r);a+=`
        <div class="cal-week" style="--lanes:${Math.max(o,2)}">
          ${t.map(ne).join(``)}
          <div class="cal-bars">${n.map(e=>S(e,t)).join(``)}</div>
        </div>`}y.innerHTML=a,O(),D(),T()}function T(){let e=p?[]:r().filter(e=>e.start_date<=u&&e.end_date>=u);x.innerHTML=`
      ${e.map(e=>`
        <div class="cal-day-period" style="--c:${c(e.color)}">
          <span><strong>${c(e.title)}</strong> ${c(Ge(e.start_date,e.end_date))}</span>
          ${e.start_date===e.end_date?``:`<button type="button" class="ghost" data-remove-day="${c(e.id)}">Togli solo il ${c(J(u))}</button>`}
          <button type="button" class="ghost" data-remove="${c(e.id)}">Togli${e.start_date===e.end_date?``:` tutto`}</button>
          <button type="button" class="ghost" data-edit="${c(e.id)}">Modifica</button>
        </div>`).join(``)}
      ${g?`<div class="cal-undo" role="status">${c(g.text)} <button type="button" class="ghost" data-undo>Annulla</button></div>`:``}
    `}async function E(e,t){x.querySelectorAll(`button`).forEach(e=>e.disabled=!0),g=null;try{g={text:e,run:await a(t)}}catch(e){B(`Errore: `+e.message)}T()}function D(){let e=y.getBoundingClientRect();if(!e.width)return;let t=[...y.querySelectorAll(`.cal-week`)].map(e=>[...e.querySelectorAll(`[data-date]`)].map(e=>({iso:e.dataset.date,rect:e.getBoundingClientRect()}))),n=t[0][0].iso,r=t.at(-1).at(-1).iso,i=C().filter(e=>Ue(e)&&e.start_date<=r&&e.end_date>=n),a=``;for(let[n,r]of qe(i)){let i=Be-r*Ve;for(let r of t){let t=r.filter(e=>e.iso>=n.start_date&&e.iso<=n.end_date);if(!t.length)continue;let[o,s]=[t[0].rect,t.at(-1).rect],l=Math.round(o.left-e.left)-i,u=Math.round(o.top-e.top)-i,d=Math.round(s.right-e.left)+i-l,f=Math.round(o.bottom-e.top)+i-u;a+=`<rect x="${l}" y="${u}" width="${d}" height="${f}" rx="${He+i}" stroke="${c(n.color)}"${n.id===ze?` class="draft"`:``} />`}}ee.innerHTML=a}function O(){let e=h?.moved?Ke(h.from,h.to):p;y.style.setProperty(`--range`,p?.color||U[0].color),y.classList.toggle(`picking`,!!p),y.querySelectorAll(`[data-date]`).forEach(t=>{let n=t.dataset.date;t.classList.toggle(`in-range`,!!(e&&n>=e.start&&n<=e.end))})}function k(e,t){Object.assign(p,Ke(e,t));let n=b.querySelector(`form`);n.elements.start.value=p.start,n.elements.end.value=p.end,P(),w()}function j(e){g=null,p={id:null,type:`holiday`,title:``,noteText:``,repeatUntil:``,applyAll:!1,...je(`holiday`,r()),...e},m=null,re(),w()}function M(){p=null,m=null,b.innerHTML=``,w()}function N(e){let t=r().find(t=>t.id===e);t&&j({id:t.id,type:t.type,title:t.title,color:t.color,style:t.style,noteText:t.noteText,start:t.start_date,end:t.end_date})}function re(){let e=r().find(e=>e.id===p.id),t=e?Me(e,r()).length:0,n=p.id?[]:r().filter(e=>e.end_date>=s);b.innerHTML=`
      <form class="cal-form">
        <div class="cal-form-row">
          <div class="cal-types" role="group" aria-label="Tipo">
            ${U.map(e=>`<button type="button" class="cal-type" data-type="${e.key}" style="--c:${e.color}">${e.label}</button>`).join(``)}
          </div>
          <input type="text" name="title" value="${c(p.title)}" aria-label="Nome" maxlength="80" />
          <button type="button" class="ghost cal-close" data-close aria-label="Chiudi">✕</button>
        </div>
        <div class="cal-form-row">
          <label>Dal <input type="date" name="start" value="${p.start}" required /></label>
          <label>al <input type="date" name="end" value="${p.end}" required /></label>
          ${p.id?``:`<label class="cal-repeat">Ripeti ogni settimana fino al <input type="date" name="repeatUntil" /></label>`}
        </div>
        <div class="cal-form-row">
          <div class="cal-types" role="group" aria-label="Evidenziazione">
            ${Te.map(e=>`<button type="button" class="cal-type" data-style="${e.key}"><i class="cal-sample ${e.key}"></i>${e.label}</button>`).join(``)}
          </div>
          <div class="cal-colors" role="group" aria-label="Colore">
            ${Ee.map(e=>`<button type="button" data-color="${e}" style="--c:${e}" aria-label="Colore ${e}"></button>`).join(``)}
            <input type="color" name="color" aria-label="Altro colore" title="Altro colore" />
          </div>
          ${t?`<label><input type="checkbox" name="applyAll" /> Stesso aspetto per tutti i «${c(e.title)}» (${t+1})</label>`:``}
        </div>
        <div class="cal-form-row">
          <input type="text" name="noteText" value="${c(p.noteText)}" placeholder="Note (facoltative)" aria-label="Note" />
          ${p.id?`<button type="button" class="ghost cal-delete" data-delete>Elimina</button>`:``}
          <button type="submit" class="cal-save"></button>
        </div>
        <p class="cal-form-msg" role="status"></p>
        ${n.length?`<details class="cal-marked">
                <summary>Già segnati da oggi in poi (${n.length})</summary>
                <div>${n.map(e=>`<button type="button" class="cal-marked-item" data-edit="${c(e.id)}" style="--c:${c(e.color)}"><strong>${c(e.title)}</strong> ${c(Ge(e.start_date,e.end_date))}</button>`).join(``)}</div>
              </details>`:``}
      </form>
    `,P()}function P(){let e=b.querySelector(`form`),t=W(p.type);e.elements.title.placeholder=`Nome (${t.label})`,e.querySelectorAll(`[data-type]`).forEach(e=>e.setAttribute(`aria-pressed`,e.dataset.type===p.type)),e.style.setProperty(`--c`,p.color),e.elements.color.value=p.color,e.querySelectorAll(`[data-style]`).forEach(e=>e.setAttribute(`aria-pressed`,e.dataset.style===p.style)),e.querySelectorAll(`[data-color]`).forEach(e=>e.setAttribute(`aria-pressed`,e.dataset.color===p.color));let n=K(p.start,p.end),r=e.querySelector(`.cal-save`);if(p.id)r.textContent=`Salva`;else{e.querySelector(`.cal-repeat`).hidden=n>6;let t=Pe(p.start,p.end,p.repeatUntil).length;r.textContent=t>1?`Segna ${t} settimane`:n===1?`Segna 1 giorno`:`Segna ${n} giorni`}let i=e.querySelector(`.cal-form-msg`);i.classList.remove(`error`),i.textContent=m?`Dal ${J(m)}: ora clicca l'ultimo giorno.`:`${t.hint} Per scegliere le date trascina sui giorni, oppure clicca il primo e l'ultimo.`}async function ie(e){let t=b.querySelector(`form`),n=t.querySelectorAll(`button`);n.forEach(e=>e.disabled=!0);try{await e(),M()}catch(e){n.forEach(e=>e.disabled=!1);let r=t.querySelector(`.cal-form-msg`);r.classList.add(`error`),r.textContent=`Errore: `+e.message}}function F(e){return document.elementsFromPoint(e.clientX,e.clientY).find(e=>e.matches(`.cal-cell[data-date]`)&&y.contains(e))?.dataset.date||null}return y.addEventListener(`pointerdown`,e=>{if(v=!1,e.button!==0||e.pointerType!==`mouse`)return;let t=F(e);if(!t)return;h={from:t,to:t,moved:!1};let n=e=>{let t=F(e);t&&t!==h.to&&(h.to=t,h.moved=!0,O())},r=e=>{window.removeEventListener(`pointermove`,n),window.removeEventListener(`pointerup`,r),window.removeEventListener(`pointercancel`,r);let{to:i,moved:a}=h;h=null,a&&(v=!0,e.type===`pointercancel`||t===i&&!p?O():p?(m=null,k(t,i)):j(Ke(t,i)))};window.addEventListener(`pointermove`,n),window.addEventListener(`pointerup`,r),window.addEventListener(`pointercancel`,r)}),y.addEventListener(`click`,e=>{let t=v&&e.detail>0;if(v=!1,t)return;let n=e.target.closest(`[data-bar]`);if(n){N(n.dataset.bar);return}let r=e.target.closest(`[data-date]`)?.dataset.date;if(r){if(p){let e=m;m=e?null:r,k(e||r,r)}else u=r,g=null,w(),i(u)}}),x.addEventListener(`click`,async e=>{let t=e.target.closest(`button`);if(!t)return;if(`undo`in t.dataset){let{run:e}=g;g=null,t.disabled=!0;try{await a(e)}catch(e){B(`Errore: `+e.message)}T();return}let{remove:n,removeDay:i,edit:o}=t.dataset;if(o){N(o);return}let s=r().find(e=>e.id===(n||i));if(!s)return;let c=u;n?E(`«${s.title}» rimosso dal calendario.`,()=>Le(s)):E(`${J(c)} tolto da «${s.title}».`,()=>Re(s,c))}),e.querySelector(`.cal-head`).addEventListener(`click`,e=>{if(e.target.closest(`[data-new-period]`)){p?M():j({start:u,end:u});return}if(e.target.closest(`[data-today]`)){d=o.getFullYear(),f=o.getMonth(),u=s,w(),i(u);return}let t=e.target.closest(`[data-nav]`);if(!t)return;let n=new Date(d,f+Number(t.dataset.nav),1);d=n.getFullYear(),f=n.getMonth(),w()}),b.addEventListener(`click`,e=>{let t=e.target.closest(`button`);if(t&&p){if(`close`in t.dataset)M();else if(t.dataset.edit){let e=r().find(e=>e.id===t.dataset.edit);if(!e)return;d=Number(e.start_date.slice(0,4)),f=Number(e.start_date.slice(5,7))-1,N(e.id)}else if(t.dataset.type){let e=W(t.dataset.type),n=je(p.type,r());p.color===n.color&&p.style===n.style&&Object.assign(p,je(e.key,r())),p.type=e.key,P(),w()}else if(t.dataset.color)p.color=t.dataset.color,P(),w();else if(t.dataset.style)p.style=t.dataset.style,P(),w();else if(`delete`in t.dataset){let e=r().find(e=>e.id===p.id);if(!e)return;M(),E(`«${e.title}» rimosso dal calendario.`,()=>Le(e))}}}),b.addEventListener(`input`,e=>{let{name:t,value:n}=e.target;t===`noteText`&&(p.noteText=n),(t===`title`||t===`color`)&&(p[t]=n,t===`color`&&P(),w())}),b.addEventListener(`change`,e=>{let{name:t,value:n}=e.target;t===`applyAll`?p.applyAll=e.target.checked:t===`repeatUntil`?(p.repeatUntil=n,P()):t===`start`&&n?(m=null,k(n,n>p.end?n:p.end)):t===`end`&&n&&(m=null,k(n<p.start?n:p.start,n))}),b.addEventListener(`submit`,e=>{e.preventDefault();let t={...p},n=r().find(e=>e.id===p.id),i=n&&p.applyAll?Me(n,r()):[];ie(()=>a(()=>Fe(t,i)))}),e.addEventListener(`keydown`,e=>{e.key===`Escape`&&p&&M()}),w(),new ResizeObserver(D).observe(y),{refresh:w}}async function Xe(e,t,n){let r=g();if(F(t.exams,r).length)try{let[i,a]=await Promise.all([C(),v(r)]);if(!i.length)return;let o=await ae([...new Set(i.map(e=>e.subject_id))]),s=await Se({today:r,notes:i,exams:t.exams,subjects:new Map(t.subjects.map(e=>[e.id,e])),schedule:t.schedule,items:t.items,programNotes:o,planDay:a});e.isConnected&&Ze(e,s,n)}catch(e){console.warn(`Piano di oggi non caricato:`,e.message)}}function Ze(e,t,n){let r=t.planDay?.items||[],i=t.rest.days.find(e=>e.items.length);if(e.hidden=!0,!r.length&&!i)return;let a=(t.planDay?.extras||[]).filter(e=>!e.done),o=H((t.planDay?.extras||[]).filter(e=>e.done)),s=H(r.filter(e=>e.done))+o,c=Math.min(s,we(t,t.today));e.hidden=!1,e.innerHTML=`
    <div class="home-ov-head">
      <h3>Piano di oggi</h3>
      <div class="bento-daily-meta">
        ${r.length?`<span class="badge">${L(c)} di ${L(H(r)+o-(s-c))}</span>`:``}
        <a class="home-ov-link" href="#piano">Apri ›</a>
      </div>
    </div>
    ${r.length?`<ul class="home-plan-list">${be(r).flatMap(ge).sort((e,t)=>e[0].start-t[0].start).map(e=>Qe(t,e)).join(``)}</ul>`:`<p class="muted home-ov-empty">${t.schedule.isHoliday(t.today)?`Oggi è vacanza: lo studio passa agli altri giorni.`:`Oggi non c’è niente nel piano.`} ${$e(t,i)}</p>`}
    ${a.length?`<a class="home-plan-extra" href="#piano">In più per arrivare al 100%: ${L(H(a))}, se ti avanza tempo ›</a>`:``}
  `,e.querySelectorAll(`[data-plan-done]`).forEach(r=>r.addEventListener(`change`,async()=>{e.querySelectorAll(`[data-plan-done]`).forEach(e=>e.disabled=!0);try{await xe(t,r.dataset.planDone.split(`,`),r.checked),Ce(t),n(t.planDay)}catch(e){B(`Errore: `+e.message)}e.isConnected&&Ze(e,t,n)}))}function Qe(t,n){let[r]=n,i=t.subjects.get(r.subject_id)||{name:`Materia`,color:`#888`},a=ve(r)?``:` · ${[...new Set(n.map(t=>e[t.type]))].join(`, `)}`,o=ye(t,n),{start:s,end:l}=_e(n),u=`${V(s)}–${V(l)}`;return`
    <li class="home-plan-item${r.done?` done`:``}" style="--subj:${c(i.color||`#888`)}">
      <label>
        <input type="checkbox" data-plan-done="${n.map(e=>e.id).join()}" ${r.done?`checked`:``} />
        <span class="home-plan-time">${u}</span>
        <span class="home-plan-main"><strong>${c(o)}</strong><small class="muted">${c(i.name)}${a}</small></span>
      </label>
    </li>`}function $e(e,t){let n=t.day===o(e.today,1)?`Domani`:new Date(t.day+`T12:00:00`).toLocaleDateString(`it-IT`,{weekday:`long`,day:`numeric`,month:`long`});return`${n[0].toUpperCase()}${n.slice(1)}: ${L(H(t.items))} di studio, dalle ${V(t.items[0].start)}.`}var et=[`domenica`,`lunedì`,`martedì`,`mercoledì`,`giovedì`,`venerdì`,`sabato`];function Y(){let e=new Date;return A(e.getFullYear(),e.getMonth(),e.getDate())}function tt(e){let[t,n,r]=e.split(`-`).map(Number);return`${et[new Date(t,n-1,r,12,0,0).getDay()]} ${r} ${_[n-1].toLowerCase()} ${t}`}function X(e){if(!e)return``;let[t,n,r]=e.slice(0,10).split(`-`).map(Number);return!t||!n||!r?e:`${r} ${_[n-1].slice(0,3).toLowerCase()}`}function nt(e){return`${String(Math.floor(e/60)).padStart(2,`0`)}:${String(e%60).padStart(2,`0`)}`}async function rt(e,t){let n=Y();re(w());let[,r,i]=n.split(`-`).map(Number);e.innerHTML=`
    <main class="home">
      <div class="bento-grid">
        <section class="card bento-hero">
          <div class="bento-hero-inner">
            <div class="bento-hero-left">
              <div class="bento-date-badge">${_[r-1].slice(0,3).toUpperCase()} <span>${i}</span></div>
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
  `,e.querySelector(`#user-name`).textContent=t.user.email.split(`@`)[0];let a={session:t,selectedDate:n,selectedSemesterId:`all`,dayNoteSubjectId:``,editingAnn:null,year:null,semesters:[],subjects:[],items:[],exams:[],sessions:[],planDays:[],tasks:[],reviews:[],annotations:[],events:[],schedule:se({blocks:[],plan:[],days:[]}),dailyActivities:[],dailyLogs:[],dailyLogMap:new Map,calCtrl:null};await Z(e,a)&&await it(e,a)}function it(e,t){return t.planQueue=(t.planQueue||Promise.resolve()).then(()=>{let n=e.querySelector(`#home-plan`);return n&&Xe(n,t,n=>{let r=t.sessions.filter(e=>!e.from_plan);t.planDays=[...t.planDays.filter(e=>e.day!==n.day),n],t.sessions=de(r,t.planDays,t.subjects),ut(e,t)})}),t.planQueue}async function Z(e,t){let a=t.session.user.id,o=0,c=(e,t)=>e.catch(()=>(o++,t)),[l,u,d,f,m,g,_,v,te,S,C,w,E,D,A,j]=await Promise.all([c(y(a),null),c(s(),null),c(M(),[]),c(k(),[]),c(ie(),[]),c(n(),[]),c(ne(),[]),c(h(),[]),c(b(),[]),c(ee(),[]),c(N(),[]),c(T(),[]),c(r(),[]),c(i(),[]),c(x(),[]),c(O(),[])]);return e.querySelector(`#calendar`)?(l?.display_name&&(e.querySelector(`#user-name`).textContent=l.display_name),st(e,t,o),t.year=u,t.semesters=u?await oe(u.id).catch(()=>[]):[],t.subjects=d,t.items=f,t.exams=m,t.sessions=de(g,_,d),t.planDays=_,t.tasks=v,t.reviews=te,t.annotations=S,t.events=C.map(Oe),t.schedule=se({blocks:w,plan:E,days:D,events:t.events}),t.dailyActivities=A,t.dailyLogs=j,t.dailyLogMap=p(j),t.selectedSemesterId===`all`&&t.semesters.length===1&&(t.selectedSemesterId=t.semesters[0].id),lt(e,t),ut(e,t),dt(e,t),ft(e,t),Q(e,t),t.calCtrl?t.calCtrl.refresh():t.calCtrl=Ye(e.querySelector(`#calendar`),{initialDate:t.selectedDate,getDayMeta:e=>ct(e,t),getPeriods:()=>t.events,onSelect:n=>{t.selectedDate=n,$(e,t)},onChange:async n=>{try{return await n()}finally{await Z(e,t)&&it(e,t)}}}),$(e,t),!o):!1}var at=`sm-last-backup`,ot=14;function st(e,t,n){let r=e.querySelector(`#home-notice`);if(!r)return;if(n){r.hidden=!1,r.innerHTML=`<span>⚠️ Alcuni dati non si sono caricati: controlla la connessione.</span>
      <button type="button" class="ghost" id="home-retry">Riprova</button>`,r.querySelector(`#home-retry`).addEventListener(`click`,()=>Z(e,t));return}let i=localStorage.getItem(at),a=i?Math.floor((Date.now()-new Date(i).getTime())/864e5):null;a!==null&&a<ot?(r.hidden=!0,r.innerHTML=``):(r.hidden=!1,r.innerHTML=`<span>💾 ${a===null?`Da questo dispositivo non hai ancora fatto un backup.`:`L’ultimo backup è di ${a} giorni fa.`}</span>
    <a href="#impostazioni" class="home-notice-link">Fai un backup</a>`)}function ct(e,t){let n=t.events.filter(t=>t.start_date<=e&&t.end_date>=e),r=n.filter(e=>e.kind===`holiday`),i=n.filter(e=>e.kind!==`holiday`),o=[];for(let n of t.exams)for(let t of n.exam_appointments||[])t.exam_date===e&&o.push({examId:n.id,examTitle:n.title,color:n.subjects?.color||`#ff5a5f`,label:t.label,time:t.exam_time,location:t.location,outcome:t.outcome});return{periods:n,holidays:r,events:i,exams:o,plannedSessions:t.sessions.filter(t=>t.status===`planned`&&t.planned_date===e),completedSessions:t.sessions.filter(t=>t.status===`completed`&&a(t.ended_at||t.started_at||t.created_at)===e),reviews:t.reviews.filter(t=>t.due_date===e),tasks:t.tasks.filter(t=>t.due_date===e),annotations:t.annotations.filter(t=>t.note_date===e),lessons:t.schedule.blocksOn(e),dailyActivities:t.dailyActivities.filter(n=>m(n,e)||I(t.dailyLogMap,n.id,e))}}function lt(e,t){let n=e.querySelector(`#year`),r=e.querySelector(`#semester-wrap`);n&&r&&(t.year?(n.textContent=`Anno accademico ${t.year.label}`,t.semesters.length>1?(r.innerHTML=`
      <select id="home-sem-select" aria-label="Filtra semestre">
        <option value="all" ${t.selectedSemesterId===`all`?`selected`:``}>Tutti i semestri</option>
        ${t.semesters.map(e=>`<option value="${e.id}" ${e.id===t.selectedSemesterId?`selected`:``}>${c(e.name)}</option>`).join(``)}
      </select>
    `,r.querySelector(`#home-sem-select`).addEventListener(`change`,n=>{t.selectedSemesterId=n.target.value,ut(e,t)})):r.innerHTML=t.semesters.length===1?`<span class="muted">${c(t.semesters[0].name)}</span>`:``):(r.innerHTML=``,n.innerHTML=`<button type="button" class="ghost" id="create-year">Crea anno accademico 2026/2027</button>`,n.querySelector(`#create-year`).addEventListener(`click`,async()=>{try{await P(`2026/2027`,!0)}catch(e){n.textContent=`Errore: `+e.message;return}Z(e,t)})))}function ut(e,t){let n=e.querySelector(`#home-stats`);if(!n)return;let r=t.selectedSemesterId===`all`?t.subjects:t.subjects.filter(e=>e.semester_id===t.selectedSemesterId),i=new Set(r.map(e=>e.id));ue(`home`,{subjects:r,items:t.items,exams:t.exams});let a=t.sessions.filter(e=>e.status===`completed`&&(t.selectedSemesterId===`all`||!e.subject_id||i.has(e.subject_id))),o=a.reduce((e,t)=>e+(t.duration_minutes||0),0),s=r.map(e=>ce(le(t.items.filter(t=>t.subject_id===e.id)))).filter(e=>e!=null),c=s.length?Math.round(s.reduce((e,t)=>e+t,0)/s.length):0,l=t.tasks.filter(e=>t.selectedSemesterId===`all`||!e.subject_id||i.has(e.subject_id)),u=l.filter(e=>e.is_done).length,d=Y(),f=t.reviews.filter(e=>e.status===`pending`&&e.due_date===d&&(t.selectedSemesterId===`all`||!e.program_items?.subject_id||i.has(e.program_items.subject_id))).length;n.innerHTML=`
    <span><strong>${L(o)}</strong> studiate</span>
    <span><strong>${c}%</strong> programma</span>
    <span><strong>${u}/${l.length}</strong> cose da fare</span>
    <span><strong>${f}</strong> ${f===1?`argomento`:`argomenti`} da ripassare</span>
    <span><strong>${a.filter(e=>!e.from_plan).length}</strong> sessioni</span>
  `}function dt(e,t){let n=e.querySelector(`#home-daily`);if(!n)return;let r=Y(),i=t.dailyActivities.filter(e=>m(e,r)),a=i.filter(e=>I(t.dailyLogMap,e.id,r)).length,o=i.length?Math.round(a/i.length*100):0;n.innerHTML=`
    <div class="home-ov-head">
      <h3>Attività giornaliere</h3>
      <div class="bento-daily-meta">
        <span class="badge">${a}/${i.length}</span>
        <a class="home-ov-link" href="#attivita-giornaliere">Gestisci ›</a>
      </div>
    </div>
    <div class="bento-progress-track">
      <div class="bento-progress-fill" style="width:${o}%"></div>
    </div>
    ${i.length?`<ul class="bento-daily-list">
            ${i.map(e=>{let n=I(t.dailyLogMap,e.id,r);return`
                  <li class="bento-daily-item${n?` done`:``}">
                    <label>
                      <input type="checkbox" data-home-daily="${e.id}" ${n?`checked`:``} />
                      <span class="dot" style="background:${c(e.color||`#7fd6a0`)}"></span>
                      <span class="bento-daily-title">${c(e.title)}</span>
                    </label>
                  </li>
                `}).join(``)}
          </ul>`:`<p class="muted home-ov-empty">Nessuna attività programmata per oggi.</p>`}
  `,n.querySelectorAll(`[data-home-daily]`).forEach(n=>n.addEventListener(`change`,async()=>{try{await D(n.dataset.homeDaily,r,n.checked),await Z(e,t)}catch(e){B(`Errore: `+e.message)}}))}function ft(e,t){let n=e.querySelector(`#home-upcoming`);if(!n)return;let r=Y(),i=new Date(r+`T12:00:00`),a=[];for(let e of t.exams)if(e.status!==`passed`){for(let t of e.exam_appointments||[])if(t.outcome===`scheduled`&&t.exam_date>=r){let n=Math.round((new Date(t.exam_date+`T12:00:00`)-i)/864e5);a.push({title:e.title,label:t.label,date:t.exam_date,days:n,color:e.subjects?.color||`#ff5a5f`})}}a.sort((e,t)=>e.date.localeCompare(t.date));let o=t.sessions.filter(e=>e.status===`planned`&&(!e.planned_date||e.planned_date>=r)).sort((e,t)=>(e.planned_date||`9`).localeCompare(t.planned_date||`9`)).slice(0,3),s=t.tasks.filter(e=>!e.is_done).sort((e,t)=>(e.due_date||`9`).localeCompare(t.due_date||`9`)).slice(0,3);n.innerHTML=`
    <div class="home-ov-grid">
      <div class="home-ov-col">
        <div class="home-ov-head">
          <h3>Prossimi esami</h3>
          <a href="#esami" class="home-ov-link">Apri ›</a>
        </div>
        ${a.length?`<div class="home-ov-list">
                ${a.slice(0,3).map(e=>`
                  <div class="home-ov-item">
                    <span class="dot" style="background:${c(e.color)}"></span>
                    <div class="home-ov-main">
                      <strong>${c(e.title)}</strong>
                      <small class="muted">${c(e.label)} · ${X(e.date)}</small>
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
                    <span class="dot" style="background:${c(e.subjects?.color||`#4f8cff`)}"></span>
                    <div class="home-ov-main">
                      <strong>${c(e.subjects?.name||`Sessione`)}</strong>
                      ${e.notes?`<small class="muted">${c(e.notes)}</small>`:``}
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
                    <span class="dot" style="background:${c(e.subjects?.color||`#ffa545`)}"></span>
                    <div class="home-ov-main">
                      <strong>${c(e.title)}</strong>
                      ${e.subjects?`<small class="muted">${c(e.subjects.name)}</small>`:``}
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
                  <div class="home-ann-item" style="--c:${c(e.subjects?.color||`#ffd23f`)}">
                    <div class="home-ann-meta">
                      <span class="dot" style="background:${c(e.subjects?.color||`#ffd23f`)}"></span>
                      <strong>${c(e.subjects?.name||`Generale`)}</strong>
                      ${e.program_items?.title?`<span class="badge">${c(e.program_items.title)}</span>`:``}
                      <span class="muted">${X(e.note_date)}</span>
                      <span class="set-spacer"></span>
                      <button type="button" class="ghost day-mini-btn" data-home-resolve="${e.id}">Risolvi</button>
                      <button type="button" class="ghost day-mini-btn" data-home-edit-ann="${e.id}" aria-label="Modifica">✎</button>
                    </div>
                    ${t.editingAnn?.location===`home`&&t.editingAnn?.id===e.id?z(t.editingAnn,t.subjects,t.items,`home-ann-edit-form`):`<p class="home-ann-text">${c(R(e.content))}</p>`}
                  </div>`).join(``)}
              </div>`:`<p class="muted home-ov-empty">Nessun punto aperto da approfondire.</p>`}
      </div>

      <div class="home-ann-col">
        <h4>Ultime annotazioni</h4>
        ${i.length?`<div class="home-ann-list">
                ${i.map(e=>`
                  <div class="home-ann-item${e.is_resolved?` resolved`:``}" style="--c:${c(e.subjects?.color||`#4f8cff`)}">
                    <div class="home-ann-meta">
                      <span class="dot" style="background:${c(e.subjects?.color||`#4f8cff`)}"></span>
                      <strong>${c(e.subjects?.name||`Generale`)}</strong>
                      <span class="badge">${c(me[e.kind]||`Nota`)}</span>
                      ${e.program_items?.title?`<span class="badge">${c(e.program_items.title)}</span>`:``}
                      <span class="muted">${X(e.note_date)}</span>
                      <span class="set-spacer"></span>
                      <button type="button" class="ghost day-mini-btn" data-home-edit-ann="${e.id}" aria-label="Modifica">✎</button>
                    </div>
                    ${t.editingAnn?.location===`home`&&t.editingAnn?.id===e.id?z(t.editingAnn,t.subjects,t.items,`home-ann-edit-form`):`<p class="home-ann-text">${c(R(e.content))}</p>`}
                  </div>`).join(``)}
              </div>`:`<p class="muted home-ov-empty">Ancora nessuna annotazione salvata.</p>`}
      </div>
    </div>
  `,n.querySelectorAll(`.home-ann-text`).forEach(e=>{if(e.scrollHeight<=e.clientHeight+1)return;let t=document.createElement(`button`);t.type=`button`,t.className=`home-ann-more`,t.textContent=`Mostra tutto`,t.addEventListener(`click`,()=>{t.textContent=e.classList.toggle(`expanded`)?`Mostra meno`:`Mostra tutto`}),e.after(t)}),n.querySelectorAll(`[data-home-resolve]`).forEach(n=>n.addEventListener(`click`,async()=>{try{await d(n.dataset.homeResolve,{is_resolved:!0}),await Z(e,t)}catch(e){B(`Errore: `+e.message)}})),n.querySelectorAll(`[data-home-edit-ann]`).forEach(r=>r.addEventListener(`click`,()=>{let i=t.annotations.find(e=>e.id===r.dataset.homeEditAnn);i&&(t.editingAnn=t.editingAnn?.location===`home`&&t.editingAnn?.id===i.id?null:fe(i,{location:`home`}),Q(e,t),n.querySelector(`#home-ann-edit-form textarea`)?.focus())})),t.editingAnn?.location===`home`&&pe(n.querySelector(`#home-ann-edit-form`),t.editingAnn,{onSubjectChange:()=>Q(e,t),onCancel:()=>{t.editingAnn=null,Q(e,t)},onSave:async(n,r)=>{try{await d(n,r),t.editingAnn=null,await Z(e,t)}catch(e){B(`Errore: `+e.message)}}})}function $(e,n){let r=e.querySelector(`#day-detail`);if(!r)return;let i=n.selectedDate,a=Y(),o=ct(i,n),s=o.annotations,l=[...i===a?n.tasks.filter(e=>!e.is_done&&e.due_date&&e.due_date<a).sort((e,t)=>e.due_date.localeCompare(t.due_date)):[],...o.tasks],f=![o.exams,o.periods,o.lessons,o.plannedSessions,l,o.reviews,o.completedSessions,i===a?[]:o.dailyActivities].some(e=>e.length),p=n.dayNoteSubjectId?n.items.filter(e=>e.subject_id===n.dayNoteSubjectId):[];r.innerHTML=`
    <div class="day-head">
      <div class="day-head-info">
        <h3>${i===a?`Oggi · `:``}${c(tt(i))}</h3>
        ${o.periods.length?`<div class="day-period-badges">
                ${o.periods.map(e=>`<span class="badge" style="border-color:${c(e.color)}; color:${c(e.color)}">${c(e.title)}</span>`).join(``)}
              </div>`:``}
      </div>
    </div>

    <div class="day-sections">
      ${f?`<p class="muted day-empty">Niente in programma per questa giornata.</p>`:``}
      ${o.exams.length||o.periods.length?`<div class="day-block">
        <h4>Impegni ed esami</h4>
        <ul class="day-list">
                ${o.exams.map(e=>`
                  <li class="day-exam-item" style="--c:${c(e.color)}">
                    <strong>Esame: ${c(e.examTitle)}</strong> (${c(e.label)}${e.time?` · ${e.time.slice(0,5)}`:``}${e.location?` · ${c(e.location)}`:``})
                    <a href="#esami">Apri</a>
                  </li>
                `).join(``)}
                ${o.periods.map(e=>`
                  <li>
                    <span class="dot day-inline-dot" style="background:${c(e.color)}"></span>
                    <strong>${c(e.title)}</strong>
                    <span class="muted">(${X(e.start_date)}${e.end_date===e.start_date?``:` → ${X(e.end_date)}`})</span>
                    ${e.noteText?`<span class="muted">· ${c(e.noteText)}</span>`:``}
                  </li>
                `).join(``)}
              </ul>
      </div>`:``}
      ${o.lessons.length?`<div class="day-block">
        <h4>Orario</h4>
        <div class="day-timetable">
          ${o.lessons.map(e=>`
            <span class="day-tt-pill" style="border-left:4px solid ${c(e.color)}">
              <strong>${nt(e.start_minutes)}–${nt(e.end_minutes)}</strong> ${c(e.title)}
            </span>
          `).join(``)}
        </div>
      </div>`:``}
      ${o.plannedSessions.length?`<div class="day-block">
        <h4>Sessioni programmate</h4>
        <ul class="day-list">
                ${o.plannedSessions.map(e=>`
                  <li>
                    <strong>${c(e.subjects?.name||`Sessione di studio`)}</strong>
                    ${e.planned_start?`· ${e.planned_start.slice(0,5)}`:``}
                    ${e.notes?`<span class="muted">· ${c(e.notes)}</span>`:``}
                    <a href="#sessioni">Vai a Sessioni</a>
                  </li>
                `).join(``)}
              </ul>
      </div>`:``}
      ${l.length?`<div class="day-block">
        <h4>Attività da completare</h4>
        <ul class="day-list">
                ${l.map(e=>`
                  <li class="day-check-item${e.is_done?` done`:``}">
                    <label>
                      <input type="checkbox" data-day-task="${e.id}" ${e.is_done?`checked`:``} />
                      <span>${c(e.title)}</span>
                      ${e.subjects?`<small class="muted">(${c(e.subjects.name)})</small>`:``}
                      ${!e.is_done&&e.due_date<a?`<small class="badge badge-late">Scaduta · ${X(e.due_date)}</small>`:``}
                    </label>
                  </li>
                `).join(``)}
              </ul>
      </div>`:``}
      ${o.reviews.length?`<div class="day-block">
        <h4>Ripassi previsti</h4>
        <ul class="day-list">
                ${o.reviews.map(e=>`
                      <li>
                        <strong>${c(e.program_items?.title||`Argomento`)}</strong>
                        ${e.program_items?.subjects?`<span class="muted">· ${c(e.program_items.subjects.name)}</span>`:``}
                        <span class="badge">${e.status===`completed`?`Svolto`:`Previsto`}</span>
                        <a href="#ripassi">Apri</a>
                      </li>
                    `).join(``)}
              </ul>
      </div>`:``}
      ${o.completedSessions.length?`<div class="day-block">
        <h4>Studio svolto</h4>
        <ul class="day-list">
                ${o.completedSessions.map(e=>`
                  <li>
                    <strong>${c(e.subjects?.name||`Sessione libera`)}</strong> · ${e.duration_minutes} min
                    ${e.comprehension_rating?`· ${e.comprehension_rating}/5`:``}
                    ${e.notes?`<div class="muted">${c(e.notes)}</div>`:``}
                  </li>
                `).join(``)}
              </ul>
      </div>`:``}
      ${i!==a&&o.dailyActivities.length?`<div class="day-block">
        <div class="day-ann-head">
          <h4>Attività giornaliere (${o.dailyActivities.filter(e=>I(n.dailyLogMap,e.id,i)).length}/${o.dailyActivities.length})</h4>
          <a href="#attivita-giornaliere" class="home-ov-link">Gestisci ›</a>
        </div>
        <ul class="day-list">
                ${o.dailyActivities.map(e=>{let t=I(n.dailyLogMap,e.id,i);return`
                      <li class="day-check-item${t?` done`:``}">
                        <label>
                          <input type="checkbox" data-day-daily-act="${e.id}" ${t?`checked`:``} />
                          <span class="dot" style="background:${c(e.color||`#7fd6a0`)}"></span>
                          <span>${c(e.title)}</span>
                        </label>
                      </li>
                    `}).join(``)}
              </ul>
      </div>`:``}
      <div class="day-block day-block-wide day-ann-block">
        <div class="day-ann-head">
          <h4>Annotazioni e cose da approfondire (${s.length})</h4>
          <a href="#annotazioni" class="home-ov-link">Archivio completo ›</a>
        </div>
        ${s.length?`<div class="day-ann-list">
                ${s.map(e=>`
                  <div class="day-ann-item${e.is_resolved?` resolved`:``}" style="--c:${c(e.subjects?.color||`#4f8cff`)}">
                    <div class="day-ann-meta">
                      <span class="dot" style="background:${c(e.subjects?.color||`#4f8cff`)}"></span>
                      <strong>${c(e.subjects?.name||`Generale`)}</strong>
                      <span class="badge">${c(me[e.kind]||`Nota`)}</span>
                      ${e.program_items?.title?`<span class="badge">${c(e.program_items.title)}</span>`:``}
                      <span class="set-spacer"></span>
                      ${e.kind===`deepen`?`<button type="button" class="ghost day-mini-btn" data-day-resolve="${e.id}" data-resolved="${e.is_resolved?`1`:`0`}">${e.is_resolved?`Risolto ✓`:`Risolvi`}</button>`:``}
                      <button type="button" class="ghost day-mini-btn" data-day-edit-ann="${e.id}" aria-label="Modifica">✎</button>
                      <button type="button" class="ghost day-mini-btn" data-day-del-ann="${e.id}" aria-label="Elimina">✕</button>
                    </div>
                    ${n.editingAnn?.location===`day`&&n.editingAnn?.id===e.id?z(n.editingAnn,n.subjects,n.items,`day-ann-edit-form`):`<p class="day-ann-text">${c(R(e.content))}</p>`}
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
              ${n.subjects.map(e=>`<option value="${e.id}" ${e.id===n.dayNoteSubjectId?`selected`:``}>${c(e.name)}</option>`).join(``)}
            </select>
            <select name="program_item_id" aria-label="Argomento">
              <option value="">Argomento (facoltativo)</option>
              ${p.map(e=>`<option value="${e.id}">${c(e.title)}</option>`).join(``)}
            </select>
          </div>
          <textarea name="content" rows="2" aria-label="Testo dell'annotazione" placeholder="Scrivi un'annotazione della lezione, un dubbio da approfondire o una nota..." required></textarea>
          <div class="row">
            <button type="submit">Salva annotazione</button>
          </div>
        </form>
      </div>
    </div>
  `,r.querySelectorAll(`[data-day-daily-act]`).forEach(t=>t.addEventListener(`change`,async()=>{try{await D(t.dataset.dayDailyAct,i,t.checked),await Z(e,n)}catch(e){B(`Errore: `+e.message)}})),r.querySelectorAll(`[data-day-task]`).forEach(t=>t.addEventListener(`change`,async()=>{let r=t.dataset.dayTask,i=t.checked,a=n.tasks.find(e=>e.id===r);try{await u(r,{is_done:i});for(let e of a?.task_subitems||[])e.is_done!==i&&await j(e.id,{is_done:i});await Z(e,n)}catch(e){B(`Errore: `+e.message)}})),r.querySelectorAll(`[data-day-resolve]`).forEach(t=>t.addEventListener(`click`,async()=>{try{await d(t.dataset.dayResolve,{is_resolved:t.dataset.resolved!==`1`}),await Z(e,n)}catch(e){B(`Errore: `+e.message)}})),r.querySelectorAll(`[data-day-edit-ann]`).forEach(t=>t.addEventListener(`click`,()=>{let i=n.annotations.find(e=>e.id===t.dataset.dayEditAnn);i&&(n.editingAnn=n.editingAnn?.location===`day`&&n.editingAnn?.id===i.id?null:fe(i,{location:`day`}),$(e,n),r.querySelector(`#day-ann-edit-form textarea`)?.focus())})),n.editingAnn?.location===`day`&&pe(r.querySelector(`#day-ann-edit-form`),n.editingAnn,{onSubjectChange:()=>$(e,n),onCancel:()=>{n.editingAnn=null,$(e,n)},onSave:async(t,r)=>{try{await d(t,r),n.editingAnn=null,await Z(e,n)}catch(e){B(`Errore: `+e.message)}}}),r.querySelectorAll(`[data-day-del-ann]`).forEach(r=>r.addEventListener(`click`,async()=>{if(await he(`Eliminare questa annotazione?`))try{await t(r.dataset.dayDelAnn),n.editingAnn?.id===r.dataset.dayDelAnn&&(n.editingAnn=null),await Z(e,n)}catch(e){B(`Errore: `+e.message)}})),r.querySelector(`#day-note-subj`).addEventListener(`change`,t=>{n.dayNoteSubjectId=t.target.value;let i=r.querySelector(`#day-note-form`),a=i.elements.kind.value,o=i.elements.content.value;$(e,n);let s=r.querySelector(`#day-note-form`);s&&(s.elements.kind.value=a,s.elements.content.value=o)}),r.querySelector(`#day-note-form`).addEventListener(`submit`,async t=>{t.preventDefault();let r=t.target;try{await te({note_date:i,kind:r.kind.value,subject_id:r.subject_id.value||null,program_item_id:r.program_item_id.value||null,content:r.content.value.trim()}),await Z(e,n)}catch(e){B(`Errore: `+e.message)}})}export{rt as renderHome};