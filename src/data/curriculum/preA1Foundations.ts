/**
 * @file src/data/curriculum/preA1Foundations.ts
 * @description Metadados pedagógicos Pré-A1 para idiomas de escrita não latina (ja, zh, ar, he, ru) — CUR-NEW-09 (Onda 3). Mantém o tipo CEFRLevel estável (A1..C1) e marca o Módulo 1 de A1 como fundação Pré-A1.
 * @exports PreA1FoundationMeta, PRE_A1_FOUNDATION_META, getPreA1FoundationMeta, isPreA1FoundationLanguage
 */
import type { LanguageCode } from '../../types/learning';

export interface PreA1FoundationMeta {
  languageCode: Extract<LanguageCode, 'ja' | 'zh' | 'ar' | 'he' | 'ru'>;
  scriptNamePt: string;
  badgeLabelPt: string;
  moduleTitlePt: string;
  arcGoalPt: string;
  focusAreasPt: string[];
  placementTipPt: string;
}

export const PRE_A1_FOUNDATION_META: Partial<Record<LanguageCode, PreA1FoundationMeta>> = {
  ja: {
    languageCode: 'ja',
    scriptNamePt: 'Hiragana, Katakana e Kanji iniciais',
    badgeLabelPt: 'Pré-A1 · Escrita',
    moduleTitlePt: 'Pré-A1 · Hiragana, Katakana & Primeiros Sons',
    arcGoalPt: 'Reconhecer sons vocálicos, kana essenciais e saudações antes da gramática A1.',
    focusAreasPt: ['Hiragana básico', 'Katakana essencial', 'Kanji introdutórios', 'Mora e pronúncia'],
    placementTipPt: 'Recomendamos começar pelo módulo Pré-A1 de Hiragana e Katakana para ganhar fluidez na leitura inicial.',
  },
  zh: {
    languageCode: 'zh',
    scriptNamePt: 'Pinyin, 4 Tons e Hanzi iniciais',
    badgeLabelPt: 'Pré-A1 · Tons & Pinyin',
    moduleTitlePt: 'Pré-A1 · Pinyin, Tons & Primeiros Caracteres',
    arcGoalPt: 'Discriminar os 4 tons + tom neutro, ler Pinyin e reconhecer radicais Hanzi de alta frequência.',
    focusAreasPt: ['Pinyin e iniciais', '4 tons + tom neutro', 'Radicais Hanzi básicos', 'Associação som-caractere'],
    placementTipPt: 'Recomendamos iniciar pelo módulo Pré-A1 de Pinyin e Tons antes de avançar nos diálogos A1.',
  },
  ar: {
    languageCode: 'ar',
    scriptNamePt: 'Alfabeto Árabe (RTL) e formas contextuais',
    badgeLabelPt: 'Pré-A1 · Alfabeto RTL',
    moduleTitlePt: 'Pré-A1 · Alfabeto Árabe RTL & Conexões',
    arcGoalPt: 'Reconhecer letras isoladas/iniciais/mediais/finais, direção da direita para a esquerda e vogais curtas.',
    focusAreasPt: ['Alfabeto e formas contextuais', 'Direção RTL', 'Conexão entre letras', 'Harakat (vogais curtas)'],
    placementTipPt: 'Recomendamos começar pelo módulo Pré-A1 do alfabeto árabe RTL e suas formas contextuais.',
  },
  he: {
    languageCode: 'he',
    scriptNamePt: 'Alefbet Hebraico (RTL) e Niqqud',
    badgeLabelPt: 'Pré-A1 · Alefbet RTL',
    moduleTitlePt: 'Pré-A1 · Alefbet RTL & Leitura com Niqqud',
    arcGoalPt: 'Dominar as formas das letras (incluindo sofit), leitura RTL e sinais vocálicos básicos.',
    focusAreasPt: ['Alefbet e letras finais (sofit)', 'Direção RTL', 'Vogais e niqqud', 'Sílabas iniciais'],
    placementTipPt: 'Recomendamos começar pelo módulo Pré-A1 do Alefbet RTL com apoio de niqqud.',
  },
  ru: {
    languageCode: 'ru',
    scriptNamePt: 'Alfabeto Cirílico',
    badgeLabelPt: 'Pré-A1 · Cirílico',
    moduleTitlePt: 'Pré-A1 · Alfabeto Cirílico & Sons Básicos',
    arcGoalPt: 'Associar letras cirílicas (inclusive falsos amigos gráficos) aos sons reais e ler palavras cotidianas.',
    focusAreasPt: ['Alfabeto cirílico', 'Falsos amigos gráficos (Р, В, Н, С)', 'Correspondência som-letra', 'Redução vocálica básica'],
    placementTipPt: 'Recomendamos iniciar pelo módulo Pré-A1 de alfabeto cirílico para evitar confusão com letras latinas.',
  },
};

export function getPreA1FoundationMeta(languageCode: LanguageCode): PreA1FoundationMeta | undefined {
  return PRE_A1_FOUNDATION_META[languageCode];
}

export function isPreA1FoundationLanguage(languageCode: LanguageCode): boolean {
  return Boolean(PRE_A1_FOUNDATION_META[languageCode]);
}
