/**
 * @file src/workers/searchIndex.worker.ts
 * @description Web Worker dedicado para indexação e busca off-thread de tópicos da trilha e cartões de vocabulário SRS/FSRS.
 * @exports none
 */
import {
  searchTopicsSync,
  searchVocabCardsSync,
  type SearchWorkerRequest,
  type SearchWorkerResponse,
} from '../utils/searchWorkerClient';

self.onmessage = (event: MessageEvent<SearchWorkerRequest>) => {
  const req = event.data;
  if (!req || !req.requestId) return;

  let ids: string[] = [];
  if (req.type === 'search_topics') {
    ids = searchTopicsSync(
      req.payload.items,
      req.payload.query,
      req.payload.limit,
    );
  } else if (req.type === 'search_vocab') {
    ids = searchVocabCardsSync(
      req.payload.cards,
      req.payload.options,
      req.payload.nowMs,
    );
  }

  const response: SearchWorkerResponse = {
    requestId: req.requestId,
    ids,
  };
  self.postMessage(response);
};
