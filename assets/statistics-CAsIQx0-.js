import{r as e,t}from"./index-BA5UHQA8.js";import{$ as n,G as r,H as i,K as a,Q as o,ct as s,mt as c,ot as l,q as u,st as d,vt as f}from"./database-CWiHRr35.js";import{o as p,r as m,s as h}from"./calculations-Bfpc_gBe.js";import{c as g,i as _,l as v,n as y,o as b,s as x,t as S,u as C}from"./daily-CSBfg5bG.js";import{a as w,n as T,r as E}from"./confirm-BGGY-SRR.js";var D=[{id:`day`,label:`Oggi`},{id:`week`,label:`Settimana`},{id:`month`,label:`Mese`},{id:`semester`,label:`Semestre`},{id:`year`,label:`Anno accademico`},{id:`all`,label:`Tutto`}];function O(){let e=new Date;return w(e.getFullYear(),e.getMonth(),e.getDate())}function k(e,t){let n=new Date(e);return n.setDate(n.getDate()+t),w(n.getFullYear(),n.getMonth(),n.getDate())}function A(e){return String(e.ended_at||e.started_at||e.created_at).slice(0,10)}function j(e){if(!e)return`0 h`;let t=e/60;return t>=10?`${Math.round(t)} h`:`${t.toFixed(1).replace(/\.0$/,``)} h`}function M(e){let[,t,n]=e.split(`-`).map(Number);return`${n} ${E[t-1].slice(0,3).toLowerCase()}`}function N(e){if(!e.size)return{current:0,best:0};let t=O(),n=k(new Date,-1),r=0,i=e.has(t)?t:e.has(n)?n:null;if(i){let n=i===t?0:-1;for(;e.has(k(new Date,n));)r++,n--}let a=[...e].sort(),o=0,s=0,c=null;for(let e of a)c&&k(new Date(c+`T12:00:00`),1)===e?s++:s=1,s>o&&(o=s),c=e;return{current:r,best:o}}function P(e,t,n){let r=new Date,i=O(),a=k(r,-((r.getDay()+6)%7)),o=`${r.getFullYear()}-${String(r.getMonth()+1).padStart(2,`0`)}-01`;return e.filter(e=>{if(e.status!==`completed`)return!1;let r=A(e);return t===`day`?r===i:t===`week`?r>=a&&r<=i:t===`month`?r>=o&&r<=i:t===`semester`?!n.semesterSubjectIds.size||!(e.subject_id&&!n.semesterSubjectIds.has(e.subject_id)||n.semester?.starts_on&&r<n.semester.starts_on||n.semester?.ends_on&&r>n.semester.ends_on):t!==`year`||!(n.yearSubjectIds.size&&e.subject_id&&!n.yearSubjectIds.has(e.subject_id)||n.year?.starts_on&&r<n.year.starts_on||n.year?.ends_on&&r>n.year.ends_on)})}function F(e,t,n){let r=new Date,i=O(),a=k(r,-((r.getDay()+6)%7)),o=`${r.getFullYear()}-${String(r.getMonth()+1).padStart(2,`0`)}-01`;return e.filter(e=>{if(e.status!==`completed`)return!1;let r=String(e.completed_at||e.due_date).slice(0,10);if(t===`day`)return r===i;if(t===`week`)return r>=a&&r<=i;if(t===`month`)return r>=o&&r<=i;if(t===`semester`&&n.semesterSubjectIds.size){let t=e.program_items?.subject_id;if(t&&!n.semesterSubjectIds.has(t))return!1}if(t===`year`&&n.yearSubjectIds.size){let t=e.program_items?.subject_id;if(t&&!n.yearSubjectIds.has(t))return!1}return!0})}function I(e,t,n){if(!e.length&&!t.length&&!n.length)return null;let r=[];if(e.length){let t={not_started:0,in_progress:20,studied:55,to_consolidate:70,mastered:100},n=e.reduce((e,n)=>e+(t[n.status]??0),0)/e.length;r.push(n)}let i=t.filter(e=>e.comprehension_rating!=null);if(i.length){let e=i.reduce((e,t)=>e+t.comprehension_rating,0)/i.length*20;r.push(e)}let a=n.filter(e=>e.rating!=null);if(a.length){let e=a.reduce((e,t)=>e+t.rating,0)/a.length*20;r.push(e)}if(t.length){let e=t.filter(e=>(e.activity_types||[]).some(e=>[`Esercizi`,`Dimostrazioni`,`Riproduzione`].includes(e))).length,n=Math.min(100,Math.round(e/t.length*100));r.push(n)}return r.length?Math.round(r.reduce((e,t)=>e+t,0)/r.length):null}var L=[`dom`,`lun`,`mar`,`mer`,`gio`,`ven`,`sab`];function R(e){let t=(new Date(e+`T12:00:00`).getDay()+6)%7;return C(e,-t)}function z(e,t,n){let r=O(),i=e===`day`?n:t,a=new Map;for(let e of i){let t=A(e);a.set(t,(a.get(t)||0)+(e.duration_minutes||0))}let o=[...a.keys()].sort()[0]||r,s=(e,t)=>({label:`${L[new Date(e+`T12:00:00`).getDay()]} ${M(e)}`,shortLabel:t,minutes:a.get(e)||0,isCurrent:e===r,isFuture:e>r});if(e===`day`||e===`week`){let t=e===`day`?C(r,-6):R(r);return{title:e===`day`?`Ultimi 7 giorni`:`Questa settimana`,unit:`giorno`,bars:H(t,C(t,6)).map(e=>s(e,L[new Date(e+`T12:00:00`).getDay()]))}}if(e===`month`){let[e,t]=r.split(`-`).map(Number);return{title:`${E[t-1]} ${e}`,unit:`giorno`,bars:H(w(e,t-1,1),w(e,t-1,new Date(e,t,0).getDate())).map(e=>s(e,String(Number(e.slice(8,10)))))}}if(e===`all`){let e=new Date,[t,n]=o.split(`-`).map(Number),r=Math.max(6,(e.getFullYear()-t)*12+e.getMonth()-(n-1)+1);return{title:`Mese per mese`,unit:`mese`,bars:Array.from({length:r},(t,n)=>{let i=new Date(e.getFullYear(),e.getMonth()-(r-1-n),1),o=w(i.getFullYear(),i.getMonth(),1).slice(0,7),s=0;for(let[e,t]of a)e.startsWith(o)&&(s+=t);return{label:`${E[i.getMonth()]} ${i.getFullYear()}`,shortLabel:E[i.getMonth()].slice(0,3).toLowerCase(),minutes:s,isCurrent:n===r-1}})}}let c=C(R(r),-49),l=R(o),u=[];for(let e=l<c?l:c;e<=r;e=C(e,7)){let t=C(e,6),n=0;for(let[r,i]of a)r>=e&&r<=t&&(n+=i);u.push({label:`${M(e)} – ${M(t)}`,shortLabel:M(e),minutes:n,isCurrent:t>=r})}return{title:`Settimana per settimana`,unit:`settimana`,bars:u}}function B({bars:e,unit:n},r){let i=n===`giorno`&&r||0,a=Math.max(i,...e.map(e=>e.minutes),60),o=[30,60,120,180,300,600,1200,1800,3e3,6e3].find(e=>a/e<=4)||Math.ceil(a/240)*60,s=Math.ceil(a/o)*o,c=Array.from({length:s/o+1},(e,t)=>t*o),l=Math.ceil(e.length/(n===`giorno`?16:10)),u=e.length<=8;return`
    <div class="st-chart" style="--n:${e.length}">
      <div class="st-plot">
        ${c.map(e=>`<span class="st-grid" style="bottom:${e/s*100}%"><i>${j(e)}</i></span>`).join(``)}
        ${i?`<span class="st-goal" style="bottom:${i/s*100}%"></span>`:``}
        <div class="st-bars">
          ${e.map((n,r)=>{let i=r<2?` tip-left`:r>=e.length-2?` tip-right`:``,a=`${n.label}: ${j(n.minutes)}`;return`
                <div class="st-bar${n.isCurrent?` is-current`:``}${n.isFuture?` is-future`:``}${i}"
                  ${n.isFuture?``:`tabindex="0" role="img" aria-label="${t(a)}" data-tip="${t(a)}"`}>
                  ${u&&n.minutes?`<span class="st-bar-val">${j(n.minutes)}</span>`:``}
                  <i style="height:${n.minutes/s*100}%"></i>
                </div>
              `}).join(``)}
        </div>
      </div>
      <div class="st-axis" aria-hidden="true">
        ${e.map((e,n)=>`<span class="${e.isCurrent?`is-current`:``}">${n%l===0?t(e.shortLabel):``}</span>`).join(``)}
      </div>
    </div>
  `}function V({bars:e,unit:t}){let n=t===`giorno`?0:Math.max(0,e.findIndex(e=>e.minutes>0)),r=e.slice(n).filter(e=>!e.isFuture),i=r.reduce((e,t)=>e+t.minutes,0);if(!i)return`Nessuna sessione registrata in questo intervallo.`;let a=r.reduce((e,t)=>t.minutes>e.minutes?t:e);return`Media ${j(i/r.length)} per ${t} · Migliore: ${a.label} (${j(a.minutes)})`}function ee(e,t,n){let r=O(),i,a,o;if(e===`day`)i=a=C(r,-1),o=`ieri`;else if(e===`week`)i=C(R(r),-7),a=C(r,-7),o=`alla settimana scorsa`;else if(e===`month`){let[e,t,n]=r.split(`-`).map(Number),s=new Date(e,t-2,1),c=new Date(e,t-1,0).getDate();i=w(s.getFullYear(),s.getMonth(),1),a=w(s.getFullYear(),s.getMonth(),Math.min(n,c)),o=`al mese scorso`}else return null;let s=n.filter(e=>A(e)>=i&&A(e)<=a).reduce((e,t)=>e+(t.duration_minutes||0),0),c=t-s,l=i===a?M(i):`${M(i)} – ${M(a)}`;return{up:c>0,text:c?`${c>0?`▲`:`▼`} ${j(Math.abs(c))} in ${c>0?`più`:`meno`} rispetto ${e===`day`?`a `:``}${o}`:`Come ${e===`day`?`ieri`:e===`week`?`la settimana scorsa`:`il mese scorso`}`,title:`Confronto con ${l}: ${j(s)}`}}function H(e,t){if(!e||!t||e>t)return[];let n=[],r=e,i=400;for(;r<=t&&i-->0;)n.push(r),r=C(r,1);return n}function U(e,t,n){let r=0,i=!1;for(let a=0;a<365;a++){let o=C(n,-a),s=x(e,o);if(g(t,e.id,o))r++,i=!0;else if(s){if(a===0&&!i)continue;break}}return r}function W(e){let t=O(),n=e.dailyOffset||0;if(e.period===`day`)return[C(t,-n)];if(e.period===`week`){let e=C(t,-n*7);return H(C(e,-6),e)}if(e.period===`month`){let e=new Date,r=new Date(e.getFullYear(),e.getMonth()-n,1),i=r.getFullYear(),a=r.getMonth(),o=w(i,a,1),s=w(i,a+1,0);return H(o,n===0&&t<s?t:s)}let r=C(t,-n*14);return H(C(r,-13),r)}function G(e,t,n){let r=O();if(e.period===`day`||e.period===`week`||e.period===`month`)return n;if(e.period===`semester`)return H(t.semester?.starts_on||C(r,-89),t.semester?.ends_on&&t.semester.ends_on<r?t.semester.ends_on:r);if(e.period===`year`)return H(t.year?.starts_on||C(r,-179),t.year?.ends_on&&t.year.ends_on<r?t.year.ends_on:r);let i=[...e.dailyLogs.map(e=>String(e.log_date).slice(0,10)),...e.dailyActivities.map(e=>String(e.created_at).slice(0,10))].filter(Boolean),a=i.length?i.sort()[0]:C(r,-29),o=C(r,-364);return H(a<o?o:a,r)}function te(e,n){if(!e.dailyActivities.filter(e=>e.is_active!==!1).length&&!e.dailyActivities.length)return`
      <section class="card st-da-card">
        <div class="home-ov-head">
          <h2>Attività giornaliere</h2>
          <a href="#attivita-giornaliere" class="home-ov-link">Configura attività ›</a>
        </div>
        <p class="muted st-empty">Nessuna attività giornaliera configurata. Aggiungine una nella sezione <a href="#attivita-giornaliere">Attività giornaliere</a> per tracciarne lo svolgimento giorno per giorno.</p>
      </section>
    `;let r=O(),i=W(e),a=G(e,n,i),o=e.dailyActivities.filter(t=>t.is_active!==!1||i.some(n=>g(e.dailyLogMap,t.id,n))),s=0,c=0,l=new Map;for(let t of o){let n=0,i=0;for(let r of a)x(t,r)&&n++,g(e.dailyLogMap,t.id,r)&&i++;s+=n,c+=i;let o=n>0?Math.min(100,Math.round(i/n*100)):i>0?100:0,u=U(t,e.dailyLogMap,r);l.set(t.id,{sched:n,done:i,pct:o,streak:u})}let u=s>0?Math.round(c/s*100):0,d=i.length===1?M(i[0]):`${M(i[0])} – ${M(i[i.length-1])}`,f=e.editingDailyId?e.dailyActivities.find(t=>t.id===e.editingDailyId):null;return`
    <section class="card st-da-card">
      <div class="st-da-head">
        <div>
          <h2>Attività giornaliere</h2>
          <p class="muted st-da-sub">
            ${c}/${s} svolte nel periodo (${u}%) · Clicca sulle celle per spuntare giorno per giorno
          </p>
        </div>
        <div class="st-da-nav">
          <button type="button" class="ghost day-mini-btn" id="st-da-prev" title="Periodo precedente">‹</button>
          <span class="muted st-da-range">${t(d)}</span>
          <button type="button" class="ghost day-mini-btn" id="st-da-next" ${e.dailyOffset<=0?`disabled`:``} title="Periodo successivo">›</button>
          ${e.dailyOffset>0?`<button type="button" class="ghost day-mini-btn" id="st-da-today">Oggi</button>`:``}
          <a href="#attivita-giornaliere" class="home-ov-link">Gestisci ›</a>
        </div>
      </div>

      ${f?`<form id="st-da-edit-form" class="da-manage-card da-edit-form stack" data-id="${f.id}">
              <div class="row">
                <input type="color" name="color" value="${t(f.color||`#7fd6a0`)}" class="da-color-inp" aria-label="Colore" />
                <input type="text" name="title" value="${t(f.title)}" required aria-label="Nome attività" />
              </div>
              <div class="da-days-row">
                <span class="muted da-days-lbl">Giorni:</span>
                <div class="da-days-picker">
                  ${y.map((e,t)=>`
                      <label class="da-day-pill">
                        <input type="checkbox" name="st_edit_days" value="${t}" ${v(f.days_of_week).includes(t)?`checked`:``} />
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
              ${i.map(e=>{let n=L[new Date(e+`T12:00:00`).getDay()],i=Number(e.slice(8,10));return`<th class="${e===r?`is-today`:``}" title="${t(M(e))}">
                    <span>${n}</span>
                    <strong>${i}</strong>
                  </th>`}).join(``)}
              <th class="st-da-num">Svolte</th>
              <th class="st-da-num">%</th>
              <th class="st-da-num">Serie</th>
            </tr>
          </thead>
          <tbody>
            ${o.map(n=>{let a=l.get(n.id);return`
                  <tr>
                    <th class="st-da-sticky">
                      <div class="st-da-act-cell">
                        <span class="dot" style="background:${t(n.color||`#7fd6a0`)}"></span>
                        <span class="st-da-act-name" title="${t(n.title)} (${t(b(n.days_of_week))})">${t(n.title)}</span>
                        <button type="button" class="ghost st-da-edit-btn" data-st-da-edit="${n.id}" title="Modifica attività" aria-label="Modifica ${t(n.title)}">✎</button>
                      </div>
                    </th>
                    ${i.map(i=>{let a=g(e.dailyLogMap,n.id,i),o=x(n,i);return`
                          <td class="${i===r?`is-today`:``}">
                            <button
                              type="button"
                              class="st-da-cell${a?` done`:``}${o?``:` unsched`}"
                              style="--c:${t(n.color||`#7fd6a0`)}"
                              data-st-da-toggle="${n.id}"
                              data-date="${i}"
                              data-done="${a?`1`:`0`}"
                              title="${t(n.title)} · ${M(i)} · ${a?`Completata`:o?`Da completare`:`Non prevista`}"
                              aria-pressed="${a}"
                            >${a?`✓`:o?``:`·`}</button>
                          </td>
                        `}).join(``)}
                    <td class="st-da-num">${a.done}/${a.sched}</td>
                    <td class="st-da-num"><span class="st-da-pct" style="color:${p(a.pct)}">${a.pct}%</span></td>
                    <td class="st-da-num">${a.streak} g</td>
                  </tr>
                `}).join(``)}
          </tbody>
          <tfoot>
            <tr>
              <th class="st-da-sticky">Totale giorno</th>
              ${i.map(t=>{let n=o.filter(e=>x(e,t)).length,i=o.filter(n=>g(e.dailyLogMap,n.id,t)).length;return`<td class="st-da-foot-cell${t===r?` is-today`:``}">${i}/${n}</td>`}).join(``)}
              <td class="st-da-num">${c}/${s}</td>
              <td class="st-da-num">${u}%</td>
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
  `;let c=t.querySelector(`#st-status`),f=t.querySelector(`#st-context`),p=t.querySelector(`#st-periods-slot`),m=t.querySelector(`#st-body`);try{let{data:{session:t}}=await e.auth.getSession(),h=t?.user?.id,[g,v,y,b,x,S,C,w]=await Promise.all([r(),u(),a(),s().catch(()=>[]),l().catch(()=>[]),o().catch(()=>[]),n().catch(()=>[]),h?i(h).catch(()=>null):Promise.resolve(null)]),T=g.find(e=>e.is_current)||g[0]||null,E=T?await d(T.id):[],D=E[0]||null,O=new Set(v.filter(e=>e.semester_id===D?.id).map(e=>e.id)),k=new Set(E.map(e=>e.id));q(c,f,p,m,{period:`week`,years:g,currentYear:T,semesters:E,currentSemester:D,semesterSubjectIds:O,yearSubjectIds:new Set(v.filter(e=>k.has(e.semester_id)).map(e=>e.id)),subjects:v,items:y,sessions:b,reviews:x,dailyActivities:S,dailyLogs:C,dailyLogMap:_(C),dailyOffset:0,editingDailyId:null,dailyGoalMinutes:w?.daily_goal_minutes??180})}catch(e){c.textContent=`Errore: `+e.message}}function q(e,r,i,a,s){let l={year:s.currentYear,semester:s.currentSemester,semesterSubjectIds:s.semesterSubjectIds,yearSubjectIds:s.yearSubjectIds},u=P(s.sessions,s.period,l),d=F(s.reviews,s.period,l),p=s.sessions.filter(e=>e.status===`completed`),g=u.reduce((e,t)=>e+(t.duration_minutes||0),0),v=O(),y=s.reviews.filter(e=>e.status===`pending`&&e.due_date<v),b=new Set(u.map(A)),x=N(new Set(p.map(A))),C=s.period===`semester`&&s.semesterSubjectIds.size?s.subjects.filter(e=>s.semesterSubjectIds.has(e.id)):s.period===`year`&&s.yearSubjectIds.size?s.subjects.filter(e=>s.yearSubjectIds.has(e.id)):s.subjects,w=u.filter(e=>e.comprehension_rating!=null),E=w.length?(w.reduce((e,t)=>e+t.comprehension_rating,0)/w.length).toFixed(1):`—`;e.textContent=`${D.find(e=>e.id===s.period)?.label||``} · ${u.length} sessioni · ${j(g)}`;let k=[];s.currentYear?.label&&k.push(`Anno ${s.currentYear.label}`),s.currentSemester?.name&&k.push(s.currentSemester.name),r.textContent=k.length?`• ${k.join(` · `)}`:``,i.innerHTML=`
    <div class="bento-nav-pill st-periods" role="group" aria-label="Periodo">
      ${D.map(e=>`<button type="button" class="bento-nav-item st-period-btn${e.id===s.period?` active`:``}" data-period="${e.id}">${e.label}</button>`).join(``)}
    </div>
  `,i.querySelectorAll(`[data-period]`).forEach(t=>t.addEventListener(`click`,()=>{s.period=t.dataset.period,s.dailyOffset=0,q(e,r,i,a,s)}));let M=new Map,L=0;for(let e of u)e.subject_id?M.set(e.subject_id,(M.get(e.subject_id)||0)+(e.duration_minutes||0)):L+=e.duration_minutes||0;let R=[...C].sort((e,t)=>(M.get(t.id)||0)-(M.get(e.id)||0)),H=new Map;for(let e of u)for(let t of e.activity_types||[]){let n=H.get(t)||{mins:0,count:0};H.set(t,{mins:n.mins+(e.duration_minutes||0),count:n.count+1})}let U=[...H.entries()].sort((e,t)=>t[1].mins-e[1].mins),W=Math.max(...U.map(([,e])=>e.mins),1),G=z(s.period,u,p),K=ee(s.period,g,p),ne=new Set(p.flatMap(e=>(e.session_items||[]).map(e=>e.program_item_id))),J=new Map(s.subjects.map(e=>[e.id,e])),Y=s.items.filter(e=>(e.status===`not_started`||e.status===`in_progress`)&&!ne.has(e.id)&&(!C.length||C.some(t=>t.id===e.subject_id))).sort((e,t)=>(t.status===`in_progress`)-(e.status===`in_progress`)),X=new Map;for(let e of p)if(e.comprehension_rating!=null&&e.comprehension_rating<=2){for(let t of e.session_items||[])if(t.program_items?.title){let n=e.subject_id||``;X.set(t.program_item_id,{title:t.program_items.title,subject:e.subjects?.name||J.get(n)?.name||``,subjectId:n,color:e.subjects?.color||J.get(n)?.color||`#ff6b5e`,reason:`Comprensione ${e.comprehension_rating}/5`})}}for(let e of s.reviews)if(e.status===`completed`&&e.rating!=null&&e.rating<=2&&e.program_items?.title){let t=e.program_items?.subject_id||``;X.set(e.program_item_id,{title:e.program_items.title,subject:e.program_items.subjects?.name||J.get(t)?.name||``,subjectId:t,color:e.program_items.subjects?.color||J.get(t)?.color||`#ff6b5e`,reason:`Ripasso ${e.rating}/5`})}let Z=[...X.values()],re=E===`—`?0:Math.round(Number(E)/5*100),Q=s.period===`day`&&s.dailyGoalMinutes>0?Math.min(100,Math.round(g/s.dailyGoalMinutes*100)):null;a.innerHTML=`
    <div class="st-kpis">
      <div class="card st-kpi">
        <div class="st-kpi-head">
          <span class="muted">Ore di studio</span>
          <span class="badge">${u.length} sessioni</span>
        </div>
        <strong>${j(g)}</strong>
        ${Q==null?``:`<div class="bento-progress-track"><div class="bento-progress-fill" style="width:${Q}%"></div></div>
               <small class="muted">${Q}% dell'obiettivo (${j(s.dailyGoalMinutes)})</small>`}
        ${K?`<small class="${K.up?`st-up`:`muted`}" title="${t(K.title)}">${t(K.text)}</small>`:`<small class="muted">${u.length?`In media ${j(g/u.length)} a sessione`:`Nessuna sessione nel periodo`}</small>`}
      </div>

      <div class="card st-kpi">
        <div class="st-kpi-head">
          <span class="muted">Giorni di studio</span>
          <span class="badge">Serie ${x.current} g</span>
        </div>
        <strong>${b.size}</strong>
        <small class="muted">Serie più lunga: ${x.best} ${x.best===1?`giorno`:`giorni`}</small>
      </div>

      <div class="card st-kpi">
        <div class="st-kpi-head">
          <span class="muted">Ripassi</span>
          <a href="#ripassi" class="home-ov-link">Apri ›</a>
        </div>
        <strong>${d.length} svolti</strong>
        <small class="${y.length?`st-warn`:`muted`}">${y.length} in ritardo</small>
      </div>

      <div class="card st-kpi">
        <div class="st-kpi-head">
          <span class="muted">Comprensione media</span>
          <span class="badge">${w.length} valutazioni</span>
        </div>
        <strong>${E===`—`?`—`:`${E}/5`}</strong>
        <div class="bento-progress-track"><div class="bento-progress-fill" style="width:${re}%"></div></div>
      </div>
    </div>

    <div class="st-charts-row">
      <section class="card st-panel">
        <div class="home-ov-head">
          <h2>Ore di studio · ${t(G.title)}</h2>
          ${G.unit===`giorno`&&s.dailyGoalMinutes?`<span class="st-goal-key muted">Obiettivo ${j(s.dailyGoalMinutes)} al giorno</span>`:``}
        </div>
        <p class="muted st-panel-desc">${t(V(G))}</p>
        ${B(G,s.dailyGoalMinutes)}
      </section>

      <section class="card st-panel">
        <div class="home-ov-head">
          <h2>Tipologia di attività</h2>
          <a href="#sessioni" class="home-ov-link">Sessioni ›</a>
        </div>
        ${U.length?`<div class="st-bars-list">
                ${U.map(([e,n])=>{let r=Math.round(n.mins/W*100);return`
                      <div class="st-hrow st-hrow-tile">
                        <span class="st-hlabel" title="${t(e)}">${t(e)}</span>
                        <span class="badge">${n.count}</span>
                        <div class="pb"><i style="width:${r}%;background:var(--home-accent)"></i></div>
                        <span class="st-hval">${j(n.mins)}</span>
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
      ${C.length?`<div class="st-prep-grid">
              ${R.map(e=>{let n=s.items.filter(t=>t.subject_id===e.id),r=h(m(n)),i=I(n,p.filter(t=>t.subject_id===e.id),s.reviews.filter(t=>t.status===`completed`&&t.program_items?.subject_id===e.id)),a=M.get(e.id)||0,o=g?Math.round(a/g*100):0;return`
                    <div class="st-prep-card" style="--c:${t(e.color)}">
                      <div class="st-prep-head">
                        <a href="#programma/${e.id}" class="st-prep-link" title="${t(e.name)}">${t(e.name)}</a>
                        <span class="st-prep-hours"><strong>${j(a)}</strong>${a?` <small class="muted">${o}% del tempo</small>`:``}</span>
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
      ${L?`<p class="muted st-empty">Sessioni libere, senza materia: ${j(L)}</p>`:``}
    </section>

    ${te(s,l)}

    <div class="${Z.length?`st-two-col`:``}">
      <section class="card st-panel">
        <div class="home-ov-head">
          <h2>Argomenti trascurati</h2>
          <span class="badge">${Y.length>8?`8 di ${Y.length}`:Y.length}</span>
        </div>
        <p class="muted st-panel-desc">Non iniziati o in corso, senza nessuna sessione di studio collegata.${Z.length?``:` Nessun argomento difficile segnalato (valutazioni fino a 2 su 5).`}</p>
        ${Y.length?`<div class="st-focus-grid">
                ${Y.slice(0,8).map(e=>{let n=J.get(e.subject_id),r=e.status===`in_progress`?`In corso`:`Non iniziato`;return`
                      <a href="#programma/${e.subject_id}" class="home-ov-item st-focus-item">
                        <span class="dot" style="background:${t(n?.color||`var(--home-accent)`)}"></span>
                        <div class="home-ov-main">
                          <strong>${t(e.title)}</strong>
                          ${n?`<small class="muted">${t(n.name)}</small>`:``}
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
                        <span class="dot" style="background:${t(e.color)}"></span>
                        <div class="home-ov-main">
                          <strong>${t(e.title)}</strong>
                          ${e.subject?`<small class="muted">${t(e.subject)}</small>`:``}
                        </div>
                        <span class="badge home-ov-badge st-warn-badge">${t(e.reason)}</span>
                      </a>
                    `).join(``)}
              </div>
      </section>`:``}
    </div>
  `;let $=()=>{let t=a.querySelector(`#st-da-scroll`)?.scrollLeft||0;q(e,r,i,a,s);let n=a.querySelector(`#st-da-scroll`);n&&(n.scrollLeft=t)};a.querySelector(`#st-da-prev`)?.addEventListener(`click`,()=>{s.dailyOffset+=1,q(e,r,i,a,s)}),a.querySelector(`#st-da-next`)?.addEventListener(`click`,()=>{s.dailyOffset>0&&--s.dailyOffset,q(e,r,i,a,s)}),a.querySelector(`#st-da-today`)?.addEventListener(`click`,()=>{s.dailyOffset=0,q(e,r,i,a,s)}),a.querySelectorAll(`[data-st-da-toggle]`).forEach(e=>e.addEventListener(`click`,async()=>{let t=e.dataset.stDaToggle,r=e.dataset.date,i=e.dataset.done!==`1`;try{await c(t,r,i),s.dailyLogs=await n(),s.dailyLogMap=_(s.dailyLogs),$()}catch(e){T(`Errore: `+e.message)}})),a.querySelectorAll(`[data-st-da-edit]`).forEach(e=>e.addEventListener(`click`,()=>{s.editingDailyId=s.editingDailyId===e.dataset.stDaEdit?null:e.dataset.stDaEdit,$(),a.querySelector(`#st-da-edit-form input[name="title"]`)?.focus()})),a.querySelector(`#st-da-edit-cancel`)?.addEventListener(`click`,()=>{s.editingDailyId=null,$()}),a.querySelector(`#st-da-edit-form`)?.addEventListener(`submit`,async e=>{e.preventDefault();let t=e.target,n=t.elements.title.value.trim();if(!n)return;let r=[...t.querySelectorAll(`input[name="st_edit_days"]:checked`)].map(e=>Number(e.value));try{await f(t.dataset.id,{title:n,color:t.elements.color.value||`#7fd6a0`,days_of_week:r.length?r:[...S]}),s.editingDailyId=null,s.dailyActivities=await o(),$()}catch(e){T(`Errore: `+e.message)}})}export{K as renderStatistics};