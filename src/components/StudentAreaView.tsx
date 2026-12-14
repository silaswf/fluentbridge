/**
 * @file src/components/StudentAreaView.tsx
 * @description Área do Aluno unificada: abas Meu Progresso 360°, Meu Perfil & Personalização (nome, avatar, tema, contraste AAA, fonte, idioma UI, meta diária, vínculo docente) e Conta & Segurança.
 * @exports StudentAreaView, StudentAreaViewProps
 */
import { useState } from 'react';
import {
  Contrast,
  Link2,
  Palette,
  Save,
  Settings,
  Shield,
  TrendingUp,
  User,
} from 'lucide-react';
import type { UserProfile } from '../types/learning';
import { FONT_SCALE_LABELS, type FontScale } from '../utils/accessibility';
import type { UiLocale } from '../utils/i18n';
import type { ThemeMode } from '../utils/theme';
import { AccountSecurityCard } from './AccountSecurityCard';
import { Progress360Dashboard } from './student/Progress360Dashboard';

export type StudentAreaTab = 'progress' | 'profile' | 'security';

export interface StudentAreaViewProps {
  user: UserProfile;
  teacherName?: string;
  schoolName?: string;
  themeMode: ThemeMode;
  uiLocale: UiLocale;
  fontScale: FontScale;
  highContrast?: boolean;
  initialTab?: StudentAreaTab;
  onUpdateProfile: (patch: Partial<UserProfile>) => void;
  onChangeThemeMode: (mode: ThemeMode) => void;
  onChangeUiLocale: (locale: UiLocale) => void;
  onChangeFontScale: (scale: FontScale) => void;
  onToggleHighContrast?: (enabled: boolean) => void;
  onOpenTeacherLink?: () => void;
  onOpenSettings?: () => void;
  onStartMicroLesson?: () => void;
  onStartOnboarding60s?: () => void;
  onSetOrUpdatePassword?: (
    newPassword: string,
  ) => Promise<{ ok: boolean; error?: string }>;
}

const AVATAR_COLORS = [
  '#116DFF',
  '#059669',
  '#7C3AED',
  '#E11D48',
  '#D97706',
  '#0D9488',
];

export function StudentAreaView({
  user,
  teacherName,
  schoolName,
  themeMode,
  uiLocale,
  fontScale,
  highContrast = Boolean(user.highContrastMode),
  initialTab = 'progress',
  onUpdateProfile,
  onChangeThemeMode,
  onChangeUiLocale,
  onChangeFontScale,
  onToggleHighContrast,
  onOpenTeacherLink,
  onOpenSettings,
  onStartMicroLesson,
  onStartOnboarding60s,
  onSetOrUpdatePassword,
}: StudentAreaViewProps) {
  const [tab, setTab] = useState<StudentAreaTab>(initialTab);
  const [nameInput, setNameInput] = useState(user.name);
  const [avatarColor, setAvatarColor] = useState(user.avatarColor || '#116DFF');
  const [dailyGoalMinutes, setDailyGoalMinutes] = useState(
    user.dailyGoalMinutes || 15,
  );
  const [savedFeedback, setSavedFeedback] = useState(false);

  const handleSaveProfile = () => {
    onUpdateProfile({
      name: nameInput.trim() || user.name,
      avatarColor,
      dailyGoalMinutes: Math.max(5, Math.min(180, Number(dailyGoalMinutes) || 15)),
    });
    setSavedFeedback(true);
    window.setTimeout(() => setSavedFeedback(false), 2500);
  };

  return (
    <div data-testid="student-area-view" className="mx-auto max-w-6xl space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="flex items-center gap-3.5">
          <span
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl font-display text-lg font-extrabold text-white shadow-xs"
            style={{ backgroundColor: avatarColor }}
          >
            {(nameInput || user.name).slice(0, 2).toUpperCase()}
          </span>
          <div>
            <h1 className="font-display text-2xl font-extrabold text-slate-900 dark:text-slate-100">
              Área do Aluno
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {user.name} · {schoolName ?? 'FluentBridge Academy'}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5 rounded-2xl border border-slate-200 bg-white p-1.5 shadow-2xs dark:border-slate-700 dark:bg-slate-900">
          <button
            type="button"
            data-testid="student-area-tab-progress"
            onClick={() => setTab('progress')}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-bold transition cursor-pointer ${
              tab === 'progress'
                ? 'bg-blue-600 text-white'
                : 'text-slate-600 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-800'
            }`}
          >
            <TrendingUp className="h-4 w-4" />
            <span>Meu Progresso 360°</span>
          </button>
          <button
            type="button"
            data-testid="student-area-tab-profile"
            onClick={() => setTab('profile')}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-bold transition cursor-pointer ${
              tab === 'profile'
                ? 'bg-blue-600 text-white'
                : 'text-slate-600 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-800'
            }`}
          >
            <User className="h-4 w-4" />
            <span>Meu Perfil &amp; Personalização</span>
          </button>
          <button
            type="button"
            data-testid="student-area-tab-security"
            onClick={() => setTab('security')}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-bold transition cursor-pointer ${
              tab === 'security'
                ? 'bg-blue-600 text-white'
                : 'text-slate-600 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-800'
            }`}
          >
            <Shield className="h-4 w-4" />
            <span>Conta &amp; Segurança</span>
          </button>
        </div>
      </div>

      {tab === 'progress' && (
        <Progress360Dashboard
          user={user}
          onStartMicroLesson={onStartMicroLesson}
          onStartOnboarding60s={onStartOnboarding60s}
        />
      )}

      {tab === 'profile' && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Identity & Study Goal */}
          <section className="space-y-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-700 dark:bg-slate-900">
            <h2 className="flex items-center gap-2 font-display text-lg font-bold text-slate-900 dark:text-slate-100">
              <Palette className="h-5 w-5 text-blue-600" />
              <span>Identidade &amp; Meta Diária</span>
            </h2>

            <div>
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                Nome de exibição
              </label>
              <input
                data-testid="student-profile-name-input"
                value={nameInput}
                onChange={(e) => setNameInput(e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                Cor do Avatar
              </label>
              <div className="mt-2 flex flex-wrap items-center gap-2">
                {AVATAR_COLORS.map((color) => (
                  <button
                    key={color}
                    type="button"
                    aria-label={`Selecionar cor ${color}`}
                    onClick={() => setAvatarColor(color)}
                    className={`h-8 w-8 rounded-full transition cursor-pointer ${
                      avatarColor === color
                        ? 'ring-2 ring-slate-900 ring-offset-2 dark:ring-white'
                        : 'opacity-80 hover:opacity-100'
                    }`}
                    style={{ backgroundColor: color }}
                  />
                ))}
                <input
                  type="color"
                  aria-label="Cor personalizada do avatar"
                  value={avatarColor}
                  onChange={(e) => setAvatarColor(e.target.value)}
                  className="h-8 w-10 cursor-pointer rounded-lg border border-slate-200 bg-transparent p-0.5"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                Meta diária de estudo (minutos)
              </label>
              <div className="mt-2 flex flex-wrap items-center gap-2">
                {[5, 10, 15, 20, 30, 45, 60].map((mins) => (
                  <button
                    key={mins}
                    type="button"
                    onClick={() => setDailyGoalMinutes(mins)}
                    className={`rounded-xl px-3 py-1.5 font-mono text-xs font-bold transition cursor-pointer ${
                      dailyGoalMinutes === mins
                        ? 'bg-blue-600 text-white'
                        : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                    }`}
                  >
                    {mins} min
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                data-testid="student-profile-save-btn"
                onClick={handleSaveProfile}
                className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-blue-700 cursor-pointer"
              >
                <Save className="h-4 w-4" />
                <span>Salvar Perfil</span>
              </button>
              {savedFeedback && (
                <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400">
                  Perfil atualizado!
                </span>
              )}
            </div>

            {onOpenTeacherLink && (
              <div className="border-t border-slate-100 pt-4 dark:border-slate-800">
                <p className="text-xs font-bold text-slate-700 dark:text-slate-300">
                  Vínculo Docente / Turma
                </p>
                <p className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
                  {user.assignedTeacherId
                    ? `Vinculado(a) a: ${teacherName ?? 'Professor da Escola'}`
                    : 'Modo autônomo (sem vínculo docente ativo).'}
                </p>
                <button
                  type="button"
                  data-testid="student-area-teacher-link-btn"
                  onClick={onOpenTeacherLink}
                  className="mt-2.5 inline-flex items-center gap-1.5 rounded-xl border border-blue-200 bg-blue-50 px-3.5 py-2 text-xs font-bold text-blue-700 hover:bg-blue-100 dark:border-blue-800 dark:bg-blue-950/50 dark:text-blue-300 cursor-pointer"
                >
                  <Link2 className="h-3.5 w-3.5" />
                  <span>Gerenciar Vínculo com Professor / Turma</span>
                </button>
              </div>
            )}
          </section>

          {/* Appearance & Accessibility (resumo + delegação ao SettingsModal oficial) */}
          <section className="space-y-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-700 dark:bg-slate-900">
            <h2 className="flex items-center gap-2 font-display text-lg font-bold text-slate-900 dark:text-slate-100">
              <Contrast className="h-5 w-5 text-indigo-600" />
              <span>Preferências de Voz, Aparência &amp; Offline</span>
            </h2>

            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-2 dark:border-slate-700 dark:bg-slate-800/70">
                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Tema
                </p>
                <p className="mt-0.5 text-xs font-extrabold text-slate-800 dark:text-slate-100">
                  {themeMode === 'dark' ? 'Escuro' : themeMode === 'light' ? 'Claro' : 'Sistema'}
                </p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-2 dark:border-slate-700 dark:bg-slate-800/70">
                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Fonte
                </p>
                <p className="mt-0.5 font-mono text-xs font-extrabold text-slate-800 dark:text-slate-100">
                  {FONT_SCALE_LABELS[fontScale]}
                </p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-2 dark:border-slate-700 dark:bg-slate-800/70">
                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Idioma UI
                </p>
                <p className="mt-0.5 font-mono text-xs font-extrabold uppercase text-slate-800 dark:text-slate-100">
                  {uiLocale}
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-700 dark:bg-slate-800/60">
              <div>
                <p className="text-xs font-extrabold text-slate-900 dark:text-slate-100">
                  Alto Contraste WCAG AAA
                </p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  Aumenta bordas, contraste de textos e foco de teclado.
                </p>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={highContrast}
                data-testid="toggle-high-contrast-aaa"
                onClick={() => {
                  const next = !highContrast;
                  onToggleHighContrast?.(next);
                  onUpdateProfile({ highContrastMode: next });
                }}
                className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition cursor-pointer ${
                  highContrast ? 'bg-blue-600' : 'bg-slate-300 dark:bg-slate-600'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition ${
                    highContrast ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>

            {onOpenSettings ? (
              <button
                type="button"
                data-testid="student-open-settings-btn"
                onClick={onOpenSettings}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-blue-200 bg-blue-50 px-4 py-2.5 text-xs font-bold text-blue-700 hover:bg-blue-100 dark:border-blue-800 dark:bg-blue-950/60 dark:text-blue-200 dark:hover:bg-blue-900/60 cursor-pointer"
              >
                <Settings className="h-4 w-4" />
                <span>Abrir Configurações</span>
              </button>
            ) : (
              <div className="flex flex-wrap gap-2">
                {(['light', 'dark', 'system'] as ThemeMode[]).map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => onChangeThemeMode(mode)}
                    className={`rounded-xl border px-3 py-1.5 text-xs font-bold ${
                      themeMode === mode
                        ? 'border-blue-600 bg-blue-50 text-blue-700'
                        : 'border-slate-200 text-slate-600'
                    }`}
                  >
                    {mode === 'light' ? 'Claro' : mode === 'dark' ? 'Escuro' : 'Sistema'}
                  </button>
                ))}
                {(['sm', 'md', 'lg', 'xl'] as FontScale[]).map((sc) => (
                  <button
                    key={sc}
                    type="button"
                    onClick={() => onChangeFontScale(sc)}
                    className={`rounded-xl border px-2.5 py-1.5 text-xs font-bold ${
                      fontScale === sc
                        ? 'border-blue-600 bg-blue-600 text-white'
                        : 'border-slate-200 text-slate-600'
                    }`}
                  >
                    {FONT_SCALE_LABELS[sc]}
                  </button>
                ))}
                {(['pt', 'en', 'es'] as UiLocale[]).map((loc) => (
                  <button
                    key={loc}
                    type="button"
                    onClick={() => onChangeUiLocale(loc)}
                    className={`rounded-xl border px-2.5 py-1.5 text-xs font-bold uppercase ${
                      uiLocale === loc
                        ? 'border-blue-600 bg-blue-50 text-blue-700'
                        : 'border-slate-200 text-slate-600'
                    }`}
                  >
                    {loc}
                  </button>
                ))}
              </div>
            )}
          </section>
        </div>
      )}

      {tab === 'security' && (
        <div className="max-w-xl">
          <AccountSecurityCard
            currentUser={user}
            onSetOrUpdatePassword={onSetOrUpdatePassword}
          />
        </div>
      )}
    </div>
  );
}
