<!-- @file docs/04-ROADMAP-E-EVOLUCAO.md — Histórico completo v1.0→v24.7.0 e Roadmap dos Ciclos 5–7 + Plano Mestre UI/UX (docs/09) + Auditoria Mestre de Áudio/TTS (docs/10). -->

# 04 — Roadmap & Evolução (`v1.0 → v24.7.0`)

Este documento consolida todo o **ciclo concluído (`v1.0.0 → v24.1.0`)** — incluindo **100% dos Ciclos 1–4**, **`v18.0.0`**, **Ciclo 5 Fases 19–22**, **Ciclo 6 `F0–F11`**, **Ciclo 7 `M0–M5` nos 17 idiomas** (revisão nativa `REVISÃO_HUMANA_PENDENTE`) e **QA `v24.0.1`** — mantendo em aberto o **Plano Mestre UI/UX (`U0–U10` em `docs/09`)**, a **Fase 18 (Eixo I `#90–#94` Prof Finance)** e a **Parte 6 (`#115 P3`)**.

> **Entrega `v24.7.0` + Worker `v22.5.0` — Ciclo 8 C8.3, Placement Oral & Coesão dos 16 Idiomas (`CUR-06..CUR-07`):** 255 itens de `listening` autorais no CAT (3/nível × 17 idiomas; passos dedicados 4/9/13, pulo sem penalidade e modo sem áudio; banco 680 → 935), 9 duplicatas temáticas `v4×v9` consolidadas via aliases `legacy→canonical` com migração de progresso/vocabulário (2.546 → 2.537 unidades) e calibração do detetor de imersão (`immersionMixedCount` 8.507 → 2.930; germânicos/nórdicos −67,3%; `ptLeakCount === 0` preservado).
>
> **Entrega `v24.6.0` + Worker `v22.5.0` — Ciclo 8 C8.2, Unificação Adaptativa & Gramática (`CUR-04..CUR-05`):** evidência secundária confirmada (simulados/leitores/podcasts → `mistakeBank`/`masteryByConcept`, sem XP, flag `secondaryMasteryFeed`), `conceptKey` canônico em 1.275 entradas dos guias (42,7% em A1–B2) com deep-link do Caderno de Erros e 950 notas L1 novas (cobertura `note` em A1–B2 de 45,1%).
>
> **Entrega `v24.5.0` + Worker `v22.5.0` — Ciclo 8 C8.1, Fechamento Integral dos Simulados (`CUR-01..CUR-03`):** 77 `modelAnswer` expandidos ao `minWords`, 300/300 partes orais com ≥3 bullets, gabarito global `300/300/300/300` (25% por letra; `3/3/3/3` por exame) e duração oficial do catálogo como fonte única — os quatro KPIs são bloqueantes em `exams:audit --strict` e cobertos por `examsC81Closure.test.ts`.
>
> **Entrega `v24.4.1` + Worker `v22.5.0` — Correção pós-release da sincronia de versão (`v24.4.0`):** alinhamento dos 11 pontos de versão do `AGENTS.md` §10 (`package.json`/`package-lock.json`, `appConfig.ts`, `public/version.json`, `e2e/fluentbridge.spec.ts`, `README.md`, `docs/README.md`, `docs/04`, `docs/09`, `docs/10`, `CHANGELOG.md`) após a falha `70 passed / 1 failed` do `e2e-playwright` nos runs `49397427600` (main) e `49397433437` (tag `v24.4.0`); sem alteração funcional — `AUD-11..AUD-17` + `UX-19..UX-26` seguem como na `v24.4.0`.
>
> **Entrega `v24.3.0` + Worker `v22.4.0` — Correção & Ativação Integral `AUD-01..AUD-10` (`A0–A6`) + Azure AI Speech `F0` Tier 2A (17 idiomas) + `UX-07`:** cache isolado `tts-v7`, timeout `AbortController`, remoção de modelo inexistente, **Azure AI Speech `F0` Neural como Tier 2A nos 17 idiomas / 65 sotaques (`15.000 chars/dia` no R2)**, Google TTS chunked (`≤180` chars), telemetria segura sem PII, indicador de fallback na UI, rate tonal seguro, `dialectCode` offline, limpeza seletiva de cache TTS e Sidebar desktop compactada. `A7` permanece `REVISÃO_HUMANA_PENDENTE`.
>
> **Entrega `v24.2.0` — Integralização UI/UX (`UX-08`–`UX-18`) + Auditoria Mestre de Áudio/TTS (`docs/10`) + `AGENTS.md` §13–§14:** `PomodoroFocusWidget` recolhível (`≤36px`), `SettingsModal` em 3 abas, `SpecializedTracksHub` iniciado em `business`, `ModuleAccordionCard` enxuto, `ScenarioPicker` paginado em 12, Memória Episódica no cabeçalho do Tutor IA, nova **[10 — Auditoria Mestre de Áudio, TTS, Vozes e Sotaques](./10-AUDITORIA-MESTRE-AUDIO-TTS-VOZES.md)** (10 causas-raiz `AUD-01..AUD-10`, 17 idiomas × 65 sotaques, plano `A0–A7`) e diretrizes permanentes `§13`–`§14` em `AGENTS.md`.
>
> **Entrega `v24.1.0` — Simplificação UI/UX (UX-08 a UX-12): entrada única de Configurações no mobile, gaveta "Mais" enxuta (23→12 botões), Painel Admin em 4 abas (5859→1617px), Dicas/Jornal sem scroll aninhado nem botões US/UK repetidos, badge de sotaque sem "IN IN" e topo da Trilha mais limpo.
>
> **Entrega `v24.0.1` — QA Pós-Release `v24.0.0` & Plano Mestre UI/UX (`docs/09`):** corrigida colisão sticky mobile (`39px`), `role="dialog"` + `Escape` no `SettingsModal`, alerta SM-2 (`dueVocabCountOverride`), contadores canônicos `Trilhas (28)` e `Admin (2546)`, destaque ativo do `"Mais"`, seção `Gestão` para alunos, reset de scroll entre views, CI endurecido (`npm run lint` + `exams:audit --strict`) e publicado o **[Plano Mestre de Simplificação e Reformulação UI/UX (`U0–U10`)](./09-PLANO-MESTRE-REFORMULACAO-UI-UX.md)**.
>
> **Entrega `v24.0.0` — Ciclo 7 `M4` & `M5` + Auditoria UI/UX + ESLint:** **M4** (`ptHeuristicB2C1Steps === 0`, `ptLeakCount === 0` em 17/17, limpeza `nl/ar/he`, desempate cognato em `languageDetector.ts` e novo `docs/08-PROTOCOLO-REVISAO-NATIVA.md`), **M5** (`85` vídeos interativos, `17/17` Tutor IA V9 = `900` cenários, 5ª trilha `survival` A1–A2 = `476` unid. especializadas sem colisões, `moduleEcosystem.ts` + barra **`Ecossistema`** na trilha), polimento UI/UX (Dark Mode, `role="dialog"` + Escape mobile, `role="progressbar"`, `aria-current="page"` e `focus-visible`) e **ESLint flat config (`npm run lint`)**. Revisão linguística nativa permanece `REVISÃO_HUMANA_PENDENTE`.
>
> **Entrega `v23.0.0`:** **Auth/JWT single-flight (`workerApiClient.ts` + banner de reconexão)**, **Documentos Legais completos multiplataforma offline-first**, **Hardening integral F10/F11** (`legacyInferred` conservador sem `score=70`, ordem planejada de módulos em `certificateCriteria`, `Date.parse` em `topicStepProgress`, canonização de aliases em `stateMerge`, split `ext_{ru,ar,ja,he}_{b1b2,c1}`, hash 64-bit dual-lane FNV-1a, LRU cache cap `4`, a11y/Dark Mode em `PlacementTestModal`), **Ciclo 7 Ondas `M0–M3` concluídas em todos os 17 idiomas** (`12` prereqs resolvidos, `17/17` syllabi curados, dedupe `en` `146` unid., léxico `da/tr/nb ≥ 900` únicas, `34` arquivos `textDepth` com **`17/17` `textProfilePending === 0`**). `M4–M5` planejadas; revisão linguística nativa permanece `REVISÃO_HUMANA_PENDENTE`.
>
> **Ciclo 6 — Reestruturação Curricular & Pedagógica (`F0–F11` em produção na `v23.0.0`):** o plano mestre, com fases, tarefas, critérios de aceitação e gate de auditoria, está em **[`06 — Plano de Reestruturação Curricular & Pedagógica`](./06-PLANO-REESTRUTURACAO-CURRICULAR.md)**. As regras obrigatórias correspondentes estão nas **Seções 11 e 12 do [`AGENTS.md`](../AGENTS.md)**; admissão de novos idiomas também exige **§2 + §2.X**. Marcos entregues: `v19.1.0` (F0–F2), `v20.0.0` (F3–F4), `v20.3.0` (F5 Ondas C+D), `v20.4.0` (A1 17 idiomas + P0 F7), `v21.0.0` (F6 `34/34`, F7 `85/85`, `2.550/2.550`), `v22.0.0` (F5 `85/85`, módulos P0–P2, F8 canary no snapshot original), `v22.0.2` (F8 ativado; `tutorPedagogy=true`), `v22.0.3` (F8 `49/49`), `v22.1.0` (F9; `tutorOfflineDrill=true`), `v22.2.0`, `v22.2.1`, **`v23.0.0` (F10–F11 + Legal + Auth JWT + Ciclo 7 M0–M3)**.

> **Diretrizes Permanentes do Projeto ([`AGENTS.md`](../AGENTS.md)):**
> - **Modo 100% Gratuito por padrão** (`billingEnabled: false`) até decisão expressa do proprietário.
> - **Sem publicação na Apple App Store** (iPhone/iPad continuam atendidos gratuitamente via **iOS Safari PWA `$0/ano`**).
> - **Qualidade obrigatória em cada entrega:** `node --check`, `tsc --noEmit` (`0` erros), Vitest `100%` verde, `npm run build` (`0` avisos Rollup, `0` chunks > `500 kB`), Playwright `100%` verde, cabeçalho `@file` em `100%` dos arquivos e **acompanhamento obrigatório do deploy Cloudflare + todos os workflows do GitHub Actions até `completed / success`**.

---

## Parte 1 — Ciclos Concluídos (`v1.0.0 → v24.0.0` · Fases 1–22 + Ciclo 6 `F0–F11` + Ciclo 7 `M0–M5`)

| Versão | Marco Entregue | Status |
| --- | --- | :---: |
| **`v1.0 – v5.0`** | Fundação React/Vite, Trilha CEFR A1–C1, SM-2, Tutor IA, Estúdio do Professor, Supabase Auth/Sync e Certificados PDF | ✅ Concluído |
| **`v6.0 – v7.2`** | Cloze SM-2, Drills Gramaticais, Graded Readers, Live Classroom, Windows `.exe` (Electron) + Android `.apk` (Capacitor) + Auto-Updater | ✅ Concluído |
| **`v8.0 – v8.4`** | 12 idiomas × 150 unidades (`1.800` unid.), Comunidade 2.0, Imersão Podcast/Vídeo (`206 Range`), Hands-Free, Dark Mode WCAG AA | ✅ Concluído |
| **`v9.0 – v9.1`** | 16 idiomas (`2.400` unid.), `61` sotaques neurais, YouTube Study Lab, RTL (`ar`/`he` + Niqqud), Login Dark Sober, `0` chunks > `500 kB` | ✅ Concluído |
| **`v9.2 – v9.3`** | Tradutor Bidirecional (`/api/translate`), 17º idioma **Português PLE (`pt`)** com imersão invertida, `2.550` unidades, `65` sotaques, Painel R2 Cotas, i18n no Login/Gateway | ✅ Concluído |
| **`v9.4.0`** | Motor de Planos & Assinaturas estruturado (`subscriptionEngine`, `/api/billing/*`, `subscriptions` SQL) em modo 100% gratuito | ✅ Concluído |
| **`v10.0.0`** | **Multi-Tenancy Escolar Completo:** isolamento estrito por `schoolId` + PostgreSQL RLS (`Seção 13`), coordenação global Master Admin, alocação fácil de alunos, troca de professor dentro da mesma escola e portal `?escola=<slug>` | ✅ Concluído |
| **`v11.0.0`** | **Eixos A–G (P0–P2) Completos:** `364` imagens estilo Duolingo no R2 (3 ondas + `picture_choice` 2×2), Replay Comparativo + Mapa de Calor + `0.75x/1.0x/1.15x`, Revisão Express 5 min + Streak Freeze por mérito + Grupos de Estudo, QR/Logo/Cor/CSV + Coordenador `isSchoolAdmin` + Diário de Presença, `worker.js` modular (`293` LOC) + `deltaSyncEngine` + Pacote Offline CEFR | ✅ Concluído |
| **`v11.5.0`** | **Menu Revisão Mobile Zero-Overflow (`390×844`)**, **Simulados Oficiais Cronometrados v2** (Modo Prova Real, Redação Cronometrada, `ExamEvolutionPanel` + CSV), **`12` Trilhas Especializadas Inéditas/Idioma (`204` unidades sem repetição)**, CI em Node 22 + **`31/31` Vitest (`130` testes)** + **`21/21` Playwright E2E** | ✅ Concluído |
| **`v11.6.0`** | **Todos os 6 Itens P0 Entregues:** **17 idiomas nativos** nas Trilhas Especializadas (`0` colisões + chunks por idioma), **Streaming SSE no `AITutor`**, split dos chunks > `400 kB`, **blindagem mobile `360×800`/`390×844`** (`9` telas), gate `@file` (`376/376`), `public/_headers` CSP e **GitHub Actions `@v5` + job `e2e-playwright`** (`32/32` Vitest `143` testes + `23/23` E2E) | ✅ Concluído |
| **`v12.0.0`** | **Todos os 19 Itens P1 Entregues:** **Jornal FluentBridge** (Cron R2 `0 6 * * *` + 3 níveis CEFR), **WordBank/SpotError**, **`605` conceitos visuais**, **FSRS opcional**, **Writing Coach IA + Análise Prosódica (WPM)**, **Plano Semanal Adaptativo**, **Continuar + Badges PNG**, **Boletim Mensal (CSV/PDF) + Provas Customizadas + Lote/Histórico**, **Delta Sync primário + `OfflineSyncBadge`**, **Worker & React Component Tests** e **Hardening CSP** | ✅ Concluído |
| **`v13.0.0`** | **Correção Geral Dark Mode + Jornal *Breaking News English* + Balanceador de Alternativas + Speaking Shadowing Integrado + Live Meet/Teams + 100% P2:** **`408` unid. Trilhas Especializadas (`24`/idioma)**, **Legendas Karaokê**, **Comparador de Sotaques**, **Roleplay Ramificado + TTS Progressivo**, **Pomodoro + Atalhos `?` + Retrospectiva**, **Mural Escolar**, **`ttsVoices.js` (`tts.js` 304 LOC)**, **Telemetria LGPD**, **Cache LRU 150 MB** e **Paginação** | ✅ Concluído |
| **`v14.0.0`** | **Ciclo 3 — 100% P0 e P1 Concluídos (`13/13`) + Jornal 2.0 (5 Categorias):** Decomposição modular `< 700` LOC (`App.tsx` `687`, `LessonPlayer.tsx` `628`, `MockExamHub.tsx` `512` etc.), bundle `index` **`307.55 kB`**, **Jornal 2.0** (5 categorias + arquivo 14d R2 + *Dictation Gap-Fill*), **IRT/CAT**, **Voz Full-Duplex Barge-In `< 150ms`**, **Heatmap CEFR + Boletim 1:1 PDF/CSV**, **Web Worker de Busca**, **WCAG `@axe-core` (`0` violações) + Visual Regression + `lint:rls`** (`47` Vitest `221` testes, `42` E2E) | ✅ Concluído |
| **`v15.0.0`** | **Ciclo 3 — 100% P2 Concluídos (`24/24` P0–P2) + Otimizações UI/UX + Google Meet/Calendar API:** Colocações/Phrasal Verbs (`#43`), Exame Oral Encadeado (`#44`), Espectrograma Fonêmico Leve (`#46`), Transcrição & Ata Pós-Aula (`#47`), Google Meet & Calendar API (`/api/google-meet/*`, `#50`), White-Label Avançado (favicon dinâmico, login `?escola=<slug>`, assinatura digital no diploma, `#51`), Auditoria Worker Admin (`/api/admin/quotas`, `#55`), Pré-carregamento Preditivo (`#57`), Compactação Outbox + Resolução Visual de Conflitos (`#58`), Clube de Leitura (`#59`) & Gincana Entre Turmas (`#60`) + Hero compacto (`-65px`), filtros em 2 blocos, Sidebar em 3 grupos, NewsHub em 4 etapas e Live Classroom em 2 passos | ✅ Concluído |
| **`v16.0.0`** | **Ciclo 4 — Fases 13, 14 e 15 Concluídas (`16/28` propostas · `#62–#73`, `#78–#81`) + Auth/RBAC:** Design Tokens (`tokens.css` Light/Dark/AAA `>= 7:1`), Observabilidade (`X-Correlation-Id` + Web Vitals RUM `/api/rum`), CSP estrita sem `'unsafe-inline'` em `script-src`, Teste de Carga (`load-test-worker.mjs`), Grafo Pré-Requisito CEFR, Micro-lições 3 min, Interferência L1→L2, Registro Pragmático, Sessão Real-Time `/api/voice-session`, Alinhamento IPA, Shadowing Cronometrado (`0.85x→1.15x`), Diálogos Multi-Sotaque, Onboarding 60s, Área do Aluno (`Meu Progresso 360°`, `AccountSecurityCard`), Recuperação de Senha, Vinculação Google sem perda de progresso, RBAC docente estrito e Chave Gemini por escola | ✅ Concluído |
| **`v17.0.0`** | **Ciclo 4 — Fases 16 e 17 Concluídas (`27/28` propostas · `#74–#75`, `#77`, `#82–#88` · `#76` excluído por decisão do proprietário) + Fix Idioma Ativo/CRDT + Supabase Schema Seção 15:** `crdtSyncEngine.ts` (Vector Clock + LWW-Element-Set), `fluentbridge_last_lang_v1` + `activeLanguageUpdatedAt` + guard `isAutomatedBrowserSession()`, compressão Gzip/Opus no IndexedDB (`audioDb.ts`), `VirtualList.tsx` O(1), Background Fetch Wi-Fi (`public/sw.js`, `offlineUnitPack.ts`), SSO Google Workspace/Entra ID/OIDC, LTI 1.3 (`/api/lti/*`), Billing B2B opcional (`billingEnabled: false`), Certificados públicos `/verificar?cert=...` (QR SVG + SHA-256), Moderação IA (`/api/moderate`), Liga Nacional Interescolas e migração SQL Seção 15 (`v12→v17` com 6 novas tabelas RLS) | ✅ Concluído |
| **`v18.0.0`** | **Identidade Visual Oficial Multiplataforma + Sala ao Vivo 2.5 + Supabase Schema Seção 16:** ícone mestre `1024×1024` (`assets/branding/fluentbridge-icon-master.png`), PNG exato `120×120` para Google OAuth (`assets/branding/google-oauth-icon-120.png` & `public/icons/google-oauth-120.png`), ícones Web/PWA/iOS (`public/favicon.*`, `public/apple-touch-icon.*`, `public/icons/icon-120..maskable-512.png`, `public/manifest.webmanifest`, `index.html`), Windows (`build/icon.ico`, `build/icon.png`), mipmaps Android Capacitor (`mdpi..xxxhdpi` + `#116DFF`) e `scripts/make-icons.mjs`; **Sala ao Vivo 2.5** (`LiveClassroomView.tsx`, `LiveSessionSchedulerForm.tsx`, `StudentScheduleModal.tsx`, `recurringScheduleEngine.ts`, `useTeacherHandlers.ts`) com reagendamento/exclusão RBAC (`canManageLiveSession`, `ConfirmDialog`, badge `"Reagendada"`, `deletedLiveSessionIds`, precedência CRDT `rescheduledAt`), agenda semanal recorrente (`mon..sun`, `HH:mm`, duração, idioma) e sala fixa permanente (`Jitsi` determinístico / `Google Meet` / `MS Teams`) por aluno VIP ou turma (`canManageStudentSchedule` / `canManageClassSchedule`), **Hub Centralizado da Sala Fixa (`fixed-classroom-hub`)** com countdown + 1-clique **"Entrar na Sala Fixa"** + autopreenchimento; e **Supabase Schema Seção 16** (`profiles/classes.recurring_schedule`, `profiles/classes.fixed_classroom`, `live_sessions.rescheduled_at/reschedule_reason/previous_scheduled_at`) | ✅ Concluído |
| **`v19.0.0`** | **Ciclo 5 — Fases 19–22 Concluídas (`#95–#114` · Eixos II, III, IV & V; Fase 18 `#90–#94` Prof Finance e `#115 P3` mantidos em aberto):** **Sala ao Vivo 3.0** (`materializeUpcomingSessions` 14d, Google Calendar `PATCH/DELETE/webhook` + Outlook Calendar link, `liveReminderEngine.ts` T-15m & WhatsApp, `LiveWhiteboardPanel.tsx` na ata, `suggestAttendanceFromDuration`); **Tutor IA 4.0** (`buildEpisodicMemoryProfile` 7/30/90d + `TutorMemoryDrawer.tsx`, `buildOralProctoringAudit` SHA-256 + rubrica CEFR em `ChainedOralExamModal.tsx`, `PronunciationTrajectoryChart.tsx` 90d SVG em `Progress360Dashboard.tsx`, `buildMicroLessonFromLiveNotes` em `LiveTranscriptPanel.tsx`, `MULTI_SPEAKER_DEBATE_SCENARIOS` 17 idiomas); **Experiência Nativa 2.0** (Android App Links `assetlinks.json` `/aula-fixa`, `FluentBridgeWidgetProvider.java`, `FluentBridgeSyncWorker.java` WorkManager 6h, Windows Electron System Tray + Jump List + `fb:notify`, Web Push VAPID `push.js`/`pushNotifications.ts`/`sw.js`/`SettingsModal.tsx` com secrets `VAPID_*`); **Governança Enterprise** (PITR AES-256-GCM no R2 `pitrBackup.js` + `scripts/restore-pitr.mjs`, LGPD v2 JSON/PDF assinado `lgpdExportEngine.ts` + `PrivacyLgpdModal.tsx`, `SecurityCompliancePanel.tsx` SOC2-style, WCAG 2.2 AA/AAA CI `e2e/wcag-contrast.spec.ts`, Observabilidade Preditiva de Custos `adminQuotas.js` + `QuotasAndBillingPanel.tsx`) | ✅ Concluído |
| **`v19.0.5`** | **Correção da Persistência Google Calendar Multiplataforma (Patch):** identidade OAuth keyed por **`auth.users.id`** no R2 (`calendar/oauth/user/<id>.enc.json`) com **migração transparente** da chave legada por e-mail; `/status` devolve `googleEmail`/`accountEmail`; retorno Android com fallback **`intent://`**; selo "Google Conectado" só com confirmação do servidor e **"Conexão temporária (~1h)"** quando houver apenas token efêmero; `revalidateUntilConnected()` com até 6 tentativas no retorno do OAuth; `?gcal=error` propagado para a UI; nenhuma migração de banco necessária. | ✅ Concluído |
| **`v19.1.0`** | **Ciclo 6 — Fases F0–F2 Concluídas (`#116`):** `scripts/curriculum-audit.mjs` (`npm run curriculum:audit`, 17 idiomas, `reports/` ignorado) + `contentAudit.ts` + flags de rollback + job CI **`curriculum-audit`**; **vocabulário com dono único** (`vocabLedger.ts`, teto `6/6/7/8/9`, gap `4/4/5/6/6`, `isRecycled` + `recycledFromTitle`, `vocab_intro` só donos, nenhum card apagado); **planejador determinístico** (`syllabus.ts` + `syllabus.en.ts` 30 IDs/nível, `curriculumPlanner.ts`, `syllabusOrder`, `derivedPrerequisiteConcept`), **6 módulos de 5 unidades/nível** com `canDoPt` e **gate soft "Recomendado após X"** + `ConfirmDialog` sem bloquear unidade concluída; **resultado:** 0 repetições sem marca, 0% novos duplicados, 0 unidades acima do teto, 96,7% de cobertura de pré-requisitos (99,3% em `pt`), 284 testes Vitest verdes e E2E `curriculum-progression.spec.ts`. | ✅ Concluído |
| **`v20.0.0`** | **Ciclo 6 — Fases F3–F4 Concluídas:** **`masteryEngine.ts`** `scoreLesson` clamp −2…+5 sem `+7`, `masteryByConcept`, `lessonAttemptLog`, `masteryScoring`; `LessonTelemetry`, `MistakeEntry.errorTag`, `SPEAKING_PASS`, `curriculumSchemaVersion=1`, merge `mastery`/checkpoint; **`checkpointEngine.ts`** `buildModuleCheckpoint`, `CHECKPOINT_PASS`, `CHECKPOINT_VERSION`, `CheckpointQuizView`, `kind:'quiz'`, `checkpointResults`, `checkpointGateMode`, `cumulativeCheckpoints`, `handleCompleteCheckpoint`, sem `score=100`, XP idempotente por `checkpointId`, **≥10/12 itens cobrindo todas as unidades**; **307 testes Vitest verdes**. | ✅ Concluído |
| **`v20.3.0`** | **Ciclo 6 — Fase F5 Infra & Ondas A–D Concluídas:** `TEXT_PROFILE`, `extensive_reading` autoral real nos **17 idiomas** (`1.530` unidades B1–C1), `textProfilePending` não-bloqueante para `reading` curto e detector observacional F6. | ✅ Concluído |
| **`v20.4.0`** | **Ciclo 6 — Correção P0 F7 & Conformidade A1 (17 idiomas):** `applyExerciseMixInjections` + `MIX_TABLE` oficial, conformidade A1 (`510/510`), hardening F6 e `ParaphraseStepView` interativo. | ✅ Concluído |
| **`v21.0.0`** | **Ciclo 6 — Fases F6 & F7 Concluídas Integralmente + Remediações B1–B8:** `CURRICULUM_FLAGS.immersion = true` (`34/34` alvos `17 idiomas × {B2, C1}` conectado ao runtime, `0` vazamentos pedagógicos nos `1.020` tópicos B2/C1); `CURRICULUM_FLAGS.exerciseMix = true` (`85/85` alvos `17 idiomas × 5 níveis` = `2.550/2.550` tópicos conforme a Matriz §12.1); `buildParaphraseStep` semanticamente coerente + `ParaphraseStepView` localizado/CJK/AR/HE; `dictation` preservado em A2/B1 nos 17 idiomas; distratores balanceados sem sinônimos válidos nem pista CJK; correção global UTF-8; `0` avisos Rollup, `495/495` Vitest, `64/64` Playwright E2E. | ✅ Concluído |
| **`v22.0.0`** | **Ciclo 6 — Fechamento F5 `85/85` + Reforma P0/P1/P2 dos 8 Módulos Secundários + Implementação F8 v4 (`tutorPedagogy: false` Canary):** `1.020` passagens autorais A1/A2 + `countWords()` CJK (`85/85` `reading.p50`); Graded Readers (`85` capítulos + quiz), ScriptStrokeTrainer (`he`/`tr`/`nb`/`da`/`sv` + banner latino), Drills/L1 (PT PLE + anti-farming), Podcasts/Vídeos expandidos, YouTube em Modo Transcrição Local, Trilhas Especializadas com `masteryByConcept` e Simulados de-clonados; F8 v4 (`F8.0–F8.9`) com taxonomia conservadora, rubrica híbrida 2 camadas, pontuação protegida, LGPD seletivo, simulação independente (`15/15`, `0` divergências) e auditorias **Neon** + **Hydrogen** aprovadas (`?tutorPedagogy=1`). **Correção atual (snapshot original preservado):** `tutorPedagogy=false` era snapshot canary `v22.0.0`, não estado atual; ativação `v22.0.2`, `tutorPedagogy=true`; `?tutorPedagogy=1` permanece teste/rollback-compatível. | ✅ Concluído |
| **`v22.0.1`** | **Patch de Estabilidade E2E CI:** `test.setTimeout(120_000)` em `Human Journey 1` e determinismo offline (`page.route` em `/api/gemini-tutor`) em `e2e/tutor-pedagogy.spec.ts` para runners Linux do GitHub Actions. | ✅ Concluído |
| **`v22.0.2`** | **Ativação Global F8 v4:** `CURRICULUM_FLAGS.tutorPedagogy = true` ativado globalmente após aprovação do proprietário. | ✅ Concluído |
| **`v22.0.3`** | **Hotfix F8 v4 (17 Idiomas `49/49`) + Google Compliance & Segurança (`G01–G06`):** corrigidos Satzklammer `de`, `İ` turco, `legacyGoalToRubric` nos 17 idiomas, `isKeywordSpoofing`/`QUESTION_STARTER_RE`/`ARTICLE_WORDS`, persistência via `addConfirmedTutorMistake`, isolamento de cenários livres, idempotência anti-double-scoring, race condition E2E (`human-journey.spec.ts:178`), remoção de `userinfo`, `postMessage` origin-bound, revogação OAuth na exclusão de conta, sanitização de `schools[].geminiApiKey` e atualização de `privacidade.html` / `termos.html` + links legais no app. | ✅ Concluído |
| **`v22.0.4`** | **Cloudflare Security Hardening (`P1-01`, `P1-02`, `P2-01`, `P2-02`):** `REQUIRE_SUPABASE_JWT=true` em produção, RBAC administrativo em `/api/admin/*`, `/api/telemetry`, `/api/rum` e `/api/news/refresh`, remoção do fallback por `userEmail` no Google Meet, envio de JWT em todos os clientes, diagnóstico consistente em `/api/admin/quotas`, Lifecycle R2 (`pitr/` 30d, `news/` 14d) e rotação versionada de chaves (`PITR_ENCRYPTION_KEY_PREVIOUS` + endpoints de recriptografia). | ✅ Concluído |
| **`v22.1.0`** | **F9 — Tutor IA Offline Honesto + Simulados E1/E2:** drill determinístico de 3 tarefas (`word_bank`, `gap_fill`, `speak_aloud`) com o vocabulário da unidade, avaliação local, XP proporcional (`5–25`) e rollback por `CURRICULUM_FLAGS.tutorOfflineDrill`; `0/4.312` campos com PT nos simulados B2/C1 dos 17 idiomas; `examTextProfile.ts` + selo honesto "Conteúdo em expansão"; gate `npm run exams:audit` (`--strict`) e bandas do DET corrigidas. | ✅ Concluído |
| **`v22.2.0`** | **Simulados E2 — Onda final de autoria (§28.2):** `100/100` exames nos 17 idiomas com perfil `TEXT_PROFILE` por CEFR; `textProfile.pendingExams === 0`; nenhuma passagem `aboveMax`; conteúdo autoral em idioma-alvo; `exams:audit --strict` verde; `SPEAKING_TEMPLATES`/`ROMANCE_SEEDS` extraídos; novo chunk `exams-romance-seeds`; build `< 500 kB`. | ✅ Concluído |
| **`v22.2.1`** | **Hardening final:** JWT/RBAC fresco; `ADMIN_EMAILS`; `app_metadata`; Tutor Bearer; Google OAuth `state` `iat/exp` + anti-replay; `res.ok` + revogação; webhook; `/api/push`, `/api/moderate`, `/api/tts`, `/api/voice-session`, `/api/media`, telemetria; PITR/OAuth paginação + keyring + `dryRun` + safe key rotation docs; Google Compliance externa pendente. **F9 concluído/ativo desde `v22.1.0`; `tutorOfflineDrill=true`. F10 não iniciado.** `F9/F10 not started`, se em snapshot original, não reflete F9; nada F9/F10 alterado em `v22.2.1`. | ✅ Concluído |
| **`v23.0.0`** | **Auth/JWT single-flight + Legal Multiplataforma + Ciclo 6 `F10–F11` + Ciclo 7 `M0–M3` (17/17 idiomas):** `workerApiClient.ts` + banner de reconexão; `LegalDocumentModal` offline-first; migração `v0→v1→v2→v3` com `legacyInferred` conservador; `certificateCriteria.ts` (ordem planejada + `!legacyInferred`); placement opt-in skip; split `ext_{ru,ar,ja,he}_{b1b2,c1}`; hash FNV-1a 64-bit dual-lane + LRU (`cap=4`); a11y/Dark Mode em `PlacementTestModal`; `17/17` syllabi curados (`en` `146` unid. + `16×150` = `2.546` unid., `17.740` palavras únicas) e **`textProfilePending === 0` em 17/17** (`34` arquivos `textDepth`). Revisão nativa: `REVISÃO_HUMANA_PENDENTE`. | ✅ Concluído |
| **`v24.0.0`** | **Ciclo 7 `M4` & `M5` completos + Auditoria UI/UX + ESLint:** limpeza real PT em `nl/ar/he`, `hasPortugueseHeuristicHit` Unicode (`ptHeuristic === 0`, `ptLeak === 0` em 17/17), recalibração cognata em `languageDetector.ts`, protocolo [08 — Revisão Nativa](./08-PROTOCOLO-REVISAO-NATIVA.md) (`REVISÃO_HUMANA_PENDENTE`), `85` vídeos interativos (`5`/idioma), `17/17` Tutor IA V9 (`900` cenários / `2.700` metas), 5ª trilha `survival` A1–A2 (`476` unid. especializadas sem colisões), barra **`Ecossistema`** em cada módulo (`moduleEcosystem.ts`), polimento Dark Mode/a11y/mobile e ESLint flat config (`npm run lint`). | ✅ **Concluído (Atual)** |

---

## Parte 2 — Novo Ciclo de Evolução (`v11.6 → v13.0`)

Organizado por prioridade real da Auditoria 360° (`P0 → P2`), permitindo entregas incrementais sem risco de regressão.

### Fase 1 — `v11.6`: Blindagem de CI/CD, Chunks `< 400 kB`, Higiene `@file`, Streaming SSE & Mobile Total (`P0`) — ✅ Concluído na `v11.6.0`
- [x] **Cabeçalho `@file` 100% + Gate no CI:** restaurado `@file` em `src/components/LearningPath.tsx`, criado `scripts/check-file-headers.mjs` (`lint:headers`, `376/376` OK) e verificação automática no GitHub Actions.
- [x] **Split Preventivo dos 5 Chunks > `400 kB`:** divididos `tutor-scenarios-core`, `curriculum-he-exp`, `curriculum-v9-ar`, `curriculum-nb-exp` e aplicados `React.lazy()` nos modais secundários (`0` chunks de dados > `400 kB`, `index` em `406.40 kB`).
- [x] **GitHub Actions Modernizado (`@v5`) + Job `e2e-playwright` no CI:** migrados `actions/checkout`, `setup-node` e `setup-java` para `@v5` e adicionado job automático de **Playwright E2E** na branch `main`.
- [x] **Auditoria Mobile Zero-Overflow (`360×800` e `390×844`) nas Telas Centrais (`e2e/mobile-all-views.spec.ts`):** corrigido cabeçalho mobile da `Sidebar.tsx` em `360px` e validadas `9` telas com `<= 1px` de overflow.
- [x] **Hardening HTTP (`public/_headers`):** headers CSP, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy` e `Permissions-Policy` aplicados no Cloudflare Pages.
- [x] **Nativização das Trilhas Especializadas nos 11 Idiomas Restantes (`ru, ja, zh, ar, nl, af, sv, tr, he, nb, da`):** `11` arquivos nativos inéditos + split por idioma + `19/19` testes sem colisão nos **17 idiomas** (P0 #1).
- [x] **Streaming SSE no `AITutor` (`/api/gemini-tutor?stream=1`):** streaming progressivo no Worker + `aiTutorEngine.ts` + bolha em tempo real no `AITutor.tsx` + `aiTutorStreaming.test.ts` (P0 #7).

### Fase 2 — `v12.0.0`: Novos Exercícios, Expansão Visual & Jornal Multinível (`P1`) — ✅ Concluído na `v12.0.0`
*Objetivo: elevar ainda mais a profundidade pedagógica e a variedade dentro das lições.*
- [x] **Novos Passos no `LessonPlayer`:** `word_bank` (`WordBankStepView.tsx`) e `spot_error` (`SpotErrorStepView.tsx`).
- [x] **Expansão Visual (`364 → 605` Conceitos):** cobertura de vocabulário B1–B2 e dos 4 domínios das Trilhas Especializadas em `visualConcepts.ts`.
- [x] **Expansão das Trilhas Especializadas (`3 → 6` Unidades/Trilha = `24`/Idioma · `P2`):** `expansionWave2_core/ext1/ext2.ts` entregues na `v13.0.0` (`408` unidades nos `17` idiomas, `0` colisões).

### Fase 3 — `v12.0.0`: IA Conversacional 3.0, Jornal Multinível & Writing Coach (`P1`) — ✅ Concluído na `v12.0.0`
*Objetivo: tornar a experiência de IA, leitura de atualidades reais e feedback de nível examinador ainda mais rica e personalizada.*
- [x] **Jornal FluentBridge — Notícias Reais Multinível (`A1–A2`, `B1–B2`, `C1`) com Atualização Diária Automática:** rota `GET /api/news?lang=xx` + **Cron Trigger diário** (`0 6 * * *` em `wrangler.jsonc` + `scheduled` em `worker.js`), adaptando **a mesma reportagem em 3 níveis CEFR** via Gemini e salvando em cache no R2 (`news/<lang>/latest.json` + limpeza após `14` dias), com fallback nos 17 idiomas, áudio dual, glossário SM-2 e quiz.
- [x] **TTS Progressivo por Frase no Modo Chamada (`AITutor` · `P2`):** implementado na `v13.0.0` em `AITutor.tsx` com síntese por pontuação durante streaming SSE.
- [x] **Writing Coach IA nos Simulados v2:** `writingCoachEngine.ts` + `MockExamHub.tsx` com avaliação de gramática, coesão, registro e sugestão de reescrita C1.
- [x] **Análise Prosódica (WPM, Pausas & Ritmo):** `prosodyAnalyzer.ts` em `SpeakingStepView.tsx` e `MockExamHub.tsx`.
- [x] **Plano de Estudos Semanal Adaptativo (IA):** `weeklyPlanEngine.ts` + `WeeklyStudyPlanCard.tsx` na trilha.
- [x] **Comparador de Sotaques Lado a Lado & Roleplay Ramificado (`P2`):** `AccentComparatorBar.tsx` + `roleplay-missions-checklist` entregues na `v13.0.0`.

### Fase 4 — `v12.0.0`: Retenção Científica (FSRS), Hábito & Engajamento 2.0 (`P1/P2`)
*Objetivo: aumentar constância diária e eficiência de memorização.*
- [x] **Algoritmo FSRS Opcional no `VocabReview`:** seletor `SM-2 | FSRS` com retenção alvo configurável (`85%`, `90%`, `95%`).
- [x] **Widget "Continuar de Onde Parei" + Meta Diária em Minutos:** `ContinueLearningCard.tsx` no topo da Trilha.
- [x] **Badges Progressivos & Cartão Compartilhável White-Label:** `badgesEngine.ts` + `BadgesShowcaseModal.tsx` com exportação PNG white-label.
- [x] **Modo Foco (Pomodoro 15/25 min), Modal de Atalhos (`?`), Retrospectiva Semanal & Legendas Karaokê (`P2`):** `PomodoroFocusWidget.tsx`, `KeyboardShortcutsModal.tsx`, `WeeklyRetrospectiveModal.tsx` e destaque palavra-a-palavra em `PodcastImmersionView`/`InteractiveVideoView` entregues na `v13.0.0`.

### Fase 5 — `v12.0.0`: Operação B2B & Estúdio Docente 3.0 (`P1/P2`)
*Objetivo: dar autonomia completa a coordenadores escolares e professores com muitas turmas.*
- [x] **Boletim Mensal Automatizado por Turma/Escola (PDF + CSV):** `classReportEngine.ts` com risco de evasão (`> 7` dias inativos) no `SchoolCoordinatorPanel` e `TeacherStudio`.
- [x] **Banco de Provas & Quizzes Customizados do Professor:** `AssessmentsBuilderTab.tsx` + `StudentAssessmentModal.tsx` com correção automática e XP.
- [x] **Transferência em Lote & Histórico de Alocação:** `bulkReassignStudentsInSchool` + seleção múltipla e linha do tempo `allocationHistory`.
- [x] **Mural de Avisos por Escola (`schoolId`) & Agenda `.ics` / Google Calendar (`P2`):** `SchoolNoticeBoard.tsx` + `calendarExport.ts` + suporte a **Jitsi, Google Meet e Microsoft Teams** entregues na `v13.0.0`.

### Fase 6 — `v12.0.0 / v13.0.0`: Refatoração Modular, Telemetria LGPD & Testes (`P1/P2`)
*Objetivo: manter velocidade de evolução alta e código enxuto.*
- [x] **Extração Modular (`useAppPreferences.ts`, `steps/*`, `exams/*`, `ttsVoices.js`):** `tts.js` reduzido para `304` LOC na `v13.0.0`; decomposição profunda de `App.tsx`/`LessonPlayer`/`MockExamHub` segue no Ciclo 3 (`v13.2`).
- [x] **Testes Unitários do Worker + `@testing-library/react` + Error Telemetry LGPD:** `workerRoutes.test.ts`, `p1Components.test.tsx`, `p2MediaAndLive.test.ts`, `p2EngagementAndPerf.test.ts` e `ErrorBoundary.tsx` -> `/api/telemetry` entregues.

### Fase 7 — `v12.0.0 / v13.0.0`: Delta Sync Primário, Fila Offline Visual, Cache LRU & Paginação (`P1/P2`)
*Objetivo: escalar confortavelmente para dezenas de escolas e milhares de alunos simultâneos.*
- [x] **Delta Sync como Fonte Primária em Produção:** `useCloudSyncController.ts` usando `computePlatformStateDelta` + tabelas relacionais com backup JSONB periódico (5 min).
- [x] **Indicador Visual da Fila Offline (`offlineOutbox`) + Background Sync:** `OfflineSyncBadge.tsx` na `Sidebar.tsx` com botão "Sincronizar Agora".
- [x] **Paginação de Listas Grandes & Cache LRU de Áudio (150 MB) no IndexedDB:** `VocabReview` (60/pág), `TipsLibrary` (40/pág) e `enforceAudioCacheLru` em `audioDb.ts` entregues na `v13.0.0`.

---

## Parte 3 — Ciclo 3 de Evolução (`v13.1 → v15.0` · 100% P0–P2 Concluídos `24/24`)

Derivado da Auditoria Zero-Based pós-`v13.0.0` (Seção 5 do [`03-AUDITORIA-360`](./03-AUDITORIA-360-E-ANALISE-DE-MERCADO.md)):

### Fase 8 — `v13.2 → v14.0.0`: Blindagem WCAG Automatizada & Decomposição `< 700 LOC` (`P0/P1`) — ✅ Concluído na `v14.0.0`
- [x] **Auditoria Automatizada de Contraste WCAG AA (`@axe-core/playwright`) no CI (`#52`):** varredura obrigatória Light & Dark em `e2e/wcag-contrast.spec.ts` (`0` violações) + correções de contraste reais + regressão visual desktop/mobile Light & Dark (`e2e/visual-regression.spec.ts`, `#53`).
- [x] **Decomposição Real de `App.tsx` (`687` LOC `< 700`, `#37`):** `src/hooks/` + `src/components/app/` + hooks de sessão, fluxo de aprendizagem, professor e admin.
- [x] **Decomposição Real de `LessonPlayer.tsx` (`628` LOC `< 650`), `MockExamHub.tsx` (`512` LOC `< 550`) & Módulos `> 900` LOC (`#38`, `#39`):** `AITutor.tsx` (`529`), `TeacherStudio.tsx` (`502`), `AdminPanel.tsx` (`389`), `LearningPath.tsx` (`483`), `VocabReview.tsx` (`517`), `Sidebar.tsx` (`547`), `speech.ts` (`516`) e `cloudSync.ts` (`497`).
- [x] **Redução do Chunk Inicial `index` (`307.55 kB` / `98.92 kB` gzip `< 320 kB`, `#40`) & Suíte Validadora de Políticas RLS (`#54`):** `scripts/check-rls-policies.mjs` (`npm run lint:rls` + CI: `20` tabelas com RLS, `53` políticas idempotentes, `9` tabelas multi-tenant, `delete_my_account_data()`).

### Fase 9 — `v13.6 → v15.0.0`: Jornal 2.0, IRT/CAT nas Unidades & Exame Oral Encadeado (`P1/P2`) — ✅ Concluído
- [x] **Jornal FluentBridge 2.0 (`#42`):** 5 categorias temáticas (`Atualidades`, `Política`, `Esportes`, `Curiosidades`, `Cultura & Pop`) via `cloudflare-worker/lib/newsCategories.js`, navegação pelo arquivo dos últimos `14` dias no R2 (`GET /api/news?lang=xx&list=1` e `&date=YYYY-MM-DD`) + *Dictation Gap-Fill* (`NewsDictationGapFill.tsx`) sobre o próprio artigo.
- [x] **Dificuldade Dinâmica IRT/CAT (`#41`):** `irtDifficultyEngine.ts` + `optionBalancer.ts` + badge adaptativo na lição (`LessonPlayer.tsx`).
- [x] **Caderno de Colocações & Phrasal Verbs (`P2` #43)** & **Exame Oral Simulado Encadeado (`P2` #44)** (IELTS Speaking Part 1–3 / CELPE-Bras) com perguntas reativas ao turno anterior — concluídos na `v15.0.0`.

### Fase 10 — `v14.0.0 → v15.0.0`: Voz Full-Duplex (Barge-In), Espectrograma & Atas Pós-Aula (`P1/P2`) — ✅ Concluído
- [x] **Chamada Full-Duplex com Barge-In (`< 150ms`, `#45`):** `voiceBargeIn.ts` + `VoiceCallOverlay.tsx` para interrupção natural da fala do `AITutor` quando o aluno começa a falar.
- [x] **Feedback Fonêmico Visual (Duração Silábica/Entonação, `P2` #46)** + **Transcrição & Ata Automática de Aulas ao Vivo (`P2` #47)** — concluídos na `v15.0.0`.

### Fase 11 — `v14.0.0 → v15.0.0`: B2B 4.0 (Matriz CEFR, Boletim 1:1, Google Calendar API & White-Label) (`P1/P2`) — ✅ Concluído
- [x] **Matriz de Competências CEFR por Turma (Heatmap Docente, `#48`):** `cefrHeatmapEngine.ts` + `ClassCefrHeatmapTab.tsx` e **Boletim Individual PDF/CSV 1:1 (`#49`):** `studentReportEngine.ts` + `StudentIndividualReportModal.tsx` no `TeacherStudio` e `SchoolCoordinatorPanel`.
- [x] **Integração Opcional Google Meet / Calendar API (`P2` #50)** (`/api/google-meet/{status,auth-url,callback,create-event}`) + **Temas White-Label Avançados (`P2` #51)** (favicon dinâmico, login institucional `?escola=<slug>`, assinatura digital no diploma) + **Auditoria Worker Admin (`P2` #55)** (`/api/admin/quotas`) — concluídos na `v15.0.0`.

### Fase 12 — `v14.0.0 → v15.0.0`: Web Worker Local-First, Pré-carregamento Preditivo & Comunidade 3.0 (`P1/P2`) — ✅ Concluído
- [x] **Web Worker para Busca & Indexação (`2.550+` unidades / `2.000+` cards, `#56`):** `searchIndex.worker.ts` + `searchWorkerClient.ts` mantendo `60 fps` em celulares de entrada.
- [x] **Pré-carregamento Preditivo (`P2` #57)** da próxima unidade/áudio + **Compactação Outbox & Resolução Visual de Conflitos Offline (`P2` #58)** — concluídos na `v15.0.0`.
- [x] **Clubes de Leitura do Jornal (`P2` #59)** e **Desafios Cooperativos Entre Turmas (`P2` #60)** na `CommunityHub` — concluídos na `v15.0.0`.

---

## Parte 4 — Ciclo 4 de Evolução (`v15.1 → v17.0` · Fases 13–17)

Derivado da Auditoria Zero-Based pós-`v15.0.0` (Seção 6 do [`03-AUDITORIA-360`](./03-AUDITORIA-360-E-ANALISE-DE-MERCADO.md) · `28` propostas `P0–P3`):

### Fase 13 — `v15.1 → v15.4`: Design Tokens, Observabilidade & CSP Zero-Trust (`P0/P1`) — ✅ Concluído na `v16.0.0`
- [x] **Design Tokens Semânticos Unificados (`tokens.css` Light/Dark/High-Contrast, `#70` · `P0`):** unificação de cores, superfícies, raios e tipografia em `src/styles/tokens.css`.
- [x] **Rastreamento Distribuído Worker + Frontend (`#78` · `P0`):** Correlation IDs (`X-Correlation-Id`) + Web Vitals RUM persistidos no R2 (`/api/rum` + `observability.ts`).
- [x] **Content Security Policy Estrita com Nonces/Hashes sem `'unsafe-inline'` (`#79` · `P0`):** hardening CSP estrito no Cloudflare Pages (`public/_headers`, sem `'unsafe-inline'` em `script-src`).
- [x] **Testes de Carga (`/api/tts`, `/api/news`, `#80` · `P1`)** (`scripts/load-test-worker.mjs`) & **Auditoria Completa `@axe-core/playwright` (`wcag2a` + `wcag2aa` + `keyboard`, `#81` · `P1`)**.

### Fase 14 — `v15.5 → v15.8`: Grafo de Conhecimento CEFR, Micro-lições & Interferência L1→L2 (`P0/P1/P2`) — ✅ Concluído na `v16.0.0`
- [x] **Grafo Pré-Requisito Adaptativo Entre Unidades (`#62` · `P0`):** dependências conceituais A1–C1 com desbloqueio inteligente e recomendação de pré-requisito (`knowledgeGraphEngine.ts`).
- [x] **Micro-lições Express de 3 Minutos (`#63` · `P1`):** geradas automaticamente com base em erros reais do Jornal (`NewsHub`), `AITutor` e `vocab` (`microLessonEngine.ts` + `MicroLessonModal.tsx`).
- [x] **Gerador de Exercícios de Interferência L1→L2 (`PT→EN/ES/DE/JA`, `#64` · `P1`):** foco em falsos cognatos, preposições e ordem sintática (`l1InterferenceEngine.ts` + `L1InterferencePanel.tsx`).
- [x] **Banco de Expressões Culturais & Registro Pragmático (`#65` · `P2`):** contraste formal/neutro/coloquial com áudio nativo (`pragmaticRegisterEngine.ts` + `PragmaticRegisterPanel.tsx`).

### Fase 15 — `v15.9 → v16.2`: Áudio Real-Time WebRTC/WS, Alinhamento IPA & Acessibilidade AAA (`P0/P1/P2`) — ✅ Concluído na `v16.0.0`
- [x] **WebRTC / WebSocket Voice Session de Baixa Latência no `AITutor` (`#66` · `P0`):** sessão de voz `/api/voice-session` + `realtimeVoiceSession.ts` com telemetria de RTT.
- [x] **Alinhamento IPA Fonema-a-Fonema (`#67` · `P1`):** highlighting de acertos, aproximações e dicas articulatórias (`ipaAlignmentEngine.ts` + `IpaPhonemeHighlight.tsx`).
- [x] **Treino de Shadowing Cronometrado (`0.85x → 1.0x → 1.15x`, `#68` · `P1`)** (`TimedShadowingLadder.tsx`) & **Biblioteca de Sotaques em Diálogos Reais (`#69` · `P2`, duas vozes distintas na mesma cena nos 17 idiomas)** (`multiAccentDialogues.ts` + `MultiAccentDialogueLab.tsx`).
- [x] **Modo Alto Contraste AAA + Suporte Completo a Leitores de Tela (`aria-live` / Roving Tabindex, `#71` · `P1`)**, **Onboarding Interativo 60s (`#72` · `P1`)** (`Onboarding60sModal.tsx`) & **Dashboard "Meu Progresso 360°" (`#73` · `P2`)** (`StudentAreaView.tsx` + `Progress360Dashboard.tsx`).

### Fase 16 — `v16.3 → v16.6`: Local-First Engine 2.0 (CRDT) & Performance Mobile (`P1/P2`) — ✅ Concluído na `v17.0.0`
- [x] **Sync Engine Baseado em Vetor de Versão / LWW-Element-Set (CRDT Leve, `#82` · `P1`):** `src/utils/crdtSyncEngine.ts` para convergência determinística multi-dispositivo offline + correção do idioma ativo da última sessão (`fluentbridge_last_lang_v1` em `src/utils/storage.ts`, `UserProfile.activeLanguageUpdatedAt`) e guard `isAutomatedBrowserSession()` em `useCloudSyncController.ts`.
- [x] **Compressão Gzip/Opus em Cache Local de Áudio (`#83` · `P1`):** compressão transparente no IndexedDB (`src/utils/audioDb.ts`) reduzindo o footprint móvel.
- [x] **Virtualização Real O(1) (`#84` · `P2`):** `src/components/common/VirtualList.tsx` aplicado em `VocabCatalogTab.tsx` e `TipsLibrary.tsx` para suporte fluido a listas `> 1.000` itens.
- [x] **Service Worker Background Fetch para Pacotes CEFR Completos em Wi-Fi (`#85` · `P2`):** download resiliente em segundo plano via `src/utils/offlineUnitPack.ts`, `public/sw.js` e `SettingsModal.tsx`.

### Fase 17 — `v16.7 → v17.0`: B2B Enterprise 5.0 (SSO/LTI), Portfólio & Credenciais (`P1/P2`) — ✅ Concluído na `v17.0.0` (`#76` excluído)
- [x] **SSO Google Workspace / Microsoft Entra ID / OIDC (`#74` · `P1`):** `src/utils/ssoEnterpriseEngine.ts` + `AuthScreen.tsx`.
- [x] **Integração LTI 1.3 (`Canvas / Moodle / Google Classroom`, `#75` · `P1`):** `cloudflare-worker/routes/lti.js` (`/api/lti/jwks`, `/api/lti/launch`, `/api/lti/grade-passback`) + `src/utils/ltiEngine.ts`.
- [ ] ~~**Portal Multi-Campus (`#76` · `P2`)**~~ — **Intencionalmente excluído por decisão do proprietário** (mantido modelo single-tenant por escola com isolamento estrito por `schoolId`).
- [x] **Automação de Cobrança/Inadimplência Escolar Opcional (`#77` · `P2`):** `src/utils/schoolBillingAutomation.ts` + `QuotasAndBillingPanel.tsx`, estritamente **desativado por padrão (`billingEnabled: false`)**.
- [x] **Validação Pública de Certificados por QR Code SVG + Hash SHA-256 (`/verificar?cert=...`, `#86` · `P2`):** `PublicCertificateVerifyPage.tsx`, `src/utils/certificateVerification.ts`, `src/utils/qrCodeSvg.ts` e `cloudflare-worker/routes/certificates.js`.
- [x] **Moderação Assistida por IA no Fórum Escolar (`#87` · `P2`):** `src/utils/aiModerationEngine.ts`, `cloudflare-worker/routes/moderate.js` e `CommunityHub.tsx`.
- [x] **Desafios Interescolas Opcionais / Liga Nacional (`#88` · `P2`):** `src/utils/nationalLeagueEngine.ts`, `src/components/community/NationalLeagueCard.tsx` e `SchoolEnterprisePanel.tsx`.
- [x] **Supabase Schema Seção 15 (`supabase_schema.sql`):** migração idempotente `v12.0.0 → v17.0.0` (novas colunas em `schools`, `profiles`, `certificates`, `live_sessions`; `6` novas tabelas com RLS: `school_notices`, `custom_assessments`, `assessment_attempts`, `certificate_verifications`, `lti_launches`, `school_invoices`; e atualização LGPD de `delete_my_account_data()`).

---

## Parte 5 — Ciclo 5 de Evolução (`v18.1 → v20.0` · Fases 19–22 Concluídas na `v19.0.0`; Fase 18 em Aberto)

Derivado da Auditoria Zero-Based pós-`v18.0.0` (Seção 7 do [`03-AUDITORIA-360`](./03-AUDITORIA-360-E-ANALISE-DE-MERCADO.md) · `26` propostas `P0–P3`). Na **`v19.0.0`**, foram concluídas integralmente as **Fases 19, 20, 21 e 22 (`#95–#114`)**; a **Fase 18 (Eixo I `#90–#94` — Prof Finance)** e a **Parte 6 (`#115 P3`)** permanecem em aberto para decisão futura.

> **Premissa de Arquitetura (`Prof Finance` — Fase 18 em Aberto):** O **Prof Finance** é um projeto local separado que **ainda não foi modificado**. A Fase 18 (`#90–#94`) permanece aberta e fora do escopo da `v19.0.0`.

### Fase 18 — `v18.1 → v18.4`: Ecossistema Unificado FluentBridge <-> Prof Finance (`P0/P1/P2` · `#90–#94`) — ⏳ Em Aberto (Fora da `v19.0.0`)
*Objetivo: estabelecer o contrato de identidade, agenda e status operacional entre FluentBridge e Prof Finance, centralizando a experiência do aluno no FluentBridge.*

- [ ] **Ponte de Identidade & SSO Federado (`#90` · `P0`):**
  - **Módulos-alvo:** `cloudflare-worker/routes/ecosystemBridge.js`, `src/utils/ecosystemSsoBridge.ts`, `src/hooks/useAuthSession.ts`.
  - **Notas técnicas:** troca de token assinado (`HMAC-SHA256` / JWT curto) contendo `sub`, `email`, `schoolId`, `role` e `exp`; mapeamento por e-mail normalizado sem perda de progresso nem exposição de segredos no bundle cliente.
  - **Critério de aceite:** login federado bidirecional validado em testes unitários do Worker e E2E com expiração, assinatura inválida rejeitada (`401`) e respeito integral ao RBAC de 4 níveis.
- [ ] **Contrato de API Compartilhado de Alunos, Turmas, Agenda & Sala Fixa (`#91` · `P0`):**
  - **Módulos-alvo:** `cloudflare-worker/routes/ecosystemBridge.js` (`/api/ecosystem/v1/{students,schedules,fixed-classroom}`), `src/utils/recurringScheduleEngine.ts`, `src/utils/cloudSync/stateMerge.ts`.
  - **Notas técnicas:** payload JSON versionado expondo `recurringSchedule` (`mon..sun`, `HH:mm`, duração, idioma) e `fixedClassroom` (`provider`, `url`) com resolução de conflito por `updatedAt` / `rescheduledAt`.
  - **Critério de aceite:** contrato documentado com schema JSON, testes de idempotência e `0` regressão no sync CRDT offline.
- [ ] **Descomissionamento de Telas Duplicadas no Prof Finance & Centralização do Portal do Aluno (`#92` · `P1`):**
  - **Módulos-alvo:** `src/components/LiveClassroomView.tsx` (`fixed-classroom-hub`), `src/components/StudentAreaView.tsx`, guia de transição do ecossistema.
  - **Notas técnicas:** definir rotas de deep-link (`/?view=live`, `/aula-fixa`) para que, quando o Prof Finance for atualizado no futuro, todas as entradas de aluno redirecionem para o FluentBridge sem telas duplicadas.
  - **Critério de aceite:** rota de entrada direta ao `fixed-classroom-hub` funcional em Web/PWA/Android/Desktop após autenticação.
- [ ] **Webhook Financeiro-Pedagógico Desacoplado (`#93` · `P1`):**
  - **Módulos-alvo:** `cloudflare-worker/routes/ecosystemBridge.js` (`POST /api/ecosystem/v1/financial-webhook`), `src/utils/schoolBillingAutomation.ts`, `supabase_schema.sql`.
  - **Notas técnicas:** receptor assinado para atualizar `seatStatus` (`active` | `grace` | `paused`) apenas em escolas opt-in, mantendo **`billingEnabled: false` estrito** por padrão e registrando toda alteração em `admin_audit_logs`.
  - **Critério de aceite:** assinatura HMAC obrigatória, testes de replay/rejeição e modo gratuito padrão 100% preservado.
- [ ] **Cockpit Unificado do Coordenador & Professor (`#94` · `P2`):**
  - **Módulos-alvo:** `src/components/teacher/EcosystemCockpitTab.tsx`, `src/components/TeacherStudio.tsx`, `src/components/admin/SchoolCoordinatorPanel.tsx`.
  - **Notas técnicas:** visão consolidada de carga horária semanal (`recurringSchedule`), próximas aulas ao vivo, pendências de correção e status de saúde da ponte de integração.
  - **Critério de aceite:** respeita isolamento multi-tenant (`schoolId`) e RBAC docente estrito (`< 500` LOC por componente).

### Fase 19 — `v19.0.0`: Sala ao Vivo 3.0 & Automação Bidirecional de Agenda (`P0/P1/P2` · `#95–#99`) — ✅ Concluído na `v19.0.0`
*Objetivo: automatizar geração de ocorrências, sincronização de calendários, lembretes, lousa e chamada de presença.*

- [x] **Materialização Automática de Ocorrências a partir de `recurringSchedule` (`#95` · `P0` — Concluído na `v19.0.0`):**
  - **Módulos entregues:** `src/utils/recurringScheduleEngine.ts`, `src/components/LiveClassroomView.tsx`.
  - **Notas técnicas:** função pura `materializeUpcomingSessions()` gerando sessões materializadas para os próximos `14` dias sem duplicar aulas já reagendadas (`previousScheduledAt`) ou excluídas (`deletedLiveSessionIds`).
- [x] **Sincronização Bidirecional Google Calendar & Outlook (`#96` · `P1` — Concluído na `v19.0.0`):**
  - **Módulos entregues:** `cloudflare-worker/routes/googleMeet.js`, `src/utils/googleMeetClient.ts`, `src/utils/calendarExport.ts`.
  - **Notas técnicas:** suporte a `PATCH`/`DELETE` e webhook ao reagendar/excluir aula no FluentBridge + link de exportação **Outlook Calendar** em `calendarExport.ts`.
- [x] **Lembretes Automáticos 15 Minutos Antes da Aula (`#97` · `P1` — Concluído na `v19.0.0`):**
  - **Módulos entregues:** `src/utils/liveReminderEngine.ts`, `cloudflare-worker/routes/push.js`, `src/components/SettingsModal.tsx`.
  - **Notas técnicas:** disparo `T-15m` por Web Push e link rápido **WhatsApp** com URL direta da Sala Fixa e deduplicação por ocorrência.
- [x] **Lousa Interativa & Anotações Salvas na Ata Pós-Aula (`#98` · `P2` — Concluído na `v19.0.0`):**
  - **Módulos entregues:** `src/components/live/LiveWhiteboardPanel.tsx`, `src/components/live/LiveTranscriptPanel.tsx`, `src/components/LiveClassroomView.tsx`.
  - **Notas técnicas:** painel leve lazy-loaded de anotações e vocabulário anexado diretamente ao resumo pós-aula.
- [x] **Registro Automático de Presença por Duração Real (`#99` · `P2` — Concluído na `v19.0.0`):**
  - **Módulos entregues:** `src/components/live/LiveAttendancePanel.tsx`, `src/components/LiveClassroomView.tsx`.
  - **Notas técnicas:** `suggestAttendanceFromDuration` sugerindo automaticamente `present` / `late` / `absent` pelo tempo real na sala, com fallback manual preservado.

### Fase 20 — `v19.0.0`: Tutor IA 4.0 com Memória Episódica & Avaliação Oral Certificável (`P0/P1/P2` · `#100–#104`) — ✅ Concluído na `v19.0.0`
*Objetivo: dotar o Tutor IA de memória longitudinal real e transformar a avaliação oral em processo auditável.*

- [x] **Memória Episódica Longitudinal de Erros Recorrentes (`#100` · `P0` — Concluído na `v19.0.0`):**
  - **Módulos entregues:** `src/utils/tutorMemory.ts`, `src/utils/aiTutorEngine.ts`, `src/components/tutor/TutorMemoryDrawer.tsx`.
  - **Notas técnicas:** `buildEpisodicMemoryProfile` agregando erros em janelas de `7/30/90` dias, com injeção no prompt e visualização no `TutorMemoryDrawer.tsx`.
- [x] **Proctoring Oral Simulado com Trilha de Auditoria & Rubrica Certificável (`#101` · `P1` — Concluído na `v19.0.0`):**
  - **Módulos entregues:** `src/components/exams/ChainedOralExamModal.tsx`, `src/utils/chainedOralExamEngine.ts`, `src/utils/certificateVerification.ts`.
  - **Notas técnicas:** `buildOralProctoringAudit` gerando hashes **SHA-256 por turno** e rubrica CEFR estruturada vinculável ao certificado em `/verificar?cert=...`.
- [x] **Curva Adaptativa de Pronúncia em 90 Dias (`#102` · `P1` — Concluído na `v19.0.0`):**
  - **Módulos entregues:** `src/components/student/PronunciationTrajectoryChart.tsx`, `src/components/student/Progress360Dashboard.tsx`.
  - **Notas técnicas:** gráfico SVG de `90` dias integrado ao `Progress360Dashboard.tsx` com responsividade mobile e compatibilidade Alto Contraste AAA.
- [x] **Pipeline "Ata da Aula ao Vivo → Tarefa de Casa Personalizada" (`#103` · `P1` — Concluído na `v19.0.0`):**
  - **Módulos entregues:** `src/components/live/LiveTranscriptPanel.tsx`, `src/utils/microLessonEngine.ts`.
  - **Notas técnicas:** `buildMicroLessonFromLiveNotes` convertendo em 1 clique termos e erros da ata em uma `MicroLesson` / atividade personalizada.
- [x] **Cenários de Debate Multi-Locutor no `AITutor` (`#104` · `P2` — Concluído na `v19.0.0`):**
  - **Módulos entregues:** `src/data/multiAccentDialogues.ts`, `src/components/tutor/ScenarioPicker.tsx`.
  - **Notas técnicas:** `MULTI_SPEAKER_DEBATE_SCENARIOS` cobrindo os **17 idiomas** com alternância de 2+ personas simultâneas.

### Fase 21 — `v19.0.0`: Experiência Nativa 2.0, Deep Links & Widgets (`P0/P1/P2` · `#105–#109`) — ✅ Concluído na `v19.0.0`
*Objetivo: entregar integração profunda com Android, Windows Desktop e Web Push.*

- [x] **App Links (Android) & Universal Routing (`/verificar?...`, `/aula-fixa`, `?escola=<slug>`) (`#105` · `P0` — Concluído na `v19.0.0`):**
  - **Módulos entregues:** `public/.well-known/assetlinks.json`, `android/app/src/main/AndroidManifest.xml`, `src/App.tsx`.
  - **Notas técnicas:** associação de domínio `https://fluentbridge.pages.dev` com SHA-256 da keystore Android e roteamento direto para `/aula-fixa` e `/verificar?cert=...`.
- [x] **Widget Nativo Android de Streak & Próxima Aula Fixa (`#106` · `P1` — Concluído na `v19.0.0`):**
  - **Módulos entregues:** `FluentBridgeWidgetProvider.java` em `android/app/`, ponte Capacitor `Preferences`.
  - **Notas técnicas:** widget nativo exibindo streak, meta diária e botão direto para `/aula-fixa`.
- [x] **Windows Jump List, System Tray & Alerta Nativo de Pomodoro / Próxima Aula (`#107` · `P1` — Concluído na `v19.0.0`):**
  - **Módulos entregues:** `electron/main.cjs`, `electron/preload.cjs`.
  - **Notas técnicas:** **System Tray**, **Jump List** na barra de tarefas e canal IPC de notificações nativas `fb:notify` usando o ícone oficial `build/icon.ico`.
- [x] **Web Push Notifications (VAPID) para Aulas Reagendadas & Tarefas (`#108` · `P1` — Concluído na `v19.0.0`):**
  - **Módulos entregues:** `public/sw.js`, `cloudflare-worker/routes/push.js`, `src/utils/pushNotifications.ts`, `src/components/SettingsModal.tsx`.
  - **Notas técnicas:** assinatura VAPID opt-in no `SettingsModal.tsx` com secrets `VAPID_*` provisionados exclusivamente no Cloudflare Worker.
- [x] **Sincronização Delta em Segundo Plano no Android via WorkManager (`#109` · `P2` — Concluído na `v19.0.0`):**
  - **Módulos entregues:** `FluentBridgeSyncWorker.java` em `android/app/`.
  - **Notas técnicas:** tarefa periódica via **WorkManager** a cada `6h` com restrição de rede para sincronização em segundo plano sem duplicação (CRDT).

### Fase 22 — `v19.0.0`: Governança Enterprise, PITR, LGPD v2 & WCAG 2.2 (`P0/P1/P2` · `#110–#114`) — ✅ Concluído na `v19.0.0`
*Objetivo: garantir resiliência operacional de nível enterprise, privacidade auditável e acessibilidade contínua.*

- [x] **Backups Automatizados Point-in-Time Recovery (PITR) para R2 (`#110` · `P0` — Concluído na `v19.0.0`):**
  - **Módulos entregues:** `cloudflare-worker/routes/pitrBackup.js`, `scripts/restore-pitr.mjs`.
  - **Notas técnicas:** snapshots incrementais cifrados em **AES-256-GCM** gravados no R2 e script CLI de restauração verificada.
- [x] **Exportação Granular LGPD v2 (PDF + JSON Assinado com Trilha de Auditoria) (`#111` · `P1` — Concluído na `v19.0.0`):**
  - **Módulos entregues:** `src/components/PrivacyLgpdModal.tsx`, `src/utils/lgpdExportEngine.ts`.
  - **Notas técnicas:** pacote completo de portabilidade Art. 18 LGPD em JSON assinado e resumo PDF legível.
- [x] **Painel de Segurança & Conformidade Estilo SOC2 no Admin Mestre (`#112` · `P1` — Concluído na `v19.0.0`):**
  - **Módulos entregues:** `src/components/admin/SecurityCompliancePanel.tsx`, `src/components/AdminPanel.tsx`.
  - **Notas técnicas:** consolidação de status RLS (`lint:rls`), saúde de secrets, bloqueios de rate limit/WAF e alterações de RBAC para `isMasterAdmin`.
- [x] **Gate de Regressão Contínua WCAG 2.2 AA/AAA no CI (`#113` · `P1` — Concluído na `v19.0.0`):**
  - **Módulos entregues:** `e2e/wcag-contrast.spec.ts`.
  - **Notas técnicas:** regras **WCAG 2.2 AA/AAA** (*Focus Not Obscured*, *Target Size Minimum `24×24px`*) em Light, Dark e High-Contrast AAA no CI.
- [x] **Observabilidade de Custos por Tenant & Quotas Preditivas de IA (`#114` · `P2` — Concluído na `v19.0.0`):**
  - **Módulos entregues:** `cloudflare-worker/routes/adminQuotas.js`, `src/components/admin/QuotasAndBillingPanel.tsx`.
  - **Notas técnicas:** projeção mensal de consumo Gemini/TTS/R2 por `schoolId` com alertas preventivos no `AdminPanel`.

---

## Parte 6 — Escala Comercial & Lojas (Opcional / Sob Decisão Futura · `P3` `#115`)
- [ ] **Ativação Opcional de Planos & Checkout (`#115`, sucedendo `#89`):** ligar `BILLING_ENABLED = true` com chaves Stripe / Mercado Pago / Asaas somente quando/se houver decisão de monetização B2C ou licenciamento B2B (mantido `billingEnabled: false` por padrão).
- [ ] **Publicação Opcional em Lojas (`#115`):** Google Play Store (`.aab`) e Microsoft Store (`.msix`/`.exe`) quando houver interesse estratégico — **Apple App Store permanece fora do roadmap até decisão explícita**.
