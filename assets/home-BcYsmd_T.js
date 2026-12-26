import{$t as e,D as t,Et as n,Ht as r,J as i,Jt as a,K as o,O as s,Ot as c,St as l,Vt as u,_t as d,a as f,at as p,bt as m,ct as h,et as g,gt as _,i as v,kt as y,nt as b,o as x,ot as ee,rt as te,st as S,tn as C,tt as w,vt as T,xt as E}from"./index-DLnmk3jv.js";import{c as D,i as O,s as k}from"./daily-Cu3jKPiZ.js";import{t as A}from"./timetable-B8Wqe3GK.js";import{l as j,r as M}from"./calculations-BiiBCiSM.js";import{a as ne,i as N,n as P,o as F,r as I,t as re}from"./confirm-BXfZixQx.js";import{a as L,i as ie,n as R,r as ae,t as oe}from"./annotations-CI-S7GI1.js";var z=[{key:`holiday`,label:`Vacanza`,color:`#c5c9d3`,style:`fill`,hint:`Le lezioni di questi giorni sono sospese.`},{key:`session`,label:`Sessione`,color:`#5fd0d0`,style:`outline`,hint:`Periodo di esami: le lezioni restano in calendario.`},{key:`event`,label:`Impegno`,color:`#b69cff`,style:`outline`,hint:`Viaggi, visite e simili: le lezioni restano in calendario.`}],se=[{key:`outline`,label:`Contorno`},{key:`fill`,label:`Sfondo`},{key:`both`,label:`Contorno e sfondo`},{key:`bar`,label:`Striscia`}],ce=[`#c5c9d3`,`#6fcf97`,`#5fd0d0`,`#b69cff`,`#4f8cff`,`#e0a0dc`,`#ff7b7b`,`#ffa545`,`#ffd23f`],le=60;function B(e){return z.find(t=>t.key===e)||z[2]}function V(e,t){let[n,r,i]=e.split(`-`).map(Number),a=new Date(n,r-1,i+t,12,0,0);return F(a.getFullYear(),a.getMonth(),a.getDate())}function H(e,t){return Math.round((new Date(t+`T12:00:00`)-new Date(e+`T12:00:00`))/864e5)+1}function ue(e){let t=(e.notes||``).match(/^(?:\[color:(#[0-9a-f]{6})\]\s*)?(?:\[type:(session|event)\]\s*)?(?:\[style:(outline|fill|both|bar)\]\s*)?(.*)$/is),n=e.kind===`holiday`?`holiday`:t[2]?.toLowerCase()||(/^sessione/i.test(e.title||``)?`session`:`event`);return{...e,type:n,color:t[1]?.toLowerCase()||B(n).color,style:t[3]?.toLowerCase()||B(n).style,noteText:t[4].trim()}}function de({type:e,color:t,style:n,noteText:r}){return[`[color:${t}]`,e===`holiday`?``:`[type:${e}]`,`[style:${n}]`,r].filter(Boolean).join(` `)}function fe(e,t){return e.type===t.type&&e.color===t.color&&e.style===t.style&&e.title.trim().toLowerCase()===t.title.trim().toLowerCase()}function U(e,t){let n=B(e),r=t.filter(e=>e.type===n.key&&e.title.toLowerCase()===n.label.toLowerCase()).sort((e,t)=>t.created_at.localeCompare(e.created_at))[0];return{color:(r||n).color,style:(r||n).style}}function pe(e,t){return t.filter(t=>t.id!==e.id&&t.type===e.type&&t.title.toLowerCase()===e.title.toLowerCase())}async function me(e){let t=(await p()).map(ue),{start:n,end:r,noteText:i}=e,a=[],o=()=>t.find(t=>t.id!==e.id&&!a.includes(t)&&fe(e,t)&&n<=V(t.end_date,1)&&r>=V(t.start_date,-1));for(let e=o();e;e=o())a.push(e),e.start_date<n&&(n=e.start_date),e.end_date>r&&(r=e.end_date),i||=e.noteText;let c={title:e.title,kind:e.type===`holiday`?`holiday`:`event`,start_date:n,end_date:r,notes:de({...e,noteText:i})},l=e.id||a.shift()?.id;l?await y(l,c):await x(c);for(let e of a)await s(e.id)}function he(e,t,n){let r=[e];if(!n||H(e,t)>6)return r;for(let t=V(e,7);t<=n&&r.length<le;t=V(t,7))r.push(t);return r}async function ge(e,t=[]){let n=H(e.start,e.end)-1,r={...e,title:e.title.trim()||B(e.type).label,noteText:e.noteText.trim()};for(let e of t)await y(e.id,{notes:de({...e,color:r.color,style:r.style})});let i=e.id?[e.start]:he(e.start,e.end,e.repeatUntil);for(let e of i)await me({...r,start:e,end:V(e,n)})}function _e({title:e,kind:t,start_date:n,end_date:r,subject_id:i,notes:a}){return{title:e,kind:t,start_date:n,end_date:r,subject_id:i,notes:a}}async function W(e){return await s(e.id),()=>x(_e(e))}async function ve(e,t){let{id:n,start_date:r,end_date:i}=e;if(r===i)return W(e);let a=()=>y(n,{start_date:r,end_date:i});if(t===r)return await y(n,{start_date:V(t,1)}),a;if(t===i)return await y(n,{end_date:V(t,-1)}),a;let o=await x({..._e(e),start_date:V(t,1)});return await y(n,{end_date:V(t,-1)}),async()=>{await a(),await s(o.id)}}var ye=`draft`,be=3,xe=3,Se=10,Ce=e=>e.style===`outline`||e.style===`both`,we=e=>e.style===`fill`||e.style===`both`,G={session:{label:`Sessioni di studio`,color:`#4f8cff`},review:{label:`Ripassi`,color:`#e0a0dc`},task:{label:`Scadenze`,color:`#ffa545`},lesson:{label:`Orario`,color:`#7fd6a0`},note:{label:`Annotazioni`,color:`#ffd23f`}};function K(e){let[,t,n]=e.split(`-`).map(Number);return`${n} ${I[t-1].slice(0,3).toLowerCase()}`}function q(e,t){let n=H(e,t);return n===1?K(e):`${K(e)} → ${K(t)} · ${n} giorni`}function J(e,t){return e<=t?{start:e,end:t}:{start:t,end:e}}function Te(e){let t=[...e].sort((e,t)=>H(t.start_date,t.end_date)-H(e.start_date,e.end_date)),n=new Map;for(let e of t){let t=[...n].filter(([t])=>t.start_date<=e.end_date&&t.end_date>=e.start_date).map(([,e])=>e),r=0;for(;t.includes(r);)r++;n.set(e,r)}return n}function Ee(e,t){let n=[],r=new Map;e.forEach((e,i)=>{for(let a of e?.periods||[]){let o=e?.iso===a.start_date||e?.iso===t;if(a.style!==`bar`&&!r.has(a.id)&&!o)continue;if(r.has(a.id)){r.get(a.id).to=i;continue}let s={id:a.id,title:a.title,color:a.color,name:a.style!==`bar`,from:i,to:i,start:a.start_date,end:a.end_date};r.set(a.id,s),n.push(s)}}),n.sort((e,t)=>t.to-t.from-(e.to-e.from)||e.from-t.from),e.forEach((e,t)=>{for(let r of e?.meta.exams||[])n.push({exam:!0,title:r.examTitle,color:`#ff5a5f`,from:t,to:t,start:e.iso,end:e.iso})});let i=[];for(let e of n){let t=i.findIndex(t=>t.every(t=>e.to<t.from||e.from>t.to));t<0&&(t=i.push([])-1),i[t].push(e),e.lane=t}return{bars:n,lanes:i.length}}function De(e,{initialDate:t,getDayMeta:n,getPeriods:r,onSelect:i,onChange:o}){let s=new Date,c=F(s.getFullYear(),s.getMonth(),s.getDate()),l=t||c,[u,d]=l.split(`-`).map(Number);d--;let f=null,p=null,m=null,h=null,g=!1;e.innerHTML=`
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
      ${Object.values(G).map(e=>`<span><i style="background:${e.color}"></i>${e.label}</span>`).join(``)}
      <span class="cal-tip">Trascina sui giorni per segnarli. Clicca un giorno segnato per toglierlo o modificarlo.</span>
    </div>
  `;let _=e.querySelector(`.cal-weeks`),v=e.querySelector(`.cal-outlines`),y=e.querySelector(`.cal-editor`),b=e.querySelector(`.cal-day-periods`);function x(e){let t=[];if(e.plannedSessions.length&&t.push(G.session),e.reviews.length){let n=e.reviews.some(e=>e.due_date<c&&e.status===`pending`);t.push(n?{label:`Ripasso in ritardo`,color:`#ff3b30`}:G.review)}return e.tasks.length&&t.push(G.task),e.lessons.length&&t.push(G.lesson),e.annotations.length&&t.push(G.note),t.map(e=>`<i style="background:${e.color}" title="${a(e.label)}"></i>`).join(``)}function ee(e){if(!e)return`<div class="cal-cell empty"></div>`;let t=[`cal-cell`];e.iso===c&&t.push(`today`),e.iso===l&&t.push(`selected`);let n=e.periods.filter(we).sort((e,t)=>H(e.start_date,e.end_date)-H(t.start_date,t.end_date))[0];return n&&t.push(`filled`),`
      <button type="button" class="${t.join(` `)}" data-date="${e.iso}"${n?` style="--c:${a(n.color)}"`:``}>
        <span class="cal-num">${Number(e.iso.slice(8))}</span>
        <span class="cal-dots">${x(e.meta)}</span>
      </button>`}function te(e,t){let n=[`cal-bar`];e.start===t[e.from].iso&&n.push(`starts`),e.end===t[e.to].iso&&n.push(`ends`),e.exam&&n.push(`exam`),e.name&&n.push(`name`);let r=`--c:${a(e.color)}; grid-column:${e.from+1} / ${e.to+2}; grid-row:${e.lane+1}`;return e.exam?`<span class="${n.join(` `)}" style="${r}">${a(e.title)}</span>`:`<button type="button" class="${n.join(` `)}" style="${r}" data-bar="${a(e.id)}" title="${a(e.title)} (${a(q(e.start,e.end))})">${a(e.title)}</button>`}function S(){let e=r();if(!f)return e;let t={...f,id:ye,title:f.title.trim()||B(f.type).label,start_date:f.start,end_date:f.end};return[...e.filter(e=>e.id!==f.id),t]}function C(){e.querySelector(`.cal-title`).textContent=`${I[d]} ${u}`,e.querySelector(`[data-today]`).hidden=u===s.getFullYear()&&d===s.getMonth();let t=S(),r=F(u,d,1),i=ne(u,d).map(e=>{if(e===null)return null;let r=F(u,d,e);return{iso:r,meta:n(r),periods:t.filter(e=>e.start_date<=r&&e.end_date>=r)}}),a=``;for(let e=0;e<i.length;e+=7){let t=i.slice(e,e+7),{bars:n,lanes:o}=Ee(t,r);a+=`
        <div class="cal-week" style="--lanes:${Math.max(o,2)}">
          ${t.map(ee).join(``)}
          <div class="cal-bars">${n.map(e=>te(e,t)).join(``)}</div>
        </div>`}_.innerHTML=a,D(),E(),w()}function w(){let e=f?[]:r().filter(e=>e.start_date<=l&&e.end_date>=l);b.innerHTML=`
      ${e.map(e=>`
        <div class="cal-day-period" style="--c:${a(e.color)}">
          <span><strong>${a(e.title)}</strong> ${a(q(e.start_date,e.end_date))}</span>
          ${e.start_date===e.end_date?``:`<button type="button" class="ghost" data-remove-day="${a(e.id)}">Togli solo il ${a(K(l))}</button>`}
          <button type="button" class="ghost" data-remove="${a(e.id)}">Togli${e.start_date===e.end_date?``:` tutto`}</button>
          <button type="button" class="ghost" data-edit="${a(e.id)}">Modifica</button>
        </div>`).join(``)}
      ${h?`<div class="cal-undo" role="status">${a(h.text)} <button type="button" class="ghost" data-undo>Annulla</button></div>`:``}
    `}async function T(e,t){b.querySelectorAll(`button`).forEach(e=>e.disabled=!0),h=null;try{h={text:e,run:await o(t)}}catch(e){P(`Errore: `+e.message)}w()}function E(){let e=_.getBoundingClientRect();if(!e.width)return;let t=[..._.querySelectorAll(`.cal-week`)].map(e=>[...e.querySelectorAll(`[data-date]`)].map(e=>({iso:e.dataset.date,rect:e.getBoundingClientRect()}))),n=t[0][0].iso,r=t.at(-1).at(-1).iso,i=S().filter(e=>Ce(e)&&e.start_date<=r&&e.end_date>=n),o=``;for(let[n,r]of Te(i)){let i=be-r*xe;for(let r of t){let t=r.filter(e=>e.iso>=n.start_date&&e.iso<=n.end_date);if(!t.length)continue;let[s,c]=[t[0].rect,t.at(-1).rect],l=Math.round(s.left-e.left)-i,u=Math.round(s.top-e.top)-i,d=Math.round(c.right-e.left)+i-l,f=Math.round(s.bottom-e.top)+i-u;o+=`<rect x="${l}" y="${u}" width="${d}" height="${f}" rx="${Se+i}" stroke="${a(n.color)}"${n.id===ye?` class="draft"`:``} />`}}v.innerHTML=o}function D(){let e=m?.moved?J(m.from,m.to):f;_.style.setProperty(`--range`,f?.color||z[0].color),_.classList.toggle(`picking`,!!f),_.querySelectorAll(`[data-date]`).forEach(t=>{let n=t.dataset.date;t.classList.toggle(`in-range`,!!(e&&n>=e.start&&n<=e.end))})}function O(e,t){Object.assign(f,J(e,t));let n=y.querySelector(`form`);n.elements.start.value=f.start,n.elements.end.value=f.end,N(),C()}function k(e){h=null,f={id:null,type:`holiday`,title:``,noteText:``,repeatUntil:``,applyAll:!1,...U(`holiday`,r()),...e},p=null,M(),C()}function A(){f=null,p=null,y.innerHTML=``,C()}function j(e){let t=r().find(t=>t.id===e);t&&k({id:t.id,type:t.type,title:t.title,color:t.color,style:t.style,noteText:t.noteText,start:t.start_date,end:t.end_date})}function M(){let e=r().find(e=>e.id===f.id),t=e?pe(e,r()).length:0,n=f.id?[]:r().filter(e=>e.end_date>=c);y.innerHTML=`
      <form class="cal-form">
        <div class="cal-form-row">
          <div class="cal-types" role="group" aria-label="Tipo">
            ${z.map(e=>`<button type="button" class="cal-type" data-type="${e.key}" style="--c:${e.color}">${e.label}</button>`).join(``)}
          </div>
          <input type="text" name="title" value="${a(f.title)}" aria-label="Nome" maxlength="80" />
          <button type="button" class="ghost cal-close" data-close aria-label="Chiudi">✕</button>
        </div>
        <div class="cal-form-row">
          <label>Dal <input type="date" name="start" value="${f.start}" required /></label>
          <label>al <input type="date" name="end" value="${f.end}" required /></label>
          ${f.id?``:`<label class="cal-repeat">Ripeti ogni settimana fino al <input type="date" name="repeatUntil" /></label>`}
        </div>
        <div class="cal-form-row">
          <div class="cal-types" role="group" aria-label="Evidenziazione">
            ${se.map(e=>`<button type="button" class="cal-type" data-style="${e.key}"><i class="cal-sample ${e.key}"></i>${e.label}</button>`).join(``)}
          </div>
          <div class="cal-colors" role="group" aria-label="Colore">
            ${ce.map(e=>`<button type="button" data-color="${e}" style="--c:${e}" aria-label="Colore ${e}"></button>`).join(``)}
            <input type="color" name="color" aria-label="Altro colore" title="Altro colore" />
          </div>
          ${t?`<label><input type="checkbox" name="applyAll" /> Stesso aspetto per tutti i «${a(e.title)}» (${t+1})</label>`:``}
        </div>
        <div class="cal-form-row">
          <input type="text" name="noteText" value="${a(f.noteText)}" placeholder="Note (facoltative)" aria-label="Note" />
          ${f.id?`<button type="button" class="ghost cal-delete" data-delete>Elimina</button>`:``}
          <button type="submit" class="cal-save"></button>
        </div>
        <p class="cal-form-msg" role="status"></p>
        ${n.length?`<details class="cal-marked">
                <summary>Già segnati da oggi in poi (${n.length})</summary>
                <div>${n.map(e=>`<button type="button" class="cal-marked-item" data-edit="${a(e.id)}" style="--c:${a(e.color)}"><strong>${a(e.title)}</strong> ${a(q(e.start_date,e.end_date))}</button>`).join(``)}</div>
              </details>`:``}
      </form>
    `,N()}function N(){let e=y.querySelector(`form`),t=B(f.type);e.elements.title.placeholder=`Nome (${t.label})`,e.querySelectorAll(`[data-type]`).forEach(e=>e.setAttribute(`aria-pressed`,e.dataset.type===f.type)),e.style.setProperty(`--c`,f.color),e.elements.color.value=f.color,e.querySelectorAll(`[data-style]`).forEach(e=>e.setAttribute(`aria-pressed`,e.dataset.style===f.style)),e.querySelectorAll(`[data-color]`).forEach(e=>e.setAttribute(`aria-pressed`,e.dataset.color===f.color));let n=H(f.start,f.end),r=e.querySelector(`.cal-save`);if(f.id)r.textContent=`Salva`;else{e.querySelector(`.cal-repeat`).hidden=n>6;let t=he(f.start,f.end,f.repeatUntil).length;r.textContent=t>1?`Segna ${t} settimane`:n===1?`Segna 1 giorno`:`Segna ${n} giorni`}let i=e.querySelector(`.cal-form-msg`);i.classList.remove(`error`),i.textContent=p?`Dal ${K(p)}: ora clicca l'ultimo giorno.`:`${t.hint} Per scegliere le date trascina sui giorni, oppure clicca il primo e l'ultimo.`}async function re(e){let t=y.querySelector(`form`),n=t.querySelectorAll(`button`);n.forEach(e=>e.disabled=!0);try{await e(),A()}catch(e){n.forEach(e=>e.disabled=!1);let r=t.querySelector(`.cal-form-msg`);r.classList.add(`error`),r.textContent=`Errore: `+e.message}}function L(e){return document.elementsFromPoint(e.clientX,e.clientY).find(e=>e.matches(`.cal-cell[data-date]`)&&_.contains(e))?.dataset.date||null}return _.addEventListener(`pointerdown`,e=>{if(g=!1,e.button!==0||e.pointerType!==`mouse`)return;let t=L(e);if(!t)return;m={from:t,to:t,moved:!1};let n=e=>{let t=L(e);t&&t!==m.to&&(m.to=t,m.moved=!0,D())},r=e=>{window.removeEventListener(`pointermove`,n),window.removeEventListener(`pointerup`,r),window.removeEventListener(`pointercancel`,r);let{to:i,moved:a}=m;m=null,a&&(g=!0,e.type===`pointercancel`||t===i&&!f?D():f?(p=null,O(t,i)):k(J(t,i)))};window.addEventListener(`pointermove`,n),window.addEventListener(`pointerup`,r),window.addEventListener(`pointercancel`,r)}),_.addEventListener(`click`,e=>{let t=g&&e.detail>0;if(g=!1,t)return;let n=e.target.closest(`[data-bar]`);if(n){j(n.dataset.bar);return}let r=e.target.closest(`[data-date]`)?.dataset.date;if(r){if(f){let e=p;p=e?null:r,O(e||r,r)}else l=r,h=null,C(),i(l)}}),b.addEventListener(`click`,async e=>{let t=e.target.closest(`button`);if(!t)return;if(`undo`in t.dataset){let{run:e}=h;h=null,t.disabled=!0;try{await o(e)}catch(e){P(`Errore: `+e.message)}w();return}let{remove:n,removeDay:i,edit:a}=t.dataset;if(a){j(a);return}let s=r().find(e=>e.id===(n||i));if(!s)return;let c=l;n?T(`«${s.title}» rimosso dal calendario.`,()=>W(s)):T(`${K(c)} tolto da «${s.title}».`,()=>ve(s,c))}),e.querySelector(`.cal-head`).addEventListener(`click`,e=>{if(e.target.closest(`[data-new-period]`)){f?A():k({start:l,end:l});return}if(e.target.closest(`[data-today]`)){u=s.getFullYear(),d=s.getMonth(),l=c,C(),i(l);return}let t=e.target.closest(`[data-nav]`);if(!t)return;let n=new Date(u,d+Number(t.dataset.nav),1);u=n.getFullYear(),d=n.getMonth(),C()}),y.addEventListener(`click`,e=>{let t=e.target.closest(`button`);if(t&&f){if(`close`in t.dataset)A();else if(t.dataset.edit){let e=r().find(e=>e.id===t.dataset.edit);if(!e)return;u=Number(e.start_date.slice(0,4)),d=Number(e.start_date.slice(5,7))-1,j(e.id)}else if(t.dataset.type){let e=B(t.dataset.type),n=U(f.type,r());f.color===n.color&&f.style===n.style&&Object.assign(f,U(e.key,r())),f.type=e.key,N(),C()}else if(t.dataset.color)f.color=t.dataset.color,N(),C();else if(t.dataset.style)f.style=t.dataset.style,N(),C();else if(`delete`in t.dataset){let e=r().find(e=>e.id===f.id);if(!e)return;A(),T(`«${e.title}» rimosso dal calendario.`,()=>W(e))}}}),y.addEventListener(`input`,e=>{let{name:t,value:n}=e.target;t===`noteText`&&(f.noteText=n),(t===`title`||t===`color`)&&(f[t]=n,t===`color`&&N(),C())}),y.addEventListener(`change`,e=>{let{name:t,value:n}=e.target;t===`applyAll`?f.applyAll=e.target.checked:t===`repeatUntil`?(f.repeatUntil=n,N()):t===`start`&&n?(p=null,O(n,n>f.end?n:f.end)):t===`end`&&n&&(p=null,O(n<f.start?n:f.start,n))}),y.addEventListener(`submit`,e=>{e.preventDefault();let t={...f},n=r().find(e=>e.id===f.id),i=n&&f.applyAll?pe(n,r()):[];re(()=>o(()=>ge(t,i)))}),e.addEventListener(`keydown`,e=>{e.key===`Escape`&&f&&A()}),C(),new ResizeObserver(E).observe(_),{refresh:C}}var Oe=[`domenica`,`lunedì`,`martedì`,`mercoledì`,`giovedì`,`venerdì`,`sabato`];function Y(){let e=new Date;return F(e.getFullYear(),e.getMonth(),e.getDate())}function ke(e){let[t,n,r]=e.split(`-`).map(Number);return`${Oe[new Date(t,n-1,r,12,0,0).getDay()]} ${r} ${I[n-1].toLowerCase()} ${t}`}function X(e){if(!e)return``;let[t,n,r]=e.slice(0,10).split(`-`).map(Number);return!t||!n||!r?e:`${r} ${I[n-1].slice(0,3).toLowerCase()}`}function Ae(e){return`${String(Math.floor(e/60)).padStart(2,`0`)}:${String(e%60).padStart(2,`0`)}`}function je(e){if(!e)return`0 h`;let t=e/60;return t>=10?`${Math.round(t)} h`:`${t.toFixed(1).replace(/\.0$/,``)} h`}async function Me(t,n){let r=Y();e(C());let[,i,a]=r.split(`-`).map(Number);t.innerHTML=`
    <main class="home">
      <div class="bento-grid">
        <section class="card bento-hero">
          <div class="bento-hero-inner">
            <div class="bento-hero-left">
              <div class="bento-date-badge">${I[i-1].slice(0,3).toUpperCase()} <span>${a}</span></div>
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

        <div class="bento-main-split">
          <div class="bento-col bento-col-left">
            <section class="card bento-calendar">
              <div id="calendar"></div>
            </section>

            <section class="card home-ann-card bento-annotations" id="home-annotations"></section>
          </div>

          <div class="bento-col bento-col-right">
            <section class="card bento-day-detail">
              <div id="day-detail" class="day-detail"></div>
            </section>
            <section class="card bento-daily" id="home-daily"></section>
            <section class="card home-upcoming bento-upcoming" id="home-upcoming"></section>
          </div>
        </div>
      </div>
    </main>
  `,t.querySelector(`#user-name`).textContent=n.user.email.split(`@`)[0],await Z(t,{session:n,selectedDate:r,selectedSemesterId:`all`,dayNoteSubjectId:``,editingAnn:null,year:null,semesters:[],subjects:[],items:[],exams:[],sessions:[],tasks:[],reviews:[],annotations:[],events:[],schedule:A({blocks:[],plan:[],days:[]}),dailyActivities:[],dailyLogs:[],dailyLogMap:new Map,calCtrl:null})}async function Z(e,t){let n=t.session.user.id,r=0,a=(e,t)=>e.catch(()=>(r++,t)),[s,c,u,f,v,y,x,C,D,k,j,M,ne,N,P]=await Promise.all([a(i(n),null),a(o(),null),a(w(),[]),a(g(),[]),a(h(),[]),a(T(),[]),a(m(),[]),a(_(),[]),a(te(),[]),a(p(),[]),a(b(),[]),a(l(),[]),a(E(),[]),a(ee(),[]),a(S(),[])]);e.querySelector(`#calendar`)&&(s?.display_name&&(e.querySelector(`#user-name`).textContent=s.display_name),Fe(e,t,r),t.year=c,t.semesters=c?await d(c.id).catch(()=>[]):[],t.subjects=u,t.items=f,t.exams=v,t.sessions=y,t.tasks=x,t.reviews=C,t.annotations=D,t.events=k.map(ue),t.schedule=A({blocks:j,plan:M,days:ne}),t.dailyActivities=N,t.dailyLogs=P,t.dailyLogMap=O(P),t.selectedSemesterId===`all`&&t.semesters.length===1&&(t.selectedSemesterId=t.semesters[0].id),Le(e,t),Re(e,t),ze(e,t),Be(e,t),Q(e,t),t.calCtrl?t.calCtrl.refresh():t.calCtrl=De(e.querySelector(`#calendar`),{initialDate:t.selectedDate,getDayMeta:e=>Ie(e,t),getPeriods:()=>t.events,onSelect:n=>{t.selectedDate=n,$(e,t)},onChange:async n=>{try{return await n()}finally{await Z(e,t)}}}),$(e,t))}var Ne=`sm-last-backup`,Pe=14;function Fe(e,t,n){let r=e.querySelector(`#home-notice`);if(!r)return;if(n){r.hidden=!1,r.innerHTML=`<span>⚠️ Alcuni dati non si sono caricati: controlla la connessione.</span>
      <button type="button" class="ghost" id="home-retry">Riprova</button>`,r.querySelector(`#home-retry`).addEventListener(`click`,()=>Z(e,t));return}let i=localStorage.getItem(Ne),a=i?Math.floor((Date.now()-new Date(i).getTime())/864e5):null;a!==null&&a<Pe?(r.hidden=!0,r.innerHTML=``):(r.hidden=!1,r.innerHTML=`<span>💾 ${a===null?`Da questo dispositivo non hai ancora fatto un backup.`:`L’ultimo backup è di ${a} giorni fa.`}</span>
    <a href="#impostazioni" class="home-notice-link">Fai un backup</a>`)}function Ie(e,t){let n=t.events.filter(t=>t.start_date<=e&&t.end_date>=e),r=n.filter(e=>e.kind===`holiday`),i=n.filter(e=>e.kind!==`holiday`),a=[];for(let n of t.exams)for(let t of n.exam_appointments||[])t.exam_date===e&&a.push({examId:n.id,examTitle:n.title,color:n.subjects?.color||`#ff5a5f`,label:t.label,time:t.exam_time,location:t.location,outcome:t.outcome});return{periods:n,holidays:r,events:i,exams:a,plannedSessions:t.sessions.filter(t=>t.status===`planned`&&t.planned_date===e),completedSessions:t.sessions.filter(t=>t.status===`completed`&&N(t.ended_at||t.started_at||t.created_at)===e),reviews:t.reviews.filter(t=>t.due_date===e),tasks:t.tasks.filter(t=>t.due_date===e),annotations:t.annotations.filter(t=>t.note_date===e),lessons:t.schedule.blocksOn(e).filter(e=>!r.length||!e.subject_id||e.is_study),dailyActivities:t.dailyActivities.filter(n=>k(n,e)||D(t.dailyLogMap,n.id,e))}}function Le(e,t){let n=e.querySelector(`#year`),r=e.querySelector(`#semester-wrap`);n&&r&&(t.year?(n.textContent=`Anno accademico ${t.year.label}`,t.semesters.length>1?(r.innerHTML=`
      <select id="home-sem-select" aria-label="Filtra semestre">
        <option value="all" ${t.selectedSemesterId===`all`?`selected`:``}>Tutti i semestri</option>
        ${t.semesters.map(e=>`<option value="${e.id}" ${e.id===t.selectedSemesterId?`selected`:``}>${a(e.name)}</option>`).join(``)}
      </select>
    `,r.querySelector(`#home-sem-select`).addEventListener(`change`,n=>{t.selectedSemesterId=n.target.value,Re(e,t)})):r.innerHTML=t.semesters.length===1?`<span class="muted">${a(t.semesters[0].name)}</span>`:``):(r.innerHTML=``,n.innerHTML=`<button type="button" class="ghost" id="create-year">Crea anno accademico 2026/2027</button>`,n.querySelector(`#create-year`).addEventListener(`click`,async()=>{try{await v(`2026/2027`,!0)}catch(e){n.textContent=`Errore: `+e.message;return}Z(e,t)})))}function Re(e,t){let n=e.querySelector(`#home-stats`);if(!n)return;let r=t.selectedSemesterId===`all`?t.subjects:t.subjects.filter(e=>e.semester_id===t.selectedSemesterId),i=new Set(r.map(e=>e.id)),a=t.sessions.filter(e=>e.status===`completed`&&(t.selectedSemesterId===`all`||!e.subject_id||i.has(e.subject_id))),o=a.reduce((e,t)=>e+(t.duration_minutes||0),0),s=r.map(e=>j(M(t.items.filter(t=>t.subject_id===e.id)))).filter(e=>e!=null),c=s.length?Math.round(s.reduce((e,t)=>e+t,0)/s.length):0,l=t.tasks.filter(e=>t.selectedSemesterId===`all`||!e.subject_id||i.has(e.subject_id)),u=l.filter(e=>e.is_done).length,d=Y(),f=t.reviews.filter(e=>e.status===`pending`&&e.due_date<d&&(t.selectedSemesterId===`all`||!e.program_items?.subject_id||i.has(e.program_items.subject_id))).length;n.innerHTML=`
    <span><strong>${je(o)}</strong> studiate</span>
    <span><strong>${c}%</strong> programma</span>
    <span><strong>${u}/${l.length}</strong> cose da fare</span>
    <span><strong class="${f?`home-warn`:``}">${f}</strong> ripassi in ritardo</span>
    <span><strong>${a.length}</strong> sessioni</span>
  `}function ze(e,t){let r=e.querySelector(`#home-daily`);if(!r)return;let i=Y(),o=t.dailyActivities.filter(e=>k(e,i)),s=o.filter(e=>D(t.dailyLogMap,e.id,i)).length,c=o.length?Math.round(s/o.length*100):0;r.innerHTML=`
    <div class="home-ov-head">
      <h3>Attività giornaliere</h3>
      <div class="bento-daily-meta">
        <span class="badge">${s}/${o.length}</span>
        <a class="home-ov-link" href="#attivita-giornaliere">Gestisci ›</a>
      </div>
    </div>
    <div class="bento-progress-track">
      <div class="bento-progress-fill" style="width:${c}%"></div>
    </div>
    ${o.length?`<ul class="bento-daily-list">
            ${o.map(e=>{let n=D(t.dailyLogMap,e.id,i);return`
                  <li class="bento-daily-item${n?` done`:``}">
                    <label>
                      <input type="checkbox" data-home-daily="${e.id}" ${n?`checked`:``} />
                      <span class="dot" style="background:${a(e.color||`#7fd6a0`)}"></span>
                      <span class="bento-daily-title">${a(e.title)}</span>
                    </label>
                  </li>
                `}).join(``)}
          </ul>`:`<p class="muted home-ov-empty">Nessuna attività programmata per oggi.</p>`}
  `,r.querySelectorAll(`[data-home-daily]`).forEach(r=>r.addEventListener(`change`,async()=>{try{await n(r.dataset.homeDaily,i,r.checked),await Z(e,t)}catch(e){P(`Errore: `+e.message)}}))}function Be(e,t){let n=e.querySelector(`#home-upcoming`);if(!n)return;let r=Y(),i=new Date(r+`T12:00:00`),o=[];for(let e of t.exams)if(e.status!==`passed`){for(let t of e.exam_appointments||[])if(t.outcome===`scheduled`&&t.exam_date>=r){let n=Math.round((new Date(t.exam_date+`T12:00:00`)-i)/864e5);o.push({title:e.title,label:t.label,date:t.exam_date,days:n,color:e.subjects?.color||`#ff5a5f`})}}o.sort((e,t)=>e.date.localeCompare(t.date));let s=t.sessions.filter(e=>e.status===`planned`&&(!e.planned_date||e.planned_date>=r)).sort((e,t)=>(e.planned_date||`9`).localeCompare(t.planned_date||`9`)).slice(0,3),c=t.tasks.filter(e=>!e.is_done).sort((e,t)=>(e.due_date||`9`).localeCompare(t.due_date||`9`)).slice(0,3);n.innerHTML=`
    <div class="home-ov-grid">
      <div class="home-ov-col">
        <div class="home-ov-head">
          <h3>Prossimi esami</h3>
          <a href="#esami" class="home-ov-link">Apri ›</a>
        </div>
        ${o.length?`<div class="home-ov-list">
                ${o.slice(0,3).map(e=>`
                  <div class="home-ov-item">
                    <span class="dot" style="background:${a(e.color)}"></span>
                    <div class="home-ov-main">
                      <strong>${a(e.title)}</strong>
                      <small class="muted">${a(e.label)} · ${X(e.date)}</small>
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
                    <span class="dot" style="background:${a(e.subjects?.color||`#4f8cff`)}"></span>
                    <div class="home-ov-main">
                      <strong>${a(e.subjects?.name||`Sessione`)}</strong>
                      ${e.notes?`<small class="muted">${a(e.notes)}</small>`:``}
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
                    <span class="dot" style="background:${a(e.subjects?.color||`#ffa545`)}"></span>
                    <div class="home-ov-main">
                      <strong>${a(e.title)}</strong>
                      ${e.subjects?`<small class="muted">${a(e.subjects.name)}</small>`:``}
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
                  <div class="home-ann-item" style="--c:${a(e.subjects?.color||`#ffd23f`)}">
                    <div class="home-ann-meta">
                      <span class="dot" style="background:${a(e.subjects?.color||`#ffd23f`)}"></span>
                      <strong>${a(e.subjects?.name||`Generale`)}</strong>
                      ${e.program_items?.title?`<span class="badge">${a(e.program_items.title)}</span>`:``}
                      <span class="muted">${X(e.note_date)}</span>
                      <span class="set-spacer"></span>
                      <button type="button" class="ghost day-mini-btn" data-home-resolve="${e.id}">Risolvi</button>
                      <button type="button" class="ghost day-mini-btn" data-home-edit-ann="${e.id}" aria-label="Modifica">✎</button>
                    </div>
                    ${t.editingAnn?.location===`home`&&t.editingAnn?.id===e.id?R(t.editingAnn,t.subjects,t.items,`home-ann-edit-form`):`<p class="home-ann-text">${a(L(e.content))}</p>`}
                  </div>`).join(``)}
              </div>`:`<p class="muted home-ov-empty">Nessun punto aperto da approfondire.</p>`}
      </div>

      <div class="home-ann-col">
        <h4>Ultime annotazioni</h4>
        ${i.length?`<div class="home-ann-list">
                ${i.map(e=>`
                  <div class="home-ann-item${e.is_resolved?` resolved`:``}" style="--c:${a(e.subjects?.color||`#4f8cff`)}">
                    <div class="home-ann-meta">
                      <span class="dot" style="background:${a(e.subjects?.color||`#4f8cff`)}"></span>
                      <strong>${a(e.subjects?.name||`Generale`)}</strong>
                      <span class="badge">${a(oe[e.kind]||`Nota`)}</span>
                      ${e.program_items?.title?`<span class="badge">${a(e.program_items.title)}</span>`:``}
                      <span class="muted">${X(e.note_date)}</span>
                      <span class="set-spacer"></span>
                      <button type="button" class="ghost day-mini-btn" data-home-edit-ann="${e.id}" aria-label="Modifica">✎</button>
                    </div>
                    ${t.editingAnn?.location===`home`&&t.editingAnn?.id===e.id?R(t.editingAnn,t.subjects,t.items,`home-ann-edit-form`):`<p class="home-ann-text">${a(L(e.content))}</p>`}
                  </div>`).join(``)}
              </div>`:`<p class="muted home-ov-empty">Ancora nessuna annotazione salvata.</p>`}
      </div>
    </div>
  `,n.querySelectorAll(`.home-ann-text`).forEach(e=>{if(e.scrollHeight<=e.clientHeight+1)return;let t=document.createElement(`button`);t.type=`button`,t.className=`home-ann-more`,t.textContent=`Mostra tutto`,t.addEventListener(`click`,()=>{t.textContent=e.classList.toggle(`expanded`)?`Mostra meno`:`Mostra tutto`}),e.after(t)}),n.querySelectorAll(`[data-home-resolve]`).forEach(n=>n.addEventListener(`click`,async()=>{try{await c(n.dataset.homeResolve,{is_resolved:!0}),await Z(e,t)}catch(e){P(`Errore: `+e.message)}})),n.querySelectorAll(`[data-home-edit-ann]`).forEach(r=>r.addEventListener(`click`,()=>{let i=t.annotations.find(e=>e.id===r.dataset.homeEditAnn);i&&(t.editingAnn=t.editingAnn?.location===`home`&&t.editingAnn?.id===i.id?null:ie(i,{location:`home`}),Q(e,t),n.querySelector(`#home-ann-edit-form textarea`)?.focus())})),t.editingAnn?.location===`home`&&ae(n.querySelector(`#home-ann-edit-form`),t.editingAnn,{onSubjectChange:()=>Q(e,t),onCancel:()=>{t.editingAnn=null,Q(e,t)},onSave:async(n,r)=>{try{await c(n,r),t.editingAnn=null,await Z(e,t)}catch(e){P(`Errore: `+e.message)}}})}function $(e,i){let o=e.querySelector(`#day-detail`);if(!o)return;let s=i.selectedDate,l=Y(),d=Ie(s,i),p=d.annotations,m=[...s===l?i.reviews.filter(e=>e.status===`pending`&&e.due_date<l):[],...d.reviews],h=[...s===l?i.tasks.filter(e=>!e.is_done&&e.due_date&&e.due_date<l).sort((e,t)=>e.due_date.localeCompare(t.due_date)):[],...d.tasks],g=![d.exams,d.periods,d.lessons,d.plannedSessions,h,m,d.completedSessions,s===l?[]:d.dailyActivities].some(e=>e.length),_=i.dayNoteSubjectId?i.items.filter(e=>e.subject_id===i.dayNoteSubjectId):[];o.innerHTML=`
    <div class="day-head">
      <div class="day-head-info">
        <h3>${s===l?`Oggi · `:``}${a(ke(s))}</h3>
        ${d.periods.length?`<div class="day-period-badges">
                ${d.periods.map(e=>`<span class="badge" style="border-color:${a(e.color)}; color:${a(e.color)}">${a(e.title)}</span>`).join(``)}
              </div>`:``}
      </div>
    </div>

    <div class="day-sections">
      ${g?`<p class="muted day-empty">Niente in programma per questa giornata.</p>`:``}
      ${d.exams.length||d.periods.length?`<div class="day-block">
        <h4>Impegni ed esami</h4>
        <ul class="day-list">
                ${d.exams.map(e=>`
                  <li class="day-exam-item" style="--c:${a(e.color)}">
                    <strong>Esame: ${a(e.examTitle)}</strong> (${a(e.label)}${e.time?` · ${e.time.slice(0,5)}`:``}${e.location?` · ${a(e.location)}`:``})
                    <a href="#esami">Apri</a>
                  </li>
                `).join(``)}
                ${d.periods.map(e=>`
                  <li>
                    <span class="dot day-inline-dot" style="background:${a(e.color)}"></span>
                    <strong>${a(e.title)}</strong>
                    <span class="muted">(${X(e.start_date)}${e.end_date===e.start_date?``:` → ${X(e.end_date)}`})</span>
                    ${e.noteText?`<span class="muted">· ${a(e.noteText)}</span>`:``}
                  </li>
                `).join(``)}
              </ul>
      </div>`:``}
      ${d.lessons.length?`<div class="day-block">
        <h4>Orario</h4>
        <div class="day-timetable">
          ${d.lessons.map(e=>`
            <span class="day-tt-pill" style="border-left:4px solid ${a(e.color)}">
              <strong>${Ae(e.start_minutes)}–${Ae(e.end_minutes)}</strong> ${a(e.title)}
            </span>
          `).join(``)}
        </div>
      </div>`:``}
      ${d.plannedSessions.length?`<div class="day-block">
        <h4>Sessioni programmate</h4>
        <ul class="day-list">
                ${d.plannedSessions.map(e=>`
                  <li>
                    <strong>${a(e.subjects?.name||`Sessione di studio`)}</strong>
                    ${e.planned_start?`· ${e.planned_start.slice(0,5)}`:``}
                    ${e.notes?`<span class="muted">· ${a(e.notes)}</span>`:``}
                    <a href="#sessioni">Vai a Sessioni</a>
                  </li>
                `).join(``)}
              </ul>
      </div>`:``}
      ${h.length?`<div class="day-block">
        <h4>Attività da completare</h4>
        <ul class="day-list">
                ${h.map(e=>`
                  <li class="day-check-item${e.is_done?` done`:``}">
                    <label>
                      <input type="checkbox" data-day-task="${e.id}" ${e.is_done?`checked`:``} />
                      <span>${a(e.title)}</span>
                      ${e.subjects?`<small class="muted">(${a(e.subjects.name)})</small>`:``}
                      ${!e.is_done&&e.due_date<l?`<small class="badge badge-late">Scaduta · ${X(e.due_date)}</small>`:``}
                    </label>
                  </li>
                `).join(``)}
              </ul>
      </div>`:``}
      ${m.length?`<div class="day-block">
        <h4>Ripassi previsti</h4>
        <ul class="day-list">
                ${m.map(e=>{let t=e.status===`pending`&&e.due_date<l;return`
                      <li class="${t?`day-overdue`:``}">
                        <strong>${a(e.program_items?.title||`Argomento`)}</strong>
                        ${e.program_items?.subjects?`<span class="muted">· ${a(e.program_items.subjects.name)}</span>`:``}
                        <span class="badge">${t?`In ritardo`:e.status===`completed`?`Svolto`:`Previsto`}</span>
                        <a href="#ripassi">Apri</a>
                      </li>
                    `}).join(``)}
              </ul>
      </div>`:``}
      ${d.completedSessions.length?`<div class="day-block">
        <h4>Sessioni effettivamente svolte</h4>
        <ul class="day-list">
                ${d.completedSessions.map(e=>`
                  <li>
                    <strong>${a(e.subjects?.name||`Sessione libera`)}</strong> · ${e.duration_minutes} min
                    ${e.comprehension_rating?`· ${e.comprehension_rating}/5`:``}
                    ${e.notes?`<div class="muted">${a(e.notes)}</div>`:``}
                  </li>
                `).join(``)}
              </ul>
      </div>`:``}
      ${s!==l&&d.dailyActivities.length?`<div class="day-block">
        <div class="day-ann-head">
          <h4>Attività giornaliere (${d.dailyActivities.filter(e=>D(i.dailyLogMap,e.id,s)).length}/${d.dailyActivities.length})</h4>
          <a href="#attivita-giornaliere" class="home-ov-link">Gestisci ›</a>
        </div>
        <ul class="day-list">
                ${d.dailyActivities.map(e=>{let t=D(i.dailyLogMap,e.id,s);return`
                      <li class="day-check-item${t?` done`:``}">
                        <label>
                          <input type="checkbox" data-day-daily-act="${e.id}" ${t?`checked`:``} />
                          <span class="dot" style="background:${a(e.color||`#7fd6a0`)}"></span>
                          <span>${a(e.title)}</span>
                        </label>
                      </li>
                    `}).join(``)}
              </ul>
      </div>`:``}
      <div class="day-block day-block-wide day-ann-block">
        <div class="day-ann-head">
          <h4>Annotazioni e cose da approfondire (${p.length})</h4>
          <a href="#annotazioni" class="home-ov-link">Archivio completo ›</a>
        </div>
        ${p.length?`<div class="day-ann-list">
                ${p.map(e=>`
                  <div class="day-ann-item${e.is_resolved?` resolved`:``}" style="--c:${a(e.subjects?.color||`#4f8cff`)}">
                    <div class="day-ann-meta">
                      <span class="dot" style="background:${a(e.subjects?.color||`#4f8cff`)}"></span>
                      <strong>${a(e.subjects?.name||`Generale`)}</strong>
                      <span class="badge">${a(oe[e.kind]||`Nota`)}</span>
                      ${e.program_items?.title?`<span class="badge">${a(e.program_items.title)}</span>`:``}
                      <span class="set-spacer"></span>
                      ${e.kind===`deepen`?`<button type="button" class="ghost day-mini-btn" data-day-resolve="${e.id}" data-resolved="${e.is_resolved?`1`:`0`}">${e.is_resolved?`Risolto ✓`:`Risolvi`}</button>`:``}
                      <button type="button" class="ghost day-mini-btn" data-day-edit-ann="${e.id}" aria-label="Modifica">✎</button>
                      <button type="button" class="ghost day-mini-btn" data-day-del-ann="${e.id}" aria-label="Elimina">✕</button>
                    </div>
                    ${i.editingAnn?.location===`day`&&i.editingAnn?.id===e.id?R(i.editingAnn,i.subjects,i.items,`day-ann-edit-form`):`<p class="day-ann-text">${a(L(e.content))}</p>`}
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
              ${i.subjects.map(e=>`<option value="${e.id}" ${e.id===i.dayNoteSubjectId?`selected`:``}>${a(e.name)}</option>`).join(``)}
            </select>
            <select name="program_item_id" aria-label="Argomento">
              <option value="">Argomento (facoltativo)</option>
              ${_.map(e=>`<option value="${e.id}">${a(e.title)}</option>`).join(``)}
            </select>
          </div>
          <textarea name="content" rows="2" aria-label="Testo dell'annotazione" placeholder="Scrivi un'annotazione della lezione, un dubbio da approfondire o una nota..." required></textarea>
          <div class="row">
            <button type="submit">Salva annotazione</button>
          </div>
        </form>
      </div>
    </div>
  `,o.querySelectorAll(`[data-day-daily-act]`).forEach(t=>t.addEventListener(`change`,async()=>{try{await n(t.dataset.dayDailyAct,s,t.checked),await Z(e,i)}catch(e){P(`Errore: `+e.message)}})),o.querySelectorAll(`[data-day-task]`).forEach(t=>t.addEventListener(`change`,async()=>{let n=t.dataset.dayTask,a=t.checked,o=i.tasks.find(e=>e.id===n);try{await u(n,{is_done:a});for(let e of o?.task_subitems||[])e.is_done!==a&&await r(e.id,{is_done:a});await Z(e,i)}catch(e){P(`Errore: `+e.message)}})),o.querySelectorAll(`[data-day-resolve]`).forEach(t=>t.addEventListener(`click`,async()=>{try{await c(t.dataset.dayResolve,{is_resolved:t.dataset.resolved!==`1`}),await Z(e,i)}catch(e){P(`Errore: `+e.message)}})),o.querySelectorAll(`[data-day-edit-ann]`).forEach(t=>t.addEventListener(`click`,()=>{let n=i.annotations.find(e=>e.id===t.dataset.dayEditAnn);n&&(i.editingAnn=i.editingAnn?.location===`day`&&i.editingAnn?.id===n.id?null:ie(n,{location:`day`}),$(e,i),o.querySelector(`#day-ann-edit-form textarea`)?.focus())})),i.editingAnn?.location===`day`&&ae(o.querySelector(`#day-ann-edit-form`),i.editingAnn,{onSubjectChange:()=>$(e,i),onCancel:()=>{i.editingAnn=null,$(e,i)},onSave:async(t,n)=>{try{await c(t,n),i.editingAnn=null,await Z(e,i)}catch(e){P(`Errore: `+e.message)}}}),o.querySelectorAll(`[data-day-del-ann]`).forEach(n=>n.addEventListener(`click`,async()=>{if(await re(`Eliminare questa annotazione?`))try{await t(n.dataset.dayDelAnn),i.editingAnn?.id===n.dataset.dayDelAnn&&(i.editingAnn=null),await Z(e,i)}catch(e){P(`Errore: `+e.message)}})),o.querySelector(`#day-note-subj`).addEventListener(`change`,t=>{i.dayNoteSubjectId=t.target.value;let n=o.querySelector(`#day-note-form`),r=n.elements.kind.value,a=n.elements.content.value;$(e,i);let s=o.querySelector(`#day-note-form`);s&&(s.elements.kind.value=r,s.elements.content.value=a)}),o.querySelector(`#day-note-form`).addEventListener(`submit`,async t=>{t.preventDefault();let n=t.target;try{await f({note_date:s,kind:n.kind.value,subject_id:n.subject_id.value||null,program_item_id:n.program_item_id.value||null,content:n.content.value.trim()}),await Z(e,i)}catch(e){P(`Errore: `+e.message)}})}export{Me as renderHome};