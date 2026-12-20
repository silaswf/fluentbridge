/**
 * @file src/data/placement/index.ts
 * @description Registro central das 935 questões do Teste de Nivelamento Adaptativo (CAT) nos 17 idiomas (680 de leitura/uso + 255 de listening do C8.3 CUR-06) e UI localizadas.
 * @exports ALL_PLACEMENT_QUESTIONS, getPlacementBankByLanguage, loadPlacementBankByLanguage, PlacementUiStrings, getPlacementUiStrings
 */
import type { LanguageCode } from '../../types/learning';
import type { PlacementQuestion } from '../../utils/placementEngine';
export { loadPlacementBankByLanguage } from './lazyPlacementLoader';
export { getPlacementUiStrings, type PlacementUiStrings } from './uiStrings';
import { PLACEMENT_QUESTIONS_DE } from './placementDe';
import { PLACEMENT_LISTENING_AF } from './placementListeningAf';
import { PLACEMENT_LISTENING_AR } from './placementListeningAr';
import { PLACEMENT_LISTENING_DA } from './placementListeningDa';
import { PLACEMENT_LISTENING_DE } from './placementListeningDe';
import { PLACEMENT_LISTENING_EN } from './placementListeningEn';
import { PLACEMENT_LISTENING_ES } from './placementListeningEs';
import { PLACEMENT_LISTENING_FR } from './placementListeningFr';
import { PLACEMENT_LISTENING_HE } from './placementListeningHe';
import { PLACEMENT_LISTENING_IT } from './placementListeningIt';
import { PLACEMENT_LISTENING_JA } from './placementListeningJa';
import { PLACEMENT_LISTENING_NB } from './placementListeningNb';
import { PLACEMENT_LISTENING_NL } from './placementListeningNl';
import { PLACEMENT_LISTENING_PT } from './placementListeningPt';
import { PLACEMENT_LISTENING_RU } from './placementListeningRu';
import { PLACEMENT_LISTENING_SV } from './placementListeningSv';
import { PLACEMENT_LISTENING_TR } from './placementListeningTr';
import { PLACEMENT_LISTENING_ZH } from './placementListeningZh';
import { PLACEMENT_QUESTIONS_EN } from './placementEn';
import { PLACEMENT_QUESTIONS_ES } from './placementEs';
import { PLACEMENT_QUESTIONS_FR } from './placementFr';
import { PLACEMENT_QUESTIONS_IT } from './placementIt';
import { PLACEMENT_QUESTIONS_RU } from './placementRu';
import { PLACEMENT_QUESTIONS_JA } from './placementJa';
import { PLACEMENT_QUESTIONS_ZH } from './placementZh';
import { PLACEMENT_QUESTIONS_AR } from './placementAr';
import { PLACEMENT_QUESTIONS_NL } from './placementNl';
import { PLACEMENT_QUESTIONS_AF } from './placementAf';
import { PLACEMENT_QUESTIONS_SV } from './placementSv';
import { PLACEMENT_TR } from './placementTr';
import { PLACEMENT_HE } from './placementHe';
import { PLACEMENT_NB } from './placementNb';
import { PLACEMENT_DA } from './placementDa';
import { PLACEMENT_PT } from './placementPt';

export const ALL_PLACEMENT_QUESTIONS: PlacementQuestion[] = [
  // C8.3 (CUR-06) — itens de listening (skill/audioText) intercalados aos bancos
  // legados; o CAT os sorteia apenas nos passos dedicados quando há áudio.
  ...PLACEMENT_LISTENING_EN,
  ...PLACEMENT_LISTENING_ES,
  ...PLACEMENT_LISTENING_FR,
  ...PLACEMENT_LISTENING_IT,
  ...PLACEMENT_LISTENING_DE,
  ...PLACEMENT_LISTENING_RU,
  ...PLACEMENT_LISTENING_JA,
  ...PLACEMENT_LISTENING_ZH,
  ...PLACEMENT_LISTENING_AR,
  ...PLACEMENT_LISTENING_NL,
  ...PLACEMENT_LISTENING_AF,
  ...PLACEMENT_LISTENING_SV,
  ...PLACEMENT_LISTENING_TR,
  ...PLACEMENT_LISTENING_HE,
  ...PLACEMENT_LISTENING_NB,
  ...PLACEMENT_LISTENING_DA,
  ...PLACEMENT_LISTENING_PT,
  ...PLACEMENT_QUESTIONS_EN,
  ...PLACEMENT_QUESTIONS_ES,
  ...PLACEMENT_QUESTIONS_FR,
  ...PLACEMENT_QUESTIONS_IT,
  ...PLACEMENT_QUESTIONS_DE,
  ...PLACEMENT_QUESTIONS_RU,
  ...PLACEMENT_QUESTIONS_JA,
  ...PLACEMENT_QUESTIONS_ZH,
  ...PLACEMENT_QUESTIONS_AR,
  ...PLACEMENT_QUESTIONS_NL,
  ...PLACEMENT_QUESTIONS_AF,
  ...PLACEMENT_QUESTIONS_SV,
  ...PLACEMENT_TR,
  ...PLACEMENT_HE,
  ...PLACEMENT_NB,
  ...PLACEMENT_DA,
  ...PLACEMENT_PT,
];

export function getPlacementBankByLanguage(
  languageCode: LanguageCode = 'en',
): PlacementQuestion[] {
  const bank = ALL_PLACEMENT_QUESTIONS.filter(
    (q) => q.languageCode === languageCode,
  );
  return bank.length > 0 ? bank : PLACEMENT_QUESTIONS_EN;
}
