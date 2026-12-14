/**
 * @file src/utils/__tests__/m4ImmersionAudit.test.ts
 * @description Ciclo 7 (M4) — Regressões para `hasPortugueseHeuristicHit` (fronteiras Unicode + homógrafos) e desempate de famílias cognatas em `detectLanguage`.
 * @exports m4ImmersionAuditTests
 */
import { describe, expect, it } from 'vitest';
import { hasPortugueseHeuristicHit } from '../curriculum/contentAudit';
import { detectLanguage, detectPedagogicalLeak } from '../curriculum/languageDetector';

describe('M4 — hasPortugueseHeuristicHit (Unicode + homógrafos)', () => {
  it('does not false-match substrings like jurídica or periódica as dica in Spanish', () => {
    expect(
      hasPortugueseHeuristicHit(
        'La seguridad jurídica y la revisión periódica son esenciales en la frase.',
        'es',
      ),
    ).toBe(false);
  });

  it('ignores valid target-language homographs in it/fr/en/sv/da/af', () => {
    expect(hasPortugueseHeuristicHit('Rileggi la frase e scegli un alternativa valida.', 'it')).toBe(false);
    expect(hasPortugueseHeuristicHit('Cette pratique marque un tournant décisif.', 'fr')).toBe(false);
    expect(hasPortugueseHeuristicHit('Review the complete methodology carefully.', 'en')).toBe(false);
    expect(hasPortugueseHeuristicHit('Øv udtrykket som én samlet frase.', 'da')).toBe(false);
    expect(hasPortugueseHeuristicHit('En alternativ eller alternativa lösning.', 'sv')).toBe(false);
  });

  it('still catches genuine Portuguese instructions in non-pt courses', () => {
    expect(hasPortugueseHeuristicHit('Escolha a opção correta abaixo.', 'es')).toBe(true);
    expect(hasPortugueseHeuristicHit('Não tem problema nenhum.', 'nl')).toBe(true);
    expect(hasPortugueseHeuristicHit('Veja esta dica importante.', 'en')).toBe(true);
  });
});

describe('M4 — cognate sibling tie-breaking without weakening leak detection', () => {
  it('disambiguates Nordic and West Germanic cognate sentences when hintLang matches', () => {
    expect(
      detectLanguage('Det er viktig for alle å delta i møtet om fremtiden.', 'nb').language,
    ).toBe('nb');
    expect(
      detectLanguage('Det er vigtigt for alle at deltage i mødet om fremtiden.', 'da').language,
    ).toBe('da');
  });

  it('never uses hintLang to hide genuine Portuguese leaks in B2/C1 courses', () => {
    const leakEs = detectPedagogicalLeak(
      { explanation: 'Você deve escolher a opção correta segundo o texto acima.' },
      'es',
      'B2',
    );
    expect(leakEs.leak).toBe(true);

    const leakNl = detectPedagogicalLeak(
      { hintTip: 'Não se esqueça de revisar esta reunião antes de enviar.' },
      'nl',
      'C1',
    );
    expect(leakNl.leak).toBe(true);
  });
});
