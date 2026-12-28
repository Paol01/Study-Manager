import{An as e,At as t,Bn as n,Fn as r,Gn as i,Hn as a,In as o,Jn as s,Kn as c,Ln as l,Mn as u,Nt as d,Q as f,St as p,Un as m,bt as h,ct as g,kn as _,lt as v,nt as y,rt as b,tt as x,yt as S,zn as C}from"./index-DHnH3nA8.js";import{l as w,r as T,s as E}from"./calculations-BiiBCiSM.js";import{n as D}from"./scene-CnOH7x2a.js";import{n as O}from"./confirm-poZdUdRg.js";var k=[{id:`day`,label:`Oggi`},{id:`week`,label:`Settimana`},{id:`month`,label:`Mese`},{id:`semester`,label:`Semestre`},{id:`year`,label:`Anno accademico`},{id:`all`,label:`Tutto`}];function A(){let e=new Date;return i(e.getFullYear(),e.getMonth(),e.getDate())}function j(e,t){let n=new Date(e);return n.setDate(n.getDate()+t),i(n.getFullYear(),n.getMonth(),n.getDate())}function M(e){return m(e.ended_at||e.started_at||e.created_at)}function N(e){if(!e)return`0 h`;let t=e/60;return t>=10?`${Math.round(t)} h`:`${t.toFixed(1).replace(/\.0$/,``)} h`}function P(e){let[,t,n]=e.split(`-`).map(Number);return`${n} ${a[t-1].slice(0,3).toLowerCase()}`}function ee(e){if(!e.size)return{current:0,best:0};let t=A(),n=j(new Date,-1),r=0,i=e.has(t)?t:e.has(n)?n:null;if(i){let n=i===t?0:-1;for(;e.has(j(new Date,n));)r++,n--}let a=[...e].sort(),o=0,s=0,c=null;for(let e of a)c&&j(new Date(c+`T12:00:00`),1)===e?s++:s=1,s>o&&(o=s),c=e;return{current:r,best:o}}function te(e,t,n){let r=new Date,i=A(),a=j(r,-((r.getDay()+6)%7)),o=`${r.getFullYear()}-${String(r.getMonth()+1).padStart(2,`0`)}-01`;return e.filter(e=>{if(e.status!==`completed`)return!1;let r=M(e);return t===`day`?r===i:t===`week`?r>=a&&r<=i:t===`month`?r>=o&&r<=i:t===`semester`?!n.semesterSubjectIds.size||!(e.subject_id&&!n.semesterSubjectIds.has(e.subject_id)||n.semester?.starts_on&&r<n.semester.starts_on||n.semester?.ends_on&&r>n.semester.ends_on):t!==`year`||!(n.yearSubjectIds.size&&e.subject_id&&!n.yearSubjectIds.has(e.subject_id)||n.year?.starts_on&&r<n.year.starts_on||n.year?.ends_on&&r>n.year.ends_on)})}function ne(e,t,n){let r=new Date,i=A(),a=j(r,-((r.getDay()+6)%7)),o=`${r.getFullYear()}-${String(r.getMonth()+1).padStart(2,`0`)}-01`;return e.filter(e=>{if(e.status!==`completed`)return!1;let r=m(e.completed_at||e.due_date);if(t===`day`)return r===i;if(t===`week`)return r>=a&&r<=i;if(t===`month`)return r>=o&&r<=i;if(t===`semester`&&n.semesterSubjectIds.size){let t=e.program_items?.subject_id;if(t&&!n.semesterSubjectIds.has(t))return!1}if(t===`year`&&n.yearSubjectIds.size){let t=e.program_items?.subject_id;if(t&&!n.yearSubjectIds.has(t))return!1}return!0})}function F(e,t,n){if(!e.length&&!t.length&&!n.length)return null;let r=[];if(e.length){let t={not_started:0,in_progress:20,studied:55,to_consolidate:70,mastered:100},n=e.reduce((e,n)=>e+(t[n.status]??0),0)/e.length;r.push(n)}let i=t.filter(e=>e.comprehension_rating!=null);if(i.length){let e=i.reduce((e,t)=>e+t.comprehension_rating,0)/i.length*20;r.push(e)}let a=n.filter(e=>e.rating!=null);if(a.length){let e=a.reduce((e,t)=>e+t.rating,0)/a.length*20;r.push(e)}if(t.length){let e=t.filter(e=>(e.activity_types||[]).some(e=>[`Esercizi`,`Dimostrazioni`,`Riproduzione`].includes(e))).length,n=Math.min(100,Math.round(e/t.length*100));r.push(n)}return r.length?Math.round(r.reduce((e,t)=>e+t,0)/r.length):null}var I=[`dom`,`lun`,`mar`,`mer`,`gio`,`ven`,`sab`];function L(e){let t=(new Date(e+`T12:00:00`).getDay()+6)%7;return n(e,-t)}function R(e,t,r){let o=A(),s=e===`day`?r:t,c=new Map;for(let e of s){let t=M(e);c.set(t,(c.get(t)||0)+(e.duration_minutes||0))}let l=[...c.keys()].sort()[0]||o,u=(e,t)=>({label:`${I[new Date(e+`T12:00:00`).getDay()]} ${P(e)}`,shortLabel:t,minutes:c.get(e)||0,isCurrent:e===o,isFuture:e>o});if(e===`day`||e===`week`){let t=e===`day`?n(o,-6):L(o);return{title:e===`day`?`Ultimi 7 giorni`:`Questa settimana`,unit:`giorno`,bars:H(t,n(t,6)).map(e=>u(e,I[new Date(e+`T12:00:00`).getDay()]))}}if(e===`month`){let[e,t]=o.split(`-`).map(Number);return{title:`${a[t-1]} ${e}`,unit:`giorno`,bars:H(i(e,t-1,1),i(e,t-1,new Date(e,t,0).getDate())).map(e=>u(e,String(Number(e.slice(8,10)))))}}if(e===`all`){let e=new Date,[t,n]=l.split(`-`).map(Number),r=Math.max(6,(e.getFullYear()-t)*12+e.getMonth()-(n-1)+1);return{title:`Mese per mese`,unit:`mese`,bars:Array.from({length:r},(t,n)=>{let o=new Date(e.getFullYear(),e.getMonth()-(r-1-n),1),s=i(o.getFullYear(),o.getMonth(),1).slice(0,7),l=0;for(let[e,t]of c)e.startsWith(s)&&(l+=t);return{label:`${a[o.getMonth()]} ${o.getFullYear()}`,shortLabel:a[o.getMonth()].slice(0,3).toLowerCase(),minutes:l,isCurrent:n===r-1}})}}let d=n(L(o),-49),f=L(l),p=[];for(let e=f<d?f:d;e<=o;e=n(e,7)){let t=n(e,6),r=0;for(let[n,i]of c)n>=e&&n<=t&&(r+=i);p.push({label:`${P(e)} – ${P(t)}`,shortLabel:P(e),minutes:r,isCurrent:t>=o})}return{title:`Settimana per settimana`,unit:`settimana`,bars:p}}function z({bars:e,unit:t},n){let r=t===`giorno`&&n||0,i=Math.max(r,...e.map(e=>e.minutes),60),a=[30,60,120,180,300,600,1200,1800,3e3,6e3].find(e=>i/e<=4)||Math.ceil(i/240)*60,o=Math.ceil(i/a)*a,s=Array.from({length:o/a+1},(e,t)=>t*a),l=Math.ceil(e.length/(t===`giorno`?16:10)),u=e.length<=8;return`
    <div class="st-chart" style="--n:${e.length}">
      <div class="st-plot">
        ${s.map(e=>`<span class="st-grid" style="bottom:${e/o*100}%"><i>${N(e)}</i></span>`).join(``)}
        ${r?`<span class="st-goal" style="bottom:${r/o*100}%"></span>`:``}
        <div class="st-bars">
          ${e.map((t,n)=>{let r=n<2?` tip-left`:n>=e.length-2?` tip-right`:``,i=`${t.label}: ${N(t.minutes)}`;return`
                <div class="st-bar${t.isCurrent?` is-current`:``}${t.isFuture?` is-future`:``}${r}"
                  ${t.isFuture?``:`tabindex="0" role="img" aria-label="${c(i)}" data-tip="${c(i)}"`}>
                  ${u&&t.minutes?`<span class="st-bar-val">${N(t.minutes)}</span>`:``}
                  <i style="height:${t.minutes/o*100}%"></i>
                </div>
              `}).join(``)}
        </div>
      </div>
      <div class="st-axis" aria-hidden="true">
        ${e.map((e,t)=>`<span class="${e.isCurrent?`is-current`:``}">${t%l===0?c(e.shortLabel):``}</span>`).join(``)}
      </div>
    </div>
  `}function B({bars:e,unit:t}){let n=t===`giorno`?0:Math.max(0,e.findIndex(e=>e.minutes>0)),r=e.slice(n).filter(e=>!e.isFuture),i=r.reduce((e,t)=>e+t.minutes,0);if(!i)return`Nessuna sessione registrata in questo intervallo.`;let a=r.reduce((e,t)=>t.minutes>e.minutes?t:e);return`Media ${N(i/r.length)} per ${t} · Migliore: ${a.label} (${N(a.minutes)})`}function V(e,t,r){let a=A(),o,s,c;if(e===`day`)o=s=n(a,-1),c=`ieri`;else if(e===`week`)o=n(L(a),-7),s=n(a,-7),c=`alla settimana scorsa`;else if(e===`month`){let[e,t,n]=a.split(`-`).map(Number),r=new Date(e,t-2,1),l=new Date(e,t-1,0).getDate();o=i(r.getFullYear(),r.getMonth(),1),s=i(r.getFullYear(),r.getMonth(),Math.min(n,l)),c=`al mese scorso`}else return null;let l=r.filter(e=>M(e)>=o&&M(e)<=s).reduce((e,t)=>e+(t.duration_minutes||0),0),u=t-l,d=o===s?P(o):`${P(o)} – ${P(s)}`;return{up:u>0,text:u?`${u>0?`▲`:`▼`} ${N(Math.abs(u))} in ${u>0?`più`:`meno`} rispetto ${e===`day`?`a `:``}${c}`:`Come ${e===`day`?`ieri`:e===`week`?`la settimana scorsa`:`il mese scorso`}`,title:`Confronto con ${d}: ${N(l)}`}}function H(e,t){if(!e||!t||e>t)return[];let r=[],i=e,a=400;for(;i<=t&&a-->0;)r.push(i),i=n(i,1);return r}function U(e,t,r){let i=0,a=!1;for(let s=0;s<365;s++){let c=n(r,-s),u=o(e,c);if(l(t,e.id,c))i++,a=!0;else if(u){if(s===0&&!a)continue;break}}return i}function W(e){let t=A(),r=e.dailyOffset||0;if(e.period===`day`)return[n(t,-r)];if(e.period===`week`){let e=n(t,-r*7);return H(n(e,-6),e)}if(e.period===`month`){let e=new Date,n=new Date(e.getFullYear(),e.getMonth()-r,1),a=n.getFullYear(),o=n.getMonth(),s=i(a,o,1),c=i(a,o+1,0);return H(s,r===0&&t<c?t:c)}let a=n(t,-r*14);return H(n(a,-13),a)}function G(e,t,r){let i=A();if(e.period===`day`||e.period===`week`||e.period===`month`)return r;if(e.period===`semester`)return H(t.semester?.starts_on||n(i,-89),t.semester?.ends_on&&t.semester.ends_on<i?t.semester.ends_on:i);if(e.period===`year`)return H(t.year?.starts_on||n(i,-179),t.year?.ends_on&&t.year.ends_on<i?t.year.ends_on:i);let a=[...e.dailyLogs.map(e=>String(e.log_date).slice(0,10)),...e.dailyActivities.map(e=>m(e.created_at))].filter(Boolean),o=a.length?a.sort()[0]:n(i,-29),s=n(i,-364);return H(o<s?s:o,i)}function re(t,n){if(!t.dailyActivities.filter(e=>e.is_active!==!1).length&&!t.dailyActivities.length)return`
      <section class="card st-da-card">
        <div class="home-ov-head">
          <h2>Attività giornaliere</h2>
          <a href="#attivita-giornaliere" class="home-ov-link">Configura attività ›</a>
        </div>
        <p class="muted st-empty">Nessuna attività giornaliera configurata. Aggiungine una nella sezione <a href="#attivita-giornaliere">Attività giornaliere</a> per tracciarne lo svolgimento giorno per giorno.</p>
      </section>
    `;let i=A(),a=W(t),s=G(t,n,a),u=t.dailyActivities.filter(e=>e.is_active!==!1||a.some(n=>l(t.dailyLogMap,e.id,n))),d=0,f=0,p=new Map;for(let e of u){let n=0,r=0;for(let i of s)o(e,i)&&n++,l(t.dailyLogMap,e.id,i)&&r++;d+=n,f+=r;let a=n>0?Math.min(100,Math.round(r/n*100)):r>0?100:0,c=U(e,t.dailyLogMap,i);p.set(e.id,{sched:n,done:r,pct:a,streak:c})}let m=d>0?Math.round(f/d*100):0,h=a.length===1?P(a[0]):`${P(a[0])} – ${P(a[a.length-1])}`,g=t.editingDailyId?t.dailyActivities.find(e=>e.id===t.editingDailyId):null;return`
    <section class="card st-da-card">
      <div class="st-da-head">
        <div>
          <h2>Attività giornaliere</h2>
          <p class="muted st-da-sub">
            ${f}/${d} svolte nel periodo (${m}%) · Clicca sulle celle per spuntare giorno per giorno
          </p>
        </div>
        <div class="st-da-nav">
          <button type="button" class="ghost day-mini-btn" id="st-da-prev" title="Periodo precedente">‹</button>
          <span class="muted st-da-range">${c(h)}</span>
          <button type="button" class="ghost day-mini-btn" id="st-da-next" ${t.dailyOffset<=0?`disabled`:``} title="Periodo successivo">›</button>
          ${t.dailyOffset>0?`<button type="button" class="ghost day-mini-btn" id="st-da-today">Oggi</button>`:``}
          <a href="#attivita-giornaliere" class="home-ov-link">Gestisci ›</a>
        </div>
      </div>

      ${g?`<form id="st-da-edit-form" class="da-manage-card da-edit-form stack" data-id="${g.id}">
              <div class="row">
                <input type="color" name="color" value="${c(g.color||`#7fd6a0`)}" class="da-color-inp" aria-label="Colore" />
                <input type="text" name="title" value="${c(g.title)}" required aria-label="Nome attività" />
              </div>
              <div class="da-days-row">
                <span class="muted da-days-lbl">Giorni:</span>
                <div class="da-days-picker">
                  ${e.map((e,t)=>`
                      <label class="da-day-pill">
                        <input type="checkbox" name="st_edit_days" value="${t}" ${C(g.days_of_week).includes(t)?`checked`:``} />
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
              ${a.map(e=>{let t=I[new Date(e+`T12:00:00`).getDay()],n=Number(e.slice(8,10));return`<th class="${e===i?`is-today`:``}" title="${c(P(e))}">
                    <span>${t}</span>
                    <strong>${n}</strong>
                  </th>`}).join(``)}
              <th class="st-da-num">Svolte</th>
              <th class="st-da-num">%</th>
              <th class="st-da-num">Serie</th>
            </tr>
          </thead>
          <tbody>
            ${u.map(e=>{let n=p.get(e.id);return`
                  <tr>
                    <th class="st-da-sticky">
                      <div class="st-da-act-cell">
                        <span class="dot" style="background:${c(e.color||`#7fd6a0`)}"></span>
                        <span class="st-da-act-name" title="${c(e.title)} (${c(r(e.days_of_week))})">${c(e.title)}</span>
                        <button type="button" class="ghost st-da-edit-btn" data-st-da-edit="${e.id}" title="Modifica attività" aria-label="Modifica ${c(e.title)}">✎</button>
                      </div>
                    </th>
                    ${a.map(n=>{let r=l(t.dailyLogMap,e.id,n),a=o(e,n);return`
                          <td class="${n===i?`is-today`:``}">
                            <button
                              type="button"
                              class="st-da-cell${r?` done`:``}${a?``:` unsched`}"
                              style="--c:${c(e.color||`#7fd6a0`)}"
                              data-st-da-toggle="${e.id}"
                              data-date="${n}"
                              data-done="${r?`1`:`0`}"
                              title="${c(e.title)} · ${P(n)} · ${r?`Completata`:a?`Da completare`:`Non prevista`}"
                              aria-pressed="${r}"
                            >${r?`✓`:a?``:`·`}</button>
                          </td>
                        `}).join(``)}
                    <td class="st-da-num">${n.done}/${n.sched}</td>
                    <td class="st-da-num"><span class="st-da-pct" style="color:${E(n.pct)}">${n.pct}%</span></td>
                    <td class="st-da-num">${n.streak} g</td>
                  </tr>
                `}).join(``)}
          </tbody>
          <tfoot>
            <tr>
              <th class="st-da-sticky">Totale giorno</th>
              ${a.map(e=>{let n=u.filter(t=>o(t,e)).length,r=u.filter(n=>l(t.dailyLogMap,n.id,e)).length;return`<td class="st-da-foot-cell${e===i?` is-today`:``}">${r}/${n}</td>`}).join(``)}
              <td class="st-da-num">${f}/${d}</td>
              <td class="st-da-num">${m}%</td>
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
  `;let t=e.querySelector(`#st-status`),n=e.querySelector(`#st-context`),r=e.querySelector(`#st-periods-slot`),i=e.querySelector(`#st-body`);try{let{data:{session:e}}=await s.auth.getSession(),a=e?.user?.id,[o,c,l,d,m,_,C,w]=await Promise.all([x(),b(),y(),p().catch(()=>[]),S().catch(()=>[]),g().catch(()=>[]),v().catch(()=>[]),a?f(a).catch(()=>null):Promise.resolve(null)]),T=o.find(e=>e.is_current)||o[0]||null,E=T?await h(T.id):[],D=E[0]||null,O=new Set(c.filter(e=>e.semester_id===D?.id).map(e=>e.id)),k=new Set(E.map(e=>e.id));q(t,n,r,i,{period:`week`,years:o,currentYear:T,semesters:E,currentSemester:D,semesterSubjectIds:O,yearSubjectIds:new Set(c.filter(e=>k.has(e.semester_id)).map(e=>e.id)),subjects:c,items:l,sessions:d,reviews:m,dailyActivities:_,dailyLogs:C,dailyLogMap:u(C),dailyOffset:0,editingDailyId:null,dailyGoalMinutes:w?.daily_goal_minutes??180})}catch(e){t.textContent=`Errore: `+e.message}}function q(e,n,r,i,a){D(`statistiche`,a);let o={year:a.currentYear,semester:a.currentSemester,semesterSubjectIds:a.semesterSubjectIds,yearSubjectIds:a.yearSubjectIds},s=te(a.sessions,a.period,o),l=ne(a.reviews,a.period,o),f=a.sessions.filter(e=>e.status===`completed`),p=s.reduce((e,t)=>e+(t.duration_minutes||0),0),m=A(),h=a.reviews.filter(e=>e.status===`pending`&&e.due_date===m).length,y=new Set(s.map(M)),b=ee(new Set(f.map(M))),x=a.period===`semester`&&a.semesterSubjectIds.size?a.subjects.filter(e=>a.semesterSubjectIds.has(e.id)):a.period===`year`&&a.yearSubjectIds.size?a.subjects.filter(e=>a.yearSubjectIds.has(e.id)):a.subjects,S=s.filter(e=>e.comprehension_rating!=null),C=S.length?(S.reduce((e,t)=>e+t.comprehension_rating,0)/S.length).toFixed(1):`—`;e.textContent=`${k.find(e=>e.id===a.period)?.label||``} · ${s.length} sessioni · ${N(p)}`;let E=[];a.currentYear?.label&&E.push(`Anno ${a.currentYear.label}`),a.currentSemester?.name&&E.push(a.currentSemester.name),n.textContent=E.length?`• ${E.join(` · `)}`:``,r.innerHTML=`
    <div class="bento-nav-pill st-periods" role="group" aria-label="Periodo">
      ${k.map(e=>`<button type="button" class="bento-nav-item st-period-btn${e.id===a.period?` active`:``}" data-period="${e.id}">${e.label}</button>`).join(``)}
    </div>
  `,r.querySelectorAll(`[data-period]`).forEach(t=>t.addEventListener(`click`,()=>{a.period=t.dataset.period,a.dailyOffset=0,q(e,n,r,i,a)}));let j=new Map,P=0;for(let e of s)e.subject_id?j.set(e.subject_id,(j.get(e.subject_id)||0)+(e.duration_minutes||0)):P+=e.duration_minutes||0;let I=[...x].sort((e,t)=>(j.get(t.id)||0)-(j.get(e.id)||0)),L=new Map;for(let e of s)for(let t of e.activity_types||[]){let n=L.get(t)||{mins:0,count:0};L.set(t,{mins:n.mins+(e.duration_minutes||0),count:n.count+1})}let H=[...L.entries()].sort((e,t)=>t[1].mins-e[1].mins),U=Math.max(...H.map(([,e])=>e.mins),1),W=R(a.period,s,f),G=V(a.period,p,f),K=new Set(f.flatMap(e=>(e.session_items||[]).map(e=>e.program_item_id))),J=new Map(a.subjects.map(e=>[e.id,e])),Y=a.items.filter(e=>(e.status===`not_started`||e.status===`in_progress`)&&!K.has(e.id)&&(!x.length||x.some(t=>t.id===e.subject_id))).sort((e,t)=>(t.status===`in_progress`)-(e.status===`in_progress`)),X=new Map;for(let e of f)for(let t of e.session_items||[]){let n=t.rating??e.comprehension_rating;if(n!=null&&n<=2&&t.program_items?.title){let r=e.subject_id||``;X.set(t.program_item_id,{title:t.program_items.title,subject:e.subjects?.name||J.get(r)?.name||``,subjectId:r,color:e.subjects?.color||J.get(r)?.color||`#ff6b5e`,reason:`Comprensione ${n}/5`})}}for(let e of a.reviews)if(e.status===`completed`&&e.rating!=null&&e.rating<=2&&e.program_items?.title){let t=e.program_items?.subject_id||``;X.set(e.program_item_id,{title:e.program_items.title,subject:e.program_items.subjects?.name||J.get(t)?.name||``,subjectId:t,color:e.program_items.subjects?.color||J.get(t)?.color||`#ff6b5e`,reason:`Ripasso ${e.rating}/5`})}let Z=[...X.values()],ie=C===`—`?0:Math.round(Number(C)/5*100),Q=a.period===`day`&&a.dailyGoalMinutes>0?Math.min(100,Math.round(p/a.dailyGoalMinutes*100)):null;i.innerHTML=`
    <div class="st-kpis">
      <div class="card st-kpi">
        <div class="st-kpi-head">
          <span class="muted">Ore di studio</span>
          <span class="badge">${s.length} sessioni</span>
        </div>
        <strong>${N(p)}</strong>
        ${Q==null?``:`<div class="bento-progress-track"><div class="bento-progress-fill" style="width:${Q}%"></div></div>
               <small class="muted">${Q}% dell'obiettivo (${N(a.dailyGoalMinutes)})</small>`}
        ${G?`<small class="${G.up?`st-up`:`muted`}" title="${c(G.title)}">${c(G.text)}</small>`:`<small class="muted">${s.length?`In media ${N(p/s.length)} a sessione`:`Nessuna sessione nel periodo`}</small>`}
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
        <strong>${l.length} svolti</strong>
        <small class="muted">${h} da fare oggi</small>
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
          <h2>Ore di studio · ${c(W.title)}</h2>
          ${W.unit===`giorno`&&a.dailyGoalMinutes?`<span class="st-goal-key muted">Obiettivo ${N(a.dailyGoalMinutes)} al giorno</span>`:``}
        </div>
        <p class="muted st-panel-desc">${c(B(W))}</p>
        ${z(W,a.dailyGoalMinutes)}
      </section>

      <section class="card st-panel">
        <div class="home-ov-head">
          <h2>Tipologia di attività</h2>
          <a href="#sessioni" class="home-ov-link">Sessioni ›</a>
        </div>
        ${H.length?`<div class="st-bars-list">
                ${H.map(([e,t])=>{let n=Math.round(t.mins/U*100);return`
                      <div class="st-hrow st-hrow-tile">
                        <span class="st-hlabel" title="${c(e)}">${c(e)}</span>
                        <span class="badge">${t.count}</span>
                        <div class="pb"><i style="width:${n}%;background:var(--home-accent)"></i></div>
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
              ${I.map(e=>{let t=a.items.filter(t=>t.subject_id===e.id),n=w(T(t)),r=F(t,f.filter(t=>t.subject_id===e.id),a.reviews.filter(t=>t.status===`completed`&&t.program_items?.subject_id===e.id)),i=j.get(e.id)||0,o=p?Math.round(i/p*100):0;return`
                    <div class="st-prep-card" style="--c:${c(e.color)}">
                      <div class="st-prep-head">
                        <a href="#programma/${e.id}" class="st-prep-link" title="${c(e.name)}">${c(e.name)}</a>
                        <span class="st-prep-hours"><strong>${N(i)}</strong>${i?` <small class="muted">${o}% del tempo</small>`:``}</span>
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
      ${P?`<p class="muted st-empty">Sessioni libere, senza materia: ${N(P)}</p>`:``}
    </section>

    ${re(a,o)}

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
                        <span class="dot" style="background:${c(t?.color||`var(--home-accent)`)}"></span>
                        <div class="home-ov-main">
                          <strong>${c(e.title)}</strong>
                          ${t?`<small class="muted">${c(t.name)}</small>`:``}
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
                        <span class="dot" style="background:${c(e.color)}"></span>
                        <div class="home-ov-main">
                          <strong>${c(e.title)}</strong>
                          ${e.subject?`<small class="muted">${c(e.subject)}</small>`:``}
                        </div>
                        <span class="badge home-ov-badge st-warn-badge">${c(e.reason)}</span>
                      </a>
                    `).join(``)}
              </div>
      </section>`:``}
    </div>
  `;let $=()=>{let t=i.querySelector(`#st-da-scroll`)?.scrollLeft||0;q(e,n,r,i,a);let o=i.querySelector(`#st-da-scroll`);o&&(o.scrollLeft=t)};i.querySelector(`#st-da-prev`)?.addEventListener(`click`,()=>{a.dailyOffset+=1,q(e,n,r,i,a)}),i.querySelector(`#st-da-next`)?.addEventListener(`click`,()=>{a.dailyOffset>0&&--a.dailyOffset,q(e,n,r,i,a)}),i.querySelector(`#st-da-today`)?.addEventListener(`click`,()=>{a.dailyOffset=0,q(e,n,r,i,a)}),i.querySelectorAll(`[data-st-da-toggle]`).forEach(e=>e.addEventListener(`click`,async()=>{let n=e.dataset.stDaToggle,r=e.dataset.date,i=e.dataset.done!==`1`;try{await t(n,r,i),a.dailyLogs=await v(),a.dailyLogMap=u(a.dailyLogs),$()}catch(e){O(`Errore: `+e.message)}})),i.querySelectorAll(`[data-st-da-edit]`).forEach(e=>e.addEventListener(`click`,()=>{a.editingDailyId=a.editingDailyId===e.dataset.stDaEdit?null:e.dataset.stDaEdit,$(),i.querySelector(`#st-da-edit-form input[name="title"]`)?.focus()})),i.querySelector(`#st-da-edit-cancel`)?.addEventListener(`click`,()=>{a.editingDailyId=null,$()}),i.querySelector(`#st-da-edit-form`)?.addEventListener(`submit`,async e=>{e.preventDefault();let t=e.target,n=t.elements.title.value.trim();if(!n)return;let r=[...t.querySelectorAll(`input[name="st_edit_days"]:checked`)].map(e=>Number(e.value));try{await d(t.dataset.id,{title:n,color:t.elements.color.value||`#7fd6a0`,days_of_week:r.length?r:[..._]}),a.editingDailyId=null,a.dailyActivities=await g(),$()}catch(e){O(`Errore: `+e.message)}})}export{K as renderStatistics};