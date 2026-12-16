/**
 * @file src/utils/__tests__/cycle7Matrix.test.ts
 * @description Ciclo 7 (M0–M3) — Testes de regressão da matriz curricular dos 17 idiomas: 0 pré-requisitos não resolvidos, 0 ciclos, 17/17 syllabi curados, >=900 palavras únicas por idioma, EN com 146 unidades coesas e 0 textProfilePending, e migração v3 preservando todos os aliases legados.
 * @exports none
 */
import { describe, expect, it } from 'vitest';
import {
  LANGUAGE_CURRICULUM_BLUEPRINT,
  getLanguageBlueprint,
} from '../../data/curriculum/blueprints';
import { loadLanguageCourseData } from '../../data/courseLoader';
import { auditLanguage, evaluateCurriculumAudit } from '../curriculum/contentAudit';
import {
  CURRENT_CURRICULUM_SCHEMA_VERSION,
  LEGACY_TOPIC_ID_ALIASES,
  migrateUserCurriculumState,
  resolveCanonicalTopicId,
} from '../curriculum/migrateState';
import type { LanguageCode, UserProfile } from '../../types/learning';

const ALL_LANGS = Object.keys(LANGUAGE_CURRICULUM_BLUEPRINT) as LanguageCode[];

describe('Ciclo 7 (M0–M3) — Matriz curricular coesa dos 17 idiomas', () => {
  it(
    'todos os 17 idiomas têm 0 prereqs não resolvidos, 0 ciclos, syllabus 100% curado e >= minUniqueWords (900)',
    async () => {
      const reports = [];
      for (const lang of ALL_LANGS) {
        const bp = getLanguageBlueprint(lang);
        const course = await loadLanguageCourseData(lang);
        const report = auditLanguage(lang, course.topics, course.vocab, course.diagnostics);
        reports.push(report);

        expect(report.diagnostics?.unresolvedPrerequisites?.length ?? 0, `${lang} unresolvedPrerequisites`).toBe(0);
        expect(report.diagnostics?.cycles?.length ?? 0, `${lang} cycles`).toBe(0);
        expect(report.diagnostics?.derivedSyllabusCount ?? 0, `${lang} derivedSyllabusCount`).toBe(0);
        expect(report.topicCount, `${lang} minUnits`).toBeGreaterThanOrEqual(bp.minUnits);
        expect(report.topicCount, `${lang} maxUnits`).toBeLessThanOrEqual(bp.maxUnits);
        expect(report.uniqueWords, `${lang} uniqueWords`).toBeGreaterThanOrEqual(bp.minUniqueWords);
        expect(report.textProfilePending, `${lang} textProfilePending`).toBe(0);
      }

      const evaluation = evaluateCurriculumAudit(reports);
      expect(evaluation.ok, evaluation.failures.map((f) => `${f.languageCode}:${f.metric}=${f.value}`).join('; ')).toBe(true);
    },
    180_000,
  );

  it(
    'Inglês (en) tem 146 unidades coesas (A1=26, A2=30, B1=30, B2=30, C1=30) e 0 textProfilePending',
    async () => {
      const course = await loadLanguageCourseData('en');
      expect(course.topics).toHaveLength(146);

      const byLevel: Record<string, number> = {};
      for (const t of course.topics) {
        byLevel[t.level] = (byLevel[t.level] ?? 0) + 1;
      }
      expect(byLevel).toEqual({ A1: 26, A2: 30, B1: 30, B2: 30, C1: 30 });

      const pending = course.topics.filter((t) => t.textProfilePending);
      expect(pending.map((t) => t.id)).toEqual([]);
    },
    60_000,
  );

  it('migrateUserCurriculumState v3 remapeia todos os 13 LEGACY_TOPIC_ID_ALIASES sem perder progresso', () => {
    expect(CURRENT_CURRICULUM_SCHEMA_VERSION).toBe(3);
    const aliasEntries = Object.entries(LEGACY_TOPIC_ID_ALIASES);
    // 4 do Ciclo 7 (EN) + 9 do C8.3 CUR-07 (fr×2, it, nl, zh×2, pt, af, ru)
    expect(aliasEntries).toHaveLength(13);

    for (const [legacy, canonical] of aliasEntries) {
      expect(resolveCanonicalTopicId(legacy)).toBe(canonical);
    }

    const legacyUser: UserProfile = {
      id: 'u-legacy-v2',
      name: 'Aluno Teste',
      email: 'teste@example.com',
      role: 'student',
      xp: 350,
      streak: 5,
      completedTopicIds: ['en-v4-a1-2', 'en-v4-a1-3', 'greetings-a1'],
      placementSkippedTopicIds: ['en-v4-a1-6', 'en-v9-a1-7'],
      topicStepProgress: {
        'en-v4-a1-2': { stepIdx: 3, completedSteps: [0, 1, 2], totalSteps: 10, updatedAt: '2026-12-01T10:00:00Z' },
        'en-v9-a1-7': { stepIdx: 2, completedSteps: [0, 1], totalSteps: 10, updatedAt: '2026-12-02T10:00:00Z' },
        'family-home-a1': { stepIdx: 1, completedSteps: [0], totalSteps: 10, updatedAt: '2026-12-01T08:00:00Z' },
      },
      curriculumSchemaVersion: 2,
    } as unknown as UserProfile;

    const migrated = migrateUserCurriculumState(legacyUser);
    expect(migrated.curriculumSchemaVersion).toBe(3);
    expect(migrated.completedTopicIds).toContain('en-v9-a1-4');
    expect(migrated.completedTopicIds).toContain('en-v9-a1-5');
    expect(migrated.completedTopicIds).toContain('greetings-a1');
    expect(migrated.completedTopicIds).not.toContain('en-v4-a1-2');
    expect(migrated.completedTopicIds).not.toContain('en-v4-a1-3');

    expect(migrated.placementSkippedTopicIds).toContain('en-v9-a1-3');
    expect(migrated.placementSkippedTopicIds).toContain('family-home-a1');
    expect(migrated.placementSkippedTopicIds).not.toContain('en-v4-a1-6');
    expect(migrated.placementSkippedTopicIds).not.toContain('en-v9-a1-7');

    expect(migrated.topicStepProgress?.['en-v9-a1-4']?.stepIdx).toBe(3);
    expect(migrated.topicStepProgress?.['family-home-a1']?.stepIdx).toBe(2);
    expect(migrated.topicStepProgress?.['en-v4-a1-2']).toBeUndefined();
    expect(migrated.topicStepProgress?.['en-v9-a1-7']).toBeUndefined();
  });
});
