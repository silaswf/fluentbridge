/**
 * @file src/utils/formantSpectrogram.ts
 * @description Analisador determinístico de envelope silábico e contorno de pitch para comparação entre fala-alvo e fala do aluno.
 * @exports SyllableEnvelopeBar, analyzeSyllableEnvelopeAndPitch
 */

export interface SyllableEnvelopeBar {
  index: number;
  label: string;
  targetDurationMs: number;
  studentDurationMs: number;
  pitchContourTarget: number;
  pitchContourStudent: number;
}

function splitIntoSyllableChunks(text: string): string[] {
  const cleaned = text.trim();
  if (!cleaned) return [];

  const words = cleaned.split(/\s+/).filter(Boolean);
  const chunks: string[] = [];

  for (const word of words) {
    const cleanWord = word.replace(/[^\p{L}\p{N}]/gu, '');
    if (!cleanWord) continue;

    if (/[\u3040-\u30ff\u4e00-\u9fff]/.test(cleanWord)) {
      for (const ch of cleanWord) {
        chunks.push(ch);
      }
      continue;
    }

    const parts = cleanWord.match(/[^aeiouyáéíóúàèìòùâêîôûãõäëïöü]*[aeiouyáéíóúàèìòùâêîôûãõäëïöü]+[^aeiouyáéíóúàèìòùâêîôûãõäëïöü]*/gi);
    if (parts && parts.length > 0) {
      for (const p of parts) {
        chunks.push(p);
      }
    } else {
      chunks.push(cleanWord);
    }
  }

  return chunks;
}

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

export function analyzeSyllableEnvelopeAndPitch(
  targetText: string,
  spokenText: string,
  audioEnergyBins?: number[]
): {
  bars: SyllableEnvelopeBar[];
  alignmentScore: number;
  pitchMatchScore: number;
  coachingTipPt: string;
} {
  const targetSyllables = splitIntoSyllableChunks(targetText);
  const spokenSyllables = splitIntoSyllableChunks(spokenText);

  if (targetSyllables.length === 0) {
    return {
      bars: [],
      alignmentScore: 0,
      pitchMatchScore: 0,
      coachingTipPt: 'Informe uma frase-alvo válida para analisar a prosódia silábica.',
    };
  }

  const isQuestion = targetText.trim().endsWith('?');
  const bars: SyllableEnvelopeBar[] = [];
  let durationDiffSum = 0;
  let pitchDiffSum = 0;

  for (let i = 0; i < targetSyllables.length; i++) {
    const label = targetSyllables[i];
    const progress = targetSyllables.length > 1 ? i / (targetSyllables.length - 1) : 0.5;

    const targetDurationMs = Math.round(140 + Math.min(180, label.length * 28));
    const targetWave = isQuestion
      ? 140 + Math.round(progress * 70)
      : 175 - Math.round(progress * 40) + (i === Math.floor(targetSyllables.length / 2) ? 18 : 0);

    const spokenChunk = spokenSyllables[i];
    const rawEnergy =
      audioEnergyBins && audioEnergyBins.length > 0
        ? audioEnergyBins[i % audioEnergyBins.length]
        : undefined;
    const normalizedEnergy =
      rawEnergy !== undefined
        ? rawEnergy > 1
          ? clamp(rawEnergy / 100, 0.1, 1.5)
          : clamp(rawEnergy, 0.1, 1.5)
        : spokenChunk
          ? 1
          : 0.45;

    let studentDurationMs: number;
    let pitchContourStudent: number;

    if (spokenChunk) {
      const lengthRatio = clamp(spokenChunk.length / Math.max(1, label.length), 0.55, 1.5);
      studentDurationMs = Math.round(targetDurationMs * lengthRatio * (0.8 + normalizedEnergy * 0.25));
      const textSimilarity =
        spokenChunk.toLowerCase() === label.toLowerCase() ? 0 : 12;
      pitchContourStudent = Math.round(
        targetWave + (normalizedEnergy - 0.8) * 28 - textSimilarity
      );
    } else {
      studentDurationMs = Math.round(targetDurationMs * 0.35 * normalizedEnergy);
      pitchContourStudent = Math.round(targetWave * 0.72);
    }

    durationDiffSum += Math.abs(targetDurationMs - studentDurationMs) / Math.max(1, targetDurationMs);
    pitchDiffSum += Math.abs(targetWave - pitchContourStudent) / Math.max(1, targetWave);

    bars.push({
      index: i,
      label,
      targetDurationMs,
      studentDurationMs,
      pitchContourTarget: targetWave,
      pitchContourStudent,
    });
  }

  const avgDurationErr = durationDiffSum / targetSyllables.length;
  const avgPitchErr = pitchDiffSum / targetSyllables.length;
  const coverageRatio = Math.min(1, spokenSyllables.length / targetSyllables.length);

  const alignmentScore = Math.round(
    clamp((1 - avgDurationErr) * 100 * (0.4 + 0.6 * coverageRatio), 0, 100)
  );
  const pitchMatchScore = Math.round(
    clamp((1 - avgPitchErr) * 100 * (0.4 + 0.6 * coverageRatio), 0, 100)
  );

  let coachingTipPt = 'Excelente ritmo silábico e contorno melódico bem alinhado ao modelo.';
  if (spokenSyllables.length < targetSyllables.length) {
    coachingTipPt =
      'Algumas sílabas finais ficaram ausentes ou muito rápidas; articule a frase completa até o fim.';
  } else if (pitchMatchScore < 70) {
    coachingTipPt = isQuestion
      ? 'Eleve a entonação nas sílabas finais para marcar claramente a pergunta.'
      : 'Ajuste a curva de entonação, suavizando a descida no final da frase.';
  } else if (alignmentScore < 75) {
    coachingTipPt =
      'Tente equilibrar a duração das sílabas tônicas em relação às átonas.';
  }

  return {
    bars,
    alignmentScore,
    pitchMatchScore,
    coachingTipPt,
  };
}
