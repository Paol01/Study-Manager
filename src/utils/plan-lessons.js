import { isPhase } from './plan.js'
import { divide } from './plan-done.js'

// Il piano calcola lo studio nota per nota, ma chi studia si orienta con le lezioni del Programma: qui la
// teoria di un giorno si riordina per lezione. Funzioni pure.
// Ogni voce resta su una nota sola; quelle della stessa lezione hanno lo stesso `group` e le pagine le
// mostrano come una sola. cover dice fin dove porta ogni argomento ([id, parte 0-1]): spuntando una voce si
// segnano quelli, in qualunque ordine siano nella nota.

// Restano al loro posto: hanno un orario preciso o vengono per ultime
const FIXED = new Set(['simulazione', 'correzione', 'finale'])
// Una lezione più corta si unisce a quella vicina
const MIN_LESSON = 10
// Una pausa si sposta al massimo di questi minuti per non lasciarne due o tre di studio da soli
const SHIFT = 10
const LONG_BREAK = 30

const sum = (list, fn) => list.reduce((tot, x) => tot + fn(x), 0)
const enough = (minutes) => Math.min(5, minutes / 2)

// Divide i pezzi di una voce dopo `minutes` minuti. Un avanzo minimo di un argomento non si divide.
function split(pieces, minutes) {
  const [before, after] = [[], []]
  let left = minutes
  for (const piece of pieces) {
    const inside = Math.max(0, Math.min(piece.minutes, left))
    left -= piece.minutes
    if (piece.minutes - inside < enough(piece.minutes)) before.push(piece)
    else if (inside < enough(piece.minutes)) after.push(piece)
    else {
      const middle = piece.from + ((piece.upto - piece.from) * inside) / piece.minutes
      before.push({ ...piece, minutes: inside, upto: middle })
      after.push({ ...piece, minutes: piece.minutes - inside, from: middle, again: true })
    }
  }
  return [before, after]
}

// Voce da salvare: gli argomenti mostrati e, per la teoria del Programma, cover
function toItem({ pieces, ...item }, group) {
  if (!pieces) return item
  const shown = pieces.filter((p) => !p.hidden)
  const topics = (shown.length ? shown : pieces.slice(0, 1)).map(({ id, title, again }) => ({ ...(id ? { id } : {}), title, again }))
  const isTheory = (item.type === 'teoria' || isPhase(item.type)) && pieces.length > 0 && pieces.every((p) => p.id)
  return { ...item, topics, ...(isTheory ? { cover: pieces.map((p) => [p.id, Math.round(p.upto * 1000) / 1000]) } : {}), ...(group ? { group } : {}) }
}

export const withCover = (item) => toItem(item)

const isLessonWork = (item) => item.type === 'teoria' && item.pieces?.length > 0 && item.pieces.every((p) => p.id)

// Le lezioni di un giorno, ognuna nel posto del suo primo argomento, fra le altre voci:
// [{ group, parts: [{ item, pieces }] } | { item }]
function lessonQueue(items, places) {
  const queue = []
  const lessons = new Map()
  for (const item of items) {
    if (!isLessonWork(item)) {
      queue.push({ item })
      continue
    }
    for (const piece of item.pieces) {
      const key = places.get(piece.id)?.id || item.note_ids[0]
      if (!lessons.has(key)) {
        lessons.set(key, { key, subject: item.subject_id, parts: [] })
        queue.push(lessons.get(key))
      }
      const { parts } = lessons.get(key)
      const part = parts.find((p) => p.item.note_ids[0] === item.note_ids[0])
      if (part) part.pieces.push(piece)
      else parts.push({ item, pieces: [piece] })
    }
  }
  const length = (lesson) => sum(lesson.parts, (p) => sum(p.pieces, (x) => x.minutes))
  const others = (lesson) => queue.filter((l) => l.parts && l !== lesson && l.subject === lesson.subject)
  // Si ricomincia dopo ogni unione: due lezioni corte insieme possono esserlo ancora
  for (;;) {
    const small = queue.filter((l) => l.parts && length(l) < MIN_LESSON && others(l).length).sort((a, b) => length(a) - length(b))[0]
    if (!small) break
    const at = queue.indexOf(small)
    const near = others(small).sort((a, b) => Math.abs(queue.indexOf(a) - at) - Math.abs(queue.indexOf(b) - at))[0]
    // Nel posto della prima delle due: le flashcard di una nota vengono dopo tutti i suoi argomenti
    const [first, second] = queue.indexOf(near) < at ? [near, small] : [small, near]
    for (const part of second.parts) {
      const same = first.parts.find((p) => p.item.note_ids[0] === part.item.note_ids[0])
      if (same) same.pieces.push(...part.pieces)
      else first.parts.push(part)
    }
    queue.splice(queue.indexOf(second), 1)
  }
  return queue
}

// Riordina le voci di un giorno: ogni lezione compare una volta sola, divisa solo dalle pause.
// places: argomento → lezione (programPlaces). Le ore di studio del giorno non cambiano.
export function byLesson(items, places) {
  const plain = items.map((i) => toItem(i))
  if (!items.some(isLessonWork)) return plain
  const moving = items.filter((i) => !FIXED.has(i.type)).sort((a, b) => a.start - b.start)
  const stretches = []
  for (const { start, end } of moving) {
    if (stretches.at(-1)?.end === start) stretches.at(-1).end = end
    else stretches.push({ start, end })
  }
  // I minuti interi di ogni nota si dividono fra le sue lezioni, così la somma non cambia
  const queue = lessonQueue(moving, places)
  const parts = queue.flatMap((l) => l.parts || [])
  for (const id of new Set(parts.map((p) => p.item.note_ids[0]))) {
    const own = parts.filter((p) => p.item.note_ids[0] === id)
    const total = sum(moving.filter((i) => isLessonWork(i) && i.note_ids[0] === id), (i) => i.end - i.start)
    const lengths = divide(total, own.map((p) => sum(p.pieces, (x) => x.minutes)))
    own.forEach((p, i) => {
      const scale = lengths[i] / sum(p.pieces, (x) => x.minutes)
      p.minutes = lengths[i]
      p.pieces = p.pieces.map((x) => ({ ...x, minutes: x.minutes * scale }))
    })
  }
  const works = queue.flatMap((l) =>
    l.parts ? l.parts.map((p) => ({ item: p.item, pieces: p.pieces, minutes: p.minutes, group: l.key })) : [{ item: l.item, pieces: l.item.pieces, minutes: l.item.end - l.item.start }]
  )
  const out = place(works, stretches)
  if (!out) return plain
  return [...out, ...items.filter((i) => FIXED.has(i.type)).map((i) => toItem(i))].sort((a, b) => a.start - b.start)
}

// Di una nota si ricorda un solo argomento a metà (contano i minuti dall'inizio). Se a fine giornata ne resta
// già uno, un argomento diviso da una pausa si segna tutto con la sua ultima parte.
function onePartial(item, items) {
  const own = items.filter((i) => i.cover && i.note_ids[0] === item.note_ids[0]).flatMap((i) => i.cover)
  const last = (id) => Math.max(...own.filter(([x]) => x === id).map(([, upto]) => upto))
  if (own.every(([id]) => last(id) >= 1)) return item.cover
  return item.cover.filter(([id, upto]) => upto >= 1 || last(id) < 1)
}

// Mette le voci una dopo l'altra nei tratti di studio. Una nota si può dividere con una pausa, un ripasso no:
// aspetta il tratto dopo. Restituisce null se qualcosa non trova posto.
function place(works, stretches) {
  const out = []
  let waiting = []
  let queue = works
  const put = ({ item, pieces, group }, start, minutes) => {
    out.push(toItem({ ...item, pieces, start, end: start + minutes }, group))
  }
  for (const [i, stretch] of stretches.entries()) {
    const next = stretches[i + 1]
    const isPause = next && next.start - stretch.end <= LONG_BREAK
    queue = [...waiting, ...queue]
    waiting = []
    let at = stretch.start
    while (queue.length && at < stretch.end) {
      const [work, ...others] = queue
      const free = stretch.end - at
      const over = work.minutes - free
      if (over > 0 && over < SHIFT && isPause) {
        // Mancano pochi minuti: la pausa comincia dopo
        stretch.end += over
        next.start += over
        continue
      }
      if (over > 0 && free < SHIFT && isPause) {
        // Resta poco posto: la pausa comincia prima
        next.start -= free
        break
      }
      queue = others
      if (over <= 0) {
        put(work, at, work.minutes)
        at += work.minutes
      } else if (work.pieces?.length) {
        const [before, after] = split(work.pieces, free)
        // Se la divisione non lascia argomenti da una parte, restano tutti scritti in tutte e due
        put({ ...work, pieces: before.length ? before : work.pieces }, at, free)
        queue = [{ ...work, pieces: after.length ? after : work.pieces, minutes: over }, ...queue]
        at = stretch.end
      } else waiting.push(work)
    }
  }
  return waiting.length || queue.length ? null : out.map((item) => (item.cover ? { ...item, cover: onePartial(item, out) } : item))
}
