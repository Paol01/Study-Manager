import{Ct as e,J as t,Pt as n,en as r,ht as i,lt as a,nt as o,pt as s,rt as c,tt as l,wt as u,zt as d}from"./index-Cg65_jXT.js";import{t as f}from"./confirm-CXEMcHNI.js";import{d as p,f as ee}from"./daily-BBzqti2V.js";import{t as m}from"./obsidian-apeYSwt8.js";import{c as h,h as g,l as _,m as v,n as y,o as b,r as x,s as S,t as C,u as w}from"./plan-CBiURR7e.js";import{a as T,n as E,o as te,r as ne,t as D}from"./format-Bp_CnAB-.js";import{n as re,r as O,t as ie}from"./outcome-XYjeWXAE.js";import{a as ae,i as k,l as A,n as oe,o as se,r as j,s as M,t as ce}from"./state-C7io6NFp.js";var N=e=>e.toLocaleString(`it-IT`,{maximumFractionDigits:2}),P=({score:e,max:t})=>`${N(e)}/${N(t)}`,F=(e,t)=>e.notes.filter(e=>e.subject_id===t&&e.result).sort((e,t)=>e.result.day.localeCompare(t.result.day)||e.position-t.position);function le(e,t){let n=F(e,t);return n.length?`<p class="pl-meta">Simulazioni: ${n.map(e=>P(e.result)).join(`, `)}</p>`:``}function ue(e){let t=h(e.notes).filter(t=>!e.askLater.has(t.id)),n=e.notes.find(t=>t.id===e.editResult);return(n?[n]:t).map(t=>de(e,t)).join(``)}function de(e,t){let{name:n,color:i}=e.subjects.get(t.subject_id)||{name:`Materia`,color:`#888`},a=t.result?.max??F(e,t.subject_id).at(-1)?.result.max??``,o=e.notes.filter(e=>e.subject_id===t.subject_id&&e.kind===`teoria`);return`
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
    </form>`}function fe(e,t,{save:n,redraw:r}){e.querySelectorAll(`[data-result]`).forEach(e=>{let i=t.notes.find(t=>t.id===e.dataset.result);e.max.addEventListener(`input`,()=>e.score.setCustomValidity(``)),e.score.addEventListener(`input`,()=>e.score.setCustomValidity(``)),e.addEventListener(`submit`,r=>{r.preventDefault();let a=new FormData(e),o={score:Number(a.get(`score`)),max:Number(a.get(`max`)),weak:a.getAll(`weak`)};if(o.score>o.max)return e.score.setCustomValidity(`I punti superano il massimo.`),e.score.reportValidity();n(async()=>{await ae(t,i,o),t.editResult=null})}),e.querySelector(`[data-result-later]`).addEventListener(`click`,()=>{t.askLater.add(i.id),t.editResult=null,r()})}),e.querySelectorAll(`[data-edit-result]`).forEach(n=>n.addEventListener(`click`,()=>{t.editResult=n.dataset.editResult,r(),e.querySelector(`[data-result]`)?.scrollIntoView({block:`center`})}))}var pe=[[`today`,`Oggi`],[`calendar`,`Calendario`],[`notes`,`Argomenti`]],I=(e,t)=>new Date(e+`T12:00:00`).toLocaleDateString(`it-IT`,t),L=e=>I(e,{weekday:`long`,day:`numeric`,month:`long`}),R=e=>I(e,{day:`numeric`,month:`short`});async function z(n){n.innerHTML=`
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
  `;let r=n.querySelector(`#pl-status`),d=n.querySelector(`#pl-body`);try{let n=ee(),[f,m,h,g,_,v,y,b]=await Promise.all([s(),a(),o(),c(),u(),e(),t(n),l()]),x=await i([...new Set(f.map(e=>e.subject_id))]);if(!d.isConnected)return;let S=await j({today:n,notes:f,exams:m,subjects:new Map(h.map(e=>[e.id,e])),schedule:ne({blocks:g,plan:_,days:v}),planDay:y,items:b,programNotes:x});if(!d.isConnected)return;V(r,d,Object.assign(S,{tab:`today`,askLater:new Set,editResult:null,openSubjects:new Set,openNotes:new Set,openWeeks:new Set([T(n),T(p(n,7))]),error:``,queue:Promise.resolve()}))}catch(e){r.textContent=`Errore: `+(e.message||String(e))}}function me({share:e,missing:t},n){let r=n.filter(n=>!n.missing&&(t||n.share>e)),i=r.filter((e,t)=>e.share>(r[t-1]?.share??-1));if(!i.length)return``;let a=e=>e.share===100?`tutto`:e.share?`${B(e.share)} degli esercizi`:`solo la teoria`;return` Studiando di più ogni giorno: con ${i.map(e=>`${D(e.minutes)} entra ${a(e)}`).join(`, con `)}.`}var B=e=>`${[8,11].includes(e)||e>=80&&e<90?`l’`:`il `}${e}%`;function he(e){let t=w(e.exams,e.today);if(!e.notes.length)return`Non ci sono ancora note da studiare nel piano.`;if(!t.length)return`Nessun esame nel piano: scegli qui sotto quali programmare.`;let{share:n,missing:r,cut:i,unplaced:a}=e.rest,o=te(T(e.today),p(t.at(-1).date,-1)).find(t=>t>e.today&&!e.schedule.weekIdOn(t)),s=o?` Attenzione: l’Orario è vuoto nella settimana ${E(o)}.`:a.length?` ${a.length===1?`Una simulazione non trova`:`${a.length} simulazioni non trovano`} un blocco di 3 ore libero.`:``,c=o?``:me(e.rest,e.moreTime);return r?`Le ore non bastano per tutto: il piano fa stare il possibile, prima la teoria.${c}${s}`:n<100?`Entra tutta la teoria e ${B(n)} degli esercizi: ne restano fuori ${D(i)}.${c}${s}`:`Entra tutto, esercizi compresi.${s}`}function ge(e,t){let n=t.subject_id,{shares:r,missingTheory:i,unplaced:a}=e.rest;if(!e.notes.some(e=>e.subject_id===n))return`Nessun argomento caricato: per ora non c’è niente da programmare`;if(!r.has(n))return`Nel piano`;let o=i.get(n)||0,s=r.get(n),c=a.filter(e=>e.subject_id===n).length,l=o?`Restano fuori ${D(o)} di teoria e gli esercizi`:s===100?`Entra tutto`:s?`Tutta la teoria e ${B(s)} degli esercizi`:`Solo la teoria, senza esercizi`;return c?`${l}; ${c===1?`1 simulazione fuori`:`${c} simulazioni fuori`}`:l}function _e(e){let t=e.exams.filter(e=>e.subject_id&&e.status!==`passed`);return t.length?`
    <section class="card pl-choose">
      <h2>Esami da programmare</h2>
      <ul>
        ${t.map(t=>{let n=b(t,e.today),i=_(t,e.today),a=i||n.find(e=>e.id===t.plan_appointment_id)||n[0],o=r(H(e,t.subject_id).name);return`
              <li class="${i?``:`is-off`}" style="${U(e,t.subject_id)}">
                <label class="pl-pick"><input type="checkbox" data-include="${t.id}" ${i?`checked`:``} ${n.length?``:`disabled`} /><strong>${o}</strong></label>
                ${n.length?`<select data-exam="${t.id}" aria-label="Appello di ${o}">${$(n.map(e=>[e.id,`${e.label||`Appello`}, ${R(e.exam_date)}`]),a.id)}</select>`:`<a href="#esami">Aggiungi un appello</a>`}
                <span class="muted">${i?ge(e,t):n.length?`Fuori dal piano`:`Nessun appello in programma`}</span>
              </li>`}).join(``)}
      </ul>
    </section>`:``}function V(e,t,n){e.textContent=he(n),t.innerHTML=`
    ${n.error?`<p class="muted tt-err" role="alert">${r(n.error)}</p>`:``}
    ${O(n.exams,n.today).filter(({exam:e,appt:t})=>!e.plan_excluded&&!n.askLater.has(t.id)).map(e=>re(e,{later:!0})).join(``)}
    ${ue(n)}
    ${_e(n)}
    <div class="tt-tabs" role="group" aria-label="Vista del piano">
      ${pe.map(([e,t])=>`<button type="button" class="ghost tt-tab${n.tab===e?` active`:``}" data-tab="${e}" aria-pressed="${n.tab===e}">${t}</button>`).join(``)}
    </div>
    ${n.tab===`today`?be(n):n.tab===`calendar`?xe(n):we(n)}
  `,Te(e,t,n)}var H=(e,t)=>e.subjects.get(t)||{name:`Materia`,color:`#888`},U=(e,t)=>`--subj:${r(H(e,t).color||`#888`)}`;function W(e,t=e.title,n=``){return`<a href="${r(m(e.vault_path,n))}" title="Apri in Obsidian">${r(t)}</a>`}var G=(e,t)=>t.note_ids.map(t=>e.notes.find(e=>e.id===t)).filter(Boolean);function K(e,t){let[n]=t;if(n.type===`finale`)return`Formule, errori tipici e correzioni delle simulazioni`;let r=G(e,n);if(n.type===`ripasso`)return r.map(e=>W(e)).join(` · `);if(!r.length)return``;let i=new Map;for(let e of t.flatMap(e=>e.topics||[]))i.has(e.title)||i.set(e.title,e.again);return[...i].map(([e,t])=>{let n=r[0].sections?.find(t=>t.title===e)?.anchor||e;return W(r[0],e,n)+(t?` (continua)`:``)}).join(` · `)}function q(e,t){if(t.type===`finale`||t.type===`ripasso`)return y[t.type];let[n]=G(e,t);return n?W(n):`Nota eliminata`}function J(e){let t=[];for(let n of e){let e=t.at(-1)?.[0];e&&e.type===n.type&&e.subject_id===n.subject_id&&e.note_ids.join()===n.note_ids.join()?t.at(-1).push(n):t.push([n])}return t}function Y(e,t){let[n]=t,i=n.type===`finale`||n.type===`ripasso`?``:`${y[n.type]} · `;return`<span class="pl-subject">${r(H(e,n.subject_id).name)}</span> · ${i}${D(A(t))}`}function ve(e,t,n){return`
    <li class="pl-act${t.every(e=>e.done)?` is-done`:``}" style="${U(e,t[0].subject_id)}">
      <h3>${q(e,t[0])}</h3>
      <p class="pl-meta">${Y(e,t)}</p>
      <ul class="pl-rows">${t.map(t=>{let r=`${M(t.start)}–${M(t.end)}`;return`
            <li class="pl-row${t.done?` is-done`:``}">
              ${n?`<label class="pl-time"><input type="checkbox" data-done="${t.id}" ${t.done?`checked`:``} aria-label="Fatto dalle ${M(t.start)} alle ${M(t.end)}" />${r}</label>`:`<span class="pl-time">${r}</span>`}
              <span class="pl-topics">${K(e,[t])}</span>
            </li>`}).join(``)}</ul>
    </li>`}function X(e,t,{title:n,checkable:r=!1,note:i=``,foot:a=``}){let o=A(t.filter(e=>e.done)),s=D(A(t));return`
    <section class="card pl-day">
      <div class="pl-day-head">
        <h2>${n}</h2>
        ${t.length?`<span class="muted">${r?`${D(o)} fatte su ${s}`:s}</span>`:``}
      </div>
      ${i}
      ${t.length?`<ul class="pl-acts">${J(t).map(t=>ve(e,t,r)).join(``)}</ul>`:``}
      ${a}
    </section>`}function ye(e,t){let n=Math.round((new Date(t+`T12:00:00`)-new Date(e.today+`T12:00:00`))/864e5);return n===1?`domani`:`tra ${n} giorni`}function Z(e){let t=w(e.exams,e.today);return t.length?`
    <section class="card pl-exams">
      <h2>Esami</h2>
      ${t.map(t=>{let n=e.notes.filter(e=>e.subject_id===t.subjectId),i=n.reduce((e,t)=>e+S(t),0),a=n.reduce((e,t)=>e+t.minutes_done,0),o=a+i?Math.round(a/(a+i)*100):100;return`
            <div class="pl-goal" style="${U(e,t.subjectId)}">
              <div class="pl-goal-head"><strong>${r(H(e,t.subjectId).name)}</strong><span>${ye(e,t.date)}</span></div>
              <div class="pl-bar" role="img" aria-label="Studiato il ${o}%"><i style="width:${o}%"></i></div>
              <p class="pl-meta">${R(t.date)} · ${a?`${D(a)} fatte, `:``}${D(i)} da fare</p>
              ${le(e,t.subjectId)}
            </div>`}).join(``)}
    </section>`:``}function be(e){let t=e.planDay?.items||[],n=e.rest.days.find(e=>e.items.length),i=e.exams.find(t=>(t.exam_appointments||[]).some(n=>n.exam_date===e.today&&n.outcome===`scheduled`&&!t.plan_excluded)),a=i?`<p><strong>Oggi hai l’esame di ${r(i.title)}.</strong></p>`:``,o=n?X(e,n.items,{title:L(n.day)}):``,s=t.some(e=>!e.done&&e.end<=oe()),c=`<button type="button" class="ghost" data-recompute>${t.length?`Ricalcola da adesso`:`Controlla di nuovo`}</button>`;return t.length?`
    <div class="pl-cols">
      <div>
        ${X(e,t,{title:L(e.today),checkable:!0,note:a,foot:`<div class="pl-foot"><span class="muted">${s?`Per spostare più avanti le voci già passate, ricalcola.`:`Quello che non spunti torna nei prossimi giorni.`}</span>${c}</div>`})}
        ${n?`<section class="card pl-next"><div class="pl-day-head"><h2>${L(n.day)}</h2><span class="muted">${D(A(n.items))}</span></div>${Q(e,n.items)}</section>`:``}
      </div>
      <aside>
        ${Z(e)}
      </aside>
    </div>`:`
      <div class="pl-cols">
        <div>
          <section class="card pl-rest">
            ${a}
            <p>Per il resto di oggi non c’è niente nel piano. Le ore di studio vengono dall’<a href="#orario">Orario</a>.</p>
            ${c}
          </section>
          ${o}
        </div>
        <aside>${Z(e)}</aside>
      </div>`}function Q(e,t){return`<ul class="pl-brief">${J(t).map(t=>`
        <li class="pl-act" style="${U(e,t[0].subject_id)}">
          <h4>${q(e,t[0])}</h4>
          <p class="pl-meta">${M(t[0].start)}–${M(t.at(-1).end)} · ${Y(e,t)}</p>
          <p class="pl-topics">${K(e,t)}</p>
        </li>`).join(``)}</ul>`}function xe(e){let{days:t}=e.rest;if(!t.length)return`<p class="muted">Non ci sono giorni da programmare.</p>`;let n=new Map;for(let t of w(e.exams,e.today))n.set(t.date,[...n.get(t.date)||[],H(e,t.subjectId).name]);let i=new Map(t.map(e=>[e.day,e.items])),a=[...n.keys()].at(-1);a&&!i.has(a)&&i.set(a,[]);let o=new Map;for(let[e,t]of i){let r=T(e);o.set(r,[...o.get(r)||[],{day:e,items:t,exam:n.get(e)}])}return[...o].map(([t,n])=>{let i=n.flatMap(e=>e.exam||[]);return`
        <details class="card pl-week" data-week="${t}" ${e.openWeeks.has(t)?`open`:``}>
          <summary><h2>${E(t)}</h2><span class="muted">${D(n.reduce((e,t)=>e+A(t.items),0))}${i.length?` · Esame: ${r(i.join(`, `))}`:``}</span></summary>
          ${n.map(({day:t,items:n,exam:i})=>`
                <div class="pl-date${i?` is-exam`:``}">
                  <div class="pl-date-head"><h3>${I(t,{weekday:`long`})} ${Number(t.slice(8))}</h3>${n.length?`<span class="muted">${D(A(n))}</span>`:``}</div>
                  ${i?`<p><strong>Esame: ${r(i.join(`, `))}</strong></p>`:n.length?Q(e,n):`<p class="muted">Libero</p>`}
                </div>`).join(``)}
        </details>`}).join(``)}function $(e,t){return e.map(([e,n])=>`<option value="${r(e)}" ${String(e)===String(t)?`selected`:``}>${r(n)}</option>`).join(``)}function Se(e,t){let n=g(t);if(!n.length)return``;let i=n.filter(e=>e.known).length;return`
    <details class="pl-secs" data-note="${t.id}" ${e.openNotes.has(t.id)?`open`:``}>
      <summary>${n.length===1?`1 sotto-argomento`:`${n.length} sotto-argomenti`}${i?`, ${i} che sai già`:``}</summary>
      <p class="muted">Spunta quelli che sai già: escono dal piano.</p>
      <ul>${n.map((e,n)=>`
            <li><label><input type="checkbox" data-section="${n}" data-of="${t.id}" ${e.known?`checked`:``} />
              <span>${r(e.title)}${!e.known&&e.part>=1?` <span class="muted">(studiato)</span>`:!e.known&&e.part>0?` <span class="muted">(iniziato)</span>`:``}</span></label></li>`).join(``)}</ul>
    </details>`}function Ce(e,t){let n=S(t),i=t.kind===`simulazione`,a=t.finished_on?`Fatto il ${R(t.finished_on)}`:n?D(n):`Niente da fare`;return`
    <li class="pl-note">
      <span class="pl-note-title">${W(t)}</span>
      <span class="pl-dur">${a}${t.result?` · <button type="button" class="pl-link" data-edit-result="${t.id}" aria-label="Correggi il voto di ${r(t.title)}">${P(t.result)}</button>`:``}</span>
      ${i?``:`<select data-level="${t.id}" aria-label="Livello di ${r(t.title)}">${$(x.map((e,t)=>[t,e]),t.level)}</select>
             <select data-difficulty="${t.id}" aria-label="Difficoltà di ${r(t.title)}">${$(Object.entries(C),t.difficulty)}</select>`}
      ${Se(e,t)}
    </li>`}function we(e){return e.exams.filter(e=>e.subject_id&&e.status!==`passed`).map(t=>{let n=e.notes.filter(e=>e.subject_id===t.subject_id),i=n.reduce((e,t)=>e+S(t),0);return`
        <section class="card pl-exam" style="${U(e,t.subject_id)}">
          <div class="pl-exam-head">
            <h2>${r(H(e,t.subject_id).name)}</h2>
          </div>
          ${n.length?`<details data-subject="${t.subject_id}" ${e.openSubjects.has(t.subject_id)?`open`:``}>
                   <summary>${n.length} note, ${D(i)} da fare in tutto</summary>
                   ${n.some(e=>e.program_level!==null)?`<p class="muted pl-hint">I livelli della teoria seguono il Programma: cambiano quando segni lì un argomento.</p>`:``}
                   ${Object.keys(y).map(e=>[e,n.filter(t=>t.kind===e)]).filter(([,e])=>e.length).map(([t,n])=>`<div class="pl-group"><h3>${y[t]}</h3><span class="muted">${D(n.reduce((e,t)=>e+S(t),0))} da fare</span></div><ul class="pl-notes">${n.map(t=>Ce(e,t)).join(``)}</ul>`).join(``)}
                 </details>`:`<p class="muted">Nessuna nota nel piano per questa materia.</p>`}
        </section>`}).join(``)}function Te(e,t,r){let i=()=>t.isConnected&&V(e,t,r),o=(e,n,r)=>t.querySelectorAll(e).forEach(e=>e.addEventListener(n,()=>r(e))),c=e=>{r.queue=r.queue.then(async()=>{r.error=``;try{await e(),ce(r)}catch(e){r.error=`Errore: ${e.message}. Ricarica la pagina per vedere i dati salvati.`}i()})},l=async(e,t)=>{let n=r.notes.find(t=>t.id===e);n&&Object.assign(n,await d(e,t))};fe(t,r,{save:c,redraw:i}),ie(t,r.exams,e=>c(async()=>{await e(),[r.exams,r.notes]=await Promise.all([a(),s()]),await k(r)})),o(`[data-outcome-later]`,`click`,e=>{r.askLater.add(e.closest(`[data-confirm]`).dataset.confirm),i()}),o(`[data-tab]`,`click`,e=>{r.tab=e.dataset.tab,i()});let u=(e,t)=>o(`details[data-${e}]`,`toggle`,n=>n.open?t.add(n.dataset[e]):t.delete(n.dataset[e]));u(`subject`,r.openSubjects),u(`note`,r.openNotes),u(`week`,r.openWeeks),o(`[data-done]`,`change`,e=>{let t=e.checked;c(()=>se(r,e.dataset.done,t))}),o(`[data-recompute]`,`click`,async()=>{(!(r.planDay?.items||[]).some(e=>!e.done)||await f(`Rifare il piano di oggi da adesso? Le voci già segnate come fatte restano.`,{ok:`Ricalcola`}))&&c(()=>k(r))});let p=(e,t)=>c(async()=>{await n(e,t),Object.assign(r.exams.find(t=>t.id===e),t),await k(r)});o(`[data-include]`,`change`,e=>p(e.dataset.include,{plan_excluded:!e.checked})),o(`[data-exam]`,`change`,e=>p(e.dataset.exam,{plan_excluded:!1,plan_appointment_id:e.value})),o(`[data-level]`,`change`,e=>c(()=>l(e.dataset.level,{level:Number(e.value),minutes_done:0,finished_on:null,reviews_done:0}))),o(`[data-difficulty]`,`change`,e=>c(()=>l(e.dataset.difficulty,{difficulty:Number(e.value)}))),o(`[data-section]`,`change`,e=>{let t=e.checked;c(()=>{let n=r.notes.find(t=>t.id===e.dataset.of);return l(n.id,v(n,Number(e.dataset.section),t))})})}export{z as renderPlan};