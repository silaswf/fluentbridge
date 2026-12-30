// @vitest-environment jsdom
/**
 * @file src/utils/__tests__/uiWiringAuditClosure.test.tsx
 * @description Suíte de regressão da auditoria de wiring UI (Seções 1–4): drills Pré-A1, toggle de atalhos, estimador de custo do Tutor, KPIs locais de produto, botões de reencrypt + RLS 29/73, recomendação da habilidade mais fraca, TimedShadowingLadder/IpaPhonemeHighlight e lazyTutorScenariosLoader.
 * @exports (testes)
 */
import '@testing-library/jest-dom/vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { ScriptStrokeTrainer } from '../../components/ScriptStrokeTrainer';
import { KeyboardShortcutsModal } from '../../components/KeyboardShortcutsModal';
import { QuotasAndBillingPanel } from '../../components/admin/QuotasAndBillingPanel';
import { SecurityCompliancePanel } from '../../components/admin/SecurityCompliancePanel';
import { WeeklyStudyPlanCard } from '../../components/path/WeeklyStudyPlanCard';
import { TimedShadowingLadder } from '../../components/speaking/TimedShadowingLadder';
import { IpaPhonemeHighlight } from '../../components/speaking/IpaPhonemeHighlight';
import { loadTutorScenariosByLanguage } from '../../data/tutorScenarios/lazyTutorScenariosLoader';
import { loadLessonShortcutsEnabled } from '../accessibility';
import { recommendWeakestSkillAction } from '../adaptiveInterleaving';
import { resetProductMetrics } from '../productAnalytics';

describe('UI Wiring Audit Closure (Seções 1–4)', () => {
  beforeEach(() => {
    window.localStorage.clear();
    resetProductMetrics();
  });

  afterEach(() => {
    cleanup();
  });

  it('ScriptStrokeTrainer renders interactive Pre-A1 drills for ja and registers selection', () => {
    render(<ScriptStrokeTrainer languageCode="ja" />);
    expect(screen.getByTestId('pre-a1-foundation-drills')).toBeInTheDocument();
    const firstOpt = screen.getByTestId('pre-a1-option-pre-ja-1-0');
    fireEvent.click(firstOpt);
    expect(screen.getByText(/Refazer quiz/i)).toBeInTheDocument();
  });

  it('KeyboardShortcutsModal toggles persisted lesson shortcuts preference', () => {
    expect(loadLessonShortcutsEnabled()).toBe(true);
    render(<KeyboardShortcutsModal isOpen onClose={() => undefined} />);
    const toggle = screen.getByTestId('toggle-lesson-shortcuts-btn');
    fireEvent.click(toggle);
    expect(loadLessonShortcutsEnabled()).toBe(false);
    expect(toggle).toHaveAttribute('aria-checked', 'false');
  });

  it('QuotasAndBillingPanel displays tutor cost estimator and honest product KPIs', () => {
    render(
      <QuotasAndBillingPanel
        quotasSnapshot={null}
        loadingQuotas={false}
        onRefreshQuotas={() => undefined}
        billingStatus={null}
        onRequestConfirm={() => undefined}
      />,
    );
    expect(screen.getByTestId('tutor-cost-estimate-card')).toBeInTheDocument();
    expect(screen.getByTestId('product-analytics-kpi-card')).toHaveTextContent(
      /Sem medições ainda/i,
    );
  });

  it('SecurityCompliancePanel displays 31 tabelas · 105 políticas and reencrypt actions', () => {
    render(<SecurityCompliancePanel secStatus={null} auditLogs={[]} />);
    expect(screen.getByText(/31 tabelas · 105 políticas/i)).toBeInTheDocument();
    expect(screen.getByTestId('pitr-reencrypt-btn')).toBeInTheDocument();
    expect(screen.getByTestId('oauth-reencrypt-btn')).toBeInTheDocument();
  });

  it('WeeklyStudyPlanCard renders weakestSkillRec when provided', () => {
    const rec = recommendWeakestSkillAction({
      listening: 80,
      reading: 75,
      speaking: 42,
      writing: 70,
    });
    expect(rec).not.toBeNull();
    render(
      <WeeklyStudyPlanCard
        plan={{
          weekKey: '2026-W51',
          focusSummaryPt: 'Foco em fala.',
          source: 'local',
          generatedAt: '2026-12-21T00:00:00.000Z',
          days: [
            {
              dayIndex: 0,
              dayLabelPt: 'Seg',
              focusTitlePt: 'Prática',
              targetView: 'tutor',
              estimatedMinutes: 15,
              completed: false,
            },
          ],
        }}
        onToggleDay={() => undefined}
        onNavigateView={() => undefined}
        onGenerateAi={() => undefined}
        weakestSkillRec={rec}
      />,
    );
    expect(screen.getByTestId('weakest-skill-recommendation')).toHaveTextContent(
      /42%/,
    );
  });

  it('TimedShadowingLadder and IpaPhonemeHighlight render cleanly', () => {
    render(
      <>
        <TimedShadowingLadder targetText="Good morning" dialectCode="en-US" />
        <IpaPhonemeHighlight
          targetText="Good morning"
          spokenText="Good morning"
          languageCode="en"
        />
      </>,
    );
    expect(screen.getByTestId('timed-shadowing-ladder')).toBeInTheDocument();
    expect(screen.getByTestId('ipa-phoneme-highlight')).toBeInTheDocument();
  });

  it('loadTutorScenariosByLanguage loads English scenarios asynchronously', async () => {
    const list = await loadTutorScenariosByLanguage('en');
    expect(Array.isArray(list)).toBe(true);
    expect(list.length).toBeGreaterThan(0);
  });
});
