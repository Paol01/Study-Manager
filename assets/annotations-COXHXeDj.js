import{zt as e}from"./index-CK41r66S.js";import{n as t,t as n}from"./options-maQt3NtC.js";var r={lesson:`Lezione`,deepen:`Da approfondire`,general:`Nota`};function i(e){let t=String(e||``);return/^\s*- /.test(t)?t.replace(/[ \t]+- +(?=\p{Lu}\p{L})/gu,`
- `):t}function a(e,t={}){return{id:e.id,note_date:e.note_date||``,kind:e.kind||`general`,subject_id:e.subject_id||``,program_item_id:e.program_item_id||``,content:e.content||``,...t}}function o(i,a,o,s){return`
    <form id="${e(s)}" class="ann-edit-form stack" data-ann-edit-id="${e(i.id)}">
      <div class="row">
        <input type="date" name="note_date" value="${e(i.note_date)}" aria-label="Data" required />
        <select name="kind" aria-label="Tipologia">
          ${Object.entries(r).map(([e,t])=>`<option value="${e}" ${e===i.kind?`selected`:``}>${t}</option>`).join(``)}
        </select>
        <select name="subject_id" aria-label="Materia">
          ${n(a,i.subject_id)}
        </select>
        <select name="program_item_id" aria-label="Argomento">
          ${t(o,i.subject_id,i.program_item_id)}
        </select>
      </div>
      <textarea name="content" rows="3" required aria-label="Testo annotazione">${e(i.content)}</textarea>
      <div class="row">
        <button type="submit">Salva</button>
        <button type="button" class="ghost" data-ann-edit-cancel>Annulla</button>
      </div>
    </form>
  `}function s(e,t,{onSubjectChange:n,onCancel:r,onSave:i}){if(!e)return;let a=()=>{t.note_date=e.elements.note_date.value,t.kind=e.elements.kind.value,t.subject_id=e.elements.subject_id.value,t.program_item_id=e.elements.program_item_id.value,t.content=e.elements.content.value};e.elements.subject_id.addEventListener(`change`,()=>{a(),t.program_item_id=``,n()}),e.querySelector(`[data-ann-edit-cancel]`)?.addEventListener(`click`,()=>{r()}),e.addEventListener(`submit`,async e=>{e.preventDefault(),a();let n=t.content.trim();n&&await i(t.id,{note_date:t.note_date,kind:t.kind,subject_id:t.subject_id||null,program_item_id:t.program_item_id||null,content:n})})}export{i as a,a as i,o as n,s as r,r as t};