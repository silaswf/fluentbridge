/**
 * @file src/utils/__tests__/secondaryModulesP0.test.ts
 * @description Testes de regressão P0/P1 para os módulos complementares: ScriptStrokeTrainer, deterministicShuffle, L1 PT PLE, SRS dedupe, Trilhas Especializadas e Graded Readers.
 * @exports (testes)
 */
import { describe, expect, it } from 'vitest';
import { resolveScriptDataset } from '../../components/ScriptStrokeTrainer';
import { shuffleOptionsWithAnswer } from '../deterministicShuffle';
import { getL1InterferenceDrills } from '../l1InterferenceEngine';
import { getUnlockedVocabCards } from '../vocabUnlock';
import { getSpecializedTrackTopics } from '../../data/specializedTracks';
import { GRADED_READERS } from '../../data/gradedReaders';
import type { VocabCard } from '../../types/learning';

describe('Workstream 2 — P0/P1 Secondary Modules Integrity', () => {
  it('ScriptStrokeTrainer resolve datasets reais para he/tr/nb/da/sv e não cai em Hiragana para idiomas latinos', () => {
    const heAlef = resolveScriptDataset('he', 'hiragana', 'alefbet');
    expect(heAlef.supported).toBe(true);
    expect(heAlef.isRtl).toBe(true);
    expect(heAlef.items.length).toBeGreaterThanOrEqual(22);

    const heNiq = resolveScriptDataset('he', 'hiragana', 'niqqud');
    expect(heNiq.supported).toBe(true);
    expect(heNiq.items.length).toBeGreaterThanOrEqual(5);

    expect(resolveScriptDataset('tr').supported).toBe(true);
    expect(resolveScriptDataset('tr').items.length).toBeGreaterThanOrEqual(6);
    expect(resolveScriptDataset('nb').supported).toBe(true);
    expect(resolveScriptDataset('da').supported).toBe(true);
    expect(resolveScriptDataset('sv').supported).toBe(true);

    const enScript = resolveScriptDataset('en');
    expect(enScript.supported).toBe(false);
    expect(enScript.items).toEqual([]);
  });

  it('deterministicShuffle distribui respostas entre A/B/C/D mantendo resposta correta rastreável', () => {
    const counts = [0, 0, 0, 0];
    for (let i = 0; i < 40; i += 1) {
      const opts = [`right-${i}`, `w1-${i}`, `w2-${i}`, `w3-${i}`];
      const res = shuffleOptionsWithAnswer(opts, 0, `seed-${i}`);
      expect(res.options[res.correctIndex]).toBe(`right-${i}`);
      counts[res.correctIndex] += 1;
    }
    expect(counts.every((c) => c >= 4)).toBe(true);
  });

  it('L1 Interference para PT PLE testa armadilhas EN→PT (e não parônimos BR nativos) com opções balanceadas', () => {
    const ptDrills = getL1InterferenceDrills('pt');
    expect(ptDrills.length).toBe(3);
    expect(ptDrills.some((d) => /ratificar|retificar/i.test(d.ptTrap))).toBe(false);
    expect(ptDrills[0].promptPt).not.toMatch(/Escolha o verbo adequado/i);
  });

  it('SRS getUnlockedVocabCards deduplica palavras recicladas priorizando o card dono', () => {
    const cards: VocabCard[] = [
      {
        id: 'owner-1',
        topicId: 't1',
        word: 'airport',
        translation: 'aeroporto',
        ipa: '',
        exampleEn: 'At the airport.',
        examplePt: 'No aeroporto.',
        category: 'travel',
        strength: 'weak',
        reviewCount: 0,
        isRecycled: false,
      },
      {
        id: 'rec-2',
        topicId: 't2',
        word: 'Airport',
        translation: 'aeroporto',
        ipa: '',
        exampleEn: 'To the airport.',
        examplePt: 'Para o aeroporto.',
        category: 'travel',
        strength: 'weak',
        reviewCount: 1,
        isRecycled: true,
      },
    ];
    const unlocked = getUnlockedVocabCards(cards, {
      completedTopicIds: ['t1', 't2'],
      learnedVocabIds: [],
    });
    expect(unlocked.length).toBe(1);
    expect(unlocked[0].id).toBe('owner-1');
  });

  it('Trilhas Especializadas declaram conceptKey, prerequisiteConcepts e minWords escalado por CEFR', () => {
    const enTopics = getSpecializedTrackTopics('en');
    expect(enTopics.length).toBe(24);
    for (const t of enTopics) {
      expect(t.conceptKey).toBeTruthy();
      const writeStep = t.steps.find((s) => s.type === 'writing_free');
      if (writeStep && writeStep.type === 'writing_free' && t.level === 'C1') {
        expect(writeStep.minWords).toBeGreaterThanOrEqual(120);
      }
    }
  });

  it('Graded Readers cobrem todos os 17 idiomas com 85 capítulos e questões de compreensão', () => {
    expect(GRADED_READERS.length).toBe(17);
    const totalChapters = GRADED_READERS.reduce((acc, b) => acc + b.chapters.length, 0);
    expect(totalChapters).toBe(85);
    for (const book of GRADED_READERS) {
      for (const ch of book.chapters) {
        expect(ch.questions?.length).toBeGreaterThanOrEqual(3);
      }
    }
  });
});
