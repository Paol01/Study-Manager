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
      .select('id,parent_id,title,kind,status,completion_pct,position')
      .eq('subject_id', subjectId)
      .order('position')
      .order('created_at')
  )
}

export async function listItemsForSubjects(ids) {
  if (!ids.length) return []
  return check(
    await supabase
      .from('program_items')
      .select('id,subject_id,parent_id,status,completion_pct')
      .in('subject_id', ids)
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

export async function listTimetableBlocks(semesterId) {
  return check(
    await supabase
      .from('timetable_blocks')
      .select('id,semester_id,subject_id,day_of_week,start_minutes,end_minutes,title,color,recurrence')
      .eq('semester_id', semesterId)
      .order('day_of_week')
      .order('start_minutes')
  )
}

export async function addTimetableBlock(semesterId, block) {
  return check(
    await supabase
      .from('timetable_blocks')
      .insert({ semester_id: semesterId, ...block })
      .select()
      .single()
  )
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

export async function deleteTimetableBlock(id) {
  check(await supabase.from('timetable_blocks').delete().eq('id', id))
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
        'id,subject_id,title,cfu,status,grade,passed_on,notes,created_at,subjects(id,name,color,cfu),exam_appointments(id,exam_id,label,exam_date,exam_time,location,outcome,notes,created_at)'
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

export async function setSessionItems(sessionId, itemIds) {
  check(await supabase.from('session_items').delete().eq('session_id', sessionId))
  if (!itemIds.length) return
  const rows = itemIds.map((program_item_id) => ({
    session_id: sessionId,
    program_item_id,
  }))
  check(await supabase.from('session_items').insert(rows))
}

export async function deleteStudySession(id) {
  check(await supabase.from('study_sessions').delete().eq('id', id))
}

export async function listAllProgramItems() {
  return check(
    await supabase
      .from('program_items')
      .select('id,subject_id,parent_id,title,kind,status,completion_pct,position')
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

export async function getSettings(userId) {
  return check(
    await supabase
      .from('settings')
      .select('user_id,review_interval_low,review_interval_mid,review_interval_high,daily_goal_minutes')
      .eq('user_id', userId)
      .maybeSingle()
  )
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
    'timetable_blocks',
    'exams',
    'exam_appointments',
    'study_sessions',
    'session_items',
    'settings',
  ]
  const result = {}
  for (const t of tables) {
    const { data, error } = await supabase.from(t).select('*')
    if (!error) result[t] = data
  }
  return result
}

export async function importBackupData(backup) {
  const ordered = [
    ['profiles', 'id'],
    ['academic_years', 'id'],
    ['semesters', 'id'],
    ['subjects', 'id'],
    ['program_items', 'id'],
    ['timetable_blocks', 'id'],
    ['exams', 'id'],
    ['exam_appointments', 'id'],
    ['study_sessions', 'id'],
    ['session_items', 'id'],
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