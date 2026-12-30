<!-- @file docs/AUDITORIA-INDEPENDENTE-POS-ONDAS-0-A-3.md — Auditoria global independente pós-execução das Ondas 0–3 (2026-12-21, v26.0.0/v26.0.1) e matriz histórica reconciliada em 2026-12-29 (v26.3.0 / commit 001b9f0). -->

# Auditoria Global Independente — Pós-Ondas 0, 1, 2 e 3 (`v26.0.0`)

> **Atualização `29/12/2026` (`v26.3.0` / Worker `v23.3.0` · commit `001b9f0`):** este documento preserva o registro histórico de `2026-12-21` e recebe ao final a **[Seção 8 — Reconciliação Histórica Consolidada (Ondas 0–3)](#8-reconciliação-histórica-consolidada--ondas-0-1-2-e-3-auditoria-global-29122026)** com todos os IDs originais reavaliados pela auditoria global independente. Para o diagnóstico completo atual (`9` P0 · `26` P1 · `15` P2 · `6` P3 · `4` P4 — veredito **`NÃO APTA`**), consulte **[AUDITORIA-INDEPENDENTE-GLOBAL-ATUALIZADA.md](./AUDITORIA-INDEPENDENTE-GLOBAL-ATUALIZADA.md)** e **[RELATORIO-MESTRE-SAÚDE-PLATAFORMA.md](./RELATORIO-MESTRE-SAÚDE-PLATAFORMA.md)**.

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

---

## 8. Reconciliação Histórica Consolidada — Ondas 0, 1, 2 e 3 (Auditoria Global `29/12/2026`)

> **Commit verificado:** `001b9f058ad3efea540895f93516710680d3a729` (`v26.3.0` / Worker `v23.3.0`).
> **Regras aplicadas:** nenhum ID antigo foi removido; itens antes marcados como concluídos sem evidência real foram reclassificados honestamente (destaque para `QA-NEW-02` = `NÃO IMPLEMENTADO`, `ARQ-NEW-02` e `QA-NEW-05` = `REGREDIDO`, `SEG-NEW-08` = `PARCIALMENTE IMPLEMENTADO` por `POST /api/certificates/register` ainda sem auth).
> **Taxonomia exata (7 categorias):** `CONFIRMADO E VALIDADO` · `IMPLEMENTADO, MAS NÃO TOTALMENTE VALIDADO` · `PARCIALMENTE IMPLEMENTADO` · `NÃO IMPLEMENTADO` · `REGREDIDO` · `BLOQUEADO POR DEPENDÊNCIA EXTERNA` · `INVALIDADO POR EVIDÊNCIA NOVA`.

| ID original | Onda | Área | Requisito | Implementação | Testes | Validação | Documentação | Status | Evidência |
| --- | :---: | --- | --- | --- | --- | --- | --- | --- | --- |
| `SEG-NEW-01` | 0 | Segurança | Fechar leitura R2 aberta em `GET /api/media/*` | Allowlist e auth implementadas | Unit `onda0SecurityWorker` | Sonda Stage `401` | Atualizada | `CONFIRMADO E VALIDADO` | `routes/media.js`; Stage `29/12/2026` |
| `SEG-NEW-02` | 0 | Segurança | Fechar `anon` em `fb_school_state` e isolar alunos | §19–§21 no código; §21.7 pendente em prod | Unit/mock §21 | Prod sem §21.7 | `CHANGELOG.md:45` | `IMPLEMENTADO, MAS NÃO TOTALMENTE VALIDADO` | `supabase_schema.sql` §§19–21 |
| `SEG-NEW-03` | 0 | Segurança | Impedir escalação via `profiles_self_update`/`handle_new_user` | Trigger + `handle_new_user` `'student'` | PGlite + `lint:rls` | Sem sonda negativa prod | Atualizada | `IMPLEMENTADO, MAS NÃO TOTALMENTE VALIDADO` | `supabase_schema.sql` §19 |
| `SEG-NEW-04` | 0 | Segurança | Bloquear takeover Google, PBKDF2 `fbp2:`, limpar hardcoded | Corrigido em `v26.1.4` pós-bug `v26.0.0` | Unit + secret-scan | Rotação prod não verificada | `docs/01`/`02` desatualizados | `IMPLEMENTADO, MAS NÃO TOTALMENTE VALIDADO` | `useAuthSession.ts`, `storage.ts` |
| `SEG-NEW-05` | 0 | Segurança | Restringir `cleanup_expired_speaking_audios` | Restrito a `service_role`/admin | PGlite | Sem teste prod | Atualizada | `IMPLEMENTADO, MAS NÃO TOTALMENTE VALIDADO` | `supabase_schema.sql` §19 |
| `SEG-NEW-06` | 0/2 | Segurança | Remover policies `USING (true)` e blind spot `lint:rls` | Limpou `assignments`/`community_*`; `live_sessions` e `storage.objects` abertas | `lint:rls` checa só 12/31 tabelas | Incompleto | Atualizada | `PARCIALMENTE IMPLEMENTADO` | `supabase_schema.sql:583-593, 253-262, 766-775` |
| `INF-NEW-01` | 0 | Infra/Seg | Remover e rotacionar senha keystore `gerar-apk.bat` | Removida do HEAD (`a6821b4`), presente no histórico `3278243` | CI secret-scan | Rotação humana pendente | Atualizada | `BLOQUEADO POR DEPENDÊNCIA EXTERNA` | `git log gerar-apk.bat` |
| `DATA-NEW-01` | 0 | Dados | Preservar 5 coleções no normalize/merge | Implementado | `onda0DataAndSchema` | Local | Atualizada | `CONFIRMADO E VALIDADO` | `storage.ts`, `stateMerge.ts` |
| `DATA-NEW-02` | 0 | Dados | Fail-closed e CAS em `pushStateToCloud` | Evoluído em `isolatedSync.ts`; CAS 0-row sem `.select()` | Unit/mock | Sem teste 2 aparelhos | Atualizada | `IMPLEMENTADO, MAS NÃO TOTALMENTE VALIDADO` | `isolatedSync.ts:1404-1410, 1468-1473` |
| `DATA-NEW-03` / `ARQ-NEW-01` / `PROF-NEW-01` / `INF-NEW-02` | 0 | Dados/Infra | Backup PITR real + restore | `audit_logs` errado (real `admin_audit_logs`), omite 16 tabelas, trunca 10k | Unit parcial | Sem restore real | Atualizada | `IMPLEMENTADO, MAS NÃO TOTALMENTE VALIDADO` | `routes/pitrBackup.js:18-33, 126-128` |
| `PROF-NEW-02` / `INF-NEW-03` | 0 | Prof/Infra | Webhook billing fail-closed + caps | Stripe/MP timing-safe + R2 idempotência | Stage `503` | Sem provedor real (`billingEnabled: false`) | Atualizada | `IMPLEMENTADO, MAS NÃO TOTALMENTE VALIDADO` | `routes/billing.js` |
| `AUD-NEW-01` | 0 | Áudio | CORS `X-TTS-Native-Rate` + fim slowdown duplo | Headers expostos | Stage `exposeHeadersPresent=true` | Escuta humana `zh`/`ja` pendente | Atualizada | `IMPLEMENTADO, MAS NÃO TOTALMENTE VALIDADO` | `lib/http.js`, `routes/tts.js` |
| `PERF-NEW-01` | 0 | Perf | Remover preload `5,21 MB` (`grammarGuide.ts`) | Lazy loading aplicado | `audit:bundle` | `1,17 MiB` SW / `0 >500 kB` | Atualizada | `CONFIRMADO E VALIDADO` | `vite.config.ts`, `dist/` |
| `QA-NEW-01` | 0 | QA/CI | Gates antes de `build-apk`/`build-windows` | Wired com `pull_request` | CI `52543260818` verde | Falta `audit:all`/`coverage` | Atualizada | `CONFIRMADO E VALIDADO` | `.github/workflows/build-android-apk.yml` |
| `A11Y-NEW-01` | 0 | A11y | Labels e `role="alert"` em `AuthScreen` | Implementado | `AuthScreen.a11y` | `axe` completo falta; SR manual pendente | Atualizada | `IMPLEMENTADO, MAS NÃO TOTALMENTE VALIDADO` | `AuthScreen.tsx`, `wcag-contrast.spec.ts` |
| `CUR-NEW-01` | 1 | Currículo | Embaralhar `correctIndex` + distratores plausíveis `ext_*` | Embaralhamento ok; `ext_ja`/`ext_zh`/simulados ruins | `onda1PedagogyAndAdaptive` | Reprovado qualitativamente | Atualizada | `PARCIALMENTE IMPLEMENTADO` | `optionBalancer.ts`, `ext_ja_b1b2.ts`, `ext_zh.ts` |
| `CUR-NEW-02` | 1 | Currículo | Destravar Q2–Q4 em `ExtensiveReadingStepView` | Abas inline ok; **botão `"Continuar"` pula Q2–Q4** (`LessonFooterBar.tsx:167-183` morto) | Teste parcial | Regressão/bypass no footer | Atualizada | `PARCIALMENTE IMPLEMENTADO` | `LessonFooterBar.tsx:167-183, 253` |
| `CUR-NEW-03` | 1 | Currículo | Acurácia `>=60%`, retry, `0 XP` em erro | Gate ativo; porém `LessonCompletionSummary` comemora com `<60%` | `onda1PedagogyAndAdaptive` | UI enganosa | Atualizada | `CONFIRMADO E VALIDADO` | `LessonPlayer.tsx:467-471` (`AUD-P1-22` na UI) |
| `CUR-NEW-04` | 1 | Currículo | `writing_free` por CEFR + keywords reais | Quebrado em `ja`/`zh` (`AUD-P0-05`) e sem detecção de idioma (`AUD-P1-20`) | Unit não testou CJK UI | Bloqueia CJK | Atualizada | `PARCIALMENTE IMPLEMENTADO` | `LessonPlayer.tsx:550-553`, `WritingStepView.tsx:174,215` |
| `CUR-NEW-05` | 1 | Currículo | Cronômetro real `rushed` (`visibilitychange`) | Implementado no `LessonPlayer` | `onda1PedagogyAndAdaptive` | Local | Atualizada | `CONFIRMADO E VALIDADO` | `LessonPlayer.tsx` |
| `CUR-NEW-08` / `ADP-NEW-07` | 1 | Curr/Adapt | Fim Catch-22 `masteryByConcept` | `computePassedLessonMasteryFloor` + `+0,15` (sem idempotência) | `masteryEngine.test.ts` | Local (`AUD-P1-20` no farm) | Atualizada | `CONFIRMADO E VALIDADO` | `useLearningFlow.ts:1192` |
| `ADP-NEW-02` | 1 | Adaptativa | Fechar bypass gate `strict` | `evaluateModuleGate` ativo; UI silenciosa no bloqueio | Unit | Local | Atualizada | `CONFIRMADO E VALIDADO` | `LearningPath.tsx:314-319` |
| `ADP-NEW-03` | 1 | Adaptativa | Conter explosão SRS pós-placement | Exclui `placementSkippedTopicIds` | Unit | Local | Atualizada | `CONFIRMADO E VALIDADO` | `useLearningFlow.ts`, `PlacementTestModal.tsx` |
| `IA-NEW-01` / `SEG-NEW-10` | 1 | IA/Seg | Hardening `/api/gemini-tutor` | Allowlist, 32KB, 20s timeout, JWT fail-closed | Stage `401` | Validado em Stage | Atualizada | `CONFIRMADO E VALIDADO` | `cloudflare-worker/routes/gemini.js` |
| `IA-NEW-02` | 1 | IA | Memória episódica + `masteryByConcept` + `errorTag` | Implementado + `TutorDailyMissionBanner` (fixo B1) | Unit | Qualidade real Gemini pendente | Atualizada | `IMPLEMENTADO, MAS NÃO TOTALMENTE VALIDADO` | `tutorPromptBuilder.ts`, `AITutor.tsx:772` |
| `IA-NEW-03` | 1 | IA | Metas por `goalIndex` sem XP manual | Implementado (`tutorMissionRubric` tem bug recusa educada) | `onda1TutorAndAudio` | Local | Atualizada | `CONFIRMADO E VALIDADO` | `tutorMissionRubric.ts:255` |
| `IA-NEW-05` | 1/2 | IA | Corrigir `isCjk('ja')` em `tutorOfflineDrill.ts` | Omitido `languageCode` em 3 chamadas (`L299,346,376`) | Unit parcial | Quebrado p/ CJK | Atualizada | `PARCIALMENTE IMPLEMENTADO` | `tutorOfflineDrill.ts:199-205,299,346,376` |
| `PROF-NEW-03` | 1 | Prof | Remover `'en'` hardcoded em turmas/certificados | Seletor/badge dinâmicos | `onda1TeacherAndData` | Local | Atualizada | `CONFIRMADO E VALIDADO` | `TeacherStudio.tsx`, `ClassesManagementTab.tsx` |
| `PROF-NEW-04` | 1 | Prof | RBAC turmas/coordenador + `auditLogs` | Implementado | `onda1TeacherAndData` | Local | Atualizada | `CONFIRMADO E VALIDADO` | `useTeacherHandlers.ts`, `useAdminHandlers.ts` |
| `PROF-NEW-05` | 1 | Prof | Isolar rascunho na fila de correção | Resync por `selectedSub?.id` | `onda1TeacherAndData` | Local | Atualizada | `CONFIRMADO E VALIDADO` | `TeacherStudio.tsx` |
| `PROF-NEW-06` | 1 | Prof | `ConfirmDialog` + export JSON sem segredos | Implementado | `onda1TeacherAndData` | Local | Atualizada | `CONFIRMADO E VALIDADO` | `SchoolSettingsTab.tsx` |
| `DATA-NEW-04` | 1 | Dados | Bloquear autodesbloqueio/escalação no merge | Hardened `v26.1.4` + trigger §21 | `mergePrivilegeRelationalSync` | Local | Atualizada | `CONFIRMADO E VALIDADO` | `stateMerge.ts`, `isolatedSync.ts` |
| `DATA-NEW-05` | 1 | Dados | `fb-audio` prefixo/signedUrl/DELETE | Signed URL 60d ok; policy cross-school aberta (`AUD-P0-03`) e expiração silenciosa | Local | Sem teste real Storage | Atualizada | `IMPLEMENTADO, MAS NÃO TOTALMENTE VALIDADO` | `cloudAudioStorage.ts`, `supabase_schema.sql:766-775` |
| `DATA-NEW-07` | 1 | Dados | Corrigir corrida `offlineOutbox` | `store.delete(id)` seletivo; compactação IDB no-op (`AUD-P1-23`) | Unit | Parcial | Atualizada | `PARCIALMENTE IMPLEMENTADO` | `offlineOutbox.ts:69-118,224-265` |
| `DATA-NEW-08` | 1 | Dados | Proteger downgrade `curriculumSchemaVersion` | `Math.max` aplicado (`1` vs `3` diverge em 2 arquivos) | Unit | Local | Atualizada | `CONFIRMADO E VALIDADO` | `useLearningFlow.ts`, `migrateState.ts` |
| `AUD-NEW-02` | 1 | Áudio | `PlacementTestModal` 65/65 sotaques | Valida via `getRegionalAccents` | `onda1TutorAndAudio` | Local | Atualizada | `CONFIRMADO E VALIDADO` | `PlacementTestModal.tsx` |
| `AUD-NEW-03` | 1 | Áudio | Normalização BCP-47 Tier 4 | `resolveBcp47ForLocale()` | `onda1TutorAndAudio` | Local | Atualizada | `CONFIRMADO E VALIDADO` | `speech.ts` |
| `AUD-NEW-04` | 1 | Áudio | Não cachear `languageFallback: true` | Bloqueado em R2/IDB (mas gera custo repetido) | Unit | Sem check prod | Atualizada | `IMPLEMENTADO, MAS NÃO TOTALMENTE VALIDADO` | `tts.js:616`, `speechAudioCache.ts:294` |
| `I18N-NEW-01` / `A11Y-NEW-08` | 2 | I18n/A11y | RTL `ar`/`he` via `isRtlLanguage` | `<main dir="ltr" data-content-dir>`; falta RTL no Tutor | E2E parcial | Sem native RTL | Atualizada | `IMPLEMENTADO, MAS NÃO TOTALMENTE VALIDADO` | `App.tsx:766`, `TutorComposer.tsx` |
| `I18N-NEW-02` | 2 | I18n | Expandir `i18n.ts` nas telas | Só `11/164` TSX (`6,7%`) usam `tUi()` | Testado só em parte | Quebra WCAG 3.1.1 | Atualizada | `PARCIALMENTE IMPLEMENTADO` | `src/utils/i18n.ts` |
| `I18N-NEW-03..09` | 2 | I18n | `pt-BR` dates, `PlacementTestModal`, `'he'` stroke, `languages.ts` 12, `WordBank`, `NFKC`, CJK bigram | Niqqud strip feito; demais itens pendentes | — | Não implementado | Atualizada | `NÃO IMPLEMENTADO` | `VocabIntroStep.tsx:148`, `languages.ts`, `webSpeechFallback.ts:315` |
| `A11Y-NEW-02` | 2 | A11y | `<html lang>` e `lang=""` em blocos estrangeiros | Apenas `5/164` TSX definem `lang=""` | Unit parcial | WCAG 3.1.2 aberto | Atualizada | `PARCIALMENTE IMPLEMENTADO` | `LessonPlayer.tsx:685` |
| `A11Y-NEW-03/04` / `UI-NEW-06` | 2 | A11y/UI | `useAccessibleModal` + `inert` | 2 overlays sem dialog, `inert` incompleto, Escape duplo, `<main>` duplicado | `audit:all` cego | Incompleto | Atualizada | `PARCIALMENTE IMPLEMENTADO` | `AppDownloadGateway.tsx`, `LessonCompletionSummary.tsx` |
| `A11Y-NEW-05/06` | 2 | A11y | `useLessonKeyboard` + `aria-live` no footer | Implementados | Unit | Local | Atualizada | `CONFIRMADO E VALIDADO` | `useLessonKeyboard.ts`, `LessonFooterBar.tsx` |
| `A11Y-NEW-07` / `UI-NEW-03` | 2 | A11y/UI | Alvos `>=24×24px` + `focus-visible` | Há botões `<24px` em `LearningPathFilters`, `StudentScheduleModal`, `SchoolCoordinatorPanel` | E2E parcial | Não verificado em todas as views | Atualizada | `PARCIALMENTE IMPLEMENTADO` | `LearningPathFilters.tsx:109` |
| `A11Y-NEW-09` | 2 | A11y | `<track kind="captions">` em `InteractiveVideoView` | Zero `<track>` encontrado | — | Ausente | Atualizada | `NÃO IMPLEMENTADO` | `InteractiveVideoView.tsx` |
| `A11Y-NEW-10` | 2 | A11y | `tabIndex={-1}` em `<main>` + `axe` full em todas as views | `<main>` sem `tabIndex={-1}`; `axe` full só em 2 views | E2E parcial | Ausente | Atualizada | `NÃO IMPLEMENTADO` | `App.tsx:764`, `wcag-contrast.spec.ts:122-128` |
| `UI-NEW-01/02/07` | 2 | UI/UX | Sidebar compacta, `<AccentBadge />`, remoção pill redundante | Implementados | E2E/unit | Local | Atualizada | `CONFIRMADO E VALIDADO` | `AccentBadge.tsx`, `SidebarNavItems.tsx` |
| `UI-NEW-04/05` | 2 | UI/UX | Densidade mobile / `TipsLibrary` / `NewsHub` | Parcial | — | Não re-medido | Atualizada | `PARCIALMENTE IMPLEMENTADO` | `TipsLibrary.tsx`, `NewsHub.tsx` |
| `ENG-NEW-01..04` | 2 | Engajamento | Dia-0, 1 CTA, KPIs reais, `productAnalytics`, Web Push | `TrialMiniLessonModal` dá 30 XP com 0/3; Web Push sem listener `push` (`AUD-P1-11`); WPM/minutos fictícios (`AUD-P1-22`) | E2E parcial | Incompleto | Atualizada | `PARCIALMENTE IMPLEMENTADO` | `vite.config.ts`, `retrospectiveEngine.ts` |
| `PERF-NEW-02/03` | 2 | Perf | Lazy loaders + SW precache `<=25 / <1,2 MiB` | `13` entradas / `1,17 MiB`, `0 >500 kB` | `audit:bundle` | Local | Atualizada | `CONFIRMADO E VALIDADO` | `check-bundle-budget.mjs` |
| `PERF-NEW-04` / `INF-NEW-04` | 2 | Perf/Infra | Rollup cotas R2 + cota diária TTS | `/api/tts` não chama `checkPersistentDailyQuota` (`AUD-P1-13`) | Unit parcial | R2 RMW não-atômico | Atualizada | `PARCIALMENTE IMPLEMENTADO` | `worker.js:394-420`, `lib/quotas.js` |
| `PERF-NEW-05/06/08/09/10` | 2 | Perf | `React.memo`, `audioDb` 150 MB RAM, RUM 5s, realtime no boot | `0` `React.memo`; `audioDb` retém RAM; RUM tem timeout 5s; `subscribeCommunityRealtime(() => {})` | — | Não implementado | Atualizada | `NÃO IMPLEMENTADO` | `audioDb.ts:53`, `observability.ts:201`, `App.tsx:343` |
| `ARQ-NEW-02` / `ARQ-01` | 2 | Arq | Contexts + decomposição (<600 LOC) | `App.tsx` `913→1.011`, `AITutor.tsx` `861→953`, `LearningPath.tsx` `754→813` | — | **Cresceram** | Atualizada | `REGREDIDO` | Contagem LOC `001b9f0` |
| `ARQ-NEW-03` | 2 | Arq | Fim dual sync + dirty timestamps | Push duplo relacional+JSONB ainda ocorre a cada 1,8s | Unit | Parcial | Atualizada | `IMPLEMENTADO, MAS NÃO TOTALMENTE VALIDADO` | `useCloudSyncController.ts:274-314` |
| `ARQ-NEW-04/05/07/09/10` | 2 | Arq | `switch (lang)`, kill-switch, `onTrayAction`, órfãos, DO | `switch (lang)` ativo; `LANGUAGE_KILL_SWITCHES` e `onTrayAction` ociosos; sem DO | Parcial | Incompleto | Atualizada | `PARCIALMENTE IMPLEMENTADO` | `courseLoader.ts:183`, `preload.cjs:14` |
| `ARQ-NEW-06` | 2 | Arq | Remover SQL permissivo embutido em `cloudSync.ts` | Removido em `v26.1.4` | `auditFixEmbeddedSqlAdminRole` | Local | Atualizada | `CONFIRMADO E VALIDADO` | `cloudSync.ts` |
| `ARQ-NEW-08` | 2 | Arq | Eliminar `catch` silenciosos | Parcial (`QuotaExceededError`, `quotas.js` fail-open) | Parcial | Incompleto | Atualizada | `PARCIALMENTE IMPLEMENTADO` | `storage.ts:805`, `quotas.js` |
| `SEG-NEW-07` | 2 | Seg | `SET search_path` + revogar `GRANT ALL` | Aplicado §§19–20 | PGlite + `lint:rls` | Prod não verificado | Atualizada | `IMPLEMENTADO, MAS NÃO TOTALMENTE VALIDADO` | `supabase_schema.sql` §§19–20 |
| `SEG-NEW-08` | 2 | Seg | Autenticar `certificates/register`, LTI, billing, telemetry | Billing/LTI ok; **`POST /api/certificates/register` e `telemetry` sem auth!** | Unit billing/lti | Falha crítica ativa | Atualizada | `PARCIALMENTE IMPLEMENTADO` | `routes/certificates.js:74-115` (`AUD-P0-01`) |
| `SEG-NEW-09` | 2 | Seg | RBAC em Meet e `media/upload` | `videos/*` e `images/concepts/*` abertos a alunos; `GOOGLE_REFRESH_TOKEN` compartilhado | — | Falha ativa | Atualizada | `PARCIALMENTE IMPLEMENTADO` | `media.js:138-153`, `googleMeet.js:46-66` |
| `SEG-NEW-11` | 2 | Seg | Limpar dados/tokens locais no `handleLogout()` | `handleLogout()` não limpa `localStorage`/IDB/outbox/Meet | — | Vazamento PC compartilhado | Atualizada | `NÃO IMPLEMENTADO` | `useAuthSession.ts:633-647` (`AUD-P1-09`) |
| `SEG-NEW-12` / `SEG-07` | 2/3 | Seg/LGPD | Exclusão completa LGPD Art. 18 | Deixa `auth.users`, `storage.objects`, `community_*`, `certificate_verifications`, R2 | — | Parcial | Atualizada | `PARCIALMENTE IMPLEMENTADO` | `supabase_schema.sql:2374-2398` |
| `SEG-NEW-13` | 2 | Seg | Allowlist de provedores Web Push + timeout | Aceita qualquer HTTPS não-privado (sem timeout) | — | Risco SSRF | Atualizada | `NÃO IMPLEMENTADO` | `routes/push.js:77-103` |
| `SEG-NEW-14` / `INF-NEW-07` | 2 | Sec/Infra | SHA-256 updater Electron + upgrade Electron | SHA-256 ok, **mas redirect 3xx pula `isAllowedUpdateUrl`**, `electron 35.7.5` com alerta `high` | Unit parcial | Smoke `.exe` pendente | Atualizada | `IMPLEMENTADO, MAS NÃO TOTALMENTE VALIDADO` | `electron/main.cjs:134-142, 209` |
| `SEG-NEW-15/16` | 2 | Seg | CSP estrita, rate limit distribuído, admin email | `script-src 'self' https:` aberto; rate limit em memória; email hardcoded | — | Parcial | Atualizada | `PARCIALMENTE IMPLEMENTADO` | `public/_headers:9`, `appConfig.ts:15` |
| `DATA-NEW-06/09/10` | 2 | Dados | `xpByLanguage` merge, sync entre abas, `QuotaExceededError`, R2 atômico | Sem `BroadcastChannel`, `QuotaExceededError` silencioso, R2 RMW | — | Parcial | Atualizada | `PARCIALMENTE IMPLEMENTADO` | `stateMerge.ts:246-256`, `storage.ts:805` |
| `IA-NEW-04/06/07/08` | 2 | IA | `systemInstruction`, fim `gemini-3.8-flash`, pronúncia real, histórico | `gemini-3.8-flash` ativo, prompt misturado, oral exam por palavras, histórico efêmero | — | Aberto | Atualizada | `NÃO IMPLEMENTADO` | `aiTutorEngine.ts:385,778`, `chainedOralExamEngine.ts:421` |
| `ADP-NEW-01/04/05/06` | 2 | Adapt | Decay `mastery`, FSRS elapsed days, `irt` unificado | `fsrsEngine.ts:89` usa `intervalDays`; sem decay | — | Parcial | Atualizada | `PARCIALMENTE IMPLEMENTADO` | `fsrsEngine.ts:89` |
| `PROF-NEW-07..11` | 2 | Prof | `SecurityCompliancePanel`, CSV injection, >1.000 users, timeouts Meet | Panel `29/73` + verde falso; CSV sem escape em 2 abas; cap 1.000; 0 timeout Meet | — | Aberto | Atualizada | `NÃO IMPLEMENTADO` | `SecurityCompliancePanel.tsx:218,302`, `adminAuth.js:97` |
| `INF-NEW-05` | 2 | Infra | Cron unificado `*/15 * * * *` | Implementado (`wrangler.jsonc`) | Deploy `557f726b` | Prod ativo | Atualizada | `CONFIRMADO E VALIDADO` | `wrangler.jsonc` |
| `INF-NEW-06/08/09/10` | 2 | Infra | Alertas, CI keystore só tags, lifecycle R2 | `env.staging` criado; keystore decodificada em todo push `main`; lifecycle R2 ausente | Parcial | Parcial | Atualizada | `PARCIALMENTE IMPLEMENTADO` | `build-android-apk.yml:152-180` |
| `AUD-NEW-05..08` | 2 | Áudio | Cota TTS, timeout Deepgram, telemetria pós-`play`, prefetch | Parciais | — | Parcial | Atualizada | `PARCIALMENTE IMPLEMENTADO` | `speech.ts`, `worker.js` |
| `QA-NEW-02` | 2 | QA | JWT e timeout em `synthetic-health-check.mjs` & `load-test-worker.mjs` | **Falsa validação anterior:** ambos seguem sem `Authorization` (`401`) | Falha `401` garantida | Não implementado | Corrigida agora | `NÃO IMPLEMENTADO` | `synthetic-health-check.mjs:25-39`, `load-test-worker.mjs:39-44` |
| `QA-NEW-03/04/06/08` | 2 | QA | Thresholds cobertura, `audit:all`, WebKit/baselines, Gradle tests | Cobertura `48,5%` sem thresholds; só Chromium; `0` baselines PNG; sem Gradle test | — | Parcial | Atualizada | `PARCIALMENTE IMPLEMENTADO` | `playwright.config.ts`, `vitest.config.ts` |
| `QA-NEW-05` | 2 | QA | Reduzir testes frágeis `readFileSync` | **Subiram de `14` para `23` arquivos!** | — | Regressão | Atualizada | `REGREDIDO` | Busca em `src/utils/__tests__/` |
| `QA-NEW-07` | 2 | QA | Conectar `tutorCostEstimator`/`productAnalytics` | Ambos conectados na UI | Local | `audit:all` só checa `existsSync` | Atualizada | `IMPLEMENTADO, MAS NÃO TOTALMENTE VALIDADO` | `QuotasAndBillingPanel.tsx`, `App.tsx` |
| `CUR-NEW-06/07/09` | 3 | Currículo | 3–4 opções autorais, léxico CEFR, Pré-A1 | Packs 17/17 após `enrichCourseCohesion`; déficit C1; erros `ar`; 3 drills Pré-A1 | `curriculum:audit` | Insuficiente p/ C1 real | Atualizada | `PARCIALMENTE IMPLEMENTADO` | `courseLoader.ts:560-611`, `lexicalExpansion_ar.ts` |
| `ADP-08` | 3 | Adapt | Auditar aberturas sem pré-requisito | `unexplainedWithoutPrerequisites === 0` | `onda3CurriculumAndStage` | Local | Atualizada | `CONFIRMADO E VALIDADO` | `curriculumPlanner.ts` |
| `A11Y-10` | 3 | A11y | Check advisory AAA High-Contrast | Adicionado em `e2e/wcag-contrast.spec.ts:319` | Playwright PASS | Advisory (não bloqueia) | Atualizada | `CONFIRMADO E VALIDADO` | `wcag-contrast.spec.ts` |
| `CUR-AUD-01` / `I18N-01` / `CUR-NEW-10` | 3 | Curr/I18n | Revisão nativa `docs/08` (17 idiomas) | `0/17` assinados | Ferramenta pronta | Pendente humano | Atualizada | `BLOQUEADO POR DEPENDÊNCIA EXTERNA` | `reports/native-review/` |
| `AUD-20` / `A7` / `AUD-NEW-09` / `AUD-19` | 3 | Áudio | Escuta 65 sotaques + sonda JWT | `0/65` ouvidos; sonda sem JWT | Ferramenta pronta | Pendente humano/JWT | Atualizada | `BLOQUEADO POR DEPENDÊNCIA EXTERNA` | `a7-accents-matrix.csv` |
| `A11Y-02` / `UI-AUD-04` / `QA-07` / `QA-06` / `QA-09` / `DATA-05` / `INF-05` / `PROF-01/02` | 3 | Externos | Leitores de tela, `.exe`/`.apk` físico, OAuth sintético prod, PITR cronometrado, 5–8 docentes | Google OAuth aprovado externamente `29/12/2026`; demais pendentes | — | Pendente externo | Atualizada | `BLOQUEADO POR DEPENDÊNCIA EXTERNA` | — |
| `DATA-08` | 3 | Dados | Aplicar SQL §§18–22 em prod | §21.1–21.6 aplicados; **§21.7 e §22 pendentes** | PGlite local | Parcial prod | `CHANGELOG.md:45` | `PARCIALMENTE IMPLEMENTADO` | `supabase_schema.sql` |
| `SEG-08` | 3 | Seg | Matriz rota×papel autenticada em staging | Apenas sonda negativa não autenticada | Stage `401`/`503` | Sem JWT | Atualizada | `PARCIALMENTE IMPLEMENTADO` | Sondas `29/12/2026` |
| `IA-05/06/08` / `PERF-06` / `DATA-03` / `ENG-02` / `ADP-03` / `INF-03/04` | 3 | Campo | Latência, RUM, coortes D1/D7/D30, faturas reais | Instrumentado localmente | — | Sem dados de campo | Atualizada | `BLOQUEADO POR DEPENDÊNCIA EXTERNA` | — |
