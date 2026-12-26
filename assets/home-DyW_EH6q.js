import{$t as e,At as t,Ct as n,D as r,K as i,Kt as a,O as o,Ot as s,St as c,Y as l,a as u,bt as d,ct as f,i as p,in as m,it as h,jt as g,lt as _,nt as ee,o as v,on as y,ot as b,qt as x,rt as te,st as S,tt as C,vt as w,wt as T,yt as E}from"./index-CEX9TA-x.js";import{c as D,i as O,s as k}from"./daily-BRyJ3Rvd.js";import{t as A}from"./timetable-CboniiLO.js";import{l as j,r as M}from"./calculations-BiiBCiSM.js";import{a as ne,i as N,n as P,o as F,r as I,t as re}from"./confirm-DPdcaec5.js";import{a as L,i as ie,n as R,r as ae,t as oe}from"./annotations-B7WTUncY.js";var z=[{key:`holiday`,label:`Vacanza`,color:`#c5c9d3`,style:`fill`,hint:`Le lezioni di questi giorni sono sospese.`},{key:`session`,label:`Sessione`,color:`#5fd0d0`,style:`outline`,hint:`Periodo di esami: le lezioni restano in calendario.`},{key:`event`,label:`Impegno`,color:`#b69cff`,style:`outline`,hint:`Viaggi, visite e simili: le lezioni restano in calendario.`}],se=[{key:`outline`,label:`Contorno`},{key:`fill`,label:`Sfondo`},{key:`both`,label:`Contorno e sfondo`},{key:`bar`,label:`Striscia`}],ce=[`#c5c9d3`,`#6fcf97`,`#5fd0d0`,`#b69cff`,`#4f8cff`,`#e0a0dc`,`#ff7b7b`,`#ffa545`,`#ffd23f`],le=60;function B(e){return z.find(t=>t.key===e)||z[2]}function V(e,t){let[n,r,i]=e.split(`-`).map(Number),a=new Date(n,r-1,i+t,12,0,0);return F(a.getFullYear(),a.getMonth(),a.getDate())}function H(e,t){return Math.round((new Date(t+`T12:00:00`)-new Date(e+`T12:00:00`))/864e5)+1}function ue(e){let t=(e.notes||``).match(/^(?:\[color:(#[0-9a-f]{6})\]\s*)?(?:\[type:(session|event)\]\s*)?(?:\[style:(outline|fill|both|bar)\]\s*)?(.*)$/is),n=e.kind===`holiday`?`holiday`:t[2]?.toLowerCase()||(/^sessione/i.test(e.title||``)?`session`:`event`);return{...e,type:n,color:t[1]?.toLowerCase()||B(n).color,style:t[3]?.toLowerCase()||B(n).style,noteText:t[4].trim()}}function de({type:e,color:t,style:n,noteText:r}){return[`[color:${t}]`,e===`holiday`?``:`[type:${e}]`,`[style:${n}]`,r].filter(Boolean).join(` `)}function fe(e,t){return e.type===t.type&&e.color===t.color&&e.style===t.style&&e.title.trim().toLowerCase()===t.title.trim().toLowerCase()}function U(e,t){let n=B(e),r=t.filter(e=>e.type===n.key&&e.title.toLowerCase()===n.label.toLowerCase()).sort((e,t)=>t.created_at.localeCompare(e.created_at))[0];return{color:(r||n).color,style:(r||n).style}}function pe(e,t){return t.filter(t=>t.id!==e.id&&t.type===e.type&&t.title.toLowerCase()===e.title.toLowerCase())}async function me(e){let t=(await b()).map(ue),{start:n,end:r,noteText:i}=e,a=[],s=()=>t.find(t=>t.id!==e.id&&!a.includes(t)&&fe(e,t)&&n<=V(t.end_date,1)&&r>=V(t.start_date,-1));for(let e=s();e;e=s())a.push(e),e.start_date<n&&(n=e.start_date),e.end_date>r&&(r=e.end_date),i||=e.noteText;let c={title:e.title,kind:e.type===`holiday`?`holiday`:`event`,start_date:n,end_date:r,notes:de({...e,noteText:i})},l=e.id||a.shift()?.id;l?await g(l,c):await v(c);for(let e of a)await o(e.id)}function he(e,t,n){let r=[e];if(!n||H(e,t)>6)return r;for(let t=V(e,7);t<=n&&r.length<le;t=V(t,7))r.push(t);return r}async function ge(e,t=[]){let n=H(e.start,e.end)-1,r={...e,title:e.title.trim()||B(e.type).label,noteText:e.noteText.trim()};for(let e of t)await g(e.id,{notes:de({...e,color:r.color,style:r.style})});let i=e.id?[e.start]:he(e.start,e.end,e.repeatUntil);for(let e of i)await me({...r,start:e,end:V(e,n)})}function _e({title:e,kind:t,start_date:n,end_date:r,subject_id:i,notes:a}){return{title:e,kind:t,start_date:n,end_date:r,subject_id:i,notes:a}}async function W(e){return await o(e.id),()=>v(_e(e))}async function ve(e,t){let{id:n,start_date:r,end_date:i}=e;if(r===i)return W(e);let a=()=>g(n,{start_date:r,end_date:i});if(t===r)return await g(n,{start_date:V(t,1)}),a;if(t===i)return await g(n,{end_date:V(t,-1)}),a;let s=await v({..._e(e),start_date:V(t,1)});return await g(n,{end_date:V(t,-1)}),async()=>{await a(),await o(s.id)}}var ye=`draft`,be=3,xe=3,Se=10,Ce=e=>e.style===`outline`||e.style===`both`,we=e=>e.style===`fill`||e.style===`both`,G={session:{label:`Sessioni di studio`,color:`#4f8cff`},review:{label:`Ripassi`,color:`#e0a0dc`},task:{label:`Scadenze`,color:`#ffa545`},lesson:{label:`Orario`,color:`#7fd6a0`},note:{label:`Annotazioni`,color:`#ffd23f`}};function K(e){let[,t,n]=e.split(`-`).map(Number);return`${n} ${I[t-1].slice(0,3).toLowerCase()}`}function q(e,t){let n=H(e,t);return n===1?K(e):`${K(e)} → ${K(t)} · ${n} giorni`}function J(e,t){return e<=t?{start:e,end:t}:{start:t,end:e}}function Te(e){let t=[...e].sort((e,t)=>H(t.start_date,t.end_date)-H(e.start_date,e.end_date)),n=new Map;for(let e of t){let t=[...n].filter(([t])=>t.start_date<=e.end_date&&t.end_date>=e.start_date).map(([,e])=>e),r=0;for(;t.includes(r);)r++;n.set(e,r)}return n}function Ee(e,t){let n=[],r=new Map;e.forEach((e,i)=>{for(let a of e?.periods||[]){let o=e?.iso===a.start_date||e?.iso===t;if(a.style!==`bar`&&!r.has(a.id)&&!o)continue;if(r.has(a.id)){r.get(a.id).to=i;continue}let s={id:a.id,title:a.title,color:a.color,name:a.style!==`bar`,from:i,to:i,start:a.start_date,end:a.end_date};r.set(a.id,s),n.push(s)}}),n.sort((e,t)=>t.to-t.from-(e.to-e.from)||e.from-t.from),e.forEach((e,t)=>{for(let r of e?.meta.exams||[])n.push({exam:!0,title:r.examTitle,color:`#ff5a5f`,from:t,to:t,start:e.iso,end:e.iso})});let i=[];for(let e of n){let t=i.findIndex(t=>t.every(t=>e.to<t.from||e.from>t.to));t<0&&(t=i.push([])-1),i[t].push(e),e.lane=t}return{bars:n,lanes:i.length}}function De(t,{initialDate:n,getDayMeta:r,getPeriods:i,onSelect:a,onChange:o}){let s=new Date,c=F(s.getFullYear(),s.getMonth(),s.getDate()),l=n||c,[u,d]=l.split(`-`).map(Number);d--;let f=null,p=null,m=null,h=null,g=!1;t.innerHTML=`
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
  `;let _=t.querySelector(`.cal-weeks`),ee=t.querySelector(`.cal-outlines`),v=t.querySelector(`.cal-editor`),y=t.querySelector(`.cal-day-periods`);function b(t){let n=[];if(t.plannedSessions.length&&n.push(G.session),t.reviews.length){let e=t.reviews.some(e=>e.due_date<c&&e.status===`pending`);n.push(e?{label:`Ripasso in ritardo`,color:`#ff3b30`}:G.review)}return t.tasks.length&&n.push(G.task),t.lessons.length&&n.push(G.lesson),t.annotations.length&&n.push(G.note),n.map(t=>`<i style="background:${t.color}" title="${e(t.label)}"></i>`).join(``)}function x(t){if(!t)return`<div class="cal-cell empty"></div>`;let n=[`cal-cell`];t.iso===c&&n.push(`today`),t.iso===l&&n.push(`selected`);let r=t.periods.filter(we).sort((e,t)=>H(e.start_date,e.end_date)-H(t.start_date,t.end_date))[0];return r&&n.push(`filled`),`
      <button type="button" class="${n.join(` `)}" data-date="${t.iso}"${r?` style="--c:${e(r.color)}"`:``}>
        <span class="cal-num">${Number(t.iso.slice(8))}</span>
        <span class="cal-dots">${b(t.meta)}</span>
      </button>`}function te(t,n){let r=[`cal-bar`];t.start===n[t.from].iso&&r.push(`starts`),t.end===n[t.to].iso&&r.push(`ends`),t.exam&&r.push(`exam`),t.name&&r.push(`name`);let i=`--c:${e(t.color)}; grid-column:${t.from+1} / ${t.to+2}; grid-row:${t.lane+1}`;return t.exam?`<span class="${r.join(` `)}" style="${i}">${e(t.title)}</span>`:`<button type="button" class="${r.join(` `)}" style="${i}" data-bar="${e(t.id)}" title="${e(t.title)} (${e(q(t.start,t.end))})">${e(t.title)}</button>`}function S(){let e=i();if(!f)return e;let t={...f,id:ye,title:f.title.trim()||B(f.type).label,start_date:f.start,end_date:f.end};return[...e.filter(e=>e.id!==f.id),t]}function C(){t.querySelector(`.cal-title`).textContent=`${I[d]} ${u}`,t.querySelector(`[data-today]`).hidden=u===s.getFullYear()&&d===s.getMonth();let e=S(),n=F(u,d,1),i=ne(u,d).map(t=>{if(t===null)return null;let n=F(u,d,t);return{iso:n,meta:r(n),periods:e.filter(e=>e.start_date<=n&&e.end_date>=n)}}),a=``;for(let e=0;e<i.length;e+=7){let t=i.slice(e,e+7),{bars:r,lanes:o}=Ee(t,n);a+=`
        <div class="cal-week" style="--lanes:${Math.max(o,2)}">
          ${t.map(x).join(``)}
          <div class="cal-bars">${r.map(e=>te(e,t)).join(``)}</div>
        </div>`}_.innerHTML=a,D(),E(),w()}function w(){let t=f?[]:i().filter(e=>e.start_date<=l&&e.end_date>=l);y.innerHTML=`
      ${t.map(t=>`
        <div class="cal-day-period" style="--c:${e(t.color)}">
          <span><strong>${e(t.title)}</strong> ${e(q(t.start_date,t.end_date))}</span>
          ${t.start_date===t.end_date?``:`<button type="button" class="ghost" data-remove-day="${e(t.id)}">Togli solo il ${e(K(l))}</button>`}
          <button type="button" class="ghost" data-remove="${e(t.id)}">Togli${t.start_date===t.end_date?``:` tutto`}</button>
          <button type="button" class="ghost" data-edit="${e(t.id)}">Modifica</button>
        </div>`).join(``)}
      ${h?`<div class="cal-undo" role="status">${e(h.text)} <button type="button" class="ghost" data-undo>Annulla</button></div>`:``}
    `}async function T(e,t){y.querySelectorAll(`button`).forEach(e=>e.disabled=!0),h=null;try{h={text:e,run:await o(t)}}catch(e){P(`Errore: `+e.message)}w()}function E(){let t=_.getBoundingClientRect();if(!t.width)return;let n=[..._.querySelectorAll(`.cal-week`)].map(e=>[...e.querySelectorAll(`[data-date]`)].map(e=>({iso:e.dataset.date,rect:e.getBoundingClientRect()}))),r=n[0][0].iso,i=n.at(-1).at(-1).iso,a=S().filter(e=>Ce(e)&&e.start_date<=i&&e.end_date>=r),o=``;for(let[r,i]of Te(a)){let a=be-i*xe;for(let i of n){let n=i.filter(e=>e.iso>=r.start_date&&e.iso<=r.end_date);if(!n.length)continue;let[s,c]=[n[0].rect,n.at(-1).rect],l=Math.round(s.left-t.left)-a,u=Math.round(s.top-t.top)-a,d=Math.round(c.right-t.left)+a-l,f=Math.round(s.bottom-t.top)+a-u;o+=`<rect x="${l}" y="${u}" width="${d}" height="${f}" rx="${Se+a}" stroke="${e(r.color)}"${r.id===ye?` class="draft"`:``} />`}}ee.innerHTML=o}function D(){let e=m?.moved?J(m.from,m.to):f;_.style.setProperty(`--range`,f?.color||z[0].color),_.classList.toggle(`picking`,!!f),_.querySelectorAll(`[data-date]`).forEach(t=>{let n=t.dataset.date;t.classList.toggle(`in-range`,!!(e&&n>=e.start&&n<=e.end))})}function O(e,t){Object.assign(f,J(e,t));let n=v.querySelector(`form`);n.elements.start.value=f.start,n.elements.end.value=f.end,N(),C()}function k(e){h=null,f={id:null,type:`holiday`,title:``,noteText:``,repeatUntil:``,applyAll:!1,...U(`holiday`,i()),...e},p=null,M(),C()}function A(){f=null,p=null,v.innerHTML=``,C()}function j(e){let t=i().find(t=>t.id===e);t&&k({id:t.id,type:t.type,title:t.title,color:t.color,style:t.style,noteText:t.noteText,start:t.start_date,end:t.end_date})}function M(){let t=i().find(e=>e.id===f.id),n=t?pe(t,i()).length:0,r=f.id?[]:i().filter(e=>e.end_date>=c);v.innerHTML=`
      <form class="cal-form">
        <div class="cal-form-row">
          <div class="cal-types" role="group" aria-label="Tipo">
            ${z.map(e=>`<button type="button" class="cal-type" data-type="${e.key}" style="--c:${e.color}">${e.label}</button>`).join(``)}
          </div>
          <input type="text" name="title" value="${e(f.title)}" aria-label="Nome" maxlength="80" />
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
          ${n?`<label><input type="checkbox" name="applyAll" /> Stesso aspetto per tutti i «${e(t.title)}» (${n+1})</label>`:``}
        </div>
        <div class="cal-form-row">
          <input type="text" name="noteText" value="${e(f.noteText)}" placeholder="Note (facoltative)" aria-label="Note" />
          ${f.id?`<button type="button" class="ghost cal-delete" data-delete>Elimina</button>`:``}
          <button type="submit" class="cal-save"></button>
        </div>
        <p class="cal-form-msg" role="status"></p>
        ${r.length?`<details class="cal-marked">
                <summary>Già segnati da oggi in poi (${r.length})</summary>
                <div>${r.map(t=>`<button type="button" class="cal-marked-item" data-edit="${e(t.id)}" style="--c:${e(t.color)}"><strong>${e(t.title)}</strong> ${e(q(t.start_date,t.end_date))}</button>`).join(``)}</div>
              </details>`:``}
      </form>
    `,N()}function N(){let e=v.querySelector(`form`),t=B(f.type);e.elements.title.placeholder=`Nome (${t.label})`,e.querySelectorAll(`[data-type]`).forEach(e=>e.setAttribute(`aria-pressed`,e.dataset.type===f.type)),e.style.setProperty(`--c`,f.color),e.elements.color.value=f.color,e.querySelectorAll(`[data-style]`).forEach(e=>e.setAttribute(`aria-pressed`,e.dataset.style===f.style)),e.querySelectorAll(`[data-color]`).forEach(e=>e.setAttribute(`aria-pressed`,e.dataset.color===f.color));let n=H(f.start,f.end),r=e.querySelector(`.cal-save`);if(f.id)r.textContent=`Salva`;else{e.querySelector(`.cal-repeat`).hidden=n>6;let t=he(f.start,f.end,f.repeatUntil).length;r.textContent=t>1?`Segna ${t} settimane`:n===1?`Segna 1 giorno`:`Segna ${n} giorni`}let i=e.querySelector(`.cal-form-msg`);i.classList.remove(`error`),i.textContent=p?`Dal ${K(p)}: ora clicca l'ultimo giorno.`:`${t.hint} Per scegliere le date trascina sui giorni, oppure clicca il primo e l'ultimo.`}async function re(e){let t=v.querySelector(`form`),n=t.querySelectorAll(`button`);n.forEach(e=>e.disabled=!0);try{await e(),A()}catch(e){n.forEach(e=>e.disabled=!1);let r=t.querySelector(`.cal-form-msg`);r.classList.add(`error`),r.textContent=`Errore: `+e.message}}function L(e){return document.elementsFromPoint(e.clientX,e.clientY).find(e=>e.matches(`.cal-cell[data-date]`)&&_.contains(e))?.dataset.date||null}return _.addEventListener(`pointerdown`,e=>{if(g=!1,e.button!==0||e.pointerType!==`mouse`)return;let t=L(e);if(!t)return;m={from:t,to:t,moved:!1};let n=e=>{let t=L(e);t&&t!==m.to&&(m.to=t,m.moved=!0,D())},r=e=>{window.removeEventListener(`pointermove`,n),window.removeEventListener(`pointerup`,r),window.removeEventListener(`pointercancel`,r);let{to:i,moved:a}=m;m=null,a&&(g=!0,e.type===`pointercancel`||t===i&&!f?D():f?(p=null,O(t,i)):k(J(t,i)))};window.addEventListener(`pointermove`,n),window.addEventListener(`pointerup`,r),window.addEventListener(`pointercancel`,r)}),_.addEventListener(`click`,e=>{let t=g&&e.detail>0;if(g=!1,t)return;let n=e.target.closest(`[data-bar]`);if(n){j(n.dataset.bar);return}let r=e.target.closest(`[data-date]`)?.dataset.date;if(r){if(f){let e=p;p=e?null:r,O(e||r,r)}else l=r,h=null,C(),a(l)}}),y.addEventListener(`click`,async e=>{let t=e.target.closest(`button`);if(!t)return;if(`undo`in t.dataset){let{run:e}=h;h=null,t.disabled=!0;try{await o(e)}catch(e){P(`Errore: `+e.message)}w();return}let{remove:n,removeDay:r,edit:a}=t.dataset;if(a){j(a);return}let s=i().find(e=>e.id===(n||r));if(!s)return;let c=l;n?T(`«${s.title}» rimosso dal calendario.`,()=>W(s)):T(`${K(c)} tolto da «${s.title}».`,()=>ve(s,c))}),t.querySelector(`.cal-head`).addEventListener(`click`,e=>{if(e.target.closest(`[data-new-period]`)){f?A():k({start:l,end:l});return}if(e.target.closest(`[data-today]`)){u=s.getFullYear(),d=s.getMonth(),l=c,C(),a(l);return}let t=e.target.closest(`[data-nav]`);if(!t)return;let n=new Date(u,d+Number(t.dataset.nav),1);u=n.getFullYear(),d=n.getMonth(),C()}),v.addEventListener(`click`,e=>{let t=e.target.closest(`button`);if(t&&f){if(`close`in t.dataset)A();else if(t.dataset.edit){let e=i().find(e=>e.id===t.dataset.edit);if(!e)return;u=Number(e.start_date.slice(0,4)),d=Number(e.start_date.slice(5,7))-1,j(e.id)}else if(t.dataset.type){let e=B(t.dataset.type),n=U(f.type,i());f.color===n.color&&f.style===n.style&&Object.assign(f,U(e.key,i())),f.type=e.key,N(),C()}else if(t.dataset.color)f.color=t.dataset.color,N(),C();else if(t.dataset.style)f.style=t.dataset.style,N(),C();else if(`delete`in t.dataset){let e=i().find(e=>e.id===f.id);if(!e)return;A(),T(`«${e.title}» rimosso dal calendario.`,()=>W(e))}}}),v.addEventListener(`input`,e=>{let{name:t,value:n}=e.target;t===`noteText`&&(f.noteText=n),(t===`title`||t===`color`)&&(f[t]=n,t===`color`&&N(),C())}),v.addEventListener(`change`,e=>{let{name:t,value:n}=e.target;t===`applyAll`?f.applyAll=e.target.checked:t===`repeatUntil`?(f.repeatUntil=n,N()):t===`start`&&n?(p=null,O(n,n>f.end?n:f.end)):t===`end`&&n&&(p=null,O(n<f.start?n:f.start,n))}),v.addEventListener(`submit`,e=>{e.preventDefault();let t={...f},n=i().find(e=>e.id===f.id),r=n&&f.applyAll?pe(n,i()):[];re(()=>o(()=>ge(t,r)))}),t.addEventListener(`keydown`,e=>{e.key===`Escape`&&f&&A()}),C(),new ResizeObserver(E).observe(_),{refresh:C}}var Oe=[`domenica`,`lunedì`,`martedì`,`mercoledì`,`giovedì`,`venerdì`,`sabato`];function Y(){let e=new Date;return F(e.getFullYear(),e.getMonth(),e.getDate())}function ke(e){let[t,n,r]=e.split(`-`).map(Number);return`${Oe[new Date(t,n-1,r,12,0,0).getDay()]} ${r} ${I[n-1].toLowerCase()} ${t}`}function X(e){if(!e)return``;let[t,n,r]=e.slice(0,10).split(`-`).map(Number);return!t||!n||!r?e:`${r} ${I[n-1].slice(0,3).toLowerCase()}`}function Ae(e){return`${String(Math.floor(e/60)).padStart(2,`0`)}:${String(e%60).padStart(2,`0`)}`}function je(e){if(!e)return`0 h`;let t=e/60;return t>=10?`${Math.round(t)} h`:`${t.toFixed(1).replace(/\.0$/,``)} h`}async function Me(e,t){let n=Y();m(y());let[,r,i]=n.split(`-`).map(Number);e.innerHTML=`
    <main class="home">
      <div class="bento-grid">
        <section class="card bento-hero">
          <div class="bento-hero-inner">
            <div class="bento-hero-left">
              <div class="bento-date-badge">${I[r-1].slice(0,3).toUpperCase()} <span>${i}</span></div>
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
  `,e.querySelector(`#user-name`).textContent=t.user.email.split(`@`)[0],await Z(e,{session:t,selectedDate:n,selectedSemesterId:`all`,dayNoteSubjectId:``,editingAnn:null,year:null,semesters:[],subjects:[],items:[],exams:[],sessions:[],tasks:[],reviews:[],annotations:[],events:[],schedule:A({blocks:[],plan:[],days:[]}),dailyActivities:[],dailyLogs:[],dailyLogMap:new Map,calCtrl:null})}async function Z(e,t){let r=t.session.user.id,a=0,o=(e,t)=>e.catch(()=>(a++,t)),[s,u,p,m,g,v,y,x,D,k,j,M,ne,N,P]=await Promise.all([o(l(r),null),o(i(),null),o(ee(),[]),o(C(),[]),o(_(),[]),o(d(),[]),o(c(),[]),o(w(),[]),o(h(),[]),o(b(),[]),o(te(),[]),o(T(),[]),o(n(),[]),o(S(),[]),o(f(),[])]);e.querySelector(`#calendar`)&&(s?.display_name&&(e.querySelector(`#user-name`).textContent=s.display_name),Fe(e,t,a),t.year=u,t.semesters=u?await E(u.id).catch(()=>[]):[],t.subjects=p,t.items=m,t.exams=g,t.sessions=v,t.tasks=y,t.reviews=x,t.annotations=D,t.events=k.map(ue),t.schedule=A({blocks:j,plan:M,days:ne}),t.dailyActivities=N,t.dailyLogs=P,t.dailyLogMap=O(P),t.selectedSemesterId===`all`&&t.semesters.length===1&&(t.selectedSemesterId=t.semesters[0].id),Le(e,t),Re(e,t),ze(e,t),Be(e,t),Q(e,t),t.calCtrl?t.calCtrl.refresh():t.calCtrl=De(e.querySelector(`#calendar`),{initialDate:t.selectedDate,getDayMeta:e=>Ie(e,t),getPeriods:()=>t.events,onSelect:n=>{t.selectedDate=n,$(e,t)},onChange:async n=>{try{return await n()}finally{await Z(e,t)}}}),$(e,t))}var Ne=`sm-last-backup`,Pe=14;function Fe(e,t,n){let r=e.querySelector(`#home-notice`);if(!r)return;if(n){r.hidden=!1,r.innerHTML=`<span>⚠️ Alcuni dati non si sono caricati: controlla la connessione.</span>
      <button type="button" class="ghost" id="home-retry">Riprova</button>`,r.querySelector(`#home-retry`).addEventListener(`click`,()=>Z(e,t));return}let i=localStorage.getItem(Ne),a=i?Math.floor((Date.now()-new Date(i).getTime())/864e5):null;a!==null&&a<Pe?(r.hidden=!0,r.innerHTML=``):(r.hidden=!1,r.innerHTML=`<span>💾 ${a===null?`Da questo dispositivo non hai ancora fatto un backup.`:`L’ultimo backup è di ${a} giorni fa.`}</span>
    <a href="#impostazioni" class="home-notice-link">Fai un backup</a>`)}function Ie(e,t){let n=t.events.filter(t=>t.start_date<=e&&t.end_date>=e),r=n.filter(e=>e.kind===`holiday`),i=n.filter(e=>e.kind!==`holiday`),a=[];for(let n of t.exams)for(let t of n.exam_appointments||[])t.exam_date===e&&a.push({examId:n.id,examTitle:n.title,color:n.subjects?.color||`#ff5a5f`,label:t.label,time:t.exam_time,location:t.location,outcome:t.outcome});return{periods:n,holidays:r,events:i,exams:a,plannedSessions:t.sessions.filter(t=>t.status===`planned`&&t.planned_date===e),completedSessions:t.sessions.filter(t=>t.status===`completed`&&N(t.ended_at||t.started_at||t.created_at)===e),reviews:t.reviews.filter(t=>t.due_date===e),tasks:t.tasks.filter(t=>t.due_date===e),annotations:t.annotations.filter(t=>t.note_date===e),lessons:t.schedule.blocksOn(e).filter(e=>!r.length||!e.subject_id||e.is_study),dailyActivities:t.dailyActivities.filter(n=>k(n,e)||D(t.dailyLogMap,n.id,e))}}function Le(t,n){let r=t.querySelector(`#year`),i=t.querySelector(`#semester-wrap`);r&&i&&(n.year?(r.textContent=`Anno accademico ${n.year.label}`,n.semesters.length>1?(i.innerHTML=`
      <select id="home-sem-select" aria-label="Filtra semestre">
        <option value="all" ${n.selectedSemesterId===`all`?`selected`:``}>Tutti i semestri</option>
        ${n.semesters.map(t=>`<option value="${t.id}" ${t.id===n.selectedSemesterId?`selected`:``}>${e(t.name)}</option>`).join(``)}
      </select>
    `,i.querySelector(`#home-sem-select`).addEventListener(`change`,e=>{n.selectedSemesterId=e.target.value,Re(t,n)})):i.innerHTML=n.semesters.length===1?`<span class="muted">${e(n.semesters[0].name)}</span>`:``):(i.innerHTML=``,r.innerHTML=`<button type="button" class="ghost" id="create-year">Crea anno accademico 2026/2027</button>`,r.querySelector(`#create-year`).addEventListener(`click`,async()=>{try{await p(`2026/2027`,!0)}catch(e){r.textContent=`Errore: `+e.message;return}Z(t,n)})))}function Re(e,t){let n=e.querySelector(`#home-stats`);if(!n)return;let r=t.selectedSemesterId===`all`?t.subjects:t.subjects.filter(e=>e.semester_id===t.selectedSemesterId),i=new Set(r.map(e=>e.id)),a=t.sessions.filter(e=>e.status===`completed`&&(t.selectedSemesterId===`all`||!e.subject_id||i.has(e.subject_id))),o=a.reduce((e,t)=>e+(t.duration_minutes||0),0),s=r.map(e=>j(M(t.items.filter(t=>t.subject_id===e.id)))).filter(e=>e!=null),c=s.length?Math.round(s.reduce((e,t)=>e+t,0)/s.length):0,l=t.tasks.filter(e=>t.selectedSemesterId===`all`||!e.subject_id||i.has(e.subject_id)),u=l.filter(e=>e.is_done).length,d=Y(),f=t.reviews.filter(e=>e.status===`pending`&&e.due_date<d&&(t.selectedSemesterId===`all`||!e.program_items?.subject_id||i.has(e.program_items.subject_id))).length;n.innerHTML=`
    <span><strong>${je(o)}</strong> studiate</span>
    <span><strong>${c}%</strong> programma</span>
    <span><strong>${u}/${l.length}</strong> cose da fare</span>
    <span><strong class="${f?`home-warn`:``}">${f}</strong> ripassi in ritardo</span>
    <span><strong>${a.length}</strong> sessioni</span>
  `}function ze(t,n){let r=t.querySelector(`#home-daily`);if(!r)return;let i=Y(),a=n.dailyActivities.filter(e=>k(e,i)),o=a.filter(e=>D(n.dailyLogMap,e.id,i)).length,c=a.length?Math.round(o/a.length*100):0;r.innerHTML=`
    <div class="home-ov-head">
      <h3>Attività giornaliere</h3>
      <div class="bento-daily-meta">
        <span class="badge">${o}/${a.length}</span>
        <a class="home-ov-link" href="#attivita-giornaliere">Gestisci ›</a>
      </div>
    </div>
    <div class="bento-progress-track">
      <div class="bento-progress-fill" style="width:${c}%"></div>
    </div>
    ${a.length?`<ul class="bento-daily-list">
            ${a.map(t=>{let r=D(n.dailyLogMap,t.id,i);return`
                  <li class="bento-daily-item${r?` done`:``}">
                    <label>
                      <input type="checkbox" data-home-daily="${t.id}" ${r?`checked`:``} />
                      <span class="dot" style="background:${e(t.color||`#7fd6a0`)}"></span>
                      <span class="bento-daily-title">${e(t.title)}</span>
                    </label>
                  </li>
                `}).join(``)}
          </ul>`:`<p class="muted home-ov-empty">Nessuna attività programmata per oggi.</p>`}
  `,r.querySelectorAll(`[data-home-daily]`).forEach(e=>e.addEventListener(`change`,async()=>{try{await s(e.dataset.homeDaily,i,e.checked),await Z(t,n)}catch(e){P(`Errore: `+e.message)}}))}function Be(t,n){let r=t.querySelector(`#home-upcoming`);if(!r)return;let i=Y(),a=new Date(i+`T12:00:00`),o=[];for(let e of n.exams)if(e.status!==`passed`){for(let t of e.exam_appointments||[])if(t.outcome===`scheduled`&&t.exam_date>=i){let n=Math.round((new Date(t.exam_date+`T12:00:00`)-a)/864e5);o.push({title:e.title,label:t.label,date:t.exam_date,days:n,color:e.subjects?.color||`#ff5a5f`})}}o.sort((e,t)=>e.date.localeCompare(t.date));let s=n.sessions.filter(e=>e.status===`planned`&&(!e.planned_date||e.planned_date>=i)).sort((e,t)=>(e.planned_date||`9`).localeCompare(t.planned_date||`9`)).slice(0,3),c=n.tasks.filter(e=>!e.is_done).sort((e,t)=>(e.due_date||`9`).localeCompare(t.due_date||`9`)).slice(0,3);r.innerHTML=`
    <div class="home-ov-grid">
      <div class="home-ov-col">
        <div class="home-ov-head">
          <h3>Prossimi esami</h3>
          <a href="#esami" class="home-ov-link">Apri ›</a>
        </div>
        ${o.length?`<div class="home-ov-list">
                ${o.slice(0,3).map(t=>`
                  <div class="home-ov-item">
                    <span class="dot" style="background:${e(t.color)}"></span>
                    <div class="home-ov-main">
                      <strong>${e(t.title)}</strong>
                      <small class="muted">${e(t.label)} · ${X(t.date)}</small>
                    </div>
                    <span class="badge home-ov-badge">${t.days===0?`oggi`:t.days===1?`domani`:`tra ${t.days} g`}</span>
                  </div>`).join(``)}
              </div>`:`<p class="muted home-ov-empty">Nessun appello imminente.</p>`}
      </div>

      <div class="home-ov-col">
        <div class="home-ov-head">
          <h3>Prossime sessioni</h3>
          <a href="#sessioni" class="home-ov-link">Apri ›</a>
        </div>
        ${s.length?`<div class="home-ov-list">
                ${s.map(t=>`
                  <div class="home-ov-item">
                    <span class="dot" style="background:${e(t.subjects?.color||`#4f8cff`)}"></span>
                    <div class="home-ov-main">
                      <strong>${e(t.subjects?.name||`Sessione`)}</strong>
                      ${t.notes?`<small class="muted">${e(t.notes)}</small>`:``}
                    </div>
                    <span class="badge home-ov-badge">${t.planned_date?X(t.planned_date):`Da datare`}</span>
                  </div>`).join(``)}
              </div>`:`<p class="muted home-ov-empty">Nessuna sessione programmata.</p>`}
      </div>

      <div class="home-ov-col">
        <div class="home-ov-head">
          <h3>Attività prioritarie</h3>
          <a href="#cose-da-fare" class="home-ov-link">Apri ›</a>
        </div>
        ${c.length?`<div class="home-ov-list">
                ${c.map(t=>`
                  <div class="home-ov-item">
                    <span class="dot" style="background:${e(t.subjects?.color||`#ffa545`)}"></span>
                    <div class="home-ov-main">
                      <strong>${e(t.title)}</strong>
                      ${t.subjects?`<small class="muted">${e(t.subjects.name)}</small>`:``}
                    </div>
                    ${t.due_date?`<span class="badge home-ov-badge${t.due_date<i?` badge-late`:``}">${t.due_date<i?`Scaduta · `:``}${X(t.due_date)}</span>`:``}
                  </div>`).join(``)}
              </div>`:`<p class="muted home-ov-empty">Nessuna attività aperta.</p>`}
      </div>
    </div>
  `}function Q(n,r){let i=n.querySelector(`#home-annotations`);if(!i)return;let a=r.annotations.filter(e=>e.kind===`deepen`&&!e.is_resolved),o=r.annotations.filter(e=>!(e.kind===`deepen`&&!e.is_resolved)).slice(0,5);i.innerHTML=`
    <div class="home-ov-head home-ann-head">
      <h3>Annotazioni e approfondimenti</h3>
      <a href="#annotazioni" class="home-ov-link">Tutte (${r.annotations.length}) ›</a>
    </div>

    <div class="home-ann-cols">
      <div class="home-ann-col">
        <h4>Da approfondire (${a.length})</h4>
        ${a.length?`<div class="home-ann-list">
                ${a.slice(0,5).map(t=>`
                  <div class="home-ann-item" style="--c:${e(t.subjects?.color||`#ffd23f`)}">
                    <div class="home-ann-meta">
                      <span class="dot" style="background:${e(t.subjects?.color||`#ffd23f`)}"></span>
                      <strong>${e(t.subjects?.name||`Generale`)}</strong>
                      ${t.program_items?.title?`<span class="badge">${e(t.program_items.title)}</span>`:``}
                      <span class="muted">${X(t.note_date)}</span>
                      <span class="set-spacer"></span>
                      <button type="button" class="ghost day-mini-btn" data-home-resolve="${t.id}">Risolvi</button>
                      <button type="button" class="ghost day-mini-btn" data-home-edit-ann="${t.id}" aria-label="Modifica">✎</button>
                    </div>
                    ${r.editingAnn?.location===`home`&&r.editingAnn?.id===t.id?R(r.editingAnn,r.subjects,r.items,`home-ann-edit-form`):`<p class="home-ann-text">${e(L(t.content))}</p>`}
                  </div>`).join(``)}
              </div>`:`<p class="muted home-ov-empty">Nessun punto aperto da approfondire.</p>`}
      </div>

      <div class="home-ann-col">
        <h4>Ultime annotazioni</h4>
        ${o.length?`<div class="home-ann-list">
                ${o.map(t=>`
                  <div class="home-ann-item${t.is_resolved?` resolved`:``}" style="--c:${e(t.subjects?.color||`#4f8cff`)}">
                    <div class="home-ann-meta">
                      <span class="dot" style="background:${e(t.subjects?.color||`#4f8cff`)}"></span>
                      <strong>${e(t.subjects?.name||`Generale`)}</strong>
                      <span class="badge">${e(oe[t.kind]||`Nota`)}</span>
                      ${t.program_items?.title?`<span class="badge">${e(t.program_items.title)}</span>`:``}
                      <span class="muted">${X(t.note_date)}</span>
                      <span class="set-spacer"></span>
                      <button type="button" class="ghost day-mini-btn" data-home-edit-ann="${t.id}" aria-label="Modifica">✎</button>
                    </div>
                    ${r.editingAnn?.location===`home`&&r.editingAnn?.id===t.id?R(r.editingAnn,r.subjects,r.items,`home-ann-edit-form`):`<p class="home-ann-text">${e(L(t.content))}</p>`}
                  </div>`).join(``)}
              </div>`:`<p class="muted home-ov-empty">Ancora nessuna annotazione salvata.</p>`}
      </div>
    </div>
  `,i.querySelectorAll(`.home-ann-text`).forEach(e=>{if(e.scrollHeight<=e.clientHeight+1)return;let t=document.createElement(`button`);t.type=`button`,t.className=`home-ann-more`,t.textContent=`Mostra tutto`,t.addEventListener(`click`,()=>{t.textContent=e.classList.toggle(`expanded`)?`Mostra meno`:`Mostra tutto`}),e.after(t)}),i.querySelectorAll(`[data-home-resolve]`).forEach(e=>e.addEventListener(`click`,async()=>{try{await t(e.dataset.homeResolve,{is_resolved:!0}),await Z(n,r)}catch(e){P(`Errore: `+e.message)}})),i.querySelectorAll(`[data-home-edit-ann]`).forEach(e=>e.addEventListener(`click`,()=>{let t=r.annotations.find(t=>t.id===e.dataset.homeEditAnn);t&&(r.editingAnn=r.editingAnn?.location===`home`&&r.editingAnn?.id===t.id?null:ie(t,{location:`home`}),Q(n,r),i.querySelector(`#home-ann-edit-form textarea`)?.focus())})),r.editingAnn?.location===`home`&&ae(i.querySelector(`#home-ann-edit-form`),r.editingAnn,{onSubjectChange:()=>Q(n,r),onCancel:()=>{r.editingAnn=null,Q(n,r)},onSave:async(e,i)=>{try{await t(e,i),r.editingAnn=null,await Z(n,r)}catch(e){P(`Errore: `+e.message)}}})}function $(n,i){let o=n.querySelector(`#day-detail`);if(!o)return;let c=i.selectedDate,l=Y(),d=Ie(c,i),f=d.annotations,p=[...c===l?i.reviews.filter(e=>e.status===`pending`&&e.due_date<l):[],...d.reviews],m=[...c===l?i.tasks.filter(e=>!e.is_done&&e.due_date&&e.due_date<l).sort((e,t)=>e.due_date.localeCompare(t.due_date)):[],...d.tasks],h=![d.exams,d.periods,d.lessons,d.plannedSessions,m,p,d.completedSessions,c===l?[]:d.dailyActivities].some(e=>e.length),g=i.dayNoteSubjectId?i.items.filter(e=>e.subject_id===i.dayNoteSubjectId):[];o.innerHTML=`
    <div class="day-head">
      <div class="day-head-info">
        <h3>${c===l?`Oggi · `:``}${e(ke(c))}</h3>
        ${d.periods.length?`<div class="day-period-badges">
                ${d.periods.map(t=>`<span class="badge" style="border-color:${e(t.color)}; color:${e(t.color)}">${e(t.title)}</span>`).join(``)}
              </div>`:``}
      </div>
    </div>

    <div class="day-sections">
      ${h?`<p class="muted day-empty">Niente in programma per questa giornata.</p>`:``}
      ${d.exams.length||d.periods.length?`<div class="day-block">
        <h4>Impegni ed esami</h4>
        <ul class="day-list">
                ${d.exams.map(t=>`
                  <li class="day-exam-item" style="--c:${e(t.color)}">
                    <strong>Esame: ${e(t.examTitle)}</strong> (${e(t.label)}${t.time?` · ${t.time.slice(0,5)}`:``}${t.location?` · ${e(t.location)}`:``})
                    <a href="#esami">Apri</a>
                  </li>
                `).join(``)}
                ${d.periods.map(t=>`
                  <li>
                    <span class="dot day-inline-dot" style="background:${e(t.color)}"></span>
                    <strong>${e(t.title)}</strong>
                    <span class="muted">(${X(t.start_date)}${t.end_date===t.start_date?``:` → ${X(t.end_date)}`})</span>
                    ${t.noteText?`<span class="muted">· ${e(t.noteText)}</span>`:``}
                  </li>
                `).join(``)}
              </ul>
      </div>`:``}
      ${d.lessons.length?`<div class="day-block">
        <h4>Orario</h4>
        <div class="day-timetable">
          ${d.lessons.map(t=>`
            <span class="day-tt-pill" style="border-left:4px solid ${e(t.color)}">
              <strong>${Ae(t.start_minutes)}–${Ae(t.end_minutes)}</strong> ${e(t.title)}
            </span>
          `).join(``)}
        </div>
      </div>`:``}
      ${d.plannedSessions.length?`<div class="day-block">
        <h4>Sessioni programmate</h4>
        <ul class="day-list">
                ${d.plannedSessions.map(t=>`
                  <li>
                    <strong>${e(t.subjects?.name||`Sessione di studio`)}</strong>
                    ${t.planned_start?`· ${t.planned_start.slice(0,5)}`:``}
                    ${t.notes?`<span class="muted">· ${e(t.notes)}</span>`:``}
                    <a href="#sessioni">Vai a Sessioni</a>
                  </li>
                `).join(``)}
              </ul>
      </div>`:``}
      ${m.length?`<div class="day-block">
        <h4>Attività da completare</h4>
        <ul class="day-list">
                ${m.map(t=>`
                  <li class="day-check-item${t.is_done?` done`:``}">
                    <label>
                      <input type="checkbox" data-day-task="${t.id}" ${t.is_done?`checked`:``} />
                      <span>${e(t.title)}</span>
                      ${t.subjects?`<small class="muted">(${e(t.subjects.name)})</small>`:``}
                      ${!t.is_done&&t.due_date<l?`<small class="badge badge-late">Scaduta · ${X(t.due_date)}</small>`:``}
                    </label>
                  </li>
                `).join(``)}
              </ul>
      </div>`:``}
      ${p.length?`<div class="day-block">
        <h4>Ripassi previsti</h4>
        <ul class="day-list">
                ${p.map(t=>{let n=t.status===`pending`&&t.due_date<l;return`
                      <li class="${n?`day-overdue`:``}">
                        <strong>${e(t.program_items?.title||`Argomento`)}</strong>
                        ${t.program_items?.subjects?`<span class="muted">· ${e(t.program_items.subjects.name)}</span>`:``}
                        <span class="badge">${n?`In ritardo`:t.status===`completed`?`Svolto`:`Previsto`}</span>
                        <a href="#ripassi">Apri</a>
                      </li>
                    `}).join(``)}
              </ul>
      </div>`:``}
      ${d.completedSessions.length?`<div class="day-block">
        <h4>Sessioni effettivamente svolte</h4>
        <ul class="day-list">
                ${d.completedSessions.map(t=>`
                  <li>
                    <strong>${e(t.subjects?.name||`Sessione libera`)}</strong> · ${t.duration_minutes} min
                    ${t.comprehension_rating?`· ${t.comprehension_rating}/5`:``}
                    ${t.notes?`<div class="muted">${e(t.notes)}</div>`:``}
                  </li>
                `).join(``)}
              </ul>
      </div>`:``}
      ${c!==l&&d.dailyActivities.length?`<div class="day-block">
        <div class="day-ann-head">
          <h4>Attività giornaliere (${d.dailyActivities.filter(e=>D(i.dailyLogMap,e.id,c)).length}/${d.dailyActivities.length})</h4>
          <a href="#attivita-giornaliere" class="home-ov-link">Gestisci ›</a>
        </div>
        <ul class="day-list">
                ${d.dailyActivities.map(t=>{let n=D(i.dailyLogMap,t.id,c);return`
                      <li class="day-check-item${n?` done`:``}">
                        <label>
                          <input type="checkbox" data-day-daily-act="${t.id}" ${n?`checked`:``} />
                          <span class="dot" style="background:${e(t.color||`#7fd6a0`)}"></span>
                          <span>${e(t.title)}</span>
                        </label>
                      </li>
                    `}).join(``)}
              </ul>
      </div>`:``}
      <div class="day-block day-block-wide day-ann-block">
        <div class="day-ann-head">
          <h4>Annotazioni e cose da approfondire (${f.length})</h4>
          <a href="#annotazioni" class="home-ov-link">Archivio completo ›</a>
        </div>
        ${f.length?`<div class="day-ann-list">
                ${f.map(t=>`
                  <div class="day-ann-item${t.is_resolved?` resolved`:``}" style="--c:${e(t.subjects?.color||`#4f8cff`)}">
                    <div class="day-ann-meta">
                      <span class="dot" style="background:${e(t.subjects?.color||`#4f8cff`)}"></span>
                      <strong>${e(t.subjects?.name||`Generale`)}</strong>
                      <span class="badge">${e(oe[t.kind]||`Nota`)}</span>
                      ${t.program_items?.title?`<span class="badge">${e(t.program_items.title)}</span>`:``}
                      <span class="set-spacer"></span>
                      ${t.kind===`deepen`?`<button type="button" class="ghost day-mini-btn" data-day-resolve="${t.id}" data-resolved="${t.is_resolved?`1`:`0`}">${t.is_resolved?`Risolto ✓`:`Risolvi`}</button>`:``}
                      <button type="button" class="ghost day-mini-btn" data-day-edit-ann="${t.id}" aria-label="Modifica">✎</button>
                      <button type="button" class="ghost day-mini-btn" data-day-del-ann="${t.id}" aria-label="Elimina">✕</button>
                    </div>
                    ${i.editingAnn?.location===`day`&&i.editingAnn?.id===t.id?R(i.editingAnn,i.subjects,i.items,`day-ann-edit-form`):`<p class="day-ann-text">${e(L(t.content))}</p>`}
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
              ${i.subjects.map(t=>`<option value="${t.id}" ${t.id===i.dayNoteSubjectId?`selected`:``}>${e(t.name)}</option>`).join(``)}
            </select>
            <select name="program_item_id" aria-label="Argomento">
              <option value="">Argomento (facoltativo)</option>
              ${g.map(t=>`<option value="${t.id}">${e(t.title)}</option>`).join(``)}
            </select>
          </div>
          <textarea name="content" rows="2" aria-label="Testo dell'annotazione" placeholder="Scrivi un'annotazione della lezione, un dubbio da approfondire o una nota..." required></textarea>
          <div class="row">
            <button type="submit">Salva annotazione</button>
          </div>
        </form>
      </div>
    </div>
  `,o.querySelectorAll(`[data-day-daily-act]`).forEach(e=>e.addEventListener(`change`,async()=>{try{await s(e.dataset.dayDailyAct,c,e.checked),await Z(n,i)}catch(e){P(`Errore: `+e.message)}})),o.querySelectorAll(`[data-day-task]`).forEach(e=>e.addEventListener(`change`,async()=>{let t=e.dataset.dayTask,r=e.checked,o=i.tasks.find(e=>e.id===t);try{await a(t,{is_done:r});for(let e of o?.task_subitems||[])e.is_done!==r&&await x(e.id,{is_done:r});await Z(n,i)}catch(e){P(`Errore: `+e.message)}})),o.querySelectorAll(`[data-day-resolve]`).forEach(e=>e.addEventListener(`click`,async()=>{try{await t(e.dataset.dayResolve,{is_resolved:e.dataset.resolved!==`1`}),await Z(n,i)}catch(e){P(`Errore: `+e.message)}})),o.querySelectorAll(`[data-day-edit-ann]`).forEach(e=>e.addEventListener(`click`,()=>{let t=i.annotations.find(t=>t.id===e.dataset.dayEditAnn);t&&(i.editingAnn=i.editingAnn?.location===`day`&&i.editingAnn?.id===t.id?null:ie(t,{location:`day`}),$(n,i),o.querySelector(`#day-ann-edit-form textarea`)?.focus())})),i.editingAnn?.location===`day`&&ae(o.querySelector(`#day-ann-edit-form`),i.editingAnn,{onSubjectChange:()=>$(n,i),onCancel:()=>{i.editingAnn=null,$(n,i)},onSave:async(e,r)=>{try{await t(e,r),i.editingAnn=null,await Z(n,i)}catch(e){P(`Errore: `+e.message)}}}),o.querySelectorAll(`[data-day-del-ann]`).forEach(e=>e.addEventListener(`click`,async()=>{if(await re(`Eliminare questa annotazione?`))try{await r(e.dataset.dayDelAnn),i.editingAnn?.id===e.dataset.dayDelAnn&&(i.editingAnn=null),await Z(n,i)}catch(e){P(`Errore: `+e.message)}})),o.querySelector(`#day-note-subj`).addEventListener(`change`,e=>{i.dayNoteSubjectId=e.target.value;let t=o.querySelector(`#day-note-form`),r=t.elements.kind.value,a=t.elements.content.value;$(n,i);let s=o.querySelector(`#day-note-form`);s&&(s.elements.kind.value=r,s.elements.content.value=a)}),o.querySelector(`#day-note-form`).addEventListener(`submit`,async e=>{e.preventDefault();let t=e.target;try{await u({note_date:c,kind:t.kind.value,subject_id:t.subject_id.value||null,program_item_id:t.program_item_id.value||null,content:t.content.value.trim()}),await Z(n,i)}catch(e){P(`Errore: `+e.message)}})}export{Me as renderHome};