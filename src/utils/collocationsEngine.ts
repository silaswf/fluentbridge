/**
 * @file src/utils/collocationsEngine.ts
 * @description Motor de colocações, phrasal verbs e expressões idiomáticas com acervo curado e extração automática de cartões e tópicos.
 * @exports CollocationEntry, buildCollocationsNotebook
 */
import type { CEFRLevel, LanguageCode, Topic, VocabCard } from '../types/learning';

export interface CollocationEntry {
  id: string;
  phrase: string;
  translationPt: string;
  category: 'phrasal_verb' | 'idiom' | 'collocation';
  level: CEFRLevel;
  exampleTarget: string;
  examplePt: string;
  source: 'curated' | 'extracted';
}

const CURATED_COLLOCATIONS: Partial<Record<LanguageCode, CollocationEntry[]>> = {
  en: [
    {
      id: 'cur-en-1',
      phrase: 'make up one’s mind',
      translationPt: 'decidir-se',
      category: 'idiom',
      level: 'B1',
      exampleTarget: 'I cannot make up my mind about which course to take.',
      examplePt: 'Não consigo me decidir sobre qual curso fazer.',
      source: 'curated',
    },
    {
      id: 'cur-en-2',
      phrase: 'look forward to',
      translationPt: 'estar ansioso por / aguardar com expectativa',
      category: 'phrasal_verb',
      level: 'B1',
      exampleTarget: 'We look forward to hearing from you soon.',
      examplePt: 'Aguardamos com expectativa o seu retorno em breve.',
      source: 'curated',
    },
    {
      id: 'cur-en-3',
      phrase: 'take into account',
      translationPt: 'levar em consideração',
      category: 'collocation',
      level: 'B2',
      exampleTarget: 'You should take the local traffic into account.',
      examplePt: 'Você deve levar o trânsito local em consideração.',
      source: 'curated',
    },
    {
      id: 'cur-en-4',
      phrase: 'run out of',
      translationPt: 'ficar sem / esgotar',
      category: 'phrasal_verb',
      level: 'A2',
      exampleTarget: 'We ran out of coffee this morning.',
      examplePt: 'Ficamos sem café hoje de manhã.',
      source: 'curated',
    },
    {
      id: 'cur-en-5',
      phrase: 'break the ice',
      translationPt: 'quebrar o gelo',
      category: 'idiom',
      level: 'B1',
      exampleTarget: 'A quick joke helped break the ice at the meeting.',
      examplePt: 'Uma piada rápida ajudou a quebrar o gelo na reunião.',
      source: 'curated',
    },
  ],
  es: [
    {
      id: 'cur-es-1',
      phrase: 'tener en cuenta',
      translationPt: 'levar em conta',
      category: 'collocation',
      level: 'B1',
      exampleTarget: 'Hay que tener en cuenta el horario de los trenes.',
      examplePt: 'É preciso levar em conta o horário dos trens.',
      source: 'curated',
    },
    {
      id: 'cur-es-2',
      phrase: 'echar de menos',
      translationPt: 'sentir falta de',
      category: 'idiom',
      level: 'A2',
      exampleTarget: 'Echo mucho de menos la comida de mi casa.',
      examplePt: 'Sinto muita falta da comida da minha casa.',
      source: 'curated',
    },
    {
      id: 'cur-es-3',
      phrase: 'ponerse de acuerdo',
      translationPt: 'entrar em acordo',
      category: 'collocation',
      level: 'B1',
      exampleTarget: 'Finalmente nos pusimos de acuerdo sobre la fecha.',
      examplePt: 'Finalmente entramos em acordo sobre a data.',
      source: 'curated',
    },
    {
      id: 'cur-es-4',
      phrase: 'dar la vuelta',
      translationPt: 'dar a volta / virar',
      category: 'phrasal_verb',
      level: 'A2',
      exampleTarget: 'Vamos a dar la vuelta por el centro histórico.',
      examplePt: 'Vamos dar uma volta pelo centro histórico.',
      source: 'curated',
    },
  ],
  fr: [
    {
      id: 'cur-fr-1',
      phrase: 'avoir envie de',
      translationPt: 'estar com vontade de',
      category: 'collocation',
      level: 'A2',
      exampleTarget: 'J’ai envie de boire un café chaud.',
      examplePt: 'Estou com vontade de tomar um café quente.',
      source: 'curated',
    },
    {
      id: 'cur-fr-2',
      phrase: 'prendre une décision',
      translationPt: 'tomar uma decisão',
      category: 'collocation',
      level: 'B1',
      exampleTarget: 'Il faut prendre une décision avant vendredi.',
      examplePt: 'É preciso tomar uma decisão antes de sexta-feira.',
      source: 'curated',
    },
    {
      id: 'cur-fr-3',
      phrase: 'coup de foudre',
      translationPt: 'amor à primeira vista',
      category: 'idiom',
      level: 'B2',
      exampleTarget: 'Pour eux, ce fut un véritable coup de foudre.',
      examplePt: 'Para eles, foi um verdadeiro amor à primeira vista.',
      source: 'curated',
    },
    {
      id: 'cur-fr-4',
      phrase: 'se rendre compte',
      translationPt: 'dar-se conta / perceber',
      category: 'phrasal_verb',
      level: 'B1',
      exampleTarget: 'Je ne me suis pas rendu compte de l’heure.',
      examplePt: 'Não me dei conta da hora.',
      source: 'curated',
    },
  ],
  de: [
    {
      id: 'cur-de-1',
      phrase: 'in Frage kommen',
      translationPt: 'ser cogitado / entrar em questão',
      category: 'idiom',
      level: 'B2',
      exampleTarget: 'Diese Lösung kommt für uns nicht in Frage.',
      examplePt: 'Essa solução não entra em questão para nós.',
      source: 'curated',
    },
    {
      id: 'cur-de-2',
      phrase: 'eine Entscheidung treffen',
      translationPt: 'tomar uma decisão',
      category: 'collocation',
      level: 'B1',
      exampleTarget: 'Wir müssen heute eine Entscheidung treffen.',
      examplePt: 'Precisamos tomar uma decisão hoje.',
      source: 'curated',
    },
    {
      id: 'cur-de-3',
      phrase: 'auf etwas achten',
      translationPt: 'prestar atenção em algo',
      category: 'phrasal_verb',
      level: 'A2',
      exampleTarget: 'Bitte achten Sie auf die Aussprache.',
      examplePt: 'Por favor, preste atenção na pronúncia.',
      source: 'curated',
    },
    {
      id: 'cur-de-4',
      phrase: 'Bescheid geben',
      translationPt: 'avisar / dar retorno',
      category: 'collocation',
      level: 'B1',
      exampleTarget: 'Ich gebe dir morgen früh Bescheid.',
      examplePt: 'Eu te aviso amanhã de manhã.',
      source: 'curated',
    },
  ],
  it: [
    {
      id: 'cur-it-1',
      phrase: 'andare d’accordo',
      translationPt: 'dar-se bem',
      category: 'idiom',
      level: 'B1',
      exampleTarget: 'I miei colleghi vanno molto d’accordo.',
      examplePt: 'Meus colegas se dão muito bem.',
      source: 'curated',
    },
    {
      id: 'cur-it-2',
      phrase: 'prendere in giro',
      translationPt: 'zombar / tirar sarro',
      category: 'idiom',
      level: 'B1',
      exampleTarget: 'Non prendermi in giro per il mio accento.',
      examplePt: 'Não tire sarro do meu sotaque.',
      source: 'curated',
    },
    {
      id: 'cur-it-3',
      phrase: 'fare una passeggiata',
      translationPt: 'dar um passeio',
      category: 'collocation',
      level: 'A2',
      exampleTarget: 'Facciamo una passeggiata dopo cena.',
      examplePt: 'Vamos dar um passeio depois do jantar.',
      source: 'curated',
    },
    {
      id: 'cur-it-4',
      phrase: 'mettere in pratica',
      translationPt: 'colocar em prática',
      category: 'phrasal_verb',
      level: 'B1',
      exampleTarget: 'È importante mettere in pratica ciò che impari.',
      examplePt: 'É importante colocar em prática o que você aprende.',
      source: 'curated',
    },
  ],
  pt: [
    {
      id: 'cur-pt-1',
      phrase: 'dar uma mão',
      translationPt: 'ajudar alguém',
      category: 'idiom',
      level: 'A2',
      exampleTarget: 'Você pode me dar uma mão com estas caixas?',
      examplePt: 'Você pode me ajudar com estas caixas?',
      source: 'curated',
    },
    {
      id: 'cur-pt-2',
      phrase: 'levar em consideração',
      translationPt: 'considerar um fator na decisão',
      category: 'collocation',
      level: 'B1',
      exampleTarget: 'Precisamos levar em consideração o prazo final.',
      examplePt: 'Precisamos considerar o prazo final.',
      source: 'curated',
    },
    {
      id: 'cur-pt-3',
      phrase: 'abrir mão de',
      translationPt: 'renunciar / desistir de',
      category: 'phrasal_verb',
      level: 'B2',
      exampleTarget: 'Ele não quis abrir mão da viagem.',
      examplePt: 'Ele não quis desistir da viagem.',
      source: 'curated',
    },
    {
      id: 'cur-pt-4',
      phrase: 'fazer sentido',
      translationPt: 'ter lógica / coerência',
      category: 'collocation',
      level: 'A2',
      exampleTarget: 'Essa explicação faz muito sentido.',
      examplePt: 'Essa explicação tem muita lógica.',
      source: 'curated',
    },
  ],
};

const PHRASAL_PARTICLES = new Set([
  'up', 'down', 'out', 'in', 'on', 'off', 'away', 'back', 'over', 'through',
  'into', 'onto', 'for', 'with', 'about', 'after', 'de', 'em', 'por', 'para',
  'con', 'a', 'en', 'auf', 'an', 'mit', 'zu', 'di', 'da', 'su',
]);

function normalizePhrase(text: string): string {
  return text.trim().replace(/\s+/g, ' ').toLowerCase();
}

function classifyExtractedPhrase(
  phrase: string,
  categoryHint?: string
): 'phrasal_verb' | 'idiom' | 'collocation' {
  const hint = (categoryHint ?? '').toLowerCase();
  if (hint.includes('phrasal')) return 'phrasal_verb';
  if (hint.includes('idiom') || hint.includes('slang')) return 'idiom';

  const tokens = phrase.toLowerCase().split(/\s+/).filter(Boolean);
  if (tokens.length >= 2 && tokens.some((t) => PHRASAL_PARTICLES.has(t))) {
    return 'phrasal_verb';
  }
  if (tokens.length >= 4) {
    return 'idiom';
  }
  return 'collocation';
}

function isMultiWordOrCompound(text: string): boolean {
  const cleaned = text.trim();
  if (!cleaned) return false;
  if (/\s+/.test(cleaned)) {
    return cleaned.split(/\s+/).filter(Boolean).length >= 2;
  }
  // Suporte a expressões compostas em idiomas CJK sem espaços (ex: 4+ caracteres)
  if (/[\u3040-\u30ff\u4e00-\u9fff]/.test(cleaned) && cleaned.length >= 4) {
    return true;
  }
  return false;
}

export function buildCollocationsNotebook(
  languageCode: LanguageCode,
  vocabCards: VocabCard[],
  topics: Topic[]
): CollocationEntry[] {
  const results: CollocationEntry[] = [];
  const seen = new Set<string>();

  const curated = CURATED_COLLOCATIONS[languageCode] ?? [];
  for (const entry of curated) {
    const key = normalizePhrase(entry.phrase);
    if (!seen.has(key)) {
      seen.add(key);
      results.push(entry);
    }
  }

  const topicLevelById = new Map<string, CEFRLevel>();
  const matchingTopics = topics.filter(
    (t) => (t.languageCode ?? 'en') === languageCode
  );
  for (const t of matchingTopics) {
    topicLevelById.set(t.id, t.level);
  }

  const matchingCards = vocabCards.filter(
    (c) => (c.languageCode ?? 'en') === languageCode
  );

  let extractedIdx = 1;

  for (const card of matchingCards) {
    if (!isMultiWordOrCompound(card.word)) continue;
    const key = normalizePhrase(card.word);
    if (seen.has(key)) continue;
    seen.add(key);

    results.push({
      id: `ext-card-${languageCode}-${extractedIdx++}`,
      phrase: card.word.trim(),
      translationPt: card.translation.trim() || 'Expressão extraída do vocabulário',
      category: classifyExtractedPhrase(card.word, card.category),
      level: topicLevelById.get(card.topicId) ?? 'B1',
      exampleTarget: card.exampleEn.trim() || card.word.trim(),
      examplePt: card.examplePt.trim() || card.translation.trim(),
      source: 'extracted',
    });
  }

  for (const topic of matchingTopics) {
    for (const step of topic.steps) {
      if (step.type === 'matching') {
        for (const pair of step.pairs) {
          if (!isMultiWordOrCompound(pair.target)) continue;
          const key = normalizePhrase(pair.target);
          if (seen.has(key)) continue;
          seen.add(key);

          results.push({
            id: `ext-topic-${languageCode}-${extractedIdx++}`,
            phrase: pair.target.trim(),
            translationPt: pair.pt.trim(),
            category: classifyExtractedPhrase(pair.target),
            level: topic.level,
            exampleTarget: pair.target.trim(),
            examplePt: pair.pt.trim(),
            source: 'extracted',
          });
        }
      } else if (step.type === 'vocab_intro') {
        for (const card of step.cards) {
          if (!isMultiWordOrCompound(card.word)) continue;
          const key = normalizePhrase(card.word);
          if (seen.has(key)) continue;
          seen.add(key);

          results.push({
            id: `ext-intro-${languageCode}-${extractedIdx++}`,
            phrase: card.word.trim(),
            translationPt: card.translation.trim(),
            category: classifyExtractedPhrase(card.word, card.category),
            level: topic.level,
            exampleTarget: card.exampleEn.trim() || card.word.trim(),
            examplePt: card.examplePt.trim() || card.translation.trim(),
            source: 'extracted',
          });
        }
      }
    }
  }

  return results;
}
