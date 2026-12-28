import{$t as e,Dt as t,En as n,Et as r,Ft as i,Hn as a,Jn as o,On as s,Qt as c,Tn as l,Un as u,X as d,_n as f,dn as p,en as m,fn as h,gt as ee,hn as g,it as te,ln as _,nt as ne,rt as re,st as ie,un as v,ut as y,vn as b,vt as ae}from"./index-BKv-m7LS.js";import{t as oe}from"./confirm-px-1niux.js";import{n as se}from"./scene-CnOH7x2a.js";import{C as ce,M as le,O as ue,S as de,_ as fe,b as pe,c as me,d as he,g as ge,i as _e,n as ve,o as ye,s as be,u as x,x as xe,y as Se}from"./state-DbAJ7jnq.js";import{n as Ce,t as we}from"./obsidian-CnmXyIRf.js";import{a as Te,i as S,t as Ee}from"./timetable-CXYdx3QS.js";import{n as De,r as Oe,t as ke}from"./outcome-v04_SIuB.js";import{n as C,t as w}from"./format-DC3oDXi8.js";import{c as T,i as Ae,n as je,r as E,t as Me}from"./did-DInm1wGP.js";import{a as D,i as Ne,n as O,o as Pe,r as k}from"./format-CEDqpptE.js";import{n as Fe,t as Ie}from"./review-CQdgu3hO.js";var Le=new Set([`finale`,`correzione`]),Re=new Set([`ripasso`,`rifai`]),A=e=>new Date(e+`T12:00:00`).toLocaleDateString(`it-IT`,{weekday:`long`,day:`numeric`,month:`long`});function ze(e,t,n){let r=b(e.exams,e.today),i=r.find(e=>e.subjectId===t.subject_id);if(!i)return[];let o=new Set(r.flatMap(e=>[e.date,a(e.date,-1)])),s=t.type===`simulazione`,c=s||Re.has(t.type)?a(e.today,1):e.today,l=[];for(let t=c;t<a(i.date,-1);t=a(t,1))t!==n&&!o.has(t)&&e.schedule.studyMinutesOn(t)&&(!s||_(e.schedule.blocksOn(t)))&&l.push(t);return l}var j=(e,t)=>`${e}|${t.type}|${t.start}|${t.note_ids[0]}`;function M(e,t,n){let r=t.find(e=>!e.done);if(!r||r.fresh||Le.has(r.type))return``;let i=n===e.today;if(i&&!r.id)return``;let a=j(n,r);if(r.type===`mescolate`)return i?`<button type="button" class="pl-link pl-move-open" data-not-today="${o(a)}">Non oggi</button>`:``;let s=e.moving===a,c=`<button type="button" class="pl-link pl-move-open" data-move="${o(a)}" aria-expanded="${s}">Sposta</button>`;if(!s)return c;let l=ze(e,r,n);return`
    ${c}
    <div class="pl-move">
      ${i&&r.type!==`simulazione`?`<button type="button" class="ghost" data-not-today="${o(a)}">Non oggi</button>`:``}
      ${l.length?`<label>${i?`oppure`:`Fallo`} <select data-move-day aria-label="Giorno">${l.map(t=>`<option value="${t}">${t===e.today?`oggi`:A(t)}</option>`).join(``)}</select></label>
             <button type="button" class="ghost" data-move-to="${o(a)}">Sposta qui</button>`:`<span class="muted">Non ci sono altri giorni liberi prima dell’esame.</span>`}
    </div>`}function Be(e,t){let n=(e.planDay?.items||[]).filter(e=>!e.done),r=new Map;for(let{noteId:e,title:i}of t){let t=n.find(t=>t.note_ids[0]===e&&t.topics?.some(e=>e.title===i)),a=t?`oggi alle ${O(t.start)}`:`fra le cose in più di oggi, perché le ore di studio sono finite`;r.set(a,[...r.get(a)||[],`«${o(i)}»`])}return`${[...r].map(([e,t])=>`${t.join(`, `)}: ${e}`).join(`; `)}.`}function N(e,{item:t,title:n,day:r,topics:i}){if(i?.length)return[Be(e,i),t&&N(e,{item:t,title:n,day:r})].filter(Boolean).join(` `);let a=`«${o(n)}»`,s=e=>!e.done&&e.type===t.type&&e.note_ids.some(e=>t.note_ids.includes(e));if(t.type===`mescolate`)return`Per oggi niente carte mescolate.`;if(r===e.today){let t=e.planDay?.items.find(s);return t?`${a}: oggi alle ${O(t.start)}.`:`${a}: aggiunto a oggi fra le cose in più, perché le ore di studio sono finite.`}let c=e.rest.days.find(e=>(!r||e.day>=r)&&e.items.some(s));return c?!r||c.day===r?`${a}: ${r?`spostato a`:`non è più oggi, torna`} ${A(c.day)}.`:`${a}: ${A(r)} non c’è più posto, quindi si fa ${A(c.day)}.`:`${a}: non è più nel piano, perché non c’è posto prima dell’esame.`}function Ve(e){return e.moved?`
    <p class="card pl-moved" role="status"><span>${N(e,e.moved)} Il resto del piano si è riordinato.</span>
      ${e.moved.before?`<button type="button" class="ghost" data-undo-move>Annulla</button>`:``}</p>`:``}function He(e,t,{save:n,redraw:r}){let i=(t,n)=>e.querySelectorAll(t).forEach(e=>e.addEventListener(`click`,()=>n(e))),a=e=>{let n=e.split(`|`)[0];return(n===t.today?t.planDay.items:t.rest.days.find(e=>e.day===n).items).find(t=>j(n,t)===e)},o=(e,r)=>{let i=a(e),o=Ne(t.notes,i);t.moving=null,t.moved=null,n(async()=>{let e=t.notes.find(e=>e.id===i.note_ids[0]),n=r===t.today?await ve(t,e):await ye(t,i,r);t.moved={item:i,title:o,day:r,before:n}})};i(`[data-move]`,n=>{t.moving=t.moving===n.dataset.move?null:n.dataset.move,r(),e.querySelector(`[data-move="${CSS.escape(n.dataset.move)}"]`)?.focus()}),i(`[data-not-today]`,e=>o(e.dataset.notToday,null)),i(`[data-move-to]`,t=>o(t.dataset.moveTo,e.querySelector(`[data-move-day]`).value)),i(`[data-undo-move]`,()=>{let{before:e}=t.moved;t.moved=null,n(()=>de(t,e))})}var Ue=6,We=e=>e.replace(/ (?=\d)/g,`\xA0`),P=(e,t=e.title)=>`<a class="pl-prog" href="#programma/${e.subject_id}/${e.id}" title="Apri nel Programma: ${o(e.title)}">${o(We(t))}</a>`;function Ge(e,t){let n=new Set,r=e.notes.filter(r=>{if(r.subject_id!==t.subject_id)return!1;let i=Object.entries(r.topic_cards||{}).flatMap(([n,r])=>e.places.get(n)===t?r:[]);return i.forEach(e=>n.add(e)),i.length>0});return n.size?` · <a class="pl-cards" href="${o(we(r,{only:[...n]}))}" title="Apri in Obsidian le flashcard di ${o(t.title)}">Flashcard (${n.size})</a>`:``}function F(e,t){let n=new Map;for(let r of t){let t=e.places.get(r.id)||null;n.set(t,[...n.get(t)||[],r])}let r=e=>e.map(e=>e.html).join(` · `);return[...n].map(([t,i])=>t?`<div class="pl-lesson">${P(t,i.length===1&&i[0].id===t.id?`Nel Programma`:t.title)}${Ge(e,t)}: ${r(i)}</div>`:n.size>1?`<div class="pl-lesson">${r(i)}</div>`:r(i)).join(``)}function I(e,t){let n=ce(t,e).map(e=>P(e));if(!n.length)return``;let r=n.length>7?n.splice(Ue):[],i=r.length?`<details class="pl-more"><summary>e altre ${r.length} parti</summary>${r.join(` · `)}</details>`:``;return`<div class="pl-lesson"><span class="muted">Nel Programma:</span> ${n.join(` · `)}${i}</div>`}var L=e=>e.toLocaleString(`it-IT`,{maximumFractionDigits:2}),R=({score:e,max:t})=>`${L(e)}/${L(t)}`,z=(e,t)=>e.notes.filter(e=>e.subject_id===t&&e.result).sort((e,t)=>e.result.day.localeCompare(t.result.day)||e.position-t.position);function Ke(e,t){let n=z(e,t);return n.length?`<p class="pl-meta">Simulazioni: ${n.map(e=>R(e.result)).join(`, `)}</p>`:``}function qe(e){let t=g(e.notes).filter(t=>!e.askLater.has(t.id)),n=e.notes.find(t=>t.id===e.editResult);return(n?[n]:t).map(t=>Je(e,t)).join(``)}function Je(e,t){let{name:n,color:r}=e.subjects.get(t.subject_id)||{name:`Materia`,color:`#888`},i=t.result?.max??z(e,t.subject_id).at(-1)?.result.max??``,a=e.notes.filter(e=>e.subject_id===t.subject_id&&e.kind===`teoria`);return`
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
    </form>`}function Ye(e,t,{save:n,redraw:r}){e.querySelectorAll(`[data-result]`).forEach(e=>{let i=t.notes.find(t=>t.id===e.dataset.result);e.max.addEventListener(`input`,()=>e.score.setCustomValidity(``)),e.score.addEventListener(`input`,()=>e.score.setCustomValidity(``)),e.addEventListener(`submit`,r=>{r.preventDefault();let a=new FormData(e),o={score:Number(a.get(`score`)),max:Number(a.get(`max`)),weak:a.getAll(`weak`)};if(o.score>o.max)return e.score.setCustomValidity(`I punti superano il massimo.`),e.score.reportValidity();n(async()=>{await fe(t,i,o),t.editResult=null})}),e.querySelector(`[data-result-later]`).addEventListener(`click`,()=>{t.askLater.add(i.id),t.editResult=null,r()})}),e.querySelectorAll(`[data-edit-result]`).forEach(n=>n.addEventListener(`click`,()=>{t.editResult=n.dataset.editResult,r(),e.querySelector(`[data-result]`)?.scrollIntoView({block:`center`})}))}var Xe=[[`today`,`Oggi`],[`calendar`,`Calendario`],[`notes`,`Argomenti`]],B=6,V=(e,t)=>new Date(e+`T12:00:00`).toLocaleDateString(`it-IT`,t),H=e=>V(e,{weekday:`long`,day:`numeric`,month:`long`}),U=e=>V(e,{day:`numeric`,month:`short`});async function Ze(e){e.innerHTML=`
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
  `;let n=e.querySelector(`#pl-status`),i=e.querySelector(`#pl-body`);try{let e=u(),[o,s,c,l,f,p,m,h,g]=await Promise.all([ee(),y(),re(),te(),t(),r(),d(e),ne(),ie()]),_=await ae([...new Set(o.map(e=>e.subject_id))]);if(!i.isConnected)return;let v=await me({today:e,notes:o,exams:s,subjects:new Map(c.map(e=>[e.id,e])),schedule:Ee({blocks:l,plan:f,days:p,events:g}),planDay:m,items:h,programNotes:_});if(!i.isConnected)return;rt(n,i,Object.assign(v,{tab:`today`,askLater:new Set,editResult:null,openSubjects:new Set,openNotes:new Set,openWeeks:new Set([S(e),S(a(e,7))]),moving:null,moved:null,did:null,pastOpen:!1,error:``,queue:Promise.resolve()}))}catch(e){n.textContent=`Errore: `+(e.message||String(e))}}function Qe({share:e,missing:t},n){let r=n.filter(n=>!n.missing&&(t||n.share>e)),i=r.filter((e,t)=>e.share>(r[t-1]?.share??-1));if(!i.length)return``;let a=e=>e.share===100?`tutto`:e.share?`${W(e.share)} degli esercizi`:`solo la teoria`;return` Studiando di più ogni giorno: con ${i.map(e=>`${w(e.minutes)} entra ${a(e)}`).join(`, con `)}.`}function $e({hours:e}){return!e||e.share===1?``:` Negli ultimi giorni hai studiato in media ${w(e.real)} su ${w(e.planned)}: da domani il piano conta su circa ${W(Math.round(e.share*100))} delle ore, il resto è negli extra.`}var W=e=>`${[8,11].includes(e)||e>=80&&e<90?`l’`:`il `}${e}%`;function et(e){let t=b(e.exams,e.today);if(!e.notes.length)return`Non ci sono ancora note da studiare nel piano.`;if(!t.length)return`Nessun esame nel piano: scegli qui sotto quali programmare.`;let{share:n,missing:r,cut:i,unplaced:o}=e.rest,s=Te(S(e.today),a(t.at(-1).date,-1)).find(t=>t>e.today&&!e.schedule.weekIdOn(t)),c=s?` Attenzione: l’Orario è vuoto nella settimana ${C(s)}.`:o.length?` ${o.length===1?`Una simulazione non trova`:`${o.length} simulazioni non trovano`} un blocco di 3 ore libero.`:``,l=`${s?``:Qe(e.rest,e.moreTime)}${$e(e)}`;return r?`Le ore non bastano per tutto: il piano fa stare il possibile, prima la teoria.${l}${c}`:n<100?`Entra tutta la teoria e ${W(n)} degli esercizi: ne restano fuori ${w(i)}.${l}${c}`:`Entra tutto, esercizi compresi.${$e(e)}${c}`}function tt(e,t){let n=t.subject_id,{shares:r,missingTheory:i,unplaced:a}=e.rest;if(!e.notes.some(e=>e.subject_id===n))return`Nessun argomento caricato: per ora non c’è niente da programmare`;if(!r.has(n))return`Nel piano`;let o=i.get(n)||0,s=r.get(n),c=a.filter(e=>e.subject_id===n).length,l=o?`Restano fuori ${w(o)} di teoria e gli esercizi`:s===100?`Entra tutto`:s?`Tutta la teoria e ${W(s)} degli esercizi`:`Solo la teoria, senza esercizi`;return c?`${l}; ${c===1?`1 simulazione fuori`:`${c} simulazioni fuori`}`:l}function nt(e){let t=e.exams.filter(e=>e.subject_id&&e.status!==`passed`);return t.length?`
    <section class="card pl-choose">
      <h2>Esami da programmare</h2>
      <ul>
        ${t.map(t=>{let n=v(t,e.today),r=f(t,e.today),i=r||n.find(e=>e.id===t.plan_appointment_id)||n[0],a=o(G(e,t.subject_id).name);return`
              <li class="${r?``:`is-off`}" style="${K(e,t.subject_id)}">
                <label class="pl-pick"><input type="checkbox" data-include="${t.id}" ${r?`checked`:``} ${n.length?``:`disabled`} /><strong>${a}</strong></label>
                ${n.length?`<select data-exam="${t.id}" aria-label="Appello di ${a}">${$(n.map(e=>[e.id,`${e.label||`Appello`}, ${U(e.exam_date)}`]),i.id)}</select>`:`<a href="#esami">Aggiungi un appello</a>`}
                ${r?`<label class="pl-redo"><input type="checkbox" data-redo="${t.id}" ${t.plan_redo===!1?``:`checked`} />Rifai gli esercizi</label>`:``}
                <span class="muted">${r?tt(e,t):n.length?`Fuori dal piano`:`Nessun appello in programma`}</span>
              </li>`}).join(``)}
      </ul>
    </section>`:``}function rt(e,t,n){e.textContent=et(n),se(`piano`,n),t.innerHTML=`
    ${n.error?`<p class="muted tt-err" role="alert">${o(n.error)}</p>`:``}
    ${Oe(n.exams,n.today).filter(({exam:e,appt:t})=>!e.plan_excluded&&!n.askLater.has(t.id)).map(e=>De(e,{later:!0})).join(``)}
    ${qe(n)}
    ${Ve(n)}
    ${Ae(n)}
    ${nt(n)}
    <div class="tt-tabs" role="group" aria-label="Vista del piano">
      ${Xe.map(([e,t])=>`<button type="button" class="ghost tt-tab${n.tab===e?` active`:``}" data-tab="${e}" aria-pressed="${n.tab===e}">${t}</button>`).join(``)}
    </div>
    ${n.tab===`today`?ft(n):n.tab===`calendar`?pt(n):vt(n)}
  `,yt(e,t,n)}var G=(e,t)=>e.subjects.get(t)||{name:`Materia`,color:`#888`},K=(e,t)=>`--subj:${o(G(e,t).color||`#888`)}`;function q(e,t=e.title,n=``){return`<a href="${o(Ce(e.vault_path,n))}" title="Apri in Obsidian">${o(t)}</a>`}var J=(e,t)=>t.note_ids.map(t=>e.notes.find(e=>e.id===t)).filter(Boolean);function Y(e,t){let[n]=t;if(n.type===`correzione`)return`Rivedi gli errori e scrivi il voto`;let r=J(e,n);if(n.type===`finale`){let e=`Formule, errori tipici e correzioni delle simulazioni`;return r.length?`${e}: ${r.map(e=>q(e)).join(` · `)}`:e}if([`ripasso`,`mescolate`,`rifai`].includes(n.type))return Fe(e,n)+I(e,r);if(!r.length)return``;let i=new Map;for(let e of t.flatMap(e=>e.topics||[]))i.has(e.title)||i.set(e.title,e);let a=[...i.values()].every(e=>e.review),o=[...i.values()].map(e=>{let{title:t,again:n}=e,i=s(r[0]).find(e=>e.title===t),o=q(r[0],t,i?.anchor??t);return{id:i?.id,html:o+(n?` (continua)`:``)+(ue(e)?` (in corso)`:``)+(e.review&&!a?` (ripasso)`:``)}}),c=a&&o.length?`Ripasso veloce: `:``,l=n.type===`teoria`&&o.length?``:I(e,r);if(o.length<=7)return c+F(e,o)+l;let u=o.slice(B);return`${c}${F(e,o.slice(0,B))}<details class="pl-more"><summary>e altri ${u.length} argomenti</summary>${F(e,u)}</details>${l}`}function X(e,t){if(k(t))return Pe(t);let[n]=J(e,t);return n?q(n):`Nota eliminata`}function it(e){let t=[];for(let n of e){let e=t.at(-1)?.[0];e&&e.type===n.type&&e.subject_id===n.subject_id&&e.note_ids.join()===n.note_ids.join()?t.at(-1).push(n):t.push([n])}return t}function at(t,n,r){let[i]=n,a=J(t,i).some(e=>e.plan_pin&&e.plan_from<=r&&e.kind===i.type),s=k(i)?``:`${e[i.type]} · `;return`<span class="pl-subject">${o(G(t,i.subject_id).name)}</span> · ${s}${w(D(n))}${a?` · scelto da te`:``}`}function ot(e,t,n,r){return`
    <li class="pl-act${t.every(e=>e.done)?` is-done`:``}" style="${K(e,t[0].subject_id)}">
      <h3>${X(e,t[0])}</h3>
      <p class="pl-meta">${at(e,t,n)}</p>
      ${M(e,t,n)}
      <ul class="pl-rows">${t.map(t=>{let n=`${O(t.start)}–${O(t.end)}`;return`
            <li class="pl-row${t.done?` is-done`:``}">
              ${r?`<label class="pl-time"><input type="checkbox" data-done="${t.id}" ${t.done?`checked`:``} aria-label="Fatto dalle ${O(t.start)} alle ${O(t.end)}" />${n}</label>`:`<span class="pl-time">${n}</span>`}
              <div class="pl-topics">${Y(e,[t])}</div>
            </li>`}).join(``)}</ul>
      ${r?je(e,t,n):``}
    </li>`}function st(e,t,n,{title:r,checkable:i=!1,note:a=``,foot:o=``,extra:s=``}){let c=i?D((e.planDay?.extras||[]).filter(e=>e.done)):0,l=D(t.filter(e=>e.done))+c,u=i?pe(e,n):0,d=Math.min(l,u),f=w(D(t)+c-(i?l-d:0));return`
    <section class="card pl-day">
      <div class="pl-day-head">
        <h2>${r}</h2>
        ${t.length||c?`<span class="muted">${i?`${w(d)} fatte su ${f}`:f}</span>`:``}
      </div>
      ${i&&Math.abs(u-d)>=5?`<p class="muted">In tutto oggi hai studiato ${w(u)}, fra Piano e timer.</p>`:``}
      ${a}
      ${t.length?`<ul class="pl-acts">${it(t).map(t=>ot(e,t,n,i)).join(``)}</ul>`:``}
      ${o}
      ${s}
    </section>`}function Z(t,n,r=!1){return n?.length?`
    <div class="pl-extra">
      <div class="pl-extra-head"><h3>In più, per arrivare al 100%</h3><span>${w(D(n))}</span></div>
      ${r?`<p class="muted">Solo se ti avanza tempo: quello che non fai si divide nei giorni dopo.</p>`:``}
      <ul>${n.map(n=>{let i=`<strong>${X(t,n)}</strong> <span class="pl-meta">${o(G(t,n.subject_id).name)} · ${e[n.type]} · ${w(D([n]))}</span>`,a=Y(t,[n]);return`
            <li class="${n.done?`is-done`:``}">
              ${r?`<input type="checkbox" data-done="${n.id}" ${n.done?`checked`:``} aria-label="Fatto in più" />`:``}
              <div>${i}${a?`<div class="pl-topics">${a}</div>`:``}</div>
            </li>`}).join(``)}</ul>
    </div>`:``}function ct(e){let t=[...e.extras.keys()].filter(t=>t>e.today).sort()[0];return t?`<p class="muted pl-extra-none">Gli extra per arrivare al 100% cominciano ${H(t)}.</p>`:``}function lt(e,t){let n=Math.round((new Date(t+`T12:00:00`)-new Date(e.today+`T12:00:00`))/864e5);return n===1?`domani`:`tra ${n} giorni`}function ut(e){let t=b(e.exams,e.today);return t.length?`
    <section class="card pl-exams">
      <h2>Esami</h2>
      ${t.map(t=>{let n=e.notes.filter(e=>e.subject_id===t.subjectId).reduce((e,t)=>e+h(t),0),{total:r,today:i}=Se(e,t.subjectId),a=r?`${w(r)} studiate in tutto${i?`, ${w(i)} oggi`:``} · `:``,s=r+n?Math.round(r/(r+n)*100):100;return`
            <div class="pl-goal" style="${K(e,t.subjectId)}">
              <div class="pl-goal-head"><strong>${o(G(e,t.subjectId).name)}</strong><span>${lt(e,t.date)}</span></div>
              <div class="pl-bar" role="img" aria-label="Studiato il ${s}%"><i style="width:${s}%"></i></div>
              <p class="pl-meta">${U(t.date)} · ${a}${w(n)} da fare</p>
              ${Ke(e,t.subjectId)}
            </div>`}).join(``)}
    </section>`:``}var dt=`<p>Oggi è vacanza: lo studio passa agli altri giorni. Per studiare lo stesso, togli la vacanza dal calendario della <a href="#home">Home</a>.</p>`;function ft(e){let t=e.planDay?.items||[],n=e.rest.days.find(e=>e.items.length),r=e.exams.find(t=>(t.exam_appointments||[]).some(n=>n.exam_date===e.today&&n.outcome===`scheduled`&&!t.plan_excluded)),i=e.schedule.isHoliday(e.today),a=r?`<p><strong>Oggi hai l’esame di ${o(r.title)}.</strong></p>`:``,s=n?Z(e,e.extras.get(n.day)):``,c=n?st(e,n.items,n.day,{title:H(n.day),extra:s}):``,l=e.planDay?.extras||[],u=t.some(e=>!e.done&&e.end<=be()),d=`<button type="button" class="ghost" data-recompute>${t.length?`Ricalcola da adesso`:`Controlla di nuovo`}</button>`;return t.length?`
    <div class="pl-cols">
      <div>
        ${st(e,t,e.today,{title:H(e.today),checkable:!0,note:a+(i?dt:``),foot:i?E(e,e.today):`${E(e,e.today)}<div class="pl-foot"><span class="muted">${u?`Per spostare più avanti le voci già passate, ricalcola.`:`Quello che non spunti torna nei prossimi giorni.`}</span>${d}</div>`,extra:Z(e,l,!0)||ct(e)})}
        ${n?`<section class="card pl-next"><div class="pl-day-head"><h2>${H(n.day)}</h2><span class="muted">${w(D(n.items))}</span></div>${Q(e,n.items,n.day)}${s}</section>`:``}
      </div>
      <aside>
        ${ut(e)}
      </aside>
    </div>`:`
      <div class="pl-cols">
        <div>
          <section class="card pl-rest">
            ${a}
            ${i?dt:`<p>Per il resto di oggi non c’è niente nel piano. Le ore di studio vengono dall’<a href="#orario">Orario</a>.</p>${d}`}
            ${E(e,e.today)}
          </section>
          ${l.length?`<section class="card">${Z(e,l,!0)}</section>`:``}
          ${c}
        </div>
        <aside>${ut(e)}</aside>
      </div>`}function Q(e,t,n){return`<ul class="pl-brief">${it(t).map(t=>`
        <li class="pl-act" style="${K(e,t[0].subject_id)}">
          <h4>${X(e,t[0])}</h4>
          <p class="pl-meta">${O(t[0].start)}–${O(t.at(-1).end)} · ${at(e,t,n)}</p>
          ${M(e,t,n)}
          <div class="pl-topics">${Y(e,t)}</div>
        </li>`).join(``)}</ul>`}function pt(e){let{days:t}=e.rest;if(!t.length)return T(e)+`<p class="muted">Non ci sono giorni da programmare.</p>`;let n=new Map;for(let t of b(e.exams,e.today))n.set(t.date,[...n.get(t.date)||[],G(e,t.subjectId).name]);let r=new Map(t.map(e=>[e.day,e.items])),i=[...n.keys()].at(-1);i&&!r.has(i)&&r.set(i,[]);let a=new Map;for(let[e,t]of r){let r=S(e);a.set(r,[...a.get(r)||[],{day:e,items:t,exam:n.get(e)}])}return T(e)+[...a].map(([t,n])=>{let r=n.flatMap(e=>e.exam||[]);return`
        <details class="card pl-week" data-week="${t}" ${e.openWeeks.has(t)?`open`:``}>
          <summary><h2>${C(t)}</h2><span class="muted">${w(n.reduce((e,t)=>e+D(t.items),0))}${r.length?` · Esame: ${o(r.join(`, `))}`:``}</span></summary>
          ${n.map(({day:t,items:n,exam:r})=>`
                <div class="pl-date${r?` is-exam`:``}">
                  <div class="pl-date-head"><h3>${V(t,{weekday:`long`})} ${Number(t.slice(8))}</h3>${n.length?`<span class="muted">${w(D(n))}</span>`:``}</div>
                  ${r?`<p><strong>Esame: ${o(r.join(`, `))}</strong></p>`:n.length?Q(e,n,t)+Z(e,e.extras.get(t)):`<p class="muted">${e.schedule.isHoliday(t)?`Vacanza`:`Libero`}</p>`}
                </div>`).join(``)}
        </details>`}).join(``)}function $(e,t){return e.map(([e,n])=>`<option value="${o(e)}" ${String(e)===String(t)?`selected`:``}>${o(n)}</option>`).join(``)}function mt(e){if(e.known)return``;let t=e.missing===0?`già pronto`:e.part>=1?`studiato`:e.part>0?`iniziato`:p(e)?`solo ripasso`:``;return t&&` <span class="muted">(${t})</span>`}function ht(e,t){let r=n(t);if(!r.length)return``;let i=e=>e.missing===0,a=r.filter(e=>e.known||i(e)).length;return`
    <details class="pl-secs" data-note="${t.id}" ${e.openNotes.has(t.id)?`open`:``}>
      <summary>${r.length===1?`1 sotto-argomento`:`${r.length} sotto-argomenti`}${a?`, ${a} che sai già`:``}</summary>
      <p class="muted">Spunta quelli che sai già: escono dal piano.</p>
      <ul>${r.map((e,n)=>`
            <li><label><input type="checkbox" data-section="${n}" data-of="${t.id}" ${e.known||i(e)?`checked`:``} ${i(e)&&!e.known?`disabled`:``} />
              <span>${o(e.title)}${mt(e)}</span></label></li>`).join(``)}</ul>
    </details>`}function gt(e,t){let n=h(t),r=t.kind===`simulazione`,i=t.outside?`Non è nel Programma`:t.finished_on?`Fatto il ${U(t.finished_on)}`:n?w(n):`Niente da fare`;return`
    <li class="pl-note">
      <span class="pl-note-title">${q(t)}${t.exam_weight?` <span class="muted">· ${t.exam_weight}% dell’esame</span>`:``}</span>
      <span class="pl-dur">${i}${t.result?` · <button type="button" class="pl-link" data-edit-result="${t.id}" aria-label="Correggi il voto di ${o(t.title)}">${R(t.result)}</button>`:``}</span>
      ${r?``:`<select data-level="${t.id}" aria-label="Livello di ${o(t.title)}">${$(m.map((e,t)=>[t,e]),t.level)}</select>
             <select data-difficulty="${t.id}" aria-label="Difficoltà di ${o(t.title)}">${$(Object.entries(c),t.difficulty)}</select>`}
      ${ht(e,t)}
    </li>`}var _t=e=>e===1?``:`, durate ${e>1?`allungate`:`accorciate`} del ${Math.round(Math.abs(e-1)*100)}% sui tuoi tempi`;function vt(t){let n=t.exams.filter(e=>e.subject_id&&e.status!==`passed`);return(t.paces.size?``:`<p class="muted pl-hint">Le durate per ora sono stime. Dopo qualche sessione avviata con «Segui il Piano», in <a href="#sessioni">Sessioni</a>, si regolano sui tuoi tempi.</p>`)+n.map(n=>{let r=t.notes.filter(e=>e.subject_id===n.subject_id),i=r.reduce((e,t)=>e+h(t),0);return`
        <section class="card pl-exam" style="${K(t,n.subject_id)}">
          <div class="pl-exam-head">
            <h2>${o(G(t,n.subject_id).name)}</h2>
          </div>
          ${r.length?`<details data-subject="${n.subject_id}" ${t.openSubjects.has(n.subject_id)?`open`:``}>
                   <summary>${r.length} note, ${w(i)} da fare in tutto</summary>
                   ${r.some(e=>e.program_level!==null)?`<p class="muted pl-hint">La teoria segue il Programma: un argomento «Studiato» diventa un ripasso veloce, uno «Padroneggiato» esce dal piano.</p>`:``}
                   ${r.some(e=>e.exam_weight!==null)?`<p class="muted pl-hint">La percentuale dice quanto un capitolo pesa nei temi d’esame: chi pesa di più viene prima e ha più esercizi. La calcola il plugin Obsidian dai PDF dei temi.</p>`:``}
                   ${Object.keys(e).map(e=>[e,r.filter(t=>t.kind===e)]).filter(([,e])=>e.length).map(([r,i])=>`<div class="pl-group"><h3>${e[r]}</h3><span class="muted">${w(i.reduce((e,t)=>e+h(t),0))} da fare${_t(le(t.paces,n.subject_id,r))}</span></div><ul class="pl-notes">${i.map(e=>gt(t,e)).join(``)}</ul>`).join(``)}
                 </details>`:`<p class="muted">Nessuna nota nel piano per questa materia.</p>`}
        </section>`}).join(``)}function yt(e,t,n){let r=()=>t.isConnected&&rt(e,t,n),a=(e,n,r)=>t.querySelectorAll(e).forEach(e=>e.addEventListener(n,()=>r(e))),o=e=>{n.queue=n.queue.then(async()=>{n.error=``;try{await e(),_e(n)}catch(e){n.error=`Errore: ${e.message}. Ricarica la pagina per vedere i dati salvati.`}r()})},s=async(e,t)=>{let r=n.notes.find(t=>t.id===e);r&&await ge(n,r,t)};Ye(t,n,{save:o,redraw:r}),Ie(t,n,o),He(t,n,{save:o,redraw:r}),Me(t,n,{save:o,redraw:r}),ke(t,n.exams,e=>o(async()=>{await e(),n.exams=await y(),await he(n),await x(n)})),a(`[data-outcome-later]`,`click`,e=>{n.askLater.add(e.closest(`[data-confirm]`).dataset.confirm),r()}),a(`[data-tab]`,`click`,e=>{n.tab=e.dataset.tab,r()});let c=(e,t)=>a(`details[data-${e}]`,`toggle`,n=>n.open?t.add(n.dataset[e]):t.delete(n.dataset[e]));c(`subject`,n.openSubjects),c(`note`,n.openNotes),c(`week`,n.openWeeks),a(`[data-done]`,`change`,e=>{let t=e.checked;o(()=>xe(n,e.dataset.done,t))}),a(`[data-recompute]`,`click`,async()=>{(!(n.planDay?.items||[]).some(e=>!e.done)||await oe(`Rifare il piano di oggi da adesso? Le voci già segnate come fatte restano.`,{ok:`Ricalcola`}))&&o(()=>x(n))});let u=(e,t)=>o(async()=>{await i(e,t),Object.assign(n.exams.find(t=>t.id===e),t),await x(n)});a(`[data-include]`,`change`,e=>u(e.dataset.include,{plan_excluded:!e.checked})),a(`[data-redo]`,`change`,e=>u(e.dataset.redo,{plan_redo:e.checked})),a(`[data-exam]`,`change`,e=>u(e.dataset.exam,{plan_excluded:!1,plan_appointment_id:e.value})),a(`[data-level]`,`change`,e=>o(()=>s(e.dataset.level,{level:Number(e.value),minutes_done:0,finished_on:null,reviews_done:0,review_on:null}))),a(`[data-difficulty]`,`change`,e=>o(()=>s(e.dataset.difficulty,{difficulty:Number(e.value)}))),a(`[data-section]`,`change`,e=>{let t=e.checked;o(()=>{let r=n.notes.find(t=>t.id===e.dataset.of);return s(r.id,l(r,Number(e.dataset.section),t))})})}export{Ze as renderPlan};