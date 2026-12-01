/**
 * @file src/utils/communityClubEngine.ts
 * @description Motor da Comunidade 3.0: clube semanal de leitura de notícias e desafio interclasses estritamente isolado por schoolId.
 * @exports NewsReadingClubTopic, buildWeeklyNewsReadingClub, InterclassChallengeStanding, computeInterclassChallenges
 */
import type { CEFRLevel, LanguageCode, PlatformState } from '../types/learning';
import { getCurrentWeekKey } from './communityEngine';
import { buildLocalFallback, type NewsArticle } from './newsClient';
import { resolveEntitySchoolId, resolveUserSchoolId } from './tenantEngine';

export interface NewsReadingClubTopic {
  id: string;
  schoolId: string;
  languageCode: LanguageCode;
  weekKey: string;
  headline: string;
  summary: string;
  prompts: string[];
}

function hashWeekKey(weekKey: string): number {
  let acc = 0;
  for (let i = 0; i < weekKey.length; i++) {
    acc = (acc * 31 + weekKey.charCodeAt(i)) >>> 0;
  }
  return acc;
}

export function buildWeeklyNewsReadingClub(
  languageCode: LanguageCode,
  schoolId: string,
  articles?: NewsArticle[],
): NewsReadingClubTopic {
  const weekKey = getCurrentWeekKey();
  const normalizedSchoolId = schoolId.trim() || 'school-default';
  const pool =
    articles && articles.length > 0
      ? articles
      : buildLocalFallback(languageCode).articles;

  const chosen = pool[hashWeekKey(weekKey) % pool.length] ?? pool[0];
  const variant =
    chosen?.levels?.B1_B2 ?? chosen?.levels?.A1_A2 ?? chosen?.levels?.C1;

  const headline = variant?.title || `Clube de Leitura (${languageCode.toUpperCase()})`;
  const summary =
    variant?.summary ||
    'Leia o artigo da semana e compartilhe sua opinião com a turma.';
  const keyTerms = (variant?.glossary ?? [])
    .slice(0, 2)
    .map((g) => g.word)
    .filter(Boolean);

  const prompts = [
    `Qual foi o ponto principal da notícia "${headline}" na sua visão?`,
    keyTerms.length > 0
      ? `Tente usar as expressões ${keyTerms.map((w) => `"${w}"`).join(' e ')} em uma frase original.`
      : `Escreva 2 frases resumindo o tema em ${languageCode.toUpperCase()}.`,
    'Você concorda com a solução ou impacto apresentado no texto? Justifique.',
  ];

  return {
    id: `club-${normalizedSchoolId}-${languageCode}-${weekKey}`,
    schoolId: normalizedSchoolId,
    languageCode,
    weekKey,
    headline,
    summary,
    prompts,
  };
}

export interface InterclassChallengeStanding {
  classId: string;
  className: string;
  level: CEFRLevel;
  studentCount: number;
  totalWeeklyXp: number;
  avgXpPerStudent: number;
  rank: number;
  badge: string;
}

function badgeForRank(rank: number): string {
  if (rank === 1) return '🥇';
  if (rank === 2) return '🥈';
  if (rank === 3) return '🥉';
  return '🏅';
}

export function computeInterclassChallenges(
  state: PlatformState,
  languageCode: LanguageCode,
  schoolId: string,
): InterclassChallengeStanding[] {
  const targetSchoolId = schoolId.trim() || 'school-default';
  const currentWeek = getCurrentWeekKey();

  const schoolClasses = state.classes.filter(
    (c) => resolveEntitySchoolId(c) === targetSchoolId,
  );
  const schoolStudents = state.users.filter(
    (u) =>
      u.role === 'student' &&
      !u.blocked &&
      resolveUserSchoolId(u) === targetSchoolId,
  );

  const rawStandings = schoolClasses.map((cls) => {
    const studentsInClass = schoolStudents.filter((u) => u.classId === cls.id);
    const totalWeeklyXp = studentsInClass.reduce((sum, stu) => {
      const sameWeek = !stu.weeklyXpWeekKey || stu.weeklyXpWeekKey === currentWeek;
      const xp = sameWeek ? (stu.weeklyXpByLanguage?.[languageCode] ?? 0) : 0;
      return sum + xp;
    }, 0);
    const studentCount = studentsInClass.length;
    const avgXpPerStudent =
      studentCount > 0 ? Math.round(totalWeeklyXp / studentCount) : 0;

    return {
      classId: cls.id,
      className: cls.name,
      level: cls.level,
      studentCount,
      totalWeeklyXp,
      avgXpPerStudent,
    };
  });

  rawStandings.sort((a, b) => {
    if (b.avgXpPerStudent !== a.avgXpPerStudent) {
      return b.avgXpPerStudent - a.avgXpPerStudent;
    }
    if (b.totalWeeklyXp !== a.totalWeeklyXp) {
      return b.totalWeeklyXp - a.totalWeeklyXp;
    }
    return b.studentCount - a.studentCount;
  });

  return rawStandings.map((item, idx) => {
    const rank = idx + 1;
    return {
      ...item,
      rank,
      badge: badgeForRank(rank),
    };
  });
}
