-- Widget per telefono e Windows (applicato il 24/12/2026).
-- Una sola riga per utente: i token dei due link segreti e il timer in corso.
-- token: sola lettura (Esami, widget di Windows). write_token: anche le azioni (Studio, Oggi).
-- Prima serve study_plan.sql (piano di studio).
-- Per cambiare il link (poi vanno aggiornati i widget):
--   update public.widget_feed set token = replace(gen_random_uuid()::text || gen_random_uuid()::text, '-', '');
create table if not exists public.widget_feed (
  user_id uuid primary key default auth.uid() references auth.users(id) on delete cascade,
  token text not null unique
    default replace(gen_random_uuid()::text || gen_random_uuid()::text, '-', ''),
  timer jsonb,
  write_token text not null unique
    default replace(gen_random_uuid()::text || gen_random_uuid()::text, '-', ''),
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
    from public.widget_feed where p_token in (token, write_token)
  ), subs as (
    select s.id, s.name, s.color, s.created_at
    from public.subjects s
    join public.semesters m on m.id = s.semester_id
    join public.academic_years y on y.id = m.academic_year_id and y.is_current
    join me on s.user_id = me.user_id
  )
  select json_build_object(
    'day', me.today,
    -- i prossimi 7 giorni secondo le settimane tipo (timetable_weeks.sql): un giorno
    -- personalizzato sostituisce la settimana tipo. 'd' resta il giorno della settimana.
    'blocks', coalesce((
      select json_agg(json_build_object('d', b.day_of_week, 's', b.start_minutes, 'e', b.end_minutes, 't', b.title, 'c', s.color)
        order by b.day_of_week, b.start_minutes)
      from generate_series(0, 6) n
      cross join lateral (select me.today + n as day) g
      left join public.timetable_days x on x.user_id = me.user_id and x.day = g.day
      left join public.timetable_plan p on p.user_id = me.user_id and p.week_start = date_trunc('week', g.day::timestamp)::date
      join public.timetable_blocks b on b.user_id = me.user_id
        and b.day_of_week = extract(isodow from g.day)::int - 1
        and case when x.id is not null then b.day_id = x.id else b.week_id = p.week_id end
      join subs s on s.id = b.subject_id), '[]'::json),
    'off', coalesce((
      select json_agg(json_build_object('a', c.start_date, 'b', c.end_date) order by c.start_date)
      from public.calendar_events c
      where c.user_id = me.user_id and c.end_date >= me.today
        and (c.kind = 'holiday' or c.title ilike 'sessione%')), '[]'::json),
    'subjects', coalesce((
      select json_agg(json_build_object('id', s.id, 't', s.name, 'c', s.color, 'p', (
        select round(avg(coalesce(i.completion_pct, case i.status when 'not_started' then 0 when 'in_progress' then 50 else 100 end)))
        from public.program_items i
        where i.subject_id = s.id and not exists (select 1 from public.program_items k where k.parent_id = i.id)
      )) order by s.created_at) from subs s), '[]'::json),
    'exams', coalesce((
      select json_agg(json_build_object('t', coalesce(s.name, e.title), 'c', coalesce(s.color, '#a855f7'), 'l', a.label, 'd', a.exam_date, 'h', left(a.exam_time::text, 5), 'sid', e.subject_id)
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
    'tasks', coalesce((
      select json_agg(json_build_object('id', q.id, 't', left(q.title, 120), 'd', q.due_date, 'p', q.priority, 's', q.name, 'c', q.color))
      from (
        select t.id, t.title, t.due_date, t.priority, s.name, s.color
        from public.tasks t left join public.subjects s on s.id = t.subject_id
        where t.user_id = me.user_id and not t.is_done
        order by t.due_date nulls last, array_position(array['high','medium','low'], t.priority) limit 30) q), '[]'::json),
    -- i ripassi sono già nel piano di studio qui sotto; la chiave resta per i widget già installati
    'reviews', '[]'::json,
    'daily', coalesce((
      select json_agg(json_build_object('t', a.title, 'c', a.color, 'w', a.days_of_week, 'from', (a.created_at at time zone 'Europe/Rome')::date,
        'log', coalesce((select json_agg(l.log_date order by l.log_date desc) from public.daily_activity_logs l
          where l.activity_id = a.id and l.is_done and l.log_date > me.today - 120), '[]'::json)) order by a.position)
      from public.daily_activities a where a.user_id = me.user_id and a.is_active), '[]'::json),
    -- piano di studio di oggi e di domani (study_plan.sql): fissato dal sito o ancora in bozza
    'plan', coalesce((
      select json_agg(json_build_object('d', d.day, 's', (x.v->>'start')::int, 'e', (x.v->>'end')::int, 'k', x.v->>'type',
        -- «Lezione 20: argomento, argomento…». label (le lezioni) lo scrive il sito, le note restano solo dove non c'è;
        -- simulazioni e simili hanno il loro nome
        't', case when length(w.t) > 120 then rtrim(left(w.t, 119), ' ,:·') || '…' else w.t end,
        'n', s.name, 'c', s.color, 'ok', coalesce((x.v->>'done')::boolean, false)) order by d.day, (x.v->>'start')::int)
      from public.plan_days d
      cross join lateral jsonb_array_elements(d.items) x(v)
      left join public.plan_notes n on n.user_id = me.user_id and n.id::text = x.v->'note_ids'->>0
      left join public.subjects s on s.user_id = me.user_id and s.id::text = x.v->>'subject_id'
      -- argomenti di tutta la lezione (o nota) ancora da fare, uguali in ogni suo tratto: così i widget lo mostrano una volta
      left join lateral (
        select string_agg(q.title, ', ' order by q.o) as t
        from (
          select p.v->>'title' as title, min((y.v->>'start')::int * 1000 + p.o) as o
          from jsonb_array_elements(d.items) y(v)
          cross join lateral jsonb_array_elements(case when jsonb_typeof(y.v->'topics') = 'array' then y.v->'topics' else '[]'::jsonb end) with ordinality p(v, o)
          where coalesce(y.v->>'group', (y.v->>'type') || (y.v->>'note_ids')) = coalesce(x.v->>'group', (x.v->>'type') || (x.v->>'note_ids'))
            and coalesce(y.v->>'done', 'false') = coalesce(x.v->>'done', 'false')
          group by 1) q
        where q.title <> '') a on true
      cross join lateral (select case
          when x.v->>'type' = 'finale' then 'Ripasso finale'
          when x.v->>'type' = 'mescolate' then 'Carte mescolate'
          when x.v->>'type' = 'simulazione' then coalesce(n.title, 'Simulazione')
          when x.v->>'type' = 'correzione' then 'Correzione: ' || coalesce(n.title, 'Studio')
          when x.v->>'type' = 'ripasso' then coalesce(nullif(x.v->>'label', ''), case when x.v->>'fresh' = 'true' then 'Flashcard' else 'Ripasso' end)
          else case x.v->>'type' when 'esercizi' then 'Esercizi, ' when 'codice' then 'Codice, ' when 'quesiti' then 'Quesiti, '
              when 'domande' then 'Domande, ' when 'rifai' then 'Da rifare, ' else '' end
            || coalesce(nullif(x.v->>'label', ''), n.title, 'Studio') || coalesce(': ' || a.t, '')
        end as t) w
      where d.user_id = me.user_id and d.day between me.today and me.today + 1), '[]'::json),
    'goal', coalesce((select g.daily_goal_minutes from public.settings g where g.user_id = me.user_id), 180),
    'timer', me.timer)
  from me
$$;

-- Azioni dei widget: solo con write_token. Ogni azione si può ripetere senza fare danni.
create or replace function public.widget_action(p_token text, p_action text, p_id uuid default null, p_done boolean default null)
returns json language plpgsql security definer set search_path = '' as $$
declare
  me public.widget_feed;
  t jsonb;
  now_ms bigint := floor(extract(epoch from clock_timestamp()) * 1000);
  elapsed bigint;
  session_id uuid;
  subject uuid;
begin
  select * into me from public.widget_feed where write_token = p_token for update;
  if not found then return null; end if;
  t := me.timer;
  -- un timer dimenticato acceso da più di 12 ore non vale più
  if t ? 'base' and now_ms - (t->>'base')::bigint > 43200000 then t := null; end if;

  if p_action = 'task' then
    update public.tasks set is_done = coalesce(p_done, true) where id = p_id and user_id = me.user_id;
    return public.widget_payload(p_token);
  elsif p_action = 'start' and t is null then
    select jsonb_build_object('base', now_ms, 'started', now_ms, 'sid', s.id, 'name', s.name) into t
      from public.subjects s where s.id = p_id and s.user_id = me.user_id;
    if t is null then t := jsonb_build_object('base', now_ms, 'started', now_ms); end if;
  elsif p_action = 'pause' and t ? 'base' then
    t := (t - 'base') || jsonb_build_object('el', now_ms - (t->>'base')::bigint);
  elsif p_action = 'resume' and t ? 'el' then
    t := (t - 'el') || jsonb_build_object('base', now_ms - (t->>'el')::bigint);
  elsif p_action = 'stop' and t is not null then
    elapsed := case when t ? 'base' then now_ms - (t->>'base')::bigint else (t->>'el')::bigint end;
    if elapsed >= 60000 then
      select s.id into subject from public.subjects s where s.id = nullif(t->>'sid', '')::uuid and s.user_id = me.user_id;
      update public.study_sessions set subject_id = subject, status = 'completed',
          started_at = to_timestamp(coalesce((t->>'started')::bigint, now_ms - elapsed) / 1000.0), ended_at = now(), duration_minutes = round(elapsed / 60000.0)
        where id = nullif(t->>'pid', '')::uuid and user_id = me.user_id and status = 'planned' returning id into session_id;
      if session_id is null then
        insert into public.study_sessions (user_id, subject_id, mode, status, started_at, ended_at, duration_minutes)
        values (me.user_id, subject, 'free', 'completed', to_timestamp(coalesce((t->>'started')::bigint, now_ms - elapsed) / 1000.0), now(), round(elapsed / 60000.0))
        returning id into session_id;
      end if;
      insert into public.session_items (user_id, session_id, program_item_id)
        select me.user_id, session_id, i.id from public.program_items i
        where i.user_id = me.user_id and t ? 'items' and (t->'items') ? i.id::text
        on conflict do nothing;
    end if;
    t := null;
  end if;

  if t is distinct from me.timer then
    update public.widget_feed set timer = t, updated_at = now() where user_id = me.user_id;
  end if;
  return public.widget_payload(p_token);
end $$;

revoke all on function public.widget_payload(text), public.widget_action(text, text, uuid, boolean) from public, anon, authenticated;
grant execute on function public.widget_payload(text), public.widget_action(text, text, uuid, boolean) to service_role;
