import{Bn as e,Dn as t,Fn as n,Ln as r,Mn as i,Mt as a,On as o,Pn as s,Q as c,Rn as l,Sn as u,bt as d,ct as f,jn as p,kn as m,kt as h,lt as g,nt as _,rt as v,tt as y,wn as b,xn as x,xt as S,yt as C}from"./index-f9FE3Rh0.js";import{l as w,r as T,s as E}from"./calculations-BiiBCiSM.js";import{n as D}from"./confirm-guJeu356.js";var O=[{id:`day`,label:`Oggi`},{id:`week`,label:`Settimana`},{id:`month`,label:`Mese`},{id:`semester`,label:`Semestre`},{id:`year`,label:`Anno accademico`},{id:`all`,label:`Tutto`}];function k(){let e=new Date;return r(e.getFullYear(),e.getMonth(),e.getDate())}function A(e,t){let n=new Date(e);return n.setDate(n.getDate()+t),r(n.getFullYear(),n.getMonth(),n.getDate())}function j(e){return n(e.ended_at||e.started_at||e.created_at)}function M(e){if(!e)return`0 h`;let t=e/60;return t>=10?`${Math.round(t)} h`:`${t.toFixed(1).replace(/\.0$/,``)} h`}function N(e){let[,t,n]=e.split(`-`).map(Number);return`${n} ${s[t-1].slice(0,3).toLowerCase()}`}function P(e){if(!e.size)return{current:0,best:0};let t=k(),n=A(new Date,-1),r=0,i=e.has(t)?t:e.has(n)?n:null;if(i){let n=i===t?0:-1;for(;e.has(A(new Date,n));)r++,n--}let a=[...e].sort(),o=0,s=0,c=null;for(let e of a)c&&A(new Date(c+`T12:00:00`),1)===e?s++:s=1,s>o&&(o=s),c=e;return{current:r,best:o}}function ee(e,t,n){let r=new Date,i=k(),a=A(r,-((r.getDay()+6)%7)),o=`${r.getFullYear()}-${String(r.getMonth()+1).padStart(2,`0`)}-01`;return e.filter(e=>{if(e.status!==`completed`)return!1;let r=j(e);return t===`day`?r===i:t===`week`?r>=a&&r<=i:t===`month`?r>=o&&r<=i:t===`semester`?!n.semesterSubjectIds.size||!(e.subject_id&&!n.semesterSubjectIds.has(e.subject_id)||n.semester?.starts_on&&r<n.semester.starts_on||n.semester?.ends_on&&r>n.semester.ends_on):t!==`year`||!(n.yearSubjectIds.size&&e.subject_id&&!n.yearSubjectIds.has(e.subject_id)||n.year?.starts_on&&r<n.year.starts_on||n.year?.ends_on&&r>n.year.ends_on)})}function te(e,t,r){let i=new Date,a=k(),o=A(i,-((i.getDay()+6)%7)),s=`${i.getFullYear()}-${String(i.getMonth()+1).padStart(2,`0`)}-01`;return e.filter(e=>{if(e.status!==`completed`)return!1;let i=n(e.completed_at||e.due_date);if(t===`day`)return i===a;if(t===`week`)return i>=o&&i<=a;if(t===`month`)return i>=s&&i<=a;if(t===`semester`&&r.semesterSubjectIds.size){let t=e.program_items?.subject_id;if(t&&!r.semesterSubjectIds.has(t))return!1}if(t===`year`&&r.yearSubjectIds.size){let t=e.program_items?.subject_id;if(t&&!r.yearSubjectIds.has(t))return!1}return!0})}function ne(e,t,n){if(!e.length&&!t.length&&!n.length)return null;let r=[];if(e.length){let t={not_started:0,in_progress:20,studied:55,to_consolidate:70,mastered:100},n=e.reduce((e,n)=>e+(t[n.status]??0),0)/e.length;r.push(n)}let i=t.filter(e=>e.comprehension_rating!=null);if(i.length){let e=i.reduce((e,t)=>e+t.comprehension_rating,0)/i.length*20;r.push(e)}let a=n.filter(e=>e.rating!=null);if(a.length){let e=a.reduce((e,t)=>e+t.rating,0)/a.length*20;r.push(e)}if(t.length){let e=t.filter(e=>(e.activity_types||[]).some(e=>[`Esercizi`,`Dimostrazioni`,`Riproduzione`].includes(e))).length,n=Math.min(100,Math.round(e/t.length*100));r.push(n)}return r.length?Math.round(r.reduce((e,t)=>e+t,0)/r.length):null}var F=[`dom`,`lun`,`mar`,`mer`,`gio`,`ven`,`sab`];function I(e){let t=(new Date(e+`T12:00:00`).getDay()+6)%7;return i(e,-t)}function L(e,t,n){let a=k(),o=e===`day`?n:t,c=new Map;for(let e of o){let t=j(e);c.set(t,(c.get(t)||0)+(e.duration_minutes||0))}let l=[...c.keys()].sort()[0]||a,u=(e,t)=>({label:`${F[new Date(e+`T12:00:00`).getDay()]} ${N(e)}`,shortLabel:t,minutes:c.get(e)||0,isCurrent:e===a,isFuture:e>a});if(e===`day`||e===`week`){let t=e===`day`?i(a,-6):I(a);return{title:e===`day`?`Ultimi 7 giorni`:`Questa settimana`,unit:`giorno`,bars:V(t,i(t,6)).map(e=>u(e,F[new Date(e+`T12:00:00`).getDay()]))}}if(e===`month`){let[e,t]=a.split(`-`).map(Number);return{title:`${s[t-1]} ${e}`,unit:`giorno`,bars:V(r(e,t-1,1),r(e,t-1,new Date(e,t,0).getDate())).map(e=>u(e,String(Number(e.slice(8,10)))))}}if(e===`all`){let e=new Date,[t,n]=l.split(`-`).map(Number),i=Math.max(6,(e.getFullYear()-t)*12+e.getMonth()-(n-1)+1);return{title:`Mese per mese`,unit:`mese`,bars:Array.from({length:i},(t,n)=>{let a=new Date(e.getFullYear(),e.getMonth()-(i-1-n),1),o=r(a.getFullYear(),a.getMonth(),1).slice(0,7),l=0;for(let[e,t]of c)e.startsWith(o)&&(l+=t);return{label:`${s[a.getMonth()]} ${a.getFullYear()}`,shortLabel:s[a.getMonth()].slice(0,3).toLowerCase(),minutes:l,isCurrent:n===i-1}})}}let d=i(I(a),-49),f=I(l),p=[];for(let e=f<d?f:d;e<=a;e=i(e,7)){let t=i(e,6),n=0;for(let[r,i]of c)r>=e&&r<=t&&(n+=i);p.push({label:`${N(e)} – ${N(t)}`,shortLabel:N(e),minutes:n,isCurrent:t>=a})}return{title:`Settimana per settimana`,unit:`settimana`,bars:p}}function R({bars:e,unit:t},n){let r=t===`giorno`&&n||0,i=Math.max(r,...e.map(e=>e.minutes),60),a=[30,60,120,180,300,600,1200,1800,3e3,6e3].find(e=>i/e<=4)||Math.ceil(i/240)*60,o=Math.ceil(i/a)*a,s=Array.from({length:o/a+1},(e,t)=>t*a),c=Math.ceil(e.length/(t===`giorno`?16:10)),u=e.length<=8;return`
    <div class="st-chart" style="--n:${e.length}">
      <div class="st-plot">
        ${s.map(e=>`<span class="st-grid" style="bottom:${e/o*100}%"><i>${M(e)}</i></span>`).join(``)}
        ${r?`<span class="st-goal" style="bottom:${r/o*100}%"></span>`:``}
        <div class="st-bars">
          ${e.map((t,n)=>{let r=n<2?` tip-left`:n>=e.length-2?` tip-right`:``,i=`${t.label}: ${M(t.minutes)}`;return`
                <div class="st-bar${t.isCurrent?` is-current`:``}${t.isFuture?` is-future`:``}${r}"
                  ${t.isFuture?``:`tabindex="0" role="img" aria-label="${l(i)}" data-tip="${l(i)}"`}>
                  ${u&&t.minutes?`<span class="st-bar-val">${M(t.minutes)}</span>`:``}
                  <i style="height:${t.minutes/o*100}%"></i>
                </div>
              `}).join(``)}
        </div>
      </div>
      <div class="st-axis" aria-hidden="true">
        ${e.map((e,t)=>`<span class="${e.isCurrent?`is-current`:``}">${t%c===0?l(e.shortLabel):``}</span>`).join(``)}
      </div>
    </div>
  `}function z({bars:e,unit:t}){let n=t===`giorno`?0:Math.max(0,e.findIndex(e=>e.minutes>0)),r=e.slice(n).filter(e=>!e.isFuture),i=r.reduce((e,t)=>e+t.minutes,0);if(!i)return`Nessuna sessione registrata in questo intervallo.`;let a=r.reduce((e,t)=>t.minutes>e.minutes?t:e);return`Media ${M(i/r.length)} per ${t} · Migliore: ${a.label} (${M(a.minutes)})`}function B(e,t,n){let a=k(),o,s,c;if(e===`day`)o=s=i(a,-1),c=`ieri`;else if(e===`week`)o=i(I(a),-7),s=i(a,-7),c=`alla settimana scorsa`;else if(e===`month`){let[e,t,n]=a.split(`-`).map(Number),i=new Date(e,t-2,1),l=new Date(e,t-1,0).getDate();o=r(i.getFullYear(),i.getMonth(),1),s=r(i.getFullYear(),i.getMonth(),Math.min(n,l)),c=`al mese scorso`}else return null;let l=n.filter(e=>j(e)>=o&&j(e)<=s).reduce((e,t)=>e+(t.duration_minutes||0),0),u=t-l,d=o===s?N(o):`${N(o)} – ${N(s)}`;return{up:u>0,text:u?`${u>0?`▲`:`▼`} ${M(Math.abs(u))} in ${u>0?`più`:`meno`} rispetto ${e===`day`?`a `:``}${c}`:`Come ${e===`day`?`ieri`:e===`week`?`la settimana scorsa`:`il mese scorso`}`,title:`Confronto con ${d}: ${M(l)}`}}function V(e,t){if(!e||!t||e>t)return[];let n=[],r=e,a=400;for(;r<=t&&a-->0;)n.push(r),r=i(r,1);return n}function H(e,t,n){let r=0,a=!1;for(let s=0;s<365;s++){let c=i(n,-s),l=o(e,c);if(m(t,e.id,c))r++,a=!0;else if(l){if(s===0&&!a)continue;break}}return r}function U(e){let t=k(),n=e.dailyOffset||0;if(e.period===`day`)return[i(t,-n)];if(e.period===`week`){let e=i(t,-n*7);return V(i(e,-6),e)}if(e.period===`month`){let e=new Date,i=new Date(e.getFullYear(),e.getMonth()-n,1),a=i.getFullYear(),o=i.getMonth(),s=r(a,o,1),c=r(a,o+1,0);return V(s,n===0&&t<c?t:c)}let a=i(t,-n*14);return V(i(a,-13),a)}function W(e,t,r){let a=k();if(e.period===`day`||e.period===`week`||e.period===`month`)return r;if(e.period===`semester`)return V(t.semester?.starts_on||i(a,-89),t.semester?.ends_on&&t.semester.ends_on<a?t.semester.ends_on:a);if(e.period===`year`)return V(t.year?.starts_on||i(a,-179),t.year?.ends_on&&t.year.ends_on<a?t.year.ends_on:a);let o=[...e.dailyLogs.map(e=>String(e.log_date).slice(0,10)),...e.dailyActivities.map(e=>n(e.created_at))].filter(Boolean),s=o.length?o.sort()[0]:i(a,-29),c=i(a,-364);return V(s<c?c:s,a)}function G(e,n){if(!e.dailyActivities.filter(e=>e.is_active!==!1).length&&!e.dailyActivities.length)return`
      <section class="card st-da-card">
        <div class="home-ov-head">
          <h2>Attività giornaliere</h2>
          <a href="#attivita-giornaliere" class="home-ov-link">Configura attività ›</a>
        </div>
        <p class="muted st-empty">Nessuna attività giornaliera configurata. Aggiungine una nella sezione <a href="#attivita-giornaliere">Attività giornaliere</a> per tracciarne lo svolgimento giorno per giorno.</p>
      </section>
    `;let r=k(),i=U(e),a=W(e,n,i),s=e.dailyActivities.filter(t=>t.is_active!==!1||i.some(n=>m(e.dailyLogMap,t.id,n))),c=0,d=0,f=new Map;for(let t of s){let n=0,i=0;for(let r of a)o(t,r)&&n++,m(e.dailyLogMap,t.id,r)&&i++;c+=n,d+=i;let s=n>0?Math.min(100,Math.round(i/n*100)):i>0?100:0,l=H(t,e.dailyLogMap,r);f.set(t.id,{sched:n,done:i,pct:s,streak:l})}let h=c>0?Math.round(d/c*100):0,g=i.length===1?N(i[0]):`${N(i[0])} – ${N(i[i.length-1])}`,_=e.editingDailyId?e.dailyActivities.find(t=>t.id===e.editingDailyId):null;return`
    <section class="card st-da-card">
      <div class="st-da-head">
        <div>
          <h2>Attività giornaliere</h2>
          <p class="muted st-da-sub">
            ${d}/${c} svolte nel periodo (${h}%) · Clicca sulle celle per spuntare giorno per giorno
          </p>
        </div>
        <div class="st-da-nav">
          <button type="button" class="ghost day-mini-btn" id="st-da-prev" title="Periodo precedente">‹</button>
          <span class="muted st-da-range">${l(g)}</span>
          <button type="button" class="ghost day-mini-btn" id="st-da-next" ${e.dailyOffset<=0?`disabled`:``} title="Periodo successivo">›</button>
          ${e.dailyOffset>0?`<button type="button" class="ghost day-mini-btn" id="st-da-today">Oggi</button>`:``}
          <a href="#attivita-giornaliere" class="home-ov-link">Gestisci ›</a>
        </div>
      </div>

      ${_?`<form id="st-da-edit-form" class="da-manage-card da-edit-form stack" data-id="${_.id}">
              <div class="row">
                <input type="color" name="color" value="${l(_.color||`#7fd6a0`)}" class="da-color-inp" aria-label="Colore" />
                <input type="text" name="title" value="${l(_.title)}" required aria-label="Nome attività" />
              </div>
              <div class="da-days-row">
                <span class="muted da-days-lbl">Giorni:</span>
                <div class="da-days-picker">
                  ${u.map((e,t)=>`
                      <label class="da-day-pill">
                        <input type="checkbox" name="st_edit_days" value="${t}" ${p(_.days_of_week).includes(t)?`checked`:``} />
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
              ${i.map(e=>{let t=F[new Date(e+`T12:00:00`).getDay()],n=Number(e.slice(8,10));return`<th class="${e===r?`is-today`:``}" title="${l(N(e))}">
                    <span>${t}</span>
                    <strong>${n}</strong>
                  </th>`}).join(``)}
              <th class="st-da-num">Svolte</th>
              <th class="st-da-num">%</th>
              <th class="st-da-num">Serie</th>
            </tr>
          </thead>
          <tbody>
            ${s.map(n=>{let a=f.get(n.id);return`
                  <tr>
                    <th class="st-da-sticky">
                      <div class="st-da-act-cell">
                        <span class="dot" style="background:${l(n.color||`#7fd6a0`)}"></span>
                        <span class="st-da-act-name" title="${l(n.title)} (${l(t(n.days_of_week))})">${l(n.title)}</span>
                        <button type="button" class="ghost st-da-edit-btn" data-st-da-edit="${n.id}" title="Modifica attività" aria-label="Modifica ${l(n.title)}">✎</button>
                      </div>
                    </th>
                    ${i.map(t=>{let i=m(e.dailyLogMap,n.id,t),a=o(n,t);return`
                          <td class="${t===r?`is-today`:``}">
                            <button
                              type="button"
                              class="st-da-cell${i?` done`:``}${a?``:` unsched`}"
                              style="--c:${l(n.color||`#7fd6a0`)}"
                              data-st-da-toggle="${n.id}"
                              data-date="${t}"
                              data-done="${i?`1`:`0`}"
                              title="${l(n.title)} · ${N(t)} · ${i?`Completata`:a?`Da completare`:`Non prevista`}"
                              aria-pressed="${i}"
                            >${i?`✓`:a?``:`·`}</button>
                          </td>
                        `}).join(``)}
                    <td class="st-da-num">${a.done}/${a.sched}</td>
                    <td class="st-da-num"><span class="st-da-pct" style="color:${E(a.pct)}">${a.pct}%</span></td>
                    <td class="st-da-num">${a.streak} g</td>
                  </tr>
                `}).join(``)}
          </tbody>
          <tfoot>
            <tr>
              <th class="st-da-sticky">Totale giorno</th>
              ${i.map(t=>{let n=s.filter(e=>o(e,t)).length,i=s.filter(n=>m(e.dailyLogMap,n.id,t)).length;return`<td class="st-da-foot-cell${t===r?` is-today`:``}">${i}/${n}</td>`}).join(``)}
              <td class="st-da-num">${d}/${c}</td>
              <td class="st-da-num">${h}%</td>
              <td class="st-da-num">—</td>
            </tr>
          </tfoot>
        </table>
      </div>
    </section>
  `}async function K(t){t.innerHTML=`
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
  `;let n=t.querySelector(`#st-status`),r=t.querySelector(`#st-context`),i=t.querySelector(`#st-periods-slot`),a=t.querySelector(`#st-body`);try{let{data:{session:t}}=await e.auth.getSession(),o=t?.user?.id,[s,l,u,p,m,h,x,w]=await Promise.all([y(),v(),_(),S().catch(()=>[]),C().catch(()=>[]),f().catch(()=>[]),g().catch(()=>[]),o?c(o).catch(()=>null):Promise.resolve(null)]),T=s.find(e=>e.is_current)||s[0]||null,E=T?await d(T.id):[],D=E[0]||null,O=new Set(l.filter(e=>e.semester_id===D?.id).map(e=>e.id)),k=new Set(E.map(e=>e.id));q(n,r,i,a,{period:`week`,years:s,currentYear:T,semesters:E,currentSemester:D,semesterSubjectIds:O,yearSubjectIds:new Set(l.filter(e=>k.has(e.semester_id)).map(e=>e.id)),subjects:l,items:u,sessions:p,reviews:m,dailyActivities:h,dailyLogs:x,dailyLogMap:b(x),dailyOffset:0,editingDailyId:null,dailyGoalMinutes:w?.daily_goal_minutes??180})}catch(e){n.textContent=`Errore: `+e.message}}function q(e,t,n,r,i){let o={year:i.currentYear,semester:i.currentSemester,semesterSubjectIds:i.semesterSubjectIds,yearSubjectIds:i.yearSubjectIds},s=ee(i.sessions,i.period,o),c=te(i.reviews,i.period,o),u=i.sessions.filter(e=>e.status===`completed`),d=s.reduce((e,t)=>e+(t.duration_minutes||0),0),p=k(),m=i.reviews.filter(e=>e.status===`pending`&&e.due_date===p).length,_=new Set(s.map(j)),v=P(new Set(u.map(j))),y=i.period===`semester`&&i.semesterSubjectIds.size?i.subjects.filter(e=>i.semesterSubjectIds.has(e.id)):i.period===`year`&&i.yearSubjectIds.size?i.subjects.filter(e=>i.yearSubjectIds.has(e.id)):i.subjects,S=s.filter(e=>e.comprehension_rating!=null),C=S.length?(S.reduce((e,t)=>e+t.comprehension_rating,0)/S.length).toFixed(1):`—`;e.textContent=`${O.find(e=>e.id===i.period)?.label||``} · ${s.length} sessioni · ${M(d)}`;let E=[];i.currentYear?.label&&E.push(`Anno ${i.currentYear.label}`),i.currentSemester?.name&&E.push(i.currentSemester.name),t.textContent=E.length?`• ${E.join(` · `)}`:``,n.innerHTML=`
    <div class="bento-nav-pill st-periods" role="group" aria-label="Periodo">
      ${O.map(e=>`<button type="button" class="bento-nav-item st-period-btn${e.id===i.period?` active`:``}" data-period="${e.id}">${e.label}</button>`).join(``)}
    </div>
  `,n.querySelectorAll(`[data-period]`).forEach(a=>a.addEventListener(`click`,()=>{i.period=a.dataset.period,i.dailyOffset=0,q(e,t,n,r,i)}));let A=new Map,N=0;for(let e of s)e.subject_id?A.set(e.subject_id,(A.get(e.subject_id)||0)+(e.duration_minutes||0)):N+=e.duration_minutes||0;let F=[...y].sort((e,t)=>(A.get(t.id)||0)-(A.get(e.id)||0)),I=new Map;for(let e of s)for(let t of e.activity_types||[]){let n=I.get(t)||{mins:0,count:0};I.set(t,{mins:n.mins+(e.duration_minutes||0),count:n.count+1})}let V=[...I.entries()].sort((e,t)=>t[1].mins-e[1].mins),H=Math.max(...V.map(([,e])=>e.mins),1),U=L(i.period,s,u),W=B(i.period,d,u),K=new Set(u.flatMap(e=>(e.session_items||[]).map(e=>e.program_item_id))),J=new Map(i.subjects.map(e=>[e.id,e])),Y=i.items.filter(e=>(e.status===`not_started`||e.status===`in_progress`)&&!K.has(e.id)&&(!y.length||y.some(t=>t.id===e.subject_id))).sort((e,t)=>(t.status===`in_progress`)-(e.status===`in_progress`)),X=new Map;for(let e of u)for(let t of e.session_items||[]){let n=t.rating??e.comprehension_rating;if(n!=null&&n<=2&&t.program_items?.title){let r=e.subject_id||``;X.set(t.program_item_id,{title:t.program_items.title,subject:e.subjects?.name||J.get(r)?.name||``,subjectId:r,color:e.subjects?.color||J.get(r)?.color||`#ff6b5e`,reason:`Comprensione ${n}/5`})}}for(let e of i.reviews)if(e.status===`completed`&&e.rating!=null&&e.rating<=2&&e.program_items?.title){let t=e.program_items?.subject_id||``;X.set(e.program_item_id,{title:e.program_items.title,subject:e.program_items.subjects?.name||J.get(t)?.name||``,subjectId:t,color:e.program_items.subjects?.color||J.get(t)?.color||`#ff6b5e`,reason:`Ripasso ${e.rating}/5`})}let Z=[...X.values()],re=C===`—`?0:Math.round(Number(C)/5*100),Q=i.period===`day`&&i.dailyGoalMinutes>0?Math.min(100,Math.round(d/i.dailyGoalMinutes*100)):null;r.innerHTML=`
    <div class="st-kpis">
      <div class="card st-kpi">
        <div class="st-kpi-head">
          <span class="muted">Ore di studio</span>
          <span class="badge">${s.length} sessioni</span>
        </div>
        <strong>${M(d)}</strong>
        ${Q==null?``:`<div class="bento-progress-track"><div class="bento-progress-fill" style="width:${Q}%"></div></div>
               <small class="muted">${Q}% dell'obiettivo (${M(i.dailyGoalMinutes)})</small>`}
        ${W?`<small class="${W.up?`st-up`:`muted`}" title="${l(W.title)}">${l(W.text)}</small>`:`<small class="muted">${s.length?`In media ${M(d/s.length)} a sessione`:`Nessuna sessione nel periodo`}</small>`}
      </div>

      <div class="card st-kpi">
        <div class="st-kpi-head">
          <span class="muted">Giorni di studio</span>
          <span class="badge">Serie ${v.current} g</span>
        </div>
        <strong>${_.size}</strong>
        <small class="muted">Serie più lunga: ${v.best} ${v.best===1?`giorno`:`giorni`}</small>
      </div>

      <div class="card st-kpi">
        <div class="st-kpi-head">
          <span class="muted">Ripassi</span>
          <a href="#ripassi" class="home-ov-link">Apri ›</a>
        </div>
        <strong>${c.length} svolti</strong>
        <small class="muted">${m} da fare oggi</small>
      </div>

      <div class="card st-kpi">
        <div class="st-kpi-head">
          <span class="muted">Comprensione media</span>
          <span class="badge">${S.length} valutazioni</span>
        </div>
        <strong>${C===`—`?`—`:`${C}/5`}</strong>
        <div class="bento-progress-track"><div class="bento-progress-fill" style="width:${re}%"></div></div>
      </div>
    </div>

    <div class="st-charts-row">
      <section class="card st-panel">
        <div class="home-ov-head">
          <h2>Ore di studio · ${l(U.title)}</h2>
          ${U.unit===`giorno`&&i.dailyGoalMinutes?`<span class="st-goal-key muted">Obiettivo ${M(i.dailyGoalMinutes)} al giorno</span>`:``}
        </div>
        <p class="muted st-panel-desc">${l(z(U))}</p>
        ${R(U,i.dailyGoalMinutes)}
      </section>

      <section class="card st-panel">
        <div class="home-ov-head">
          <h2>Tipologia di attività</h2>
          <a href="#sessioni" class="home-ov-link">Sessioni ›</a>
        </div>
        ${V.length?`<div class="st-bars-list">
                ${V.map(([e,t])=>{let n=Math.round(t.mins/H*100);return`
                      <div class="st-hrow st-hrow-tile">
                        <span class="st-hlabel" title="${l(e)}">${l(e)}</span>
                        <span class="badge">${t.count}</span>
                        <div class="pb"><i style="width:${n}%;background:var(--home-accent)"></i></div>
                        <span class="st-hval">${M(t.mins)}</span>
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
      ${y.length?`<div class="st-prep-grid">
              ${F.map(e=>{let t=i.items.filter(t=>t.subject_id===e.id),n=w(T(t)),r=ne(t,u.filter(t=>t.subject_id===e.id),i.reviews.filter(t=>t.status===`completed`&&t.program_items?.subject_id===e.id)),a=A.get(e.id)||0,o=d?Math.round(a/d*100):0;return`
                    <div class="st-prep-card" style="--c:${l(e.color)}">
                      <div class="st-prep-head">
                        <a href="#programma/${e.id}" class="st-prep-link" title="${l(e.name)}">${l(e.name)}</a>
                        <span class="st-prep-hours"><strong>${M(a)}</strong>${a?` <small class="muted">${o}% del tempo</small>`:``}</span>
                      </div>
                      <div class="st-prep-bars">
                        ${[[`Programma`,n],[`Preparazione`,r]].map(([e,t])=>`
                          <div class="st-hrow">
                            <span class="muted st-sub-lbl">${e}</span>
                            <div class="pb"><i style="width:${t??0}%"></i></div>
                            <span class="st-hval">${t==null?`—`:t+`%`}</span>
                          </div>`).join(``)}
                      </div>
                    </div>
                  `}).join(``)}
            </div>`:`<p class="muted st-empty">Nessuna materia configurata.</p>`}
      ${N?`<p class="muted st-empty">Sessioni libere, senza materia: ${M(N)}</p>`:``}
    </section>

    ${G(i,o)}

    <div class="${Z.length?`st-two-col`:``}">
      <section class="card st-panel">
        <div class="home-ov-head">
          <h2>Argomenti trascurati</h2>
          <span class="badge">${Y.length>8?`8 di ${Y.length}`:Y.length}</span>
        </div>
        <p class="muted st-panel-desc">Non iniziati o in corso, senza nessuna sessione di studio collegata.${Z.length?``:` Nessun argomento difficile segnalato (valutazioni fino a 2 su 5).`}</p>
        ${Y.length?`<div class="st-focus-grid">
                ${Y.slice(0,8).map(e=>{let t=J.get(e.subject_id),n=e.status===`in_progress`?`In corso`:`Non iniziato`;return`
                      <a href="#programma/${e.subject_id}" class="home-ov-item st-focus-item">
                        <span class="dot" style="background:${l(t?.color||`var(--home-accent)`)}"></span>
                        <div class="home-ov-main">
                          <strong>${l(e.title)}</strong>
                          ${t?`<small class="muted">${l(t.name)}</small>`:``}
                        </div>
                        <span class="badge home-ov-badge">${n}</span>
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
                        <span class="dot" style="background:${l(e.color)}"></span>
                        <div class="home-ov-main">
                          <strong>${l(e.title)}</strong>
                          ${e.subject?`<small class="muted">${l(e.subject)}</small>`:``}
                        </div>
                        <span class="badge home-ov-badge st-warn-badge">${l(e.reason)}</span>
                      </a>
                    `).join(``)}
              </div>
      </section>`:``}
    </div>
  `;let $=()=>{let a=r.querySelector(`#st-da-scroll`)?.scrollLeft||0;q(e,t,n,r,i);let o=r.querySelector(`#st-da-scroll`);o&&(o.scrollLeft=a)};r.querySelector(`#st-da-prev`)?.addEventListener(`click`,()=>{i.dailyOffset+=1,q(e,t,n,r,i)}),r.querySelector(`#st-da-next`)?.addEventListener(`click`,()=>{i.dailyOffset>0&&--i.dailyOffset,q(e,t,n,r,i)}),r.querySelector(`#st-da-today`)?.addEventListener(`click`,()=>{i.dailyOffset=0,q(e,t,n,r,i)}),r.querySelectorAll(`[data-st-da-toggle]`).forEach(e=>e.addEventListener(`click`,async()=>{let t=e.dataset.stDaToggle,n=e.dataset.date,r=e.dataset.done!==`1`;try{await h(t,n,r),i.dailyLogs=await g(),i.dailyLogMap=b(i.dailyLogs),$()}catch(e){D(`Errore: `+e.message)}})),r.querySelectorAll(`[data-st-da-edit]`).forEach(e=>e.addEventListener(`click`,()=>{i.editingDailyId=i.editingDailyId===e.dataset.stDaEdit?null:e.dataset.stDaEdit,$(),r.querySelector(`#st-da-edit-form input[name="title"]`)?.focus()})),r.querySelector(`#st-da-edit-cancel`)?.addEventListener(`click`,()=>{i.editingDailyId=null,$()}),r.querySelector(`#st-da-edit-form`)?.addEventListener(`submit`,async e=>{e.preventDefault();let t=e.target,n=t.elements.title.value.trim();if(!n)return;let r=[...t.querySelectorAll(`input[name="st_edit_days"]:checked`)].map(e=>Number(e.value));try{await a(t.dataset.id,{title:n,color:t.elements.color.value||`#7fd6a0`,days_of_week:r.length?r:[...x]}),i.editingDailyId=null,i.dailyActivities=await f(),$()}catch(e){D(`Errore: `+e.message)}})}export{K as renderStatistics};