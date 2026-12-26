import{$t as e,Ct as t,J as n,Lt as r,Nt as i,Rt as a,T as o,lt as s,nt as c,pt as l,rt as u,wt as d}from"./index-CEX9TA-x.js";import{t as f}from"./confirm-DPdcaec5.js";import{d as p,f as m}from"./daily-BRyJ3Rvd.js";import{t as h}from"./obsidian-apeYSwt8.js";import{_ as g,a as _,c as v,d as y,f as b,g as ee,h as x,l as S,m as C,n as te,o as w,p as T,r as ne,s as E,t as re,u as ie}from"./outcome-DANrVaZ2.js";import{i as ae,r as D,t as O}from"./timetable-CboniiLO.js";import{n as k,t as A}from"./format-C85jV6Fl.js";var oe=[[`today`,`Oggi`],[`calendar`,`Calendario`],[`notes`,`Argomenti`]],se=[60,120],ce=()=>{let e=new Date;return Math.ceil((e.getHours()*60+e.getMinutes())/5)*5},j=e=>`${String(Math.floor(e/60)).padStart(2,`0`)}:${String(e%60).padStart(2,`0`)}`,M=(e,t)=>new Date(e+`T12:00:00`).toLocaleDateString(`it-IT`,t),N=e=>M(e,{weekday:`long`,day:`numeric`,month:`long`}),P=e=>M(e,{day:`numeric`,month:`short`});async function le(e){e.innerHTML=`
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
  `;let r=e.querySelector(`#pl-status`),i=e.querySelector(`#pl-body`);try{let e=m(),[a,f,h,g,_,v,y]=await Promise.all([l(),s(),c(),u(),d(),t(),n(e)]);if(!i.isConnected)return;let b={today:e,notes:a,exams:f,subjects:new Map(h.map(e=>[e.id,e])),schedule:O({blocks:g,plan:_,days:v}),planDay:y,rest:null,moreTime:[],tab:`today`,askLater:new Set,openSubjects:new Set,openNotes:new Set,openWeeks:new Set([D(e),D(p(e,7))]),error:``,queue:Promise.resolve()};if(!b.planDay){let t=F(b,[]);if(t.length&&(b.planDay=await o(e,t)),!i.isConnected)return}I(b),B(r,i,b)}catch(e){r.textContent=`Errore: `+(e.message||String(e))}}function F(e,t){let n=S({notes:e.notes,exams:T(e.exams,e.today),blocksOn:e.schedule.blocksOn,from:e.today,fromMinutes:Math.max(ce(),...t.map(e=>e.end))}).days[0]?.items||[];return[...t,...n.map(e=>({...e,id:crypto.randomUUID(),done:!1}))]}function I(e){let t=e.planDay?.items||[],n={notes:v(e.notes,t,e.today),exams:T(e.exams,e.today),blocksOn:e.schedule.blocksOn,from:p(e.today,1)};e.rest=S(n),e.moreTime=e.rest.share<100?se.map(e=>C(n,e)):[]}function ue({share:e,missing:t},n){let r=n.filter(n=>!n.missing&&(t||n.share>e)),i=r.filter((e,t)=>e.share>(r[t-1]?.share??-1));if(!i.length)return``;let a=e=>e.share===100?`tutto`:e.share?`${L(e.share)} degli esercizi`:`solo la teoria`;return` Studiando di più ogni giorno: con ${i.map(e=>`${A(e.minutes)} entra ${a(e)}`).join(`, con `)}.`}var L=e=>`${[8,11].includes(e)||e>=80&&e<90?`l’`:`il `}${e}%`;function de(e){let t=T(e.exams,e.today);if(!e.notes.length)return`Non ci sono ancora note da studiare nel piano.`;if(!t.length)return`Nessun esame nel piano: scegli qui sotto quali programmare.`;let{share:n,missing:r,cut:i,unplaced:a}=e.rest,o=ae(D(e.today),p(t.at(-1).date,-1)).find(t=>t>e.today&&!e.schedule.weekIdOn(t)),s=o?` Attenzione: l’Orario è vuoto nella settimana ${k(o)}.`:a.length?` ${a.length===1?`Una simulazione non trova`:`${a.length} simulazioni non trovano`} un blocco di 3 ore libero.`:``,c=o?``:ue(e.rest,e.moreTime);return r?`Le ore non bastano per tutto: il piano fa stare il possibile, prima la teoria.${c}${s}`:n<100?`Entra tutta la teoria e ${L(n)} degli esercizi: ne restano fuori ${A(i)}.${c}${s}`:`Entra tutto, esercizi compresi.${s}`}function R(e,t){let n=t.subject_id,{shares:r,missingTheory:i,unplaced:a}=e.rest;if(!e.notes.some(e=>e.subject_id===n))return`Nessun argomento caricato: per ora non c’è niente da programmare`;if(!r.has(n))return`Nel piano`;let o=i.get(n)||0,s=r.get(n),c=a.filter(e=>e.subject_id===n).length,l=o?`Restano fuori ${A(o)} di teoria e gli esercizi`:s===100?`Entra tutto`:s?`Tutta la teoria e ${L(s)} degli esercizi`:`Solo la teoria, senza esercizi`;return c?`${l}; ${c===1?`1 simulazione fuori`:`${c} simulazioni fuori`}`:l}function z(t){let n=t.exams.filter(e=>e.subject_id&&e.status!==`passed`);return n.length?`
    <section class="card pl-choose">
      <h2>Esami da programmare</h2>
      <ul>
        ${n.map(n=>{let r=ie(n,t.today),i=b(n,t.today),a=i||r.find(e=>e.id===n.plan_appointment_id)||r[0],o=e(V(t,n.subject_id).name);return`
              <li class="${i?``:`is-off`}" style="${H(t,n.subject_id)}">
                <label class="pl-pick"><input type="checkbox" data-include="${n.id}" ${i?`checked`:``} ${r.length?``:`disabled`} /><strong>${o}</strong></label>
                ${r.length?`<select data-exam="${n.id}" aria-label="Appello di ${o}">${$(r.map(e=>[e.id,`${e.label||`Appello`}, ${P(e.exam_date)}`]),a.id)}</select>`:`<a href="#esami">Aggiungi un appello</a>`}
                <span class="muted">${i?R(t,n):r.length?`Fuori dal piano`:`Nessun appello in programma`}</span>
              </li>`}).join(``)}
      </ul>
    </section>`:``}function B(t,n,r){t.textContent=de(r),n.innerHTML=`
    ${r.error?`<p class="muted tt-err" role="alert">${e(r.error)}</p>`:``}
    ${ne(r.exams,r.today).filter(({exam:e,appt:t})=>!e.plan_excluded&&!r.askLater.has(t.id)).map(e=>te(e,{later:!0})).join(``)}
    ${z(r)}
    <div class="tt-tabs" role="group" aria-label="Vista del piano">
      ${oe.map(([e,t])=>`<button type="button" class="ghost tt-tab${r.tab===e?` active`:``}" data-tab="${e}" aria-pressed="${r.tab===e}">${t}</button>`).join(``)}
    </div>
    ${r.tab===`today`?me(r):r.tab===`calendar`?he(r):ve(r)}
  `,ye(t,n,r)}var V=(e,t)=>e.subjects.get(t)||{name:`Materia`,color:`#888`},H=(t,n)=>`--subj:${e(V(t,n).color||`#888`)}`;function U(t,n=t.title,r=``){return`<a href="${e(h(t.vault_path,r))}" title="Apri in Obsidian">${e(n)}</a>`}var W=(e,t)=>t.note_ids.map(t=>e.notes.find(e=>e.id===t)).filter(Boolean);function G(e,t){let[n]=t;if(n.type===`finale`)return`Formule, errori tipici e correzioni delle simulazioni`;let r=W(e,n);if(n.type===`ripasso`)return r.map(e=>U(e)).join(` · `);if(!r.length)return``;let i=new Map;for(let e of t.flatMap(e=>e.topics||[]))i.has(e.title)||i.set(e.title,e.again);return[...i].map(([e,t])=>{let n=r[0].sections?.find(t=>t.title===e)?.anchor||e;return U(r[0],e,n)+(t?` (continua)`:``)}).join(` · `)}function K(e,t){if(t.type===`finale`||t.type===`ripasso`)return w[t.type];let[n]=W(e,t);return n?U(n):`Nota eliminata`}function q(e){let t=[];for(let n of e){let e=t.at(-1)?.[0];e&&e.type===n.type&&e.subject_id===n.subject_id&&e.note_ids.join()===n.note_ids.join()?t.at(-1).push(n):t.push([n])}return t}var J=e=>e.reduce((e,t)=>e+t.end-t.start,0);function Y(t,n){let[r]=n,i=r.type===`finale`||r.type===`ripasso`?``:`${w[r.type]} · `;return`<span class="pl-subject">${e(V(t,r.subject_id).name)}</span> · ${i}${A(J(n))}`}function fe(e,t,n){return`
    <li class="pl-act${t.every(e=>e.done)?` is-done`:``}" style="${H(e,t[0].subject_id)}">
      <h3>${K(e,t[0])}</h3>
      <p class="pl-meta">${Y(e,t)}</p>
      <ul class="pl-rows">${t.map(t=>{let r=`${j(t.start)}–${j(t.end)}`;return`
            <li class="pl-row${t.done?` is-done`:``}">
              ${n?`<label class="pl-time"><input type="checkbox" data-done="${t.id}" ${t.done?`checked`:``} aria-label="Fatto dalle ${j(t.start)} alle ${j(t.end)}" />${r}</label>`:`<span class="pl-time">${r}</span>`}
              <span class="pl-topics">${G(e,[t])}</span>
            </li>`}).join(``)}</ul>
    </li>`}function X(e,t,{title:n,checkable:r=!1,note:i=``,foot:a=``}){let o=J(t.filter(e=>e.done)),s=A(J(t));return`
    <section class="card pl-day">
      <div class="pl-day-head">
        <h2>${n}</h2>
        ${t.length?`<span class="muted">${r?`${A(o)} fatte su ${s}`:s}</span>`:``}
      </div>
      ${i}
      ${t.length?`<ul class="pl-acts">${q(t).map(t=>fe(e,t,r)).join(``)}</ul>`:``}
      ${a}
    </section>`}function pe(e,t){let n=Math.round((new Date(t+`T12:00:00`)-new Date(e.today+`T12:00:00`))/864e5);return n===1?`domani`:`tra ${n} giorni`}function Z(t){let n=T(t.exams,t.today);return n.length?`
    <section class="card pl-exams">
      <h2>Esami</h2>
      ${n.map(n=>{let r=t.notes.filter(e=>e.subject_id===n.subjectId),i=r.reduce((e,t)=>e+y(t),0),a=r.reduce((e,t)=>e+t.minutes_done,0),o=a+i?Math.round(a/(a+i)*100):100;return`
            <div class="pl-goal" style="${H(t,n.subjectId)}">
              <div class="pl-goal-head"><strong>${e(V(t,n.subjectId).name)}</strong><span>${pe(t,n.date)}</span></div>
              <div class="pl-bar" role="img" aria-label="Studiato il ${o}%"><i style="width:${o}%"></i></div>
              <p class="pl-meta">${P(n.date)} · ${a?`${A(a)} fatte, `:``}${A(i)} da fare</p>
            </div>`}).join(``)}
    </section>`:``}function me(t){let n=t.planDay?.items||[],r=t.rest.days.find(e=>e.items.length),i=t.exams.find(e=>(e.exam_appointments||[]).some(n=>n.exam_date===t.today&&n.outcome===`scheduled`&&!e.plan_excluded)),a=i?`<p><strong>Oggi hai l’esame di ${e(i.title)}.</strong></p>`:``,o=r?X(t,r.items,{title:N(r.day)}):``,s=`<button type="button" class="ghost" data-recompute>${n.length?`Ricalcola da adesso`:`Controlla di nuovo`}</button>`;return n.length?`
    <div class="pl-cols">
      <div>
        ${X(t,n,{title:N(t.today),checkable:!0,note:a,foot:`<div class="pl-foot"><span class="muted">Quello che non spunti torna nei prossimi giorni.</span>${s}</div>`})}
      </div>
      <aside>
        ${Z(t)}
        ${r?`<section class="card pl-next"><div class="pl-day-head"><h2>${N(r.day)}</h2><span class="muted">${A(J(r.items))}</span></div>${Q(t,r.items)}</section>`:``}
      </aside>
    </div>`:`
      <div class="pl-cols">
        <div>
          <section class="card pl-rest">
            ${a}
            <p>Per il resto di oggi non c’è niente nel piano. Le ore di studio vengono dall’<a href="#orario">Orario</a>.</p>
            ${s}
          </section>
          ${o}
        </div>
        <aside>${Z(t)}</aside>
      </div>`}function Q(e,t){return`<ul class="pl-brief">${q(t).map(t=>`
        <li class="pl-act" style="${H(e,t[0].subject_id)}">
          <h4>${K(e,t[0])}</h4>
          <p class="pl-meta">${j(t[0].start)}–${j(t.at(-1).end)} · ${Y(e,t)}</p>
          <p class="pl-topics">${G(e,t)}</p>
        </li>`).join(``)}</ul>`}function he(t){let{days:n}=t.rest;if(!n.length)return`<p class="muted">Non ci sono giorni da programmare.</p>`;let r=new Map;for(let e of T(t.exams,t.today))r.set(e.date,[...r.get(e.date)||[],V(t,e.subjectId).name]);let i=new Map(n.map(e=>[e.day,e.items])),a=[...r.keys()].at(-1);a&&!i.has(a)&&i.set(a,[]);let o=new Map;for(let[e,t]of i){let n=D(e);o.set(n,[...o.get(n)||[],{day:e,items:t,exam:r.get(e)}])}return[...o].map(([n,r])=>{let i=r.flatMap(e=>e.exam||[]);return`
        <details class="card pl-week" data-week="${n}" ${t.openWeeks.has(n)?`open`:``}>
          <summary><h2>${k(n)}</h2><span class="muted">${A(r.reduce((e,t)=>e+J(t.items),0))}${i.length?` · Esame: ${e(i.join(`, `))}`:``}</span></summary>
          ${r.map(({day:n,items:r,exam:i})=>`
                <div class="pl-date${i?` is-exam`:``}">
                  <div class="pl-date-head"><h3>${M(n,{weekday:`long`})} ${Number(n.slice(8))}</h3>${r.length?`<span class="muted">${A(J(r))}</span>`:``}</div>
                  ${i?`<p><strong>Esame: ${e(i.join(`, `))}</strong></p>`:r.length?Q(t,r):`<p class="muted">Libero</p>`}
                </div>`).join(``)}
        </details>`}).join(``)}function $(t,n){return t.map(([t,r])=>`<option value="${e(t)}" ${String(t)===String(n)?`selected`:``}>${e(r)}</option>`).join(``)}function ge(t,n){let r=g(n);if(!r.length)return``;let i=r.filter(e=>e.known).length;return`
    <details class="pl-secs" data-note="${n.id}" ${t.openNotes.has(n.id)?`open`:``}>
      <summary>${r.length===1?`1 sotto-argomento`:`${r.length} sotto-argomenti`}${i?`, ${i} che sai già`:``}</summary>
      <p class="muted">Spunta quelli che sai già: escono dal piano.</p>
      <ul>${r.map((t,r)=>`
            <li><label><input type="checkbox" data-section="${r}" data-of="${n.id}" ${t.known?`checked`:``} />
              <span>${e(t.title)}${!t.known&&t.part>=1?` <span class="muted">(studiato)</span>`:!t.known&&t.part>0?` <span class="muted">(iniziato)</span>`:``}</span></label></li>`).join(``)}</ul>
    </details>`}function _e(t,n){let r=y(n),i=n.kind===`simulazione`,a=n.finished_on?`Fatto il ${P(n.finished_on)}`:r?A(r):`Niente da fare`;return`
    <li class="pl-note">
      <span class="pl-note-title">${U(n)}</span>
      <span class="pl-dur">${a}</span>
      ${i?``:`<select data-level="${n.id}" aria-label="Livello di ${e(n.title)}">${$(E.map((e,t)=>[t,e]),n.level)}</select>
             <select data-difficulty="${n.id}" aria-label="Difficoltà di ${e(n.title)}">${$(Object.entries(_),n.difficulty)}</select>`}
      ${ge(t,n)}
    </li>`}function ve(t){return t.exams.filter(e=>e.subject_id&&e.status!==`passed`).map(n=>{let r=t.notes.filter(e=>e.subject_id===n.subject_id),i=r.reduce((e,t)=>e+y(t),0);return`
        <section class="card pl-exam" style="${H(t,n.subject_id)}">
          <div class="pl-exam-head">
            <h2>${e(V(t,n.subject_id).name)}</h2>
          </div>
          ${r.length?`<details data-subject="${n.subject_id}" ${t.openSubjects.has(n.subject_id)?`open`:``}>
                   <summary>${r.length} note, ${A(i)} da fare in tutto</summary>
                   ${Object.keys(w).map(e=>[e,r.filter(t=>t.kind===e)]).filter(([,e])=>e.length).map(([e,n])=>`<div class="pl-group"><h3>${w[e]}</h3><span class="muted">${A(n.reduce((e,t)=>e+y(t),0))} da fare</span></div><ul class="pl-notes">${n.map(e=>_e(t,e)).join(``)}</ul>`).join(``)}
                 </details>`:`<p class="muted">Nessuna nota nel piano per questa materia.</p>`}
        </section>`}).join(``)}function ye(e,t,n){let c=()=>t.isConnected&&B(e,t,n),u=(e,n,r)=>t.querySelectorAll(e).forEach(e=>e.addEventListener(n,()=>r(e))),d=e=>{n.queue=n.queue.then(async()=>{n.error=``;try{await e(),I(n)}catch(e){n.error=`Errore: ${e.message}. Ricarica la pagina per vedere i dati salvati.`}c()})},p=async(e,t)=>{let r=n.notes.find(t=>t.id===e);r&&Object.assign(r,await a(e,t))},m=async()=>{let e=F(n,(n.planDay?.items||[]).filter(e=>e.done));n.planDay?n.planDay=await r(n.planDay.id,e):e.length&&(n.planDay=await o(n.today,e))};re(t,n.exams,e=>d(async()=>{await e(),[n.exams,n.notes]=await Promise.all([s(),l()]),await m()})),u(`[data-outcome-later]`,`click`,e=>{n.askLater.add(e.closest(`[data-confirm]`).dataset.confirm),c()}),u(`[data-tab]`,`click`,e=>{n.tab=e.dataset.tab,c()});let h=(e,t)=>u(`details[data-${e}]`,`toggle`,n=>n.open?t.add(n.dataset[e]):t.delete(n.dataset[e]));h(`subject`,n.openSubjects),h(`note`,n.openNotes),h(`week`,n.openWeeks),u(`[data-done]`,`change`,e=>{let t=e.checked;d(async()=>{let i=n.planDay.items.find(t=>t.id===e.dataset.done);if(!i||i.done===t)return;let a=n.planDay.items.map(e=>e===i?{...e,done:t}:e);n.planDay=await r(n.planDay.id,a);for(let e of i.note_ids){let r=n.notes.find(t=>t.id===e);r&&await p(e,x(r,i,n.today,t))}})}),u(`[data-recompute]`,`click`,async()=>{(!(n.planDay?.items||[]).some(e=>!e.done)||await f(`Rifare il piano di oggi da adesso? Le voci già segnate come fatte restano.`,{ok:`Ricalcola`}))&&d(m)});let g=(e,t)=>d(async()=>{await i(e,t),Object.assign(n.exams.find(t=>t.id===e),t),await m()});u(`[data-include]`,`change`,e=>g(e.dataset.include,{plan_excluded:!e.checked})),u(`[data-exam]`,`change`,e=>g(e.dataset.exam,{plan_excluded:!1,plan_appointment_id:e.value})),u(`[data-level]`,`change`,e=>d(()=>p(e.dataset.level,{level:Number(e.value),minutes_done:0,finished_on:null,reviews_done:0}))),u(`[data-difficulty]`,`change`,e=>d(()=>p(e.dataset.difficulty,{difficulty:Number(e.value)}))),u(`[data-section]`,`change`,e=>{let t=e.checked;d(()=>{let r=n.notes.find(t=>t.id===e.dataset.of);return p(r.id,ee(r,Number(e.dataset.section),t))})})}export{le as renderPlan};