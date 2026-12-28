import{$t as e,Bn as t,Cn as n,En as r,Et as i,Kn as a,Pt as o,Qt as s,Tt as c,Vn as l,X as u,Zt as d,_t as f,cn as p,dn as m,gn as h,hn as ee,ht as te,it as ne,ln as g,mn as _,nt as re,rt as ie,st as ae,un as v,ut as y,wn as oe}from"./index-DHnH3nA8.js";import{t as se}from"./confirm-poZdUdRg.js";import{n as ce}from"./scene-CnOH7x2a.js";import{C as le,S as ue,_ as de,a as fe,b as pe,d as me,h as he,i as b,l as x,m as ge,n as _e,o as ve,p as ye,r as be,s as xe,u as Se,v as Ce,w as we,x as S,y as Te}from"./state-BmCSidpQ.js";import{n as Ee}from"./obsidian-DHUaQ9iF.js";import{n as C,o as w,r as De,s as Oe,t as T}from"./format-CDnTd9XX.js";import{n as ke,r as Ae,t as je}from"./outcome-DLrn_I6U.js";import{a as E,i as D,n as O,r as k,t as A}from"./format-BkUyhp5g.js";import{n as Me,t as Ne}from"./review-CkWUrI7I.js";var j=e=>Math.max(5,Math.round(e/5)*5),M=(e,t)=>e.notes.find(e=>e.id===t),Pe=e=>new Date(e+`T12:00:00`).toLocaleDateString(`it-IT`,{weekday:`long`,day:`numeric`,month:`long`}),Fe=e=>Te.has(e.type);function N(e){let{noteId:t,itemId:n,picked:r,minutes:i,day:o}=e.did,s=M(e,t),c=n?Ie(e,o,n):null,l=(c?.topics||[]).map(e=>({...e,key:P(s,e),minutes:0})),u=[...l,...S(s).filter(e=>!l.some(t=>t.key===e.key))];return`
    <div class="pl-did" role="group" aria-label="Cosa hai fatto di ${a(s.title)}">
      ${u.length?`<p>Cosa hai fatto di <strong>${a(s.title)}</strong>?</p>
             ${u.length>1?`<label class="pl-did-all"><input type="checkbox" data-did-all ${u.every(e=>r.has(e.key))?`checked`:``} /><span>Tutto</span></label>`:``}
             <ul>${u.map(e=>`<li><label><input type="checkbox" data-did-topic="${a(e.key)}" data-min="${e.minutes}" ${r.has(e.key)?`checked`:``} /><span>${a(e.title)}</span></label></li>`).join(``)}</ul>`:`<p>Hai fatto <strong>${a(s.title)}</strong>.</p>`}
      <div class="pl-did-foot">
        <label>In quanti minuti? <input type="number" data-did-minutes min="1" max="720" inputmode="numeric" value="${i}" /></label>
        <button type="button" data-did-save>Salva</button>
        <button type="button" class="ghost" data-did-close>Annulla</button>
        ${c?`<button type="button" class="ghost" data-did-remove>Non l’ho fatto</button>`:``}
      </div>
      <p class="muted pl-did-error" role="alert" hidden></p>
    </div>`}var P=(e,t)=>ue((e.program||[]).find(e=>e.title===t.title)||t);function Ie(e,t,n){let r=b(e,t);return[...r?.items||[],...r?.extras||[]].find(e=>e.id===n)}var F=(e,t)=>e.did?.key===t;function I(e,t,n){if(n>e.today||!Fe(t[0])||!M(e,t[0].note_ids[0]))return``;let r=t.filter(e=>!e.done),i=(t,n)=>`<button type="button" class="pl-link pl-did-open" data-did="${a(t)}" aria-expanded="${F(e,t)}">${n}</button>${F(e,t)?N(e):``}`,o=t.filter(e=>e.done);return[...o.map(e=>i(`${n}|${e.id}`,o.length+r.length>1?`Modifica quello che hai fatto (${T(D([e]))})`:`Modifica`)),...r.length?[i(`${n}|${r.map(e=>e.id).join(`,`)}`,`Ho finito prima, o solo una parte`)]:[]].join(``)}function Le(e,t){return h(e.exams,e.today).map(({subjectId:n})=>({name:e.subjects.get(n)?.name||`Materia`,notes:e.notes.filter(e=>e.subject_id===n&&t(e))})).filter(e=>e.notes.length).map(e=>`<optgroup label="${a(e.name)}">${e.notes.map(e=>`<option value="${e.id}">${a(e.title)}</option>`).join(``)}</optgroup>`).join(``)}function L(e,t){let n=Le(e,pe);return n?`
    <div class="pl-add">
      <label>Ho fatto anche <select data-did-note="${t}"><option value="">Scegli un argomento…</option>${n}</select></label>
    </div>
    ${F(e,`${t}|+`)?N(e):``}`:``}function Re(e){return e.dropped.length?`
    <section class="card pl-dropped" role="status">
      <p>Non le avevi spuntate e il piano le ha rimesse da fare. Le hai fatte?</p>
      <ul>${e.dropped.map(t=>`<li><span>${a(k(e.notes,t))} <span class="muted">· ${E(t)} · ${T(D([t]))}</span></span><button type="button" class="ghost" data-dropped="${t.id}">L’ho fatta</button></li>`).join(``)}</ul>
      <button type="button" class="pl-link" data-dropped-close>No, va bene così</button>
    </section>`:``}function ze(e){let n=Array.from({length:7},(n,r)=>t(e.today,-r-1));return`
    <details class="card pl-week pl-past" data-past ${e.pastOpen?`open`:``}>
      <summary><h2>Giorni passati</h2><span class="muted">Correggi quello che hai fatto</span></summary>
      ${n.map(t=>{let n=b(e,t),r=[...n?.items||[],...n?.extras||[]].filter(e=>e.done);return`
            <div class="pl-date">
              <div class="pl-date-head"><h3>${Pe(t)}</h3>${r.length?`<span class="muted">${T(D(r))}</span>`:``}</div>
              <div>
                ${r.length?`<ul class="pl-brief">${r.map(n=>`
                            <li class="pl-act" style="--subj:${a(e.subjects.get(n.subject_id)?.color||`#888`)}">
                              <h4>${a(k(e.notes,n))}</h4>
                              <p class="pl-meta">${E(n)} · ${T(D([n]))}</p>
                              ${n.manual&&n.topics.length?`<div class="pl-topics">${n.topics.map(e=>a(e.title)).join(` · `)}</div>`:``}
                              ${I(e,[n],t)}
                            </li>`).join(``)}</ul>`:`<p class="muted">Niente di segnato</p>`}
                ${L(e,t)}
              </div>
            </div>`}).join(``)}
    </details>`}function Be(e,t,{save:n,redraw:r}){let i=(t,n,r)=>e.querySelectorAll(t).forEach(e=>e.addEventListener(n,()=>r(e))),a=n=>{t.did=n,r();let i=e.querySelector(`.pl-did`);i?.scrollIntoView({block:`nearest`}),i?.querySelector(`input`)?.focus({preventScroll:!0})};i(`[data-past]`,`toggle`,e=>t.pastOpen=e.open),i(`[data-did]`,`click`,({dataset:{did:e}})=>{if(F(t,e))return a(null);let[n,r]=e.split(`|`),i=b(t,n),o=[...i.items,...i.extras||[]].filter(e=>r.split(`,`).includes(e.id)),s=M(t,o[0].note_ids[0]),c=o.flatMap(e=>e.topics||[]),l=new Set(c.length?c.map(e=>P(s,e)):S(s).map(e=>e.key));a({key:e,day:n,noteId:s.id,itemId:o[0].done?o[0].id:null,picked:l,minutes:D(o)})}),i(`[data-did-note]`,`change`,e=>{let n=M(t,e.value);if(!n)return;let r=e.dataset.didNote;a({key:`${r}|+`,day:r,noteId:n.id,itemId:null,picked:new Set,minutes:j(m(n))})}),i(`[data-did-close]`,`click`,()=>a(null)),i(`[data-dropped-close]`,`click`,()=>{t.dropped=[],r()}),i(`[data-dropped]`,`click`,e=>{let r=t.dropped.find(t=>t.id===e.dataset.dropped),i=M(t,r.note_ids[0]),a=r.topics?.length?r.topics.map(e=>P(i,e)):S(i).map(e=>e.key);n(async()=>{t.dropped=t.dropped.filter(e=>e!==r),await ye(t,t.today,{note:i,keys:a,minutes:D([r])})})});let o=e.querySelector(`.pl-did`);if(!o)return;let{did:s}=t,c=[...o.querySelectorAll(`[data-did-topic]`)],l=o.querySelector(`[data-did-all]`),u=o.querySelector(`[data-did-minutes]`),d=o.querySelector(`.pl-did-error`),f=!!s.itemId;u.addEventListener(`input`,()=>f=!0);let p=()=>{s.picked=new Set(c.filter(e=>e.checked).map(e=>e.dataset.didTopic)),l&&(l.checked=c.every(e=>e.checked)),f||(u.value=j(c.filter(e=>e.checked).reduce((e,t)=>e+Number(t.dataset.min),0)))};c.forEach(e=>e.addEventListener(`change`,p)),l?.addEventListener(`change`,()=>{c.forEach(e=>e.checked=l.checked),p()}),o.querySelector(`[data-did-save]`).addEventListener(`click`,()=>{let e=Math.round(Number(u.value)),r=c.length&&!s.picked.size?`Scegli almeno un argomento.`:e>=1&&e<=720?``:`Scrivi i minuti, da 1 a 720.`;d.textContent=r,d.hidden=!r,r||(t.did=null,n(()=>ye(t,s.day,{replace:s.itemId,note:M(t,s.noteId),keys:[...s.picked],minutes:e})))}),o.querySelector(`[data-did-remove]`)?.addEventListener(`click`,()=>{t.did=null,n(async()=>{await me(t,s.day,s.itemId),await x(t)})})}var Ve=new Set([`finale`,`correzione`]),He=new Set([`ripasso`,`rifai`]),R=e=>new Date(e+`T12:00:00`).toLocaleDateString(`it-IT`,{weekday:`long`,day:`numeric`,month:`long`});function Ue(e,n,r){let i=h(e.exams,e.today),a=i.find(e=>e.subjectId===n.subject_id);if(!a)return[];let o=new Set(i.flatMap(e=>[e.date,t(e.date,-1)])),s=n.type===`simulazione`,c=s||He.has(n.type)?t(e.today,1):e.today,l=[];for(let n=c;n<t(a.date,-1);n=t(n,1))n!==r&&!o.has(n)&&e.schedule.studyMinutesOn(n)&&(!s||p(e.schedule.blocksOn(n)))&&l.push(n);return l}var We=(e,t)=>`${e}|${t.type}|${t.start}|${t.note_ids[0]}`;function Ge(e,t,n){let r=t.find(e=>!e.done);if(!r||r.fresh||Ve.has(r.type))return``;let i=n===e.today;if(i&&!r.id)return``;let o=We(n,r);if(r.type===`mescolate`)return i?`<button type="button" class="pl-link pl-move-open" data-not-today="${a(o)}">Non oggi</button>`:``;let s=e.moving===o,c=`<button type="button" class="pl-link pl-move-open" data-move="${a(o)}" aria-expanded="${s}">Sposta</button>`;if(!s)return c;let l=Ue(e,r,n);return`
    ${c}
    <div class="pl-move">
      ${i&&r.type!==`simulazione`?`<button type="button" class="ghost" data-not-today="${a(o)}">Non oggi</button>`:``}
      ${l.length?`<label>${i?`oppure`:`Fallo`} <select data-move-day aria-label="Giorno">${l.map(t=>`<option value="${t}">${t===e.today?`oggi`:R(t)}</option>`).join(``)}</select></label>
             <button type="button" class="ghost" data-move-to="${a(o)}">Sposta qui</button>`:`<span class="muted">Non ci sono altri giorni liberi prima dell’esame.</span>`}
    </div>`}function Ke(e){let t=new Set((e.planDay?.items||[]).filter(e=>!e.done).flatMap(e=>e.note_ids)),n=Le(e,e=>e.kind!==`simulazione`&&!t.has(e.id)&&m(e)>0);return n?`
    <div class="pl-add">
      <label>Aggiungi a oggi <select data-add-note><option value="">Scegli un argomento…</option>${n}</select></label>
      <button type="button" class="ghost" data-add>Aggiungi</button>
    </div>`:``}function qe(e,{item:t,title:n,day:r}){let i=`«${a(n)}»`,o=e=>!e.done&&e.type===t.type&&e.note_ids.some(e=>t.note_ids.includes(e));if(t.type===`mescolate`)return`Per oggi niente carte mescolate.`;if(r===e.today){let t=e.planDay?.items.find(o);return t?`${i}: oggi alle ${A(t.start)}.`:`${i}: aggiunto a oggi fra le cose in più, perché le ore di studio sono finite.`}let s=e.rest.days.find(e=>(!r||e.day>=r)&&e.items.some(o));return s?!r||s.day===r?`${i}: ${r?`spostato a`:`non è più oggi, torna`} ${R(s.day)}.`:`${i}: ${R(r)} non c’è più posto, quindi si fa ${R(s.day)}.`:`${i}: non è più nel piano, perché non c’è posto prima dell’esame.`}function Je(e){return e.moved?`
    <p class="card pl-moved" role="status"><span>${qe(e,e.moved)} Il resto del piano si è riordinato.</span>
      ${e.moved.before?`<button type="button" class="ghost" data-undo-move>Annulla</button>`:``}</p>`:``}function Ye(e,t,{save:n,redraw:r}){let i=(t,n)=>e.querySelectorAll(t).forEach(e=>e.addEventListener(`click`,()=>n(e))),a=e=>{let n=e.split(`|`)[0];return(n===t.today?t.planDay.items:t.rest.days.find(e=>e.day===n).items).find(t=>We(n,t)===e)},o=(e,r)=>{let i=a(e),o=k(t.notes,i);t.moving=null,t.moved=null,n(async()=>{let e=t.notes.find(e=>e.id===i.note_ids[0]),n=r===t.today?await _e(t,e):await fe(t,i,r);t.moved={item:i,title:o,day:r,before:n}})};i(`[data-move]`,n=>{t.moving=t.moving===n.dataset.move?null:n.dataset.move,r(),e.querySelector(`[data-move="${CSS.escape(n.dataset.move)}"]`)?.focus()}),i(`[data-not-today]`,e=>o(e.dataset.notToday,null)),i(`[data-move-to]`,t=>o(t.dataset.moveTo,e.querySelector(`[data-move-day]`).value)),i(`[data-add]`,()=>{let r=t.notes.find(t=>t.id===e.querySelector(`[data-add-note]`).value);r&&(t.moved=null,n(async()=>{let e=await _e(t,r);t.moved={item:{type:r.kind,note_ids:[r.id]},title:r.title,day:t.today,before:e}}))}),i(`[data-undo-move]`,()=>{let{before:e}=t.moved;t.moved=null,n(()=>Ce(t,e))})}var Xe=6,Ze=e=>e.replace(/ (?=\d)/g,`\xA0`),Qe=(e,t=e.title)=>`<a class="pl-prog" href="#programma/${e.subject_id}/${e.id}" title="Apri nel Programma: ${a(e.title)}">${a(Ze(t))}</a>`;function z(e,t){let n=new Map;for(let r of t){let t=e.places.get(r.id)||null;n.set(t,[...n.get(t)||[],r])}let r=e=>e.map(e=>e.html).join(` · `);return[...n].map(([e,t])=>e?`<div class="pl-lesson">${Qe(e,t.length===1&&t[0].id===e.id?`Nel Programma`:e.title)}: ${r(t)}</div>`:n.size>1?`<div class="pl-lesson">${r(t)}</div>`:r(t)).join(``)}function $e(e,t){let n=le(t,e).map(e=>Qe(e));if(!n.length)return``;let r=n.length>7?n.splice(Xe):[],i=r.length?`<details class="pl-more"><summary>e altre ${r.length} parti</summary>${r.join(` · `)}</details>`:``;return`<div class="pl-lesson"><span class="muted">Nel Programma:</span> ${n.join(` · `)}${i}</div>`}var et=e=>e.toLocaleString(`it-IT`,{maximumFractionDigits:2}),tt=({score:e,max:t})=>`${et(e)}/${et(t)}`,nt=(e,t)=>e.notes.filter(e=>e.subject_id===t&&e.result).sort((e,t)=>e.result.day.localeCompare(t.result.day)||e.position-t.position);function rt(e,t){let n=nt(e,t);return n.length?`<p class="pl-meta">Simulazioni: ${n.map(e=>tt(e.result)).join(`, `)}</p>`:``}function it(e){let t=_(e.notes).filter(t=>!e.askLater.has(t.id)),n=e.notes.find(t=>t.id===e.editResult);return(n?[n]:t).map(t=>at(e,t)).join(``)}function at(e,t){let{name:n,color:r}=e.subjects.get(t.subject_id)||{name:`Materia`,color:`#888`},i=t.result?.max??nt(e,t.subject_id).at(-1)?.result.max??``,o=e.notes.filter(e=>e.subject_id===t.subject_id&&e.kind===`teoria`);return`
    <form class="card pl-result" data-result="${t.id}" style="--subj:${a(r||`#888`)}">
      <h2>Com’è andata ${a(t.title)}?</h2>
      <p class="muted">${a(n)}</p>
      <div class="pl-score">
        <label>Punti <input name="score" type="number" min="0" step="any" inputmode="decimal" required value="${t.result?.score??``}" /></label>
        <label>su <input name="max" type="number" min="1" step="any" inputmode="decimal" required value="${i}" /></label>
      </div>
      ${o.length?`<fieldset>
               <legend>Su quali argomenti hai perso punti?</legend>
               <p class="muted">Tornano nel piano con più tempo, esercizi compresi. Se è andato tutto bene, non spuntare niente.</p>
               <ul>${o.map(e=>`<li><label><input type="checkbox" name="weak" value="${e.id}" ${t.result?.weak.includes(e.id)?`checked`:``} /><span>${a(e.title)}</span></label></li>`).join(``)}</ul>
             </fieldset>`:``}
      <div class="pl-result-actions">
        <button type="submit">Salva</button>
        <button type="button" class="ghost" data-result-later>${t.result?`Annulla`:`Più tardi`}</button>
      </div>
    </form>`}function ot(e,t,{save:n,redraw:r}){e.querySelectorAll(`[data-result]`).forEach(e=>{let i=t.notes.find(t=>t.id===e.dataset.result);e.max.addEventListener(`input`,()=>e.score.setCustomValidity(``)),e.score.addEventListener(`input`,()=>e.score.setCustomValidity(``)),e.addEventListener(`submit`,r=>{r.preventDefault();let a=new FormData(e),o={score:Number(a.get(`score`)),max:Number(a.get(`max`)),weak:a.getAll(`weak`)};if(o.score>o.max)return e.score.setCustomValidity(`I punti superano il massimo.`),e.score.reportValidity();n(async()=>{await he(t,i,o),t.editResult=null})}),e.querySelector(`[data-result-later]`).addEventListener(`click`,()=>{t.askLater.add(i.id),t.editResult=null,r()})}),e.querySelectorAll(`[data-edit-result]`).forEach(n=>n.addEventListener(`click`,()=>{t.editResult=n.dataset.editResult,r(),e.querySelector(`[data-result]`)?.scrollIntoView({block:`center`})}))}var st=[[`today`,`Oggi`],[`calendar`,`Calendario`],[`notes`,`Argomenti`]],ct=6,B=(e,t)=>new Date(e+`T12:00:00`).toLocaleDateString(`it-IT`,t),V=e=>B(e,{weekday:`long`,day:`numeric`,month:`long`}),H=e=>B(e,{day:`numeric`,month:`short`});async function lt(e){e.innerHTML=`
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
  `;let n=e.querySelector(`#pl-status`),r=e.querySelector(`#pl-body`);try{let e=l(),[a,o,s,d,p,m,h,ee,g]=await Promise.all([te(),y(),ie(),ne(),i(),c(),u(e),re(),ae()]),_=await f([...new Set(a.map(e=>e.subject_id))]);if(!r.isConnected)return;let v=await xe({today:e,notes:a,exams:o,subjects:new Map(s.map(e=>[e.id,e])),schedule:De({blocks:d,plan:p,days:m,events:g}),planDay:h,items:ee,programNotes:_});if(!r.isConnected)return;ht(n,r,Object.assign(v,{tab:`today`,askLater:new Set,editResult:null,openSubjects:new Set,openNotes:new Set,openWeeks:new Set([w(e),w(t(e,7))]),moving:null,moved:null,did:null,pastOpen:!1,error:``,queue:Promise.resolve()}))}catch(e){n.textContent=`Errore: `+(e.message||String(e))}}function ut({share:e,missing:t},n){let r=n.filter(n=>!n.missing&&(t||n.share>e)),i=r.filter((e,t)=>e.share>(r[t-1]?.share??-1));if(!i.length)return``;let a=e=>e.share===100?`tutto`:e.share?`${U(e.share)} degli esercizi`:`solo la teoria`;return` Studiando di più ogni giorno: con ${i.map(e=>`${T(e.minutes)} entra ${a(e)}`).join(`, con `)}.`}function dt({hours:e}){return!e||e.share===1?``:` Negli ultimi giorni hai studiato in media ${T(e.real)} su ${T(e.planned)}: da domani il piano conta su circa ${U(Math.round(e.share*100))} delle ore, il resto è negli extra.`}var U=e=>`${[8,11].includes(e)||e>=80&&e<90?`l’`:`il `}${e}%`;function ft(e){let n=h(e.exams,e.today);if(!e.notes.length)return`Non ci sono ancora note da studiare nel piano.`;if(!n.length)return`Nessun esame nel piano: scegli qui sotto quali programmare.`;let{share:r,missing:i,cut:a,unplaced:o}=e.rest,s=Oe(w(e.today),t(n.at(-1).date,-1)).find(t=>t>e.today&&!e.schedule.weekIdOn(t)),c=s?` Attenzione: l’Orario è vuoto nella settimana ${C(s)}.`:o.length?` ${o.length===1?`Una simulazione non trova`:`${o.length} simulazioni non trovano`} un blocco di 3 ore libero.`:``,l=`${s?``:ut(e.rest,e.moreTime)}${dt(e)}`;return i?`Le ore non bastano per tutto: il piano fa stare il possibile, prima la teoria.${l}${c}`:r<100?`Entra tutta la teoria e ${U(r)} degli esercizi: ne restano fuori ${T(a)}.${l}${c}`:`Entra tutto, esercizi compresi.${dt(e)}${c}`}function pt(e,t){let n=t.subject_id,{shares:r,missingTheory:i,unplaced:a}=e.rest;if(!e.notes.some(e=>e.subject_id===n))return`Nessun argomento caricato: per ora non c’è niente da programmare`;if(!r.has(n))return`Nel piano`;let o=i.get(n)||0,s=r.get(n),c=a.filter(e=>e.subject_id===n).length,l=o?`Restano fuori ${T(o)} di teoria e gli esercizi`:s===100?`Entra tutto`:s?`Tutta la teoria e ${U(s)} degli esercizi`:`Solo la teoria, senza esercizi`;return c?`${l}; ${c===1?`1 simulazione fuori`:`${c} simulazioni fuori`}`:l}function mt(e){let t=e.exams.filter(e=>e.subject_id&&e.status!==`passed`);return t.length?`
    <section class="card pl-choose">
      <h2>Esami da programmare</h2>
      <ul>
        ${t.map(t=>{let n=g(t,e.today),r=ee(t,e.today),i=r||n.find(e=>e.id===t.plan_appointment_id)||n[0],o=a(W(e,t.subject_id).name);return`
              <li class="${r?``:`is-off`}" style="${G(e,t.subject_id)}">
                <label class="pl-pick"><input type="checkbox" data-include="${t.id}" ${r?`checked`:``} ${n.length?``:`disabled`} /><strong>${o}</strong></label>
                ${n.length?`<select data-exam="${t.id}" aria-label="Appello di ${o}">${$(n.map(e=>[e.id,`${e.label||`Appello`}, ${H(e.exam_date)}`]),i.id)}</select>`:`<a href="#esami">Aggiungi un appello</a>`}
                ${r?`<label class="pl-redo"><input type="checkbox" data-redo="${t.id}" ${t.plan_redo===!1?``:`checked`} />Rifai gli esercizi</label>`:``}
                <span class="muted">${r?pt(e,t):n.length?`Fuori dal piano`:`Nessun appello in programma`}</span>
              </li>`}).join(``)}
      </ul>
    </section>`:``}function ht(e,t,n){e.textContent=ft(n),ce(`piano`,n),t.innerHTML=`
    ${n.error?`<p class="muted tt-err" role="alert">${a(n.error)}</p>`:``}
    ${Ae(n.exams,n.today).filter(({exam:e,appt:t})=>!e.plan_excluded&&!n.askLater.has(t.id)).map(e=>ke(e,{later:!0})).join(``)}
    ${it(n)}
    ${Je(n)}
    ${Re(n)}
    ${mt(n)}
    <div class="tt-tabs" role="group" aria-label="Vista del piano">
      ${st.map(([e,t])=>`<button type="button" class="ghost tt-tab${n.tab===e?` active`:``}" data-tab="${e}" aria-pressed="${n.tab===e}">${t}</button>`).join(``)}
    </div>
    ${n.tab===`today`?Ct(n):n.tab===`calendar`?wt(n):kt(n)}
  `,At(e,t,n)}var W=(e,t)=>e.subjects.get(t)||{name:`Materia`,color:`#888`},G=(e,t)=>`--subj:${a(W(e,t).color||`#888`)}`;function K(e,t=e.title,n=``){return`<a href="${a(Ee(e.vault_path,n))}" title="Apri in Obsidian">${a(t)}</a>`}var q=(e,t)=>t.note_ids.map(t=>e.notes.find(e=>e.id===t)).filter(Boolean);function J(e,t){let[n]=t;if(n.type===`correzione`)return`Rivedi gli errori e scrivi il voto`;let i=q(e,n);if(n.type===`finale`){let e=`Formule, errori tipici e correzioni delle simulazioni`;return i.length?`${e}: ${i.map(e=>K(e)).join(` · `)}`:e}if([`ripasso`,`mescolate`,`rifai`].includes(n.type))return Me(e,n)+$e(e,i);if(!i.length)return``;let a=new Map;for(let e of t.flatMap(e=>e.topics||[]))a.has(e.title)||a.set(e.title,e);let o=[...a.values()].every(e=>e.review),s=[...a.values()].map(e=>{let{title:t,again:n}=e,a=r(i[0]).find(e=>e.title===t),s=K(i[0],t,a?.anchor??t);return{id:a?.id,html:s+(n?` (continua)`:``)+(e.review&&!o?` (ripasso)`:``)}}),c=o&&s.length?`Ripasso veloce: `:``,l=n.type===`teoria`&&s.length?``:$e(e,i);if(s.length<=7)return c+z(e,s)+l;let u=s.slice(ct);return`${c}${z(e,s.slice(0,ct))}<details class="pl-more"><summary>e altri ${u.length} argomenti</summary>${z(e,u)}</details>${l}`}function Y(e,t){if(O(t))return E(t);let[n]=q(e,t);return n?K(n):`Nota eliminata`}function gt(e){let t=[];for(let n of e){let e=t.at(-1)?.[0];e&&e.type===n.type&&e.subject_id===n.subject_id&&e.note_ids.join()===n.note_ids.join()?t.at(-1).push(n):t.push([n])}return t}function _t(e,t,n){let[r]=t,i=q(e,r).some(e=>e.plan_pin&&e.plan_from<=n&&e.kind===r.type),o=O(r)?``:`${s[r.type]} · `;return`<span class="pl-subject">${a(W(e,r.subject_id).name)}</span> · ${o}${T(D(t))}${i?` · scelto da te`:``}${r.auto?` · segnato nel Programma`:``}`}function vt(e,t,n,r){return`
    <li class="pl-act${t.every(e=>e.done)?` is-done`:``}" style="${G(e,t[0].subject_id)}">
      <h3>${Y(e,t[0])}</h3>
      <p class="pl-meta">${_t(e,t,n)}</p>
      ${Ge(e,t,n)}
      <ul class="pl-rows">${t.map(t=>{let n=`${A(t.start)}–${A(t.end)}`;return`
            <li class="pl-row${t.done?` is-done`:``}">
              ${r?`<label class="pl-time"><input type="checkbox" data-done="${t.id}" ${t.done?`checked`:``} aria-label="Fatto dalle ${A(t.start)} alle ${A(t.end)}" />${n}</label>`:`<span class="pl-time">${n}</span>`}
              <div class="pl-topics">${J(e,[t])}</div>
            </li>`}).join(``)}</ul>
      ${r?I(e,t,n):``}
    </li>`}function yt(e,t,n,{title:r,checkable:i=!1,note:a=``,foot:o=``,extra:s=``}){let c=D(t.filter(e=>e.done)),l=T(D(t));return`
    <section class="card pl-day">
      <div class="pl-day-head">
        <h2>${r}</h2>
        ${t.length?`<span class="muted">${i?`${T(c)} fatte su ${l}`:l}</span>`:``}
      </div>
      ${a}
      ${t.length?`<ul class="pl-acts">${gt(t).map(t=>vt(e,t,n,i)).join(``)}</ul>`:``}
      ${o}
      ${s}
    </section>`}function X(e,t,n=!1){return t?.length?`
    <div class="pl-extra">
      <div class="pl-extra-head"><h3>In più, per arrivare al 100%</h3><span>${T(D(t))}</span></div>
      ${n?`<p class="muted">Solo se ti avanza tempo: quello che non fai si divide nei giorni dopo.</p>`:``}
      <ul>${t.map(t=>{let r=`<strong>${Y(e,t)}</strong> <span class="pl-meta">${a(W(e,t.subject_id).name)} · ${s[t.type]} · ${T(D([t]))}</span>`,i=J(e,[t]);return`
            <li class="${t.done?`is-done`:``}">
              ${n?`<input type="checkbox" data-done="${t.id}" ${t.done?`checked`:``} aria-label="Fatto in più" />`:``}
              <div>${r}${i?`<div class="pl-topics">${i}</div>`:``}</div>
            </li>`}).join(``)}</ul>
    </div>`:``}function bt(e){let t=[...e.extras.keys()].filter(t=>t>e.today).sort()[0];return t?`<p class="muted pl-extra-none">Gli extra per arrivare al 100% cominciano ${V(t)}.</p>`:``}function xt(e,t){let n=Math.round((new Date(t+`T12:00:00`)-new Date(e.today+`T12:00:00`))/864e5);return n===1?`domani`:`tra ${n} giorni`}function Z(e){let t=h(e.exams,e.today);return t.length?`
    <section class="card pl-exams">
      <h2>Esami</h2>
      ${t.map(t=>{let n=e.notes.filter(e=>e.subject_id===t.subjectId),r=n.reduce((e,t)=>e+m(t),0),i=n.reduce((e,t)=>e+t.minutes_done,0),o=i+r?Math.round(i/(i+r)*100):100;return`
            <div class="pl-goal" style="${G(e,t.subjectId)}">
              <div class="pl-goal-head"><strong>${a(W(e,t.subjectId).name)}</strong><span>${xt(e,t.date)}</span></div>
              <div class="pl-bar" role="img" aria-label="Studiato il ${o}%"><i style="width:${o}%"></i></div>
              <p class="pl-meta">${H(t.date)} · ${i?`${T(i)} fatte, `:``}${T(r)} da fare</p>
              ${rt(e,t.subjectId)}
            </div>`}).join(``)}
    </section>`:``}var St=`<p>Oggi è vacanza: lo studio passa agli altri giorni. Per studiare lo stesso, togli la vacanza dal calendario della <a href="#home">Home</a>.</p>`;function Ct(e){let t=e.planDay?.items||[],n=e.rest.days.find(e=>e.items.length),r=e.exams.find(t=>(t.exam_appointments||[]).some(n=>n.exam_date===e.today&&n.outcome===`scheduled`&&!t.plan_excluded)),i=e.schedule.isHoliday(e.today),o=r?`<p><strong>Oggi hai l’esame di ${a(r.title)}.</strong></p>`:``,s=n?X(e,e.extras.get(n.day)):``,c=n?yt(e,n.items,n.day,{title:V(n.day),extra:s}):``,l=e.planDay?.extras||[],u=t.some(e=>!e.done&&e.end<=ve()),d=`<button type="button" class="ghost" data-recompute>${t.length?`Ricalcola da adesso`:`Controlla di nuovo`}</button>`;return t.length?`
    <div class="pl-cols">
      <div>
        ${yt(e,t,e.today,{title:V(e.today),checkable:!0,note:o+(i?St:``),foot:i?L(e,e.today):`${Ke(e)}${L(e,e.today)}<div class="pl-foot"><span class="muted">${u?`Per spostare più avanti le voci già passate, ricalcola.`:`Quello che non spunti torna nei prossimi giorni.`}</span>${d}</div>`,extra:X(e,l,!0)||bt(e)})}
        ${n?`<section class="card pl-next"><div class="pl-day-head"><h2>${V(n.day)}</h2><span class="muted">${T(D(n.items))}</span></div>${Q(e,n.items,n.day)}${s}</section>`:``}
      </div>
      <aside>
        ${Z(e)}
      </aside>
    </div>`:`
      <div class="pl-cols">
        <div>
          <section class="card pl-rest">
            ${o}
            ${i?St:`<p>Per il resto di oggi non c’è niente nel piano. Le ore di studio vengono dall’<a href="#orario">Orario</a>.</p>${d}${Ke(e)}`}
            ${L(e,e.today)}
          </section>
          ${l.length?`<section class="card">${X(e,l,!0)}</section>`:``}
          ${c}
        </div>
        <aside>${Z(e)}</aside>
      </div>`}function Q(e,t,n){return`<ul class="pl-brief">${gt(t).map(t=>`
        <li class="pl-act" style="${G(e,t[0].subject_id)}">
          <h4>${Y(e,t[0])}</h4>
          <p class="pl-meta">${A(t[0].start)}–${A(t.at(-1).end)} · ${_t(e,t,n)}</p>
          ${Ge(e,t,n)}
          <div class="pl-topics">${J(e,t)}</div>
        </li>`).join(``)}</ul>`}function wt(e){let{days:t}=e.rest;if(!t.length)return ze(e)+`<p class="muted">Non ci sono giorni da programmare.</p>`;let n=new Map;for(let t of h(e.exams,e.today))n.set(t.date,[...n.get(t.date)||[],W(e,t.subjectId).name]);let r=new Map(t.map(e=>[e.day,e.items])),i=[...n.keys()].at(-1);i&&!r.has(i)&&r.set(i,[]);let o=new Map;for(let[e,t]of r){let r=w(e);o.set(r,[...o.get(r)||[],{day:e,items:t,exam:n.get(e)}])}return ze(e)+[...o].map(([t,n])=>{let r=n.flatMap(e=>e.exam||[]);return`
        <details class="card pl-week" data-week="${t}" ${e.openWeeks.has(t)?`open`:``}>
          <summary><h2>${C(t)}</h2><span class="muted">${T(n.reduce((e,t)=>e+D(t.items),0))}${r.length?` · Esame: ${a(r.join(`, `))}`:``}</span></summary>
          ${n.map(({day:t,items:n,exam:r})=>`
                <div class="pl-date${r?` is-exam`:``}">
                  <div class="pl-date-head"><h3>${B(t,{weekday:`long`})} ${Number(t.slice(8))}</h3>${n.length?`<span class="muted">${T(D(n))}</span>`:``}</div>
                  ${r?`<p><strong>Esame: ${a(r.join(`, `))}</strong></p>`:n.length?Q(e,n,t)+X(e,e.extras.get(t)):`<p class="muted">${e.schedule.isHoliday(t)?`Vacanza`:`Libero`}</p>`}
                </div>`).join(``)}
        </details>`}).join(``)}function $(e,t){return e.map(([e,n])=>`<option value="${a(e)}" ${String(e)===String(t)?`selected`:``}>${a(n)}</option>`).join(``)}function Tt(e){if(e.known)return``;let t=e.missing===0?`già pronto`:e.part>=1?`studiato`:e.part>0?`iniziato`:v(e)?`solo ripasso`:``;return t&&` <span class="muted">(${t})</span>`}function Et(e,t){let n=oe(t);if(!n.length)return``;let r=e=>e.missing===0,i=n.filter(e=>e.known||r(e)).length;return`
    <details class="pl-secs" data-note="${t.id}" ${e.openNotes.has(t.id)?`open`:``}>
      <summary>${n.length===1?`1 sotto-argomento`:`${n.length} sotto-argomenti`}${i?`, ${i} che sai già`:``}</summary>
      <p class="muted">Spunta quelli che sai già: escono dal piano.</p>
      <ul>${n.map((e,n)=>`
            <li><label><input type="checkbox" data-section="${n}" data-of="${t.id}" ${e.known||r(e)?`checked`:``} ${r(e)&&!e.known?`disabled`:``} />
              <span>${a(e.title)}${Tt(e)}</span></label></li>`).join(``)}</ul>
    </details>`}function Dt(t,n){let r=m(n),i=n.kind===`simulazione`,o=n.outside?`Non è nel Programma`:n.finished_on?`Fatto il ${H(n.finished_on)}`:r?T(r):`Niente da fare`;return`
    <li class="pl-note">
      <span class="pl-note-title">${K(n)}${n.exam_weight?` <span class="muted">· ${n.exam_weight}% dell’esame</span>`:``}</span>
      <span class="pl-dur">${o}${n.result?` · <button type="button" class="pl-link" data-edit-result="${n.id}" aria-label="Correggi il voto di ${a(n.title)}">${tt(n.result)}</button>`:``}</span>
      ${i?``:`<select data-level="${n.id}" aria-label="Livello di ${a(n.title)}">${$(e.map((e,t)=>[t,e]),n.level)}</select>
             <select data-difficulty="${n.id}" aria-label="Difficoltà di ${a(n.title)}">${$(Object.entries(d),n.difficulty)}</select>`}
      ${Et(t,n)}
    </li>`}var Ot=e=>e===1?``:`, durate ${e>1?`allungate`:`accorciate`} del ${Math.round(Math.abs(e-1)*100)}% sui tuoi tempi`;function kt(e){let t=e.exams.filter(e=>e.subject_id&&e.status!==`passed`);return(e.paces.size?``:`<p class="muted pl-hint">Le durate per ora sono stime. Dopo qualche sessione avviata con «Segui il Piano», in <a href="#sessioni">Sessioni</a>, si regolano sui tuoi tempi.</p>`)+t.map(t=>{let n=e.notes.filter(e=>e.subject_id===t.subject_id),r=n.reduce((e,t)=>e+m(t),0);return`
        <section class="card pl-exam" style="${G(e,t.subject_id)}">
          <div class="pl-exam-head">
            <h2>${a(W(e,t.subject_id).name)}</h2>
          </div>
          ${n.length?`<details data-subject="${t.subject_id}" ${e.openSubjects.has(t.subject_id)?`open`:``}>
                   <summary>${n.length} note, ${T(r)} da fare in tutto</summary>
                   ${n.some(e=>e.program_level!==null)?`<p class="muted pl-hint">La teoria segue il Programma: un argomento «Studiato» diventa un ripasso veloce, uno «Padroneggiato» esce dal piano.</p>`:``}
                   ${n.some(e=>e.exam_weight!==null)?`<p class="muted pl-hint">La percentuale dice quanto un capitolo pesa nei temi d’esame: chi pesa di più viene prima e ha più esercizi. La calcola il plugin Obsidian dai PDF dei temi.</p>`:``}
                   ${Object.keys(s).map(e=>[e,n.filter(t=>t.kind===e)]).filter(([,e])=>e.length).map(([n,r])=>`<div class="pl-group"><h3>${s[n]}</h3><span class="muted">${T(r.reduce((e,t)=>e+m(t),0))} da fare${Ot(we(e.paces,t.subject_id,n))}</span></div><ul class="pl-notes">${r.map(t=>Dt(e,t)).join(``)}</ul>`).join(``)}
                 </details>`:`<p class="muted">Nessuna nota nel piano per questa materia.</p>`}
        </section>`}).join(``)}function At(e,t,r){let i=()=>t.isConnected&&ht(e,t,r),a=(e,n,r)=>t.querySelectorAll(e).forEach(e=>e.addEventListener(n,()=>r(e))),s=e=>{r.queue=r.queue.then(async()=>{r.error=``;try{await e(),be(r)}catch(e){r.error=`Errore: ${e.message}. Ricarica la pagina per vedere i dati salvati.`}i()})},c=async(e,t)=>{let n=r.notes.find(t=>t.id===e);n&&await ge(r,n,t)};ot(t,r,{save:s,redraw:i}),Ne(t,r,s),Ye(t,r,{save:s,redraw:i}),Be(t,r,{save:s,redraw:i}),je(t,r.exams,e=>s(async()=>{await e(),r.exams=await y(),await Se(r),await x(r)})),a(`[data-outcome-later]`,`click`,e=>{r.askLater.add(e.closest(`[data-confirm]`).dataset.confirm),i()}),a(`[data-tab]`,`click`,e=>{r.tab=e.dataset.tab,i()});let l=(e,t)=>a(`details[data-${e}]`,`toggle`,n=>n.open?t.add(n.dataset[e]):t.delete(n.dataset[e]));l(`subject`,r.openSubjects),l(`note`,r.openNotes),l(`week`,r.openWeeks),a(`[data-done]`,`change`,e=>{let t=e.checked;s(()=>de(r,e.dataset.done,t))}),a(`[data-recompute]`,`click`,async()=>{(!(r.planDay?.items||[]).some(e=>!e.done)||await se(`Rifare il piano di oggi da adesso? Le voci già segnate come fatte restano.`,{ok:`Ricalcola`}))&&s(()=>x(r))});let u=(e,t)=>s(async()=>{await o(e,t),Object.assign(r.exams.find(t=>t.id===e),t),await x(r)});a(`[data-include]`,`change`,e=>u(e.dataset.include,{plan_excluded:!e.checked})),a(`[data-redo]`,`change`,e=>u(e.dataset.redo,{plan_redo:e.checked})),a(`[data-exam]`,`change`,e=>u(e.dataset.exam,{plan_excluded:!1,plan_appointment_id:e.value})),a(`[data-level]`,`change`,e=>s(()=>c(e.dataset.level,{level:Number(e.value),minutes_done:0,finished_on:null,reviews_done:0,review_on:null}))),a(`[data-difficulty]`,`change`,e=>s(()=>c(e.dataset.difficulty,{difficulty:Number(e.value)}))),a(`[data-section]`,`change`,e=>{let t=e.checked;s(()=>{let i=r.notes.find(t=>t.id===e.dataset.of);return c(i.id,n(i,Number(e.dataset.section),t))})})}export{lt as renderPlan};