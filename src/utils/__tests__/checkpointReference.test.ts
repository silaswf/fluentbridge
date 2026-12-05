/**
 * @file src/utils/__tests__/checkpointReference.test.ts
 * @description F4+ — checkpoints nunca deixam questão sem referência: preserva `audioText`/`referenceText`, `Carla`, sem `opcao-N`, `hasCheckpointReference`, `validateCheckpointItem`.
 * @exports (testes)
 */
import { describe, expect, it } from 'vitest';
import type { Topic } from '../../types/learning';
import { buildModuleCheckpoint, hasCheckpointReference, validateCheckpointItem } from '../curriculum/checkpointEngine';

function carlaReadingTopic(): Topic {
  return {
    id: 'greetings',
    level: 'A1',
    languageCode: 'en',
    titlePt: 'Saudações',
    titleEn: 'Greetings',
    subtitle: '',
    estimatedMinutes: 5,
    topicTipsSummary: [],
    conceptKey: 'greetings',
    prerequisiteConcepts: [],
    steps: [
      {
        id: 'greetings-reading-1',
        type: 'reading',
        title: 'Boas-vindas no grupo da turma',
        format: 'chat',
        text: "Welcome to our English group! My name is Carla and I'm actually from Curitiba, but I live in Toronto now. I'm really excited to practice with everyone here. Feel free to introduce yourself!",
        glossary: [],
        question: 'Onde a Carla mora atualmente e como ela está se sentindo?',
        options: ['Mora em Curitiba e está cansada.', 'Mora em Toronto e está muito animada para praticar.', 'Acabou de sair de Toronto rumo ao Brasil.', 'Está procurando outro grupo de estudos.'],
        correctIndex: 1,
        explanation: 'Ela diz "I\'m actually from Curitiba, but I live in Toronto now" e "I\'m really excited to practice".',
        hintTip: 'Toque nas palavras sublinhadas no texto para abrir o glossário.',
      },
    ],
  } as unknown as Topic;
}

function carlaListeningTopic(): Topic {
  return {
    id: 'present-now',
    level: 'A2',
    languageCode: 'en',
    titlePt: 'Agora',
    titleEn: 'Now',
    subtitle: '',
    estimatedMinutes: 5,
    topicTipsSummary: [],
    conceptKey: 'present-now',
    prerequisiteConcepts: [],
    steps: [
      {
        id: 'present-now-listen-1',
        type: 'listening',
        speakerLabel: 'Ligação rápida',
        contextPt: 'Ouça o que Carla faz.',
        audioText: 'Carla usually drives to the studio at eight, but today her car is at the mechanic, so she is taking the subway right now.',
        question: 'O que Carla está fazendo neste exato momento?',
        options: ['Dirigindo seu sedan até o estúdio.', 'Pegando o metrô porque o carro está no mecânico.', 'Cozinhando em casa com a família.', 'Consertando o carro sozinha.'],
        correctIndex: 1,
        explanation: '"today... she is taking the subway right now".',
        hintTip: 'Note o contraste entre "usually" e "right now".',
      },
    ],
  } as unknown as Topic;
}

describe('F4+ checkpoints sem perguntas sem referência', () => {
  it('`reading` `Carla` preserva texto-base obrigatório (`referenceText`) e responde a morada atual', () => {
    const cp = buildModuleCheckpoint('m', [carlaReadingTopic()], { languageCode: 'en' });
    const item = cp.items.find((i) => i.id.includes('greetings-reading-1'));
    expect(item).toBeTruthy();
    expect(item?.stepType).toBe('reading');
    expect(item?.referenceText).toContain('I live in Toronto now');
    expect(item?.referenceText).toContain('Curitiba');
    expect(item?.referenceText).toContain('really excited');
    expect(item?.prompt).toContain('Onde a Carla mora');
    expect(hasCheckpointReference(item!)).toBe(true);
    expect(validateCheckpointItem(item!)).toBe(true);
    // nunca distrator sintético
    expect(item?.options?.some((o) => /^opcao-\d+$/i.test(o.trim()))).toBe(false);
  });

  it('`listening` preserva `audioText` + `referenceText` e exige referência', () => {
    const cp = buildModuleCheckpoint('m', [carlaListeningTopic()], { languageCode: 'en' });
    const item = cp.items.find((i) => i.id.includes('present-now-listen-1'));
    expect(item?.stepType).toBe('listening');
    expect(item?.audioText).toContain('taking the subway right now');
    expect(item?.referenceText).toContain('usually drives');
    expect(hasCheckpointReference(item!)).toBe(true);
    expect(validateCheckpointItem(item!)).toBe(true);
  });

  it('rejeita objetivo sem referência ou com `opcao-N`', () => {
    expect(hasCheckpointReference({ id: 'x', sourceTopicId: 't', stepType: 'reading', prompt: 'Onde Carla mora?', options: ['a', 'b', 'c'], correctIndex: 0, explanation: 'e', difficulty: 1 })).toBe(false);
    expect(validateCheckpointItem({ id: 'x', sourceTopicId: 't', stepType: 'reading', prompt: 'Onde Carla mora?', options: ['a', 'b', 'c'], correctIndex: 0, explanation: 'e', difficulty: 1 })).toBe(false);
    expect(validateCheckpointItem({ id: 'x', sourceTopicId: 't', stepType: 'word_bank', prompt: 'Monte', options: ['a', 'b', 'opcao-2'], correctIndex: 0, explanation: 'e', difficulty: 1 })).toBe(false);
  });
});
