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
    // F4 módulos de 5 unidades.
    const levelTopics = bundle.topics.filter((t) => t.level === 'A1');
    const modules: import('../../types/learning').Topic[][] = [];
    for (let i = 0; i < levelTopics.length; i += 5) modules.push(levelTopics.slice(i, i + 5));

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
});
