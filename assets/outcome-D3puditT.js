import{Ht as e,Vt as t,bt as n,qt as r,sn as i}from"./index-BSKSUej3.js";import{t as a}from"./confirm-BrEi4dvH.js";import{t as o}from"./exams-CAPNeF41.js";import{g as s}from"./plan-DfWUuOvD.js";var c=e=>new Date(e+`T12:00:00`).toLocaleDateString(`it-IT`,{day:`numeric`,month:`long`});function l(e,t){return e.flatMap(e=>o(e,t).map(t=>({exam:e,appt:t})))}function u({exam:e,appt:t},{later:n=!1}={}){return`
    <form class="card ex-confirm" data-confirm="${t.id}" data-exam-id="${e.id}">
      <div>
        <strong>Com’è andato ${i(e.title)}?</strong>
        <span class="muted">${i(t.label)} del ${c(t.exam_date)}</span>
      </div>
      <div class="ex-confirm-actions">
        <input name="grade" placeholder="Voto (es. 28, 30L)" aria-label="Voto" />
        <button type="submit">Superato</button>
        <button type="button" class="ghost" data-outcome="failed">Non superato</button>
        <button type="button" class="ghost" data-outcome="absent">Assente</button>
        ${n?`<button type="button" class="ghost" data-outcome-later>Non lo so ancora</button>`:``}
      </div>
    </form>`}var d=(e,t)=>t===`failed`&&e.outcome===`scheduled`;async function f({exam:i,appt:a,outcome:o,grade:c}){if(i.subject_id&&d(a,o)){let e=(await n()).filter(e=>e.subject_id===i.subject_id);for(let{ids:t,patch:n}of s(e))await r(t,n)}await e(a.id,{outcome:o}),o===`passed`&&await t(i.id,{status:`passed`,passed_on:a.exam_date,...c===void 0?{}:{grade:c}})}function p(e,t,n){e.querySelectorAll(`[data-confirm]`).forEach(e=>{let r=t.find(t=>t.id===e.dataset.examId),i=r.exam_appointments.find(t=>t.id===e.dataset.confirm);e.addEventListener(`submit`,t=>{t.preventDefault();let a=e.grade.value.trim()||null;n(()=>f({exam:r,appt:i,outcome:`passed`,grade:a}))}),e.querySelectorAll(`[data-outcome]`).forEach(e=>e.addEventListener(`click`,async()=>{let{outcome:t}=e.dataset;(!d(i,t)||await a(`Segnare l’appello come non superato? Per il prossimo appello il Piano rimette un ripasso della teoria, metà degli esercizi e due simulazioni.`,{ok:`Non superato`}))&&n(()=>f({exam:r,appt:i,outcome:t}))}))})}export{f as i,u as n,l as r,p as t};