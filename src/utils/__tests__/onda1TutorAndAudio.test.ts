/**
 * @file src/utils/__tests__/onda1TutorAndAudio.test.ts
 * @description Testes da Onda 1 (Blocos 1C e 1F): IA-NEW-01 (/api/gemini-tutor allowlist/teto/timeout), IA-NEW-02 (memória episódica/mastery/erros no prompt V2), IA-NEW-03 (missionEvaluations por índice), IA-NEW-05 (containsWord), AUD-NEW-02/03/04.
 */
import { afterEach, describe, expect, it, vi } from 'vitest';
// @ts-expect-error Worker route JS module without .d.ts
import { handleGeminiTutorRequest } from '../../../cloudflare-worker/routes/gemini.js';
import { REGIONAL_ACCENTS_BY_LANGUAGE } from '../../data/regionalAccents';
import { resolveBcp47ForLocale } from '../speechAudioCache';
import { containsWord } from '../tutor/tutorOfflineDrill';
import { buildTutorPrompt } from '../tutor/tutorPromptBuilder';

afterEach(() => {
  vi.restoreAllMocks();
});

describe('Onda 1 — Tutor IA & Audio/TTS', () => {
  it('IA-NEW-01 / SEG-NEW-10: /api/gemini-tutor aplica allowlist de modelo, teto 32KB, clamp maxOutputTokens e short-circuit 400/403', async () => {
    const env = { GEMINI_API_KEY: 'gk-test-only' };

    // Modelo fora da allowlist -> 400
    const badModelRes = await handleGeminiTutorRequest(
      new Request('https://w/api/gemini-tutor', {
        method: 'POST',
        body: JSON.stringify({ model: 'gemini-2.5-pro-unauthorized', contents: [{ role: 'user', parts: [{ text: 'hi' }] }] }),
      }),
      env,
    );
    expect(badModelRes.status).toBe(400);

    // Payload > 32KB -> 413
    const hugeRes = await handleGeminiTutorRequest(
      new Request('https://w/api/gemini-tutor', {
        method: 'POST',
        body: JSON.stringify({ contents: [{ role: 'user', parts: [{ text: 'a'.repeat(35000) }] }] }),
      }),
      env,
    );
    expect(hugeRes.status).toBe(413);

    // Clampa maxOutputTokens em 2048 e faz short-circuit em 403 (não tenta 2º modelo)
    let fetchCalls = 0;
    let sentMaxTokens = 0;
    vi.spyOn(globalThis, 'fetch').mockImplementation(async (_url, init) => {
      fetchCalls += 1;
      const body = JSON.parse(String(init?.body ?? '{}'));
      sentMaxTokens = body?.generationConfig?.maxOutputTokens ?? 0;
      return new Response('forbidden', { status: 403 });
    });

    const res403 = await handleGeminiTutorRequest(
      new Request('https://w/api/gemini-tutor', {
        method: 'POST',
        body: JSON.stringify({
          contents: [{ role: 'user', parts: [{ text: 'hello' }] }],
          generationConfig: { maxOutputTokens: 99999 },
        }),
      }),
      env,
    );
    expect(res403.status).toBe(403);
    expect(sentMaxTokens).toBe(2048);
    expect(fetchCalls).toBe(1);
  });

  it('IA-NEW-02 & IA-NEW-03: buildTutorPrompt injeta memória episódica, mastery fraco, erros recentes e missionEvaluations por goalIndex', () => {
    const prompt = buildTutorPrompt({
      languageCode: 'en',
      level: 'B1',
      scenario: {
        id: 'sc-1',
        titlePt: 'Café',
        titleEn: 'Cafe',
        level: 'B1',
        personaName: 'Alex',
        personaRole: 'Barista',
        settingPt: 'Pedindo café',
        goalsPt: ['Cumprimentar', 'Fazer pedido'],
        openingEn: 'Hi!',
        openingPt: 'Oi!',
        initialSuggestions: ['Hi!'],
      },
      learner: {
        weakWords: ['latte'],
        recentMistakes: [{ errorTag: 'unknown', expected: 'I would like', actual: 'I want to have' }],
        mastery: { 'en-articles': 0.25, 'en-greetings': 0.9 },
      },
      episodicSummary: '7d: recurrent article omission',
      pedagogicalMemory: 'Needs polite requests',
      turn: 2,
      immersion: false,
    });

    expect(prompt).toContain('Episodic Error Profile (7/30/90d): 7d: recurrent article omission');
    expect(prompt).toContain('Pedagogical Memory: Needs polite requests');
    expect(prompt).toContain('en-articles (25%)');
    expect(prompt).not.toContain('en-greetings');
    expect(prompt).toContain('I want to have');
    expect(prompt).toContain('"missionEvaluations"');
    expect(prompt).toContain('"goalIndex": 0');
  });

  it('IA-NEW-05: containsWord usa languageCode corretamente fora e dentro de CJK', () => {
    expect(containsWord('I have a big caterpillar', 'cat', 'en')).toBe(false);
    expect(containsWord('Hello world', 'hello', 'en')).toBe(true);
    expect(containsWord('私は猫が好きです', '猫', 'ja')).toBe(true);
    expect(containsWord('我喜欢学习中文', '学习', 'zh')).toBe(true);
  });

  it('AUD-NEW-02 & AUD-NEW-03: 65 sotaques catalogados e resolveBcp47ForLocale normaliza variantes customizadas', () => {
    expect(Object.values(REGIONAL_ACCENTS_BY_LANGUAGE).flat().length).toBe(65);
    expect(resolveBcp47ForLocale('pt-BR-RJ')).toBe('pt-BR');
    expect(resolveBcp47ForLocale('ja-KANSAI')).toBe('ja-JP');
    expect(resolveBcp47ForLocale('he-IL-JER')).toBe('he-IL');
  });
});
