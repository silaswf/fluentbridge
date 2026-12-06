/**
 * @file src/utils/curriculum/languageDetector.ts
 * @description Detector de idioma determinístico e offline (Ciclo 6 F6). Heurística por script Unicode + stopwords + diacríticos. Conservador: empate/curto => 'unknown'.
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
  en: ['the','and','is','are','was','were','to','of','in','for','on','with','as','by','at','this','that','it','you','we','they','he','she','not','or','but'],
  es: ['el','la','los','las','y','es','son','de','en','para','con','por','que','una','un','del','al','se','su','sus','no','o','pero','más','muy'],
  fr: ['le','la','les','et','est','sont','de','en','pour','avec','par','que','une','un','du','au','se','sa','ses','ne','pas','ou','mais','plus','très'],
  de: ['der','die','das','und','ist','sind','zu','von','in','für','mit','auf','dass','ein','eine','den','dem','des','nicht','oder','aber','mehr','sehr'],
  it: ['il','la','i','le','gli','e','è','sono','di','in','per','con','da','che','un','una','del','al','non','o','ma','più','molto'],
  ru: ['и','в','на','с','по','для','от','к','что','это','как','не','или','но','а','у','за','из','о','об'],
  ja: ['の','に','は','を','た','が','で','て','と','し','れ','さ','ある','いる','も','する','から','な','こと','として'],
  zh: ['的','了','在','是','我','有','和','就','不','人','都','一','个','上','也','很','到','说','要','去','你','会','着','没有','看','好','自己','这'],
  ar: ['في','من','على','إلى','أن','هذا','هذه','التي','الذي','أو','لكن','لا','ما','هو','هي','كان','مع','عن','هو','هي'],
  he: ['של','את','על','אל','כי','זה','זאת','או','לא','מה','הוא','היא','היה','עם'],
  nl: ['de','het','een','en','is','zijn','van','in','voor','met','op','dat','niet','of','maar','meer','zeer','te','aan','om'],
  sv: ['en','ett','och','är','av','i','för','med','på','att','det','som','inte','eller','men','mer','mycket','till','om','från'],
  tr: ['bir','ve','bu','için','ile','da','de','gibi','ne','ki','var','yok','ama','ya','den','ten','mi'],
  nb: ['en','et','og','er','av','i','for','med','på','at','det','som','ikke','eller','men','mer','mye','til','om','fra','veldig','møtet','prosjektet','utsettes','viktig'],
  da: ['en','et','og','er','af','i','for','med','på','at','det','som','ikke','eller','men','mere','meget','til','om','fra','mødet','vigtigt','udsættes','projektet'],
  af: ['die','en','is','van','in','vir','met','op','dat','niet','of','maar','meer','baie','tot','om','vanaf'],
};

function tokenize(text: string): string[] {
  return text.toLowerCase().split(/[\s.,!?;:()\[\]{}"“”'’\-\/]+/).filter(Boolean);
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
  if (/[ãõç]/.test(text)) return 'pt';
  if (/[ñ]/.test(text)) return 'es';
  if (/[àèùœ]/.test(text)) return 'fr';
  if (/[äöü]/.test(text)) return 'de';
  // åæø shared by sv/nb/da: ambiguous, do not classify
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
    if (hint && hint === top.lang) return { language: top.lang, confidence: 0.5, method: 'mixed' };
    return { language: 'unknown', confidence: 0.3, method: 'mixed' };
  }
  const conf = Math.min(0.9, 0.4 + top.score / Math.max(1, tokens.length));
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
  'não', 'você', 'vocês', 'opção', 'alternativa', 'correta', 'correto',
  'frase', 'português', 'reunião', 'situação', 'atenção', 'porque', 'porquê',
  'então', 'também', 'através', 'após', 'dica', 'resposta', 'escolha',
  'próxima', 'acima', 'abaixo', 'exemplo', 'significa',
]);

function hasPtRun(text: string, targetLang?: string): boolean {
  const tokens = tokenize(text);
  if (tokens.length === 0) return false;
  const ptSet = new Set(STOPWORDS.pt);
  const exclusiveHits = tokens.filter((t) => PT_EXCLUSIVE_MARKERS.has(t)).length;
  if (exclusiveHits >= 2) return true;
  if (/[ãõ]/.test(text.toLowerCase()) && (exclusiveHits >= 1 || tokens.some((t) => ptSet.has(t)))) {
    return true;
  }

  let run = 0;
  let ptCount = 0;
  for (const t of tokens) {
    if (ptSet.has(t)) { run++; ptCount++; }
    else run = 0;
    if (run >= 3 && targetLang !== 'es' && targetLang !== 'it' && targetLang !== 'fr') return true;
  }
  const ratio = ptCount / tokens.length;
  // Para idiomas românicos próximos (es/it/fr), exige evidência exclusiva PT ou ausência do idioma-alvo
  if (targetLang === 'es' || targetLang === 'it' || targetLang === 'fr') {
    return exclusiveHits >= 1 && ptCount >= 2;
  }
  if (ptCount >= 2 && ratio >= 0.4) return true;
  if (/[ãõ]/.test(text.toLowerCase()) && ptCount >= 2) return true;
  return false;
}

function hasEnLeakInPt(text: string): boolean {
  const tokens = tokenize(text);
  if (tokens.length < 3) return false;
  const enSet = new Set(STOPWORDS.en);
  let enCount = 0;
  let run = 0;
  for (const t of tokens) {
    if (enSet.has(t)) { enCount++; run++; }
    else run = 0;
    if (run >= 3) return true;
  }
  return enCount >= 3 && enCount / tokens.length >= 0.35;
}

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
      leak = true;
    } else if (r.language !== languageCode && hasPtRun(cleaned, languageCode)) {
      leak = true;
    } else if (r.language === languageCode && PT_EXCLUSIVE_MARKERS.size > 0) {
      // Mesmo quando a frase mistura idioma-alvo + trecho em PT, detecta se houver marcadores exclusivos PT
      const toks = tokenize(cleaned);
      if (toks.filter((tok) => PT_EXCLUSIVE_MARKERS.has(tok)).length >= 2) leak = true;
    }
  }
  return { leak, detected, unknownCount, mixedCount };
}