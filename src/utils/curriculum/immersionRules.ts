/**
 * @file src/utils/curriculum/immersionRules.ts
 * @description Regras de imersão do Ciclo 6 (F6). Define quando uma unidade B2/C1 deve estar 100% no idioma-alvo.
 * @exports mustUseTargetLanguage, ImmersionLevel
 */

export type ImmersionLevel = 'A1' | 'A2' | 'B1' | 'B2' | 'C1';

/**
 * Retorna true quando o nível exige 100% no idioma-alvo.
 * B2 e C1 sempre exigem, inclusive para cursos de português (pt), cujo idioma-alvo é o português.
 * Para pt em A1–B1 retorna false (imersão invertida: andaime em inglês).
 */
export function mustUseTargetLanguage(_languageCode: string, level: ImmersionLevel): boolean {
  if (level === 'B2' || level === 'C1') return true;
  return false;
}