/**
 * @file src/utils/__tests__/tutorLegacyCharacterization.test.ts
 * @description F8.0 — Suíte de caracterização do Tutor IA legado com `CURRICULUM_FLAGS.tutorPedagogy === false`: garante isolamento 100% do comportamento anterior.
 * @exports (testes)
 */
import { describe, expect, it } from 'vitest';
import { CURRICULUM_FLAGS } from '../../config/curriculumFlags';
import {
  extractPartialReplyEnFromJsonStream,
  generateTutorReply,
  parseSseGeminiChunk,
} from '../aiTutorEngine';
import {
  evaluateScenarioMissions,
  parsePedagogicalMemory,
} from '../../components/tutor/tutorHelpers';
import { AI_TUTOR_SCENARIOS } from '../../data/tutorScenarios';

describe('F8.0 — Caracterização do Tutor IA Legado & Rollback (tutorPedagogy=false)', () => {
  it('flag global CURRICULUM_FLAGS.tutorPedagogy está ativa (true) após aprovação v22.0.2', () => {
    expect(CURRICULUM_FLAGS.tutorPedagogy).toBe(true);
  });

  it('parsePedagogicalMemory extrai weakWords e recentMistakes no formato legado', () => {
    const parsed = parsePedagogicalMemory(
      'Vocabulário prioritário do aluno no SRS para reforçar naturalmente na conversa: ticket, boarding. Erros recentes do aluno no Caderno de Erros para corrigir com delicadeza se surgirem: I have 20 years -> I am 20 years old.',
    );
    expect(parsed.weakWords).toEqual(['ticket', 'boarding']);
    expect(parsed.recentMistakes.length).toBe(1);
  });

  it('evaluateScenarioMissions preserva comportamento legado exato quando flag está desligada (rollback)', () => {
    const prev = CURRICULUM_FLAGS.tutorPedagogy;
    CURRICULUM_FLAGS.tutorPedagogy = false;
    try {
      const res = evaluateScenarioMissions(
        ['Pedir um café', 'Perguntar o preço'],
        ['I would like a coffee, please.'],
      );
      expect(res).toEqual([true, false]);
    } finally {
      CURRICULUM_FLAGS.tutorPedagogy = prev;
    }
  });

  it('parseSseGeminiChunk e extractPartialReplyEnFromJsonStream mantêm contrato de streaming', () => {
    const text = parseSseGeminiChunk(
      'data: {"candidates":[{"content":{"parts":[{"text":"{\\"replyEn\\":\\"Hello"}]}}]}',
    );
    expect(text).toContain('replyEn');
    const partial = extractPartialReplyEnFromJsonStream(
      '{"replyEn":"Hello, how can I help',
    );
    expect(partial).toBe('Hello, how can I help');
  });

  it('generateTutorReply offline retorna fallback legado sem campos F8 quando tutorPedagogy=false (rollback)', async () => {
    const prev = CURRICULUM_FLAGS.tutorPedagogy;
    CURRICULUM_FLAGS.tutorPedagogy = false;
    try {
      const scenario = AI_TUTOR_SCENARIOS[0];
      const reply = await generateTutorReply({
        scenario,
        history: [],
        userText: 'I have 25 years and I want a coffee',
      });
      expect(reply.usedGemini).toBe(false);
      expect(reply.replyEn.length).toBeGreaterThan(0);
      expect(reply.correctedEn).toBeDefined();
      expect(reply.errorTags).toBeUndefined();
      expect(reply.missionEvaluation).toBeUndefined();
    } finally {
      CURRICULUM_FLAGS.tutorPedagogy = prev;
    }
  });
});
