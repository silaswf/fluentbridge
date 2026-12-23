/**
 * @file src/components/__tests__/auditFixTeacherVoiceNote.test.tsx
 * @description Regressão da auditoria v26.1.3 (item 3): SubmissionsGradingTab persiste a URL assinada do upload da voz do professor, nunca a URL blob: local, e bloqueia salvar com upload pendente/falho.
 */
// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { StudentSubmission } from '../../types/learning';

const hoisted = vi.hoisted(() => ({
  uploadMock: vi.fn(),
  startRecordingMock: vi.fn(),
}));

vi.mock('../../utils/audioRecorder', () => ({
  isAudioRecordingSupported: () => true,
  startAudioRecording: (...args: unknown[]) => hoisted.startRecordingMock(...args),
}));

vi.mock('../../utils/audioDb', async (importOriginal) => {
  const actual = await importOriginal<typeof import('../../utils/audioDb')>();
  return { ...actual, saveAudioClip: vi.fn(async () => undefined) };
});

vi.mock('../../utils/cloudAudioStorage', async (importOriginal) => {
  const actual = await importOriginal<typeof import('../../utils/cloudAudioStorage')>();
  return {
    ...actual,
    uploadSpeakingAudioToCloud: (...args: unknown[]) => hoisted.uploadMock(...args),
  };
});

import { SubmissionsGradingTab } from '../teacher/SubmissionsGradingTab';

const SUB: StudentSubmission = {
  id: 'sub-1',
  studentId: 'stu-1',
  studentName: 'Ana Aluna',
  type: 'writing',
  languageCode: 'en',
  topicId: 'topic-1',
  topicTitle: 'Daily routine',
  promptPt: 'Escreva sobre sua rotina.',
  responseText: 'I wake up at seven.',
  createdAt: '2026-12-23',
  status: 'pending',
};

function renderTab(onGradeSubmission = vi.fn()) {
  render(
    <SubmissionsGradingTab
      submissions={[SUB]}
      classes={[]}
      selectedSub={SUB}
      loadedAudioUrl={null}
      feedbackDraft="Muito bem!"
      correctedDraft="I wake up at seven."
      badgeDraft="Ótima estrutura!"
      rubricDraft={{ clarity: 4, intonation: 4, rhythm: 4 }}
      filterType="all"
      filterClassId="ALL"
      onChangeFilterType={vi.fn()}
      onChangeFilterClassId={vi.fn()}
      onSelectSubmission={vi.fn()}
      onChangeFeedback={vi.fn()}
      onChangeCorrected={vi.fn()}
      onChangeBadge={vi.fn()}
      onChangeRubric={vi.fn()}
      onGradeSubmission={onGradeSubmission}
    />,
  );
  return onGradeSubmission;
}

async function recordVoiceNote() {
  hoisted.startRecordingMock.mockImplementation(
    async (opts: {
      onComplete: (blob: Blob, durationSec: number) => void;
    }) => {
      opts.onComplete(new Blob([new Uint8Array([1, 2, 3])], { type: 'audio/webm' }), 5);
      return { stop: vi.fn(), cancel: vi.fn() };
    },
  );
  fireEvent.click(screen.getByTestId('teacher-voice-note-btn'));
  await waitFor(() => expect(hoisted.uploadMock).toHaveBeenCalledTimes(1));
}

beforeEach(() => {
  hoisted.uploadMock.mockReset();
  hoisted.startRecordingMock.mockReset();
  URL.createObjectURL = vi.fn(() => 'blob:https://app.test/local-preview');
  URL.revokeObjectURL = vi.fn();
});

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

describe('auditoria item 3 — SubmissionsGradingTab', () => {
  it('salva teacherAudioNoteUrl assinada do upload, nunca blob:', async () => {
    hoisted.uploadMock.mockResolvedValue({
      audioPath: 'teacher-uid/speaking/teacher-note-sub-1.webm',
      audioUrl: 'https://supa.test/storage/v1/object/sign/fb-audio/x?token=t',
    });
    const onGrade = renderTab();
    await recordVoiceNote();
    await screen.findByText(/pronto para o aluno/i);

    fireEvent.click(screen.getByText(/Salvar correção/i));
    expect(onGrade).toHaveBeenCalledTimes(1);
    const payload = onGrade.mock.calls[0][1] as { teacherAudioNoteUrl?: string };
    expect(payload.teacherAudioNoteUrl).toBe(
      'https://supa.test/storage/v1/object/sign/fb-audio/x?token=t',
    );
    expect(payload.teacherAudioNoteUrl).not.toMatch(/^blob:/);
  });

  it('upload falho (sem URL persistível) bloqueia salvar e não grava referência quebrada', async () => {
    hoisted.uploadMock.mockResolvedValue({});
    const onGrade = renderTab();
    await recordVoiceNote();
    await screen.findByRole('alert');

    fireEvent.click(screen.getByText(/Salvar correção/i));
    expect(onGrade).not.toHaveBeenCalled();
  });

  it('upload pendente desabilita salvar até concluir', async () => {
    let resolveUpload: (v: { audioUrl: string }) => void = () => undefined;
    hoisted.uploadMock.mockImplementation(
      () =>
        new Promise((resolve) => {
          resolveUpload = resolve;
        }),
    );
    const onGrade = renderTab();
    await recordVoiceNote();

    const saveBtn = screen.getByText(/Salvar correção/i).closest('button');
    expect(saveBtn).toBeDisabled();
    fireEvent.click(saveBtn as HTMLButtonElement);
    expect(onGrade).not.toHaveBeenCalled();

    resolveUpload({ audioUrl: 'https://supa.test/sign/y?token=t' });
    await screen.findByText(/pronto para o aluno/i);
    expect(saveBtn).not.toBeDisabled();
  });
});
