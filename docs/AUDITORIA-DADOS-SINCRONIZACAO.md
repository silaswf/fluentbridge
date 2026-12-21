<!-- @file docs/AUDITORIA-DADOS-SINCRONIZACAO.md — Auditoria independente read-only de Dados, Persistência e Sincronização do FluentBridge Academy (v25.0.0 / Worker v22.8.0 / commit b4dc659). -->

# Auditoria E — Dados, Persistência e Sincronização

## 1. Data e Identificação
- **Data da auditoria:** `2026-12-20`
- **Documento:** `docs/AUDITORIA-DADOS-SINCRONIZACAO.md`
- **Área:** Modelagem, Persistência Local/Remota, Offline-First, Sync, Conflitos e Backup/PITR (Auditoria E)
- **Modo de execução:** Read-only (nenhuma operação de escrita em banco de produção ou modificação de código)

## 2. Branch, Commit e Versão Examinados
- **Branch:** `main`
- **Commit:** `b4dc65923f1c0280fbaecceaf9ea40f322a3ecbe`
- **Versão do App:** `v25.0.0` (`package.json`)
- **Versão do Cloudflare Worker:** `v22.8.0` (`cloudflare-worker/`)

## 3. Escopo
Modelagem (`src/types/learning.ts`, `supabase_schema.sql`), persistência local (`storage.ts`, `audioDb.ts`, `offlineOutbox.ts`), sincronização nuvem (`cloudSync.ts`, `cloudSync/stateMerge.ts`, `relationalSync.ts`, `deltaSyncEngine.ts`, `useCloudSyncController.ts`), upload de áudios (`cloudAudioStorage.ts`), migrações (`migrateState.ts`), concorrência, idempotência, multi-abas e backup/PITR (`pitrBackup.js`, `scripts/restore-pitr.mjs`).

## 4. Metodologia
Inspeção estática direta das funções de normalização, persistência, merge, push/pull, outbox e backup, verificando os 7 cenários obrigatórios de consistência do progresso (§8).

## 5. Resumo Executivo
Apesar de boas primitivas puras de migração e merge (`migrateUserCurriculumState`, `mergeSubmissions` protegendo `reviewed`, `mergeCheckpointResults`), **a camada real de persistência e sincronização apresenta 3 falhas críticas `P0` com perda determinística de dados**:
1. **`DATA-NEW-01` (P0):** `normalizePlatformState()` e `mergePlatformStates()` descartam silenciosamente **5 coleções ativas** (`schoolNotices`, `customAssessments`, `assessmentAttempts`, `auditLogs`, `billingConfig`) em todo reload e sync.
2. **`DATA-NEW-02` (P0):** Todos os tenants gravam em uma **única linha** (`fluentbridge-main`) sem trava otimista e, se o pre-fetch falhar, o `catch {}` **sobrescreve o snapshot global** com o estado local.
3. **`DATA-NEW-03` (P0):** Backup PITR agendado e `scripts/restore-pitr.mjs` são placeholders (nenhuma linha real do Supabase é copiada ou restaurada).

**Contagem de achados desta área:** `3` P0 · `5` P1 · `2` P2 · `0` P3 (`10` achados `CONFIRMADO`).

## 6. Inventário
- **Persistência local:** `localStorage['fluentbridge_platform_v3']`, `fb_offline_outbox_v1`, IndexedDB `fluentbridge_outbox_db`, IndexedDB `fluentbridge_audio_v1` (LRU `100 MB` TTS / `50 MB` Speaking).
- **Persistência remota:** `public.fb_school_state` (JSONB monolítico), tabelas relacionais (`29` tabelas no `supabase_schema.sql`), Supabase Storage (`fb-audio`), Cloudflare R2 (`MEDIA_BUCKET`).
- **Versão de schema curricular:** `CURRENT_CURRICULUM_SCHEMA_VERSION = 3` (`src/utils/curriculum/migrateState.ts:13`).

## 7. Resultados e 8. Evidências

### `DATA-NEW-01` — Perda determinística de 5 coleções ativas a cada reload e sync
- **Área:** Persistência Local / Sync Merge
- **Descrição:** Cinco campos escritos em estado React por admins, professores e alunos nunca são copiados nem mesclados na normalização/merge.
- **Evidência / Arquivo e linha:** `src/types/learning.ts:1016-1020`; `src/utils/storage.ts:318-378` (`normalizePlatformState`); `src/utils/cloudSync/stateMerge.ts:530-563` (`mergePlatformStates`); escritas em `src/hooks/useAdminHandlers.ts:86,309`, `src/hooks/useTeacherHandlers.ts:71`, `src/hooks/useLearningFlow.ts:706`, `src/hooks/useTenantSchoolActions.ts:75`.
- **Método de validação:** Inspeção estática dos objetos retornados por `normalizePlatformState` e `mergePlatformStates`.
- **Resultado observado:** `schoolNotices`, `customAssessments`, `assessmentAttempts`, `auditLogs` e `billingConfig` viram `undefined` em todo reload (`loadPlatformState` → `savePlatformState`) e em todo `pushStateToCloud`/pull.
- **Impacto:** Perda 100% garantida de avisos escolares, provas customizadas, tentativas de alunos, logs de auditoria e configuração de billing.
- **Severidade:** **P0** | **Confiança / Classificação:** **CONFIRMADO**
- **Recomendação:** Preservar e fazer merge granular (por `id` + tombstones) dos 5 campos tanto em `normalizePlatformState()` quanto em `mergePlatformStates()`.
- **Critério de aceitação futuro:** Teste round-trip (`save → load` e `mergePlatformStates`) preserva integralmente os 5 campos.

### `DATA-NEW-02` — Linha única multi-tenant em `fb_school_state`, *lost updates* e sobrescrita catastrófica em falha de pre-fetch
- **Área:** Concorrência / Sync Remoto
- **Descrição:** Todas as escolas compartilham a linha `school_slug = 'fluentbridge-main'` sem controle de versão otimista; erro no pre-fetch leva a upsert incondicional.
- **Evidência / Arquivo e linha:** `src/utils/cloudSync.ts:258, 344-396` (`pushStateToCloud`, `catch {}` nas linhas `369-371`); `src/hooks/useCloudSyncController.ts:166-225` (push sem checar sessão autenticada).
- **Método de validação:** Inspeção estática do ciclo de push.
- **Resultado observado:** Qualquer timeout transitório no `select('state')` faz o cliente local sobrescrever toda a base global na nuvem.
- **Impacto:** Perda silenciosa de progresso concorrente entre qualquer dupla de usuários/escolas na plataforma.
- **Severidade:** **P0** | **Confiança / Classificação:** **CONFIRMADO**
- **Recomendação:** Abortar push (`fail-closed`) em falha de pre-fetch, implementar *optimistic locking* (`version`/`updated_at`), particionar por `school_id` e exigir sessão autenticada antes de sincronizar.
- **Critério de aceitação futuro:** Falha simulada de pre-fetch aborta sem `upsert`; colisão de versão dispara re-merge em vez de overwrite.

### `DATA-NEW-03` — Backup PITR e `restore-pitr.mjs` não copiam nem restauram dados reais
- **Área:** Backup / Disaster Recovery
- **Descrição:** Snapshots diários/manuais sem payload criptografam um JSON placeholder; o script de restore apenas exibe metadados.
- **Evidência / Arquivo e linha:** `cloudflare-worker/routes/pitrBackup.js:95-170`, `scripts/restore-pitr.mjs:23-102`.
- **Método de validação:** Inspeção estática.
- **Resultado observado:** Zero linhas consultadas no Supabase; `--dry-run` no `restore-pitr.mjs` não altera a lógica pois não há restore real implementado; `pruneExpiredSnapshots` trunca em `limit: 250`.
- **Impacto:** RPO real indefinido em caso de corrupção ou exclusão acidental no Postgres.
- **Severidade:** **P0** | **Confiança / Classificação:** **CONFIRMADO**
- **Recomendação:** Exportar tabelas reais (paginadas/criptografadas) ou adotar PITR nativo do Supabase + `pg_dump` agendado e validado em staging.
- **Critério de aceitação futuro:** Drill real de backup→restore em banco staging isolado recupera registros reais com RTO/RPO cronometrados.

### `DATA-NEW-04` — Merge de sync reverte bloqueios administrativos e vínculos (bug de autodesbloqueio)
- **Área:** Integridade de Dados / Governança
- **Descrição:** Push de cliente aluno usa `preferSide = 'local'` e sobrescreve `blocked: true` remoto com `blocked: false` local (`false ?? true === false`).
- **Evidência / Arquivo e linha:** `src/utils/cloudSync/stateMerge.ts:138-140, 227-235` (`mergeUserProfiles`), `src/utils/cloudSync.ts:367-370`.
- **Método de validação:** Inspeção estática.
- **Resultado observado:** Campos administrativos (`blocked`, `role`, `schoolId`, `classId`, `assignedTeacherId`) de abas antigas sobrescrevem decisões recentes de admin/professor.
- **Impacto:** Aluno bloqueado pode se autodesbloquear apenas sincronizando uma aba antiga.
- **Severidade:** **P1** | **Confiança / Classificação:** **CONFIRMADO**
- **Recomendação:** Tornar campos administrativos *server-authoritative* (ou comparar `adminUpdatedAt` separado).
- **Critério de aceitação futuro:** Push de aluno bloqueado remotamente mantém `blocked: true`.

### `DATA-NEW-05` — Upload de áudio de Speaking quebrado por mismatch de path/RLS, `getPublicUrl` em bucket privado e falta de `DELETE` policy
- **Área:** Storage Remoto / Persistência de Áudio
- **Descrição:** Caminho enviado não começa com `auth.uid()`, URL pública falha em bucket privado e retenção de 60 dias não tem permissão `DELETE`.
- **Evidência / Arquivo e linha:** `src/utils/cloudAudioStorage.ts:21-35, 62-66, 97`; `supabase_schema.sql:726-749` (`(storage.foldername(name))[1] = auth.uid()::text`, `public = false`, sem policy `DELETE`); `src/utils/audioRetention.ts:151-161`.
- **Método de validação:** Inspeção estática cruzada cliente × SQL.
- **Resultado observado:** Uploads falham silenciosamente e caem em `audioDataUrl` base64 (até 600 KB) dentro de `localStorage`/`fb_school_state`.
- **Impacto:** Reprodução cross-device falha, `localStorage` (~5 MB) satura rapidamente e retenção de 60 dias não apaga arquivos remotos.
- **Severidade:** **P1** | **Confiança / Classificação:** **CONFIRMADO**
- **Recomendação:** Prefixar uploads com `${authUser.id}/speaking/${submissionId}.${ext}`, usar `createSignedUrl(path, 3600)` e criar policy `DELETE` adequada em `storage.objects`.
- **Critério de aceitação futuro:** Áudio sobe para `fb-audio` sem fallback base64, professor reproduz via signed URL e retenção apaga arquivos expirados.

### `DATA-NEW-06` — Corrupção silenciosa no `mergePlatformStates` em edições multi-dispositivo
- **Área:** Resolução de Conflitos
- **Descrição:** Vários domínios usam spread raso ou tie-break frágil no merge.
- **Evidência / Arquivo e linha:** `src/utils/cloudSync/stateMerge.ts:180-198` (`xpByLanguage`/`weeklyXpByLanguage` sem `Math.max` por idioma; `mistakeBank` sem dedupe semântico nem sort por `createdAt` antes de `.slice(0,150)`), `222, 238, 270-284` (`dailyQuests`/`todayMinutes`/`streakDays` ignoram `lastStudyDate`), `441-447` (`classes`), `486-495` (`communityPosts` perde replies/likes concorrentes), `503-514` (`liveSessions` ignora `attendance`/`status`/`whiteboardNotes`).
- **Método de validação:** Inspeção estática do algoritmo de merge.
- **Resultado observado:** Rebaixamento de XP por idioma, ressurreição de missões diárias de ontem e perda de respostas do fórum/presença em aula ao vivo.
- **Severidade:** **P1** | **Confiança / Classificação:** **CONFIRMADO**
- **Recomendação:** Adotar `Math.max` por idioma, escopar `dailyQuests` pelo maior `lastStudyDate`, fazer merge por `id`/união em `replies`/`likes`/`liveSessions` e ordenar `mistakeBank` antes do corte.
- **Critério de aceitação futuro:** Testes de edição concorrente em 2 dispositivos passam sem perda para todas as coleções acima.

### `DATA-NEW-07` — Corrida no `offlineOutbox` (`store.clear()` apaga mutações em voo), compactação no-op e mistura cross-user
- **Área:** Offline-First / Outbox
- **Descrição:** Flush apaga a store inteira após awaits assíncronos; compactação não salva retorno; itens não carregam `userId`.
- **Evidência / Arquivo e linha:** `src/utils/offlineOutbox.ts:94-245`, `src/hooks/useCloudSyncController.ts:95`, `src/App.tsx:274-309`.
- **Método de validação:** Inspeção estática.
- **Resultado observado:** Mutações enfileiradas durante o flush somem; `compactOfflineOutbox()` retorna array descartado; Usuário B envia fila do Usuário A.
- **Severidade:** **P1** | **Confiança / Classificação:** **CONFIRMADO**
- **Recomendação:** Deletar apenas IDs concluídos, persistir compactação, carimbar `userId` em cada item e ler `state` via `ref` no listener `online`.
- **Critério de aceitação futuro:** Enfileirar item B durante flush de A preserva B; troca de usuário nunca drena fila alheia.

### `DATA-NEW-08` — Downgrade de `curriculumSchemaVersion` (`3 → 1`), dupla escrita relacional e sync relacional unidirecional
- **Área:** Migrações / Versionamento / Sync
- **Descrição:** Conclusão de lição rebaixa o schema do usuário de v3 para v1; dois writers relacionais correm em paralelo; não existe pull relacional.
- **Evidência / Arquivo e linha:** `src/hooks/useLearningFlow.ts:270-275, 349-388` (`curriculumSchemaVersion: 1` hardcoded e falta de idempotência para XP/quests sem `lessonId`), `src/hooks/useCloudSyncController.ts:187-191`, `src/utils/relationalSync.ts:27-182` (push-only, `.slice(0,50)` em submissions, só `activeLanguage`).
- **Método de validação:** Inspeção estática.
- **Resultado observado:** Regressão repetida de versão de schema e risco de double-award de XP em replay rápido.
- **Severidade:** **P1** | **Confiança / Classificação:** **CONFIRMADO**
- **Recomendação:** Usar `Math.max(baseUser.curriculumSchemaVersion ?? 0, CURRENT_CURRICULUM_SCHEMA_VERSION)`, remover writer duplicado e condicionar XP/quests a `applied.applied`.
- **Critério de aceitação futuro:** Conclusão de lição preserva `curriculumSchemaVersion >= 3` e é idempotente por `lessonId`.

### `DATA-NEW-09` — Ausência de sync entre abas e falha silenciosa de `QuotaExceededError`
- **Área:** Persistência Local Browser
- **Descrição:** Não há listener `storage`/`BroadcastChannel`; estouro dos ~5 MB do `localStorage` é engolido.
- **Evidência / Arquivo e linha:** `src/utils/storage.ts:436-445`, `src/App.tsx:241-256`.
- **Método de validação:** Busca global e inspeção.
- **Resultado observado:** Duas abas abertas sobrescrevem o trabalho uma da outra; erro de cota é invisível.
- **Severidade:** **P2** | **Confiança / Classificação:** **CONFIRMADO**
- **Recomendação:** Adicionar listener `storage` com `mergePlatformStates` e exibir alerta + fallback IndexedDB em `QuotaExceededError`.
- **Critério de aceitação futuro:** Aba B mescla alterações da Aba A automaticamente; estouro de cota notifica usuário.

### `DATA-NEW-10` — Registros R2 sem trava de concorrência e `SUPABASE_SQL_SCHEMA` legado obsoleto em `cloudSync.ts`
- **Área:** Consistência Backend / Fonte Única
- **Descrição:** Registros JSON globais no R2 fazem `get → mutate → put` sem ETag; snippet SQL embutido no frontend é de 8 idiomas e permissivo.
- **Evidência / Arquivo e linha:** `cloudflare-worker/routes/{certificates,push,lti}.js`, `worker.js:154-169,250-264`, `src/utils/cloudSync.ts:47-255`.
- **Método de validação:** Inspeção estática.
- **Resultado observado:** Risco de perda sob concorrência e risco operacional se admin copiar SQL desatualizado.
- **Severidade:** **P2** | **Confiança / Classificação:** **CONFIRMADO**
- **Recomendação:** Usar objetos R2 por chave ou Supabase/D1/DO e remover SQL duplicado de `cloudSync.ts`.
- **Critério de aceitação futuro:** Escritas concorrentes não perdem registros; `supabase_schema.sql` como única fonte.

### Matriz de Consistência do Progresso (7 Cenários Obrigatórios §8)
| Cenário | Estado Atual | Risco Principal |
|---|---|---|
| 1. Atualização da página (F5) | Parcial / **Falha em 5 coleções** | `DATA-NEW-01` apaga avisos, provas custom, tentativas, audit logs e billing |
| 2. Fechamento e reabertura | Parcial / **Falha em 5 coleções + áudios** | `DATA-NEW-01` + `DATA-NEW-09` (`QuotaExceededError` silencioso) |
| 3. Troca de dispositivo | **Frágil** | `DATA-NEW-05` (áudio Speaking falha upload), `DATA-NEW-06` (XP/quests/replies), `DATA-NEW-08` |
| 4. Perda e recuperação de conexão | **Frágil** | `DATA-NEW-07` (`store.clear()` durante flush e compactação no-op) |
| 5. Falhas de API (pre-fetch / Supabase) | **Risco crítico** | `DATA-NEW-02` sobrescreve snapshot global se `select` falhar |
| 6. Repetição de operações | **Parcial** | `applyLessonMastery` é idempotente por `lessonId`, mas XP/quests em `useLearningFlow` não (`DATA-NEW-08`) |
| 7. Sessões simultâneas (2 abas / 2 devs) | **Risco alto** | Sem multi-tab sync (`DATA-NEW-09`), sem lock otimista (`DATA-NEW-02`), `DATA-NEW-04`/`06` |

## 9. Resumo por Severidade
- **P0 (3):** `DATA-NEW-01`, `DATA-NEW-02`, `DATA-NEW-03`.
- **P1 (5):** `DATA-NEW-04`..`DATA-NEW-08`.
- **P2 (2):** `DATA-NEW-09`, `DATA-NEW-10`.
- **P3 (0).**

## 10. Pontos Positivos
- `migrateUserCurriculumState` puro/idempotente com aliases `LEGACY_TOPIC_ID_ALIASES` e proteção conservadora `legacyInferred`.
- `mergeSubmissions` protege rigorosamente feedback `reviewed` sobre `pending`.
- `mergeCheckpointResults` preserva aprovações e maiores notas.
- `applyLessonMastery` e `secondaryEvidence` são idempotentes por chave.

## 11. Riscos
Perda silenciosa de dados de gestão escolar, corrupção/sobrescrita global do snapshot `fb_school_state` e ausência de backup real PITR.

## 12. Recomendações Prioritárias
1. Corrigir `normalizePlatformState` e `mergePlatformStates` para preservar as 5 coleções (`DATA-NEW-01`).
2. Fail-closed + *optimistic locking* em `pushStateToCloud` (`DATA-NEW-02`).
3. Implementar backup/restore real do Supabase (`DATA-NEW-03`).
4. Corrigir `blocked` merge (`DATA-NEW-04`), path/signedUrl/DELETE de `fb-audio` (`DATA-NEW-05`) e corrida do `offlineOutbox` (`DATA-NEW-07`).

## 13. Critérios de Aceitação
Detalhados em cada achado `DATA-NEW-01`..`DATA-NEW-10`.

## 14. Pendências
- Drill real de PITR em staging com RTO/RPO cronometrados (`DATA-05`).
- Medição real do tamanho do blob `fb_school_state` em produção (`DATA-03`).
- Aplicação da Seção 18 do `supabase_schema.sql` no SQL Editor, quando autorizada (`DATA-08`).

## 15. Limitações (Honestidade `§G7`)
- **Validado estaticamente:** código-fonte e schema SQL do commit `b4dc659`.
- **Não verificado:** estado real do banco Supabase de produção, tamanho real do blob `fb_school_state` e execução real de restore PITR.


---

## Atualização Pós-Remediação — Ondas 0 e 1 (2026-12-20 / 2026-12-21)

### Rastreabilidade (§10)

| ID | Estado anterior | Causa-raiz | Alteração | Arquivos | Testes | Evidência | Risco residual | Estado final |
|---|---|---|---|---|---|---|---|---|
| `DATA-NEW-01` | CONFIRMADO (P0) | `normalizePlatformState` / `mergePlatformStates` descartavam 5 coleções | Preservação e merge semântico de `schoolNotices`, `customAssessments`, `assessmentAttempts`, `auditLogs` e `billingConfig` | `src/utils/storage.ts`, `src/utils/cloudSync/stateMerge.ts` | `onda0DataAndSchema.test.ts` | Vitest 128/128 arquivos (770/770 testes) verdes | Nenhum bloqueio local | `RESOLVIDO E VALIDADO` |
| `DATA-NEW-02` | CONFIRMADO (P0) | `pushStateToCloud` permitia sobrescrita silenciosa de estado remoto mais novo | Fail-closed no pré-fetch (`prefetch_failed`), lock otimista CAS por `updated_at` com 1 re-merge controlado e retorno explícito `conflict`; auto-push condicionado a `hasKnownCloudSession()` | `src/utils/cloudSync.ts`, `src/hooks/useCloudSyncController.ts` | `onda0DataAndSchema.test.ts` | Vitest verde | Teste de concorrência real entre 2 dispositivos em staging pendente | `RESOLVIDO E VALIDADO` |
| `DATA-NEW-03` | CONFIRMADO (P0) | Endpoint PITR operava stub vazio sem exportação real | Stub desativado (`503 backupMode: 'unconfigured'`), exportação lógica paginada PostgREST (`backupMode: 'supabase_logical_export'`, `rowCounts`, `totalRows`, fail-closed `502`), `listAllR2Objects` no pruning e `--output-dir` no script de restore | `cloudflare-worker/routes/pitrBackup.js`, `scripts/restore-pitr.mjs`, `src/components/admin/SecurityCompliancePanel.tsx` | `onda0SecurityWorker.test.ts` | Vitest verde | Deploy do Worker e restore drill cronometrado real em staging pendentes | `IMPLEMENTADO, VALIDAÇÃO PENDENTE` |
| `DATA-NEW-04` | CONFIRMADO (P1) | Merge permitia autodesbloqueio ou alteração local de `role`/`blocked` | `adminUpdatedAt` gravado em `useAdminHandlers.ts`; `mergeUserProfiles` impede push local de desbloquear `remote.blocked === true` ou alterar `role`/`isSchoolAdmin`/`schoolId` sem `adminUpdatedAt` mais novo | `src/hooks/useAdminHandlers.ts`, `src/utils/cloudSync/stateMerge.ts` | `onda1TeacherAndData.test.ts` | Vitest verde | Nenhum bloqueio local | `RESOLVIDO E VALIDADO` |
| `DATA-NEW-05` | CONFIRMADO (P1) | Upload/leitura/DELETE de `fb-audio` sem isolamento por `authUid` e signed URL | Prefixo `${authUid}/speaking/${submissionId}.${ext}`, `resolveSubmissionAudioUrlAsync` (`createSignedUrl`) e policy `fb_audio_delete_own_or_admin` | `src/utils/cloudAudioStorage.ts`, `src/components/TeacherStudio.tsx`, `supabase_schema.sql` (§19.7) | `onda1TeacherAndData.test.ts`, `npm run lint:rls` | Vitest + `lint:rls` verdes | Aplicação da Seção 19.7 no Supabase real pendente | `IMPLEMENTADO, VALIDAÇÃO PENDENTE` |
| `DATA-NEW-07` | CONFIRMADO (P1) | `offlineOutbox` usava `store.clear()` e perdia mutações concorrentes | `userId` explícito, `store.delete(id)` seletivo preservando itens em voo e persistência de `compactOfflineOutbox()` | `src/utils/offlineOutbox.ts` | `onda1TeacherAndData.test.ts` | Vitest verde | Nenhum bloqueio local | `RESOLVIDO E VALIDADO` |
| `DATA-NEW-08` | CONFIRMADO (P1) | Risco de downgrade `curriculumSchemaVersion 3→1` | `Math.max(baseUser.curriculumSchemaVersion ?? 0, CURRENT_CURRICULUM_SCHEMA_VERSION)` + gate de XP/quests por `lessonApplied`; `migrateState.ts` recusa downgrade de versões futuras | `src/hooks/useLearningFlow.ts`, `src/utils/migrateState.ts` | `onda1TeacherAndData.test.ts` | Vitest verde | Nenhum bloqueio local | `RESOLVIDO E VALIDADO` |
