import{An as e,At as t,Bn as n,Cn as r,En as i,Hn as a,In as o,Ln as s,Nn as c,Nt as l,Pn as u,Q as d,St as f,bt as p,ct as m,jn as h,kn as g,lt as _,nt as v,rt as y,tt as b,wn as x,yt as S,zn as C}from"./index-D6eqd-8W.js";import{l as w,r as T,s as E}from"./calculations-BiiBCiSM.js";import{n as D}from"./scene-CnOH7x2a.js";import{n as O}from"./confirm-DtHpJDZs.js";var k=[{id:`day`,label:`Oggi`},{id:`week`,label:`Settimana`},{id:`month`,label:`Mese`},{id:`semester`,label:`Semestre`},{id:`year`,label:`Anno accademico`},{id:`all`,label:`Tutto`}];function A(){let e=new Date;return C(e.getFullYear(),e.getMonth(),e.getDate())}function j(e,t){let n=new Date(e);return n.setDate(n.getDate()+t),C(n.getFullYear(),n.getMonth(),n.getDate())}function M(e){return s(e.ended_at||e.started_at||e.created_at)}function N(e){if(!e)return`0 h`;let t=e/60;return t>=10?`${Math.round(t)} h`:`${t.toFixed(1).replace(/\.0$/,``)} h`}function P(e){let[,t,n]=e.split(`-`).map(Number);return`${n} ${o[t-1].slice(0,3).toLowerCase()}`}function ee(e){if(!e.size)return{current:0,best:0};let t=A(),n=j(new Date,-1),r=0,i=e.has(t)?t:e.has(n)?n:null;if(i){let n=i===t?0:-1;for(;e.has(j(new Date,n));)r++,n--}let a=[...e].sort(),o=0,s=0,c=null;for(let e of a)c&&j(new Date(c+`T12:00:00`),1)===e?s++:s=1,s>o&&(o=s),c=e;return{current:r,best:o}}function te(e,t,n){let r=new Date,i=A(),a=j(r,-((r.getDay()+6)%7)),o=`${r.getFullYear()}-${String(r.getMonth()+1).padStart(2,`0`)}-01`;return e.filter(e=>{if(e.status!==`completed`)return!1;let r=M(e);return t===`day`?r===i:t===`week`?r>=a&&r<=i:t===`month`?r>=o&&r<=i:t===`semester`?!n.semesterSubjectIds.size||!(e.subject_id&&!n.semesterSubjectIds.has(e.subject_id)||n.semester?.starts_on&&r<n.semester.starts_on||n.semester?.ends_on&&r>n.semester.ends_on):t!==`year`||!(n.yearSubjectIds.size&&e.subject_id&&!n.yearSubjectIds.has(e.subject_id)||n.year?.starts_on&&r<n.year.starts_on||n.year?.ends_on&&r>n.year.ends_on)})}function ne(e,t,n){let r=new Date,i=A(),a=j(r,-((r.getDay()+6)%7)),o=`${r.getFullYear()}-${String(r.getMonth()+1).padStart(2,`0`)}-01`;return e.filter(e=>{if(e.status!==`completed`)return!1;let r=s(e.completed_at||e.due_date);if(t===`day`)return r===i;if(t===`week`)return r>=a&&r<=i;if(t===`month`)return r>=o&&r<=i;if(t===`semester`&&n.semesterSubjectIds.size){let t=e.program_items?.subject_id;if(t&&!n.semesterSubjectIds.has(t))return!1}if(t===`year`&&n.yearSubjectIds.size){let t=e.program_items?.subject_id;if(t&&!n.yearSubjectIds.has(t))return!1}return!0})}function F(e,t,n){if(!e.length&&!t.length&&!n.length)return null;let r=[];if(e.length){let t={not_started:0,in_progress:20,studied:55,to_consolidate:70,mastered:100},n=e.reduce((e,n)=>e+(t[n.status]??0),0)/e.length;r.push(n)}let i=t.filter(e=>e.comprehension_rating!=null);if(i.length){let e=i.reduce((e,t)=>e+t.comprehension_rating,0)/i.length*20;r.push(e)}let a=n.filter(e=>e.rating!=null);if(a.length){let e=a.reduce((e,t)=>e+t.rating,0)/a.length*20;r.push(e)}if(t.length){let e=t.filter(e=>(e.activity_types||[]).some(e=>[`Esercizi`,`Dimostrazioni`,`Riproduzione`].includes(e))).length,n=Math.min(100,Math.round(e/t.length*100));r.push(n)}return r.length?Math.round(r.reduce((e,t)=>e+t,0)/r.length):null}var I=[`dom`,`lun`,`mar`,`mer`,`gio`,`ven`,`sab`];function L(e){let t=(new Date(e+`T12:00:00`).getDay()+6)%7;return u(e,-t)}function R(e,t,n){let r=A(),i=e===`day`?n:t,a=new Map;for(let e of i){let t=M(e);a.set(t,(a.get(t)||0)+(e.duration_minutes||0))}let s=[...a.keys()].sort()[0]||r,c=(e,t)=>({label:`${I[new Date(e+`T12:00:00`).getDay()]} ${P(e)}`,shortLabel:t,minutes:a.get(e)||0,isCurrent:e===r,isFuture:e>r});if(e===`day`||e===`week`){let t=e===`day`?u(r,-6):L(r);return{title:e===`day`?`Ultimi 7 giorni`:`Questa settimana`,unit:`giorno`,bars:H(t,u(t,6)).map(e=>c(e,I[new Date(e+`T12:00:00`).getDay()]))}}if(e===`month`){let[e,t]=r.split(`-`).map(Number);return{title:`${o[t-1]} ${e}`,unit:`giorno`,bars:H(C(e,t-1,1),C(e,t-1,new Date(e,t,0).getDate())).map(e=>c(e,String(Number(e.slice(8,10)))))}}if(e===`all`){let e=new Date,[t,n]=s.split(`-`).map(Number),r=Math.max(6,(e.getFullYear()-t)*12+e.getMonth()-(n-1)+1);return{title:`Mese per mese`,unit:`mese`,bars:Array.from({length:r},(t,n)=>{let i=new Date(e.getFullYear(),e.getMonth()-(r-1-n),1),s=C(i.getFullYear(),i.getMonth(),1).slice(0,7),c=0;for(let[e,t]of a)e.startsWith(s)&&(c+=t);return{label:`${o[i.getMonth()]} ${i.getFullYear()}`,shortLabel:o[i.getMonth()].slice(0,3).toLowerCase(),minutes:c,isCurrent:n===r-1}})}}let l=u(L(r),-49),d=L(s),f=[];for(let e=d<l?d:l;e<=r;e=u(e,7)){let t=u(e,6),n=0;for(let[r,i]of a)r>=e&&r<=t&&(n+=i);f.push({label:`${P(e)} – ${P(t)}`,shortLabel:P(e),minutes:n,isCurrent:t>=r})}return{title:`Settimana per settimana`,unit:`settimana`,bars:f}}function z({bars:e,unit:t},r){let i=t===`giorno`&&r||0,a=Math.max(i,...e.map(e=>e.minutes),60),o=[30,60,120,180,300,600,1200,1800,3e3,6e3].find(e=>a/e<=4)||Math.ceil(a/240)*60,s=Math.ceil(a/o)*o,c=Array.from({length:s/o+1},(e,t)=>t*o),l=Math.ceil(e.length/(t===`giorno`?16:10)),u=e.length<=8;return`
    <div class="st-chart" style="--n:${e.length}">
      <div class="st-plot">
        ${c.map(e=>`<span class="st-grid" style="bottom:${e/s*100}%"><i>${N(e)}</i></span>`).join(``)}
        ${i?`<span class="st-goal" style="bottom:${i/s*100}%"></span>`:``}
        <div class="st-bars">
          ${e.map((t,r)=>{let i=r<2?` tip-left`:r>=e.length-2?` tip-right`:``,a=`${t.label}: ${N(t.minutes)}`;return`
                <div class="st-bar${t.isCurrent?` is-current`:``}${t.isFuture?` is-future`:``}${i}"
                  ${t.isFuture?``:`tabindex="0" role="img" aria-label="${n(a)}" data-tip="${n(a)}"`}>
                  ${u&&t.minutes?`<span class="st-bar-val">${N(t.minutes)}</span>`:``}
                  <i style="height:${t.minutes/s*100}%"></i>
                </div>
              `}).join(``)}
        </div>
      </div>
      <div class="st-axis" aria-hidden="true">
        ${e.map((e,t)=>`<span class="${e.isCurrent?`is-current`:``}">${t%l===0?n(e.shortLabel):``}</span>`).join(``)}
      </div>
    </div>
  `}function B({bars:e,unit:t}){let n=t===`giorno`?0:Math.max(0,e.findIndex(e=>e.minutes>0)),r=e.slice(n).filter(e=>!e.isFuture),i=r.reduce((e,t)=>e+t.minutes,0);if(!i)return`Nessuna sessione registrata in questo intervallo.`;let a=r.reduce((e,t)=>t.minutes>e.minutes?t:e);return`Media ${N(i/r.length)} per ${t} · Migliore: ${a.label} (${N(a.minutes)})`}function V(e,t,n){let r=A(),i,a,o;if(e===`day`)i=a=u(r,-1),o=`ieri`;else if(e===`week`)i=u(L(r),-7),a=u(r,-7),o=`alla settimana scorsa`;else if(e===`month`){let[e,t,n]=r.split(`-`).map(Number),s=new Date(e,t-2,1),c=new Date(e,t-1,0).getDate();i=C(s.getFullYear(),s.getMonth(),1),a=C(s.getFullYear(),s.getMonth(),Math.min(n,c)),o=`al mese scorso`}else return null;let s=n.filter(e=>M(e)>=i&&M(e)<=a).reduce((e,t)=>e+(t.duration_minutes||0),0),c=t-s,l=i===a?P(i):`${P(i)} – ${P(a)}`;return{up:c>0,text:c?`${c>0?`▲`:`▼`} ${N(Math.abs(c))} in ${c>0?`più`:`meno`} rispetto ${e===`day`?`a `:``}${o}`:`Come ${e===`day`?`ieri`:e===`week`?`la settimana scorsa`:`il mese scorso`}`,title:`Confronto con ${l}: ${N(s)}`}}function H(e,t){if(!e||!t||e>t)return[];let n=[],r=e,i=400;for(;r<=t&&i-->0;)n.push(r),r=u(r,1);return n}function U(t,n,r){let i=0,a=!1;for(let o=0;o<365;o++){let s=u(r,-o),c=e(t,s);if(h(n,t.id,s))i++,a=!0;else if(c){if(o===0&&!a)continue;break}}return i}function W(e){let t=A(),n=e.dailyOffset||0;if(e.period===`day`)return[u(t,-n)];if(e.period===`week`){let e=u(t,-n*7);return H(u(e,-6),e)}if(e.period===`month`){let e=new Date,r=new Date(e.getFullYear(),e.getMonth()-n,1),i=r.getFullYear(),a=r.getMonth(),o=C(i,a,1),s=C(i,a+1,0);return H(o,n===0&&t<s?t:s)}let r=u(t,-n*14);return H(u(r,-13),r)}function G(e,t,n){let r=A();if(e.period===`day`||e.period===`week`||e.period===`month`)return n;if(e.period===`semester`)return H(t.semester?.starts_on||u(r,-89),t.semester?.ends_on&&t.semester.ends_on<r?t.semester.ends_on:r);if(e.period===`year`)return H(t.year?.starts_on||u(r,-179),t.year?.ends_on&&t.year.ends_on<r?t.year.ends_on:r);let i=[...e.dailyLogs.map(e=>String(e.log_date).slice(0,10)),...e.dailyActivities.map(e=>s(e.created_at))].filter(Boolean),a=i.length?i.sort()[0]:u(r,-29),o=u(r,-364);return H(a<o?o:a,r)}function re(t,r){if(!t.dailyActivities.filter(e=>e.is_active!==!1).length&&!t.dailyActivities.length)return`
      <section class="card st-da-card">
        <div class="home-ov-head">
          <h2>Attività giornaliere</h2>
          <a href="#attivita-giornaliere" class="home-ov-link">Configura attività ›</a>
        </div>
        <p class="muted st-empty">Nessuna attività giornaliera configurata. Aggiungine una nella sezione <a href="#attivita-giornaliere">Attività giornaliere</a> per tracciarne lo svolgimento giorno per giorno.</p>
      </section>
    `;let i=A(),a=W(t),o=G(t,r,a),s=t.dailyActivities.filter(e=>e.is_active!==!1||a.some(n=>h(t.dailyLogMap,e.id,n))),l=0,u=0,d=new Map;for(let n of s){let r=0,a=0;for(let i of o)e(n,i)&&r++,h(t.dailyLogMap,n.id,i)&&a++;l+=r,u+=a;let s=r>0?Math.min(100,Math.round(a/r*100)):a>0?100:0,c=U(n,t.dailyLogMap,i);d.set(n.id,{sched:r,done:a,pct:s,streak:c})}let f=l>0?Math.round(u/l*100):0,p=a.length===1?P(a[0]):`${P(a[0])} – ${P(a[a.length-1])}`,m=t.editingDailyId?t.dailyActivities.find(e=>e.id===t.editingDailyId):null;return`
    <section class="card st-da-card">
      <div class="st-da-head">
        <div>
          <h2>Attività giornaliere</h2>
          <p class="muted st-da-sub">
            ${u}/${l} svolte nel periodo (${f}%) · Clicca sulle celle per spuntare giorno per giorno
          </p>
        </div>
        <div class="st-da-nav">
          <button type="button" class="ghost day-mini-btn" id="st-da-prev" title="Periodo precedente">‹</button>
          <span class="muted st-da-range">${n(p)}</span>
          <button type="button" class="ghost day-mini-btn" id="st-da-next" ${t.dailyOffset<=0?`disabled`:``} title="Periodo successivo">›</button>
          ${t.dailyOffset>0?`<button type="button" class="ghost day-mini-btn" id="st-da-today">Oggi</button>`:``}
          <a href="#attivita-giornaliere" class="home-ov-link">Gestisci ›</a>
        </div>
      </div>

      ${m?`<form id="st-da-edit-form" class="da-manage-card da-edit-form stack" data-id="${m.id}">
              <div class="row">
                <input type="color" name="color" value="${n(m.color||`#7fd6a0`)}" class="da-color-inp" aria-label="Colore" />
                <input type="text" name="title" value="${n(m.title)}" required aria-label="Nome attività" />
              </div>
              <div class="da-days-row">
                <span class="muted da-days-lbl">Giorni:</span>
                <div class="da-days-picker">
                  ${x.map((e,t)=>`
                      <label class="da-day-pill">
                        <input type="checkbox" name="st_edit_days" value="${t}" ${c(m.days_of_week).includes(t)?`checked`:``} />
                        <span>${e}</span>
                      </label>
                    `).join(``)}
                </div>
              </div>
              <div class="row">
                <button type="submit">Salva modifica</button>
                <button type="button" class="ghost" id="st-da-edit-cancel">Annulla</button>
              </div>
            </form>`:``}

      <div class="st-da-table-wrap" id="st-da-scroll">
        <table class="st-da-table">
          <thead>
            <tr>
              <th class="st-da-sticky">Attività</th>
              ${a.map(e=>{let t=I[new Date(e+`T12:00:00`).getDay()],r=Number(e.slice(8,10));return`<th class="${e===i?`is-today`:``}" title="${n(P(e))}">
                    <span>${t}</span>
                    <strong>${r}</strong>
                  </th>`}).join(``)}
              <th class="st-da-num">Svolte</th>
              <th class="st-da-num">%</th>
              <th class="st-da-num">Serie</th>
            </tr>
          </thead>
          <tbody>
            ${s.map(r=>{let o=d.get(r.id);return`
                  <tr>
                    <th class="st-da-sticky">
                      <div class="st-da-act-cell">
                        <span class="dot" style="background:${n(r.color||`#7fd6a0`)}"></span>
                        <span class="st-da-act-name" title="${n(r.title)} (${n(g(r.days_of_week))})">${n(r.title)}</span>
                        <button type="button" class="ghost st-da-edit-btn" data-st-da-edit="${r.id}" title="Modifica attività" aria-label="Modifica ${n(r.title)}">✎</button>
                      </div>
                    </th>
                    ${a.map(a=>{let o=h(t.dailyLogMap,r.id,a),s=e(r,a);return`
                          <td class="${a===i?`is-today`:``}">
                            <button
                              type="button"
                              class="st-da-cell${o?` done`:``}${s?``:` unsched`}"
                              style="--c:${n(r.color||`#7fd6a0`)}"
                              data-st-da-toggle="${r.id}"
                              data-date="${a}"
                              data-done="${o?`1`:`0`}"
                              title="${n(r.title)} · ${P(a)} · ${o?`Completata`:s?`Da completare`:`Non prevista`}"
                              aria-pressed="${o}"
                            >${o?`✓`:s?``:`·`}</button>
                          </td>
                        `}).join(``)}
                    <td class="st-da-num">${o.done}/${o.sched}</td>
                    <td class="st-da-num"><span class="st-da-pct" style="color:${E(o.pct)}">${o.pct}%</span></td>
                    <td class="st-da-num">${o.streak} g</td>
                  </tr>
                `}).join(``)}
          </tbody>
          <tfoot>
            <tr>
              <th class="st-da-sticky">Totale giorno</th>
              ${a.map(n=>{let r=s.filter(t=>e(t,n)).length,a=s.filter(e=>h(t.dailyLogMap,e.id,n)).length;return`<td class="st-da-foot-cell${n===i?` is-today`:``}">${a}/${r}</td>`}).join(``)}
              <td class="st-da-num">${u}/${l}</td>
              <td class="st-da-num">${f}%</td>
              <td class="st-da-num">—</td>
            </tr>
          </tfoot>
        </table>
      </div>
    </section>
  `}async function K(e){e.innerHTML=`
    <main class="st-page">
      <div class="bento-grid">
        <section class="card bento-hero st-hero">
          <div class="bento-hero-inner">
            <div class="bento-hero-left">
              <div class="bento-date-badge st-hero-badge">Statistiche</div>
              <div class="bento-hero-sub">
                <span id="st-status" class="muted">Caricamento…</span>
                <span id="st-context" class="muted"></span>
              </div>
            </div>
            <div id="st-periods-slot"></div>
          </div>
        </section>
        <div id="st-body" class="st-body"></div>
      </div>
    </main>
  `;let t=e.querySelector(`#st-status`),n=e.querySelector(`#st-context`),r=e.querySelector(`#st-periods-slot`),o=e.querySelector(`#st-body`);try{let{data:{session:e}}=await a.auth.getSession(),s=e?.user?.id,[c,l,u,h,g,x,C,w]=await Promise.all([b(),y(),v(),f().catch(()=>[]),S().catch(()=>[]),m().catch(()=>[]),_().catch(()=>[]),s?d(s).catch(()=>null):Promise.resolve(null)]),T=c.find(e=>e.is_current)||c[0]||null,E=T?await p(T.id):[],D=E[0]||null,O=new Set(l.filter(e=>e.semester_id===D?.id).map(e=>e.id)),k=new Set(E.map(e=>e.id));q(t,n,r,o,{period:`week`,years:c,currentYear:T,semesters:E,currentSemester:D,semesterSubjectIds:O,yearSubjectIds:new Set(l.filter(e=>k.has(e.semester_id)).map(e=>e.id)),subjects:l,items:u,sessions:h,reviews:g,dailyActivities:x,dailyLogs:C,dailyLogMap:i(C),dailyOffset:0,editingDailyId:null,dailyGoalMinutes:w?.daily_goal_minutes??180})}catch(e){t.textContent=`Errore: `+e.message}}function q(e,a,o,s,c){D(`statistiche`,c);let u={year:c.currentYear,semester:c.currentSemester,semesterSubjectIds:c.semesterSubjectIds,yearSubjectIds:c.yearSubjectIds},d=te(c.sessions,c.period,u),f=ne(c.reviews,c.period,u),p=c.sessions.filter(e=>e.status===`completed`),h=d.reduce((e,t)=>e+(t.duration_minutes||0),0),g=A(),v=c.reviews.filter(e=>e.status===`pending`&&e.due_date===g).length,y=new Set(d.map(M)),b=ee(new Set(p.map(M))),x=c.period===`semester`&&c.semesterSubjectIds.size?c.subjects.filter(e=>c.semesterSubjectIds.has(e.id)):c.period===`year`&&c.yearSubjectIds.size?c.subjects.filter(e=>c.yearSubjectIds.has(e.id)):c.subjects,S=d.filter(e=>e.comprehension_rating!=null),C=S.length?(S.reduce((e,t)=>e+t.comprehension_rating,0)/S.length).toFixed(1):`—`;e.textContent=`${k.find(e=>e.id===c.period)?.label||``} · ${d.length} sessioni · ${N(h)}`;let E=[];c.currentYear?.label&&E.push(`Anno ${c.currentYear.label}`),c.currentSemester?.name&&E.push(c.currentSemester.name),a.textContent=E.length?`• ${E.join(` · `)}`:``,o.innerHTML=`
    <div class="bento-nav-pill st-periods" role="group" aria-label="Periodo">
      ${k.map(e=>`<button type="button" class="bento-nav-item st-period-btn${e.id===c.period?` active`:``}" data-period="${e.id}">${e.label}</button>`).join(``)}
    </div>
  `,o.querySelectorAll(`[data-period]`).forEach(t=>t.addEventListener(`click`,()=>{c.period=t.dataset.period,c.dailyOffset=0,q(e,a,o,s,c)}));let j=new Map,P=0;for(let e of d)e.subject_id?j.set(e.subject_id,(j.get(e.subject_id)||0)+(e.duration_minutes||0)):P+=e.duration_minutes||0;let I=[...x].sort((e,t)=>(j.get(t.id)||0)-(j.get(e.id)||0)),L=new Map;for(let e of d)for(let t of e.activity_types||[]){let n=L.get(t)||{mins:0,count:0};L.set(t,{mins:n.mins+(e.duration_minutes||0),count:n.count+1})}let H=[...L.entries()].sort((e,t)=>t[1].mins-e[1].mins),U=Math.max(...H.map(([,e])=>e.mins),1),W=R(c.period,d,p),G=V(c.period,h,p),K=new Set(p.flatMap(e=>(e.session_items||[]).map(e=>e.program_item_id))),J=new Map(c.subjects.map(e=>[e.id,e])),Y=c.items.filter(e=>(e.status===`not_started`||e.status===`in_progress`)&&!K.has(e.id)&&(!x.length||x.some(t=>t.id===e.subject_id))).sort((e,t)=>(t.status===`in_progress`)-(e.status===`in_progress`)),X=new Map;for(let e of p)for(let t of e.session_items||[]){let n=t.rating??e.comprehension_rating;if(n!=null&&n<=2&&t.program_items?.title){let r=e.subject_id||``;X.set(t.program_item_id,{title:t.program_items.title,subject:e.subjects?.name||J.get(r)?.name||``,subjectId:r,color:e.subjects?.color||J.get(r)?.color||`#ff6b5e`,reason:`Comprensione ${n}/5`})}}for(let e of c.reviews)if(e.status===`completed`&&e.rating!=null&&e.rating<=2&&e.program_items?.title){let t=e.program_items?.subject_id||``;X.set(e.program_item_id,{title:e.program_items.title,subject:e.program_items.subjects?.name||J.get(t)?.name||``,subjectId:t,color:e.program_items.subjects?.color||J.get(t)?.color||`#ff6b5e`,reason:`Ripasso ${e.rating}/5`})}let Z=[...X.values()],ie=C===`—`?0:Math.round(Number(C)/5*100),Q=c.period===`day`&&c.dailyGoalMinutes>0?Math.min(100,Math.round(h/c.dailyGoalMinutes*100)):null;s.innerHTML=`
    <div class="st-kpis">
      <div class="card st-kpi">
        <div class="st-kpi-head">
          <span class="muted">Ore di studio</span>
          <span class="badge">${d.length} sessioni</span>
        </div>
        <strong>${N(h)}</strong>
        ${Q==null?``:`<div class="bento-progress-track"><div class="bento-progress-fill" style="width:${Q}%"></div></div>
               <small class="muted">${Q}% dell'obiettivo (${N(c.dailyGoalMinutes)})</small>`}
        ${G?`<small class="${G.up?`st-up`:`muted`}" title="${n(G.title)}">${n(G.text)}</small>`:`<small class="muted">${d.length?`In media ${N(h/d.length)} a sessione`:`Nessuna sessione nel periodo`}</small>`}
      </div>

      <div class="card st-kpi">
        <div class="st-kpi-head">
          <span class="muted">Giorni di studio</span>
          <span class="badge">Serie ${b.current} g</span>
        </div>
        <strong>${y.size}</strong>
        <small class="muted">Serie più lunga: ${b.best} ${b.best===1?`giorno`:`giorni`}</small>
      </div>

      <div class="card st-kpi">
        <div class="st-kpi-head">
          <span class="muted">Ripassi</span>
          <a href="#ripassi" class="home-ov-link">Apri ›</a>
        </div>
        <strong>${f.length} svolti</strong>
        <small class="muted">${v} da fare oggi</small>
      </div>

      <div class="card st-kpi">
        <div class="st-kpi-head">
          <span class="muted">Comprensione media</span>
          <span class="badge">${S.length} valutazioni</span>
        </div>
        <strong>${C===`—`?`—`:`${C}/5`}</strong>
        <div class="bento-progress-track"><div class="bento-progress-fill" style="width:${ie}%"></div></div>
      </div>
    </div>

    <div class="st-charts-row">
      <section class="card st-panel">
        <div class="home-ov-head">
          <h2>Ore di studio · ${n(W.title)}</h2>
          ${W.unit===`giorno`&&c.dailyGoalMinutes?`<span class="st-goal-key muted">Obiettivo ${N(c.dailyGoalMinutes)} al giorno</span>`:``}
        </div>
        <p class="muted st-panel-desc">${n(B(W))}</p>
        ${z(W,c.dailyGoalMinutes)}
      </section>

      <section class="card st-panel">
        <div class="home-ov-head">
          <h2>Tipologia di attività</h2>
          <a href="#sessioni" class="home-ov-link">Sessioni ›</a>
        </div>
        ${H.length?`<div class="st-bars-list">
                ${H.map(([e,t])=>{let r=Math.round(t.mins/U*100);return`
                      <div class="st-hrow st-hrow-tile">
                        <span class="st-hlabel" title="${n(e)}">${n(e)}</span>
                        <span class="badge">${t.count}</span>
                        <div class="pb"><i style="width:${r}%;background:var(--home-accent)"></i></div>
                        <span class="st-hval">${N(t.mins)}</span>
                      </div>
                    `}).join(``)}
              </div>`:`<p class="muted st-empty">Nessuna attività classificata nelle sessioni del periodo.</p>`}
      </section>
    </div>

    <section class="card st-panel">
      <div class="home-ov-head">
        <h2>Materie</h2>
        <a href="#programma" class="home-ov-link">Programma ›</a>
      </div>
      <p class="muted st-panel-desc">Le ore seguono il periodo scelto; programma e preparazione sono complessivi. La preparazione combina padronanza degli argomenti, esercitazione e valutazioni di sessioni e ripassi.</p>
      ${x.length?`<div class="st-prep-grid">
              ${I.map(e=>{let t=c.items.filter(t=>t.subject_id===e.id),r=w(T(t)),i=F(t,p.filter(t=>t.subject_id===e.id),c.reviews.filter(t=>t.status===`completed`&&t.program_items?.subject_id===e.id)),a=j.get(e.id)||0,o=h?Math.round(a/h*100):0;return`
                    <div class="st-prep-card" style="--c:${n(e.color)}">
                      <div class="st-prep-head">
                        <a href="#programma/${e.id}" class="st-prep-link" title="${n(e.name)}">${n(e.name)}</a>
                        <span class="st-prep-hours"><strong>${N(a)}</strong>${a?` <small class="muted">${o}% del tempo</small>`:``}</span>
                      </div>
                      <div class="st-prep-bars">
                        ${[[`Programma`,r],[`Preparazione`,i]].map(([e,t])=>`
                          <div class="st-hrow">
                            <span class="muted st-sub-lbl">${e}</span>
                            <div class="pb"><i style="width:${t??0}%"></i></div>
                            <span class="st-hval">${t==null?`—`:t+`%`}</span>
                          </div>`).join(``)}
                      </div>
                    </div>
                  `}).join(``)}
            </div>`:`<p class="muted st-empty">Nessuna materia configurata.</p>`}
      ${P?`<p class="muted st-empty">Sessioni libere, senza materia: ${N(P)}</p>`:``}
    </section>

    ${re(c,u)}

    <div class="${Z.length?`st-two-col`:``}">
      <section class="card st-panel">
        <div class="home-ov-head">
          <h2>Argomenti trascurati</h2>
          <span class="badge">${Y.length>8?`8 di ${Y.length}`:Y.length}</span>
        </div>
        <p class="muted st-panel-desc">Non iniziati o in corso, senza nessuna sessione di studio collegata.${Z.length?``:` Nessun argomento difficile segnalato (valutazioni fino a 2 su 5).`}</p>
        ${Y.length?`<div class="st-focus-grid">
                ${Y.slice(0,8).map(e=>{let t=J.get(e.subject_id),r=e.status===`in_progress`?`In corso`:`Non iniziato`;return`
                      <a href="#programma/${e.subject_id}" class="home-ov-item st-focus-item">
                        <span class="dot" style="background:${n(t?.color||`var(--home-accent)`)}"></span>
                        <div class="home-ov-main">
                          <strong>${n(e.title)}</strong>
                          ${t?`<small class="muted">${n(t.name)}</small>`:``}
                        </div>
                        <span class="badge home-ov-badge">${r}</span>
                      </a>
                    `}).join(``)}
              </div>`:`<p class="muted st-empty">Nessun argomento trascurato rilevato.</p>`}
      </section>

      ${Z.length?`<section class="card st-panel">
        <div class="home-ov-head">
          <h2>Argomenti difficili</h2>
          <span class="badge">${Z.length>8?`8 di ${Z.length}`:Z.length}</span>
        </div>
        <p class="muted st-panel-desc">Valutati al massimo 2 su 5 in una sessione o in un ripasso.</p>
        <div class="st-focus-grid">
                ${Z.slice(0,8).map(e=>`
                      <a href="${e.subjectId?`#programma/${e.subjectId}`:`#annotazioni`}" class="home-ov-item st-focus-item">
                        <span class="dot" style="background:${n(e.color)}"></span>
                        <div class="home-ov-main">
                          <strong>${n(e.title)}</strong>
                          ${e.subject?`<small class="muted">${n(e.subject)}</small>`:``}
                        </div>
                        <span class="badge home-ov-badge st-warn-badge">${n(e.reason)}</span>
                      </a>
                    `).join(``)}
              </div>
      </section>`:``}
    </div>
  `;let $=()=>{let t=s.querySelector(`#st-da-scroll`)?.scrollLeft||0;q(e,a,o,s,c);let n=s.querySelector(`#st-da-scroll`);n&&(n.scrollLeft=t)};s.querySelector(`#st-da-prev`)?.addEventListener(`click`,()=>{c.dailyOffset+=1,q(e,a,o,s,c)}),s.querySelector(`#st-da-next`)?.addEventListener(`click`,()=>{c.dailyOffset>0&&--c.dailyOffset,q(e,a,o,s,c)}),s.querySelector(`#st-da-today`)?.addEventListener(`click`,()=>{c.dailyOffset=0,q(e,a,o,s,c)}),s.querySelectorAll(`[data-st-da-toggle]`).forEach(e=>e.addEventListener(`click`,async()=>{let n=e.dataset.stDaToggle,r=e.dataset.date,a=e.dataset.done!==`1`;try{await t(n,r,a),c.dailyLogs=await _(),c.dailyLogMap=i(c.dailyLogs),$()}catch(e){O(`Errore: `+e.message)}})),s.querySelectorAll(`[data-st-da-edit]`).forEach(e=>e.addEventListener(`click`,()=>{c.editingDailyId=c.editingDailyId===e.dataset.stDaEdit?null:e.dataset.stDaEdit,$(),s.querySelector(`#st-da-edit-form input[name="title"]`)?.focus()})),s.querySelector(`#st-da-edit-cancel`)?.addEventListener(`click`,()=>{c.editingDailyId=null,$()}),s.querySelector(`#st-da-edit-form`)?.addEventListener(`submit`,async e=>{e.preventDefault();let t=e.target,n=t.elements.title.value.trim();if(!n)return;let i=[...t.querySelectorAll(`input[name="st_edit_days"]:checked`)].map(e=>Number(e.value));try{await l(t.dataset.id,{title:n,color:t.elements.color.value||`#7fd6a0`,days_of_week:i.length?i:[...r]}),c.editingDailyId=null,c.dailyActivities=await m(),$()}catch(e){O(`Errore: `+e.message)}})}export{K as renderStatistics};