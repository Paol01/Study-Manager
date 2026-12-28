import{Jn as e}from"./index-pyeVdbuK.js";function t(e,{ok:t=`Conferma`,cancel:n=`Annulla`}={}){let i=/^(eliminare|scartare|annullare|rimuovere|togliere)/i.test(e.trim());return r(e,t===`Conferma`&&i?`Elimina`:t,n,i)}function n(e){return r(e,`OK`,null,!1)}function r(t,n,r,i){return new Promise(a=>{let o=document.createElement(`div`);o.className=`sub-modal-backdrop confirm-backdrop`,o.innerHTML=`
      <div class="sub-modal card confirm-modal" role="alertdialog" aria-modal="true" aria-labelledby="confirm-msg">
        <p id="confirm-msg" class="confirm-msg">${e(t)}</p>
        <div class="confirm-actions">
          ${r?`<button type="button" class="ghost" data-confirm="no">${e(r)}</button>`:``}
          <button type="button" class="${i?`confirm-danger`:``}" data-confirm="yes">${e(n)}</button>
        </div>
      </div>`;let s=document.activeElement,c=e=>{document.removeEventListener(`keydown`,l,!0),o.remove(),s&&typeof s.focus==`function`&&s.focus(),a(e)},l=e=>{e.key===`Escape`&&(e.preventDefault(),e.stopPropagation(),c(!1))};o.addEventListener(`click`,e=>{e.target===o&&c(!1)}),o.querySelector(`[data-confirm="no"]`)?.addEventListener(`click`,()=>c(!1)),o.querySelector(`[data-confirm="yes"]`).addEventListener(`click`,()=>c(!0)),document.addEventListener(`keydown`,l,!0),document.body.appendChild(o),o.querySelector(`[data-confirm="yes"]`).focus()})}export{n,t};