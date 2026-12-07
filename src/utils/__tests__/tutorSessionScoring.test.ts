/**
 * @file src/utils/__tests__/tutorSessionScoring.test.ts
 * @description F8.5 — Testes de proteção de pontuação e domínio em sessões do Tutor IA (uncertain neutro, contradicted não-destrutivo, anti-repetição).
 * @exports (testes)
 */
import { describe, expect, it } from 'vitest';
import { scoreTutorSession } from '../tutor/tutorSessionScoring';

describe('F8.5 — Proteção de Pontuação e Domínio (scoreTutorSession)', () => {
  it('uncertain não concede nem remove domínio/skills (delta neutro 0)', () => {
    const delta = scoreTutorSession(
      {
        xpEarned: 35,
        studentTurns: ['Maybe', 'I am not sure'],
        missionStatuses: ['uncertain', 'uncertain'],
      },
      'B1',
    );
    expect(delta.protectedNeutral).toBe(true);
    expect(delta.speakingDelta).toBe(0);
    expect(delta.writingDelta).toBe(0);
    expect(delta.masteryDelta).toBe(0);
  });

  it('contradicted nunca zera nem reduz progresso anterior', () => {
    const delta = scoreTutorSession(
      {
        xpEarned: 35,
        studentTurns: ["I don't want to order anything right now."],
        missionStatuses: ['contradicted'],
      },
      'B2',
    );
    expect(delta.speakingDelta).toBe(0);
    expect(delta.writingDelta).toBe(0);
    expect(delta.masteryDelta).toBe(0);
  });

  it('progresso parcial preserva progresso e concede crédito moderado positivo', () => {
    const delta = scoreTutorSession(
      {
        xpEarned: 35,
        studentTurns: [
          'Hello, I have a reservation under Silva.',
          'Could you confirm the check-out time?',
        ],
        missionStatuses: ['completed', 'partial'],
        targetWordsUsedCount: 2,
      },
      'B1',
    );
    expect(delta.protectedNeutral).toBe(false);
    expect(delta.speakingDelta).toBeGreaterThan(0);
    expect(delta.masteryDelta).toBeGreaterThan(0);
  });

  it('detecta repetição mecânica e impede ganho de skill/domínio', () => {
    const delta = scoreTutorSession(
      {
        xpEarned: 35,
        studentTurns: [
          'coffee coffee coffee coffee coffee coffee',
          'coffee coffee coffee coffee coffee coffee',
          'coffee coffee coffee coffee coffee coffee',
        ],
        missionStatuses: ['completed'],
        targetWordsUsedCount: 5,
      },
      'A2',
    );
    expect(delta.repetitionDetected).toBe(true);
    expect(delta.speakingDelta).toBe(0);
    expect(delta.masteryDelta).toBe(0);
  });
});
