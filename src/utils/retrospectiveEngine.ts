/**
 * @file src/utils/retrospectiveEngine.ts
 * @description Motor de cálculo da Retrospectiva da Semana (XP, unidades, vocabulário, minutos, simulados e recomendação personalizada).
 * @exports WeeklyRetrospective, ExamTrend, buildWeeklyRetrospective
 */
import type { LanguageCode, SkillType, UserProfile } from '../types/learning';

export type ExamTrend = 'up' | 'down' | 'stable' | 'none';

export interface WeeklyRetrospective {
  languageCode: LanguageCode;
  weeklyXp: number;
  completedUnits: number;
  masteredVocab: number;
  reviewedVocab: number;
  studiedMinutes: number;
  streakDays: number;
  mockExamCount: number;
  mockExamAverage: number | null;
  mockExamTrend: ExamTrend;
  weakestSkill: SkillType;
  nextWeekFocusTitle: string;
  nextWeekFocusDetail: string;
}

const SKILL_LABELS_PT: Record<SkillType, string> = {
  listening: 'Listening (Compreensão Auditiva)',
  reading: 'Reading (Leitura)',
  speaking: 'Speaking (Fala e Pronúncia)',
  writing: 'Writing (Escrita)',
};

export function buildWeeklyRetrospective(
  user: UserProfile,
  languageCode: LanguageCode,
): WeeklyRetrospective {
  const weeklyXp =
    user.weeklyXpByLanguage?.[languageCode] ??
    user.xpByLanguage?.[languageCode] ??
    (user.activeLanguage === languageCode ? user.xp : 0);

  const completedTopics = user.completedTopicIds ?? [];
  const langPrefix = `${languageCode}-`;
  const prefixedUnits = completedTopics.filter((id) => id.startsWith(langPrefix));
  const completedUnits =
    prefixedUnits.length > 0
      ? prefixedUnits.length
      : user.activeLanguage === languageCode
        ? completedTopics.length
        : 0;

  const langVocab = (user.vocab ?? []).filter(
    (card) => !card.languageCode || card.languageCode === languageCode,
  );
  const masteredVocab = langVocab.filter(
    (card) =>
      card.strength === 'mastered' ||
      (card.repetitions ?? 0) >= 3 ||
      (card.intervalDays ?? 0) >= 7,
  ).length;
  const reviewedVocab = langVocab.filter(
    (card) => card.reviewCount > 0 || (card.repetitions ?? 0) >= 1,
  ).length;

  const planDays = user.weeklyStudyPlan?.days ?? [];
  const planMinutes = planDays
    .filter((d) => d.completed)
    .reduce((sum, d) => sum + Math.max(0, d.estimatedMinutes || 0), 0);
  const streakEstimate =
    (user.xp ?? 0) === 0 || (user.streakDays ?? 0) === 0
      ? 0
      : (user.todayMinutes || 0) +
        Math.max(0, Math.min(user.streakDays || 0, 7) - 1) *
          Math.max(5, user.dailyGoalMinutes || 15);
  const studiedMinutes = Math.max(planMinutes, streakEstimate, user.todayMinutes || 0);

  const attempts = (user.examAttempts ?? [])
    .filter((a) => a.languageCode === languageCode)
    .slice()
    .sort((a, b) => a.completedAt.localeCompare(b.completedAt));

  const mockExamCount = attempts.length;
  const mockExamAverage =
    mockExamCount > 0
      ? Math.round(
          attempts.reduce((sum, a) => sum + (a.rawPercent || 0), 0) / mockExamCount,
        )
      : null;

  let mockExamTrend: ExamTrend = 'none';
  if (mockExamCount === 1) {
    mockExamTrend = 'stable';
  } else if (mockExamCount >= 2) {
    const prev = attempts[mockExamCount - 2].rawPercent;
    const latest = attempts[mockExamCount - 1].rawPercent;
    const diff = latest - prev;
    if (diff >= 4) mockExamTrend = 'up';
    else if (diff <= -4) mockExamTrend = 'down';
    else mockExamTrend = 'stable';
  }

  const skillEntries = Object.entries(
    user.skillScores ?? { listening: 50, reading: 50, speaking: 50, writing: 50 },
  ) as Array<[SkillType, number]>;
  skillEntries.sort((a, b) => a[1] - b[1]);
  const weakestSkill: SkillType = skillEntries[0]?.[0] ?? 'speaking';

  let nextWeekFocusTitle = `Fortalecer ${SKILL_LABELS_PT[weakestSkill]}`;
  let nextWeekFocusDetail = `Reserve 15 minutos diários para praticar ${SKILL_LABELS_PT[weakestSkill]} e equilibrar seu perfil CEFR.`;

  if (mockExamAverage !== null && mockExamAverage < 70) {
    nextWeekFocusTitle = `Elevar desempenho nos simulados (${mockExamAverage}% → 75%+)`;
    nextWeekFocusDetail = `Revise os erros recentes no Caderno de Erros e reforce ${SKILL_LABELS_PT[weakestSkill]} antes do próximo simulado.`;
  } else if (langVocab.length > 0 && reviewedVocab < Math.min(10, langVocab.length)) {
    nextWeekFocusTitle = 'Acelerar revisão de vocabulário SRS';
    nextWeekFocusDetail = `Você revisou ${reviewedVocab} cartões esta semana. Faça 1 sessão expressa de 5 min/dia para consolidar a memória de longo prazo.`;
  } else if (mockExamTrend === 'up') {
    nextWeekFocusTitle = `Manter embalo e avançar em ${SKILL_LABELS_PT[weakestSkill]}`;
    nextWeekFocusDetail = `Sua média em simulados está subindo (${mockExamAverage}%). Aproveite o ritmo para destravar mais unidades e praticar ${SKILL_LABELS_PT[weakestSkill]}.`;
  }

  return {
    languageCode,
    weeklyXp,
    completedUnits,
    masteredVocab,
    reviewedVocab,
    studiedMinutes,
    streakDays: user.streakDays || 0,
    mockExamCount,
    mockExamAverage,
    mockExamTrend,
    weakestSkill,
    nextWeekFocusTitle,
    nextWeekFocusDetail,
  };
}
