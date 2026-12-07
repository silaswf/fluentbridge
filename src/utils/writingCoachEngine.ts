/**
 * @file src/utils/writingCoachEngine.ts
 * @description Coach de escrita com IA (/api/gemini-tutor, timeout 15s) e fallback heurístico determinístico mapeado para escalas oficiais (IELTS, CELPIP, TOEFL, DELE/DELF/CELPE-Bras).
 * @exports WritingCoachResult, evaluateExamWritingWithCoach
 */
import {
  CLOUD_GEMINI_PROXY_TOKEN,
  DEFAULT_BACKEND_API_URL,
} from '../config/appConfig';
import type { LanguageCode } from '../types/learning';
import { getSupabaseAccessToken } from './supabaseAuth';

export interface WritingCoachResult {
  officialScaleLabel: string;
  estimatedScoreLabel: string;
  overallFeedbackPt: string;
  strengthsPt: string;
  grammarNotes: Array<{ issue: string; suggestion: string }>;
  c1RewriteExample: string;
  usedAi: boolean;
}

export interface EvaluateExamWritingParams {
  languageCode: LanguageCode;
  examTitle: string;
  formatLabel: string;
  promptText: string;
  studentText: string;
  geminiApiKey?: string;
}

type ScaleKind = 'ielts' | 'celpip' | 'toefl' | 'celpe' | 'cefr';

const AI_TIMEOUT_MS = 15_000;

const CONNECTOR_REGEX =
  /(?:\b(however|therefore|moreover|furthermore|although|despite|nevertheless|consequently|additionally|whereas|in addition|on the other hand|sin embargo|además|aunque|por lo tanto|no obstante|cependant|néanmoins|toutefois|par conséquent|de plus|contudo|entretanto|portanto|além disso|embora|tuttavia|inoltre|allerdings|jedoch|deshalb|echter|bovendien|daarom|desondanks|hoewel|egter|verder|daarom|nogtans|alhoewel|emellertid|dessutom|därför|trots att|även om|ancak|ayrıca|buna karşın|bu nedenle|her ne kadar|imidlertid|dessuten|derfor|selv om|likevel|imidlertid|desuden|derfor|selvom|alligevel)\b|однако|поэтому|кроме того|тем не менее|несмотря на|следовательно|более того|хотя|しかし|したがって|さらに|一方で|しかしながら|けれども|そのため|なぜなら|然而|因此|此外|尽管|不过|另一方面|不仅如此|因为|ومع ذلك|بالإضافة إلى ذلك|على الرغم من|لذلك|علاوة على ذلك|بينما|אולם|למרות זאת|בנוסף לכך|לפיכך|עם זאת|למרות ש)/gi;

const INFORMAL_REGEX =
  /\b(gonna|wanna|gotta|kinda|sorta|stuff|things|a lot of|very good|very bad|nice|ok|okay|tipo|né|paia|legal)\b/gi;

function resolveScaleKind(
  examTitle: string,
  formatLabel: string,
  languageCode: LanguageCode,
): { kind: ScaleKind; officialScaleLabel: string } {
  const combined = `${examTitle} ${formatLabel}`.toLowerCase();
  if (combined.includes('ielts')) {
    return { kind: 'ielts', officialScaleLabel: 'Band 0–9' };
  }
  if (combined.includes('celpip')) {
    return { kind: 'celpip', officialScaleLabel: 'Level 1–12' };
  }
  if (combined.includes('toefl')) {
    return { kind: 'toefl', officialScaleLabel: '0–30' };
  }
  if (combined.includes('celpe') || languageCode === 'pt') {
    return { kind: 'celpe', officialScaleLabel: 'A1–C2 / 0–5' };
  }
  return { kind: 'cefr', officialScaleLabel: 'A1–C2' };
}

function formatEstimatedScore(kind: ScaleKind, ratio: number): string {
  const clamped = Math.max(0, Math.min(1, ratio));
  if (kind === 'ielts') {
    const rawBand = 3.0 + clamped * 5.5;
    const halfBand = Math.round(rawBand * 2) / 2;
    return `Band ${halfBand.toFixed(1)}`;
  }
  if (kind === 'celpip') {
    const level = Math.max(1, Math.min(12, Math.round(3 + clamped * 8.5)));
    return `Level ${level}`;
  }
  if (kind === 'toefl') {
    const pts = Math.max(0, Math.min(30, Math.round(8 + clamped * 21)));
    return `${pts}/30`;
  }
  if (kind === 'celpe') {
    const score = Number((1.0 + clamped * 3.8).toFixed(1));
    const cefr =
      score >= 4.2 ? 'C1' : score >= 3.4 ? 'B2' : score >= 2.5 ? 'B1' : 'A2';
    return `${score.toFixed(1)}/5 (${cefr})`;
  }
  if (clamped >= 0.82) return 'C1 (Avançado)';
  if (clamped >= 0.65) return 'B2 (Intermediário Superior)';
  if (clamped >= 0.45) return 'B1 (Intermediário)';
  if (clamped >= 0.25) return 'A2 (Básico)';
  return 'A1 (Iniciante)';
}

function buildC1Rewrite(
  languageCode: LanguageCode,
  studentText: string,
  promptText: string,
): string {
  const snippet = studentText.trim().split(/[.!?]+/)[0]?.trim() ?? '';
  const topicHint = promptText.trim().slice(0, 80);

  switch (languageCode) {
    case 'es':
      return `En primer lugar, cabe señalar que la cuestión planteada (${topicHint}) exige un análisis matizado. Aunque existen posturas divergentes, la evidencia sugiere que implementar medidas estructuradas genera beneficios sostenibles a largo plazo.`;
    case 'fr':
      return `Tout d'abord, il convient de souligner que la problématique abordée nécessite une réflexion approfondie. Bien que certains défis subsistent, une approche structurée permettrait d'optimiser durablement les résultats.`;
    case 'pt':
      return `Em primeiro lugar, convém destacar que a temática proposta demanda uma análise criteriosa. Embora existam desafios operacionais, a adoção de estratégias consistentes tende a gerar impactos positivos duradouros.`;
    case 'de':
      return `Zunächst ist hervorzuheben, dass die vorliegende Fragestellung eine differenzierte Betrachtung erfordert. Obwohl gewisse Herausforderungen bestehen, führt ein strukturierter Ansatz nachhaltig zu besseren Ergebnissen.`;
    case 'it':
      return `In primo luogo, occorre sottolineare che la questione sollevata richiede un'analisi approfondita. Sebbene permangano alcune criticità, l'adozione di strategie mirate consente di ottenere risultati duraturi.`;
    case 'ru':
      return `Прежде всего следует отметить, что рассматриваемый вопрос требует всестороннего и взвешенного анализа. Несмотря на существующие трудности, последовательная реализация продуманных мер позволяет достичь устойчивых долгосрочных результатов.`;
    case 'ja':
      return `まず注目すべき点として、提起された課題には多角的な視点からの丁寧な分析が不可欠である。一定の制約は存在するものの、体系的な取り組みを継続することで、持続的かつ確かな成果が期待できる。`;
    case 'zh':
      return `首先应当指出，这一议题需要从多维度进行审慎而深入的剖析。尽管在实施过程中仍面临诸多挑战，但采取结构化且循序渐进的策略，往往能够带来持久而显著的成效。`;
    case 'ar':
      return `في المقام الأول، تجدر الإشارة إلى أن القضية المطروحة تتطلب تحليلاً متوازناً ومعمقاً. وعلى الرغم من التحديات القائمة، فإن اعتماد منهجية منظمة يسهم في تحقيق نتائج مستدامة وملموسة على المدى الطويل.`;
    case 'nl':
      return `Allereerst dient te worden opgemerkt dat het aangesneden vraagstuk een genuanceerde benadering vereist. Hoewel er onmiskenbare knelpunten bestaan, leidt een doordachte en gestructureerde aanpak op termijn tot duurzame resultaten.`;
    case 'af':
      return `Eerstens moet beklemtoon word dat die betrokke kwessie ’n deeglike en gebalanseerde ontleding verg. Alhoewel daar steeds praktiese uitdagings bestaan, lewer ’n doelgerigte en goed gestruktureerde benadering volhoubare langtermynvoordele op.`;
    case 'sv':
      return `Inledningsvis bör det framhållas att den aktuella frågeställningen kräver en nyanserad analys. Även om vissa utmaningar kvarstår, bidrar ett systematiskt och långsiktigt arbetssätt till hållbara resultat.`;
    case 'tr':
      return `Öncelikle, ele alınan konunun çok boyutlu ve dengeli bir değerlendirme gerektirdiğini vurgulamak gerekir. Mevcut kısıtlamalara rağmen, planlı ve tutarlı adımlar atılması uzun vadede kalıcı kazanımlar sağlar.`;
    case 'he':
      return `ראשית, ראוי להדגיש כי הסוגיה הנדונה מחייבת בחינה מעמיקה ומאוזנת. אף על פי שקיימים אתגרים מסוימים, יישום של אסטרטגיה סדורה ועקבית מוביל לתוצאות בנות-קיימא בטווח הארוך.`;
    case 'nb':
      return `Innledningsvis bør det understrekes at den aktuelle problemstillingen krever en grundig og nyansert vurdering. Selv om enkelte utfordringer vedvarer, vil en målrettet og strukturert tilnærming gi varige og målbare resultater.`;
    case 'da':
      return `Indledningsvist bør det fremhæves, at den rejste problemstilling kræver en nuanceret og grundig analyse. Selvom visse udfordringer fortsat gør sig gældende, skaber en velstruktureret indsats holdbare resultater på lang sigt.`;
    default:
      return snippet.length > 15
        ? `Furthermore, when addressing this issue, it is essential to adopt a balanced perspective. While initial constraints may arise, implementing a coherent strategy ultimately fosters sustainable and measurable outcomes.`
        : `To begin with, addressing this topic effectively requires weighing both immediate priorities and long-term implications. Consequently, a well-structured approach yields substantially stronger results.`;
  }
}

function buildHeuristicCoachResult(
  params: EvaluateExamWritingParams,
): WritingCoachResult {
  const { languageCode, examTitle, formatLabel, promptText, studentText } = params;
  const scale = resolveScaleKind(examTitle, formatLabel, languageCode);
  const clean = studentText.trim();

  if (!clean) {
    return {
      officialScaleLabel: scale.officialScaleLabel,
      estimatedScoreLabel:
        scale.kind === 'ielts'
          ? 'Band 0.0'
          : scale.kind === 'toefl'
            ? '0/30'
            : scale.kind === 'celpip'
              ? 'Level 1'
              : 'A1 (Sem envio)',
      overallFeedbackPt:
        'Nenhum texto foi enviado para correção. Escreva sua resposta seguindo o enunciado para receber nota estimada e sugestões C1.',
      strengthsPt:
        'Pronto para iniciar: organize suas ideias em introdução, desenvolvimento e conclusão.',
      grammarNotes: [
        {
          issue: 'Texto vazio',
          suggestion:
            'Produza ao menos 2 parágrafos com conectivos de transição para avaliação completa.',
        },
      ],
      c1RewriteExample: buildC1Rewrite(languageCode, clean, promptText),
      usedAi: false,
    };
  }

  const words = clean.split(/\s+/).filter(Boolean);
  const wordCount = words.length;
  const paragraphs = clean
    .split(/\n+/)
    .map((p) => p.trim())
    .filter((p) => p.length > 0).length;
  const sentences = clean
    .split(/[.!?؟。]+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 2);

  const connectors = clean.match(CONNECTOR_REGEX) ?? [];
  const informalMatches = clean.match(INFORMAL_REGEX) ?? [];
  const uniqueTokens = new Set(
    words.map((w) => w.toLowerCase().replace(/[^\p{L}]/gu, '')).filter(Boolean),
  );
  const lexicalDiversity = wordCount > 0 ? uniqueTokens.size / wordCount : 0;

  // Pontuação composta (0..1)
  const lengthScore = Math.min(1, wordCount / 140);
  const paragraphScore = paragraphs >= 3 ? 1 : paragraphs === 2 ? 0.72 : 0.4;
  const connectorScore = Math.min(1, connectors.length / 3);
  const lexicalScore = Math.min(1, lexicalDiversity / 0.62);
  const registerPenalty = Math.min(0.15, informalMatches.length * 0.04);

  const qualityRatio = Math.max(
    0.1,
    Math.min(
      0.98,
      lengthScore * 0.34 +
        paragraphScore * 0.22 +
        connectorScore * 0.22 +
        lexicalScore * 0.22 -
        registerPenalty,
    ),
  );

  const grammarNotes: Array<{ issue: string; suggestion: string }> = [];

  if (wordCount < 60) {
    grammarNotes.push({
      issue: `Extensão reduzida (${wordCount} palavras).`,
      suggestion:
        'Desenvolva argumentos com exemplos concretos até atingir pelo menos 120–150 palavras.',
    });
  }
  if (paragraphs < 2) {
    grammarNotes.push({
      issue: 'Texto concentrado em bloco único sem divisão de parágrafos.',
      suggestion:
        'Separe introdução, argumentos principais e conclusão em parágrafos distintos.',
    });
  }
  if (connectors.length === 0) {
    grammarNotes.push({
      issue: 'Ausência de conectivos argumentativos (however, therefore, moreover).',
      suggestion:
        'Insira marcadores de contraste, causa e adição para elevar a nota de Coesão.',
    });
  }
  if (informalMatches.length > 0) {
    grammarNotes.push({
      issue: `Uso de registro informal (${informalMatches.slice(0, 3).join(', ')}).`,
      suggestion:
        'Substitua expressões coloquiais por equivalentes formais/acadêmicos adequados ao exame.',
    });
  }
  if (lexicalDiversity < 0.48 && wordCount >= 20) {
    grammarNotes.push({
      issue: 'Repetição frequente do mesmo vocabulário.',
      suggestion:
        'Varie sinônimos e evite repetir o mesmo verbo ou substantivo em frases consecutivas.',
    });
  }
  if (!/^[A-ZÁÉÍÓÚÀÂÊÔÃÕÜÑÇ]/.test(clean) || !/[.!?]$/.test(clean)) {
    grammarNotes.push({
      issue: 'Pontuação inicial ou final inconsistente.',
      suggestion:
        'Inicie períodos com letra maiúscula e finalize todas as orações com pontuação clara.',
    });
  }
  if (grammarNotes.length === 0) {
    grammarNotes.push({
      issue: 'Estrutura sólida; foco em precisão idiomática C1.',
      suggestion:
        'Explore colocações avançadas e orações subordinadas concessivas (Although / Despite) para alcançar a faixa máxima.',
    });
  }

  const strengthsList: string[] = [];
  if (wordCount >= 90) strengthsList.push('bom desenvolvimento de extensão');
  if (paragraphs >= 2) strengthsList.push('organização clara em parágrafos');
  if (connectors.length >= 2) strengthsList.push('uso consistente de conectivos');
  if (lexicalDiversity >= 0.55) strengthsList.push('boa variedade lexical');
  if (sentences.length >= 4) strengthsList.push('fluidez na construção de períodos');

  const strengthsPt =
    strengthsList.length > 0
      ? `Pontos fortes identificados: ${strengthsList.join(', ')}.`
      : 'Você respondeu ao tema proposto com clareza inicial e estrutura compreensível.';

  const estimatedScoreLabel = formatEstimatedScore(scale.kind, qualityRatio);
  const overallFeedbackPt = `Análise no padrão ${examTitle} (${scale.officialScaleLabel}): estimativa atual ${estimatedScoreLabel}. Foram identificadas ${wordCount} palavras em ${paragraphs} parágrafo(s) e ${connectors.length} conectivo(s) de coesão.`;

  return {
    officialScaleLabel: scale.officialScaleLabel,
    estimatedScoreLabel,
    overallFeedbackPt,
    strengthsPt,
    grammarNotes: grammarNotes.slice(0, 4),
    c1RewriteExample: buildC1Rewrite(languageCode, clean, promptText),
    usedAi: false,
  };
}

async function fetchCoachAiResult(
  params: EvaluateExamWritingParams,
  officialScaleLabel: string,
): Promise<Partial<WritingCoachResult> | null> {
  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
    return null;
  }

  const cleanKey = (params.geminiApiKey ?? '').trim();
  const useCloudProxy =
    cleanKey === CLOUD_GEMINI_PROXY_TOKEN || cleanKey.length === 0;
  const proxyEndpoint = `${DEFAULT_BACKEND_API_URL.replace(/\/+$/, '')}/api/gemini-tutor`;

  const prompt = [
    `Você é um examinador oficial de escrita (${params.examTitle} - ${params.formatLabel}, escala ${officialScaleLabel}).`,
    `Idioma avaliado: ${params.languageCode}.`,
    `Enunciado: ${params.promptText}`,
    `Resposta do aluno:\n"""\n${params.studentText}\n"""`,
    `Responda EXCLUSIVAMENTE em JSON válido com as chaves:`,
    `{"estimatedScoreLabel":"string","overallFeedbackPt":"string","strengthsPt":"string","grammarNotes":[{"issue":"string","suggestion":"string"}],"c1RewriteExample":"string"}`,
  ].join('\n');

  const bodyPayload = {
    contents: [{ role: 'user', parts: [{ text: prompt }] }],
    generationConfig: {
      temperature: 0.35,
      responseMimeType: 'application/json',
    },
  };

  const controller =
    typeof AbortController !== 'undefined' ? new AbortController() : null;
  const timeoutId =
    controller !== null
      ? globalThis.setTimeout(() => controller.abort(), AI_TIMEOUT_MS)
      : undefined;

  try {
    let res: Response | null = null;
    if (useCloudProxy && DEFAULT_BACKEND_API_URL.trim().length > 0) {
      const token = await getSupabaseAccessToken();
      res = await fetch(proxyEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify(bodyPayload),
        signal: controller?.signal,
      });
    } else if (cleanKey.length > 10) {
      res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(cleanKey)}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(bodyPayload),
          signal: controller?.signal,
        },
      );
    }

    if (!res || !res.ok) return null;
    const data = (await res.json()) as {
      candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
    };
    const raw = data.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!raw) return null;
    return JSON.parse(raw) as Partial<WritingCoachResult>;
  } catch {
    return null;
  } finally {
    if (timeoutId !== undefined) globalThis.clearTimeout(timeoutId);
  }
}

export async function evaluateExamWritingWithCoach(
  params: EvaluateExamWritingParams,
): Promise<WritingCoachResult> {
  const fallback = buildHeuristicCoachResult(params);
  if (!params.studentText.trim()) {
    return fallback;
  }

  const ai = await fetchCoachAiResult(params, fallback.officialScaleLabel);
  if (!ai || !ai.estimatedScoreLabel || !ai.overallFeedbackPt) {
    return fallback;
  }

  return {
    officialScaleLabel: fallback.officialScaleLabel,
    estimatedScoreLabel: String(ai.estimatedScoreLabel),
    overallFeedbackPt: String(ai.overallFeedbackPt),
    strengthsPt:
      typeof ai.strengthsPt === 'string' && ai.strengthsPt.trim().length > 0
        ? ai.strengthsPt
        : fallback.strengthsPt,
    grammarNotes:
      Array.isArray(ai.grammarNotes) && ai.grammarNotes.length > 0
        ? ai.grammarNotes
            .filter((n) => n && typeof n.issue === 'string' && typeof n.suggestion === 'string')
            .slice(0, 5)
        : fallback.grammarNotes,
    c1RewriteExample:
      typeof ai.c1RewriteExample === 'string' && ai.c1RewriteExample.trim().length > 0
        ? ai.c1RewriteExample
        : fallback.c1RewriteExample,
    usedAi: true,
  };
}
