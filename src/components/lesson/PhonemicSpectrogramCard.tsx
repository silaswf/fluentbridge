/**
 * @file src/components/lesson/PhonemicSpectrogramCard.tsx
 * @description Cartão de espectrograma fonêmico com comparação visual de duração silábica e contorno de pitch (Nativo vs. Aluno), escore de alinhamento e dica de prosódia.
 * @exports PhonemicSpectrogramCard
 */
import { useMemo } from 'react';
import { Activity } from 'lucide-react';
import { analyzeSyllableEnvelopeAndPitch } from '../../utils/formantSpectrogram';

interface PhonemicSpectrogramCardProps {
  targetText: string;
  spokenText: string;
  audioEnergyBins?: number[];
}

export function PhonemicSpectrogramCard({
  targetText,
  spokenText,
  audioEnergyBins,
}: PhonemicSpectrogramCardProps) {
  const analysis = useMemo(
    () => analyzeSyllableEnvelopeAndPitch(targetText, spokenText, audioEnergyBins),
    [targetText, spokenText, audioEnergyBins],
  );

  if (analysis.bars.length === 0) {
    return null;
  }

  const maxDuration = Math.max(
    1,
    ...analysis.bars.flatMap((b) => [b.targetDurationMs, b.studentDurationMs]),
  );
  const maxPitch = Math.max(
    1,
    ...analysis.bars.flatMap((b) => [b.pitchContourTarget, b.pitchContourStudent]),
  );

  return (
    <div
      data-testid="phonemic-spectrogram-card"
      className="space-y-3 rounded-xl border border-indigo-200 bg-white/95 p-3.5 text-left shadow-2xs dark:border-indigo-800/80 dark:bg-slate-900"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-indigo-800 dark:text-indigo-300">
          <Activity className="h-3.5 w-3.5" />
          Espectrograma Silábico &amp; Contorno de Pitch
        </span>
        <div className="flex flex-wrap items-center gap-1.5 font-mono text-[11px] font-bold">
          <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-emerald-700 ring-1 ring-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:ring-emerald-800">
            Alinhamento {analysis.alignmentScore}%
          </span>
          <span className="rounded-full bg-blue-50 px-2.5 py-0.5 text-blue-700 ring-1 ring-blue-200 dark:bg-blue-950/60 dark:text-blue-300 dark:ring-blue-800">
            Pitch {analysis.pitchMatchScore}%
          </span>
        </div>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap items-center gap-4 text-[10px] font-bold text-slate-600 dark:text-slate-300">
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-xs bg-blue-600 dark:bg-blue-400" />
          Modelo Nativo
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-xs bg-emerald-600 dark:bg-emerald-400" />
          Sua Fala
        </span>
      </div>

      {/* Syllable Duration & Pitch Bars */}
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        {analysis.bars.slice(0, 12).map((bar) => {
          const targetDurPct = Math.max(12, Math.round((bar.targetDurationMs / maxDuration) * 100));
          const studentDurPct = Math.max(12, Math.round((bar.studentDurationMs / maxDuration) * 100));
          const targetPitchPct = Math.max(15, Math.round((bar.pitchContourTarget / maxPitch) * 100));
          const studentPitchPct = Math.max(15, Math.round((bar.pitchContourStudent / maxPitch) * 100));

          return (
            <div
              key={`${bar.index}-${bar.label}`}
              className="rounded-lg border border-slate-100 bg-slate-50/80 p-2 dark:border-slate-800 dark:bg-slate-800/50"
            >
              <div className="mb-1 flex items-center justify-between text-[11px] font-bold text-slate-800 dark:text-slate-200">
                <span className="font-mono">{bar.label}</span>
                <span className="font-mono text-[10px] text-slate-600 dark:text-slate-300">
                  {bar.targetDurationMs}ms vs {bar.studentDurationMs}ms
                </span>
              </div>

              {/* Duration bars */}
              <div className="space-y-1">
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700">
                  <div
                    className="h-full rounded-full bg-blue-600 dark:bg-blue-400"
                    style={{ width: `${targetDurPct}%` }}
                    title={`Duração nativa: ${bar.targetDurationMs}ms`}
                  />
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700">
                  <div
                    className="h-full rounded-full bg-emerald-600 dark:bg-emerald-400"
                    style={{ width: `${studentDurPct}%` }}
                    title={`Sua duração: ${bar.studentDurationMs}ms`}
                  />
                </div>
              </div>

              {/* Pitch contour mini comparison */}
              <div className="mt-1.5 flex items-center justify-between gap-2 text-[10px] text-slate-600 dark:text-slate-300">
                <span>Pitch</span>
                <div className="flex flex-1 items-center gap-1">
                  <div className="h-1 flex-1 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700">
                    <div
                      className="h-full rounded-full bg-indigo-500"
                      style={{ width: `${targetPitchPct}%` }}
                    />
                  </div>
                  <div className="h-1 flex-1 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700">
                    <div
                      className="h-full rounded-full bg-amber-500"
                      style={{ width: `${studentPitchPct}%` }}
                    />
                  </div>
                </div>
                <span className="font-mono text-[10px]">
                  {bar.pitchContourTarget}/{bar.pitchContourStudent}Hz
                </span>
              </div>
            </div>
          );
        })}
      </div>

      <p className="rounded-lg bg-indigo-50/70 px-3 py-2 text-xs font-medium text-indigo-950 dark:bg-indigo-950/50 dark:text-indigo-200">
        💡 {analysis.coachingTipPt}
      </p>
    </div>
  );
}
