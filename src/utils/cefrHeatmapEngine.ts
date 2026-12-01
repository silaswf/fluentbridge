/**
 * @file src/utils/cefrHeatmapEngine.ts
 * @description Motor de mapa de calor CEFR por turma e habilidade (listening, reading, speaking, writing) com detecção de gargalos pedagógicos.
 * @exports CefrSkillKey, CefrHeatmapBand, CefrHeatmapCell, CefrHeatmapRow, CefrBottleneck, ClassCefrHeatmapResult, BuildClassCefrHeatmapOptions, buildClassCefrHeatmap
 */
import type {
  CEFRLevel,
  LanguageCode,
  PlatformState,
  SkillType,
  UserProfile,
} from '../types/learning';

export type CefrSkillKey = SkillType;
export type CefrHeatmapBand = 'critical' | 'attention' | 'proficient';

export interface CefrHeatmapCell {
  skill: CefrSkillKey;
  score: number;
  band: CefrHeatmapBand;
}

export interface CefrHeatmapRow {
  studentId: string;
  studentName: string;
  classId?: string;
  className: string;
  cefrLevel: CEFRLevel;
  overallScore: number;
  cells: Record<CefrSkillKey, CefrHeatmapCell>;
}

export interface CefrBottleneck {
  skill: CefrSkillKey;
  averageScore: number;
  belowTargetCount: number;
  severity: 'high' | 'medium' | 'low';
  recommendationPt: string;
}

export interface ClassCefrHeatmapResult {
  rows: CefrHeatmapRow[];
  skillAverages: Record<CefrSkillKey, number>;
  bottlenecks: CefrBottleneck[];
}

export interface BuildClassCefrHeatmapOptions {
  classId?: string;
  languageCode?: LanguageCode;
}

const SKILL_KEYS: CefrSkillKey[] = ['listening', 'reading', 'speaking', 'writing'];

const BOTTLENECK_RECOMMENDATIONS: Record<CefrSkillKey, string> = {
  listening:
    'Reforçar atividades de áudio curto, ditado e compreensão contextual com velocidade gradual.',
  reading:
    'Priorizar textos curtos com glossário interativo e perguntas de inferência.',
  speaking:
    'Ampliar sessões de tutoria por voz e leitura guiada com feedback fonético.',
  writing:
    'Aplicar oficinas de construção de frases e correção guiada de redações curtas.',
};

function clampScore(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.max(0, Math.min(100, Math.round(value)));
}

function resolveBand(score: number): CefrHeatmapBand {
  if (score < 50) return 'critical';
  if (score < 70) return 'attention';
  return 'proficient';
}

function resolveStudentSkillScore(
  student: UserProfile,
  skill: CefrSkillKey,
  state: PlatformState,
  languageCode?: LanguageCode,
): number {
  const base = student.skillScores?.[skill];
  if (typeof base === 'number' && Number.isFinite(base) && base > 0) {
    return clampScore(base);
  }

  const attempts = (student.examAttempts ?? []).filter(
    (a) => !languageCode || a.languageCode === languageCode,
  );
  const sectionVals: number[] = [];
  for (const attempt of attempts) {
    for (const [secKey, secVal] of Object.entries(attempt.sectionScores ?? {})) {
      if (secKey.toLowerCase().includes(skill) && Number.isFinite(secVal)) {
        sectionVals.push(secVal);
      }
    }
  }
  if (sectionVals.length > 0) {
    const avg = sectionVals.reduce((s, v) => s + v, 0) / sectionVals.length;
    return clampScore(avg);
  }

  if (skill === 'speaking') {
    const speakingSubs = (state.submissions ?? []).filter(
      (sub) =>
        sub.studentId === student.id &&
        sub.type === 'speaking' &&
        (!languageCode || !sub.languageCode || sub.languageCode === languageCode) &&
        typeof sub.autoPronunciationScore === 'number',
    );
    if (speakingSubs.length > 0) {
      const avg =
        speakingSubs.reduce(
          (s, sub) => s + (sub.autoPronunciationScore ?? 0),
          0,
        ) / speakingSubs.length;
      return clampScore(avg);
    }
  }

  return 0;
}

/**
 * Constrói o mapa de calor CEFR da turma/escola com médias por habilidade e gargalos prioritários.
 */
export function buildClassCefrHeatmap(
  state: PlatformState,
  options?: BuildClassCefrHeatmapOptions,
): ClassCefrHeatmapResult {
  const classNameById = new Map(
    (state.classes ?? []).map((c) => [c.id, c.name]),
  );

  const students = (state.users ?? []).filter((user) => {
    if (user.role !== 'student') return false;
    if (options?.classId && user.classId !== options.classId) return false;
    if (options?.languageCode) {
      const hasLangXp = (user.xpByLanguage?.[options.languageCode] ?? 0) > 0;
      const hasLangExam = (user.examAttempts ?? []).some(
        (a) => a.languageCode === options.languageCode,
      );
      if (
        user.activeLanguage !== options.languageCode &&
        !hasLangXp &&
        !hasLangExam
      ) {
        return false;
      }
    }
    return true;
  });

  const rows: CefrHeatmapRow[] = students.map((student) => {
    const lang = options?.languageCode ?? student.activeLanguage;
    const cefrLevel =
      student.recommendedLevelByLanguage?.[lang] ??
      student.recommendedLevel ??
      'A1';

    const cells = {} as Record<CefrSkillKey, CefrHeatmapCell>;
    let sum = 0;

    for (const skill of SKILL_KEYS) {
      const score = resolveStudentSkillScore(
        student,
        skill,
        state,
        options?.languageCode,
      );
      sum += score;
      cells[skill] = {
        skill,
        score,
        band: resolveBand(score),
      };
    }

    return {
      studentId: student.id,
      studentName: student.name,
      classId: student.classId,
      className:
        (student.classId && classNameById.get(student.classId)) || 'Individual',
      cefrLevel,
      overallScore: Math.round(sum / SKILL_KEYS.length),
      cells,
    };
  });

  const skillAverages: Record<CefrSkillKey, number> = {
    listening: 0,
    reading: 0,
    speaking: 0,
    writing: 0,
  };

  if (rows.length > 0) {
    for (const skill of SKILL_KEYS) {
      const total = rows.reduce((acc, row) => acc + row.cells[skill].score, 0);
      skillAverages[skill] = Math.round(total / rows.length);
    }
  }

  const bottlenecks: CefrBottleneck[] =
    rows.length === 0
      ? []
      : SKILL_KEYS.map((skill) => {
          const averageScore = skillAverages[skill];
          const belowTargetCount = rows.filter(
            (r) => r.cells[skill].score < 70,
          ).length;
          const severity: CefrBottleneck['severity'] =
            averageScore < 50 ? 'high' : averageScore < 70 ? 'medium' : 'low';
          return {
            skill,
            averageScore,
            belowTargetCount,
            severity,
            recommendationPt: BOTTLENECK_RECOMMENDATIONS[skill],
          };
        })
          .filter((b) => b.averageScore < 70 || b.belowTargetCount > 0)
          .sort((a, b) => a.averageScore - b.averageScore);

  return {
    rows,
    skillAverages,
    bottlenecks,
  };
}
