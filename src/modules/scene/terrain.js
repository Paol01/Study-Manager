import { clamp, ease } from './stage.js'

// Terreno a maglie dello stile «Rete»
// step = lato di una maglia; margin = quanto continua oltre gli elementi; round = più è basso, più il bordo è tondo
// height(X, Y) = quota a riposo
const MAX_CELLS = 2400 // oltre questo numero le maglie si allargano, così il disegno resta fluido

export function makeTerrain(s, { step, margin, round, height }) {
  let grid = null

  const rebuild = () => {
    const xs = s.blocks.flatMap((b) => [b.X - (b.r || 0), b.X + (b.r || 0)])
    const ys = s.blocks.flatMap((b) => [b.Y - (b.r || 0), b.Y + (b.r || 0)])
    const x0 = Math.min(...xs) - margin
    const y0 = Math.min(...ys) - margin
    const w = Math.max(...xs) + margin - x0
    const d = Math.max(...ys) + margin - y0
    const cell = Math.max(step, Math.sqrt((w * d) / MAX_CELLS))
    const nx = Math.ceil(w / cell)
    const ny = Math.ceil(d / cell)
    const old = grid?.nx === nx && grid.ny === ny ? grid : null
    const points = []
    for (let i = 0; i <= nx; i++) {
      for (let j = 0; j <= ny; j++) {
        const X = x0 + i * cell
        const Y = y0 + j * cell
        const u = Math.abs((X - x0) / w - 0.5) * 2
        const v = Math.abs((Y - y0) / d - 0.5) * 2
        const goal = height(X, Y)
        // Al bordo il terreno sfuma invece di finire di colpo
        points.push({ X, Y, goal, z: old ? old.points[points.length].z : 0, fade: clamp((1.02 - (u ** round + v ** round) ** (1 / round)) * 3.2, 0, 1) })
      }
    }
    grid = { nx, ny, points }
  }

  // lift(X, Y) = di quanto si alza adesso; paint(z, X, Y) → [riempimento, tratto, spessore]
  const draw = (dt, lift, paint) => {
    const { nx, ny, points } = grid
    const k = s.calm ? 1 : ease(dt, 4)
    for (const p of points) {
      p.z += (p.goal - p.z) * k
      p.now = p.z + lift(p.X, p.Y)
      p.at = s.project(p.X, p.Y, p.now)
    }
    // Dal fondo verso chi guarda
    const [cs, sn] = s.turn
    const n = ny + 1
    for (let a = 0; a < nx; a++) {
      const i = sn < 0 ? nx - 1 - a : a
      for (let b = 0; b < ny; b++) {
        const j = cs < 0 ? ny - 1 - b : b
        const id = i * n + j
        const p = points[id]
        const q = points[id + n + 1]
        const r = points[id + n]
        const t = points[id + 1]
        const fade = Math.min(p.fade, q.fade, r.fade, t.fade)
        if (fade < 0.03) continue
        const [fill, stroke, width] = paint((p.now + q.now + r.now + t.now) / 4, (p.X + q.X) / 2, (p.Y + q.Y) / 2)
        s.ctx.globalAlpha = fade
        s.poly([p.at, r.at, q.at, t.at], fill, stroke, width)
      }
    }
    s.ctx.globalAlpha = 1
  }

  return { rebuild, draw }
}
