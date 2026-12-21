<!-- @file docs/AUDITORIA-ARQUITETURA.md — Auditoria independente read-only de Arquitetura e Engenharia de Software do FluentBridge Academy (v25.0.0 / Worker v22.8.0 / commit b4dc659). -->

# Auditoria A — Arquitetura e Engenharia de Software

## 1. Data e Identificação
- **Data da auditoria:** `2026-12-20`
- **Documento:** `docs/AUDITORIA-ARQUITETURA.md`
- **Área:** Arquitetura e Engenharia de Software (Auditoria A)
- **Modo de execução:** Read-only (nenhum código, teste, configuração, schema ou pipeline foi alterado)

## 2. Branch, Commit e Versão Examinados
- **Branch:** `main`
- **Commit:** `b4dc65923f1c0280fbaecceaf9ea40f322a3ecbe`
- **Versão do App:** `v25.0.0` (`package.json`)
- **Versão do Cloudflare Worker:** `v22.8.0` (`cloudflare-worker/`)

## 3. Escopo
Inspeção estrutural e estática do frontend React 19 + Vite 6 + Tailwind v4 SPA/PWA (`src/`), Cloudflare Worker (`cloudflare-worker/`), wrappers nativos (`electron/`, `capacitor.config.ts`), contratos de sincronização/persistência, feature flags (`src/config/curriculumFlags.ts`), escalabilidade multi-idioma (17 idiomas), dependências circulares, módulos órfãos/legados e aderência a fontes únicas da verdade (`AGENTS.md §G2`).

## 4. Metodologia
- Análise direta de código-fonte com citações `arquivo:linha` (nenhuma afirmação de `docs/` foi aceita sem confirmação no código).
- Contagem de LOC e detecção de módulos sem importadores (`0` inbound) em `src/` e `cloudflare-worker/`.
- Análise de grafo de dependências estáticas via algoritmo Tarjan SCC para dependências circulares em `660` arquivos `.ts/.tsx` não-teste.
- Confronto direto entre relatórios anteriores (`docs/03-AUDITORIA-360-E-ANALISE-DE-MERCADO.md`) e implementação real.

## 5. Resumo Executivo
A plataforma possui **zero dependências circulares** em tempo de execução e uma base modular consistente em várias áreas (TTS `tts-v7`, `workerApiClient.ts`, `courseLanguageRegistry.ts` para addons secundários, `r2Pagination.js`). Entretanto, a rápida expansão de **8 → 17 idiomas** e funcionalidades B2B/LMS sobre uma arquitetura originalmente centrada em um único estado raiz (`PlatformState`) gerou **dívida estrutural significativa**:
- **`0` usos de `createContext`/`useContext`** em todo o `src/`, resultando em *prop drilling* severo (`30–48` props em views centrais).
- **Pipelines duplos de sincronização** (`syncRelationalTablesBestEffort` + `syncRelationalFullState` + blob JSONB `fb_school_state`) e `deltaSyncEngine` com deltas descartados.
- **PITR agendado (`pitrBackup.js`) gravando um stub vazio** (`{ checkpoint: 'scheduled-or-manual' }`) sem dados reais do Supabase.
- **Contradição documental em `ARQ-02`**: `docs/03` descreve a remoção do switch monolítico de `courseLoader.ts`, mas `src/data/courseLoader.ts:169-473` ainda mantém um `switch (lang)` de 305 linhas; apenas os 3 addons secundários foram movidos para `COURSE_LANGUAGE_REGISTRY`.
- **Recursos desconectados ou em stub**: `LANGUAGE_KILL_SWITCHES`, `onTrayAction` no Electron, callback vazio de `subscribeCommunityRealtime`, checkout de billing em stub e LTI 1.3 com chave pública de exemplo RFC 7515.

**Totais de achados desta área:** `0` P0 · `3` P1 · `6` P2 · `1` P3 (`10` achados `CONFIRMADO`).

## 6. Inventário
- **Superfície analisada:** `660` arquivos `.ts/.tsx` não-teste em `src/`, `31` arquivos em `cloudflare-worker/`, `2` arquivos em `electron/`.
- **Stack principal:** React `19.0.0`, Vite `6.2.0`, Tailwind CSS `4.0.9`, TypeScript `5.7.3`, `@supabase/supabase-js` `2.49.1`, `vite-plugin-pwa` `2.0.0`, Capacitor `7.0.1`, Electron `34.2.0`.
- **Maiores arquivos não-teste verificados (LOC):**

| Camada | Arquivo | LOC | Tamanho |
|---|---|---:|---:|
| Dados (Currículo) | `src/data/curriculum/extensiveReading/ext_af.ts` / `ext_tr.ts` (13 arquivos > 6,7k LOC) | 9.810 | 434–549 KB |
| Dados (Mídia/Exames) | `src/data/interactiveVideos.ts` / `examEnrichment.ts` / `specializedTracks.ts` | 6.240 / 4.447 / 3.984 | 286 / 421 / 302 KB |
| Lógica Frontend | `src/utils/courseCohesion.ts` | 1.595 | 65.085 B |
| Lógica Frontend | `src/utils/immersion.ts` | 1.387 | 89.511 B |
| Hook Frontend | `src/hooks/useLearningFlow.ts` | 1.141 | 38.843 B |
| Lógica Frontend | `src/utils/japaneseKana.ts` | 1.099 | 52.404 B |
| Rota Worker | `cloudflare-worker/routes/googleMeet.js` | 984 | 37.025 B |
| Auth Frontend | `src/utils/supabaseAuth.ts` | 983 | 32.792 B |
| Tipos | `src/types/learning.ts` | 970 | 26.392 B |
| Dados+Cliente | `src/utils/newsClient.ts` | 959 | 106.699 B |
| UI Frontend | `src/components/AuthScreen.tsx` / `LiveClassroomView.tsx` / `App.tsx` | 955 / 923 / 913 | 43 / 43 / 35 KB |
| UI Frontend | `src/components/AITutor.tsx` / `LearningPath.tsx` / `AppMainView.tsx` / `LessonPlayer.tsx` | 861 / 754 / 739 / 659 | 31 / 33 / 31 / 25 KB |
| Worker Core | `cloudflare-worker/routes/ttsVoices.js` / `worker.js` / `routes/tts.js` | 669 / 664 / 598 | 23 / 30 / 23 KB |

*(Nota: `TeacherStudio.tsx` foi decomposto para `531` LOC e `AdminPanel.tsx` para `487` LOC, mas sub-abas como `ClassesManagementTab.tsx` [715 LOC], `SchoolCoordinatorPanel.tsx` [802 LOC] e `LiveSessionSchedulerForm.tsx` [838 LOC] seguem extensas.)*

## 7. Resultados e 8. Evidências

### `ARQ-NEW-01` — Backup PITR agendado criptografa um stub vazio em vez de dados reais do Supabase
- **Área:** Arquitetura / Continuidade de Negócio
- **Descrição:** O cron diário e o snapshot manual sem payload gravam um objeto placeholder sem consultar nenhuma tabela do Supabase.
- **Evidência / Arquivo e linha:** `cloudflare-worker/routes/pitrBackup.js:109-118` (`data: options.payload ?? { checkpoint: 'scheduled-or-manual', r2Connected: Boolean(env.MEDIA_BUCKET) }`), `pitrBackup.js:177-181` (`runScheduledPitrBackup`), `cloudflare-worker/worker.js:704`.
- **Método de validação:** Inspeção estática do código-fonte do Worker.
- **Resultado observado:** Criptografia AES-256-GCM, SHA-256 e rotação de chaves executam sobre ~120 bytes de metadados fictícios, enquanto listam `['profiles','schools','classes','submissions','live_sessions','audit_logs']`.
- **Impacto:** Ilusão operacional de recuperação de desastres; zero registros de usuários/escolas/envios são protegidos pelo PITR no R2.
- **Severidade:** **P1**
- **Confiança / Classificação:** **CONFIRMADO**
- **Recomendação:** Exportar dados reais do Supabase via `SUPABASE_SERVICE_ROLE_KEY` (com paginação/streaming) antes de criptografar, ou rotular explicitamente o endpoint como `metadata_checkpoint_only`.
- **Critério de aceitação futuro:** Snapshot PITR descriptografado contém contagens e registros reais das tabelas declaradas, validado em teste de restauração isolado.

### `ARQ-NEW-02` — Estado global monolítico `PlatformState`, zero React Context e *prop drilling* extremo
- **Área:** Arquitetura Frontend / Gerenciamento de Estado
- **Descrição:** Todo o estado da aplicação reside em um único `useState<PlatformState>` na raiz de `App.tsx`, sem nenhum Context/store por domínio.
- **Evidência / Arquivo e linha:** Busca case-sensitive em `660` arquivos não-teste retornou `0` ocorrências de `createContext`/`useContext`; `src/App.tsx:120-189` (27+ estados de UI/modais junto ao blob); `src/components/LearningPath.tsx:61-116` (`48` props); `src/components/AdminPanel.tsx:59-134` (`33` props); `src/components/TeacherStudio.tsx:48-127` (`30` props); `src/types/learning.ts` (`970` LOC).
- **Método de validação:** Inspeção estática e busca global em `src/`.
- **Resultado observado:** Cada nova funcionalidade exige editar `App.tsx`, `sharedAppProps`, `AppMainViewProps`, `AppModalsLayerProps` e o componente destino.
- **Impacto:** Alto acoplamento, custo de manutenção elevado e dificuldade de isolar re-renderizações por domínio.
- **Severidade:** **P1**
- **Confiança / Classificação:** **CONFIRMADO**
- **Recomendação:** Fatiar `PlatformState` em contextos/stores leves por domínio (`AuthSessionContext`, `UserProgressContext`, `SchoolTenantContext`, `UiModalContext`) e modularizar `src/types/learning.ts` com barrel de re-export.
- **Critério de aceitação futuro:** `App.tsx < 350` LOC; visibilidade de modais isolada dos dados de domínio; redução >60% na contagem de props de `LearningPath`/`AdminPanel`/`AppMainView`.

### `ARQ-NEW-03` — Pipelines duplos e concorrentes de sincronização na nuvem + motor de delta descartado
- **Área:** Arquitetura de Dados / Sync
- **Descrição:** O controlador de sync computa um delta que nunca utiliza, dispara dois writers relacionais concorrentes nas mesmas linhas e ainda sobe o blob JSONB completo.
- **Evidência / Arquivo e linha:** `src/hooks/useCloudSyncController.ts:183-211`, `src/utils/cloudSync.ts:466-525` (`syncRelationalTablesBestEffort`), `src/utils/relationalSync.ts:28-177` (`syncRelationalFullState`), `src/utils/cloudSync.ts:346-399` (`pushStateToCloud`), `src/utils/deltaSyncEngine.ts:76,197` (`applyPlatformStateDelta`/`recordEntityDirtyTimestamp` sem callers).
- **Método de validação:** Inspeção estática e rastreamento de chamadas.
- **Resultado observado:** `profiles` e `student_progress` sofrem upserts paralelos conflitantes (`syncRelationalTablesBestEffort` usa um fallback desatualizado de 8 idiomas em `cloudSync.ts:489-498` e omite `mistake_bank`/`mastery_by_concept`/`checkpoint_results`).
- **Impacto:** Condições de corrida no Postgres, tráfego duplicado e infraestrutura morta.
- **Severidade:** **P1**
- **Confiança / Classificação:** **CONFIRMADO**
- **Recomendação:** Remover `syncRelationalTablesBestEffort` (padronizar em `syncRelationalFullState`), consumir efetivamente `computePlatformStateDelta` e restringir snapshots JSONB a backup periódico.
- **Critério de aceitação futuro:** Writer relacional único por tabela; zero upserts duplicados de `profiles`/`student_progress` por ciclo de sync.

### `ARQ-NEW-04` — Módulos "deus" persistentes e mistura de dados editoriais com lógica runtime
- **Área:** Arquitetura / Manutenibilidade
- **Descrição:** Módulos críticos agregam múltiplas responsabilidades e tabelas estáticas extensas no mesmo arquivo.
- **Evidência / Arquivo e linha:** `src/utils/courseCohesion.ts` (`1.595` LOC), `src/utils/immersion.ts` (`1.387` LOC / `89,5 KB`), `src/hooks/useLearningFlow.ts` (`1.141` LOC), `src/utils/newsClient.ts` (`959` LOC / `106,7 KB` com ~850 linhas de artigos fallback), `cloudflare-worker/routes/googleMeet.js` (`984` LOC), `src/utils/supabaseAuth.ts` (`983` LOC).
- **Método de validação:** Medição de LOC e inspeção de responsabilidades.
- **Resultado observado:** Utilitários puxam dados de todos os 17 idiomas diretamente no bundle JS (ex.: `newsClient.ts` = `129,6 KB` no bundle).
- **Impacto:** Alta carga cognitiva, maior risco de regressão em edições e inflação desnecessária de chunks.
- **Severidade:** **P2**
- **Confiança / Classificação:** **CONFIRMADO**
- **Recomendação:** Separar tabelas de dados (`newsFallbackSeeds`, `immersionStrings`) da lógica runtime com dynamic import por idioma; dividir `useLearningFlow.ts` em hooks coesos (`useLessonCompletion`, `useVocabSrsHandlers`, `useExamSubmissionHandlers`) e `googleMeet.js` em OAuth vs Calendar API.
- **Critério de aceitação futuro:** Nenhum arquivo de lógica runtime acima de `500` LOC; dados editoriais carregados sob demanda por idioma.

### `ARQ-NEW-05` — Escalabilidade de 17+ idiomas limitada por *fan-out* e *barrels* estáticos (inclui contradição `ARQ-02`)
- **Área:** Arquitetura Multi-Idioma
- **Descrição:** Embora `COURSE_LANGUAGE_REGISTRY` tenha centralizado 3 addons secundários, adicionar um 18º idioma ainda requer alterações manuais em mais de 15 pontos, e `docs/03` superestimou a eliminação do `switch` em `courseLoader.ts`.
- **Evidência / Arquivo e linha:** `src/data/courseLoader.ts:169-473` (ainda contém `switch (lang)` de 305 linhas com padrões inconsistentes por onda: EN 13 imports, HE 1, TR/NB/DA 2); `vite.config.ts:56-353` (`297` linhas de `if (id.includes(...))`); 4 *barrels* estáticos com todos os 17 idiomas: `src/data/grammarGuide.ts:7-35`, `src/data/tutorScenarios.ts:7-45`, `src/data/exams/index.ts:6-27`, `src/data/specializedTracks.ts:19-34`; listas duplicadas de 17 idiomas em `curriculumFlags.ts:91-94`, `storage.ts:210-228`, `relationalSync.ts:61-80`, `speechAudioCache.ts:138-183`, `worker.js:338`, `routes/news.js:14-17`.
- **Método de validação:** Inspeção estática e confronto com `docs/03`.
- **Resultado observado:** Contradição confirmada entre `docs/03` (`ARQ-02` declarado resolvido removendo switch monolítico) e `courseLoader.ts:169-473`.
- **Impacto:** Alto risco de regressão ao adicionar idiomas e downloads multi-MB em views secundárias.
- **Severidade:** **P2**
- **Confiança / Classificação:** **CONFIRMADO**
- **Recomendação:** Generalizar `COURSE_LANGUAGE_REGISTRY` para cobrir currículo base, gramática, cenários de tutor, simulados e trilhas especializadas; substituir `manualChunks` imperativo por regras orientadas a padrão regex em `vite.config.ts`.
- **Critério de aceitação futuro:** Adicionar um novo idioma toca ≤3 pontos de registro; `manualChunks` reduzido para <60 LOC.

### `ARQ-NEW-06` — Fontes duplas da verdade e deriva de configuração/contratos (`§G2`)
- **Área:** Governança Técnica / Contratos
- **Descrição:** Existem cópias divergentes de schema SQL, listas de idiomas, cliente Supabase e contagem de tópicos.
- **Evidência / Arquivo e linha:** `src/utils/cloudSync.ts:45-258` (`SUPABASE_SQL_SCHEMA` legado de **8 idiomas** com `using (true) with check (true)`, sem importadores em `src/`); `src/utils/cloudSync.ts:489-498` (default de 8 idiomas); `src/utils/relationalSync.ts:193` (instancia `createClient(...)` paralelo em vez de reusar singleton `getSupabaseClient` em `src/utils/supabaseAuth.ts:103`); `src/components/app/AppMainView.tsx:660` (`2537` hardcoded) vs `src/utils/subscriptionEngine.ts:66` (`2.550`).
- **Método de validação:** Inspeção estática e busca de importações.
- **Resultado observado:** Contenção potencial de `GoTrueClient` e risco de copiar SQL legado inseguro.
- **Impacto:** Deriva silenciosa entre runtime, documentação e setup administrativo.
- **Severidade:** **P2**
- **Confiança / Classificação:** **CONFIRMADO**
- **Recomendação:** Remover `SUPABASE_SQL_SCHEMA` morto de `cloudSync.ts`, reutilizar `getSupabaseClient` em `relationalSync.ts` e derivar `totalBuiltinTopicsCount` de `LANGUAGE_COURSES_META`.
- **Critério de aceitação futuro:** Apenas 1 ponto de chamada `createClient` em `src/`; zero listas hardcoded de 8 idiomas ou SQL embarcado obsoleto.

### `ARQ-NEW-07` — Feature flags, endpoints enterprise e IPC desktop desconectados ou em stub
- **Área:** Arquitetura / Integridade de Produto
- **Descrição:** Múltiplos contratos anunciados ou testados isoladamente não possuem fiação ponta a ponta em produção.
- **Evidência / Arquivo e linha:** `LANGUAGE_KILL_SWITCHES`, `isLanguageEnabled`, `getEffectiveLanguageFlags` (`src/config/curriculumFlags.ts:146-166`) com `0` callers fora do próprio arquivo; `cloudflare-worker/routes/billing.js:88-115` (checkout em stub); `src/utils/schoolBillingAutomation.ts` sem callers de produção; `cloudflare-worker/routes/lti.js:44-65,77,145` (módulo RSA de exemplo da RFC 7515 e rotas sem verificação JWT/OIDC); `electron/main.cjs:51,97-111` + `electron/preload.cjs:16` (`onTrayAction` e `--action=` sem consumidor em `src/`); `src/App.tsx:291-299` (callback vazio em `subscribeCommunityRealtime`).
- **Método de validação:** Busca de referências em `src/` e `cloudflare-worker/`.
- **Resultado observado:** Kill-switch por idioma não desativa nenhum curso; botões de tray no Electron não navegam; billing/LTI retornam respostas simuladas.
- **Impacto:** Falsa sensação de prontidão operacional e aumento da superfície de manutenção/ataque.
- **Severidade:** **P2**
- **Confiança / Classificação:** **CONFIRMADO**
- **Recomendação:** Conectar os kill-switches aos consumidores (`Sidebar`, `courseLoader`, `LessonPlayer`, `AITutor`) e `onTrayAction` no `App.tsx`, ou isolar/retornar `501 Not Implemented` para rotas ainda não integradas.
- **Critério de aceitação futuro:** Desabilitar um idioma em `LANGUAGE_KILL_SWITCHES` bloqueia/oculta seu fluxo real; nenhum stub retorna `ok: true` simulando integração real.

### `ARQ-NEW-08` — Engolimento silencioso de erros (`catch` que mascara falha como sucesso ou sobrescreve dados)
- **Área:** Tratamento de Erros / Resiliência (`§G4`, `§G5`)
- **Descrição:** Diversos blocos `catch` suprimem exceções críticas em sync, storage, cotas e busca assíncrona.
- **Evidência / Arquivo e linha:** `src/utils/cloudSync.ts:369-371` (`pushStateToCloud` prossegue com upsert sobrescrevendo o remoto se o pre-fetch falhar); `src/utils/storage.ts:440-442` (`QuotaExceededError` ignorado); `cloudflare-worker/lib/quotas.js:94-96,122-124` (retorna `{ allowed: true }` em erro R2 sem log/alerta); `src/utils/searchWorkerClient.ts:207-214` (`worker.onerror` devolve `[]` em vez de fallback síncrono); `src/utils/relationalSync.ts:175-177` & `src/utils/cloudSync.ts:521-523`.
- **Método de validação:** Inspeção estática de blocos `catch`.
- **Resultado observado:** Falhas transitórias de rede/armazenamento viram sobrescrita de dados, resultados vazios ou bypass de cota.
- **Impacto:** Perda silenciosa de progresso e invisibilidade de incidentes operacionais.
- **Severidade:** **P2**
- **Confiança / Classificação:** **CONFIRMADO**
- **Recomendação:** Falhar fechado no pre-fetch do `pushStateToCloud`, alertar usuário/telemetria em `QuotaExceededError`, registrar/alertar erros de cota R2 e usar fallback síncrono no `searchWorkerClient`.
- **Critério de aceitação futuro:** Testes unitários validam aborto seguro em falha de pre-fetch e fallback síncrono em erro do Web Worker.

### `ARQ-NEW-09` — Acúmulo de módulos mortos/órfãos (`16` em `src/` + `1` shim no Worker)
- **Área:** Higiene de Código / Manutenibilidade
- **Descrição:** Arquivos sem nenhum importador em `src/`, `scripts/`, `e2e/` ou testes permanecem no repositório.
- **Evidência / Arquivo e linha:** `SurfaceCard.tsx`, `ExamSpeakingSection.tsx`, `ExamWritingSection.tsx`, `ClozeStepView.tsx`, `MinimalPairsStepView.tsx`, `ReadingStepView.tsx`, `ShadowingPanel.tsx`, `WritingFreeStepView.tsx`, `ClassAnalyticsTab.tsx`, `extensiveReading/index.ts`, `src/data/lessons.ts`, `src/data/placement/index.ts`, `contentAudit.ts`, `immersionRules.ts`, `simulationEvaluator.ts`, `tutorCostEstimator.ts` e `cloudflare-worker/routes/youtube.js`.
- **Método de validação:** Análise estática do grafo de imports.
- **Resultado observado:** 17 arquivos órfãos confirmados (ex.: versões antigas em `steps/*.tsx` coexistindo com `lesson/*.tsx`).
- **Impacto:** Confusão sobre qual componente é a implementação canônica durante refatorações e auditorias.
- **Severidade:** **P3**
- **Confiança / Classificação:** **CONFIRMADO**
- **Recomendação:** Revisar e remover em PR dedicado após confirmar ausência de consumidores externos, adicionando checagem automatizada (ex.: `knip`) no CI.
- **Critério de aceitação futuro:** Zero módulos órfãos não justificados em `src/` e `cloudflare-worker/`.

### `ARQ-NEW-10` — Estado efêmero em memória no Worker e mutações R2 JSON sem trava de concorrência
- **Área:** Arquitetura Backend / Escalabilidade
- **Descrição:** Rate limits, telemetria e contadores usam `Map`s locais ao isolate e arquivos JSON únicos no R2 com *read-modify-write* sem ETag/CAS.
- **Evidência / Arquivo e linha:** `cloudflare-worker/worker.js:40-42,158-174,246-260`, `lib/quotas.js:17-18,79-131`, `routes/pitrBackup.js:17`, `routes/push.js:8-13`, `routes/lti.js:11-42`.
- **Método de validação:** Inspeção estática dos módulos do Worker.
- **Resultado observado:** Contadores reiniciam a cada cold start/isolate e escritas concorrentes em `telemetry/errors.json`, `telemetry/rum.json`, `lti/*.json` e `push/*.json` perdem atualizações.
- **Impacto:** Bypass de rate limit entre PoPs e perda silenciosa de eventos/registros sob concorrência.
- **Severidade:** **P2**
- **Confiança / Classificação:** **CONFIRMADO**
- **Recomendação:** Migrar rate limits e cotas atômicas para Durable Objects (ou Rate Limiting binding) e usar chaves *append-only* ou Workers Analytics Engine para RUM/telemetria.
- **Critério de aceitação futuro:** Incrementos concorrentes de cota preservam 100% da contagem; zero *read-modify-write* em JSON global no R2.

## 9. Matriz de Severidade e Classificação
| ID | Severidade | Classificação | Resumo |
|---|:---:|:---:|---|
| `ARQ-NEW-01` | **P1** | CONFIRMADO | PITR agendado criptografa stub vazio |
| `ARQ-NEW-02` | **P1** | CONFIRMADO | `PlatformState` monolítico, 0 Context, prop drilling extremo |
| `ARQ-NEW-03` | **P1** | CONFIRMADO | Dual sync concorrente + `deltaSyncEngine` descartado |
| `ARQ-NEW-04` | **P2** | CONFIRMADO | Módulos "deus" e dados editoriais acoplados à lógica |
| `ARQ-NEW-05` | **P2** | CONFIRMADO | Escalabilidade 17+ idiomas + contradição `ARQ-02` |
| `ARQ-NEW-06` | **P2** | CONFIRMADO | Fontes duplas da verdade (SQL 8 idiomas, 2º `createClient`) |
| `ARQ-NEW-07` | **P2** | CONFIRMADO | Kill-switches, tray IPC, Realtime e stubs desconectados |
| `ARQ-NEW-08` | **P2** | CONFIRMADO | `catch` silencioso sobrescrevendo nuvem e mascarando erros |
| `ARQ-NEW-10` | **P2** | CONFIRMADO | Estado em isolate e R2 JSON sem concorrência |
| `ARQ-NEW-09` | **P3** | CONFIRMADO | 16 módulos órfãos em `src/` + `routes/youtube.js` |

## 10. Pontos Positivos
- **Zero dependências circulares** em `660` arquivos `.ts/.tsx` (verificado por Tarjan SCC).
- Padrão de *lazy loader* exemplar em `src/data/placement/lazyPlacementLoader.ts` e `COURSE_LANGUAGE_REGISTRY` para os 3 addons.
- `src/utils/workerApiClient.ts` centraliza JWT, refresh single-flight e cooldown anti-flood.
- `cloudflare-worker/lib/r2Pagination.js` implementa paginação segura com detecção de loop/teto (precisa apenas ser adotado em todas as rotas).
- `courseLoader.ts` limita `courseCache` via LRU (`MAX_COURSE_CACHE_ENTRIES = 4`).

## 11. Riscos
- Adições futuras de idiomas ou funcionalidades B2B podem degradar severamente build, bundle e tempo de manutenção devido aos *barrels* estáticos e `prop drilling`.
- Dual sync relacional + JSONB aumenta o risco de divergência e perda de atualizações sob uso concorrente.

## 12. Recomendações Prioritárias
1. Corrigir ou rotular honestamente `pitrBackup.js` (`ARQ-NEW-01`) e eliminar *silent catch* em `pushStateToCloud` (`ARQ-NEW-08`).
2. Unificar o writer relacional (`syncRelationalFullState`) e ativar o `deltaSyncEngine` (`ARQ-NEW-03`).
3. Introduzir Contexts/stores por domínio em `App.tsx` (`ARQ-NEW-02`) e remover `SUPABASE_SQL_SCHEMA` / segundo `createClient` (`ARQ-NEW-06`).
4. Generalizar `COURSE_LANGUAGE_REGISTRY` e simplificar `vite.config.ts` (`ARQ-NEW-05`).
5. Desacoplar dados estáticos dos módulos runtime e limpar arquivos órfãos (`ARQ-NEW-04`, `ARQ-NEW-09`).

## 13. Critérios de Aceitação
- Detalhados individualmente em cada achado `ARQ-NEW-01`..`ARQ-NEW-10` acima.

## 14. Pendências
- Auditoria de uso real em runtime com React DevTools Profiler e traces do Worker em staging.
- Decisão de produto sobre ativação real vs. desativação explícita de LTI 1.3, billing e kill-switches.

## 15. Limitações (Honestidade `§G7`)
- **Implementado / analisado estaticamente:** inspeção completa de `src/`, `cloudflare-worker/` e `electron/`.
- **Testado automaticamente:** `tsc --noEmit` (0 erros) e `npm run lint` (0 erros) executados nesta auditoria.
- **Testado manualmente:** N/A (escopo read-only estático).
- **Validado em ambiente real:** **Não verificado** (sem traces reais de Cloudflare/Supabase em produção).
- **Bloqueado ou pendente:** definição de estratégia de migração do blob `fb_school_state` e de backup real do Postgres.


---

## Atualização Pós-Remediação — Onda 0 (2026-12-20 / 2026-12-21)

### Rastreabilidade (§10)

| ID | Estado anterior | Causa-raiz | Alteração | Arquivos | Testes | Evidência | Risco residual | Estado final |
|---|---|---|---|---|---|---|---|---|
| `ARQ-NEW-01` | CONFIRMADO (P0) | Contrato de backup/PITR desalinhado entre UI, script de restore e Worker | Contrato unificado com `backupMode: 'unconfigured' | 'supabase_logical_export'`, exportação PostgREST paginada fail-closed, `listAllR2Objects` no pruning e `--output-dir` no script `restore-pitr.mjs` | `cloudflare-worker/routes/pitrBackup.js`, `scripts/restore-pitr.mjs`, `src/components/admin/SecurityCompliancePanel.tsx` | `onda0SecurityWorker.test.ts` | Vitest 128/128 arquivos (770/770 testes) verdes | Deploy do Worker e restore drill real em staging pendentes | `IMPLEMENTADO, VALIDAÇÃO PENDENTE` |
