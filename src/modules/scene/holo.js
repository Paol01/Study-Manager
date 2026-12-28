import { STEP, WHITE, clamp, css, ease, mix } from './stage.js'
import { makeTerrain, nearest } from './terrain.js'

// Stile «Ologramma»: ogni materia è una montagna che si colora dal basso fin dove si è arrivati; nelle altre
// pagine ogni elemento è una cima. Le lezioni salgono a spirale dalla base alla vetta, in ordine.
const GOLDEN = 2.399
const SPREAD = 3.6 // larghezza di una montagna

export function holoPainter(s) {
  const accent = s.colorOf('--scene-line')
  const deep = mix(accent, s.bg, 0.42)
  const { hub: withHubs, avenue } = s.options
  const half = avenue ? 0.66 : 1.05 // mezza profondità di una cima
  let level = 1 // la cima più alta, per sfumare il colore

  const peak = (b, X, Y) => b.h * Math.exp(-(((X - b.X) / 0.66) ** 4) - ((Y - b.Y) / half) ** 4)
  const mountain = (h, X, Y) => h.Z * Math.exp(-((X - h.X) ** 2 + (Y - h.Y) ** 2) / SPREAD)
  const height = (X, Y) => {
    let z = 0.12 * Math.sin(X * 0.9 + 1) * Math.cos(Y * 0.8)
    if (withHubs) for (const h of s.hubs) z += mountain(h, X, Y)
    else for (const b of s.blocks) if (Math.abs(b.X - X) < 1.4 && Math.abs(b.Y - Y) < 2) z = Math.max(z, peak(b, X, Y))
    return z
  }
  const ownerOf = (X, Y) => {
    if (withHubs) return s.hubs.find((h) => Math.hypot(h.X - X, h.Y - Y) < 3.4)
    return s.blocks.find((b) => Math.abs(b.X - X) < STEP / 2 && Math.abs(b.Y - Y) < half * 1.2)
  }
  const terrain = makeTerrain(s, { step: withHubs ? 0.42 : STEP / 4, margin: withHubs ? 1.6 : 2.4, round: withHubs ? 2.4 : 5, height, ownerOf })
  const lift = (X, Y) => s.near(X, Y, 2.2) * 0.35 + s.wave(X, Y) * 1.7

  const arrange = () => {
    if (withHubs) {
      const count = new Map()
      for (const b of s.blocks) {
        const c = count.get(b.hub) || { n: 0, done: 0 }
        count.set(b.hub, { n: c.n + 1, done: c.done + (b.part || 0) })
      }
      const most = Math.max(...[...count.values()].map((c) => c.n))
      for (const [h, c] of count) {
        h.Z = c.n === 1 ? 5.6 : 4.4 + 2 * (c.n / most)
        h.level = c.done / c.n
      }
      for (const b of s.blocks) {
        const n = count.get(b.hub).n
        const u = n === 1 ? 1 : (b.i + 0.6) / n
        const r = Math.sqrt(-SPREAD * Math.log(Math.min(u, 0.985)))
        b.X = b.hub.X + (n === 1 ? 0 : r * Math.cos(b.i * GOLDEN))
        b.Y = b.hub.Y + (n === 1 ? 0 : r * Math.sin(b.i * GOLDEN))
        b.h = b.hub.Z * u
        b.r = n === 1 ? 3 : 0.7
      }
    }
    level = Math.max(3, ...s.blocks.map((b) => b.h))
    terrain.rebuild()
  }

  const segAt = (b, z) => {
    let top = 0
    for (const seg of b.seg) if (z <= (top += seg.h) + 0.05) return seg.rgb
    return b.seg.at(-1)?.rgb
  }

  const paint = (z, X, Y, owner) => {
    const m = clamp(z / level, 0, 1)
    const q = s.near(X, Y, 3)
    let fill = mix(s.bg, deep, 0.06 + m * 0.8)
    let stroke = mix(accent, WHITE, m * 0.35)
    let alpha = 0.22 + m * 0.5
    if (owner && z > 0.05) {
      const b = withHubs ? null : owner
      const lit = withHubs ? z <= owner.Z * owner.level : b.now || (b.seg ? b.seg.length > 0 : z <= b.h * (b.part ?? 0) + 0.05)
      const color = withHubs ? owner.color : b.seg?.length ? segAt(b, z) : b.rgb
      const me = s.hover && (s.hover === owner || s.hover.hub === owner)
      const edge = withHubs ? clamp((z - 0.2) * 2, 0, 1) : clamp((z - 0.05) * 5, 0, 1)
      if (lit) {
        fill = mix(fill, color, 0.55 * edge)
        stroke = mix(stroke, mix(color, WHITE, 0.45), edge)
        alpha = 0.9
      } else if (!withHubs) stroke = mix(stroke, b.rgb, 0.6 * edge) // da fare: solo il contorno del suo colore
      if (me) stroke = mix(stroke, WHITE, 0.4)
    }
    return [css(mix(fill, accent, q * 0.25), 0.94), css(mix(stroke, WHITE, q * 0.5), Math.min(1, alpha + q * 0.3)), 1]
  }

  return {
    arrange,
    tagY: half + 0.75,
    draw(dt) {
      terrain.draw(dt, lift, paint)
      for (const b of s.blocks) {
        b.z += (b.h - b.z) * (s.calm ? 1 : ease(dt, 4))
        b.glow += ((s.hover === b ? 1 : 0) - b.glow) * ease(dt, 12)
        b.top = s.project(b.X, b.Y, b.z + lift(b.X, b.Y))
        b.foot = withHubs ? null : s.project(b.X, b.Y, 0)
      }
      return nearest(s, s.blocks[0].r === 3 ? 90 : 26)
    },
    after() {
      for (const b of s.blocks) {
        const me = b === s.hover
        if (withHubs && b.r !== 3) {
          const on = b.now || b.part >= 1
          const r = (on ? 3.4 : 2.6) * clamp(b.top[3] / 30, 0.7, 1.2) * (1 + b.glow)
          s.dot(b.top, r, on ? '#fff' : css(s.bg))
          s.ctx.strokeStyle = css(mix(b.hub.color, WHITE, 0.4))
          s.ctx.lineWidth = 1.2
          s.ctx.stroke()
        }
        if (me || b.now) {
          s.ctx.beginPath()
          s.ctx.arc(b.top[0], b.top[1], me && !s.calm ? 11 + Math.sin(s.T * 5) * 2 : 9, 0, 7)
          s.ctx.strokeStyle = '#fff'
          s.ctx.lineWidth = 1.6
          s.ctx.stroke()
          s.dot(b.top, 3.6, '#fff')
        }
      }
    },
    hubMark(h, p, z) {
      s.dot(p, 5 * z, '#fff')
      s.ctx.beginPath()
      s.ctx.arc(p[0], p[1], 12 * z, 0, 7)
      s.ctx.strokeStyle = '#fff'
      s.ctx.lineWidth = 1.6
      s.ctx.stroke()
    },
  }
}
