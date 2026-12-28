import { WHITE, clamp, css, ease, mix } from './stage.js'
import { makeTerrain, nearest } from './terrain.js'

// Stile «Rete»: ogni elemento è un nodo sospeso su un terreno a maglie, pieno se è fatto e vuoto se è da fare
const GOLDEN = 2.399 // angolo che distribuisce i nodi attorno al centro senza sovrapporli
const RING = 28 // puntini dell'anello quando una materia ha un nodo solo
const PULL = 0.4 // quanto un nodo si avvicina al puntatore

export function netPainter(s) {
  const base = s.colorOf('--scene-line')
  const { hub: withHubs } = s.options
  const height = (X, Y) => {
    let z = 0.26 * Math.sin(X * 0.9 + 1) * Math.cos(Y * 0.8)
    for (const h of s.hubs) z += 2.1 * Math.exp(-((X - h.X) ** 2 + (Y - h.Y) ** 2) / 7)
    return z
  }
  const terrain = makeTerrain(s, { step: 0.62, margin: withHubs ? 3 : 2.6, round: withHubs ? 2.2 : 3.5, height })
  const lift = (X, Y) => s.near(X, Y, 3) * 0.8 + s.wave(X, Y) * 1.2
  let links = []

  const arrange = () => {
    links = []
    const byHub = new Map()
    for (const b of s.blocks) byHub.set(b.hub, [...(byHub.get(b.hub) || []), b])
    for (const [hub, list] of byHub) {
      const alone = withHubs && list.length === 1
      const size = withHubs ? 1 + 0.62 * Math.sqrt(list.length) : 0
      list.forEach((b, i) => {
        b.ox ??= 0
        b.oy ??= 0
        if (alone) {
          b.r = 2.5
          b.h = 2.6 // l'anello gira sotto al nome
          return
        }
        if (withHubs) {
          const r = 0.9 + size * Math.sqrt((i + 0.4) / list.length)
          b.X = hub.X + r * Math.cos(i * GOLDEN)
          b.Y = hub.Y + r * Math.sin(i * GOLDEN)
          b.h = height(b.X, b.Y) + 2.5 + 1.1 * Math.sin(i * 1.7)
          if (i > 2) links.push([list[i - 3], b])
        } else {
          b.h = Math.max(b.h, 0.7)
          const before = list[i - 1]
          if (before && Math.abs(before.Y - b.Y) < 0.1) links.push([before, b])
        }
      })
      hub.Z = alone ? 4 : 7
    }
    terrain.rebuild()
  }

  const node = (p, r, color, part, glow, dim = 1) => {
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

  const partOf = (b) => (b.now ? 1 : clamp(b.part ?? 0, 0, 1))
  const alone = (b) => withHubs && b.r === 2.5

  return {
    arrange,
    draw(dt) {
      terrain.draw(dt, lift, (z, X, Y) => {
        const q = s.near(X, Y, 6)
        const m = clamp(z / 3.2, 0, 1)
        return [css(mix(s.bg, base, 0.04 + m * 0.26 + q * 0.2), 0.9), css(mix(base, WHITE, q * 0.5), 0.2 + m * 0.4 + q * 0.4), 1]
      })
      const range = s.W < 620 ? 60 : 110
      for (const b of s.blocks) {
        b.z += (b.h - b.z) * (s.calm ? 1 : ease(dt, 4))
        const bob = s.calm || !withHubs || alone(b) ? 0 : Math.sin(s.T * 1.1 + b.X * 2 + b.Y) * 0.1
        const p = s.project(b.X, b.Y, b.z + bob + s.wave(b.X, b.Y) * 1.3)
        const d = Math.hypot(p[0] - s.mouse.x, p[1] - s.mouse.y)
        const pull = s.mouse.on && withHubs && !alone(b) && d < range ? (1 - d / range) * PULL : 0
        b.ox += ((s.mouse.x - p[0]) * pull - b.ox) * ease(dt, 9)
        b.oy += ((s.mouse.y - p[1]) * pull - b.oy) * ease(dt, 9)
        b.top = [p[0] + b.ox, p[1] + b.oy, p[2], p[3]]
        b.foot = withHubs ? null : s.project(b.X, b.Y, height(b.X, b.Y))
        b.glow += ((s.hover === b ? 1 : 0) - b.glow) * ease(dt, 12)
      }
      return nearest(s, alone(s.blocks[0]) ? 70 : 26)
    },
    after() {
      const { hover, T, ctx } = s
      // Le materie sono collegate fra loro
      s.hubs.forEach((h, i) => {
        for (const g of s.hubs.slice(i + 1)) if (s.hubs.length < 5 || g === s.hubs[i + 1]) s.line(h.p, g.p, css(WHITE, hover ? 0.2 : 0.45), 1.2)
      })
      for (const [a, b] of links) {
        const me = hover && (a === hover || b === hover)
        const done = partOf(a) > 0 && partOf(b) > 0
        s.line(a.top, b.top, css(me ? WHITE : withHubs ? b.rgb : base, me ? 1 : hover ? 0.2 : withHubs ? 0.25 : done ? 0.9 : 0.4), me ? 2.4 : withHubs ? 1 : 1.8)
      }
      for (const b of s.blocks) {
        const me = b === hover
        if (alone(b)) {
          // Un anello di puntini, accesi quanto il Programma fatto
          for (let i = 0; i < RING; i++) {
            const a = (i / RING) * Math.PI * 2 + (s.calm ? 0 : T * 0.08)
            const p = s.project(b.X + 2.4 * Math.cos(a), b.Y + 2.4 * Math.sin(a), b.z)
            const on = (i + 0.5) / RING <= partOf(b)
            if (on) s.line(b.hub.p, p, css(b.rgb, me ? 0.9 : 0.45), 1.1)
            node(p, (on ? 5 : 3.6) * clamp(p[3] / 30, 0.6, 1.2), b.rgb, on ? 1 : 0, me ? 0.6 : 0)
          }
        } else if (withHubs) {
          const other = hover && hover.hub !== b.hub
          const p = b.hub.p
          s.line(b.top, p, css(me ? WHITE : b.rgb, me ? 1 : other ? 0.12 : partOf(b) ? 0.55 : 0.2), me ? 2.6 : partOf(b) ? 1.4 : 1)
          if (me) {
            const u = (T * 0.8) % 1
            s.dot([b.top[0] + (p[0] - b.top[0]) * u, b.top[1] + (p[1] - b.top[1]) * u], 3.5, '#fff')
            const g = s.project(b.X, b.Y, height(b.X, b.Y))
            ctx.setLineDash([3, 5])
            s.line(b.top, g, css(b.rgb), 1.5)
            ctx.setLineDash([])
          }
        } else {
          s.line(b.foot, b.top, css(b.seg?.[0]?.rgb || b.rgb, me ? 1 : partOf(b) || b.seg?.length ? 0.7 : 0.35), me ? 3 : 1.8)
        }
      }
      for (const b of [...s.blocks].sort((p, q) => q.top[2] - p.top[2])) {
        if (alone(b)) continue
        const r = (withHubs ? 6 : 8.5) * clamp(b.top[3] / 30, 0.62, 1.25) * (1 + b.glow * 0.6)
        const dim = hover && withHubs && hover.hub !== b.hub ? 0.4 : 1
        if (!b.seg?.length) {
          node(b.top, r, b.rgb, partOf(b), b.glow, dim)
          continue
        }
        // Un nodo per materia, infilati sullo stesso stelo
        let z = 0
        for (const seg of b.seg) {
          z += seg.h * (b.z / b.h)
          node(s.project(b.X, b.Y, z), r, seg.rgb, 1, b.glow)
        }
      }
    },
    hubMark(h, p, z) {
      s.dot(p, 24 * z, css(h.color, 0.25))
      s.dot(p, 12 * z, css(h.color))
      s.dot(p, 8.5 * z, '#fff')
    },
  }
}
