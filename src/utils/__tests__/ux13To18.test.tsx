// @vitest-environment jsdom
/**
 * @file src/utils/__tests__/ux13To18.test.tsx
 * @description Testes de regressão de componentes para UX-09 (ModuleAccordionCard), UX-15 (PomodoroFocusWidget), UX-16 (SettingsModal em abas), UX-17 (SpecializedTracksHub) e UX-18 (ScenarioPicker).
 * @exports none
 */
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { PomodoroFocusWidget } from '../../components/PomodoroFocusWidget';
import { SettingsModal } from '../../components/SettingsModal';
import { SpecializedTracksHub } from '../../components/SpecializedTracksHub';
import { ScenarioPicker } from '../../components/tutor/ScenarioPicker';
import { ModuleAccordionCard } from '../../components/path/ModuleAccordionCard';
import type { AITutorScenario, LanguageCourse, Topic, UserProfile } from '../../types/learning';

const mockUser: UserProfile = {
  id: 'u-test-ux',
  name: 'Aluno Teste',
  email: 'aluno@example.com',
  role: 'student',
  avatarColor: '#2563eb',
  xp: 120,
  streak: 3,
  dailyGoalMinutes: 15,
  todayMinutes: 5,
  completedTopicIds: [],
  vocab: [],
  mistakes: [],
  submissions: [],
  reminderEnabled: false,
  lastActiveDate: '2026-12-14',
} as unknown as UserProfile;

const mockCourse: LanguageCourse = {
  code: 'en',
  namePt: 'Inglês',
  nameEn: 'English',
  flag: '🇺🇸',
  dialects: [{ code: 'en-US', label: 'American English', flag: '🇺🇸' }],
} as unknown as LanguageCourse;

function makeScenario(i: number): AITutorScenario {
  return {
    id: `sc-${i}`,
    languageCode: 'en',
    level: 'A1',
    titlePt: `Cenário ${i}`,
    titleEn: `Scenario ${i}`,
    personaName: `Persona ${i}`,
    personaRole: 'Host',
    settingPt: `Situação prática número ${i}`,
    goalsPt: ['Meta 1', 'Meta 2', 'Meta 3'],
    openingEn: 'Hello!',
    openingPt: 'Olá!',
  } as unknown as AITutorScenario;
}

function makeTopic(id: string, titlePt: string): Topic {
  return {
    id,
    languageCode: 'en',
    level: 'A1',
    moduleId: 'mod-1',
    titlePt,
    titleEn: titlePt,
    subtitle: 'Subtítulo de teste',
    icon: 'Compass',
    estimatedMinutes: 8,
    topicTipsSummary: ['Dica 1', 'Dica 2'],
    steps: [],
  } as unknown as Topic;
}

describe('UX-09..UX-18 Component Regressions', () => {
  it('UX-15: PomodoroFocusWidget inicia recolhido, expande ao clicar e fecha com Escape', () => {
    render(<PomodoroFocusWidget />);
    const toggleBtn = screen.getByTestId('pomodoro-expand-btn');
    expect(toggleBtn.getAttribute('aria-expanded')).toBe('false');
    expect(screen.queryByTestId('pomodoro-preset-25')).toBeNull();

    fireEvent.click(toggleBtn);
    expect(toggleBtn.getAttribute('aria-expanded')).toBe('true');
    expect(screen.getByTestId('pomodoro-preset-25')).toBeTruthy();

    fireEvent.keyDown(window, { key: 'Escape' });
    expect(toggleBtn.getAttribute('aria-expanded')).toBe('false');
    expect(screen.queryByTestId('pomodoro-preset-25')).toBeNull();
  });

  it('UX-16: SettingsModal renderiza 3 abas, mantém Fechar como 1º botão e alterna seções corretamente', () => {
    render(
      <SettingsModal
        open={true}
        user={mockUser}
        activeCourse={mockCourse}
        activeDialect="en-US"
        themeMode="light"
        uiLocale="pt"
        fontScale="md"
        onClose={vi.fn()}
        onChangeDialect={vi.fn()}
        onCycleTheme={vi.fn()}
        onChangeUiLocale={vi.fn()}
        onChangeFontScale={vi.fn()}
        onOpenPrivacyLgpd={vi.fn()}
        onLogout={vi.fn()}
      />,
    );

    const modal = screen.getByTestId('settings-modal');
    const firstButton = modal.querySelector('button');
    expect(firstButton?.getAttribute('aria-label')).toBeTruthy();

    expect(screen.getByTestId('settings-tab-voice')).toBeTruthy();
    expect(screen.getByTestId('settings-tab-offline')).toBeTruthy();
    expect(screen.getByTestId('settings-tab-account')).toBeTruthy();

    // Aba inicial: Voz & Aparência
    expect(screen.getByTestId('font-scale-lg')).toBeTruthy();
    expect(screen.queryByTestId('offline-wifi-only-toggle')).toBeNull();

    // Aba Offline & Push
    fireEvent.click(screen.getByTestId('settings-tab-offline'));
    expect(screen.getByTestId('offline-wifi-only-toggle')).toBeTruthy();
    expect(screen.getByTestId('web-push-toggle')).toBeTruthy();

    // Aba Conta & Legal
    fireEvent.click(screen.getByTestId('settings-tab-account'));
    expect(screen.getByTestId('sidebar-privacy-lgpd-btn')).toBeTruthy();
  });

  it('UX-17: SpecializedTracksHub inicia na trilha business exibindo apenas 1 seção e permite abrir Todas', async () => {
    render(
      <SpecializedTracksHub
        languageCode="en"
        completedTopicIds={[]}
        onStartTopic={vi.fn()}
      />,
    );

    expect(await screen.findByText(/28 unidades exclusivas/i, {}, { timeout: 10000 })).toBeTruthy();
    expect(screen.getByTestId('specialized-track-business')).toBeTruthy();
    expect(screen.queryByTestId('specialized-track-tech')).toBeNull();

    fireEvent.click(screen.getByRole('tab', { name: /Todas \(28\)/i }));
    expect(screen.getByTestId('specialized-track-tech')).toBeTruthy();
  });

  it('UX-18: ScenarioPicker limita exibição inicial a 12 cenários com botão Ver mais situações', () => {
    const scenarios = Array.from({ length: 16 }, (_, idx) => makeScenario(idx + 1));
    render(
      <ScenarioPicker
        visibleScenarios={scenarios}
        languageCode="en"
        topics={[]}
        hubTab="scenarios"
        selectedUnitId=""
        isGeneratingScenario={false}
        parsedMemory={{ weakWords: [], recentMistakes: [] }}
        onChangeHubTab={vi.fn()}
        onChangeSelectedUnitId={vi.fn()}
        onStartScenario={vi.fn()}
        onStartWithVariation={vi.fn()}
        onStartUnitAngle={vi.fn()}
        onStartCustomScenario={vi.fn()}
      />,
    );

    expect(screen.getByText('Cenário 1')).toBeTruthy();
    expect(screen.getByText('Cenário 12')).toBeTruthy();
    expect(screen.queryByText('Cenário 13')).toBeNull();

    fireEvent.click(screen.getByTestId('load-more-scenarios-btn'));
    expect(screen.getByText('Cenário 16')).toBeTruthy();
  });

  it('UX-09: ModuleAccordionCard usa resumo compacto de habilidades e <details> para dicas em unidades não-ativas', () => {
    const activeTopic = makeTopic('t-1', 'Unidade Ativa');
    const futureTopic = makeTopic('t-2', 'Unidade Futura');

    const { container } = render(
      <ModuleAccordionCard
        mod={{
          key: 'en-A1-mod-1',
          level: 'A1',
          title: 'Módulo 1',
          topics: [activeTopic, futureTopic],
        }}
        courseCode="en"
        currentUser={mockUser}
        completedTopicIds={[]}
        nextTopicId="t-1"
        offlineIds={[]}
        isCurrentModule={true}
        isExpanded={true}
        onToggle={vi.fn()}
        onStartTopic={vi.fn()}
        onOpenCheckpoint={vi.fn()}
      />,
    );

    expect(screen.getByText(/5 habilidades · Vocab · Áudio · Leitura · Fala · Escrita/i)).toBeTruthy();
    expect(container.querySelectorAll('details.topic-tips-box').length).toBe(1);
    expect(screen.getByText(/Dicas desta unidade \(2\)/i)).toBeTruthy();
  });
});
