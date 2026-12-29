import{$t as e,An as t,Dt as n,Et as r,Ft as i,In as a,Ln as o,Mn as s,Qt as c,Rn as l,Sn as u,X as d,Xn as f,Zn as p,_n as m,dn as ee,en as te,fn as ne,gt as re,it as ie,kn as h,mn as ae,nr as g,nt as oe,on as se,rt as ce,st as le,ut as _,vt as ue,xn as de,yn as fe}from"./index-CKf_7Zfm.js";import{t as pe}from"./confirm-CvY14wMW.js";import{n as me}from"./scene-CnOH7x2a.js";import{C as he,E as ge,S as _e,T as ve,b as ye,c as be,f as v,i as xe,l as Se,n as Ce,o as y,p as we,s as Te,w as Ee,y as De}from"./state-ClENDS7_.js";import{n as Oe}from"./obsidian-CnmXyIRf.js";import{C as b,L as ke,N as Ae,a as je,b as x,i as S,n as C,r as w,t as T,v as E,x as D,y as O,z as Me}from"./program-links-KPMdh_l_.js";import{a as Ne,i as k,t as Pe}from"./timetable-633apngd.js";import{n as Fe,r as Ie,t as Le}from"./outcome-CAtXfD1x.js";import{n as Re,t as A}from"./format-CLLtr3Xp.js";import{i as ze,l as Be,n as Ve,o as He,r as j,t as Ue}from"./did-BP0WVGpz.js";import{n as We,t as Ge}from"./review-oo4Oywos.js";var Ke={teoria:`Le lezioni da riguardare e riscrivere`,esercizi:`Esercizi, codice, quesiti e domande di teoria`,ripassi:`Ripasso della teoria, memorizzazione e flashcard`},qe=`sm-obiettivi`,Je=()=>(localStorage.getItem(qe)??(innerWidth>640?`aperto`:`chiuso`))===`aperto`,Ye=700,M=e=>`${[1,8,11].includes(e)||e>=80&&e<90?`all’`:`al `}${e}%`;function Xe(e,t,n){return t===e?`ci arrivi`:n?`con le tue ore ${t}%`:`arrivi ${M(t)}`}function Ze(e,t,n,r,i,o){return`
    <label class="pl-goal-bar" title="${Ke[n]}">
      <span class="pl-goal-name">${a[n]}</span>
      <input type="range" min="0" max="100" step="5" value="${r}" data-goal="${n}" data-of-exam="${e.id}"
        style="--goal:${r/100};--reach:${i/100}" aria-label="${a[n]} di ${t}: quanto vuoi preparare" aria-valuetext="${r}%" />
      <span class="pl-goal-text"><strong>${r}%</strong> <span class="muted">${Xe(r,i,o)}</span></span>
    </label>`}function Qe(e,{nameOf:t,colorOf:n}){let r=u(e.exams,e.today).filter(t=>e.rest.reach.has(t.subjectId)).map(t=>({...t,exam:e.exams.find(e=>e.subject_id===t.subjectId&&!e.plan_excluded&&e.status!==`passed`)})).filter(t=>t.exam&&Object.values(e.rest.reach.get(t.subjectId)).some(e=>e!==null));return r.length?`
    <details class="card pl-goals" ${Je()?`open`:``}>
      <summary><h2>Quanto vuoi preparare</h2></summary>
      <p class="muted">Trascina le barre fino al tuo obiettivo. La parte piena è dove arrivi con le tue ore, contando quello che hai già fatto; quello che manca va nel riquadro «Per arrivare al tuo obiettivo». Se abbassi una barra si tolgono per primi gli argomenti che escono di rado.</p>
      ${r.map(({exam:r,goals:i,subjectId:o})=>{let s=e.rest.reach.get(o),{missingTheory:c,missingPhases:l,shares:u}=e.rest,d={teoria:c.get(o)>0,esercizi:u.get(o)<100,ripassi:l.get(o)>0},f=g(t(o));return`
            <div class="pl-goal-exam" role="group" aria-label="${f}" style="${n(o)}">
              <h3>${f}</h3>
              ${Object.keys(a).filter(e=>s[e]!==null).map(e=>Ze(r,f,e,i[e],s[e],d[e])).join(``)}
            </div>`}).join(``)}
    </details>`:``}function $e(e,t,n){let r=e.querySelector(`.pl-goals`);if(!r)return;r.addEventListener(`toggle`,()=>localStorage.setItem(qe,r.open?`aperto`:`chiuso`));let i=null,a=new Map,s=()=>{if(!a.size)return;let t=[...a];a.clear();let{goal:r,ofExam:i}=document.activeElement?.dataset||{};n(t,()=>r&&e.querySelector(`[data-goal="${r}"][data-of-exam="${i}"]`)?.focus({preventScroll:!0}))},c=()=>{clearTimeout(i),i=setTimeout(s,Ye)};r.querySelectorAll(`[data-goal]`).forEach(e=>{e.addEventListener(`pointerdown`,()=>clearTimeout(i)),e.addEventListener(`input`,()=>{clearTimeout(i);let t=Number(e.value);e.style.setProperty(`--goal`,t/100),e.setAttribute(`aria-valuetext`,`${t}%`);let n=e.parentElement.querySelector(`.pl-goal-text`);n.querySelector(`strong`).textContent=`${t}%`,n.querySelector(`.muted`).textContent=``}),e.addEventListener(`change`,()=>{let n=e.dataset.ofExam,r=o(t.exams.find(e=>e.id===n).plan_goals);a.set(n,{...r,...a.get(n),[e.dataset.goal]:Number(e.value)}),c()}),e.addEventListener(`pointerup`,()=>a.size&&c())})}var et=new Set([`finale`,`correzione`]),tt=new Set([`ripasso`,`rifai`]),N=e=>new Date(e+`T12:00:00`).toLocaleDateString(`it-IT`,{weekday:`long`,day:`numeric`,month:`long`});function nt(e,t,n){let r=u(e.exams,e.today),i=r.find(e=>e.subjectId===t.subject_id);if(!i)return[];let a=new Set(r.flatMap(e=>[e.date,f(e.date,-1)])),o=t.type===`simulazione`,s=o||tt.has(t.type)?f(e.today,1):e.today,c=[];for(let t=s;t<f(i.date,-1);t=f(t,1))t!==n&&!a.has(t)&&e.schedule.studyMinutesOn(t)&&(!o||ee(e.schedule.blocksOn(t)))&&c.push(t);return c}var P=(e,t)=>`${e}|${t.type}|${t.start}|${t.note_ids[0]}`;function F(e,t,n){let r=t.find(e=>!e.done);if(!r||r.fresh||et.has(r.type))return``;let i=n===e.today;if(i&&!r.id)return``;let a=P(n,r);if(r.type===`mescolate`)return i?`<button type="button" class="pl-link pl-move-open" data-not-today="${g(a)}">Non oggi</button>`:``;let o=e.moving===a,s=`<button type="button" class="pl-link pl-move-open" data-move="${g(a)}" aria-expanded="${o}">Sposta</button>`;if(!o)return s;let c=nt(e,r,n);return`
    ${s}
    <div class="pl-move">
      ${i&&r.type!==`simulazione`?`<button type="button" class="ghost" data-not-today="${g(a)}">Non oggi</button>`:``}
      ${c.length?`<label>${i?`oppure`:`Fallo`} <select data-move-day aria-label="Giorno">${c.map(t=>`<option value="${t}">${t===e.today?`oggi`:N(t)}</option>`).join(``)}</select></label>
             <button type="button" class="ghost" data-move-to="${g(a)}">Sposta qui</button>`:`<span class="muted">Non ci sono altri giorni liberi prima dell’esame.</span>`}
      ${rt(e,t,n)}
    </div>`}function rt(e,t,n){let r=new Set(t.flatMap(e=>e.note_ids)),i=n===e.today?e.planDay.items:e.rest.days.find(e=>e.day===n)?.items||[],a=b(i.filter(e=>!e.done&&(e.type===`teoria`||ae(e.type)))).filter(e=>!e.some(e=>t.includes(e))&&e.some(e=>r.has(e.note_ids[0])));return!(t[0].type===`teoria`||ae(t[0].type))||!a.length?``:`<span class="muted">Con questa si spostano anche: ${a.map(t=>g(je(e,t))).join(` · `)}, che stanno nelle stesse note.</span>`}function it(e,t){let n=(e.planDay?.items||[]).filter(e=>!e.done),r=new Map;for(let{noteId:e,title:i}of t){let t=n.find(t=>t.note_ids[0]===e&&t.topics?.some(e=>e.title===i)),a=t?`oggi alle ${E(t.start)}`:`fra le cose in più di oggi, perché le ore di studio sono finite`;r.set(a,[...r.get(a)||[],`«${g(i)}»`])}return`${[...r].map(([e,t])=>`${t.join(`, `)}: ${e}`).join(`; `)}.`}function I(e,{item:t,title:n,day:r,topics:i}){if(i?.length)return[it(e,i),t&&I(e,{item:t,title:n,day:r})].filter(Boolean).join(` `);let a=`«${g(n)}»`,o=e=>!e.done&&e.type===t.type&&e.note_ids.some(e=>t.note_ids.includes(e));if(t.type===`mescolate`)return`Per oggi niente carte mescolate.`;if(r===e.today){let t=e.planDay?.items.find(o);return t?`${a}: oggi alle ${E(t.start)}.`:`${a}: aggiunto a oggi fra le cose in più, perché le ore di studio sono finite.`}let s=e.rest.days.find(e=>(!r||e.day>=r)&&e.items.some(o));return s?!r||s.day===r?`${a}: ${r?`spostato a`:`non è più oggi, torna`} ${N(s.day)}.`:`${a}: ${N(r)} non c’è più posto, quindi si fa ${N(s.day)}.`:`${a}: non è più nel piano, perché non c’è posto prima dell’esame.`}function at(e){return e.moved?`
    <p class="card pl-moved" role="status"><span>${I(e,e.moved)} Il resto del piano si è riordinato.</span>
      ${e.moved.before?`<button type="button" class="ghost" data-undo-move>Annulla</button>`:``}</p>`:``}function ot(e,t,{save:n,redraw:r}){let i=(t,n)=>e.querySelectorAll(t).forEach(e=>e.addEventListener(`click`,()=>n(e))),a=e=>{let n=e.split(`|`)[0],r=n===t.today?t.planDay.items:t.rest.days.find(e=>e.day===n).items,i=r.find(t=>P(n,t)===e);return b(r.filter(e=>!e.done)).find(e=>e.includes(i))},o=(e,r)=>{let i=a(e),o={...i[0],note_ids:[...new Set(i.flatMap(e=>e.note_ids))]},s=je(t,i);t.moving=null,t.moved=null,n(async()=>{let e=[];if(r===t.today)for(let n of o.note_ids)e=[...e,...await Ce(t,m(t.notes,o,n))];else e=await Te(t,o,r);t.moved={item:o,title:s,day:r,before:e}})};i(`[data-move]`,n=>{t.moving=t.moving===n.dataset.move?null:n.dataset.move,r(),e.querySelector(`[data-move="${CSS.escape(n.dataset.move)}"]`)?.focus()}),i(`[data-not-today]`,e=>o(e.dataset.notToday,null)),i(`[data-move-to]`,t=>o(t.dataset.moveTo,e.querySelector(`[data-move-day]`).value)),i(`[data-undo-move]`,()=>{let{before:e}=t.moved;t.moved=null,n(()=>ve(t,e))})}var L=e=>e.toLocaleString(`it-IT`,{maximumFractionDigits:2}),R=({score:e,max:t})=>`${L(e)}/${L(t)}`,z=(e,t)=>e.notes.filter(e=>e.subject_id===t&&e.result).sort((e,t)=>e.result.day.localeCompare(t.result.day)||e.position-t.position);function st(e,t){let n=z(e,t);return n.length?`<p class="pl-meta">Simulazioni: ${n.map(e=>R(e.result)).join(`, `)}</p>`:``}function ct(e){let t=fe(e.notes).filter(t=>!e.askLater.has(t.id)),n=e.notes.find(t=>t.id===e.editResult);return(n?[n]:t).map(t=>lt(e,t)).join(``)}function lt(e,t){let{name:n,color:r}=e.subjects.get(t.subject_id)||{name:`Materia`,color:`#888`},i=t.result?.max??z(e,t.subject_id).at(-1)?.result.max??``,a=e.notes.filter(e=>e.subject_id===t.subject_id&&e.kind===`teoria`);return`
    <form class="card pl-result" data-result="${t.id}" style="--subj:${g(r||`#888`)}">
      <h2>Com’è andata ${g(t.title)}?</h2>
      <p class="muted">${g(n)}</p>
      <div class="pl-score">
        <label>Punti <input name="score" type="number" min="0" step="any" inputmode="decimal" required value="${t.result?.score??``}" /></label>
        <label>su <input name="max" type="number" min="1" step="any" inputmode="decimal" required value="${i}" /></label>
      </div>
      ${a.length?`<fieldset>
               <legend>Su quali argomenti hai perso punti?</legend>
               <p class="muted">Tornano nel piano con più tempo, esercizi compresi. Se è andato tutto bene, non spuntare niente.</p>
               <ul>${a.map(e=>`<li><label><input type="checkbox" name="weak" value="${e.id}" ${t.result?.weak.includes(e.id)?`checked`:``} /><span>${g(e.title)}</span></label></li>`).join(``)}</ul>
             </fieldset>`:``}
      <div class="pl-result-actions">
        <button type="submit">Salva</button>
        <button type="button" class="ghost" data-result-later>${t.result?`Annulla`:`Più tardi`}</button>
      </div>
    </form>`}function ut(e,t,{save:n,redraw:r}){e.querySelectorAll(`[data-result]`).forEach(e=>{let i=t.notes.find(t=>t.id===e.dataset.result);e.max.addEventListener(`input`,()=>e.score.setCustomValidity(``)),e.score.addEventListener(`input`,()=>e.score.setCustomValidity(``)),e.addEventListener(`submit`,r=>{r.preventDefault();let a=new FormData(e),o={score:Number(a.get(`score`)),max:Number(a.get(`max`)),weak:a.getAll(`weak`)};if(o.score>o.max)return e.score.setCustomValidity(`I punti superano il massimo.`),e.score.reportValidity();n(async()=>{await ye(t,i,o),t.editResult=null})}),e.querySelector(`[data-result-later]`).addEventListener(`click`,()=>{t.askLater.add(i.id),t.editResult=null,r()})}),e.querySelectorAll(`[data-edit-result]`).forEach(n=>n.addEventListener(`click`,()=>{t.editResult=n.dataset.editResult,r(),e.querySelector(`[data-result]`)?.scrollIntoView({block:`center`})}))}var dt=[[`today`,`Oggi`],[`calendar`,`Calendario`],[`notes`,`Argomenti`]],B=6,V=(e,t)=>new Date(e+`T12:00:00`).toLocaleDateString(`it-IT`,t),H=e=>V(e,{weekday:`long`,day:`numeric`,month:`long`}),U=e=>V(e,{day:`numeric`,month:`short`});async function ft(e){e.innerHTML=`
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
  `;let t=e.querySelector(`#pl-status`),i=e.querySelector(`#pl-body`);try{let e=p(),[a,o,s,c,l,u,m,ee,te]=await Promise.all([re(),_(),ce(),ie(),n(),r(),d(e),oe(),le()]),ne=await ue([...new Set(a.map(e=>e.subject_id))]);if(!i.isConnected)return;let h=await Se({today:e,notes:a,exams:o,subjects:new Map(s.map(e=>[e.id,e])),schedule:Pe({blocks:c,plan:l,days:u,events:te}),planDay:m,items:ee,programNotes:ne});if(!i.isConnected)return;G(t,i,Object.assign(h,{tab:`today`,askLater:new Set,editResult:null,openSubjects:new Set,openNotes:new Set,openWeeks:new Set([k(e),k(f(e,7))]),moving:null,moved:null,did:null,pastOpen:!1,error:``,queue:Promise.resolve()}))}catch(e){t.textContent=`Errore: `+(e.message||String(e))}}function pt({share:e,missing:t},n){let r=n.filter(n=>!n.missing&&(t||n.share>e)),i=r.filter((e,t)=>e.share>(r[t-1]?.share??-1));if(!i.length)return``;let a=e=>e.share===100?`entra tutto`:e.practice?`arrivi ${M(e.practice)} degli esercizi`:`entra solo la teoria`;return` Studiando di più ogni giorno: con ${i.map(e=>`${A(e.minutes)} ${a(e)}`).join(`, con `)}.`}function W({hours:e}){return!e||e.share===1?``:` Negli ultimi giorni hai studiato in media ${A(e.real)} su ${A(e.planned)}: da domani il piano conta su circa ${mt(Math.round(e.share*100))} delle ore, il resto è negli extra.`}var mt=e=>`${[8,11].includes(e)||e>=80&&e<90?`l’`:`il `}${e}%`;function ht(e){let t=u(e.exams,e.today);if(!e.notes.length)return`Non ci sono ancora note da studiare nel piano.`;if(!t.length)return`Nessun esame nel piano: scegli qui sotto quali programmare.`;let{share:n,practice:r,missing:i,cut:a,unplaced:o}=e.rest,s=Ne(k(e.today),f(t.at(-1).date,-1)).find(t=>t>e.today&&!e.schedule.weekIdOn(t)),c=s?` Attenzione: l’Orario è vuoto nella settimana ${Re(s)}.`:o.length?` ${o.length===1?`Una simulazione non trova`:`${o.length} simulazioni non trovano`} un blocco di 3 ore libero.`:``,d=`${s?``:pt(e.rest,e.moreTime)}${W(e)}`;return i?`Le ore non bastano per tutto: il piano fa stare il possibile, prima la teoria.${d}${c}`:n<100?`Entra ${t.every(e=>e.goals.teoria===100)?`tutta la teoria`:`la teoria che hai scelto`} e arrivi ${M(r)} degli esercizi: per il tuo obiettivo ne restano fuori ${A(a)}.${d}${c}`:`${t.every(e=>l(e.goals))?`Entra tutto, esercizi compresi.`:`Con le tue ore arrivi ai tuoi obiettivi.`}${W(e)}${c}`}function gt(e,t){let n=t.subject_id,{shares:r,reach:i,missingTheory:a,unplaced:o}=e.rest,{goals:s}=u([t],e.today)[0];if(!e.notes.some(e=>e.subject_id===n))return`Nessun argomento caricato: per ora non c’è niente da programmare`;if(!r.has(n))return`Nel piano`;let c=a.get(n)||0,d=r.get(n),f=o.filter(e=>e.subject_id===n).length,p=c?`Restano fuori ${A(c)} di teoria e gli esercizi`:d===100?l(s)?`Entra tutto`:`Arrivi ai tuoi obiettivi`:`${s.teoria===100?`Tutta la teoria`:`La teoria scelta`}; arrivi ${M(i.get(n).esercizi)} degli esercizi`;return f?`${p}; ${f===1?`1 simulazione fuori`:`${f} simulazioni fuori`}`:p}function _t(e){let t=e.exams.filter(e=>e.subject_id&&e.status!==`passed`);return t.length?`
    <section class="card pl-choose">
      <h2>Esami da programmare</h2>
      <ul>
        ${t.map(t=>{let n=ne(t,e.today),r=de(t,e.today),i=r||n.find(e=>e.id===t.plan_appointment_id)||n[0],a=g(K(e,t.subject_id).name);return`
              <li class="${r?``:`is-off`}" style="${q(e,t.subject_id)}">
                <label class="pl-pick"><input type="checkbox" data-include="${t.id}" ${r?`checked`:``} ${n.length?``:`disabled`} /><strong>${a}</strong></label>
                ${n.length?`<select data-exam="${t.id}" aria-label="Appello di ${a}">${$(n.map(e=>[e.id,`${e.label||`Appello`}, ${U(e.exam_date)}`]),i.id)}</select>`:`<a href="#esami">Aggiungi un appello</a>`}
                ${r?`<label class="pl-redo"><input type="checkbox" data-redo="${t.id}" ${t.plan_redo===!1?``:`checked`} />Rifai gli esercizi</label>`:``}
                <span class="muted">${r?gt(e,t):n.length?`Fuori dal piano`:`Nessun appello in programma`}</span>
              </li>`}).join(``)}
      </ul>
    </section>`:``}function G(e,t,n){e.textContent=ht(n),me(`piano`,n),t.innerHTML=`
    ${n.error?`<p class="muted tt-err" role="alert">${g(n.error)}</p>`:``}
    ${Ie(n.exams,n.today).filter(({exam:e,appt:t})=>!e.plan_excluded&&!n.askLater.has(t.id)).map(e=>Fe(e,{later:!0})).join(``)}
    ${ct(n)}
    ${at(n)}
    ${ze(n)}
    ${_t(n)}
    ${Qe(n,{nameOf:e=>K(n,e).name,colorOf:e=>q(n,e)})}
    <div class="tt-tabs" role="group" aria-label="Vista del piano">
      ${dt.map(([e,t])=>`<button type="button" class="ghost tt-tab${n.tab===e?` active`:``}" data-tab="${e}" aria-pressed="${n.tab===e}">${t}</button>`).join(``)}
    </div>
    ${n.tab===`today`?Dt(n):n.tab===`calendar`?kt(n):It(n)}
  `,Lt(e,t,n)}var K=(e,t)=>e.subjects.get(t)||{name:`Materia`,color:`#888`},q=(e,t)=>`--subj:${g(K(e,t).color||`#888`)}`;function J(e,t=e.title,n=``){return`<a href="${g(Oe(e.vault_path,n))}" title="Apri in Obsidian">${g(t)}</a>`}var Y=(e,t)=>t.note_ids.map(t=>e.notes.find(e=>e.id===t)).filter(Boolean);function X(e,t){let[n]=t;if(n.type===`correzione`)return`Rivedi gli errori e scrivi il voto`;let r=Y(e,n);if(n.type===`finale`){let e=`Formule, errori tipici e correzioni delle simulazioni`;return r.length?`${e}: ${r.map(e=>J(e)).join(` · `)}`:e}if([`ripasso`,`mescolate`,`rifai`].includes(n.type))return We(e,n)+(S(e,t)?.all?``:w(e,r));if(!r.length)return``;let i=e=>o&&!C(n)?`${J(r[0])}${e?`: ${e}`:``}`:e,a=(Ae(t)?t.map(t=>vt(e,[t])):[vt(e,t)]).flatMap(e=>e.links),o=S(e,t),s=C(n)&&a.length?t.filter(e=>!C(e)):t,c=s.length?w(e,o?.all?[]:[...new Set(s.flatMap(t=>Y(e,t)))]):``;if(a.length<=7)return i(T(e,a,!!o))+c;let l=a.slice(B);return`${i(T(e,a.slice(0,B),!!o))}<details class="pl-more"><summary>e altri ${l.length} argomenti</summary>${T(e,l,!!o)}</details>${c}`}function vt(e,t){let[n]=Y(e,t[0]);if(!n)return{links:[]};let r=new Map;for(let e of t.flatMap(e=>e.topics||[]))r.has(e.title)||r.set(e.title,e);return{links:[...r.values()].map(({title:e,again:t})=>{let r=s(n).find(t=>t.title===e),i=J(n,e,r?.anchor??e);return{id:r?.id,html:i+(t?` (continua)`:``)}})}}function Z(e,t){let[n]=t,r=S(e,t);if(r)return r.html;if(O(n))return D(n);let[i]=Y(e,n);return i?J(i):`Nota eliminata`}function yt(e){let t=[];for(let n of b(e)){if(n.length>1){t.push(n);continue}let[e]=n,r=t.at(-1)&&!Ae(t.at(-1))?t.at(-1)[0]:null;r&&r.type===e.type&&r.subject_id===e.subject_id&&r.note_ids.join()===e.note_ids.join()?t.at(-1).push(e):t.push([e])}return t}function bt(e,t,n){let[r]=t,i=Y(e,r).some(e=>e.plan_pin&&e.plan_from<=n&&e.kind===r.type),a=O(r)?``:`${[...new Set(t.map(D))].join(`, `)} · `;return`<span class="pl-subject">${g(K(e,r.subject_id).name)}</span> · ${a}${A(x(t))}${i?` · scelto da te`:``}`}function xt(e,t,n,r){return`
    <li class="pl-act${t.every(e=>e.done)?` is-done`:``}" style="${q(e,t[0].subject_id)}">
      <h3>${Z(e,t)}</h3>
      <p class="pl-meta">${bt(e,t,n)}</p>
      ${F(e,t,n)}
      <ul class="pl-rows">${ke(t).map(t=>{let{start:n,end:i}=Me(t),a=t.every(e=>e.done),o=`${E(n)}–${E(i)}`;return`
            <li class="pl-row${a?` is-done`:``}">
              ${r?`<label class="pl-time"><input type="checkbox" data-done="${t.map(e=>e.id).join()}" ${a?`checked`:``} aria-label="Fatto dalle ${E(n)} alle ${E(i)}" />${o}</label>`:`<span class="pl-time">${o}</span>`}
              <div class="pl-topics">${X(e,t)}</div>
            </li>`}).join(``)}</ul>
      ${r?He(t,n):``}
      ${r?Ve(e,t,n):``}
    </li>`}function St(e,t,n,{title:r,checkable:i=!1,note:a=``,foot:o=``,extra:s=``}){let c=i?x((e.planDay?.extras||[]).filter(e=>e.done)):0,l=x(t.filter(e=>e.done))+c,u=i?he(e,n):0,d=Math.min(l,u),f=A(x(t)+c-(i?l-d:0));return`
    <section class="card pl-day">
      <div class="pl-day-head">
        <h2>${r}</h2>
        ${t.length||c?`<span class="muted">${i?`${A(d)} fatte su ${f}`:f}</span>`:``}
      </div>
      ${i&&Math.abs(u-d)>=5?`<p class="muted">In tutto oggi hai studiato ${A(u)}, fra Piano e timer.</p>`:``}
      ${a}
      ${t.length?`<ul class="pl-acts">${yt(t).map(t=>xt(e,t,n,i)).join(``)}</ul>`:``}
      ${o}
      ${s}
    </section>`}function Q(e,t,n=!1){return t?.length?`
    <div class="pl-extra">
      <div class="pl-extra-head"><h3>Per arrivare al tuo obiettivo</h3><span>${A(x(t))}</span></div>
      ${n?`<p class="muted">Solo se ti avanza tempo: quello che non fai si divide nei giorni dopo.</p>`:``}
      <ul>${t.map(t=>{let r=`<strong>${Z(e,[t])}</strong> <span class="pl-meta">${g(K(e,t.subject_id).name)} · ${D(t)} · ${A(x([t]))}</span>`,i=X(e,[t]);return`
            <li class="${t.done?`is-done`:``}">
              ${n?`<input type="checkbox" data-done="${t.id}" ${t.done?`checked`:``} aria-label="Fatto in più" />`:``}
              <div>${r}${i?`<div class="pl-topics">${i}</div>`:``}</div>
            </li>`}).join(``)}</ul>
    </div>`:``}function Ct(e){let t=[...e.extras.keys()].filter(t=>t>e.today).sort()[0];return t?`<p class="muted pl-extra-none">Gli extra per arrivare al tuo obiettivo cominciano ${H(t)}.</p>`:``}function wt(e,t){let n=Math.round((new Date(t+`T12:00:00`)-new Date(e.today+`T12:00:00`))/864e5);return n===1?`domani`:`tra ${n} giorni`}function Tt(e){let t=u(e.exams,e.today);return t.length?`
    <section class="card pl-exams">
      <h2>Esami</h2>
      ${t.map(t=>{let n=e.notes.filter(e=>e.subject_id===t.subjectId).reduce((t,n)=>t+y(e,n),0),{total:r,today:i}=_e(e,t.subjectId),a=r?`${A(r)} studiate in tutto${i?`, ${A(i)} oggi`:``} · `:``,o=r+n?Math.round(r/(r+n)*100):100;return`
            <div class="pl-goal" style="${q(e,t.subjectId)}">
              <div class="pl-goal-head"><strong>${g(K(e,t.subjectId).name)}</strong><span>${wt(e,t.date)}</span></div>
              <div class="pl-bar" role="img" aria-label="Studiato il ${o}%"><i style="width:${o}%"></i></div>
              <p class="pl-meta">${U(t.date)} · ${a}${A(n)} da fare</p>
              ${st(e,t.subjectId)}
            </div>`}).join(``)}
    </section>`:``}var Et=`<p>Oggi è vacanza: lo studio passa agli altri giorni. Per studiare lo stesso, togli la vacanza dal calendario della <a href="#home">Home</a>.</p>`;function Dt(e){let t=e.planDay?.items||[],n=e.rest.days.find(e=>e.items.length),r=e.exams.find(t=>(t.exam_appointments||[]).some(n=>n.exam_date===e.today&&n.outcome===`scheduled`&&!t.plan_excluded)),i=e.schedule.isHoliday(e.today),a=r?`<p><strong>Oggi hai l’esame di ${g(r.title)}.</strong></p>`:``,o=n?Q(e,e.extras.get(n.day)):``,s=n?St(e,n.items,n.day,{title:H(n.day),extra:o}):``,c=e.planDay?.extras||[],l=t.some(e=>!e.done&&e.end<=be()),u=`<button type="button" class="ghost" data-recompute>${t.length?`Ricalcola da adesso`:`Controlla di nuovo`}</button>`;return t.length?`
    <div class="pl-cols">
      <div>
        ${St(e,t,e.today,{title:H(e.today),checkable:!0,note:a+(i?Et:``),foot:i?j(e,e.today):`${j(e,e.today)}<div class="pl-foot"><span class="muted">${l?`Per spostare più avanti le voci già passate, ricalcola.`:`Quello che non spunti torna nei prossimi giorni.`}</span>${u}</div>`,extra:Q(e,c,!0)||Ct(e)})}
        ${n?`<section class="card pl-next"><div class="pl-day-head"><h2>${H(n.day)}</h2><span class="muted">${A(x(n.items))}</span></div>${Ot(e,n.items,n.day)}${o}</section>`:``}
      </div>
      <aside>
        ${Tt(e)}
      </aside>
    </div>`:`
      <div class="pl-cols">
        <div>
          <section class="card pl-rest">
            ${a}
            ${i?Et:`<p>Per il resto di oggi non c’è niente nel piano. Le ore di studio vengono dall’<a href="#orario">Orario</a>.</p>${u}`}
            ${j(e,e.today)}
          </section>
          ${c.length?`<section class="card">${Q(e,c,!0)}</section>`:``}
          ${s}
        </div>
        <aside>${Tt(e)}</aside>
      </div>`}function Ot(e,t,n){return`<ul class="pl-brief">${yt(t).map(t=>`
        <li class="pl-act" style="${q(e,t[0].subject_id)}">
          <h4>${Z(e,t)}</h4>
          <p class="pl-meta">${E(t[0].start)}–${E(t.at(-1).end)} · ${bt(e,t,n)}</p>
          ${F(e,t,n)}
          <div class="pl-topics">${X(e,t)}</div>
        </li>`).join(``)}</ul>`}function kt(e){let{days:t}=e.rest;if(!t.length)return Be(e)+`<p class="muted">Non ci sono giorni da programmare.</p>`;let n=new Map;for(let t of u(e.exams,e.today))n.set(t.date,[...n.get(t.date)||[],K(e,t.subjectId).name]);let r=new Map(t.map(e=>[e.day,e.items])),i=[...n.keys()].at(-1);i&&!r.has(i)&&r.set(i,[]);let a=new Map;for(let[e,t]of r){let r=k(e);a.set(r,[...a.get(r)||[],{day:e,items:t,exam:n.get(e)}])}return Be(e)+[...a].map(([t,n])=>{let r=n.flatMap(e=>e.exam||[]);return`
        <details class="card pl-week" data-week="${t}" ${e.openWeeks.has(t)?`open`:``}>
          <summary><h2>${Re(t)}</h2><span class="muted">${A(n.reduce((e,t)=>e+x(t.items),0))}${r.length?` · Esame: ${g(r.join(`, `))}`:``}</span></summary>
          ${n.map(({day:t,items:n,exam:r})=>`
                <div class="pl-date${r?` is-exam`:``}">
                  <div class="pl-date-head"><h3>${V(t,{weekday:`long`})} ${Number(t.slice(8))}</h3>${n.length?`<span class="muted">${A(x(n))}</span>`:``}</div>
                  ${r?`<p><strong>Esame: ${g(r.join(`, `))}</strong></p>`:n.length?Ot(e,n,t)+Q(e,e.extras.get(t)):`<p class="muted">${e.schedule.isHoliday(t)?`Vacanza`:`Libero`}</p>`}
                </div>`).join(``)}
        </details>`}).join(``)}function $(e,t){return e.map(([e,n])=>`<option value="${g(e)}" ${String(e)===String(t)?`selected`:``}>${g(n)}</option>`).join(``)}var At=[`da riscrivere`,`primi esercizi`,`da ripassare`,`da memorizzare`,`già pronto`];function jt(e){if(e.known)return``;let t=e.step===2&&e.re?`altri esercizi`:e.step?At[e.step]:e.part>=1?`studiato`:e.part>0?`iniziato`:``;return t&&` <span class="muted">(${t})</span>`}function Mt(e,n){let r=t(n);if(!r.length)return``;let i=e=>e.step===4,a=r.filter(e=>e.known||i(e)).length;return`
    <details class="pl-secs" data-note="${n.id}" ${e.openNotes.has(n.id)?`open`:``}>
      <summary>${r.length===1?`1 sotto-argomento`:`${r.length} sotto-argomenti`}${a?`, ${a} che sai già`:``}</summary>
      <p class="muted">Spunta quelli che sai già: escono dal piano.</p>
      <ul>${r.map((e,t)=>`
            <li><label><input type="checkbox" data-section="${t}" data-of="${n.id}" ${e.known||i(e)?`checked`:``} ${i(e)&&!e.known?`disabled`:``} />
              <span>${g(e.title)}${jt(e)}</span></label></li>`).join(``)}</ul>
    </details>`}var Nt=[`Non iniziato`,`In corso`,`Studiato`,`Padroneggiato`];function Pt(e,t){let n=y(e,t),r=t.kind===`simulazione`,i=!n&&!t.outside&&se(t)>0?`Fuori dall’obiettivo`:t.outside?`Non è nel Programma`:t.finished_on&&!n?`Fatto il ${U(t.finished_on)}`:n?A(n):`Niente da fare`;return`
    <li class="pl-note">
      <span class="pl-note-title">${J(t)}${t.exam_weight?` <span class="muted">· ${t.exam_weight}% dell’esame</span>`:``}</span>
      <span class="pl-dur">${i}${t.result?` · <button type="button" class="pl-link" data-edit-result="${t.id}" aria-label="Correggi il voto di ${g(t.title)}">${R(t.result)}</button>`:``}</span>
      ${r?``:`<select data-level="${t.id}" aria-label="Livello di ${g(t.title)}">${$((t.program?Nt:te).map((e,t)=>[t,e]),t.level)}</select>
             <select data-difficulty="${t.id}" aria-label="Difficoltà di ${g(t.title)}">${$(Object.entries(c),t.difficulty)}</select>`}
      ${Mt(e,t)}
    </li>`}var Ft=e=>e===1?``:`, durate ${e>1?`allungate`:`accorciate`} del ${Math.round(Math.abs(e-1)*100)}% sui tuoi tempi`;function It(t){let n=t.exams.filter(e=>e.subject_id&&e.status!==`passed`);return(t.paces.size?``:`<p class="muted pl-hint">Le durate per ora sono stime. Dopo qualche sessione avviata con «Segui il Piano», in <a href="#sessioni">Sessioni</a>, si regolano sui tuoi tempi.</p>`)+n.map(n=>{let r=t.notes.filter(e=>e.subject_id===n.subject_id),i=r.reduce((e,n)=>e+y(t,n),0);return`
        <section class="card pl-exam" style="${q(t,n.subject_id)}">
          <div class="pl-exam-head">
            <h2>${g(K(t,n.subject_id).name)}</h2>
          </div>
          ${r.length?`<details data-subject="${n.subject_id}" ${t.openSubjects.has(n.subject_id)?`open`:``}>
                   <summary>${r.length} note, ${A(i)} da fare in tutto</summary>
                   ${r.some(e=>e.program_level!==null)?`<p class="muted pl-hint">Il piano segue lo stato nel Programma. «Non iniziato»: riguardi la lezione e la riscrivi. «In corso»: primi esercizi. «Studiato»: ripasso della teoria e altri esercizi. «Da consolidare»: memorizzi teoremi e definizioni. «Padroneggiato»: esce dal piano.</p>`:``}
                   ${r.some(e=>e.exam_weight!==null)?`<p class="muted pl-hint">La percentuale dice quanto un capitolo pesa nei temi d’esame: chi pesa di più viene prima e ha più esercizi. La calcola il plugin Obsidian dai PDF dei temi.</p>`:``}
                   ${Object.keys(e).map(e=>[e,r.filter(t=>t.kind===e)]).filter(([,e])=>e.length).map(([r,i])=>`<div class="pl-group"><h3>${r===`teoria`?`Teoria`:e[r]}</h3><span class="muted">${A(i.reduce((e,n)=>e+y(t,n),0))} da fare${Ft(ge(t.paces,n.subject_id,r))}</span></div><ul class="pl-notes">${i.map(e=>Pt(t,e)).join(``)}</ul>`).join(``)}
                 </details>`:`<p class="muted">Nessuna nota nel piano per questa materia.</p>`}
        </section>`}).join(``)}function Lt(e,t,n){let r=()=>t.isConnected&&G(e,t,n),a=(e,n,r)=>t.querySelectorAll(e).forEach(e=>e.addEventListener(n,()=>r(e))),o=e=>n.queue=n.queue.then(async()=>{n.error=``;try{await e(),xe(n)}catch(e){n.error=`Errore: ${e.message}. Ricarica la pagina per vedere i dati salvati.`}r()}),s=async(e,t)=>{let r=n.notes.find(t=>t.id===e);r&&await De(n,r,t)};ut(t,n,{save:o,redraw:r}),Ge(t,n,o),ot(t,n,{save:o,redraw:r}),Ue(t,n,{save:o,redraw:r}),Le(t,n.exams,e=>o(async()=>{await e(),n.exams=await _(),await we(n),await v(n)})),a(`[data-outcome-later]`,`click`,e=>{n.askLater.add(e.closest(`[data-confirm]`).dataset.confirm),r()}),a(`[data-tab]`,`click`,e=>{n.tab=e.dataset.tab,r()});let c=(e,t)=>a(`details[data-${e}]`,`toggle`,n=>n.open?t.add(n.dataset[e]):t.delete(n.dataset[e]));c(`subject`,n.openSubjects),c(`note`,n.openNotes),c(`week`,n.openWeeks),a(`[data-done]`,`change`,e=>{let t=e.checked;o(()=>Ee(n,e.dataset.done.split(`,`),t))}),a(`[data-recompute]`,`click`,async()=>{(!(n.planDay?.items||[]).some(e=>!e.done)||await pe(`Rifare il piano di oggi da adesso? Le voci già segnate come fatte restano.`,{ok:`Ricalcola`}))&&o(()=>v(n))});let l=(e,t)=>o(async()=>{await i(e,t),Object.assign(n.exams.find(t=>t.id===e),t),await v(n)});$e(t,n,(e,t)=>o(async()=>{for(let[t,r]of e)await i(t,{plan_goals:r}),Object.assign(n.exams.find(e=>e.id===t),{plan_goals:r});await v(n)}).then(t)),a(`[data-include]`,`change`,e=>l(e.dataset.include,{plan_excluded:!e.checked})),a(`[data-redo]`,`change`,e=>l(e.dataset.redo,{plan_redo:e.checked})),a(`[data-exam]`,`change`,e=>l(e.dataset.exam,{plan_excluded:!1,plan_appointment_id:e.value})),a(`[data-level]`,`change`,e=>o(()=>s(e.dataset.level,{level:Number(e.value),minutes_done:0,finished_on:null,reviews_done:0,review_on:null}))),a(`[data-difficulty]`,`change`,e=>o(()=>s(e.dataset.difficulty,{difficulty:Number(e.value)}))),a(`[data-section]`,`change`,e=>{let t=e.checked;o(()=>{let r=n.notes.find(t=>t.id===e.dataset.of);return s(r.id,h(r,Number(e.dataset.section),t))})})}export{ft as renderPlan};