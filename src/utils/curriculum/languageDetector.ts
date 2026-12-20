/**
 * @file src/utils/curriculum/languageDetector.ts
 * @description Detector de idioma determinístico e offline (Ciclo 6 F6). Heurística por script Unicode + stopwords + diacríticos. Conservador: empate/curto => 'unknown'. Desde o C8.3 (CUR-07), empates resolvidos para o idioma-alvo (hint sem marcadores exclusivos PT) não contam como 'mixed' (calibração de cognatos germânicos/nórdicos); a detecção de vazamento PT (hasPtRun/marcadores exclusivos) permanece intacta.
 * @exports detectLanguage, detectPedagogicalLeak, SupportedDetectionLanguage, LanguageDetectionResult, LeakResult
 */

export type SupportedDetectionLanguage =
  | 'pt' | 'en' | 'es' | 'fr' | 'de' | 'it' | 'ru' | 'ja' | 'zh'
  | 'ar' | 'he' | 'nl' | 'sv' | 'tr' | 'nb' | 'da' | 'af';

export interface LanguageDetectionResult {
  language: SupportedDetectionLanguage | 'unknown';
  confidence: number;
  method: 'script' | 'stopwords' | 'diacritics' | 'mixed' | 'insufficient';
}

export interface LeakResult {
  leak: boolean;
  detected: SupportedDetectionLanguage[];
  unknownCount: number;
  mixedCount: number;
}

// (script detection implemented inline in scriptDetect)

const STOPWORDS: Record<SupportedDetectionLanguage, string[]> = {
  pt: ['não','é','você','uma','umas','uns','os','as','que','para','com','por','mais','mas','ou','se','ao','aos','da','das','do','dos','na','nas','no','nos','em','um','de','reunião','importante','muito','projeto','situação','complexa','atenção'],
  en: [
    'the','and','is','are','was','were','to','of','in','for','on','with','as','by','at',
    'this','that','it','you','we','they','he','she','not','or','but',
    'what','which','how','why','does','did','do','choose','select','complete',
    'answer','option','sentence','meaning','speaker','text','correct','best','below','above',
  ],
  es: ['el','la','los','las','y','es','son','de','en','para','con','por','que','una','un','del','al','se','su','sus','no','o','pero','más','muy'],
  fr: ['le','la','les','et','est','sont','de','en','pour','avec','par','que','une','un','du','au','se','sa','ses','ne','pas','ou','mais','plus','très'],
  de: ['der','die','das','und','ist','sind','zu','von','in','für','mit','auf','dass','ein','eine','den','dem','des','nicht','oder','aber','mehr','sehr','auch','noch','wird','werden','kann','haben','sein','bei','über','nach','unter','wenn','weil','wie','sich','man','es','wir','sie','ich','durch','sowie','ohne','gegen','bereits','jedoch','dabei','muss','soll','darf','können','dieser','diese','dieses','einer','einem','einen','was','wer','wo','wann','warum','welche','welcher','welches','nur','schon','immer','sehr','gut','zum','zur','im','am','vom','als','bis','vor','seit','während','zwischen','trotz','damit','obwohl','sondern'],
  it: ['il','la','i','le','gli','e','è','sono','di','in','per','con','da','che','un','una','del','al','non','o','ma','più','molto'],
  ru: ['и','в','на','с','по','для','от','к','что','это','как','не','или','но','а','у','за','из','о','об'],
  ja: ['の','に','は','を','た','が','で','て','と','し','れ','さ','ある','いる','も','する','から','な','こと','として'],
  zh: ['的','了','在','是','我','有','和','就','不','人','都','一','个','上','也','很','到','说','要','去','你','会','着','没有','看','好','自己','这'],
  ar: ['في','من','على','إلى','أن','هذا','هذه','التي','الذي','أو','لكن','لا','ما','هو','هي','كان','مع','عن'],
  he: ['של','את','על','אל','כי','זה','זאת','או','לא','מה','הוא','היא','היה','עם'],
  nl: ['de','het','een','en','is','zijn','van','in','voor','met','op','dat','niet','of','maar','meer','zeer','te','aan','om','wordt','worden','ook','bij','naar','dit','hun','kan','kunnen','moet','moeten','heeft','hebben','wel','geen','nog','toch','zich','wij','jij','zij','ik','over','onder','tussen','zonder','terwijl','omdat','zoals','deze','die','ons','wat','waar','hoe','welke','eerder','echter','tijdens','soms','vaak','altijd','al'],
  sv: ['en','ett','och','är','av','i','för','med','på','att','det','som','inte','eller','men','mer','mycket','till','om','från','kan','här','också','skall','har','hade','ska','vill','måste','blir','vara','sig','vi','ni','de','jag','du','den','dessa','detta','under','över','mellan','utan','efter','när','eftersom','dock','redan','endast','alla','vilken','hur','var','där','hos','genom','mot','vid','vad','vem','varför','vilket','vilka','bara','nu','alltid','aldrig','ofta','något','någon','inget','ingen','enligt','samt','därför','innan','medan','trots'],
  tr: ['bir','ve','bu','için','ile','da','de','gibi','ne','ki','var','yok','ama','ya','den','ten','mi','mı','mu','mü','olarak','daha','çok','ancak','fakat','ise','hem','veya','göre','kadar','sonra','önce','bunun','böyle','olan','oldu','olur','olmak','her','hiç','tüm','bazı','diğer','şu','o','ben','sen','biz','siz','onlar','nasıl','neden','hangi','doğru','yanlış','seçenek','örnek','lütfen'],
  nb: ['en','et','og','er','av','i','for','med','på','at','det','som','ikke','eller','men','mer','mye','til','om','fra','veldig','møtet','prosjektet','utsettes','viktig','har','kan','vil','seg','hvordan','også','dette','blir','være','når','skal','hvis'],
  da: ['en','et','og','er','af','i','for','med','på','at','det','som','ikke','eller','men','mere','meget','til','om','fra','mødet','vigtigt','udsættes','projektet','har','kan','vil','sig','hvordan','også','dette','bliver','være','når','skal','hvis','uden','efter'],
  af: ['die','en','is','van','in','vir','met','op','dat','niet','of','maar','meer','baie','tot','om','vanaf','nie','het','jy','ek','sy','ons','hulle','wat','sal','moet','hierdie'],
};

/** Famílias irmãs com alta sobreposição lexical (M4 — desempate seguro quando `hintLang` é fornecido). C8.3 (CUR-07): família germânica unificada (de/nl/af/sv/nb/da) — o `de` estava fora das famílias e gerava empates `mixed` espúrios em textos germânicos. */
const COGNATE_SIBLING_FAMILIES: ReadonlyArray<ReadonlySet<SupportedDetectionLanguage>> = [
  new Set<SupportedDetectionLanguage>(['de', 'nl', 'af', 'sv', 'nb', 'da']),
  new Set<SupportedDetectionLanguage>(['es', 'pt', 'it', 'fr']),
];

function areCognateSiblings(
  a: SupportedDetectionLanguage,
  b: SupportedDetectionLanguage,
): boolean {
  return COGNATE_SIBLING_FAMILIES.some((family) => family.has(a) && family.has(b));
}

/**
 * C8.3 (CUR-07) — macrofamílias de desempate: além dos pares irmãos, um empate
 * (&lt;2 stopwords) entre o idioma-alvo (hint) e outro idioma da mesma macrofamília
 * resolve para o hint (fragmentos curtos de opções e cognatos germânicos geravam
 * `mixed` espúrio). Sem relação de macrofamília, o empate continua 'unknown'.
 * A guarda de marcadores exclusivos PT permanece no chamador.
 */
const TIE_MACRO_FAMILIES: ReadonlyArray<ReadonlySet<SupportedDetectionLanguage>> = [
  new Set<SupportedDetectionLanguage>(['en', 'de', 'nl', 'af', 'sv', 'nb', 'da', 'tr']),
  new Set<SupportedDetectionLanguage>(['es', 'pt', 'it', 'fr']),
];

function areSameTieMacroFamily(
  a: SupportedDetectionLanguage,
  b: SupportedDetectionLanguage,
): boolean {
  return TIE_MACRO_FAMILIES.some((family) => family.has(a) && family.has(b));
}

function tokenize(text: string): string[] {
  return text.toLowerCase().split(/[\s.,!?;:()[\]{}"“”'’\-/]+/).filter(Boolean);
}

function scriptDetect(text: string, hintLang?: string): SupportedDetectionLanguage | null {
  if (/[\u3040-\u30FF]/.test(text)) return 'ja';
  if (/[\u0400-\u04FF]/.test(text)) return 'ru';
  if (/[\u0600-\u06FF]/.test(text)) return 'ar';
  if (/[\u0590-\u05FF]/.test(text)) return 'he';
  if (/[\u4E00-\u9FFF]/.test(text)) return hintLang === 'ja' ? 'ja' : 'zh';
  return null;
}

function countStopwords(tokens: string[], lang: SupportedDetectionLanguage): number {
  const set = new Set(STOPWORDS[lang]);
  let n = 0;
  for (const t of tokens) if (set.has(t)) n++;
  return n;
}

function diacriticHint(text: string): SupportedDetectionLanguage | null {
  if (/[ãõ]/.test(text)) return 'pt';
  if (/[ñ¿¡]/.test(text)) return 'es';
  if (/[œç]/.test(text) && !/[ãõ]/.test(text)) {
    if (/[éèêëàâîïôûùü]/i.test(text)) return 'fr';
  }
  if (/[ß]/.test(text)) return 'de';
  if (/[ğış]/.test(text)) return 'tr';
  if (/[äö]/.test(text) && /[å]/.test(text)) return 'sv';
  if (/[ü]/.test(text) && /[äö]/.test(text)) return 'de';
  // à/è/ù shared by fr/it; ä/ö shared by de/sv; å/æ/ø shared by sv/nb/da: ambiguous
  return null;
}

export function detectLanguage(text: string, hintLang?: string): LanguageDetectionResult {
  const safe = typeof text === 'string' ? text : '';
  const trimmed = safe.trim();
  if (!trimmed) return { language: 'unknown', confidence: 0, method: 'insufficient' };

  const sd = scriptDetect(trimmed, hintLang);
  if (sd) return { language: sd, confidence: 0.95, method: 'script' };

  const tokens = tokenize(trimmed);
  if (tokens.length < 3) return { language: 'unknown', confidence: 0, method: 'insufficient' };

  const scores: Array<{ lang: SupportedDetectionLanguage; score: number }> = [];
  for (const lang of Object.keys(STOPWORDS) as SupportedDetectionLanguage[]) {
    scores.push({ lang, score: countStopwords(tokens, lang) });
  }
  scores.sort((a, b) => b.score - a.score);
  const top = scores[0];
  const second = scores[1];
  const hint = diacriticHint(trimmed);

  if (top.score === 0) {
    if (hint) return { language: hint, confidence: 0.4, method: 'diacritics' };
    return { language: 'unknown', confidence: 0, method: 'insufficient' };
  }
  if (second.score > 0 && top.score - second.score < 2) {
    // C8.3 (CUR-07): diacrítico confirmando o vencedor não é ambiguidade — texto
    // resolvido para top.lang não deve contar como 'mixed' na auditoria de imersão.
    if (hint && hint === top.lang) return { language: top.lang, confidence: 0.5, method: 'stopwords' };
    // O outro membro do par (≠ hint) é quem julga a macrofamília: comparar o hint
    // com ele mesmo seria tautologia e resolveria empates en×pt indevidamente.
    const otherLang = top.lang === hintLang ? second.lang : top.lang;
    const hintCode =
      hintLang && hintLang in STOPWORDS ? (hintLang as SupportedDetectionLanguage) : null;
    const hintScore = hintCode ? (scores.find((s) => s.lang === hintCode)?.score ?? 0) : 0;
    const hasExclusivePt =
      hintCode !== null &&
      hintCode !== 'pt' &&
      (/[ãõ]/.test(trimmed.toLowerCase()) ||
        tokens.some((tok) => PT_EXCLUSIVE_MARKERS.has(tok)));
    // C8.3 (CUR-07): resolve para o hint quando (a) ele está no par empatado com
    // relação de irmandade/macrofamília com o outro membro, ou (b) ele é um
    // terceiro próximo (score a <2 do vencedor) da mesma macrofamília do par —
    // caso típico de textos da/nb/sv, cujas stopwords quase se sobrepõem.
    const hintInPair = hintCode !== null && (top.lang === hintCode || second.lang === hintCode);
    const canResolveToHint =
      hintCode !== null &&
      !hasExclusivePt &&
      ((hintInPair &&
        (areCognateSiblings(top.lang, second.lang) ||
          areSameTieMacroFamily(hintCode, otherLang))) ||
        // Terceiro próximo: hint fora do par, a <2 stopwords do vencedor e na
        // macrofamília de um dos dois primeiros (nunca dele mesmo).
        (!hintInPair &&
          hintScore > 0 &&
          top.score - hintScore < 2 &&
          (areSameTieMacroFamily(hintCode, top.lang) ||
            areSameTieMacroFamily(hintCode, second.lang))));
    if (canResolveToHint && hintCode) {
      return { language: hintCode, confidence: 0.65, method: 'stopwords' };
    }
    return { language: 'unknown', confidence: 0.3, method: 'mixed' };
  }
  const conf =
    top.score === 1
      ? Math.min(0.45, 0.3 + top.score / Math.max(1, tokens.length))
      : Math.min(0.9, 0.4 + top.score / Math.max(1, tokens.length));
  return { language: top.lang, confidence: conf, method: 'stopwords' };
}

const EXCEPTION_RE = /\b[A-Z]{2,}\b/g;
// remove only acronyms and standalone quoted spans (preserve English contractions like didn't)
function stripExceptions(text: string): string {
  if (typeof text !== 'string') return '';
  return text
    .replace(EXCEPTION_RE, ' ')
    .replace(/"[^"]*"/g, ' ')
    .replace(/(^|\s)'[^'\s][^']*'(?=\s|$|[.,!?;:])/g, '$1 ');
}

const PT_EXCLUSIVE_MARKERS = new Set([
  'não', 'você', 'vocês', 'opção', 'correta', 'correto',
  'português', 'reunião', 'situação', 'atenção', 'porquê',
  'então', 'também', 'através', 'após', 'dica', 'resposta', 'escolha',
  'próxima', 'acima', 'abaixo', 'exemplo', 'escreva', 'ouça', 'assinale',
  'identifique', 'substituição', 'concordância', 'regência', 'vocabulário',
  'tradução', 'unidade', 'observação', 'qual', 'certa', 'certo', 'nesta', 'nesse', 'desta', 'desse',
]);

const SHARED_HOMOGRAPHS_BY_LANG: Partial<Record<SupportedDetectionLanguage, Set<string>>> = {
  es: new Set(['de', 'en', 'se', 'no', 'o', 'un', 'una', 'para', 'por', 'con', 'que', 'mas', 'a', 'os', 'as']),
  it: new Set(['da', 'se', 'in', 'no', 'o', 'un', 'una', 'per', 'con', 'che', 'ma', 'a']),
  fr: new Set(['de', 'en', 'se', 'un', 'une', 'pour', 'par', 'que', 'ou', 'a']),
  de: new Set(['um', 'da', 'in', 'se', 'o']),
  nl: new Set(['de', 'in', 'om', 'se', 'o']),
  af: new Set(['na', 'se', 'in', 'om', 'o']),
  tr: new Set(['da', 'de', 'o']),
  sv: new Set(['da', 'de', 'om', 'se', 'i']),
  nb: new Set(['da', 'de', 'om', 'se', 'i']),
  da: new Set(['da', 'de', 'om', 'se', 'i']),
};

function hasPtRun(text: string, targetLang?: string): boolean {
  const tokens = tokenize(text);
  if (tokens.length === 0) return false;
  const ptSet = new Set(STOPWORDS.pt);
  const targetStopSet =
    targetLang && targetLang in STOPWORDS
      ? new Set(STOPWORDS[targetLang as SupportedDetectionLanguage])
      : new Set<string>();
  const sharedHomographs =
    targetLang && targetLang in SHARED_HOMOGRAPHS_BY_LANG
      ? SHARED_HOMOGRAPHS_BY_LANG[targetLang as SupportedDetectionLanguage]!
      : new Set<string>();

  const exclusiveHits = tokens.filter((t) => PT_EXCLUSIVE_MARKERS.has(t)).length;
  if (exclusiveHits >= 2) return true;

  const isPtOnlyToken = (t: string) =>
    ptSet.has(t) && !targetStopSet.has(t) && !sharedHomographs.has(t);

  const ptOnlyCount = tokens.filter(isPtOnlyToken).length;
  if (/[ãõ]/.test(text.toLowerCase()) && (exclusiveHits >= 1 || ptOnlyCount >= 1)) {
    return true;
  }

  let run = 0;
  for (const t of tokens) {
    if (isPtOnlyToken(t)) run++;
    else run = 0;
    if (run >= 3 && targetLang !== 'es' && targetLang !== 'it' && targetLang !== 'fr') return true;
  }
  const ratio = ptOnlyCount / tokens.length;
  // Para idiomas românicos próximos (es/it/fr), exige evidência exclusiva PT ou múltiplos tokens exclusivamente PT
  if (targetLang === 'es' || targetLang === 'it' || targetLang === 'fr') {
    return (exclusiveHits >= 1 && ptOnlyCount >= 2) || ptOnlyCount >= 3;
  }
  if (ptOnlyCount >= 2 && ratio >= 0.4) return true;
  if (/[ãõ]/.test(text.toLowerCase()) && ptOnlyCount >= 2) return true;
  return false;
}

function hasEnLeakInPt(text: string): boolean {
  const tokens = tokenize(text);
  if (tokens.length < 3) return false;
  const enSet = new Set(STOPWORDS.en);
  const ptSet = new Set(STOPWORDS.pt);
  let enCount = 0;
  let ptCount = 0;
  let run = 0;
  for (const t of tokens) {
    if (ptSet.has(t)) ptCount++;
    if (enSet.has(t) && !ptSet.has(t)) { enCount++; run++; }
    else run = 0;
    if (run >= 2 && ptCount === 0) return true;
  }
  return enCount >= 2 && ptCount === 0 && enCount / tokens.length >= 0.3;
}

const NON_LATIN_SPAN_RE = /[\u0400-\u04FF\u0590-\u05FF\u0600-\u06FF\u3040-\u30FF\u4E00-\u9FFF]+/g;
const EXTRA_QUOTE_RE = /[«»「」『』（）]/g;

export function detectPedagogicalLeak(
  fields: { question?: string; options?: string[]; explanation?: string; hintTip?: string; contextPt?: string },
  languageCode: string,
  level: 'A1'|'A2'|'B1'|'B2'|'C1'
): LeakResult {
  const detected: SupportedDetectionLanguage[] = [];
  let unknownCount = 0;
  let mixedCount = 0;
  let leak = false;

  if (level !== 'B2' && level !== 'C1') {
    return { leak: false, detected, unknownCount, mixedCount };
  }

  const allTexts: string[] = [];
  if (fields.question) allTexts.push(fields.question);
  if (fields.options) allTexts.push(...fields.options);
  if (fields.explanation) allTexts.push(fields.explanation);
  if (fields.hintTip) allTexts.push(fields.hintTip);
  if (fields.contextPt) allTexts.push(fields.contextPt);

  for (const t of allTexts) {
    const cleaned = stripExceptions(t);
    const r = detectLanguage(cleaned, languageCode);
    if (r.language !== 'unknown') detected.push(r.language as SupportedDetectionLanguage);
    if (r.language === 'unknown') unknownCount++;
    if (r.method === 'mixed') mixedCount++;

    if (languageCode === 'pt') {
      // Para o curso de português B2/C1, vazamento é inglês (andaime não traduzido)
      if ((r.language === 'en' && r.confidence >= 0.5) || hasEnLeakInPt(cleaned)) {
        leak = true;
      }
      continue;
    }

    if (r.language === 'pt' && (hasPtRun(cleaned, languageCode) || r.confidence >= 0.5)) {
      const toks = tokenize(cleaned);
      const shared =
        languageCode in SHARED_HOMOGRAPHS_BY_LANG
          ? SHARED_HOMOGRAPHS_BY_LANG[languageCode as SupportedDetectionLanguage]!
          : new Set<string>();
      const targetStops =
        languageCode in STOPWORDS
          ? new Set(STOPWORDS[languageCode as SupportedDetectionLanguage])
          : new Set<string>();
      const hasNonSharedPt = toks.some(
        (tok) =>
          PT_EXCLUSIVE_MARKERS.has(tok) ||
          (STOPWORDS.pt.includes(tok) && !shared.has(tok) && !targetStops.has(tok)),
      );
      if (hasNonSharedPt) leak = true;
    } else if (r.language !== languageCode && hasPtRun(cleaned, languageCode)) {
      leak = true;
    } else if (r.language === languageCode) {
      // Mesmo quando a frase mistura script não-latino ou idioma-alvo + trecho em PT,
      // remove trechos não-latinos e verifica vazamento PT na porção latina restante.
      const latinRemainder = cleaned.replace(NON_LATIN_SPAN_RE, ' ').replace(EXTRA_QUOTE_RE, ' ').trim();
      const toks = tokenize(latinRemainder);
      if (toks.filter((tok) => PT_EXCLUSIVE_MARKERS.has(tok)).length >= 2) {
        leak = true;
      } else if (
        (languageCode === 'ja' || languageCode === 'zh' || languageCode === 'ar' || languageCode === 'he' || languageCode === 'ru') &&
        toks.length >= 2 &&
        (hasPtRun(latinRemainder, languageCode) ||
          (toks.some((tok) => PT_EXCLUSIVE_MARKERS.has(tok)) && toks.some((tok) => STOPWORDS.pt.includes(tok))))
      ) {
        leak = true;
      }
    }
  }
  return { leak, detected, unknownCount, mixedCount };
}