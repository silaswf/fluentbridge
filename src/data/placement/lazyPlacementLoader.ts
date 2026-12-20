/**
 * @file src/data/placement/lazyPlacementLoader.ts
 * @description Loader assíncrono sob demanda por idioma para o banco de questões do Teste de Nivelamento Adaptativo (CAT), reduzindo o chunk único placement-bank de ~471 kB para chunks por idioma (PERF-01).
 * @exports loadPlacementBankByLanguage
 */
import type { LanguageCode } from '../../types/learning';
import type { PlacementQuestion } from '../../utils/placementEngine';

const cache = new Map<LanguageCode, PlacementQuestion[]>();

export async function loadPlacementBankByLanguage(
  languageCode: LanguageCode = 'en',
): Promise<PlacementQuestion[]> {
  const cached = cache.get(languageCode);
  if (cached) return cached;

  let loaded: PlacementQuestion[] = [];
  switch (languageCode) {
    case 'en': {
      const [l, q] = await Promise.all([
        import('./placementListeningEn'),
        import('./placementEn'),
      ]);
      loaded = [...l.PLACEMENT_LISTENING_EN, ...q.PLACEMENT_QUESTIONS_EN];
      break;
    }
    case 'es': {
      const [l, q] = await Promise.all([
        import('./placementListeningEs'),
        import('./placementEs'),
      ]);
      loaded = [...l.PLACEMENT_LISTENING_ES, ...q.PLACEMENT_QUESTIONS_ES];
      break;
    }
    case 'fr': {
      const [l, q] = await Promise.all([
        import('./placementListeningFr'),
        import('./placementFr'),
      ]);
      loaded = [...l.PLACEMENT_LISTENING_FR, ...q.PLACEMENT_QUESTIONS_FR];
      break;
    }
    case 'it': {
      const [l, q] = await Promise.all([
        import('./placementListeningIt'),
        import('./placementIt'),
      ]);
      loaded = [...l.PLACEMENT_LISTENING_IT, ...q.PLACEMENT_QUESTIONS_IT];
      break;
    }
    case 'de': {
      const [l, q] = await Promise.all([
        import('./placementListeningDe'),
        import('./placementDe'),
      ]);
      loaded = [...l.PLACEMENT_LISTENING_DE, ...q.PLACEMENT_QUESTIONS_DE];
      break;
    }
    case 'ru': {
      const [l, q] = await Promise.all([
        import('./placementListeningRu'),
        import('./placementRu'),
      ]);
      loaded = [...l.PLACEMENT_LISTENING_RU, ...q.PLACEMENT_QUESTIONS_RU];
      break;
    }
    case 'ja': {
      const [l, q] = await Promise.all([
        import('./placementListeningJa'),
        import('./placementJa'),
      ]);
      loaded = [...l.PLACEMENT_LISTENING_JA, ...q.PLACEMENT_QUESTIONS_JA];
      break;
    }
    case 'zh': {
      const [l, q] = await Promise.all([
        import('./placementListeningZh'),
        import('./placementZh'),
      ]);
      loaded = [...l.PLACEMENT_LISTENING_ZH, ...q.PLACEMENT_QUESTIONS_ZH];
      break;
    }
    case 'ar': {
      const [l, q] = await Promise.all([
        import('./placementListeningAr'),
        import('./placementAr'),
      ]);
      loaded = [...l.PLACEMENT_LISTENING_AR, ...q.PLACEMENT_QUESTIONS_AR];
      break;
    }
    case 'nl': {
      const [l, q] = await Promise.all([
        import('./placementListeningNl'),
        import('./placementNl'),
      ]);
      loaded = [...l.PLACEMENT_LISTENING_NL, ...q.PLACEMENT_QUESTIONS_NL];
      break;
    }
    case 'af': {
      const [l, q] = await Promise.all([
        import('./placementListeningAf'),
        import('./placementAf'),
      ]);
      loaded = [...l.PLACEMENT_LISTENING_AF, ...q.PLACEMENT_QUESTIONS_AF];
      break;
    }
    case 'sv': {
      const [l, q] = await Promise.all([
        import('./placementListeningSv'),
        import('./placementSv'),
      ]);
      loaded = [...l.PLACEMENT_LISTENING_SV, ...q.PLACEMENT_QUESTIONS_SV];
      break;
    }
    case 'tr': {
      const [l, q] = await Promise.all([
        import('./placementListeningTr'),
        import('./placementTr'),
      ]);
      loaded = [...l.PLACEMENT_LISTENING_TR, ...q.PLACEMENT_TR];
      break;
    }
    case 'he': {
      const [l, q] = await Promise.all([
        import('./placementListeningHe'),
        import('./placementHe'),
      ]);
      loaded = [...l.PLACEMENT_LISTENING_HE, ...q.PLACEMENT_HE];
      break;
    }
    case 'nb': {
      const [l, q] = await Promise.all([
        import('./placementListeningNb'),
        import('./placementNb'),
      ]);
      loaded = [...l.PLACEMENT_LISTENING_NB, ...q.PLACEMENT_NB];
      break;
    }
    case 'da': {
      const [l, q] = await Promise.all([
        import('./placementListeningDa'),
        import('./placementDa'),
      ]);
      loaded = [...l.PLACEMENT_LISTENING_DA, ...q.PLACEMENT_DA];
      break;
    }
    case 'pt': {
      const [l, q] = await Promise.all([
        import('./placementListeningPt'),
        import('./placementPt'),
      ]);
      loaded = [...l.PLACEMENT_LISTENING_PT, ...q.PLACEMENT_PT];
      break;
    }
  }

  cache.set(languageCode, loaded);
  return loaded;
}
