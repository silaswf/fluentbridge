/**
 * @file src/data/curriculum/blueprints.ts
 * @description Ciclo 7 (M0) — Fonte única da verdade dos blueprints curriculares por idioma (`LANGUAGE_CURRICULUM_BLUEPRINT`). Substitui a obrigação rígida de 150/30 unidades idênticas por progressão coesa e lógica estilo Busuu/Duolingo.
 * @exports LanguageCurriculumBlueprint, LANGUAGE_CURRICULUM_BLUEPRINT, getLanguageBlueprint
 */
import type { CEFRLevel, LanguageCode } from '../../types/learning';

export interface LanguageCurriculumBlueprint {
  languageCode: LanguageCode;
  /** Faixa de unidades totais permitidas (não precisa ser igual entre idiomas). */
  minUnits: number;
  maxUnits: number;
  /** Faixa de unidades permitidas por nível CEFR. */
  minUnitsPerLevel: Record<CEFRLevel, number>;
  maxUnitsPerLevel: Record<CEFRLevel, number>;
  /** Meta mínima de palavras únicas na trilha principal (sem vocabulário de enchimento). */
  minUniqueWords: number;
  /** Exige syllabus curado (`source: 'curated'`) em 100% das unidades. */
  requireCuratedSyllabus: boolean;
  /** CUR-NEW-07 (Onda 3) — classificação do curso para priorização lexical CEFR. */
  courseTier?: 'flagship' | 'expanding';
  /** CUR-NEW-07 (Onda 3) — metas lexicais de referência (não punitivas nesta fase) por nível CEFR. */
  cefrLexicalTargets?: Record<CEFRLevel, number>;
  /** Títulos temáticos reais dos módulos (6 blocos por nível) adaptados ao idioma. */
  moduleThemesByLevel: Record<CEFRLevel, string[]>;
}

const STANDARD_PER_LEVEL_MIN: Record<CEFRLevel, number> = {
  A1: 24,
  A2: 24,
  B1: 24,
  B2: 24,
  C1: 24,
};

const STANDARD_PER_LEVEL_MAX: Record<CEFRLevel, number> = {
  A1: 35,
  A2: 35,
  B1: 35,
  B2: 35,
  C1: 35,
};

const DEFAULT_ROMANCE_THEMES: Record<CEFRLevel, string[]> = {
  A1: [
    'Primeiros Contatos & Identidade',
    'Café, Comida & Compras',
    'Casa, Família & Rotina',
    'Cidade, Transporte & Serviços',
    'Saúde, Clima & Tempo Livre',
    'Cortesia, Regras & Integração A1',
  ],
  A2: [
    'Passado & Memórias',
    'Viagens, Hotel & Mobilidade',
    'Trabalho, Banco & Serviços',
    'Saúde, Casa & Convivência',
    'Planos, Comparações & Opiniões',
    'Consolidação & Imprevistos A2',
  ],
  B1: [
    'Carreira, Entrevistas & Reuniões',
    'Narrativas & Cronologia',
    'Consumo, Saúde & Cultura',
    'Opinião, Mídia & Conectores',
    'Expressões, Gírias & Registro',
    'Consolidação Intermediária B1',
  ],
  B2: [
    'Argumentação & Negociação',
    'Liderança, Carreira & Ética',
    'Sociedade, Economia & Ciência',
    'Estilo, Ironia & Subtexto',
    'Registro Formal & Debates',
    'Consolidação Avançada B2',
  ],
  C1: [
    'Retórica Executiva & Academia',
    'Direito, Governança & Política',
    'Ciência, Tecnologia & Inovação',
    'Literatura, Cultura & Nuances',
    'Pragmática Nativa & Diplomacia',
    'Síntese & Maestria C1',
  ],
};

const DEFAULT_GERMANIC_THEMES: Record<CEFRLevel, string[]> = {
  A1: [
    'Saudações, Pronúncia & Base',
    'Café, Compras & Números',
    'Família, Casa & Rotina',
    'Transporte, Hotel & Cidade',
    'Saúde, Clima & Lazer',
    'Pedidos, Regras & Revisão A1',
  ],
  A2: [
    'Rotina, Passado & Histórias',
    'Viagens, Aeroporto & Serviços',
    'Moradia, Banco & Correios',
    'Saúde, Alimentação & Social',
    'Futuro, Possibilidades & Cultura',
    'Consolidação Prática A2',
  ],
  B1: [
    'Trabalho, Entrevistas & Projetos',
    'Cronologia & Relações Causais',
    'Mídia, Consumo & Bem-Estar',
    'Cultura, Opinião & Moradia',
    'Idiomas, Gírias & Registro',
    'Consolidação Intermediária B1',
  ],
  B2: [
    'Negociação & Liderança',
    'Ética Digital & Sustentabilidade',
    'Retórica, Crise & Psicologia',
    'Economia, Literatura & Ironia',
    'Debates & Argumentação Crítica',
    'Consolidação Avançada B2',
  ],
  C1: [
    'Direito, Contratos & Estratégia',
    'Escrita Acadêmica & Pesquisa',
    'Diplomacia, Geopolítica & ESG',
    'Estilística & Expressões Nativas',
    'Inovação, Ciência & Mídia',
    'Maestria Executiva C1',
  ],
};

const FLAGSHIP_LANGUAGES = new Set<LanguageCode>(['en', 'es', 'fr', 'pt', 'de', 'it', 'ja', 'zh']);

const DEFAULT_CEFR_LEXICAL_TARGETS: Record<CEFRLevel, number> = {
  A1: 350,
  A2: 650,
  B1: 1100,
  B2: 1700,
  C1: 2400,
};

function makeBlueprint(
  languageCode: LanguageCode,
  themes: Record<CEFRLevel, string[]>,
  overrides: Partial<LanguageCurriculumBlueprint> = {},
): LanguageCurriculumBlueprint {
  return {
    languageCode,
    minUnits: 120,
    maxUnits: 165,
    minUnitsPerLevel: { ...STANDARD_PER_LEVEL_MIN },
    maxUnitsPerLevel: { ...STANDARD_PER_LEVEL_MAX },
    minUniqueWords: 900,
    requireCuratedSyllabus: true,
    courseTier: FLAGSHIP_LANGUAGES.has(languageCode) ? 'flagship' : 'expanding',
    cefrLexicalTargets: { ...DEFAULT_CEFR_LEXICAL_TARGETS },
    moduleThemesByLevel: themes,
    ...overrides,
  };
}

export const LANGUAGE_CURRICULUM_BLUEPRINT: Record<
  LanguageCode,
  LanguageCurriculumBlueprint
> = {
  en: makeBlueprint('en', {
    A1: [
      'First Contacts, Identity & Basics',
      'Family, Home, Café & Shopping',
      'Everyday Actions, Time & Routines',
      'City, Transit, Hotel & Services',
      'Weather, Health, Clothes & Tech',
      'Abilities, Rules & A1 Integration',
    ],
    A2: [
      'Daily Routines & Past Memories',
      'Travel, Airport & Contingencies',
      'Apartment, Bank, Post & Services',
      'Health, Food & Social Life',
      'Future Plans, Comparisons & Media',
      'Consolidation & Real Scenarios A2',
    ],
    B1: [
      'Career, Interviews & Remote Work',
      'Storytelling, Habits & Chronology',
      'Health, Consumption & Culture',
      'Media, Opinions & Local News',
      'Idioms, Slang & Pragmatic Register',
      'B1 Communicative Autonomy',
    ],
    B2: [
      'Presentations, Negotiation & KPIs',
      'Living Abroad, Media & Ethics',
      'Sustainability, Crisis & Rhetoric',
      'Finance, Psychology & Literature',
      'Taboo, Register & Confirmation',
      'B2 Panel & Critical Fluency',
    ],
    C1: [
      'Executive Leadership & Strategy',
      'Academic Writing & Passive Mastery',
      'Hypothetical Worlds & Legal Discourse',
      'Native Idioms, Nuance & Rhetoric',
      'Global Debates & Diplomacy',
      'C1 Synthesis & High Performance',
    ],
  }, {
    minUnits: 140,
    maxUnits: 155,
  }),
  es: makeBlueprint('es', {
    ...DEFAULT_ROMANCE_THEMES,
    A1: [
      'Cumprimentos, Ser/Llamarse & Portunhol Zero',
      'Cafés, Compras & Falsos Amigos',
      'Rotina, Reflexivos & Família',
      'Direções, Transporte & Serviços',
      'Saúde, Clima & Tempo Livre',
      'Cortesia & Integração A1',
    ],
    A2: [
      'Indefinido vs. Imperfeito',
      'Gustar, Encantar & Vida Social',
      'Viagens, Hotel & Mobilidade',
      'Banco, Correios & Moradia',
      'Futuro & Pronomes (Lo/La/Le)',
      'Consolidação & Imprevistos A2',
    ],
  }),
  fr: makeBlueprint('fr', {
    ...DEFAULT_ROMANCE_THEMES,
    A1: [
      'Saudações, Sons Nasais & Liaison',
      'Cafés, Boulangerie & Compras',
      'Família, Casa & Rotina',
      'Metrô, Hotel & Cidade',
      'Saúde, Clima & Lazer',
      'Cortesia & Integração A1',
    ],
  }),
  it: makeBlueprint('it', {
    ...DEFAULT_ROMANCE_THEMES,
    A1: [
      'Saluti, Pronuncia & Identità',
      'Bar, Ristorante & Shopping',
      'Famiglia, Casa & Routine',
      'Città, Trasporti & Hotel',
      'Salute, Meteo & Tempo Libero',
      'Cortesia (Lei) & Integração A1',
    ],
  }),
  de: makeBlueprint('de', {
    ...DEFAULT_GERMANIC_THEMES,
    A1: [
      'Saudações, V2 & Nominativo',
      'Café, Compras & Acusativo',
      'Família, Casa & Verbos Separáveis',
      'Transporte, Cidade & Dativo Básico',
      'Saúde, Clima & Rotina',
      'Pedidos, Modais & Integração A1',
    ],
  }),
  ru: makeBlueprint('ru', {
    ...DEFAULT_GERMANIC_THEMES,
    A1: [
      'Cirílico, Saudações & Identidade',
      'Café, Compras & Gênero Nominal',
      'Família, Casa & Rotina',
      'Preposicional, Transporte & Cidade',
      'Acusativo, Saúde & Tempo Livre',
      'Cortesia, Passado & Integração A1',
    ],
    A2: [
      'Genitivo, Datas & Possessão',
      'Viagens, Hotel & Mobilidade',
      'Dativo, Saúde & Vida Social',
      'Instrumental, Trabalho & Serviços',
      'Aspecto Verbal (Perf./Imperf.)',
      'Consolidação Prática A2',
    ],
  }),
  ja: makeBlueprint('ja', {
    ...DEFAULT_GERMANIC_THEMES,
    A1: [
      'Hiragana, Saudações & です/ます',
      'Katakana, Números & Café',
      'Compras, Rotina & Partículas は/を/に',
      'Localização (あります/います) & Transporte',
      'Adjetivos い/な, Clima & Passado ました',
      'Convites, Pedidos & Integração A1',
    ],
    A2: [
      'Forma て & Pedidos Educados',
      'Hotel, Banco & Correios no Japão',
      'Experiências (たことがある) & Comparações',
      'Saúde, Receitas & Trânsito',
      'Condicional たら & Planos Sociais',
      'Consolidação de Viagem A2',
    ],
  }),
  zh: makeBlueprint('zh', {
    ...DEFAULT_GERMANIC_THEMES,
    A1: [
      'Tons, Pinyin & Apresentações',
      'Café, Compras & Classificadores',
      'Família, Casa & Horas',
      'Transporte, Hotel & Cidade',
      'Saúde, Clima & Hobbies',
      'Pedidos Educados & Integração A1',
    ],
    A2: [
      'Partículas 了/过 & Experiências',
      'Hotel, Banco & Correios',
      'Comparações (比) & Compras',
      'Trânsito, Receitas & Eventos',
      'Resultativos & Planos',
      'Consolidação de Viagem A2',
    ],
  }),
  ar: makeBlueprint('ar', {
    ...DEFAULT_GERMANIC_THEMES,
    A1: [
      'Alfabeto RTL, Sons & Saudações',
      'Café, Números & Compras',
      'Família, Casa & Possessivos',
      'Cidade, Transporte & Hotel',
      'Saúde, Clima & Rotina',
      'Cortesia & Integração A1',
    ],
  }),
  nl: makeBlueprint('nl', {
    ...DEFAULT_GERMANIC_THEMES,
    A1: [
      'Saudações, de/het & Inversão V2',
      'Café, Supermercado & Compras',
      'Família, Casa & Rotina',
      'Bicicleta, Transporte & Hotel',
      'Saúde, Clima & Lazer',
      'Cortesia, Regras & Integração A1',
    ],
  }),
  af: makeBlueprint('af', {
    ...DEFAULT_GERMANIC_THEMES,
    A1: [
      'Saudações & Dupla Negação (nie...nie)',
      'Café, Compras & Números',
      'Família, Casa & Passado (het ge-)',
      'Transporte, Cidade & Hotel',
      'Saúde, Clima & Lazer',
      'Cortesia & Integração A1',
    ],
  }),
  sv: makeBlueprint('sv', {
    ...DEFAULT_GERMANIC_THEMES,
    A1: [
      'Saudações, en/ett & Ordem V2',
      'Fika, Café & Compras',
      'Família, Casa & Sufixo Definido',
      'Transporte, Hotel & Cidade',
      'Saúde, Clima & Rotina',
      'Cortesia & Integração A1',
    ],
  }),
  tr: makeBlueprint('tr', {
    ...DEFAULT_GERMANIC_THEMES,
    A1: [
      'Alfabeto, Harmonia Vocálica & Plural',
      'Pronomes, Perguntas (mI) & Números',
      'Locativo (-dA), Casa & Família',
      'Presente -Iyor (Afirm./Neg./Int.)',
      'Direções (Dativo/Ablativo) & Cidade',
      'Saúde, Compras & Integração A1',
    ],
  }),
  he: makeBlueprint('he', {
    ...DEFAULT_GERMANIC_THEMES,
    A1: [
      'Alefbet RTL, Niqqud & Saudações',
      'Café, Compras & Gênero',
      'Família, Casa & Presente (Paal)',
      'Cidade, Transporte & Hotel',
      'Saúde, Clima & Rotina',
      'Cortesia & Integração A1',
    ],
  }),
  nb: makeBlueprint('nb', {
    ...DEFAULT_GERMANIC_THEMES,
    A1: [
      'Saudações, en/ei/et & Ordem V2',
      'Café, Compras & Números',
      'Família, Casa & Rotina',
      'Transporte, Hotel & Cidade',
      'Saúde, Clima & Lazer',
      'Cortesia & Integração A1',
    ],
  }),
  da: makeBlueprint('da', {
    ...DEFAULT_GERMANIC_THEMES,
    A1: [
      'Saudações, Pronúncia (Stød) & V2',
      'Café, Compras & Números',
      'Família, Casa & Rotina',
      'Bicicleta, Transporte & Hotel',
      'Saúde, Clima & Lazer',
      'Cortesia & Integração A1',
    ],
  }),
  pt: makeBlueprint('pt', {
    A1: [
      'Greetings, Nasal Vowels & Articles',
      'Ser vs. Estar & Everyday Verbs',
      'Food, Numbers & Contractions',
      'Tu vs. Você, Family & Directions',
      'City, Services & Health Basics',
      'Politeness & A1 Consolidation',
    ],
    A2: [
      'Preterite vs. Imperfect Basics',
      'Reflexives & Object Pronouns',
      'Travel, Hotel & Local Services',
      'Comparisons, Shopping & Progress',
      'Imperative, Health & Social Life',
      'A2 Practical Consolidation',
    ],
    B1: [
      'Present Subjunctive & Personal Infinitive',
      'Por vs. Para, Future & Conditional',
      'Imperfect & Future Subjunctive',
      'Work, Interviews & Narratives',
      'Connectors, Media & Register',
      'B1 Autonomy Consolidation',
    ],
    B2: [
      'Subjuntivo, Concessivas & Ênclise/Próclise',
      'Regência, Crase & Infinitivo Pessoal',
      'Economia Lusófona, Ética & Políticas',
      'Jornalismo, Crônica & Variação',
      'Negociação, Liderança & Ironia',
      'Consolidação B2 CELPE-Bras',
    ],
    C1: [
      'Retórica Acadêmica & Estilística',
      'Subjuntivo Composto, Regência & Crase',
      'Discurso Jurídico & Cidadania',
      'Literatura Lusófona (Machado & Pessoa)',
      'Macroeconomia, IA & Diplomacia',
      'Síntese & Fluência Nativa C1',
    ],
  }),
};

export function getLanguageBlueprint(
  languageCode: LanguageCode,
): LanguageCurriculumBlueprint {
  return LANGUAGE_CURRICULUM_BLUEPRINT[languageCode];
}
