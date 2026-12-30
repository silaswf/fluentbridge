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
  CustomAssessment,
  CustomAssessmentAttempt,
  LanguageCode,
  LiveSessionRecord,
  PlatformState,
  SchoolNotice,
} from '../types/learning';
import { getSupabaseClient } from './cloudSync';

// Auditoria v26.1.3 item 4: os payloads abaixo espelham exatamente as
// colunas de supabase_schema.sql (§15.2/§15.3). Coluna inexistente faz o
// PostgREST rejeitar o upsert inteiro; por isso nenhum campo camelCase ou
// inventado (content/category/payload/score/passed/submitted_at) é enviado.
const DEFAULT_SCHOOL_ID = 'school-fluentbridge-main';
const UUID_RE =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function buildSchoolNoticeRow(n: SchoolNotice): Record<string, unknown> {
  return {
    id: n.id,
    school_id: n.schoolId || DEFAULT_SCHOOL_ID,
    author_name: n.authorName,
    title: n.title,
    body: n.body,
    pinned: Boolean(n.pinned),
    expires_at: n.expiresAt ?? null,
    created_at: n.createdAt ?? new Date().toISOString(),
  };
}

function buildCustomAssessmentRow(a: CustomAssessment): Record<string, unknown> {
  return {
    id: a.id,
    school_id: a.schoolId || DEFAULT_SCHOOL_ID,
    // teacher_id é uuid FK para profiles; id local (ex.: 'user-teacher-silas')
    // violaria a FK, então só vai se já for o uuid do Supabase Auth.
    teacher_id: a.teacherId && UUID_RE.test(a.teacherId) ? a.teacherId : null,
    language_code: a.languageCode ?? 'en',
    title: a.title,
    description: a.description ?? null,
    class_id: a.classId ?? null,
    due_date: a.dueDate ?? null,
    questions: a.questions ?? [],
    created_at: a.createdAt ?? new Date().toISOString(),
  };
}

function buildAssessmentAttemptRow(
  at: CustomAssessmentAttempt,
  authUserId: string,
): Record<string, unknown> {
  return {
    id: at.id,
    assessment_id: at.assessmentId,
    school_id: at.schoolId || DEFAULT_SCHOOL_ID,
    // RLS de insert exige student_id = auth.uid().
    student_id: authUserId,
    student_name: at.studentName,
    score_percent: Math.round(at.scorePercent ?? 0),
    correct_count: at.correctCount ?? 0,
    total_questions: at.totalQuestions ?? 0,
    answers: at.answers ?? [],
    completed_at: at.completedAt ?? new Date().toISOString(),
  };
}

function mapSchoolNoticeRow(row: Record<string, unknown>): SchoolNotice {
  return {
    id: String(row.id),
    schoolId: String(row.school_id ?? DEFAULT_SCHOOL_ID),
    authorName: String(row.author_name ?? ''),
    title: String(row.title ?? ''),
    body: String(row.body ?? ''),
    pinned: Boolean(row.pinned),
    createdAt: String(row.created_at ?? ''),
    ...(row.expires_at ? { expiresAt: String(row.expires_at) } : {}),
  };
}

function mapCustomAssessmentRow(row: Record<string, unknown>): CustomAssessment {
  // Compat: linhas legadas com `payload` (formato antigo, nunca gravado com
  // sucesso) continuam legíveis; o formato atual é coluna a coluna.
  if (row.payload && typeof row.payload === 'object') {
    return row.payload as CustomAssessment;
  }
  return {
    id: String(row.id),
    schoolId: String(row.school_id ?? DEFAULT_SCHOOL_ID),
    teacherId: row.teacher_id ? String(row.teacher_id) : '',
    languageCode: (row.language_code as LanguageCode) ?? 'en',
    title: String(row.title ?? ''),
    ...(row.description ? { description: String(row.description) } : {}),
    ...(row.class_id ? { classId: String(row.class_id) } : {}),
    ...(row.due_date ? { dueDate: String(row.due_date) } : {}),
    questions: Array.isArray(row.questions)
      ? (row.questions as CustomAssessment['questions'])
      : [],
    createdAt: String(row.created_at ?? ''),
  };
}

function mapAssessmentAttemptRow(
  row: Record<string, unknown>,
): CustomAssessmentAttempt {
  return {
    id: String(row.id),
    assessmentId: String(row.assessment_id ?? ''),
    schoolId: String(row.school_id ?? DEFAULT_SCHOOL_ID),
    studentId: String(row.student_id ?? ''),
    studentName: String(row.student_name ?? ''),
    scorePercent: Number(row.score_percent ?? 0),
    correctCount: Number(row.correct_count ?? 0),
    totalQuestions: Number(row.total_questions ?? 0),
    answers: Array.isArray(row.answers) ? (row.answers as number[]) : [],
    completedAt: String(row.completed_at ?? ''),
  };
}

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
    const client: SupabaseClient = getSupabaseClient(cfg.url, cfg.anonKey);
    const { data: sessionData } = await client.auth.getSession();
    const authUser = sessionData.session?.user;
    if (!authUser?.id || !authUser.email) {
      return { ok: false, syncedTables: [], errors: ['not_authenticated'] };
    }

    const localUser = state.users.find(
      (u) => u.email.toLowerCase() === authUser.email?.toLowerCase(),
    );
    if (!localUser) {
      return { ok: false, syncedTables: [], errors: ['local_user_not_found'] };
    }

    // Sem role/blocked/blocked_reason: são colunas privilegiadas (trigger
    // §19.4 do schema rejeita auto-alteração; sem o trigger, enviá-las do
    // estado local seria vetor de auto-escalação). O servidor mantém os
    // valores atuais/defaults.
    const { error: profErr } = await client.from('profiles').upsert({
      id: authUser.id,
      full_name: localUser.name,
      email: localUser.email,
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
    });
    if (!profErr) syncedTables.push('profiles');
    else errors.push(`profiles:${profErr.message}`);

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
      lesson_attempt_log: Array.isArray(localUser.lessonAttemptLog) ? localUser.lessonAttemptLog : [],
    });
    // Fallback compatível caso o projeto Supabase ainda não tenha rodado a Seção 18 (v25.0.0)
    if (progErr && /column|schema cache/i.test(`${progErr.message ?? ''} ${progErr.details ?? ''}`)) {
      const retry = await client.from('student_progress').upsert(baseProgressRow);
      progErr = retry.error;
    }
    if (!progErr) syncedTables.push('student_progress');
    else errors.push(`student_progress:${progErr.message}`);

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
      else errors.push(`certificates:${certErr.message}`);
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
      else errors.push(`submissions:${subErr.message}`);
    }

    // Sucesso parcial não é sucesso: qualquer tabela tentada que falhou
    // torna ok=false e o erro vai para o chamador sinalizar.
    return { ok: errors.length === 0 && syncedTables.length > 0, syncedTables, errors };
  } catch (err) {
    return {
      ok: false,
      syncedTables,
      errors: [...errors, err instanceof Error ? err.message : String(err)],
    };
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
      school_id: post.schoolId ?? DEFAULT_SCHOOL_ID,
      language_code: post.languageCode,
      author_id: data.session.user.id,
      author_name: post.authorName,
      author_avatar_color: post.authorAvatarColor ?? '#1D4ED8',
      author_role: post.authorRole ?? 'student',
      level: post.level,
      category: post.category,
      title: post.title,
      body: post.body,
      target_snippet: post.targetSnippet ?? null,
      likes: post.likes,
      reactions: post.reactions ?? {},
      accepted_reply_id: post.acceptedReplyId ?? null,
      study_group: post.studyGroup ?? null,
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
 * `fb_school_state`). Payloads nas colunas reais do schema; falha de qualquer
 * tabela volta em `errors` com `ok=false` (nada é engolido em silêncio).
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

    // RLS (§15.2/§15.3): avisos/provas só são graváveis por teacher ou
    // school admin da escola; tentar como aluno só geraria erro a cada sync.
    // O papel local decide apenas *tentar* — quem autoriza é o servidor.
    const localUser = authUser.email
      ? state.users.find(
          (u) => u.email.toLowerCase() === authUser.email?.toLowerCase(),
        )
      : undefined;
    const canManageSchoolCollections = Boolean(
      localUser &&
        (localUser.role === 'teacher' ||
          localUser.isSchoolAdmin ||
          localUser.isMasterAdmin),
    );

    if (canManageSchoolCollections) {
      const notices = (state.schoolNotices ?? []).slice(0, 50);
      const validNotices = notices.filter((n) => n.id && n.title && n.body && n.authorName);
      if (validNotices.length < notices.length) {
        errors.push('school_notices:missing_required_fields');
      }
      if (validNotices.length > 0) {
        const { error } = await client
          .from('school_notices')
          .upsert(validNotices.map(buildSchoolNoticeRow), { onConflict: 'id' });
        if (!error) syncedTables.push('school_notices');
        else errors.push(`school_notices:${error.message}`);
      }

      const assessments = (state.customAssessments ?? []).slice(0, 50);
      const validAssessments = assessments.filter((a) => a.id && a.title);
      if (validAssessments.length < assessments.length) {
        errors.push('custom_assessments:missing_required_fields');
      }
      if (validAssessments.length > 0) {
        const { error } = await client
          .from('custom_assessments')
          .upsert(validAssessments.map(buildCustomAssessmentRow), {
            onConflict: 'id',
          });
        if (!error) syncedTables.push('custom_assessments');
        else errors.push(`custom_assessments:${error.message}`);
      }
    }

    // Tentativas: a policy de insert exige student_id = auth.uid(), então só
    // as do próprio usuário autenticado vão; as de outros alunos (visão do
    // professor) chegam pelo pull e não podem derrubar o batch inteiro.
    const ownAttempts = (state.assessmentAttempts ?? [])
      .filter(
        (at) =>
          at.id &&
          at.assessmentId &&
          at.studentName &&
          (at.studentId === authUser.id ||
            (localUser !== undefined && at.studentId === localUser.id)),
      )
      .slice(0, 100);
    if (ownAttempts.length > 0) {
      const { error } = await client
        .from('assessment_attempts')
        .upsert(
          ownAttempts.map((at) => buildAssessmentAttemptRow(at, authUser.id)),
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
      errors: [...errors, err instanceof Error ? err.message : String(err)],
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
): Promise<{
  ok: boolean;
  loadedTables: string[];
  snapshot: Partial<PlatformState>;
  errors: string[];
}> {
  const cfg = getEffectiveSupabaseConfig({
    supabaseUrl: supabaseUrl ?? '',
    supabaseAnonKey: supabaseAnonKey ?? '',
    geminiApiKey: '',
  });
  if (!cfg.url || !cfg.anonKey) {
    return { ok: false, loadedTables: [], snapshot: {}, errors: ['cloud_not_configured'] };
  }

  const loadedTables: string[] = [];
  const errors: string[] = [];
  const snapshot: Partial<PlatformState> = {};
  try {
    const client = getSupabaseClient(cfg.url, cfg.anonKey);
    const { data: sessionData } = await client.auth.getSession();
    if (!sessionData.session?.user?.id) {
      return { ok: false, loadedTables: [], snapshot: {}, errors: ['not_authenticated'] };
    }

    // Linhas vêm em snake_case; o snapshot precisa sair em camelCase para o
    // mergePlatformStates aplicar de verdade (antes o cast direto gravava
    // objetos com chaves erradas e o chamador ainda descartava o resultado).
    const noticesRes = await client.from('school_notices').select('*').limit(50);
    if (!noticesRes.error && Array.isArray(noticesRes.data)) {
      snapshot.schoolNotices = noticesRes.data.map((row: Record<string, unknown>) =>
        mapSchoolNoticeRow(row),
      );
      loadedTables.push('school_notices');
    } else if (noticesRes.error) {
      errors.push(`school_notices:${noticesRes.error.message}`);
    }

    const assessmentsRes = await client.from('custom_assessments').select('*').limit(50);
    if (!assessmentsRes.error && Array.isArray(assessmentsRes.data)) {
      snapshot.customAssessments = assessmentsRes.data.map(
        (row: Record<string, unknown>) => mapCustomAssessmentRow(row),
      );
      loadedTables.push('custom_assessments');
    } else if (assessmentsRes.error) {
      errors.push(`custom_assessments:${assessmentsRes.error.message}`);
    }

    const attemptsRes = await client.from('assessment_attempts').select('*').limit(100);
    if (!attemptsRes.error && Array.isArray(attemptsRes.data)) {
      snapshot.assessmentAttempts = attemptsRes.data.map(
        (row: Record<string, unknown>) => mapAssessmentAttemptRow(row),
      );
      loadedTables.push('assessment_attempts');
    } else if (attemptsRes.error) {
      errors.push(`assessment_attempts:${attemptsRes.error.message}`);
    }

    return {
      ok: errors.length === 0 && loadedTables.length > 0,
      loadedTables,
      snapshot,
      errors,
    };
  } catch (err) {
    return {
      ok: false,
      loadedTables,
      snapshot,
      errors: [...errors, err instanceof Error ? err.message : String(err)],
    };
  }
}
