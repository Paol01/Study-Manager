import{$ as e,Bt as t,D as n,Dt as r,E as i,G as a,Ot as o,Qt as s,Tt as c,Vt as l,_t as u,a as d,at as f,bt as p,en as m,et as h,gt as g,ht as ee,i as _,it as v,nt as te,o as y,ot as ne,q as b,qt as x,st as S,tt as C,xt as w,yt as T}from"./index-CBl_CZcr.js";import{c as E,i as D,s as O}from"./daily-BoY2_iSM.js";import{t as k}from"./timetable-Cgu46tBy.js";import{l as A,r as j}from"./calculations-BiiBCiSM.js";import{a as re,i as M,n as N,o as P,r as F,t as ie}from"./confirm-D0ZW_XSU.js";import{a as I,i as ae,n as L,r as oe,t as se}from"./annotations-CqdXdJiB.js";var R=[{key:`holiday`,label:`Vacanza`,color:`#c5c9d3`,style:`fill`,hint:`Le lezioni di questi giorni sono sospese.`},{key:`session`,label:`Sessione`,color:`#5fd0d0`,style:`outline`,hint:`Periodo di esami: le lezioni restano in calendario.`},{key:`event`,label:`Impegno`,color:`#b69cff`,style:`outline`,hint:`Viaggi, visite e simili: le lezioni restano in calendario.`}],ce=[{key:`outline`,label:`Contorno`},{key:`fill`,label:`Sfondo`},{key:`both`,label:`Contorno e sfondo`},{key:`bar`,label:`Striscia`}],le=[`#c5c9d3`,`#6fcf97`,`#5fd0d0`,`#b69cff`,`#4f8cff`,`#e0a0dc`,`#ff7b7b`,`#ffa545`,`#ffd23f`],ue=60;function z(e){return R.find(t=>t.key===e)||R[2]}function B(e,t){let[n,r,i]=e.split(`-`).map(Number),a=new Date(n,r-1,i+t,12,0,0);return P(a.getFullYear(),a.getMonth(),a.getDate())}function V(e,t){return Math.round((new Date(t+`T12:00:00`)-new Date(e+`T12:00:00`))/864e5)+1}function de(e){let t=(e.notes||``).match(/^(?:\[color:(#[0-9a-f]{6})\]\s*)?(?:\[type:(session|event)\]\s*)?(?:\[style:(outline|fill|both|bar)\]\s*)?(.*)$/is),n=e.kind===`holiday`?`holiday`:t[2]?.toLowerCase()||(/^sessione/i.test(e.title||``)?`session`:`event`);return{...e,type:n,color:t[1]?.toLowerCase()||z(n).color,style:t[3]?.toLowerCase()||z(n).style,noteText:t[4].trim()}}function fe({type:e,color:t,style:n,noteText:r}){return[`[color:${t}]`,e===`holiday`?``:`[type:${e}]`,`[style:${n}]`,r].filter(Boolean).join(` `)}function pe(e,t){return e.type===t.type&&e.color===t.color&&e.style===t.style&&e.title.trim().toLowerCase()===t.title.trim().toLowerCase()}function H(e,t){let n=z(e),r=t.filter(e=>e.type===n.key&&e.title.toLowerCase()===n.label.toLowerCase()).sort((e,t)=>t.created_at.localeCompare(e.created_at))[0];return{color:(r||n).color,style:(r||n).style}}function me(e,t){return t.filter(t=>t.id!==e.id&&t.type===e.type&&t.title.toLowerCase()===e.title.toLowerCase())}async function he(e){let t=(await v()).map(de),{start:r,end:i,noteText:a}=e,s=[],c=()=>t.find(t=>t.id!==e.id&&!s.includes(t)&&pe(e,t)&&r<=B(t.end_date,1)&&i>=B(t.start_date,-1));for(let e=c();e;e=c())s.push(e),e.start_date<r&&(r=e.start_date),e.end_date>i&&(i=e.end_date),a||=e.noteText;let l={title:e.title,kind:e.type===`holiday`?`holiday`:`event`,start_date:r,end_date:i,notes:fe({...e,noteText:a})},u=e.id||s.shift()?.id;u?await o(u,l):await y(l);for(let e of s)await n(e.id)}function ge(e,t,n){let r=[e];if(!n||V(e,t)>6)return r;for(let t=B(e,7);t<=n&&r.length<ue;t=B(t,7))r.push(t);return r}async function _e(e,t=[]){let n=V(e.start,e.end)-1,r={...e,title:e.title.trim()||z(e.type).label,noteText:e.noteText.trim()};for(let e of t)await o(e.id,{notes:fe({...e,color:r.color,style:r.style})});let i=e.id?[e.start]:ge(e.start,e.end,e.repeatUntil);for(let e of i)await he({...r,start:e,end:B(e,n)})}function ve({title:e,kind:t,start_date:n,end_date:r,subject_id:i,notes:a}){return{title:e,kind:t,start_date:n,end_date:r,subject_id:i,notes:a}}async function U(e){return await n(e.id),()=>y(ve(e))}async function ye(e,t){let{id:r,start_date:i,end_date:a}=e;if(i===a)return U(e);let s=()=>o(r,{start_date:i,end_date:a});if(t===i)return await o(r,{start_date:B(t,1)}),s;if(t===a)return await o(r,{end_date:B(t,-1)}),s;let c=await y({...ve(e),start_date:B(t,1)});return await o(r,{end_date:B(t,-1)}),async()=>{await s(),await n(c.id)}}var be=`draft`,xe=3,Se=3,Ce=10,we=e=>e.style===`outline`||e.style===`both`,Te=e=>e.style===`fill`||e.style===`both`,W={session:{label:`Sessioni di studio`,color:`#4f8cff`},review:{label:`Ripassi`,color:`#e0a0dc`},task:{label:`Scadenze`,color:`#ffa545`},lesson:{label:`Orario`,color:`#7fd6a0`},note:{label:`Annotazioni`,color:`#ffd23f`}};function G(e){let[,t,n]=e.split(`-`).map(Number);return`${n} ${F[t-1].slice(0,3).toLowerCase()}`}function K(e,t){let n=V(e,t);return n===1?G(e):`${G(e)} → ${G(t)} · ${n} giorni`}function q(e,t){return e<=t?{start:e,end:t}:{start:t,end:e}}function Ee(e){let t=[...e].sort((e,t)=>V(t.start_date,t.end_date)-V(e.start_date,e.end_date)),n=new Map;for(let e of t){let t=[...n].filter(([t])=>t.start_date<=e.end_date&&t.end_date>=e.start_date).map(([,e])=>e),r=0;for(;t.includes(r);)r++;n.set(e,r)}return n}function De(e,t){let n=[],r=new Map;e.forEach((e,i)=>{for(let a of e?.periods||[]){let o=e?.iso===a.start_date||e?.iso===t;if(a.style!==`bar`&&!r.has(a.id)&&!o)continue;if(r.has(a.id)){r.get(a.id).to=i;continue}let s={id:a.id,title:a.title,color:a.color,name:a.style!==`bar`,from:i,to:i,start:a.start_date,end:a.end_date};r.set(a.id,s),n.push(s)}}),n.sort((e,t)=>t.to-t.from-(e.to-e.from)||e.from-t.from),e.forEach((e,t)=>{for(let r of e?.meta.exams||[])n.push({exam:!0,title:r.examTitle,color:`#ff5a5f`,from:t,to:t,start:e.iso,end:e.iso})});let i=[];for(let e of n){let t=i.findIndex(t=>t.every(t=>e.to<t.from||e.from>t.to));t<0&&(t=i.push([])-1),i[t].push(e),e.lane=t}return{bars:n,lanes:i.length}}function Oe(e,{initialDate:t,getDayMeta:n,getPeriods:r,onSelect:i,onChange:a}){let o=new Date,s=P(o.getFullYear(),o.getMonth(),o.getDate()),c=t||s,[l,u]=c.split(`-`).map(Number);u--;let d=null,f=null,p=null,m=null,h=!1;e.innerHTML=`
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
      ${Object.values(W).map(e=>`<span><i style="background:${e.color}"></i>${e.label}</span>`).join(``)}
      <span class="cal-tip">Trascina sui giorni per segnarli. Clicca un giorno segnato per toglierlo o modificarlo.</span>
    </div>
  `;let g=e.querySelector(`.cal-weeks`),ee=e.querySelector(`.cal-outlines`),_=e.querySelector(`.cal-editor`),v=e.querySelector(`.cal-day-periods`);function te(e){let t=[];if(e.plannedSessions.length&&t.push(W.session),e.reviews.length){let n=e.reviews.some(e=>e.due_date<s&&e.status===`pending`);t.push(n?{label:`Ripasso in ritardo`,color:`#ff3b30`}:W.review)}return e.tasks.length&&t.push(W.task),e.lessons.length&&t.push(W.lesson),e.annotations.length&&t.push(W.note),t.map(e=>`<i style="background:${e.color}" title="${x(e.label)}"></i>`).join(``)}function y(e){if(!e)return`<div class="cal-cell empty"></div>`;let t=[`cal-cell`];e.iso===s&&t.push(`today`),e.iso===c&&t.push(`selected`);let n=e.periods.filter(Te).sort((e,t)=>V(e.start_date,e.end_date)-V(t.start_date,t.end_date))[0];return n&&t.push(`filled`),`
      <button type="button" class="${t.join(` `)}" data-date="${e.iso}"${n?` style="--c:${x(n.color)}"`:``}>
        <span class="cal-num">${Number(e.iso.slice(8))}</span>
        <span class="cal-dots">${te(e.meta)}</span>
      </button>`}function ne(e,t){let n=[`cal-bar`];e.start===t[e.from].iso&&n.push(`starts`),e.end===t[e.to].iso&&n.push(`ends`),e.exam&&n.push(`exam`),e.name&&n.push(`name`);let r=`--c:${x(e.color)}; grid-column:${e.from+1} / ${e.to+2}; grid-row:${e.lane+1}`;return e.exam?`<span class="${n.join(` `)}" style="${r}">${x(e.title)}</span>`:`<button type="button" class="${n.join(` `)}" style="${r}" data-bar="${x(e.id)}" title="${x(e.title)} (${x(K(e.start,e.end))})">${x(e.title)}</button>`}function b(){let e=r();if(!d)return e;let t={...d,id:be,title:d.title.trim()||z(d.type).label,start_date:d.start,end_date:d.end};return[...e.filter(e=>e.id!==d.id),t]}function S(){e.querySelector(`.cal-title`).textContent=`${F[u]} ${l}`,e.querySelector(`[data-today]`).hidden=l===o.getFullYear()&&u===o.getMonth();let t=b(),r=P(l,u,1),i=re(l,u).map(e=>{if(e===null)return null;let r=P(l,u,e);return{iso:r,meta:n(r),periods:t.filter(e=>e.start_date<=r&&e.end_date>=r)}}),a=``;for(let e=0;e<i.length;e+=7){let t=i.slice(e,e+7),{bars:n,lanes:o}=De(t,r);a+=`
        <div class="cal-week" style="--lanes:${Math.max(o,2)}">
          ${t.map(y).join(``)}
          <div class="cal-bars">${n.map(e=>ne(e,t)).join(``)}</div>
        </div>`}g.innerHTML=a,E(),T(),C()}function C(){let e=d?[]:r().filter(e=>e.start_date<=c&&e.end_date>=c);v.innerHTML=`
      ${e.map(e=>`
        <div class="cal-day-period" style="--c:${x(e.color)}">
          <span><strong>${x(e.title)}</strong> ${x(K(e.start_date,e.end_date))}</span>
          ${e.start_date===e.end_date?``:`<button type="button" class="ghost" data-remove-day="${x(e.id)}">Togli solo il ${x(G(c))}</button>`}
          <button type="button" class="ghost" data-remove="${x(e.id)}">Togli${e.start_date===e.end_date?``:` tutto`}</button>
          <button type="button" class="ghost" data-edit="${x(e.id)}">Modifica</button>
        </div>`).join(``)}
      ${m?`<div class="cal-undo" role="status">${x(m.text)} <button type="button" class="ghost" data-undo>Annulla</button></div>`:``}
    `}async function w(e,t){v.querySelectorAll(`button`).forEach(e=>e.disabled=!0),m=null;try{m={text:e,run:await a(t)}}catch(e){N(`Errore: `+e.message)}C()}function T(){let e=g.getBoundingClientRect();if(!e.width)return;let t=[...g.querySelectorAll(`.cal-week`)].map(e=>[...e.querySelectorAll(`[data-date]`)].map(e=>({iso:e.dataset.date,rect:e.getBoundingClientRect()}))),n=t[0][0].iso,r=t.at(-1).at(-1).iso,i=b().filter(e=>we(e)&&e.start_date<=r&&e.end_date>=n),a=``;for(let[n,r]of Ee(i)){let i=xe-r*Se;for(let r of t){let t=r.filter(e=>e.iso>=n.start_date&&e.iso<=n.end_date);if(!t.length)continue;let[o,s]=[t[0].rect,t.at(-1).rect],c=Math.round(o.left-e.left)-i,l=Math.round(o.top-e.top)-i,u=Math.round(s.right-e.left)+i-c,d=Math.round(o.bottom-e.top)+i-l;a+=`<rect x="${c}" y="${l}" width="${u}" height="${d}" rx="${Ce+i}" stroke="${x(n.color)}"${n.id===be?` class="draft"`:``} />`}}ee.innerHTML=a}function E(){let e=p?.moved?q(p.from,p.to):d;g.style.setProperty(`--range`,d?.color||R[0].color),g.classList.toggle(`picking`,!!d),g.querySelectorAll(`[data-date]`).forEach(t=>{let n=t.dataset.date;t.classList.toggle(`in-range`,!!(e&&n>=e.start&&n<=e.end))})}function D(e,t){Object.assign(d,q(e,t));let n=_.querySelector(`form`);n.elements.start.value=d.start,n.elements.end.value=d.end,M(),S()}function O(e){m=null,d={id:null,type:`holiday`,title:``,noteText:``,repeatUntil:``,applyAll:!1,...H(`holiday`,r()),...e},f=null,j(),S()}function k(){d=null,f=null,_.innerHTML=``,S()}function A(e){let t=r().find(t=>t.id===e);t&&O({id:t.id,type:t.type,title:t.title,color:t.color,style:t.style,noteText:t.noteText,start:t.start_date,end:t.end_date})}function j(){let e=r().find(e=>e.id===d.id),t=e?me(e,r()).length:0,n=d.id?[]:r().filter(e=>e.end_date>=s);_.innerHTML=`
      <form class="cal-form">
        <div class="cal-form-row">
          <div class="cal-types" role="group" aria-label="Tipo">
            ${R.map(e=>`<button type="button" class="cal-type" data-type="${e.key}" style="--c:${e.color}">${e.label}</button>`).join(``)}
          </div>
          <input type="text" name="title" value="${x(d.title)}" aria-label="Nome" maxlength="80" />
          <button type="button" class="ghost cal-close" data-close aria-label="Chiudi">✕</button>
        </div>
        <div class="cal-form-row">
          <label>Dal <input type="date" name="start" value="${d.start}" required /></label>
          <label>al <input type="date" name="end" value="${d.end}" required /></label>
          ${d.id?``:`<label class="cal-repeat">Ripeti ogni settimana fino al <input type="date" name="repeatUntil" /></label>`}
        </div>
        <div class="cal-form-row">
          <div class="cal-types" role="group" aria-label="Evidenziazione">
            ${ce.map(e=>`<button type="button" class="cal-type" data-style="${e.key}"><i class="cal-sample ${e.key}"></i>${e.label}</button>`).join(``)}
          </div>
          <div class="cal-colors" role="group" aria-label="Colore">
            ${le.map(e=>`<button type="button" data-color="${e}" style="--c:${e}" aria-label="Colore ${e}"></button>`).join(``)}
            <input type="color" name="color" aria-label="Altro colore" title="Altro colore" />
          </div>
          ${t?`<label><input type="checkbox" name="applyAll" /> Stesso aspetto per tutti i «${x(e.title)}» (${t+1})</label>`:``}
        </div>
        <div class="cal-form-row">
          <input type="text" name="noteText" value="${x(d.noteText)}" placeholder="Note (facoltative)" aria-label="Note" />
          ${d.id?`<button type="button" class="ghost cal-delete" data-delete>Elimina</button>`:``}
          <button type="submit" class="cal-save"></button>
        </div>
        <p class="cal-form-msg" role="status"></p>
        ${n.length?`<details class="cal-marked">
                <summary>Già segnati da oggi in poi (${n.length})</summary>
                <div>${n.map(e=>`<button type="button" class="cal-marked-item" data-edit="${x(e.id)}" style="--c:${x(e.color)}"><strong>${x(e.title)}</strong> ${x(K(e.start_date,e.end_date))}</button>`).join(``)}</div>
              </details>`:``}
      </form>
    `,M()}function M(){let e=_.querySelector(`form`),t=z(d.type);e.elements.title.placeholder=`Nome (${t.label})`,e.querySelectorAll(`[data-type]`).forEach(e=>e.setAttribute(`aria-pressed`,e.dataset.type===d.type)),e.style.setProperty(`--c`,d.color),e.elements.color.value=d.color,e.querySelectorAll(`[data-style]`).forEach(e=>e.setAttribute(`aria-pressed`,e.dataset.style===d.style)),e.querySelectorAll(`[data-color]`).forEach(e=>e.setAttribute(`aria-pressed`,e.dataset.color===d.color));let n=V(d.start,d.end),r=e.querySelector(`.cal-save`);if(d.id)r.textContent=`Salva`;else{e.querySelector(`.cal-repeat`).hidden=n>6;let t=ge(d.start,d.end,d.repeatUntil).length;r.textContent=t>1?`Segna ${t} settimane`:n===1?`Segna 1 giorno`:`Segna ${n} giorni`}let i=e.querySelector(`.cal-form-msg`);i.classList.remove(`error`),i.textContent=f?`Dal ${G(f)}: ora clicca l'ultimo giorno.`:`${t.hint} Per scegliere le date trascina sui giorni, oppure clicca il primo e l'ultimo.`}async function ie(e){let t=_.querySelector(`form`),n=t.querySelectorAll(`button`);n.forEach(e=>e.disabled=!0);try{await e(),k()}catch(e){n.forEach(e=>e.disabled=!1);let r=t.querySelector(`.cal-form-msg`);r.classList.add(`error`),r.textContent=`Errore: `+e.message}}function I(e){return document.elementsFromPoint(e.clientX,e.clientY).find(e=>e.matches(`.cal-cell[data-date]`)&&g.contains(e))?.dataset.date||null}return g.addEventListener(`pointerdown`,e=>{if(h=!1,e.button!==0||e.pointerType!==`mouse`)return;let t=I(e);if(!t)return;p={from:t,to:t,moved:!1};let n=e=>{let t=I(e);t&&t!==p.to&&(p.to=t,p.moved=!0,E())},r=e=>{window.removeEventListener(`pointermove`,n),window.removeEventListener(`pointerup`,r),window.removeEventListener(`pointercancel`,r);let{to:i,moved:a}=p;p=null,a&&(h=!0,e.type===`pointercancel`||t===i&&!d?E():d?(f=null,D(t,i)):O(q(t,i)))};window.addEventListener(`pointermove`,n),window.addEventListener(`pointerup`,r),window.addEventListener(`pointercancel`,r)}),g.addEventListener(`click`,e=>{let t=h&&e.detail>0;if(h=!1,t)return;let n=e.target.closest(`[data-bar]`);if(n){A(n.dataset.bar);return}let r=e.target.closest(`[data-date]`)?.dataset.date;if(r){if(d){let e=f;f=e?null:r,D(e||r,r)}else c=r,m=null,S(),i(c)}}),v.addEventListener(`click`,async e=>{let t=e.target.closest(`button`);if(!t)return;if(`undo`in t.dataset){let{run:e}=m;m=null,t.disabled=!0;try{await a(e)}catch(e){N(`Errore: `+e.message)}C();return}let{remove:n,removeDay:i,edit:o}=t.dataset;if(o){A(o);return}let s=r().find(e=>e.id===(n||i));if(!s)return;let l=c;n?w(`«${s.title}» rimosso dal calendario.`,()=>U(s)):w(`${G(l)} tolto da «${s.title}».`,()=>ye(s,l))}),e.querySelector(`.cal-head`).addEventListener(`click`,e=>{if(e.target.closest(`[data-new-period]`)){d?k():O({start:c,end:c});return}if(e.target.closest(`[data-today]`)){l=o.getFullYear(),u=o.getMonth(),c=s,S(),i(c);return}let t=e.target.closest(`[data-nav]`);if(!t)return;let n=new Date(l,u+Number(t.dataset.nav),1);l=n.getFullYear(),u=n.getMonth(),S()}),_.addEventListener(`click`,e=>{let t=e.target.closest(`button`);if(t&&d){if(`close`in t.dataset)k();else if(t.dataset.edit){let e=r().find(e=>e.id===t.dataset.edit);if(!e)return;l=Number(e.start_date.slice(0,4)),u=Number(e.start_date.slice(5,7))-1,A(e.id)}else if(t.dataset.type){let e=z(t.dataset.type),n=H(d.type,r());d.color===n.color&&d.style===n.style&&Object.assign(d,H(e.key,r())),d.type=e.key,M(),S()}else if(t.dataset.color)d.color=t.dataset.color,M(),S();else if(t.dataset.style)d.style=t.dataset.style,M(),S();else if(`delete`in t.dataset){let e=r().find(e=>e.id===d.id);if(!e)return;k(),w(`«${e.title}» rimosso dal calendario.`,()=>U(e))}}}),_.addEventListener(`input`,e=>{let{name:t,value:n}=e.target;t===`noteText`&&(d.noteText=n),(t===`title`||t===`color`)&&(d[t]=n,t===`color`&&M(),S())}),_.addEventListener(`change`,e=>{let{name:t,value:n}=e.target;t===`applyAll`?d.applyAll=e.target.checked:t===`repeatUntil`?(d.repeatUntil=n,M()):t===`start`&&n?(f=null,D(n,n>d.end?n:d.end)):t===`end`&&n&&(f=null,D(n<d.start?n:d.start,n))}),_.addEventListener(`submit`,e=>{e.preventDefault();let t={...d},n=r().find(e=>e.id===d.id),i=n&&d.applyAll?me(n,r()):[];ie(()=>a(()=>_e(t,i)))}),e.addEventListener(`keydown`,e=>{e.key===`Escape`&&d&&k()}),S(),new ResizeObserver(T).observe(g),{refresh:S}}var ke=[`domenica`,`lunedì`,`martedì`,`mercoledì`,`giovedì`,`venerdì`,`sabato`];function J(){let e=new Date;return P(e.getFullYear(),e.getMonth(),e.getDate())}function Ae(e){let[t,n,r]=e.split(`-`).map(Number);return`${ke[new Date(t,n-1,r,12,0,0).getDay()]} ${r} ${F[n-1].toLowerCase()} ${t}`}function Y(e){if(!e)return``;let[t,n,r]=e.slice(0,10).split(`-`).map(Number);return!t||!n||!r?e:`${r} ${F[n-1].slice(0,3).toLowerCase()}`}function X(e){return`${String(Math.floor(e/60)).padStart(2,`0`)}:${String(e%60).padStart(2,`0`)}`}function je(e){if(!e)return`0 h`;let t=e/60;return t>=10?`${Math.round(t)} h`:`${t.toFixed(1).replace(/\.0$/,``)} h`}async function Me(e,t){let n=J();s(m());let[,r,i]=n.split(`-`).map(Number);e.innerHTML=`
    <main class="home">
      <div class="bento-grid">
        <section class="card bento-hero">
          <div class="bento-hero-inner">
            <div class="bento-hero-left">
              <div class="bento-date-badge">${F[r-1].slice(0,3).toUpperCase()} <span>${i}</span></div>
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
  `,e.querySelector(`#user-name`).textContent=t.user.email.split(`@`)[0],await Z(e,{session:t,selectedDate:n,selectedSemesterId:`all`,dayNoteSubjectId:``,editingAnn:null,year:null,semesters:[],subjects:[],items:[],exams:[],sessions:[],tasks:[],reviews:[],annotations:[],events:[],schedule:k({blocks:[],plan:[],days:[]}),dailyActivities:[],dailyLogs:[],dailyLogMap:new Map,calCtrl:null})}async function Z(t,n){let r=n.session.user.id,i=0,o=(e,t)=>e.catch(()=>(i++,t)),[s,c,l,d,m,_,y,x,E,O,A,j,re,M,N]=await Promise.all([o(b(r),null),o(a(),null),o(h(),[]),o(e(),[]),o(S(),[]),o(u(),[]),o(T(),[]),o(ee(),[]),o(te(),[]),o(v(),[]),o(C(),[]),o(w(),[]),o(p(),[]),o(f(),[]),o(ne(),[])]);t.querySelector(`#calendar`)&&(s?.display_name&&(t.querySelector(`#user-name`).textContent=s.display_name),Fe(t,n,i),n.year=c,n.semesters=c?await g(c.id).catch(()=>[]):[],n.subjects=l,n.items=d,n.exams=m,n.sessions=_,n.tasks=y,n.reviews=x,n.annotations=E,n.events=O.map(de),n.schedule=k({blocks:A,plan:j,days:re}),n.dailyActivities=M,n.dailyLogs=N,n.dailyLogMap=D(N),n.selectedSemesterId===`all`&&n.semesters.length===1&&(n.selectedSemesterId=n.semesters[0].id),Le(t,n),Re(t,n),ze(t,n),Be(t,n),Q(t,n),n.calCtrl?n.calCtrl.refresh():n.calCtrl=Oe(t.querySelector(`#calendar`),{initialDate:n.selectedDate,getDayMeta:e=>Ie(e,n),getPeriods:()=>n.events,onSelect:e=>{n.selectedDate=e,$(t,n)},onChange:async e=>{try{return await e()}finally{await Z(t,n)}}}),$(t,n))}var Ne=`sm-last-backup`,Pe=14;function Fe(e,t,n){let r=e.querySelector(`#home-notice`);if(!r)return;if(n){r.hidden=!1,r.innerHTML=`<span>⚠️ Alcuni dati non si sono caricati: controlla la connessione.</span>
      <button type="button" class="ghost" id="home-retry">Riprova</button>`,r.querySelector(`#home-retry`).addEventListener(`click`,()=>Z(e,t));return}let i=localStorage.getItem(Ne),a=i?Math.floor((Date.now()-new Date(i).getTime())/864e5):null;a!==null&&a<Pe?(r.hidden=!0,r.innerHTML=``):(r.hidden=!1,r.innerHTML=`<span>💾 ${a===null?`Da questo dispositivo non hai ancora fatto un backup.`:`L’ultimo backup è di ${a} giorni fa.`}</span>
    <a href="#impostazioni" class="home-notice-link">Fai un backup</a>`)}function Ie(e,t){let n=t.events.filter(t=>t.start_date<=e&&t.end_date>=e),r=n.filter(e=>e.kind===`holiday`),i=n.filter(e=>e.kind!==`holiday`),a=[];for(let n of t.exams)for(let t of n.exam_appointments||[])t.exam_date===e&&a.push({examId:n.id,examTitle:n.title,color:n.subjects?.color||`#ff5a5f`,label:t.label,time:t.exam_time,location:t.location,outcome:t.outcome});return{periods:n,holidays:r,events:i,exams:a,plannedSessions:t.sessions.filter(t=>t.status===`planned`&&t.planned_date===e),completedSessions:t.sessions.filter(t=>t.status===`completed`&&M(t.ended_at||t.started_at||t.created_at)===e),reviews:t.reviews.filter(t=>t.due_date===e),tasks:t.tasks.filter(t=>t.due_date===e),annotations:t.annotations.filter(t=>t.note_date===e),lessons:t.schedule.blocksOn(e).filter(e=>!r.length||!e.subject_id||e.is_study),dailyActivities:t.dailyActivities.filter(n=>O(n,e)||E(t.dailyLogMap,n.id,e))}}function Le(e,t){let n=e.querySelector(`#year`),r=e.querySelector(`#semester-wrap`);n&&r&&(t.year?(n.textContent=`Anno accademico ${t.year.label}`,t.semesters.length>1?(r.innerHTML=`
      <select id="home-sem-select" aria-label="Filtra semestre">
        <option value="all" ${t.selectedSemesterId===`all`?`selected`:``}>Tutti i semestri</option>
        ${t.semesters.map(e=>`<option value="${e.id}" ${e.id===t.selectedSemesterId?`selected`:``}>${x(e.name)}</option>`).join(``)}
      </select>
    `,r.querySelector(`#home-sem-select`).addEventListener(`change`,n=>{t.selectedSemesterId=n.target.value,Re(e,t)})):r.innerHTML=t.semesters.length===1?`<span class="muted">${x(t.semesters[0].name)}</span>`:``):(r.innerHTML=``,n.innerHTML=`<button type="button" class="ghost" id="create-year">Crea anno accademico 2026/2027</button>`,n.querySelector(`#create-year`).addEventListener(`click`,async()=>{try{await _(`2026/2027`,!0)}catch(e){n.textContent=`Errore: `+e.message;return}Z(e,t)})))}function Re(e,t){let n=e.querySelector(`#home-stats`);if(!n)return;let r=t.selectedSemesterId===`all`?t.subjects:t.subjects.filter(e=>e.semester_id===t.selectedSemesterId),i=new Set(r.map(e=>e.id)),a=t.sessions.filter(e=>e.status===`completed`&&(t.selectedSemesterId===`all`||!e.subject_id||i.has(e.subject_id))),o=a.reduce((e,t)=>e+(t.duration_minutes||0),0),s=r.map(e=>A(j(t.items.filter(t=>t.subject_id===e.id)))).filter(e=>e!=null),c=s.length?Math.round(s.reduce((e,t)=>e+t,0)/s.length):0,l=t.tasks.filter(e=>t.selectedSemesterId===`all`||!e.subject_id||i.has(e.subject_id)),u=l.filter(e=>e.is_done).length,d=J(),f=t.reviews.filter(e=>e.status===`pending`&&e.due_date<d&&(t.selectedSemesterId===`all`||!e.program_items?.subject_id||i.has(e.program_items.subject_id))).length;n.innerHTML=`
    <span><strong>${je(o)}</strong> studiate</span>
    <span><strong>${c}%</strong> programma</span>
    <span><strong>${u}/${l.length}</strong> cose da fare</span>
    <span><strong class="${f?`home-warn`:``}">${f}</strong> ripassi in ritardo</span>
    <span><strong>${a.length}</strong> sessioni</span>
  `}function ze(e,t){let n=e.querySelector(`#home-daily`);if(!n)return;let r=J(),i=t.dailyActivities.filter(e=>O(e,r)),a=i.filter(e=>E(t.dailyLogMap,e.id,r)).length,o=i.length?Math.round(a/i.length*100):0;n.innerHTML=`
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
            ${i.map(e=>{let n=E(t.dailyLogMap,e.id,r);return`
                  <li class="bento-daily-item${n?` done`:``}">
                    <label>
                      <input type="checkbox" data-home-daily="${e.id}" ${n?`checked`:``} />
                      <span class="dot" style="background:${x(e.color||`#7fd6a0`)}"></span>
                      <span class="bento-daily-title">${x(e.title)}</span>
                    </label>
                  </li>
                `}).join(``)}
          </ul>`:`<p class="muted home-ov-empty">Nessuna attività programmata per oggi.</p>`}
  `,n.querySelectorAll(`[data-home-daily]`).forEach(n=>n.addEventListener(`change`,async()=>{try{await c(n.dataset.homeDaily,r,n.checked),await Z(e,t)}catch(e){N(`Errore: `+e.message)}}))}function Be(e,t){let n=e.querySelector(`#home-upcoming`);if(!n)return;let r=J(),i=new Date(r+`T12:00:00`),a=[];for(let e of t.exams)if(e.status!==`passed`){for(let t of e.exam_appointments||[])if(t.outcome===`scheduled`&&t.exam_date>=r){let n=Math.round((new Date(t.exam_date+`T12:00:00`)-i)/864e5);a.push({title:e.title,label:t.label,date:t.exam_date,days:n,color:e.subjects?.color||`#ff5a5f`})}}a.sort((e,t)=>e.date.localeCompare(t.date));let o=t.sessions.filter(e=>e.status===`planned`&&(!e.planned_date||e.planned_date>=r)).sort((e,t)=>(e.planned_date||`9`).localeCompare(t.planned_date||`9`)).slice(0,3),s=t.tasks.filter(e=>!e.is_done).sort((e,t)=>(e.due_date||`9`).localeCompare(t.due_date||`9`)).slice(0,3);n.innerHTML=`
    <div class="home-ov-grid">
      <div class="home-ov-col">
        <div class="home-ov-head">
          <h3>Prossimi esami</h3>
          <a href="#esami" class="home-ov-link">Apri ›</a>
        </div>
        ${a.length?`<div class="home-ov-list">
                ${a.slice(0,3).map(e=>`
                  <div class="home-ov-item">
                    <span class="dot" style="background:${x(e.color)}"></span>
                    <div class="home-ov-main">
                      <strong>${x(e.title)}</strong>
                      <small class="muted">${x(e.label)} · ${Y(e.date)}</small>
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
                    <span class="dot" style="background:${x(e.subjects?.color||`#4f8cff`)}"></span>
                    <div class="home-ov-main">
                      <strong>${x(e.subjects?.name||`Sessione`)}</strong>
                      ${e.notes?`<small class="muted">${x(e.notes)}</small>`:``}
                    </div>
                    <span class="badge home-ov-badge">${e.planned_date?Y(e.planned_date):`Da datare`}</span>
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
                    <span class="dot" style="background:${x(e.subjects?.color||`#ffa545`)}"></span>
                    <div class="home-ov-main">
                      <strong>${x(e.title)}</strong>
                      ${e.subjects?`<small class="muted">${x(e.subjects.name)}</small>`:``}
                    </div>
                    ${e.due_date?`<span class="badge home-ov-badge${e.due_date<r?` badge-late`:``}">${e.due_date<r?`Scaduta · `:``}${Y(e.due_date)}</span>`:``}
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
                  <div class="home-ann-item" style="--c:${x(e.subjects?.color||`#ffd23f`)}">
                    <div class="home-ann-meta">
                      <span class="dot" style="background:${x(e.subjects?.color||`#ffd23f`)}"></span>
                      <strong>${x(e.subjects?.name||`Generale`)}</strong>
                      ${e.program_items?.title?`<span class="badge">${x(e.program_items.title)}</span>`:``}
                      <span class="muted">${Y(e.note_date)}</span>
                      <span class="set-spacer"></span>
                      <button type="button" class="ghost day-mini-btn" data-home-resolve="${e.id}">Risolvi</button>
                      <button type="button" class="ghost day-mini-btn" data-home-edit-ann="${e.id}" aria-label="Modifica">✎</button>
                    </div>
                    ${t.editingAnn?.location===`home`&&t.editingAnn?.id===e.id?L(t.editingAnn,t.subjects,t.items,`home-ann-edit-form`):`<p class="home-ann-text">${x(I(e.content))}</p>`}
                  </div>`).join(``)}
              </div>`:`<p class="muted home-ov-empty">Nessun punto aperto da approfondire.</p>`}
      </div>

      <div class="home-ann-col">
        <h4>Ultime annotazioni</h4>
        ${a.length?`<div class="home-ann-list">
                ${a.map(e=>`
                  <div class="home-ann-item${e.is_resolved?` resolved`:``}" style="--c:${x(e.subjects?.color||`#4f8cff`)}">
                    <div class="home-ann-meta">
                      <span class="dot" style="background:${x(e.subjects?.color||`#4f8cff`)}"></span>
                      <strong>${x(e.subjects?.name||`Generale`)}</strong>
                      <span class="badge">${x(se[e.kind]||`Nota`)}</span>
                      ${e.program_items?.title?`<span class="badge">${x(e.program_items.title)}</span>`:``}
                      <span class="muted">${Y(e.note_date)}</span>
                      <span class="set-spacer"></span>
                      <button type="button" class="ghost day-mini-btn" data-home-edit-ann="${e.id}" aria-label="Modifica">✎</button>
                    </div>
                    ${t.editingAnn?.location===`home`&&t.editingAnn?.id===e.id?L(t.editingAnn,t.subjects,t.items,`home-ann-edit-form`):`<p class="home-ann-text">${x(I(e.content))}</p>`}
                  </div>`).join(``)}
              </div>`:`<p class="muted home-ov-empty">Ancora nessuna annotazione salvata.</p>`}
      </div>
    </div>
  `,n.querySelectorAll(`.home-ann-text`).forEach(e=>{if(e.scrollHeight<=e.clientHeight+1)return;let t=document.createElement(`button`);t.type=`button`,t.className=`home-ann-more`,t.textContent=`Mostra tutto`,t.addEventListener(`click`,()=>{t.textContent=e.classList.toggle(`expanded`)?`Mostra meno`:`Mostra tutto`}),e.after(t)}),n.querySelectorAll(`[data-home-resolve]`).forEach(n=>n.addEventListener(`click`,async()=>{try{await r(n.dataset.homeResolve,{is_resolved:!0}),await Z(e,t)}catch(e){N(`Errore: `+e.message)}})),n.querySelectorAll(`[data-home-edit-ann]`).forEach(r=>r.addEventListener(`click`,()=>{let i=t.annotations.find(e=>e.id===r.dataset.homeEditAnn);i&&(t.editingAnn=t.editingAnn?.location===`home`&&t.editingAnn?.id===i.id?null:ae(i,{location:`home`}),Q(e,t),n.querySelector(`#home-ann-edit-form textarea`)?.focus())})),t.editingAnn?.location===`home`&&oe(n.querySelector(`#home-ann-edit-form`),t.editingAnn,{onSubjectChange:()=>Q(e,t),onCancel:()=>{t.editingAnn=null,Q(e,t)},onSave:async(n,i)=>{try{await r(n,i),t.editingAnn=null,await Z(e,t)}catch(e){N(`Errore: `+e.message)}}})}function $(e,n){let a=e.querySelector(`#day-detail`);if(!a)return;let o=n.selectedDate,s=J(),u=Ie(o,n),f=u.annotations,p=[...o===s?n.reviews.filter(e=>e.status===`pending`&&e.due_date<s):[],...u.reviews],m=[...o===s?n.tasks.filter(e=>!e.is_done&&e.due_date&&e.due_date<s).sort((e,t)=>e.due_date.localeCompare(t.due_date)):[],...u.tasks],h=![u.exams,u.periods,u.lessons,u.plannedSessions,m,p,u.completedSessions,o===s?[]:u.dailyActivities].some(e=>e.length),g=n.dayNoteSubjectId?n.items.filter(e=>e.subject_id===n.dayNoteSubjectId):[];a.innerHTML=`
    <div class="day-head">
      <div class="day-head-info">
        <h3>${o===s?`Oggi · `:``}${x(Ae(o))}</h3>
        ${u.periods.length?`<div class="day-period-badges">
                ${u.periods.map(e=>`<span class="badge" style="border-color:${x(e.color)}; color:${x(e.color)}">${x(e.title)}</span>`).join(``)}
              </div>`:``}
      </div>
    </div>

    <div class="day-sections">
      ${h?`<p class="muted day-empty">Niente in programma per questa giornata.</p>`:``}
      ${u.exams.length||u.periods.length?`<div class="day-block">
        <h4>Impegni ed esami</h4>
        <ul class="day-list">
                ${u.exams.map(e=>`
                  <li class="day-exam-item" style="--c:${x(e.color)}">
                    <strong>Esame: ${x(e.examTitle)}</strong> (${x(e.label)}${e.time?` · ${e.time.slice(0,5)}`:``}${e.location?` · ${x(e.location)}`:``})
                    <a href="#esami">Apri</a>
                  </li>
                `).join(``)}
                ${u.periods.map(e=>`
                  <li>
                    <span class="dot day-inline-dot" style="background:${x(e.color)}"></span>
                    <strong>${x(e.title)}</strong>
                    <span class="muted">(${Y(e.start_date)}${e.end_date===e.start_date?``:` → ${Y(e.end_date)}`})</span>
                    ${e.noteText?`<span class="muted">· ${x(e.noteText)}</span>`:``}
                  </li>
                `).join(``)}
              </ul>
      </div>`:``}
      ${u.lessons.length?`<div class="day-block">
        <h4>Orario</h4>
        <div class="day-timetable">
          ${u.lessons.map(e=>`
            <span class="day-tt-pill" style="border-left:4px solid ${x(e.color)}">
              <strong>${X(e.start_minutes)}–${X(e.end_minutes)}</strong> ${x(e.title)}
            </span>
          `).join(``)}
        </div>
      </div>`:``}
      ${u.plannedSessions.length?`<div class="day-block">
        <h4>Sessioni programmate</h4>
        <ul class="day-list">
                ${u.plannedSessions.map(e=>`
                  <li>
                    <strong>${x(e.subjects?.name||`Sessione di studio`)}</strong>
                    ${e.planned_start?`· ${e.planned_start.slice(0,5)}`:``}
                    ${e.notes?`<span class="muted">· ${x(e.notes)}</span>`:``}
                    <a href="#sessioni">Vai a Sessioni</a>
                  </li>
                `).join(``)}
              </ul>
      </div>`:``}
      ${m.length?`<div class="day-block">
        <h4>Attività da completare</h4>
        <ul class="day-list">
                ${m.map(e=>`
                  <li class="day-check-item${e.is_done?` done`:``}">
                    <label>
                      <input type="checkbox" data-day-task="${e.id}" ${e.is_done?`checked`:``} />
                      <span>${x(e.title)}</span>
                      ${e.subjects?`<small class="muted">(${x(e.subjects.name)})</small>`:``}
                      ${!e.is_done&&e.due_date<s?`<small class="badge badge-late">Scaduta · ${Y(e.due_date)}</small>`:``}
                    </label>
                  </li>
                `).join(``)}
              </ul>
      </div>`:``}
      ${p.length?`<div class="day-block">
        <h4>Ripassi previsti</h4>
        <ul class="day-list">
                ${p.map(e=>{let t=e.status===`pending`&&e.due_date<s;return`
                      <li class="${t?`day-overdue`:``}">
                        <strong>${x(e.program_items?.title||`Argomento`)}</strong>
                        ${e.program_items?.subjects?`<span class="muted">· ${x(e.program_items.subjects.name)}</span>`:``}
                        <span class="badge">${t?`In ritardo`:e.status===`completed`?`Svolto`:`Previsto`}</span>
                        <a href="#ripassi">Apri</a>
                      </li>
                    `}).join(``)}
              </ul>
      </div>`:``}
      ${u.completedSessions.length?`<div class="day-block">
        <h4>Sessioni effettivamente svolte</h4>
        <ul class="day-list">
                ${u.completedSessions.map(e=>`
                  <li>
                    <strong>${x(e.subjects?.name||`Sessione libera`)}</strong> · ${e.duration_minutes} min
                    ${e.comprehension_rating?`· ${e.comprehension_rating}/5`:``}
                    ${e.notes?`<div class="muted">${x(e.notes)}</div>`:``}
                  </li>
                `).join(``)}
              </ul>
      </div>`:``}
      ${o!==s&&u.dailyActivities.length?`<div class="day-block">
        <div class="day-ann-head">
          <h4>Attività giornaliere (${u.dailyActivities.filter(e=>E(n.dailyLogMap,e.id,o)).length}/${u.dailyActivities.length})</h4>
          <a href="#attivita-giornaliere" class="home-ov-link">Gestisci ›</a>
        </div>
        <ul class="day-list">
                ${u.dailyActivities.map(e=>{let t=E(n.dailyLogMap,e.id,o);return`
                      <li class="day-check-item${t?` done`:``}">
                        <label>
                          <input type="checkbox" data-day-daily-act="${e.id}" ${t?`checked`:``} />
                          <span class="dot" style="background:${x(e.color||`#7fd6a0`)}"></span>
                          <span>${x(e.title)}</span>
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
                ${f.map(e=>`
                  <div class="day-ann-item${e.is_resolved?` resolved`:``}" style="--c:${x(e.subjects?.color||`#4f8cff`)}">
                    <div class="day-ann-meta">
                      <span class="dot" style="background:${x(e.subjects?.color||`#4f8cff`)}"></span>
                      <strong>${x(e.subjects?.name||`Generale`)}</strong>
                      <span class="badge">${x(se[e.kind]||`Nota`)}</span>
                      ${e.program_items?.title?`<span class="badge">${x(e.program_items.title)}</span>`:``}
                      <span class="set-spacer"></span>
                      ${e.kind===`deepen`?`<button type="button" class="ghost day-mini-btn" data-day-resolve="${e.id}" data-resolved="${e.is_resolved?`1`:`0`}">${e.is_resolved?`Risolto ✓`:`Risolvi`}</button>`:``}
                      <button type="button" class="ghost day-mini-btn" data-day-edit-ann="${e.id}" aria-label="Modifica">✎</button>
                      <button type="button" class="ghost day-mini-btn" data-day-del-ann="${e.id}" aria-label="Elimina">✕</button>
                    </div>
                    ${n.editingAnn?.location===`day`&&n.editingAnn?.id===e.id?L(n.editingAnn,n.subjects,n.items,`day-ann-edit-form`):`<p class="day-ann-text">${x(I(e.content))}</p>`}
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
              ${n.subjects.map(e=>`<option value="${e.id}" ${e.id===n.dayNoteSubjectId?`selected`:``}>${x(e.name)}</option>`).join(``)}
            </select>
            <select name="program_item_id" aria-label="Argomento">
              <option value="">Argomento (facoltativo)</option>
              ${g.map(e=>`<option value="${e.id}">${x(e.title)}</option>`).join(``)}
            </select>
          </div>
          <textarea name="content" rows="2" aria-label="Testo dell'annotazione" placeholder="Scrivi un'annotazione della lezione, un dubbio da approfondire o una nota..." required></textarea>
          <div class="row">
            <button type="submit">Salva annotazione</button>
          </div>
        </form>
      </div>
    </div>
  `,a.querySelectorAll(`[data-day-daily-act]`).forEach(t=>t.addEventListener(`change`,async()=>{try{await c(t.dataset.dayDailyAct,o,t.checked),await Z(e,n)}catch(e){N(`Errore: `+e.message)}})),a.querySelectorAll(`[data-day-task]`).forEach(r=>r.addEventListener(`change`,async()=>{let i=r.dataset.dayTask,a=r.checked,o=n.tasks.find(e=>e.id===i);try{await t(i,{is_done:a});for(let e of o?.task_subitems||[])e.is_done!==a&&await l(e.id,{is_done:a});await Z(e,n)}catch(e){N(`Errore: `+e.message)}})),a.querySelectorAll(`[data-day-resolve]`).forEach(t=>t.addEventListener(`click`,async()=>{try{await r(t.dataset.dayResolve,{is_resolved:t.dataset.resolved!==`1`}),await Z(e,n)}catch(e){N(`Errore: `+e.message)}})),a.querySelectorAll(`[data-day-edit-ann]`).forEach(t=>t.addEventListener(`click`,()=>{let r=n.annotations.find(e=>e.id===t.dataset.dayEditAnn);r&&(n.editingAnn=n.editingAnn?.location===`day`&&n.editingAnn?.id===r.id?null:ae(r,{location:`day`}),$(e,n),a.querySelector(`#day-ann-edit-form textarea`)?.focus())})),n.editingAnn?.location===`day`&&oe(a.querySelector(`#day-ann-edit-form`),n.editingAnn,{onSubjectChange:()=>$(e,n),onCancel:()=>{n.editingAnn=null,$(e,n)},onSave:async(t,i)=>{try{await r(t,i),n.editingAnn=null,await Z(e,n)}catch(e){N(`Errore: `+e.message)}}}),a.querySelectorAll(`[data-day-del-ann]`).forEach(t=>t.addEventListener(`click`,async()=>{if(await ie(`Eliminare questa annotazione?`))try{await i(t.dataset.dayDelAnn),n.editingAnn?.id===t.dataset.dayDelAnn&&(n.editingAnn=null),await Z(e,n)}catch(e){N(`Errore: `+e.message)}})),a.querySelector(`#day-note-subj`).addEventListener(`change`,t=>{n.dayNoteSubjectId=t.target.value;let r=a.querySelector(`#day-note-form`),i=r.elements.kind.value,o=r.elements.content.value;$(e,n);let s=a.querySelector(`#day-note-form`);s&&(s.elements.kind.value=i,s.elements.content.value=o)}),a.querySelector(`#day-note-form`).addEventListener(`submit`,async t=>{t.preventDefault();let r=t.target;try{await d({note_date:o,kind:r.kind.value,subject_id:r.subject_id.value||null,program_item_id:r.program_item_id.value||null,content:r.content.value.trim()}),await Z(e,n)}catch(e){N(`Errore: `+e.message)}})}export{Me as renderHome};