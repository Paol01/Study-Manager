import { formPainter } from './forms.js'
import { clamp, css, ease, mix, WHITE } from './stage.js'

// Stile «Terminale»: la scena 3D è fatta di caratteri. Ogni forma viene campionata a punti, i punti cadono in una
// griglia di celle con la loro profondità e ogni cella diventa una lettera, più piena dove batte la luce.
// Con le materie (Home, Esami) ogni materia è un solido diviso in spicchi, uno per lezione; nelle altre pagine
// gli elementi sono blocchi. Un solido solo per materia si accende per la parte di Programma fatta.
const RAMP = '.:;=+*oxX%#&@'
const NOISE = '01<>/\\|{}[]$#%*+=?'
const GLYPHS = [...new Set(`${RAMP}${NOISE}|-_ `)].join('')
const SLICES = 24 // spicchi di un solido che vale per una materia intera
const CENTER = 3.4 // altezza dei solidi dal pavimento
const GAP = 7.4 // distanza fra un solido e l'altro
const BOX = 0.6
const LIGHT = [-0.42, 0.55, 0.72]

// Forme a rotazione: v va da 0 a 1 lungo il profilo e dà raggio, quota e normale
const SHAPES = [
  (v) => [2.05 + Math.cos(v * 6.2832) * 1.02, Math.sin(v * 6.2832) * 1.02, Math.cos(v * 6.2832), Math.sin(v * 6.2832)],
  (v) => [2.6 * Math.sin(v * 3.1416), -2.6 * Math.cos(v * 3.1416), Math.sin(v * 3.1416), -Math.cos(v * 3.1416)],
  (v) => [2.75 * (1 - Math.abs(v * 2 - 1)), 3 * (v * 2 - 1), 0.74, v < 0.5 ? -0.67 : 0.67],
  (v) => (v < 0.2 ? [1.9 * v * 5, -2.3, 0, -1] : v > 0.8 ? [1.9 * (1 - v) * 5, 2.3, 0, 1] : [1.9, -2.3 + ((v - 0.2) / 0.6) * 4.6, 1, 0]),
]

// Prova delle forme: la scelta sta in sm-forma finché non ne resta una
const chosen = () => localStorage.getItem('sm-forma') || 'solidi'

export function asciiPainter(s) {
  const kind = chosen()
  const form = s.options.hub && kind !== 'solidi' ? formPainter(s, kind) : null
  const accent = s.colorOf('--home-accent')
  const { hub: withHubs, avenue } = s.options
  const solids = [] // { hub, list, shape }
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
    if (p[2] >= depth[i]) return
    depth[i] = p[2]
    glyph[i] = GLYPHS.indexOf(char)
    color[i] = ink
    alpha[i] = light
    owner[i] = id
  }

  const arrange = () => {
    solids.length = 0
    palette = []
    if (!withHubs) return
    const byHub = new Map()
    for (const b of s.blocks) byHub.set(b.hub, [...(byHub.get(b.hub) || []), b])
    if (form) return form.arrange([...byHub].map(([hub, list]) => ({ hub, list })), s.ctx.canvas.clientWidth < 620)
    // In fila davanti a chi guarda; con tante materie si va su due o più piani
    const perRow = s.ctx.canvas.clientWidth < 620 ? 3 : 6
    let n = 0
    for (const [hub, list] of byHub) {
      const level = Math.floor(n / perRow)
      const inRow = Math.min(perRow, byHub.size - level * perRow)
      hub.X = ((n++ % perRow) - (inRow - 1) / 2) * GAP
      hub.Y = 0
      hub.up = CENTER + level * 9
      hub.Z = hub.up + 3.4
      for (const b of list) Object.assign(b, { X: hub.X, Y: hub.Y, h: hub.up + 3, r: 2.6 })
      solids.push({ hub, list, shape: SHAPES[solids.length % SHAPES.length], turn: solids.length * 1.3 })
    }
  }

  const drawSolid = (solid, index, dt) => {
    const { hub, list, shape } = solid
    const alone = list.length === 1
    const mine = s.hover?.hub === hub
    if (!s.calm && !mine) solid.turn += dt * 0.42
    const tilt = 0.62 + (s.calm ? 0 : 0.34 * Math.sin(s.T * 0.45 + index * 2))
    const ct = Math.cos(tilt)
    const st = Math.sin(tilt)
    const [cs, sn] = s.turn
    const k = s.project(hub.X, hub.Y, hub.up)[3]
    const n = alone ? SLICES : list.length
    const around = clamp(Math.ceil((2 * Math.PI * 3 * k * 1.5) / cw), 60, 260)
    const along = clamp(Math.ceil((7.5 * k * 1.5) / ch), 24, 90)
    const push = s.wave(hub.X, hub.Y) * 0.5
    const ink = inkOf(hub.color)
    const dim = inkOf(mix(hub.color, s.bg, 0.28))
    const white = inkOf(WHITE)
    const profile = Array.from({ length: along }, (_, j) => shape((j + 0.5) / along))
    for (let i = 0; i < around; i++) {
      const u = i / around
      const slice = (u * n) | 0
      // Un taglio fra uno spicchio e l'altro
      if ((u * n) % 1 < Math.min(0.2, (n * 1.4) / around) && n > 1) continue
      const b = alone ? list[0] : list[slice]
      const part = b.now ? 1 : alone ? ((slice + 0.5) / n <= (b.part || 0) ? 1 : 0) : b.part || 0
      const out = 1 + push + (alone ? 0 : b.glow * 0.2)
      const a = u * Math.PI * 2 + solid.turn
      const ca = Math.cos(a)
      const sa = Math.sin(a)
      for (let j = 0; j < along; j++) {
        const [r, z, nr, nz] = profile[j]
        // Prima gira sul suo asse, poi si inclina verso chi guarda
        const x = r * ca * out
        const y = r * sa * out
        const y2 = y * ct + z * st
        const z2 = z * ct - y * st
        const ny = nr * sa * ct + nz * st
        const nz2 = nz * ct - nr * sa * st
        const X = x * cs + y2 * sn
        const Y = -x * sn + y2 * cs
        const light = clamp(nr * ca * LIGHT[0] + ny * LIGHT[1] + nz2 * LIGHT[2], 0, 1)
        const lit = (j + 0.5) / along <= part
        const char = lit ? RAMP[Math.min(RAMP.length - 1, 3 + ((light * (RAMP.length - 3)) | 0))] : light > 0.55 ? ':' : '.'
        plot(hub.X + X, hub.Y + Y, hub.up + z2, char, b === s.hover && !alone ? white : lit ? ink : dim, lit ? 0.55 + light * 0.45 : 0.75, s.blocks.indexOf(b))
      }
    }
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
    const plain = inkOf(b.rgb)
    const dim = inkOf(mix(b.rgb, s.bg, 0.35))
    const at = (z) => {
      if (!full) return plain
      let top = 0
      for (const seg of b.seg) if (z <= (top += seg.h * (b.z / b.h)) + 0.01) return inkOf(seg.rgb)
      return inkOf(b.seg.at(-1).rgb)
    }
    const nu = Math.max(2, Math.ceil((BOX * 2) / stepX))
    const nz = Math.max(1, Math.ceil(b.z / stepZ))
    for (const [nx, ny] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const facing = nx * sn + ny * cs
      if (facing <= 0.02) continue
      for (let i = 0; i <= nu; i++) {
        const u = (i / nu) * 2 - 1
        const edge = i === 0 || i === nu
        for (let j = 0; j <= nz; j++) {
          const z = (j / nz) * b.z
          const lit = full || z <= part * b.z + 0.001
          const char = lit && part + full > 0 ? (facing > 0.7 ? (edge ? '|' : '#') : edge ? '|' : '=') : edge ? '|' : ' '
          plot(b.X + (nx || u) * BOX, b.Y + (ny || u) * BOX, z, char, me ? white : lit && part + full > 0 ? at(z) : dim, facing > 0.7 ? 0.9 : 0.6, id)
        }
      }
    }
    const deep = Math.max(2, Math.ceil((BOX * 2 * k * 0.6) / ch) * 2)
    for (let i = 0; i <= nu; i++) {
      for (let j = 0; j <= deep; j++) {
        const on = full || part >= 1
        plot(b.X + ((i / nu) * 2 - 1) * BOX, b.Y + ((j / deep) * 2 - 1) * BOX, b.z + 0.02, on ? '@' : '-', me ? white : on ? at(b.z) : dim, 1, id)
      }
    }
  }

  // Pavimento: una croce a ogni incrocio della griglia, sempre più debole
  const drawFloor = () => {
    const ink = inkOf(accent)
    const reach = Math.max(4, ...s.blocks.map((b) => Math.hypot(b.X, b.Y))) * 1.7 + 5
    for (let X = -reach; X <= reach; X += 1.6) {
      for (let Y = -reach; Y <= reach; Y += 1.6) {
        const far = 1 - Math.hypot(X, Y) / reach
        if (far > 0.05) plot(X, Y, 0, '+', ink, far * 0.5 + s.near(X, Y, 6) * 0.6, -1)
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
        alpha[at] = 0.2 * (1 - i / d.n)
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
    ...(withHubs && { yaw: form?.yaw ?? 0.14, pitch: form?.pitch ?? 0.34, margin: 24 }),
    draw(dt) {
      tick++
      resize()
      for (const b of s.blocks) b.glow += ((s.hover === b ? 1 : 0) - b.glow) * (s.calm ? 1 : ease(dt, 10))
      drawFloor()
      if (form) {
        drawRain(dt)
        print()
        return form.draw(dt)
      }
      if (withHubs) {
        solids.forEach((solid, i) => drawSolid(solid, i, dt))
        for (const b of s.blocks) b.top = s.project(b.hub.X, b.hub.Y, b.hub.up)
      } else s.blocks.forEach((b, i) => drawBox(b, i, dt))
      drawRain(dt)
      print()
      if (!s.mouse.on) return null
      const x = (s.mouse.x / cw) | 0
      const y = (s.mouse.y / ch) | 0
      // Si guarda anche nelle celle accanto: fra uno spicchio e l'altro non c'è niente
      for (const [dx, dy] of [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1], [2, 0], [-2, 0]]) {
        const id = x + dx >= 0 && x + dx < cols && y + dy >= 0 && y + dy < lines ? owner[(y + dy) * cols + x + dx] : -1
        if (id < 0) continue
        const b = s.blocks[id]
        if (withHubs) b.top = [s.mouse.x, s.mouse.y - 8]
        return b
      }
      return null
    },
    hubMark() {},
  }
}
