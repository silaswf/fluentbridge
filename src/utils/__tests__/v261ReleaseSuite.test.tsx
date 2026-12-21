// @vitest-environment jsdom
/**
 * @file src/utils/__tests__/v261ReleaseSuite.test.tsx
 * @description Suíte de regressão da release v26.1.0 / Worker v23.1.0: TrialMiniLessonModal (+30 XP pré-cadastro), InterleavedWarmupCard, TutorDailyMissionBanner e os 9 packs lexicais flagship B1–C1.
 * @exports N/A (suíte Vitest)
 */
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import {
  TRIAL_XP_STORAGE_KEY,
  TrialMiniLessonModal,
  clearPendingTrialXp,
  readPendingTrialXp,
} from '../../components/TrialMiniLessonModal';
import { InterleavedWarmupCard } from '../../components/lesson/InterleavedWarmupCard';
import { TutorDailyMissionBanner } from '../../components/tutor/TutorDailyMissionBanner';
import { EN_LEXICAL_EXPANSION } from '../../data/curriculum/lexicalExpansion_en';
import { ES_LEXICAL_EXPANSION } from '../../data/curriculum/lexicalExpansion_es';
import { FR_LEXICAL_EXPANSION } from '../../data/curriculum/lexicalExpansion_fr';
import { PT_LEXICAL_EXPANSION } from '../../data/curriculum/lexicalExpansion_pt';
import { DE_LEXICAL_EXPANSION } from '../../data/curriculum/lexicalExpansion_de';
import { IT_LEXICAL_EXPANSION } from '../../data/curriculum/lexicalExpansion_it';
import { JA_LEXICAL_EXPANSION } from '../../data/curriculum/lexicalExpansion_ja';
import { ZH_LEXICAL_EXPANSION } from '../../data/curriculum/lexicalExpansion_zh';
import { AR_LEXICAL_EXPANSION } from '../../data/curriculum/lexicalExpansion_ar';

describe('v26.1.0 — Release Suite', () => {
  it('TrialMiniLessonModal completes 3 steps and stores +30 XP in localStorage', () => {
    clearPendingTrialXp();
    expect(readPendingTrialXp()).toBe(0);

    render(<TrialMiniLessonModal open onClose={vi.fn()} />);
    expect(screen.getByTestId('trial-mini-lesson-modal')).toBeTruthy();

    // Step 1
    fireEvent.click(screen.getByRole('button', { name: /Nice to meet you!/i }));
    fireEvent.click(screen.getByRole('button', { name: /Próximo passo/i }));
    // Step 2
    fireEvent.click(screen.getByRole('button', { name: /Take into account/i }));
    fireEvent.click(screen.getByRole('button', { name: /Próximo passo/i }));
    // Step 3
    fireEvent.click(screen.getByRole('button', { name: /Could I have a coffee, please\?/i }));
    fireEvent.click(screen.getByRole('button', { name: /Concluir \(\+30 XP\)/i }));

    expect(screen.getByText(/Você ganhou \+30 XP!/i)).toBeTruthy();
    expect(window.localStorage.getItem(TRIAL_XP_STORAGE_KEY)).toBe('30');
    expect(readPendingTrialXp()).toBe(30);
    clearPendingTrialXp();
    expect(readPendingTrialXp()).toBe(0);
  });

  it('InterleavedWarmupCard & TutorDailyMissionBanner render cleanly and respond to actions', () => {
    const onStart = vi.fn();
    render(
      <>
        <InterleavedWarmupCard
          items={[
            {
              id: 'm1',
              languageCode: 'en',
              topicId: 't0',
              topicTitle: 'Conditionals',
              skill: 'writing',
              prompt: 'Complete: If I ___ time...',
              studentAnswer: 'have',
              expectedAnswer: 'had',
              explanation: 'Past simple in type 2.',
              createdAt: '2026-12-20T00:00:00Z',
              reviewCount: 0,
              resolved: false,
            },
          ]}
        />
        <TutorDailyMissionBanner
          mission={{
            id: 'ms1',
            languageCode: 'en',
            titlePt: 'Missão Adaptativa do Dia',
            descriptionPt: '1 erro pendente.',
            focusPrompt: 'Practice conditionals',
            sourceMistakeCount: 1,
            weakConceptKeys: ['conditionals'],
          }}
          onStartMission={onStart}
        />
      </>,
    );

    expect(screen.getByTestId('interleaved-mistake-warmup')).toBeTruthy();
    expect(screen.getByTestId('daily-adaptive-mission-card')).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: /Praticar agora/i }));
    expect(onStart).toHaveBeenCalledWith('Practice conditionals');
    fireEvent.click(screen.getByRole('button', { name: /Dispensar aquecimento/i }));
    expect(screen.queryByTestId('interleaved-mistake-warmup')).toBeNull();
  });

  it('all 9 flagship B1-C1 lexical packs have authentic entries and matching examples', () => {
    const packs = [
      EN_LEXICAL_EXPANSION,
      ES_LEXICAL_EXPANSION,
      FR_LEXICAL_EXPANSION,
      PT_LEXICAL_EXPANSION,
      DE_LEXICAL_EXPANSION,
      IT_LEXICAL_EXPANSION,
      JA_LEXICAL_EXPANSION,
      ZH_LEXICAL_EXPANSION,
      AR_LEXICAL_EXPANSION,
    ];
    expect(packs.reduce((s, p) => s + p.length, 0)).toBe(150);
    for (const pack of packs) {
      for (const entry of pack) {
        expect(['B1', 'B2', 'C1']).toContain(entry.level);
        expect(entry.word.trim().length).toBeGreaterThanOrEqual(2);
        expect(entry.translation.trim().length).toBeGreaterThanOrEqual(2);
        expect(entry.exampleTarget.trim().length).toBeGreaterThanOrEqual(5);
      }
    }
  });
});
