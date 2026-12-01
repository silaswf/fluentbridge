/**
 * @file src/components/speaking/IpaPhonemeHighlight.tsx
 * @description Exibe alinhamento fonético IPA por palavra/segmento destacando acertos, aproximações e pontos de foco.
 * @exports IpaPhonemeHighlight
 */
import type { LanguageCode } from '../../types/learning';
import { alignIpaPhonemes } from '../../utils/ipaAlignmentEngine';

interface IpaPhonemeHighlightProps {
  targetText: string;
  spokenText: string;
  languageCode: LanguageCode;
}

export function IpaPhonemeHighlight({
  targetText,
  spokenText,
  languageCode,
}: IpaPhonemeHighlightProps) {
  const alignment = alignIpaPhonemes(targetText, spokenText, languageCode);

  if (alignment.tokens.length === 0) {
    return null;
  }

  return (
    <div
      data-testid="ipa-phoneme-highlight"
      className="rounded-xl border border-indigo-200 bg-white p-3 space-y-2"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-[11px] font-extrabold uppercase tracking-wider text-indigo-800">
          Alinhamento Fonético IPA
        </span>
        <span className="rounded-full bg-indigo-100 px-2.5 py-0.5 font-mono text-[11px] font-bold text-indigo-800">
          {alignment.score}% alinhado
        </span>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {alignment.tokens.map((tok, idx) => {
          const badgeClass =
            tok.status === 'match'
              ? 'border-emerald-300 bg-emerald-50 text-emerald-900'
              : tok.status === 'near'
                ? 'border-amber-300 bg-amber-50 text-amber-900'
                : 'border-rose-300 bg-rose-50 text-rose-900';

          return (
            <span
              key={`${tok.word}-${idx}`}
              title={tok.tipPt ?? 'Pronúncia alinhada'}
              className={`inline-flex flex-col items-center rounded-lg border px-2 py-1 text-xs ${badgeClass}`}
            >
              <span className="font-bold">{tok.word}</span>
              <span className="font-mono text-[10px] opacity-80">{tok.ipa}</span>
            </span>
          );
        })}
      </div>
    </div>
  );
}
