<!-- @file docs/AUDITORIA-QA-CONFIABILIDADE.md — Auditoria independente read-only de QA, Testes e Confiabilidade do FluentBridge Academy (v25.0.0 / Worker v22.8.0 / commit b4dc659). -->

# Auditoria D — QA, Testes e Confiabilidade

## 1. Data e Identificação
- **Data da auditoria:** `2026-12-20`
- **Documento:** `docs/AUDITORIA-QA-CONFIABILIDADE.md`
- **Área:** QA, Testes Automatizados, CI/CD e Confiabilidade (Auditoria D)
- **Modo de execução:** Read-only (nenhum teste foi alterado, pulado ou enfraquecido)

## 2. Branch, Commit e Versão Examinados
- **Branch:** `main`
- **Commit:** `b4dc65923f1c0280fbaecceaf9ea40f322a3ecbe`
- **Versão do App:** `v25.0.0` (`package.json`)
- **Versão do Cloudflare Worker:** `v22.8.0` (`cloudflare-worker/`)

## 3. Escopo
Inventário completo de testes unitários (`src/**/__tests__/*`), E2E (`e2e/*.spec.ts`), scripts de auditoria/sonda/carga (`scripts/*`), relatório de cobertura (`reports/coverage/coverage-summary.json`), pipeline CI/CD (`.github/workflows/build-android-apk.yml`) e execução segura local dos checks read-only.

## 4. Metodologia
- Execução real local em `2026-12-20` dos checks seguros: `npx tsc --noEmit`, `npm run lint`, `npm run lint:headers`, `npm run lint:rls`, `npm run audit:bundle` e `npm test` (`vitest run src`).
- Inspeção qualitativa das asserções em testes unitários, specs E2E e scripts de CI para diferenciar testes comportamentais reais de *string-matching* estático ou mocks triviais.

## 5. Resumo Executivo
A suíte unitária e os gates estáticos rodam bem localmente (**`743/743` testes Vitest aprovados em `105,20s`**, `0` erros TypeScript/ESLint, `816/816` headers `@file`). **Contudo, a confiabilidade real da esteira de qualidade está comprometida por falhas graves:**
1. **`QA-NEW-01` (P0):** Os jobs de release `build-apk` e `build-windows` **não dependem** de `curriculum-audit` nem de `e2e-playwright` — falhas em lint, currículo, exames ou E2E **não bloqueiam publicação** de `.apk`/`.aab`/`.exe`!
2. **`QA-NEW-02` (P1):** `synthetic-health-check.mjs` e `load-test-worker.mjs` chamam `/api/tts` sem JWT e quebram (`HTTP 401`) contra o modo strict em produção.
3. **`QA-NEW-03` (P1):** Cobertura reportada de **`64,83%`** omite `100 / 172` componentes UI e `8 / 10` hooks por ausência de `coverage.all: true`.
4. **`QA-NEW-04` (P1):** Checks com falsa confiança (`human-audit-simulation.spec.ts` nunca faz login e aceita foco em `BODY`; `audit-platform-complete.mjs` aprova `A11Y-08` se `>=1` modal for acessível).

**Contagem de achados desta área:** `1` P0 · `3` P1 · `4` P2 · `0` P3 (`8` achados `CONFIRMADO`).

## 6. Inventário & Resultados Executados (`2026-12-20`)
- **Testes unitários:** `121` arquivos (`743/743` testes passando em `105,20s`, `0` `test.skip`). Apenas `8` usam `@testing-library/react`; **`14` usam `node:fs` `readFileSync` para checar substrings no código**.
- **Playwright E2E:** `20` specs (`playwright.config.ts`: somente **Chromium Desktop**, `workers: 1`, `retries: 0`), `15` chamadas `waitForTimeout` em `7` specs, `0` baselines PNG commitados.
- **CI/CD:** apenas `1` workflow (`.github/workflows/build-android-apk.yml`).
- **Cobertura (`reports/coverage/coverage-summary.json`):** Linhas `64,83%` (`12.141/18.726`), Statements `63,20%`, Funções `59,85%`, Branches `50,78%` (sem `coverage.all: true`).
- **Checks executados ao vivo nesta auditoria:**
  - `npx tsc --noEmit` → **PASS** (`exit 0`).
  - `npm run lint` → **PASS** (`0` erros; warnings concentrados em `__tests__`).
  - `npm run lint:headers` → **PASS** (`816` arquivos OK).
  - `npm run lint:rls` → **PASS** (`29` tabelas / `70` policies — ver blind spot em `SEG-NEW-06`).
  - `npm run audit:bundle` → **PASS** (`299` chunks, `0` >500kB, `swPrecacheCount: 98`).
  - `npm test` (`vitest run src`) → **PASS** (`121/121` arquivos, `743/743` testes em `105,20s`).

## 7. Resultados e 8. Evidências

### `QA-NEW-01` — Bypass de gates de qualidade no pipeline CI/CD de release
- **Área:** CI/CD / Integridade de Release
- **Descrição:** O workflow não dispara em `pull_request` e os jobs de build/publicação ignoram `curriculum-audit` (ESLint, exames, currículo) e `e2e-playwright`.
- **Evidência / Arquivo e linha:** `.github/workflows/build-android-apk.yml:5-12, 66, 94, 118-119` (`build-apk` tem `needs: secret-scan`), `217-218` (`build-windows` depende apenas de `build-apk`).
- **Método de validação:** Inspeção estática do YAML do GitHub Actions.
- **Resultado observado:** Uma regressão que quebre ESLint, auditoria curricular ou Playwright não impede a geração nem o upload público de APK/AAB/`.exe`.
- **Impacto:** Artefatos defeituosos podem ser publicados automaticamente em `silaswf/fluentbridge-releases`.
- **Severidade:** **P0** | **Confiança / Classificação:** **CONFIRMADO**
- **Recomendação:** Adicionar trigger `pull_request`, criar job dedicado `unit-tests` (Vitest + cobertura + `audit:bundle`) e configurar `build-apk` com `needs: [secret-scan, unit-tests, curriculum-audit, e2e-playwright]`.
- **Critério de aceitação futuro:** Falha deliberada em lint, teste unitário, currículo ou Playwright bloqueia `build-apk` e `build-windows`.

### `QA-NEW-02` — Scripts de health check sintético e carga quebram com `HTTP 401` contra JWT estrito
- **Área:** QA Operacional / Ferramentas de Confiabilidade
- **Descrição:** Os scripts chamam `/api/tts` sem header `Authorization`.
- **Evidência / Arquivo e linha:** `cloudflare-worker/worker.js:368-383` (exige JWT Supabase), `scripts/synthetic-health-check.mjs:25-29` (sem auth nem timeout), `scripts/load-test-worker.mjs:39-44, 92` (sem auth).
- **Método de validação:** Inspeção estática.
- **Resultado observado:** `synthetic-health-check.mjs` falha no check 3 e `load-test-worker.mjs` mede rejeições `401` em vez de síntese/cache TTS.
- **Impacto:** Falsa telemetria de carga e perda de monitoramento sintético real.
- **Severidade:** **P1** | **Confiança / Classificação:** **CONFIRMADO**
- **Recomendação:** Suportar `FLUENTBRIDGE_TEST_JWT` (como `audio-sanity-probe.mjs`), adicionar `AbortController` e validar `HTTP 200` + `X-TTS-Cache`.
- **Critério de aceitação futuro:** Ambos os scripts validam respostas `200` autenticadas em staging/prod sem tratar `401` como sucesso.

### `QA-NEW-03` — Métrica de cobertura inflada esconde `100` componentes UI e `8` hooks não cobertos
- **Área:** Cobertura de Testes
- **Descrição:** Ausência de `vitest.config.ts` e `coverage.all: true` instrumenta apenas arquivos importados pelos testes.
- **Evidência / Arquivo e linha:** `package.json:13`, `vite.config.ts:1-357`, `reports/coverage/coverage-summary.json` (`100/172` componentes em `src/components/` e `8/10` hooks ausentes; `AITutor.tsx`, `MockExamHub.tsx`, `ExamRunnerView.tsx`, `MistakeNotebookView.tsx`, `SecurityCompliancePanel.tsx`, `SchoolEnterprisePanel.tsx`, `translate.js`, `youtubeStudy.js` com `0%`; `billing.js` `1,75%`; `certificates.js` `3,38%`; `lti.js` `5,4%`; `SpeakingStepView.tsx` `8,86%`).
- **Método de validação:** Análise direta de `coverage-summary.json`.
- **Resultado observado:** `64,83%` superestima a proteção real das telas e fluxos críticos.
- **Impacto:** Decisões de release baseadas em cobertura aparente enganosa.
- **Severidade:** **P1** | **Confiança / Classificação:** **CONFIRMADO**
- **Recomendação:** Adicionar `vitest.config.ts` com `coverage: { all: true, include: ['src/**/*.{ts,tsx}','cloudflare-worker/**/*.js'], exclude: ['src/data/curriculum/**'] }` e thresholds progressivos.
- **Critério de aceitação futuro:** Relatório de cobertura inclui todos os arquivos não-dados e mede progresso real em UI/hooks/Worker.

### `QA-NEW-04` — Asserções triviais / falsa confiança em E2E e auditoria estática
- **Área:** Qualidade das Asserções
- **Descrição:** Testes e checks passam mesmo em cenários quebrados ou incompletos.
- **Evidência / Arquivo e linha:** `e2e/human-audit-simulation.spec.ts:9-14, 63-72` (não faz login; aceita `'BODY'` como foco válido após `Tab`); `scripts/audit-platform-complete.mjs:131-135` (`modalsAccessibleCount > 0 ? 'PASS' : 'WARN'`, ignora `ConfirmDialog` e dialogs inline); `e2e/visual-regression.spec.ts:93-97` (`toHaveScreenshot` atrás de `VISUAL_STRICT=1` sem PNGs de referência).
- **Método de validação:** Inspeção estática dos specs e scripts.
- **Resultado observado:** `audit:all` exibe `18/18 PASS` e `human-audit-simulation` passa mesmo sem autenticar nem mover foco para controle interativo.
- **Impacto:** Regressões reais de acessibilidade, UI e modais passam despercebidas.
- **Severidade:** **P1** | **Confiança / Classificação:** **CONFIRMADO**
- **Recomendação:** Autenticar no `human-audit-simulation.spec.ts`, remover `'BODY'` da lista permitida, exigir `modalsAccessibleCount === modalInventory.length` (incluindo `*Dialog.tsx` e inline `role="dialog"`) e commitar baselines visuais ou descontinuar o claim de visual snapshot.
- **Critério de aceitação futuro:** Quebra de foco ou modal sem `useAccessibleModal` falha no CI.

### `QA-NEW-05` — Dependência excessiva de `readFileSync` (substring matching) e login demo local em E2E
- **Área:** Acoplamento de Testes / Realismo
- **Descrição:** `14` testes unitários verificam strings no código-fonte em vez de comportamento; E2E quase todo usa login fallback local (`silaswf@gmail.com` / `<senha-padrao-legada-removida>`) e mocks de `/signup` e `/api/gemini-tutor`.
- **Evidência / Arquivo e linha:** `src/utils/__tests__/v83Features.test.ts:34-68`, `ux19To25.test.tsx:86-98`, `e2e/fluentbridge.spec.ts:13-14`, `v16-cycle4-rbac-auth.spec.ts:17-18,52-61`, `tutor-pedagogy.spec.ts:13-14,28-44,87`.
- **Método de validação:** Busca e leitura de arquivos de teste.
- **Resultado observado:** Refatorações quebram testes de string enquanto bugs reais de integração escapam.
- **Severidade:** **P2** | **Confiança / Classificação:** **CONFIRMADO**
- **Recomendação:** Migrar testes `readFileSync` para testes comportamentais e criar perfil E2E opt-in contra staging real.
- **Critério de aceitação futuro:** Testes de cache/headers/modais validam execução real em vez de strings no fonte.

### `QA-NEW-06` — Matriz Playwright apenas Chromium Desktop + `15` `waitForTimeout` hardcoded
- **Área:** Flakiness / Compatibilidade Cross-Browser
- **Descrição:** Zero cobertura automatizada em WebKit (iOS/Safari PWA) ou Firefox e uso de sleeps fixos.
- **Evidência / Arquivo e linha:** `playwright.config.ts:10-20`; `15` chamadas `waitForTimeout` em `human-audit-simulation.spec.ts:39,66`, `human-journey.spec.ts:362,481`, `v12-p1-features.spec.ts:77,85`, `v14-cycle3-features.spec.ts:61,75`, `visual-regression.spec.ts:32,70`, `wcag-contrast.spec.ts:43,57,77,220`.
- **Método de validação:** Inspeção estática.
- **Resultado observado:** Risco de regressões invisíveis no Safari/iOS PWA e flakiness sob carga no CI.
- **Severidade:** **P2** | **Confiança / Classificação:** **CONFIRMADO**
- **Recomendação:** Trocar `waitForTimeout` por asserções determinísticas e incluir projeto WebKit (ao menos em nightly/release).
- **Critério de aceitação futuro:** Zero `waitForTimeout` nos specs e smoke WebKit verde.

### `QA-NEW-07` — Módulos testados apenas isoladamente e aprovados no `audit:all` sem fiação em produção
- **Área:** Confiabilidade de Gates / Código Desconectado
- **Descrição:** `audit-platform-complete.mjs` marca `PASS` baseado apenas em `fs.existsSync`.
- **Evidência / Arquivo e linha:** `src/utils/tutorCostEstimator.ts:46` (`0` callers de produção), `src/utils/productAnalytics.ts:137` (`exportAnonymizedCohortSummary` com `0` callers; `recordProductMetric` só em `PlacementTestModal.tsx:605,632`), `scripts/audit-platform-complete.mjs:103,115`.
- **Método de validação:** Busca de referências em `src/`.
- **Resultado observado:** Falsos `PASS` para telemetria de produto e estimador de custo.
- **Severidade:** **P2** | **Confiança / Classificação:** **CONFIRMADO**
- **Recomendação:** Integrar os módulos nos fluxos reais ou removê-los do critério `PASS` de `audit:all`.
- **Critério de aceitação futuro:** Todo check `PASS` em `audit:all` comprova uso efetivo em runtime.

### `QA-NEW-08` — Zero testes automatizados para wrappers nativos Electron e Capacitor Android
- **Área:** Confiabilidade Multiplataforma
- **Descrição:** Nenhum teste cobre IPC/updater do Electron nem testes unitários Gradle/deep-link OAuth Android.
- **Evidência / Arquivo e linha:** `electron/main.cjs:1-276`, `capacitor.config.ts:1-24`, `.github/workflows/build-android-apk.yml:118-266`.
- **Método de validação:** Inventário de testes e CI.
- **Resultado observado:** Regressões nativas chegam ao usuário final antes de serem detectadas.
- **Severidade:** **P2** | **Confiança / Classificação:** **CONFIRMADO**
- **Recomendação:** Adicionar testes Node para allowlist/hash do updater Electron e `./gradlew testReleaseUnitTest` no job `build-apk`.
- **Critério de aceitação futuro:** Testes nativos executam no CI antes da publicação de artefatos.

### Matriz de Cobertura por Área Funcional (16 Áreas)
| Área Funcional | Unit / Componente | E2E (Playwright) | Lacunas Críticas |
|---|---|---|---|
| **Auth (Email/Google/SSO/Recovery)** | Parcial (`AuthScreen`/`useAuthSession` fora da cobertura) | Parcial (mocks `/signup`, resto login demo) | Login/refresh/OAuth/SSO real |
| **RBAC (4 papéis / Multi-Tenant)** | Forte em lógica (`rlsPolicies`, `tenantEngine`) | Parcial (sem Coordenador) | Isolamento cross-school real e Coordenador |
| **Persistência / Sync / CRDT / Offline** | Forte unit (`cloudSync`, `migrateState`, `storage`) | Fraca (`OfflineConflictModal` ausente) | `useCloudSyncController` (0%), conflito Supabase real |
| **Currículo / 17 Idiomas** | Muito forte (`curriculumAudit`, `vocabLedger`) | Moderada | Revisão linguística nativa pendente (0/17) |
| **LessonPlayer (16 tipos)** | Muito fraca (`SpeakingStepView` 8,86%, `lessonCheckUtils` 35,4%) | Parcial | `extensive_reading` Q2–Q4, `writing_free`, vidas, atalhos |
| **Checkpoints & Mastery** | Forte (`checkpointEngine`, `masteryEngine`) | Forte (`checkpoint-flow.spec.ts`) | Bypass em modo `strict` não testado |
| **Placement (CAT / IRT)** | Forte (`placementEngine`, `irtDifficultyEngine`) | Fraca (sem spec dedicada de conclusão) | `PlacementTestModal` e skip de áudio em mobile |
| **Simulados / Prova Oral** | Forte em scoring (`examScoring`, `examsC81Closure`) | Parcial | `MockExamHub` (0%), `ExamRunnerView` (0%), `ChainedOralExamModal` (1,26%) |
| **Áudio / TTS / STT** | Forte unit | Nenhuma ao vivo | Sonda 17 idiomas / 65 sotaques não automatizada |
| **Tutor IA (F8/F9)** | Forte em engines | Boa mockada (`tutor-pedagogy.spec.ts`) | `AITutor.tsx` (0%), SSE Gemini real |
| **Estúdio do Professor** | Parcial | Smoke | Round-trip de correção, draft contamination, CSV |
| **Admin Panel** | Moderada | Smoke | `SecurityCompliancePanel` (0%), `SchoolEnterprisePanel` (0%) |
| **Mobile / Responsividade** | Fraca | Boa em overflow (360/390) | Toque real, WebKit/iOS Safari |
| **Acessibilidade (WCAG 2.2 AA)** | Parcial | Parcial (`axe` completo só em 2 views) | `AuthScreen`, `LessonPlayer`, modais, leitores de tela |
| **Erro / Recuperação Offline** | Moderada | Parcial (`tutorOfflineDrill`) | `ErrorBoundary`, quedas 429/503/Supabase |
| **Electron / Capacitor** | Nenhuma | Nenhuma | Auto-updater, IPC, OAuth deep-link Android |

## 9. Resumo por Severidade
- **P0 (1):** `QA-NEW-01`.
- **P1 (3):** `QA-NEW-02`, `QA-NEW-03`, `QA-NEW-04`.
- **P2 (4):** `QA-NEW-05`, `QA-NEW-06`, `QA-NEW-07`, `QA-NEW-08`.
- **P3 (0).**

## 10. Pontos Positivos
- `743/743` testes Vitest passando localmente sem nenhum `test.skip`.
- Boa cobertura de motores puros (`masteryEngine`, `checkpointEngine`, `vocabLedger`, `srsEngine`, `cloudSync` merge).
- Gates `tsc`, `eslint` (`0` erros), `lint:headers` (`816/816`) e `audit:bundle` funcionando localmente.

## 11. Riscos
Publicação de releases quebrados pelo CI sem dependência entre jobs, falsa sensação de segurança por cobertura parcial e ausência de validação WebKit/nativa.

## 12. Recomendações Prioritárias
1. Bloquear `build-apk`/`build-windows` atrás de `unit-tests`, `curriculum-audit` e `e2e-playwright` + adicionar `pull_request` (`QA-NEW-01`).
2. Configurar `coverage.all: true` (`QA-NEW-03`) e endurecer `human-audit-simulation.spec.ts`/`audit:all` (`QA-NEW-04`).
3. Corrigir auth nos scripts `synthetic-health-check.mjs` e `load-test-worker.mjs` (`QA-NEW-02`).
4. Cobrir `LessonPlayer` (`extensive_reading` Q2–Q4, `writing_free`), `TeacherStudio` drafts e `AuthScreen` com testes comportamentais reais.

## 13. Critérios de Aceitação
Detalhados individualmente em `QA-NEW-01`..`QA-NEW-08`.

## 14. Pendências
- Smoke físico em Windows `.exe` limpo e Android `.apk` real (`QA-06`).
- Passe manual com leitor de tela (`QA-07`).
- Teste real em produção com conta sintética de Google OAuth e reset de senha (`QA-09`).

## 15. Limitações (Honestidade `§G7`)
- **Testado automaticamente nesta auditoria:** `tsc`, `eslint`, `lint:headers`, `lint:rls`, `audit:bundle` e `vitest run src` (`743/743`).
- **Não executado nesta sessão:** suíte completa `npx playwright test` (apenas sonda visual isolada em `localhost:4173`), testes em ambiente staging/prod e testes físicos `.exe`/`.apk`.


---

## Atualização Pós-Remediação — Ondas 0 e 1 (2026-12-20 / 2026-12-21)

### Rastreabilidade (§10)

| ID | Estado anterior | Causa-raiz | Alteração | Arquivos | Testes | Evidência | Risco residual | Estado final |
|---|---|---|---|---|---|---|---|---|
| `QA-NEW-01` | CONFIRMADO (P0) | Pipeline de CI permitia `build-apk` e `build-windows` sem aguardar `unit-tests`, `curriculum-audit` e `e2e-playwright` e sem trigger `pull_request` | Adicionado trigger `pull_request`, job `unit-tests` (`tsc`, `vitest`, `build`, `audit:bundle`), padrões de keystore no `secret-scan`, `build-apk` (`needs: [secret-scan, unit-tests, curriculum-audit, e2e-playwright]`, ignorado em PR) e `build-windows` (`needs: [..., build-apk]`) | `.github/workflows/build-android-apk.yml` | Revisão do grafo YAML + execução local de todos os gates | Todos os gates verdes localmente (ver resumo abaixo) | Execução real em GitHub Actions após push em `main`/PR | `RESOLVIDO E VALIDADO` |

### Evidência da Suíte Completa Pós-Ondas 0 e 1 (local, 2026-12-21)

- `npx tsc --noEmit`: **0 erros** (`TSC_EXIT=0`).
- `npm run lint`: **0 erros**, `75` warnings (`LINT_EXIT=0`, reduzido de `87`).
- `npm run lint:headers`: **OK em `826` arquivos** (`HEADERS_EXIT=0`).
- `npm run lint:rls`: **OK** (`29` tabelas com RLS, `76` policies idempotentes, `9` multi-tenant, `delete_my_account_data()` verificada).
- `npm run build`: **OK em `11,90s`** (`2.276` módulos, `BUILD_EXIT=0`).
- `npm run audit:bundle`: **OK** (`302` chunks, `34,06 MiB`, **`0` chunks `> 500 kB`**, **`0` chunks `450–500 kB`**).
- Preload JS inicial (`dist/index.html`): **`5,21 MB → 1,12 MB`** (`1.177.223 bytes`, **`−78,5%`**).
- `npm run curriculum:audit`: **OK** (`17` idiomas, `2.537` unidades, `33.955` cards, `0` repetições sem marca, `0` vazamentos PT em B2/C1, cobertura mínima de pré-requisitos `96,6%`).
- `npm run exams:audit -- --strict`: **OK** (`100` exames, `1.200` questões, `0,00%` PT em B2/C1, gabarito `300/300/300/300`).
- `npm test` (Vitest): **`128/128` arquivos, `770/770` testes aprovados** (`99,63s`, incluindo 7 novas suítes das Ondas 0 e 1).
- `npx playwright test`: **`74/74` testes E2E aprovados** (`5,3 min`).
- Secret scan (`git grep` para credenciais legadas removidas e prefixo `fbh1:`): **`0` ocorrências** (`GREP_EXIT=1`).
