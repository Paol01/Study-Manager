import { clamp, css, ease, mix, WHITE } from './stage.js'

// Forme del Terminale per le scene con le materie (Home ed Esami), disegnate a linee e punti luminosi come sui
// vecchi monitor vettoriali. Ogni forma ha un pezzo per lezione, acceso quando la lezione è studiata; con una
// voce sola per materia (Esami) i pezzi sono SLICES e si accendono fino alla parte di Programma fatta.
// Ogni forma: { place(solids, narrow): dove stanno le materie, yaw, pitch, draw(dt) → elemento sotto al puntatore }
const TAU = Math.PI * 2
const SLICES = 24
const UP = 3.4 // altezza del centro dal pavimento
const GAP = 7.2

export function formPainter(s, kind) {
  let solids = []
  const setup = (list) => {
    solids = list.map((o, i) => {
      const alone = o.list.length === 1
      const n = alone ? SLICES : o.list.length
      const cells = Array.from({ length: n }, (_, j) => {
        const b = alone ? o.list[0] : o.list[j]
        return { b, get part() { return b.now ? 1 : alone ? ((j + 0.5) / n <= (b.part || 0) ? 1 : 0) : b.part || 0 }, on: 0 }
      })
      return { ...o, i, n, alone, cells, spin: i * 0.7, off: mix(o.hub.color, s.bg, 0.62), dark: mix(o.hub.color, s.bg, 0.9) }
    })
  }
  // In fila davanti a chi guarda; con tante materie su più piani
  const inRow = (narrow, gap = GAP, r = 2.4) => {
    const perRow = narrow ? 3 : 6
    solids.forEach(({ hub, list }, i) => {
      const level = Math.floor(i / perRow)
      const size = Math.min(perRow, solids.length - level * perRow)
      Object.assign(hub, { X: ((i % perRow) - (size - 1) / 2) * gap, Y: 0, up: UP + level * 9 })
      hub.Z = hub.up + 3.5
      for (const b of list) Object.assign(b, { X: hub.X, Y: 0, h: hub.up + 3.1, r })
    })
  }
  // Le lezioni si accendono una dopo l'altra quando la scena parte
  const warm = (dt) => {
    for (const { cells } of solids) {
      cells.forEach((c, j) => {
        const want = s.T * 26 > j || s.calm ? c.part : 0
        c.on += (want - c.on) * (s.calm ? 1 : ease(dt, 6))
      })
    }
  }
  const turner = (hub, spin, tilt) => {
    const [ca, sa, ct, st] = [Math.cos(spin), Math.sin(spin), Math.cos(tilt), Math.sin(tilt)]
    const [cs, sn] = s.turn
    const flat = (x, y, z) => {
      const rx = x * ca - y * sa
      const ry = x * sa + y * ca
      const y2 = ry * ct + z * st
      return [rx * cs + y2 * sn, -rx * sn + y2 * cs, z * ct - ry * st]
    }
    const at = (x, y, z) => {
      const [X, Y, Z] = flat(x, y, z)
      return s.project(hub.X + X, hub.Y + Y, hub.up + Z)
    }
    return { at, flat }
  }
  const tone = (o, c) => (c.b === s.hover && !o.alone ? WHITE : mix(o.off, o.hub.color, c.on))
  const pick = (c, p) => {
    c.b.top = [p[0], p[1] - 6]
    return c.b
  }
  const spinOf = (o, dt, speed) => {
    if (!s.calm && s.hover?.hub !== o.hub) o.spin += dt * speed
    return o.spin
  }
  const crowd = (n) => Math.min(1, 14 / n) // con tante lezioni i pezzi sono più sottili

  const FORMS = {
    // Rilievo a righe: una riga per lezione; quelle studiate si alzano in montagne, le altre restano piatte
    onde: {
      yaw: 0.16,
      pitch: 0.52,
      place(narrow) {
        const total = solids.reduce((t, o) => t + o.n, 0)
        const deep = clamp(total * 0.24, 9, 15)
        let row = 0
        solids.forEach((o, i) => {
          o.rows = o.cells.map(() => ((row++ + 0.5) / total - 0.5) * deep)
          const side = solids.length === 1 ? 0 : (i / (solids.length - 1)) * 2 - 1
          Object.assign(o.hub, { X: side * (narrow ? 7.4 : 9), Y: -deep / 2, Z: 4.4 })
          for (const b of o.list) Object.assign(b, { X: 0, Y: o.rows[0], h: 2, r: 1 })
          o.peak = side * 2.9
          Object.assign(o.list[0], { X: -7.6 })
          Object.assign(o.list.at(-1), { X: o.list.length > 1 ? 7.6 : 0 })
        })
      },
      draw() {
        const steps = s.W < 620 ? 64 : 130
        const { ctx } = s
        let best = null
        let near = 9
        solids.forEach((o) => {
          o.cells.forEach((c, j) => {
            const Y = o.rows[j]
            const pts = []
            for (let i = 0; i <= steps; i++) {
              const u = (i / steps) * 2 - 1
              const X = u * 8
              const hill = Math.exp(-(((X - o.peak) / 3.4) ** 2))
              const rough = Math.abs(Math.sin(X * 1.7 + j * 0.9 + o.i * 2) * 0.55 + Math.sin(X * 3.9 - j * 1.7) * 0.3 + Math.sin(X * 7.3 + j * 2.3 + s.T * (s.calm ? 0 : 0.9)) * 0.18)
              const z = hill * (0.12 + rough) * (0.16 + 2.5 * c.on) + s.near(X, Y, 2.2) * 0.7 + s.wave(X, Y) * 0.8
              pts.push(s.project(X, Y, z))
            }
            const base = s.project(8, Y, -0.35)
            ctx.beginPath()
            pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])))
            ctx.lineTo(base[0], base[1])
            const left = s.project(-8, Y, -0.35)
            ctx.lineTo(left[0], left[1])
            ctx.closePath()
            ctx.fillStyle = css(s.bg, 0.93)
            ctx.fill()
            ctx.beginPath()
            pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])))
            const col = tone(o, c)
            if (c.on > 0.3) {
              ctx.strokeStyle = css(col, 0.16 * c.on)
              ctx.lineWidth = 6
              ctx.stroke()
            }
            ctx.strokeStyle = css(col, 0.45 + 0.55 * c.on)
            ctx.lineWidth = c.b === s.hover && !o.alone ? 2.6 : 1 + 0.6 * c.on
            ctx.stroke()
            if (s.mouse.on) {
              const at = pts.reduce((a, p) => (Math.abs(p[0] - s.mouse.x) < Math.abs(a[0] - s.mouse.x) ? p : a))
              const d = Math.hypot(at[0] - s.mouse.x, at[1] - s.mouse.y)
              if (d < near) [near, best] = [d, [c, at]]
            }
          })
        })
        return best && pick(...best)
      },
    },

    // Doppia elica: un piolo per lezione, dal basso in alto
    elica: {
      place: (narrow) => inRow(narrow, 6.6, 2.1),
      draw(dt) {
        const { ctx } = s
        let best = null
        let near = 16
        for (const o of solids) {
          const spin = spinOf(o, dt, 0.75)
          const { at } = turner(o.hub, spin, 0.14)
          const k = s.project(o.hub.X, 0, o.hub.up)[3]
          const thin = crowd(o.n)
          const H = 3.1
          const R = 1.75
          const items = []
          const angle = (h) => h * TAU * 1.3
          o.cells.forEach((c, j) => {
            const h = (j + 0.5) / o.n
            const out = 1 + (c.b === s.hover && !o.alone ? 0.18 : 0) + s.wave(o.hub.X, 0) * 0.2
            const a = angle(h)
            const z = h * H * 2 - H
            const p = at(R * out * Math.cos(a), R * out * Math.sin(a), z)
            const q = at(-R * out * Math.cos(a), -R * out * Math.sin(a), z)
            const col = tone(o, c)
            const m = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]
            items.push([(p[2] + q[2]) / 2, () => s.line(p, q, css(col, 0.35 + 0.5 * c.on), Math.max(1, k * 0.09 * thin + c.on))])
            for (const e of [p, q]) {
              const r = Math.max(1.6, e[3] * (0.12 + 0.13 * thin))
              items.push([e[2], () => {
                if (c.on > 0.3) s.dot(e, r * 2.1, css(col, 0.16 * c.on))
                s.dot(e, r, css(mix(col, WHITE, 0.35 * c.on), 0.5 + 0.5 * c.on))
              }])
            }
            if (s.mouse.on) {
              const d = Math.abs(m[1] - s.mouse.y) + Math.max(0, Math.abs(s.mouse.x - m[0]) - k * R)
              if (d < near) [near, best] = [d, [c, m]]
            }
          })
          const steps = 74
          for (const side of [0, Math.PI]) {
            for (let i = 0; i < steps; i++) {
              const point = (u) => at(R * Math.cos(angle(u) + side), R * Math.sin(angle(u) + side), u * H * 2 - H)
              const p = point(i / steps)
              const q = point((i + 1.15) / steps)
              const c = o.cells[Math.min(o.n - 1, Math.floor(((i + 0.5) / steps) * o.n))]
              const back = clamp((p[2] - s.project(o.hub.X, 0, o.hub.up)[2]) / R, -1, 1)
              const col = mix(mix(o.off, o.hub.color, c.on), s.bg, 0.25 + 0.25 * back)
              items.push([p[2] + 0.05, () => {
                ctx.lineCap = 'round'
                s.line(p, q, css(col), Math.max(2, k * 0.17))
              }])
            }
          }
          items.sort((a, b) => b[0] - a[0]).forEach((x) => x[1]())
          ctx.lineCap = 'butt'
        }
        return best && pick(...best)
      },
    },

    // Armadio di server: un cassetto per lezione, con le spie accese in quelle studiate
    server: {
      place: (narrow) => inRow(narrow, 6.3, 2.4),
      draw(dt) {
        let found = null
        for (const o of solids) {
          spinOf(o, dt, 0.5)
          const spin = -0.32 + 0.42 * Math.sin(o.spin)
          const { at } = turner(o.hub, spin, 0.12)
          const [X, Y, Z] = [1.95, 1.5, 3.2]
          const quad = (list, fill, stroke, w) => s.poly(list.map((p) => at(...p)), fill, stroke, w)
          const edge = css(mix(o.hub.color, s.bg, 0.3))
          // Dei due fianchi si vede quello girato come il davanti
          const area = (list) => list.map((p) => at(...p)).reduce((t, a, n, all) => t + a[0] * all[(n + 1) % 4][1] - all[(n + 1) % 4][0] * a[1], 0)
          const front = area([[-X, Y, -Z], [X, Y, -Z], [X, Y, Z], [-X, Y, Z]])
          for (const x of [X, -X]) {
            const y = x > 0 ? Y : -Y
            const wall = [[x, y, -Z], [x, -y, -Z], [x, -y, Z], [x, y, Z]]
            if (area(wall) * front <= 0) continue
            quad(wall, css(mix(o.hub.color, s.bg, 0.86)), edge, 1)
            // Griglie d'aria sul fianco
            for (let v = 1; v < 9; v++) s.line(at(x, -Y * 0.65, -Z + v * 0.71), at(x, Y * 0.65, -Z + v * 0.71), css(o.off, 0.6), 1)
          }
          quad([[-X, -Y, Z], [X, -Y, Z], [X, Y, Z], [-X, Y, Z]], css(mix(o.hub.color, s.bg, 0.78)), edge, 1)
          quad([[-X, Y, -Z], [X, Y, -Z], [X, Y, Z], [-X, Y, Z]], css(o.dark), edge, 1.5)
          const tall = (Z * 2 - 0.24) / o.n
          o.cells.forEach((c, j) => {
            const z = -Z + 0.12 + j * tall
            const me = c.b === s.hover && !o.alone
            const pull = Y + (me ? 0.9 : 0.02) + s.wave(o.hub.X, 0) * 0.4
            const col = tone(o, c)
            const box = [[-X * 0.9, pull, z + tall * 0.12], [X * 0.9, pull, z + tall * 0.12], [X * 0.9, pull, z + tall * 0.88], [-X * 0.9, pull, z + tall * 0.88]].map((p) => at(...p))
            const high = Math.abs(box[0][1] - box[3][1])
            s.poly(box, css(mix(col, s.bg, 0.86 - 0.4 * c.on)), css(col, high > 5 ? 0.35 + 0.5 * c.on : 0.15), 1)
            const mid = z + tall / 2
            const led = Math.max(1.1, Math.min(3.4, high * 0.24))
            for (let i = 0; i < 4; i++) {
              const p = at(X * (0.78 - i * 0.16), pull, mid)
              const blink = c.on > 0.5 && (s.calm || Math.sin(s.T * (2 + ((j * 7 + i * 3) % 5)) + j * 2.1 + i) > -0.35)
              if (blink && high > 5) s.dot(p, led * 2.2, css(o.hub.color, 0.25))
              s.dot(p, led, blink ? css(mix(o.hub.color, WHITE, 0.6)) : css(o.off, 0.8))
            }
            s.line(at(-X * 0.78, pull, mid), at(X * (-0.78 + 0.85 * Math.max(0.25, c.on)), pull, mid), css(col, 0.35 + 0.65 * c.on), Math.max(1, high * 0.26))
            if (s.mouse.on && s.inside(box)) found = [c, [(box[2][0] + box[3][0]) / 2, box[3][1]]]
          })
        }
        return found && pick(...found)
      },
    },

    // Cubo di dati: un cubetto per lezione
    cubo: {
      place: (narrow) => inRow(narrow, 7.4, 2.7),
      draw(dt) {
        let found = null
        const faces = [
          [[1, -1, -1], [1, 1, -1], [1, 1, 1], [1, -1, 1]],
          [[-1, -1, -1], [-1, -1, 1], [-1, 1, 1], [-1, 1, -1]],
          [[-1, 1, -1], [-1, 1, 1], [1, 1, 1], [1, 1, -1]],
          [[-1, -1, -1], [1, -1, -1], [1, -1, 1], [-1, -1, 1]],
          [[-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1]],
          [[-1, -1, -1], [-1, 1, -1], [1, 1, -1], [1, -1, -1]],
        ]
        for (const o of solids) {
          const { at } = turner(o.hub, spinOf(o, dt, 0.4), 0.5)
          const m = Math.max(2, Math.ceil(Math.cbrt(o.n) - 1e-9))
          const breath = s.calm ? 1 : 1 + 0.05 * Math.sin(s.T * 0.9 + o.i)
          const cell = (4.3 / m) * breath * (1 + s.wave(o.hub.X, 0) * 0.35)
          const half = (4.3 / m) * 0.41
          o.cells
            .map((c, j) => {
              const push = c.b === s.hover && !o.alone ? 1.25 : 1
              const q = [j % m, Math.floor(j / m) % m, m - 1 - Math.floor(j / (m * m))].map((g) => (g - (m - 1) / 2) * cell * push)
              return { c, q, p: at(...q) }
            })
            .sort((a, b) => b.p[2] - a.p[2])
            .forEach(({ c, q, p }) => {
              const col = tone(o, c)
              for (const f of faces) {
                const pts = f.map((v) => at(q[0] + v[0] * half, q[1] + v[1] * half, q[2] + v[2] * half))
                const area = pts.reduce((t, a, i) => {
                  const b = pts[(i + 1) % 4]
                  return t + a[0] * b[1] - b[0] * a[1]
                }, 0)
                if (area >= 0) continue
                const mid = (pts[0][1] + pts[2][1]) / 2
                const shade = clamp((p[1] - mid) / (half * p[3]), -1, 1) // più chiara verso l'alto
                s.poly(pts, css(mix(col, s.bg, c.on > 0.02 ? 0.92 - c.on * (0.5 + 0.28 * shade) : 0.86)), css(mix(col, WHITE, 0.25 * c.on), 0.45 + 0.55 * c.on), 1)
                if (s.mouse.on && s.inside(pts)) found = [c, p]
              }
            })
        }
        return found && pick(...found)
      },
    },

    // Cervello: uno solo, ogni materia ne occupa una fascia dalla fronte alla nuca
    cervello: {
      place: (narrow) => {
        inRow(narrow, narrow ? 4.3 : 6.4, 0.9)
        for (const o of solids) o.hub.Z = o.hub.up + 3.7
      },
      draw(dt) {
        const { ctx } = s
        const k = s.project(0, 0, UP)[3]
        const step = Math.max(0.055, 2.7 / k)
        const key = `${step.toFixed(2)}|${solids.map((o) => o.n)}`
        if (this.key !== key) Object.assign(this, { key, points: brain(solids.map((o) => o.n), step) })
        this.spin ??= 0.75
        if (!s.calm && !s.hover) this.spin += dt * 0.32
        const { at, flat } = turner({ X: 0, Y: 0, up: UP }, this.spin, 0.1 + (s.calm ? 0 : 0.08 * Math.sin(s.T * 0.5)))
        const origin = flat(0, 0, 0)
        const layers = new Map()
        let best = null
        let near = 7
        const size = Math.max(1.4, step * k * 0.62)
        const pulse = s.calm ? -9 : ((s.T * 0.5) % 1.6) * 8 - 5 // un impulso che corre dalla fronte alla nuca
        for (const p of this.points) {
          const n = flat(p.n[0], p.n[1], p.n[2])
          const face = n[1] - origin[1]
          if (face < 0.03) continue
          const o = solids[p.group]
          const c = o.cells[p.slice]
          const me = c.b === s.hover && !o.alone
          const out = me ? 1.05 : 1
          const q = at(p.x * out, p.y * out, p.z * out)
          const spark = Math.exp(-(((4 - p.y - pulse) / 0.35) ** 2)) * p.shade
          const light = clamp(0.2 + 0.55 * face + 0.45 * n[2], 0.12, 1) * (0.14 + 0.86 * p.shade)
          const level = Math.round(clamp(light + spark * 0.5, 0, 1) * 7)
          const id = `${p.group}|${me ? 2 : c.on > 0.5 ? 1 : 0}|${level}`
          let list = layers.get(id)
          if (!list) layers.set(id, (list = []))
          list.push(q[0], q[1])
          if (s.mouse.on) {
            const d = Math.hypot(q[0] - s.mouse.x, q[1] - s.mouse.y)
            if (d < near) [near, best] = [d, [c, q]]
          }
        }
        for (const [id, list] of layers) {
          const [g, on, level] = id.split('|').map(Number)
          const color = on === 2 ? WHITE : on ? solids[g].hub.color : mix(solids[g].hub.color, [120, 140, 130], 0.45)
          ctx.fillStyle = css(mix(s.bg, on ? mix(color, WHITE, level > 5 ? 0.35 : 0) : color, (on ? 0.25 + level * 0.11 : 0.1 + level * 0.065)))
          for (let i = 0; i < list.length; i += 2) ctx.fillRect(list[i] - size / 2, list[i + 1] - size / 2, size, size)
        }
        return best && pick(...best)
      },
    },
  }
  const form = FORMS[kind]
  return {
    yaw: form.yaw ?? 0.14,
    pitch: form.pitch ?? 0.34,
    arrange(list, narrow) {
      setup(list)
      form.place(narrow)
    },
    draw(dt) {
      warm(dt)
      return form.draw(dt)
    },
  }
}

// Superficie del cervello a punti: posto, normale, materia e lezione, ombra dei solchi
function brain(counts, step) {
  const points = []
  const add = (x, y, z, n, shade) => {
    const at = clamp((3.95 - y) / 7.9, 0, 0.9999) * counts.length
    points.push({ x, y, z, n, shade, group: at | 0, slice: ((at % 1) * counts[at | 0]) | 0 })
  }
  const blob = (o, r, fold) => {
    const rows = Math.ceil((Math.PI * Math.max(...r)) / step)
    for (let i = 0; i <= rows; i++) {
      const f = (i / rows) * Math.PI
      const ring = Math.max(6, Math.ceil((TAU * Math.max(r[0], r[1]) * Math.sin(f)) / step))
      for (let j = 0; j < ring; j++) {
        const a = ((j + (i % 2) / 2) / ring) * TAU
        const d = [Math.sin(f) * Math.cos(a), Math.sin(f) * Math.sin(a), Math.cos(f)]
        const [size, shade] = fold(d)
        add(...d.map((q, e) => o[e] + q * r[e] * size), d, shade)
      }
    }
  }
  blob([0, 0, 0.45], [2.85, 3.9, 2.6], ([x, y, z]) => {
    const side = Math.abs(x)
    const w = Math.abs(Math.sin(8.5 * y + 2.6 * Math.sin(4.6 * z + 1.2 * side) + 1.6 * Math.sin(5.5 * side - 2.5 * z + 1.5 * y)))
    const cut = z > -0.3 ? Math.exp(-((x / 0.07) ** 2)) : 0
    const fold = Math.min(1, w * 1.7)
    const under = z < -0.25 ? 1 - 0.35 * (-z - 0.25) : 1
    return [(0.93 + 0.07 * fold - 0.16 * cut) * under, Math.max(0, fold - cut)]
  })
  blob([0, -2.55, -1.55], [1.8, 1.25, 0.95], ([, , z]) => [1, Math.abs(Math.sin(z * 12)) > 0.45 ? 0.9 : 0.1])
  blob([0, -1.2, -2.3], [0.55, 0.6, 1.1], () => [1, 0.6])
  return points
}
