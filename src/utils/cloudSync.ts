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

/**
 * Aviso (sem SQL executável) exibido/copiado pela tela de configurações da
 * escola. O schema antigo embutido aqui foi removido de propósito: ele
 * reabria o snapshot `fb_school_state` para qualquer usuário autenticado e
 * concedia privilégios amplos a `anon`/`authenticated`, desfazendo o
 * fechamento fail-closed de `supabase_schema.sql` (Seções 6 e 20). A fonte
 * única da verdade é o arquivo versionado `supabase_schema.sql` do
 * repositório — aplique-o inteiro, até a Seção 20, no SQL Editor.
 * Compatibilidade: o export mantém nome e tipo (string) para o consumidor
 * existente (SchoolSettingsTab, botão "Copiar SQL Supabase"); o conteúdo
 * copiado agora é só comentários SQL, ou seja, colar no SQL Editor é no-op
 * seguro em vez de reabrir permissões.
 */
export const SUPABASE_SQL_SCHEMA = `-- FluentBridge: nao execute SQL antigo embutido no app.
-- Aplique o arquivo versionado supabase_schema.sql (repositorio do
-- FluentBridge), inteiro e na ordem, ate a Secao 20, no SQL Editor do
-- seu projeto Supabase. Ele e a fonte unica da verdade do schema.
--
-- Desenho atual (fail-closed):
--   * O snapshot fb_school_state so e acessivel a membros explicitos da
--     escola (teacher, school admin ou profiles.cloud_sync_member = true),
--     via public.can_access_school_snapshot(school_slug). Estar apenas
--     autenticado (auto-cadastro) NAO libera o snapshot.
--   * Conta nova nasce sem acesso ao snapshot ate ser aprovada: um admin
--     aprova o membro (cloud_sync_member) pelo SQL Editor/service_role,
--     conforme o passo manual documentado na Secao 20 do schema.
--   * anon nao recebe privilegio de tabela (excecao pontual: SELECT em
--     certificate_verifications); authenticated recebe so DML filtrado
--     por RLS, sem DELETE no snapshot; privilegios padrao amplos sao
--     revogados para tabela nova nascer fechada.
--
-- Nunca "corrija" erro 42501 concedendo privilegios amplos (ALL) a
-- anon/authenticated: isso expoe o estado inteiro da escola. Se o app
-- acusar permissao negada, reaplique o supabase_schema.sql versionado e
-- confirme a aprovacao do membro (cloud_sync_member) da conta.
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
    return `${prefix}: permissão negada (42501). Aplique o arquivo versionado supabase_schema.sql (inteiro, até a Seção 20) no SQL Editor do Supabase e confirme que esta conta é membro aprovado da escola (teacher, school admin ou profiles.cloud_sync_member = true). Não conceda privilégios amplos (ALL) a anon/authenticated: isso reabre o snapshot da escola.`;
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
