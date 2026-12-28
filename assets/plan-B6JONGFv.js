import{$t as e,Dn as t,Dt as n,Et as r,Ft as i,Hn as a,Qt as o,Tn as s,Vn as c,X as l,_n as u,dn as d,en as f,fn as p,gn as m,gt as h,hn as g,it as _,ln as ee,nt as te,qn as v,rt as ne,st as re,un as y,ut as b,vt as ie,wn as ae}from"./index-BlWhp9Rk.js";import{t as oe}from"./confirm-DOs5ch40.js";import{n as se}from"./scene-CnOH7x2a.js";import{C as ce,D as le,E as x,O as ue,S as de,T as fe,a as pe,b as me,d as he,g as ge,h as _e,i as S,k as ve,l as C,m as ye,n as be,o as w,p as xe,r as Se,s as Ce,u as we,v as Te,w as Ee,x as De,y as Oe}from"./state-B9WPiWBL.js";import{n as ke}from"./obsidian-DHUaQ9iF.js";import{a as Ae,i as T,t as je}from"./timetable-CGDZ0b2X.js";import{n as Me,r as Ne,t as Pe}from"./outcome-B6sJ3I55.js";import{n as E,t as D}from"./format-BcJEth0r.js";import{a as O,i as k,n as A,r as j,t as M}from"./format-C0O30Lq4.js";import{n as Fe,t as Ie}from"./review-BOVn-TE3.js";var N=e=>Math.max(5,Math.round(e/5)*5),P=(e,t)=>e.notes.find(e=>e.id===t),Le=e=>new Date(e+`T12:00:00`).toLocaleDateString(`it-IT`,{weekday:`long`,day:`numeric`,month:`long`}),Re=e=>de.has(e.type),ze=(e,t)=>`<li><label><input type="checkbox" data-did-topic="${v(t.key)}" data-min="${t.minutes}" data-title="${v(t.title)}" ${e.did.picked.has(t.key)?`checked`:``} /><span>${v(t.title)}${t.review?` <span class="muted">(da ripassare)</span>`:``}</span></label></li>`,Be=(e,t)=>`<input type="time" data-did-time="${e}" value="${t===null?``:M(t)}" />`,Ve=({minutes:e,from:t,to:n},r=``)=>`
  <div class="pl-did-foot pl-did-times">
    <label>Dalle ${Be(`from`,t)}</label>
    <label>alle ${Be(`to`,n)}</label>
    <label>Minuti di studio <input type="number" data-did-minutes min="1" max="720" inputmode="numeric" value="${e||``}" /></label>
  </div>
  <p class="muted pl-did-hint">Se hai fatto delle pause, abbassa i minuti. Se non ricordi l’ora, lasciala vuota.</p>
  <p class="pl-did-clash" role="status" hidden></p>
  <div class="pl-did-foot">
    <button type="button" data-did-save>Salva</button>
    <button type="button" class="ghost" data-did-close>Annulla</button>
    ${r}
  </div>
  <p class="muted pl-did-error" role="alert" hidden></p>`;function He(e,t){let n=new Map;for(let r of t){let t=e.places.get(r.key)||null;n.set(t,[...n.get(t)||[],r])}return[...n].map(([t,n])=>`${t&&t.id!==n[0].key?`<h5>${v(t.title)}</h5>`:``}<ul>${n.map(t=>ze(e,t)).join(``)}</ul>`).join(``)}function Ue(e){let{noteId:t,itemId:n,picked:r,day:i}=e.did,a=P(e,t),o=n?We(e,i,n):null,s=(o?.topics||[]).map(e=>({...e,key:F(a,e),minutes:0})),c=[...s,...x(a).filter(e=>!s.some(t=>t.key===e.key))];return`
    <div class="pl-did" role="group" aria-label="Cosa hai fatto di ${v(a.title)}">
      ${c.length?`<p>Cosa hai fatto di <strong>${v(a.title)}</strong>?</p>
             ${c.length>1?`<label class="pl-did-all"><input type="checkbox" data-did-all ${c.every(e=>r.has(e.key))?`checked`:``} /><span>Tutto</span></label>`:``}
             ${He(e,c)}`:`<p>Hai fatto <strong>${v(a.title)}</strong>.</p>`}
      ${Ve(e.did,o?`<button type="button" class="ghost" data-did-remove>Non l’ho fatto</button>`:``)}
    </div>`}var F=(e,t)=>ue((e.program||[]).find(e=>e.title===t.title)||t);function We(e,t,n){let r=S(e,t);return[...r?.items||[],...r?.extras||[]].find(e=>e.id===n)}var I=(e,t)=>e.did?.key===t;function Ge(e,t,n){if(n>e.today||!Re(t[0])||!P(e,t[0].note_ids[0]))return``;let r=t.filter(e=>!e.done),i=(t,n)=>`<button type="button" class="pl-link pl-did-open" data-did="${v(t)}" aria-expanded="${I(e,t)}">${n}</button>${I(e,t)?Ue(e):``}`,a=t.filter(e=>e.done);return[...a.map(e=>i(`${n}|${e.id}`,a.length+r.length>1?`Modifica quello che hai fatto (${D(k([e]))})`:`Modifica`)),...r.length?[i(`${n}|${r.map(e=>e.id).join(`,`)}`,`Ho finito prima, o solo una parte`)]:[]].join(``)}function Ke(e,t){return u(e.exams,e.today).map(({subjectId:n})=>({name:e.subjects.get(n)?.name||`Materia`,notes:e.notes.filter(e=>e.subject_id===n&&t(e))})).filter(e=>e.notes.length).map(e=>`<optgroup label="${v(e.name)}">${e.notes.map(e=>`<option value="${e.id}">${v(e.title)}</option>`).join(``)}</optgroup>`).join(``)}function qe(e,t){let n=new Map;for(let r of e.notes){if(r.subject_id!==t||r.kind!==`teoria`||!r.program)continue;let e=new Map(x(r).map(e=>[e.id,e]));for(let t of r.program)n.get(t.id)?.open||n.set(t.id,{...t,...e.get(t.id),note:r,open:e.has(t.id),review:d(t)})}let r=new Map;for(let[t,i]of e.places){let e=n.get(t);e&&(r.has(i)||r.set(i,{place:i,open:[],done:[]}),r.get(i)[e.open?`open`:`done`].push(e))}return[...r.values()]}var Je=(e,t)=>qe(e,t).flatMap(e=>e.open),Ye=e=>ce(e)&&!(e.kind===`teoria`&&e.program);function Xe(e,{place:t,open:n,done:r}){let i=[...n,...r].map(e=>v(e.title)).join(` · `);return`
    <details class="pl-did-lesson" data-did-lesson="${t.id}" ${e.did.lessons.has(t.id)?`open`:``}>
      <summary><strong>${v(t.title)}</strong><span class="muted">${n.length?`${n.length} da fare`:`tutto fatto`}</span><span class="muted pl-did-hint">${i}</span></summary>
      ${n.length?`<ul>${n.map(t=>ze(e,t)).join(``)}</ul>`:``}
      ${r.length?`<p class="muted">Già fatti: ${r.map(e=>v(e.title)).join(` · `)}</p>`:``}
    </details>`}var Ze=(e,t)=>t===e.today&&!e.schedule.isHoliday(t),Qe=e=>`
  <div class="pl-rate pl-did-mode" role="group" aria-label="Cosa vuoi aggiungere">
    <button type="button" data-did-mode="done" aria-pressed="${!e}">L’ho già fatto</button>
    <button type="button" data-did-mode="todo" aria-pressed="${e}">Lo faccio oggi</button>
  </div>`;function $e(e){let{subjectId:t}=e.did,n=new Set((e.planDay?.items||[]).filter(e=>!e.done).flatMap(e=>e.note_ids)),r=Ke(e,e=>e.subject_id===t&&e.kind!==`simulazione`&&!n.has(e.id)&&p(e)>0);return`
    <div class="pl-did" role="group" aria-label="Aggiungi al piano di oggi">
      ${Qe(!0)}
      ${r?`<div class="pl-add"><label>Cosa vuoi fare <select data-add-note><option value="">Scegli…</option>${r}</select></label></div>`:`<p>Quello che resta di questa materia è già nel piano di oggi.</p>`}
      <div class="pl-did-foot">
        ${r?`<button type="button" data-add>Aggiungi a oggi</button>`:``}
        <button type="button" class="ghost" data-did-close>Annulla</button>
      </div>
    </div>`}function et(e){let{day:t,subjectId:n,todo:r}=e.did;if(r)return $e(e);let i=qe(e,n),a=Ke(e,e=>e.subject_id===n&&Ye(e));return`
    <div class="pl-did" role="group" aria-label="Cosa hai fatto di ${v(e.subjects.get(n)?.name||`questa materia`)}">
      ${Ze(e,t)?Qe(!1):``}
      ${a?`<div class="pl-add" data-did-others><label>${i.length?`Esercizi o domande`:`Cosa hai fatto?`} <select data-did-note="${t}"><option value="">Scegli…</option>${a}</select></label></div>`:``}
      ${i.length?`<p>Apri la lezione e spunta gli argomenti che hai fatto.</p>
             <input type="search" data-did-find placeholder="Cerca un argomento" aria-label="Cerca un argomento" />
             <div class="pl-did-lessons">${i.map(t=>Xe(e,t)).join(``)}</div>
             <p class="muted" data-did-none hidden>Nessun argomento con questo nome.</p>
             <p data-did-chosen role="status" hidden></p>
             ${Ve(e.did)}`:`<div><button type="button" class="ghost" data-did-close>Annulla</button></div>`}
    </div>`}function L(e,t){let n=u(e.exams,e.today).map(e=>e.subjectId).filter(t=>e.notes.some(e=>e.subject_id===t&&ce(e)));if(!n.length)return``;let r=I(e,`${t}|+`),i=r?e.did.subjectId||P(e,e.did.noteId).subject_id:``;return`
    <div class="pl-add">
      <label>${Ze(e,t)?`Aggiungi`:`Ho fatto anche`} <select data-did-subject="${t}"><option value="">Scegli la materia…</option>${n.map(t=>`<option value="${v(t)}" ${t===i?`selected`:``}>${v(e.subjects.get(t)?.name||`Materia`)}</option>`).join(``)}</select></label>
    </div>
    ${r?e.did.subjectId?et(e):Ue(e):``}`}function tt(e){return e.dropped.length?`
    <section class="card pl-dropped" role="status">
      <p>Non le avevi spuntate e il piano le ha rimesse da fare. Le hai fatte?</p>
      <ul>${e.dropped.map(t=>`<li><span>${v(j(e.notes,t))} <span class="muted">· ${O(t)} · ${D(k([t]))}</span></span><button type="button" class="ghost" data-dropped="${t.id}">L’ho fatta</button></li>`).join(``)}</ul>
      <button type="button" class="pl-link" data-dropped-close>No, va bene così</button>
    </section>`:``}function nt(e){let t=Array.from({length:7},(t,n)=>c(e.today,-n-1));return`
    <details class="card pl-week pl-past" data-past ${e.pastOpen?`open`:``}>
      <summary><h2>Giorni passati</h2><span class="muted">Correggi quello che hai fatto</span></summary>
      ${t.map(t=>{let n=S(e,t),r=[...n?.items||[],...n?.extras||[]].filter(e=>e.done),i=Te(e,t);return`
            <div class="pl-date">
              <div class="pl-date-head"><h3>${Le(t)}</h3>${r.length?`<span class="muted">${D(k(r))}</span>`:``}</div>
              <div>
                ${i>=k(r)+5?`<p class="muted">Con il timer hai studiato ${D(i)} in tutto.</p>`:``}
                ${r.length?`<ul class="pl-brief">${r.map(r=>`
                            <li class="pl-act" style="--subj:${v(e.subjects.get(r.subject_id)?.color||`#888`)}">
                              <h4>${v(j(e.notes,r))}</h4>
                              <p class="pl-meta">${O(r)} · ${D(k([r]))}${r.end>r.start&&rt(n,r)?` · ${M(r.start)}–${M(r.end)}`:``}</p>
                              ${r.manual&&r.topics.length?`<div class="pl-topics">${r.topics.map(e=>v(e.title)).join(` · `)}</div>`:``}
                              ${Ge(e,[r],t)}
                            </li>`).join(``)}</ul>`:`<p class="muted">Niente di segnato</p>`}
                ${L(e,t)}
              </div>
            </div>`}).join(``)}
    </details>`}var rt=(e,t)=>e.items.includes(t);function it(e,t,n,r){let i=k(e),a={minutes:i,from:null,to:null};if(!rt(n,e[0])||i>e.at(-1).end-e[0].start)return a;let o=e[0].start;if(t<r)return{minutes:i,from:o,to:e.at(-1).end};let s=w();if(o>=s)return a;let c=Math.min(e.at(-1).end,s);return{minutes:Math.min(i,c-o),from:o,to:c}}function at(e,t,{save:n,redraw:r}){let i=(t,n,r)=>e.querySelectorAll(t).forEach(e=>e.addEventListener(n,()=>r(e))),a=n=>{t.did=n,r();let i=e.querySelector(`.pl-did`);i?.scrollIntoView({block:`nearest`}),i?.querySelector(n.subjectId?`[aria-pressed=true], select, summary`:`input`)?.focus({preventScroll:!0})};i(`[data-past]`,`toggle`,e=>t.pastOpen=e.open),i(`[data-did]`,`click`,({dataset:{did:e}})=>{if(I(t,e))return a(null);let[n,r]=e.split(`|`),i=S(t,n),o=[...i.items,...i.extras||[]].filter(e=>r.split(`,`).includes(e.id)),s=P(t,o[0].note_ids[0]),c=o.flatMap(e=>e.topics||[]),l=new Set(c.length?c.map(e=>F(s,e)):x(s).map(e=>e.key));a({key:e,day:n,noteId:s.id,itemId:o[0].done?o[0].id:null,picked:l,typed:!!o[0].done,...it(o,n,i,t.today)})}),i(`[data-did-subject]`,`change`,({value:e,dataset:{didSubject:t}})=>{a(e?{key:`${t}|+`,day:t,subjectId:e,picked:new Set,lessons:new Set,minutes:0,from:null,to:null}:null)}),i(`[data-did-mode]`,`click`,e=>a({...t.did,picked:new Set,minutes:0,from:null,to:null,typed:!1,todo:e.dataset.didMode===`todo`})),i(`[data-did-lesson]`,`toggle`,n=>{t.did?.lessons&&!e.querySelector(`[data-did-find]`).value&&t.did.lessons[n.open?`add`:`delete`](n.dataset.didLesson)}),i(`[data-did-note]`,`change`,e=>{let n=P(t,e.value);if(!n)return;let r=e.dataset.didNote;a({key:`${r}|+`,day:r,noteId:n.id,itemId:null,picked:new Set,minutes:N(p(n)),from:null,to:null})}),i(`[data-did-close]`,`click`,()=>a(null)),i(`[data-dropped-close]`,`click`,()=>{t.dropped=[],r()}),i(`[data-dropped]`,`click`,e=>{let r=t.dropped.find(t=>t.id===e.dataset.dropped),i=P(t,r.note_ids[0]),a=r.topics?.length?r.topics.map(e=>F(i,e)):x(i).map(e=>e.key);n(async()=>{t.dropped=t.dropped.filter(e=>e!==r),await xe(t,t.today,{note:i,keys:a,minutes:k([r]),start:r.start,end:r.end})})});let o=e.querySelector(`.pl-did`);if(!o)return;let{did:s}=t,c=[...o.querySelectorAll(`[data-did-topic]`)],l=o.querySelector(`[data-did-all]`),u=o.querySelector(`[data-did-minutes]`);if(!u)return;let d=o.querySelector(`.pl-did-error`),f=o.querySelector(`.pl-did-clash`),m=[...o.querySelectorAll(`[data-did-time]`)],h=s.day===t.today?w():1440,g=()=>{let e=S(t,s.day),n=s.from===null&&s.to===null?{}:fe({...s,latest:h}),r=n.end?Ee(e?.items||[],n.start,n.end).filter(e=>e.id!==s.itemId):[];f.textContent=r.length?`In quell’orario risulta già fatto: ${r.map(e=>`${j(t.notes,e)} (${M(e.start)}–${M(e.end)})`).join(`, `)}.`:``,f.hidden=!r.length};u.addEventListener(`input`,()=>{s.typed=!0,s.minutes=Math.round(Number(u.value))||0,g()}),m.forEach(e=>e.addEventListener(`input`,()=>{let[t,n]=e.value.split(`:`).map(Number);s[e.dataset.didTime]=e.value?t*60+n:null,s.from!==null&&s.to>s.from&&(s.minutes=s.to-s.from,s.typed=!0,u.value=s.minutes),g()})),g();let _=()=>{s.picked=new Set(c.filter(e=>e.checked).map(e=>e.dataset.didTopic)),l&&(l.checked=c.every(e=>e.checked));let e=c.filter(e=>e.checked).reduce((e,t)=>e+Number(t.dataset.min),0);s.typed||(s.minutes=s.subjectId&&!e?0:N(e),u.value=s.minutes||``,g()),s.subjectId&&ot(o,c)};c.forEach(e=>e.addEventListener(`change`,_)),s.subjectId&&(o.querySelector(`[data-did-find]`)?.addEventListener(`input`,e=>st(o,e.target.value,s.lessons)),c.length&&ot(o,c)),l?.addEventListener(`change`,()=>{c.forEach(e=>e.checked=l.checked),_()}),o.querySelector(`[data-did-save]`).addEventListener(`click`,()=>{let{problem:e=``,...r}=c.length&&!s.picked.size?{problem:`Scegli almeno un argomento.`}:fe({...s,latest:h});if(d.textContent=e,d.hidden=!e,!e){if(t.did=null,s.subjectId){let e=Je(t,s.subjectId).filter(e=>s.picked.has(e.key));return n(()=>ye(t,s.day,le(e,r.minutes,r.end?r:null)))}n(()=>xe(t,s.day,{replace:s.itemId,note:P(t,s.noteId),keys:[...s.picked],...r}))}}),o.querySelector(`[data-did-remove]`)?.addEventListener(`click`,()=>{t.did=null,n(async()=>{await he(t,s.day,s.itemId),await C(t)})})}function ot(e,t){let n=t.filter(e=>e.checked).map(e=>e.dataset.title),r=e.querySelector(`[data-did-chosen]`);r.textContent=n.length?`Scelti: ${n.join(` · `)}`:``,r.hidden=!n.length;let i=e.querySelector(`[data-did-others]`);i&&(i.hidden=n.length>0)}var R=e=>e.normalize(`NFD`).replace(/[\u0300-\u036f]/g,``).toLowerCase();function st(e,t,n){let r=R(t).split(/\s+/).filter(Boolean),i=0;for(let t of e.querySelectorAll(`[data-did-lesson]`)){let e=r.length>0&&r.every(e=>R(t.querySelector(`strong`).textContent).split(/\s+/).includes(e)),a=0;for(let n of t.querySelectorAll(`li`))n.hidden=!e&&!r.every(e=>R(n.textContent).includes(e)),n.hidden||(a+=1);t.hidden=r.length>0&&!e&&!a,t.open=r.length?!t.hidden:n.has(t.dataset.didLesson),t.hidden||(i+=1)}e.querySelector(`[data-did-none]`).hidden=i>0}var ct=new Set([`finale`,`correzione`]),lt=new Set([`ripasso`,`rifai`]),z=e=>new Date(e+`T12:00:00`).toLocaleDateString(`it-IT`,{weekday:`long`,day:`numeric`,month:`long`});function ut(e,t,n){let r=u(e.exams,e.today),i=r.find(e=>e.subjectId===t.subject_id);if(!i)return[];let a=new Set(r.flatMap(e=>[e.date,c(e.date,-1)])),o=t.type===`simulazione`,s=o||lt.has(t.type)?c(e.today,1):e.today,l=[];for(let t=s;t<c(i.date,-1);t=c(t,1))t!==n&&!a.has(t)&&e.schedule.studyMinutesOn(t)&&(!o||ee(e.schedule.blocksOn(t)))&&l.push(t);return l}var dt=(e,t)=>`${e}|${t.type}|${t.start}|${t.note_ids[0]}`;function ft(e,t,n){let r=t.find(e=>!e.done);if(!r||r.fresh||ct.has(r.type))return``;let i=n===e.today;if(i&&!r.id)return``;let a=dt(n,r);if(r.type===`mescolate`)return i?`<button type="button" class="pl-link pl-move-open" data-not-today="${v(a)}">Non oggi</button>`:``;let o=e.moving===a,s=`<button type="button" class="pl-link pl-move-open" data-move="${v(a)}" aria-expanded="${o}">Sposta</button>`;if(!o)return s;let c=ut(e,r,n);return`
    ${s}
    <div class="pl-move">
      ${i&&r.type!==`simulazione`?`<button type="button" class="ghost" data-not-today="${v(a)}">Non oggi</button>`:``}
      ${c.length?`<label>${i?`oppure`:`Fallo`} <select data-move-day aria-label="Giorno">${c.map(t=>`<option value="${t}">${t===e.today?`oggi`:z(t)}</option>`).join(``)}</select></label>
             <button type="button" class="ghost" data-move-to="${v(a)}">Sposta qui</button>`:`<span class="muted">Non ci sono altri giorni liberi prima dell’esame.</span>`}
    </div>`}function pt(e,{item:t,title:n,day:r}){let i=`«${v(n)}»`,a=e=>!e.done&&e.type===t.type&&e.note_ids.some(e=>t.note_ids.includes(e));if(t.type===`mescolate`)return`Per oggi niente carte mescolate.`;if(r===e.today){let t=e.planDay?.items.find(a);return t?`${i}: oggi alle ${M(t.start)}.`:`${i}: aggiunto a oggi fra le cose in più, perché le ore di studio sono finite.`}let o=e.rest.days.find(e=>(!r||e.day>=r)&&e.items.some(a));return o?!r||o.day===r?`${i}: ${r?`spostato a`:`non è più oggi, torna`} ${z(o.day)}.`:`${i}: ${z(r)} non c’è più posto, quindi si fa ${z(o.day)}.`:`${i}: non è più nel piano, perché non c’è posto prima dell’esame.`}function mt(e){return e.moved?`
    <p class="card pl-moved" role="status"><span>${pt(e,e.moved)} Il resto del piano si è riordinato.</span>
      ${e.moved.before?`<button type="button" class="ghost" data-undo-move>Annulla</button>`:``}</p>`:``}function ht(e,t,{save:n,redraw:r}){let i=(t,n)=>e.querySelectorAll(t).forEach(e=>e.addEventListener(`click`,()=>n(e))),a=e=>{let n=e.split(`|`)[0];return(n===t.today?t.planDay.items:t.rest.days.find(e=>e.day===n).items).find(t=>dt(n,t)===e)},o=(e,r)=>{let i=a(e),o=j(t.notes,i);t.moving=null,t.moved=null,n(async()=>{let e=t.notes.find(e=>e.id===i.note_ids[0]),n=r===t.today?await be(t,e):await pe(t,i,r);t.moved={item:i,title:o,day:r,before:n}})};i(`[data-move]`,n=>{t.moving=t.moving===n.dataset.move?null:n.dataset.move,r(),e.querySelector(`[data-move="${CSS.escape(n.dataset.move)}"]`)?.focus()}),i(`[data-not-today]`,e=>o(e.dataset.notToday,null)),i(`[data-move-to]`,t=>o(t.dataset.moveTo,e.querySelector(`[data-move-day]`).value)),i(`[data-add]`,()=>{let r=t.notes.find(t=>t.id===e.querySelector(`[data-add-note]`).value);r&&(t.did=null,t.moved=null,n(async()=>{let e=await be(t,r);t.moved={item:{type:r.kind,note_ids:[r.id]},title:r.title,day:t.today,before:e}}))}),i(`[data-undo-move]`,()=>{let{before:e}=t.moved;t.moved=null,n(()=>me(t,e))})}var gt=6,_t=e=>e.replace(/ (?=\d)/g,`\xA0`),vt=(e,t=e.title)=>`<a class="pl-prog" href="#programma/${e.subject_id}/${e.id}" title="Apri nel Programma: ${v(e.title)}">${v(_t(t))}</a>`;function B(e,t){let n=new Map;for(let r of t){let t=e.places.get(r.id)||null;n.set(t,[...n.get(t)||[],r])}let r=e=>e.map(e=>e.html).join(` · `);return[...n].map(([e,t])=>e?`<div class="pl-lesson">${vt(e,t.length===1&&t[0].id===e.id?`Nel Programma`:e.title)}: ${r(t)}</div>`:n.size>1?`<div class="pl-lesson">${r(t)}</div>`:r(t)).join(``)}function yt(e,t){let n=De(t,e).map(e=>vt(e));if(!n.length)return``;let r=n.length>7?n.splice(gt):[],i=r.length?`<details class="pl-more"><summary>e altre ${r.length} parti</summary>${r.join(` · `)}</details>`:``;return`<div class="pl-lesson"><span class="muted">Nel Programma:</span> ${n.join(` · `)}${i}</div>`}var bt=e=>e.toLocaleString(`it-IT`,{maximumFractionDigits:2}),xt=({score:e,max:t})=>`${bt(e)}/${bt(t)}`,St=(e,t)=>e.notes.filter(e=>e.subject_id===t&&e.result).sort((e,t)=>e.result.day.localeCompare(t.result.day)||e.position-t.position);function Ct(e,t){let n=St(e,t);return n.length?`<p class="pl-meta">Simulazioni: ${n.map(e=>xt(e.result)).join(`, `)}</p>`:``}function wt(e){let t=g(e.notes).filter(t=>!e.askLater.has(t.id)),n=e.notes.find(t=>t.id===e.editResult);return(n?[n]:t).map(t=>Tt(e,t)).join(``)}function Tt(e,t){let{name:n,color:r}=e.subjects.get(t.subject_id)||{name:`Materia`,color:`#888`},i=t.result?.max??St(e,t.subject_id).at(-1)?.result.max??``,a=e.notes.filter(e=>e.subject_id===t.subject_id&&e.kind===`teoria`);return`
    <form class="card pl-result" data-result="${t.id}" style="--subj:${v(r||`#888`)}">
      <h2>Com’è andata ${v(t.title)}?</h2>
      <p class="muted">${v(n)}</p>
      <div class="pl-score">
        <label>Punti <input name="score" type="number" min="0" step="any" inputmode="decimal" required value="${t.result?.score??``}" /></label>
        <label>su <input name="max" type="number" min="1" step="any" inputmode="decimal" required value="${i}" /></label>
      </div>
      ${a.length?`<fieldset>
               <legend>Su quali argomenti hai perso punti?</legend>
               <p class="muted">Tornano nel piano con più tempo, esercizi compresi. Se è andato tutto bene, non spuntare niente.</p>
               <ul>${a.map(e=>`<li><label><input type="checkbox" name="weak" value="${e.id}" ${t.result?.weak.includes(e.id)?`checked`:``} /><span>${v(e.title)}</span></label></li>`).join(``)}</ul>
             </fieldset>`:``}
      <div class="pl-result-actions">
        <button type="submit">Salva</button>
        <button type="button" class="ghost" data-result-later>${t.result?`Annulla`:`Più tardi`}</button>
      </div>
    </form>`}function Et(e,t,{save:n,redraw:r}){e.querySelectorAll(`[data-result]`).forEach(e=>{let i=t.notes.find(t=>t.id===e.dataset.result);e.max.addEventListener(`input`,()=>e.score.setCustomValidity(``)),e.score.addEventListener(`input`,()=>e.score.setCustomValidity(``)),e.addEventListener(`submit`,r=>{r.preventDefault();let a=new FormData(e),o={score:Number(a.get(`score`)),max:Number(a.get(`max`)),weak:a.getAll(`weak`)};if(o.score>o.max)return e.score.setCustomValidity(`I punti superano il massimo.`),e.score.reportValidity();n(async()=>{await ge(t,i,o),t.editResult=null})}),e.querySelector(`[data-result-later]`).addEventListener(`click`,()=>{t.askLater.add(i.id),t.editResult=null,r()})}),e.querySelectorAll(`[data-edit-result]`).forEach(n=>n.addEventListener(`click`,()=>{t.editResult=n.dataset.editResult,r(),e.querySelector(`[data-result]`)?.scrollIntoView({block:`center`})}))}var Dt=[[`today`,`Oggi`],[`calendar`,`Calendario`],[`notes`,`Argomenti`]],Ot=6,V=(e,t)=>new Date(e+`T12:00:00`).toLocaleDateString(`it-IT`,t),H=e=>V(e,{weekday:`long`,day:`numeric`,month:`long`}),U=e=>V(e,{day:`numeric`,month:`short`});async function kt(e){e.innerHTML=`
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
  `;let t=e.querySelector(`#pl-status`),i=e.querySelector(`#pl-body`);try{let e=a(),[o,s,u,d,f,p,m,g,ee]=await Promise.all([h(),b(),ne(),_(),n(),r(),l(e),te(),re()]),v=await ie([...new Set(o.map(e=>e.subject_id))]);if(!i.isConnected)return;let y=await Ce({today:e,notes:o,exams:s,subjects:new Map(u.map(e=>[e.id,e])),schedule:je({blocks:d,plan:f,days:p,events:ee}),planDay:m,items:g,programNotes:v});if(!i.isConnected)return;Ft(t,i,Object.assign(y,{tab:`today`,askLater:new Set,editResult:null,openSubjects:new Set,openNotes:new Set,openWeeks:new Set([T(e),T(c(e,7))]),moving:null,moved:null,did:null,pastOpen:!1,error:``,queue:Promise.resolve()}))}catch(e){t.textContent=`Errore: `+(e.message||String(e))}}function At({share:e,missing:t},n){let r=n.filter(n=>!n.missing&&(t||n.share>e)),i=r.filter((e,t)=>e.share>(r[t-1]?.share??-1));if(!i.length)return``;let a=e=>e.share===100?`tutto`:e.share?`${W(e.share)} degli esercizi`:`solo la teoria`;return` Studiando di più ogni giorno: con ${i.map(e=>`${D(e.minutes)} entra ${a(e)}`).join(`, con `)}.`}function jt({hours:e}){return!e||e.share===1?``:` Negli ultimi giorni hai studiato in media ${D(e.real)} su ${D(e.planned)}: da domani il piano conta su circa ${W(Math.round(e.share*100))} delle ore, il resto è negli extra.`}var W=e=>`${[8,11].includes(e)||e>=80&&e<90?`l’`:`il `}${e}%`;function Mt(e){let t=u(e.exams,e.today);if(!e.notes.length)return`Non ci sono ancora note da studiare nel piano.`;if(!t.length)return`Nessun esame nel piano: scegli qui sotto quali programmare.`;let{share:n,missing:r,cut:i,unplaced:a}=e.rest,o=Ae(T(e.today),c(t.at(-1).date,-1)).find(t=>t>e.today&&!e.schedule.weekIdOn(t)),s=o?` Attenzione: l’Orario è vuoto nella settimana ${E(o)}.`:a.length?` ${a.length===1?`Una simulazione non trova`:`${a.length} simulazioni non trovano`} un blocco di 3 ore libero.`:``,l=`${o?``:At(e.rest,e.moreTime)}${jt(e)}`;return r?`Le ore non bastano per tutto: il piano fa stare il possibile, prima la teoria.${l}${s}`:n<100?`Entra tutta la teoria e ${W(n)} degli esercizi: ne restano fuori ${D(i)}.${l}${s}`:`Entra tutto, esercizi compresi.${jt(e)}${s}`}function Nt(e,t){let n=t.subject_id,{shares:r,missingTheory:i,unplaced:a}=e.rest;if(!e.notes.some(e=>e.subject_id===n))return`Nessun argomento caricato: per ora non c’è niente da programmare`;if(!r.has(n))return`Nel piano`;let o=i.get(n)||0,s=r.get(n),c=a.filter(e=>e.subject_id===n).length,l=o?`Restano fuori ${D(o)} di teoria e gli esercizi`:s===100?`Entra tutto`:s?`Tutta la teoria e ${W(s)} degli esercizi`:`Solo la teoria, senza esercizi`;return c?`${l}; ${c===1?`1 simulazione fuori`:`${c} simulazioni fuori`}`:l}function Pt(e){let t=e.exams.filter(e=>e.subject_id&&e.status!==`passed`);return t.length?`
    <section class="card pl-choose">
      <h2>Esami da programmare</h2>
      <ul>
        ${t.map(t=>{let n=y(t,e.today),r=m(t,e.today),i=r||n.find(e=>e.id===t.plan_appointment_id)||n[0],a=v(G(e,t.subject_id).name);return`
              <li class="${r?``:`is-off`}" style="${K(e,t.subject_id)}">
                <label class="pl-pick"><input type="checkbox" data-include="${t.id}" ${r?`checked`:``} ${n.length?``:`disabled`} /><strong>${a}</strong></label>
                ${n.length?`<select data-exam="${t.id}" aria-label="Appello di ${a}">${$(n.map(e=>[e.id,`${e.label||`Appello`}, ${U(e.exam_date)}`]),i.id)}</select>`:`<a href="#esami">Aggiungi un appello</a>`}
                ${r?`<label class="pl-redo"><input type="checkbox" data-redo="${t.id}" ${t.plan_redo===!1?``:`checked`} />Rifai gli esercizi</label>`:``}
                <span class="muted">${r?Nt(e,t):n.length?`Fuori dal piano`:`Nessun appello in programma`}</span>
              </li>`}).join(``)}
      </ul>
    </section>`:``}function Ft(e,t,n){e.textContent=Mt(n),se(`piano`,n),t.innerHTML=`
    ${n.error?`<p class="muted tt-err" role="alert">${v(n.error)}</p>`:``}
    ${Ne(n.exams,n.today).filter(({exam:e,appt:t})=>!e.plan_excluded&&!n.askLater.has(t.id)).map(e=>Me(e,{later:!0})).join(``)}
    ${wt(n)}
    ${mt(n)}
    ${tt(n)}
    ${Pt(n)}
    <div class="tt-tabs" role="group" aria-label="Vista del piano">
      ${Dt.map(([e,t])=>`<button type="button" class="ghost tt-tab${n.tab===e?` active`:``}" data-tab="${e}" aria-pressed="${n.tab===e}">${t}</button>`).join(``)}
    </div>
    ${n.tab===`today`?Ut(n):n.tab===`calendar`?Gt(n):Xt(n)}
  `,Zt(e,t,n)}var G=(e,t)=>e.subjects.get(t)||{name:`Materia`,color:`#888`},K=(e,t)=>`--subj:${v(G(e,t).color||`#888`)}`;function q(e,t=e.title,n=``){return`<a href="${v(ke(e.vault_path,n))}" title="Apri in Obsidian">${v(t)}</a>`}var J=(e,t)=>t.note_ids.map(t=>e.notes.find(e=>e.id===t)).filter(Boolean);function Y(e,n){let[r]=n;if(r.type===`correzione`)return`Rivedi gli errori e scrivi il voto`;let i=J(e,r);if(r.type===`finale`){let e=`Formule, errori tipici e correzioni delle simulazioni`;return i.length?`${e}: ${i.map(e=>q(e)).join(` · `)}`:e}if([`ripasso`,`mescolate`,`rifai`].includes(r.type))return Fe(e,r)+yt(e,i);if(!i.length)return``;let a=new Map;for(let e of n.flatMap(e=>e.topics||[]))a.has(e.title)||a.set(e.title,e);let o=[...a.values()].every(e=>e.review),s=[...a.values()].map(e=>{let{title:n,again:r}=e,a=t(i[0]).find(e=>e.title===n),s=q(i[0],n,a?.anchor??n);return{id:a?.id,html:s+(r?` (continua)`:``)+(e.review&&!o?` (ripasso)`:``)}}),c=o&&s.length?`Ripasso veloce: `:``,l=r.type===`teoria`&&s.length?``:yt(e,i);if(s.length<=7)return c+B(e,s)+l;let u=s.slice(Ot);return`${c}${B(e,s.slice(0,Ot))}<details class="pl-more"><summary>e altri ${u.length} argomenti</summary>${B(e,u)}</details>${l}`}function X(e,t){if(A(t))return O(t);let[n]=J(e,t);return n?q(n):`Nota eliminata`}function It(e){let t=[];for(let n of e){let e=t.at(-1)?.[0];e&&e.type===n.type&&e.subject_id===n.subject_id&&e.note_ids.join()===n.note_ids.join()?t.at(-1).push(n):t.push([n])}return t}function Lt(t,n,r){let[i]=n,a=J(t,i).some(e=>e.plan_pin&&e.plan_from<=r&&e.kind===i.type),o=A(i)?``:`${e[i.type]} · `;return`<span class="pl-subject">${v(G(t,i.subject_id).name)}</span> · ${o}${D(k(n))}${a?` · scelto da te`:``}`}function Rt(e,t,n,r){return`
    <li class="pl-act${t.every(e=>e.done)?` is-done`:``}" style="${K(e,t[0].subject_id)}">
      <h3>${X(e,t[0])}</h3>
      <p class="pl-meta">${Lt(e,t,n)}</p>
      ${ft(e,t,n)}
      <ul class="pl-rows">${t.map(t=>{let n=`${M(t.start)}–${M(t.end)}`;return`
            <li class="pl-row${t.done?` is-done`:``}">
              ${r?`<label class="pl-time"><input type="checkbox" data-done="${t.id}" ${t.done?`checked`:``} aria-label="Fatto dalle ${M(t.start)} alle ${M(t.end)}" />${n}</label>`:`<span class="pl-time">${n}</span>`}
              <div class="pl-topics">${Y(e,[t])}</div>
            </li>`}).join(``)}</ul>
      ${r?Ge(e,t,n):``}
    </li>`}function zt(e,t,n,{title:r,checkable:i=!1,note:a=``,foot:o=``,extra:s=``}){let c=k(t.filter(e=>e.done)),l=i?Te(e,n):0,u=D(k(t));return`
    <section class="card pl-day">
      <div class="pl-day-head">
        <h2>${r}</h2>
        ${t.length?`<span class="muted">${i?`${D(c)} fatte su ${u}`:u}</span>`:``}
      </div>
      ${i&&Math.abs(l-c)>=5?`<p class="muted">In tutto oggi hai studiato ${D(l)}, fra Piano e timer.</p>`:``}
      ${a}
      ${t.length?`<ul class="pl-acts">${It(t).map(t=>Rt(e,t,n,i)).join(``)}</ul>`:``}
      ${o}
      ${s}
    </section>`}function Z(t,n,r=!1){return n?.length?`
    <div class="pl-extra">
      <div class="pl-extra-head"><h3>In più, per arrivare al 100%</h3><span>${D(k(n))}</span></div>
      ${r?`<p class="muted">Solo se ti avanza tempo: quello che non fai si divide nei giorni dopo.</p>`:``}
      <ul>${n.map(n=>{let i=`<strong>${X(t,n)}</strong> <span class="pl-meta">${v(G(t,n.subject_id).name)} · ${e[n.type]} · ${D(k([n]))}</span>`,a=Y(t,[n]);return`
            <li class="${n.done?`is-done`:``}">
              ${r?`<input type="checkbox" data-done="${n.id}" ${n.done?`checked`:``} aria-label="Fatto in più" />`:``}
              <div>${i}${a?`<div class="pl-topics">${a}</div>`:``}</div>
            </li>`}).join(``)}</ul>
    </div>`:``}function Bt(e){let t=[...e.extras.keys()].filter(t=>t>e.today).sort()[0];return t?`<p class="muted pl-extra-none">Gli extra per arrivare al 100% cominciano ${H(t)}.</p>`:``}function Vt(e,t){let n=Math.round((new Date(t+`T12:00:00`)-new Date(e.today+`T12:00:00`))/864e5);return n===1?`domani`:`tra ${n} giorni`}function Q(e){let t=u(e.exams,e.today);return t.length?`
    <section class="card pl-exams">
      <h2>Esami</h2>
      ${t.map(t=>{let n=e.notes.filter(e=>e.subject_id===t.subjectId),r=n.reduce((e,t)=>e+p(t),0),i=n.reduce((e,t)=>e+t.minutes_done,0),a=i+r?Math.round(i/(i+r)*100):100;return`
            <div class="pl-goal" style="${K(e,t.subjectId)}">
              <div class="pl-goal-head"><strong>${v(G(e,t.subjectId).name)}</strong><span>${Vt(e,t.date)}</span></div>
              <div class="pl-bar" role="img" aria-label="Studiato il ${a}%"><i style="width:${a}%"></i></div>
              <p class="pl-meta">${U(t.date)} · ${i?`${D(i)} fatte, `:``}${D(r)} da fare</p>
              ${Ct(e,t.subjectId)}
            </div>`}).join(``)}
    </section>`:``}var Ht=`<p>Oggi è vacanza: lo studio passa agli altri giorni. Per studiare lo stesso, togli la vacanza dal calendario della <a href="#home">Home</a>.</p>`;function Ut(e){let t=e.planDay?.items||[],n=e.rest.days.find(e=>e.items.length),r=e.exams.find(t=>(t.exam_appointments||[]).some(n=>n.exam_date===e.today&&n.outcome===`scheduled`&&!t.plan_excluded)),i=e.schedule.isHoliday(e.today),a=r?`<p><strong>Oggi hai l’esame di ${v(r.title)}.</strong></p>`:``,o=n?Z(e,e.extras.get(n.day)):``,s=n?zt(e,n.items,n.day,{title:H(n.day),extra:o}):``,c=e.planDay?.extras||[],l=t.some(e=>!e.done&&e.end<=w()),u=`<button type="button" class="ghost" data-recompute>${t.length?`Ricalcola da adesso`:`Controlla di nuovo`}</button>`;return t.length?`
    <div class="pl-cols">
      <div>
        ${zt(e,t,e.today,{title:H(e.today),checkable:!0,note:a+(i?Ht:``),foot:i?L(e,e.today):`${L(e,e.today)}<div class="pl-foot"><span class="muted">${l?`Per spostare più avanti le voci già passate, ricalcola.`:`Quello che non spunti torna nei prossimi giorni.`}</span>${u}</div>`,extra:Z(e,c,!0)||Bt(e)})}
        ${n?`<section class="card pl-next"><div class="pl-day-head"><h2>${H(n.day)}</h2><span class="muted">${D(k(n.items))}</span></div>${Wt(e,n.items,n.day)}${o}</section>`:``}
      </div>
      <aside>
        ${Q(e)}
      </aside>
    </div>`:`
      <div class="pl-cols">
        <div>
          <section class="card pl-rest">
            ${a}
            ${i?Ht:`<p>Per il resto di oggi non c’è niente nel piano. Le ore di studio vengono dall’<a href="#orario">Orario</a>.</p>${u}`}
            ${L(e,e.today)}
          </section>
          ${c.length?`<section class="card">${Z(e,c,!0)}</section>`:``}
          ${s}
        </div>
        <aside>${Q(e)}</aside>
      </div>`}function Wt(e,t,n){return`<ul class="pl-brief">${It(t).map(t=>`
        <li class="pl-act" style="${K(e,t[0].subject_id)}">
          <h4>${X(e,t[0])}</h4>
          <p class="pl-meta">${M(t[0].start)}–${M(t.at(-1).end)} · ${Lt(e,t,n)}</p>
          ${ft(e,t,n)}
          <div class="pl-topics">${Y(e,t)}</div>
        </li>`).join(``)}</ul>`}function Gt(e){let{days:t}=e.rest;if(!t.length)return nt(e)+`<p class="muted">Non ci sono giorni da programmare.</p>`;let n=new Map;for(let t of u(e.exams,e.today))n.set(t.date,[...n.get(t.date)||[],G(e,t.subjectId).name]);let r=new Map(t.map(e=>[e.day,e.items])),i=[...n.keys()].at(-1);i&&!r.has(i)&&r.set(i,[]);let a=new Map;for(let[e,t]of r){let r=T(e);a.set(r,[...a.get(r)||[],{day:e,items:t,exam:n.get(e)}])}return nt(e)+[...a].map(([t,n])=>{let r=n.flatMap(e=>e.exam||[]);return`
        <details class="card pl-week" data-week="${t}" ${e.openWeeks.has(t)?`open`:``}>
          <summary><h2>${E(t)}</h2><span class="muted">${D(n.reduce((e,t)=>e+k(t.items),0))}${r.length?` · Esame: ${v(r.join(`, `))}`:``}</span></summary>
          ${n.map(({day:t,items:n,exam:r})=>`
                <div class="pl-date${r?` is-exam`:``}">
                  <div class="pl-date-head"><h3>${V(t,{weekday:`long`})} ${Number(t.slice(8))}</h3>${n.length?`<span class="muted">${D(k(n))}</span>`:``}</div>
                  ${r?`<p><strong>Esame: ${v(r.join(`, `))}</strong></p>`:n.length?Wt(e,n,t)+Z(e,e.extras.get(t)):`<p class="muted">${e.schedule.isHoliday(t)?`Vacanza`:`Libero`}</p>`}
                </div>`).join(``)}
        </details>`}).join(``)}function $(e,t){return e.map(([e,n])=>`<option value="${v(e)}" ${String(e)===String(t)?`selected`:``}>${v(n)}</option>`).join(``)}function Kt(e){if(e.known)return``;let t=e.missing===0?`già pronto`:e.part>=1?`studiato`:e.part>0?`iniziato`:d(e)?`solo ripasso`:``;return t&&` <span class="muted">(${t})</span>`}function qt(e,t){let n=s(t);if(!n.length)return``;let r=e=>e.missing===0,i=n.filter(e=>e.known||r(e)).length;return`
    <details class="pl-secs" data-note="${t.id}" ${e.openNotes.has(t.id)?`open`:``}>
      <summary>${n.length===1?`1 sotto-argomento`:`${n.length} sotto-argomenti`}${i?`, ${i} che sai già`:``}</summary>
      <p class="muted">Spunta quelli che sai già: escono dal piano.</p>
      <ul>${n.map((e,n)=>`
            <li><label><input type="checkbox" data-section="${n}" data-of="${t.id}" ${e.known||r(e)?`checked`:``} ${r(e)&&!e.known?`disabled`:``} />
              <span>${v(e.title)}${Kt(e)}</span></label></li>`).join(``)}</ul>
    </details>`}function Jt(e,t){let n=p(t),r=t.kind===`simulazione`,i=t.outside?`Non è nel Programma`:t.finished_on?`Fatto il ${U(t.finished_on)}`:n?D(n):`Niente da fare`;return`
    <li class="pl-note">
      <span class="pl-note-title">${q(t)}${t.exam_weight?` <span class="muted">· ${t.exam_weight}% dell’esame</span>`:``}</span>
      <span class="pl-dur">${i}${t.result?` · <button type="button" class="pl-link" data-edit-result="${t.id}" aria-label="Correggi il voto di ${v(t.title)}">${xt(t.result)}</button>`:``}</span>
      ${r?``:`<select data-level="${t.id}" aria-label="Livello di ${v(t.title)}">${$(f.map((e,t)=>[t,e]),t.level)}</select>
             <select data-difficulty="${t.id}" aria-label="Difficoltà di ${v(t.title)}">${$(Object.entries(o),t.difficulty)}</select>`}
      ${qt(e,t)}
    </li>`}var Yt=e=>e===1?``:`, durate ${e>1?`allungate`:`accorciate`} del ${Math.round(Math.abs(e-1)*100)}% sui tuoi tempi`;function Xt(t){let n=t.exams.filter(e=>e.subject_id&&e.status!==`passed`);return(t.paces.size?``:`<p class="muted pl-hint">Le durate per ora sono stime. Dopo qualche sessione avviata con «Segui il Piano», in <a href="#sessioni">Sessioni</a>, si regolano sui tuoi tempi.</p>`)+n.map(n=>{let r=t.notes.filter(e=>e.subject_id===n.subject_id),i=r.reduce((e,t)=>e+p(t),0);return`
        <section class="card pl-exam" style="${K(t,n.subject_id)}">
          <div class="pl-exam-head">
            <h2>${v(G(t,n.subject_id).name)}</h2>
          </div>
          ${r.length?`<details data-subject="${n.subject_id}" ${t.openSubjects.has(n.subject_id)?`open`:``}>
                   <summary>${r.length} note, ${D(i)} da fare in tutto</summary>
                   ${r.some(e=>e.program_level!==null)?`<p class="muted pl-hint">La teoria segue il Programma: un argomento «Studiato» diventa un ripasso veloce, uno «Padroneggiato» esce dal piano.</p>`:``}
                   ${r.some(e=>e.exam_weight!==null)?`<p class="muted pl-hint">La percentuale dice quanto un capitolo pesa nei temi d’esame: chi pesa di più viene prima e ha più esercizi. La calcola il plugin Obsidian dai PDF dei temi.</p>`:``}
                   ${Object.keys(e).map(e=>[e,r.filter(t=>t.kind===e)]).filter(([,e])=>e.length).map(([r,i])=>`<div class="pl-group"><h3>${e[r]}</h3><span class="muted">${D(i.reduce((e,t)=>e+p(t),0))} da fare${Yt(ve(t.paces,n.subject_id,r))}</span></div><ul class="pl-notes">${i.map(e=>Jt(t,e)).join(``)}</ul>`).join(``)}
                 </details>`:`<p class="muted">Nessuna nota nel piano per questa materia.</p>`}
        </section>`}).join(``)}function Zt(e,t,n){let r=()=>t.isConnected&&Ft(e,t,n),a=(e,n,r)=>t.querySelectorAll(e).forEach(e=>e.addEventListener(n,()=>r(e))),o=e=>{n.queue=n.queue.then(async()=>{n.error=``;try{await e(),Se(n)}catch(e){n.error=`Errore: ${e.message}. Ricarica la pagina per vedere i dati salvati.`}r()})},s=async(e,t)=>{let r=n.notes.find(t=>t.id===e);r&&await _e(n,r,t)};Et(t,n,{save:o,redraw:r}),Ie(t,n,o),ht(t,n,{save:o,redraw:r}),at(t,n,{save:o,redraw:r}),Pe(t,n.exams,e=>o(async()=>{await e(),n.exams=await b(),await we(n),await C(n)})),a(`[data-outcome-later]`,`click`,e=>{n.askLater.add(e.closest(`[data-confirm]`).dataset.confirm),r()}),a(`[data-tab]`,`click`,e=>{n.tab=e.dataset.tab,r()});let c=(e,t)=>a(`details[data-${e}]`,`toggle`,n=>n.open?t.add(n.dataset[e]):t.delete(n.dataset[e]));c(`subject`,n.openSubjects),c(`note`,n.openNotes),c(`week`,n.openWeeks),a(`[data-done]`,`change`,e=>{let t=e.checked;o(()=>Oe(n,e.dataset.done,t))}),a(`[data-recompute]`,`click`,async()=>{(!(n.planDay?.items||[]).some(e=>!e.done)||await oe(`Rifare il piano di oggi da adesso? Le voci già segnate come fatte restano.`,{ok:`Ricalcola`}))&&o(()=>C(n))});let l=(e,t)=>o(async()=>{await i(e,t),Object.assign(n.exams.find(t=>t.id===e),t),await C(n)});a(`[data-include]`,`change`,e=>l(e.dataset.include,{plan_excluded:!e.checked})),a(`[data-redo]`,`change`,e=>l(e.dataset.redo,{plan_redo:e.checked})),a(`[data-exam]`,`change`,e=>l(e.dataset.exam,{plan_excluded:!1,plan_appointment_id:e.value})),a(`[data-level]`,`change`,e=>o(()=>s(e.dataset.level,{level:Number(e.value),minutes_done:0,finished_on:null,reviews_done:0,review_on:null}))),a(`[data-difficulty]`,`change`,e=>o(()=>s(e.dataset.difficulty,{difficulty:Number(e.value)}))),a(`[data-section]`,`change`,e=>{let t=e.checked;o(()=>{let r=n.notes.find(t=>t.id===e.dataset.of);return s(r.id,ae(r,Number(e.dataset.section),t))})})}export{kt as renderPlan};