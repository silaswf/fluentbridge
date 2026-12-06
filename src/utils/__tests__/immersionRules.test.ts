/**
 * @file src/utils/__tests__/immersionRules.test.ts
 * @description Testes das regras de imersão (F6).
 */
import { describe, it, expect } from 'vitest';
import { mustUseTargetLanguage } from '../curriculum/immersionRules';

describe('immersionRules', () => {
  it('B2 e C1 exigem idioma-alvo para todos os idiomas, inclusive pt', () => {
    for (const code of ['en','es','pt','ja','ar','he']) {
      expect(mustUseTargetLanguage(code, 'B2')).toBe(true);
      expect(mustUseTargetLanguage(code, 'C1')).toBe(true);
    }
  });
  it('A1/A2/B1 não exigem (exceto regra invertida não aplicável aqui)', () => {
    for (const code of ['en','es','ja']) {
      expect(mustUseTargetLanguage(code, 'A1')).toBe(false);
      expect(mustUseTargetLanguage(code, 'A2')).toBe(false);
      expect(mustUseTargetLanguage(code, 'B1')).toBe(false);
    }
  });
});