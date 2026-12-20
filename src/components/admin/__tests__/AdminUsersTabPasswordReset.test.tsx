/**
 * @file src/components/admin/__tests__/AdminUsersTabPasswordReset.test.tsx
 * @description Testes de componente para redefinição de senha na nuvem no AdminUsersTab (envio de e-mail oficial, definição direta com sucesso e aviso honesto em 503 sem fallback local silencioso).
 * @exports none
 */
// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { DEFAULT_PLATFORM_STATE } from '../../../data/platformDefaults';
import type { AdminPasswordResetResult } from '../../../utils/adminAuthClient';
import { AdminUsersTab } from '../AdminUsersTab';

describe('AdminUsersTab cloud password reset', () => {
  afterEach(() => {
    cleanup();
  });

  function renderWithStudent(overrides?: {
    onResetUserCloudPassword?: (
      userId: string,
      newPassword: string,
    ) => Promise<AdminPasswordResetResult>;
    onSendUserPasswordResetEmail?: (
      userId: string,
    ) => Promise<AdminPasswordResetResult>;
    onResetUserLocalPassword?: (userId: string, newPassword: string) => void;
  }) {
    const student = {
      ...DEFAULT_PLATFORM_STATE.users[0],
      id: 'student-test-1',
      name: 'Maria Aluna',
      email: 'maria@example.com',
      role: 'student' as const,
      isMasterAdmin: false,
    };
    const state = {
      ...DEFAULT_PLATFORM_STATE,
      users: [student],
    };
    const onResetUserLocalPassword = overrides?.onResetUserLocalPassword ?? vi.fn();
    render(
      <AdminUsersTab
        state={state}
        schools={[]}
        studentsCount={1}
        teachersCount={0}
        unlinkedCount={1}
        blockedCount={0}
        onLinkStudentToTeacher={vi.fn()}
        onUnlinkStudentFromTeacher={vi.fn()}
        onUpdateTeacherInviteCode={vi.fn()}
        onMoveUserClass={vi.fn()}
        onToggleUserRole={vi.fn()}
        onToggleBlockUser={vi.fn()}
        onResetUserLocalPassword={onResetUserLocalPassword}
        onResetUserCloudPassword={overrides?.onResetUserCloudPassword}
        onSendUserPasswordResetEmail={overrides?.onSendUserPasswordResetEmail}
        onDeleteUser={vi.fn()}
        onRequestConfirm={vi.fn()}
      />,
    );
    return { student, onResetUserLocalPassword };
  }

  it('envia e-mail oficial de redefinição e exibe confirmação', async () => {
    const onSendEmail = vi.fn(async () => ({
      ok: true,
      mode: 'email' as const,
      cloudSent: true,
    }));
    renderWithStudent({ onSendUserPasswordResetEmail: onSendEmail });

    fireEvent.click(screen.getByTestId('admin-reset-password-email-btn'));

    await waitFor(() => {
      expect(onSendEmail).toHaveBeenCalledWith('student-test-1');
    });
    expect(await screen.findByTestId('admin-password-feedback')).toHaveTextContent(
      /maria@example\.com/i,
    );
  });

  it('mostra aviso honesto em 503 sem chamar fallback local silencioso', async () => {
    const onCloudReset = vi.fn(async () => ({
      ok: false,
      mode: 'direct' as const,
      status: 503,
      cloudUpdated: false,
      reason: 'service_role_not_configured',
      error: 'Chave SUPABASE_SERVICE_ROLE_KEY não configurada no Cloudflare Worker.',
    }));
    const onLocalReset = vi.fn();
    renderWithStudent({
      onResetUserCloudPassword: onCloudReset,
      onResetUserLocalPassword: onLocalReset,
    });

    const input = screen.getByLabelText(/Nova senha para Maria Aluna/i);
    fireEvent.change(input, { target: { value: 'SenhaForte123' } });
    fireEvent.click(screen.getByTestId('admin-reset-password-direct-btn'));

    await waitFor(() => {
      expect(onCloudReset).toHaveBeenCalledWith('student-test-1', 'SenhaForte123');
    });
    expect(onLocalReset).not.toHaveBeenCalled();
    expect(await screen.findByTestId('admin-password-feedback')).toHaveTextContent(
      /SUPABASE_SERVICE_ROLE_KEY/i,
    );
  });
});
