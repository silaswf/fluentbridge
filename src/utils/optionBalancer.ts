/**
 * @file src/utils/optionBalancer.ts
 * @description Balanceador determinístico de comprimento e posição de alternativas em questões de múltipla escolha (listening, reading e story) nos 17 idiomas para evitar pistas por tamanho ou posição fixa.
 * @exports balanceOptionLengths, balanceMultipleChoiceStep
 */
import type { CEFRLevel, LanguageCode, LessonStep } from '../types/learning';
import type { IrtDifficultyTier } from './irtDifficultyEngine';
import { isImmersionEnabled } from '../config/curriculumFlags';

type OptionLang = LanguageCode;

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

const EXTRA_CLAUSES: Partial<Record<LanguageCode, Record<'basic' | 'intermediate' | 'advanced', string[]>>> = {
  fr: {
    basic: ['selon ce qui a été dit au début', 'sans aucun changement prévu', 'avant la fin de la séance'],
    intermediate: ['selon les détails mentionnés dans le dialogue', 'sans tenir compte des conditions décrites', 'après avoir confirmé avec l’équipe'],
    advanced: ['sans tenir compte des contraintes évoquées', 'indépendamment de la révision formelle demandée', 'malgré les priorités indiquées dans le contexte'],
  },
  it: {
    basic: ['secondo quanto detto all’inizio', 'senza alcun cambio previsto', 'prima della fine dell’incontro'],
    intermediate: ['secondo i dettagli citati nel dialogo', 'senza considerare le condizioni descritte', 'dopo aver confermato con il gruppo'],
    advanced: ['senza considerare i vincoli indicati nel testo', 'indipendentemente dalla revisione formale richiesta', 'nonostante le priorità emerse nel contesto'],
  },
  de: {
    basic: ['gemäß dem, was zuvor gesagt wurde', 'ohne Änderung des geplanten Ablaufs', 'vor dem Ende des Gesprächs'],
    intermediate: ['entsprechend den im Dialog genannten Details', 'ohne die genannten Bedingungen zu beachten', 'nach Rücksprache mit dem Team'],
    advanced: ['ohne Berücksichtigung der genannten Einschränkungen', 'unabhängig von der formalen Überprüfung', 'obwohl der Kontext eine andere Priorität nahelegt'],
  },
  ru: {
    basic: ['согласно сказанному в начале диалога', 'без изменений в общем расписании', 'до завершения основной встречи'],
    intermediate: ['учитывая детали из первой части разговора', 'без учёта описанных выше условий', 'после уточнения всех сроков с командой'],
    advanced: ['без учёта ограничений, указанных в отчёте', 'независимо от формальной проверки проекта', 'вопреки приоритетам, обозначенным в тексте'],
  },
  ja: {
    basic: ['最初に話された内容によると', '予定された時間の変更なしで', '会話が終わる前の段階で'],
    intermediate: ['対話で述べられた詳細に基づいて', '上記の条件を考慮しないまま', 'チームに確認を取った後で'],
    advanced: ['文書に記された制約を踏まえずに', '正式な見直しとは無関係に', '文脈が示す別の優先事項にもかかわらず'],
  },
  zh: {
    basic: ['根据前面提到的内容来看', '在原定安排没有任何变化下', '在本次交流结束之前'],
    intermediate: ['根据对话中提到的具体细节', '没有考虑上文所述的条件', '在与团队确认所有细节之后'],
    advanced: ['未将备忘录中的限制纳入考量', '无论团队是否提出正式复核', '尽管语境指向了另一项优先事项'],
  },
  ar: {
    basic: ['وفقاً لما ذُكر في بداية الحديث', 'دون أي تغيير في الموعد المحدد', 'قبل انتهاء الجلسة الحالية'],
    intermediate: ['بحسب التفاصيل الواردة في الحوار', 'دون مراعاة الشروط المذكورة أعلاه', 'بعد تأكيد الموعد مع الفريق'],
    advanced: ['دون احتساب القيود المشار إليها في التقرير', 'بغض النظر عن المراجعة الرسمية المطلوبة', 'رغم أن السياق يشير إلى أولوية مختلفة'],
  },
  nl: {
    basic: ['volgens wat eerder werd gezegd', 'zonder wijziging van het tijdstip', 'vóór het einde van het gesprek'],
    intermediate: ['volgens de details in de dialoog', 'zonder de beschreven voorwaarden mee te wegen', 'na bevestiging met het lokale team'],
    advanced: ['zonder rekening te houden met de beperkingen', 'ongeacht de formele herziening van het team', 'hoewel de context op een andere prioriteit wijst'],
  },
  af: {
    basic: ['volgens wat vroeër genoem is', 'sonder enige verandering aan die tyd', 'voor die einde van die gesprek'],
    intermediate: ['volgens die besonderhede in die dialoog', 'sonder om die voorwaardes te oorweeg', 'ná bevestiging met die plaaslike span'],
    advanced: ['sonder om die genoemde beperkings in ag te neem', 'ongeag die formele hersiening wat gevra is', 'hoewel die konteks op ’n ander prioriteit dui'],
  },
  sv: {
    basic: ['enligt det som nämndes tidigare', 'utan någon ändring av tiden', 'före slutet av samtalet'],
    intermediate: ['enligt detaljerna som nämndes i dialogen', 'utan att beakta de beskrivna villkoren', 'efter att ha bekräftat med teamet'],
    advanced: ['utan hänsyn till de angivna begränsningarna', 'oberoende av den formella granskningen', 'trots att sammanhanget pekar på en annan prioritering'],
  },
  tr: {
    basic: ['daha önce belirtilenlere göre', 'planlanan saatte değişiklik olmadan', 'görüşmenin sonundan önce'],
    intermediate: ['diyalogda geçen ayrıntılara göre', 'yukarıda açıklanan koşulları dikkate almadan', 'ekiple teyit ettikten sonra'],
    advanced: ['raporda belirtilen kısıtları hesaba katmadan', 'ekibin talep ettiği resmî incelemeden bağımsız olarak', 'bağlam farklı bir önceliğe işaret etse de'],
  },
  he: {
    basic: ['לפי מה שנאמר בתחילת השיחה', 'ללא כל שינוי במועד שנקבע', 'לפני סיום המפגש במקום'],
    intermediate: ['לפי הפרטים שהוזכרו בדיאלוג', 'בלי להתחשב בתנאים שתוארו לעיל', 'לאחר אישור הנתונים עם הצוות'],
    advanced: ['בלי להביא בחשבון את המגבלות שצוינו', 'ללא קשר לבדיקה הרשמית שביקש הצוות', 'למרות שההקשר מצביע על עדיפות אחרת'],
  },
  nb: {
    basic: ['ifølge det som ble nevnt tidligere', 'uten noen endring i tidspunktet', 'før slutten av samtalen'],
    intermediate: ['ifølge detaljene som ble nevnt i dialogen', 'uten å ta hensyn til vilkårene over', 'etter å ha bekreftet med teamet'],
    advanced: ['uten å ta høyde for begrensningene i notatet', 'uavhengig av den formelle gjennomgangen', 'selv om konteksten peker mot en annen prioritering'],
  },
  da: {
    basic: ['ifølge det, der blev nævnt tidligere', 'uden nogen ændring i tidspunktet', 'før slutningen af samtalen'],
    intermediate: ['ifølge detaljerne nævnt i dialogen', 'uden at tage hensyn til vilkårene ovenfor', 'efter bekræftelse med teamet'],
    advanced: ['uden at medregne de nævnte begrænsninger', 'uafhængigt af den formelle gennemgang', 'selvom konteksten peger på en anden prioritering'],
  },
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
  level?: CEFRLevel,
): OptionLang {
  // Em B2/C1 (imersão ativa), as alternativas devem permanecer 100% no idioma-alvo.
  if (level && languageCode && isImmersionEnabled(languageCode, level)) {
    return languageCode;
  }
  const joined = options.join(' ');
  if (/[\u0600-\u06ff]/.test(joined)) return 'ar';
  if (/[\u0590-\u05ff]/.test(joined)) return 'he';
  if (/[\u3040-\u30ff]/.test(joined)) return 'ja';
  if (/[\u4e00-\u9fff]/.test(joined)) return 'zh';
  if (/[\u0400-\u04ff]/.test(joined)) return 'ru';
  if (languageCode === 'pt') {
    if (!PT_ACCENT_RE.test(joined) && /\b(the|and|with|from|without|based|for|writing|formal|email|going|buying)\b/i.test(joined)) {
      return 'en';
    }
    return 'pt';
  }
  if (PT_ACCENT_RE.test(joined) || PT_WORD_RE.test(joined)) {
    return 'pt';
  }
  if (ES_MARKER_RE.test(joined)) {
    return 'es';
  }
  return languageCode ?? 'en';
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
  if (lang === 'en') return CLAUSES_EN[tier];
  return EXTRA_CLAUSES[lang]?.[tier] ?? CLAUSES_EN[tier];
}

function appendClauseNaturally(
  text: string,
  clause: string,
  useSemicolon: boolean,
  lang?: OptionLang,
): string {
  const trimmed = text.trim();
  if (lang === 'ja' || lang === 'zh') {
    const endPunct = /[。！？]$/.test(trimmed) ? trimmed.slice(-1) : '。';
    const base = trimmed.replace(/[。！？.!?]+$/, '').trimEnd();
    return base ? `${base}、${clause}${endPunct}` : `${clause}${endPunct}`;
  }
  const trailingMatch = trimmed.match(/([.!?])$/);
  const endPunct = trailingMatch ? trailingMatch[1] : '.';
  const base = trailingMatch ? trimmed.slice(0, -1).trimEnd() : trimmed;
  if (!base) return `${clause}${endPunct}`;
  const connector = lang === 'ar' ? (useSemicolon ? '؛ ' : '، ') : useSemicolon ? '; ' : ', ';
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
    const optLang = detectOptionLanguage(working, languageCode, level);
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
        working[idx] = appendClauseNaturally(working[idx], clause, pass > 0, optLang);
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
 * Embaralha alternativas de múltipla escolha de forma determinística (Fisher-Yates)
 * sem injetar cláusulas sintéticas de preenchimento (CUR-NEW-01).
 */
export function shuffleOptionsDeterministic(
  options: string[],
  correctIndex: number,
  seed: string,
): { options: string[]; correctIndex: number } {
  if (options.length <= 1) {
    return { options: [...options], correctIndex };
  }
  const safeCorrect =
    correctIndex >= 0 && correctIndex < options.length ? correctIndex : 0;
  const rand = createPrng(`${seed}::shuffle`);
  const indices = options.map((_, i) => i);
  for (let i = indices.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    const tmp = indices[i];
    indices[i] = indices[j];
    indices[j] = tmp;
  }
  return {
    options: indices.map((origIdx) => options[origIdx]),
    correctIndex: indices.indexOf(safeCorrect),
  };
}

/**
 * Aplica `balanceOptionLengths` em passos de múltipla escolha (`listening`, `reading` e `story`),
 * e `shuffleOptionsDeterministic` em `extensive_reading` (CUR-NEW-01).
 */
export function balanceMultipleChoiceStep<T extends LessonStep>(
  step: T,
  level?: CEFRLevel,
  languageCode?: LanguageCode,
  adaptiveTier?: IrtDifficultyTier,
): T {
  if (step.type === 'extensive_reading') {
    const shuffledQuestions = step.questions.map((q, idx) => {
      const sh = shuffleOptionsDeterministic(
        q.options,
        q.correctIndex,
        `${step.id}::q${idx}`,
      );
      return {
        ...q,
        options: sh.options,
        correctIndex: sh.correctIndex,
      };
    });
    return {
      ...step,
      questions: shuffledQuestions,
    } as T;
  }

  if (step.type !== 'listening' && step.type !== 'reading' && step.type !== 'story') {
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
