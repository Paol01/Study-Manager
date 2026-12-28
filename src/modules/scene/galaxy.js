import { nearest, node, partOf } from './shapes.js'
import { WHITE, clamp, css, ease, mix } from './stage.js'

// Stile «Galassia»: le lezioni sono stelle lungo un braccio a spirale, dal centro verso fuori, e la polvere
// attorno si accende fin dove si è arrivati. Nella Home ogni materia è un braccio della stessa galassia, nel
// Programma una galassia sua, negli Esami un pianeta con l'anello; nelle altre pagine gli elementi sono comete.
const TURN = 3.3 // quanto si avvolge un braccio, in radianti
const HOME_SIZE = 10
const SMALL_SIZE = 3.7
const RING = 46 // puntini dell'anello di un pianeta
const DIM = [118, 108, 196] // polvere spenta
const bell = () => Math.random() + Math.random() + Math.random() - 1.5

export function galaxyPainter(s) {
  const core = s.colorOf('--scene-line')
  const { hub: withHubs, avenue } = s.options
  const sky = Array.from({ length: 150 }, () => [Math.random(), Math.random(), Math.random()])
  let planets = false
  let arms = [] // { hub, X, Y, size, off, list, lit }
  let dust = []
  let spin = 0

  // Una galassia per tutte le materie (Home) o una per materia (Programma)
  const arrangeSpiral = (byHub) => {
    const n = byHub.size
    const perRow = s.wide && n < 5 ? n : Math.ceil(Math.sqrt(n))
    const rows = Math.ceil(n / perRow)
    const gap = SMALL_SIZE * 2 + 1
    let k = 0
    for (const [hub, list] of byHub) {
      const row = Math.floor(k / perRow)
      const inRow = Math.min(perRow, n - row * perRow)
      const arm = avenue
        ? { X: ((k % perRow) - (inRow - 1) / 2) * gap, Y: (row - (rows - 1) / 2) * gap, size: SMALL_SIZE, off: k * 1.3 }
        : { X: 0, Y: 0, size: HOME_SIZE, off: 0.5 + (k * Math.PI * 2) / n }
      const lit = list.reduce((sum, b) => sum + (b.part || 0), 0) / list.length
      arms.push({ ...arm, hub, list, lit })
      list.forEach((b, i) => (b.t = 0.22 + (0.76 * (i + 0.5)) / list.length))
      k++
    }
    const amount = s.wide ? 700 : 340
    for (const arm of arms) {
      // Le galassie piccole hanno due bracci: uno con le lezioni, uno di sola polvere
      for (let i = 0; i < amount * (avenue ? 0.6 : 1); i++) {
        const t = 0.06 + 0.96 * Math.random() ** 0.75
        const other = avenue && i % 3 === 0
        dust.push({
          arm,
          r: t * arm.size,
          a: arm.off + t * TURN + bell() * 0.42 * (1.15 - t * 0.5) + (other ? Math.PI : 0),
          z: bell() * 0.11 * arm.size * (1.15 - t),
          on: !other && t < 0.2 + 0.8 * arm.lit,
          size: 0.7 + Math.random() * 1.6,
          white: Math.random() < 0.15,
          dx: 0,
          dy: 0,
        })
      }
    }
    // Il giro è continuo: si inquadra il cerchio intero, così la galassia non cambia misura mentre ruota
    painter.frame = arms.flatMap((arm) =>
      Array.from({ length: 12 }, (_, i) => [arm.X + arm.size * Math.cos((i * Math.PI) / 6), arm.Y + arm.size * Math.sin((i * Math.PI) / 6), 0])
    )
    painter.pitch = 0.72
    turn()
  }

  // Porta stelle e nomi delle materie dove li ha messi la rotazione
  const turn = () => {
    for (const arm of arms) {
      for (const b of arm.list) {
        const a = arm.off + b.t * TURN + spin
        b.X = arm.X + b.t * arm.size * Math.cos(a)
        b.Y = arm.Y + b.t * arm.size * Math.sin(a)
        b.h = 0.1
      }
      const a = arm.off + TURN * 1.02 + spin
      Object.assign(arm.hub, { X: arm.X + arm.size * Math.cos(a), Y: arm.Y + arm.size * Math.sin(a), Z: 0 })
    }
  }

  const arrange = () => {
    arms = []
    dust = []
    painter.frame = null
    const byHub = new Map()
    for (const b of s.blocks) byHub.set(b.hub, [...(byHub.get(b.hub) || []), b])
    planets = withHubs && [...byHub.values()].every((list) => list.length === 1)
    if (planets) {
      for (const b of s.blocks) {
        b.h = 2.2
        b.r = 2.9
        b.hub.Z = 4.2
      }
    } else if (withHubs || avenue) arrangeSpiral(byHub)
    else {
      for (const b of s.blocks) {
        b.h = Math.max(b.h, 0.5)
        // La coda della cometa: fitta vicino alla testa, larga e rada in basso
        for (let i = 0; i < 14 + b.h * 16; i++) {
          const u = Math.random()
          dust.push({ b, u, x: bell() * 0.5 * (1.1 - u), y: bell() * 0.5 * (1.1 - u), size: 0.7 + Math.random() * 1.5, white: Math.random() < 0.12 })
        }
      }
    }
  }

  const speck = (p, size, fill) => {
    const r = (size * p[3]) / 30
    s.ctx.fillStyle = fill
    if (r <= 1.2) return s.ctx.fillRect(p[0] - r, p[1] - r, r * 2, r * 2)
    s.ctx.beginPath()
    s.ctx.arc(p[0], p[1], r, 0, 7)
    s.ctx.fill()
  }

  // Alone schiacciato dalla prospettiva, come un disco visto di lato
  const glow = (X, Y, radius, color, strength) => {
    const o = s.project(X, Y, 0)
    const r = radius * o[3]
    const { ctx } = s
    ctx.save()
    ctx.translate(o[0], o[1])
    ctx.scale(1, 0.66)
    const g = ctx.createRadialGradient(0, 0, 0, 0, 0, r)
    g.addColorStop(0, css(mix(color, WHITE, 0.6), 0.95 * strength))
    g.addColorStop(0.16, css(color, 0.55 * strength))
    g.addColorStop(0.5, css(s.gridColor, 0.2 * strength))
    g.addColorStop(1, css(s.gridColor, 0))
    ctx.fillStyle = g
    ctx.beginPath()
    ctx.arc(0, 0, r, 0, 7)
    ctx.fill()
    ctx.restore()
  }

  const drawSpiral = (dt) => {
    if (!s.hover && !s.calm && !s.mouse.drag) spin += dt * 0.045
    turn()
    if (avenue) for (const arm of arms) glow(arm.X, arm.Y, arm.size * 0.7, mix(core, arm.hub.color, 0.35), 0.8)
    else glow(0, 0, HOME_SIZE * 0.75, core, 1)
    const { hover } = s
    for (const d of dust) {
      const a = d.a + spin
      const X = d.arm.X + d.r * Math.cos(a)
      const Y = d.arm.Y + d.r * Math.sin(a)
      // Vicino al puntatore la polvere gira in un vortice
      const pull = s.near(X, Y, avenue ? 1.6 : 5)
      if (pull > 0.01 || Math.abs(d.dx) + Math.abs(d.dy) > 0.005) {
        const k = pull * (avenue ? 0.5 : 1)
        d.dx += (-Math.sin(a * 3 + d.r) * 1.2 * k - d.dx) * ease(dt, 6)
        d.dy += (Math.cos(a * 3 + d.r) * 1.2 * k - d.dy) * ease(dt, 6)
      }
      const burst = s.wave(X, Y)
      const mine = hover && hover.hub === d.arm.hub
      const p = s.project(X + d.dx, Y + d.dy, d.z + burst * 1.8)
      const bright = clamp((d.on ? 0.8 : 0.36) * (hover && !mine ? 0.45 : 1) + pull * 0.4 + burst * 0.5 + (mine ? 0.2 : 0), 0, 1)
      speck(p, d.size * (d.on ? 1.2 : 0.9) * (1 + pull * 0.6 + burst), css(d.white || burst > 0.4 ? WHITE : d.on || mine ? d.arm.hub.color : DIM, bright))
    }
    for (const b of s.blocks) {
      b.top = s.project(b.X, b.Y, s.wave(b.X, b.Y) * 1.8)
      b.foot = null
    }
  }

  const drawComets = (dt) => {
    for (const b of s.blocks) {
      b.z += (b.h - b.z) * (s.calm ? 1 : ease(dt, 4))
      b.lift = s.near(b.X, b.Y, 3) * 0.3 + s.wave(b.X, b.Y) * 1.4
      b.top = s.project(b.X, b.Y, b.z + b.lift)
      b.foot = s.project(b.X, b.Y, 0)
    }
    // L'orbita su cui poggiano
    const first = s.blocks.reduce((m, b) => (b.X < m.X ? b : m))
    const last = s.blocks.reduce((m, b) => (b.X > m.X ? b : m))
    s.line(s.project(first.X - 1.5, 0, 0), s.project(last.X + 1.5, 0, 0), css(s.gridColor, 0.45), 1.2)
    for (const { b, u, x, y, size, white } of dust) {
      const z = u * b.z
      const on = partOf(b) > 0 || b.seg?.length
      const color = b.seg?.length ? segAt(b, u * b.h) : b.rgb
      const p = s.project(b.X + x, b.Y + y, z + b.lift * u)
      speck(p, size * (on ? 1.25 : 0.85), css(white ? WHITE : on ? color : mix(DIM, color, 0.4), (on ? 0.35 + u * 0.6 : 0.22 + u * 0.3) + b.glow * 0.2))
    }
  }

  const segAt = (b, z) => {
    let top = 0
    for (const seg of b.seg) if (z <= (top += seg.h)) return seg.rgb
    return b.seg.at(-1).rgb
  }

  // Un pianeta con l'anello acceso quanto il Programma fatto
  const drawPlanet = (b, dt) => {
    b.z += (b.h - b.z) * (s.calm ? 1 : ease(dt, 4))
    const c = s.project(b.X, b.Y, b.z)
    const r = 1.25 * c[3] * (1 + b.glow * 0.08)
    const part = partOf(b)
    const ring = (front) => {
      for (let i = 0; i < RING; i++) {
        const share = (i + 0.5) / RING
        const a = share * Math.PI * 2 + (s.calm ? 0 : s.T * 0.06)
        const p = s.project(b.X + 2.4 * Math.cos(a), b.Y + 2.4 * Math.sin(a), b.z + 0.35 * Math.cos(a))
        if (p[2] < c[2] !== front) continue
        const on = share <= part
        if (on) s.dot(p, 5.5 * clamp(p[3] / 30, 0.5, 1.2), css(b.rgb, 0.25))
        speck(p, on ? 3 : 1.5, css(on ? mix(b.rgb, WHITE, 0.35) : DIM, on ? 1 : 0.7))
      }
    }
    ring(false)
    const g = s.ctx.createRadialGradient(c[0] - r * 0.4, c[1] - r * 0.45, r * 0.05, c[0], c[1], r)
    g.addColorStop(0, css(mix(b.rgb, WHITE, 0.6)))
    g.addColorStop(0.45, css(mix(b.rgb, s.bg, 0.15)))
    g.addColorStop(1, css(mix(b.rgb, s.bg, 0.8)))
    s.dot(c, r * 1.5, css(b.rgb, 0.1 + b.glow * 0.1))
    s.dot(c, r, g)
    ring(true)
    b.top = c
    b.foot = null
  }

  const star = (b) => {
    const { hover, ctx } = s
    const part = b.seg?.length ? 1 : partOf(b)
    const color = b.seg?.length ? b.seg.at(-1).rgb : b.rgb
    const spiral = arms.length > 0
    const r = (spiral ? (avenue ? 3.8 : 5) : 6.5) * clamp(b.top[3] / 30, 0.6, 1.3) * (1 + b.glow * 0.8)
    const dim = spiral && hover && hover.hub !== b.hub ? 0.4 : 1
    node(s, b.top, r, part >= 1 ? mix(color, WHITE, 0.55) : color, part, b.glow, dim)
    // Raggi: sempre sulle comete accese, sulle altre stelle solo quando le indichi
    const ray = b.now ? 24 : !spiral && part >= 1 ? 15 + b.glow * 12 : b.glow * 26
    if (ray < 1) return
    ctx.lineCap = 'round'
    for (const [x, y] of [[1, 0], [0, 1]]) s.line([b.top[0] - x * ray, b.top[1] - y * ray], [b.top[0] + x * ray, b.top[1] + y * ray], css(WHITE, 0.75 * dim), 1.3)
    ctx.lineCap = 'butt'
  }

  const painter = {
    arrange,
    frame: null,
    draw(dt) {
      for (const [x, y, z] of sky) {
        s.ctx.fillStyle = css(WHITE, 0.1 + z * 0.45)
        const size = 0.7 + z * 1.3
        s.ctx.fillRect(x * s.W - s.shift * 30 * z, y * s.H, size, size)
      }
      for (const b of s.blocks) b.glow += ((s.hover === b ? 1 : 0) - b.glow) * ease(dt, 12)
      if (planets) [...s.blocks].sort((a, b) => a.Y - b.Y).forEach((b) => drawPlanet(b, dt))
      else if (arms.length) drawSpiral(dt)
      else drawComets(dt)
      return nearest(s, planets ? 70 : arms.length ? 24 : 26)
    },
    after() {
      const { hover, T } = s
      if (planets) return
      // La rotta della materia che stai guardando, con un puntino che la percorre
      const arm = hover && arms.find((a) => a.hub === hover.hub)
      if (arm) {
        const { list } = arm
        list.slice(1).forEach((b, i) => s.line(list[i].top, b.top, css(b.rgb, partOf(b) ? 1 : 0.5), partOf(b) ? 2.4 : 1.2))
        const at = (T * 5) % Math.max(1, list.length - 1)
        const a = list[Math.floor(at)].top
        const b = (list[Math.floor(at) + 1] || list[0]).top
        s.dot([a[0] + (b[0] - a[0]) * (at % 1), a[1] + (b[1] - a[1]) * (at % 1)], 4, '#fff')
      }
      s.blocks.forEach(star)
    },
    hubMark(h, p, z) {
      if (!planets) s.dot(p, 3.5 * z, css(h.color))
    },
  }
  return painter
}
