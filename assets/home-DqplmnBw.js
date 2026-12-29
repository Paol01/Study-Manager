import{A as e,Ct as t,Dt as n,Et as r,Hn as i,J as a,Jn as o,Kn as s,Kt as c,Mt as l,Nt as u,Qn as d,Rn as f,Tt as p,Un as m,X as h,Xn as ee,Yn as g,Z as _,Zn as v,ar as y,at as te,bt as b,cr as x,ct as ne,d as S,dt as re,f as C,gt as w,it as T,j as E,jt as D,lt as O,nt as k,qn as A,qt as j,rt as M,st as N,u as P,ut as ie,vt as F,xn as ae,xt as oe}from"./index-BTOgwDG8.js";import{t as se}from"./timetable-BG_cD_XA.js";import{c as ce,r as le}from"./calculations-DVm9LM0d.js";import{n as ue}from"./scene-CnOH7x2a.js";import{l as de,t as I}from"./format-puiS_jlO.js";import{a as fe,i as pe,n as me,r as he,t as ge}from"./annotations-aDkBBO2a.js";import{n as L,t as _e}from"./confirm-DxPpLno5.js";import{C as ve,L as ye,a as be,b as R,v as z,x as xe,y as Se,z as Ce}from"./program-links-2egT4fRp.js";import{C as we,S as Te,c as Ee,i as De}from"./state-BNSRGu2h.js";var B=[{key:`holiday`,label:`Vacanza`,color:`#c5c9d3`,style:`fill`,hint:`Niente lezioni: il Piano sposta lo studio negli altri giorni.`},{key:`session`,label:`Sessione`,color:`#5fd0d0`,style:`outline`,hint:`Periodo di esami: le lezioni restano in calendario.`},{key:`event`,label:`Impegno`,color:`#b69cff`,style:`outline`,hint:`Viaggi, visite e simili: le lezioni restano in calendario.`}],Oe=[{key:`outline`,label:`Contorno`},{key:`fill`,label:`Sfondo`},{key:`both`,label:`Contorno e sfondo`},{key:`bar`,label:`Striscia`}],ke=[`#c5c9d3`,`#6fcf97`,`#5fd0d0`,`#b69cff`,`#4f8cff`,`#e0a0dc`,`#ff7b7b`,`#ffa545`,`#ffd23f`],Ae=60;function V(e){return B.find(t=>t.key===e)||B[2]}function H(e,t){let[n,r,i]=e.split(`-`).map(Number),a=new Date(n,r-1,i+t,12,0,0);return v(a.getFullYear(),a.getMonth(),a.getDate())}function U(e,t){return Math.round((new Date(t+`T12:00:00`)-new Date(e+`T12:00:00`))/864e5)+1}function je(e){let t=(e.notes||``).match(/^(?:\[color:(#[0-9a-f]{6})\]\s*)?(?:\[type:(session|event)\]\s*)?(?:\[style:(outline|fill|both|bar)\]\s*)?(.*)$/is),n=e.kind===`holiday`?`holiday`:t[2]?.toLowerCase()||(/^sessione/i.test(e.title||``)?`session`:`event`);return{...e,type:n,color:t[1]?.toLowerCase()||V(n).color,style:t[3]?.toLowerCase()||V(n).style,noteText:t[4].trim()}}function Me({type:e,color:t,style:n,noteText:r}){return[`[color:${t}]`,e===`holiday`?``:`[type:${e}]`,`[style:${n}]`,r].filter(Boolean).join(` `)}function Ne(e,t){return e.type===t.type&&e.color===t.color&&e.style===t.style&&e.title.trim().toLowerCase()===t.title.trim().toLowerCase()}function W(e,t){let n=V(e),r=t.filter(e=>e.type===n.key&&e.title.toLowerCase()===n.label.toLowerCase()).sort((e,t)=>t.created_at.localeCompare(e.created_at))[0];return{color:(r||n).color,style:(r||n).style}}function Pe(e,t){return t.filter(t=>t.id!==e.id&&t.type===e.type&&t.title.toLowerCase()===e.title.toLowerCase())}async function Fe(e){let t=(await N()).map(je),{start:n,end:r,noteText:i}=e,a=[],o=()=>t.find(t=>t.id!==e.id&&!a.includes(t)&&Ne(e,t)&&n<=H(t.end_date,1)&&r>=H(t.start_date,-1));for(let e=o();e;e=o())a.push(e),e.start_date<n&&(n=e.start_date),e.end_date>r&&(r=e.end_date),i||=e.noteText;let s={title:e.title,kind:e.type===`holiday`?`holiday`:`event`,start_date:n,end_date:r,notes:Me({...e,noteText:i})},c=e.id||a.shift()?.id;c?await u(c,s):await C(s);for(let e of a)await E(e.id)}function Ie(e,t,n){let r=[e];if(!n||U(e,t)>6)return r;for(let t=H(e,7);t<=n&&r.length<Ae;t=H(t,7))r.push(t);return r}async function Le(e,t=[]){let n=U(e.start,e.end)-1,r={...e,title:e.title.trim()||V(e.type).label,noteText:e.noteText.trim()};for(let e of t)await u(e.id,{notes:Me({...e,color:r.color,style:r.style})});let i=e.id?[e.start]:Ie(e.start,e.end,e.repeatUntil);for(let e of i)await Fe({...r,start:e,end:H(e,n)})}function Re({title:e,kind:t,start_date:n,end_date:r,subject_id:i,notes:a}){return{title:e,kind:t,start_date:n,end_date:r,subject_id:i,notes:a}}async function G(e){return await E(e.id),()=>C(Re(e))}async function ze(e,t){let{id:n,start_date:r,end_date:i}=e;if(r===i)return G(e);let a=()=>u(n,{start_date:r,end_date:i});if(t===r)return await u(n,{start_date:H(t,1)}),a;if(t===i)return await u(n,{end_date:H(t,-1)}),a;let o=await C({...Re(e),start_date:H(t,1)});return await u(n,{end_date:H(t,-1)}),async()=>{await a(),await E(o.id)}}var Be=`draft`,Ve=3,He=3,Ue=10,We=e=>e.style===`outline`||e.style===`both`,Ge=e=>e.style===`fill`||e.style===`both`,K={session:{label:`Sessioni di studio`,color:`#4f8cff`},review:{label:`Ripassi`,color:`#e0a0dc`},task:{label:`Scadenze`,color:`#ffa545`},lesson:{label:`Orario`,color:`#7fd6a0`},note:{label:`Annotazioni`,color:`#ffd23f`}};function q(e){let[,t,n]=e.split(`-`).map(Number);return`${n} ${o[t-1].slice(0,3).toLowerCase()}`}function J(e,t){let n=U(e,t);return n===1?q(e):`${q(e)} → ${q(t)} · ${n} giorni`}function Ke(e,t){return e<=t?{start:e,end:t}:{start:t,end:e}}function qe(e){let t=[...e].sort((e,t)=>U(t.start_date,t.end_date)-U(e.start_date,e.end_date)),n=new Map;for(let e of t){let t=[...n].filter(([t])=>t.start_date<=e.end_date&&t.end_date>=e.start_date).map(([,e])=>e),r=0;for(;t.includes(r);)r++;n.set(e,r)}return n}function Je(e,t){let n=[],r=new Map;e.forEach((e,i)=>{for(let a of e?.periods||[]){let o=e?.iso===a.start_date||e?.iso===t;if(a.style!==`bar`&&!r.has(a.id)&&!o)continue;if(r.has(a.id)){r.get(a.id).to=i;continue}let s={id:a.id,title:a.title,color:a.color,name:a.style!==`bar`,from:i,to:i,start:a.start_date,end:a.end_date};r.set(a.id,s),n.push(s)}}),n.sort((e,t)=>t.to-t.from-(e.to-e.from)||e.from-t.from),e.forEach((e,t)=>{for(let r of e?.meta.exams||[])n.push({exam:!0,title:r.examTitle,color:`#ff5a5f`,from:t,to:t,start:e.iso,end:e.iso})});let i=[];for(let e of n){let t=i.findIndex(t=>t.every(t=>e.to<t.from||e.from>t.to));t<0&&(t=i.push([])-1),i[t].push(e),e.lane=t}return{bars:n,lanes:i.length}}function Ye(e,{initialDate:t,getDayMeta:n,getPeriods:r,onSelect:i,onChange:a}){let s=new Date,c=v(s.getFullYear(),s.getMonth(),s.getDate()),l=t||c,[u,f]=l.split(`-`).map(Number);f--;let p=null,m=null,h=null,g=null,_=!1;e.innerHTML=`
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
  `;let y=e.querySelector(`.cal-weeks`),te=e.querySelector(`.cal-outlines`),b=e.querySelector(`.cal-editor`),x=e.querySelector(`.cal-day-periods`);function ne(e){let t=[];return e.plannedSessions.length&&t.push(K.session),e.reviews.length&&t.push(K.review),e.tasks.length&&t.push(K.task),e.lessons.length&&t.push(K.lesson),e.annotations.length&&t.push(K.note),t.map(e=>`<i style="background:${e.color}" title="${d(e.label)}"></i>`).join(``)}function S(e){if(!e)return`<div class="cal-cell empty"></div>`;let t=[`cal-cell`];e.iso===c&&t.push(`today`),e.iso===l&&t.push(`selected`);let n=e.periods.filter(Ge).sort((e,t)=>U(e.start_date,e.end_date)-U(t.start_date,t.end_date))[0];return n&&t.push(`filled`),`
      <button type="button" class="${t.join(` `)}" data-date="${e.iso}"${n?` style="--c:${d(n.color)}"`:``}>
        <span class="cal-num">${Number(e.iso.slice(8))}</span>
        <span class="cal-dots">${ne(e.meta)}</span>
      </button>`}function re(e,t){let n=[`cal-bar`];e.start===t[e.from].iso&&n.push(`starts`),e.end===t[e.to].iso&&n.push(`ends`),e.exam&&n.push(`exam`),e.name&&n.push(`name`);let r=`--c:${d(e.color)}; grid-column:${e.from+1} / ${e.to+2}; grid-row:${e.lane+1}`;return e.exam?`<span class="${n.join(` `)}" style="${r}">${d(e.title)}</span>`:`<button type="button" class="${n.join(` `)}" style="${r}" data-bar="${d(e.id)}" title="${d(e.title)} (${d(J(e.start,e.end))})">${d(e.title)}</button>`}function C(){let e=r();if(!p)return e;let t={...p,id:Be,title:p.title.trim()||V(p.type).label,start_date:p.start,end_date:p.end};return[...e.filter(e=>e.id!==p.id),t]}function w(){e.querySelector(`.cal-title`).textContent=`${o[f]} ${u}`,e.querySelector(`[data-today]`).hidden=u===s.getFullYear()&&f===s.getMonth();let t=C(),r=v(u,f,1),i=ee(u,f).map(e=>{if(e===null)return null;let r=v(u,f,e);return{iso:r,meta:n(r),periods:t.filter(e=>e.start_date<=r&&e.end_date>=r)}}),a=``;for(let e=0;e<i.length;e+=7){let t=i.slice(e,e+7),{bars:n,lanes:o}=Je(t,r);a+=`
        <div class="cal-week" style="--lanes:${Math.max(o,2)}">
          ${t.map(S).join(``)}
          <div class="cal-bars">${n.map(e=>re(e,t)).join(``)}</div>
        </div>`}y.innerHTML=a,O(),D(),T()}function T(){let e=p?[]:r().filter(e=>e.start_date<=l&&e.end_date>=l);x.innerHTML=`
      ${e.map(e=>`
        <div class="cal-day-period" style="--c:${d(e.color)}">
          <span><strong>${d(e.title)}</strong> ${d(J(e.start_date,e.end_date))}</span>
          ${e.start_date===e.end_date?``:`<button type="button" class="ghost" data-remove-day="${d(e.id)}">Togli solo il ${d(q(l))}</button>`}
          <button type="button" class="ghost" data-remove="${d(e.id)}">Togli${e.start_date===e.end_date?``:` tutto`}</button>
          <button type="button" class="ghost" data-edit="${d(e.id)}">Modifica</button>
        </div>`).join(``)}
      ${g?`<div class="cal-undo" role="status">${d(g.text)} <button type="button" class="ghost" data-undo>Annulla</button></div>`:``}
    `}async function E(e,t){x.querySelectorAll(`button`).forEach(e=>e.disabled=!0),g=null;try{g={text:e,run:await a(t)}}catch(e){L(`Errore: `+e.message)}T()}function D(){let e=y.getBoundingClientRect();if(!e.width)return;let t=[...y.querySelectorAll(`.cal-week`)].map(e=>[...e.querySelectorAll(`[data-date]`)].map(e=>({iso:e.dataset.date,rect:e.getBoundingClientRect()}))),n=t[0][0].iso,r=t.at(-1).at(-1).iso,i=C().filter(e=>We(e)&&e.start_date<=r&&e.end_date>=n),a=``;for(let[n,r]of qe(i)){let i=Ve-r*He;for(let r of t){let t=r.filter(e=>e.iso>=n.start_date&&e.iso<=n.end_date);if(!t.length)continue;let[o,s]=[t[0].rect,t.at(-1).rect],c=Math.round(o.left-e.left)-i,l=Math.round(o.top-e.top)-i,u=Math.round(s.right-e.left)+i-c,f=Math.round(o.bottom-e.top)+i-l;a+=`<rect x="${c}" y="${l}" width="${u}" height="${f}" rx="${Ue+i}" stroke="${d(n.color)}"${n.id===Be?` class="draft"`:``} />`}}te.innerHTML=a}function O(){let e=h?.moved?Ke(h.from,h.to):p;y.style.setProperty(`--range`,p?.color||B[0].color),y.classList.toggle(`picking`,!!p),y.querySelectorAll(`[data-date]`).forEach(t=>{let n=t.dataset.date;t.classList.toggle(`in-range`,!!(e&&n>=e.start&&n<=e.end))})}function k(e,t){Object.assign(p,Ke(e,t));let n=b.querySelector(`form`);n.elements.start.value=p.start,n.elements.end.value=p.end,P(),w()}function A(e){g=null,p={id:null,type:`holiday`,title:``,noteText:``,repeatUntil:``,applyAll:!1,...W(`holiday`,r()),...e},m=null,N(),w()}function j(){p=null,m=null,b.innerHTML=``,w()}function M(e){let t=r().find(t=>t.id===e);t&&A({id:t.id,type:t.type,title:t.title,color:t.color,style:t.style,noteText:t.noteText,start:t.start_date,end:t.end_date})}function N(){let e=r().find(e=>e.id===p.id),t=e?Pe(e,r()).length:0,n=p.id?[]:r().filter(e=>e.end_date>=c);b.innerHTML=`
      <form class="cal-form">
        <div class="cal-form-row">
          <div class="cal-types" role="group" aria-label="Tipo">
            ${B.map(e=>`<button type="button" class="cal-type" data-type="${e.key}" style="--c:${e.color}">${e.label}</button>`).join(``)}
          </div>
          <input type="text" name="title" value="${d(p.title)}" aria-label="Nome" maxlength="80" />
          <button type="button" class="ghost cal-close" data-close aria-label="Chiudi">✕</button>
        </div>
        <div class="cal-form-row">
          <label>Dal <input type="date" name="start" value="${p.start}" required /></label>
          <label>al <input type="date" name="end" value="${p.end}" required /></label>
          ${p.id?``:`<label class="cal-repeat">Ripeti ogni settimana fino al <input type="date" name="repeatUntil" /></label>`}
        </div>
        <div class="cal-form-row">
          <div class="cal-types" role="group" aria-label="Evidenziazione">
            ${Oe.map(e=>`<button type="button" class="cal-type" data-style="${e.key}"><i class="cal-sample ${e.key}"></i>${e.label}</button>`).join(``)}
          </div>
          <div class="cal-colors" role="group" aria-label="Colore">
            ${ke.map(e=>`<button type="button" data-color="${e}" style="--c:${e}" aria-label="Colore ${e}"></button>`).join(``)}
            <input type="color" name="color" aria-label="Altro colore" title="Altro colore" />
          </div>
          ${t?`<label><input type="checkbox" name="applyAll" /> Stesso aspetto per tutti i «${d(e.title)}» (${t+1})</label>`:``}
        </div>
        <div class="cal-form-row">
          <input type="text" name="noteText" value="${d(p.noteText)}" placeholder="Note (facoltative)" aria-label="Note" />
          ${p.id?`<button type="button" class="ghost cal-delete" data-delete>Elimina</button>`:``}
          <button type="submit" class="cal-save"></button>
        </div>
        <p class="cal-form-msg" role="status"></p>
        ${n.length?`<details class="cal-marked">
                <summary>Già segnati da oggi in poi (${n.length})</summary>
                <div>${n.map(e=>`<button type="button" class="cal-marked-item" data-edit="${d(e.id)}" style="--c:${d(e.color)}"><strong>${d(e.title)}</strong> ${d(J(e.start_date,e.end_date))}</button>`).join(``)}</div>
              </details>`:``}
      </form>
    `,P()}function P(){let e=b.querySelector(`form`),t=V(p.type);e.elements.title.placeholder=`Nome (${t.label})`,e.querySelectorAll(`[data-type]`).forEach(e=>e.setAttribute(`aria-pressed`,e.dataset.type===p.type)),e.style.setProperty(`--c`,p.color),e.elements.color.value=p.color,e.querySelectorAll(`[data-style]`).forEach(e=>e.setAttribute(`aria-pressed`,e.dataset.style===p.style)),e.querySelectorAll(`[data-color]`).forEach(e=>e.setAttribute(`aria-pressed`,e.dataset.color===p.color));let n=U(p.start,p.end),r=e.querySelector(`.cal-save`);if(p.id)r.textContent=`Salva`;else{e.querySelector(`.cal-repeat`).hidden=n>6;let t=Ie(p.start,p.end,p.repeatUntil).length;r.textContent=t>1?`Segna ${t} settimane`:n===1?`Segna 1 giorno`:`Segna ${n} giorni`}let i=e.querySelector(`.cal-form-msg`);i.classList.remove(`error`),i.textContent=m?`Dal ${q(m)}: ora clicca l'ultimo giorno.`:`${t.hint} Per scegliere le date trascina sui giorni, oppure clicca il primo e l'ultimo.`}async function ie(e){let t=b.querySelector(`form`),n=t.querySelectorAll(`button`);n.forEach(e=>e.disabled=!0);try{await e(),j()}catch(e){n.forEach(e=>e.disabled=!1);let r=t.querySelector(`.cal-form-msg`);r.classList.add(`error`),r.textContent=`Errore: `+e.message}}function F(e){return document.elementsFromPoint(e.clientX,e.clientY).find(e=>e.matches(`.cal-cell[data-date]`)&&y.contains(e))?.dataset.date||null}return y.addEventListener(`pointerdown`,e=>{if(_=!1,e.button!==0||e.pointerType!==`mouse`)return;let t=F(e);if(!t)return;h={from:t,to:t,moved:!1};let n=e=>{let t=F(e);t&&t!==h.to&&(h.to=t,h.moved=!0,O())},r=e=>{window.removeEventListener(`pointermove`,n),window.removeEventListener(`pointerup`,r),window.removeEventListener(`pointercancel`,r);let{to:i,moved:a}=h;h=null,a&&(_=!0,e.type===`pointercancel`||t===i&&!p?O():p?(m=null,k(t,i)):A(Ke(t,i)))};window.addEventListener(`pointermove`,n),window.addEventListener(`pointerup`,r),window.addEventListener(`pointercancel`,r)}),y.addEventListener(`click`,e=>{let t=_&&e.detail>0;if(_=!1,t)return;let n=e.target.closest(`[data-bar]`);if(n){M(n.dataset.bar);return}let r=e.target.closest(`[data-date]`)?.dataset.date;if(r){if(p){let e=m;m=e?null:r,k(e||r,r)}else l=r,g=null,w(),i(l)}}),x.addEventListener(`click`,async e=>{let t=e.target.closest(`button`);if(!t)return;if(`undo`in t.dataset){let{run:e}=g;g=null,t.disabled=!0;try{await a(e)}catch(e){L(`Errore: `+e.message)}T();return}let{remove:n,removeDay:i,edit:o}=t.dataset;if(o){M(o);return}let s=r().find(e=>e.id===(n||i));if(!s)return;let c=l;n?E(`«${s.title}» rimosso dal calendario.`,()=>G(s)):E(`${q(c)} tolto da «${s.title}».`,()=>ze(s,c))}),e.querySelector(`.cal-head`).addEventListener(`click`,e=>{if(e.target.closest(`[data-new-period]`)){p?j():A({start:l,end:l});return}if(e.target.closest(`[data-today]`)){u=s.getFullYear(),f=s.getMonth(),l=c,w(),i(l);return}let t=e.target.closest(`[data-nav]`);if(!t)return;let n=new Date(u,f+Number(t.dataset.nav),1);u=n.getFullYear(),f=n.getMonth(),w()}),b.addEventListener(`click`,e=>{let t=e.target.closest(`button`);if(t&&p){if(`close`in t.dataset)j();else if(t.dataset.edit){let e=r().find(e=>e.id===t.dataset.edit);if(!e)return;u=Number(e.start_date.slice(0,4)),f=Number(e.start_date.slice(5,7))-1,M(e.id)}else if(t.dataset.type){let e=V(t.dataset.type),n=W(p.type,r());p.color===n.color&&p.style===n.style&&Object.assign(p,W(e.key,r())),p.type=e.key,P(),w()}else if(t.dataset.color)p.color=t.dataset.color,P(),w();else if(t.dataset.style)p.style=t.dataset.style,P(),w();else if(`delete`in t.dataset){let e=r().find(e=>e.id===p.id);if(!e)return;j(),E(`«${e.title}» rimosso dal calendario.`,()=>G(e))}}}),b.addEventListener(`input`,e=>{let{name:t,value:n}=e.target;t===`noteText`&&(p.noteText=n),(t===`title`||t===`color`)&&(p[t]=n,t===`color`&&P(),w())}),b.addEventListener(`change`,e=>{let{name:t,value:n}=e.target;t===`applyAll`?p.applyAll=e.target.checked:t===`repeatUntil`?(p.repeatUntil=n,P()):t===`start`&&n?(m=null,k(n,n>p.end?n:p.end)):t===`end`&&n&&(m=null,k(n<p.start?n:p.start,n))}),b.addEventListener(`submit`,e=>{e.preventDefault();let t={...p},n=r().find(e=>e.id===p.id),i=n&&p.applyAll?Pe(n,r()):[];ie(()=>a(()=>Le(t,i)))}),e.addEventListener(`keydown`,e=>{e.key===`Escape`&&p&&j()}),w(),new ResizeObserver(D).observe(y),{refresh:w}}async function Xe(e,t,n){let r=A();if(ae(t.exams,r).length)try{let[i,a]=await Promise.all([w(),h(r)]);if(!i.length)return;let o=await F([...new Set(i.map(e=>e.subject_id))]),s=await Ee({today:r,notes:i,exams:t.exams,subjects:new Map(t.subjects.map(e=>[e.id,e])),schedule:t.schedule,items:t.items,programNotes:o,planDay:a});e.isConnected&&Ze(e,s,n)}catch(e){console.warn(`Piano di oggi non caricato:`,e.message)}}function Ze(e,t,n){let r=t.planDay?.items||[],i=t.rest.days.find(e=>e.items.length);if(e.hidden=!0,!r.length&&!i)return;let a=(t.planDay?.extras||[]).filter(e=>!e.done),o=R((t.planDay?.extras||[]).filter(e=>e.done)),s=R(r.filter(e=>e.done))+o,c=Math.min(s,Te(t,t.today));e.hidden=!1,e.innerHTML=`
    <div class="home-ov-head">
      <h3>Piano di oggi</h3>
      <div class="bento-daily-meta">
        ${r.length?`<span class="badge">${I(c)} di ${I(R(r)+o-(s-c))}</span>`:``}
        <a class="home-ov-link" href="#piano">Apri ›</a>
      </div>
    </div>
    ${r.length?`<ul class="home-plan-list">${ve(r).flatMap(ye).sort((e,t)=>e[0].start-t[0].start).map(e=>Qe(t,e)).join(``)}</ul>`:`<p class="muted home-ov-empty">${t.schedule.isHoliday(t.today)?`Oggi è vacanza: lo studio passa agli altri giorni.`:`Oggi non c’è niente nel piano.`} ${$e(t,i)}</p>`}
    ${a.length?`<a class="home-plan-extra" href="#piano">In più per arrivare al 100%: ${I(R(a))}, se ti avanza tempo ›</a>`:``}
  `,e.querySelectorAll(`[data-plan-done]`).forEach(r=>r.addEventListener(`change`,async()=>{e.querySelectorAll(`[data-plan-done]`).forEach(e=>e.disabled=!0);try{await we(t,r.dataset.planDone.split(`,`),r.checked),De(t),n(t.planDay)}catch(e){L(`Errore: `+e.message)}e.isConnected&&Ze(e,t,n)}))}function Qe(e,t){let[n]=t,r=e.subjects.get(n.subject_id)||{name:`Materia`,color:`#888`},i=Se(n)?``:` · ${[...new Set(t.map(xe))].join(`, `)}`,a=be(e,t),{start:o,end:s}=Ce(t),c=`${z(o)}–${z(s)}`;return`
    <li class="home-plan-item${n.done?` done`:``}" style="--subj:${d(r.color||`#888`)}">
      <label>
        <input type="checkbox" data-plan-done="${t.map(e=>e.id).join()}" ${n.done?`checked`:``} />
        <span class="home-plan-time">${c}</span>
        <span class="home-plan-main"><strong>${d(a)}</strong><small class="muted">${d(r.name)}${i}</small></span>
      </label>
    </li>`}function $e(e,t){let n=t.day===s(e.today,1)?`Domani`:new Date(t.day+`T12:00:00`).toLocaleDateString(`it-IT`,{weekday:`long`,day:`numeric`,month:`long`});return`${n[0].toUpperCase()}${n.slice(1)}: ${I(R(t.items))} di studio, dalle ${z(t.items[0].start)}.`}var et=[`domenica`,`lunedì`,`martedì`,`mercoledì`,`giovedì`,`venerdì`,`sabato`];function Y(){let e=new Date;return v(e.getFullYear(),e.getMonth(),e.getDate())}function tt(e){let[t,n,r]=e.split(`-`).map(Number);return`${et[new Date(t,n-1,r,12,0,0).getDay()]} ${r} ${o[n-1].toLowerCase()} ${t}`}function X(e){if(!e)return``;let[t,n,r]=e.slice(0,10).split(`-`).map(Number);return!t||!n||!r?e:`${r} ${o[n-1].slice(0,3).toLowerCase()}`}function nt(e){return`${String(Math.floor(e/60)).padStart(2,`0`)}:${String(e%60).padStart(2,`0`)}`}async function rt(e,t){let n=Y();y(x());let[,r,i]=n.split(`-`).map(Number);e.innerHTML=`
    <main class="home">
      <div class="bento-grid">
        <section class="card bento-hero">
          <div class="bento-hero-inner">
            <div class="bento-hero-left">
              <div class="bento-date-badge">${o[r-1].slice(0,3).toUpperCase()} <span>${i}</span></div>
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
  `,e.querySelector(`#user-name`).textContent=t.user.email.split(`@`)[0];let a={session:t,selectedDate:n,selectedSemesterId:`all`,dayNoteSubjectId:``,editingAnn:null,year:null,semesters:[],subjects:[],items:[],exams:[],sessions:[],planDays:[],tasks:[],reviews:[],annotations:[],events:[],schedule:se({blocks:[],plan:[],days:[]}),dailyActivities:[],dailyLogs:[],dailyLogMap:new Map,calCtrl:null};await Z(e,a)&&await it(e,a)}function it(e,t){return t.planQueue=(t.planQueue||Promise.resolve()).then(()=>{let n=e.querySelector(`#home-plan`);return n&&Xe(n,t,n=>{let r=t.sessions.filter(e=>!e.from_plan);t.planDays=[...t.planDays.filter(e=>e.day!==n.day),n],t.sessions=de(r,t.planDays,t.subjects),ut(e,t)})}),t.planQueue}async function Z(e,i){let o=i.session.user.id,s=0,c=(e,t)=>e.catch(()=>(s++,t)),[l,u,d,m,h,ee,g,v,y,x,S,C,w,E,D,A]=await Promise.all([c(_(o),null),c(a(),null),c(M(),[]),c(k(),[]),c(ie(),[]),c(t(),[]),c(re(),[]),c(p(),[]),c(b(),[]),c(te(),[]),c(N(),[]),c(T(),[]),c(n(),[]),c(r(),[]),c(ne(),[]),c(O(),[])]);return e.querySelector(`#calendar`)?(l?.display_name&&(e.querySelector(`#user-name`).textContent=l.display_name),st(e,i,s),i.year=u,i.semesters=u?await oe(u.id).catch(()=>[]):[],i.subjects=d,i.items=m,i.exams=h,i.sessions=de(ee,g,d),i.planDays=g,i.tasks=v,i.reviews=y,i.annotations=x,i.events=S.map(je),i.schedule=se({blocks:C,plan:w,days:E,events:i.events}),i.dailyActivities=D,i.dailyLogs=A,i.dailyLogMap=f(A),i.selectedSemesterId===`all`&&i.semesters.length===1&&(i.selectedSemesterId=i.semesters[0].id),lt(e,i),ut(e,i),dt(e,i),ft(e,i),Q(e,i),i.calCtrl?i.calCtrl.refresh():i.calCtrl=Ye(e.querySelector(`#calendar`),{initialDate:i.selectedDate,getDayMeta:e=>ct(e,i),getPeriods:()=>i.events,onSelect:t=>{i.selectedDate=t,$(e,i)},onChange:async t=>{try{return await t()}finally{await Z(e,i)&&it(e,i)}}}),$(e,i),!s):!1}var at=`sm-last-backup`,ot=14;function st(e,t,n){let r=e.querySelector(`#home-notice`);if(!r)return;if(n){r.hidden=!1,r.innerHTML=`<span>⚠️ Alcuni dati non si sono caricati: controlla la connessione.</span>
      <button type="button" class="ghost" id="home-retry">Riprova</button>`,r.querySelector(`#home-retry`).addEventListener(`click`,()=>Z(e,t));return}let i=localStorage.getItem(at),a=i?Math.floor((Date.now()-new Date(i).getTime())/864e5):null;a!==null&&a<ot?(r.hidden=!0,r.innerHTML=``):(r.hidden=!1,r.innerHTML=`<span>💾 ${a===null?`Da questo dispositivo non hai ancora fatto un backup.`:`L’ultimo backup è di ${a} giorni fa.`}</span>
    <a href="#impostazioni" class="home-notice-link">Fai un backup</a>`)}function ct(e,t){let n=t.events.filter(t=>t.start_date<=e&&t.end_date>=e),r=n.filter(e=>e.kind===`holiday`),a=n.filter(e=>e.kind!==`holiday`),o=[];for(let n of t.exams)for(let t of n.exam_appointments||[])t.exam_date===e&&o.push({examId:n.id,examTitle:n.title,color:n.subjects?.color||`#ff5a5f`,label:t.label,time:t.exam_time,location:t.location,outcome:t.outcome});return{periods:n,holidays:r,events:a,exams:o,plannedSessions:t.sessions.filter(t=>t.status===`planned`&&t.planned_date===e),completedSessions:t.sessions.filter(t=>t.status===`completed`&&g(t.ended_at||t.started_at||t.created_at)===e),reviews:t.reviews.filter(t=>t.due_date===e),tasks:t.tasks.filter(t=>t.due_date===e),annotations:t.annotations.filter(t=>t.note_date===e),lessons:t.schedule.blocksOn(e),dailyActivities:t.dailyActivities.filter(n=>i(n,e)||m(t.dailyLogMap,n.id,e))}}function lt(e,t){let n=e.querySelector(`#year`),r=e.querySelector(`#semester-wrap`);n&&r&&(t.year?(n.textContent=`Anno accademico ${t.year.label}`,t.semesters.length>1?(r.innerHTML=`
      <select id="home-sem-select" aria-label="Filtra semestre">
        <option value="all" ${t.selectedSemesterId===`all`?`selected`:``}>Tutti i semestri</option>
        ${t.semesters.map(e=>`<option value="${e.id}" ${e.id===t.selectedSemesterId?`selected`:``}>${d(e.name)}</option>`).join(``)}
      </select>
    `,r.querySelector(`#home-sem-select`).addEventListener(`change`,n=>{t.selectedSemesterId=n.target.value,ut(e,t)})):r.innerHTML=t.semesters.length===1?`<span class="muted">${d(t.semesters[0].name)}</span>`:``):(r.innerHTML=``,n.innerHTML=`<button type="button" class="ghost" id="create-year">Crea anno accademico 2026/2027</button>`,n.querySelector(`#create-year`).addEventListener(`click`,async()=>{try{await P(`2026/2027`,!0)}catch(e){n.textContent=`Errore: `+e.message;return}Z(e,t)})))}function ut(e,t){let n=e.querySelector(`#home-stats`);if(!n)return;let r=t.selectedSemesterId===`all`?t.subjects:t.subjects.filter(e=>e.semester_id===t.selectedSemesterId),i=new Set(r.map(e=>e.id));ue(`home`,{subjects:r,items:t.items,exams:t.exams});let a=t.sessions.filter(e=>e.status===`completed`&&(t.selectedSemesterId===`all`||!e.subject_id||i.has(e.subject_id))),o=a.reduce((e,t)=>e+(t.duration_minutes||0),0),s=r.map(e=>ce(le(t.items.filter(t=>t.subject_id===e.id)))).filter(e=>e!=null),c=s.length?Math.round(s.reduce((e,t)=>e+t,0)/s.length):0,l=t.tasks.filter(e=>t.selectedSemesterId===`all`||!e.subject_id||i.has(e.subject_id)),u=l.filter(e=>e.is_done).length,d=Y(),f=t.reviews.filter(e=>e.status===`pending`&&e.due_date===d&&(t.selectedSemesterId===`all`||!e.program_items?.subject_id||i.has(e.program_items.subject_id))).length;n.innerHTML=`
    <span><strong>${I(o)}</strong> studiate</span>
    <span><strong>${c}%</strong> programma</span>
    <span><strong>${u}/${l.length}</strong> cose da fare</span>
    <span><strong>${f}</strong> ${f===1?`argomento`:`argomenti`} da ripassare</span>
    <span><strong>${a.filter(e=>!e.from_plan).length}</strong> sessioni</span>
  `}function dt(e,t){let n=e.querySelector(`#home-daily`);if(!n)return;let r=Y(),a=t.dailyActivities.filter(e=>i(e,r)),o=a.filter(e=>m(t.dailyLogMap,e.id,r)).length,s=a.length?Math.round(o/a.length*100):0;n.innerHTML=`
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
            ${a.map(e=>{let n=m(t.dailyLogMap,e.id,r);return`
                  <li class="bento-daily-item${n?` done`:``}">
                    <label>
                      <input type="checkbox" data-home-daily="${e.id}" ${n?`checked`:``} />
                      <span class="dot" style="background:${d(e.color||`#7fd6a0`)}"></span>
                      <span class="bento-daily-title">${d(e.title)}</span>
                    </label>
                  </li>
                `}).join(``)}
          </ul>`:`<p class="muted home-ov-empty">Nessuna attività programmata per oggi.</p>`}
  `,n.querySelectorAll(`[data-home-daily]`).forEach(n=>n.addEventListener(`change`,async()=>{try{await D(n.dataset.homeDaily,r,n.checked),await Z(e,t)}catch(e){L(`Errore: `+e.message)}}))}function ft(e,t){let n=e.querySelector(`#home-upcoming`);if(!n)return;let r=Y(),i=new Date(r+`T12:00:00`),a=[];for(let e of t.exams)if(e.status!==`passed`){for(let t of e.exam_appointments||[])if(t.outcome===`scheduled`&&t.exam_date>=r){let n=Math.round((new Date(t.exam_date+`T12:00:00`)-i)/864e5);a.push({title:e.title,label:t.label,date:t.exam_date,days:n,color:e.subjects?.color||`#ff5a5f`})}}a.sort((e,t)=>e.date.localeCompare(t.date));let o=t.sessions.filter(e=>e.status===`planned`&&(!e.planned_date||e.planned_date>=r)).sort((e,t)=>(e.planned_date||`9`).localeCompare(t.planned_date||`9`)).slice(0,3),s=t.tasks.filter(e=>!e.is_done).sort((e,t)=>(e.due_date||`9`).localeCompare(t.due_date||`9`)).slice(0,3);n.innerHTML=`
    <div class="home-ov-grid">
      <div class="home-ov-col">
        <div class="home-ov-head">
          <h3>Prossimi esami</h3>
          <a href="#esami" class="home-ov-link">Apri ›</a>
        </div>
        ${a.length?`<div class="home-ov-list">
                ${a.slice(0,3).map(e=>`
                  <div class="home-ov-item">
                    <span class="dot" style="background:${d(e.color)}"></span>
                    <div class="home-ov-main">
                      <strong>${d(e.title)}</strong>
                      <small class="muted">${d(e.label)} · ${X(e.date)}</small>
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
                    <span class="dot" style="background:${d(e.subjects?.color||`#4f8cff`)}"></span>
                    <div class="home-ov-main">
                      <strong>${d(e.subjects?.name||`Sessione`)}</strong>
                      ${e.notes?`<small class="muted">${d(e.notes)}</small>`:``}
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
                    <span class="dot" style="background:${d(e.subjects?.color||`#ffa545`)}"></span>
                    <div class="home-ov-main">
                      <strong>${d(e.title)}</strong>
                      ${e.subjects?`<small class="muted">${d(e.subjects.name)}</small>`:``}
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
                  <div class="home-ann-item" style="--c:${d(e.subjects?.color||`#ffd23f`)}">
                    <div class="home-ann-meta">
                      <span class="dot" style="background:${d(e.subjects?.color||`#ffd23f`)}"></span>
                      <strong>${d(e.subjects?.name||`Generale`)}</strong>
                      ${e.program_items?.title?`<span class="badge">${d(e.program_items.title)}</span>`:``}
                      <span class="muted">${X(e.note_date)}</span>
                      <span class="set-spacer"></span>
                      <button type="button" class="ghost day-mini-btn" data-home-resolve="${e.id}">Risolvi</button>
                      <button type="button" class="ghost day-mini-btn" data-home-edit-ann="${e.id}" aria-label="Modifica">✎</button>
                    </div>
                    ${t.editingAnn?.location===`home`&&t.editingAnn?.id===e.id?me(t.editingAnn,t.subjects,t.items,`home-ann-edit-form`):`<p class="home-ann-text">${d(fe(e.content))}</p>`}
                  </div>`).join(``)}
              </div>`:`<p class="muted home-ov-empty">Nessun punto aperto da approfondire.</p>`}
      </div>

      <div class="home-ann-col">
        <h4>Ultime annotazioni</h4>
        ${i.length?`<div class="home-ann-list">
                ${i.map(e=>`
                  <div class="home-ann-item${e.is_resolved?` resolved`:``}" style="--c:${d(e.subjects?.color||`#4f8cff`)}">
                    <div class="home-ann-meta">
                      <span class="dot" style="background:${d(e.subjects?.color||`#4f8cff`)}"></span>
                      <strong>${d(e.subjects?.name||`Generale`)}</strong>
                      <span class="badge">${d(ge[e.kind]||`Nota`)}</span>
                      ${e.program_items?.title?`<span class="badge">${d(e.program_items.title)}</span>`:``}
                      <span class="muted">${X(e.note_date)}</span>
                      <span class="set-spacer"></span>
                      <button type="button" class="ghost day-mini-btn" data-home-edit-ann="${e.id}" aria-label="Modifica">✎</button>
                    </div>
                    ${t.editingAnn?.location===`home`&&t.editingAnn?.id===e.id?me(t.editingAnn,t.subjects,t.items,`home-ann-edit-form`):`<p class="home-ann-text">${d(fe(e.content))}</p>`}
                  </div>`).join(``)}
              </div>`:`<p class="muted home-ov-empty">Ancora nessuna annotazione salvata.</p>`}
      </div>
    </div>
  `,n.querySelectorAll(`.home-ann-text`).forEach(e=>{if(e.scrollHeight<=e.clientHeight+1)return;let t=document.createElement(`button`);t.type=`button`,t.className=`home-ann-more`,t.textContent=`Mostra tutto`,t.addEventListener(`click`,()=>{t.textContent=e.classList.toggle(`expanded`)?`Mostra meno`:`Mostra tutto`}),e.after(t)}),n.querySelectorAll(`[data-home-resolve]`).forEach(n=>n.addEventListener(`click`,async()=>{try{await l(n.dataset.homeResolve,{is_resolved:!0}),await Z(e,t)}catch(e){L(`Errore: `+e.message)}})),n.querySelectorAll(`[data-home-edit-ann]`).forEach(r=>r.addEventListener(`click`,()=>{let i=t.annotations.find(e=>e.id===r.dataset.homeEditAnn);i&&(t.editingAnn=t.editingAnn?.location===`home`&&t.editingAnn?.id===i.id?null:pe(i,{location:`home`}),Q(e,t),n.querySelector(`#home-ann-edit-form textarea`)?.focus())})),t.editingAnn?.location===`home`&&he(n.querySelector(`#home-ann-edit-form`),t.editingAnn,{onSubjectChange:()=>Q(e,t),onCancel:()=>{t.editingAnn=null,Q(e,t)},onSave:async(n,r)=>{try{await l(n,r),t.editingAnn=null,await Z(e,t)}catch(e){L(`Errore: `+e.message)}}})}function $(t,n){let r=t.querySelector(`#day-detail`);if(!r)return;let i=n.selectedDate,a=Y(),o=ct(i,n),s=o.annotations,u=[...i===a?n.tasks.filter(e=>!e.is_done&&e.due_date&&e.due_date<a).sort((e,t)=>e.due_date.localeCompare(t.due_date)):[],...o.tasks],f=![o.exams,o.periods,o.lessons,o.plannedSessions,u,o.reviews,o.completedSessions,i===a?[]:o.dailyActivities].some(e=>e.length),p=n.dayNoteSubjectId?n.items.filter(e=>e.subject_id===n.dayNoteSubjectId):[];r.innerHTML=`
    <div class="day-head">
      <div class="day-head-info">
        <h3>${i===a?`Oggi · `:``}${d(tt(i))}</h3>
        ${o.periods.length?`<div class="day-period-badges">
                ${o.periods.map(e=>`<span class="badge" style="border-color:${d(e.color)}; color:${d(e.color)}">${d(e.title)}</span>`).join(``)}
              </div>`:``}
      </div>
    </div>

    <div class="day-sections">
      ${f?`<p class="muted day-empty">Niente in programma per questa giornata.</p>`:``}
      ${o.exams.length||o.periods.length?`<div class="day-block">
        <h4>Impegni ed esami</h4>
        <ul class="day-list">
                ${o.exams.map(e=>`
                  <li class="day-exam-item" style="--c:${d(e.color)}">
                    <strong>Esame: ${d(e.examTitle)}</strong> (${d(e.label)}${e.time?` · ${e.time.slice(0,5)}`:``}${e.location?` · ${d(e.location)}`:``})
                    <a href="#esami">Apri</a>
                  </li>
                `).join(``)}
                ${o.periods.map(e=>`
                  <li>
                    <span class="dot day-inline-dot" style="background:${d(e.color)}"></span>
                    <strong>${d(e.title)}</strong>
                    <span class="muted">(${X(e.start_date)}${e.end_date===e.start_date?``:` → ${X(e.end_date)}`})</span>
                    ${e.noteText?`<span class="muted">· ${d(e.noteText)}</span>`:``}
                  </li>
                `).join(``)}
              </ul>
      </div>`:``}
      ${o.lessons.length?`<div class="day-block">
        <h4>Orario</h4>
        <div class="day-timetable">
          ${o.lessons.map(e=>`
            <span class="day-tt-pill" style="border-left:4px solid ${d(e.color)}">
              <strong>${nt(e.start_minutes)}–${nt(e.end_minutes)}</strong> ${d(e.title)}
            </span>
          `).join(``)}
        </div>
      </div>`:``}
      ${o.plannedSessions.length?`<div class="day-block">
        <h4>Sessioni programmate</h4>
        <ul class="day-list">
                ${o.plannedSessions.map(e=>`
                  <li>
                    <strong>${d(e.subjects?.name||`Sessione di studio`)}</strong>
                    ${e.planned_start?`· ${e.planned_start.slice(0,5)}`:``}
                    ${e.notes?`<span class="muted">· ${d(e.notes)}</span>`:``}
                    <a href="#sessioni">Vai a Sessioni</a>
                  </li>
                `).join(``)}
              </ul>
      </div>`:``}
      ${u.length?`<div class="day-block">
        <h4>Attività da completare</h4>
        <ul class="day-list">
                ${u.map(e=>`
                  <li class="day-check-item${e.is_done?` done`:``}">
                    <label>
                      <input type="checkbox" data-day-task="${e.id}" ${e.is_done?`checked`:``} />
                      <span>${d(e.title)}</span>
                      ${e.subjects?`<small class="muted">(${d(e.subjects.name)})</small>`:``}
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
                        <strong>${d(e.program_items?.title||`Argomento`)}</strong>
                        ${e.program_items?.subjects?`<span class="muted">· ${d(e.program_items.subjects.name)}</span>`:``}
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
                    <strong>${d(e.subjects?.name||`Sessione libera`)}</strong> · ${e.duration_minutes} min
                    ${e.comprehension_rating?`· ${e.comprehension_rating}/5`:``}
                    ${e.notes?`<div class="muted">${d(e.notes)}</div>`:``}
                  </li>
                `).join(``)}
              </ul>
      </div>`:``}
      ${i!==a&&o.dailyActivities.length?`<div class="day-block">
        <div class="day-ann-head">
          <h4>Attività giornaliere (${o.dailyActivities.filter(e=>m(n.dailyLogMap,e.id,i)).length}/${o.dailyActivities.length})</h4>
          <a href="#attivita-giornaliere" class="home-ov-link">Gestisci ›</a>
        </div>
        <ul class="day-list">
                ${o.dailyActivities.map(e=>{let t=m(n.dailyLogMap,e.id,i);return`
                      <li class="day-check-item${t?` done`:``}">
                        <label>
                          <input type="checkbox" data-day-daily-act="${e.id}" ${t?`checked`:``} />
                          <span class="dot" style="background:${d(e.color||`#7fd6a0`)}"></span>
                          <span>${d(e.title)}</span>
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
                  <div class="day-ann-item${e.is_resolved?` resolved`:``}" style="--c:${d(e.subjects?.color||`#4f8cff`)}">
                    <div class="day-ann-meta">
                      <span class="dot" style="background:${d(e.subjects?.color||`#4f8cff`)}"></span>
                      <strong>${d(e.subjects?.name||`Generale`)}</strong>
                      <span class="badge">${d(ge[e.kind]||`Nota`)}</span>
                      ${e.program_items?.title?`<span class="badge">${d(e.program_items.title)}</span>`:``}
                      <span class="set-spacer"></span>
                      ${e.kind===`deepen`?`<button type="button" class="ghost day-mini-btn" data-day-resolve="${e.id}" data-resolved="${e.is_resolved?`1`:`0`}">${e.is_resolved?`Risolto ✓`:`Risolvi`}</button>`:``}
                      <button type="button" class="ghost day-mini-btn" data-day-edit-ann="${e.id}" aria-label="Modifica">✎</button>
                      <button type="button" class="ghost day-mini-btn" data-day-del-ann="${e.id}" aria-label="Elimina">✕</button>
                    </div>
                    ${n.editingAnn?.location===`day`&&n.editingAnn?.id===e.id?me(n.editingAnn,n.subjects,n.items,`day-ann-edit-form`):`<p class="day-ann-text">${d(fe(e.content))}</p>`}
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
              ${n.subjects.map(e=>`<option value="${e.id}" ${e.id===n.dayNoteSubjectId?`selected`:``}>${d(e.name)}</option>`).join(``)}
            </select>
            <select name="program_item_id" aria-label="Argomento">
              <option value="">Argomento (facoltativo)</option>
              ${p.map(e=>`<option value="${e.id}">${d(e.title)}</option>`).join(``)}
            </select>
          </div>
          <textarea name="content" rows="2" aria-label="Testo dell'annotazione" placeholder="Scrivi un'annotazione della lezione, un dubbio da approfondire o una nota..." required></textarea>
          <div class="row">
            <button type="submit">Salva annotazione</button>
          </div>
        </form>
      </div>
    </div>
  `,r.querySelectorAll(`[data-day-daily-act]`).forEach(e=>e.addEventListener(`change`,async()=>{try{await D(e.dataset.dayDailyAct,i,e.checked),await Z(t,n)}catch(e){L(`Errore: `+e.message)}})),r.querySelectorAll(`[data-day-task]`).forEach(e=>e.addEventListener(`change`,async()=>{let r=e.dataset.dayTask,i=e.checked,a=n.tasks.find(e=>e.id===r);try{await c(r,{is_done:i});for(let e of a?.task_subitems||[])e.is_done!==i&&await j(e.id,{is_done:i});await Z(t,n)}catch(e){L(`Errore: `+e.message)}})),r.querySelectorAll(`[data-day-resolve]`).forEach(e=>e.addEventListener(`click`,async()=>{try{await l(e.dataset.dayResolve,{is_resolved:e.dataset.resolved!==`1`}),await Z(t,n)}catch(e){L(`Errore: `+e.message)}})),r.querySelectorAll(`[data-day-edit-ann]`).forEach(e=>e.addEventListener(`click`,()=>{let i=n.annotations.find(t=>t.id===e.dataset.dayEditAnn);i&&(n.editingAnn=n.editingAnn?.location===`day`&&n.editingAnn?.id===i.id?null:pe(i,{location:`day`}),$(t,n),r.querySelector(`#day-ann-edit-form textarea`)?.focus())})),n.editingAnn?.location===`day`&&he(r.querySelector(`#day-ann-edit-form`),n.editingAnn,{onSubjectChange:()=>$(t,n),onCancel:()=>{n.editingAnn=null,$(t,n)},onSave:async(e,r)=>{try{await l(e,r),n.editingAnn=null,await Z(t,n)}catch(e){L(`Errore: `+e.message)}}}),r.querySelectorAll(`[data-day-del-ann]`).forEach(r=>r.addEventListener(`click`,async()=>{if(await _e(`Eliminare questa annotazione?`))try{await e(r.dataset.dayDelAnn),n.editingAnn?.id===r.dataset.dayDelAnn&&(n.editingAnn=null),await Z(t,n)}catch(e){L(`Errore: `+e.message)}})),r.querySelector(`#day-note-subj`).addEventListener(`change`,e=>{n.dayNoteSubjectId=e.target.value;let i=r.querySelector(`#day-note-form`),a=i.elements.kind.value,o=i.elements.content.value;$(t,n);let s=r.querySelector(`#day-note-form`);s&&(s.elements.kind.value=a,s.elements.content.value=o)}),r.querySelector(`#day-note-form`).addEventListener(`submit`,async e=>{e.preventDefault();let r=e.target;try{await S({note_date:i,kind:r.kind.value,subject_id:r.subject_id.value||null,program_item_id:r.program_item_id.value||null,content:r.content.value.trim()}),await Z(t,n)}catch(e){L(`Errore: `+e.message)}})}export{rt as renderHome};