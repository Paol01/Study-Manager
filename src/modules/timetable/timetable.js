import {
  getCurrentYear,
  getOrCreateSemester,
  listSubjects,
  listAllTimetableBlocks,
  listCalendarEvents,
  listTimetableWeeks,
  listTimetablePlan,
  listTimetableDays,
  listExams,
  listStudySessions,
  listFixedPlanDays,
} from '../../services/database.js'
import { todayISO } from '../../utils/daily.js'
import { esc } from '../../utils/html.js'
import { sceneData } from '../../utils/scene.js'
import { nextExamBySubject } from '../../utils/exams.js'
import { buildSchedule, guessIsStudy, isHoliday, mondayOf, weekStudyMinutes } from '../../utils/timetable.js'
import { canEdit, canMoveTo, createBlocks, customDayOf, dateOf, removeBlock, saveBlock } from './actions.js'
import { bindWeekBar, renderKindNoticeHTML, renderToolsHTML, renderWeekBarHTML } from './weeks.js'
import { bindMonth, renderMonthHTML } from './month.js'
import { isPast, studiedTime } from './studied.js'
import { formatHours } from './format.js'

const HS = 7
const HE = 23
const HPX = 48
const SNAP = 15
const MIN_DURATION = 15
const MIN_MIN = HS * 60
const MAX_MIN = HE * 60
const DAYS = ['Lun', 'Mar', 'Mer', 'Gio', 'Ven', 'Sab', 'Dom']
const KINDS = [
  { study: true, label: 'Studio' },
  { study: false, label: 'Lezione o impegno' },
]
const DURATIONS = [
  { mins: 30, label: '30m' },
  { mins: 60, label: '1h' },
  { mins: 90, label: '1h30' },
  { mins: 120, label: '2h' },
  { mins: 180, label: '3h' },
]
const COLOR_PALETTE = ['#4a78d0', '#e0a0dc', '#f4c6aa', '#7fd6a0', '#f2d35c', '#ff7b7b', '#5fd0d0', '#a98bff']

function toMinutes(hhmm) {
  const [h, m] = hhmm.split(':').map(Number)
  return h * 60 + m
}

function fromMinutes(total) {
  const clamped = Math.max(0, Math.min(24 * 60, Math.round(total)))
  const h = String(Math.floor(clamped / 60)).padStart(2, '0')
  const m = String(clamped % 60).padStart(2, '0')
  return `${h}:${m}`
}

function snapMinutes(mins) {
  return Math.round(mins / SNAP) * SNAP
}

function clamp(val, min, max) {
  return Math.max(min, Math.min(max, val))
}

function safeHex(hex) {
  return /^#[0-9a-fA-F]{6}$/.test(hex || '') ? hex.toLowerCase() : '#4a78d0'
}

function contrastText(hex) {
  if (!/^#[0-9a-fA-F]{6}$/.test(hex || '')) return '#ffffff'
  const r = parseInt(hex.slice(1, 3), 16)
  const g = parseInt(hex.slice(3, 5), 16)
  const b = parseInt(hex.slice(5, 7), 16)
  return (r * 299 + g * 587 + b * 114) / 1000 > 150 ? '#101a3a' : '#ffffff'
}

function todayDow() {
  return (new Date().getDay() + 6) % 7
}

function yToMinutes(y) {
  return MIN_MIN + (y / HPX) * 60
}

function minutesToY(mins) {
  return ((mins - MIN_MIN) / 60) * HPX
}

function formatBlockSubtitle(start, end, isStudy) {
  return `${fromMinutes(start)}–${fromMinutes(end)}${isStudy ? ' · studio' : ''}`
}

function visibleBlocks(state) {
  return DAYS.flatMap((_, i) => state.schedule.blocksOn(dateOf(state, i)))
}

// Colonna di oggi, -1 se si guarda un'altra settimana
function todayColumn(state) {
  return state.monday === mondayOf(todayISO()) ? todayDow() : -1
}

/**
 * Calcola il posizionamento orizzontale per eventuali blocchi sovrapposti nello stesso giorno.
 */
function layoutDayBlocks(blocks) {
  const visible = blocks
    .map((b) => ({
      block: b,
      a: Math.max(b.start_minutes, MIN_MIN),
      end: Math.min(b.end_minutes, MAX_MIN),
    }))
    .filter((x) => x.end > x.a)
    .sort((x, y) => x.a - y.a || y.end - x.end)

  const layout = new Map()
  let cluster = []
  let clusterEnd = -1

  const flushCluster = () => {
    if (!cluster.length) return
    const colEnds = []
    for (const item of cluster) {
      let col = colEnds.findIndex((e) => e <= item.a)
      if (col === -1) {
        col = colEnds.length
        colEnds.push(item.end)
      } else {
        colEnds[col] = item.end
      }
      item.col = col
    }
    const totalCols = colEnds.length
    for (const item of cluster) {
      layout.set(String(item.block.id), { col: item.col, totalCols })
    }
    cluster = []
    clusterEnd = -1
  }

  for (const item of visible) {
    if (cluster.length && item.a >= clusterEnd) {
      flushCluster()
    }
    cluster.push(item)
    clusterEnd = Math.max(clusterEnd, item.end)
  }
  flushCluster()
  return layout
}

export async function renderTimetable(root) {
  root.innerHTML = `
    <main class="tt-page">
      <div class="bento-grid">
        <section class="card bento-hero">
          <div class="bento-hero-inner">
            <div class="bento-hero-left">
              <div class="bento-date-badge st-hero-badge">Orario</div>
              <div class="bento-hero-sub"><span id="tt-status" class="muted">Caricamento…</span></div>
            </div>
            <div class="tt-hero-right">
              <div class="pill stats" id="tt-stats" hidden></div>
              <button type="button" class="bento-primary-btn" id="tt-add-quick" hidden>+ Nuovo blocco</button>
            </div>
          </div>
        </section>
        <div id="tt-body"></div>
      </div>
    </main>
  `

  const status = root.querySelector('#tt-status')
  const body = root.querySelector('#tt-body')
  const quickAddBtn = root.querySelector('#tt-add-quick')

  try {
    const year = await getCurrentYear()
    if (!year) {
      status.textContent = 'Prima crea l’anno accademico dalla Home.'
      return
    }
    const semester = await getOrCreateSemester(year.id)
    status.textContent = `${semester.name} · Anno accademico ${year.label}`

    const [subjects, blocks, weeks, plan, days, exams, periods, sessions, planDays] = await Promise.all([
      listSubjects(semester.id),
      listAllTimetableBlocks(),
      listTimetableWeeks(),
      listTimetablePlan(),
      listTimetableDays(),
      listExams(),
      listCalendarEvents(),
      // Se non si leggono, l'Orario funziona lo stesso: mancano solo le ore studiate
      listStudySessions().catch(() => null),
      listFixedPlanDays().catch(() => null),
    ])
    if (!body.isConnected) return

    const state = {
      semesterId: semester.id,
      subjects,
      blocks,
      weeks,
      plan,
      days,
      // L'Orario mostra i blocchi anche in vacanza, per poterli modificare: le ore però non contano
      periods,
      studied: sessions && planDays ? studiedTime(sessions, planDays) : null,
      schedule: null,
      tab: 'week',
      monday: mondayOf(todayISO()),
      // Le modifiche valgono per tutte le settimane del modello ('all') o per un giorno ('day')
      scope: 'all',
      // Proposta per «Ripeti fino al»: l'ultimo dei prossimi esami
      until: [...nextExamBySubject(exams, todayISO()).values()].sort().at(-1) || '',
      newModel: false,
      openTool: null,
      message: '',
      month: todayISO().slice(0, 7),
      queue: Promise.resolve(),
      copies: new Map(),
      selectedId: null,
      draft: {
        title: '',
        subject_id: null,
        color: '#4a78d0',
        days: [todayDow()],
        start_minutes: 9 * 60,
        end_minutes: 10 * 60,
        is_study: true,
      },
      focusTitleOnDraw: false,
      error: '',
    }

    const createBlockFromTemplate = (overrides = {}, focusTitle = true) => {
      const days = overrides.day_of_week != null ? [overrides.day_of_week] : state.draft.days
      if (!days.length || days.some((d) => !canEdit(state, d))) {
        state.error = days.length ? 'Prima scegli un modello per questa settimana.' : 'Scegli almeno un giorno.'
        draw(body, state, createBlockFromTemplate)
        return
      }
      const isStudy = overrides.is_study ?? state.draft.is_study
      const start = clamp(overrides.start_minutes ?? state.draft.start_minutes, 0, 24 * 60 - MIN_DURATION)
      const end = clamp(overrides.end_minutes ?? state.draft.end_minutes, start + MIN_DURATION, 24 * 60)
      const subjectId = overrides.subject_id !== undefined ? overrides.subject_id : state.draft.subject_id
      const subj = state.subjects.find((s) => s.id === subjectId)
      const rawTitle = (overrides.title ?? state.draft.title ?? '').trim()
      return state.run(async () => {
        const rows = await createBlocks(state, days, {
          start_minutes: start,
          end_minutes: end,
          title: rawTitle || subj?.name || (isStudy ? 'Studio' : 'Impegno'),
          color: safeHex(overrides.color ?? (subj?.color || state.draft.color)),
          subject_id: subjectId,
          is_study: isStudy,
        })
        // Il prossimo blocco riparte pulito, senza il titolo di questo
        state.draft.title = ''
        state.selectedId = rows.length === 1 ? rows[0].id : null
        state.focusTitleOnDraw = focusTitle && rows.length === 1 && !rawTitle && !subj
      })
    }

    quickAddBtn.onclick = () => createBlockFromTemplate({}, true)

    draw(body, state, createBlockFromTemplate)

    const onVis = () => {
      if (!body.isConnected) {
        document.removeEventListener('visibilitychange', onVis)
        return
      }
      // non ridisegnare sotto le dita: si perderebbe ciò che si sta scrivendo
      if (!document.hidden && !body.contains(document.activeElement)) draw(body, state, createBlockFromTemplate)
    }
    document.addEventListener('visibilitychange', onVis)

    const onKey = (e) => {
      if (!body.isConnected) {
        window.removeEventListener('keydown', onKey)
        return
      }
      if (e.key === 'Escape' && state.selectedId != null) {
        state.selectedId = null
        draw(body, state, createBlockFromTemplate)
        return
      }
      if (
        (e.key === 'Delete' || e.key === 'Backspace') &&
        state.selectedId != null &&
        !['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)
      ) {
        const target = state.blocks.find((b) => String(b.id) === String(state.selectedId))
        if (!target || state.tab !== 'week') return
        e.preventDefault()
        state.run(() => removeBlock(state, target))
      }
    }
    window.addEventListener('keydown', onKey)
  } catch (err) {
    status.textContent = 'Errore: ' + err.message
  }
}

// Ore di studio sotto il nome del giorno: un blocco del tipo sbagliato si nota subito.
// Fino a oggi ci sono anche quelle studiate davvero
function studyLabel(state, dow) {
  const iso = dateOf(state, dow)
  const holiday = isHoliday(state.periods, iso)
  const minutes = holiday ? 0 : state.schedule.studyMinutesOn(iso)
  const studied = isPast(state, iso) ? state.studied.on(iso) : null
  if (studied || (minutes && studied != null)) {
    return `<b>${formatHours(studied)}<i> fatte</i></b> <span>${holiday ? 'vacanza' : minutes ? `<i>su </i>${formatHours(minutes)}` : ''}</span>`
  }
  if (holiday) return 'vacanza'
  return minutes ? `${formatHours(minutes)}<i> studio</i>` : '–'
}

function renderGridHTML(state) {
  const now = new Date()
  const td = todayColumn(state)
  const nm = now.getHours() * 60 + now.getMinutes()
  const gridHeight = (HE - HS) * HPX

  const hourLabels = Array.from({ length: HE - HS + 1 }, (_, idx) => {
    const h = HS + idx
    return `<span style="top:${idx * HPX}px">${String(h).padStart(2, '0')}</span>`
  }).join('')

  // Sul telefono si vede un giorno alla volta: le intestazioni servono a sceglierlo
  const focusDay = state.mobileDay ?? todayDow()
  const dayHeaders = DAYS.map(
    (d, i) =>
      `<div class="${i === td ? 'today' : ''}${i === focusDay ? ' is-focus' : ''}" data-day-head="${i}" role="button" tabindex="0" aria-pressed="${i === focusDay}">
        ${d} ${Number(dateOf(state, i).slice(8))}
        <small>${studyLabel(state, i)}</small>
        ${customDayOf(state, i) ? `<button type="button" class="tt-day-only" data-attach-day="${i}" data-saves title="Questo giorno è diverso dal modello. Tocca per tornare al modello">diverso ↺</button>` : ''}
      </div>`
  ).join('')

  const shown = visibleBlocks(state)
  const dayColumns = DAYS.map((_, i) => {
    const locked = !canEdit(state, i)
    const dayList = shown.filter((b) => b.day_of_week === i)
    const layout = layoutDayBlocks(dayList)

    const dayBlocks = dayList
      .map((b) => {
        const a = Math.max(b.start_minutes, MIN_MIN)
        const end = Math.min(b.end_minutes, MAX_MIN)
        if (end <= a) return ''
        const top = minutesToY(a)
        const height = Math.max(18, minutesToY(end) - top - 1)
        const bg = safeHex(b.color)
        const fg = contrastText(bg)
        const pos = layout.get(String(b.id)) || { col: 0, totalCols: 1 }
        const leftPct = (pos.col / pos.totalCols) * 100
        const widthPct = 100 / pos.totalCols
        const isSel = !locked && state.selectedId != null && String(b.id) === String(state.selectedId)

        return `
          <div
            class="bl${b.is_study ? '' : ' is-other'}${isSel ? ' sel' : ''}${height < 30 ? ' is-compact' : ''}"
            data-block="${b.id}"
            ${locked ? '' : 'tabindex="0" role="button"'}
            aria-label="${esc(b.title)} ${fromMinutes(b.start_minutes)}-${fromMinutes(b.end_minutes)}"
            style="top:${top}px;height:${height}px;left:calc(${leftPct}% + 2px);width:calc(${widthPct}% - 4px);--block:${bg};background:${bg};color:${fg}"
          >
            <div class="bl-handle top" data-resize="top" title="Trascina per cambiare l'ora di inizio"></div>
            <div class="bl-content">
              <span class="bl-title">${esc(b.title)}</span>
              <small class="bl-time">${formatBlockSubtitle(b.start_minutes, b.end_minutes, b.is_study)}</small>
            </div>
            <div class="bl-handle bottom" data-resize="bottom" title="Trascina per allungare o accorciare"></div>
          </div>
        `
      })
      .join('')

    const nowLine =
      i === td && nm >= MIN_MIN && nm < MAX_MIN
        ? `<div class="nowl" style="top:${minutesToY(nm)}px"></div>`
        : ''

    return `<div class="scol${i === td ? ' today' : ''}${locked ? ' is-locked' : ''}" data-day="${i}" style="height:${gridHeight}px">${dayBlocks}${nowLine}</div>`
  }).join('')

  return `
    <div class="tt-grid-wrap" id="tt-grid-wrap" data-focus-day="${focusDay}">
      <div class="sh">
        <div></div>
        ${dayHeaders}
      </div>
      <div class="sb">
        <div class="sl" style="height:${gridHeight}px">${hourLabels}</div>
        ${dayColumns}
      </div>
    </div>
  `
}

function renderPanelHTML(block, state) {
  const isEditing = Boolean(block)
  const target = block || state.draft
  const safeColor = safeHex(target.color)
  const currentDuration = Math.max(MIN_DURATION, target.end_minutes - target.start_minutes)

  const swatches = [
    ...new Set([
      ...COLOR_PALETTE,
      ...state.subjects.map((s) => safeHex(s.color)).filter(Boolean),
    ]),
  ].slice(0, 10)

  const subjectChips = `
    <div class="tt-chips">
      <button
        type="button"
        class="ghost tt-chip${!target.subject_id ? ' active' : ''}"
        data-pick-subject=""
      >Personale</button>
      ${state.subjects
        .map((s) => {
          const active = target.subject_id === s.id
          const sc = safeHex(s.color)
          return `
            <button
              type="button"
              class="ghost tt-chip${active ? ' active' : ''}"
              data-pick-subject="${s.id}"
              style="--chip-c:${sc}"
            >
              <span class="dot" style="background:${sc}"></span>
              <span>${esc(s.name)}</span>
            </button>
          `
        })
        .join('')}
    </div>
  `

  const dayOn = (i) => (isEditing ? block.day_of_week === i : state.draft.days.includes(i))
  const dayPills = `
    <div class="tt-day-pills" role="group" aria-label="Giorno della settimana">
      ${DAYS.map(
        (d, i) => `
          <button
            type="button"
            class="ghost tt-pill${dayOn(i) ? ' active' : ''}"
            data-pick-day="${i}"
            aria-pressed="${dayOn(i)}"
            ${(isEditing ? canMoveTo(state, block, i) : canEdit(state, i)) ? '' : 'disabled'}
          >${d}</button>
        `
      ).join('')}
    </div>
  `

  const durationPills = `
    <div class="tt-dur-pills">
      ${DURATIONS.map(
        (d) => `
          <button
            type="button"
            class="ghost tt-pill${currentDuration === d.mins ? ' active' : ''}"
            data-pick-dur="${d.mins}"
          >${d.label}</button>
        `
      ).join('')}
    </div>
  `

  const kindPills = `
    <div class="tt-kind-pills" role="group" aria-label="Tipo di blocco">
      ${KINDS.map(
        (k) => `
          <button
            type="button"
            class="ghost tt-pill${Boolean(target.is_study) === k.study ? ' active' : ''}"
            data-pick-study="${k.study ? '1' : ''}"
            aria-pressed="${Boolean(target.is_study) === k.study}"
          >${k.label}</button>
        `
      ).join('')}
    </div>
  `

  const colorBar = `
    <div class="tt-color-bar">
      ${swatches
        .map(
          (c) => `
            <button
              type="button"
              class="tt-swatch${safeColor === c ? ' active' : ''}"
              data-pick-color="${c}"
              style="background:${c}"
              aria-label="Colore ${c}"
            ></button>
          `
        )
        .join('')}
      <input type="color" data-field="color" value="${safeColor}" aria-label="Colore personalizzato" title="Scegli colore personalizzato" />
    </div>
  `

  return `
    <section class="card tt-panel${isEditing ? ' is-editing' : ''}" id="tt-panel">
      <div class="tt-panel-head">
        <div class="tt-panel-title">
          <span class="dot" style="background:${safeColor}"></span>
          <h2>${isEditing ? 'Modifica blocco' : 'Nuovo blocco'}</h2>
        </div>
        ${
          isEditing
            ? `<div class="tt-panel-head-actions">
                 <button type="button" class="ghost day-mini-btn" data-action="duplicate" title="Duplica blocco">Duplica</button>
                 <button type="button" class="ghost day-mini-btn sub-danger-btn" data-action="delete" title="Elimina blocco">Elimina</button>
                 <button type="button" class="ghost day-mini-btn" data-action="close" aria-label="Chiudi">✕</button>
               </div>`
            : ''
        }
      </div>

      <div class="stack tt-panel-stack">
        ${
          !isEditing
            ? `<p class="muted tt-create-hint">Trascina sulla griglia, oppure compila qui sotto e scegli anche più giorni insieme.</p>`
            : `<p class="muted tt-create-hint">${
                block.day_id
                  ? 'Le modifiche valgono solo per questo giorno.'
                  : state.scope === 'day'
                    ? 'Le modifiche varranno solo per questo giorno: le altre settimane restano uguali.'
                    : 'Le modifiche valgono per tutte le settimane con questo modello.'
              }</p>`
        }

        <div class="tt-field-group">
          <span class="sub-field-lbl">Tipo</span>
          ${kindPills}
        </div>

        <div class="tt-field-group">
          <span class="sub-field-lbl">Materia rapida</span>
          ${subjectChips}
        </div>

        <div class="tt-field-group">
          <label class="sub-field-lbl" for="tt-title-input">Titolo</label>
          <input
            id="tt-title-input"
            type="text"
            data-field="title"
            value="${esc(target.title)}"
            placeholder="Es. Studio, Ripasso, Palestra…"
          />
        </div>

        <div class="tt-field-group">
          <span class="sub-field-lbl">${isEditing ? 'Giorno' : 'Giorni'}</span>
          ${dayPills}
        </div>

        <div class="tt-field-group">
          <span class="sub-field-lbl">Orario e durata</span>
          <div class="tt-time-row">
            <input type="time" step="900" data-field="start_minutes" value="${fromMinutes(target.start_minutes)}" aria-label="Inizio" />
            <span class="muted">→</span>
            <input type="time" step="900" data-field="end_minutes" value="${fromMinutes(target.end_minutes)}" aria-label="Fine" />
          </div>
          ${durationPills}
        </div>

        <div class="tt-field-group">
          <span class="sub-field-lbl">Colore</span>
          ${colorBar}
        </div>

        ${
          !isEditing
            ? `<button type="button" id="tt-create-submit" data-saves>+ Aggiungi all'orario</button>`
            : ''
        }
      </div>
    </section>
  `
}

// Numeri del riquadro in alto, riferiti alla settimana aperta
function updateStats(body, state) {
  const page = body.closest('.tt-page')
  const stats = page?.querySelector('#tt-stats')
  if (!stats) return
  const open = state.tab === 'week'
  stats.hidden = !open
  page.querySelector('#tt-add-quick').hidden = !open || !DAYS.some((_, i) => canEdit(state, i))
  if (!open) return
  const blocks = visibleBlocks(state)
  const other = blocks
    .filter((b) => !b.is_study)
    .reduce((sum, b) => sum + b.end_minutes - b.start_minutes, 0)
  const study = blocks.filter((b) => b.is_study && !isHoliday(state.periods, dateOf(state, b.day_of_week)))
  const studyDays = new Set(study.map((b) => b.day_of_week)).size
  const studied = isPast(state, state.monday)
    ? DAYS.reduce((sum, _, i) => sum + state.studied.on(dateOf(state, i)), 0)
    : null
  stats.innerHTML = `
    ${studied == null ? '' : `<span><strong>${formatHours(studied)}</strong> studiate</span>`}
    <span><strong>${formatHours(weekStudyMinutes(study))}</strong> ${studied == null ? 'di studio' : 'previste'}</span>
    <span><strong>${formatHours(other)}</strong> di lezioni e impegni</span>
    <span><strong>${7 - studyDays}</strong> ${7 - studyDays === 1 ? 'giorno' : 'giorni'} senza studio</span>
  `
}

// Blocchi fuori dalle ore disegnate (es. di notte): senza questo elenco sarebbero invisibili
function hiddenBlocksHTML(state) {
  const hidden = visibleBlocks(state).filter((b) => b.end_minutes <= MIN_MIN || b.start_minutes >= MAX_MIN)
  if (!hidden.length) return ''
  return `<p class="tt-hidden-blocks"><span class="muted">Fuori dalla griglia:</span> ${hidden
    .map((b) => {
      const text = `${DAYS[b.day_of_week]} ${fromMinutes(b.start_minutes)}–${fromMinutes(b.end_minutes)} ${esc(b.title)}`
      return canEdit(state, b.day_of_week)
        ? `<button type="button" class="ghost tt-pill" data-select-block="${b.id}">${text}</button>`
        : `<span>${text}</span>`
    })
    .join(' ')}</p>`
}

function draw(body, state, createBlockFromTemplate) {
  state.schedule = buildSchedule(state)
  updateStats(body, state)
  sceneData('orario', state)

  const redraw = () => draw(body, state, createBlockFromTemplate)
  // Salvataggi: uno dopo l'altro, con l'errore mostrato in pagina
  const run = (action) => {
    body.querySelectorAll('[data-saves]').forEach((el) => (el.disabled = true))
    state.queue = state.queue.then(async () => {
      state.error = ''
      state.message = ''
      try {
        await action()
      } catch (err) {
        state.error = 'Errore: ' + err.message
      }
      if (body.isConnected) draw(body, state, createBlockFromTemplate)
    })
    return state.queue
  }
  state.run = run

  const head = `
    ${state.error ? `<p class="muted tt-err" role="alert">${esc(state.error)}</p>` : ''}
    ${state.message ? `<p class="tt-msg" role="status">${esc(state.message)}</p>` : ''}
    <div class="tt-tabs" role="group" aria-label="Vista dell'orario">
      <button type="button" class="ghost tt-tab${state.tab === 'week' ? ' active' : ''}" data-tab="week" aria-pressed="${state.tab === 'week'}">Settimana</button>
      <button type="button" class="ghost tt-tab${state.tab === 'month' ? ' active' : ''}" data-tab="month" aria-pressed="${state.tab === 'month'}">Mese</button>
    </div>`
  const bindTabs = () =>
    body.querySelectorAll('[data-tab]').forEach((btn) =>
      btn.addEventListener('click', () => {
        state.tab = btn.dataset.tab
        state.selectedId = null
        state.error = ''
        state.message = ''
        if (state.tab === 'month') state.month = dateOf(state, 3).slice(0, 7)
        redraw()
      })
    )

  if (state.tab === 'month') {
    state.selectedId = null
    body.innerHTML = head + renderMonthHTML(state)
    bindTabs()
    bindMonth(body, state, { redraw, run })
    return
  }

  const selectedBlock =
    state.selectedId != null
      ? state.blocks.find((b) => String(b.id) === String(state.selectedId)) || null
      : null
  // Sul telefono resta visibile il giorno del blocco selezionato (anche se lo si sposta di giorno)
  if (selectedBlock) state.mobileDay = selectedBlock.day_of_week

  const editableDays = DAYS.map((_, i) => i).filter((i) => canEdit(state, i))
  state.draft.days = state.draft.days.filter((d) => editableDays.includes(d))

  body.innerHTML = `
    ${head}
    ${renderWeekBarHTML(state)}
    ${renderKindNoticeHTML(state)}
    <div class="tt-layout">
      <section class="card tt-grid-card">
        <div class="tt-grid-hint">
          <span><span class="tt-hint-phone">Tocca un giorno per vederlo · </span>${
            editableDays.length
              ? 'Trascina sul vuoto per creare · Trascina un blocco per spostarlo · Tocca un blocco per modificarlo'
              : 'Scegli un modello per iniziare'
          }</span>
          <span class="tt-legend"><i></i> studio <i class="is-other"></i> lezioni e impegni</span>
        </div>
        ${hiddenBlocksHTML(state)}
        ${renderGridHTML(state)}
      </section>
      <aside class="tt-sidebar">
        ${editableDays.length ? renderPanelHTML(selectedBlock, state) : ''}
        ${selectedBlock ? '' : renderToolsHTML(state)}
      </aside>
    </div>
  `
  bindTabs()
  bindWeekBar(body, state, { redraw, run })
  body.querySelectorAll('[data-select-block]').forEach((btn) =>
    btn.addEventListener('click', () => {
      state.selectedId = btn.dataset.selectBlock
      redraw()
    })
  )

  if (state.focusTitleOnDraw) {
    state.focusTitleOnDraw = false
    const inp = body.querySelector('#tt-title-input')
    if (inp) {
      inp.focus()
      inp.select()
    }
  }

  attachGridInteractions(body, state, createBlockFromTemplate)
  attachPanelInteractions(body, state, selectedBlock, createBlockFromTemplate)
}

function attachGridInteractions(body, state, createBlockFromTemplate) {
  const gridWrap = body.querySelector('#tt-grid-wrap')
  if (!gridWrap) return

  const cols = [...gridWrap.querySelectorAll('.scol[data-day]')]
  const heads = [...gridWrap.querySelectorAll('[data-day-head]')]

  const clearColHighlights = () => {
    cols.forEach((c) => c.classList.remove('drop-target'))
    heads.forEach((h) => h.classList.remove('drop-target'))
  }

  const highlightCol = (day) => {
    clearColHighlights()
    cols[day]?.classList.add('drop-target')
    heads[day]?.classList.add('drop-target')
  }

  // Solo le colonne visibili: sul telefono gli altri giorni sono nascosti (larghezza zero)
  const dayFromX = (clientX) => {
    const visible = cols
      .map((c, i) => ({ i, r: c.getBoundingClientRect() }))
      .filter((c) => c.r.width > 0)
    for (const { i, r } of visible) {
      if (clientX >= r.left && clientX <= r.right) return i
    }
    if (visible.length) {
      if (clientX < visible[0].r.left) return visible[0].i
      return visible[visible.length - 1].i
    }
    return 0
  }

  const focusDayOnPhone = (day) => {
    state.mobileDay = day
    gridWrap.dataset.focusDay = String(day)
    heads.forEach((h, i) => {
      h.classList.toggle('is-focus', i === day)
      h.setAttribute('aria-pressed', String(i === day))
    })
  }
  heads.forEach((h, i) => {
    h.addEventListener('click', () => focusDayOnPhone(i))
    h.addEventListener('keydown', (e) => {
      if (e.target !== h) return
      if (e.key !== 'Enter' && e.key !== ' ') return
      e.preventDefault()
      focusDayOnPhone(i)
    })
  })

  // Click per selezione da tastiera
  gridWrap.querySelectorAll('[data-block]').forEach((el) => {
    el.addEventListener('keydown', (ev) => {
      if (ev.key === 'Enter' || ev.key === ' ') {
        ev.preventDefault()
        state.selectedId = el.dataset.block
        state.error = ''
        draw(body, state, createBlockFromTemplate)
      }
    })
  })

  // Interazioni dirette con Pointer Events: resize, move, drag-to-create
  let suppressNextEmptyClick = false

  gridWrap.addEventListener('pointerdown', (e) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return

    const resizeHandle = e.target.closest('[data-resize]')
    const blockEl = e.target.closest('[data-block]')
    // Settimana senza modello: si guarda soltanto
    if (e.target.closest('.scol.is-locked')) return

    // 1) RESIZE (bordo superiore o inferiore)
    if (resizeHandle && blockEl) {
      const block = state.blocks.find((b) => String(b.id) === String(blockEl.dataset.block))
      if (!block) return
      e.preventDefault()
      e.stopPropagation()

      const edge = resizeHandle.dataset.resize
      const origStart = block.start_minutes
      const origEnd = block.end_minutes
      let curStart = origStart
      let curEnd = origEnd
      const startY = e.clientY
      const timeEl = blockEl.querySelector('.bl-time')

      blockEl.classList.add('is-interacting')
      document.body.classList.add('tt-resizing')

      const onMove = (ev) => {
        const deltaMin = ((ev.clientY - startY) / HPX) * 60
        if (edge === 'bottom') {
          curEnd = clamp(snapMinutes(origEnd + deltaMin), origStart + MIN_DURATION, MAX_MIN)
        } else {
          curStart = clamp(snapMinutes(origStart + deltaMin), MIN_MIN, origEnd - MIN_DURATION)
        }
        const top = minutesToY(curStart)
        const height = Math.max(18, minutesToY(curEnd) - top - 1)
        blockEl.style.top = `${top}px`
        blockEl.style.height = `${height}px`
        blockEl.classList.toggle('is-compact', height < 30)
        if (timeEl) timeEl.textContent = formatBlockSubtitle(curStart, curEnd, block.is_study)
      }

      const cleanup = () => {
        window.removeEventListener('pointermove', onMove)
        window.removeEventListener('pointerup', onUp)
        window.removeEventListener('pointercancel', onCancel)
        blockEl.classList.remove('is-interacting')
        document.body.classList.remove('tt-resizing')
      }

      const onCancel = () => {
        cleanup()
        draw(body, state, createBlockFromTemplate)
      }

      const onUp = () => {
        cleanup()
        suppressNextEmptyClick = true
        setTimeout(() => {
          suppressNextEmptyClick = false
        }, 50)
        if (curStart === origStart && curEnd === origEnd) {
          state.selectedId = block.id
          draw(body, state, createBlockFromTemplate)
          return
        }
        state.run(() => saveBlock(state, block, { start_minutes: curStart, end_minutes: curEnd }))
      }

      window.addEventListener('pointermove', onMove)
      window.addEventListener('pointerup', onUp)
      window.addEventListener('pointercancel', onCancel)
      return
    }

    // 2) MOVE (trascinamento blocco tra ore e giorni) o CLICK per selezionare
    if (blockEl) {
      const block = state.blocks.find((b) => String(b.id) === String(blockEl.dataset.block))
      if (!block) return
      e.preventDefault()

      const origDay = block.day_of_week
      const origStart = block.start_minutes
      const origEnd = block.end_minutes
      const duration = origEnd - origStart

      let curDay = origDay
      let curStart = origStart
      let curEnd = origEnd
      let moved = false
      const startX = e.clientX
      const startY = e.clientY
      const timeEl = blockEl.querySelector('.bl-time')

      const onMove = (ev) => {
        if (!moved && Math.hypot(ev.clientX - startX, ev.clientY - startY) < 4) return
        if (!moved) {
          moved = true
          blockEl.classList.add('is-interacting')
          document.body.classList.add('tt-moving')
          blockEl.style.left = '2px'
          blockEl.style.width = 'calc(100% - 4px)'
        }

        const nextDay = dayFromX(ev.clientX)
        if (nextDay !== curDay && cols[nextDay] && canMoveTo(state, block, nextDay)) {
          curDay = nextDay
          cols[nextDay].appendChild(blockEl)
        }
        highlightCol(curDay)

        const deltaMin = ((ev.clientY - startY) / HPX) * 60
        curStart = clamp(snapMinutes(origStart + deltaMin), MIN_MIN, MAX_MIN - duration)
        curEnd = curStart + duration

        blockEl.style.top = `${minutesToY(curStart)}px`
        if (timeEl) timeEl.textContent = formatBlockSubtitle(curStart, curEnd, block.is_study)
      }

      const cleanup = () => {
        window.removeEventListener('pointermove', onMove)
        window.removeEventListener('pointerup', onUp)
        window.removeEventListener('pointercancel', onCancel)
        blockEl.classList.remove('is-interacting')
        document.body.classList.remove('tt-moving')
        clearColHighlights()
      }

      const onCancel = () => {
        cleanup()
        draw(body, state, createBlockFromTemplate)
      }

      const onUp = () => {
        cleanup()
        if (moved) {
          suppressNextEmptyClick = true
          setTimeout(() => {
            suppressNextEmptyClick = false
          }, 50)
        }
        if (!moved) {
          state.selectedId = block.id
          state.error = ''
          draw(body, state, createBlockFromTemplate)
          return
        }
        state.selectedId = block.id
        if (curDay === origDay && curStart === origStart && curEnd === origEnd) {
          draw(body, state, createBlockFromTemplate)
          return
        }
        state.run(() =>
          saveBlock(state, block, { day_of_week: curDay, start_minutes: curStart, end_minutes: curEnd })
        )
      }

      window.addEventListener('pointermove', onMove)
      window.addEventListener('pointerup', onUp)
      window.addEventListener('pointercancel', onCancel)
      return
    }

    // 3) DRAG-TO-CREATE con mouse su uno spazio vuoto della colonna
    const col = e.target.closest('.scol[data-day]')
    if (col && e.pointerType === 'mouse') {
      e.preventDefault()
      const day = Number(col.dataset.day)
      const rect = col.getBoundingClientRect()
      const anchorMin = clamp(snapMinutes(yToMinutes(e.clientY - rect.top)), MIN_MIN, MAX_MIN - MIN_DURATION)
      let curStart = anchorMin
      let curEnd = clamp(anchorMin + 60, anchorMin + MIN_DURATION, MAX_MIN)
      let dragged = false

      const draftEl = document.createElement('div')
      const subj = state.subjects.find((s) => s.id === state.draft.subject_id)
      const draftColor = safeHex(subj?.color || state.draft.color)
      const draftTitle = state.draft.title.trim() || subj?.name || (state.draft.is_study ? 'Studio' : 'Nuovo blocco')
      draftEl.className = 'bl tt-draft'
      draftEl.style.background = draftColor
      draftEl.style.color = contrastText(draftColor)
      draftEl.innerHTML = `<div class="bl-content"><span class="bl-title">${esc(draftTitle)}</span><small class="bl-time"></small></div>`

      const syncDraftEl = () => {
        const top = minutesToY(curStart)
        const height = Math.max(18, minutesToY(curEnd) - top - 1)
        draftEl.style.top = `${top}px`
        draftEl.style.height = `${height}px`
        draftEl.querySelector('.bl-time').textContent = `${fromMinutes(curStart)}–${fromMinutes(curEnd)}`
      }

      const startY = e.clientY

      const onMove = (ev) => {
        if (!dragged && Math.abs(ev.clientY - startY) >= 8) {
          dragged = true
          col.appendChild(draftEl)
          highlightCol(day)
        }
        if (!dragged) return
        const pointerMin = clamp(snapMinutes(yToMinutes(ev.clientY - rect.top)), MIN_MIN, MAX_MIN)
        if (pointerMin >= anchorMin) {
          curStart = anchorMin
          curEnd = clamp(Math.max(anchorMin + MIN_DURATION, pointerMin), MIN_MIN + MIN_DURATION, MAX_MIN)
        } else {
          curStart = clamp(pointerMin, MIN_MIN, anchorMin - MIN_DURATION)
          curEnd = anchorMin
        }
        syncDraftEl()
      }

      const cleanup = () => {
        window.removeEventListener('pointermove', onMove)
        window.removeEventListener('pointerup', onUp)
        window.removeEventListener('pointercancel', onCancel)
        draftEl.remove()
        clearColHighlights()
      }

      const onCancel = () => cleanup()

      const onUp = () => {
        cleanup()
        suppressNextEmptyClick = true
        setTimeout(() => {
          suppressNextEmptyClick = false
        }, 50)
        createBlockFromTemplate({
          day_of_week: day,
          start_minutes: curStart,
          end_minutes: curEnd,
        })
      }

      window.addEventListener('pointermove', onMove)
      window.addEventListener('pointerup', onUp)
      window.addEventListener('pointercancel', onCancel)
    }
  })

  // Tap per creare su dispositivi touch (dove il drag sullo sfondo scorre la pagina)
  gridWrap.addEventListener('click', (e) => {
    if (suppressNextEmptyClick) return
    if (e.target.closest('[data-block]')) return
    const col = e.target.closest('.scol[data-day]')
    if (!col || col.classList.contains('is-locked')) return
    const day = Number(col.dataset.day)
    const rect = col.getBoundingClientRect()
    const start = clamp(snapMinutes(yToMinutes(e.clientY - rect.top)), MIN_MIN, MAX_MIN - MIN_DURATION)
    const end = clamp(start + 60, start + MIN_DURATION, MAX_MIN)
    createBlockFromTemplate({ day_of_week: day, start_minutes: start, end_minutes: end })
  })
}

function attachPanelInteractions(body, state, selectedBlock, createBlockFromTemplate) {
  const panel = body.querySelector('#tt-panel')
  if (!panel) return

  const isEditing = Boolean(selectedBlock)

  const applyChange = (patch) => {
    if (isEditing) {
      state.run(() => saveBlock(state, selectedBlock, patch))
      return
    }
    Object.assign(state.draft, patch)
    draw(body, state, createBlockFromTemplate)
  }

  // Il titolo suggerisce il tipo (es. «Palestra» non è studio); si può sempre cambiare dopo
  const withKind = (title) => {
    const guess = guessIsStudy(title)
    return guess === null ? { title } : { title, is_study: guess }
  }

  // Aggiorna solo i pulsanti del tipo: ridisegnare tutto farebbe perdere il clic in corso
  const syncKind = () =>
    panel.querySelectorAll('[data-pick-study]').forEach((btn) => {
      const active = Boolean(btn.dataset.pickStudy) === state.draft.is_study
      btn.classList.toggle('active', active)
      btn.setAttribute('aria-pressed', String(active))
    })

  // Titolo: anteprima live sul blocco nella griglia mentre si scrive, salvataggio al cambio/Enter
  const titleInp = panel.querySelector('[data-field="title"]')
  if (titleInp) {
    titleInp.addEventListener('input', (e) => {
      if (!isEditing) {
        state.draft.title = e.target.value
        return
      }
      const live = e.target.value.trim() || 'Senza nome'
      const titleEl = body.querySelector(`[data-block="${selectedBlock.id}"] .bl-title`)
      if (titleEl) titleEl.textContent = live
    })

    titleInp.addEventListener('change', (e) => {
      const title = e.target.value.trim()
      if (!isEditing) {
        Object.assign(state.draft, withKind(title))
        syncKind()
      } else if ((title || 'Senza nome') !== selectedBlock.title) applyChange(withKind(title || 'Senza nome'))
    })

    titleInp.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault()
        titleInp.blur()
        if (!isEditing) createBlockFromTemplate()
      }
    })
  }

  // Colore personalizzato
  panel.querySelector('[data-field="color"]')?.addEventListener('change', (e) => {
    applyChange({ color: e.target.value })
  })

  // Swatch colore 1-click
  panel.querySelectorAll('[data-pick-color]').forEach((btn) =>
    btn.addEventListener('click', () => {
      applyChange({ color: btn.dataset.pickColor })
    })
  )

  // Materia 1-click
  panel.querySelectorAll('[data-pick-subject]').forEach((btn) =>
    btn.addEventListener('click', () => {
      const subjectId = btn.dataset.pickSubject || null
      const currentTarget = isEditing ? selectedBlock : state.draft
      const prevSubj = state.subjects.find((s) => s.id === currentTarget.subject_id)
      const nextSubj = state.subjects.find((s) => s.id === subjectId)
      const patch = { subject_id: subjectId }

      if (nextSubj) {
        patch.color = safeHex(nextSubj.color)
        const curTitle = (currentTarget.title || '').trim()
        if (
          !curTitle ||
          curTitle === 'Nuovo' ||
          curTitle === 'Nuovo blocco' ||
          curTitle === 'Senza nome' ||
          (prevSubj && curTitle === prevSubj.name)
        ) {
          patch.title = nextSubj.name
        }
      } else if (!isEditing && prevSubj && currentTarget.title === prevSubj.name) {
        patch.title = ''
      }
      applyChange(patch)
    })
  )

  // Giorno 1-click
  panel.querySelectorAll('[data-pick-day]').forEach((btn) =>
    btn.addEventListener('click', () => {
      const day = Number(btn.dataset.pickDay)
      if (isEditing) {
        if (day !== selectedBlock.day_of_week) applyChange({ day_of_week: day })
        return
      }
      const { days } = state.draft
      applyChange({ days: days.includes(day) ? days.filter((d) => d !== day) : [...days, day].sort() })
    })
  )

  // Durata rapida 1-click
  panel.querySelectorAll('[data-pick-dur]').forEach((btn) =>
    btn.addEventListener('click', () => {
      const dur = Number(btn.dataset.pickDur)
      const target = isEditing ? selectedBlock : state.draft
      let start = target.start_minutes
      let end = start + dur
      if (end > MAX_MIN) {
        end = MAX_MIN
        start = Math.max(MIN_MIN, end - dur)
      }
      applyChange({ start_minutes: start, end_minutes: end })
    })
  )

  // Studio oppure lezione/impegno
  panel.querySelectorAll('[data-pick-study]').forEach((btn) =>
    btn.addEventListener('click', () => {
      applyChange({ is_study: Boolean(btn.dataset.pickStudy) })
    })
  )

  // Input orari inizio/fine: si salvano all'uscita, perché 'change' scatta a ogni cifra scritta
  panel.querySelector('[data-field="start_minutes"]')?.addEventListener('blur', (e) => {
    const target = isEditing ? selectedBlock : state.draft
    if (!e.target.value || toMinutes(e.target.value) === target.start_minutes) return
    const start = clamp(toMinutes(e.target.value), 0, 24 * 60 - MIN_DURATION)
    let end = target.end_minutes
    if (end <= start) end = Math.min(24 * 60, start + 60)
    if (end <= start) return
    applyChange({ start_minutes: start, end_minutes: end })
  })

  panel.querySelector('[data-field="end_minutes"]')?.addEventListener('blur', (e) => {
    const target = isEditing ? selectedBlock : state.draft
    if (!e.target.value || toMinutes(e.target.value) === target.end_minutes) return
    const end = clamp(toMinutes(e.target.value), MIN_DURATION, 24 * 60)
    let start = target.start_minutes
    if (end <= start) start = Math.max(0, end - 60)
    if (end <= start) return
    applyChange({ start_minutes: start, end_minutes: end })
  })

  // Crea blocco dal pannello
  panel.querySelector('#tt-create-submit')?.addEventListener('click', () => {
    createBlockFromTemplate({}, false)
  })

  // Duplica blocco selezionato (subito dopo o il giorno successivo)
  panel.querySelector('[data-action="duplicate"]')?.addEventListener('click', () => {
    if (!selectedBlock) return
    const dur = selectedBlock.end_minutes - selectedBlock.start_minutes
    let day = selectedBlock.day_of_week
    let start = selectedBlock.end_minutes
    let end = start + dur
    if (end > MAX_MIN) {
      if (canMoveTo(state, selectedBlock, (day + 1) % 7)) day = (day + 1) % 7
      start = selectedBlock.start_minutes
      end = selectedBlock.end_minutes
    }
    createBlockFromTemplate(
      {
        day_of_week: day,
        start_minutes: start,
        end_minutes: end,
        title: selectedBlock.title,
        color: selectedBlock.color,
        subject_id: selectedBlock.subject_id,
        is_study: selectedBlock.is_study,
      },
      false
    )
  })

  // Elimina blocco
  panel.querySelector('[data-action="delete"]')?.addEventListener('click', () => {
    state.run(() => removeBlock(state, selectedBlock))
  })

  // Chiudi selezione
  panel.querySelector('[data-action="close"]')?.addEventListener('click', () => {
    state.selectedId = null
    draw(body, state, createBlockFromTemplate)
  })
}
