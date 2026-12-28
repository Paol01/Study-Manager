import{Ft as e,It as t,Vt as n,gt as r,qn as i,xn as a}from"./index-BlWhp9Rk.js";import{t as o}from"./confirm-DOs5ch40.js";import{t as s}from"./exams-9sqNkQ8G.js";var c=e=>new Date(e+`T12:00:00`).toLocaleDateString(`it-IT`,{day:`numeric`,month:`long`});function l(e,t){return e.flatMap(e=>s(e,t).map(t=>({exam:e,appt:t})))}function u({exam:e,appt:t},{later:n=!1}={}){return`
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
    </form>`}var d=(e,t)=>t===`failed`&&e.outcome===`scheduled`;async function f({exam:i,appt:o,outcome:s,grade:c}){if(i.subject_id&&d(o,s)){let e=(await r()).filter(e=>e.subject_id===i.subject_id);for(let{ids:t,patch:r}of a(e))await n(t,r)}await t(o.id,{outcome:s}),s===`passed`&&await e(i.id,{status:`passed`,passed_on:o.exam_date,...c===void 0?{}:{grade:c}})}function p(e,t,n){e.querySelectorAll(`[data-confirm]`).forEach(e=>{let r=t.find(t=>t.id===e.dataset.examId),i=r.exam_appointments.find(t=>t.id===e.dataset.confirm);e.addEventListener(`submit`,t=>{t.preventDefault();let a=e.grade.value.trim()||null;n(()=>f({exam:r,appt:i,outcome:`passed`,grade:a}))}),e.querySelectorAll(`[data-outcome]`).forEach(e=>e.addEventListener(`click`,async()=>{let{outcome:t}=e.dataset;(!d(i,t)||await o(`Segnare l’appello come non superato? Per il prossimo appello il Piano rimette un ripasso della teoria, metà degli esercizi e due simulazioni.`,{ok:`Non superato`}))&&n(()=>f({exam:r,appt:i,outcome:t}))}))})}export{f as i,u as n,l as r,p as t};