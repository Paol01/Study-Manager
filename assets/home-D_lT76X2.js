import{$n as e,A as t,Cn as n,Ct as r,Dt as i,Et as a,J as o,Jn as s,Kt as c,Mt as l,Nt as u,Qn as d,Tt as f,Un as p,X as m,Z as h,Zn as g,at as _,bt as ee,ct as v,d as y,dt as te,er as b,f as x,gt as S,it as C,j as w,jt as T,lt as E,nr as D,nt as O,pr as k,qn as A,qt as j,rr as M,rt as N,st as ne,tr as re,u as P,ur as ie,ut as ae,vt as oe,xt as se}from"./index-DvzCA3UF.js";import{t as ce}from"./timetable-BP10pQqF.js";import{c as le,r as ue}from"./calculations-DVm9LM0d.js";import{n as de}from"./scene-CnOH7x2a.js";import{l as fe,t as F}from"./format-CAvMsMzz.js";import{a as I,i as pe,n as L,r as me,t as he}from"./annotations-DlMaTsnt.js";import{n as R,t as ge}from"./confirm-CGFEXS7W.js";import{C as _e,L as ve,a as ye,b as z,v as B,x as be,y as xe,z as Se}from"./program-links-F8RLCiVb.js";import{T as Ce,a as we,u as Te,w as Ee}from"./state-D_tFTjNh.js";var V=[{key:`holiday`,label:`Vacanza`,color:`#c5c9d3`,style:`fill`,hint:`Niente lezioni: il Piano sposta lo studio negli altri giorni.`},{key:`session`,label:`Sessione`,color:`#5fd0d0`,style:`outline`,hint:`Periodo di esami: le lezioni restano in calendario.`},{key:`event`,label:`Impegno`,color:`#b69cff`,style:`outline`,hint:`Viaggi, visite e simili: le lezioni restano in calendario.`}],De=[{key:`outline`,label:`Contorno`},{key:`fill`,label:`Sfondo`},{key:`both`,label:`Contorno e sfondo`},{key:`bar`,label:`Striscia`}],Oe=[`#c5c9d3`,`#6fcf97`,`#5fd0d0`,`#b69cff`,`#4f8cff`,`#e0a0dc`,`#ff7b7b`,`#ffa545`,`#ffd23f`],ke=60;function H(e){return V.find(t=>t.key===e)||V[2]}function U(e,t){let[n,r,i]=e.split(`-`).map(Number),a=new Date(n,r-1,i+t,12,0,0);return D(a.getFullYear(),a.getMonth(),a.getDate())}function W(e,t){return Math.round((new Date(t+`T12:00:00`)-new Date(e+`T12:00:00`))/864e5)+1}function Ae(e){let t=(e.notes||``).match(/^(?:\[color:(#[0-9a-f]{6})\]\s*)?(?:\[type:(session|event)\]\s*)?(?:\[style:(outline|fill|both|bar)\]\s*)?(.*)$/is),n=e.kind===`holiday`?`holiday`:t[2]?.toLowerCase()||(/^sessione/i.test(e.title||``)?`session`:`event`);return{...e,type:n,color:t[1]?.toLowerCase()||H(n).color,style:t[3]?.toLowerCase()||H(n).style,noteText:t[4].trim()}}function je({type:e,color:t,style:n,noteText:r}){return[`[color:${t}]`,e===`holiday`?``:`[type:${e}]`,`[style:${n}]`,r].filter(Boolean).join(` `)}function Me(e,t){return e.type===t.type&&e.color===t.color&&e.style===t.style&&e.title.trim().toLowerCase()===t.title.trim().toLowerCase()}function G(e,t){let n=H(e),r=t.filter(e=>e.type===n.key&&e.title.toLowerCase()===n.label.toLowerCase()).sort((e,t)=>t.created_at.localeCompare(e.created_at))[0];return{color:(r||n).color,style:(r||n).style}}function Ne(e,t){return t.filter(t=>t.id!==e.id&&t.type===e.type&&t.title.toLowerCase()===e.title.toLowerCase())}async function Pe(e){let t=(await ne()).map(Ae),{start:n,end:r,noteText:i}=e,a=[],o=()=>t.find(t=>t.id!==e.id&&!a.includes(t)&&Me(e,t)&&n<=U(t.end_date,1)&&r>=U(t.start_date,-1));for(let e=o();e;e=o())a.push(e),e.start_date<n&&(n=e.start_date),e.end_date>r&&(r=e.end_date),i||=e.noteText;let s={title:e.title,kind:e.type===`holiday`?`holiday`:`event`,start_date:n,end_date:r,notes:je({...e,noteText:i})},c=e.id||a.shift()?.id;c?await u(c,s):await x(s);for(let e of a)await w(e.id)}function Fe(e,t,n){let r=[e];if(!n||W(e,t)>6)return r;for(let t=U(e,7);t<=n&&r.length<ke;t=U(t,7))r.push(t);return r}async function Ie(e,t=[]){let n=W(e.start,e.end)-1,r={...e,title:e.title.trim()||H(e.type).label,noteText:e.noteText.trim()};for(let e of t)await u(e.id,{notes:je({...e,color:r.color,style:r.style})});let i=e.id?[e.start]:Fe(e.start,e.end,e.repeatUntil);for(let e of i)await Pe({...r,start:e,end:U(e,n)})}function Le({title:e,kind:t,start_date:n,end_date:r,subject_id:i,notes:a}){return{title:e,kind:t,start_date:n,end_date:r,subject_id:i,notes:a}}async function K(e){return await w(e.id),()=>x(Le(e))}async function Re(e,t){let{id:n,start_date:r,end_date:i}=e;if(r===i)return K(e);let a=()=>u(n,{start_date:r,end_date:i});if(t===r)return await u(n,{start_date:U(t,1)}),a;if(t===i)return await u(n,{end_date:U(t,-1)}),a;let o=await x({...Le(e),start_date:U(t,1)});return await u(n,{end_date:U(t,-1)}),async()=>{await a(),await w(o.id)}}var ze=`draft`,Be=3,Ve=3,He=10,Ue=e=>e.style===`outline`||e.style===`both`,We=e=>e.style===`fill`||e.style===`both`,q={session:{label:`Sessioni di studio`,color:`#4f8cff`},review:{label:`Ripassi`,color:`#e0a0dc`},task:{label:`Scadenze`,color:`#ffa545`},lesson:{label:`Orario`,color:`#7fd6a0`},note:{label:`Annotazioni`,color:`#ffd23f`}};function J(t){let[,n,r]=t.split(`-`).map(Number);return`${r} ${e[n-1].slice(0,3).toLowerCase()}`}function Ge(e,t){let n=W(e,t);return n===1?J(e):`${J(e)} → ${J(t)} · ${n} giorni`}function Ke(e,t){return e<=t?{start:e,end:t}:{start:t,end:e}}function qe(e){let t=[...e].sort((e,t)=>W(t.start_date,t.end_date)-W(e.start_date,e.end_date)),n=new Map;for(let e of t){let t=[...n].filter(([t])=>t.start_date<=e.end_date&&t.end_date>=e.start_date).map(([,e])=>e),r=0;for(;t.includes(r);)r++;n.set(e,r)}return n}function Je(e,t){let n=[],r=new Map;e.forEach((e,i)=>{for(let a of e?.periods||[]){let o=e?.iso===a.start_date||e?.iso===t;if(a.style!==`bar`&&!r.has(a.id)&&!o)continue;if(r.has(a.id)){r.get(a.id).to=i;continue}let s={id:a.id,title:a.title,color:a.color,name:a.style!==`bar`,from:i,to:i,start:a.start_date,end:a.end_date};r.set(a.id,s),n.push(s)}}),n.sort((e,t)=>t.to-t.from-(e.to-e.from)||e.from-t.from),e.forEach((e,t)=>{for(let r of e?.meta.exams||[])n.push({exam:!0,title:r.examTitle,color:`#ff5a5f`,from:t,to:t,start:e.iso,end:e.iso})});let i=[];for(let e of n){let t=i.findIndex(t=>t.every(t=>e.to<t.from||e.from>t.to));t<0&&(t=i.push([])-1),i[t].push(e),e.lane=t}return{bars:n,lanes:i.length}}function Ye(t,{initialDate:n,getDayMeta:r,getPeriods:i,onSelect:a,onChange:o}){let s=new Date,c=D(s.getFullYear(),s.getMonth(),s.getDate()),l=n||c,[u,d]=l.split(`-`).map(Number);d--;let f=null,p=null,m=null,h=null,g=!1;t.innerHTML=`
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
  `;let _=t.querySelector(`.cal-weeks`),ee=t.querySelector(`.cal-outlines`),v=t.querySelector(`.cal-editor`),y=t.querySelector(`.cal-day-periods`);function te(e){let t=[];return e.plannedSessions.length&&t.push(q.session),e.reviews.length&&t.push(q.review),e.tasks.length&&t.push(q.task),e.lessons.length&&t.push(q.lesson),e.annotations.length&&t.push(q.note),t.map(e=>`<i style="background:${e.color}" title="${M(e.label)}"></i>`).join(``)}function b(e){if(!e)return`<div class="cal-cell empty"></div>`;let t=[`cal-cell`];e.iso===c&&t.push(`today`),e.iso===l&&t.push(`selected`);let n=e.periods.filter(We).sort((e,t)=>W(e.start_date,e.end_date)-W(t.start_date,t.end_date))[0];return n&&t.push(`filled`),`
      <button type="button" class="${t.join(` `)}" data-date="${e.iso}"${n?` style="--c:${M(n.color)}"`:``}>
        <span class="cal-num">${Number(e.iso.slice(8))}</span>
        <span class="cal-dots">${te(e.meta)}</span>
      </button>`}function x(e,t){let n=[`cal-bar`];e.start===t[e.from].iso&&n.push(`starts`),e.end===t[e.to].iso&&n.push(`ends`),e.exam&&n.push(`exam`),e.name&&n.push(`name`);let r=`--c:${M(e.color)}; grid-column:${e.from+1} / ${e.to+2}; grid-row:${e.lane+1}`;return e.exam?`<span class="${n.join(` `)}" style="${r}">${M(e.title)}</span>`:`<button type="button" class="${n.join(` `)}" style="${r}" data-bar="${M(e.id)}" title="${M(e.title)} (${M(Ge(e.start,e.end))})">${M(e.title)}</button>`}function S(){let e=i();if(!f)return e;let t={...f,id:ze,title:f.title.trim()||H(f.type).label,start_date:f.start,end_date:f.end};return[...e.filter(e=>e.id!==f.id),t]}function C(){t.querySelector(`.cal-title`).textContent=`${e[d]} ${u}`,t.querySelector(`[data-today]`).hidden=u===s.getFullYear()&&d===s.getMonth();let n=S(),i=D(u,d,1),a=re(u,d).map(e=>{if(e===null)return null;let t=D(u,d,e);return{iso:t,meta:r(t),periods:n.filter(e=>e.start_date<=t&&e.end_date>=t)}}),o=``;for(let e=0;e<a.length;e+=7){let t=a.slice(e,e+7),{bars:n,lanes:r}=Je(t,i);o+=`
        <div class="cal-week" style="--lanes:${Math.max(r,2)}">
          ${t.map(b).join(``)}
          <div class="cal-bars">${n.map(e=>x(e,t)).join(``)}</div>
        </div>`}_.innerHTML=o,O(),E(),w()}function w(){let e=f?[]:i().filter(e=>e.start_date<=l&&e.end_date>=l);y.innerHTML=`
      ${e.map(e=>`
        <div class="cal-day-period" style="--c:${M(e.color)}">
          <span><strong>${M(e.title)}</strong> ${M(Ge(e.start_date,e.end_date))}</span>
          ${e.start_date===e.end_date?``:`<button type="button" class="ghost" data-remove-day="${M(e.id)}">Togli solo il ${M(J(l))}</button>`}
          <button type="button" class="ghost" data-remove="${M(e.id)}">Togli${e.start_date===e.end_date?``:` tutto`}</button>
          <button type="button" class="ghost" data-edit="${M(e.id)}">Modifica</button>
        </div>`).join(``)}
      ${h?`<div class="cal-undo" role="status">${M(h.text)} <button type="button" class="ghost" data-undo>Annulla</button></div>`:``}
    `}async function T(e,t){y.querySelectorAll(`button`).forEach(e=>e.disabled=!0),h=null;try{h={text:e,run:await o(t)}}catch(e){R(`Errore: `+e.message)}w()}function E(){let e=_.getBoundingClientRect();if(!e.width)return;let t=[..._.querySelectorAll(`.cal-week`)].map(e=>[...e.querySelectorAll(`[data-date]`)].map(e=>({iso:e.dataset.date,rect:e.getBoundingClientRect()}))),n=t[0][0].iso,r=t.at(-1).at(-1).iso,i=S().filter(e=>Ue(e)&&e.start_date<=r&&e.end_date>=n),a=``;for(let[n,r]of qe(i)){let i=Be-r*Ve;for(let r of t){let t=r.filter(e=>e.iso>=n.start_date&&e.iso<=n.end_date);if(!t.length)continue;let[o,s]=[t[0].rect,t.at(-1).rect],c=Math.round(o.left-e.left)-i,l=Math.round(o.top-e.top)-i,u=Math.round(s.right-e.left)+i-c,d=Math.round(o.bottom-e.top)+i-l;a+=`<rect x="${c}" y="${l}" width="${u}" height="${d}" rx="${He+i}" stroke="${M(n.color)}"${n.id===ze?` class="draft"`:``} />`}}ee.innerHTML=a}function O(){let e=m?.moved?Ke(m.from,m.to):f;_.style.setProperty(`--range`,f?.color||V[0].color),_.classList.toggle(`picking`,!!f),_.querySelectorAll(`[data-date]`).forEach(t=>{let n=t.dataset.date;t.classList.toggle(`in-range`,!!(e&&n>=e.start&&n<=e.end))})}function k(e,t){Object.assign(f,Ke(e,t));let n=v.querySelector(`form`);n.elements.start.value=f.start,n.elements.end.value=f.end,P(),C()}function A(e){h=null,f={id:null,type:`holiday`,title:``,noteText:``,repeatUntil:``,applyAll:!1,...G(`holiday`,i()),...e},p=null,ne(),C()}function j(){f=null,p=null,v.innerHTML=``,C()}function N(e){let t=i().find(t=>t.id===e);t&&A({id:t.id,type:t.type,title:t.title,color:t.color,style:t.style,noteText:t.noteText,start:t.start_date,end:t.end_date})}function ne(){let e=i().find(e=>e.id===f.id),t=e?Ne(e,i()).length:0,n=f.id?[]:i().filter(e=>e.end_date>=c);v.innerHTML=`
      <form class="cal-form">
        <div class="cal-form-row">
          <div class="cal-types" role="group" aria-label="Tipo">
            ${V.map(e=>`<button type="button" class="cal-type" data-type="${e.key}" style="--c:${e.color}">${e.label}</button>`).join(``)}
          </div>
          <input type="text" name="title" value="${M(f.title)}" aria-label="Nome" maxlength="80" />
          <button type="button" class="ghost cal-close" data-close aria-label="Chiudi">✕</button>
        </div>
        <div class="cal-form-row">
          <label>Dal <input type="date" name="start" value="${f.start}" required /></label>
          <label>al <input type="date" name="end" value="${f.end}" required /></label>
          ${f.id?``:`<label class="cal-repeat">Ripeti ogni settimana fino al <input type="date" name="repeatUntil" /></label>`}
        </div>
        <div class="cal-form-row">
          <div class="cal-types" role="group" aria-label="Evidenziazione">
            ${De.map(e=>`<button type="button" class="cal-type" data-style="${e.key}"><i class="cal-sample ${e.key}"></i>${e.label}</button>`).join(``)}
          </div>
          <div class="cal-colors" role="group" aria-label="Colore">
            ${Oe.map(e=>`<button type="button" data-color="${e}" style="--c:${e}" aria-label="Colore ${e}"></button>`).join(``)}
            <input type="color" name="color" aria-label="Altro colore" title="Altro colore" />
          </div>
          ${t?`<label><input type="checkbox" name="applyAll" /> Stesso aspetto per tutti i «${M(e.title)}» (${t+1})</label>`:``}
        </div>
        <div class="cal-form-row">
          <input type="text" name="noteText" value="${M(f.noteText)}" placeholder="Note (facoltative)" aria-label="Note" />
          ${f.id?`<button type="button" class="ghost cal-delete" data-delete>Elimina</button>`:``}
          <button type="submit" class="cal-save"></button>
        </div>
        <p class="cal-form-msg" role="status"></p>
        ${n.length?`<details class="cal-marked">
                <summary>Già segnati da oggi in poi (${n.length})</summary>
                <div>${n.map(e=>`<button type="button" class="cal-marked-item" data-edit="${M(e.id)}" style="--c:${M(e.color)}"><strong>${M(e.title)}</strong> ${M(Ge(e.start_date,e.end_date))}</button>`).join(``)}</div>
              </details>`:``}
      </form>
    `,P()}function P(){let e=v.querySelector(`form`),t=H(f.type);e.elements.title.placeholder=`Nome (${t.label})`,e.querySelectorAll(`[data-type]`).forEach(e=>e.setAttribute(`aria-pressed`,e.dataset.type===f.type)),e.style.setProperty(`--c`,f.color),e.elements.color.value=f.color,e.querySelectorAll(`[data-style]`).forEach(e=>e.setAttribute(`aria-pressed`,e.dataset.style===f.style)),e.querySelectorAll(`[data-color]`).forEach(e=>e.setAttribute(`aria-pressed`,e.dataset.color===f.color));let n=W(f.start,f.end),r=e.querySelector(`.cal-save`);if(f.id)r.textContent=`Salva`;else{e.querySelector(`.cal-repeat`).hidden=n>6;let t=Fe(f.start,f.end,f.repeatUntil).length;r.textContent=t>1?`Segna ${t} settimane`:n===1?`Segna 1 giorno`:`Segna ${n} giorni`}let i=e.querySelector(`.cal-form-msg`);i.classList.remove(`error`),i.textContent=p?`Dal ${J(p)}: ora clicca l'ultimo giorno.`:`${t.hint} Per scegliere le date trascina sui giorni, oppure clicca il primo e l'ultimo.`}async function ie(e){let t=v.querySelector(`form`),n=t.querySelectorAll(`button`);n.forEach(e=>e.disabled=!0);try{await e(),j()}catch(e){n.forEach(e=>e.disabled=!1);let r=t.querySelector(`.cal-form-msg`);r.classList.add(`error`),r.textContent=`Errore: `+e.message}}function ae(e){return document.elementsFromPoint(e.clientX,e.clientY).find(e=>e.matches(`.cal-cell[data-date]`)&&_.contains(e))?.dataset.date||null}return _.addEventListener(`pointerdown`,e=>{if(g=!1,e.button!==0||e.pointerType!==`mouse`)return;let t=ae(e);if(!t)return;m={from:t,to:t,moved:!1};let n=e=>{let t=ae(e);t&&t!==m.to&&(m.to=t,m.moved=!0,O())},r=e=>{window.removeEventListener(`pointermove`,n),window.removeEventListener(`pointerup`,r),window.removeEventListener(`pointercancel`,r);let{to:i,moved:a}=m;m=null,a&&(g=!0,e.type===`pointercancel`||t===i&&!f?O():f?(p=null,k(t,i)):A(Ke(t,i)))};window.addEventListener(`pointermove`,n),window.addEventListener(`pointerup`,r),window.addEventListener(`pointercancel`,r)}),_.addEventListener(`click`,e=>{let t=g&&e.detail>0;if(g=!1,t)return;let n=e.target.closest(`[data-bar]`);if(n){N(n.dataset.bar);return}let r=e.target.closest(`[data-date]`)?.dataset.date;if(r){if(f){let e=p;p=e?null:r,k(e||r,r)}else l=r,h=null,C(),a(l)}}),y.addEventListener(`click`,async e=>{let t=e.target.closest(`button`);if(!t)return;if(`undo`in t.dataset){let{run:e}=h;h=null,t.disabled=!0;try{await o(e)}catch(e){R(`Errore: `+e.message)}w();return}let{remove:n,removeDay:r,edit:a}=t.dataset;if(a){N(a);return}let s=i().find(e=>e.id===(n||r));if(!s)return;let c=l;n?T(`«${s.title}» rimosso dal calendario.`,()=>K(s)):T(`${J(c)} tolto da «${s.title}».`,()=>Re(s,c))}),t.querySelector(`.cal-head`).addEventListener(`click`,e=>{if(e.target.closest(`[data-new-period]`)){f?j():A({start:l,end:l});return}if(e.target.closest(`[data-today]`)){u=s.getFullYear(),d=s.getMonth(),l=c,C(),a(l);return}let t=e.target.closest(`[data-nav]`);if(!t)return;let n=new Date(u,d+Number(t.dataset.nav),1);u=n.getFullYear(),d=n.getMonth(),C()}),v.addEventListener(`click`,e=>{let t=e.target.closest(`button`);if(t&&f){if(`close`in t.dataset)j();else if(t.dataset.edit){let e=i().find(e=>e.id===t.dataset.edit);if(!e)return;u=Number(e.start_date.slice(0,4)),d=Number(e.start_date.slice(5,7))-1,N(e.id)}else if(t.dataset.type){let e=H(t.dataset.type),n=G(f.type,i());f.color===n.color&&f.style===n.style&&Object.assign(f,G(e.key,i())),f.type=e.key,P(),C()}else if(t.dataset.color)f.color=t.dataset.color,P(),C();else if(t.dataset.style)f.style=t.dataset.style,P(),C();else if(`delete`in t.dataset){let e=i().find(e=>e.id===f.id);if(!e)return;j(),T(`«${e.title}» rimosso dal calendario.`,()=>K(e))}}}),v.addEventListener(`input`,e=>{let{name:t,value:n}=e.target;t===`noteText`&&(f.noteText=n),(t===`title`||t===`color`)&&(f[t]=n,t===`color`&&P(),C())}),v.addEventListener(`change`,e=>{let{name:t,value:n}=e.target;t===`applyAll`?f.applyAll=e.target.checked:t===`repeatUntil`?(f.repeatUntil=n,P()):t===`start`&&n?(p=null,k(n,n>f.end?n:f.end)):t===`end`&&n&&(p=null,k(n<f.start?n:f.start,n))}),v.addEventListener(`submit`,e=>{e.preventDefault();let t={...f},n=i().find(e=>e.id===f.id),r=n&&f.applyAll?Ne(n,i()):[];ie(()=>o(()=>Ie(t,r)))}),t.addEventListener(`keydown`,e=>{e.key===`Escape`&&f&&j()}),C(),new ResizeObserver(E).observe(_),{refresh:C}}async function Xe(e,t,r){let i=d();if(n(t.exams,i).length)try{let[n,a]=await Promise.all([S(),m(i)]);if(!n.length)return;let o=await oe([...new Set(n.map(e=>e.subject_id))]),s=await Te({today:i,notes:n,exams:t.exams,subjects:new Map(t.subjects.map(e=>[e.id,e])),schedule:t.schedule,items:t.items,programNotes:o,planDay:a});e.isConnected&&Ze(e,s,r)}catch(e){console.warn(`Piano di oggi non caricato:`,e.message)}}function Ze(e,t,n){let r=t.planDay?.items||[],i=t.rest.days.find(e=>e.items.length);if(e.hidden=!0,!r.length&&!i)return;let a=(t.planDay?.extras||[]).filter(e=>!e.done),o=z((t.planDay?.extras||[]).filter(e=>e.done)),s=z(r.filter(e=>e.done))+o,c=Math.min(s,Ee(t,t.today));e.hidden=!1,e.innerHTML=`
    <div class="home-ov-head">
      <h3>Piano di oggi</h3>
      <div class="bento-daily-meta">
        ${r.length?`<span class="badge">${F(c)} di ${F(z(r)+o-(s-c))}</span>`:``}
        <a class="home-ov-link" href="#piano">Apri ›</a>
      </div>
    </div>
    ${r.length?`<ul class="home-plan-list">${_e(r).flatMap(ve).sort((e,t)=>e[0].start-t[0].start).map(e=>Qe(t,e)).join(``)}</ul>`:`<p class="muted home-ov-empty">${t.schedule.isHoliday(t.today)?`Oggi è vacanza: lo studio passa agli altri giorni.`:`Oggi non c’è niente nel piano.`} ${$e(t,i)}</p>`}
    ${a.length?`<a class="home-plan-extra" href="#piano">Per arrivare al tuo obiettivo: ${F(z(a))}, se ti avanza tempo ›</a>`:``}
  `,e.querySelectorAll(`[data-plan-done]`).forEach(r=>r.addEventListener(`change`,async()=>{e.querySelectorAll(`[data-plan-done]`).forEach(e=>e.disabled=!0);try{await Ce(t,r.dataset.planDone.split(`,`),r.checked),we(t),n(t.planDay)}catch(e){R(`Errore: `+e.message)}e.isConnected&&Ze(e,t,n)}))}function Qe(e,t){let[n]=t,r=e.subjects.get(n.subject_id)||{name:`Materia`,color:`#888`},i=xe(n)?``:` · ${[...new Set(t.map(be))].join(`, `)}`,a=ye(e,t),{start:o,end:s}=Se(t),c=`${B(o)}–${B(s)}`;return`
    <li class="home-plan-item${n.done?` done`:``}" style="--subj:${M(r.color||`#888`)}">
      <label>
        <input type="checkbox" data-plan-done="${t.map(e=>e.id).join()}" ${n.done?`checked`:``} />
        <span class="home-plan-time">${c}</span>
        <span class="home-plan-main"><strong>${M(a)}</strong><small class="muted">${M(r.name)}${i}</small></span>
      </label>
    </li>`}function $e(e,t){let n=t.day===g(e.today,1)?`Domani`:new Date(t.day+`T12:00:00`).toLocaleDateString(`it-IT`,{weekday:`long`,day:`numeric`,month:`long`});return`${n[0].toUpperCase()}${n.slice(1)}: ${F(z(t.items))} di studio, dalle ${B(t.items[0].start)}.`}var et=[`domenica`,`lunedì`,`martedì`,`mercoledì`,`giovedì`,`venerdì`,`sabato`];function Y(){let e=new Date;return D(e.getFullYear(),e.getMonth(),e.getDate())}function tt(t){let[n,r,i]=t.split(`-`).map(Number);return`${et[new Date(n,r-1,i,12,0,0).getDay()]} ${i} ${e[r-1].toLowerCase()} ${n}`}function X(t){if(!t)return``;let[n,r,i]=t.slice(0,10).split(`-`).map(Number);return!n||!r||!i?t:`${i} ${e[r-1].slice(0,3).toLowerCase()}`}function nt(e){return`${String(Math.floor(e/60)).padStart(2,`0`)}:${String(e%60).padStart(2,`0`)}`}async function rt(t,n){let r=Y();ie(k());let[,i,a]=r.split(`-`).map(Number);t.innerHTML=`
    <main class="home">
      <div class="bento-grid">
        <section class="card bento-hero">
          <div class="bento-hero-inner">
            <div class="bento-hero-left">
              <div class="bento-date-badge">${e[i-1].slice(0,3).toUpperCase()} <span>${a}</span></div>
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
  `,t.querySelector(`#user-name`).textContent=n.user.email.split(`@`)[0];let o={session:n,selectedDate:r,selectedSemesterId:`all`,dayNoteSubjectId:``,editingAnn:null,year:null,semesters:[],subjects:[],items:[],exams:[],sessions:[],planDays:[],tasks:[],reviews:[],annotations:[],events:[],schedule:ce({blocks:[],plan:[],days:[]}),dailyActivities:[],dailyLogs:[],dailyLogMap:new Map,calCtrl:null};await Z(t,o)&&await it(t,o)}function it(e,t){return t.planQueue=(t.planQueue||Promise.resolve()).then(()=>{let n=e.querySelector(`#home-plan`);return n&&Xe(n,t,n=>{let r=t.sessions.filter(e=>!e.from_plan);t.planDays=[...t.planDays.filter(e=>e.day!==n.day),n],t.sessions=fe(r,t.planDays,t.subjects),ut(e,t)})}),t.planQueue}async function Z(e,t){let n=t.session.user.id,s=0,c=(e,t)=>e.catch(()=>(s++,t)),[l,u,d,m,g,y,b,x,S,w,T,D,k,A,j,M]=await Promise.all([c(h(n),null),c(o(),null),c(N(),[]),c(O(),[]),c(ae(),[]),c(r(),[]),c(te(),[]),c(f(),[]),c(ee(),[]),c(_(),[]),c(ne(),[]),c(C(),[]),c(i(),[]),c(a(),[]),c(v(),[]),c(E(),[])]);return e.querySelector(`#calendar`)?(l?.display_name&&(e.querySelector(`#user-name`).textContent=l.display_name),st(e,t,s),t.year=u,t.semesters=u?await se(u.id).catch(()=>[]):[],t.subjects=d,t.items=m,t.exams=g,t.sessions=fe(y,b,d),t.planDays=b,t.tasks=x,t.reviews=S,t.annotations=w,t.events=T.map(Ae),t.schedule=ce({blocks:D,plan:k,days:A,events:t.events}),t.dailyActivities=j,t.dailyLogs=M,t.dailyLogMap=p(M),t.selectedSemesterId===`all`&&t.semesters.length===1&&(t.selectedSemesterId=t.semesters[0].id),lt(e,t),ut(e,t),dt(e,t),ft(e,t),Q(e,t),t.calCtrl?t.calCtrl.refresh():t.calCtrl=Ye(e.querySelector(`#calendar`),{initialDate:t.selectedDate,getDayMeta:e=>ct(e,t),getPeriods:()=>t.events,onSelect:n=>{t.selectedDate=n,$(e,t)},onChange:async n=>{try{return await n()}finally{await Z(e,t)&&it(e,t)}}}),$(e,t),!s):!1}var at=`sm-last-backup`,ot=14;function st(e,t,n){let r=e.querySelector(`#home-notice`);if(!r)return;if(n){r.hidden=!1,r.innerHTML=`<span>⚠️ Alcuni dati non si sono caricati: controlla la connessione.</span>
      <button type="button" class="ghost" id="home-retry">Riprova</button>`,r.querySelector(`#home-retry`).addEventListener(`click`,()=>Z(e,t));return}let i=localStorage.getItem(at),a=i?Math.floor((Date.now()-new Date(i).getTime())/864e5):null;a!==null&&a<ot?(r.hidden=!0,r.innerHTML=``):(r.hidden=!1,r.innerHTML=`<span>💾 ${a===null?`Da questo dispositivo non hai ancora fatto un backup.`:`L’ultimo backup è di ${a} giorni fa.`}</span>
    <a href="#impostazioni" class="home-notice-link">Fai un backup</a>`)}function ct(e,t){let n=t.events.filter(t=>t.start_date<=e&&t.end_date>=e),r=n.filter(e=>e.kind===`holiday`),i=n.filter(e=>e.kind!==`holiday`),a=[];for(let n of t.exams)for(let t of n.exam_appointments||[])t.exam_date===e&&a.push({examId:n.id,examTitle:n.title,color:n.subjects?.color||`#ff5a5f`,label:t.label,time:t.exam_time,location:t.location,outcome:t.outcome});return{periods:n,holidays:r,events:i,exams:a,plannedSessions:t.sessions.filter(t=>t.status===`planned`&&t.planned_date===e),completedSessions:t.sessions.filter(t=>t.status===`completed`&&b(t.ended_at||t.started_at||t.created_at)===e),reviews:t.reviews.filter(t=>t.due_date===e),tasks:t.tasks.filter(t=>t.due_date===e),annotations:t.annotations.filter(t=>t.note_date===e),lessons:t.schedule.blocksOn(e),dailyActivities:t.dailyActivities.filter(n=>A(n,e)||s(t.dailyLogMap,n.id,e))}}function lt(e,t){let n=e.querySelector(`#year`),r=e.querySelector(`#semester-wrap`);n&&r&&(t.year?(n.textContent=`Anno accademico ${t.year.label}`,t.semesters.length>1?(r.innerHTML=`
      <select id="home-sem-select" aria-label="Filtra semestre">
        <option value="all" ${t.selectedSemesterId===`all`?`selected`:``}>Tutti i semestri</option>
        ${t.semesters.map(e=>`<option value="${e.id}" ${e.id===t.selectedSemesterId?`selected`:``}>${M(e.name)}</option>`).join(``)}
      </select>
    `,r.querySelector(`#home-sem-select`).addEventListener(`change`,n=>{t.selectedSemesterId=n.target.value,ut(e,t)})):r.innerHTML=t.semesters.length===1?`<span class="muted">${M(t.semesters[0].name)}</span>`:``):(r.innerHTML=``,n.innerHTML=`<button type="button" class="ghost" id="create-year">Crea anno accademico 2026/2027</button>`,n.querySelector(`#create-year`).addEventListener(`click`,async()=>{try{await P(`2026/2027`,!0)}catch(e){n.textContent=`Errore: `+e.message;return}Z(e,t)})))}function ut(e,t){let n=e.querySelector(`#home-stats`);if(!n)return;let r=t.selectedSemesterId===`all`?t.subjects:t.subjects.filter(e=>e.semester_id===t.selectedSemesterId),i=new Set(r.map(e=>e.id));de(`home`,{subjects:r,items:t.items,exams:t.exams});let a=t.sessions.filter(e=>e.status===`completed`&&(t.selectedSemesterId===`all`||!e.subject_id||i.has(e.subject_id))),o=a.reduce((e,t)=>e+(t.duration_minutes||0),0),s=r.map(e=>le(ue(t.items.filter(t=>t.subject_id===e.id)))).filter(e=>e!=null),c=s.length?Math.round(s.reduce((e,t)=>e+t,0)/s.length):0,l=t.tasks.filter(e=>t.selectedSemesterId===`all`||!e.subject_id||i.has(e.subject_id)),u=l.filter(e=>e.is_done).length,d=Y(),f=t.reviews.filter(e=>e.status===`pending`&&e.due_date===d&&(t.selectedSemesterId===`all`||!e.program_items?.subject_id||i.has(e.program_items.subject_id))).length;n.innerHTML=`
    <span><strong>${F(o)}</strong> studiate</span>
    <span><strong>${c}%</strong> programma</span>
    <span><strong>${u}/${l.length}</strong> cose da fare</span>
    <span><strong>${f}</strong> ${f===1?`argomento`:`argomenti`} da ripassare</span>
    <span><strong>${a.filter(e=>!e.from_plan).length}</strong> sessioni</span>
  `}function dt(e,t){let n=e.querySelector(`#home-daily`);if(!n)return;let r=Y(),i=t.dailyActivities.filter(e=>A(e,r)),a=i.filter(e=>s(t.dailyLogMap,e.id,r)).length,o=i.length?Math.round(a/i.length*100):0;n.innerHTML=`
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
            ${i.map(e=>{let n=s(t.dailyLogMap,e.id,r);return`
                  <li class="bento-daily-item${n?` done`:``}">
                    <label>
                      <input type="checkbox" data-home-daily="${e.id}" ${n?`checked`:``} />
                      <span class="dot" style="background:${M(e.color||`#7fd6a0`)}"></span>
                      <span class="bento-daily-title">${M(e.title)}</span>
                    </label>
                  </li>
                `}).join(``)}
          </ul>`:`<p class="muted home-ov-empty">Nessuna attività programmata per oggi.</p>`}
  `,n.querySelectorAll(`[data-home-daily]`).forEach(n=>n.addEventListener(`change`,async()=>{try{await T(n.dataset.homeDaily,r,n.checked),await Z(e,t)}catch(e){R(`Errore: `+e.message)}}))}function ft(e,t){let n=e.querySelector(`#home-upcoming`);if(!n)return;let r=Y(),i=new Date(r+`T12:00:00`),a=[];for(let e of t.exams)if(e.status!==`passed`){for(let t of e.exam_appointments||[])if(t.outcome===`scheduled`&&t.exam_date>=r){let n=Math.round((new Date(t.exam_date+`T12:00:00`)-i)/864e5);a.push({title:e.title,label:t.label,date:t.exam_date,days:n,color:e.subjects?.color||`#ff5a5f`})}}a.sort((e,t)=>e.date.localeCompare(t.date));let o=t.sessions.filter(e=>e.status===`planned`&&(!e.planned_date||e.planned_date>=r)).sort((e,t)=>(e.planned_date||`9`).localeCompare(t.planned_date||`9`)).slice(0,3),s=t.tasks.filter(e=>!e.is_done).sort((e,t)=>(e.due_date||`9`).localeCompare(t.due_date||`9`)).slice(0,3);n.innerHTML=`
    <div class="home-ov-grid">
      <div class="home-ov-col">
        <div class="home-ov-head">
          <h3>Prossimi esami</h3>
          <a href="#esami" class="home-ov-link">Apri ›</a>
        </div>
        ${a.length?`<div class="home-ov-list">
                ${a.slice(0,3).map(e=>`
                  <div class="home-ov-item">
                    <span class="dot" style="background:${M(e.color)}"></span>
                    <div class="home-ov-main">
                      <strong>${M(e.title)}</strong>
                      <small class="muted">${M(e.label)} · ${X(e.date)}</small>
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
                    <span class="dot" style="background:${M(e.subjects?.color||`#4f8cff`)}"></span>
                    <div class="home-ov-main">
                      <strong>${M(e.subjects?.name||`Sessione`)}</strong>
                      ${e.notes?`<small class="muted">${M(e.notes)}</small>`:``}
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
                    <span class="dot" style="background:${M(e.subjects?.color||`#ffa545`)}"></span>
                    <div class="home-ov-main">
                      <strong>${M(e.title)}</strong>
                      ${e.subjects?`<small class="muted">${M(e.subjects.name)}</small>`:``}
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
                  <div class="home-ann-item" style="--c:${M(e.subjects?.color||`#ffd23f`)}">
                    <div class="home-ann-meta">
                      <span class="dot" style="background:${M(e.subjects?.color||`#ffd23f`)}"></span>
                      <strong>${M(e.subjects?.name||`Generale`)}</strong>
                      ${e.program_items?.title?`<span class="badge">${M(e.program_items.title)}</span>`:``}
                      <span class="muted">${X(e.note_date)}</span>
                      <span class="set-spacer"></span>
                      <button type="button" class="ghost day-mini-btn" data-home-resolve="${e.id}">Risolvi</button>
                      <button type="button" class="ghost day-mini-btn" data-home-edit-ann="${e.id}" aria-label="Modifica">✎</button>
                    </div>
                    ${t.editingAnn?.location===`home`&&t.editingAnn?.id===e.id?L(t.editingAnn,t.subjects,t.items,`home-ann-edit-form`):`<p class="home-ann-text">${M(I(e.content))}</p>`}
                  </div>`).join(``)}
              </div>`:`<p class="muted home-ov-empty">Nessun punto aperto da approfondire.</p>`}
      </div>

      <div class="home-ann-col">
        <h4>Ultime annotazioni</h4>
        ${i.length?`<div class="home-ann-list">
                ${i.map(e=>`
                  <div class="home-ann-item${e.is_resolved?` resolved`:``}" style="--c:${M(e.subjects?.color||`#4f8cff`)}">
                    <div class="home-ann-meta">
                      <span class="dot" style="background:${M(e.subjects?.color||`#4f8cff`)}"></span>
                      <strong>${M(e.subjects?.name||`Generale`)}</strong>
                      <span class="badge">${M(he[e.kind]||`Nota`)}</span>
                      ${e.program_items?.title?`<span class="badge">${M(e.program_items.title)}</span>`:``}
                      <span class="muted">${X(e.note_date)}</span>
                      <span class="set-spacer"></span>
                      <button type="button" class="ghost day-mini-btn" data-home-edit-ann="${e.id}" aria-label="Modifica">✎</button>
                    </div>
                    ${t.editingAnn?.location===`home`&&t.editingAnn?.id===e.id?L(t.editingAnn,t.subjects,t.items,`home-ann-edit-form`):`<p class="home-ann-text">${M(I(e.content))}</p>`}
                  </div>`).join(``)}
              </div>`:`<p class="muted home-ov-empty">Ancora nessuna annotazione salvata.</p>`}
      </div>
    </div>
  `,n.querySelectorAll(`.home-ann-text`).forEach(e=>{if(e.scrollHeight<=e.clientHeight+1)return;let t=document.createElement(`button`);t.type=`button`,t.className=`home-ann-more`,t.textContent=`Mostra tutto`,t.addEventListener(`click`,()=>{t.textContent=e.classList.toggle(`expanded`)?`Mostra meno`:`Mostra tutto`}),e.after(t)}),n.querySelectorAll(`[data-home-resolve]`).forEach(n=>n.addEventListener(`click`,async()=>{try{await l(n.dataset.homeResolve,{is_resolved:!0}),await Z(e,t)}catch(e){R(`Errore: `+e.message)}})),n.querySelectorAll(`[data-home-edit-ann]`).forEach(r=>r.addEventListener(`click`,()=>{let i=t.annotations.find(e=>e.id===r.dataset.homeEditAnn);i&&(t.editingAnn=t.editingAnn?.location===`home`&&t.editingAnn?.id===i.id?null:pe(i,{location:`home`}),Q(e,t),n.querySelector(`#home-ann-edit-form textarea`)?.focus())})),t.editingAnn?.location===`home`&&me(n.querySelector(`#home-ann-edit-form`),t.editingAnn,{onSubjectChange:()=>Q(e,t),onCancel:()=>{t.editingAnn=null,Q(e,t)},onSave:async(n,r)=>{try{await l(n,r),t.editingAnn=null,await Z(e,t)}catch(e){R(`Errore: `+e.message)}}})}function $(e,n){let r=e.querySelector(`#day-detail`);if(!r)return;let i=n.selectedDate,a=Y(),o=ct(i,n),u=o.annotations,d=[...i===a?n.tasks.filter(e=>!e.is_done&&e.due_date&&e.due_date<a).sort((e,t)=>e.due_date.localeCompare(t.due_date)):[],...o.tasks],f=![o.exams,o.periods,o.lessons,o.plannedSessions,d,o.reviews,o.completedSessions,i===a?[]:o.dailyActivities].some(e=>e.length),p=n.dayNoteSubjectId?n.items.filter(e=>e.subject_id===n.dayNoteSubjectId):[];r.innerHTML=`
    <div class="day-head">
      <div class="day-head-info">
        <h3>${i===a?`Oggi · `:``}${M(tt(i))}</h3>
        ${o.periods.length?`<div class="day-period-badges">
                ${o.periods.map(e=>`<span class="badge" style="border-color:${M(e.color)}; color:${M(e.color)}">${M(e.title)}</span>`).join(``)}
              </div>`:``}
      </div>
    </div>

    <div class="day-sections">
      ${f?`<p class="muted day-empty">Niente in programma per questa giornata.</p>`:``}
      ${o.exams.length||o.periods.length?`<div class="day-block">
        <h4>Impegni ed esami</h4>
        <ul class="day-list">
                ${o.exams.map(e=>`
                  <li class="day-exam-item" style="--c:${M(e.color)}">
                    <strong>Esame: ${M(e.examTitle)}</strong> (${M(e.label)}${e.time?` · ${e.time.slice(0,5)}`:``}${e.location?` · ${M(e.location)}`:``})
                    <a href="#esami">Apri</a>
                  </li>
                `).join(``)}
                ${o.periods.map(e=>`
                  <li>
                    <span class="dot day-inline-dot" style="background:${M(e.color)}"></span>
                    <strong>${M(e.title)}</strong>
                    <span class="muted">(${X(e.start_date)}${e.end_date===e.start_date?``:` → ${X(e.end_date)}`})</span>
                    ${e.noteText?`<span class="muted">· ${M(e.noteText)}</span>`:``}
                  </li>
                `).join(``)}
              </ul>
      </div>`:``}
      ${o.lessons.length?`<div class="day-block">
        <h4>Orario</h4>
        <div class="day-timetable">
          ${o.lessons.map(e=>`
            <span class="day-tt-pill" style="border-left:4px solid ${M(e.color)}">
              <strong>${nt(e.start_minutes)}–${nt(e.end_minutes)}</strong> ${M(e.title)}
            </span>
          `).join(``)}
        </div>
      </div>`:``}
      ${o.plannedSessions.length?`<div class="day-block">
        <h4>Sessioni programmate</h4>
        <ul class="day-list">
                ${o.plannedSessions.map(e=>`
                  <li>
                    <strong>${M(e.subjects?.name||`Sessione di studio`)}</strong>
                    ${e.planned_start?`· ${e.planned_start.slice(0,5)}`:``}
                    ${e.notes?`<span class="muted">· ${M(e.notes)}</span>`:``}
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
                      <span>${M(e.title)}</span>
                      ${e.subjects?`<small class="muted">(${M(e.subjects.name)})</small>`:``}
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
                        <strong>${M(e.program_items?.title||`Argomento`)}</strong>
                        ${e.program_items?.subjects?`<span class="muted">· ${M(e.program_items.subjects.name)}</span>`:``}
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
                    <strong>${M(e.subjects?.name||`Sessione libera`)}</strong> · ${e.duration_minutes} min
                    ${e.comprehension_rating?`· ${e.comprehension_rating}/5`:``}
                    ${e.notes?`<div class="muted">${M(e.notes)}</div>`:``}
                  </li>
                `).join(``)}
              </ul>
      </div>`:``}
      ${i!==a&&o.dailyActivities.length?`<div class="day-block">
        <div class="day-ann-head">
          <h4>Attività giornaliere (${o.dailyActivities.filter(e=>s(n.dailyLogMap,e.id,i)).length}/${o.dailyActivities.length})</h4>
          <a href="#attivita-giornaliere" class="home-ov-link">Gestisci ›</a>
        </div>
        <ul class="day-list">
                ${o.dailyActivities.map(e=>{let t=s(n.dailyLogMap,e.id,i);return`
                      <li class="day-check-item${t?` done`:``}">
                        <label>
                          <input type="checkbox" data-day-daily-act="${e.id}" ${t?`checked`:``} />
                          <span class="dot" style="background:${M(e.color||`#7fd6a0`)}"></span>
                          <span>${M(e.title)}</span>
                        </label>
                      </li>
                    `}).join(``)}
              </ul>
      </div>`:``}
      <div class="day-block day-block-wide day-ann-block">
        <div class="day-ann-head">
          <h4>Annotazioni e cose da approfondire (${u.length})</h4>
          <a href="#annotazioni" class="home-ov-link">Archivio completo ›</a>
        </div>
        ${u.length?`<div class="day-ann-list">
                ${u.map(e=>`
                  <div class="day-ann-item${e.is_resolved?` resolved`:``}" style="--c:${M(e.subjects?.color||`#4f8cff`)}">
                    <div class="day-ann-meta">
                      <span class="dot" style="background:${M(e.subjects?.color||`#4f8cff`)}"></span>
                      <strong>${M(e.subjects?.name||`Generale`)}</strong>
                      <span class="badge">${M(he[e.kind]||`Nota`)}</span>
                      ${e.program_items?.title?`<span class="badge">${M(e.program_items.title)}</span>`:``}
                      <span class="set-spacer"></span>
                      ${e.kind===`deepen`?`<button type="button" class="ghost day-mini-btn" data-day-resolve="${e.id}" data-resolved="${e.is_resolved?`1`:`0`}">${e.is_resolved?`Risolto ✓`:`Risolvi`}</button>`:``}
                      <button type="button" class="ghost day-mini-btn" data-day-edit-ann="${e.id}" aria-label="Modifica">✎</button>
                      <button type="button" class="ghost day-mini-btn" data-day-del-ann="${e.id}" aria-label="Elimina">✕</button>
                    </div>
                    ${n.editingAnn?.location===`day`&&n.editingAnn?.id===e.id?L(n.editingAnn,n.subjects,n.items,`day-ann-edit-form`):`<p class="day-ann-text">${M(I(e.content))}</p>`}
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
              ${n.subjects.map(e=>`<option value="${e.id}" ${e.id===n.dayNoteSubjectId?`selected`:``}>${M(e.name)}</option>`).join(``)}
            </select>
            <select name="program_item_id" aria-label="Argomento">
              <option value="">Argomento (facoltativo)</option>
              ${p.map(e=>`<option value="${e.id}">${M(e.title)}</option>`).join(``)}
            </select>
          </div>
          <textarea name="content" rows="2" aria-label="Testo dell'annotazione" placeholder="Scrivi un'annotazione della lezione, un dubbio da approfondire o una nota..." required></textarea>
          <div class="row">
            <button type="submit">Salva annotazione</button>
          </div>
        </form>
      </div>
    </div>
  `,r.querySelectorAll(`[data-day-daily-act]`).forEach(t=>t.addEventListener(`change`,async()=>{try{await T(t.dataset.dayDailyAct,i,t.checked),await Z(e,n)}catch(e){R(`Errore: `+e.message)}})),r.querySelectorAll(`[data-day-task]`).forEach(t=>t.addEventListener(`change`,async()=>{let r=t.dataset.dayTask,i=t.checked,a=n.tasks.find(e=>e.id===r);try{await c(r,{is_done:i});for(let e of a?.task_subitems||[])e.is_done!==i&&await j(e.id,{is_done:i});await Z(e,n)}catch(e){R(`Errore: `+e.message)}})),r.querySelectorAll(`[data-day-resolve]`).forEach(t=>t.addEventListener(`click`,async()=>{try{await l(t.dataset.dayResolve,{is_resolved:t.dataset.resolved!==`1`}),await Z(e,n)}catch(e){R(`Errore: `+e.message)}})),r.querySelectorAll(`[data-day-edit-ann]`).forEach(t=>t.addEventListener(`click`,()=>{let i=n.annotations.find(e=>e.id===t.dataset.dayEditAnn);i&&(n.editingAnn=n.editingAnn?.location===`day`&&n.editingAnn?.id===i.id?null:pe(i,{location:`day`}),$(e,n),r.querySelector(`#day-ann-edit-form textarea`)?.focus())})),n.editingAnn?.location===`day`&&me(r.querySelector(`#day-ann-edit-form`),n.editingAnn,{onSubjectChange:()=>$(e,n),onCancel:()=>{n.editingAnn=null,$(e,n)},onSave:async(t,r)=>{try{await l(t,r),n.editingAnn=null,await Z(e,n)}catch(e){R(`Errore: `+e.message)}}}),r.querySelectorAll(`[data-day-del-ann]`).forEach(r=>r.addEventListener(`click`,async()=>{if(await ge(`Eliminare questa annotazione?`))try{await t(r.dataset.dayDelAnn),n.editingAnn?.id===r.dataset.dayDelAnn&&(n.editingAnn=null),await Z(e,n)}catch(e){R(`Errore: `+e.message)}})),r.querySelector(`#day-note-subj`).addEventListener(`change`,t=>{n.dayNoteSubjectId=t.target.value;let i=r.querySelector(`#day-note-form`),a=i.elements.kind.value,o=i.elements.content.value;$(e,n);let s=r.querySelector(`#day-note-form`);s&&(s.elements.kind.value=a,s.elements.content.value=o)}),r.querySelector(`#day-note-form`).addEventListener(`submit`,async t=>{t.preventDefault();let r=t.target;try{await y({note_date:i,kind:r.kind.value,subject_id:r.subject_id.value||null,program_item_id:r.program_item_id.value||null,content:r.content.value.trim()}),await Z(e,n)}catch(e){R(`Errore: `+e.message)}})}export{rt as renderHome};