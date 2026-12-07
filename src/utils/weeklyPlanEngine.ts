/**
 * @file src/utils/weeklyPlanEngine.ts
 * @description Gerador de plano de estudos semanal adaptativo (Seg–Dom) cruzando menor skill, mistakeBank, cards SM-2/FSRS vencidos e meta diária, com enriquecimento opcional via /api/gemini-tutor (10s).
 * @exports buildAdaptiveWeeklyPlan, generateAiWeeklyPlan, BuildAdaptiveWeeklyPlanParams, GenerateAiWeeklyPlanParams
 */
import {
  CLOUD_GEMINI_PROXY_TOKEN,
  DEFAULT_BACKEND_API_URL,
} from '../config/appConfig';
import type {
  LanguageCode,
  MistakeEntry,
  SkillType,
  UserProfile,
  WeeklyStudyDay,
  WeeklyStudyPlan,
} from '../types/learning';
import { isCardDue } from './srsEngine';
import { getSupabaseAccessToken } from './supabaseAuth';

export interface BuildAdaptiveWeeklyPlanParams {
  user: UserProfile;
  languageCode: LanguageCode;
  weekKey: string;
}

export interface GenerateAiWeeklyPlanParams extends BuildAdaptiveWeeklyPlanParams {
  geminiApiKey?: string;
}

const DAY_LABELS_PT = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'] as const;
const AI_PLAN_TIMEOUT_MS = 10_000;

const SKILL_LABEL_PT: Record<SkillType, string> = {
  listening: 'Listening (Compreensão Auditiva)',
  reading: 'Reading (Leitura)',
  speaking: 'Speaking (Fala & Pronúncia)',
  writing: 'Writing (Escrita)',
};

const MISTAKE_LABEL_PT: Record<MistakeEntry['skill'], string> = {
  listening: 'Escuta',
  reading: 'Leitura',
  speaking: 'Pronúncia',
  writing: 'Escrita',
  grammar: 'Gramática',
  vocab: 'Vocabulário',
};

function getTargetViewForSkill(skill: SkillType): WeeklyStudyDay['targetView'] {
  switch (skill) {
    case 'speaking':
      return 'tutor';
    case 'reading':
      return 'news';
    case 'writing':
      return 'exams';
    case 'listening':
    default:
      return 'learn';
  }
}

function getTargetViewForMistake(
  skill: MistakeEntry['skill'],
): WeeklyStudyDay['targetView'] {
  switch (skill) {
    case 'vocab':
      return 'review';
    case 'speaking':
      return 'tutor';
    case 'reading':
      return 'news';
    case 'writing':
      return 'exams';
    case 'listening':
    case 'grammar':
    default:
      return 'learn';
  }
}

function rankSkillsAsc(skillScores: Record<SkillType, number>): SkillType[] {
  const entries = (Object.keys(skillScores) as SkillType[]).map((skill) => ({
    skill,
    score: skillScores[skill] ?? 0,
  }));
  entries.sort((a, b) => a.score - b.score);
  return entries.map((e) => e.skill);
}

function getTopMistakeCategories(
  mistakes: MistakeEntry[],
  languageCode: LanguageCode,
): Array<{ skill: MistakeEntry['skill']; count: number }> {
  const counts = new Map<MistakeEntry['skill'], number>();
  for (const m of mistakes) {
    if (m.resolved) continue;
    if (m.languageCode !== languageCode) continue;
    counts.set(m.skill, (counts.get(m.skill) ?? 0) + 1);
  }
  return Array.from(counts.entries())
    .map(([skill, count]) => ({ skill, count }))
    .sort((a, b) => b.count - a.count);
}

export function buildAdaptiveWeeklyPlan(
  params: BuildAdaptiveWeeklyPlanParams,
): WeeklyStudyPlan {
  const { user, languageCode, weekKey } = params;
  const dailyMin = Math.max(5, user.dailyGoalMinutes || 15);
  const rankedSkills = rankSkillsAsc(user.skillScores);
  const weakestSkill = rankedSkills[0] ?? 'listening';
  const secondWeakestSkill = rankedSkills[1] ?? 'speaking';

  const langCards = (user.vocab ?? []).filter(
    (c) => !c.languageCode || c.languageCode === languageCode,
  );
  const dueCardsCount = langCards.filter((c) => isCardDue(c)).length;

  const topMistakes = getTopMistakeCategories(
    user.mistakeBank ?? [],
    languageCode,
  );
  const topMistake = topMistakes[0];

  const days: WeeklyStudyDay[] = [
    {
      dayIndex: 0,
      dayLabelPt: DAY_LABELS_PT[0],
      focusTitlePt: `Reforço em ${SKILL_LABEL_PT[weakestSkill].split(' ')[0]}`,
      targetView: getTargetViewForSkill(weakestSkill),
      estimatedMinutes: dailyMin,
      completed: false,
    },
    {
      dayIndex: 1,
      dayLabelPt: DAY_LABELS_PT[1],
      focusTitlePt:
        dueCardsCount > 0
          ? `Revisar ${dueCardsCount} card(s) SRS vencido(s)`
          : 'Revisão Espaçada de Vocabulário',
      targetView: 'review',
      estimatedMinutes: Math.max(5, Math.round(dailyMin * 0.85)),
      completed: false,
    },
    {
      dayIndex: 2,
      dayLabelPt: DAY_LABELS_PT[2],
      focusTitlePt: topMistake
        ? `Corrigir erros de ${MISTAKE_LABEL_PT[topMistake.skill]} (${topMistake.count})`
        : 'Nova Lição na Trilha Guiada',
      targetView: topMistake
        ? getTargetViewForMistake(topMistake.skill)
        : 'learn',
      estimatedMinutes: dailyMin,
      completed: false,
    },
    {
      dayIndex: 3,
      dayLabelPt: DAY_LABELS_PT[3],
      focusTitlePt: `Prática Guiada: ${SKILL_LABEL_PT[secondWeakestSkill].split(' ')[0]}`,
      targetView: getTargetViewForSkill(secondWeakestSkill),
      estimatedMinutes: dailyMin,
      completed: false,
    },
    {
      dayIndex: 4,
      dayLabelPt: DAY_LABELS_PT[4],
      focusTitlePt: 'Leitura Real & Notícias no Idioma',
      targetView: 'news',
      estimatedMinutes: dailyMin,
      completed: false,
    },
    {
      dayIndex: 5,
      dayLabelPt: DAY_LABELS_PT[5],
      focusTitlePt: 'Mini-Simulado & Produção Escrita',
      targetView: 'exams',
      estimatedMinutes: Math.max(10, Math.round(dailyMin * 1.2)),
      completed: false,
    },
    {
      dayIndex: 6,
      dayLabelPt: DAY_LABELS_PT[6],
      focusTitlePt: 'Conversação com Tutor IA & Consolidação',
      targetView: 'tutor',
      estimatedMinutes: Math.max(5, Math.round(dailyMin * 0.85)),
      completed: false,
    },
  ];

  const mistakeSummary = topMistake
    ? `erros recorrentes de ${MISTAKE_LABEL_PT[topMistake.skill]}`
    : 'avanço contínuo na trilha';
  const srsSummary =
    dueCardsCount > 0
      ? `${dueCardsCount} card(s) SRS vencido(s)`
      : 'vocabulário em dia';

  const focusSummaryPt = `Foco da semana (${languageCode.toUpperCase()}): priorizar ${SKILL_LABEL_PT[weakestSkill]} (${user.skillScores[weakestSkill] ?? 0}%), tratar ${mistakeSummary} e manter ${srsSummary} com meta de ${dailyMin} min/dia.`;

  return {
    weekKey,
    generatedAt: new Date().toISOString(),
    source: 'local',
    focusSummaryPt,
    days,
  };
}

export async function generateAiWeeklyPlan(
  params: GenerateAiWeeklyPlanParams,
): Promise<WeeklyStudyPlan> {
  const basePlan = buildAdaptiveWeeklyPlan(params);

  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
    return basePlan;
  }

  const cleanKey = (params.geminiApiKey ?? '').trim();
  const useCloudProxy =
    cleanKey === CLOUD_GEMINI_PROXY_TOKEN || cleanKey.length === 0;
  const proxyEndpoint = `${DEFAULT_BACKEND_API_URL.replace(/\/+$/, '')}/api/gemini-tutor`;

  const prompt = [
    `Crie um resumo motivacional e objetivo (máximo 2 frases em português do Brasil) para o plano semanal de estudos.`,
    `Idioma: ${params.languageCode}. Meta diária: ${params.user.dailyGoalMinutes} min.`,
    `Resumo base: ${basePlan.focusSummaryPt}`,
    `Responda EXCLUSIVAMENTE em JSON válido: {"focusSummaryPt":"string"}`,
  ].join('\n');

  const bodyPayload = {
    contents: [{ role: 'user', parts: [{ text: prompt }] }],
    generationConfig: {
      temperature: 0.4,
      responseMimeType: 'application/json',
    },
  };

  const controller =
    typeof AbortController !== 'undefined' ? new AbortController() : null;
  const timeoutId =
    controller !== null
      ? globalThis.setTimeout(() => controller.abort(), AI_PLAN_TIMEOUT_MS)
      : undefined;

  try {
    let res: Response | null = null;
    if (useCloudProxy && DEFAULT_BACKEND_API_URL.trim().length > 0) {
      const token = await getSupabaseAccessToken();
      res = await fetch(proxyEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify(bodyPayload),
        signal: controller?.signal,
      });
    } else if (cleanKey.length > 10) {
      res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(cleanKey)}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(bodyPayload),
          signal: controller?.signal,
        },
      );
    }

    if (!res || !res.ok) return basePlan;
    const data = (await res.json()) as {
      candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
    };
    const raw = data.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!raw) return basePlan;
    const parsed = JSON.parse(raw) as { focusSummaryPt?: string };
    if (
      typeof parsed.focusSummaryPt === 'string' &&
      parsed.focusSummaryPt.trim().length > 10
    ) {
      return {
        ...basePlan,
        source: 'ai',
        focusSummaryPt: parsed.focusSummaryPt.trim(),
      };
    }
    return basePlan;
  } catch {
    return basePlan;
  } finally {
    if (timeoutId !== undefined) globalThis.clearTimeout(timeoutId);
  }
}
