/**
 * @file src/components/Onboarding60sModal.tsx
 * @description Modal de onboarding rápido em 60 segundos (3 etapas: objetivo, nível CEFR autoavaliado, minutos diários + idioma) salvando no perfil do usuário.
 * @exports Onboarding60sPayload, Onboarding60sModal
 */
import { useState } from 'react';
import { ArrowRight, CheckCircle2, Clock, Compass, Sparkles, X } from 'lucide-react';
import { useAccessibleModal } from '../hooks/useAccessibleModal';
import type {
  CEFRLevel,
  LanguageCode,
  LearningGoalType,
  UserProfile,
} from '../types/learning';

export interface Onboarding60sPayload {
  learningGoal: LearningGoalType;
  recommendedLevel: CEFRLevel;
  dailyGoalMinutes: number;
  activeLanguage: LanguageCode;
  onboarding60sCompleted: true;
}

interface Onboarding60sModalProps {
  open: boolean;
  currentUser?: Partial<UserProfile> | null;
  onComplete: (payload: Onboarding60sPayload) => void;
  onClose?: () => void;
}

const GOALS: Array<{ id: LearningGoalType; label: string; desc: string }> = [
  { id: 'travel', label: 'Viagens', desc: 'Aeroportos, hotéis e conversas reais' },
  { id: 'career', label: 'Carreira', desc: 'Reuniões, entrevistas e apresentações' },
  { id: 'exam', label: 'Certificação', desc: 'IELTS, TOEFL, DELE, DELF e afins' },
  { id: 'abroad', label: 'Morar fora', desc: 'Rotina, serviços e integração local' },
  { id: 'culture', label: 'Cultura & Lazer', desc: 'Filmes, séries, podcasts e leitura' },
];

const CEFR_LEVELS: Array<{ id: CEFRLevel; label: string }> = [
  { id: 'A1', label: 'A1 · Iniciante' },
  { id: 'A2', label: 'A2 · Básico' },
  { id: 'B1', label: 'B1 · Intermediário' },
  { id: 'B2', label: 'B2 · Avançado' },
  { id: 'C1', label: 'C1 · Proficiente' },
];

const LANGUAGES: Array<{ code: LanguageCode; label: string }> = [
  { code: 'en', label: 'Inglês' },
  { code: 'es', label: 'Espanhol' },
  { code: 'fr', label: 'Francês' },
  { code: 'de', label: 'Alemão' },
  { code: 'it', label: 'Italiano' },
  { code: 'pt', label: 'Português' },
  { code: 'ja', label: 'Japonês' },
  { code: 'zh', label: 'Mandarim' },
  { code: 'ru', label: 'Russo' },
  { code: 'ar', label: 'Árabe' },
  { code: 'nl', label: 'Holandês' },
  { code: 'af', label: 'Africâner' },
  { code: 'sv', label: 'Sueco' },
  { code: 'tr', label: 'Turco' },
  { code: 'he', label: 'Hebraico' },
  { code: 'nb', label: 'Norueguês' },
  { code: 'da', label: 'Dinamarquês' },
];

const DAILY_MINUTES_OPTIONS = [5, 15, 30, 45] as const;

export function Onboarding60sModal({
  open,
  currentUser,
  onComplete,
  onClose,
}: Onboarding60sModalProps) {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [goal, setGoal] = useState<LearningGoalType>(
    currentUser?.learningGoal ?? 'career',
  );
  const [level, setLevel] = useState<CEFRLevel>(
    currentUser?.recommendedLevel ?? 'A2',
  );
  const { dialogRef, dialogProps } = useAccessibleModal({ open, onClose });
  const [dailyMinutes, setDailyMinutes] = useState<number>(
    currentUser?.dailyGoalMinutes ?? 15,
  );
  const [language, setLanguage] = useState<LanguageCode>(
    currentUser?.activeLanguage ?? 'en',
  );

  if (!open) return null;

  const handleFinish = () => {
    onComplete({
      learningGoal: goal,
      recommendedLevel: level,
      dailyGoalMinutes: dailyMinutes,
      activeLanguage: language,
      onboarding60sCompleted: true,
    });
  };

  return (
    <div
      data-testid="onboarding-60s-modal"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        {...dialogProps}
        aria-label="Personalize sua trilha de fluência"
        className="fb-card-primary w-full max-w-lg space-y-5 p-6 shadow-2xl dark:border-slate-700 dark:bg-slate-900"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <span className="inline-flex items-center gap-1 rounded-full bg-indigo-50 px-2.5 py-0.5 font-mono text-[11px] font-bold text-indigo-700">
              <Clock className="h-3 w-3" />
              <span>Setup em 60s · Etapa {step} de 3</span>
            </span>
            <h2 className="mt-1 font-display text-lg font-extrabold text-slate-900">
              Personalize sua trilha de fluência
            </h2>
          </div>
          {onClose && (
            <button
              type="button"
              onClick={onClose}
              aria-label="Fechar onboarding"
              className="rounded-xl p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          )}
        </div>

        {step === 1 && (
          <div className="space-y-2.5">
            <p className="flex items-center gap-1.5 text-xs font-bold text-slate-700">
              <Compass className="h-4 w-4 text-indigo-600" />
              <span>1. Qual é o seu objetivo principal?</span>
            </p>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {GOALS.map((g) => (
                <button
                  key={g.id}
                  type="button"
                  onClick={() => setGoal(g.id)}
                  className={`rounded-xl border p-3 text-left transition cursor-pointer ${
                    goal === g.id
                      ? 'border-indigo-500 bg-indigo-50 ring-2 ring-indigo-200'
                      : 'border-slate-200 bg-white hover:bg-slate-50'
                  }`}
                >
                  <p className="text-xs font-extrabold text-slate-900">{g.label}</p>
                  <p className="mt-0.5 text-[11px] text-slate-500">{g.desc}</p>
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-2.5">
            <p className="flex items-center gap-1.5 text-xs font-bold text-slate-700">
              <Sparkles className="h-4 w-4 text-indigo-600" />
              <span>2. Como você avalia seu nível atual (CEFR)?</span>
            </p>
            <div className="grid grid-cols-1 gap-2">
              {CEFR_LEVELS.map((lvl) => (
                <button
                  key={lvl.id}
                  type="button"
                  onClick={() => setLevel(lvl.id)}
                  className={`rounded-xl border px-3.5 py-2.5 text-left text-xs font-bold transition cursor-pointer ${
                    level === lvl.id
                      ? 'border-indigo-500 bg-indigo-50 text-indigo-900 ring-2 ring-indigo-200'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {lvl.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-4">
            <div className="space-y-2">
              <p className="text-xs font-bold text-slate-700">
                3a. Meta diária de estudo (minutos/dia)
              </p>
              <div className="grid grid-cols-4 gap-2">
                {DAILY_MINUTES_OPTIONS.map((mins) => (
                  <button
                    key={mins}
                    type="button"
                    onClick={() => setDailyMinutes(mins)}
                    className={`rounded-xl border py-2 font-mono text-xs font-extrabold transition cursor-pointer ${
                      dailyMinutes === mins
                        ? 'border-indigo-500 bg-indigo-600 text-white'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {mins} min
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <label
                htmlFor="onboarding-60s-language"
                className="block text-xs font-bold text-slate-700"
              >
                3b. Idioma principal
              </label>
              <select
                id="onboarding-60s-language"
                value={language}
                onChange={(e) => setLanguage(e.target.value as LanguageCode)}
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-xs font-bold text-slate-800"
              >
                {LANGUAGES.map((lang) => (
                  <option key={lang.code} value={lang.code}>
                    {lang.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        )}

        <div className="flex items-center justify-between gap-3 pt-2">
          {step > 1 ? (
            <button
              type="button"
              onClick={() => setStep((s) => (s === 3 ? 2 : 1))}
              className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              Voltar
            </button>
          ) : (
            <span />
          )}

          {step < 3 ? (
            <button
              type="button"
              onClick={() => setStep((s) => (s === 1 ? 2 : 3))}
              className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-bold text-white hover:bg-indigo-700 cursor-pointer"
            >
              <span>Continuar</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          ) : (
            <button
              type="button"
              onClick={handleFinish}
              className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-700 cursor-pointer"
            >
              <CheckCircle2 className="h-3.5 w-3.5" />
              <span>Concluir setup</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
