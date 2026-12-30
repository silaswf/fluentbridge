// @vitest-environment jsdom
/**
 * @file src/utils/__tests__/auditFixVoiceCalendar.test.ts
 * @description Regressões da auditoria v26.1.3: voz do professor persistível (URL assinada/data URL, nunca blob:) e GET /api/google-meet/events listando sem criar evento.
 */
import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  isPersistableAudioUrl,
  pickPersistableAudioUrl,
  uploadSpeakingAudioToCloud,
} from '../cloudAudioStorage';
import * as supabaseAuth from '../supabaseAuth';
// @ts-expect-error Worker route JS module without .d.ts
import { handleGoogleMeetRequest } from '../../../cloudflare-worker/routes/googleMeet.js';

const CLOUD = {
  supabaseUrl: 'https://supa.test',
  supabaseAnonKey: 'anon-test',
  geminiApiKey: '',
};

function mockStorage(bucket: Record<string, unknown>) {
  vi.spyOn(supabaseAuth, 'getSupabaseClient').mockReturnValue({
    auth: { getUser: async () => ({ data: { user: { id: 'teacher-uid' } } }) },
    storage: { from: () => bucket },
  } as never);
}

afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

describe('auditoria item 3 — voz do professor', () => {
  it('upload com sucesso devolve audioPath + URL assinada persistível (bucket privado)', async () => {
    const upload = vi.fn().mockResolvedValue({ error: null });
    const createSignedUrl = vi.fn().mockResolvedValue({
      data: { signedUrl: 'https://supa.test/storage/v1/object/sign/fb-audio/x?token=t' },
      error: null,
    });
    mockStorage({ upload, createSignedUrl });

    const blob = new Blob([new Uint8Array([1, 2, 3])], { type: 'audio/webm' });
    const res = await uploadSpeakingAudioToCloud(blob, 'teacher-note-sub-1', CLOUD);

    expect(res.audioPath).toBe('teacher-uid/speaking/teacher-note-sub-1.webm');
    expect(res.audioUrl).toContain('/object/sign/fb-audio/');
    expect(createSignedUrl).toHaveBeenCalledWith(res.audioPath, expect.any(Number));
    expect(pickPersistableAudioUrl(res)).toBe(res.audioUrl);
  });

  it('falha ao assinar cai para data URL persistível, nunca blob:', async () => {
    mockStorage({
      upload: vi.fn().mockResolvedValue({ error: null }),
      createSignedUrl: vi.fn().mockResolvedValue({ data: null, error: { message: 'no' } }),
    });
    const blob = new Blob([new Uint8Array([1, 2, 3])], { type: 'audio/webm' });
    const res = await uploadSpeakingAudioToCloud(blob, 'teacher-note-sub-2', CLOUD);
    expect(res.audioDataUrl).toMatch(/^data:/);
    expect(pickPersistableAudioUrl(res)).toBe(res.audioDataUrl);
  });

  it('upload falho com áudio grande não devolve referência persistível', async () => {
    mockStorage({
      upload: vi.fn().mockResolvedValue({ error: { message: 'boom' } }),
      createSignedUrl: vi.fn(),
    });
    const blob = new Blob([new Uint8Array(600_001)], { type: 'audio/webm' });
    const res = await uploadSpeakingAudioToCloud(blob, 'teacher-note-sub-3', CLOUD);
    expect(pickPersistableAudioUrl(res)).toBeNull();
  });

  it('isPersistableAudioUrl rejeita blob: e vazio', () => {
    expect(isPersistableAudioUrl('blob:https://app.test/abc')).toBe(false);
    expect(isPersistableAudioUrl('')).toBe(false);
    expect(isPersistableAudioUrl(null)).toBe(false);
    expect(isPersistableAudioUrl('https://supa.test/sign/x')).toBe(true);
    expect(isPersistableAudioUrl('data:audio/webm;base64,AAA')).toBe(true);
    expect(pickPersistableAudioUrl({ audioPath: 'uid/speaking/x.webm' })).toBeNull();
  });
});

describe('auditoria item 5 — Google Calendar GET lista, não cria', () => {
  const authDeps = {
    verifySupabaseJwt: vi.fn().mockResolvedValue({
      authenticated: true,
      userId: 'uid-teacher',
      email: 'prof@escola.com',
      role: 'teacher',
    }),
  };

  it('GET /events lista eventos futuros via GET na Calendar API (sem POST/criação)', async () => {
    const fetchMock = vi.fn(async (url: RequestInfo | URL, init?: RequestInit) => {
      const u = String(url);
      if (u.includes('oauth2.googleapis.com/token')) {
        return new Response(
          JSON.stringify({ access_token: 'svc-token', expires_in: 3600 }),
          { status: 200 },
        );
      }
      if (u.includes('googleapis.com/calendar/v3/calendars/primary/events')) {
        expect(init?.method ?? 'GET').toBe('GET');
        expect(u).toContain('singleEvents=true');
        expect(u).toContain('orderBy=startTime');
        return new Response(
          JSON.stringify({
            items: [
              {
                id: 'evt-1',
                summary: 'Aula VIP',
                start: { dateTime: '2026-12-24T19:00:00-03:00' },
                hangoutLink: 'https://meet.google.com/abc-defg-hij',
                htmlLink: 'https://calendar.google.com/event?eid=1',
              },
              { id: 'evt-2', summary: 'Feriado', start: { date: '2026-12-25' } },
            ],
          }),
          { status: 200 },
        );
      }
      return new Response('{}', { status: 404 });
    });
    vi.stubGlobal('fetch', fetchMock);

    const res = await handleGoogleMeetRequest(
      new Request('https://worker.test/api/google-meet/events'),
      {
        GOOGLE_CLIENT_ID: 'client-123',
        GOOGLE_CLIENT_SECRET: 'secret-123',
        GOOGLE_REFRESH_TOKEN: 'refresh-123',
      },
      '/api/google-meet/events',
      authDeps,
    );
    expect(res.status).toBe(200);
    const json = await res.json();
    expect(json.ok).toBe(true);
    expect(json.connected).toBe(true);
    expect(json.events).toHaveLength(2);
    expect(json.events[0]).toMatchObject({
      id: 'evt-1',
      summary: 'Aula VIP',
      start: '2026-12-24T19:00:00-03:00',
      meetUrl: 'https://meet.google.com/abc-defg-hij',
    });
    expect(json.events[1].start).toBe('2026-12-25');
    const calendarCalls = fetchMock.mock.calls.filter(([u]) =>
      String(u).includes('googleapis.com/calendar'),
    );
    expect(calendarCalls).toHaveLength(1);
    expect(calendarCalls[0][1]?.method ?? 'GET').toBe('GET');
  });

  it('GET /events sem conta conectada responde ok + connected:false + lista vazia', async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal('fetch', fetchMock);
    const res = await handleGoogleMeetRequest(
      new Request('https://worker.test/api/google-meet/events'),
      {},
      '/api/google-meet/events',
      authDeps,
    );
    expect(res.status).toBe(200);
    const json = await res.json();
    expect(json).toMatchObject({ ok: true, connected: false, events: [] });
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('GET /events sem autenticação é 401 e DELETE continua 405', async () => {
    const unauth = {
      verifySupabaseJwt: vi.fn().mockResolvedValue({ authenticated: false }),
    };
    const res401 = await handleGoogleMeetRequest(
      new Request('https://worker.test/api/google-meet/events'),
      {},
      '/api/google-meet/events',
      unauth,
    );
    expect(res401.status).toBe(401);

    const res405 = await handleGoogleMeetRequest(
      new Request('https://worker.test/api/google-meet/events', { method: 'DELETE' }),
      {},
      '/api/google-meet/events',
      authDeps,
    );
    expect(res405.status).toBe(405);
  });
});
