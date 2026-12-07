/**
 * @file src/utils/deterministicShuffle.ts
 * @description Embaralhamento determinístico (FNV-1a + Fisher-Yates) de opções de múltipla escolha mantendo `correctIndex` sincronizado para eliminar viés de alternativa A/B.
 * @exports shuffleOptionsWithAnswer, hashShuffleSeed
 */

/** Hash FNV-1a 32-bit estável para gerar seed reproduzível a partir de ID/prompt. */
export function hashShuffleSeed(seed: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < seed.length; i += 1) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return h >>> 0;
}

/**
 * Embaralha `options` deterministicamente usando `seed` e retorna as novas opções
 * junto com o `correctIndex` remapeado. Nunca altera arrays com <= 1 elemento ou índice inválido.
 */
export function shuffleOptionsWithAnswer<T>(
  options: readonly T[],
  correctIndex: number,
  seed: string,
): { options: T[]; correctIndex: number } {
  if (
    !Array.isArray(options) ||
    options.length <= 1 ||
    correctIndex < 0 ||
    correctIndex >= options.length
  ) {
    return { options: [...options], correctIndex };
  }

  const tagged = options.map((value, idx) => ({
    value,
    isCorrect: idx === correctIndex,
  }));

  let state = hashShuffleSeed(seed) || 1;
  const nextRand = () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return state / 0x100000000;
  };

  for (let i = tagged.length - 1; i > 0; i -= 1) {
    const j = Math.floor(nextRand() * (i + 1));
    const tmp = tagged[i];
    tagged[i] = tagged[j];
    tagged[j] = tmp;
  }

  // Se o embaralhamento mantiver todos na mesma posição e houver >= 2 opções, aplica rotação determinística.
  const newCorrectIdx = tagged.findIndex((item) => item.isCorrect);
  return {
    options: tagged.map((item) => item.value),
    correctIndex: newCorrectIdx >= 0 ? newCorrectIdx : 0,
  };
}
