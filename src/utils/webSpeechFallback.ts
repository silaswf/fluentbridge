/**
 * @file src/utils/webSpeechFallback.ts
 * @description Seleção de vozes naturais do navegador, síntese fallback via Web Speech API e catálogo de diagnóstico das 17 vozes.
 * @exports refreshVoices, waitForVoicesReady, pickBestNaturalVoice, speakWithBrowserSynthesis, getSelectedVoiceLabels, getAllVoiceProviderLabels, VoiceDiagnosticItem, getAllVoiceDiagnostics, evaluatePronunciation
 */
import { DEFAULT_BACKEND_API_URL } from '../config/appConfig';
import { getLastTtsPlayback } from './speechAudioCache';

let cachedVoices: SpeechSynthesisVoice[] = [];

export function refreshVoices(): SpeechSynthesisVoice[] {
  if (typeof window === 'undefined' || typeof window.speechSynthesis === 'undefined') {
    return [];
  }
  const list = window.speechSynthesis.getVoices();
  if (list.length > 0) {
    cachedVoices = list;
  }
  return cachedVoices;
}

  if (typeof window !== 'undefined' && typeof window.speechSynthesis !== 'undefined') {
  refreshVoices();
  window.speechSynthesis.addEventListener?.('voiceschanged', () => {
    refreshVoices();
  });
}

export async function waitForVoicesReady(timeoutMs = 250): Promise<SpeechSynthesisVoice[]> {
  const existing = refreshVoices();
  if (existing.length > 0) return existing;
  if (typeof window === 'undefined' || typeof window.speechSynthesis === 'undefined') {
    return [];
  }
  return new Promise<SpeechSynthesisVoice[]>((resolve) => {
    let settled = false;
    const done = () => {
      if (settled) return;
      settled = true;
      window.clearTimeout(timer);
      window.speechSynthesis.removeEventListener?.('voiceschanged', onChanged);
      resolve(refreshVoices());
    };
    const onChanged = () => {
      if (refreshVoices().length > 0) done();
    };
    const timer = window.setTimeout(done, timeoutMs);
    window.speechSynthesis.addEventListener?.('voiceschanged', onChanged);
  });
}

function scoreVoiceQuality(voice: SpeechSynthesisVoice, targetLocale: string): number {
  const vLang = voice.lang.toLowerCase().replace('_', '-');
  const wanted = targetLocale.toLowerCase();
  const base = wanted.split('-')[0];

  if (!vLang.startsWith(base)) return -1000;

  let score = vLang === wanted || vLang.startsWith(wanted) ? 220 : 60;
  const name = voice.name.toLowerCase();

  // Prioritize Neural / Natural cloud & OS voices (Microsoft Edge, Chrome Google, Apple Siri/Enhanced)
  if (name.includes('natural') || name.includes('neural')) score += 160;
  if (name.includes('google')) score += 130;
  if (
    name.includes('online') ||
    name.includes('premium') ||
    name.includes('enhanced') ||
    name.includes('siri')
  ) {
    score += 95;
  }
  if (
    name.includes('aria') ||
    name.includes('jenny') ||
    name.includes('guy') ||
    name.includes('sonia') ||
    name.includes('ryan') ||
    name.includes('libby') ||
    name.includes('samantha') ||
    name.includes('daniel') ||
    name.includes('karen') ||
    name.includes('moira')
  ) {
    score += 75;
  }
  if (!voice.localService) score += 45;

  // Deprioritize legacy robotic SAPI5 Windows desktop voices
  if (
    name.includes('desktop') ||
    name.includes('david') ||
    name.includes('zira') ||
    name.includes('mark') ||
    name.includes('hazel') ||
    name.includes('george') ||
    name.includes('susan')
  ) {
    score -= 95;
  }

  return score;
}

export function pickBestNaturalVoice(
  voices: SpeechSynthesisVoice[],
  targetLocale: string,
): SpeechSynthesisVoice | null {
  if (voices.length === 0) return null;
  let best: SpeechSynthesisVoice | null = null;
  let bestScore = -999;

  for (const voice of voices) {
    const sc = scoreVoiceQuality(voice, targetLocale);
    if (sc > bestScore) {
      bestScore = sc;
      best = voice;
    }
  }
  return bestScore > -500 ? best : null;
}

export function speakWithBrowserSynthesis(
  text: string,
  targetLocale: string,
  rate: number,
  isTokenValid: () => boolean,
  finish: () => void,
  onDiagnostics?: (info: { voiceName: string | null; matched: boolean }) => void,
): void {
  if (typeof window === 'undefined' || typeof window.speechSynthesis === 'undefined') {
    globalThis.setTimeout(finish, 600);
    return;
  }
  if (!isTokenValid()) {
    finish();
    return;
  }

  const runSpeak = (voices: SpeechSynthesisVoice[]) => {
    if (!isTokenValid()) {
      finish();
      return;
    }
    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = targetLocale;

      const chosen = pickBestNaturalVoice(voices, targetLocale);
      onDiagnostics?.({ voiceName: chosen?.name ?? null, matched: Boolean(chosen) });
      if (chosen) {
        utterance.voice = chosen;
        const lowerName = chosen.name.toLowerCase();
        const isNeural =
          lowerName.includes('natural') ||
          lowerName.includes('neural') ||
          lowerName.includes('google') ||
          !chosen.localService;
        utterance.rate = isNeural ? rate : rate * 0.96;
        utterance.pitch = isNeural ? 1.0 : 1.03;
      } else {
        utterance.rate = rate;
        utterance.pitch = 1.02;
      }

      // AUD-06: timeout proporcional ao texto e à velocidade, limpo ao finalizar
      const estimatedMs = Math.max(
        3000,
        Math.min(45000, Math.ceil((text.length * 95) / Math.max(0.5, rate)) + 1500),
      );
      let safetyTimer: number | null = null;
      const done = () => {
        if (safetyTimer !== null) {
          window.clearTimeout(safetyTimer);
          safetyTimer = null;
        }
        finish();
      };
      safetyTimer = window.setTimeout(done, estimatedMs);

      utterance.onend = done;
      utterance.onerror = done;
      window.speechSynthesis.speak(utterance);
    } catch {
      finish();
    }
  };

  const immediateVoices = refreshVoices();
  if (immediateVoices.length > 0) {
    runSpeak(immediateVoices);
    return;
  }
  void waitForVoicesReady(250).then(runSpeak);
}

export function getSelectedVoiceLabels(): { us: string; uk: string } {
  const apiBase = DEFAULT_BACKEND_API_URL.trim();
  const voices = refreshVoices();
  const usLocal = pickBestNaturalVoice(voices, 'en-US');
  const ukLocal = pickBestNaturalVoice(voices, 'en-GB');
  const isOffline = typeof navigator !== 'undefined' && navigator.onLine === false;
  const lastPlayback = getLastTtsPlayback();

  // AUD-04: nunca reportar Gemini como ativo quando offline ou em fallback degradado
  if (!apiBase || isOffline) {
    return {
      us: `Offline · ${usLocal?.name ?? 'Voz padrão US'}`,
      uk: `Offline · ${ukLocal?.name ?? 'Voz padrão UK'}`,
    };
  }
  if (lastPlayback?.isFallback) {
    return {
      us: `Fallback ativo (Tier ${lastPlayback.tier}) · ${lastPlayback.provider}`,
      uk: `Fallback ativo (Tier ${lastPlayback.tier}) · ${lastPlayback.provider}`,
    };
  }
  return {
    us: 'Gemini 2.5 Native TTS · Zephyr / Puck (Neural US)',
    uk: 'Gemini 2.5 Native TTS · Aoede / Charon (Neural UK)',
  };
}

export function getAllVoiceProviderLabels() {
  return {
    enUs: 'Gemini 2.5 Native TTS (en-US) · Zephyr / Puck (US)',
    enGb: 'Gemini 2.5 Native TTS (en-GB) · Aoede / Charon (UK)',
    esEs: 'Gemini 2.5 Native TTS (es-ES) · Aoede / Charon (ES)',
    esMx: 'Gemini 2.5 Native TTS (es-MX) · Zephyr / Puck (MX)',
    frFr: 'Gemini 2.5 Native TTS (fr-FR) · Aoede / Charon (Paris)',
    frCa: 'Gemini 2.5 Native TTS (fr-CA) · Zephyr / Puck (Canadá)',
    itIt: 'Gemini 2.5 Native TTS (it-IT) · Leda / Orus (Itália)',
    itCh: 'Gemini 2.5 Native TTS (it-IT) · Leda / Orus (Suíça IT)',
    deDe: 'Gemini 2.5 Native TTS (de-DE) · Vindemiatrix / Charon (Alemanha)',
    deAt: 'Gemini 2.5 Native TTS (de-DE) · Vindemiatrix / Charon (Áustria)',
    ruRu: 'Gemini 2.5 Native TTS (ru-RU) · Kore / Fenrir (Moscou)',
    ruSpb: 'Gemini 2.5 Native TTS (ru-RU) · Leda / Orus (São Petersburgo)',
    jaJp: 'Gemini 2.5 Native TTS (ja-JP) · Aoede / Fenrir (Tóquio)',
    jaKansai: 'Gemini 2.5 Native TTS (ja-JP) · Aoede / Fenrir (Kansai)',
    zhCn: 'Gemini 2.5 Native TTS (cmn-CN) · Kore / Puck (Mandarim CN)',
    zhTw: 'Gemini 2.5 Native TTS (cmn-TW) · Kore / Puck (Taiwan TW)',
    arSa: 'Gemini 2.5 Native TTS (ar-XA) · Sadaltager / Alnilam (MSA)',
    arEg: 'Gemini 2.5 Native TTS (ar-EG) · Sadaltager / Alnilam (Egito)',
    nlNl: 'Gemini 2.5 Native TTS (nl-NL) · Despina / Schedar (Holanda)',
    nlBe: 'Gemini 2.5 Native TTS (nl-BE) · Despina / Schedar (Bélgica)',
    afZa: 'Gemini 2.5 Native TTS (af-ZA) · Gacrux / Iapetus (África do Sul)',
    afNa: 'Gemini 2.5 Native TTS (af-ZA) · Gacrux / Iapetus (Namíbia)',
    svSe: 'Gemini 2.5 Native TTS (sv-SE) · Callirrhoe / Umbriel (Suécia)',
    svFi: 'Gemini 2.5 Native TTS (sv-SE) · Callirrhoe / Umbriel (Finlândia)',
    trTr: 'Gemini 2.5 Native TTS (tr-TR) · Kore / Orus (Istambul / Ancara / Chipre)',
    heIl: 'Gemini 2.5 Native TTS (he-IL) · Zephyr / Fenrir (Tel Aviv / Jerusalém)',
    nbNo: 'Gemini 2.5 Native TTS (nb-NO) · Callirrhoe / Umbriel (Oslo / Bergen / Trondheim)',
    daDk: 'Gemini 2.5 Native TTS (da-DK) · Despina / Schedar (Copenhague / Aarhus / Odense)',
    ptBr: 'Gemini 2.5 Native TTS (pt-BR / pt-PT) · Aoede / Orus / Leda (SP / RJ / NE / Lisboa)',
  };
}

export interface VoiceDiagnosticItem {
  code: string;
  symbol: string;
  namePt: string;
  dialectsLabel: string;
  providerLabel: string;
  primaryDialect: string;
  sampleText: string;
}

export function getAllVoiceDiagnostics(): VoiceDiagnosticItem[] {
  const v = getAllVoiceProviderLabels();
  return [
    { code: 'en', symbol: 'EN', namePt: 'Inglês', dialectsLabel: 'US / UK', providerLabel: `${v.enUs} · ${v.enGb}`, primaryDialect: 'en-US', sampleText: 'Hello! Welcome to FluentBridge.' },
    { code: 'es', symbol: 'ES', namePt: 'Espanhol', dialectsLabel: 'ES / MX', providerLabel: `${v.esEs} · ${v.esMx}`, primaryDialect: 'es-ES', sampleText: '¡Hola! Bienvenido a FluentBridge.' },
    { code: 'fr', symbol: 'FR', namePt: 'Francês', dialectsLabel: 'FR / CA', providerLabel: v.frFr, primaryDialect: 'fr-FR', sampleText: 'Bonjour ! Bienvenue sur FluentBridge.' },
    { code: 'it', symbol: 'IT', namePt: 'Italiano', dialectsLabel: 'IT / CH', providerLabel: v.itIt, primaryDialect: 'it-IT', sampleText: 'Ciao! Benvenuto su FluentBridge.' },
    { code: 'de', symbol: 'DE', namePt: 'Alemão', dialectsLabel: 'DE / AT', providerLabel: v.deDe, primaryDialect: 'de-DE', sampleText: 'Guten Tag! Willkommen bei FluentBridge.' },
    { code: 'ru', symbol: 'РУ', namePt: 'Russo', dialectsLabel: 'Moscou / SPB', providerLabel: v.ruRu, primaryDialect: 'ru-RU', sampleText: 'Здравствуйте! Добро пожаловать.' },
    { code: 'ja', symbol: '日本', namePt: 'Japonês', dialectsLabel: 'Tóquio / Kansai', providerLabel: v.jaJp, primaryDialect: 'ja-JP', sampleText: 'こんにちは！ようこそ。' },
    { code: 'zh', symbol: '中文', namePt: 'Chinês', dialectsLabel: 'CN / TW', providerLabel: v.zhCn, primaryDialect: 'zh-CN', sampleText: '你好！欢迎来到 FluentBridge。' },
    { code: 'ar', symbol: 'عربي', namePt: 'Árabe', dialectsLabel: 'MSA / Egito', providerLabel: v.arSa, primaryDialect: 'ar-SA', sampleText: 'مرحباً! أهلاً وسهلاً بكم.' },
    { code: 'nl', symbol: 'NL', namePt: 'Holandês', dialectsLabel: 'NL / BE', providerLabel: v.nlNl, primaryDialect: 'nl-NL', sampleText: 'Goedemorgen! Welkom bij FluentBridge.' },
    { code: 'af', symbol: 'AF', namePt: 'Africâner', dialectsLabel: 'ZA / NA', providerLabel: v.afZa, primaryDialect: 'af-ZA', sampleText: 'Goeiemôre! Welkom by FluentBridge.' },
    { code: 'sv', symbol: 'SV', namePt: 'Sueco', dialectsLabel: 'SE / FI', providerLabel: v.svSe, primaryDialect: 'sv-SE', sampleText: 'Hej! Välkommen till FluentBridge.' },
    { code: 'tr', symbol: 'TR', namePt: 'Turco', dialectsLabel: 'IST / ANK / CY', providerLabel: v.trTr, primaryDialect: 'tr-TR', sampleText: 'Merhaba! FluentBridge’e hoş geldiniz.' },
    { code: 'he', symbol: 'עב', namePt: 'Hebraico', dialectsLabel: 'TLV / JER / SEP', providerLabel: v.heIl, primaryDialect: 'he-IL', sampleText: 'שלום! ברוכים הבאים ל-FluentBridge.' },
    { code: 'nb', symbol: 'NB', namePt: 'Norueguês', dialectsLabel: 'OSL / BGO / TRD', providerLabel: v.nbNo, primaryDialect: 'nb-NO', sampleText: 'Hei! Velkommen til FluentBridge.' },
    { code: 'da', symbol: 'DA', namePt: 'Dinamarquês', dialectsLabel: 'CPH / AAR / ODE', providerLabel: v.daDk, primaryDialect: 'da-DK', sampleText: 'Hej! Velkommen til FluentBridge.' },
    { code: 'pt', symbol: 'PT', namePt: 'Português (PLE)', dialectsLabel: 'SP / RJ / NE / PT', providerLabel: v.ptBr, primaryDialect: 'pt-BR-SP', sampleText: 'Olá! Bem-vindo ao FluentBridge.' },
  ];
}

const CONTRACTION_EXPANSIONS: Record<string, string[]> = {
  "i'm": ['i', 'am'],
  "i'd": ['i', 'would'],
  "i'll": ['i', 'will'],
  "i've": ['i', 'have'],
  "you're": ['you', 'are'],
  "we're": ['we', 'are'],
  "they're": ['they', 'are'],
  "it's": ['it', 'is'],
  "that's": ['that', 'is'],
  "don't": ['do', 'not'],
  "doesn't": ['does', 'not'],
  "didn't": ['did', 'not'],
  "can't": ['cannot', 'can', 'not'],
  "won't": ['will', 'not'],
  "wouldn't": ['would', 'not'],
  "couldn't": ['could', 'not'],
  "isn't": ['is', 'not'],
  "aren't": ['are', 'not'],
};

function cleanToken(raw: string): string {
  return raw
    .normalize('NFD')
    .replace(/[\u0300-\u036f\u0591-\u05c7\u064B-\u065F\u0670\u0640]/g, '')
    .normalize('NFC')
    .toLowerCase()
    .replace(/[’‘]/g, "'")
    .replace(/[^\p{L}\p{N}']/gu, '');
}

const CJK_SCRIPT_REGEX = /[\u3040-\u30ff\u3400-\u9fff]/;

function expandTokens(sentence: string): string[] {
  if (CJK_SCRIPT_REGEX.test(sentence)) {
    const chars = Array.from(cleanToken(sentence).replace(/'/g, ''));
    return chars;
  }
  const rawTokens = sentence.split(/\s+/).map(cleanToken).filter(Boolean);
  const expanded: string[] = [];
  for (const token of rawTokens) {
    const mapped = CONTRACTION_EXPANSIONS[token];
    if (mapped) {
      expanded.push(...mapped);
    } else {
      expanded.push(token.replace(/'/g, ''));
    }
  }
  return expanded;
}

export function evaluatePronunciation(
  target: string,
  spoken: string,
): { score: number; words: { word: string; matched: boolean }[] } {
  const isCjk = CJK_SCRIPT_REGEX.test(target);
  const displayWords = isCjk
    ? target
        .split(/\s+/)
        .flatMap((chunk) => {
          const cleanedChunk = cleanToken(chunk).replace(/'/g, '');
          return cleanedChunk ? [chunk] : [];
        })
    : target.split(/\s+/).filter(Boolean);

  const spokenExpanded = expandTokens(spoken);
  const spokenSet = new Set(spokenExpanded);

  if (isCjk && displayWords.length <= 2) {
    const targetChars = Array.from(cleanToken(target).replace(/'/g, ''));
    let charHits = 0;
    const charWords = targetChars.map((ch) => {
      const matched = spokenSet.has(ch);
      if (matched) charHits += 1;
      return { word: ch, matched };
    });
    const score =
      targetChars.length === 0
        ? 0
        : Math.round((charHits / targetChars.length) * 100);
    return { score, words: charWords };
  }

  let matchedCount = 0;
  const words = displayWords.map((rawWord) => {
    const cleaned = cleanToken(rawWord);
    if (isCjk) {
      const chars = Array.from(cleaned.replace(/'/g, ''));
      const matched = chars.length > 0 && chars.filter((c) => spokenSet.has(c)).length >= Math.ceil(chars.length * 0.6);
      if (matched) matchedCount += 1;
      return { word: rawWord, matched };
    }
    const expanded = CONTRACTION_EXPANSIONS[cleaned] ?? [cleaned.replace(/'/g, '')];
    const matched = expanded.every((part) => spokenSet.has(part));
    if (matched) matchedCount += 1;
    return { word: rawWord, matched };
  });

  const score =
    displayWords.length === 0
      ? 0
      : Math.round((matchedCount / displayWords.length) * 100);

  return { score, words };
}
