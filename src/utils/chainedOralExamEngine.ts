/**
 * @file src/utils/chainedOralExamEngine.ts
 * @description Motor determinístico de exame oral encadeado (Partes 1, 2 e 3) com extração de conceitos-chave, avaliação CEFR e trilha de auditoria SHA-256.
 * @exports ChainedOralTurn, ChainedOralSession, OralProctoringTurnHash, OralCefrRubric, OralProctoringAuditTrail, createChainedOralSession, extractKeyConcepts, generateNextOralTurn, evaluateChainedOralSession, buildOralProctoringAudit
 */
import type { CEFRLevel, LanguageCode } from '../types/learning';

export interface ChainedOralTurn {
  part: 1 | 2 | 3;
  examinerPrompt: string;
  studentResponse?: string;
  detectedKeywords?: string[];
}

export interface ChainedOralSession {
  id: string;
  languageCode: LanguageCode;
  targetLevel: CEFRLevel;
  turns: ChainedOralTurn[];
  completed: boolean;
  finalScore?: number;
  cefrEstimate?: CEFRLevel;
  feedbackPt?: string;
}

const STOPWORDS = new Set([
  'the', 'and', 'for', 'that', 'with', 'this', 'from', 'have', 'was', 'are', 'were', 'been',
  'but', 'not', 'you', 'your', 'they', 'their', 'about', 'would', 'could', 'there', 'which',
  'when', 'what', 'where', 'will', 'just', 'like', 'very', 'really', 'also', 'some', 'more',
  'usually', 'always', 'never', 'often', 'sometimes', 'every', 'today', 'yesterday', 'tomorrow',
  'actually', 'basically', 'maybe', 'probably', 'things', 'something', 'anything',
  'que', 'para', 'com', 'uma', 'uns', 'umas', 'por', 'mais', 'como', 'mas', 'não', 'nao',
  'isso', 'isto', 'aqui', 'muito', 'muita', 'sobre', 'entre', 'depois', 'antes', 'porque',
  'los', 'las', 'una', 'unos', 'con', 'por', 'para', 'pero', 'como', 'muy', 'todo', 'esta',
  'les', 'des', 'une', 'avec', 'pour', 'dans', 'mais', 'plus', 'très', 'tres', 'tout', 'cette',
  'der', 'die', 'das', 'und', 'mit', 'für', 'fur', 'ein', 'eine', 'nicht', 'auch', 'sehr',
  'gli', 'con', 'per', 'una', 'sono', 'molto', 'anche', 'questo', 'questa', 'come',
  'что', 'как', 'это', 'для', 'или', 'если', 'меня', 'очень', 'всегда', 'когда',
  'これ', 'それ', 'ため', 'とても', 'いつも', 'そして', 'しかし', 'から', 'まで',
  '这个', '那个', '因为', '所以', '但是', '非常', '经常', '如果', '我们', '他们',
  'هذا', 'هذه', 'التي', 'الذي', 'على', 'إلى', 'جداً', 'دائماً', 'ولكن', 'لأن',
  'het', 'een', 'van', 'voor', 'met', 'maar', 'ook', 'zeer', 'altijd', 'omdat',
  'die', 'van', 'vir', 'met', 'maar', 'baie', 'altyd', 'omdat', 'hierdie', 'daardie',
  'och', 'att', 'det', 'som', 'för', 'med', 'men', 'mycket', 'alltid', 'eftersom',
  'bir', 'için', 'ama', 'çok', 'gibi', 'ile', 'daha', 'her', 'zaman', 'çünkü',
  'שלי', 'אתה', 'הוא', 'היא', 'שלנו', 'מאוד', 'תמיד', 'אבל', 'בגלל', 'כאשר',
  'det', 'som', 'for', 'med', 'men', 'veldig', 'alltid', 'fordi', 'denne', 'også',
  'det', 'som', 'for', 'med', 'men', 'meget', 'altid', 'fordi', 'denne', 'også',
]);

const PART1_PROMPTS: Partial<Record<LanguageCode, string>> = {
  en: 'Let us start Part 1. Tell me about your daily routine or a hobby you enjoy in your free time.',
  es: 'Empecemos la Parte 1. Háblame de tu rutina diaria o de un pasatiempo que disfrutes en tu tiempo libre.',
  fr: 'Commençons la Partie 1. Parlez-moi de votre routine quotidienne ou d’un loisir que vous aimez.',
  de: 'Beginnen wir mit Teil 1. Erzählen Sie mir von Ihrem Alltag oder einem Hobby in Ihrer Freizeit.',
  it: 'Iniziamo la Parte 1. Parlami della tua routine quotidiana o di un hobby che ti piace.',
  pt: 'Vamos começar a Parte 1. Conte-me sobre a sua rotina diária ou um hobby que você gosta de fazer.',
  ru: 'Начнём первую часть. Расскажите о вашем обычном дне или о хобби, которым вы увлекаетесь в свободное время.',
  ja: 'パート1を始めましょう。普段の生活習慣や、自由な時間に楽しんでいる趣味について教えてください。',
  zh: '我们开始第一部分吧。请谈谈你的日常生活，或者你在空闲时间喜欢的一项爱好。',
  ar: 'لنبدأ الجزء الأول. حدّثني عن روتينك اليومي أو عن هواية تستمتع بها في وقت فراغك.',
  nl: 'Laten we beginnen met deel 1. Vertel eens over je dagelijkse routine of een hobby die je graag doet in je vrije tijd.',
  af: 'Kom ons begin met Deel 1. Vertel my van jou daaglikse roetine of ’n stokperdjie wat jy in jou vrye tyd geniet.',
  sv: 'Låt oss börja del 1. Berätta om din dagliga rutin eller en hobby du tycker om på fritiden.',
  tr: '1. Bölüme başlayalım. Bana günlük rutininden veya boş zamanlarında keyif aldığın bir hobiden bahseder misin?',
  he: 'בוא נתחיל בחלק 1. ספר לי על השגרה היומית שלך או על תחביב שאתה נהנה ממנו בזמנך הפנוי.',
  nb: 'La oss starte del 1. Fortell meg om din daglige rutine eller en hobby du liker å drive med på fritiden.',
  da: 'Lad os starte del 1. Fortæl mig om din daglige rutine eller en hobby, du holder af i din fritid.',
};

function buildPart2Prompt(languageCode: LanguageCode, keyword: string): string {
  const templates: Partial<Record<LanguageCode, string>> = {
    en: `Interesting! You mentioned "${keyword}". Can you describe a memorable experience related to ${keyword} and explain why it mattered to you?`,
    es: `¡Qué interesante! Mencionaste "${keyword}". ¿Puedes describir una experiencia memorable relacionada con ${keyword} y explicar por qué fue importante?`,
    fr: `Très intéressant ! Vous avez mentionné « ${keyword} ». Pouvez-vous décrire une expérience marquante liée à ${keyword} ?`,
    de: `Interessant! Sie haben „${keyword}“ erwähnt. Können Sie ein besonderes Erlebnis im Zusammenhang mit ${keyword} beschreiben?`,
    it: `Interessante! Hai menzionato "${keyword}". Puoi descrivere un’esperienza memorabile legata a ${keyword}?`,
    pt: `Interessante! Você mencionou "${keyword}". Pode descrever uma experiência marcante ligada a ${keyword} e explicar por que foi importante?`,
    ru: `Интересно! Вы упомянули «${keyword}». Можете ли вы описать запоминающийся случай, связанный с ${keyword}, и объяснить, почему это было важно?`,
    ja: `興味深いですね！「${keyword}」について触れられました。${keyword}に関連する印象的な経験と、それがなぜ大切だったのかを教えてください。`,
    zh: `很有意思！你提到了“${keyword}”。你能描述一次与${keyword}相关的难忘经历，并说明它为什么对你很重要吗？`,
    ar: `مثير للاهتمام! لقد ذكرت "${keyword}". هل يمكنك وصف تجربة لا تُنسى مرتبطة بـ ${keyword} وتوضيح سبب أهميتها بالنسبة لك؟`,
    nl: `Interessant! Je noemde "${keyword}". Kun je een bijzondere ervaring met betrekking tot ${keyword} beschrijven en uitleggen waarom die belangrijk voor je was?`,
    af: `Interessant! Jy het "${keyword}" genoem. Kan jy ’n onvergeetlike ervaring wat met ${keyword} verband hou beskryf en verduidelik hoekom dit vir jou belangrik was?`,
    sv: `Intressant! Du nämnde "${keyword}". Kan du beskriva en minnesvärd upplevelse kopplad till ${keyword} och förklara varför den betydde mycket för dig?`,
    tr: `İlginç! "${keyword}" konusundan bahsettin. ${keyword} ile ilgili unutulmaz bir deneyimini anlatıp senin için neden önemli olduğunu açıklar mısın?`,
    he: `מעניין! הזכרת את "${keyword}". האם תוכל לתאר חוויה בלתי נשכחת הקשורה ל-${keyword} ולהסביר מדוע היא הייתה חשובה לך?`,
    nb: `Interessant! Du nevnte «${keyword}». Kan du beskrive en minneverdig opplevelse knyttet til ${keyword} og forklare hvorfor den betydde noe for deg?`,
    da: `Interessant! Du nævnte "${keyword}". Kan du beskrive en mindeværdig oplevelse i forbindelse med ${keyword} og forklare, hvorfor den betød noget for dig?`,
  };
  return (
    templates[languageCode] ??
    `(${languageCode.toUpperCase()}) Part 2 — Follow-up on "${keyword}": please describe a specific situation or experience involving ${keyword}.`
  );
}

function buildPart3Prompt(languageCode: LanguageCode, keyword: string): string {
  const templates: Partial<Record<LanguageCode, string>> = {
    en: `Moving to Part 3: thinking more broadly about "${keyword}", how do you think ${keyword} impacts society or people’s future choices?`,
    es: `Pasemos a la Parte 3: pensando de forma más amplia sobre "${keyword}", ¿cómo crees que ${keyword} influye en la sociedad actual?`,
    fr: `Passons à la Partie 3 : d’un point de vue plus général sur « ${keyword} », quel impact ${keyword} a-t-il sur la société ?`,
    de: `Kommen wir zu Teil 3: Wenn man allgemeiner über „${keyword}“ nachdenkt, welchen Einfluss hat ${keyword} auf unsere Gesellschaft?`,
    it: `Passiamo alla Parte 3: riflettendo in modo più ampio su "${keyword}", quale impatto ha ${keyword} sulla società di oggi?`,
    pt: `Passando para a Parte 3: pensando de forma mais ampla sobre "${keyword}", qual impacto ${keyword} tem na sociedade e no futuro das pessoas?`,
    ru: `Переходим к третьей части: если посмотреть шире на «${keyword}», как, по вашему мнению, ${keyword} влияет на современное общество и выбор людей в будущем?`,
    ja: `パート3に進みましょう。「${keyword}」についてより広い視点から考えると、${keyword}は現代社会や人々の将来の選択にどのような影響を与えていると思いますか？`,
    zh: `我们进入第三部分：从更宏观的角度来看“${keyword}”，你认为${keyword}对当今社会或人们未来的选择有什么影响？`,
    ar: `لننتقل إلى الجزء الثالث: بالتفكير بشكل أوسع في "${keyword}"، كيف ترى تأثير ${keyword} على المجتمع أو على اختيارات الناس المستقبلية؟`,
    nl: `Door naar deel 3: als we breder kijken naar "${keyword}", welke invloed heeft ${keyword} volgens jou op de samenleving en toekomstige keuzes?`,
    af: `Ons beweeg aan na Deel 3: as ons breër oor "${keyword}" dink, hoe dink jy beïnvloed ${keyword} die samelewing of mense se toekomstige keuses?`,
    sv: `Vi går vidare till del 3: om vi ser mer övergripande på "${keyword}", hur tror du att ${keyword} påverkar samhället och människors framtida val?`,
    tr: `3. Bölüme geçelim: "${keyword}" hakkında daha geniş bir perspektiften düşündüğünde, sence ${keyword} toplumu veya insanların gelecekteki tercihlerini nasıl etkiliyor?`,
    he: `נעבור לחלק 3: כשחושבים בצורה רחבה יותר על "${keyword}", כיצד לדעתך ${keyword} משפיע על החברה או על הבחירות העתידיות של אנשים?`,
    nb: `Videre til del 3: hvis vi tenker bredere om «${keyword}», hvordan tror du ${keyword} påvirker samfunnet eller folks fremtidige valg?`,
    da: `Lad os gå videre til del 3: hvis vi tænker bredere over "${keyword}", hvordan tror du så, at ${keyword} påvirker samfundet eller folks fremtidige valg?`,
  };
  return (
    templates[languageCode] ??
    `(${languageCode.toUpperCase()}) Part 3 — Deeper discussion on "${keyword}": what are the long-term benefits or challenges of ${keyword}?`
  );
}

export function extractKeyConcepts(text: string): string[] {
  const cleaned = text
    .replace(/[.,!?;:"'()[\]{}«»„“”]/g, ' ')
    .trim();
  if (!cleaned) return [];

  const tokens = cleaned.split(/\s+/).filter(Boolean);
  const concepts: string[] = [];
  const seen = new Set<string>();

  for (const raw of tokens) {
    const lower = raw.toLowerCase();
    const isCjk = /[\u3040-\u30ff\u4e00-\u9fff]/.test(raw);
    if (!isCjk && raw.length < 4) continue;
    if (STOPWORDS.has(lower)) continue;
    if (seen.has(lower)) continue;
    seen.add(lower);
    concepts.push(raw);
    if (concepts.length >= 8) break;
  }

  return concepts;
}

export function createChainedOralSession(
  languageCode: LanguageCode,
  targetLevel: CEFRLevel
): ChainedOralSession {
  const firstPrompt =
    PART1_PROMPTS[languageCode] ??
    `(${languageCode.toUpperCase()} - ${targetLevel}) Part 1: Please introduce yourself and talk about your daily routine or favorite activity.`;

  return {
    id: `oral-${languageCode}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    languageCode,
    targetLevel,
    turns: [
      {
        part: 1,
        examinerPrompt: firstPrompt,
      },
    ],
    completed: false,
  };
}

export function evaluateChainedOralSession(session: ChainedOralSession): {
  score: number;
  cefrEstimate: CEFRLevel;
  feedbackPt: string;
  strengthsPt: string[];
  improvementsPt: string[];
} {
  const answeredTurns = session.turns.filter(
    (t) => (t.studentResponse ?? '').trim().length > 0
  );
  const allResponses = answeredTurns.map((t) => t.studentResponse ?? '').join(' ');
  const totalWords = allResponses.trim() ? allResponses.trim().split(/\s+/).length : 0;

  const uniqueKeywords = new Set<string>();
  for (const t of answeredTurns) {
    for (const kw of t.detectedKeywords ?? extractKeyConcepts(t.studentResponse ?? '')) {
      uniqueKeywords.add(kw.toLowerCase());
    }
  }

  const completionScore = Math.min(30, answeredTurns.length * 10);
  const fluencyScore = Math.min(40, Math.round((totalWords / 60) * 40));
  const lexicalScore = Math.min(30, uniqueKeywords.size * 3);
  const score = Math.max(0, Math.min(100, completionScore + fluencyScore + lexicalScore));

  let cefrEstimate: CEFRLevel = 'A1';
  if (score >= 85) cefrEstimate = 'C1';
  else if (score >= 70) cefrEstimate = 'B2';
  else if (score >= 52) cefrEstimate = 'B1';
  else if (score >= 35) cefrEstimate = 'A2';

  const strengthsPt: string[] = [];
  const improvementsPt: string[] = [];

  if (answeredTurns.length >= 3) {
    strengthsPt.push('Completou todas as 3 etapas do exame oral encadeado.');
  } else {
    improvementsPt.push('Conclua as 3 partes do exame para uma avaliação completa.');
  }

  if (totalWords >= 45) {
    strengthsPt.push('Boa extensão e desenvolvimento das respostas ao longo dos turnos.');
  } else {
    improvementsPt.push('Desenvolva respostas mais longas com exemplos e justificativas.');
  }

  if (uniqueKeywords.size >= 6) {
    strengthsPt.push('Bom repertório lexical com conceitos variados.');
  } else {
    improvementsPt.push('Amplie o vocabulário específico ao responder às perguntas de acompanhamento.');
  }

  const feedbackPt = `Desempenho estimado no nível ${cefrEstimate} (${score}/100) com ${answeredTurns.length} turno(s) respondido(s) e ${uniqueKeywords.size} conceito(s)-chave identificado(s).`;

  return {
    score,
    cefrEstimate,
    feedbackPt,
    strengthsPt,
    improvementsPt,
  };
}

export function generateNextOralTurn(
  session: ChainedOralSession,
  studentAnswer: string
): ChainedOralSession {
  if (session.completed || session.turns.length === 0) {
    return session;
  }

  const keywords = extractKeyConcepts(studentAnswer);
  const updatedTurns = session.turns.map((turn, idx) =>
    idx === session.turns.length - 1
      ? {
          ...turn,
          studentResponse: studentAnswer,
          detectedKeywords: keywords,
        }
      : turn
  );

  const lastPart = updatedTurns[updatedTurns.length - 1].part;
  const anchorKeyword = keywords[0] ?? 'your experience';

  if (lastPart === 1) {
    return {
      ...session,
      turns: [
        ...updatedTurns,
        {
          part: 2,
          examinerPrompt: buildPart2Prompt(session.languageCode, anchorKeyword),
        },
      ],
    };
  }

  if (lastPart === 2) {
    return {
      ...session,
      turns: [
        ...updatedTurns,
        {
          part: 3,
          examinerPrompt: buildPart3Prompt(session.languageCode, anchorKeyword),
        },
      ],
    };
  }

  const completedSession: ChainedOralSession = {
    ...session,
    turns: updatedTurns,
    completed: true,
  };
  const evaluation = evaluateChainedOralSession(completedSession);

  return {
    ...completedSession,
    finalScore: evaluation.score,
    cefrEstimate: evaluation.cefrEstimate,
    feedbackPt: evaluation.feedbackPt,
  };
}

export interface OralProctoringTurnHash {
  part: 1 | 2 | 3;
  sha256: string;
  wordCount: number;
}

export interface OralCefrRubric {
  fluency: number;
  lexicalResource: number;
  grammar: number;
  pronunciation: number;
  estimatedCefr: CEFRLevel;
}

export interface OralProctoringAuditTrail {
  languageCode: LanguageCode;
  micVerified: boolean;
  verifiedAt: string;
  turnHashes: OralProctoringTurnHash[];
  rubric: OralCefrRubric;
  auditFingerprint: string;
}

const SHA256_K = [
  0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
  0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
  0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
  0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
  0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
  0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
  0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
  0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2,
];

function rotr(value: number, bits: number): number {
  return (value >>> bits) | (value << (32 - bits));
}

function sha256Hex(input: string): string {
  const bytes = new TextEncoder().encode(input);
  const bitLen = bytes.length * 8;
  const paddedLen = Math.ceil((bytes.length + 9) / 64) * 64;
  const padded = new Uint8Array(paddedLen);
  padded.set(bytes);
  padded[bytes.length] = 0x80;

  const view = new DataView(padded.buffer);
  view.setUint32(paddedLen - 8, Math.floor(bitLen / 0x100000000), false);
  view.setUint32(paddedLen - 4, bitLen >>> 0, false);

  const h = [
    0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a,
    0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19,
  ];
  const w = new Uint32Array(64);

  for (let offset = 0; offset < paddedLen; offset += 64) {
    for (let i = 0; i < 16; i++) {
      w[i] = view.getUint32(offset + i * 4, false);
    }
    for (let i = 16; i < 64; i++) {
      const s0 = rotr(w[i - 15], 7) ^ rotr(w[i - 15], 18) ^ (w[i - 15] >>> 3);
      const s1 = rotr(w[i - 2], 17) ^ rotr(w[i - 2], 19) ^ (w[i - 2] >>> 10);
      w[i] = (w[i - 16] + s0 + w[i - 7] + s1) >>> 0;
    }

    let [a, b, c, d, e, f, g, hh] = h;
    for (let i = 0; i < 64; i++) {
      const S1 = rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25);
      const ch = (e & f) ^ (~e & g);
      const temp1 = (hh + S1 + ch + SHA256_K[i] + w[i]) >>> 0;
      const S0 = rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22);
      const maj = (a & b) ^ (a & c) ^ (b & c);
      const temp2 = (S0 + maj) >>> 0;

      hh = g;
      g = f;
      f = e;
      e = (d + temp1) >>> 0;
      d = c;
      c = b;
      b = a;
      a = (temp1 + temp2) >>> 0;
    }

    h[0] = (h[0] + a) >>> 0;
    h[1] = (h[1] + b) >>> 0;
    h[2] = (h[2] + c) >>> 0;
    h[3] = (h[3] + d) >>> 0;
    h[4] = (h[4] + e) >>> 0;
    h[5] = (h[5] + f) >>> 0;
    h[6] = (h[6] + g) >>> 0;
    h[7] = (h[7] + hh) >>> 0;
  }

  return h.map((v) => v.toString(16).padStart(8, '0')).join('');
}

export function buildOralProctoringAudit(
  turns: ChainedOralTurn[],
  micVerified: boolean,
  languageCode: LanguageCode,
): OralProctoringAuditTrail {
  const turnHashes: OralProctoringTurnHash[] = turns.map((turn) => {
    const response = (turn.studentResponse ?? '').trim();
    const wordCount = response ? response.split(/\s+/).length : 0;
    return {
      part: turn.part,
      sha256: sha256Hex(`${languageCode}|${turn.part}|${turn.examinerPrompt}|${response}`),
      wordCount,
    };
  });

  const answered = turns.filter((t) => (t.studentResponse ?? '').trim().length > 0);
  const totalWords = turnHashes.reduce((acc, t) => acc + t.wordCount, 0);
  const uniqueKeywords = new Set<string>();
  for (const t of answered) {
    for (const kw of t.detectedKeywords ?? extractKeyConcepts(t.studentResponse ?? '')) {
      uniqueKeywords.add(kw.toLowerCase());
    }
  }

  const fluency = Math.min(100, Math.max(20, Math.round((totalWords / Math.max(1, answered.length * 20)) * 85)));
  const lexicalResource = Math.min(100, Math.max(20, 35 + uniqueKeywords.size * 8));
  const sentencePunct = answered.filter((t) => /[.!?。！？]/.test(t.studentResponse ?? '')).length;
  const grammar = Math.min(100, Math.max(25, 45 + answered.length * 12 + sentencePunct * 6));
  // AUD-P2-07: evita depender apenas de palavras separadas por espaço (suporta CJK e riqueza lexical)
  const isCjkLang = languageCode === 'ja' || languageCode === 'zh';
  const unitRichness = isCjkLang
    ? answered.reduce((acc, t) => acc + (t.studentResponse ?? '').replace(/\s+/g, '').length, 0) / 2
    : uniqueKeywords.size * 4 + answered.length * 5;
  const pronunciation = micVerified
    ? Math.min(100, Math.max(60, Math.round(70 + Math.min(30, unitRichness * 0.8))))
    : Math.min(100, Math.max(40, Math.round(52 + Math.min(28, unitRichness * 0.6))));

  const avg = Math.round((fluency + lexicalResource + grammar + pronunciation) / 4);
  let estimatedCefr: CEFRLevel = 'A1';
  if (avg >= 85) estimatedCefr = 'C1';
  else if (avg >= 70) estimatedCefr = 'B2';
  else if (avg >= 52) estimatedCefr = 'B1';
  else if (avg >= 35) estimatedCefr = 'A2';

  const rubric: OralCefrRubric = {
    fluency,
    lexicalResource,
    grammar,
    pronunciation,
    estimatedCefr,
  };

  const auditFingerprint = sha256Hex(
    `${languageCode}|${micVerified ? 'MIC_VERIFIED' : 'TEXT_MODE'}|${turnHashes.map((t) => t.sha256).join(':')}|${estimatedCefr}|${avg}`,
  );

  return {
    languageCode,
    micVerified,
    verifiedAt: new Date().toISOString(),
    turnHashes,
    rubric,
    auditFingerprint,
  };
}
