/**
 * @file src/data/curriculum/preA1Foundations.ts
 * @description Metadados pedagógicos Pré-A1 para idiomas de escrita não latina (ja, zh, ar, he, ru) — CUR-NEW-09 (Onda 3). Mantém o tipo CEFRLevel estável (A1..C1) e marca o Módulo 1 de A1 como fundação Pré-A1.
 * @exports PreA1FoundationMeta, PreA1DrillItem, PRE_A1_FOUNDATION_META, getPreA1FoundationMeta, isPreA1FoundationLanguage, buildPreA1FoundationDrills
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

export interface PreA1DrillItem {
  id: string;
  languageCode: Extract<LanguageCode, 'ja' | 'zh' | 'ar' | 'he' | 'ru'>;
  kind: 'script_match' | 'tone_contrast' | 'contextual_form' | 'false_friend';
  promptPt: string;
  symbol: string;
  hintPt: string;
  options: string[];
  correctIndex: number;
}

const PRE_A1_DRILLS: Record<PreA1DrillItem['languageCode'], PreA1DrillItem[]> = {
  ja: [
    { id: 'pre-ja-1', languageCode: 'ja', kind: 'script_match', promptPt: 'Qual é o par Katakana correspondente ao Hiragana あ (a)?', symbol: 'あ', hintPt: 'Katakana usa traços mais angulares.', options: ['ア', 'イ', 'ウ', 'エ'], correctIndex: 0 },
    { id: 'pre-ja-2', languageCode: 'ja', kind: 'script_match', promptPt: 'Qual é a leitura correta do Hiragana か?', symbol: 'か', hintPt: 'Linha K + vogal A.', options: ['ki', 'ka', 'ku', 'ko'], correctIndex: 1 },
    { id: 'pre-ja-3', languageCode: 'ja', kind: 'script_match', promptPt: 'Qual Katakana representa o som "ko"?', symbol: 'ko', hintPt: 'Dois traços retos formando um canto à direita.', options: ['サ', 'シ', 'コ', 'ソ'], correctIndex: 2 },
  ],
  zh: [
    { id: 'pre-zh-1', languageCode: 'zh', kind: 'tone_contrast', promptPt: 'Qual tom corresponde a mā (mãe)?', symbol: 'mā (妈)', hintPt: '1º tom: alto e contínuo.', options: ['1º tom (alto plano)', '2º tom (ascendente)', '3º tom (desce e sobe)', '4º tom (descendente)'], correctIndex: 0 },
    { id: 'pre-zh-2', languageCode: 'zh', kind: 'tone_contrast', promptPt: 'Qual Pinyin representa "cavalo" (3º tom)?', symbol: '马', hintPt: 'Contorno grave que desce e sobe.', options: ['mā', 'má', 'mǎ', 'mà'], correctIndex: 2 },
    { id: 'pre-zh-3', languageCode: 'zh', kind: 'tone_contrast', promptPt: 'Qual tom cai de forma firme e curta em mà (repreender)?', symbol: 'mà (骂)', hintPt: '4º tom: queda decidida.', options: ['1º tom', '2º tom', '3º tom', '4º tom'], correctIndex: 3 },
  ],
  ar: [
    { id: 'pre-ar-1', languageCode: 'ar', kind: 'contextual_form', promptPt: 'Qual letra é "ب" (bā’) em sua forma inicial?', symbol: 'ب', hintPt: 'Um ponto abaixo e conexão para a esquerda (RTL).', options: ['بـ', 'تـ', 'ثـ', 'نـ'], correctIndex: 0 },
    { id: 'pre-ar-2', languageCode: 'ar', kind: 'contextual_form', promptPt: 'Qual direção de leitura se aplica ao árabe?', symbol: 'سلام', hintPt: 'Da direita para a esquerda.', options: ['Esquerda → Direita', 'Direita → Esquerda (RTL)', 'Vertical topo → base', 'Alternada'], correctIndex: 1 },
    { id: 'pre-ar-3', languageCode: 'ar', kind: 'contextual_form', promptPt: 'Qual sinal (harakat) marca o som curto /a/?', symbol: 'بَ', hintPt: 'Traço diagonal acima da consoante.', options: ['Kasra (ـِ)', 'Damma (ـُ)', 'Fatha (ـَ)', 'Sukun (ـْ)'], correctIndex: 2 },
  ],
  he: [
    { id: 'pre-he-1', languageCode: 'he', kind: 'contextual_form', promptPt: 'Qual é a forma final (sofit) da letra מ (mem)?', symbol: 'מ', hintPt: 'Fecha-se em um quadrado no fim da palavra.', options: ['ך', 'ם', 'ן', 'ץ'], correctIndex: 1 },
    { id: 'pre-he-2', languageCode: 'he', kind: 'contextual_form', promptPt: 'Qual direção de leitura se aplica ao hebraico?', symbol: 'שלום', hintPt: 'Da direita para a esquerda.', options: ['Direita → Esquerda (RTL)', 'Esquerda → Direita', 'Circular', 'Vertical'], correctIndex: 0 },
    { id: 'pre-he-3', languageCode: 'he', kind: 'contextual_form', promptPt: 'Qual é o som da letra שׁ (shin com ponto à direita)?', symbol: 'שׁ', hintPt: 'Compare com śin (ponto à esquerda).', options: ['/s/', '/m/', '/ʃ/ (ch/sh)', '/l/'], correctIndex: 2 },
  ],
  ru: [
    { id: 'pre-ru-1', languageCode: 'ru', kind: 'false_friend', promptPt: 'Qual som real tem a letra cirílica "Р" em russo?', symbol: 'Р / р', hintPt: 'Falso amigo gráfico do "P" latino.', options: ['/p/', '/r/ (vibrante)', '/b/', '/f/'], correctIndex: 1 },
    { id: 'pre-ru-2', languageCode: 'ru', kind: 'false_friend', promptPt: 'Qual som real tem a letra cirílica "В" em russo?', symbol: 'В / в', hintPt: 'Falso amigo gráfico do "B" latino.', options: ['/v/', '/b/', '/d/', '/g/'], correctIndex: 0 },
    { id: 'pre-ru-3', languageCode: 'ru', kind: 'false_friend', promptPt: 'Qual som real tem a letra cirílica "Н" em russo?', symbol: 'Н / н', hintPt: 'Falso amigo gráfico do "H" latino.', options: ['/h/', '/m/', '/n/', '/t/'], correctIndex: 2 },
  ],
};

export function buildPreA1FoundationDrills(languageCode: LanguageCode): PreA1DrillItem[] {
  const drills = PRE_A1_DRILLS[languageCode as PreA1DrillItem['languageCode']];
  return drills ? drills.map((d) => ({ ...d, options: [...d.options] })) : [];
}
