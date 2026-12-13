/**
 * @file src/utils/__tests__/aiTutorAuthRetry.test.ts
 * @description Regression tests for Gemini streaming authentication renewal and duplicate-prevention.
 * @exports
 */
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { CLOUD_GEMINI_PROXY_TOKEN } from '../../config/appConfig';
import type { AITutorScenario } from '../../types/learning';
import { generateDynamicUnitScenario, generateTutorReply } from '../aiTutorEngine';
import type { UnitRoleplayAngle } from '../../data/tutorScenarios';

const scenario = {
  id: 'auth-retry',
  languageCode: 'en',
  level: 'A1',
  titlePt: 'Saudações',
  titleEn: 'Greetings',
  personaName: 'Alex',
  personaRole: 'Friend',
  settingPt: 'Meeting',
  openingEn: 'Hello',
  openingPt: 'Olá',
  goalsPt: ['Greet'],
  initialSuggestions: ['Hello'],
} as unknown as AITutorScenario;

describe('Gemini streaming auth retry', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it('retries once after a server 401 only when forced session renewal returns a token', async () => {
    const cloudSync = await import('../cloudSync');
    const supabase = await import('../supabaseAuth');
    const tokenSpy = vi
      .spyOn(supabase, 'getSupabaseAccessToken')
      .mockResolvedValueOnce('current-token')
      .mockResolvedValueOnce('renewed-token')
      .mockResolvedValueOnce('renewed-token');
    vi.spyOn(cloudSync, 'getSupabaseAccessToken').mockImplementation((...args) =>
      supabase.getSupabaseAccessToken(...args),
    );
    const calls: Array<{ headers: Headers }> = [];
    vi.spyOn(globalThis, 'fetch').mockImplementation(async (_input, init) => {
      calls.push({ headers: new Headers(init?.headers) });
      if (calls.length === 1) return new Response('unauthorized', { status: 401 });
      return new Response(
        JSON.stringify({
          candidates: [
            { content: { parts: [{ text: JSON.stringify({ replyEn: 'Hello again', replyPt: 'Olá de novo' }) }] } },
          ],
        }),
        { status: 200, headers: { 'Content-Type': 'application/json' } },
      );
    });

    const result = await generateTutorReply({
      scenario,
      history: [],
      userText: 'Hi',
      geminiApiKey: CLOUD_GEMINI_PROXY_TOKEN,
      onPartialReply: () => undefined,
    });

    expect(calls).toHaveLength(2);
    expect(calls[0].headers.get('Authorization')).toBe('Bearer current-token');
    expect(calls[1].headers.get('Authorization')).toBe('Bearer renewed-token');
    expect(result.replyEn).toBe('Hello again');
    expect(tokenSpy).toHaveBeenNthCalledWith(2, true);
    expect(tokenSpy).toHaveBeenCalledTimes(3);
  });

  it('does not repeat a server 401 when renewal fails', async () => {
    const cloudSync = await import('../cloudSync');
    const supabase = await import('../supabaseAuth');
    const tokenSpy = vi
      .spyOn(supabase, 'getSupabaseAccessToken')
      .mockResolvedValueOnce('expired-token')
      .mockResolvedValueOnce(null);
    vi.spyOn(cloudSync, 'getSupabaseAccessToken').mockImplementation((...args) =>
      tokenSpy(...args),
    );
    const fetchSpy = vi
      .spyOn(globalThis, 'fetch')
      .mockResolvedValue(new Response('unauthorized', { status: 401 }));

    await generateTutorReply({
      scenario,
      history: [],
      userText: 'Hi',
      geminiApiKey: CLOUD_GEMINI_PROXY_TOKEN,
      onPartialReply: () => undefined,
    });

    expect(fetchSpy).toHaveBeenCalledTimes(1);
  });

  it('does not trigger auth retry for non-401 failures', async () => {
    const cloudSync = await import('../cloudSync');
    const supabase = await import('../supabaseAuth');
    const tokenSpy = vi
      .spyOn(supabase, 'getSupabaseAccessToken')
      .mockResolvedValue('current-token');
    vi.spyOn(cloudSync, 'getSupabaseAccessToken').mockImplementation((...args) =>
      tokenSpy(...args),
    );
    const fetchSpy = vi
      .spyOn(globalThis, 'fetch')
      .mockResolvedValue(new Response('bad request', { status: 400 }));

    await generateTutorReply({
      scenario,
      history: [],
      userText: 'Hi',
      geminiApiKey: CLOUD_GEMINI_PROXY_TOKEN,
      onPartialReply: () => undefined,
    });

    // Non-401 preserves the existing one fallback attempt, but never forces session renewal.
    expect(tokenSpy).not.toHaveBeenCalledWith(true);
    expect(fetchSpy).toHaveBeenCalledTimes(2);
  });

  it('applies renewal + one retry to shared callGeminiJson Gemini features', async () => {
    const cloudSync = await import('../cloudSync');
    const supabase = await import('../supabaseAuth');
    const tokenSpy = vi
      .spyOn(supabase, 'getSupabaseAccessToken')
      .mockResolvedValueOnce('current-token')
      .mockResolvedValueOnce('renewed-token')
      .mockResolvedValueOnce('renewed-token');
    vi.spyOn(cloudSync, 'getSupabaseAccessToken').mockImplementation((...args) =>
      tokenSpy(...args),
    );
    const calls: Array<{ headers: Headers }> = [];
    vi.spyOn(globalThis, 'fetch').mockImplementation(async (_input, init) => {
      calls.push({ headers: new Headers(init?.headers) });
      if (calls.length === 1) return new Response('unauthorized', { status: 401 });
      return new Response(
        JSON.stringify({
          candidates: [{ content: { parts: [{ text: JSON.stringify({ titlePt: 'Cenário', openingEn: 'Hello' }) }] } }],
        }),
        { status: 200, headers: { 'Content-Type': 'application/json' } },
      );
    });
    const topic = {
      id: 'topic',
      titlePt: 'Saudações',
      titleEn: 'Greetings',
      subtitle: '',
      topicTipsSummary: [],
      steps: [],
      level: 'A1',
      languageCode: 'en',
    } as unknown as Parameters<typeof generateDynamicUnitScenario>[0];
    const angle: UnitRoleplayAngle = {
      id: 'angle',
      labelPt: 'A',
      labelEn: 'A',
      descriptionPt: 'A',
      promptDirective: 'A',
    };

    const result = await generateDynamicUnitScenario(topic, angle, CLOUD_GEMINI_PROXY_TOKEN);

    expect(result.usedGemini).toBe(true);
    expect(calls).toHaveLength(2);
    expect(calls[0].headers.get('Authorization')).toBe('Bearer current-token');
    expect(calls[1].headers.get('Authorization')).toBe('Bearer renewed-token');
    expect(tokenSpy).toHaveBeenNthCalledWith(2, true, 'current-token');
    expect(tokenSpy).toHaveBeenCalledTimes(2);
  });

  it('applies renewal + one retry to Worker fallback when useCloudProxy=false', async () => {
    const cloudSync = await import('../cloudSync');
    const supabase = await import('../supabaseAuth');
    const tokenSpy = vi
      .spyOn(supabase, 'getSupabaseAccessToken')
      .mockResolvedValueOnce('current-token')
      .mockResolvedValueOnce('renewed-token')
      .mockResolvedValueOnce('renewed-token');
    vi.spyOn(cloudSync, 'getSupabaseAccessToken').mockImplementation((...args) =>
      tokenSpy(...args),
    );
    const workerCalls: Array<{ headers: Headers }> = [];
    vi.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
      const url = String(input);
      if (url.includes('generativelanguage.googleapis.com')) return new Response('direct failed', { status: 500 });
      workerCalls.push({ headers: new Headers(init?.headers) });
      if (workerCalls.length === 1) return new Response('unauthorized', { status: 401 });
      return new Response(
        JSON.stringify({ candidates: [{ content: { parts: [{ text: JSON.stringify({ titlePt: 'Cenário', openingEn: 'Hello' }) }] } }] }),
        { status: 200, headers: { 'Content-Type': 'application/json' } },
      );
    });
    const topic = {
      id: 'topic',
      titlePt: 'Saudações',
      titleEn: 'Greetings',
      subtitle: '',
      topicTipsSummary: [],
      steps: [],
      level: 'A1',
      languageCode: 'en',
    } as unknown as Parameters<typeof generateDynamicUnitScenario>[0];
    const angle: UnitRoleplayAngle = { id: 'a', labelPt: 'A', labelEn: 'A', descriptionPt: 'A', promptDirective: 'A' };

    const result = await generateDynamicUnitScenario(topic, angle, 'sk-direct-key-1234567890');

    expect(result.usedGemini).toBe(true);
    expect(workerCalls).toHaveLength(2);
    expect(workerCalls[0].headers.get('Authorization')).toBe('Bearer current-token');
    expect(workerCalls[1].headers.get('Authorization')).toBe('Bearer renewed-token');
    expect(tokenSpy).toHaveBeenCalledWith(true, 'current-token');
  });
});
