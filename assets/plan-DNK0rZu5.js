import{$t as e,Dt as t,En as n,Et as r,Ft as i,Hn as a,Jn as o,On as s,Qt as c,Tn as l,Un as u,X as d,_n as f,dn as p,en as m,fn as h,gt as g,hn as _,it as ee,ln as te,nt as ne,rt as re,st as ie,un as ae,ut as oe,vn as v,vt as se}from"./index-pyeVdbuK.js";import{t as ce}from"./confirm-BNlPbDA6.js";import{n as le}from"./scene-CnOH7x2a.js";import{A as ue,C as de,D as fe,E as pe,O as y,S as me,T as he,_ as ge,a as b,b as _e,c as ve,d as ye,f as be,g as xe,h as Se,i as Ce,j as we,k as Te,m as Ee,n as De,o as Oe,r as ke,s as x,u as S,w as Ae,x as je,y as Me}from"./state-CbOFswCf.js";import{n as Ne,t as Pe}from"./obsidian-CnmXyIRf.js";import{a as Fe,i as C,t as Ie}from"./timetable-Dn8Xr3pL.js";import{n as Le,r as Re,t as ze}from"./outcome-CF1FCR33.js";import{n as Be,t as w}from"./format-DPewGWdD.js";import{a as T,i as E,n as Ve,r as D,t as O}from"./format-DcR3savQ.js";import{n as He,t as Ue}from"./review-BI6IlMy5.js";var k=e=>Math.max(5,Math.round(e/5)*5),A=(e,t)=>e.notes.find(e=>e.id===t),We=e=>new Date(e+`T12:00:00`).toLocaleDateString(`it-IT`,{weekday:`long`,day:`numeric`,month:`long`}),Ge=e=>Ae.has(e.type),Ke=(e,t)=>`<li><label><input type="checkbox" data-did-topic="${o(t.key)}" data-min="${t.minutes}" data-title="${o(t.title)}" ${e.did.picked.has(t.key)?`checked`:``} /><span>${o(t.title)}${t.review?` <span class="muted">(da ripassare)</span>`:``}</span></label></li>`,qe=(e,t)=>`<input type="time" data-did-time="${e}" value="${t===null?``:O(t)}" />`,Je=({minutes:e,from:t,to:n},r=``)=>`
  <div class="pl-did-foot pl-did-times">
    <label>Dalle ${qe(`from`,t)}</label>
    <label>alle ${qe(`to`,n)}</label>
    <label>Minuti di studio <input type="number" data-did-minutes min="1" max="720" inputmode="numeric" value="${e||``}" /></label>
  </div>
  <p class="muted pl-did-hint">Se hai fatto delle pause, abbassa i minuti. Se non ricordi l’ora, lasciala vuota.</p>
  <p class="pl-did-clash" role="status" hidden></p>
  <div class="pl-did-foot">
    <button type="button" data-did-save>Salva</button>
    <button type="button" class="ghost" data-did-close>Annulla</button>
    ${r}
  </div>
  <p class="muted pl-did-error" role="alert" hidden></p>`;function Ye(e,t){let n=new Map;for(let r of t){let t=e.places.get(r.key)||null;n.set(t,[...n.get(t)||[],r])}return[...n].map(([t,n])=>`${t&&t.id!==n[0].key?`<h5>${o(t.title)}</h5>`:``}<ul>${n.map(t=>Ke(e,t)).join(``)}</ul>`).join(``)}function Xe(e){let{noteId:t,itemId:n,picked:r,day:i}=e.did,a=A(e,t),s=n?Ze(e,i,n):null,c=(s?.topics||[]).map(e=>({...e,key:j(a,e),minutes:0})),l=[...c,...y(a).filter(e=>!c.some(t=>t.key===e.key))];return`
    <div class="pl-did" role="group" aria-label="Cosa hai fatto di ${o(a.title)}">
      ${l.length?`<p>Cosa hai fatto di <strong>${o(a.title)}</strong>?</p>
             ${l.length>1?`<label class="pl-did-all"><input type="checkbox" data-did-all ${l.every(e=>r.has(e.key))?`checked`:``} /><span>Tutto</span></label>`:``}
             ${Ye(e,l)}`:`<p>Hai fatto <strong>${o(a.title)}</strong>.</p>`}
      ${Je(e.did,s?`<button type="button" class="ghost" data-did-remove>Non l’ho fatto</button>`:``)}
    </div>`}var j=(e,t)=>ue((e.program||[]).find(e=>e.title===t.title)||t);function Ze(e,t,n){let r=b(e,t);return[...r?.items||[],...r?.extras||[]].find(e=>e.id===n)}var M=(e,t)=>e.did?.key===t;function Qe(e,t,n){if(n>e.today||!Ge(t[0])||!A(e,t[0].note_ids[0]))return``;let r=t.filter(e=>!e.done),i=(t,n)=>`<button type="button" class="pl-link pl-did-open" data-did="${o(t)}" aria-expanded="${M(e,t)}">${n}</button>${M(e,t)?Xe(e):``}`,a=t.filter(e=>e.done);return[...a.map(e=>i(`${n}|${e.id}`,a.length+r.length>1?`Modifica quello che hai fatto (${w(E([e]))})`:`Modifica`)),...r.length?[i(`${n}|${r.map(e=>e.id).join(`,`)}`,`Ho finito prima, o solo una parte`)]:[]].join(``)}function $e(e,t){let n=t.kind===`simulazione`?[]:de([t],e);return n.length?` (${n.slice(0,3).map(e=>e.title.replace(/ \(.*\)$/,``)).join(`, `)}${n.length>3?`…`:``})`:``}function et(e,t){return v(e.exams,e.today).map(({subjectId:n})=>({name:e.subjects.get(n)?.name||`Materia`,notes:e.notes.filter(e=>e.subject_id===n&&t(e))})).filter(e=>e.notes.length).map(t=>`<optgroup label="${o(t.name)}">${t.notes.map(t=>`<option value="${t.id}">${o(t.title+$e(e,t))}</option>`).join(``)}</optgroup>`).join(``)}function N(e,t){let n=new Map;for(let r of e.notes){if(r.subject_id!==t||r.kind!==`teoria`||!r.program)continue;let e=new Map(y(r).map(e=>[e.id,e]));for(let t of r.program)n.get(t.id)?.open||n.set(t.id,{...t,...e.get(t.id),note:r,open:e.has(t.id),review:p(t)})}let r=new Map;for(let[t,i]of e.places){let e=n.get(t);e&&(r.has(i)||r.set(i,{place:i,open:[],done:[]}),r.get(i)[e.open?`open`:`done`].push(e))}return[...r.values()]}var P=(e,t)=>N(e,t).flatMap(e=>e.open),tt=e=>he(e)&&!(e.kind===`teoria`&&e.program);function nt(e,{place:t,open:n,done:r},i=new Set){let a=e=>i.has(F(e.note.id,e.title)),s=n.filter(e=>!a(e)),c=n.filter(a),l=[...n,...r].map(e=>o(e.title)).join(` · `);return`
    <details class="pl-did-lesson" data-did-lesson="${t.id}" ${e.did.lessons.has(t.id)?`open`:``}>
      <summary><strong>${o(t.title)}</strong><span class="muted">${s.length?`${s.length} da fare`:c.length?`già oggi`:`tutto fatto`}</span><span class="muted pl-did-hint">${l}</span></summary>
      ${s.length?`<ul>${s.map(t=>Ke(e,t)).join(``)}</ul>`:``}
      ${c.length?`<p class="muted">Già nel piano di oggi: ${c.map(e=>o(e.title)).join(` · `)}</p>`:``}
      ${r.length?`<p class="muted">Già fatti: ${r.map(e=>o(e.title)).join(` · `)}</p>`:``}
    </details>`}var rt=(e,t)=>t===e.today&&!e.schedule.isHoliday(t),it=e=>`
  <div class="pl-rate pl-did-mode" role="group" aria-label="Cosa vuoi aggiungere">
    <button type="button" data-did-mode="done" aria-pressed="${!e}">L’ho già fatto</button>
    <button type="button" data-did-mode="todo" aria-pressed="${e}">Lo faccio oggi</button>
  </div>`,F=(e,t)=>`${e}|${t}`,at=({planDay:e})=>[...e?.items||[],...(e?.extras||[]).filter(e=>e.added)].filter(e=>!e.done&&Ge(e)),ot=(e,t,n)=>`
  <input type="search" data-did-find placeholder="Cerca un argomento" aria-label="Cerca un argomento" />
  <div class="pl-did-lessons">${t.map(t=>nt(e,t,n)).join(``)}</div>
  <p class="muted" data-did-none hidden>Nessun argomento con questo nome.</p>
  <p data-did-chosen role="status" hidden></p>`;function st(e){let{subjectId:t}=e.did,n=at(e),r=new Set(n.flatMap(e=>(e.topics||[]).map(t=>F(e.note_ids[0],t.title)))),i=new Set(n.flatMap(e=>e.note_ids)),a=N(e,t),o=et(e,e=>e.subject_id===t&&tt(e)&&!i.has(e.id)),s=e=>!r.has(F(e.note.id,e.title));return`
    <div class="pl-did" role="group" aria-label="Aggiungi al piano di oggi">
      ${it(!0)}
      ${o?`<div class="pl-add"><label>${a.length?`Esercizi o domande`:`Cosa vuoi fare?`} <select data-add-note><option value="">${a.length?`Nessuno`:`Scegli…`}</option>${o}</select></label></div>`:``}
      ${a.length?`<p>Apri la lezione e spunta gli argomenti che vuoi fare oggi.</p>${ot(e,a,r)}`:``}
      ${o||a.some(e=>e.open.some(s))?``:`<p>Quello che resta di questa materia è già nel piano di oggi.</p>`}
      <div class="pl-did-foot">
        <button type="button" data-add>Aggiungi a oggi</button>
        <button type="button" class="ghost" data-did-close>Annulla</button>
      </div>
      <p class="muted pl-did-error" role="alert" hidden></p>
    </div>`}function ct(e){let{day:t,subjectId:n,todo:r}=e.did;if(r)return st(e);let i=N(e,n),a=et(e,e=>e.subject_id===n&&tt(e));return`
    <div class="pl-did" role="group" aria-label="Cosa hai fatto di ${o(e.subjects.get(n)?.name||`questa materia`)}">
      ${rt(e,t)?it(!1):``}
      ${a?`<div class="pl-add" data-did-others><label>${i.length?`Esercizi o domande`:`Cosa hai fatto?`} <select data-did-note="${t}"><option value="">Scegli…</option>${a}</select></label></div>`:``}
      ${i.length?`<p>Apri la lezione e spunta gli argomenti che hai fatto.</p>
             ${ot(e,i)}
             ${Je(e.did)}`:`<div><button type="button" class="ghost" data-did-close>Annulla</button></div>`}
    </div>`}function I(e,t){let n=v(e.exams,e.today).map(e=>e.subjectId).filter(t=>e.notes.some(e=>e.subject_id===t&&he(e)));if(!n.length)return``;let r=M(e,`${t}|+`),i=r?e.did.subjectId||A(e,e.did.noteId).subject_id:``;return`
    <div class="pl-add">
      <label>${rt(e,t)?`Aggiungi`:`Ho fatto anche`} <select data-did-subject="${t}"><option value="">Scegli la materia…</option>${n.map(t=>`<option value="${o(t)}" ${t===i?`selected`:``}>${o(e.subjects.get(t)?.name||`Materia`)}</option>`).join(``)}</select></label>
    </div>
    ${r?e.did.subjectId?ct(e):Xe(e):``}`}function lt(e){return e.dropped.length?`
    <section class="card pl-dropped" role="status">
      <p>Non le avevi spuntate e il piano le ha rimesse da fare. Le hai fatte?</p>
      <ul>${e.dropped.map(t=>`<li><span>${o(D(e.notes,t))} <span class="muted">· ${T(t)} · ${w(E([t]))}</span></span><button type="button" class="ghost" data-dropped="${t.id}">L’ho fatta</button></li>`).join(``)}</ul>
      <button type="button" class="pl-link" data-dropped-close>No, va bene così</button>
    </section>`:``}function ut(e){let t=Array.from({length:7},(t,n)=>a(e.today,-n-1));return`
    <details class="card pl-week pl-past" data-past ${e.pastOpen?`open`:``}>
      <summary><h2>Giorni passati</h2><span class="muted">Correggi quello che hai fatto</span></summary>
      ${t.map(t=>{let n=b(e,t),r=[...n?.items||[],...n?.extras||[]].filter(e=>e.done),i=_e(e,t);return`
            <div class="pl-date">
              <div class="pl-date-head"><h3>${We(t)}</h3>${r.length?`<span class="muted">${w(E(r))}</span>`:``}</div>
              <div>
                ${i>=E(r)+5?`<p class="muted">Con il timer hai studiato ${w(i)} in tutto.</p>`:``}
                ${r.length?`<ul class="pl-brief">${r.map(r=>`
                            <li class="pl-act" style="--subj:${o(e.subjects.get(r.subject_id)?.color||`#888`)}">
                              <h4>${o(D(e.notes,r))}</h4>
                              <p class="pl-meta">${T(r)} · ${w(E([r]))}${r.end>r.start&&dt(n,r)?` · ${O(r.start)}–${O(r.end)}`:``}</p>
                              ${r.manual&&r.topics.length?`<div class="pl-topics">${r.topics.map(e=>o(e.title)).join(` · `)}</div>`:``}
                              ${Qe(e,[r],t)}
                            </li>`).join(``)}</ul>`:`<p class="muted">Niente di segnato</p>`}
                ${I(e,t)}
              </div>
            </div>`}).join(``)}
    </details>`}var dt=(e,t)=>e.items.includes(t);function ft(e,t,n,r){let i=E(e),a={minutes:i,from:null,to:null};if(!dt(n,e[0])||i>e.at(-1).end-e[0].start)return a;let o=e[0].start;if(t<r)return{minutes:i,from:o,to:e.at(-1).end};let s=x();if(o>=s)return a;let c=Math.min(e.at(-1).end,s);return{minutes:Math.min(i,c-o),from:o,to:c}}function pt(e,t,{save:n,redraw:r}){let i=(t,n,r)=>e.querySelectorAll(t).forEach(e=>e.addEventListener(n,()=>r(e))),a=n=>{t.did=n,r();let i=e.querySelector(`.pl-did`);i?.scrollIntoView({block:`nearest`}),i?.querySelector(n.subjectId?`[aria-pressed=true], select, summary`:`input`)?.focus({preventScroll:!0})};i(`[data-past]`,`toggle`,e=>t.pastOpen=e.open),i(`[data-did]`,`click`,({dataset:{did:e}})=>{if(M(t,e))return a(null);let[n,r]=e.split(`|`),i=b(t,n),o=[...i.items,...i.extras||[]].filter(e=>r.split(`,`).includes(e.id)),s=A(t,o[0].note_ids[0]),c=o.flatMap(e=>e.topics||[]),l=new Set(c.length?c.map(e=>j(s,e)):y(s).map(e=>e.key));a({key:e,day:n,noteId:s.id,itemId:o[0].done?o[0].id:null,picked:l,typed:!!o[0].done,...ft(o,n,i,t.today)})}),i(`[data-did-subject]`,`change`,({value:e,dataset:{didSubject:t}})=>{a(e?{key:`${t}|+`,day:t,subjectId:e,picked:new Set,lessons:new Set,minutes:0,from:null,to:null}:null)}),i(`[data-did-mode]`,`click`,e=>a({...t.did,picked:new Set,minutes:0,from:null,to:null,typed:!1,todo:e.dataset.didMode===`todo`})),i(`[data-did-lesson]`,`toggle`,n=>{t.did?.lessons&&!e.querySelector(`[data-did-find]`).value&&t.did.lessons[n.open?`add`:`delete`](n.dataset.didLesson)}),i(`[data-did-note]`,`change`,e=>{let n=A(t,e.value);if(!n)return;let r=e.dataset.didNote;a({key:`${r}|+`,day:r,noteId:n.id,itemId:null,picked:new Set,minutes:k(h(n)),from:null,to:null})}),i(`[data-did-close]`,`click`,()=>a(null)),i(`[data-dropped-close]`,`click`,()=>{t.dropped=[],r()}),i(`[data-dropped]`,`click`,e=>{let r=t.dropped.find(t=>t.id===e.dataset.dropped),i=A(t,r.note_ids[0]),a=r.topics?.length?r.topics.map(e=>j(i,e)):y(i).map(e=>e.key);n(async()=>{t.dropped=t.dropped.filter(e=>e!==r),await Ee(t,t.today,{note:i,keys:a,minutes:E([r]),start:r.start,end:r.end,planned:!0})})});let o=e.querySelector(`.pl-did`);if(!o)return;let{did:s}=t;if(s.todo)return mt(o,t,n);let c=[...o.querySelectorAll(`[data-did-topic]`)],l=o.querySelector(`[data-did-all]`),u=o.querySelector(`[data-did-minutes]`);if(!u)return;let d=o.querySelector(`.pl-did-error`),f=o.querySelector(`.pl-did-clash`),p=[...o.querySelectorAll(`[data-did-time]`)],m=s.day===t.today?x():1440,g=()=>{let e=b(t,s.day),n=s.from===null&&s.to===null?{}:fe({...s,latest:m}),r=n.end?pe(e?.items||[],n.start,n.end).filter(e=>e.id!==s.itemId):[];f.textContent=r.length?`In quell’orario risulta già fatto: ${r.map(e=>`${D(t.notes,e)} (${O(e.start)}–${O(e.end)})`).join(`, `)}.`:``,f.hidden=!r.length};u.addEventListener(`input`,()=>{s.typed=!0,s.minutes=Math.round(Number(u.value))||0,g()}),p.forEach(e=>e.addEventListener(`input`,()=>{let[t,n]=e.value.split(`:`).map(Number);s[e.dataset.didTime]=e.value?t*60+n:null,s.from!==null&&s.to>s.from&&(s.minutes=s.to-s.from,s.typed=!0,u.value=s.minutes),g()})),g();let _=()=>{s.picked=new Set(c.filter(e=>e.checked).map(e=>e.dataset.didTopic)),l&&(l.checked=c.every(e=>e.checked));let e=c.filter(e=>e.checked).reduce((e,t)=>e+Number(t.dataset.min),0);s.typed||(s.minutes=s.subjectId&&!e?0:k(e),u.value=s.minutes||``,g()),s.subjectId&&L(o,c)};c.forEach(e=>e.addEventListener(`change`,_)),s.subjectId&&(o.querySelector(`[data-did-find]`)?.addEventListener(`input`,e=>z(o,e.target.value,s.lessons)),c.length&&L(o,c)),l?.addEventListener(`change`,()=>{c.forEach(e=>e.checked=l.checked),_()}),o.querySelector(`[data-did-save]`).addEventListener(`click`,()=>{let{problem:e=``,...r}=c.length&&!s.picked.size?{problem:`Scegli almeno un argomento.`}:fe({...s,latest:m});if(d.textContent=e,d.hidden=!e,!e){if(t.did=null,s.subjectId){let e=P(t,s.subjectId).filter(e=>s.picked.has(e.key));return n(()=>Se(t,s.day,Te(e,r.minutes,r.end?r:null)))}n(()=>Ee(t,s.day,{replace:s.itemId,note:A(t,s.noteId),keys:[...s.picked],...r}))}}),o.querySelector(`[data-did-remove]`)?.addEventListener(`click`,()=>{t.did=null,n(async()=>{await be(t,s.day,s.itemId),await S(t)})})}function mt(e,t,n){let{did:r}=t,i=[...e.querySelectorAll(`[data-did-topic]`)],a=e.querySelector(`.pl-did-error`);i.forEach(t=>t.addEventListener(`change`,()=>{r.picked=new Set(i.filter(e=>e.checked).map(e=>e.dataset.didTopic)),L(e,i),a.hidden=!0})),e.querySelector(`[data-did-find]`)?.addEventListener(`input`,t=>z(e,t.target.value,r.lessons)),e.querySelector(`[data-add]`).addEventListener(`click`,()=>{let o=A(t,e.querySelector(`[data-add-note]`)?.value),s=P(t,r.subjectId).filter(e=>r.picked.has(e.key));if(!o&&!s.length){a.textContent=i.length?`Scegli almeno un argomento o degli esercizi.`:`Scegli cosa vuoi fare.`,a.hidden=!1;return}let c=[...new Set(s.map(e=>e.note))].map(e=>({note:e,keys:s.filter(t=>t.note===e).map(e=>e.key)}));t.did=null,t.moved=null,n(async()=>{let e=[...c.length?await ke(t,c):[],...o?await De(t,o):[]];t.moved={day:t.today,before:e,topics:s.map(e=>({noteId:e.note.id,title:e.title})),...o?{item:{type:o.kind,note_ids:[o.id]},title:o.title}:{}}})})}function L(e,t){let n=t.filter(e=>e.checked).map(e=>e.dataset.title),r=e.querySelector(`[data-did-chosen]`),i=e.querySelector(`[data-did-minutes]`)?0:k(t.filter(e=>e.checked).reduce((e,t)=>e+Number(t.dataset.min),0));r.textContent=n.length?`Scelti: ${n.join(` · `)}${i?` (circa ${w(i)})`:``}`:``,r.hidden=!n.length;let a=e.querySelector(`[data-did-others]`);a&&(a.hidden=n.length>0)}var R=e=>e.normalize(`NFD`).replace(/[\u0300-\u036f]/g,``).toLowerCase();function z(e,t,n){let r=R(t).split(/\s+/).filter(Boolean),i=0;for(let t of e.querySelectorAll(`[data-did-lesson]`)){let e=r.length>0&&r.every(e=>R(t.querySelector(`strong`).textContent).split(/\s+/).includes(e)),a=0;for(let n of t.querySelectorAll(`li`))n.hidden=!e&&!r.every(e=>R(n.textContent).includes(e)),n.hidden||(a+=1);t.hidden=r.length>0&&!e&&!a,t.open=r.length?!t.hidden:n.has(t.dataset.didLesson),t.hidden||(i+=1)}e.querySelector(`[data-did-none]`).hidden=i>0}var ht=new Set([`finale`,`correzione`]),gt=new Set([`ripasso`,`rifai`]),B=e=>new Date(e+`T12:00:00`).toLocaleDateString(`it-IT`,{weekday:`long`,day:`numeric`,month:`long`});function _t(e,t,n){let r=v(e.exams,e.today),i=r.find(e=>e.subjectId===t.subject_id);if(!i)return[];let o=new Set(r.flatMap(e=>[e.date,a(e.date,-1)])),s=t.type===`simulazione`,c=s||gt.has(t.type)?a(e.today,1):e.today,l=[];for(let t=c;t<a(i.date,-1);t=a(t,1))t!==n&&!o.has(t)&&e.schedule.studyMinutesOn(t)&&(!s||te(e.schedule.blocksOn(t)))&&l.push(t);return l}var vt=(e,t)=>`${e}|${t.type}|${t.start}|${t.note_ids[0]}`;function yt(e,t,n){let r=t.find(e=>!e.done);if(!r||r.fresh||ht.has(r.type))return``;let i=n===e.today;if(i&&!r.id)return``;let a=vt(n,r);if(r.type===`mescolate`)return i?`<button type="button" class="pl-link pl-move-open" data-not-today="${o(a)}">Non oggi</button>`:``;let s=e.moving===a,c=`<button type="button" class="pl-link pl-move-open" data-move="${o(a)}" aria-expanded="${s}">Sposta</button>`;if(!s)return c;let l=_t(e,r,n);return`
    ${c}
    <div class="pl-move">
      ${i&&r.type!==`simulazione`?`<button type="button" class="ghost" data-not-today="${o(a)}">Non oggi</button>`:``}
      ${l.length?`<label>${i?`oppure`:`Fallo`} <select data-move-day aria-label="Giorno">${l.map(t=>`<option value="${t}">${t===e.today?`oggi`:B(t)}</option>`).join(``)}</select></label>
             <button type="button" class="ghost" data-move-to="${o(a)}">Sposta qui</button>`:`<span class="muted">Non ci sono altri giorni liberi prima dell’esame.</span>`}
    </div>`}function bt(e,t){let n=(e.planDay?.items||[]).filter(e=>!e.done),r=new Map;for(let{noteId:e,title:i}of t){let t=n.find(t=>t.note_ids[0]===e&&t.topics?.some(e=>e.title===i)),a=t?`oggi alle ${O(t.start)}`:`fra le cose in più di oggi, perché le ore di studio sono finite`;r.set(a,[...r.get(a)||[],`«${o(i)}»`])}return`${[...r].map(([e,t])=>`${t.join(`, `)}: ${e}`).join(`; `)}.`}function xt(e,{item:t,title:n,day:r,topics:i}){if(i?.length)return[bt(e,i),t&&xt(e,{item:t,title:n,day:r})].filter(Boolean).join(` `);let a=`«${o(n)}»`,s=e=>!e.done&&e.type===t.type&&e.note_ids.some(e=>t.note_ids.includes(e));if(t.type===`mescolate`)return`Per oggi niente carte mescolate.`;if(r===e.today){let t=e.planDay?.items.find(s);return t?`${a}: oggi alle ${O(t.start)}.`:`${a}: aggiunto a oggi fra le cose in più, perché le ore di studio sono finite.`}let c=e.rest.days.find(e=>(!r||e.day>=r)&&e.items.some(s));return c?!r||c.day===r?`${a}: ${r?`spostato a`:`non è più oggi, torna`} ${B(c.day)}.`:`${a}: ${B(r)} non c’è più posto, quindi si fa ${B(c.day)}.`:`${a}: non è più nel piano, perché non c’è posto prima dell’esame.`}function St(e){return e.moved?`
    <p class="card pl-moved" role="status"><span>${xt(e,e.moved)} Il resto del piano si è riordinato.</span>
      ${e.moved.before?`<button type="button" class="ghost" data-undo-move>Annulla</button>`:``}</p>`:``}function Ct(e,t,{save:n,redraw:r}){let i=(t,n)=>e.querySelectorAll(t).forEach(e=>e.addEventListener(`click`,()=>n(e))),a=e=>{let n=e.split(`|`)[0];return(n===t.today?t.planDay.items:t.rest.days.find(e=>e.day===n).items).find(t=>vt(n,t)===e)},o=(e,r)=>{let i=a(e),o=D(t.notes,i);t.moving=null,t.moved=null,n(async()=>{let e=t.notes.find(e=>e.id===i.note_ids[0]),n=r===t.today?await De(t,e):await Oe(t,i,r);t.moved={item:i,title:o,day:r,before:n}})};i(`[data-move]`,n=>{t.moving=t.moving===n.dataset.move?null:n.dataset.move,r(),e.querySelector(`[data-move="${CSS.escape(n.dataset.move)}"]`)?.focus()}),i(`[data-not-today]`,e=>o(e.dataset.notToday,null)),i(`[data-move-to]`,t=>o(t.dataset.moveTo,e.querySelector(`[data-move-day]`).value)),i(`[data-undo-move]`,()=>{let{before:e}=t.moved;t.moved=null,n(()=>me(t,e))})}var wt=6,Tt=e=>e.replace(/ (?=\d)/g,`\xA0`),Et=(e,t=e.title)=>`<a class="pl-prog" href="#programma/${e.subject_id}/${e.id}" title="Apri nel Programma: ${o(e.title)}">${o(Tt(t))}</a>`;function Dt(e,t){let n=[...new Set(t.flatMap(t=>e?.topic_cards?.[t.id]||[]))];return n.length?` · <a class="pl-cards" href="${o(Pe([e],{only:n}))}" title="Apri in Obsidian solo le flashcard di questi argomenti">Flashcard (${n.length})</a>`:``}function V(e,t,n){let r=new Map;for(let n of t){let t=e.places.get(n.id)||null;r.set(t,[...r.get(t)||[],n])}let i=e=>e.map(e=>e.html).join(` · `)+Dt(n,e);return[...r].map(([e,t])=>e?`<div class="pl-lesson">${Et(e,t.length===1&&t[0].id===e.id?`Nel Programma`:e.title)}: ${i(t)}</div>`:r.size>1?`<div class="pl-lesson">${i(t)}</div>`:i(t)).join(``)}function Ot(e,t){let n=de(t,e).map(e=>Et(e));if(!n.length)return``;let r=n.length>7?n.splice(wt):[],i=r.length?`<details class="pl-more"><summary>e altre ${r.length} parti</summary>${r.join(` · `)}</details>`:``;return`<div class="pl-lesson"><span class="muted">Nel Programma:</span> ${n.join(` · `)}${i}</div>`}var kt=e=>e.toLocaleString(`it-IT`,{maximumFractionDigits:2}),At=({score:e,max:t})=>`${kt(e)}/${kt(t)}`,jt=(e,t)=>e.notes.filter(e=>e.subject_id===t&&e.result).sort((e,t)=>e.result.day.localeCompare(t.result.day)||e.position-t.position);function Mt(e,t){let n=jt(e,t);return n.length?`<p class="pl-meta">Simulazioni: ${n.map(e=>At(e.result)).join(`, `)}</p>`:``}function Nt(e){let t=_(e.notes).filter(t=>!e.askLater.has(t.id)),n=e.notes.find(t=>t.id===e.editResult);return(n?[n]:t).map(t=>Pt(e,t)).join(``)}function Pt(e,t){let{name:n,color:r}=e.subjects.get(t.subject_id)||{name:`Materia`,color:`#888`},i=t.result?.max??jt(e,t.subject_id).at(-1)?.result.max??``,a=e.notes.filter(e=>e.subject_id===t.subject_id&&e.kind===`teoria`);return`
    <form class="card pl-result" data-result="${t.id}" style="--subj:${o(r||`#888`)}">
      <h2>Com’è andata ${o(t.title)}?</h2>
      <p class="muted">${o(n)}</p>
      <div class="pl-score">
        <label>Punti <input name="score" type="number" min="0" step="any" inputmode="decimal" required value="${t.result?.score??``}" /></label>
        <label>su <input name="max" type="number" min="1" step="any" inputmode="decimal" required value="${i}" /></label>
      </div>
      ${a.length?`<fieldset>
               <legend>Su quali argomenti hai perso punti?</legend>
               <p class="muted">Tornano nel piano con più tempo, esercizi compresi. Se è andato tutto bene, non spuntare niente.</p>
               <ul>${a.map(e=>`<li><label><input type="checkbox" name="weak" value="${e.id}" ${t.result?.weak.includes(e.id)?`checked`:``} /><span>${o(e.title)}</span></label></li>`).join(``)}</ul>
             </fieldset>`:``}
      <div class="pl-result-actions">
        <button type="submit">Salva</button>
        <button type="button" class="ghost" data-result-later>${t.result?`Annulla`:`Più tardi`}</button>
      </div>
    </form>`}function Ft(e,t,{save:n,redraw:r}){e.querySelectorAll(`[data-result]`).forEach(e=>{let i=t.notes.find(t=>t.id===e.dataset.result);e.max.addEventListener(`input`,()=>e.score.setCustomValidity(``)),e.score.addEventListener(`input`,()=>e.score.setCustomValidity(``)),e.addEventListener(`submit`,r=>{r.preventDefault();let a=new FormData(e),o={score:Number(a.get(`score`)),max:Number(a.get(`max`)),weak:a.getAll(`weak`)};if(o.score>o.max)return e.score.setCustomValidity(`I punti superano il massimo.`),e.score.reportValidity();n(async()=>{await ge(t,i,o),t.editResult=null})}),e.querySelector(`[data-result-later]`).addEventListener(`click`,()=>{t.askLater.add(i.id),t.editResult=null,r()})}),e.querySelectorAll(`[data-edit-result]`).forEach(n=>n.addEventListener(`click`,()=>{t.editResult=n.dataset.editResult,r(),e.querySelector(`[data-result]`)?.scrollIntoView({block:`center`})}))}var It=[[`today`,`Oggi`],[`calendar`,`Calendario`],[`notes`,`Argomenti`]],Lt=6,H=(e,t)=>new Date(e+`T12:00:00`).toLocaleDateString(`it-IT`,t),U=e=>H(e,{weekday:`long`,day:`numeric`,month:`long`}),W=e=>H(e,{day:`numeric`,month:`short`});async function Rt(e){e.innerHTML=`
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
  `;let n=e.querySelector(`#pl-status`),i=e.querySelector(`#pl-body`);try{let e=u(),[o,s,c,l,f,p,m,h,_]=await Promise.all([g(),oe(),re(),ee(),t(),r(),d(e),ne(),ie()]),te=await se([...new Set(o.map(e=>e.subject_id))]);if(!i.isConnected)return;let ae=await ve({today:e,notes:o,exams:s,subjects:new Map(c.map(e=>[e.id,e])),schedule:Ie({blocks:l,plan:f,days:p,events:_}),planDay:m,items:h,programNotes:te});if(!i.isConnected)return;Wt(n,i,Object.assign(ae,{tab:`today`,askLater:new Set,editResult:null,openSubjects:new Set,openNotes:new Set,openWeeks:new Set([C(e),C(a(e,7))]),moving:null,moved:null,did:null,pastOpen:!1,error:``,queue:Promise.resolve()}))}catch(e){n.textContent=`Errore: `+(e.message||String(e))}}function zt({share:e,missing:t},n){let r=n.filter(n=>!n.missing&&(t||n.share>e)),i=r.filter((e,t)=>e.share>(r[t-1]?.share??-1));if(!i.length)return``;let a=e=>e.share===100?`tutto`:e.share?`${G(e.share)} degli esercizi`:`solo la teoria`;return` Studiando di più ogni giorno: con ${i.map(e=>`${w(e.minutes)} entra ${a(e)}`).join(`, con `)}.`}function Bt({hours:e}){return!e||e.share===1?``:` Negli ultimi giorni hai studiato in media ${w(e.real)} su ${w(e.planned)}: da domani il piano conta su circa ${G(Math.round(e.share*100))} delle ore, il resto è negli extra.`}var G=e=>`${[8,11].includes(e)||e>=80&&e<90?`l’`:`il `}${e}%`;function Vt(e){let t=v(e.exams,e.today);if(!e.notes.length)return`Non ci sono ancora note da studiare nel piano.`;if(!t.length)return`Nessun esame nel piano: scegli qui sotto quali programmare.`;let{share:n,missing:r,cut:i,unplaced:o}=e.rest,s=Fe(C(e.today),a(t.at(-1).date,-1)).find(t=>t>e.today&&!e.schedule.weekIdOn(t)),c=s?` Attenzione: l’Orario è vuoto nella settimana ${Be(s)}.`:o.length?` ${o.length===1?`Una simulazione non trova`:`${o.length} simulazioni non trovano`} un blocco di 3 ore libero.`:``,l=`${s?``:zt(e.rest,e.moreTime)}${Bt(e)}`;return r?`Le ore non bastano per tutto: il piano fa stare il possibile, prima la teoria.${l}${c}`:n<100?`Entra tutta la teoria e ${G(n)} degli esercizi: ne restano fuori ${w(i)}.${l}${c}`:`Entra tutto, esercizi compresi.${Bt(e)}${c}`}function Ht(e,t){let n=t.subject_id,{shares:r,missingTheory:i,unplaced:a}=e.rest;if(!e.notes.some(e=>e.subject_id===n))return`Nessun argomento caricato: per ora non c’è niente da programmare`;if(!r.has(n))return`Nel piano`;let o=i.get(n)||0,s=r.get(n),c=a.filter(e=>e.subject_id===n).length,l=o?`Restano fuori ${w(o)} di teoria e gli esercizi`:s===100?`Entra tutto`:s?`Tutta la teoria e ${G(s)} degli esercizi`:`Solo la teoria, senza esercizi`;return c?`${l}; ${c===1?`1 simulazione fuori`:`${c} simulazioni fuori`}`:l}function Ut(e){let t=e.exams.filter(e=>e.subject_id&&e.status!==`passed`);return t.length?`
    <section class="card pl-choose">
      <h2>Esami da programmare</h2>
      <ul>
        ${t.map(t=>{let n=ae(t,e.today),r=f(t,e.today),i=r||n.find(e=>e.id===t.plan_appointment_id)||n[0],a=o(K(e,t.subject_id).name);return`
              <li class="${r?``:`is-off`}" style="${q(e,t.subject_id)}">
                <label class="pl-pick"><input type="checkbox" data-include="${t.id}" ${r?`checked`:``} ${n.length?``:`disabled`} /><strong>${a}</strong></label>
                ${n.length?`<select data-exam="${t.id}" aria-label="Appello di ${a}">${$(n.map(e=>[e.id,`${e.label||`Appello`}, ${W(e.exam_date)}`]),i.id)}</select>`:`<a href="#esami">Aggiungi un appello</a>`}
                ${r?`<label class="pl-redo"><input type="checkbox" data-redo="${t.id}" ${t.plan_redo===!1?``:`checked`} />Rifai gli esercizi</label>`:``}
                <span class="muted">${r?Ht(e,t):n.length?`Fuori dal piano`:`Nessun appello in programma`}</span>
              </li>`}).join(``)}
      </ul>
    </section>`:``}function Wt(e,t,n){e.textContent=Vt(n),le(`piano`,n),t.innerHTML=`
    ${n.error?`<p class="muted tt-err" role="alert">${o(n.error)}</p>`:``}
    ${Re(n.exams,n.today).filter(({exam:e,appt:t})=>!e.plan_excluded&&!n.askLater.has(t.id)).map(e=>Le(e,{later:!0})).join(``)}
    ${Nt(n)}
    ${St(n)}
    ${lt(n)}
    ${Ut(n)}
    <div class="tt-tabs" role="group" aria-label="Vista del piano">
      ${It.map(([e,t])=>`<button type="button" class="ghost tt-tab${n.tab===e?` active`:``}" data-tab="${e}" aria-pressed="${n.tab===e}">${t}</button>`).join(``)}
    </div>
    ${n.tab===`today`?$t(n):n.tab===`calendar`?tn(n):sn(n)}
  `,cn(e,t,n)}var K=(e,t)=>e.subjects.get(t)||{name:`Materia`,color:`#888`},q=(e,t)=>`--subj:${o(K(e,t).color||`#888`)}`;function J(e,t=e.title,n=``){return`<a href="${o(Ne(e.vault_path,n))}" title="Apri in Obsidian">${o(t)}</a>`}var Y=(e,t)=>t.note_ids.map(t=>e.notes.find(e=>e.id===t)).filter(Boolean);function X(e,t){let[n]=t;if(n.type===`correzione`)return`Rivedi gli errori e scrivi il voto`;let r=Y(e,n);if(n.type===`finale`){let e=`Formule, errori tipici e correzioni delle simulazioni`;return r.length?`${e}: ${r.map(e=>J(e)).join(` · `)}`:e}if([`ripasso`,`mescolate`,`rifai`].includes(n.type))return He(e,n)+Ot(e,r);if(!r.length)return``;let i=new Map;for(let e of t.flatMap(e=>e.topics||[]))i.has(e.title)||i.set(e.title,e);let a=[...i.values()].every(e=>e.review),o=[...i.values()].map(e=>{let{title:t,again:n}=e,i=s(r[0]).find(e=>e.title===t),o=J(r[0],t,i?.anchor??t);return{id:i?.id,html:o+(n?` (continua)`:``)+(e.review&&!a?` (ripasso)`:``)}}),c=a&&o.length?`Ripasso veloce: `:``,l=n.type===`teoria`&&o.length?``:Ot(e,r);if(o.length<=7)return c+V(e,o,r[0])+l;let u=o.slice(Lt);return`${c}${V(e,o.slice(0,Lt),r[0])}<details class="pl-more"><summary>e altri ${u.length} argomenti</summary>${V(e,u,r[0])}</details>${l}`}function Z(e,t){if(Ve(t))return T(t);let[n]=Y(e,t);return n?J(n):`Nota eliminata`}function Gt(e){let t=[];for(let n of e){let e=t.at(-1)?.[0];e&&e.type===n.type&&e.subject_id===n.subject_id&&e.note_ids.join()===n.note_ids.join()?t.at(-1).push(n):t.push([n])}return t}function Kt(t,n,r){let[i]=n,a=Y(t,i).some(e=>e.plan_pin&&e.plan_from<=r&&e.kind===i.type),s=Ve(i)?``:`${e[i.type]} · `;return`<span class="pl-subject">${o(K(t,i.subject_id).name)}</span> · ${s}${w(E(n))}${a?` · scelto da te`:``}`}function qt(e,t,n,r){return`
    <li class="pl-act${t.every(e=>e.done)?` is-done`:``}" style="${q(e,t[0].subject_id)}">
      <h3>${Z(e,t[0])}</h3>
      <p class="pl-meta">${Kt(e,t,n)}</p>
      ${yt(e,t,n)}
      <ul class="pl-rows">${t.map(t=>{let n=`${O(t.start)}–${O(t.end)}`;return`
            <li class="pl-row${t.done?` is-done`:``}">
              ${r?`<label class="pl-time"><input type="checkbox" data-done="${t.id}" ${t.done?`checked`:``} aria-label="Fatto dalle ${O(t.start)} alle ${O(t.end)}" />${n}</label>`:`<span class="pl-time">${n}</span>`}
              <div class="pl-topics">${X(e,[t])}</div>
            </li>`}).join(``)}</ul>
      ${r?Qe(e,t,n):``}
    </li>`}function Jt(e,t,n,{title:r,checkable:i=!1,note:a=``,foot:o=``,extra:s=``}){let c=i?E((e.planDay?.extras||[]).filter(e=>e.done)):0,l=E(t.filter(e=>e.done))+c,u=i?_e(e,n):0,d=w(E(t)+c);return`
    <section class="card pl-day">
      <div class="pl-day-head">
        <h2>${r}</h2>
        ${t.length||c?`<span class="muted">${i?`${w(l)} fatte su ${d}`:d}</span>`:``}
      </div>
      ${i&&Math.abs(u-l)>=5?`<p class="muted">In tutto oggi hai studiato ${w(u)}, fra Piano e timer.</p>`:``}
      ${a}
      ${t.length?`<ul class="pl-acts">${Gt(t).map(t=>qt(e,t,n,i)).join(``)}</ul>`:``}
      ${o}
      ${s}
    </section>`}function Q(t,n,r=!1){return n?.length?`
    <div class="pl-extra">
      <div class="pl-extra-head"><h3>In più, per arrivare al 100%</h3><span>${w(E(n))}</span></div>
      ${r?`<p class="muted">Solo se ti avanza tempo: quello che non fai si divide nei giorni dopo.</p>`:``}
      <ul>${n.map(n=>{let i=`<strong>${Z(t,n)}</strong> <span class="pl-meta">${o(K(t,n.subject_id).name)} · ${e[n.type]} · ${w(E([n]))}</span>`,a=X(t,[n]);return`
            <li class="${n.done?`is-done`:``}">
              ${r?`<input type="checkbox" data-done="${n.id}" ${n.done?`checked`:``} aria-label="Fatto in più" />`:``}
              <div>${i}${a?`<div class="pl-topics">${a}</div>`:``}</div>
            </li>`}).join(``)}</ul>
    </div>`:``}function Yt(e){let t=[...e.extras.keys()].filter(t=>t>e.today).sort()[0];return t?`<p class="muted pl-extra-none">Gli extra per arrivare al 100% cominciano ${U(t)}.</p>`:``}function Xt(e,t){let n=Math.round((new Date(t+`T12:00:00`)-new Date(e.today+`T12:00:00`))/864e5);return n===1?`domani`:`tra ${n} giorni`}function Zt(e){let t=v(e.exams,e.today);return t.length?`
    <section class="card pl-exams">
      <h2>Esami</h2>
      ${t.map(t=>{let n=e.notes.filter(e=>e.subject_id===t.subjectId).reduce((e,t)=>e+h(t),0),r=Me(e,t.subjectId),i=r+n?Math.round(r/(r+n)*100):100;return`
            <div class="pl-goal" style="${q(e,t.subjectId)}">
              <div class="pl-goal-head"><strong>${o(K(e,t.subjectId).name)}</strong><span>${Xt(e,t.date)}</span></div>
              <div class="pl-bar" role="img" aria-label="Studiato il ${i}%"><i style="width:${i}%"></i></div>
              <p class="pl-meta">${W(t.date)} · ${r?`${w(r)} studiate, `:``}${w(n)} da fare</p>
              ${Mt(e,t.subjectId)}
            </div>`}).join(``)}
    </section>`:``}var Qt=`<p>Oggi è vacanza: lo studio passa agli altri giorni. Per studiare lo stesso, togli la vacanza dal calendario della <a href="#home">Home</a>.</p>`;function $t(e){let t=e.planDay?.items||[],n=e.rest.days.find(e=>e.items.length),r=e.exams.find(t=>(t.exam_appointments||[]).some(n=>n.exam_date===e.today&&n.outcome===`scheduled`&&!t.plan_excluded)),i=e.schedule.isHoliday(e.today),a=r?`<p><strong>Oggi hai l’esame di ${o(r.title)}.</strong></p>`:``,s=n?Q(e,e.extras.get(n.day)):``,c=n?Jt(e,n.items,n.day,{title:U(n.day),extra:s}):``,l=e.planDay?.extras||[],u=t.some(e=>!e.done&&e.end<=x()),d=`<button type="button" class="ghost" data-recompute>${t.length?`Ricalcola da adesso`:`Controlla di nuovo`}</button>`;return t.length?`
    <div class="pl-cols">
      <div>
        ${Jt(e,t,e.today,{title:U(e.today),checkable:!0,note:a+(i?Qt:``),foot:i?I(e,e.today):`${I(e,e.today)}<div class="pl-foot"><span class="muted">${u?`Per spostare più avanti le voci già passate, ricalcola.`:`Quello che non spunti torna nei prossimi giorni.`}</span>${d}</div>`,extra:Q(e,l,!0)||Yt(e)})}
        ${n?`<section class="card pl-next"><div class="pl-day-head"><h2>${U(n.day)}</h2><span class="muted">${w(E(n.items))}</span></div>${en(e,n.items,n.day)}${s}</section>`:``}
      </div>
      <aside>
        ${Zt(e)}
      </aside>
    </div>`:`
      <div class="pl-cols">
        <div>
          <section class="card pl-rest">
            ${a}
            ${i?Qt:`<p>Per il resto di oggi non c’è niente nel piano. Le ore di studio vengono dall’<a href="#orario">Orario</a>.</p>${d}`}
            ${I(e,e.today)}
          </section>
          ${l.length?`<section class="card">${Q(e,l,!0)}</section>`:``}
          ${c}
        </div>
        <aside>${Zt(e)}</aside>
      </div>`}function en(e,t,n){return`<ul class="pl-brief">${Gt(t).map(t=>`
        <li class="pl-act" style="${q(e,t[0].subject_id)}">
          <h4>${Z(e,t[0])}</h4>
          <p class="pl-meta">${O(t[0].start)}–${O(t.at(-1).end)} · ${Kt(e,t,n)}</p>
          ${yt(e,t,n)}
          <div class="pl-topics">${X(e,t)}</div>
        </li>`).join(``)}</ul>`}function tn(e){let{days:t}=e.rest;if(!t.length)return ut(e)+`<p class="muted">Non ci sono giorni da programmare.</p>`;let n=new Map;for(let t of v(e.exams,e.today))n.set(t.date,[...n.get(t.date)||[],K(e,t.subjectId).name]);let r=new Map(t.map(e=>[e.day,e.items])),i=[...n.keys()].at(-1);i&&!r.has(i)&&r.set(i,[]);let a=new Map;for(let[e,t]of r){let r=C(e);a.set(r,[...a.get(r)||[],{day:e,items:t,exam:n.get(e)}])}return ut(e)+[...a].map(([t,n])=>{let r=n.flatMap(e=>e.exam||[]);return`
        <details class="card pl-week" data-week="${t}" ${e.openWeeks.has(t)?`open`:``}>
          <summary><h2>${Be(t)}</h2><span class="muted">${w(n.reduce((e,t)=>e+E(t.items),0))}${r.length?` · Esame: ${o(r.join(`, `))}`:``}</span></summary>
          ${n.map(({day:t,items:n,exam:r})=>`
                <div class="pl-date${r?` is-exam`:``}">
                  <div class="pl-date-head"><h3>${H(t,{weekday:`long`})} ${Number(t.slice(8))}</h3>${n.length?`<span class="muted">${w(E(n))}</span>`:``}</div>
                  ${r?`<p><strong>Esame: ${o(r.join(`, `))}</strong></p>`:n.length?en(e,n,t)+Q(e,e.extras.get(t)):`<p class="muted">${e.schedule.isHoliday(t)?`Vacanza`:`Libero`}</p>`}
                </div>`).join(``)}
        </details>`}).join(``)}function $(e,t){return e.map(([e,n])=>`<option value="${o(e)}" ${String(e)===String(t)?`selected`:``}>${o(n)}</option>`).join(``)}function nn(e){if(e.known)return``;let t=e.missing===0?`già pronto`:e.part>=1?`studiato`:e.part>0?`iniziato`:p(e)?`solo ripasso`:``;return t&&` <span class="muted">(${t})</span>`}function rn(e,t){let r=n(t);if(!r.length)return``;let i=e=>e.missing===0,a=r.filter(e=>e.known||i(e)).length;return`
    <details class="pl-secs" data-note="${t.id}" ${e.openNotes.has(t.id)?`open`:``}>
      <summary>${r.length===1?`1 sotto-argomento`:`${r.length} sotto-argomenti`}${a?`, ${a} che sai già`:``}</summary>
      <p class="muted">Spunta quelli che sai già: escono dal piano.</p>
      <ul>${r.map((e,n)=>`
            <li><label><input type="checkbox" data-section="${n}" data-of="${t.id}" ${e.known||i(e)?`checked`:``} ${i(e)&&!e.known?`disabled`:``} />
              <span>${o(e.title)}${nn(e)}</span></label></li>`).join(``)}</ul>
    </details>`}function an(e,t){let n=h(t),r=t.kind===`simulazione`,i=t.outside?`Non è nel Programma`:t.finished_on?`Fatto il ${W(t.finished_on)}`:n?w(n):`Niente da fare`;return`
    <li class="pl-note">
      <span class="pl-note-title">${J(t)}${t.exam_weight?` <span class="muted">· ${t.exam_weight}% dell’esame</span>`:``}</span>
      <span class="pl-dur">${i}${t.result?` · <button type="button" class="pl-link" data-edit-result="${t.id}" aria-label="Correggi il voto di ${o(t.title)}">${At(t.result)}</button>`:``}</span>
      ${r?``:`<select data-level="${t.id}" aria-label="Livello di ${o(t.title)}">${$(m.map((e,t)=>[t,e]),t.level)}</select>
             <select data-difficulty="${t.id}" aria-label="Difficoltà di ${o(t.title)}">${$(Object.entries(c),t.difficulty)}</select>`}
      ${rn(e,t)}
    </li>`}var on=e=>e===1?``:`, durate ${e>1?`allungate`:`accorciate`} del ${Math.round(Math.abs(e-1)*100)}% sui tuoi tempi`;function sn(t){let n=t.exams.filter(e=>e.subject_id&&e.status!==`passed`);return(t.paces.size?``:`<p class="muted pl-hint">Le durate per ora sono stime. Dopo qualche sessione avviata con «Segui il Piano», in <a href="#sessioni">Sessioni</a>, si regolano sui tuoi tempi.</p>`)+n.map(n=>{let r=t.notes.filter(e=>e.subject_id===n.subject_id),i=r.reduce((e,t)=>e+h(t),0);return`
        <section class="card pl-exam" style="${q(t,n.subject_id)}">
          <div class="pl-exam-head">
            <h2>${o(K(t,n.subject_id).name)}</h2>
          </div>
          ${r.length?`<details data-subject="${n.subject_id}" ${t.openSubjects.has(n.subject_id)?`open`:``}>
                   <summary>${r.length} note, ${w(i)} da fare in tutto</summary>
                   ${r.some(e=>e.program_level!==null)?`<p class="muted pl-hint">La teoria segue il Programma: un argomento «Studiato» diventa un ripasso veloce, uno «Padroneggiato» esce dal piano.</p>`:``}
                   ${r.some(e=>e.exam_weight!==null)?`<p class="muted pl-hint">La percentuale dice quanto un capitolo pesa nei temi d’esame: chi pesa di più viene prima e ha più esercizi. La calcola il plugin Obsidian dai PDF dei temi.</p>`:``}
                   ${Object.keys(e).map(e=>[e,r.filter(t=>t.kind===e)]).filter(([,e])=>e.length).map(([r,i])=>`<div class="pl-group"><h3>${e[r]}</h3><span class="muted">${w(i.reduce((e,t)=>e+h(t),0))} da fare${on(we(t.paces,n.subject_id,r))}</span></div><ul class="pl-notes">${i.map(e=>an(t,e)).join(``)}</ul>`).join(``)}
                 </details>`:`<p class="muted">Nessuna nota nel piano per questa materia.</p>`}
        </section>`}).join(``)}function cn(e,t,n){let r=()=>t.isConnected&&Wt(e,t,n),a=(e,n,r)=>t.querySelectorAll(e).forEach(e=>e.addEventListener(n,()=>r(e))),o=e=>{n.queue=n.queue.then(async()=>{n.error=``;try{await e(),Ce(n)}catch(e){n.error=`Errore: ${e.message}. Ricarica la pagina per vedere i dati salvati.`}r()})},s=async(e,t)=>{let r=n.notes.find(t=>t.id===e);r&&await xe(n,r,t)};Ft(t,n,{save:o,redraw:r}),Ue(t,n,o),Ct(t,n,{save:o,redraw:r}),pt(t,n,{save:o,redraw:r}),ze(t,n.exams,e=>o(async()=>{await e(),n.exams=await oe(),await ye(n),await S(n)})),a(`[data-outcome-later]`,`click`,e=>{n.askLater.add(e.closest(`[data-confirm]`).dataset.confirm),r()}),a(`[data-tab]`,`click`,e=>{n.tab=e.dataset.tab,r()});let c=(e,t)=>a(`details[data-${e}]`,`toggle`,n=>n.open?t.add(n.dataset[e]):t.delete(n.dataset[e]));c(`subject`,n.openSubjects),c(`note`,n.openNotes),c(`week`,n.openWeeks),a(`[data-done]`,`change`,e=>{let t=e.checked;o(()=>je(n,e.dataset.done,t))}),a(`[data-recompute]`,`click`,async()=>{(!(n.planDay?.items||[]).some(e=>!e.done)||await ce(`Rifare il piano di oggi da adesso? Le voci già segnate come fatte restano.`,{ok:`Ricalcola`}))&&o(()=>S(n))});let u=(e,t)=>o(async()=>{await i(e,t),Object.assign(n.exams.find(t=>t.id===e),t),await S(n)});a(`[data-include]`,`change`,e=>u(e.dataset.include,{plan_excluded:!e.checked})),a(`[data-redo]`,`change`,e=>u(e.dataset.redo,{plan_redo:e.checked})),a(`[data-exam]`,`change`,e=>u(e.dataset.exam,{plan_excluded:!1,plan_appointment_id:e.value})),a(`[data-level]`,`change`,e=>o(()=>s(e.dataset.level,{level:Number(e.value),minutes_done:0,finished_on:null,reviews_done:0,review_on:null}))),a(`[data-difficulty]`,`change`,e=>o(()=>s(e.dataset.difficulty,{difficulty:Number(e.value)}))),a(`[data-section]`,`change`,e=>{let t=e.checked;o(()=>{let r=n.notes.find(t=>t.id===e.dataset.of);return s(r.id,l(r,Number(e.dataset.section),t))})})}export{Rt as renderPlan};