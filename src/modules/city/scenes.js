import { mountCity } from './city.js'
import * as db from '../../services/database.js'
import { buildTree, flattenTree, leafPct, nodeProgress } from '../../utils/calculations.js'
import { shiftISO, todayISO } from '../../utils/daily.js'
import { localDate } from '../../utils/dates.js'
import { buildSchedule } from '../../utils/timetable.js'

// Cosa rappresentano i palazzi in ogni pagina. Le pagine senza una voce qui restano senza scena.
const ACCENT = () => getComputedStyle(document.documentElement).getPropertyValue('--home-accent').trim()
const STATE = { not_started: 'da fare', in_progress: 'in corso', studied: 'studiato', to_consolidate: 'da consolidare', mastered: 'padroneggiato' }
const DAYS = ['lun', 'mar', 'mer', 'gio', 'ven', 'sab', 'dom']
const hours = (min) => `${Math.floor(min / 60) ? `${Math.floor(min / 60)} h ` : ''}${min % 60 ? `${min % 60} min` : ''}`.trim() || '0 h'
const dayName = (iso) => DAYS[(new Date(iso + 'T12:00:00').getDay() + 6) % 7]
const daysTo = (iso) => Math.round((new Date(iso + 'T12:00:00') - new Date(todayISO() + 'T12:00:00')) / 86400000)
// Una fila di palazzi, dal primo all'ultimo
const row = (blocks, color = ACCENT()) => [{ name: '', sub: '', color, blocks, cols: blocks.length || 1 }]
const ROW = { yaw: 0.27, pitch: 0.4, tags: true }

async function program() {
  const [subjects, items, exams] = await Promise.all([db.listAllSubjects(), db.listAllProgramItems(), db.listExams()])
  return subjects.map((s) => {
    const tree = buildTree(items.filter((i) => i.subject_id === s.id))
    const next = exams
      .filter((e) => e.subject_id === s.id && e.status !== 'passed')
      .flatMap((e) => e.exam_appointments.map((a) => a.exam_date))
      .filter((d) => d >= todayISO())
      .sort()[0]
    const leaves = flattenTree(tree).map((n) => n.item).filter((i) => !i.children.length)
    const pct = leaves.length ? Math.round(leaves.reduce((t, l) => t + leafPct(l), 0) / leaves.length) : 0
    return { ...s, tree, leaves, pct, next }
  })
}

const SCENES = {
  // Un quartiere per materia, un palazzo per argomento
  async home() {
    const subjects = (await program()).filter((s) => s.leaves.length)
    return {
      label: 'La città del programma: ogni palazzo è un argomento, acceso se lo hai finito',
      groups: subjects.map((s) => ({
        name: s.name,
        sub: `${s.pct}%${s.next ? `, ${daysTo(s.next)} giorni` : ''}`,
        color: s.color,
        blocks: s.leaves.map((l, i) => {
          const pct = leafPct(l)
          return {
            name: l.title,
            sub: `${s.name}, ${STATE[l.status]}`,
            h: pct >= 100 ? 1.6 + ((i * 7 + 3) % 6) * 0.5 : pct > 0 ? 3.6 : 0.3 + ((i * 5) % 4) * 0.36,
            part: pct / 100,
            now: l.status === 'in_progress',
          }
        }),
      })),
      options: { hub: true },
    }
  },
  // Un palazzo per capitolo, alto quanto gli argomenti che ha e acceso fin dove sei arrivato
  async programma() {
    const subjects = (await program()).filter((s) => s.tree.length)
    return {
      label: 'I capitoli di ogni materia, accesi fin dove sei arrivato',
      groups: subjects.map((s) => ({
        name: s.name,
        sub: `${s.pct}%`,
        color: s.color,
        cols: Math.ceil(Math.sqrt(s.tree.length)),
        // i primi capitoli, di solito finiti, stanno davanti
        blocks: s.tree.toReversed().map((c) => {
          const n = Math.max(1, flattenTree([c]).filter((x) => !x.item.children.length).length)
          const pct = nodeProgress(c)
          return { name: c.title, sub: `${pct}% di ${n} argomenti`, h: 0.8 + n * 0.55, part: pct / 100 }
        }),
      })),
      options: { pitch: 0.5 },
    }
  },
  // Le voci di oggi in ordine di orario: alte quanto durano, accese quando sono fatte
  async piano() {
    const [day, subjects, notes] = await Promise.all([db.getPlanDay(todayISO()), db.listAllSubjects(), db.listPlanNotes()])
    const byId = new Map(subjects.map((s) => [s.id, s]))
    const clock = (m) => `${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}`
    const items = day?.items || []
    const next = items.find((i) => !i.done)
    return {
      label: 'Le voci del piano di oggi: accese quelle fatte',
      groups: row(
        items.map((i) => ({
          name: notes.find((n) => n.id === i.note_ids[0])?.title || 'Ripasso',
          sub: `${clock(i.start)}, ${hours(i.end - i.start)}, ${i.done ? 'fatto' : i === next ? 'adesso' : 'da fare'}`,
          color: byId.get(i.subject_id)?.color,
          h: 0.6 + (i.end - i.start) / 16,
          part: i.done ? 1 : 0,
          now: i === next,
          tag: clock(i.start),
        }))
      ),
      options: ROW,
    }
  },
  // Sette palazzi, uno per giorno della settimana
  async orario() {
    const [blocks, weeks, plan, days] = await Promise.all([db.listAllTimetableBlocks(), db.listTimetableWeeks(), db.listTimetablePlan(), db.listTimetableDays()])
    const schedule = buildSchedule({ blocks, weeks, plan, days })
    const today = todayISO()
    const monday = shiftISO(today, -DAYS.indexOf(dayName(today)))
    return {
      label: 'Le ore di studio di ogni giorno della settimana',
      groups: row(
        DAYS.map((d, i) => {
          const iso = shiftISO(monday, i)
          const min = schedule.studyMinutesOn(iso)
          return { name: `${hours(min)} di studio`, sub: iso === today ? 'oggi' : `${d} ${Number(iso.slice(8))}`, h: 0.3 + min / 110, part: min ? 1 : 0, now: iso === today, tag: d }
        })
      ),
      options: ROW,
    }
  },
  // Le ultime sessioni svolte, poi quelle programmate (spente)
  async sessioni() {
    const all = await db.listStudySessions()
    const date = (s) => (s.started_at ? localDate(s.started_at) : s.planned_date)
    const done = all.filter((s) => s.status === 'completed').sort((a, b) => a.started_at.localeCompare(b.started_at)).slice(-9)
    const planned = all.filter((s) => s.status === 'planned').slice(0, 3)
    return {
      label: 'Le ultime sessioni di studio e quelle programmate',
      groups: row(
        [...done, ...planned].map((s) => ({
          name: s.subjects?.name || 'Studio',
          sub: s.status === 'completed' ? `${hours(s.duration_minutes)}, ${dayName(date(s))} ${Number(date(s).slice(8))}` : 'programmata',
          color: s.subjects?.color,
          h: 0.6 + (s.duration_minutes || 90) / 32,
          part: s.status === 'completed' ? 1 : 0,
          tag: `${Number(date(s).slice(8))}`,
        }))
      ),
      options: ROW,
    }
  },
  // Le ore degli ultimi quattordici giorni, un piano di colore per materia
  async statistiche() {
    const sessions = (await db.listStudySessions()).filter((s) => s.status === 'completed')
    const today = todayISO()
    return {
      label: 'Le ore studiate negli ultimi quattordici giorni, divise per materia',
      groups: row(
        Array.from({ length: 14 }, (_, i) => {
          const iso = shiftISO(today, i - 13)
          const mine = sessions.filter((s) => localDate(s.started_at) === iso)
          const bySubject = new Map()
          for (const s of mine) {
            const key = s.subjects?.color || ACCENT()
            bySubject.set(key, (bySubject.get(key) || 0) + s.duration_minutes)
          }
          const min = mine.reduce((t, s) => t + s.duration_minutes, 0)
          return {
            name: hours(min),
            sub: `${dayName(iso)} ${Number(iso.slice(8))}`,
            h: min ? min / 45 : 0.25,
            seg: [...bySubject].map(([color, m]) => ({ color, h: m / 45 })),
            tag: `${Number(iso.slice(8))}`,
            today: iso === today,
          }
        })
      ),
      options: { ...ROW, yaw: 0.22 },
    }
  },
  // Un grattacielo per esame lungo la strada dei giorni, acceso quanto il programma fatto
  async esami() {
    const list = (await program()).filter((s) => s.next).sort((a, b) => a.next.localeCompare(b.next))
    return {
      label: 'Gli esami in ordine di data, accesi quanto il programma che hai fatto',
      groups: list.map((s, i) => ({
        name: s.name,
        sub: `${daysTo(s.next)} giorni`,
        color: s.color,
        x: (i - (list.length - 1) / 2) * 7,
        blocks: [{ name: s.name, sub: `${s.pct}% del programma, esame il ${Number(s.next.slice(8))}/${Number(s.next.slice(5, 7))}`, h: 5.5, part: s.pct / 100 }],
      })),
      options: { yaw: 0.25, pitch: 0.36, hub: true, hubUp: -0.8 },
    }
  },
  // I ripassi previsti nei prossimi giorni
  async ripassi() {
    const reviews = await db.listReviews()
    const today = todayISO()
    return {
      label: 'I ripassi dei prossimi dieci giorni',
      groups: row(
        Array.from({ length: 10 }, (_, i) => {
          const iso = shiftISO(today, i)
          const mine = reviews.filter((r) => r.due_date === iso && r.status === 'pending')
          return {
            name: mine.length === 1 ? '1 ripasso' : `${mine.length} ripassi`,
            sub: i ? `${dayName(iso)} ${Number(iso.slice(8))}` : 'oggi',
            h: mine.length ? mine.length * 1.1 : 0.25,
            seg: mine.map((r) => ({ color: r.program_items.subjects?.color || ACCENT(), h: 1.1 })),
            tag: `${Number(iso.slice(8))}`,
            today: !i,
          }
        })
      ),
      options: ROW,
    }
  },
  // Un palazzo per cosa da fare, più alto se è più importante
  async 'cose-da-fare'() {
    const tasks = await db.listTasks()
    const H = { high: 3.6, medium: 2.4, low: 1.4 }
    return {
      label: 'Le cose da fare: accese quelle finite',
      groups: row(
        tasks.slice(-12).map((t) => ({ name: t.title, sub: `${t.subjects?.name || 'Personale'}, ${t.is_done ? 'fatta' : 'da fare'}`, color: t.subjects?.color, h: H[t.priority] || 2.4, part: t.is_done ? 1 : 0 }))
      ),
      options: { ...ROW, tags: false },
    }
  },
}

// Dove sta la città: «aperta» in testa alla pagina senza cornice, «sfondo» dietro a tutta la pagina,
// «skyline» in piedi sul primo riquadro
const POSITIONS = {
  aperta: {},
  sfondo: { scroll: true },
  skyline: { spread: true, grid: false, pitch: 0.13, yaw: 0 },
}

// `ready`: la pagina ha finito di caricarsi (il Piano, ad esempio, può aver appena fissato la giornata)
export async function addScene(view, page, ready) {
  const hero = view.querySelector('.bento-hero')
  if (!SCENES[page] || !hero) return
  const root = document.documentElement
  const position = POSITIONS[root.dataset.scena] ? root.dataset.scena : 'aperta'
  const canvas = document.createElement('canvas')
  canvas.className = 'city-scene'
  hero.classList.add('has-city', ...(page === 'home' ? ['is-tall'] : []))
  if (position === 'skyline') hero.append(canvas)
  else view.prepend(canvas)
  await ready
  if (!canvas.isConnected) return
  const { groups, options, label } = await SCENES[page]()
  if (!canvas.isConnected) return
  if (!groups.some((g) => g.blocks.length)) {
    hero.classList.remove('has-city', 'is-tall')
    return canvas.remove()
  }
  canvas.setAttribute('role', 'img')
  canvas.setAttribute('aria-label', label)
  const inner = hero.querySelector('.bento-hero-inner')
  const bottomOf = (el) => el.getBoundingClientRect().bottom - view.getBoundingClientRect().top
  // La scena aperta continua un po' sotto la testata e sfuma dietro ai primi riquadri
  const stretch = () => {
    if (position === 'aperta') canvas.style.height = `${bottomOf(hero) + 110}px`
  }
  stretch()
  new ResizeObserver(stretch).observe(hero)
  mountCity(canvas, groups, {
    ...options,
    ...POSITIONS[position],
    // Sul PC la città sta a destra di titolo e numeri (nella Home sotto), sul telefono sempre sotto
    region: (w, h) => {
      if (position === 'skyline') return [0, 0, w, h]
      const end = bottomOf(hero)
      if (w > 850 && page !== 'home') return [w * 0.43, 0, w * 0.56, end]
      const top = bottomOf(inner)
      return [0, top, w, end - top]
    },
  })
}
