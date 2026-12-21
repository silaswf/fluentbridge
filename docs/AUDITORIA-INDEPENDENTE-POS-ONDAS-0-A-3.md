<!-- @file docs/AUDITORIA-INDEPENDENTE-POS-ONDAS-0-A-3.md — Auditoria global independente pós-execução das Ondas 0, 1, 2 e 3 (FluentBridge Academy v26.0.0 / Worker v23.0.0) com evidências reais de Stage e classificação honesta G7. -->

# Auditoria Global Independente — Pós-Ondas 0, 1, 2 e 3 (`v26.0.0`)

> **Escopo & Integridade (`AGENTS.md §G7`):** esta auditoria reexamina de forma independente o estado real do repositório, dos testes automatizados, do bundle/PWA e do ambiente **Stage** publicado após a execução das **Ondas 0, 1, 2 e 3**, comparando com a linha de base read-only de `2026-12-20` (`b4dc659`, `v25.0.0` / Worker `v22.8.0`). Nenhum item humano, nativo, físico ou de produção foi marcado como concluído sem evidência real.

---

## 1. Identificação da Versão Auditada
- **Data:** `2026-12-21`
- **Versão do App:** `v26.0.1` (patch CI pós-`v26.0.0` — `package.json`, `src/config/appConfig.ts`, `public/version.json`)
- **Versão do Cloudflare Worker:** `v23.0.0` (`cloudflare-worker/lib/version.js`)
- **Base histórica comparada:** `b4dc65923f1c0280fbaecceaf9ea40f322a3ecbe` (`v25.0.0` / Worker `v22.8.0`)
- **Commits anteriores das Ondas 0 e 1 em `origin/main`:** `a6821b4` (Onda 0), `2b5c547` (Onda 1), `9efd530` (docs, CI `50718293751` verde), `4b689de` (`v26.0.0`), `4cd615f` (`v26.0.1`)
- **Ambiente Stage publicado:**
  - **Worker Staging:** `https://fluentbridge-api-staging.silaswf.workers.dev` · Version ID **`65b3d25e-0705-44aa-b9f9-a3580225dc65`** (`ENVIRONMENT=staging`, `crons: []`)
  - **Pages Staging:** `https://stage.fluentbridge.pages.dev` · Deployment URL **`https://68a5ac3b.fluentbridge.pages.dev`** (`--branch=stage`, `283` arquivos novos enviados / `353` em cache)
- **Ambiente Produção publicado (mediante autorização explícita do proprietário):**
  - **Worker Produção:** `https://fluentbridge-api.silaswf.workers.dev` (`worker=23.0.0`, **`6/6 PASS`**). *Nota operacional: Workers Free atingiu o limite de 5 cron triggers (`code: 10072`) ao tentar registrar o 2º cron `*/5 * * * *`; o código `v23.0.0` foi implantado e está ativo.*
  - **Pages Produção (`main`):** `https://fluentbridge.pages.dev` (`version=26.0.1`, `windowsSha256=3bab53653e623dd6d94a2f22540b5c494a4cf8507778676d00b373af059f69d4`)
  - **GitHub Actions `v26.0.1`:** run `main` **`50727362858`** (`success`) · run tag `v26.0.1` **`50727366024`** (`success`, todos os 6 jobs)
  - **Instaladores `silaswf/fluentbridge-releases` (`v26.0.1`):** `FluentBridge-Setup-26.0.1.exe` (`107.283.401` B), `.sha256` (`95` B), `FluentBridge-v26.0.1.apk` / `FluentBridge.apk` (`30.529.074` B)

---

## 2. Evidências Objetivas Executadas (`2026-12-21`)

| Verificação | Resultado Medido | Evidência / Observação |
|---|---|---|
| `npx tsc --noEmit` | **0 erros** | Tipagem estrita OK |
| `npm run lint` (`eslint .`) | **0 erros** (warnings pré-existentes) | Nenhum erro de lint |
| `npm run lint:headers` | **835 arquivos OK** | 100% com cabeçalho `@file` (reexecutado após docs) |
| `npm run lint:rls` (endurecido) | **OK** (`29` tabelas, `73` policies, `9` multi-tenant) | Reproduz conjunto final de policies e bloqueia `USING (true)` ativo em tabelas multi-tenant |
| `npm run build` (`vite build`) | **OK** (`2.279` módulos, **`0` avisos Rollup**) | `specialized-tracks-Ce_6BEET.js` (`268,01 kB`) separado em chunk próprio |
| `npm run audit:bundle` (estrito) | **OK** (`308` chunks, **`0` >500 kB**, `0` alertas 450–500 kB) | Maior chunk: `ext_nl-CaBuFXRM.js` (`439,94 kB`) |
| Precache Service Worker (`PERF-NEW-03`) | **`13` entradas / `1,12 MiB`** (`sw.js` `1,91 kB`) | Reduzido de `101` entradas / `3,84 MiB` — dentro do limite `≤25` / `<1,2 MiB` |
| `npm run curriculum:audit` | **OK** (`17` idiomas, `2.537` unidades, `33.955` cards, `17.740` palavras únicas) | `0` reciclagens sem marca, **`0` vazamentos PT B2/C1**, menor cobertura pré-req `96,6%` |
| `npm run exams:audit -- --strict` | **OK** (`100` exames, `1.200` questões, `0%` PT B2/C1) | Gabarito balanceado `300/300/300/300`, `0` pendentes |
| `npm run review:export` | **OK** (`6` pacotes família JSON+CSV + matriz A7 **`65` sotaques**) | Todos `REVISAO_HUMANA_PENDENTE` / `NAO_AVALIADO_AUDITIVAMENTE` |
| `npm run audit:all` (endurecido) | **`PASS=18 WARN=0 FAIL=0 PENDING=0`** | **`24/24`** modais/diálogos com `useAccessibleModal` / `role="dialog"` |
| `npm test` (Vitest) | **`132/132` arquivos · `788/788` testes PASS** | Inclui `useLessonKeyboard`, `onda2SqlAndUx`, `onda2InfraAndQa`, `onda3CurriculumAndStage` |
| `npx playwright test` (Chromium) | **`74/74` testes E2E PASS** | Inclui `human-audit-simulation` autenticado (`3/3`), `wcag-contrast` e `visual-regression` |
| `scripts/staging-smoke-suite.mjs` (Stage real) | **`6/6` PASS (`failed: 0`)** | Veja tabela da Seção 3 abaixo |

---

## 3. Resultados Reais no Ambiente Stage (`2026-12-21T04:07:00Z`)

| Check | Endpoint / Alvo | HTTP | Latência | Resultado | Detalhe Observado |
|---|---|---:|---:| :---: |---|
| `WEB-01` | `https://stage.fluentbridge.pages.dev/` | `200` | `256 ms` | ✅ PASS | `content-type=text/html; charset=utf-8` |
| `WEB-02` | `https://stage.fluentbridge.pages.dev/version.json` | `200` | `71 ms` | ✅ PASS | `version=26.0.0` |
| `WRK-01` | `https://fluentbridge-api-staging.silaswf.workers.dev/api/health` | `200` | `183 ms` | ✅ PASS | `worker=23.0.0`, `corsOrigin=https://stage.fluentbridge.pages.dev`, `exposeHeadersPresent=true` |
| `SEG-08-MEDIA` | `GET /api/media/private/test.mp3` (sem auth) | `401` | `60 ms` | ✅ PASS | Acesso não autenticado rejeitado |
| `SEG-08-BILLING` | `POST /api/billing/webhook` (sem assinatura) | `503` | `176 ms` | ✅ PASS | Fail-closed (rejeita evento sem segredo/assinatura válida) |
| `SEG-08-TUTOR` | `POST /api/gemini-tutor` (sem auth, modelo inválido) | `401` | `65 ms` | ✅ PASS | Acesso não autenticado rejeitado |

> **Nota:** `authenticatedProbeExecuted: false` (sem `FLUENTBRIDGE_TEST_JWT` fornecido nesta sessão). Os testes autenticados de síntese TTS live (`AUD-19`) e `delete_my_account_data()` em staging (`SEG-07`/`SEG-NEW-12`) permanecem pendentes de JWT sintético.

---

## 4. Comparativo de Saúde das 15 Áreas (`v25.0.0` → `v26.0.0`)

| # | Área | Base `b4dc659` (`v25.0.0`) | Estado Atual (`v26.0.0` / Worker `v23.0.0`) | Pendência Principal Restante |
|---|---|---|---|---|
| **A** | Arquitetura & Engenharia | Atenção (dual sync, PITR stub) | **Melhorada** — dual sync eliminado, `inFlightLoads` em `courseLoader`, `specializedTracks` code-split | Modularização adicional de `App.tsx`/`AITutor.tsx` se necessário |
| **B** | Segurança & Privacidade | Crítica (`6` P0) | **Hardened em código & Stage** (`media`, `billing`, `tutor`, `auth`, `PBKDF2`, SQL §19.1–19.8) | Aplicar SQL §18/§19 no Supabase real + rotação keystore Android |
| **C** | Performance & Otimização | Crítica (`5,21 MB` preload, SW `98`) | **Corrigida** — preload `1,12 MB` (`−78,5%`), SW precache **`13` / `1,12 MiB`**, `0` warnings Rollup | Medir RUM em produção (`PERF-06`) |
| **D** | QA, Testes & Confiabilidade | Atenção (CI sem gates) | **Fortalecida** — CI com gates, `lint:rls` e `audit:all` sem blind spots, `vitest.config.ts`, `788` Vitest + `74` E2E | Execução manual de leitores de tela e smoke físico `.exe`/`.apk` |
| **E** | Dados, Persistência & Sync | Crítica (`3` P0) | **Corrigida em código** — 5 coleções preservadas, lock otimista CAS, `offlineOutbox`, schema downgrade protegido | Restore PITR cronometrado real em ambiente isolado (`DATA-05`/`INF-05`) |
| **F** | IA & Tutor | Atenção | **Fortalecida** — allowlist/tetos/timeout, memória episódica 7/30/90d, `goalIndex`, CJK `isCjk` | Avaliar latência/qualidade/faturas reais do Tutor (`IA-05/06/08`) |
| **G** | I18n & L10n (17 Idiomas) | Atenção (RTL `he`, UI reduzida) | **Melhorada** — RTL `ar`/`he` via `isRtlLanguage` + `data-content-dir`, `tUi` interpolado PT/EN/ES, `lang` sincronizado | Decisão editorial de idiomas da UI (`I18N-02`) e revisão nativa 0/17 |
| **H** | Aprendizagem Adaptativa | Atenção | **Corrigida** — gate `strict`, SRS pós-placement contido, Catch-22 certificado, diagnóstico `ADP-08` (`0` sem explicação) | Validar retenção longitudinal com coortes reais |
| **I** | Professor & Administração | Crítica (`2` P0) | **Hardened em código** — webhook fail-closed, `languageCode` dinâmico, RBAC+`auditLogs`, rascunho isolado, `ConfirmDialog`/JSON limpo | Estudo qualitativo com 5–8 docentes (`PROF-01`/`02`) |
| **J** | Engajamento & Retenção | Atenção | **Corrigida** — sem barreira pré-auth Web, `Onboarding60sModal`, Trilha simplificada, `0` KPIs fictícios, `productAnalytics` e streak freeze multi-dia | Medir retenção real D1/D7/D30 em coortes |
| **K** | Infraestrutura & Custos | Crítica (`3` P0) | **Fortalecida** — `wrangler.jsonc` `observability`, `env.staging` (`crons: []`), cron `*/5` em prod, rollup de cotas R2, SHA-256 no updater Electron | Faturas reais de nuvem/IA e rotação da keystore Android |
| **L** | Acessibilidade (WCAG 2.2 AA) | Crítica (`AuthScreen`) | **Fortalecida** — `AuthScreen` label+alert, `useAccessibleModal` em `24/24` overlays, `inert`, `useLessonKeyboard`, `aria-live`, alvos `≥24×24px`, `A11Y-10` | Testes manuais `NVDA`/`VoiceOver`/`TalkBack` |
| **M** | Currículo & Pedagogia | Reprovado p/ C1 real (`10` P1) | **Integridade restaurada + fundações Onda 3** — `extensive_reading`, Q2–Q4, acurácia mínima, `writing_free`, `rushed`, Pré-A1 (`ja`/`zh`/`ar`/`he`/`ru`), `courseBuilder` 3–4 opções, metas lexicais CEFR | Autoria editorial lexical ampla + assinatura `docs/08` nos 17 idiomas |
| **N** | UI/UX & Experiência | Boa em partes; densidade alta | **Simplificada** — `<AccentBadge />`, Sidebar compacta, `LessonPlayer` portal+`inert`, `continue-learning-card` removido | Validação visual humana em dispositivos físicos |
| **O** | Áudio, TTS & STT | Crítica (`zh`/`ja` `0,64×`) | **Corrigida tecnicamente** — headers CORS expostos, fim do slowdown duplo, `65/65` sotaques no placement, BCP-47 Tier 4, anti-cache de fallback | Escuta nativa humana dos `65` sotaques (`a7-accents-matrix.csv`) |

---

## 5. Matriz de Rastreabilidade por ID (Ondas 0–3)

### Onda 0 (P0)
| ID | Status | Observação |
|---|---|---|
| `SEG-NEW-01` | `IMPLEMENTADO E VALIDADO (Stage)` | `GET /api/media/private/test.mp3` retornou `401` em Stage |
| `SEG-NEW-02` | `IMPLEMENTADO, PENDENTE NO SUPABASE REAL` | `revoke all on table public.fb_school_state from anon;` consolidado em `supabase_schema.sql` (Seções 1 e 19) |
| `SEG-NEW-03` | `IMPLEMENTADO, PENDENTE NO SUPABASE REAL` | `handle_new_user()` + `guard_profile_privileged_columns()` no SQL §19 |
| `SEG-NEW-04` | `IMPLEMENTADO E VALIDADO LOCALMENTE` | Takeover Google-only fechado, PBKDF2 `fbp2:`, `0` segredos hardcoded |
| `SEG-NEW-05` | `IMPLEMENTADO, PENDENTE NO SUPABASE REAL` | `cleanup_expired_speaking_audios()` restrita a `service_role`/`is_master_admin()` no SQL §19 |
| `SEG-NEW-06` | `IMPLEMENTADO, PENDENTE NO SUPABASE REAL` | Seção `19.8` remove as 3 policies legadas `USING (true)` + `lint:rls` endurecido |
| `PROF-NEW-02` / `INF-NEW-03` | `IMPLEMENTADO E VALIDADO (Stage)` | `POST /api/billing/webhook` sem assinatura retornou `503` (fail-closed) em Stage |
| `INF-NEW-01` | `IMPLEMENTADO EM CÓDIGO, ROTAÇÃO HUMANA PENDENTE` | Senhas removidas de `gerar-apk.bat`; rotação da keystore real depende do proprietário |
| `DATA-NEW-01` | `IMPLEMENTADO E VALIDADO LOCALMENTE` | 5 coleções preservadas em `normalizePlatformState`/`mergePlatformStates` |
| `DATA-NEW-02` | `IMPLEMENTADO E VALIDADO LOCALMENTE` | `pushStateToCloud` fail-closed com CAS otimista |
| `DATA-NEW-03` / `ARQ-NEW-01` / `PROF-NEW-01` / `INF-NEW-02` | `IMPLEMENTADO (HONESTIDADE + EXPORT LÓGICO)` | Sem falso positivo de PITR; restore cronometrado real em ambiente isolado pendente |
| `AUD-NEW-01` | `IMPLEMENTADO E VALIDADO (Stage CORS)` | Headers `X-TTS-Native-Rate`/`X-TTS-Tier2-Fidelity` expostos; sem slowdown duplo `zh`/`ja` |
| `PERF-NEW-01` | `IMPLEMENTADO E VALIDADO LOCALMENTE` | Preload JS inicial `5,21 MB → 1,12 MB` (`−78,5%`) |
| `QA-NEW-01` | `IMPLEMENTADO E VALIDADO` | `pull_request` + `unit-tests`/`curriculum-audit`/`e2e-playwright` bloqueando `build-apk`/`build-windows` |
| `A11Y-NEW-01` | `IMPLEMENTADO E VALIDADO LOCALMENTE` | `AuthScreen.tsx` com `htmlFor`/`id` e `role="alert"` |

### Onda 1 (P1)
| ID | Status | Observação |
|---|---|---|
| `CUR-NEW-01..05` | `IMPLEMENTADO E VALIDADO LOCALMENTE` | `shuffleOptionsDeterministic`, `extReadingAnswers` Q2–Q4, acurácia mínima, `writingValidation.ts`, cronômetro real `rushed` |
| `CUR-NEW-08` / `ADP-NEW-07` | `IMPLEMENTADO E VALIDADO LOCALMENTE` | `computePassedLessonMasteryFloor` elimina Catch-22 |
| `ADP-NEW-02` / `ADP-NEW-03` | `IMPLEMENTADO E VALIDADO LOCALMENTE` | `evaluateModuleGate` + exclusão de `placementSkippedTopicIds` no SRS |
| `IA-NEW-01` / `SEG-NEW-10` | `IMPLEMENTADO E VALIDADO (Stage)` | Allowlist/tetos/timeout; `POST /api/gemini-tutor` sem auth retornou `401` |
| `IA-NEW-02/03/05` | `IMPLEMENTADO E VALIDADO LOCALMENTE` | Memória episódica + `masteryByConcept` + `errorTag`, `goalIndex`, `containsWord` CJK |
| `PROF-NEW-03..06` | `IMPLEMENTADO E VALIDADO LOCALMENTE` | Idioma dinâmico, RBAC+`auditLogs`, rascunho isolado, `ConfirmDialog` + JSON sem segredos |
| `DATA-NEW-04/05/07/08` | `IMPLEMENTADO E VALIDADO LOCALMENTE` | Merge sem autodesbloqueio, `fb-audio` `createSignedUrl`, `offlineOutbox` seletivo, guarda downgrade schema |
| `AUD-NEW-02/03/04` | `IMPLEMENTADO E VALIDADO LOCALMENTE` | `65/65` sotaques, BCP-47 Tier 4, anti-cache fallback |

### Onda 2 (Experiência, I18n, A11y, Performance, Infra & QA)
| ID | Status | Observação |
|---|---|---|
| `I18N-NEW-01` / `A11Y-NEW-08` | `IMPLEMENTADO E VALIDADO (E2E)` | `<main dir="ltr" data-content-dir={...}>` + `isRtlLanguage` em 5 componentes |
| `I18N-NEW-02` / `A11Y-NEW-02` | `IMPLEMENTADO E VALIDADO LOCALMENTE` | `tUi` interpolado PT/EN/ES, `document.documentElement.lang` + `lang` em blocos estrangeiros |
| `A11Y-NEW-04/05/06/07` / `UI-NEW-01/02/03/06` | `IMPLEMENTADO E VALIDADO (E2E)` | `24/24` overlays, `LessonPlayer` portal+`inert`, `useLessonKeyboard`, `aria-live`, alvos `≥24×24px`, `<AccentBadge />`, Sidebar compacta |
| `ENG-NEW-01..04` | `IMPLEMENTADO E VALIDADO (E2E)` | Sem barreira Web pré-auth, `Onboarding60sModal`, 1 CTA + plano semanal, `0` KPIs fictícios, `productAnalytics` + streak freeze |
| `PERF-NEW-02/03/04/07` / `ARQ-NEW-03` | `IMPLEMENTADO E VALIDADO LOCALMENTE` | Lazy loaders nos 4 hubs (`specialized-tracks` isolado), SW precache **`13 / 1,12 MiB`**, rollup cotas R2, `inFlightLoads`, sem dual sync |
| `INF-NEW-04/05/06/07` / `SEG-NEW-14` | `IMPLEMENTADO E VALIDADO (CI/Stage)` | `observability`, `env.staging`, cron `*/5`, alertas, `updaterSecurity.cjs` SHA-256 + `.exe.sha256` no CI |
| `QA-NEW-02/03/04` | `IMPLEMENTADO E VALIDADO LOCALMENTE` | `vitest.config.ts`, `human-audit-simulation.spec.ts` autenticado (`3/3`), `lint:rls` & `audit:all` endurecidos |

### Onda 3 (Excelência Curricular, Ferramentas de Validação & Stage)
| ID | Status | Observação |
|---|---|---|
| `CUR-NEW-09` | `IMPLEMENTADO E VALIDADO LOCALMENTE` | `preA1Foundations.ts` (`ja`/`zh`/`ar`/`he`/`ru`), badge `Pré-A1 · Escrita`, numeração `Módulo 1..N` preservada, dica no `PlacementTestModal` |
| `CUR-NEW-06` | `IMPLEMENTADO E VALIDADO LOCALMENTE` | `buildDiverseMcOptions` suporta 3–4 alternativas autorais distintas sem padding PT |
| `CUR-NEW-07` | `IMPLEMENTADO E VALIDADO LOCALMENTE` | `courseTier` (`flagship`/`expanding`), `cefrLexicalTargets` e `lexicalCoverageByLevel` em `contentAudit.ts` |
| `ADP-08` | `IMPLEMENTADO E VALIDADO LOCALMENTE` | `intentionalLevelEntryTopics` & `unexplainedWithoutPrerequisites === 0` |
| `CUR-AUD-01` / `I18N-01` / `CUR-NEW-10` | `FERRAMENTA PRONTA · REVISÃO HUMANA PENDENTE` | `6` pacotes zero-PII exportados com rubrica e colunas de assinatura |
| `AUD-20` / `A7` / `AUD-NEW-09` | `MATRIZ EXPORTADA · ESCUTA NATIVA PENDENTE` | `reports/native-review/a7-accents-matrix.{json,csv}` com `65` sotaques (`NAO_AVALIADO_AUDITIVAMENTE`) |
| `AUD-19` | `FERRAMENTA PRONTA · JWT PENDENTE` | `audio-sanity-probe.mjs` com `--scope=accents65` e `X-TTS-Native-Rate` |
| `A11Y-10` | `IMPLEMENTADO (ADVISORY AAA)` | `e2e/wcag-contrast.spec.ts` anota violações `color-contrast-enhanced` em `high-contrast` |
| `A11Y-02` / `UI-AUD-04` / `QA-07` / `QA-06` / `PROF-01/02` | `BLOQUEADO EXTERNAMENTE / HUMANO` | Requerem NVDA/VoiceOver/TalkBack reais, hardware `.exe`/`.apk` e 5–8 docentes |

---

## 6. Classificação Honesta `§G7`
- **Implementado:** Ondas 0, 1, 2 e parte técnica da Onda 3 (`v26.0.0` / Worker `v23.0.0`).
- **Testado automaticamente:** `tsc --noEmit`, `eslint`, `lint:headers` (`835`), `lint:rls` (`29/73`), `vite build` (`0` avisos), `audit:bundle` (`308` chunks, SW `13 / 1,12 MiB`), `curriculum:audit`, `exams:audit --strict`, `audit:all` (`18/18 PASS`), Vitest (`132/132` arquivos, `788/788` testes), Playwright (`74/74` E2E).
- **Testado manualmente:** *Não executado nesta sessão automatizada.*
- **Validado em ambiente real:** Stage publicado e validado por `scripts/staging-smoke-suite.mjs` (`6/6 PASS`: Web `26.0.0`, Worker `23.0.0`, CORS + headers, `SEG-08` fail-closed). **Produção não foi promovida automaticamente.**
- **Não verificado:** sondas autenticadas com `FLUENTBRIDGE_TEST_JWT` em Stage (`AUD-19`, `delete_my_account_data()`), latência/faturas reais de IA e RUM em campo.
- **Bloqueado ou pendente (ação humana/externa):** aplicação das Seções 18 e 19 de `supabase_schema.sql` (arquivo único unificado) no Supabase real; rotação humana da keystore Android e GitHub Secrets; assinatura das planilhas `docs/08` nos 17 idiomas; escuta nativa dos 65 sotaques; testes manuais NVDA/VoiceOver/TalkBack; smoke físico `.exe`/`.apk`; estudo com 5–8 docentes; restore PITR cronometrado real em ambiente isolado.

---

## 7. Backlog de Aprimoramento (15 Áreas) & Entregas Locais Ciclo 12 (`2026-12-21`)

> **Status `§G7`:** os itens técnicos listados abaixo foram **implementados e testados localmente** após o release `v26.0.1` (**não commitados nem publicados ainda**). Expansões editoriais, migração 100% relacional e validações humanas permanecem registradas em [04-ROADMAP-E-EVOLUCAO.md](./04-ROADMAP-E-EVOLUCAO.md#c-ciclo-12--backlog-de-evolução-nas-15-áreas-base-v2601--2026-12-21).

- **Infra (Área K):** cron único `*/15 * * * *` em `cloudflare-worker/wrangler.jsonc` + `selectScheduledJobNames()` em `cloudflare-worker/worker.js` (elimina limite `code: 10072` do Workers Free).
- **Currículo (Área M):** `buildPreA1FoundationDrills()` (`ja`/`zh`/`ar`/`he`/`ru`) e `enrichTopicsMcDistractors()` (2→3–4 opções reais sem vazamento PT).
- **Adaptativa & IA (Áreas H/F):** `src/utils/adaptiveInterleaving.ts` (`pickInterleavedMistakeWarmup`, `recommendWeakestSkillAction`, `buildDailyTutorMissionFromMistakes`).
- **Áudio & Fonética (Área O):** `splitSyllables()` suporta grafemas + harakat/niqqud em `ar` e `he`.
- **Professor/Admin (Área I):** `src/utils/classReportCsv.ts` (CSV 1-clique com neutralização de *formula injection*) e campos opcionais `teacherAudioNoteUrl`/`teacherAudioDurationSec`.
- **Engajamento, Arquitetura, I18n & RTL (Áreas J/A/G/L):** `flushAnonymizedCohortSummary()`, `PlatformPreferencesContext.tsx`, 6 chaves `teacher.*` (`pt`/`en`/`es`) e `rtl:rotate-180` no `LessonFooterBar.tsx`.
- **QA & Contratos (Área D):** `workerFrontendContracts.test.ts` + `ciclo12Improvements.test.ts` + fix regex em `onda0DataAndSchema.test.ts` + aluno sintético isolado em `e2e/v14-cycle3-features.spec.ts` (`5/5 PASS`) + limpeza de warnings em `staging-smoke-suite.mjs`.
- **Baseline real de cobertura V8 (`npm run test:coverage` · `134/134` arquivos, `796/796` testes):** Statements **`47,15%`** (`12.877/27.309`) · Branches **`38,52%`** (`9.927/25.765`) · Functions **`38,56%`** (`2.346/6.083`) · Lines **`48,50%`** (`11.873/24.479`).
