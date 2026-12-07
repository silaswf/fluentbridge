/**
 * @file src/utils/__tests__/f8HotfixAndIntegration.test.ts
 * @description F8 Hotfix (H01–H14) — Testes unitários e de integração garantindo persistência seletiva de erros, proibição de pronúncia sem áudio, bloqueio de auto-conclusão em metas ambíguas, detecção de repetição, negação Satzklammer/İ e isolamento de cenários livres.
 * @exports (testes)
 */
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { addConfirmedTutorMistake } from '../mistakeBank';
import { classifyError } from '../tutor/errorTaxonomy';
import {
  evaluateMission,
  evaluateMissionDeterministic,
  legacyGoalToRubric,
} from '../tutor/tutorMissionRubric';
import { scoreTutorSession } from '../tutor/tutorSessionScoring';

describe('F8 Hotfix H01–H14 — Garantias Pedagógicas & Integração', () => {
  it('H01/H03: bloqueia negação alemã com Satzklammer e negação turca com İ maiúsculo mesmo com IA positiva', () => {
    const goal = legacyGoalToRubric('Pedir a conta', 0);

    const deRes = evaluateMission(
      goal,
      ['Ich möchte die Rechnung noch nicht bezahlen, danke.'],
      { languageCode: 'de', semanticSignal: { status: 'completed' } },
    );
    expect(deRes.status).toBe('contradicted');
    expect(deRes.completed).toBe(false);

    const trRes = evaluateMission(
      goal,
      ['İstemiyorum, şimdi hesabı getirmeyin lütfen.'],
      { languageCode: 'tr', semanticSignal: { status: 'completed' } },
    );
    expect(trRes.status).toBe('contradicted');
    expect(trRes.completed).toBe(false);
  });

  it('H02: detecta repetição mecânica entre 2 turnos idênticos e stuffing de 4+ palavras sem conceder bônus', () => {
    const delta = scoreTutorSession(
      {
        xpEarned: 35,
        studentTurns: [
          'addition addition addition addition addition',
          'addition addition addition addition addition',
        ],
        missionStatuses: ['completed'],
      },
      'B1',
    );
    expect(delta.repetitionDetected).toBe(true);
    expect(delta.protectedNeutral).toBe(true);
    expect(delta.speakingDelta).toBe(0);
    expect(delta.masteryDelta).toBe(0);
  });

  it('H07 + Regra estrita: nunca diagnostica pronunciation apenas por texto ou STT; aceita apenas evidência acústica válida', () => {
    const textOnly = classifyError('I want a coffee', 'I would like a coffee', 'en');
    expect(textOnly).not.toContain('pronunciation');

    const sttOnly = classifyError(
      'Quanto custa?',
      'Quanto custa?',
      'pt',
      { source: 'stt_only', sttTranscript: 'Quanto custa', confidence: 0.95 },
    );
    expect(sttOnly).not.toContain('pronunciation');

    const validAcoustic = classifyError(
      'Thought',
      'Thought',
      'en',
      { source: 'acoustic', phoneticScore: 0.42, confidence: 0.88 },
    );
    expect(validAcoustic).toContain('pronunciation');
  });

  it('H09: addConfirmedTutorMistake persiste erro confirmado sem duplicar e ignora unknown/não confirmado', () => {
    let bank = addConfirmedTutorMistake([], {
      languageCode: 'en',
      topicId: 'sc-en-1',
      topicTitle: 'Café',
      prompt: 'Order a coffee',
      studentAnswer: 'I have 25 years and I want a coffee',
      expectedAnswer: "I'm 25 years old and I'd like a coffee",
      explanation: 'Idade em inglês usa to be.',
      errorTag: 'vocabulary',
      confirmed: true,
    });
    expect(bank).toHaveLength(1);
    expect(bank[0].errorTag).toBe('vocabulary');

    // Repetição na mesma sessão não duplica
    bank = addConfirmedTutorMistake(bank, {
      languageCode: 'en',
      topicId: 'sc-en-1',
      topicTitle: 'Café',
      prompt: 'Order a coffee',
      studentAnswer: 'I have 25 years and I want a coffee',
      expectedAnswer: "I'm 25 years old and I'd like a coffee",
      explanation: 'Idade em inglês usa to be.',
      errorTag: 'vocabulary',
      confirmed: true,
    });
    expect(bank).toHaveLength(1);

    // Unknown nunca entra
    bank = addConfirmedTutorMistake(bank, {
      languageCode: 'en',
      topicId: 'sc-en-1',
      topicTitle: 'Café',
      prompt: 'Order',
      studentAnswer: 'Could I have a latte?',
      expectedAnswer: 'May I have a latte?',
      explanation: 'Alternative',
      errorTag: 'unknown',
      confirmed: true,
    });
    expect(bank).toHaveLength(1);
  });

  it('H13: meta ambígua sem slots nunca auto-conclui na Camada 1 apenas por contagem de palavras', () => {
    const ambiguousGoal = legacyGoalToRubric('Descrever sua rotina de trabalho com clareza', 0);
    expect(ambiguousGoal.ambiguous).toBe(true);

    const layer1Only = evaluateMissionDeterministic(
      ambiguousGoal,
      ['Today the weather outside is very sunny and warm in my city.'],
      'en',
    );
    expect(layer1Only.completed).toBe(false);
    expect(layer1Only.status).toBe('partial');

    const withAiSignal = evaluateMission(
      ambiguousGoal,
      ['I start my workday at nine and review client messages first.'],
      {
        languageCode: 'en',
        semanticSignal: {
          status: 'completed',
          evidence: ['start my workday at nine'],
          reason: 'Learner clearly described work routine.',
        },
      },
    );
    expect(withAiSignal.completed).toBe(true);
    expect(withAiSignal.status).toBe('completed');
  });

  it('H12: bônus de missões em AITutor sempre envia isBonusOnly: true para não colidir com :main do Turno 3', () => {
    const aiTutorSrc = readFileSync(
      path.join(process.cwd(), 'src', 'components', 'AITutor.tsx'),
      'utf8',
    );
    expect(aiTutorSrc).toContain('isBonusOnly: true');
    expect(aiTutorSrc).not.toContain('isBonusOnly: awardedThisTurn');
  });

  it('H02 & H04: frases naturais de 4 palavras não sofrem falso positivo de repetição e "Pedir desculpas" mapeia para apologize', () => {
    const natural = scoreTutorSession(
      {
        xpEarned: 35,
        studentTurns: ['I think I can', 'One coffee, one tea', 'Thank you very much'],
        missionStatuses: ['completed'],
        targetWordsUsedCount: 2,
      },
      'A2',
    );
    expect(natural.repetitionDetected).toBe(false);
    expect(natural.protectedNeutral).toBe(false);
    expect(natural.masteryDelta).toBeGreaterThan(0);

    const rubric = legacyGoalToRubric('Pedir desculpas pelo imprevisto', 0);
    expect(rubric.speechAct).toBe('apologize');
    const evalOk = evaluateMissionDeterministic(
      rubric,
      ['I am really sorry about that mistake.'],
      'en',
    );
    expect(evalOk.completed).toBe(true);
  });
});
