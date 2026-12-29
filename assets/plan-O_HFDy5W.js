import{$t as e,An as t,Cn as n,Dt as r,Et as i,Ft as a,Ln as o,Nn as s,Qn as c,Qt as l,Rn as u,Sn as d,X as f,Zn as p,_n as m,dn as h,en as g,fn as _,gt as ee,it as te,jn as v,mn as y,nt as ne,on as re,rr as b,rt as ie,st as ae,ut as oe,vt as se,yn as ce,zn as le}from"./index-DvzCA3UF.js";import{t as ue}from"./confirm-CGFEXS7W.js";import{n as de}from"./scene-CnOH7x2a.js";import{C as fe,D as pe,E as me,T as he,a as ge,b as _e,c as ve,j as ye,l as be,m as xe,p as x,r as Se,s as S,u as Ce,w as we,x as Te}from"./state-D_tFTjNh.js";import{n as Ee}from"./obsidian-CnmXyIRf.js";import{C,L as De,N as w,a as T,b as E,i as D,n as O,r as k,t as A,v as j,x as M,y as N,z as Oe}from"./program-links-F8RLCiVb.js";import{a as ke,i as P,t as Ae}from"./timetable-BP10pQqF.js";import{n as je,r as Me,t as Ne}from"./outcome-BZuRLG4G.js";import{n as F,t as I}from"./format-CAvMsMzz.js";import{i as Pe,l as L,n as Fe,o as Ie,r as R,t as Le}from"./did-B-zt2W9h.js";import{n as Re,t as ze}from"./review-BDk0u0DE.js";var Be={teoria:`Le lezioni da riguardare e riscrivere`,esercizi:`Esercizi, codice, quesiti e domande di teoria`,ripassi:`Ripasso della teoria, memorizzazione e flashcard`},Ve=`sm-obiettivi`,He=()=>(localStorage.getItem(Ve)??(innerWidth>640?`aperto`:`chiuso`))===`aperto`,Ue=700,z=e=>`${[1,8,11].includes(e)||e>=80&&e<90?`all’`:`al `}${e}%`;function We(e,t,n){return t===e?`ci arrivi`:n?`con le tue ore ${t}%`:`arrivi ${z(t)}`}function Ge(e,t,n,r,i,a){return`
    <label class="pl-goal-bar" title="${Be[n]}">
      <span class="pl-goal-name">${o[n]}</span>
      <input type="range" min="0" max="100" step="5" value="${r}" data-goal="${n}" data-of-exam="${e.id}"
        style="--goal:${r/100};--reach:${i/100}" aria-label="${o[n]} di ${t}: quanto vuoi preparare" aria-valuetext="${r}%" />
      <span class="pl-goal-text"><strong>${r}%</strong> <span class="muted">${We(r,i,a)}</span></span>
    </label>`}function Ke(e,{nameOf:t,colorOf:r}){let i=n(e.exams,e.today).filter(t=>e.rest.reach.has(t.subjectId)).map(t=>({...t,exam:e.exams.find(e=>e.subject_id===t.subjectId&&!e.plan_excluded&&e.status!==`passed`)})).filter(t=>t.exam&&Object.values(e.rest.reach.get(t.subjectId)).some(e=>e!==null));return i.length?`
    <details class="card pl-goals" ${He()?`open`:``}>
      <summary><h2>Quanto vuoi preparare</h2></summary>
      <p class="muted">Trascina le barre fino al tuo obiettivo. La parte piena è dove arrivi con le tue ore, contando quello che hai già fatto; quello che manca va nel riquadro «Per arrivare al tuo obiettivo». Se abbassi una barra si tolgono per primi gli argomenti che escono di rado.</p>
      ${i.map(({exam:n,goals:i,subjectId:a})=>{let s=e.rest.reach.get(a),{missingTheory:c,missingPhases:l,shares:u}=e.rest,d={teoria:c.get(a)>0,esercizi:u.get(a)<100,ripassi:l.get(a)>0},f=b(t(a));return`
            <div class="pl-goal-exam" role="group" aria-label="${f}" style="${r(a)}">
              <h3>${f}</h3>
              ${Object.keys(o).filter(e=>s[e]!==null).map(e=>Ge(n,f,e,i[e],s[e],d[e])).join(``)}
            </div>`}).join(``)}
    </details>`:``}function qe(e,t,n){let r=e.querySelector(`.pl-goals`);if(!r)return;r.addEventListener(`toggle`,()=>localStorage.setItem(Ve,r.open?`aperto`:`chiuso`));let i=null,a=new Map,o=()=>{if(!a.size)return;let t=[...a];a.clear();let{goal:r,ofExam:i}=document.activeElement?.dataset||{};n(t,()=>r&&e.querySelector(`[data-goal="${r}"][data-of-exam="${i}"]`)?.focus({preventScroll:!0}))},s=()=>{clearTimeout(i),i=setTimeout(o,Ue)};r.querySelectorAll(`[data-goal]`).forEach(e=>{e.addEventListener(`pointerdown`,()=>clearTimeout(i)),e.addEventListener(`input`,()=>{clearTimeout(i);let t=Number(e.value);e.style.setProperty(`--goal`,t/100),e.setAttribute(`aria-valuetext`,`${t}%`);let n=e.parentElement.querySelector(`.pl-goal-text`);n.querySelector(`strong`).textContent=`${t}%`,n.querySelector(`.muted`).textContent=``}),e.addEventListener(`change`,()=>{let n=e.dataset.ofExam,r=u(t.exams.find(e=>e.id===n).plan_goals);a.set(n,{...r,...a.get(n),[e.dataset.goal]:Number(e.value)}),s()}),e.addEventListener(`pointerup`,()=>a.size&&s())})}var Je=new Set([`finale`,`correzione`]),Ye=new Set([`ripasso`,`rifai`]),B=e=>new Date(e+`T12:00:00`).toLocaleDateString(`it-IT`,{weekday:`long`,day:`numeric`,month:`long`});function Xe(e,t,r){let i=n(e.exams,e.today),a=i.find(e=>e.subjectId===t.subject_id);if(!a)return[];let o=new Set(i.flatMap(e=>[e.date,p(e.date,-1)])),s=t.type===`simulazione`,c=s||Ye.has(t.type)?p(e.today,1):e.today,l=[];for(let t=c;t<p(a.date,-1);t=p(t,1))t!==r&&!o.has(t)&&e.schedule.studyMinutesOn(t)&&(!s||h(e.schedule.blocksOn(t)))&&l.push(t);return l}var Ze=(e,t)=>`${e}|${t.type}|${t.start}|${t.note_ids[0]}`;function Qe(e,t,n){let r=t.find(e=>!e.done);if(!r||r.fresh||Je.has(r.type))return``;let i=n===e.today;if(i&&!r.id)return``;let a=Ze(n,r);if(r.type===`mescolate`)return i?`<button type="button" class="pl-link pl-move-open" data-not-today="${b(a)}">Non oggi</button>`:``;let o=e.moving===a,s=`<button type="button" class="pl-link pl-move-open" data-move="${b(a)}" aria-expanded="${o}">Sposta</button>`;if(!o)return s;let c=Xe(e,r,n);return`
    ${s}
    <div class="pl-move">
      ${i&&r.type!==`simulazione`?`<button type="button" class="ghost" data-not-today="${b(a)}">Non oggi</button>`:``}
      ${c.length?`<label>${i?`oppure`:`Fallo`} <select data-move-day aria-label="Giorno">${c.map(t=>`<option value="${t}">${t===e.today?`oggi`:B(t)}</option>`).join(``)}</select></label>
             <button type="button" class="ghost" data-move-to="${b(a)}">Sposta qui</button>`:`<span class="muted">Non ci sono altri giorni liberi prima dell’esame.</span>`}
      ${$e(e,t,n)}
    </div>`}function $e(e,t,n){let r=new Set(t.flatMap(e=>e.note_ids)),i=n===e.today?e.planDay.items:e.rest.days.find(e=>e.day===n)?.items||[],a=C(i.filter(e=>!e.done&&(e.type===`teoria`||y(e.type)))).filter(e=>!e.some(e=>t.includes(e))&&e.some(e=>r.has(e.note_ids[0])));return!(t[0].type===`teoria`||y(t[0].type))||!a.length?``:`<span class="muted">Con questa si spostano anche: ${a.map(t=>b(T(e,t))).join(` · `)}, che stanno nelle stesse note.</span>`}function et(e,t){let n=(e.planDay?.items||[]).filter(e=>!e.done),r=new Map;for(let{noteId:e,title:i}of t){let t=n.find(t=>t.note_ids[0]===e&&t.topics?.some(e=>e.title===i)),a=t?`oggi alle ${j(t.start)}`:`fra le cose in più di oggi, perché le ore di studio sono finite`;r.set(a,[...r.get(a)||[],`«${b(i)}»`])}return`${[...r].map(([e,t])=>`${t.join(`, `)}: ${e}`).join(`; `)}.`}function tt(e,{item:t,title:n,day:r,topics:i,span:a}){if(a)return`«${b(n)}»: oggi dalle ${j(a.start)} alle ${j(a.end)}.`;if(i?.length)return[et(e,i),t&&tt(e,{item:t,title:n,day:r})].filter(Boolean).join(` `);let o=`«${b(n)}»`,s=e=>!e.done&&e.type===t.type&&e.note_ids.some(e=>t.note_ids.includes(e));if(t.type===`mescolate`)return`Per oggi niente carte mescolate.`;if(r===e.today){let t=e.planDay?.items.find(s);return t?`${o}: oggi alle ${j(t.start)}.`:`${o}: aggiunto a oggi fra le cose in più, perché le ore di studio sono finite.`}let c=e.rest.days.find(e=>(!r||e.day>=r)&&e.items.some(s));return c?!r||c.day===r?`${o}: ${r?`spostato a`:`non è più oggi, torna`} ${B(c.day)}.`:`${o}: ${B(r)} non c’è più posto, quindi si fa ${B(c.day)}.`:`${o}: non è più nel piano, perché non c’è posto prima dell’esame.`}function nt(e){return e.moved?`
    <p class="card pl-moved" role="status"><span>${tt(e,e.moved)} Il resto del piano si è riordinato.</span>
      ${e.moved.before?`<button type="button" class="ghost" data-undo-move>Annulla</button>`:``}</p>`:``}function rt(e,t,{save:n,redraw:r}){let i=(t,n)=>e.querySelectorAll(t).forEach(e=>e.addEventListener(`click`,()=>n(e))),a=e=>{let n=e.split(`|`)[0],r=n===t.today?t.planDay.items:t.rest.days.find(e=>e.day===n).items,i=r.find(t=>Ze(n,t)===e);return C(r.filter(e=>!e.done)).find(e=>e.includes(i))},o=(e,r)=>{let i=a(e),o={...i[0],note_ids:[...new Set(i.flatMap(e=>e.note_ids))]},s=T(t,i);t.moving=null,t.moved=null,n(async()=>{let e=me(t),n=[];if(r===t.today)for(let e of o.note_ids)n=[...n,...await Se(t,m(t.notes,o,e))];else n=await ve(t,o,r);t.moved={item:o,title:s,day:r,before:n,timed:e}})};i(`[data-move]`,n=>{t.moving=t.moving===n.dataset.move?null:n.dataset.move,r(),e.querySelector(`[data-move="${CSS.escape(n.dataset.move)}"]`)?.focus()}),i(`[data-not-today]`,e=>o(e.dataset.notToday,null)),i(`[data-move-to]`,t=>o(t.dataset.moveTo,e.querySelector(`[data-move-day]`).value)),i(`[data-undo-move]`,()=>{let{before:e,timed:r}=t.moved;t.moved=null,n(()=>pe(t,e,r))})}var it=e=>e.toLocaleString(`it-IT`,{maximumFractionDigits:2}),at=({score:e,max:t})=>`${it(e)}/${it(t)}`,ot=(e,t)=>e.notes.filter(e=>e.subject_id===t&&e.result).sort((e,t)=>e.result.day.localeCompare(t.result.day)||e.position-t.position);function st(e,t){let n=ot(e,t);return n.length?`<p class="pl-meta">Simulazioni: ${n.map(e=>at(e.result)).join(`, `)}</p>`:``}function ct(e){let t=ce(e.notes).filter(t=>!e.askLater.has(t.id)),n=e.notes.find(t=>t.id===e.editResult);return(n?[n]:t).map(t=>lt(e,t)).join(``)}function lt(e,t){let{name:n,color:r}=e.subjects.get(t.subject_id)||{name:`Materia`,color:`#888`},i=t.result?.max??ot(e,t.subject_id).at(-1)?.result.max??``,a=e.notes.filter(e=>e.subject_id===t.subject_id&&e.kind===`teoria`);return`
    <form class="card pl-result" data-result="${t.id}" style="--subj:${b(r||`#888`)}">
      <h2>Com’è andata ${b(t.title)}?</h2>
      <p class="muted">${b(n)}</p>
      <div class="pl-score">
        <label>Punti <input name="score" type="number" min="0" step="any" inputmode="decimal" required value="${t.result?.score??``}" /></label>
        <label>su <input name="max" type="number" min="1" step="any" inputmode="decimal" required value="${i}" /></label>
      </div>
      ${a.length?`<fieldset>
               <legend>Su quali argomenti hai perso punti?</legend>
               <p class="muted">Tornano nel piano con più tempo, esercizi compresi. Se è andato tutto bene, non spuntare niente.</p>
               <ul>${a.map(e=>`<li><label><input type="checkbox" name="weak" value="${e.id}" ${t.result?.weak.includes(e.id)?`checked`:``} /><span>${b(e.title)}</span></label></li>`).join(``)}</ul>
             </fieldset>`:``}
      <div class="pl-result-actions">
        <button type="submit">Salva</button>
        <button type="button" class="ghost" data-result-later>${t.result?`Annulla`:`Più tardi`}</button>
      </div>
    </form>`}function ut(e,t,{save:n,redraw:r}){e.querySelectorAll(`[data-result]`).forEach(e=>{let i=t.notes.find(t=>t.id===e.dataset.result);e.max.addEventListener(`input`,()=>e.score.setCustomValidity(``)),e.score.addEventListener(`input`,()=>e.score.setCustomValidity(``)),e.addEventListener(`submit`,r=>{r.preventDefault();let a=new FormData(e),o={score:Number(a.get(`score`)),max:Number(a.get(`max`)),weak:a.getAll(`weak`)};if(o.score>o.max)return e.score.setCustomValidity(`I punti superano il massimo.`),e.score.reportValidity();n(async()=>{await Te(t,i,o),t.editResult=null})}),e.querySelector(`[data-result-later]`).addEventListener(`click`,()=>{t.askLater.add(i.id),t.editResult=null,r()})}),e.querySelectorAll(`[data-edit-result]`).forEach(n=>n.addEventListener(`click`,()=>{t.editResult=n.dataset.editResult,r(),e.querySelector(`[data-result]`)?.scrollIntoView({block:`center`})}))}var dt=[[`today`,`Oggi`],[`calendar`,`Calendario`],[`notes`,`Argomenti`]],ft=6,V=(e,t)=>new Date(e+`T12:00:00`).toLocaleDateString(`it-IT`,t),H=e=>V(e,{weekday:`long`,day:`numeric`,month:`long`}),U=e=>V(e,{day:`numeric`,month:`short`});async function pt(e){e.innerHTML=`
    <main class="pl-page">
      <div class="bento-grid">
        <section class="card bento-hero">
          <div class="bento-hero-inner">
            <div class="bento-hero-left">
              <div class="bento-date-badge st-hero-badge">Piano</div>
              <div class="bento-hero-sub"><span id="pl-status" class="muted">Caricamento…</span></div>
            </div>
          </div>
        </section>
        <div id="pl-body"></div>
      </div>
    </main>
  `;let t=e.querySelector(`#pl-status`),n=e.querySelector(`#pl-body`);try{let e=c(),[a,o,s,l,u,d,m,h,g]=await Promise.all([ee(),oe(),ie(),te(),r(),i(),f(e),ne(),ae()]),_=await se([...new Set(a.map(e=>e.subject_id))]);if(!n.isConnected)return;let v=await Ce({today:e,notes:a,exams:o,subjects:new Map(s.map(e=>[e.id,e])),schedule:Ae({blocks:l,plan:u,days:d,events:g}),planDay:m,items:h,programNotes:_});if(!n.isConnected)return;bt(t,n,Object.assign(v,{tab:`today`,askLater:new Set,editResult:null,openSubjects:new Set,openNotes:new Set,openWeeks:new Set([P(e),P(p(e,7))]),moving:null,moved:null,did:null,pastOpen:!1,error:``,queue:Promise.resolve()}))}catch(e){t.textContent=`Errore: `+(e.message||String(e))}}function mt({share:e,missing:t},n){let r=n.filter(n=>!n.missing&&(t||n.share>e)),i=r.filter((e,t)=>e.share>(r[t-1]?.share??-1));if(!i.length)return``;let a=e=>e.share===100?`entra tutto`:e.practice?`arrivi ${z(e.practice)} degli esercizi`:`entra solo la teoria`;return` Studiando di più ogni giorno: con ${i.map(e=>`${I(e.minutes)} ${a(e)}`).join(`, con `)}.`}function ht({hours:e}){return!e||e.share===1?``:` Negli ultimi giorni hai studiato in media ${I(e.real)} su ${I(e.planned)}: da domani il piano conta su circa ${gt(Math.round(e.share*100))} delle ore, il resto è negli extra.`}var gt=e=>`${[8,11].includes(e)||e>=80&&e<90?`l’`:`il `}${e}%`;function _t(e){let t=n(e.exams,e.today);if(!e.notes.length)return`Non ci sono ancora note da studiare nel piano.`;if(!t.length)return`Nessun esame nel piano: scegli qui sotto quali programmare.`;let{share:r,practice:i,missing:a,cut:o,unplaced:s}=e.rest,c=ke(P(e.today),p(t.at(-1).date,-1)).find(t=>t>e.today&&!e.schedule.weekIdOn(t)),l=c?` Attenzione: l’Orario è vuoto nella settimana ${F(c)}.`:s.length?` ${s.length===1?`Una simulazione non trova`:`${s.length} simulazioni non trovano`} un blocco di 3 ore libero.`:``,u=`${c?``:mt(e.rest,e.moreTime)}${ht(e)}`;return a?`Le ore non bastano per tutto: il piano fa stare il possibile, prima la teoria.${u}${l}`:r<100?`Entra ${t.every(e=>e.goals.teoria===100)?`tutta la teoria`:`la teoria che hai scelto`} e arrivi ${z(i)} degli esercizi: per il tuo obiettivo ne restano fuori ${I(o)}.${u}${l}`:`${t.every(e=>le(e.goals))?`Entra tutto, esercizi compresi.`:`Con le tue ore arrivi ai tuoi obiettivi.`}${ht(e)}${l}`}function vt(e,t){let r=t.subject_id,{shares:i,reach:a,missingTheory:o,unplaced:s}=e.rest,{goals:c}=n([t],e.today)[0];if(!e.notes.some(e=>e.subject_id===r))return`Nessun argomento caricato: per ora non c’è niente da programmare`;if(!i.has(r))return`Nel piano`;let l=o.get(r)||0,u=i.get(r),d=s.filter(e=>e.subject_id===r).length,f=l?`Restano fuori ${I(l)} di teoria e gli esercizi`:u===100?le(c)?`Entra tutto`:`Arrivi ai tuoi obiettivi`:`${c.teoria===100?`Tutta la teoria`:`La teoria scelta`}; arrivi ${z(a.get(r).esercizi)} degli esercizi`;return d?`${f}; ${d===1?`1 simulazione fuori`:`${d} simulazioni fuori`}`:f}function yt(e){let t=e.exams.filter(e=>e.subject_id&&e.status!==`passed`);return t.length?`
    <section class="card pl-choose">
      <h2>Esami da programmare</h2>
      <ul>
        ${t.map(t=>{let n=_(t,e.today),r=d(t,e.today),i=r||n.find(e=>e.id===t.plan_appointment_id)||n[0],a=b(W(e,t.subject_id).name);return`
              <li class="${r?``:`is-off`}" style="${G(e,t.subject_id)}">
                <label class="pl-pick"><input type="checkbox" data-include="${t.id}" ${r?`checked`:``} ${n.length?``:`disabled`} /><strong>${a}</strong></label>
                ${n.length?`<select data-exam="${t.id}" aria-label="Appello di ${a}">${$(n.map(e=>[e.id,`${e.label||`Appello`}, ${U(e.exam_date)}`]),i.id)}</select>`:`<a href="#esami">Aggiungi un appello</a>`}
                ${r?`<label class="pl-redo"><input type="checkbox" data-redo="${t.id}" ${t.plan_redo===!1?``:`checked`} />Rifai gli esercizi</label>`:``}
                <span class="muted">${r?vt(e,t):n.length?`Fuori dal piano`:`Nessun appello in programma`}</span>
              </li>`}).join(``)}
      </ul>
    </section>`:``}function bt(e,t,n){e.textContent=_t(n),de(`piano`,n),t.innerHTML=`
    ${n.error?`<p class="muted tt-err" role="alert">${b(n.error)}</p>`:``}
    ${Me(n.exams,n.today).filter(({exam:e,appt:t})=>!e.plan_excluded&&!n.askLater.has(t.id)).map(e=>je(e,{later:!0})).join(``)}
    ${ct(n)}
    ${nt(n)}
    ${Pe(n)}
    ${yt(n)}
    ${Ke(n,{nameOf:e=>W(n,e).name,colorOf:e=>G(n,e)})}
    <div class="tt-tabs" role="group" aria-label="Vista del piano">
      ${dt.map(([e,t])=>`<button type="button" class="ghost tt-tab${n.tab===e?` active`:``}" data-tab="${e}" aria-pressed="${n.tab===e}">${t}</button>`).join(``)}
    </div>
    ${n.tab===`today`?kt(n):n.tab===`calendar`?At(n):Lt(n)}
  `,Rt(e,t,n)}var W=(e,t)=>e.subjects.get(t)||{name:`Materia`,color:`#888`},G=(e,t)=>`--subj:${b(W(e,t).color||`#888`)}`;function K(e,t=e.title,n=``){return`<a href="${b(Ee(e.vault_path,n))}" title="Apri in Obsidian">${b(t)}</a>`}var q=(e,t)=>t.note_ids.map(t=>e.notes.find(e=>e.id===t)).filter(Boolean);function J(e,t){let[n]=t;if(n.type===`correzione`)return`Rivedi gli errori e scrivi il voto`;let r=q(e,n);if(n.type===`finale`){let e=`Formule, errori tipici e correzioni delle simulazioni`;return r.length?`${e}: ${r.map(e=>K(e)).join(` · `)}`:e}if([`ripasso`,`mescolate`,`rifai`].includes(n.type))return Re(e,n)+(D(e,t)?.all?``:k(e,r));if(!r.length)return``;let i=e=>o&&!O(n)?`${K(r[0])}${e?`: ${e}`:``}`:e,a=(w(t)?t.map(t=>xt(e,[t])):[xt(e,t)]).flatMap(e=>e.links),o=D(e,t),s=O(n)&&a.length?t.filter(e=>!O(e)):t,c=s.length?k(e,o?.all?[]:[...new Set(s.flatMap(t=>q(e,t)))]):``;if(a.length<=7)return i(A(e,a,!!o))+c;let l=a.slice(ft);return`${i(A(e,a.slice(0,ft),!!o))}<details class="pl-more"><summary>e altri ${l.length} argomenti</summary>${A(e,l,!!o)}</details>${c}`}function xt(e,t){let[n]=q(e,t[0]);if(!n)return{links:[]};let r=new Map;for(let e of t.flatMap(e=>e.topics||[]))r.has(e.title)||r.set(e.title,e);return{links:[...r.values()].map(({title:e,again:t})=>{let r=s(n).find(t=>t.title===e),i=K(n,e,r?.anchor??e);return{id:r?.id,html:i+(t?` (continua)`:``)}})}}function Y(e,t){let[n]=t,r=D(e,t);if(r)return r.html;if(N(n))return M(n);let[i]=q(e,n);return i?K(i):`Nota eliminata`}function X(e){let t=[];for(let n of C(e)){if(n.length>1){t.push(n);continue}let[e]=n,r=t.at(-1)&&!w(t.at(-1))?t.at(-1)[0]:null;r&&r.type===e.type&&r.subject_id===e.subject_id&&r.note_ids.join()===e.note_ids.join()?t.at(-1).push(e):t.push([e])}return t}function St(e,t,n){let[r]=t,i=q(e,r).some(e=>e.plan_pin&&e.plan_from<=n&&e.kind===r.type),a=N(r)?``:`${[...new Set(t.map(M))].join(`, `)} · `;return`<span class="pl-subject">${b(W(e,r.subject_id).name)}</span> · ${a}${I(E(t))}${i?` · scelto da te`:``}`}function Ct(e,t,n,r){return`
    <li class="pl-act${t.every(e=>e.done)?` is-done`:``}" style="${G(e,t[0].subject_id)}">
      <h3>${Y(e,t)}</h3>
      <p class="pl-meta">${St(e,t,n)}</p>
      ${Qe(e,t,n)}
      <ul class="pl-rows">${De(t).map(t=>{let{start:n,end:i}=Oe(t),a=t.every(e=>e.done),o=`${j(n)}–${j(i)}`;return`
            <li class="pl-row${a?` is-done`:``}">
              ${r?`<label class="pl-time"><input type="checkbox" data-done="${t.map(e=>e.id).join()}" ${a?`checked`:``} aria-label="Fatto dalle ${j(n)} alle ${j(i)}" />${o}</label>`:`<span class="pl-time">${o}</span>`}
              <div class="pl-topics">${J(e,t)}</div>
            </li>`}).join(``)}</ul>
      ${r?Ie(t,n):``}
      ${r?Fe(e,t,n):``}
    </li>`}function wt(e,t,n,{title:r,checkable:i=!1,note:a=``,foot:o=``,extra:s=``}){let c=i?E((e.planDay?.extras||[]).filter(e=>e.done)):0,l=E(t.filter(e=>e.done))+c,u=i?we(e,n):0,d=Math.min(l,u),f=I(E(t)+c-(i?l-d:0));return`
    <section class="card pl-day">
      <div class="pl-day-head">
        <h2>${r}</h2>
        ${t.length||c?`<span class="muted">${i?`${I(d)} fatte su ${f}`:f}</span>`:``}
      </div>
      ${i&&Math.abs(u-d)>=5?`<p class="muted">In tutto oggi hai studiato ${I(u)}, fra Piano e timer.</p>`:``}
      ${a}
      ${t.length?`<ul class="pl-acts">${X(t).map(t=>Ct(e,t,n,i)).join(``)}</ul>`:``}
      ${o}
      ${s}
    </section>`}function Z(e,t,n=!1){return t?.length?`
    <div class="pl-extra">
      <div class="pl-extra-head"><h3>Per arrivare al tuo obiettivo</h3><span>${I(E(t))}</span></div>
      ${n?`<p class="muted">Solo se ti avanza tempo: quello che non fai si divide nei giorni dopo.</p>`:``}
      <ul>${t.map(t=>{let r=`<strong>${Y(e,[t])}</strong> <span class="pl-meta">${b(W(e,t.subject_id).name)} · ${M(t)} · ${I(E([t]))}</span>`,i=J(e,[t]);return`
            <li class="${t.done?`is-done`:``}">
              ${n?`<input type="checkbox" data-done="${t.id}" ${t.done?`checked`:``} aria-label="Fatto in più" />`:``}
              <div>${r}${i?`<div class="pl-topics">${i}</div>`:``}</div>
            </li>`}).join(``)}</ul>
    </div>`:``}function Tt(e){let t=[...e.extras.keys()].filter(t=>t>e.today).sort()[0];return t?`<p class="muted pl-extra-none">Gli extra per arrivare al tuo obiettivo cominciano ${H(t)}.</p>`:``}function Et(e,t){let n=Math.round((new Date(t+`T12:00:00`)-new Date(e.today+`T12:00:00`))/864e5);return n===1?`domani`:`tra ${n} giorni`}function Dt(e){let t=n(e.exams,e.today);return t.length?`
    <section class="card pl-exams">
      <h2>Esami</h2>
      ${t.map(t=>{let n=e.notes.filter(e=>e.subject_id===t.subjectId).reduce((t,n)=>t+S(e,n),0),{total:r,today:i}=fe(e,t.subjectId),a=r?`${I(r)} studiate in tutto${i?`, ${I(i)} oggi`:``} · `:``,o=r+n?Math.round(r/(r+n)*100):100;return`
            <div class="pl-goal" style="${G(e,t.subjectId)}">
              <div class="pl-goal-head"><strong>${b(W(e,t.subjectId).name)}</strong><span>${Et(e,t.date)}</span></div>
              <div class="pl-bar" role="img" aria-label="Studiato il ${o}%"><i style="width:${o}%"></i></div>
              <p class="pl-meta">${U(t.date)} · ${a}${I(n)} da fare</p>
              ${st(e,t.subjectId)}
            </div>`}).join(``)}
    </section>`:``}var Ot=`<p>Oggi è vacanza: lo studio passa agli altri giorni. Per studiare lo stesso, togli la vacanza dal calendario della <a href="#home">Home</a>.</p>`;function kt(e){let t=e.planDay?.items||[],n=e.rest.days.find(e=>e.items.length),r=e.exams.find(t=>(t.exam_appointments||[]).some(n=>n.exam_date===e.today&&n.outcome===`scheduled`&&!t.plan_excluded)),i=e.schedule.isHoliday(e.today),a=r?`<p><strong>Oggi hai l’esame di ${b(r.title)}.</strong></p>`:``,o=n?Z(e,e.extras.get(n.day)):``,s=n?wt(e,n.items,n.day,{title:H(n.day),extra:o}):``,c=e.planDay?.extras||[],l=t.some(e=>!e.done&&e.end<=be()),u=`<button type="button" class="ghost" data-recompute>${t.length?`Ricalcola da adesso`:`Controlla di nuovo`}</button>`;return t.length?`
    <div class="pl-cols">
      <div>
        ${wt(e,t,e.today,{title:H(e.today),checkable:!0,note:a+(i?Ot:``),foot:i?R(e,e.today):`${R(e,e.today)}<div class="pl-foot"><span class="muted">${l?`Per spostare più avanti le voci già passate, ricalcola.`:`Quello che non spunti torna nei prossimi giorni.`}</span>${u}</div>`,extra:Z(e,c,!0)||Tt(e)})}
        ${n?`<section class="card pl-next"><div class="pl-day-head"><h2>${H(n.day)}</h2><span class="muted">${I(E(n.items))}</span></div>${Q(e,n.items,n.day)}${o}</section>`:``}
      </div>
      <aside>
        ${Dt(e)}
      </aside>
    </div>`:`
      <div class="pl-cols">
        <div>
          <section class="card pl-rest">
            ${a}
            ${i?Ot:`<p>Per il resto di oggi non c’è niente nel piano. Le ore di studio vengono dall’<a href="#orario">Orario</a>.</p>${u}`}
            ${R(e,e.today)}
          </section>
          ${c.length?`<section class="card">${Z(e,c,!0)}</section>`:``}
          ${s}
        </div>
        <aside>${Dt(e)}</aside>
      </div>`}function Q(e,t,n){return`<ul class="pl-brief">${X(t).map(t=>`
        <li class="pl-act" style="${G(e,t[0].subject_id)}">
          <h4>${Y(e,t)}</h4>
          <p class="pl-meta">${j(t[0].start)}–${j(t.at(-1).end)} · ${St(e,t,n)}</p>
          ${Qe(e,t,n)}
          <div class="pl-topics">${J(e,t)}</div>
        </li>`).join(``)}</ul>`}function At(e){let{days:t}=e.rest;if(!t.length)return L(e)+`<p class="muted">Non ci sono giorni da programmare.</p>`;let r=new Map;for(let t of n(e.exams,e.today))r.set(t.date,[...r.get(t.date)||[],W(e,t.subjectId).name]);let i=new Map(t.map(e=>[e.day,e.items])),a=[...r.keys()].at(-1);a&&!i.has(a)&&i.set(a,[]);let o=new Map;for(let[e,t]of i){let n=P(e);o.set(n,[...o.get(n)||[],{day:e,items:t,exam:r.get(e)}])}return L(e)+[...o].map(([t,n])=>{let r=n.flatMap(e=>e.exam||[]);return`
        <details class="card pl-week" data-week="${t}" ${e.openWeeks.has(t)?`open`:``}>
          <summary><h2>${F(t)}</h2><span class="muted">${I(n.reduce((e,t)=>e+E(t.items),0))}${r.length?` · Esame: ${b(r.join(`, `))}`:``}</span></summary>
          ${n.map(({day:t,items:n,exam:r})=>`
                <div class="pl-date${r?` is-exam`:``}">
                  <div class="pl-date-head"><h3>${V(t,{weekday:`long`})} ${Number(t.slice(8))}</h3>${n.length?`<span class="muted">${I(E(n))}</span>`:``}</div>
                  ${r?`<p><strong>Esame: ${b(r.join(`, `))}</strong></p>`:n.length?Q(e,n,t)+Z(e,e.extras.get(t)):`<p class="muted">${e.schedule.isHoliday(t)?`Vacanza`:`Libero`}</p>`}
                </div>`).join(``)}
        </details>`}).join(``)}function $(e,t){return e.map(([e,n])=>`<option value="${b(e)}" ${String(e)===String(t)?`selected`:``}>${b(n)}</option>`).join(``)}var jt=[`da riscrivere`,`primi esercizi`,`da ripassare`,`da memorizzare`,`già pronto`];function Mt(e){if(e.known)return``;let t=e.step===2&&e.re?`altri esercizi`:e.step?jt[e.step]:e.part>=1?`studiato`:e.part>0?`iniziato`:``;return t&&` <span class="muted">(${t})</span>`}function Nt(e,t){let n=v(t);if(!n.length)return``;let r=e=>e.step===4,i=n.filter(e=>e.known||r(e)).length;return`
    <details class="pl-secs" data-note="${t.id}" ${e.openNotes.has(t.id)?`open`:``}>
      <summary>${n.length===1?`1 sotto-argomento`:`${n.length} sotto-argomenti`}${i?`, ${i} che sai già`:``}</summary>
      <p class="muted">Spunta quelli che sai già: escono dal piano.</p>
      <ul>${n.map((e,n)=>`
            <li><label><input type="checkbox" data-section="${n}" data-of="${t.id}" ${e.known||r(e)?`checked`:``} ${r(e)&&!e.known?`disabled`:``} />
              <span>${b(e.title)}${Mt(e)}</span></label></li>`).join(``)}</ul>
    </details>`}var Pt=[`Non iniziato`,`In corso`,`Studiato`,`Padroneggiato`];function Ft(e,t){let n=S(e,t),r=t.kind===`simulazione`,i=!n&&!t.outside&&re(t)>0?`Fuori dall’obiettivo`:t.outside?`Non è nel Programma`:t.finished_on&&!n?`Fatto il ${U(t.finished_on)}`:n?I(n):`Niente da fare`;return`
    <li class="pl-note">
      <span class="pl-note-title">${K(t)}${t.exam_weight?` <span class="muted">· ${t.exam_weight}% dell’esame</span>`:``}</span>
      <span class="pl-dur">${i}${t.result?` · <button type="button" class="pl-link" data-edit-result="${t.id}" aria-label="Correggi il voto di ${b(t.title)}">${at(t.result)}</button>`:``}</span>
      ${r?``:`<select data-level="${t.id}" aria-label="Livello di ${b(t.title)}">${$((t.program?Pt:g).map((e,t)=>[t,e]),t.level)}</select>
             <select data-difficulty="${t.id}" aria-label="Difficoltà di ${b(t.title)}">${$(Object.entries(l),t.difficulty)}</select>`}
      ${Nt(e,t)}
    </li>`}var It=e=>e===1?``:`, durate ${e>1?`allungate`:`accorciate`} del ${Math.round(Math.abs(e-1)*100)}% sui tuoi tempi`;function Lt(t){let n=t.exams.filter(e=>e.subject_id&&e.status!==`passed`);return(t.paces.size?``:`<p class="muted pl-hint">Le durate per ora sono stime. Dopo qualche sessione avviata con «Segui il Piano», in <a href="#sessioni">Sessioni</a>, si regolano sui tuoi tempi.</p>`)+n.map(n=>{let r=t.notes.filter(e=>e.subject_id===n.subject_id),i=r.reduce((e,n)=>e+S(t,n),0);return`
        <section class="card pl-exam" style="${G(t,n.subject_id)}">
          <div class="pl-exam-head">
            <h2>${b(W(t,n.subject_id).name)}</h2>
          </div>
          ${r.length?`<details data-subject="${n.subject_id}" ${t.openSubjects.has(n.subject_id)?`open`:``}>
                   <summary>${r.length} note, ${I(i)} da fare in tutto</summary>
                   ${r.some(e=>e.program_level!==null)?`<p class="muted pl-hint">Il piano segue lo stato nel Programma. «Non iniziato»: riguardi la lezione e la riscrivi. «In corso»: primi esercizi. «Studiato»: ripasso della teoria e altri esercizi. «Da consolidare»: memorizzi teoremi e definizioni. «Padroneggiato»: esce dal piano.</p>`:``}
                   ${r.some(e=>e.exam_weight!==null)?`<p class="muted pl-hint">La percentuale dice quanto un capitolo pesa nei temi d’esame: chi pesa di più viene prima e ha più esercizi. La calcola il plugin Obsidian dai PDF dei temi.</p>`:``}
                   ${Object.keys(e).map(e=>[e,r.filter(t=>t.kind===e)]).filter(([,e])=>e.length).map(([r,i])=>`<div class="pl-group"><h3>${r===`teoria`?`Teoria`:e[r]}</h3><span class="muted">${I(i.reduce((e,n)=>e+S(t,n),0))} da fare${It(ye(t.paces,n.subject_id,r))}</span></div><ul class="pl-notes">${i.map(e=>Ft(t,e)).join(``)}</ul>`).join(``)}
                 </details>`:`<p class="muted">Nessuna nota nel piano per questa materia.</p>`}
        </section>`}).join(``)}function Rt(e,n,r){let i=()=>n.isConnected&&bt(e,n,r),o=(e,t,r)=>n.querySelectorAll(e).forEach(e=>e.addEventListener(t,()=>r(e))),s=e=>r.queue=r.queue.then(async()=>{r.error=``;try{await e(),ge(r)}catch(e){r.error=`Errore: ${e.message}. Ricarica la pagina per vedere i dati salvati.`}i()}),c=async(e,t)=>{let n=r.notes.find(t=>t.id===e);n&&await _e(r,n,t)};ut(n,r,{save:s,redraw:i}),ze(n,r,s),rt(n,r,{save:s,redraw:i}),Le(n,r,{save:s,redraw:i}),Ne(n,r.exams,e=>s(async()=>{await e(),r.exams=await oe(),await xe(r),await x(r)})),o(`[data-outcome-later]`,`click`,e=>{r.askLater.add(e.closest(`[data-confirm]`).dataset.confirm),i()}),o(`[data-tab]`,`click`,e=>{r.tab=e.dataset.tab,i()});let l=(e,t)=>o(`details[data-${e}]`,`toggle`,n=>n.open?t.add(n.dataset[e]):t.delete(n.dataset[e]));l(`subject`,r.openSubjects),l(`note`,r.openNotes),l(`week`,r.openWeeks),o(`[data-done]`,`change`,e=>{let t=e.checked;s(()=>he(r,e.dataset.done.split(`,`),t))}),o(`[data-recompute]`,`click`,async()=>{(!(r.planDay?.items||[]).some(e=>!e.done)||await ue(`Rifare il piano di oggi da adesso? Le voci già segnate come fatte restano.`,{ok:`Ricalcola`}))&&s(()=>x(r))});let u=(e,t)=>s(async()=>{await a(e,t),Object.assign(r.exams.find(t=>t.id===e),t),await x(r)});qe(n,r,(e,t)=>s(async()=>{for(let[t,n]of e)await a(t,{plan_goals:n}),Object.assign(r.exams.find(e=>e.id===t),{plan_goals:n});await x(r)}).then(t)),o(`[data-include]`,`change`,e=>u(e.dataset.include,{plan_excluded:!e.checked})),o(`[data-redo]`,`change`,e=>u(e.dataset.redo,{plan_redo:e.checked})),o(`[data-exam]`,`change`,e=>u(e.dataset.exam,{plan_excluded:!1,plan_appointment_id:e.value})),o(`[data-level]`,`change`,e=>s(()=>c(e.dataset.level,{level:Number(e.value),minutes_done:0,finished_on:null,reviews_done:0,review_on:null}))),o(`[data-difficulty]`,`change`,e=>s(()=>c(e.dataset.difficulty,{difficulty:Number(e.value)}))),o(`[data-section]`,`change`,e=>{let n=e.checked;s(()=>{let i=r.notes.find(t=>t.id===e.dataset.of);return c(i.id,t(i,Number(e.dataset.section),n))})})}export{pt as renderPlan};