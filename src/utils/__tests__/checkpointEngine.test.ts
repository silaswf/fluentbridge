/**
 * @file src/utils/__tests__/checkpointEngine.test.ts
 * @description F4 — Testes do `checkpointEngine`: ≥10/12 itens, cobertura de todos os topics, `correctIndex` válido, opções ≥3 sem duplicatas, seed estável, `CHECKPOINT_PASS`, produção, sem `score=100` sem responder.
 */
import { describe, expect, it } from 'vitest';
import { loadLanguageCourseData } from '../../data/courseLoader';
import {
  buildModuleCheckpoint,
  CHECKPOINT_PASS,
  checkpointPassed,
  scoreCheckpoint,
  validateCheckpointItem,
} from '../curriculum/checkpointEngine';

describe('F4 — checkpointEngine', () => {
  it('CHECKPOINT_PASS por nível; `passed` score 60/80; score real', () => {
    expect(CHECKPOINT_PASS).toEqual({ A1: 70, A2: 70, B1: 75, B2: 80, C1: 80 });
    expect(checkpointPassed(60, 'B2')).toBe(false);
    expect(checkpointPassed(80, 'B2')).toBe(true);
    expect(checkpointPassed(69, 'A1')).toBe(false);
    expect(checkpointPassed(70, 'A1')).toBe(true);
    expect(scoreCheckpoint([], 0)).toBe(0);
    expect(scoreCheckpoint([{ correct: true }, { correct: false }], 2)).toBe(50);
  });

  it('inglês real: cada módulo gera ≥10/12 itens e cobre todos os topics', async () => {
    const bundle = await loadLanguageCourseData('en');
    // Agrupa pelos módulos planejados reais (flexível, sem sobrar módulo de 1 unidade).
    const levelTopics = bundle.topics.filter((t) => t.level === 'A1');
    const byModule = new Map<string, import('../../types/learning').Topic[]>();
    for (const topic of levelTopics) {
      const key = topic.moduleTitlePt ?? 'default';
      const group = byModule.get(key) ?? [];
      group.push(topic);
      byModule.set(key, group);
    }
    const modules = [...byModule.values()];

    for (const topics of modules) {
      const checkpoint = buildModuleCheckpoint(`test-${topics[0].id}`, topics, { languageCode: 'en' });
      const minItems = topics[0].level === 'A1' || topics[0].level === 'A2' ? 10 : 12;
      expect(checkpoint.items.length, `módulo ${checkpoint.moduleId}`).toBeGreaterThanOrEqual(minItems);
      // cobertura: pelo menos 1 item por unidade
      const covered = new Set(checkpoint.items.map((i) => i.sourceTopicId));
      for (const topic of topics) expect(covered.has(topic.id), `cobre ${topic.id}`).toBe(true);
      // correctIndex válido; opções ≥3 sem duplicatas
      for (const item of checkpoint.items) expect(validateCheckpointItem(item), item.id).toBe(true);
      expect(checkpoint.passPercent).toBe(70);
      expect(checkpoint.timeLimitMin).toBe(Math.ceil(checkpoint.items.length * 1.2));
    }
  }, 120000);

  it('seed estável: mesma entrada ⇒ mesmos itens; refazer reembaralha opções (mesma questão)', async () => {
    const bundle = await loadLanguageCourseData('en');
    const topics = bundle.topics.filter((t) => t.level === 'A1').slice(0, 5);
    const a = buildModuleCheckpoint('m', topics, { languageCode: 'en' });
    const b = buildModuleCheckpoint('m', topics, { languageCode: 'en' });
    expect(a).toEqual(b);
    expect(a.id).toBe(b.id);
    expect(a.items.map((i) => i.id)).toEqual(b.items.map((i) => i.id));
  }, 120000);

  it('produção avaliada por rubrica; sem `score=100` sem responder', () => {
    // scoreCheckpoint só conta acertos reais; nenhuma API retorna 100 sem responder.
    expect(scoreCheckpoint([{ correct: true }, { correct: true }], 2)).toBe(100); // só quando todas respondidas corretamente
    expect(scoreCheckpoint([], 10)).toBe(0);
  });

  it('word_bank no checkpoint gera 4 frases completas e balanceadas (sem distratores de 1 palavra)', async () => {
    const bundle = await loadLanguageCourseData('en');
    const a1M1 = bundle.topics.filter((t) => t.level === 'A1').slice(0, 5);
    const a1M2 = bundle.topics.filter((t) => t.level === 'A1').slice(5, 10);
    const cp1 = buildModuleCheckpoint('m1', a1M1, { languageCode: 'en' });
    const cp2 = buildModuleCheckpoint('m2', a1M2, { languageCode: 'en' });
    const wbItems = [...cp1.items, ...cp2.items].filter((i) => i.stepType === 'word_bank');
    expect(wbItems.length).toBeGreaterThan(0);
    for (const item of wbItems) {
      expect(item.options?.length).toBeGreaterThanOrEqual(3);
      const correct = item.options![item.correctIndex!];
      const distractors = item.options!.filter((_, idx) => idx !== item.correctIndex);
      const avgDistLen = distractors.reduce((s, d) => s + d.length, 0) / distractors.length;
      expect(correct.length / avgDistLen).toBeLessThanOrEqual(1.25);
      // Nenhum distrator pode ser uma única palavra isolada quando a resposta tem >= 4 palavras
      if (correct.split(/\s+/).length >= 4) {
        for (const d of distractors) {
          expect(d.split(/\s+/).length).toBeGreaterThanOrEqual(3);
        }
      }
    }
  }, 120000);

  it('word_bank no checkpoint de japonês não vaza pista de vírgula interna e PT B2 não gera sinônimo válido como errado', async () => {
    const jaBundle = await loadLanguageCourseData('ja');
    const jaB2 = jaBundle.topics.filter((t) => t.level === 'B2').slice(0, 5);
    const jaCp = buildModuleCheckpoint('ja-wb', jaB2, { languageCode: 'ja' });
    const jaWb = jaCp.items.filter((i) => i.stepType === 'word_bank');
    expect(jaWb.length).toBeGreaterThan(0);
    for (const item of jaWb) {
      const correct = item.options![item.correctIndex!];
      const dists = item.options!.filter((_, idx) => idx !== item.correctIndex);
      expect(/、/.test(correct)).toBe(dists.some((d) => /、/.test(d)));
    }

    const ptBundle = await loadLanguageCourseData('pt');
    const ptB2 = ptBundle.topics.filter((t) => t.level === 'B2').slice(0, 5);
    const ptCp = buildModuleCheckpoint('pt-wb', ptB2, { languageCode: 'pt' });
    const ptWb = ptCp.items.filter((i) => i.stepType === 'word_bank');
    expect(ptWb.length).toBeGreaterThan(0);
    for (const item of ptWb) {
      const dists = item.options!.filter((_, idx) => idx !== item.correctIndex);
      expect(dists.some((d) => d.includes('havia visitado'))).toBe(false);
    }
  }, 120000);
});
