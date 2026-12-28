import{$t as e,Bn as t,Cn as n,En as r,Et as i,Kn as a,Pt as o,Qt as s,Tt as c,Vn as l,X as u,Zt as d,_t as f,cn as p,dn as m,gn as h,hn as ee,ht as te,it as ne,ln as re,mn as ie,nt as ae,rt as oe,st as se,un as g,ut as ce,wn as le}from"./index-dw-Rez_A.js";import{t as ue}from"./confirm-uSADZOJc.js";import{n as de}from"./scene-CnOH7x2a.js";import{C as _,E as fe,S as pe,T as me,a as he,b as ge,d as _e,g as ve,h as ye,i as v,l as y,m as be,n as xe,o as Se,p as b,r as Ce,s as we,u as Te,v as Ee,w as De,x as Oe,y as ke}from"./state-k2qYLAQO.js";import{n as Ae}from"./obsidian-DHUaQ9iF.js";import{n as je,o as x,r as Me,s as Ne,t as S}from"./format-DIk9v5nd.js";import{n as Pe,r as Fe,t as Ie}from"./outcome-Dt3sHdju.js";import{a as C,i as w,n as Le,r as T,t as E}from"./format-fGLRuumC.js";import{n as Re,t as ze}from"./review-D8O3x0MR.js";var Be=e=>Math.max(5,Math.round(e/5)*5),D=(e,t)=>e.notes.find(e=>e.id===t),Ve=e=>new Date(e+`T12:00:00`).toLocaleDateString(`it-IT`,{weekday:`long`,day:`numeric`,month:`long`}),He=e=>Oe.has(e.type),Ue=(e,t)=>`<li><label><input type="checkbox" data-did-topic="${a(t.key)}" data-min="${t.minutes}" data-title="${a(t.title)}" ${e.did.picked.has(t.key)?`checked`:``} /><span>${a(t.title)}${t.review?` <span class="muted">(da ripassare)</span>`:``}</span></label></li>`,We=(e,t=``)=>`
  <div class="pl-did-foot">
    <label>In quanti minuti? <input type="number" data-did-minutes min="1" max="720" inputmode="numeric" value="${e||``}" /></label>
    <button type="button" data-did-save>Salva</button>
    <button type="button" class="ghost" data-did-close>Annulla</button>
    ${t}
  </div>
  <p class="muted pl-did-error" role="alert" hidden></p>`;function Ge(e,t){let n=new Map;for(let r of t){let t=e.places.get(r.key)||null;n.set(t,[...n.get(t)||[],r])}return[...n].map(([t,n])=>`${t&&t.id!==n[0].key?`<h5>${a(t.title)}</h5>`:``}<ul>${n.map(t=>Ue(e,t)).join(``)}</ul>`).join(``)}function Ke(e){let{noteId:t,itemId:n,picked:r,minutes:i,day:o}=e.did,s=D(e,t),c=n?qe(e,o,n):null,l=(c?.topics||[]).map(e=>({...e,key:O(s,e),minutes:0})),u=[...l,..._(s).filter(e=>!l.some(t=>t.key===e.key))];return`
    <div class="pl-did" role="group" aria-label="Cosa hai fatto di ${a(s.title)}">
      ${u.length?`<p>Cosa hai fatto di <strong>${a(s.title)}</strong>?</p>
             ${u.length>1?`<label class="pl-did-all"><input type="checkbox" data-did-all ${u.every(e=>r.has(e.key))?`checked`:``} /><span>Tutto</span></label>`:``}
             ${Ge(e,u)}`:`<p>Hai fatto <strong>${a(s.title)}</strong>.</p>`}
      ${We(i,c?`<button type="button" class="ghost" data-did-remove>Non l’ho fatto</button>`:``)}
    </div>`}var O=(e,t)=>me((e.program||[]).find(e=>e.title===t.title)||t);function qe(e,t,n){let r=v(e,t);return[...r?.items||[],...r?.extras||[]].find(e=>e.id===n)}var k=(e,t)=>e.did?.key===t;function A(e,t,n){if(n>e.today||!He(t[0])||!D(e,t[0].note_ids[0]))return``;let r=t.filter(e=>!e.done),i=(t,n)=>`<button type="button" class="pl-link pl-did-open" data-did="${a(t)}" aria-expanded="${k(e,t)}">${n}</button>${k(e,t)?Ke(e):``}`,o=t.filter(e=>e.done);return[...o.map(e=>i(`${n}|${e.id}`,o.length+r.length>1?`Modifica quello che hai fatto (${S(w([e]))})`:`Modifica`)),...r.length?[i(`${n}|${r.map(e=>e.id).join(`,`)}`,`Ho finito prima, o solo una parte`)]:[]].join(``)}function j(e,t){return h(e.exams,e.today).map(({subjectId:n})=>({name:e.subjects.get(n)?.name||`Materia`,notes:e.notes.filter(e=>e.subject_id===n&&t(e))})).filter(e=>e.notes.length).map(e=>`<optgroup label="${a(e.name)}">${e.notes.map(e=>`<option value="${e.id}">${a(e.title)}</option>`).join(``)}</optgroup>`).join(``)}function M(e,t){let n=new Map;for(let r of e.notes){if(r.subject_id!==t||r.kind!==`teoria`||!r.program)continue;let e=new Map(_(r).map(e=>[e.id,e]));for(let t of r.program)n.get(t.id)?.open||n.set(t.id,{...t,...e.get(t.id),note:r,open:e.has(t.id),review:g(t)})}let r=new Map;for(let[t,i]of e.places){let e=n.get(t);e&&(r.has(i)||r.set(i,{place:i,open:[],done:[]}),r.get(i)[e.open?`open`:`done`].push(e))}return[...r.values()]}var Je=(e,t)=>M(e,t).flatMap(e=>e.open),Ye=e=>pe(e)&&!(e.kind===`teoria`&&e.program);function Xe(e,{place:t,open:n,done:r}){let i=[...n,...r].map(e=>a(e.title)).join(` · `);return`
    <details class="pl-did-lesson" data-did-lesson="${t.id}" ${e.did.lessons.has(t.id)?`open`:``}>
      <summary><strong>${a(t.title)}</strong><span class="muted">${n.length?`${n.length} da fare`:`tutto fatto`}</span><span class="muted pl-did-hint">${i}</span></summary>
      ${n.length?`<ul>${n.map(t=>Ue(e,t)).join(``)}</ul>`:``}
      ${r.length?`<p class="muted">Già fatti: ${r.map(e=>a(e.title)).join(` · `)}</p>`:``}
    </details>`}var N=(e,t)=>t===e.today&&!e.schedule.isHoliday(t),P=e=>`
  <div class="pl-rate pl-did-mode" role="group" aria-label="Cosa vuoi aggiungere">
    <button type="button" data-did-mode="done" aria-pressed="${!e}">L’ho già fatto</button>
    <button type="button" data-did-mode="todo" aria-pressed="${e}">Lo faccio oggi</button>
  </div>`;function Ze(e){let{subjectId:t}=e.did,n=new Set((e.planDay?.items||[]).filter(e=>!e.done).flatMap(e=>e.note_ids)),r=j(e,e=>e.subject_id===t&&e.kind!==`simulazione`&&!n.has(e.id)&&m(e)>0);return`
    <div class="pl-did" role="group" aria-label="Aggiungi al piano di oggi">
      ${P(!0)}
      ${r?`<div class="pl-add"><label>Cosa vuoi fare <select data-add-note><option value="">Scegli…</option>${r}</select></label></div>`:`<p>Quello che resta di questa materia è già nel piano di oggi.</p>`}
      <div class="pl-did-foot">
        ${r?`<button type="button" data-add>Aggiungi a oggi</button>`:``}
        <button type="button" class="ghost" data-did-close>Annulla</button>
      </div>
    </div>`}function Qe(e){let{day:t,subjectId:n,minutes:r,todo:i}=e.did;if(i)return Ze(e);let o=M(e,n),s=j(e,e=>e.subject_id===n&&Ye(e));return`
    <div class="pl-did" role="group" aria-label="Cosa hai fatto di ${a(e.subjects.get(n)?.name||`questa materia`)}">
      ${N(e,t)?P(!1):``}
      ${s?`<div class="pl-add" data-did-others><label>${o.length?`Esercizi o domande`:`Cosa hai fatto?`} <select data-did-note="${t}"><option value="">Scegli…</option>${s}</select></label></div>`:``}
      ${o.length?`<p>Apri la lezione e spunta gli argomenti che hai fatto.</p>
             <input type="search" data-did-find placeholder="Cerca un argomento" aria-label="Cerca un argomento" />
             <div class="pl-did-lessons">${o.map(t=>Xe(e,t)).join(``)}</div>
             <p class="muted" data-did-none hidden>Nessun argomento con questo nome.</p>
             <p data-did-chosen role="status" hidden></p>
             ${We(r)}`:`<div><button type="button" class="ghost" data-did-close>Annulla</button></div>`}
    </div>`}function F(e,t){let n=h(e.exams,e.today).map(e=>e.subjectId).filter(t=>e.notes.some(e=>e.subject_id===t&&pe(e)));if(!n.length)return``;let r=k(e,`${t}|+`),i=r?e.did.subjectId||D(e,e.did.noteId).subject_id:``;return`
    <div class="pl-add">
      <label>${N(e,t)?`Aggiungi`:`Ho fatto anche`} <select data-did-subject="${t}"><option value="">Scegli la materia…</option>${n.map(t=>`<option value="${a(t)}" ${t===i?`selected`:``}>${a(e.subjects.get(t)?.name||`Materia`)}</option>`).join(``)}</select></label>
    </div>
    ${r?e.did.subjectId?Qe(e):Ke(e):``}`}function $e(e){return e.dropped.length?`
    <section class="card pl-dropped" role="status">
      <p>Non le avevi spuntate e il piano le ha rimesse da fare. Le hai fatte?</p>
      <ul>${e.dropped.map(t=>`<li><span>${a(T(e.notes,t))} <span class="muted">· ${C(t)} · ${S(w([t]))}</span></span><button type="button" class="ghost" data-dropped="${t.id}">L’ho fatta</button></li>`).join(``)}</ul>
      <button type="button" class="pl-link" data-dropped-close>No, va bene così</button>
    </section>`:``}function I(e){let n=Array.from({length:7},(n,r)=>t(e.today,-r-1));return`
    <details class="card pl-week pl-past" data-past ${e.pastOpen?`open`:``}>
      <summary><h2>Giorni passati</h2><span class="muted">Correggi quello che hai fatto</span></summary>
      ${n.map(t=>{let n=v(e,t),r=[...n?.items||[],...n?.extras||[]].filter(e=>e.done);return`
            <div class="pl-date">
              <div class="pl-date-head"><h3>${Ve(t)}</h3>${r.length?`<span class="muted">${S(w(r))}</span>`:``}</div>
              <div>
                ${r.length?`<ul class="pl-brief">${r.map(n=>`
                            <li class="pl-act" style="--subj:${a(e.subjects.get(n.subject_id)?.color||`#888`)}">
                              <h4>${a(T(e.notes,n))}</h4>
                              <p class="pl-meta">${C(n)} · ${S(w([n]))}</p>
                              ${n.manual&&n.topics.length?`<div class="pl-topics">${n.topics.map(e=>a(e.title)).join(` · `)}</div>`:``}
                              ${A(e,[n],t)}
                            </li>`).join(``)}</ul>`:`<p class="muted">Niente di segnato</p>`}
                ${F(e,t)}
              </div>
            </div>`}).join(``)}
    </details>`}function et(e,t,{save:n,redraw:r}){let i=(t,n,r)=>e.querySelectorAll(t).forEach(e=>e.addEventListener(n,()=>r(e))),a=n=>{t.did=n,r();let i=e.querySelector(`.pl-did`);i?.scrollIntoView({block:`nearest`}),i?.querySelector(n.subjectId?`[aria-pressed=true], select, summary`:`input`)?.focus({preventScroll:!0})};i(`[data-past]`,`toggle`,e=>t.pastOpen=e.open),i(`[data-did]`,`click`,({dataset:{did:e}})=>{if(k(t,e))return a(null);let[n,r]=e.split(`|`),i=v(t,n),o=[...i.items,...i.extras||[]].filter(e=>r.split(`,`).includes(e.id)),s=D(t,o[0].note_ids[0]),c=o.flatMap(e=>e.topics||[]),l=new Set(c.length?c.map(e=>O(s,e)):_(s).map(e=>e.key));a({key:e,day:n,noteId:s.id,itemId:o[0].done?o[0].id:null,picked:l,minutes:w(o)})}),i(`[data-did-subject]`,`change`,({value:e,dataset:{didSubject:t}})=>{a(e?{key:`${t}|+`,day:t,subjectId:e,picked:new Set,lessons:new Set,minutes:0}:null)}),i(`[data-did-mode]`,`click`,e=>a({...t.did,picked:new Set,minutes:0,todo:e.dataset.didMode===`todo`})),i(`[data-did-lesson]`,`toggle`,n=>{t.did?.lessons&&!e.querySelector(`[data-did-find]`).value&&t.did.lessons[n.open?`add`:`delete`](n.dataset.didLesson)}),i(`[data-did-note]`,`change`,e=>{let n=D(t,e.value);if(!n)return;let r=e.dataset.didNote;a({key:`${r}|+`,day:r,noteId:n.id,itemId:null,picked:new Set,minutes:Be(m(n))})}),i(`[data-did-close]`,`click`,()=>a(null)),i(`[data-dropped-close]`,`click`,()=>{t.dropped=[],r()}),i(`[data-dropped]`,`click`,e=>{let r=t.dropped.find(t=>t.id===e.dataset.dropped),i=D(t,r.note_ids[0]),a=r.topics?.length?r.topics.map(e=>O(i,e)):_(i).map(e=>e.key);n(async()=>{t.dropped=t.dropped.filter(e=>e!==r),await b(t,t.today,{note:i,keys:a,minutes:w([r])})})});let o=e.querySelector(`.pl-did`);if(!o)return;let{did:s}=t,c=[...o.querySelectorAll(`[data-did-topic]`)],l=o.querySelector(`[data-did-all]`),u=o.querySelector(`[data-did-minutes]`);if(!u)return;let d=o.querySelector(`.pl-did-error`),f=!!s.itemId;u.addEventListener(`input`,()=>f=!0);let p=()=>{s.picked=new Set(c.filter(e=>e.checked).map(e=>e.dataset.didTopic)),l&&(l.checked=c.every(e=>e.checked));let e=c.filter(e=>e.checked).reduce((e,t)=>e+Number(t.dataset.min),0);f||(u.value=s.subjectId&&!e?``:Be(e)),s.subjectId&&L(o,c)};c.forEach(e=>e.addEventListener(`change`,p)),s.subjectId&&(o.querySelector(`[data-did-find]`)?.addEventListener(`input`,e=>tt(o,e.target.value,s.lessons)),c.length&&L(o,c)),l?.addEventListener(`change`,()=>{c.forEach(e=>e.checked=l.checked),p()}),o.querySelector(`[data-did-save]`).addEventListener(`click`,()=>{let e=Math.round(Number(u.value)),r=c.length&&!s.picked.size?`Scegli almeno un argomento.`:e>=1&&e<=720?``:`Scrivi i minuti, da 1 a 720.`;if(d.textContent=r,d.hidden=!r,!r){if(t.did=null,s.subjectId){let r=Je(t,s.subjectId).filter(e=>s.picked.has(e.key));return n(()=>be(t,s.day,De(r,e)))}n(()=>b(t,s.day,{replace:s.itemId,note:D(t,s.noteId),keys:[...s.picked],minutes:e}))}}),o.querySelector(`[data-did-remove]`)?.addEventListener(`click`,()=>{t.did=null,n(async()=>{await _e(t,s.day,s.itemId),await y(t)})})}function L(e,t){let n=t.filter(e=>e.checked).map(e=>e.dataset.title),r=e.querySelector(`[data-did-chosen]`);r.textContent=n.length?`Scelti: ${n.join(` · `)}`:``,r.hidden=!n.length;let i=e.querySelector(`[data-did-others]`);i&&(i.hidden=n.length>0)}var R=e=>e.normalize(`NFD`).replace(/[\u0300-\u036f]/g,``).toLowerCase();function tt(e,t,n){let r=R(t).split(/\s+/).filter(Boolean),i=0;for(let t of e.querySelectorAll(`[data-did-lesson]`)){let e=r.length>0&&r.every(e=>R(t.querySelector(`strong`).textContent).split(/\s+/).includes(e)),a=0;for(let n of t.querySelectorAll(`li`))n.hidden=!e&&!r.every(e=>R(n.textContent).includes(e)),n.hidden||(a+=1);t.hidden=r.length>0&&!e&&!a,t.open=r.length?!t.hidden:n.has(t.dataset.didLesson),t.hidden||(i+=1)}e.querySelector(`[data-did-none]`).hidden=i>0}var nt=new Set([`finale`,`correzione`]),rt=new Set([`ripasso`,`rifai`]),z=e=>new Date(e+`T12:00:00`).toLocaleDateString(`it-IT`,{weekday:`long`,day:`numeric`,month:`long`});function it(e,n,r){let i=h(e.exams,e.today),a=i.find(e=>e.subjectId===n.subject_id);if(!a)return[];let o=new Set(i.flatMap(e=>[e.date,t(e.date,-1)])),s=n.type===`simulazione`,c=s||rt.has(n.type)?t(e.today,1):e.today,l=[];for(let n=c;n<t(a.date,-1);n=t(n,1))n!==r&&!o.has(n)&&e.schedule.studyMinutesOn(n)&&(!s||p(e.schedule.blocksOn(n)))&&l.push(n);return l}var at=(e,t)=>`${e}|${t.type}|${t.start}|${t.note_ids[0]}`;function ot(e,t,n){let r=t.find(e=>!e.done);if(!r||r.fresh||nt.has(r.type))return``;let i=n===e.today;if(i&&!r.id)return``;let o=at(n,r);if(r.type===`mescolate`)return i?`<button type="button" class="pl-link pl-move-open" data-not-today="${a(o)}">Non oggi</button>`:``;let s=e.moving===o,c=`<button type="button" class="pl-link pl-move-open" data-move="${a(o)}" aria-expanded="${s}">Sposta</button>`;if(!s)return c;let l=it(e,r,n);return`
    ${c}
    <div class="pl-move">
      ${i&&r.type!==`simulazione`?`<button type="button" class="ghost" data-not-today="${a(o)}">Non oggi</button>`:``}
      ${l.length?`<label>${i?`oppure`:`Fallo`} <select data-move-day aria-label="Giorno">${l.map(t=>`<option value="${t}">${t===e.today?`oggi`:z(t)}</option>`).join(``)}</select></label>
             <button type="button" class="ghost" data-move-to="${a(o)}">Sposta qui</button>`:`<span class="muted">Non ci sono altri giorni liberi prima dell’esame.</span>`}
    </div>`}function st(e,{item:t,title:n,day:r}){let i=`«${a(n)}»`,o=e=>!e.done&&e.type===t.type&&e.note_ids.some(e=>t.note_ids.includes(e));if(t.type===`mescolate`)return`Per oggi niente carte mescolate.`;if(r===e.today){let t=e.planDay?.items.find(o);return t?`${i}: oggi alle ${E(t.start)}.`:`${i}: aggiunto a oggi fra le cose in più, perché le ore di studio sono finite.`}let s=e.rest.days.find(e=>(!r||e.day>=r)&&e.items.some(o));return s?!r||s.day===r?`${i}: ${r?`spostato a`:`non è più oggi, torna`} ${z(s.day)}.`:`${i}: ${z(r)} non c’è più posto, quindi si fa ${z(s.day)}.`:`${i}: non è più nel piano, perché non c’è posto prima dell’esame.`}function ct(e){return e.moved?`
    <p class="card pl-moved" role="status"><span>${st(e,e.moved)} Il resto del piano si è riordinato.</span>
      ${e.moved.before?`<button type="button" class="ghost" data-undo-move>Annulla</button>`:``}</p>`:``}function lt(e,t,{save:n,redraw:r}){let i=(t,n)=>e.querySelectorAll(t).forEach(e=>e.addEventListener(`click`,()=>n(e))),a=e=>{let n=e.split(`|`)[0];return(n===t.today?t.planDay.items:t.rest.days.find(e=>e.day===n).items).find(t=>at(n,t)===e)},o=(e,r)=>{let i=a(e),o=T(t.notes,i);t.moving=null,t.moved=null,n(async()=>{let e=t.notes.find(e=>e.id===i.note_ids[0]),n=r===t.today?await xe(t,e):await he(t,i,r);t.moved={item:i,title:o,day:r,before:n}})};i(`[data-move]`,n=>{t.moving=t.moving===n.dataset.move?null:n.dataset.move,r(),e.querySelector(`[data-move="${CSS.escape(n.dataset.move)}"]`)?.focus()}),i(`[data-not-today]`,e=>o(e.dataset.notToday,null)),i(`[data-move-to]`,t=>o(t.dataset.moveTo,e.querySelector(`[data-move-day]`).value)),i(`[data-add]`,()=>{let r=t.notes.find(t=>t.id===e.querySelector(`[data-add-note]`).value);r&&(t.did=null,t.moved=null,n(async()=>{let e=await xe(t,r);t.moved={item:{type:r.kind,note_ids:[r.id]},title:r.title,day:t.today,before:e}}))}),i(`[data-undo-move]`,()=>{let{before:e}=t.moved;t.moved=null,n(()=>ke(t,e))})}var ut=6,dt=e=>e.replace(/ (?=\d)/g,`\xA0`),ft=(e,t=e.title)=>`<a class="pl-prog" href="#programma/${e.subject_id}/${e.id}" title="Apri nel Programma: ${a(e.title)}">${a(dt(t))}</a>`;function B(e,t){let n=new Map;for(let r of t){let t=e.places.get(r.id)||null;n.set(t,[...n.get(t)||[],r])}let r=e=>e.map(e=>e.html).join(` · `);return[...n].map(([e,t])=>e?`<div class="pl-lesson">${ft(e,t.length===1&&t[0].id===e.id?`Nel Programma`:e.title)}: ${r(t)}</div>`:n.size>1?`<div class="pl-lesson">${r(t)}</div>`:r(t)).join(``)}function V(e,t){let n=ge(t,e).map(e=>ft(e));if(!n.length)return``;let r=n.length>7?n.splice(ut):[],i=r.length?`<details class="pl-more"><summary>e altre ${r.length} parti</summary>${r.join(` · `)}</details>`:``;return`<div class="pl-lesson"><span class="muted">Nel Programma:</span> ${n.join(` · `)}${i}</div>`}var pt=e=>e.toLocaleString(`it-IT`,{maximumFractionDigits:2}),mt=({score:e,max:t})=>`${pt(e)}/${pt(t)}`,ht=(e,t)=>e.notes.filter(e=>e.subject_id===t&&e.result).sort((e,t)=>e.result.day.localeCompare(t.result.day)||e.position-t.position);function gt(e,t){let n=ht(e,t);return n.length?`<p class="pl-meta">Simulazioni: ${n.map(e=>mt(e.result)).join(`, `)}</p>`:``}function _t(e){let t=ie(e.notes).filter(t=>!e.askLater.has(t.id)),n=e.notes.find(t=>t.id===e.editResult);return(n?[n]:t).map(t=>vt(e,t)).join(``)}function vt(e,t){let{name:n,color:r}=e.subjects.get(t.subject_id)||{name:`Materia`,color:`#888`},i=t.result?.max??ht(e,t.subject_id).at(-1)?.result.max??``,o=e.notes.filter(e=>e.subject_id===t.subject_id&&e.kind===`teoria`);return`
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
    </form>`}function yt(e,t,{save:n,redraw:r}){e.querySelectorAll(`[data-result]`).forEach(e=>{let i=t.notes.find(t=>t.id===e.dataset.result);e.max.addEventListener(`input`,()=>e.score.setCustomValidity(``)),e.score.addEventListener(`input`,()=>e.score.setCustomValidity(``)),e.addEventListener(`submit`,r=>{r.preventDefault();let a=new FormData(e),o={score:Number(a.get(`score`)),max:Number(a.get(`max`)),weak:a.getAll(`weak`)};if(o.score>o.max)return e.score.setCustomValidity(`I punti superano il massimo.`),e.score.reportValidity();n(async()=>{await ve(t,i,o),t.editResult=null})}),e.querySelector(`[data-result-later]`).addEventListener(`click`,()=>{t.askLater.add(i.id),t.editResult=null,r()})}),e.querySelectorAll(`[data-edit-result]`).forEach(n=>n.addEventListener(`click`,()=>{t.editResult=n.dataset.editResult,r(),e.querySelector(`[data-result]`)?.scrollIntoView({block:`center`})}))}var bt=[[`today`,`Oggi`],[`calendar`,`Calendario`],[`notes`,`Argomenti`]],xt=6,H=(e,t)=>new Date(e+`T12:00:00`).toLocaleDateString(`it-IT`,t),U=e=>H(e,{weekday:`long`,day:`numeric`,month:`long`}),W=e=>H(e,{day:`numeric`,month:`short`});async function St(e){e.innerHTML=`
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
  `;let n=e.querySelector(`#pl-status`),r=e.querySelector(`#pl-body`);try{let e=l(),[a,o,s,d,p,m,h,ee,re]=await Promise.all([te(),ce(),oe(),ne(),i(),c(),u(e),ae(),se()]),ie=await f([...new Set(a.map(e=>e.subject_id))]);if(!r.isConnected)return;let g=await we({today:e,notes:a,exams:o,subjects:new Map(s.map(e=>[e.id,e])),schedule:Me({blocks:d,plan:p,days:m,events:re}),planDay:h,items:ee,programNotes:ie});if(!r.isConnected)return;Ot(n,r,Object.assign(g,{tab:`today`,askLater:new Set,editResult:null,openSubjects:new Set,openNotes:new Set,openWeeks:new Set([x(e),x(t(e,7))]),moving:null,moved:null,did:null,pastOpen:!1,error:``,queue:Promise.resolve()}))}catch(e){n.textContent=`Errore: `+(e.message||String(e))}}function Ct({share:e,missing:t},n){let r=n.filter(n=>!n.missing&&(t||n.share>e)),i=r.filter((e,t)=>e.share>(r[t-1]?.share??-1));if(!i.length)return``;let a=e=>e.share===100?`tutto`:e.share?`${G(e.share)} degli esercizi`:`solo la teoria`;return` Studiando di più ogni giorno: con ${i.map(e=>`${S(e.minutes)} entra ${a(e)}`).join(`, con `)}.`}function wt({hours:e}){return!e||e.share===1?``:` Negli ultimi giorni hai studiato in media ${S(e.real)} su ${S(e.planned)}: da domani il piano conta su circa ${G(Math.round(e.share*100))} delle ore, il resto è negli extra.`}var G=e=>`${[8,11].includes(e)||e>=80&&e<90?`l’`:`il `}${e}%`;function Tt(e){let n=h(e.exams,e.today);if(!e.notes.length)return`Non ci sono ancora note da studiare nel piano.`;if(!n.length)return`Nessun esame nel piano: scegli qui sotto quali programmare.`;let{share:r,missing:i,cut:a,unplaced:o}=e.rest,s=Ne(x(e.today),t(n.at(-1).date,-1)).find(t=>t>e.today&&!e.schedule.weekIdOn(t)),c=s?` Attenzione: l’Orario è vuoto nella settimana ${je(s)}.`:o.length?` ${o.length===1?`Una simulazione non trova`:`${o.length} simulazioni non trovano`} un blocco di 3 ore libero.`:``,l=`${s?``:Ct(e.rest,e.moreTime)}${wt(e)}`;return i?`Le ore non bastano per tutto: il piano fa stare il possibile, prima la teoria.${l}${c}`:r<100?`Entra tutta la teoria e ${G(r)} degli esercizi: ne restano fuori ${S(a)}.${l}${c}`:`Entra tutto, esercizi compresi.${wt(e)}${c}`}function Et(e,t){let n=t.subject_id,{shares:r,missingTheory:i,unplaced:a}=e.rest;if(!e.notes.some(e=>e.subject_id===n))return`Nessun argomento caricato: per ora non c’è niente da programmare`;if(!r.has(n))return`Nel piano`;let o=i.get(n)||0,s=r.get(n),c=a.filter(e=>e.subject_id===n).length,l=o?`Restano fuori ${S(o)} di teoria e gli esercizi`:s===100?`Entra tutto`:s?`Tutta la teoria e ${G(s)} degli esercizi`:`Solo la teoria, senza esercizi`;return c?`${l}; ${c===1?`1 simulazione fuori`:`${c} simulazioni fuori`}`:l}function Dt(e){let t=e.exams.filter(e=>e.subject_id&&e.status!==`passed`);return t.length?`
    <section class="card pl-choose">
      <h2>Esami da programmare</h2>
      <ul>
        ${t.map(t=>{let n=re(t,e.today),r=ee(t,e.today),i=r||n.find(e=>e.id===t.plan_appointment_id)||n[0],o=a(K(e,t.subject_id).name);return`
              <li class="${r?``:`is-off`}" style="${q(e,t.subject_id)}">
                <label class="pl-pick"><input type="checkbox" data-include="${t.id}" ${r?`checked`:``} ${n.length?``:`disabled`} /><strong>${o}</strong></label>
                ${n.length?`<select data-exam="${t.id}" aria-label="Appello di ${o}">${$(n.map(e=>[e.id,`${e.label||`Appello`}, ${W(e.exam_date)}`]),i.id)}</select>`:`<a href="#esami">Aggiungi un appello</a>`}
                ${r?`<label class="pl-redo"><input type="checkbox" data-redo="${t.id}" ${t.plan_redo===!1?``:`checked`} />Rifai gli esercizi</label>`:``}
                <span class="muted">${r?Et(e,t):n.length?`Fuori dal piano`:`Nessun appello in programma`}</span>
              </li>`}).join(``)}
      </ul>
    </section>`:``}function Ot(e,t,n){e.textContent=Tt(n),de(`piano`,n),t.innerHTML=`
    ${n.error?`<p class="muted tt-err" role="alert">${a(n.error)}</p>`:``}
    ${Fe(n.exams,n.today).filter(({exam:e,appt:t})=>!e.plan_excluded&&!n.askLater.has(t.id)).map(e=>Pe(e,{later:!0})).join(``)}
    ${_t(n)}
    ${ct(n)}
    ${$e(n)}
    ${Dt(n)}
    <div class="tt-tabs" role="group" aria-label="Vista del piano">
      ${bt.map(([e,t])=>`<button type="button" class="ghost tt-tab${n.tab===e?` active`:``}" data-tab="${e}" aria-pressed="${n.tab===e}">${t}</button>`).join(``)}
    </div>
    ${n.tab===`today`?Lt(n):n.tab===`calendar`?zt(n):Wt(n)}
  `,Gt(e,t,n)}var K=(e,t)=>e.subjects.get(t)||{name:`Materia`,color:`#888`},q=(e,t)=>`--subj:${a(K(e,t).color||`#888`)}`;function J(e,t=e.title,n=``){return`<a href="${a(Ae(e.vault_path,n))}" title="Apri in Obsidian">${a(t)}</a>`}var Y=(e,t)=>t.note_ids.map(t=>e.notes.find(e=>e.id===t)).filter(Boolean);function X(e,t){let[n]=t;if(n.type===`correzione`)return`Rivedi gli errori e scrivi il voto`;let i=Y(e,n);if(n.type===`finale`){let e=`Formule, errori tipici e correzioni delle simulazioni`;return i.length?`${e}: ${i.map(e=>J(e)).join(` · `)}`:e}if([`ripasso`,`mescolate`,`rifai`].includes(n.type))return Re(e,n)+V(e,i);if(!i.length)return``;let a=new Map;for(let e of t.flatMap(e=>e.topics||[]))a.has(e.title)||a.set(e.title,e);let o=[...a.values()].every(e=>e.review),s=[...a.values()].map(e=>{let{title:t,again:n}=e,a=r(i[0]).find(e=>e.title===t),s=J(i[0],t,a?.anchor??t);return{id:a?.id,html:s+(n?` (continua)`:``)+(e.review&&!o?` (ripasso)`:``)}}),c=o&&s.length?`Ripasso veloce: `:``,l=n.type===`teoria`&&s.length?``:V(e,i);if(s.length<=7)return c+B(e,s)+l;let u=s.slice(xt);return`${c}${B(e,s.slice(0,xt))}<details class="pl-more"><summary>e altri ${u.length} argomenti</summary>${B(e,u)}</details>${l}`}function Z(e,t){if(Le(t))return C(t);let[n]=Y(e,t);return n?J(n):`Nota eliminata`}function kt(e){let t=[];for(let n of e){let e=t.at(-1)?.[0];e&&e.type===n.type&&e.subject_id===n.subject_id&&e.note_ids.join()===n.note_ids.join()?t.at(-1).push(n):t.push([n])}return t}function At(e,t,n){let[r]=t,i=Y(e,r).some(e=>e.plan_pin&&e.plan_from<=n&&e.kind===r.type),o=Le(r)?``:`${s[r.type]} · `;return`<span class="pl-subject">${a(K(e,r.subject_id).name)}</span> · ${o}${S(w(t))}${i?` · scelto da te`:``}`}function jt(e,t,n,r){return`
    <li class="pl-act${t.every(e=>e.done)?` is-done`:``}" style="${q(e,t[0].subject_id)}">
      <h3>${Z(e,t[0])}</h3>
      <p class="pl-meta">${At(e,t,n)}</p>
      ${ot(e,t,n)}
      <ul class="pl-rows">${t.map(t=>{let n=`${E(t.start)}–${E(t.end)}`;return`
            <li class="pl-row${t.done?` is-done`:``}">
              ${r?`<label class="pl-time"><input type="checkbox" data-done="${t.id}" ${t.done?`checked`:``} aria-label="Fatto dalle ${E(t.start)} alle ${E(t.end)}" />${n}</label>`:`<span class="pl-time">${n}</span>`}
              <div class="pl-topics">${X(e,[t])}</div>
            </li>`}).join(``)}</ul>
      ${r?A(e,t,n):``}
    </li>`}function Mt(e,t,n,{title:r,checkable:i=!1,note:a=``,foot:o=``,extra:s=``}){let c=w(t.filter(e=>e.done)),l=S(w(t));return`
    <section class="card pl-day">
      <div class="pl-day-head">
        <h2>${r}</h2>
        ${t.length?`<span class="muted">${i?`${S(c)} fatte su ${l}`:l}</span>`:``}
      </div>
      ${a}
      ${t.length?`<ul class="pl-acts">${kt(t).map(t=>jt(e,t,n,i)).join(``)}</ul>`:``}
      ${o}
      ${s}
    </section>`}function Q(e,t,n=!1){return t?.length?`
    <div class="pl-extra">
      <div class="pl-extra-head"><h3>In più, per arrivare al 100%</h3><span>${S(w(t))}</span></div>
      ${n?`<p class="muted">Solo se ti avanza tempo: quello che non fai si divide nei giorni dopo.</p>`:``}
      <ul>${t.map(t=>{let r=`<strong>${Z(e,t)}</strong> <span class="pl-meta">${a(K(e,t.subject_id).name)} · ${s[t.type]} · ${S(w([t]))}</span>`,i=X(e,[t]);return`
            <li class="${t.done?`is-done`:``}">
              ${n?`<input type="checkbox" data-done="${t.id}" ${t.done?`checked`:``} aria-label="Fatto in più" />`:``}
              <div>${r}${i?`<div class="pl-topics">${i}</div>`:``}</div>
            </li>`}).join(``)}</ul>
    </div>`:``}function Nt(e){let t=[...e.extras.keys()].filter(t=>t>e.today).sort()[0];return t?`<p class="muted pl-extra-none">Gli extra per arrivare al 100% cominciano ${U(t)}.</p>`:``}function Pt(e,t){let n=Math.round((new Date(t+`T12:00:00`)-new Date(e.today+`T12:00:00`))/864e5);return n===1?`domani`:`tra ${n} giorni`}function Ft(e){let t=h(e.exams,e.today);return t.length?`
    <section class="card pl-exams">
      <h2>Esami</h2>
      ${t.map(t=>{let n=e.notes.filter(e=>e.subject_id===t.subjectId),r=n.reduce((e,t)=>e+m(t),0),i=n.reduce((e,t)=>e+t.minutes_done,0),o=i+r?Math.round(i/(i+r)*100):100;return`
            <div class="pl-goal" style="${q(e,t.subjectId)}">
              <div class="pl-goal-head"><strong>${a(K(e,t.subjectId).name)}</strong><span>${Pt(e,t.date)}</span></div>
              <div class="pl-bar" role="img" aria-label="Studiato il ${o}%"><i style="width:${o}%"></i></div>
              <p class="pl-meta">${W(t.date)} · ${i?`${S(i)} fatte, `:``}${S(r)} da fare</p>
              ${gt(e,t.subjectId)}
            </div>`}).join(``)}
    </section>`:``}var It=`<p>Oggi è vacanza: lo studio passa agli altri giorni. Per studiare lo stesso, togli la vacanza dal calendario della <a href="#home">Home</a>.</p>`;function Lt(e){let t=e.planDay?.items||[],n=e.rest.days.find(e=>e.items.length),r=e.exams.find(t=>(t.exam_appointments||[]).some(n=>n.exam_date===e.today&&n.outcome===`scheduled`&&!t.plan_excluded)),i=e.schedule.isHoliday(e.today),o=r?`<p><strong>Oggi hai l’esame di ${a(r.title)}.</strong></p>`:``,s=n?Q(e,e.extras.get(n.day)):``,c=n?Mt(e,n.items,n.day,{title:U(n.day),extra:s}):``,l=e.planDay?.extras||[],u=t.some(e=>!e.done&&e.end<=Se()),d=`<button type="button" class="ghost" data-recompute>${t.length?`Ricalcola da adesso`:`Controlla di nuovo`}</button>`;return t.length?`
    <div class="pl-cols">
      <div>
        ${Mt(e,t,e.today,{title:U(e.today),checkable:!0,note:o+(i?It:``),foot:i?F(e,e.today):`${F(e,e.today)}<div class="pl-foot"><span class="muted">${u?`Per spostare più avanti le voci già passate, ricalcola.`:`Quello che non spunti torna nei prossimi giorni.`}</span>${d}</div>`,extra:Q(e,l,!0)||Nt(e)})}
        ${n?`<section class="card pl-next"><div class="pl-day-head"><h2>${U(n.day)}</h2><span class="muted">${S(w(n.items))}</span></div>${Rt(e,n.items,n.day)}${s}</section>`:``}
      </div>
      <aside>
        ${Ft(e)}
      </aside>
    </div>`:`
      <div class="pl-cols">
        <div>
          <section class="card pl-rest">
            ${o}
            ${i?It:`<p>Per il resto di oggi non c’è niente nel piano. Le ore di studio vengono dall’<a href="#orario">Orario</a>.</p>${d}`}
            ${F(e,e.today)}
          </section>
          ${l.length?`<section class="card">${Q(e,l,!0)}</section>`:``}
          ${c}
        </div>
        <aside>${Ft(e)}</aside>
      </div>`}function Rt(e,t,n){return`<ul class="pl-brief">${kt(t).map(t=>`
        <li class="pl-act" style="${q(e,t[0].subject_id)}">
          <h4>${Z(e,t[0])}</h4>
          <p class="pl-meta">${E(t[0].start)}–${E(t.at(-1).end)} · ${At(e,t,n)}</p>
          ${ot(e,t,n)}
          <div class="pl-topics">${X(e,t)}</div>
        </li>`).join(``)}</ul>`}function zt(e){let{days:t}=e.rest;if(!t.length)return I(e)+`<p class="muted">Non ci sono giorni da programmare.</p>`;let n=new Map;for(let t of h(e.exams,e.today))n.set(t.date,[...n.get(t.date)||[],K(e,t.subjectId).name]);let r=new Map(t.map(e=>[e.day,e.items])),i=[...n.keys()].at(-1);i&&!r.has(i)&&r.set(i,[]);let o=new Map;for(let[e,t]of r){let r=x(e);o.set(r,[...o.get(r)||[],{day:e,items:t,exam:n.get(e)}])}return I(e)+[...o].map(([t,n])=>{let r=n.flatMap(e=>e.exam||[]);return`
        <details class="card pl-week" data-week="${t}" ${e.openWeeks.has(t)?`open`:``}>
          <summary><h2>${je(t)}</h2><span class="muted">${S(n.reduce((e,t)=>e+w(t.items),0))}${r.length?` · Esame: ${a(r.join(`, `))}`:``}</span></summary>
          ${n.map(({day:t,items:n,exam:r})=>`
                <div class="pl-date${r?` is-exam`:``}">
                  <div class="pl-date-head"><h3>${H(t,{weekday:`long`})} ${Number(t.slice(8))}</h3>${n.length?`<span class="muted">${S(w(n))}</span>`:``}</div>
                  ${r?`<p><strong>Esame: ${a(r.join(`, `))}</strong></p>`:n.length?Rt(e,n,t)+Q(e,e.extras.get(t)):`<p class="muted">${e.schedule.isHoliday(t)?`Vacanza`:`Libero`}</p>`}
                </div>`).join(``)}
        </details>`}).join(``)}function $(e,t){return e.map(([e,n])=>`<option value="${a(e)}" ${String(e)===String(t)?`selected`:``}>${a(n)}</option>`).join(``)}function Bt(e){if(e.known)return``;let t=e.missing===0?`già pronto`:e.part>=1?`studiato`:e.part>0?`iniziato`:g(e)?`solo ripasso`:``;return t&&` <span class="muted">(${t})</span>`}function Vt(e,t){let n=le(t);if(!n.length)return``;let r=e=>e.missing===0,i=n.filter(e=>e.known||r(e)).length;return`
    <details class="pl-secs" data-note="${t.id}" ${e.openNotes.has(t.id)?`open`:``}>
      <summary>${n.length===1?`1 sotto-argomento`:`${n.length} sotto-argomenti`}${i?`, ${i} che sai già`:``}</summary>
      <p class="muted">Spunta quelli che sai già: escono dal piano.</p>
      <ul>${n.map((e,n)=>`
            <li><label><input type="checkbox" data-section="${n}" data-of="${t.id}" ${e.known||r(e)?`checked`:``} ${r(e)&&!e.known?`disabled`:``} />
              <span>${a(e.title)}${Bt(e)}</span></label></li>`).join(``)}</ul>
    </details>`}function Ht(t,n){let r=m(n),i=n.kind===`simulazione`,o=n.outside?`Non è nel Programma`:n.finished_on?`Fatto il ${W(n.finished_on)}`:r?S(r):`Niente da fare`;return`
    <li class="pl-note">
      <span class="pl-note-title">${J(n)}${n.exam_weight?` <span class="muted">· ${n.exam_weight}% dell’esame</span>`:``}</span>
      <span class="pl-dur">${o}${n.result?` · <button type="button" class="pl-link" data-edit-result="${n.id}" aria-label="Correggi il voto di ${a(n.title)}">${mt(n.result)}</button>`:``}</span>
      ${i?``:`<select data-level="${n.id}" aria-label="Livello di ${a(n.title)}">${$(e.map((e,t)=>[t,e]),n.level)}</select>
             <select data-difficulty="${n.id}" aria-label="Difficoltà di ${a(n.title)}">${$(Object.entries(d),n.difficulty)}</select>`}
      ${Vt(t,n)}
    </li>`}var Ut=e=>e===1?``:`, durate ${e>1?`allungate`:`accorciate`} del ${Math.round(Math.abs(e-1)*100)}% sui tuoi tempi`;function Wt(e){let t=e.exams.filter(e=>e.subject_id&&e.status!==`passed`);return(e.paces.size?``:`<p class="muted pl-hint">Le durate per ora sono stime. Dopo qualche sessione avviata con «Segui il Piano», in <a href="#sessioni">Sessioni</a>, si regolano sui tuoi tempi.</p>`)+t.map(t=>{let n=e.notes.filter(e=>e.subject_id===t.subject_id),r=n.reduce((e,t)=>e+m(t),0);return`
        <section class="card pl-exam" style="${q(e,t.subject_id)}">
          <div class="pl-exam-head">
            <h2>${a(K(e,t.subject_id).name)}</h2>
          </div>
          ${n.length?`<details data-subject="${t.subject_id}" ${e.openSubjects.has(t.subject_id)?`open`:``}>
                   <summary>${n.length} note, ${S(r)} da fare in tutto</summary>
                   ${n.some(e=>e.program_level!==null)?`<p class="muted pl-hint">La teoria segue il Programma: un argomento «Studiato» diventa un ripasso veloce, uno «Padroneggiato» esce dal piano.</p>`:``}
                   ${n.some(e=>e.exam_weight!==null)?`<p class="muted pl-hint">La percentuale dice quanto un capitolo pesa nei temi d’esame: chi pesa di più viene prima e ha più esercizi. La calcola il plugin Obsidian dai PDF dei temi.</p>`:``}
                   ${Object.keys(s).map(e=>[e,n.filter(t=>t.kind===e)]).filter(([,e])=>e.length).map(([n,r])=>`<div class="pl-group"><h3>${s[n]}</h3><span class="muted">${S(r.reduce((e,t)=>e+m(t),0))} da fare${Ut(fe(e.paces,t.subject_id,n))}</span></div><ul class="pl-notes">${r.map(t=>Ht(e,t)).join(``)}</ul>`).join(``)}
                 </details>`:`<p class="muted">Nessuna nota nel piano per questa materia.</p>`}
        </section>`}).join(``)}function Gt(e,t,r){let i=()=>t.isConnected&&Ot(e,t,r),a=(e,n,r)=>t.querySelectorAll(e).forEach(e=>e.addEventListener(n,()=>r(e))),s=e=>{r.queue=r.queue.then(async()=>{r.error=``;try{await e(),Ce(r)}catch(e){r.error=`Errore: ${e.message}. Ricarica la pagina per vedere i dati salvati.`}i()})},c=async(e,t)=>{let n=r.notes.find(t=>t.id===e);n&&await ye(r,n,t)};yt(t,r,{save:s,redraw:i}),ze(t,r,s),lt(t,r,{save:s,redraw:i}),et(t,r,{save:s,redraw:i}),Ie(t,r.exams,e=>s(async()=>{await e(),r.exams=await ce(),await Te(r),await y(r)})),a(`[data-outcome-later]`,`click`,e=>{r.askLater.add(e.closest(`[data-confirm]`).dataset.confirm),i()}),a(`[data-tab]`,`click`,e=>{r.tab=e.dataset.tab,i()});let l=(e,t)=>a(`details[data-${e}]`,`toggle`,n=>n.open?t.add(n.dataset[e]):t.delete(n.dataset[e]));l(`subject`,r.openSubjects),l(`note`,r.openNotes),l(`week`,r.openWeeks),a(`[data-done]`,`change`,e=>{let t=e.checked;s(()=>Ee(r,e.dataset.done,t))}),a(`[data-recompute]`,`click`,async()=>{(!(r.planDay?.items||[]).some(e=>!e.done)||await ue(`Rifare il piano di oggi da adesso? Le voci già segnate come fatte restano.`,{ok:`Ricalcola`}))&&s(()=>y(r))});let u=(e,t)=>s(async()=>{await o(e,t),Object.assign(r.exams.find(t=>t.id===e),t),await y(r)});a(`[data-include]`,`change`,e=>u(e.dataset.include,{plan_excluded:!e.checked})),a(`[data-redo]`,`change`,e=>u(e.dataset.redo,{plan_redo:e.checked})),a(`[data-exam]`,`change`,e=>u(e.dataset.exam,{plan_excluded:!1,plan_appointment_id:e.value})),a(`[data-level]`,`change`,e=>s(()=>c(e.dataset.level,{level:Number(e.value),minutes_done:0,finished_on:null,reviews_done:0,review_on:null}))),a(`[data-difficulty]`,`change`,e=>s(()=>c(e.dataset.difficulty,{difficulty:Number(e.value)}))),a(`[data-section]`,`change`,e=>{let t=e.checked;s(()=>{let i=r.notes.find(t=>t.id===e.dataset.of);return c(i.id,n(i,Number(e.dataset.section),t))})})}export{St as renderPlan};