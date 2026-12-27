import{A as e,At as t,Ct as n,Fn as r,Gt as i,In as a,J as o,Kn as s,Ln as c,Mn as l,Nn as u,On as d,Pn as f,Rn as p,Tt as m,Un as h,Wt as g,X as _,Z as v,Zt as y,_t as b,at as ee,bt as x,ct as S,d as C,f as w,ht as T,it as E,j as D,jt as O,kn as k,kt as A,lt as j,nt as M,rt as N,st as P,u as F,un as te,ut as I,wn as ne,wt as re,xt as ie,yt as ae}from"./index-f9FE3Rh0.js";import{r as oe,t as L}from"./format-CyoNWhzn.js";import{l as se,r as ce}from"./calculations-BiiBCiSM.js";import{a as le,i as ue,n as R,r as de,t as fe}from"./annotations-DCgIwcBR.js";import{n as z,t as pe}from"./confirm-guJeu356.js";import{f as me,h as B,i as he,m as ge,n as _e,p as ve,u as ye}from"./state-DJcVBjHU.js";var V=[{key:`holiday`,label:`Vacanza`,color:`#c5c9d3`,style:`fill`,hint:`Niente lezioni: il Piano sposta lo studio negli altri giorni.`},{key:`session`,label:`Sessione`,color:`#5fd0d0`,style:`outline`,hint:`Periodo di esami: le lezioni restano in calendario.`},{key:`event`,label:`Impegno`,color:`#b69cff`,style:`outline`,hint:`Viaggi, visite e simili: le lezioni restano in calendario.`}],be=[{key:`outline`,label:`Contorno`},{key:`fill`,label:`Sfondo`},{key:`both`,label:`Contorno e sfondo`},{key:`bar`,label:`Striscia`}],xe=[`#c5c9d3`,`#6fcf97`,`#5fd0d0`,`#b69cff`,`#4f8cff`,`#e0a0dc`,`#ff7b7b`,`#ffa545`,`#ffd23f`],Se=60;function H(e){return V.find(t=>t.key===e)||V[2]}function U(e,t){let[n,r,i]=e.split(`-`).map(Number),a=new Date(n,r-1,i+t,12,0,0);return c(a.getFullYear(),a.getMonth(),a.getDate())}function W(e,t){return Math.round((new Date(t+`T12:00:00`)-new Date(e+`T12:00:00`))/864e5)+1}function Ce(e){let t=(e.notes||``).match(/^(?:\[color:(#[0-9a-f]{6})\]\s*)?(?:\[type:(session|event)\]\s*)?(?:\[style:(outline|fill|both|bar)\]\s*)?(.*)$/is),n=e.kind===`holiday`?`holiday`:t[2]?.toLowerCase()||(/^sessione/i.test(e.title||``)?`session`:`event`);return{...e,type:n,color:t[1]?.toLowerCase()||H(n).color,style:t[3]?.toLowerCase()||H(n).style,noteText:t[4].trim()}}function we({type:e,color:t,style:n,noteText:r}){return[`[color:${t}]`,e===`holiday`?``:`[type:${e}]`,`[style:${n}]`,r].filter(Boolean).join(` `)}function Te(e,t){return e.type===t.type&&e.color===t.color&&e.style===t.style&&e.title.trim().toLowerCase()===t.title.trim().toLowerCase()}function G(e,t){let n=H(e),r=t.filter(e=>e.type===n.key&&e.title.toLowerCase()===n.label.toLowerCase()).sort((e,t)=>t.created_at.localeCompare(e.created_at))[0];return{color:(r||n).color,style:(r||n).style}}function Ee(e,t){return t.filter(t=>t.id!==e.id&&t.type===e.type&&t.title.toLowerCase()===e.title.toLowerCase())}async function De(e){let t=(await P()).map(Ce),{start:n,end:r,noteText:i}=e,a=[],o=()=>t.find(t=>t.id!==e.id&&!a.includes(t)&&Te(e,t)&&n<=U(t.end_date,1)&&r>=U(t.start_date,-1));for(let e=o();e;e=o())a.push(e),e.start_date<n&&(n=e.start_date),e.end_date>r&&(r=e.end_date),i||=e.noteText;let s={title:e.title,kind:e.type===`holiday`?`holiday`:`event`,start_date:n,end_date:r,notes:we({...e,noteText:i})},c=e.id||a.shift()?.id;c?await O(c,s):await w(s);for(let e of a)await D(e.id)}function Oe(e,t,n){let r=[e];if(!n||W(e,t)>6)return r;for(let t=U(e,7);t<=n&&r.length<Se;t=U(t,7))r.push(t);return r}async function ke(e,t=[]){let n=W(e.start,e.end)-1,r={...e,title:e.title.trim()||H(e.type).label,noteText:e.noteText.trim()};for(let e of t)await O(e.id,{notes:we({...e,color:r.color,style:r.style})});let i=e.id?[e.start]:Oe(e.start,e.end,e.repeatUntil);for(let e of i)await De({...r,start:e,end:U(e,n)})}function Ae({title:e,kind:t,start_date:n,end_date:r,subject_id:i,notes:a}){return{title:e,kind:t,start_date:n,end_date:r,subject_id:i,notes:a}}async function K(e){return await D(e.id),()=>w(Ae(e))}async function je(e,t){let{id:n,start_date:r,end_date:i}=e;if(r===i)return K(e);let a=()=>O(n,{start_date:r,end_date:i});if(t===r)return await O(n,{start_date:U(t,1)}),a;if(t===i)return await O(n,{end_date:U(t,-1)}),a;let o=await w({...Ae(e),start_date:U(t,1)});return await O(n,{end_date:U(t,-1)}),async()=>{await a(),await D(o.id)}}var Me=`draft`,Ne=3,Pe=3,Fe=10,Ie=e=>e.style===`outline`||e.style===`both`,Le=e=>e.style===`fill`||e.style===`both`,q={session:{label:`Sessioni di studio`,color:`#4f8cff`},review:{label:`Ripassi`,color:`#e0a0dc`},task:{label:`Scadenze`,color:`#ffa545`},lesson:{label:`Orario`,color:`#7fd6a0`},note:{label:`Annotazioni`,color:`#ffd23f`}};function J(e){let[,t,n]=e.split(`-`).map(Number);return`${n} ${f[t-1].slice(0,3).toLowerCase()}`}function Re(e,t){let n=W(e,t);return n===1?J(e):`${J(e)} → ${J(t)} · ${n} giorni`}function ze(e,t){return e<=t?{start:e,end:t}:{start:t,end:e}}function Be(e){let t=[...e].sort((e,t)=>W(t.start_date,t.end_date)-W(e.start_date,e.end_date)),n=new Map;for(let e of t){let t=[...n].filter(([t])=>t.start_date<=e.end_date&&t.end_date>=e.start_date).map(([,e])=>e),r=0;for(;t.includes(r);)r++;n.set(e,r)}return n}function Ve(e,t){let n=[],r=new Map;e.forEach((e,i)=>{for(let a of e?.periods||[]){let o=e?.iso===a.start_date||e?.iso===t;if(a.style!==`bar`&&!r.has(a.id)&&!o)continue;if(r.has(a.id)){r.get(a.id).to=i;continue}let s={id:a.id,title:a.title,color:a.color,name:a.style!==`bar`,from:i,to:i,start:a.start_date,end:a.end_date};r.set(a.id,s),n.push(s)}}),n.sort((e,t)=>t.to-t.from-(e.to-e.from)||e.from-t.from),e.forEach((e,t)=>{for(let r of e?.meta.exams||[])n.push({exam:!0,title:r.examTitle,color:`#ff5a5f`,from:t,to:t,start:e.iso,end:e.iso})});let i=[];for(let e of n){let t=i.findIndex(t=>t.every(t=>e.to<t.from||e.from>t.to));t<0&&(t=i.push([])-1),i[t].push(e),e.lane=t}return{bars:n,lanes:i.length}}function He(e,{initialDate:t,getDayMeta:n,getPeriods:r,onSelect:i,onChange:o}){let s=new Date,l=c(s.getFullYear(),s.getMonth(),s.getDate()),u=t||l,[d,m]=u.split(`-`).map(Number);m--;let h=null,g=null,_=null,v=null,y=!1;e.innerHTML=`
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
  `;let b=e.querySelector(`.cal-weeks`),ee=e.querySelector(`.cal-outlines`),x=e.querySelector(`.cal-editor`),S=e.querySelector(`.cal-day-periods`);function C(e){let t=[];return e.plannedSessions.length&&t.push(q.session),e.reviews.length&&t.push(q.review),e.tasks.length&&t.push(q.task),e.lessons.length&&t.push(q.lesson),e.annotations.length&&t.push(q.note),t.map(e=>`<i style="background:${e.color}" title="${p(e.label)}"></i>`).join(``)}function w(e){if(!e)return`<div class="cal-cell empty"></div>`;let t=[`cal-cell`];e.iso===l&&t.push(`today`),e.iso===u&&t.push(`selected`);let n=e.periods.filter(Le).sort((e,t)=>W(e.start_date,e.end_date)-W(t.start_date,t.end_date))[0];return n&&t.push(`filled`),`
      <button type="button" class="${t.join(` `)}" data-date="${e.iso}"${n?` style="--c:${p(n.color)}"`:``}>
        <span class="cal-num">${Number(e.iso.slice(8))}</span>
        <span class="cal-dots">${C(e.meta)}</span>
      </button>`}function T(e,t){let n=[`cal-bar`];e.start===t[e.from].iso&&n.push(`starts`),e.end===t[e.to].iso&&n.push(`ends`),e.exam&&n.push(`exam`),e.name&&n.push(`name`);let r=`--c:${p(e.color)}; grid-column:${e.from+1} / ${e.to+2}; grid-row:${e.lane+1}`;return e.exam?`<span class="${n.join(` `)}" style="${r}">${p(e.title)}</span>`:`<button type="button" class="${n.join(` `)}" style="${r}" data-bar="${p(e.id)}" title="${p(e.title)} (${p(Re(e.start,e.end))})">${p(e.title)}</button>`}function E(){let e=r();if(!h)return e;let t={...h,id:Me,title:h.title.trim()||H(h.type).label,start_date:h.start,end_date:h.end};return[...e.filter(e=>e.id!==h.id),t]}function D(){e.querySelector(`.cal-title`).textContent=`${f[m]} ${d}`,e.querySelector(`[data-today]`).hidden=d===s.getFullYear()&&m===s.getMonth();let t=E(),r=c(d,m,1),i=a(d,m).map(e=>{if(e===null)return null;let r=c(d,m,e);return{iso:r,meta:n(r),periods:t.filter(e=>e.start_date<=r&&e.end_date>=r)}}),o=``;for(let e=0;e<i.length;e+=7){let t=i.slice(e,e+7),{bars:n,lanes:a}=Ve(t,r);o+=`
        <div class="cal-week" style="--lanes:${Math.max(a,2)}">
          ${t.map(w).join(``)}
          <div class="cal-bars">${n.map(e=>T(e,t)).join(``)}</div>
        </div>`}b.innerHTML=o,j(),A(),O()}function O(){let e=h?[]:r().filter(e=>e.start_date<=u&&e.end_date>=u);S.innerHTML=`
      ${e.map(e=>`
        <div class="cal-day-period" style="--c:${p(e.color)}">
          <span><strong>${p(e.title)}</strong> ${p(Re(e.start_date,e.end_date))}</span>
          ${e.start_date===e.end_date?``:`<button type="button" class="ghost" data-remove-day="${p(e.id)}">Togli solo il ${p(J(u))}</button>`}
          <button type="button" class="ghost" data-remove="${p(e.id)}">Togli${e.start_date===e.end_date?``:` tutto`}</button>
          <button type="button" class="ghost" data-edit="${p(e.id)}">Modifica</button>
        </div>`).join(``)}
      ${v?`<div class="cal-undo" role="status">${p(v.text)} <button type="button" class="ghost" data-undo>Annulla</button></div>`:``}
    `}async function k(e,t){S.querySelectorAll(`button`).forEach(e=>e.disabled=!0),v=null;try{v={text:e,run:await o(t)}}catch(e){z(`Errore: `+e.message)}O()}function A(){let e=b.getBoundingClientRect();if(!e.width)return;let t=[...b.querySelectorAll(`.cal-week`)].map(e=>[...e.querySelectorAll(`[data-date]`)].map(e=>({iso:e.dataset.date,rect:e.getBoundingClientRect()}))),n=t[0][0].iso,r=t.at(-1).at(-1).iso,i=E().filter(e=>Ie(e)&&e.start_date<=r&&e.end_date>=n),a=``;for(let[n,r]of Be(i)){let i=Ne-r*Pe;for(let r of t){let t=r.filter(e=>e.iso>=n.start_date&&e.iso<=n.end_date);if(!t.length)continue;let[o,s]=[t[0].rect,t.at(-1).rect],c=Math.round(o.left-e.left)-i,l=Math.round(o.top-e.top)-i,u=Math.round(s.right-e.left)+i-c,d=Math.round(o.bottom-e.top)+i-l;a+=`<rect x="${c}" y="${l}" width="${u}" height="${d}" rx="${Fe+i}" stroke="${p(n.color)}"${n.id===Me?` class="draft"`:``} />`}}ee.innerHTML=a}function j(){let e=_?.moved?ze(_.from,_.to):h;b.style.setProperty(`--range`,h?.color||V[0].color),b.classList.toggle(`picking`,!!h),b.querySelectorAll(`[data-date]`).forEach(t=>{let n=t.dataset.date;t.classList.toggle(`in-range`,!!(e&&n>=e.start&&n<=e.end))})}function M(e,t){Object.assign(h,ze(e,t));let n=x.querySelector(`form`);n.elements.start.value=h.start,n.elements.end.value=h.end,I(),D()}function N(e){v=null,h={id:null,type:`holiday`,title:``,noteText:``,repeatUntil:``,applyAll:!1,...G(`holiday`,r()),...e},g=null,te(),D()}function P(){h=null,g=null,x.innerHTML=``,D()}function F(e){let t=r().find(t=>t.id===e);t&&N({id:t.id,type:t.type,title:t.title,color:t.color,style:t.style,noteText:t.noteText,start:t.start_date,end:t.end_date})}function te(){let e=r().find(e=>e.id===h.id),t=e?Ee(e,r()).length:0,n=h.id?[]:r().filter(e=>e.end_date>=l);x.innerHTML=`
      <form class="cal-form">
        <div class="cal-form-row">
          <div class="cal-types" role="group" aria-label="Tipo">
            ${V.map(e=>`<button type="button" class="cal-type" data-type="${e.key}" style="--c:${e.color}">${e.label}</button>`).join(``)}
          </div>
          <input type="text" name="title" value="${p(h.title)}" aria-label="Nome" maxlength="80" />
          <button type="button" class="ghost cal-close" data-close aria-label="Chiudi">✕</button>
        </div>
        <div class="cal-form-row">
          <label>Dal <input type="date" name="start" value="${h.start}" required /></label>
          <label>al <input type="date" name="end" value="${h.end}" required /></label>
          ${h.id?``:`<label class="cal-repeat">Ripeti ogni settimana fino al <input type="date" name="repeatUntil" /></label>`}
        </div>
        <div class="cal-form-row">
          <div class="cal-types" role="group" aria-label="Evidenziazione">
            ${be.map(e=>`<button type="button" class="cal-type" data-style="${e.key}"><i class="cal-sample ${e.key}"></i>${e.label}</button>`).join(``)}
          </div>
          <div class="cal-colors" role="group" aria-label="Colore">
            ${xe.map(e=>`<button type="button" data-color="${e}" style="--c:${e}" aria-label="Colore ${e}"></button>`).join(``)}
            <input type="color" name="color" aria-label="Altro colore" title="Altro colore" />
          </div>
          ${t?`<label><input type="checkbox" name="applyAll" /> Stesso aspetto per tutti i «${p(e.title)}» (${t+1})</label>`:``}
        </div>
        <div class="cal-form-row">
          <input type="text" name="noteText" value="${p(h.noteText)}" placeholder="Note (facoltative)" aria-label="Note" />
          ${h.id?`<button type="button" class="ghost cal-delete" data-delete>Elimina</button>`:``}
          <button type="submit" class="cal-save"></button>
        </div>
        <p class="cal-form-msg" role="status"></p>
        ${n.length?`<details class="cal-marked">
                <summary>Già segnati da oggi in poi (${n.length})</summary>
                <div>${n.map(e=>`<button type="button" class="cal-marked-item" data-edit="${p(e.id)}" style="--c:${p(e.color)}"><strong>${p(e.title)}</strong> ${p(Re(e.start_date,e.end_date))}</button>`).join(``)}</div>
              </details>`:``}
      </form>
    `,I()}function I(){let e=x.querySelector(`form`),t=H(h.type);e.elements.title.placeholder=`Nome (${t.label})`,e.querySelectorAll(`[data-type]`).forEach(e=>e.setAttribute(`aria-pressed`,e.dataset.type===h.type)),e.style.setProperty(`--c`,h.color),e.elements.color.value=h.color,e.querySelectorAll(`[data-style]`).forEach(e=>e.setAttribute(`aria-pressed`,e.dataset.style===h.style)),e.querySelectorAll(`[data-color]`).forEach(e=>e.setAttribute(`aria-pressed`,e.dataset.color===h.color));let n=W(h.start,h.end),r=e.querySelector(`.cal-save`);if(h.id)r.textContent=`Salva`;else{e.querySelector(`.cal-repeat`).hidden=n>6;let t=Oe(h.start,h.end,h.repeatUntil).length;r.textContent=t>1?`Segna ${t} settimane`:n===1?`Segna 1 giorno`:`Segna ${n} giorni`}let i=e.querySelector(`.cal-form-msg`);i.classList.remove(`error`),i.textContent=g?`Dal ${J(g)}: ora clicca l'ultimo giorno.`:`${t.hint} Per scegliere le date trascina sui giorni, oppure clicca il primo e l'ultimo.`}async function ne(e){let t=x.querySelector(`form`),n=t.querySelectorAll(`button`);n.forEach(e=>e.disabled=!0);try{await e(),P()}catch(e){n.forEach(e=>e.disabled=!1);let r=t.querySelector(`.cal-form-msg`);r.classList.add(`error`),r.textContent=`Errore: `+e.message}}function re(e){return document.elementsFromPoint(e.clientX,e.clientY).find(e=>e.matches(`.cal-cell[data-date]`)&&b.contains(e))?.dataset.date||null}return b.addEventListener(`pointerdown`,e=>{if(y=!1,e.button!==0||e.pointerType!==`mouse`)return;let t=re(e);if(!t)return;_={from:t,to:t,moved:!1};let n=e=>{let t=re(e);t&&t!==_.to&&(_.to=t,_.moved=!0,j())},r=e=>{window.removeEventListener(`pointermove`,n),window.removeEventListener(`pointerup`,r),window.removeEventListener(`pointercancel`,r);let{to:i,moved:a}=_;_=null,a&&(y=!0,e.type===`pointercancel`||t===i&&!h?j():h?(g=null,M(t,i)):N(ze(t,i)))};window.addEventListener(`pointermove`,n),window.addEventListener(`pointerup`,r),window.addEventListener(`pointercancel`,r)}),b.addEventListener(`click`,e=>{let t=y&&e.detail>0;if(y=!1,t)return;let n=e.target.closest(`[data-bar]`);if(n){F(n.dataset.bar);return}let r=e.target.closest(`[data-date]`)?.dataset.date;if(r){if(h){let e=g;g=e?null:r,M(e||r,r)}else u=r,v=null,D(),i(u)}}),S.addEventListener(`click`,async e=>{let t=e.target.closest(`button`);if(!t)return;if(`undo`in t.dataset){let{run:e}=v;v=null,t.disabled=!0;try{await o(e)}catch(e){z(`Errore: `+e.message)}O();return}let{remove:n,removeDay:i,edit:a}=t.dataset;if(a){F(a);return}let s=r().find(e=>e.id===(n||i));if(!s)return;let c=u;n?k(`«${s.title}» rimosso dal calendario.`,()=>K(s)):k(`${J(c)} tolto da «${s.title}».`,()=>je(s,c))}),e.querySelector(`.cal-head`).addEventListener(`click`,e=>{if(e.target.closest(`[data-new-period]`)){h?P():N({start:u,end:u});return}if(e.target.closest(`[data-today]`)){d=s.getFullYear(),m=s.getMonth(),u=l,D(),i(u);return}let t=e.target.closest(`[data-nav]`);if(!t)return;let n=new Date(d,m+Number(t.dataset.nav),1);d=n.getFullYear(),m=n.getMonth(),D()}),x.addEventListener(`click`,e=>{let t=e.target.closest(`button`);if(t&&h){if(`close`in t.dataset)P();else if(t.dataset.edit){let e=r().find(e=>e.id===t.dataset.edit);if(!e)return;d=Number(e.start_date.slice(0,4)),m=Number(e.start_date.slice(5,7))-1,F(e.id)}else if(t.dataset.type){let e=H(t.dataset.type),n=G(h.type,r());h.color===n.color&&h.style===n.style&&Object.assign(h,G(e.key,r())),h.type=e.key,I(),D()}else if(t.dataset.color)h.color=t.dataset.color,I(),D();else if(t.dataset.style)h.style=t.dataset.style,I(),D();else if(`delete`in t.dataset){let e=r().find(e=>e.id===h.id);if(!e)return;P(),k(`«${e.title}» rimosso dal calendario.`,()=>K(e))}}}),x.addEventListener(`input`,e=>{let{name:t,value:n}=e.target;t===`noteText`&&(h.noteText=n),(t===`title`||t===`color`)&&(h[t]=n,t===`color`&&I(),D())}),x.addEventListener(`change`,e=>{let{name:t,value:n}=e.target;t===`applyAll`?h.applyAll=e.target.checked:t===`repeatUntil`?(h.repeatUntil=n,I()):t===`start`&&n?(g=null,M(n,n>h.end?n:h.end)):t===`end`&&n&&(g=null,M(n<h.start?n:h.start,n))}),x.addEventListener(`submit`,e=>{e.preventDefault();let t={...h},n=r().find(e=>e.id===h.id),i=n&&h.applyAll?Ee(n,r()):[];ne(()=>o(()=>ke(t,i)))}),e.addEventListener(`keydown`,e=>{e.key===`Escape`&&h&&P()}),D(),new ResizeObserver(A).observe(b),{refresh:D}}async function Ue(e,t){let n=u();if(te(t.exams,n).length)try{let[r,i]=await Promise.all([T(),_(n)]);if(!r.length)return;let a=await b([...new Set(r.map(e=>e.subject_id))]),o=await he({today:n,notes:r,exams:t.exams,subjects:new Map(t.subjects.map(e=>[e.id,e])),schedule:t.schedule,items:t.items,programNotes:a,planDay:i});e.isConnected&&We(e,o)}catch(e){console.warn(`Piano di oggi non caricato:`,e.message)}}function We(e,t){let n=t.planDay?.items||[],r=t.rest.days.find(e=>e.items.length);if(e.hidden=!0,!n.length&&!r)return;let i=(t.planDay?.extras||[]).filter(e=>!e.done);e.hidden=!1,e.innerHTML=`
    <div class="home-ov-head">
      <h3>Piano di oggi</h3>
      <div class="bento-daily-meta">
        ${n.length?`<span class="badge">${L(B(n.filter(e=>e.done)))} di ${L(B(n))}</span>`:``}
        <a class="home-ov-link" href="#piano">Apri ›</a>
      </div>
    </div>
    ${n.length?`<ul class="home-plan-list">${n.map(e=>Ge(t,e)).join(``)}</ul>`:`<p class="muted home-ov-empty">${t.schedule.isHoliday(t.today)?`Oggi è vacanza: lo studio passa agli altri giorni.`:`Oggi non c’è niente nel piano.`} ${Ke(t,r)}</p>`}
    ${i.length?`<a class="home-plan-extra" href="#piano">In più per arrivare al 100%: ${L(B(i))}, se ti avanza tempo ›</a>`:``}
  `,e.querySelectorAll(`[data-plan-done]`).forEach(n=>n.addEventListener(`change`,async()=>{e.querySelectorAll(`[data-plan-done]`).forEach(e=>e.disabled=!0);try{await ye(t,n.dataset.planDone,n.checked),_e(t)}catch(e){z(`Errore: `+e.message)}e.isConnected&&We(e,t)}))}function Ge(e,t){let n=e.subjects.get(t.subject_id)||{name:`Materia`,color:`#888`},r=ve(t)?``:` · ${y[t.type]}`,i=ge(e.notes,t),a=`${me(t.start)}–${me(t.end)}`;return`
    <li class="home-plan-item${t.done?` done`:``}" style="--subj:${p(n.color||`#888`)}">
      <label>
        <input type="checkbox" data-plan-done="${t.id}" ${t.done?`checked`:``} />
        <span class="home-plan-time">${a}</span>
        <span class="home-plan-main"><strong>${p(i)}</strong><small class="muted">${p(n.name)}${r}</small></span>
      </label>
    </li>`}function Ke(e,t){let n=t.day===l(e.today,1)?`Domani`:new Date(t.day+`T12:00:00`).toLocaleDateString(`it-IT`,{weekday:`long`,day:`numeric`,month:`long`});return`${n[0].toUpperCase()}${n.slice(1)}: ${L(B(t.items))} di studio, dalle ${me(t.items[0].start)}.`}var qe=[`domenica`,`lunedì`,`martedì`,`mercoledì`,`giovedì`,`venerdì`,`sabato`];function Y(){let e=new Date;return c(e.getFullYear(),e.getMonth(),e.getDate())}function Je(e){let[t,n,r]=e.split(`-`).map(Number);return`${qe[new Date(t,n-1,r,12,0,0).getDay()]} ${r} ${f[n-1].toLowerCase()} ${t}`}function X(e){if(!e)return``;let[t,n,r]=e.slice(0,10).split(`-`).map(Number);return!t||!n||!r?e:`${r} ${f[n-1].slice(0,3).toLowerCase()}`}function Ye(e){return`${String(Math.floor(e/60)).padStart(2,`0`)}:${String(e%60).padStart(2,`0`)}`}function Xe(e){if(!e)return`0 h`;let t=e/60;return t>=10?`${Math.round(t)} h`:`${t.toFixed(1).replace(/\.0$/,``)} h`}async function Ze(e,t){let n=Y();h(s());let[,r,i]=n.split(`-`).map(Number);e.innerHTML=`
    <main class="home">
      <div class="bento-grid">
        <section class="card bento-hero">
          <div class="bento-hero-inner">
            <div class="bento-hero-left">
              <div class="bento-date-badge">${f[r-1].slice(0,3).toUpperCase()} <span>${i}</span></div>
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
  `,e.querySelector(`#user-name`).textContent=t.user.email.split(`@`)[0];let a={session:t,selectedDate:n,selectedSemesterId:`all`,dayNoteSubjectId:``,editingAnn:null,year:null,semesters:[],subjects:[],items:[],exams:[],sessions:[],tasks:[],reviews:[],annotations:[],events:[],schedule:oe({blocks:[],plan:[],days:[]}),dailyActivities:[],dailyLogs:[],dailyLogMap:new Map,calCtrl:null};await Z(e,a)&&await Qe(e,a)}function Qe(e,t){return t.planQueue=(t.planQueue||Promise.resolve()).then(()=>{let n=e.querySelector(`#home-plan`);return n&&Ue(n,t)}),t.planQueue}async function Z(e,t){let r=t.session.user.id,i=0,a=(e,t)=>e.catch(()=>(i++,t)),[s,c,l,u,d,f,p,h,g,_,y,b,C,w,T]=await Promise.all([a(v(r),null),a(o(),null),a(N(),[]),a(M(),[]),a(I(),[]),a(ie(),[]),a(n(),[]),a(ae(),[]),a(ee(),[]),a(P(),[]),a(E(),[]),a(m(),[]),a(re(),[]),a(S(),[]),a(j(),[])]);return e.querySelector(`#calendar`)?(s?.display_name&&(e.querySelector(`#user-name`).textContent=s.display_name),tt(e,t,i),t.year=c,t.semesters=c?await x(c.id).catch(()=>[]):[],t.subjects=l,t.items=u,t.exams=d,t.sessions=f,t.tasks=p,t.reviews=h,t.annotations=g,t.events=_.map(Ce),t.schedule=oe({blocks:y,plan:b,days:C,events:t.events}),t.dailyActivities=w,t.dailyLogs=T,t.dailyLogMap=ne(T),t.selectedSemesterId===`all`&&t.semesters.length===1&&(t.selectedSemesterId=t.semesters[0].id),rt(e,t),it(e,t),at(e,t),ot(e,t),Q(e,t),t.calCtrl?t.calCtrl.refresh():t.calCtrl=He(e.querySelector(`#calendar`),{initialDate:t.selectedDate,getDayMeta:e=>nt(e,t),getPeriods:()=>t.events,onSelect:n=>{t.selectedDate=n,$(e,t)},onChange:async n=>{try{return await n()}finally{await Z(e,t)&&Qe(e,t)}}}),$(e,t),!i):!1}var $e=`sm-last-backup`,et=14;function tt(e,t,n){let r=e.querySelector(`#home-notice`);if(!r)return;if(n){r.hidden=!1,r.innerHTML=`<span>⚠️ Alcuni dati non si sono caricati: controlla la connessione.</span>
      <button type="button" class="ghost" id="home-retry">Riprova</button>`,r.querySelector(`#home-retry`).addEventListener(`click`,()=>Z(e,t));return}let i=localStorage.getItem($e),a=i?Math.floor((Date.now()-new Date(i).getTime())/864e5):null;a!==null&&a<et?(r.hidden=!0,r.innerHTML=``):(r.hidden=!1,r.innerHTML=`<span>💾 ${a===null?`Da questo dispositivo non hai ancora fatto un backup.`:`L’ultimo backup è di ${a} giorni fa.`}</span>
    <a href="#impostazioni" class="home-notice-link">Fai un backup</a>`)}function nt(e,t){let n=t.events.filter(t=>t.start_date<=e&&t.end_date>=e),i=n.filter(e=>e.kind===`holiday`),a=n.filter(e=>e.kind!==`holiday`),o=[];for(let n of t.exams)for(let t of n.exam_appointments||[])t.exam_date===e&&o.push({examId:n.id,examTitle:n.title,color:n.subjects?.color||`#ff5a5f`,label:t.label,time:t.exam_time,location:t.location,outcome:t.outcome});return{periods:n,holidays:i,events:a,exams:o,plannedSessions:t.sessions.filter(t=>t.status===`planned`&&t.planned_date===e),completedSessions:t.sessions.filter(t=>t.status===`completed`&&r(t.ended_at||t.started_at||t.created_at)===e),reviews:t.reviews.filter(t=>t.due_date===e),tasks:t.tasks.filter(t=>t.due_date===e),annotations:t.annotations.filter(t=>t.note_date===e),lessons:t.schedule.blocksOn(e),dailyActivities:t.dailyActivities.filter(n=>d(n,e)||k(t.dailyLogMap,n.id,e))}}function rt(e,t){let n=e.querySelector(`#year`),r=e.querySelector(`#semester-wrap`);n&&r&&(t.year?(n.textContent=`Anno accademico ${t.year.label}`,t.semesters.length>1?(r.innerHTML=`
      <select id="home-sem-select" aria-label="Filtra semestre">
        <option value="all" ${t.selectedSemesterId===`all`?`selected`:``}>Tutti i semestri</option>
        ${t.semesters.map(e=>`<option value="${e.id}" ${e.id===t.selectedSemesterId?`selected`:``}>${p(e.name)}</option>`).join(``)}
      </select>
    `,r.querySelector(`#home-sem-select`).addEventListener(`change`,n=>{t.selectedSemesterId=n.target.value,it(e,t)})):r.innerHTML=t.semesters.length===1?`<span class="muted">${p(t.semesters[0].name)}</span>`:``):(r.innerHTML=``,n.innerHTML=`<button type="button" class="ghost" id="create-year">Crea anno accademico 2026/2027</button>`,n.querySelector(`#create-year`).addEventListener(`click`,async()=>{try{await F(`2026/2027`,!0)}catch(e){n.textContent=`Errore: `+e.message;return}Z(e,t)})))}function it(e,t){let n=e.querySelector(`#home-stats`);if(!n)return;let r=t.selectedSemesterId===`all`?t.subjects:t.subjects.filter(e=>e.semester_id===t.selectedSemesterId),i=new Set(r.map(e=>e.id)),a=t.sessions.filter(e=>e.status===`completed`&&(t.selectedSemesterId===`all`||!e.subject_id||i.has(e.subject_id))),o=a.reduce((e,t)=>e+(t.duration_minutes||0),0),s=r.map(e=>se(ce(t.items.filter(t=>t.subject_id===e.id)))).filter(e=>e!=null),c=s.length?Math.round(s.reduce((e,t)=>e+t,0)/s.length):0,l=t.tasks.filter(e=>t.selectedSemesterId===`all`||!e.subject_id||i.has(e.subject_id)),u=l.filter(e=>e.is_done).length,d=Y(),f=t.reviews.filter(e=>e.status===`pending`&&e.due_date===d&&(t.selectedSemesterId===`all`||!e.program_items?.subject_id||i.has(e.program_items.subject_id))).length;n.innerHTML=`
    <span><strong>${Xe(o)}</strong> studiate</span>
    <span><strong>${c}%</strong> programma</span>
    <span><strong>${u}/${l.length}</strong> cose da fare</span>
    <span><strong>${f}</strong> ${f===1?`argomento`:`argomenti`} da ripassare</span>
    <span><strong>${a.length}</strong> sessioni</span>
  `}function at(e,t){let n=e.querySelector(`#home-daily`);if(!n)return;let r=Y(),i=t.dailyActivities.filter(e=>d(e,r)),a=i.filter(e=>k(t.dailyLogMap,e.id,r)).length,o=i.length?Math.round(a/i.length*100):0;n.innerHTML=`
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
            ${i.map(e=>{let n=k(t.dailyLogMap,e.id,r);return`
                  <li class="bento-daily-item${n?` done`:``}">
                    <label>
                      <input type="checkbox" data-home-daily="${e.id}" ${n?`checked`:``} />
                      <span class="dot" style="background:${p(e.color||`#7fd6a0`)}"></span>
                      <span class="bento-daily-title">${p(e.title)}</span>
                    </label>
                  </li>
                `}).join(``)}
          </ul>`:`<p class="muted home-ov-empty">Nessuna attività programmata per oggi.</p>`}
  `,n.querySelectorAll(`[data-home-daily]`).forEach(n=>n.addEventListener(`change`,async()=>{try{await A(n.dataset.homeDaily,r,n.checked),await Z(e,t)}catch(e){z(`Errore: `+e.message)}}))}function ot(e,t){let n=e.querySelector(`#home-upcoming`);if(!n)return;let r=Y(),i=new Date(r+`T12:00:00`),a=[];for(let e of t.exams)if(e.status!==`passed`){for(let t of e.exam_appointments||[])if(t.outcome===`scheduled`&&t.exam_date>=r){let n=Math.round((new Date(t.exam_date+`T12:00:00`)-i)/864e5);a.push({title:e.title,label:t.label,date:t.exam_date,days:n,color:e.subjects?.color||`#ff5a5f`})}}a.sort((e,t)=>e.date.localeCompare(t.date));let o=t.sessions.filter(e=>e.status===`planned`&&(!e.planned_date||e.planned_date>=r)).sort((e,t)=>(e.planned_date||`9`).localeCompare(t.planned_date||`9`)).slice(0,3),s=t.tasks.filter(e=>!e.is_done).sort((e,t)=>(e.due_date||`9`).localeCompare(t.due_date||`9`)).slice(0,3);n.innerHTML=`
    <div class="home-ov-grid">
      <div class="home-ov-col">
        <div class="home-ov-head">
          <h3>Prossimi esami</h3>
          <a href="#esami" class="home-ov-link">Apri ›</a>
        </div>
        ${a.length?`<div class="home-ov-list">
                ${a.slice(0,3).map(e=>`
                  <div class="home-ov-item">
                    <span class="dot" style="background:${p(e.color)}"></span>
                    <div class="home-ov-main">
                      <strong>${p(e.title)}</strong>
                      <small class="muted">${p(e.label)} · ${X(e.date)}</small>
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
                    <span class="dot" style="background:${p(e.subjects?.color||`#4f8cff`)}"></span>
                    <div class="home-ov-main">
                      <strong>${p(e.subjects?.name||`Sessione`)}</strong>
                      ${e.notes?`<small class="muted">${p(e.notes)}</small>`:``}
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
                    <span class="dot" style="background:${p(e.subjects?.color||`#ffa545`)}"></span>
                    <div class="home-ov-main">
                      <strong>${p(e.title)}</strong>
                      ${e.subjects?`<small class="muted">${p(e.subjects.name)}</small>`:``}
                    </div>
                    ${e.due_date?`<span class="badge home-ov-badge${e.due_date<r?` badge-late`:``}">${e.due_date<r?`Scaduta · `:``}${X(e.due_date)}</span>`:``}
                  </div>`).join(``)}
              </div>`:`<p class="muted home-ov-empty">Nessuna attività aperta.</p>`}
      </div>
    </div>
  `}function Q(e,n){let r=e.querySelector(`#home-annotations`);if(!r)return;let i=n.annotations.filter(e=>e.kind===`deepen`&&!e.is_resolved),a=n.annotations.filter(e=>!(e.kind===`deepen`&&!e.is_resolved)).slice(0,5);r.innerHTML=`
    <div class="home-ov-head home-ann-head">
      <h3>Annotazioni e approfondimenti</h3>
      <a href="#annotazioni" class="home-ov-link">Tutte (${n.annotations.length}) ›</a>
    </div>

    <div class="home-ann-cols">
      <div class="home-ann-col">
        <h4>Da approfondire (${i.length})</h4>
        ${i.length?`<div class="home-ann-list">
                ${i.slice(0,5).map(e=>`
                  <div class="home-ann-item" style="--c:${p(e.subjects?.color||`#ffd23f`)}">
                    <div class="home-ann-meta">
                      <span class="dot" style="background:${p(e.subjects?.color||`#ffd23f`)}"></span>
                      <strong>${p(e.subjects?.name||`Generale`)}</strong>
                      ${e.program_items?.title?`<span class="badge">${p(e.program_items.title)}</span>`:``}
                      <span class="muted">${X(e.note_date)}</span>
                      <span class="set-spacer"></span>
                      <button type="button" class="ghost day-mini-btn" data-home-resolve="${e.id}">Risolvi</button>
                      <button type="button" class="ghost day-mini-btn" data-home-edit-ann="${e.id}" aria-label="Modifica">✎</button>
                    </div>
                    ${n.editingAnn?.location===`home`&&n.editingAnn?.id===e.id?R(n.editingAnn,n.subjects,n.items,`home-ann-edit-form`):`<p class="home-ann-text">${p(le(e.content))}</p>`}
                  </div>`).join(``)}
              </div>`:`<p class="muted home-ov-empty">Nessun punto aperto da approfondire.</p>`}
      </div>

      <div class="home-ann-col">
        <h4>Ultime annotazioni</h4>
        ${a.length?`<div class="home-ann-list">
                ${a.map(e=>`
                  <div class="home-ann-item${e.is_resolved?` resolved`:``}" style="--c:${p(e.subjects?.color||`#4f8cff`)}">
                    <div class="home-ann-meta">
                      <span class="dot" style="background:${p(e.subjects?.color||`#4f8cff`)}"></span>
                      <strong>${p(e.subjects?.name||`Generale`)}</strong>
                      <span class="badge">${p(fe[e.kind]||`Nota`)}</span>
                      ${e.program_items?.title?`<span class="badge">${p(e.program_items.title)}</span>`:``}
                      <span class="muted">${X(e.note_date)}</span>
                      <span class="set-spacer"></span>
                      <button type="button" class="ghost day-mini-btn" data-home-edit-ann="${e.id}" aria-label="Modifica">✎</button>
                    </div>
                    ${n.editingAnn?.location===`home`&&n.editingAnn?.id===e.id?R(n.editingAnn,n.subjects,n.items,`home-ann-edit-form`):`<p class="home-ann-text">${p(le(e.content))}</p>`}
                  </div>`).join(``)}
              </div>`:`<p class="muted home-ov-empty">Ancora nessuna annotazione salvata.</p>`}
      </div>
    </div>
  `,r.querySelectorAll(`.home-ann-text`).forEach(e=>{if(e.scrollHeight<=e.clientHeight+1)return;let t=document.createElement(`button`);t.type=`button`,t.className=`home-ann-more`,t.textContent=`Mostra tutto`,t.addEventListener(`click`,()=>{t.textContent=e.classList.toggle(`expanded`)?`Mostra meno`:`Mostra tutto`}),e.after(t)}),r.querySelectorAll(`[data-home-resolve]`).forEach(r=>r.addEventListener(`click`,async()=>{try{await t(r.dataset.homeResolve,{is_resolved:!0}),await Z(e,n)}catch(e){z(`Errore: `+e.message)}})),r.querySelectorAll(`[data-home-edit-ann]`).forEach(t=>t.addEventListener(`click`,()=>{let i=n.annotations.find(e=>e.id===t.dataset.homeEditAnn);i&&(n.editingAnn=n.editingAnn?.location===`home`&&n.editingAnn?.id===i.id?null:ue(i,{location:`home`}),Q(e,n),r.querySelector(`#home-ann-edit-form textarea`)?.focus())})),n.editingAnn?.location===`home`&&de(r.querySelector(`#home-ann-edit-form`),n.editingAnn,{onSubjectChange:()=>Q(e,n),onCancel:()=>{n.editingAnn=null,Q(e,n)},onSave:async(r,i)=>{try{await t(r,i),n.editingAnn=null,await Z(e,n)}catch(e){z(`Errore: `+e.message)}}})}function $(n,r){let a=n.querySelector(`#day-detail`);if(!a)return;let o=r.selectedDate,s=Y(),c=nt(o,r),l=c.annotations,u=[...o===s?r.tasks.filter(e=>!e.is_done&&e.due_date&&e.due_date<s).sort((e,t)=>e.due_date.localeCompare(t.due_date)):[],...c.tasks],d=![c.exams,c.periods,c.lessons,c.plannedSessions,u,c.reviews,c.completedSessions,o===s?[]:c.dailyActivities].some(e=>e.length),f=r.dayNoteSubjectId?r.items.filter(e=>e.subject_id===r.dayNoteSubjectId):[];a.innerHTML=`
    <div class="day-head">
      <div class="day-head-info">
        <h3>${o===s?`Oggi · `:``}${p(Je(o))}</h3>
        ${c.periods.length?`<div class="day-period-badges">
                ${c.periods.map(e=>`<span class="badge" style="border-color:${p(e.color)}; color:${p(e.color)}">${p(e.title)}</span>`).join(``)}
              </div>`:``}
      </div>
    </div>

    <div class="day-sections">
      ${d?`<p class="muted day-empty">Niente in programma per questa giornata.</p>`:``}
      ${c.exams.length||c.periods.length?`<div class="day-block">
        <h4>Impegni ed esami</h4>
        <ul class="day-list">
                ${c.exams.map(e=>`
                  <li class="day-exam-item" style="--c:${p(e.color)}">
                    <strong>Esame: ${p(e.examTitle)}</strong> (${p(e.label)}${e.time?` · ${e.time.slice(0,5)}`:``}${e.location?` · ${p(e.location)}`:``})
                    <a href="#esami">Apri</a>
                  </li>
                `).join(``)}
                ${c.periods.map(e=>`
                  <li>
                    <span class="dot day-inline-dot" style="background:${p(e.color)}"></span>
                    <strong>${p(e.title)}</strong>
                    <span class="muted">(${X(e.start_date)}${e.end_date===e.start_date?``:` → ${X(e.end_date)}`})</span>
                    ${e.noteText?`<span class="muted">· ${p(e.noteText)}</span>`:``}
                  </li>
                `).join(``)}
              </ul>
      </div>`:``}
      ${c.lessons.length?`<div class="day-block">
        <h4>Orario</h4>
        <div class="day-timetable">
          ${c.lessons.map(e=>`
            <span class="day-tt-pill" style="border-left:4px solid ${p(e.color)}">
              <strong>${Ye(e.start_minutes)}–${Ye(e.end_minutes)}</strong> ${p(e.title)}
            </span>
          `).join(``)}
        </div>
      </div>`:``}
      ${c.plannedSessions.length?`<div class="day-block">
        <h4>Sessioni programmate</h4>
        <ul class="day-list">
                ${c.plannedSessions.map(e=>`
                  <li>
                    <strong>${p(e.subjects?.name||`Sessione di studio`)}</strong>
                    ${e.planned_start?`· ${e.planned_start.slice(0,5)}`:``}
                    ${e.notes?`<span class="muted">· ${p(e.notes)}</span>`:``}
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
                      <span>${p(e.title)}</span>
                      ${e.subjects?`<small class="muted">(${p(e.subjects.name)})</small>`:``}
                      ${!e.is_done&&e.due_date<s?`<small class="badge badge-late">Scaduta · ${X(e.due_date)}</small>`:``}
                    </label>
                  </li>
                `).join(``)}
              </ul>
      </div>`:``}
      ${c.reviews.length?`<div class="day-block">
        <h4>Ripassi previsti</h4>
        <ul class="day-list">
                ${c.reviews.map(e=>`
                      <li>
                        <strong>${p(e.program_items?.title||`Argomento`)}</strong>
                        ${e.program_items?.subjects?`<span class="muted">· ${p(e.program_items.subjects.name)}</span>`:``}
                        <span class="badge">${e.status===`completed`?`Svolto`:`Previsto`}</span>
                        <a href="#ripassi">Apri</a>
                      </li>
                    `).join(``)}
              </ul>
      </div>`:``}
      ${c.completedSessions.length?`<div class="day-block">
        <h4>Sessioni effettivamente svolte</h4>
        <ul class="day-list">
                ${c.completedSessions.map(e=>`
                  <li>
                    <strong>${p(e.subjects?.name||`Sessione libera`)}</strong> · ${e.duration_minutes} min
                    ${e.comprehension_rating?`· ${e.comprehension_rating}/5`:``}
                    ${e.notes?`<div class="muted">${p(e.notes)}</div>`:``}
                  </li>
                `).join(``)}
              </ul>
      </div>`:``}
      ${o!==s&&c.dailyActivities.length?`<div class="day-block">
        <div class="day-ann-head">
          <h4>Attività giornaliere (${c.dailyActivities.filter(e=>k(r.dailyLogMap,e.id,o)).length}/${c.dailyActivities.length})</h4>
          <a href="#attivita-giornaliere" class="home-ov-link">Gestisci ›</a>
        </div>
        <ul class="day-list">
                ${c.dailyActivities.map(e=>{let t=k(r.dailyLogMap,e.id,o);return`
                      <li class="day-check-item${t?` done`:``}">
                        <label>
                          <input type="checkbox" data-day-daily-act="${e.id}" ${t?`checked`:``} />
                          <span class="dot" style="background:${p(e.color||`#7fd6a0`)}"></span>
                          <span>${p(e.title)}</span>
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
                  <div class="day-ann-item${e.is_resolved?` resolved`:``}" style="--c:${p(e.subjects?.color||`#4f8cff`)}">
                    <div class="day-ann-meta">
                      <span class="dot" style="background:${p(e.subjects?.color||`#4f8cff`)}"></span>
                      <strong>${p(e.subjects?.name||`Generale`)}</strong>
                      <span class="badge">${p(fe[e.kind]||`Nota`)}</span>
                      ${e.program_items?.title?`<span class="badge">${p(e.program_items.title)}</span>`:``}
                      <span class="set-spacer"></span>
                      ${e.kind===`deepen`?`<button type="button" class="ghost day-mini-btn" data-day-resolve="${e.id}" data-resolved="${e.is_resolved?`1`:`0`}">${e.is_resolved?`Risolto ✓`:`Risolvi`}</button>`:``}
                      <button type="button" class="ghost day-mini-btn" data-day-edit-ann="${e.id}" aria-label="Modifica">✎</button>
                      <button type="button" class="ghost day-mini-btn" data-day-del-ann="${e.id}" aria-label="Elimina">✕</button>
                    </div>
                    ${r.editingAnn?.location===`day`&&r.editingAnn?.id===e.id?R(r.editingAnn,r.subjects,r.items,`day-ann-edit-form`):`<p class="day-ann-text">${p(le(e.content))}</p>`}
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
              ${r.subjects.map(e=>`<option value="${e.id}" ${e.id===r.dayNoteSubjectId?`selected`:``}>${p(e.name)}</option>`).join(``)}
            </select>
            <select name="program_item_id" aria-label="Argomento">
              <option value="">Argomento (facoltativo)</option>
              ${f.map(e=>`<option value="${e.id}">${p(e.title)}</option>`).join(``)}
            </select>
          </div>
          <textarea name="content" rows="2" aria-label="Testo dell'annotazione" placeholder="Scrivi un'annotazione della lezione, un dubbio da approfondire o una nota..." required></textarea>
          <div class="row">
            <button type="submit">Salva annotazione</button>
          </div>
        </form>
      </div>
    </div>
  `,a.querySelectorAll(`[data-day-daily-act]`).forEach(e=>e.addEventListener(`change`,async()=>{try{await A(e.dataset.dayDailyAct,o,e.checked),await Z(n,r)}catch(e){z(`Errore: `+e.message)}})),a.querySelectorAll(`[data-day-task]`).forEach(e=>e.addEventListener(`change`,async()=>{let t=e.dataset.dayTask,a=e.checked,o=r.tasks.find(e=>e.id===t);try{await g(t,{is_done:a});for(let e of o?.task_subitems||[])e.is_done!==a&&await i(e.id,{is_done:a});await Z(n,r)}catch(e){z(`Errore: `+e.message)}})),a.querySelectorAll(`[data-day-resolve]`).forEach(e=>e.addEventListener(`click`,async()=>{try{await t(e.dataset.dayResolve,{is_resolved:e.dataset.resolved!==`1`}),await Z(n,r)}catch(e){z(`Errore: `+e.message)}})),a.querySelectorAll(`[data-day-edit-ann]`).forEach(e=>e.addEventListener(`click`,()=>{let t=r.annotations.find(t=>t.id===e.dataset.dayEditAnn);t&&(r.editingAnn=r.editingAnn?.location===`day`&&r.editingAnn?.id===t.id?null:ue(t,{location:`day`}),$(n,r),a.querySelector(`#day-ann-edit-form textarea`)?.focus())})),r.editingAnn?.location===`day`&&de(a.querySelector(`#day-ann-edit-form`),r.editingAnn,{onSubjectChange:()=>$(n,r),onCancel:()=>{r.editingAnn=null,$(n,r)},onSave:async(e,i)=>{try{await t(e,i),r.editingAnn=null,await Z(n,r)}catch(e){z(`Errore: `+e.message)}}}),a.querySelectorAll(`[data-day-del-ann]`).forEach(t=>t.addEventListener(`click`,async()=>{if(await pe(`Eliminare questa annotazione?`))try{await e(t.dataset.dayDelAnn),r.editingAnn?.id===t.dataset.dayDelAnn&&(r.editingAnn=null),await Z(n,r)}catch(e){z(`Errore: `+e.message)}})),a.querySelector(`#day-note-subj`).addEventListener(`change`,e=>{r.dayNoteSubjectId=e.target.value;let t=a.querySelector(`#day-note-form`),i=t.elements.kind.value,o=t.elements.content.value;$(n,r);let s=a.querySelector(`#day-note-form`);s&&(s.elements.kind.value=i,s.elements.content.value=o)}),a.querySelector(`#day-note-form`).addEventListener(`submit`,async e=>{e.preventDefault();let t=e.target;try{await C({note_date:o,kind:t.kind.value,subject_id:t.subject_id.value||null,program_item_id:t.program_item_id.value||null,content:t.content.value.trim()}),await Z(n,r)}catch(e){z(`Errore: `+e.message)}})}export{Ze as renderHome};