/**
 * @file src/utils/cloudSync.ts
 * @description Fachada de sincronização com Supabase (snapshot escolar, tabelas relacionais, schema SQL e re-exportação de autenticação e storage de áudio).
 * @exports NATIVE_OAUTH_REDIRECT_URL, SUPABASE_SQL_SCHEMA, getSupabaseClient, getSupabaseAccessToken, testSupabaseConnection, mergePlatformStates, sanitizeStateForCloudSnapshot, uploadSpeakingAudioToCloud, resolveSubmissionAudioUrl (+14)
 */
import { getEffectiveSupabaseConfig } from '../config/appConfig';
import type { CloudConfig, PlatformState } from '../types/learning';
import { compactPlatformStateForStorage } from './storage';
import { mergePlatformStates } from './cloudSync/stateMerge';
import { getSupabaseClient } from './supabaseAuth';

export { mergePlatformStates };
export {
  NATIVE_OAUTH_REDIRECT_URL,
  type SupabaseAuthUserInfo,
  type OAuthRedirectError,
  type CloudAuthStatus,
  setActiveSupabaseConfig,
  getCloudAuthStatus,
  subscribeCloudAuthStatus,
  reportWorkerAuthRejected,
  hasKnownCloudSession,
  getSupabaseClient,
  getSupabaseAccessToken,
  parseOAuthRedirectError,
  clearOAuthErrorFromUrl,
  requestPasswordReset,
  updateSupabaseUserPassword,
  signInWithSupabaseEmail,
  signUpWithSupabaseEmail,
  signInWithSupabaseGoogle,
  handleNativeOAuthCallbackUrl,
  registerNativeOAuthListener,
  fetchCurrentSupabaseUser,
  subscribeSupabaseAuthChanges,
  signOutSupabase,
  deleteMyCloudAccount,
} from './supabaseAuth';
export {
  uploadSpeakingAudioToCloud,
  resolveSubmissionAudioUrl,
  resolveSubmissionAudioUrlAsync,
  deleteSpeakingAudiosFromCloud,
} from './cloudAudioStorage';

export const SUPABASE_SQL_SCHEMA = `-- Execute este SQL completo no SQL Editor do seu projeto Supabase
create table if not exists public.fb_school_state (
  school_slug text primary key,
  state jsonb not null,
  updated_at timestamptz not null default now()
);
alter table public.fb_school_state enable row level security;
drop policy if exists "Allow anon read write school state" on public.fb_school_state;
drop policy if exists "fb_school_state_authenticated_scoped" on public.fb_school_state;
create policy "fb_school_state_authenticated_scoped"
  on public.fb_school_state for all to authenticated using (auth.uid() is not null) with check (auth.uid() is not null);

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null,
  email text not null,
  role text not null check (role in ('teacher', 'student')) default 'student',
  active_language text not null default 'en' check (active_language in ('en','es','fr','it','de','ru','ja','zh')),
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

alter table public.profiles enable row level security;
alter table public.classes enable row level security;
alter table public.class_members enable row level security;
alter table public.student_progress enable row level security;
alter table public.custom_topics enable row level security;
alter table public.submissions enable row level security;
alter table public.certificates enable row level security;

create or replace function public.is_teacher()
returns boolean language sql security definer stable as $$
  select exists (select 1 from public.profiles where id = auth.uid() and role = 'teacher');
$$;

drop policy if exists "profiles_self_select" on public.profiles;
create policy "profiles_self_select" on public.profiles for select using (id = auth.uid() or public.is_teacher());
drop policy if exists "profiles_self_insert" on public.profiles;
create policy "profiles_self_insert" on public.profiles for insert with check (id = auth.uid());
drop policy if exists "profiles_self_update" on public.profiles;
create policy "profiles_self_update" on public.profiles for update using (id = auth.uid());

drop policy if exists "classes_read_all_auth" on public.classes;
create policy "classes_read_all_auth" on public.classes for select using (auth.uid() is not null);
drop policy if exists "classes_teacher_manage" on public.classes;
create policy "classes_teacher_manage" on public.classes for all using (teacher_id = auth.uid() and public.is_teacher()) with check (teacher_id = auth.uid() and public.is_teacher());

drop policy if exists "class_members_read" on public.class_members;
create policy "class_members_read" on public.class_members for select using (student_id = auth.uid() or public.is_teacher());
drop policy if exists "class_members_insert_self" on public.class_members;
create policy "class_members_insert_self" on public.class_members for insert with check (student_id = auth.uid() or public.is_teacher());

drop policy if exists "progress_self_rw" on public.student_progress;
create policy "progress_self_rw" on public.student_progress for all using (user_id = auth.uid()) with check (user_id = auth.uid());
drop policy if exists "progress_teacher_read" on public.student_progress;
create policy "progress_teacher_read" on public.student_progress for select using (public.is_teacher());

drop policy if exists "topics_read_all" on public.custom_topics;
create policy "topics_read_all" on public.custom_topics for select using (auth.uid() is not null);
drop policy if exists "topics_teacher_write" on public.custom_topics;
create policy "topics_teacher_write" on public.custom_topics for all using (teacher_id = auth.uid() and public.is_teacher()) with check (teacher_id = auth.uid() and public.is_teacher());

drop policy if exists "submissions_student_rw" on public.submissions;
create policy "submissions_student_rw" on public.submissions for select using (student_id = auth.uid() or public.is_teacher());
drop policy if exists "submissions_student_insert" on public.submissions;
create policy "submissions_student_insert" on public.submissions for insert with check (student_id = auth.uid());
drop policy if exists "submissions_teacher_grade" on public.submissions;
create policy "submissions_teacher_grade" on public.submissions for update using (public.is_teacher());

drop policy if exists "certificates_read" on public.certificates;
create policy "certificates_read" on public.certificates for select using (student_id = auth.uid() or public.is_teacher());
drop policy if exists "certificates_insert" on public.certificates;
create policy "certificates_insert" on public.certificates for insert with check (student_id = auth.uid() or public.is_teacher());

insert into storage.buckets (id, name, public) values ('speaking-audios', 'speaking-audios', false) on conflict (id) do nothing;
drop policy if exists "speaking_audio_upload_own" on storage.objects;
create policy "speaking_audio_upload_own" on storage.objects for insert to authenticated with check (bucket_id = 'speaking-audios' and (storage.foldername(name))[1] = auth.uid()::text);
drop policy if exists "speaking_audio_read_own_or_teacher" on storage.objects;
create policy "speaking_audio_read_own_or_teacher" on storage.objects for select to authenticated using (bucket_id = 'speaking-audios' and ((storage.foldername(name))[1] = auth.uid()::text or public.is_teacher()));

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

grant usage on schema public to anon, authenticated;
grant all on all tables in schema public to anon, authenticated;
grant all on all sequences in schema public to anon, authenticated;
alter default privileges in schema public grant all on tables to anon, authenticated;
`;

const DEFAULT_SLUG = 'fluentbridge-main';

function resolveSupabaseCredentials(
  urlOrConfig?: string | CloudConfig,
  explicitAnonKey?: string,
) {
  if (typeof urlOrConfig === 'string') {
    return getEffectiveSupabaseConfig({
      supabaseUrl: urlOrConfig,
      supabaseAnonKey: explicitAnonKey ?? '',
      geminiApiKey: '',
    });
  }
  return getEffectiveSupabaseConfig(urlOrConfig);
}

function formatSupabaseError(prefix: string, error: { code?: string; message: string }): string {
  if (error.code === '42501' || error.message.toLowerCase().includes('permission denied')) {
    return `${prefix}: permissão negada (42501). Execute no SQL Editor do Supabase: GRANT USAGE ON SCHEMA public TO anon, authenticated; GRANT ALL ON ALL TABLES IN SCHEMA public TO anon, authenticated;`;
  }
  return `${prefix}: ${error.message}`;
}

export async function testSupabaseConnection(
  url?: string,
  anonKey?: string,
): Promise<{ ok: boolean; message: string }> {
  const cfg = resolveSupabaseCredentials(url, anonKey);
  if (!cfg.url || !cfg.anonKey) {
    return {
      ok: false,
      message: 'Informe a URL do projeto e a Anon Key do Supabase.',
    };
  }
  try {
    const client = getSupabaseClient(cfg.url, cfg.anonKey);
    const { error } = await client
      .from('fb_school_state')
      .select('school_slug, updated_at')
      .limit(1);

    if (error) {
      return {
        ok: false,
        message: formatSupabaseError(
          'Erro no Supabase (confirme o SQL/permissões)',
          error,
        ),
      };
    }
    return {
      ok: true,
      message:
        cfg.source === 'embedded'
          ? 'Conexão confirmada via chaves fixas do app! Tabela fb_school_state pronta.'
          : 'Conexão confirmada! Tabela fb_school_state pronta para sincronizar.',
    };
  } catch (err) {
    return {
      ok: false,
      message:
        err instanceof Error
          ? `Falha de rede: ${err.message}`
          : 'Erro desconhecido ao conectar com o Supabase.',
    };
  }
}

/**
 * G05 — Sanitiza snapshot antes de enviar ao Supabase (`fb_school_state`):
 * remove `cloudConfig.geminiApiKey` e todo `schools[].geminiApiKey` para nunca expor chaves em JSON compartilhado.
 */
export function sanitizeStateForCloudSnapshot(
  state: PlatformState,
  nowIso: string = new Date().toISOString(),
): PlatformState {
  const compacted = compactPlatformStateForStorage(state);
  return {
    ...compacted,
    currentUserId: null,
    cloudConfig: {
      ...compacted.cloudConfig,
      geminiApiKey: '',
      lastSyncedAt: nowIso,
    },
    users: compacted.users.map((u) => ({
      ...u,
      password: '',
    })),
    schools: Array.isArray(compacted.schools)
      ? compacted.schools.map((school) => ({
          ...school,
          geminiApiKey: '',
          ...(school.ssoConfig
            ? {
                ssoConfig: {
                  ...school.ssoConfig,
                },
              }
            : {}),
        }))
      : compacted.schools,
  };
}

export async function pushStateToCloud(
  state: PlatformState,
): Promise<{
  ok: boolean;
  message: string;
  syncedAt?: string;
  code?: 'unconfigured' | 'prefetch_failed' | 'conflict' | 'write_failed';
}> {
  const cfg = getEffectiveSupabaseConfig(state.cloudConfig);
  if (!cfg.url || !cfg.anonKey) {
    return {
      ok: false,
      code: 'unconfigured',
      message: 'Configure a URL e a Anon Key do Supabase antes de enviar.',
    };
  }

  try {
    const client = getSupabaseClient(cfg.url, cfg.anonKey);
    const MAX_CAS_ATTEMPTS = 2;

    for (let attempt = 0; attempt < MAX_CAS_ATTEMPTS; attempt += 1) {
      const nowIso = new Date().toISOString();

      // DATA-NEW-02: Fail-closed no pre-fetch — nunca sobrescreve o snapshot remoto se a leitura falhar
      const { data: existingRow, error: prefetchError } = await client
        .from('fb_school_state')
        .select('state, updated_at')
        .eq('school_slug', DEFAULT_SLUG)
        .maybeSingle();

      if (prefetchError) {
        return {
          ok: false,
          code: 'prefetch_failed',
          message: formatSupabaseError(
            'Sincronização abortada (falha ao ler estado remoto para merge seguro)',
            prefetchError,
          ),
        };
      }

      const stateToSave: PlatformState = existingRow?.state
        ? mergePlatformStates(state, existingRow.state as Partial<PlatformState>, 'local')
        : state;
      const sanitizedState = sanitizeStateForCloudSnapshot(stateToSave, nowIso);

      if (existingRow) {
        const updateQuery = client
          .from('fb_school_state')
          .update({ state: sanitizedState, updated_at: nowIso })
          .eq('school_slug', DEFAULT_SLUG)
          .eq('updated_at', existingRow.updated_at)
          .select('updated_at');

        const { data: updatedRows, error: updateError } = await updateQuery;
        if (updateError) {
          return {
            ok: false,
            code: 'write_failed',
            message: formatSupabaseError('Erro ao salvar na nuvem', updateError),
          };
        }
        if (Array.isArray(updatedRows) && updatedRows.length > 0) {
          return {
            ok: true,
            message: 'Dados da escola, turmas e alunos sincronizados com a nuvem!',
            syncedAt: nowIso,
          };
        }
        // Concorrência detectada: outro dispositivo atualizou entre o select e o update; tenta re-merge 1x
        continue;
      }

      const { error: insertError } = await client.from('fb_school_state').insert({
        school_slug: DEFAULT_SLUG,
        state: sanitizedState,
        updated_at: nowIso,
      });
      if (!insertError) {
        return {
          ok: true,
          message: 'Dados da escola, turmas e alunos sincronizados com a nuvem!',
          syncedAt: nowIso,
        };
      }
      if (insertError.code === '23505') {
        // Inserção concorrente na mesma linha: re-fetch + merge + CAS update
        continue;
      }
      return {
        ok: false,
        code: 'write_failed',
        message: formatSupabaseError('Erro ao salvar na nuvem', insertError),
      };
    }

    return {
      ok: false,
      code: 'conflict',
      message:
        'Conflito de concorrência detectado na nuvem. Recarregue ou tente novamente sem sobrescrever alterações recentes.',
    };
  } catch (err) {
    return {
      ok: false,
      code: 'prefetch_failed',
      message:
        err instanceof Error ? err.message : 'Erro inesperado ao enviar para o Supabase.',
    };
  }
}

export async function pullStateFromCloud(
  url?: string,
  anonKey?: string,
): Promise<{ ok: boolean; message: string; state?: Partial<PlatformState> }> {
  const cfg = resolveSupabaseCredentials(url, anonKey);
  if (!cfg.url || !cfg.anonKey) {
    return {
      ok: false,
      message: 'Configure a URL e a Anon Key do Supabase antes de baixar.',
    };
  }

  try {
    const client = getSupabaseClient(cfg.url, cfg.anonKey);
    const { data, error } = await client
      .from('fb_school_state')
      .select('state, updated_at')
      .eq('school_slug', DEFAULT_SLUG)
      .maybeSingle();

    if (error) {
      return { ok: false, message: formatSupabaseError('Erro ao baixar da nuvem', error) };
    }
    if (!data || !data.state) {
      return {
        ok: false,
        message: 'Nenhum snapshot encontrado na nuvem ainda. Clique em "Enviar para Nuvem" primeiro.',
      };
    }

    return {
      ok: true,
      message: 'Dados baixados da nuvem com sucesso!',
      state: data.state as Partial<PlatformState>,
    };
  } catch (err) {
    return {
      ok: false,
      message:
        err instanceof Error ? err.message : 'Erro inesperado ao baixar do Supabase.',
    };
  }
}

/**
 * Fase 10: Sincroniza progressivamente tabelas relacionais (profiles & student_progress)
 * quando há sessão JWT autenticada no Supabase, sem quebrar o fallback offline/JSONB.
 */
export async function syncRelationalTablesBestEffort(
  state: PlatformState,
  supabaseUrl?: string,
  supabaseAnonKey?: string,
): Promise<void> {
  const cfg = getEffectiveSupabaseConfig({
    supabaseUrl: supabaseUrl ?? '',
    supabaseAnonKey: supabaseAnonKey ?? '',
    geminiApiKey: '',
  });
  if (!cfg.url || !cfg.anonKey) return;

  try {
    const client = getSupabaseClient(cfg.url, cfg.anonKey);
    const { data: sessionData } = await client.auth.getSession();
    const authUser = sessionData.session?.user;
    if (!authUser?.id || !authUser.email) return;

    const localUser = state.users.find(
      (u) => u.email.toLowerCase() === authUser.email?.toLowerCase(),
    );
    if (!localUser) return;

    await client.from('profiles').upsert({
      id: authUser.id,
      full_name: localUser.name,
      email: localUser.email,
      role: localUser.role,
      active_language: localUser.activeLanguage ?? 'en',
      dialect_by_language: localUser.dialectByLanguage ?? {
        en: 'en-US',
        es: 'es-ES',
        fr: 'fr-FR',
        it: 'it-IT',
        de: 'de-DE',
        ru: 'ru-RU',
        ja: 'ja-JP',
        zh: 'zh-CN',
      },
      enrollment_type: localUser.enrollmentType ?? 'independent',
      teacher_invite_code: localUser.teacherInviteCode ?? null,
      unlinked_notice_pending: Boolean(localUser.unlinkedNoticePending),
      unlinked_by_teacher_name: localUser.unlinkedByTeacherName ?? null,
      blocked: Boolean(localUser.blocked),
      blocked_reason: localUser.blockedReason ?? null,
    });

    await client.from('student_progress').upsert({
      user_id: authUser.id,
      language_code: localUser.activeLanguage ?? 'en',
      xp: localUser.xp ?? 0,
      streak_days: localUser.streakDays ?? 1,
      daily_goal_minutes: localUser.dailyGoalMinutes ?? 15,
      today_minutes: localUser.todayMinutes ?? 0,
      recommended_level: localUser.recommendedLevel ?? null,
      completed_topic_ids: localUser.completedTopicIds ?? [],
      skill_scores: localUser.skillScores,
      daily_quests: localUser.dailyQuests,
      updated_at: new Date().toISOString(),
    });
  } catch {
    // Non-blocking best-effort relational sync
  }
}
