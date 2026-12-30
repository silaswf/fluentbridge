-- @file supabase_schema.sql
-- Schema SQL completo e idempotente do Supabase (tabelas relacionais, snapshot, multi-tenancy school_id + RLS, buckets speaking-audios/fb-audio, triggers, Realtime e migrações até a Seção 21: isolamento real por aluno em fb_user_state + fb_school_shared_state, sem aprovação manual).
-- ============================================================================
-- FluentBridge Production Database & Storage Schema (Supabase / PostgreSQL)
-- Execute este script completo no SQL Editor do seu projeto Supabase.
-- ============================================================================

-- 1. Tabela de Snapshot Rápido (usada pelo botão "Enviar/Baixar da Nuvem" no app)
create table if not exists public.fb_school_state (
  school_slug text primary key,
  state jsonb not null,
  updated_at timestamptz not null default now()
);

alter table public.fb_school_state enable row level security;
revoke all on table public.fb_school_state from public, anon, authenticated;

-- Fail-closed: estar apenas autenticado (auto-cadastro) NUNCA libera o snapshot
-- da escola inteira. As policies de membro explícito são instaladas na Seção 20
-- (dependem de profiles.school_id/cloud_sync_member); se o script for executado
-- parcialmente até aqui, o snapshot fica fechado em vez de aberto.
drop policy if exists "Allow anon read write school state" on public.fb_school_state;
drop policy if exists "Authenticated read write school state" on public.fb_school_state;
drop policy if exists "fb_school_state_authenticated_scoped" on public.fb_school_state;
drop policy if exists "fb_school_state_member_select" on public.fb_school_state;
drop policy if exists "fb_school_state_member_insert" on public.fb_school_state;
drop policy if exists "fb_school_state_member_update" on public.fb_school_state;
drop policy if exists "fb_school_state_deny_by_default" on public.fb_school_state;
create policy "fb_school_state_deny_by_default"
  on public.fb_school_state
  for all
  to authenticated
  using (false)
  with check (false);

-- ============================================================================
-- 2. Tabelas Relacionais Completas (com Supabase Auth + RLS por Aluno/Professor)
-- ============================================================================

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null,
  email text not null,
  role text not null check (role in ('teacher', 'student')) default 'student',
  active_language text not null default 'en' check (active_language in ('en','es','fr','it','de','ru','ja','zh','ar','nl','af','sv','tr','he','nb','da','pt')),
  dialect_by_language jsonb not null default '{"en":"en-US","es":"es-ES","fr":"fr-FR","it":"it-IT","de":"de-DE","ru":"ru-RU","ja":"ja-JP","zh":"zh-CN"}'::jsonb,
  assigned_teacher_id uuid references public.profiles(id) on delete set null,
  enrollment_type text not null default 'independent' check (enrollment_type in ('class','vip','independent')),
  teacher_invite_code text unique,
  unlinked_notice_pending boolean not null default false,
  unlinked_by_teacher_name text,
  blocked boolean not null default false,
  blocked_reason text,
  avatar_color text not null default '#116DFF',
  created_at timestamptz not null default now()
);

create table if not exists public.classes (
  id uuid primary key default gen_random_uuid(),
  teacher_id uuid not null references public.profiles(id) on delete cascade,
  name text not null,
  invite_code text unique not null,
  language_code text not null default 'en',
  level text not null check (level in ('A1','A2','B1','B2','C1')),
  schedule text not null default '',
  description text not null default '',
  created_at timestamptz not null default now()
);

create table if not exists public.class_members (
  class_id uuid not null references public.classes(id) on delete cascade,
  student_id uuid not null references public.profiles(id) on delete cascade,
  joined_at timestamptz not null default now(),
  primary key (class_id, student_id)
);

create table if not exists public.student_progress (
  user_id uuid not null references public.profiles(id) on delete cascade,
  language_code text not null default 'en',
  xp integer not null default 0,
  streak_days integer not null default 1,
  daily_goal_minutes integer not null default 15,
  today_minutes integer not null default 0,
  recommended_level text,
  completed_topic_ids text[] not null default '{}',
  skill_scores jsonb not null default '{"listening":45,"reading":45,"speaking":40,"writing":45}'::jsonb,
  vocab_state jsonb not null default '[]'::jsonb,
  daily_quests jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now(),
  primary key (user_id, language_code)
);

create table if not exists public.custom_topics (
  id text primary key,
  teacher_id uuid not null references public.profiles(id) on delete cascade,
  language_code text not null default 'en',
  level text not null check (level in ('A1','A2','B1','B2','C1')),
  topic_payload jsonb not null,
  created_at timestamptz not null default now()
);

create table if not exists public.submissions (
  id text primary key,
  student_id uuid not null references public.profiles(id) on delete cascade,
  class_id uuid references public.classes(id) on delete set null,
  language_code text not null default 'en',
  type text not null check (type in ('writing','speaking')),
  topic_id text not null,
  topic_title text not null,
  prompt_pt text not null,
  response_text text not null default '',
  audio_path text,
  audio_duration_sec integer,
  target_sentence text,
  auto_pronunciation_score integer,
  status text not null check (status in ('pending','reviewed')) default 'pending',
  teacher_feedback text,
  corrected_text text,
  teacher_badge text,
  pronunciation_rubric jsonb,
  created_at timestamptz not null default now(),
  reviewed_at timestamptz
);

create table if not exists public.certificates (
  id text primary key,
  student_id uuid not null references public.profiles(id) on delete cascade,
  language_code text not null default 'en',
  level text not null check (level in ('A1','A2','B1','B2','C1')),
  verification_code text unique not null,
  issued_by text not null,
  avg_score integer not null,
  total_hours integer not null,
  skill_scores jsonb not null,
  issued_at timestamptz not null default now()
);

-- ============================================================================
-- 3. Row Level Security (RLS) — Segurança em Produção
-- ============================================================================

alter table public.profiles enable row level security;
alter table public.classes enable row level security;
alter table public.class_members enable row level security;
alter table public.student_progress enable row level security;
alter table public.custom_topics enable row level security;
alter table public.submissions enable row level security;
alter table public.certificates enable row level security;

-- Helper: verifica se o usuário autenticado é professor
create or replace function public.is_teacher()
returns boolean
language sql
security definer
stable
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'teacher'
  );
$$;

-- PROFILES: usuário lê/edita o próprio perfil; professores veem alunos das suas turmas
drop policy if exists "profiles_self_select" on public.profiles;
create policy "profiles_self_select" on public.profiles
  for select using (id = auth.uid() or public.is_teacher());

drop policy if exists "profiles_self_insert" on public.profiles;
create policy "profiles_self_insert" on public.profiles
  for insert with check (id = auth.uid());

drop policy if exists "profiles_self_update" on public.profiles;
create policy "profiles_self_update" on public.profiles
  for update using (id = auth.uid());

-- CLASSES: qualquer autenticado lê (para validar código da turma); só professor gerencia
drop policy if exists "classes_read_all_auth" on public.classes;
create policy "classes_read_all_auth" on public.classes
  for select using (auth.uid() is not null);

drop policy if exists "classes_teacher_manage" on public.classes;
create policy "classes_teacher_manage" on public.classes
  for all using (teacher_id = auth.uid() and public.is_teacher())
  with check (teacher_id = auth.uid() and public.is_teacher());

-- CLASS_MEMBERS: aluno entra na turma; professor gerencia suas turmas
drop policy if exists "class_members_read" on public.class_members;
create policy "class_members_read" on public.class_members
  for select using (student_id = auth.uid() or public.is_teacher());

drop policy if exists "class_members_insert_self" on public.class_members;
create policy "class_members_insert_self" on public.class_members
  for insert with check (student_id = auth.uid() or public.is_teacher());

-- STUDENT_PROGRESS: aluno lê e grava o próprio progresso; professor lê
drop policy if exists "progress_self_rw" on public.student_progress;
create policy "progress_self_rw" on public.student_progress
  for all using (user_id = auth.uid())
  with check (user_id = auth.uid());

drop policy if exists "progress_teacher_read" on public.student_progress;
create policy "progress_teacher_read" on public.student_progress
  for select using (public.is_teacher());

-- CUSTOM_TOPICS: todos autenticados leem; professores criam/editam os seus
drop policy if exists "topics_read_all" on public.custom_topics;
create policy "topics_read_all" on public.custom_topics
  for select using (auth.uid() is not null);

drop policy if exists "topics_teacher_write" on public.custom_topics;
create policy "topics_teacher_write" on public.custom_topics
  for all using (teacher_id = auth.uid() and public.is_teacher())
  with check (teacher_id = auth.uid() and public.is_teacher());

-- SUBMISSIONS: aluno envia e lê as suas; professor vê e corrige todas das suas turmas
drop policy if exists "submissions_student_rw" on public.submissions;
create policy "submissions_student_rw" on public.submissions
  for select using (student_id = auth.uid() or public.is_teacher());

drop policy if exists "submissions_student_insert" on public.submissions;
create policy "submissions_student_insert" on public.submissions
  for insert with check (student_id = auth.uid());

drop policy if exists "submissions_teacher_grade" on public.submissions;
create policy "submissions_teacher_grade" on public.submissions
  for update using (public.is_teacher());

-- CERTIFICATES: aluno vê seus certificados; professor emite
drop policy if exists "certificates_read" on public.certificates;
create policy "certificates_read" on public.certificates
  for select using (student_id = auth.uid() or public.is_teacher());

drop policy if exists "certificates_insert" on public.certificates;
create policy "certificates_insert" on public.certificates
  for insert with check (student_id = auth.uid() or public.is_teacher());

-- ============================================================================
-- 4. Storage Bucket para Áudios de Speaking (MP4 / WebM)
-- ============================================================================

insert into storage.buckets (id, name, public)
values ('speaking-audios', 'speaking-audios', false)
on conflict (id) do nothing;

drop policy if exists "speaking_audio_upload_own" on storage.objects;
create policy "speaking_audio_upload_own" on storage.objects
  for insert to authenticated
  with check (
    bucket_id = 'speaking-audios'
    and (storage.foldername(name))[1] = auth.uid()::text
  );

drop policy if exists "speaking_audio_read_own_or_teacher" on storage.objects;
create policy "speaking_audio_read_own_or_teacher" on storage.objects
  for select to authenticated
  using (
    bucket_id = 'speaking-audios'
    and (
      (storage.foldername(name))[1] = auth.uid()::text
      or public.is_teacher()
    )
  );

-- ============================================================================
-- 5. Trigger automático: cria registro em public.profiles ao cadastrar usuário
--    e garante papel de professor/admin para silaswf@gmail.com
-- ============================================================================

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
declare
  assigned_role text;
begin
  assigned_role := case
    when lower(coalesce(new.email, '')) = 'silaswf@gmail.com' then 'teacher'
    when coalesce(new.raw_user_meta_data->>'role', '') = 'teacher' then 'teacher'
    else 'student'
  end;

  insert into public.profiles (id, full_name, email, role)
  values (
    new.id,
    coalesce(
      nullif(new.raw_user_meta_data->>'full_name', ''),
      nullif(new.raw_user_meta_data->>'name', ''),
      split_part(coalesce(new.email, 'aluno'), '@', 1)
    ),
    coalesce(new.email, ''),
    assigned_role
  )
  on conflict (id) do update
    set full_name = excluded.full_name,
        email = excluded.email,
        role = case
          when lower(excluded.email) = 'silaswf@gmail.com' then 'teacher'
          else public.profiles.role
        end;

  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- ============================================================================
-- 6. Permissões mínimas explícitas (evita erro 42501 sem abrir o banco)
-- ============================================================================
-- RLS não substitui GRANT: um grant amplo expõe tabela nova sem RLS e inclui
-- TRUNCATE/REFERENCES/TRIGGER, que ignoram RLS. Por isso:
--   * anon não recebe grant de tabela aqui (única exceção explícita e pontual:
--     SELECT em certificate_verifications, Seção 15.4);
--   * authenticated recebe só DML nas tabelas existentes até aqui — as linhas
--     continuam filtradas pelas policies RLS de cada tabela;
--   * default privileges são revogados: tabela criada depois NÃO nasce exposta;
--     quem criar tabela nova concede o mínimo explicitamente (a Seção 20
--     reaplica este fechamento sobre todas as tabelas do script completo).

grant usage on schema public to anon, authenticated;
revoke all on all tables in schema public from anon;
revoke all on all sequences in schema public from anon;
revoke truncate, references, trigger on all tables in schema public from authenticated;
grant select, insert, update, delete on all tables in schema public to authenticated;
grant usage, select on all sequences in schema public to authenticated;
alter default privileges in schema public revoke all on tables from anon, authenticated;
alter default privileges in schema public revoke all on sequences from anon, authenticated;
-- O snapshot é mais restrito que o DML geral acima (Seção 20 concede só
-- select/insert/update e apenas a membros via RLS); reafirma o fechamento aqui
-- para uma execução parcial não reabri-lo:
revoke all on table public.fb_school_state from public, anon, authenticated;

-- ============================================================================
-- 7. Migração Idempotente Fase 10 (5 Idiomas EN/ES/FR/IT/DE + Alunos VIP)
-- ============================================================================

alter table public.profiles add column if not exists assigned_teacher_id uuid references public.profiles(id) on delete set null;
alter table public.profiles add column if not exists enrollment_type text not null default 'independent';
alter table public.profiles add column if not exists teacher_invite_code text;
alter table public.profiles add column if not exists unlinked_notice_pending boolean not null default false;
alter table public.profiles add column if not exists unlinked_by_teacher_name text;
alter table public.profiles add column if not exists blocked boolean not null default false;
alter table public.profiles add column if not exists blocked_reason text;
alter table public.submissions add column if not exists teacher_id uuid references public.profiles(id) on delete set null;

create table if not exists public.assignments (
  id text primary key,
  teacher_id uuid references public.profiles(id) on delete set null,
  class_id uuid references public.classes(id) on delete cascade,
  student_id uuid references public.profiles(id) on delete cascade,
  language_code text not null default 'en' check (language_code in ('en','es','fr','it','de')),
  topic_id text,
  title text not null,
  description text not null default '',
  due_date text not null,
  created_at timestamptz not null default now()
);
alter table public.assignments enable row level security;
drop policy if exists "assignments_select_all" on public.assignments;
create policy "assignments_select_all" on public.assignments for select to authenticated using (true);
drop policy if exists "assignments_teacher_manage" on public.assignments;
create policy "assignments_teacher_manage" on public.assignments for all to authenticated using (public.is_teacher()) with check (public.is_teacher());

-- ============================================================================
-- 8. Migração v3.0.0: 8 Idiomas (RU/JA/ZH) & Autolimpeza de Áudios (60 dias)
-- ============================================================================

alter table public.profiles drop constraint if exists profiles_active_language_check;
alter table public.profiles
  add constraint profiles_active_language_check
  check (active_language in ('en','es','fr','it','de','ru','ja','zh','ar','nl','af','sv','tr','he','nb','da','pt'));

alter table public.assignments drop constraint if exists assignments_language_code_check;
alter table public.assignments
  add constraint assignments_language_code_check
  check (language_code in ('en','es','fr','it','de','ru','ja','zh','ar','nl','af','sv','tr','he','nb','da','pt'));

alter table public.submissions add column if not exists audio_archived boolean not null default false;
alter table public.submissions add column if not exists audio_expired_at timestamptz;

create or replace function public.cleanup_expired_speaking_audios(retention_days integer default 60)
returns integer
language plpgsql
security definer set search_path = public, storage
as $$
declare
  removed_count integer := 0;
begin
  -- Remove arquivos de áudio do bucket fb-audio mais antigos que retention_days
  delete from storage.objects
  where bucket_id = 'fb-audio'
    and created_at < (now() - make_interval(days => retention_days));

  get diagnostics removed_count = row_count;

  -- Marca envios Speaking expirados preservando 100% os feedbacks, notas e transcrições escritas
  update public.submissions
  set audio_path = null,
      audio_archived = true,
      audio_expired_at = now()
  where type = 'speaking'
    and coalesce(audio_archived, false) = false
    and audio_path is not null
    and created_at < (now() - make_interval(days => retention_days));

  return removed_count;
end;
$$;

-- Opcional (se pg_cron estiver habilitado no Supabase):
-- select cron.schedule('fb-cleanup-60d-audios', '0 3 * * *', $$select public.cleanup_expired_speaking_audios(60);$$);

-- ============================================================================
-- 9. Migração Definitiva de Segurança v4.0 (RLS Relacional Estrito)
-- ============================================================================

alter table public.student_progress add column if not exists recommended_level_by_language jsonb not null default '{}'::jsonb;
alter table public.student_progress add column if not exists topic_step_progress jsonb not null default '{}'::jsonb;
alter table public.student_progress add column if not exists learned_vocab_ids text[] not null default '{}';
alter table public.student_progress add column if not exists mistake_bank jsonb not null default '[]'::jsonb;

create or replace function public.is_master_admin()
returns boolean
language sql
security definer
stable
as $$
  select lower(coalesce(auth.jwt()->>'email', '')) = 'silaswf@gmail.com';
$$;

-- Helper: verifica se o professor autenticado é responsável pelo aluno (VIP ou Turma)
create or replace function public.teaches_student(target_student_id uuid)
returns boolean
language sql
security definer
stable
as $$
  select public.is_master_admin()
  or exists (
    select 1 from public.profiles p
    where p.id = target_student_id and p.assigned_teacher_id = auth.uid()
  )
  or exists (
    select 1 from public.class_members cm
    join public.classes c on c.id = cm.class_id
    where cm.student_id = target_student_id and c.teacher_id = auth.uid()
  );
$$;

drop policy if exists "profiles_self_select" on public.profiles;
create policy "profiles_self_select" on public.profiles
  for select to authenticated
  using (id = auth.uid() or public.teaches_student(id) or role = 'teacher');

drop policy if exists "progress_teacher_read" on public.student_progress;
create policy "progress_teacher_read" on public.student_progress
  for select to authenticated
  using (user_id = auth.uid() or public.teaches_student(user_id));

drop policy if exists "submissions_student_rw" on public.submissions;
create policy "submissions_student_rw" on public.submissions
  for select to authenticated
  using (student_id = auth.uid() or public.teaches_student(student_id));

drop policy if exists "submissions_teacher_grade" on public.submissions;
create policy "submissions_teacher_grade" on public.submissions
  for update to authenticated
  using (public.teaches_student(student_id))
  with check (public.teaches_student(student_id));

-- Snapshot fb_school_state: fechado por padrão (Seção 1) e liberado somente a
-- membros explícitos da escola na Seção 20. Autenticação sozinha não basta,
-- porque o auto-cadastro cria conta + profile na escola principal por default.

-- ============================================================================
-- 10. Migração v5.0.0: 12 Idiomas (AR/NL/AF/SV), Simulados Oficiais & Comunidade
-- ============================================================================

alter table public.profiles drop constraint if exists profiles_active_language_check;
alter table public.profiles
  add constraint profiles_active_language_check
  check (active_language in ('en','es','fr','it','de','ru','ja','zh','ar','nl','af','sv','tr','he','nb','da','pt'));

alter table public.assignments drop constraint if exists assignments_language_code_check;
alter table public.assignments
  add constraint assignments_language_code_check
  check (language_code in ('en','es','fr','it','de','ru','ja','zh','ar','nl','af','sv','tr','he','nb','da','pt'));

alter table public.student_progress add column if not exists pronunciation_history jsonb not null default '[]'::jsonb;
alter table public.student_progress add column if not exists exam_attempts jsonb not null default '[]'::jsonb;

create table if not exists public.exam_attempts (
  id text primary key,
  student_id uuid not null references public.profiles(id) on delete cascade,
  exam_id text not null,
  exam_type_id text not null,
  language_code text not null check (language_code in ('en','es','fr','it','de','ru','ja','zh','ar','nl','af','sv')),
  official_score_label text not null,
  raw_percent integer not null,
  passed boolean not null default false,
  section_scores jsonb not null default '{}'::jsonb,
  completed_at timestamptz not null default now()
);
alter table public.exam_attempts enable row level security;
drop policy if exists "exam_attempts_read" on public.exam_attempts;
create policy "exam_attempts_read" on public.exam_attempts
  for select to authenticated using (student_id = auth.uid() or public.teaches_student(student_id));
drop policy if exists "exam_attempts_insert" on public.exam_attempts;
create policy "exam_attempts_insert" on public.exam_attempts
  for insert to authenticated with check (student_id = auth.uid());

create table if not exists public.community_posts (
  id text primary key,
  language_code text not null check (language_code in ('en','es','fr','it','de','ru','ja','zh','ar','nl','af','sv')),
  author_id uuid references public.profiles(id) on delete set null,
  author_name text not null,
  level text not null check (level in ('A1','A2','B1','B2','C1')),
  category text not null check (category in ('question','correction','culture','milestone')),
  title text not null,
  body text not null,
  target_snippet text,
  likes text[] not null default '{}',
  pinned boolean not null default false,
  created_at timestamptz not null default now()
);
alter table public.community_posts enable row level security;
drop policy if exists "community_posts_select" on public.community_posts;
create policy "community_posts_select" on public.community_posts
  for select to authenticated using (true);
drop policy if exists "community_posts_insert" on public.community_posts;
create policy "community_posts_insert" on public.community_posts
  for insert to authenticated with check (auth.uid() is not null);
drop policy if exists "community_posts_delete" on public.community_posts;
create policy "community_posts_delete" on public.community_posts
  for delete to authenticated using (author_id = auth.uid() or public.is_teacher());

create table if not exists public.community_replies (
  id text primary key,
  post_id text not null references public.community_posts(id) on delete cascade,
  author_id uuid references public.profiles(id) on delete set null,
  author_name text not null,
  content text not null,
  correction_suggestion text,
  likes text[] not null default '{}',
  created_at timestamptz not null default now()
);
alter table public.community_replies enable row level security;
drop policy if exists "community_replies_select" on public.community_replies;
create policy "community_replies_select" on public.community_replies
  for select to authenticated using (true);
drop policy if exists "community_replies_insert" on public.community_replies;
create policy "community_replies_insert" on public.community_replies
  for insert to authenticated with check (auth.uid() is not null);

-- ============================================================================
-- 10. Migração v7.0.0: Aulas ao Vivo, Vocab SRS Relacional, Telemetria & Realtime
-- ============================================================================

alter table public.profiles add column if not exists learning_goal text;
alter table public.profiles add column if not exists goal_target_date text;

create table if not exists public.live_sessions (
  id text primary key,
  language_code text not null check (language_code in ('en','es','fr','it','de','ru','ja','zh','ar','nl','af','sv')),
  teacher_id uuid references public.profiles(id) on delete set null,
  teacher_name text not null,
  student_id uuid references public.profiles(id) on delete cascade,
  class_id uuid references public.classes(id) on delete cascade,
  title text not null,
  scheduled_at text not null,
  duration_min integer not null default 50,
  room_slug text not null,
  status text not null default 'scheduled' check (status in ('scheduled','live','completed','cancelled')),
  notes text not null default '',
  generated_assignment_id text,
  created_at timestamptz not null default now()
);
alter table public.live_sessions enable row level security;
drop policy if exists "live_sessions_read" on public.live_sessions;
create policy "live_sessions_read" on public.live_sessions
  for select to authenticated using (
    teacher_id = auth.uid() or student_id = auth.uid() or public.is_teacher()
  );
drop policy if exists "live_sessions_manage" on public.live_sessions;
create policy "live_sessions_manage" on public.live_sessions
  for all to authenticated using (
    teacher_id = auth.uid() or public.is_teacher()
  ) with check (
    teacher_id = auth.uid() or public.is_teacher()
  );

create table if not exists public.vocab_progress (
  user_id uuid not null references public.profiles(id) on delete cascade,
  card_id text not null,
  language_code text not null check (language_code in ('en','es','fr','it','de','ru','ja','zh','ar','nl','af','sv')),
  strength text not null default 'weak',
  review_count integer not null default 0,
  next_review_at text,
  interval_days integer,
  ease_factor numeric,
  repetitions integer,
  lapses integer,
  updated_at timestamptz not null default now(),
  primary key (user_id, card_id)
);
alter table public.vocab_progress enable row level security;
drop policy if exists "vocab_progress_own" on public.vocab_progress;
create policy "vocab_progress_own" on public.vocab_progress
  for all to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());

create table if not exists public.error_telemetry (
  id text primary key,
  user_id uuid references public.profiles(id) on delete set null,
  message text not null,
  stack text,
  route text,
  version text,
  platform text,
  created_at timestamptz not null default now()
);
alter table public.error_telemetry enable row level security;
drop policy if exists "error_telemetry_insert" on public.error_telemetry;
create policy "error_telemetry_insert" on public.error_telemetry
  for insert to authenticated with check (true);
drop policy if exists "error_telemetry_teacher_read" on public.error_telemetry;
create policy "error_telemetry_teacher_read" on public.error_telemetry
  for select to authenticated using (public.is_teacher());

do $$
begin
  if exists (select 1 from pg_publication where pubname = 'supabase_realtime') then
    begin
      alter publication supabase_realtime add table public.community_posts;
    exception when duplicate_object then null;
    end;
    begin
      alter publication supabase_realtime add table public.community_replies;
    exception when duplicate_object then null;
    end;
    begin
      alter publication supabase_realtime add table public.live_sessions;
    exception when duplicate_object then null;
    end;
  end if;
end $$;

-- ============================================================================
-- SEÇÃO 10 (v8.2.0): QUOTAS POR USUÁRIO, LGPD SELF-SERVICE & HARDENING RLS
-- ============================================================================
create table if not exists public.user_quotas (
  user_id uuid primary key references auth.users(id) on delete cascade,
  tts_requests_month integer not null default 0,
  stt_requests_month integer not null default 0,
  tutor_requests_month integer not null default 0,
  updated_at timestamptz not null default now()
);

alter table public.user_quotas enable row level security;
drop policy if exists "user_quotas_owner_read" on public.user_quotas;
create policy "user_quotas_owner_read" on public.user_quotas
  for select to authenticated using (auth.uid() = user_id);

-- RPC de auto-exclusão LGPD (Art. 18 Lei 13.709/2018) respeitando auth.uid()
create or replace function public.delete_my_account_data()
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  uid uuid := auth.uid();
begin
  if uid is null then
    raise exception 'Authentication required';
  end if;
  delete from public.submissions where student_id = uid;
  delete from public.student_progress where user_id = uid;
  delete from public.certificates where student_id = uid;
  delete from public.subscriptions where user_id = uid;
  delete from public.user_quotas where user_id = uid;
  delete from public.profiles where id = uid;
end;
$$;

-- ============================================================================
-- SEÇÃO 16 (v18.0.0): AGENDA RECORRENTE DE ALUNOS/TURMAS, SALA FIXA &
--   REAGENDAMENTO / EXCLUSÃO DE AULAS AO VIVO
-- ============================================================================

alter table public.profiles
  add column if not exists recurring_schedule jsonb not null default '[]'::jsonb;

alter table public.profiles
  add column if not exists fixed_classroom jsonb not null default '{}'::jsonb;

alter table public.classes
  add column if not exists recurring_schedule jsonb not null default '[]'::jsonb;

alter table public.classes
  add column if not exists fixed_classroom jsonb not null default '{}'::jsonb;

alter table public.live_sessions
  add column if not exists rescheduled_at timestamptz;

alter table public.live_sessions
  add column if not exists reschedule_reason text;

alter table public.live_sessions
  add column if not exists previous_scheduled_at text;
revoke all on function public.delete_my_account_data() from public;
grant execute on function public.delete_my_account_data() to authenticated;

-- ============================================================================
-- SEÇÃO 11 (v9.2.0): PARIDADE 17 IDIOMAS (TR, HE, NB, DA, PT PLE) & STORAGE
-- ============================================================================
-- Atualiza todas as constraints CHECK de idioma para os 17 cursos ativos:
-- en, es, fr, it, de, ru, ja, zh, ar, nl, af, sv, tr, he, nb, da, pt

alter table public.profiles drop constraint if exists profiles_active_language_check;
alter table public.profiles
  add constraint profiles_active_language_check
  check (active_language in ('en','es','fr','it','de','ru','ja','zh','ar','nl','af','sv','tr','he','nb','da','pt'));

alter table public.assignments drop constraint if exists assignments_language_code_check;
alter table public.assignments
  add constraint assignments_language_code_check
  check (language_code in ('en','es','fr','it','de','ru','ja','zh','ar','nl','af','sv','tr','he','nb','da','pt'));

alter table public.exam_attempts drop constraint if exists exam_attempts_language_code_check;
alter table public.exam_attempts
  add constraint exam_attempts_language_code_check
  check (language_code in ('en','es','fr','it','de','ru','ja','zh','ar','nl','af','sv','tr','he','nb','da','pt'));

alter table public.community_posts drop constraint if exists community_posts_language_code_check;
alter table public.community_posts
  add constraint community_posts_language_code_check
  check (language_code in ('en','es','fr','it','de','ru','ja','zh','ar','nl','af','sv','tr','he','nb','da','pt'));

alter table public.live_sessions drop constraint if exists live_sessions_language_code_check;
alter table public.live_sessions
  add constraint live_sessions_language_code_check
  check (language_code in ('en','es','fr','it','de','ru','ja','zh','ar','nl','af','sv','tr','he','nb','da','pt'));

alter table public.vocab_progress drop constraint if exists vocab_progress_language_code_check;
alter table public.vocab_progress
  add constraint vocab_progress_language_code_check
  check (language_code in ('en','es','fr','it','de','ru','ja','zh','ar','nl','af','sv','tr','he','nb','da','pt'));

-- Garante bucket fb-audio (usado pelo Speaking cross-device com retenção de 60 dias)
insert into storage.buckets (id, name, public)
values ('fb-audio', 'fb-audio', false)
on conflict (id) do nothing;

drop policy if exists "fb_audio_upload_own" on storage.objects;
create policy "fb_audio_upload_own" on storage.objects
  for insert to authenticated
  with check (
    bucket_id = 'fb-audio'
    and (storage.foldername(name))[1] = auth.uid()::text
  );

drop policy if exists "fb_audio_read_own_or_teacher" on storage.objects;
create policy "fb_audio_read_own_or_teacher" on storage.objects
  for select to authenticated
  using (
    bucket_id = 'fb-audio'
    and (
      (storage.foldername(name))[1] = auth.uid()::text
      or public.is_teacher()
    )
  );

-- ============================================================================
-- SEÇÃO 12 (v9.4.0): ESTRUTURA DE PLANOS & ASSINATURAS (MODO GRATUITO POR PADRÃO)
-- ============================================================================
-- Preparação de banco para cobrança futura (Stripe / Mercado Pago) sem ativar
-- restrições enquanto BILLING_ENABLED estiver desativado.

create table if not exists public.subscriptions (
  user_id uuid primary key references auth.users(id) on delete cascade,
  plan_id text not null default 'free' check (plan_id in ('free','school_grant','student_pro','student_vip','school_b2b')),
  status text not null default 'lifetime_free' check (status in ('lifetime_free','active','trialing','past_due','canceled')),
  provider text not null default 'none' check (provider in ('none','manual','stripe','mercadopago')),
  external_customer_id text,
  external_subscription_id text,
  current_period_end timestamptz,
  granted_by_admin boolean not null default false,
  updated_at timestamptz not null default now()
);

alter table public.subscriptions enable row level security;

drop policy if exists "subscriptions_self_or_admin_read" on public.subscriptions;
create policy "subscriptions_self_or_admin_read" on public.subscriptions
  for select to authenticated
  using (user_id = auth.uid() or public.is_master_admin());

drop policy if exists "subscriptions_admin_manage" on public.subscriptions;
create policy "subscriptions_admin_manage" on public.subscriptions
  for all to authenticated
  using (public.is_master_admin())
  with check (public.is_master_admin());

create table if not exists public.billing_events (
  id text primary key,
  provider text not null check (provider in ('stripe','mercadopago','manual')),
  event_type text not null,
  user_id uuid references auth.users(id) on delete set null,
  payload jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

alter table public.billing_events enable row level security;

drop policy if exists "billing_events_admin_read" on public.billing_events;
create policy "billing_events_admin_read" on public.billing_events
  for select to authenticated
  using (public.is_master_admin());

-- ============================================================================
-- SEÇÃO 13 (v10.0.0): MULTI-TENANCY ESCOLAR & ISOLAMENTO ESTRITO RLS (school_id)
-- ============================================================================
-- Garante que cada escola (tenant) possua dados 100% isolados em nível de banco
-- de dados (PostgreSQL RLS), permitindo múltiplos professores por escola e
-- coordenação global exclusiva do Master Admin.

create table if not exists public.schools (
  id text primary key,
  slug text unique not null,
  name text not null,
  invite_code text unique not null,
  owner_email text,
  primary_color text not null default '#116DFF',
  status text not null default 'active' check (status in ('active','suspended')),
  created_at timestamptz not null default now()
);

insert into public.schools (id, slug, name, invite_code, owner_email, primary_color, status)
values ('school-fluentbridge-main', 'fluentbridge', 'FluentBridge Academy', 'ESCOLA-FB', 'silaswf@gmail.com', '#116DFF', 'active')
on conflict (id) do nothing;

alter table public.schools enable row level security;

-- Adiciona school_id em todas as tabelas multi-tenant (100% idempotente)
alter table public.profiles
  add column if not exists school_id text not null default 'school-fluentbridge-main' references public.schools(id);
alter table public.profiles
  add column if not exists is_school_admin boolean not null default false;

alter table public.classes
  add column if not exists school_id text not null default 'school-fluentbridge-main' references public.schools(id);

alter table public.custom_topics
  add column if not exists school_id text not null default 'school-fluentbridge-main' references public.schools(id);

alter table public.submissions
  add column if not exists school_id text not null default 'school-fluentbridge-main' references public.schools(id);

alter table public.assignments
  add column if not exists school_id text not null default 'school-fluentbridge-main' references public.schools(id);

alter table public.certificates
  add column if not exists school_id text not null default 'school-fluentbridge-main' references public.schools(id);

alter table public.community_posts
  add column if not exists school_id text not null default 'school-fluentbridge-main' references public.schools(id);

alter table public.live_sessions
  add column if not exists school_id text not null default 'school-fluentbridge-main' references public.schools(id);

create index if not exists idx_profiles_school_id on public.profiles(school_id);
create index if not exists idx_classes_school_id on public.classes(school_id);
create index if not exists idx_submissions_school_id on public.submissions(school_id);
create index if not exists idx_assignments_school_id on public.assignments(school_id);
create index if not exists idx_community_posts_school_id on public.community_posts(school_id);
create index if not exists idx_live_sessions_school_id on public.live_sessions(school_id);

-- Helper SQL: escola atual do usuário autenticado
create or replace function public.current_user_school_id()
returns text
language sql
security definer
stable
as $$
  select coalesce(
    (select school_id from public.profiles where id = auth.uid()),
    'school-fluentbridge-main'
  );
$$;

-- Atualiza teaches_student para exigir mesma escola (zero vínculo cross-school)
create or replace function public.teaches_student(target_student_id uuid)
returns boolean
language sql
security definer
stable
as $$
  select exists (
    select 1
    from public.profiles p
    where p.id = target_student_id
      and (
        public.is_master_admin()
        or (
          p.school_id = public.current_user_school_id()
          and (
            p.assigned_teacher_id = auth.uid()
            or exists (
              select 1
              from public.class_members cm
              join public.classes c on c.id = cm.class_id
              where cm.student_id = target_student_id
                and c.teacher_id = auth.uid()
                and c.school_id = public.current_user_school_id()
            )
          )
        )
      )
  );
$$;

-- RLS de schools
drop policy if exists "schools_read_member_or_admin" on public.schools;
create policy "schools_read_member_or_admin" on public.schools
  for select to authenticated
  using (public.is_master_admin() or id = public.current_user_school_id());

drop policy if exists "schools_master_admin_manage" on public.schools;
create policy "schools_master_admin_manage" on public.schools
  for all to authenticated
  using (public.is_master_admin())
  with check (public.is_master_admin());

-- RLS estrito por escola nas tabelas multi-tenant
drop policy if exists "profiles_self_select" on public.profiles;
create policy "profiles_self_select" on public.profiles
  for select to authenticated
  using (
    id = auth.uid()
    or public.is_master_admin()
    or (public.is_teacher() and school_id = public.current_user_school_id())
  );

drop policy if exists "classes_read_all_auth" on public.classes;
create policy "classes_read_all_auth" on public.classes
  for select to authenticated
  using (public.is_master_admin() or school_id = public.current_user_school_id());

drop policy if exists "topics_read_all" on public.custom_topics;
create policy "topics_read_all" on public.custom_topics
  for select to authenticated
  using (public.is_master_admin() or school_id = public.current_user_school_id());

drop policy if exists "community_posts_school_read" on public.community_posts;
create policy "community_posts_school_read" on public.community_posts
  for select to authenticated
  using (public.is_master_admin() or school_id = public.current_user_school_id());

drop policy if exists "community_posts_school_write" on public.community_posts;
create policy "community_posts_school_write" on public.community_posts
  for insert to authenticated
  with check (
    author_id = auth.uid()
    and (public.is_master_admin() or school_id = public.current_user_school_id())
  );

drop policy if exists "live_sessions_school_read" on public.live_sessions;
create policy "live_sessions_school_read" on public.live_sessions
  for select to authenticated
  using (public.is_master_admin() or school_id = public.current_user_school_id());

-- ============================================================================
-- SEÇÃO 14 (v11.0.0): WHITE-LABEL ESCOLAR, DIÁRIO DE CLASSE & AUDITORIA ADMIN
-- ============================================================================

alter table public.schools
  add column if not exists logo_url text;

alter table public.live_sessions
  add column if not exists attendance jsonb not null default '{}'::jsonb;

alter table public.live_sessions
  add column if not exists participation_score jsonb not null default '{}'::jsonb;

create table if not exists public.admin_audit_logs (
  id text primary key,
  actor_email text not null,
  action text not null,
  target_label text not null,
  school_id text references public.schools(id) on delete set null,
  created_at timestamptz not null default now()
);

alter table public.admin_audit_logs enable row level security;

drop policy if exists "admin_audit_logs_read" on public.admin_audit_logs;
create policy "admin_audit_logs_read" on public.admin_audit_logs
  for select to authenticated
  using (
    public.is_master_admin()
    or (
      exists (select 1 from public.profiles where id = auth.uid() and is_school_admin = true)
      and school_id = public.current_user_school_id()
    )
  );

drop policy if exists "admin_audit_logs_insert" on public.admin_audit_logs;
create policy "admin_audit_logs_insert" on public.admin_audit_logs
  for insert to authenticated
  with check (
    public.is_master_admin()
    or (
      exists (select 1 from public.profiles where id = auth.uid() and is_school_admin = true)
      and school_id = public.current_user_school_id()
    )
  );

-- ============================================================================
-- SEÇÃO 15 (v12.0.0 -> v17.0.0): RBAC ESCOLAR, AUTH/VINCULAÇÃO, CRDT,
--   AVISOS, PROVAS CUSTOMIZADAS, SSO, LTI 1.3, CERTIFICADOS SHA-256 & BILLING B2B
-- ============================================================================

-- 15.1 Novas colunas idempotentes em tabelas existentes
alter table public.schools
  add column if not exists gemini_api_key text;

alter table public.schools
  add column if not exists coordinator_signature_name text;

alter table public.schools
  add column if not exists coordinator_title text;

alter table public.schools
  add column if not exists sso_config jsonb not null default '{}'::jsonb;

alter table public.schools
  add column if not exists lti_config jsonb not null default '{}'::jsonb;

alter table public.schools
  add column if not exists billing_automation jsonb not null default '{}'::jsonb;

alter table public.schools
  add column if not exists national_league_opt_in boolean not null default false;

alter table public.profiles
  add column if not exists teacher_display_name text;

alter table public.profiles
  add column if not exists auth_providers text[] not null default array['password']::text[];

alter table public.profiles
  add column if not exists has_password_auth boolean not null default true;

alter table public.profiles
  add column if not exists onboarding_60s_completed boolean not null default false;

alter table public.profiles
  add column if not exists high_contrast_mode boolean not null default false;

alter table public.profiles
  add column if not exists active_language_updated_at bigint;

alter table public.profiles
  add column if not exists crdt_vector_clock jsonb not null default '{}'::jsonb;

alter table public.certificates
  add column if not exists sha256_hash text;

alter table public.certificates
  add column if not exists verified_public boolean not null default true;

alter table public.live_sessions
  add column if not exists provider text not null default 'jitsi';

alter table public.live_sessions
  add column if not exists meeting_url text;

alter table public.live_sessions
  add column if not exists calendar_event_url text;

alter table public.live_sessions
  add column if not exists transcript_minutes text;

-- 15.2 Mural de Avisos da Escola
create table if not exists public.school_notices (
  id text primary key,
  school_id text not null references public.schools(id) on delete cascade,
  author_name text not null,
  title text not null,
  body text not null,
  pinned boolean not null default false,
  expires_at timestamptz,
  created_at timestamptz not null default now()
);

alter table public.school_notices enable row level security;

drop policy if exists "school_notices_read" on public.school_notices;
create policy "school_notices_read" on public.school_notices
  for select to authenticated
  using (public.is_master_admin() or school_id = public.current_user_school_id());

drop policy if exists "school_notices_manage" on public.school_notices;
create policy "school_notices_manage" on public.school_notices
  for all to authenticated
  using (
    public.is_master_admin()
    or (
      school_id = public.current_user_school_id()
      and exists (
        select 1 from public.profiles
        where id = auth.uid() and (role = 'teacher' or is_school_admin = true)
      )
    )
  )
  with check (
    public.is_master_admin()
    or (
      school_id = public.current_user_school_id()
      and exists (
        select 1 from public.profiles
        where id = auth.uid() and (role = 'teacher' or is_school_admin = true)
      )
    )
  );

-- 15.3 Provas Personalizadas do Professor & Tentativas
create table if not exists public.custom_assessments (
  id text primary key,
  school_id text not null references public.schools(id) on delete cascade,
  teacher_id uuid references public.profiles(id) on delete set null,
  language_code text not null default 'en',
  title text not null,
  description text,
  class_id text,
  due_date timestamptz,
  questions jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now()
);

alter table public.custom_assessments enable row level security;

drop policy if exists "custom_assessments_read" on public.custom_assessments;
create policy "custom_assessments_read" on public.custom_assessments
  for select to authenticated
  using (public.is_master_admin() or school_id = public.current_user_school_id());

drop policy if exists "custom_assessments_teacher_manage" on public.custom_assessments;
create policy "custom_assessments_teacher_manage" on public.custom_assessments
  for all to authenticated
  using (
    public.is_master_admin()
    or (
      school_id = public.current_user_school_id()
      and exists (select 1 from public.profiles where id = auth.uid() and role = 'teacher')
    )
  )
  with check (
    public.is_master_admin()
    or (
      school_id = public.current_user_school_id()
      and exists (select 1 from public.profiles where id = auth.uid() and role = 'teacher')
    )
  );

create table if not exists public.assessment_attempts (
  id text primary key,
  assessment_id text not null references public.custom_assessments(id) on delete cascade,
  school_id text not null references public.schools(id) on delete cascade,
  student_id uuid not null references public.profiles(id) on delete cascade,
  student_name text not null,
  score_percent integer not null default 0,
  correct_count integer not null default 0,
  total_questions integer not null default 0,
  answers jsonb not null default '[]'::jsonb,
  completed_at timestamptz not null default now()
);

alter table public.assessment_attempts enable row level security;

drop policy if exists "assessment_attempts_read" on public.assessment_attempts;
create policy "assessment_attempts_read" on public.assessment_attempts
  for select to authenticated
  using (
    student_id = auth.uid()
    or public.is_master_admin()
    or (
      school_id = public.current_user_school_id()
      and exists (select 1 from public.profiles where id = auth.uid() and role = 'teacher')
    )
  );

drop policy if exists "assessment_attempts_insert" on public.assessment_attempts;
create policy "assessment_attempts_insert" on public.assessment_attempts
  for insert to authenticated
  with check (
    student_id = auth.uid()
    and (public.is_master_admin() or school_id = public.current_user_school_id())
  );

-- 15.4 Verificação Pública de Certificados (QR Code + SHA-256)
create table if not exists public.certificate_verifications (
  verification_code text primary key,
  sha256_hash text not null,
  school_id text references public.schools(id) on delete set null,
  student_name text not null,
  language_code text not null default 'en',
  level text not null,
  issued_at text not null,
  issued_by text not null,
  avg_score integer not null default 0,
  total_hours integer not null default 0,
  revoked boolean not null default false,
  created_at timestamptz not null default now()
);

create index if not exists idx_certificate_verifications_sha256
  on public.certificate_verifications(sha256_hash);

alter table public.certificate_verifications enable row level security;

drop policy if exists "certificate_verifications_public_read" on public.certificate_verifications;
create policy "certificate_verifications_public_read" on public.certificate_verifications
  for select to anon, authenticated
  using (revoked = false);

-- Única leitura anon do schema: verificação pública de certificado (QR Code),
-- restrita pela policy acima a registros não revogados. Grant mínimo e pontual.
revoke all on table public.certificate_verifications from anon;
grant select on table public.certificate_verifications to anon;

drop policy if exists "certificate_verifications_auth_write" on public.certificate_verifications;
create policy "certificate_verifications_auth_write" on public.certificate_verifications
  for insert to authenticated
  with check (
    public.is_master_admin()
    or school_id is null
    or school_id = public.current_user_school_id()
  );

-- 15.5 Sessões LTI 1.3 (Canvas / Moodle / Google Classroom)
create table if not exists public.lti_launches (
  id text primary key,
  school_id text not null references public.schools(id) on delete cascade,
  user_id uuid references public.profiles(id) on delete set null,
  platform text not null default 'generic',
  issuer text not null,
  client_id text not null,
  deployment_id text,
  context_id text,
  resource_link_id text,
  last_grade_sent numeric(5,2),
  created_at timestamptz not null default now()
);

alter table public.lti_launches enable row level security;

drop policy if exists "lti_launches_read" on public.lti_launches;
create policy "lti_launches_read" on public.lti_launches
  for select to authenticated
  using (
    user_id = auth.uid()
    or public.is_master_admin()
    or (
      school_id = public.current_user_school_id()
      and exists (
        select 1 from public.profiles
        where id = auth.uid() and (role = 'teacher' or is_school_admin = true)
      )
    )
  );

drop policy if exists "lti_launches_insert" on public.lti_launches;
create policy "lti_launches_insert" on public.lti_launches
  for insert to authenticated
  with check (
    public.is_master_admin()
    or school_id = public.current_user_school_id()
  );

-- 15.6 Faturamento B2B Opcional por Assento (desativado por padrão)
create table if not exists public.school_invoices (
  id text primary key,
  school_id text not null references public.schools(id) on delete cascade,
  reference_month text not null,
  active_seats integer not null default 0,
  amount_brl numeric(10,2) not null default 0,
  due_date date not null,
  status text not null default 'draft',
  reminder_count integer not null default 0,
  created_at timestamptz not null default now()
);

alter table public.school_invoices enable row level security;

drop policy if exists "school_invoices_admin_read" on public.school_invoices;
create policy "school_invoices_admin_read" on public.school_invoices
  for select to authenticated
  using (
    public.is_master_admin()
    or (
      school_id = public.current_user_school_id()
      and exists (select 1 from public.profiles where id = auth.uid() and is_school_admin = true)
    )
  );

drop policy if exists "school_invoices_master_manage" on public.school_invoices;
create policy "school_invoices_master_manage" on public.school_invoices
  for all to authenticated
  using (public.is_master_admin())
  with check (public.is_master_admin());

-- 15.7 Atualização LGPD: delete_my_account_data() também limpa tentativas e sessões LTI
create or replace function public.delete_my_account_data()
returns void
language plpgsql
security definer
as $$
declare
  uid uuid := auth.uid();
begin
  if uid is null then
    raise exception 'Not authenticated';
  end if;
  delete from public.assessment_attempts where student_id = uid;
  delete from public.lti_launches where user_id = uid;
  delete from public.vocab_progress where user_id = uid;
  delete from public.certificates where student_id = uid;
  delete from public.submissions where student_id = uid;
  delete from public.profiles where id = uid;
end;
$$;

-- ============================================================================
-- SEÇÃO 17 (v19.0.0): SALA AO VIVO 3.0, MEMÓRIA EPISÓDICA, PROCTORING ORAL,
--   WEB PUSH VAPID & AUDITORIA DE BACKUPS PITR (100% Idempotente)
-- ============================================================================

-- 17.1 Novas colunas em live_sessions (Agenda bidirecional, Lousa, Presença por duração & Materialização 14d)
alter table public.live_sessions
  add column if not exists external_calendar_event_id text;

alter table public.live_sessions
  add column if not exists whiteboard_notes jsonb not null default '[]'::jsonb;

alter table public.live_sessions
  add column if not exists attendance_durations jsonb not null default '{}'::jsonb;

alter table public.live_sessions
  add column if not exists materialized_from_schedule boolean not null default false;

-- 17.2 Novas colunas em profiles (Memória Episódica 7/30/90d & preferência Web Push)
alter table public.profiles
  add column if not exists tutor_episodic_memory jsonb not null default '{}'::jsonb;

alter table public.profiles
  add column if not exists web_push_enabled boolean not null default false;

-- 17.3 Assinaturas Web Push VAPID por dispositivo/usuário
create table if not exists public.web_push_subscriptions (
  id text primary key,
  user_id uuid not null references public.profiles(id) on delete cascade,
  school_id text not null references public.schools(id) on delete cascade,
  endpoint text not null unique,
  p256dh text not null,
  auth_secret text not null,
  user_agent text,
  created_at timestamptz not null default now()
);

alter table public.web_push_subscriptions enable row level security;

drop policy if exists "web_push_subscriptions_owner_manage" on public.web_push_subscriptions;
create policy "web_push_subscriptions_owner_manage" on public.web_push_subscriptions
  for all to authenticated
  using (
    user_id = auth.uid()
    or public.is_master_admin()
  )
  with check (
    user_id = auth.uid()
    or public.is_master_admin()
  );

drop policy if exists "web_push_subscriptions_master_read" on public.web_push_subscriptions;
create policy "web_push_subscriptions_master_read" on public.web_push_subscriptions
  for select to authenticated
  using (public.is_master_admin());

-- 17.4 Auditoria de Proctoring Oral SHA-256 & Rubrica CEFR
create table if not exists public.oral_proctoring_audits (
  id text primary key,
  student_id uuid not null references public.profiles(id) on delete cascade,
  school_id text not null references public.schools(id) on delete cascade,
  language_code text not null,
  mic_verified boolean not null default false,
  turn_hashes jsonb not null default '[]'::jsonb,
  audit_fingerprint text not null,
  cefr_rubric jsonb not null default '{}'::jsonb,
  certificate_id text,
  created_at timestamptz not null default now()
);

alter table public.oral_proctoring_audits enable row level security;

drop policy if exists "oral_proctoring_audits_read" on public.oral_proctoring_audits;
create policy "oral_proctoring_audits_read" on public.oral_proctoring_audits
  for select to authenticated
  using (
    student_id = auth.uid()
    or public.is_master_admin()
    or (
      school_id = public.current_user_school_id()
      and exists (
        select 1 from public.profiles
        where id = auth.uid() and (role = 'teacher' or is_school_admin = true)
      )
    )
  );

drop policy if exists "oral_proctoring_audits_insert" on public.oral_proctoring_audits;
create policy "oral_proctoring_audits_insert" on public.oral_proctoring_audits
  for insert to authenticated
  with check (
    student_id = auth.uid()
    or public.is_master_admin()
  );

-- 17.5 Registro de Auditoria de Backups PITR (AES-256-GCM no R2)
create table if not exists public.pitr_backup_logs (
  id text primary key,
  r2_key text not null,
  checksum_sha256 text not null,
  retention_days integer not null default 30,
  encryption_alg text not null default 'AES-256-GCM',
  triggered_by text not null default 'cron',
  verified_at timestamptz,
  created_at timestamptz not null default now()
);

alter table public.pitr_backup_logs enable row level security;

drop policy if exists "pitr_backup_logs_master_only" on public.pitr_backup_logs;
create policy "pitr_backup_logs_master_only" on public.pitr_backup_logs
  for all to authenticated
  using (public.is_master_admin())
  with check (public.is_master_admin());

-- 17.6 Atualização LGPD Art. 18: delete_my_account_data() cobre também Seções 15 e 17
create or replace function public.delete_my_account_data()
returns void
language plpgsql
security definer
as $$
declare
  uid uuid := auth.uid();
begin
  if uid is null then
    raise exception 'Not authenticated';
  end if;
  delete from public.web_push_subscriptions where user_id = uid;
  delete from public.oral_proctoring_audits where student_id = uid;
  delete from public.assessment_attempts where student_id = uid;
  delete from public.lti_launches where user_id = uid;
  delete from public.student_progress where user_id = uid;
  delete from public.vocab_progress where user_id = uid;
  delete from public.subscriptions where user_id = uid;
  delete from public.user_quotas where user_id = uid;
  delete from public.certificates where student_id = uid;
  delete from public.submissions where student_id = uid;
  delete from public.profiles where id = uid;
end;
$$;

-- ============================================================================
-- SEÇÃO 18 (v25.0.0): PARIDADE RELACIONAL DOS CICLOS 6–10 (100% Aditiva & Idempotente)
--   curriculum_gate_mode em schools, colunas pedagógicas F3/F4/F10/M0/CUR-04 em
--   student_progress e default de dialect_by_language para os 17 idiomas em profiles.
-- ============================================================================

alter table public.schools
  add column if not exists curriculum_gate_mode text not null default 'soft';

alter table public.schools
  drop constraint if exists schools_curriculum_gate_mode_check;

alter table public.schools
  add constraint schools_curriculum_gate_mode_check
  check (curriculum_gate_mode in ('soft', 'strict'));

alter table public.student_progress
  add column if not exists curriculum_schema_version integer not null default 3;

alter table public.student_progress
  add column if not exists mastery_by_concept jsonb not null default '{}'::jsonb;

alter table public.student_progress
  add column if not exists checkpoint_results jsonb not null default '{}'::jsonb;

alter table public.student_progress
  add column if not exists placement_skipped_topic_ids text[] not null default '{}';

alter table public.student_progress
  add column if not exists lesson_attempt_log jsonb not null default '{}'::jsonb;

alter table public.profiles
  alter column dialect_by_language
  set default '{"en":"en-US","es":"es-ES","fr":"fr-FR","it":"it-IT","de":"de-DE","ru":"ru-RU","ja":"ja-JP","zh":"zh-CN","ar":"ar-SA","nl":"nl-NL","af":"af-ZA","sv":"sv-SE","tr":"tr-TR","he":"he-IL","nb":"nb-NO","da":"da-DK","pt":"pt-BR"}'::jsonb;

-- ============================================================================
-- SEÇÃO 19 (v25.1.0 — ONDA 0 P0): HARDENING DE SEGURANÇA, RLS E RPCS (Idempotente)
--   Corrige:
--   - SEG-NEW-02: fecha public.fb_school_state para anon e aplica escopo por tenant
--   - SEG-NEW-03: bloqueia escalação de privilégios em profiles_self_update e handle_new_user()
--   - SEG-NEW-05: restringe cleanup_expired_speaking_audios() a service_role / master_admin e piso >= 30d
--   - Fixa SET search_path = public, pg_temp nas funções SECURITY DEFINER
-- ============================================================================

-- 19.1 SEG-NEW-02 (revisado): snapshot fechado para anon E para autenticado
-- sem vínculo. A versão anterior liberava a linha principal a qualquer conta
-- autenticada — e o auto-cadastro cria profile na escola principal por
-- default, então fechar só para anon não fechava nada. As policies finais de
-- membro explícito ficam na Seção 20; até lá vale deny-by-default.
drop policy if exists "Allow anon read write school state" on public.fb_school_state;
drop policy if exists "Authenticated read write school state" on public.fb_school_state;
drop policy if exists "fb_school_state_authenticated_scoped" on public.fb_school_state;
drop policy if exists "fb_school_state_member_select" on public.fb_school_state;
drop policy if exists "fb_school_state_member_insert" on public.fb_school_state;
drop policy if exists "fb_school_state_member_update" on public.fb_school_state;
drop policy if exists "fb_school_state_deny_by_default" on public.fb_school_state;
revoke all on table public.fb_school_state from anon;

create policy "fb_school_state_deny_by_default"
  on public.fb_school_state
  for all
  to authenticated
  using (false)
  with check (false);

-- 19.2 Fixa search_path nas funções SECURITY DEFINER
create or replace function public.is_teacher()
returns boolean
language sql
security definer
set search_path = public, pg_temp
stable
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'teacher'
  );
$$;

create or replace function public.is_master_admin()
returns boolean
language sql
security definer
set search_path = public, pg_temp
stable
as $$
  select lower(coalesce(auth.jwt()->>'email', '')) = 'silaswf@gmail.com';
$$;

create or replace function public.current_user_school_id()
returns text
language sql
security definer
set search_path = public, pg_temp
stable
as $$
  select coalesce(
    (select school_id from public.profiles where id = auth.uid()),
    'school-fluentbridge-main'
  );
$$;

create or replace function public.teaches_student(target_student_id uuid)
returns boolean
language sql
security definer
set search_path = public, pg_temp
stable
as $$
  select exists (
    select 1
    from public.profiles p
    where p.id = target_student_id
      and (
        public.is_master_admin()
        or (
          p.school_id = public.current_user_school_id()
          and (
            p.assigned_teacher_id = auth.uid()
            or exists (
              select 1
              from public.class_members cm
              join public.classes c on c.id = cm.class_id
              where cm.student_id = target_student_id
                and c.teacher_id = auth.uid()
                and c.school_id = public.current_user_school_id()
            )
          )
        )
      )
  );
$$;

-- 19.3 SEG-NEW-03: Impede escalação de role no signup (handle_new_user ignora raw_user_meta_data->>'role')
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  assigned_role text;
begin
  assigned_role := case
    when lower(coalesce(new.email, '')) = 'silaswf@gmail.com' then 'teacher'
    else 'student'
  end;

  insert into public.profiles (id, full_name, email, role)
  values (
    new.id,
    coalesce(
      nullif(new.raw_user_meta_data->>'full_name', ''),
      nullif(new.raw_user_meta_data->>'name', ''),
      split_part(coalesce(new.email, 'aluno'), '@', 1)
    ),
    coalesce(new.email, ''),
    assigned_role
  )
  on conflict (id) do update
    set full_name = excluded.full_name,
        email = excluded.email,
        role = case
          when lower(excluded.email) = 'silaswf@gmail.com' then 'teacher'
          else public.profiles.role
        end;

  return new;
end;
$$;

-- 19.4 SEG-NEW-03: Trigger impede auto-alteração de colunas privilegiadas em public.profiles
create or replace function public.guard_profile_privileged_columns()
returns trigger
language plpgsql
security definer
set search_path = public, pg_temp
as $$
begin
  if auth.uid() is not null and coalesce(auth.role(), '') <> 'service_role' and not public.is_master_admin() then
    if new.role is distinct from old.role
       or new.is_school_admin is distinct from old.is_school_admin
       or new.school_id is distinct from old.school_id
       or new.blocked is distinct from old.blocked
       or new.blocked_reason is distinct from old.blocked_reason then
      raise exception 'Forbidden: privileged profile columns cannot be modified by self'
        using errcode = '42501';
    end if;
  end if;
  return new;
end;
$$;

drop trigger if exists trg_guard_profile_privileged_columns on public.profiles;
create trigger trg_guard_profile_privileged_columns
  before update on public.profiles
  for each row execute function public.guard_profile_privileged_columns();

drop policy if exists "profiles_self_update" on public.profiles;
create policy "profiles_self_update" on public.profiles
  for update
  to authenticated
  using (id = auth.uid() or public.is_master_admin())
  with check (id = auth.uid() or public.is_master_admin());

-- 19.5 SEG-NEW-05: Restringe cleanup_expired_speaking_audios() a service_role / master_admin e retenção >= 30 dias
create or replace function public.cleanup_expired_speaking_audios(retention_days integer default 60)
returns integer
language plpgsql
security definer
set search_path = public, storage, pg_temp
as $$
declare
  removed_count integer := 0;
begin
  if coalesce(auth.role(), '') <> 'service_role' and not public.is_master_admin() then
    raise exception 'Forbidden: only service_role or master admin can execute cleanup_expired_speaking_audios'
      using errcode = '42501';
  end if;

  if retention_days is null or retention_days < 30 then
    raise exception 'Invalid retention_days: minimum allowed is 30 days'
      using errcode = '22023';
  end if;

  delete from storage.objects
  where bucket_id = 'fb-audio'
    and created_at < (now() - make_interval(days => retention_days));

  get diagnostics removed_count = row_count;

  update public.submissions
  set audio_path = null,
      audio_archived = true,
      audio_expired_at = now()
  where type = 'speaking'
    and coalesce(audio_archived, false) = false
    and audio_path is not null
    and created_at < (now() - make_interval(days => retention_days));

  return removed_count;
end;
$$;

revoke all on function public.cleanup_expired_speaking_audios(integer) from public, anon, authenticated;
grant execute on function public.cleanup_expired_speaking_audios(integer) to service_role;

-- 19.6 Fixa search_path em delete_my_account_data()
create or replace function public.delete_my_account_data()
returns void
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  uid uuid := auth.uid();
begin
  if uid is null then
    raise exception 'Not authenticated';
  end if;
  delete from public.web_push_subscriptions where user_id = uid;
  delete from public.oral_proctoring_audits where student_id = uid;
  delete from public.assessment_attempts where student_id = uid;
  delete from public.lti_launches where user_id = uid;
  delete from public.student_progress where user_id = uid;
  delete from public.vocab_progress where user_id = uid;
  delete from public.subscriptions where user_id = uid;
  delete from public.user_quotas where user_id = uid;
  delete from public.certificates where student_id = uid;
  delete from public.submissions where student_id = uid;
  delete from public.profiles where id = uid;
end;
$$;

-- 19.7 DATA-NEW-05: Policy DELETE em storage.objects para retenção e exclusão segura no bucket fb-audio
drop policy if exists "fb_audio_delete_own_or_admin" on storage.objects;
create policy "fb_audio_delete_own_or_admin" on storage.objects
  for delete to authenticated
  using (
    bucket_id = 'fb-audio'
    and (
      (storage.foldername(name))[1] = auth.uid()::text
      or public.is_master_admin()
    )
  );

-- 19.8 SEG-NEW-06: Remove policies legadas USING (true) em tabelas multi-tenant
drop policy if exists "assignments_select_all" on public.assignments;
drop policy if exists "community_posts_select" on public.community_posts;
drop policy if exists "community_replies_select" on public.community_replies;

-- ============================================================================
-- SEÇÃO 20 (auditoria v26.1.3, item 1): SNAPSHOT SOMENTE PARA MEMBROS
--   EXPLÍCITOS + GRANTS FAIL-CLOSED (Idempotente)
-- ============================================================================
-- Problema: o snapshot fb_school_state é o estado INTEIRO da escola (usuários,
-- turmas, submissões) numa linha só, e o app sincroniza essa linha para todo
-- aluno/professor legítimo. Não existe hoje sinal de vínculo confiável no
-- banco: o auto-cadastro cria profile com school_id da escola principal por
-- default, assigned_teacher_id é editável pelo próprio usuário e
-- class_members aceita auto-inscrição. Logo, "autenticado" ou "school_id =
-- escola principal" NÃO distinguem aluno legítimo de conta recém-criada.
--
-- Fechamento adotado (mais forte compatível com o sync atual):
--   * novo flag profiles.cloud_sync_member, default false, protegido pelo
--     trigger de colunas privilegiadas e pela policy de INSERT — só
--     service_role, master admin ou sessão direta de banco (SQL Editor)
--     concede/revoga;
--   * professores (role='teacher', concedido só pelo admin) e school admins
--     da própria escola acessam sem o flag;
--   * conta nova nasce SEM acesso ao snapshot até ser aprovada (passo manual
--     abaixo); conta bloqueada perde o acesso;
--   * sem policy/grant de DELETE no snapshot para authenticated.
--
-- PASSO MANUAL OBRIGATÓRIO ANTES DE APLICAR EM PRODUÇÃO:
--   1. Revisar public.profiles e bloquear/excluir contas desconhecidas de
--      auto-cadastro. Na PRIMEIRA aplicação, os profiles existentes e não
--      bloqueados são grandfathered como membros (cloud_sync_member=true)
--      para não quebrar o sync dos alunos atuais; reexecuções NÃO repetem o
--      grandfather (o backfill só roda quando a coluna é criada).
--   2. Para aprovar um aluno novo depois disso (SQL Editor ou service_role):
--        update public.profiles set cloud_sync_member = true
--        where id = '<uuid do profile>';
--      Para revogar: cloud_sync_member = false (ou blocked = true).
--      Ainda não há tela/fluxo de aprovação no app — isso exige mudança
--      arquitetural (convite/aprovação pelo professor no servidor).
--
-- RESÍDUO ARQUITETURAL (documentado, não resolvido aqui): qualquer membro
-- aprovado continua lendo/escrevendo o snapshot inteiro da escola, incluindo
-- dados de outros alunos, porque o sync atual é um blob único compartilhado.
-- Fechar isso de verdade exige sair do blob para tabelas relacionais com RLS
-- por dono (ou snapshot por usuário) — fora do alcance desta seção.

-- 20.1 Flag de membro + grandfather ÚNICO dos profiles existentes
do $$
begin
  if not exists (
    select 1 from information_schema.columns
    where table_schema = 'public'
      and table_name = 'profiles'
      and column_name = 'cloud_sync_member'
  ) then
    alter table public.profiles
      add column cloud_sync_member boolean not null default false;
    -- Grandfather da coorte existente na primeira aplicação (ver passo manual
    -- acima). Não roda de novo: em reexecução a coluna já existe.
    update public.profiles
      set cloud_sync_member = true
      where coalesce(blocked, false) = false;
  end if;
end $$;

update public.profiles set cloud_sync_member = false where cloud_sync_member is null;
alter table public.profiles alter column cloud_sync_member set default false;
alter table public.profiles alter column cloud_sync_member set not null;

-- 20.2 Helper: membro explícito da escola dona do slug do snapshot.
-- Não usa current_user_school_id() (que tem fallback para a escola principal
-- quando não há profile): exige profile real, não bloqueado, da mesma escola.
create or replace function public.can_access_school_snapshot(target_slug text)
returns boolean
language sql
security definer
set search_path = public, pg_temp
stable
as $$
  select auth.uid() is not null
    and (
      public.is_master_admin()
      or exists (
        select 1
        from public.profiles p
        where p.id = auth.uid()
          and coalesce(p.blocked, false) = false
          and p.school_id = case
            when target_slug = 'fluentbridge-main' then 'school-fluentbridge-main'
            when target_slug like 'school:%' then substring(target_slug from 8)
            else null
          end
          and (
            p.role = 'teacher'
            or coalesce(p.is_school_admin, false) = true
            or coalesce(p.cloud_sync_member, false) = true
          )
      )
    );
$$;

revoke all on function public.can_access_school_snapshot(text) from public, anon;
grant execute on function public.can_access_school_snapshot(text) to authenticated;

-- 20.3 Policies finais do snapshot: select/insert/update só para membros.
-- Sem DELETE: o app nunca apaga a linha (só select/insert/update com CAS).
drop policy if exists "Allow anon read write school state" on public.fb_school_state;
drop policy if exists "Authenticated read write school state" on public.fb_school_state;
drop policy if exists "fb_school_state_authenticated_scoped" on public.fb_school_state;
drop policy if exists "fb_school_state_deny_by_default" on public.fb_school_state;

drop policy if exists "fb_school_state_member_select" on public.fb_school_state;
create policy "fb_school_state_member_select"
  on public.fb_school_state
  for select
  to authenticated
  using (public.can_access_school_snapshot(school_slug));

drop policy if exists "fb_school_state_member_insert" on public.fb_school_state;
create policy "fb_school_state_member_insert"
  on public.fb_school_state
  for insert
  to authenticated
  with check (public.can_access_school_snapshot(school_slug));

drop policy if exists "fb_school_state_member_update" on public.fb_school_state;
create policy "fb_school_state_member_update"
  on public.fb_school_state
  for update
  to authenticated
  using (public.can_access_school_snapshot(school_slug))
  with check (public.can_access_school_snapshot(school_slug));

-- 20.4 cloud_sync_member entra nas colunas privilegiadas (update) e o INSERT
-- do próprio profile não pode nascer privilegiado (fecha o caminho de apagar
-- o profile via delete_my_account_data e recriá-lo como teacher/membro).
create or replace function public.guard_profile_privileged_columns()
returns trigger
language plpgsql
security definer
set search_path = public, pg_temp
as $$
begin
  if auth.uid() is not null and coalesce(auth.role(), '') <> 'service_role' and not public.is_master_admin() then
    if new.role is distinct from old.role
       or new.is_school_admin is distinct from old.is_school_admin
       or new.school_id is distinct from old.school_id
       or new.cloud_sync_member is distinct from old.cloud_sync_member
       or new.blocked is distinct from old.blocked
       or new.blocked_reason is distinct from old.blocked_reason then
      raise exception 'Forbidden: privileged profile columns cannot be modified by self'
        using errcode = '42501';
    end if;
  end if;
  return new;
end;
$$;

drop trigger if exists trg_guard_profile_privileged_columns on public.profiles;
create trigger trg_guard_profile_privileged_columns
  before update on public.profiles
  for each row execute function public.guard_profile_privileged_columns();

drop policy if exists "profiles_self_insert" on public.profiles;
create policy "profiles_self_insert" on public.profiles
  for insert
  to authenticated
  with check (
    id = auth.uid()
    and role = 'student'
    and coalesce(is_school_admin, false) = false
    and coalesce(cloud_sync_member, false) = false
    and coalesce(blocked, false) = false
  );

-- 20.5 Grants finais fail-closed sobre TODAS as tabelas do script completo
-- (inclui as criadas depois da Seção 6, que antes dependiam de default
-- privileges amplos). Tabela futura sem grant explícito nasce fechada.
grant usage on schema public to anon, authenticated;
revoke all on all tables in schema public from anon;
revoke all on all sequences in schema public from anon;
revoke truncate, references, trigger on all tables in schema public from authenticated;
grant select, insert, update, delete on all tables in schema public to authenticated;
grant usage, select on all sequences in schema public to authenticated;
alter default privileges in schema public revoke all on tables from anon, authenticated;
alter default privileges in schema public revoke all on sequences from anon, authenticated;

-- Exceção anon única e pontual: verificação pública de certificado.
grant select on table public.certificate_verifications to anon;

-- Snapshot mais restrito que o DML geral: sem DELETE e só para membros (RLS).
revoke all on table public.fb_school_state from public, anon, authenticated;
grant select, insert, update on table public.fb_school_state to authenticated;

-- ============================================================================
-- SEÇÃO 21 (v26.2.0): ISOLAMENTO REAL POR ALUNO (SEM APROVAÇÃO MANUAL)
-- ============================================================================
-- Objetivo:
--   * Qualquer aluno recém-cadastrado (sem aprovação manual) sincroniza
--     imediatamente o PRÓPRIO pacote em public.fb_user_state e lê dados
--     compartilhados da própria escola em public.fb_school_shared_state.
--   * Nenhum aluno lê ou escreve dado pessoal de outro aluno (nem por API
--     direta). teacher_meta (turma, professor, correções, feedback em áudio,
--     tarefas individuais) só pode ser gravado por teacher/admin via trigger.
--   * Nenhum aluno escreve em public.fb_school_shared_state ou lê/escreve
--     public.fb_school_state (dados admin: teacherAccessCode, auditLogs,
--     billingConfig, deletedUserIds + backup legado).
--   * public.fb_school_state NÃO é apagada nem alterada na migração.
--
-- ORDEM DE APLICAÇÃO SEGURA EM PRODUÇÃO (ZERO JANELA EXPOSTA):
--   1. Aplicar 21.1..21.5 (aditivas; Seção 20 ainda tranca fb_school_state).
--   2. Rodar 21.6 (select public.migrate_legacy_school_snapshot_to_isolated();)
--      e conferir com: select public.verify_isolated_state_migration();
--      Só prosseguir se orphanEmails estiver vazio e todas as contagens baterem.
--   3. Publicar app v26.2.0 / Worker v23.2.0 (Web/Pages + instaladores).
--   4. Somente após validar com 1 aluna + 1 conta nova, aplicar 21.7
--      (remove cloud_sync_member do acesso a fb_school_state).
--
-- ROLLBACK DE EMERGÊNCIA (se 21.7 precisar ser revertido):
--   Recriar public.can_access_school_snapshot(target_slug text) com a
--   cláusula original da Seção 20.2 (restaurando
--   `or coalesce(p.cloud_sync_member, false) = true`) — sem abrir para novos
--   auto-cadastros.

-- 21.1 Helpers estritos (SECURITY DEFINER, search_path fixo, sem fallback)
create or replace function public.current_user_school_id_strict()
returns text
language sql
security definer
set search_path = public, pg_temp
stable
as $$
  select p.school_id
  from public.profiles p
  where p.id = auth.uid()
    and coalesce(p.blocked, false) = false
  limit 1;
$$;

revoke all on function public.current_user_school_id_strict() from public, anon;
grant execute on function public.current_user_school_id_strict() to authenticated;

create or replace function public.is_active_school_user(target_school_id text)
returns boolean
language sql
security definer
set search_path = public, pg_temp
stable
as $$
  select auth.uid() is not null
    and target_school_id is not null
    and (
      public.is_master_admin()
      or public.current_user_school_id_strict() = target_school_id
    );
$$;

revoke all on function public.is_active_school_user(text) from public, anon;
grant execute on function public.is_active_school_user(text) to authenticated;

create or replace function public.is_school_staff(target_school_id text)
returns boolean
language sql
security definer
set search_path = public, pg_temp
stable
as $$
  select auth.uid() is not null
    and target_school_id is not null
    and (
      public.is_master_admin()
      or exists (
        select 1
        from public.profiles p
        where p.id = auth.uid()
          and coalesce(p.blocked, false) = false
          and p.school_id = target_school_id
          and (
            p.role = 'teacher'
            or coalesce(p.is_school_admin, false) = true
          )
      )
    );
$$;

revoke all on function public.is_school_staff(text) from public, anon;
grant execute on function public.is_school_staff(text) to authenticated;

-- 21.2 Tabela isolada por usuário: public.fb_user_state
create table if not exists public.fb_user_state (
  user_id uuid primary key references public.profiles(id) on delete cascade,
  school_id text not null references public.schools(id) on delete cascade,
  user_email text not null,
  student_state jsonb not null default '{}'::jsonb,
  teacher_meta jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now(),
  teacher_updated_at timestamptz
);

create index if not exists idx_fb_user_state_school_id
  on public.fb_user_state(school_id);

alter table public.fb_user_state enable row level security;

create or replace function public.guard_fb_user_state_columns()
returns trigger
language plpgsql
security definer
set search_path = public, pg_temp
as $$
begin
  if auth.uid() is not null
     and coalesce(auth.role(), '') <> 'service_role'
     and not public.is_master_admin() then
    if tg_op = 'INSERT' then
      if not public.is_school_staff(new.school_id) then
        if new.user_id is distinct from auth.uid()
           or new.school_id is distinct from public.current_user_school_id_strict()
           or new.teacher_meta is distinct from '{}'::jsonb
           or new.teacher_updated_at is not null then
          raise exception 'Forbidden: student cannot set teacher_meta or foreign ownership'
            using errcode = '42501';
        end if;
      end if;
    elsif tg_op = 'UPDATE' then
      if not public.is_school_staff(old.school_id) then
        if new.user_id is distinct from old.user_id
           or new.school_id is distinct from old.school_id
           or new.teacher_meta is distinct from old.teacher_meta
           or new.teacher_updated_at is distinct from old.teacher_updated_at then
          raise exception 'Forbidden: student cannot modify teacher_meta or ownership'
            using errcode = '42501';
        end if;
      end if;
    end if;
  end if;
  return new;
end;
$$;

drop trigger if exists trg_guard_fb_user_state_columns on public.fb_user_state;
create trigger trg_guard_fb_user_state_columns
  before insert or update on public.fb_user_state
  for each row execute function public.guard_fb_user_state_columns();

drop policy if exists "fb_user_state_select" on public.fb_user_state;
create policy "fb_user_state_select"
  on public.fb_user_state
  for select
  to authenticated
  using (
    (user_id = auth.uid() and public.is_active_school_user(school_id))
    or public.is_master_admin()
    or public.is_school_staff(school_id)
  );

drop policy if exists "fb_user_state_insert" on public.fb_user_state;
create policy "fb_user_state_insert"
  on public.fb_user_state
  for insert
  to authenticated
  with check (
    (
      user_id = auth.uid()
      and public.is_active_school_user(school_id)
      and teacher_meta = '{}'::jsonb
    )
    or public.is_master_admin()
    or public.is_school_staff(school_id)
  );

drop policy if exists "fb_user_state_update" on public.fb_user_state;
create policy "fb_user_state_update"
  on public.fb_user_state
  for update
  to authenticated
  using (
    (user_id = auth.uid() and public.is_active_school_user(school_id))
    or public.is_master_admin()
    or public.is_school_staff(school_id)
  )
  with check (
    (user_id = auth.uid() and public.is_active_school_user(school_id))
    or public.is_master_admin()
    or public.is_school_staff(school_id)
  );

revoke all on table public.fb_user_state from public, anon, authenticated;
grant select, insert, update on table public.fb_user_state to authenticated;

-- 21.3 Tabela compartilhada da escola (leitura aluno / escrita só staff)
create table if not exists public.fb_school_shared_state (
  school_id text primary key references public.schools(id) on delete cascade,
  state jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.fb_school_shared_state enable row level security;

drop policy if exists "fb_school_shared_state_select" on public.fb_school_shared_state;
create policy "fb_school_shared_state_select"
  on public.fb_school_shared_state
  for select
  to authenticated
  using (
    public.is_master_admin()
    or public.is_active_school_user(school_id)
  );

drop policy if exists "fb_school_shared_state_insert" on public.fb_school_shared_state;
create policy "fb_school_shared_state_insert"
  on public.fb_school_shared_state
  for insert
  to authenticated
  with check (
    public.is_master_admin()
    or public.is_school_staff(school_id)
  );

drop policy if exists "fb_school_shared_state_update" on public.fb_school_shared_state;
create policy "fb_school_shared_state_update"
  on public.fb_school_shared_state
  for update
  to authenticated
  using (
    public.is_master_admin()
    or public.is_school_staff(school_id)
  )
  with check (
    public.is_master_admin()
    or public.is_school_staff(school_id)
  );

revoke all on table public.fb_school_shared_state from public, anon, authenticated;
grant select, insert, update on table public.fb_school_shared_state to authenticated;

-- 21.4 Endurecimento de comunidade (remove policies legadas using(true)) e sessões 1:1
alter table public.community_posts
  add column if not exists author_avatar_color text;
alter table public.community_posts
  add column if not exists author_role text not null default 'student';
alter table public.community_posts
  add column if not exists reactions jsonb not null default '{}'::jsonb;
alter table public.community_posts
  add column if not exists accepted_reply_id text;
alter table public.community_posts
  add column if not exists study_group text;

alter table public.community_posts
  drop constraint if exists community_posts_language_code_check;
alter table public.community_posts
  add constraint community_posts_language_code_check
  check (language_code in ('en','es','fr','it','de','ru','ja','zh','ar','nl','af','sv','tr','he','nb','da','pt'));

alter table public.community_posts
  drop constraint if exists community_posts_category_check;
alter table public.community_posts
  add constraint community_posts_category_check
  check (category in ('question','correction','culture','milestone','study_partner'));

drop policy if exists "community_posts_select" on public.community_posts;
drop policy if exists "community_posts_insert" on public.community_posts;
drop policy if exists "community_posts_school_read" on public.community_posts;
create policy "community_posts_school_read"
  on public.community_posts
  for select
  to authenticated
  using (
    public.is_master_admin()
    or public.is_active_school_user(school_id)
  );

drop policy if exists "community_posts_school_write" on public.community_posts;
create policy "community_posts_school_write"
  on public.community_posts
  for insert
  to authenticated
  with check (
    author_id = auth.uid()
    and (
      public.is_master_admin()
      or public.is_active_school_user(school_id)
    )
  );

drop policy if exists "community_posts_update_own_or_staff" on public.community_posts;
create policy "community_posts_update_own_or_staff"
  on public.community_posts
  for update
  to authenticated
  using (
    author_id = auth.uid()
    or public.is_master_admin()
    or public.is_school_staff(school_id)
  )
  with check (
    author_id = auth.uid()
    or public.is_master_admin()
    or public.is_school_staff(school_id)
  );

drop policy if exists "community_posts_delete" on public.community_posts;
create policy "community_posts_delete"
  on public.community_posts
  for delete
  to authenticated
  using (
    author_id = auth.uid()
    or public.is_master_admin()
    or public.is_school_staff(school_id)
  );

drop policy if exists "community_replies_select" on public.community_replies;
drop policy if exists "community_replies_insert" on public.community_replies;
drop policy if exists "community_replies_school_read" on public.community_replies;
create policy "community_replies_school_read"
  on public.community_replies
  for select
  to authenticated
  using (
    exists (
      select 1
      from public.community_posts cp
      where cp.id = community_replies.post_id
        and (
          public.is_master_admin()
          or public.is_active_school_user(cp.school_id)
        )
    )
  );

drop policy if exists "community_replies_school_write" on public.community_replies;
create policy "community_replies_school_write"
  on public.community_replies
  for insert
  to authenticated
  with check (
    author_id = auth.uid()
    and exists (
      select 1
      from public.community_posts cp
      where cp.id = community_replies.post_id
        and (
          public.is_master_admin()
          or public.is_active_school_user(cp.school_id)
        )
    )
  );

drop policy if exists "community_replies_delete_own_or_staff" on public.community_replies;
create policy "community_replies_delete_own_or_staff"
  on public.community_replies
  for delete
  to authenticated
  using (
    author_id = auth.uid()
    or exists (
      select 1
      from public.community_posts cp
      where cp.id = community_replies.post_id
        and (
          public.is_master_admin()
          or public.is_school_staff(cp.school_id)
        )
    )
  );

drop policy if exists "live_sessions_school_read" on public.live_sessions;
create policy "live_sessions_school_read"
  on public.live_sessions
  for select
  to authenticated
  using (
    public.is_master_admin()
    or public.is_school_staff(school_id)
    or (
      public.is_active_school_user(school_id)
      and (student_id is null or student_id = auth.uid())
    )
  );

-- 21.5 Atualização LGPD: delete_my_account_data() apaga também fb_user_state
create or replace function public.delete_my_account_data()
returns void
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  uid uuid := auth.uid();
begin
  if uid is null then
    raise exception 'Not authenticated';
  end if;
  delete from public.fb_user_state where user_id = uid;
  delete from public.web_push_subscriptions where user_id = uid;
  delete from public.oral_proctoring_audits where student_id = uid;
  delete from public.assessment_attempts where student_id = uid;
  delete from public.lti_launches where user_id = uid;
  delete from public.student_progress where user_id = uid;
  delete from public.vocab_progress where user_id = uid;
  delete from public.subscriptions where user_id = uid;
  delete from public.user_quotas where user_id = uid;
  delete from public.certificates where student_id = uid;
  delete from public.submissions where student_id = uid;
  delete from public.profiles where id = uid;
end;
$$;

-- 21.6 Funções idempotentes de migração & verificação (NUNCA apagam fb_school_state)
create or replace function public.migrate_legacy_school_snapshot_to_isolated(
  legacy_slug text default 'fluentbridge-main',
  target_school_id text default 'school-fluentbridge-main'
)
returns jsonb
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  v_state jsonb;
  v_user_row record;
  v_user jsonb;
  v_email text;
  v_user_legacy_id text;
  v_profile_id uuid;
  v_profile_school_id text;
  v_profile_email text;
  v_migrated integer := 0;
  v_orphans text[] := '{}';
  v_student_subs jsonb;
  v_student_attempts jsonb;
  v_graded_subs jsonb;
  v_personal_assignments jsonb;
  v_student_profile jsonb;
  v_teacher_meta jsonb;
  v_shared_assignments jsonb;
  v_shared_live_sessions jsonb;
  v_shared_schools jsonb;
  v_teachers_dir jsonb;
  v_shared_state jsonb;
  v_shared_migrated boolean := false;
begin
  if auth.uid() is not null
     and coalesce(auth.role(), '') <> 'service_role'
     and not public.is_master_admin() then
    raise exception 'Forbidden: migration requires service_role or master admin'
      using errcode = '42501';
  end if;

  select s.state into v_state
  from public.fb_school_state as s
  where s.school_slug = legacy_slug
  limit 1;

  if v_state is null then
    return jsonb_build_object(
      'ok', true,
      'note', 'no_legacy_snapshot_found',
      'migratedUsers', 0,
      'orphanEmails', '[]'::jsonb,
      'sharedMigrated', false
    );
  end if;

  for v_user_row in
    select elem from jsonb_array_elements(coalesce(v_state->'users', '[]'::jsonb)) as elem
  loop
    v_user := v_user_row.elem;
    v_email := lower(trim(coalesce(v_user->>'email', '')));
    v_user_legacy_id := coalesce(v_user->>'id', '');
    v_profile_id := null;
    v_profile_school_id := null;
    v_profile_email := null;

    select p.id, p.school_id, p.email
      into v_profile_id, v_profile_school_id, v_profile_email
    from public.profiles as p
    where lower(trim(p.email)) = v_email
    limit 1;

    if not found or v_profile_id is null then
      v_orphans := array_append(v_orphans, v_email);
      continue;
    end if;

    v_student_profile := v_user
      - 'password'
      - 'role'
      - 'isMasterAdmin'
      - 'isSchoolAdmin'
      - 'blocked'
      - 'blockedReason'
      - 'adminUpdatedAt';

    select coalesce(jsonb_agg(sub_elem), '[]'::jsonb)
      into v_student_subs
    from jsonb_array_elements(coalesce(v_state->'submissions', '[]'::jsonb)) as sub_elem
    where sub_elem->>'studentId' = v_user_legacy_id
       or sub_elem->>'studentId' = v_profile_id::text;

    select coalesce(jsonb_agg(att_elem), '[]'::jsonb)
      into v_student_attempts
    from jsonb_array_elements(coalesce(v_state->'assessmentAttempts', '[]'::jsonb)) as att_elem
    where att_elem->>'studentId' = v_user_legacy_id
       or att_elem->>'studentId' = v_profile_id::text;

    select coalesce(
      jsonb_object_agg(
        sub_elem->>'id',
        jsonb_strip_nulls(jsonb_build_object(
          'status', sub_elem->'status',
          'teacherFeedback', sub_elem->'teacherFeedback',
          'correctedText', sub_elem->'correctedText',
          'teacherBadge', sub_elem->'teacherBadge',
          'pronunciationRubric', sub_elem->'pronunciationRubric',
          'teacherAudioNoteUrl', sub_elem->'teacherAudioNoteUrl',
          'teacherAudioDurationSec', sub_elem->'teacherAudioDurationSec',
          'teacherId', sub_elem->'teacherId'
        ))
      ),
      '{}'::jsonb
    )
      into v_graded_subs
    from jsonb_array_elements(v_student_subs) as sub_elem
    where sub_elem->>'status' = 'reviewed'
      and nullif(sub_elem->>'id', '') is not null;

    select coalesce(jsonb_agg(asg_elem), '[]'::jsonb)
      into v_personal_assignments
    from jsonb_array_elements(coalesce(v_state->'assignments', '[]'::jsonb)) as asg_elem
    where asg_elem->>'studentId' = v_user_legacy_id
       or asg_elem->>'studentId' = v_profile_id::text;

    v_teacher_meta := jsonb_strip_nulls(jsonb_build_object(
      'classId', v_user->'classId',
      'assignedTeacherId', v_user->'assignedTeacherId',
      'enrollmentType', v_user->'enrollmentType',
      'teacherInviteCode', v_user->'teacherInviteCode',
      'unlinkedNoticePending', v_user->'unlinkedNoticePending',
      'unlinkedByTeacherName', v_user->'unlinkedByTeacherName',
      'allocationHistory', v_user->'allocationHistory',
      'recurringSchedule', v_user->'recurringSchedule',
      'fixedClassroom', v_user->'fixedClassroom',
      'subscription', v_user->'subscription',
      'gradedSubmissions', v_graded_subs,
      'personalAssignments', v_personal_assignments
    ));

    insert into public.fb_user_state (
      user_id,
      school_id,
      user_email,
      student_state,
      teacher_meta,
      updated_at,
      teacher_updated_at
    )
    values (
      v_profile_id,
      coalesce(v_profile_school_id, target_school_id),
      lower(trim(v_profile_email)),
      jsonb_build_object(
        'profile', v_student_profile,
        'submissions', v_student_subs,
        'assessmentAttempts', v_student_attempts
      ),
      v_teacher_meta,
      now(),
      case when v_teacher_meta <> '{}'::jsonb then now() else null end
    )
    on conflict (user_id) do nothing;

    if found then
      v_migrated := v_migrated + 1;
    end if;
  end loop;

  select coalesce(jsonb_agg(sch_elem - 'geminiApiKey'), '[]'::jsonb)
    into v_shared_schools
  from jsonb_array_elements(coalesce(v_state->'schools', '[]'::jsonb)) sch_elem;

  select coalesce(jsonb_agg(asg_elem), '[]'::jsonb)
    into v_shared_assignments
  from jsonb_array_elements(coalesce(v_state->'assignments', '[]'::jsonb)) asg_elem
  where nullif(coalesce(asg_elem->>'studentId', ''), '') is null;

  select coalesce(jsonb_agg(ls_elem - 'attendance' - 'participationScore'), '[]'::jsonb)
    into v_shared_live_sessions
  from jsonb_array_elements(coalesce(v_state->'liveSessions', '[]'::jsonb)) ls_elem;

  select coalesce(
    jsonb_agg(
      jsonb_strip_nulls(jsonb_build_object(
        'id', t_elem->'id',
        'schoolId', t_elem->'schoolId',
        'name', t_elem->'name',
        'teacherDisplayName', t_elem->'teacherDisplayName',
        'avatarColor', t_elem->'avatarColor',
        'teacherInviteCode', t_elem->'teacherInviteCode',
        'role', 'teacher'
      ))
    ),
    '[]'::jsonb
  )
    into v_teachers_dir
  from jsonb_array_elements(coalesce(v_state->'users', '[]'::jsonb)) t_elem
  where t_elem->>'role' = 'teacher';

  v_shared_state := jsonb_build_object(
    'schoolName', coalesce(v_state->>'schoolName', 'FluentBridge Academy'),
    'schools', v_shared_schools,
    'teacherName', coalesce(v_state->>'teacherName', 'Professor'),
    'classes', coalesce(v_state->'classes', '[]'::jsonb),
    'customTopics', coalesce(v_state->'customTopics', '[]'::jsonb),
    'assignments', v_shared_assignments,
    'liveSessions', v_shared_live_sessions,
    'schoolNotices', coalesce(v_state->'schoolNotices', '[]'::jsonb),
    'customAssessments', coalesce(v_state->'customAssessments', '[]'::jsonb),
    'teachersDirectory', v_teachers_dir,
    'deletedClassIds', coalesce(v_state->'deletedClassIds', '[]'::jsonb),
    'deletedTopicIds', coalesce(v_state->'deletedTopicIds', '[]'::jsonb),
    'deletedAssignmentIds', coalesce(v_state->'deletedAssignmentIds', '[]'::jsonb),
    'deletedLiveSessionIds', coalesce(v_state->'deletedLiveSessionIds', '[]'::jsonb)
  );

  insert into public.fb_school_shared_state (school_id, state, updated_at)
  values (target_school_id, v_shared_state, now())
  on conflict (school_id) do nothing;

  v_shared_migrated := found;

  return jsonb_build_object(
    'ok', true,
    'migratedUsers', v_migrated,
    'orphanEmails', to_jsonb(v_orphans),
    'sharedMigrated', v_shared_migrated
  );
end;
$$;

revoke all on function public.migrate_legacy_school_snapshot_to_isolated(text, text) from public, anon, authenticated;

create or replace function public.verify_isolated_state_migration(
  legacy_slug text default 'fluentbridge-main',
  target_school_id text default 'school-fluentbridge-main'
)
returns jsonb
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  v_state jsonb;
  v_shared jsonb;
  v_legacy_users integer := 0;
  v_new_users integer := 0;
  v_legacy_xp numeric := 0;
  v_new_xp numeric := 0;
  v_legacy_subs integer := 0;
  v_new_subs integer := 0;
  v_legacy_reviewed integer := 0;
  v_new_reviewed integer := 0;
  v_legacy_attempts integer := 0;
  v_new_attempts integer := 0;
begin
  if auth.uid() is not null
     and coalesce(auth.role(), '') <> 'service_role'
     and not public.is_master_admin() then
    raise exception 'Forbidden: verification requires service_role or master admin'
      using errcode = '42501';
  end if;

  select s.state into v_state
  from public.fb_school_state s
  where s.school_slug = legacy_slug
  limit 1;

  select sh.state into v_shared
  from public.fb_school_shared_state sh
  where sh.school_id = target_school_id
  limit 1;

  if v_state is null then
    return jsonb_build_object('ok', false, 'error', 'legacy_snapshot_missing');
  end if;

  select count(*), coalesce(sum(coalesce((u->>'xp')::numeric, 0)), 0)
    into v_legacy_users, v_legacy_xp
  from jsonb_array_elements(coalesce(v_state->'users', '[]'::jsonb)) u;

  select count(*), coalesce(sum(coalesce((us.student_state->'profile'->>'xp')::numeric, 0)), 0)
    into v_new_users, v_new_xp
  from public.fb_user_state us
  where us.school_id = target_school_id;

  select
    count(*),
    count(*) filter (where sub->>'status' = 'reviewed')
    into v_legacy_subs, v_legacy_reviewed
  from jsonb_array_elements(coalesce(v_state->'submissions', '[]'::jsonb)) sub;

  select
    coalesce(sum(jsonb_array_length(coalesce(us.student_state->'submissions', '[]'::jsonb))), 0),
    coalesce(sum((select count(*) from jsonb_object_keys(coalesce(us.teacher_meta->'gradedSubmissions', '{}'::jsonb)))), 0)
    into v_new_subs, v_new_reviewed
  from public.fb_user_state us
  where us.school_id = target_school_id;

  v_legacy_attempts := jsonb_array_length(coalesce(v_state->'assessmentAttempts', '[]'::jsonb));
  select coalesce(sum(jsonb_array_length(coalesce(us.student_state->'assessmentAttempts', '[]'::jsonb))), 0)
    into v_new_attempts
  from public.fb_user_state us
  where us.school_id = target_school_id;

  return jsonb_build_object(
    'ok', (
      v_legacy_users = v_new_users
      and v_legacy_xp = v_new_xp
      and v_legacy_subs = v_new_subs
      and v_legacy_reviewed = v_new_reviewed
      and v_legacy_attempts = v_new_attempts
      and v_shared is not null
    ),
    'legacyUsers', v_legacy_users,
    'newUsers', v_new_users,
    'legacyXp', v_legacy_xp,
    'newXp', v_new_xp,
    'legacySubmissions', v_legacy_subs,
    'newSubmissions', v_new_subs,
    'legacyReviewed', v_legacy_reviewed,
    'newReviewed', v_new_reviewed,
    'legacyAttempts', v_legacy_attempts,
    'newAttempts', v_new_attempts,
    'legacyClasses', jsonb_array_length(coalesce(v_state->'classes', '[]'::jsonb)),
    'newClasses', jsonb_array_length(coalesce(v_shared->'classes', '[]'::jsonb)),
    'sharedExists', v_shared is not null
  );
end;
$$;

revoke all on function public.verify_isolated_state_migration(text, text) from public, anon, authenticated;

-- Execução idempotente da migração (não apaga nem modifica fb_school_state)
select public.migrate_legacy_school_snapshot_to_isolated();

-- 21.7 Fechamento definitivo do snapshot legado fb_school_state (só staff/admin).
-- ATENÇÃO EM PRODUÇÃO: executar este bloco SOMENTE após confirmar
-- verify_isolated_state_migration() = ok e publicar v26.2.0.
-- A coluna profiles.cloud_sync_member é mantida (legada/depreciada), mas não
-- concede mais acesso ao blob escolar compartilhado.
create or replace function public.can_access_school_snapshot(target_slug text)
returns boolean
language sql
security definer
set search_path = public, pg_temp
stable
as $$
  select auth.uid() is not null
    and (
      public.is_master_admin()
      or exists (
        select 1
        from public.profiles p
        where p.id = auth.uid()
          and coalesce(p.blocked, false) = false
          and p.school_id = case
            when target_slug = 'fluentbridge-main' then 'school-fluentbridge-main'
            when target_slug like 'school:%' then substring(target_slug from 8)
            else null
          end
          and (
            p.role = 'teacher'
            or coalesce(p.is_school_admin, false) = true
          )
      )
    );
$$;

revoke all on function public.can_access_school_snapshot(text) from public, anon;
grant execute on function public.can_access_school_snapshot(text) to authenticated;

-- ============================================================================
-- SEÇÃO 22 (v26.3.0): RANKING OPT-IN ANONIMIZADO DA ESCOLA (LIGAS)
-- ============================================================================
-- Objetivo:
--   * Permitir que alunos participem das Ligas semanais da própria escola
--     SEM expor e-mail, UUID ou dados de quem não optou por participar.
--   * RPC SECURITY DEFINER estritamente escopada à escola ativa do chamador.

-- 22.1 Preferências de opt-in no perfil (colunas não-privilegiadas; aluno pode atualizar as próprias)
alter table public.profiles
  add column if not exists league_opt_in boolean not null default false;
alter table public.profiles
  add column if not exists league_display_name text;

alter table public.profiles
  drop constraint if exists profiles_league_display_name_len_check;
alter table public.profiles
  add constraint profiles_league_display_name_len_check
  check (league_display_name is null or char_length(trim(league_display_name)) <= 40);

-- 22.2 RPC de ranking anonimizado (zero e-mail, zero UUID de terceiros, zero opt-out, cast seguro AUD-P1-06)
create or replace function public.get_anonymized_league_rankings(
  target_language text default null
)
returns table (
  rank_pos integer,
  display_alias text,
  avatar_color text,
  xp integer,
  streak_days integer,
  is_self boolean
)
language sql
stable
security definer
set search_path = public, pg_temp
as $$
  with ctx as (
    select
      auth.uid() as uid,
      public.current_user_school_id_strict() as school_id,
      to_char((now() at time zone 'utc')::date, 'IYYY-"W"IW') as week_key
  ),
  ranked as (
    select
      p.id,
      case
        when p.id = ctx.uid then coalesce(nullif(btrim(p.league_display_name), ''), nullif(btrim(p.full_name), ''), 'Você')
        when nullif(btrim(p.league_display_name), '') is not null then left(btrim(p.league_display_name), 40)
        else 'Estudante #' || upper(substr(md5(p.id::text || ':' || ctx.school_id), 1, 4))
      end as display_alias,
      coalesce(nullif(btrim(us.student_state->'profile'->>'avatarColor'), ''), '#2563EB') as avatar_color,
      case
        when nullif(btrim(target_language), '') is not null
          and (us.student_state->'profile'->>'weeklyXpWeekKey') = ctx.week_key
          and coalesce(us.student_state->'profile'->'weeklyXpByLanguage'->>target_language, '') ~ '^[0-9]{1,7}$'
          then (us.student_state->'profile'->'weeklyXpByLanguage'->>target_language)::integer
        when nullif(btrim(target_language), '') is not null
          then 0
        when coalesce(us.student_state->'profile'->>'xp', '') ~ '^[0-9]{1,7}$'
          then (us.student_state->'profile'->>'xp')::integer
        else 0
      end as xp,
      case
        when coalesce(us.student_state->'profile'->>'streakDays', '') ~ '^[0-9]{1,5}$'
          then (us.student_state->'profile'->>'streakDays')::integer
        else 0
      end as streak_days,
      (p.id = ctx.uid) as is_self
    from ctx
    join public.profiles as p
      on p.school_id = ctx.school_id
    left join public.fb_user_state as us
      on us.user_id = p.id
    where ctx.uid is not null
      and ctx.school_id is not null
      and coalesce(p.blocked, false) = false
      and (coalesce(p.league_opt_in, false) = true or p.id = ctx.uid)
  )
  select
    row_number() over (order by r.xp desc, r.streak_days desc, r.is_self desc)::integer as rank_pos,
    r.display_alias,
    r.avatar_color,
    r.xp,
    r.streak_days,
    r.is_self
  from ranked as r
  order by r.xp desc, r.streak_days desc, r.is_self desc
  limit 50;
$$;

revoke all on function public.get_anonymized_league_rankings(text) from public, anon;
grant execute on function public.get_anonymized_league_rankings(text) to authenticated;

-- ============================================================================
-- 23. Hardening Pós-Auditoria Global (2026-12-29) — AUD-P0-01/02/03, P1-06, P1-09
--     Totalmente aditiva e idempotente (não remove dados nem colunas).
-- ============================================================================

-- 23.1 Helpers estritos (sem fallback para escola padrão e respeitando blocked = false)
create or replace function public.is_teacher()
returns boolean
language sql
stable
security definer
set search_path = public, pg_temp
as $$
  select exists (
    select 1
    from public.profiles
    where id = auth.uid()
      and role in ('teacher', 'admin')
      and coalesce(blocked, false) = false
  );
$$;

create or replace function public.current_user_school_id()
returns text
language sql
stable
security definer
set search_path = public, pg_temp
as $$
  select public.current_user_school_id_strict();
$$;

create or replace function public.teaches_student(target_student_id uuid)
returns boolean
language sql
stable
security definer
set search_path = public, pg_temp
as $$
  select exists (
    select 1
    from public.profiles as me
    where me.id = auth.uid()
      and coalesce(me.blocked, false) = false
      and (
        public.is_master_admin()
        or (
          me.role in ('teacher', 'admin')
          and (
            exists (
              select 1
              from public.class_members as cm
              join public.classes as c on c.id = cm.class_id
              where cm.student_id = target_student_id
                and (c.teacher_id = auth.uid() or (coalesce(me.is_school_admin, false) and c.school_id = me.school_id))
            )
            or (
              coalesce(me.is_school_admin, false)
              and exists (
                select 1
                from public.profiles as st
                where st.id = target_student_id
                  and st.school_id = me.school_id
              )
            )
          )
        )
      )
  );
$$;

-- 23.2 AUD-P0-02: Bloqueio de colunas confidenciais em public.schools para alunos
revoke select on table public.schools from authenticated;
grant select (
  id,
  slug,
  name,
  primary_color,
  logo_url,
  status,
  coordinator_signature_name,
  coordinator_title,
  curriculum_gate_mode,
  national_league_opt_in,
  created_at
) on table public.schools to authenticated;

create or replace function public.get_school_staff_config(target_school_id text)
returns jsonb
language sql
stable
security definer
set search_path = public, pg_temp
as $$
  select case
    when public.is_master_admin() or public.is_school_staff(target_school_id) then (
      select jsonb_build_object(
        'id', s.id,
        'slug', s.slug,
        'name', s.name,
        'owner_email', s.owner_email,
        'invite_code', s.invite_code,
        'sso_config', s.sso_config,
        'lti_config', s.lti_config,
        'billing_automation', s.billing_automation,
        'has_gemini_api_key', (s.gemini_api_key is not null and btrim(s.gemini_api_key) <> '')
      )
      from public.schools as s
      where s.id = target_school_id
    )
    else null
  end;
$$;

revoke all on function public.get_school_staff_config(text) from public, anon;
grant execute on function public.get_school_staff_config(text) to authenticated;

-- 23.3 AUD-P0-03 & AUD-P0-01: Fechamento multi-tenant de policies legadas e certificados
drop policy if exists "live_sessions_read" on public.live_sessions;
drop policy if exists "live_sessions_manage" on public.live_sessions;
drop policy if exists "live_sessions_staff_manage" on public.live_sessions;
create policy "live_sessions_staff_manage" on public.live_sessions
  for all to authenticated
  using (public.is_master_admin() or public.is_school_staff(school_id))
  with check (public.is_master_admin() or public.is_school_staff(school_id));

drop policy if exists "assignments_teacher_manage" on public.assignments;
drop policy if exists "assignments_school_student_read" on public.assignments;
drop policy if exists "assignments_school_staff_manage" on public.assignments;
create policy "assignments_school_student_read" on public.assignments
  for select to authenticated
  using (public.is_master_admin() or public.is_active_school_user(school_id));
create policy "assignments_school_staff_manage" on public.assignments
  for all to authenticated
  using (public.is_master_admin() or public.is_school_staff(school_id))
  with check (public.is_master_admin() or public.is_school_staff(school_id));

drop policy if exists "certificates_read" on public.certificates;
drop policy if exists "certificates_insert" on public.certificates;
drop policy if exists "certificates_school_read" on public.certificates;
drop policy if exists "certificates_staff_insert" on public.certificates;
create policy "certificates_school_read" on public.certificates
  for select to authenticated
  using (
    student_id = auth.uid()
    or public.is_master_admin()
    or public.teaches_student(student_id)
  );
create policy "certificates_staff_insert" on public.certificates
  for insert to authenticated
  with check (
    public.is_master_admin()
    or public.teaches_student(student_id)
  );

drop policy if exists "certificate_verifications_auth_write" on public.certificate_verifications;
drop policy if exists "certificate_verifications_staff_write" on public.certificate_verifications;
create policy "certificate_verifications_staff_write" on public.certificate_verifications
  for insert to authenticated
  with check (
    public.is_master_admin()
    or (school_id is not null and public.is_school_staff(school_id))
  );

drop policy if exists "class_members_read" on public.class_members;
drop policy if exists "class_members_insert_self" on public.class_members;
drop policy if exists "class_members_school_read" on public.class_members;
drop policy if exists "class_members_school_insert" on public.class_members;
create policy "class_members_school_read" on public.class_members
  for select to authenticated
  using (
    student_id = auth.uid()
    or public.is_master_admin()
    or exists (
      select 1
      from public.classes as c
      where c.id = class_members.class_id
        and public.is_school_staff(c.school_id)
    )
  );
create policy "class_members_school_insert" on public.class_members
  for insert to authenticated
  with check (
    public.is_master_admin()
    or (
      student_id = auth.uid()
      and exists (
        select 1
        from public.classes as c
        where c.id = class_members.class_id
          and c.school_id = public.current_user_school_id_strict()
      )
    )
    or exists (
      select 1
      from public.classes as c
      where c.id = class_members.class_id
        and public.is_school_staff(c.school_id)
    )
  );

drop policy if exists "error_telemetry_teacher_read" on public.error_telemetry;
drop policy if exists "error_telemetry_insert" on public.error_telemetry;
drop policy if exists "error_telemetry_admin_read" on public.error_telemetry;
drop policy if exists "error_telemetry_self_insert" on public.error_telemetry;
create policy "error_telemetry_admin_read" on public.error_telemetry
  for select to authenticated
  using (public.is_master_admin());
create policy "error_telemetry_self_insert" on public.error_telemetry
  for insert to authenticated
  with check (user_id is null or user_id = auth.uid());

drop policy if exists "lti_launches_insert" on public.lti_launches;
create policy "lti_launches_insert" on public.lti_launches
  for insert to authenticated
  with check (
    public.is_master_admin()
    or (
      user_id = auth.uid()
      and school_id = public.current_user_school_id_strict()
    )
  );

drop policy if exists "oral_proctoring_audits_insert" on public.oral_proctoring_audits;
create policy "oral_proctoring_audits_insert" on public.oral_proctoring_audits
  for insert to authenticated
  with check (
    public.is_master_admin()
    or (
      student_id = auth.uid()
      and school_id = public.current_user_school_id_strict()
    )
  );

drop policy if exists "speaking_audio_read_own_or_teacher" on storage.objects;
create policy "speaking_audio_read_own_or_teacher" on storage.objects
  for select to authenticated
  using (
    bucket_id = 'speaking-audios'
    and (
      (storage.foldername(name))[1] = auth.uid()::text
      or public.is_master_admin()
      or (
        (storage.foldername(name))[1] ~ '^[0-9a-fA-F-]{36}$'
        and public.teaches_student(((storage.foldername(name))[1])::uuid)
      )
    )
  );

drop policy if exists "fb_audio_read_own_or_teacher" on storage.objects;
create policy "fb_audio_read_own_or_teacher" on storage.objects
  for select to authenticated
  using (
    bucket_id = 'fb-audio'
    and (
      (storage.foldername(name))[1] = auth.uid()::text
      or public.is_master_admin()
      or (
        (storage.foldername(name))[1] ~ '^[0-9a-fA-F-]{36}$'
        and public.teaches_student(((storage.foldername(name))[1])::uuid)
      )
    )
  );

-- 23.4 AUD-P1-06: Cast seguro e fim do vazamento de XP vitalício aplicados na definição canônica única da Seção 22.2 acima.

-- 23.5 AUD-P1-09: Exclusão LGPD completa + limpeza de áudio cobrindo ambos os buckets (60 dias)
create or replace function public.delete_my_account_data()
returns void
language plpgsql
security definer
set search_path = public, storage, pg_temp
as $$
declare
  uid uuid := auth.uid();
  uemail text;
begin
  if uid is null then
    raise exception 'Authentication required';
  end if;

  select lower(trim(email)) into uemail from public.profiles where id = uid;

  delete from storage.objects
    where bucket_id in ('fb-audio', 'speaking-audios')
      and (storage.foldername(name))[1] = uid::text;
  delete from public.submissions where student_id = uid;
  delete from public.student_progress where user_id = uid;
  delete from public.class_members where student_id = uid;
  delete from public.certificates where student_id = uid;
  update public.certificate_verifications
    set student_name = 'Usuário removido',
        revoked = true
    where student_name is not null
      and exists (
        select 1 from public.profiles p
        where p.id = uid and lower(trim(p.full_name)) = lower(trim(certificate_verifications.student_name))
      );
  delete from public.live_sessions where student_id = uid;
  delete from public.vocab_progress where user_id = uid;
  delete from public.exam_attempts where student_id = uid;
  delete from public.assessment_attempts where student_id = uid;
  delete from public.oral_proctoring_audits where student_id = uid;
  delete from public.web_push_subscriptions where user_id = uid;
  delete from public.error_telemetry where user_id = uid;
  update public.community_posts set author_name = 'Usuário removido' where author_id = uid;
  update public.community_replies set author_name = 'Usuário removido' where author_id = uid;
  delete from public.lti_launches where user_id = uid;
  delete from public.subscriptions where user_id = uid;
  delete from public.user_quotas where user_id = uid;
  delete from public.fb_user_state where user_id = uid;
  delete from public.profiles where id = uid;

  if uemail is not null and uemail <> '' then
    delete from public.fb_user_state where lower(trim(user_email)) = uemail;
  end if;
end;
$$;

revoke all on function public.delete_my_account_data() from public, anon;
grant execute on function public.delete_my_account_data() to authenticated;

create or replace function public.cleanup_expired_speaking_audios(retention_days integer default 60)
returns integer
language plpgsql
security definer
set search_path = public, storage, pg_temp
as $$
declare
  removed_count integer := 0;
begin
  if coalesce(auth.role(), '') <> 'service_role' and not public.is_master_admin() then
    raise exception 'Forbidden: only service_role or master admin can execute cleanup_expired_speaking_audios'
      using errcode = '42501';
  end if;
  if retention_days is null or retention_days < 30 then
    raise exception 'Invalid retention_days: minimum allowed is 30 days'
      using errcode = '22023';
  end if;

  delete from storage.objects
  where bucket_id in ('fb-audio', 'speaking-audios')
    and created_at < (now() - make_interval(days => retention_days));

  get diagnostics removed_count = row_count;

  update public.submissions
  set audio_path = null,
      audio_archived = true,
      audio_expired_at = coalesce(audio_expired_at, now())
  where type = 'speaking'
    and coalesce(audio_archived, false) = false
    and created_at < (now() - make_interval(days => retention_days));

  return removed_count;
end;
$$;

revoke all on function public.cleanup_expired_speaking_audios(integer) from public, anon, authenticated;
grant execute on function public.cleanup_expired_speaking_audios(integer) to service_role;

-- 23.6 AUD-P2-09: Protege user_email em guard_fb_user_state_columns() contra alteração por aluno
create or replace function public.guard_fb_user_state_columns()
returns trigger
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  own_email text;
begin
  if auth.uid() is not null
     and coalesce(auth.role(), '') <> 'service_role'
     and not public.is_master_admin() then
    if tg_op = 'INSERT' then
      if not public.is_school_staff(new.school_id) then
        select lower(trim(email)) into own_email from public.profiles where id = auth.uid();
        if new.user_id is distinct from auth.uid()
           or new.school_id is distinct from public.current_user_school_id_strict()
           or (own_email is not null and lower(trim(coalesce(new.user_email, ''))) is distinct from own_email)
           or new.teacher_meta is distinct from '{}'::jsonb
           or new.teacher_updated_at is not null then
          raise exception 'Forbidden: student cannot set teacher_meta, email or foreign ownership'
            using errcode = '42501';
        end if;
      end if;
    elsif tg_op = 'UPDATE' then
      if not public.is_school_staff(old.school_id) then
        if new.user_id is distinct from old.user_id
           or new.school_id is distinct from old.school_id
           or new.user_email is distinct from old.user_email
           or new.teacher_meta is distinct from old.teacher_meta
           or new.teacher_updated_at is distinct from old.teacher_updated_at then
          raise exception 'Forbidden: student cannot modify teacher_meta, email or ownership'
            using errcode = '42501';
        end if;
      end if;
    end if;
  end if;
  return new;
end;
$$;
