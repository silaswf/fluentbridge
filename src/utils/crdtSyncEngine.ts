/**
 * @file src/utils/crdtSyncEngine.ts
 * @description Motor CRDT leve (Vector Clock + Last-Write-Wins Element-Set) para sincronização offline-first sem perda de progresso nem sobrescrita do idioma ativo.
 * @exports getLocalDeviceId, incrementVectorClock, mergeVectorClocks, compareVectorClocks, mergeLwwScalar, mergeLwwElementSet, mergeUserProfileCrdt
 */
import type { LanguageCode, UserProfile } from '../types/learning';

export const DEVICE_ID_STORAGE_KEY = 'fluentbridge_device_id_v1';

export function getLocalDeviceId(): string {
  if (typeof window === 'undefined' || !window.localStorage) {
    return 'device-ssr';
  }
  try {
    const existing = window.localStorage.getItem(DEVICE_ID_STORAGE_KEY);
    if (existing && existing.trim()) return existing.trim();
    const created = `dev-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
    window.localStorage.setItem(DEVICE_ID_STORAGE_KEY, created);
    return created;
  } catch {
    return 'device-local';
  }
}

export function incrementVectorClock(
  clock: Record<string, number> | undefined,
  deviceId: string = getLocalDeviceId(),
): Record<string, number> {
  const next: Record<string, number> = { ...(clock ?? {}) };
  next[deviceId] = (next[deviceId] ?? 0) + 1;
  return next;
}

export function mergeVectorClocks(
  a?: Record<string, number>,
  b?: Record<string, number>,
): Record<string, number> {
  const merged: Record<string, number> = { ...(a ?? {}) };
  for (const [deviceId, counter] of Object.entries(b ?? {})) {
    const prev = merged[deviceId] ?? 0;
    if (typeof counter === 'number' && Number.isFinite(counter) && counter > prev) {
      merged[deviceId] = counter;
    }
  }
  return merged;
}

export function compareVectorClocks(
  a?: Record<string, number>,
  b?: Record<string, number>,
): 'ahead' | 'behind' | 'equal' | 'concurrent' {
  const keys = new Set([...Object.keys(a ?? {}), ...Object.keys(b ?? {})]);
  let aGreater = false;
  let bGreater = false;

  for (const key of keys) {
    const av = a?.[key] ?? 0;
    const bv = b?.[key] ?? 0;
    if (av > bv) aGreater = true;
    if (bv > av) bGreater = true;
  }

  if (aGreater && !bGreater) return 'ahead';
  if (bGreater && !aGreater) return 'behind';
  if (!aGreater && !bGreater) return 'equal';
  return 'concurrent';
}

export function mergeLwwScalar<T>(
  localVal: T,
  localTs: number | undefined,
  remoteVal: T,
  remoteTs: number | undefined,
  preferSide: 'local' | 'remote',
): { value: T; updatedAt?: number; winner: 'local' | 'remote' } {
  const lTs = typeof localTs === 'number' && Number.isFinite(localTs) && localTs > 0 ? localTs : 0;
  const rTs = typeof remoteTs === 'number' && Number.isFinite(remoteTs) && remoteTs > 0 ? remoteTs : 0;

  if (lTs > 0 || rTs > 0) {
    if (lTs > rTs) {
      return { value: localVal, updatedAt: lTs, winner: 'local' };
    }
    if (rTs > lTs) {
      return { value: remoteVal, updatedAt: rTs, winner: 'remote' };
    }
    return {
      value: preferSide === 'local' ? localVal : remoteVal,
      updatedAt: lTs,
      winner: preferSide,
    };
  }

  return {
    value: preferSide === 'local' ? localVal : remoteVal,
    updatedAt: undefined,
    winner: preferSide,
  };
}

export function mergeLwwElementSet<T extends string>(
  localAdd: T[] = [],
  remoteAdd: T[] = [],
  tombstones?: Record<string, number>,
): T[] {
  const merged = new Set<T>([...localAdd, ...remoteAdd]);
  if (tombstones) {
    for (const item of Array.from(merged)) {
      if ((tombstones[item] ?? 0) > 0) {
        merged.delete(item);
      }
    }
  }
  return Array.from(merged);
}

export function mergeUserProfileCrdt(
  localUser: UserProfile,
  remoteUser: UserProfile,
  preferSide: 'local' | 'remote',
  localLastLangOverride?: { languageCode: LanguageCode; updatedAt: number } | null,
): {
  activeLanguage: LanguageCode;
  activeLanguageUpdatedAt?: number;
  crdtVectorClock: Record<string, number>;
} {
  const effectiveLocalLang = localLastLangOverride?.languageCode ?? localUser.activeLanguage;
  const effectiveLocalTs = Math.max(
    localUser.activeLanguageUpdatedAt ?? 0,
    localLastLangOverride?.updatedAt ?? 0,
  ) || undefined;

  const lww = mergeLwwScalar<LanguageCode>(
    effectiveLocalLang,
    effectiveLocalTs,
    remoteUser.activeLanguage,
    remoteUser.activeLanguageUpdatedAt,
    preferSide,
  );

  return {
    activeLanguage: lww.value,
    activeLanguageUpdatedAt: lww.updatedAt,
    crdtVectorClock: mergeVectorClocks(localUser.crdtVectorClock, remoteUser.crdtVectorClock),
  };
}
