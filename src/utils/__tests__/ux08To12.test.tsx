/**
 * @file src/utils/__tests__/ux08To12.test.tsx
 * @description Testes de regressão para as correções UI/UX UX-08 a UX-12: AccentBadge/formatAccentOptionLabel sem duplicação ("IN IN"), entrada única de Configurações no mobile com indicador de atualização, abas operacionais no AdminPanel e modo compacto em DualAudioButtons.
 * @exports ux08To12TestSuite
 */
// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { Compass, Monitor, Sparkles } from 'lucide-react';
import { AdminPanel } from '../../components/AdminPanel';
import { AccentBadge } from '../../components/common/AccentBadge';
import { DualAudioButtons } from '../../components/DualAudioButtons';
import { MobileBottomNav } from '../../components/sidebar/MobileBottomNav';
import type { NavItemDescriptor } from '../../components/sidebar/SidebarNavItems';
import {
  DEFAULT_PLATFORM_STATE,
  getLanguageCourseMeta,
} from '../../data/platformDefaults';
import { getRegionalAccents } from '../../data/regionalAccents';
import { formatAccentOptionLabel } from '../accentPreference';

describe('UX-08 to UX-12 regression fixes', () => {
  afterEach(() => {
    cleanup();
  });

  it('UX-12: AccentBadge and formatAccentOptionLabel avoid duplicate flag letters like "IN IN"', () => {
    render(<AccentBadge label="in" regionPt="Inglês Indiano (Global Tech)" />);
    expect(screen.getByText('IN')).toBeInTheDocument();
    expect(screen.queryByText(/IN\s+IN/i)).not.toBeInTheDocument();

    const indianAccent =
      getRegionalAccents('en').find((a) => a.code === 'en-IN') ?? getRegionalAccents('en')[0];
    const formatted = formatAccentOptionLabel(indianAccent);
    expect(formatted).toContain(`(${indianAccent.shortLabel})`);
    expect(formatted).not.toContain(indianAccent.flag);
  });

  it('UX-08: MobileBottomNav keeps a single Settings entry (header) even when "Mais" drawer is open', () => {
    const navItems: NavItemDescriptor[] = [
      { id: 'learn', label: 'Trilha de Aulas (146)', shortLabel: 'Trilha', Icon: Compass },
      { id: 'tracks', label: 'Trilhas Especializadas (28)', shortLabel: 'Trilhas Pro', Icon: Sparkles },
    ];
    const student = {
      ...DEFAULT_PLATFORM_STATE.users[0],
      role: 'student' as const,
      isMasterAdmin: false,
    };

    render(
      <MobileBottomNav
        activeView="learn"
        onChangeView={vi.fn()}
        user={student}
        activeCourse={getLanguageCourseMeta('en')}
        activeDialectObj={{ code: 'en-US', flag: '🇺🇸', label: 'US', regionPt: 'Estados Unidos' }}
        onChangeLanguage={vi.fn()}
        onCycleMobileDialect={vi.fn()}
        navItems={navItems}
        ThemeIcon={Monitor}
        themeLabel="Claro"
        onCycleTheme={vi.fn()}
        onOpenSettings={vi.fn()}
        pendingOutboxCount={0}
        offlineSyncing={false}
        offlineLastError={null}
        hasAppUpdate
        latestAppVersion="24.1.0"
        uiLocale="pt"
        fontScale="md"
      />,
    );

    fireEvent.click(screen.getByTestId('mobile-more-trigger'));
    expect(screen.getByTestId('mobile-more-sheet')).toBeInTheDocument();
    const settingsButtons = screen.getAllByRole('button', { name: /Configurações/i });
    expect(settingsButtons).toHaveLength(1);
    expect(screen.getByTestId('mobile-more-sheet')).not.toHaveTextContent('Tamanho da Fonte');
    expect(screen.getByTestId('mobile-more-sheet')).not.toHaveTextContent('Idioma da Interface');
    expect(screen.getByTestId('mobile-more-sheet')).toHaveTextContent('Trilhas Pro');
  });

  it('UX-10: AdminPanel segments sections into 4 accessible tabs', () => {
    const masterUser = {
      ...DEFAULT_PLATFORM_STATE.users[0],
      isMasterAdmin: true,
      email: 'silaswf@gmail.com',
      role: 'teacher' as const,
    };

    render(
      <AdminPanel
        state={DEFAULT_PLATFORM_STATE}
        currentUser={masterUser}
        totalBuiltinTopicsCount={2537}
        onUpdateTeacherAccessCode={vi.fn()}
        onUpdateTeacherInviteCode={vi.fn()}
        onLinkStudentToTeacher={vi.fn()}
        onUnlinkStudentFromTeacher={vi.fn()}
        onToggleBlockUser={vi.fn()}
        onToggleUserRole={vi.fn()}
        onMoveUserClass={vi.fn()}
        onResetUserLocalPassword={vi.fn()}
        onDeleteUser={vi.fn()}
        onGoToTeacherStudio={vi.fn()}
      />,
    );

    expect(screen.getByRole('tablist')).toBeInTheDocument();
    expect(screen.getByTestId('admin-schools-panel')).toBeInTheDocument();
    expect(screen.queryByTestId('admin-voice-health-panel')).not.toBeInTheDocument();

    fireEvent.click(screen.getByTestId('admin-tab-voices'));
    expect(screen.getByTestId('admin-voice-health-panel')).toBeInTheDocument();
    expect(screen.getByTestId('admin-quotas-panel')).toBeInTheDocument();

    fireEvent.click(screen.getByTestId('admin-tab-security'));
    expect(screen.getByTestId('admin-worker-audit-panel')).toBeInTheDocument();
    expect(screen.getByTestId('admin-run-healthcheck-btn')).toBeInTheDocument();

    fireEvent.click(screen.getByTestId('admin-tab-users'));
    expect(screen.queryByTestId('admin-worker-audit-panel')).not.toBeInTheDocument();
  });

  it('UX-11: DualAudioButtons compact mode renders 1 primary button (+ slow when requested)', () => {
    const { rerender } = render(
      <DualAudioButtons text="Hello world" languageCode="en" compact size="xs" />,
    );
    expect(screen.getAllByRole('button')).toHaveLength(1);
    expect(screen.getByRole('button', { name: /Ouvir: Hello world/i })).toBeInTheDocument();

    rerender(
      <DualAudioButtons text="Hello world" languageCode="en" compact showSlow size="xs" />,
    );
    expect(screen.getAllByRole('button')).toHaveLength(2);
  });
});
