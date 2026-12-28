import { asciiPainter } from './ascii.js'
import { cityPainter } from './city.js'
import { mountScene } from './stage.js'
import { flattenTree, buildTree, leafPct, nodeProgress, subjectProgress } from '../../utils/calculations.js'
import { daysBetween, shiftISO, todayISO } from '../../utils/daily.js'
import { localDate } from '../../utils/dates.js'
import { nextExamBySubject } from '../../utils/exams.js'
import { onSceneData } from '../../utils/scene.js'
import { isHoliday } from '../../utils/timetable.js'
import { blocksOf, rowsOf, spanOf } from '../../utils/plan-done.js'
import { clock } from '../plan/format.js'
import { titleOf } from '../plan/program-links.js'
import { formatHours } from '../timetable/format.js'

// Cosa mostra la scena 3D in ogni pagina: gli elementi sono palazzi o forme di caratteri secondo lo stile. Ogni funzione riceve i dati che la
// pagina ha già caricato (utils/scene.js) e non legge niente dal database. Le pagine senza una voce qui
// restano senza scena.
const PAINTERS = { citta: cityPainter, terminale: asciiPainter }
const DAYS = ['lun', 'mar', 'mer', 'gio', 'ven', 'sab', 'dom']
const MAX_BLOCKS = 40 // elementi per materia: con più argomenti si passa ai loro gruppi (le lezioni)
const accent = () => getComputedStyle(document.documentElement).getPropertyValue('--home-accent').trim()
const dayName = (iso) => DAYS[(new Date(iso + 'T12:00:00').getDay() + 6) % 7]
const dayNumber = (iso) => Number(iso.slice(8))
const shortDay = (iso) => `${dayName(iso)} ${dayNumber(iso)}`
const row = (blocks) => [{ name: '', sub: '', color: accent(), blocks, cols: blocks.length || 1 }]
const ROW = { yaw: 0.27, pitch: 0.4, tags: true }

const isLeaf = (node) => !node.children.length
const leavesOf = (nodes) => flattenTree(nodes).map((n) => n.item).filter(isLeaf)

// Un elemento per argomento; se sono troppi per una materia, uno per ogni gruppo del primo livello
function topicBlocks(roots) {
  const leaves = leavesOf(roots)
  const nodes = leaves.length <= MAX_BLOCKS ? leaves : roots
  return nodes.map((node, i) => {
    const inside = leavesOf([node])
    const pct = nodeProgress(node)
    const done = inside.filter((l) => leafPct(l) >= 100).length
    const single = isLeaf(node)
    return {
      name: node.title,
      sub: single ? (pct >= 100 ? 'studiato' : pct ? 'in corso' : 'da fare') : `${done} di ${inside.length} argomenti`,
      // Un gruppo è alto quanto gli argomenti che ha e cresce mentre lo si studia; un argomento solo ha
      // un'altezza che varia un po'
      h: single ? (pct ? 1.6 + ((i * 7 + 3) % 6) * 0.5 : 0.3 + ((i * 5) % 4) * 0.36) : (0.9 + Math.min(inside.length, 16) * 0.36) * (0.25 + 0.75 * (pct / 100)),
      part: pct / 100,
      now: single && pct > 0 && pct < 100,
    }
  })
}

const SCENES = {
  // Un gruppo per materia, che si accende con il Programma
  home: {
    label: 'Il Programma: un gruppo per materia, acceso fin dove sei arrivato',
    options: { hub: true },
    build({ subjects, items, exams }) {
      const next = nextExamBySubject(exams, todayISO())
      return subjects.map((s) => {
        const roots = buildTree(items.filter((i) => i.subject_id === s.id))
        const days = next.has(s.id) ? daysBetween(todayISO(), next.get(s.id)) : null
        return {
          name: s.name,
          pct: subjectProgress(roots) ?? 0,
          sub: `${subjectProgress(roots) ?? 0}%${days === null ? '' : days ? `, ${days} ${days === 1 ? 'giorno' : 'giorni'}` : ', oggi'}`,
          color: s.color,
          // Una materia appena aggiunta ha già il suo posto, spento
          blocks: roots.length ? topicBlocks(roots) : [{ name: s.name, sub: 'Programma ancora vuoto', h: 0.6, part: 0 }],
        }
      })
    },
  },
  // Una riga per materia, con le lezioni nell'ordine del Programma
  programma: {
    label: 'Una riga per materia, con le lezioni in ordine, accese fin dove sei arrivato',
    options: { avenue: true, yaw: 0.2, pitch: 0.55 },
    build: ({ subjects, roots }) => subjects.map((s) => ({ name: s.name, sub: '', color: s.color, blocks: topicBlocks(roots.get(s.id) || []) })),
  },
  // Le voci di oggi in ordine di orario: alte quanto durano, accese quando sono fatte
  piano: {
    label: 'Le voci del piano di oggi: accese quelle fatte, bianca la prossima',
    options: ROW,
    build(state) {
      const { planDay, subjects } = state
      // Le voci della stessa lezione sono un elemento solo
      const items = blocksOf(planDay?.items || []).flatMap(rowsOf).sort((a, b) => a[0].start - b[0].start).map((b) => ({ ...b[0], ...spanOf(b), name: titleOf(state, b) }))
      const next = items.find((i) => !i.done)
      return row(
        items.map((i) => ({
          name: i.name,
          sub: `${clock(i.start)}, ${formatHours(i.end - i.start)}, ${i.done ? 'fatto' : i === next ? 'la prossima' : 'da fare'}`,
          color: subjects.get(i.subject_id)?.color,
          h: 0.6 + (i.end - i.start) / 16,
          part: i.done ? 1 : 0,
          now: i === next,
          tag: clock(i.start),
        }))
      )
    },
  },
  // La settimana aperta, un elemento per giorno
  orario: {
    label: 'Le ore di studio di ogni giorno della settimana',
    options: ROW,
    build({ schedule, monday, periods }) {
      const today = todayISO()
      return row(
        DAYS.map((tag, i) => {
          const iso = shiftISO(monday, i)
          const min = isHoliday(periods, iso) ? 0 : schedule.studyMinutesOn(iso)
          return { name: min ? `${formatHours(min)} di studio` : 'Niente studio', sub: iso === today ? 'oggi' : shortDay(iso), h: 0.3 + min / 110, part: min ? 1 : 0, now: iso === today && min > 0, today: iso === today, tag }
        })
      )
    },
  },
  // Le ultime sessioni svolte, poi le prossime programmate (spente)
  sessioni: {
    label: 'Le ultime sessioni di studio e le prossime programmate',
    options: ROW,
    build({ sessions }) {
      const dayOf = (s) => (s.status === 'completed' ? localDate(s.started_at || s.created_at) : s.planned_date || todayISO())
      const inOrder = (status) => sessions.filter((s) => s.status === status).sort((a, b) => dayOf(a).localeCompare(dayOf(b)))
      return row(
        [...inOrder('completed').slice(-10), ...inOrder('planned').slice(0, 3)].map((s) => {
          const done = s.status === 'completed'
          return {
            name: s.subjects?.name || 'Studio',
            sub: done ? `${formatHours(s.duration_minutes)}, ${shortDay(dayOf(s))}` : `programmata, ${shortDay(dayOf(s))}`,
            color: s.subjects?.color,
            h: 0.6 + (done ? s.duration_minutes : 90) / 32,
            part: done ? 1 : 0,
            tag: `${dayNumber(dayOf(s))}`,
          }
        })
      )
    },
  },
  // Le ore degli ultimi quattordici giorni, con un colore per materia
  statistiche: {
    label: 'Le ore studiate negli ultimi quattordici giorni, divise per materia',
    options: { ...ROW, yaw: 0.22 },
    build({ sessions }) {
      const today = todayISO()
      const byDay = new Map()
      for (const s of sessions) {
        if (s.status !== 'completed' || !s.duration_minutes) continue
        const day = localDate(s.started_at || s.created_at)
        const colors = byDay.get(day) || new Map()
        const color = s.subjects?.color || accent()
        byDay.set(day, colors.set(color, (colors.get(color) || 0) + s.duration_minutes))
      }
      return row(
        Array.from({ length: 14 }, (_, i) => {
          const iso = shiftISO(today, i - 13)
          const seg = [...(byDay.get(iso) || [])].map(([color, min]) => ({ color, min, h: min / 45 }))
          const min = seg.reduce((tot, s) => tot + s.min, 0)
          return { name: min ? formatHours(min) : 'Niente studio', sub: iso === today ? 'oggi' : shortDay(iso), h: min ? min / 45 : 0.25, seg, tag: `${dayNumber(iso)}`, today: iso === today }
        })
      )
    },
  },
  // Un elemento per esame in ordine di data, acceso quanto il Programma fatto
  esami: {
    label: 'Gli esami in ordine di data, accesi quanto il Programma che hai fatto',
    options: { yaw: 0.25, pitch: 0.36, hub: true, hubUp: -0.8 },
    build({ subjects, exams, items }) {
      const next = [...nextExamBySubject(exams, todayISO())].sort((a, b) => a[1].localeCompare(b[1]))
      return next.flatMap(([id, date], i) => {
        const s = subjects.find((x) => x.id === id)
        if (!s) return []
        const pct = subjectProgress(buildTree(items.filter((x) => x.subject_id === id))) ?? 0
        const days = daysBetween(todayISO(), date)
        return {
          name: s.name,
          pct,
          sub: `${pct}%, ${days ? `${days} ${days === 1 ? 'giorno' : 'giorni'}` : 'oggi'}`,
          color: s.color,
          x: (i - (next.length - 1) / 2) * 7,
          blocks: [{ name: s.name, sub: `${pct}% del Programma, esame il ${dayNumber(date)}/${Number(date.slice(5, 7))}`, h: 5.5, part: pct / 100 }],
        }
      })
    },
  },
  // I ripassi di oggi e dei prossimi giorni, un tratto per argomento
  ripassi: {
    label: 'I ripassi dei prossimi dieci giorni',
    options: ROW,
    build({ plan, isReview }) {
      if (!plan) return []
      const byDay = new Map(plan.rest.days.map((d) => [d.day, d.items]))
      byDay.set(plan.today, (plan.planDay?.items || []).filter((i) => !i.done))
      const blocks = Array.from({ length: 10 }, (_, n) => {
        const iso = shiftISO(plan.today, n)
        const topics = (byDay.get(iso) || []).filter((i) => isReview(i) && i.type !== 'mescolate').flatMap((i) => i.note_ids.map(() => i.subject_id))
        return {
          name: topics.length === 1 ? '1 ripasso' : `${topics.length} ripassi`,
          sub: n ? shortDay(iso) : 'oggi',
          h: topics.length ? topics.length * 1.1 : 0.25,
          seg: topics.sort().map((id) => ({ color: plan.subjects.get(id)?.color || accent(), h: 1.1 })),
          tag: `${dayNumber(iso)}`,
          today: !n,
        }
      })
      return blocks.some((b) => b.seg.length) ? row(blocks) : []
    },
  },
  // Un elemento per cosa da fare, più alto se è più importante
  'cose-da-fare': {
    label: 'Le cose da fare: accese quelle finite, più alte le più importanti',
    options: { ...ROW, tags: false },
    build({ tasks }) {
      const heights = { high: 3.6, medium: 2.4, low: 1.4 }
      // Tutte quelle aperte e le ultime finite
      const open = tasks.filter((t) => !t.is_done)
      const done = tasks.filter((t) => t.is_done).slice(-Math.max(3, 12 - open.length))
      return row(
        [...done, ...open.slice(0, 16)].map((t) => ({ name: t.title, sub: `${t.subjects?.name || 'Personale'}, ${t.is_done ? 'fatta' : 'da fare'}`, color: t.subjects?.color, h: heights[t.priority] || 2.4, part: t.is_done ? 1 : 0 }))
      )
    },
  },
}

export function addScene(view, page, style) {
  onSceneData(null)
  const hero = view.querySelector('.bento-hero')
  const scene = SCENES[page]
  if (!scene || !hero) return
  const canvas = document.createElement('canvas')
  canvas.className = 'scene-3d'
  canvas.setAttribute('role', 'img')
  canvas.setAttribute('aria-label', scene.label)
  hero.classList.add('has-scene', ...(page === 'home' ? ['is-tall'] : []))
  view.prepend(canvas)

  const inner = hero.querySelector('.bento-hero-inner')
  const bottomOf = (el) => el.getBoundingClientRect().bottom - view.getBoundingClientRect().top
  // La scena continua un po' sotto la testata e sfuma dietro ai primi riquadri
  const stretch = () => (canvas.style.height = `${bottomOf(hero) + 110}px`)
  stretch()
  new ResizeObserver(stretch).observe(hero)

  let mounted = null
  let shown = ''
  onSceneData((latest) => {
    if (!canvas.isConnected) return onSceneData(null)
    if (latest.page !== page) return
    const groups = scene.build(latest.data).filter((g) => g.blocks.length)
    const key = JSON.stringify(groups)
    if (key === shown) return
    shown = key
    // Senza niente da mostrare la testata torna quella normale
    canvas.hidden = !groups.length
    hero.classList.toggle('has-scene', !!groups.length)
    if (!groups.length) return
    if (mounted) return mounted.set(groups)
    mounted = mountScene(canvas, groups, {
      ...scene.options,
      // Sul PC la scena sta a destra di titolo e numeri (nella Home sotto), sul telefono sempre sotto
      region: (w) => {
        const end = bottomOf(hero)
        if (w > 850 && page !== 'home') return [w * 0.43, 0, w * 0.56, end]
        const top = bottomOf(inner)
        return [0, top, w, end - top]
      },
    }, PAINTERS[style])
  })
}
