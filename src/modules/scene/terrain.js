import { clamp, ease } from './stage.js'

// Terreno a maglie degli stili «Rete» e «Ologramma»
// step = lato di una maglia; margin = quanto continua oltre gli elementi; round = più è basso, più il bordo è tondo
// height(X, Y) = quota a riposo; ownerOf(X, Y) = a quale elemento appartiene quel punto (facoltativo)
const MAX_CELLS = 2400 // oltre questo numero le maglie si allargano, così il disegno resta fluido

export function makeTerrain(s, { step, margin, round, height, ownerOf }) {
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
    const owners = []
    for (let i = 0; i <= nx; i++) {
      for (let j = 0; j <= ny; j++) {
        const X = x0 + i * cell
        const Y = y0 + j * cell
        const u = Math.abs((X - x0) / w - 0.5) * 2
        const v = Math.abs((Y - y0) / d - 0.5) * 2
        const goal = height(X, Y)
        // Al bordo il terreno sfuma invece di finire di colpo
        points.push({ X, Y, goal, z: old ? old.points[points.length].z : 0, fade: clamp((1.02 - (u ** round + v ** round) ** (1 / round)) * 3.2, 0, 1) })
        owners.push(ownerOf ? ownerOf(X + cell / 2, Y + cell / 2) : null)
      }
    }
    grid = { nx, ny, points, owners }
  }

  // lift(X, Y) = di quanto si alza adesso; paint(z, X, Y, owner) → [riempimento, tratto, spessore]
  const draw = (dt, lift, paint) => {
    const { nx, ny, points, owners } = grid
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
        const [fill, stroke, width] = paint((p.now + q.now + r.now + t.now) / 4, (p.X + q.X) / 2, (p.Y + q.Y) / 2, owners[id])
        s.ctx.globalAlpha = fade
        s.poly([p.at, r.at, q.at, t.at], fill, stroke, width)
      }
    }
    s.ctx.globalAlpha = 1
  }

  return { rebuild, draw }
}

// L'elemento più vicino al puntatore, che può stare in qualunque punto del segmento fra base e cima
export function nearest(s, within = 26) {
  if (!s.mouse.on) return null
  let best = null
  let min = s.W < 620 ? within + 6 : within
  for (const b of s.blocks) {
    const a = b.foot || b.top
    const dx = b.top[0] - a[0]
    const dy = b.top[1] - a[1]
    const u = clamp(((s.mouse.x - a[0]) * dx + (s.mouse.y - a[1]) * dy) / (dx * dx + dy * dy || 1), 0, 1)
    const d = Math.hypot(a[0] + dx * u - s.mouse.x, a[1] + dy * u - s.mouse.y)
    if (d < min) {
      min = d
      best = b
    }
  }
  return best
}
