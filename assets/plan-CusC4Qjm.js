import{Ct as e,Ht as t,Mt as n,cn as r,ct as i,gt as a,jt as o,lt as s,pt as c,tt as l,ut as u,xt as d}from"./index-DPqLTEfg.js";import{t as f}from"./confirm-DoTiNOz6.js";import{d as p,f as ee}from"./daily-VoIvH0LI.js";import{a as m,c as h,d as g,i as te,l as _,n as v,o as y,p as b,r as x,s as S,u as C}from"./state-0BgybOAY.js";import{t as w}from"./obsidian-apeYSwt8.js";import{_ as ne,c as re,d as ie,f as ae,l as oe,n as T,p as E,r as se,t as ce,u as D,v as le,y as ue}from"./plan-BK6ltDbe.js";import{n as O,o as k,r as de,s as fe,t as A}from"./format-CkCJLQar.js";import{n as pe,r as me,t as he}from"./outcome-BUBq7znq.js";var j=e=>e.toLocaleString(`it-IT`,{maximumFractionDigits:2}),M=({score:e,max:t})=>`${j(e)}/${j(t)}`,N=(e,t)=>e.notes.filter(e=>e.subject_id===t&&e.result).sort((e,t)=>e.result.day.localeCompare(t.result.day)||e.position-t.position);function ge(e,t){let n=N(e,t);return n.length?`<p class="pl-meta">Simulazioni: ${n.map(e=>M(e.result)).join(`, `)}</p>`:``}function _e(e){let t=ie(e.notes).filter(t=>!e.askLater.has(t.id)),n=e.notes.find(t=>t.id===e.editResult);return(n?[n]:t).map(t=>ve(e,t)).join(``)}function ve(e,t){let{name:n,color:i}=e.subjects.get(t.subject_id)||{name:`Materia`,color:`#888`},a=t.result?.max??N(e,t.subject_id).at(-1)?.result.max??``,o=e.notes.filter(e=>e.subject_id===t.subject_id&&e.kind===`teoria`);return`
    <form class="card pl-result" data-result="${t.id}" style="--subj:${r(i||`#888`)}">
      <h2>Com’è andata ${r(t.title)}?</h2>
      <p class="muted">${r(n)}</p>
      <div class="pl-score">
        <label>Punti <input name="score" type="number" min="0" step="any" inputmode="decimal" required value="${t.result?.score??``}" /></label>
        <label>su <input name="max" type="number" min="1" step="any" inputmode="decimal" required value="${a}" /></label>
      </div>
      ${o.length?`<fieldset>
               <legend>Su quali argomenti hai perso punti?</legend>
               <p class="muted">Tornano nel piano con più tempo, esercizi compresi. Se è andato tutto bene, non spuntare niente.</p>
               <ul>${o.map(e=>`<li><label><input type="checkbox" name="weak" value="${e.id}" ${t.result?.weak.includes(e.id)?`checked`:``} /><span>${r(e.title)}</span></label></li>`).join(``)}</ul>
             </fieldset>`:``}
      <div class="pl-result-actions">
        <button type="submit">Salva</button>
        <button type="button" class="ghost" data-result-later>${t.result?`Annulla`:`Più tardi`}</button>
      </div>
    </form>`}function ye(e,t,{save:n,redraw:r}){e.querySelectorAll(`[data-result]`).forEach(e=>{let i=t.notes.find(t=>t.id===e.dataset.result);e.max.addEventListener(`input`,()=>e.score.setCustomValidity(``)),e.score.addEventListener(`input`,()=>e.score.setCustomValidity(``)),e.addEventListener(`submit`,r=>{r.preventDefault();let a=new FormData(e),o={score:Number(a.get(`score`)),max:Number(a.get(`max`)),weak:a.getAll(`weak`)};if(o.score>o.max)return e.score.setCustomValidity(`I punti superano il massimo.`),e.score.reportValidity();n(async()=>{await h(t,i,o),t.editResult=null})}),e.querySelector(`[data-result-later]`).addEventListener(`click`,()=>{t.askLater.add(i.id),t.editResult=null,r()})}),e.querySelectorAll(`[data-edit-result]`).forEach(n=>n.addEventListener(`click`,()=>{t.editResult=n.dataset.editResult,r(),e.querySelector(`[data-result]`)?.scrollIntoView({block:`center`})}))}var be=[[`today`,`Oggi`],[`calendar`,`Calendario`],[`notes`,`Argomenti`]],P=6,F=(e,t)=>new Date(e+`T12:00:00`).toLocaleDateString(`it-IT`,t),I=e=>F(e,{weekday:`long`,day:`numeric`,month:`long`}),L=e=>F(e,{day:`numeric`,month:`short`});async function xe(t){t.innerHTML=`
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
  `;let r=t.querySelector(`#pl-status`),f=t.querySelector(`#pl-body`);try{let t=ee(),[m,h,g,_,v,y,b,x,S]=await Promise.all([d(),a(),s(),u(),n(),o(),l(t),i(),c()]),C=await e([...new Set(m.map(e=>e.subject_id))]);if(!f.isConnected)return;let w=await te({today:t,notes:m,exams:h,subjects:new Map(g.map(e=>[e.id,e])),schedule:de({blocks:_,plan:v,days:y,events:S}),planDay:b,items:x,programNotes:C});if(!f.isConnected)return;z(r,f,Object.assign(w,{tab:`today`,askLater:new Set,editResult:null,openSubjects:new Set,openNotes:new Set,openWeeks:new Set([k(t),k(p(t,7))]),error:``,queue:Promise.resolve()}))}catch(e){r.textContent=`Errore: `+(e.message||String(e))}}function Se({share:e,missing:t},n){let r=n.filter(n=>!n.missing&&(t||n.share>e)),i=r.filter((e,t)=>e.share>(r[t-1]?.share??-1));if(!i.length)return``;let a=e=>e.share===100?`tutto`:e.share?`${R(e.share)} degli esercizi`:`solo la teoria`;return` Studiando di più ogni giorno: con ${i.map(e=>`${A(e.minutes)} entra ${a(e)}`).join(`, con `)}.`}var R=e=>`${[8,11].includes(e)||e>=80&&e<90?`l’`:`il `}${e}%`;function Ce(e){let t=E(e.exams,e.today);if(!e.notes.length)return`Non ci sono ancora note da studiare nel piano.`;if(!t.length)return`Nessun esame nel piano: scegli qui sotto quali programmare.`;let{share:n,missing:r,cut:i,unplaced:a}=e.rest,o=fe(k(e.today),p(t.at(-1).date,-1)).find(t=>t>e.today&&!e.schedule.weekIdOn(t)),s=o?` Attenzione: l’Orario è vuoto nella settimana ${O(o)}.`:a.length?` ${a.length===1?`Una simulazione non trova`:`${a.length} simulazioni non trovano`} un blocco di 3 ore libero.`:``,c=o?``:Se(e.rest,e.moreTime);return r?`Le ore non bastano per tutto: il piano fa stare il possibile, prima la teoria.${c}${s}`:n<100?`Entra tutta la teoria e ${R(n)} degli esercizi: ne restano fuori ${A(i)}.${c}${s}`:`Entra tutto, esercizi compresi.${s}`}function we(e,t){let n=t.subject_id,{shares:r,missingTheory:i,unplaced:a}=e.rest;if(!e.notes.some(e=>e.subject_id===n))return`Nessun argomento caricato: per ora non c’è niente da programmare`;if(!r.has(n))return`Nel piano`;let o=i.get(n)||0,s=r.get(n),c=a.filter(e=>e.subject_id===n).length,l=o?`Restano fuori ${A(o)} di teoria e gli esercizi`:s===100?`Entra tutto`:s?`Tutta la teoria e ${R(s)} degli esercizi`:`Solo la teoria, senza esercizi`;return c?`${l}; ${c===1?`1 simulazione fuori`:`${c} simulazioni fuori`}`:l}function Te(e){let t=e.exams.filter(e=>e.subject_id&&e.status!==`passed`);return t.length?`
    <section class="card pl-choose">
      <h2>Esami da programmare</h2>
      <ul>
        ${t.map(t=>{let n=re(t,e.today),i=ae(t,e.today),a=i||n.find(e=>e.id===t.plan_appointment_id)||n[0],o=r(B(e,t.subject_id).name);return`
              <li class="${i?``:`is-off`}" style="${V(e,t.subject_id)}">
                <label class="pl-pick"><input type="checkbox" data-include="${t.id}" ${i?`checked`:``} ${n.length?``:`disabled`} /><strong>${o}</strong></label>
                ${n.length?`<select data-exam="${t.id}" aria-label="Appello di ${o}">${$(n.map(e=>[e.id,`${e.label||`Appello`}, ${L(e.exam_date)}`]),a.id)}</select>`:`<a href="#esami">Aggiungi un appello</a>`}
                <span class="muted">${i?we(e,t):n.length?`Fuori dal piano`:`Nessun appello in programma`}</span>
              </li>`}).join(``)}
      </ul>
    </section>`:``}function z(e,t,n){e.textContent=Ce(n),t.innerHTML=`
    ${n.error?`<p class="muted tt-err" role="alert">${r(n.error)}</p>`:``}
    ${me(n.exams,n.today).filter(({exam:e,appt:t})=>!e.plan_excluded&&!n.askLater.has(t.id)).map(e=>pe(e,{later:!0})).join(``)}
    ${_e(n)}
    ${Te(n)}
    <div class="tt-tabs" role="group" aria-label="Vista del piano">
      ${be.map(([e,t])=>`<button type="button" class="ghost tt-tab${n.tab===e?` active`:``}" data-tab="${e}" aria-pressed="${n.tab===e}">${t}</button>`).join(``)}
    </div>
    ${n.tab===`today`?ke(n):n.tab===`calendar`?Ae(n):Fe(n)}
  `,Ie(e,t,n)}var B=(e,t)=>e.subjects.get(t)||{name:`Materia`,color:`#888`},V=(e,t)=>`--subj:${r(B(e,t).color||`#888`)}`;function H(e,t=e.title,n=``){return`<a href="${r(w(e.vault_path,n))}" title="Apri in Obsidian">${r(t)}</a>`}var U=(e,t)=>t.note_ids.map(t=>e.notes.find(e=>e.id===t)).filter(Boolean);function W(e,t){let[n]=t;if(n.type===`correzione`)return`Rivedi gli errori e scrivi il voto`;let r=U(e,n);if(n.type===`finale`){let e=`Formule, errori tipici e correzioni delle simulazioni`;return r.length?`${e}: ${r.map(e=>H(e)).join(` · `)}`:e}if(n.type===`ripasso`)return r.map(e=>H(e)).join(` · `);if(!r.length)return``;let i=new Map;for(let e of t.flatMap(e=>e.topics||[]))i.has(e.title)||i.set(e.title,e);let a=[...i.values()].every(e=>e.review),o=[...i.values()].map(e=>{let{title:t,again:n}=e,i=ue(r[0]).find(e=>e.title===t)?.anchor??t;return H(r[0],t,i)+(n?` (continua)`:``)+(e.review&&!a?` (ripasso)`:``)}),s=a&&o.length?`Ripasso veloce: `:``;if(o.length<=7)return s+o.join(` · `);let c=o.slice(P);return`${s}${o.slice(0,P).join(` · `)}<details class="pl-more"><summary>e altri ${c.length} argomenti</summary>${c.join(` · `)}</details>`}function G(e,t){if(t.type===`finale`||t.type===`ripasso`)return T[t.type];let[n]=U(e,t);return n?H(n):`Nota eliminata`}function K(e){let t=[];for(let n of e){let e=t.at(-1)?.[0];e&&e.type===n.type&&e.subject_id===n.subject_id&&e.note_ids.join()===n.note_ids.join()?t.at(-1).push(n):t.push([n])}return t}function q(e,t){let[n]=t,i=n.type===`finale`||n.type===`ripasso`?``:`${T[n.type]} · `;return`<span class="pl-subject">${r(B(e,n.subject_id).name)}</span> · ${i}${A(b(t))}`}function Ee(e,t,n){return`
    <li class="pl-act${t.every(e=>e.done)?` is-done`:``}" style="${V(e,t[0].subject_id)}">
      <h3>${G(e,t[0])}</h3>
      <p class="pl-meta">${q(e,t)}</p>
      <ul class="pl-rows">${t.map(t=>{let r=`${g(t.start)}–${g(t.end)}`;return`
            <li class="pl-row${t.done?` is-done`:``}">
              ${n?`<label class="pl-time"><input type="checkbox" data-done="${t.id}" ${t.done?`checked`:``} aria-label="Fatto dalle ${g(t.start)} alle ${g(t.end)}" />${r}</label>`:`<span class="pl-time">${r}</span>`}
              <div class="pl-topics">${W(e,[t])}</div>
            </li>`}).join(``)}</ul>
    </li>`}function J(e,t,{title:n,checkable:r=!1,note:i=``,foot:a=``,extra:o=``}){let s=b(t.filter(e=>e.done)),c=A(b(t));return`
    <section class="card pl-day">
      <div class="pl-day-head">
        <h2>${n}</h2>
        ${t.length?`<span class="muted">${r?`${A(s)} fatte su ${c}`:c}</span>`:``}
      </div>
      ${i}
      ${t.length?`<ul class="pl-acts">${K(t).map(t=>Ee(e,t,r)).join(``)}</ul>`:``}
      ${a}
      ${o}
    </section>`}function Y(e,t,n=!1){return t?.length?`
    <div class="pl-extra">
      <div class="pl-extra-head"><h3>In più, per arrivare al 100%</h3><span>${A(b(t))}</span></div>
      ${n?`<p class="muted">Solo se ti avanza tempo: quello che non fai si divide nei giorni dopo.</p>`:``}
      <ul>${t.map(t=>{let i=`<strong>${G(e,t)}</strong> <span class="pl-meta">${r(B(e,t.subject_id).name)} · ${T[t.type]} · ${A(b([t]))}</span>`,a=W(e,[t]);return`
            <li class="${t.done?`is-done`:``}">
              ${n?`<input type="checkbox" data-done="${t.id}" ${t.done?`checked`:``} aria-label="Fatto in più" />`:``}
              <div>${i}${a?`<div class="pl-topics">${a}</div>`:``}</div>
            </li>`}).join(``)}</ul>
    </div>`:``}function De(e){let t=[...e.extras.keys()].filter(t=>t>e.today).sort()[0];return t?`<p class="muted pl-extra-none">Gli extra per arrivare al 100% cominciano ${I(t)}.</p>`:``}function Oe(e,t){let n=Math.round((new Date(t+`T12:00:00`)-new Date(e.today+`T12:00:00`))/864e5);return n===1?`domani`:`tra ${n} giorni`}function X(e){let t=E(e.exams,e.today);return t.length?`
    <section class="card pl-exams">
      <h2>Esami</h2>
      ${t.map(t=>{let n=e.notes.filter(e=>e.subject_id===t.subjectId),i=n.reduce((e,t)=>e+D(t),0),a=n.reduce((e,t)=>e+t.minutes_done,0),o=a+i?Math.round(a/(a+i)*100):100;return`
            <div class="pl-goal" style="${V(e,t.subjectId)}">
              <div class="pl-goal-head"><strong>${r(B(e,t.subjectId).name)}</strong><span>${Oe(e,t.date)}</span></div>
              <div class="pl-bar" role="img" aria-label="Studiato il ${o}%"><i style="width:${o}%"></i></div>
              <p class="pl-meta">${L(t.date)} · ${a?`${A(a)} fatte, `:``}${A(i)} da fare</p>
              ${ge(e,t.subjectId)}
            </div>`}).join(``)}
    </section>`:``}var Z=`<p>Oggi è vacanza: lo studio passa agli altri giorni. Per studiare lo stesso, togli la vacanza dal calendario della <a href="#home">Home</a>.</p>`;function ke(e){let t=e.planDay?.items||[],n=e.rest.days.find(e=>e.items.length),i=e.exams.find(t=>(t.exam_appointments||[]).some(n=>n.exam_date===e.today&&n.outcome===`scheduled`&&!t.plan_excluded)),a=e.schedule.isHoliday(e.today),o=i?`<p><strong>Oggi hai l’esame di ${r(i.title)}.</strong></p>`:``,s=n?Y(e,e.extras.get(n.day)):``,c=n?J(e,n.items,{title:I(n.day),extra:s}):``,l=e.planDay?.extras||[],u=t.some(e=>!e.done&&e.end<=x()),d=`<button type="button" class="ghost" data-recompute>${t.length?`Ricalcola da adesso`:`Controlla di nuovo`}</button>`;return t.length?`
    <div class="pl-cols">
      <div>
        ${J(e,t,{title:I(e.today),checkable:!0,note:o+(a?Z:``),foot:a?``:`<div class="pl-foot"><span class="muted">${u?`Per spostare più avanti le voci già passate, ricalcola.`:`Quello che non spunti torna nei prossimi giorni.`}</span>${d}</div>`,extra:Y(e,l,!0)||De(e)})}
        ${n?`<section class="card pl-next"><div class="pl-day-head"><h2>${I(n.day)}</h2><span class="muted">${A(b(n.items))}</span></div>${Q(e,n.items)}${s}</section>`:``}
      </div>
      <aside>
        ${X(e)}
      </aside>
    </div>`:`
      <div class="pl-cols">
        <div>
          <section class="card pl-rest">
            ${o}
            ${a?Z:`<p>Per il resto di oggi non c’è niente nel piano. Le ore di studio vengono dall’<a href="#orario">Orario</a>.</p>${d}`}
          </section>
          ${l.length?`<section class="card">${Y(e,l,!0)}</section>`:``}
          ${c}
        </div>
        <aside>${X(e)}</aside>
      </div>`}function Q(e,t){return`<ul class="pl-brief">${K(t).map(t=>`
        <li class="pl-act" style="${V(e,t[0].subject_id)}">
          <h4>${G(e,t[0])}</h4>
          <p class="pl-meta">${g(t[0].start)}–${g(t.at(-1).end)} · ${q(e,t)}</p>
          <div class="pl-topics">${W(e,t)}</div>
        </li>`).join(``)}</ul>`}function Ae(e){let{days:t}=e.rest;if(!t.length)return`<p class="muted">Non ci sono giorni da programmare.</p>`;let n=new Map;for(let t of E(e.exams,e.today))n.set(t.date,[...n.get(t.date)||[],B(e,t.subjectId).name]);let i=new Map(t.map(e=>[e.day,e.items])),a=[...n.keys()].at(-1);a&&!i.has(a)&&i.set(a,[]);let o=new Map;for(let[e,t]of i){let r=k(e);o.set(r,[...o.get(r)||[],{day:e,items:t,exam:n.get(e)}])}return[...o].map(([t,n])=>{let i=n.flatMap(e=>e.exam||[]);return`
        <details class="card pl-week" data-week="${t}" ${e.openWeeks.has(t)?`open`:``}>
          <summary><h2>${O(t)}</h2><span class="muted">${A(n.reduce((e,t)=>e+b(t.items),0))}${i.length?` · Esame: ${r(i.join(`, `))}`:``}</span></summary>
          ${n.map(({day:t,items:n,exam:i})=>`
                <div class="pl-date${i?` is-exam`:``}">
                  <div class="pl-date-head"><h3>${F(t,{weekday:`long`})} ${Number(t.slice(8))}</h3>${n.length?`<span class="muted">${A(b(n))}</span>`:``}</div>
                  ${i?`<p><strong>Esame: ${r(i.join(`, `))}</strong></p>`:n.length?Q(e,n)+Y(e,e.extras.get(t)):`<p class="muted">${e.schedule.isHoliday(t)?`Vacanza`:`Libero`}</p>`}
                </div>`).join(``)}
        </details>`}).join(``)}function $(e,t){return e.map(([e,n])=>`<option value="${r(e)}" ${String(e)===String(t)?`selected`:``}>${r(n)}</option>`).join(``)}function je(e){if(e.known)return``;let t=e.missing===0?`già pronto`:e.part>=1?`studiato`:e.part>0?`iniziato`:oe(e)?`solo ripasso`:``;return t&&` <span class="muted">(${t})</span>`}function Me(e,t){let n=le(t);if(!n.length)return``;let i=e=>e.missing===0,a=n.filter(e=>e.known||i(e)).length;return`
    <details class="pl-secs" data-note="${t.id}" ${e.openNotes.has(t.id)?`open`:``}>
      <summary>${n.length===1?`1 sotto-argomento`:`${n.length} sotto-argomenti`}${a?`, ${a} che sai già`:``}</summary>
      <p class="muted">Spunta quelli che sai già: escono dal piano.</p>
      <ul>${n.map((e,n)=>`
            <li><label><input type="checkbox" data-section="${n}" data-of="${t.id}" ${e.known||i(e)?`checked`:``} ${i(e)&&!e.known?`disabled`:``} />
              <span>${r(e.title)}${je(e)}</span></label></li>`).join(``)}</ul>
    </details>`}function Ne(e,t){let n=D(t),i=t.kind===`simulazione`,a=t.outside?`Non è nel Programma`:t.finished_on?`Fatto il ${L(t.finished_on)}`:n?A(n):`Niente da fare`;return`
    <li class="pl-note">
      <span class="pl-note-title">${H(t)}</span>
      <span class="pl-dur">${a}${t.result?` · <button type="button" class="pl-link" data-edit-result="${t.id}" aria-label="Correggi il voto di ${r(t.title)}">${M(t.result)}</button>`:``}</span>
      ${i?``:`<select data-level="${t.id}" aria-label="Livello di ${r(t.title)}">${$(se.map((e,t)=>[t,e]),t.level)}</select>
             <select data-difficulty="${t.id}" aria-label="Difficoltà di ${r(t.title)}">${$(Object.entries(ce),t.difficulty)}</select>`}
      ${Me(e,t)}
    </li>`}var Pe=e=>e===1?``:`, durate ${e>1?`allungate`:`accorciate`} del ${Math.round(Math.abs(e-1)*100)}% sui tuoi tempi`;function Fe(e){let t=e.exams.filter(e=>e.subject_id&&e.status!==`passed`);return(e.paces.size?``:`<p class="muted pl-hint">Le durate per ora sono stime. Dopo qualche sessione avviata con «Segui il Piano», in <a href="#sessioni">Sessioni</a>, si regolano sui tuoi tempi.</p>`)+t.map(t=>{let n=e.notes.filter(e=>e.subject_id===t.subject_id),i=n.reduce((e,t)=>e+D(t),0);return`
        <section class="card pl-exam" style="${V(e,t.subject_id)}">
          <div class="pl-exam-head">
            <h2>${r(B(e,t.subject_id).name)}</h2>
          </div>
          ${n.length?`<details data-subject="${t.subject_id}" ${e.openSubjects.has(t.subject_id)?`open`:``}>
                   <summary>${n.length} note, ${A(i)} da fare in tutto</summary>
                   ${n.some(e=>e.program_level!==null)?`<p class="muted pl-hint">La teoria segue il Programma: un argomento «Studiato» diventa un ripasso veloce, uno «Padroneggiato» esce dal piano.</p>`:``}
                   ${Object.keys(T).map(e=>[e,n.filter(t=>t.kind===e)]).filter(([,e])=>e.length).map(([n,r])=>`<div class="pl-group"><h3>${T[n]}</h3><span class="muted">${A(r.reduce((e,t)=>e+D(t),0))} da fare${Pe(C(e.paces,t.subject_id,n))}</span></div><ul class="pl-notes">${r.map(t=>Ne(e,t)).join(``)}</ul>`).join(``)}
                 </details>`:`<p class="muted">Nessuna nota nel piano per questa materia.</p>`}
        </section>`}).join(``)}function Ie(e,n,r){let i=()=>n.isConnected&&z(e,n,r),o=(e,t,r)=>n.querySelectorAll(e).forEach(e=>e.addEventListener(t,()=>r(e))),s=e=>{r.queue=r.queue.then(async()=>{r.error=``;try{await e(),v(r)}catch(e){r.error=`Errore: ${e.message}. Ricarica la pagina per vedere i dati salvati.`}i()})},c=async(e,t)=>{let n=r.notes.find(t=>t.id===e);n&&await S(r,n,t)};ye(n,r,{save:s,redraw:i}),he(n,r.exams,e=>s(async()=>{await e(),r.exams=await a(),await y(r),await m(r)})),o(`[data-outcome-later]`,`click`,e=>{r.askLater.add(e.closest(`[data-confirm]`).dataset.confirm),i()}),o(`[data-tab]`,`click`,e=>{r.tab=e.dataset.tab,i()});let l=(e,t)=>o(`details[data-${e}]`,`toggle`,n=>n.open?t.add(n.dataset[e]):t.delete(n.dataset[e]));l(`subject`,r.openSubjects),l(`note`,r.openNotes),l(`week`,r.openWeeks),o(`[data-done]`,`change`,e=>{let t=e.checked;s(()=>_(r,e.dataset.done,t))}),o(`[data-recompute]`,`click`,async()=>{(!(r.planDay?.items||[]).some(e=>!e.done)||await f(`Rifare il piano di oggi da adesso? Le voci già segnate come fatte restano.`,{ok:`Ricalcola`}))&&s(()=>m(r))});let u=(e,n)=>s(async()=>{await t(e,n),Object.assign(r.exams.find(t=>t.id===e),n),await m(r)});o(`[data-include]`,`change`,e=>u(e.dataset.include,{plan_excluded:!e.checked})),o(`[data-exam]`,`change`,e=>u(e.dataset.exam,{plan_excluded:!1,plan_appointment_id:e.value})),o(`[data-level]`,`change`,e=>s(()=>c(e.dataset.level,{level:Number(e.value),minutes_done:0,finished_on:null,reviews_done:0}))),o(`[data-difficulty]`,`change`,e=>s(()=>c(e.dataset.difficulty,{difficulty:Number(e.value)}))),o(`[data-section]`,`change`,e=>{let t=e.checked;s(()=>{let n=r.notes.find(t=>t.id===e.dataset.of);return c(n.id,ne(n,Number(e.dataset.section),t))})})}export{xe as renderPlan};