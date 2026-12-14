// @vitest-environment jsdom
/**
 * @file src/utils/__tests__/ux19To25.test.tsx
 * @description Testes de regressão cobrindo UX-19 (23 modais acessíveis + hook useAccessibleModal), UX-20 (cobertura Dark Mode explícita), UX-21 (5 hubs colapsáveis na Sidebar) e UX-23 (saneamento de overflow-y-auto em painéis).
 */
import fs from 'node:fs';
import path from 'node:path';
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { BookOpen, GraduationCap, MessageSquare, Shield, Trophy, Users } from 'lucide-react';
import { useAccessibleModal } from '../../hooks/useAccessibleModal';
import { SidebarNavItems, SIDEBAR_HUBS } from '../../components/sidebar/SidebarNavItems';

function walkTsx(dir: string, out: string[] = []): string[] {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walkTsx(p, out);
    else if (e.name.endsWith('.tsx')) out.push(p);
  }
  return out;
}

function ModalHarness({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { dialogRef, dialogProps } = useAccessibleModal({ open, onClose });
  if (!open) return null;
  return (
    <div ref={dialogRef} {...dialogProps} aria-label="Teste modal">
      <button type="button" data-testid="m-first">First</button>
      <button type="button" data-testid="m-last">Last</button>
    </div>
  );
}

describe('UX-19..UX-25', () => {
  it('UX-19: hook useAccessibleModal aplica role="dialog", Escape, Focus Trap e returnFocus', () => {
    const onClose = vi.fn();
    const { rerender } = render(
      <>
        <button type="button" data-testid="opener">Open</button>
        <ModalHarness open={false} onClose={onClose} />
      </>,
    );
    const opener = screen.getByTestId('opener');
    opener.focus();

    rerender(
      <>
        <button type="button" data-testid="opener">Open</button>
        <ModalHarness open={true} onClose={onClose} />
      </>,
    );
    const dialog = screen.getByRole('dialog');
    expect(dialog.getAttribute('aria-modal')).toBe('true');

    const first = screen.getByTestId('m-first');
    const last = screen.getByTestId('m-last');
    expect(document.activeElement).toBe(first);

    // Tab wrap from last -> first
    last.focus();
    fireEvent.keyDown(window, { key: 'Tab' });
    expect(document.activeElement).toBe(first);

    // Shift+Tab wrap from first -> last
    fireEvent.keyDown(window, { key: 'Tab', shiftKey: true });
    expect(document.activeElement).toBe(last);

    // Escape triggers onClose
    fireEvent.keyDown(window, { key: 'Escape' });
    expect(onClose).toHaveBeenCalledTimes(1);

    // Closing restores focus to opener
    rerender(
      <>
        <button type="button" data-testid="opener">Open</button>
        <ModalHarness open={false} onClose={onClose} />
      </>,
    );
    expect(document.activeElement).toBe(opener);
  });

  it('UX-19: todos os 23 arquivos *Modal.tsx em src/components possuem contrato acessível', () => {
    const modals = walkTsx(path.join(process.cwd(), 'src/components')).filter((f) =>
      /Modal\.tsx$/.test(f),
    );
    expect(modals.length).toBeGreaterThanOrEqual(23);
    for (const file of modals) {
      const txt = fs.readFileSync(file, 'utf8');
      const usesHook = txt.includes('useAccessibleModal');
      const hasNative =
        txt.includes('role="dialog"') &&
        txt.includes('aria-modal') &&
        /Escape/.test(txt) &&
        /Tab/.test(txt);
      expect(usesHook || hasNative, `Modal sem contrato completo: ${file}`).toBe(true);
    }
  });

  it('UX-20: nenhum componente com fundo claro (bg-white >= 3) permanece sem dark:bg-', () => {
    const files = walkTsx(path.join(process.cwd(), 'src/components'));
    const offending: string[] = [];
    for (const file of files) {
      const txt = fs.readFileSync(file, 'utf8');
      const standaloneBgWhite = (txt.match(/\bbg-white(?![/\w-])/g) || []).length;
      const darkBg = (txt.match(/\bdark:bg-/g) || []).length;
      if (standaloneBgWhite >= 3 && darkBg === 0) {
        offending.push(path.relative(process.cwd(), file));
      }
    }
    expect(offending).toEqual([]);
  });

  it('UX-21: SidebarNavItems agrupa em 5 hubs temáticos + Gestão colapsáveis', () => {
    expect(SIDEBAR_HUBS.length).toBe(6);
    const onChangeView = vi.fn();
    render(
      <SidebarNavItems
        activeView="learn"
        isCollapsed={false}
        onChangeView={onChangeView}
        navItems={[
          { id: 'learn', label: 'Trilha de Aulas', shortLabel: 'Trilha', Icon: BookOpen },
          { id: 'tutor', label: 'Conversação IA', shortLabel: 'Tutor IA', Icon: MessageSquare },
          { id: 'immersion', label: 'Imersão', shortLabel: 'Imersão', Icon: GraduationCap },
          { id: 'community', label: 'Comunidade & Ligas', shortLabel: 'Comunidade', Icon: Users },
          { id: 'certificates', label: 'Certificados', shortLabel: 'Certificados', Icon: Trophy },
          { id: 'admin', label: 'Admin Mestre', shortLabel: 'Admin', Icon: Shield },
        ]}
      />,
    );
    const learnHub = screen.getByTestId('sidebar-hub-learn');
    expect(learnHub.getAttribute('aria-expanded')).toBe('true');
    fireEvent.click(learnHub);
    expect(learnHub.getAttribute('aria-expanded')).toBe('false');
    expect(screen.queryByRole('button', { name: 'Trilha de Aulas' })).toBeNull();
    fireEvent.click(learnHub);
    expect(screen.getByRole('button', { name: 'Trilha de Aulas' })).toBeTruthy();
  });

  it('UX-23: os 4 painéis saneados não usam overflow-y-auto', () => {
    const targets = [
      'src/components/admin/AdminHealthAndRetentionSection.tsx',
      'src/components/admin/AuditAndLatencyPanel.tsx',
      'src/components/admin/SchoolCoordinatorPanel.tsx',
      'src/components/student/Progress360Dashboard.tsx',
    ];
    for (const rel of targets) {
      const txt = fs.readFileSync(path.join(process.cwd(), rel), 'utf8');
      expect(txt.includes('overflow-y-auto'), `overflow-y-auto restante em ${rel}`).toBe(false);
    }
  });
});
