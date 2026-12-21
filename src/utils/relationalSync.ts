/**
 * @file src/utils/relationalSync.ts
 * @description Sincronização relacional híbrida no Supabase (profiles, student_progress, submissions, certificates) com verificação RLS.
 * @exports SecurityAuditStatus, syncRelationalFullState, syncRelationalSchoolCollections, pullRelationalPrimaryState, getSecurityAuditStatus, syncCommunityPostToCloud, syncCommunityReplyToCloud, syncLiveSessionToCloud, subscribeCommunityRealtime
 */
import type { SupabaseClient } from '@supabase/supabase-js';
import { getEffectiveSupabaseConfig } from '../config/appConfig';
import type {
  CloudConfig,
  CommunityPost,
  CommunityReply,
  LiveSessionRecord,
  PlatformState,
} from '../types/learning';
import { getSupabaseClient } from './cloudSync';

export interface SecurityAuditStatus {
  cloudConfigured: boolean;
  authenticated: boolean;
  userEmail?: string;
  userId?: string;
  relationalReady: boolean;
}

/**
 * Sincroniza progresso completo (profiles, student_progress com mistake_bank/topic_step_progress/learned_vocab_ids,
 * submissions e certificates) quando há sessão JWT ativa no Supabase Auth, sem quebrar o fallback offline/local.
 */
export async function syncRelationalFullState(
  state: PlatformState,
  supabaseUrl?: string,
  supabaseAnonKey?: string,
): Promise<{ ok: boolean; syncedTables: string[] }> {
  const cfg = getEffectiveSupabaseConfig({
    supabaseUrl: supabaseUrl ?? '',
    supabaseAnonKey: supabaseAnonKey ?? '',
    geminiApiKey: '',
  });
  if (!cfg.url || !cfg.anonKey) {
    return { ok: false, syncedTables: [] };
  }

  const syncedTables: string[] = [];
  try {
    const client: SupabaseClient = getSupabaseClient(cfg.url, cfg.anonKey);
    const { data: sessionData } = await client.auth.getSession();
    const authUser = sessionData.session?.user;
    if (!authUser?.id || !authUser.email) {
      return { ok: false, syncedTables: [] };
    }

    const localUser = state.users.find(
      (u) => u.email.toLowerCase() === authUser.email?.toLowerCase(),
    );
    if (!localUser) {
      return { ok: false, syncedTables: [] };
    }

    const { error: profErr } = await client.from('profiles').upsert({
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
        ar: 'ar-SA',
        nl: 'nl-NL',
        af: 'af-ZA',
        sv: 'sv-SE',
        tr: 'tr-TR',
        he: 'he-IL',
        nb: 'nb-NO',
        da: 'da-DK',
        pt: 'pt-BR',
      },
      enrollment_type: localUser.enrollmentType ?? 'independent',
      teacher_invite_code: localUser.teacherInviteCode ?? null,
      unlinked_notice_pending: Boolean(localUser.unlinkedNoticePending),
      unlinked_by_teacher_name: localUser.unlinkedByTeacherName ?? null,
      blocked: Boolean(localUser.blocked),
      blocked_reason: localUser.blockedReason ?? null,
    });
    if (!profErr) syncedTables.push('profiles');

    const baseProgressRow = {
      user_id: authUser.id,
      language_code: localUser.activeLanguage ?? 'en',
      xp: localUser.xp ?? 0,
      streak_days: localUser.streakDays ?? 1,
      daily_goal_minutes: localUser.dailyGoalMinutes ?? 15,
      today_minutes: localUser.todayMinutes ?? 0,
      recommended_level: localUser.recommendedLevel ?? null,
      recommended_level_by_language: localUser.recommendedLevelByLanguage ?? {},
      completed_topic_ids: localUser.completedTopicIds ?? [],
      topic_step_progress: localUser.topicStepProgress ?? {},
      learned_vocab_ids: localUser.learnedVocabIds ?? [],
      mistake_bank: (localUser.mistakeBank ?? []).slice(0, 150),
      skill_scores: localUser.skillScores,
      daily_quests: localUser.dailyQuests,
      updated_at: new Date().toISOString(),
    };
    let { error: progErr } = await client.from('student_progress').upsert({
      ...baseProgressRow,
      curriculum_schema_version: localUser.curriculumSchemaVersion ?? 3,
      mastery_by_concept: localUser.masteryByConcept ?? {},
      checkpoint_results: localUser.checkpointResults ?? {},
      placement_skipped_topic_ids: localUser.placementSkippedTopicIds ?? [],
      lesson_attempt_log: localUser.lessonAttemptLog ?? {},
    });
    // Fallback compatível caso o projeto Supabase ainda não tenha rodado a Seção 18 (v25.0.0)
    if (progErr && /column|schema cache/i.test(`${progErr.message ?? ''} ${progErr.details ?? ''}`)) {
      const retry = await client.from('student_progress').upsert(baseProgressRow);
      progErr = retry.error;
    }
    if (!progErr) syncedTables.push('student_progress');

    const userCerts = localUser.issuedCertificates ?? [];
    if (userCerts.length > 0) {
      const certRows = userCerts.map((c) => ({
        id: c.id,
        student_id: authUser.id,
        language_code: c.languageCode ?? 'en',
        level: c.level,
        verification_code: c.verificationCode,
        issued_by: c.issuedBy,
        avg_score: c.avgScore,
        total_hours: c.totalHours,
        skill_scores: c.skillScores,
      }));
      const { error: certErr } = await client
        .from('certificates')
        .upsert(certRows, { onConflict: 'id' });
      if (!certErr) syncedTables.push('certificates');
    }

    const userSubs = state.submissions.filter(
      (s) => s.studentId === localUser.id,
    );
    if (userSubs.length > 0) {
      const subRows = userSubs.slice(0, 50).map((s) => ({
        id: s.id,
        student_id: authUser.id,
        language_code: s.languageCode ?? 'en',
        type: s.type,
        topic_id: s.topicId,
        topic_title: s.topicTitle,
        prompt_pt: s.promptPt,
        response_text: s.responseText,
        audio_path: s.audioPath ?? null,
        audio_duration_sec: s.audioDurationSec ?? null,
        target_sentence: s.targetSentence ?? null,
        auto_pronunciation_score: s.autoPronunciationScore ?? null,
        status: s.status,
        teacher_feedback: s.teacherFeedback ?? null,
        corrected_text: s.correctedText ?? null,
        teacher_badge: s.teacherBadge ?? null,
        pronunciation_rubric: s.pronunciationRubric ?? null,
        audio_archived: Boolean(s.audioArchived),
        audio_expired_at: s.audioExpiredAt ?? null,
      }));
      const { error: subErr } = await client
        .from('submissions')
        .upsert(subRows, { onConflict: 'id' });
      if (!subErr) syncedTables.push('submissions');
    }

    return { ok: syncedTables.length > 0, syncedTables };
  } catch {
    return { ok: false, syncedTables };
  }
}

export async function getSecurityAuditStatus(
  cloudConfig?: CloudConfig,
): Promise<SecurityAuditStatus> {
  const cfg = getEffectiveSupabaseConfig(cloudConfig);
  if (!cfg.url || !cfg.anonKey) {
    return {
      cloudConfigured: false,
      authenticated: false,
      relationalReady: false,
    };
  }
  try {
    const client = getSupabaseClient(cfg.url, cfg.anonKey);
    if (!client) {
      return {
        cloudConfigured: false,
        authenticated: false,
        relationalReady: false,
      };
    }
    const { data } = await client.auth.getSession();
    const user = data.session?.user;
    return {
      cloudConfigured: true,
      authenticated: Boolean(user?.id),
      userEmail: user?.email,
      userId: user?.id,
      relationalReady: Boolean(user?.id),
    };
  } catch {
    return {
      cloudConfigured: true,
      authenticated: false,
      relationalReady: false,
    };
  }
}

export async function syncCommunityPostToCloud(post: CommunityPost): Promise<void> {
  const cfg = getEffectiveSupabaseConfig();
  if (!cfg.url || !cfg.anonKey) return;
  try {
    const client = getSupabaseClient(cfg.url, cfg.anonKey);
    const { data } = await client.auth.getSession();
    if (!data.session?.user?.id) return;
    await client.from('community_posts').upsert({
      id: post.id,
      language_code: post.languageCode,
      author_id: data.session.user.id,
      author_name: post.authorName,
      level: post.level,
      category: post.category,
      title: post.title,
      body: post.body,
      target_snippet: post.targetSnippet ?? null,
      likes: post.likes,
      pinned: Boolean(post.pinned),
      created_at: post.createdAt,
    });
  } catch {
    // Best-effort cloud sync
  }
}

export async function syncCommunityReplyToCloud(
  postId: string,
  reply: CommunityReply,
): Promise<void> {
  const cfg = getEffectiveSupabaseConfig();
  if (!cfg.url || !cfg.anonKey) return;
  try {
    const client = getSupabaseClient(cfg.url, cfg.anonKey);
    const { data } = await client.auth.getSession();
    if (!data.session?.user?.id) return;
    await client.from('community_replies').upsert({
      id: reply.id,
      post_id: postId,
      author_id: data.session.user.id,
      author_name: reply.authorName,
      content: reply.content,
      correction_suggestion: reply.correctionSuggestion ?? null,
      likes: reply.likes,
      created_at: reply.createdAt,
    });
  } catch {
    // Best-effort cloud sync
  }
}

export async function syncLiveSessionToCloud(session: LiveSessionRecord): Promise<void> {
  const cfg = getEffectiveSupabaseConfig();
  if (!cfg.url || !cfg.anonKey) return;
  try {
    const client = getSupabaseClient(cfg.url, cfg.anonKey);
    const { data } = await client.auth.getSession();
    if (!data.session?.user?.id) return;
    await client.from('live_sessions').upsert({
      id: session.id,
      language_code: session.languageCode,
      teacher_id: data.session.user.id,
      teacher_name: session.teacherName,
      student_id: null,
      class_id: null,
      title: session.title,
      scheduled_at: session.scheduledAt,
      duration_min: session.durationMin,
      room_slug: session.roomSlug,
      status: session.status,
      notes: session.notes,
      generated_assignment_id: session.generatedAssignmentId ?? null,
      created_at: session.createdAt,
    });
  } catch {
    // Best-effort cloud sync
  }
}

export function subscribeCommunityRealtime(
  onRemoteUpdate: () => void,
  onStatusChange?: (connected: boolean) => void,
): () => void {
  const cfg = getEffectiveSupabaseConfig();
  if (!cfg.url || !cfg.anonKey) {
    onStatusChange?.(false);
    return () => undefined;
  }
  try {
    const client = getSupabaseClient(cfg.url, cfg.anonKey);
    const channel = client
      .channel('fb-community-live')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'community_posts' },
        () => onRemoteUpdate(),
      )
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'community_replies' },
        () => onRemoteUpdate(),
      )
      .subscribe((status) => {
        onStatusChange?.(status === 'SUBSCRIBED');
      });

    return () => {
      void client.removeChannel(channel);
    };
  } catch {
    onStatusChange?.(false);
    return () => undefined;
  }
}

/**
 * Ciclo 12 (DATA-12): Sincroniza coleções escolares por linha (evita contenção no blob único
 * `fb_school_state`). Cada upsert é isolado e tolera tabelas ainda ausentes no schema remoto.
 */
export async function syncRelationalSchoolCollections(
  state: PlatformState,
  supabaseUrl?: string,
  supabaseAnonKey?: string,
): Promise<{ ok: boolean; syncedTables: string[]; errors: string[] }> {
  const cfg = getEffectiveSupabaseConfig({
    supabaseUrl: supabaseUrl ?? '',
    supabaseAnonKey: supabaseAnonKey ?? '',
    geminiApiKey: '',
  });
  if (!cfg.url || !cfg.anonKey) {
    return { ok: false, syncedTables: [], errors: ['cloud_not_configured'] };
  }

  const syncedTables: string[] = [];
  const errors: string[] = [];
  try {
    const client = getSupabaseClient(cfg.url, cfg.anonKey);
    const { data: sessionData } = await client.auth.getSession();
    const authUser = sessionData.session?.user;
    if (!authUser?.id) {
      return { ok: false, syncedTables: [], errors: ['not_authenticated'] };
    }

    const notices = (state.schoolNotices ?? []).slice(0, 50);
    if (notices.length > 0) {
      const { error } = await client.from('school_notices').upsert(
        notices.map((n) => ({
          id: n.id,
          school_id: n.schoolId ?? 'school-fluentbridge-main',
          title: n.title,
          content: n.body,
          category: n.pinned ? 'pinned' : 'info',
          created_by: n.authorName ?? authUser.id,
          created_at: n.createdAt ?? new Date().toISOString(),
        })),
        { onConflict: 'id' },
      );
      if (!error) syncedTables.push('school_notices');
      else errors.push(`school_notices:${error.message}`);
    }

    const assessments = (state.customAssessments ?? []).slice(0, 50);
    if (assessments.length > 0) {
      const { error } = await client.from('custom_assessments').upsert(
        assessments.map((a) => ({
          id: a.id,
          school_id: a.schoolId ?? 'school-fluentbridge-main',
          title: a.title,
          language_code: a.languageCode ?? 'en',
          payload: a,
          updated_at: new Date().toISOString(),
        })),
        { onConflict: 'id' },
      );
      if (!error) syncedTables.push('custom_assessments');
      else errors.push(`custom_assessments:${error.message}`);
    }

    const attempts = (state.assessmentAttempts ?? []).slice(0, 100);
    if (attempts.length > 0) {
      const { error } = await client.from('assessment_attempts').upsert(
        attempts.map((at) => ({
          id: at.id,
          assessment_id: at.assessmentId,
          student_id: authUser.id,
          score: at.scorePercent ?? 0,
          passed: (at.scorePercent ?? 0) >= 60,
          submitted_at: at.completedAt ?? new Date().toISOString(),
        })),
        { onConflict: 'id' },
      );
      if (!error) syncedTables.push('assessment_attempts');
      else errors.push(`assessment_attempts:${error.message}`);
    }

    return { ok: errors.length === 0, syncedTables, errors };
  } catch (err) {
    return {
      ok: false,
      syncedTables,
      errors: [err instanceof Error ? err.message : String(err)],
    };
  }
}

/**
 * Ciclo 12 (DATA-12): Leitura relacional primária compatível com `mergePlatformStates`.
 * Retorna apenas coleções carregadas com sucesso sem sobrescrever estado local em falha.
 */
export async function pullRelationalPrimaryState(
  supabaseUrl?: string,
  supabaseAnonKey?: string,
): Promise<{ ok: boolean; loadedTables: string[]; snapshot: Partial<PlatformState> }> {
  const cfg = getEffectiveSupabaseConfig({
    supabaseUrl: supabaseUrl ?? '',
    supabaseAnonKey: supabaseAnonKey ?? '',
    geminiApiKey: '',
  });
  if (!cfg.url || !cfg.anonKey) {
    return { ok: false, loadedTables: [], snapshot: {} };
  }

  const loadedTables: string[] = [];
  const snapshot: Partial<PlatformState> = {};
  try {
    const client = getSupabaseClient(cfg.url, cfg.anonKey);
    const { data: sessionData } = await client.auth.getSession();
    if (!sessionData.session?.user?.id) {
      return { ok: false, loadedTables: [], snapshot: {} };
    }

    const noticesRes = await client.from('school_notices').select('*').limit(50);
    if (!noticesRes.error && Array.isArray(noticesRes.data)) {
      snapshot.schoolNotices = noticesRes.data as PlatformState['schoolNotices'];
      loadedTables.push('school_notices');
    }

    const assessmentsRes = await client.from('custom_assessments').select('*').limit(50);
    if (!assessmentsRes.error && Array.isArray(assessmentsRes.data)) {
      snapshot.customAssessments = assessmentsRes.data.map((row: Record<string, unknown>) =>
        (row.payload && typeof row.payload === 'object' ? row.payload : row),
      ) as PlatformState['customAssessments'];
      loadedTables.push('custom_assessments');
    }

    const attemptsRes = await client.from('assessment_attempts').select('*').limit(100);
    if (!attemptsRes.error && Array.isArray(attemptsRes.data)) {
      snapshot.assessmentAttempts = attemptsRes.data as PlatformState['assessmentAttempts'];
      loadedTables.push('assessment_attempts');
    }

    return { ok: loadedTables.length > 0, loadedTables, snapshot };
  } catch {
    return { ok: false, loadedTables, snapshot };
  }
}
