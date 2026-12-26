import{r as e}from"./calculations-BiiBCiSM.js";import{qt as t}from"./index-CBl_CZcr.js";function n(e){return String(e||``).split(`
`).map(e=>e.replace(/^\s*(?:[•*–-]|\d+[.)])\s+/,``).trim()).filter(Boolean)}function r(e){let t=new Map;for(let n of e)t.has(n.item_id)||t.set(n.item_id,[]),t.get(n.item_id).push(n);return t}function i(t,n,r){let i=[],a=(e,n)=>{for(let o of e){let e=n||o.id===t,s=e?r.get(o.id):null;s?.length&&i.push({item:o,points:s}),a(o.children,e)}};return a(e(n),!1),i}function a(e,n){let r=e.reduce((e,t)=>e+t.points.length,0);return r?`
    <details class="recall">
      <summary>Cosa devi ricordare (${r} ${r===1?`voce`:`voci`})</summary>
      ${e.map(e=>`
        ${e.item.id===n?``:`<strong class="recall-title">${t(e.item.title)}</strong>`}
        <ul>${e.points.map(e=>`<li class="${e.is_known?`known`:``}">${t(e.text)}${e.is_known?` <small>la so</small>`:``}</li>`).join(``)}</ul>`).join(``)}
    </details>
  `:``}export{n as i,i as n,a as r,r as t};