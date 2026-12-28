import { HALF, WHITE, clamp, css, ease, mix } from './stage.js'

// Stile «Città»: ogni elemento è un palazzo, acceso dal basso fin dove si è arrivati
const FLOOR = 0.5

export function cityPainter(s) {
  // Un tratto di palazzo fra due altezze; restituisce true se il puntatore ci sta sopra
  const drawBox = (b, z0, z1, color, lit, q, roof) => {
    const c = [[-HALF, -HALF], [HALF, -HALF], [HALF, HALF], [-HALF, HALF]].map((v) => [b.X + v[0], b.Y + v[1]])
    const lo = c.map((v) => s.project(v[0], v[1], z0))
    const up = c.map((v) => s.project(v[0], v[1], z1))
    let hit = false
    for (let i = 0; i < 4; i++) {
      const j = (i + 1) % 4
      if ((up[j][0] - up[i][0]) * (lo[i][1] - up[i][1]) >= 0) continue
      const face = [up[i], up[j], lo[j], lo[i]]
      const base = lit ? (i % 2 ? 0.22 : 0.38) + q * 0.4 : q * 0.45
      s.poly(face, css(mix(s.bg, color, base), 0.92), css(color, lit ? 1 : 0.5 + q * 0.5), lit ? 1.3 : 1)
      hit = hit || s.inside(face)
      if (lit || q > 0.15) {
        for (let z = Math.ceil(z0 / FLOOR + 0.01) * FLOOR; z < z1 - 0.1; z += FLOOR) {
          const u = (z - z0) / (z1 - z0)
          const at = (k) => [lo[k][0] + (up[k][0] - lo[k][0]) * u, lo[k][1] + (up[k][1] - lo[k][1]) * u]
          s.line(at(i), at(j), css(mix(color, WHITE, q * 0.5), (lit ? 0.45 : 0) + q * 0.5), 1)
        }
      }
    }
    if (roof) {
      s.poly(up, css(mix(s.bg, color, lit ? 0.76 + q * 0.24 : 0.1 + q * 0.6), 0.96), css(mix(color, WHITE, q * 0.5)), 1.4)
      hit = hit || s.inside(up)
    }
    return hit
  }

  const drawBlock = (b, dt) => {
    const q0 = s.near(b.X, b.Y, 4.5)
    const w = s.wave(b.X, b.Y)
    const goal = b.h + q0 * 1.1 + w * 1.8 + (s.hover === b ? 0.5 : 0)
    b.z += (goal - b.z) * (s.calm ? 1 : ease(dt, b.z < b.h * 0.95 ? 4 : 10))
    b.glow += (clamp(q0 + w + (s.hover === b ? 1 : 0), 0, 1) - b.glow) * ease(dt, 9)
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
    b.top = s.project(b.X, b.Y, b.z)
    return hit
  }

  return {
    draw(dt) {
      s.drawGrid()
      let hit = null
      for (const b of s.blocks) b.d = s.project(b.X, b.Y, 0)[2]
      s.blocks.sort((p, q) => q.d - p.d)
      for (const b of s.blocks) if (drawBlock(b, dt)) hit = b
      return hit
    },
    // I collegamenti con l'antenna della materia
    after() {
      if (!s.hubs.length) return
      const { hover, T } = s
      for (const b of s.blocks) {
        if (!(b.now || b.part > 0 || b === hover)) continue
        const me = b === hover
        const p = b.hub.p
        s.line(b.top, p, css(b.rgb, me ? 1 : hover && hover.hub !== b.hub ? 0.15 : 0.45), me ? 3 : 1.1)
        if (s.calm || !(me || b.now || b.i % 3 === 0)) continue
        for (let j = 0; j < (me ? 4 : 1); j++) {
          const u = (T * (me ? 0.9 : 0.35) + j / 4 + b.i * 0.37) % 1
          s.dot([b.top[0] + (p[0] - b.top[0]) * u, b.top[1] + (p[1] - b.top[1]) * u], me ? 4 : 2.2, '#fff')
        }
      }
    },
  }
}
