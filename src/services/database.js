import { supabase } from '../config/supabase.js'

function check({ data, error }) {
  if (error) throw new Error(error.message)
  return data
}

export async function getCurrentYear() {
  return check(
    await supabase.from('academic_years').select('id,label').eq('is_current', true).maybeSingle()
  )
}

export async function getOrCreateSemester(yearId, name = 'Primo semestre') {
  const existing = check(
    await supabase
      .from('semesters')
      .select('id,name')
      .eq('academic_year_id', yearId)
      .order('created_at')
      .limit(1)
      .maybeSingle()
  )
  if (existing) return existing
  return check(
    await supabase
      .from('semesters')
      .insert({ academic_year_id: yearId, name })
      .select('id,name')
      .single()
  )
}

export async function listSubjects(semesterId) {
  return check(
    await supabase
      .from('subjects')
      .select('id,name,color,cfu,drive_url')
      .eq('semester_id', semesterId)
      .order('created_at')
  )
}

export async function addSubject(semesterId, subject) {
  return check(
    await supabase.from('subjects').insert({ semester_id: semesterId, ...subject }).select().single()
  )
}

export async function deleteSubject(id) {
  check(await supabase.from('subjects').delete().eq('id', id))
}

export async function getSubject(id) {
  return check(
    await supabase.from('subjects').select('id,name,color,cfu,drive_url').eq('id', id).single()
  )
}

export async function listItems(subjectId) {
  return check(
    await supabase
      .from('program_items')
      .select('id,parent_id,title,kind,status,completion_pct,position,obsidian_path')
      .eq('subject_id', subjectId)
      .order('position')
      .order('created_at')
  )
}

export async function listFullItemsForSubjects(ids) {
  if (!ids.length) return []
  return check(
    await supabase
      .from('program_items')
      .select('id,subject_id,parent_id,title,kind,status,completion_pct,position,obsidian_path')
      .in('subject_id', ids)
      .order('position')
      .order('created_at')
  )
}

export async function listAnnotationsForSubjects(ids) {
  if (!ids.length) return []
  return check(
    await supabase
      .from('annotations')
      .select('id,note_date,subject_id,program_item_id,kind,content,is_resolved,created_at')
      .in('subject_id', ids)
      .order('created_at')
  )
}

export async function addItem(subjectId, parentId, title, kind = 'topic', position = 0) {
  return check(
    await supabase
      .from('program_items')
      .insert({ subject_id: subjectId, parent_id: parentId, title, kind, position })
      .select()
      .single()
  )
}

export async function updateItem(id, patch) {
  check(await supabase.from('program_items').update(patch).eq('id', id))
}

export async function deleteItem(id) {
  check(await supabase.from('program_items').delete().eq('id', id))
}

export async function updateTimetableBlock(id, patch) {
  return check(
    await supabase
      .from('timetable_blocks')
      .update(patch)
      .eq('id', id)
      .select()
      .single()
  )
}

export async function deleteTimetableBlocks(ids) {
  if (!ids.length) return
  check(await supabase.from('timetable_blocks').delete().in('id', ids))
}

export async function listAllSubjects() {
  return check(
    await supabase
      .from('subjects')
      .select('id,name,color,cfu,semester_id')
      .order('created_at')
  )
}

export async function listExams() {
  return check(
    await supabase
      .from('exams')
      .select(
        'id,subject_id,title,cfu,status,grade,passed_on,notes,plan_excluded,plan_appointment_id,created_at,subjects(id,name,color,cfu),exam_appointments(id,exam_id,label,exam_date,exam_time,location,outcome,notes,created_at)'
      )
      .order('created_at')
  )
}

export async function addExam(exam) {
  return check(await supabase.from('exams').insert(exam).select().single())
}

export async function updateExam(id, patch) {
  return check(await supabase.from('exams').update(patch).eq('id', id).select().single())
}

export async function deleteExam(id) {
  check(await supabase.from('exams').delete().eq('id', id))
}

export async function addExamAppointment(examId, appointment) {
  return check(
    await supabase
      .from('exam_appointments')
      .insert({ exam_id: examId, ...appointment })
      .select()
      .single()
  )
}

export async function updateExamAppointment(id, patch) {
  return check(
    await supabase
      .from('exam_appointments')
      .update(patch)
      .eq('id', id)
      .select()
      .single()
  )
}

export async function deleteExamAppointment(id) {
  check(await supabase.from('exam_appointments').delete().eq('id', id))
}

/* --- Sessioni di studio --- */

export async function listStudySessions() {
  return check(
    await supabase
      .from('study_sessions')
      .select(
        'id,subject_id,mode,status,planned_date,planned_start,planned_end,started_at,ended_at,duration_minutes,activity_types,comprehension_rating,difficulties,to_review,notes,created_at,subjects(id,name,color),session_items(id,program_item_id,rating,program_items(id,title))'
      )
      .order('created_at', { ascending: false })
  )
}

export async function addStudySession(sessionRow, itemIds = []) {
  const created = check(
    await supabase.from('study_sessions').insert(sessionRow).select().single()
  )
  if (itemIds.length) {
    await setSessionItems(created.id, itemIds)
  }
  return created
}

export async function updateStudySession(id, patch, itemIds = null) {
  const updated = check(
    await supabase.from('study_sessions').update(patch).eq('id', id).select().single()
  )
  if (itemIds !== null) {
    await setSessionItems(id, itemIds)
  }
  return updated
}

// Ogni voce può essere l'id dell'argomento oppure { id, rating } con il voto dato in sessione
export async function setSessionItems(sessionId, itemIds) {
  check(await supabase.from('session_items').delete().eq('session_id', sessionId))
  if (!itemIds.length) return
  const rows = itemIds.map((entry) =>
    typeof entry === 'string'
      ? { session_id: sessionId, program_item_id: entry }
      : { session_id: sessionId, program_item_id: entry.id, rating: entry.rating ?? null }
  )
  check(await supabase.from('session_items').insert(rows))
}

export async function deleteStudySession(id) {
  check(await supabase.from('study_sessions').delete().eq('id', id))
}

export async function listAllProgramItems() {
  return check(
    await supabase
      .from('program_items')
      .select('id,subject_id,parent_id,title,kind,status,completion_pct,position,obsidian_path')
      .order('position')
      .order('created_at')
  )
}

/* --- Impostazioni, Anni accademici, Semestri e Profilo --- */

export async function listAcademicYears() {
  return check(
    await supabase
      .from('academic_years')
      .select('id,label,starts_on,ends_on,is_current,created_at')
      .order('created_at', { ascending: false })
  )
}

export async function addAcademicYear(label, makeCurrent = false) {
  if (makeCurrent) {
    check(await supabase.from('academic_years').update({ is_current: false }).eq('is_current', true))
  }
  return check(
    await supabase
      .from('academic_years')
      .insert({ label, is_current: makeCurrent })
      .select()
      .single()
  )
}

export async function setCurrentAcademicYear(yearId) {
  check(await supabase.from('academic_years').update({ is_current: false }).neq('id', yearId))
  check(await supabase.from('academic_years').update({ is_current: true }).eq('id', yearId))
}

export async function deleteAcademicYear(yearId) {
  check(await supabase.from('academic_years').delete().eq('id', yearId))
}

export async function listSemesters(yearId) {
  return check(
    await supabase
      .from('semesters')
      .select('id,academic_year_id,name,starts_on,ends_on,created_at')
      .eq('academic_year_id', yearId)
      .order('created_at')
  )
}

export async function addSemester(yearId, name) {
  return check(
    await supabase.from('semesters').insert({ academic_year_id: yearId, name }).select().single()
  )
}

export async function updateSemester(id, patch) {
  return check(await supabase.from('semesters').update(patch).eq('id', id).select().single())
}

export async function updateSubject(id, patch) {
  return check(await supabase.from('subjects').update(patch).eq('id', id).select().single())
}

export async function getProfile(userId) {
  return check(
    await supabase.from('profiles').select('id,display_name,created_at').eq('id', userId).maybeSingle()
  )
}

export async function upsertProfile(userId, displayName) {
  return check(
    await supabase
      .from('profiles')
      .upsert({ id: userId, display_name: displayName }, { onConflict: 'id' })
      .select()
      .single()
  )
}

// Widget: il token del link segreto e la copia del timer in corso (supabase/widget_feed.sql)
export async function getWidgetToken() {
  return check(await supabase.from('widget_feed').select('token').maybeSingle())?.token ?? null
}

// Il timer in corso, condiviso tra il sito e i widget: { timer, updated_at }
export async function getSharedTimer() {
  return check(await supabase.from('widget_feed').select('timer,updated_at').maybeSingle())
}

export async function setSharedTimer(timer) {
  const { data } = await supabase.auth.getSession()
  const userId = data.session?.user.id
  if (!userId) return null
  if (timer?.sid) {
    timer.name = check(await supabase.from('subjects').select('name').eq('id', timer.sid).maybeSingle())?.name ?? null
  }
  return check(
    await supabase
      .from('widget_feed')
      .update({ timer, updated_at: new Date().toISOString() })
      .eq('user_id', userId)
      .select('updated_at')
      .maybeSingle()
  )
}

export async function getSettings(userId) {
  return check(
    await supabase
      .from('settings')
      .select('user_id,review_interval_low,review_interval_mid,review_interval_high,daily_goal_minutes')
      .eq('user_id', userId)
      .maybeSingle()
  )
}

// Giorni al ripasso successivo scelti nelle Impostazioni (RLS restituisce solo la propria riga)
export async function getReviewIntervals() {
  const row = check(
    await supabase
      .from('settings')
      .select('review_interval_low,review_interval_mid,review_interval_high')
      .maybeSingle()
  )
  return {
    low: row?.review_interval_low ?? 1,
    mid: row?.review_interval_mid ?? 3,
    high: row?.review_interval_high ?? 7,
  }
}

export async function upsertSettings(userId, patch) {
  return check(
    await supabase
      .from('settings')
      .upsert({ user_id: userId, updated_at: new Date().toISOString(), ...patch }, { onConflict: 'user_id' })
      .select()
      .single()
  )
}

export async function exportAllData() {
  const tables = [
    'profiles',
    'academic_years',
    'semesters',
    'subjects',
    'program_items',
    'timetable_weeks',
    'timetable_plan',
    'timetable_days',
    'timetable_blocks',
    'exams',
    'exam_appointments',
    'study_sessions',
    'session_items',
    'tasks',
    'task_subitems',
    'review_selections',
    'reviews',
    'annotations',
    'program_points',
    'program_files',
    'program_notes',
    'plan_notes',
    'plan_days',
    'calendar_events',
    'daily_activities',
    'daily_activity_logs',
    'gym_exercises',
    'gym_sets',
    'settings',
  ]
  // Supabase restituisce al massimo 1000 righe per richiesta: le tabelle più lunghe
  // (es. serie della palestra) si leggono a pagine, altrimenti il backup resterebbe a metà.
  const PAGE = 1000
  const result = {}
  for (const t of tables) {
    const rows = []
    for (let from = 0; ; from += PAGE) {
      const order = t === 'settings' ? 'user_id' : 'id'
      const { data, error } = await supabase
        .from(t)
        .select('*')
        .order(order)
        .range(from, from + PAGE - 1)
      // meglio nessun backup che uno incompleto senza avviso
      if (error) throw new Error(`${t}: ${error.message}`)
      rows.push(...data)
      if (data.length < PAGE) break
    }
    result[t] = rows
  }
  return result
}

// Nei backup fatti prima della tabella program_points le voci del programma stavano
// in annotations, con kind 'general' e il prefisso '• ': le si sposta nella tabella giusta.
const OLD_POINT_PREFIX = '• '

function withProgramPoints(backup) {
  const annotations = backup?.annotations
  if (!Array.isArray(annotations) || backup.program_points) return backup
  const isOldPoint = (a) =>
    a.kind === 'general' && a.program_item_id && a.content?.startsWith(OLD_POINT_PREFIX)
  const old = annotations.filter(isOldPoint)
  if (!old.length) return backup
  const counters = new Map()
  const points = [...old]
    .sort((a, b) => String(a.created_at).localeCompare(String(b.created_at)))
    .map((a) => {
      const position = counters.get(a.program_item_id) || 0
      counters.set(a.program_item_id, position + 1)
      return {
        id: a.id,
        user_id: a.user_id,
        program_item_id: a.program_item_id,
        content: a.content.slice(OLD_POINT_PREFIX.length),
        is_known: !!a.is_resolved,
        position,
        created_at: a.created_at,
      }
    })
  return { ...backup, annotations: annotations.filter((a) => !isOldPoint(a)), program_points: points }
}

// Nei backup fatti prima delle settimane tipo i blocchi non hanno week_id: finiscono in una
// settimana tipo da assegnare poi dall'Orario, altrimenti non si vedrebbero più.
function withTimetableWeeks(backup) {
  const blocks = backup?.timetable_blocks
  if (!Array.isArray(blocks) || !blocks.length || backup.timetable_weeks) return backup
  const week = { id: crypto.randomUUID(), user_id: blocks[0].user_id, name: 'Orario dal backup' }
  return {
    ...backup,
    timetable_weeks: [week],
    timetable_blocks: blocks.map((b) => ({
      ...b,
      week_id: week.id,
      day_id: null,
      is_study: /^studio/i.test(b.title || ''),
    })),
  }
}

export async function importBackupData(backup) {
  backup = withTimetableWeeks(withProgramPoints(backup))
  const ordered = [
    ['profiles', 'id'],
    ['academic_years', 'id'],
    ['semesters', 'id'],
    ['subjects', 'id'],
    ['program_items', 'id'],
    ['timetable_weeks', 'id'],
    ['timetable_plan', 'user_id,week_start'],
    ['timetable_days', 'id'],
    ['timetable_blocks', 'id'],
    ['exams', 'id'],
    ['exam_appointments', 'id'],
    ['study_sessions', 'id'],
    ['session_items', 'id'],
    ['tasks', 'id'],
    ['task_subitems', 'id'],
    ['review_selections', 'id'],
    ['reviews', 'id'],
    ['annotations', 'id'],
    ['program_points', 'id'],
    ['program_files', 'id'],
    ['program_notes', 'id'],
    ['plan_notes', 'id'],
    ['plan_days', 'user_id,day'],
    ['calendar_events', 'id'],
    ['daily_activities', 'id'],
    ['daily_activity_logs', 'id'],
    ['gym_exercises', 'id'],
    ['gym_sets', 'id'],
    ['settings', 'user_id'],
  ]
  const restored = {}
  for (const [table, conflictCol] of ordered) {
    let rows = backup?.[table]
    if (!Array.isArray(rows) || !rows.length) continue
    if (table === 'program_items') {
      // Ordina i nodi per livello (padri prima dei figli) per rispettare la FK parent_id
      const byId = new Set(rows.map((r) => r.id))
      const sorted = []
      const placed = new Set()
      let guard = rows.length + 1
      while (sorted.length < rows.length && guard-- > 0) {
        const next = rows.filter(
          (r) => !placed.has(r.id) && (!r.parent_id || !byId.has(r.parent_id) || placed.has(r.parent_id))
        )
        if (!next.length) break
        for (const r of next) {
          placed.add(r.id)
          sorted.push(r)
        }
      }
      rows = sorted.length === rows.length ? sorted : rows
    }
    const { error } = await supabase.from(table).upsert(rows, { onConflict: conflictCol })
    if (error) throw new Error(`${table}: ${error.message}`)
    restored[table] = rows.length
  }
  return restored
}

/* --- Cose da fare --- */

export async function listTasks() {
  return check(
    await supabase
      .from('tasks')
      .select(
        'id,subject_id,program_item_id,title,priority,due_date,estimated_hours,is_done,created_at,subjects(id,name,color),program_items(id,title),task_subitems(id,task_id,title,is_done,position,created_at)'
      )
      .order('created_at')
  )
}

export async function addTask(task) {
  return check(await supabase.from('tasks').insert(task).select().single())
}

export async function updateTask(id, patch) {
  return check(await supabase.from('tasks').update(patch).eq('id', id).select().single())
}

export async function deleteTask(id) {
  check(await supabase.from('tasks').delete().eq('id', id))
}

export async function addTaskSubitem(taskId, subitem) {
  return check(
    await supabase
      .from('task_subitems')
      .insert({ task_id: taskId, ...subitem })
      .select()
      .single()
  )
}

export async function updateTaskSubitem(id, patch) {
  return check(await supabase.from('task_subitems').update(patch).eq('id', id).select().single())
}

export async function deleteTaskSubitem(id) {
  check(await supabase.from('task_subitems').delete().eq('id', id))
}

/* --- Ripassi adattivi --- */

export const REVIEW_ELIGIBLE_STATUSES = new Set(['studied', 'to_consolidate', 'mastered'])

function addDaysISO(days) {
  const d = new Date()
  d.setDate(d.getDate() + days)
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

export async function listReviewSelections() {
  return check(
    await supabase
      .from('review_selections')
      .select('id,program_item_id,review_type,first_review_generated,created_at,program_items(id,subject_id,title,status,subjects(id,name,color))')
      .order('created_at')
  )
}

export async function upsertReviewSelection(programItemId, reviewType = 'theory') {
  return check(
    await supabase
      .from('review_selections')
      .upsert(
        { program_item_id: programItemId, review_type: reviewType },
        { onConflict: 'program_item_id' }
      )
      .select()
      .single()
  )
}

export async function updateReviewSelection(id, patch) {
  return check(
    await supabase.from('review_selections').update(patch).eq('id', id).select().single()
  )
}

export async function deleteReviewSelectionByItem(programItemId) {
  check(await supabase.from('review_selections').delete().eq('program_item_id', programItemId))
}

export async function listReviews() {
  return check(
    await supabase
      .from('reviews')
      .select(
        'id,selection_id,program_item_id,review_type,due_date,status,rating,notes,completed_at,created_at,program_items(id,subject_id,title,status,subjects(id,name,color))'
      )
      .order('due_date')
  )
}

export async function addReview(review) {
  return check(await supabase.from('reviews').insert(review).select().single())
}

export async function updateReview(id, patch) {
  return check(await supabase.from('reviews').update(patch).eq('id', id).select().single())
}

// Chiude un ripasso con il voto e programma il successivo
export async function completeReview(review, { rating, notes, nextDate }) {
  await updateReview(review.id, {
    status: 'completed',
    rating,
    notes,
    completed_at: new Date().toISOString(),
  })
  await addReview({
    selection_id: review.selection_id || null,
    program_item_id: review.program_item_id,
    review_type: review.review_type,
    due_date: nextDate,
    status: 'pending',
  })
}

export async function deleteReview(id) {
  check(await supabase.from('reviews').delete().eq('id', id))
}

// Genera il primo ripasso se l'argomento è selezionato, ha raggiunto la soglia e non lo ha ancora generato
export async function maybeGenerateFirstReview(programItemId, itemStatus, lowIntervalDays = 1) {
  if (!REVIEW_ELIGIBLE_STATUSES.has(itemStatus)) return null
  const sel = check(
    await supabase
      .from('review_selections')
      .select('id,program_item_id,review_type,first_review_generated')
      .eq('program_item_id', programItemId)
      .maybeSingle()
  )
  if (!sel || sel.first_review_generated) return null
  const created = await addReview({
    selection_id: sel.id,
    program_item_id: sel.program_item_id,
    review_type: sel.review_type,
    due_date: addDaysISO(lowIntervalDays),
    status: 'pending',
  })
  await updateReviewSelection(sel.id, { first_review_generated: true })
  return created
}

// Mette più argomenti nei ripassi in una volta sola. La selezione nasce già come avviata:
// se l'inserimento dei ripassi fallisce, l'argomento resta riprogrammabile a mano senza doppioni.
export async function startReviews(rows) {
  if (!rows.length) return []
  const selections = check(
    await supabase
      .from('review_selections')
      .upsert(
        rows.map((r) => ({
          program_item_id: r.program_item_id,
          review_type: r.review_type,
          first_review_generated: true,
        })),
        { onConflict: 'program_item_id' }
      )
      .select('id,program_item_id')
  )
  const idByItem = new Map(selections.map((x) => [x.program_item_id, x.id]))
  return check(
    await supabase
      .from('reviews')
      .insert(
        rows.map((r) => ({
          selection_id: idByItem.get(r.program_item_id),
          program_item_id: r.program_item_id,
          review_type: r.review_type,
          due_date: r.due_date,
          status: 'pending',
        }))
      )
      .select()
  )
}

/* --- Annotazioni --- */

export async function listAnnotations() {
  return check(
    await supabase
      .from('annotations')
      .select(
        'id,note_date,subject_id,program_item_id,kind,content,is_resolved,created_at,subjects(id,name,color),program_items(id,title)'
      )
      .order('note_date', { ascending: false })
      .order('created_at', { ascending: false })
  )
}

export async function addAnnotation(annotation) {
  return check(await supabase.from('annotations').insert(annotation).select().single())
}

export async function updateAnnotation(id, patch) {
  return check(
    await supabase.from('annotations').update(patch).eq('id', id).select().single()
  )
}

export async function deleteAnnotation(id) {
  check(await supabase.from('annotations').delete().eq('id', id))
}

/* --- Elenchi del programma (voci degli argomenti) --- */

const POINT_FIELDS = 'id,program_item_id,content,is_known,position'

function toPoint(row) {
  return { id: row.id, item_id: row.program_item_id, text: row.content, is_known: row.is_known }
}

// PDF del materiale (link OneDrive o, se url è vuoto, file del vault): accanto agli argomenti o nel Materiale d'esame.
// Solo le materie aperte, così il limite di 1000 righe per richiesta non si raggiunge.
// Finché la tabella non esiste il Programma funziona come prima, senza PDF.
export async function listProgramFiles(subjectIds) {
  if (!subjectIds.length) return []
  const { data, error } = await supabase
    .from('program_files')
    .select('id,subject_id,program_item_id,title,url,vault_path,category,position')
    .in('subject_id', subjectIds)
    .order('position')
    .order('title')
  if (error) {
    if (error.code === '42P01' || error.code === 'PGRST205') return []
    throw new Error(error.message)
  }
  return data
}

// Note e cheatsheet del vault Obsidian (solo i percorsi), come listProgramFiles
export async function listProgramNotes(subjectIds) {
  if (!subjectIds.length) return []
  const { data, error } = await supabase
    .from('program_notes')
    .select('id,subject_id,program_item_id,kind,title,vault_path,group_label,position')
    .in('subject_id', subjectIds)
    .order('position')
    .order('title')
  if (error) {
    if (error.code === '42P01' || error.code === 'PGRST205') return []
    throw new Error(error.message)
  }
  return data
}

// Senza subjectIds legge tutte le voci (Ripassi); con subjectIds solo quelle delle materie aperte
export async function listProgramPoints(subjectIds) {
  let query = supabase.from('program_points')
  if (subjectIds) {
    if (!subjectIds.length) return []
    query = query
      .select(`${POINT_FIELDS},program_items!inner(subject_id)`)
      .in('program_items.subject_id', subjectIds)
  } else {
    query = query.select(POINT_FIELDS)
  }
  const rows = check(await query.order('position').order('created_at'))
  return rows.map(toPoint)
}

// Le nuove voci vanno in fondo all'elenco dell'argomento
export async function addProgramPoints(itemId, texts) {
  if (!texts.length) return
  const last = check(
    await supabase
      .from('program_points')
      .select('position')
      .eq('program_item_id', itemId)
      .order('position', { ascending: false })
      .limit(1)
  )
  const start = last.length ? last[0].position + 1 : 0
  check(
    await supabase
      .from('program_points')
      .insert(texts.map((text, i) => ({ program_item_id: itemId, content: text, position: start + i })))
  )
}

export async function updateProgramPoint(id, { text, is_known }) {
  const patch = {}
  if (text !== undefined) patch.content = text
  if (is_known !== undefined) patch.is_known = is_known
  check(await supabase.from('program_points').update(patch).eq('id', id))
}

export async function deleteProgramPoints(ids) {
  if (!ids.length) return
  check(await supabase.from('program_points').delete().in('id', ids))
}

/* --- Eventi calendario e vacanze --- */

export async function listCalendarEvents() {
  return check(
    await supabase
      .from('calendar_events')
      .select('id,title,kind,start_date,end_date,subject_id,notes,created_at,subjects(id,name,color)')
      .order('start_date')
  )
}

export async function addCalendarEvent(event) {
  return check(await supabase.from('calendar_events').insert(event).select().single())
}

export async function updateCalendarEvent(id, patch) {
  return check(await supabase.from('calendar_events').update(patch).eq('id', id).select().single())
}

export async function deleteCalendarEvent(id) {
  check(await supabase.from('calendar_events').delete().eq('id', id))
}

export async function listAllTimetableBlocks() {
  return check(
    await supabase
      .from('timetable_blocks')
      .select('id,semester_id,subject_id,week_id,day_id,is_study,day_of_week,start_minutes,end_minutes,title,color')
      .order('day_of_week')
      .order('start_minutes')
  )
}

// Settimane tipo, settimane del calendario a cui sono assegnate e giorni personalizzati:
// come si combinano è in utils/timetable.js
export async function listTimetableWeeks() {
  return check(
    await supabase.from('timetable_weeks').select('id,name,position').order('position').order('created_at')
  )
}

export async function addTimetableWeek(week) {
  return check(await supabase.from('timetable_weeks').insert(week).select().single())
}

export async function updateTimetableWeek(id, patch) {
  return check(await supabase.from('timetable_weeks').update(patch).eq('id', id).select().single())
}

export async function deleteTimetableWeek(id) {
  check(await supabase.from('timetable_weeks').delete().eq('id', id))
}

export async function listTimetablePlan() {
  return check(await supabase.from('timetable_plan').select('id,week_start,week_id').order('week_start'))
}

// weekId nullo: le settimane restano senza orario
export async function assignTimetableWeek(mondays, weekId) {
  if (!mondays.length) return
  if (!weekId) {
    check(await supabase.from('timetable_plan').delete().in('week_start', mondays))
    return
  }
  check(
    await supabase
      .from('timetable_plan')
      .upsert(mondays.map((week_start) => ({ week_start, week_id: weekId })), { onConflict: 'user_id,week_start' })
  )
}

export async function listTimetableDays() {
  return check(await supabase.from('timetable_days').select('id,day').order('day'))
}

export async function addTimetableDay(day) {
  return check(await supabase.from('timetable_days').insert({ day }).select().single())
}

// I blocchi del giorno si eliminano a cascata: torna a valere la settimana tipo
export async function deleteTimetableDay(id) {
  check(await supabase.from('timetable_days').delete().eq('id', id))
}

export async function addTimetableBlocks(semesterId, blocks) {
  if (!blocks.length) return []
  return check(
    await supabase
      .from('timetable_blocks')
      .insert(blocks.map((b) => ({ semester_id: semesterId, ...b })))
      .select()
  )
}

/* --- Piano di studio --- */

export async function listPlanNotes() {
  return check(
    await supabase
      .from('plan_notes')
      .select(
        'id,subject_id,kind,title,chapter,vault_path,words,level,difficulty,minutes_done,finished_on,reviews_done,position,sections,topics,program_level,result'
      )
      .order('position')
  )
}

export async function updatePlanNote(id, patch) {
  return check(await supabase.from('plan_notes').update(patch).eq('id', id).select().single())
}

export async function updatePlanNotes(ids, patch) {
  check(await supabase.from('plan_notes').update(patch).in('id', ids))
}

export async function getPlanDay(day) {
  const rows = check(await supabase.from('plan_days').select('id,day,items,extras,draft').eq('day', day))
  return rows[0] || null
}

// Piani dei giorni passati da `from` a prima di `until`: servono i minuti veri delle voci fatte
export async function listPlanDays(from, until) {
  return check(
    await supabase
      .from('plan_days')
      .select('day,items,extras')
      .eq('draft', false)
      .gte('day', from)
      .lt('day', until)
      .order('day')
  )
}

// Fissa il piano di oggi, al posto di un'eventuale bozza. Se un altro dispositivo l'ha già
// fissato vale il suo.
export async function fixPlanDay(day, items, extras) {
  check(
    await supabase
      .from('plan_days')
      .upsert({ day, items, extras, draft: false }, { onConflict: 'user_id,day', ignoreDuplicates: true })
  )
  check(await supabase.from('plan_days').update({ items, extras, draft: false }).eq('day', day).eq('draft', true))
  return getPlanDay(day)
}

// Bozze dei prossimi giorni, per i widget: [{ day, items, draft: true }]
export async function savePlanDrafts(rows) {
  check(await supabase.from('plan_days').upsert(rows, { onConflict: 'user_id,day' }))
}

// patch: { items } e/o { extras }
export async function updatePlanDay(id, patch) {
  return check(await supabase.from('plan_days').update(patch).eq('id', id).select().single())
}

/* --- Attività giornaliere --- */

export async function listDailyActivities() {
  return check(
    await supabase
      .from('daily_activities')
      .select('id,title,color,days_of_week,is_active,position,created_at')
      .order('position')
      .order('created_at')
  )
}

export async function addDailyActivity(activity) {
  return check(await supabase.from('daily_activities').insert(activity).select().single())
}

export async function updateDailyActivity(id, patch) {
  return check(
    await supabase.from('daily_activities').update(patch).eq('id', id).select().single()
  )
}

export async function deleteDailyActivity(id) {
  check(await supabase.from('daily_activities').delete().eq('id', id))
}

export async function listDailyActivityLogs(fromDate = null, toDate = null) {
  let query = supabase
    .from('daily_activity_logs')
    .select('id,activity_id,log_date,is_done,created_at')
    .order('log_date', { ascending: false })
  if (fromDate) query = query.gte('log_date', fromDate)
  if (toDate) query = query.lte('log_date', toDate)
  return check(await query)
}

export async function setDailyActivityLog(activityId, logDate, isDone) {
  return check(
    await supabase
      .from('daily_activity_logs')
      .upsert(
        { activity_id: activityId, log_date: logDate, is_done: Boolean(isDone) },
        { onConflict: 'activity_id,log_date' }
      )
      .select()
      .single()
  )
}
/* --- Palestra --- */

export async function listGymExercises() {
  return check(
    await supabase
      .from('gym_exercises')
      .select('id,name,muscle,notes,position,created_at')
      .order('position')
      .order('created_at')
  )
}

export async function addGymExercise(exercise) {
  return check(await supabase.from('gym_exercises').insert(exercise).select().single())
}

export async function updateGymExercise(id, patch) {
  return check(await supabase.from('gym_exercises').update(patch).eq('id', id).select().single())
}

export async function deleteGymExercise(id) {
  check(await supabase.from('gym_exercises').delete().eq('id', id))
}

export async function listGymSets() {
  return check(
    await supabase
      .from('gym_sets')
      .select('id,exercise_id,performed_on,weight_kg,reps,position,created_at')
      .order('performed_on', { ascending: false })
      .order('position')
      .order('created_at')
  )
}

export async function addGymSet(set) {
  return check(await supabase.from('gym_sets').insert(set).select().single())
}

export async function updateGymSet(id, patch) {
  return check(await supabase.from('gym_sets').update(patch).eq('id', id).select().single())
}

export async function deleteGymSet(id) {
  check(await supabase.from('gym_sets').delete().eq('id', id))
}
