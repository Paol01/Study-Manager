import{$t as e,Dt as t,En as n,Et as r,Ft as i,Hn as a,Jn as o,On as s,Qt as c,Tn as l,Un as u,X as d,_n as f,dn as p,en as m,fn as h,gt as ee,hn as te,it as ne,ln as g,nt as re,rt as ie,st as ae,un as _,ut as v,vn as y,vt as oe}from"./index-BGncIphr.js";import{t as se}from"./confirm-CQ8vxxLT.js";import{n as ce}from"./scene-CnOH7x2a.js";import{C as le,S as ue,_ as de,b as fe,c as pe,d as me,i as he,n as ge,o as _e,s as ve,u as b,v as ye,w as be,x as xe}from"./state-DLGhhr3C.js";import{n as Se}from"./obsidian-CnmXyIRf.js";import{I as Ce,M as we,R as Te,_ as x,g as S,i as Ee,j as C,n as w,r as T,t as E,v as D,x as O,y as De}from"./program-links-sLMKMV_v.js";import{a as Oe,i as k,t as ke}from"./timetable-BNyRpE3n.js";import{n as Ae,r as je,t as Me}from"./outcome-DPJ9wIZ-.js";import{n as A,t as j}from"./format-CauW1uGo.js";import{c as Ne,i as Pe,n as Fe,r as M,t as Ie}from"./did-B9FTDWlv.js";import{n as Le,t as Re}from"./review-Bt6xq08y.js";var ze=new Set([`finale`,`correzione`]),Be=new Set([`ripasso`,`rifai`]),N=e=>new Date(e+`T12:00:00`).toLocaleDateString(`it-IT`,{weekday:`long`,day:`numeric`,month:`long`});function Ve(e,t,n){let r=y(e.exams,e.today),i=r.find(e=>e.subjectId===t.subject_id);if(!i)return[];let o=new Set(r.flatMap(e=>[e.date,a(e.date,-1)])),s=t.type===`simulazione`,c=s||Be.has(t.type)?a(e.today,1):e.today,l=[];for(let t=c;t<a(i.date,-1);t=a(t,1))t!==n&&!o.has(t)&&e.schedule.studyMinutesOn(t)&&(!s||g(e.schedule.blocksOn(t)))&&l.push(t);return l}var He=(e,t)=>`${e}|${t.type}|${t.start}|${t.note_ids[0]}`;function Ue(e,t,n){let r=t.find(e=>!e.done);if(!r||r.fresh||ze.has(r.type))return``;let i=n===e.today;if(i&&!r.id)return``;let a=He(n,r);if(r.type===`mescolate`)return i?`<button type="button" class="pl-link pl-move-open" data-not-today="${o(a)}">Non oggi</button>`:``;let s=e.moving===a,c=`<button type="button" class="pl-link pl-move-open" data-move="${o(a)}" aria-expanded="${s}">Sposta</button>`;if(!s)return c;let l=Ve(e,r,n);return`
    ${c}
    <div class="pl-move">
      ${i&&r.type!==`simulazione`?`<button type="button" class="ghost" data-not-today="${o(a)}">Non oggi</button>`:``}
      ${l.length?`<label>${i?`oppure`:`Fallo`} <select data-move-day aria-label="Giorno">${l.map(t=>`<option value="${t}">${t===e.today?`oggi`:N(t)}</option>`).join(``)}</select></label>
             <button type="button" class="ghost" data-move-to="${o(a)}">Sposta qui</button>`:`<span class="muted">Non ci sono altri giorni liberi prima dell’esame.</span>`}
      ${We(e,t,n)}
    </div>`}function We(e,t,n){let r=new Set(t.flatMap(e=>e.note_ids)),i=n===e.today?e.planDay.items:e.rest.days.find(e=>e.day===n)?.items||[],a=O(i.filter(e=>!e.done&&e.type===`teoria`)).filter(e=>!e.some(e=>t.includes(e))&&e.some(e=>r.has(e.note_ids[0])));return t[0].type!==`teoria`||!a.length?``:`<span class="muted">Con questa si spostano anche: ${a.map(t=>o(Ee(e,t))).join(` · `)}, che stanno nelle stesse note.</span>`}function Ge(e,t){let n=(e.planDay?.items||[]).filter(e=>!e.done),r=new Map;for(let{noteId:e,title:i}of t){let t=n.find(t=>t.note_ids[0]===e&&t.topics?.some(e=>e.title===i)),a=t?`oggi alle ${S(t.start)}`:`fra le cose in più di oggi, perché le ore di studio sono finite`;r.set(a,[...r.get(a)||[],`«${o(i)}»`])}return`${[...r].map(([e,t])=>`${t.join(`, `)}: ${e}`).join(`; `)}.`}function P(e,{item:t,title:n,day:r,topics:i}){if(i?.length)return[Ge(e,i),t&&P(e,{item:t,title:n,day:r})].filter(Boolean).join(` `);let a=`«${o(n)}»`,s=e=>!e.done&&e.type===t.type&&e.note_ids.some(e=>t.note_ids.includes(e));if(t.type===`mescolate`)return`Per oggi niente carte mescolate.`;if(r===e.today){let t=e.planDay?.items.find(s);return t?`${a}: oggi alle ${S(t.start)}.`:`${a}: aggiunto a oggi fra le cose in più, perché le ore di studio sono finite.`}let c=e.rest.days.find(e=>(!r||e.day>=r)&&e.items.some(s));return c?!r||c.day===r?`${a}: ${r?`spostato a`:`non è più oggi, torna`} ${N(c.day)}.`:`${a}: ${N(r)} non c’è più posto, quindi si fa ${N(c.day)}.`:`${a}: non è più nel piano, perché non c’è posto prima dell’esame.`}function Ke(e){return e.moved?`
    <p class="card pl-moved" role="status"><span>${P(e,e.moved)} Il resto del piano si è riordinato.</span>
      ${e.moved.before?`<button type="button" class="ghost" data-undo-move>Annulla</button>`:``}</p>`:``}function qe(e,t,{save:n,redraw:r}){let i=(t,n)=>e.querySelectorAll(t).forEach(e=>e.addEventListener(`click`,()=>n(e))),a=e=>{let n=e.split(`|`)[0],r=n===t.today?t.planDay.items:t.rest.days.find(e=>e.day===n).items,i=r.find(t=>He(n,t)===e);return O(r.filter(e=>!e.done)).find(e=>e.includes(i))},o=(e,r)=>{let i=a(e),o={...i[0],note_ids:[...new Set(i.flatMap(e=>e.note_ids))]},s=Ee(t,i);t.moving=null,t.moved=null,n(async()=>{let e=[];if(r===t.today)for(let n of o.note_ids)e=[...e,...await ge(t,t.notes.find(e=>e.id===n))];else e=await _e(t,o,r);t.moved={item:o,title:s,day:r,before:e}})};i(`[data-move]`,n=>{t.moving=t.moving===n.dataset.move?null:n.dataset.move,r(),e.querySelector(`[data-move="${CSS.escape(n.dataset.move)}"]`)?.focus()}),i(`[data-not-today]`,e=>o(e.dataset.notToday,null)),i(`[data-move-to]`,t=>o(t.dataset.moveTo,e.querySelector(`[data-move-day]`).value)),i(`[data-undo-move]`,()=>{let{before:e}=t.moved;t.moved=null,n(()=>le(t,e))})}var F=e=>e.toLocaleString(`it-IT`,{maximumFractionDigits:2}),I=({score:e,max:t})=>`${F(e)}/${F(t)}`,L=(e,t)=>e.notes.filter(e=>e.subject_id===t&&e.result).sort((e,t)=>e.result.day.localeCompare(t.result.day)||e.position-t.position);function Je(e,t){let n=L(e,t);return n.length?`<p class="pl-meta">Simulazioni: ${n.map(e=>I(e.result)).join(`, `)}</p>`:``}function Ye(e){let t=te(e.notes).filter(t=>!e.askLater.has(t.id)),n=e.notes.find(t=>t.id===e.editResult);return(n?[n]:t).map(t=>Xe(e,t)).join(``)}function Xe(e,t){let{name:n,color:r}=e.subjects.get(t.subject_id)||{name:`Materia`,color:`#888`},i=t.result?.max??L(e,t.subject_id).at(-1)?.result.max??``,a=e.notes.filter(e=>e.subject_id===t.subject_id&&e.kind===`teoria`);return`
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
    </form>`}function Ze(e,t,{save:n,redraw:r}){e.querySelectorAll(`[data-result]`).forEach(e=>{let i=t.notes.find(t=>t.id===e.dataset.result);e.max.addEventListener(`input`,()=>e.score.setCustomValidity(``)),e.score.addEventListener(`input`,()=>e.score.setCustomValidity(``)),e.addEventListener(`submit`,r=>{r.preventDefault();let a=new FormData(e),o={score:Number(a.get(`score`)),max:Number(a.get(`max`)),weak:a.getAll(`weak`)};if(o.score>o.max)return e.score.setCustomValidity(`I punti superano il massimo.`),e.score.reportValidity();n(async()=>{await ye(t,i,o),t.editResult=null})}),e.querySelector(`[data-result-later]`).addEventListener(`click`,()=>{t.askLater.add(i.id),t.editResult=null,r()})}),e.querySelectorAll(`[data-edit-result]`).forEach(n=>n.addEventListener(`click`,()=>{t.editResult=n.dataset.editResult,r(),e.querySelector(`[data-result]`)?.scrollIntoView({block:`center`})}))}var Qe=[[`today`,`Oggi`],[`calendar`,`Calendario`],[`notes`,`Argomenti`]],R=6,z=(e,t)=>new Date(e+`T12:00:00`).toLocaleDateString(`it-IT`,t),B=e=>z(e,{weekday:`long`,day:`numeric`,month:`long`}),V=e=>z(e,{day:`numeric`,month:`short`});async function $e(e){e.innerHTML=`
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
  `;let n=e.querySelector(`#pl-status`),i=e.querySelector(`#pl-body`);try{let e=u(),[o,s,c,l,f,p,m,h,te]=await Promise.all([ee(),v(),ie(),ne(),t(),r(),d(e),re(),ae()]),g=await oe([...new Set(o.map(e=>e.subject_id))]);if(!i.isConnected)return;let _=await pe({today:e,notes:o,exams:s,subjects:new Map(c.map(e=>[e.id,e])),schedule:ke({blocks:l,plan:f,days:p,events:te}),planDay:m,items:h,programNotes:g});if(!i.isConnected)return;W(n,i,Object.assign(_,{tab:`today`,askLater:new Set,editResult:null,openSubjects:new Set,openNotes:new Set,openWeeks:new Set([k(e),k(a(e,7))]),moving:null,moved:null,did:null,pastOpen:!1,error:``,queue:Promise.resolve()}))}catch(e){n.textContent=`Errore: `+(e.message||String(e))}}function et({share:e,missing:t},n){let r=n.filter(n=>!n.missing&&(t||n.share>e)),i=r.filter((e,t)=>e.share>(r[t-1]?.share??-1));if(!i.length)return``;let a=e=>e.share===100?`tutto`:e.share?`${U(e.share)} degli esercizi`:`solo la teoria`;return` Studiando di più ogni giorno: con ${i.map(e=>`${j(e.minutes)} entra ${a(e)}`).join(`, con `)}.`}function H({hours:e}){return!e||e.share===1?``:` Negli ultimi giorni hai studiato in media ${j(e.real)} su ${j(e.planned)}: da domani il piano conta su circa ${U(Math.round(e.share*100))} delle ore, il resto è negli extra.`}var U=e=>`${[8,11].includes(e)||e>=80&&e<90?`l’`:`il `}${e}%`;function tt(e){let t=y(e.exams,e.today);if(!e.notes.length)return`Non ci sono ancora note da studiare nel piano.`;if(!t.length)return`Nessun esame nel piano: scegli qui sotto quali programmare.`;let{share:n,missing:r,cut:i,unplaced:o}=e.rest,s=Oe(k(e.today),a(t.at(-1).date,-1)).find(t=>t>e.today&&!e.schedule.weekIdOn(t)),c=s?` Attenzione: l’Orario è vuoto nella settimana ${A(s)}.`:o.length?` ${o.length===1?`Una simulazione non trova`:`${o.length} simulazioni non trovano`} un blocco di 3 ore libero.`:``,l=`${s?``:et(e.rest,e.moreTime)}${H(e)}`;return r?`Le ore non bastano per tutto: il piano fa stare il possibile, prima la teoria.${l}${c}`:n<100?`Entra tutta la teoria e ${U(n)} degli esercizi: ne restano fuori ${j(i)}.${l}${c}`:`Entra tutto, esercizi compresi.${H(e)}${c}`}function nt(e,t){let n=t.subject_id,{shares:r,missingTheory:i,unplaced:a}=e.rest;if(!e.notes.some(e=>e.subject_id===n))return`Nessun argomento caricato: per ora non c’è niente da programmare`;if(!r.has(n))return`Nel piano`;let o=i.get(n)||0,s=r.get(n),c=a.filter(e=>e.subject_id===n).length,l=o?`Restano fuori ${j(o)} di teoria e gli esercizi`:s===100?`Entra tutto`:s?`Tutta la teoria e ${U(s)} degli esercizi`:`Solo la teoria, senza esercizi`;return c?`${l}; ${c===1?`1 simulazione fuori`:`${c} simulazioni fuori`}`:l}function rt(e){let t=e.exams.filter(e=>e.subject_id&&e.status!==`passed`);return t.length?`
    <section class="card pl-choose">
      <h2>Esami da programmare</h2>
      <ul>
        ${t.map(t=>{let n=_(t,e.today),r=f(t,e.today),i=r||n.find(e=>e.id===t.plan_appointment_id)||n[0],a=o(G(e,t.subject_id).name);return`
              <li class="${r?``:`is-off`}" style="${K(e,t.subject_id)}">
                <label class="pl-pick"><input type="checkbox" data-include="${t.id}" ${r?`checked`:``} ${n.length?``:`disabled`} /><strong>${a}</strong></label>
                ${n.length?`<select data-exam="${t.id}" aria-label="Appello di ${a}">${$(n.map(e=>[e.id,`${e.label||`Appello`}, ${V(e.exam_date)}`]),i.id)}</select>`:`<a href="#esami">Aggiungi un appello</a>`}
                ${r?`<label class="pl-redo"><input type="checkbox" data-redo="${t.id}" ${t.plan_redo===!1?``:`checked`} />Rifai gli esercizi</label>`:``}
                <span class="muted">${r?nt(e,t):n.length?`Fuori dal piano`:`Nessun appello in programma`}</span>
              </li>`}).join(``)}
      </ul>
    </section>`:``}function W(e,t,n){e.textContent=tt(n),ce(`piano`,n),t.innerHTML=`
    ${n.error?`<p class="muted tt-err" role="alert">${o(n.error)}</p>`:``}
    ${je(n.exams,n.today).filter(({exam:e,appt:t})=>!e.plan_excluded&&!n.askLater.has(t.id)).map(e=>Ae(e,{later:!0})).join(``)}
    ${Ye(n)}
    ${Ke(n)}
    ${Pe(n)}
    ${rt(n)}
    <div class="tt-tabs" role="group" aria-label="Vista del piano">
      ${Qe.map(([e,t])=>`<button type="button" class="ghost tt-tab${n.tab===e?` active`:``}" data-tab="${e}" aria-pressed="${n.tab===e}">${t}</button>`).join(``)}
    </div>
    ${n.tab===`today`?ft(n):n.tab===`calendar`?mt(n):yt(n)}
  `,bt(e,t,n)}var G=(e,t)=>e.subjects.get(t)||{name:`Materia`,color:`#888`},K=(e,t)=>`--subj:${o(G(e,t).color||`#888`)}`;function q(e,t=e.title,n=``){return`<a href="${o(Se(e.vault_path,n))}" title="Apri in Obsidian">${o(t)}</a>`}var J=(e,t)=>t.note_ids.map(t=>e.notes.find(e=>e.id===t)).filter(Boolean);function Y(e,t){let[n]=t;if(n.type===`correzione`)return`Rivedi gli errori e scrivi il voto`;let r=J(e,n);if(n.type===`finale`){let e=`Formule, errori tipici e correzioni delle simulazioni`;return r.length?`${e}: ${r.map(e=>q(e)).join(` · `)}`:e}if([`ripasso`,`mescolate`,`rifai`].includes(n.type))return Le(e,n)+(T(e,t)?.all?``:w(e,r));if(!r.length)return``;let i=e=>c&&n.type!==`teoria`?`${q(r[0])}${e?`: ${e}`:``}`:e,a=C(t)?t.map(t=>it(e,[t])):[it(e,t)],o=a.flatMap(e=>e.links),s=o.length&&a.every(e=>e.review)?`Ripasso veloce: `:``,c=T(e,t),l=n.type===`teoria`&&o.length?t.filter(e=>e.type!==`teoria`):t,u=l.length?w(e,c?.all?[]:[...new Set(l.flatMap(t=>J(e,t)))]):``;if(o.length<=7)return s+i(E(e,o,!!c))+u;let d=o.slice(R);return`${s}${i(E(e,o.slice(0,R),!!c))}<details class="pl-more"><summary>e altri ${d.length} argomenti</summary>${E(e,d,!!c)}</details>${u}`}function it(e,t){let[n]=J(e,t[0]);if(!n)return{links:[],review:!1};let r=new Map;for(let e of t.flatMap(e=>e.topics||[]))r.has(e.title)||r.set(e.title,e);let i=[...r.values()].every(e=>e.review),a=[...r.values()].map(e=>{let{title:t,again:r}=e,a=s(n).find(e=>e.title===t),o=q(n,t,a?.anchor??t);return{id:a?.id,html:o+(r?` (continua)`:``)+(we(e)?` (in corso)`:``)+(e.review&&!i?` (ripasso)`:``)}});return{links:a,review:i&&a.length>0}}function X(e,t){let[n]=t,r=T(e,t);if(r)return r.html;if(x(n))return De(n);let[i]=J(e,n);return i?q(i):`Nota eliminata`}function at(e){let t=[];for(let n of O(e)){if(n.length>1){t.push(n);continue}let[e]=n,r=t.at(-1)&&!C(t.at(-1))?t.at(-1)[0]:null;r&&r.type===e.type&&r.subject_id===e.subject_id&&r.note_ids.join()===e.note_ids.join()?t.at(-1).push(e):t.push([e])}return t}function ot(t,n,r){let[i]=n,a=J(t,i).some(e=>e.plan_pin&&e.plan_from<=r&&e.kind===i.type),s=x(i)?``:`${[...new Set(n.map(t=>e[t.type]))].join(`, `)} · `;return`<span class="pl-subject">${o(G(t,i.subject_id).name)}</span> · ${s}${j(D(n))}${a?` · scelto da te`:``}`}function st(e,t,n,r){return`
    <li class="pl-act${t.every(e=>e.done)?` is-done`:``}" style="${K(e,t[0].subject_id)}">
      <h3>${X(e,t)}</h3>
      <p class="pl-meta">${ot(e,t,n)}</p>
      ${Ue(e,t,n)}
      <ul class="pl-rows">${Ce(t).map(t=>{let{start:n,end:i}=Te(t),a=t.every(e=>e.done),o=`${S(n)}–${S(i)}`;return`
            <li class="pl-row${a?` is-done`:``}">
              ${r?`<label class="pl-time"><input type="checkbox" data-done="${t.map(e=>e.id).join()}" ${a?`checked`:``} aria-label="Fatto dalle ${S(n)} alle ${S(i)}" />${o}</label>`:`<span class="pl-time">${o}</span>`}
              <div class="pl-topics">${Y(e,t)}</div>
            </li>`}).join(``)}</ul>
      ${r?Fe(e,t,n):``}
    </li>`}function ct(e,t,n,{title:r,checkable:i=!1,note:a=``,foot:o=``,extra:s=``}){let c=i?D((e.planDay?.extras||[]).filter(e=>e.done)):0,l=D(t.filter(e=>e.done))+c,u=i?xe(e,n):0,d=Math.min(l,u),f=j(D(t)+c-(i?l-d:0));return`
    <section class="card pl-day">
      <div class="pl-day-head">
        <h2>${r}</h2>
        ${t.length||c?`<span class="muted">${i?`${j(d)} fatte su ${f}`:f}</span>`:``}
      </div>
      ${i&&Math.abs(u-d)>=5?`<p class="muted">In tutto oggi hai studiato ${j(u)}, fra Piano e timer.</p>`:``}
      ${a}
      ${t.length?`<ul class="pl-acts">${at(t).map(t=>st(e,t,n,i)).join(``)}</ul>`:``}
      ${o}
      ${s}
    </section>`}function Z(t,n,r=!1){return n?.length?`
    <div class="pl-extra">
      <div class="pl-extra-head"><h3>In più, per arrivare al 100%</h3><span>${j(D(n))}</span></div>
      ${r?`<p class="muted">Solo se ti avanza tempo: quello che non fai si divide nei giorni dopo.</p>`:``}
      <ul>${n.map(n=>{let i=`<strong>${X(t,[n])}</strong> <span class="pl-meta">${o(G(t,n.subject_id).name)} · ${e[n.type]} · ${j(D([n]))}</span>`,a=Y(t,[n]);return`
            <li class="${n.done?`is-done`:``}">
              ${r?`<input type="checkbox" data-done="${n.id}" ${n.done?`checked`:``} aria-label="Fatto in più" />`:``}
              <div>${i}${a?`<div class="pl-topics">${a}</div>`:``}</div>
            </li>`}).join(``)}</ul>
    </div>`:``}function lt(e){let t=[...e.extras.keys()].filter(t=>t>e.today).sort()[0];return t?`<p class="muted pl-extra-none">Gli extra per arrivare al 100% cominciano ${B(t)}.</p>`:``}function ut(e,t){let n=Math.round((new Date(t+`T12:00:00`)-new Date(e.today+`T12:00:00`))/864e5);return n===1?`domani`:`tra ${n} giorni`}function Q(e){let t=y(e.exams,e.today);return t.length?`
    <section class="card pl-exams">
      <h2>Esami</h2>
      ${t.map(t=>{let n=e.notes.filter(e=>e.subject_id===t.subjectId).reduce((e,t)=>e+h(t),0),{total:r,today:i}=fe(e,t.subjectId),a=r?`${j(r)} studiate in tutto${i?`, ${j(i)} oggi`:``} · `:``,s=r+n?Math.round(r/(r+n)*100):100;return`
            <div class="pl-goal" style="${K(e,t.subjectId)}">
              <div class="pl-goal-head"><strong>${o(G(e,t.subjectId).name)}</strong><span>${ut(e,t.date)}</span></div>
              <div class="pl-bar" role="img" aria-label="Studiato il ${s}%"><i style="width:${s}%"></i></div>
              <p class="pl-meta">${V(t.date)} · ${a}${j(n)} da fare</p>
              ${Je(e,t.subjectId)}
            </div>`}).join(``)}
    </section>`:``}var dt=`<p>Oggi è vacanza: lo studio passa agli altri giorni. Per studiare lo stesso, togli la vacanza dal calendario della <a href="#home">Home</a>.</p>`;function ft(e){let t=e.planDay?.items||[],n=e.rest.days.find(e=>e.items.length),r=e.exams.find(t=>(t.exam_appointments||[]).some(n=>n.exam_date===e.today&&n.outcome===`scheduled`&&!t.plan_excluded)),i=e.schedule.isHoliday(e.today),a=r?`<p><strong>Oggi hai l’esame di ${o(r.title)}.</strong></p>`:``,s=n?Z(e,e.extras.get(n.day)):``,c=n?ct(e,n.items,n.day,{title:B(n.day),extra:s}):``,l=e.planDay?.extras||[],u=t.some(e=>!e.done&&e.end<=ve()),d=`<button type="button" class="ghost" data-recompute>${t.length?`Ricalcola da adesso`:`Controlla di nuovo`}</button>`;return t.length?`
    <div class="pl-cols">
      <div>
        ${ct(e,t,e.today,{title:B(e.today),checkable:!0,note:a+(i?dt:``),foot:i?M(e,e.today):`${M(e,e.today)}<div class="pl-foot"><span class="muted">${u?`Per spostare più avanti le voci già passate, ricalcola.`:`Quello che non spunti torna nei prossimi giorni.`}</span>${d}</div>`,extra:Z(e,l,!0)||lt(e)})}
        ${n?`<section class="card pl-next"><div class="pl-day-head"><h2>${B(n.day)}</h2><span class="muted">${j(D(n.items))}</span></div>${pt(e,n.items,n.day)}${s}</section>`:``}
      </div>
      <aside>
        ${Q(e)}
      </aside>
    </div>`:`
      <div class="pl-cols">
        <div>
          <section class="card pl-rest">
            ${a}
            ${i?dt:`<p>Per il resto di oggi non c’è niente nel piano. Le ore di studio vengono dall’<a href="#orario">Orario</a>.</p>${d}`}
            ${M(e,e.today)}
          </section>
          ${l.length?`<section class="card">${Z(e,l,!0)}</section>`:``}
          ${c}
        </div>
        <aside>${Q(e)}</aside>
      </div>`}function pt(e,t,n){return`<ul class="pl-brief">${at(t).map(t=>`
        <li class="pl-act" style="${K(e,t[0].subject_id)}">
          <h4>${X(e,t)}</h4>
          <p class="pl-meta">${S(t[0].start)}–${S(t.at(-1).end)} · ${ot(e,t,n)}</p>
          ${Ue(e,t,n)}
          <div class="pl-topics">${Y(e,t)}</div>
        </li>`).join(``)}</ul>`}function mt(e){let{days:t}=e.rest;if(!t.length)return Ne(e)+`<p class="muted">Non ci sono giorni da programmare.</p>`;let n=new Map;for(let t of y(e.exams,e.today))n.set(t.date,[...n.get(t.date)||[],G(e,t.subjectId).name]);let r=new Map(t.map(e=>[e.day,e.items])),i=[...n.keys()].at(-1);i&&!r.has(i)&&r.set(i,[]);let a=new Map;for(let[e,t]of r){let r=k(e);a.set(r,[...a.get(r)||[],{day:e,items:t,exam:n.get(e)}])}return Ne(e)+[...a].map(([t,n])=>{let r=n.flatMap(e=>e.exam||[]);return`
        <details class="card pl-week" data-week="${t}" ${e.openWeeks.has(t)?`open`:``}>
          <summary><h2>${A(t)}</h2><span class="muted">${j(n.reduce((e,t)=>e+D(t.items),0))}${r.length?` · Esame: ${o(r.join(`, `))}`:``}</span></summary>
          ${n.map(({day:t,items:n,exam:r})=>`
                <div class="pl-date${r?` is-exam`:``}">
                  <div class="pl-date-head"><h3>${z(t,{weekday:`long`})} ${Number(t.slice(8))}</h3>${n.length?`<span class="muted">${j(D(n))}</span>`:``}</div>
                  ${r?`<p><strong>Esame: ${o(r.join(`, `))}</strong></p>`:n.length?pt(e,n,t)+Z(e,e.extras.get(t)):`<p class="muted">${e.schedule.isHoliday(t)?`Vacanza`:`Libero`}</p>`}
                </div>`).join(``)}
        </details>`}).join(``)}function $(e,t){return e.map(([e,n])=>`<option value="${o(e)}" ${String(e)===String(t)?`selected`:``}>${o(n)}</option>`).join(``)}function ht(e){if(e.known)return``;let t=e.missing===0?`già pronto`:e.part>=1?`studiato`:e.part>0?`iniziato`:p(e)?`solo ripasso`:``;return t&&` <span class="muted">(${t})</span>`}function gt(e,t){let r=n(t);if(!r.length)return``;let i=e=>e.missing===0,a=r.filter(e=>e.known||i(e)).length;return`
    <details class="pl-secs" data-note="${t.id}" ${e.openNotes.has(t.id)?`open`:``}>
      <summary>${r.length===1?`1 sotto-argomento`:`${r.length} sotto-argomenti`}${a?`, ${a} che sai già`:``}</summary>
      <p class="muted">Spunta quelli che sai già: escono dal piano.</p>
      <ul>${r.map((e,n)=>`
            <li><label><input type="checkbox" data-section="${n}" data-of="${t.id}" ${e.known||i(e)?`checked`:``} ${i(e)&&!e.known?`disabled`:``} />
              <span>${o(e.title)}${ht(e)}</span></label></li>`).join(``)}</ul>
    </details>`}function _t(e,t){let n=h(t),r=t.kind===`simulazione`,i=t.outside?`Non è nel Programma`:t.finished_on?`Fatto il ${V(t.finished_on)}`:n?j(n):`Niente da fare`;return`
    <li class="pl-note">
      <span class="pl-note-title">${q(t)}${t.exam_weight?` <span class="muted">· ${t.exam_weight}% dell’esame</span>`:``}</span>
      <span class="pl-dur">${i}${t.result?` · <button type="button" class="pl-link" data-edit-result="${t.id}" aria-label="Correggi il voto di ${o(t.title)}">${I(t.result)}</button>`:``}</span>
      ${r?``:`<select data-level="${t.id}" aria-label="Livello di ${o(t.title)}">${$(m.map((e,t)=>[t,e]),t.level)}</select>
             <select data-difficulty="${t.id}" aria-label="Difficoltà di ${o(t.title)}">${$(Object.entries(c),t.difficulty)}</select>`}
      ${gt(e,t)}
    </li>`}var vt=e=>e===1?``:`, durate ${e>1?`allungate`:`accorciate`} del ${Math.round(Math.abs(e-1)*100)}% sui tuoi tempi`;function yt(t){let n=t.exams.filter(e=>e.subject_id&&e.status!==`passed`);return(t.paces.size?``:`<p class="muted pl-hint">Le durate per ora sono stime. Dopo qualche sessione avviata con «Segui il Piano», in <a href="#sessioni">Sessioni</a>, si regolano sui tuoi tempi.</p>`)+n.map(n=>{let r=t.notes.filter(e=>e.subject_id===n.subject_id),i=r.reduce((e,t)=>e+h(t),0);return`
        <section class="card pl-exam" style="${K(t,n.subject_id)}">
          <div class="pl-exam-head">
            <h2>${o(G(t,n.subject_id).name)}</h2>
          </div>
          ${r.length?`<details data-subject="${n.subject_id}" ${t.openSubjects.has(n.subject_id)?`open`:``}>
                   <summary>${r.length} note, ${j(i)} da fare in tutto</summary>
                   ${r.some(e=>e.program_level!==null)?`<p class="muted pl-hint">La teoria segue il Programma: un argomento «Studiato» diventa un ripasso veloce, uno «Padroneggiato» esce dal piano.</p>`:``}
                   ${r.some(e=>e.exam_weight!==null)?`<p class="muted pl-hint">La percentuale dice quanto un capitolo pesa nei temi d’esame: chi pesa di più viene prima e ha più esercizi. La calcola il plugin Obsidian dai PDF dei temi.</p>`:``}
                   ${Object.keys(e).map(e=>[e,r.filter(t=>t.kind===e)]).filter(([,e])=>e.length).map(([r,i])=>`<div class="pl-group"><h3>${e[r]}</h3><span class="muted">${j(i.reduce((e,t)=>e+h(t),0))} da fare${vt(be(t.paces,n.subject_id,r))}</span></div><ul class="pl-notes">${i.map(e=>_t(t,e)).join(``)}</ul>`).join(``)}
                 </details>`:`<p class="muted">Nessuna nota nel piano per questa materia.</p>`}
        </section>`}).join(``)}function bt(e,t,n){let r=()=>t.isConnected&&W(e,t,n),a=(e,n,r)=>t.querySelectorAll(e).forEach(e=>e.addEventListener(n,()=>r(e))),o=e=>{n.queue=n.queue.then(async()=>{n.error=``;try{await e(),he(n)}catch(e){n.error=`Errore: ${e.message}. Ricarica la pagina per vedere i dati salvati.`}r()})},s=async(e,t)=>{let r=n.notes.find(t=>t.id===e);r&&await de(n,r,t)};Ze(t,n,{save:o,redraw:r}),Re(t,n,o),qe(t,n,{save:o,redraw:r}),Ie(t,n,{save:o,redraw:r}),Me(t,n.exams,e=>o(async()=>{await e(),n.exams=await v(),await me(n),await b(n)})),a(`[data-outcome-later]`,`click`,e=>{n.askLater.add(e.closest(`[data-confirm]`).dataset.confirm),r()}),a(`[data-tab]`,`click`,e=>{n.tab=e.dataset.tab,r()});let c=(e,t)=>a(`details[data-${e}]`,`toggle`,n=>n.open?t.add(n.dataset[e]):t.delete(n.dataset[e]));c(`subject`,n.openSubjects),c(`note`,n.openNotes),c(`week`,n.openWeeks),a(`[data-done]`,`change`,e=>{let t=e.checked;o(()=>ue(n,e.dataset.done.split(`,`),t))}),a(`[data-recompute]`,`click`,async()=>{(!(n.planDay?.items||[]).some(e=>!e.done)||await se(`Rifare il piano di oggi da adesso? Le voci già segnate come fatte restano.`,{ok:`Ricalcola`}))&&o(()=>b(n))});let u=(e,t)=>o(async()=>{await i(e,t),Object.assign(n.exams.find(t=>t.id===e),t),await b(n)});a(`[data-include]`,`change`,e=>u(e.dataset.include,{plan_excluded:!e.checked})),a(`[data-redo]`,`change`,e=>u(e.dataset.redo,{plan_redo:e.checked})),a(`[data-exam]`,`change`,e=>u(e.dataset.exam,{plan_excluded:!1,plan_appointment_id:e.value})),a(`[data-level]`,`change`,e=>o(()=>s(e.dataset.level,{level:Number(e.value),minutes_done:0,finished_on:null,reviews_done:0,review_on:null}))),a(`[data-difficulty]`,`change`,e=>o(()=>s(e.dataset.difficulty,{difficulty:Number(e.value)}))),a(`[data-section]`,`change`,e=>{let t=e.checked;o(()=>{let r=n.notes.find(t=>t.id===e.dataset.of);return s(r.id,l(r,Number(e.dataset.section),t))})})}export{$e as renderPlan};