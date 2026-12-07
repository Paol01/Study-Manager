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