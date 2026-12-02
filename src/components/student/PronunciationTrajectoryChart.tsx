/**
 * @file src/components/student/PronunciationTrajectoryChart.tsx
 * @description Gráfico SVG responsivo (360x800 e Alto Contraste AAA) da trajetória de pronúncia de 90 dias e palavras/fonemas em atenção.
 * @exports PronunciationTrajectoryChart
 */
import { useMemo } from 'react';
import { Mic, TrendingUp } from 'lucide-react';
import type { LanguageCode, PronunciationHistoryEntry } from '../../types/learning';

interface PronunciationTrajectoryChartProps {
  history: PronunciationHistoryEntry[];
  languageCode: LanguageCode;
  highContrastMode?: boolean;
}

const MS_PER_DAY = 86_400_000;

export function PronunciationTrajectoryChart({
  history,
  languageCode,
  highContrastMode = false,
}: PronunciationTrajectoryChartProps) {
  const { points, attentionWords, avgScore, deltaScore } = useMemo(() => {
    const nowMs = Date.now();
    const scoped = history
      .filter((entry) => {
        if (entry.languageCode !== languageCode) return false;
        const ts = Date.parse(entry.createdAt);
        if (Number.isNaN(ts)) return true;
        return (nowMs - ts) / MS_PER_DAY <= 90;
      })
      .sort((a, b) => a.createdAt.localeCompare(b.createdAt));

    const wordCounts = new Map<string, number>();
    for (const item of scoped) {
      for (const w of item.weakWords ?? []) {
        const clean = w.trim();
        if (!clean) continue;
        wordCounts.set(clean, (wordCounts.get(clean) ?? 0) + 1);
      }
    }

    const sortedWords = Array.from(wordCounts.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 8);

    const avg =
      scoped.length > 0
        ? Math.round(scoped.reduce((acc, p) => acc + p.score, 0) / scoped.length)
        : 0;
    const delta =
      scoped.length >= 2
        ? Math.round(scoped[scoped.length - 1].score - scoped[0].score)
        : 0;

    return {
      points: scoped.slice(-18),
      attentionWords: sortedWords,
      avgScore: avg,
      deltaScore: delta,
    };
  }, [history, languageCode]);

  const width = 320;
  const height = 140;
  const padX = 28;
  const padY = 18;
  const innerW = width - padX * 2;
  const innerH = height - padY * 2;

  const coords = points.map((p, idx) => {
    const x =
      points.length === 1
        ? padX + innerW / 2
        : padX + (idx / Math.max(1, points.length - 1)) * innerW;
    const clampedScore = Math.max(0, Math.min(100, p.score));
    const y = padY + innerH - (clampedScore / 100) * innerH;
    return { x, y, score: clampedScore, createdAt: p.createdAt };
  });

  const polylinePoints = coords.map((c) => `${c.x.toFixed(1)},${c.y.toFixed(1)}`).join(' ');
  const areaPoints =
    coords.length >= 2
      ? `${coords[0].x.toFixed(1)},${(padY + innerH).toFixed(1)} ${polylinePoints} ${coords[coords.length - 1].x.toFixed(1)},${(padY + innerH).toFixed(1)}`
      : '';

  return (
    <section
      data-testid="pronunciation-trajectory-chart"
      className={`rounded-3xl border p-5 shadow-xs sm:p-6 ${
        highContrastMode
          ? 'border-slate-950 bg-white text-slate-950 dark:border-white dark:bg-slate-950 dark:text-white'
          : 'border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-900'
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="flex items-center gap-2 font-display text-base font-bold text-slate-900 dark:text-slate-100">
          <Mic className="h-4.5 w-4.5 text-rose-600 dark:text-rose-400" />
          <span>Trajetória de Pronúncia (90 dias)</span>
        </h3>
        <div className="flex items-center gap-2">
          {points.length > 0 && (
            <>
              <span className="rounded-full bg-slate-100 px-2.5 py-0.5 font-mono text-[11px] font-extrabold text-slate-900 dark:bg-slate-800 dark:text-slate-100">
                Média {avgScore}%
              </span>
              {points.length >= 2 && (
                <span
                  className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 font-mono text-[11px] font-extrabold ${
                    deltaScore >= 0
                      ? 'bg-emerald-100 text-emerald-900 dark:bg-emerald-950/70 dark:text-emerald-200'
                      : 'bg-amber-100 text-amber-900 dark:bg-amber-950/70 dark:text-amber-200'
                  }`}
                >
                  <TrendingUp className="h-3 w-3" />
                  {deltaScore >= 0 ? `+${deltaScore}` : deltaScore} pts
                </span>
              )}
            </>
          )}
        </div>
      </div>

      {points.length === 0 ? (
        <div className="mt-4 rounded-2xl border border-dashed border-slate-300 bg-slate-50/70 p-5 text-center dark:border-slate-700 dark:bg-slate-800/40">
          <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">
            Nenhuma prática de pronúncia registrada nos últimos 90 dias para este idioma.
          </p>
          <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
            Conclua exercícios de fala nas lições para visualizar sua curva de evolução fonética.
          </p>
        </div>
      ) : (
        <div className="mt-4 space-y-4">
          <div className="w-full overflow-hidden rounded-2xl border border-slate-200 bg-slate-50/60 p-2 dark:border-slate-800 dark:bg-slate-950/50">
            <svg
              viewBox={`0 0 ${width} ${height}`}
              className="h-auto w-full max-w-full"
              role="img"
              aria-label={`Gráfico de trajetória de pronúncia nos últimos 90 dias com ${points.length} registros e média de ${avgScore}%`}
            >
              {[0, 50, 100].map((tick) => {
                const y = padY + innerH - (tick / 100) * innerH;
                return (
                  <g key={tick}>
                    <line
                      x1={padX}
                      y1={y}
                      x2={width - padX}
                      y2={y}
                      stroke="currentColor"
                      strokeOpacity={highContrastMode ? 0.55 : 0.2}
                      strokeDasharray={tick === 50 ? '3 3' : undefined}
                      className="text-slate-500 dark:text-slate-400"
                    />
                    <text
                      x={4}
                      y={y + 3}
                      fontSize="9"
                      fontWeight="700"
                      fill="currentColor"
                      className="text-slate-700 dark:text-slate-200"
                    >
                      {tick}
                    </text>
                  </g>
                );
              })}

              {areaPoints && (
                <polygon
                  points={areaPoints}
                  fill={highContrastMode ? '#1d4ed8' : '#4f46e5'}
                  fillOpacity={highContrastMode ? 0.18 : 0.14}
                />
              )}

              {coords.length >= 2 && (
                <polyline
                  fill="none"
                  stroke={highContrastMode ? '#1d4ed8' : '#4f46e5'}
                  strokeWidth={highContrastMode ? 3 : 2.5}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  points={polylinePoints}
                />
              )}

              {coords.map((c, idx) => (
                <g key={`${c.createdAt}-${idx}`}>
                  <circle
                    cx={c.x}
                    cy={c.y}
                    r={highContrastMode ? 4.5 : 3.8}
                    fill={highContrastMode ? '#1d4ed8' : '#4f46e5'}
                    stroke="#ffffff"
                    strokeWidth={1.5}
                  />
                  <title>{`${new Date(c.createdAt).toLocaleDateString('pt-BR')}: ${c.score}%`}</title>
                </g>
              ))}
            </svg>
          </div>

          <div>
            <p className="text-[11px] font-extrabold tracking-wide text-slate-700 uppercase dark:text-slate-200">
              Palavras &amp; Fonemas em Atenção (90d)
            </p>
            {attentionWords.length > 0 ? (
              <div className="mt-2 flex flex-wrap gap-1.5">
                {attentionWords.map(([word, count]) => (
                  <span
                    key={word}
                    className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-bold ${
                      highContrastMode
                        ? 'border border-slate-950 bg-amber-100 text-slate-950 dark:border-white dark:bg-amber-900 dark:text-white'
                        : 'bg-rose-50 text-rose-900 ring-1 ring-rose-200 dark:bg-rose-950/60 dark:text-rose-200 dark:ring-rose-800'
                    }`}
                  >
                    <span>{word}</span>
                    <span className="font-mono text-[10px] opacity-80">({count}x)</span>
                  </span>
                ))}
              </div>
            ) : (
              <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                Nenhuma palavra crítica recorrente registrada nos últimos 90 dias.
              </p>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
