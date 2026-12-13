/**
 * @file src/utils/storage.ts
 * @description Persistência local segura (localStorage), hashing de senha com salt (fbh1:) e normalização/migração de PlatformState.
 * @exports PLATFORM_STORAGE_KEY, hashPassword, verifyPassword, generateTeacherInviteCode, normalizePlatformState, mergeLoadedLanguageVocab, loadPlatformState, compactPlatformStateForStorage (+2)
 */
import { isMasterAdminEmail } from '../config/appConfig';
import type { LanguageCode, PlatformState, UserProfile, VocabCard } from '../types/learning';
import { migratePlatformCurriculumState } from './curriculum/migrateState';
import { DEFAULT_SCHOOL_ID, ensureSchoolsList } from './tenantEngine';

export const PLATFORM_STORAGE_KEY = 'fluentbridge_platform_v3';
export const LAST_LANGUAGE_STORAGE_KEY = 'fluentbridge_last_lang_v1';

interface StoredLanguageChoice {
  languageCode: LanguageCode;
  updatedAt: number;
}

export function saveLastPracticedLanguage(
  userKey: string,
  languageCode: LanguageCode,
  updatedAt: number = Date.now(),
): void {
  if (typeof window === 'undefined' || !window.localStorage || !languageCode) return;
  try {
    const raw = window.localStorage.getItem(LAST_LANGUAGE_STORAGE_KEY);
    const map: Record<string, StoredLanguageChoice> = raw ? JSON.parse(raw) : {};
    const entry: StoredLanguageChoice = { languageCode, updatedAt };
    const normalized = (userKey || '').trim().toLowerCase();
    if (normalized) {
      map[normalized] = entry;
    }
    map.__last__ = entry;
    window.localStorage.setItem(LAST_LANGUAGE_STORAGE_KEY, JSON.stringify(map));
  } catch {
    // Ignore storage quota or serialization errors
  }
}

export function getLastPracticedLanguage(
  userKey?: string,
): StoredLanguageChoice | null {
  if (typeof window === 'undefined' || !window.localStorage) return null;
  try {
    const raw = window.localStorage.getItem(LAST_LANGUAGE_STORAGE_KEY);
    if (!raw) return null;
    const map = JSON.parse(raw) as Record<string, StoredLanguageChoice>;
    const normalized = (userKey || '').trim().toLowerCase();
    const candidate = (normalized && map[normalized]) || map.__last__;
    if (
      candidate &&
      typeof candidate.languageCode === 'string' &&
      typeof candidate.updatedAt === 'number' &&
      Number.isFinite(candidate.updatedAt)
    ) {
      return candidate;
    }
    return null;
  } catch {
    return null;
  }
}

export function hashPassword(raw: string): string {
  const value = (raw ?? '').trim();
  if (!value) return '';
  if (value.startsWith('fbh1:')) return value;

  let h1 = 0x811c9dc5;
  let h2 = 0x9e3779b9;
  const salted = `fb-salt-2026::${value}`;
  for (let i = 0; i < salted.length; i++) {
    const ch = salted.charCodeAt(i);
    h1 ^= ch;
    h1 = Math.imul(h1, 0x01000193);
    h2 ^= ch ^ (i * 31);
    h2 = Math.imul(h2, 0x85ebca6b);
  }
  const p1 = (h1 >>> 0).toString(16).padStart(8, '0');
  const p2 = (h2 >>> 0).toString(16).padStart(8, '0');
  return `fbh1:${p1}${p2}`;
}

export function verifyPassword(input: string, stored: string): boolean {
  const cleanStored = (stored ?? '').trim();
  if (!cleanStored || !input) return false;
  if (cleanStored.startsWith('fbh1:')) {
    return hashPassword(input) === cleanStored;
  }
  return input === cleanStored;
}

export function generateTeacherInviteCode(name: string, id: string, email?: string): string {
  if (email && isMasterAdminEmail(email)) return 'PROF-SILAS';
  const cleanFirst = (name || 'PROF')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-zA-Z0-9]/g, '')
    .toUpperCase()
    .slice(0, 6) || 'PROF';
  const suffix = (id || '01').replace(/[^a-zA-Z0-9]/g, '').toUpperCase().slice(-4) || '01';
  return `PROF-${cleanFirst}-${suffix}`;
}

const LEGACY_DEMO_USER_IDS = new Set([
  'user-teacher-1',
  'user-student-mariana',
  'user-student-lucas',
  'user-student-sofia',
]);

const LEGACY_DEMO_SUB_IDS = new Set([
  'sub-demo-1',
  'sub-demo-speaking-1',
  'sub-demo-2',
]);

function syncUserVocab(
  userVocab: VocabCard[] | undefined,
  masterVocab: VocabCard[],
): VocabCard[] {
  const savedList = userVocab ?? [];
  if (masterVocab.length === 0) {
    return savedList.map((c) => ({ ...c }));
  }

  const existingMap = new Map<string, VocabCard>();
  for (const card of savedList) {
    existingMap.set(card.id, card);
  }
  const masterIdSet = new Set(masterVocab.map((m) => m.id));
  const preservedOtherCards = savedList
    .filter((c) => !masterIdSet.has(c.id))
    .map((c) => ({ ...c }));

  const hydratedMaster = masterVocab.map((masterCard) => {
    const saved = existingMap.get(masterCard.id);
    if (!saved) return { ...masterCard };
    return {
      ...masterCard,
      strength: saved.strength,
      reviewCount: saved.reviewCount,
      nextReviewAt: saved.nextReviewAt,
      intervalDays: saved.intervalDays,
      easeFactor: saved.easeFactor,
      repetitions: saved.repetitions,
      lapses: saved.lapses,
    };
  });

  return [...preservedOtherCards, ...hydratedMaster];
}

export function normalizePlatformState(
  raw: Partial<PlatformState>,
  defaults: PlatformState,
  masterVocab: VocabCard[],
): PlatformState {
  const cleanedRawUsers = Array.isArray(raw.users)
    ? raw.users.filter(
        (u) =>
          !LEGACY_DEMO_USER_IDS.has(u.id) &&
          u.email.toLowerCase() !== 'gabriel@fluentbridge.com',
      )
    : [];

  const rawMergedUsers: UserProfile[] =
    cleanedRawUsers.length > 0
      ? cleanedRawUsers.map((u) => {
          const resolvedRole = isMasterAdminEmail(u.email) ? 'teacher' : u.role;
          const resolvedEnrollment =
            resolvedRole === 'student'
              ? u.enrollmentType ??
                (u.classId
                  ? 'class'
                  : u.assignedTeacherId
                    ? 'vip'
                    : 'independent')
              : undefined;
          return {
            ...u,
            schoolId: u.schoolId?.trim() || DEFAULT_SCHOOL_ID,
            name:
              isMasterAdminEmail(u.email) &&
              (u.name === 'Silas (Admin Mestre)' || !u.name.trim())
                ? 'Prof. Silas'
                : u.name,
            password: hashPassword(u.password),
            isMasterAdmin: u.isMasterAdmin || isMasterAdminEmail(u.email),
            role: resolvedRole,
            teacherInviteCode:
              resolvedRole === 'teacher'
                ? (u.teacherInviteCode?.trim() || generateTeacherInviteCode(u.name, u.id, u.email))
                : u.teacherInviteCode,
            enrollmentType: resolvedEnrollment,
            ...(() => {
              const savedLang = getLastPracticedLanguage(u.email || u.id);
              const existingTs = u.activeLanguageUpdatedAt ?? 0;
              if (savedLang && savedLang.updatedAt > existingTs) {
                return {
                  activeLanguage: savedLang.languageCode,
                  activeLanguageUpdatedAt: savedLang.updatedAt,
                };
              }
              return {
                activeLanguage: u.activeLanguage ?? savedLang?.languageCode ?? 'en',
                activeLanguageUpdatedAt: u.activeLanguageUpdatedAt ?? savedLang?.updatedAt,
              };
            })(),
          dialectByLanguage: {
            en: u.accent ?? 'en-US',
            es: 'es-ES',
            fr: 'fr-FR',
            it: 'it-IT',
            de: 'de-DE',
            ru: 'ru-RU',
            ja: 'ja-JP',
            zh: 'zh-CN',
            ar: 'ar-SA',
            nl: 'nl-NL',
            af: 'af-ZA',
            sv: 'sv-SE',
            tr: 'tr-TR',
            da: 'da-DK',
            nb: 'nb-NO',
            he: 'he-IL',
            pt: 'pt-BR',
            ...(u.dialectByLanguage ?? {}),
          },
          completedTopicIds: Array.isArray(u.completedTopicIds)
            ? u.completedTopicIds
            : [],
          topicStepProgress: u.topicStepProgress ?? {},
          learnedVocabIds: Array.isArray(u.learnedVocabIds)
            ? u.learnedVocabIds
            : [],
          mistakeBank: Array.isArray(u.mistakeBank) ? u.mistakeBank : [],
          skillScores: {
            listening: u.skillScores?.listening ?? 50,
            reading: u.skillScores?.reading ?? 50,
            speaking: u.skillScores?.speaking ?? 50,
            writing: u.skillScores?.writing ?? 50,
          },
          vocab: syncUserVocab(u.vocab, masterVocab),
          issuedCertificates: Array.isArray(u.issuedCertificates)
            ? u.issuedCertificates
            : [],
          dailyQuests: {
            lessonsCompletedToday: u.dailyQuests?.lessonsCompletedToday ?? 0,
            vocabReviewedToday: u.dailyQuests?.vocabReviewedToday ?? 0,
            tutorSessionsToday: u.dailyQuests?.tutorSessionsToday ?? 0,
            claimedQuestIds: Array.isArray(u.dailyQuests?.claimedQuestIds)
              ? u.dailyQuests.claimedQuestIds
              : [],
          },
          };
        })
      : defaults.users.map((u) => ({
          ...u,
          password: hashPassword(u.password),
          vocab: syncUserVocab(u.vocab, masterVocab),
        }));

  // Ensure Master Admin (silaswf@gmail.com) is always present even on migrated local storage
  const hasMaster = rawMergedUsers.some((u) => isMasterAdminEmail(u.email));
  const masterTemplate = defaults.users.find((u) => isMasterAdminEmail(u.email));
  const mergedUsers =
    !hasMaster && masterTemplate
      ? [
          {
            ...masterTemplate,
            password: hashPassword(masterTemplate.password),
            vocab: syncUserVocab(masterTemplate.vocab, masterVocab),
          },
          ...rawMergedUsers,
        ]
      : rawMergedUsers;

  const cleanedSubmissions = Array.isArray(raw.submissions)
    ? raw.submissions.filter((s) => !LEGACY_DEMO_SUB_IDS.has(s.id))
    : defaults.submissions;

  const resolvedTeacherName =
    !raw.teacherName || raw.teacherName.trim() === 'Prof. Gabriel'
      ? defaults.teacherName
      : raw.teacherName;

  const resolvedSchoolName = raw.schoolName ?? defaults.schoolName;
  const resolvedSchools = ensureSchoolsList(raw.schools, resolvedSchoolName);
  const rawClasses =
    Array.isArray(raw.classes) && raw.classes.length > 0
      ? raw.classes
      : defaults.classes;

  return migratePlatformCurriculumState({
    schoolName: resolvedSchoolName,
    schools: resolvedSchools,
    teacherName: resolvedTeacherName,
    teacherAccessCode: raw.teacherAccessCode ?? defaults.teacherAccessCode,
    currentUserId:
      raw.currentUserId !== undefined ? raw.currentUserId : defaults.currentUserId,
    classes: rawClasses.map((c) => ({
      ...c,
      schoolId: c.schoolId?.trim() || DEFAULT_SCHOOL_ID,
    })),
    users: mergedUsers.map((u) => ({
      ...u,
      schoolId: u.schoolId?.trim() || DEFAULT_SCHOOL_ID,
    })),
    customTopics: (Array.isArray(raw.customTopics)
      ? raw.customTopics
      : defaults.customTopics
    ).map((t) => ({
      ...t,
      schoolId: t.schoolId?.trim() || DEFAULT_SCHOOL_ID,
    })),
    submissions: cleanedSubmissions.map((s) => ({
      ...s,
      schoolId: s.schoolId?.trim() || DEFAULT_SCHOOL_ID,
    })),
    assignments: (Array.isArray(raw.assignments)
      ? raw.assignments
      : defaults.assignments ?? []
    ).map((a) => ({
      ...a,
      schoolId: a.schoolId?.trim() || DEFAULT_SCHOOL_ID,
    })),
    communityPosts: (Array.isArray(raw.communityPosts)
      ? raw.communityPosts
      : defaults.communityPosts ?? []
    ).map((p) => ({
      ...p,
      schoolId: p.schoolId?.trim() || DEFAULT_SCHOOL_ID,
    })),
    liveSessions: (Array.isArray(raw.liveSessions)
      ? raw.liveSessions
      : defaults.liveSessions ?? []
    ).map((ls) => ({
      ...ls,
      schoolId: ls.schoolId?.trim() || DEFAULT_SCHOOL_ID,
    })),
    deletedUserIds: Array.isArray(raw.deletedUserIds)
      ? raw.deletedUserIds
      : defaults.deletedUserIds ?? [],
    deletedClassIds: Array.isArray(raw.deletedClassIds)
      ? raw.deletedClassIds
      : defaults.deletedClassIds ?? [],
    deletedTopicIds: Array.isArray(raw.deletedTopicIds)
      ? raw.deletedTopicIds
      : defaults.deletedTopicIds ?? [],
    deletedAssignmentIds: Array.isArray(raw.deletedAssignmentIds)
      ? raw.deletedAssignmentIds
      : defaults.deletedAssignmentIds ?? [],
    deletedCommunityPostIds: Array.isArray(raw.deletedCommunityPostIds)
      ? raw.deletedCommunityPostIds
      : defaults.deletedCommunityPostIds ?? [],
    deletedLiveSessionIds: Array.isArray(raw.deletedLiveSessionIds)
      ? raw.deletedLiveSessionIds
      : defaults.deletedLiveSessionIds ?? [],
    cloudConfig: {
      ...defaults.cloudConfig,
      ...(raw.cloudConfig ?? {}),
    },
  });
}

export function mergeLoadedLanguageVocab(
  existingVocab: VocabCard[] | undefined,
  loadedLangVocab: VocabCard[],
  langCode: LanguageCode,
): VocabCard[] {
  const savedById = new Map<string, VocabCard>();
  for (const c of existingVocab ?? []) {
    savedById.set(c.id, c);
  }
  const otherLangCards = (existingVocab ?? []).filter(
    (c) => (c.languageCode ?? 'en') !== langCode,
  );
  const hydratedLangCards = loadedLangVocab.map((masterCard) => {
    const saved = savedById.get(masterCard.id);
    if (!saved) return { ...masterCard };
    return {
      ...masterCard,
      strength: saved.strength,
      reviewCount: saved.reviewCount,
      nextReviewAt: saved.nextReviewAt,
      intervalDays: saved.intervalDays,
      easeFactor: saved.easeFactor,
      repetitions: saved.repetitions,
      lapses: saved.lapses,
    };
  });
  return [...otherLangCards, ...hydratedLangCards];
}

export function loadPlatformState(
  defaults: PlatformState,
  masterVocab: VocabCard[],
): PlatformState {
  if (typeof window === 'undefined') return defaults;
  try {
    const rawText = window.localStorage.getItem(PLATFORM_STORAGE_KEY);
    if (!rawText) return normalizePlatformState(defaults, defaults, masterVocab);
    const parsed = JSON.parse(rawText) as Partial<PlatformState>;
    return normalizePlatformState(parsed, defaults, masterVocab);
  } catch {
    return normalizePlatformState(defaults, defaults, masterVocab);
  }
}

/**
 * Compacta o estado antes de gravar no localStorage / Supabase JSONB:
 * remove cards de vocabulário ainda intocados (reviewCount === 0, weak, sem nextReviewAt),
 * pois o catálogo completo (~2.900+ cards) é reidratado automaticamente em normalizePlatformState.
 */
export function compactPlatformStateForStorage(
  state: PlatformState,
): PlatformState {
  return {
    ...state,
    users: state.users.map((u) => ({
      ...u,
      vocab: (u.vocab ?? []).filter(
        (c) =>
          c.reviewCount > 0 ||
          c.strength !== 'weak' ||
          Boolean(c.nextReviewAt) ||
          (c.repetitions ?? 0) > 0 ||
          (c.lapses ?? 0) > 0,
      ),
      mistakeBank: (u.mistakeBank ?? []).slice(0, 150),
    })),
  };
}

export function savePlatformState(state: PlatformState): void {
  if (typeof window === 'undefined') return;
  try {
    const compacted = compactPlatformStateForStorage(state);
    window.localStorage.setItem(PLATFORM_STORAGE_KEY, JSON.stringify(compacted));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function clearPlatformState(): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(PLATFORM_STORAGE_KEY);
  } catch {
    // Ignore errors
  }
}
