// @vitest-environment jsdom
/**
 * @file src/components/__tests__/AuthScreen.a11y.test.tsx
 * @description Testes de acessibilidade da tela de autenticação (A11Y-NEW-01): garante que todos os inputs possuem id único e label htmlFor associado e erros usam role="alert".
 */
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { AuthScreen } from '../AuthScreen';

afterEach(() => {
  cleanup();
});

function assertAllInputsHaveUniqueLabels(container: HTMLElement) {
  const inputs = Array.from(container.querySelectorAll('input'));
  expect(inputs.length).toBeGreaterThan(0);
  const seenIds = new Set<string>();
  for (const input of inputs) {
    const id = input.getAttribute('id');
    expect(id, `Input sem id: ${input.outerHTML}`).toBeTruthy();
    expect(seenIds.has(id!), `ID duplicado: ${id}`).toBe(false);
    seenIds.add(id!);
    const label = container.querySelector(`label[for="${id}"]`);
    expect(label, `Label htmlFor="${id}" ausente`).not.toBeNull();
  }
}

describe('AuthScreen Accessibility (A11Y-NEW-01)', () => {
  const baseProps = {
    schoolName: 'FluentBridge Academy',
    teacherName: 'Prof. Silas',
    users: [],
    classes: [{ id: 'c1', name: 'Turma A1', code: 'TURMA-A1', level: 'A1' as const, schedule: '', description: '', createdAt: '2026-01-01', languageCode: 'en' as const }],
    cloudConfigured: true,
    onLogin: vi.fn(),
    onGoogleLogin: vi.fn(async () => ({ ok: true })),
    onRegister: vi.fn(async () => ({ ok: false, error: 'Erro de teste' })),
  };

  it('associa labels htmlFor/id em Login, Recuperação e Cadastro (Turma, VIP, Autônomo e Professor)', () => {
    const { container } = render(<AuthScreen {...baseProps} />);
    assertAllInputsHaveUniqueLabels(container);

    // Forgot password mode
    fireEvent.click(screen.getByTestId('auth-forgot-password-btn'));
    assertAllInputsHaveUniqueLabels(container);

    // Register mode (student class, vip, independent)
    fireEvent.click(screen.getByRole('button', { name: /criar conta/i }));
    assertAllInputsHaveUniqueLabels(container);

    fireEvent.click(screen.getByRole('button', { name: 'Aluno VIP' }));
    assertAllInputsHaveUniqueLabels(container);

    fireEvent.click(screen.getByRole('button', { name: 'Sem vínculo' }));
    assertAllInputsHaveUniqueLabels(container);

    // Teacher mode
    fireEvent.click(screen.getByRole('button', { name: /Sou Professor/i }));
    assertAllInputsHaveUniqueLabels(container);
  });

  it('anuncia erros de login com role="alert" e bloqueia fallback local quando cloudConfigured=true', async () => {
    const onEmailAuthLogin = vi.fn(async () => ({ ok: false, error: 'Credenciais inválidas.' }));
    const onLogin = vi.fn();
    render(
      <AuthScreen
        {...baseProps}
        onLogin={onLogin}
        onEmailAuthLogin={onEmailAuthLogin}
      />,
    );

    fireEvent.change(screen.getByLabelText('E-mail'), { target: { value: 'a@b.com' } });
    fireEvent.change(screen.getByLabelText('Senha'), { target: { value: 'wrongpass' } });
    fireEvent.click(screen.getByRole('button', { name: /Entrar na plataforma/i }));

    const alert = await screen.findByRole('alert');
    expect(alert.textContent).toContain('Credenciais inválidas');
    expect(onLogin).not.toHaveBeenCalled();
  });
});
