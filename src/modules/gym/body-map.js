// Schemino del corpo (davanti e dietro) con i muscoli dell'esercizio evidenziati.

// Forme di metà corpo (lato destro, x positiva): ogni zona viene specchiata sull'altro lato.
// [zona, cx, cy, rx, ry]
const FRONT = [
  ['spalle', 21, 37, 7, 6.5],
  ['petto', 9, 44, 9.5, 7],
  ['bicipiti', 26, 55, 4.5, 9.5],
  ['avambracci', 29, 76, 4, 11],
  ['obliqui', 13.5, 66, 4, 10],
  ['quadricipiti', 9.5, 111, 7, 19],
  ['adduttori', 3.5, 101, 3, 10],
  ['polpacci', 9, 146, 4.5, 13],
]
const BACK = [
  ['spalle', 21, 37, 7, 6.5],
  ['dorsali', 12, 58, 8, 13],
  ['tricipiti', 26, 55, 4.5, 9.5],
  ['avambracci', 29, 76, 4, 11],
  ['abduttori', 14, 86, 4.5, 5],
  ['glutei', 7.5, 93, 8, 8.5],
  ['femorali', 9.5, 118, 7, 16],
  ['polpacci', 9.5, 147, 5.5, 13],
]

function fillFor(region, primary, secondary) {
  if (primary.includes(region)) return 'gym-mus on'
  if (secondary.includes(region)) return 'gym-mus half'
  return 'gym-mus'
}

function half(shapes, cls) {
  return shapes
    .map(([r, cx, cy, rx, ry]) =>
      [cx, -cx]
        .map((x) => `<ellipse class="${cls(r)}" cx="${x}" cy="${cy}" rx="${rx}" ry="${ry}" />`)
        .join('')
    )
    .join('')
}

// Sagoma sotto i muscoli: tronco, braccia e gambe come segmenti arrotondati
const SILHOUETTE = `
  <rect class="gym-body" x="-19" y="28" width="38" height="62" rx="12" />
  <line class="gym-limb arm" x1="23" y1="38" x2="30" y2="88" />
  <line class="gym-limb arm" x1="-23" y1="38" x2="-30" y2="88" />
  <line class="gym-limb leg" x1="9" y1="90" x2="9.5" y2="160" />
  <line class="gym-limb leg" x1="-9" y1="90" x2="-9.5" y2="160" />
`

function figure(dx, shapes, center, label) {
  return `<g transform="translate(${dx} 0)">
    <circle class="gym-body" cx="0" cy="15" r="10" />
    <rect class="gym-body" x="-4" y="24" width="8" height="6" />
    ${SILHOUETTE}
    ${center}
    ${shapes}
    <text class="gym-axis" x="0" y="183" text-anchor="middle">${label}</text>
  </g>`
}

export function bodyMapSVG(primary = [], secondary = []) {
  const cls = (r) => fillFor(r, primary, secondary)
  const front = figure(
    55,
    half(FRONT, cls),
    `<rect class="${cls('addome')}" x="-7" y="52" width="14" height="30" rx="4" />`,
    'Davanti'
  )
  const back = figure(
    165,
    half(BACK, cls),
    `<path class="${cls('trapezio')}" d="M0 26 L15 34 L0 56 L-15 34 Z" />
     <rect class="${cls('lombari')}" x="-5.5" y="66" width="11" height="15" rx="3" />`,
    'Dietro'
  )
  return `<svg class="gym-bodymap" viewBox="0 0 220 188" role="img" aria-label="Muscoli coinvolti">${front}${back}</svg>`
}
