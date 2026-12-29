import{$t as e,Dt as t,Et as n,Ft as r,Kn as i,On as a,Qn as o,Qt as s,X as c,bn as l,dn as u,en as d,fn as f,gn as p,gt as ee,it as te,jn as ne,kn as m,nt as re,on as h,pn as g,qn as ie,rt as ae,st as oe,ut as _,vn as se,vt as ce,xn as v}from"./index-BTOgwDG8.js";import{t as le}from"./confirm-DxPpLno5.js";import{n as ue}from"./scene-CnOH7x2a.js";import{C as de,S as fe,T as pe,c as me,d as y,f as he,i as ge,n as _e,o as ve,s as ye,v as be,w as xe,x as Se,y as Ce}from"./state-BNSRGu2h.js";import{n as we}from"./obsidian-CnmXyIRf.js";import{C as b,L as Te,N as x,a as S,b as C,i as w,n as T,r as E,t as D,v as O,x as k,y as A,z as Ee}from"./program-links-2egT4fRp.js";import{a as De,i as j,t as Oe}from"./timetable-BG_cD_XA.js";import{n as ke,r as Ae,t as je}from"./outcome-D0l3r7bS.js";import{n as M,t as N}from"./format-puiS_jlO.js";import{i as Me,l as P,n as Ne,o as Pe,r as F,t as Fe}from"./did-qLW9iI-y.js";import{n as Ie,t as Le}from"./review-BqZyFBn0.js";var Re=new Set([`finale`,`correzione`]),ze=new Set([`ripasso`,`rifai`]),I=e=>new Date(e+`T12:00:00`).toLocaleDateString(`it-IT`,{weekday:`long`,day:`numeric`,month:`long`});function Be(e,t,n){let r=v(e.exams,e.today),a=r.find(e=>e.subjectId===t.subject_id);if(!a)return[];let o=new Set(r.flatMap(e=>[e.date,i(e.date,-1)])),s=t.type===`simulazione`,c=s||ze.has(t.type)?i(e.today,1):e.today,l=[];for(let t=c;t<i(a.date,-1);t=i(t,1))t!==n&&!o.has(t)&&e.schedule.studyMinutesOn(t)&&(!s||u(e.schedule.blocksOn(t)))&&l.push(t);return l}var L=(e,t)=>`${e}|${t.type}|${t.start}|${t.note_ids[0]}`;function R(e,t,n){let r=t.find(e=>!e.done);if(!r||r.fresh||Re.has(r.type))return``;let i=n===e.today;if(i&&!r.id)return``;let a=L(n,r);if(r.type===`mescolate`)return i?`<button type="button" class="pl-link pl-move-open" data-not-today="${o(a)}">Non oggi</button>`:``;let s=e.moving===a,c=`<button type="button" class="pl-link pl-move-open" data-move="${o(a)}" aria-expanded="${s}">Sposta</button>`;if(!s)return c;let l=Be(e,r,n);return`
    ${c}
    <div class="pl-move">
      ${i&&r.type!==`simulazione`?`<button type="button" class="ghost" data-not-today="${o(a)}">Non oggi</button>`:``}
      ${l.length?`<label>${i?`oppure`:`Fallo`} <select data-move-day aria-label="Giorno">${l.map(t=>`<option value="${t}">${t===e.today?`oggi`:I(t)}</option>`).join(``)}</select></label>
             <button type="button" class="ghost" data-move-to="${o(a)}">Sposta qui</button>`:`<span class="muted">Non ci sono altri giorni liberi prima dell’esame.</span>`}
      ${Ve(e,t,n)}
    </div>`}function Ve(e,t,n){let r=new Set(t.flatMap(e=>e.note_ids)),i=n===e.today?e.planDay.items:e.rest.days.find(e=>e.day===n)?.items||[],a=b(i.filter(e=>!e.done&&(e.type===`teoria`||g(e.type)))).filter(e=>!e.some(e=>t.includes(e))&&e.some(e=>r.has(e.note_ids[0])));return!(t[0].type===`teoria`||g(t[0].type))||!a.length?``:`<span class="muted">Con questa si spostano anche: ${a.map(t=>o(S(e,t))).join(` · `)}, che stanno nelle stesse note.</span>`}function He(e,t){let n=(e.planDay?.items||[]).filter(e=>!e.done),r=new Map;for(let{noteId:e,title:i}of t){let t=n.find(t=>t.note_ids[0]===e&&t.topics?.some(e=>e.title===i)),a=t?`oggi alle ${O(t.start)}`:`fra le cose in più di oggi, perché le ore di studio sono finite`;r.set(a,[...r.get(a)||[],`«${o(i)}»`])}return`${[...r].map(([e,t])=>`${t.join(`, `)}: ${e}`).join(`; `)}.`}function z(e,{item:t,title:n,day:r,topics:i}){if(i?.length)return[He(e,i),t&&z(e,{item:t,title:n,day:r})].filter(Boolean).join(` `);let a=`«${o(n)}»`,s=e=>!e.done&&e.type===t.type&&e.note_ids.some(e=>t.note_ids.includes(e));if(t.type===`mescolate`)return`Per oggi niente carte mescolate.`;if(r===e.today){let t=e.planDay?.items.find(s);return t?`${a}: oggi alle ${O(t.start)}.`:`${a}: aggiunto a oggi fra le cose in più, perché le ore di studio sono finite.`}let c=e.rest.days.find(e=>(!r||e.day>=r)&&e.items.some(s));return c?!r||c.day===r?`${a}: ${r?`spostato a`:`non è più oggi, torna`} ${I(c.day)}.`:`${a}: ${I(r)} non c’è più posto, quindi si fa ${I(c.day)}.`:`${a}: non è più nel piano, perché non c’è posto prima dell’esame.`}function Ue(e){return e.moved?`
    <p class="card pl-moved" role="status"><span>${z(e,e.moved)} Il resto del piano si è riordinato.</span>
      ${e.moved.before?`<button type="button" class="ghost" data-undo-move>Annulla</button>`:``}</p>`:``}function We(e,t,{save:n,redraw:r}){let i=(t,n)=>e.querySelectorAll(t).forEach(e=>e.addEventListener(`click`,()=>n(e))),a=e=>{let n=e.split(`|`)[0],r=n===t.today?t.planDay.items:t.rest.days.find(e=>e.day===n).items,i=r.find(t=>L(n,t)===e);return b(r.filter(e=>!e.done)).find(e=>e.includes(i))},o=(e,r)=>{let i=a(e),o={...i[0],note_ids:[...new Set(i.flatMap(e=>e.note_ids))]},s=S(t,i);t.moving=null,t.moved=null,n(async()=>{let e=[];if(r===t.today)for(let n of o.note_ids)e=[...e,...await _e(t,p(t.notes,o,n))];else e=await ve(t,o,r);t.moved={item:o,title:s,day:r,before:e}})};i(`[data-move]`,n=>{t.moving=t.moving===n.dataset.move?null:n.dataset.move,r(),e.querySelector(`[data-move="${CSS.escape(n.dataset.move)}"]`)?.focus()}),i(`[data-not-today]`,e=>o(e.dataset.notToday,null)),i(`[data-move-to]`,t=>o(t.dataset.moveTo,e.querySelector(`[data-move-day]`).value)),i(`[data-undo-move]`,()=>{let{before:e}=t.moved;t.moved=null,n(()=>xe(t,e))})}var Ge=e=>e.toLocaleString(`it-IT`,{maximumFractionDigits:2}),Ke=({score:e,max:t})=>`${Ge(e)}/${Ge(t)}`,qe=(e,t)=>e.notes.filter(e=>e.subject_id===t&&e.result).sort((e,t)=>e.result.day.localeCompare(t.result.day)||e.position-t.position);function Je(e,t){let n=qe(e,t);return n.length?`<p class="pl-meta">Simulazioni: ${n.map(e=>Ke(e.result)).join(`, `)}</p>`:``}function Ye(e){let t=se(e.notes).filter(t=>!e.askLater.has(t.id)),n=e.notes.find(t=>t.id===e.editResult);return(n?[n]:t).map(t=>Xe(e,t)).join(``)}function Xe(e,t){let{name:n,color:r}=e.subjects.get(t.subject_id)||{name:`Materia`,color:`#888`},i=t.result?.max??qe(e,t.subject_id).at(-1)?.result.max??``,a=e.notes.filter(e=>e.subject_id===t.subject_id&&e.kind===`teoria`);return`
    <form class="card pl-result" data-result="${t.id}" style="--subj:${o(r||`#888`)}">
      <h2>Com’è andata ${o(t.title)}?</h2>
      <p class="muted">${o(n)}</p>
      <div class="pl-score">
        <label>Punti <input name="score" type="number" min="0" step="any" inputmode="decimal" required value="${t.result?.score??``}" /></label>
        <label>su <input name="max" type="number" min="1" step="any" inputmode="decimal" required value="${i}" /></label>
      </div>
      ${a.length?`<fieldset>
               <legend>Su quali argomenti hai perso punti?</legend>
               <p class="muted">Tornano nel piano con più tempo, esercizi compresi. Se è andato tutto bene, non spuntare niente.</p>
               <ul>${a.map(e=>`<li><label><input type="checkbox" name="weak" value="${e.id}" ${t.result?.weak.includes(e.id)?`checked`:``} /><span>${o(e.title)}</span></label></li>`).join(``)}</ul>
             </fieldset>`:``}
      <div class="pl-result-actions">
        <button type="submit">Salva</button>
        <button type="button" class="ghost" data-result-later>${t.result?`Annulla`:`Più tardi`}</button>
      </div>
    </form>`}function Ze(e,t,{save:n,redraw:r}){e.querySelectorAll(`[data-result]`).forEach(e=>{let i=t.notes.find(t=>t.id===e.dataset.result);e.max.addEventListener(`input`,()=>e.score.setCustomValidity(``)),e.score.addEventListener(`input`,()=>e.score.setCustomValidity(``)),e.addEventListener(`submit`,r=>{r.preventDefault();let a=new FormData(e),o={score:Number(a.get(`score`)),max:Number(a.get(`max`)),weak:a.getAll(`weak`)};if(o.score>o.max)return e.score.setCustomValidity(`I punti superano il massimo.`),e.score.reportValidity();n(async()=>{await Ce(t,i,o),t.editResult=null})}),e.querySelector(`[data-result-later]`).addEventListener(`click`,()=>{t.askLater.add(i.id),t.editResult=null,r()})}),e.querySelectorAll(`[data-edit-result]`).forEach(n=>n.addEventListener(`click`,()=>{t.editResult=n.dataset.editResult,r(),e.querySelector(`[data-result]`)?.scrollIntoView({block:`center`})}))}var Qe=[[`today`,`Oggi`],[`calendar`,`Calendario`],[`notes`,`Argomenti`]],$e=6,B=(e,t)=>new Date(e+`T12:00:00`).toLocaleDateString(`it-IT`,t),V=e=>B(e,{weekday:`long`,day:`numeric`,month:`long`}),H=e=>B(e,{day:`numeric`,month:`short`});async function et(e){e.innerHTML=`
    <main class="pl-page">
      <div class="bento-grid">
        <section class="card bento-hero">
          <div class="bento-hero-inner">
            <div class="bento-hero-left">
              <div class="bento-date-badge st-hero-badge">Piano</div>
              <div class="bento-hero-sub"><span id="pl-status" class="muted">Caricamento…</span></div>
            </div>
          </div>
        </section>
        <div id="pl-body"></div>
      </div>
    </main>
  `;let r=e.querySelector(`#pl-status`),a=e.querySelector(`#pl-body`);try{let e=ie(),[o,s,l,u,d,f,p,ne,m]=await Promise.all([ee(),_(),ae(),te(),t(),n(),c(e),re(),oe()]),h=await ce([...new Set(o.map(e=>e.subject_id))]);if(!a.isConnected)return;let g=await me({today:e,notes:o,exams:s,subjects:new Map(l.map(e=>[e.id,e])),schedule:Oe({blocks:u,plan:d,days:f,events:m}),planDay:p,items:ne,programNotes:h});if(!a.isConnected)return;ot(r,a,Object.assign(g,{tab:`today`,askLater:new Set,editResult:null,openSubjects:new Set,openNotes:new Set,openWeeks:new Set([j(e),j(i(e,7))]),moving:null,moved:null,did:null,pastOpen:!1,error:``,queue:Promise.resolve()}))}catch(e){r.textContent=`Errore: `+(e.message||String(e))}}function tt({share:e,missing:t},n){let r=n.filter(n=>!n.missing&&(t||n.share>e)),i=r.filter((e,t)=>e.share>(r[t-1]?.share??-1));if(!i.length)return``;let a=e=>e.share===100?`tutto`:e.share?`${U(e.share)} degli esercizi`:`solo la teoria`;return` Studiando di più ogni giorno: con ${i.map(e=>`${N(e.minutes)} entra ${a(e)}`).join(`, con `)}.`}function nt({hours:e}){return!e||e.share===1?``:` Negli ultimi giorni hai studiato in media ${N(e.real)} su ${N(e.planned)}: da domani il piano conta su circa ${U(Math.round(e.share*100))} delle ore, il resto è negli extra.`}var U=e=>`${[8,11].includes(e)||e>=80&&e<90?`l’`:`il `}${e}%`;function rt(e){let t=v(e.exams,e.today);if(!e.notes.length)return`Non ci sono ancora note da studiare nel piano.`;if(!t.length)return`Nessun esame nel piano: scegli qui sotto quali programmare.`;let{share:n,missing:r,cut:a,unplaced:o}=e.rest,s=De(j(e.today),i(t.at(-1).date,-1)).find(t=>t>e.today&&!e.schedule.weekIdOn(t)),c=s?` Attenzione: l’Orario è vuoto nella settimana ${M(s)}.`:o.length?` ${o.length===1?`Una simulazione non trova`:`${o.length} simulazioni non trovano`} un blocco di 3 ore libero.`:``,l=`${s?``:tt(e.rest,e.moreTime)}${nt(e)}`;return r?`Le ore non bastano per tutto: il piano fa stare il possibile, prima la teoria.${l}${c}`:n<100?`Entra tutta la teoria e ${U(n)} degli esercizi: ne restano fuori ${N(a)}.${l}${c}`:`Entra tutto, esercizi compresi.${nt(e)}${c}`}function it(e,t){let n=t.subject_id,{shares:r,missingTheory:i,unplaced:a}=e.rest;if(!e.notes.some(e=>e.subject_id===n))return`Nessun argomento caricato: per ora non c’è niente da programmare`;if(!r.has(n))return`Nel piano`;let o=i.get(n)||0,s=r.get(n),c=a.filter(e=>e.subject_id===n).length,l=o?`Restano fuori ${N(o)} di teoria e gli esercizi`:s===100?`Entra tutto`:s?`Tutta la teoria e ${U(s)} degli esercizi`:`Solo la teoria, senza esercizi`;return c?`${l}; ${c===1?`1 simulazione fuori`:`${c} simulazioni fuori`}`:l}function at(e){let t=e.exams.filter(e=>e.subject_id&&e.status!==`passed`);return t.length?`
    <section class="card pl-choose">
      <h2>Esami da programmare</h2>
      <ul>
        ${t.map(t=>{let n=f(t,e.today),r=l(t,e.today),i=r||n.find(e=>e.id===t.plan_appointment_id)||n[0],a=o(W(e,t.subject_id).name);return`
              <li class="${r?``:`is-off`}" style="${G(e,t.subject_id)}">
                <label class="pl-pick"><input type="checkbox" data-include="${t.id}" ${r?`checked`:``} ${n.length?``:`disabled`} /><strong>${a}</strong></label>
                ${n.length?`<select data-exam="${t.id}" aria-label="Appello di ${a}">${$(n.map(e=>[e.id,`${e.label||`Appello`}, ${H(e.exam_date)}`]),i.id)}</select>`:`<a href="#esami">Aggiungi un appello</a>`}
                ${r?`<label class="pl-redo"><input type="checkbox" data-redo="${t.id}" ${t.plan_redo===!1?``:`checked`} />Rifai gli esercizi</label>`:``}
                <span class="muted">${r?it(e,t):n.length?`Fuori dal piano`:`Nessun appello in programma`}</span>
              </li>`}).join(``)}
      </ul>
    </section>`:``}function ot(e,t,n){e.textContent=rt(n),ue(`piano`,n),t.innerHTML=`
    ${n.error?`<p class="muted tt-err" role="alert">${o(n.error)}</p>`:``}
    ${Ae(n.exams,n.today).filter(({exam:e,appt:t})=>!e.plan_excluded&&!n.askLater.has(t.id)).map(e=>ke(e,{later:!0})).join(``)}
    ${Ye(n)}
    ${Ue(n)}
    ${Me(n)}
    ${at(n)}
    <div class="tt-tabs" role="group" aria-label="Vista del piano">
      ${Qe.map(([e,t])=>`<button type="button" class="ghost tt-tab${n.tab===e?` active`:``}" data-tab="${e}" aria-pressed="${n.tab===e}">${t}</button>`).join(``)}
    </div>
    ${n.tab===`today`?ht(n):n.tab===`calendar`?gt(n):Ct(n)}
  `,wt(e,t,n)}var W=(e,t)=>e.subjects.get(t)||{name:`Materia`,color:`#888`},G=(e,t)=>`--subj:${o(W(e,t).color||`#888`)}`;function K(e,t=e.title,n=``){return`<a href="${o(we(e.vault_path,n))}" title="Apri in Obsidian">${o(t)}</a>`}var q=(e,t)=>t.note_ids.map(t=>e.notes.find(e=>e.id===t)).filter(Boolean);function J(e,t){let[n]=t;if(n.type===`correzione`)return`Rivedi gli errori e scrivi il voto`;let r=q(e,n);if(n.type===`finale`){let e=`Formule, errori tipici e correzioni delle simulazioni`;return r.length?`${e}: ${r.map(e=>K(e)).join(` · `)}`:e}if([`ripasso`,`mescolate`,`rifai`].includes(n.type))return Ie(e,n)+(w(e,t)?.all?``:E(e,r));if(!r.length)return``;let i=e=>o&&!T(n)?`${K(r[0])}${e?`: ${e}`:``}`:e,a=(x(t)?t.map(t=>st(e,[t])):[st(e,t)]).flatMap(e=>e.links),o=w(e,t),s=T(n)&&a.length?t.filter(e=>!T(e)):t,c=s.length?E(e,o?.all?[]:[...new Set(s.flatMap(t=>q(e,t)))]):``;if(a.length<=7)return i(D(e,a,!!o))+c;let l=a.slice($e);return`${i(D(e,a.slice(0,$e),!!o))}<details class="pl-more"><summary>e altri ${l.length} argomenti</summary>${D(e,l,!!o)}</details>${c}`}function st(e,t){let[n]=q(e,t[0]);if(!n)return{links:[]};let r=new Map;for(let e of t.flatMap(e=>e.topics||[]))r.has(e.title)||r.set(e.title,e);return{links:[...r.values()].map(({title:e,again:t})=>{let r=ne(n).find(t=>t.title===e),i=K(n,e,r?.anchor??e);return{id:r?.id,html:i+(t?` (continua)`:``)}})}}function Y(e,t){let[n]=t,r=w(e,t);if(r)return r.html;if(A(n))return k(n);let[i]=q(e,n);return i?K(i):`Nota eliminata`}function X(e){let t=[];for(let n of b(e)){if(n.length>1){t.push(n);continue}let[e]=n,r=t.at(-1)&&!x(t.at(-1))?t.at(-1)[0]:null;r&&r.type===e.type&&r.subject_id===e.subject_id&&r.note_ids.join()===e.note_ids.join()?t.at(-1).push(e):t.push([e])}return t}function ct(e,t,n){let[r]=t,i=q(e,r).some(e=>e.plan_pin&&e.plan_from<=n&&e.kind===r.type),a=A(r)?``:`${[...new Set(t.map(k))].join(`, `)} · `;return`<span class="pl-subject">${o(W(e,r.subject_id).name)}</span> · ${a}${N(C(t))}${i?` · scelto da te`:``}`}function lt(e,t,n,r){return`
    <li class="pl-act${t.every(e=>e.done)?` is-done`:``}" style="${G(e,t[0].subject_id)}">
      <h3>${Y(e,t)}</h3>
      <p class="pl-meta">${ct(e,t,n)}</p>
      ${R(e,t,n)}
      <ul class="pl-rows">${Te(t).map(t=>{let{start:n,end:i}=Ee(t),a=t.every(e=>e.done),o=`${O(n)}–${O(i)}`;return`
            <li class="pl-row${a?` is-done`:``}">
              ${r?`<label class="pl-time"><input type="checkbox" data-done="${t.map(e=>e.id).join()}" ${a?`checked`:``} aria-label="Fatto dalle ${O(n)} alle ${O(i)}" />${o}</label>`:`<span class="pl-time">${o}</span>`}
              <div class="pl-topics">${J(e,t)}</div>
            </li>`}).join(``)}</ul>
      ${r?Pe(t,n):``}
      ${r?Ne(e,t,n):``}
    </li>`}function ut(e,t,n,{title:r,checkable:i=!1,note:a=``,foot:o=``,extra:s=``}){let c=i?C((e.planDay?.extras||[]).filter(e=>e.done)):0,l=C(t.filter(e=>e.done))+c,u=i?fe(e,n):0,d=Math.min(l,u),f=N(C(t)+c-(i?l-d:0));return`
    <section class="card pl-day">
      <div class="pl-day-head">
        <h2>${r}</h2>
        ${t.length||c?`<span class="muted">${i?`${N(d)} fatte su ${f}`:f}</span>`:``}
      </div>
      ${i&&Math.abs(u-d)>=5?`<p class="muted">In tutto oggi hai studiato ${N(u)}, fra Piano e timer.</p>`:``}
      ${a}
      ${t.length?`<ul class="pl-acts">${X(t).map(t=>lt(e,t,n,i)).join(``)}</ul>`:``}
      ${o}
      ${s}
    </section>`}function Z(e,t,n=!1){return t?.length?`
    <div class="pl-extra">
      <div class="pl-extra-head"><h3>In più, per arrivare al 100%</h3><span>${N(C(t))}</span></div>
      ${n?`<p class="muted">Solo se ti avanza tempo: quello che non fai si divide nei giorni dopo.</p>`:``}
      <ul>${t.map(t=>{let r=`<strong>${Y(e,[t])}</strong> <span class="pl-meta">${o(W(e,t.subject_id).name)} · ${k(t)} · ${N(C([t]))}</span>`,i=J(e,[t]);return`
            <li class="${t.done?`is-done`:``}">
              ${n?`<input type="checkbox" data-done="${t.id}" ${t.done?`checked`:``} aria-label="Fatto in più" />`:``}
              <div>${r}${i?`<div class="pl-topics">${i}</div>`:``}</div>
            </li>`}).join(``)}</ul>
    </div>`:``}function dt(e){let t=[...e.extras.keys()].filter(t=>t>e.today).sort()[0];return t?`<p class="muted pl-extra-none">Gli extra per arrivare al 100% cominciano ${V(t)}.</p>`:``}function ft(e,t){let n=Math.round((new Date(t+`T12:00:00`)-new Date(e.today+`T12:00:00`))/864e5);return n===1?`domani`:`tra ${n} giorni`}function pt(e){let t=v(e.exams,e.today);return t.length?`
    <section class="card pl-exams">
      <h2>Esami</h2>
      ${t.map(t=>{let n=e.notes.filter(e=>e.subject_id===t.subjectId).reduce((e,t)=>e+h(t),0),{total:r,today:i}=Se(e,t.subjectId),a=r?`${N(r)} studiate in tutto${i?`, ${N(i)} oggi`:``} · `:``,s=r+n?Math.round(r/(r+n)*100):100;return`
            <div class="pl-goal" style="${G(e,t.subjectId)}">
              <div class="pl-goal-head"><strong>${o(W(e,t.subjectId).name)}</strong><span>${ft(e,t.date)}</span></div>
              <div class="pl-bar" role="img" aria-label="Studiato il ${s}%"><i style="width:${s}%"></i></div>
              <p class="pl-meta">${H(t.date)} · ${a}${N(n)} da fare</p>
              ${Je(e,t.subjectId)}
            </div>`}).join(``)}
    </section>`:``}var mt=`<p>Oggi è vacanza: lo studio passa agli altri giorni. Per studiare lo stesso, togli la vacanza dal calendario della <a href="#home">Home</a>.</p>`;function ht(e){let t=e.planDay?.items||[],n=e.rest.days.find(e=>e.items.length),r=e.exams.find(t=>(t.exam_appointments||[]).some(n=>n.exam_date===e.today&&n.outcome===`scheduled`&&!t.plan_excluded)),i=e.schedule.isHoliday(e.today),a=r?`<p><strong>Oggi hai l’esame di ${o(r.title)}.</strong></p>`:``,s=n?Z(e,e.extras.get(n.day)):``,c=n?ut(e,n.items,n.day,{title:V(n.day),extra:s}):``,l=e.planDay?.extras||[],u=t.some(e=>!e.done&&e.end<=ye()),d=`<button type="button" class="ghost" data-recompute>${t.length?`Ricalcola da adesso`:`Controlla di nuovo`}</button>`;return t.length?`
    <div class="pl-cols">
      <div>
        ${ut(e,t,e.today,{title:V(e.today),checkable:!0,note:a+(i?mt:``),foot:i?F(e,e.today):`${F(e,e.today)}<div class="pl-foot"><span class="muted">${u?`Per spostare più avanti le voci già passate, ricalcola.`:`Quello che non spunti torna nei prossimi giorni.`}</span>${d}</div>`,extra:Z(e,l,!0)||dt(e)})}
        ${n?`<section class="card pl-next"><div class="pl-day-head"><h2>${V(n.day)}</h2><span class="muted">${N(C(n.items))}</span></div>${Q(e,n.items,n.day)}${s}</section>`:``}
      </div>
      <aside>
        ${pt(e)}
      </aside>
    </div>`:`
      <div class="pl-cols">
        <div>
          <section class="card pl-rest">
            ${a}
            ${i?mt:`<p>Per il resto di oggi non c’è niente nel piano. Le ore di studio vengono dall’<a href="#orario">Orario</a>.</p>${d}`}
            ${F(e,e.today)}
          </section>
          ${l.length?`<section class="card">${Z(e,l,!0)}</section>`:``}
          ${c}
        </div>
        <aside>${pt(e)}</aside>
      </div>`}function Q(e,t,n){return`<ul class="pl-brief">${X(t).map(t=>`
        <li class="pl-act" style="${G(e,t[0].subject_id)}">
          <h4>${Y(e,t)}</h4>
          <p class="pl-meta">${O(t[0].start)}–${O(t.at(-1).end)} · ${ct(e,t,n)}</p>
          ${R(e,t,n)}
          <div class="pl-topics">${J(e,t)}</div>
        </li>`).join(``)}</ul>`}function gt(e){let{days:t}=e.rest;if(!t.length)return P(e)+`<p class="muted">Non ci sono giorni da programmare.</p>`;let n=new Map;for(let t of v(e.exams,e.today))n.set(t.date,[...n.get(t.date)||[],W(e,t.subjectId).name]);let r=new Map(t.map(e=>[e.day,e.items])),i=[...n.keys()].at(-1);i&&!r.has(i)&&r.set(i,[]);let a=new Map;for(let[e,t]of r){let r=j(e);a.set(r,[...a.get(r)||[],{day:e,items:t,exam:n.get(e)}])}return P(e)+[...a].map(([t,n])=>{let r=n.flatMap(e=>e.exam||[]);return`
        <details class="card pl-week" data-week="${t}" ${e.openWeeks.has(t)?`open`:``}>
          <summary><h2>${M(t)}</h2><span class="muted">${N(n.reduce((e,t)=>e+C(t.items),0))}${r.length?` · Esame: ${o(r.join(`, `))}`:``}</span></summary>
          ${n.map(({day:t,items:n,exam:r})=>`
                <div class="pl-date${r?` is-exam`:``}">
                  <div class="pl-date-head"><h3>${B(t,{weekday:`long`})} ${Number(t.slice(8))}</h3>${n.length?`<span class="muted">${N(C(n))}</span>`:``}</div>
                  ${r?`<p><strong>Esame: ${o(r.join(`, `))}</strong></p>`:n.length?Q(e,n,t)+Z(e,e.extras.get(t)):`<p class="muted">${e.schedule.isHoliday(t)?`Vacanza`:`Libero`}</p>`}
                </div>`).join(``)}
        </details>`}).join(``)}function $(e,t){return e.map(([e,n])=>`<option value="${o(e)}" ${String(e)===String(t)?`selected`:``}>${o(n)}</option>`).join(``)}var _t=[`da riscrivere`,`primi esercizi`,`da ripassare`,`da memorizzare`,`già pronto`];function vt(e){if(e.known)return``;let t=e.step===2&&e.re?`altri esercizi`:e.step?_t[e.step]:e.part>=1?`studiato`:e.part>0?`iniziato`:``;return t&&` <span class="muted">(${t})</span>`}function yt(e,t){let n=m(t);if(!n.length)return``;let r=e=>e.step===4,i=n.filter(e=>e.known||r(e)).length;return`
    <details class="pl-secs" data-note="${t.id}" ${e.openNotes.has(t.id)?`open`:``}>
      <summary>${n.length===1?`1 sotto-argomento`:`${n.length} sotto-argomenti`}${i?`, ${i} che sai già`:``}</summary>
      <p class="muted">Spunta quelli che sai già: escono dal piano.</p>
      <ul>${n.map((e,n)=>`
            <li><label><input type="checkbox" data-section="${n}" data-of="${t.id}" ${e.known||r(e)?`checked`:``} ${r(e)&&!e.known?`disabled`:``} />
              <span>${o(e.title)}${vt(e)}</span></label></li>`).join(``)}</ul>
    </details>`}var bt=[`Non iniziato`,`In corso`,`Studiato`,`Padroneggiato`];function xt(e,t){let n=h(t),r=t.kind===`simulazione`,i=t.outside?`Non è nel Programma`:t.finished_on&&!n?`Fatto il ${H(t.finished_on)}`:n?N(n):`Niente da fare`;return`
    <li class="pl-note">
      <span class="pl-note-title">${K(t)}${t.exam_weight?` <span class="muted">· ${t.exam_weight}% dell’esame</span>`:``}</span>
      <span class="pl-dur">${i}${t.result?` · <button type="button" class="pl-link" data-edit-result="${t.id}" aria-label="Correggi il voto di ${o(t.title)}">${Ke(t.result)}</button>`:``}</span>
      ${r?``:`<select data-level="${t.id}" aria-label="Livello di ${o(t.title)}">${$((t.program?bt:d).map((e,t)=>[t,e]),t.level)}</select>
             <select data-difficulty="${t.id}" aria-label="Difficoltà di ${o(t.title)}">${$(Object.entries(s),t.difficulty)}</select>`}
      ${yt(e,t)}
    </li>`}var St=e=>e===1?``:`, durate ${e>1?`allungate`:`accorciate`} del ${Math.round(Math.abs(e-1)*100)}% sui tuoi tempi`;function Ct(t){let n=t.exams.filter(e=>e.subject_id&&e.status!==`passed`);return(t.paces.size?``:`<p class="muted pl-hint">Le durate per ora sono stime. Dopo qualche sessione avviata con «Segui il Piano», in <a href="#sessioni">Sessioni</a>, si regolano sui tuoi tempi.</p>`)+n.map(n=>{let r=t.notes.filter(e=>e.subject_id===n.subject_id),i=r.reduce((e,t)=>e+h(t),0);return`
        <section class="card pl-exam" style="${G(t,n.subject_id)}">
          <div class="pl-exam-head">
            <h2>${o(W(t,n.subject_id).name)}</h2>
          </div>
          ${r.length?`<details data-subject="${n.subject_id}" ${t.openSubjects.has(n.subject_id)?`open`:``}>
                   <summary>${r.length} note, ${N(i)} da fare in tutto</summary>
                   ${r.some(e=>e.program_level!==null)?`<p class="muted pl-hint">Il piano segue lo stato nel Programma. «Non iniziato»: riguardi la lezione e la riscrivi. «In corso»: primi esercizi. «Studiato»: ripasso della teoria e altri esercizi. «Da consolidare»: memorizzi teoremi e definizioni. «Padroneggiato»: esce dal piano.</p>`:``}
                   ${r.some(e=>e.exam_weight!==null)?`<p class="muted pl-hint">La percentuale dice quanto un capitolo pesa nei temi d’esame: chi pesa di più viene prima e ha più esercizi. La calcola il plugin Obsidian dai PDF dei temi.</p>`:``}
                   ${Object.keys(e).map(e=>[e,r.filter(t=>t.kind===e)]).filter(([,e])=>e.length).map(([r,i])=>`<div class="pl-group"><h3>${r===`teoria`?`Teoria`:e[r]}</h3><span class="muted">${N(i.reduce((e,t)=>e+h(t),0))} da fare${St(pe(t.paces,n.subject_id,r))}</span></div><ul class="pl-notes">${i.map(e=>xt(t,e)).join(``)}</ul>`).join(``)}
                 </details>`:`<p class="muted">Nessuna nota nel piano per questa materia.</p>`}
        </section>`}).join(``)}function wt(e,t,n){let i=()=>t.isConnected&&ot(e,t,n),o=(e,n,r)=>t.querySelectorAll(e).forEach(e=>e.addEventListener(n,()=>r(e))),s=e=>{n.queue=n.queue.then(async()=>{n.error=``;try{await e(),ge(n)}catch(e){n.error=`Errore: ${e.message}. Ricarica la pagina per vedere i dati salvati.`}i()})},c=async(e,t)=>{let r=n.notes.find(t=>t.id===e);r&&await be(n,r,t)};Ze(t,n,{save:s,redraw:i}),Le(t,n,s),We(t,n,{save:s,redraw:i}),Fe(t,n,{save:s,redraw:i}),je(t,n.exams,e=>s(async()=>{await e(),n.exams=await _(),await he(n),await y(n)})),o(`[data-outcome-later]`,`click`,e=>{n.askLater.add(e.closest(`[data-confirm]`).dataset.confirm),i()}),o(`[data-tab]`,`click`,e=>{n.tab=e.dataset.tab,i()});let l=(e,t)=>o(`details[data-${e}]`,`toggle`,n=>n.open?t.add(n.dataset[e]):t.delete(n.dataset[e]));l(`subject`,n.openSubjects),l(`note`,n.openNotes),l(`week`,n.openWeeks),o(`[data-done]`,`change`,e=>{let t=e.checked;s(()=>de(n,e.dataset.done.split(`,`),t))}),o(`[data-recompute]`,`click`,async()=>{(!(n.planDay?.items||[]).some(e=>!e.done)||await le(`Rifare il piano di oggi da adesso? Le voci già segnate come fatte restano.`,{ok:`Ricalcola`}))&&s(()=>y(n))});let u=(e,t)=>s(async()=>{await r(e,t),Object.assign(n.exams.find(t=>t.id===e),t),await y(n)});o(`[data-include]`,`change`,e=>u(e.dataset.include,{plan_excluded:!e.checked})),o(`[data-redo]`,`change`,e=>u(e.dataset.redo,{plan_redo:e.checked})),o(`[data-exam]`,`change`,e=>u(e.dataset.exam,{plan_excluded:!1,plan_appointment_id:e.value})),o(`[data-level]`,`change`,e=>s(()=>c(e.dataset.level,{level:Number(e.value),minutes_done:0,finished_on:null,reviews_done:0,review_on:null}))),o(`[data-difficulty]`,`change`,e=>s(()=>c(e.dataset.difficulty,{difficulty:Number(e.value)}))),o(`[data-section]`,`change`,e=>{let t=e.checked;s(()=>{let r=n.notes.find(t=>t.id===e.dataset.of);return c(r.id,a(r,Number(e.dataset.section),t))})})}export{et as renderPlan};