/**
 * @file src/utils/__tests__/qaV2401Fixes.test.tsx
 * @description Testes de regressão para as correções cirúrgicas da QA v24.0.1: override de cards SM-2 devidos em computeRetentionAlerts, constante única SPECIALIZED_UNITS_PER_LANGUAGE (28), acessibilidade/Escape no SettingsModal, destaque ativo do botão "Mais" no MobileBottomNav e agrupamento de student_area sem seção órfã "Outros" no SidebarNavItems.
 * @exports qaV2401FixesTestSuite
 */
// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { Compass, Monitor, Sparkles, User } from 'lucide-react';
import { SettingsModal } from '../../components/SettingsModal';
import { MobileBottomNav } from '../../components/sidebar/MobileBottomNav';
import { SidebarNavItems, type NavItemDescriptor } from '../../components/sidebar/SidebarNavItems';
import { getSpecializedTrackTopics } from '../../data/specializedTracks';
import { SPECIALIZED_UNITS_PER_LANGUAGE } from '../../data/specializedTracks/builder';
import { getLanguageCourseMeta } from '../../data/platformDefaults';
import type { UserProfile } from '../../types/learning';
import { computeRetentionAlerts } from '../retentionNotifications';

function makeUser(overrides: Partial<UserProfile> = {}): UserProfile {
  return {
    id: 'u-qa-1',
    name: 'Aluno QA',
    email: 'aluno.qa@fluentbridge.app',
    password: 'qa-password',
    role: 'student',
    avatarColor: '#116DFF',
    accent: 'en-US',
    activeLanguage: 'en',
    dialectByLanguage: {},
    xp: 120,
    streakDays: 3,
    dailyGoalMinutes: 15,
    todayMinutes: 10,
    completedTopicIds: [],
    issuedCertificates: [],
    skillScores: { listening: 50, reading: 50, speaking: 50, writing: 50 },
    vocab: [
      {
        id: 'v1',
        topicId: 't-1',
        word: 'hello',
        translation: 'olá',
        ipa: '/həˈloʊ/',
        exampleEn: 'Hello!',
        examplePt: 'Olá!',
        category: 'Saudações',
        languageCode: 'en',
        strength: 'weak',
        reviewCount: 0,
      },
      {
        id: 'v2',
        topicId: 't-1',
        word: 'world',
        translation: 'mundo',
        ipa: '/wɜːrld/',
        exampleEn: 'Hello world!',
        examplePt: 'Olá mundo!',
        category: 'Geral',
        languageCode: 'en',
        strength: 'weak',
        reviewCount: 0,
      },
    ],
    dailyQuests: {
      lessonsCompletedToday: 0,
      vocabReviewedToday: 0,
      tutorSessionsToday: 0,
      claimedQuestIds: [],
    },
    createdAt: '2026-12-01',
    ...overrides,
  };
}

describe('QA v24.0.1 regression fixes', () => {
  afterEach(() => {
    cleanup();
  });

  it('computeRetentionAlerts respects dueVocabCountOverride and preserves fallback', () => {
    const user = makeUser();
    const fallbackAlerts = computeRetentionAlerts(user, 0);
    expect(fallbackAlerts.find((a) => a.id === 'alert-srs-due')?.titlePt).toContain('2 palavra(s)');

    const overrideAlerts = computeRetentionAlerts(user, 0, undefined, 193);
    expect(overrideAlerts.find((a) => a.id === 'alert-srs-due')?.titlePt).toContain('193 palavra(s)');

    const zeroAlerts = computeRetentionAlerts(user, 0, undefined, 0);
    expect(zeroAlerts.find((a) => a.id === 'alert-srs-due')).toBeUndefined();
  });

  it('SPECIALIZED_UNITS_PER_LANGUAGE matches actual tracks count (28)', () => {
    const enTopics = getSpecializedTrackTopics('en');
    expect(SPECIALIZED_UNITS_PER_LANGUAGE).toBe(28);
    expect(enTopics.length).toBe(SPECIALIZED_UNITS_PER_LANGUAGE);
  });

  it('SettingsModal exposes dialog semantics and closes on Escape', () => {
    const onClose = vi.fn();
    render(
      <SettingsModal
        open
        user={makeUser()}
        activeCourse={getLanguageCourseMeta('en')}
        activeDialect="en-US"
        themeMode="light"
        uiLocale="pt"
        fontScale="md"
        onClose={onClose}
        onChangeDialect={vi.fn()}
        onCycleTheme={vi.fn()}
        onChangeUiLocale={vi.fn()}
        onChangeFontScale={vi.fn()}
        onLogout={vi.fn()}
      />,
    );

    const dialog = screen.getByRole('dialog');
    expect(dialog).toHaveAttribute('aria-modal', 'true');
    expect(dialog).toHaveAttribute('aria-labelledby', 'settings-modal-title');
    expect(document.getElementById('settings-modal-title')).toBeInTheDocument();

    fireEvent.keyDown(window, { key: 'Escape' });
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it.each(['tracks', 'news', 'translator', 'student_area'] as const)(
    'MobileBottomNav highlights "Mais" tab for view "%s"',
    (view) => {
      const navItems: NavItemDescriptor[] = [
        { id: 'learn', label: 'Trilha', shortLabel: 'Trilha', Icon: Compass },
        { id: 'tracks', label: 'Trilhas', shortLabel: 'Trilhas', Icon: Sparkles },
        { id: 'student_area', label: 'Área do Aluno', shortLabel: 'Perfil', Icon: User },
      ];
      render(
        <MobileBottomNav
          activeView={view}
          onChangeView={vi.fn()}
          user={makeUser()}
          activeCourse={getLanguageCourseMeta('en')}
          activeDialectObj={{ code: 'en-US', flag: '🇺🇸', label: 'US', regionPt: 'Estados Unidos' }}
          onChangeLanguage={vi.fn()}
          onCycleMobileDialect={vi.fn()}
          navItems={navItems}
          ThemeIcon={Monitor}
          themeLabel="Claro"
          onCycleTheme={vi.fn()}
          pendingOutboxCount={0}
          offlineSyncing={false}
          offlineLastError={null}
          uiLocale="pt"
          fontScale="md"
        />,
      );

      expect(screen.getByTestId('mobile-more-trigger').className).toContain('text-blue-600');
    },
  );

  it('SidebarNavItems groups student_area under Meu Progresso (UX-21) without creating an orphan "Outros" section', () => {
    const navItems: NavItemDescriptor[] = [
      { id: 'learn', label: 'Trilha de Aulas (146)', shortLabel: 'Trilha', Icon: Compass },
      { id: 'student_area', label: 'Área do Aluno', shortLabel: 'Meu Perfil', Icon: User },
    ];
    render(
      <SidebarNavItems
        navItems={navItems}
        activeView="student_area"
        isCollapsed={false}
        onChangeView={vi.fn()}
      />,
    );

    expect(screen.getByText('Meu Progresso')).toBeInTheDocument();
    expect(screen.queryByText('Outros')).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Área do Aluno' })).toHaveAttribute(
      'aria-current',
      'page',
    );
  });
});
