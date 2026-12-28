import { clamp, css, ease, mix, WHITE } from './stage.js'

// Simboli del Terminale nella scena con le materie (Home ed Esami): ogni materia ha il suo, scelto dal nome.
// Il tratto è diviso fra le lezioni e si accende fin dove sono studiate. Tre modi di disegnarli: 'simboli'
// (caratteri luminosi lungo il tratto), 'neon' (linee) e 'ascii' (lettere scelte in base alla forma).
const TAU = Math.PI * 2
const SLICES = 24 // pezzi di un simbolo quando la materia ha una voce sola (Esami)
const UP = 3.6
const GAP = 8.2
const TYPES = [
  [/geometri|algebra|lineare/i, 'geometria'],
  [/analisi|calcolo|matematic/i, 'analisi'],
  [/informatic|programm|algoritm|comput|software|reti/i, 'informatica'],
]
const typeOf = (name) => TYPES.find(([re]) => re.test(name))?.[1] || 'altro'

// ---------- Tratti: ogni tratto è un elenco di punti [x, y (verso chi guarda), z], in un cubo di lato 6 ----------
const curve = (n, f) => Array.from({ length: n + 1 }, (_, i) => f(i / n))
const box = (w, h, y = 0, x = 0, z = 0) => [[x - w, y, z - h], [x + w, y, z - h], [x + w, y, z + h], [x - w, y, z + h], [x - w, y, z - h]]
const stroke = (pts, more) => ({ pts, ...more })

// Spigoli di un solido: le coppie di vertici alla distanza minima
function solid(vertices) {
  const far = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2])
  const pairs = vertices.flatMap((a, i) => vertices.slice(i + 1).map((b) => [a, b]))
  const side = Math.min(...pairs.map(([a, b]) => far(a, b)))
  return pairs.filter(([a, b]) => far(a, b) < side * 1.01).sort((p, q) => p[0][2] + p[1][2] - q[0][2] - q[1][2])
}
const cube = (r) => solid([-r, r].flatMap((x) => [-r, r].flatMap((y) => [-r, r].map((z) => [x, y, z]))))
const G = (1 + Math.sqrt(5)) / 2
const icosahedron = (r) => solid([-1, 1].flatMap((a) => [-G, G].flatMap((b) => [[0, a, b], [a, b, 0], [b, 0, a]])).map((v) => v.map((q) => (q * r) / 1.9)))
const octahedron = (r) => solid([[r, 0, 0], [-r, 0, 0], [0, r, 0], [0, -r, 0], [0, 0, r], [0, 0, -r]])

const f = (x) => 1.55 * Math.sin(x * 1.5 + 0.4) * Math.exp(-0.09 * x) + 0.22 * x
const axes = [stroke([[-3, 0, -2.2], [3.1, 0, -2.2]], { thin: true, arrow: true }), stroke([[-2.4, 0, -2.9], [-2.4, 0, 3]], { thin: true, arrow: true })]
// Integrale: due uncini che si richiudono e un'asta inclinata; d sposta il tratto di lato, per farlo spesso
const bezier = (a, b, c, e) => (u) => [0, 1].map((k) => (1 - u) ** 3 * a[k] + 3 * (1 - u) ** 2 * u * b[k] + 3 * (1 - u) * u * u * c[k] + u ** 3 * e[k])
const integral = (d) => {
  const hook = bezier([1.45, 1.75], [1.35, 3.05], [0.45, 3.1], [0.22, 1.7])
  const top = curve(16, hook)
  const spine = [...top, ...top.map(([x, z]) => [-x, -z]).reverse()]
  return spine.map(([x, z], i) => {
    const [a, b] = [spine[Math.max(0, i - 1)], spine[Math.min(spine.length - 1, i + 1)]]
    const long = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1
    return [x - ((b[1] - a[1]) / long) * d, d * 0.4, z + ((b[0] - a[0]) / long) * d]
  })
}
const brace = (s, y, d) => curve(40, (u) => {
  const a = u * 2 - 1
  const b = Math.abs(a)
  const tip = Math.exp(-((b / 0.13) ** 2)) * 0.62
  const end = Math.max(0, b - 0.8) / 0.2
  return [s * (1.75 + tip - 0.72 * end ** 2 + d), y, a * 2.6]
})

const SHAPES = {
  neon: {
    geometria: { strokes: icosahedron(2.75).map((e) => stroke(e)), nodes: true, spin: 0.35, tilt: 0.25 },
    analisi: { strokes: [...axes, stroke(curve(90, (u) => [-2.4 + u * 5.1, 0, f(-2.4 + u * 5.1) + 0.2]), { graph: true })], sway: 0.42, tilt: 0.05 },
    informatica: { chip: true, sway: 0.32, tilt: 0.24 },
    altro: { strokes: octahedron(2.9).map((e) => stroke(e)), nodes: true, spin: 0.35, tilt: 0.25 },
  },
  simboli: {
    geometria: { strokes: cube(1.95).map((e) => stroke(e)), nodes: true, spin: 0.35, tilt: 0.5, chars: '#%&@' },
    analisi: { strokes: [-0.34, 0, 0.34].map((d) => stroke(integral(d))), sway: 0.4, tilt: 0.05, chars: 'dx∂Σ∫+=π' },
    informatica: { strokes: [-1, 1].flatMap((s) => [-0.62, -0.28, 0.06].map((d) => stroke(brace(s, d * 0.5, d)))), sway: 0.4, tilt: 0.05, chars: '01;01()', cursor: true },
    altro: { strokes: octahedron(2.8).map((e) => stroke(e)), nodes: true, spin: 0.35, tilt: 0.3, chars: '*+x' },
  },
}

// Chip: contorno, piedini e piste che finiscono in un nodo
function chip() {
  const out = [stroke(box(1.45, 1.45)), stroke(box(0.8, 0.8), { thin: true }), stroke([[-0.4, 0, -0.4], [0.4, 0, -0.4], [0.4, 0, 0.4], [-0.4, 0, 0.4], [-0.4, 0, -0.4]])]
  const spin = (p, q) => p.map(([x, y, z]) => [[x, y, z], [-z, y, x], [-x, y, -z], [z, y, -x]][q])
  for (let q = 0; q < 4; q++) {
    for (const i of [-2, -1, 0, 1, 2]) {
      const x = i * 0.52
      const bend = Math.sign(i) * (Math.abs(i) === 2 ? 0.75 : 0.4)
      const top = i === 0 ? 2.95 : Math.abs(i) === 2 ? 2.55 : 2.85
      const path = i === 0 ? [[x, 0, 1.45], [x, 0, top]] : [[x, 0, 1.45], [x, 0, 1.95], [x + bend, 0, 1.95 + Math.abs(bend)], [x + bend, 0, Math.max(top, 1.96 + Math.abs(bend))]]
      out.push(stroke(spin(path, q), { trace: true }))
    }
  }
  return out
}

// Un tratto diventa una fila di punti a passo costante, ognuno con la sua lezione
function sample(strokes, step, n, byHeight) {
  const paths = strokes.map((k) => {
    const pts = [k.pts[0]]
    for (let i = 1; i < k.pts.length; i++) {
      const [a, b] = [k.pts[i - 1], k.pts[i]]
      const m = Math.max(1, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]) / step))
      for (let j = 1; j <= m; j++) pts.push(a.map((q, e) => q + ((b[e] - q) * j) / m))
    }
    return { ...k, pts }
  })
  // Gli assi non contano; i tratti affiancati si accendono insieme, per altezza
  const counted = paths.filter((p) => !p.arrow)
  const total = counted.reduce((t, p) => t + p.pts.length, 0)
  let at = 0
  for (const p of paths) {
    if (p.arrow) p.cell = p.pts.map(() => 0)
    else if (byHeight) p.cell = p.pts.map((q) => clamp(Math.floor(((q[2] + 2.8) / 5.6) * n), 0, n - 1))
    else p.cell = p.pts.map(() => Math.min(n - 1, Math.floor((at++ / total) * n)))
  }
  return paths
}

// ---------- ASCII: ogni cella prende la lettera che somiglia di più al pezzo di disegno che copre ----------
const SUB = [3, 5]
let letters = null
function lettersOf(font) {
  if (letters?.font === font) return letters.list
  const c = document.createElement('canvas')
  const [w, h] = [18, 30]
  Object.assign(c, { width: w, height: h })
  const x = c.getContext('2d', { willReadFrequently: true })
  const list = []
  for (let code = 32; code < 127; code++) {
    x.fillStyle = '#000'
    x.fillRect(0, 0, w, h)
    x.fillStyle = '#fff'
    x.font = `700 27px ${font}`
    x.textAlign = 'center'
    x.textBaseline = 'middle'
    x.fillText(String.fromCharCode(code), w / 2, h / 2)
    const data = x.getImageData(0, 0, w, h).data
    const v = new Float32Array(SUB[0] * SUB[1])
    for (let i = 0; i < w * h; i++) v[Math.floor(((i % w) / w) * SUB[0]) + SUB[0] * Math.floor((((i / w) | 0) / h) * SUB[1])] += data[i * 4] / 255 / ((w * h) / v.length)
    list.push({ char: String.fromCharCode(code), v })
  }
  const top = Math.max(...list.flatMap((l) => [...l.v]))
  for (const l of list) l.v = l.v.map((q) => q / top)
  letters = { font, list }
  return list
}
// Disegni a riempimento in un quadrato da -1 a 1: x è il contesto, t il tempo
const FLAT = {
  geometria(x) {
    x.lineWidth = 0.13
    for (const s of [-1, 1]) {
      x.beginPath()
      x.moveTo(s * 0.68, -0.9)
      x.lineTo(s * 0.93, -0.9)
      x.lineTo(s * 0.93, 0.9)
      x.lineTo(s * 0.68, 0.9)
      x.stroke()
    }
    x.font = '800 0.56px "JetBrains Mono", monospace'
    ;['102', '031', '410'].forEach((r, i) => [...r].forEach((c, j) => x.fillText(c, (j - 1) * 0.48, (i - 1) * 0.58 + 0.02)))
  },
  analisi(x) {
    x.lineWidth = 0.24
    x.lineCap = 'round'
    x.beginPath()
    x.moveTo(0.56, -0.66)
    x.bezierCurveTo(0.5, -1.02, 0.12, -1, 0.05, -0.55)
    x.lineTo(-0.1, 0.55)
    x.bezierCurveTo(-0.17, 1, -0.55, 1.02, -0.61, 0.66)
    x.stroke()
    x.beginPath()
    x.arc(0.54, -0.66, 0.15, 0, TAU)
    x.arc(-0.59, 0.66, 0.15, 0, TAU)
    x.fill()
  },
  informatica(x, t) {
    x.lineWidth = 0.1
    x.strokeRect(-0.94, -0.76, 1.88, 1.52)
    x.fillRect(-0.94, -0.76, 1.88, 0.2)
    x.lineWidth = 0.2
    x.lineJoin = 'miter'
    x.beginPath()
    x.moveTo(-0.62, -0.26)
    x.lineTo(-0.2, 0.08)
    x.lineTo(-0.62, 0.42)
    x.stroke()
    if (Math.floor(t * 1.6) % 2 === 0) x.fillRect(0, 0.32, 0.56, 0.17)
  },
  altro(x, t, name) {
    x.font = '800 2px "JetBrains Mono", monospace'
    x.fillText(name.trim()[0]?.toUpperCase() || '?', 0, 0.06)
  },
}

export function symbolPainter(s, kind) {
  const font = getComputedStyle(s.ctx.canvas).fontFamily
  let all = []
  const setup = (list) => {
    all = list.map((o, i) => {
      const alone = o.list.length === 1
      const n = alone ? SLICES : o.list.length
      const cells = Array.from({ length: n }, (_, j) => {
        const b = alone ? o.list[0] : o.list[j]
        return { b, on: 0, part: b.now ? 1 : alone ? ((j + 0.5) / n <= (b.part || 0) ? 1 : 0) : b.part || 0 }
      })
      const name = o.hub.g.name || ''
      return { ...o, i, n, alone, cells, name, type: typeOf(name), spin: i, lean: [0, 0] }
    })
  }
  const place = () => {
    all.forEach(({ hub, list }, i) => {
      const level = Math.floor(i / 5)
      const size = Math.min(5, all.length - level * 5)
      Object.assign(hub, { X: ((i % 5) - (size - 1) / 2) * GAP, Y: 0, up: UP + level * 9 })
      hub.Z = hub.up + 3.5
      for (const b of list) Object.assign(b, { X: hub.X, Y: 0, h: hub.up + 3.1, r: 2.6 })
    })
  }
  const off = (o) => mix(o.hub.color, s.bg, 0.4)
  const tone = (o, c) => (c.b === s.hover && !o.alone ? WHITE : mix(off(o), o.hub.color, c.on))
  // Il simbolo segue un po' il puntatore quando gli passa vicino
  const poseOf = (o, shape, dt) => {
    const p = s.project(o.hub.X, 0, o.hub.up)
    const reach = p[3] * 5
    const near = s.mouse.on && !s.calm ? clamp(1.4 - Math.hypot(s.mouse.x - p[0], s.mouse.y - p[1]) / reach, 0, 1) : 0
    const want = [((s.mouse.x - p[0]) / reach) * 1.1 * near, ((s.mouse.y - p[1]) / reach) * 0.8 * near]
    o.lean = o.lean.map((q, e) => q + (want[e] - q) * (s.calm ? 1 : ease(dt, 6)))
    if (!s.calm) o.spin += dt * (shape.spin ? shape.spin * (1 - near * 0.8) : 0.55)
    const turn = shape.spin ? o.spin : (s.calm ? 0.3 : Math.sin(o.spin) * shape.sway) * (1 - near * 0.6)
    return { p, turn: turn + o.lean[0], tilt: shape.tilt + o.lean[1], float: s.calm ? 0 : Math.sin(s.T * 0.8 + o.i * 1.9) * 0.1 }
  }
  const turner = (o, { turn, tilt, float }) => {
    const [ca, sa, ct, st] = [Math.cos(turn), Math.sin(turn), Math.cos(tilt), Math.sin(tilt)]
    const [cs, sn] = s.turn
    const size = 1 + s.wave(o.hub.X, 0) * 0.12
    return ([x, y, z]) => {
      const rx = (x * ca - y * sa) * size
      const ry = (x * sa + y * ca) * size
      const y2 = ry * ct + z * size * st
      return s.project(o.hub.X + rx * cs + y2 * sn, -rx * sn + y2 * cs, o.hub.up + float + z * size * ct - ry * st)
    }
  }
  let best = null
  let near = 0
  const aim = (c, p) => {
    if (!s.mouse.on) return
    const d = Math.hypot(p[0] - s.mouse.x, p[1] - s.mouse.y)
    if (d < near) [near, best] = [d, [c, p]]
  }
  const pathsOf = (o, shape, step) => {
    if (o.paths?.step !== step) o.paths = Object.assign(sample(shape.chip ? chip() : shape.strokes, step, o.n, kind === 'simboli' && !shape.nodes), { step })
    return o.paths
  }
  const depthOf = (p, mid) => clamp(0.5 - (p[2] - mid) / 5.5, 0, 1)
  const glow = (p, r, col, a) => {
    const g = s.ctx.createRadialGradient(p[0], p[1], 0, p[0], p[1], r)
    g.addColorStop(0, css(col, a))
    g.addColorStop(1, css(col, 0))
    s.ctx.fillStyle = g
    s.ctx.fillRect(p[0] - r, p[1] - r, r * 2, r * 2)
  }

  // ---------- Neon ----------
  const drawNeon = (o, dt) => {
    const { ctx } = s
    const shape = SHAPES.neon[o.type]
    const pose = poseOf(o, shape, dt)
    const at = turner(o, pose)
    const mid = pose.p[2]
    // All'inizio il tubo sfarfalla, come quando si accende
    const start = s.calm ? 1 : clamp((s.T - 0.15 - o.i * 0.22) * 1.6, 0, 1)
    const flash = start < 1 && Math.sin(s.T * 47 + o.i * 9) < -0.2 ? 0.25 : 1
    glow(pose.p, pose.p[3] * 4.4, o.hub.color, 0.13 * start * flash)
    ctx.lineCap = ctx.lineJoin = 'round'
    ctx.globalCompositeOperation = 'lighter'
    for (const path of pathsOf(o, shape, 0.16)) {
      const pts = path.pts.map(at)
      const shownTo = path.graph && !s.calm ? Math.min(pts.length, Math.ceil(pts.length * clamp((s.T - 0.6) / 2.2, 0, 1))) : pts.length
      // Area sotto alla curva, a tratteggio
      if (path.graph) {
        for (let i = 2; i < shownTo; i += 2) {
          const foot = at([path.pts[i][0], 0, -2.2])
          s.line(pts[i], foot, css(tone(o, o.cells[path.cell[i]]), 0.1 + 0.16 * o.cells[path.cell[i]].on), 1)
        }
      }
      // Pezzi di tratto con la stessa lezione, dal più largo e tenue al più sottile e chiaro
      for (let a = 0; a < shownTo - 1; ) {
        let b = a + 1
        while (b < shownTo - 1 && path.cell[b] === path.cell[a]) b++
        const c = o.cells[path.cell[a]]
        const col = path.thin ? mix(tone(o, c), s.bg, 0.3) : tone(o, c)
        const deep = 0.45 + 0.55 * depthOf(pts[(a + b) >> 1], mid)
        ctx.beginPath()
        for (let i = a; i <= b; i++) ctx[i === a ? 'moveTo' : 'lineTo'](pts[i][0], pts[i][1])
        const power = start * flash * deep
        const w = path.thin ? 1.4 : path.trace ? 1.8 : 2.4
        for (const [wide, alpha] of [[w * 7, 0.07 + 0.08 * c.on], [w * 3.4, 0.12 + 0.2 * c.on], [w, 0.75 + 0.25 * c.on]]) {
          ctx.lineWidth = wide
          ctx.strokeStyle = css(col, alpha * power)
          ctx.stroke()
        }
        if (c.on > 0.4 && !path.thin) {
          ctx.lineWidth = w * 0.45
          ctx.strokeStyle = css(mix(col, WHITE, 0.75), 0.85 * c.on * power)
          ctx.stroke()
        }
        for (let i = a; i < b; i++) aim(c, pts[i])
        a = b
      }
      const last = pts[shownTo - 1]
      const c = o.cells[path.cell[shownTo - 1]]
      if (path.arrow) {
        const back = pts[pts.length - 3]
        const angle = Math.atan2(last[1] - back[1], last[0] - back[0])
        for (const d of [2.6, -2.6]) s.line(last, [last[0] + Math.cos(angle + d) * 10, last[1] + Math.sin(angle + d) * 10], css(mix(tone(o, c), s.bg, 0.3), 0.9 * start), 1.6)
      }
      if (path.trace) {
        s.dot(last, 3.4, css(tone(o, c), (0.5 + 0.5 * c.on) * start * flash))
        // Un impulso corre lungo la pista
        const u = ((s.T * 0.55 + path.cell[0] * 0.37 + pts.length * 0.13) % 1.6) / 1
        if (!s.calm && u < 1 && c.on > 0.3) glow(pts[Math.floor(u * (pts.length - 1))], 11, mix(o.hub.color, WHITE, 0.6), 0.95)
      }
      if (path.graph && !s.calm) {
        const u = s.T < 2.8 ? 1 : 0.5 - 0.5 * Math.cos((s.T - 2.8) * 0.7 + Math.PI)
        const q = pts[Math.floor(clamp(u, 0, 1) * (shownTo - 1))]
        if (q) {
          glow(q, 22, mix(o.hub.color, WHITE, 0.5), 0.8)
          s.dot(q, 3.6, css(WHITE, start))
        }
      }
      if (shape.nodes) for (const q of [pts[0], last]) {
        glow(q, 13, o.hub.color, (0.2 + 0.45 * c.on) * start * flash)
        s.dot(q, 2.4, css(mix(tone(o, c), WHITE, 0.5 * c.on), start * flash))
      }
    }
    ctx.globalCompositeOperation = 'source-over'
    ctx.lineCap = 'butt'
  }

  // ---------- Simboli fatti di caratteri luminosi ----------
  const drawChars = (o, dt) => {
    const { ctx } = s
    const shape = SHAPES.simboli[o.type]
    const pose = poseOf(o, shape, dt)
    const at = turner(o, pose)
    const mid = pose.p[2]
    const k = pose.p[3]
    const size = clamp(k * 0.27, 8, 15)
    const step = Math.round(((size * 0.92) / k) * 50) / 50
    glow(pose.p, k * 4.2, o.hub.color, 0.12)
    const list = []
    pathsOf(o, shape, step).forEach((path, n) => {
      path.pts.forEach((q, i) => {
        const p = at(q)
        const c = o.cells[path.cell[i]]
        aim(c, p)
        list.push({ p, c, seed: n * 131 + i * 17, big: shape.nodes && (i === 0 || i === path.pts.length - 1) })
      })
    })
    list.sort((a, b) => b.p[2] - a.p[2])
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    const beat = s.calm ? 0 : Math.floor(s.T * 5)
    const scan = s.calm ? -99 : pose.p[1] + (((s.T * 0.35 + o.i * 0.2) % 1.5) - 0.75) * k * 8
    let used = ''
    for (const { p, c, seed, big } of list) {
      const deep = depthOf(p, mid)
      const px = Math.round((big ? 1.5 : 0.82 + 0.36 * deep) * size)
      const f = `800 ${px}px ${font}`
      if (f !== used) ctx.font = used = f
      const chars = shape.chars
      const flick = (seed + beat) % 23 === 0
      const char = big ? (c.on > 0.5 ? '@' : 'o') : chars[(seed + (flick ? beat : 0)) % chars.length]
      const lineOf = Math.exp(-(((p[1] - scan) / 16) ** 2))
      const col = mix(tone(o, c), WHITE, clamp((flick ? 0.6 : 0.12 * deep) * c.on + lineOf * 0.55, 0, 1))
      const alpha = (0.42 + 0.58 * deep) * (0.78 + 0.22 * c.on)
      if (c.on > 0.4) {
        // Alone: la stessa lettera, più larga e tenue
        ctx.globalAlpha = 0.16 * alpha
        ctx.lineWidth = 6
        ctx.strokeStyle = css(o.hub.color)
        ctx.strokeText(char, p[0], p[1])
      }
      ctx.globalAlpha = alpha
      ctx.fillStyle = css(col)
      ctx.fillText(char, p[0], p[1])
    }
    ctx.globalAlpha = 1
    if (shape.cursor && (s.calm || Math.floor(s.T * 1.6) % 2 === 0)) {
      const q = [[-0.55, 0, -0.95], [0.55, 0, -0.95], [0.55, 0, -0.62], [-0.55, 0, -0.62]].map(at)
      s.poly(q, css(mix(o.hub.color, WHITE, 0.3)), css(o.hub.color, 0.4), 5)
    }
  }

  // ---------- ASCII ----------
  const sheet = document.createElement('canvas')
  const ink = sheet.getContext('2d', { willReadFrequently: true })
  const ascii = (o, w, h, turn) => {
    const [W, H] = [w * SUB[0], h * SUB[1]]
    if (sheet.width !== W || sheet.height !== H) Object.assign(sheet, { width: W, height: H })
    ink.setTransform(1, 0, 0, 1, 0, 0)
    ink.fillStyle = '#000'
    ink.fillRect(0, 0, W, H)
    ink.textAlign = 'center'
    ink.textBaseline = 'middle'
    const layers = 9
    for (let l = layers; l >= 0; l--) {
      // Spessore: le copie dietro sono spostate dal lato opposto a dove guarda il simbolo
      const d = l / layers
      const g = l ? 70 + 34 * (1 - d) : 255
      ink.setTransform((W / 2) * 0.86 * Math.cos(turn), 0, 0, (H / 2) * 0.86, W / 2 - Math.sin(turn) * d * W * 0.17, H / 2 + d * H * 0.035)
      ink.fillStyle = ink.strokeStyle = `rgb(${g} ${g} ${g})`
      FLAT[o.type](ink, s.calm ? 0 : s.T, o.name)
    }
    const data = ink.getImageData(0, 0, W, H).data
    const known = lettersOf(font)
    const out = []
    const v = new Float32Array(SUB[0] * SUB[1])
    for (let r = 0; r < h; r++) {
      for (let q = 0; q < w; q++) {
        let sum = 0
        for (let e = 0; e < v.length; e++) {
          v[e] = data[((r * SUB[1] + ((e / SUB[0]) | 0)) * W + q * SUB[0] + (e % SUB[0])) * 4] / 255
          sum += v[e]
        }
        if (sum < 0.5) continue
        let pick = known[0]
        let score = 1e9
        for (const l of known) {
          let miss = 0
          for (let e = 0; e < v.length && miss < score; e++) miss += (l.v[e] - v[e] * 0.95) ** 2
          if (miss < score) [score, pick] = [miss, l]
        }
        if (pick.char !== ' ') out.push({ q, r, char: pick.char, front: sum / v.length > 0.45 || Math.max(...v) > 0.8 })
      }
    }
    return out
  }
  const drawAscii = (o, dt) => {
    const { ctx } = s
    const pose = poseOf(o, { sway: 0.5, tilt: 0 }, dt)
    const k = pose.p[3]
    const size = clamp(Math.round(k * 0.2), 7, 11)
    const cw = size * 0.6
    const ch = size
    const w = Math.round((k * 6.6) / cw)
    const h = Math.round((k * 6.6) / ch)
    // Le lettere si ricalcolano una decina di volte al secondo: basta e pesa poco
    if (!o.art || s.T - o.at > 0.09 || o.art.w !== w) {
      o.art = Object.assign(ascii(o, w, h, pose.turn), { w })
      o.at = s.T
    }
    const x0 = pose.p[0] - (w * cw) / 2
    const y0 = pose.p[1] - pose.float * k - (h * ch) / 2
    glow(pose.p, k * 4.2, o.hub.color, 0.12)
    ctx.font = `800 ${size * 1.04}px ${font}`
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    const sweep = s.calm ? -99 : ((s.T * 0.4 + o.i * 0.25) % 2.2) * (w + h) - h
    for (const { q, r, char, front } of o.art) {
      const c = o.cells[clamp(Math.floor((1 - (r - h * 0.07) / (h * 0.86)) * o.n), 0, o.n - 1)]
      const p = [x0 + (q + 0.5) * cw, y0 + (r + 0.5) * ch]
      aim(c, p)
      const shine = front ? Math.exp(-(((q + r - sweep) / 5) ** 2)) : 0
      const col = front ? mix(tone(o, c), WHITE, shine * 0.7 + 0.08 * c.on) : mix(tone(o, c), s.bg, 0.5)
      ctx.fillStyle = css(col)
      ctx.fillText(char, p[0], p[1])
    }
  }

  const draw = { simboli: drawChars, neon: drawNeon, ascii: drawAscii }[kind]
  return {
    arrange(list) {
      setup(list)
      place()
    },
    draw(dt) {
      best = null
      near = 14
      for (const o of all) {
        o.cells.forEach((c, j) => {
          const want = s.calm || s.T * 20 > j ? c.part : 0
          c.on += (want - c.on) * (s.calm ? 1 : ease(dt, 6))
        })
        draw(o, dt)
      }
      if (!best) return null
      best[0].b.top = [best[1][0], best[1][1] - 6]
      return best[0].b
    },
  }
}
