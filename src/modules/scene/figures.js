import { clamp, css, ease, mix, WHITE } from './stage.js'

// Figure del Terminale per le scene con le materie (Home ed Esami): ogni materia ha un solido al neon tutto suo,
// scelto dal nome, quindi una materia nuova ha la sua figura senza aggiungere niente. Gli spigoli sono divisi
// fra le lezioni e si accendono dal basso fin dove sono studiate.
const TAU = Math.PI * 2
const SLICES = 24 // pezzi di una figura quando la materia ha una voce sola (Esami)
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
// Una punta su ogni faccia
const spiky = (faces, tall) =>
  faces.flatMap((face) => {
    const mid = [0, 1, 2].map((e) => face.reduce((t, v) => t + v[e], 0) / face.length)
    const tip = mid.map((q) => q * tall)
    return face.map((v, i) => [v, face[(i + 1) % face.length], tip])
  })
// Nodo: una curva chiusa che gira p volte attorno all'asse e q volte su sé stessa
const knot = (p, q) => ({
  line: Array.from({ length: 161 }, (_, i) => {
    const a = (i / 160) * TAU
    const r = 2 + 0.85 * Math.cos(q * a)
    return [r * Math.cos(p * a), 1.15 * Math.sin(q * a), r * Math.sin(p * a)]
  }),
})

const cube = ALL.flatMap((x) => ALL.flatMap((y) => ALL.map((z) => [x, y, z])))
const icosahedron = ALL.flatMap((a) => [-G, G].flatMap((b) => turns([0, a, b])))
const dodecahedron = [...cube, ...ALL.flatMap((a) => ALL.flatMap((b) => turns([0, a / G, b * G])))]
const octahedron = ALL.flatMap((a) => turns([a, 0, 0]))

// Figure vicine nell'elenco sono di famiglie diverse: ogni materia parte da quella indicata dal nome e, se è già
// presa, passa alla successiva
const convex = (vertices) => ({ faces: facesOf(vertices), convex: true })
const FIGURES = [
  () => convex(icosahedron),
  () => knot(3, 2),
  () => convex([...ringOf(6, 1, -1), ...ringOf(6, 1, 1)]),
  () => ({ faces: spiky(facesOf(cube), 2.3) }),
  () => ({ faces: spiky(facesOf(octahedron), 3) }),
  () => convex(cube),
  () => convex(dodecahedron),
  () => convex([...ringOf(6, 1.05, 0.42), ...ringOf(6, 1.05, -0.42), [0, 0, 1.5], [0, 0, -1.5]]),
  () => convex(octahedron),
  () => knot(2, 3),
  () => convex([...ringOf(5, 1, -0.75), ...ringOf(5, 1, 0.75, 0.5)]),
  () => convex(ALL.flatMap((a) => ALL.flatMap((b) => turns([a, b, 0])))),
  () => knot(2, 5),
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

// Tratti (gli spigoli dal basso in alto, o la curva) e facce, tutti nella stessa grandezza
function build(index, step, n) {
  const { faces = [], line, convex: simple } = FIGURES[index]()
  const every = line ? [line] : faces
  const size = RADIUS / Math.max(...every.flat().map((v) => Math.hypot(...v)))
  const fit = (v) => v.map((q) => q * size)
  const edges = new Map()
  faces.forEach((face, f) => {
    face.forEach((v, i) => {
      const pair = [v, face[(i + 1) % face.length]].sort((a, b) => a[2] - b[2] || a[0] - b[0] || a[1] - b[1])
      const key = pair.flat().map((q) => q.toFixed(3)).join()
      edges.set(key, { pts: pair, sides: [...(edges.get(key)?.sides || []), f] })
    })
  })
  const height = ({ pts: [a, b] }) => a[2] + b[2]
  const strokes = line ? [{ pts: line }] : [...edges.values()].sort((a, b) => height(a) - height(b))
  const paths = strokes.map(({ pts, sides }) => {
    const out = [fit(pts[0])]
    for (let i = 1; i < pts.length; i++) {
      const [a, b] = [fit(pts[i - 1]), fit(pts[i])]
      const m = Math.max(1, Math.round(Math.hypot(...minus(a, b)) / step))
      for (let j = 1; j <= m; j++) out.push(a.map((q, e) => q + ((b[e] - q) * j) / m))
    }
    return { pts: out, sides }
  })
  const total = paths.reduce((t, p) => t + p.pts.length, 0)
  let at = 0
  for (const p of paths) p.cell = p.pts.map(() => Math.min(n - 1, Math.floor((at++ / total) * n)))
  return { paths, faces: faces.map((f) => f.map(fit)), curve: !!line, convex: simple }
}

export function figurePainter(s) {
  const { ctx } = s
  let all = []
  let best = null
  let near = 0

  const arrange = (groups) => {
    const narrow = ctx.canvas.clientWidth < 620
    const perRow = narrow ? 3 : 5
    const gap = narrow ? 6.6 : 8
    const picks = pickFigures(groups.map(({ hub }) => hub.g.name || ''))
    all = groups.map(({ hub, list }, i) => {
      const level = Math.floor(i / perRow)
      const size = Math.min(perRow, groups.length - level * perRow)
      Object.assign(hub, { X: ((i % perRow) - (size - 1) / 2) * gap, Y: 0, up: UP + level * 9 })
      hub.Z = hub.up + RADIUS + 0.7
      for (const b of list) Object.assign(b, { X: hub.X, Y: 0, h: hub.up + RADIUS, r: RADIUS })
      const alone = list.length === 1
      const n = alone ? SLICES : list.length
      const cells = Array.from({ length: n }, (_, j) => {
        const b = alone ? list[0] : list[j]
        return { b, on: 0, part: b.now ? 1 : alone ? ((j + 0.5) / n <= (b.part || 0) ? 1 : 0) : b.part || 0 }
      })
      return { hub, i, n, alone, cells, pick: picks[i], spin: i * 1.1, lean: [0, 0] }
    })
  }

  const tone = (o, c) => (c.b === s.hover && !o.alone ? WHITE : mix(mix(o.hub.color, s.bg, 0.42), o.hub.color, c.on))
  const glow = (p, r, col, a) => {
    const g = ctx.createRadialGradient(p[0], p[1], 0, p[0], p[1], r)
    g.addColorStop(0, css(col, a))
    g.addColorStop(1, css(col, 0))
    ctx.fillStyle = g
    ctx.fillRect(p[0] - r, p[1] - r, r * 2, r * 2)
  }

  const drawFigure = (o, dt) => {
    const mid = s.project(o.hub.X, 0, o.hub.up)
    const k = mid[3]
    // La figura gira piano e, quando il puntatore le passa vicino, si volta verso di lui
    const reach = k * 5
    const close = s.mouse.on && !s.calm ? clamp(1.4 - Math.hypot(s.mouse.x - mid[0], s.mouse.y - mid[1]) / reach, 0, 1) : 0
    const want = [((s.mouse.x - mid[0]) / reach) * close, ((s.mouse.y - mid[1]) / reach) * 0.8 * close]
    o.lean = o.lean.map((q, e) => q + (want[e] - q) * (s.calm ? 1 : ease(dt, 6)))
    if (!s.calm) o.spin += dt * 0.42 * (1 - close * 0.8)
    const turn = o.spin + o.lean[0]
    const tilt = 0.36 + o.lean[1] + (s.calm ? 0 : 0.1 * Math.sin(s.T * 0.5 + o.i * 2))
    const lift = s.calm ? 0 : Math.sin(s.T * 0.8 + o.i * 1.9) * 0.1
    const [ca, sa, ct, st, cs, sn] = [Math.cos(turn), Math.sin(turn), Math.cos(tilt), Math.sin(tilt), ...s.turn]
    const size = (1 + s.wave(o.hub.X, 0) * 0.12) * (s.calm ? 1 : clamp(0.4 + s.T * 1.1 - o.i * 0.12, 0.4, 1))
    const at = ([x, y, z]) => {
      const rx = (x * ca - y * sa) * size
      const ry = (x * sa + y * ca) * size
      const y2 = ry * ct + z * size * st
      return s.project(o.hub.X + rx * cs + y2 * sn, -rx * sn + y2 * cs, o.hub.up + lift + z * size * ct - ry * st)
    }
    // All'inizio il tubo sfarfalla, come quando si accende
    const start = s.calm ? 1 : clamp((s.T - 0.1 - o.i * 0.18) * 1.8, 0, 1)
    const power = start * (start < 1 && Math.sin(s.T * 47 + o.i * 9) < -0.2 ? 0.25 : 1)
    o.shape ||= build(o.pick, 0.16, o.n)
    const { paths, faces, curve, convex: simple } = o.shape
    const lit = o.cells.reduce((t, c) => t + c.on, 0) / o.n
    const w = clamp(k * 0.052, 1.7, 3.2) * (curve ? 2.2 : 1)

    glow(mid, k * 4.6, o.hub.color, 0.2 * power)
    // Ombra luminosa sul pavimento
    const ground = s.project(o.hub.X, 0, o.hub.up - UP)
    ctx.save()
    ctx.translate(ground[0], ground[1])
    ctx.scale(1, 0.24)
    glow([0, 0], k * 2.9, o.hub.color, (0.12 + 0.2 * lit) * power)
    ctx.restore()

    const items = []
    const sides = faces.map((face) => {
      const pts = face.map(at)
      const area = pts.reduce((t, p, i) => t + p[0] * pts[(i + 1) % pts.length][1] - pts[(i + 1) % pts.length][0] * p[1], 0)
      return { pts, area, deep: pts.reduce((t, p) => t + p[2], 0) / pts.length }
    })
    // Le facce davanti girano tutte nel verso della più vicina. In un solido convesso l'ordine è sempre: facce
    // dietro, spigoli dietro, facce davanti, spigoli davanti; negli altri decide la distanza
    const facing = Math.sign(sides.reduce((a, b) => (b.deep < a.deep ? b : a), sides[0] || {}).area)
    for (const side of sides) side.front = simple ? side.area * facing > 0 : side.deep < mid[2]
    const layer = (n) => (simple ? n * 1000 : 0)
    for (const { pts, area, deep, front } of sides) {
      items.push([deep + layer(front ? 1 : 3), () => {
        const mz = (Math.min(...pts.map((p) => p[1])) - mid[1]) / (k * RADIUS)
        s.poly(pts, css(mix(s.bg, o.hub.color, front ? clamp(0.2 - mz * 0.16 + Math.abs(area) / (k * k * 90), 0.08, 0.42) : 0.1), front ? 0.55 : 0.75), 'transparent', 0)
      }])
    }
    // Ogni tratto si divide in pezzi con la stessa lezione, disegnati dal più largo e tenue al più sottile e chiaro
    for (const path of paths) {
      const pts = path.pts.map(at)
      const last = pts.length - 1
      const over = layer(path.sides?.some((f) => sides[f].front) ? 0 : 2)
      for (let a = 0; a < last; ) {
        let b = a + 1
        while (b < last && path.cell[b] === path.cell[a] && (!curve || b - a < 6)) b++
        const c = o.cells[path.cell[a]]
        const [from, to] = [a, b]
        const deep = pts[(a + b) >> 1][2]
        for (let i = a; i < b; i++) {
          const d = s.mouse.on ? Math.hypot(pts[i][0] - s.mouse.x, pts[i][1] - s.mouse.y) + (pts[i][2] - mid[2]) * 1.5 : 1e9
          if (d < near) [near, best] = [d, [c, pts[i]]]
        }
        items.push([deep - 0.02 + over, () => {
          const col = tone(o, c)
          const fade = (0.5 + 0.5 * clamp(0.5 - (deep - mid[2]) / 5, 0, 1)) * power
          ctx.beginPath()
          for (let i = from; i <= to; i++) ctx[i === from ? 'moveTo' : 'lineTo'](pts[i][0], pts[i][1])
          ctx.globalCompositeOperation = 'lighter'
          for (const [wide, alpha] of [[w * 6, 0.05 + 0.09 * c.on], [w * 2.8, 0.1 + 0.2 * c.on]]) {
            ctx.lineWidth = wide
            ctx.strokeStyle = css(col, alpha * fade)
            ctx.stroke()
          }
          ctx.globalCompositeOperation = 'source-over'
          ctx.lineWidth = w
          ctx.strokeStyle = css(col, fade)
          ctx.stroke()
          if (c.on > 0.3) {
            ctx.lineWidth = w * 0.42
            ctx.strokeStyle = css(mix(col, WHITE, 0.8), 0.9 * c.on * fade)
            ctx.stroke()
          }
        }])
        a = b
      }
      if (!curve) for (const i of [0, last]) {
        const c = o.cells[path.cell[i]]
        items.push([pts[i][2] - 0.05 + over, () => {
          if (c.on > 0.3) glow(pts[i], w * 4.5, o.hub.color, 0.45 * c.on * power)
          s.dot(pts[i], w * (0.95 + 0.35 * c.on), css(mix(tone(o, c), WHITE, 0.65 * c.on), power))
        }])
      }
    }
    ctx.lineCap = ctx.lineJoin = 'round'
    items.sort((a, b) => b[0] - a[0]).forEach((x) => x[1]())
    ctx.lineCap = 'butt'
    ctx.lineJoin = 'miter'
  }

  return {
    arrange,
    draw(dt) {
      best = null
      near = 48
      for (const o of all) {
        o.cells.forEach((c, j) => {
          const want = s.calm || s.T * 20 > j ? c.part : 0
          c.on += (want - c.on) * (s.calm ? 1 : ease(dt, 6))
        })
        drawFigure(o, dt)
      }
      if (!best) return null
      best[0].b.top = [best[1][0], best[1][1] - 8]
      return best[0].b
    },
  }
}
