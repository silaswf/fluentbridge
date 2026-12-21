-- @file supabase/migrations/20261221_section19_security_hardening.sql
-- Migration standalone idempotente da Seção 19 (19.1–19.8): hardening RLS/RPC, fb_school_state sem anon,
-- proteção de colunas privilegiadas, cleanup_expired_speaking_audios restrita, DELETE em fb-audio e remoção de policies legadas USING (true).
-- Execute no SQL Editor do Supabase em uma única execução transacional.

begin;

-- 19.1 SEG-NEW-02: Fecha public.fb_school_state para anon e escopa por escola autenticada
revoke all on table public.fb_school_state from anon;
drop policy if exists "Allow anon read write school state" on public.fb_school_state;
drop policy if exists "Authenticated read write school state" on public.fb_school_state;
drop policy if exists "fb_school_state_authenticated_scoped" on public.fb_school_state;

create policy "fb_school_state_authenticated_scoped"
  on public.fb_school_state
  for all
  to authenticated
  using (
    auth.uid() is not null
    and (
      public.is_master_admin()
      or school_slug = 'school:' || public.current_user_school_id()
      or school_slug = 'fluentbridge-main'
    )
  )
  with check (
    auth.uid() is not null
    and (
      public.is_master_admin()
      or school_slug = 'school:' || public.current_user_school_id()
      or school_slug = 'fluentbridge-main'
    )
  );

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

-- 19.3 SEG-NEW-03: Impede escalação de role no signup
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
  if coalesce(auth.role(), '') <> 'service_role' and not public.is_master_admin() then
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

commit;
