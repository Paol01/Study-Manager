import{Mn as e,Nn as t,Nt as n,Qt as r,Rn as i,Tt as a,X as o,Xt as s,Zt as c,_n as l,_t as u,an as d,cn as f,gn as p,ht as ee,in as m,it as te,ln as h,nt as ne,on as g,rt as re,st as ie,un as _,ut as v,vn as y,wt as ae}from"./index-f9FE3Rh0.js";import{t as oe}from"./confirm-guJeu356.js";import{c as se,d as ce,f as b,g as le,h as x,i as ue,l as de,n as fe,o as S,p as C,r as w,s as T,u as pe}from"./state-DJcVBjHU.js";import{n as me}from"./obsidian-DHUaQ9iF.js";import{n as E,o as D,r as he,s as ge,t as O}from"./format-CyoNWhzn.js";import{n as _e,r as ve,t as ye}from"./outcome-pSAwAh-R.js";import{n as be,t as xe}from"./review-BrFe6nu8.js";var k=e=>e.toLocaleString(`it-IT`,{maximumFractionDigits:2}),A=({score:e,max:t})=>`${k(e)}/${k(t)}`,j=(e,t)=>e.notes.filter(e=>e.subject_id===t&&e.result).sort((e,t)=>e.result.day.localeCompare(t.result.day)||e.position-t.position);function M(e,t){let n=j(e,t);return n.length?`<p class="pl-meta">Simulazioni: ${n.map(e=>A(e.result)).join(`, `)}</p>`:``}function Se(e){let t=f(e.notes).filter(t=>!e.askLater.has(t.id)),n=e.notes.find(t=>t.id===e.editResult);return(n?[n]:t).map(t=>Ce(e,t)).join(``)}function Ce(e,t){let{name:n,color:r}=e.subjects.get(t.subject_id)||{name:`Materia`,color:`#888`},a=t.result?.max??j(e,t.subject_id).at(-1)?.result.max??``,o=e.notes.filter(e=>e.subject_id===t.subject_id&&e.kind===`teoria`);return`
    <form class="card pl-result" data-result="${t.id}" style="--subj:${i(r||`#888`)}">
      <h2>Com’è andata ${i(t.title)}?</h2>
      <p class="muted">${i(n)}</p>
      <div class="pl-score">
        <label>Punti <input name="score" type="number" min="0" step="any" inputmode="decimal" required value="${t.result?.score??``}" /></label>
        <label>su <input name="max" type="number" min="1" step="any" inputmode="decimal" required value="${a}" /></label>
      </div>
      ${o.length?`<fieldset>
               <legend>Su quali argomenti hai perso punti?</legend>
               <p class="muted">Tornano nel piano con più tempo, esercizi compresi. Se è andato tutto bene, non spuntare niente.</p>
               <ul>${o.map(e=>`<li><label><input type="checkbox" name="weak" value="${e.id}" ${t.result?.weak.includes(e.id)?`checked`:``} /><span>${i(e.title)}</span></label></li>`).join(``)}</ul>
             </fieldset>`:``}
      <div class="pl-result-actions">
        <button type="submit">Salva</button>
        <button type="button" class="ghost" data-result-later>${t.result?`Annulla`:`Più tardi`}</button>
      </div>
    </form>`}function we(e,t,{save:n,redraw:r}){e.querySelectorAll(`[data-result]`).forEach(e=>{let i=t.notes.find(t=>t.id===e.dataset.result);e.max.addEventListener(`input`,()=>e.score.setCustomValidity(``)),e.score.addEventListener(`input`,()=>e.score.setCustomValidity(``)),e.addEventListener(`submit`,r=>{r.preventDefault();let a=new FormData(e),o={score:Number(a.get(`score`)),max:Number(a.get(`max`)),weak:a.getAll(`weak`)};if(o.score>o.max)return e.score.setCustomValidity(`I punti superano il massimo.`),e.score.reportValidity();n(async()=>{await de(t,i,o),t.editResult=null})}),e.querySelector(`[data-result-later]`).addEventListener(`click`,()=>{t.askLater.add(i.id),t.editResult=null,r()})}),e.querySelectorAll(`[data-edit-result]`).forEach(n=>n.addEventListener(`click`,()=>{t.editResult=n.dataset.editResult,r(),e.querySelector(`[data-result]`)?.scrollIntoView({block:`center`})}))}var Te=[[`today`,`Oggi`],[`calendar`,`Calendario`],[`notes`,`Argomenti`]],N=6,P=(e,t)=>new Date(e+`T12:00:00`).toLocaleDateString(`it-IT`,t),F=e=>P(e,{weekday:`long`,day:`numeric`,month:`long`}),I=e=>P(e,{day:`numeric`,month:`short`});async function Ee(n){n.innerHTML=`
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
  `;let r=n.querySelector(`#pl-status`),i=n.querySelector(`#pl-body`);try{let n=t(),[s,c,l,d,f,p,m,h,g]=await Promise.all([ee(),v(),re(),te(),a(),ae(),o(n),ne(),ie()]),_=await u([...new Set(s.map(e=>e.subject_id))]);if(!i.isConnected)return;let y=await ue({today:n,notes:s,exams:c,subjects:new Map(l.map(e=>[e.id,e])),schedule:he({blocks:d,plan:f,days:p,events:g}),planDay:m,items:h,programNotes:_});if(!i.isConnected)return;z(r,i,Object.assign(y,{tab:`today`,askLater:new Set,editResult:null,openSubjects:new Set,openNotes:new Set,openWeeks:new Set([D(n),D(e(n,7))]),error:``,queue:Promise.resolve()}))}catch(e){r.textContent=`Errore: `+(e.message||String(e))}}function De({share:e,missing:t},n){let r=n.filter(n=>!n.missing&&(t||n.share>e)),i=r.filter((e,t)=>e.share>(r[t-1]?.share??-1));if(!i.length)return``;let a=e=>e.share===100?`tutto`:e.share?`${L(e.share)} degli esercizi`:`solo la teoria`;return` Studiando di più ogni giorno: con ${i.map(e=>`${O(e.minutes)} entra ${a(e)}`).join(`, con `)}.`}var L=e=>`${[8,11].includes(e)||e>=80&&e<90?`l’`:`il `}${e}%`;function R(t){let n=_(t.exams,t.today);if(!t.notes.length)return`Non ci sono ancora note da studiare nel piano.`;if(!n.length)return`Nessun esame nel piano: scegli qui sotto quali programmare.`;let{share:r,missing:i,cut:a,unplaced:o}=t.rest,s=ge(D(t.today),e(n.at(-1).date,-1)).find(e=>e>t.today&&!t.schedule.weekIdOn(e)),c=s?` Attenzione: l’Orario è vuoto nella settimana ${E(s)}.`:o.length?` ${o.length===1?`Una simulazione non trova`:`${o.length} simulazioni non trovano`} un blocco di 3 ore libero.`:``,l=s?``:De(t.rest,t.moreTime);return i?`Le ore non bastano per tutto: il piano fa stare il possibile, prima la teoria.${l}${c}`:r<100?`Entra tutta la teoria e ${L(r)} degli esercizi: ne restano fuori ${O(a)}.${l}${c}`:`Entra tutto, esercizi compresi.${c}`}function Oe(e,t){let n=t.subject_id,{shares:r,missingTheory:i,unplaced:a}=e.rest;if(!e.notes.some(e=>e.subject_id===n))return`Nessun argomento caricato: per ora non c’è niente da programmare`;if(!r.has(n))return`Nel piano`;let o=i.get(n)||0,s=r.get(n),c=a.filter(e=>e.subject_id===n).length,l=o?`Restano fuori ${O(o)} di teoria e gli esercizi`:s===100?`Entra tutto`:s?`Tutta la teoria e ${L(s)} degli esercizi`:`Solo la teoria, senza esercizi`;return c?`${l}; ${c===1?`1 simulazione fuori`:`${c} simulazioni fuori`}`:l}function ke(e){let t=e.exams.filter(e=>e.subject_id&&e.status!==`passed`);return t.length?`
    <section class="card pl-choose">
      <h2>Esami da programmare</h2>
      <ul>
        ${t.map(t=>{let n=m(t,e.today),r=h(t,e.today),a=r||n.find(e=>e.id===t.plan_appointment_id)||n[0],o=i(B(e,t.subject_id).name);return`
              <li class="${r?``:`is-off`}" style="${V(e,t.subject_id)}">
                <label class="pl-pick"><input type="checkbox" data-include="${t.id}" ${r?`checked`:``} ${n.length?``:`disabled`} /><strong>${o}</strong></label>
                ${n.length?`<select data-exam="${t.id}" aria-label="Appello di ${o}">${$(n.map(e=>[e.id,`${e.label||`Appello`}, ${I(e.exam_date)}`]),a.id)}</select>`:`<a href="#esami">Aggiungi un appello</a>`}
                ${r?`<label class="pl-redo"><input type="checkbox" data-redo="${t.id}" ${t.plan_redo===!1?``:`checked`} />Rifai gli esercizi</label>`:``}
                <span class="muted">${r?Oe(e,t):n.length?`Fuori dal piano`:`Nessun appello in programma`}</span>
              </li>`}).join(``)}
      </ul>
    </section>`:``}function z(e,t,n){e.textContent=R(n),t.innerHTML=`
    ${n.error?`<p class="muted tt-err" role="alert">${i(n.error)}</p>`:``}
    ${ve(n.exams,n.today).filter(({exam:e,appt:t})=>!e.plan_excluded&&!n.askLater.has(t.id)).map(e=>_e(e,{later:!0})).join(``)}
    ${Se(n)}
    ${ke(n)}
    <div class="tt-tabs" role="group" aria-label="Vista del piano">
      ${Te.map(([e,t])=>`<button type="button" class="ghost tt-tab${n.tab===e?` active`:``}" data-tab="${e}" aria-pressed="${n.tab===e}">${t}</button>`).join(``)}
    </div>
    ${n.tab===`today`?Ne(n):n.tab===`calendar`?Pe(n):ze(n)}
  `,Be(e,t,n)}var B=(e,t)=>e.subjects.get(t)||{name:`Materia`,color:`#888`},V=(e,t)=>`--subj:${i(B(e,t).color||`#888`)}`;function H(e,t=e.title,n=``){return`<a href="${i(me(e.vault_path,n))}" title="Apri in Obsidian">${i(t)}</a>`}var U=(e,t)=>t.note_ids.map(t=>e.notes.find(e=>e.id===t)).filter(Boolean);function W(e,t){let[n]=t;if(n.type===`correzione`)return`Rivedi gli errori e scrivi il voto`;let r=U(e,n);if(n.type===`finale`){let e=`Formule, errori tipici e correzioni delle simulazioni`;return r.length?`${e}: ${r.map(e=>H(e)).join(` · `)}`:e}if([`ripasso`,`mescolate`,`rifai`].includes(n.type))return be(e,n);if(!r.length)return``;let i=new Map;for(let e of t.flatMap(e=>e.topics||[]))i.has(e.title)||i.set(e.title,e);let a=[...i.values()].every(e=>e.review),o=[...i.values()].map(e=>{let{title:t,again:n}=e,i=y(r[0]).find(e=>e.title===t)?.anchor??t;return H(r[0],t,i)+(n?` (continua)`:``)+(e.review&&!a?` (ripasso)`:``)}),s=a&&o.length?`Ripasso veloce: `:``;if(o.length<=7)return s+o.join(` · `);let c=o.slice(N);return`${s}${o.slice(0,N).join(` · `)}<details class="pl-more"><summary>e altri ${c.length} argomenti</summary>${c.join(` · `)}</details>`}function G(e,t){if(C(t))return le(t);let[n]=U(e,t);return n?H(n):`Nota eliminata`}function K(e){let t=[];for(let n of e){let e=t.at(-1)?.[0];e&&e.type===n.type&&e.subject_id===n.subject_id&&e.note_ids.join()===n.note_ids.join()?t.at(-1).push(n):t.push([n])}return t}function q(e,t){let[n]=t,r=C(n)?``:`${c[n.type]} · `;return`<span class="pl-subject">${i(B(e,n.subject_id).name)}</span> · ${r}${O(x(t))}`}function Ae(e,t,n){return`
    <li class="pl-act${t.every(e=>e.done)?` is-done`:``}" style="${V(e,t[0].subject_id)}">
      <h3>${G(e,t[0])}</h3>
      <p class="pl-meta">${q(e,t)}</p>
      <ul class="pl-rows">${t.map(t=>{let r=`${b(t.start)}–${b(t.end)}`;return`
            <li class="pl-row${t.done?` is-done`:``}">
              ${n?`<label class="pl-time"><input type="checkbox" data-done="${t.id}" ${t.done?`checked`:``} aria-label="Fatto dalle ${b(t.start)} alle ${b(t.end)}" />${r}</label>`:`<span class="pl-time">${r}</span>`}
              <div class="pl-topics">${W(e,[t])}</div>
            </li>`}).join(``)}</ul>
    </li>`}function J(e,t,{title:n,checkable:r=!1,note:i=``,foot:a=``,extra:o=``}){let s=x(t.filter(e=>e.done)),c=O(x(t));return`
    <section class="card pl-day">
      <div class="pl-day-head">
        <h2>${n}</h2>
        ${t.length?`<span class="muted">${r?`${O(s)} fatte su ${c}`:c}</span>`:``}
      </div>
      ${i}
      ${t.length?`<ul class="pl-acts">${K(t).map(t=>Ae(e,t,r)).join(``)}</ul>`:``}
      ${a}
      ${o}
    </section>`}function Y(e,t,n=!1){return t?.length?`
    <div class="pl-extra">
      <div class="pl-extra-head"><h3>In più, per arrivare al 100%</h3><span>${O(x(t))}</span></div>
      ${n?`<p class="muted">Solo se ti avanza tempo: quello che non fai si divide nei giorni dopo.</p>`:``}
      <ul>${t.map(t=>{let r=`<strong>${G(e,t)}</strong> <span class="pl-meta">${i(B(e,t.subject_id).name)} · ${c[t.type]} · ${O(x([t]))}</span>`,a=W(e,[t]);return`
            <li class="${t.done?`is-done`:``}">
              ${n?`<input type="checkbox" data-done="${t.id}" ${t.done?`checked`:``} aria-label="Fatto in più" />`:``}
              <div>${r}${a?`<div class="pl-topics">${a}</div>`:``}</div>
            </li>`}).join(``)}</ul>
    </div>`:``}function je(e){let t=[...e.extras.keys()].filter(t=>t>e.today).sort()[0];return t?`<p class="muted pl-extra-none">Gli extra per arrivare al 100% cominciano ${F(t)}.</p>`:``}function Me(e,t){let n=Math.round((new Date(t+`T12:00:00`)-new Date(e.today+`T12:00:00`))/864e5);return n===1?`domani`:`tra ${n} giorni`}function X(e){let t=_(e.exams,e.today);return t.length?`
    <section class="card pl-exams">
      <h2>Esami</h2>
      ${t.map(t=>{let n=e.notes.filter(e=>e.subject_id===t.subjectId),r=n.reduce((e,t)=>e+g(t),0),a=n.reduce((e,t)=>e+t.minutes_done,0),o=a+r?Math.round(a/(a+r)*100):100;return`
            <div class="pl-goal" style="${V(e,t.subjectId)}">
              <div class="pl-goal-head"><strong>${i(B(e,t.subjectId).name)}</strong><span>${Me(e,t.date)}</span></div>
              <div class="pl-bar" role="img" aria-label="Studiato il ${o}%"><i style="width:${o}%"></i></div>
              <p class="pl-meta">${I(t.date)} · ${a?`${O(a)} fatte, `:``}${O(r)} da fare</p>
              ${M(e,t.subjectId)}
            </div>`}).join(``)}
    </section>`:``}var Z=`<p>Oggi è vacanza: lo studio passa agli altri giorni. Per studiare lo stesso, togli la vacanza dal calendario della <a href="#home">Home</a>.</p>`;function Ne(e){let t=e.planDay?.items||[],n=e.rest.days.find(e=>e.items.length),r=e.exams.find(t=>(t.exam_appointments||[]).some(n=>n.exam_date===e.today&&n.outcome===`scheduled`&&!t.plan_excluded)),a=e.schedule.isHoliday(e.today),o=r?`<p><strong>Oggi hai l’esame di ${i(r.title)}.</strong></p>`:``,s=n?Y(e,e.extras.get(n.day)):``,c=n?J(e,n.items,{title:F(n.day),extra:s}):``,l=e.planDay?.extras||[],u=t.some(e=>!e.done&&e.end<=w()),d=`<button type="button" class="ghost" data-recompute>${t.length?`Ricalcola da adesso`:`Controlla di nuovo`}</button>`;return t.length?`
    <div class="pl-cols">
      <div>
        ${J(e,t,{title:F(e.today),checkable:!0,note:o+(a?Z:``),foot:a?``:`<div class="pl-foot"><span class="muted">${u?`Per spostare più avanti le voci già passate, ricalcola.`:`Quello che non spunti torna nei prossimi giorni.`}</span>${d}</div>`,extra:Y(e,l,!0)||je(e)})}
        ${n?`<section class="card pl-next"><div class="pl-day-head"><h2>${F(n.day)}</h2><span class="muted">${O(x(n.items))}</span></div>${Q(e,n.items)}${s}</section>`:``}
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
          <p class="pl-meta">${b(t[0].start)}–${b(t.at(-1).end)} · ${q(e,t)}</p>
          <div class="pl-topics">${W(e,t)}</div>
        </li>`).join(``)}</ul>`}function Pe(e){let{days:t}=e.rest;if(!t.length)return`<p class="muted">Non ci sono giorni da programmare.</p>`;let n=new Map;for(let t of _(e.exams,e.today))n.set(t.date,[...n.get(t.date)||[],B(e,t.subjectId).name]);let r=new Map(t.map(e=>[e.day,e.items])),a=[...n.keys()].at(-1);a&&!r.has(a)&&r.set(a,[]);let o=new Map;for(let[e,t]of r){let r=D(e);o.set(r,[...o.get(r)||[],{day:e,items:t,exam:n.get(e)}])}return[...o].map(([t,n])=>{let r=n.flatMap(e=>e.exam||[]);return`
        <details class="card pl-week" data-week="${t}" ${e.openWeeks.has(t)?`open`:``}>
          <summary><h2>${E(t)}</h2><span class="muted">${O(n.reduce((e,t)=>e+x(t.items),0))}${r.length?` · Esame: ${i(r.join(`, `))}`:``}</span></summary>
          ${n.map(({day:t,items:n,exam:r})=>`
                <div class="pl-date${r?` is-exam`:``}">
                  <div class="pl-date-head"><h3>${P(t,{weekday:`long`})} ${Number(t.slice(8))}</h3>${n.length?`<span class="muted">${O(x(n))}</span>`:``}</div>
                  ${r?`<p><strong>Esame: ${i(r.join(`, `))}</strong></p>`:n.length?Q(e,n)+Y(e,e.extras.get(t)):`<p class="muted">${e.schedule.isHoliday(t)?`Vacanza`:`Libero`}</p>`}
                </div>`).join(``)}
        </details>`}).join(``)}function $(e,t){return e.map(([e,n])=>`<option value="${i(e)}" ${String(e)===String(t)?`selected`:``}>${i(n)}</option>`).join(``)}function Fe(e){if(e.known)return``;let t=e.missing===0?`già pronto`:e.part>=1?`studiato`:e.part>0?`iniziato`:d(e)?`solo ripasso`:``;return t&&` <span class="muted">(${t})</span>`}function Ie(e,t){let n=l(t);if(!n.length)return``;let r=e=>e.missing===0,a=n.filter(e=>e.known||r(e)).length;return`
    <details class="pl-secs" data-note="${t.id}" ${e.openNotes.has(t.id)?`open`:``}>
      <summary>${n.length===1?`1 sotto-argomento`:`${n.length} sotto-argomenti`}${a?`, ${a} che sai già`:``}</summary>
      <p class="muted">Spunta quelli che sai già: escono dal piano.</p>
      <ul>${n.map((e,n)=>`
            <li><label><input type="checkbox" data-section="${n}" data-of="${t.id}" ${e.known||r(e)?`checked`:``} ${r(e)&&!e.known?`disabled`:``} />
              <span>${i(e.title)}${Fe(e)}</span></label></li>`).join(``)}</ul>
    </details>`}function Le(e,t){let n=g(t),a=t.kind===`simulazione`,o=t.outside?`Non è nel Programma`:t.finished_on?`Fatto il ${I(t.finished_on)}`:n?O(n):`Niente da fare`;return`
    <li class="pl-note">
      <span class="pl-note-title">${H(t)}</span>
      <span class="pl-dur">${o}${t.result?` · <button type="button" class="pl-link" data-edit-result="${t.id}" aria-label="Correggi il voto di ${i(t.title)}">${A(t.result)}</button>`:``}</span>
      ${a?``:`<select data-level="${t.id}" aria-label="Livello di ${i(t.title)}">${$(r.map((e,t)=>[t,e]),t.level)}</select>
             <select data-difficulty="${t.id}" aria-label="Difficoltà di ${i(t.title)}">${$(Object.entries(s),t.difficulty)}</select>`}
      ${Ie(e,t)}
    </li>`}var Re=e=>e===1?``:`, durate ${e>1?`allungate`:`accorciate`} del ${Math.round(Math.abs(e-1)*100)}% sui tuoi tempi`;function ze(e){let t=e.exams.filter(e=>e.subject_id&&e.status!==`passed`);return(e.paces.size?``:`<p class="muted pl-hint">Le durate per ora sono stime. Dopo qualche sessione avviata con «Segui il Piano», in <a href="#sessioni">Sessioni</a>, si regolano sui tuoi tempi.</p>`)+t.map(t=>{let n=e.notes.filter(e=>e.subject_id===t.subject_id),r=n.reduce((e,t)=>e+g(t),0);return`
        <section class="card pl-exam" style="${V(e,t.subject_id)}">
          <div class="pl-exam-head">
            <h2>${i(B(e,t.subject_id).name)}</h2>
          </div>
          ${n.length?`<details data-subject="${t.subject_id}" ${e.openSubjects.has(t.subject_id)?`open`:``}>
                   <summary>${n.length} note, ${O(r)} da fare in tutto</summary>
                   ${n.some(e=>e.program_level!==null)?`<p class="muted pl-hint">La teoria segue il Programma: un argomento «Studiato» diventa un ripasso veloce, uno «Padroneggiato» esce dal piano.</p>`:``}
                   ${Object.keys(c).map(e=>[e,n.filter(t=>t.kind===e)]).filter(([,e])=>e.length).map(([n,r])=>`<div class="pl-group"><h3>${c[n]}</h3><span class="muted">${O(r.reduce((e,t)=>e+g(t),0))} da fare${Re(ce(e.paces,t.subject_id,n))}</span></div><ul class="pl-notes">${r.map(t=>Le(e,t)).join(``)}</ul>`).join(``)}
                 </details>`:`<p class="muted">Nessuna nota nel piano per questa materia.</p>`}
        </section>`}).join(``)}function Be(e,t,r){let i=()=>t.isConnected&&z(e,t,r),a=(e,n,r)=>t.querySelectorAll(e).forEach(e=>e.addEventListener(n,()=>r(e))),o=e=>{r.queue=r.queue.then(async()=>{r.error=``;try{await e(),fe(r)}catch(e){r.error=`Errore: ${e.message}. Ricarica la pagina per vedere i dati salvati.`}i()})},s=async(e,t)=>{let n=r.notes.find(t=>t.id===e);n&&await se(r,n,t)};we(t,r,{save:o,redraw:i}),xe(t,r,o),ye(t,r.exams,e=>o(async()=>{await e(),r.exams=await v(),await T(r),await S(r)})),a(`[data-outcome-later]`,`click`,e=>{r.askLater.add(e.closest(`[data-confirm]`).dataset.confirm),i()}),a(`[data-tab]`,`click`,e=>{r.tab=e.dataset.tab,i()});let c=(e,t)=>a(`details[data-${e}]`,`toggle`,n=>n.open?t.add(n.dataset[e]):t.delete(n.dataset[e]));c(`subject`,r.openSubjects),c(`note`,r.openNotes),c(`week`,r.openWeeks),a(`[data-done]`,`change`,e=>{let t=e.checked;o(()=>pe(r,e.dataset.done,t))}),a(`[data-recompute]`,`click`,async()=>{(!(r.planDay?.items||[]).some(e=>!e.done)||await oe(`Rifare il piano di oggi da adesso? Le voci già segnate come fatte restano.`,{ok:`Ricalcola`}))&&o(()=>S(r))});let l=(e,t)=>o(async()=>{await n(e,t),Object.assign(r.exams.find(t=>t.id===e),t),await S(r)});a(`[data-include]`,`change`,e=>l(e.dataset.include,{plan_excluded:!e.checked})),a(`[data-redo]`,`change`,e=>l(e.dataset.redo,{plan_redo:e.checked})),a(`[data-exam]`,`change`,e=>l(e.dataset.exam,{plan_excluded:!1,plan_appointment_id:e.value})),a(`[data-level]`,`change`,e=>o(()=>s(e.dataset.level,{level:Number(e.value),minutes_done:0,finished_on:null,reviews_done:0,review_on:null}))),a(`[data-difficulty]`,`change`,e=>o(()=>s(e.dataset.difficulty,{difficulty:Number(e.value)}))),a(`[data-section]`,`change`,e=>{let t=e.checked;o(()=>{let n=r.notes.find(t=>t.id===e.dataset.of);return s(n.id,p(n,Number(e.dataset.section),t))})})}export{Ee as renderPlan};