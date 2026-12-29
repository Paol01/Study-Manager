import{En as e,Ft as t,It as n,Vt as r,gt as i,nr as a}from"./index-CKf_7Zfm.js";import{t as o}from"./confirm-CvY14wMW.js";import{t as s}from"./exams-Cn8IHm7j.js";var c=e=>new Date(e+`T12:00:00`).toLocaleDateString(`it-IT`,{day:`numeric`,month:`long`});function l(e,t){return e.flatMap(e=>s(e,t).map(t=>({exam:e,appt:t})))}function u({exam:e,appt:t},{later:n=!1}={}){return`
    <form class="card ex-confirm" data-confirm="${t.id}" data-exam-id="${e.id}">
      <div>
        <strong>Com’è andato ${a(e.title)}?</strong>
        <span class="muted">${a(t.label)} del ${c(t.exam_date)}</span>
      </div>
      <div class="ex-confirm-actions">
        <input name="grade" placeholder="Voto (es. 28, 30L)" aria-label="Voto" />
        <button type="submit">Superato</button>
        <button type="button" class="ghost" data-outcome="failed">Non superato</button>
        <button type="button" class="ghost" data-outcome="absent">Assente</button>
        ${n?`<button type="button" class="ghost" data-outcome-later>Non lo so ancora</button>`:``}
      </div>
    </form>`}var d=(e,t)=>t===`failed`&&e.outcome===`scheduled`;async function f({exam:a,appt:o,outcome:s,grade:c}){if(a.subject_id&&d(o,s)){let t=(await i()).filter(e=>e.subject_id===a.subject_id);for(let{ids:n,patch:i}of e(t))await r(n,i)}await n(o.id,{outcome:s}),s===`passed`&&await t(a.id,{status:`passed`,passed_on:o.exam_date,...c===void 0?{}:{grade:c}})}function p(e,t,n){e.querySelectorAll(`[data-confirm]`).forEach(e=>{let r=t.find(t=>t.id===e.dataset.examId),i=r.exam_appointments.find(t=>t.id===e.dataset.confirm);e.addEventListener(`submit`,t=>{t.preventDefault();let a=e.grade.value.trim()||null;n(()=>f({exam:r,appt:i,outcome:`passed`,grade:a}))}),e.querySelectorAll(`[data-outcome]`).forEach(e=>e.addEventListener(`click`,async()=>{let{outcome:t}=e.dataset;(!d(i,t)||await o(`Segnare l’appello come non superato? Per il prossimo appello il Piano rimette un ripasso della teoria, metà degli esercizi e due simulazioni.`,{ok:`Non superato`}))&&n(()=>f({exam:r,appt:i,outcome:t}))}))})}export{f as i,u as n,l as r,p as t};