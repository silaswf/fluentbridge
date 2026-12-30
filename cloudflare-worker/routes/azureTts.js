/**
 * @file cloudflare-worker/routes/azureTts.js
 * @description Tier 2A Neural TTS via Microsoft Azure AI Speech (F0 — 500k chars/mês grátis) cobrindo todos os 17 idiomas e 65 sotaques com escape XML/SSML, prosody rate nativo, fidelidade regional explícita, timeout AbortController e teto diário no R2.
 * @exports AZURE_NEURAL_VOICES, AZURE_DAILY_CHAR_LIMIT, AZURE_BASE_LANGUAGE_SUBVARIANTS, escapeXml, getAzureTier2Fidelity, resolveAzureVoice, synthesizeAzureNeuralTts
 */
import { consumeAzureTtsDailyChars, hasAzureTtsDailyQuota } from '../lib/quotas.js';

export const AZURE_DAILY_CHAR_LIMIT = 15_000;
const AZURE_TTS_TIMEOUT_MS = 6_000;
const AZURE_OUTPUT_FORMAT = 'audio-24khz-96kbitrate-mono-mp3';

export const AZURE_BASE_LANGUAGE_SUBVARIANTS = new Set([
  'en-gb-sct',
  'it-it-mil',
  'it-it-nap',
  'it-ch',
  'de-de-by',
  'ru-spb',
  'ru-kz',
  'ja-kansai',
  'ja-fuk',
  'zh-sg',
  'nl-sr',
  'af-cpt',
  'af-na',
  'sv-gbg',
  'sv-fi',
  'tr-tr-ank',
  'tr-cy',
  'he-il-jer',
  'he-il-sep',
  'nb-no-bgo',
  'nb-no-trd',
  'da-dk-aar',
  'da-dk-ode',
  'pt-br-rj',
  'pt-br-ne',
]);

export function getAzureTier2Fidelity(locale) {
  const lower = String(locale || '').trim().toLowerCase();
  return AZURE_BASE_LANGUAGE_SUBVARIANTS.has(lower) ? 'base_language_voice' : 'native_regional';
}

export const AZURE_NEURAL_VOICES = {
  'en-us': { xmlLang: 'en-US', f: 'en-US-JennyNeural', m: 'en-US-GuyNeural' },
  'en-gb': { xmlLang: 'en-GB', f: 'en-GB-SoniaNeural', m: 'en-GB-RyanNeural' },
  'en-gb-sct': { xmlLang: 'en-GB', f: 'en-GB-SoniaNeural', m: 'en-GB-RyanNeural' },
  'en-au': { xmlLang: 'en-AU', f: 'en-AU-NatashaNeural', m: 'en-AU-WilliamNeural' },
  'en-ca': { xmlLang: 'en-CA', f: 'en-CA-ClaraNeural', m: 'en-CA-LiamNeural' },
  'en-ie': { xmlLang: 'en-IE', f: 'en-IE-EmilyNeural', m: 'en-IE-ConnorNeural' },
  'en-in': { xmlLang: 'en-IN', f: 'en-IN-NeerjaNeural', m: 'en-IN-PrabhatNeural' },
  'en-za': { xmlLang: 'en-ZA', f: 'en-ZA-LeahNeural', m: 'en-ZA-LukeNeural' },
  'es-es': { xmlLang: 'es-ES', f: 'es-ES-ElviraNeural', m: 'es-ES-AlvaroNeural' },
  'es-mx': { xmlLang: 'es-MX', f: 'es-MX-DaliaNeural', m: 'es-MX-JorgeNeural' },
  'es-ar': { xmlLang: 'es-AR', f: 'es-AR-ElenaNeural', m: 'es-AR-TomasNeural' },
  'es-co': { xmlLang: 'es-CO', f: 'es-CO-SalomeNeural', m: 'es-CO-GonzaloNeural' },
  'es-cl': { xmlLang: 'es-CL', f: 'es-CL-CatalinaNeural', m: 'es-CL-LorenzoNeural' },
  'es-pr': { xmlLang: 'es-PR', f: 'es-PR-KarinaNeural', m: 'es-PR-VictorNeural' },
  'fr-fr': { xmlLang: 'fr-FR', f: 'fr-FR-DeniseNeural', m: 'fr-FR-HenriNeural' },
  'fr-ca': { xmlLang: 'fr-CA', f: 'fr-CA-SylvieNeural', m: 'fr-CA-JeanNeural' },
  'fr-be': { xmlLang: 'fr-BE', f: 'fr-BE-CharlineNeural', m: 'fr-BE-GerardNeural' },
  'fr-ch': { xmlLang: 'fr-CH', f: 'fr-CH-ArianeNeural', m: 'fr-CH-FabriceNeural' },
  'it-it': { xmlLang: 'it-IT', f: 'it-IT-ElsaNeural', m: 'it-IT-DiegoNeural' },
  'it-it-mil': { xmlLang: 'it-IT', f: 'it-IT-ElsaNeural', m: 'it-IT-DiegoNeural' },
  'it-it-nap': { xmlLang: 'it-IT', f: 'it-IT-ElsaNeural', m: 'it-IT-DiegoNeural' },
  'it-ch': { xmlLang: 'it-IT', f: 'it-IT-ElsaNeural', m: 'it-IT-DiegoNeural' },
  'de-de': { xmlLang: 'de-DE', f: 'de-DE-KatjaNeural', m: 'de-DE-ConradNeural' },
  'de-de-by': { xmlLang: 'de-DE', f: 'de-DE-KatjaNeural', m: 'de-DE-ConradNeural' },
  'de-at': { xmlLang: 'de-AT', f: 'de-AT-IngridNeural', m: 'de-AT-JonasNeural' },
  'de-ch': { xmlLang: 'de-CH', f: 'de-CH-LeniNeural', m: 'de-CH-JanNeural' },
  'ru-ru': { xmlLang: 'ru-RU', f: 'ru-RU-SvetlanaNeural', m: 'ru-RU-DmitryNeural' },
  'ru-spb': { xmlLang: 'ru-RU', f: 'ru-RU-SvetlanaNeural', m: 'ru-RU-DmitryNeural' },
  'ru-kz': { xmlLang: 'ru-RU', f: 'ru-RU-SvetlanaNeural', m: 'ru-RU-DmitryNeural' },
  'ja-jp': { xmlLang: 'ja-JP', f: 'ja-JP-NanamiNeural', m: 'ja-JP-KeitaNeural' },
  'ja-kansai': { xmlLang: 'ja-JP', f: 'ja-JP-NanamiNeural', m: 'ja-JP-KeitaNeural' },
  'ja-fuk': { xmlLang: 'ja-JP', f: 'ja-JP-NanamiNeural', m: 'ja-JP-KeitaNeural' },
  'zh-cn': { xmlLang: 'zh-CN', f: 'zh-CN-XiaoxiaoNeural', m: 'zh-CN-YunxiNeural' },
  'zh-sg': { xmlLang: 'zh-CN', f: 'zh-CN-XiaoxiaoNeural', m: 'zh-CN-YunxiNeural' },
  'zh-tw': { xmlLang: 'zh-TW', f: 'zh-TW-HsiaoChenNeural', m: 'zh-TW-YunJheNeural' },
  'ar-sa': { xmlLang: 'ar-SA', f: 'ar-SA-ZariyahNeural', m: 'ar-SA-HamedNeural' },
  'ar-eg': { xmlLang: 'ar-EG', f: 'ar-EG-SalmaNeural', m: 'ar-EG-ShakirNeural' },
  'ar-lb': { xmlLang: 'ar-LB', f: 'ar-LB-LaylaNeural', m: 'ar-LB-RamiNeural' },
  'ar-ma': { xmlLang: 'ar-MA', f: 'ar-MA-MounaNeural', m: 'ar-MA-JamalNeural' },
  'ar-ae': { xmlLang: 'ar-AE', f: 'ar-AE-FatimaNeural', m: 'ar-AE-HamdanNeural' },
  'nl-nl': { xmlLang: 'nl-NL', f: 'nl-NL-ColetteNeural', m: 'nl-NL-MaartenNeural' },
  'nl-sr': { xmlLang: 'nl-NL', f: 'nl-NL-ColetteNeural', m: 'nl-NL-MaartenNeural' },
  'nl-be': { xmlLang: 'nl-BE', f: 'nl-BE-DenaNeural', m: 'nl-BE-ArnaudNeural' },
  'af-za': { xmlLang: 'af-ZA', f: 'af-ZA-AdriNeural', m: 'af-ZA-WillemNeural' },
  'af-cpt': { xmlLang: 'af-ZA', f: 'af-ZA-AdriNeural', m: 'af-ZA-WillemNeural' },
  'af-na': { xmlLang: 'af-ZA', f: 'af-ZA-AdriNeural', m: 'af-ZA-WillemNeural' },
  'sv-se': { xmlLang: 'sv-SE', f: 'sv-SE-SofieNeural', m: 'sv-SE-MattiasNeural' },
  'sv-gbg': { xmlLang: 'sv-SE', f: 'sv-SE-SofieNeural', m: 'sv-SE-MattiasNeural' },
  'sv-fi': { xmlLang: 'sv-SE', f: 'sv-SE-SofieNeural', m: 'sv-SE-MattiasNeural' },
  'tr-tr': { xmlLang: 'tr-TR', f: 'tr-TR-EmelNeural', m: 'tr-TR-AhmetNeural' },
  'tr-tr-ank': { xmlLang: 'tr-TR', f: 'tr-TR-EmelNeural', m: 'tr-TR-AhmetNeural' },
  'tr-cy': { xmlLang: 'tr-TR', f: 'tr-TR-EmelNeural', m: 'tr-TR-AhmetNeural' },
  'he-il': { xmlLang: 'he-IL', f: 'he-IL-HilaNeural', m: 'he-IL-AvriNeural' },
  'he-il-jer': { xmlLang: 'he-IL', f: 'he-IL-HilaNeural', m: 'he-IL-AvriNeural' },
  'he-il-sep': { xmlLang: 'he-IL', f: 'he-IL-HilaNeural', m: 'he-IL-AvriNeural' },
  'nb-no': { xmlLang: 'nb-NO', f: 'nb-NO-PernilleNeural', m: 'nb-NO-FinnNeural' },
  'nb-no-bgo': { xmlLang: 'nb-NO', f: 'nb-NO-PernilleNeural', m: 'nb-NO-FinnNeural' },
  'nb-no-trd': { xmlLang: 'nb-NO', f: 'nb-NO-PernilleNeural', m: 'nb-NO-FinnNeural' },
  'da-dk': { xmlLang: 'da-DK', f: 'da-DK-ChristelNeural', m: 'da-DK-JeppeNeural' },
  'da-dk-aar': { xmlLang: 'da-DK', f: 'da-DK-ChristelNeural', m: 'da-DK-JeppeNeural' },
  'da-dk-ode': { xmlLang: 'da-DK', f: 'da-DK-ChristelNeural', m: 'da-DK-JeppeNeural' },
  'pt-br': { xmlLang: 'pt-BR', f: 'pt-BR-FranciscaNeural', m: 'pt-BR-AntonioNeural' },
  'pt-br-sp': { xmlLang: 'pt-BR', f: 'pt-BR-FranciscaNeural', m: 'pt-BR-AntonioNeural' },
  'pt-br-rj': { xmlLang: 'pt-BR', f: 'pt-BR-FranciscaNeural', m: 'pt-BR-AntonioNeural' },
  'pt-br-ne': { xmlLang: 'pt-BR', f: 'pt-BR-FranciscaNeural', m: 'pt-BR-AntonioNeural' },
  'pt-pt': { xmlLang: 'pt-PT', f: 'pt-PT-RaquelNeural', m: 'pt-PT-DuarteNeural' },
};

const BASE_LANG_DEFAULT = {
  en: 'en-us',
  es: 'es-es',
  fr: 'fr-fr',
  it: 'it-it',
  de: 'de-de',
  ru: 'ru-ru',
  ja: 'ja-jp',
  zh: 'zh-cn',
  ar: 'ar-sa',
  nl: 'nl-nl',
  af: 'af-za',
  sv: 'sv-se',
  tr: 'tr-tr',
  he: 'he-il',
  iw: 'he-il',
  nb: 'nb-no',
  no: 'nb-no',
  da: 'da-dk',
  pt: 'pt-br',
};

export function escapeXml(text) {
  return String(text || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export function resolveAzureVoice(locale, voiceGender = '') {
  const lower = String(locale || 'en-US').trim().toLowerCase();
  const base = lower.split('-')[0];
  const entry =
    AZURE_NEURAL_VOICES[lower] ||
    AZURE_NEURAL_VOICES[BASE_LANG_DEFAULT[base]] ||
    AZURE_NEURAL_VOICES['en-us'];
  const isMale = String(voiceGender || '').trim().toLowerCase() === 'male';
  return {
    xmlLang: entry.xmlLang,
    voiceName: isMale ? entry.m : entry.f,
  };
}

export async function synthesizeAzureNeuralTts(text, cfg, voiceGender, env, rate = 1) {
  const key = (env?.AZURE_SPEECH_KEY || '').trim();
  const region = (env?.AZURE_SPEECH_REGION || '').trim().toLowerCase();
  if (!key || !region || !/^[a-z0-9-]+$/.test(region)) return null;

  const cleanText = String(text || '').trim();
  if (!cleanText) return null;

  // AUD-P3-06: verifica cota antes da chamada externa e debita somente após sucesso (res.ok)
  const quotaCheck = await hasAzureTtsDailyQuota(env, cleanText.length, AZURE_DAILY_CHAR_LIMIT);
  if (!quotaCheck.allowed) return null;

  const locale = cfg?.locale || 'en-US';
  const { xmlLang, voiceName } = resolveAzureVoice(locale, voiceGender);
  const tier2Fidelity = getAzureTier2Fidelity(locale);

  const rawRate = Number(rate);
  const safeRate = Number.isFinite(rawRate) ? Math.max(0.75, Math.min(1.25, rawRate)) : 1;
  const applyNativeRate = Math.abs(safeRate - 1) >= 0.03;
  const ratePct = Math.round((safeRate - 1) * 100);
  const escaped = escapeXml(cleanText);
  const bodyContent = applyNativeRate
    ? `<prosody rate='${ratePct >= 0 ? '+' : ''}${ratePct}%'>${escaped}</prosody>`
    : escaped;

  const ssml = `<speak version='1.0' xml:lang='${xmlLang}'><voice name='${voiceName}'>${bodyContent}</voice></speak>`;
  const endpoint = `https://${region}.tts.speech.microsoft.com/cognitiveservices/v1`;

  const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
  const timer =
    controller !== null ? setTimeout(() => controller.abort(), AZURE_TTS_TIMEOUT_MS) : undefined;
  try {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Ocp-Apim-Subscription-Key': key,
        'Content-Type': 'application/ssml+xml',
        'X-Microsoft-OutputFormat': AZURE_OUTPUT_FORMAT,
        'User-Agent': 'FluentBridge-Worker',
      },
      body: ssml,
      ...(controller ? { signal: controller.signal } : {}),
    });
    // AUD-14: em 429 (20 TPS do Azure F0), retornar imediatamente sem retry bloqueante
    if (res.status === 429 || !res.ok) return null;
    const buf = await res.arrayBuffer();
    if (!buf || buf.byteLength <= 200) return null;
    await consumeAzureTtsDailyChars(env, cleanText.length, AZURE_DAILY_CHAR_LIMIT);
    return {
      buffer: buf,
      contentType: 'audio/mpeg',
      provider: `azure-neural-tts:${voiceName}`,
      model: 'azure-speech-neural',
      tier: 2,
      voiceName,
      tier2Fidelity,
      nativeRateApplied: applyNativeRate,
    };
  } catch {
    return null;
  } finally {
    if (timer !== undefined) clearTimeout(timer);
  }
}
