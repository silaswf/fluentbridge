/**
 * @file src/utils/adaptiveInterleaving.ts
 * @description Ciclo 12 (Área H / Área F) — Prática intercalada a partir do mistakeBank real, recomendação pela habilidade mais fraca e missão diária adaptativa do Tutor IA (sem KPIs fictícios).
 * @exports WeakestSkillRecommendation, DailyTutorMission, pickInterleavedMistakeWarmup, recommendWeakestSkillAction, buildDailyTutorMissionFromMistakes
 */
import type { LanguageCode, MistakeEntry, SkillType } from '../types/learning';

export interface WeakestSkillRecommendation {
  skill: SkillType;
  score: number;
  labelPt: string;
  actionPt: string;
}

export interface DailyTutorMission {
  id: string;
  languageCode: LanguageCode;
  titlePt: string;
  descriptionPt: string;
  focusPrompt: string;
  sourceMistakeCount: number;
  weakConceptKeys: string[];
}

const SKILL_META: Record<SkillType, { labelPt: string; actionPt: string }> = {
  listening: { labelPt: 'Listening', actionPt: 'Pratique ditado e compreensão auditiva com áudio lento' },
  reading: { labelPt: 'Reading', actionPt: 'Leia um artigo curto do Jornal Diário no seu nível' },
  speaking: { labelPt: 'Speaking', actionPt: 'Faça uma sessão curta de shadowing ou conversa com o Tutor IA' },
  writing: { labelPt: 'Writing', actionPt: 'Escreva um parágrafo curto e rode o corretor híbrido' },
};

/**
 * Seleciona até `maxItems` erros não resolvidos do mesmo idioma para aquecimento intercalado
 * no início da lição (prioriza outros tópicos e erros mais antigos).
 */
export function pickInterleavedMistakeWarmup(
  mistakes: MistakeEntry[] | undefined,
  languageCode: LanguageCode,
  currentTopicId: string,
  maxItems = 2,
): MistakeEntry[] {
  if (!Array.isArray(mistakes) || mistakes.length === 0 || maxItems <= 0) return [];
  const candidates = mistakes.filter(
    (m) =>
      !m.resolved &&
      (m.languageCode ?? languageCode) === languageCode &&
      Boolean(m.prompt?.trim()) &&
      Boolean(m.expectedAnswer?.trim()),
  );
  candidates.sort((a, b) => {
    const aSame = a.topicId === currentTopicId ? 1 : 0;
    const bSame = b.topicId === currentTopicId ? 1 : 0;
    if (aSame !== bSame) return aSame - bSame;
    return String(a.createdAt || '').localeCompare(String(b.createdAt || ''));
  });
  return candidates.slice(0, maxItems);
}

/**
 * Retorna a habilidade mais fraca com base em pontuações reais observadas (0..100).
 * Retorna `null` se não houver dados suficientes (evita recomendações fictícias).
 */
export function recommendWeakestSkillAction(
  skillScores: Partial<Record<SkillType, number>> | undefined,
): WeakestSkillRecommendation | null {
  if (!skillScores) return null;
  const entries = (Object.entries(skillScores) as Array<[SkillType, number | undefined]>).filter(
    ([k, v]) => k in SKILL_META && typeof v === 'number' && Number.isFinite(v),
  ) as Array<[SkillType, number]>;
  if (entries.length === 0) return null;

  entries.sort((a, b) => a[1] - b[1]);
  const [skill, score] = entries[0];
  return {
    skill,
    score: Math.round(score),
    labelPt: SKILL_META[skill].labelPt,
    actionPt: SKILL_META[skill].actionPt,
  };
}

/**
 * Constrói uma missão diária personalizada para o Tutor IA a partir de erros reais não resolvidos
 * e conceitos com mastery < 0.6. Retorna `null` quando não há fragilidade real registrada.
 */
export function buildDailyTutorMissionFromMistakes(
  mistakes: MistakeEntry[] | undefined,
  masteryByConcept: Record<string, number> | undefined,
  languageCode: LanguageCode,
): DailyTutorMission | null {
  const unresolved = (mistakes ?? []).filter(
    (m) => !m.resolved && (m.languageCode ?? languageCode) === languageCode,
  );
  const weakConcepts = Object.entries(masteryByConcept ?? {})
    .filter(([, score]) => typeof score === 'number' && Number.isFinite(score) && score < 0.6)
    .sort((a, b) => a[1] - b[1])
    .slice(0, 3)
    .map(([key]) => key);

  if (unresolved.length === 0 && weakConcepts.length === 0) return null;

  const sampleMistake = unresolved[0];
  const focusSummary = sampleMistake
    ? `revisar "${sampleMistake.expectedAnswer.slice(0, 60)}"`
    : `reforçar ${weakConcepts.join(', ')}`;

  return {
    id: `mission-${languageCode}-${unresolved.length}-${weakConcepts.length}`,
    languageCode,
    titlePt: 'Missão Adaptativa do Dia',
    descriptionPt:
      unresolved.length > 0
        ? `Você tem ${unresolved.length} erro(s) pendente(s) neste idioma. Pratique agora para consolidar a estrutura.`
        : `Detectamos ${weakConcepts.length} conceito(s) abaixo de 60% de domínio. Pratique em diálogo guiado.`,
    focusPrompt: `Help me practice and overcome my recent weak points: ${focusSummary}. Keep the conversation natural and correct gently.`,
    sourceMistakeCount: unresolved.length,
    weakConceptKeys: weakConcepts,
  };
}
