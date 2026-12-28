// Scena 3D dello stile «Città»: palazzi disegnati su un canvas 2D, senza librerie.
// groups: [{ name, sub, color, cols, x, blocks: [{ name, sub, h, part, now, color, seg, tag }] }]
//   h = altezza; part = quanto è acceso (0-1); now = palazzo bianco; seg = piani di colori diversi
//   [{ color, h }]; tag = scritta alla base; x = posizione, per chi non vuole la disposizione automatica
// options: { hub: antenne con il nome del gruppo, avenue: un gruppo per strada, tags, yaw, pitch,
//   region: (w, h) => [x, y, w, h], la zona della scena da riempire }
// Restituisce { set(groups) } per aggiornare i palazzi quando i dati cambiano.
const STEP = 1.62
const HALF = 0.56 // mezzo lato di un palazzo
const MAX_SCALE = 58 // pixel per unità: con pochi palazzi la città non diventa enorme
const FLOOR = 0.5
const WHITE = [255, 255, 255]
const FONT = '"Chakra Petch", system-ui, sans-serif'
const clamp = (v, a, b) => Math.max(a, Math.min(b, v))
const mix = (a, b, t) => [0, 1, 2].map((i) => a[i] + (b[i] - a[i]) * t)
const css = (c, a = 1) => `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${a})`
// I colori delle materie sono scelti per sfondi neutri: sul blu notte servono più accesi, con la stessa tinta
function neon([r, g, b]) {
  const max = Math.max(r, g, b)
  const min = Math.min(r, g, b)
  if (max - min < 12) return [r, g, b].map((v) => Math.max(v, 170))
  const full = [r, g, b].map((v) => ((v - min) / (max - min)) * 255)
  // Rossi e viola sono scuri anche se pieni: si schiariscono di più di gialli e azzurri
  const light = (full[0] * 0.3 + full[1] * 0.59 + full[2] * 0.11) / 255
  return mix(full, WHITE, clamp(0.46 - light * 0.4, 0.12, 0.42))
}
const ease = (dt, speed) => 1 - Math.exp(-dt * speed)

function place(groups, wide, avenue) {
  if (groups.some((g) => g.x != null)) {
    return groups.map((g) => ({ ...g, X: g.x, Y: 0 }))
  }
  if (avenue) {
    // Una strada per gruppo, una davanti all'altra; dove lo spazio è stretto la strada va a capo
    let y = 0
    const list = groups.map((g) => {
      const cols = wide ? g.blocks.length : Math.ceil(Math.sqrt(g.blocks.length * 2.4))
      const depth = Math.ceil(g.blocks.length / cols) * STEP
      const Y = y + depth / 2
      y += depth + 1.5
      return { ...g, cols, X: 0, Y }
    })
    return list.map((g) => ({ ...g, Y: g.Y - (y - 1.5) / 2 }))
  }
  // Quartieri in fila se c'è spazio, altrimenti su una griglia quasi quadrata: vale per qualunque numero di materie
  const perRow = wide && groups.length < 5 ? groups.length : Math.ceil(Math.sqrt(groups.length))
  const size = groups.map((g) => {
    const cols = g.cols || Math.ceil(Math.sqrt(g.blocks.length))
    return { cols, rows: Math.ceil(g.blocks.length / cols) }
  })
  const w = Math.max(...size.map((s) => s.cols)) * STEP + 1.9
  const d = Math.max(...size.map((s) => s.rows)) * STEP + 1.9
  const rows = Math.ceil(groups.length / perRow)
  return groups.map((g, i) => {
    const row = Math.floor(i / perRow)
    const inRow = Math.min(perRow, groups.length - row * perRow)
    return { ...g, cols: size[i].cols, X: ((i % perRow) - (inRow - 1) / 2) * w, Y: (row - (rows - 1) / 2) * d }
  })
}

export function mountCity(canvas, groups, options = {}) {
  const ctx = canvas.getContext('2d')
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
  const probe = document.createElement('canvas').getContext('2d')
  const rgb = (color) => {
    probe.fillStyle = '#888888'
    probe.fillStyle = color
    const hex = probe.fillStyle
    return [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16))
  }
  const style = getComputedStyle(canvas)
  const bg = rgb(style.getPropertyValue('--bg').trim())
  const gridColor = rgb(style.getPropertyValue('--city-grid').trim() || '#7a86ff')

  const zone = () => (options.region ? options.region(canvas.clientWidth, canvas.clientHeight) : [0, 0, canvas.clientWidth, canvas.clientHeight])
  const [, , zoneW, zoneH] = zone()
  const wide = zoneW > zoneH * 1.7
  let blocks = []
  let hubs = []
  let reach = 4
  let dist = 20
  const build = (groups) => {
    const before = new Map(blocks.map((b) => [b.id, b]))
    blocks = []
    hubs = []
    place(groups, wide, options.avenue).forEach((g, n) => {
      const cols = g.cols || 1
      const rows = Math.ceil(g.blocks.length / cols)
      const color = neon(rgb(g.color))
      const hub = { g, color, X: g.X, Y: g.Y, Z: Math.max(4.6, ...g.blocks.map((b) => b.h + 2.4)) + (options.hubUp || 0) }
      if (options.hub) hubs.push(hub)
      g.blocks.forEach((b, i) => {
        // Dopo una modifica i palazzi rimasti crescono da dov'erano, senza ricominciare da terra
        const id = `${n}-${i}`
        const old = before.get(id)
        blocks.push({
          ...b,
          id,
          hub,
          i,
          rgb: b.now ? WHITE : b.color ? neon(rgb(b.color)) : color,
          seg: b.seg?.map((s) => ({ ...s, rgb: neon(rgb(s.color)) })),
          X: g.X + ((i % cols) - (cols - 1) / 2) * STEP,
          Y: g.Y + (Math.floor(i / cols) - (rows - 1) / 2) * STEP,
          z: old?.z || 0,
          glow: old?.glow || 0,
        })
      })
    })
    reach = Math.max(4, ...blocks.map((b) => Math.hypot(b.X, b.Y)))
    dist = reach * 2.6 + 10
  }
  build(groups)
  const cam = { yaw: options.yaw ?? (wide ? 0.42 : 0.78), pitch: options.pitch ?? 0.56, dx: 0 }
  const mouse = { x: 0, y: 0, on: false, drag: null, moved: 0, last: -9 }
  let turn = cam.yaw
  let W = 0
  let H = 0
  let cx = 0
  let cy = 0
  let F = 1
  let T = 0
  let cs, sn, cp, sp
  let hover = null
  let narrow = false
  let ground = null
  const waves = []

  const look = (yaw, pitch) => {
    cs = Math.cos(yaw)
    sn = Math.sin(yaw)
    cp = Math.cos(pitch)
    sp = Math.sin(pitch)
  }
  const project = (X, Y, Z) => {
    const a = X * cs - Y * sn
    const b = X * sn + Y * cs
    const d = dist - (b * cp + Z * sp)
    const k = F / d
    return [cx + a * k, cy + (b * sp - Z * cp) * k, d, k]
  }
  const onGround = (mx, my) => {
    const u = (mx - cx) / F
    const v = (my - cy) / F
    const q = sp + v * cp
    if (q < 0.06) return null
    const b = (v * dist) / q
    const a = u * (dist - b * cp)
    return [a * cs + b * sn, -a * sn + b * cs]
  }
  // Ingrandisce la città quanto basta per riempire la sua zona, qualunque sia la forma dello schermo
  const fit = () => {
    F = 1
    cx = cy = 0
    let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9
    const add = (p) => {
      x0 = Math.min(x0, p[0])
      x1 = Math.max(x1, p[0])
      y0 = Math.min(y0, p[1])
      y1 = Math.max(y1, p[1])
    }
    for (const b of blocks) {
      for (const [a, c] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
        add(project(b.X + a * HALF * 1.25, b.Y + c * HALF * 1.25, 0))
        add(project(b.X + a * HALF * 1.25, b.Y + c * HALF * 1.25, b.h))
      }
    }
    for (const h of hubs) add(project(h.X, h.Y, h.Z))
    const [rx, ry, rw, rh] = zone()
    const top = hubs.length ? 66 : 16
    narrow = rw / Math.max(1, hubs.length) < 250
    const bottom = options.tags ? 26 : 12
    F = Math.min((rw - (hubs.length ? (narrow ? 90 : 170) : 48)) / (x1 - x0), (rh - top - bottom) / (y1 - y0), MAX_SCALE * dist)
    cx = rx + rw / 2 - ((x0 + x1) / 2) * F
    cy = ry + top + (rh - top - bottom) / 2 - ((y0 + y1) / 2) * F
  }

  const poly = (pts, fill, stroke, w = 1) => {
    ctx.beginPath()
    pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])))
    ctx.closePath()
    ctx.fillStyle = fill
    ctx.fill()
    ctx.strokeStyle = stroke
    ctx.lineWidth = w
    ctx.stroke()
  }
  const line = (a, b, stroke, w) => {
    ctx.beginPath()
    ctx.moveTo(a[0], a[1])
    ctx.lineTo(b[0], b[1])
    ctx.strokeStyle = stroke
    ctx.lineWidth = w
    ctx.stroke()
  }
  const dot = (p, r, fill) => {
    ctx.beginPath()
    ctx.arc(p[0], p[1], r, 0, 7)
    ctx.fillStyle = fill
    ctx.fill()
  }
  const inside = (pts) => {
    let c = false
    for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
      const a = pts[i]
      const b = pts[j]
      if (a[1] > mouse.y !== b[1] > mouse.y && mouse.x < ((b[0] - a[0]) * (mouse.y - a[1])) / (b[1] - a[1]) + a[0]) c = !c
    }
    return c
  }
  const near = (X, Y, r) => (ground ? Math.exp(-((X - ground[0]) ** 2 + (Y - ground[1]) ** 2) / r) : 0)
  const wave = (X, Y) => {
    let z = 0
    for (const w of waves) {
      const d = Math.hypot(X - w.x, Y - w.y) - (T - w.t) * 11
      z += Math.exp(-(d * d) / 1.6) * Math.exp(-(T - w.t) * 1.5)
    }
    return z
  }
  const text = (t, x, y, size, weight, fill, align = 'center') => {
    ctx.font = `${weight} ${size}px ${FONT}`
    ctx.textAlign = align
    ctx.lineJoin = 'round'
    ctx.lineWidth = 4
    ctx.strokeStyle = css(bg, 0.9)
    ctx.strokeText(t, x, y)
    ctx.fillStyle = fill
    ctx.fillText(t, x, y)
  }

  // La griglia arriva ben oltre i palazzi e sfuma: i tratti con la stessa luce si disegnano insieme
  const drawGrid = () => {
    const step = 1.6
    const n = Math.ceil((reach * 2.1 + 4) / step)
    const levels = [0.07, 0.13, 0.19, 0.25, 0.31].map((alpha) => ({ alpha, path: new Path2D() }))
    for (let i = -n; i <= n; i++) {
      for (let j = -n; j < n; j++) {
        for (const flip of [0, 1]) {
          const a = flip ? [i, j] : [j, i]
          const b = flip ? [i, j + 1] : [j + 1, i]
          const X = ((a[0] + b[0]) / 2) * step
          const Y = ((a[1] + b[1]) / 2) * step
          const far = 1 - Math.hypot(X, Y) / (n * step)
          if (far <= 0) continue
          const p = project(a[0] * step, a[1] * step, 0)
          const r = project(b[0] * step, b[1] * step, 0)
          if (p[2] < 4 || r[2] < 4 || Math.max(p[1], r[1]) < -20 || Math.min(p[1], r[1]) > H + 20) continue
          const q = near(X, Y, 7)
          if (q > 0.04) {
            line(p, r, css(mix(gridColor, WHITE, q * 0.6), 0.3 * far + q * 0.7), 0.8 + q * 1.4)
            continue
          }
          const { path } = levels[Math.min(4, Math.floor(far * 6))]
          path.moveTo(p[0], p[1])
          path.lineTo(r[0], r[1])
        }
      }
    }
    ctx.lineWidth = 0.9
    for (const { alpha, path } of levels) {
      ctx.strokeStyle = css(gridColor, alpha)
      ctx.stroke(path)
    }
  }

  // Un tratto di palazzo fra due altezze; restituisce true se il puntatore ci sta sopra
  const drawBox = (b, z0, z1, color, lit, q, roof) => {
    const c = [[-HALF, -HALF], [HALF, -HALF], [HALF, HALF], [-HALF, HALF]].map((v) => [b.X + v[0], b.Y + v[1]])
    const lo = c.map((v) => project(v[0], v[1], z0))
    const up = c.map((v) => project(v[0], v[1], z1))
    let hit = false
    for (let i = 0; i < 4; i++) {
      const j = (i + 1) % 4
      if ((up[j][0] - up[i][0]) * (lo[i][1] - up[i][1]) >= 0) continue
      const face = [up[i], up[j], lo[j], lo[i]]
      const base = lit ? (i % 2 ? 0.22 : 0.38) + q * 0.4 : q * 0.45
      poly(face, css(mix(bg, color, base), 0.92), css(color, lit ? 1 : 0.5 + q * 0.5), lit ? 1.3 : 1)
      hit = hit || inside(face)
      if (lit || q > 0.15) {
        for (let z = Math.ceil(z0 / FLOOR + 0.01) * FLOOR; z < z1 - 0.1; z += FLOOR) {
          const u = (z - z0) / (z1 - z0)
          const at = (k) => [lo[k][0] + (up[k][0] - lo[k][0]) * u, lo[k][1] + (up[k][1] - lo[k][1]) * u]
          line(at(i), at(j), css(mix(color, WHITE, q * 0.5), (lit ? 0.45 : 0) + q * 0.5), 1)
        }
      }
    }
    if (roof) {
      poly(up, css(mix(bg, color, lit ? 0.76 + q * 0.24 : 0.1 + q * 0.6), 0.96), css(mix(color, WHITE, q * 0.5)), 1.4)
      hit = hit || inside(up)
    }
    return hit
  }

  const drawBlock = (b, dt) => {
    const q0 = near(b.X, b.Y, 4.5)
    const s = wave(b.X, b.Y)
    const goal = b.h + q0 * 1.1 + s * 1.8 + (hover === b ? 0.5 : 0)
    b.z += (goal - b.z) * (calm ? 1 : ease(dt, b.z < b.h * 0.95 ? 4 : 10))
    b.glow += (clamp(q0 + s + (hover === b ? 1 : 0), 0, 1) - b.glow) * ease(dt, 9)
    const scale = b.z / b.h
    let hit = false
    if (b.seg) {
      let z = 0
      b.seg.forEach((seg, i) => {
        hit = drawBox(b, z, (z += seg.h * scale), seg.rgb, true, b.glow, i === b.seg.length - 1) || hit
      })
      if (!b.seg.length) hit = drawBox(b, 0, b.z, b.rgb, false, b.glow, true)
    } else {
      const part = b.now ? 1 : clamp(b.part ?? 0, 0, 1)
      const lit = b.z * part
      if (part > 0) hit = drawBox(b, 0, lit, b.rgb, true, b.glow, part >= 1)
      if (part < 1) hit = drawBox(b, lit, b.z, b.rgb, false, b.glow, true) || hit
    }
    b.top = project(b.X, b.Y, b.z)
    return hit
  }

  // «Geometria e algebra lineare» → «Geometria» quando le scritte si toccherebbero
  const shortName = (name) => (narrow && name.length > 14 ? name.split(' ').find((w) => w.length > 3) || name : name)

  const drawHub = (h) => {
    const name = shortName(h.g.name)
    const p = h.p
    const me = hover?.hub === h
    const small = W < 620
    const z = clamp(p[3] / 30, 0.5, 1) * (me ? 1.3 : 1)
    dot(p, 22 * z, css(h.color, 0.25))
    dot(p, 11 * z, css(h.color))
    dot(p, 6.5 * z, '#fff')
    const size = small ? 14 : 18
    ctx.font = `700 ${size}px ${FONT}`
    const edge = ctx.measureText(name).width / 2 + 6
    const x = clamp(p[0], edge, W - edge)
    ctx.globalAlpha = hover && !me ? 0.5 : 1
    text(name, x, p[1] - 22 * z - size - 2, size, 700, '#fff')
    text(h.g.sub, x, p[1] - 22 * z - 1, size - 3, 500, css(mix(h.color, WHITE, 0.2)))
    ctx.globalAlpha = 1
  }

  const drawLabel = (b) => {
    const size = W < 620 ? 14 : 16
    ctx.font = `700 ${size}px ${FONT}`
    const w1 = ctx.measureText(b.name).width
    ctx.font = `500 ${size - 2}px ${FONT}`
    const w = Math.max(w1, ctx.measureText(b.sub || '').width) + 24
    const h = size * 2 + 22
    const x = clamp(b.top[0] - w / 2, 6, W - w - 6)
    const y = clamp(b.top[1] - h - 14, 6, H - h - 6)
    ctx.fillStyle = css(bg, 0.96)
    ctx.strokeStyle = css(b.rgb)
    ctx.lineWidth = 1.5
    ctx.fillRect(x, y, w, h)
    ctx.strokeRect(x, y, w, h)
    ctx.textAlign = 'left'
    ctx.fillStyle = '#fff'
    ctx.font = `700 ${size}px ${FONT}`
    ctx.fillText(b.name, x + 12, y + size + 7)
    ctx.fillStyle = css(mix(b.rgb, WHITE, 0.3))
    ctx.font = `500 ${size - 2}px ${FONT}`
    ctx.fillText(b.sub || '', x + 12, y + size * 2 + 9)
  }

  const draw = (dt) => {
    look(turn, cam.pitch)
    fit()
    cam.dx += ((mouse.on && !mouse.drag ? mouse.x / W - 0.5 : 0) - cam.dx) * ease(dt, 4)
    look(turn - cam.dx * 0.22, cam.pitch)
    ground = mouse.on ? onGround(mouse.x, mouse.y) : null
    if (ground && Math.hypot(...ground) > reach + 4) ground = null
    while (waves.length && T - waves[0].t > 4) waves.shift()
    ctx.clearRect(0, 0, W, H)
    drawGrid()
    for (const h of hubs) h.p = project(h.X, h.Y, h.Z)
    let hit = null
    for (const b of blocks) b.d = project(b.X, b.Y, 0)[2]
    blocks.sort((p, q) => q.d - p.d)
    for (const b of blocks) if (drawBlock(b, dt)) hit = b
    hover = mouse.on ? hit : null
    if (hubs.length) {
      for (const b of blocks) {
        if (!(b.now || b.part > 0 || b === hover)) continue
        const me = b === hover
        const p = b.hub.p
        line(b.top, p, css(b.rgb, me ? 1 : hover && hover.hub !== b.hub ? 0.15 : 0.45), me ? 3 : 1.1)
        if (calm || !(me || b.now || b.i % 3 === 0)) continue
        for (let j = 0; j < (me ? 4 : 1); j++) {
          const u = (T * (me ? 0.9 : 0.35) + j / 4 + b.i * 0.37) % 1
          dot([b.top[0] + (p[0] - b.top[0]) * u, b.top[1] + (p[1] - b.top[1]) * u], me ? 4 : 2.2, '#fff')
        }
      }
      hubs.forEach(drawHub)
    }
    if (options.tags) {
      for (const b of blocks) {
        if (!b.tag) continue
        const p = project(b.X + (cs > 0 ? 0.2 : -0.2), b.Y + HALF + 0.55, 0)
        text(b.tag, p[0], p[1] + 12, W < 620 ? 12 : 13, b.now || b.today ? 700 : 500, b.now || b.today ? '#fff' : css(mix(gridColor, WHITE, 0.55)))
      }
    }
    if (hover) drawLabel(hover)
  }

  // Il disegno si ferma fuori dallo schermo e rallenta quando nessuno tocca la scena
  let visible = true
  let raf = 0
  let prev = 0
  const frame = (ms) => {
    raf = 0
    if (!canvas.isConnected) return stop()
    if (!visible || document.hidden) return
    const idle = T > 1.6 && !mouse.on && T - mouse.last > 1.2 && !waves.length
    if (idle && calm) return
    raf = requestAnimationFrame(frame)
    if (idle && ms - prev < 48) return
    const dt = Math.min((ms - prev) / 1000, 0.06)
    prev = ms
    T += dt
    draw(dt)
  }
  const wake = () => {
    if (!raf) raf = requestAnimationFrame(frame)
  }
  const resize = () => {
    const ratio = Math.min(devicePixelRatio || 1, 2)
    W = canvas.clientWidth
    H = canvas.clientHeight
    if (!W || !H) return
    canvas.width = W * ratio
    canvas.height = H * ratio
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
    draw(0)
    wake()
  }
  const at = (e) => {
    const r = canvas.getBoundingClientRect()
    mouse.x = e.clientX - r.left
    mouse.y = e.clientY - r.top
    mouse.on = true
    mouse.last = T
    wake()
  }
  canvas.addEventListener('pointermove', (e) => {
    at(e)
    if (!mouse.drag) return
    const dx = e.clientX - mouse.drag
    mouse.moved += Math.abs(dx)
    turn -= dx * 0.006
    mouse.drag = e.clientX
  })
  canvas.addEventListener('pointerdown', (e) => {
    at(e)
    mouse.drag = e.clientX
    mouse.moved = 0
  })
  canvas.addEventListener('pointerup', (e) => {
    if (mouse.moved < 8) {
      const p = hover ? [hover.X, hover.Y] : ground
      if (p && !calm) waves.push({ x: p[0], y: p[1], t: T })
    }
    mouse.drag = null
    if (e.pointerType !== 'mouse') mouse.last = T
  })
  const leave = (e) => {
    mouse.drag = null
    // Dopo un tocco il nome resta leggibile per un po'
    if (e?.type === 'pointerleave' && e.pointerType !== 'mouse') return void setTimeout(() => leave(), 2500)
    mouse.on = false
    mouse.last = T
    wake()
  }
  canvas.addEventListener('pointercancel', leave)
  canvas.addEventListener('pointerleave', leave)
  const seen = new IntersectionObserver(([e]) => {
    if (!canvas.isConnected) return stop()
    visible = e.isIntersecting
    if (visible) wake()
  })
  const sized = new ResizeObserver(resize)
  document.addEventListener('visibilitychange', wake)
  function stop() {
    cancelAnimationFrame(raf)
    seen.disconnect()
    sized.disconnect()
    document.removeEventListener('visibilitychange', wake)
  }
  seen.observe(canvas)
  sized.observe(canvas)
  document.fonts?.ready.then(wake)
  return {
    set(next) {
      hover = null
      build(next)
      draw(0)
      wake()
    },
  }
}
