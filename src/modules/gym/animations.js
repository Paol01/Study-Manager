// Omino stilizzato che esegue l'esercizio, visto di lato, che va avanti e indietro tra due pose.
// Una posa dà il bacino, l'inclinazione del busto, il piede e il braccio: il braccio con gli
// angoli di braccio e avambraccio (arm) oppure con la posizione della mano (hand). Gomito e
// ginocchio li calcola la cinematica inversa, così gli arti non cambiano lunghezza.

const L = { torso: 34, neck: 8, head: 6, arm: 17, forearm: 16, thigh: 22, shin: 21, foot: 8 }
const CYCLE_MS = 2800

const rad = (deg) => (deg * Math.PI) / 180
const dir = (deg, len) => [Math.cos(rad(deg)) * len, Math.sin(rad(deg)) * len]
const add = (a, b) => [a[0] + b[0], a[1] + b[1]]
const lerp = (a, b, t) => a + (b - a) * t
const lerpPt = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t)]

// Articolazione intermedia di un arto a due segmenti; bend 1 = senso orario, -1 = antiorario
function joint(origin, target, l1, l2, bend) {
  const dx = target[0] - origin[0]
  const dy = target[1] - origin[1]
  const d = Math.min(Math.max(Math.hypot(dx, dy), Math.abs(l1 - l2) + 0.01), l1 + l2 - 0.01)
  const base = Math.atan2(dy, dx)
  const alpha = Math.acos((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d))
  const a = base + bend * alpha
  return [origin[0] + Math.cos(a) * l1, origin[1] + Math.sin(a) * l1]
}

// Il punto finale reale dell'arto (se la posa chiede troppo lontano, si ferma a braccio teso)
function end(origin, mid, target, l2) {
  const dx = target[0] - mid[0]
  const dy = target[1] - mid[1]
  const len = Math.hypot(dx, dy) || 1
  return [mid[0] + (dx / len) * l2, mid[1] + (dy / len) * l2]
}

function solve(pose, ex) {
  const hip = pose.hip
  const neck = add(hip, dir(pose.torso, L.torso))
  const head = add(neck, dir(pose.torso, L.neck))
  let elbow, hand
  if (pose.arm) {
    elbow = add(neck, dir(pose.arm[0], L.arm))
    hand = add(elbow, dir(pose.arm[1], L.forearm))
  } else {
    elbow = joint(neck, pose.hand, L.arm, L.forearm, ex.elbowBend)
    hand = end(neck, elbow, pose.hand, L.forearm)
  }
  const knee = joint(hip, pose.foot, L.thigh, L.shin, ex.kneeBend)
  const ankle = end(hip, knee, pose.foot, L.shin)
  const toe = add(ankle, dir(pose.footAngle ?? 0, L.foot))
  return { hip, neck, head, elbow, hand, knee, ankle, toe }
}

function mix(a, b, t) {
  return {
    hip: lerpPt(a.hip, b.hip, t),
    torso: lerp(a.torso, b.torso, t),
    hand: a.hand && lerpPt(a.hand, b.hand, t),
    arm: a.arm && [lerp(a.arm[0], b.arm[0], t), lerp(a.arm[1], b.arm[1], t)],
    foot: lerpPt(a.foot, b.foot, t),
    footAngle: lerp(a.footAngle ?? 0, b.footAngle ?? 0, t),
  }
}

const f = (n) => n.toFixed(1)
const line = (a, b, cls) => `<line class="${cls}" x1="${f(a[0])}" y1="${f(a[1])}" x2="${f(b[0])}" y2="${f(b[1])}" />`

function dumbbell(p) {
  return `${line(add(p, [-5, 0]), add(p, [5, 0]), 'gym-an-bar')}
    <rect class="gym-an-plate" x="${f(p[0] - 8)}" y="${f(p[1] - 4)}" width="3.5" height="8" rx="1" />
    <rect class="gym-an-plate" x="${f(p[0] + 4.5)}" y="${f(p[1] - 4)}" width="3.5" height="8" rx="1" />`
}

function figure(j) {
  return `
    ${line(j.hip, j.knee, 'gym-an-limb')}${line(j.knee, j.ankle, 'gym-an-limb')}${line(j.ankle, j.toe, 'gym-an-limb')}
    ${line(j.hip, j.neck, 'gym-an-limb torso')}
    ${line(j.neck, j.elbow, 'gym-an-limb')}${line(j.elbow, j.hand, 'gym-an-limb')}
    <circle class="gym-an-head" cx="${f(j.head[0])}" cy="${f(j.head[1])}" r="${L.head}" />`
}

// Esercizi animati, per nome della scheda in libreria
const ANIMS = {
  'Curl manubri seduto': {
    elbowBend: 1,
    kneeBend: -1,
    scene: `<path class="gym-an-gear" d="M56 85 H92 M62 85 V44 M60 85 V104 M88 85 V104" />`,
    a: { hip: [70, 82], torso: -90, arm: [88, 86], foot: [92, 103] },
    b: { hip: [70, 82], torso: -90, arm: [92, -62], foot: [92, 103] },
    gear: (j) => dumbbell(j.hand),
  },
  'Lat machine (triangolo)': {
    elbowBend: 1,
    kneeBend: -1,
    scene: `<path class="gym-an-gear" d="M30 104 V6 H70 M50 85 H82 M58 85 V104 M78 85 V104" />
      <circle class="gym-an-gear" cx="70" cy="9" r="3" />
      <circle class="gym-an-pad" cx="89" cy="76" r="4" />`,
    a: { hip: [65, 82], torso: -97, arm: [-82, -78], foot: [88, 103] },
    b: { hip: [65, 82], torso: -104, arm: [105, -60], foot: [88, 103] },
    gear: (j) => `${line([70, 12], j.hand, 'gym-an-cable')}
      <path class="gym-an-bar" d="M${f(j.hand[0] - 4)} ${f(j.hand[1] + 1)} L${f(j.hand[0])} ${f(j.hand[1] - 5)} L${f(j.hand[0] + 4)} ${f(j.hand[1] + 1)} Z" />`,
  },
  'Leg press': {
    elbowBend: 1,
    kneeBend: -1,
    scene: `<path class="gym-an-gear" d="M22 55 L47 90 L60 90 M32 90 V104 M57 90 V104 M70 84 L118 50" />`,
    a: { hip: [52, 86], torso: -128, arm: [70, 20], foot: [75.7, 69.3], footAngle: -125 },
    b: { hip: [52, 86], torso: -128, arm: [70, 20], foot: [85.6, 62.5], footAngle: -125 },
    gear: (j) => {
      const p1 = add(j.ankle, dir(-125, 14))
      const p2 = add(j.ankle, dir(55, 8))
      return line(p1, p2, 'gym-an-platform')
    },
  },
}

export function hasAnimation(name) {
  return Boolean(ANIMS[name])
}

function frame(ex, t) {
  const j = solve(mix(ex.a, ex.b, t), ex)
  return `${ex.scene}${ex.gear(j)}${figure(j)}`
}

export function animationSVG(name, t = 0) {
  const ex = ANIMS[name]
  if (!ex) return ''
  return `<svg class="gym-anim" viewBox="0 0 140 112" role="img" aria-label="Omino che esegue ${name}" data-anim="${name}">
    <line class="gym-an-ground" x1="4" y1="104.5" x2="136" y2="104.5" />
    <g class="gym-an-frame">${frame(ex, t)}</g>
  </svg>`
}

// Avvia le animazioni presenti nel nodo; si fermano da sole quando l'SVG esce dalla pagina
export function startAnimations(root) {
  root.querySelectorAll('svg[data-anim]').forEach((svg) => {
    const ex = ANIMS[svg.dataset.anim]
    const g = svg.querySelector('.gym-an-frame')
    if (!ex || !g) return
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return
    const start = performance.now()
    const tick = (now) => {
      if (!svg.isConnected) return
      const phase = ((now - start) % CYCLE_MS) / CYCLE_MS
      g.innerHTML = frame(ex, 0.5 - 0.5 * Math.cos(phase * 2 * Math.PI))
      requestAnimationFrame(tick)
    }
    requestAnimationFrame(tick)
  })
}
