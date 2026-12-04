/**
 * @file src/utils/__tests__/p2Cycle3PedagogyAndVoice.test.ts
 * @description Testes unitários dos motores P2 do Ciclo 3: Colocações (#43), Exame Oral Encadeado (#44), Espectrograma Fonêmico (#46), Ata Pós-Aula (#47) e Cliente Google Meet (#50).
 */
import { afterEach, describe, expect, it, vi } from 'vitest';
import type { Topic, VocabCard } from '../../types/learning';
import { buildCollocationsNotebook } from '../collocationsEngine';
import {
  createChainedOralSession,
  evaluateChainedOralSession,
  extractKeyConcepts,
  generateNextOralTurn,
} from '../chainedOralExamEngine';
import { analyzeSyllableEnvelopeAndPitch } from '../formantSpectrogram';
import { buildPostClassMinutes } from '../liveTranscriptEngine';
import {
  createGoogleMeetCalendarEvent,
  fetchGoogleMeetStatus,
  getGoogleMeetAuthUrl,
} from '../googleMeetClient';

describe('p2Cycle3PedagogyAndVoice (#43, #44, #46, #47, #50)', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  describe('#43 collocationsEngine', () => {
    it('returns curated entries for core languages and extracts multi-word expressions for all languages', () => {
      const enNotebook = buildCollocationsNotebook('en', [], []);
      expect(enNotebook.length).toBeGreaterThanOrEqual(4);
      expect(enNotebook.some((e) => e.source === 'curated')).toBe(true);

      for (const lang of ['es', 'fr', 'de', 'it', 'pt'] as const) {
        const list = buildCollocationsNotebook(lang, [], []);
        expect(list.length).toBeGreaterThanOrEqual(3);
      }

      const jaCards: VocabCard[] = [
        {
          id: 'vc-ja-1',
          topicId: 'top-ja-1',
          languageCode: 'ja',
          word: 'ki wo tsukeru',
          translation: 'tomar cuidado',
          ipa: 'ki o tsɯkeɾɯ',
          exampleEn: 'Michi de ki wo tsukete kudasai.',
          examplePt: 'Por favor, tome cuidado na rua.',
          category: 'collocation',
          strength: 'medium',
          reviewCount: 2,
        },
        {
          id: 'vc-ja-single',
          topicId: 'top-ja-1',
          languageCode: 'ja',
          word: 'neko',
          translation: 'gato',
          ipa: 'neko',
          exampleEn: 'Neko ga imasu.',
          examplePt: 'Há um gato.',
          category: 'noun',
          strength: 'mastered',
          reviewCount: 5,
        },
      ];

      const jaTopics: Topic[] = [
        {
          id: 'top-ja-1',
          languageCode: 'ja',
          titlePt: 'Rotina em Tóquio',
          titleEn: 'Tokyo Routine',
          subtitle: 'Dia a dia',
          level: 'A2',
          estimatedMinutes: 10,
          icon: '🇯🇵',
          color: '#ef4444',
          topicTipsSummary: [],
          steps: [
            {
              id: 'st-match-1',
              type: 'matching',
              promptPt: 'Associe',
              hintTip: 'Dica',
              pairs: [
                { id: 'p1', target: 'o genki desu ka', pt: 'tudo bem?' },
                { id: 'p2', target: 'mizu', pt: 'água' },
              ],
            },
          ],
        },
      ];

      const jaNotebook = buildCollocationsNotebook('ja', jaCards, jaTopics);
      const extractedJa = jaNotebook.filter((e) => e.source === 'extracted');
      expect(jaNotebook.some((e) => e.source === 'curated')).toBe(true);
      expect(extractedJa).toHaveLength(2);
      expect(extractedJa.map((e) => e.phrase)).toEqual([
        'ki wo tsukeru',
        'o genki desu ka',
      ]);
    });
  });

  describe('#44 chainedOralExamEngine', () => {
    it('extracts key concepts and chains Part 1 -> Part 2 -> Part 3 -> evaluation', () => {
      const concepts = extractKeyConcepts(
        'I enjoy photography and hiking in the mountains every weekend.'
      );
      expect(concepts).toContain('photography');
      expect(concepts).toContain('mountains');

      let session = createChainedOralSession('en', 'B1');
      expect(session.completed).toBe(false);
      expect(session.turns).toHaveLength(1);
      expect(session.turns[0].part).toBe(1);

      session = generateNextOralTurn(
        session,
        'I usually practice photography near the coastal mountains on weekends.'
      );
      expect(session.completed).toBe(false);
      expect(session.turns).toHaveLength(2);
      expect(session.turns[1].part).toBe(2);
      expect(session.turns[1].examinerPrompt.toLowerCase()).toContain('practice');

      session = generateNextOralTurn(
        session,
        'Last summer I photographed a dramatic sunrise over the ocean cliffs.'
      );
      expect(session.completed).toBe(false);
      expect(session.turns).toHaveLength(3);
      expect(session.turns[2].part).toBe(3);

      session = generateNextOralTurn(
        session,
        'Visual storytelling helps communities preserve cultural memory and inspire environmental awareness.'
      );
      expect(session.completed).toBe(true);
      expect(session.finalScore).toBeGreaterThan(0);
      expect(session.cefrEstimate).toBeDefined();
      expect(session.feedbackPt).toContain('/100');

      const evalResult = evaluateChainedOralSession(session);
      expect(evalResult.score).toBe(session.finalScore);
      expect(evalResult.strengthsPt.length).toBeGreaterThan(0);
    });
  });

  describe('#46 formantSpectrogram', () => {
    it('computes syllable envelope bars, alignment, and pitch scores', () => {
      const fullMatch = analyzeSyllableEnvelopeAndPitch(
        'Could you repeat that please?',
        'Could you repeat that please?',
        [0.8, 0.9, 0.75, 0.85, 0.95]
      );
      expect(fullMatch.bars.length).toBeGreaterThanOrEqual(4);
      expect(fullMatch.alignmentScore).toBeGreaterThanOrEqual(70);
      expect(fullMatch.pitchMatchScore).toBeGreaterThanOrEqual(70);

      const partialMatch = analyzeSyllableEnvelopeAndPitch(
        'Could you repeat that please?',
        'Could you'
      );
      expect(partialMatch.alignmentScore).toBeLessThan(fullMatch.alignmentScore);
      expect(partialMatch.coachingTipPt.length).toBeGreaterThan(10);
    });
  });

  describe('#47 liveTranscriptEngine', () => {
    it('builds structured post-class minutes with vocabulary and recurring errors', () => {
      const minutes = buildPostClassMinutes(
        [
          '[00:01] Teacher: Today we practiced "make up your mind" during negotiations.',
          '[00:05] Student: I need to take a decision before Friday.',
          '[00:06] Teacher: Correction: say "make a decision" instead of "take a decision".',
          '[00:10] Student: Thanks! I will remember "stakeholders" and "deadline".',
        ],
        'en',
        'Business Decisions'
      );

      expect(minutes.summaryPt).toContain('Business Decisions');
      expect(minutes.newVocabulary.some((v) => v.word === 'make up your mind')).toBe(true);
      expect(minutes.recurringErrors.length).toBe(1);
      expect(minutes.recurringErrors[0]).toContain('make a decision');
      expect(minutes.formattedMarkdown).toContain('# Ata da Aula: Business Decisions');
      expect(minutes.formattedMarkdown).toContain('## Vocabulário Novo');
      expect(minutes.formattedMarkdown).toContain('## Erros Recorrentes e Correções');
    });
  });

  describe('#50 googleMeetClient', () => {
    it('returns fallback object when offline or OAuth is not configured', async () => {
      vi.stubGlobal(
        'fetch',
        vi.fn().mockRejectedValue(new Error('Network offline'))
      );

      const statusOffline = await fetchGoogleMeetStatus('https://api.example.com');
      expect(statusOffline).toEqual({
        ok: false,
        fallbackRequired: true,
        quickMeetUrl: 'https://meet.google.com/new',
        reason: 'Network offline',
      });

      vi.stubGlobal(
        'fetch',
        vi.fn().mockResolvedValue({
          ok: true,
          json: async () => ({ configured: false }),
        })
      );

      const authNotConfigured = await getGoogleMeetAuthUrl('https://api.example.com');
      expect(authNotConfigured.ok).toBe(false);
      expect(authNotConfigured.fallbackRequired).toBe(true);
      if (!authNotConfigured.ok) {
        expect(authNotConfigured.quickMeetUrl).toBe('https://meet.google.com/new');
      }
    });

    it('returns parsed success payload when backend responds normally', async () => {
      const fetchMock = vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({
          eventId: 'evt-123',
          meetingUrl: 'https://meet.google.com/abc-defg-hij',
          calendarEventUrl: 'https://calendar.google.com/event?eid=123',
        }),
      });
      vi.stubGlobal('fetch', fetchMock);

      const created = await createGoogleMeetCalendarEvent(
        {
          summary: 'Aula VIP Inglês B2',
          startIso: '2026-12-02T14:00:00Z',
          endIso: '2026-12-02T15:00:00Z',
        },
        'https://api.example.com'
      );

      expect(fetchMock).toHaveBeenCalledWith(
        'https://api.example.com/api/google-meet/create-event',
        expect.objectContaining({ method: 'POST' })
      );
      expect(created.ok).toBe(true);
      if (created.ok) {
        expect(created.eventId).toBe('evt-123');
        expect(created.meetUrl).toBe('https://meet.google.com/abc-defg-hij');
        expect(created.htmlLink).toBe('https://calendar.google.com/event?eid=123');
        expect(created.fallbackRequired).toBe(false);
      }
    });

    it('v19.0.5 — status com OAuth por usuário (hasServiceRefreshToken=false) é reconhecido como conectado', async () => {
      // Regressão do Android: `false ?? true` resultava em `false` e escondia a conexão persistida.
      vi.stubGlobal(
        'fetch',
        vi.fn().mockResolvedValue({
          ok: true,
          json: async () => ({
            ok: true,
            configured: true,
            oauthConfigured: true,
            hasServiceRefreshToken: false,
            connected: true,
            email: 'prof.titular@gmail.com',
            googleEmail: 'prof.titular@gmail.com',
            accountEmail: 'prof@escola.com',
            mode: 'user_oauth_persisted',
          }),
        })
      );

      const status = await fetchGoogleMeetStatus('https://api.example.com', 'prof@escola.com');
      expect(status.ok).toBe(true);
      if (status.ok) {
        expect(status.connected).toBe(true);
        expect(status.email).toBe('prof.titular@gmail.com');
        expect(status.googleEmail).toBe('prof.titular@gmail.com');
        expect(status.accountEmail).toBe('prof@escola.com');
      }
    });
  });
});
