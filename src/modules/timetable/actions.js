import {
  addTimetableBlocks,
  addTimetableDay,
  deleteTimetableBlocks,
  deleteTimetableDay,
  updateTimetableBlock,
} from '../../services/database.js'
import { shiftISO } from '../../utils/daily.js'
import { buildSchedule } from '../../utils/timetable.js'

// Modifiche ai blocchi della settimana aperta. state.scope decide quanto valgono:
// 'all' cambia il modello (tutte le settimane che lo usano), 'day' solo il giorno toccato,
// che diventa un giorno a parte (timetable_days) con una copia dei suoi blocchi.

export const dateOf = (state, dow) => shiftISO(state.monday, dow)

const modelId = (state) => state.schedule.weekIdOn(state.monday)

export function customDayOf(state, dow) {
  return state.schedule.customDay(dateOf(state, dow))
}

// Senza modello si possono modificare solo i giorni a parte
export function canEdit(state, dow) {
  return state.scope === 'day' || Boolean(customDayOf(state, dow) || modelId(state))
}

// Con 'all' un blocco del modello non può finire in un giorno a parte (sparirebbe dalle altre
// settimane) e un blocco di un giorno a parte non può finire nel modello
export function canMoveTo(state, block, dow) {
  return state.scope === 'day' || Boolean(customDayOf(state, dow)) === Boolean(block.day_id)
}

function ownerOf(state, dow) {
  const custom = customDayOf(state, dow)
  return custom ? { week_id: null, day_id: custom.id } : { week_id: modelId(state), day_id: null }
}

export const copyOf = ({ subject_id, day_of_week, start_minutes, end_minutes, title, color, is_study }) => ({
  subject_id,
  day_of_week,
  start_minutes,
  end_minutes,
  title,
  color,
  is_study,
})

function refresh(state) {
  state.schedule = buildSchedule(state)
}

// Rende il giorno indipendente dal modello. state.copies ricorda la copia di ogni blocco
async function detachDay(state, dow) {
  if (customDayOf(state, dow)) return
  const iso = dateOf(state, dow)
  const source = state.schedule.blocksOn(iso)
  const day = await addTimetableDay(iso)
  try {
    const ids = source.map(() => crypto.randomUUID())
    const rows = await addTimetableBlocks(
      state.semesterId,
      source.map((b, i) => ({ ...copyOf(b), id: ids[i], day_id: day.id }))
    )
    source.forEach((b, i) => state.copies.set(`${iso} ${b.id}`, rows.find((r) => r.id === ids[i])))
    state.days.push(day)
    state.blocks.push(...rows)
    refresh(state)
  } catch (err) {
    // Senza i blocchi il giorno risulterebbe libero: meglio annullare
    await deleteTimetableDay(day.id).catch(() => {})
    throw err
  }
}

// Con 'day' stacca il giorno del blocco e restituisce la copia su cui lavorare
async function editable(state, block) {
  if (state.scope !== 'day' || block.day_id) return block
  const key = `${dateOf(state, block.day_of_week)} ${block.id}`
  await detachDay(state, block.day_of_week)
  return state.copies.get(key)
}

export async function saveBlock(state, original, patch) {
  const block = await editable(state, original)
  state.selectedId = block.id
  const moved = patch.day_of_week !== undefined && patch.day_of_week !== block.day_of_week
  if (moved && state.scope === 'day') await detachDay(state, patch.day_of_week)
  const full = moved ? { ...patch, ...ownerOf(state, patch.day_of_week) } : patch
  Object.assign(block, await updateTimetableBlock(block.id, full))
}

export async function createBlocks(state, days, fields) {
  if (state.scope === 'day') for (const dow of days) await detachDay(state, dow)
  const rows = await addTimetableBlocks(
    state.semesterId,
    days.map((dow) => ({ ...fields, day_of_week: dow, ...ownerOf(state, dow) }))
  )
  state.blocks.push(...rows)
  return rows
}

export async function removeBlock(state, original) {
  const block = await editable(state, original)
  await deleteTimetableBlocks([block.id])
  state.blocks = state.blocks.filter((b) => b.id !== block.id)
  state.selectedId = null
}

// Copia tutti i blocchi di un giorno su altri giorni, al posto di quelli che c'erano
export async function copyDay(state, from, targets) {
  const source = state.schedule.blocksOn(dateOf(state, from)).map(copyOf)
  for (const dow of targets) {
    if (state.scope === 'day') await detachDay(state, dow)
    const old = state.schedule.blocksOn(dateOf(state, dow)).map((b) => b.id)
    const rows = await addTimetableBlocks(
      state.semesterId,
      source.map((b) => ({ ...b, day_of_week: dow, ...ownerOf(state, dow) }))
    )
    state.blocks.push(...rows)
    await deleteTimetableBlocks(old)
    state.blocks = state.blocks.filter((b) => !old.includes(b.id))
    refresh(state)
  }
}

export async function attachDay(state, dow) {
  const custom = customDayOf(state, dow)
  await deleteTimetableDay(custom.id)
  state.days = state.days.filter((d) => d.id !== custom.id)
  state.blocks = state.blocks.filter((b) => b.day_id !== custom.id)
}
