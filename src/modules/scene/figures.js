import { clamp, css, ease, mix, WHITE } from './stage.js'

// Figure del Terminale per le scene con le materie (Home ed Esami): ogni materia ha un solido di segni tutto suo,
// scelto dal nome, quindi una materia nuova ha la sua figura senza aggiungere niente. La figura è fatta di strati,
// uno per lezione: le lezioni finite stanno in basso e sono accese, quindi si vede subito quanto manca.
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
// L'altezza sul solido di un punto dello schermo che cade su una faccia, tenendo conto della prospettiva
function planeOf(pts, face) {
  const [a, b, c] = [0, Math.floor(pts.length / 3) || 1, Math.floor((pts.length * 2) / 3)]
  const [A, B, C] = [pts[a], pts[b], pts[c]]
  const all = (B[0] - A[0]) * (C[1] - A[1]) - (C[0] - A[0]) * (B[1] - A[1]) || 1e-6
  return (x, y) => {
    const v = ((x - A[0]) * (C[1] - A[1]) - (C[0] - A[0]) * (y - A[1])) / all
    const w = ((B[0] - A[0]) * (y - A[1]) - (x - A[0]) * (B[1] - A[1])) / all
    const [i, j, l] = [(1 - v - w) * A[3], v * B[3], w * C[3]]
    return (i * face[a][2] + j * face[b][2] + l * face[c][2]) / (i + j + l)
  }
}
const same = (a, b) => a.every((q, i) => Math.abs(q - b[i]) < 1e-6)
const contains = (pts, x, y) => pts.every((p, i) => {
  const q = pts[(i + 1) % pts.length]
  return (q[0] - p[0]) * (y - p[1]) - (q[1] - p[1]) * (x - p[0]) >= 0
})

// Disegna sulla griglia di caratteri di ascii.js: grid.put(colonna, riga, segno, inchiostro, forza), con l'inchiostro di grid.ink()
export function figurePainter(s) {
  const { ctx } = s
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

  const drawFigure = (o, dt, grid) => {
    const mid = s.project(o.hub.X, 0, o.hub.up)
    const k = mid[3]
    const { color } = o.hub
    const above = [mid[0], mid[1] - k * 1.4]
    const dx = s.mouse.x - mid[0]
    const over = s.mouse.on && Math.hypot(dx, s.mouse.y - mid[1]) < k * RADIUS * 1.15
    o.lean += ((over && !s.calm ? dx / (k * 3) : 0) - o.lean) * (s.calm ? 1 : ease(dt, 6))
    if (!s.calm && !over) o.spin += dt * 0.3
    const [ca, sa] = [Math.cos(o.spin + o.lean), Math.sin(o.spin + o.lean)]
    const at = ([x, y, z]) => s.project(o.hub.X + x * ca - y * sa, x * sa + y * ca, o.hub.up + z)
    const shade = (pts) => {
      const xs = pts.map((p) => p[0])
      return clamp((Math.max(...xs) + Math.min(...xs)) / 2 - mid[0], -k * 3, k * 3) / (k * 3)
    }
    const area = (pts) => pts.reduce((t, p, i) => t + p[0] * pts[(i + 1) % pts.length][1] - pts[(i + 1) % pts.length][0] * p[1], 0)
    const front = o.faces.map((face) => ({ face, pts: face.map(at) })).filter((f) => area(f.pts) > 0)

    glow(mid, k * 4.4, color, 0.06 + 0.1 * o.full)
    const ground = s.project(o.hub.X, 0, o.hub.up - UP)
    ctx.save()
    ctx.translate(ground[0], ground[1])
    ctx.scale(1, 0.24)
    glow([0, 0], k * 2.9, color, 0.08 + 0.26 * o.full)
    ctx.restore()

    const { cw, ch } = grid
    const n = o.cells.length
    const layerOf = (z) => clamp(Math.floor(((z - o.low) / (o.high - o.low)) * n), 0, n - 1)
    const tall = ((o.high - o.low) * k) / n / ch // righe per strato
    const last = o.on.findLastIndex((q) => q > 0.5)
    const inside = s.mouse.on ? [(s.mouse.x / cw) | 0, (s.mouse.y / ch) | 0] : [-1, -1]
    const layers = new Map() // cella → strato
    const cellsOf = new Map()
    for (const f of front) {
      const slope = shade(f.pts)
      const box = [0, 1].map((e) => [Math.min(...f.pts.map((p) => p[e])), Math.max(...f.pts.map((p) => p[e]))])
      const heights = planeOf(f.pts, f.face)
      for (let y = Math.floor(box[1][0] / ch); y <= box[1][1] / ch; y++) {
        for (let x = Math.floor(box[0][0] / cw); x <= box[0][1] / cw; x++) {
          const [px, py] = [(x + 0.5) * cw, (y + 0.5) * ch]
          if (!contains(f.pts, px, py)) continue
          const layer = layerOf(heights(px, py))
          layers.set(y * 4096 + x, layer)
          cellsOf.set(y * 4096 + x, { x, y, layer, slope })
          if (x === inside[0] && y === inside[1]) hit = Object.assign(o.cells[layer], { top: above })
        }
      }
    }
    // Il corpo: # sulle facce in luce, = sul fianco, puntini dove manca; una riga separa gli strati, se c'è posto
    const me = s.hover ? o.cells.indexOf(s.hover) : -1
    const [white, empty, rim] = [WHITE, color, mix(color, WHITE, 0.55)].map(grid.ink)
    // Gli strati si alternano un po' più chiari e un po' più scuri; per ognuno la faccia in luce e il fianco
    const lit = [0, 0.26].map((q) => [mix(color, WHITE, 0.12), mix(color, s.bg, 0.35)].map((c) => grid.ink(mix(c, s.bg, q))))
    for (const [key, c] of cellsOf) {
      const on = o.on[c.layer] > 0.5
      const under = layers.get(key + 4096)
      const line = tall > 2.2 && under !== undefined && under < c.layer
      const top = on && c.layer === last && (layers.get(key - 4096) ?? n) > c.layer
      const char = top ? '@' : line ? (on ? ' ' : '-') : on ? (c.slope > 0.18 ? '=' : '#') : '.'
      const ink = c.layer === me ? white : top ? rim : on ? lit[c.layer % 2][c.slope > 0.18 ? 1 : 0] : empty
      grid.put(c.x, c.y, char, ink, on ? 1 : line ? 0.8 : c.layer === me ? 1 : 0.5)
    }
    // Gli spigoli: il segno segue la pendenza
    for (const f of front) {
      f.pts.forEach((p, i) => {
        const q = f.pts[(i + 1) % f.pts.length]
        const [dx, dy] = [(q[0] - p[0]) / cw, (q[1] - p[1]) / ch]
        const flat = Math.abs(dx) / (Math.abs(dy) || 1e-6)
        // Un segno per riga, o per colonna se lo spigolo è quasi orizzontale
        const steps = Math.max(1, Math.round(Math.abs(flat > 2.4 ? dx : dy)))
        const [v, w] = [f.face[i], f.face[(i + 1) % f.face.length]]
        const shared = front.some((g) => g !== f && g.face.some((u, e) => same(u, w) && same(g.face[(e + 1) % g.face.length], v)))
        const char = flat > 2.4 ? '-' : flat < 0.45 ? '|' : dx * dy > 0 ? '\\' : '/'
        for (let j = 0; j <= steps; j++) {
          const t = j / steps
          const layer = layerOf(v[2] + (w[2] - v[2]) * t)
          const on = o.on[layer] > 0.5
          // Uno spigolo orizzontale dentro alla parte accesa sembrerebbe un buco
          if (on && shared && flat > 2.4) continue
          grid.put(((p[0] + (q[0] - p[0]) * t) / cw) | 0, ((p[1] + (q[1] - p[1]) * t) / ch) | 0, char, layer === me ? white : on ? rim : empty, 1)
        }
      })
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
    draw(dt, grid) {
      hit = null
      for (const o of all) {
        o.on ||= o.cells.map(() => 0)
        o.cells.forEach((c, j) => {
          const want = s.calm || s.T * 22 > j ? c.part || 0 : 0
          o.on[j] += (want - o.on[j]) * (s.calm ? 1 : ease(dt, 7))
        })
        const want = o.pct / 100
        o.full = s.calm || Math.abs(want - o.full) < 0.003 ? want : o.full + (want - o.full) * ease(dt, 3.2)
        drawFigure(o, dt, grid)
      }
      return hit
    },
  }
}
