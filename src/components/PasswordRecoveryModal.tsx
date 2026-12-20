/**
 * @file src/components/PasswordRecoveryModal.tsx
 * @description Modal de redefinição de senha acionado após link de recuperação (?recovery=1 / evento PASSWORD_RECOVERY do Supabase).
 * @exports PasswordRecoveryModal
 */
import { useState } from 'react';
import { CheckCircle2, KeyRound, X } from 'lucide-react';
import { useAccessibleModal } from '../hooks/useAccessibleModal';

interface PasswordRecoveryModalProps {
  open: boolean;
  onClose: () => void;
  onSavePassword: (newPassword: string) => Promise<{ ok: boolean; error?: string }>;
}

export function PasswordRecoveryModal({
  open,
  onClose,
  onSavePassword,
}: PasswordRecoveryModalProps) {
  const handleClose = () => {
    setNewPassword('');
    setConfirmPassword('');
    setError('');
    setSaved(false);
    setSaving(false);
    onClose();
  };

  const { dialogRef, dialogProps } = useAccessibleModal({ open, onClose: handleClose });
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  if (!open) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (newPassword.length < 6) {
      setError('A nova senha deve ter pelo menos 6 caracteres.');
      return;
    }
    if (newPassword !== confirmPassword) {
      setError('As duas senhas digitadas não coincidem.');
      return;
    }
    setSaving(true);
    const res = await onSavePassword(newPassword);
    setSaving(false);
    if (!res.ok) {
      setError(res.error ?? 'Não foi possível redefinir a senha.');
      return;
    }
    setSaved(true);
    setNewPassword('');
    setConfirmPassword('');
  };

  return (
    <div
      data-testid="password-recovery-modal"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm"
    >
      <div
        ref={dialogRef}
        {...dialogProps}
        aria-labelledby="password-recovery-title"
        className="w-full max-w-md rounded-3xl border border-slate-800 bg-slate-900 p-6 text-slate-100 shadow-2xl"
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-blue-500/15 text-blue-400">
              <KeyRound className="h-5 w-5" />
            </div>
            <div>
              <h2
                id="password-recovery-title"
                className="font-display text-lg font-extrabold text-white"
              >
                Definir nova senha
              </h2>
              <p className="text-xs text-slate-400">
                Recuperação de acesso à sua conta FluentBridge
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Fechar"
            className="rounded-xl p-1.5 text-slate-400 transition hover:bg-slate-800 hover:text-white cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {saved ? (
          <div className="mt-5 space-y-4">
            <div className="flex items-start gap-2.5 rounded-2xl border border-emerald-500/40 bg-emerald-950/50 p-4 text-xs leading-relaxed text-emerald-200">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
              <span>
                Sua senha foi atualizada com sucesso! Agora você já pode entrar usando seu e-mail e a nova senha.
              </span>
            </div>
            <button
              type="button"
              onClick={handleClose}
              className="w-full rounded-xl bg-blue-600 py-2.5 text-sm font-bold text-white transition hover:bg-blue-500 cursor-pointer"
            >
              Continuar
            </button>
          </div>
        ) : (
          <form onSubmit={(e) => void handleSubmit(e)} className="mt-5 space-y-4">
            <div>
              <label className="text-xs font-bold text-slate-300">
                Nova senha (mín. 6 caracteres)
              </label>
              <input
                type="password"
                required
                minLength={6}
                autoComplete="new-password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="Digite a nova senha"
                className="mt-1.5 w-full rounded-xl border border-slate-700/80 bg-slate-950/80 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-300">
                Confirmar nova senha
              </label>
              <input
                type="password"
                required
                minLength={6}
                autoComplete="new-password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Repita a nova senha"
                className="mt-1.5 w-full rounded-xl border border-slate-700/80 bg-slate-950/80 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none"
              />
            </div>

            {error && (
              <p className="rounded-xl border border-rose-500/40 bg-rose-950/60 px-3.5 py-2.5 text-xs font-medium text-rose-200">
                {error}
              </p>
            )}

            <div className="flex items-center justify-end gap-2 pt-1">
              <button
                type="button"
                onClick={handleClose}
                className="rounded-xl border border-slate-700 bg-slate-800/70 px-4 py-2.5 text-xs font-bold text-slate-300 transition hover:bg-slate-800 hover:text-white cursor-pointer"
              >
                Cancelar
              </button>
              <button
                type="submit"
                disabled={saving}
                className="rounded-xl bg-blue-600 px-5 py-2.5 text-xs font-bold text-white transition hover:bg-blue-500 disabled:opacity-60 cursor-pointer"
              >
                {saving ? 'Salvando...' : 'Salvar nova senha'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
