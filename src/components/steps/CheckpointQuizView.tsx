/**
 * @file src/components/steps/CheckpointQuizView.tsx
 * @description F4 — Checkpoint de avaliação real: uma questão por tela, progresso, sem pular, score calculado, itens errados com explicação, refazer reembaralha opções (seed estável + `retakeSeed`), sem "Concluir +60 XP" enviando 100.
 * @exports CheckpointQuizView
 */
import { useMemo, useState } from 'react';
import type { BuiltModuleCheckpoint, CheckpointItem } from '../../utils/curriculum/checkpointEngine';
import { checkpointPassed, evaluateProduction, hasCheckpointReference, scoreCheckpoint } from '../../utils/curriculum/checkpointEngine';
import { ConceptIllustration } from '../ConceptIllustration';
import { DualAudioButtons } from '../DualAudioButtons';

interface CheckpointQuizViewProps {
  checkpoint: BuiltModuleCheckpoint;
  onComplete: (scorePercent: number) => void;
  onClose?: () => void;
}

function shuffledOptions(item: CheckpointItem, seed: number): string[] {
  if (!item.options) return [];
  const arr = [...item.options];
  let s = (seed + item.id.length) >>> 0 || 1;
  const rand = () => {
    s = (Math.imul(s, 1103515245) + 12345) & 0x7fffffff;
    return s / 0x7fffffff;
  };
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rand() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function CheckpointQuizView({ checkpoint, onComplete, onClose }: CheckpointQuizViewProps) {
  const [retakeSeed, setRetakeSeed] = useState(0);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Array<{ correct: boolean }>>([]);
  const [selected, setSelected] = useState<number | null>(null);
  const [freeText, setFreeText] = useState('');
  const [finished, setFinished] = useState(false);
  const [wrong, setWrong] = useState<CheckpointItem[]>([]);

  const items = useMemo(() => checkpoint.items, [checkpoint.items]);
  const item = items[index];
  const options = useMemo(
    () => (item ? shuffledOptions(item, retakeSeed) : []),
    [item, retakeSeed],
  );
  // F4 `picture_choice`: opções ricas alinhadas com `options`; imagem + tradução + conceito.
  const pictureChoiceOptions = useMemo(() => {
    if (!item || item.stepType !== 'picture_choice' || !item.pictureChoiceOptions) return [];
    const byLabel = new Map(item.pictureChoiceOptions.map((o) => [o.label, o]));
    return options.map((label) => byLabel.get(label) ?? { conceptId: label.toLowerCase().replace(/\s+/g, '-') || 'default', label });
  }, [item, options]);

  const reset = () => {
    setRetakeSeed((s) => s + 1);
    setIndex(0);
    setAnswers([]);
    setSelected(null);
    setFreeText('');
    setFinished(false);
    setWrong([]);
  };

  if (!item && !finished) {
    return (
      <div className="space-y-3">
        <p className="text-sm text-slate-600">Sem itens suficientes para este checkpoint.</p>
        <button type="button" onClick={onClose} className="rounded-xl bg-slate-100 px-4 py-2 text-xs font-bold">
          Fechar
        </button>
      </div>
    );
  }

  if (finished) {
    const total = answers.length;
    const score = scoreCheckpoint(answers, total);
    const passed = checkpointPassed(score, checkpoint.level);
    return (
      <div className="space-y-4" data-testid="checkpoint-result" aria-live="polite">
        <div>
          <p className="text-xs font-extrabold uppercase tracking-wider text-amber-700 dark:text-amber-300">Resultado</p>
          <h3 data-testid="checkpoint-score-value" className="text-2xl font-extrabold text-slate-900 dark:text-slate-100">{score}%</h3>
          <p className={`text-sm font-semibold ${passed ? 'text-emerald-700 dark:text-emerald-300' : 'text-amber-800 dark:text-amber-300'}`}>
            {passed ? 'Aprovado' : `Reprovado · mínimo ${checkpoint.passPercent}%`}
          </p>
        </div>
        {wrong.length > 0 && (
          <div className="space-y-2">
            <p className="text-sm font-bold text-slate-800 dark:text-slate-100">Itens errados</p>
            {wrong.map((w) => (
              <div key={w.id} className="rounded-xl border border-rose-200 bg-rose-50 p-3 text-xs text-rose-900 dark:border-rose-800 dark:bg-rose-950/40 dark:text-rose-100">
                <p className="font-bold break-words">{w.prompt}</p>
                <p className="mt-1 break-words">{w.explanation}</p>
                {w.correctIndex !== undefined && w.options && (
                  <p className="mt-1 break-words">Correto: {w.options[w.correctIndex]}</p>
                )}
              </div>
            ))}
          </div>
        )}
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            data-testid="complete-checkpoint-btn"
            onClick={() => { onComplete(score); onClose?.(); }}
            className="rounded-xl bg-amber-500 px-4 py-2 text-xs font-extrabold text-slate-950 hover:bg-amber-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500 cursor-pointer"
          >
            Confirmar resultado
          </button>
          <button
            type="button"
            data-testid="checkpoint-retake-btn"
            onClick={reset}
            className="rounded-xl bg-slate-100 px-4 py-2 text-xs font-bold text-slate-800 hover:bg-slate-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700 cursor-pointer"
          >
            Refazer
          </button>
        </div>
      </div>
    );
  }

  const isObjective =
    item.correctIndex !== undefined &&
    ((item.options?.length ?? 0) >= 3 || (item.stepType === 'minimal_pairs' && (item.options?.length ?? 0) >= 2)) &&
    hasCheckpointReference(item);

  return (
    <div className="min-w-0 space-y-4">
      <div aria-live="polite" className="flex items-center justify-between text-xs font-bold text-slate-500 dark:text-slate-300">
        <span>Questão {index + 1} de {items.length}</span>
        <span>Sem pular</span>
      </div>
      <p className="break-words text-sm font-semibold text-slate-900 dark:text-slate-100">{item.prompt}</p>
      {item.stepType !== 'picture_choice' && (item.referenceText?.trim() || item.audioText?.trim() || item.hintTip?.trim()) && (
        <div
          data-testid="checkpoint-reference"
          className="rounded-2xl border border-sky-200 bg-sky-50 p-3 text-xs text-sky-950 dark:border-sky-800 dark:bg-sky-950/40 dark:text-sky-100"
        >
          {item.stageLabelPt && <p className="font-extrabold uppercase tracking-wide">{item.stageLabelPt}</p>}
          {item.audioText?.trim() && (
            <div className="mt-2 flex flex-wrap gap-2">
              <DualAudioButtons text={item.audioText} languageCode={checkpoint.languageCode} showSpeedToggle size="md" />
              {item.contrastAudioText?.trim() && (
                <DualAudioButtons text={item.contrastAudioText} languageCode={checkpoint.languageCode} showSpeedToggle size="md" />
              )}
            </div>
          )}
          {item.referenceText?.trim() && (
            <details className="mt-2">
              <summary className="cursor-pointer font-bold">Referência para responder</summary>
              <p className="mt-2 whitespace-pre-wrap leading-relaxed">{item.referenceText}</p>
            </details>
          )}
          {item.hintTip?.trim() && <p className="mt-2 font-semibold">Dica do material: {item.hintTip}</p>}
        </div>
      )}
      {item.stepType === 'picture_choice' && (
        <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50/80 px-4 py-3 dark:border-slate-700 dark:bg-slate-800/70">
          {item.stageLabelPt && (
            <span className="rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-xs font-bold text-indigo-800 dark:border-indigo-800 dark:bg-indigo-950/60 dark:text-indigo-200">
              {item.stageLabelPt}
            </span>
          )}
          {item.targetWord && (
            <span className="font-display text-lg font-extrabold text-indigo-700 dark:text-indigo-300">{item.targetWord}</span>
          )}
          {(item.audioText || item.targetWord) && (
            <DualAudioButtons text={item.audioText || item.targetWord || ''} languageCode={checkpoint.languageCode} showSpeedToggle size="md" />
          )}
        </div>
      )}
      {isObjective ? (
        <div className={`space-y-2 ${item.stepType === 'picture_choice' ? 'grid grid-cols-2 gap-3.5 space-y-0' : ''}`}>
          {options.map((opt, i) => {
            const pic = item.stepType === 'picture_choice' ? pictureChoiceOptions[i] : undefined;
            const correctLabel = item.options?.[item.correctIndex ?? -1];
            const showAnswered = selected !== null;
            return (
              <button
                key={`${item.id}-${i}-${retakeSeed}`}
                type="button"
                data-testid={`checkpoint-option-${i}`}
                disabled={selected !== null}
                onClick={() => setSelected(i)}
                className={`w-full min-w-0 rounded-xl border px-3 py-2 text-left text-sm transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500 ${
                  selected === i
                    ? 'border-amber-500 bg-amber-50 text-slate-900 dark:border-amber-400 dark:bg-amber-950/60 dark:text-amber-100'
                    : 'border-slate-200 bg-white text-slate-900 hover:border-amber-300 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:border-amber-500'
                } ${item.stepType === 'picture_choice' ? 'flex flex-col items-center gap-2 rounded-2xl p-4 text-center' : ''} ${
                  showAnswered && item.stepType === 'picture_choice' && opt === correctLabel ? 'border-emerald-400 bg-emerald-50/70 dark:border-emerald-500 dark:bg-emerald-950/50' : ''
                }`}
              >
                {item.stepType === 'picture_choice' && (
                  <ConceptIllustration
                    conceptId={pic?.conceptId}
                    imageUrl={pic?.imageUrl}
                    alt={pic?.label ?? opt}
                    size="lg"
                  />
                )}
                {item.stepType === 'picture_choice' ? (
                  showAnswered && <span className="min-w-0 break-words">{opt}</span>
                ) : (
                  <span className="min-w-0 break-words">{opt}</span>
                )}
                {item.stepType === 'picture_choice' && showAnswered && pic?.translationPt && (
                  <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">{pic.translationPt}</span>
                )}
              </button>
            );
          })}
        </div>
      ) : (
        <textarea
          value={freeText}
          onChange={(e) => setFreeText(e.target.value)}
          rows={4}
          aria-label="Resposta do checkpoint"
          className="w-full rounded-xl border border-slate-200 bg-white p-3 text-sm text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
          placeholder="Resposta"
        />
      )}
      <button
        type="button"
        data-testid="checkpoint-next-btn"
        disabled={isObjective ? selected === null : !freeText.trim()}
        onClick={() => {
          let correct: boolean;
          if (isObjective && item.correctIndex !== undefined && item.options) {
            const picked = selected !== null ? options[selected] : undefined;
            correct = picked === item.options[item.correctIndex];
          } else {
            // F4 — produção por rubrica; `answerText` como alvo.
            correct = evaluateProduction(freeText, checkpoint.productionRubric, item.answerText);
          }
          const nextAnswers = [...answers, { correct }];
          if (!correct) setWrong((w) => [...w, item]);
          if (index + 1 >= items.length) {
            setAnswers(nextAnswers);
            setFinished(true);
          } else {
            setAnswers(nextAnswers);
            setIndex((i) => i + 1);
            setSelected(null);
            setFreeText('');
          }
        }}
        className="rounded-xl bg-amber-600 px-4 py-2 text-xs font-extrabold text-white hover:bg-amber-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500 disabled:opacity-50 cursor-pointer"
      >
        {index + 1 >= items.length ? 'Ver resultado' : 'Próxima'}
      </button>
    </div>
  );
}
