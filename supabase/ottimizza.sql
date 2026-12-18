-- Ottimizzazione del database (da eseguire a mano nell'SQL editor di Supabase).
-- Non cambia i dati: rende più veloci le regole di sicurezza (RLS) e i collegamenti tra tabelle.
-- Si può rieseguire senza problemi.

begin;

-- 1. Regole RLS: (select auth.uid()) viene calcolato una volta per query invece che per ogni riga.
alter policy "profilo proprio" on public.profiles using (id = (select auth.uid())) with check (id = (select auth.uid()));
alter policy "anni propri" on public.academic_years using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
alter policy "annotazioni proprie" on public.annotations using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
alter policy "eventi calendario propri" on public.calendar_events using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
alter policy "attivita giornaliere proprie" on public.daily_activities using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
alter policy "registri attivita giornaliere propri" on public.daily_activity_logs using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
alter policy "appelli propri" on public.exam_appointments using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
alter policy "esami propri" on public.exams using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
alter policy "esercizi palestra propri" on public.gym_exercises using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
alter policy "serie palestra proprie" on public.gym_sets using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
alter policy "elementi propri" on public.program_items using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
alter policy "voci del programma proprie" on public.program_points using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
alter policy "selezioni ripasso proprie" on public.review_selections using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
alter policy "ripassi propri" on public.reviews using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
alter policy "semestri propri" on public.semesters using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
alter policy "elementi sessione propri" on public.session_items using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
alter policy "impostazioni proprie" on public.settings using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
alter policy "sessioni proprie" on public.study_sessions using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
alter policy "materie proprie" on public.subjects using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
alter policy "sottoattivita proprie" on public.task_subitems using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
alter policy "attivita proprie" on public.tasks using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
alter policy "blocchi orario propri" on public.timetable_blocks using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));

-- 2. Indici sui collegamenti tra tabelle (servono a filtri e cancellazioni a cascata).
create index if not exists academic_years_user_id_idx on public.academic_years (user_id);
create index if not exists annotations_program_item_id_idx on public.annotations (program_item_id);
create index if not exists annotations_subject_id_idx on public.annotations (subject_id);
create index if not exists calendar_events_subject_id_idx on public.calendar_events (subject_id);
create index if not exists exam_appointments_user_id_idx on public.exam_appointments (user_id);
create index if not exists exams_subject_id_idx on public.exams (subject_id);
create index if not exists program_items_parent_id_idx on public.program_items (parent_id);
create index if not exists program_items_user_id_idx on public.program_items (user_id);
create index if not exists program_points_user_id_idx on public.program_points (user_id);
create index if not exists review_selections_user_id_idx on public.review_selections (user_id);
create index if not exists reviews_program_item_id_idx on public.reviews (program_item_id);
create index if not exists reviews_selection_id_idx on public.reviews (selection_id);
create index if not exists semesters_academic_year_id_idx on public.semesters (academic_year_id);
create index if not exists semesters_user_id_idx on public.semesters (user_id);
create index if not exists session_items_program_item_id_idx on public.session_items (program_item_id);
create index if not exists session_items_user_id_idx on public.session_items (user_id);
create index if not exists study_sessions_subject_id_idx on public.study_sessions (subject_id);
create index if not exists subjects_semester_id_idx on public.subjects (semester_id);
create index if not exists subjects_user_id_idx on public.subjects (user_id);
create index if not exists task_subitems_user_id_idx on public.task_subitems (user_id);
create index if not exists tasks_program_item_id_idx on public.tasks (program_item_id);
create index if not exists tasks_subject_id_idx on public.tasks (subject_id);
create index if not exists timetable_blocks_subject_id_idx on public.timetable_blocks (subject_id);
create index if not exists timetable_blocks_user_id_idx on public.timetable_blocks (user_id);

-- 3. Vecchia copia delle voci del programma, non più usata dopo il passaggio a program_points.
drop table if exists public.annotations_voci_backup;

commit;
