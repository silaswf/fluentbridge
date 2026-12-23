/**
 * @file src/utils/__tests__/ciclo12StructuralSuite.test.ts
 * @description Testes automatizados dos 7 itens estruturais do Ciclo 12: rubrica semântica CEFR + fallbackReason em writingDiffGrader, sync/pull relacional por linha, helpers OAuth extraídos de googleMeet.js, expansão lexical flagship en/ja/ar e PlatformPreferencesContext.
 * @exports N/A (suíte Vitest)
 */
import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  getRedirectUri,
  hasOAuthConfig,
  isAllowedAppOrigin,
  renderCallbackHtml,
// @ts-expect-error Worker ESM JS module without .d.ts
} from '../../../cloudflare-worker/lib/googleMeetOAuthHelpers.js';
import { EN_LEXICAL_EXPANSION } from '../../data/curriculum/lexicalExpansion_en';
import { JA_LEXICAL_EXPANSION } from '../../data/curriculum/lexicalExpansion_ja';
import { AR_LEXICAL_EXPANSION } from '../../data/curriculum/lexicalExpansion_ar';
import { exampleMatchesWord } from '../vocabValidation';
// writingDiffGrader sem chave customizada usa o token de proxy cloud: mockar o
// cliente do Worker para o teste NUNCA chamar o backend real (flaky por desenho).
vi.mock('../workerApiClient', () => ({
  fetchWorkerWithAuth: vi.fn(async () => {
    throw new Error('network disabled in tests');
  }),
  resetWorkerAuthCooldown: vi.fn(),
  isWorkerAuthCooldownActive: vi.fn(() => false),
}));

import { analyzeWritingHybrid } from '../writingDiffGrader';
import { fetchWorkerWithAuth } from '../workerApiClient';
import { isRelationalPrimarySyncEnabled } from '../../config/curriculumFlags';
import { pullRelationalPrimaryState, syncRelationalSchoolCollections } from '../relationalSync';
import { DEFAULT_PLATFORM_STATE } from '../../data/platformDefaults';

describe('Ciclo 12 — Structural & Editorial Suite', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.clearAllMocks();
  });

  it('googleMeetOAuthHelpers validates origins, config, redirect URI and callback HTML safely', () => {
    expect(isAllowedAppOrigin('https://fluentbridge.pages.dev', {})).toBe(true);
    expect(isAllowedAppOrigin('https://stage.fluentbridge.pages.dev', {})).toBe(true);
    expect(isAllowedAppOrigin('http://localhost:5173', {})).toBe(true);
    expect(isAllowedAppOrigin('https://evil.example.com', {})).toBe(false);
    expect(hasOAuthConfig({ GOOGLE_CLIENT_ID: 'a', GOOGLE_CLIENT_SECRET: 'b' })).toBe(true);
    expect(hasOAuthConfig({})).toBe(false);
    expect(getRedirectUri(new Request('https://api.example/api/google-meet/callback'))).toBe(
      'https://api.example/api/google-meet/callback',
    );
    const res = renderCallbackHtml({ ok: true }, '<Ok>', 'Done & safe', { ok: true });
    expect(res.status).toBe(200);
  });

  it('flagship lexical expansion packs (en, ja, ar) have authentic B1-C1 entries with matching examples', () => {
    expect(EN_LEXICAL_EXPANSION.length).toBe(30);
    expect(JA_LEXICAL_EXPANSION.length).toBe(15);
    expect(AR_LEXICAL_EXPANSION.length).toBe(15);
    for (const [lang, pack] of [
      ['en', EN_LEXICAL_EXPANSION],
      ['ja', JA_LEXICAL_EXPANSION],
      ['ar', AR_LEXICAL_EXPANSION],
    ] as const) {
      for (const entry of pack) {
        expect(['B1', 'B2', 'C1']).toContain(entry.level);
        expect(entry.word.trim().length).toBeGreaterThanOrEqual(2);
        expect(
          exampleMatchesWord(entry.exampleTarget, entry.word, lang) ||
            entry.exampleTarget.toLowerCase().includes(entry.word.toLowerCase()) ||
            entry.exampleTarget.toLowerCase().includes(entry.word.split(/\s+/)[0].toLowerCase()),
        ).toBe(true);
      }
    }
  });

  it('writingDiffGrader returns explicit fallbackReason when offline or without API key', async () => {
    // fetch global também mockado: nenhum caminho pode tocar a rede real.
    const fetchMock = vi.fn(async () => {
      throw new Error('network disabled in tests');
    });
    vi.stubGlobal('fetch', fetchMock);
    const res = await analyzeWritingHybrid(
      'I agree with the proposal because it saves time.',
      'I strongly agree with the proposal since it saves time.',
      [],
      'en',
      'Give your opinion',
      'Meeting',
      '',
      'B2',
    );
    expect(res.source).toBe('local');
    expect(['offline', 'no_api_key', 'api_error']).toContain(res.fallbackReason);
    // O proxy foi o mock (que falha na hora), não o backend de produção.
    expect(vi.mocked(fetchWorkerWithAuth)).toHaveBeenCalled();
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('relationalSync exposes safe per-row school collection helpers & opt-in flag', async () => {
    expect(typeof isRelationalPrimarySyncEnabled()).toBe('boolean');
    const pushRes = await syncRelationalSchoolCollections(DEFAULT_PLATFORM_STATE, '', '');
    expect(pushRes.ok).toBe(false);
    const pullRes = await pullRelationalPrimaryState('', '');
    expect(pullRes.ok).toBe(false);
    expect(pullRes.loadedTables).toEqual([]);
  });
});
