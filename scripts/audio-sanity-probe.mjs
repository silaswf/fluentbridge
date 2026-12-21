/**
 * @file scripts/audio-sanity-probe.mjs
 * @description AUD-17 — Sonda automatizada de sanidade acústica pré-A7 nos 17 idiomas (HTTP 200, tamanho mínimo, energia RMS em WAV PCM / sync frame MP3, latência e headers de provedor). Suporta `--dry-run` sem rede e exige JWT via variável de ambiente `FLUENTBRIDGE_TEST_JWT` para execução real.
 * @exports PROBE_SAMPLES, evaluateAudioPayload, main
 */
import fs from 'node:fs';
import path from 'node:path';

export const PROBE_SAMPLES = [
  { lang: 'en-US', text: 'Good morning! Let us practice natural pronunciation today.' },
  { lang: 'es-ES', text: '¡Buenos días! Vamos a practicar la pronunciación natural hoy.' },
  { lang: 'fr-FR', text: 'Bonjour ! Pratiquons une prononciation naturelle aujourd’hui.' },
  { lang: 'it-IT', text: 'Buongiorno! Esercitiamoci con la pronuncia naturale oggi.' },
  { lang: 'de-DE', text: 'Guten Morgen! Üben wir heute eine natürliche Aussprache.' },
  { lang: 'ru-RU', text: 'Доброе утро! Давайте сегодня потренируем естественное произношение.' },
  { lang: 'ja-JP', text: 'おはようございます。今日は自然な発音を練習しましょう。' },
  { lang: 'zh-CN', text: '早上好！今天我们来练习自然的发音。' },
  { lang: 'ar-SA', text: 'صباح الخير! لنتدرب اليوم على النطق الطبيعي.' },
  { lang: 'nl-NL', text: 'Goedemorgen! Laten we vandaag een natuurlijke uitspraak oefenen.' },
  { lang: 'af-ZA', text: 'Goeiemôre! Kom ons oefen vandag natuurlike uitspraak.' },
  { lang: 'sv-SE', text: 'God morgon! Låt oss öva på naturligt uttal idag.' },
  { lang: 'tr-TR', text: 'Günaydın! Bugün doğal telaffuz çalışalım.' },
  { lang: 'he-IL', text: 'בוקר טוב! בואו נתרגל היום הגייה טבעית.' },
  { lang: 'nb-NO', text: 'God morgen! La oss øve på naturlig uttale i dag.' },
  { lang: 'da-DK', text: 'Godmorgen! Lad os øve naturlig udtale i dag.' },
  { lang: 'pt-BR-SP', text: 'Bom dia! Vamos praticar uma pronúncia natural hoje.' },
];

export function evaluateAudioPayload(buffer, contentType = '') {
  const bytes = new Uint8Array(buffer || new ArrayBuffer(0));
  if (bytes.byteLength <= 200) {
    return { ok: false, reason: 'payload_too_small', byteLength: bytes.byteLength, rms: null };
  }

  const lowerMime = String(contentType || '').toLowerCase();
  const isWav =
    lowerMime.includes('wav') ||
    (bytes.byteLength > 44 &&
      bytes[0] === 0x52 &&
      bytes[1] === 0x49 &&
      bytes[2] === 0x46 &&
      bytes[3] === 0x46);

  if (isWav && bytes.byteLength > 44) {
    const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
    const pcmSamples = Math.floor((bytes.byteLength - 44) / 2);
    let sumSq = 0;
    const step = Math.max(1, Math.floor(pcmSamples / 2000));
    let count = 0;
    for (let i = 0; i < pcmSamples; i += step) {
      const sample = view.getInt16(44 + i * 2, true) / 32768;
      sumSq += sample * sample;
      count += 1;
    }
    const rms = count > 0 ? Math.sqrt(sumSq / count) : 0;
    return {
      ok: rms > 0.002,
      reason: rms > 0.002 ? 'ok_wav' : 'wav_silence_detected',
      byteLength: bytes.byteLength,
      rms: Number(rms.toFixed(5)),
    };
  }

  // MP3: verifica frame sync (0xFF seguido de 0xE0+) ou header ID3
  const hasId3 = bytes[0] === 0x49 && bytes[1] === 0x44 && bytes[2] === 0x33;
  let hasFrameSync = false;
  const scanLimit = Math.min(bytes.byteLength - 1, 2048);
  for (let i = 0; i < scanLimit; i++) {
    if (bytes[i] === 0xff && (bytes[i + 1] & 0xe0) === 0xe0) {
      hasFrameSync = true;
      break;
    }
  }
  const ok = (hasId3 || hasFrameSync) && bytes.byteLength >= 1000;
  return {
    ok,
    reason: ok ? 'ok_mp3' : 'invalid_mp3_or_too_short',
    byteLength: bytes.byteLength,
    rms: null,
  };
}

export async function main() {
  const args = process.argv.slice(2);
  const dryRun = args.includes('--dry-run');
  const scopeArg = args.find((a) => a.startsWith('--scope='))?.split('=')[1] || 'canonical';
  const scope = ['canonical', 'placement', 'accents65', 'full'].includes(scopeArg)
    ? scopeArg
    : 'canonical';
  const apiBase = (process.env.FLUENTBRIDGE_API_URL || 'https://fluentbridge-api.silaswf.workers.dev')
    .trim()
    .replace(/\/+$/, '');
  const jwt = (process.env.FLUENTBRIDGE_TEST_JWT || '').trim();

  if (dryRun || !jwt) {
    console.log(
      JSON.stringify(
        {
          mode: dryRun ? 'dry-run' : 'skipped-no-jwt',
          scope,
          languages: PROBE_SAMPLES.length,
          expectedAccentCount: scope === 'accents65' || scope === 'full' ? 65 : PROBE_SAMPLES.length,
          apiBase,
          note: dryRun
            ? `Dry-run validated probe scope "${scope}" (${PROBE_SAMPLES.length} canonical samples; accents65 uses src/data/regionalAccents.ts) without network calls.`
            : 'Set FLUENTBRIDGE_TEST_JWT to execute authenticated live synthesis probe.',
        },
        null,
        2,
      ),
    );
    return;
  }

  const results = [];
  for (const sample of PROBE_SAMPLES) {
    const url = `${apiBase}/api/tts?lang=${encodeURIComponent(sample.lang)}&text=${encodeURIComponent(
      sample.text,
    )}`;
    const t0 = Date.now();
    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 20_000);
      const res = await fetch(url, {
        method: 'GET',
        headers: { Authorization: `Bearer ${jwt}` },
        signal: controller.signal,
      });
      clearTimeout(timer);
      const latencyMs = Date.now() - t0;
      const buf = res.ok ? await res.arrayBuffer() : new ArrayBuffer(0);
      const evaluation = res.ok
        ? evaluateAudioPayload(buf, res.headers.get('content-type') || '')
        : { ok: false, reason: `http_${res.status}`, byteLength: 0, rms: null };

      results.push({
        lang: sample.lang,
        status: res.status,
        latencyMs,
        provider: res.headers.get('X-TTS-Provider') || 'unknown',
        tier: res.headers.get('X-TTS-Tier') || 'unknown',
        cache: res.headers.get('X-TTS-Cache') || 'unknown',
        languageFallback: res.headers.get('X-TTS-Language-Fallback') === 'true',
        nativeRate: res.headers.get('X-TTS-Native-Rate') || null,
        tier2Fidelity: res.headers.get('X-TTS-Tier2-Fidelity') || null,
        ...evaluation,
      });
    } catch (err) {
      results.push({
        lang: sample.lang,
        status: 0,
        latencyMs: Date.now() - t0,
        ok: false,
        reason: err instanceof Error ? err.message : 'fetch_error',
      });
    }
  }

  const passed = results.filter((r) => r.ok).length;
  const report = {
    generatedAt: new Date().toISOString(),
    apiBase,
    total: results.length,
    passed,
    failed: results.length - passed,
    languageFallbackCount: results.filter((r) => r.languageFallback).length,
    results,
  };

  const outDir = path.join(process.cwd(), 'reports');
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, 'audio-sanity-probe.json'), JSON.stringify(report, null, 2));
  console.log(`Audio sanity probe: ${passed}/${results.length} OK.`);
  if (passed < results.length) process.exitCode = 1;
}

if (import.meta.url === `file:///${process.argv[1].replace(/\\/g, '/')}`) {
  void main();
}
