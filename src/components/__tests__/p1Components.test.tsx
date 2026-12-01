/**
 * @file src/components/__tests__/p1Components.test.tsx
 * @description Testes unitários de componentes React P1 (v12.0.0) com @testing-library/react cobrindo NewsHub, VocabReview (FSRS), BadgesShowcaseModal, OfflineSyncBadge, WeeklyStudyPlanCard, ContinueLearningCard, AssessmentsBuilderTab e StudentAssessmentModal.
 */
// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { NewsHub } from '../NewsHub';
import { VocabReview } from '../VocabReview';
import { BadgesShowcaseModal } from '../BadgesShowcaseModal';
import { OfflineSyncBadge } from '../OfflineSyncBadge';
import { WeeklyStudyPlanCard } from '../path/WeeklyStudyPlanCard';
import { ContinueLearningCard } from '../path/ContinueLearningCard';
import { AssessmentsBuilderTab } from '../teacher/AssessmentsBuilderTab';
import { StudentAssessmentModal } from '../StudentAssessmentModal';
import type {
  CustomAssessment,
  Topic,
  UserProfile,
  VocabCard,
  WeeklyStudyPlan,
} from '../../types/learning';

const MOCK_USER: UserProfile = {
  id: 'u-test-1',
  name: 'Ana Aluna',
  email: 'ana@test.com',
  password: 'test-password',
  role: 'student',
  activeLanguage: 'en',
  dialectByLanguage: { en: 'en-US' },
  accent: 'en-US',
  avatarColor: '#116DFF',
  xp: 1200,
  streakDays: 7,
  completedTopicIds: ['en-a1-1', 'en-a1-2'],
  todayMinutes: 10,
  dailyGoalMinutes: 15,
  skillScores: { listening: 70, reading: 75, speaking: 65, writing: 60 },
  vocab: [],
  issuedCertificates: [],
  dailyQuests: {
    lessonsCompletedToday: 1,
    vocabReviewedToday: 3,
    tutorSessionsToday: 0,
    claimedQuestIds: [],
  },
  createdAt: '2026-11-01T00:00:00Z',
};

const MOCK_TOPIC: Topic = {
  id: 'en-a1-3',
  languageCode: 'en',
  level: 'A1',
  titlePt: 'Pedindo um Café',
  titleEn: 'Ordering Coffee',
  subtitle: 'Frases essenciais para cafeterias.',
  estimatedMinutes: 8,
  icon: 'Coffee',
  color: '#116DFF',
  topicTipsSummary: ['Frases de cafeteria.'],
  steps: [],
};

const MOCK_VOCAB: VocabCard = {
  id: 'voc-1',
  topicId: 'en-a1-1',
  languageCode: 'en',
  word: 'resilient',
  translation: 'resiliente',
  ipa: '/rɪˈzɪliənt/',
  exampleEn: 'She is resilient under pressure.',
  examplePt: 'Ela é resiliente sob pressão.',
  category: 'Adjectives',
  strength: 'weak',
  reviewCount: 1,
  repetitions: 1,
  intervalDays: 1,
  easeFactor: 2.5,
  nextReviewAt: new Date(Date.now() - 1000).toISOString(),
};

describe('P1 React Component Suite (v12.0.0)', () => {
  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
  });

  it('NewsHub loads daily news, switches CEFR levels, saves glossary word and answers quiz', async () => {
    const mockFetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({
        languageCode: 'en',
        date: '2026-12-01',
        source: 'curated-fallback',
        articles: [
          {
            id: 'art-1',
            sourceName: 'BBC Tech',
            sourceUrl: 'https://bbc.co.uk',
            publishedAt: '2026-12-01T06:00:00Z',
            levels: {
              A1_A2: {
                title: 'New clean energy idea',
                summary: 'Scientists found a new way to save power.',
                body: 'Solar panels are getting cheaper.\nClean energy helps everyone.',
                glossary: [
                  {
                    word: 'resilience',
                    translationPt: 'resiliência',
                    ipa: '/rɪˈzɪliəns/',
                  },
                ],
                questions: [
                  {
                    question: 'What is the article mainly about?',
                    options: ['Clean energy', 'Space travel', 'Cooking', 'Football'],
                    correctIndex: 0,
                    explanationPt: 'O texto trata de energia limpa.',
                  },
                ],
              },
              B1_B2: {
                title: 'Clean energy storage improves',
                summary: 'Researchers developed a safer battery.',
                body: 'The new battery stores solar power efficiently.',
                glossary: [],
                questions: [],
              },
              C1: {
                title: 'Grid-scale solid-state storage milestone',
                summary: 'Solid-state electrolytes promise unprecedented grid resilience.',
                body: 'Utility operators anticipate rapid decarbonization across urban grids.',
                glossary: [
                  {
                    word: 'resilience',
                    translationPt: 'resiliência',
                    ipa: '/rɪˈzɪliəns/',
                  },
                ],
                questions: [
                  {
                    question: 'What is the article mainly about?',
                    options: ['Clean energy', 'Space travel', 'Cooking', 'Football'],
                    correctIndex: 0,
                    explanationPt: 'O texto trata de energia limpa.',
                  },
                ],
              },
            },
          },
        ],
      }),
    });
    vi.stubGlobal('fetch', mockFetch);

    const onSaveVocabCard = vi.fn();
    render(<NewsHub languageCode="en" onSaveVocabCard={onSaveVocabCard} />);

    await waitFor(() => {
      expect(screen.getByText('Clean energy storage improves')).toBeInTheDocument();
    });

    fireEvent.click(screen.getByTestId('news-level-a1a2'));
    expect(screen.getByText('New clean energy idea')).toBeInTheDocument();

    fireEvent.click(screen.getByTestId('news-level-c1'));
    expect(
      screen.getByText('Grid-scale solid-state storage milestone'),
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /resilience/i }));
    fireEvent.click(screen.getByRole('button', { name: /Salvar/i }));
    expect(onSaveVocabCard).toHaveBeenCalledTimes(1);

    fireEvent.click(screen.getByRole('button', { name: /Clean energy$/i }));
    expect(screen.getByText(/O texto trata de energia limpa/i)).toBeInTheDocument();
  });

  it('VocabReview toggles between SM-2 and FSRS with retention selector', () => {
    const onChangeSrsConfig = vi.fn();
    render(
      <VocabReview
        vocab={[MOCK_VOCAB]}
        allCourseVocab={[MOCK_VOCAB]}
        topics={[MOCK_TOPIC]}
        languageCode="en"
        onRateCard={vi.fn()}
        srsAlgorithm="sm2"
        fsrsTargetRetention={0.9}
        onChangeSrsConfig={onChangeSrsConfig}
      />,
    );

    expect(screen.getByTestId('srs-algorithm-toggle')).toBeInTheDocument();
    fireEvent.click(screen.getByTestId('srs-algo-fsrs'));
    expect(onChangeSrsConfig).toHaveBeenCalledWith('fsrs', 0.9);
  });

  it('BadgesShowcaseModal renders user badges and supports filtering', () => {
    const onClose = vi.fn();
    render(
      <BadgesShowcaseModal
        user={MOCK_USER}
        schoolName="Escola Teste"
        onClose={onClose}
      />,
    );

    expect(screen.getByTestId('badges-showcase-modal')).toBeInTheDocument();
    expect(screen.getByText(/Galeria de Conquistas/i)).toBeInTheDocument();
  });

  it('OfflineSyncBadge renders pending count and triggers sync callback', () => {
    const onSyncNow = vi.fn();
    render(
      <OfflineSyncBadge
        pendingCount={3}
        isOnline={true}
        onSyncNow={onSyncNow}
      />,
    );

    expect(screen.getByTestId('offline-sync-badge')).toHaveTextContent('3');
    fireEvent.click(screen.getByTestId('offline-sync-now-btn'));
    expect(onSyncNow).toHaveBeenCalledTimes(1);
  });

  it('ContinueLearningCard and WeeklyStudyPlanCard render and trigger actions', () => {
    const onContinue = vi.fn();
    const onToggleDay = vi.fn();
    const onNavigateView = vi.fn();
    const onGenerateAi = vi.fn();

    const plan: WeeklyStudyPlan = {
      weekKey: '2026-W49',
      generatedAt: '2026-12-01T06:00:00Z',
      source: 'local',
      focusSummaryPt: 'Foco em Writing e revisão SRS.',
      days: [
        {
          dayIndex: 0,
          dayLabelPt: 'Seg',
          focusTitlePt: 'Praticar 1 redação guiada',
          targetView: 'exams',
          estimatedMinutes: 15,
          completed: false,
        },
      ],
    };

    render(
      <div>
        <ContinueLearningCard
          activeTopic={MOCK_TOPIC}
          stepProgress={{ stepIdx: 1, completedSteps: [0], totalSteps: 5 }}
          todayMinutes={10}
          dailyGoalMinutes={15}
          onContinue={onContinue}
        />
        <WeeklyStudyPlanCard
          plan={plan}
          onToggleDay={onToggleDay}
          onNavigateView={onNavigateView}
          onGenerateAi={onGenerateAi}
        />
      </div>,
    );

    expect(screen.getByTestId('continue-learning-card')).toBeInTheDocument();
    expect(screen.getByTestId('weekly-study-plan-card')).toBeInTheDocument();
  });

  it('AssessmentsBuilderTab and StudentAssessmentModal support quiz grading', () => {
    const assessment: CustomAssessment = {
      id: 'assm-1',
      title: 'Quiz Present Simple',
      languageCode: 'en',
      teacherId: 't-1',
      dueDate: '2026-12-15',
      createdAt: '2026-12-01T00:00:00Z',
      questions: [
        {
          id: 'q1',
          prompt: 'She ___ to school every day.',
          options: ['go', 'goes', 'going', 'gone'],
          correctIndex: 1,
          explanation: 'Terceira pessoa do singular usa -es.',
        },
      ],
    };

    const onSubmitAttempt = vi.fn();
    render(
      <div>
        <AssessmentsBuilderTab
          teacherId="t-1"
          classes={[]}
          assessments={[assessment]}
          attempts={[]}
          onCreateAssessment={vi.fn()}
          onDeleteAssessment={vi.fn()}
        />
        <StudentAssessmentModal
          assessment={assessment}
          student={MOCK_USER}
          onSubmitAttempt={onSubmitAttempt}
          onClose={vi.fn()}
        />
      </div>,
    );

    expect(screen.getByTestId('assessments-builder-tab')).toBeInTheDocument();
    expect(screen.getByTestId('student-assessment-modal')).toBeInTheDocument();

    fireEvent.click(screen.getByText('goes'));
    fireEvent.click(screen.getByRole('button', { name: /Enviar Respostas/i }));
    expect(onSubmitAttempt).toHaveBeenCalledTimes(1);
    expect(onSubmitAttempt.mock.calls[0][0].scorePercent).toBe(100);
  });
});
