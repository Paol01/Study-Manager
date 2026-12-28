import { figurePainter } from './figures.js'
import { clamp, css, ease, mix, WHITE } from './stage.js'

// Stile «Terminale»: la scena 3D è fatta di caratteri. Pavimento, pioggia e blocchi vengono campionati a punti,
// i punti cadono in una griglia di celle con la loro profondità e ogni cella diventa una lettera.
// Con le materie (Home, Esami) sopra ci sono le figure al neon di figures.js, una per materia.
const NOISE = '01<>/\\|{}[]$#%*+=?'
const GLYPHS = [...new Set(`${NOISE}- `)].join('')
const BOX = 0.6

export function asciiPainter(s) {
  const accent = s.colorOf('--home-accent')
  const { hub: withHubs, avenue } = s.options
  const figures = withHubs ? figurePainter(s) : null
  let size = 12
  let cw = 7
  let ch = 13
  let cols = 0
  let lines = 0
  let depth, glyph, color, alpha, owner
  const inks = new Map() // colore → tavola con tutte le lettere già disegnate
  let palette = []
  let drops = []
  let tick = 0

  document.fonts?.ready.then(() => inks.clear())
  const inkOf = (c) => {
    const key = css(c)
    let i = palette.findIndex((p) => p.key === key)
    if (i < 0) i = palette.push({ key }) - 1
    return i
  }
  const sheet = (key) => {
    let canvas = inks.get(key)
    if (canvas) return canvas
    const ratio = Math.min(devicePixelRatio || 1, 2)
    canvas = document.createElement('canvas')
    canvas.width = GLYPHS.length * cw * ratio
    canvas.height = ch * ratio
    const c = canvas.getContext('2d')
    c.scale(ratio, ratio)
    c.font = `700 ${size}px ${getComputedStyle(s.ctx.canvas).fontFamily}`
    c.textAlign = 'center'
    c.textBaseline = 'middle'
    c.fillStyle = key
    ;[...GLYPHS].forEach((g, i) => c.fillText(g, (i + 0.5) * cw, ch / 2))
    inks.set(key, canvas)
    return canvas
  }

  const resize = () => {
    const next = s.W < 620 ? 9 : avenue ? 10 : 12
    if (next !== size) inks.clear()
    size = next
    cw = Math.round(size * 0.6)
    ch = Math.round(size * 1.05)
    const c = Math.ceil(s.W / cw)
    const l = Math.ceil(s.H / ch)
    if (!depth || c !== cols || l !== lines) {
      cols = c
      lines = l
      depth = new Float32Array(c * l)
      glyph = new Uint8Array(c * l)
      color = new Uint8Array(c * l)
      alpha = new Float32Array(c * l)
      owner = new Int16Array(c * l)
      drops = Array.from({ length: Math.ceil(c / 4) }, () => ({ x: (Math.random() * c) | 0, y: Math.random() * l, v: 4 + Math.random() * 9, n: 5 + Math.random() * 10 }))
    }
    depth.fill(1e9)
    owner.fill(-1)
  }

  const plot = (X, Y, Z, char, ink, light, id) => {
    const p = s.project(X, Y, Z)
    const x = (p[0] / cw) | 0
    const y = (p[1] / ch) | 0
    if (x < 0 || y < 0 || x >= cols || y >= lines) return
    const i = y * cols + x
    // A parità di cella un simbolo vince sul vuoto dei bordi
    const deep = p[2] - (char === ' ' ? 0 : 0.15)
    if (deep >= depth[i]) return
    depth[i] = deep
    glyph[i] = GLYPHS.indexOf(char)
    color[i] = ink
    alpha[i] = light
    owner[i] = id
  }

  const arrange = () => {
    palette = []
    if (!figures) return
    const byHub = new Map()
    for (const b of s.blocks) byHub.set(b.hub, [...(byHub.get(b.hub) || []), b])
    figures.arrange([...byHub].map(([hub, list]) => ({ hub, list })))
  }

  const drawBox = (b, id, dt) => {
    b.z += (b.h + s.near(b.X, b.Y, 3) * 0.4 + s.wave(b.X, b.Y) * 1.4 - b.z) * (s.calm ? 1 : ease(dt, 5))
    b.top = s.project(b.X, b.Y, b.z)
    const [cs, sn] = s.turn
    const k = b.top[3]
    const stepX = (cw / k) * 0.7
    const stepZ = (ch / k) * 0.7
    const part = b.now ? 1 : clamp(b.part || 0, 0, 1)
    const full = b.seg?.length > 0
    const me = b === s.hover
    const white = inkOf(WHITE)
    const plain = inkOf(mix(b.rgb, WHITE, 0.22))
    const dim = inkOf(mix(b.rgb, s.bg, 0.12))
    const at = (z) => {
      if (!full) return plain
      let top = 0
      for (const seg of b.seg) if (z <= (top += seg.h * (b.z / b.h)) + 0.01) return inkOf(mix(seg.rgb, WHITE, 0.22))
      return inkOf(mix(b.seg.at(-1).rgb, WHITE, 0.22))
    }
    const nu = Math.max(2, Math.ceil((BOX * 2) / stepX))
    const nz = Math.max(1, Math.ceil(b.z / stepZ))
    // I simboli restano mezza cella dentro al contorno; sul bordo c'è un vuoto, che copre chi sta dietro
    const inU = 1 - Math.min(0.45, (cw * 0.55) / (k * BOX))
    const inZ = Math.min(b.z / 2, (ch * 0.55) / k)
    for (const [nx, ny] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const facing = nx * sn + ny * cs
      if (facing <= 0.02) continue
      for (let i = 0; i <= nu; i++) {
        const u = (i / nu) * 2 - 1
        for (let j = 0; j <= nz; j++) {
          const z = (j / nz) * b.z
          const lit = (full || z <= part * b.z + 0.001) && part + full > 0
          const char = lit ? (facing > 0.7 ? '#' : '=') : '-'
          plot(b.X + (nx || u) * BOX, b.Y + (ny || u) * BOX, z, ' ', dim, 0, id)
          if (Math.abs(u) > inU || z < inZ || z > b.z - inZ) continue
          if (lit || (i + j) % 2) plot(b.X + (nx || u) * BOX, b.Y + (ny || u) * BOX, z, char, me ? white : lit ? at(z) : dim, lit ? (facing > 0.7 ? 1 : 0.75) : 0.45, id)
        }
      }
    }
    // Il coperchio è liscio: qui serve solo a coprire i simboli di chi sta dietro
    const deep = Math.max(2, Math.ceil((BOX * 2 * k * 0.6) / ch) * 2)
    for (let i = 0; i <= nu; i++) {
      for (let j = 0; j <= deep; j++) plot(b.X + ((i / nu) * 2 - 1) * BOX, b.Y + ((j / deep) * 2 - 1) * BOX, b.z + 0.02, ' ', dim, 0, id)
    }
  }

  // Dietro ai simboli ogni blocco ha un corpo scuro del suo colore e un contorno luminoso, che lo staccano dallo
  // sfondo e dai vicini: pieno dove è fatto, solo accennato dove manca
  const drawBody = (b) => {
    const [cs, sn] = s.turn
    const { ctx } = s
    const k = b.top[3]
    const full = b.seg?.length > 0
    const part = full || b.now ? 1 : clamp(b.part || 0, 0, 1)
    const me = b === s.hover
    const pieces = []
    if (full) {
      let from = 0
      for (const seg of b.seg) pieces.push([from, (from += seg.h * (b.z / b.h)), seg.rgb, 1])
    } else {
      if (part > 0) pieces.push([0, part * b.z, b.rgb, 1])
      if (part < 1) pieces.push([part * b.z, b.z, b.rgb, 0])
    }
    const w = clamp(k * 0.055, 1, 2.2)
    const paint = (corners, rgb, on, light) => {
      const pts = corners.map((c) => s.project(...c))
      if (on) {
        ctx.lineJoin = 'round'
        s.poly(pts, 'transparent', css(rgb, me ? 0.4 : 0.2), w * 4)
      }
      s.poly(pts, css(mix(s.bg, rgb, on ? light : light * 0.35)), css(me ? WHITE : mix(rgb, on ? WHITE : s.bg, on ? 0.3 : 0.25)), w)
    }
    const { X, Y } = b
    for (const [from, to, rgb, on] of pieces) {
      for (const [nx, ny] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const facing = nx * sn + ny * cs
        if (facing <= 0.02) continue
        const corner = (u, z) => [X + (nx || u) * BOX, Y + (ny || u) * BOX, z]
        paint([corner(-1, from), corner(1, from), corner(1, to), corner(-1, to)], rgb, on, facing > 0.7 ? 0.36 : 0.22)
      }
    }
    const [, , rgb, on] = pieces.at(-1)
    paint([[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([x, y]) => [X + x * BOX, Y + y * BOX, b.z]), rgb, on, 0.55)
    ctx.lineJoin = 'miter'
  }

  // Pavimento: una croce a ogni incrocio della griglia, sempre più debole
  const drawFloor = () => {
    const ink = inkOf(accent)
    const reach = Math.max(4, ...s.blocks.map((b) => Math.hypot(b.X, b.Y))) * 1.7 + 5
    for (let X = -reach; X <= reach; X += 1.6) {
      for (let Y = -reach; Y <= reach; Y += 1.6) {
        const far = 1 - Math.hypot(X, Y) / reach
        if (far > 0.05) plot(X, Y, 0, '+', ink, far * (figures ? 0.5 : 0.3) + s.near(X, Y, 6) * 0.6, -1)
      }
    }
  }

  // Pioggia di caratteri dietro alla scena, appena visibile
  const drawRain = (dt) => {
    const ink = inkOf(accent)
    for (const d of drops) {
      if (!s.calm) d.y += d.v * dt
      if (d.y - d.n > lines) Object.assign(d, { x: (Math.random() * cols) | 0, y: 0 })
      for (let i = 0; i < d.n; i++) {
        const y = (d.y - i) | 0
        if (y < 0 || y >= lines) continue
        const at = y * cols + d.x
        if (depth[at] < 1e9) continue
        depth[at] = 1e8
        glyph[at] = GLYPHS.indexOf(NOISE[(d.x * 7 + y * 13) % NOISE.length])
        color[at] = ink
        alpha[at] = (figures ? 0.2 : 0.13) * (1 - i / d.n)
      }
    }
  }

  const print = () => {
    const { ctx, mouse } = s
    const ratio = Math.min(devicePixelRatio || 1, 2)
    const sheets = palette.map((p) => sheet(p.key))
    const near = s.W < 620 ? 40 : 64
    for (let i = 0; i < depth.length; i++) {
      if (depth[i] >= 1e9) continue
      const x = (i % cols) * cw
      const y = ((i / cols) | 0) * ch
      let g = glyph[i]
      let a = alpha[i]
      if (mouse.on && !s.calm) {
        // Attorno al puntatore i caratteri si disturbano
        const d = Math.abs(x - mouse.x) + Math.abs(y - mouse.y)
        if (d < near * 1.4 && ((i * 7919 + (tick >> 2) * 104729) % 97) / 97 < 0.4 * (1 - d / (near * 1.4))) {
          g = GLYPHS.indexOf(NOISE[(i + (tick >> 2)) % NOISE.length])
          a = 1
        }
      }
      if (GLYPHS[g] === ' ') continue
      ctx.globalAlpha = a
      ctx.drawImage(sheets[color[i]], g * cw * ratio, 0, cw * ratio, ch * ratio, x, y, cw, ch)
    }
    ctx.globalAlpha = 1
  }

  return {
    arrange,
    ...(withHubs && { yaw: 0.02, pitch: 0.38, margin: 24 }),
    draw(dt) {
      tick++
      resize()
      for (const b of s.blocks) b.glow += ((s.hover === b ? 1 : 0) - b.glow) * (s.calm ? 1 : ease(dt, 10))
      drawFloor()
      if (figures) {
        drawRain(dt)
        print()
        return figures.draw(dt)
      }
      s.blocks.forEach((b, i) => drawBox(b, i, dt))
      drawRain(dt)
      const far = (b) => s.project(b.X, b.Y, 0)[2]
      ;[...s.blocks].sort((a, b) => far(b) - far(a)).forEach(drawBody)
      print()
      if (!s.mouse.on) return null
      const x = (s.mouse.x / cw) | 0
      const y = (s.mouse.y / ch) | 0
      // Si guarda anche nelle celle accanto: i blocchi spenti sono quasi vuoti
      for (const [dx, dy] of [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1], [2, 0], [-2, 0]]) {
        const id = x + dx >= 0 && x + dx < cols && y + dy >= 0 && y + dy < lines ? owner[(y + dy) * cols + x + dx] : -1
        if (id < 0) continue
        return s.blocks[id]
      }
      return null
    },
    hubMark() {},
  }
}
