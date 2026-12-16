/**
 * @file src/components/VocabReview.tsx
 * @description Sistema de Revisão Espaçada (SM-2/FSRS) com flashcards, modo Cloze contextual, catálogo com busca Web Worker e integração Hands-Free.
 * @exports VocabReview
 */
import { useEffect, useMemo, useState } from 'react';
import { CheckCircle2, Clock } from 'lucide-react';
import type {
  CEFRLevel,
  LanguageCode,
  MistakeEntry,
  PronunciationHistoryEntry,
  Topic,
  VocabCard,
} from '../types/learning';
import {
  isCardDue,
  sortCardsForReview,
  type SrsRating,
} from '../utils/srsEngine';
import {
  loadJapaneseScriptMode,
  saveJapaneseScriptMode,
  type JapaneseScriptMode,
} from '../utils/japaneseKana';
import {
  loadHebrewScriptMode,
  saveHebrewScriptMode,
  type HebrewScriptMode,
} from '../utils/hebrewNiqqud';
import { DualAudioButtons } from './DualAudioButtons';
import { HandsFreeAudioModal } from './HandsFreeAudioModal';
import { ClozeReviewTab } from './review/ClozeReviewTab';
import { CollocationsTab } from './review/CollocationsTab';
import { FlashcardsTab, STRENGTH_META } from './review/FlashcardsTab';
import { MistakeBankTab } from './review/MistakeBankTab';
import { VocabCatalogTab } from './review/VocabCatalogTab';
import { VocabReviewHeader } from './review/VocabReviewHeader';

interface VocabReviewProps {
  vocab: VocabCard[];
  allCourseVocab?: VocabCard[];
  topics?: Topic[];
  languageCode?: LanguageCode;
  mistakes?: MistakeEntry[];
  pronunciationHistory?: PronunciationHistoryEntry[];
  onResolveMistake?: (mistakeId: string, resolved: boolean) => void;
  onRateCard: (cardId: string, rating: SrsRating) => void;
  srsAlgorithm?: 'sm2' | 'fsrs';
  fsrsTargetRetention?: number;
  onChangeSrsConfig?: (algo: 'sm2' | 'fsrs', targetRetention: number) => void;
  onGoToLearn?: () => void;
  /** C8.2 (CUR-05) — deep-link do Caderno de Erros para a regra gramatical do conceito. */
  onOpenGrammarGuide?: (conceptKey: string, languageCode: LanguageCode) => void;
}

export function VocabReview({
  vocab,
  allCourseVocab,
  topics = [],
  languageCode = 'en',
  mistakes = [],
  pronunciationHistory = [],
  onResolveMistake,
  onRateCard,
  srsAlgorithm = 'sm2',
  fsrsTargetRetention = 0.9,
  onChangeSrsConfig,
  onGoToLearn,
  onOpenGrammarGuide,
}: VocabReviewProps) {
  const [sectionTab, setSectionTab] = useState<'vocab' | 'collocations' | 'mistakes' | 'pronunciation'>('vocab');
  const [scope, setScope] = useState<'learned' | 'catalog'>('learned');
  const [mode, setMode] = useState<'flashcards' | 'cloze' | 'list'>('flashcards');
  const [clozeInput, setClozeInput] = useState('');
  const [clozeChecked, setClozeChecked] = useState<boolean | null>(null);
  const [filterStrength, setFilterStrength] = useState<'all' | 'due' | VocabCard['strength']>('all');
  const [filterLevel, setFilterLevel] = useState<'ALL' | CEFRLevel>('ALL');
  const [search, setSearch] = useState('');
  const [cardIndex, setCardIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [jaScriptMode, setJaScriptMode] = useState<JapaneseScriptMode>(() =>
    loadJapaneseScriptMode(),
  );
  const [heScriptMode, setHeScriptMode] = useState<HebrewScriptMode>(() =>
    loadHebrewScriptMode(),
  );
  const [handsFreeOpen, setHandsFreeOpen] = useState(false);
  const [visualMode, setVisualMode] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem('fb_vocab_visual_mode');
      return saved === null ? true : saved === 'true';
    } catch {
      return true;
    }
  });

  const toggleVisualMode = () => {
    setVisualMode((prev) => {
      const next = !prev;
      try {
        localStorage.setItem('fb_vocab_visual_mode', String(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
  };

  const unlockedIdSet = useMemo(() => new Set(vocab.map((c) => c.id)), [vocab]);
  const activeSourceVocab =
    scope === 'catalog' && allCourseVocab && allCourseVocab.length > 0
      ? allCourseVocab
      : vocab;

  const topicTitleMap = useMemo(() => {
    const map = new Map<string, string>();
    for (const t of topics) {
      map.set(t.id, t.titlePt);
    }
    return map;
  }, [topics]);

  const topicLevelMap = useMemo(() => {
    const map = new Map<string, CEFRLevel>();
    for (const t of topics) {
      map.set(t.id, t.level);
    }
    return map;
  }, [topics]);

  const topicLangMap = useMemo(() => {
    const map = new Map<string, Topic['languageCode']>();
    for (const t of topics) {
      map.set(t.id, t.languageCode ?? 'en');
    }
    return map;
  }, [topics]);

  const counts = useMemo(() => {
    const getLevel = (v: VocabCard): CEFRLevel | undefined =>
      topicLevelMap.get(v.topicId) ??
      v.level ??
      (v.topicId === 'video-immersion' ? 'B1' : undefined);
    const levelScoped =
      filterLevel === 'ALL'
        ? activeSourceVocab
        : activeSourceVocab.filter((v) => getLevel(v) === filterLevel);
    return {
      due: levelScoped.filter((v) => isCardDue(v)).length,
      weak: levelScoped.filter((v) => v.strength === 'weak').length,
      medium: levelScoped.filter((v) => v.strength === 'medium').length,
      mastered: levelScoped.filter((v) => v.strength === 'mastered').length,
    };
  }, [activeSourceVocab, filterLevel, topicLevelMap]);

  const filteredByLevelAndStrength = useMemo(() => {
    const getLevel = (v: VocabCard): CEFRLevel | undefined =>
      topicLevelMap.get(v.topicId) ??
      v.level ??
      (v.topicId === 'video-immersion' ? 'B1' : undefined);
    const filtered = activeSourceVocab
      .filter((v) =>
        filterLevel === 'ALL' ? true : getLevel(v) === filterLevel,
      )
      .filter((v) => {
        if (filterStrength === 'all') return true;
        if (filterStrength === 'due') return isCardDue(v);
        return v.strength === filterStrength;
      });
    return sortCardsForReview(filtered);
  }, [activeSourceVocab, filterLevel, filterStrength, topicLevelMap]);

  const deck = useMemo(() => {
    if (!search.trim()) return filteredByLevelAndStrength;
    const q = search.toLowerCase();
    return filteredByLevelAndStrength.filter(
      (v) =>
        v.word.toLowerCase().includes(q) ||
        v.translation.toLowerCase().includes(q) ||
        v.category.toLowerCase().includes(q),
    );
  }, [filteredByLevelAndStrength, search]);

  const safeIdx = deck.length === 0 ? 0 : cardIndex % deck.length;
  const activeCard = deck[safeIdx];

  const handleRate = (rating: SrsRating) => {
    if (!activeCard) return;
    onRateCard(activeCard.id, rating);
    setFlipped(false);
    setClozeInput('');
    setClozeChecked(null);
    setCardIndex((prev) => prev + 1);
  };

  useEffect(() => {
    if (mode !== 'flashcards' || !activeCard) return;
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT')
      ) {
        return;
      }
      if (e.code === 'Space') {
        e.preventDefault();
        setFlipped((f) => !f);
      } else if (flipped) {
        if (e.key === '1') handleRate('again');
        else if (e.key === '2') handleRate('hard');
        else if (e.key === '3') handleRate('good');
        else if (e.key === '4') handleRate('easy');
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  return (
    <div className="mx-auto max-w-5xl min-w-0 space-y-6 overflow-x-hidden">
      <VocabReviewHeader
        activeSourceCount={activeSourceVocab.length}
        learnedCount={vocab.length}
        allCourseVocab={allCourseVocab}
        deckCount={deck.length}
        languageCode={languageCode}
        mistakes={mistakes}
        pronunciationHistory={pronunciationHistory}
        sectionTab={sectionTab}
        scope={scope}
        mode={mode}
        srsAlgorithm={srsAlgorithm}
        fsrsTargetRetention={fsrsTargetRetention}
        visualMode={visualMode}
        jaScriptMode={jaScriptMode}
        heScriptMode={heScriptMode}
        onChangeSectionTab={setSectionTab}
        onChangeMode={(nextMode) => {
          setMode(nextMode);
          if (nextMode === 'cloze') {
            setFlipped(false);
            setClozeInput('');
            setClozeChecked(null);
          }
        }}
        onChangeScope={(nextScope) => {
          setScope(nextScope);
          setCardIndex(0);
          setFlipped(false);
        }}
        onChangeSrsConfig={onChangeSrsConfig}
        onToggleVisualMode={toggleVisualMode}
        onOpenHandsFree={() => setHandsFreeOpen(true)}
        onToggleJaScriptMode={() => {
          const next: JapaneseScriptMode =
            jaScriptMode === 'standard' ? 'kana' : 'standard';
          setJaScriptMode(next);
          saveJapaneseScriptMode(next);
        }}
        onToggleHeScriptMode={() => {
          const next: HebrewScriptMode =
            heScriptMode === 'niqqud' ? 'modern' : 'niqqud';
          setHeScriptMode(next);
          saveHebrewScriptMode(next);
        }}
      />

      {sectionTab === 'collocations' ? (
        <CollocationsTab
          languageCode={languageCode}
          cards={activeSourceVocab}
          topics={topics}
        />
      ) : sectionTab !== 'vocab' ? (
        <MistakeBankTab
          sectionTab={sectionTab}
          languageCode={languageCode}
          mistakes={mistakes}
          pronunciationHistory={pronunciationHistory}
          topics={topics}
          onResolveMistake={onResolveMistake}
          onPracticeTopic={onGoToLearn ? () => onGoToLearn() : undefined}
          onOpenGrammarGuide={onOpenGrammarGuide}
        />
      ) : (
        <>
          {/* CEFR Level Pills */}
          <div className="flex flex-wrap items-center gap-1.5">
            {(['ALL', 'A1', 'A2', 'B1', 'B2', 'C1'] as const).map((lvl) => (
              <button
                key={lvl}
                type="button"
                onClick={() => {
                  setFilterLevel(lvl);
                  setCardIndex(0);
                  setFlipped(false);
                }}
                className={`rounded-full px-3.5 py-1 text-xs font-bold transition cursor-pointer ${
                  filterLevel === lvl
                    ? 'bg-slate-900 text-white'
                    : 'border border-slate-200 bg-white dark:bg-slate-900 text-slate-600 hover:bg-slate-50'
                }`}
              >
                {lvl === 'ALL' ? 'Todos os níveis' : lvl}
              </button>
            ))}
          </div>

          {/* Strength Summary Pills */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <button
              type="button"
              onClick={() =>
                setFilterStrength((f) => (f === 'due' ? 'all' : 'due'))
              }
              className={`rounded-2xl border p-4 text-left transition cursor-pointer ${
                filterStrength === 'due'
                  ? 'border-blue-400 bg-blue-50 ring-2 ring-blue-100'
                  : 'border-slate-200 bg-white dark:bg-slate-900 hover:border-blue-200'
              }`}
            >
              <p className="flex items-center gap-1.5 font-mono text-2xl font-extrabold text-blue-600">
                <Clock className="h-5 w-5" />
                <span>{counts.due}</span>
              </p>
              <p className="text-xs font-semibold text-slate-600">Para hoje (SM-2)</p>
            </button>

            <button
              type="button"
              onClick={() =>
                setFilterStrength((f) => (f === 'weak' ? 'all' : 'weak'))
              }
              className={`rounded-2xl border p-4 text-left transition cursor-pointer ${
                filterStrength === 'weak'
                  ? 'border-rose-400 bg-rose-50 ring-2 ring-rose-100'
                  : 'border-slate-200 bg-white dark:bg-slate-900 hover:border-rose-200'
              }`}
            >
              <p className="font-mono text-2xl font-extrabold text-rose-600">{counts.weak}</p>
              <p className="text-xs font-semibold text-slate-600">Fracos · Prioridade</p>
            </button>

            <button
              type="button"
              onClick={() =>
                setFilterStrength((f) => (f === 'medium' ? 'all' : 'medium'))
              }
              className={`rounded-2xl border p-4 text-left transition cursor-pointer ${
                filterStrength === 'medium'
                  ? 'border-amber-400 bg-amber-50 ring-2 ring-amber-100'
                  : 'border-slate-200 bg-white dark:bg-slate-900 hover:border-amber-200'
              }`}
            >
              <p className="font-mono text-2xl font-extrabold text-amber-600">{counts.medium}</p>
              <p className="text-xs font-semibold text-slate-600">Médio · Revisando</p>
            </button>

            <button
              type="button"
              onClick={() =>
                setFilterStrength((f) => (f === 'mastered' ? 'all' : 'mastered'))
              }
              className={`rounded-2xl border p-4 text-left transition cursor-pointer ${
                filterStrength === 'mastered'
                  ? 'border-emerald-400 bg-emerald-50 ring-2 ring-emerald-100'
                  : 'border-slate-200 bg-white dark:bg-slate-900 hover:border-emerald-200'
              }`}
            >
              <p className="font-mono text-2xl font-extrabold text-emerald-600">
                {counts.mastered}
              </p>
              <p className="text-xs font-semibold text-slate-600">Dominados</p>
            </button>
          </div>

          {/* FLASHCARD & CLOZE MODE */}
          {(mode === 'flashcards' || mode === 'cloze') && (
            <div className="mx-auto max-w-xl space-y-4">
              {!activeCard ? (
                <div className="rounded-3xl border border-slate-200 bg-white dark:bg-slate-900 p-10 text-center">
                  <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-500" />
                  {scope === 'learned' && vocab.length === 0 ? (
                    <>
                      <p className="mt-3 font-display text-lg font-bold text-slate-900">
                        Seu deck de revisão começa vazio de propósito!
                      </p>
                      <p className="mx-auto mt-1.5 max-w-md text-xs leading-relaxed text-slate-600">
                        Assim como no Busuu e Duolingo, as palavras aparecem aqui automaticamente conforme você avança pela etapa de <strong>Vocabulário</strong> ou conclui cada unidade na trilha.
                      </p>
                      <div className="mt-4 flex flex-wrap justify-center gap-2">
                        {onGoToLearn && (
                          <button
                            type="button"
                            onClick={onGoToLearn}
                            className="rounded-xl bg-blue-600 px-4 py-2 text-xs font-bold text-white hover:bg-blue-700 cursor-pointer"
                          >
                            Ir para a Trilha de Aulas
                          </button>
                        )}
                        {allCourseVocab && allCourseVocab.length > 0 && (
                          <button
                            type="button"
                            onClick={() => setScope('catalog')}
                            className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-2 text-xs font-bold text-slate-700 hover:bg-slate-100 cursor-pointer"
                          >
                            Espiar catálogo ({allCourseVocab.length} palavras)
                          </button>
                        )}
                      </div>
                    </>
                  ) : (
                    <>
                      <p className="mt-3 font-display text-lg font-bold text-slate-900">
                        Nenhum card neste filtro!
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setFilterStrength('all');
                          setFilterLevel('ALL');
                        }}
                        className="mt-3 text-xs font-bold text-blue-600 hover:underline cursor-pointer"
                      >
                        Mostrar todos os {activeSourceVocab.length} cards
                      </button>
                    </>
                  )}
                </div>
              ) : (
                <>
                  <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
                    <span>
                      Card {safeIdx + 1} de {deck.length} ·{' '}
                      {topicLevelMap.get(activeCard.topicId) ?? 'Geral'}
                    </span>
                    <span
                      className={`rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${
                        STRENGTH_META[activeCard.strength].badge
                      }`}
                    >
                      {STRENGTH_META[activeCard.strength].label}
                    </span>
                  </div>

                  <div className="rounded-3xl border border-slate-200 bg-white dark:bg-slate-900 p-7 shadow-sm">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="rounded-full bg-slate-100 px-3 py-1 text-[11px] font-bold text-slate-600">
                          {activeCard.category}
                        </span>
                        {topicTitleMap.get(activeCard.topicId) && (
                          <span className="rounded-full bg-blue-50 px-2.5 py-1 text-[10px] font-semibold text-blue-700">
                            {topicTitleMap.get(activeCard.topicId)}
                          </span>
                        )}
                        {!unlockedIdSet.has(activeCard.id) && (
                          <span className="rounded-full bg-amber-50 px-2.5 py-1 text-[10px] font-bold text-amber-700">
                            Prévia (unidade futura)
                          </span>
                        )}
                      </div>
                      <DualAudioButtons
                        text={activeCard.word}
                        languageCode={
                          activeCard.languageCode ??
                          topicLangMap.get(activeCard.topicId) ??
                          'en'
                        }
                        size="sm"
                      />
                    </div>

                    {mode === 'cloze' ? (
                      <ClozeReviewTab
                        activeCard={activeCard}
                        topicLangMap={topicLangMap}
                        clozeInput={clozeInput}
                        clozeChecked={clozeChecked}
                        flipped={flipped}
                        onChangeClozeInput={setClozeInput}
                        onCheckCloze={(ok) => {
                          setClozeChecked(ok);
                          setFlipped(true);
                        }}
                        onFlip={() => setFlipped(true)}
                        srsAlgorithm={srsAlgorithm}
                        fsrsTargetRetention={fsrsTargetRetention}
                        onRate={handleRate}
                      />
                    ) : (
                      <FlashcardsTab
                        activeCard={activeCard}
                        languageCode={languageCode}
                        topicLangMap={topicLangMap}
                        visualMode={visualMode}
                        jaScriptMode={jaScriptMode}
                        heScriptMode={heScriptMode}
                        flipped={flipped}
                        onFlip={() => setFlipped(true)}
                        srsAlgorithm={srsAlgorithm}
                        fsrsTargetRetention={fsrsTargetRetention}
                        onRate={handleRate}
                      />
                    )}
                  </div>
                </>
              )}
            </div>
          )}

          {/* LIST MODE */}
          {mode === 'list' && (
            <VocabCatalogTab
              cards={filteredByLevelAndStrength}
              search={search}
              onChangeSearch={setSearch}
              topicLevelMap={topicLevelMap}
              topicLangMap={topicLangMap}
            />
          )}
        </>
      )}

      <HandsFreeAudioModal
        open={handsFreeOpen}
        cards={deck.length > 0 ? deck : activeSourceVocab}
        languageCode={languageCode}
        dialectCode={languageCode}
        onClose={() => setHandsFreeOpen(false)}
      />
    </div>
  );
}
