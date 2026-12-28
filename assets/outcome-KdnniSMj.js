import{Ft as e,It as t,Jn as n,Sn as r,Vt as i,gt as a}from"./index-DPokHEqk.js";import{t as o}from"./confirm-fUrgfp7f.js";import{t as s}from"./exams-jOtuMxco.js";var c=e=>new Date(e+`T12:00:00`).toLocaleDateString(`it-IT`,{day:`numeric`,month:`long`});function l(e,t){return e.flatMap(e=>s(e,t).map(t=>({exam:e,appt:t})))}function u({exam:e,appt:t},{later:r=!1}={}){return`
    <form class="card ex-confirm" data-confirm="${t.id}" data-exam-id="${e.id}">
      <div>
        <strong>Com’è andato ${n(e.title)}?</strong>
        <span class="muted">${n(t.label)} del ${c(t.exam_date)}</span>
      </div>
      <div class="ex-confirm-actions">
        <input name="grade" placeholder="Voto (es. 28, 30L)" aria-label="Voto" />
        <button type="submit">Superato</button>
        <button type="button" class="ghost" data-outcome="failed">Non superato</button>
        <button type="button" class="ghost" data-outcome="absent">Assente</button>
        ${r?`<button type="button" class="ghost" data-outcome-later>Non lo so ancora</button>`:``}
      </div>
    </form>`}var d=(e,t)=>t===`failed`&&e.outcome===`scheduled`;async function f({exam:n,appt:o,outcome:s,grade:c}){if(n.subject_id&&d(o,s)){let e=(await a()).filter(e=>e.subject_id===n.subject_id);for(let{ids:t,patch:n}of r(e))await i(t,n)}await t(o.id,{outcome:s}),s===`passed`&&await e(n.id,{status:`passed`,passed_on:o.exam_date,...c===void 0?{}:{grade:c}})}function p(e,t,n){e.querySelectorAll(`[data-confirm]`).forEach(e=>{let r=t.find(t=>t.id===e.dataset.examId),i=r.exam_appointments.find(t=>t.id===e.dataset.confirm);e.addEventListener(`submit`,t=>{t.preventDefault();let a=e.grade.value.trim()||null;n(()=>f({exam:r,appt:i,outcome:`passed`,grade:a}))}),e.querySelectorAll(`[data-outcome]`).forEach(e=>e.addEventListener(`click`,async()=>{let{outcome:t}=e.dataset;(!d(i,t)||await o(`Segnare l’appello come non superato? Per il prossimo appello il Piano rimette un ripasso della teoria, metà degli esercizi e due simulazioni.`,{ok:`Non superato`}))&&n(()=>f({exam:r,appt:i,outcome:t}))}))})}export{f as i,u as n,l as r,p as t};