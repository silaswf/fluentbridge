/**
 * @file src/components/review/VocabCatalogTab.tsx
 * @description Aba de lista e catálogo de vocabulário com busca assíncrona via Web Worker (searchVocabCardsAsync), paginação até 60 cards e virtualização O(1) acima de 60 cards.
 * @exports VocabCatalogTab
 */
import { useEffect, useMemo, useState } from 'react';
import { Search, Sparkles } from 'lucide-react';
import type { CEFRLevel, Topic, VocabCard } from '../../types/learning';
import { searchVocabCardsAsync } from '../../utils/searchWorkerClient';
import { DualAudioButtons } from '../DualAudioButtons';
import { VirtualList } from '../common/VirtualList';
import { STRENGTH_META } from './FlashcardsTab';

interface VocabCatalogTabProps {
  cards: VocabCard[];
  search: string;
  onChangeSearch: (value: string) => void;
  topicLevelMap: Map<string, CEFRLevel>;
  topicLangMap: Map<string, Topic['languageCode']>;
}

export function VocabCatalogTab({
  cards,
  search,
  onChangeSearch,
  topicLevelMap,
  topicLangMap,
}: VocabCatalogTabProps) {
  const [listVisibleCount, setListVisibleCount] = useState(60);
  const [matchedIds, setMatchedIds] = useState<string[] | null>(null);
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 768 : true,
  );

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const onResize = () => setIsDesktop(window.innerWidth >= 768);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    const trimmed = search.trim();
    if (!trimmed) {
      setMatchedIds(null);
      return;
    }

    let cancelled = false;
    void searchVocabCardsAsync(cards, { query: trimmed }).then((ids) => {
      if (!cancelled) {
        setMatchedIds(ids);
        setListVisibleCount(60);
      }
    });

    return () => {
      cancelled = true;
    };
  }, [cards, search]);

  const displayedCards = useMemo(() => {
    if (!search.trim() || matchedIds === null) return cards;
    const byId = new Map(cards.map((c) => [c.id, c]));
    return matchedIds
      .map((id) => byId.get(id))
      .filter((c): c is VocabCard => Boolean(c));
  }, [cards, matchedIds, search]);

  const renderCard = (item: VocabCard) => (
    <div
      key={item.id}
      className="flex h-full flex-col justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-md bg-slate-100 px-1.5 py-0.5 font-mono text-[10px] font-bold text-slate-600">
              {topicLevelMap.get(item.topicId) ?? 'A1'}
            </span>
            <h3 className="font-display text-base font-bold text-slate-900">
              {item.word}
            </h3>
            <span className="font-mono text-xs text-slate-400">
              {item.ipa}
            </span>
          </div>
          <p className="mt-0.5 text-sm font-semibold text-blue-700">
            {item.translation}
          </p>
        </div>
        <DualAudioButtons
          text={item.word}
          languageCode={
            item.languageCode ??
            topicLangMap.get(item.topicId) ??
            'en'
          }
          size="xs"
        />
      </div>

      <div className="rounded-xl bg-slate-50 px-3 py-2 text-xs">
        <p className="font-medium text-slate-800">{item.exampleEn}</p>
        <p className="text-slate-500">{item.examplePt}</p>
      </div>

      <div className="flex items-center justify-between text-[11px]">
        <span className="inline-flex items-center gap-1 font-medium text-slate-500">
          <Sparkles className="h-3 w-3 text-slate-400" />
          {item.category}
        </span>
        <span
          className={`rounded-full border px-2 py-0.5 font-bold ${
            STRENGTH_META[item.strength].badge
          }`}
        >
          {STRENGTH_META[item.strength].label}
        </span>
      </div>
    </div>
  );

  const useVirtual = displayedCards.length > 60;

  return (
    <div className="space-y-4">
      <div className="relative">
        <Search className="absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          data-testid="vocab-catalog-search-input"
          value={search}
          onChange={(e) => onChangeSearch(e.target.value)}
          placeholder="Buscar palavra, tradução ou categoria..."
          className="w-full rounded-2xl border border-slate-200 bg-white py-3 pr-4 pl-10 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 focus:outline-none"
        />
      </div>

      {useVirtual ? (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-[11px] font-bold text-emerald-800">
              Virtualização ativa · {displayedCards.length} cards · DOM otimizado
            </span>
          </div>
          <VirtualList
            items={displayedCards}
            itemHeight={192}
            containerHeight={640}
            overscan={6}
            columns={isDesktop ? 2 : 1}
            dataTestId="vocab-virtual-list"
            getItemKey={(item) => item.id}
            renderItem={(item) => renderCard(item)}
          />
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            {displayedCards.slice(0, listVisibleCount).map((item) => renderCard(item))}
          </div>

          {displayedCards.length > listVisibleCount && (
            <div className="flex justify-center pt-2">
              <button
                type="button"
                data-testid="vocab-load-more-btn"
                onClick={() => setListVisibleCount((c) => c + 60)}
                className="rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 cursor-pointer"
              >
                Mostrar mais ({listVisibleCount} de {displayedCards.length} cards)
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
