import { clamp, css, ease, mix, WHITE } from './stage.js'

// Figure del Terminale per le scene con le materie (Home ed Esami): ogni materia ha un solido al neon tutto suo,
// scelto dal nome, quindi una materia nuova ha la sua figura senza aggiungere niente. In prova tre modi di
// mostrare i progressi (sm-forma): la figura si riempie, è fatta di strati (le lezioni) o ha un anello attorno.
const TAU = Math.PI * 2
const SLICES = 20 // parti di una figura quando la materia ha una voce sola (Esami)
const RADIUS = 2.9
const UP = 3.5 // altezza del centro dal pavimento
const ALL = [-1, 1]
const G = (1 + Math.sqrt(5)) / 2

const minus = (a, b) => a.map((q, i) => q - b[i])
const dot3 = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
const unit = (a) => a.map((q) => q / (Math.hypot(...a) || 1))
const ringOf = (n, r, z, turn = 0) => Array.from({ length: n }, (_, i) => [r * Math.cos(((i + turn) / n) * TAU), r * Math.sin(((i + turn) / n) * TAU), z])
const turns = ([a, b, c]) => [[a, b, c], [b, c, a], [c, a, b]]

// Facce di un solido convesso: i piani per tre vertici che lasciano tutti gli altri dalla stessa parte
function facesOf(vertices) {
  const faces = new Map()
  const n = vertices.length
  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      for (let k = j + 1; k < n; k++) {
        let normal = unit(cross(minus(vertices[j], vertices[i]), minus(vertices[k], vertices[i])))
        const side = vertices.map((v) => dot3(normal, minus(v, vertices[i])))
        if (side.some((q) => q > 1e-6) && side.some((q) => q < -1e-6)) continue
        if (side.some((q) => q > 1e-6)) normal = normal.map((q) => -q)
        const on = vertices.map((_, e) => e).filter((e) => Math.abs(side[e]) < 1e-6)
        if (faces.has(on.join())) continue
        const mid = [0, 1, 2].map((e) => on.reduce((t, v) => t + vertices[v][e], 0) / on.length)
        const x = unit(minus(vertices[on[0]], mid))
        const y = cross(normal, x)
        const angle = (v) => Math.atan2(dot3(minus(vertices[v], mid), y), dot3(minus(vertices[v], mid), x))
        faces.set(on.join(), on.sort((a, b) => angle(a) - angle(b)).map((v) => vertices[v]))
      }
    }
  }
  return [...faces.values()]
}
const cube = ALL.flatMap((x) => ALL.flatMap((y) => ALL.map((z) => [x, y, z])))
const icosahedron = ALL.flatMap((a) => [-G, G].flatMap((b) => turns([0, a, b])))
const dodecahedron = [...cube, ...ALL.flatMap((a) => ALL.flatMap((b) => turns([0, a / G, b * G])))]
const octahedron = ALL.flatMap((a) => turns([a, 0, 0]))

// Figure vicine nell'elenco sono di famiglie diverse: ogni materia parte da quella indicata dal nome e, se è già
// presa, passa alla successiva
const convex = (vertices) => () => facesOf(vertices)
const FIGURES = [
  convex(cube),
  convex(icosahedron),
  convex([...ringOf(6, 1, -1), ...ringOf(6, 1, 1)]),
  convex(octahedron.map(([x, y, z]) => [x, y, z * 1.15])),
  convex(dodecahedron),
  convex([...ringOf(3, 1.15, -0.95), ...ringOf(3, 1.15, 0.95)]),
  convex([...ringOf(5, 1, -0.95), ...ringOf(5, 1, 0.95, 0.5)]),
  convex(ALL.flatMap((a) => ALL.flatMap((b) => turns([a, b, 0])))),
  convex([...ringOf(4, 1.25, -0.8), [0, 0, 1.25]]),
  convex([...ringOf(6, 1.05, 0.42), ...ringOf(6, 1.05, -0.42), [0, 0, 1.5], [0, 0, -1.5]]),
  convex([...ringOf(8, 1.15, 0.25), ...ringOf(8, 0.6, 0.85), [0, 0, -1.25]]),
  convex([...ringOf(4, 0.7, -1), ...ringOf(4, 1.2, 1)]),
]
const seedOf = (name) => [...name].reduce((h, c) => (Math.imul(h, 31) + c.charCodeAt(0)) >>> 0, 7)
// La scelta resta scritta nel browser: aggiungere una materia non cambia la figura delle altre
function pickFigures(names) {
  let known = {}
  try {
    known = JSON.parse(localStorage.getItem('sm-figure')) || {}
  } catch {
    // scelta illeggibile: si rifà
  }
  const taken = new Set(names.map((name) => known[name]).filter((i) => FIGURES[i]))
  for (const name of names) {
    if (FIGURES[known[name]]) continue
    let i = seedOf(name.trim().toLowerCase()) % FIGURES.length
    // Finite le figure libere si ripetono, con il colore a distinguerle
    for (let t = 0; taken.has(i) && t < FIGURES.length; t++) i = (i + 1) % FIGURES.length
    taken.add(i)
    known[name] = i
  }
  localStorage.setItem('sm-figure', JSON.stringify(known))
  return names.map((name) => known[name])
}

function build(index) {
  const faces = FIGURES[index]()
  const size = RADIUS / Math.max(...faces.flat().map((v) => Math.hypot(...v)))
  return faces.map((face) => face.map((v) => v.map((q) => q * size)))
}
const between = (a, b, z) => a.map((q, i) => q + ((b[i] - q) * (z - a[2])) / (b[2] - a[2]))
// La parte di una faccia sotto (side = 1) o sopra (side = -1) una certa altezza
function cut(face, z, side) {
  const out = []
  face.forEach((v, i) => {
    const w = face[(i + 1) % face.length]
    const [inV, inW] = [(z - v[2]) * side >= 0, (z - w[2]) * side >= 0]
    if (inV) out.push(v)
    if (inV !== inW) out.push(between(v, w, z))
  })
  return out
}
// Il taglio orizzontale del solido a una certa altezza
function slice(faces, z) {
  const pts = []
  for (const face of faces) {
    face.forEach((v, i) => {
      const w = face[(i + 1) % face.length]
      if (v[2] > z !== w[2] > z) pts.push(between(v, w, z))
    })
  }
  const mid = [0, 1].map((e) => pts.reduce((t, p) => t + p[e], 0) / (pts.length || 1))
  return pts.sort((a, b) => Math.atan2(a[1] - mid[1], a[0] - mid[0]) - Math.atan2(b[1] - mid[1], b[0] - mid[0]))
}

export function figurePainter(s) {
  const { ctx } = s
  const mode = localStorage.getItem('sm-forma') || 'riempi'
  let all = []
  let hit = null

  const arrange = (groups) => {
    const narrow = ctx.canvas.clientWidth < 620
    const perRow = narrow ? 3 : 5
    const gap = narrow ? 6.8 : 8
    const picks = pickFigures(groups.map(({ hub }) => hub.g.name || ''))
    all = groups.map(({ hub, list }, i) => {
      const level = Math.floor(i / perRow)
      const size = Math.min(perRow, groups.length - level * perRow)
      Object.assign(hub, { X: ((i % perRow) - (size - 1) / 2) * gap, Y: 0, up: UP + level * 9.4 })
      hub.Z = hub.up + RADIUS + 0.7
      for (const b of list) Object.assign(b, { X: hub.X, Y: 0, h: hub.up + RADIUS, r: RADIUS })
      // Le lezioni finite stanno in basso, poi quelle cominciate, poi quelle da fare: si legge come un livello
      const alone = list.length === 1 && list[0]
      const parts = alone ? Array.from({ length: SLICES }, (_, j) => ({ ...alone, part: clamp((alone.part || 0) * SLICES - j, 0, 1) })) : [...list]
      const cells = parts.sort((a, b) => (b.part || 0) - (a.part || 0))
      const faces = build(picks[i])
      const zs = faces.flat().map((v) => v[2])
      return { hub, i, alone, cells, faces, low: Math.min(...zs), high: Math.max(...zs), pct: hub.g.pct || 0, full: 0, spin: 0.45 + i * 0.7, lean: 0 }
    })
  }

  const glow = (p, r, col, a) => {
    const g = ctx.createRadialGradient(p[0], p[1], 0, p[0], p[1], r)
    g.addColorStop(0, css(col, a))
    g.addColorStop(1, css(col, 0))
    ctx.fillStyle = g
    ctx.fillRect(p[0] - r, p[1] - r, r * 2, r * 2)
  }
  const number = (o, x, y, size) => {
    ctx.font = `700 ${size}px ${s.font}`
    ctx.textAlign = 'center'
    ctx.lineJoin = 'round'
    ctx.lineWidth = size * 0.22
    ctx.strokeStyle = css(s.bg, 0.85)
    const label = `${Math.round(o.full * 100)}%`
    ctx.strokeText(label, x, y + size * 0.35)
    ctx.fillStyle = '#fff'
    ctx.fillText(label, x, y + size * 0.35)
    ctx.lineJoin = 'miter'
  }

  const drawFigure = (o, dt) => {
    const mid = s.project(o.hub.X, 0, o.hub.up)
    const k = mid[3]
    const { color } = o.hub
    const above = [mid[0], mid[1] - k * 1.4] // l'etichetta non copre la percentuale
    const dx = s.mouse.x - mid[0]
    const over = s.mouse.on && Math.hypot(dx, s.mouse.y - mid[1]) < k * RADIUS * 1.15
    o.lean += ((over && !s.calm ? dx / (k * 3) : 0) - o.lean) * (s.calm ? 1 : ease(dt, 6))
    if (!s.calm && !over) o.spin += dt * 0.3
    const [ca, sa] = [Math.cos(o.spin + o.lean), Math.sin(o.spin + o.lean)]
    const scale = mode === 'anello' ? 0.62 : 1
    const lift = mode === 'anello' ? 0.25 : 0
    const at = ([x, y, z]) => s.project(o.hub.X + (x * ca - y * sa) * scale, (x * sa + y * ca) * scale, o.hub.up + lift + z * scale)
    const shade = (pts) => {
      const xs = pts.map((p) => p[0])
      return clamp((Math.max(...xs) + Math.min(...xs)) / 2 - mid[0], -k * 3, k * 3) / (k * 3)
    }
    const front = (pts) => pts.reduce((t, p, i) => t + p[0] * pts[(i + 1) % pts.length][1] - pts[(i + 1) % pts.length][0] * p[1], 0) > 0
    const faces = o.faces.map((face) => ({ face, pts: face.map(at) })).map((f) => ({ ...f, front: front(f.pts) }))
    const w = clamp(k * 0.05, 1.2, 2.6)
    const dim = mix(s.bg, color, 0.34)

    glow(mid, k * 4.4, color, 0.08 + 0.12 * o.full)
    const ground = s.project(o.hub.X, 0, o.hub.up - UP)
    ctx.save()
    ctx.translate(ground[0], ground[1])
    ctx.scale(1, 0.24)
    glow([0, 0], k * 2.9, color, 0.08 + 0.26 * o.full)
    ctx.restore()

    if (mode === 'riempi') {
      const z = o.low + (o.high - o.low) * o.full
      for (const f of faces) if (!f.front) s.poly(f.pts, css(dim, 0.28), css(dim), w * 0.8)
      if (o.full > 0.004) {
        for (const f of faces) {
          if (!f.front) continue
          const part = cut(f.face, z, 1)
          const body = mix(mix(color, s.bg, 0.12), s.bg, 0.22 + shade(f.pts) * 0.2)
          if (part.length > 2) s.poly(part.map(at), css(body), css(mix(color, WHITE, 0.25)), w)
        }
        const top = o.full < 0.996 ? slice(o.faces, z).map(at) : []
        if (top.length > 2) s.poly(top, css(mix(color, WHITE, 0.38)), css(mix(color, WHITE, 0.8)), w)
      }
      for (const f of faces) if (f.front) s.poly(f.pts, css(color, 0.05), css(mix(color, s.bg, 0.25), 0.75), w)
      number(o, mid[0], mid[1], clamp(k * 1.25, 15, 38))
    }

    if (mode === 'pezzi') {
      const n = o.cells.length
      const tall = (o.high - o.low) / n
      const air = n > 1 ? Math.min(tall * 0.34, 0.2) : 0
      const last = o.on.findLastIndex((q) => q > 0.5)
      o.cells.forEach((c, j) => {
        const [from, to] = [o.low + tall * j + air / 2, o.low + tall * (j + 1) - air / 2]
        const me = c === s.hover
        const top = slice(o.faces, to - 1e-4).map(at)
        const col = me ? WHITE : color
        const on = clamp(o.on[j], 0, 1)
        const ys = top.map((p) => p[1])
        const low = slice(o.faces, from + 1e-4).map(at)
        if (over && low.length && s.mouse.y >= Math.min(...ys) && s.mouse.y <= Math.max(...low.map((p) => p[1])) + 2) hit = Object.assign(c, { top: above })
        for (const f of faces) {
          if (!f.front) continue
          const band = cut(cut(f.face, to, 1), from, -1)
          if (band.length < 3) continue
          const body = mix(mix(s.bg, color, 0.1), mix(col, s.bg, 0.24 + shade(f.pts) * 0.22), on)
          s.poly(band.map(at), css(body), css(mix(dim, mix(col, s.bg, 0.05), on)), w * 0.5)
        }
        if (top.length > 2) s.poly(top, css(mix(mix(s.bg, color, 0.14), mix(col, WHITE, j === last ? 0.4 : 0.12), on)), css(mix(dim, mix(col, WHITE, j === last ? 0.7 : 0.2), on)), w * 0.5)
      })
      number(o, mid[0], mid[1], clamp(k * 1.25, 15, 38))
    }

    if (mode === 'anello') {
      for (const f of faces) if (!f.front) s.poly(f.pts, css(dim, 0.3), css(dim), w * 0.7)
      for (const f of faces) if (f.front) s.poly(f.pts, css(mix(color, s.bg, 0.5 + shade(f.pts) * 0.25), 0.8), css(mix(color, WHITE, 0.3)), w)
      const n = o.cells.length
      const open = 0.9 // apertura in basso, dove sta il numero
      const span = TAU - open
      const first = Math.PI / 2 + open / 2
      const r = k * RADIUS * 1.02
      const air = n > 1 ? Math.min(0.045, (span / n) * 0.3) : 0
      ctx.lineCap = 'butt'
      o.cells.forEach((c, j) => {
        const [a, b] = [first + (span * j) / n + air / 2, first + (span * (j + 1)) / n - air / 2]
        const angle = (Math.atan2(s.mouse.y - mid[1], dx) + TAU * 2 - first) % TAU
        const far = Math.hypot(dx, s.mouse.y - mid[1])
        if (s.mouse.on && far > r * 0.8 && far < r * 1.25 && angle >= (span * j) / n && angle < (span * (j + 1)) / n) hit = Object.assign(c, { top: above })
        const arc = (e, col, wide) => {
          ctx.beginPath()
          ctx.arc(mid[0], mid[1], r, a, e)
          ctx.strokeStyle = col
          ctx.lineWidth = wide
          ctx.stroke()
        }
        const me = c === s.hover
        arc(b, css(mix(s.bg, me ? WHITE : color, me ? 0.6 : 0.24)), k * 0.42)
        if (o.on[j] > 0.01) {
          arc(a + (b - a) * o.on[j], css(color, 0.25), k * 0.8)
          arc(a + (b - a) * o.on[j], css(me ? WHITE : mix(color, WHITE, 0.2)), k * 0.42)
        }
      })
      number(o, mid[0], mid[1] + r * 0.9, clamp(k * 1.05, 15, 32))
    }

    // Dentro alla figura, ma su nessuna lezione precisa: il conto della materia
    if (over && !hit) {
      const done = o.cells.filter((c) => c.part >= 1).length
      const going = o.cells.filter((c) => c.part > 0 && c.part < 1).length
      hit = Object.assign((o.sum ||= { ...o.cells[0] }), !o.alone
        ? { name: `${done} di ${o.cells.length} finite`, sub: going ? `${going} in corso` : `${o.cells.length - done} da fare` }
        : {}, { top: above })
    }
  }

  return {
    arrange,
    draw(dt) {
      hit = null
      for (const o of all) {
        o.on ||= o.cells.map(() => 0)
        o.cells.forEach((c, j) => {
          const want = s.calm || s.T * 22 > j ? c.part || 0 : 0
          o.on[j] += (want - o.on[j]) * (s.calm ? 1 : ease(dt, 7))
        })
        const want = o.pct / 100
        o.full = s.calm || Math.abs(want - o.full) < 0.003 ? want : o.full + (want - o.full) * ease(dt, 3.2)
        drawFigure(o, dt)
      }
      return hit
    },
  }
}
