import{$ as e,At as t,Bt as n,Ct as r,Dt as i,Et as a,Lt as o,Mt as s,N as c,Ot as l,P as u,cn as d,ct as f,d as p,dt as m,f as h,gn as g,gt as _,ht as ee,jt as v,lt as y,mt as te,nn as b,nt as ne,p as x,pn as S,pt as C,tn as w,tt as T,ut as E,xt as D,zt as O}from"./index-DPqLTEfg.js";import{c as k,d as A,f as j,i as M,s as N}from"./daily-VoIvH0LI.js";import{r as P,t as F}from"./format-CkCJLQar.js";import{l as re,r as ie}from"./calculations-BiiBCiSM.js";import{a as ae,i as oe,n as I,o as L,r as R,t as se}from"./confirm-DoTiNOz6.js";import{a as ce,i as le,n as ue,r as de,t as fe}from"./annotations-BGqrBsUg.js";import{n as pe,p as me}from"./plan-BK6ltDbe.js";import{d as he,f as ge,i as _e,l as ve,n as ye,p as z}from"./state-0BgybOAY.js";var B=[{key:`holiday`,label:`Vacanza`,color:`#c5c9d3`,style:`fill`,hint:`Niente lezioni: il Piano sposta lo studio negli altri giorni.`},{key:`session`,label:`Sessione`,color:`#5fd0d0`,style:`outline`,hint:`Periodo di esami: le lezioni restano in calendario.`},{key:`event`,label:`Impegno`,color:`#b69cff`,style:`outline`,hint:`Viaggi, visite e simili: le lezioni restano in calendario.`}],be=[{key:`outline`,label:`Contorno`},{key:`fill`,label:`Sfondo`},{key:`both`,label:`Contorno e sfondo`},{key:`bar`,label:`Striscia`}],xe=[`#c5c9d3`,`#6fcf97`,`#5fd0d0`,`#b69cff`,`#4f8cff`,`#e0a0dc`,`#ff7b7b`,`#ffa545`,`#ffd23f`],Se=60;function V(e){return B.find(t=>t.key===e)||B[2]}function H(e,t){let[n,r,i]=e.split(`-`).map(Number),a=new Date(n,r-1,i+t,12,0,0);return L(a.getFullYear(),a.getMonth(),a.getDate())}function U(e,t){return Math.round((new Date(t+`T12:00:00`)-new Date(e+`T12:00:00`))/864e5)+1}function Ce(e){let t=(e.notes||``).match(/^(?:\[color:(#[0-9a-f]{6})\]\s*)?(?:\[type:(session|event)\]\s*)?(?:\[style:(outline|fill|both|bar)\]\s*)?(.*)$/is),n=e.kind===`holiday`?`holiday`:t[2]?.toLowerCase()||(/^sessione/i.test(e.title||``)?`session`:`event`);return{...e,type:n,color:t[1]?.toLowerCase()||V(n).color,style:t[3]?.toLowerCase()||V(n).style,noteText:t[4].trim()}}function we({type:e,color:t,style:n,noteText:r}){return[`[color:${t}]`,e===`holiday`?``:`[type:${e}]`,`[style:${n}]`,r].filter(Boolean).join(` `)}function Te(e,t){return e.type===t.type&&e.color===t.color&&e.style===t.style&&e.title.trim().toLowerCase()===t.title.trim().toLowerCase()}function W(e,t){let n=V(e),r=t.filter(e=>e.type===n.key&&e.title.toLowerCase()===n.label.toLowerCase()).sort((e,t)=>t.created_at.localeCompare(e.created_at))[0];return{color:(r||n).color,style:(r||n).style}}function Ee(e,t){return t.filter(t=>t.id!==e.id&&t.type===e.type&&t.title.toLowerCase()===e.title.toLowerCase())}async function De(e){let t=(await C()).map(Ce),{start:r,end:i,noteText:a}=e,o=[],s=()=>t.find(t=>t.id!==e.id&&!o.includes(t)&&Te(e,t)&&r<=H(t.end_date,1)&&i>=H(t.start_date,-1));for(let e=s();e;e=s())o.push(e),e.start_date<r&&(r=e.start_date),e.end_date>i&&(i=e.end_date),a||=e.noteText;let c={title:e.title,kind:e.type===`holiday`?`holiday`:`event`,start_date:r,end_date:i,notes:we({...e,noteText:a})},l=e.id||o.shift()?.id;l?await n(l,c):await x(c);for(let e of o)await u(e.id)}function Oe(e,t,n){let r=[e];if(!n||U(e,t)>6)return r;for(let t=H(e,7);t<=n&&r.length<Se;t=H(t,7))r.push(t);return r}async function ke(e,t=[]){let r=U(e.start,e.end)-1,i={...e,title:e.title.trim()||V(e.type).label,noteText:e.noteText.trim()};for(let e of t)await n(e.id,{notes:we({...e,color:i.color,style:i.style})});let a=e.id?[e.start]:Oe(e.start,e.end,e.repeatUntil);for(let e of a)await De({...i,start:e,end:H(e,r)})}function Ae({title:e,kind:t,start_date:n,end_date:r,subject_id:i,notes:a}){return{title:e,kind:t,start_date:n,end_date:r,subject_id:i,notes:a}}async function G(e){return await u(e.id),()=>x(Ae(e))}async function je(e,t){let{id:r,start_date:i,end_date:a}=e;if(i===a)return G(e);let o=()=>n(r,{start_date:i,end_date:a});if(t===i)return await n(r,{start_date:H(t,1)}),o;if(t===a)return await n(r,{end_date:H(t,-1)}),o;let s=await x({...Ae(e),start_date:H(t,1)});return await n(r,{end_date:H(t,-1)}),async()=>{await o(),await u(s.id)}}var Me=`draft`,Ne=3,Pe=3,Fe=10,Ie=e=>e.style===`outline`||e.style===`both`,Le=e=>e.style===`fill`||e.style===`both`,K={session:{label:`Sessioni di studio`,color:`#4f8cff`},review:{label:`Ripassi`,color:`#e0a0dc`},task:{label:`Scadenze`,color:`#ffa545`},lesson:{label:`Orario`,color:`#7fd6a0`},note:{label:`Annotazioni`,color:`#ffd23f`}};function q(e){let[,t,n]=e.split(`-`).map(Number);return`${n} ${R[t-1].slice(0,3).toLowerCase()}`}function J(e,t){let n=U(e,t);return n===1?q(e):`${q(e)} → ${q(t)} · ${n} giorni`}function Re(e,t){return e<=t?{start:e,end:t}:{start:t,end:e}}function ze(e){let t=[...e].sort((e,t)=>U(t.start_date,t.end_date)-U(e.start_date,e.end_date)),n=new Map;for(let e of t){let t=[...n].filter(([t])=>t.start_date<=e.end_date&&t.end_date>=e.start_date).map(([,e])=>e),r=0;for(;t.includes(r);)r++;n.set(e,r)}return n}function Be(e,t){let n=[],r=new Map;e.forEach((e,i)=>{for(let a of e?.periods||[]){let o=e?.iso===a.start_date||e?.iso===t;if(a.style!==`bar`&&!r.has(a.id)&&!o)continue;if(r.has(a.id)){r.get(a.id).to=i;continue}let s={id:a.id,title:a.title,color:a.color,name:a.style!==`bar`,from:i,to:i,start:a.start_date,end:a.end_date};r.set(a.id,s),n.push(s)}}),n.sort((e,t)=>t.to-t.from-(e.to-e.from)||e.from-t.from),e.forEach((e,t)=>{for(let r of e?.meta.exams||[])n.push({exam:!0,title:r.examTitle,color:`#ff5a5f`,from:t,to:t,start:e.iso,end:e.iso})});let i=[];for(let e of n){let t=i.findIndex(t=>t.every(t=>e.to<t.from||e.from>t.to));t<0&&(t=i.push([])-1),i[t].push(e),e.lane=t}return{bars:n,lanes:i.length}}function Ve(e,{initialDate:t,getDayMeta:n,getPeriods:r,onSelect:i,onChange:a}){let o=new Date,s=L(o.getFullYear(),o.getMonth(),o.getDate()),c=t||s,[l,u]=c.split(`-`).map(Number);u--;let f=null,p=null,m=null,h=null,g=!1;e.innerHTML=`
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
  `;let _=e.querySelector(`.cal-weeks`),ee=e.querySelector(`.cal-outlines`),v=e.querySelector(`.cal-editor`),y=e.querySelector(`.cal-day-periods`);function te(e){let t=[];if(e.plannedSessions.length&&t.push(K.session),e.reviews.length){let n=e.reviews.some(e=>e.due_date<s&&e.status===`pending`);t.push(n?{label:`Ripasso in ritardo`,color:`#ff3b30`}:K.review)}return e.tasks.length&&t.push(K.task),e.lessons.length&&t.push(K.lesson),e.annotations.length&&t.push(K.note),t.map(e=>`<i style="background:${e.color}" title="${d(e.label)}"></i>`).join(``)}function b(e){if(!e)return`<div class="cal-cell empty"></div>`;let t=[`cal-cell`];e.iso===s&&t.push(`today`),e.iso===c&&t.push(`selected`);let n=e.periods.filter(Le).sort((e,t)=>U(e.start_date,e.end_date)-U(t.start_date,t.end_date))[0];return n&&t.push(`filled`),`
      <button type="button" class="${t.join(` `)}" data-date="${e.iso}"${n?` style="--c:${d(n.color)}"`:``}>
        <span class="cal-num">${Number(e.iso.slice(8))}</span>
        <span class="cal-dots">${te(e.meta)}</span>
      </button>`}function ne(e,t){let n=[`cal-bar`];e.start===t[e.from].iso&&n.push(`starts`),e.end===t[e.to].iso&&n.push(`ends`),e.exam&&n.push(`exam`),e.name&&n.push(`name`);let r=`--c:${d(e.color)}; grid-column:${e.from+1} / ${e.to+2}; grid-row:${e.lane+1}`;return e.exam?`<span class="${n.join(` `)}" style="${r}">${d(e.title)}</span>`:`<button type="button" class="${n.join(` `)}" style="${r}" data-bar="${d(e.id)}" title="${d(e.title)} (${d(J(e.start,e.end))})">${d(e.title)}</button>`}function x(){let e=r();if(!f)return e;let t={...f,id:Me,title:f.title.trim()||V(f.type).label,start_date:f.start,end_date:f.end};return[...e.filter(e=>e.id!==f.id),t]}function S(){e.querySelector(`.cal-title`).textContent=`${R[u]} ${l}`,e.querySelector(`[data-today]`).hidden=l===o.getFullYear()&&u===o.getMonth();let t=x(),r=L(l,u,1),i=ae(l,u).map(e=>{if(e===null)return null;let r=L(l,u,e);return{iso:r,meta:n(r),periods:t.filter(e=>e.start_date<=r&&e.end_date>=r)}}),a=``;for(let e=0;e<i.length;e+=7){let t=i.slice(e,e+7),{bars:n,lanes:o}=Be(t,r);a+=`
        <div class="cal-week" style="--lanes:${Math.max(o,2)}">
          ${t.map(b).join(``)}
          <div class="cal-bars">${n.map(e=>ne(e,t)).join(``)}</div>
        </div>`}_.innerHTML=a,E(),T(),C()}function C(){let e=f?[]:r().filter(e=>e.start_date<=c&&e.end_date>=c);y.innerHTML=`
      ${e.map(e=>`
        <div class="cal-day-period" style="--c:${d(e.color)}">
          <span><strong>${d(e.title)}</strong> ${d(J(e.start_date,e.end_date))}</span>
          ${e.start_date===e.end_date?``:`<button type="button" class="ghost" data-remove-day="${d(e.id)}">Togli solo il ${d(q(c))}</button>`}
          <button type="button" class="ghost" data-remove="${d(e.id)}">Togli${e.start_date===e.end_date?``:` tutto`}</button>
          <button type="button" class="ghost" data-edit="${d(e.id)}">Modifica</button>
        </div>`).join(``)}
      ${h?`<div class="cal-undo" role="status">${d(h.text)} <button type="button" class="ghost" data-undo>Annulla</button></div>`:``}
    `}async function w(e,t){y.querySelectorAll(`button`).forEach(e=>e.disabled=!0),h=null;try{h={text:e,run:await a(t)}}catch(e){I(`Errore: `+e.message)}C()}function T(){let e=_.getBoundingClientRect();if(!e.width)return;let t=[..._.querySelectorAll(`.cal-week`)].map(e=>[...e.querySelectorAll(`[data-date]`)].map(e=>({iso:e.dataset.date,rect:e.getBoundingClientRect()}))),n=t[0][0].iso,r=t.at(-1).at(-1).iso,i=x().filter(e=>Ie(e)&&e.start_date<=r&&e.end_date>=n),a=``;for(let[n,r]of ze(i)){let i=Ne-r*Pe;for(let r of t){let t=r.filter(e=>e.iso>=n.start_date&&e.iso<=n.end_date);if(!t.length)continue;let[o,s]=[t[0].rect,t.at(-1).rect],c=Math.round(o.left-e.left)-i,l=Math.round(o.top-e.top)-i,u=Math.round(s.right-e.left)+i-c,f=Math.round(o.bottom-e.top)+i-l;a+=`<rect x="${c}" y="${l}" width="${u}" height="${f}" rx="${Fe+i}" stroke="${d(n.color)}"${n.id===Me?` class="draft"`:``} />`}}ee.innerHTML=a}function E(){let e=m?.moved?Re(m.from,m.to):f;_.style.setProperty(`--range`,f?.color||B[0].color),_.classList.toggle(`picking`,!!f),_.querySelectorAll(`[data-date]`).forEach(t=>{let n=t.dataset.date;t.classList.toggle(`in-range`,!!(e&&n>=e.start&&n<=e.end))})}function D(e,t){Object.assign(f,Re(e,t));let n=v.querySelector(`form`);n.elements.start.value=f.start,n.elements.end.value=f.end,M(),S()}function O(e){h=null,f={id:null,type:`holiday`,title:``,noteText:``,repeatUntil:``,applyAll:!1,...W(`holiday`,r()),...e},p=null,j(),S()}function k(){f=null,p=null,v.innerHTML=``,S()}function A(e){let t=r().find(t=>t.id===e);t&&O({id:t.id,type:t.type,title:t.title,color:t.color,style:t.style,noteText:t.noteText,start:t.start_date,end:t.end_date})}function j(){let e=r().find(e=>e.id===f.id),t=e?Ee(e,r()).length:0,n=f.id?[]:r().filter(e=>e.end_date>=s);v.innerHTML=`
      <form class="cal-form">
        <div class="cal-form-row">
          <div class="cal-types" role="group" aria-label="Tipo">
            ${B.map(e=>`<button type="button" class="cal-type" data-type="${e.key}" style="--c:${e.color}">${e.label}</button>`).join(``)}
          </div>
          <input type="text" name="title" value="${d(f.title)}" aria-label="Nome" maxlength="80" />
          <button type="button" class="ghost cal-close" data-close aria-label="Chiudi">✕</button>
        </div>
        <div class="cal-form-row">
          <label>Dal <input type="date" name="start" value="${f.start}" required /></label>
          <label>al <input type="date" name="end" value="${f.end}" required /></label>
          ${f.id?``:`<label class="cal-repeat">Ripeti ogni settimana fino al <input type="date" name="repeatUntil" /></label>`}
        </div>
        <div class="cal-form-row">
          <div class="cal-types" role="group" aria-label="Evidenziazione">
            ${be.map(e=>`<button type="button" class="cal-type" data-style="${e.key}"><i class="cal-sample ${e.key}"></i>${e.label}</button>`).join(``)}
          </div>
          <div class="cal-colors" role="group" aria-label="Colore">
            ${xe.map(e=>`<button type="button" data-color="${e}" style="--c:${e}" aria-label="Colore ${e}"></button>`).join(``)}
            <input type="color" name="color" aria-label="Altro colore" title="Altro colore" />
          </div>
          ${t?`<label><input type="checkbox" name="applyAll" /> Stesso aspetto per tutti i «${d(e.title)}» (${t+1})</label>`:``}
        </div>
        <div class="cal-form-row">
          <input type="text" name="noteText" value="${d(f.noteText)}" placeholder="Note (facoltative)" aria-label="Note" />
          ${f.id?`<button type="button" class="ghost cal-delete" data-delete>Elimina</button>`:``}
          <button type="submit" class="cal-save"></button>
        </div>
        <p class="cal-form-msg" role="status"></p>
        ${n.length?`<details class="cal-marked">
                <summary>Già segnati da oggi in poi (${n.length})</summary>
                <div>${n.map(e=>`<button type="button" class="cal-marked-item" data-edit="${d(e.id)}" style="--c:${d(e.color)}"><strong>${d(e.title)}</strong> ${d(J(e.start_date,e.end_date))}</button>`).join(``)}</div>
              </details>`:``}
      </form>
    `,M()}function M(){let e=v.querySelector(`form`),t=V(f.type);e.elements.title.placeholder=`Nome (${t.label})`,e.querySelectorAll(`[data-type]`).forEach(e=>e.setAttribute(`aria-pressed`,e.dataset.type===f.type)),e.style.setProperty(`--c`,f.color),e.elements.color.value=f.color,e.querySelectorAll(`[data-style]`).forEach(e=>e.setAttribute(`aria-pressed`,e.dataset.style===f.style)),e.querySelectorAll(`[data-color]`).forEach(e=>e.setAttribute(`aria-pressed`,e.dataset.color===f.color));let n=U(f.start,f.end),r=e.querySelector(`.cal-save`);if(f.id)r.textContent=`Salva`;else{e.querySelector(`.cal-repeat`).hidden=n>6;let t=Oe(f.start,f.end,f.repeatUntil).length;r.textContent=t>1?`Segna ${t} settimane`:n===1?`Segna 1 giorno`:`Segna ${n} giorni`}let i=e.querySelector(`.cal-form-msg`);i.classList.remove(`error`),i.textContent=p?`Dal ${q(p)}: ora clicca l'ultimo giorno.`:`${t.hint} Per scegliere le date trascina sui giorni, oppure clicca il primo e l'ultimo.`}async function N(e){let t=v.querySelector(`form`),n=t.querySelectorAll(`button`);n.forEach(e=>e.disabled=!0);try{await e(),k()}catch(e){n.forEach(e=>e.disabled=!1);let r=t.querySelector(`.cal-form-msg`);r.classList.add(`error`),r.textContent=`Errore: `+e.message}}function P(e){return document.elementsFromPoint(e.clientX,e.clientY).find(e=>e.matches(`.cal-cell[data-date]`)&&_.contains(e))?.dataset.date||null}return _.addEventListener(`pointerdown`,e=>{if(g=!1,e.button!==0||e.pointerType!==`mouse`)return;let t=P(e);if(!t)return;m={from:t,to:t,moved:!1};let n=e=>{let t=P(e);t&&t!==m.to&&(m.to=t,m.moved=!0,E())},r=e=>{window.removeEventListener(`pointermove`,n),window.removeEventListener(`pointerup`,r),window.removeEventListener(`pointercancel`,r);let{to:i,moved:a}=m;m=null,a&&(g=!0,e.type===`pointercancel`||t===i&&!f?E():f?(p=null,D(t,i)):O(Re(t,i)))};window.addEventListener(`pointermove`,n),window.addEventListener(`pointerup`,r),window.addEventListener(`pointercancel`,r)}),_.addEventListener(`click`,e=>{let t=g&&e.detail>0;if(g=!1,t)return;let n=e.target.closest(`[data-bar]`);if(n){A(n.dataset.bar);return}let r=e.target.closest(`[data-date]`)?.dataset.date;if(r){if(f){let e=p;p=e?null:r,D(e||r,r)}else c=r,h=null,S(),i(c)}}),y.addEventListener(`click`,async e=>{let t=e.target.closest(`button`);if(!t)return;if(`undo`in t.dataset){let{run:e}=h;h=null,t.disabled=!0;try{await a(e)}catch(e){I(`Errore: `+e.message)}C();return}let{remove:n,removeDay:i,edit:o}=t.dataset;if(o){A(o);return}let s=r().find(e=>e.id===(n||i));if(!s)return;let l=c;n?w(`«${s.title}» rimosso dal calendario.`,()=>G(s)):w(`${q(l)} tolto da «${s.title}».`,()=>je(s,l))}),e.querySelector(`.cal-head`).addEventListener(`click`,e=>{if(e.target.closest(`[data-new-period]`)){f?k():O({start:c,end:c});return}if(e.target.closest(`[data-today]`)){l=o.getFullYear(),u=o.getMonth(),c=s,S(),i(c);return}let t=e.target.closest(`[data-nav]`);if(!t)return;let n=new Date(l,u+Number(t.dataset.nav),1);l=n.getFullYear(),u=n.getMonth(),S()}),v.addEventListener(`click`,e=>{let t=e.target.closest(`button`);if(t&&f){if(`close`in t.dataset)k();else if(t.dataset.edit){let e=r().find(e=>e.id===t.dataset.edit);if(!e)return;l=Number(e.start_date.slice(0,4)),u=Number(e.start_date.slice(5,7))-1,A(e.id)}else if(t.dataset.type){let e=V(t.dataset.type),n=W(f.type,r());f.color===n.color&&f.style===n.style&&Object.assign(f,W(e.key,r())),f.type=e.key,M(),S()}else if(t.dataset.color)f.color=t.dataset.color,M(),S();else if(t.dataset.style)f.style=t.dataset.style,M(),S();else if(`delete`in t.dataset){let e=r().find(e=>e.id===f.id);if(!e)return;k(),w(`«${e.title}» rimosso dal calendario.`,()=>G(e))}}}),v.addEventListener(`input`,e=>{let{name:t,value:n}=e.target;t===`noteText`&&(f.noteText=n),(t===`title`||t===`color`)&&(f[t]=n,t===`color`&&M(),S())}),v.addEventListener(`change`,e=>{let{name:t,value:n}=e.target;t===`applyAll`?f.applyAll=e.target.checked:t===`repeatUntil`?(f.repeatUntil=n,M()):t===`start`&&n?(p=null,D(n,n>f.end?n:f.end)):t===`end`&&n&&(p=null,D(n<f.start?n:f.start,n))}),v.addEventListener(`submit`,e=>{e.preventDefault();let t={...f},n=r().find(e=>e.id===f.id),i=n&&f.applyAll?Ee(n,r()):[];N(()=>a(()=>ke(t,i)))}),e.addEventListener(`keydown`,e=>{e.key===`Escape`&&f&&k()}),S(),new ResizeObserver(T).observe(_),{refresh:S}}async function He(e,t){let n=j();if(me(t.exams,n).length)try{let[i,a]=await Promise.all([D(),T(n)]);if(!i.length)return;let o=await r([...new Set(i.map(e=>e.subject_id))]),s=await _e({today:n,notes:i,exams:t.exams,subjects:new Map(t.subjects.map(e=>[e.id,e])),schedule:t.schedule,items:t.items,programNotes:o,planDay:a});e.isConnected&&Ue(e,s)}catch(e){console.warn(`Piano di oggi non caricato:`,e.message)}}function Ue(e,t){let n=t.planDay?.items||[],r=t.rest.days.find(e=>e.items.length);if(e.hidden=!0,!n.length&&!r)return;let i=(t.planDay?.extras||[]).filter(e=>!e.done);e.hidden=!1,e.innerHTML=`
    <div class="home-ov-head">
      <h3>Piano di oggi</h3>
      <div class="bento-daily-meta">
        ${n.length?`<span class="badge">${F(z(n.filter(e=>e.done)))} di ${F(z(n))}</span>`:``}
        <a class="home-ov-link" href="#piano">Apri ›</a>
      </div>
    </div>
    ${n.length?`<ul class="home-plan-list">${n.map(e=>We(t,e)).join(``)}</ul>`:`<p class="muted home-ov-empty">${t.schedule.isHoliday(t.today)?`Oggi è vacanza: lo studio passa agli altri giorni.`:`Oggi non c’è niente nel piano.`} ${Ge(t,r)}</p>`}
    ${i.length?`<a class="home-plan-extra" href="#piano">In più per arrivare al 100%: ${F(z(i))}, se ti avanza tempo ›</a>`:``}
  `,e.querySelectorAll(`[data-plan-done]`).forEach(n=>n.addEventListener(`change`,async()=>{e.querySelectorAll(`[data-plan-done]`).forEach(e=>e.disabled=!0);try{await ve(t,n.dataset.planDone,n.checked),ye(t)}catch(e){I(`Errore: `+e.message)}e.isConnected&&Ue(e,t)}))}function We(e,t){let n=e.subjects.get(t.subject_id)||{name:`Materia`,color:`#888`},r=t.type===`finale`||t.type===`ripasso`?``:` · ${pe[t.type]}`,i=ge(e.notes,t),a=`${he(t.start)}–${he(t.end)}`;return`
    <li class="home-plan-item${t.done?` done`:``}" style="--subj:${d(n.color||`#888`)}">
      <label>
        <input type="checkbox" data-plan-done="${t.id}" ${t.done?`checked`:``} />
        <span class="home-plan-time">${a}</span>
        <span class="home-plan-main"><strong>${d(i)}</strong><small class="muted">${d(n.name)}${r}</small></span>
      </label>
    </li>`}function Ge(e,t){let n=t.day===A(e.today,1)?`Domani`:new Date(t.day+`T12:00:00`).toLocaleDateString(`it-IT`,{weekday:`long`,day:`numeric`,month:`long`});return`${n[0].toUpperCase()}${n.slice(1)}: ${F(z(t.items))} di studio, dalle ${he(t.items[0].start)}.`}var Ke=[`domenica`,`lunedì`,`martedì`,`mercoledì`,`giovedì`,`venerdì`,`sabato`];function Y(){let e=new Date;return L(e.getFullYear(),e.getMonth(),e.getDate())}function qe(e){let[t,n,r]=e.split(`-`).map(Number);return`${Ke[new Date(t,n-1,r,12,0,0).getDay()]} ${r} ${R[n-1].toLowerCase()} ${t}`}function X(e){if(!e)return``;let[t,n,r]=e.slice(0,10).split(`-`).map(Number);return!t||!n||!r?e:`${r} ${R[n-1].slice(0,3).toLowerCase()}`}function Je(e){return`${String(Math.floor(e/60)).padStart(2,`0`)}:${String(e%60).padStart(2,`0`)}`}function Ye(e){if(!e)return`0 h`;let t=e/60;return t>=10?`${Math.round(t)} h`:`${t.toFixed(1).replace(/\.0$/,``)} h`}async function Xe(e,t){let n=Y();S(g());let[,r,i]=n.split(`-`).map(Number);e.innerHTML=`
    <main class="home">
      <div class="bento-grid">
        <section class="card bento-hero">
          <div class="bento-hero-inner">
            <div class="bento-hero-left">
              <div class="bento-date-badge">${R[r-1].slice(0,3).toUpperCase()} <span>${i}</span></div>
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
  `,e.querySelector(`#user-name`).textContent=t.user.email.split(`@`)[0];let a={session:t,selectedDate:n,selectedSemesterId:`all`,dayNoteSubjectId:``,editingAnn:null,year:null,semesters:[],subjects:[],items:[],exams:[],sessions:[],tasks:[],reviews:[],annotations:[],events:[],schedule:P({blocks:[],plan:[],days:[]}),dailyActivities:[],dailyLogs:[],dailyLogMap:new Map,calCtrl:null};await Z(e,a)&&await Ze(e,a)}function Ze(e,t){return t.planQueue=(t.planQueue||Promise.resolve()).then(()=>{let n=e.querySelector(`#home-plan`);return n&&He(n,t)}),t.planQueue}async function Z(n,r){let o=r.session.user.id,c=0,u=(e,t)=>e.catch(()=>(c++,t)),[d,p,h,g,b,x,S,w,T,D,O,k,A,j,N]=await Promise.all([u(ne(o),null),u(e(),null),u(y(),[]),u(f(),[]),u(_(),[]),u(l(),[]),u(t(),[]),u(a(),[]),u(m(),[]),u(C(),[]),u(E(),[]),u(s(),[]),u(v(),[]),u(te(),[]),u(ee(),[])]);return n.querySelector(`#calendar`)?(d?.display_name&&(n.querySelector(`#user-name`).textContent=d.display_name),et(n,r,c),r.year=p,r.semesters=p?await i(p.id).catch(()=>[]):[],r.subjects=h,r.items=g,r.exams=b,r.sessions=x,r.tasks=S,r.reviews=w,r.annotations=T,r.events=D.map(Ce),r.schedule=P({blocks:O,plan:k,days:A,events:r.events}),r.dailyActivities=j,r.dailyLogs=N,r.dailyLogMap=M(N),r.selectedSemesterId===`all`&&r.semesters.length===1&&(r.selectedSemesterId=r.semesters[0].id),nt(n,r),rt(n,r),it(n,r),at(n,r),Q(n,r),r.calCtrl?r.calCtrl.refresh():r.calCtrl=Ve(n.querySelector(`#calendar`),{initialDate:r.selectedDate,getDayMeta:e=>tt(e,r),getPeriods:()=>r.events,onSelect:e=>{r.selectedDate=e,$(n,r)},onChange:async e=>{try{return await e()}finally{await Z(n,r)&&Ze(n,r)}}}),$(n,r),!c):!1}var Qe=`sm-last-backup`,$e=14;function et(e,t,n){let r=e.querySelector(`#home-notice`);if(!r)return;if(n){r.hidden=!1,r.innerHTML=`<span>⚠️ Alcuni dati non si sono caricati: controlla la connessione.</span>
      <button type="button" class="ghost" id="home-retry">Riprova</button>`,r.querySelector(`#home-retry`).addEventListener(`click`,()=>Z(e,t));return}let i=localStorage.getItem(Qe),a=i?Math.floor((Date.now()-new Date(i).getTime())/864e5):null;a!==null&&a<$e?(r.hidden=!0,r.innerHTML=``):(r.hidden=!1,r.innerHTML=`<span>💾 ${a===null?`Da questo dispositivo non hai ancora fatto un backup.`:`L’ultimo backup è di ${a} giorni fa.`}</span>
    <a href="#impostazioni" class="home-notice-link">Fai un backup</a>`)}function tt(e,t){let n=t.events.filter(t=>t.start_date<=e&&t.end_date>=e),r=n.filter(e=>e.kind===`holiday`),i=n.filter(e=>e.kind!==`holiday`),a=[];for(let n of t.exams)for(let t of n.exam_appointments||[])t.exam_date===e&&a.push({examId:n.id,examTitle:n.title,color:n.subjects?.color||`#ff5a5f`,label:t.label,time:t.exam_time,location:t.location,outcome:t.outcome});return{periods:n,holidays:r,events:i,exams:a,plannedSessions:t.sessions.filter(t=>t.status===`planned`&&t.planned_date===e),completedSessions:t.sessions.filter(t=>t.status===`completed`&&oe(t.ended_at||t.started_at||t.created_at)===e),reviews:t.reviews.filter(t=>t.due_date===e),tasks:t.tasks.filter(t=>t.due_date===e),annotations:t.annotations.filter(t=>t.note_date===e),lessons:t.schedule.blocksOn(e),dailyActivities:t.dailyActivities.filter(n=>N(n,e)||k(t.dailyLogMap,n.id,e))}}function nt(e,t){let n=e.querySelector(`#year`),r=e.querySelector(`#semester-wrap`);n&&r&&(t.year?(n.textContent=`Anno accademico ${t.year.label}`,t.semesters.length>1?(r.innerHTML=`
      <select id="home-sem-select" aria-label="Filtra semestre">
        <option value="all" ${t.selectedSemesterId===`all`?`selected`:``}>Tutti i semestri</option>
        ${t.semesters.map(e=>`<option value="${e.id}" ${e.id===t.selectedSemesterId?`selected`:``}>${d(e.name)}</option>`).join(``)}
      </select>
    `,r.querySelector(`#home-sem-select`).addEventListener(`change`,n=>{t.selectedSemesterId=n.target.value,rt(e,t)})):r.innerHTML=t.semesters.length===1?`<span class="muted">${d(t.semesters[0].name)}</span>`:``):(r.innerHTML=``,n.innerHTML=`<button type="button" class="ghost" id="create-year">Crea anno accademico 2026/2027</button>`,n.querySelector(`#create-year`).addEventListener(`click`,async()=>{try{await p(`2026/2027`,!0)}catch(e){n.textContent=`Errore: `+e.message;return}Z(e,t)})))}function rt(e,t){let n=e.querySelector(`#home-stats`);if(!n)return;let r=t.selectedSemesterId===`all`?t.subjects:t.subjects.filter(e=>e.semester_id===t.selectedSemesterId),i=new Set(r.map(e=>e.id)),a=t.sessions.filter(e=>e.status===`completed`&&(t.selectedSemesterId===`all`||!e.subject_id||i.has(e.subject_id))),o=a.reduce((e,t)=>e+(t.duration_minutes||0),0),s=r.map(e=>re(ie(t.items.filter(t=>t.subject_id===e.id)))).filter(e=>e!=null),c=s.length?Math.round(s.reduce((e,t)=>e+t,0)/s.length):0,l=t.tasks.filter(e=>t.selectedSemesterId===`all`||!e.subject_id||i.has(e.subject_id)),u=l.filter(e=>e.is_done).length,d=Y(),f=t.reviews.filter(e=>e.status===`pending`&&e.due_date<d&&(t.selectedSemesterId===`all`||!e.program_items?.subject_id||i.has(e.program_items.subject_id))).length;n.innerHTML=`
    <span><strong>${Ye(o)}</strong> studiate</span>
    <span><strong>${c}%</strong> programma</span>
    <span><strong>${u}/${l.length}</strong> cose da fare</span>
    <span><strong class="${f?`home-warn`:``}">${f}</strong> ripassi in ritardo</span>
    <span><strong>${a.length}</strong> sessioni</span>
  `}function it(e,t){let n=e.querySelector(`#home-daily`);if(!n)return;let r=Y(),i=t.dailyActivities.filter(e=>N(e,r)),a=i.filter(e=>k(t.dailyLogMap,e.id,r)).length,s=i.length?Math.round(a/i.length*100):0;n.innerHTML=`
    <div class="home-ov-head">
      <h3>Attività giornaliere</h3>
      <div class="bento-daily-meta">
        <span class="badge">${a}/${i.length}</span>
        <a class="home-ov-link" href="#attivita-giornaliere">Gestisci ›</a>
      </div>
    </div>
    <div class="bento-progress-track">
      <div class="bento-progress-fill" style="width:${s}%"></div>
    </div>
    ${i.length?`<ul class="bento-daily-list">
            ${i.map(e=>{let n=k(t.dailyLogMap,e.id,r);return`
                  <li class="bento-daily-item${n?` done`:``}">
                    <label>
                      <input type="checkbox" data-home-daily="${e.id}" ${n?`checked`:``} />
                      <span class="dot" style="background:${d(e.color||`#7fd6a0`)}"></span>
                      <span class="bento-daily-title">${d(e.title)}</span>
                    </label>
                  </li>
                `}).join(``)}
          </ul>`:`<p class="muted home-ov-empty">Nessuna attività programmata per oggi.</p>`}
  `,n.querySelectorAll(`[data-home-daily]`).forEach(n=>n.addEventListener(`change`,async()=>{try{await o(n.dataset.homeDaily,r,n.checked),await Z(e,t)}catch(e){I(`Errore: `+e.message)}}))}function at(e,t){let n=e.querySelector(`#home-upcoming`);if(!n)return;let r=Y(),i=new Date(r+`T12:00:00`),a=[];for(let e of t.exams)if(e.status!==`passed`){for(let t of e.exam_appointments||[])if(t.outcome===`scheduled`&&t.exam_date>=r){let n=Math.round((new Date(t.exam_date+`T12:00:00`)-i)/864e5);a.push({title:e.title,label:t.label,date:t.exam_date,days:n,color:e.subjects?.color||`#ff5a5f`})}}a.sort((e,t)=>e.date.localeCompare(t.date));let o=t.sessions.filter(e=>e.status===`planned`&&(!e.planned_date||e.planned_date>=r)).sort((e,t)=>(e.planned_date||`9`).localeCompare(t.planned_date||`9`)).slice(0,3),s=t.tasks.filter(e=>!e.is_done).sort((e,t)=>(e.due_date||`9`).localeCompare(t.due_date||`9`)).slice(0,3);n.innerHTML=`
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
                    ${t.editingAnn?.location===`home`&&t.editingAnn?.id===e.id?ue(t.editingAnn,t.subjects,t.items,`home-ann-edit-form`):`<p class="home-ann-text">${d(ce(e.content))}</p>`}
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
                      <span class="badge">${d(fe[e.kind]||`Nota`)}</span>
                      ${e.program_items?.title?`<span class="badge">${d(e.program_items.title)}</span>`:``}
                      <span class="muted">${X(e.note_date)}</span>
                      <span class="set-spacer"></span>
                      <button type="button" class="ghost day-mini-btn" data-home-edit-ann="${e.id}" aria-label="Modifica">✎</button>
                    </div>
                    ${t.editingAnn?.location===`home`&&t.editingAnn?.id===e.id?ue(t.editingAnn,t.subjects,t.items,`home-ann-edit-form`):`<p class="home-ann-text">${d(ce(e.content))}</p>`}
                  </div>`).join(``)}
              </div>`:`<p class="muted home-ov-empty">Ancora nessuna annotazione salvata.</p>`}
      </div>
    </div>
  `,n.querySelectorAll(`.home-ann-text`).forEach(e=>{if(e.scrollHeight<=e.clientHeight+1)return;let t=document.createElement(`button`);t.type=`button`,t.className=`home-ann-more`,t.textContent=`Mostra tutto`,t.addEventListener(`click`,()=>{t.textContent=e.classList.toggle(`expanded`)?`Mostra meno`:`Mostra tutto`}),e.after(t)}),n.querySelectorAll(`[data-home-resolve]`).forEach(n=>n.addEventListener(`click`,async()=>{try{await O(n.dataset.homeResolve,{is_resolved:!0}),await Z(e,t)}catch(e){I(`Errore: `+e.message)}})),n.querySelectorAll(`[data-home-edit-ann]`).forEach(r=>r.addEventListener(`click`,()=>{let i=t.annotations.find(e=>e.id===r.dataset.homeEditAnn);i&&(t.editingAnn=t.editingAnn?.location===`home`&&t.editingAnn?.id===i.id?null:le(i,{location:`home`}),Q(e,t),n.querySelector(`#home-ann-edit-form textarea`)?.focus())})),t.editingAnn?.location===`home`&&de(n.querySelector(`#home-ann-edit-form`),t.editingAnn,{onSubjectChange:()=>Q(e,t),onCancel:()=>{t.editingAnn=null,Q(e,t)},onSave:async(n,r)=>{try{await O(n,r),t.editingAnn=null,await Z(e,t)}catch(e){I(`Errore: `+e.message)}}})}function $(e,t){let n=e.querySelector(`#day-detail`);if(!n)return;let r=t.selectedDate,i=Y(),a=tt(r,t),s=a.annotations,l=[...r===i?t.reviews.filter(e=>e.status===`pending`&&e.due_date<i):[],...a.reviews],u=[...r===i?t.tasks.filter(e=>!e.is_done&&e.due_date&&e.due_date<i).sort((e,t)=>e.due_date.localeCompare(t.due_date)):[],...a.tasks],f=![a.exams,a.periods,a.lessons,a.plannedSessions,u,l,a.completedSessions,r===i?[]:a.dailyActivities].some(e=>e.length),p=t.dayNoteSubjectId?t.items.filter(e=>e.subject_id===t.dayNoteSubjectId):[];n.innerHTML=`
    <div class="day-head">
      <div class="day-head-info">
        <h3>${r===i?`Oggi · `:``}${d(qe(r))}</h3>
        ${a.periods.length?`<div class="day-period-badges">
                ${a.periods.map(e=>`<span class="badge" style="border-color:${d(e.color)}; color:${d(e.color)}">${d(e.title)}</span>`).join(``)}
              </div>`:``}
      </div>
    </div>

    <div class="day-sections">
      ${f?`<p class="muted day-empty">Niente in programma per questa giornata.</p>`:``}
      ${a.exams.length||a.periods.length?`<div class="day-block">
        <h4>Impegni ed esami</h4>
        <ul class="day-list">
                ${a.exams.map(e=>`
                  <li class="day-exam-item" style="--c:${d(e.color)}">
                    <strong>Esame: ${d(e.examTitle)}</strong> (${d(e.label)}${e.time?` · ${e.time.slice(0,5)}`:``}${e.location?` · ${d(e.location)}`:``})
                    <a href="#esami">Apri</a>
                  </li>
                `).join(``)}
                ${a.periods.map(e=>`
                  <li>
                    <span class="dot day-inline-dot" style="background:${d(e.color)}"></span>
                    <strong>${d(e.title)}</strong>
                    <span class="muted">(${X(e.start_date)}${e.end_date===e.start_date?``:` → ${X(e.end_date)}`})</span>
                    ${e.noteText?`<span class="muted">· ${d(e.noteText)}</span>`:``}
                  </li>
                `).join(``)}
              </ul>
      </div>`:``}
      ${a.lessons.length?`<div class="day-block">
        <h4>Orario</h4>
        <div class="day-timetable">
          ${a.lessons.map(e=>`
            <span class="day-tt-pill" style="border-left:4px solid ${d(e.color)}">
              <strong>${Je(e.start_minutes)}–${Je(e.end_minutes)}</strong> ${d(e.title)}
            </span>
          `).join(``)}
        </div>
      </div>`:``}
      ${a.plannedSessions.length?`<div class="day-block">
        <h4>Sessioni programmate</h4>
        <ul class="day-list">
                ${a.plannedSessions.map(e=>`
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
                      ${!e.is_done&&e.due_date<i?`<small class="badge badge-late">Scaduta · ${X(e.due_date)}</small>`:``}
                    </label>
                  </li>
                `).join(``)}
              </ul>
      </div>`:``}
      ${l.length?`<div class="day-block">
        <h4>Ripassi previsti</h4>
        <ul class="day-list">
                ${l.map(e=>{let t=e.status===`pending`&&e.due_date<i;return`
                      <li class="${t?`day-overdue`:``}">
                        <strong>${d(e.program_items?.title||`Argomento`)}</strong>
                        ${e.program_items?.subjects?`<span class="muted">· ${d(e.program_items.subjects.name)}</span>`:``}
                        <span class="badge">${t?`In ritardo`:e.status===`completed`?`Svolto`:`Previsto`}</span>
                        <a href="#ripassi">Apri</a>
                      </li>
                    `}).join(``)}
              </ul>
      </div>`:``}
      ${a.completedSessions.length?`<div class="day-block">
        <h4>Sessioni effettivamente svolte</h4>
        <ul class="day-list">
                ${a.completedSessions.map(e=>`
                  <li>
                    <strong>${d(e.subjects?.name||`Sessione libera`)}</strong> · ${e.duration_minutes} min
                    ${e.comprehension_rating?`· ${e.comprehension_rating}/5`:``}
                    ${e.notes?`<div class="muted">${d(e.notes)}</div>`:``}
                  </li>
                `).join(``)}
              </ul>
      </div>`:``}
      ${r!==i&&a.dailyActivities.length?`<div class="day-block">
        <div class="day-ann-head">
          <h4>Attività giornaliere (${a.dailyActivities.filter(e=>k(t.dailyLogMap,e.id,r)).length}/${a.dailyActivities.length})</h4>
          <a href="#attivita-giornaliere" class="home-ov-link">Gestisci ›</a>
        </div>
        <ul class="day-list">
                ${a.dailyActivities.map(e=>{let n=k(t.dailyLogMap,e.id,r);return`
                      <li class="day-check-item${n?` done`:``}">
                        <label>
                          <input type="checkbox" data-day-daily-act="${e.id}" ${n?`checked`:``} />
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
                      <span class="badge">${d(fe[e.kind]||`Nota`)}</span>
                      ${e.program_items?.title?`<span class="badge">${d(e.program_items.title)}</span>`:``}
                      <span class="set-spacer"></span>
                      ${e.kind===`deepen`?`<button type="button" class="ghost day-mini-btn" data-day-resolve="${e.id}" data-resolved="${e.is_resolved?`1`:`0`}">${e.is_resolved?`Risolto ✓`:`Risolvi`}</button>`:``}
                      <button type="button" class="ghost day-mini-btn" data-day-edit-ann="${e.id}" aria-label="Modifica">✎</button>
                      <button type="button" class="ghost day-mini-btn" data-day-del-ann="${e.id}" aria-label="Elimina">✕</button>
                    </div>
                    ${t.editingAnn?.location===`day`&&t.editingAnn?.id===e.id?ue(t.editingAnn,t.subjects,t.items,`day-ann-edit-form`):`<p class="day-ann-text">${d(ce(e.content))}</p>`}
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
              ${t.subjects.map(e=>`<option value="${e.id}" ${e.id===t.dayNoteSubjectId?`selected`:``}>${d(e.name)}</option>`).join(``)}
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
  `,n.querySelectorAll(`[data-day-daily-act]`).forEach(n=>n.addEventListener(`change`,async()=>{try{await o(n.dataset.dayDailyAct,r,n.checked),await Z(e,t)}catch(e){I(`Errore: `+e.message)}})),n.querySelectorAll(`[data-day-task]`).forEach(n=>n.addEventListener(`change`,async()=>{let r=n.dataset.dayTask,i=n.checked,a=t.tasks.find(e=>e.id===r);try{await w(r,{is_done:i});for(let e of a?.task_subitems||[])e.is_done!==i&&await b(e.id,{is_done:i});await Z(e,t)}catch(e){I(`Errore: `+e.message)}})),n.querySelectorAll(`[data-day-resolve]`).forEach(n=>n.addEventListener(`click`,async()=>{try{await O(n.dataset.dayResolve,{is_resolved:n.dataset.resolved!==`1`}),await Z(e,t)}catch(e){I(`Errore: `+e.message)}})),n.querySelectorAll(`[data-day-edit-ann]`).forEach(r=>r.addEventListener(`click`,()=>{let i=t.annotations.find(e=>e.id===r.dataset.dayEditAnn);i&&(t.editingAnn=t.editingAnn?.location===`day`&&t.editingAnn?.id===i.id?null:le(i,{location:`day`}),$(e,t),n.querySelector(`#day-ann-edit-form textarea`)?.focus())})),t.editingAnn?.location===`day`&&de(n.querySelector(`#day-ann-edit-form`),t.editingAnn,{onSubjectChange:()=>$(e,t),onCancel:()=>{t.editingAnn=null,$(e,t)},onSave:async(n,r)=>{try{await O(n,r),t.editingAnn=null,await Z(e,t)}catch(e){I(`Errore: `+e.message)}}}),n.querySelectorAll(`[data-day-del-ann]`).forEach(n=>n.addEventListener(`click`,async()=>{if(await se(`Eliminare questa annotazione?`))try{await c(n.dataset.dayDelAnn),t.editingAnn?.id===n.dataset.dayDelAnn&&(t.editingAnn=null),await Z(e,t)}catch(e){I(`Errore: `+e.message)}})),n.querySelector(`#day-note-subj`).addEventListener(`change`,r=>{t.dayNoteSubjectId=r.target.value;let i=n.querySelector(`#day-note-form`),a=i.elements.kind.value,o=i.elements.content.value;$(e,t);let s=n.querySelector(`#day-note-form`);s&&(s.elements.kind.value=a,s.elements.content.value=o)}),n.querySelector(`#day-note-form`).addEventListener(`submit`,async n=>{n.preventDefault();let i=n.target;try{await h({note_date:r,kind:i.kind.value,subject_id:i.subject_id.value||null,program_item_id:i.program_item_id.value||null,content:i.content.value.trim()}),await Z(e,t)}catch(e){I(`Errore: `+e.message)}})}export{Xe as renderHome};