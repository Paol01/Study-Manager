import{Nn as e,Nt as t,Pn as n,Qt as r,Tt as i,X as a,Xt as o,Zt as s,_n as c,_t as l,an as u,dn as d,ht as ee,in as f,it as te,ln as p,nt as ne,on as m,rt as re,sn as h,st as ie,un as g,ut as _,vn as v,wt as ae,yn as y,zn as b}from"./index-CjGw1f1h.js";import{t as oe}from"./confirm-B8yMesck.js";import{_ as se,a as ce,c as x,d as le,f as ue,g as S,h as C,i as de,l as fe,m as pe,n as w,o as me,p as he,r as ge,u as _e,v as T,y as ve}from"./state-Bts3-B3n.js";import{n as ye}from"./obsidian-DHUaQ9iF.js";import{n as E,o as D,r as be,s as xe,t as O}from"./format-CRCA3ozs.js";import{n as Se,r as Ce,t as we}from"./outcome-BtWxZuZb.js";import{n as Te,t as Ee}from"./review-Gh6tK-4-.js";var De=new Set([`finale`,`correzione`]),Oe=new Set([`ripasso`,`rifai`]),k=e=>new Date(e+`T12:00:00`).toLocaleDateString(`it-IT`,{weekday:`long`,day:`numeric`,month:`long`});function ke(t,n,r){let i=d(t.exams,t.today),a=i.find(e=>e.subjectId===n.subject_id);if(!a)return[];let o=new Set(i.flatMap(t=>[t.date,e(t.date,-1)])),s=n.type===`simulazione`,c=s||Oe.has(n.type)?e(t.today,1):t.today,l=[];for(let n=c;n<e(a.date,-1);n=e(n,1))n!==r&&!o.has(n)&&t.schedule.studyMinutesOn(n)&&(!s||f(t.schedule.blocksOn(n)))&&l.push(n);return l}var A=(e,t)=>`${e}|${t.type}|${t.start}|${t.note_ids[0]}`;function j(e,t,n){let r=t.find(e=>!e.done);if(!r||r.fresh||De.has(r.type))return``;let i=n===e.today;if(i&&!r.id)return``;let a=A(n,r);if(r.type===`mescolate`)return i?`<button type="button" class="pl-link pl-move-open" data-not-today="${b(a)}">Non oggi</button>`:``;let o=e.moving===a,s=`<button type="button" class="pl-link pl-move-open" data-move="${b(a)}" aria-expanded="${o}">Sposta</button>`;if(!o)return s;let c=ke(e,r,n);return`
    ${s}
    <div class="pl-move">
      ${i&&r.type!==`simulazione`?`<button type="button" class="ghost" data-not-today="${b(a)}">Non oggi</button>`:``}
      ${c.length?`<label>${i?`oppure`:`Fallo`} <select data-move-day aria-label="Giorno">${c.map(t=>`<option value="${t}">${t===e.today?`oggi`:k(t)}</option>`).join(``)}</select></label>
             <button type="button" class="ghost" data-move-to="${b(a)}">Sposta qui</button>`:`<span class="muted">Non ci sono altri giorni liberi prima dell’esame.</span>`}
    </div>`}function M(e){let t=new Set((e.planDay?.items||[]).filter(e=>!e.done).flatMap(e=>e.note_ids)),n=d(e.exams,e.today).map(({subjectId:n})=>({name:e.subjects.get(n)?.name||`Materia`,notes:e.notes.filter(e=>e.subject_id===n&&e.kind!==`simulazione`&&!t.has(e.id)&&h(e)>0)})).filter(e=>e.notes.length);return n.length?`
    <div class="pl-add">
      <label>Aggiungi a oggi <select data-add-note><option value="">Scegli un argomento…</option>${n.map(e=>`<optgroup label="${b(e.name)}">${e.notes.map(e=>`<option value="${e.id}">${b(e.title)}</option>`).join(``)}</optgroup>`).join(``)}</select></label>
      <button type="button" class="ghost" data-add>Aggiungi</button>
    </div>`:``}function Ae(e,{item:t,title:n,day:r}){let i=`«${b(n)}»`,a=e=>!e.done&&e.type===t.type&&e.note_ids.some(e=>t.note_ids.includes(e));if(t.type===`mescolate`)return`Per oggi niente carte mescolate.`;if(r===e.today){let t=e.planDay?.items.find(a);return t?`${i}: oggi alle ${C(t.start)}.`:`${i}: aggiunto a oggi fra le cose in più, perché le ore di studio sono finite.`}let o=e.rest.days.find(e=>(!r||e.day>=r)&&e.items.some(a));return o?!r||o.day===r?`${i}: ${r?`spostato a`:`non è più oggi, torna`} ${k(o.day)}.`:`${i}: ${k(r)} non c’è più posto, quindi si fa ${k(o.day)}.`:`${i}: non è più nel piano, perché non c’è posto prima dell’esame.`}function je(e){return e.moved?`
    <p class="card pl-moved" role="status"><span>${Ae(e,e.moved)} Il resto del piano si è riordinato.</span>
      ${e.moved.before?`<button type="button" class="ghost" data-undo-move>Annulla</button>`:``}</p>`:``}function Me(e,t,{save:n,redraw:r}){let i=(t,n)=>e.querySelectorAll(t).forEach(e=>e.addEventListener(`click`,()=>n(e))),a=e=>{let n=e.split(`|`)[0];return(n===t.today?t.planDay.items:t.rest.days.find(e=>e.day===n).items).find(t=>A(n,t)===e)},o=(e,r)=>{let i=a(e),o=se(t.notes,i);t.moving=null,t.moved=null,n(async()=>{let e=t.notes.find(e=>e.id===i.note_ids[0]),n=r===t.today?await w(t,e):await de(t,i,r);t.moved={item:i,title:o,day:r,before:n}})};i(`[data-move]`,n=>{t.moving=t.moving===n.dataset.move?null:n.dataset.move,r(),e.querySelector(`[data-move="${CSS.escape(n.dataset.move)}"]`)?.focus()}),i(`[data-not-today]`,e=>o(e.dataset.notToday,null)),i(`[data-move-to]`,t=>o(t.dataset.moveTo,e.querySelector(`[data-move-day]`).value)),i(`[data-add]`,()=>{let r=t.notes.find(t=>t.id===e.querySelector(`[data-add-note]`).value);r&&(t.moved=null,n(async()=>{let e=await w(t,r);t.moved={item:{type:r.kind,note_ids:[r.id]},title:r.title,day:t.today,before:e}}))}),i(`[data-undo-move]`,()=>{let{before:e}=t.moved;t.moved=null,n(()=>he(t,e))})}var N=e=>e.toLocaleString(`it-IT`,{maximumFractionDigits:2}),P=({score:e,max:t})=>`${N(e)}/${N(t)}`,F=(e,t)=>e.notes.filter(e=>e.subject_id===t&&e.result).sort((e,t)=>e.result.day.localeCompare(t.result.day)||e.position-t.position);function Ne(e,t){let n=F(e,t);return n.length?`<p class="pl-meta">Simulazioni: ${n.map(e=>P(e.result)).join(`, `)}</p>`:``}function Pe(e){let t=p(e.notes).filter(t=>!e.askLater.has(t.id)),n=e.notes.find(t=>t.id===e.editResult);return(n?[n]:t).map(t=>Fe(e,t)).join(``)}function Fe(e,t){let{name:n,color:r}=e.subjects.get(t.subject_id)||{name:`Materia`,color:`#888`},i=t.result?.max??F(e,t.subject_id).at(-1)?.result.max??``,a=e.notes.filter(e=>e.subject_id===t.subject_id&&e.kind===`teoria`);return`
    <form class="card pl-result" data-result="${t.id}" style="--subj:${b(r||`#888`)}">
      <h2>Com’è andata ${b(t.title)}?</h2>
      <p class="muted">${b(n)}</p>
      <div class="pl-score">
        <label>Punti <input name="score" type="number" min="0" step="any" inputmode="decimal" required value="${t.result?.score??``}" /></label>
        <label>su <input name="max" type="number" min="1" step="any" inputmode="decimal" required value="${i}" /></label>
      </div>
      ${a.length?`<fieldset>
               <legend>Su quali argomenti hai perso punti?</legend>
               <p class="muted">Tornano nel piano con più tempo, esercizi compresi. Se è andato tutto bene, non spuntare niente.</p>
               <ul>${a.map(e=>`<li><label><input type="checkbox" name="weak" value="${e.id}" ${t.result?.weak.includes(e.id)?`checked`:``} /><span>${b(e.title)}</span></label></li>`).join(``)}</ul>
             </fieldset>`:``}
      <div class="pl-result-actions">
        <button type="submit">Salva</button>
        <button type="button" class="ghost" data-result-later>${t.result?`Annulla`:`Più tardi`}</button>
      </div>
    </form>`}function Ie(e,t,{save:n,redraw:r}){e.querySelectorAll(`[data-result]`).forEach(e=>{let i=t.notes.find(t=>t.id===e.dataset.result);e.max.addEventListener(`input`,()=>e.score.setCustomValidity(``)),e.score.addEventListener(`input`,()=>e.score.setCustomValidity(``)),e.addEventListener(`submit`,r=>{r.preventDefault();let a=new FormData(e),o={score:Number(a.get(`score`)),max:Number(a.get(`max`)),weak:a.getAll(`weak`)};if(o.score>o.max)return e.score.setCustomValidity(`I punti superano il massimo.`),e.score.reportValidity();n(async()=>{await le(t,i,o),t.editResult=null})}),e.querySelector(`[data-result-later]`).addEventListener(`click`,()=>{t.askLater.add(i.id),t.editResult=null,r()})}),e.querySelectorAll(`[data-edit-result]`).forEach(n=>n.addEventListener(`click`,()=>{t.editResult=n.dataset.editResult,r(),e.querySelector(`[data-result]`)?.scrollIntoView({block:`center`})}))}var Le=[[`today`,`Oggi`],[`calendar`,`Calendario`],[`notes`,`Argomenti`]],I=6,L=(e,t)=>new Date(e+`T12:00:00`).toLocaleDateString(`it-IT`,t),R=e=>L(e,{weekday:`long`,day:`numeric`,month:`long`}),z=e=>L(e,{day:`numeric`,month:`short`});async function Re(t){t.innerHTML=`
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
  `;let r=t.querySelector(`#pl-status`),o=t.querySelector(`#pl-body`);try{let t=n(),[s,c,u,d,f,p,m,h,g]=await Promise.all([ee(),_(),re(),te(),i(),ae(),a(t),ne(),ie()]),v=await l([...new Set(s.map(e=>e.subject_id))]);if(!o.isConnected)return;let y=await me({today:t,notes:s,exams:c,subjects:new Map(u.map(e=>[e.id,e])),schedule:be({blocks:d,plan:f,days:p,events:g}),planDay:m,items:h,programNotes:v});if(!o.isConnected)return;V(r,o,Object.assign(y,{tab:`today`,askLater:new Set,editResult:null,openSubjects:new Set,openNotes:new Set,openWeeks:new Set([D(t),D(e(t,7))]),moving:null,moved:null,error:``,queue:Promise.resolve()}))}catch(e){r.textContent=`Errore: `+(e.message||String(e))}}function ze({share:e,missing:t},n){let r=n.filter(n=>!n.missing&&(t||n.share>e)),i=r.filter((e,t)=>e.share>(r[t-1]?.share??-1));if(!i.length)return``;let a=e=>e.share===100?`tutto`:e.share?`${B(e.share)} degli esercizi`:`solo la teoria`;return` Studiando di più ogni giorno: con ${i.map(e=>`${O(e.minutes)} entra ${a(e)}`).join(`, con `)}.`}var B=e=>`${[8,11].includes(e)||e>=80&&e<90?`l’`:`il `}${e}%`;function Be(t){let n=d(t.exams,t.today);if(!t.notes.length)return`Non ci sono ancora note da studiare nel piano.`;if(!n.length)return`Nessun esame nel piano: scegli qui sotto quali programmare.`;let{share:r,missing:i,cut:a,unplaced:o}=t.rest,s=xe(D(t.today),e(n.at(-1).date,-1)).find(e=>e>t.today&&!t.schedule.weekIdOn(e)),c=s?` Attenzione: l’Orario è vuoto nella settimana ${E(s)}.`:o.length?` ${o.length===1?`Una simulazione non trova`:`${o.length} simulazioni non trovano`} un blocco di 3 ore libero.`:``,l=s?``:ze(t.rest,t.moreTime);return i?`Le ore non bastano per tutto: il piano fa stare il possibile, prima la teoria.${l}${c}`:r<100?`Entra tutta la teoria e ${B(r)} degli esercizi: ne restano fuori ${O(a)}.${l}${c}`:`Entra tutto, esercizi compresi.${c}`}function Ve(e,t){let n=t.subject_id,{shares:r,missingTheory:i,unplaced:a}=e.rest;if(!e.notes.some(e=>e.subject_id===n))return`Nessun argomento caricato: per ora non c’è niente da programmare`;if(!r.has(n))return`Nel piano`;let o=i.get(n)||0,s=r.get(n),c=a.filter(e=>e.subject_id===n).length,l=o?`Restano fuori ${O(o)} di teoria e gli esercizi`:s===100?`Entra tutto`:s?`Tutta la teoria e ${B(s)} degli esercizi`:`Solo la teoria, senza esercizi`;return c?`${l}; ${c===1?`1 simulazione fuori`:`${c} simulazioni fuori`}`:l}function He(e){let t=e.exams.filter(e=>e.subject_id&&e.status!==`passed`);return t.length?`
    <section class="card pl-choose">
      <h2>Esami da programmare</h2>
      <ul>
        ${t.map(t=>{let n=u(t,e.today),r=g(t,e.today),i=r||n.find(e=>e.id===t.plan_appointment_id)||n[0],a=b(H(e,t.subject_id).name);return`
              <li class="${r?``:`is-off`}" style="${U(e,t.subject_id)}">
                <label class="pl-pick"><input type="checkbox" data-include="${t.id}" ${r?`checked`:``} ${n.length?``:`disabled`} /><strong>${a}</strong></label>
                ${n.length?`<select data-exam="${t.id}" aria-label="Appello di ${a}">${$(n.map(e=>[e.id,`${e.label||`Appello`}, ${z(e.exam_date)}`]),i.id)}</select>`:`<a href="#esami">Aggiungi un appello</a>`}
                ${r?`<label class="pl-redo"><input type="checkbox" data-redo="${t.id}" ${t.plan_redo===!1?``:`checked`} />Rifai gli esercizi</label>`:``}
                <span class="muted">${r?Ve(e,t):n.length?`Fuori dal piano`:`Nessun appello in programma`}</span>
              </li>`}).join(``)}
      </ul>
    </section>`:``}function V(e,t,n){e.textContent=Be(n),t.innerHTML=`
    ${n.error?`<p class="muted tt-err" role="alert">${b(n.error)}</p>`:``}
    ${Ce(n.exams,n.today).filter(({exam:e,appt:t})=>!e.plan_excluded&&!n.askLater.has(t.id)).map(e=>Se(e,{later:!0})).join(``)}
    ${Pe(n)}
    ${je(n)}
    ${He(n)}
    <div class="tt-tabs" role="group" aria-label="Vista del piano">
      ${Le.map(([e,t])=>`<button type="button" class="ghost tt-tab${n.tab===e?` active`:``}" data-tab="${e}" aria-pressed="${n.tab===e}">${t}</button>`).join(``)}
    </div>
    ${n.tab===`today`?qe(n):n.tab===`calendar`?Ye(n):et(n)}
  `,tt(e,t,n)}var H=(e,t)=>e.subjects.get(t)||{name:`Materia`,color:`#888`},U=(e,t)=>`--subj:${b(H(e,t).color||`#888`)}`;function W(e,t=e.title,n=``){return`<a href="${b(ye(e.vault_path,n))}" title="Apri in Obsidian">${b(t)}</a>`}var G=(e,t)=>t.note_ids.map(t=>e.notes.find(e=>e.id===t)).filter(Boolean);function K(e,t){let[n]=t;if(n.type===`correzione`)return`Rivedi gli errori e scrivi il voto`;let r=G(e,n);if(n.type===`finale`){let e=`Formule, errori tipici e correzioni delle simulazioni`;return r.length?`${e}: ${r.map(e=>W(e)).join(` · `)}`:e}if([`ripasso`,`mescolate`,`rifai`].includes(n.type))return Te(e,n);if(!r.length)return``;let i=new Map;for(let e of t.flatMap(e=>e.topics||[]))i.has(e.title)||i.set(e.title,e);let a=[...i.values()].every(e=>e.review),o=[...i.values()].map(e=>{let{title:t,again:n}=e,i=y(r[0]).find(e=>e.title===t)?.anchor??t;return W(r[0],t,i)+(n?` (continua)`:``)+(e.review&&!a?` (ripasso)`:``)}),s=a&&o.length?`Ripasso veloce: `:``;if(o.length<=7)return s+o.join(` · `);let c=o.slice(I);return`${s}${o.slice(0,I).join(` · `)}<details class="pl-more"><summary>e altri ${c.length} argomenti</summary>${c.join(` · `)}</details>`}function q(e,t){if(S(t))return ve(t);let[n]=G(e,t);return n?W(n):`Nota eliminata`}function J(e){let t=[];for(let n of e){let e=t.at(-1)?.[0];e&&e.type===n.type&&e.subject_id===n.subject_id&&e.note_ids.join()===n.note_ids.join()?t.at(-1).push(n):t.push([n])}return t}function Y(e,t,n){let[r]=t,i=G(e,r).some(e=>e.plan_pin&&e.plan_from<=n&&e.kind===r.type),a=S(r)?``:`${s[r.type]} · `;return`<span class="pl-subject">${b(H(e,r.subject_id).name)}</span> · ${a}${O(T(t))}${i?` · scelto da te`:``}`}function Ue(e,t,n,r){return`
    <li class="pl-act${t.every(e=>e.done)?` is-done`:``}" style="${U(e,t[0].subject_id)}">
      <h3>${q(e,t[0])}</h3>
      <p class="pl-meta">${Y(e,t,n)}</p>
      ${j(e,t,n)}
      <ul class="pl-rows">${t.map(t=>{let n=`${C(t.start)}–${C(t.end)}`;return`
            <li class="pl-row${t.done?` is-done`:``}">
              ${r?`<label class="pl-time"><input type="checkbox" data-done="${t.id}" ${t.done?`checked`:``} aria-label="Fatto dalle ${C(t.start)} alle ${C(t.end)}" />${n}</label>`:`<span class="pl-time">${n}</span>`}
              <div class="pl-topics">${K(e,[t])}</div>
            </li>`}).join(``)}</ul>
    </li>`}function X(e,t,n,{title:r,checkable:i=!1,note:a=``,foot:o=``,extra:s=``}){let c=T(t.filter(e=>e.done)),l=O(T(t));return`
    <section class="card pl-day">
      <div class="pl-day-head">
        <h2>${r}</h2>
        ${t.length?`<span class="muted">${i?`${O(c)} fatte su ${l}`:l}</span>`:``}
      </div>
      ${a}
      ${t.length?`<ul class="pl-acts">${J(t).map(t=>Ue(e,t,n,i)).join(``)}</ul>`:``}
      ${o}
      ${s}
    </section>`}function Z(e,t,n=!1){return t?.length?`
    <div class="pl-extra">
      <div class="pl-extra-head"><h3>In più, per arrivare al 100%</h3><span>${O(T(t))}</span></div>
      ${n?`<p class="muted">Solo se ti avanza tempo: quello che non fai si divide nei giorni dopo.</p>`:``}
      <ul>${t.map(t=>{let r=`<strong>${q(e,t)}</strong> <span class="pl-meta">${b(H(e,t.subject_id).name)} · ${s[t.type]} · ${O(T([t]))}</span>`,i=K(e,[t]);return`
            <li class="${t.done?`is-done`:``}">
              ${n?`<input type="checkbox" data-done="${t.id}" ${t.done?`checked`:``} aria-label="Fatto in più" />`:``}
              <div>${r}${i?`<div class="pl-topics">${i}</div>`:``}</div>
            </li>`}).join(``)}</ul>
    </div>`:``}function We(e){let t=[...e.extras.keys()].filter(t=>t>e.today).sort()[0];return t?`<p class="muted pl-extra-none">Gli extra per arrivare al 100% cominciano ${R(t)}.</p>`:``}function Ge(e,t){let n=Math.round((new Date(t+`T12:00:00`)-new Date(e.today+`T12:00:00`))/864e5);return n===1?`domani`:`tra ${n} giorni`}function Q(e){let t=d(e.exams,e.today);return t.length?`
    <section class="card pl-exams">
      <h2>Esami</h2>
      ${t.map(t=>{let n=e.notes.filter(e=>e.subject_id===t.subjectId),r=n.reduce((e,t)=>e+h(t),0),i=n.reduce((e,t)=>e+t.minutes_done,0),a=i+r?Math.round(i/(i+r)*100):100;return`
            <div class="pl-goal" style="${U(e,t.subjectId)}">
              <div class="pl-goal-head"><strong>${b(H(e,t.subjectId).name)}</strong><span>${Ge(e,t.date)}</span></div>
              <div class="pl-bar" role="img" aria-label="Studiato il ${a}%"><i style="width:${a}%"></i></div>
              <p class="pl-meta">${z(t.date)} · ${i?`${O(i)} fatte, `:``}${O(r)} da fare</p>
              ${Ne(e,t.subjectId)}
            </div>`}).join(``)}
    </section>`:``}var Ke=`<p>Oggi è vacanza: lo studio passa agli altri giorni. Per studiare lo stesso, togli la vacanza dal calendario della <a href="#home">Home</a>.</p>`;function qe(e){let t=e.planDay?.items||[],n=e.rest.days.find(e=>e.items.length),r=e.exams.find(t=>(t.exam_appointments||[]).some(n=>n.exam_date===e.today&&n.outcome===`scheduled`&&!t.plan_excluded)),i=e.schedule.isHoliday(e.today),a=r?`<p><strong>Oggi hai l’esame di ${b(r.title)}.</strong></p>`:``,o=n?Z(e,e.extras.get(n.day)):``,s=n?X(e,n.items,n.day,{title:R(n.day),extra:o}):``,c=e.planDay?.extras||[],l=t.some(e=>!e.done&&e.end<=ce()),u=`<button type="button" class="ghost" data-recompute>${t.length?`Ricalcola da adesso`:`Controlla di nuovo`}</button>`;return t.length?`
    <div class="pl-cols">
      <div>
        ${X(e,t,e.today,{title:R(e.today),checkable:!0,note:a+(i?Ke:``),foot:i?``:`${M(e)}<div class="pl-foot"><span class="muted">${l?`Per spostare più avanti le voci già passate, ricalcola.`:`Quello che non spunti torna nei prossimi giorni.`}</span>${u}</div>`,extra:Z(e,c,!0)||We(e)})}
        ${n?`<section class="card pl-next"><div class="pl-day-head"><h2>${R(n.day)}</h2><span class="muted">${O(T(n.items))}</span></div>${Je(e,n.items,n.day)}${o}</section>`:``}
      </div>
      <aside>
        ${Q(e)}
      </aside>
    </div>`:`
      <div class="pl-cols">
        <div>
          <section class="card pl-rest">
            ${a}
            ${i?Ke:`<p>Per il resto di oggi non c’è niente nel piano. Le ore di studio vengono dall’<a href="#orario">Orario</a>.</p>${u}${M(e)}`}
          </section>
          ${c.length?`<section class="card">${Z(e,c,!0)}</section>`:``}
          ${s}
        </div>
        <aside>${Q(e)}</aside>
      </div>`}function Je(e,t,n){return`<ul class="pl-brief">${J(t).map(t=>`
        <li class="pl-act" style="${U(e,t[0].subject_id)}">
          <h4>${q(e,t[0])}</h4>
          <p class="pl-meta">${C(t[0].start)}–${C(t.at(-1).end)} · ${Y(e,t,n)}</p>
          ${j(e,t,n)}
          <div class="pl-topics">${K(e,t)}</div>
        </li>`).join(``)}</ul>`}function Ye(e){let{days:t}=e.rest;if(!t.length)return`<p class="muted">Non ci sono giorni da programmare.</p>`;let n=new Map;for(let t of d(e.exams,e.today))n.set(t.date,[...n.get(t.date)||[],H(e,t.subjectId).name]);let r=new Map(t.map(e=>[e.day,e.items])),i=[...n.keys()].at(-1);i&&!r.has(i)&&r.set(i,[]);let a=new Map;for(let[e,t]of r){let r=D(e);a.set(r,[...a.get(r)||[],{day:e,items:t,exam:n.get(e)}])}return[...a].map(([t,n])=>{let r=n.flatMap(e=>e.exam||[]);return`
        <details class="card pl-week" data-week="${t}" ${e.openWeeks.has(t)?`open`:``}>
          <summary><h2>${E(t)}</h2><span class="muted">${O(n.reduce((e,t)=>e+T(t.items),0))}${r.length?` · Esame: ${b(r.join(`, `))}`:``}</span></summary>
          ${n.map(({day:t,items:n,exam:r})=>`
                <div class="pl-date${r?` is-exam`:``}">
                  <div class="pl-date-head"><h3>${L(t,{weekday:`long`})} ${Number(t.slice(8))}</h3>${n.length?`<span class="muted">${O(T(n))}</span>`:``}</div>
                  ${r?`<p><strong>Esame: ${b(r.join(`, `))}</strong></p>`:n.length?Je(e,n,t)+Z(e,e.extras.get(t)):`<p class="muted">${e.schedule.isHoliday(t)?`Vacanza`:`Libero`}</p>`}
                </div>`).join(``)}
        </details>`}).join(``)}function $(e,t){return e.map(([e,n])=>`<option value="${b(e)}" ${String(e)===String(t)?`selected`:``}>${b(n)}</option>`).join(``)}function Xe(e){if(e.known)return``;let t=e.missing===0?`già pronto`:e.part>=1?`studiato`:e.part>0?`iniziato`:m(e)?`solo ripasso`:``;return t&&` <span class="muted">(${t})</span>`}function Ze(e,t){let n=v(t);if(!n.length)return``;let r=e=>e.missing===0,i=n.filter(e=>e.known||r(e)).length;return`
    <details class="pl-secs" data-note="${t.id}" ${e.openNotes.has(t.id)?`open`:``}>
      <summary>${n.length===1?`1 sotto-argomento`:`${n.length} sotto-argomenti`}${i?`, ${i} che sai già`:``}</summary>
      <p class="muted">Spunta quelli che sai già: escono dal piano.</p>
      <ul>${n.map((e,n)=>`
            <li><label><input type="checkbox" data-section="${n}" data-of="${t.id}" ${e.known||r(e)?`checked`:``} ${r(e)&&!e.known?`disabled`:``} />
              <span>${b(e.title)}${Xe(e)}</span></label></li>`).join(``)}</ul>
    </details>`}function Qe(e,t){let n=h(t),i=t.kind===`simulazione`,a=t.outside?`Non è nel Programma`:t.finished_on?`Fatto il ${z(t.finished_on)}`:n?O(n):`Niente da fare`;return`
    <li class="pl-note">
      <span class="pl-note-title">${W(t)}${t.exam_weight?` <span class="muted">· ${t.exam_weight}% dell’esame</span>`:``}</span>
      <span class="pl-dur">${a}${t.result?` · <button type="button" class="pl-link" data-edit-result="${t.id}" aria-label="Correggi il voto di ${b(t.title)}">${P(t.result)}</button>`:``}</span>
      ${i?``:`<select data-level="${t.id}" aria-label="Livello di ${b(t.title)}">${$(r.map((e,t)=>[t,e]),t.level)}</select>
             <select data-difficulty="${t.id}" aria-label="Difficoltà di ${b(t.title)}">${$(Object.entries(o),t.difficulty)}</select>`}
      ${Ze(e,t)}
    </li>`}var $e=e=>e===1?``:`, durate ${e>1?`allungate`:`accorciate`} del ${Math.round(Math.abs(e-1)*100)}% sui tuoi tempi`;function et(e){let t=e.exams.filter(e=>e.subject_id&&e.status!==`passed`);return(e.paces.size?``:`<p class="muted pl-hint">Le durate per ora sono stime. Dopo qualche sessione avviata con «Segui il Piano», in <a href="#sessioni">Sessioni</a>, si regolano sui tuoi tempi.</p>`)+t.map(t=>{let n=e.notes.filter(e=>e.subject_id===t.subject_id),r=n.reduce((e,t)=>e+h(t),0);return`
        <section class="card pl-exam" style="${U(e,t.subject_id)}">
          <div class="pl-exam-head">
            <h2>${b(H(e,t.subject_id).name)}</h2>
          </div>
          ${n.length?`<details data-subject="${t.subject_id}" ${e.openSubjects.has(t.subject_id)?`open`:``}>
                   <summary>${n.length} note, ${O(r)} da fare in tutto</summary>
                   ${n.some(e=>e.program_level!==null)?`<p class="muted pl-hint">La teoria segue il Programma: un argomento «Studiato» diventa un ripasso veloce, uno «Padroneggiato» esce dal piano.</p>`:``}
                   ${n.some(e=>e.exam_weight!==null)?`<p class="muted pl-hint">La percentuale dice quanto un capitolo pesa nei temi d’esame: chi pesa di più viene prima e ha più esercizi. La calcola il plugin Obsidian dai PDF dei temi.</p>`:``}
                   ${Object.keys(s).map(e=>[e,n.filter(t=>t.kind===e)]).filter(([,e])=>e.length).map(([n,r])=>`<div class="pl-group"><h3>${s[n]}</h3><span class="muted">${O(r.reduce((e,t)=>e+h(t),0))} da fare${$e(pe(e.paces,t.subject_id,n))}</span></div><ul class="pl-notes">${r.map(t=>Qe(e,t)).join(``)}</ul>`).join(``)}
                 </details>`:`<p class="muted">Nessuna nota nel piano per questa materia.</p>`}
        </section>`}).join(``)}function tt(e,n,r){let i=()=>n.isConnected&&V(e,n,r),a=(e,t,r)=>n.querySelectorAll(e).forEach(e=>e.addEventListener(t,()=>r(e))),o=e=>{r.queue=r.queue.then(async()=>{r.error=``;try{await e(),ge(r)}catch(e){r.error=`Errore: ${e.message}. Ricarica la pagina per vedere i dati salvati.`}i()})},s=async(e,t)=>{let n=r.notes.find(t=>t.id===e);n&&await _e(r,n,t)};Ie(n,r,{save:o,redraw:i}),Ee(n,r,o),Me(n,r,{save:o,redraw:i}),we(n,r.exams,e=>o(async()=>{await e(),r.exams=await _(),await fe(r),await x(r)})),a(`[data-outcome-later]`,`click`,e=>{r.askLater.add(e.closest(`[data-confirm]`).dataset.confirm),i()}),a(`[data-tab]`,`click`,e=>{r.tab=e.dataset.tab,i()});let l=(e,t)=>a(`details[data-${e}]`,`toggle`,n=>n.open?t.add(n.dataset[e]):t.delete(n.dataset[e]));l(`subject`,r.openSubjects),l(`note`,r.openNotes),l(`week`,r.openWeeks),a(`[data-done]`,`change`,e=>{let t=e.checked;o(()=>ue(r,e.dataset.done,t))}),a(`[data-recompute]`,`click`,async()=>{(!(r.planDay?.items||[]).some(e=>!e.done)||await oe(`Rifare il piano di oggi da adesso? Le voci già segnate come fatte restano.`,{ok:`Ricalcola`}))&&o(()=>x(r))});let u=(e,n)=>o(async()=>{await t(e,n),Object.assign(r.exams.find(t=>t.id===e),n),await x(r)});a(`[data-include]`,`change`,e=>u(e.dataset.include,{plan_excluded:!e.checked})),a(`[data-redo]`,`change`,e=>u(e.dataset.redo,{plan_redo:e.checked})),a(`[data-exam]`,`change`,e=>u(e.dataset.exam,{plan_excluded:!1,plan_appointment_id:e.value})),a(`[data-level]`,`change`,e=>o(()=>s(e.dataset.level,{level:Number(e.value),minutes_done:0,finished_on:null,reviews_done:0,review_on:null}))),a(`[data-difficulty]`,`change`,e=>o(()=>s(e.dataset.difficulty,{difficulty:Number(e.value)}))),a(`[data-section]`,`change`,e=>{let t=e.checked;o(()=>{let n=r.notes.find(t=>t.id===e.dataset.of);return s(n.id,c(n,Number(e.dataset.section),t))})})}export{Re as renderPlan};