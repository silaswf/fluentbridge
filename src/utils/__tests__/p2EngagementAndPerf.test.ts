/**
 * @file src/utils/__tests__/p2EngagementAndPerf.test.ts
 * @description Testes unitários e de contrato para entregáveis P2: buildWeeklyRetrospective, audioDb LRU 150 MB, PomodoroFocusWidget, KeyboardShortcutsModal, SchoolNoticeBoard, AITutor missions e sanitização LGPD de telemetria.
 * @exports (test suite)
 */
// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest';
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { createElement } from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { DEFAULT_PLATFORM_STATE } from '../../data/platformDefaults';
import type { SchoolNotice, UserProfile } from '../../types/learning';
import {
  AUDIO_CACHE_MAX_BYTES,
  clearAudioCache,
  enforceAudioCacheLru,
  getAudioCacheStats,
  getAudioClip,
  saveAudioClip,
} from '../audioDb';
import { buildWeeklyRetrospective } from '../retrospectiveEngine';
import { sanitizeTelemetryText } from '../telemetry';
import { PomodoroFocusWidget } from '../../components/PomodoroFocusWidget';
import { KeyboardShortcutsModal } from '../../components/KeyboardShortcutsModal';
import { WeeklyRetrospectiveModal } from '../../components/WeeklyRetrospectiveModal';
import { SchoolNoticeBoard } from '../../components/SchoolNoticeBoard';
import { evaluateScenarioMissions } from '../../components/AITutor';

function makeStudent(overrides: Partial<UserProfile> = {}): UserProfile {
  const base = DEFAULT_PLATFORM_STATE.users[0];
  return {
    ...base,
    id: 'stu-p2-1',
    name: 'Mariana Costa',
    email: 'mariana@test.com',
    role: 'student',
    activeLanguage: 'en',
    xp: 900,
    weeklyXpByLanguage: { en: 320, es: 80 },
    completedTopicIds: ['en-a1-1', 'en-a1-2', 'en-a1-3', 'es-a1-1'],
    streakDays: 4,
    todayMinutes: 20,
    dailyGoalMinutes: 15,
    skillScores: { listening: 82, reading: 78, speaking: 54, writing: 71 },
    vocab: [
      {
        id: 'v1',
        topicId: 'en-a1-1',
        languageCode: 'en',
        word: 'board',
        translation: 'embarcar',
        ipa: '/bɔːrd/',
        exampleEn: 'Please board now.',
        examplePt: 'Por favor, embarque agora.',
        category: 'travel',
        strength: 'mastered',
        reviewCount: 4,
        repetitions: 4,
        intervalDays: 10,
      },
      {
        id: 'v2',
        topicId: 'en-a1-2',
        languageCode: 'en',
        word: 'receipt',
        translation: 'recibo',
        ipa: '/rɪˈsiːt/',
        exampleEn: 'Here is your receipt.',
        examplePt: 'Aqui está seu recibo.',
        category: 'shopping',
        strength: 'medium',
        reviewCount: 2,
        repetitions: 1,
        intervalDays: 3,
      },
    ],
    examAttempts: [
      {
        id: 'ex-1',
        examId: 'mock-1',
        examTypeId: 'toefl',
        languageCode: 'en',
        officialScoreLabel: '68%',
        rawPercent: 68,
        passed: true,
        sectionScores: { listening: 70, reading: 66 },
        completedAt: '2026-11-24T10:00:00Z',
      },
      {
        id: 'ex-2',
        examId: 'mock-2',
        examTypeId: 'toefl',
        languageCode: 'en',
        officialScoreLabel: '80%',
        rawPercent: 80,
        passed: true,
        sectionScores: { listening: 82, reading: 78 },
        completedAt: '2026-11-28T10:00:00Z',
      },
    ],
    ...overrides,
  };
}

describe('P2 Engagement & Performance Deliverables', () => {
  afterEach(() => {
    cleanup();
    vi.useRealTimers();
  });

  describe('buildWeeklyRetrospective & WeeklyRetrospectiveModal', () => {
    it('computes XP, completed units, vocab stats, studied minutes, exam trend and next-week focus', () => {
      const user = makeStudent();
      const retro = buildWeeklyRetrospective(user, 'en');

      expect(retro.weeklyXp).toBe(320);
      expect(retro.completedUnits).toBe(3);
      expect(retro.masteredVocab).toBe(1);
      expect(retro.reviewedVocab).toBe(2);
      expect(retro.studiedMinutes).toBeGreaterThanOrEqual(65);
      expect(retro.mockExamCount).toBe(2);
      expect(retro.mockExamAverage).toBe(74);
      expect(retro.mockExamTrend).toBe('up');
      expect(retro.weakestSkill).toBe('speaking');
      expect(retro.nextWeekFocusTitle).toContain('Speaking');
    });

    it('renders WeeklyRetrospectiveModal with retrospective cards when open', () => {
      const user = makeStudent();
      const onClose = vi.fn();
      render(
        createElement(WeeklyRetrospectiveModal, {
          isOpen: true,
          onClose,
          user,
          languageCode: 'en',
        }),
      );

      const modal = screen.getByTestId('weekly-retrospective-modal');
      expect(modal).toBeInTheDocument();
      expect(modal).toHaveTextContent('Retrospectiva da Semana');
      expect(modal).toHaveTextContent('320');
      expect(modal).toHaveTextContent('74%');
    });
  });

  describe('audioDb 150 MB LRU Cache', () => {
    beforeEach(async () => {
      await clearAudioCache();
    });

    it('tracks byte sizes and evicts least-recently-used clips when exceeding maxBytes', async () => {
      expect(AUDIO_CACHE_MAX_BYTES).toBe(150 * 1024 * 1024);

      const blobA = new Blob([new Uint8Array(600)]);
      const blobB = new Blob([new Uint8Array(600)]);
      const blobC = new Blob([new Uint8Array(600)]);

      await saveAudioClip('clip-a', blobA);
      await saveAudioClip('clip-b', blobB);
      // Touch clip-a so clip-b becomes the least recently accessed
      await getAudioClip('clip-a');
      await saveAudioClip('clip-c', blobC);

      const statsBefore = await getAudioCacheStats();
      expect(statsBefore.clipCount).toBe(3);
      expect(statsBefore.totalBytes).toBe(1800);

      const eviction = await enforceAudioCacheLru(1200);
      expect(eviction.evictedIds).toEqual(['clip-b']);
      expect(eviction.clipCount).toBe(2);
      expect(eviction.totalBytes).toBe(1200);

      expect(await getAudioClip('clip-b')).toBeNull();
      expect(await getAudioClip('clip-a')).not.toBeNull();
      expect(await getAudioClip('clip-c')).not.toBeNull();
    });
  });

  describe('PomodoroFocusWidget', () => {
    it('supports 15/25 min presets, play/pause/reset and completion toast', () => {
      vi.useFakeTimers();
      const onComplete = vi.fn();
      render(createElement(PomodoroFocusWidget, { onComplete }));

      const widget = screen.getByTestId('pomodoro-widget');
      expect(widget).toBeInTheDocument();
      // UX-15: widget inicia recolhido (<=36px); expandir para acessar controles
      fireEvent.click(screen.getByTestId('pomodoro-expand-btn'));
      expect(screen.getByTestId('pomodoro-display')).toHaveTextContent('25:00');

      fireEvent.click(screen.getByTestId('pomodoro-preset-15'));
      expect(screen.getByTestId('pomodoro-display')).toHaveTextContent('15:00');

      fireEvent.click(screen.getByTestId('pomodoro-toggle'));
      act(() => {
        vi.advanceTimersByTime(1000);
      });
      expect(screen.getByTestId('pomodoro-display')).toHaveTextContent('14:59');

      fireEvent.click(screen.getByTestId('pomodoro-reset'));
      expect(screen.getByTestId('pomodoro-display')).toHaveTextContent('15:00');

      fireEvent.click(screen.getByTestId('pomodoro-toggle'));
      act(() => {
        vi.advanceTimersByTime(15 * 60 * 1000);
      });
      expect(screen.getByTestId('pomodoro-complete-toast')).toBeInTheDocument();
      expect(onComplete).toHaveBeenCalledWith(15);
    });
  });

  describe('KeyboardShortcutsModal', () => {
    it('renders accessible dialog with all universal shortcuts and closes on Escape', () => {
      const onClose = vi.fn();
      render(createElement(KeyboardShortcutsModal, { isOpen: true, onClose }));

      const dialog = screen.getByTestId('keyboard-shortcuts-modal');
      expect(dialog).toHaveAttribute('role', 'dialog');
      expect(dialog).toHaveTextContent('Space');
      expect(dialog).toHaveTextContent('1–4');
      expect(dialog).toHaveTextContent('R');
      expect(dialog).toHaveTextContent('Enter');
      expect(dialog).toHaveTextContent('Esc');
      expect(dialog).toHaveTextContent('?');

      fireEvent.keyDown(window, { key: 'Escape' });
      expect(onClose).toHaveBeenCalledTimes(1);
    });
  });

  describe('SchoolNoticeBoard', () => {
    const notices: SchoolNotice[] = [
      {
        id: 'n-1',
        schoolId: 'school-a',
        authorName: 'Prof. Carla',
        title: 'Simulado Mensal',
        body: 'Sexta às 14h.',
        pinned: false,
        createdAt: '2026-11-28T10:00:00Z',
      },
      {
        id: 'n-2',
        schoolId: 'school-a',
        authorName: 'Coordenação',
        title: 'Aviso Importante',
        body: 'Tragam fones.',
        pinned: true,
        createdAt: '2026-11-20T10:00:00Z',
      },
      {
        id: 'n-3',
        schoolId: 'school-b',
        authorName: 'Outra Escola',
        title: 'Segredo Escola B',
        body: 'Não deve aparecer na Escola A.',
        pinned: true,
        createdAt: '2026-11-29T10:00:00Z',
      },
    ];

    it('filters strictly by schoolId, orders pinned first, and supports manage actions', () => {
      const onCreate = vi.fn();
      const onDelete = vi.fn();

      render(
        createElement(SchoolNoticeBoard, {
          schoolId: 'school-a',
          notices,
          canManage: true,
          authorName: 'Prof. Silas',
          onCreateNotice: onCreate,
          onDeleteNotice: onDelete,
        }),
      );

      const board = screen.getByTestId('school-notice-board');
      expect(board).toHaveTextContent('Aviso Importante');
      expect(board).toHaveTextContent('Simulado Mensal');
      expect(board).not.toHaveTextContent('Segredo Escola B');

      const items = screen.getAllByTestId(/^school-notice-item-/);
      expect(items[0]).toHaveAttribute('data-testid', 'school-notice-item-n-2');
      expect(items[1]).toHaveAttribute('data-testid', 'school-notice-item-n-1');

      fireEvent.change(screen.getByLabelText('Título do comunicado'), {
        target: { value: 'Plantão de Dúvidas' },
      });
      fireEvent.change(screen.getByLabelText('Mensagem do comunicado'), {
        target: { value: 'Hoje às 18h no laboratório.' },
      });
      fireEvent.click(screen.getByText('Publicar aviso'));

      expect(onCreate).toHaveBeenCalledWith({
        schoolId: 'school-a',
        authorName: 'Prof. Silas',
        title: 'Plantão de Dúvidas',
        body: 'Hoje às 18h no laboratório.',
        pinned: false,
      });

      fireEvent.click(screen.getByLabelText('Remover aviso Simulado Mensal'));
      expect(onDelete).toHaveBeenCalledWith('n-1');
    });
  });

  describe('AITutor Mission Evaluator & LGPD Telemetry Sanitizer', () => {
    it('detects completed scenario goals from learner messages', () => {
      const goals = ['Pedir um café com leite', 'Perguntar o preço e pagar'];
      const results = evaluateScenarioMissions(goals, [
        'Hello, I would like a latte please.',
        'How much is it? Can I pay by card?',
      ]);
      expect(results).toEqual([true, true]);
    });

    it('scrubs emails, tokens and query params from telemetry strings', () => {
      const raw =
        'Failed for user@example.com with Bearer abc.def.ghi at /api/sync?token=secret123';
      const clean = sanitizeTelemetryText(raw);
      expect(clean).not.toContain('user@example.com');
      expect(clean).not.toContain('abc.def.ghi');
      expect(clean).not.toContain('secret123');
      expect(clean).toContain('[email]');
      expect(clean).toContain('Bearer [token]');
    });
  });
});
