/**
 * @file src/hooks/useCloudSyncController.ts
 * @description Arquivo estrutural src/hooks/useCloudSyncController.ts do FluentBridge Academy.
 * @exports useCloudSyncController
 */
import { useEffect, useRef, useState, type Dispatch, type SetStateAction } from 'react';
import {
  fetchCurrentSupabaseUser,
  mergePlatformStates,
  pruneLocalStateForIsolatedStudent,
  pullStateFromCloud,
  pushStateToCloud,
  type SupabaseAuthUserInfo,
} from '../utils/cloudSync';
import type { PlatformState, VocabCard } from '../types/learning';
import { purgeExpiredSpeakingAudios } from '../utils/audioRetention';
import {
  clearEntityDirtyTimestamps,
  computePlatformStateDelta,
  recordEntityDirtyTimestamp,
  type DeltaSyncEntityKey,
} from '../utils/deltaSyncEngine';
import {
  compactOfflineOutbox,
  detectOfflineSyncConflicts,
  getPendingOutboxCount,
  type OfflineSyncConflict,
} from '../utils/offlineOutbox';
import { isRelationalPrimarySyncEnabled } from '../config/curriculumFlags';
import {
  pullRelationalPrimaryState,
  syncRelationalFullState,
  syncRelationalSchoolCollections,
} from '../utils/relationalSync';
import { normalizePlatformState } from '../utils/storage';
import { hasKnownCloudSession } from '../utils/supabaseAuth';

function isAutomatedBrowserSession(): boolean {
  return typeof navigator !== 'undefined' && navigator.webdriver === true;
}

interface UseCloudSyncControllerOptions {
  state: PlatformState;
  setState: Dispatch<SetStateAction<PlatformState>>;
  isCloudConfigured: boolean;
  supabaseUrl: string;
  supabaseAnonKey: string;
  defaultState: PlatformState;
  masterVocab: VocabCard[];
  onSupabaseUserHydrated: (authUser: SupabaseAuthUserInfo) => void;
}

export function useCloudSyncController({
  state,
  setState,
  isCloudConfigured,
  supabaseUrl,
  supabaseAnonKey,
  defaultState,
  masterVocab,
  onSupabaseUserHydrated,
}: UseCloudSyncControllerOptions) {
  const [autoSyncStatus, setAutoSyncStatus] = useState<{
    state: 'idle' | 'syncing' | 'synced' | 'error';
    message?: string;
    updatedAt?: string;
  }>({ state: 'idle' });
  const [offlineConflict, setOfflineConflict] = useState<{
    localUser: import('../types/learning').UserProfile;
    cloudUser: import('../types/learning').UserProfile;
    conflicts: OfflineSyncConflict[];
  } | null>(null);

  const hasBootstrappedCloudRef = useRef(false);
  const skipNextCloudPushRef = useRef(false);
  const lastPulledUserIdRef = useRef<string | null>(null);
  const lastSyncedStateRef = useRef<PlatformState | null>(null);
  const lastJsonbBackupAtRef = useRef<number>(0);
  const masterVocabRef = useRef(masterVocab);
  masterVocabRef.current = masterVocab;
  const bootstrapDepsRef = useRef({
    state,
    defaultState,
    setState,
    onSupabaseUserHydrated,
  });
  bootstrapDepsRef.current = {
    state,
    defaultState,
    setState,
    onSupabaseUserHydrated,
  };

  // Bootstrap from Supabase & hydrate Supabase OAuth / Auth user on startup
  useEffect(() => {
    if (!isCloudConfigured || hasBootstrappedCloudRef.current) return;
    hasBootstrappedCloudRef.current = true;

    let cancelled = false;
    void (async () => {
      const {
        state: initState,
        defaultState: initDefaultState,
        setState: updateState,
        onSupabaseUserHydrated: hydrateUser,
      } = bootstrapDepsRef.current;
      compactOfflineOutbox();
      const pendingCount = await getPendingOutboxCount();
      const pullRes = await pullStateFromCloud(supabaseUrl, supabaseAnonKey);
      if (!cancelled && pullRes.ok && pullRes.state) {
        if (pendingCount > 0 && initState.currentUserId && pullRes.state.users) {
          const localUser = initState.users.find((u) => u.id === initState.currentUserId);
          const cloudUser = pullRes.state.users.find((u) => u.id === initState.currentUserId);
          if (localUser && cloudUser) {
            const conflicts = detectOfflineSyncConflicts(localUser, cloudUser);
            if (conflicts.length > 0) {
              // AUD-P1-23: aguarda escolha explícita no OfflineConflictModal antes de sobrescrever estado local
              setOfflineConflict({ localUser, cloudUser, conflicts });
              setAutoSyncStatus({
                state: 'error',
                message: 'Conflito offline detectado — escolha manter local ou nuvem.',
                updatedAt: new Date().toISOString(),
              });
              return;
            }
          }
        }
        skipNextCloudPushRef.current = true;
        updateState((prev) => {
          const studentIdentity =
            pullRes.mode === 'student'
              ? pullRes.state?.users?.find((u) => u.role !== 'teacher')
              : undefined;
          const basePrev = studentIdentity
            ? pruneLocalStateForIsolatedStudent(
                prev,
                studentIdentity.email,
                studentIdentity.id,
              )
            : prev;
          const merged = mergePlatformStates(basePrev, pullRes.state, 'remote');
          return normalizePlatformState(
            merged,
            initDefaultState,
            masterVocabRef.current,
          );
        });
        setAutoSyncStatus({
          state: 'synced',
          message: 'Dados sincronizados ao iniciar.',
          updatedAt: new Date().toISOString(),
        });
      }

      const authUser = await fetchCurrentSupabaseUser(initState.cloudConfig);
      if (!cancelled && authUser?.email) {
        hydrateUser(authUser);
      }

      // Automatic 60-day audio retention check (throttled once per 24h)
      if (!cancelled && typeof window !== 'undefined') {
        const RETENTION_KEY = 'fluentbridge_last_audio_retention_run';
        const lastRun = Number(window.localStorage.getItem(RETENTION_KEY) || '0');
        const nowMs = Date.now();
        if (!Number.isFinite(lastRun) || nowMs - lastRun >= 24 * 60 * 60 * 1000) {
          window.localStorage.setItem(RETENTION_KEY, String(nowMs));
          const latestSubs =
            pullRes.ok && pullRes.state?.submissions
              ? pullRes.state.submissions
              : initState.submissions;
          const res = await purgeExpiredSpeakingAudios(latestSubs, {
            supabaseUrl,
            supabaseAnonKey,
            geminiApiKey: initState.cloudConfig.geminiApiKey,
          });
          if (!cancelled && res.purgedCount > 0) {
            updateState((prev) => ({
              ...prev,
              submissions: prev.submissions.map((s) => {
                const updated = res.nextSubmissions.find((u) => u.id === s.id);
                return updated ?? s;
              }),
            }));
          }
        }
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [isCloudConfigured, supabaseUrl, supabaseAnonKey]);

  // Pull isolado imediato após login/cadastro (evita exigir F5 para receber
  // dados compartilhados da escola ou teacher_meta em conta recém-criada).
  useEffect(() => {
    if (!isCloudConfigured || isAutomatedBrowserSession()) return;
    if (!state.currentUserId) {
      lastPulledUserIdRef.current = null;
      return;
    }
    if (lastPulledUserIdRef.current === state.currentUserId) return;
    if (!hasKnownCloudSession()) return;
    lastPulledUserIdRef.current = state.currentUserId;

    let cancelled = false;
    void (async () => {
      const pullRes = await pullStateFromCloud(supabaseUrl, supabaseAnonKey);
      if (cancelled || !pullRes.ok || !pullRes.state) return;
      skipNextCloudPushRef.current = true;
      bootstrapDepsRef.current.setState((prev) => {
        const studentIdentity =
          pullRes.mode === 'student'
            ? pullRes.state?.users?.find((u) => u.role !== 'teacher')
            : undefined;
        const basePrev = studentIdentity
          ? pruneLocalStateForIsolatedStudent(
              prev,
              studentIdentity.email,
              studentIdentity.id,
            )
          : prev;
        const merged = mergePlatformStates(basePrev, pullRes.state, 'remote');
        return normalizePlatformState(
          merged,
          bootstrapDepsRef.current.defaultState,
          masterVocabRef.current,
        );
      });
      setAutoSyncStatus({
        state: 'synced',
        message: 'Seus dados isolados e os dados da escola foram sincronizados.',
        updatedAt: new Date().toISOString(),
      });
    })();

    return () => {
      cancelled = true;
    };
  }, [state.currentUserId, isCloudConfigured, supabaseUrl, supabaseAnonKey]);

  // Background debounced Delta Sync (relational primary + periodic JSONB snapshot backup)
  useEffect(() => {
    if (!isCloudConfigured) return;
    if (isAutomatedBrowserSession()) return;
    if (skipNextCloudPushRef.current) {
      skipNextCloudPushRef.current = false;
      lastSyncedStateRef.current = state;
      return;
    }

    const timer = window.setTimeout(() => {
      if (!hasKnownCloudSession()) {
        return;
      }
      const delta = lastSyncedStateRef.current
        ? computePlatformStateDelta(lastSyncedStateRef.current, state)
        : null;
      const changedEntities = delta
        ? Object.values(delta.entities).reduce(
            (acc, d) => acc + (d?.upserted.length ?? 0) + (d?.deletedIds.length ?? 0),
            0,
          )
        : 0;
      if (delta && changedEntities > 0) {
        for (const [key, entityDelta] of Object.entries(delta.entities)) {
          if (!entityDelta) continue;
          const ek = key as DeltaSyncEntityKey;
          for (const item of entityDelta.upserted) {
            recordEntityDirtyTimestamp(ek, item.id);
          }
          for (const delId of entityDelta.deletedIds) {
            recordEntityDirtyTimestamp(ek, delId);
          }
        }
      }
      const needsJsonbBackup =
        !lastSyncedStateRef.current ||
        changedEntities > 0 ||
        Date.now() - lastJsonbBackupAtRef.current >= 5 * 60 * 1000;

      setAutoSyncStatus((prev) => ({ ...prev, state: 'syncing' }));
      void (async () => {
        const relPrimary = isRelationalPrimarySyncEnabled();
        const relRes = await syncRelationalFullState(state, supabaseUrl, supabaseAnonKey);
        // Auditoria v26.1.3 item 4: erros relacionais não são mais ignorados
        // e o pull é aplicado ao estado (antes era descartado com `void`).
        const relationalErrors: string[] = [...relRes.errors];
        if (relPrimary) {
          const schoolRes = await syncRelationalSchoolCollections(
            state,
            supabaseUrl,
            supabaseAnonKey,
          );
          relationalErrors.push(...schoolRes.errors);

          const pullRes = await pullRelationalPrimaryState(
            supabaseUrl,
            supabaseAnonKey,
          );
          relationalErrors.push(...pullRes.errors);
          if (pullRes.loadedTables.length > 0) {
            bootstrapDepsRef.current.setState((prev) => {
              const merged = mergePlatformStates(prev, pullRes.snapshot, 'remote');
              // Só troca o estado se alguma coleção relacional mudou de fato;
              // sem isso, aplicar o pull a cada sync geraria loop de efeitos.
              const collectionsOf = (s: PlatformState) =>
                JSON.stringify([
                  s.schoolNotices ?? [],
                  s.customAssessments ?? [],
                  s.assessmentAttempts ?? [],
                ]);
              if (collectionsOf(merged) === collectionsOf(prev)) return prev;
              return normalizePlatformState(
                merged,
                bootstrapDepsRef.current.defaultState,
                masterVocabRef.current,
              );
            });
          }
        }
        const res = needsJsonbBackup
          ? await pushStateToCloud(state)
          : relRes.ok && relationalErrors.length === 0
            ? { ok: true, syncedAt: new Date().toISOString(), message: 'Delta relacional sincronizado.' }
            : { ok: false, message: 'Falha ao sincronizar tabelas relacionais.' };

        if (res.ok && relationalErrors.length === 0) {
          lastSyncedStateRef.current = state;
          clearEntityDirtyTimestamps();
          if (needsJsonbBackup) lastJsonbBackupAtRef.current = Date.now();
          setAutoSyncStatus({
            state: 'synced',
            message:
              changedEntities > 0
                ? `Delta Sync (${changedEntities} alterações) sincronizado.`
                : 'Sincronizado automaticamente com a nuvem.',
            updatedAt: res.syncedAt ?? new Date().toISOString(),
          });
        } else {
          setAutoSyncStatus({
            state: 'error',
            message:
              relationalErrors.length > 0
                ? `Falha na sincronização relacional: ${relationalErrors.join('; ')}`
                : res.message,
          });
        }
      })();
    }, 1800);

    return () => window.clearTimeout(timer);
  }, [state, isCloudConfigured, supabaseUrl, supabaseAnonKey]);

  const resolveOfflineConflictChoice = (
    resolvedUser: import('../types/learning').UserProfile,
  ) => {
    setState((prev) => ({
      ...prev,
      users: prev.users.map((u) => (u.id === resolvedUser.id ? resolvedUser : u)),
    }));
    setOfflineConflict(null);
  };

  return {
    autoSyncStatus,
    skipNextCloudPushRef,
    offlineConflict,
    resolveOfflineConflictChoice,
    dismissOfflineConflict: () => setOfflineConflict(null),
  };
}
