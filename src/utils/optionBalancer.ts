/**
 * @file src/utils/optionBalancer.ts
 * @description Balanceador determinístico de comprimento e posição de alternativas em questões de múltipla escolha (listening e reading) para evitar pistas por tamanho ou posição fixa.
 * @exports balanceOptionLengths, balanceMultipleChoiceStep
 */
import type { CEFRLevel, LanguageCode, LessonStep } from '../types/learning';
import type { IrtDifficultyTier } from './irtDifficultyEngine';

type OptionLang = 'pt' | 'es' | 'en';

const PT_ACCENT_RE = /[ãõçâêô]/i;
const PT_WORD_RE =
  /\b(ele|ela|está|estão|não|para|com|uma|que|por|sobre|apenas|sempre|somente|porque|depois|antes|durante|entre|pelos?|pelas?|ainda|também|mesmo|sem)\b/i;
const ES_MARKER_RE =
  /[ñ¿¡]|\b(el|los|las|una|pero|aunque|según|porque|después|antes|durante|entre|siempre|nunca|solo|sobre|para|con|sin|más)\b/i;

const CLAUSES_PT: Record<'basic' | 'intermediate' | 'advanced', string[]> = {
  basic: [
    'de acordo com o que foi dito antes',
    'sem nenhuma mudança no horário combinado',
    'conforme o exemplo mostrado na cena',
    'antes do fim do atendimento no local',
    'junto com as pessoas do mesmo grupo',
    'durante a primeira parte da conversa',
  ],
  intermediate: [
    'conforme os detalhes mencionados no diálogo',
    'sem considerar as condições descritas no texto',
    'depois de confirmar os dados com a equipe',
    'apesar das orientações apresentadas no início',
    'seguindo apenas a rotina habitual do setor',
    'enquanto aguardavam a resposta do responsável',
  ],
  advanced: [
    'sem levar em conta as restrições apontadas no memorando',
    'independentemente da revisão formal solicitada pela equipe',
    'conforme uma interpretação parcial dos critérios descritos',
    'embora o cenário apresentado indique outra prioridade operacional',
    'desconsiderando o prazo estabelecido para a etapa seguinte',
    'com base apenas em premissas anteriores à atualização recente',
  ],
};

const CLAUSES_ES: Record<'basic' | 'intermediate' | 'advanced', string[]> = {
  basic: [
    'según lo que se comentó al principio',
    'sin ningún cambio en el horario previsto',
    'conforme al ejemplo mostrado en la escena',
    'antes de terminar la atención en el lugar',
    'junto con las personas del mismo grupo',
    'durante la primera parte de la conversación',
  ],
  intermediate: [
    'según los detalles mencionados en el diálogo',
    'sin considerar las condiciones descritas en el texto',
    'después de confirmar los datos con el equipo',
    'a pesar de las indicaciones presentadas al inicio',
    'siguiendo únicamente la rutina habitual del área',
    'mientras esperaban la respuesta del responsable',
  ],
  advanced: [
    'sin tener en cuenta las restricciones señaladas en el informe',
    'con independencia de la revisión formal solicitada por el equipo',
    'según una lectura parcial de los criterios establecidos',
    'aunque el contexto descrito indique otra prioridad operativa',
    'pasando por alto el plazo fijado para la siguiente etapa',
    'basándose solo en supuestos previos a la última actualización',
  ],
};

const CLAUSES_EN: Record<'basic' | 'intermediate' | 'advanced', string[]> = {
  basic: [
    'according to what was mentioned earlier',
    'without any change to the scheduled time',
    'following the example shown in the scene',
    'before the end of the session on site',
    'together with the rest of the group',
    'during the first part of the conversation',
  ],
  intermediate: [
    'according to the details mentioned in the briefing',
    'without considering the requirements described above',
    'after confirming the schedule with the local team',
    'despite the guidelines outlined at the beginning',
    'following only the standard routine for this case',
    'while waiting for confirmation from the coordinator',
  ],
  advanced: [
    'without accounting for the constraints noted in the memo',
    'regardless of the formal review requested by the team',
    'based on a partial reading of the stated criteria',
    'even though the context points to a different priority',
    'overlooking the deadline established for the next phase',
    'relying solely on assumptions made before the update',
  ],
};

function fnv1aHash(seed: string): number {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function createPrng(seed: string): () => number {
  let state = fnv1aHash(seed) || 1;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function detectOptionLanguage(
  options: string[],
  languageCode?: LanguageCode,
): OptionLang {
  const joined = options.join(' ');
  if (PT_ACCENT_RE.test(joined) || PT_WORD_RE.test(joined)) {
    return 'pt';
  }
  if (languageCode === 'pt' && !/\b(the|and|with|from|without|based)\b/i.test(joined)) {
    return 'pt';
  }
  if (languageCode === 'es' || ES_MARKER_RE.test(joined)) {
    return 'es';
  }
  return 'en';
}

function getLevelTier(
  level?: CEFRLevel,
  adaptiveTier?: IrtDifficultyTier,
): 'basic' | 'intermediate' | 'advanced' {
  let base: 'basic' | 'intermediate' | 'advanced';
  if (level === 'A1' || level === 'A2') base = 'basic';
  else if (level === 'B1') base = 'intermediate';
  else base = 'advanced';

  if (adaptiveTier === 'challenging') {
    if (base === 'basic') return 'intermediate';
    if (base === 'intermediate') return 'advanced';
    return 'advanced';
  }
  if (adaptiveTier === 'supportive') {
    if (base === 'advanced') return 'intermediate';
    if (base === 'intermediate') return 'basic';
    return 'basic';
  }
  return base;
}

function getClausePool(
  lang: OptionLang,
  level?: CEFRLevel,
  adaptiveTier?: IrtDifficultyTier,
): string[] {
  const tier = getLevelTier(level, adaptiveTier);
  if (lang === 'pt') return CLAUSES_PT[tier];
  if (lang === 'es') return CLAUSES_ES[tier];
  return CLAUSES_EN[tier];
}

function appendClauseNaturally(
  text: string,
  clause: string,
  useSemicolon: boolean,
): string {
  const trimmed = text.trim();
  const trailingMatch = trimmed.match(/([.!?])$/);
  const endPunct = trailingMatch ? trailingMatch[1] : '.';
  const base = trailingMatch ? trimmed.slice(0, -1).trimEnd() : trimmed;
  if (!base) return `${clause}${endPunct}`;
  const connector = useSemicolon ? '; ' : ', ';
  return `${base}${connector}${clause}${endPunct}`;
}

function computeAvgDistractorLength(
  options: string[],
  correctIndex: number,
): number {
  let total = 0;
  let count = 0;
  for (let i = 0; i < options.length; i++) {
    if (i === correctIndex) continue;
    total += options[i].length;
    count++;
  }
  return count > 0 ? total / count : 0;
}

/**
 * Equilibra o comprimento dos distratores em relação à alternativa correta
 * (sem alterar o significado da resposta correta) e embaralha deterministicamente
 * a ordem das alternativas usando `seed`.
 */
export function balanceOptionLengths(
  options: string[],
  correctIndex: number,
  seed: string,
  level?: CEFRLevel,
  languageCode?: LanguageCode,
  adaptiveTier?: IrtDifficultyTier,
): { options: string[]; correctIndex: number } {
  if (
    !Array.isArray(options) ||
    options.length < 2 ||
    correctIndex < 0 ||
    correctIndex >= options.length
  ) {
    return { options: [...(options ?? [])], correctIndex };
  }

  const originalCorrect = options[correctIndex];
  const working = [...options];
  const initialAvg = computeAvgDistractorLength(working, correctIndex);
  const maxDistractorLen = working.reduce(
    (max, opt, idx) => (idx === correctIndex ? max : Math.max(max, opt.length)),
    0,
  );

  const needsBalance =
    initialAvg > 0 &&
    (originalCorrect.length > initialAvg * 1.12 ||
      originalCorrect.length - maxDistractorLen > 6);

  if (needsBalance) {
    const optLang = detectOptionLanguage(working, languageCode);
    const pool = getClausePool(optLang, level, adaptiveTier);
    const baseOffset = fnv1aHash(seed) % pool.length;
    let clauseCursor = 0;

    // Extend short distractors up to 2 passes if needed so correctLen / avgDistractorLen <= 1.25
    for (let pass = 0; pass < 3; pass++) {
      const currentAvg = computeAvgDistractorLength(working, correctIndex);
      if (currentAvg > 0 && originalCorrect.length / currentAvg <= 1.2) {
        break;
      }

      const targetMinLen = Math.ceil(originalCorrect.length * 0.88);
      // Sort distractor indices shortest-first so the shortest ones get extended first
      const distractorIndices = working
        .map((_, idx) => idx)
        .filter((idx) => idx !== correctIndex)
        .sort((a, b) => working[a].length - working[b].length);

      let changedInPass = false;
      for (const idx of distractorIndices) {
        const avgNow = computeAvgDistractorLength(working, correctIndex);
        if (avgNow > 0 && originalCorrect.length / avgNow <= 1.2) {
          break;
        }
        if (working[idx].length >= targetMinLen && pass === 0) {
          continue;
        }
        const clause = pool[(baseOffset + clauseCursor) % pool.length];
        clauseCursor++;
        working[idx] = appendClauseNaturally(working[idx], clause, pass > 0);
        changedInPass = true;
      }

      if (!changedInPass) break;
    }
  }

  // Deterministic Fisher-Yates shuffle seeded by `seed`
  const rand = createPrng(`${seed}::shuffle`);
  const indices = working.map((_, i) => i);
  for (let i = indices.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    const tmp = indices[i];
    indices[i] = indices[j];
    indices[j] = tmp;
  }

  const shuffledOptions = indices.map((origIdx) => working[origIdx]);
  const newCorrectIndex = indices.indexOf(correctIndex);

  return {
    options: shuffledOptions,
    correctIndex: newCorrectIndex,
  };
}

/**
 * Aplica `balanceOptionLengths` em passos de múltipla escolha (`listening` e `reading`),
 * retornando quaisquer outros tipos de passo inalterados.
 */
export function balanceMultipleChoiceStep<T extends LessonStep>(
  step: T,
  level?: CEFRLevel,
  languageCode?: LanguageCode,
  adaptiveTier?: IrtDifficultyTier,
): T {
  if (step.type !== 'listening' && step.type !== 'reading') {
    return step;
  }

  const balanced = balanceOptionLengths(
    step.options,
    step.correctIndex,
    step.id,
    level,
    languageCode,
    adaptiveTier,
  );

  return {
    ...step,
    options: balanced.options,
    correctIndex: balanced.correctIndex,
  };
}
