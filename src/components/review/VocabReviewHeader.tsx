/**
 * @file src/components/review/VocabReviewHeader.tsx
 * @description Cabeçalho e barra de controles da Revisão Inteligente (abas, modos Flashcards/Cloze/Lista, algoritmo SM-2/FSRS, modo visual e Hands-Free).
 * @exports VocabReviewHeader
 */
import {
  BrainCircuit,
  Headphones,
  Image as ImageIcon,
  List,
  Sparkles,
} from 'lucide-react';
import type {
  LanguageCode,
  MistakeEntry,
  PronunciationHistoryEntry,
  VocabCard,
} from '../../types/learning';
import { type HebrewScriptMode } from '../../utils/hebrewNiqqud';
import { type JapaneseScriptMode } from '../../utils/japaneseKana';

interface VocabReviewHeaderProps {
  activeSourceCount: number;
  learnedCount: number;
  allCourseVocab?: VocabCard[];
  deckCount: number;
  languageCode: LanguageCode;
  mistakes: MistakeEntry[];
  pronunciationHistory: PronunciationHistoryEntry[];
  sectionTab: 'vocab' | 'collocations' | 'mistakes' | 'pronunciation';
  scope: 'learned' | 'catalog';
  mode: 'flashcards' | 'cloze' | 'list';
  srsAlgorithm: 'sm2' | 'fsrs';
  fsrsTargetRetention: number;
  visualMode: boolean;
  jaScriptMode: JapaneseScriptMode;
  heScriptMode: HebrewScriptMode;
  onChangeSectionTab: (tab: 'vocab' | 'collocations' | 'mistakes' | 'pronunciation') => void;
  onChangeMode: (mode: 'flashcards' | 'cloze' | 'list') => void;
  onChangeScope: (scope: 'learned' | 'catalog') => void;
  onChangeSrsConfig?: (algo: 'sm2' | 'fsrs', targetRetention: number) => void;
  onToggleVisualMode: () => void;
  onOpenHandsFree: () => void;
  onToggleJaScriptMode: () => void;
  onToggleHeScriptMode: () => void;
}

export function VocabReviewHeader({
  activeSourceCount,
  learnedCount,
  allCourseVocab,
  deckCount,
  languageCode,
  mistakes,
  pronunciationHistory,
  sectionTab,
  scope,
  mode,
  srsAlgorithm,
  fsrsTargetRetention,
  visualMode,
  jaScriptMode,
  heScriptMode,
  onChangeSectionTab,
  onChangeMode,
  onChangeScope,
  onChangeSrsConfig,
  onToggleVisualMode,
  onOpenHandsFree,
  onToggleJaScriptMode,
  onToggleHeScriptMode,
}: VocabReviewHeaderProps) {
  return (
    <div className="flex flex-col gap-4">
      <div className="min-w-0">
        <h1 className="font-display text-2xl font-extrabold text-slate-900">
          Revisão Inteligente (SRS · {activeSourceCount} cards)
        </h1>
        <p className="mt-0.5 text-sm text-slate-600">
          {scope === 'learned'
            ? 'Palavras desbloqueadas progressivamente nas unidades que você já estudou.'
            : 'Catálogo completo do idioma (inclui palavras de unidades futuras).'}
        </p>
      </div>

      <div className="min-w-0 w-full space-y-2.5">
        {/* Row 1: Section Tabs */}
        <div className="grid w-full grid-cols-2 gap-1 rounded-xl border border-slate-200 bg-white p-1 shadow-2xs sm:inline-flex sm:w-auto dark:border-slate-800 dark:bg-slate-900">
          <button
            type="button"
            onClick={() => onChangeSectionTab('vocab')}
            className={`min-w-0 truncate rounded-lg px-2 py-1.5 text-center text-[11px] font-bold transition cursor-pointer sm:px-3 sm:text-xs ${
              sectionTab === 'vocab'
                ? 'bg-blue-600 text-white'
                : 'text-slate-600 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-800'
            }`}
          >
            Vocabulário SRS
          </button>
          <button
            type="button"
            data-testid="vocab-tab-collocations"
            onClick={() => onChangeSectionTab('collocations')}
            className={`min-w-0 truncate rounded-lg px-2 py-1.5 text-center text-[11px] font-bold transition cursor-pointer sm:px-3 sm:text-xs ${
              sectionTab === 'collocations'
                ? 'bg-indigo-600 text-white'
                : 'text-slate-600 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-800'
            }`}
          >
            Collocations
          </button>
          <button
            type="button"
            onClick={() => onChangeSectionTab('mistakes')}
            className={`min-w-0 truncate rounded-lg px-2 py-1.5 text-center text-[11px] font-bold transition cursor-pointer sm:px-3 sm:text-xs ${
              sectionTab === 'mistakes'
                ? 'bg-amber-700 text-white'
                : 'text-slate-600 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-800'
            }`}
          >
            Caderno de Erros (
            {mistakes.filter((m) => m.languageCode === languageCode && !m.resolved).length}
            )
          </button>
          <button
            type="button"
            onClick={() => onChangeSectionTab('pronunciation')}
            className={`min-w-0 truncate rounded-lg px-2 py-1.5 text-center text-[11px] font-bold transition cursor-pointer sm:px-3 sm:text-xs ${
              sectionTab === 'pronunciation'
                ? 'bg-emerald-700 text-white'
                : 'text-slate-600 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-800'
            }`}
          >
            Pronúncia (
            {pronunciationHistory.filter((p) => p.languageCode === languageCode).length}
            )
          </button>
        </div>

        {/* Row 2: Study Modes */}
        {sectionTab === 'vocab' && (
          <div className="grid w-full grid-cols-3 gap-1 rounded-xl border border-slate-200 bg-white p-1 shadow-2xs sm:inline-flex sm:w-auto">
            <button
              type="button"
              onClick={() => onChangeMode('flashcards')}
              className={`inline-flex min-w-0 items-center justify-center gap-1 rounded-lg px-2 py-2 text-[11px] font-bold transition cursor-pointer sm:gap-1.5 sm:px-3.5 sm:text-xs ${
                mode === 'flashcards'
                  ? 'bg-blue-600 text-white'
                  : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              <BrainCircuit className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" />
              <span className="truncate">Flashcards</span>
            </button>
            <button
              type="button"
              data-testid="vocab-mode-cloze"
              onClick={() => onChangeMode('cloze')}
              className={`inline-flex min-w-0 items-center justify-center gap-1 rounded-lg px-2 py-2 text-[11px] font-bold transition cursor-pointer sm:gap-1.5 sm:px-3.5 sm:text-xs ${
                mode === 'cloze'
                  ? 'bg-indigo-600 text-white'
                  : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              <Sparkles className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" />
              <span className="truncate">Cloze</span>
            </button>
            <button
              type="button"
              onClick={() => onChangeMode('list')}
              className={`inline-flex min-w-0 items-center justify-center gap-1 rounded-lg px-2 py-2 text-[11px] font-bold transition cursor-pointer sm:gap-1.5 sm:px-3.5 sm:text-xs ${
                mode === 'list'
                  ? 'bg-blue-600 text-white'
                  : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              <List className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" />
              <span className="truncate">Lista ({deckCount})</span>
            </button>
          </div>
        )}

        {/* Row 3: Secondary Options */}
        <div className="flex w-full flex-wrap items-center gap-1.5">
          {allCourseVocab && allCourseVocab.length > learnedCount && (
            <div className="inline-flex rounded-xl border border-slate-200 bg-white p-1 shadow-2xs">
              <button
                type="button"
                onClick={() => onChangeScope('learned')}
                className={`rounded-lg px-2.5 py-1.5 text-xs font-bold transition cursor-pointer ${
                  scope === 'learned'
                    ? 'bg-emerald-700 text-white'
                    : 'text-slate-600 hover:bg-slate-50'
                }`}
              >
                Aprendidas ({learnedCount})
              </button>
              <button
                type="button"
                onClick={() => onChangeScope('catalog')}
                className={`rounded-lg px-2.5 py-1.5 text-xs font-bold transition cursor-pointer ${
                  scope === 'catalog'
                    ? 'bg-slate-800 text-white'
                    : 'text-slate-600 hover:bg-slate-50'
                }`}
              >
                Catálogo ({allCourseVocab.length})
              </button>
            </div>
          )}

          {onChangeSrsConfig && (
            <div
              data-testid="srs-algorithm-toggle"
              className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 p-1 dark:border-slate-700 dark:bg-slate-800/80"
            >
              <button
                type="button"
                data-testid="srs-algo-sm2"
                onClick={() => onChangeSrsConfig('sm2', fsrsTargetRetention)}
                className={`rounded-md px-2.5 py-1 text-xs font-bold transition cursor-pointer ${
                  srsAlgorithm === 'sm2'
                    ? 'bg-blue-600 text-white'
                    : 'text-slate-600 hover:bg-white dark:text-slate-300'
                }`}
              >
                SM-2
              </button>
              <button
                type="button"
                data-testid="srs-algo-fsrs"
                onClick={() => onChangeSrsConfig('fsrs', fsrsTargetRetention)}
                className={`rounded-md px-2.5 py-1 text-xs font-bold transition cursor-pointer ${
                  srsAlgorithm === 'fsrs'
                    ? 'bg-indigo-600 text-white'
                    : 'text-slate-600 hover:bg-white dark:text-slate-300'
                }`}
              >
                FSRS
              </button>
              {srsAlgorithm === 'fsrs' && (
                <div className="ml-1 flex items-center gap-1 border-l border-slate-200 pl-1.5 dark:border-slate-700">
                  {[0.85, 0.9, 0.95].map((ret) => (
                    <button
                      key={ret}
                      type="button"
                      data-testid={`fsrs-retention-${Math.round(ret * 100)}`}
                      onClick={() => onChangeSrsConfig('fsrs', ret)}
                      className={`rounded px-1.5 py-0.5 font-mono text-[11px] font-bold transition cursor-pointer ${
                        Math.abs(fsrsTargetRetention - ret) < 0.005
                          ? 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900 dark:text-indigo-200'
                          : 'text-slate-500 hover:text-slate-800 dark:text-slate-400'
                      }`}
                    >
                      {Math.round(ret * 100)}%
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          <button
            type="button"
            onClick={onToggleVisualMode}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-bold transition cursor-pointer ${
              visualMode
                ? 'border-cyan-200 bg-cyan-50 text-cyan-800 hover:bg-cyan-100 dark:border-cyan-700/70 dark:bg-cyan-950/70 dark:text-cyan-200 dark:hover:bg-cyan-900/70'
                : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
            }`}
          >
            <ImageIcon className="h-4 w-4 shrink-0" />
            <span>{visualMode ? 'Modo Visual' : 'Modo Minimalista Texto'}</span>
          </button>

          <button
            type="button"
            data-testid="open-hands-free-btn"
            onClick={onOpenHandsFree}
            className="inline-flex items-center gap-1.5 rounded-lg border border-indigo-200 bg-indigo-50 px-3 py-2 text-xs font-bold text-indigo-700 hover:bg-indigo-100 dark:border-indigo-700/70 dark:bg-indigo-950/70 dark:text-indigo-200 dark:hover:bg-indigo-900/70 cursor-pointer"
          >
            <Headphones className="h-4 w-4 shrink-0" />
            <span>Hands-Free</span>
          </button>

          {languageCode === 'ja' && (
            <button
              type="button"
              onClick={onToggleJaScriptMode}
              className="inline-flex items-center gap-1 rounded-lg border border-violet-200 bg-violet-50 px-3 py-2 text-xs font-bold text-violet-800 dark:border-violet-700/70 dark:bg-violet-950/70 dark:text-violet-200 cursor-pointer"
            >
              {jaScriptMode === 'kana' ? 'あいう Kana' : '漢字 Padrão'}
            </button>
          )}

          {languageCode === 'he' && (
            <button
              type="button"
              onClick={onToggleHeScriptMode}
              className="inline-flex items-center gap-1 rounded-lg border border-blue-200 bg-blue-50 px-3 py-2 text-xs font-bold text-blue-800 dark:border-blue-700/70 dark:bg-blue-950/70 dark:text-blue-200 cursor-pointer"
            >
              {heScriptMode === 'modern' ? 'עב Moderno' : 'נִקּוּד Niqqud'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
