/**
 * @file src/components/NewsHub.tsx
 * @description Jornal FluentBridge: leitor de notícias reais multinível (A1-A2, B1-B2, C1) estilo Breaking News English com destaque inline de vocabulário, Vocabulary Match (5 palavras), áudio 0.75x/1.0x, glossário clicável com salvamento no SM-2 e quiz de compreensão completo.
 * @exports NewsHub
 */
import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';
import {
  BookOpen,
  CheckCircle2,
  ExternalLink,
  Newspaper,
  Plus,
  RefreshCw,
  RotateCcw,
  Shuffle,
  Sparkles,
  XCircle,
} from 'lucide-react';
import type { LanguageCode, VocabCard } from '../types/learning';
import {
  fetchDailyNewsForLanguage,
  type DailyNewsResponse,
  type NewsCefrLevelKey,
  type NewsGlossaryItem,
} from '../utils/newsClient';
import { DualAudioButtons } from './DualAudioButtons';

interface NewsHubProps {
  languageCode: LanguageCode;
  onSaveVocabCard?: (card: VocabCard) => void;
}

const LEVEL_TABS: Array<{
  key: NewsCefrLevelKey;
  label: string;
  testId: string;
}> = [
  { key: 'A1_A2', label: 'A1–A2', testId: 'news-level-a1a2' },
  { key: 'B1_B2', label: 'B1–B2', testId: 'news-level-b1b2' },
  { key: 'C1', label: 'C1', testId: 'news-level-c1' },
];

function escapeRegex(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function renderParagraphWithGlossary(
  paragraph: string,
  glossary: NewsGlossaryItem[],
  activeWord: string | undefined,
  onSelectWord: (item: NewsGlossaryItem) => void,
): ReactNode {
  if (!glossary.length || !paragraph) return paragraph;

  const sorted = [...glossary]
    .filter((g) => g.word && g.word.trim().length > 1)
    .sort((a, b) => b.word.length - a.word.length);

  if (!sorted.length) return paragraph;

  const mapByLower = new Map<string, NewsGlossaryItem>();
  for (const item of sorted) {
    mapByLower.set(item.word.toLowerCase(), item);
  }

  const pattern = sorted.map((g) => escapeRegex(g.word)).join('|');
  const regex = new RegExp(`(${pattern})`, 'gi');
  const parts = paragraph.split(regex);

  return parts.map((part, idx) => {
    const match = mapByLower.get(part.toLowerCase());
    if (!match) return <span key={idx}>{part}</span>;
    const isSelected = activeWord?.toLowerCase() === match.word.toLowerCase();
    return (
      <button
        key={idx}
        type="button"
        onClick={() => onSelectWord(match)}
        title={match.translationPt}
        className={`mx-0.5 inline rounded-md px-1 py-0.5 font-semibold underline decoration-indigo-400 decoration-dotted underline-offset-4 transition cursor-pointer ${
          isSelected
            ? 'bg-indigo-600 text-white no-underline'
            : 'bg-indigo-50 text-indigo-900 hover:bg-indigo-100 dark:bg-indigo-950/60 dark:text-indigo-200 dark:hover:bg-indigo-900/70'
        }`}
      >
        {part}
      </button>
    );
  });
}

export function NewsHub({ languageCode, onSaveVocabCard }: NewsHubProps) {
  const [news, setNews] = useState<DailyNewsResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [selectedArticleIdx, setSelectedArticleIdx] = useState(0);
  const [selectedLevel, setSelectedLevel] = useState<NewsCefrLevelKey>('B1_B2');
  const [activeGlossWord, setActiveGlossWord] = useState<NewsGlossaryItem | null>(null);
  const [savedWords, setSavedWords] = useState<Record<string, boolean>>({});
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({});

  // Estado do Vocabulary Match (5 palavras)
  const [matchSelectedWord, setMatchSelectedWord] = useState<string | null>(null);
  const [matchedWords, setMatchedWords] = useState<Record<string, boolean>>({});
  const [matchErrorPair, setMatchErrorPair] = useState<{ word: string; pt: string } | null>(null);

  const resetArticleInteractions = useCallback(() => {
    setActiveGlossWord(null);
    setQuizAnswers({});
    setMatchSelectedWord(null);
    setMatchedWords({});
    setMatchErrorPair(null);
  }, []);

  const loadNews = useCallback(
    async (forceRefresh = false) => {
      if (forceRefresh) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }
      const data = await fetchDailyNewsForLanguage(languageCode, forceRefresh);
      setNews(data);
      setSelectedArticleIdx(0);
      resetArticleInteractions();
      setLoading(false);
      setRefreshing(false);
    },
    [languageCode, resetArticleInteractions],
  );

  useEffect(() => {
    void loadNews(false);
  }, [loadNews]);

  const articles = news?.articles ?? [];
  const activeArticle = articles[selectedArticleIdx] ?? articles[0];
  const activeVariant =
    activeArticle?.levels[selectedLevel] ??
    activeArticle?.levels.B1_B2 ??
    activeArticle?.levels.A1_A2;

  const matchItems = useMemo(
    () => (activeVariant?.glossary ?? []).slice(0, 5),
    [activeVariant],
  );

  const shuffledTranslations = useMemo(() => {
    const items = matchItems.map((item, idx) => ({
      word: item.word,
      translationPt: item.translationPt,
      sortKey: (item.translationPt.length * 17 + idx * 31) % 97,
    }));
    return [...items].sort((a, b) => a.sortKey - b.sortKey);
  }, [matchItems]);

  const matchedCount = useMemo(
    () => matchItems.filter((item) => matchedWords[item.word]).length,
    [matchItems, matchedWords],
  );

  const handleMatchTranslationClick = (targetWordForPt: string, translationPt: string) => {
    if (!matchSelectedWord) return;
    if (matchedWords[targetWordForPt]) return;

    if (matchSelectedWord === targetWordForPt) {
      setMatchedWords((prev) => ({ ...prev, [matchSelectedWord]: true }));
      setMatchSelectedWord(null);
      setMatchErrorPair(null);
    } else {
      setMatchErrorPair({ word: matchSelectedWord, pt: translationPt });
    }
  };

  const handleSaveToSrs = (item: NewsGlossaryItem) => {
    if (!onSaveVocabCard || !activeArticle || !activeVariant) return;
    const key = `${languageCode}:${item.word.toLowerCase()}`;
    const card: VocabCard = {
      id: `news-${languageCode}-${item.word.toLowerCase().replace(/\s+/g, '-')}-${Date.now()}`,
      topicId: `news-${news?.date ?? 'today'}`,
      languageCode,
      word: item.word,
      translation: item.translationPt,
      ipa: item.ipa ?? '',
      exampleEn: activeVariant.title,
      examplePt: activeVariant.summary,
      category: 'news',
      strength: 'weak',
      reviewCount: 0,
    };
    onSaveVocabCard(card);
    setSavedWords((prev) => ({ ...prev, [key]: true }));
  };

  const questions = activeVariant?.questions ?? [];
  const answeredCount = Object.keys(quizAnswers).length;
  const correctCount = questions.reduce(
    (acc, q, idx) => (quizAnswers[idx] === q.correctIndex ? acc + 1 : acc),
    0,
  );

  return (
    <div
      data-testid="news-hub"
      className="mx-auto max-w-5xl space-y-6 p-4 sm:p-6"
    >
      {/* Cabeçalho */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-700 dark:bg-slate-900">
        <div className="flex items-center gap-3.5">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-600 text-white shadow-xs">
            <Newspaper className="h-6 w-6" />
          </div>
          <div>
            <h1 className="font-display text-2xl font-extrabold text-slate-900 dark:text-slate-100">
              Jornal FluentBridge
            </h1>
            <p className="text-xs font-medium text-slate-600 dark:text-slate-300">
              Reportagens reais adaptadas em 3 níveis CEFR · Idioma ativo:{' '}
              <span className="font-bold uppercase text-indigo-600 dark:text-indigo-400">
                {languageCode}
              </span>
              {news?.date ? ` · Edição ${news.date}` : ''}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => void loadNews(true)}
          disabled={loading || refreshing}
          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2 text-xs font-bold text-slate-700 transition hover:bg-slate-100 disabled:opacity-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
        >
          <RefreshCw className={`h-3.5 w-3.5 ${refreshing ? 'animate-spin' : ''}`} />
          {refreshing ? 'Atualizando...' : 'Atualizar edição'}
        </button>
      </div>

      {loading ? (
        <div className="rounded-3xl border border-slate-200 bg-white p-10 text-center text-sm font-semibold text-slate-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300">
          Carregando manchetes do dia...
        </div>
      ) : !activeArticle || !activeVariant ? (
        <div className="rounded-3xl border border-slate-200 bg-white p-10 text-center text-sm font-semibold text-slate-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300">
          Nenhuma reportagem disponível no momento.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Lista de manchetes */}
          {articles.length > 1 && (
            <div className="space-y-2.5 lg:col-span-4">
              <p className="px-1 text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Manchetes do dia
              </p>
              {articles.map((art, idx) => {
                const preview =
                  art.levels[selectedLevel]?.title ??
                  art.levels.B1_B2?.title ??
                  art.sourceName;
                const isSelected = idx === selectedArticleIdx;
                return (
                  <button
                    key={art.id}
                    type="button"
                    onClick={() => {
                      setSelectedArticleIdx(idx);
                      resetArticleInteractions();
                    }}
                    className={`w-full rounded-2xl border p-4 text-left transition cursor-pointer ${
                      isSelected
                        ? 'border-indigo-400 bg-indigo-50/70 shadow-2xs dark:border-indigo-500 dark:bg-indigo-950/50'
                        : 'border-slate-200 bg-white hover:border-indigo-200 dark:border-slate-700 dark:bg-slate-900 dark:hover:border-slate-600'
                    }`}
                  >
                    <p className="text-[11px] font-bold text-indigo-600 dark:text-indigo-400">
                      {art.sourceName}
                    </p>
                    <p className="mt-1 font-display text-sm font-extrabold text-slate-900 dark:text-slate-100">
                      {preview}
                    </p>
                  </button>
                );
              })}
            </div>
          )}

          {/* Leitor principal */}
          <div
            className={`space-y-6 ${
              articles.length > 1 ? 'lg:col-span-8' : 'lg:col-span-12'
            }`}
          >
            <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-700 dark:bg-slate-900 sm:p-8">
              {/* Seletor de nível da mesma reportagem */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4 dark:border-slate-800">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-slate-600 dark:text-slate-300">
                    <Sparkles className="h-3.5 w-3.5 text-indigo-500 dark:text-indigo-400" />
                    Nível da leitura:
                  </span>
                  {LEVEL_TABS.map((tab) => {
                    const active = selectedLevel === tab.key;
                    return (
                      <button
                        key={tab.key}
                        type="button"
                        data-testid={tab.testId}
                        onClick={() => {
                          setSelectedLevel(tab.key);
                          resetArticleInteractions();
                        }}
                        className={`rounded-xl px-3.5 py-1.5 text-xs font-extrabold transition cursor-pointer ${
                          active
                            ? 'bg-indigo-600 text-white shadow-2xs'
                            : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
                        }`}
                      >
                        {tab.label}
                      </button>
                    );
                  })}
                </div>

                <DualAudioButtons
                  text={`${activeVariant.title}. ${activeVariant.body}`}
                  languageCode={languageCode}
                  showSlow
                  showSpeedToggle
                  size="sm"
                />
              </div>

              <h2 className="mt-5 font-display text-2xl font-extrabold leading-snug text-slate-900 dark:text-slate-100">
                {activeVariant.title}
              </h2>

              <p className="mt-3 rounded-2xl bg-slate-50 p-4 text-sm font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-200">
                {activeVariant.summary}
              </p>

              {/* Parágrafos com palavras do glossário clicáveis inline */}
              <div className="mt-5 space-y-4 text-base leading-relaxed text-slate-800 dark:text-slate-100">
                {activeVariant.body
                  .split(/\n+/)
                  .filter((p) => p.trim().length > 0)
                  .map((para, pIdx) => (
                    <p key={pIdx}>
                      {renderParagraphWithGlossary(
                        para,
                        activeVariant.glossary,
                        activeGlossWord?.word,
                        setActiveGlossWord,
                      )}
                    </p>
                  ))}
              </div>

              {/* Glossário clicável */}
              {activeVariant.glossary.length > 0 && (
                <div className="mt-6 rounded-2xl border border-indigo-200 bg-indigo-50/60 p-4 dark:border-indigo-800 dark:bg-indigo-950/40">
                  <p className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-indigo-800 dark:text-indigo-200">
                    <BookOpen className="h-3.5 w-3.5" />
                    Glossário clicável ({activeVariant.glossary.length} termos · salve no SM-2)
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {activeVariant.glossary.map((item) => {
                      const isSelected = activeGlossWord?.word === item.word;
                      return (
                        <button
                          key={item.word}
                          type="button"
                          onClick={() => setActiveGlossWord(item)}
                          className={`rounded-xl border px-3 py-1.5 text-xs font-bold transition cursor-pointer ${
                            isSelected
                              ? 'border-indigo-500 bg-indigo-600 text-white'
                              : 'border-indigo-200 bg-white text-indigo-900 hover:border-indigo-400 dark:border-indigo-700 dark:bg-slate-900 dark:text-indigo-200 dark:hover:border-indigo-500'
                          }`}
                        >
                          {item.word}
                        </button>
                      );
                    })}
                  </div>

                  {activeGlossWord && (
                    <div className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-indigo-200 bg-white p-3.5 dark:border-indigo-700 dark:bg-slate-900">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <p className="font-display text-sm font-extrabold text-slate-900 dark:text-slate-100">
                            {activeGlossWord.word}
                          </p>
                          {activeGlossWord.ipa && (
                            <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                              {activeGlossWord.ipa}
                            </span>
                          )}
                          {activeGlossWord.partOfSpeech && (
                            <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-bold uppercase text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                              {activeGlossWord.partOfSpeech}
                            </span>
                          )}
                        </div>
                        <p className="mt-0.5 text-xs font-semibold text-indigo-700 dark:text-indigo-300">
                          {activeGlossWord.translationPt}
                        </p>
                      </div>

                      {onSaveVocabCard && (
                        <button
                          type="button"
                          onClick={() => handleSaveToSrs(activeGlossWord)}
                          disabled={Boolean(
                            savedWords[`${languageCode}:${activeGlossWord.word.toLowerCase()}`],
                          )}
                          className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-3.5 py-2 text-xs font-extrabold text-white transition hover:bg-emerald-700 disabled:bg-emerald-100 disabled:text-emerald-800 dark:disabled:bg-emerald-950 dark:disabled:text-emerald-300"
                        >
                          <Plus className="h-3.5 w-3.5" />
                          {savedWords[`${languageCode}:${activeGlossWord.word.toLowerCase()}`]
                            ? 'Salvo no SM-2'
                            : '+ Salvar no SM-2'}
                        </button>
                      )}
                    </div>
                  )}
                </div>
              )}

              {/* Vocabulary Match (5 palavras) */}
              {matchItems.length >= 3 && (
                <div
                  data-testid="news-vocab-match"
                  className="mt-5 rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-800/70"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-slate-700 dark:text-slate-200">
                      <Shuffle className="h-3.5 w-3.5 text-indigo-600 dark:text-indigo-400" />
                      Vocabulary Match ({matchItems.length} palavras) · {matchedCount}/
                      {matchItems.length}
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setMatchSelectedWord(null);
                        setMatchedWords({});
                        setMatchErrorPair(null);
                      }}
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-[11px] font-bold text-slate-700 hover:bg-slate-100 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-700"
                    >
                      <RotateCcw className="h-3 w-3" />
                      Reiniciar
                    </button>
                  </div>

                  <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                    Selecione uma palavra da reportagem e clique na tradução correspondente em português.
                  </p>

                  <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div className="space-y-2">
                      {matchItems.map((item) => {
                        const isMatched = Boolean(matchedWords[item.word]);
                        const isSelected = matchSelectedWord === item.word;
                        const isWrong = matchErrorPair?.word === item.word;
                        return (
                          <button
                            key={item.word}
                            type="button"
                            disabled={isMatched}
                            onClick={() => {
                              setMatchSelectedWord(item.word);
                              setMatchErrorPair(null);
                            }}
                            className={`w-full rounded-xl border px-3 py-2 text-left text-xs font-bold transition cursor-pointer disabled:cursor-default ${
                              isMatched
                                ? 'border-emerald-400 bg-emerald-50 text-emerald-900 dark:border-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-200'
                                : isWrong
                                  ? 'border-rose-400 bg-rose-50 text-rose-900 dark:border-rose-500 dark:bg-rose-950/60 dark:text-rose-200'
                                  : isSelected
                                    ? 'border-indigo-500 bg-indigo-600 text-white'
                                    : 'border-slate-200 bg-white text-slate-800 hover:border-indigo-300 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100'
                            }`}
                          >
                            {item.word}
                          </button>
                        );
                      })}
                    </div>

                    <div className="space-y-2">
                      {shuffledTranslations.map((entry) => {
                        const isMatched = Boolean(matchedWords[entry.word]);
                        const isWrong = matchErrorPair?.pt === entry.translationPt;
                        return (
                          <button
                            key={entry.word}
                            type="button"
                            disabled={isMatched || !matchSelectedWord}
                            onClick={() =>
                              handleMatchTranslationClick(entry.word, entry.translationPt)
                            }
                            className={`w-full rounded-xl border px-3 py-2 text-left text-xs font-bold transition cursor-pointer disabled:cursor-default ${
                              isMatched
                                ? 'border-emerald-400 bg-emerald-50 text-emerald-900 dark:border-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-200'
                                : isWrong
                                  ? 'border-rose-400 bg-rose-50 text-rose-900 dark:border-rose-500 dark:bg-rose-950/60 dark:text-rose-200'
                                  : 'border-slate-200 bg-white text-slate-800 hover:border-indigo-300 disabled:opacity-80 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100'
                            }`}
                          >
                            {entry.translationPt}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {matchedCount === matchItems.length && (
                    <div className="mt-3 flex items-center gap-2 rounded-xl bg-emerald-100 px-3 py-2 text-xs font-extrabold text-emerald-900 dark:bg-emerald-950/70 dark:text-emerald-200">
                      <CheckCircle2 className="h-4 w-4 shrink-0" />
                      Excelente! Todas as {matchItems.length} palavras foram combinadas corretamente.
                    </div>
                  )}
                </div>
              )}

              {/* Crédito e link original */}
              <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-4 text-xs text-slate-600 dark:border-slate-800 dark:text-slate-400">
                <span>Fonte original: {activeArticle.sourceName}</span>
                {activeArticle.sourceUrl && (
                  <a
                    href={activeArticle.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-bold text-indigo-600 hover:underline dark:text-indigo-400"
                  >
                    Ler matéria original
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </article>

            {/* Quiz de compreensão completo (6-8 questões) */}
            {questions.length > 0 && (
              <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-700 dark:bg-slate-900">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-display text-lg font-extrabold text-slate-900 dark:text-slate-100">
                    Compreensão da Reportagem ({questions.length} questões)
                  </h3>
                  {answeredCount > 0 && (
                    <span className="rounded-xl bg-indigo-50 px-3 py-1 text-xs font-extrabold text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-200">
                      Pontuação: {correctCount}/{questions.length}
                    </span>
                  )}
                </div>

                <div className="mt-4 space-y-5">
                  {questions.map((q, qIdx) => {
                    const picked = quizAnswers[qIdx];
                    const answered = picked !== undefined;
                    const isCorrect = answered && picked === q.correctIndex;
                    return (
                      <div
                        key={qIdx}
                        className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-700 dark:bg-slate-800/60"
                      >
                        <p className="font-display text-sm font-extrabold text-slate-900 dark:text-slate-100">
                          {qIdx + 1}. {q.question}
                        </p>
                        <div className="mt-3 space-y-2">
                          {q.options.map((opt, optIdx) => {
                            const isThis = picked === optIdx;
                            const isRight = optIdx === q.correctIndex;
                            let cls =
                              'border-slate-200 bg-white text-slate-800 hover:border-indigo-300 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-indigo-500';
                            if (answered) {
                              if (isRight) {
                                cls =
                                  'border-emerald-400 bg-emerald-50 text-emerald-900 dark:border-emerald-500 dark:bg-emerald-950/60 dark:text-emerald-200';
                              } else if (isThis) {
                                cls =
                                  'border-rose-400 bg-rose-50 text-rose-900 dark:border-rose-500 dark:bg-rose-950/60 dark:text-rose-200';
                              }
                            }
                            return (
                              <button
                                key={optIdx}
                                type="button"
                                disabled={answered}
                                onClick={() =>
                                  setQuizAnswers((prev) => ({ ...prev, [qIdx]: optIdx }))
                                }
                                className={`w-full rounded-xl border px-3.5 py-2.5 text-left text-xs font-bold transition cursor-pointer disabled:cursor-default ${cls}`}
                              >
                                {opt}
                              </button>
                            );
                          })}
                        </div>
                        {answered && (
                          <div className="mt-3 flex items-start gap-2 text-xs font-semibold">
                            {isCorrect ? (
                              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                            ) : (
                              <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600 dark:text-rose-400" />
                            )}
                            <span className="text-slate-700 dark:text-slate-200">
                              {q.explanationPt}
                            </span>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
