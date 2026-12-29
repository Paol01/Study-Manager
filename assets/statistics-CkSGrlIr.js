import{$n as e,Bn as t,Ct as n,Gn as r,Hn as i,Kn as a,Pt as o,Q as s,Qn as c,Xn as l,Yn as u,bt as d,ct as f,dt as p,ir as m,jt as h,lt as g,nr as _,nt as v,qn as y,rt as b,tr as x,tt as S,xt as C,zn as w}from"./index-CKf_7Zfm.js";import{c as T,r as E,s as D}from"./calculations-DVm9LM0d.js";import{n as O}from"./scene-CnOH7x2a.js";import{l as k,t as A}from"./format-CLLtr3Xp.js";import{n as j}from"./confirm-CvY14wMW.js";var M=[{id:`day`,label:`Oggi`},{id:`week`,label:`Settimana`},{id:`month`,label:`Mese`},{id:`semester`,label:`Semestre`},{id:`year`,label:`Anno accademico`},{id:`all`,label:`Tutto`}];function N(){let e=new Date;return x(e.getFullYear(),e.getMonth(),e.getDate())}function P(e,t){let n=new Date(e);return n.setDate(n.getDate()+t),x(n.getFullYear(),n.getMonth(),n.getDate())}function F(t){return e(t.ended_at||t.started_at||t.created_at)}function I(e){if(!e)return`0 h`;let t=e/60;return t>=10?`${Math.round(t)} h`:`${t.toFixed(1).replace(/\.0$/,``)} h`}function L(e){let[,t,n]=e.split(`-`).map(Number);return`${n} ${c[t-1].slice(0,3).toLowerCase()}`}function R(e){if(!e.size)return{current:0,best:0};let t=N(),n=P(new Date,-1),r=0,i=e.has(t)?t:e.has(n)?n:null;if(i){let n=i===t?0:-1;for(;e.has(P(new Date,n));)r++,n--}let a=[...e].sort(),o=0,s=0,c=null;for(let e of a)c&&P(new Date(c+`T12:00:00`),1)===e?s++:s=1,s>o&&(o=s),c=e;return{current:r,best:o}}function z(e,t,n){let r=new Date,i=N(),a=P(r,-((r.getDay()+6)%7)),o=`${r.getFullYear()}-${String(r.getMonth()+1).padStart(2,`0`)}-01`;return e.filter(e=>{if(e.status!==`completed`)return!1;let r=F(e);return t===`day`?r===i:t===`week`?r>=a&&r<=i:t===`month`?r>=o&&r<=i:t===`semester`?!n.semesterSubjectIds.size||!(e.subject_id&&!n.semesterSubjectIds.has(e.subject_id)||n.semester?.starts_on&&r<n.semester.starts_on||n.semester?.ends_on&&r>n.semester.ends_on):t!==`year`||!(n.yearSubjectIds.size&&e.subject_id&&!n.yearSubjectIds.has(e.subject_id)||n.year?.starts_on&&r<n.year.starts_on||n.year?.ends_on&&r>n.year.ends_on)})}function B(t,n,r){let i=new Date,a=N(),o=P(i,-((i.getDay()+6)%7)),s=`${i.getFullYear()}-${String(i.getMonth()+1).padStart(2,`0`)}-01`;return t.filter(t=>{if(t.status!==`completed`)return!1;let i=e(t.completed_at||t.due_date);if(n===`day`)return i===a;if(n===`week`)return i>=o&&i<=a;if(n===`month`)return i>=s&&i<=a;if(n===`semester`&&r.semesterSubjectIds.size){let e=t.program_items?.subject_id;if(e&&!r.semesterSubjectIds.has(e))return!1}if(n===`year`&&r.yearSubjectIds.size){let e=t.program_items?.subject_id;if(e&&!r.yearSubjectIds.has(e))return!1}return!0})}function ee(e,t,n){if(!e.length&&!t.length&&!n.length)return null;let r=[];if(e.length){let t={not_started:0,in_progress:20,studied:55,to_consolidate:70,mastered:100},n=e.reduce((e,n)=>e+(t[n.status]??0),0)/e.length;r.push(n)}let i=t.filter(e=>e.comprehension_rating!=null);if(i.length){let e=i.reduce((e,t)=>e+t.comprehension_rating,0)/i.length*20;r.push(e)}let a=n.filter(e=>e.rating!=null);if(a.length){let e=a.reduce((e,t)=>e+t.rating,0)/a.length*20;r.push(e)}if(t.length){let e=t.filter(e=>(e.activity_types||[]).some(e=>[`Esercizi`,`Dimostrazioni`,`Riproduzione`].includes(e))).length,n=Math.min(100,Math.round(e/t.length*100));r.push(n)}return r.length?Math.round(r.reduce((e,t)=>e+t,0)/r.length):null}var V=[`dom`,`lun`,`mar`,`mer`,`gio`,`ven`,`sab`];function H(e){let t=(new Date(e+`T12:00:00`).getDay()+6)%7;return l(e,-t)}function te(e,t,n){let r=N(),i=e===`day`?n:t,a=new Map;for(let e of i){let t=F(e);a.set(t,(a.get(t)||0)+(e.duration_minutes||0))}let o=[...a.keys()].sort()[0]||r,s=(e,t)=>({label:`${V[new Date(e+`T12:00:00`).getDay()]} ${L(e)}`,shortLabel:t,minutes:a.get(e)||0,isCurrent:e===r,isFuture:e>r});if(e===`day`||e===`week`){let t=e===`day`?l(r,-6):H(r);return{title:e===`day`?`Ultimi 7 giorni`:`Questa settimana`,unit:`giorno`,bars:U(t,l(t,6)).map(e=>s(e,V[new Date(e+`T12:00:00`).getDay()]))}}if(e===`month`){let[e,t]=r.split(`-`).map(Number);return{title:`${c[t-1]} ${e}`,unit:`giorno`,bars:U(x(e,t-1,1),x(e,t-1,new Date(e,t,0).getDate())).map(e=>s(e,String(Number(e.slice(8,10)))))}}if(e===`all`){let e=new Date,[t,n]=o.split(`-`).map(Number),r=Math.max(6,(e.getFullYear()-t)*12+e.getMonth()-(n-1)+1);return{title:`Mese per mese`,unit:`mese`,bars:Array.from({length:r},(t,n)=>{let i=new Date(e.getFullYear(),e.getMonth()-(r-1-n),1),o=x(i.getFullYear(),i.getMonth(),1).slice(0,7),s=0;for(let[e,t]of a)e.startsWith(o)&&(s+=t);return{label:`${c[i.getMonth()]} ${i.getFullYear()}`,shortLabel:c[i.getMonth()].slice(0,3).toLowerCase(),minutes:s,isCurrent:n===r-1}})}}let u=l(H(r),-49),d=H(o),f=[];for(let e=d<u?d:u;e<=r;e=l(e,7)){let t=l(e,6),n=0;for(let[r,i]of a)r>=e&&r<=t&&(n+=i);f.push({label:`${L(e)} – ${L(t)}`,shortLabel:L(e),minutes:n,isCurrent:t>=r})}return{title:`Settimana per settimana`,unit:`settimana`,bars:f}}function ne({bars:e,unit:t},n){let r=t===`giorno`&&n||0,i=Math.max(r,...e.map(e=>e.minutes),60),a=[30,60,120,180,300,600,1200,1800,3e3,6e3].find(e=>i/e<=4)||Math.ceil(i/240)*60,o=Math.ceil(i/a)*a,s=Array.from({length:o/a+1},(e,t)=>t*a),c=Math.ceil(e.length/(t===`giorno`?16:10)),l=e.length<=8;return`
    <div class="st-chart" style="--n:${e.length}">
      <div class="st-plot">
        ${s.map(e=>`<span class="st-grid" style="bottom:${e/o*100}%"><i>${I(e)}</i></span>`).join(``)}
        ${r?`<span class="st-goal" style="bottom:${r/o*100}%"></span>`:``}
        <div class="st-bars">
          ${e.map((t,n)=>{let r=n<2?` tip-left`:n>=e.length-2?` tip-right`:``,i=`${t.label}: ${A(t.minutes)}`;return`
                <div class="st-bar${t.isCurrent?` is-current`:``}${t.isFuture?` is-future`:``}${r}"
                  ${t.isFuture?``:`tabindex="0" role="img" aria-label="${_(i)}" data-tip="${_(i)}"`}>
                  ${l&&t.minutes?`<span class="st-bar-val">${I(t.minutes)}</span>`:``}
                  <i style="height:${t.minutes/o*100}%"></i>
                </div>
              `}).join(``)}
        </div>
      </div>
      <div class="st-axis" aria-hidden="true">
        ${e.map((e,t)=>`<span class="${e.isCurrent?`is-current`:``}">${t%c===0?_(e.shortLabel):``}</span>`).join(``)}
      </div>
    </div>
  `}function re({bars:e,unit:t}){let n=t===`giorno`?0:Math.max(0,e.findIndex(e=>e.minutes>0)),r=e.slice(n).filter(e=>!e.isFuture),i=r.reduce((e,t)=>e+t.minutes,0);if(!i)return`Nessuna sessione registrata in questo intervallo.`;let a=r.reduce((e,t)=>t.minutes>e.minutes?t:e);return`Media ${A(Math.round(i/r.length))} per ${t} · Migliore: ${a.label} (${A(a.minutes)})`}function ie(e,t,n){let r=N(),i,a,o;if(e===`day`)i=a=l(r,-1),o=`ieri`;else if(e===`week`)i=l(H(r),-7),a=l(r,-7),o=`alla settimana scorsa`;else if(e===`month`){let[e,t,n]=r.split(`-`).map(Number),s=new Date(e,t-2,1),c=new Date(e,t-1,0).getDate();i=x(s.getFullYear(),s.getMonth(),1),a=x(s.getFullYear(),s.getMonth(),Math.min(n,c)),o=`al mese scorso`}else return null;let s=n.filter(e=>F(e)>=i&&F(e)<=a).reduce((e,t)=>e+(t.duration_minutes||0),0),c=t-s,u=i===a?L(i):`${L(i)} – ${L(a)}`;return{up:c>0,text:c?`${c>0?`▲`:`▼`} ${A(Math.abs(c))} in ${c>0?`più`:`meno`} rispetto ${e===`day`?`a `:``}${o}`:`Come ${e===`day`?`ieri`:e===`week`?`la settimana scorsa`:`il mese scorso`}`,title:`Confronto con ${u}: ${A(s)}`}}function U(e,t){if(!e||!t||e>t)return[];let n=[],r=e,i=400;for(;r<=t&&i-->0;)n.push(r),r=l(r,1);return n}function W(e,t,n){let r=0,i=!1;for(let o=0;o<365;o++){let s=l(n,-o),c=a(e,s);if(y(t,e.id,s))r++,i=!0;else if(c){if(o===0&&!i)continue;break}}return r}function G(e){let t=N(),n=e.dailyOffset||0;if(e.period===`day`)return[l(t,-n)];if(e.period===`week`){let e=l(t,-n*7);return U(l(e,-6),e)}if(e.period===`month`){let e=new Date,r=new Date(e.getFullYear(),e.getMonth()-n,1),i=r.getFullYear(),a=r.getMonth(),o=x(i,a,1),s=x(i,a+1,0);return U(o,n===0&&t<s?t:s)}let r=l(t,-n*14);return U(l(r,-13),r)}function K(t,n,r){let i=N();if(t.period===`day`||t.period===`week`||t.period===`month`)return r;if(t.period===`semester`)return U(n.semester?.starts_on||l(i,-89),n.semester?.ends_on&&n.semester.ends_on<i?n.semester.ends_on:i);if(t.period===`year`)return U(n.year?.starts_on||l(i,-179),n.year?.ends_on&&n.year.ends_on<i?n.year.ends_on:i);let a=[...t.dailyLogs.map(e=>String(e.log_date).slice(0,10)),...t.dailyActivities.map(t=>e(t.created_at))].filter(Boolean),o=a.length?a.sort()[0]:l(i,-29),s=l(i,-364);return U(o<s?s:o,i)}function ae(e,n){if(!e.dailyActivities.filter(e=>e.is_active!==!1).length&&!e.dailyActivities.length)return`
      <section class="card st-da-card">
        <div class="home-ov-head">
          <h2>Attività giornaliere</h2>
          <a href="#attivita-giornaliere" class="home-ov-link">Configura attività ›</a>
        </div>
        <p class="muted st-empty">Nessuna attività giornaliera configurata. Aggiungine una nella sezione <a href="#attivita-giornaliere">Attività giornaliere</a> per tracciarne lo svolgimento giorno per giorno.</p>
      </section>
    `;let i=N(),o=G(e),s=K(e,n,o),c=e.dailyActivities.filter(t=>t.is_active!==!1||o.some(n=>y(e.dailyLogMap,t.id,n))),l=0,d=0,f=new Map;for(let t of c){let n=0,r=0;for(let i of s)a(t,i)&&n++,y(e.dailyLogMap,t.id,i)&&r++;l+=n,d+=r;let o=n>0?Math.min(100,Math.round(r/n*100)):r>0?100:0,c=W(t,e.dailyLogMap,i);f.set(t.id,{sched:n,done:r,pct:o,streak:c})}let p=l>0?Math.round(d/l*100):0,m=o.length===1?L(o[0]):`${L(o[0])} – ${L(o[o.length-1])}`,h=e.editingDailyId?e.dailyActivities.find(t=>t.id===e.editingDailyId):null;return`
    <section class="card st-da-card">
      <div class="st-da-head">
        <div>
          <h2>Attività giornaliere</h2>
          <p class="muted st-da-sub">
            ${d}/${l} svolte nel periodo (${p}%) · Clicca sulle celle per spuntare giorno per giorno
          </p>
        </div>
        <div class="st-da-nav">
          <button type="button" class="ghost day-mini-btn" id="st-da-prev" title="Periodo precedente">‹</button>
          <span class="muted st-da-range">${_(m)}</span>
          <button type="button" class="ghost day-mini-btn" id="st-da-next" ${e.dailyOffset<=0?`disabled`:``} title="Periodo successivo">›</button>
          ${e.dailyOffset>0?`<button type="button" class="ghost day-mini-btn" id="st-da-today">Oggi</button>`:``}
          <a href="#attivita-giornaliere" class="home-ov-link">Gestisci ›</a>
        </div>
      </div>

      ${h?`<form id="st-da-edit-form" class="da-manage-card da-edit-form stack" data-id="${h.id}">
              <div class="row">
                <input type="color" name="color" value="${_(h.color||`#7fd6a0`)}" class="da-color-inp" aria-label="Colore" />
                <input type="text" name="title" value="${_(h.title)}" required aria-label="Nome attività" />
              </div>
              <div class="da-days-row">
                <span class="muted da-days-lbl">Giorni:</span>
                <div class="da-days-picker">
                  ${t.map((e,t)=>`
                      <label class="da-day-pill">
                        <input type="checkbox" name="st_edit_days" value="${t}" ${u(h.days_of_week).includes(t)?`checked`:``} />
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
              ${o.map(e=>{let t=V[new Date(e+`T12:00:00`).getDay()],n=Number(e.slice(8,10));return`<th class="${e===i?`is-today`:``}" title="${_(L(e))}">
                    <span>${t}</span>
                    <strong>${n}</strong>
                  </th>`}).join(``)}
              <th class="st-da-num">Svolte</th>
              <th class="st-da-num">%</th>
              <th class="st-da-num">Serie</th>
            </tr>
          </thead>
          <tbody>
            ${c.map(t=>{let n=f.get(t.id);return`
                  <tr>
                    <th class="st-da-sticky">
                      <div class="st-da-act-cell">
                        <span class="dot" style="background:${_(t.color||`#7fd6a0`)}"></span>
                        <span class="st-da-act-name" title="${_(t.title)} (${_(r(t.days_of_week))})">${_(t.title)}</span>
                        <button type="button" class="ghost st-da-edit-btn" data-st-da-edit="${t.id}" title="Modifica attività" aria-label="Modifica ${_(t.title)}">✎</button>
                      </div>
                    </th>
                    ${o.map(n=>{let r=y(e.dailyLogMap,t.id,n),o=a(t,n);return`
                          <td class="${n===i?`is-today`:``}">
                            <button
                              type="button"
                              class="st-da-cell${r?` done`:``}${o?``:` unsched`}"
                              style="--c:${_(t.color||`#7fd6a0`)}"
                              data-st-da-toggle="${t.id}"
                              data-date="${n}"
                              data-done="${r?`1`:`0`}"
                              title="${_(t.title)} · ${L(n)} · ${r?`Completata`:o?`Da completare`:`Non prevista`}"
                              aria-pressed="${r}"
                            >${r?`✓`:o?``:`·`}</button>
                          </td>
                        `}).join(``)}
                    <td class="st-da-num">${n.done}/${n.sched}</td>
                    <td class="st-da-num"><span class="st-da-pct" style="color:${D(n.pct)}">${n.pct}%</span></td>
                    <td class="st-da-num">${n.streak} g</td>
                  </tr>
                `}).join(``)}
          </tbody>
          <tfoot>
            <tr>
              <th class="st-da-sticky">Totale giorno</th>
              ${o.map(t=>{let n=c.filter(e=>a(e,t)).length,r=c.filter(n=>y(e.dailyLogMap,n.id,t)).length;return`<td class="st-da-foot-cell${t===i?` is-today`:``}">${r}/${n}</td>`}).join(``)}
              <td class="st-da-num">${d}/${l}</td>
              <td class="st-da-num">${p}%</td>
              <td class="st-da-num">—</td>
            </tr>
          </tfoot>
        </table>
      </div>
    </section>
  `}async function q(e){e.innerHTML=`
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
  `;let t=e.querySelector(`#st-status`),r=e.querySelector(`#st-context`),a=e.querySelector(`#st-periods-slot`),o=e.querySelector(`#st-body`);try{let{data:{session:e}}=await m.auth.getSession(),c=e?.user?.id,[l,u,h,_,y,x,w,T,E]=await Promise.all([S(),b(),v(),n().catch(()=>[]),p().catch(()=>[]),d().catch(()=>[]),f().catch(()=>[]),g().catch(()=>[]),c?s(c).catch(()=>null):Promise.resolve(null)]),D=l.find(e=>e.is_current)||l[0]||null,O=D?await C(D.id):[],A=O[0]||null,j=new Set(u.filter(e=>e.semester_id===A?.id).map(e=>e.id)),M=new Set(O.map(e=>e.id));J(t,r,a,o,{period:`week`,years:l,currentYear:D,semesters:O,currentSemester:A,semesterSubjectIds:j,yearSubjectIds:new Set(u.filter(e=>M.has(e.semester_id)).map(e=>e.id)),subjects:u,items:h,sessions:k(_,y,u),reviews:x,dailyActivities:w,dailyLogs:T,dailyLogMap:i(T),dailyOffset:0,editingDailyId:null,dailyGoalMinutes:E?.daily_goal_minutes??180})}catch(e){t.textContent=`Errore: `+e.message}}function J(e,t,n,r,a){O(`statistiche`,a);let s={year:a.currentYear,semester:a.currentSemester,semesterSubjectIds:a.semesterSubjectIds,yearSubjectIds:a.yearSubjectIds},c=z(a.sessions,a.period,s),l=B(a.reviews,a.period,s),u=a.sessions.filter(e=>e.status===`completed`),d=c.reduce((e,t)=>e+(t.duration_minutes||0),0),p=c.filter(e=>!e.from_plan),m=p.reduce((e,t)=>e+(t.duration_minutes||0),0),v=N(),y=a.reviews.filter(e=>e.status===`pending`&&e.due_date===v).length,b=new Set(c.map(F)),x=R(new Set(u.map(F))),S=a.period===`semester`&&a.semesterSubjectIds.size?a.subjects.filter(e=>a.semesterSubjectIds.has(e.id)):a.period===`year`&&a.yearSubjectIds.size?a.subjects.filter(e=>a.yearSubjectIds.has(e.id)):a.subjects,C=c.filter(e=>e.comprehension_rating!=null),D=C.length?(C.reduce((e,t)=>e+t.comprehension_rating,0)/C.length).toFixed(1):`—`;e.textContent=`${M.find(e=>e.id===a.period)?.label||``} · ${p.length} sessioni · ${A(d)}`;let k=[];a.currentYear?.label&&k.push(`Anno ${a.currentYear.label}`),a.currentSemester?.name&&k.push(a.currentSemester.name),t.textContent=k.length?`• ${k.join(` · `)}`:``,n.innerHTML=`
    <div class="bento-nav-pill st-periods" role="group" aria-label="Periodo">
      ${M.map(e=>`<button type="button" class="bento-nav-item st-period-btn${e.id===a.period?` active`:``}" data-period="${e.id}">${e.label}</button>`).join(``)}
    </div>
  `,n.querySelectorAll(`[data-period]`).forEach(i=>i.addEventListener(`click`,()=>{a.period=i.dataset.period,a.dailyOffset=0,J(e,t,n,r,a)}));let P=new Map,I=0;for(let e of c)e.subject_id?P.set(e.subject_id,(P.get(e.subject_id)||0)+(e.duration_minutes||0)):I+=e.duration_minutes||0;let L=[...S].sort((e,t)=>(P.get(t.id)||0)-(P.get(e.id)||0)),V=new Map;for(let e of c)for(let t of e.activity_types||[]){let n=V.get(t)||{mins:0,count:0};V.set(t,{mins:n.mins+(e.duration_minutes||0),count:n.count+1})}let H=[...V.entries()].sort((e,t)=>t[1].mins-e[1].mins),U=Math.max(...H.map(([,e])=>e.mins),1),W=te(a.period,c,u),G=ie(a.period,d,u),K=new Set(u.flatMap(e=>(e.session_items||[]).map(e=>e.program_item_id))),q=new Map(a.subjects.map(e=>[e.id,e])),Y=a.items.filter(e=>(e.status===`not_started`||e.status===`in_progress`)&&!K.has(e.id)&&(!S.length||S.some(t=>t.id===e.subject_id))).sort((e,t)=>(t.status===`in_progress`)-(e.status===`in_progress`)),X=new Map;for(let e of u)for(let t of e.session_items||[]){let n=t.rating??e.comprehension_rating;if(n!=null&&n<=2&&t.program_items?.title){let r=e.subject_id||``;X.set(t.program_item_id,{title:t.program_items.title,subject:e.subjects?.name||q.get(r)?.name||``,subjectId:r,color:e.subjects?.color||q.get(r)?.color||`#ff6b5e`,reason:`Comprensione ${n}/5`})}}for(let e of a.reviews)if(e.status===`completed`&&e.rating!=null&&e.rating<=2&&e.program_items?.title){let t=e.program_items?.subject_id||``;X.set(e.program_item_id,{title:e.program_items.title,subject:e.program_items.subjects?.name||q.get(t)?.name||``,subjectId:t,color:e.program_items.subjects?.color||q.get(t)?.color||`#ff6b5e`,reason:`Ripasso ${e.rating}/5`})}let Z=[...X.values()],oe=D===`—`?0:Math.round(Number(D)/5*100),Q=a.period===`day`&&a.dailyGoalMinutes>0?Math.min(100,Math.round(d/a.dailyGoalMinutes*100)):null;r.innerHTML=`
    <div class="st-kpis">
      <div class="card st-kpi">
        <div class="st-kpi-head">
          <span class="muted">Ore di studio</span>
          <span class="badge">${p.length} sessioni</span>
        </div>
        <strong>${A(d)}</strong>
        ${Q==null?``:`<div class="bento-progress-track"><div class="bento-progress-fill" style="width:${Q}%"></div></div>
               <small class="muted">${Q}% dell'obiettivo (${A(a.dailyGoalMinutes)})</small>`}
        ${G?`<small class="${G.up?`st-up`:`muted`}" title="${_(G.title)}">${_(G.text)}</small>`:`<small class="muted">${p.length?`In media ${A(Math.round(m/p.length))} a sessione`:`Nessuna sessione nel periodo`}</small>`}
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
        <strong>${l.length} svolti</strong>
        <small class="muted">${y} da fare oggi</small>
      </div>

      <div class="card st-kpi">
        <div class="st-kpi-head">
          <span class="muted">Comprensione media</span>
          <span class="badge">${C.length} valutazioni</span>
        </div>
        <strong>${D===`—`?`—`:`${D}/5`}</strong>
        <div class="bento-progress-track"><div class="bento-progress-fill" style="width:${oe}%"></div></div>
      </div>
    </div>

    <div class="st-charts-row">
      <section class="card st-panel">
        <div class="home-ov-head">
          <h2>Ore di studio · ${_(W.title)}</h2>
          ${W.unit===`giorno`&&a.dailyGoalMinutes?`<span class="st-goal-key muted">Obiettivo ${A(a.dailyGoalMinutes)} al giorno</span>`:``}
        </div>
        <p class="muted st-panel-desc">${_(re(W))}</p>
        ${ne(W,a.dailyGoalMinutes)}
      </section>

      <section class="card st-panel">
        <div class="home-ov-head">
          <h2>Tipologia di attività</h2>
          <a href="#sessioni" class="home-ov-link">Sessioni ›</a>
        </div>
        ${H.length?`<div class="st-bars-list">
                ${H.map(([e,t])=>{let n=Math.round(t.mins/U*100);return`
                      <div class="st-hrow st-hrow-tile">
                        <span class="st-hlabel" title="${_(e)}">${_(e)}</span>
                        <span class="badge">${t.count}</span>
                        <div class="pb"><i style="width:${n}%;background:var(--home-accent)"></i></div>
                        <span class="st-hval">${A(t.mins)}</span>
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
      ${S.length?`<div class="st-prep-grid">
              ${L.map(e=>{let t=a.items.filter(t=>t.subject_id===e.id),n=T(E(t)),r=ee(t,u.filter(t=>t.subject_id===e.id&&!t.from_plan),a.reviews.filter(t=>t.status===`completed`&&t.program_items?.subject_id===e.id)),i=P.get(e.id)||0,o=d?Math.round(i/d*100):0;return`
                    <div class="st-prep-card" style="--c:${_(e.color)}">
                      <div class="st-prep-head">
                        <a href="#programma/${e.id}" class="st-prep-link" title="${_(e.name)}">${_(e.name)}</a>
                        <span class="st-prep-hours"><strong>${A(i)}</strong>${i?` <small class="muted">${o}% del tempo</small>`:``}</span>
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
      ${I?`<p class="muted st-empty">Sessioni libere, senza materia: ${A(I)}</p>`:``}
    </section>

    ${ae(a,s)}

    <div class="${Z.length?`st-two-col`:``}">
      <section class="card st-panel">
        <div class="home-ov-head">
          <h2>Argomenti trascurati</h2>
          <span class="badge">${Y.length>8?`8 di ${Y.length}`:Y.length}</span>
        </div>
        <p class="muted st-panel-desc">Non iniziati o in corso, senza nessuna sessione di studio collegata.${Z.length?``:` Nessun argomento difficile segnalato (valutazioni fino a 2 su 5).`}</p>
        ${Y.length?`<div class="st-focus-grid">
                ${Y.slice(0,8).map(e=>{let t=q.get(e.subject_id),n=e.status===`in_progress`?`In corso`:`Non iniziato`;return`
                      <a href="#programma/${e.subject_id}" class="home-ov-item st-focus-item">
                        <span class="dot" style="background:${_(t?.color||`var(--home-accent)`)}"></span>
                        <div class="home-ov-main">
                          <strong>${_(e.title)}</strong>
                          ${t?`<small class="muted">${_(t.name)}</small>`:``}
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
                        <span class="dot" style="background:${_(e.color)}"></span>
                        <div class="home-ov-main">
                          <strong>${_(e.title)}</strong>
                          ${e.subject?`<small class="muted">${_(e.subject)}</small>`:``}
                        </div>
                        <span class="badge home-ov-badge st-warn-badge">${_(e.reason)}</span>
                      </a>
                    `).join(``)}
              </div>
      </section>`:``}
    </div>
  `;let $=()=>{let i=r.querySelector(`#st-da-scroll`)?.scrollLeft||0;J(e,t,n,r,a);let o=r.querySelector(`#st-da-scroll`);o&&(o.scrollLeft=i)};r.querySelector(`#st-da-prev`)?.addEventListener(`click`,()=>{a.dailyOffset+=1,J(e,t,n,r,a)}),r.querySelector(`#st-da-next`)?.addEventListener(`click`,()=>{a.dailyOffset>0&&--a.dailyOffset,J(e,t,n,r,a)}),r.querySelector(`#st-da-today`)?.addEventListener(`click`,()=>{a.dailyOffset=0,J(e,t,n,r,a)}),r.querySelectorAll(`[data-st-da-toggle]`).forEach(e=>e.addEventListener(`click`,async()=>{let t=e.dataset.stDaToggle,n=e.dataset.date,r=e.dataset.done!==`1`;try{await h(t,n,r),a.dailyLogs=await g(),a.dailyLogMap=i(a.dailyLogs),$()}catch(e){j(`Errore: `+e.message)}})),r.querySelectorAll(`[data-st-da-edit]`).forEach(e=>e.addEventListener(`click`,()=>{a.editingDailyId=a.editingDailyId===e.dataset.stDaEdit?null:e.dataset.stDaEdit,$(),r.querySelector(`#st-da-edit-form input[name="title"]`)?.focus()})),r.querySelector(`#st-da-edit-cancel`)?.addEventListener(`click`,()=>{a.editingDailyId=null,$()}),r.querySelector(`#st-da-edit-form`)?.addEventListener(`submit`,async e=>{e.preventDefault();let t=e.target,n=t.elements.title.value.trim();if(!n)return;let r=[...t.querySelectorAll(`input[name="st_edit_days"]:checked`)].map(e=>Number(e.value));try{await o(t.dataset.id,{title:n,color:t.elements.color.value||`#7fd6a0`,days_of_week:r.length?r:[...w]}),a.editingDailyId=null,a.dailyActivities=await f(),$()}catch(e){j(`Errore: `+e.message)}})}export{q as renderStatistics};