/**
 * @file src/components/AccountSecurityCard.tsx
 * @description Cartão de segurança da conta para visualizar provedores vinculados (Google/E-mail) e definir ou atualizar senha local/Supabase.
 * @exports AccountSecurityCard
 */
import { useState } from 'react';
import { CheckCircle2, KeyRound, ShieldCheck } from 'lucide-react';
import type { UserProfile } from '../types/learning';

interface AccountSecurityCardProps {
  currentUser?: UserProfile;
  user?: UserProfile;
  onSetOrUpdatePassword?: (
    newPassword: string,
  ) => Promise<{ ok: boolean; error?: string }>;
  onSavePassword?: (
    newPassword: string,
  ) => Promise<{ ok: boolean; error?: string }>;
}

export function AccountSecurityCard({
  currentUser,
  user,
  onSetOrUpdatePassword,
  onSavePassword,
}: AccountSecurityCardProps) {
  const activeUser = currentUser ?? user;
  const savePasswordFn = onSetOrUpdatePassword ?? onSavePassword;
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [saving, setSaving] = useState(false);

  if (!activeUser) return null;

  const hasGoogle = Boolean(activeUser.authProviders?.includes('google'));
  const hasPassword = Boolean(
    activeUser.hasPasswordAuth ||
      activeUser.authProviders?.includes('password') ||
      activeUser.password,
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    if (!savePasswordFn) {
      setError('Alteração de senha indisponível no momento.');
      return;
    }
    if (password.length < 6) {
      setError('A senha deve ter pelo menos 6 caracteres.');
      return;
    }
    if (password !== confirmPassword) {
      setError('As duas senhas digitadas não coincidem.');
      return;
    }
    setSaving(true);
    const res = await savePasswordFn(password);
    setSaving(false);
    if (!res.ok) {
      setError(res.error ?? 'Não foi possível salvar a senha.');
      return;
    }
    setPassword('');
    setConfirmPassword('');
    setSuccess(
      hasPassword
        ? 'Senha atualizada com sucesso!'
        : 'Senha definida! Agora você pode entrar com Google ou com e-mail e senha.',
    );
  };

  return (
    <section
      data-testid="account-security-card"
      className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-500/15 dark:text-blue-400">
            <ShieldCheck className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">
              Segurança da Conta e Acesso
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {hasPassword
                ? 'Atualize sua senha de acesso por e-mail quando desejar.'
                : 'Sua conta usa login Google. Defina uma senha para entrar também com e-mail e senha.'}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-bold">
          {hasGoogle && (
            <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-emerald-700 dark:text-emerald-300">
              Google conectado
            </span>
          )}
          <span
            className={`rounded-full border px-2.5 py-0.5 ${
              hasPassword
                ? 'border-blue-500/30 bg-blue-500/10 text-blue-700 dark:text-blue-300'
                : 'border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-300'
            }`}
          >
            {hasPassword ? 'Senha ativa' : 'Sem senha definida'}
          </span>
        </div>
      </div>

      <form onSubmit={(e) => void handleSubmit(e)} className="mt-4 space-y-3">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
              {hasPassword ? 'Nova senha (mín. 6 caracteres)' : 'Definir senha (mín. 6 caracteres)'}
            </label>
            <input
              data-testid="account-set-password-input"
              type="password"
              required
              minLength={6}
              autoComplete="new-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Mínimo 6 caracteres"
              className="mt-1 w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
              Confirmar senha
            </label>
            <input
              data-testid="account-confirm-password-input"
              type="password"
              required
              minLength={6}
              autoComplete="new-password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Repita a senha"
              className="mt-1 w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
            />
          </div>
        </div>

        {error && (
          <p className="rounded-xl border border-rose-500/40 bg-rose-50 px-3 py-2 text-xs font-medium text-rose-700 dark:bg-rose-950/60 dark:text-rose-200">
            {error}
          </p>
        )}

        {success && (
          <p className="flex items-center gap-2 rounded-xl border border-emerald-500/40 bg-emerald-50 px-3 py-2 text-xs font-medium text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-200">
            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500" />
            <span>{success}</span>
          </p>
        )}

        <div className="flex justify-end">
          <button
            data-testid="account-save-password-btn"
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2 text-xs font-bold text-white transition hover:bg-blue-500 disabled:opacity-60 cursor-pointer"
          >
            <KeyRound className="h-3.5 w-3.5" />
            <span>
              {saving
                ? 'Salvando...'
                : hasPassword
                  ? 'Atualizar senha'
                  : 'Definir senha'}
            </span>
          </button>
        </div>
      </form>
    </section>
  );
}
