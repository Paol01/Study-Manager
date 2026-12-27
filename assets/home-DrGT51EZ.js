import{A as e,An as t,At as n,Ct as r,Fn as i,Gt as a,In as o,J as s,Ln as c,Nn as l,Pn as u,Rn as d,Tn as f,Tt as p,Wn as m,Wt as h,X as g,Z as _,Zt as v,_t as y,at as ee,bt as b,ct as x,d as te,dn as ne,f as S,ht as C,it as w,j as T,jt as E,kn as D,kt as O,lt as k,nt as A,qn as j,rt as M,st as N,u as P,ut as re,wt as ie,xt as ae,yt as oe,zn as F}from"./index-CjGw1f1h.js";import{r as se,t as I}from"./format-CRCA3ozs.js";import{l as ce,r as le}from"./calculations-BiiBCiSM.js";import{a as L,i as ue,n as R,r as de,t as fe}from"./annotations-Da9x85mc.js";import{n as z,t as pe}from"./confirm-B8yMesck.js";import{_ as me,f as he,g as ge,h as B,o as _e,r as ve,v as V}from"./state-Bts3-B3n.js";var H=[{key:`holiday`,label:`Vacanza`,color:`#c5c9d3`,style:`fill`,hint:`Niente lezioni: il Piano sposta lo studio negli altri giorni.`},{key:`session`,label:`Sessione`,color:`#5fd0d0`,style:`outline`,hint:`Periodo di esami: le lezioni restano in calendario.`},{key:`event`,label:`Impegno`,color:`#b69cff`,style:`outline`,hint:`Viaggi, visite e simili: le lezioni restano in calendario.`}],ye=[{key:`outline`,label:`Contorno`},{key:`fill`,label:`Sfondo`},{key:`both`,label:`Contorno e sfondo`},{key:`bar`,label:`Striscia`}],be=[`#c5c9d3`,`#6fcf97`,`#5fd0d0`,`#b69cff`,`#4f8cff`,`#e0a0dc`,`#ff7b7b`,`#ffa545`,`#ffd23f`],xe=60;function U(e){return H.find(t=>t.key===e)||H[2]}function W(e,t){let[n,r,i]=e.split(`-`).map(Number),a=new Date(n,r-1,i+t,12,0,0);return d(a.getFullYear(),a.getMonth(),a.getDate())}function G(e,t){return Math.round((new Date(t+`T12:00:00`)-new Date(e+`T12:00:00`))/864e5)+1}function Se(e){let t=(e.notes||``).match(/^(?:\[color:(#[0-9a-f]{6})\]\s*)?(?:\[type:(session|event)\]\s*)?(?:\[style:(outline|fill|both|bar)\]\s*)?(.*)$/is),n=e.kind===`holiday`?`holiday`:t[2]?.toLowerCase()||(/^sessione/i.test(e.title||``)?`session`:`event`);return{...e,type:n,color:t[1]?.toLowerCase()||U(n).color,style:t[3]?.toLowerCase()||U(n).style,noteText:t[4].trim()}}function Ce({type:e,color:t,style:n,noteText:r}){return[`[color:${t}]`,e===`holiday`?``:`[type:${e}]`,`[style:${n}]`,r].filter(Boolean).join(` `)}function we(e,t){return e.type===t.type&&e.color===t.color&&e.style===t.style&&e.title.trim().toLowerCase()===t.title.trim().toLowerCase()}function K(e,t){let n=U(e),r=t.filter(e=>e.type===n.key&&e.title.toLowerCase()===n.label.toLowerCase()).sort((e,t)=>t.created_at.localeCompare(e.created_at))[0];return{color:(r||n).color,style:(r||n).style}}function Te(e,t){return t.filter(t=>t.id!==e.id&&t.type===e.type&&t.title.toLowerCase()===e.title.toLowerCase())}async function Ee(e){let t=(await N()).map(Se),{start:n,end:r,noteText:i}=e,a=[],o=()=>t.find(t=>t.id!==e.id&&!a.includes(t)&&we(e,t)&&n<=W(t.end_date,1)&&r>=W(t.start_date,-1));for(let e=o();e;e=o())a.push(e),e.start_date<n&&(n=e.start_date),e.end_date>r&&(r=e.end_date),i||=e.noteText;let s={title:e.title,kind:e.type===`holiday`?`holiday`:`event`,start_date:n,end_date:r,notes:Ce({...e,noteText:i})},c=e.id||a.shift()?.id;c?await E(c,s):await S(s);for(let e of a)await T(e.id)}function De(e,t,n){let r=[e];if(!n||G(e,t)>6)return r;for(let t=W(e,7);t<=n&&r.length<xe;t=W(t,7))r.push(t);return r}async function Oe(e,t=[]){let n=G(e.start,e.end)-1,r={...e,title:e.title.trim()||U(e.type).label,noteText:e.noteText.trim()};for(let e of t)await E(e.id,{notes:Ce({...e,color:r.color,style:r.style})});let i=e.id?[e.start]:De(e.start,e.end,e.repeatUntil);for(let e of i)await Ee({...r,start:e,end:W(e,n)})}function ke({title:e,kind:t,start_date:n,end_date:r,subject_id:i,notes:a}){return{title:e,kind:t,start_date:n,end_date:r,subject_id:i,notes:a}}async function Ae(e){return await T(e.id),()=>S(ke(e))}async function je(e,t){let{id:n,start_date:r,end_date:i}=e;if(r===i)return Ae(e);let a=()=>E(n,{start_date:r,end_date:i});if(t===r)return await E(n,{start_date:W(t,1)}),a;if(t===i)return await E(n,{end_date:W(t,-1)}),a;let o=await S({...ke(e),start_date:W(t,1)});return await E(n,{end_date:W(t,-1)}),async()=>{await a(),await T(o.id)}}var Me=`draft`,Ne=3,Pe=3,Fe=10,Ie=e=>e.style===`outline`||e.style===`both`,Le=e=>e.style===`fill`||e.style===`both`,q={session:{label:`Sessioni di studio`,color:`#4f8cff`},review:{label:`Ripassi`,color:`#e0a0dc`},task:{label:`Scadenze`,color:`#ffa545`},lesson:{label:`Orario`,color:`#7fd6a0`},note:{label:`Annotazioni`,color:`#ffd23f`}};function J(e){let[,t,n]=e.split(`-`).map(Number);return`${n} ${i[t-1].slice(0,3).toLowerCase()}`}function Re(e,t){let n=G(e,t);return n===1?J(e):`${J(e)} → ${J(t)} · ${n} giorni`}function ze(e,t){return e<=t?{start:e,end:t}:{start:t,end:e}}function Be(e){let t=[...e].sort((e,t)=>G(t.start_date,t.end_date)-G(e.start_date,e.end_date)),n=new Map;for(let e of t){let t=[...n].filter(([t])=>t.start_date<=e.end_date&&t.end_date>=e.start_date).map(([,e])=>e),r=0;for(;t.includes(r);)r++;n.set(e,r)}return n}function Ve(e,t){let n=[],r=new Map;e.forEach((e,i)=>{for(let a of e?.periods||[]){let o=e?.iso===a.start_date||e?.iso===t;if(a.style!==`bar`&&!r.has(a.id)&&!o)continue;if(r.has(a.id)){r.get(a.id).to=i;continue}let s={id:a.id,title:a.title,color:a.color,name:a.style!==`bar`,from:i,to:i,start:a.start_date,end:a.end_date};r.set(a.id,s),n.push(s)}}),n.sort((e,t)=>t.to-t.from-(e.to-e.from)||e.from-t.from),e.forEach((e,t)=>{for(let r of e?.meta.exams||[])n.push({exam:!0,title:r.examTitle,color:`#ff5a5f`,from:t,to:t,start:e.iso,end:e.iso})});let i=[];for(let e of n){let t=i.findIndex(t=>t.every(t=>e.to<t.from||e.from>t.to));t<0&&(t=i.push([])-1),i[t].push(e),e.lane=t}return{bars:n,lanes:i.length}}function He(e,{initialDate:t,getDayMeta:n,getPeriods:r,onSelect:a,onChange:o}){let s=new Date,l=d(s.getFullYear(),s.getMonth(),s.getDate()),u=t||l,[f,p]=u.split(`-`).map(Number);p--;let m=null,h=null,g=null,_=null,v=!1;e.innerHTML=`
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
  `;let y=e.querySelector(`.cal-weeks`),ee=e.querySelector(`.cal-outlines`),b=e.querySelector(`.cal-editor`),x=e.querySelector(`.cal-day-periods`);function te(e){let t=[];return e.plannedSessions.length&&t.push(q.session),e.reviews.length&&t.push(q.review),e.tasks.length&&t.push(q.task),e.lessons.length&&t.push(q.lesson),e.annotations.length&&t.push(q.note),t.map(e=>`<i style="background:${e.color}" title="${F(e.label)}"></i>`).join(``)}function ne(e){if(!e)return`<div class="cal-cell empty"></div>`;let t=[`cal-cell`];e.iso===l&&t.push(`today`),e.iso===u&&t.push(`selected`);let n=e.periods.filter(Le).sort((e,t)=>G(e.start_date,e.end_date)-G(t.start_date,t.end_date))[0];return n&&t.push(`filled`),`
      <button type="button" class="${t.join(` `)}" data-date="${e.iso}"${n?` style="--c:${F(n.color)}"`:``}>
        <span class="cal-num">${Number(e.iso.slice(8))}</span>
        <span class="cal-dots">${te(e.meta)}</span>
      </button>`}function S(e,t){let n=[`cal-bar`];e.start===t[e.from].iso&&n.push(`starts`),e.end===t[e.to].iso&&n.push(`ends`),e.exam&&n.push(`exam`),e.name&&n.push(`name`);let r=`--c:${F(e.color)}; grid-column:${e.from+1} / ${e.to+2}; grid-row:${e.lane+1}`;return e.exam?`<span class="${n.join(` `)}" style="${r}">${F(e.title)}</span>`:`<button type="button" class="${n.join(` `)}" style="${r}" data-bar="${F(e.id)}" title="${F(e.title)} (${F(Re(e.start,e.end))})">${F(e.title)}</button>`}function C(){let e=r();if(!m)return e;let t={...m,id:Me,title:m.title.trim()||U(m.type).label,start_date:m.start,end_date:m.end};return[...e.filter(e=>e.id!==m.id),t]}function w(){e.querySelector(`.cal-title`).textContent=`${i[p]} ${f}`,e.querySelector(`[data-today]`).hidden=f===s.getFullYear()&&p===s.getMonth();let t=C(),r=d(f,p,1),a=c(f,p).map(e=>{if(e===null)return null;let r=d(f,p,e);return{iso:r,meta:n(r),periods:t.filter(e=>e.start_date<=r&&e.end_date>=r)}}),o=``;for(let e=0;e<a.length;e+=7){let t=a.slice(e,e+7),{bars:n,lanes:i}=Ve(t,r);o+=`
        <div class="cal-week" style="--lanes:${Math.max(i,2)}">
          ${t.map(ne).join(``)}
          <div class="cal-bars">${n.map(e=>S(e,t)).join(``)}</div>
        </div>`}y.innerHTML=o,O(),D(),T()}function T(){let e=m?[]:r().filter(e=>e.start_date<=u&&e.end_date>=u);x.innerHTML=`
      ${e.map(e=>`
        <div class="cal-day-period" style="--c:${F(e.color)}">
          <span><strong>${F(e.title)}</strong> ${F(Re(e.start_date,e.end_date))}</span>
          ${e.start_date===e.end_date?``:`<button type="button" class="ghost" data-remove-day="${F(e.id)}">Togli solo il ${F(J(u))}</button>`}
          <button type="button" class="ghost" data-remove="${F(e.id)}">Togli${e.start_date===e.end_date?``:` tutto`}</button>
          <button type="button" class="ghost" data-edit="${F(e.id)}">Modifica</button>
        </div>`).join(``)}
      ${_?`<div class="cal-undo" role="status">${F(_.text)} <button type="button" class="ghost" data-undo>Annulla</button></div>`:``}
    `}async function E(e,t){x.querySelectorAll(`button`).forEach(e=>e.disabled=!0),_=null;try{_={text:e,run:await o(t)}}catch(e){z(`Errore: `+e.message)}T()}function D(){let e=y.getBoundingClientRect();if(!e.width)return;let t=[...y.querySelectorAll(`.cal-week`)].map(e=>[...e.querySelectorAll(`[data-date]`)].map(e=>({iso:e.dataset.date,rect:e.getBoundingClientRect()}))),n=t[0][0].iso,r=t.at(-1).at(-1).iso,i=C().filter(e=>Ie(e)&&e.start_date<=r&&e.end_date>=n),a=``;for(let[n,r]of Be(i)){let i=Ne-r*Pe;for(let r of t){let t=r.filter(e=>e.iso>=n.start_date&&e.iso<=n.end_date);if(!t.length)continue;let[o,s]=[t[0].rect,t.at(-1).rect],c=Math.round(o.left-e.left)-i,l=Math.round(o.top-e.top)-i,u=Math.round(s.right-e.left)+i-c,d=Math.round(o.bottom-e.top)+i-l;a+=`<rect x="${c}" y="${l}" width="${u}" height="${d}" rx="${Fe+i}" stroke="${F(n.color)}"${n.id===Me?` class="draft"`:``} />`}}ee.innerHTML=a}function O(){let e=g?.moved?ze(g.from,g.to):m;y.style.setProperty(`--range`,m?.color||H[0].color),y.classList.toggle(`picking`,!!m),y.querySelectorAll(`[data-date]`).forEach(t=>{let n=t.dataset.date;t.classList.toggle(`in-range`,!!(e&&n>=e.start&&n<=e.end))})}function k(e,t){Object.assign(m,ze(e,t));let n=b.querySelector(`form`);n.elements.start.value=m.start,n.elements.end.value=m.end,P(),w()}function A(e){_=null,m={id:null,type:`holiday`,title:``,noteText:``,repeatUntil:``,applyAll:!1,...K(`holiday`,r()),...e},h=null,N(),w()}function j(){m=null,h=null,b.innerHTML=``,w()}function M(e){let t=r().find(t=>t.id===e);t&&A({id:t.id,type:t.type,title:t.title,color:t.color,style:t.style,noteText:t.noteText,start:t.start_date,end:t.end_date})}function N(){let e=r().find(e=>e.id===m.id),t=e?Te(e,r()).length:0,n=m.id?[]:r().filter(e=>e.end_date>=l);b.innerHTML=`
      <form class="cal-form">
        <div class="cal-form-row">
          <div class="cal-types" role="group" aria-label="Tipo">
            ${H.map(e=>`<button type="button" class="cal-type" data-type="${e.key}" style="--c:${e.color}">${e.label}</button>`).join(``)}
          </div>
          <input type="text" name="title" value="${F(m.title)}" aria-label="Nome" maxlength="80" />
          <button type="button" class="ghost cal-close" data-close aria-label="Chiudi">✕</button>
        </div>
        <div class="cal-form-row">
          <label>Dal <input type="date" name="start" value="${m.start}" required /></label>
          <label>al <input type="date" name="end" value="${m.end}" required /></label>
          ${m.id?``:`<label class="cal-repeat">Ripeti ogni settimana fino al <input type="date" name="repeatUntil" /></label>`}
        </div>
        <div class="cal-form-row">
          <div class="cal-types" role="group" aria-label="Evidenziazione">
            ${ye.map(e=>`<button type="button" class="cal-type" data-style="${e.key}"><i class="cal-sample ${e.key}"></i>${e.label}</button>`).join(``)}
          </div>
          <div class="cal-colors" role="group" aria-label="Colore">
            ${be.map(e=>`<button type="button" data-color="${e}" style="--c:${e}" aria-label="Colore ${e}"></button>`).join(``)}
            <input type="color" name="color" aria-label="Altro colore" title="Altro colore" />
          </div>
          ${t?`<label><input type="checkbox" name="applyAll" /> Stesso aspetto per tutti i «${F(e.title)}» (${t+1})</label>`:``}
        </div>
        <div class="cal-form-row">
          <input type="text" name="noteText" value="${F(m.noteText)}" placeholder="Note (facoltative)" aria-label="Note" />
          ${m.id?`<button type="button" class="ghost cal-delete" data-delete>Elimina</button>`:``}
          <button type="submit" class="cal-save"></button>
        </div>
        <p class="cal-form-msg" role="status"></p>
        ${n.length?`<details class="cal-marked">
                <summary>Già segnati da oggi in poi (${n.length})</summary>
                <div>${n.map(e=>`<button type="button" class="cal-marked-item" data-edit="${F(e.id)}" style="--c:${F(e.color)}"><strong>${F(e.title)}</strong> ${F(Re(e.start_date,e.end_date))}</button>`).join(``)}</div>
              </details>`:``}
      </form>
    `,P()}function P(){let e=b.querySelector(`form`),t=U(m.type);e.elements.title.placeholder=`Nome (${t.label})`,e.querySelectorAll(`[data-type]`).forEach(e=>e.setAttribute(`aria-pressed`,e.dataset.type===m.type)),e.style.setProperty(`--c`,m.color),e.elements.color.value=m.color,e.querySelectorAll(`[data-style]`).forEach(e=>e.setAttribute(`aria-pressed`,e.dataset.style===m.style)),e.querySelectorAll(`[data-color]`).forEach(e=>e.setAttribute(`aria-pressed`,e.dataset.color===m.color));let n=G(m.start,m.end),r=e.querySelector(`.cal-save`);if(m.id)r.textContent=`Salva`;else{e.querySelector(`.cal-repeat`).hidden=n>6;let t=De(m.start,m.end,m.repeatUntil).length;r.textContent=t>1?`Segna ${t} settimane`:n===1?`Segna 1 giorno`:`Segna ${n} giorni`}let i=e.querySelector(`.cal-form-msg`);i.classList.remove(`error`),i.textContent=h?`Dal ${J(h)}: ora clicca l'ultimo giorno.`:`${t.hint} Per scegliere le date trascina sui giorni, oppure clicca il primo e l'ultimo.`}async function re(e){let t=b.querySelector(`form`),n=t.querySelectorAll(`button`);n.forEach(e=>e.disabled=!0);try{await e(),j()}catch(e){n.forEach(e=>e.disabled=!1);let r=t.querySelector(`.cal-form-msg`);r.classList.add(`error`),r.textContent=`Errore: `+e.message}}function ie(e){return document.elementsFromPoint(e.clientX,e.clientY).find(e=>e.matches(`.cal-cell[data-date]`)&&y.contains(e))?.dataset.date||null}return y.addEventListener(`pointerdown`,e=>{if(v=!1,e.button!==0||e.pointerType!==`mouse`)return;let t=ie(e);if(!t)return;g={from:t,to:t,moved:!1};let n=e=>{let t=ie(e);t&&t!==g.to&&(g.to=t,g.moved=!0,O())},r=e=>{window.removeEventListener(`pointermove`,n),window.removeEventListener(`pointerup`,r),window.removeEventListener(`pointercancel`,r);let{to:i,moved:a}=g;g=null,a&&(v=!0,e.type===`pointercancel`||t===i&&!m?O():m?(h=null,k(t,i)):A(ze(t,i)))};window.addEventListener(`pointermove`,n),window.addEventListener(`pointerup`,r),window.addEventListener(`pointercancel`,r)}),y.addEventListener(`click`,e=>{let t=v&&e.detail>0;if(v=!1,t)return;let n=e.target.closest(`[data-bar]`);if(n){M(n.dataset.bar);return}let r=e.target.closest(`[data-date]`)?.dataset.date;if(r){if(m){let e=h;h=e?null:r,k(e||r,r)}else u=r,_=null,w(),a(u)}}),x.addEventListener(`click`,async e=>{let t=e.target.closest(`button`);if(!t)return;if(`undo`in t.dataset){let{run:e}=_;_=null,t.disabled=!0;try{await o(e)}catch(e){z(`Errore: `+e.message)}T();return}let{remove:n,removeDay:i,edit:a}=t.dataset;if(a){M(a);return}let s=r().find(e=>e.id===(n||i));if(!s)return;let c=u;n?E(`«${s.title}» rimosso dal calendario.`,()=>Ae(s)):E(`${J(c)} tolto da «${s.title}».`,()=>je(s,c))}),e.querySelector(`.cal-head`).addEventListener(`click`,e=>{if(e.target.closest(`[data-new-period]`)){m?j():A({start:u,end:u});return}if(e.target.closest(`[data-today]`)){f=s.getFullYear(),p=s.getMonth(),u=l,w(),a(u);return}let t=e.target.closest(`[data-nav]`);if(!t)return;let n=new Date(f,p+Number(t.dataset.nav),1);f=n.getFullYear(),p=n.getMonth(),w()}),b.addEventListener(`click`,e=>{let t=e.target.closest(`button`);if(t&&m){if(`close`in t.dataset)j();else if(t.dataset.edit){let e=r().find(e=>e.id===t.dataset.edit);if(!e)return;f=Number(e.start_date.slice(0,4)),p=Number(e.start_date.slice(5,7))-1,M(e.id)}else if(t.dataset.type){let e=U(t.dataset.type),n=K(m.type,r());m.color===n.color&&m.style===n.style&&Object.assign(m,K(e.key,r())),m.type=e.key,P(),w()}else if(t.dataset.color)m.color=t.dataset.color,P(),w();else if(t.dataset.style)m.style=t.dataset.style,P(),w();else if(`delete`in t.dataset){let e=r().find(e=>e.id===m.id);if(!e)return;j(),E(`«${e.title}» rimosso dal calendario.`,()=>Ae(e))}}}),b.addEventListener(`input`,e=>{let{name:t,value:n}=e.target;t===`noteText`&&(m.noteText=n),(t===`title`||t===`color`)&&(m[t]=n,t===`color`&&P(),w())}),b.addEventListener(`change`,e=>{let{name:t,value:n}=e.target;t===`applyAll`?m.applyAll=e.target.checked:t===`repeatUntil`?(m.repeatUntil=n,P()):t===`start`&&n?(h=null,k(n,n>m.end?n:m.end)):t===`end`&&n&&(h=null,k(n<m.start?n:m.start,n))}),b.addEventListener(`submit`,e=>{e.preventDefault();let t={...m},n=r().find(e=>e.id===m.id),i=n&&m.applyAll?Te(n,r()):[];re(()=>o(()=>Oe(t,i)))}),e.addEventListener(`keydown`,e=>{e.key===`Escape`&&m&&j()}),w(),new ResizeObserver(D).observe(y),{refresh:w}}async function Ue(e,t){let n=u();if(ne(t.exams,n).length)try{let[r,i]=await Promise.all([C(),g(n)]);if(!r.length)return;let a=await y([...new Set(r.map(e=>e.subject_id))]),o=await _e({today:n,notes:r,exams:t.exams,subjects:new Map(t.subjects.map(e=>[e.id,e])),schedule:t.schedule,items:t.items,programNotes:a,planDay:i});e.isConnected&&We(e,o)}catch(e){console.warn(`Piano di oggi non caricato:`,e.message)}}function We(e,t){let n=t.planDay?.items||[],r=t.rest.days.find(e=>e.items.length);if(e.hidden=!0,!n.length&&!r)return;let i=(t.planDay?.extras||[]).filter(e=>!e.done);e.hidden=!1,e.innerHTML=`
    <div class="home-ov-head">
      <h3>Piano di oggi</h3>
      <div class="bento-daily-meta">
        ${n.length?`<span class="badge">${I(V(n.filter(e=>e.done)))} di ${I(V(n))}</span>`:``}
        <a class="home-ov-link" href="#piano">Apri ›</a>
      </div>
    </div>
    ${n.length?`<ul class="home-plan-list">${n.map(e=>Ge(t,e)).join(``)}</ul>`:`<p class="muted home-ov-empty">${t.schedule.isHoliday(t.today)?`Oggi è vacanza: lo studio passa agli altri giorni.`:`Oggi non c’è niente nel piano.`} ${Ke(t,r)}</p>`}
    ${i.length?`<a class="home-plan-extra" href="#piano">In più per arrivare al 100%: ${I(V(i))}, se ti avanza tempo ›</a>`:``}
  `,e.querySelectorAll(`[data-plan-done]`).forEach(n=>n.addEventListener(`change`,async()=>{e.querySelectorAll(`[data-plan-done]`).forEach(e=>e.disabled=!0);try{await he(t,n.dataset.planDone,n.checked),ve(t)}catch(e){z(`Errore: `+e.message)}e.isConnected&&We(e,t)}))}function Ge(e,t){let n=e.subjects.get(t.subject_id)||{name:`Materia`,color:`#888`},r=ge(t)?``:` · ${v[t.type]}`,i=me(e.notes,t),a=`${B(t.start)}–${B(t.end)}`;return`
    <li class="home-plan-item${t.done?` done`:``}" style="--subj:${F(n.color||`#888`)}">
      <label>
        <input type="checkbox" data-plan-done="${t.id}" ${t.done?`checked`:``} />
        <span class="home-plan-time">${a}</span>
        <span class="home-plan-main"><strong>${F(i)}</strong><small class="muted">${F(n.name)}${r}</small></span>
      </label>
    </li>`}function Ke(e,t){let n=t.day===l(e.today,1)?`Domani`:new Date(t.day+`T12:00:00`).toLocaleDateString(`it-IT`,{weekday:`long`,day:`numeric`,month:`long`});return`${n[0].toUpperCase()}${n.slice(1)}: ${I(V(t.items))} di studio, dalle ${B(t.items[0].start)}.`}var qe=[`domenica`,`lunedì`,`martedì`,`mercoledì`,`giovedì`,`venerdì`,`sabato`];function Y(){let e=new Date;return d(e.getFullYear(),e.getMonth(),e.getDate())}function Je(e){let[t,n,r]=e.split(`-`).map(Number);return`${qe[new Date(t,n-1,r,12,0,0).getDay()]} ${r} ${i[n-1].toLowerCase()} ${t}`}function X(e){if(!e)return``;let[t,n,r]=e.slice(0,10).split(`-`).map(Number);return!t||!n||!r?e:`${r} ${i[n-1].slice(0,3).toLowerCase()}`}function Ye(e){return`${String(Math.floor(e/60)).padStart(2,`0`)}:${String(e%60).padStart(2,`0`)}`}function Xe(e){if(!e)return`0 h`;let t=e/60;return t>=10?`${Math.round(t)} h`:`${t.toFixed(1).replace(/\.0$/,``)} h`}async function Ze(e,t){let n=Y();m(j());let[,r,a]=n.split(`-`).map(Number);e.innerHTML=`
    <main class="home">
      <div class="bento-grid">
        <section class="card bento-hero">
          <div class="bento-hero-inner">
            <div class="bento-hero-left">
              <div class="bento-date-badge">${i[r-1].slice(0,3).toUpperCase()} <span>${a}</span></div>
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
  `,e.querySelector(`#user-name`).textContent=t.user.email.split(`@`)[0];let o={session:t,selectedDate:n,selectedSemesterId:`all`,dayNoteSubjectId:``,editingAnn:null,year:null,semesters:[],subjects:[],items:[],exams:[],sessions:[],tasks:[],reviews:[],annotations:[],events:[],schedule:se({blocks:[],plan:[],days:[]}),dailyActivities:[],dailyLogs:[],dailyLogMap:new Map,calCtrl:null};await Z(e,o)&&await Qe(e,o)}function Qe(e,t){return t.planQueue=(t.planQueue||Promise.resolve()).then(()=>{let n=e.querySelector(`#home-plan`);return n&&Ue(n,t)}),t.planQueue}async function Z(e,t){let n=t.session.user.id,i=0,a=(e,t)=>e.catch(()=>(i++,t)),[o,c,l,u,d,m,h,g,v,y,te,ne,S,C,T]=await Promise.all([a(_(n),null),a(s(),null),a(M(),[]),a(A(),[]),a(re(),[]),a(ae(),[]),a(r(),[]),a(oe(),[]),a(ee(),[]),a(N(),[]),a(w(),[]),a(p(),[]),a(ie(),[]),a(x(),[]),a(k(),[])]);return e.querySelector(`#calendar`)?(o?.display_name&&(e.querySelector(`#user-name`).textContent=o.display_name),tt(e,t,i),t.year=c,t.semesters=c?await b(c.id).catch(()=>[]):[],t.subjects=l,t.items=u,t.exams=d,t.sessions=m,t.tasks=h,t.reviews=g,t.annotations=v,t.events=y.map(Se),t.schedule=se({blocks:te,plan:ne,days:S,events:t.events}),t.dailyActivities=C,t.dailyLogs=T,t.dailyLogMap=f(T),t.selectedSemesterId===`all`&&t.semesters.length===1&&(t.selectedSemesterId=t.semesters[0].id),rt(e,t),it(e,t),at(e,t),ot(e,t),Q(e,t),t.calCtrl?t.calCtrl.refresh():t.calCtrl=He(e.querySelector(`#calendar`),{initialDate:t.selectedDate,getDayMeta:e=>nt(e,t),getPeriods:()=>t.events,onSelect:n=>{t.selectedDate=n,$(e,t)},onChange:async n=>{try{return await n()}finally{await Z(e,t)&&Qe(e,t)}}}),$(e,t),!i):!1}var $e=`sm-last-backup`,et=14;function tt(e,t,n){let r=e.querySelector(`#home-notice`);if(!r)return;if(n){r.hidden=!1,r.innerHTML=`<span>⚠️ Alcuni dati non si sono caricati: controlla la connessione.</span>
      <button type="button" class="ghost" id="home-retry">Riprova</button>`,r.querySelector(`#home-retry`).addEventListener(`click`,()=>Z(e,t));return}let i=localStorage.getItem($e),a=i?Math.floor((Date.now()-new Date(i).getTime())/864e5):null;a!==null&&a<et?(r.hidden=!0,r.innerHTML=``):(r.hidden=!1,r.innerHTML=`<span>💾 ${a===null?`Da questo dispositivo non hai ancora fatto un backup.`:`L’ultimo backup è di ${a} giorni fa.`}</span>
    <a href="#impostazioni" class="home-notice-link">Fai un backup</a>`)}function nt(e,n){let r=n.events.filter(t=>t.start_date<=e&&t.end_date>=e),i=r.filter(e=>e.kind===`holiday`),a=r.filter(e=>e.kind!==`holiday`),s=[];for(let t of n.exams)for(let n of t.exam_appointments||[])n.exam_date===e&&s.push({examId:t.id,examTitle:t.title,color:t.subjects?.color||`#ff5a5f`,label:n.label,time:n.exam_time,location:n.location,outcome:n.outcome});return{periods:r,holidays:i,events:a,exams:s,plannedSessions:n.sessions.filter(t=>t.status===`planned`&&t.planned_date===e),completedSessions:n.sessions.filter(t=>t.status===`completed`&&o(t.ended_at||t.started_at||t.created_at)===e),reviews:n.reviews.filter(t=>t.due_date===e),tasks:n.tasks.filter(t=>t.due_date===e),annotations:n.annotations.filter(t=>t.note_date===e),lessons:n.schedule.blocksOn(e),dailyActivities:n.dailyActivities.filter(r=>D(r,e)||t(n.dailyLogMap,r.id,e))}}function rt(e,t){let n=e.querySelector(`#year`),r=e.querySelector(`#semester-wrap`);n&&r&&(t.year?(n.textContent=`Anno accademico ${t.year.label}`,t.semesters.length>1?(r.innerHTML=`
      <select id="home-sem-select" aria-label="Filtra semestre">
        <option value="all" ${t.selectedSemesterId===`all`?`selected`:``}>Tutti i semestri</option>
        ${t.semesters.map(e=>`<option value="${e.id}" ${e.id===t.selectedSemesterId?`selected`:``}>${F(e.name)}</option>`).join(``)}
      </select>
    `,r.querySelector(`#home-sem-select`).addEventListener(`change`,n=>{t.selectedSemesterId=n.target.value,it(e,t)})):r.innerHTML=t.semesters.length===1?`<span class="muted">${F(t.semesters[0].name)}</span>`:``):(r.innerHTML=``,n.innerHTML=`<button type="button" class="ghost" id="create-year">Crea anno accademico 2026/2027</button>`,n.querySelector(`#create-year`).addEventListener(`click`,async()=>{try{await P(`2026/2027`,!0)}catch(e){n.textContent=`Errore: `+e.message;return}Z(e,t)})))}function it(e,t){let n=e.querySelector(`#home-stats`);if(!n)return;let r=t.selectedSemesterId===`all`?t.subjects:t.subjects.filter(e=>e.semester_id===t.selectedSemesterId),i=new Set(r.map(e=>e.id)),a=t.sessions.filter(e=>e.status===`completed`&&(t.selectedSemesterId===`all`||!e.subject_id||i.has(e.subject_id))),o=a.reduce((e,t)=>e+(t.duration_minutes||0),0),s=r.map(e=>ce(le(t.items.filter(t=>t.subject_id===e.id)))).filter(e=>e!=null),c=s.length?Math.round(s.reduce((e,t)=>e+t,0)/s.length):0,l=t.tasks.filter(e=>t.selectedSemesterId===`all`||!e.subject_id||i.has(e.subject_id)),u=l.filter(e=>e.is_done).length,d=Y(),f=t.reviews.filter(e=>e.status===`pending`&&e.due_date===d&&(t.selectedSemesterId===`all`||!e.program_items?.subject_id||i.has(e.program_items.subject_id))).length;n.innerHTML=`
    <span><strong>${Xe(o)}</strong> studiate</span>
    <span><strong>${c}%</strong> programma</span>
    <span><strong>${u}/${l.length}</strong> cose da fare</span>
    <span><strong>${f}</strong> ${f===1?`argomento`:`argomenti`} da ripassare</span>
    <span><strong>${a.length}</strong> sessioni</span>
  `}function at(e,n){let r=e.querySelector(`#home-daily`);if(!r)return;let i=Y(),a=n.dailyActivities.filter(e=>D(e,i)),o=a.filter(e=>t(n.dailyLogMap,e.id,i)).length,s=a.length?Math.round(o/a.length*100):0;r.innerHTML=`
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
            ${a.map(e=>{let r=t(n.dailyLogMap,e.id,i);return`
                  <li class="bento-daily-item${r?` done`:``}">
                    <label>
                      <input type="checkbox" data-home-daily="${e.id}" ${r?`checked`:``} />
                      <span class="dot" style="background:${F(e.color||`#7fd6a0`)}"></span>
                      <span class="bento-daily-title">${F(e.title)}</span>
                    </label>
                  </li>
                `}).join(``)}
          </ul>`:`<p class="muted home-ov-empty">Nessuna attività programmata per oggi.</p>`}
  `,r.querySelectorAll(`[data-home-daily]`).forEach(t=>t.addEventListener(`change`,async()=>{try{await O(t.dataset.homeDaily,i,t.checked),await Z(e,n)}catch(e){z(`Errore: `+e.message)}}))}function ot(e,t){let n=e.querySelector(`#home-upcoming`);if(!n)return;let r=Y(),i=new Date(r+`T12:00:00`),a=[];for(let e of t.exams)if(e.status!==`passed`){for(let t of e.exam_appointments||[])if(t.outcome===`scheduled`&&t.exam_date>=r){let n=Math.round((new Date(t.exam_date+`T12:00:00`)-i)/864e5);a.push({title:e.title,label:t.label,date:t.exam_date,days:n,color:e.subjects?.color||`#ff5a5f`})}}a.sort((e,t)=>e.date.localeCompare(t.date));let o=t.sessions.filter(e=>e.status===`planned`&&(!e.planned_date||e.planned_date>=r)).sort((e,t)=>(e.planned_date||`9`).localeCompare(t.planned_date||`9`)).slice(0,3),s=t.tasks.filter(e=>!e.is_done).sort((e,t)=>(e.due_date||`9`).localeCompare(t.due_date||`9`)).slice(0,3);n.innerHTML=`
    <div class="home-ov-grid">
      <div class="home-ov-col">
        <div class="home-ov-head">
          <h3>Prossimi esami</h3>
          <a href="#esami" class="home-ov-link">Apri ›</a>
        </div>
        ${a.length?`<div class="home-ov-list">
                ${a.slice(0,3).map(e=>`
                  <div class="home-ov-item">
                    <span class="dot" style="background:${F(e.color)}"></span>
                    <div class="home-ov-main">
                      <strong>${F(e.title)}</strong>
                      <small class="muted">${F(e.label)} · ${X(e.date)}</small>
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
                    <span class="dot" style="background:${F(e.subjects?.color||`#4f8cff`)}"></span>
                    <div class="home-ov-main">
                      <strong>${F(e.subjects?.name||`Sessione`)}</strong>
                      ${e.notes?`<small class="muted">${F(e.notes)}</small>`:``}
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
                    <span class="dot" style="background:${F(e.subjects?.color||`#ffa545`)}"></span>
                    <div class="home-ov-main">
                      <strong>${F(e.title)}</strong>
                      ${e.subjects?`<small class="muted">${F(e.subjects.name)}</small>`:``}
                    </div>
                    ${e.due_date?`<span class="badge home-ov-badge${e.due_date<r?` badge-late`:``}">${e.due_date<r?`Scaduta · `:``}${X(e.due_date)}</span>`:``}
                  </div>`).join(``)}
              </div>`:`<p class="muted home-ov-empty">Nessuna attività aperta.</p>`}
      </div>
    </div>
  `}function Q(e,t){let r=e.querySelector(`#home-annotations`);if(!r)return;let i=t.annotations.filter(e=>e.kind===`deepen`&&!e.is_resolved),a=t.annotations.filter(e=>!(e.kind===`deepen`&&!e.is_resolved)).slice(0,5);r.innerHTML=`
    <div class="home-ov-head home-ann-head">
      <h3>Annotazioni e approfondimenti</h3>
      <a href="#annotazioni" class="home-ov-link">Tutte (${t.annotations.length}) ›</a>
    </div>

    <div class="home-ann-cols">
      <div class="home-ann-col">
        <h4>Da approfondire (${i.length})</h4>
        ${i.length?`<div class="home-ann-list">
                ${i.slice(0,5).map(e=>`
                  <div class="home-ann-item" style="--c:${F(e.subjects?.color||`#ffd23f`)}">
                    <div class="home-ann-meta">
                      <span class="dot" style="background:${F(e.subjects?.color||`#ffd23f`)}"></span>
                      <strong>${F(e.subjects?.name||`Generale`)}</strong>
                      ${e.program_items?.title?`<span class="badge">${F(e.program_items.title)}</span>`:``}
                      <span class="muted">${X(e.note_date)}</span>
                      <span class="set-spacer"></span>
                      <button type="button" class="ghost day-mini-btn" data-home-resolve="${e.id}">Risolvi</button>
                      <button type="button" class="ghost day-mini-btn" data-home-edit-ann="${e.id}" aria-label="Modifica">✎</button>
                    </div>
                    ${t.editingAnn?.location===`home`&&t.editingAnn?.id===e.id?R(t.editingAnn,t.subjects,t.items,`home-ann-edit-form`):`<p class="home-ann-text">${F(L(e.content))}</p>`}
                  </div>`).join(``)}
              </div>`:`<p class="muted home-ov-empty">Nessun punto aperto da approfondire.</p>`}
      </div>

      <div class="home-ann-col">
        <h4>Ultime annotazioni</h4>
        ${a.length?`<div class="home-ann-list">
                ${a.map(e=>`
                  <div class="home-ann-item${e.is_resolved?` resolved`:``}" style="--c:${F(e.subjects?.color||`#4f8cff`)}">
                    <div class="home-ann-meta">
                      <span class="dot" style="background:${F(e.subjects?.color||`#4f8cff`)}"></span>
                      <strong>${F(e.subjects?.name||`Generale`)}</strong>
                      <span class="badge">${F(fe[e.kind]||`Nota`)}</span>
                      ${e.program_items?.title?`<span class="badge">${F(e.program_items.title)}</span>`:``}
                      <span class="muted">${X(e.note_date)}</span>
                      <span class="set-spacer"></span>
                      <button type="button" class="ghost day-mini-btn" data-home-edit-ann="${e.id}" aria-label="Modifica">✎</button>
                    </div>
                    ${t.editingAnn?.location===`home`&&t.editingAnn?.id===e.id?R(t.editingAnn,t.subjects,t.items,`home-ann-edit-form`):`<p class="home-ann-text">${F(L(e.content))}</p>`}
                  </div>`).join(``)}
              </div>`:`<p class="muted home-ov-empty">Ancora nessuna annotazione salvata.</p>`}
      </div>
    </div>
  `,r.querySelectorAll(`.home-ann-text`).forEach(e=>{if(e.scrollHeight<=e.clientHeight+1)return;let t=document.createElement(`button`);t.type=`button`,t.className=`home-ann-more`,t.textContent=`Mostra tutto`,t.addEventListener(`click`,()=>{t.textContent=e.classList.toggle(`expanded`)?`Mostra meno`:`Mostra tutto`}),e.after(t)}),r.querySelectorAll(`[data-home-resolve]`).forEach(r=>r.addEventListener(`click`,async()=>{try{await n(r.dataset.homeResolve,{is_resolved:!0}),await Z(e,t)}catch(e){z(`Errore: `+e.message)}})),r.querySelectorAll(`[data-home-edit-ann]`).forEach(n=>n.addEventListener(`click`,()=>{let i=t.annotations.find(e=>e.id===n.dataset.homeEditAnn);i&&(t.editingAnn=t.editingAnn?.location===`home`&&t.editingAnn?.id===i.id?null:ue(i,{location:`home`}),Q(e,t),r.querySelector(`#home-ann-edit-form textarea`)?.focus())})),t.editingAnn?.location===`home`&&de(r.querySelector(`#home-ann-edit-form`),t.editingAnn,{onSubjectChange:()=>Q(e,t),onCancel:()=>{t.editingAnn=null,Q(e,t)},onSave:async(r,i)=>{try{await n(r,i),t.editingAnn=null,await Z(e,t)}catch(e){z(`Errore: `+e.message)}}})}function $(r,i){let o=r.querySelector(`#day-detail`);if(!o)return;let s=i.selectedDate,c=Y(),l=nt(s,i),u=l.annotations,d=[...s===c?i.tasks.filter(e=>!e.is_done&&e.due_date&&e.due_date<c).sort((e,t)=>e.due_date.localeCompare(t.due_date)):[],...l.tasks],f=![l.exams,l.periods,l.lessons,l.plannedSessions,d,l.reviews,l.completedSessions,s===c?[]:l.dailyActivities].some(e=>e.length),p=i.dayNoteSubjectId?i.items.filter(e=>e.subject_id===i.dayNoteSubjectId):[];o.innerHTML=`
    <div class="day-head">
      <div class="day-head-info">
        <h3>${s===c?`Oggi · `:``}${F(Je(s))}</h3>
        ${l.periods.length?`<div class="day-period-badges">
                ${l.periods.map(e=>`<span class="badge" style="border-color:${F(e.color)}; color:${F(e.color)}">${F(e.title)}</span>`).join(``)}
              </div>`:``}
      </div>
    </div>

    <div class="day-sections">
      ${f?`<p class="muted day-empty">Niente in programma per questa giornata.</p>`:``}
      ${l.exams.length||l.periods.length?`<div class="day-block">
        <h4>Impegni ed esami</h4>
        <ul class="day-list">
                ${l.exams.map(e=>`
                  <li class="day-exam-item" style="--c:${F(e.color)}">
                    <strong>Esame: ${F(e.examTitle)}</strong> (${F(e.label)}${e.time?` · ${e.time.slice(0,5)}`:``}${e.location?` · ${F(e.location)}`:``})
                    <a href="#esami">Apri</a>
                  </li>
                `).join(``)}
                ${l.periods.map(e=>`
                  <li>
                    <span class="dot day-inline-dot" style="background:${F(e.color)}"></span>
                    <strong>${F(e.title)}</strong>
                    <span class="muted">(${X(e.start_date)}${e.end_date===e.start_date?``:` → ${X(e.end_date)}`})</span>
                    ${e.noteText?`<span class="muted">· ${F(e.noteText)}</span>`:``}
                  </li>
                `).join(``)}
              </ul>
      </div>`:``}
      ${l.lessons.length?`<div class="day-block">
        <h4>Orario</h4>
        <div class="day-timetable">
          ${l.lessons.map(e=>`
            <span class="day-tt-pill" style="border-left:4px solid ${F(e.color)}">
              <strong>${Ye(e.start_minutes)}–${Ye(e.end_minutes)}</strong> ${F(e.title)}
            </span>
          `).join(``)}
        </div>
      </div>`:``}
      ${l.plannedSessions.length?`<div class="day-block">
        <h4>Sessioni programmate</h4>
        <ul class="day-list">
                ${l.plannedSessions.map(e=>`
                  <li>
                    <strong>${F(e.subjects?.name||`Sessione di studio`)}</strong>
                    ${e.planned_start?`· ${e.planned_start.slice(0,5)}`:``}
                    ${e.notes?`<span class="muted">· ${F(e.notes)}</span>`:``}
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
                      <span>${F(e.title)}</span>
                      ${e.subjects?`<small class="muted">(${F(e.subjects.name)})</small>`:``}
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
                        <strong>${F(e.program_items?.title||`Argomento`)}</strong>
                        ${e.program_items?.subjects?`<span class="muted">· ${F(e.program_items.subjects.name)}</span>`:``}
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
                    <strong>${F(e.subjects?.name||`Sessione libera`)}</strong> · ${e.duration_minutes} min
                    ${e.comprehension_rating?`· ${e.comprehension_rating}/5`:``}
                    ${e.notes?`<div class="muted">${F(e.notes)}</div>`:``}
                  </li>
                `).join(``)}
              </ul>
      </div>`:``}
      ${s!==c&&l.dailyActivities.length?`<div class="day-block">
        <div class="day-ann-head">
          <h4>Attività giornaliere (${l.dailyActivities.filter(e=>t(i.dailyLogMap,e.id,s)).length}/${l.dailyActivities.length})</h4>
          <a href="#attivita-giornaliere" class="home-ov-link">Gestisci ›</a>
        </div>
        <ul class="day-list">
                ${l.dailyActivities.map(e=>{let n=t(i.dailyLogMap,e.id,s);return`
                      <li class="day-check-item${n?` done`:``}">
                        <label>
                          <input type="checkbox" data-day-daily-act="${e.id}" ${n?`checked`:``} />
                          <span class="dot" style="background:${F(e.color||`#7fd6a0`)}"></span>
                          <span>${F(e.title)}</span>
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
                  <div class="day-ann-item${e.is_resolved?` resolved`:``}" style="--c:${F(e.subjects?.color||`#4f8cff`)}">
                    <div class="day-ann-meta">
                      <span class="dot" style="background:${F(e.subjects?.color||`#4f8cff`)}"></span>
                      <strong>${F(e.subjects?.name||`Generale`)}</strong>
                      <span class="badge">${F(fe[e.kind]||`Nota`)}</span>
                      ${e.program_items?.title?`<span class="badge">${F(e.program_items.title)}</span>`:``}
                      <span class="set-spacer"></span>
                      ${e.kind===`deepen`?`<button type="button" class="ghost day-mini-btn" data-day-resolve="${e.id}" data-resolved="${e.is_resolved?`1`:`0`}">${e.is_resolved?`Risolto ✓`:`Risolvi`}</button>`:``}
                      <button type="button" class="ghost day-mini-btn" data-day-edit-ann="${e.id}" aria-label="Modifica">✎</button>
                      <button type="button" class="ghost day-mini-btn" data-day-del-ann="${e.id}" aria-label="Elimina">✕</button>
                    </div>
                    ${i.editingAnn?.location===`day`&&i.editingAnn?.id===e.id?R(i.editingAnn,i.subjects,i.items,`day-ann-edit-form`):`<p class="day-ann-text">${F(L(e.content))}</p>`}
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
              ${i.subjects.map(e=>`<option value="${e.id}" ${e.id===i.dayNoteSubjectId?`selected`:``}>${F(e.name)}</option>`).join(``)}
            </select>
            <select name="program_item_id" aria-label="Argomento">
              <option value="">Argomento (facoltativo)</option>
              ${p.map(e=>`<option value="${e.id}">${F(e.title)}</option>`).join(``)}
            </select>
          </div>
          <textarea name="content" rows="2" aria-label="Testo dell'annotazione" placeholder="Scrivi un'annotazione della lezione, un dubbio da approfondire o una nota..." required></textarea>
          <div class="row">
            <button type="submit">Salva annotazione</button>
          </div>
        </form>
      </div>
    </div>
  `,o.querySelectorAll(`[data-day-daily-act]`).forEach(e=>e.addEventListener(`change`,async()=>{try{await O(e.dataset.dayDailyAct,s,e.checked),await Z(r,i)}catch(e){z(`Errore: `+e.message)}})),o.querySelectorAll(`[data-day-task]`).forEach(e=>e.addEventListener(`change`,async()=>{let t=e.dataset.dayTask,n=e.checked,o=i.tasks.find(e=>e.id===t);try{await h(t,{is_done:n});for(let e of o?.task_subitems||[])e.is_done!==n&&await a(e.id,{is_done:n});await Z(r,i)}catch(e){z(`Errore: `+e.message)}})),o.querySelectorAll(`[data-day-resolve]`).forEach(e=>e.addEventListener(`click`,async()=>{try{await n(e.dataset.dayResolve,{is_resolved:e.dataset.resolved!==`1`}),await Z(r,i)}catch(e){z(`Errore: `+e.message)}})),o.querySelectorAll(`[data-day-edit-ann]`).forEach(e=>e.addEventListener(`click`,()=>{let t=i.annotations.find(t=>t.id===e.dataset.dayEditAnn);t&&(i.editingAnn=i.editingAnn?.location===`day`&&i.editingAnn?.id===t.id?null:ue(t,{location:`day`}),$(r,i),o.querySelector(`#day-ann-edit-form textarea`)?.focus())})),i.editingAnn?.location===`day`&&de(o.querySelector(`#day-ann-edit-form`),i.editingAnn,{onSubjectChange:()=>$(r,i),onCancel:()=>{i.editingAnn=null,$(r,i)},onSave:async(e,t)=>{try{await n(e,t),i.editingAnn=null,await Z(r,i)}catch(e){z(`Errore: `+e.message)}}}),o.querySelectorAll(`[data-day-del-ann]`).forEach(t=>t.addEventListener(`click`,async()=>{if(await pe(`Eliminare questa annotazione?`))try{await e(t.dataset.dayDelAnn),i.editingAnn?.id===t.dataset.dayDelAnn&&(i.editingAnn=null),await Z(r,i)}catch(e){z(`Errore: `+e.message)}})),o.querySelector(`#day-note-subj`).addEventListener(`change`,e=>{i.dayNoteSubjectId=e.target.value;let t=o.querySelector(`#day-note-form`),n=t.elements.kind.value,a=t.elements.content.value;$(r,i);let s=o.querySelector(`#day-note-form`);s&&(s.elements.kind.value=n,s.elements.content.value=a)}),o.querySelector(`#day-note-form`).addEventListener(`submit`,async e=>{e.preventDefault();let t=e.target;try{await te({note_date:s,kind:t.kind.value,subject_id:t.subject_id.value||null,program_item_id:t.program_item_id.value||null,content:t.content.value.trim()}),await Z(r,i)}catch(e){z(`Errore: `+e.message)}})}export{Ze as renderHome};