-- Widget per telefono e Windows (applicato il 24/12/2026).
-- Una sola riga per utente: il token del link segreto e la copia del timer in corso.
-- Per cambiare il link (poi vanno aggiornati i widget):
--   update public.widget_feed set token = replace(gen_random_uuid()::text || gen_random_uuid()::text, '-', '');
create table if not exists public.widget_feed (
  user_id uuid primary key default auth.uid() references auth.users(id) on delete cascade,
  token text not null unique
    default replace(gen_random_uuid()::text || gen_random_uuid()::text, '-', ''),
  timer jsonb,
  updated_at timestamptz not null default now()
);

alter table public.widget_feed enable row level security;

create policy "widget propri" on public.widget_feed
  for all to authenticated
  using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));

revoke all on public.widget_feed from anon, authenticated;
grant select on public.widget_feed to authenticated;
grant insert (user_id, timer, updated_at), update (timer, updated_at) on public.widget_feed to authenticated;
grant select on public.widget_feed to service_role;

insert into public.widget_feed (user_id) select id from public.profiles on conflict do nothing;

-- Tutto ciò che i widget mostrano. 'off' sono i giorni senza lezioni: le vacanze e gli
-- eventi il cui titolo comincia con "Sessione".
create or replace function public.widget_payload(p_token text)
returns json language sql stable security definer set search_path = '' as $$
  with me as (
    select user_id, timer, (now() at time zone 'Europe/Rome')::date as today
    from public.widget_feed where token = p_token
  )
  select json_build_object(
    'blocks', coalesce((
      select json_agg(json_build_object('d', b.day_of_week, 's', b.start_minutes, 'e', b.end_minutes, 't', b.title, 'c', coalesce(s.color, b.color))
        order by b.day_of_week, b.start_minutes)
      from public.timetable_blocks b
      join public.subjects s on s.id = b.subject_id
      join public.semesters m on m.id = b.semester_id
      join public.academic_years y on y.id = m.academic_year_id and y.is_current
      where b.user_id = me.user_id), '[]'::json),
    'off', coalesce((
      select json_agg(json_build_object('a', c.start_date, 'b', c.end_date) order by c.start_date)
      from public.calendar_events c
      where c.user_id = me.user_id and c.end_date >= me.today
        and (c.kind = 'holiday' or c.title ilike 'sessione%')), '[]'::json),
    'exams', coalesce((
      select json_agg(json_build_object('t', coalesce(s.name, e.title), 'c', coalesce(s.color, '#f4c6aa'), 'l', a.label, 'd', a.exam_date, 'h', left(a.exam_time::text, 5))
        order by a.exam_date, a.exam_time)
      from public.exam_appointments a
      join public.exams e on e.id = a.exam_id
      left join public.subjects s on s.id = e.subject_id
      where a.user_id = me.user_id and a.outcome = 'scheduled' and e.status <> 'passed' and a.exam_date >= me.today), '[]'::json),
    'days', coalesce((
      select json_agg(json_build_object('d', q.d, 'm', q.m) order by q.d)
      from (
        select (coalesce(x.ended_at, x.started_at, x.created_at) at time zone 'Europe/Rome')::date as d, sum(x.duration_minutes) as m
        from public.study_sessions x
        where x.user_id = me.user_id and x.status = 'completed'
          and coalesce(x.ended_at, x.started_at, x.created_at) > now() - interval '15 days'
        group by 1) q), '[]'::json),
    'goal', coalesce((select g.daily_goal_minutes from public.settings g where g.user_id = me.user_id), 180),
    'timer', me.timer)
  from me
$$;

revoke all on function public.widget_payload(text) from public, anon, authenticated;
grant execute on function public.widget_payload(text) to service_role;
