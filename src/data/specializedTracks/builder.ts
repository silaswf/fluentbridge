/**
 * @file src/data/specializedTracks/builder.ts
 * @description Tipos, metadados e construtor compartilhado (buildUnitAndVocab) para as 5 Trilhas Especializadas inéditas em todos os 17 idiomas (28 unidades/idioma).
 * @exports SpecializedTrackId, SpecializedTrackMeta, SPECIALIZED_TRACKS_META, SPECIALIZED_UNITS_PER_LANGUAGE, RawVocabSpec, RawUnitSpec, buildUnitAndVocab, CompactUnitSeed, hydrateCompactSpecs
 */
import type {
  CEFRLevel,
  LanguageCode,
  LessonStep,
  TipCategory,
  Topic,
  TrackTag,
  VocabCard,
} from '../../types/learning';
import { balanceMultipleChoiceStep } from '../../utils/optionBalancer';
import { getImmersionStrings, isImmersionLevel } from '../../utils/immersion';

const SPECIALIZED_MIN_WORDS: Record<CEFRLevel, number> = {
  A1: 15,
  A2: 25,
  B1: 45,
  B2: 80,
  C1: 120,
};

export type SpecializedTrackId = 'business' | 'tech' | 'health' | 'travel' | 'survival';

export interface SpecializedTrackMeta {
  id: SpecializedTrackId;
  titlePt: string;
  subtitlePt: string;
  badgePt: string;
  icon: 'Briefcase' | 'Cpu' | 'HeartPulse' | 'Plane' | 'Compass';
  accentColor: string;
  bgClass: string;
  borderClass: string;
  badgeClass: string;
  trackTags: TrackTag[];
}

export { SPECIALIZED_UNITS_PER_LANGUAGE } from './constants';

export const SPECIALIZED_TRACKS_META: SpecializedTrackMeta[] = [
  {
    id: 'business',
    titlePt: 'Negócios & Liderança',
    subtitlePt: 'Cap table, governança de conselho, M&A e unit economics SaaS.',
    badgePt: 'Executivo B2–C1',
    icon: 'Briefcase',
    accentColor: '#4F46E5',
    bgClass: 'bg-indigo-50/70 dark:bg-indigo-950/35',
    borderClass: 'border-indigo-200 dark:border-indigo-800/80',
    badgeClass: 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900/70 dark:text-indigo-200',
    trackTags: ['business', 'career'],
  },
  {
    id: 'tech',
    titlePt: 'Tecnologia & Engenharia',
    subtitlePt: 'Resiliência distribuída, observabilidade, SLOs e contratos de API.',
    badgePt: 'Engenharia B2–C1',
    icon: 'Cpu',
    accentColor: '#0891B2',
    bgClass: 'bg-cyan-50/70 dark:bg-cyan-950/35',
    borderClass: 'border-cyan-200 dark:border-cyan-800/80',
    badgeClass: 'bg-cyan-100 text-cyan-800 dark:bg-cyan-900/70 dark:text-cyan-200',
    trackTags: ['career', 'business'],
  },
  {
    id: 'health',
    titlePt: 'Saúde & Prática Clínica',
    subtitlePt: 'Anamnese, protocolos de triagem, farmacovigilância e telemedicina.',
    badgePt: 'Clínico B1–C1',
    icon: 'HeartPulse',
    accentColor: '#DB2777',
    bgClass: 'bg-rose-50/70 dark:bg-rose-950/35',
    borderClass: 'border-rose-200 dark:border-rose-800/80',
    badgeClass: 'bg-rose-100 text-rose-800 dark:bg-rose-900/70 dark:text-rose-200',
    trackTags: ['career', 'daily'],
  },
  {
    id: 'travel',
    titlePt: 'Viagens & Mobilidade Global',
    subtitlePt: 'Rerouting aéreo, despacho aduaneiro, sub-rogação e assistência consular.',
    badgePt: 'Mobilidade B1–C1',
    icon: 'Plane',
    accentColor: '#2563EB',
    bgClass: 'bg-blue-50/70 dark:bg-blue-950/35',
    borderClass: 'border-blue-200 dark:border-blue-800/80',
    badgeClass: 'bg-blue-100 text-blue-800 dark:bg-blue-900/70 dark:text-blue-200',
    trackTags: ['travel', 'daily'],
  },
  {
    id: 'survival',
    titlePt: 'Sobrevivência & Viagem Essencial',
    subtitlePt: 'Check-in aéreo, água e comida, transporte urbano e emergências básicas.',
    badgePt: 'Iniciante A1–A2',
    icon: 'Compass',
    accentColor: '#059669',
    bgClass: 'bg-emerald-50/70 dark:bg-emerald-950/35',
    borderClass: 'border-emerald-200 dark:border-emerald-800/80',
    badgeClass: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/70 dark:text-emerald-200',
    trackTags: ['travel', 'daily'],
  },
];

export interface RawVocabSpec {
  word: string;
  translation: string;
  ipa: string;
  exampleTarget: string;
  examplePt: string;
  visualConceptId: string;
}

export interface RawUnitSpec {
  trackId: SpecializedTrackId;
  unitIndex: 1 | 2 | 3 | 4 | 5 | 6;
  level: CEFRLevel;
  titlePt: string;
  titleEn: string;
  subtitle: string;
  estimatedMinutes: number;
  coverConceptId: string;
  tipCategory: TipCategory;
  tipTitle: string;
  tipSummary: string;
  tipDetails: string;
  tipExamples: Array<{ en: string; pt: string; highlight?: string }>;
  vocab: RawVocabSpec[];
  listening: {
    speakerLabel: string;
    contextPt: string;
    audioText: string;
    question: string;
    options: [string, string, string, string];
    correctIndex: number;
    explanation: string;
    hintTip: string;
  };
  reading: {
    title: string;
    format: 'email' | 'article' | 'chat';
    text: string;
    question: string;
    options: [string, string, string, string];
    correctIndex: number;
    explanation: string;
    hintTip: string;
  };
  speaking: {
    promptPt: string;
    targetSentence: string;
    translationPt: string;
    ipa: string;
    brPhoneticHint: string;
    focusTip: string;
  };
  writing: {
    promptPt: string;
    scenarioPt: string;
    minWords: number;
    checklist: Array<{ label: string; keywords: string[] }>;
    modelAnswer: string;
    hintTip: string;
  };
}

const TRACK_META_MAP: Record<SpecializedTrackId, SpecializedTrackMeta> = {
  business: SPECIALIZED_TRACKS_META[0],
  tech: SPECIALIZED_TRACKS_META[1],
  health: SPECIALIZED_TRACKS_META[2],
  travel: SPECIALIZED_TRACKS_META[3],
  survival: SPECIALIZED_TRACKS_META[4],
};

export function buildUnitAndVocab(
  lang: LanguageCode,
  spec: RawUnitSpec,
): { topic: Topic; vocab: VocabCard[] } {
  const meta = TRACK_META_MAP[spec.trackId];
  const topicId = `spec-${lang}-${spec.trackId}-${spec.unitIndex}`;
  const conceptKey = `spec:${lang}:${spec.trackId}:${spec.unitIndex}`;
  const prerequisiteConcepts =
    spec.unitIndex > 1
      ? [`spec:${lang}:${spec.trackId}:${spec.unitIndex - 1}`]
      : [];
  const imm = getImmersionStrings(lang, spec.level);
  const inImmersion = isImmersionLevel(spec.level, lang);

  const vocab: VocabCard[] = spec.vocab.map((v, idx) => ({
    id: `${topicId}-v${idx + 1}`,
    topicId,
    languageCode: lang,
    level: spec.level,
    word: v.word,
    translation: v.translation,
    ipa: v.ipa,
    exampleEn: v.exampleTarget,
    examplePt: v.examplePt,
    category: `specialized_${spec.trackId}`,
    strength: 'weak',
    reviewCount: 0,
    visualConceptId: v.visualConceptId,
  }));

  const primaryCard = vocab[0];
  const distractorWords = vocab.slice(1, 4).map((c) => c.word);
  const fillBlankStep: LessonStep | null =
    primaryCard &&
    primaryCard.exampleEn.toLowerCase().includes(primaryCard.word.toLowerCase()) &&
    distractorWords.length >= 2
      ? balanceMultipleChoiceStep(
          {
            id: `${topicId}-fill`,
            type: 'fill_blank',
            promptPt: imm.fillBlankPrompt,
            sentenceBefore: primaryCard.exampleEn.slice(
              0,
              primaryCard.exampleEn.toLowerCase().indexOf(primaryCard.word.toLowerCase()),
            ),
            sentenceAfter: primaryCard.exampleEn.slice(
              primaryCard.exampleEn.toLowerCase().indexOf(primaryCard.word.toLowerCase()) +
                primaryCard.word.length,
            ),
            options: [primaryCard.word, ...distractorWords].slice(0, 4),
            correctIndex: 0,
            explanation: inImmersion
              ? `${primaryCard.word} (${spec.tipTitle})`
              : `"${primaryCard.word}" = ${primaryCard.translation}. ${spec.tipSummary}`,
            hintTip: spec.tipSummary,
          },
          spec.level,
          lang,
        )
      : null;

  const steps: LessonStep[] = [
    {
      id: `${topicId}-vocab`,
      type: 'vocab_intro',
      titlePt: inImmersion
        ? spec.titleEn
        : lang === 'pt'
          ? `Technical Vocabulary: ${spec.titleEn}`
          : `Léxico Técnico: ${spec.titlePt}`,
      cards: vocab,
    },
    {
      id: `${topicId}-tip`,
      type: 'tip',
      tip: {
        id: `${topicId}-tip-content`,
        category: spec.tipCategory,
        title: spec.tipTitle,
        summary: spec.tipSummary,
        details: spec.tipDetails,
        examples: spec.tipExamples,
      },
    },
    balanceMultipleChoiceStep(
      {
        id: `${topicId}-listen`,
        type: 'listening',
        speakerLabel: spec.listening.speakerLabel,
        contextPt: inImmersion ? spec.titleEn : spec.listening.contextPt,
        audioText: spec.listening.audioText,
        question: spec.listening.question,
        options: spec.listening.options,
        correctIndex: spec.listening.correctIndex,
        explanation: spec.listening.explanation,
        hintTip: spec.listening.hintTip,
      },
      spec.level,
      lang,
    ),
    balanceMultipleChoiceStep(
      {
        id: `${topicId}-read`,
        type: 'reading',
        title: inImmersion ? spec.titleEn : spec.reading.title,
        format: spec.reading.format,
        text: spec.reading.text,
        glossary: spec.vocab.slice(0, 4).map((v) => ({
          word: v.word,
          translation: v.translation,
          ipa: v.ipa,
        })),
        question: spec.reading.question,
        options: spec.reading.options,
        correctIndex: spec.reading.correctIndex,
        explanation: spec.reading.explanation,
        hintTip: spec.reading.hintTip,
      },
      spec.level,
      lang,
    ),
    ...(fillBlankStep ? [fillBlankStep] : []),
    {
      id: `${topicId}-speak`,
      type: 'speaking',
      promptPt: inImmersion ? imm.speakingPrompt : spec.speaking.promptPt,
      targetSentence: spec.speaking.targetSentence,
      translationPt: spec.speaking.translationPt,
      ipa: spec.speaking.ipa,
      brPhoneticHint: spec.speaking.brPhoneticHint,
      focusTip: spec.speaking.focusTip,
    },
    {
      id: `${topicId}-write`,
      type: 'writing_free',
      promptPt: spec.writing.promptPt,
      scenarioPt: inImmersion ? spec.titleEn : spec.writing.scenarioPt,
      minWords: Math.max(spec.writing.minWords, SPECIALIZED_MIN_WORDS[spec.level]),
      checklist: spec.writing.checklist,
      modelAnswer: spec.writing.modelAnswer,
      hintTip: spec.writing.hintTip,
    },
  ];

  const topic: Topic = {
    id: topicId,
    languageCode: lang,
    titlePt: spec.titlePt,
    titleEn: spec.titleEn,
    subtitle: spec.subtitle,
    level: spec.level,
    estimatedMinutes: spec.estimatedMinutes,
    icon: meta.icon,
    color: meta.accentColor,
    coverConceptId: spec.coverConceptId,
    trackTags: meta.trackTags,
    conceptKey,
    prerequisiteConcepts,
    canDoPt: spec.subtitle,
    topicTipsSummary: [spec.tipTitle, spec.tipSummary],
    steps,
  };

  return { topic, vocab };
}

export interface CompactUnitSeed {
  trackId: SpecializedTrackId;
  unitIndex: 1 | 2 | 3 | 4 | 5 | 6;
  level: CEFRLevel;
  titlePt: string;
  titleEn: string;
  subtitle: string;
  coverConceptId: string;
  tipCategory: TipCategory;
  tipTitle: string;
  tipSummary: string;
  tipDetails: string;
  exampleTarget: string;
  examplePt: string;
  vocab: Array<
    [
      word: string,
      translation: string,
      ipa: string,
      exTarget: string,
      exPt: string,
      conceptId: string,
    ]
  >;
  audioText: string;
  listenQ: string;
  listenRight: string;
  listenWrong1: string;
  listenWrong2: string;
  listenWrong3: string;
  readText: string;
  readQ: string;
  readRight: string;
  readWrong1: string;
  readWrong2: string;
  readWrong3: string;
  speakTarget: string;
  speakPt: string;
  speakIpa: string;
  speakHint: string;
  writePrompt: string;
  writeModel: string;
  speakerLabel: string;
}

export function hydrateCompactSpecs(
  lang: LanguageCode,
  seeds: CompactUnitSeed[],
): RawUnitSpec[] {
  return seeds.map((s) => {
    const inImmersion = isImmersionLevel(s.level, lang);
    const imm = getImmersionStrings(lang, s.level);
    return {
    trackId: s.trackId,
    unitIndex: s.unitIndex,
    level: s.level,
    titlePt: s.titlePt,
    titleEn: s.titleEn,
    subtitle: s.subtitle,
    estimatedMinutes: s.level === 'C1' ? 15 : s.level === 'B2' ? 14 : 12,
    coverConceptId: s.coverConceptId,
    tipCategory: s.tipCategory,
    tipTitle: s.tipTitle,
    tipSummary: s.tipSummary,
    tipDetails: s.tipDetails,
    tipExamples: [{ en: s.exampleTarget, pt: s.examplePt }],
    vocab: s.vocab.map(
      ([word, translation, ipa, exampleTarget, examplePt, visualConceptId]) => ({
        word,
        translation,
        ipa,
        exampleTarget,
        examplePt,
        visualConceptId,
      }),
    ),
    listening: {
      speakerLabel: s.speakerLabel,
      contextPt: inImmersion
        ? s.titleEn
        : lang === 'pt'
          ? 'Listen to the domain briefing and answer.'
          : 'Ouça o briefing técnico e responda.',
      audioText: s.audioText,
      question: s.listenQ,
      options: [s.listenRight, s.listenWrong1, s.listenWrong2, s.listenWrong3],
      correctIndex: 0,
      explanation: `${s.listenRight} — ${s.tipSummary}`,
      hintTip: s.tipSummary,
    },
    reading: {
      title: inImmersion ? s.titleEn : s.titlePt,
      format: 'article',
      text: s.readText,
      question: s.readQ,
      options: [s.readRight, s.readWrong1, s.readWrong2, s.readWrong3],
      correctIndex: 0,
      explanation: `${s.readRight} — ${s.tipSummary}`,
      hintTip: s.tipSummary,
    },
    speaking: {
      promptPt: inImmersion
        ? imm.speakingPrompt
        : lang === 'pt'
          ? 'Read the specialized statement aloud.'
          : 'Pronuncie a declaração especializada em voz alta.',
      targetSentence: s.speakTarget,
      translationPt: s.speakPt,
      ipa: s.speakIpa,
      brPhoneticHint: s.speakHint,
      focusTip: s.tipTitle,
    },
    writing: {
      promptPt: s.writePrompt,
      scenarioPt: inImmersion ? s.titleEn : s.subtitle,
      minWords: SPECIALIZED_MIN_WORDS[s.level],
      checklist: [
        {
          label: inImmersion
            ? s.tipTitle
            : lang === 'pt'
              ? 'Use specialized terms'
              : 'Usar léxico técnico',
          keywords: s.vocab.slice(0, 3).map((v) => v[0]),
        },
      ],
      modelAnswer: s.writeModel,
      hintTip: s.tipSummary,
    },
  };
  });
}
