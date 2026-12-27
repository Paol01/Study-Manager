import{Ct as e,J as t,Pt as n,en as r,ht as i,lt as a,nt as o,pt as s,rt as c,tt as l,wt as u,zt as d}from"./index-Du1g2sCu.js";import{t as f}from"./confirm-CnsP-qXD.js";import{d as p,f as ee}from"./daily-CCjauUZj.js";import{t as m}from"./obsidian-apeYSwt8.js";import{_ as h,c as g,d as _,f as v,l as y,n as b,p as x,r as S,t as te,u as C,v as ne,y as re}from"./plan-uN3EkEnC.js";import{a as w,n as T,o as ie,r as ae,t as E}from"./format-B7vT6w3E.js";import{n as oe,r as se,t as D}from"./outcome-fsEcijHb.js";import{a as ce,i as O,l as k,n as le,o as ue,r as de,s as A,t as fe}from"./state-CTROBinB.js";var j=e=>e.toLocaleString(`it-IT`,{maximumFractionDigits:2}),M=({score:e,max:t})=>`${j(e)}/${j(t)}`,N=(e,t)=>e.notes.filter(e=>e.subject_id===t&&e.result).sort((e,t)=>e.result.day.localeCompare(t.result.day)||e.position-t.position);function pe(e,t){let n=N(e,t);return n.length?`<p class="pl-meta">Simulazioni: ${n.map(e=>M(e.result)).join(`, `)}</p>`:``}function me(e){let t=_(e.notes).filter(t=>!e.askLater.has(t.id)),n=e.notes.find(t=>t.id===e.editResult);return(n?[n]:t).map(t=>he(e,t)).join(``)}function he(e,t){let{name:n,color:i}=e.subjects.get(t.subject_id)||{name:`Materia`,color:`#888`},a=t.result?.max??N(e,t.subject_id).at(-1)?.result.max??``,o=e.notes.filter(e=>e.subject_id===t.subject_id&&e.kind===`teoria`);return`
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
    </form>`}function ge(e,t,{save:n,redraw:r}){e.querySelectorAll(`[data-result]`).forEach(e=>{let i=t.notes.find(t=>t.id===e.dataset.result);e.max.addEventListener(`input`,()=>e.score.setCustomValidity(``)),e.score.addEventListener(`input`,()=>e.score.setCustomValidity(``)),e.addEventListener(`submit`,r=>{r.preventDefault();let a=new FormData(e),o={score:Number(a.get(`score`)),max:Number(a.get(`max`)),weak:a.getAll(`weak`)};if(o.score>o.max)return e.score.setCustomValidity(`I punti superano il massimo.`),e.score.reportValidity();n(async()=>{await ce(t,i,o),t.editResult=null})}),e.querySelector(`[data-result-later]`).addEventListener(`click`,()=>{t.askLater.add(i.id),t.editResult=null,r()})}),e.querySelectorAll(`[data-edit-result]`).forEach(n=>n.addEventListener(`click`,()=>{t.editResult=n.dataset.editResult,r(),e.querySelector(`[data-result]`)?.scrollIntoView({block:`center`})}))}var _e=[[`today`,`Oggi`],[`calendar`,`Calendario`],[`notes`,`Argomenti`]],P=6,F=(e,t)=>new Date(e+`T12:00:00`).toLocaleDateString(`it-IT`,t),I=e=>F(e,{weekday:`long`,day:`numeric`,month:`long`}),L=e=>F(e,{day:`numeric`,month:`short`});async function ve(n){n.innerHTML=`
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
  `;let r=n.querySelector(`#pl-status`),d=n.querySelector(`#pl-body`);try{let n=ee(),[f,m,h,g,_,v,y,b]=await Promise.all([s(),a(),o(),c(),u(),e(),t(n),l()]),x=await i([...new Set(f.map(e=>e.subject_id))]);if(!d.isConnected)return;let S=await de({today:n,notes:f,exams:m,subjects:new Map(h.map(e=>[e.id,e])),schedule:ae({blocks:g,plan:_,days:v}),planDay:y,items:b,programNotes:x});if(!d.isConnected)return;z(r,d,Object.assign(S,{tab:`today`,askLater:new Set,editResult:null,openSubjects:new Set,openNotes:new Set,openWeeks:new Set([w(n),w(p(n,7))]),error:``,queue:Promise.resolve()}))}catch(e){r.textContent=`Errore: `+(e.message||String(e))}}function ye({share:e,missing:t},n){let r=n.filter(n=>!n.missing&&(t||n.share>e)),i=r.filter((e,t)=>e.share>(r[t-1]?.share??-1));if(!i.length)return``;let a=e=>e.share===100?`tutto`:e.share?`${R(e.share)} degli esercizi`:`solo la teoria`;return` Studiando di più ogni giorno: con ${i.map(e=>`${E(e.minutes)} entra ${a(e)}`).join(`, con `)}.`}var R=e=>`${[8,11].includes(e)||e>=80&&e<90?`l’`:`il `}${e}%`;function be(e){let t=x(e.exams,e.today);if(!e.notes.length)return`Non ci sono ancora note da studiare nel piano.`;if(!t.length)return`Nessun esame nel piano: scegli qui sotto quali programmare.`;let{share:n,missing:r,cut:i,unplaced:a}=e.rest,o=ie(w(e.today),p(t.at(-1).date,-1)).find(t=>t>e.today&&!e.schedule.weekIdOn(t)),s=o?` Attenzione: l’Orario è vuoto nella settimana ${T(o)}.`:a.length?` ${a.length===1?`Una simulazione non trova`:`${a.length} simulazioni non trovano`} un blocco di 3 ore libero.`:``,c=o?``:ye(e.rest,e.moreTime);return r?`Le ore non bastano per tutto: il piano fa stare il possibile, prima la teoria.${c}${s}`:n<100?`Entra tutta la teoria e ${R(n)} degli esercizi: ne restano fuori ${E(i)}.${c}${s}`:`Entra tutto, esercizi compresi.${s}`}function xe(e,t){let n=t.subject_id,{shares:r,missingTheory:i,unplaced:a}=e.rest;if(!e.notes.some(e=>e.subject_id===n))return`Nessun argomento caricato: per ora non c’è niente da programmare`;if(!r.has(n))return`Nel piano`;let o=i.get(n)||0,s=r.get(n),c=a.filter(e=>e.subject_id===n).length,l=o?`Restano fuori ${E(o)} di teoria e gli esercizi`:s===100?`Entra tutto`:s?`Tutta la teoria e ${R(s)} degli esercizi`:`Solo la teoria, senza esercizi`;return c?`${l}; ${c===1?`1 simulazione fuori`:`${c} simulazioni fuori`}`:l}function Se(e){let t=e.exams.filter(e=>e.subject_id&&e.status!==`passed`);return t.length?`
    <section class="card pl-choose">
      <h2>Esami da programmare</h2>
      <ul>
        ${t.map(t=>{let n=g(t,e.today),i=v(t,e.today),a=i||n.find(e=>e.id===t.plan_appointment_id)||n[0],o=r(B(e,t.subject_id).name);return`
              <li class="${i?``:`is-off`}" style="${V(e,t.subject_id)}">
                <label class="pl-pick"><input type="checkbox" data-include="${t.id}" ${i?`checked`:``} ${n.length?``:`disabled`} /><strong>${o}</strong></label>
                ${n.length?`<select data-exam="${t.id}" aria-label="Appello di ${o}">${$(n.map(e=>[e.id,`${e.label||`Appello`}, ${L(e.exam_date)}`]),a.id)}</select>`:`<a href="#esami">Aggiungi un appello</a>`}
                <span class="muted">${i?xe(e,t):n.length?`Fuori dal piano`:`Nessun appello in programma`}</span>
              </li>`}).join(``)}
      </ul>
    </section>`:``}function z(e,t,n){e.textContent=be(n),t.innerHTML=`
    ${n.error?`<p class="muted tt-err" role="alert">${r(n.error)}</p>`:``}
    ${se(n.exams,n.today).filter(({exam:e,appt:t})=>!e.plan_excluded&&!n.askLater.has(t.id)).map(e=>oe(e,{later:!0})).join(``)}
    ${me(n)}
    ${Se(n)}
    <div class="tt-tabs" role="group" aria-label="Vista del piano">
      ${_e.map(([e,t])=>`<button type="button" class="ghost tt-tab${n.tab===e?` active`:``}" data-tab="${e}" aria-pressed="${n.tab===e}">${t}</button>`).join(``)}
    </div>
    ${n.tab===`today`?Z(n):n.tab===`calendar`?Ee(n):Ae(n)}
  `,je(e,t,n)}var B=(e,t)=>e.subjects.get(t)||{name:`Materia`,color:`#888`},V=(e,t)=>`--subj:${r(B(e,t).color||`#888`)}`;function H(e,t=e.title,n=``){return`<a href="${r(m(e.vault_path,n))}" title="Apri in Obsidian">${r(t)}</a>`}var U=(e,t)=>t.note_ids.map(t=>e.notes.find(e=>e.id===t)).filter(Boolean);function W(e,t){let[n]=t;if(n.type===`correzione`)return`Rivedi gli errori e scrivi il voto`;let r=U(e,n);if(n.type===`finale`){let e=`Formule, errori tipici e correzioni delle simulazioni`;return r.length?`${e}: ${r.map(e=>H(e)).join(` · `)}`:e}if(n.type===`ripasso`)return r.map(e=>H(e)).join(` · `);if(!r.length)return``;let i=new Map;for(let e of t.flatMap(e=>e.topics||[]))i.has(e.title)||i.set(e.title,e);let a=[...i.values()].every(e=>e.review),o=[...i.values()].map(e=>{let{title:t,again:n}=e,i=re(r[0]).find(e=>e.title===t)?.anchor??t;return H(r[0],t,i)+(n?` (continua)`:``)+(e.review&&!a?` (ripasso)`:``)}),s=a&&o.length?`Ripasso veloce: `:``;if(o.length<=7)return s+o.join(` · `);let c=o.slice(P);return`${s}${o.slice(0,P).join(` · `)}<details class="pl-more"><summary>e altri ${c.length} argomenti</summary>${c.join(` · `)}</details>`}function G(e,t){if(t.type===`finale`||t.type===`ripasso`)return b[t.type];let[n]=U(e,t);return n?H(n):`Nota eliminata`}function K(e){let t=[];for(let n of e){let e=t.at(-1)?.[0];e&&e.type===n.type&&e.subject_id===n.subject_id&&e.note_ids.join()===n.note_ids.join()?t.at(-1).push(n):t.push([n])}return t}function q(e,t){let[n]=t,i=n.type===`finale`||n.type===`ripasso`?``:`${b[n.type]} · `;return`<span class="pl-subject">${r(B(e,n.subject_id).name)}</span> · ${i}${E(k(t))}`}function Ce(e,t,n){return`
    <li class="pl-act${t.every(e=>e.done)?` is-done`:``}" style="${V(e,t[0].subject_id)}">
      <h3>${G(e,t[0])}</h3>
      <p class="pl-meta">${q(e,t)}</p>
      <ul class="pl-rows">${t.map(t=>{let r=`${A(t.start)}–${A(t.end)}`;return`
            <li class="pl-row${t.done?` is-done`:``}">
              ${n?`<label class="pl-time"><input type="checkbox" data-done="${t.id}" ${t.done?`checked`:``} aria-label="Fatto dalle ${A(t.start)} alle ${A(t.end)}" />${r}</label>`:`<span class="pl-time">${r}</span>`}
              <div class="pl-topics">${W(e,[t])}</div>
            </li>`}).join(``)}</ul>
    </li>`}function J(e,t,{title:n,checkable:r=!1,note:i=``,foot:a=``,extra:o=``}){let s=k(t.filter(e=>e.done)),c=E(k(t));return`
    <section class="card pl-day">
      <div class="pl-day-head">
        <h2>${n}</h2>
        ${t.length?`<span class="muted">${r?`${E(s)} fatte su ${c}`:c}</span>`:``}
      </div>
      ${i}
      ${t.length?`<ul class="pl-acts">${K(t).map(t=>Ce(e,t,r)).join(``)}</ul>`:``}
      ${a}
      ${o}
    </section>`}function Y(e,t,n=!1){return t?.length?`
    <div class="pl-extra">
      <div class="pl-extra-head"><h3>In più, per arrivare al 100%</h3><span>${E(k(t))}</span></div>
      ${n?`<p class="muted">Solo se ti avanza tempo: quello che non fai si divide nei giorni dopo.</p>`:``}
      <ul>${t.map(t=>{let i=`<strong>${G(e,t)}</strong> <span class="pl-meta">${r(B(e,t.subject_id).name)} · ${b[t.type]} · ${E(k([t]))}</span>`,a=W(e,[t]);return`
            <li class="${t.done?`is-done`:``}">
              ${n?`<input type="checkbox" data-done="${t.id}" ${t.done?`checked`:``} aria-label="Fatto in più" />`:``}
              <div>${i}${a?`<div class="pl-topics">${a}</div>`:``}</div>
            </li>`}).join(``)}</ul>
    </div>`:``}function we(e){let t=[...e.extras.keys()].filter(t=>t>e.today).sort()[0];return t?`<p class="muted pl-extra-none">Gli extra per arrivare al 100% cominciano ${I(t)}.</p>`:``}function Te(e,t){let n=Math.round((new Date(t+`T12:00:00`)-new Date(e.today+`T12:00:00`))/864e5);return n===1?`domani`:`tra ${n} giorni`}function X(e){let t=x(e.exams,e.today);return t.length?`
    <section class="card pl-exams">
      <h2>Esami</h2>
      ${t.map(t=>{let n=e.notes.filter(e=>e.subject_id===t.subjectId),i=n.reduce((e,t)=>e+C(t),0),a=n.reduce((e,t)=>e+t.minutes_done,0),o=a+i?Math.round(a/(a+i)*100):100;return`
            <div class="pl-goal" style="${V(e,t.subjectId)}">
              <div class="pl-goal-head"><strong>${r(B(e,t.subjectId).name)}</strong><span>${Te(e,t.date)}</span></div>
              <div class="pl-bar" role="img" aria-label="Studiato il ${o}%"><i style="width:${o}%"></i></div>
              <p class="pl-meta">${L(t.date)} · ${a?`${E(a)} fatte, `:``}${E(i)} da fare</p>
              ${pe(e,t.subjectId)}
            </div>`}).join(``)}
    </section>`:``}function Z(e){let t=e.planDay?.items||[],n=e.rest.days.find(e=>e.items.length),i=e.exams.find(t=>(t.exam_appointments||[]).some(n=>n.exam_date===e.today&&n.outcome===`scheduled`&&!t.plan_excluded)),a=i?`<p><strong>Oggi hai l’esame di ${r(i.title)}.</strong></p>`:``,o=n?Y(e,e.extras.get(n.day)):``,s=n?J(e,n.items,{title:I(n.day),extra:o}):``,c=e.planDay?.extras||[],l=t.some(e=>!e.done&&e.end<=le()),u=`<button type="button" class="ghost" data-recompute>${t.length?`Ricalcola da adesso`:`Controlla di nuovo`}</button>`;return t.length?`
    <div class="pl-cols">
      <div>
        ${J(e,t,{title:I(e.today),checkable:!0,note:a,foot:`<div class="pl-foot"><span class="muted">${l?`Per spostare più avanti le voci già passate, ricalcola.`:`Quello che non spunti torna nei prossimi giorni.`}</span>${u}</div>`,extra:Y(e,c,!0)||we(e)})}
        ${n?`<section class="card pl-next"><div class="pl-day-head"><h2>${I(n.day)}</h2><span class="muted">${E(k(n.items))}</span></div>${Q(e,n.items)}${o}</section>`:``}
      </div>
      <aside>
        ${X(e)}
      </aside>
    </div>`:`
      <div class="pl-cols">
        <div>
          <section class="card pl-rest">
            ${a}
            <p>Per il resto di oggi non c’è niente nel piano. Le ore di studio vengono dall’<a href="#orario">Orario</a>.</p>
            ${u}
          </section>
          ${c.length?`<section class="card">${Y(e,c,!0)}</section>`:``}
          ${s}
        </div>
        <aside>${X(e)}</aside>
      </div>`}function Q(e,t){return`<ul class="pl-brief">${K(t).map(t=>`
        <li class="pl-act" style="${V(e,t[0].subject_id)}">
          <h4>${G(e,t[0])}</h4>
          <p class="pl-meta">${A(t[0].start)}–${A(t.at(-1).end)} · ${q(e,t)}</p>
          <div class="pl-topics">${W(e,t)}</div>
        </li>`).join(``)}</ul>`}function Ee(e){let{days:t}=e.rest;if(!t.length)return`<p class="muted">Non ci sono giorni da programmare.</p>`;let n=new Map;for(let t of x(e.exams,e.today))n.set(t.date,[...n.get(t.date)||[],B(e,t.subjectId).name]);let i=new Map(t.map(e=>[e.day,e.items])),a=[...n.keys()].at(-1);a&&!i.has(a)&&i.set(a,[]);let o=new Map;for(let[e,t]of i){let r=w(e);o.set(r,[...o.get(r)||[],{day:e,items:t,exam:n.get(e)}])}return[...o].map(([t,n])=>{let i=n.flatMap(e=>e.exam||[]);return`
        <details class="card pl-week" data-week="${t}" ${e.openWeeks.has(t)?`open`:``}>
          <summary><h2>${T(t)}</h2><span class="muted">${E(n.reduce((e,t)=>e+k(t.items),0))}${i.length?` · Esame: ${r(i.join(`, `))}`:``}</span></summary>
          ${n.map(({day:t,items:n,exam:i})=>`
                <div class="pl-date${i?` is-exam`:``}">
                  <div class="pl-date-head"><h3>${F(t,{weekday:`long`})} ${Number(t.slice(8))}</h3>${n.length?`<span class="muted">${E(k(n))}</span>`:``}</div>
                  ${i?`<p><strong>Esame: ${r(i.join(`, `))}</strong></p>`:n.length?Q(e,n)+Y(e,e.extras.get(t)):`<p class="muted">Libero</p>`}
                </div>`).join(``)}
        </details>`}).join(``)}function $(e,t){return e.map(([e,n])=>`<option value="${r(e)}" ${String(e)===String(t)?`selected`:``}>${r(n)}</option>`).join(``)}function De(e){if(e.known)return``;let t=e.missing===0?`già pronto`:e.part>=1?`studiato`:e.part>0?`iniziato`:y(e)?`solo ripasso`:``;return t&&` <span class="muted">(${t})</span>`}function Oe(e,t){let n=ne(t);if(!n.length)return``;let i=e=>e.missing===0,a=n.filter(e=>e.known||i(e)).length;return`
    <details class="pl-secs" data-note="${t.id}" ${e.openNotes.has(t.id)?`open`:``}>
      <summary>${n.length===1?`1 sotto-argomento`:`${n.length} sotto-argomenti`}${a?`, ${a} che sai già`:``}</summary>
      <p class="muted">Spunta quelli che sai già: escono dal piano.</p>
      <ul>${n.map((e,n)=>`
            <li><label><input type="checkbox" data-section="${n}" data-of="${t.id}" ${e.known||i(e)?`checked`:``} ${i(e)&&!e.known?`disabled`:``} />
              <span>${r(e.title)}${De(e)}</span></label></li>`).join(``)}</ul>
    </details>`}function ke(e,t){let n=C(t),i=t.kind===`simulazione`,a=t.outside?`Non è nel Programma`:t.finished_on?`Fatto il ${L(t.finished_on)}`:n?E(n):`Niente da fare`;return`
    <li class="pl-note">
      <span class="pl-note-title">${H(t)}</span>
      <span class="pl-dur">${a}${t.result?` · <button type="button" class="pl-link" data-edit-result="${t.id}" aria-label="Correggi il voto di ${r(t.title)}">${M(t.result)}</button>`:``}</span>
      ${i?``:`<select data-level="${t.id}" aria-label="Livello di ${r(t.title)}">${$(S.map((e,t)=>[t,e]),t.level)}</select>
             <select data-difficulty="${t.id}" aria-label="Difficoltà di ${r(t.title)}">${$(Object.entries(te),t.difficulty)}</select>`}
      ${Oe(e,t)}
    </li>`}function Ae(e){return e.exams.filter(e=>e.subject_id&&e.status!==`passed`).map(t=>{let n=e.notes.filter(e=>e.subject_id===t.subject_id),i=n.reduce((e,t)=>e+C(t),0);return`
        <section class="card pl-exam" style="${V(e,t.subject_id)}">
          <div class="pl-exam-head">
            <h2>${r(B(e,t.subject_id).name)}</h2>
          </div>
          ${n.length?`<details data-subject="${t.subject_id}" ${e.openSubjects.has(t.subject_id)?`open`:``}>
                   <summary>${n.length} note, ${E(i)} da fare in tutto</summary>
                   ${n.some(e=>e.program_level!==null)?`<p class="muted pl-hint">La teoria segue il Programma: un argomento «Studiato» diventa un ripasso veloce, uno «Padroneggiato» esce dal piano.</p>`:``}
                   ${Object.keys(b).map(e=>[e,n.filter(t=>t.kind===e)]).filter(([,e])=>e.length).map(([t,n])=>`<div class="pl-group"><h3>${b[t]}</h3><span class="muted">${E(n.reduce((e,t)=>e+C(t),0))} da fare</span></div><ul class="pl-notes">${n.map(t=>ke(e,t)).join(``)}</ul>`).join(``)}
                 </details>`:`<p class="muted">Nessuna nota nel piano per questa materia.</p>`}
        </section>`}).join(``)}function je(e,t,r){let i=()=>t.isConnected&&z(e,t,r),o=(e,n,r)=>t.querySelectorAll(e).forEach(e=>e.addEventListener(n,()=>r(e))),c=e=>{r.queue=r.queue.then(async()=>{r.error=``;try{await e(),fe(r)}catch(e){r.error=`Errore: ${e.message}. Ricarica la pagina per vedere i dati salvati.`}i()})},l=async(e,t)=>{let n=r.notes.find(t=>t.id===e);n&&Object.assign(n,await d(e,t))};ge(t,r,{save:c,redraw:i}),D(t,r.exams,e=>c(async()=>{await e(),[r.exams,r.notes]=await Promise.all([a(),s()]),await O(r)})),o(`[data-outcome-later]`,`click`,e=>{r.askLater.add(e.closest(`[data-confirm]`).dataset.confirm),i()}),o(`[data-tab]`,`click`,e=>{r.tab=e.dataset.tab,i()});let u=(e,t)=>o(`details[data-${e}]`,`toggle`,n=>n.open?t.add(n.dataset[e]):t.delete(n.dataset[e]));u(`subject`,r.openSubjects),u(`note`,r.openNotes),u(`week`,r.openWeeks),o(`[data-done]`,`change`,e=>{let t=e.checked;c(()=>ue(r,e.dataset.done,t))}),o(`[data-recompute]`,`click`,async()=>{(!(r.planDay?.items||[]).some(e=>!e.done)||await f(`Rifare il piano di oggi da adesso? Le voci già segnate come fatte restano.`,{ok:`Ricalcola`}))&&c(()=>O(r))});let p=(e,t)=>c(async()=>{await n(e,t),Object.assign(r.exams.find(t=>t.id===e),t),await O(r)});o(`[data-include]`,`change`,e=>p(e.dataset.include,{plan_excluded:!e.checked})),o(`[data-exam]`,`change`,e=>p(e.dataset.exam,{plan_excluded:!1,plan_appointment_id:e.value})),o(`[data-level]`,`change`,e=>c(()=>l(e.dataset.level,{level:Number(e.value),minutes_done:0,finished_on:null,reviews_done:0}))),o(`[data-difficulty]`,`change`,e=>c(()=>l(e.dataset.difficulty,{difficulty:Number(e.value)}))),o(`[data-section]`,`change`,e=>{let t=e.checked;c(()=>{let n=r.notes.find(t=>t.id===e.dataset.of);return l(n.id,h(n,Number(e.dataset.section),t))})})}export{ve as renderPlan};