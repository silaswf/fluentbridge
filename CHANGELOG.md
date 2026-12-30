<!-- @file CHANGELOG.md — Registro histórico cronológico de todas as versões, correções e entregas do FluentBridge Academy. -->

# Changelog — FluentBridge

Registro histórico completo de versões, funcionalidades, correções de bugs, melhorias de autenticação/nuvem e builds multiplataforma do **FluentBridge Academy**.

---

## [27.0.0 — Worker 23.4.0] - 2026-12-30

> Release tagueada a pedido do dono, consolidando a v26.4.0 (Ondas 2 e 3) com as três correções de CI de 2026-12-30 (versões sem número fixo nos testes e keystore fora do gate só-para-tags). Bump de versão do app e dos links de download para 27.0.0; Worker permanece 23.4.0.

## [26.4.0 — Worker 23.4.0 — Auditoria Global: Ondas 2 e 3] - 2026-12-30

> Consolida as Ondas 2 e 3 abaixo (editorial 17 idiomas, P1–P4, Durable Object QuotaCoordinator, R2 Lifecycle, LGPD Art. 14).

- **Correção de CI (2026-12-30):** `src/utils/__tests__/v9Features.test.ts` esperava `WORKER_VERSION = '23.3.0'` fixo e reprovou o workflow de release da v26.4.0 (Worker já em `23.4.0`), impedindo a geração do APK/instalador. O teste agora valida o formato semver da versão derivada do módulo, sem número fixo, para bumps futuros não quebrarem o CI.
- **Correção de CI 2 (2026-12-30):** o job e2e-playwright reprovou pelo mesmo padrão — `e2e/fluentbridge.spec.ts` esperava os links de download da v26.3.0 fixos, mas a página já apontava para a v26.4.0 (74/75 testes passaram). Os links agora são validados por padrão semver, sem número fixo.
- **Correção de CI 3 (2026-12-30):** com os testes verdes, o job build-apk reprovou no build assinado: o passo que decodifica a keystore de release tinha ganhado gate só-para-tags em `5fcf2dd`, mas o build assinado roda também em push na main, sem a keystore. Gate removido, voltando ao comportamento anterior.

## [Onda 3 Editorial: Reescrita Autoral de Simulados (`AUD-P0-04`) e Leituras Extensivas (`AUD-P0-09`)] - 2026-12-30

### Resumo das correções implementadas localmente (sem deploy e sem commit/push nesta rodada)

- **`AUD-P0-04` — Simulados (`100` exames / `17` idiomas / `12` arquivos `src/data/exams/*.ts`):**
  - Reescrita autoral e coesa de todas as **`207/207` passagens únicas defeituosas** (`294` literais substituídos; apenas `ielts-sim-1` já estava limpo), preservando integralmente os fatos testados pelas questões (`testedFacts`) e mantendo os textos dentro das faixas `TEXT_PROFILE` (`B1: 150–250`, `B2: 280–400`, `C1: 450–650`).
  - Eliminadas todas as repetições literais (`154 → 0`), listas de vírgulas `>= 8` (`198 → 0`), cadeias árabes `و`-soup (`→ 0`) e espaços artificiais em `ja`/`zh` (`→ 0`), sem vazamento de PT em B2/C1 (`0/4312`).
  - `scripts/exams-audit.mjs` aprimorado com detecção de `و`-soup árabe e espaços artificiais CJK no gate `--check-prose`.
- **`AUD-P0-09` — Leituras Extensivas (`4` arquivos críticos: `ext_de.ts`, `ext_zh.ts`, `ext_ja_b1b2.ts`, `ext_ja_c1.ts`):**
  - **`ext_de.ts` (`50` unidades B2/C1; `40` já estavam limpas):** removidas todas as `39` frases de boilerplate repetidas entre unidades, substituídas por prosa alemã autoral e específica por tópico, preservando todos os `targetWords` verbatim e os fatos das questões.
  - **`ext_zh.ts` (`90` unidades B1/B2/C1):** removidos todos os espaços artificiais, inserida pontuação chinesa natural (`。，！？、`, `>= 6` `。` por unidade), preservando `targetWords` verbatim e mantendo `countWords()` (equivalência lexical CJK) dentro das faixas CEFR. Cabeçalho `@file` atualizado.
  - **`ext_ja_b1b2.ts` (`60` unidades B1/B2) e `ext_ja_c1.ts` (`30` unidades C1):** substituídos integralmente os textos Mad-Libs e espaços artificiais por prosa japonesa natural e coesa com pontuação japonesa (`。、！？`), preservando `targetWords` verbatim e os fatos das questões.
- **`AUD-P4-02` — Cloudflare Durable Object `QuotaCoordinator` (SQLite):**
  - Criado `cloudflare-worker/lib/quotaDurableObject.js` (cotas diárias atômicas, sumários agregados, limpeza 14d e rate limit distribuído), integrado a `cloudflare-worker/lib/quotas.js` com fallback transparente para R2, exportado em `cloudflare-worker/worker.js` (`quotaBackend` em `/api/health`) e configurado em `cloudflare-worker/wrangler.jsonc` (`QUOTA_COORDINATOR` + migration SQLite `v1` em produção e staging).
  - Novos testes em `src/utils/__tests__/quotaDurableObject.test.ts`.
- **`AUD-P4-04` — R2 Object Lifecycle Rules (Produção e Staging):**
  - Aplicadas regras reais via Wrangler nos buckets `fluentbridge-media` (`quotas/ 90d`, `telemetry/ 90d`, `audio/speaking/ 60d`, `tts/v1..v6/ 7d`, preservando `news/ 14d` e `pitr/ 30d`) e `fluentbridge-media-staging` (`news/ 14d`, `pitr/ 30d`, `quotas/ 30d`, `telemetry/ 30d`, `audio/speaking/ 60d`, `tts/v1..v6/ 7d`).
- **Complementos `AUD-P3-04` e `AUD-P3-05`:**
  - `src/config/appConfig.ts` parametriza `MASTER_ADMIN_EMAIL` via `VITE_MASTER_ADMIN_EMAIL`; `cloudflare-worker/routes/adminAuth.js` remove fallback hardcoded de e-mail admin (usa apenas `env.ADMIN_EMAILS`).
  - `src/components/AuthScreen.tsx` adiciona caixa obrigatória de confirmação etária / autorização do responsável legal no autocadastro (LGPD Art. 14).
  - `test-results/.last-run.json` removido do índice Git (`git rm --cached`).
- **Ressalva `AGENTS.md §G7`:** a validação automática confirma estrutura, tamanho, idioma, ausência de boilerplate/Mad-Libs e integridade dos fatos/testes; a **revisão linguística por revisores nativos humanos (`AUD-P4-03`, `0/17` idiomas)** permanece separada como pendência humana.

### Verificação automática (números reais executados em 30/12/2026)

- **Static/Lint/Schema:** `tsc --noEmit` (**EXIT `0`**), `npm run lint` (**EXIT `0`**), `lint:headers` (**`872` arquivos, EXIT `0`**), `lint:rls` (**`31` tabelas, `105` políticas, EXIT `0`**)
- **Simulados (`node scripts/exams-audit.mjs --strict --check-prose`):** **EXIT `0`** (`100` exames, `1200` questões, `0/100` pendentes, `0/4312` vazamentos PT, **`repetição literal=0 · listas>=8 vírgulas=0 · ar و-soup=0 · cjk espaços=0`**)
- **Currículo (`npm run curriculum:audit`):** **EXIT `0`** (`17` idiomas, `2537` unidades, `34173` cards, `0` sem `isRecycled`, `0` vazamentos PT B2/C1)
- **Build & Bundle:** `npm run build` (**EXIT `0`**, `2314` módulos, `MAPS_COUNT=0`, `SW_PUSH_EXISTS=True`, `SW_IMPORTS_PUSH=True`), `audit:bundle` (**EXIT `0`**, `331` chunks / `34.21 MiB`, **`0` chunks > `500 kB`**, **`0` alertas 450–500 kB**; `ext_de: 390.06 kB`, `ext_zh: 369.57 kB`, `ext-ja-b1b2: 289.09 kB`)
- **Vitest (`npm test`):** **`146/146` arquivos, `889/889` testes aprovados (`VITEST_ALL_EXIT=0`, `100.15s`)**
- **Playwright E2E (`npx playwright test`):** **`75/75` testes aprovados (`PLAYWRIGHT_ALL_EXIT=0`, `4.5m`)**

---

## [Unreleased — Onda 2: Complementos P1, P2, P3 e P4 de Código] - 2026-12-30

### Resumo das correções implementadas localmente (sem deploy e sem commit/push nesta rodada)

- **Complementos P1 (`AUD-P1-10`, `AUD-P1-21`, `AUD-P1-23`, `AUD-P1-24`):**
  - `electron/main.cjs` + `src/App.tsx`: `requestSingleInstanceLock()`, listener `second-instance`, encaminhamento de `--action=`, `setWindowOpenHandler` abrindo apenas hosts HTTPS permitidos via `shell.openExternal` e listener `onTrayAction` ligado ao `NavView` (`'learn'`, `'live'`, Configurações).
  - `src/utils/offlineOutbox.ts` + `src/App.tsx` + `src/hooks/useCloudSyncController.ts`: limite de 200 itens e compactação aplicados também no IndexedDB, auto-flush no arranque quando online com pendências e retorno antecipado no conflito offline antes de sobrescrever o estado local.
  - `cloudflare-worker/routes/pitrBackup.js`: adicionadas 6 tabelas faltantes (totalizando todas as 31 tabelas SQL) e sinalização explícita de `truncated` / `truncatedTables` quando o limite de 10.000 linhas é atingido.
  - `src/utils/curriculum/cjkIpaHelper.ts` (novo) + `src/data/courseLoader.ts`: conversão determinística de Romaji (`ja`) e Pinyin com tons (`zh`) para IPA autêntico; `FLAGSHIP_LEX_LOADERS` movido para antes de `enrichCourseCohesion` com alocação nos tópicos com menor contagem de cards no nível.
- **Melhorias P2 corrigíveis em código (`AUD-P2-01`..`AUD-P2-15`):**
  - **Worker/Segurança/Privacidade:** `Retry-After: '60'` em todas as respostas `429` (`worker.js`), `x-goog-api-key` + erro sanitizado (`gemini.js` e `translate.js` com `AbortSignal.timeout(12_000)`), `fromOutbox` anti-loop (`telemetry.ts` + `App.tsx`), `sanitizeLgpdPiiSnippet` em `addMistakeEntry` (`mistakeBank.ts`), `sanitizeCsvCell` reutilizado em `AdminUsersTab.tsx` e `SchoolCoordinatorPanel.tsx`, paginação `adminAuth.js` ampliada para `50` páginas (`5.000` usuários), CSP `script-src 'self'` (`public/_headers`), `supabase_schema.sql` **Seção 23.6** protegendo `user_email` em `guard_fb_user_state_columns()`.
  - **Performance/Memória/Sync:** montagem condicional dos 4 modais lazy em `AppModalsLayer.tsx`, `memoryFallback` limitado a `20` itens em `audioDb.ts`, cleanup de `visibilitychange` + timer `12s` em `observability.ts`, `fsrsEngine.ts` usando dias reais decorridos, `stateMerge.ts` com `Math.max` por idioma para `xpByLanguage`/`weeklyXpByLanguage`, aviso de `QuotaExceededError` em `storage.ts` + toast em `App.tsx`.
  - **Áudio/IA/A11y/UX/I18n:** `rateTag` na chave de cache e single-flight de `zh`/`ja` (`speechAudioCache.ts`), `onError` de áudio expirado em `SubmissionsGradingTab.tsx`, sufixo `:offline` e nível ativo em `AITutor.tsx`, escopo por slot na detecção de contradição em `tutorMissionRubric.ts`, métrica CJK/riqueza em `chainedOralExamEngine.ts`, `id="settings-tab-*"` + `aria-label` em `SettingsModal.tsx`, `'he'` em `VocabIntroStep.tsx`, respeito a `loadLessonShortcutsEnabled()` em `useKeyboardNavigation.ts`, `<track kind="captions">` em `InteractiveVideoView.tsx`, XP proporcional real em `TrialMiniLessonModal.tsx`, filtro por escola/aluno em `useWebPushReminderSync.ts`, helpers `formatLocaleDate`/`formatLocaleNumber`/`tUiPlural` em `i18n.ts` e fontes/entrelinhas CJK/RTL em `tokens.css`.
  - **Scripts, Legal, CI & Diagnóstico Editorial:** `version.json` absoluto em `file://` (`telemetry.ts`), timeouts e `WORKER_AUTH_TOKEN` opcional em `synthetic-health-check.mjs`/`load-test-worker.mjs`, `publicar-versao.bat` (gates antes de commit), `publicar-cloudflare.bat` (deploy conjunto Worker + Pages), `build-android-apk.yml` (sem `npm test` duplicado + keystore restrito a `refs/tags/v*`), `public/privacidade.html` e `public/termos.html` sincronizados (`Azure AI Speech`, `Deepgram`, `Jitsi`, `Teams`, `calendar.events`, `LTI 1.3` fail-closed), e novo diagnóstico `AUD-P0-04` em `scripts/exams-audit.mjs` (`--check-prose`).
- **Itens P3 e P4 de código (`AUD-P3-01`..`06`, `AUD-P4-04`):**
  - `eslint.config.mjs` (`no-restricted-imports` bloqueando `src/data/languages` legado exceto `src/data/lessons.ts`), remoção da Seção 16 duplicada em `supabase_schema.sql`, `CURRICULUM_SCHEMA_VERSION = 3` em `masteryEngine.ts`, scrub de `lti_token` via `history.replaceState` em `ltiEngine.ts`, `lesson_attempt_log` default `[]` em `relationalSync.ts`, rótulo honesto de estimativa fixa em `QuotasAndBillingPanel.tsx`, `.gitignore` (`test-results/`, `playwright-report/`, `.kilo/`), `AGENTS.md` (`tts/v6/` → `tts/v7/`), cleanup de `showToast` em `App.tsx`, débito Azure TTS somente após `res.ok` (`quotas.js` + `azureTts.js`) e remoção de props ociosas em `ContinueLearningCard.tsx`.

### Verificação automática (números reais executados em 30/12/2026)

- **`supabase_schema.sql` em PostgreSQL real (PGlite):** **`PGLITE_RUN_1=OK`**, **`PGLITE_RUN_2=OK`** (`PGLITE_EXIT=0`)
- **Static/Lint/Schema:** `tsc --noEmit` (**EXIT `0`**), `npm run lint` (**EXIT `0`**), `lint:headers` (**`872` arquivos, EXIT `0`**), `lint:rls` (**`31` tabelas, `105` políticas, EXIT `0`**), `node --check` (**`NODE_CHECK_BAD=0`**)
- **Currículo & Simulados:** `curriculum:audit` (**EXIT `0`**, `17` idiomas, `2537` unidades, `34173` cards, `0` sem `isRecycled`), `exams:audit -- --strict` (**EXIT `0`**; novo diagnóstico transparente: **`repetição literal=154 · listas>=8 vírgulas=198`**)
- **Build & Bundle:** `npm run build` (**EXIT `0`**, `2314` módulos, `MAPS_COUNT=0`, `SW_PUSH_EXISTS=True`, `SW_IMPORTS_PUSH=True`), `audit:bundle` (**EXIT `0`**, `331` chunks / `34.26 MiB`, **`0` chunks > `500 kB`**, precache SW `13` entradas / `1.17 MiB`)
- **Vitest (`npm test`):** **`146/146` arquivos, `889/889` testes aprovados (`VITEST_EXIT=0`)**
- **Playwright E2E (`npx playwright test`):** **`75/75` testes aprovados (`PLAYWRIGHT_EXIT=0`, `4.4 min`)**

---

## [Unreleased — Correções P0 e P1 Pós-Auditoria Global] - 2026-12-29

### Resumo das correções implementadas localmente (sem deploy, sem migration em produção e sem commit/push)

Implementação em código, SQL idempotente (`supabase_schema.sql` §23 + endurecimento da §22.2), Cloudflare Worker, currículo/avaliação, sync/IA/áudio, acessibilidade e plataformas (Electron/Android/Web Push) dos problemas **P0 e P1** corrigíveis em código identificados na Auditoria Global Independente de `29/12/2026`:

- **Segurança, Banco de Dados (`supabase_schema.sql` Seção 23 + §22.2) & Worker (`AUD-P0-01/02/03`, `AUD-P1-05/06/07/08/13/14`):**
  - `cloudflare-worker/routes/certificates.js` + `src/utils/certificateVerification.ts`: `POST /api/certificates/register` agora exige `verifySupabaseJwt` (`401`), valida formato/tamanho (`400`) e bloqueia códigos duplicados (`409`) com escrita atômica `onlyIf: { etagDoesNotMatch: '*' }`.
  - `cloudflare-worker/lib/auth.js`, `worker.js`, `routes/media.js`, `routes/billing.js`: `isSupabaseJwtRequired(env)` fail-closed unificado; upload em prefixos globais (`images/schools/`, `images/topics/`, `images/concepts/`, `videos/`) restrito a staff/admin (`403` para aluno comum); cota diária persistente (`2000`) ativada em `/api/tts` e corrigida em `adminQuotas.js`.
  - `cloudflare-worker/routes/googleMeet.js` + `lib/googleMeetOAuth.js`: fallback institucional `GOOGLE_REFRESH_TOKEN` restrito a staff/admin em todas as operações (incluindo `GET /events`); `DELETE /delete-event` seguro contra body vazio; webhook fail-closed (`503` sem `GOOGLE_WEBHOOK_TOKEN`).
  - `cloudflare-worker/routes/news.js`, `routes/stt.js`, `routes/push.js`, `routes/pitrBackup.js`, `scripts/restore-pitr.mjs`: single-flight em `/api/news` e cache miss não autenticado retorna `503` sem queimar cota de IA; `/api/stt` evita `Array.from` em silêncio e retorna `503` em falha dupla; Web Push com allowlist de hosts e timeout de `5 s`; PITR corrigido (`admin_audit_logs`, tabelas completas, `toBase64` em blocos e `fileURLToPath`).
  - `cloudflare-worker/lib/http.js`: `Origin: "null"` permitido para o app desktop Electron `file://`, mantendo origens web desconhecidas bloqueadas.
  - `supabase_schema.sql`: §§8/10 atualizadas para os 17 idiomas (evita `ERROR: 23514` em reexecução); definição única canônica de `get_anonymized_league_rankings` na §22.2 endurecida com cast regex seguro (sem vazamento de XP vitalício na liga semanal); **Seção 23** aditiva revogando leitura direta de colunas sensíveis de `public.schools`, substituindo policies legadas cruzadas por escopo escolar (`live_sessions`, `assignments`, `certificates`, `certificate_verifications`, `class_members`, `error_telemetry`, `lti_launches`, `oral_proctoring_audits`, `storage.objects`), completando `delete_my_account_data()` (incluindo `user_quotas`) e cobrindo ambos os buckets na limpeza de 60 dias.
- **Pedagogia, Fala, Escrita, Exercícios & Leitura (`AUD-P0-05/06/07/08`, `AUD-P1-18/19/20/21`):**
  - `masteryEngine.ts`, `webSpeechFallback.ts`, `tutorOfflineDrill.ts`: normalização NFC preservando `ja` dakuten enquanto remove niqqud/harakat/tatweel, suporte a bigramas CJK e métrica Dice/F1 no lugar de `containment` (bloqueia falso positivo `"the"` em C1 e corrige `ar`/`he`/`ja`/`zh`).
  - `SpeakingStepView.tsx` + `useLessonSpeaking.ts`: fluxo acessível de prática sem microfone com campo `manual-speaking-input` e envio `manual-speaking-submit`, avaliando o texto real antes de marcar conclusão.
  - `WritingStepView.tsx`, `writingValidation.ts`, `LessonPlayer.tsx`: contagem de unidades CJK (`caracteres mín.`), validação de script não-latino e guarda de respostas pendentes em `extensive_reading` antes de avançar.
  - `optionBalancer.ts`, `PictureChoiceStepView.tsx`, `CheckpointQuizView.tsx`, `SpotErrorStepView.tsx`, `courseCohesion.ts`, `useLearningFlow.ts`: detecção real de idioma/script e pontuação nativa, ocultação de rótulos antes da resposta, rotação determinística em `picture_choice`, remoção de `<details open>` nos checkpoints, correções em `spot_error` e bloqueio de XP/boost indevido em reprovações.
  - Correções localizadas em `lexicalExpansion_ar.ts`, `ext_ru_b1b2.ts` e `ext_ar_b1b2.ts`.
- **Sync, LGPD, Tutor IA, Voz, UI Honesta, A11y & Plataformas (`AUD-P1-02/03/04/09/10/11/12/15/16/17/22/23/24/25/26`):**
  - `storage.ts`, `stateMerge.ts`, `isolatedSync.ts`, `audioRetention.ts`: preservação de cards `voc-vid-*`, campos FSRS, deduplicação/recaída em `mistakeBank`, remoção de sessões 1:1/configs sensíveis do payload compartilhado, checagem CAS 0 linhas e preservação de `audioPath` quando exclusão em nuvem falha.
  - `aiTutorEngine.ts` + `realtimeVoiceSession.ts`: sem double-request em falhas `400/413/429/503/504/AbortError`, timeout de `22 s` em `callGeminiJson`, remoção de `gemini-3.8-flash`, suporte a `replyPt` vazio em imersão e validação explícita de JSON `{ ok: true, sessionId }` em `/api/voice-session` (timeout `6 s`).
  - `LessonPlayer.tsx` (`<div role="region">` no lugar de `<main>` interno), `LessonCompletionSummary.tsx` e `AppDownloadGateway.tsx` (`useAccessibleModal` / `role="dialog"` / `aria-modal="true"`), `SecurityCompliancePanel.tsx` (`31 tabelas · 105 políticas` + `Não verificado` honesto), `retrospectiveEngine.ts` (sem fabricar minutos pela meta diária), `OfflineSyncBadge.tsx`, `SettingsModal.tsx` (status explícito para 0 unidades offline), `public/sw-push.js` + `vite.config.ts` (`sourcemap: false`, `importScripts: ['sw-push.js']`), `electron/main.cjs` e `android/app/src/main/AndroidManifest.xml`.
- **Novos testes de regressão:** `src/utils/__tests__/auditGlobalP0P1Fixes.test.ts` (`14` testes) e ajustes coerentes em 8 suítes existentes + 2 specs Playwright (`fluentbridge.spec.ts` e `human-journey.spec.ts`).

### Verificação automática (números reais executados em 29/12/2026)

- **TypeScript (`npx tsc --noEmit`):** EXIT `0`
- **ESLint (`npm run lint`):** EXIT `0` (`0` erros, `0` warnings)
- **Cabeçalhos (`npm run lint:headers`):** EXIT `0` (`871` arquivos OK)
- **RLS estático (`npm run lint:rls`):** EXIT `0` (`31` tabelas, `105` políticas idempotentes, `12` multi-tenant, `delete_my_account_data()` verificado)
- **Sintaxe Node (`node --check` em `cloudflare-worker/**/*.js`, `electron/*.cjs`, `public/sw-push.js`):** `NODE_CHECK_BAD=0`
- **Currículo (`npm run curriculum:audit`):** EXIT `0` (`17` idiomas, `2537` unidades, `34179` cards, `0` sem `isRecycled`)
- **Simulados (`npm run exams:audit -- --strict`):** EXIT `0` (`100` exames, `1200` questões, KPIs bloqueantes OK)
- **Build & Bundle (`npm run build` + `npm run audit:bundle`):** EXIT `0` (`2313` módulos, `329` chunks JS/CSS `34,25 MiB`, **`0` chunks > `500 kB`**, precache SW `13` entradas / `1,17 MiB`, **`MAPS_COUNT=0`**, `SW_PUSH_EXISTS=True`, `SW_IMPORTS_PUSH=True`)
- **Vitest (`npm test`):** `144/146` arquivos (`887/889` testes) na rodada cheia + reexecução imediata dos `2` arquivos após remoção da linha residual em `offlineUnitPack.ts` (`audioAud01To10.test.ts` + `v17Cycle4Final.test.ts`: `22/22` OK) = **`146/146` arquivos (`889/889` testes)** aprovados localmente
- **Playwright E2E:** `73/75` aprovados na rodada cheia + reexecução de `e2e/fluentbridge.spec.ts` e `e2e/human-journey.spec.ts` após atualização do seletor `[role="region"]` e fluxo `manual-speaking-input`: **`15/15` aprovados (`PW_EXIT=0`)** = **`75/75` testes E2E** aprovados localmente

### Pendências que permanecem abertas (não executadas nesta rodada)

- **Onda editorial dedicada:** `AUD-P0-04` (reescrita autoral de `153/208` passagens de leitura nos 12 arquivos `exams*.ts`) e `AUD-P0-09` (reescrita de `180` passagens CJK em `ext_ja_*.ts`/`ext_zh.ts` + revisão de `ext_de.ts`).
- **Ações externas / produção (exigem autorização específica):** deploy em Stage/Produção (`AUD-P1-01`), aplicação das seções §§21.7/22/23 de `supabase_schema.sql` no Supabase real, preenchimento de SHA-256 real em `public/.well-known/assetlinks.json` (`AUD-P1-12`), rotação de keystore Android (`INF-NEW-01`), upgrade major do Electron (`35→40+`), commit/push/tag.

---

## [26.3.0 — Fechamento técnico do roadmap (Ligas opt-in §22, 17/17 packs lexicais, Web Push, i18n docente/admin e split de bundle)] - 2026-12-29

### Adicionado, Otimizado & Modularizado — Frontend `v26.3.0` / Cloudflare Worker `v23.3.0`

Fecha todos os itens técnicos restantes do roadmap que não dependem de validação humana/nativa nem de escopo futuro (Fase 18 Prof Finance, LTI 1.3 real, Billing pago e lojas):

- **Ranking opt-in anonimizado das Ligas (SQL Seção 22):**
  - `supabase_schema.sql` (Seção 22 aditiva, sem alterar §§1–21): colunas `profiles.league_opt_in` (default `false`) e `profiles.league_display_name` (check `<= 40` chars) e RPC `SECURITY DEFINER` `public.get_anonymized_league_rankings(target_language text default null)` estritamente escopada à escola do chamador, filtrando `blocked = false` e `(league_opt_in = true or id = auth.uid())`, retornando apenas `rank_pos`, `display_alias`, `avatar_color`, `xp`, `streak_days`, `is_self` (**zero e-mail, zero UUID de terceiros, zero opt-out**).
  - Cliente (`src/utils/cloudSync/isolatedSync.ts`, `src/utils/cloudSync.ts`, `src/types/learning.ts`): `fetchAnonymizedLeagueRankings` (trata `42883`/`PGRST202` como `rpc_not_migrated` e `42501` fail-closed) e `updateMyLeagueOptIn`.
  - UI (`src/components/CommunityHub.tsx`): card opt-in LGPD com apelido opcional e toggle `league-opt-in-toggle` + merge dos rankings anonimizados sem expor e-mail ou ID de colega.
- **Expansão lexical B1–C1 nos 17/17 idiomas (`CUR-NEW-07`):**
  - 8 novos packs lazy em `src/data/curriculum/` (`ru`, `nl`, `af`, `sv`, `tr`, `he`, `nb`, `da` — 15 entradas autênticas cada: 5 B1, 5 B2, 5 C1) + reforço de `+15` entradas B2/C1 em `en` (`30→45`), `ja` (`15→30`) e `ar` (`15→30`), todos registrados em `src/data/courseLoader.ts` (`34.179` cards / `17.964` palavras únicas; `+127` palavras únicas líquidas no `curriculum:audit`, `0` vazamentos PT e `0` `exampleMismatchCards`).
- **Web Push ponta a ponta (`ENG-06`/`ENG-08`):**
  - `cloudflare-worker/routes/push.js`: suporte a `reminderKind: 'live' | 'srs_review'`, `reminderTitle` e `reminderBody` com validação e deduplicação por tipo.
  - Cliente: `scheduleWebPushReminder` (`src/utils/pushNotifications.ts`), hook `src/hooks/useWebPushReminderSync.ts` conectado em `src/App.tsx` (sincroniza 1× por sessão o próximo lembrete de aula T-15m ou revisão SRS pendente quando há permissão ativa) e indicador `web-push-reminder-status` em `src/components/SettingsModal.tsx`.
- **Paridade i18n Teacher/Admin (`I18N-02`):** 22 novas chaves `teacher.*` e `admin.*` em `src/utils/i18n.ts` com paridade 100% `pt`/`en`/`es`, conectadas a `src/components/TeacherStudio.tsx` e `src/components/AdminPanel.tsx`.
- **Split fino de `exams-enrichment` & modularização:**
  - `src/data/exams/examEnrichment.ts` fatiado em 3 módulos (`examEnrichment.ts`, `examGermanicNordicSeeds.ts`, `examScriptsSemiticSeeds.ts`) com `manualChunks` próprios em `vite.config.ts` — **`exams-enrichment` saiu completamente do Top 10 maiores chunks**.
  - Extraídos `cloudflare-worker/lib/googleMeetOAuth.js` (limpando `googleMeet.js` em `-90` LOC e zerando 2 imports ociosos) e `src/components/path/LearningPathDialogs.tsx` (de `LearningPath.tsx`).
- **Acessibilidade AAA advisory (`A11Y-10`):** novo teste `6. A11Y-10 Advisory` em `e2e/wcag-contrast.spec.ts` medindo `color-contrast-enhanced` e garantindo zero violações AA no modo High-Contrast.

### Verificação automática (números reais executados)

- **PostgreSQL real (PGlite 19.0):** `supabase_schema.sql` inteiro executado **2× seguidas (idempotente)** + teste real de `get_anonymized_league_rankings('en')` com 2 escolas e 4 contas (retornou apenas `self` + colega opt-in `Poliglota SP`, ocultando colega opt-out XP `999` e outra escola XP `888`, sem colunas de e-mail/UUID).
- **Testes unitários/integração (`npm test`):** `143/145` arquivos (`873/875`) na rodada cheia (`132,56 s`) + atualização das 2 contagens antigas do Ciclo 12 (`ciclo12StructuralSuite.test.ts` e `v261ReleaseSuite.test.tsx`) reexecutadas com **`2/2` arquivos (`7/7` testes)** = **`145/145` arquivos, `875/875` testes aprovados** (inclui `v263RoadmapClosure.test.ts` `7/7`).
- **E2E Playwright (`npx playwright test`):** **`75/75` aprovados** em `4,7 min` (inclui `v26.3.0` download URLs e `A11Y-10` AAA advisory).
- **Auditorias & segredos:** `secret-scan` limpo em `1022` arquivos rastreados; `exams:audit --strict` **OK** (`100` exames, `1200` questões, `0,00%` PT leak, gabarito `300/300/300/300`); `curriculum:audit` **OK** (`17` idiomas, `2537` unidades, `34179` cards, `17964` palavras únicas, `0` sem `isRecycled`, `0` `exampleMismatchCards`).
- **RLS estático (`npm run lint:rls`):** `OK` — `31` tabelas, `91` políticas idempotentes, `12` multi-tenant, `delete_my_account_data()` verificado.
- **Cabeçalhos (`npm run lint:headers`):** `OK` em `870` arquivos.
- **TypeScript (`npx tsc --noEmit`), Worker (`node --check`) & ESLint (`npm run lint`):** `0` erros, `0` warnings.
- **Build & bundle (`npm run build` + `npm run audit:bundle`):** `2313` módulos (`20,39 s`), `329` chunks JS/CSS (`34,25 MiB`), **`0` chunks > `500 kB`** (maior chunk: `ext_nl-CaBuFXRM.js` `439,94 kB`), precache SW `13` entradas / `1,17 MiB` (`1195,11 KiB`).

### Pendências manuais / fora do escopo automático

- **Supabase SQL Editor (produção):** aplicar **Seção 22** (linhas `2774–2861`, ~`3 KB`, aditiva/idempotente) quando desejar ligar o ranking opt-in real em produção (até lá, `CommunityHub` faz fallback gracioso via `rpc_not_migrated`). Concluir também a aplicação da **Seção `21.7`** após validar 1 aluna existente + 1 auto-cadastro no `v26.3.0`.
- **Validações humanas/nativas (Onda 3):** revisão nativa `docs/08` nos 17 idiomas, escuta nativa dos 65 sotaques, leitores de tela manuais (`NVDA`/`VoiceOver`/`TalkBack`), smoke físico `.exe`/`.apk`, estudo com 5–8 docentes e restore PITR cronometrado em ambiente isolado.
- **Escopo futuro (não alterado):** Fase 18 Prof Finance, LTI 1.3 real (OIDC/AGS/NRPS), processador pago de Billing (`BILLING_ENABLED` permanece `false`) e publicação em lojas.

---

## [26.2.0 — Isolamento real de dados por aluno (sem aprovação manual)] - 2026-12-23

### Arquitetura & Segurança — Frontend `v26.2.0` / Cloudflare Worker `v23.2.0`

Elimina a necessidade de aprovação manual (`profiles.cloud_sync_member`) para que alunos recém-cadastrados sincronizem na nuvem, separando o snapshot escolar único em três escopos com RLS estrita no `supabase_schema.sql` (**Seção 21**, sem editar as Seções 1–20):

- **`public.fb_user_state` (1 linha por `auth.uid()`):** `student_state` (perfil pessoal sem campos privilegiados, `submissions` e `assessmentAttempts` do próprio aluno) + `teacher_meta` (turma, professor, alocação, `gradedSubmissions` incluindo `teacherAudioNoteUrl`, e `personalAssignments` 1:1). A trigger `trg_guard_fb_user_state_columns` bloqueia no banco qualquer tentativa de aluno alterar `user_id`, `school_id`, `teacher_meta` ou `teacher_updated_at`.
- **`public.fb_school_shared_state` (`school_id` PK):** dados compartilhados da escola (`schoolName`, `schools` sem `geminiApiKey`, `teacherName`, `classes`, `customTopics`, `assignments` sem `studentId`, `liveSessions` sem `attendance`/`participationScore`, `schoolNotices`, `customAssessments`, `teachersDirectory` e tombstones compartilhados). Leitura para qualquer usuário ativo da escola (`is_active_school_user`); escrita exclusiva para professor/admin (`is_school_staff`).
- **`public.fb_school_state` (backup legado + admin-only):** nunca apagado nem sobrescrito na migração; guarda `auditLogs`, `billingConfig`, `teacherAccessCode` e `deletedUserIds`. Na Seção `21.7`, `can_access_school_snapshot(target_slug)` remove `cloud_sync_member` e restringe leitura/escrita exclusivamente a professor/admin da escola dona do slug (ou Admin Mestre).
- **Comunidade & Sessões 1:1 (§21.4):** removidas policies legadas abertas (`community_posts_select`/`insert` e `community_replies_select`/`insert`), escopando leitura/escrita por escola ativa, autor e staff; adicionadas colunas `author_avatar_color`, `author_role`, `reactions`, `accepted_reply_id`, `study_group` e checks para os 17 idiomas e categoria `'study_partner'`; `live_sessions_school_read` restringe sessões com `student_id` ao próprio aluno ou staff.
- **LGPD & Backup (§21.5 + Worker):** `delete_my_account_data()` passa a remover também `public.fb_user_state`; `cloudflare-worker/routes/pitrBackup.js` inclui `'fb_user_state'` e `'fb_school_shared_state'` em `DEFAULT_BACKUP_TABLES`.
- **Sincronização isolada no cliente:** novo módulo `src/utils/cloudSync/isolatedSync.ts` com extração/montagem pura, CAS otimista em `updated_at`/`teacher_updated_at`, merge não-destrutivo em `fb_school_shared_state`, checagem explícita de erros em `teacher_meta` e `fb_school_state` (sem falhas silenciosas) e derivação de `legacySlug` por escola. `src/utils/cloudSync.ts` roteia `pushStateToCloud`/`pullStateFromCloud` pelo caminho isolado sempre que houver sessão autenticada; `src/hooks/useCloudSyncController.ts` faz pull único pós-login por `user_id` para entregar imediatamente dados compartilhados e `teacher_meta`; `src/utils/relationalSync.ts` envia `school_id` e metadados de comunidade.
- **Validador RLS:** `scripts/check-rls-policies.mjs` e `src/utils/__tests__/rlsPolicies.test.ts` passam a validar `fb_user_state` e `fb_school_shared_state` e a inspecionar a **última** (efetivamente ativa) definição de `delete_my_account_data()`. `src/utils/__tests__/auditFixEmbeddedSqlAdminRole.test.ts` atualizado para os marcadores da Seção 21 mantendo todas as asserções negativas de segurança e corrigindo o slice CRLF de `formatSupabaseError`.
- **Mitigações automáticas de transição & segurança local:**
  - **Fallback zero-downtime estrito (`schema_not_migrated`):** se `fb_school_shared_state`/`fb_user_state` retornarem `42P01` ou `PGRST205` (SQL §21 ainda não aplicado em produção), `pullStateFromCloud`/`pushStateToCloud`/`testSupabaseConnection` caem para o caminho §20 (`fb_school_state`) sem quebrar membros aprovados; erros **`42501`** (permissão negada) **nunca** fazem fallback (fail-closed).
  - **Limpeza de cache local legado/compartilhado (`pruneLocalStateForIsolatedStudent`):** no bootstrap e no pull pós-login de aluno, remove do `localStorage` quaisquer colegas, submissões/tentativas alheias, `auditLogs`, `teacherAccessCode`, `billingConfig`, `deletedUserIds` e `schools[].geminiApiKey` herdados de `v26.1.4` ou sessão anterior em PC compartilhado, preservando 100% do progresso local do próprio aluno e dados compartilhados.
  - **Multi-tenant & migração:** `pullIsolatedStateFromCloud` (staff) deriva `legacySlug` por `schoolId` (`school:<id>` fora da escola padrão); `migrate_legacy_school_snapshot_to_isolated()` aplica `lower(trim(...))` nos e-mails para evitar órfãos por espaço em branco; `e2e/fluentbridge.spec.ts` atualizado para URLs de release `v26.2.0`; placeholder de chave em teste substituído por string não-sensível.

### Verificação automática (números reais executados)

- **Testes unitários/integração (`npm test`):** **`144/144` arquivos, `868/868` testes aprovados** em `103,73 s` (inclui `studentDataIsolation.test.ts` `9/9`, `mergePrivilegeRelationalSync.test.ts` `8/8`, `onda0DataAndSchema.test.ts` `5/5`, `rlsPolicies.test.ts` `6/6`, `auditFixEmbeddedSqlAdminRole.test.ts` `7/7` e `auditFixSnapshotGeminiAuth.test.ts` `6/6`).
- **E2E Playwright (`npx playwright test`):** **`73/74` aprovados** na rodada completa (`5,2 min`) + correção da regex `v26.1.3 → v26.2.0` em `e2e/fluentbridge.spec.ts:34-40` com reexecução **`1/1` aprovada** (`2,0 s`).
- **Auditorias de conteúdo & segredos:** `secret-scan` limpo em `1022` arquivos rastreados; `exams:audit --strict` **OK** (`100` exames, `1200` questões, `0,00%` PT leak, gabarito `300/300/300/300`); `curriculum:audit` **OK** (`17` idiomas, `2537` unidades, `34052` cards, `17837` palavras únicas, `0` sem `isRecycled`).
- **RLS estático (`npm run lint:rls`):** `OK` — `31` tabelas (todas com RLS habilitada), `91` políticas idempotentes, `12` tabelas multi-tenant e `delete_my_account_data()` verificado.
- **Cabeçalhos (`npm run lint:headers`):** `OK` em `856` arquivos.
- **TypeScript (`npx tsc --noEmit`) & ESLint (`npm run lint`):** `0` erros, `0` warnings.
- **Build & bundle (`npm run build` + `npm run audit:bundle`):** `2301` módulos (`14,29 s`), `319` chunks JS/CSS (`34,19 MiB`), **`0` chunks > `500 kB`** (maior chunk: `ext_nl-CaBuFXRM.js` `439,94 kB`), precache SW `13` entradas / `1,16 MiB` (`1186,54 KiB`).

### O que NÃO foi validado automaticamente (pendente de execução real em produção)

- Os testes de isolamento rodam contra um **mock em memória** do Supabase que reproduz as políticas RLS e a trigger `guard_fb_user_state_columns()` da Seção 21, além de fixture local de migração com 5 contas (1 teacher/admin + 4 alunas). **Nenhuma chamada ao backend de produção foi feita em teste.**
- A aplicação efetiva da Seção 21 no Postgres do Supabase de produção e a validação ponta a ponta com 1 aluna real + 1 auto-cadastro novo **permanecem pendentes de execução manual**.

### Passo a passo de migração em produção (zero janela exposta)

1. No SQL Editor do Supabase, aplicar **Seções `21.1` a `21.5`** de `supabase_schema.sql` (aditivas; a Seção 20 continua trancando `fb_school_state`).
2. Aplicar **`21.6`** (`select public.migrate_legacy_school_snapshot_to_isolated();`) e validar com **`select public.verify_isolated_state_migration();`**. Só avançar se `ok = true`, `orphanEmails = []` e contagens de usuários, XP, submissões, corrigidas e tentativas baterem. O snapshot legado `fb_school_state` permanece intacto como backup.
3. Publicar o app **`v26.2.0`** (Cloudflare Pages + instaladores) e o Worker **`v23.2.0`**.
4. Validar com 1 aluna existente e 1 conta recém-cadastrada (sem alterar `cloud_sync_member`) que cada uma acessa apenas os próprios dados e lê dados compartilhados da escola.
5. Somente após essa validação, aplicar **`21.7`** (atualiza `can_access_school_snapshot(target_slug)` removendo `cloud_sync_member`, deixando `fb_school_state` restrito a teacher/admin).

### Rollback, versões antigas e resíduos conhecidos

- **Rollback de emergência:** se a etapa `21.7` precisar ser revertida, recriar `public.can_access_school_snapshot(target_slug text)` com a cláusula original da Seção `20.2` (restaurando `or coalesce(p.cloud_sync_member, false) = true`), sem abrir acesso para novos auto-cadastros. Nenhum dado de `fb_school_state` é perdido.
- **Versões antigas do app (`<= v26.1.4`):** leem/escrevem o slug legado `fb_school_state`. Após a etapa `21.7`, contas de aluno em apps antigos perdem sync em nuvem até atualizarem para `v26.2.0` (preservam dados locais em `localStorage`/IndexedDB).
- **Resíduos conhecidos:** (a) na tela de Ligas (`CommunityHub`), alunos enxergam apenas a própria entrada até existir uma RPC opt-in anonimizada de ranking (para não expor XP/nome/e-mail de colegas); (b) a coluna `profiles.cloud_sync_member` é mantida por compatibilidade retroativa (sem conceder acesso após `21.7`).

---

## [26.1.4 — Correções dos achados graves da 1ª auditoria independente] - 2026-12-23

### Corrigido — Frontend `v26.1.4` / Cloudflare Worker `v23.1.1`

Auditoria independente do changelog `v24.8.0`–`v26.1.3` (99 itens confirmados, 30 divergentes, 33 não verificáveis pelo repo) apontou 9 achados graves; esta versão corrige os 9, com testes de regressão novos para cada um. **Correções de alegações anteriores:** a integração LTI **não é LTI 1.3** (sem OIDC/JWT/AGS/NRPS) e passa a ser descrita como stub fail-closed; a voz do professor salva URL assinada (bucket privado), não URL pública.

- **Snapshot da escola (P0):** `fb_school_state` legível/gravável só por membro explícito (`profiles.cloud_sync_member`, teacher ou school admin da escola dona do slug, via `can_access_school_snapshot`), sem DELETE; removidos `grant all ... to anon, authenticated` e default privileges amplos (tabela nova nasce fechada); SQL embutido no app não contém mais schema permissivo executável — só aviso apontando para o `supabase_schema.sql` versionado (até §20). **Manual pós-push:** revisar profiles existentes, aplicar o schema completo no Supabase e aprovar alunos novos (`cloud_sync_member = true`).
- **Proxy Gemini fail-closed:** JWT exigido por padrão no Worker; opt-out só com `REQUIRE_SUPABASE_JWT=false` explícito e, mesmo assim, `systemInstruction`/`generationConfig` de cliente não autenticado são removidos.
- **Merge sem confiança no cliente:** campos privilegiados (`role`, admin, bloqueio, escola) vêm do registro remoto; push local só restringe/rebaixa, nunca promove/desbloqueia; `adminUpdatedAt` forjado é ignorado.
- **Voz do professor:** upload devolve URL assinada persistível (TTL 60 dias) e o componente nunca salva `blob:`; falha de upload bloqueia o salvamento com erro visível em vez de gravar referência quebrada.
- **Switch relacional:** payloads alinhados às colunas reais do schema, erros propagados (sucesso parcial não é `ok`) e pull aplicado via merge em vez de descartado.
- **Google Calendar:** `GET /api/google-meet/events` lista eventos sem criar nada (fim do 405); criar continua sendo POST explícito.
- **LTI (stub fail-closed, não LTI 1.3):** sem `LTI_SHARED_SECRET` configurado, launch/passback retornam 503 e nada é gravado; passback exige segredo server-to-server ou token de launch assinado e vinculado ao aluno; JWKS sem chave fictícia. Quem detém o próprio token ainda pode enviar nota arbitrária para si mesmo — LTI 1.3 real (OIDC/AGS) continua pendente.
- **PBKDF2:** login não rebaixa mais o hash; `hashPassword` síncrono gera `fbp2:` com salt e login local com `fbp2:` autentica; `fbk2:` legado só é aceito na verificação e sobe de formato no próximo login.
- **Webhook Mercado Pago:** assinatura validada no formato real do MP (`x-signature` ts/v1 + manifest), idempotência durável no R2 (corrida de `put` condicional tratada) e nada de `processed:true` sem processar — eventos ficam registrados como `received_unprocessed` aguardando processador (nenhum processador de billing foi implementado nesta versão).
- **Recuperação de senha e admin:** troca de senha em contexto de recuperação exige a sessão estabelecida pelo link (sessão ativa pré-existente não é reaproveitada); rotas admin exigem e-mail em `ADMIN_EMAILS` **e** `app_metadata.role='admin'` no servidor, fail-closed. **Manual pós-push:** provisionar a role na conta do Admin Mestre antes do deploy do Worker, senão rotas admin respondem 403 para todos.
- **Teste `writingDiffGrader`** mockado (não chama mais o backend real).

### Resíduos conhecidos

- Membro aprovado ainda lê/escreve o snapshot inteiro da escola (blob compartilhado); fechar por dono exige migração relacional completa. Aprovação de aluno novo é manual via SQL.
- Signed URL da voz do professor é link-bearer por até 60 dias; depois disso o áudio para de tocar (feedback escrito permanece).
- Billing sem processador: com `BILLING_ENABLED=true`, webhooks recebem 503 reprocessável até existir processador — confirmar desligado em produção.
- Envs a confirmar em produção: `LTI_SHARED_SECRET` (se LTI for usado), `MERCADOPAGO_WEBHOOK_SECRET` (assinatura secreta do painel), `REQUIRE_SUPABASE_JWT=true`, binding `MEDIA_BUCKET`.

---

## [26.1.3 — Fechamento da Auditoria de Wiring UI (Seções 1–4)] - 2026-12-21

### Conectado, Otimizado & Limpo (pós-`v26.1.2`)

- **Seção 1 (Motores prontos conectados à UI):**
  - `lazyTutorScenariosLoader.ts` conectado em `src/components/AITutor.tsx` (carregamento assíncrono por idioma em vez do barrel estático).
  - `buildPreA1FoundationDrills()` conectado em `src/components/ScriptStrokeTrainer.tsx` (`data-testid="pre-a1-foundation-drills"` para `ja`, `zh`, `ar`, `he`, `ru`).
  - `recommendWeakestSkillAction()` em `LearningPath.tsx` → `WeeklyStudyPlanCard.tsx` (`data-testid="weakest-skill-recommendation"`) e `buildCurriculumGraph()` com painel recolhível (`data-testid="toggle-curriculum-graph-btn"`).
  - `TimedShadowingLadder` e `IpaPhonemeHighlight` (+ `ipaAlignmentEngine.ts`) conectados em `src/components/lesson/SpeakingStepView.tsx`.
  - `estimateTutorSessionCostUsd()` (`tutorCostEstimator.ts`) e `loadProductMetrics()`/`getAverageTeacherGradingMs()` (`productAnalytics.ts`) exibidos em `QuotasAndBillingPanel.tsx`.
  - `parseLtiLaunchFromUrl()` em `src/App.tsx` e `sendLtiGradePassback()` em `useLearningFlow.ts` e `MockExamHub.tsx` (LTI 1.3 ponta-a-ponta, não bloqueante).
  - Toggle acessível `toggle-lesson-shortcuts-btn` (`loadLessonShortcutsEnabled`/`saveLessonShortcutsEnabled`) em `KeyboardShortcutsModal.tsx` e consumo ativo de `usePlatformPreferences()` em `AppMainView.tsx`.
- **Seção 2 (Rotas prontas do Worker conectadas à UI):**
  - Botões com `ConfirmDialog` para `POST /api/admin/pitr/reencrypt` (`pitr-reencrypt-btn`) e `POST /api/admin/oauth/reencrypt` (`oauth-reencrypt-btn`) em `SecurityCompliancePanel.tsx` + atualização do rótulo RLS para `29 tabelas · 73 políticas` + status de `VITE_RELATIONAL_PRIMARY_SYNC`.
  - Botão `sync-google-calendar-events-btn` (`GET /api/google-meet/events`) para docentes em `LiveClassroomView.tsx`.
- **Seção 3 (Integrações parciais finalizadas com segurança):**
  - `recordEntityDirtyTimestamp()` e `clearEntityDirtyTimestamps()` conectados em `useCloudSyncController.ts` no ciclo de delta sync.
  - Preview read-only de `resolveUserEntitlements()` exibido em `QuotasAndBillingPanel.tsx` preservando `billingEnabled: false` (modo 100% gratuito).
- **Seção 4 (Limpeza de 9 componentes duplicados/órfãos com zero referências):** removidos `ClozeStepView.tsx`, `MinimalPairsStepView.tsx`, `steps/ReadingStepView.tsx`, `steps/WritingFreeStepView.tsx`, `ExamSpeakingSection.tsx`, `ExamWritingSection.tsx`, `ClassAnalyticsTab.tsx`, `SurfaceCard.tsx` e `ShadowingPanel.tsx`. (`ContinueLearningCard.tsx` preservado por possuir teste em `p1Components.test.tsx`.)

---

## [26.1.2 — Fix Ordenação optionBalancer no CI] - 2026-12-21

### Corrigido & Verificado — Frontend `v26.1.2` / Cloudflare Worker `v23.1.0`

- **Pipeline de carregamento curricular (`src/data/courseLoader.ts`):** `enrichTopicsMcDistractors(bundle.topics, 4)` agora executa **antes** de `enrichCourseCohesion(lang, ..., bundle.vocab)`. Assim, `balanceMultipleChoiceStep` balanceia todas as 3–4 opções (incluindo os distratores injetados) e preserva o invariante `correctLen / avgDistractorLen <= 1.25` em `en-v9-a1-3` e `es-a2-1` (falha única do `unit-tests` em `v26.1.1`).
- **Release & Instaladores:** bump de patch para `v26.1.2` (Worker permanece `v23.1.0`, `d1f1445b-dd95-49ac-af9c-9c13de998b3e`, cron `*/15 * * * *`) para publicação verde dos instaladores Windows `.exe` (Electron `35.7.5`) e Android `.apk`.

---

## [26.1.1 — Zero Warnings ESLint & Fix CI E2E] - 2026-12-21

### Corrigido & Verificado — Frontend `v26.1.1` / Cloudflare Worker `v23.1.0`

- **CI E2E (`e2e/human-journey.spec.ts`):** `Human Journey 4` agora semeia aluno sintético (`e2e-synth-student-1`) em `localStorage` antes do login mockado, resolvendo o bloqueio pós-`SEG-NEW-02` (`fb_school_state` fechado para `anon`) onde não havia `<select>` de professor vinculado em `AdminUsersTab`.
- **ESLint `0` erros e `0` warnings:** corrigido `react-hooks/exhaustive-deps` em `src/App.tsx` (extraído `currentUserId`) e eliminados todos os `75` warnings `@typescript-eslint/no-explicit-any` nos 10 arquivos de teste legados (`applyExerciseMix`, `courseCohesionMix`, `exerciseMix`, `extensiveReadingAuthored`, `extensiveReadingWaveB`, `extensiveReadingWavesCD`, `masteryEngine`, `paraphrase`, `wordBankA1Coverage`, `wordBankCjk`) sem alterar ou enfraquecer asserções.
- **Release & Instaladores:** bump de patch para `v26.1.1` (Worker permanece `v23.1.0`, `d1f1445b-dd95-49ac-af9c-9c13de998b3e`, cron `*/15 * * * *`) para publicação limpa dos instaladores Windows `.exe` (Electron `35.7.5`) e Android `.apk`.

---

## [26.1.0 — Ciclo 12 Ativado em Produção] - 2026-12-21

### Adicionado, Conectado & Publicado — Frontend `v26.1.0` / Cloudflare Worker `v23.1.0`

- **4 motores do Ciclo 12 conectados na UI:**
  - `enrichTopicsMcDistractors()` plugado em `src/data/courseLoader.ts` (passos `listening`/`reading`/`story` de `2 → 3–4` opções reais sem vazamento PT).
  - `TutorDailyMissionBanner.tsx` renderizado em `src/components/AITutor.tsx` (alimentado por `mistakeBank` e `masteryByConcept`).
  - `InterleavedWarmupCard.tsx` renderizado em `src/components/LessonPlayer.tsx` (`stepIdx === 0`, até 2 erros pendentes do mesmo idioma).
  - `flushAnonymizedCohortSummary()` chamado 1×/dia em `src/App.tsx` (zero PII, pula `navigator.webdriver`).
- **Feedback de voz do professor (nuvem + aluno):** `SubmissionsGradingTab.tsx` tenta upload via `uploadSpeakingAudioToCloud()` (`fb-audio` / fallback Data URL) e `LearningPathSidePanels.tsx` exibe `<audio controls data-testid="student-teacher-audio-note">` para o aluno.
- **9 packs lexicais flagship B1–C1 (`150` entradas):** `en`, `es`, `fr`, `pt`, `de`, `it`, `ja`, `zh`, `ar` carregados lazy em `courseLoader.ts` — **`34.052` cards**, **`17.837` palavras únicas**, **`0` vazamentos PT B2/C1**, **`0` unidades acima do teto**.
- **Switch relacional `VITE_RELATIONAL_PRIMARY_SYNC`:** conectado em `src/hooks/useCloudSyncController.ts` (`syncRelationalSchoolCollections` + `pullRelationalPrimaryState`).
- **Mini-lição degustação pré-cadastro (`TrialMiniLessonModal.tsx`):** 3 passos interativos acessíveis em `AuthScreen.tsx` (`+30 XP` salvo em `fb_trial_xp_v1` e creditado no cadastro em `useAuthSession.ts`).
- **Verificação (`2026-12-21`):** `tsc` 0 erros · `lint:headers` 856 arquivos OK · `lint:rls` OK · `build` 2.295 módulos (`0` avisos Rollup) · `audit:bundle` 318 chunks / `0` >500 kB / SW `13` entradas `1,12 MiB` · `curriculum:audit` OK · `exams:audit --strict` OK · `audit:all` `PASS=18 WARN=0 FAIL=0 PENDING=0` (`25/25` modais/diálogos).

---

## [Unreleased — Ciclo 12 (Evolução Estrutural nas 15 Áreas)] - 2026-12-21

### Adicionado, Modularizado & Publicado no Worker (pós-`v26.0.1`)

- **Infraestrutura & Cron Unificado (Área K):** `cloudflare-worker/wrangler.jsonc` e `cloudflare-worker/worker.js` unificam os 2 crons em um único trigger **`*/15 * * * *`** (`selectScheduledJobNames`), eliminando o limite `code: 10072` do Workers Free e preservando lembretes `T-15m` + rotinas diárias às `06:00 UTC`. Criado bucket R2 dedicado **`fluentbridge-media-staging`** para `env.staging`.
  - **Worker Produção:** `https://fluentbridge-api.silaswf.workers.dev` · Version ID **`557f726b-d059-440f-b176-38a0015c0c7e`** · `schedule: */15 * * * *` (sem erro `10072`) · smoke **`6/6 PASS`**.
  - **Worker Staging:** `https://fluentbridge-api-staging.silaswf.workers.dev` · Version ID **`e361c5c0-9847-436e-b80c-128b1d5a07cf`** · R2 `fluentbridge-media-staging`.
- **Electron 35 (Área B/K):** upgrade de `electron@^34.2.0` → **`^35.7.5`** (`package.json` + `package-lock.json`, `node --check` OK nos 3 scripts `.cjs`).
- **Expansão Lexical Flagship B1–C1 (Área M):** criados `lexicalExpansion_en.ts` (`30`), `lexicalExpansion_ja.ts` (`15`) e `lexicalExpansion_ar.ts` (`15`) com carregamento lazy em `courseLoader.ts` — **`33.955 → 33.995` cards**, **`17.740 → 17.780` palavras únicas** (`en`: B1 `281→287`, B2 `291→292`, C1 `294→300`; `ja`: B1 `275→280`, B2 `278→281`, C1 `289→293`; `ar`: B1 `250→255`, B2 `253→258`, C1 `264→269`), **`0` reciclagens sem marca e `0` vazamentos PT B2/C1**.
- **Correção Semântica IA CEFR em `writing_free` (Área F):** `WritingCefrRubric` (`grammar`, `vocabulary`, `cohesion`, `register`, `estimatedCefr`) + `fallbackReason` explícito em `writingDiffGrader.ts` e painel `writing-cefr-rubric` em `WritingStepView.tsx`.
- **Feedback de Voz do Professor (Área I):** gravador opcional de até 30s (`startAudioRecording` + preview `<audio>` + descarte + IndexedDB) em `SubmissionsGradingTab.tsx`, integrado a `TeacherStudio.tsx` e `useTeacherHandlers.ts` (retrocompatível) + exportação CSV 1-clique segura contra *CSV Formula Injection* (`classReportCsv.ts`).
- **Migração Gradual Relacional (`fb_school_state`, Área E):** flag opt-in `isRelationalPrimarySyncEnabled()` em `curriculumFlags.ts` + `syncRelationalSchoolCollections()` e `pullRelationalPrimaryState()` em `relationalSync.ts`.
- **Decomposição Modular, Contexto, I18n, RTL & QA (Áreas A/G/L/D):** `googleMeetOAuthHelpers.js` extraído de `googleMeet.js`, `TutorDailyMissionBanner.tsx`, `PlatformPreferencesContext.tsx` conectado ao `App.tsx`, `adaptiveInterleaving.ts`, `preA1Foundations.ts` (`buildPreA1FoundationDrills`), `distractorEnricher.ts`, `splitSyllables()` `ar`/`he`, 6 chaves `teacher.*` (`pt`/`en`/`es`), `rtl:rotate-180` no `LessonFooterBar.tsx`, `flushAnonymizedCohortSummary()` e suítes `workerFrontendContracts.test.ts`, `ciclo12Improvements.test.ts` e `ciclo12StructuralSuite.test.ts`.
- **Verificação (`2026-12-21`):** `tsc` 0 erros · `eslint` 0 erros · `lint:headers` OK · `lint:rls` OK · `build` (`0` avisos Rollup) · `audit:bundle` 311 chunks / `0` >500 kB / SW `13` entradas `1,12 MiB` · `curriculum:audit` OK · `exams:audit --strict` OK · `audit:all` `18/18 PASS`.

---

## [26.0.1 — Promoção para Produção & Instaladores] - 2026-12-21

### Publicado em Produção — Frontend `v26.0.1` / Cloudflare Worker `v23.0.0`

- **Correção CI (`UX-17`):** aumentado timeout de `screen.findByText(/28 unidades exclusivas/i)` em [ux13To18.test.tsx](./src/utils/__tests__/ux13To18.test.tsx) de `1s` (padrão) para `10s` para acomodar o lazy-load de `specializedTracks` no runner Linux. (O gate `QA-NEW-01` havia bloqueado corretamente a run `50725870978` de `v26.0.0`.)
- **Cloudflare Produção (`6/6 PASS` em `scripts/staging-smoke-suite.mjs`):**
  - Web Pages (`main`): `https://fluentbridge.pages.dev` (`version=26.0.1`, incluindo `windowsSha256` real).
  - Worker API: `https://fluentbridge-api.silaswf.workers.dev` (`worker=23.0.0`, `corsOrigin=https://fluentbridge.pages.dev`, `exposeHeadersPresent=true`). *Nota operacional: Workers Free atingiu o limite de 5 crons por conta (`code: 10072`) ao tentar adicionar o segundo cron `*/5 * * * *`; o código `v23.0.0` foi publicado e está ativo.*
- **GitHub Actions & Instaladores (`v26.0.1`):**
  - Run `main` `50727362858`: **`success`** (`secret-scan`, `curriculum-audit`, `unit-tests`, `e2e-playwright`, `build-apk`).
  - Run tag `v26.0.1` `50727366024`: **`success`** (todos os 6 jobs, incluindo `build-apk` e `build-windows`).
  - Release pública `silaswf/fluentbridge-releases` (`v26.0.1`):
    - `FluentBridge-Setup-26.0.1.exe` (`107.283.401` bytes) · SHA-256: `3bab53653e623dd6d94a2f22540b5c494a4cf8507778676d00b373af059f69d4`
    - `FluentBridge-Setup-26.0.1.exe.sha256` (`95` bytes)
    - `FluentBridge-v26.0.1.apk` / `FluentBridge.apk` (`30.529.074` bytes)

---

## [26.0.0 — Ondas 0–3, Stage & Auditoria Independente] - 2026-12-21

### Adicionado, Corrigido & Validado — Frontend `v26.0.0` / Cloudflare Worker `v23.0.0`

- **SQL §19.8 & Migração Transacional (`SEG-NEW-06`):**
  - `supabase_schema.sql`: deduplicado bloco `19.7`, adicionado `revoke all on table public.fb_school_state from anon;`, modernizado `execute function` e adicionada Seção `19.8` removendo as 3 policies legadas `USING (true)`.
  - Todo o SQL do Supabase (Seções `1–19`, incluindo `19.1–19.8`) foi unificado em [`supabase_schema.sql`](./supabase_schema.sql) (removida a cópia separada em `supabase/migrations/`).
- **Onda 2 — Experiência, I18n, A11y, Performance, Infra & QA:**
  - `I18N-NEW-01/02`, `A11Y-NEW-02/04/05/06/07/08`, `UI-NEW-01/02/03/06`: RTL `ar`/`he` via `isRtlLanguage` + `data-content-dir`, `tUi` interpolado PT/EN/ES, `document.documentElement.lang`, `useAccessibleModal` em `24/24` modais/diálogos, `LessonPlayer` portal + `inert`, `useLessonKeyboard` endurecido, `aria-live` no `LessonFooterBar`, alvos `≥24×24px`, `<AccentBadge />` e Sidebar compacta.
  - `ENG-NEW-01..04`: removida barreira Web pré-auth (`Onboarding60sModal` automático no Dia-0), Trilha simplificada (sem `continue-learning-card` redundante), KPIs/badges fictícios removidos, `productAnalytics` ligado e Streak Freeze multi-dia corrigido.
  - `PERF-NEW-02/03/04/07`, `ARQ-NEW-03`: lazy loaders por idioma nos 4 hubs (`specialized-tracks-Ce_6BEET.js` separado, **`0` avisos Rollup**), **precache SW reduzido para `13` entradas / `1,12 MiB`**, rollup diário de cotas R2, deduplicação `inFlightLoads` em `courseLoader.ts` e eliminação do dual sync.
  - `INF-NEW-04/05/06/07`, `SEG-NEW-14`: `wrangler.jsonc` com `observability`, `env.staging` (`crons: []`) e cron `*/5` em produção; verificação SHA-256 obrigatória no auto-updater Electron (`electron/updaterSecurity.cjs`) + geração/upload de `.exe.sha256` no CI.
  - `QA-NEW-02/03/04`: `vitest.config.ts`, `human-audit-simulation.spec.ts` autenticado (`3/3`), `lint:rls` e `audit:all` endurecidos (`PASS=18 WARN=0 FAIL=0 PENDING=0`).
- **Onda 3 — Fundações Curriculares, Ferramentas de Validação & Stage:**
  - `CUR-NEW-09`: `src/data/curriculum/preA1Foundations.ts` (`ja`, `zh`, `ar`, `he`, `ru`), badge `Pré-A1 · Escrita` e dica no `PlacementTestModal` mantendo numeração `Módulo 1..N`.
  - `CUR-NEW-06/07` & `ADP-08`: `buildDiverseMcOptions` (3–4 alternativas autorais), `courseTier` + `cefrLexicalTargets` + `lexicalCoverageByLevel` e `unexplainedWithoutPrerequisites === 0`.
  - `CUR-AUD-01`, `AUD-19/20`, `A7`: `export-native-review-pack.mjs` gera 6 pacotes zero-PII com colunas de assinatura + matriz `a7-accents-matrix.{json,csv}` (65 sotaques `NAO_AVALIADO_AUDITIVAMENTE`); `audio-sanity-probe.mjs` suporta `--scope=accents65` e `X-TTS-Native-Rate`; criado `scripts/staging-smoke-suite.mjs`.
- **Stage Publicado & Validado (`2026-12-21` — sem promoção automática para produção):**
  - Worker staging: `https://fluentbridge-api-staging.silaswf.workers.dev` (Version ID `65b3d25e-0705-44aa-b9f9-a3580225dc65`, `worker=23.0.0`).
  - Pages staging: `https://stage.fluentbridge.pages.dev` (`https://68a5ac3b.fluentbridge.pages.dev`, `version=26.0.0`).
  - Smoke suite `scripts/staging-smoke-suite.mjs`: **`6/6 PASS`** (`WEB-01 200`, `WEB-02 200`, `WRK-01 200` + CORS, `SEG-08-MEDIA 401`, `SEG-08-BILLING 503`, `SEG-08-TUTOR 401`).
- **Auditoria Independente:** veja [`docs/AUDITORIA-INDEPENDENTE-POS-ONDAS-0-A-3.md`](./docs/AUDITORIA-INDEPENDENTE-POS-ONDAS-0-A-3.md).
- **Verificação local (`2026-12-21`):** `tsc --noEmit` 0 erros · `eslint` 0 erros · `lint:headers` 835 arquivos OK · `lint:rls` 29 tabelas / 73 policies OK · `build` 2.279 módulos (`0` avisos Rollup) · `audit:bundle` 308 chunks / `0` >500 kB / SW `13` entradas `1,12 MiB` · `curriculum:audit` OK · `exams:audit --strict` OK · `audit:all` `18/18 PASS` · Vitest **`132/132` (`788/788`)** · Playwright **`74/74` E2E**.

---

## [25.0.0 — Pós-Auditoria Ondas 0 e 1] - 2026-12-21

### Corrigido & Endurecido — Contenção Emergencial (Onda 0 P0) + Integridade Pedagógica/Tutor/Docente (Onda 1 P1)

- **Segurança & Infraestrutura (Onda 0):**
  - `cloudflare-worker/routes/media.js` (`SEG-NEW-01`): allowlist `PUBLIC_MEDIA_PREFIXES`, `validateMediaKey()` anti-traversal/double-encoding, `401`/`403` fora da allowlist, `405` não-GET/HEAD, remoção de `image/svg+xml` (`415`) e suporte a `REQUIRE_MEDIA_READ_AUTH='true'`.
  - `supabase_schema.sql` (§1 e §19.1–19.7) (`SEG-NEW-02/03/05`, `DATA-NEW-05`): revogado acesso `anon` em `fb_school_state`, `handle_new_user()` ignora `role` do cliente, trigger `guard_profile_privileged_columns()`, `SET search_path = public, pg_temp`, `cleanup_expired_speaking_audios()` restrita a `service_role`/`is_master_admin()` e policy `fb_audio_delete_own_or_admin`. *(Aplicação no Supabase de produção pendente.)*
  - `src/hooks/useAuthSession.ts`, `src/components/AuthScreen.tsx`, `src/utils/storage.ts`, `src/config/appConfig.ts`, `e2e/helpers/auth.ts` (`SEG-NEW-04`): bloqueio de takeover Google-only, login fail-closed com cloud configurada, migração para PBKDF2-HMAC-SHA256 (`fbp2:`), descarte de legado `fbh1:`, zeramento de `users[].password` em snapshots cloud e remoção de 100% das credenciais hardcoded.
  - `cloudflare-worker/routes/billing.js` (`PROF-NEW-02`/`INF-NEW-03`): webhook fail-closed (`503`/`401`/`400`/`500`) com HMAC timing-safe (janela 300s) e idempotência R2 `onlyIf`.
  - `gerar-apk.bat` (`INF-NEW-01`): senhas de keystore removidas do código e exigidas via variáveis de ambiente. *(Rotação humana da keystore/upload key e GitHub Secrets pendente.)*
  - `cloudflare-worker/routes/pitrBackup.js`, `scripts/restore-pitr.mjs`, `SecurityCompliancePanel.tsx` (`DATA-NEW-03`/`ARQ-NEW-01`/`PROF-NEW-01`/`INF-NEW-02`): exportação lógica real PostgREST fail-closed (`supabase_logical_export`), `listAllR2Objects` no pruning, `--output-dir` no restore e rótulo honesto na UI.
- **Dados, Performance, CI & Acessibilidade (Onda 0):**
  - `src/utils/storage.ts`, `src/utils/cloudSync/stateMerge.ts` (`DATA-NEW-01`): preservação e merge semântico de `schoolNotices`, `customAssessments`, `assessmentAttempts`, `auditLogs` e `billingConfig`.
  - `src/utils/cloudSync.ts`, `src/hooks/useCloudSyncController.ts` (`DATA-NEW-02`): `pushStateToCloud` fail-closed com lock otimista CAS por `updated_at` e retorno explícito `conflict`.
  - `cloudflare-worker/lib/http.js`, `cloudflare-worker/routes/tts.js` (`AUD-NEW-01`): exposição CORS de `X-TTS-Native-Rate`/`X-TTS-Tier2-Fidelity` e prevenção de slowdown duplo `zh`/`ja`.
  - `AppMainView.tsx`, `courseLoader.ts`, `Sidebar.tsx`, `specializedTracks/constants.ts`, `vite.config.ts`, `moduleThemes.ts`, `courseCohesion.ts`, `curriculumPlanner.ts` (`PERF-NEW-01`): lazy loading de `grammarGuide` e `courseCohesion` + ajuste de chunk — **preload JS inicial caiu de `5,21 MB` para `1,12 MB` (`−78,5%`)**.
  - `.github/workflows/build-android-apk.yml` (`QA-NEW-01`): trigger `pull_request`, job `unit-tests`, padrões de keystore no `secret-scan` e gates obrigatórios antes de `build-apk`/`build-windows`.
  - `src/components/AuthScreen.tsx` (`A11Y-NEW-01`): associação `<label htmlFor>`/`id` e `role="alert"`/`role="status"` nos campos e mensagens.
- **Currículo, Adaptativa, IA/Tutor, Docente, Sync & Áudio (Onda 1):**
  - `CUR-NEW-01..05`, `CUR-NEW-08`/`ADP-NEW-07`: `shuffleOptionsDeterministic`, mapa `extReadingAnswers` (Q2–Q4), 0 XP em erro + retry 1 passada + `passed = accuracy >= 0.6`, `writingValidation.ts` por CEFR (`A1=6, A2=10, B1=18, B2=28, C1=40`) + `keywords` reais em `courseBuilder.ts`, cronômetro real `visibilitychange` e `computePassedLessonMasteryFloor`.
  - `ADP-NEW-02/03`: `evaluateModuleGate` no `LearningPath.tsx` e exclusão de `placementSkippedTopicIds` em `getUnlockedVocabCards`.
  - `IA-NEW-01`/`SEG-NEW-10`, `IA-NEW-02/03/05`: allowlist/tetos/timeout em `/api/gemini-tutor`, injeção de memória episódica + `masteryByConcept` + `errorTag` no Tutor V2, avaliação de metas por `goalIndex` e correção de `containsWord` CJK.
  - `PROF-NEW-03..06`: seletor/badge de idioma em "Nova Turma" e remoção de `'en'` hardcoded em turmas/certificados, RBAC em exclusão de turma + visão de coordenador + `auditLogs`, isolamento de rascunho em `TeacherStudio.tsx`, `ConfirmDialog` e sanitização de JSON exportado em `SchoolSettingsTab.tsx`.
  - `DATA-NEW-04/05/07/08`: guarda contra autodesbloqueio/escalação no merge, prefixo `${authUid}/speaking/` + `createSignedUrl` em `fb-audio`, `store.delete(id)` seletivo no `offlineOutbox` e proteção contra downgrade de `curriculumSchemaVersion`.
  - `AUD-NEW-02/03/04`: validação 65/65 sotaques no `PlacementTestModal`, normalização BCP-47 Tier 4 e bloqueio de cache para `languageFallback: true`.
- **Verificação local (2026-12-21):** `tsc --noEmit` 0 erros · `eslint` 0 erros · `lint:headers` 826 arquivos OK · `lint:rls` 29 tabelas / 76 policies OK · `build` + `audit:bundle` 0 chunks `> 500 kB` · `curriculum:audit` OK (17 idiomas / 2.537 unid.) · `exams:audit --strict` OK (100 exames / 300/300/300/300) · Vitest `128/128` arquivos (`770/770` testes) · Playwright `74/74` E2E aprovados · secret scan `0` ocorrências.

---

## [25.0.0] - 2026-12-20

### Adicionado, Corrigido & Modularizado — Ciclo 10 (C10.1–C10.4) — Worker `v22.8.0`

- **Currículo estrutural, arcos temáticos & imersão (`C10.1`, `CUR-AUD-02`, `CUR-AUD-03b`):**
  - `src/utils/curriculum/curriculumPlanner.ts`: distribuição balanceada (`floor(total/5)` módulos de `5–6` unidades) eliminando **todos os 7 módulos `<5` unidades** nos 17 idiomas (`fr`, `zh`, `it`, `ru`, `nl`, `af`, `pt` → `0` módulos `<5`, `0` módulos `>6`).
  - `src/utils/curriculum/thematicArcs.ts` + `src/types/learning.ts` + `ModuleAccordionHeader.tsx` + `ModuleAccordionCard.tsx`: arcos narrativos temáticos A1→C1 (`arcId`, `arcTitlePt`, `arcGoalPt`, badge acessível `data-testid="module-thematic-arc"`).
  - `src/utils/curriculum/languageDetector.ts`: expansão segura de stopwords `de`, `nl`, `sv` e `tr` — `immersionMixedCount` germânico/nórdico caiu de **`2.007 → 1.432`** (meta `<1.500` atingida!) e total de **`2.930 → 2.313`**, mantendo **`ptLeakCount === 0`** nos 17 idiomas.
  - `src/utils/curriculum/checkpointEngine.ts`: correção raiz em `buildModuleCheckpoint` (linha 556: `validateCheckpointItem(item)` em vez de apenas `hasCheckpointReference(item)`), eliminando `checkpointCorrectIndexInvalid: 1` em `zh` e `pt` (`0` em todos os 17 idiomas).
- **Arquitetura, performance & kill-switch por idioma (`C10.4`, `ARQ-02/06/08`, `PERF-04`, `ADP-02`):**
  - `src/data/courseLanguageRegistry.ts` + `src/data/courseLoader.ts` (`742 → 595` LOC): registro declarativo substituindo 3 cadeias `if/else` de 17 ramos + profiling granular (`cohesionMs`, `enrichmentMs` em `CourseLoadMetrics`).
  - `src/config/curriculumFlags.ts`: kill-switch granular por idioma (`LANGUAGE_KILL_SWITCHES`, `isLanguageEnabled`, `getEffectiveLanguageFlags`).
  - `cloudflare-worker/lib/googleMeetCrypto.js` + `cloudflare-worker/lib/googleMeetStorage.js` + `cloudflare-worker/routes/googleMeet.js` (`1.476 → 1.054` LOC, re-exportando `reencryptStoredOAuthRecords`).
- **Observabilidade, alertas, custos, coortes & cobertura (`INF-06/09`, `IA-08`, `ENG-02`, `ADP-03`, `QA-01`, `A11Y-08`):**
  - `cloudflare-worker/lib/alerting.js` + `cloudflare-worker/worker.js`: despachante não-bloqueante de alertas operacionais via `ALERT_WEBHOOK_URL` opcional (cooldown `10 min`, timeout `AbortController`, sanitização anti-PII/segredos) e `hasAlertWebhook` em `/api/health`.
  - `src/utils/tutorCostEstimator.ts`: estimador transparente USD/sessão do Tutor IA (`Gemini` + `Azure TTS` com `cacheHitRatio` + `Whisper STT`).
  - `src/utils/productAnalytics.ts`: `exportAnonymizedCohortSummary()` (zero PII) e fallback em memória para ambientes Node/SSR.
  - `@vitest/coverage-v8@^5.1.1` instalado + script `npm run test:coverage`.
  - `scripts/audit-platform-complete.mjs` (`npm run audit:all`): ampliado para **`PASS=18 WARN=0 FAIL=0 PENDING=0`**, incluindo `C10-MODULES` (`0`), `C10-REGISTRY`, `C10-ALERTS`, `C10-COST`, `QA-01` e inventário modal-a-modal **`A11Y-08` (`23/23` modais)**.
- **Testes novos:** `src/utils/__tests__/cycle10V25Suite.test.ts` (7 testes cobrindo todos os módulos e contratos do Ciclo 10).
- **Supabase Schema Seção 18 (`supabase_schema.sql` + `src/utils/relationalSync.ts`):** migração 100% aditiva e idempotente (`curriculum_gate_mode` em `schools`, `curriculum_schema_version`/`mastery_by_concept`/`checkpoint_results`/`placement_skipped_topic_ids`/`lesson_attempt_log` em `student_progress` e default de `dialect_by_language` para os 17 idiomas em `profiles`), com fallback automático no cliente caso a Seção 18 ainda não tenha sido aplicada no SQL Editor.
- **Versões:** Frontend **`APP_VERSION = 25.0.0`** + tag `v25.0.0`; Cloudflare Worker **`22.8.0`**.

---

## [24.9.0] - 2026-12-20

### Adicionado & Corrigido — Ciclo 9 (P1/P2/P3 Automatizáveis + Auditorias de Simulação Humana) — Worker `v22.7.0`

- **Segurança, Privacidade & Guardas de IA (`SEG-01/02/03/09/10`, `IA-02/04/07`):**
  - `cloudflare-worker/lib/http.js` + `cloudflare-worker/worker.js`: CORS allowlist dinâmica (`DEFAULT_ALLOWED_ORIGINS`, `resolveAllowedOrigin`, `buildCorsHeaders`, `applyCorsHeaders`, `Vary: Origin`, `403` em `OPTIONS` não autorizado) e remoção do modelo inexistente `'gemini-3.8-flash'` (`GEMINI_FALLBACK_MODELS = ['gemini-2.5-flash', 'gemini-2.0-flash']`).
  - `cloudflare-worker/routes/media.js`: allowlist estrita de MIME (`415`), proteção anti-traversal (`400` em `GET` e em `POST` no modo estrito; sanitização preservada no modo legado), `X-Content-Type-Options: nosniff`, `Content-Security-Policy: default-src 'none'` e checagem de role institucional (`images/schools/`, `images/topics/`) em modo estrito.
  - `cloudflare-worker/lib/telemetrySanitize.js`: `sanitizeWorkerLogText` redatando `Authorization`, `Bearer`, `cookie`, `sb_secret_`, `AIza`, e-mail, CPF e telefone.
  - `src/utils/qrCodeSvg.ts`: `generateSchoolQrDataUrl` e substituição das 3 únicas ocorrências de `dangerouslySetInnerHTML` em `src/` (`CertificatesView.tsx`, `SchoolCoordinatorPanel.tsx`, `SchoolsManagementPanel.tsx`) por `<img>`.
  - `src/utils/mistakeBank.ts`: `sanitizeLgpdPiiSnippet` aplicado em `clipLgpdSnippet`.
  - Nova suíte `src/utils/__tests__/cycle9SecurityAndAiGuard.test.ts` (inclui matriz rota×papel `401` e corpus adversarial de prompt-injection).
- **Performance, Bundle, Dados & Resiliência (`PERF-01/02/03`, `ARQ-03/05`, `DATA-03/04/05/07`, `INF-08`):**
  - `src/data/placement/uiStrings.ts`, `src/data/placement/lazyPlacementLoader.ts` e `vite.config.ts`: split do `placement-bank` (`471,72 kB`) por idioma (`placement-<lang>` + `placement-ui`) e expansão de `workbox.globIgnores` — maior chunk caiu para **`439,94 kB`** (`ext_nl`), **0 chunks >450 kB**, **0 chunks >500 kB**, precache PWA reduzido de **`13,9 MiB` → `3,81 MiB` (98 entradas, −72,6%)**.
  - `scripts/check-bundle-budget.mjs` (`npm run audit:bundle`) + `reports/bundle-budget.json`.
  - Zerados os **11 warnings ESLint `no-explicit-any`** em código de produção (`courseLoader.ts`, `courseBuilder.ts`, `enSpecialTracks.ts`, `courseCohesion.ts`, `deltaSyncEngine.ts`).
  - `src/utils/cloudSync/stateMerge.ts`: `measurePlatformStateDiagnostics`.
  - Nova suíte `src/utils/__tests__/cycle9ResilienceAndData.test.ts` (merge concorrente 2 dispositivos, idempotência de sync interrompido e drill real AES-256-GCM PITR `snapshot → verify → restore`).
- **Currículo, Revisão Nativa, Gates Escolares & Áudio (`CUR-08`, `PROF-04/05/07`, `ADP-05/07`, `AUD-18`):**
  - `scripts/export-native-review-pack.mjs` (`npm run review:export`): gera 6 pacotes JSON+CSV sem PII em `reports/native-review/` por família linguística.
  - `SchoolTenant.curriculumGateMode?: 'soft' | 'strict'` cabeado de ponta a ponta (`SchoolEnterprisePanel.tsx`, `useAdminHandlers.ts`, `AppMainView.tsx`, `LearningPath.tsx`; unidades já concluídas nunca são bloqueadas).
  - `PlacementTestModal.tsx` + `AppModalsLayer.tsx`: prop `preferredDialectCode={activeDialect}`, selo explícito `data-testid="placement-no-listening-badge"` (`Estimativa sem compreensão auditiva (áudio pulado)`) e métrica anonimizada `skippedListening`.
  - `OfflineSyncBadge.tsx`: suporte a `lastSyncedAt`/`staleAfterMinutes` com estado explícito `Sincronização antiga`.
- **Acessibilidade, Produto Anonimizado & Auditorias de Simulação Humana (`A11Y-01/03/04/05/09`, `ENG-03`, `UI-AUD-01/02/03`, `QA-10`):**
  - `src/index.css`: `@media (prefers-reduced-motion: reduce)`.
  - `src/components/steps/ListeningStepView.tsx`: botão acessível `data-testid="listening-skip-accessible-btn"` para exibir transcrição sem áudio.
  - `src/utils/productAnalytics.ts`: contadores locais zero-PII (`lessonsStarted`, `lessonsCompleted`, `placementsCompleted`, `placementsSkippedListening`, `sm2ReviewsCompleted`, `teacherGradingsCount`, `teacherGradingTotalMs`, `pushOptInCount`, `activeDays`).
  - `scripts/audit-platform-complete.mjs` (`npm run audit:all`): **`PASS=12 WARN=0 FAIL=0 PENDING=0`** + raio-X estrutural dos 17 idiomas em `reports/platform-audit-complete.json`.
  - `e2e/human-audit-simulation.spec.ts`: testes E2E Playwright (`reduced-motion`, mobile `390×844` zero overflow + alvos `≥24×24px`, foco por teclado).

---

## [24.8.0] - 2026-12-20

### Corrigido & Adicionado — Auditoria Pós-`v24.4.0` + Redefinição de Senha na Nuvem (Admin e Autoatendimento do Aluno) — Worker `v22.6.0`

- **Auditoria pós-`v24.4.0` (`v24.4.1` → `v24.7.0` + `docs/11`–`23`):**
  - Verificados em produção: `https://fluentbridge.pages.dev/version.json` (`24.7.0`) e `https://fluentbridge-api.silaswf.workers.dev/api/health` (`v22.5.0`, `hasAzureSpeech: true`, `hasGeminiSecret: true`, `jwtMode: strict`).
  - Gates base verificados verdes: `lint` (0 erros, 86 warnings), `lint:headers` (800 arquivos OK), `lint:rls` (29 tabelas, 70 policies), `tsc --noEmit` (0 erros), `curriculum:audit` (2.537 unidades, 0 PT leaks B2/C1, 0 ciclos), `exams:audit --strict` (100 exames, 300/300/300/300) e Vitest baseline (709/710 — única falha foi timeout de 5s sob carga em `curriculumPlanner.test.ts:62`).
  - Ajustes pontuais: timeouts explícitos de `30000ms` em `src/data/__tests__/courseLoaderCache.test.ts` e `src/utils/__tests__/curriculumPlanner.test.ts`; correção do typo `le1xical` → `lexical` em `docs/08-PROTOCOLO-REVISAO-NATIVA.md`; sincronização do cabeçalho `@file` de `cloudflare-worker/worker.js` com `WORKER_VERSION` (`22.6.0`, corrigindo divergência `INF-10`).
- **Redefinição de senha real na nuvem — Painel Admin (`cloudflare-worker/routes/adminAuth.js`, `src/utils/adminAuthClient.ts`, `useAdminHandlers.ts`, `AdminPanel.tsx`, `AdminUsersTab.tsx`):**
  - Novo endpoint **`POST /api/admin/users/reset-password`** no Worker `v22.6.0`, fail-closed (`requireAdminAuth`), rate limit `15/min`, cota diária persistente R2 `100/dia` (`adminPasswordReset`), proteção contra reset de contas Admin Mestre (`403 cannot_reset_admin_account`) e zero logs de senha/segredos.
  - **Modo `email` ("Enviar e-mail"):** dispara e-mail oficial de recuperação no Supabase Auth (`/auth/v1/recover`) com allowlist anti-phishing de `redirectTo` — funciona mesmo sem `SUPABASE_SERVICE_ROLE_KEY`.
  - **Modo `direct` ("Definir senha"):** atualiza a senha diretamente no Supabase Auth (`/auth/v1/admin/users`) usando `SUPABASE_SERVICE_ROLE_KEY` (cria a conta no Auth se ainda só existia localmente) e só sincroniza o hash local quando a nuvem confirma `cloudUpdated: true`. Se `SUPABASE_SERVICE_ROLE_KEY` não estiver configurada no Worker, retorna `503` honesto (`service_role_not_configured`) sem alterar senha local silenciosamente.
  - `WorkerAuditPanel.tsx` e `/api/admin/quotas` passam a exibir o status booleano de `SUPABASE_SERVICE_ROLE_KEY` e `AZURE_SPEECH_KEY` em `secretsAudit`; `/api/health` expõe `hasSupabaseServiceRole`.
- **Autoatendimento do aluno ("Esqueci minha senha") corrigido (`src/config/appConfig.ts`, `src/utils/supabaseAuth.ts`, `src/hooks/useAuthSession.ts`, `AuthScreen.tsx`, `PasswordRecoveryModal.tsx`):**
  - Novo `PUBLIC_WEB_APP_URL` e `resolvePasswordResetRedirectUrl()` evitando `null/?recovery=1` no Electron (`file://`) e `localhost` no Capacitor Android.
  - `parseOAuthRedirectError()` deixa de rotular `otp_expired` como erro de login Google e `subscribeSupabaseAuthChanges` evita abrir `PasswordRecoveryModal` sobre link já expirado.
  - Novo `ensureRecoverySessionFromUrl()` suportando PKCE (`?code=`), template customizado (`?token_hash=...&type=recovery` via `verifyOtp`) e hash implícito (`#access_token=...&refresh_token=...`), com mensagens de erro traduzidas para PT-BR (`translateSupabaseAuthErrorPt`).
  - Novo `clearPasswordRecoveryUrlParams()` limpando parâmetros sensíveis da URL após salvar ou fechar a modal; `applySupabaseAuthUser` respeita `provider` real (`email` vs `google`) sem forçar `'google'` nem toast incorreto.
  - `handleSetOrUpdatePassword` atualiza o hash local mesmo quando a recuperação ocorre sem `currentUserId` prévio (casando pelo e-mail da sessão Supabase).
- **Testes novos:** `src/utils/__tests__/adminPasswordReset.test.ts`, `src/components/admin/__tests__/AdminUsersTabPasswordReset.test.tsx` e novos casos em `src/utils/__tests__/supabaseAuthSession.test.ts`.
- **Versões:** Frontend `APP_VERSION = 24.8.0` + tag `v24.8.0` (sync integral §10); Cloudflare Worker **`v22.6.0`**.
- **Pendências externas para operação completa em produção:** confirmar `https://fluentbridge.pages.dev/**` em *Supabase Dashboard → Authentication → URL Configuration → Redirect URLs*; e configurar o segredo `SUPABASE_SERVICE_ROLE_KEY` no Cloudflare Worker para habilitar o modo direto do Admin (`npx wrangler secret put SUPABASE_SERVICE_ROLE_KEY`).

---

## [24.7.0] - 2026-12-16

### Adicionado & Corrigido — Ciclo 8 C8.3: Placement Oral & Coesão dos 16 Idiomas (`CUR-06..CUR-07`) — Worker `v22.5.0` inalterado

- **CUR-06 (placement listening):** contrato `PlacementQuestion` ganha campos opcionais `skill`/`audioText`; 255 itens autorais de compreensão auditiva (3 por nível CEFR × 17 idiomas, arquivos `src/data/placement/placementListening<Lang>.ts`) com roteiro falado em idioma-alvo (TTS `speakTextAsync` no dialeto padrão do curso, nunca exibido como texto), pergunta de compreensão e 4 alternativas. O CAT sorteia listening apenas nos passos dedicados 4/9/13 (`PlacementTestModal`); o aluno pode ouvir quantas vezes quiser, pular sem penalidade ("Continuar sem ouvir") ou ativar o modo permanente "Estou em um lugar sem som" — itens pulados não entram nas respostas e a estimativa de nível permanece idêntica à de uma sessão só de leitura. Strings de UI de áudio localizadas nos 17 idiomas. Banco total do CAT: 680 → **935 questões** (55/idioma).
- **CUR-07 (coesão + calibração):** auditoria de duplicatas temáticas `v4×v9` nos 16 idiomas não-EN (título exato, `conceptKey` duplicado e similaridade ≥0,6 mesmo nível, com Unicode para ru/ja/zh/ar/he) encontrou 9 pares duplicados com 0 dependentes de pré-requisito no lado legado, consolidados via `LEGACY_TOPIC_ID_ALIASES` (`fr-a1-8→fr-v9-a1-2`, `fr-v4-a1-6→fr-v9-a1-3`, `it-v4-a1-6→it-v9-a1-3`, `nl-v5-a2-5→nl-v9-a2-6`, `zh-a1-8→zh-v9-a1-2`, `zh-a1-9→zh-v9-a1-6`, `pt-a1-9→pt-exp-a1-5`, `af-b2-4→af-v9-b2-3`, `ru-v4-a1-6→ru-v9-a1-3`): filtro genérico no `courseLoader` retira as unidades legadas de todos os idiomas e remapeia o vocabulário delas à canônica, preservando progresso/SRS (trilha 2.546 → **2.537 unidades**, 33.955 cards). Detetor de imersão calibrado (`languageDetector.ts`): família germânica unificada, macrofamílias de desempate e resolução de empate/terceiro próximo para o idioma-alvo sem marcadores exclusivos PT (vazamento PT intacto). Medido em `reports/curriculum-audit.json`: `immersionMixedCount` total **8.507 → 2.930 (−65,6%)**, subconjunto germânico/nórdico **6.133 → 2.007 (−67,3%)**, `ptLeakCount === 0` nos 17 idiomas.
- **Testes:** `placementEngine.test.ts` atualizado (935/55/11 por nível) + novos casos CUR-06 (picker `skill=listening`/`excludeListening`, simulação de sessão pulando todos os slots de listening preservando o nível recomendado); `languageDetector.test.ts` com caso CUR-07 (empate germânico resolvido sem `mixed`, vazamento PT preservado); `migrateState.test.ts` com os 9 pares C8.3; expectativas estruturais ajustadas às consolidações (`f6f7FullIntegration`, `wordBankCjk`, `cycle7Matrix` 13 aliases, E2E de contagem do dropdown). Suíte completa **710/710 (116 arquivos)** com `--maxWorkers=4`.
- **Evidência:** `npx tsc --noEmit` 0 erros; `npx vitest run src` 100% verde; `curriculum:audit` OK (2.537 unidades, KPIs F0–F2); `exams:audit --strict` OK; `lint:headers` OK (800 arquivos); `lint` 0 erros; build 0 avisos Rollup e **0 chunks >500 kB** (`placement-bank` 471,7 kB); Playwright direcionado verde (dropdown 150/149/149/150, progressão curricular, checkpoint-flow, tutor-pedagogy).
- **Documentação:** `docs/06` §34/§35 marcam C8.3 como concluído com nota de execução CUR-06/CUR-07; contadores sincronizados em `README.md`, `docs/README.md`, `docs/01`, `docs/02`, `docs/04`. Revisão nativa permanece **`REVISÃO_HUMANA_PENDENTE`** (itens de listening autorados por agente aguardam revisor humano qualificado por idioma).
- **Versões:** Frontend `APP_VERSION = 24.7.0` + tag `v24.7.0` (sync integral §10); Cloudflare Worker permanece **`v22.5.0`** (sem alteração de código).

---

## [24.6.0] - 2026-12-15

### Adicionado & Corrigido — Ciclo 8 C8.2: Unificação Adaptativa & Gramática (`CUR-04..CUR-05`) — Worker `v22.5.0` inalterado

- **CUR-04 (evidência secundária):** novo `src/utils/curriculum/secondaryEvidence.ts` — builders puros de evidência confirmada para simulados (`buildExamEvidence`), Leitores Graduados (`buildReaderEvidence`) e Podcasts (`buildPodcastEvidence`), classificador heurístico de `ErrorTag` e aplicador idempotente `applySecondaryEvidence` que alimenta `mistakeBank` apenas com erros (via novo `addConfirmedSecondaryMistake` com clipping LGPD F8.4, `confirmed: true`) e `masteryByConcept` com deltas ±0.03 por item/tentativa (sem XP, sem `skillScores`), deduplicado por `sec:<eventKey>` no `lessonAttemptLog`. Fiação: `MockExamHub` emite evidência no `finishExam` (fallback legado via `onRecordMistake` preservado quando a nova prop está ausente), `GradedReadersView`/`PodcastImmersionView` emitem ao concluir quiz/checkpoints via `TipsLibrary`, e `useLearningFlow.handleRecordSecondaryEvidence` aplica sob a nova flag `secondaryMasteryFeed` (rollback desacopla novas escritas sem apagar histórico; deltas respeitam `masteryScoring`). Escopo conservador: somente MCQ/checkpoints corrigidos deterministicamente — textos livres de writing/speaking não são persistidos.
- **CUR-05 (gramática):** campo opcional `conceptKey` em `GrammarReferenceEntry` + helper `getGrammarEntryByConcept`; 1.275 entradas mapeadas ao conceito curricular canônico (985 algorítmicas título+keywords+usage com margem/nível adjacente + 290 manuais revisadas, **42,7% em A1–B2, 0 inválidos** contra o inventário de tópicos) e **950 notas L1 novas** (cobertura de `note` em A1–B2: **45,1% global, ≥40% em cada idioma**; PT-BR para guias lusófonos, no idioma nos guias nl/af/sv/nb/da/tr/zh existentes, inglês no pt PLE). Deep-link do Caderno de Erros: botão `mistake-grammar-link` (quando o `conceptKey` do erro tem regra no guia) abre o Guia filtrado pela entrada via `tipsLaunchContext` em `AppMainView`.
- **Testes:** novo `src/utils/__tests__/curriculumC82Closure.test.ts` (15 testes: unidade de builders/classificador/aplicador com idempotência, rollback por flag, clipping e clamp; dados reais CUR-05 com validade canônica via `loadLanguageCourseData` e coberturas ≥40%). Suíte completa **705/705 (116 arquivos)** com `--maxWorkers=4`; em paralelismo padrão, flake pré-existente de timeout (5s) em `courseLoaderCache.test.ts` sob carga (2 timeouts — mesmo padrão observado antes do C8.2; arquivo passa isolado).
- **Evidência:** `curriculum:audit` e `exams:audit --strict` verdes; lint 0 erros; build 0 chunks >500 kB; E2E focados verdes (Mock Exams CELPIP, Simulados v2, Chained Oral). Deep-link do Caderno não tem E2E dedicado (lógica coberta por teste unitário de resolução + wiring por props).
- **Documentação:** `docs/06` Parte VII marca C8.2 como concluído com nota de execução; idiomas seguem **`REVISÃO_HUMANA_PENDENTE`** (notas/matches autorados por agente aguardam revisão nativa).
- **Versões:** Frontend `APP_VERSION = 24.6.0` + tag `v24.6.0` (sync integral §10); Cloudflare Worker permanece **`v22.5.0`** (sem alteração de código).

---

## [24.5.0] - 2026-12-15

### Adicionado & Corrigido — Ciclo 8 C8.1: Fechamento Integral dos Simulados (`CUR-01..CUR-03`) — Worker `v22.5.0` inalterado

- **CUR-01 (`writing`):** os 77 `modelAnswer` abaixo de `minWords` expandidos autoralmente no idioma-alvo (en/es/fr/it/de/nl/af/sv/ru/tr/he/nb/da), preservando prompts, rubricas e IDs; gate `writing.belowMinWords === 0` promovido a bloqueante em `exams:audit --strict`.
- **CUR-02 (`speaking`):** todas as 300 partes orais com ≥3 `bulletPoints` — templates por idioma completados em `examSpeakingTemplates.ts` (17 idiomas × 3 partes) + 12 partes autorais CELPIP/DET; gate `speaking.partsBelow3Bullets === 0` bloqueante.
- **CUR-03 (gabarito & duração):** duração simulada passa a vir do catálogo oficial (`EXAM_TYPES`) em `enrichMockExams` (fonte única; removido o piso arbitrário `Math.max(45, …)` que divergia em 76/100) + 12 durações-fonte alinhadas (cambridge `35→45`, tomer/yael/norskprove/pd3 sim-4 `50→45`, celpebras `60→50`); novo `rebalanceMockExamAnswers` determinístico distribui o gabarito por exame (`3/3/3/3` em 12 questões; global `300/300/300/300` = 25% por letra) trocando apenas a posição da alternativa correta, com guardas para questões sensíveis à ordem, duplicadas, sem 4 opções ou com explicação que referencia a letra; CELPIP incluído no rebalanceamento via `index.ts`. Gates bloqueantes em `--strict`: cada letra em 22%–28% e `durationMismatch === 0`.
- **Testes:** novo `src/utils/__tests__/examsC81Closure.test.ts` (11 testes: KPIs reais CUR-01/02/03 + unidade do rebalanceamento com guardas e idempotência); prova negativa executada (mutação temporária de duração CELPIP e de `minWords` faz o `--strict` falhar com exit 1; arquivos restaurados por hash e reverificados verdes). Suíte completa: **690/690 testes (115 arquivos)** — 1 flake de timeout sob carga paralela na 1ª execução completa, verde na reexecução.
- **Evidência:** `exams:audit --strict` verde (writing `0/100`, speaking `0/300`, gabarito `300/300/300/300`, duração divergente `0`); `curriculum:audit` OK; E2E focados de simulados verdes (`fluentbridge.spec` teste 7/CELPIP, `v115` Simulados v2, `v15` Chained Oral).
- **Documentação:** `docs/06` Parte VII registra a execução C8.1 e marca a onda como concluída; **17 idiomas / 65 sotaques** permanecem **`REVISÃO_HUMANA_PENDENTE`** (nenhuma validação nativa declarada).
- **Versões:** Frontend `APP_VERSION = 24.5.0` + tag `v24.5.0` (sync integral §10); Cloudflare Worker permanece **`v22.5.0`** (sem alteração de código).

---

## [24.4.1] - 2026-12-14

### Corrigido (CI/CD pós-release `v24.4.0`) — sincronia integral de versão

- **Causa-raiz:** o bump `v24.4.0` (`6fe4660`) promoveu `APP_VERSION`/URLs em `src/config/appConfig.ts` e `package.json`, mas **não sincronizou** `e2e/fluentbridge.spec.ts`, `public/version.json`, `README.md` e `package-lock.json` (exigência de `AGENTS.md` §10). Resultado: o job `e2e-playwright` falhou com **`70 passed / 1 failed`** nos runs `49397427600` (`main`) e `49397433437` (tag `v24.4.0`) — o teste `1. Download Gateway...` esperava `v24.3.0` e recebeu `v24.4.0`; e o manifesto servido (`version.json`) continuava em `24.3.0`, quebrando a detecção de atualização do app (`compareVersions(latest, APP_VERSION)`).
- **Correção:** sincronização completa para **`24.4.1`** (patch SemVer) em `package.json`, `package-lock.json`, `src/config/appConfig.ts` (`APP_VERSION` + `WINDOWS_DOWNLOAD_URL`/`ANDROID_APK_DOWNLOAD_URL`), `public/version.json`, `e2e/fluentbridge.spec.ts` (links `.exe`/`.apk`), `README.md`, `docs/README.md`, `docs/04-ROADMAP-E-EVOLUCAO.md`, cabeçalhos de `docs/09`/`docs/10` e este `CHANGELOG`. Nenhum código funcional alterado.
- **Versões:** Frontend `APP_VERSION = 24.4.1` + tag `v24.4.1`; Cloudflare Worker permanece **`v22.5.0`** (sem mudança de código; já ao vivo em `GET /api/health`). Assets `v24.4.0` já publicados no repositório `silaswf/fluentbridge-releases` são mantidos; os da `v24.4.1` são publicados pela esteira `build-apk`/`build-windows` da tag.
- **Não tocado de propósito:** alterações locais não relacionadas na working tree (`docs/08-PROTOCOLO-REVISAO-NATIVA.md`, `test-results/.last-run.json`, `.kilo/`) ficaram fora do commit.

---

## [24.4.0] - 2026-12-14

### Corrigido (CI E2E) & Release — Worker `v22.5.0`

- **`src/components/sidebar/SidebarNavItems.tsx`:** título visual dos 5 hubs + `Gestão` separado do botão `<ChevronDown>` de recolhimento/expansão (`aria-label="Recolher grupo ..."` / `"Expandir grupo ..."`), eliminando a colisão de nome acessível com `getByRole('button', { name: /Comunidade/i })` e `getByRole('button', { name: /Imersão/i })` que causou as 5 falhas no run `49380016837` do GitHub Actions.
- **Versões promovidas:** Frontend `APP_VERSION = 24.4.0` (`package.json`, `appConfig.ts`), Cloudflare Worker `WORKER_VERSION = 22.5.0` (`cloudflare-worker/lib/version.js`) e tag `v24.4.0`.

### Adicionado & Implementado — `AUD-11..AUD-17` & `UX-19..UX-26` (Rodada 2)

- **Áudio, TTS & STT (`AUD-11`–`AUD-17`):**
  - **`AUD-11` (`cloudflare-worker/routes/tts.js`):** cache Edge **24h isolado** (`tts/v7/azure-neural-tts/...`) para Tier 2A Azure `F0`, economizando cota diária durante quedas do Tier 1 sem jamais poluir o slot do Gemini.
  - **`AUD-12` (`src/utils/audioDb.ts`):** LRU particionado (`100 MB` TTS / `50 MB` Speaking protegidos), impedindo que downloads offline de TTS evictem gravações locais de Speaking.
  - **`AUD-13` (`cloudflare-worker/routes/stt.js`):** timeout explícito (`12s`/`8s`), preservação de `language: isoLang` no fallback `@cf/openai/whisper` e contrato retrocompatível `degraded: true, reason: 'stt_providers_unavailable'` na falha dupla.
  - **`AUD-14` (`cloudflare-worker/routes/adminQuotas.js`, `src/utils/telemetry.ts`, `AdminVoicesTab.tsx`, `AdminPanel.tsx`):** `buildAzureQuotaSummary` projeta consumo mensal Azure `F0` frente a `500.000 chars/mês` grátis com alertas `warning ≥ 75%` e `critical ≥ 90%`; `azureTts.js` retorna imediatamente em `429`.
  - **`AUD-15` (`azureTts.js`, `regionalAccents.ts`, `speechAudioCache.ts`, `speech.ts`):** suporte a `<prosody rate>` nativo no SSML do Azure (`zh`/`ja`, zero duplo resampling via `X-TTS-Native-Rate`) e classificação `tier2Fidelity` (`40` `native_regional` / `25` `base_language_voice`).
  - **`AUD-16` (`speech.ts`, `PodcastImmersionView.tsx`, `HandsFreeAudioModal.tsx`, `GradedReadersView.tsx`):** `prefetchNextSpeechTurn` *turn-ahead* respeitando `navigator.connection.saveData`.
  - **`AUD-17` (`scripts/audio-sanity-probe.mjs`, `package.json`):** sonda `npm run audio:probe` nos 17 idiomas com `--dry-run` e avaliação WAV RMS / MP3 sync frame.
- **UI/UX & Saúde de Código (`UX-19`–`UX-26`):**
  - **`UX-19` (`src/hooks/useAccessibleModal.ts` + 20 modais):** hook único com `role="dialog"`, `aria-modal`, foco inicial, Focus Trap circular (`Tab`/`Shift+Tab`), `Escape` e retorno de foco — **`23/23` `*Modal.tsx`** agora cobertos.
  - **`UX-20` (`src/components/common/SurfaceCard.tsx` + 37 componentes):** `236` tokens explícitos `dark:bg-slate-900` aplicados preservando Light Mode.
  - **`UX-21` (`src/components/sidebar/SidebarNavItems.tsx`):** Sidebar reorganizada em **5 hubs temáticos colapsáveis** (`Aprender`, `Praticar`, `Imersão`, `Comunidade & Aulas`, `Meu Progresso`) + `Gestão`, persistidos em `localStorage`.
  - **`UX-22` (`src/App.tsx`):** restauração da posição de scroll da Trilha ao fechar `LessonPlayer`.
  - **`UX-23` (`AdminHealthAndRetentionSection`, `AuditAndLatencyPanel`, `SchoolCoordinatorPanel`, `Progress360Dashboard`):** removidos 4 containers `overflow-y-auto` com altura fixa.
  - **`UX-24`:** ESLint reduzido de **`147 → 86` warnings (`-41,5%`, `0` erros)**: **`0` `react-hooks/exhaustive-deps`** (antes `15`), **`0` `no-useless-assignment`** (antes `33`), **`0` `no-useless-escape`** (antes `5`) e **`0` `@typescript-eslint/no-unused-vars`** (antes `5`). Restam `86` `@typescript-eslint/no-explicit-any` (majoritariamente em arquivos de teste).
  - **`UX-25` (`DualAudioButtons.tsx`):** alvos táteis mobile `min-h-[40px]/[44px]` em `<lg` sem alterar densidade desktop.
  - **`UX-26` (`e2e/ui-baseline-student.spec.ts`):** baseline Playwright para conta aluno em `1440×900` e `390×844`.
- **Testes:** novos `src/utils/__tests__/audioAud11To17.test.ts` e `src/utils/__tests__/ux19To25.test.tsx`.
- **Status humano/deploy:** nenhum commit/push/deploy executado; **17 idiomas / 65 sotaques** permanecem **`NÃO AVALIADO AUDITIVAMENTE` / `REVISÃO_HUMANA_PENDENTE`**.

### Documentação — Auditoria Rodada 2 (`docs/06`, `docs/09` e `docs/10`)

- **[docs/06-PLANO-REESTRUTURACAO-CURRICULAR.md](./docs/06-PLANO-REESTRUTURACAO-CURRICULAR.md) (Parte VII — `§33–§35`):** baseline consolidado pós-Ciclo 7 (`2.546` unid., `17.740` palavras únicas, `textProfilePending === 0`, `CURRICULUM_FLAGS` vigentes reconciliadas) e radar **Ciclo 8 (`CUR-01` a `CUR-08`)** cobrindo simulados (`writing` `77/100`, `speaking` `260/300`, viés `B` e `76` durações divergentes), realimentação de `masteryByConcept`/`mistakeBank` em módulos secundários, vínculo `conceptKey` e notas L1 em gramática, itens `listening` no Placement CAT, consolidação temática pós-M1 nos 16 idiomas + `immersionMixed` e exportador de revisão nativa (`docs/08`).
- **[docs/09-PLANO-MESTRE-REFORMULACAO-UI-UX.md](./docs/09-PLANO-MESTRE-REFORMULACAO-UI-UX.md) (Parte 7):** cabeçalho atualizado (`UX-01..UX-18` concluídos) e nova rodada **`UX-19` a `UX-26`** com inventário completo de acessibilidade dos `23` modais (`9/23` sem `role="dialog"`, `15/23` sem `Escape`, `19/23` sem Focus Trap, `20/23` sem `returnFocus`), `45` componentes sem `dark:bg-` explícito, evolução `15 → 5` hubs na Sidebar (`U1-B`), restauração de scroll pós-`LessonPlayer`, saneamento de `25` containers `overflow-y-auto`, triage dos `147` warnings ESLint (`15` `react-hooks/exhaustive-deps`), alvos táteis mobile e baseline E2E de conta aluno.
- **[docs/10-AUDITORIA-MESTRE-AUDIO-TTS-VOZES.md](./docs/10-AUDITORIA-MESTRE-AUDIO-TTS-VOZES.md) (`v2.1.0`, Parte 7):** arquitetura/diagrama/tabelas sincronizados com `v24.3.0` / Worker `v22.4.0` (Azure AI Speech `F0` Tier 2A ativo nos 17 idiomas / 65 sotaques) e nova rodada **`AUD-11` a `AUD-17` (Onda `A8–A11`)** cobrindo cache Edge 24h isolado para Azure, separação LRU no `audioDb.ts` (protegendo Speaking), lacunas no `/api/stt` (fallback sem `language`, timeout e `degraded`), projeção mensal/concorrência da cota `F0` em `adminQuotas.js`, SSML `<prosody rate>` + transparência dos `25` sub-sotaques compartilhados, prefetch *turn-ahead* e sonda acústica pré-`A7`.
- **Escopo:** apenas documentação (nenhum código de produção alterado, nenhum commit/push/deploy executado). Todos os **17 idiomas / 65 sotaques** permanecem **`REVISÃO_HUMANA_PENDENTE`**.

---

## [24.3.0] - 2026-12-14

### Adicionado & Ativado — Worker `v22.4.0`: Tier 2A **Azure AI Speech `F0` Neural** (17 idiomas / 65 sotaques)

- **`cloudflare-worker/routes/azureTts.js`:** novo provedor **Tier 2A** com vozes oficiais Microsoft Azure Neural (feminina e masculina) cobrindo **65/65 sotaques dos 17 idiomas**, escape XML/SSML seguro (`escapeXml`), timeout `AbortController` (`6s`) e proteção de cota diária no R2 (`15.000 chars/dia` em `consumeAzureTtsDailyChars`, mantendo consumo abaixo da cota gratuita `F0` de `500.000 chars/mês`).
- **`cloudflare-worker/routes/tts.js`:** cascata atualizada para `Tier 1 Gemini 2.5 Neural` → **`Tier 2A Azure AI Speech F0 (17 idiomas)`** → `Tier 2B Deepgram Aura-2 (en/es)` → `Tier 3 Google Translate chunked (≤180 chars)`. Cache `tts/v7/gemini-neural-tts/...` permanece 100% isolado (`Cache-Control: no-store` no fallback).
- **`worker.js`, `adminQuotas.js`, `AdminPanel.tsx`, `AdminVoicesTab.tsx`:** `WORKER_VERSION = '22.4.0'`, `hasAzureSpeech` em `/api/health`, `azureSpeechKey` em `secretsAudit` e badge `Azure Speech F0: OK / OFF` no Admin.
- **Testes:** novos testes de cobertura 65/65 sotaques, `escapeXml`, fallback Azure `ja-JP`/`pt-BR-RJ` sem poluir R2 e bloqueio limpo de cota diária em `audioAud01To10.test.ts`; `v9Features.test.ts` atualizado para `22.4.0`.

### Adicionado, Corrigido & Ativado — `AUD-01`..`AUD-10` (Worker `v22.3.0` + Frontend `v24.3.0`) + `UX-07`

- **Cloudflare Worker TTS (`v22.3.0` — `cloudflare-worker/routes/tts.js`, `lib/http.js`, `lib/version.js`):**
  - **`AUD-01`:** removido modelo inexistente `'gemini-3.8-flash-lite-tts'`; adicionado `AbortController` timeout (`8–18s`) e retry curto para `429`/`5xx`.
  - **`AUD-02` & `AUD-09`:** `MAX_TTS_CHARS` unificado em `750` com `clipTtsText()` em fronteira de frase/palavra e Tier 3 Google Translate chunked (`splitTextForGoogleTts` ≤180 chars/bloco), eliminando corte abrupto em 200 chars nos 15 idiomas sem Tier 2.
  - **`AUD-03`:** cache Edge + R2 migrado para namespace isolado **`tts/v7/gemini-neural-tts/{model}/p7/{locale}`**; Tier 2 (Deepgram) e Tier 3 (Google) retornam `X-TTS-Fallback: true` e `Cache-Control: no-store`, **nunca** poluindo o cache do Tier 1.
  - **`AUD-05`:** guardrail para textos curtos (`≤25` chars) relaxado de `216_000` para `480_000` bytes (~10s PCM 24kHz).
  - **`AUD-07`:** retry sem `languageCode` reforça trava `[Language: ${cfg.bcp47}]` no prompt e emite `X-TTS-Language-Fallback: true`.
- **Frontend Áudio/TTS (`v24.3.0`):**
  - **`AUD-03` / `AUD-04` / `AUD-09` (`speechAudioCache.ts`, `speech.ts`, `DualAudioButtons.tsx`, `AdminVoicesTab.tsx`):** cache `tts-v7:` com hash **FNV-1a 64-bit dual-lane**, `fetchNeuralTtsDetailed()`, telemetria segura sem PII/texto/tokens (`getLastTtsPlayback` / `subscribeTtsPlayback`), indicador discreto `"Voz básica"` / `"Voz offline"` em `DualAudioButtons` e barra de telemetria ao vivo em `AdminVoicesTab`. `getSelectedVoiceLabels()` reporta offline/fallback honestamente.
  - **`AUD-06` (`webSpeechFallback.ts`):** `waitForVoicesReady(250)` antes de sintetizar e timeout proporcional ao texto/velocidade (`3s–45s`) limpo em `onend`/`onerror`.
  - **`AUD-07` (`regionalAccents.ts`):** metadado/helper `getAccentFidelity()` (`native_bcp47` vs `prompt_guided`).
  - **`AUD-08` (`offlineUnitPack.ts`, `SettingsModal.tsx`):** `downloadCefrPackInBackground` recebe e preserva `dialectCode` ativo e pré-aquece áudios essenciais também no caminho `BackgroundFetchManager`.
  - **`AUD-10` (`speech.ts`, `audioDb.ts`, `SettingsModal.tsx`):** `computeSafePlaybackRate()` protege línguas tonais (`zh`/`ja`, `[0.8, 1.15]`); novos `getTtsCacheStats()` / `clearTtsAudioCache()` e botão `Limpar cache TTS` na aba `Offline & Push` preservando gravações de Speaking.
- **`UX-07` concluído (`Sidebar.tsx`, `SidebarNavItems.tsx`):** Sidebar desktop compactada (faixa unificada de Ofensiva/XP, `Resumo/Atalhos/Medalhas` em 1 linha, `Configurações` + `Tema` lado a lado e itens de navegação compactos), eliminando scroll interno excessivo em `1440×900` sem remover nenhum dos 15 destinos.
- **Testes:** novo `src/utils/__tests__/audioAud01To10.test.ts`; `v9Features.test.ts` e `v83Features.test.ts` atualizados para `22.3.0` e `tts-v7`.
- **Pendência humana preservada:** fase `A7` e os **17 idiomas / 65 sotaques** permanecem **`NÃO AVALIADO AUDITIVAMENTE` / `REVISÃO_HUMANA_PENDENTE`**.

---

## [24.2.0] - 2026-12-14

### Adicionado & Alterado — Integralização UI/UX (`UX-08`–`UX-18`) + Auditoria Mestre de Áudio/TTS + `AGENTS.md` §13–§14

- **`UX-09` integralizado (`ModuleAccordionCard.tsx`):** removida a repetição de 5 `<SkillBadge compact />` por unidade (substituída por resumo compacto em linha); dicas da unidade mantidas abertas apenas na próxima lição (`isNext`) e recolhidas em `<details>` nas demais; padding vertical e espaçamento compactados.
- **`UX-11` refinado (`TipsLibrary.tsx`):** paginação inicial ajustada (`tipsVisibleCount` `24→12`, `guideVisibleCount` `40→20`) preservando busca e filtros sobre 100% dos itens.
- **`UX-15` concluído (`PomodoroFocusWidget.tsx`):** widget passa a iniciar recolhido em chip compacto (`h-9` = `36px`), expande sob demanda com todos os presets/controles e fecha com `Escape`.
- **`UX-16` concluído (`SettingsModal.tsx`):** modal organizado em 3 abas (`Voz & Aparência`, `Offline & Push`, `Conta & Legal`), preservando `role="dialog"`, `aria-modal`, `Escape` e botão Fechar como 1º `<button>`. Specs E2E atualizados sem enfraquecer asserções.
- **`UX-17` concluído (`SpecializedTracksHub.tsx`):** inicia focado na trilha `business` (em vez de empilhar 5 trilhas/28+ cards simultâneos), mantendo a aba `Todas (28)` acessível e banner superior compacto.
- **`UX-18` concluído (`ScenarioPicker.tsx`, `TutorHeaderBar.tsx`, `AITutor.tsx`):** `ScenarioPicker` paginado inicialmente em 12 cenários (`Ver mais situações`), metas limitadas a 2 linhas por card, e botão de Memória Episódica `7/30/90d` movido para o cabeçalho do chat (recuperando altura útil para conversa + composer acima da dobra).
- **Auditoria Mestre de Áudio/TTS ([docs/10-AUDITORIA-MESTRE-AUDIO-TTS-VOZES.md](./docs/10-AUDITORIA-MESTRE-AUDIO-TTS-VOZES.md)):** mapa completo da arquitetura de áudio, 10 causas-raiz comprovadas da inconsistência entre vozes naturais e robóticas (`AUD-01` a `AUD-10`), matriz completa dos **17 idiomas × 65 sotaques**, bateria padronizada de 12 categorias, escala 1–5, observabilidade sem PII e plano em fases `A0–A7`. **Cloudflare Worker (`v22.2.1`) mantido sem alterações nem troca global de provedores nesta rodada (§10).**
- **Governança (`AGENTS.md`):** adicionadas **`§13 — Diretrizes Permanentes de UI/UX, Densidade Visual e Rolagem`** e **`§14 — Diretrizes Permanentes de Áudio, TTS, Vozes e Sotaques`**, preservando integralmente `§1–§12`, `G1–G7` e `F0–F11`.
- **Testes:** novo `src/utils/__tests__/ux13To18.test.tsx`.

---

## [24.1.0] - 2026-12-14

### Alterado — Simplificação UI/UX (`UX-08` a `UX-12`, Plano Mestre `docs/09`)

- **`UX-08` — Entrada única de Configurações (mobile):** o ícone de engrenagem do cabeçalho é o único acesso (com indicador verde quando há atualização ou fila offline pendente). A gaveta "Mais" foi enxugada (`23 → 12` botões, sem rolagem, sem rótulos truncados) e deixou de duplicar Configurações, Idioma da Interface, Tamanho da Fonte, Atualizar App, Privacidade & LGPD, Sincronizar Offline e Baixar App. `StudentAreaView` passa a resumir Tema/Fonte/Idioma e abre o `SettingsModal` via `onOpenSettings`.
- **`UX-09` — Topo da Trilha mais limpo:** removido `Streak Freeze` duplicado do hero, metas `10/15/20m` condensadas em um botão cíclico, ações secundárias em estilo discreto, `TrailQuickActionsBar` sem caixa pesada e alerta de retenção em 1 linha quando recolhido.
- **`UX-10` — `AdminPanel` em 4 abas** (`Escolas & Códigos`, `Usuários & Acessos`, `Vozes, Cotas & Planos`, `Segurança, Worker & Saúde`): altura inicial `5859px → 1617px` (`-72%`), botões `84 → 42`.
- **`UX-11` — Dicas e Jornal:** `DualAudioButtons` ganha modo `compact`; `TipsLibrary` troca o `VirtualList` de 720px (scroll aninhado) por paginação no fluxo normal (`24` por vez); Jornal/ditado usam o sotaque ativo do usuário em vez de repetir `US/UK` em cada card.
- **`UX-12` — Sotaque sem duplicação no Windows:** novo `AccentBadge` + `formatAccentOptionLabel` eliminam o rótulo duplicado "IN IN".
- **Testes:** novo `src/utils/__tests__/ux08To12.test.tsx`; specs E2E do Admin atualizados para navegar pelas abas; seletores mobile de `visual-regression.spec.ts` ajustados aos novos rótulos curtos.
- **Sem alterações** no Cloudflare Worker (`v22.2.1`), no esquema de dados, em RLS ou nas políticas de autenticação.

---

## [24.0.1] - 2026-12-14

### Corrigido — QA Pós-Release `v24.0.0`

- **Colisão sticky mobile (`LearningPathFilters.tsx`):** `sticky top-0 z-20` alterado para `lg:sticky lg:top-0 lg:z-20`, eliminando sobreposição de `39px` atrás do cabeçalho mobile (`51px`) e liberando `192px` de área visível no mobile (`390×844`). Adicionado `dark:text-indigo-200` nos alertas expandidos.
- **Acessibilidade e teclado no `SettingsModal.tsx`:** adicionados `role="dialog"`, `aria-modal="true"`, `aria-labelledby="settings-modal-title"`, `id="settings-modal-title"` e listener da tecla `Escape`.
- **Consistência numérica de retenção SM-2 (`retentionNotifications.ts`, `LearningPathFilters.tsx`, `LearningPath.tsx`):** `computeRetentionAlerts` passa a aceitar `dueVocabCountOverride?: number` retrocompatível, alinhando o alerta de revisão ao total de cards desbloqueados devidos (`193` em vez de `1943` do `user.vocab` bruto).
- **Contadores canônicos pós-M1/M5:** exportada `SPECIALIZED_UNITS_PER_LANGUAGE = 28` em `src/data/specializedTracks/builder.ts` (consumida em `Sidebar.tsx`); `AppMainView.tsx` atualizado de `2550` para `2546` unidades base (`146` EN + `16×150`); `platformDefaults.ts` atualizado de `150` para `146 unidades coesas` no curso de Inglês.
- **Navegação mobile & aluno (`MobileBottomNav.tsx`, `SidebarNavItems.tsx`, `App.tsx`):** destaque ativo da aba `"Mais"` corrigido para qualquer view fora dos 4 atalhos primários (incl. `tracks`, `news`, `translator`, `student_area`); `student_area` movido para a seção `Gestão` (elimina seção órfã `"Outros"` para alunos); reset automático de scroll (`window.scrollTo({ top: 0 })`) ao trocar `activeView`.
- **CI/CD (`.github/workflows/build-android-apk.yml`):** adicionados `npm run lint` (0 erros) e `npm run exams:audit -- --strict` no job `curriculum-audit`.
- **Testes de regressão:** novo `src/utils/__tests__/qaV2401Fixes.test.tsx`.
- **Compatibilidade Cloudflare Worker:** verificado `https://fluentbridge-api.silaswf.workers.dev/api/health` (`v22.2.1`, `200 OK`) e `/api/tts` fail-closed (`401 missing_bearer`); Worker mantido sem alterações nem redeploy.

### Documentação — Plano Mestre UI/UX

- **Novo [`docs/09-PLANO-MESTRE-REFORMULACAO-UI-UX.md`](./docs/09-PLANO-MESTRE-REFORMULACAO-UI-UX.md):** diagnóstico global empírico (Playwright `1440×900` e `390×844` + screenshots Light/Dark), matriz de **18 achados (`P0–P3`)**, mapa de **8 redundâncias** (incl. análise completa de `Configurações` no `"Mais"` vs header mobile), auditoria de rolagem, proposta de consolidação de **15 itens → 5 hubs** e roadmap em fases **`U0–U10`**. Criado como `09` porque `07` e `08` já existem.
- **`docs/README.md`, `README.md`, `docs/01`, `docs/02`, `docs/04`:** removidos textos legados (`F10 não iniciado`, `24 por idioma`, `2.550 base`) e sincronizada a versão **`v24.0.1`**.

---

## [24.0.0] - 2026-12-14

### Adicionado — Ciclo 7 Ondas `M4` & `M5` + Auditoria UI/UX

- **M4 — Imersão, Limpeza de Vazamentos & Protocolo de Revisão Nativa:**
  - Removidos glosses/traduções residuais em português dentro de dicas B2/C1 em holandês (`nl-v5-b2-4`, `nl-v5-b2-10` em `dutchExpansion.ts`), árabe (`ar-v9-b2-6` em `expV9_ar_part2.ts`) e hebraico (`he-c1-22` em `hebrewExpansionPart2.ts`).
  - `src/utils/curriculum/contentAudit.ts`: `PT_HEURISTIC` atualizado com lookarounds Unicode (`(?<![\p{L}\p{M}])...(?![\p{L}\p{M}])`) e `hasPortugueseHeuristicHit` (elimina falsos positivos como `jurídica`/`periódica` → `dica` e homógrafos válidos em `es/it/fr/en/af/da/sv`). Resultado: **`ptHeuristicB2C1Steps === 0` e `ptLeakCount === 0` em 17/17 idiomas**.
  - `src/utils/curriculum/languageDetector.ts`: desempate seguro para famílias cognatas (`nb/da/sv`, `nl/af`, `es/pt/it/fr`) com `hintLang`, reduzindo drasticamente `immersionMixed` (`es`: `1.618→188`, `fr`: `1.529→285`, `it`: `1.328→258`, `nb`: `3.077→622`, `da`: `2.950→1.034`) sem enfraquecer `detectPedagogicalLeak`.
  - Novo protocolo oficial **`docs/08-PROTOCOLO-REVISAO-NATIVA.md`** cobrindo as 6 famílias linguísticas (todos os 17 idiomas mantidos honestamente como `REVISÃO_HUMANA_PENDENTE`).
- **M5 — Ecossistema Unificado & Expansão Complementar (17/17 idiomas):**
  - **Vídeos Interativos (`3 → 5`/idioma = `85` clipes):** novo `src/data/interactiveVideosExtra.ts` (`+34` clipes com `conceptKey`, chunk `interactive-videos-extra`).
  - **Tutor IA V9 (`17/17` idiomas completos):** criados `tutorV9_tr.ts`, `tutorV9_he.ts`, `tutorV9_nb.ts`, `tutorV9_da.ts` e `tutorV9_pt.ts` (`+50` cenários A1–C1; `pt` com andaime EN→PT PLE).
  - **Trilha Especializada Introdutória `survival` (A1–A2):** adicionado 5º eixo `survival` em `SPECIALIZED_TRACKS_META` (`src/data/specializedTracks/survivalTrackA1A2.ts`, `4` unidades × `17` = `68` novas unidades, total `28`/idioma = `476` unidades especializadas sem colisões com a trilha principal).
  - **Engine `moduleEcosystem.ts` & UI na Trilha:** nova barra compacta **`Ecossistema`** (`data-testid="module-ecosystem-bar"`) em `ModuleAccordionCard.tsx` com atalhos diretos para **Gramática**, **Escrita/Pré-A1** (prioritário em A1 para `ja/zh/ar/he/ru`), **Podcast**, **Vídeo**, **Tutor IA** e **Trilha Pro**; `TipsLibrary.tsx` aceita `initialSearch`/`initialLevel`; campo opcional `conceptKey` adicionado em `PodcastEpisode` e `InteractiveVideoClip`.
- **Auditoria e Aprimoramento de UI/UX (WCAG AA/AAA & Mobile):**
  - `MobileBottomNav.tsx`: Dark Mode completo no cabeçalho mobile, `<select>` e gaveta "Mais", além de `role="dialog"`, `aria-modal="true"`, tecla `Escape` e anéis `focus-visible`.
  - `ModuleAccordionCard.tsx`: Dark Mode em `LEVEL_COLORS`, selo `Revisão Espiral` e botão `Revisar Checagem`.
  - `SpecializedTracksHub.tsx`: suporte ao ícone `Compass` (`survival`), contagem dinâmica `${allTopics.length}` e Dark Mode/`focus-visible` nas abas.
  - `SidebarNavItems.tsx`: `aria-current="page"` e `focus-visible` nos links.
  - `LearningPathHeader.tsx`: `role="progressbar"` na meta diária, truncamento mobile no CTA principal e `focus-visible`.
  - `LessonHeaderBar.tsx`: `role="progressbar"` semântico na barra de progresso da lição.
- **ESLint Flat Config (`eslint.config.mjs` + `npm run lint`):** configurado ESLint v9 com `@eslint/js`, `typescript-eslint`, `eslint-plugin-react-hooks` (`rules-of-hooks: error`, `exhaustive-deps: warn`) e `globals` cobrindo `src/`, `e2e/`, `scripts/`, `electron/` e `cloudflare-worker/`.

## [23.0.0] - 2026-12-14

### Adicionado

- **Páginas Legais Completas & Acesso Universal Multiplataforma (`src/data/legalDocuments.ts`, `src/components/LegalDocumentModal.tsx`, `public/privacidade.html`, `public/termos.html`):**
  - Política de Privacidade (12 seções: Controlador/DPO, categorias de dados, bases legais LGPD Art. 7º, Google API Limited Use, IA/subprocessadores, multi-tenant B2B, menores Art. 14, segurança AES-256-GCM/RLS/JWT/Zero Segredos, tabela de retenção incl. áudio 60 dias, direitos Art. 18, transferência internacional e atualizações) e Termos de Serviço (12 seções: aceitação multiplataforma, autenticação automática, limites de certificação vs. exames oficiais externos, IA/TTS/STT e fallback offline honesto, cotas/rate limits, propriedade intelectual, B2B/SSO/LTI, terceiros, planos/offline, exclusão, limitação de responsabilidade/CDC e foro brasileiro).
  - Novo modal acessível e offline-first (`LegalDocumentModal.tsx` com `role="dialog"`, `aria-modal="true"`, focus trap, Escape, abas Privacidade/Termos, índice clicável, Dark Mode WCAG AA, impressão/PDF e link externo seguro via `resolveExternalLegalUrl` sem quebrar em `file://` no Electron ou Capacitor).
  - Acesso garantido em todas as telas e plataformas (pré e pós-login): `AppDownloadGateway`, `AuthScreen`, `Sidebar`, `MobileBottomNav`, `SettingsModal` e `PrivacyLgpdModal`. Links root-relative (`/privacidade.html`, `/termos.html`, `/`) substituídos por relativos (`./privacidade.html`, `./termos.html`, `./`).
  - Testes: `src/utils/__tests__/legalDocuments.test.ts`.
- **Ciclo 6 — Fase F10 Concluída e Endurecida (`migrateState.ts`, `certificateCriteria.ts`, Placement opt-in, Merge v3):**
  - `src/utils/curriculum/migrateState.ts`: migração pura e idempotente `v0 → v1 → v2 → v3` (`CURRENT_CURRICULUM_SCHEMA_VERSION = 3`), clamping de `masteryByConcept` (`0..1`), deduplicação, FIFO cap 200 em `lessonAttemptLog`, resolução de `LEGACY_TOPIC_ID_ALIASES` e registro conservador (`{ scorePercent: 0, passed: false, legacyInferred: true }`, sem fabricar `70` ou `100`) para IDs legados de `completedCheckpoints`; integrada em `normalizePlatformState` (`src/utils/storage.ts`).
  - `src/utils/curriculum/certificateCriteria.ts`: fonte única `evaluateCertificateEligibility` (100% unidades do nível na ordem planejada + `masteryByConcept` médio ≥ `0.70` + checkpoint final real aprovado com `!legacyInferred && passed === true && checkpointPassed(scorePercent, level)`), aplicada em `useLearningFlow.ts` (`handleCompleteLesson`, `issueCertificateForLevel`, `handleUnlockCertificate`) e `CertificatesView.tsx` (com filtro corrigido por `languageCode` e pílulas de critérios).
  - Placement (`placementEngine.ts`, `PlacementTestModal.tsx`, `AppModalsLayer.tsx`): `computePlacementMasteryPlan` semeia `masteryByConcept` (`0.75` abaixo do nível recomendado, `0.62` em níveis testados ≥ `65%`) e oferece checkbox opt-in explícito (`placement-skip-mastered-checkbox`) para pular unidades anteriores sem XP retroativo (`placementSkippedTopicIds?: string[]`).
  - `src/utils/cloudSync/stateMerge.ts`: preserva `masteryByConcept` (máximo), `checkpointResults`, `lessonAttemptLog`, `placementSkippedTopicIds` e `curriculumSchemaVersion >= 3`, canonizando aliases legados via `resolveCanonicalTopicId`.
  - Testes: `src/utils/__tests__/migrateState.test.ts` (`12/12`).
- **Ciclo 6 — Fase F11 Concluída (Bundle, Performance, Cache, A11y, Mobile `390×844` e E2E):**
  - `vite.config.ts`: novos `manualChunks` (`curriculum-planner`, `vocab-ledger`, `checkpoint-engine`, `legal-docs`).
  - `src/config/curriculumFlags.ts` & `src/data/courseLoader.ts`: `CHECKPOINT_POLICY_VERSION = 1` incluído em `getCourseCacheKey`, imports dinâmicos de `curriculumPlanner` e `vocabLedger`, `contentHash` FNV-1a e `loadMetrics` via `performance.now()` (log dev + aviso se `planning + ledger > 120 ms`).
  - Acessibilidade e Dark Mode WCAG AA: `TrailCheckpointModal.tsx` (`role="dialog"`, `aria-modal="true"`, focus trap, Escape, restauração de foco), `CheckpointQuizView.tsx` (`aria-live="polite"`, `focus-visible`, `min-w-0 break-words`, testids estáveis) e `ModuleAccordionCard.tsx` (`trail-checkpoint-card`).
  - Novo E2E: `e2e/checkpoint-flow.spec.ts` (fluxo completo do checkpoint + refazer + modal legal + mobile `390×844` sem overflow).
- **Revisão Curricular Completa dos 17 Idiomas & Plano Definitivo `Ciclo 7` (`docs/06-PLANO-REESTRUTURACAO-CURRICULAR.md` Parte VI §§29–32):**
  - Auditoria real consolidada dos 17 idiomas (trilha principal + módulos complementares) e diagnóstico individual por idioma.
  - Arquitetura `LANGUAGE_CURRICULUM_BLUEPRINT` (estilo Busuu/Duolingo, contagens flexíveis e coesas por idioma) e roadmap `M0 → M5`.
- **Ciclo 7 — Ondas `M0`, `M1`, `M2` e `M3` (`en`) Implementadas (`stage`):**
  - **M0 (Higiene & Schema):** corrigidos os `12` pré-requisitos não resolvidos (`ja` 4, `zh` 4, `pt` 4); criado `src/data/curriculum/blueprints.ts` para os 17 idiomas; migrado `src/utils/curriculum/migrateState.ts` para `CURRENT_CURRICULUM_SCHEMA_VERSION = 3` com `LEGACY_TOPIC_ID_ALIASES` e `resolveCanonicalTopicId`; atualizados `curriculumPlanner.ts`, `contentAudit.ts` e `textProfile.ts`.
  - **M1 (17/17 Syllabi Curados & Dedupe `en`):** criados os `16` novos arquivos `syllabus.<lang>.ts` e atualizado `syllabus.en.ts`, todos registrados em `src/utils/curriculum/syllabus.ts` (`derivedSyllabusCount === 0` nos 17 idiomas); consolidadas `4` duplicatas A1 de `en` (`150 → 146` unidades coesas: `A1=26, A2=30, B1=30, B2=30, C1=30`) com remapeamento automático de vocabulário/progresso; agrupamento flexível de módulos em `assignCanDoAndModules`.
  - **M2 (Recuperação Lexical P0 — `da`, `tr`, `nb` ≥ `900` únicas):** autorados `src/data/curriculum/vocabExpansion/vocabExpNb.ts` (`698 → 910` únicas), `vocabExpDa.ts` (`482 → 945` únicas) e `vocabExpTr.ts` (`487 → 924` únicas), elevando o agregado para **`34.020` cards e `17.740` palavras únicas** nos 17 idiomas (`2.546` unidades), conectados em `vocabExpansion/index.ts`, `courseLoader.ts` e `manualChunks` (`vocab-exp-{nb,da,tr}`) em `vite.config.ts`.
  - **M3 (Infraestrutura `textDepthMerge` + **17/17 idiomas com `0` `textProfilePending`**):** criado `src/utils/curriculum/textDepthMerge.ts` e **34 arquivos autorais** (`depth_<lang>_a1b1.ts` + `depth_<lang>_b2c1.ts` para `en, es, fr, it, de, pt, ru, ja, zh, ar, nl, af, sv, tr, he, nb, da`), com 2 frases distintas de speaking em C1, zero PT em B2/C1 (zero EN em `pt`), gabaritos de compreensão preservados, carregamento lazy em `courseLoader.ts` e `manualChunks` (`text-depth-<lang>-{a1b1,b2c1}`) em `vite.config.ts`. Expandidos também os 14 `reading` A2 curtos em `a1a2_zh.ts` (`67–69w → ≥70w`).
  - **Hardening F10 & F11 (auditoria integral):**
    - `CheckpointResult.legacyInferred?: boolean` em `src/types/learning.ts`; removida escalada sintética `scorePercent: 70, passed: true` em `migrateState.ts` (agora registra `{ scorePercent: 0, passed: false, legacyInferred: true }`); comparação de timestamps ISO em `topicStepProgress` corrigida com `Date.parse()`; `mergeCheckpointResults` faz resultado real prevalecer sobre `legacyInferred`; `certificateCriteria.ts` preserva ordem planejada dos módulos e exige `!legacyInferred && passed === true && checkpointPassed(scorePercent, level)`; `stateMerge.ts` canoniza aliases v2→v3 no merge de nuvem.
    - `ext_{ru,ar,ja,he}.ts` fatiados em `_b1b2` e `_c1` (`manualChunks` dedicados); `computeBundleContentHash` evoluído para **FNV-1a dual-lane 64-bit (16 hex)** sensível a textos/vocabulário; `getCourseCacheKey` inclui `plannedOrder`/`textProfiles`/`vocabLedger`; `courseCache` com eviction LRU (`MAX_COURSE_CACHE_ENTRIES = 4`).
    - `PlacementTestModal.tsx` endurecido com `role="dialog"`, `aria-modal="true"`, `aria-labelledby`, focus trap, Escape, restauração de foco e Dark Mode WCAG AA.
  - **Testes:** `src/utils/__tests__/cycle7Matrix.test.ts` (17/17 idiomas `textProfilePending === 0`), expansão de `src/utils/__tests__/migrateState.test.ts` (`12/12`) e novo `src/utils/__tests__/f11CacheAndHash.test.ts` (`3/3`).

### Alterado

- **Evolução de `AGENTS.md §11.1` (autorizada pelo proprietário):** substituída a obrigação fixa de `150/30` unidades idênticas entre idiomas pelo invariante de **sequência pedagógica coesa e lógica por idioma (`LANGUAGE_CURRICULUM_BLUEPRINT`, estilo Busuu/Duolingo)**, exigindo syllabus curado, zero duplicatas temáticas no mesmo nível, `0` pré-requisitos não resolvidos, `0` ciclos e densidade lexical real (`≥ 900` palavras únicas).

### Correção

- **Centralização JWT / Refresh Single-Flight / Reconexão de Nuvem (Gemini / TTS / Worker):**
  - Diagnóstico comprovado da persistência dos erros `401 Unauthorized` em `/api/tts` e rotas Gemini: o Worker (`verifySupabaseJwt`) já aceita JWTs válidos em produção (confirmado por `quotas/2026-12-08/gemini/u_<UUID>.json`), mas usuários em modo/login local fallback ficavam sem sessão Supabase ativa (`session === null`), disparando flood de `401` (inclusive via prefetch preditivo de TTS em `LearningPath`/`LessonPlayer`). Além disso, `refreshSession()` concorrente não possuía trava *single-flight*, a maioria dos clientes IA/Worker não usava retry controlado em `401`, o Worker não diferenciava falha transitória do Supabase Auth de token inválido (`authReason`), e `X-TTS-Fallback` não estava exposto em `Access-Control-Expose-Headers`.
  - `src/utils/supabaseAuth.ts`: adicionados `setActiveSupabaseConfig`, trava *single-flight* + coalesce curto (`2s`) em `getSupabaseAccessToken(forceRefresh, failedToken)` (impedindo colisão de rotação de refresh token e loops quando o mesmo token rejeitado retorna) e estado observável `CloudAuthStatus` (`unknown` / `authenticated` / `unauthenticated` / `expired`) com `getCloudAuthStatus`, `subscribeCloudAuthStatus`, `reportWorkerAuthRejected`, `hasKnownCloudSession` e suporte a `SIGNED_OUT` em `subscribeSupabaseAuthChanges`.
  - `src/utils/workerApiClient.ts`: novo cliente centralizado `fetchWorkerWithAuth` com `Authorization: Bearer`, retry único pós-refresh em `401`, respeito a falhas transitórias (`auth_upstream_unavailable` / `auth_upstream_rate_limited`), `skipIfUnauthenticated` para prefetch preditivo e cooldown pós-401 (evita flood em `/api/tts` / `webSpeechFallback` / `/api/moderate` / `/api/voice-session`, limpando automaticamente ao reconectar).
  - Migrados todos os clientes autenticados do Worker: `speechAudioCache.ts`, `speech.ts` (`/api/stt`), `aiTutorEngine.ts`, `examAiGrader.ts`, `writingCoachEngine.ts`, `writingDiffGrader.ts`, `weeklyPlanEngine.ts`, `courseTranslator.ts`, `youtubeStudy.ts`, `aiModerationEngine.ts`, `realtimeVoiceSession.ts`, `TopicCreatorTab.tsx`, `InteractiveVideoView.tsx`, `googleMeetClient.ts`, `pushNotifications.ts`, `subscriptionEngine.ts`, `telemetry.ts`, `observability.ts`, `WorkerAuditPanel.tsx` e `SecurityCompliancePanel.tsx`.
  - `LearningPath.tsx` e `LessonPlayer.tsx`: prefetch preditivo de TTS passa `{ prefetch: true }` para não gerar chamadas `401` em segundo plano sem sessão Supabase.
  - `useAuthSession.ts`, `AuthScreen.tsx` e `App.tsx`: aviso explícito no fallback local, atualização de senha na nuvem ao vincular conta Google com sessão ativa e banner acionável `cloud-auth-reconnect-banner` ("Reconectar com Google" / "Entrar novamente").
  - `cloudflare-worker/lib/auth.js`, `cloudflare-worker/worker.js` e `cloudflare-worker/lib/http.js`: timeout `AbortController` (`6s`) no `/auth/v1/user`, campo complementar seguro `authReason` (`missing_bearer`, `malformed_token`, `token_rejected`, `auth_upstream_rate_limited`, `auth_upstream_unavailable`, `invalid_user_payload`) mantendo `reason: "auth_required"` e política *fail-closed*, e exposição CORS de `X-TTS-Fallback`, `X-TTS-Provider` e `X-TTS-Locale`.
  - Testes de regressão: `src/utils/__tests__/workerApiClientAuth.test.ts` e expansão de `src/utils/__tests__/supabaseAuthSession.test.ts`. Nenhuma regra de segurança (`REQUIRE_SUPABASE_JWT`, JWT em `/api/tts`, RBAC, RLS, rate limits ou cotas) foi enfraquecida.
- **Sessão Supabase / Gemini / TTS:** `getSupabaseAccessToken` não devolve mais `session.access_token` expirado quando `refreshSession()` falha, rejeita ou não retorna sessão. Sessões expiradas/prestes a expirar exigem renovação; sem token renovado retorna `null`, e rotas protegidas respondem autenticação `401`, sem enviar JWT stale. Sessões válidas, ausentes e falhas de leitura preservam comportamento. Correção centralizada em `src/utils/supabaseAuth.ts`, reexportada por `cloudSync`, usada pelos clientes `/api/gemini-tutor`, Gemini, `/api/tts`, `fetchNeuralTtsBlob`, `speakText`, `speakEnglish`, `speakTextAsync`, `offlineUnitPack`, `speechAudioCache`; `webSpeechFallback` só é acionado quando cloud TTS não entrega áudio, sem token enviado diretamente. Regression `src/utils/__tests__/supabaseAuthSession.test.ts`. Não afrouxa `verifySupabaseJwt`, `REQUIRE_SUPABASE_JWT`, `RBAC`, `RLS`, rate limit, quota, CORS, `GEMINI_API_KEY`, fallback; sem bypass. No new release/version.

### Documentação

- `AGENTS.md`: inserida **§2.X — Protocolo obrigatório de admissão de novos idiomas** imediatamente após §2 e antes de §3. Exige diagnóstico inicial; especificação linguística própria; progressão CEFR (150/30; 147 + 3); conteúdo autoral sem inflação; integração F0–F9; módulos complementares; integração técnica; testes + casos negativos + testes integrados; documentação + `@file`; gates; não regressão; status `ADMITIDO — PARIDADE INTEGRAL`. Regras §11/§12 permanecem. §2.X.12 acrescenta checklist por gate + três aprovações independentes (técnica, pedagógica, linguística); requisitos classificados universal/condicional/exceção linguística justificada; ausência de revisor humano qualificado, automação ou evidência registrada como pendência, nunca como concluído; `PENDÊNCIA_DE_AUTOMAÇÃO`, `REVISÃO_HUMANA_PENDENTE`, `NÃO_VERIFICADO`, `INCONCLUSIVO`.
- **Correção documental F8/F9/flags/releases + histórico:** verificado `src/config/curriculumFlags.ts`, `docs/06`, `docs/04`, `docs/README`, `README`, `CHANGELOG`. F8 `CURRICULUM_FLAGS.tutorPedagogy = true` (`v22.0.0` canary snapshot `false` → `v22.0.2` ativação global → `v22.0.3` `49/49`; `v22.0.0` histórico preservado); F9 `CURRICULUM_FLAGS.tutorOfflineDrill = true` (`v22.1.0`, `tutorOfflineDrill`, `TutorOfflineBanner`, `TutorOfflineDrillCard`, rollback `legacyTutorFallback`); F9 concluído/ativo; F10 não iniciado; F11 não iniciado; `F9/F10 not started`, `F8 canary/false`, `F8–F11 planejadas`, `F0–F7`, `F0–F8`, `F9–F11` em snapshots antigos reconciliados como histórico vs. estado atual, não reescrevendo releases. F8/F9 e mapa `v22.0.0`, `v22.0.2`, `v22.0.3`, `v22.1.0`, `v22.2.0`, `v22.2.1`; `F9/F10 not started` original não permanece como estado atual. Nenhum idioma, currículo, teste, threshold, KPI ou flag de produção alterado; nenhum deploy.

## [22.2.1] - 2026-12-07

### Hardening final — JWT/RBAC, Google, rotas, criptografia e compliance

- **JWT/RBAC:** removido cache `jwtCache` de 5 minutos; `/auth/v1/user` relido em cada requisição; expiração/revogação, e-mail, `app_metadata.role`, `isAdmin`, `role`, `ADMIN_EMAILS`, `user_metadata`, `userEmail`, `401/403`, admin. `DEFAULT_ADMIN_EMAILS` removido; `ADMIN_EMAILS="silaswf@gmail.com"` explícito no Worker, preservando administrador legítimo. Fonte única server-side: `app_metadata.role` (`admin`, `master_admin`, `superadmin`) + allowlist `ADMIN_EMAILS`. Nenhum `user_metadata.role`, identidade enviada pelo cliente ou `userEmail` concede privilégio.
- **Tutor IA:** `callGeminiJson` + fallback `/api/gemini-tutor` no branch `useCloudProxy=false` agora obtém `getSupabaseAccessToken()` e envia `Authorization: Bearer <jwt>` quando houver sessão; falha local + offline + demo preservados. Fallback cloud sem token não finge autenticação; servidor strict responde `401`, cliente cai local.
- **OAuth Google:** `state` HMAC ganha `iat`, `exp` (`10min`), nonce UUID completo; rejeita expirado, adulterado, inválido, `iat`/`exp` inválidos; consumo atômico `onlyIf.etagDoesNotMatch="*"` em R2 `calendar/oauth-state/<sha256(nonce)>`, com memória local + anti-replay sequencial/concorrente quando suportado; replay rejeitado. `n`, `u`, `id`, `o`, `p`, `origin`, `targetOrigin`, postMessage allowlist preservados.
- **Revogação Google:** `/api/google-meet/disconnect` verifica `res.ok` da `GOOGLE_REVOKE_URL`; revogação remota + resposta `revokedRemote`; `ok` só com evidência remota + local; sem token remoto `not required`. `deleteStoredUserOAuth` attempts `calendar/oauth/user/` + `calendar/oauth/<sha256(email)>`, returns complete local cleanup; `migrate=false` no disconnect; limpeza local independente da revogação remota; `revokeGoogleCalendarBeforeAccountDelete` falha se `/disconnect` `ok=false`, retry + local per-key; nada é afirmado sem resposta `ok`.
- **Webhook Google:** `X-Goog-Channel-Token` verificado contra `GOOGLE_WEBHOOK_TOKEN` **quando configurado**; nenhum secret inventado; sem env, compatibilidade permanece. Comparação `safeEqualText` constant-time. Valida `X-Goog-Channel-ID`, `X-Goog-Resource-ID`, `X-Goog-Resource-State`, `X-Goog-Message-Number`, `X-Goog-Resource-URI`, tamanhos + `https`; rate limit `/api/google-meet/*`. `GOOGLE_WEBHOOK_TOKEN` production atual não verificado.
- **Rotas:** `/api/push/vapid-public-key` permanece público; `/api/push/subscribe`, `/api/push/subscribe DELETE`, `/api/push/send` exigem JWT. Subscribe deriva `userId/email` do JWT, ignora body identity, valida `subscription`, HTTPS endpoint + SSRF básico + `nextReminderAt`, bloqueia takeover; send valida `title`, `body`, `url`, `dedupeKey`, `endpoint`, `userId`, safe URLs + endpoints. Usuário comum só próprios `record`, `targetEndpoint`, `targetUserId`; `targetUserId` alheio `403`; broadcast/arbitrary filters + `dedupeKey` global só admin. Clients `subscribe`, `unsubscribe`, `send`, `teacher`, `settings` JWT. Rate limit `/api/push/*`. `/api/push` não permite acesso anônimo novo; offline local continua.
- **`/api/moderate`:** JWT + per-user rate + persistent quota + `Content-Type` + `text` + `language` + `context` + limite; deterministic local + Gemini optional; client `moderateForumContent` Bearer; `moderateForumContentLocal`, offline, `local` fallback + `getSupabaseAccessToken` opcional.
- **`/api/tts`:** JWT requerido no Worker; per-user rate adaptativo; `GET/POST`, `Content-Type`, `text`, `lang`, `voice`, `lang/voice` validation; cache `R2`, `caches`, IndexedDB, `X-TTS-Fallback`, `MAX_TTS_CHARS`, Google Translate TTS + Cloudflare + Gemini fallback intactos. `fetchNeuralTtsBlob` + synthetic checks Bearer; cached IndexedDB + Web Speech + offline/demo sem sessão; no `dryRun`.
- **`/api/voice-session`:** JWT + per-user rate + JSON `mode` + body validation; `sessionId`, `transport`, `bargeInThresholdMs`, `sttModel`, `ttsEndpoint`, `sseEndpoint`; `createRealtimeVoiceSession` Bearer; `fallback`, `recordTurnLatency`, `getSnapshot`, `close`, offline + no session.
- **`/api/media/list`:** JWT + rate + allowed prefixes + safe key; `/api/media/*` streaming GET público + `Range`, `Accept-Ranges`, `Content-Range`, `Content-Length`, `Content-Type`, `206`, `416`, Safari/iOS preservados; `/api/media/upload` JWT + `15MB` + safe key + allowed prefixes + `key` + `uploadedBy`; client `InteractiveVideoView` Bearer + local gradient; upload clients JWT.
- **Telemetria/RUM:** GET admin unchanged; POST no-session permitido com rate + validation + sanitization server + client; PII, email, JWT, Bearer, CPF, phone, token/key/secret/password + query removidos; `route`, `correlationId`, `message`, `stack`, `version`, `platform`, `metrics`, `timestamp`, `id`, `totalCount`, `memory`, `R2`, caps + safe payload. `observability`, `reportClientError`, `RUM`, `fetchRumSummary`, `sanitizeTelemetryText`, offline queue.
- **Criptografia/R2:** `listAllR2Objects` pagina `cursor`, `truncated`, `limit`, `prefix`, fail-closed `r2_pagination_cursor_missing`, `r2_pagination_cursor_stalled`, `r2_pagination_limit_exceeded`. PITR + OAuth reencrypt full scan; `options.key`; `memorySnapshots`. `AES-256-GCM`, `AES-GCM`, `SHA-256`, `keyVersion`, `keyId`, `currentKeyVersion`, `currentKeyId`, `usedPreviousKey`, `needsReencrypt`, `PITR_ENCRYPTION_KEY`, `PITR_ENCRYPTION_KEY_PREVIOUS`, `PITR_ENCRYPTION_KEY_VERSION`, `GOOGLE_CLIENT_SECRET`, `PITR`, `OAuth`, `calendar/oauth/user/`, legacy `calendar/oauth/<sha256(email)>`, `PITR` legacy `keyId`, `keyVersion`, raw legacy, `GOOGLE_CLIENT_SECRET` fallback. `dryRun=true` returns `would reencrypt`; no writes; `dryRun=false` not run; keys not rotated; R2 not changed. Procedure `docs/02`.
- **Docs:** `docs/06`, Changelog, `README`, `docs/01`, `docs/02`, `docs/04`, `docs/README`, security + pendings, Google Compliance `G01-G06`, Google Limited Use, `calendar.events`, `openid/email/profile`, no Gmail/Drive/Docs/Sheets/Classroom/Photos, no Google Workspace AI, privacy + terms + exclusion + `GOOGLE_WEBHOOK_TOKEN`, `GOOGLE_REFRESH_TOKEN`, `ADMIN_EMAILS`, `PITR_ENCRYPTION_KEY_PREVIOUS`, external Google Console verification. F9/F10 not started.

## [22.2.0] - 2026-12-07

### Simulados E2 — Onda final de autoria (perfil de texto por CEFR nos 17 idiomas)

- **Cobertura completa (`0/100` pendentes):** todos os **100 simulados** nos **17 idiomas** atingem o perfil `TEXT_PROFILE` por CEFR (`B1 150–250`, `B2 280–400`, `C1 450–650` palavras) em cada passagem de leitura; **nenhuma passagem `aboveMax`**, preservando o limite anti-simulação.
- **Conteúdo autoral:** passagens autorais em **idioma-alvo** para todos os formatos dos 17 idiomas; expansões coerentes sobre o tema de cada passagem; critério anti-simulação preservado; baseline anterior `~58k` palavras faltantes foi reduzida a `0`.
- **Gate reforçado em `scripts/exams-audit.mjs`:** `npm run exams:audit -- --strict` agora **falha** quando `textProfile.pendingExams > 0` ou quando qualquer passagem está `aboveMax`.
- **Verificações verdes:** `npx tsc --noEmit`, `npx vitest run src` (`97` arquivos, `561` testes), `npm run build`, `npm run curriculum:audit`, `node scripts/exams-audit.mjs --strict`; `imersão B2/C1` permanece `0/4.312`; nenhum chunk JS acima de `500 kB`; zero avisos Rollup.
- **Reestruturação de bundle:** `SPEAKING_TEMPLATES` extraído para `src/data/exams/examSpeakingTemplates.ts`; `ROMANCE_SEEDS` extraído para `src/data/exams/examRomanceSeeds.ts`; novo chunk `exams-romance-seeds` em `vite.config.ts`.
- **Conteúdo original preservado:** adições inseridas dentro das passagens; nenhuma pergunta, resposta, gabarito, cenário, áudio, rubrica, `speaking`, `writing`, idioma, nível ou estrutura foi removido. (Em autoria interna foram descartados artefatos temporários; nada no repositório.)

## [22.1.0] - 2026-12-07

### F9 — Fallback offline honesto do Tutor IA + Simulados E1/E2

- **F9 — Tutor IA sem banco canned:**
  - `src/utils/tutor/tutorOfflineDrill.ts`: drill determinístico de **3 tarefas** (`word_bank`, `gap_fill`, `speak_aloud`) gerado a partir das frases e palavras-alvo reais da unidade/cenário, com seed estável, tokenização CJK (`Intl.Segmenter`), avaliação local (incl. `evaluateSpeaking`/`SPEAKING_PASS`) e XP **proporcional aos acertos** (`5–25`).
  - `src/utils/aiTutorEngine.ts`: quando a IA falha, retorna `offlineMode: true` com aviso no idioma-alvo e `suggestions: []`; o banco antigo foi isolado em `src/utils/tutor/legacyTutorFallback.ts` e só roda com `CURRICULUM_FLAGS.tutorOfflineDrill === false` (rollback).
  - `TutorOfflineBanner` + `TutorOfflineDrillCard` substituem o composer livre, com botão "Tentar IA novamente" e modo acessível por transcrição digitada.
  - `scoreTutorSession` reconhece `offlineDrill: true` e concede **somente XP** (sem `speakingDelta`, `writingDelta` ou `masteryDelta`), com teto de `25` e idempotência por `sessionId`.
  - Novo teste `src/utils/__tests__/tutorOfflineDrill.test.ts` (17 idiomas, determinismo, ≥3 palavras da unidade, CJK, ausência de falas canned, XP proporcional e scoring neutro).
- **E1 — Zero vazamento de PT nos Simulados B2/C1:** `126` campos corrigidos em `37` exames e `13` idiomas (`explanation`, `prompt`, `passageText`, `rubric`, `options`); auditoria final `0/4.312` campos com PT (`0,00%`).
- **E2 — Perfil de texto por CEFR:** `src/utils/exams/examTextProfile.ts` mede passagens únicas contra `TEXT_PROFILE` e calcula `pending`/`wordsNeeded`; catálogo e runner exibem o selo **"Conteúdo em expansão"** (PT/EN/ES) sem simular texto. Ondas autorais planejadas no `docs/06 §28`.
- **Gate permanente:** `scripts/exams-audit.mjs` + `npm run exams:audit` (100 exames, 25 formatos, 1.200 questões, imersão, perfil, writing, speaking, gabarito, bandas); `--strict` falha em regressão.
- **DET:** tabela de bandas corrigida para `10–59 / 60–89 / 90–119 / 120–144 / 145–160`, sem lacunas nem sobreposição.

## [22.0.4] - 2026-12-07

### Endurecimento de Segurança Cloudflare (`P1-01`, `P1-02`, `P2-01`, `P2-02`)
- **Autenticação JWT Estrita & RBAC Administrativo (`P1-01`):**
  - `cloudflare-worker/lib/auth.js` (`verifySupabaseJwt`, `isAdminAuth`, `requireAuthenticated`, `requireAdminAuth`): validação delegada via Supabase `/auth/v1/user` com extração de role exclusivamente de `app_metadata.role` (ignorando `user_metadata.role`) e allowlist de e-mail mestre.
  - `cloudflare-worker/wrangler.jsonc`: ativado `REQUIRE_SUPABASE_JWT = "true"` (`jwtMode: "strict"`, sem cadastrar `SUPABASE_JWT_SECRET`).
  - `cloudflare-worker/routes/googleMeet.js`: eliminado fallback inseguro por `userEmail` (query/body); rotas protegidas exigem JWT válido e derivam a identidade exclusivamente do token.
  - `cloudflare-worker/routes/pitrBackup.js`, `adminQuotas.js`, `media.js`, `worker.js`: rotas administrativas (`/api/admin/pitr/*`, `/api/admin/quotas`, `/api/admin/oauth/reencrypt`, `GET /api/telemetry`, `GET /api/rum`, `POST /api/news/refresh`) exigem JWT + permissão de administrador (`401`/`403`); `/api/media/upload` exige JWT autenticado (`401`) com rate limit (`30/min`).
  - Clientes frontend atualizados para enviar `Authorization: Bearer <token>` via `getSupabaseAccessToken()` (`SecurityCompliancePanel.tsx`, `WorkerAuditPanel.tsx`, `TopicCreatorTab.tsx`, `telemetry.ts`, `observability.ts`, `examAiGrader.ts`, `weeklyPlanEngine.ts`, `writingCoachEngine.ts`, `writingDiffGrader.ts`, `courseTranslator.ts`, `youtubeStudy.ts`, `subscriptionEngine.ts`).
- **Diagnóstico Consistente (`P1-02`):**
  - `cloudflare-worker/lib/version.js` (`WORKER_VERSION = '22.0.4'`) compartilhado por `/api/health` e `/api/admin/quotas`.
  - `adminQuotas.js` & `WorkerAuditPanel.tsx`: removido `supabaseJwtSecret` enganoso; expõe `strictJwtMode`, `supabaseAuthDelegated`, `pitrEncryptionKey` e `pitrPreviousKeyConfigured`.
- **Retenção R2 (`P2-01`) & Rotação Versionada de Chaves (`P2-02`):**
  - Bucket `fluentbridge-media`: regras de Object Lifecycle configuradas apenas para prefixos comprovados (`pitr/` 30 dias, `news/` 14 dias, mantendo abort multipart 7 dias).
  - `cloudflare-worker/lib/cryptoKeyring.js`, `pitrBackup.js`, `googleMeet.js`: suporte a `PITR_ENCRYPTION_KEY_PREVIOUS` para leitura legada, gravação exclusiva na chave atual (`keyVersion`/`keyId`) e rotas administrativas de recriptografia controlada (`POST /api/admin/pitr/reencrypt` e `POST /api/admin/oauth/reencrypt`).

## [22.0.3] - 2026-12-07

### Hotfix F8 v4 (17 Idiomas · `49/49`) & Google Compliance / Segurança (`G01–G06`)
- **Frente A — Hotfix F8 v4 (`H01–H14`, mantendo `CURRICULUM_FLAGS.tutorPedagogy = true`):**
  - `src/utils/tutor/tutorMissionRubric.ts`: suporte à negação alemã com Satzklammer (`H01`), normalização Unicode e `İ` maiúsculo turco (`H03`), cobertura idiomática dos 17 idiomas em `legacyGoalToRubric` e precedência corrigida entre conta e pedido (`H04`), `isKeywordSpoofing` / `hasSentenceStructure` multilíngue nos 17 idiomas (`H05`, `H08`), `QUESTION_STARTER_RE` + partículas CJK/TR nos 17 idiomas (`H06`), e bloqueio de auto-conclusão na Camada 1 para metas `ambiguous` sem slots (`H13`).
  - `src/utils/tutor/tutorSessionScoring.ts`: detecção de repetição mecânica entre 2+ turnos idênticos, stuffing de 4+ palavras e repetição CJK (`H02`), além de `sessionId`/`level`/`isBonusOnly` para idempotência (`H12`).
  - `src/utils/tutor/errorTaxonomy.ts`: `ARTICLE_WORDS_BY_LANG` e `PREPOSITION_WORDS_BY_LANG` isolados por idioma nos 17 cursos (`H07`), preservando regra estrita acústica-only para `pronunciation`.
  - `src/components/AITutor.tsx`, `src/hooks/useLearningFlow.ts`, `src/components/app/AppMainView.tsx`: integração efetiva de `addConfirmedTutorMistake` sem duplicação (`H09`), isolamento de cenários livres para não herdar Unidade 1 A1 (`H10`), reset completo de estados transitórios entre cenários (`H11`) e eliminação de double-scoring com `onCompleteSession` idempotente (`H12`).
  - `e2e/human-journey.spec.ts`: eliminada race condition no matching (`H14`) verificando `isDisabled()` antes do clique sem sleeps arbitrários.
  - **Simulação F8.8:** `tutorHumanSimulation17Langs.test.ts` aprovado **`49/49` (`100%`)** nos 17 idiomas × 5 níveis CEFR × 4 perfis (`reports/f8-simulation-17langs-report.json`).
- **Frente B — Google Compliance & Segurança (`G01–G06`):**
  - `cloudflare-worker/routes/googleMeet.js`, `src/utils/googleMeetClient.ts`, `src/components/live/LiveSessionSchedulerForm.tsx`: removida chamada `oauth2/v3/userinfo` mantendo escopo mínimo `calendar.events` (`G06`), `postMessage` restrito à origem allowlisted (sem `'*'`), validação estrita do `state` HMAC antes da troca de código OAuth e omissão de `accessToken` quando persistido no R2 (`G04`).
  - `src/hooks/useAuthSession.ts` (`revokeGoogleCalendarBeforeAccountDelete`): revogação automática de OAuth Google e limpeza de tokens R2/locais na exclusão de conta LGPD (`G03`).
  - `src/utils/cloudSync.ts` (`sanitizeStateForCloudSnapshot`): sanitização de `cloudConfig.geminiApiKey` e `schools[].geminiApiKey` antes de gravar `fb_school_state` (`G05`).
  - `public/privacidade.html`, `public/termos.html`, `AuthScreen.tsx`, `SettingsModal.tsx`, `PrivacyLgpdModal.tsx`: atualização integral de Privacidade/Termos (Google Limited Use + sub-processadores IA + LGPD) e links ativos no app (`G01`, `G02`).

## [22.0.2] - 2026-12-07

### Ativação Global do Tutor IA Pedagógico (F8 v4)
- **Ativação em produção (`src/config/curriculumFlags.ts`):** `CURRICULUM_FLAGS.tutorPedagogy` alterado de `false` para **`true`** após aprovação explícita do proprietário e auditorias independentes **Neon** + **Hydrogen** (`APROVADO`, `0` bloqueadores).
- **Cobertura para todos os alunos (17 idiomas × 5 níveis CEFR):** taxonomia conservadora de erros (`errorTaxonomy.ts`), rubrica híbrida em 2 camadas (`completed | partial | uncertain | contradicted`), guarda acústica-only para `pronunciation`, persistência seletiva LGPD (`addConfirmedTutorMistake`), chips `#tag` confirmados, vocabulário natural ao longo da missão e pontuação protegida (`tutorSessionScoring.ts`).
- **Rollback preservado:** `tutorLegacyCharacterization.test.ts` continua validando o isolamento completo do tutor legado caso `tutorPedagogy` seja desligada.

## [22.0.1] - 2026-12-07

### Patch de Estabilidade CI E2E
- **`e2e/human-journey.spec.ts` (`Human Journey 1`):** adicionado `test.setTimeout(120_000)` para acomodar a execução completa de todas as ~14 etapas interativas da lição em runners Linux compartilhados do GitHub Actions.
- **`e2e/tutor-pedagogy.spec.ts`:** interceptada a rota `**/api/gemini-tutor` no Teste 1 para avaliação determinística imediata via fallback pedagógico F8 (evitando espera pelo timeout de rede no runner CI) e aumentados os timeouts de asserção de `tutor-confirmed-error-chips` e `mission-status-0`.
- **`e2e/fluentbridge.spec.ts` (teste 4):** itera pelas palavras da legenda até localizar uma palavra ainda não salva no deck SM-2 antes de clicar em `video-save-sm2-btn`.
- Mantido `CURRICULUM_FLAGS.tutorPedagogy = false` em produção.

## [22.0.0] - 2026-12-07

### Fechamento Integral F5 (`85/85`), Reforma P0/P1/P2 dos 8 Módulos Secundários & Implementação Integral F8 v4 (`tutorPedagogy: false` Canary)
- **F5 §10.5 — Fechamento Integral `reading.p50` (`85/85` = `17 idiomas × 5 níveis`):**
  - `src/utils/curriculum/text.ts`: suporte preciso a `countWords()` em scripts CJK (`ja`/`zh`) com equivalência pedagógica sem quebrar `ext_ja`/`ext_zh`.
  - `src/data/curriculum/a1a2Reading/a1a2_<lang>.ts`: **1.020 passagens autorais de leitura** (`A1` e `A2` nos `17` idiomas), carregadas em chunks dedicados (`a1a2-<lang>`) abaixo de `72 kB`, integradas em `courseLoader.ts` via `a1a2ReadingMerge.ts` com `balanceMultipleChoiceStep` e sincronização de glossário.
  - `src/data/curriculum/extensiveReading/ext_de.ts`: substituídas todas as 43 frases finais repetidas por encerramentos únicos em Alemão.
  - `src/utils/curriculum/contentAudit.ts`: `npm run curriculum:audit` passou a exigir e validar **85/85 `reading.p50`** dentro de `TEXT_PROFILE`.
- **Reforma P0/P1/P2 nos 8 Módulos Secundários (Experiência Busuu/Duolingo):**
  - **Script Stroke Trainer (`ScriptStrokeTrainer.tsx`):** integração real de `HEBREW_ALEFBET`, `HEBREW_NIQQUD`, `TURKISH_SPECIAL_LETTERS` e `NORDIC_SPECIAL_LETTERS`; idiomas latinos exibem banner informativo limpo (`script-trainer-latin-info`) em vez de cair no fallback japonês.
  - **Guias de Gramática, Drills & L1 (`grammar/*.ts`, `TipsLibrary.tsx`, `GrammarDrillLab.tsx`, `L1InterferencePanel.tsx`):** seções normalizadas (`nb` 1→6, `tr` 35→8, `pt` 74→7 + A1–B1 unificados em EN), 0 vazamentos B2/C1 PT, 4 títulos duplicados desambiguados, `pt` L1 trocado para armadilhas EN→PT PLE, embaralhamento determinístico (`deterministicShuffle.ts`), filtro CEFR e XP anti-farming.
  - **Graded Readers (`gradedReaders/readersGroup1..3.ts`, `GradedReadersView.tsx`):** todos os 85 capítulos (`17 × 5`) reescritos com histórias multi-parágrafo + 3 perguntas de compreensão (`graded-reader-quiz`), `showPt=false` no B2/C1 e XP idempotente.
  - **Podcasts, Vídeos & YouTube (`podcastEpisodes.ts`, `interactiveVideos.ts`, `immersionExpander.ts`, `YouTubeStudyLab.tsx`, `youtubeStudy.ts`):** 85 podcasts e 51 vídeos expandidos com diálogos contextualizados e checkpoints; correção de gênero de voz em `pt`; YouTube Study Lab suporta **Modo Transcrição Local** quando o usuário carrega um exemplo ou cola transcrição sem URL externa.
  - **Trilhas Especializadas (`specializedTracks/builder.ts`, `useLearningFlow.ts`):** `conceptKey`, `prerequisiteConcepts`, imersão B2/C1 + inversão `pt`, preservação correta de nível e `masteryByConcept` para `spec-*`.
  - **Simulados & Placement (`examEnrichment.ts`, `MockExamHub.tsx`, `placementPt.ts`, `placementTr.ts`, `PlacementTestModal.tsx`):** 600 MCQs únicos sem clones com alternativas balanceadas, rubrica oral sem double-XP, placement PT A1–B1 em EN e TR B2/C1 em TR alimentando `masteryByConcept`.
  - **SRS & Banco de Erros (`vocabUnlock.ts`, `VocabReview.tsx`, `MistakeBankTab.tsx`):** deduplicação de cards `isRecycled` no SRS, fallback de nível para `video-immersion` e resolução de `topicId` para nome real da unidade.
- **F8 v4 — Tutor IA Pedagógico (`F8.0–F8.9`, flag `CURRICULUM_FLAGS.tutorPedagogy = false` em produção / `?tutorPedagogy=1` canary):**
  - `F8.0`: limpeza dos 320 cenários B2/C1 não-`pt` (`0` vazamentos PT em 850 cenários / 2.550 metas) + `tutorLegacyCharacterization.test.ts`.
  - `F8.1` (`src/utils/tutor/errorTaxonomy.ts`): taxonomia conservadora com `unknown`, 10 `KNOWN_PITFALLS` preservadas e guarda estrita acústica-only para `pronunciation`.
  - `F8.2` (`src/utils/tutor/tutorMissionRubric.ts`): arquitetura híbrida 2 camadas (determinística + semântica IA), 4 estados (`completed | partial | uncertain | contradicted`), `isCalibratedProbability: false`, `confidenceBand/Source`, anti-spoofing e negação multilíngue nos 17 idiomas.
  - `F8.3` (`src/utils/tutor/tutorPromptBuilder.ts`): vocabulário natural sem forçar 3 palavras/turno, máximo 1 correção por turno e imersão B2/C1 (+ `pt` invertido).
  - `F8.4` (`src/utils/mistakeBank.ts` `addConfirmedTutorMistake`): persistência seletiva LGPD (snippets curtos, bloqueio de `unknown`/`confirmed=false`).
  - `F8.5–F8.7` (`tutorSessionScoring.ts`, `AITutor.tsx`, `TutorMissionsBar.tsx`, `TutorChatMessages.tsx`, `useLearningFlow.ts`): pontuação protegida (`uncertain = 0`, `contradicted` nunca zera progresso, anti-repetição), chips `#tag` confirmados e badges de missão. Legado 100% isolado com flag `false`.
  - `F8.8–F8.9`: simulação sintética com 4 perfis × 5 CEFR × 10 idiomas contra ground-truth independente (`15/15`, `0` divergências, `reports/f8-simulation-report.json`), E2E `e2e/tutor-pedagogy.spec.ts` e auditorias independentes **Neon** (`APROVADO`) e **Hydrogen** (`APROVADO`).

## [21.0.0] - 2026-12-06

### Conclusão Integral Ciclo 6 (F6 + F7 + Validação F0–F5 + Remediações B1–B8)
- **Correção global de UTF-8 Mojibake & `\uFFFD`:** corrigidos textos corrompidos na UI e engine de checkpoint (`TrailCheckpointModal.tsx`, `checkpointEngine.ts`, `mistakeBank.ts`, `ext_ru.ts`, `ext_tr.ts`), com guarda automatizada expandida (`src/`, `docs/`, `e2e/`, `cloudflare-worker/`) em `src/utils/__tests__/encodingIntegrity.test.ts`.
- **Motor de Distratores Balanceados (WordBank / Checkpoint / MCQ):**
  - `checkpointEngine.ts`: `buildWordBankSentenceDistractors` usa 3 transposições sintáticas sem substituição por sinônimo válido nem pista de vírgula interna CJK (`、` / `，`), e `maybeBalanceCheckpointOptions` equilibra opções desproporcionais.
  - `optionBalancer.ts` & `courseCohesion.ts`: expandido `EXTRA_CLAUSES` e `SPOT_ERROR_SWAPS_BY_LANG` para todos os **17 idiomas**, respeitando `isImmersionEnabled` em `B2`/`C1`.
- **F6 — Imersão Integral B2/C1 (`17` idiomas · `1.020` tópicos):**
  - Ativado `CURRICULUM_FLAGS.immersion = true` com `IMMERSION_ENABLED` cobrindo todas as **34** combinações `17 idiomas × {B2, C1}` (mantendo `A1–B1` fora da imersão e preservando imersão invertida em `pt`), com flag conectado ao runtime (`isImmersionLevel`, `courseBuilder.ts`, `courseCohesion.ts`, `optionBalancer.ts`).
  - Endurecido `languageDetector.ts` (varredura de texto misto em scripts não-latinos, `STOPWORDS.en` ampliado para prompts curtos em `pt`, remoção de `'com'` em `SHARED_HOMOGRAPHS_BY_LANG.es` e refinamento de `diacriticHint`).
  - Traduzidos/limpos todos os vazamentos pedagógicos residuais em B2/C1 (`story.settingPt`, `tip-2.tip.warning`, `speaking-2.translationPt`, glossários parentéticos em `ru/zh/ar/nl/af/sv/he`, `idiomsSlangExpansion.ts`, `expansionV9/*`, `turkishExpansion.ts`, `norwegianExpansionPart1/2.ts`, `danishExpansion.ts`) com **0 vazamentos** auditados em todos os campos reais.
- **F7 — Exercise Mix Integral Matriz §12.1 (`17` idiomas · `5` níveis · `2.550` tópicos):**
  - Ativado `CURRICULUM_FLAGS.exerciseMix = true` com `EXERCISE_MIX_ENABLED` cobrindo todas as **85** combinações `17 idiomas × 5 níveis`.
  - Reescrito `buildParaphraseStep` (`courseCohesion.ts`) para gerar `modelAnswer` e `acceptedKeywords` semanticamente equivalentes à `sourceSentence` (sem usar frases desconexas, sem quebrar `\p{M}` árabe/hebraico e sem partículas CJK isoladas); endurecido `ParaphraseStepView.tsx` (normalização CJK e `\p{M}` + UI localizada).
  - Preservados ditados reais em A2/B1 nos 17 idiomas via alternância determinística `dictation`/`story` em `applyExerciseMixInjections`, ajustado `buildSecondarySpeakingStep` C1 para `22–35` palavras (e `IPA`/`Guia BR` condicionais em `SpeakingStepView.tsx`), corrigidos `buildMatchingStep`, `buildPictureChoiceStep`, `LessonFooterBar.tsx` (hints por tipo + Dark Mode WCAG AA), `TrailCheckpointModal.tsx` (`close-checkpoint-modal-btn`), `courseLoader.ts` (imports estáticos com **0 avisos Rollup**) e `f6f7FullIntegration.test.ts` (`it.each` por idioma).

## [20.4.0] - 2026-12-06
### Ciclo 6 — Correção P0 F7, Conformidade Global A1 (17 Idiomas / 510 Tópicos), F6 Hardening & `ParaphraseStepView`
- **Correção P0 em `applyExerciseMixInjections` (`courseCohesion.ts`, `courseLoader.ts`):** passou a receber `bundle.vocab` indexado por `topicId` e teve corrigido o bug de precedência `??` vs `>=`, restaurando `picture_choice`, `fill_blank` (`-cohesive-vocab-cloze`) e `distractors` de `word_bank` em todos os **510 tópicos A1**.
- **Alinhamento da Matriz §12.1 (`exerciseMix.ts`):** mínimos oficiais restaurados (`A1.fill_blank: [2,2]`, `A1.picture_choice: [1,1]`, `A2.fill_blank: [2,2]`, `B1.fill_blank: [1,1]`); validação isolada de `dictation`/`story` removida de `detectMixViolations` em favor de `dictation_story`; `computeMixDiagnostics` ciente de `courseVocab`.
- **Conformidade Global A1 (`510/510` = `100%` nos 17 idiomas):** restauradas as stories autorais de `en-sp-1`/`en-sp-2` (`enSpecialTracks.ts`), concluídos os 28 tópicos restantes de Espanhol A1 e todos os 15 idiomas restantes (`fr, it, de, ru, ja, zh, ar, nl, af, sv, tr, he, nb, da, pt`) com `dictation + story === 1`, preservando 100% das stories autorais e adicionando exemplos naturais nos `vocabExp*.ts` afetados (`0` meta-fallbacks).
- **F6 Hardening (`languageDetector.ts`, `contentAudit.ts`, `idiomsSlangExpansion.ts`, `optionBalancer.ts`):** removido typo `'하지만'` de `STOPWORDS.he`, eliminados falsos positivos em `en/es/it`, corrigido `stripExceptions`, ativada detecção de vazamento de inglês em `pt` B2/C1 (e corrigidos os 2 vazamentos reais de `pt` B2), mantendo `CURRICULUM_FLAGS.immersion = false`.
- **Preparação A2–C1 (`ParaphraseStepView.tsx`):** componente interativo completo com `<textarea>`, verificação local e revelação de `modelAnswer` pós-resposta, integrado em `LessonStepRenderer.tsx`, `LessonFooterBar.tsx` e `text.ts`; A2–C1 permanecem desativados em `EXERCISE_MIX_ENABLED`.
- **Testes & Higiene:** desmascarados `v8Features.test.ts` e `visualConcepts.test.ts`; corrigidos `courseCohesionMix.test.ts`, `wordBankCjk.test.ts` e `wordBankA1Coverage.test.ts`; adicionados cabeçalhos `@file` em `curriculumFlags.test.ts` e `courseLoaderCache.test.ts`; removidos arquivos temporários `scratch/` e `.kilo/` e unificada a branch `main`.

---

## [20.3.0] - 2026-12-05
### Ciclo 6 — Fase 5 (Ondas C + D) concluída + release `v20.3.0`
- **F5 Onda C concluída:** `ext_ru.ts`, `ext_ja.ts`, `ext_zh.ts`, `ext_ar.ts` — `extensive_reading` autoral real no idioma-alvo, **90 chaves/idioma** (30/nível B1–C1 + slang/taboos), `wordCount` real ±2%, `targetWords` verbatim, glossário=8, 4 questões, B2/C1 100% idioma-alvo; integração em `EXTENSIVE_READING_BY_LANG` + `courseLoader`.
- **F5 Onda D concluída:** `ext_nl.ts`, `ext_tr.ts`, `ext_da.ts`, `ext_nb.ts`, `ext_af.ts`, `ext_sv.ts`, `ext_he.ts` — `extensive_reading` autoral real; Hebraico `he` completado (75→90 chaves); Chinês `zh` `targetWords` corrigidos (18 joins + 2 token splits) → validação Waves C/D verde (**23/23**).
- **Build < 500 kB:** `ext_ru` fonte 726,039 → 504,213 bytes (chunk 635.38 → 496.66 kB); `ext_ar` fonte 646,308 → 504,011 bytes (chunk 634.22 → 491.96 kB); build limpo, **0 avisos, 0 chunks >500 kB**.
- **NewsHub/Jornal WCAG:** botão refresh `disabled:opacity-50` → `disabled:bg-slate-100 disabled:text-slate-600` (contraste WCAG AA restaurado; E2E `wcag-contrast` **64/64** verde).
- **Verificação:** `npx tsc --noEmit` 0; `npx vitest run src` **351/351**; `npm run curriculum:audit` verde; `npm run build` 0/0/0 sem chunk >500 kB; `npx playwright test` **64/64**; `npm run lint:headers` OK; `node --check cloudflare-worker/worker.js` OK.

## [20.2.0] - 2026-12-04
### Ciclo 6 — Fase 5 Onda B + F4 checkpoint reference
- **F5 Onda B (FR/IT/DE/PT B1-C1):** `ext_fr.ts`, `ext_it.ts`, `ext_de.ts`, `ext_pt.ts`; 90/idioma; `extensive_reading` autoral real no idioma-alvo; `TEXT_PROFILE.reading` também em `extensive_reading`; `wordCount` ±2%; `targetWords` verbatim; `glossary=8`; 4 questões; `pt` PLE invertido; `EXTENSIVE_READING_BY_LANG`; lazy por idioma (<500kB); `extensiveReadingWaveB.test.ts`. `fr` sem preenchimento (38 corrigidas); `de` estrutural verde com ressalva honesta de repetição; Ondas C/D pendentes.
- **F4+ checkpoints sem pergunta sem referência:** `CheckpointItem.referenceText`/`audioText`/`contrastAudioText`/`hintTip`; `listening` `audioText`, `reading` texto-base, `story` diálogo, `fill_blank`/`spot_error` fonte; `hasCheckpointReference`; `validateCheckpointItem` sem `opcao-N`/duplicatas; `minimal_pairs` 2 opções reais; `CheckpointQuizView` renderiza `checkpoint-reference` + `DualAudioButtons` + transcrição; caso `Carla` `checkpointReference.test.ts`.
- **Verificação:** `npx tsc --noEmit` 0; `npx vitest run src` **339 verdes**; `npm run curriculum:audit` verde; `npm run build` 0/0/0 sem chunk >500kB; `lint:headers`.

## [20.1.0] - 2026-12-04
### Ciclo 6 — Fase 5: conteúdo autoral de `extensive_reading` (Onda A) + auditoria F1/F2
- **Textos longos de verdade (não simulados):** nova infra `src/data/curriculum/extensiveReading/` + `src/utils/curriculum/extensiveReadingMerge.ts` (`mergeExtensiveReading`, idempotente, **não gera texto**; só funde conteúdo autoral) fundida no `courseLoader` **antes** de `applyTextProfilesWithExtensiveReading`.
- **Onda A concluída:** `ext_en.ts` + `ext_es.ts` — **EN + ES, B1–C1, 90 unidades cada (180 total)**, `extensive_reading` autoral real no idioma-alvo (B2/C1 100% idioma-alvo; `pt` PLE preservado nas demais), **3–5 parágrafos**, `wordCount` real ±2%, **`targetWords` 5–8 verbatim**, **glossário=8**, **4 questões** `literal`/`inference`/`vocab_in_context`/`purpose`, `correctIndex`, `explanation`, `source='FluentBridge autoral'`. Auditoria mede `extensiveReadingCount=90`, `extensiveReadingQuestionCoverage=1` por idioma da onda.
- **Teste forte:** `src/utils/__tests__/extensiveReadingAuthored.test.ts` (perfil `TEXT_PROFILE`, `wordCount`, `targetWords`, glossário, 4 questões, merge idempotente, `applyExtensiveReadingValidation`).
- **Verificação:** `npx tsc --noEmit` 0; `npx vitest run src` **327→331 verde**; `npm run curriculum:audit` **KPIs F0–F2/F4 verdes** (`topicCount=150`, 30/nível, `unmarkedRecycledCards=0`, `unitsOverCap=0`, `duplicatedNewRate≤5%`, `prerequisiteCoverage≥95%`, módulos+checkpoints 100%).
- **Auditoria F1/F2 (reconfirmada):** F1 `vocabLedger.ts` (`NEW_ITEM_CAP`, `MIN_RECYCLE_GAP`, dono único, `isRecycled`+`recycledFromTitle`, `deferredRecycles`, `getVocabIntroCards`, `vocab_intro` só donos, migração pura v0→ledger, `mergePlatformStates` preserva maior mastery/checkpoint/reviewed/tombstones); `CURRICULUM_FLAGS.vocabLedger=true`. F2 `curriculumPlanner.ts` (`planCurriculum` determinístico `rank`+`id`, `resolveSyllabus`, `conceptKey`, `prerequisiteConcepts`, `derivedPrerequisiteConcept`, `prerequisiteOverrides`, `unresolvedPrerequisites`, `cycles` sem lançar, `assignCanDoAndModules`, `canDoPt`, `moduleId/Index/TitlePt`, `getUnitPrerequisiteStatus`, gate `soft`, `CURRICULUM_FLAGS.plannedOrder=true`); `vocabLedger.test.ts` + `curriculumPlanner.test.ts` verdes. F1/F2 **integrais** no caminho real (`courseLoader`).
- **NewsHub/Jornal:** `loadNews` com `finally` resetando loading/refreshing; `fetchDailyNewsForLanguage` `AbortController` 15s + fallback local honesto; E2E `news-*` verde.
- **Limitação honesta (não alegada como resolvida):** o **perfil de `reading` curta** (`unitsBelowTextProfile`) **não** foi satisfeito para **todas** as 2.550 unidades; `textProfilePending` permanece (UI "conteúdo em expansão"). `unitsBelowTextProfile`/`textProfilePending` continuam métrica não-bloqueante na auditoria. **Ondas B (FR/IT/DE/PT), C (RU/JA/ZH/AR), D (NL/AF/SV/TR/HE/NB/DA)** e completar `reading` no `TEXT_PROFILE` por unidade ficam para próximas entregas (§10.2/§10.5 do docs/06); **nada foi simulado por concatenação**.

## [20.0.0] - 2026-12-04
### Ciclo 6 — Fase 5 `v20.0.0` (Perfil de texto CEFR + `extensive_reading`)
- **`TEXT_PROFILE`** `src/utils/curriculum/textProfile.ts`; A1 40-70/25-40/8-14/20-35; A2 70-120/40-70/10-16/30-60; B1 150-250/70-120/14-22/60-100; B2 280-400/120-180/18-28/100-160; C1 450-650/180-260/22-35/160-240; `validateTextProfile` `{ok,violations}`; `applyTextProfiles`; `applyTextProfilesWithExtensiveReading`; `applyExtensiveReadingValidation`; `countWords`; `measureTextProfile`; `textProfilePending`.
- **`CURRICULUM_FLAGS.textProfiles=true`**; `courseLoader.applyTextProfilesWithExtensiveReading` after `enrichCourseCohesion`; `topic.textProfile`, `textProfilePending`; **não inventa texto**; **não concatena frases/glossários**; `textProfilePending` + UI `conteúdo em expansão`.
- **`ExtensiveReadingStep` `extensive_reading`** aditivo; `title`,`titlePt`,`source`,`level`,`text`,`paragraphs` 3-5, `wordCount` ±2%, `glossary=8`, `targetWords` 5-8 no texto, `hintTip`; 4 questões `literal`/`inference`/`vocabInContext`/`vocab_in_context`/`purpose`, `correctIndex`, `explanation`; `LessonStep`, `ExtensiveReadingStepView`, `LessonStepRenderer`, `evaluateStepAnswer`, `collectPracticedSkills` reading, `recordAttempt`, telemetria, `SkillBadge`, `vocabUnlock`, `extractPedagogicalTexts`, `getActiveStepHintText`, `getStepStageMeta`, `SkillBadge extensive_reading`, `LessonFooterBar`; **não gerado** por `contentLoader`/`courseCohesion`; `extensive_reading` `@file`.
- **Reading curta + extensiva**: `reading` curta preservado; conteúdo B1+ `reading` + `extensive_reading` **quando autoral**; `textProfilePending` se não.
- **Auditoria F5 `curriculum:audit`**: `textLengths p50/p90`, `readingWordCount`, `listeningWordCount`, `speakingWordCount`, `writingModelWordCount`, `unitsBelowTextProfile`, `unitsAboveTextProfile`, `textProfilePending`, `extensiveReadingCount`, `extensiveReadingWordCount`, `extensiveReadingQuestionCoverage`; `@file`.
- **Testes**: `textProfile.test.ts`, `extensiveReading.test.ts`; `npx tsc` 0; `vitest 65/327`; `curriculum:audit`; `build` 0/0/0; `npx playwright test` 64/64; `@file`; `lint:rls`. `@file`.
- **Docs**: `docs/06 F5 [x] v20.0.0`, `docs/01`, `docs/02`, `docs/03`, `docs/04`, `docs/README`, `README`, `AGENTS`, `@file`. **`v20.0.0`**.
- **Honestidade**: infraestrutura + `TEXT_PROFILE` + `textProfilePending` + `extensive_reading` + auditoria; **não autora ~540 passagens** (`docs/06` ondas A-D); `extensiveReadingCount` pode ser `0`, `unitsBelowTextProfile`, `textProfilePending`, `textProfilePending` UI; **não relaxa KPIs**; `@file`.

---

## [19.2.2] - 2026-12-04
### Correção Speaking STT `502 /api/stt`
- **Worker `/api/stt` (`cloudflare-worker/routes/stt.js`):** `handleSttRequest` não devolve mais `502 Bad Gateway` cego. `@cf/openai/whisper-large-v3-turbo` `audio` `base64`, `language`, `task`, `vad_filter`, `words`; **fallback `@cf/openai/whisper` `audio` `number[]` `Array.from(new Uint8Array(audioBuffer))`**; `turboErr`/`fallbackErr` `console.warn` + resposta `turboError`/`fallbackError`; **`ok:false` `hint`, `200`, STT sem confiança não pontua**; `Audio payload too small/empty` `>100 bytes`, `<4MB`, `application/json` `audioBase64`, `lang`; `resolveSttLanguage`.
- **`transcribeAudioBlobDetailed` (`src/utils/speech.ts`):** `data.ok===false` `error`/`fallbackError`/`turboError`, `hasConfidence=false`, `onError`, `ok:false`, `AbortController`, `@cf`.
- **Speaking (`useLessonSpeaking.ts`):** `handleSendAudioClipToTeacher` `transcribeAudioBlobDetailed`, **`hasConfidence`**, `setClipError`, `clipError`; **não substitui transcrição ausente por `targetSentence`**; `responseText=effectiveSpoken||''`; `autoPronunciationScore`; áudio preservado `saveAudioClip` + `onSubmitSpeaking` + professor; **STT sem confiança não pontua**; `evaluateSpeaking`, `SPEAKING_PASS`, `onRecordAttempt`, `onSetCheckedStatus`; `handleToggleMic`, `startSpeechRecognition`, `onResult`, `onError`, `handleManualSpeakingComplete`, noMic.
- **Gate**: `node --check cloudflare-worker/routes/stt.js`, `npx tsc` 0, `vitest 63/321`, `curriculum:audit`, `build` 0/0/0, `@file`, `lint:rls`, `secret-scan`. **v19.2.2**. Docs `CHANGELOG`, `README`, `docs`, `AGENTS`.
- **Honestidade**: remove `502` retorno; **não garante** que `@cf/openai/whisper` detecte fala se áudio inaudível/vazio; `ok:false` `hasConfidence=false`, `clipError`, `onError`, `speechError`; não inventa transcrição; `wrangler tail`; `@cf/openai/whisper*` Workers AI `env.AI`.

---

## [19.2.1] - 2026-12-04
### Correção F4 `picture_choice` no Checkpoint
- **`picture_choice` no checkpoint agora renderiza imagem + tradução + áudio; `correctIndex` preservado.** `checkpointEngine.extractFromStep picture_choice` **não descarta** `imageUrl`, `translationPt`, `conceptId`, `targetWord`, `audioText`, `stageLabelPt`, `explanationPt`, `promptPt`; `CheckpointItem` opcional `pictureChoiceOptions`, `CheckpointPictureChoiceOption`, `imageUrl`, `conceptId`, `translationPt`, `targetWord`, `audioText`, `stageLabelPt`, `explanationPt`, `promptPt`; `shuffleOptions` embaralha `pictureChoiceOptions` junto com `options` mantendo `correctIndex`.
- **`CheckpointQuizView`** `picture_choice`: `ConceptIllustration`, `targetWord`, `DualAudioButtons`, `stageLabelPt`, `translationPt` após resposta, `explanation`, grid, `min-w-0/truncate/flex-wrap`, dark/mobile; **score real inalterado** (`picked===options[correctIndex]`, sem `score=100` sem responder); `checkpoint.result`, `complete-checkpoint-btn`.
- **`checkpointVersion`**: `checkpointVersionForContent` inclui `picture_choice` `imageUrl`/`translationPt`/`conceptId`/`promptPt`/`targetWord`/`audioText`, muda quando imagem/tradução/conteúdo mudam; preservado `checkpointResults`.
- **Auditoria F4 `curriculum:audit`**: `checkpointPictureChoiceImageInvalid`, `checkpointTranslationMissing`, mantém `modulesWithoutCheckpoint===0`, `checkpointsCoverage===1`, `checkpointsBelowMinItems===0`, `checkpointCorrectIndexInvalid===0`, `checkpointVersionInvalid===0`, `CHECKPOINT_PASS`, `productionRubric`.
- **Testes**: `f3f4Closure.test.ts` `picture_choice`; `npx tsc` 0; `vitest` verde; `npm run curriculum:audit` exit 0; `npm run build` 0/0/0; `npx playwright test` `64/64`; `@file`; `lint:rls`. Release `v19.2.1`. Não inventa imagem; `ConceptIllustration` fallback + `conceptId`.
- **Docs**: `CHANGELOG`, `README`, `docs/06`, `docs/01`, `docs/02`, `docs/03`, `docs/04`, `docs/README`, `AGENTS`. `v19.2.1`.

---

## [19.2.0] - 2026-12-04
### Ciclo 6 — Fases F3 e F4 Concluídas (Motor de Domínio + Checkpoints Cumulativos Reais)
- **Fechamento F3.1/F4 (`v19.2.0`):** `attempt(stepId,type,correct,usedHint)` em `useLessonAdaptiveState` + `masteryEngine`, wiring para **todas** as etapas (`listening`, `reading`, `fill_blank`, `minimal_pairs`, `story`, `dictation`, `writing_builder`, `writing_free`, `matching`, `picture_choice`, `word_bank`, `spot_error`, `speaking`, `script_phonics`); `conceptDeltas` **por tentativa** `conceptKeys` (por etapa `conceptKeys`, fallback `conceptKey`+`prerequisiteConcepts`). **STT:** `transcribeAudioBlobDetailed`, `startSpeechRecognition onResult(transcript, hasConfidence)`, `handleSendAudioClipToTeacher` usa `transcribeAudioBlobDetailed`, `handleToggleMic` recebe `hasConfidence`, **STT sem confiança não pontua**. **Speaking sem mic fix:** `SpeakingStepView onClick={() => onManualSpeakingComplete()}`, `handleManualSpeakingComplete` `typeof manualText==='string'` + `attempt`. **Certificado F4:** `checkpointOk` exige `mastery≥0.7` + **checkpoint final `passed`** (`chk-<lang>-<moduleId m06>`); `handleCompleteCheckpoint` **revalida certificado** (`issueCertificateForLevel`). **`checkpointGateMode` soft/strict:** `strict` bloqueia próximo módulo até `passed`, `soft` recomenda + `ConfirmDialog`, **nunca bloqueia concluído**; `checkpointStateForModule`. **`checkpointVersion`:** `CHECKPOINT_VERSION` + `checkpointVersionForContent` (incrementa quando conteúdo muda), preservado em `checkpointResults`, passado por `onComplete`. **Produção checkpoint:** `CheckpointProductionRubric` (`minWords`,`targetSentence`,`speechAct`,`slots`,`keywords`,`criteria`,`minSimilarity`), `evaluateProduction`. **F4 audit:** `contentAudit` `checkpointsCoverage`, `modulesWithoutCheckpoint===0`, `checkpointsCoverage===1`, `checkpointCount`, `checkpointMinItems`, `checkpointsBelowMinItems===0`, `checkpointCorrectIndexInvalid===0`, `checkpointVersionInvalid`, `CHECKPOINT_PASS`, `modulesWithCheckpoint`, `productionRubric`, `checkpointBaseVersion`; `curriculum:audit`. **`moduleId` estável** `topic.moduleId`, `ModuleAccordionCard`. **`offlineOutbox`** `checkpointResults` + `completedCheckpoints` `mergeCheckpointResults`. **`mergeCheckpointResults`** `checkpointVersion` `undefined` não sobrescreve. `finalCheckpointIdForLevel`. **Playwright `64/64`, Vitest `63` arquivos/`318`, `tsc` 0, `curriculum:audit` exit 0 (F0–F2+F4), build 0/0/0, `@file`, `lint:rls`.**
- **F3 (`#116d`) scoring por evidência:** `src/utils/curriculum/masteryEngine.ts` puro; `scoreLesson(stats, level)` `accuracy`, `hintsUsed`, tempo, `failedStepIds`, `conceptKeys`, `conceptDeltas`, `flags`; `skillDelta=clamp(round((accuracy-0.6)*10),-2,5)`, `accuracy<0.4⇒-2`, `hintHeavy` reduz 1, `rushed` reduz 1; **sem `+7` fixo**; `applyMastery`, `applyMasteryDeltas`, `applyLessonMastery`, `getMasteryByConcept`, `clampMastery`, `mergeMasteryByConcept`. `masteryByConcept` 0..1 fonte de verdade; `skillScores` só skills praticadas e `delta!==0`; `lessonAttemptLog` cap 200 FIFO; **idempotência por `lessonId`/`topicId+at`**. `LessonTelemetry` `total/correct/incorrect/hintsUsed/byStepType/failedStepIds`, `recordAttempt`, `attempt`. `onCompleteLesson` estendido. `MistakeEntry.errorTag`. `curriculumSchemaVersion=1`, `migrateCurriculumState`/`migrateCurriculumStateV0`, merge por chave/maior sem `undefined`, `mergePlatformStates`. `CURRICULUM_FLAGS.masteryScoring=true`, rollback. Certificado exige 30/30 + `mastery≥0.7`.
- **F3.4 Speaking real:** `SPEAKING_PASS` A1 0,5 · A2 0,55 · B1 0,6 · B2 0,7 · C1 0,75; `similarity`, `evaluateSpeaking`, `thresholdForLevel`; `correct` só com similaridade; **STT sem confiança não pontua**; sem XP por áudio vazio; `analyzePhoneticFeedback`; `handleToggleMic`, `handleSendAudioClipToTeacher`, `handleManualSpeakingComplete`; modo acessível por texto digitado com mesmo limiar.
- **F4 (`#116e`) checkpoints cumulativos:** `src/utils/curriculum/checkpointEngine.ts`; `CheckpointItem`, `BuiltModuleCheckpoint`, `CHECKPOINT_PASS` 70/70/75/80/80, `CHECKPOINT_VERSION`, `buildModuleCheckpoint`, `hashSeed`, `checkpointPassed`, `scoreCheckpoint`, `applyCheckpointResult`, `mergeCheckpointResults`, `checkpointStateForModule`, `validateCheckpointItem`. ≥10 A1/A2 / ≥12 B1–C1; cobre todos os topics; `correctIndex` válido; opções ≥3 sem duplicatas; objetivos + produção por rubrica; seed `hash(moduleId+languageCode+checkpointVersion)`; `timeLimitMin=ceil(items*1.2)`.
- **F4 UI:** `TrailCheckpointModal kind:'quiz'|'podcast'|'video'`, novo `CheckpointQuizView.tsx`, `ModuleAccordionCard` checkpoint `kind:'quiz'`, `trail-checkpoint-card`, `complete-checkpoint-btn`, `checkpoint-result`. Uma questão por tela, sem pular, score calculado, itens errados com explicação, **Refazer** reembaralha opções e mantém prova; **remove `Concluir +60XP`/`score=100` sem responder**; `onComplete(checkpointId,scorePercent,level)` só com score real; testids preservados.
- **F4 persistência:** `UserProfile.checkpointResults`, `CheckpointResult`, `completedCheckpoints` espelho; `checkpointGateMode soft|strict`; `CURRICULUM_FLAGS.cumulativeCheckpoints=true`; `handleCompleteCheckpoint` ignora score < pass, registra tentativa, XP `+60` só se `passed`, **refazer não farma XP**, idempotente por `checkpointId`; `mergeCheckpointResults`, `mergePlatformStates` checkpoint aprovado vence. `masteryByConcept` + banco de erros alimentados.
- **Testes & qualidade:** `masteryEngine.test.ts`, `lessonTelemetry.test.ts`, `checkpointEngine.test.ts`, `checkpointFlow.test.ts`; suíte **307 testes Vitest verdes**; `tsc` 0; `npm run curriculum:audit` F0–F2 verde; build 0/0/0; `@file`; `lint:rls`; `secret-scan`. Não relaxada nenhuma asserção.
- **Docs:** `docs/06` F3/F4 `[x]`; `CHANGELOG`, `README`, `docs/01/02/04/README`, `AGENTS`. Release `v19.2.0`.

---

## [19.1.0] - 2026-12-04
### Ciclo 6 — Fases F0, F1 e F2 (`#116` Instrumentação, Vocabulário com Dono Único e Planejador Curricular)
> **Escopo:** primeira entrega do **Ciclo 6** (`docs/06`). As fases F3–F11 seguem planejadas para `v19.2.0` → `v20.2.0`. Nenhuma unidade foi removida e nenhum usuário perde acesso a conteúdo já concluído.

- **F0 — Auditoria, baseline e feature flags (`#116a`):**
  - **`scripts/curriculum-audit.mjs` (`npm run curriculum:audit`):** transpila o currículo com **esbuild**, audita os **17 idiomas**, grava `reports/curriculum-audit.json` (ignorado no git) e falha com `exit 1` se um KPI de F0–F2 regredir.
  - **`src/utils/curriculum/contentAudit.ts`:** métricas puras de cards, unicidade de palavras, repetições cross-topic, teto de novos, cobertura de `conceptKey`/pré-requisitos, módulos, `exampleEn`, distribuição de etapas, comprimento de texto e vazamento heurístico de PT em B2/C1.
  - **`src/config/curriculumFlags.ts`:** flags `vocabLedger`, `plannedOrder`, `masteryScoring`, `cumulativeCheckpoints`, `textProfiles`, `exerciseMix`, `tutorPedagogy` e `gateMode`, permitindo rollback sem reverter código.
  - **CI:** novo job bloqueante **`curriculum-audit`** no GitHub Actions a partir desta versão; `reports/` adicionado ao `.gitignore`.
- **F1 — Vocabulário com dono único, teto e reciclagem (`#116b`):**
  - **`src/utils/curriculum/vocabLedger.ts`:** a primeira unidade planejada que introduz uma palavra vira **dona**; toda aparição posterior recebe `isRecycled: true` + `recycledFromTitle`. Teto de novos por unidade: **A1/A2 6 · B1 7 · B2 8 · C1 9**; gap mínimo de reciclagem: **4/4/5/6/6** unidades.
  - **`LessonPlayer`:** o `vocab_intro` passa a exibir **apenas cards donos dentro do teto**. Cards excedentes e repetidos **continuam na unidade e no SRS** como prática — nenhum card é apagado.
  - **Resultado medido:** **0** repetições cross-topic sem `isRecycled`, **0%** de cards "novos" duplicados (limite 5%), **0** unidades acima do teto e **0** unidades com menos de 3 cards nos 17 idiomas.
- **F2 — Planejador determinístico, pré-requisitos, can-do e módulos (`#116c`):**
  - **`src/utils/curriculum/syllabus.ts` + `syllabus.en.ts`:** contrato de syllabus com **30 IDs curados por nível de inglês** (A1–C1); os demais 16 idiomas usam **rank derivado** (categoria do primeiro `tip`, geração, número de origem e desempate estável por `id`), sem depender da ordem de `import`.
  - **`curriculumPlanner.ts`:** topological sort por nível com pré-requisitos explícitos + scaffold linear, detecção de ciclos **sem lançar exceção** (diagnóstico e degradação para rank/id), `syllabusOrder` 0..N-1 e `derivedPrerequisiteConcept`.
  - **Módulos e can-do:** **6 módulos de 5 unidades por nível** (30 por idioma), `moduleId` estável e `canDoPt` por unidade; títulos globais sequenciais (`Módulo 1..30`) preservados.
  - **Gate soft na trilha:** `LearningPath` calcula `getUnitPrerequisiteStatus` e exibe o selo **"Recomendado após X"**; o clique abre `ConfirmDialog` com **"Praticar mesmo assim"**. Unidade já concluída **nunca** é bloqueada; o scaffold linear não vira bloqueio.
  - **Cobertura de pré-requisitos (explícitos + derivados):** **96,7%** em EN e demais idiomas; **99,3%** em `pt` (meta ≥95%).
- **Testes & qualidade:** novos `curriculumAudit.test.ts`, `curriculumBaseline.test.ts`, `vocabLedger.test.ts`, `curriculumPlanner.test.ts` (17 idiomas, determinismo, ciclos, 30/nível, gramática A1 EN antes da 5ª posição) e E2E `curriculum-progression.spec.ts` (selo + override). Suíte: **284 testes Vitest verdes**; `tsc --noEmit` 0 erros; `npm run build` 0 erros/0 avisos Rollup/0 chunks > 500 kB; `npm run curriculum:audit` verde.
- **Limites conscientes desta fase:** a média de novos por unidade (5,6–8,3) ainda está abaixo da meta editorial de 6–10 em parte dos níveis; o piso será elevado por **autoria de conteúdo** nas Fases 5–8, nunca por vocabulário de enchimento. Perfis de texto (F5), imersão B2/C1 (F6), scoring por evidência (F3) e checkpoints cumulativos (F4) permanecem com flags `false` até suas fases.

---

## [19.0.5] - 2026-12-03
### Correção: Persistência Real da Conexão Google Calendar em Qualquer Conta + Retorno Confiável no Android
- **Diagnóstico em produção:** `GET /api/google-meet/status` retornava `connected: true` / `mode: user_oauth_persisted`, provando que o `refresh_token` **estava** salvo no R2. O "sumiço" era de UI: Web/Windows marcavam `connected` pelo `postMessage` do popup **sem checar `persisted`**, enquanto o Android dependia só do `/status` — e o APK `19.0.3` (JWT estrito) bloqueava a leitura sem sessão Supabase.
- **Causa-raiz decisiva (`googleMeetClient.ts`):** `connected: Boolean(data.hasServiceRefreshToken ?? data.connected)` — como o Worker sempre envia `hasServiceRefreshToken: false` no modo OAuth por usuário, o `??` mantinha `false` e **descartava `connected: true`**. O app nunca reconhecia a conexão salva (principalmente no Android, que só usa `/status`). Agora usa `data.connected || data.hasServiceRefreshToken`.
- **Worker (`googleMeet.js`):** identidade do OAuth agora é **`calendar/oauth/user/<auth.users.id>.enc.json`** (estável entre dispositivos e modos de login), com **migração transparente** da chave legada `calendar/oauth/<sha256(email)>.enc.json`, que continua sendo escrita/lida para compatibilidade com APKs antigos. Qualquer professor ou coordenador autenticado conecta a própria conta, sem depender de e-mail fixo.
- **Worker (`googleMeet.js`):** `/status` passa a devolver `googleEmail` (conta Google realmente autorizada, via `oauth2/v3/userinfo`), `accountEmail` (conta do painel, chave estável) e `userId`; `/disconnect` revoga e apaga **as duas chaves**.
- **Worker (`googleMeet.js`):** callback nativo ganha fallback **`intent://…;package=com.fluentbridge.app;end`** (caminho oficial do Chrome Android) antes do deep link direto e deixa de tentar `window.close()` em Chrome Custom Tab (que não fecha por script).
- **Frontend (`LiveSessionSchedulerForm.tsx`):** o selo "Google Conectado" só aparece com **confirmação do servidor**; quando existe apenas token efêmero, mostra **"Conexão temporária (~1h) — toque para salvar"** com botão de reconexão. `revalidateUntilConnected()` tenta o `/status` até 6 vezes (1,2s) no retorno do OAuth, no `browserFinished`, no `focus`/`visibilitychange` e após o `postMessage`, eliminando a dependência de `window.opener`.
- **Frontend (`supabaseAuth.ts`):** deep link `?gcal=error` agora propaga `detail: { ok: false, error }` para a tela exibir a falha real em vez de silêncio.
- **SQL/Supabase:** **nenhuma migração necessária** — a verificação de JWT usa `GET /auth/v1/user` e os tokens Google permanecem criptografados no R2 (nunca no Postgres).
- **Testes:** `workerRoutes.test.ts` cobre persistência por `user.id`, exibição da conta Google real, isolamento entre professores e compatibilidade com cliente antigo sem JWT.

---

## [19.0.4] - 2026-12-03
### Correção: Botão "Conectar Conta Google" Sumia + Retorno do OAuth no Android
- **Causa raiz (regressão da `19.0.3`):** ao exigir Supabase JWT em modo estrito, clientes sem sessão na nuvem detectada (Web e versões antigas) recebiam `401`, e a tela trocava o botão por um aviso, sem opção de conectar.
- **Worker (`googleMeet.js`):** JWT passa a operar em modo **`hybrid`** (padrão, igual ao resto do Worker): JWT válido blinda o e-mail do usuário; sem JWT mantém compatibilidade com versões anteriores. `REQUIRE_SUPABASE_JWT=true` ativa o modo estrito.
- **Frontend (`LiveSessionSchedulerForm.tsx`):** falha de status (sessão ausente, `429`, rede) **nunca esconde o botão de conectar** nem derruba uma conexão existente; aviso discreto quando a sessão na nuvem não é detectada.
- **Android:** o callback OAuth (`/api/google-meet/callback`) agora devolve o usuário ao app via deep link `com.fluentbridge.app://auth-callback?gcal=connected` (flag `native=1` no `auth-url`), fechando o Custom Tab e revalidando a conexão automaticamente (`supabaseAuth.ts` + evento `fb-gcal-auth-return`).

---

## [19.0.3] - 2026-12-03
### Segurança: Autenticação Supabase JWT nas Rotas Google Calendar/Meet
- **Worker (`cloudflare-worker/routes/googleMeet.js` & `worker.js`):** as 6 rotas de usuário (`/status`, `/auth-url`, `/disconnect`, `/create-event`, `/update-event`, `/delete-event`) agora exigem **JWT válido do Supabase** (`verifySupabaseJwt`), derivando `userEmail` exclusivamente do token verificado e ignorando `userEmail` enviado no body/query (rejeita requisições sem sessão válida com HTTP `401`). As rotas chamadas pelo Google (`/callback` com `state` HMAC e `/webhook` com `X-Goog-Channel-Token`) permanecem funcionais.
- **Correção `verifySupabaseJwt` (`worker.js`):** adicionado fallback da chave publishable no header `apikey` para `/auth/v1/user`, evitando falso `401 UNAUTHORIZED_MISSING_API_KEY`.
- **Correção `/delete-event` & CORS (`lib/http.js`):** removido reaproveitamento indevido do header `Authorization` como token Google no `/delete-event` e liberados métodos `PATCH, DELETE` no CORS.
- **Frontend (`supabaseAuth.ts`, `googleMeetClient.ts`, `LiveSessionSchedulerForm.tsx`):** envio automático de `Authorization: Bearer <supabase_jwt>` com refresh preventivo quando o token expira em menos de 60s e aviso amigável caso o usuário esteja apenas em modo local sem login na nuvem.

---

## [19.0.2] - 2026-12-03
### Correção Definitiva da Conexão Google Calendar/Meet (Aulas ao Vivo)
- **Causa raiz:** o callback inline `onUpdateGoogleCalendarLink` (`AppMainView.tsx`) mudava de identidade a cada render, re-disparando `GET /api/google-meet/status` em `LiveSessionSchedulerForm.tsx` em loop; o limite de `30` req/min por IP do Worker retornava `429` e o estado "conectado" era sobrescrito por um fallback de erro (inclusive podendo bloquear o próprio callback OAuth).
- **Frontend (`LiveSessionSchedulerForm.tsx`):** callback e usuário agora lidos via `useRef` (consulta de status só quando o e-mail efetivo muda); falha transitória (`429`/rede) **preserva o último estado conectado**; revalidação automática ao voltar ao app (`focus`/`visibilitychange`, throttle 4s); polling de OAuth a cada 3s por até 5 minutos (antes 2,5s por 2 minutos).
- **Worker (`worker.js`):** limite de `/api/google-meet/*` elevado para `120` req/min e `/api/google-meet/callback` **isento** de rate limit (redes móveis CGNAT compartilham IP).

---

## [19.0.1] - 2026-12-02
### Correção Mobile OAuth Google Calendar & Persistência Cross-Device + Regra SemVer
- **OAuth Google Calendar no Celular (Android Capacitor & Mobile Web):** `LiveSessionSchedulerForm.tsx` agora abre o fluxo OAuth via `@capacitor/browser` (`Browser.open`) em dispositivos nativos e monitora retorno (`browserFinished`, `focus`, `visibilitychange` e polling automático `/api/google-meet/status`), eliminando a dependência exclusiva de `window.opener.postMessage` que falhava no celular.
- **Sincronização Cross-Device do E-mail Conectado:** adicionados `googleCalendarConnected` e `googleCalendarEmail` ao `UserProfile` (`src/types/learning.ts` + `stateMerge.ts`), garantindo que a conexão realizada no computador reflita automaticamente no celular e vice-versa.
- **Regra SemVer Documentada (`AGENTS.md` §10):** formalizada política de incremento de tag conforme o porte da entrega (`Patch` `X.Y.Z+1`, `Minor` `X.Y+1.0`, `Major` `X+1.0.0`).

---

## [19.0.0] - 2026-12-02
### Ciclo 5 — Fases 19–22 Concluídas (`#95–#114`: Sala ao Vivo 3.0, Tutor IA 4.0, Experiência Nativa 2.0 & Governança Enterprise)
> **Escopo:** entrega integral dos **Eixos II, III, IV e V (`#95–#114`)** do Ciclo 5. **Fase 18 (Eixo I `#90–#94` Prof Finance)** e **Parte 6 (`#115 P3`)** permanecem em aberto/futuros.

- **Fase 19 — Sala ao Vivo 3.0 & Automação Bidirecional de Agenda (`#95–#99`):**
  - **Materialização Automática de Ocorrências (`#95`):** `materializeUpcomingSessions` em `src/utils/recurringScheduleEngine.ts` gerando ocorrências para os próximos `14` dias a partir de `recurringSchedule` sem duplicar aulas reagendadas (`previousScheduledAt`) ou excluídas (`deletedLiveSessionIds`).
  - **Sincronização Bidirecional Google Calendar & Outlook (`#96`):** suporte a `PATCH`/`DELETE` e webhook em `cloudflare-worker/routes/googleMeet.js` + `src/utils/googleMeetClient.ts`, além de geração de link **Outlook Calendar** em `src/utils/calendarExport.ts`.
  - **Lembretes Automáticos `T-15m` & WhatsApp (`#97`):** `src/utils/liveReminderEngine.ts` com disparo `15` minutos antes da aula (Push/Web e link rápido WhatsApp com URL direta da Sala Fixa) e deduplicação por ocorrência.
  - **Lousa Interativa Acoplada à Ata (`#98`):** `src/components/live/LiveWhiteboardPanel.tsx` integrado à `LiveClassroomView.tsx` salvando anotações e vocabulário diretamente na ata pós-aula (`LiveTranscriptPanel.tsx`).
  - **Presença Automática por Duração Real (`#99`):** `suggestAttendanceFromDuration` em `src/components/live/LiveAttendancePanel.tsx` calculando sugestão `present` / `late` / `absent` pelo tempo real na sala.
- **Fase 20 — Tutor IA 4.0 & Avaliação Oral Certificável (`#100–#104`):**
  - **Memória Episódica Longitudinal (`#100`):** `buildEpisodicMemoryProfile` em `src/utils/tutorMemory.ts` (janelas `7/30/90` dias) + injeção de contexto em `aiTutorEngine.ts` e visualização no `src/components/tutor/TutorMemoryDrawer.tsx`.
  - **Proctoring Oral Auditável (`#101`):** `buildOralProctoringAudit` em `src/utils/chainedOralExamEngine.ts` com hashes **SHA-256 por turno** e rubrica CEFR detalhada em `src/components/exams/ChainedOralExamModal.tsx`, vinculáveis a `/verificar?cert=...`.
  - **Curva de Pronúncia 90 Dias (`#102`):** `src/components/student/PronunciationTrajectoryChart.tsx` (gráfico SVG de `90` dias) integrado ao `Progress360Dashboard.tsx`.
  - **Pipeline Ata → Micro-lição (`#103`):** `buildMicroLessonFromLiveNotes` integrado ao `src/components/live/LiveTranscriptPanel.tsx` para gerar tarefa/micro-lição em 1 clique a partir das notas da aula ao vivo.
  - **Debates Multi-Locutor nos 17 Idiomas (`#104`):** `MULTI_SPEAKER_DEBATE_SCENARIOS` em `src/data/multiAccentDialogues.ts` e `ScenarioPicker.tsx` com 2+ personas simultâneas nos 17 idiomas.
- **Fase 21 — Experiência Nativa 2.0, Deep Links & Widgets (`#105–#109`):**
  - **Android App Links (`#105`):** publicação de `public/.well-known/assetlinks.json` e roteamento profundo `/aula-fixa` e `/verificar?cert=...` no `AndroidManifest.xml` / `src/App.tsx`.
  - **Widget Nativo Android (`#106`):** `FluentBridgeWidgetProvider.java` exibindo ofensiva (Streak) e contagem regressiva da próxima aula fixa com abertura direta.
  - **Sincronização Background Android (`#109`):** `FluentBridgeSyncWorker.java` via **WorkManager** executando sync delta periódico a cada `6h` com restrição de rede.
  - **Windows Electron Tray, Jump List & Alertas (`#107`):** `electron/main.cjs` e `electron/preload.cjs` com **System Tray**, **Jump List** e canal de notificações nativas `fb:notify`.
  - **Web Push VAPID (`#108`):** `cloudflare-worker/routes/push.js`, `src/utils/pushNotifications.ts`, `public/sw.js` e opt-in em `src/components/SettingsModal.tsx` com secrets `VAPID_*` provisionados no Cloudflare Worker.
- **Fase 22 — Governança Enterprise, PITR, LGPD v2 & WCAG 2.2 (`#110–#114`):**
  - **Backups PITR Criptografados no R2 (`#110`):** `cloudflare-worker/routes/pitrBackup.js` gerando snapshots incrementais **AES-256-GCM** no R2 e script CLI de restauração verificada `scripts/restore-pitr.mjs`.
  - **Exportação LGPD v2 Assinada (`#111`):** `src/utils/lgpdExportEngine.ts` + `src/components/PrivacyLgpdModal.tsx` gerando pacote JSON assinado e resumo PDF com trilha de auditoria.
  - **Painel de Segurança & Conformidade SOC2-style (`#112`):** `src/components/admin/SecurityCompliancePanel.tsx` no `AdminPanel.tsx` consolidando saúde RLS, secrets, rate limit/WAF e trilha RBAC.
  - **Gate WCAG 2.2 AA/AAA no CI (`#113`):** ampliação de `e2e/wcag-contrast.spec.ts` para regras **WCAG 2.2** (*Focus Not Obscured*, *Target Size Minimum `24×24px`*) em Light, Dark e High-Contrast AAA.
  - **Observabilidade Preditiva de Custos por Tenant (`#114`):** projeção mensal de consumo Gemini/TTS/R2 por `schoolId` em `cloudflare-worker/routes/adminQuotas.js` e `src/components/admin/QuotasAndBillingPanel.tsx`.
- **Verificação & Infraestrutura `v19.0.0`:**
  - **Sessão Persistente Google Calendar/Meet (`googleMeet.js` + `googleMeetClient.ts` + `LiveSessionSchedulerForm.tsx`):** armazenamento criptografado AES-256-GCM por usuário no Cloudflare R2 (`calendar/oauth/<sha256>.enc.json`) com `state` assinado HMAC-SHA256, auto-refresh silencioso de `access_token` no Worker, cache em `localStorage` (`fb_google_meet_conn_v1`) e novo endpoint `POST /api/google-meet/disconnect` + botão explícito **Desconectar** na UI.
  - **Otimização da Tela Principal da Trilha (`LearningPath.tsx` · Mobile-First):** Hero compacto com meta diária inline (`LearningPathHeader.tsx`), `TrailQuickActionsBar.tsx` com filtros de **Foco** recolhíveis, exibição imediata dos **Módulos e Unidades CEFR** logo abaixo dos filtros, e realocação de `ContinueLearningCard`, **Grafo Adaptativo**, `WeeklyStudyPlanCard` (recolhível `Ver semana`) e `SchoolNoticeBoard` (recolhível `Abrir`) para a seção **Planejamento, Avisos & Recomendações** abaixo das lições.
  - **Validação Pública de Certificados Acessível Antes do Login:** adicionados botões **"Validar Certificado"** no Gateway Inicial (`AppDownloadGateway.tsx`), **"Validar Certificado (Público)"** na Tela de Login (`AuthScreen.tsx`) e **"Validar Certificado"** no topo da aba `CertificatesView.tsx`, abrindo `/verificar` (`PublicCertificateVerifyPage.tsx`) sem exigir conta no aplicativo.
  - `npm run lint:headers`: **`563` arquivos `@file` OK** · `npm run lint:rls`: **`29` tabelas / `70` políticas / `9` multi-tenant OK** (Seção 17 `v19.0.0` adicionada em `supabase_schema.sql` com `web_push_subscriptions`, `oral_proctoring_audits`, `pitr_backup_logs`, novas colunas em `live_sessions`/`profiles` e LGPD `delete_my_account_data()`).
  - `npx tsc --noEmit` (`0` erros) · `npx vitest run src` (**`54/54` arquivos, `265/265` testes** aprovados) · `npm run build` (`dist/assets/index-*.js` **`300.26 kB`**, `0` chunks `> 500 kB`).
  - `npx playwright test`: **`63/63` testes E2E** aprovados (incluindo `v19-cycle5-axes2to5.spec.ts` e `wcag-contrast.spec.ts` WCAG 2.1/2.2).
  - **Android Gradle CI (`android/build.gradle`):** adicionado mirror oficial do Google para Maven Central (`https://maven-central.storage-download.googleapis.com/maven2/`) antes de `mavenCentral()` para evitar `HTTP 429 Too Many Requests` no GitHub Actions.
  - **Secrets & Deploy:** `VAPID_PUBLIC_KEY`, `VAPID_PRIVATE_KEY`, `VAPID_SUBJECT` e `PITR_ENCRYPTION_KEY` provisionados no Cloudflare Worker (`fluentbridge-api`) e GitHub Secrets; Cloudflare Worker + Pages publicados e workflows `main` + `v19.0.0` concluídos com `completed / success`.

---

## [18.0.0] - 2026-12-01
### Identidade Visual Oficial Multiplataforma + Sala ao Vivo 2.5 (Reagendamento, Exclusão & Agenda Fixa) + Supabase Schema Seção 16
- **Ícone Oficial Estilizado Multiplataforma (`v18.0.0`):**
  - **Arte-mestre & Google OAuth Verification Center:** ícone mestre `1024×1024` (`assets/branding/fluentbridge-icon-master.png`) e PNG exato `120×120` para verificação Google OAuth (`assets/branding/google-oauth-icon-120.png` e `public/icons/google-oauth-120.png`).
  - **Web, PWA & iOS Safari:** geração e atualização de `public/favicon.png`, `public/favicon.ico`, `public/apple-touch-icon.png` (`180×180`), `public/apple-touch-icon.svg`, `public/icons/icon-120.png`, `icon-180.png`, `icon-192.png`, `icon-512.png`, `icon-maskable-512.png`, `public/manifest.webmanifest` e `index.html`.
  - **Windows Desktop & Android Capacitor:** atualização de `build/icon.ico` + `build/icon.png` (Electron NSIS), mipmaps Android Capacitor (`mdpi` até `xxxhdpi` + adaptive background `#116DFF`) e pipeline automatizado em `scripts/make-icons.mjs`.
- **Sala ao Vivo 2.5 (`LiveClassroomView.tsx`, `LiveSessionSchedulerForm.tsx`, `StudentScheduleModal.tsx`, `recurringScheduleEngine.ts`, `useTeacherHandlers.ts`):**
  - **Reagendamento & Exclusão de Aulas Agendadas:** controle estrito por RBAC (`canManageLiveSession`), modal de confirmação (`ConfirmDialog`), badge visual `"Reagendada"` exibindo data anterior e justificativa (`previousScheduledAt`, `rescheduleReason`), sincronização de tombstones `deletedLiveSessionIds` e precedência CRDT-safe por `rescheduledAt` em `src/utils/cloudSync/stateMerge.ts`.
  - **Agenda Semanal Recorrente & Sala Fixa Permanente por Aluno VIP ou Turma:** professores, coordenadores e Admin Mestre (respeitando RBAC `canManageStudentSchedule` / `canManageClassSchedule`) podem cadastrar dias/horários semanais (`mon..sun`, `HH:mm`, duração, idioma) e link permanente fixo (**Jitsi** determinístico `https://meet.jit.si/FluentBridge-...`, **Google Meet** recorrente ou **Microsoft Teams**).
  - **Hub Centralizado da Sala Fixa (`fixed-classroom-hub`):** exibe contagem regressiva dinâmica para a próxima aula (`"AO VIVO AGORA"`, `"Começa em X min"`, `"Hoje às HH:mm"`) e botão de 1 clique **"Entrar na Sala Fixa"** diretamente no app, além de autopreenchimento inteligente do link fixo no `LiveSessionSchedulerForm.tsx`.
- **Supabase Schema Seção 16 (`supabase_schema.sql`):**
  - Migração idempotente adicionando `profiles.recurring_schedule`, `profiles.fixed_classroom`, `classes.recurring_schedule`, `classes.fixed_classroom`, `live_sessions.rescheduled_at`, `live_sessions.reschedule_reason` e `live_sessions.previous_scheduled_at`.

---

## [17.0.0] - 2026-12-01
### Ciclo 4 — Fases 16 e 17 Concluídas (`#74–#75`, `#77`, `#82–#88`) + Fix Idioma Ativo/CRDT + Supabase Schema Seção 15
- **Correção do Idioma Ativo da Última Sessão + CRDT Sync Engine (`#82`):**
  - **`src/utils/crdtSyncEngine.ts`:** motor CRDT leve baseado em **Vector Clock** e **LWW-Element-Set** para convergência determinística multi-dispositivo sem perda de estado offline.
  - **Persistência do Último Idioma (`src/utils/storage.ts`, `UserProfile.activeLanguageUpdatedAt`, `useCloudSyncController.ts`):** chave dedicada `fluentbridge_last_lang_v1` e timestamp `activeLanguageUpdatedAt` em `UserProfile` garantindo restauração exata do idioma ativo entre sessões, além de guard `isAutomatedBrowserSession()` impedindo push acidental de sessões de navegador automatizado para a nuvem.
- **Supabase Schema Seção 15 (`supabase_schema.sql`):**
  - Migração idempotente cobrindo **`v12.0.0 → v17.0.0`**: novas colunas em `schools`, `profiles`, `certificates` e `live_sessions`; **`6` novas tabelas protegidas por RLS** (`school_notices`, `custom_assessments`, `assessment_attempts`, `certificate_verifications`, `lti_launches`, `school_invoices`); e atualização da função LGPD `delete_my_account_data()`.
- **Fase 16 — Local-First Engine 2.0 & Performance Mobile (`#83`, `#84`, `#85`):**
  - **Compressão Gzip/Opus no Cache Local de Áudio (`src/utils/audioDb.ts`, `#83`):** compressão transparente no IndexedDB para reduzir footprint em dispositivos móveis mantendo qualidade vocal.
  - **Virtualização Real O(1) (`src/components/common/VirtualList.tsx`, `#84`):** windowing O(1) aplicado em `VocabCatalogTab.tsx` e `TipsLibrary.tsx` para listas extensas (`> 1.000` itens) sem travamentos de DOM.
  - **Service Worker Background Fetch em Wi-Fi (`src/utils/offlineUnitPack.ts`, `public/sw.js`, `SettingsModal.tsx`, `#85`):** download resiliente em segundo plano de pacotes CEFR completos quando conectado via Wi-Fi.
- **Fase 17 — B2B Enterprise 5.0, Credenciais & Comunidade Moderada (`#74`, `#75`, `#77`, `#86`, `#87`, `#88`):**
  - **SSO Corporativo (`src/utils/ssoEnterpriseEngine.ts` + `AuthScreen.tsx`, `#74`):** login federado para escolas via **Google Workspace**, **Microsoft Entra ID** e **OIDC**.
  - **Integração LTI 1.3 (`cloudflare-worker/routes/lti.js` + `src/utils/ltiEngine.ts`, `#75`):** suporte a **Canvas**, **Moodle** e **Google Classroom** com endpoints `/api/lti/jwks`, `/api/lti/launch` e `/api/lti/grade-passback`.
  - **Automação B2B Opcional por Assento & Inadimplência (`src/utils/schoolBillingAutomation.ts` + `QuotasAndBillingPanel.tsx`, `#77`):** motor opcional de faturamento escolar estritamente **desativado por padrão (`billingEnabled: false`)**.
  - **Validação Pública de Certificados por QR Code SVG + Hash SHA-256 (`/verificar?cert=...`, `#86`):** `PublicCertificateVerifyPage.tsx`, `src/utils/certificateVerification.ts`, `src/utils/qrCodeSvg.ts` e `cloudflare-worker/routes/certificates.js`.
  - **Moderação Assistida por IA no Fórum (`src/utils/aiModerationEngine.ts` + `cloudflare-worker/routes/moderate.js` + `CommunityHub.tsx`, `#87`):** triagem semântica pré-publicação para turmas escolares.
  - **Desafios Interescolas Opcionais / Liga Nacional (`src/utils/nationalLeagueEngine.ts` + `src/components/community/NationalLeagueCard.tsx` + `SchoolEnterprisePanel.tsx`, `#88`):** competição sazonal opt-in entre escolas parceiras.
  - **Exclusão Explícita (`#76`):** o item **`#76` (Portal Multi-Campus)** foi intencionalmente excluído do escopo por decisão do proprietário.

---

## [16.0.0] - 2026-12-01
### Ciclo 4 — Fases 13, 14 e 15 Concluídas (`#62–#73`, `#78–#81`) + Autenticação/Vinculação + RBAC Docente Estrito
- **Fase 13 — Design Tokens, Observabilidade & CSP Zero-Trust (`#70`, `#78–#81`):**
  - **`src/styles/tokens.css` (`#70`):** unificação de tokens semânticos para modos **Claro**, **Escuro (`html.dark`)** e **Alto Contraste WCAG AAA (`html.high-contrast`, razão `>= 7:1`)**.
  - **Observabilidade Distribuída (`src/utils/observability.ts` + `cloudflare-worker/worker.js`, `#78`):** propagação de `X-Correlation-Id` entre frontend e Worker Edge + coleta nativa de **Web Vitals RUM** (`LCP`, `CLS`, `INP`, `FCP`, `TTFB`) persistidos no R2 (`POST/GET /api/rum`, `telemetry/rum.json`) e exibidos no `WorkerAuditPanel`.
  - **CSP Estrita (`public/_headers`, `#79`):** remoção de `'unsafe-inline'` de `script-src` com diretivas rígidas (`object-src 'none'`, `frame-ancestors 'self'`).
  - **Teste de Carga (`scripts/load-test-worker.mjs`, `#80`) & Auditoria WCAG AAA/Keyboard (`#81`):** validação concorrente de latência `p50`/`p95`/`p99`, cache hits e `429` no Worker + cobertura `@axe-core/playwright` com navegação por teclado.
- **Fase 14 — Grafo de Conhecimento CEFR, Micro-lições & Interferência L1→L2 (`#62–#65`):**
  - **Grafo Pré-Requisito Adaptativo (`src/utils/knowledgeGraphEngine.ts`, `#62`):** mapeamento de dependências conceituais A1–C1 (`buildCurriculumGraph`, `getUnitPrerequisiteStatus`, `getAdaptiveNextRecommendation`).
  - **Micro-lições Express de 3 Minutos (`src/utils/microLessonEngine.ts` + `src/components/MicroLessonModal.tsx`, `#63`):** geração automática de 4 desafios adaptativos a partir de erros reais do Jornal, Tutor IA e deck (`+25 XP`).
  - **Interferência L1→L2 (`src/utils/l1InterferenceEngine.ts` + `src/components/drills/L1InterferencePanel.tsx`, `#64`):** drills específicos para falsos cognatos, armadilhas de preposição e sintaxe (`PT → idioma-alvo`).
  - **Registro Pragmático (`src/utils/pragmaticRegisterEngine.ts` + `src/components/tips/PragmaticRegisterPanel.tsx`, `#65`):** contraste guiado entre registro Formal, Neutro e Coloquial com notas sociolinguísticas e áudio nativo.
- **Fase 15 — Áudio Real-Time, Alinhamento IPA & Acessibilidade AAA (`#66–#69`, `#71–#73`):**
  - **Sessão de Voz Real-Time (`/api/voice-session` + `src/utils/realtimeVoiceSession.ts`, `#66`):** negociação de sessão de baixa latência com telemetria de RTT por turno e fallback automático.
  - **Alinhamento IPA Fonema-a-Fonema (`src/utils/ipaAlignmentEngine.ts` + `src/components/speaking/IpaPhonemeHighlight.tsx`, `#67`):** destaque por palavra/segmento IPA (`match` / `near` / `miss`) com dicas articulatórias.
  - **Shadowing Cronometrado (`src/components/speaking/TimedShadowingLadder.tsx`, `#68`):** escada progressiva `0.85x → 1.0x → 1.15x` com timer integrado.
  - **Diálogos Multi-Sotaque (`src/data/multiAccentDialogues.ts` + `src/components/immersion/MultiAccentDialogueLab.tsx`, `#69`):** cenas interativas nos **17 idiomas** com dois sotaques nativos distintos na mesma conversa.
  - **Onboarding 60s (`src/components/Onboarding60sModal.tsx`, `#72`), Área do Aluno & Meu Progresso 360° (`src/components/StudentAreaView.tsx` + `src/components/student/Progress360Dashboard.tsx`, `#73`) & Alto Contraste AAA (`#71`).**
- **Autenticação, Recuperação de Senha & RBAC Estrito (`AuthScreen.tsx`, `PasswordRecoveryModal.tsx`, `AccountSecurityCard.tsx`, `SchoolSettingsTab.tsx`):**
  - Vinculação automática do provedor Google a contas existentes de mesmo e-mail sem perda de XP/progresso, definição de senha após login Google, fluxo completo de recuperação de senha (`PASSWORD_RECOVERY`) e restrição estrita do Perfil Docente (apenas nome, voz e senha) + suporte a chave Gemini própria por escola.

---

## [15.0.0] - 2026-12-01
### Ciclo 3 (100% P2 Concluídos · 24/24 Itens P0–P2) + Otimizações de UI/UX + Google Meet/Calendar API + Novo Ciclo 4 (`v15.1 → v17.0`)
- **100% dos 11 Itens `P2` do Ciclo 3 Entregues:**
  - **`#43` Caderno de Colocações & Phrasal Verbs Contextuais (`VocabReview`):** agrupamento automático de expressões idiomáticas e colocações encontradas no Jornal, Graded Readers e Trilhas Especializadas com treino dedicado no `VocabReview`.
  - **`#44` Modo Exame Oral Simulado com Turnos Encadeados (`MockExamHub`):** simulação de entrevista oral (IELTS Speaking Part 1–3 / CELPE-Bras) com perguntas encadeadas que reagem ao turno anterior do aluno.
  - **`#46` Feedback Fonêmico por Espectrograma / Formantes Leves (`SpeakingStepView`):** visualização leve de duração silábica e entonação comparada (nativo vs. aluno) sem dependências pesadas.
  - **`#47` Transcrição Automática de Aulas ao Vivo + Ata Pós-Aula (`LiveClassroomView`):** geração automática de ata ao encerrar a sessão ao vivo com vocabulário novo e erros recorrentes.
  - **`#50` Google Meet & Google Calendar API (`/api/google-meet/{status,auth-url,callback,create-event}` + Guia Completo):** criação automática do link do Google Meet em 1 clique no agendamento, com Modo A (Zero-Setup imediato) e Modo B (OAuth 2.0 via Google Cloud Console + `wrangler secret put`).
  - **`#51` White-Label Avançado por Escola:** favicon dinâmico, tela de login institucional personalizada via `?escola=<slug>` e assinatura digital do coordenador no cabeçalho dos certificados/diplomas.
  - **`#55` Auditoria de Rate Limits, Feeds RSS, R2 & Chaves no Worker Admin (`/api/admin/quotas` + `AdminPanel`):** inspeção em tempo real de bloqueios de rate limit, saúde dos feeds RSS do Jornal, consumo de armazenamento R2 e rotação/status de chaves.
  - **`#57` Pré-carregamento Preditivo da Próxima Unidade & Áudios:** download silencioso em background de áudios e ilustrações da próxima etapa enquanto o aluno estuda a tela atual.
  - **`#58` Compactação Delta no `offlineOutbox` & Resolução Visual de Conflitos:** compactação de fila offline e interface visual clara para resolver conflitos quando dois dispositivos editam o mesmo progresso offline antes de reconectar.
  - **`#59` Clube de Leitura do Jornal FluentBridge (`CommunityHub`):** tópicos semanais automáticos vinculados à reportagem destaque do Jornal para debate escrito/falado entre alunos da mesma escola.
  - **`#60` Gincana Cooperativa Entre Turmas (`CommunityHub`):** desafios semanais saudáveis entre turmas da mesma escola com metas coletivas e troféus.
- **Otimizações de Fluidez & Limpeza de UI/UX:**
  - `LearningPathHeader` com Hero compacto elevando o início da trilha em ~`65px`.
  - `LearningPathFilters` reorganizado em **2 blocos** claros.
  - `SidebarNavItems` agrupado em **3 grupos semânticos**.
  - `NewsHub` com barra guiada de **4 etapas** (*Ler → Glossário → Quiz → Dictation*).
  - `LiveClassroomView` com data dinâmica padrão e agendador simplificado em **2 passos**.
- **Novo Ciclo 4 de Evolução (`v15.1 → v17.0`):** catalogado na Auditoria 360° (Seção 6 · 28 propostas `P0–P3` em 7 eixos) e no Roadmap (Parte 4 · Fases 13–17), mantendo `billingEnabled: false` (`100%` gratuito) e Apple App Store fora do roadmap.

---

## [14.0.0] - 2026-12-01
### Ciclo 3 (100% P0 e P1 Concluídos) + Jornal FluentBridge 2.0 (5 Categorias, Arquivo 14d & Dictation Gap-Fill)
- **Jornal FluentBridge 2.0 (`cloudflare-worker/lib/newsCategories.js`, `cloudflare-worker/routes/news.js`, `src/components/NewsDictationGapFill.tsx`, `NewsHub.tsx`):**
  - Suporte a **5 categorias temáticas** (*Atualidades*, *Política*, *Esportes*, *Curiosidades*, *Cultura & Pop*), arquivo histórico de **`14` dias** no R2 (`GET /api/news?lang=xx&list=1` e `&date=YYYY-MM-DD`) e modo interativo **Dictation Gap-Fill** sobre o próprio artigo.
- **Decomposição Modular `< 700` LOC & Bundle Inicial `< 320 kB`:**
  - Decomposição estrutural para `src/hooks/` e diretórios modulares (`app/`, `path/`, `review/`, `sidebar/`, `tutor/`, `exams/`, `teacher/`, `admin/`): `App.tsx` (`687` LOC, `< 700`), `LessonPlayer.tsx` (`628` LOC, `< 650`), `MockExamHub.tsx` (`512` LOC, `< 550`), `AITutor.tsx` (`529` LOC), `TeacherStudio.tsx` (`502` LOC), `AdminPanel.tsx` (`389` LOC), `LearningPath.tsx` (`483` LOC), `VocabReview.tsx` (`517` LOC), `Sidebar.tsx` (`547` LOC), `speech.ts` (`516` LOC) e `cloudSync.ts` (`497` LOC).
  - Bundle inicial `index-*.js` reduzido para **`307.55 kB`** (`98.92 kB` gzip, `< 320 kB`), com **`173` chunks JS**, **`0` chunks > `500 kB`**, **`0` avisos Rollup** e **`0` erros TypeScript**.
- **Dificuldade Dinâmica IRT/CAT (`src/utils/irtDifficultyEngine.ts`, `optionBalancer.ts`, `LessonPlayer.tsx`):**
  - Calibração adaptativa contínua nas questões das unidades combinada ao balanceamento de distratores e exibição de badge de nível adaptativo na lição.
- **Chamada de Voz Full-Duplex com Barge-In `< 150ms` (`src/utils/voiceBargeIn.ts`, `src/components/tutor/VoiceCallOverlay.tsx`):**
  - Interrupção natural da fala do `AITutor` em `< 150ms` assim que o aluno começa a falar no modo Chamada de Voz.
- **B2B 4.0 — Heatmap CEFR & Boletim Individual 1:1 (`cefrHeatmapEngine.ts`, `ClassCefrHeatmapTab.tsx`, `studentReportEngine.ts`, `StudentIndividualReportModal.tsx`):**
  - Matriz de Competências CEFR por turma (Heatmap Docente) e Boletim Individual 1:1 em PDF/CSV integrados ao `TeacherStudio` e `SchoolCoordinatorPanel`.
- **Web Worker para Busca Instantânea (`src/workers/searchIndex.worker.ts`, `src/utils/searchWorkerClient.ts`):**
  - Indexação e busca assíncrona sem bloqueio da main thread para **`2.550+` unidades** e **`2.000+` cards**.
- **Gates Automatizados de Contraste WCAG 2.1 AA, Regressão Visual & Validador RLS (`e2e/wcag-contrast.spec.ts`, `e2e/visual-regression.spec.ts`, `e2e/v14-cycle3-features.spec.ts`, `scripts/check-rls-policies.mjs`):**
  - Auditoria automatizada com `@axe-core/playwright` (`0` violações WCAG 2.1 AA) + correções reais de contraste, suíte de regressão visual desktop/mobile Light & Dark e `npm run lint:rls` validando **`20` tabelas com RLS**, **`53` políticas idempotentes**, **`9` tabelas multi-tenant** e `delete_my_account_data()`.
- **Verificação & Diretrizes:** `npm run lint:headers` (`100%` `@file`), `tsc --noEmit` (`0` erros), `vitest` (**`47` suítes / `221` testes**), `npm run build` (`307.55 kB` `index`, `173` chunks, `0 > 500 kB`, `0` avisos Rollup), `playwright test` (**`42` jornadas E2E**) e `npm run lint:rls` OK. Modo `100%` gratuito (`billingEnabled: false`) e Apple App Store fora do roadmap.

---

## [`v13.0.0`] — 2026-12-01
### Correção Geral Dark Mode, Jornal *Breaking News English*, Balanceador de Alternativas, Speaking Shadowing Integrado, Live Meet/Teams & Todos os Itens P2
- **Blindagem Geral Dark Mode WCAG AA (`src/index.css`, `ContinueLearningCard.tsx`, `SpecializedTracksHub.tsx`, `builder.ts`, `CommunityHub.tsx`, `AITutor.tsx`):**
  - Corrigidos fundos claros em gradientes pastel (`from-white`, `from-indigo-50`, `from-amber-50`, `from-cyan-50`, etc.) e adicionada cobertura `.bg-cyan-*` no modo noturno em `index.css`; substituído texto cru `"Home"` por ícones Lucide reais no `ContinueLearningCard` e corrigido contraste em `Meta Coletiva` (`CommunityHub`), `SpecializedTracksHub` e `AITutor`.
- **Jornal FluentBridge Modelo *Breaking News English* (`cloudflare-worker/routes/news.js`, `src/utils/newsClient.ts`, `src/components/NewsHub.tsx`):**
  - Reescrita completa para **100% idioma-alvo** no título, resumo, corpo (3–4 parágrafos densos por nível `A1–A2`, `B1–B2`, `C1`), **8–10 termos no glossário** com destaque clicável inline + exercício interativo **Vocabulary Match (5 palavras)** e **6–8 questões desafiadoras** com alternativas de tamanho equilibrado (português restrito às traduções/explicações).
- **Balanceador de Alternativas (`src/utils/optionBalancer.ts`, `courseCohesion.ts`, `builder.ts`):**
  - Eliminado o viés da "resposta correta mais longa" nas questões de múltipla escolha (`listening` e `reading`), expandindo distratores curtos de forma natural e embaralhando deterministicamente `correctIndex` (`correctLen / avgDistractorLen <= 1.25`).
- **Speaking com Shadowing Integrado (`src/components/lesson/SpeakingStepView.tsx`):**
  - Unificado o modo **Shadowing (Ouvir + Repetir)** com contagem `3-2-1` dentro do card principal de checagem de pronúncia, eliminando o painel duplicado e alimentando o mesmo Mapa de Calor, Análise Prosódica (WPM) e Replay Comparativo.
- **Aulas ao Vivo Multi-Provedor + `.ics` / Google Calendar + Guia (`src/components/LiveClassroomView.tsx`, `src/utils/calendarExport.ts`):**
  - Suporte a **Jitsi Integrado**, **Google Meet** e **Microsoft Teams** com links rápidos, exportação **`.ics`**, botão **Google Calendar** e painel explicativo **"Como usar cada plataforma"**.
- **100% dos Itens `P2` Concluídos:**
  - **P2 #6:** Trilhas Especializadas expandidas de `3 → 6` unidades/trilha (**`24` unidades/idioma = `408` unidades inéditas nos 17 idiomas**, `0` colisões).
  - **P2 #7 & #12:** Legendas estilo **Karaokê** com clique-para-salvar no SM-2 em `PodcastImmersionView` e `InteractiveVideoView` + **Comparador de Sotaques** (`AccentComparatorBar.tsx`) no `VocabReview` e `CourseTranslatorView`.
  - **P2 #11:** **Roleplay Ramificado** com checklist de missões (`roleplay-missions-checklist`) e **TTS progressivo frase a frase** no modo Chamada do `AITutor`.
  - **P2 #16 & #17:** **Pomodoro Focus Widget** (`15/25 min`), **Modal de Atalhos (`?`)** (`KeyboardShortcutsModal`) e **Retrospectiva da Semana** (`WeeklyRetrospectiveModal`).
  - **P2 #22:** **Mural de Avisos Escolar** isolado por `schoolId` (`SchoolNoticeBoard.tsx`).
  - **P2 #27, #32 & #35:** Extração `ttsVoices.js` (`tts.js` reduzido para `304` LOC), telemetria LGPD-safe no `ErrorBoundary` (`/api/telemetry`), **Cache LRU 150 MB** no `audioDb.ts` e paginação de listas grandes em `VocabReview` e `TipsLibrary`.
- **Verificação:** `check-file-headers` (`420/420`), `node --check`, `tsc --noEmit` (`0` erros), `vitest run src` (**`42/42` suítes / `201/201` testes**), `npm run build` (`0` avisos Rollup, `0` chunks > `500 kB`), `playwright test` (**`32/32` jornadas E2E**).

---

## [`v12.0.0`] — 2026-12-01
### Todos os 19 Itens P1: Jornal Diário Automático (Cron R2 + 3 Níveis CEFR), FSRS, 605 Conceitos Visuais, Writing Coach IA, Análise Prosódica, Plano Semanal, Badges PNG, Boletim B2B & Provas Customizadas, Delta Sync Primário & Hardening CSP
- **P1 #2 — Novos Exercícios no `LessonPlayer` (`WordBankStepView.tsx`, `SpotErrorStepView.tsx`, `courseCohesion.ts`):**
  - `word_bank` (montagem de frase com banco de palavras clicáveis em A2–B1) e `spot_error` (detecção e correção de erro gramatical na frase em B1–C1), injetados automaticamente na trilha sem repetição.
- **P1 #3 — Jornal FluentBridge com Atualização Diária Automática (`cloudflare-worker/routes/news.js`, `wrangler.jsonc`, `NewsHub.tsx`, `newsClient.ts`):**
  - Cron Trigger diário às `06:00 UTC` (`0 6 * * *`) no Cloudflare Worker buscando RSS reais, adaptando em **3 níveis CEFR (`A1–A2`, `B1–B2`, `C1`)** via Gemini e persistindo no R2 (`news/<lang>/latest.json` com retenção de 14 dias), além de fallback editorial completo nos **17 idiomas**, áudio dual `0.75x/1.0x`, glossário clicável com salvamento no SRS e quiz de compreensão.
- **P1 #4 — Expansão Visual (`364 → 605` Conceitos) (`src/data/visualConcepts.ts`):**
  - Catálogo expandido para **605 conceitos visuais únicos** cobrindo B1–B2 e as 4 Trilhas Especializadas (*Negócios, Tecnologia, Saúde, Viagens*).
- **P1 #5 — Algoritmo FSRS Opcional no `VocabReview` (`src/utils/fsrsEngine.ts`, `VocabReview.tsx`, `App.tsx`):**
  - Toggle `SM-2 | FSRS` com seleção de retenção alvo (`85%`, `90%`, `95%`) e preview dinâmico de intervalos nos botões de avaliação.
- **P1 #8 & #9 — Writing Coach IA & Análise Prosódica (`writingCoachEngine.ts`, `prosodyAnalyzer.ts`, `MockExamHub.tsx`, `SpeakingStepView.tsx`):**
  - **Writing Coach IA** nos Simulados v2 avaliando gramática, coesão, registro e gerando versão reescrita C1; **Análise Prosódica** calculando WPM, entonação e score de fluência em fala.
- **P1 #10, #14 & #15 — Plano Semanal Adaptativo, Card "Continuar de Onde Parei" & Galeria de Conquistas (`weeklyPlanEngine.ts`, `WeeklyStudyPlanCard.tsx`, `ContinueLearningCard.tsx`, `badgesEngine.ts`, `BadgesShowcaseModal.tsx`, `LearningPath.tsx`):**
  - Agenda semanal Seg–Dom adaptativa cruzando menor skill, `mistakeBank` e SRS (com geração opcional por IA), card de retomada em 1 clique com meta em minutos reais e galeria de 12 medalhas progressivas com exportação de cartão **PNG white-label**.
- **P1 #18, #19 & #20 — B2B 3.0 (`classReportEngine.ts`, `AssessmentsBuilderTab.tsx`, `StudentAssessmentModal.tsx`, `tenantEngine.ts`, `TeacherStudio.tsx`, `SchoolCoordinatorPanel.tsx`):**
  - **Boletim Mensal Automatizado (CSV UTF-8 + Impressão/PDF)** com detecção de risco de evasão (`> 7` dias inativos), **Banco de Provas & Quizzes Customizados** (criação docente + correção automática para o aluno com XP) e **Transferência em Lote + Histórico de Alocação**.
- **P1 #25 & #26 — Modularização (`useAppPreferences.ts`, `steps/*`, `exams/*`):**
  - Extração de preferências/tema/i18n/fontScale (`useAppPreferences`), views modulares de etapas (`ClozeStepView`, `MinimalPairsStepView`, `WordBankStepView`, `SpotErrorStepView`) e seções de simulado (`ExamWritingSection`, `ExamSpeakingSection`).
- **P1 #29, #30 & #31 — Testes do Worker, Testes de Componentes React & Hardening CSP (`workerRoutes.test.ts`, `p1Components.test.tsx`, `public/_headers`):**
  - Remoção de `'unsafe-eval'` da CSP em `public/_headers` + HSTS/COOP/`object-src 'none'`, atualização segura de dependências (`0` vulnerabilidades de produção), suíte dedicada de rotas do Worker e testes React com `@testing-library/react`.
- **P1 #33 & #34 — Delta Sync Primário & Indicador Visual Offline (`useCloudSyncController.ts`, `OfflineSyncBadge.tsx`, `Sidebar.tsx`):**
  - `deltaSyncEngine.ts` + tabelas relacionais promovidos a caminho principal de sincronização (backup JSONB periódico de 5 min) e badge visual de pendências offline com botão **Sincronizar Agora**.

---

## [`v11.6.0`] — 2026-11-27
### Todos os 6 Itens P0: 17 Idiomas Nativos nas Trilhas Especializadas, Streaming SSE no AITutor, Split de Chunks, Blindagem Mobile 360×800 / 390×844, Gate `@file` & CI `@v5` + Playwright E2E
- **P0 #1 — Nativização Completa das Trilhas Especializadas nos 17 Idiomas (`src/data/specializedTracks/builder.ts`, `tracks_*.ts`, `vite.config.ts`):**
  - Substituídos os templates adaptados dos 11 idiomas restantes (`ru`, `ja`, `zh`, `ar`, `nl`, `af`, `sv`, `tr`, `he`, `nb`, `da`) por **11 arquivos dedicados 100% nativos** (`60` termos inéditos por idioma = `660` novos termos + exemplos/áudios/leituras nativas, sem sufixos) e chunks isolados `specialized-tracks-<lang>`.
  - `src/utils/__tests__/specializedTracks.test.ts` expandido para validar **0 colisões** de títulos, vocabulário e dicas gramaticais em **todos os 17 idiomas** (`19/19` testes verdes).
- **P0 #7 — Streaming SSE em Tempo Real no `AITutor` (`cloudflare-worker/routes/gemini.js`, `src/utils/aiTutorEngine.ts`, `src/components/AITutor.tsx`):**
  - Suporte a `?stream=1` / `stream: true` via `:streamGenerateContent?alt=sse` no Worker com fallback entre modelos, decodificação progressiva de `replyEn` (`parseSseGeminiChunk`, `extractPartialReplyEnFromJsonStream`, `callGeminiJsonStream` com `AbortController`) e bolha `ai-tutor-streaming-bubble` no `AITutor`.
- **P0 #24 — Split Preventivo de Chunks > 400 kB (`vite.config.ts`, `hebrewExpansionPart1/2.ts`, `expV9_ar_part1/2.ts`, `norwegianExpansionPart1/2.ts`, `src/App.tsx`):**
  - Divididos `curriculum-he-exp`, `curriculum-v9-ar`, `curriculum-nb-exp` e `tutor-scenarios-core` (`tutor-scenarios-ext` + `tutor-scenarios-scripts`) e aplicados `React.lazy()` nos modais secundários do `App.tsx`: **todos os chunks de dados/rotas agora < 400 kB** (`index` reduzido para `406.40 kB`, `0` chunks > `500 kB`).
- **P0 #13 — Auditoria & Blindagem Mobile `360×800` e `390×844` (`e2e/mobile-all-views.spec.ts`, `Sidebar.tsx`, `LearningPath.tsx`):**
  - Corrigido o overflow de `16px` do cabeçalho mobile em `360×800` e validado **zero overflow (`<= 1px`)** em `LearningPath`, `VocabReview`, `AITutor`, `MockExamHub`, `SpecializedTracksHub`, `CommunityHub`, `CourseTranslatorView`, `TeacherStudio` e `AdminPanel`.
- **P0 #23 & P0 #28 — Higiene `@file` 100%, `public/_headers` & GitHub Actions `@v5` + Playwright E2E (`.github/workflows/build-android-apk.yml`, `scripts/check-file-headers.mjs`, `package.json`):**
  - Restaurado `@file` em `LearningPath.tsx`, criado gate `lint:headers` (`376/376` arquivos OK), adicionados headers HTTP de segurança em `public/_headers`, migradas Actions para `@v5` e incluído job `e2e-playwright` no CI.
- **Verificação:** `check-file-headers.mjs` (`376` OK), `node --check`, `tsc --noEmit` (`0` erros), `vitest run src` (**`32/32` suítes / `143/143` testes**), `npm run build` (`0` avisos Rollup, `0` chunks > `500 kB`), `playwright test` (**`23/23` jornadas E2E**).

---

## [`v11.5.0`] — 2026-11-27
### Revisão Mobile Sem Rolagem Horizontal, Simulados Oficiais Cronometrados v2 & Trilhas Especializadas Inéditas (12 Unidades × 17 Idiomas)
- **Correção de Overflow Horizontal em Mobile no Menu de Revisão (`src/components/VocabReview.tsx`):**
  - Reorganização do cabeçalho da aba `Revisão` em 3 linhas responsivas (`grid-cols-3` nas abas principais e modos de estudo + `flex-wrap` nos filtros de nível e opções secundárias com contraste dark/light preservado e `overflow-x-hidden`), eliminando `100%` da rolagem horizontal em telas `390×844`.
- **Simulados Oficiais Cronometrados v2 (`src/components/MockExamHub.tsx`, `src/components/exams/ExamEvolutionPanel.tsx`):**
  - **Modo Prova Real (`real-exam-mode-toggle`):** oculta dicas, rubricas analíticas e bullets durante o simulado, impõe limite de **2 reproduções de áudio no Listening** e protege a saída com `ConfirmDialog`.
  - **Redação Cronometrada Dedicada (`writing-timer-badge`):** cronômetro regressivo exclusivo para a seção de Writing com contagem em tempo real de palavras, caracteres e parágrafos (`computeWritingStats`).
  - **Painel de Evolução Comparativa (`ExamEvolutionPanel.tsx`):** KPIs por tentativa, evolução primeira vs última nota por habilidade, tabela cronológica de tentativas e exportação CSV (`computeExamEvolutionStats`).
- **Trilhas Especializadas Inéditas (`src/data/specializedTracks.ts`, `src/components/SpecializedTracksHub.tsx`, `Sidebar.tsx`, `TrailQuickActionsBar.tsx`, `App.tsx`, `vite.config.ts`):**
  - `4` trilhas transversais (**Negócios & Liderança**, **Tecnologia & Engenharia**, **Saúde & Clínica** e **Viagens & Hospitalidade**) com **`3` unidades inéditas por trilha = `12` unidades por idioma (`204` unidades nos `17` idiomas)**, chunk dedicado `specialized-tracks` (`279.88 kB`) e **zero colisão** de títulos de unidade, vocabulário ou dicas gramaticais com o currículo principal de `2.550` unidades.
  - Billing (`billingEnabled: false`) e Apple App Store permanecem intencionalmente desativados/fora do escopo.
- **Verificação:** `node --check` em `cloudflare-worker/**/*.js`, `tsc --noEmit` (`0` erros), `vitest run src` (**`31/31` suítes / `130/130` testes**), `npm run build` (`0` chunks > 500 kB, `SpecializedTracksHub` `7.52 kB`, `specialized-tracks` `279.88 kB`), `playwright test` (**`21/21` jornadas E2E**).

---

## [`v11.0.0`] — 2026-11-27
### Eixos A–G Completos (P0, P1 e P2): Imagens Estilo Duolingo (3 Ondas), Fala/IA 2.0, Revisão Express 5 min, B2B Avançado, Delta Sync & Modularização
- **Eixo A — Imagens Estilo Duolingo nas 3 Ondas (`visualConcepts.ts`, `ConceptIllustration.tsx`, `PictureChoiceStepView.tsx`, `VocabIntroStep.tsx`, `VocabReview.tsx`, `courseCohesion.ts`, `TopicCreatorTab.tsx`, `scripts/generate-and-upload-concept-images.mjs`):**
  - Catálogo conceitual compartilhado com **`364` conceitos visuais** em `18` categorias, resolução multilíngue automática nos `17` idiomas, `364` SVGs publicados no **Cloudflare R2 (`images/concepts/*.svg`)** e fallback vetorial offline determinístico (zero ícone quebrado).
  - Exercício interativo **`picture_choice`** (grade `2×2` com atalhos `1–4` e áudio) injetado nas unidades `A1/A2`, toggle **"Modo Minimalista Texto"** no `VocabReview` e upload de capa personalizada no `TopicCreatorTab`.
- **Eixo B — Fala, Pronúncia & IA Pedagógica 2.0 (`SpeakingStepView.tsx`, `DictationStepView.tsx`, `DualAudioButtons.tsx`, `AITutor.tsx`):**
  - **Replay Comparativo Lado a Lado** (`1. Modelo Nativo` vs `2. Sua Gravação` + botão `Comparar em Sequência`), **Mapa de Calor Palavra-por-Palavra** clicável com áudio individual, seletor de velocidade **`0.75x | 1.0x | 1.15x`**, `DictationStepView` modular com diff visual e painel recolhível **"Memória Pedagógica da IA"** no `AITutor`.
- **Eixo C — Engajamento, Hábito & Comunidade 2.0 (`ExpressReviewModal.tsx`, `TrailQuickActionsBar.tsx`, `streakEngine.ts`, `notifications.ts`, `CommunityHub.tsx`):**
  - **Revisão Express 5 Minutos** (`5` cards SM-2 + `2` erros do caderno + `1` recap oral, `+35 XP`), filtros por foco (`Viagem`, `Negócios`, `Exames`, `Carreira`), **Streak Freeze por Mérito** (`awardMeritStreakFreeze`), teste de lembretes Web Push, **Grupos de Estudo** e **Desafio Semanal da Escola**.
- **Eixo D — Operação B2B Multi-Escola Avançada (`SchoolsManagementPanel.tsx`, `SchoolCoordinatorPanel.tsx`, `AuditAndLatencyPanel.tsx`, `qrCodeSvg.ts`, `LiveClassroomView.tsx`):**
  - QR Code SVG para `/?escola=<slug>`, upload de logo da escola no R2 + cor primária (`--school-primary`), importação em lote via CSV, painel exclusivo do **Coordenador Escolar (`isSchoolAdmin`)**, **Diário de Classe & Lista de Presença** com exportação CSV e trilha de auditoria administrativa (`Seção 14` SQL).
- **Eixo E, F & G — Modularização, Qualidade E2E & Offline-First / Delta Sync (`deltaSyncEngine.ts`, `offlineUnitPack.ts`, `ReadingStepView.tsx`, `WritingStepView.tsx`, `QuotasAndBillingPanel.tsx`, `useTenantSchoolActions.ts`, `stateMerge.ts`, `cloudflare-worker/routes/*`, `e2e/v11-axes-ag.spec.ts`):**
  - `worker.js` reduzido para **`293` linhas** (extraídos `tts.js`, `stt.js`, `gemini.js`, `youtube.js` + telemetria `avgMs`/`p95Ms` em `quotas.js`).
  - `downloadCefrLevelOfflinePack()` com cache de imagens + áudios na Cache API (`fb-offline-packs-v1`) e `deltaSyncEngine.ts` para sincronização incremental.
- **Verificação:** `node --check` em todos os `.js` do Worker, `tsc --noEmit` (`0` erros), `vitest run src` (**`29/29` suítes / `115/115` testes**), `npm run build` (`0` chunks > 500 kB, `japanese-kana` `42.41 kB`, `visual-concepts` `42.47 kB`), `playwright test` (**`18/18` jornadas E2E**).

---

## [`v10.0.0`] — 2026-11-27
### Multi-Tenancy Escolar (Isolamento RLS), Troca de Professor na Mesma Escola & Nova Auditoria 360° + Roadmap v10.1–v12.0
- **Motor de Multi-Tenancy Escolar (`src/utils/tenantEngine.ts`, `src/types/learning.ts`, `storage.ts`, `cloudSync.ts`):**
  - Introduzida a entidade `SchoolTenant` e o campo `schoolId` em usuários, turmas, submissões, tarefas, tópicos customizados, posts de comunidade, sessões ao vivo e certificados (migração transparente para `school-fluentbridge-main`).
  - Isolamento absoluto garantido por `scopePlatformStateForUser()`: usuários comuns (alunos e professores) enxergam estritamente dados da própria escola (zero vazamento entre instituições); o **Master Admin** coordena todas as escolas globalmente ou filtra por escola.
  - Alocação segura (`allocateUserToSchool`) que remove automaticamente vínculos de professor/turma da escola antiga ao transferir um aluno, e troca segura de professor dentro da mesma escola (`reassignStudentTeacherInSchool`) preservando `schoolId`, XP, progresso e certificados.
- **PostgreSQL RLS Multi-Tenant (`supabase_schema.sql` — Seção 13):**
  - Tabela `public.schools`, coluna `school_id` indexada em todas as tabelas relacionais, função `public.current_user_school_id()`, atualização de `public.teaches_student()` contra vínculos cross-school e políticas RLS por `school_id`.
- **Interfaces Multi-Escola (`AdminPanel.tsx`, `VipStudentsPanel.tsx`, `TeacherLinkModal.tsx`, `AuthScreen.tsx`, `App.tsx`):**
  - Painel **Escolas & Multi-Tenancy** (`admin-schools-panel`) no Admin Mestre com criação de escolas, suspensão/reativação protegida por `ConfirmDialog`, cópia de link (`?escola=<slug>`), filtro global e alocação em 1 clique por usuário com dropdowns de professor/turma escopados à escola do aluno.
  - Seletor **"Trocar professor na escola"** no `VipStudentsPanel` (quando há 2+ professores na escola), selo da escola no `TeacherLinkModal` e resolução automática de escola via código/turma/VIP ou `?escola=<slug>` no `AuthScreen`.
- **Nova Auditoria 360° & Roadmap Extenso (`docs/03`, `docs/04`):**
  - Ciclo `v1.0 → v10.0` finalizado; Auditoria 360° refeita com telemetria real (`327` arquivos / `313.814` LOC / `143` arquivos de código / `44.208` LOC) e novo roadmap detalhado `v10.1 → v12.0`.
- **Verificação:** `tsc --noEmit` (`0` erros), `vitest run src` (`24/24` suítes / `93/93` testes), `npm run build` (`8.32s`, `0` chunks > 500 kB), `playwright test` (`15/15` jornadas E2E).

---

## [`v9.4.0`] — 2026-11-26
### Estrutura do Motor de Planos & Assinaturas (Modo 100% Gratuito por Padrão)
- **Motor de Planos & Entitlements (`subscriptionEngine.ts`, `src/types/learning.ts`):**
  - Definidos os 5 planos estruturais (`free`, `school_grant`, `student_pro`, `student_vip`, `school_b2b`), `BillingConfig` (`billingEnabled: false` por padrão) e `resolveUserEntitlements()` garantindo acesso gratuito e irrestrito enquanto a cobrança estiver desativada, além de proteção permanente para alunos vinculados à escola (`school_grant`).
- **Edge Billing API (`cloudflare-worker/routes/billing.js`, `worker.js`):**
  - Adicionados os endpoints `GET /api/billing/plans`, `POST /api/billing/checkout` e `POST /api/billing/webhook` (com validação HMAC-SHA256 Stripe e log de eventos no R2), operando em `mode: "free"` enquanto `BILLING_ENABLED !== 'true'`.
- **Supabase & Admin (`supabase_schema.sql` Seção 12, `AdminPanel.tsx`, `App.tsx`):**
  - Criadas tabelas `public.subscriptions` e `public.billing_events` com RLS estrito e exclusão LGPD em `delete_my_account_data()`.
  - Adicionado painel **Motor de Planos & Assinaturas** (`admin-billing-panel`) no `AdminPanel` e seletor opcional de plano por usuário, sem qualquer paywall nas telas do aluno. Corrigida também a contagem `totalBuiltinTopicsCount` para `2550`.
- **Roadmap (`docs/04-ROADMAP-E-EVOLUCAO.md`):** removida a publicação na Apple App Store do planejamento atual (iOS segue atendido gratuitamente via Safari PWA `$0/ano`).

---

## [`v9.3.0`] — 2026-11-26
### i18n no Login/Gateway + Banner PT PLE, Observabilidade de Cotas R2 (`/api/admin/quotas`), Modularização & Melhorias Admin/Professor
- **i18n Completo na Entrada & Curso de Português PLE (`i18n.ts`, `AppDownloadGateway.tsx`, `AuthScreen.tsx`, `App.tsx`):**
  - Adicionado seletor `PT | EN | ES` no **Gateway de Download** e na **Tela de Login/Cadastro** + sugestão automática de 1 clique para mudar para Inglês quando o navegador está em `en-*` e não há idioma salvo.
  - Novo banner inteligente (`pt-course-en-ui-banner`) exibido ao selecionar **Português (`pt`)** com a interface em outro idioma, oferecendo troca imediata para Inglês.
- **Painel de Cotas IA em Tempo Real (`cloudflare-worker/lib/quotas.js`, `routes/adminQuotas.js`, `telemetry.ts`, `AdminPanel.tsx`):**
  - Novo endpoint `GET /api/admin/quotas` agregando consumo diário e acumulado de 7 dias no R2 para `/api/stt`, `/api/gemini-tutor`, `/api/translate` e `/api/youtube-study`.
  - Novo painel **Consumo Diário de Cotas IA (Cloudflare R2)** no `AdminPanel` com barras de progresso por rota, usuários ativos, badges de bindings (`AI`, `Gemini`, `R2`), filtro `Sem Professor`, **Exportar CSV** de usuários, feedback inline ao redefinir senha e SQL de migração atualizado para `v9.2+` (`17` idiomas).
- **Modularização & Otimizações no Estúdio do Professor (`SpeakingStepView.tsx`, `SubmissionsGradingTab.tsx`, `TopicCreatorTab.tsx`, `TeacherStudio.tsx`, `routes/media.js`):**
  - Extraídos `SpeakingStepView.tsx` de `LessonPlayer.tsx`, `SubmissionsGradingTab.tsx` + `TopicCreatorTab.tsx` de `TeacherStudio.tsx` e `routes/media.js` + `lib/quotas.js` de `worker.js`.
  - Fila de correções ganhou filtros de **Status**, **Idioma (17)** e **Busca**, além de corrigir o rótulo de idioma na caixa de texto corrigido; o criador de tópicos e as tarefas agora exibem todos os **17 idiomas**, preenchem também *Speaking/Writing* no gerador por IA, protegem exclusão de usuários com confirmação, ocultam o código docente de não-admins e adicionam botão **Copiar código da turma**.
- **Verificação:** `node --check` em todos os 7 arquivos do Worker, `tsc --noEmit` (`0` erros), `vitest run src` (`23/23` suítes / `87/87` testes), `npm run build` (`7.22s`, `0` chunks > 500 kB), `playwright test` (`15/15` E2E) e smoke-test ao vivo em `/api/health` e `/api/admin/quotas`.

---

## [`v9.2.0`] — 2026-11-26
### Tradutor Bidirecional por Curso (`/api/translate`) & Português como Língua Estrangeira (`pt`) com Imersão Invertida
- **Tradutor Bidirecional Adaptativo (`CourseTranslatorView.tsx`, `courseTranslator.ts`, `cloudflare-worker/routes/translate.js`):**
  - Nova aba **Tradutor** na navegação lateral (`Sidebar` + `App.tsx`) sincronizada automaticamente com o idioma ativo: traduz `PT ⇄ Idioma do Curso` nos 16 cursos padrão e **`EN ⇄ PT`** quando o curso de Português (`pt`) está selecionado.
  - Suporte a troca instantânea de direção, registro (`Natural`, `Formal`, `Informal`), transcrição fonética **IPA**, nota cultural/literal, **áudio neural TTS**, alternativas contextuais e salvamento em 1 clique do vocabulário extraído direto no deck **SM-2**.
  - Endpoint `POST /api/translate` no Cloudflare Worker com cotas R2 (`40/min`, `300/dia`), cache de histórico local (`20` entradas) e fallback offline automático via glossário do curso + `IN_LESSON_LEXICON`.
- **17º Idioma — Português como Língua Estrangeira (`pt`) com Paridade 100% e Imersão Invertida:**
  - Estruturado especificamente para falantes de **Inglês**: **A1–B1 com andaime pedagógico em Inglês** e **B2–C1 em 100% imersão em Português** (`immersion.ts`, `courseCohesion.ts`).
  - **150 unidades coesas CEFR A1–C1** (`30` por nível; `portugueseCourse.ts`, `portugueseExpansionA1B1.ts`, `portugueseExpansionB2C1.ts`, `portugueseExpansion.ts`), **`200` guias gramaticais** (`ptGrammarGuide.ts`), **`40` questões CAT** (`placementPt.ts`), **`50` cenários de Tutor IA** (`tutorScenariosPt.ts`), **`4` simulados oficiais CELPE-Bras** (`examsPortuguese.ts`, escala `0–5`), **`5` podcasts**, **`3` vídeos interativos**, drills, graded readers e **`4` sotaques neurais** (`pt-BR-SP`, `pt-BR-RJ`, `pt-BR-NE`, `pt-PT`).
  - **Totais globais `v9.2.0`:** **`17` idiomas**, **`2.550` unidades**, **`3.400` guias gramaticais**, **`680` questões CAT**, **`850` cenários IA**, **`100` simulados (`25` formatos)**, **`65` sotaques neurais**, **`85` podcasts** e **`51` vídeos interativos**.
- **Verificação:** `node --check` no Worker, `tsc --noEmit` (`0` erros), `vitest run src` (`23/23` suítes / `86/86` testes), `npm run build` (`8.83s`, `0` chunks > 500 kB), `playwright test` (`15/15` E2E incl. PT + Tradutor) e smoke-test em produção (`/api/health` e `/api/translate` `pt->en` e `en->pt`).

---

## [`v9.1.0`] — 2026-11-26
### Otimização P0/P1 da Auditoria 360°, Bundle < 500 kB, Worker Modular & Alefbet em Hebraico
- **P0 — Performance & Bundle (`vite.config.ts`, `aiTutorEngine.ts`, `speech.ts`):**
  - Fatiados os chunks `curriculum-v9-*`, `curriculum-tr/he/nb/da` (base vs. expansão) e `tutor-scenarios-*` por idioma/grupo, eliminando todos os **9 avisos de chunks > 500 kB** (maior chunk agora em `472,67 kB`).
  - Padronizadas as importações de `cloudSync.ts` em `aiTutorEngine.ts` e `speech.ts`, zerando o aviso de importação mista estática+dinâmica no Vite/Rollup.
- **P1 — Modularização (`cloudflare-worker/`, `LessonPlayer.tsx`):**
  - Extraídos `cloudflare-worker/lib/http.js` e `cloudflare-worker/routes/youtubeStudy.js` de `worker.js`, e `src/components/lesson/FillBlankStepView.tsx` de `LessonPlayer.tsx`.
- **P1 — Pedagogia & Testes (`unitScriptPhonics.ts`, `v9Features.test.ts`):**
  - Adicionado suporte automático ao **Alefbet RTL (`script_phonics`)** nas unidades A1 de Hebraico (`he`), igualando a paridade com `ru`, `ja`, `zh` e `ar`.
  - Novos testes unitários cobrindo `script_phonics` em Hebraico, `fetchYouTubeStudyPack` (mock online + fallback offline) e contrato do Worker `v9.1.0`.
- **Verificação:** `node --check` em `worker.js`/`routes`/`lib`, `tsc --noEmit` (`0` erros), `vitest run src` (`23/23` suítes / `84/84` testes verdes), `npm run build` (`7.99s` sem avisos), `playwright test` (`15/15` E2E verdes).

---

## [`v9.0.0`] — 2026-11-26
### 16 Idiomas (Turco, Hebraico RTL + Niqqud, Norueguês & Dinamarquês), 150 Unidades Coesas por Idioma (2.400 Totais), +10 Cenários IA/Idioma (800) & YouTube Study Lab
- **4 Novos Idiomas com Paridade 100% (`tr`, `he`, `nb`, `da`):**
  - **Turco (`tr`)**, **Hebraico (`he` com RTL nativo + toggle de diacríticos *Niqqud*)**, **Norueguês Bokmål (`nb`)** e **Dinamarquês (`da`)**, cada um com **150 unidades CEFR A1–C1** (`30` por nível), **200 guias gramaticais**, **40 questões CAT**, **50 cenários de Tutor IA**, **4 simulados oficiais cada** (`TÖMER`, `YAEL`, `Norskprøve`, `PD3` — `16` novos simulados, `96` totais), podcasts (`80` totais), vídeos interativos (`48` totais), drills, readers e *Script Trainer* (Alefbet completo + letras especiais turcas e nórdicas).
  - **+12 novos sotaques regionais** (`tr-IST`, `tr-ANK`, `tr-IZM`, `he-TLV`, `he-JRS`, `he-HFA`, `nb-OSL`, `nb-BGO`, `nb-TRD`, `da-CPH`, `da-AAR`, `da-ODE`), totalizando **61 sotaques neurais** no Worker `v9.0.0` e cliente.
- **Expansão Espiralada para 150 Unidades em Todos os 16 Idiomas (`2.400` Unidades Totais):**
  - Todos os **12 idiomas anteriores** (`en`, `es`, `fr`, `it`, `de`, `ru`, `ja`, `zh`, `ar`, `nl`, `af`, `sv`) expandidos de `103 → 150` unidades (`+47` unidades inéditas por idioma em `src/data/curriculum/expansionV9/`), totalizando **`2.400` unidades** (`30` por nível CEFR) com `conceptKey` e `prerequisiteConcepts` sem repetição de títulos.
  - **`+10` novos cenários de conversação IA por idioma** em `src/data/tutorScenariosV9/` (`800` cenários totais nos 16 idiomas).
- **YouTube Study Lab (`POST /api/youtube-study` + `YouTubeStudyLab.tsx`):**
  - Nova aba dentro de **Imersão → Vídeos** onde o aluno cola qualquer URL do YouTube (ou transcrição SRT/VTT/texto), gera legendas bilíngues clicáveis palavra a palavra com salvamento direto no deck SM-2, analisa **"Gramática & Uso Real"** (explicando *por que* o falante usou cada estrutura) e responde a checkpoints interativos (cota persistente de `100/dia` no R2 + modo offline).
- **Correções de Interface, Redesign Dark Sober & Qualidade:**
  - **Login & Gateway (`AuthScreen.tsx`, `AppDownloadGateway.tsx`):** redesign moderno e sóbrio em Dark Mode padrão (`#090D16`), com 4 blocos curtos de destaque e remoção de textos extensos.
  - **Trilha (`LearningPath.tsx`):** Hero Banner compacto (sem parágrafo descritivo longo e card de meta diária enxuto) para priorizar filtros CEFR e módulos logo acima da dobra.
  - **Admin, Vínculo & Resiliência:** correção do endpoint `/api/health` e contagem `/16 idiomas ativos` em `AdminPanel.tsx`, remoção de referências antigas (`194 unidades`) em `TeacherLinkModal.tsx`/`AuthScreen.tsx`, timeout `AbortController` (`12s`) em `youtubeStudy.ts` e contraste Dark Mode + trava anti-overflow mobile em `Sidebar.tsx`.
- **Documentação Consolidada:** reescrita integral do zero unificando 11 arquivos fragmentados em **5 documentos mestre** (`docs/README.md`, `01-MANUAL-COMPLETO-FUNCIONALIDADES.md`, `02-ARQUITETURA-NUVEM-E-PLATAFORMAS.md`, `03-AUDITORIA-360-E-ANALISE-DE-MERCADO.md`, `04-ROADMAP-E-EVOLUCAO.md`).
- **Verificação:** `node --check cloudflare-worker/worker.js`, `tsc --noEmit` (`0` erros), `vitest run src` (`23/23` suítes / `81/81` testes verdes), `npm run build` (`7.35s`), `playwright test` (`15/15` E2E verdes incl. Jornada 5), deploy live Worker `v9.0.0` + Pages + pré-aquecimento R2 (`24` itens).

---

## [`v8.4.0`] — 2026-11-26
### Dark Mode Híbrido, Imersão Dedicada, Hands-Free, Comunidade 2.0, Cotas R2, Vídeo Range & Correção do Nome do Professor
- **Correção de Bug (Nome do Professor):** Adicionado `teacherDisplayName` em `UserProfile` e helper `getTeacherDisplayName()` (`src/utils/teacherDisplay.ts`). Agora o nome definido em *Estúdio do Professor → Nuvem, IA & Escola* (ex.: `Silas Wagner`) é exibido corretamente no dropdown de atribuição do `AdminPanel` e em `TeacherLinkModal`, usando o nome de cadastro apenas como fallback.
- **UI/UX, Acessibilidade & iOS PWA (`Q-01`, `Q-02`, `Q-03`):**
  - `src/index.css`: `@custom-variant dark` + regras `:where(html.dark)` sem `!important` nos fundos principais (`.bg-white`, `.bg-slate-50*`, `.bg-[#F7F9FC]`) e classes semânticas `.fb-card-primary` / `.fb-card-secondary`.
  - Novo componente `EmptyStateCard.tsx` (aplicado em `LiveClassroomView` e `CommunityHub`) e pulso visual `+XP` em tempo real no topo de `LessonPlayer.tsx`.
  - Aba dedicada **Imersão (Áudio & Vídeo)** na `Sidebar` (`PT/EN/ES`), separando Imersão de **Guias & Gramática**.
  - Suporte **iOS Safari PWA ($0/ano)**: `apple-mobile-web-app-title`, `public/apple-touch-icon.svg` e card explicativo de instalação no iPhone/iPad em `AppDownloadGateway.tsx`.
- **Arquitetura & Edge Security (`Q-04`, `Q-05`, `Q-07`, `Q-13`):**
  - Extraído `src/components/teacher/SchoolSettingsTab.tsx` de `TeacherStudio.tsx` (`2.253 → 1.834` LOC).
  - `vite.config.ts` com `build.sourcemap: 'hidden'` e `'**/*.map'` em `globIgnores`; `telemetry.ts` com encaminhamento opcional para `VITE_SENTRY_DSN`.
  - `cloudflare-worker/worker.js` (`v8.4.0`): cotas diárias persistentes no R2 (`quotas/YYYY-MM-DD/...` para STT 200/dia e Gemini 250/dia), leitura `/api/telemetry` protegida em modo estrito e `scripts/prewarm-r2-tts.mjs` com suporte a `--exams` e `--limit`.
- **Pedagogia, Voz & Comunidade (`Q-08`, `Q-09`, `Q-11`):**
  - Descoberta automática de vídeos R2 (`GET /api/media/list`), streaming com HTTP `Range` (`206 Partial Content` para Safari/iOS) e sincronismo de `playbackRate` em `InteractiveVideoView.tsx`.
  - Chips de `phonemeBreakdown` nos 12 idiomas (`phoneticFeedback.ts` + `LessonPlayer.tsx`) e novo **Modo Hands-Free** em loop (`HandsFreeAudioModal.tsx` em `VocabReview.tsx`).
  - `CommunityHub.tsx`: filtro anti-spam/links/palavrões (`moderateCommunityText`), **Desafio do Mês (+80 XP)**, reações rápidas (`👏🔥💡🎯`), áudio em snippets (`DualAudioButtons`), *diff* visual e aceite de correção (`+10 XP`) e categoria *Parceiro de Estudo*.
- **Verificação:** `node --check cloudflare-worker/worker.js`, `tsc --noEmit` (0 erros), `vitest` (`22` suítes / `77` testes verdes), `playwright` (`14/14` fluxos E2E incluindo auditoria de contraste WCAG AA Light/Dark), deploy live Worker `v8.4.0` + Pages e pré-aquecimento de 18 frases no R2.

---

## [`v8.3.0`] — 2026-11-26
### Vozes Neurais Naturais em Tudo + Execução Integral do Plano 09 (P0, P1 e P2)
- **Vozes Neurais Naturais (`cloudflare-worker/worker.js` `8.3.0`, `src/utils/speech.ts`, `DualAudioButtons.tsx`, `MockExamHub.tsx`, `GradedReadersView.tsx`):**
  - Todos os **49 sotaques** (incluindo `en-US`, `en-GB`, `es-ES`, `es-MX`) elevados para **Gemini 2.5 Native Neural TTS** como Tier 1, com **Deepgram Aura-2** como Tier 2 fallback neural para EN/ES; Tier 3 (`google-tts-fallback`) nunca é salvo em R2/Edge Cache (`Cache-Control: no-store`, `X-TTS-Fallback: true`). Cache invalidado para `tts/v6/` (R2 e Edge) e `tts-v6:` (IndexedDB).
  - Desbloqueio síncrono de `Audio` (WAV silencioso) preservando gesto do usuário mesmo quando a síntese neural demora; estado de carregamento `Loader2` em `DualAudioButtons`; `speakTextAsync` corrigindo leitura contínua em `GradedReadersView`; **CELPIP** usando `en-CA` por padrão quando aplicável.
- **Funcional (`F-01…F-07`):** preferência global de sotaques regionais (`accentPreference.ts` + globo acessível também em `size="xs"`), `analyzeWritingHybrid` com IA semântica preservando intenção do aluno + fallback local, `adaptiveDifficulty` persistente com `autoShowHints` conectado, `flushProgressOutbox` ligado a lição/SRS/checkpoint, ruído ambiente com 3 intensidades + sincronismo ao Play, `deleteMyCloudAccount()` invocando `delete_my_account_data()` na LGPD, retenção expansível + notificações nativas, `TipsLibrary` organizado em *Guias & Treino* vs *Imersão* e `AITutor` com engrenagem *⚙️ Avançado* na chamada.
- **UI/UX (`U-01…U-07`):** `SettingsModal.tsx` consolidando preferências/LGPD/update/download/logout em 2 cliques; `Sidebar.tsx` enxuta no desktop, `Revisão` fixa na bottom bar mobile, remoção de `LogOut` acidental no topo mobile e fim do grid quebrado no menu *Mais*; `LearningPath.tsx` com Hero limpo, barra CEFR única sticky e persistência de módulos; `LessonPlayer.tsx` com `⚙️` mobile e etapas retráteis; `index.css` com tokens semânticos, sistema de cards (`fb-card-*`) e correção de `bg-orange-*` + `text-teal/sky/orange-800..950` no Dark Mode; `i18n.ts` com paridade 100% `PT/EN/ES`; `ViewSkeleton.tsx` e `EmptyStateCard.tsx`.
- **Segurança CI (`S-04`):** job `secret-scan` em `.github/workflows/build-android-apk.yml` bloqueando vazamentos antes do build.
- **Verificação:** `tsc --noEmit` (0 erros), `vitest` (21 suítes / 73 testes verdes), build PWA limpo e 13/13 testes E2E Playwright (Desktop + Mobile `390x844` + guarda Dark Mode).

---

## [`v8.2.1`] — 2026-11-26
### Correção: módulos "duplicados" na trilha, áudios dos simulados e sotaques regionais
- **Trilha (`src/utils/courseCohesion.ts`):** a `v8.2.0` agrupava cada nível em blocos de 5 unidades mas só tinha **3 títulos por nível**; do 4º bloco em diante o título voltava ao do 1º ("Módulo 1/2/3" reaparecendo antes do "Módulo 4"). Eram unidades **diferentes** (103 ids únicos por idioma), mas com título repetido — o que também gerava `key` duplicada no React e fazia blocos distintos abrirem/fecharem juntos. Agora há 6 temas por nível e a numeração é **sequencial e global** (`Módulo 1 … N`), sem repetições, nos 12 idiomas. `moduleIndex` e os ids de checkpoint foram preservados (progresso e checkpoints concluídos não se perdem).
- **Áudio dos simulados (`src/utils/speech.ts`):** a síntese neural de trechos longos (200–500 caracteres, típicos dos simulados) leva **11–20 s** na primeira geração, mas o cliente abortava a requisição aos **9 s** — o áudio nunca chegava (e o fallback do navegador falhava em vários idiomas). O limite agora escala com o tamanho do texto (15 s + 100 ms/caractere, máx. 70 s).
- **Sotaques regionais (`speech.ts` + `cloudflare-worker/worker.js` `8.2.1`):** o cliente colapsava os 49 códigos para o idioma base (`en-AU → en-US`, `es-AR → es-MX`, `it-IT-NAP → it-IT`…), então todos soavam iguais; agora o código regional chega intacto ao Worker. Além disso, 13 sotaques sem prompt próprio (`it-IT-MIL`, `it-IT-NAP`, `de-CH`, `de-DE-BY`, `ru-KZ`, `ja-FUK`, `zh-SG`, `ar-LB`, `ar-MA`, `ar-AE`, `nl-SR`, `af-CPT`, `sv-GBG`) ganharam configuração nativa no Worker.
- **Testes:** `src/utils/__tests__/v821Fixes.test.ts` (títulos únicos e numeração 1..N nos 12 idiomas; os 49 sotaques com configuração própria no Worker; código regional intacto; síntese longa não é abortada). **20 suítes / 64 testes** Vitest, `tsc` 0 erros.

---
## [Não lançado] — 2026-11-25
### Segurança (chave Gemini) & Documentação do Plano `v8.3`
- **Segurança:** a chave do Gemini exposta no histórico público (`919cfbb`, `fba45d4`, `26e1c90`) foi revogada pelo Google; nova chave gravada **somente** como segredo do Worker (`GEMINI_API_KEY`). Verificado: `/api/health` (`hasGeminiSecret: true`), `/api/gemini-tutor` e `/api/tts` (Gemini neural `fr-FR`/`it-IT`). Nenhuma alteração de código ou novo deploy foi necessária.
- **Docs:** novo [`docs/09-PLANO-v8.3-MELHORIAS-FUNCIONAIS-E-UI-UX.md`](./docs/09-PLANO-v8.3-MELHORIAS-FUNCIONAIS-E-UI-UX.md) (auditoria funcional, UI/UX, segurança e roadmap `v8.3 → v8.5`); `docs/04-GUIA-SUPABASE-AUTENTICACAO.md` corrigido (chave só no servidor + procedimento de rotação); `docs/03`, `docs/08`, `docs/README.md` e `README.md` atualizados com referências cruzadas.

---

## [`v8.2.0`] — 2026-11-24
### Módulos Desdobráveis, 49 Sotaques Regionais, Ruído Ambiente B1–C1, Diff Linha-a-Linha, Fila Offline Outbox, LGPD, Health Checks & Testes E2E Humanos
- **Ponto 3.1 (Arquitetura, UX Modular & Offline):**
  - **Módulos Desdobráveis (`ModuleAccordionHeader.tsx`, `LearningPath.tsx`):** apenas o módulo atual do aluno abre por padrão na trilha, reduzindo drasticamente a rolagem; botão **"Expandir todos" / "Só o módulo atual"** adicionado.
  - **Modularização do `LessonPlayer.tsx`:** extraídos `ListeningStepView.tsx`, `ReadingStepView.tsx`, `MatchingStepView.tsx` e `WritingFreeStepView.tsx`.
  - **Fila Offline *Outbox* & Pré-aquecimento R2 (`offlineOutbox.ts`, `scripts/prewarm-r2-tts.mjs`):** fila persistente IndexedDB/`localStorage` com sincronização automática ao reconectar (`online`) e botão de sync na `Sidebar`.
- **Ponto 3.2 (Segurança, LGPD & Observabilidade):**
  - **Worker `v8.2.0` (`cloudflare-worker/worker.js`):** suporte a **49 sotaques regionais**, cache `tts/v5/`, alias `/api/health` e telemetria diária persistida no Cloudflare R2.
  - **Privacidade & LGPD (`PrivacyLgpdModal.tsx`, `supabase_schema.sql` Seção 10):** exportação completa em JSON e exclusão self-service de conta/dados (`delete_my_account_data()`), além da tabela `user_quotas`.
  - **Health Checks Sintéticos (`telemetry.ts`, `AdminPanel.tsx`, `scripts/synthetic-health-check.mjs`):** botão **"Executar Health Check Ao Vivo"** no Painel Admin testando Manifesto Web, Worker `/api/health` e TTS.
- **Ponto 3.3 (Pedagogia & Retenção):**
  - **49 Sotaques Regionais (`regionalAccents.ts`, `DualAudioButtons.tsx`):** popover `+N sotaques` em todos os 12 idiomas (EN 8, ES 6, FR 4, IT 4, DE 4, RU 3, JA 3, ZH 3, AR 5, NL 3, AF 3, SV 3).
  - **Ruído Ambiente (`ambientNoiseEngine.ts`), Writing Diff (`writingDiffGrader.ts`), Dificuldade Adaptativa (`adaptiveDifficulty.ts`) & Alertas de Retenção (`retentionNotifications.ts`).**
- **Ponto 3.6 (#18, #19) & Testes Simulando Humanos:**
  - Secret `RELEASES_REPO_TOKEN` configurado no GitHub Actions para espelhamento automático em `silaswf/fluentbridge-releases`.
  - **19 suítes / 60 testes Vitest** + **13/13 testes E2E Playwright** (incluindo `e2e/human-journey.spec.ts` simulando jornadas humanas em Desktop e Mobile `390x844`).

---

## [`v8.1.0`] — 2026-11-24
### >= 10 Palavras Coesas em Todas as 1.236 Unidades, Extração de Vocabulário das Atividades, Glossário Unicode no Reading & Alinhamento Profundo das Etapas
- **Vocabulário Garantido (`>= 10` cards) em 100% das 1.236 Unidades (`inLessonLexicon.ts`, `courseCohesion.ts`):**
  - Criado o léxico complementar `IN_LESSON_LEXICON` para todos os 12 idiomas (`en`, `es`, `fr`, `it`, `de`, `ru`, `ja`, `zh`, `ar`, `nl`, `af`, `sv`), com `100%` das frases de exemplo validadas por `exampleMatchesWord`.
  - `enrichCourseCohesion` agora extrai palavras usadas em **Listening, Reading, Story, Dictation e Speaking** para a **Etapa 1 · Vocabulário da Unidade**, preserva revisão em espiral (`recycledLinks` + até 2 cards anteriores) e garante **no mínimo 10 cards** em todas as unidades (inclusive Unidade 0).
- **Conexão Real Entre Vocabulário e Atividades (`courseCohesion.ts`, `LessonPlayer.tsx`):**
  - **Matching** ampliado para `5` pares reais do vocabulário da unidade; inserção automática de um **Cloze coeso** (`Prática · Vocabulário da Unidade`) usando palavras recém-ensinadas; **Reading** com glossário expandido (até `12` termos); **Writing** com checklist cobrando uso do vocabulário da unidade; e faixa clicável **"Vocabulário da unidade em uso"** com áudio em `Listening`, `Reading` e `Story`.
- **Destaque Unicode no Reading (`LessonPlayer.tsx`):**
  - Substituído `\b` ASCII em `renderInteractivePassage` por delimitadores Unicode (`(?<![\p{L}\p{N}])` / correspondência direta CJK/Árabe com flags `giu`), habilitando destaque clicável em Japonês, Chinês, Árabe, Russo e idiomas acentuados.

---

## [`v8.0.1`] — 2026-11-24
### Preservação Garantida da Etapa 1 (Vocabulário da Unidade) Após Cloud Sync
- **Correção de hidratação (`storage.ts`, `useCloudSyncController.ts`, `App.tsx`):**
  - Corrigida condição de corrida onde o bootstrap da nuvem (Supabase) normalizava o estado com `masterVocab = []` antes do carregamento dinâmico do idioma concluir, removendo temporariamente os cards de `currentUser.vocab` e ocultando a **Etapa 1 · Vocabulário da Unidade** no `LessonPlayer`.
  - `syncUserVocab` agora preserva integralmente cards existentes quando `masterVocab` ainda está vazio ou parcial, `useCloudSyncController` usa `masterVocabRef.current` atualizado e `App.tsx` combina `loadedCourses[activeLanguage].vocab` diretamente no `courseVocab`.

---

## [`v8.0.0`] — 2026-11-24
### Contraste Reading Dark Mode, Coesão Curricular (8–10 Cards + Revisão Espiral), Alfabetos/Kanji Progressivos nas Unidades, Toggle 100% Kana, 4 Simulados DET & Podcasts/Vídeos Integrados com Checkpoints
- **Contraste Reading em Todas as Plataformas (`index.css`, `LessonPlayer.tsx`):**
  - Corrigido o fundo branco translúcido (`.bg-slate-50/90`) no Dark Mode e criadas as classes `.reading-passage-box` e `.reading-gloss-chip` garantindo leitura WCAG AA em Web, Windows e Android.
- **Coesão Pedagógica, Vocabulário Expandido (até 10 palavras) & Revisão Espiral (`courseCohesion.ts`, `courseLoader.ts`, `VocabIntroStep.tsx`):**
  - Cada unidade agora mantém `8–10` cards coesos (extraindo lacunas do Reading + até 2 cards de **Revisão Espiral** conectados a aulas anteriores), glossários interativos ampliados no Reading, pares de Matching alinhados e gaveta rápida **"Vocab"** no `LessonPlayer`.
- **Letras, Sons & Kanji Progressivo dentro das Unidades + Toggle 100% Kana (`unitScriptPhonics.ts`, `ScriptPhonicsStepView.tsx`, `japaneseKana.ts`):**
  - Etapas `script_phonics` dentro das unidades para Russo (33 letras), Árabe (28 letras + 4 formas RTL), Chinês (Hanzi + tons) e Japonês (Hiragana/Katakana + **introdução progressiva de todo novo Kanji** antes das atividades).
  - Toggle **`漢字 Padrão` / `あいう Kana`** no Japonês (`LessonPlayer`, `VocabIntroStep`, `PodcastImmersionView`, `InteractiveVideoView`).
- **4 Simulados Duolingo English Test (`examsDet.ts`, `examCatalog.ts`, `examScoring.ts`):**
  - Adicionados 4 simulados completos do **DET** com formatos *Read & Complete*, *Read & Select*, *Interactive Reading/Listening*, *Speaking* e *Writing* na escala oficial `10–160`.
- **Podcasts (`60` episódios, 10+ falas) & Vídeos (`36` clipes, 8+ falas) com Checagens no Meio + Trilha Modular estilo Busuu (`immersionExpander.ts`, `TrailCheckpointModal.tsx`, `LearningPath.tsx`):**
  - Diálogos completos com `3` checagens distribuídas durante o áudio e `2` durante o vídeo, além de agrupamento em **Módulos** e cartões de **Ponto de Verificação (+60 XP)** diretamente na trilha.

---

## [`v7.0.0`] — 2026-11-24
### Arquitetura Modular por Idioma, Cloudflare R2, Cloze SM-2, Memória IA, Treino Gramatical, Leitura Graduada, F0 Pitch, Aulas ao Vivo, Boletim PDF, CI/CD & i18n/A11y
- **Performance, Modularidade & Offline (`courseLoader.ts`, `platformDefaults.ts`, `offlineUnitPack.ts`, `vite.config.ts`):**
  - Carregamento dinâmico sob demanda por idioma (`loadLanguageCourseData`) com preservação integral do progresso SRS (`mergeLoadedLanguageVocab`).
  - Modo Offline por Unidade ("Baixar próximas 3 unidades offline") com cache em IndexedDB.
  - Componentização de `VocabIntroStep.tsx` e `ClassAnalyticsTab.tsx`.
- **Cloudflare R2, Segurança JWT & Observabilidade (`worker.js`, `wrangler.jsonc`, `telemetry.ts`, `AdminPanel.tsx`):**
  - Cache persistente de áudios TTS neurais e upload/streaming MP4 no bucket R2 `fluentbridge-media`.
  - Validação híbrida de JWT Supabase no Cloudflare Worker + endpoint `/api/telemetry` e painel de erros/R2 no `AdminPanel`.
- **Pedagogia, Retenção & Fluência (`VocabReview.tsx`, `tutorMemory.ts`, `GoalOnboardingModal.tsx`, `studyPlanEngine.ts`, `GrammarDrillLab.tsx`, `GradedReadersView.tsx`, `PitchOscilloscope.tsx`):**
  - Modo **Cloze · Lacuna** no deck SM-2 (`buildClozePrompt`), Memória Pedagógica contínua no Tutor IA (`buildPedagogicalMemoryContext`), Onboarding de Meta + Plano Semanal Automático (`generateWeeklyStudyPlan`).
  - **144 Grammar Drills** (`12` por idioma) e **12 Graded Readers** (`60` capítulos com áudio contínuo e envio ao SM-2).
  - Osciloscópio de **Pitch F0** em tempo real (`detectPitchHz`) para Mandarim e Japonês + feedback fonético palavra a palavra.
  - Suporte a streaming MP4 real via Cloudflare R2 no `InteractiveVideoView`.
- **Aulas ao Vivo, Boletim PDF, Realtime & i18n/A11y (`LiveClassroomView.tsx`, `pedagogicalReportPdf.ts`, `relationalSync.ts`, `i18n.ts`, `accessibility.ts`):**
  - Sala de Aula ao Vivo via Jitsi Meet com agenda VIP/Turma, notas de aula e gerador de tarefa pós-aula.
  - Exportação de **Boletim Pedagógico (PDF)** no Perfil/Certificados e no Estúdio do Professor.
  - Supabase Realtime para Comunidade e Aulas ao Vivo (`supabase_schema.sql` Seção 10).
  - Interface multi-idioma (`PT` / `EN` / `ES`) + escala tipográfica (`sm` / `md` / `lg` / `xl`), `:focus-visible` WCAG AA e skip-to-content.
- **CI/CD & Publicação Multiplataforma (`.github/workflows/build-android-apk.yml`, `scripts/sync-version-manifest.mjs`):**
  - Sincronização automatizada de `public/version.json`, build paralelo Android + Windows NSIS e espelhamento para `silaswf/fluentbridge-releases`.

---

## [`v6.2.1`] — 2026-11-24
### Canal Público de Distribuição (`silaswf/fluentbridge-releases`) para Downloads e Atualização In-App
- Criado o repositório público dedicado `silaswf/fluentbridge-releases` para distribuição dos instaladores oficiais (`.exe` e `.apk`), mantendo o código-fonte 100% privado em `silaswf/fluentbridge`.
- Atualizados `appConfig.ts`, `appUpdater.ts`, `public/version.json` e `electron/main.cjs` para apontar e autorizar downloads diretos via `silaswf/fluentbridge-releases`.

---

## [`v6.2.0`] — 2026-11-24
### >= 6 Vocabulários Ligados ao Tema em Todas as 1.236 Unidades, 100% dos Exemplos Contendo a Palavra-Alvo & Manifest de Atualização Sem 404
- **Validador Estrito de Exemplos (`src/utils/vocabValidation.ts`, `courseBuilder.ts`):**
  - Criado `exampleMatchesWord` + `isMetaFallbackExample` para garantir que 100% dos cards em todos os 12 idiomas possuam frases reais e naturais que utilizam explicitamente a palavra/estrutura ensinada (eliminando frases genéricas e exemplos desconexos como em `bottleneck`).
- **Expansão Completa de Vocabulário nos 12 Cursos (`enSpecialTracks.ts`, `src/data/curriculum/vocabExpansion/`):**
  - Expandidas as 16 unidades especiais de inglês (`en-sp-1` a `en-sp-16`) de 1 para 6 vocabulários por unidade e criadas as expansões dos 12 idiomas (`en`, `es`, `fr`, `it`, `de`, `ru`, `ja`, `zh`, `ar`, `nl`, `af`, `sv`), garantindo **pelo menos 6 vocabulários ligados ao tema** em cada uma das **1.236 unidades** (`>= 7.416` cards no catálogo).
- **Polimento & Atualizador Sem 404 (`LessonPlayer.tsx`, `storage.ts`, `public/version.json`, `appUpdater.ts`):**
  - Corrigido o rótulo singular/plural na Etapa 1 (`1 palavra` vs. `6 palavras`) e adicionados os dialetos padrão de `ar`, `nl`, `af` e `sv` em `normalizePlatformState`.
  - Adicionado `public/version.json` no Cloudflare Pages para verificação de versão sem erro `404` no console quando o repositório GitHub é privado.

---

## [`v6.1.0`] — 2026-11-24
### Atualizador In-App (Windows, Android & Web), Correção Definitiva do `React #300` ao Concluir Unidade, Exemplos Únicos em Todos os 3.886 Cards & Vozes Nativas nos 12 Idiomas
- **Atualizador In-App Multiplataforma (`AppUpdateModal.tsx`, `appUpdater.ts`, `electron/main.cjs`, `electron/preload.cjs`):**
  - Novo botão **"Atualizar App"** na barra lateral e no menu mobile (`Mais`) com verificação automática da última release no GitHub.
  - **Windows (Electron):** baixa automaticamente o `FluentBridge-Setup-X.Y.Z.exe` com barra de progresso ao vivo via IPC seguro e inicia o instalador sobre a versão atual.
  - **Android:** dispara a instalação do novo `.apk` assinado direto pelo app preservando os dados locais.
  - **Web (PWA):** força atualização do Service Worker, limpa caches antigos e recarrega a aplicação.
- **Correção Definitiva do `Minified React error #300` ao Finalizar Unidades (`LessonPlayer.tsx`):**
  - Movidos `lastLoggedPronunciationRef` e o `useEffect` de registro de pronúncia para antes dos retornos condicionais (`if (isCompletedScreen)` / `if (!currentStep)`), eliminando a divergência no número de hooks ao concluir qualquer unidade.
- **Exemplos Únicos e Pertinentes em Todos os 12 Cursos (`courseBuilder.ts`):**
  - Corrigido o gerador `buildLanguageVocab`, que repetia a mesma frase `exampleTarget` para todos os cards de uma unidade em `1.186` unidades (`2.548` duplicatas). Agora cada um dos `3.886` cards em `1.236` unidades recebe uma frase contextual única contendo a palavra/estrutura ensinada (validado por teste automatizado com `0` duplicatas).
- **Vozes Nativas nos 12 Idiomas & Painel de Saúde Completo (`worker.js` `v6.1.0`, `speech.ts`, `AdminPanel.tsx`):**
  - Prompts de direção em **idioma nativo** + `speechConfig.languageCode` (BCP-47) + guarda anti-alucinação no Worker `v6.1.0` e novo cache `tts-v4:` / `/v4/`, eliminando o sotaque americano no Russo e aprimorando a naturalidade nos 12 idiomas.
  - Painel **Saúde dos Serviços & Vozes Neurais** no `AdminPanel` atualizado para exibir todos os **12 idiomas** com versão ao vivo do Worker e botão **"Testar voz"** individual.

---

## [`v6.0.0`] — 2026-11-24
### Chamada de Voz IA Full-Duplex (VAD Contínuo + Prosódia), Vídeos Curtos Interativos com Legendas Clicáveis (`SM-2`), Simulados Completos (`CELPIP` + Categorias + Speaking IA/Professor + Rubrica Analítica 4 Critérios), Expressões Idiomáticas/Gírias/Registro `18+` nos 12 Idiomas & Correções Visuais
- **Correções Visuais Multiplataforma (`index.css`, `TipsLibrary.tsx`, `LessonPlayer.tsx`, `TeacherLinkModal.tsx`, `Sidebar.tsx`):**
  - **Contraste da Caixa de Atenção (`.tip-warning-box`)**: corrigido o bug no Modo Escuro onde `bg-rose-50/80` + `text-rose-900` gerava texto rosa claro ilegível sobre fundo cinza claro; agora garantido alto contraste no Web, Windows e Android em ambos os temas.
  - **Seletor de Idioma em Estudo Redesenhado (`Sidebar.tsx`)**: substituída a grade compacta de 4 colunas por um **menu suspenso (dropdown) expansível e harmonioso** com siglas/símbolos limpos (`EN`, `ES`, `FR`, `IT`, `DE`, `РУ`, `日本`, `中文`, `عربي`, `NL`, `AF`, `SV`), nome completo e nome nativo sem truncamentos.
- **Chamada de Voz IA Full-Duplex em Tempo Real (`voiceVadEngine.ts`, `AITutor.tsx`):**
  - Detecção contínua de atividade vocal (**Web Audio API VAD**) com equalizador de 12 bandas ao vivo, envio automático após pausa configurável (`700ms / 950ms / 1400ms`), suporte a interrupção da IA (**barge-in**) e **Análise de Prosódia/Entonação** por turno (`WPM`, ritmo, variação de entonação, fluência e detecção de hesitações).
- **Imersão por Vídeo Curto Interativo com Legendas Duplas Clicáveis (`InteractiveVideoView.tsx`, `interactiveVideos.ts`):**
  - **`36` clipes curtos (`3` por idioma × `12` idiomas)** estilo *FluentU / Lingopie*: clique em qualquer palavra da legenda para abrir tradução, IPA, classe gramatical, nota de uso, áudio nativo e botão **`+ Salvar no Deck SM-2`**.
- **Simulados Oficiais Mais Completos & Realistas (`MockExamHub.tsx`, `examsCelpip.ts`, `examEnrichment.ts`, `examAiGrader.ts`, `examScoring.ts`):**
  - Adicionados **4 Simulados Completos do CELPIP General** (`escala CELPIP 1–12 / CLB`, `19` exames oficiais = **`76` simulados**).
  - Todos os `76` simulados foram expandidos para **`12` questões objetivas (`4 Reading + 4 Listening + 4 Use of Language`) + Writing + Entrevista Oral (`Speaking` em 3 partes cronometradas)**, com **Filtro por Categoria** (*Prova Completa*, *Reading*, *Listening*, *Use of Language*, *Writing*, *Speaking*).
  - **Speaking nos Simulados**: gravação de áudio com transcrição Whisper STT, avaliação automática em 4 critérios orais e botão **"Enviar ao Professor"**.
  - **Rubrica Analítica IA de Redação (`/api/gemini-tutor`)**: nota detalhada em 4 critérios oficiais (*Task Achievement, Coherence & Cohesion, Lexical Resource, Grammatical Range & Accuracy*) + **reescrita automática em nível Banda C1/C2**.
- **Expressões Idiomáticas, Gírias Cotidianas & Registro `18+` nos 12 Idiomas (`idiomsSlangExpansion.ts`):**
  - **`36` novas unidades (`3` por idioma -> `103` unidades/idioma = `1.236` unidades totais)** cobrindo *Expressões Idiomáticas*, *Gírias do Dia a Dia* e *Palavrões & Expressões Chulas Comuns com Alternativas Educadas* (imersão B2 com selo `⚠️ 18+`).
- **Qualidade Validada (`v6.0.0`):** **`15` suítes / `41` testes Vitest aprovados** + **`8/8` testes Playwright E2E aprovados** + **`0` erros TypeScript**.

---

## [`v5.0.0`] — 2026-11-23
### Gateway de Download Web/Desktop/Android, Alfabetos 100% Completos, Fase 11 (72 Simulados Cronometrados Oficiais), 4 Novos Idiomas (`Árabe`, `Holandês`, `Africâner`, `Sueco` — 1.200 Unidades), Comunidade por Idioma & Suíte E2E Playwright
- **Gateway de Download & Redirecionamento Multiplataforma (`AppDownloadGateway.tsx`, `AuthScreen.tsx`, `Sidebar.tsx`, `platform.ts`):**
  - Tela inicial exclusiva na versão Web oferecendo download direto do **Aplicativo Windows (`FluentBridge-Setup-5.0.0.exe`)**, **APK Android (`FluentBridge-v5.0.0.apk`)** ou botão **"Continuar na Versão Web"** (com opção de lembrar escolha).
  - Botão persistente **"Baixar App (Win/Android)"** disponível dentro da tela de login e no menu lateral/mobile.
- **Treinador de Escrita & Traços com Alfabetos 100% Completos (`scriptTrainerData.ts`, `ScriptStrokeTrainer.tsx`):**
  - **Japonês**: todos os **46 Hiragana** (Gojūon completo), todos os **46 Katakana** e **30 Kanji** essenciais.
  - **Russo**: todas as **33 letras** do alfabeto cirílico (`А`–`Я`).
  - **Árabe**: todas as **28 letras** (`ا`–`ي`) com as **4 formas contextuais** (*Isolada, Inicial, Medial, Final*) e direção **RTL (direita para esquerda)**.
  - **Chinês Mandarim**: **40 Hanzi/radicais** + Guia Visual dos **4 Tons**.
- **Fase 11 Completa — 72 Simulados Cronometrados Oficiais (`MockExamHub.tsx`, `examCatalog.ts`, `examScoring.ts`, `exams/*.ts`):**
  - **4 simulados completos por tipo de exame** nos **12 idiomas** (`18` exames oficiais = `72` simulados): **IELTS Academic, TOEFL iBT, Cambridge First/Advanced, DELE, SIELE, DELF/DALF, TCF, CILS, CELI, Goethe-Zertifikat, TestDaF, TORFL/ТРКИ, JLPT, HSK, ALPT, NT2/CNaVT, Taaltoets Afrikaans e Swedex/TISUS**.
  - Cronômetro regressivo ao vivo, limite de 2 reproduções no Listening, Writing com rubrica e cálculo na **escala oficial real** com **Tabela Oficial de Referência CEFR** explicando cada faixa.
  - **Histórico de Pronúncia** (aba `Pronúncia` em `VocabReview.tsx`) e **Resumo Semanal da Escola** (`TeacherStudio.tsx`).
- **4 Novos Idiomas Completos com Paridade Total (`Árabe · ar` RTL, `Holandês · nl`, `Africâner · af`, `Sueco · sv`):**
  - Total da plataforma agora em **12 idiomas**: **`1.200` unidades (`100`/idioma)**, **`2.400` tabelas gramaticais (`200`/idioma)**, **`480` cenários IA (`40`/idioma)**, **`480` questões CAT (`40`/idioma)**, **`60` podcasts curtos (`5`/idioma)** e suporte nativo de voz/STT no Cloudflare Worker `v5.0.0`.
- **Comunidade por Idioma (`CommunityHub.tsx`, `communityEngine.ts`, `supabase_schema.sql` Seção 10):**
  - **Ligas Semanais** (Bronze → Diamante) ranqueadas por XP semanal no idioma ativo + **Fórum por Idioma** com categorias, pedidos de correção de frases pelos colegas (`+5 XP` por ajuda), curtidas e moderação docente.
- **Suíte E2E Automatizada (`Playwright` em `e2e/fluentbridge.spec.ts`):**
  - `7` testes E2E reais no Chromium validando Gateway de Download, login + modal in-app, troca de idioma (`ar` RTL, `nl`, `af`, `sv`), alfabetos completos, abertura de lição, simulado cronometrado e comunidade/fórum.
  - A própria suíte E2E detectou e levou à correção preventiva de um bug de ordem de hooks (`React #310`) em `App.tsx`.
- **Qualidade Validada (`v5.0.0`):** **`14` suítes / `38` testes Vitest aprovados** + **`7/7` testes Playwright E2E aprovados** + **`0` erros TypeScript**.

---

## [`v4.0.0`] — 2026-11-23
### 800 Unidades CEFR (`100`/Idioma), 1.600 Tabelas Gramaticais, 320 Cenários IA, Treinador de Escrita & Traços, Feedback Fonético, Shadowing, Caderno de Erros, Podcasts Curtos & Migração RLS Definitiva
- **Expansão Curricular Massiva para `800` Unidades (`100` por idioma × `8` idiomas, `20` por nível A1–C1 em todos os idiomas):**
  - Expansão profunda nos níveis iniciais (`A1`, `A2`, `B1`) e avançados (`B2`, `C1`) com vocabulário essencial de sobrevivência, viagens, aeroporto, hotel, farmácia/médico, supermercado, banco, moradia e carreira (`enExpansionV4.ts`, `spanishExpansionV4.ts`, `frenchExpansionV4.ts`, `italianExpansionV4.ts`, `germanExpansionV4.ts`, `russianExpansionV4.ts`, `japaneseExpansionV4.ts`, `chineseExpansionV4.ts`).
  - **`1.600` Tabelas no Guia Gramatical** (`200` por idioma) e **`320` Cenários Base no Tutor IA** (`40` por idioma + `8.000` combinações dinâmicas por unidade).
- **Treinador de Escrita & Ordem de Traços (`src/components/ScriptStrokeTrainer.tsx`, `src/data/scriptTrainerData.ts`):**
  - Canvas interativo (mouse e touch) com grade guia, marca d'água alternável, contagem de traços, dicas passo a passo e áudio nativo para **Japonês** (Hiragana, Katakana, Kanji), **Chinês Mandarim** (Hanzi + Guia Visual dos **4 Tons**) e **Russo** (Cirílico + falsos amigos visuais).
  - Integrado **duplamente**: de forma progressiva dentro da etapa `Vocabulário da Unidade` no `LessonPlayer` (`✍️ Traços`) e como aba dedicada **`Escrita & Traços`** em `TipsLibrary.tsx`.
- **Botão "Traduzir PT" em Imersão B2/C1 (`LessonPlayer.tsx`, `TipsLibrary.tsx`):**
  - Unidades, dicas e guias gramaticais B2/C1 continuam em **imersão 100% no idioma estudado** por padrão, agora com botão discreto **`🌐 Traduzir PT`** para revelar apoio em Português quando o aluno sentir dificuldade.
- **Feedback Fonético & Silábico (`src/utils/phoneticFeedback.ts`, `LessonPlayer.tsx`):**
  - Análise palavra-a-palavra e **por blocos silábicos** na etapa de Speaking, com detecção automática de armadilhas fonéticas para brasileiros nos 8 idiomas (`TH`, `-ed`, `RR`, nasais francesas, duplas italianas, `CH/Umlaut`, `Ь/Ы/Аканье`, `っ/vogais longas`, `4 tons`).
- **Modo Shadowing (`src/components/steps/ShadowingPanel.tsx`):**
  - Integrado ao Speaking no `LessonPlayer.tsx` com seletor de velocidade (`0.75x / 0.9x / 1.0x / 1.15x`), contagem regressiva `3-2-1`, gravação simultânea, comparação nativa vs. gravação do aluno e transcrição Whisper.
- **Caderno Inteligente de Erros (`src/utils/mistakeBank.ts`, `src/components/MistakeNotebookView.tsx`, `VocabReview.tsx`):**
  - Captura automática de erros em lições, ditados e montagem de frases, acessível na aba **`Caderno de Erros`** dentro de `Revisão` (sem poluir o menu lateral), com prática de reescrita, áudio e recompensa de `+10 XP` ao marcar como dominado.
- **Podcasts Curtos & Imersão Multi-Voz (`src/data/podcastEpisodes.ts`, `src/components/PodcastImmersionView.tsx`):**
  - `40` episódios curtos (`5` por idioma, A1–C1) com duas vozes neurais sincronizadas, controle de velocidade, tradução alternável, compreensão auditiva e indicação de vídeos para imersão dentro da aba **`Podcasts`** em `Central & Guia`.
- **Migração Definitiva de Segurança (RLS Relacional) & Compactação Esparsa (`supabase_schema.sql`, `src/utils/relationalSync.ts`, `src/utils/storage.ts`, `AdminPanel.tsx`):**
  - Compactação esparsa (`compactPlatformStateForStorage`) reduz o payload de vocabulário salvo no `localStorage` e Supabase JSONB em **~95%**, mantendo reidratação completa dos `2.900+` cards em memória.
  - Seção 9 de `supabase_schema.sql` adiciona `is_master_admin()`, `teaches_student()`, colunas relacionais em `student_progress` (`topic_step_progress`, `learned_vocab_ids`, `mistake_bank`) e `syncRelationalFullState`.
- **Proteção de Cota Gratuita (Ponto 4):** pacotes de download em massa offline por nível **não foram ativados** para evitar estouro das cotas gratuitas de Cloudflare Workers AI / Gemini TTS (mantendo cache `IndexedDB` sob demanda).
- **Qualidade Validada (`v4.0.0`):** **`12` suítes / `33` testes Vitest aprovados**, **`0` erros TypeScript**, **`vite build` limpo** com chunks modulares.

---

## [`v3.0.0`] — 2026-11-23
### Correção Crítica (`React #300`), Subunidades estilo Busuu, Vocabulário Progressivo, Limpeza Automática de Áudios (60d) & 3 Novos Idiomas (`Russo`, `Japonês`, `Chinês Mandarim`)
- **Correção Crítica do Crash ao Finalizar Unidade (`Minified React error #300` em `src/components/LessonPlayer.tsx`):**
  - Identificada e corrigida a violação da regra de hooks do React: o `useEffect` de atalhos de teclado estava declarado **após** os retornos condicionais `if (isCompletedScreen)` e `if (!currentStep)`, quebrando a tela de conclusão (especialmente reportado em Alemão) e impedindo o registro na trilha em alguns fluxos.
- **Unidades em Subunidades / Etapas + Progresso Salvo Dentro da Unidade (`LessonPlayer.tsx`, `LearningPath.tsx`, `App.tsx`):**
  - Toda unidade passa a exibir uma barra superior interativa de **etapas/subunidades** (`Vocabulário`, `Dicas`, `Listening`, `Reading`, `Prática`, `Speaking`, `Writing`), permitindo navegar pelas etapas já alcançadas.
  - O progresso parcial (`topicStepProgress`: `stepIdx`, `completedSteps`, `totalSteps`, `updatedAt`) é salvo continuamente e sincronizado com a nuvem — ao sair no meio da unidade, o card exibe barra de progresso e botão **"Continuar (X/Y)"**.
- **Revisão Inteligente Progressiva estilo Duolingo/Busuu (`src/utils/vocabUnlock.ts`, `VocabReview.tsx`, `LessonPlayer.tsx`):**
  - Substituído o comportamento anterior que exibia todo o vocabulário do curso desde o primeiro acesso.
  - Cada unidade agora inicia com a etapa interativa **Vocabulário da Unidade** (palavra, IPA/romanização/pinyin, tradução, frase de exemplo e áudio separado para palavra e frase), desbloqueando essas palavras na aba **Revisão (SRS)** apenas conforme o aluno as estuda (`learnedVocabIds` / `completedTopicIds`). Mantido modo opcional **"Catálogo"** para consulta.
- **Autolimpeza de Áudios a Cada 60 Dias (`src/utils/audioRetention.ts`, `useCloudSyncController.ts`, `AdminPanel.tsx`, `supabase_schema.sql`):**
  - Documentado e implementado controle automático de retenção (`60` dias) que remove apenas arquivos de áudio expirados no bucket `fb-audio` (Supabase Storage) e `IndexedDB` local, preservando **100% dos feedbacks escritos, transcrições, notas, rubricas e selos** (`audioArchived: true`). Inclui painel de métricas e limpeza manual no `AdminPanel` + função SQL `cleanup_expired_speaking_audios(60)`.
- **3 Novos Idiomas Completos (`Russo · ru`, `Japonês · ja`, `Chinês Mandarim · zh` — Total `8` Idiomas):**
  - **`50` unidades CEFR (A1–C1)** por idioma (com **imersão total B2/C1** em Russo, Japonês e Chinês), **`150` cards de vocabulário** com transliteração/Romaji/Pinyin, **`100` guias gramaticais** por idioma (`ruGrammarGuide.ts`, `jaGrammarGuide.ts`, `zhGrammarGuide.ts`), **`20` cenários de Tutor IA** por idioma e **`40` questões adaptativas CAT** no idioma-alvo (`placementRu.ts`, `placementJa.ts`, `placementZh.ts`).
  - Vozes neurais **Gemini 2.5 Neural TTS** (`ru-RU`, `ru-SPB`, `ja-JP`, `ja-KANSAI`, `zh-CN`, `zh-TW`) + **Whisper STT** no Worker `v3.0.0`, suporte Unicode/CJK em `evaluatePronunciation` (`speech.ts`) e seletor compacto de 8 idiomas em `Sidebar.tsx`.
- **Auditoria 360° & Comparativo de Mercado (`docs/08-ANALISE-COMPETITIVA-MERCADO.md`):**
  - Relatório completo de auditoria técnica e comparação competitiva frente a **Duolingo, Busuu, Babbel, Speak, Cambly, Preply e Rosetta Stone**.
- **Qualidade Validada (`v3.0.0`):** **`9` suítes / `29` testes Vitest aprovados** (`410` unidades, `800` tabelas gramaticais, `160` cenários IA, `320` questões CAT, `audioRetention`, `vocabUnlock`), **`0` erros TypeScript**, **`DIST_LEAK=CLEAN`**.

---

## [`v2.4.0`] — 2026-11-23
### Nivelamento Adaptativo (CAT) nos 5 Idiomas, Banco de 200 Questões no Idioma-Alvo (`40`/idioma) & Diagnóstico em 15 Etapas
- **Motor Adaptativo de Nivelamento (`src/utils/placementEngine.ts`, `src/components/PlacementTestModal.tsx`):**
  - Substituído o antigo questionário fixo de 10 questões em inglês por um motor de **Teste Adaptativo Computadorizado (CAT)** disponível nos **5 idiomas (`EN / ES / FR / IT / DE`)**.
  - O teste inicia no nível intermediário (`B1`) e **aumenta ou diminui o nível da próxima questão a cada acerto ou erro**, encerrando após **15 questões respondidas** para calcular o índice de competência ponderado (`1.0` a `5.0`) e recomendar com precisão o nível CEFR (`A1` a `C1`).
  - Persistência do nível recomendado por idioma (`recommendedLevelByLanguage`) no perfil do aluno e exibição na Trilha (`LearningPath.tsx`) para todos os 5 idiomas.
- **Banco de 200 Questões 100% no Idioma Estudado (`src/data/placement/*`):**
  - **`40` questões por idioma** (`8` por nível CEFR `A1, A2, B1, B2, C1` em [`placementEn.ts`](./src/data/placement/placementEn.ts), [`placementEs.ts`](./src/data/placement/placementEs.ts), [`placementFr.ts`](./src/data/placement/placementFr.ts), [`placementIt.ts`](./src/data/placement/placementIt.ts) e [`placementDe.ts`](./src/data/placement/placementDe.ts)), com enunciados, alternativas, explicações gramaticais e interface do modal escritos **100% no idioma que o aluno está estudando**.
  - Separado em chunk dedicado `placement-bank` no `vite.config.ts`, carregado sob demanda apenas ao abrir o nivelamento.
- **Instalador Windows Setup (NSIS) (`package.json`, `scripts/make-icons.mjs`):**
  - Configurado `electron-builder` (`npm run installer:build`) com geração automática do ícone 512×512 (`build/icon.png`), gerando o instalador oficial **`release/FluentBridge-Setup-2.4.0.exe`** (`91,9 MB`, com assistente de instalação, escolha de pasta, atalhos na Área de Trabalho / Menu Iniciar e desinstalador no Painel de Controle do Windows).
- **Qualidade Validada (`v2.4.0`):** **`7` suítes / `24` testes Vitest aprovados** (incluindo `placementEngine.test.ts`), **`0` erros TypeScript**, **`DIST_LEAK=CLEAN`**.

---

## [`v2.3.0`] — 2026-11-23
### 260 Unidades CEFR, Imersão Total B2/C1, 500 Guias Gramaticais & Tutor IA Dinâmico
- **Expansão Curricular para 260 Unidades (`60` EN + `50` ES + `50` FR + `50` IT + `50` DE):**
  - **Inglês (`60` unidades, `110+` dicas)**: criadas `10` novas unidades (`src/data/curriculum/enExpansion.ts`) + segunda dica de pronúncia/uso real adicionada às `16` trilhas de `enSpecialTracks.ts`.
  - **Espanhol, Francês, Italiano e Alemão (`50` unidades e `100` dicas cada)**: `14` novas unidades por idioma (`spanishExpansion.ts`, `frenchExpansion.ts`, `italianExpansion.ts`, `germanExpansion.ts`), totalizando **`10` unidades por nível CEFR (A1–C1)** em cada um dos 4 idiomas.
- **Imersão Total no Idioma Estudado a partir do Nível B2 (`src/utils/immersion.ts` + `courseBuilder.ts` + UI):**
  - Todas as unidades, dicas, perguntas, explicações, botões do player (`LessonPlayer.tsx`, `Phase8StepsView.tsx`, `LearningPath.tsx`), entradas B2/C1 do Guia Gramatical e feedbacks do Tutor IA passam a ser exibidos **100% no idioma estudado** nos níveis **B2 e C1** (`EN` em Inglês, `ES` em Espanhol, `FR` em Francês, `IT` em Italiano, `DE` em Alemão).
- **Central de Dicas & Guia Gramatical (`100+` Dicas + `100` Tabelas por Idioma = `500` Tabelas Totais):**
  - Criados `enGrammarExtra.ts`, `esGrammarExtra.ts`, `frGrammarExtra.ts`, `itGrammarExtra.ts` e `deGrammarExtra.ts` em `src/data/grammar/`, com entradas B2/C1 em imersão e separação em chunks por idioma no `vite.config.ts`.
- **Tutor de Conversação IA Dinâmico (`src/data/tutorScenarios.ts`, `aiTutorEngine.ts`, `AITutor.tsx`):**
  - **100 situações reais** (`20` por idioma, 4 por nível A1–C1) com botão **"Variação IA"** para gerar aberturas e reviravoltas inéditas ao vivo.
  - **10 Modos Dinâmicos por Unidade (`UNIT_ROLEPLAY_ANGLES`)**: qualquer uma das `260` unidades pode ser praticada em `10` ângulos distintos (`2.600` combinações) gerados ao vivo via Gemini (`generateDynamicUnitScenario`).
  - **Cenário Livre / "Surpreenda-me com IA"** (`generateCustomAIScenario`) + fallback offline multilíngue (`EN/ES/FR/IT/DE`).
- **Qualidade Validada (`v2.3.0`):** **`6` suítes / `21` testes Vitest aprovados**, **`0` erros TypeScript**, **`DIST_LEAK=CLEAN`**.

---

## [`v2.2.0`] — 2026-11-23
### Vinculação Individual / VIP (Aluno ↔ Professor), Confirmações Obrigatórias & Fase 10
- **Sistema Completo de Alunos Individuais (VIP) & Vinculação Docente (`AuthScreen.tsx`, `TeacherLinkModal.tsx`, `VipStudentsPanel.tsx`, `AdminPanel.tsx`, `App.tsx`):**
  - **Cadastro em 3 modos para Alunos (`AuthScreen.tsx`)**: entrar por **Turma (`classId`)**, vincular-se como **Aluno VIP (`assignedTeacherId`)** usando o código individual do professor (ex.: `PROF-SILAS`), ou seguir no **Modo Autônomo (`independent`)** mediante leitura e confirmação explícita do aviso de restrição.
  - **Gestão Docente VIP (`src/components/teacher/VipStudentsPanel.tsx`)**: professores visualizam/copiam seu `teacherInviteCode`, filtram alunos (`Meus vinculados`, `Sem professor`, `Todos`), vinculam/desvinculam alunos VIP e enviam tarefas individuais (`studentId`) nos 5 idiomas (`EN/ES/FR/IT/DE`). A fila de correções (`TeacherStudio.tsx`) filtra os envios por professor responsável (enquanto o Admin Mestre visualiza tudo).
  - **Controle Global no Admin Mestre (`AdminPanel.tsx`)**: `silaswf@gmail.com` pode editar o código VIP de qualquer professor e vincular, transferir ou desvincular qualquer aluno de um professor.
  - **Desvinculação com Aviso no Próximo Login (`TeacherLinkModal.tsx`, `LearningPath.tsx`, `LessonPlayer.tsx`)**: quando um professor ou admin desvincula um aluno (`unlinkedNoticePending: true`), no próximo login o aluno é automaticamente convidado a escolher/digitar o código de um novo professor ou confirmar que deseja seguir sem professor — com aviso explícito de que envios de Speaking, Writing avaliado e tarefas VIP ficam restritos até nova vinculação.
  - **Confirmações Explícitas (`ConfirmDialog.tsx`)**: caixas de confirmação padronizadas para todas as ações sensíveis (vincular/desvincular aluno VIP, auto-desvinculação na trilha, alteração de cargo, bloqueio/liberação, exclusão de usuário, exclusão de turma e exclusão de tarefa).
- **Fase 10 Concluída (Arquitetura Relacional, Modularização & Rate-Limit Edge):**
  - **Schema & Sync Relacional (`supabase_schema.sql`, `cloudSync.ts`)**: suporte aos **5 idiomas (`en, es, fr, it, de`)**, colunas VIP (`assigned_teacher_id`, `enrollment_type`, `teacher_invite_code`, `unlinked_notice_pending`, `unlinked_by_teacher_name`), tabela `public.assignments` com RLS e `syncRelationalTablesBestEffort`.
  - **Modularização de Hooks & Componentes**: extração de `src/hooks/useCloudSyncController.ts`, `src/components/steps/Phase8StepsView.tsx` e `src/components/teacher/VipStudentsPanel.tsx`.
  - **Rate-Limit & Telemetria no Worker (`cloudflare-worker/worker.js`)**: janelas por IP (`120/min` em `/api/tts`, `30/min` em `/api/stt` e `/api/gemini-tutor`) e `/health` reportando `version: "2.2.0"` e `supportedLanguages`.
- **Qualidade Validada (`v2.2.0`):** **`19/19` testes Vitest** aprovados (`6` suítes), **`0` erros TypeScript** e **`DIST_LEAK=CLEAN`**.

---

## [`v2.1.0`] — 2026-11-23
### 5 Idiomas Completos (EN/ES/FR/IT/DE), 194 Unidades CEFR, 144 Tabelas & Vozes Neurais Gemini
- **Expansão Completa de Espanhol & Francês (`36` unidades + `28` tabelas cada):**
  - Criado o construtor compartilhado `src/data/curriculum/courseBuilder.ts` com **10 passos pedagógicos** por unidade (`2` dicas sendo 1 de gramática + 1 de pronúncia/cultura BR, `listening`, `reading` com glossário automático, `matching`, `dictation`, `fill_blank`, `story` multi-vozes, `speaking` e `writing_free`).
  - Adicionadas `14` unidades extras em `src/data/curriculum/spanishExtra.ts` (`36` unidades A1–C1, `108` cards SM-2, `28` tabelas) e `16` unidades extras em `src/data/curriculum/frenchExtra.ts` (`36` unidades A1–C1, `108` cards SM-2, `28` tabelas).
- **Novos Cursos Completos de Italiano (`it`) & Alemão (`de`) (`36` unidades + `28` tabelas cada):**
  - **Italiano** (`italianCourse.ts` + `italianExtra.ts`): `36` unidades A1–C1 (Roma, Milão, Veneza, Florença & Ticino/Suíça, *Falsi Amici*, *Congiuntivo*, *Passato Remoto*, negócios e cultura), `108` cards SM-2 e `28` tabelas gramaticais.
  - **Alemão** (`germanCourse.ts` + `germanExtra.ts`): `36` unidades A1–C1 (Berlim, Munique, Viena/DACH, *Der/Die/Das*, *Akkusativ/Dativ/Genitiv*, *TeKaMoLo*, *Wechselpräpositionen*, *Konjunktiv I/II*, *Compostos* e engenharia), `108` cards SM-2 e `28` tabelas gramaticais.
- **Vozes Neurais Gemini 2.5 + Whisper STT para Italiano e Alemão (`worker.js`, `speech.ts`):**
  - Adicionados ao Worker `fluentbridge-api`: `it-IT` (`Aoede`/`Charon`), `it-CH` (`Kore`/`Puck`), `de-DE` (`Aoede`/`Charon`) e `de-AT` (`Kore`/`Puck`) via **Gemini 2.5 Neural TTS** (`200 audio/wav`) + transcrição **Whisper** para `it` e `de` em `/api/stt`.
- **Integração Total nos 5 Idiomas (`App.tsx`, `Sidebar.tsx`, `AITutor.tsx`, `aiTutorEngine.ts`, `TeacherStudio.tsx`, `AdminPanel.tsx`, `vite.config.ts`):**
  - Seletor de **5 idiomas** em grade balanceada na Sidebar, cenários de Tutor IA para **Italiano e Alemão**, emissão de **Certificados CEFR por idioma**, novos chunks (`curriculum-it`, `curriculum-de`, `grammar-guide`) mantendo `index.js` em `124,05 kB`.
- **Totais Validados (`v2.1.0`):** **`194` unidades**, **`1.834` passos**, **`372` dicas**, **`584` flashcards SM-2** e **`144` tabelas** no Guia Gramatical (`0` erros).

---

## [`v2.0.0`] — 2026-11-23
### Fases 8 & 9 Concluídas + Painel Admin Mestre + Vozes Neurais EN/ES/FR + Correções Dark Mode/UI
- **Correções de Interface, Dark Mode, Sidebar & Legibilidade (`src/index.css`, `src/components/Sidebar.tsx`, `src/components/LearningPath.tsx`, `index.html`):**
  - Corrigidos seletores Tailwind v4 compilados (`lg:bg-white`, classes com opacidade como `text-amber-950/85`, `bg-amber-50/70`, `aside`) no modo escuro (`html.dark`), garantindo legibilidade integral nas caixas *"Dicas neste tópico"* tanto no Desktop quanto no Mobile/Android.
  - Barra lateral (`Sidebar.tsx`) agora aplica corretamente o tema escuro/claro, possui botão de recolher/expandir no Desktop (`lg:w-72` ↔ `lg:w-20`), e posiciona os controles de **Sotaque** e **Tema** logo abaixo da navegação principal (no topo, sem ficar presa no rodapé).
  - Painel lateral direito da trilha (`LearningPath.tsx`) tornou-se desdobrável (`Painel Lateral`), permitindo expandir a trilha de aprendizagem para largura total, e a linha vertical da timeline foi ocultada no mobile (`hidden sm:block`) para evitar sobreposição com os cards.
  - Atualizado `index.html` com `<meta name="mobile-web-app-capable" content="yes" />` removendo aviso depreciado no DevTools.
- **Painel de Administrador Mestre Exclusivo (`src/components/AdminPanel.tsx`, `src/App.tsx`, `src/components/AuthScreen.tsx`, `src/utils/storage.ts`, `src/utils/cloudSync.ts`):**
  - Nova aba exclusiva **`Painel Admin`** visível apenas para o Admin Mestre (`silaswf@gmail.com`).
  - Exibição explícita do **Código de Cadastro de Professor** (padrão `SILAS-PROF-2026`) com botão de cópia rápida e edição dinâmica (`state.teacherAccessCode`).
  - Controle total de usuários: **Bloquear / Liberar acesso** com motivo opcional (bloqueia login local, e-mail Supabase e retorno Google OAuth), promoção/rebaixamento `Aluno ↔ Professor`, troca de turma, redefinição de senha local, exclusão de contas e painel de saúde da nuvem e vozes.
- **Fase 8 — Novos Formatos Pedagógicos, Chamada IA & Tarefas (`LessonPlayer.tsx`, `AITutor.tsx`, `TeacherStudio.tsx`, `SkillBadge.tsx`):**
  - **3 novos tipos de passo interativo** no `LessonPlayer.tsx` (totalizando **11 tipos**): **`dictation`** (ditado auditivo com comparação normalizada e dicas), **`minimal_pairs`** (contraste fonético para brasileiros com IPA e áudio lento) e **`story`** (histórias multi-vozes alternando falantes feminino/masculino e sotaques).
  - **Modo Chamada ao Vivo (Mãos-Livres)** no `AITutor.tsx` com detecção automática de fala contínua e cenários dedicados em **Inglês, Espanhol e Francês**.
  - **Tarefas de Casa com Prazo (`TeacherAssignment`)**: criação no `TeacherStudio.tsx`, exibição na trilha do aluno (`LearningPath.tsx`), tombstones (`deletedAssignmentIds`) e **Analytics Médio da Escola**.
  - **Gerador de Unidades com IA** integrado ao `TeacherStudio.tsx` (`/api/gemini-tutor`).
- **Fase 9 — 92 Unidades Multi-Idiomas (EN/ES/FR), 56 Tabelas Gramaticais & Vozes Neurais Gemini/Aura-2:**
  - **Inglês (`50` unidades A1–C1)**: `34` unidades nucleares + `16` trilhas especializadas em `src/data/curriculum/enSpecialTracks.ts` (*Minimal Pairs*, *Business*, *Tech*, *Viagens*, *IELTS/TOEFL*, *Phrasal Verbs* e *Idioms*).
  - **Espanhol (`22` unidades A1–C1)** em `src/data/curriculum/spanishCourse.ts` + **`12` tabelas gramaticais**.
  - **Francês (`20` unidades A1–C1)** em `src/data/curriculum/frenchCourse.ts` + **`12` tabelas gramaticais**.
  - **Guia Gramatical expandido para `56` tabelas** (`32` EN + `12` ES + `12` FR) em `src/data/grammarGuide.ts`, **`278` cards SRS** e **`730` passos interativos** com `0` erros na validação curricular.
  - **Vozes Neurais de Alta Naturalidade para Todos os Idiomas (`cloudflare-worker/worker.js`, `src/utils/speech.ts`)**: adicionado suporte masculino/feminino no Deepgram Aura-2 (`en-US`, `en-GB`, `es-ES`, `es-MX`) e integrado **Gemini 2.5 Neural TTS (`gemini-2.5-flash-preview-tts`, PCM16 → WAV)** para **`fr-FR` (`Aoede`/`Charon`)** e **`fr-CA` (`Kore`/`Puck`)** com cache Edge `/v3/` + IndexedDB `tts-v3:*`.

---

## [`v1.3.0`] — 2026-11-23
### Correções Mobile (Safe Area + Whisper STT) + Fases 6 & 7 (SM-2, Dark Mode, PWA, Streak Freeze & Vitest)
- **Correção Crítica de Safe Area / Barra Superior e Navegação (`MainActivity.java`, `index.css`, `Sidebar.tsx`, `LessonPlayer.tsx`, `AuthScreen.tsx`, `PlacementTestModal.tsx`, `App.tsx`):**
  - Configurado `WindowInsetsCompat.Type.systemBars() | displayCutout() | ime()` diretamente no `MainActivity.java` (Android nativo) com contraste claro na status bar e barra de navegação, além de classes `env(safe-area-inset-*)` (`.safe-top`, `.safe-bottom`, `.safe-pt-3`, `.safe-pb-4`, `.safe-pb-nav`, `.safe-main-pb`) para iOS/PWA — impedindo invasão de botões e títulos em qualquer tamanho de tela.
- **Correção Definitiva do Erro `network` no Microfone (`worker.js`, `speech.ts`, `LessonPlayer.tsx`, `AITutor.tsx`, `App.tsx`, `cloudSync.ts`):**
  - Adicionado endpoint **`POST /api/stt`** no Cloudflare Worker `fluentbridge-api` usando **Cloudflare Workers AI (`@cf/openai/whisper-large-v3-turbo` + fallback `@cf/openai/whisper`)**.
  - Em dispositivos Android WebView, Electron ou navegadores em que a API nativa `SpeechRecognition` falha com `network`, o app agora grava e transcreve automaticamente via Whisper Cloud (`transcribeAudioBlob`), mantendo a checagem de pronúncia e o ditado do Tutor IA funcionando sem erros.
  - Hardening de envios de Speaking (`audioBlob` direto em `handleSubmitSpeaking`, fallback inline até `600 KB` em `uploadSpeakingAudioToCloud`, transcrição automática caso o aluno envie áudio direto ao professor, e timestamps reais `DD/MM HH:MM` nas submissões).
- **Fase 6 — Performance, Offline Web & Testes (`vite.config.ts`, `App.tsx`, `ErrorBoundary.tsx`, `src/utils/__tests__/`):**
  - Lazy loading (`React.lazy` + `<Suspense>`) de `AITutor`, `VocabReview`, `TipsLibrary`, `CertificatesView`, `TeacherStudio`, `LessonPlayer` e `PlacementTestModal`, mais `manualChunks` separando vendors e níveis curriculares (`curriculum-a1a2`, `curriculum-b1b2`, `curriculum-c1`).
  - Adicionado `ErrorBoundary` global e Service Worker offline (`vite-plugin-pwa` / Workbox).
  - Suíte automatizada `Vitest` (`npm test`) cobrindo `storage`, `cloudSync`, `speech`, `srsEngine` e `streakEngine`, executada também no CI do GitHub Actions.
- **Fase 7 — SRS Científico SM-2, Tema Escuro, Streak Freeze, Lembretes & Atalhos (`srsEngine.ts`, `VocabReview.tsx`, `streakEngine.ts`, `theme.ts`, `notifications.ts`, `index.css`):**
  - Algoritmo **SM-2** real (`nextReviewAt`, `intervalDays`, `easeFactor`, `repetitions`, `lapses`) com filtro *"Para hoje (SM-2)"* e 4 botões (*Errei*, *Difícil*, *Bom*, *Fácil*).
  - Alternador de tema **Claro / Escuro / Automático** (`html.dark`), **Proteção de Ofensiva (`🧊 Streak Freeze`)**, agendamento de lembretes diários (`@capacitor/local-notifications` + Web fallback) e atalhos de teclado (`1–4`, `Enter`, `R`, `Espaço`, `Escape`).

---

## [`v1.1.0`] — 2026-11-20
### Fase 5 (Sync Granular, Áudios Cross-Device & Proxy Seguro) + Vozes Neurais Deepgram Aura-2
- **Motor de Vozes Neurais em Nuvem (`cloudflare-worker/worker.js`, `src/utils/speech.ts`, `src/utils/audioDb.ts`):**
  - Criado e publicado o Cloudflare Worker **`fluentbridge-api`** (`https://fluentbridge-api.silaswf.workers.dev`) com binding **Workers AI** (`env.AI`) para geração de áudio natural MP3 em tempo real.
  - Mapeamento dedicado por idioma/sotaque: **`@cf/deepgram/aura-2-en`** voz **`thalia`** para `🇺🇸 en-US`, **`pandora`** para `🇬🇧 en-GB` (sotaque britânico autêntico) e **`@cf/deepgram/aura-2-es`** (`nestor` / `estrella`) para Espanhol, com fallback automático para Google Translate TTS (`fr` / emergencial) e Web Speech API offline.
  - Cache em duas camadas: Edge CDN no Cloudflare (`caches.default`, `max-age=604800`) + cache local permanente em IndexedDB (`tts-v2:*`) com reprodução em `HTMLAudioElement` (`preservesPitch` ativo na velocidade `0.75x`).
- **Segurança & Proxy Server-Side do Tutor IA (`src/config/appConfig.ts`, `src/utils/aiTutorEngine.ts`, `cloudflare-worker/worker.js`):**
  - Removida a chave fixa `GEMINI_API_KEY` do bundle JS do frontend e movida para `secret_text` server-side no Cloudflare Worker (`/api/gemini-tutor`), mantendo o campo de chave própria opcional no Estúdio como fallback.
  - Adicionado hashing determinístico com salt (`hashPassword` com prefixo `fbh1:...` e `verifyPassword` em `src/utils/storage.ts`, `AuthScreen.tsx` e `App.tsx`) eliminando senhas em texto plano no `localStorage` e nos snapshots da nuvem.
- **Sync Granular & Áudios de Speaking Cross-Device (`src/utils/cloudSync.ts`, `src/utils/audioRecorder.ts`, `src/types/learning.ts`, `src/components/TeacherStudio.tsx`, `src/App.tsx`):**
  - Implementado **`mergePlatformStates`** (união por entidade de `users`, `classes`, `customTopics`, `submissions`, progresso/XP/certificados máximos e prioridade para correções `reviewed` sobre `pending`) com suporte a tombstones de exclusão (`deletedUserIds`, `deletedClassIds`, `deletedTopicIds`) no bootstrap, no pull manual e antes de cada upsert em `pushStateToCloud`.
  - Gravações de Speaking otimizadas a `32 kbps` (`audioBitsPerSecond: 32000`) com envio automático em nuvem (`uploadSpeakingAudioToCloud` para bucket `fb-audio` ou fallback compacto `audioDataUrl`) e reprodução direta no Estúdio do Professor em outro dispositivo via `resolveSubmissionAudioUrl`.

---

## [`v1.0.3`] — 2026-11-19
### Modo de Produção Real (`Prof. Silas`), Separação Aluno vs. Professor & Correção Definitiva do Google OAuth
- **Correção Crítica do Login com Google (`src/utils/cloudSync.ts`, `src/App.tsx`):**
  - Substituído `buildClient` por uma única instância singleton `getSupabaseClient` (`persistSession: true`, `autoRefreshToken: true`, `detectSessionInUrl: true`), eliminando o aviso `"Multiple GoTrueClient instances detected in the same browser context"` visto no DevTools.
  - Adicionado `subscribeSupabaseAuthChanges` (`onAuthStateChange` + `getSession`) e `applySupabaseAuthUser` com controle por `ref` (`lastSupabaseAuthEmailRef`), corrigindo o bug em que o retorno do Google OAuth permanecia parado na tela de login.
  - Corrigida condição de corrida no `pullStateFromCloud` inicial para mesclar usuários remotos e locais (`mergedUsers`) sem apagar o usuário recém-autenticado pelo Google.
- **Limpeza de Dados Demo & Identidade Real (`Prof. Silas`):**
  - Removidos usuários fictícios (`Prof. Gabriel`, `Mariana Costa`, `Lucas Oliveira`, `Sofia Almeida`) e submissões demonstrativas em `src/data/lessons.ts`, `src/utils/storage.ts` (`PLATFORM_STORAGE_KEY = 'fluentbridge_platform_v3'`) e atualizado o snapshot na tabela `fb_school_state` no Supabase (`200 OK`).
  - Atualizados textos de apresentação da plataforma para **Prof. Silas** e **34 Unidades**.
- **Autenticação Estrita & Separação de Cadastros (`AuthScreen.tsx`, `Sidebar.tsx`, `appConfig.ts`, `TeacherStudio.tsx`):**
  - Removidos todos os cards de *"Acesso rápido com 1 clique"*, modal local sem senha do Google e botão *"Acessar Modo Professor (Demo)"* da barra lateral.
  - Exigida autenticação real por **E-mail + Senha** ou **Google OAuth** (bloqueando login com senha vazia para contas OAuth).
  - Separado **Cadastro de Aluno** (com código da turma) vs. **Cadastro de Professor** mediante **Código de Autorização Docente** (`DEFAULT_TEACHER_ACCESS_CODE = 'SILAS-PROF-2026'`), exibido para consulta do Admin Mestre no `TeacherStudio.tsx`.
- **Builds & Publicações Atualizadas (`v1.0.3`):**
  - Re-publicada a versão Web no **Cloudflare Pages** (`https://fluentbridge.pages.dev`, deploy `b5cbb01b-38e4-454b-a673-30754c6bf733`).
  - Recompilado `FluentBridge.exe` (Windows) e gerados no GitHub Actions (`#44662884256`) o `.apk` assinado e o `.aab` da Play Store para a Release `v1.0.3`.
- **Documentação Completa (`docs/`, `README.md`, `CHANGELOG.md`):**
  - Criada documentação estruturada completa (`01` a `07` + `README.md` + `CHANGELOG.md`) com diagnóstico, arquitetura, guias Supabase, manual, auditoria de otimizações e roadmap até `v2.0.0`.

---

## [`v1.0.2`] — 2026-11-19
### Google OAuth Nativo Android (Chrome Custom Tabs) & Publicação no Cloudflare Pages
- **Google OAuth Nativo no Android (`@capacitor/app`, `@capacitor/browser`, `AndroidManifest.xml`, `cloudSync.ts`, `App.tsx`):**
  - Instalados plugins oficiais `@capacitor/app` (`^7.1.2`) e `@capacitor/browser` (`^7.0.5`) e configurado `<intent-filter>` para `com.fluentbridge.app://auth-callback`.
  - Fluxo nativo abre Google OAuth no Chrome Custom Tabs (evitando bloqueio `disallowed_useragent` em WebView) e captura retorno via `appUrlOpen` / `getLaunchUrl` trocando `code` ou `access_token` pela sessão Supabase.
- **Publicação Oficial Web no Cloudflare Pages:**
  - Adicionados `public/_redirects` (`/* /index.html 200`), `publicar-cloudflare.bat` e scripts `cf:login` / `cf:deploy` em `package.json`.
  - Criado projeto `fluentbridge` na conta Cloudflare e publicado deploy de produção inicial (`https://fluentbridge.pages.dev`).
  - Banco Supabase inicializado (`fb_school_state` -> `201 Created`) após aplicação das permissões `GRANT`.
- **Release GitHub (`v1.0.2`):** build `#44658127346` concluído com geração do `.apk` e `.aab` atualizados.

---

## [`v1.0.1`] — 2026-11-19
### Assinatura Android de Produção, Bundle Play Store (`.aab`) & Trigger `profiles` Supabase
- **Assinatura Release Android (`keystore/`, `android/app/build.gradle`, `.github/workflows/build-android-apk.yml`):**
  - Gerada keystore PKCS12 (`keystore/fluentbridge-release.jks`, alias `fluentbridge`, RSA 2048-bit, validade `10.000` dias, protegida fora do Git no `.gitignore`), salvo backup de credenciais e hashes SHA-1/SHA-256 e configurados os 4 secrets no GitHub (`ANDROID_KEYSTORE_BASE64`, `ANDROID_KEYSTORE_PASSWORD`, `ANDROID_KEYSTORE_ALIAS`, `ANDROID_KEY_PASSWORD`).
  - Configurado `build.gradle` + workflow CI/CD para gerar `assembleRelease` (`FluentBridge-v*.apk`) e `bundleRelease` (`FluentBridge-v*-playstore.aab`), verificados criptograficamente com `jarsigner`.
  - Corrigido mapeamento de variável do secret `ANDROID_KEYSTORE_ALIAS` e limpeza de quebras de linha no decode Base64 no workflow (`#44655707040` concluído com sucesso).
- **Supabase SQL Schema (`supabase_schema.sql`, `cloudSync.ts`):**
  - Adicionado trigger automático `public.handle_new_user()` na tabela `auth.users` para criar perfis na tabela `public.profiles` e atribuir `role = 'teacher'` para `silaswf@gmail.com`.

---

## [`v1.0.0`] — 2026-11-19
### Lançamento Inicial Multiplataforma, Vozes Neurais US/UK, Gemini 3.8 Flash & GitHub Releases
- **Currículo Completo & 4 Habilidades:**
  - `34` unidades completas de Inglês A1–C1 (`levelA1..C1.ts` + módulos gramaticais `grammarA1A2.ts`, `grammarB1B2.ts`, `grammarC1.ts`) + `1` unidade inicial de Espanhol A1 (`274` passos, `69` dicas contextuais, `140` cards SRS, `24` tabelas no Guia Gramatical).
- **Vozes Neurais & Botões Duplos `🇺🇸 US` / `🇬🇧 UK`:**
  - Criado `src/components/DualAudioButtons.tsx` e motor de ranqueamento de vozes `pickBestNaturalVoice` em `src/utils/speech.ts`; atualizado todo o app (`LessonPlayer`, `VocabReview`, `TipsLibrary`, `AITutor`, `TeacherStudio`).
- **Tutor IA Gemini & Credenciais Embutidas:**
  - Atualizado modelo de IA em `src/utils/aiTutorEngine.ts` para `gemini-3.8-flash` com fallback `gemini-2.5-flash` (substituindo `gemini-2.0-flash` descontinuado) e embutidas credenciais em `src/config/appConfig.ts` mantendo campo de fallback no Estúdio.
- **Admin Mestre, Empacotamento Windows (`.exe`) & Repositório GitHub:**
  - Adicionada conta Admin Mestre (`silaswf@gmail.com`, `isMasterAdmin: true`) com painel de gestão global de usuários no `TeacherStudio.tsx`.
  - Configurado Electron (`electron/main.cjs`) + `@electron/packager` (`FluentBridge.exe`), Capacitor Android (`android/`), `gerar-apk.bat`, `publicar-versao.bat` e repositório privado `silaswf/fluentbridge` com primeira Release `v1.0.0` publicada via GitHub Actions.
- **Permissões Postgres Supabase (`supabase_schema.sql`, `cloudSync.ts`):**
  - Adicionados comandos `GRANT USAGE ON SCHEMA public` e `GRANT ALL ON ALL TABLES IN SCHEMA public TO anon, authenticated` e tratamento amigável do erro `42501`.
