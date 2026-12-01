/**
 * @file src/utils/knowledgeGraphEngine.ts
 * @description Motor de Grafo de Conhecimento Adaptativo (pré-requisitos curriculares e recomendação adaptativa por lacunas e habilidades).
 * @exports KnowledgeNode, PrerequisiteStatus, AdaptiveRecommendation, buildCurriculumGraph, getUnitPrerequisiteStatus, getAdaptiveNextRecommendation
 */
import type { CEFRLevel, SkillType, Topic, UserProfile } from '../types/learning';

export interface KnowledgeNode {
  topicId: string;
  conceptKey: string;
  titlePt: string;
  level: CEFRLevel;
  prerequisiteConcepts: string[];
  dependentTopicIds: string[];
  estimatedMinutes: number;
  orderIndex: number;
}

export interface PrerequisiteStatus {
  topicId: string;
  unlocked: boolean;
  completed: boolean;
  missingPrerequisites: string[];
  masteryRatio: number;
}

export interface AdaptiveRecommendation {
  topic: Topic | null;
  reasonPt: string;
  focusSkill: SkillType | 'grammar' | 'vocab';
  confidence: 'high' | 'medium' | 'fallback';
  prerequisiteStatus: PrerequisiteStatus | null;
  unlockedCount: number;
  totalCount: number;
}

const CEFR_ORDER: Record<CEFRLevel, number> = {
  A1: 1,
  A2: 2,
  B1: 3,
  B2: 4,
  C1: 5,
};

function getTopicConceptKey(topic: Topic): string {
  return topic.conceptKey?.trim() || topic.id;
}

export function buildCurriculumGraph(topics: Topic[]): KnowledgeNode[] {
  const nodes: KnowledgeNode[] = topics.map((topic, index) => ({
    topicId: topic.id,
    conceptKey: getTopicConceptKey(topic),
    titlePt: topic.titlePt,
    level: topic.level,
    prerequisiteConcepts: [...(topic.prerequisiteConcepts ?? [])],
    dependentTopicIds: [],
    estimatedMinutes: topic.estimatedMinutes,
    orderIndex: index,
  }));

  for (const node of nodes) {
    if (node.prerequisiteConcepts.length === 0) continue;
    for (const prereq of node.prerequisiteConcepts) {
      const parent = nodes.find(
        (candidate) =>
          candidate.conceptKey === prereq || candidate.topicId === prereq,
      );
      if (parent && parent.topicId !== node.topicId) {
        parent.dependentTopicIds.push(node.topicId);
      }
    }
  }

  return nodes;
}

export function getUnitPrerequisiteStatus(
  topicId: string,
  topics: Topic[],
  completedTopicIds: string[],
): PrerequisiteStatus {
  const completedSet = new Set(completedTopicIds);
  const target = topics.find((t) => t.id === topicId);

  if (!target) {
    return {
      topicId,
      unlocked: true,
      completed: completedSet.has(topicId),
      missingPrerequisites: [],
      masteryRatio: completedSet.has(topicId) ? 1 : 0,
    };
  }

  const completed = completedSet.has(topicId);
  const prereqs = target.prerequisiteConcepts ?? [];

  if (prereqs.length === 0) {
    return {
      topicId,
      unlocked: true,
      completed,
      missingPrerequisites: [],
      masteryRatio: completed ? 1 : 0,
    };
  }

  const missingPrerequisites: string[] = [];
  for (const prereqKey of prereqs) {
    const matchingTopics = topics.filter(
      (t) => getTopicConceptKey(t) === prereqKey || t.id === prereqKey,
    );
    if (matchingTopics.length === 0) {
      continue;
    }
    const satisfied = matchingTopics.some((m) => completedSet.has(m.id));
    if (!satisfied) {
      missingPrerequisites.push(matchingTopics[0].titlePt || prereqKey);
    }
  }

  const masteryRatio = Number(
    ((prereqs.length - missingPrerequisites.length) / prereqs.length).toFixed(2),
  );

  return {
    topicId,
    unlocked: missingPrerequisites.length === 0,
    completed,
    missingPrerequisites,
    masteryRatio,
  };
}

function getWeakestSkill(skillScores?: Record<SkillType, number>): {
  skill: SkillType;
  score: number;
} {
  const entries: Array<[SkillType, number]> = [
    ['listening', skillScores?.listening ?? 50],
    ['reading', skillScores?.reading ?? 50],
    ['speaking', skillScores?.speaking ?? 50],
    ['writing', skillScores?.writing ?? 50],
  ];
  entries.sort((a, b) => a[1] - b[1]);
  return { skill: entries[0][0], score: entries[0][1] };
}

function topicCoversSkill(topic: Topic, skill: SkillType): boolean {
  return topic.steps.some((step) => {
    if (skill === 'writing') {
      return step.type === 'writing_builder' || step.type === 'writing_free';
    }
    return step.type === skill;
  });
}

const SKILL_LABEL_PT: Record<SkillType, string> = {
  listening: 'Listening',
  reading: 'Reading',
  speaking: 'Speaking',
  writing: 'Writing',
};

export function getAdaptiveNextRecommendation(
  topics: Topic[],
  user: Pick<
    UserProfile,
    | 'completedTopicIds'
    | 'skillScores'
    | 'mistakeBank'
    | 'recommendedLevel'
    | 'activeLanguage'
  >,
): AdaptiveRecommendation {
  if (topics.length === 0) {
    return {
      topic: null,
      reasonPt: 'Nenhuma unidade disponível neste idioma ainda.',
      focusSkill: 'grammar',
      confidence: 'fallback',
      prerequisiteStatus: null,
      unlockedCount: 0,
      totalCount: 0,
    };
  }

  const completedSet = new Set(user.completedTopicIds);
  const statuses = topics.map((t) =>
    getUnitPrerequisiteStatus(t.id, topics, user.completedTopicIds),
  );
  const unlockedCount = statuses.filter((s) => s.unlocked).length;

  const incomplete = topics.filter((t) => !completedSet.has(t.id));
  if (incomplete.length === 0) {
    const first = topics[0];
    return {
      topic: first,
      reasonPt: 'Todas as unidades concluídas! Recomendamos revisar a base ou fazer uma micro-lição.',
      focusSkill: 'vocab',
      confidence: 'fallback',
      prerequisiteStatus: statuses[0] ?? null,
      unlockedCount,
      totalCount: topics.length,
    };
  }

  const unlockedIncomplete = incomplete.filter((_, idx) => {
    const status = statuses.find((s) => s.topicId === incomplete[idx].id);
    return status?.unlocked ?? true;
  });

  const pool = unlockedIncomplete.length > 0 ? unlockedIncomplete : incomplete;
  const { skill: weakestSkill } = getWeakestSkill(user.skillScores);

  const unresolvedMistakes = (user.mistakeBank ?? []).filter(
    (m) => !m.resolved && m.languageCode === user.activeLanguage,
  );
  const mistakeTopicIds = new Set(unresolvedMistakes.map((m) => m.topicId));

  let bestTopic = pool[0];
  let bestScore = -1;
  let bestReason = `Próxima unidade desbloqueada no nível ${bestTopic.level}.`;
  let bestFocus: SkillType | 'grammar' | 'vocab' = weakestSkill;

  for (let i = 0; i < pool.length; i += 1) {
    const candidate = pool[i];
    let score = 0;
    const reasons: string[] = [];

    if (mistakeTopicIds.has(candidate.id)) {
      score += 4;
      reasons.push('reforça erros recentes do seu caderno');
      bestFocus = 'grammar';
    }

    if (user.recommendedLevel && candidate.level === user.recommendedLevel) {
      score += 3;
      reasons.push(`alinhada ao seu nível ${candidate.level}`);
    } else if (
      user.recommendedLevel &&
      CEFR_ORDER[candidate.level] <= CEFR_ORDER[user.recommendedLevel]
    ) {
      score += 1;
    }

    if (topicCoversSkill(candidate, weakestSkill)) {
      score += 2;
      reasons.push(`fortalece ${SKILL_LABEL_PT[weakestSkill]}`);
    }

    // Small preference for earlier curriculum order
    score += Math.max(0, 1 - i * 0.05);

    if (score > bestScore) {
      bestScore = score;
      bestTopic = candidate;
      if (reasons.length > 0) {
        bestReason = `Recomendada porque ${reasons.join(' e ')}.`;
      } else {
        bestReason = `Próxima unidade desbloqueada no grafo curricular (${candidate.level}).`;
      }
    }
  }

  const bestStatus =
    statuses.find((s) => s.topicId === bestTopic.id) ?? null;

  return {
    topic: bestTopic,
    reasonPt: bestReason,
    focusSkill: bestFocus,
    confidence: unlockedIncomplete.length > 0 ? 'high' : 'medium',
    prerequisiteStatus: bestStatus,
    unlockedCount,
    totalCount: topics.length,
  };
}
