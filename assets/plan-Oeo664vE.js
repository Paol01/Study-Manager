import{$t as e,Bn as t,Et as n,Fn as r,Pn as i,Pt as a,Qt as o,Tt as s,X as c,Zt as l,_t as u,an as d,bn as f,cn as p,dn as m,fn as h,ht as ee,it as te,nt as ne,on as g,rt as re,sn as _,st as ie,un as ae,ut as v,vn as y,yn as oe}from"./index-DiT_X4GX.js";import{t as se}from"./confirm-4lrRyYa9.js";import{n as ce}from"./scene-CnOH7x2a.js";import{a as le,c as b,d as ue,f as de,i as fe,l as pe,m as me,n as x,o as he,p as ge,r as _e,u as ve}from"./state-C-v1kV7L.js";import{n as ye}from"./obsidian-DHUaQ9iF.js";import{n as S,o as C,r as be,s as xe,t as w}from"./format-KCJd8dN0.js";import{n as Se,r as Ce,t as we}from"./outcome-lYh_X8hW.js";import{a as Te,i as T,n as E,r as Ee,t as D}from"./format-B8Z1xuHM.js";import{n as De,t as Oe}from"./review-Dlk3pavJ.js";var ke=new Set([`finale`,`correzione`]),Ae=new Set([`ripasso`,`rifai`]),O=e=>new Date(e+`T12:00:00`).toLocaleDateString(`it-IT`,{weekday:`long`,day:`numeric`,month:`long`});function je(e,t,n){let r=h(e.exams,e.today),a=r.find(e=>e.subjectId===t.subject_id);if(!a)return[];let o=new Set(r.flatMap(e=>[e.date,i(e.date,-1)])),s=t.type===`simulazione`,c=s||Ae.has(t.type)?i(e.today,1):e.today,l=[];for(let t=c;t<i(a.date,-1);t=i(t,1))t!==n&&!o.has(t)&&e.schedule.studyMinutesOn(t)&&(!s||d(e.schedule.blocksOn(t)))&&l.push(t);return l}var k=(e,t)=>`${e}|${t.type}|${t.start}|${t.note_ids[0]}`;function A(e,n,r){let i=n.find(e=>!e.done);if(!i||i.fresh||ke.has(i.type))return``;let a=r===e.today;if(a&&!i.id)return``;let o=k(r,i);if(i.type===`mescolate`)return a?`<button type="button" class="pl-link pl-move-open" data-not-today="${t(o)}">Non oggi</button>`:``;let s=e.moving===o,c=`<button type="button" class="pl-link pl-move-open" data-move="${t(o)}" aria-expanded="${s}">Sposta</button>`;if(!s)return c;let l=je(e,i,r);return`
    ${c}
    <div class="pl-move">
      ${a&&i.type!==`simulazione`?`<button type="button" class="ghost" data-not-today="${t(o)}">Non oggi</button>`:``}
      ${l.length?`<label>${a?`oppure`:`Fallo`} <select data-move-day aria-label="Giorno">${l.map(t=>`<option value="${t}">${t===e.today?`oggi`:O(t)}</option>`).join(``)}</select></label>
             <button type="button" class="ghost" data-move-to="${t(o)}">Sposta qui</button>`:`<span class="muted">Non ci sono altri giorni liberi prima dell’esame.</span>`}
    </div>`}function j(e){let n=new Set((e.planDay?.items||[]).filter(e=>!e.done).flatMap(e=>e.note_ids)),r=h(e.exams,e.today).map(({subjectId:t})=>({name:e.subjects.get(t)?.name||`Materia`,notes:e.notes.filter(e=>e.subject_id===t&&e.kind!==`simulazione`&&!n.has(e.id)&&p(e)>0)})).filter(e=>e.notes.length);return r.length?`
    <div class="pl-add">
      <label>Aggiungi a oggi <select data-add-note><option value="">Scegli un argomento…</option>${r.map(e=>`<optgroup label="${t(e.name)}">${e.notes.map(e=>`<option value="${e.id}">${t(e.title)}</option>`).join(``)}</optgroup>`).join(``)}</select></label>
      <button type="button" class="ghost" data-add>Aggiungi</button>
    </div>`:``}function Me(e,{item:n,title:r,day:i}){let a=`«${t(r)}»`,o=e=>!e.done&&e.type===n.type&&e.note_ids.some(e=>n.note_ids.includes(e));if(n.type===`mescolate`)return`Per oggi niente carte mescolate.`;if(i===e.today){let t=e.planDay?.items.find(o);return t?`${a}: oggi alle ${D(t.start)}.`:`${a}: aggiunto a oggi fra le cose in più, perché le ore di studio sono finite.`}let s=e.rest.days.find(e=>(!i||e.day>=i)&&e.items.some(o));return s?!i||s.day===i?`${a}: ${i?`spostato a`:`non è più oggi, torna`} ${O(s.day)}.`:`${a}: ${O(i)} non c’è più posto, quindi si fa ${O(s.day)}.`:`${a}: non è più nel piano, perché non c’è posto prima dell’esame.`}function Ne(e){return e.moved?`
    <p class="card pl-moved" role="status"><span>${Me(e,e.moved)} Il resto del piano si è riordinato.</span>
      ${e.moved.before?`<button type="button" class="ghost" data-undo-move>Annulla</button>`:``}</p>`:``}function Pe(e,t,{save:n,redraw:r}){let i=(t,n)=>e.querySelectorAll(t).forEach(e=>e.addEventListener(`click`,()=>n(e))),a=e=>{let n=e.split(`|`)[0];return(n===t.today?t.planDay.items:t.rest.days.find(e=>e.day===n).items).find(t=>k(n,t)===e)},o=(e,r)=>{let i=a(e),o=Ee(t.notes,i);t.moving=null,t.moved=null,n(async()=>{let e=t.notes.find(e=>e.id===i.note_ids[0]),n=r===t.today?await x(t,e):await fe(t,i,r);t.moved={item:i,title:o,day:r,before:n}})};i(`[data-move]`,n=>{t.moving=t.moving===n.dataset.move?null:n.dataset.move,r(),e.querySelector(`[data-move="${CSS.escape(n.dataset.move)}"]`)?.focus()}),i(`[data-not-today]`,e=>o(e.dataset.notToday,null)),i(`[data-move-to]`,t=>o(t.dataset.moveTo,e.querySelector(`[data-move-day]`).value)),i(`[data-add]`,()=>{let r=t.notes.find(t=>t.id===e.querySelector(`[data-add-note]`).value);r&&(t.moved=null,n(async()=>{let e=await x(t,r);t.moved={item:{type:r.kind,note_ids:[r.id]},title:r.title,day:t.today,before:e}}))}),i(`[data-undo-move]`,()=>{let{before:e}=t.moved;t.moved=null,n(()=>ge(t,e))})}var Fe=e=>e.toLocaleString(`it-IT`,{maximumFractionDigits:2}),M=({score:e,max:t})=>`${Fe(e)}/${Fe(t)}`,N=(e,t)=>e.notes.filter(e=>e.subject_id===t&&e.result).sort((e,t)=>e.result.day.localeCompare(t.result.day)||e.position-t.position);function Ie(e,t){let n=N(e,t);return n.length?`<p class="pl-meta">Simulazioni: ${n.map(e=>M(e.result)).join(`, `)}</p>`:``}function Le(e){let t=ae(e.notes).filter(t=>!e.askLater.has(t.id)),n=e.notes.find(t=>t.id===e.editResult);return(n?[n]:t).map(t=>Re(e,t)).join(``)}function Re(e,n){let{name:r,color:i}=e.subjects.get(n.subject_id)||{name:`Materia`,color:`#888`},a=n.result?.max??N(e,n.subject_id).at(-1)?.result.max??``,o=e.notes.filter(e=>e.subject_id===n.subject_id&&e.kind===`teoria`);return`
    <form class="card pl-result" data-result="${n.id}" style="--subj:${t(i||`#888`)}">
      <h2>Com’è andata ${t(n.title)}?</h2>
      <p class="muted">${t(r)}</p>
      <div class="pl-score">
        <label>Punti <input name="score" type="number" min="0" step="any" inputmode="decimal" required value="${n.result?.score??``}" /></label>
        <label>su <input name="max" type="number" min="1" step="any" inputmode="decimal" required value="${a}" /></label>
      </div>
      ${o.length?`<fieldset>
               <legend>Su quali argomenti hai perso punti?</legend>
               <p class="muted">Tornano nel piano con più tempo, esercizi compresi. Se è andato tutto bene, non spuntare niente.</p>
               <ul>${o.map(e=>`<li><label><input type="checkbox" name="weak" value="${e.id}" ${n.result?.weak.includes(e.id)?`checked`:``} /><span>${t(e.title)}</span></label></li>`).join(``)}</ul>
             </fieldset>`:``}
      <div class="pl-result-actions">
        <button type="submit">Salva</button>
        <button type="button" class="ghost" data-result-later>${n.result?`Annulla`:`Più tardi`}</button>
      </div>
    </form>`}function ze(e,t,{save:n,redraw:r}){e.querySelectorAll(`[data-result]`).forEach(e=>{let i=t.notes.find(t=>t.id===e.dataset.result);e.max.addEventListener(`input`,()=>e.score.setCustomValidity(``)),e.score.addEventListener(`input`,()=>e.score.setCustomValidity(``)),e.addEventListener(`submit`,r=>{r.preventDefault();let a=new FormData(e),o={score:Number(a.get(`score`)),max:Number(a.get(`max`)),weak:a.getAll(`weak`)};if(o.score>o.max)return e.score.setCustomValidity(`I punti superano il massimo.`),e.score.reportValidity();n(async()=>{await ue(t,i,o),t.editResult=null})}),e.querySelector(`[data-result-later]`).addEventListener(`click`,()=>{t.askLater.add(i.id),t.editResult=null,r()})}),e.querySelectorAll(`[data-edit-result]`).forEach(n=>n.addEventListener(`click`,()=>{t.editResult=n.dataset.editResult,r(),e.querySelector(`[data-result]`)?.scrollIntoView({block:`center`})}))}var Be=[[`today`,`Oggi`],[`calendar`,`Calendario`],[`notes`,`Argomenti`]],P=6,F=(e,t)=>new Date(e+`T12:00:00`).toLocaleDateString(`it-IT`,t),I=e=>F(e,{weekday:`long`,day:`numeric`,month:`long`}),L=e=>F(e,{day:`numeric`,month:`short`});async function Ve(e){e.innerHTML=`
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
  `;let t=e.querySelector(`#pl-status`),a=e.querySelector(`#pl-body`);try{let e=r(),[o,l,d,f,p,m,h,g,_]=await Promise.all([ee(),v(),re(),te(),n(),s(),c(e),ne(),ie()]),ae=await u([...new Set(o.map(e=>e.subject_id))]);if(!a.isConnected)return;let y=await he({today:e,notes:o,exams:l,subjects:new Map(d.map(e=>[e.id,e])),schedule:be({blocks:f,plan:p,days:m,events:_}),planDay:h,items:g,programNotes:ae});if(!a.isConnected)return;B(t,a,Object.assign(y,{tab:`today`,askLater:new Set,editResult:null,openSubjects:new Set,openNotes:new Set,openWeeks:new Set([C(e),C(i(e,7))]),moving:null,moved:null,error:``,queue:Promise.resolve()}))}catch(e){t.textContent=`Errore: `+(e.message||String(e))}}function He({share:e,missing:t},n){let r=n.filter(n=>!n.missing&&(t||n.share>e)),i=r.filter((e,t)=>e.share>(r[t-1]?.share??-1));if(!i.length)return``;let a=e=>e.share===100?`tutto`:e.share?`${z(e.share)} degli esercizi`:`solo la teoria`;return` Studiando di più ogni giorno: con ${i.map(e=>`${w(e.minutes)} entra ${a(e)}`).join(`, con `)}.`}function R({hours:e}){return!e||e.share===1?``:` Negli ultimi giorni hai studiato in media ${w(e.real)} su ${w(e.planned)}: da domani il piano conta su circa ${z(Math.round(e.share*100))} delle ore, il resto è negli extra.`}var z=e=>`${[8,11].includes(e)||e>=80&&e<90?`l’`:`il `}${e}%`;function Ue(e){let t=h(e.exams,e.today);if(!e.notes.length)return`Non ci sono ancora note da studiare nel piano.`;if(!t.length)return`Nessun esame nel piano: scegli qui sotto quali programmare.`;let{share:n,missing:r,cut:a,unplaced:o}=e.rest,s=xe(C(e.today),i(t.at(-1).date,-1)).find(t=>t>e.today&&!e.schedule.weekIdOn(t)),c=s?` Attenzione: l’Orario è vuoto nella settimana ${S(s)}.`:o.length?` ${o.length===1?`Una simulazione non trova`:`${o.length} simulazioni non trovano`} un blocco di 3 ore libero.`:``,l=`${s?``:He(e.rest,e.moreTime)}${R(e)}`;return r?`Le ore non bastano per tutto: il piano fa stare il possibile, prima la teoria.${l}${c}`:n<100?`Entra tutta la teoria e ${z(n)} degli esercizi: ne restano fuori ${w(a)}.${l}${c}`:`Entra tutto, esercizi compresi.${R(e)}${c}`}function We(e,t){let n=t.subject_id,{shares:r,missingTheory:i,unplaced:a}=e.rest;if(!e.notes.some(e=>e.subject_id===n))return`Nessun argomento caricato: per ora non c’è niente da programmare`;if(!r.has(n))return`Nel piano`;let o=i.get(n)||0,s=r.get(n),c=a.filter(e=>e.subject_id===n).length,l=o?`Restano fuori ${w(o)} di teoria e gli esercizi`:s===100?`Entra tutto`:s?`Tutta la teoria e ${z(s)} degli esercizi`:`Solo la teoria, senza esercizi`;return c?`${l}; ${c===1?`1 simulazione fuori`:`${c} simulazioni fuori`}`:l}function Ge(e){let n=e.exams.filter(e=>e.subject_id&&e.status!==`passed`);return n.length?`
    <section class="card pl-choose">
      <h2>Esami da programmare</h2>
      <ul>
        ${n.map(n=>{let r=g(n,e.today),i=m(n,e.today),a=i||r.find(e=>e.id===n.plan_appointment_id)||r[0],o=t(V(e,n.subject_id).name);return`
              <li class="${i?``:`is-off`}" style="${H(e,n.subject_id)}">
                <label class="pl-pick"><input type="checkbox" data-include="${n.id}" ${i?`checked`:``} ${r.length?``:`disabled`} /><strong>${o}</strong></label>
                ${r.length?`<select data-exam="${n.id}" aria-label="Appello di ${o}">${$(r.map(e=>[e.id,`${e.label||`Appello`}, ${L(e.exam_date)}`]),a.id)}</select>`:`<a href="#esami">Aggiungi un appello</a>`}
                ${i?`<label class="pl-redo"><input type="checkbox" data-redo="${n.id}" ${n.plan_redo===!1?``:`checked`} />Rifai gli esercizi</label>`:``}
                <span class="muted">${i?We(e,n):r.length?`Fuori dal piano`:`Nessun appello in programma`}</span>
              </li>`}).join(``)}
      </ul>
    </section>`:``}function B(e,n,r){e.textContent=Ue(r),ce(`piano`,r),n.innerHTML=`
    ${r.error?`<p class="muted tt-err" role="alert">${t(r.error)}</p>`:``}
    ${Ce(r.exams,r.today).filter(({exam:e,appt:t})=>!e.plan_excluded&&!r.askLater.has(t.id)).map(e=>Se(e,{later:!0})).join(``)}
    ${Le(r)}
    ${Ne(r)}
    ${Ge(r)}
    <div class="tt-tabs" role="group" aria-label="Vista del piano">
      ${Be.map(([e,t])=>`<button type="button" class="ghost tt-tab${r.tab===e?` active`:``}" data-tab="${e}" aria-pressed="${r.tab===e}">${t}</button>`).join(``)}
    </div>
    ${r.tab===`today`?Ye(r):r.tab===`calendar`?Ze(r):nt(r)}
  `,rt(e,n,r)}var V=(e,t)=>e.subjects.get(t)||{name:`Materia`,color:`#888`},H=(e,n)=>`--subj:${t(V(e,n).color||`#888`)}`;function U(e,n=e.title,r=``){return`<a href="${t(ye(e.vault_path,r))}" title="Apri in Obsidian">${t(n)}</a>`}var W=(e,t)=>t.note_ids.map(t=>e.notes.find(e=>e.id===t)).filter(Boolean);function G(e,t){let[n]=t;if(n.type===`correzione`)return`Rivedi gli errori e scrivi il voto`;let r=W(e,n);if(n.type===`finale`){let e=`Formule, errori tipici e correzioni delle simulazioni`;return r.length?`${e}: ${r.map(e=>U(e)).join(` · `)}`:e}if([`ripasso`,`mescolate`,`rifai`].includes(n.type))return De(e,n);if(!r.length)return``;let i=new Map;for(let e of t.flatMap(e=>e.topics||[]))i.has(e.title)||i.set(e.title,e);let a=[...i.values()].every(e=>e.review),o=[...i.values()].map(e=>{let{title:t,again:n}=e,i=f(r[0]).find(e=>e.title===t)?.anchor??t;return U(r[0],t,i)+(n?` (continua)`:``)+(e.review&&!a?` (ripasso)`:``)}),s=a&&o.length?`Ripasso veloce: `:``;if(o.length<=7)return s+o.join(` · `);let c=o.slice(P);return`${s}${o.slice(0,P).join(` · `)}<details class="pl-more"><summary>e altri ${c.length} argomenti</summary>${c.join(` · `)}</details>`}function K(e,t){if(E(t))return Te(t);let[n]=W(e,t);return n?U(n):`Nota eliminata`}function q(e){let t=[];for(let n of e){let e=t.at(-1)?.[0];e&&e.type===n.type&&e.subject_id===n.subject_id&&e.note_ids.join()===n.note_ids.join()?t.at(-1).push(n):t.push([n])}return t}function J(e,n,r){let[i]=n,a=W(e,i).some(e=>e.plan_pin&&e.plan_from<=r&&e.kind===i.type),s=E(i)?``:`${o[i.type]} · `;return`<span class="pl-subject">${t(V(e,i.subject_id).name)}</span> · ${s}${w(T(n))}${a?` · scelto da te`:``}`}function Ke(e,t,n,r){return`
    <li class="pl-act${t.every(e=>e.done)?` is-done`:``}" style="${H(e,t[0].subject_id)}">
      <h3>${K(e,t[0])}</h3>
      <p class="pl-meta">${J(e,t,n)}</p>
      ${A(e,t,n)}
      <ul class="pl-rows">${t.map(t=>{let n=`${D(t.start)}–${D(t.end)}`;return`
            <li class="pl-row${t.done?` is-done`:``}">
              ${r?`<label class="pl-time"><input type="checkbox" data-done="${t.id}" ${t.done?`checked`:``} aria-label="Fatto dalle ${D(t.start)} alle ${D(t.end)}" />${n}</label>`:`<span class="pl-time">${n}</span>`}
              <div class="pl-topics">${G(e,[t])}</div>
            </li>`}).join(``)}</ul>
    </li>`}function Y(e,t,n,{title:r,checkable:i=!1,note:a=``,foot:o=``,extra:s=``}){let c=T(t.filter(e=>e.done)),l=w(T(t));return`
    <section class="card pl-day">
      <div class="pl-day-head">
        <h2>${r}</h2>
        ${t.length?`<span class="muted">${i?`${w(c)} fatte su ${l}`:l}</span>`:``}
      </div>
      ${a}
      ${t.length?`<ul class="pl-acts">${q(t).map(t=>Ke(e,t,n,i)).join(``)}</ul>`:``}
      ${o}
      ${s}
    </section>`}function X(e,n,r=!1){return n?.length?`
    <div class="pl-extra">
      <div class="pl-extra-head"><h3>In più, per arrivare al 100%</h3><span>${w(T(n))}</span></div>
      ${r?`<p class="muted">Solo se ti avanza tempo: quello che non fai si divide nei giorni dopo.</p>`:``}
      <ul>${n.map(n=>{let i=`<strong>${K(e,n)}</strong> <span class="pl-meta">${t(V(e,n.subject_id).name)} · ${o[n.type]} · ${w(T([n]))}</span>`,a=G(e,[n]);return`
            <li class="${n.done?`is-done`:``}">
              ${r?`<input type="checkbox" data-done="${n.id}" ${n.done?`checked`:``} aria-label="Fatto in più" />`:``}
              <div>${i}${a?`<div class="pl-topics">${a}</div>`:``}</div>
            </li>`}).join(``)}</ul>
    </div>`:``}function qe(e){let t=[...e.extras.keys()].filter(t=>t>e.today).sort()[0];return t?`<p class="muted pl-extra-none">Gli extra per arrivare al 100% cominciano ${I(t)}.</p>`:``}function Je(e,t){let n=Math.round((new Date(t+`T12:00:00`)-new Date(e.today+`T12:00:00`))/864e5);return n===1?`domani`:`tra ${n} giorni`}function Z(e){let n=h(e.exams,e.today);return n.length?`
    <section class="card pl-exams">
      <h2>Esami</h2>
      ${n.map(n=>{let r=e.notes.filter(e=>e.subject_id===n.subjectId),i=r.reduce((e,t)=>e+p(t),0),a=r.reduce((e,t)=>e+t.minutes_done,0),o=a+i?Math.round(a/(a+i)*100):100;return`
            <div class="pl-goal" style="${H(e,n.subjectId)}">
              <div class="pl-goal-head"><strong>${t(V(e,n.subjectId).name)}</strong><span>${Je(e,n.date)}</span></div>
              <div class="pl-bar" role="img" aria-label="Studiato il ${o}%"><i style="width:${o}%"></i></div>
              <p class="pl-meta">${L(n.date)} · ${a?`${w(a)} fatte, `:``}${w(i)} da fare</p>
              ${Ie(e,n.subjectId)}
            </div>`}).join(``)}
    </section>`:``}var Q=`<p>Oggi è vacanza: lo studio passa agli altri giorni. Per studiare lo stesso, togli la vacanza dal calendario della <a href="#home">Home</a>.</p>`;function Ye(e){let n=e.planDay?.items||[],r=e.rest.days.find(e=>e.items.length),i=e.exams.find(t=>(t.exam_appointments||[]).some(n=>n.exam_date===e.today&&n.outcome===`scheduled`&&!t.plan_excluded)),a=e.schedule.isHoliday(e.today),o=i?`<p><strong>Oggi hai l’esame di ${t(i.title)}.</strong></p>`:``,s=r?X(e,e.extras.get(r.day)):``,c=r?Y(e,r.items,r.day,{title:I(r.day),extra:s}):``,l=e.planDay?.extras||[],u=n.some(e=>!e.done&&e.end<=le()),d=`<button type="button" class="ghost" data-recompute>${n.length?`Ricalcola da adesso`:`Controlla di nuovo`}</button>`;return n.length?`
    <div class="pl-cols">
      <div>
        ${Y(e,n,e.today,{title:I(e.today),checkable:!0,note:o+(a?Q:``),foot:a?``:`${j(e)}<div class="pl-foot"><span class="muted">${u?`Per spostare più avanti le voci già passate, ricalcola.`:`Quello che non spunti torna nei prossimi giorni.`}</span>${d}</div>`,extra:X(e,l,!0)||qe(e)})}
        ${r?`<section class="card pl-next"><div class="pl-day-head"><h2>${I(r.day)}</h2><span class="muted">${w(T(r.items))}</span></div>${Xe(e,r.items,r.day)}${s}</section>`:``}
      </div>
      <aside>
        ${Z(e)}
      </aside>
    </div>`:`
      <div class="pl-cols">
        <div>
          <section class="card pl-rest">
            ${o}
            ${a?Q:`<p>Per il resto di oggi non c’è niente nel piano. Le ore di studio vengono dall’<a href="#orario">Orario</a>.</p>${d}${j(e)}`}
          </section>
          ${l.length?`<section class="card">${X(e,l,!0)}</section>`:``}
          ${c}
        </div>
        <aside>${Z(e)}</aside>
      </div>`}function Xe(e,t,n){return`<ul class="pl-brief">${q(t).map(t=>`
        <li class="pl-act" style="${H(e,t[0].subject_id)}">
          <h4>${K(e,t[0])}</h4>
          <p class="pl-meta">${D(t[0].start)}–${D(t.at(-1).end)} · ${J(e,t,n)}</p>
          ${A(e,t,n)}
          <div class="pl-topics">${G(e,t)}</div>
        </li>`).join(``)}</ul>`}function Ze(e){let{days:n}=e.rest;if(!n.length)return`<p class="muted">Non ci sono giorni da programmare.</p>`;let r=new Map;for(let t of h(e.exams,e.today))r.set(t.date,[...r.get(t.date)||[],V(e,t.subjectId).name]);let i=new Map(n.map(e=>[e.day,e.items])),a=[...r.keys()].at(-1);a&&!i.has(a)&&i.set(a,[]);let o=new Map;for(let[e,t]of i){let n=C(e);o.set(n,[...o.get(n)||[],{day:e,items:t,exam:r.get(e)}])}return[...o].map(([n,r])=>{let i=r.flatMap(e=>e.exam||[]);return`
        <details class="card pl-week" data-week="${n}" ${e.openWeeks.has(n)?`open`:``}>
          <summary><h2>${S(n)}</h2><span class="muted">${w(r.reduce((e,t)=>e+T(t.items),0))}${i.length?` · Esame: ${t(i.join(`, `))}`:``}</span></summary>
          ${r.map(({day:n,items:r,exam:i})=>`
                <div class="pl-date${i?` is-exam`:``}">
                  <div class="pl-date-head"><h3>${F(n,{weekday:`long`})} ${Number(n.slice(8))}</h3>${r.length?`<span class="muted">${w(T(r))}</span>`:``}</div>
                  ${i?`<p><strong>Esame: ${t(i.join(`, `))}</strong></p>`:r.length?Xe(e,r,n)+X(e,e.extras.get(n)):`<p class="muted">${e.schedule.isHoliday(n)?`Vacanza`:`Libero`}</p>`}
                </div>`).join(``)}
        </details>`}).join(``)}function $(e,n){return e.map(([e,r])=>`<option value="${t(e)}" ${String(e)===String(n)?`selected`:``}>${t(r)}</option>`).join(``)}function Qe(e){if(e.known)return``;let t=e.missing===0?`già pronto`:e.part>=1?`studiato`:e.part>0?`iniziato`:_(e)?`solo ripasso`:``;return t&&` <span class="muted">(${t})</span>`}function $e(e,n){let r=oe(n);if(!r.length)return``;let i=e=>e.missing===0,a=r.filter(e=>e.known||i(e)).length;return`
    <details class="pl-secs" data-note="${n.id}" ${e.openNotes.has(n.id)?`open`:``}>
      <summary>${r.length===1?`1 sotto-argomento`:`${r.length} sotto-argomenti`}${a?`, ${a} che sai già`:``}</summary>
      <p class="muted">Spunta quelli che sai già: escono dal piano.</p>
      <ul>${r.map((e,r)=>`
            <li><label><input type="checkbox" data-section="${r}" data-of="${n.id}" ${e.known||i(e)?`checked`:``} ${i(e)&&!e.known?`disabled`:``} />
              <span>${t(e.title)}${Qe(e)}</span></label></li>`).join(``)}</ul>
    </details>`}function et(n,r){let i=p(r),a=r.kind===`simulazione`,o=r.outside?`Non è nel Programma`:r.finished_on?`Fatto il ${L(r.finished_on)}`:i?w(i):`Niente da fare`;return`
    <li class="pl-note">
      <span class="pl-note-title">${U(r)}${r.exam_weight?` <span class="muted">· ${r.exam_weight}% dell’esame</span>`:``}</span>
      <span class="pl-dur">${o}${r.result?` · <button type="button" class="pl-link" data-edit-result="${r.id}" aria-label="Correggi il voto di ${t(r.title)}">${M(r.result)}</button>`:``}</span>
      ${a?``:`<select data-level="${r.id}" aria-label="Livello di ${t(r.title)}">${$(e.map((e,t)=>[t,e]),r.level)}</select>
             <select data-difficulty="${r.id}" aria-label="Difficoltà di ${t(r.title)}">${$(Object.entries(l),r.difficulty)}</select>`}
      ${$e(n,r)}
    </li>`}var tt=e=>e===1?``:`, durate ${e>1?`allungate`:`accorciate`} del ${Math.round(Math.abs(e-1)*100)}% sui tuoi tempi`;function nt(e){let n=e.exams.filter(e=>e.subject_id&&e.status!==`passed`);return(e.paces.size?``:`<p class="muted pl-hint">Le durate per ora sono stime. Dopo qualche sessione avviata con «Segui il Piano», in <a href="#sessioni">Sessioni</a>, si regolano sui tuoi tempi.</p>`)+n.map(n=>{let r=e.notes.filter(e=>e.subject_id===n.subject_id),i=r.reduce((e,t)=>e+p(t),0);return`
        <section class="card pl-exam" style="${H(e,n.subject_id)}">
          <div class="pl-exam-head">
            <h2>${t(V(e,n.subject_id).name)}</h2>
          </div>
          ${r.length?`<details data-subject="${n.subject_id}" ${e.openSubjects.has(n.subject_id)?`open`:``}>
                   <summary>${r.length} note, ${w(i)} da fare in tutto</summary>
                   ${r.some(e=>e.program_level!==null)?`<p class="muted pl-hint">La teoria segue il Programma: un argomento «Studiato» diventa un ripasso veloce, uno «Padroneggiato» esce dal piano.</p>`:``}
                   ${r.some(e=>e.exam_weight!==null)?`<p class="muted pl-hint">La percentuale dice quanto un capitolo pesa nei temi d’esame: chi pesa di più viene prima e ha più esercizi. La calcola il plugin Obsidian dai PDF dei temi.</p>`:``}
                   ${Object.keys(o).map(e=>[e,r.filter(t=>t.kind===e)]).filter(([,e])=>e.length).map(([t,r])=>`<div class="pl-group"><h3>${o[t]}</h3><span class="muted">${w(r.reduce((e,t)=>e+p(t),0))} da fare${tt(me(e.paces,n.subject_id,t))}</span></div><ul class="pl-notes">${r.map(t=>et(e,t)).join(``)}</ul>`).join(``)}
                 </details>`:`<p class="muted">Nessuna nota nel piano per questa materia.</p>`}
        </section>`}).join(``)}function rt(e,t,n){let r=()=>t.isConnected&&B(e,t,n),i=(e,n,r)=>t.querySelectorAll(e).forEach(e=>e.addEventListener(n,()=>r(e))),o=e=>{n.queue=n.queue.then(async()=>{n.error=``;try{await e(),_e(n)}catch(e){n.error=`Errore: ${e.message}. Ricarica la pagina per vedere i dati salvati.`}r()})},s=async(e,t)=>{let r=n.notes.find(t=>t.id===e);r&&await ve(n,r,t)};ze(t,n,{save:o,redraw:r}),Oe(t,n,o),Pe(t,n,{save:o,redraw:r}),we(t,n.exams,e=>o(async()=>{await e(),n.exams=await v(),await pe(n),await b(n)})),i(`[data-outcome-later]`,`click`,e=>{n.askLater.add(e.closest(`[data-confirm]`).dataset.confirm),r()}),i(`[data-tab]`,`click`,e=>{n.tab=e.dataset.tab,r()});let c=(e,t)=>i(`details[data-${e}]`,`toggle`,n=>n.open?t.add(n.dataset[e]):t.delete(n.dataset[e]));c(`subject`,n.openSubjects),c(`note`,n.openNotes),c(`week`,n.openWeeks),i(`[data-done]`,`change`,e=>{let t=e.checked;o(()=>de(n,e.dataset.done,t))}),i(`[data-recompute]`,`click`,async()=>{(!(n.planDay?.items||[]).some(e=>!e.done)||await se(`Rifare il piano di oggi da adesso? Le voci già segnate come fatte restano.`,{ok:`Ricalcola`}))&&o(()=>b(n))});let l=(e,t)=>o(async()=>{await a(e,t),Object.assign(n.exams.find(t=>t.id===e),t),await b(n)});i(`[data-include]`,`change`,e=>l(e.dataset.include,{plan_excluded:!e.checked})),i(`[data-redo]`,`change`,e=>l(e.dataset.redo,{plan_redo:e.checked})),i(`[data-exam]`,`change`,e=>l(e.dataset.exam,{plan_excluded:!1,plan_appointment_id:e.value})),i(`[data-level]`,`change`,e=>o(()=>s(e.dataset.level,{level:Number(e.value),minutes_done:0,finished_on:null,reviews_done:0,review_on:null}))),i(`[data-difficulty]`,`change`,e=>o(()=>s(e.dataset.difficulty,{difficulty:Number(e.value)}))),i(`[data-section]`,`change`,e=>{let t=e.checked;o(()=>{let r=n.notes.find(t=>t.id===e.dataset.of);return s(r.id,y(r,Number(e.dataset.section),t))})})}export{Ve as renderPlan};