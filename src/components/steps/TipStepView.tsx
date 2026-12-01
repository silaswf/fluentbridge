/**
 * @file src/components/steps/TipStepView.tsx
 * @description Visualização de etapa de dica pedagógica (tip) com fórmula gramatical, exemplos com áudio e alerta de falsos cognatos/erros comuns.
 * @exports TipStepView
 */
import { AlertCircle } from 'lucide-react';
import type { LanguageCode, TipStep } from '../../types/learning';
import { DualAudioButtons } from '../DualAudioButtons';
import { TIP_CATEGORY_META } from '../SkillBadge';

interface TipStepViewProps {
  step: TipStep;
  languageCode?: LanguageCode;
}

export function TipStepView({ step, languageCode }: TipStepViewProps) {
  const catMeta = TIP_CATEGORY_META[step.tip.category];
  const CatIcon = catMeta.Icon;

  return (
    <div className="animate-fade-up rounded-3xl border border-amber-200/90 bg-white p-6 shadow-xs sm:p-7">
      <span
        className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold ${catMeta.bg} ${catMeta.text}`}
      >
        <CatIcon className="h-3.5 w-3.5" />
        {catMeta.label}
      </span>

      <h2 className="mt-3 font-display text-xl font-extrabold text-slate-900 sm:text-2xl">
        {step.tip.title}
      </h2>
      <p className="mt-2 rounded-xl bg-amber-50/70 px-3.5 py-2.5 text-sm font-semibold text-amber-950">
        {step.tip.summary}
      </p>
      <p className="mt-4 whitespace-pre-line text-sm leading-relaxed text-slate-700">
        {step.tip.details}
      </p>

      {step.tip.grammarFormula && (
        <div className="mt-4 space-y-1.5 rounded-2xl border border-dashed border-emerald-300 bg-emerald-50/70 p-4 font-mono text-xs text-emerald-950">
          <p>{step.tip.grammarFormula.aff}</p>
          <p>{step.tip.grammarFormula.neg}</p>
          <p>{step.tip.grammarFormula.int}</p>
          {step.tip.grammarFormula.keywords && (
            <p className="pt-1 font-sans text-[11px] font-semibold text-emerald-800">
              🔑 Sinais comuns: {step.tip.grammarFormula.keywords}
            </p>
          )}
        </div>
      )}

      <div className="mt-5 space-y-3">
        <p className="text-xs font-bold tracking-wide text-slate-400 uppercase">
          Exemplos na prática (clique para ouvir)
        </p>
        {step.tip.examples.map((ex, idx) => (
          <div
            key={idx}
            className="flex flex-col justify-between gap-2.5 rounded-2xl border border-slate-200/90 bg-slate-50/70 p-3.5 sm:flex-row sm:items-center"
          >
            <div className="space-y-0.5">
              <p className="text-sm font-bold text-slate-900">{ex.en}</p>
              <p className="text-xs text-slate-600">{ex.pt}</p>
            </div>
            <DualAudioButtons
              text={ex.en}
              languageCode={languageCode}
              size="xs"
            />
          </div>
        ))}
      </div>

      {step.tip.warning && (
        <div
          data-testid="tip-warning-box"
          className="tip-warning-box mt-5 flex items-start gap-2.5 rounded-2xl p-3.5 text-xs leading-relaxed font-medium"
        >
          <AlertCircle className="tip-warning-icon mt-0.5 h-4 w-4 shrink-0" />
          <div>
            <span className="font-bold">Atenção brasileiro: </span>
            {step.tip.warning}
          </div>
        </div>
      )}
    </div>
  );
}
