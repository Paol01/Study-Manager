import { WHITE, clamp, css, mix } from './stage.js'

// Pezzi comuni agli stili fatti di punti («Rete» e «Galassia»)
export const partOf = (b) => (b.now ? 1 : clamp(b.part ?? 0, 0, 1))

export const node = (s, p, r, color, part, glow, dim = 1) => {
  const on = part > 0
  if (on || glow > 0.1) s.dot(p, r * 2.1, css(color, (0.2 + glow * 0.2) * dim))
  s.dot(p, r, css(s.bg, dim))
  if (on) {
    // Un nodo a metà è pieno per la parte già studiata
    s.ctx.beginPath()
    s.ctx.moveTo(p[0], p[1])
    s.ctx.arc(p[0], p[1], r, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * Math.min(part, 1))
    s.ctx.fillStyle = css(color, dim)
    s.ctx.fill()
  }
  s.ctx.beginPath()
  s.ctx.arc(p[0], p[1], r, 0, 7)
  s.ctx.strokeStyle = css(mix(color, WHITE, glow * 0.6), dim)
  s.ctx.lineWidth = 1.6
  s.ctx.stroke()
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
