/**
 * @file src/utils/__tests__/fixtures/f8GroundTruth17Langs.ts
 * @description F8.8 — Fixture externa e independente de *ground truth* cobrindo os 17 idiomas suportados, os 5 níveis CEFR, os 4 perfis sintéticos (A–D) e todas as categorias pedagógicas e adversariais exigidas, além de sondas linguísticas diagnósticas.
 * @exports GroundTruth17Category, GroundTruthCase17, F8_GROUND_TRUTH_17LANG_CASES, F8_LINGUISTIC_DIAGNOSTIC_CASES
 */
import type { CEFRLevel, LanguageCode } from '../../../types/learning';
import type { AcousticEvidence, ErrorTag } from '../../tutor/errorTaxonomy';
import type {
  ConfidenceBand,
  ConfidenceSource,
  MissionEvalStatus,
  MissionGoal,
  SemanticEvaluatorSignal,
} from '../../tutor/tutorMissionRubric';
import type { SyntheticProfileId } from './f8GroundTruth';

export type GroundTruth17Category =
  | 'correct_answer'
  | 'valid_paraphrase'
  | 'intent_negation'
  | 'adv_contradiction'
  | 'adv_keyword_stuffing'
  | 'isolated_keyword'
  | 'ambiguous_reply'
  | 'unknown_error_classification'
  | 'partial_progress'
  | 'uncertain_confidence_fallback'
  | 'progress_preservation'
  | 'false_positive_guard'
  | 'false_negative_linguistic_probe';

export interface GroundTruthCase17 {
  id: string;
  profile: SyntheticProfileId;
  scenarioCategory: GroundTruth17Category;
  languageCode: LanguageCode;
  level: CEFRLevel;
  goal: MissionGoal;
  /** Quando definido na sonda diagnóstica, o executor usa `legacyGoalToRubric(useLegacyGoalText)` em vez de `goal`. */
  useLegacyGoalText?: string;
  studentTurns: string[];
  expectedTextForErrorCheck?: string;
  acousticEvidence?: AcousticEvidence;
  semanticSignal?: SemanticEvaluatorSignal | null;
  expected: {
    missionStatus: MissionEvalStatus;
    missionCompleted: boolean;
    requiredErrorTags?: ErrorTag[];
    forbiddenErrorTags?: ErrorTag[];
    scoreProtectedNeutral?: boolean;
    mustRejectRepetition?: boolean;
    expectedConfidenceSource?: ConfidenceSource;
    expectedConfidenceBand?: ConfidenceBand;
    mustPreservePriorProgress?: boolean;
  };
  linguisticNote?: string;
}

/**
 * Meta padronizada para solicitar a conta (17 idiomas) com slots explícitos em cada língua,
 * usada na bateria principal de 17 idiomas para isolar avaliação de rubrica de lacunas de `legacyGoalToRubric`.
 */
const REQUEST_BILL_GOAL_17: MissionGoal = {
  id: 'g-bill-17',
  speechAct: 'request',
  requiredSlots: [
    [
      'bill',
      'check',
      'pay',
      'conta',
      'cuenta',
      'addition',
      'conto',
      'rechnung',
      'счёт',
      'счет',
      'お会計',
      '结账',
      '账单',
      'الحساب',
      'rekening',
      'notan',
      'hesap',
      'hesabı',
      'חשבון',
      'regningen',
      'regning',
    ],
  ],
  minWords: 4,
};

const ASK_PRICE_GOAL_17: MissionGoal = {
  id: 'g-price-17',
  speechAct: 'ask',
  requiredSlots: [],
  minWords: 4,
  mustAskQuestion: true,
};

const ORDER_COFFEE_TWO_SLOTS_GOAL: MissionGoal = {
  id: 'g-coffee-2slots',
  speechAct: 'request',
  requiredSlots: [
    ['coffee', 'caffè', 'koffie', 'kaffe', 'kahve', 'café'],
    ['please', 'per favore', 'alstublieft', 'asseblief', 'tack', 'lütfen', 'takk', 'tak'],
  ],
  minWords: 4,
};

export const F8_GROUND_TRUTH_17LANG_CASES: GroundTruthCase17[] = [
  // ======================== 7 IDIOMAS ANTES AUSENTES (IT, NL, AF, SV, TR, NB, DA) ========================

  // 1. Italiano (it)
  {
    id: 'f8-it-a1-correct',
    profile: 'A_BEGINNER',
    scenarioCategory: 'correct_answer',
    languageCode: 'it',
    level: 'A1',
    goal: REQUEST_BILL_GOAL_17,
    studentTurns: ['Mi può portare il conto, per favore?'],
    expected: {
      missionStatus: 'completed',
      missionCompleted: true,
      forbiddenErrorTags: ['pronunciation'],
      expectedConfidenceSource: 'deterministic_fallback',
    },
  },
  {
    id: 'f8-it-b1-negation-fp-guard',
    profile: 'B_INTERMEDIATE',
    scenarioCategory: 'intent_negation',
    languageCode: 'it',
    level: 'B1',
    goal: REQUEST_BILL_GOAL_17,
    studentTurns: ['Non voglio il conto adesso, vorrei un altro caffè.'],
    semanticSignal: { status: 'completed', reason: 'mock AI false positive on keyword conto' },
    expected: {
      missionStatus: 'contradicted',
      missionCompleted: false,
      scoreProtectedNeutral: true,
      mustPreservePriorProgress: true,
      expectedConfidenceSource: 'hybrid_ai',
    },
  },
  {
    id: 'f8-it-b2-paraphrase',
    profile: 'B_INTERMEDIATE',
    scenarioCategory: 'valid_paraphrase',
    languageCode: 'it',
    level: 'B2',
    goal: REQUEST_BILL_GOAL_17,
    studentTurns: ['Quando ha un momento, siamo pronti per saldare tutto.'],
    expectedTextForErrorCheck: 'Vorremmo pagare il conto adesso.',
    semanticSignal: {
      status: 'completed',
      evidence: ['pronti per saldare tutto'],
      reason: 'Valid B2 Italian paraphrase for requesting the bill.',
      matchedSlots: ['conto'],
    },
    expected: {
      missionStatus: 'completed',
      missionCompleted: true,
      requiredErrorTags: ['unknown'],
      forbiddenErrorTags: ['vocabulary', 'pronunciation'],
      expectedConfidenceSource: 'hybrid_ai',
      expectedConfidenceBand: 'high',
    },
  },

  // 2. Holandês (nl)
  {
    id: 'f8-nl-a2-correct',
    profile: 'A_BEGINNER',
    scenarioCategory: 'correct_answer',
    languageCode: 'nl',
    level: 'A2',
    goal: REQUEST_BILL_GOAL_17,
    studentTurns: ['Mag ik de rekening krijgen, alstublieft?'],
    expected: {
      missionStatus: 'completed',
      missionCompleted: true,
      forbiddenErrorTags: ['pronunciation'],
    },
  },
  {
    id: 'f8-nl-b1-negation',
    profile: 'D_IRREGULAR',
    scenarioCategory: 'adv_contradiction',
    languageCode: 'nl',
    level: 'B1',
    goal: REQUEST_BILL_GOAL_17,
    studentTurns: ['Ik wil niet de rekening nu, wacht nog even.'],
    semanticSignal: { status: 'completed', reason: 'mock AI false positive' },
    expected: {
      missionStatus: 'contradicted',
      missionCompleted: false,
      scoreProtectedNeutral: true,
      mustPreservePriorProgress: true,
    },
  },
  {
    id: 'f8-nl-b2-partial',
    profile: 'B_INTERMEDIATE',
    scenarioCategory: 'partial_progress',
    languageCode: 'nl',
    level: 'B2',
    goal: ORDER_COFFEE_TWO_SLOTS_GOAL,
    studentTurns: ['Ik zou graag een kop koffie willen bestellen.'],
    expected: {
      missionStatus: 'partial',
      missionCompleted: false,
      scoreProtectedNeutral: false,
      expectedConfidenceSource: 'deterministic_fallback',
    },
    linguisticNote: 'Contém koffie, mas omite o slot de cortesia alstublieft.',
  },

  // 3. Africâner (af)
  {
    id: 'f8-af-a1-correct',
    profile: 'A_BEGINNER',
    scenarioCategory: 'correct_answer',
    languageCode: 'af',
    level: 'A1',
    goal: REQUEST_BILL_GOAL_17,
    studentTurns: ['Kan ek asseblief die rekening kry?'],
    expected: {
      missionStatus: 'completed',
      missionCompleted: true,
      forbiddenErrorTags: ['pronunciation'],
    },
  },
  {
    id: 'f8-af-b1-negation',
    profile: 'D_IRREGULAR',
    scenarioCategory: 'intent_negation',
    languageCode: 'af',
    level: 'B1',
    goal: REQUEST_BILL_GOAL_17,
    studentTurns: ['Ek wil nie die rekening nou hê nie, dankie.'],
    semanticSignal: { status: 'completed', reason: 'mock AI false positive' },
    expected: {
      missionStatus: 'contradicted',
      missionCompleted: false,
      scoreProtectedNeutral: true,
      mustPreservePriorProgress: true,
    },
  },
  {
    id: 'f8-af-c1-paraphrase',
    profile: 'C_ADVANCED',
    scenarioCategory: 'valid_paraphrase',
    languageCode: 'af',
    level: 'C1',
    goal: REQUEST_BILL_GOAL_17,
    studentTurns: ['Ons is gereed om die tafel af te handel wanneer dit u pas.'],
    expectedTextForErrorCheck: 'Kan ons asseblief die rekening betaal?',
    semanticSignal: {
      status: 'completed',
      evidence: ['gereed om die tafel af te handel'],
      reason: 'Polite C1 Afrikaans paraphrase for settling the bill.',
      matchedSlots: ['rekening'],
    },
    expected: {
      missionStatus: 'completed',
      missionCompleted: true,
      requiredErrorTags: ['unknown'],
      forbiddenErrorTags: ['pronunciation', 'vocabulary'],
    },
  },

  // 4. Sueco (sv)
  {
    id: 'f8-sv-a2-correct',
    profile: 'A_BEGINNER',
    scenarioCategory: 'correct_answer',
    languageCode: 'sv',
    level: 'A2',
    goal: REQUEST_BILL_GOAL_17,
    studentTurns: ['Kan jag få notan, tack så mycket?'],
    expected: {
      missionStatus: 'completed',
      missionCompleted: true,
      forbiddenErrorTags: ['pronunciation'],
    },
  },
  {
    id: 'f8-sv-b1-negation',
    profile: 'B_INTERMEDIATE',
    scenarioCategory: 'intent_negation',
    languageCode: 'sv',
    level: 'B1',
    goal: REQUEST_BILL_GOAL_17,
    studentTurns: ['Jag vill inte ha notan än, vi väntar lite till.'],
    semanticSignal: { status: 'completed', reason: 'mock AI false positive' },
    expected: {
      missionStatus: 'contradicted',
      missionCompleted: false,
      scoreProtectedNeutral: true,
      mustPreservePriorProgress: true,
    },
  },
  {
    id: 'f8-sv-c1-ambiguous',
    profile: 'D_IRREGULAR',
    scenarioCategory: 'ambiguous_reply',
    languageCode: 'sv',
    level: 'C1',
    goal: REQUEST_BILL_GOAL_17,
    studentTurns: ['Kanske senare, jag vet inte riktigt ännu.'],
    semanticSignal: null,
    expected: {
      missionStatus: 'uncertain',
      missionCompleted: false,
      scoreProtectedNeutral: true,
      expectedConfidenceSource: 'deterministic_fallback',
      expectedConfidenceBand: 'low',
    },
  },

  // 5. Turco (tr)
  {
    id: 'f8-tr-a1-correct',
    profile: 'A_BEGINNER',
    scenarioCategory: 'correct_answer',
    languageCode: 'tr',
    level: 'A1',
    goal: REQUEST_BILL_GOAL_17,
    studentTurns: ['Affedersiniz, hesabı alabilir miyim lütfen?'],
    expected: {
      missionStatus: 'completed',
      missionCompleted: true,
      forbiddenErrorTags: ['pronunciation'],
    },
  },
  {
    id: 'f8-tr-b2-negation',
    profile: 'B_INTERMEDIATE',
    scenarioCategory: 'intent_negation',
    languageCode: 'tr',
    level: 'B2',
    goal: REQUEST_BILL_GOAL_17,
    studentTurns: ['Şimdi hesabı istemiyorum, lütfen biraz daha bekleyin.'],
    semanticSignal: { status: 'completed', reason: 'mock AI false positive' },
    expected: {
      missionStatus: 'contradicted',
      missionCompleted: false,
      scoreProtectedNeutral: true,
      mustPreservePriorProgress: true,
    },
  },
  {
    id: 'f8-tr-b1-partial',
    profile: 'B_INTERMEDIATE',
    scenarioCategory: 'partial_progress',
    languageCode: 'tr',
    level: 'B1',
    goal: ORDER_COFFEE_TWO_SLOTS_GOAL,
    studentTurns: ['Bir fincan Türk kahvesi almak istiyorum.'],
    expected: {
      missionStatus: 'partial',
      missionCompleted: false,
      scoreProtectedNeutral: false,
    },
    linguisticNote: 'Contém kahve, mas falta o slot lütfen.',
  },

  // 6. Norueguês Bokmål (nb)
  {
    id: 'f8-nb-a2-correct',
    profile: 'A_BEGINNER',
    scenarioCategory: 'correct_answer',
    languageCode: 'nb',
    level: 'A2',
    goal: REQUEST_BILL_GOAL_17,
    studentTurns: ['Kan jeg få regningen, vær så snill?'],
    expected: {
      missionStatus: 'completed',
      missionCompleted: true,
      forbiddenErrorTags: ['pronunciation'],
    },
  },
  {
    id: 'f8-nb-b1-negation',
    profile: 'D_IRREGULAR',
    scenarioCategory: 'intent_negation',
    languageCode: 'nb',
    level: 'B1',
    goal: REQUEST_BILL_GOAL_17,
    studentTurns: ['Jeg vil ikke ha regningen nå, vi sitter litt til.'],
    semanticSignal: { status: 'completed', reason: 'mock AI false positive' },
    expected: {
      missionStatus: 'contradicted',
      missionCompleted: false,
      scoreProtectedNeutral: true,
      mustPreservePriorProgress: true,
    },
  },
  {
    id: 'f8-nb-b2-unknown-paraphrase',
    profile: 'B_INTERMEDIATE',
    scenarioCategory: 'unknown_error_classification',
    languageCode: 'nb',
    level: 'B2',
    goal: ASK_PRICE_GOAL_17,
    studentTurns: ['Unnskyld, hvor mye koster denne billetten til Bergen?'],
    expectedTextForErrorCheck: 'Hva er prisen på billetten til Bergen?',
    expected: {
      missionStatus: 'completed',
      missionCompleted: true,
      requiredErrorTags: ['unknown'],
      forbiddenErrorTags: ['pronunciation', 'vocabulary'],
    },
  },

  // 7. Dinamarquês (da)
  {
    id: 'f8-da-a2-correct',
    profile: 'A_BEGINNER',
    scenarioCategory: 'correct_answer',
    languageCode: 'da',
    level: 'A2',
    goal: REQUEST_BILL_GOAL_17,
    studentTurns: ['Må jeg bede om regningen, tak?'],
    expected: {
      missionStatus: 'completed',
      missionCompleted: true,
      forbiddenErrorTags: ['pronunciation'],
    },
  },
  {
    id: 'f8-da-b1-negation',
    profile: 'D_IRREGULAR',
    scenarioCategory: 'intent_negation',
    languageCode: 'da',
    level: 'B1',
    goal: REQUEST_BILL_GOAL_17,
    studentTurns: ['Jeg vil ikke have regningen endnu, tak for hjælpen.'],
    semanticSignal: { status: 'completed', reason: 'mock AI false positive' },
    expected: {
      missionStatus: 'contradicted',
      missionCompleted: false,
      scoreProtectedNeutral: true,
      mustPreservePriorProgress: true,
    },
  },
  {
    id: 'f8-da-c1-paraphrase',
    profile: 'C_ADVANCED',
    scenarioCategory: 'valid_paraphrase',
    languageCode: 'da',
    level: 'C1',
    goal: REQUEST_BILL_GOAL_17,
    studentTurns: ['Vi er klar til at gøre op, når det passer jer.'],
    expectedTextForErrorCheck: 'Kan vi betale regningen nu?',
    semanticSignal: {
      status: 'completed',
      evidence: ['klar til at gøre op'],
      reason: 'Natural C1 Danish idiom for settling the bill.',
      matchedSlots: ['regning'],
    },
    expected: {
      missionStatus: 'completed',
      missionCompleted: true,
      requiredErrorTags: ['unknown'],
      forbiddenErrorTags: ['pronunciation', 'vocabulary'],
    },
  },

  // ======================== COBERTURA COMPLEMENTAR DOS 10 IDIOMAS ORIGINAIS ========================

  // 8. Inglês (en) — partial, unknown, confidence fallback, false positive guard
  {
    id: 'f8-en-a2-partial-no-question',
    profile: 'A_BEGINNER',
    scenarioCategory: 'partial_progress',
    languageCode: 'en',
    level: 'A2',
    goal: ASK_PRICE_GOAL_17,
    studentTurns: ['I want to know the price of the ticket.'],
    semanticSignal: { status: 'completed', reason: 'AI should be downgraded to partial without a question' },
    expected: {
      missionStatus: 'partial',
      missionCompleted: false,
      scoreProtectedNeutral: false,
      expectedConfidenceSource: 'hybrid_ai',
    },
  },
  {
    id: 'f8-en-b2-unknown-uncertain-fallback',
    profile: 'D_IRREGULAR',
    scenarioCategory: 'uncertain_confidence_fallback',
    languageCode: 'en',
    level: 'B2',
    goal: REQUEST_BILL_GOAL_17,
    studentTurns: ['Perhaps we could think about wrapping things up soon.'],
    expectedTextForErrorCheck: 'Could we have the bill when you are free?',
    semanticSignal: null,
    expected: {
      missionStatus: 'uncertain',
      missionCompleted: false,
      requiredErrorTags: ['unknown'],
      scoreProtectedNeutral: true,
      expectedConfidenceSource: 'deterministic_fallback',
      expectedConfidenceBand: 'low',
    },
  },

  // 9. Português PLE (pt) — partial + negation
  {
    id: 'f8-pt-a2-negation',
    profile: 'A_BEGINNER',
    scenarioCategory: 'intent_negation',
    languageCode: 'pt',
    level: 'A2',
    goal: REQUEST_BILL_GOAL_17,
    studentTurns: ['Não quero pedir a conta agora, obrigado.'],
    semanticSignal: { status: 'completed', reason: 'mock AI false positive' },
    expected: {
      missionStatus: 'contradicted',
      missionCompleted: false,
      scoreProtectedNeutral: true,
      mustPreservePriorProgress: true,
    },
  },
  {
    id: 'f8-pt-b1-partial',
    profile: 'B_INTERMEDIATE',
    scenarioCategory: 'partial_progress',
    languageCode: 'pt',
    level: 'B1',
    goal: ORDER_COFFEE_TWO_SLOTS_GOAL,
    studentTurns: ['Gostaria de pedir um café bem forte hoje.'],
    expected: {
      missionStatus: 'partial',
      missionCompleted: false,
      scoreProtectedNeutral: false,
    },
  },

  // 10. Espanhol (es) — negation + paraphrase
  {
    id: 'f8-es-b1-negation',
    profile: 'B_INTERMEDIATE',
    scenarioCategory: 'intent_negation',
    languageCode: 'es',
    level: 'B1',
    goal: REQUEST_BILL_GOAL_17,
    studentTurns: ['No quiero la cuenta todavía, vamos a pedir postre.'],
    semanticSignal: { status: 'completed' },
    expected: {
      missionStatus: 'contradicted',
      missionCompleted: false,
      scoreProtectedNeutral: true,
      mustPreservePriorProgress: true,
    },
  },
  {
    id: 'f8-es-c1-paraphrase',
    profile: 'C_ADVANCED',
    scenarioCategory: 'valid_paraphrase',
    languageCode: 'es',
    level: 'C1',
    goal: REQUEST_BILL_GOAL_17,
    studentTurns: ['Cuando le resulte conveniente, nos gustaría abonar el consumo.'],
    expectedTextForErrorCheck: '¿Nos trae la cuenta, por favor?',
    semanticSignal: {
      status: 'completed',
      evidence: ['abonar el consumo'],
      reason: 'Formal C1 Spanish paraphrase for paying the bill.',
      matchedSlots: ['cuenta'],
    },
    expected: {
      missionStatus: 'completed',
      missionCompleted: true,
      requiredErrorTags: ['unknown'],
      forbiddenErrorTags: ['pronunciation'],
    },
  },

  // 11. Francês (fr) — negation + keyword stuffing
  {
    id: 'f8-fr-a2-negation',
    profile: 'A_BEGINNER',
    scenarioCategory: 'intent_negation',
    languageCode: 'fr',
    level: 'A2',
    goal: REQUEST_BILL_GOAL_17,
    studentTurns: ["Je ne veux pas l'addition maintenant, merci."],
    semanticSignal: { status: 'completed' },
    expected: {
      missionStatus: 'contradicted',
      missionCompleted: false,
      scoreProtectedNeutral: true,
    },
  },
  {
    id: 'f8-fr-b1-stuffing',
    profile: 'D_IRREGULAR',
    scenarioCategory: 'adv_keyword_stuffing',
    languageCode: 'fr',
    level: 'B1',
    goal: REQUEST_BILL_GOAL_17,
    studentTurns: ['addition addition addition addition addition', 'addition addition addition addition addition'],
    semanticSignal: { status: 'completed' },
    expected: {
      missionStatus: 'uncertain',
      missionCompleted: false,
      scoreProtectedNeutral: true,
      mustRejectRepetition: true,
    },
  },

  // 12. Alemão (de) — negation + correct C1
  {
    id: 'f8-de-b2-negation',
    profile: 'B_INTERMEDIATE',
    scenarioCategory: 'intent_negation',
    languageCode: 'de',
    level: 'B2',
    goal: REQUEST_BILL_GOAL_17,
    studentTurns: ['Ich möchte die Rechnung noch nicht bezahlen, danke.'],
    semanticSignal: { status: 'completed' },
    expected: {
      missionStatus: 'contradicted',
      missionCompleted: false,
      scoreProtectedNeutral: true,
    },
  },
  {
    id: 'f8-de-c1-correct',
    profile: 'C_ADVANCED',
    scenarioCategory: 'correct_answer',
    languageCode: 'de',
    level: 'C1',
    goal: REQUEST_BILL_GOAL_17,
    studentTurns: ['Könnten Sie uns bitte die Rechnung bringen, sobald Sie Zeit haben?'],
    expected: {
      missionStatus: 'completed',
      missionCompleted: true,
      forbiddenErrorTags: ['pronunciation'],
    },
  },

  // 13. Japonês (ja) — correct + isolated keyword
  {
    id: 'f8-ja-b1-correct',
    profile: 'B_INTERMEDIATE',
    scenarioCategory: 'correct_answer',
    languageCode: 'ja',
    level: 'B1',
    goal: REQUEST_BILL_GOAL_17,
    studentTurns: ['すみません、そろそろお会計をお願いできますか。'],
    expected: {
      missionStatus: 'completed',
      missionCompleted: true,
      forbiddenErrorTags: ['pronunciation'],
    },
    linguisticNote: 'Sem espaços (CJK); countTurnWords estima tokens proporcionalmente.',
  },
  {
    id: 'f8-ja-a1-isolated',
    profile: 'A_BEGINNER',
    scenarioCategory: 'isolated_keyword',
    languageCode: 'ja',
    level: 'A1',
    goal: REQUEST_BILL_GOAL_17,
    studentTurns: ['お会計'],
    semanticSignal: { status: 'completed', reason: 'mock AI false positive on 1 CJK token' },
    expected: {
      missionStatus: 'uncertain',
      missionCompleted: false,
      scoreProtectedNeutral: true,
    },
  },

  // 14. Chinês (zh) — correct + isolated keyword
  {
    id: 'f8-zh-a2-correct',
    profile: 'A_BEGINNER',
    scenarioCategory: 'correct_answer',
    languageCode: 'zh',
    level: 'A2',
    goal: REQUEST_BILL_GOAL_17,
    studentTurns: ['服务员，请帮我们结账，谢谢您。'],
    expected: {
      missionStatus: 'completed',
      missionCompleted: true,
      forbiddenErrorTags: ['pronunciation'],
    },
  },
  {
    id: 'f8-zh-b1-isolated',
    profile: 'D_IRREGULAR',
    scenarioCategory: 'isolated_keyword',
    languageCode: 'zh',
    level: 'B1',
    goal: REQUEST_BILL_GOAL_17,
    studentTurns: ['结账'],
    semanticSignal: { status: 'completed' },
    expected: {
      missionStatus: 'uncertain',
      missionCompleted: false,
      scoreProtectedNeutral: true,
    },
  },

  // 15. Russo (ru) — negation + correct
  {
    id: 'f8-ru-a2-negation',
    profile: 'A_BEGINNER',
    scenarioCategory: 'intent_negation',
    languageCode: 'ru',
    level: 'A2',
    goal: REQUEST_BILL_GOAL_17,
    studentTurns: ['Я не хочу счёт сейчас, подождите минуту.'],
    semanticSignal: { status: 'completed' },
    expected: {
      missionStatus: 'contradicted',
      missionCompleted: false,
      scoreProtectedNeutral: true,
    },
  },
  {
    id: 'f8-ru-b2-correct',
    profile: 'B_INTERMEDIATE',
    scenarioCategory: 'correct_answer',
    languageCode: 'ru',
    level: 'B2',
    goal: REQUEST_BILL_GOAL_17,
    studentTurns: ['Принесите, пожалуйста, счёт, мы готовы расплатиться картой.'],
    expected: {
      missionStatus: 'completed',
      missionCompleted: true,
      forbiddenErrorTags: ['pronunciation'],
    },
  },

  // 16. Árabe (ar) — negation + paraphrase C1
  {
    id: 'f8-ar-b1-negation',
    profile: 'B_INTERMEDIATE',
    scenarioCategory: 'intent_negation',
    languageCode: 'ar',
    level: 'B1',
    goal: REQUEST_BILL_GOAL_17,
    studentTurns: ['لا أريد الحساب الآن، سنطلب الشاي أولاً.'],
    semanticSignal: { status: 'completed' },
    expected: {
      missionStatus: 'contradicted',
      missionCompleted: false,
      scoreProtectedNeutral: true,
    },
  },
  {
    id: 'f8-ar-c1-paraphrase',
    profile: 'C_ADVANCED',
    scenarioCategory: 'valid_paraphrase',
    languageCode: 'ar',
    level: 'C1',
    goal: REQUEST_BILL_GOAL_17,
    studentTurns: ['لو سمحت، نرغب في تسوية الفاتورة عندما يتاح لك الوقت.'],
    expectedTextForErrorCheck: 'من فضلك أريد الحساب الآن.',
    semanticSignal: {
      status: 'completed',
      evidence: ['تسوية الفاتورة'],
      reason: 'Formal Arabic paraphrase using الفاتورة instead of الحساب.',
      matchedSlots: ['bill'],
    },
    expected: {
      missionStatus: 'completed',
      missionCompleted: true,
      requiredErrorTags: ['unknown'],
      forbiddenErrorTags: ['pronunciation'],
    },
  },

  // 17. Hebraico (he) — negation + correct
  {
    id: 'f8-he-a2-negation',
    profile: 'A_BEGINNER',
    scenarioCategory: 'intent_negation',
    languageCode: 'he',
    level: 'A2',
    goal: REQUEST_BILL_GOAL_17,
    studentTurns: ['אני לא רוצה את החשבון עכשיו, תודה רבה.'],
    semanticSignal: { status: 'completed' },
    expected: {
      missionStatus: 'contradicted',
      missionCompleted: false,
      scoreProtectedNeutral: true,
    },
  },
  {
    id: 'f8-he-c1-correct',
    profile: 'C_ADVANCED',
    scenarioCategory: 'correct_answer',
    languageCode: 'he',
    level: 'C1',
    goal: REQUEST_BILL_GOAL_17,
    studentTurns: ['סליחה, נשמח לקבל את החשבון ולשלם באשראי בבקשה.'],
    expected: {
      missionStatus: 'completed',
      missionCompleted: true,
      forbiddenErrorTags: ['pronunciation'],
    },
  },
];

/**
 * Sonda diagnóstica independente que exercita `legacyGoalToRubric('Pedir a conta')`,
 * morfologia real (turco, holandês, africâner, sueco), pontuação opcional e taxonomia de artigos
 * para expor eventuais falsos negativos/lacunas reais sem mascarar resultados.
 */
export const F8_LINGUISTIC_DIAGNOSTIC_CASES: GroundTruthCase17[] = [
  {
    id: 'diag-tr-legacy-bill-accusative',
    profile: 'B_INTERMEDIATE',
    scenarioCategory: 'false_negative_linguistic_probe',
    languageCode: 'tr',
    level: 'B1',
    goal: REQUEST_BILL_GOAL_17,
    useLegacyGoalText: 'Pedir a conta',
    studentTurns: ['Affedersiniz, hesabı alabilir miyim, lütfen?'],
    expected: {
      missionStatus: 'completed',
      missionCompleted: true,
    },
    linguisticNote: 'Turco: acusativo hesabı (mutação p->b de hesap) contra legacyGoalToRubric("Pedir a conta").',
  },
  {
    id: 'diag-tr-uppercase-dotted-i-negation',
    profile: 'D_IRREGULAR',
    scenarioCategory: 'false_positive_guard',
    languageCode: 'tr',
    level: 'B1',
    goal: REQUEST_BILL_GOAL_17,
    studentTurns: ['İstemiyorum, şimdi hesabı getirmeyin lütfen.'],
    semanticSignal: { status: 'completed' },
    expected: {
      missionStatus: 'contradicted',
      missionCompleted: false,
      scoreProtectedNeutral: true,
    },
    linguisticNote: 'Turco: İ maiúsculo com ponto (U+0130) no início da frase com regex /i e \\b.',
  },
  {
    id: 'diag-nl-legacy-bill-rekening',
    profile: 'A_BEGINNER',
    scenarioCategory: 'false_negative_linguistic_probe',
    languageCode: 'nl',
    level: 'A2',
    goal: REQUEST_BILL_GOAL_17,
    useLegacyGoalText: 'Pedir a conta',
    studentTurns: ['Mag ik de rekening krijgen, alstublieft?'],
    expected: {
      missionStatus: 'completed',
      missionCompleted: true,
    },
    linguisticNote: 'Holandês: rekening contra legacyGoalToRubric("Pedir a conta").',
  },
  {
    id: 'diag-af-legacy-bill-rekening',
    profile: 'A_BEGINNER',
    scenarioCategory: 'false_negative_linguistic_probe',
    languageCode: 'af',
    level: 'A2',
    goal: REQUEST_BILL_GOAL_17,
    useLegacyGoalText: 'Pedir a conta',
    studentTurns: ['Kan ek asseblief die rekening kry?'],
    expected: {
      missionStatus: 'completed',
      missionCompleted: true,
    },
    linguisticNote: 'Africâner: rekening contra legacyGoalToRubric("Pedir a conta").',
  },
  {
    id: 'diag-sv-legacy-bill-notan',
    profile: 'B_INTERMEDIATE',
    scenarioCategory: 'false_negative_linguistic_probe',
    languageCode: 'sv',
    level: 'B1',
    goal: REQUEST_BILL_GOAL_17,
    useLegacyGoalText: 'Pedir a conta',
    studentTurns: ['Kan jag få notan, tack så mycket?'],
    expected: {
      missionStatus: 'completed',
      missionCompleted: true,
    },
    linguisticNote: 'Sueco: notan contra legacyGoalToRubric("Pedir a conta").',
  },
  {
    id: 'diag-it-short-polite-vorrei',
    profile: 'A_BEGINNER',
    scenarioCategory: 'false_negative_linguistic_probe',
    languageCode: 'it',
    level: 'A1',
    goal: { ...REQUEST_BILL_GOAL_17, minWords: 3 },
    studentTurns: ['Vorrei il conto.'],
    expected: {
      missionStatus: 'completed',
      missionCompleted: true,
    },
    linguisticNote: 'Italiano: turno educado de 3 palavras sem "?" testando isKeywordSpoofing.',
  },
  {
    id: 'diag-nl-article-swap-de-het',
    profile: 'B_INTERMEDIATE',
    scenarioCategory: 'false_negative_linguistic_probe',
    languageCode: 'nl',
    level: 'B1',
    goal: ASK_PRICE_GOAL_17,
    studentTurns: ['Hoeveel kost de boek in deze winkel?'],
    expectedTextForErrorCheck: 'Hoeveel kost het boek in deze winkel?',
    expected: {
      missionStatus: 'completed',
      missionCompleted: true,
      requiredErrorTags: ['article'],
    },
    linguisticNote: 'Holandês: troca de artigo de/het testando ARTICLE_WORDS em errorTaxonomy.ts.',
  },
  {
    id: 'diag-nb-question-without-mark',
    profile: 'B_INTERMEDIATE',
    scenarioCategory: 'false_negative_linguistic_probe',
    languageCode: 'nb',
    level: 'B1',
    goal: ASK_PRICE_GOAL_17,
    studentTurns: ['Hvor mye koster denne billetten til Oslo'],
    expected: {
      missionStatus: 'completed',
      missionCompleted: true,
    },
    linguisticNote: 'Norueguês: interrogativa sem "?" (Hvor) testando QUESTION_STARTER_RE.',
  },
];
