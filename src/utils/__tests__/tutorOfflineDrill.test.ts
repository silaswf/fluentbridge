/**
 * @file src/utils/__tests__/tutorOfflineDrill.test.ts
 * @description F9 — Testes do fallback offline honesto do Tutor IA: drill determinístico nos 17 idiomas, cobertura mínima de 3 palavras da unidade, ausência total de falas canned, avaliador local (incl. CJK) e XP proporcional sem ganho fixo de skill.
 * @exports tutorOfflineDrillTests
 */
import { describe, expect, it } from 'vitest';
import type { AITutorScenario, LanguageCode } from '../../types/learning';
import { CURRICULUM_FLAGS } from '../../config/curriculumFlags';
import { generateTutorReply } from '../aiTutorEngine';
import { detectPedagogicalLeak } from '../curriculum/languageDetector';
import {
  buildOfflineDrill,
  calculateOfflineDrillXp,
  evaluateOfflineDrill,
  getOfflineNotice,
  tokenizeDrillSentence,
} from '../tutor/tutorOfflineDrill';
import { scoreTutorSession } from '../tutor/tutorSessionScoring';

const LANGUAGES: LanguageCode[] = [
  'en', 'es', 'fr', 'it', 'de', 'ru', 'ja', 'zh',
  'ar', 'nl', 'af', 'sv', 'tr', 'he', 'nb', 'da', 'pt',
];

const TARGET_WORDS = ['resilient', 'threshold', 'allocate', 'plausible'];
const SENTENCES = [
  'Urban planners must allocate resources to resilient infrastructure.',
  'Communities set a clear threshold for acceptable noise levels.',
  'A plausible solution can still fail without careful planning.',
  'Residents described a resilient response to the flooding.',
];

const scenario: AITutorScenario = {
  id: 'offline-test-scenario',
  languageCode: 'en',
  titlePt: 'Teste offline',
  titleEn: 'Offline test',
  level: 'B2',
  personaName: 'Emma',
  personaRole: 'Admissions advisor',
  settingPt: 'Conversa sobre um curso universitário.',
  goalsPt: ['Pedir informações sobre o curso'],
  openingEn: 'Good morning! How can I help you today?',
  openingPt: 'Bom dia! Como posso ajudar?',
  initialSuggestions: [
    'I would like to know more about the schedule.',
    'Could you explain the application threshold?',
  ],
};

describe('F9 — Fallback offline honesto do Tutor IA', () => {
  it('mantém a flag ativa por padrão (rollback explícito via código)', () => {
    expect(CURRICULUM_FLAGS.tutorOfflineDrill).toBe(true);
  });

  it('gera sempre 3 tarefas determinísticas nos 17 idiomas, sem vazamento de PT no aviso', () => {
    for (const languageCode of LANGUAGES) {
      const drill = buildOfflineDrill({
        languageCode,
        level: 'B2',
        targetWords: TARGET_WORDS,
        sentences: SENTENCES,
        seed: 42,
      });
      expect(drill.tasks).toHaveLength(3);
      expect(drill.tasks.map((task) => task.type)).toEqual([
        'word_bank',
        'gap_fill',
        'speak_aloud',
      ]);
      const again = buildOfflineDrill({
        languageCode,
        level: 'B2',
        targetWords: TARGET_WORDS,
        sentences: SENTENCES,
        seed: 42,
      });
      expect(again).toEqual(drill);

      const notice = getOfflineNotice(languageCode);
      expect(notice.pt).toContain('offline');
      expect(notice.target.trim().length).toBeGreaterThan(10);
      if (languageCode !== 'pt') {
        const leak = detectPedagogicalLeak(
          { question: notice.target },
          languageCode,
          'B2',
        );
        expect(leak.leak, `aviso offline com PT em ${languageCode}`).toBe(false);
      }
    }
  });

  it('usa pelo menos 3 palavras da unidade quando o conteúdo da unidade as contém', () => {
    const drill = buildOfflineDrill({
      languageCode: 'en',
      level: 'B2',
      targetWords: TARGET_WORDS,
      sentences: SENTENCES,
      seed: 7,
    });
    expect(drill.targetWordsUsed.length).toBeGreaterThanOrEqual(3);
    expect(drill.targetWordsUsed.every((word) => TARGET_WORDS.includes(word))).toBe(true);
    expect(drill.source).toBe('unit');
  });

  it('tokeniza CJK em múltiplas unidades (word bank não degenera em 1 token)', () => {
    expect(tokenizeDrillSentence('このユニットのドリルで練習しましょう。', 'ja').length).toBeGreaterThan(2);
    expect(tokenizeDrillSentence('我们用本单元的练习来训练吧。', 'zh').length).toBeGreaterThan(2);
    const drill = buildOfflineDrill({
      languageCode: 'ja',
      level: 'B2',
      targetWords: ['練習'],
      sentences: ['このユニットのドリルで練習しましょう。', '明日は新しい文法を勉強します。'],
      seed: 3,
    });
    const wordBank = drill.tasks[0];
    if (wordBank.type !== 'word_bank') throw new Error('primeira tarefa deve ser word_bank');
    expect(wordBank.tokens.length).toBeGreaterThan(2);
  });

  it('sem chave de IA não retorna nenhuma fala canned do banco antigo', async () => {
    const result = await generateTutorReply({
      scenario,
      history: [],
      userText: 'I would like to know more about the course.',
      geminiApiKey: undefined,
    });
    expect(result.usedGemini).toBe(false);
    expect(result.offlineMode).toBe(true);
    expect(result.suggestions).toEqual([]);
    const canned = [
      'Great question! Yes, we can certainly arrange that.',
      'That makes total sense. Could you clarify one small detail',
      'Which option works best for your schedule?',
    ];
    for (const phrase of canned) {
      expect(result.replyEn).not.toContain(phrase);
      expect(result.replyPt).not.toContain(phrase);
    }
    expect(result.replyPt).toContain('offline');
  });

  it('avalia as tarefas localmente e concede XP proporcional (nunca fixo)', () => {
    const drill = buildOfflineDrill({
      languageCode: 'en',
      level: 'B2',
      targetWords: TARGET_WORDS,
      sentences: SENTENCES,
      seed: 11,
    });
    const responses: Record<string, string> = {};
    for (const task of drill.tasks) {
      if (task.type === 'word_bank') responses[task.id] = task.answer;
      if (task.type === 'gap_fill') responses[task.id] = task.answer;
      if (task.type === 'speak_aloud') responses[task.id] = task.target;
    }
    const perfect = evaluateOfflineDrill(drill, responses);
    expect(perfect.correct).toBe(3);
    expect(perfect.percent).toBe(100);
    expect(perfect.xp).toBe(calculateOfflineDrillXp(3, 3));

    const empty = evaluateOfflineDrill(drill, {});
    expect(empty.correct).toBe(0);
    expect(empty.xp).toBe(0);
    expect(calculateOfflineDrillXp(3, 3)).toBeGreaterThan(calculateOfflineDrillXp(1, 3));
    expect(calculateOfflineDrillXp(0, 3)).toBe(0);
    expect(calculateOfflineDrillXp(3, 3)).toBeLessThanOrEqual(25);
  });

  it('scoring offline não concede ganho fixo de skill nem domínio, e respeita o teto de XP', () => {
    const delta = scoreTutorSession(
      {
        xpEarned: 25,
        studentTurns: ['The threshold is clear.'],
        missionStatuses: [],
        offlineDrill: true,
      },
      'B2',
    );
    expect(delta.xpEarned).toBe(25);
    expect(delta.speakingDelta).toBe(0);
    expect(delta.writingDelta).toBe(0);
    expect(delta.masteryDelta).toBe(0);
    expect(delta.protectedNeutral).toBe(false);

    const capped = scoreTutorSession(
      {
        xpEarned: 999,
        studentTurns: ['Anything'],
        missionStatuses: [],
        offlineDrill: true,
      },
      'C1',
    );
    expect(capped.xpEarned).toBe(25);
  });
});
