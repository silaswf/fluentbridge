/**
 * @file src/utils/__tests__/curriculumPlanner.test.ts
 * @description F2 — Testes do planejador curricular: determinismo nos 17 idiomas, ordem de pré-requisitos, ciclos sem exceção, módulos e can-do.
 */
import { describe, expect, it } from 'vitest';
import { loadLanguageCourseData } from '../../data/courseLoader';
import { LANGUAGE_COURSES_META } from '../../data/platformDefaults';
import type { Topic } from '../../types/learning';
import { getLanguageBlueprint } from '../../data/curriculum/blueprints';
import { planCurriculum } from '../curriculum/curriculumPlanner';

const CODES = LANGUAGE_COURSES_META.map((course) => course.code);

function syntheticTopic(
  id: string,
  titlePt: string,
  conceptKey: string,
  prerequisites: string[] = [],
): Topic {
  return {
    id,
    languageCode: 'en',
    titlePt,
    titleEn: titlePt,
    subtitle: titlePt,
    level: 'A1',
    estimatedMinutes: 10,
    icon: 'Sparkles',
    color: 'blue',
    conceptKey,
    prerequisiteConcepts: prerequisites,
    topicTipsSummary: [],
    steps: [],
  };
}

describe('F2 — planejador curricular determinístico', () => {
  it('ordena os 17 idiomas de forma determinística e conforme o blueprint', async () => {
    for (const code of CODES) {
      const bp = getLanguageBlueprint(code);
      const bundle = await loadLanguageCourseData(code);
      const first = planCurriculum(code, bundle.topics).topics.map((topic) => topic.id);
      const second = planCurriculum(code, bundle.topics).topics.map((topic) => topic.id);

      expect(first, `${code}: planejamento não determinístico`).toEqual(second);
      expect(first.length).toBeGreaterThanOrEqual(bp.minUnits);
      expect(first.length).toBeLessThanOrEqual(bp.maxUnits);
      expect(new Set(first).size).toBe(first.length);
      expect(bundle.topics.map((topic) => topic.id)).toEqual(first);

      for (const level of ['A1', 'A2', 'B1', 'B2', 'C1'] as const) {
        const count = bundle.topics.filter((topic) => topic.level === level).length;
        expect(count, `${code}: ${level}`).toBeGreaterThanOrEqual(bp.minUnitsPerLevel[level]);
        expect(count, `${code}: ${level}`).toBeLessThanOrEqual(bp.maxUnitsPerLevel[level]);
      }

      const orders = bundle.topics.map((topic) => topic.syllabusOrder);
      expect(orders).toEqual(Array.from({ length: first.length }, (_, index) => index));
    }
  }, 180000);

  it('A1 de inglês coloca gramática antes da 5ª posição e módulos coesos (≥5 unidades)', async () => {
    const { topics } = await loadLanguageCourseData('en');
    const a1 = topics.filter((topic) => topic.level === 'A1');
    const grammarIndex = a1.findIndex((topic) =>
      topic.steps.some(
        (step) => step.type === 'tip' && step.tip.category === 'grammar',
      ),
    );
    expect(grammarIndex).toBeGreaterThanOrEqual(0);
    expect(grammarIndex).toBeLessThan(5);

    for (const level of ['A1', 'A2', 'B1', 'B2', 'C1'] as const) {
      const levelTopics = topics.filter((topic) => topic.level === level);
      const modules = new Map<string, number>();
      for (const topic of levelTopics) {
        const title = topic.moduleTitlePt ?? '';
        modules.set(title, (modules.get(title) ?? 0) + 1);
        expect(topic.canDoPt?.trim().length ?? 0).toBeGreaterThan(0);
        expect(topic.conceptKey?.trim().length ?? 0).toBeGreaterThan(0);
      }
      expect(modules.size).toBeGreaterThanOrEqual(5);
      for (const count of modules.values()) {
        expect(count).toBeGreaterThanOrEqual(5);
        expect(count).toBeLessThanOrEqual(7);
      }
    }

    const titles = topics.map((topic) => `${topic.level}::${topic.moduleTitlePt}`);
    const uniqueGroups = new Set<string>();
    let previous = '';
    for (const title of titles) {
      if (title !== previous) uniqueGroups.add(title);
      previous = title;
    }
    expect(uniqueGroups.size).toBeGreaterThanOrEqual(25);
    const withPrerequisite = topics.filter(
      (topic) =>
        (topic.prerequisiteConcepts?.length ?? 0) > 0 ||
        Boolean(topic.derivedPrerequisiteConcept),
    );
    expect(withPrerequisite.length).toBeGreaterThanOrEqual(topics.length - 5);
  }, 30000);

  it('respeita pré-requisito explícito mesmo quando o rank sugeriria o contrário', () => {
    const dependent = syntheticTopic('zz-dependent', 'Alpha', 'concept_b', ['concept_a']);
    const base = syntheticTopic('aa-base', 'Zulu', 'concept_a');
    const plan = planCurriculum('en', [dependent, base]);
    expect(plan.topics.map((topic) => topic.id)).toEqual(['aa-base', 'zz-dependent']);
  });

  it('ciclo sintético não lança e registra diagnóstico', () => {
    const a = syntheticTopic('cycle-a', 'Ciclo A', 'cycle_a', ['cycle_b']);
    const b = syntheticTopic('cycle-b', 'Ciclo B', 'cycle_b', ['cycle_a']);
    const plan = planCurriculum('en', [a, b]);
    expect(plan.topics.length).toBe(2);
    expect(plan.diagnostics.cycles).toContain('A1');
  });
});
