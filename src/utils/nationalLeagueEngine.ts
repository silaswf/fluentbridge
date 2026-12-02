/**
 * @file src/utils/nationalLeagueEngine.ts
 * @description Motor da Liga Nacional Interescolar (Opt-In): calcula médias semanais de XP por escola participante e atribui troféus coletivos.
 * @exports buildNationalLeagueStandings, NationalLeagueStanding, NationalLeagueTrophy
 */
import type { SchoolTenant, UserProfile } from '../types/learning';
import { getCurrentWeekKey } from './communityEngine';

export type NationalLeagueTrophy =
  | 'Ouro Nacional'
  | 'Prata Nacional'
  | 'Bronze Nacional'
  | null;

export interface NationalLeagueStanding {
  schoolId: string;
  schoolName: string;
  rank: number;
  activeStudentsCount: number;
  weeklyXpTotal: number;
  weeklyXpAvg: number;
  totalXp: number;
  trophy: NationalLeagueTrophy;
  isCurrentSchool: boolean;
}

function sumUserWeeklyXp(user: UserProfile, weekKey: string): number {
  if (user.weeklyXpWeekKey !== weekKey || !user.weeklyXpByLanguage) return 0;
  return Object.values(user.weeklyXpByLanguage).reduce(
    (sum, val) => sum + (typeof val === 'number' ? val : 0),
    0,
  );
}

function sumUserTotalXp(user: UserProfile): number {
  if (user.xpByLanguage) {
    const byLang = Object.values(user.xpByLanguage).reduce(
      (sum, val) => sum + (typeof val === 'number' ? val : 0),
      0,
    );
    if (byLang > 0) return byLang;
  }
  return user.xp ?? 0;
}

export function buildNationalLeagueStandings(
  schools: SchoolTenant[],
  users: UserProfile[],
  currentSchoolId: string,
): NationalLeagueStanding[] {
  const currentWeek = getCurrentWeekKey();
  const optedInSchools = schools.filter(
    (school) => school.nationalLeagueOptIn === true && school.status !== 'suspended',
  );

  const rawStandings = optedInSchools.map((school) => {
    const schoolUsers = users.filter(
      (u) => !u.blocked && (u.schoolId ?? 'school-default') === school.id,
    );
    const activeStudents = schoolUsers.filter((u) => u.role === 'student');
    const cohort = activeStudents.length > 0 ? activeStudents : schoolUsers;
    const activeStudentsCount = cohort.length;

    const weeklyXpTotal = cohort.reduce(
      (sum, u) => sum + sumUserWeeklyXp(u, currentWeek),
      0,
    );
    const totalXp = cohort.reduce((sum, u) => sum + sumUserTotalXp(u), 0);
    const weeklyXpAvg =
      activeStudentsCount > 0 ? Math.round(weeklyXpTotal / activeStudentsCount) : 0;

    return {
      schoolId: school.id,
      schoolName: school.name,
      activeStudentsCount,
      weeklyXpTotal,
      weeklyXpAvg,
      totalXp,
      isCurrentSchool: school.id === currentSchoolId,
    };
  });

  rawStandings.sort((a, b) => {
    if (b.weeklyXpAvg !== a.weeklyXpAvg) return b.weeklyXpAvg - a.weeklyXpAvg;
    if (b.weeklyXpTotal !== a.weeklyXpTotal) return b.weeklyXpTotal - a.weeklyXpTotal;
    return b.totalXp - a.totalXp;
  });

  return rawStandings.map((item, idx) => {
    const rank = idx + 1;
    const trophy: NationalLeagueTrophy =
      rank === 1
        ? 'Ouro Nacional'
        : rank === 2
          ? 'Prata Nacional'
          : rank === 3
            ? 'Bronze Nacional'
            : null;
    return {
      ...item,
      rank,
      trophy,
    };
  });
}
