import{$ as e,B as t,C as n,H as r,J as i,Kt as a,Nt as o,Pt as s,Wt as c,X as l,Y as u,Z as d,a as f,bt as p,dt as m,et as h,ft as g,i as ee,mt as _,nt as v,o as y,tt as te,ut as ne,vt as b,w as x,xt as S,zt as C}from"./index-DjDz8Amx.js";import{c as w,i as T,s as E}from"./daily-CSnB-rD9.js";import{l as D,r as O}from"./calculations-BiiBCiSM.js";import{a as k,i as A,n as j,o as M,r as N,t as P}from"./confirm-C3uqjHPl.js";import{a as F,i as I,n as L,r as R,t as re}from"./annotations-DA-H0USD.js";var z=[{key:`holiday`,label:`Vacanza`,color:`#c5c9d3`,style:`fill`,hint:`Le lezioni di questi giorni sono sospese.`},{key:`session`,label:`Sessione`,color:`#5fd0d0`,style:`outline`,hint:`Periodo di esami: le lezioni restano in calendario.`},{key:`event`,label:`Impegno`,color:`#b69cff`,style:`outline`,hint:`Viaggi, visite e simili: le lezioni restano in calendario.`}],ie=[{key:`outline`,label:`Contorno`},{key:`fill`,label:`Sfondo`},{key:`both`,label:`Contorno e sfondo`},{key:`bar`,label:`Striscia`}],ae=[`#c5c9d3`,`#6fcf97`,`#5fd0d0`,`#b69cff`,`#4f8cff`,`#e0a0dc`,`#ff7b7b`,`#ffa545`,`#ffd23f`],oe=60;function B(e){return z.find(t=>t.key===e)||z[2]}function V(e,t){let[n,r,i]=e.split(`-`).map(Number),a=new Date(n,r-1,i+t,12,0,0);return M(a.getFullYear(),a.getMonth(),a.getDate())}function H(e,t){return Math.round((new Date(t+`T12:00:00`)-new Date(e+`T12:00:00`))/864e5)+1}function se(e){let t=(e.notes||``).match(/^(?:\[color:(#[0-9a-f]{6})\]\s*)?(?:\[type:(session|event)\]\s*)?(?:\[style:(outline|fill|both|bar)\]\s*)?(.*)$/is),n=e.kind===`holiday`?`holiday`:t[2]?.toLowerCase()||(/^sessione/i.test(e.title||``)?`session`:`event`);return{...e,type:n,color:t[1]?.toLowerCase()||B(n).color,style:t[3]?.toLowerCase()||B(n).style,noteText:t[4].trim()}}function ce({type:e,color:t,style:n,noteText:r}){return[`[color:${t}]`,e===`holiday`?``:`[type:${e}]`,`[style:${n}]`,r].filter(Boolean).join(` `)}function le(e,t){return e.type===t.type&&e.color===t.color&&e.style===t.style&&e.title.trim().toLowerCase()===t.title.trim().toLowerCase()}function U(e,t){let n=B(e),r=t.filter(e=>e.type===n.key&&e.title.toLowerCase()===n.label.toLowerCase()).sort((e,t)=>t.created_at.localeCompare(e.created_at))[0];return{color:(r||n).color,style:(r||n).style}}function ue(e,t){return t.filter(t=>t.id!==e.id&&t.type===e.type&&t.title.toLowerCase()===e.title.toLowerCase())}async function de(t){let n=(await e()).map(se),{start:r,end:i,noteText:a}=t,o=[],s=()=>n.find(e=>e.id!==t.id&&!o.includes(e)&&le(t,e)&&r<=V(e.end_date,1)&&i>=V(e.start_date,-1));for(let e=s();e;e=s())o.push(e),e.start_date<r&&(r=e.start_date),e.end_date>i&&(i=e.end_date),a||=e.noteText;let c={title:t.title,kind:t.type===`holiday`?`holiday`:`event`,start_date:r,end_date:i,notes:ce({...t,noteText:a})},l=t.id||o.shift()?.id;l?await S(l,c):await y(c);for(let e of o)await x(e.id)}function fe(e,t,n){let r=[e];if(!n||H(e,t)>6)return r;for(let t=V(e,7);t<=n&&r.length<oe;t=V(t,7))r.push(t);return r}async function pe(e,t=[]){let n=H(e.start,e.end)-1,r={...e,title:e.title.trim()||B(e.type).label,noteText:e.noteText.trim()};for(let e of t)await S(e.id,{notes:ce({...e,color:r.color,style:r.style})});let i=e.id?[e.start]:fe(e.start,e.end,e.repeatUntil);for(let e of i)await de({...r,start:e,end:V(e,n)})}function me({title:e,kind:t,start_date:n,end_date:r,subject_id:i,notes:a}){return{title:e,kind:t,start_date:n,end_date:r,subject_id:i,notes:a}}async function W(e){return await x(e.id),()=>y(me(e))}async function he(e,t){let{id:n,start_date:r,end_date:i}=e;if(r===i)return W(e);let a=()=>S(n,{start_date:r,end_date:i});if(t===r)return await S(n,{start_date:V(t,1)}),a;if(t===i)return await S(n,{end_date:V(t,-1)}),a;let o=await y({...me(e),start_date:V(t,1)});return await S(n,{end_date:V(t,-1)}),async()=>{await a(),await x(o.id)}}var ge=`draft`,_e=3,ve=3,ye=10,be=e=>e.style===`outline`||e.style===`both`,xe=e=>e.style===`fill`||e.style===`both`,G={session:{label:`Sessioni di studio`,color:`#4f8cff`},review:{label:`Ripassi`,color:`#e0a0dc`},task:{label:`Scadenze`,color:`#ffa545`},lesson:{label:`Lezioni`,color:`#7fd6a0`},note:{label:`Annotazioni`,color:`#ffd23f`}};function K(e){let[,t,n]=e.split(`-`).map(Number);return`${n} ${N[t-1].slice(0,3).toLowerCase()}`}function q(e,t){let n=H(e,t);return n===1?K(e):`${K(e)} → ${K(t)} · ${n} giorni`}function J(e,t){return e<=t?{start:e,end:t}:{start:t,end:e}}function Se(e){let t=[...e].sort((e,t)=>H(t.start_date,t.end_date)-H(e.start_date,e.end_date)),n=new Map;for(let e of t){let t=[...n].filter(([t])=>t.start_date<=e.end_date&&t.end_date>=e.start_date).map(([,e])=>e),r=0;for(;t.includes(r);)r++;n.set(e,r)}return n}function Ce(e,t){let n=[],r=new Map;e.forEach((e,i)=>{for(let a of e?.periods||[]){let o=e?.iso===a.start_date||e?.iso===t;if(a.style!==`bar`&&!r.has(a.id)&&!o)continue;if(r.has(a.id)){r.get(a.id).to=i;continue}let s={id:a.id,title:a.title,color:a.color,name:a.style!==`bar`,from:i,to:i,start:a.start_date,end:a.end_date};r.set(a.id,s),n.push(s)}}),n.sort((e,t)=>t.to-t.from-(e.to-e.from)||e.from-t.from),e.forEach((e,t)=>{for(let r of e?.meta.exams||[])n.push({exam:!0,title:r.examTitle,color:`#ff5a5f`,from:t,to:t,start:e.iso,end:e.iso})});let i=[];for(let e of n){let t=i.findIndex(t=>t.every(t=>e.to<t.from||e.from>t.to));t<0&&(t=i.push([])-1),i[t].push(e),e.lane=t}return{bars:n,lanes:i.length}}function we(e,{initialDate:t,getDayMeta:n,getPeriods:r,onSelect:i,onChange:a}){let o=new Date,s=M(o.getFullYear(),o.getMonth(),o.getDate()),c=t||s,[l,u]=c.split(`-`).map(Number);u--;let d=null,f=null,p=null,m=null,h=!1;e.innerHTML=`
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
  `;let g=e.querySelector(`.cal-weeks`),ee=e.querySelector(`.cal-outlines`),_=e.querySelector(`.cal-editor`),v=e.querySelector(`.cal-day-periods`);function y(e){let t=[];if(e.plannedSessions.length&&t.push(G.session),e.reviews.length){let n=e.reviews.some(e=>e.due_date<s&&e.status===`pending`);t.push(n?{label:`Ripasso in ritardo`,color:`#ff3b30`}:G.review)}return e.tasks.length&&t.push(G.task),e.lessons.length&&!e.isHoliday&&t.push(G.lesson),e.annotations.length&&t.push(G.note),t.map(e=>`<i style="background:${e.color}" title="${C(e.label)}"></i>`).join(``)}function te(e){if(!e)return`<div class="cal-cell empty"></div>`;let t=[`cal-cell`];e.iso===s&&t.push(`today`),e.iso===c&&t.push(`selected`);let n=e.periods.filter(xe).sort((e,t)=>H(e.start_date,e.end_date)-H(t.start_date,t.end_date))[0];return n&&t.push(`filled`),`
      <button type="button" class="${t.join(` `)}" data-date="${e.iso}"${n?` style="--c:${C(n.color)}"`:``}>
        <span class="cal-num">${Number(e.iso.slice(8))}</span>
        <span class="cal-dots">${y(e.meta)}</span>
      </button>`}function ne(e,t){let n=[`cal-bar`];e.start===t[e.from].iso&&n.push(`starts`),e.end===t[e.to].iso&&n.push(`ends`),e.exam&&n.push(`exam`),e.name&&n.push(`name`);let r=`--c:${C(e.color)}; grid-column:${e.from+1} / ${e.to+2}; grid-row:${e.lane+1}`;return e.exam?`<span class="${n.join(` `)}" style="${r}">${C(e.title)}</span>`:`<button type="button" class="${n.join(` `)}" style="${r}" data-bar="${C(e.id)}" title="${C(e.title)} (${C(q(e.start,e.end))})">${C(e.title)}</button>`}function b(){let e=r();if(!d)return e;let t={...d,id:ge,title:d.title.trim()||B(d.type).label,start_date:d.start,end_date:d.end};return[...e.filter(e=>e.id!==d.id),t]}function x(){e.querySelector(`.cal-title`).textContent=`${N[u]} ${l}`,e.querySelector(`[data-today]`).hidden=l===o.getFullYear()&&u===o.getMonth();let t=b(),r=M(l,u,1),i=k(l,u).map(e=>{if(e===null)return null;let r=M(l,u,e);return{iso:r,meta:n(r),periods:t.filter(e=>e.start_date<=r&&e.end_date>=r)}}),a=``;for(let e=0;e<i.length;e+=7){let t=i.slice(e,e+7),{bars:n,lanes:o}=Ce(t,r);a+=`
        <div class="cal-week" style="--lanes:${Math.max(o,2)}">
          ${t.map(te).join(``)}
          <div class="cal-bars">${n.map(e=>ne(e,t)).join(``)}</div>
        </div>`}g.innerHTML=a,E(),T(),S()}function S(){let e=d?[]:r().filter(e=>e.start_date<=c&&e.end_date>=c);v.innerHTML=`
      ${e.map(e=>`
        <div class="cal-day-period" style="--c:${C(e.color)}">
          <span><strong>${C(e.title)}</strong> ${C(q(e.start_date,e.end_date))}</span>
          ${e.start_date===e.end_date?``:`<button type="button" class="ghost" data-remove-day="${C(e.id)}">Togli solo il ${C(K(c))}</button>`}
          <button type="button" class="ghost" data-remove="${C(e.id)}">Togli${e.start_date===e.end_date?``:` tutto`}</button>
          <button type="button" class="ghost" data-edit="${C(e.id)}">Modifica</button>
        </div>`).join(``)}
      ${m?`<div class="cal-undo" role="status">${C(m.text)} <button type="button" class="ghost" data-undo>Annulla</button></div>`:``}
    `}async function w(e,t){v.querySelectorAll(`button`).forEach(e=>e.disabled=!0),m=null;try{m={text:e,run:await a(t)}}catch(e){j(`Errore: `+e.message)}S()}function T(){let e=g.getBoundingClientRect();if(!e.width)return;let t=[...g.querySelectorAll(`.cal-week`)].map(e=>[...e.querySelectorAll(`[data-date]`)].map(e=>({iso:e.dataset.date,rect:e.getBoundingClientRect()}))),n=t[0][0].iso,r=t.at(-1).at(-1).iso,i=b().filter(e=>be(e)&&e.start_date<=r&&e.end_date>=n),a=``;for(let[n,r]of Se(i)){let i=_e-r*ve;for(let r of t){let t=r.filter(e=>e.iso>=n.start_date&&e.iso<=n.end_date);if(!t.length)continue;let[o,s]=[t[0].rect,t.at(-1).rect],c=Math.round(o.left-e.left)-i,l=Math.round(o.top-e.top)-i,u=Math.round(s.right-e.left)+i-c,d=Math.round(o.bottom-e.top)+i-l;a+=`<rect x="${c}" y="${l}" width="${u}" height="${d}" rx="${ye+i}" stroke="${C(n.color)}"${n.id===ge?` class="draft"`:``} />`}}ee.innerHTML=a}function E(){let e=p?.moved?J(p.from,p.to):d;g.style.setProperty(`--range`,d?.color||z[0].color),g.classList.toggle(`picking`,!!d),g.querySelectorAll(`[data-date]`).forEach(t=>{let n=t.dataset.date;t.classList.toggle(`in-range`,!!(e&&n>=e.start&&n<=e.end))})}function D(e,t){Object.assign(d,J(e,t));let n=_.querySelector(`form`);n.elements.start.value=d.start,n.elements.end.value=d.end,I(),x()}function O(e){m=null,d={id:null,type:`holiday`,title:``,noteText:``,repeatUntil:``,applyAll:!1,...U(`holiday`,r()),...e},f=null,F(),x()}function A(){d=null,f=null,_.innerHTML=``,x()}function P(e){let t=r().find(t=>t.id===e);t&&O({id:t.id,type:t.type,title:t.title,color:t.color,style:t.style,noteText:t.noteText,start:t.start_date,end:t.end_date})}function F(){let e=r().find(e=>e.id===d.id),t=e?ue(e,r()).length:0,n=d.id?[]:r().filter(e=>e.end_date>=s);_.innerHTML=`
      <form class="cal-form">
        <div class="cal-form-row">
          <div class="cal-types" role="group" aria-label="Tipo">
            ${z.map(e=>`<button type="button" class="cal-type" data-type="${e.key}" style="--c:${e.color}">${e.label}</button>`).join(``)}
          </div>
          <input type="text" name="title" value="${C(d.title)}" aria-label="Nome" maxlength="80" />
          <button type="button" class="ghost cal-close" data-close aria-label="Chiudi">✕</button>
        </div>
        <div class="cal-form-row">
          <label>Dal <input type="date" name="start" value="${d.start}" required /></label>
          <label>al <input type="date" name="end" value="${d.end}" required /></label>
          ${d.id?``:`<label class="cal-repeat">Ripeti ogni settimana fino al <input type="date" name="repeatUntil" /></label>`}
        </div>
        <div class="cal-form-row">
          <div class="cal-types" role="group" aria-label="Evidenziazione">
            ${ie.map(e=>`<button type="button" class="cal-type" data-style="${e.key}"><i class="cal-sample ${e.key}"></i>${e.label}</button>`).join(``)}
          </div>
          <div class="cal-colors" role="group" aria-label="Colore">
            ${ae.map(e=>`<button type="button" data-color="${e}" style="--c:${e}" aria-label="Colore ${e}"></button>`).join(``)}
            <input type="color" name="color" aria-label="Altro colore" title="Altro colore" />
          </div>
          ${t?`<label><input type="checkbox" name="applyAll" /> Stesso aspetto per tutti i «${C(e.title)}» (${t+1})</label>`:``}
        </div>
        <div class="cal-form-row">
          <input type="text" name="noteText" value="${C(d.noteText)}" placeholder="Note (facoltative)" aria-label="Note" />
          ${d.id?`<button type="button" class="ghost cal-delete" data-delete>Elimina</button>`:``}
          <button type="submit" class="cal-save"></button>
        </div>
        <p class="cal-form-msg" role="status"></p>
        ${n.length?`<details class="cal-marked">
                <summary>Già segnati da oggi in poi (${n.length})</summary>
                <div>${n.map(e=>`<button type="button" class="cal-marked-item" data-edit="${C(e.id)}" style="--c:${C(e.color)}"><strong>${C(e.title)}</strong> ${C(q(e.start_date,e.end_date))}</button>`).join(``)}</div>
              </details>`:``}
      </form>
    `,I()}function I(){let e=_.querySelector(`form`),t=B(d.type);e.elements.title.placeholder=`Nome (${t.label})`,e.querySelectorAll(`[data-type]`).forEach(e=>e.setAttribute(`aria-pressed`,e.dataset.type===d.type)),e.style.setProperty(`--c`,d.color),e.elements.color.value=d.color,e.querySelectorAll(`[data-style]`).forEach(e=>e.setAttribute(`aria-pressed`,e.dataset.style===d.style)),e.querySelectorAll(`[data-color]`).forEach(e=>e.setAttribute(`aria-pressed`,e.dataset.color===d.color));let n=H(d.start,d.end),r=e.querySelector(`.cal-save`);if(d.id)r.textContent=`Salva`;else{e.querySelector(`.cal-repeat`).hidden=n>6;let t=fe(d.start,d.end,d.repeatUntil).length;r.textContent=t>1?`Segna ${t} settimane`:n===1?`Segna 1 giorno`:`Segna ${n} giorni`}let i=e.querySelector(`.cal-form-msg`);i.classList.remove(`error`),i.textContent=f?`Dal ${K(f)}: ora clicca l'ultimo giorno.`:`${t.hint} Per scegliere le date trascina sui giorni, oppure clicca il primo e l'ultimo.`}async function L(e){let t=_.querySelector(`form`),n=t.querySelectorAll(`button`);n.forEach(e=>e.disabled=!0);try{await e(),A()}catch(e){n.forEach(e=>e.disabled=!1);let r=t.querySelector(`.cal-form-msg`);r.classList.add(`error`),r.textContent=`Errore: `+e.message}}function R(e){return document.elementsFromPoint(e.clientX,e.clientY).find(e=>e.matches(`.cal-cell[data-date]`)&&g.contains(e))?.dataset.date||null}return g.addEventListener(`pointerdown`,e=>{if(h=!1,e.button!==0||e.pointerType!==`mouse`)return;let t=R(e);if(!t)return;p={from:t,to:t,moved:!1};let n=e=>{let t=R(e);t&&t!==p.to&&(p.to=t,p.moved=!0,E())},r=e=>{window.removeEventListener(`pointermove`,n),window.removeEventListener(`pointerup`,r),window.removeEventListener(`pointercancel`,r);let{to:i,moved:a}=p;p=null,a&&(h=!0,e.type===`pointercancel`||t===i&&!d?E():d?(f=null,D(t,i)):O(J(t,i)))};window.addEventListener(`pointermove`,n),window.addEventListener(`pointerup`,r),window.addEventListener(`pointercancel`,r)}),g.addEventListener(`click`,e=>{let t=h&&e.detail>0;if(h=!1,t)return;let n=e.target.closest(`[data-bar]`);if(n){P(n.dataset.bar);return}let r=e.target.closest(`[data-date]`)?.dataset.date;if(r){if(d){let e=f;f=e?null:r,D(e||r,r)}else c=r,m=null,x(),i(c)}}),v.addEventListener(`click`,async e=>{let t=e.target.closest(`button`);if(!t)return;if(`undo`in t.dataset){let{run:e}=m;m=null,t.disabled=!0;try{await a(e)}catch(e){j(`Errore: `+e.message)}S();return}let{remove:n,removeDay:i,edit:o}=t.dataset;if(o){P(o);return}let s=r().find(e=>e.id===(n||i));if(!s)return;let l=c;n?w(`«${s.title}» rimosso dal calendario.`,()=>W(s)):w(`${K(l)} tolto da «${s.title}».`,()=>he(s,l))}),e.querySelector(`.cal-head`).addEventListener(`click`,e=>{if(e.target.closest(`[data-new-period]`)){d?A():O({start:c,end:c});return}if(e.target.closest(`[data-today]`)){l=o.getFullYear(),u=o.getMonth(),c=s,x(),i(c);return}let t=e.target.closest(`[data-nav]`);if(!t)return;let n=new Date(l,u+Number(t.dataset.nav),1);l=n.getFullYear(),u=n.getMonth(),x()}),_.addEventListener(`click`,e=>{let t=e.target.closest(`button`);if(t&&d){if(`close`in t.dataset)A();else if(t.dataset.edit){let e=r().find(e=>e.id===t.dataset.edit);if(!e)return;l=Number(e.start_date.slice(0,4)),u=Number(e.start_date.slice(5,7))-1,P(e.id)}else if(t.dataset.type){let e=B(t.dataset.type),n=U(d.type,r());d.color===n.color&&d.style===n.style&&Object.assign(d,U(e.key,r())),d.type=e.key,I(),x()}else if(t.dataset.color)d.color=t.dataset.color,I(),x();else if(t.dataset.style)d.style=t.dataset.style,I(),x();else if(`delete`in t.dataset){let e=r().find(e=>e.id===d.id);if(!e)return;A(),w(`«${e.title}» rimosso dal calendario.`,()=>W(e))}}}),_.addEventListener(`input`,e=>{let{name:t,value:n}=e.target;t===`noteText`&&(d.noteText=n),(t===`title`||t===`color`)&&(d[t]=n,t===`color`&&I(),x())}),_.addEventListener(`change`,e=>{let{name:t,value:n}=e.target;t===`applyAll`?d.applyAll=e.target.checked:t===`repeatUntil`?(d.repeatUntil=n,I()):t===`start`&&n?(f=null,D(n,n>d.end?n:d.end)):t===`end`&&n&&(f=null,D(n<d.start?n:d.start,n))}),_.addEventListener(`submit`,e=>{e.preventDefault();let t={...d},n=r().find(e=>e.id===d.id),i=n&&d.applyAll?ue(n,r()):[];L(()=>a(()=>pe(t,i)))}),e.addEventListener(`keydown`,e=>{e.key===`Escape`&&d&&A()}),x(),new ResizeObserver(T).observe(g),{refresh:x}}var Te=[`domenica`,`lunedì`,`martedì`,`mercoledì`,`giovedì`,`venerdì`,`sabato`];function Y(){let e=new Date;return M(e.getFullYear(),e.getMonth(),e.getDate())}function Ee(e){let[t,n,r]=e.split(`-`).map(Number);return`${Te[new Date(t,n-1,r,12,0,0).getDay()]} ${r} ${N[n-1].toLowerCase()} ${t}`}function X(e){if(!e)return``;let[t,n,r]=e.slice(0,10).split(`-`).map(Number);return!t||!n||!r?e:`${r} ${N[n-1].slice(0,3).toLowerCase()}`}function De(e){return`${String(Math.floor(e/60)).padStart(2,`0`)}:${String(e%60).padStart(2,`0`)}`}function Oe(e){if(!e)return`0 h`;let t=e/60;return t>=10?`${Math.round(t)} h`:`${t.toFixed(1).replace(/\.0$/,``)} h`}async function ke(e,t){let n=Y();c(a());let[,r,i]=n.split(`-`).map(Number);e.innerHTML=`
    <main class="home">
      <div class="bento-grid">
        <section class="card bento-hero">
          <div class="bento-hero-inner">
            <div class="bento-hero-left">
              <div class="bento-date-badge">${N[r-1].slice(0,3).toUpperCase()} <span>${i}</span></div>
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
  `,e.querySelector(`#user-name`).textContent=t.user.email.split(`@`)[0],await Z(e,{session:t,selectedDate:n,selectedSemesterId:`all`,dayNoteSubjectId:``,editingAnn:null,year:null,semesters:[],subjects:[],items:[],exams:[],sessions:[],tasks:[],reviews:[],annotations:[],events:[],timetable:[],dailyActivities:[],dailyLogs:[],dailyLogMap:new Map,calCtrl:null})}async function Z(n,a){let o=a.session.user.id,s=0,c=(e,t)=>e.catch(()=>(s++,t)),[f,p,ee,y,b,x,S,C,w,E,D,O,k]=await Promise.all([c(r(o),null),c(t(),null),c(u(),[]),c(i(),[]),c(v(),[]),c(g(),[]),c(_(),[]),c(ne(),[]),c(d(),[]),c(e(),[]),c(l(),[]),c(h(),[]),c(te(),[])]);n.querySelector(`#calendar`)&&(f?.display_name&&(n.querySelector(`#user-name`).textContent=f.display_name),Me(n,a,s),a.year=p,a.semesters=p?await m(p.id).catch(()=>[]):[],a.subjects=ee,a.items=y,a.exams=b,a.sessions=x,a.tasks=S,a.reviews=C,a.annotations=w,a.events=E.map(se),a.timetable=D,a.dailyActivities=O,a.dailyLogs=k,a.dailyLogMap=T(k),a.selectedSemesterId===`all`&&a.semesters.length===1&&(a.selectedSemesterId=a.semesters[0].id),Pe(n,a),Fe(n,a),Ie(n,a),Le(n,a),Q(n,a),a.calCtrl?a.calCtrl.refresh():a.calCtrl=we(n.querySelector(`#calendar`),{initialDate:a.selectedDate,getDayMeta:e=>Ne(e,a),getPeriods:()=>a.events,onSelect:e=>{a.selectedDate=e,$(n,a)},onChange:async e=>{try{return await e()}finally{await Z(n,a)}}}),$(n,a))}var Ae=`sm-last-backup`,je=14;function Me(e,t,n){let r=e.querySelector(`#home-notice`);if(!r)return;if(n){r.hidden=!1,r.innerHTML=`<span>⚠️ Alcuni dati non si sono caricati: controlla la connessione.</span>
      <button type="button" class="ghost" id="home-retry">Riprova</button>`,r.querySelector(`#home-retry`).addEventListener(`click`,()=>Z(e,t));return}let i=localStorage.getItem(Ae),a=i?Math.floor((Date.now()-new Date(i).getTime())/864e5):null;a!==null&&a<je?(r.hidden=!0,r.innerHTML=``):(r.hidden=!1,r.innerHTML=`<span>💾 ${a===null?`Da questo dispositivo non hai ancora fatto un backup.`:`L’ultimo backup è di ${a} giorni fa.`}</span>
    <a href="#impostazioni" class="home-notice-link">Fai un backup</a>`)}function Ne(e,t){let n=(new Date(e+`T12:00:00`).getDay()+6)%7,r=t.events.filter(t=>t.start_date<=e&&t.end_date>=e),i=r.filter(e=>e.kind===`holiday`),a=r.filter(e=>e.kind!==`holiday`),o=[];for(let n of t.exams)for(let t of n.exam_appointments||[])t.exam_date===e&&o.push({examId:n.id,examTitle:n.title,color:n.subjects?.color||`#ff5a5f`,label:t.label,time:t.exam_time,location:t.location,outcome:t.outcome});let s=t.sessions.filter(t=>t.status===`planned`&&t.planned_date===e),c=t.sessions.filter(t=>t.status===`completed`&&A(t.ended_at||t.started_at||t.created_at)===e),l=t.reviews.filter(t=>t.due_date===e),u=t.tasks.filter(t=>t.due_date===e),d=t.annotations.filter(t=>t.note_date===e),f=t.timetable.filter(e=>e.day_of_week===n).sort((e,t)=>e.start_minutes-t.start_minutes),p=t.dailyActivities.filter(n=>E(n,e)||w(t.dailyLogMap,n.id,e));return{isHoliday:i.length>0,periods:r,holidays:i,events:a,exams:o,plannedSessions:s,completedSessions:c,reviews:l,tasks:u,annotations:d,lessons:f,dailyActivities:p}}function Pe(e,t){let n=e.querySelector(`#year`),r=e.querySelector(`#semester-wrap`);n&&r&&(t.year?(n.textContent=`Anno accademico ${t.year.label}`,t.semesters.length>1?(r.innerHTML=`
      <select id="home-sem-select" aria-label="Filtra semestre">
        <option value="all" ${t.selectedSemesterId===`all`?`selected`:``}>Tutti i semestri</option>
        ${t.semesters.map(e=>`<option value="${e.id}" ${e.id===t.selectedSemesterId?`selected`:``}>${C(e.name)}</option>`).join(``)}
      </select>
    `,r.querySelector(`#home-sem-select`).addEventListener(`change`,n=>{t.selectedSemesterId=n.target.value,Fe(e,t)})):r.innerHTML=t.semesters.length===1?`<span class="muted">${C(t.semesters[0].name)}</span>`:``):(r.innerHTML=``,n.innerHTML=`<button type="button" class="ghost" id="create-year">Crea anno accademico 2026/2027</button>`,n.querySelector(`#create-year`).addEventListener(`click`,async()=>{try{await ee(`2026/2027`,!0)}catch(e){n.textContent=`Errore: `+e.message;return}Z(e,t)})))}function Fe(e,t){let n=e.querySelector(`#home-stats`);if(!n)return;let r=t.selectedSemesterId===`all`?t.subjects:t.subjects.filter(e=>e.semester_id===t.selectedSemesterId),i=new Set(r.map(e=>e.id)),a=t.sessions.filter(e=>e.status===`completed`&&(t.selectedSemesterId===`all`||!e.subject_id||i.has(e.subject_id))),o=a.reduce((e,t)=>e+(t.duration_minutes||0),0),s=r.map(e=>D(O(t.items.filter(t=>t.subject_id===e.id)))).filter(e=>e!=null),c=s.length?Math.round(s.reduce((e,t)=>e+t,0)/s.length):0,l=t.tasks.filter(e=>t.selectedSemesterId===`all`||!e.subject_id||i.has(e.subject_id)),u=l.filter(e=>e.is_done).length,d=Y(),f=t.reviews.filter(e=>e.status===`pending`&&e.due_date<d&&(t.selectedSemesterId===`all`||!e.program_items?.subject_id||i.has(e.program_items.subject_id))).length;n.innerHTML=`
    <span><strong>${Oe(o)}</strong> studiate</span>
    <span><strong>${c}%</strong> programma</span>
    <span><strong>${u}/${l.length}</strong> cose da fare</span>
    <span><strong class="${f?`home-warn`:``}">${f}</strong> ripassi in ritardo</span>
    <span><strong>${a.length}</strong> sessioni</span>
  `}function Ie(e,t){let n=e.querySelector(`#home-daily`);if(!n)return;let r=Y(),i=t.dailyActivities.filter(e=>E(e,r)),a=i.filter(e=>w(t.dailyLogMap,e.id,r)).length,o=i.length?Math.round(a/i.length*100):0;n.innerHTML=`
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
            ${i.map(e=>{let n=w(t.dailyLogMap,e.id,r);return`
                  <li class="bento-daily-item${n?` done`:``}">
                    <label>
                      <input type="checkbox" data-home-daily="${e.id}" ${n?`checked`:``} />
                      <span class="dot" style="background:${C(e.color||`#7fd6a0`)}"></span>
                      <span class="bento-daily-title">${C(e.title)}</span>
                    </label>
                  </li>
                `}).join(``)}
          </ul>`:`<p class="muted home-ov-empty">Nessuna attività programmata per oggi.</p>`}
  `,n.querySelectorAll(`[data-home-daily]`).forEach(n=>n.addEventListener(`change`,async()=>{try{await b(n.dataset.homeDaily,r,n.checked),await Z(e,t)}catch(e){j(`Errore: `+e.message)}}))}function Le(e,t){let n=e.querySelector(`#home-upcoming`);if(!n)return;let r=Y(),i=new Date(r+`T12:00:00`),a=[];for(let e of t.exams)if(e.status!==`passed`){for(let t of e.exam_appointments||[])if(t.outcome===`scheduled`&&t.exam_date>=r){let n=Math.round((new Date(t.exam_date+`T12:00:00`)-i)/864e5);a.push({title:e.title,label:t.label,date:t.exam_date,days:n,color:e.subjects?.color||`#ff5a5f`})}}a.sort((e,t)=>e.date.localeCompare(t.date));let o=t.sessions.filter(e=>e.status===`planned`&&(!e.planned_date||e.planned_date>=r)).sort((e,t)=>(e.planned_date||`9`).localeCompare(t.planned_date||`9`)).slice(0,3),s=t.tasks.filter(e=>!e.is_done).sort((e,t)=>(e.due_date||`9`).localeCompare(t.due_date||`9`)).slice(0,3);n.innerHTML=`
    <div class="home-ov-grid">
      <div class="home-ov-col">
        <div class="home-ov-head">
          <h3>Prossimi esami</h3>
          <a href="#esami" class="home-ov-link">Apri ›</a>
        </div>
        ${a.length?`<div class="home-ov-list">
                ${a.slice(0,3).map(e=>`
                  <div class="home-ov-item">
                    <span class="dot" style="background:${C(e.color)}"></span>
                    <div class="home-ov-main">
                      <strong>${C(e.title)}</strong>
                      <small class="muted">${C(e.label)} · ${X(e.date)}</small>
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
                    <span class="dot" style="background:${C(e.subjects?.color||`#4f8cff`)}"></span>
                    <div class="home-ov-main">
                      <strong>${C(e.subjects?.name||`Sessione`)}</strong>
                      ${e.notes?`<small class="muted">${C(e.notes)}</small>`:``}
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
                    <span class="dot" style="background:${C(e.subjects?.color||`#ffa545`)}"></span>
                    <div class="home-ov-main">
                      <strong>${C(e.title)}</strong>
                      ${e.subjects?`<small class="muted">${C(e.subjects.name)}</small>`:``}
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
                  <div class="home-ann-item" style="--c:${C(e.subjects?.color||`#ffd23f`)}">
                    <div class="home-ann-meta">
                      <span class="dot" style="background:${C(e.subjects?.color||`#ffd23f`)}"></span>
                      <strong>${C(e.subjects?.name||`Generale`)}</strong>
                      ${e.program_items?.title?`<span class="badge">${C(e.program_items.title)}</span>`:``}
                      <span class="muted">${X(e.note_date)}</span>
                      <span class="set-spacer"></span>
                      <button type="button" class="ghost day-mini-btn" data-home-resolve="${e.id}">Risolvi</button>
                      <button type="button" class="ghost day-mini-btn" data-home-edit-ann="${e.id}" aria-label="Modifica">✎</button>
                    </div>
                    ${t.editingAnn?.location===`home`&&t.editingAnn?.id===e.id?L(t.editingAnn,t.subjects,t.items,`home-ann-edit-form`):`<p class="home-ann-text">${C(F(e.content))}</p>`}
                  </div>`).join(``)}
              </div>`:`<p class="muted home-ov-empty">Nessun punto aperto da approfondire.</p>`}
      </div>

      <div class="home-ann-col">
        <h4>Ultime annotazioni</h4>
        ${i.length?`<div class="home-ann-list">
                ${i.map(e=>`
                  <div class="home-ann-item${e.is_resolved?` resolved`:``}" style="--c:${C(e.subjects?.color||`#4f8cff`)}">
                    <div class="home-ann-meta">
                      <span class="dot" style="background:${C(e.subjects?.color||`#4f8cff`)}"></span>
                      <strong>${C(e.subjects?.name||`Generale`)}</strong>
                      <span class="badge">${C(re[e.kind]||`Nota`)}</span>
                      ${e.program_items?.title?`<span class="badge">${C(e.program_items.title)}</span>`:``}
                      <span class="muted">${X(e.note_date)}</span>
                      <span class="set-spacer"></span>
                      <button type="button" class="ghost day-mini-btn" data-home-edit-ann="${e.id}" aria-label="Modifica">✎</button>
                    </div>
                    ${t.editingAnn?.location===`home`&&t.editingAnn?.id===e.id?L(t.editingAnn,t.subjects,t.items,`home-ann-edit-form`):`<p class="home-ann-text">${C(F(e.content))}</p>`}
                  </div>`).join(``)}
              </div>`:`<p class="muted home-ov-empty">Ancora nessuna annotazione salvata.</p>`}
      </div>
    </div>
  `,n.querySelectorAll(`.home-ann-text`).forEach(e=>{if(e.scrollHeight<=e.clientHeight+1)return;let t=document.createElement(`button`);t.type=`button`,t.className=`home-ann-more`,t.textContent=`Mostra tutto`,t.addEventListener(`click`,()=>{t.textContent=e.classList.toggle(`expanded`)?`Mostra meno`:`Mostra tutto`}),e.after(t)}),n.querySelectorAll(`[data-home-resolve]`).forEach(n=>n.addEventListener(`click`,async()=>{try{await p(n.dataset.homeResolve,{is_resolved:!0}),await Z(e,t)}catch(e){j(`Errore: `+e.message)}})),n.querySelectorAll(`[data-home-edit-ann]`).forEach(r=>r.addEventListener(`click`,()=>{let i=t.annotations.find(e=>e.id===r.dataset.homeEditAnn);i&&(t.editingAnn=t.editingAnn?.location===`home`&&t.editingAnn?.id===i.id?null:I(i,{location:`home`}),Q(e,t),n.querySelector(`#home-ann-edit-form textarea`)?.focus())})),t.editingAnn?.location===`home`&&R(n.querySelector(`#home-ann-edit-form`),t.editingAnn,{onSubjectChange:()=>Q(e,t),onCancel:()=>{t.editingAnn=null,Q(e,t)},onSave:async(n,r)=>{try{await p(n,r),t.editingAnn=null,await Z(e,t)}catch(e){j(`Errore: `+e.message)}}})}function $(e,t){let r=e.querySelector(`#day-detail`);if(!r)return;let i=t.selectedDate,a=Y(),c=Ne(i,t),l=c.annotations,u=[...i===a?t.reviews.filter(e=>e.status===`pending`&&e.due_date<a):[],...c.reviews],d=[...i===a?t.tasks.filter(e=>!e.is_done&&e.due_date&&e.due_date<a).sort((e,t)=>e.due_date.localeCompare(t.due_date)):[],...c.tasks],m=![c.exams,c.periods,c.lessons,c.plannedSessions,d,u,c.completedSessions,i===a?[]:c.dailyActivities].some(e=>e.length),h=t.dayNoteSubjectId?t.items.filter(e=>e.subject_id===t.dayNoteSubjectId):[];r.innerHTML=`
    <div class="day-head">
      <div class="day-head-info">
        <h3>${i===a?`Oggi · `:``}${C(Ee(i))}</h3>
        ${c.periods.length?`<div class="day-period-badges">
                ${c.periods.map(e=>`<span class="badge" style="border-color:${C(e.color)}; color:${C(e.color)}">${C(e.title)}</span>`).join(``)}
              </div>`:``}
      </div>
    </div>

    <div class="day-sections">
      ${m?`<p class="muted day-empty">Niente in programma per questa giornata.</p>`:``}
      ${c.exams.length||c.periods.length?`<div class="day-block">
        <h4>Impegni ed esami</h4>
        <ul class="day-list">
                ${c.exams.map(e=>`
                  <li class="day-exam-item" style="--c:${C(e.color)}">
                    <strong>Esame: ${C(e.examTitle)}</strong> (${C(e.label)}${e.time?` · ${e.time.slice(0,5)}`:``}${e.location?` · ${C(e.location)}`:``})
                    <a href="#esami">Apri</a>
                  </li>
                `).join(``)}
                ${c.periods.map(e=>`
                  <li>
                    <span class="dot day-inline-dot" style="background:${C(e.color)}"></span>
                    <strong>${C(e.title)}</strong>
                    <span class="muted">(${X(e.start_date)}${e.end_date===e.start_date?``:` → ${X(e.end_date)}`})</span>
                    ${e.noteText?`<span class="muted">· ${C(e.noteText)}</span>`:``}
                  </li>
                `).join(``)}
              </ul>
      </div>`:``}
      ${c.lessons.length?`<div class="day-block">
        <h4>Orario</h4>
        ${c.isHoliday?`<p class="muted">Giorno di vacanza: lezioni ordinarie sospese.</p>`:`<div class="day-timetable">
                  ${c.lessons.map(e=>`
                    <span class="day-tt-pill" style="border-left:4px solid ${C(e.color)}">
                      <strong>${De(e.start_minutes)}–${De(e.end_minutes)}</strong> ${C(e.title)}
                    </span>
                  `).join(``)}
                </div>`}
      </div>`:``}
      ${c.plannedSessions.length?`<div class="day-block">
        <h4>Sessioni programmate</h4>
        <ul class="day-list">
                ${c.plannedSessions.map(e=>`
                  <li>
                    <strong>${C(e.subjects?.name||`Sessione di studio`)}</strong>
                    ${e.planned_start?`· ${e.planned_start.slice(0,5)}`:``}
                    ${e.notes?`<span class="muted">· ${C(e.notes)}</span>`:``}
                    <a href="#sessioni">Vai a Sessioni</a>
                  </li>
                `).join(``)}
              </ul>
      </div>`:``}
      ${d.length?`<div class="day-block">
        <h4>Attività da completare</h4>
        <ul class="day-list">
                ${d.map(e=>`
                  <li class="day-check-item${e.is_done?` done`:``}">
                    <label>
                      <input type="checkbox" data-day-task="${e.id}" ${e.is_done?`checked`:``} />
                      <span>${C(e.title)}</span>
                      ${e.subjects?`<small class="muted">(${C(e.subjects.name)})</small>`:``}
                      ${!e.is_done&&e.due_date<a?`<small class="badge badge-late">Scaduta · ${X(e.due_date)}</small>`:``}
                    </label>
                  </li>
                `).join(``)}
              </ul>
      </div>`:``}
      ${u.length?`<div class="day-block">
        <h4>Ripassi previsti</h4>
        <ul class="day-list">
                ${u.map(e=>{let t=e.status===`pending`&&e.due_date<a;return`
                      <li class="${t?`day-overdue`:``}">
                        <strong>${C(e.program_items?.title||`Argomento`)}</strong>
                        ${e.program_items?.subjects?`<span class="muted">· ${C(e.program_items.subjects.name)}</span>`:``}
                        <span class="badge">${t?`In ritardo`:e.status===`completed`?`Svolto`:`Previsto`}</span>
                        <a href="#ripassi">Apri</a>
                      </li>
                    `}).join(``)}
              </ul>
      </div>`:``}
      ${c.completedSessions.length?`<div class="day-block">
        <h4>Sessioni effettivamente svolte</h4>
        <ul class="day-list">
                ${c.completedSessions.map(e=>`
                  <li>
                    <strong>${C(e.subjects?.name||`Sessione libera`)}</strong> · ${e.duration_minutes} min
                    ${e.comprehension_rating?`· ${e.comprehension_rating}/5`:``}
                    ${e.notes?`<div class="muted">${C(e.notes)}</div>`:``}
                  </li>
                `).join(``)}
              </ul>
      </div>`:``}
      ${i!==a&&c.dailyActivities.length?`<div class="day-block">
        <div class="day-ann-head">
          <h4>Attività giornaliere (${c.dailyActivities.filter(e=>w(t.dailyLogMap,e.id,i)).length}/${c.dailyActivities.length})</h4>
          <a href="#attivita-giornaliere" class="home-ov-link">Gestisci ›</a>
        </div>
        <ul class="day-list">
                ${c.dailyActivities.map(e=>{let n=w(t.dailyLogMap,e.id,i);return`
                      <li class="day-check-item${n?` done`:``}">
                        <label>
                          <input type="checkbox" data-day-daily-act="${e.id}" ${n?`checked`:``} />
                          <span class="dot" style="background:${C(e.color||`#7fd6a0`)}"></span>
                          <span>${C(e.title)}</span>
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
                  <div class="day-ann-item${e.is_resolved?` resolved`:``}" style="--c:${C(e.subjects?.color||`#4f8cff`)}">
                    <div class="day-ann-meta">
                      <span class="dot" style="background:${C(e.subjects?.color||`#4f8cff`)}"></span>
                      <strong>${C(e.subjects?.name||`Generale`)}</strong>
                      <span class="badge">${C(re[e.kind]||`Nota`)}</span>
                      ${e.program_items?.title?`<span class="badge">${C(e.program_items.title)}</span>`:``}
                      <span class="set-spacer"></span>
                      ${e.kind===`deepen`?`<button type="button" class="ghost day-mini-btn" data-day-resolve="${e.id}" data-resolved="${e.is_resolved?`1`:`0`}">${e.is_resolved?`Risolto ✓`:`Risolvi`}</button>`:``}
                      <button type="button" class="ghost day-mini-btn" data-day-edit-ann="${e.id}" aria-label="Modifica">✎</button>
                      <button type="button" class="ghost day-mini-btn" data-day-del-ann="${e.id}" aria-label="Elimina">✕</button>
                    </div>
                    ${t.editingAnn?.location===`day`&&t.editingAnn?.id===e.id?L(t.editingAnn,t.subjects,t.items,`day-ann-edit-form`):`<p class="day-ann-text">${C(F(e.content))}</p>`}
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
              ${t.subjects.map(e=>`<option value="${e.id}" ${e.id===t.dayNoteSubjectId?`selected`:``}>${C(e.name)}</option>`).join(``)}
            </select>
            <select name="program_item_id" aria-label="Argomento">
              <option value="">Argomento (facoltativo)</option>
              ${h.map(e=>`<option value="${e.id}">${C(e.title)}</option>`).join(``)}
            </select>
          </div>
          <textarea name="content" rows="2" aria-label="Testo dell'annotazione" placeholder="Scrivi un'annotazione della lezione, un dubbio da approfondire o una nota..." required></textarea>
          <div class="row">
            <button type="submit">Salva annotazione</button>
          </div>
        </form>
      </div>
    </div>
  `,r.querySelectorAll(`[data-day-daily-act]`).forEach(n=>n.addEventListener(`change`,async()=>{try{await b(n.dataset.dayDailyAct,i,n.checked),await Z(e,t)}catch(e){j(`Errore: `+e.message)}})),r.querySelectorAll(`[data-day-task]`).forEach(n=>n.addEventListener(`change`,async()=>{let r=n.dataset.dayTask,i=n.checked,a=t.tasks.find(e=>e.id===r);try{await o(r,{is_done:i});for(let e of a?.task_subitems||[])e.is_done!==i&&await s(e.id,{is_done:i});await Z(e,t)}catch(e){j(`Errore: `+e.message)}})),r.querySelectorAll(`[data-day-resolve]`).forEach(n=>n.addEventListener(`click`,async()=>{try{await p(n.dataset.dayResolve,{is_resolved:n.dataset.resolved!==`1`}),await Z(e,t)}catch(e){j(`Errore: `+e.message)}})),r.querySelectorAll(`[data-day-edit-ann]`).forEach(n=>n.addEventListener(`click`,()=>{let i=t.annotations.find(e=>e.id===n.dataset.dayEditAnn);i&&(t.editingAnn=t.editingAnn?.location===`day`&&t.editingAnn?.id===i.id?null:I(i,{location:`day`}),$(e,t),r.querySelector(`#day-ann-edit-form textarea`)?.focus())})),t.editingAnn?.location===`day`&&R(r.querySelector(`#day-ann-edit-form`),t.editingAnn,{onSubjectChange:()=>$(e,t),onCancel:()=>{t.editingAnn=null,$(e,t)},onSave:async(n,r)=>{try{await p(n,r),t.editingAnn=null,await Z(e,t)}catch(e){j(`Errore: `+e.message)}}}),r.querySelectorAll(`[data-day-del-ann]`).forEach(r=>r.addEventListener(`click`,async()=>{if(await P(`Eliminare questa annotazione?`))try{await n(r.dataset.dayDelAnn),t.editingAnn?.id===r.dataset.dayDelAnn&&(t.editingAnn=null),await Z(e,t)}catch(e){j(`Errore: `+e.message)}})),r.querySelector(`#day-note-subj`).addEventListener(`change`,n=>{t.dayNoteSubjectId=n.target.value;let i=r.querySelector(`#day-note-form`),a=i.elements.kind.value,o=i.elements.content.value;$(e,t);let s=r.querySelector(`#day-note-form`);s&&(s.elements.kind.value=a,s.elements.content.value=o)}),r.querySelector(`#day-note-form`).addEventListener(`submit`,async n=>{n.preventDefault();let r=n.target;try{await f({note_date:i,kind:r.kind.value,subject_id:r.subject_id.value||null,program_item_id:r.program_item_id.value||null,content:r.content.value.trim()}),await Z(e,t)}catch(e){j(`Errore: `+e.message)}})}export{ke as renderHome};