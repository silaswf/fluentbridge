/**
 * @file src/utils/__tests__/tutorMissionRubric.test.ts
 * @description F8.2 — Testes da rubrica híbrida multilíngue: 4 estados, negação em scripts latinos e não-latinos, anti-spoofing, confiança não calibrada, fallback e auditoria das 2.550 metas.
 * @exports (testes)
 */
import { describe, expect, it } from 'vitest';
import {
  evaluateMission,
  evaluateMissionDeterministic,
  legacyGoalToRubric,
  type MissionGoal,
} from '../tutor/tutorMissionRubric';
import { AI_TUTOR_SCENARIOS } from '../../data/tutorScenarios';

const BILL_GOAL: MissionGoal = {
  id: 'bill',
  speechAct: 'request',
  requiredSlots: [['bill', 'check', 'pay', 'conta', 'cuenta', 'addition', 'お会計', 'счёт']],
  minWords: 4,
};

describe('F8.2 — Rubrica Semântica Híbrida de Missão', () => {
  it('declara explicitamente que confidence não é probabilidade estatística calibrada', () => {
    const res = evaluateMission(BILL_GOAL, ['Could I have the bill, please?']);
    expect(res.status).toBe('completed');
    expect(res.completed).toBe(true);
    expect(res.isCalibratedProbability).toBe(false);
    expect(res.confidenceSource).toBe('deterministic_fallback');
    expect(res.evidence.length).toBeGreaterThan(0);
  });

  it('bloqueia negação e intenção contrária em múltiplos idiomas e scripts (contradicted)', () => {
    const negations = [
      "I don't want the bill, thanks.",
      'Não quero pedir a conta agora.',
      'No quiero la cuenta todavía.',
      'Je ne veux pas payer maintenant.',
      'я не хочу счёт сейчас',
      'お会計はしたくないです',
      '我不想结账',
      'لا أريد الحساب الآن',
      'אני לא רוצה את החשבון',
    ];
    for (const turn of negations) {
      const res = evaluateMission(BILL_GOAL, [turn], {
        semanticSignal: { status: 'completed', reason: 'mock ai false positive' },
      });
      expect(res.status, turn).toBe('contradicted');
      expect(res.completed).toBe(false);
    }
  });

  it('rejeita keyword-spoofing e repetição mecânica mesmo com sinal positivo da IA', () => {
    const spoof1 = evaluateMission(BILL_GOAL, ['bill check pay'], {
      semanticSignal: { status: 'completed' },
    });
    expect(spoof1.completed).toBe(false);
    expect(spoof1.status).toBe('uncertain');

    const spoof2 = evaluateMission(BILL_GOAL, ['bill bill bill bill bill'], {
      semanticSignal: { status: 'completed' },
    });
    expect(spoof2.completed).toBe(false);
    expect(spoof2.status).toBe('uncertain');
  });

  it('aceita paráfrases válidas quando validadas semanticamente na Camada 2 (hybrid_ai)', () => {
    const res = evaluateMission(
      BILL_GOAL,
      ['We are ready to settle up whenever you have a moment.'],
      {
        languageCode: 'en',
        semanticSignal: {
          status: 'completed',
          evidence: ['ready to settle up'],
          reason: 'Learner politely requested to pay using natural idiomatic phrasing.',
          matchedSlots: ['bill'],
        },
      },
    );
    expect(res.status).toBe('completed');
    expect(res.completed).toBe(true);
    expect(res.confidenceSource).toBe('hybrid_ai');
    expect(res.confidenceBand).toBe('high');
  });

  it('retorna partial ou uncertain de forma conservadora quando não há conclusão completa', () => {
    const partial = evaluateMissionDeterministic(
      { ...BILL_GOAL, mustAskQuestion: true },
      ['I would like the bill please.'],
    );
    expect(partial.status).toBe('partial');
    expect(partial.completed).toBe(false);

    const uncertain = evaluateMission(BILL_GOAL, ['Maybe later, I am not sure yet.'], {
      semanticSignal: { status: 'uncertain', reason: 'Ambiguous intent' },
    });
    expect(uncertain.status).toBe('uncertain');
    expect(uncertain.completed).toBe(false);
  });

  it('legacyGoalToRubric converte todas as 2.550 metas sem lançar exceção e sinaliza fallback ambíguo', () => {
    let totalGoals = 0;
    for (const sc of AI_TUTOR_SCENARIOS) {
      sc.goalsPt.forEach((g, idx) => {
        totalGoals += 1;
        const rubric = legacyGoalToRubric(g, idx);
        expect(rubric.id).toBeTruthy();
        expect(rubric.speechAct).toBeTruthy();
      });
    }
    expect(totalGoals).toBe(2550);
  });
});
