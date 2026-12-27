import{Bt as e,Ft as t,Pt as n,en as r,pt as i}from"./index-CA8bnDP5.js";import{t as a}from"./confirm-BaD9d-Ld.js";import{t as o}from"./exams-BSwX7eg4.js";import{p as s}from"./plan-DDYcShRI.js";var c=e=>new Date(e+`T12:00:00`).toLocaleDateString(`it-IT`,{day:`numeric`,month:`long`});function l(e,t){return e.flatMap(e=>o(e,t).map(t=>({exam:e,appt:t})))}function u({exam:e,appt:t},{later:n=!1}={}){return`
    <form class="card ex-confirm" data-confirm="${t.id}" data-exam-id="${e.id}">
      <div>
        <strong>Com’è andato ${r(e.title)}?</strong>
        <span class="muted">${r(t.label)} del ${c(t.exam_date)}</span>
      </div>
      <div class="ex-confirm-actions">
        <input name="grade" placeholder="Voto (es. 28, 30L)" aria-label="Voto" />
        <button type="submit">Superato</button>
        <button type="button" class="ghost" data-outcome="failed">Non superato</button>
        <button type="button" class="ghost" data-outcome="absent">Assente</button>
        ${n?`<button type="button" class="ghost" data-outcome-later>Non lo so ancora</button>`:``}
      </div>
    </form>`}var d=(e,t)=>t===`failed`&&e.outcome===`scheduled`;async function f({exam:r,appt:a,outcome:o,grade:c}){if(r.subject_id&&d(a,o)){let t=(await i()).filter(e=>e.subject_id===r.subject_id);for(let{ids:n,patch:r}of s(t))await e(n,r)}await t(a.id,{outcome:o}),o===`passed`&&await n(r.id,{status:`passed`,passed_on:a.exam_date,...c===void 0?{}:{grade:c}})}function p(e,t,n){e.querySelectorAll(`[data-confirm]`).forEach(e=>{let r=t.find(t=>t.id===e.dataset.examId),i=r.exam_appointments.find(t=>t.id===e.dataset.confirm);e.addEventListener(`submit`,t=>{t.preventDefault();let a=e.grade.value.trim()||null;n(()=>f({exam:r,appt:i,outcome:`passed`,grade:a}))}),e.querySelectorAll(`[data-outcome]`).forEach(e=>e.addEventListener(`click`,async()=>{let{outcome:t}=e.dataset;(!d(i,t)||await a(`Segnare l’appello come non superato? Per il prossimo appello il Piano rimette un ripasso della teoria, metà degli esercizi e due simulazioni.`,{ok:`Non superato`}))&&n(()=>f({exam:r,appt:i,outcome:t}))}))})}export{f as i,u as n,l as r,p as t};