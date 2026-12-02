<!-- @file docs/04-ROADMAP-E-EVOLUCAO.md — Histórico completo v1.0→v11.5 e Novo Roadmap Estratégico v11.6→v13.0 derivado da Auditoria 360° pós-v11.5.0. -->

# 04 — Roadmap & Evolução (`v1.0 → v17.0`)

Este documento consolida todo o **ciclo concluído (`v1.0.0 → v17.0.0`)** (incluindo **100% dos Ciclos 1–3** e **Fases 13 a 17 do Ciclo 4**, com `27/28` itens concluídos e `#76` excluído por decisão do proprietário) e mantém a **Parte 5 (`#89 P3`)** como opção futura sob decisão expressa do proprietário.

> **Diretrizes Permanentes do Projeto ([`AGENTS.md`](../AGENTS.md)):**
> - **Modo 100% Gratuito por padrão** (`billingEnabled: false`) até decisão expressa do proprietário.
> - **Sem publicação na Apple App Store** (iPhone/iPad continuam atendidos gratuitamente via **iOS Safari PWA `$0/ano`**).
> - **Qualidade obrigatória em cada entrega:** `node --check`, `tsc --noEmit` (`0` erros), Vitest `100%` verde, `npm run build` (`0` avisos Rollup, `0` chunks > `500 kB`), Playwright `100%` verde, cabeçalho `@file` em `100%` dos arquivos e **acompanhamento obrigatório do deploy Cloudflare + todos os workflows do GitHub Actions até `completed / success`**.

---

## Parte 1 — Ciclos Concluídos (`v1.0.0 → v16.0.0` · Fases 1–15 Entregues)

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
| **`v17.0.0`** | **Ciclo 4 — Fases 16 e 17 Concluídas (`27/28` propostas · `#74–#75`, `#77`, `#82–#88` · `#76` excluído por decisão do proprietário) + Fix Idioma Ativo/CRDT + Supabase Schema Seção 15:** `crdtSyncEngine.ts` (Vector Clock + LWW-Element-Set), `fluentbridge_last_lang_v1` + `activeLanguageUpdatedAt` + guard `isAutomatedBrowserSession()`, compressão Gzip/Opus no IndexedDB (`audioDb.ts`), `VirtualList.tsx` O(1), Background Fetch Wi-Fi (`public/sw.js`, `offlineUnitPack.ts`), SSO Google Workspace/Entra ID/OIDC, LTI 1.3 (`/api/lti/*`), Billing B2B opcional (`billingEnabled: false`), Certificados públicos `/verificar?cert=...` (QR SVG + SHA-256), Moderação IA (`/api/moderate`), Liga Nacional Interescolas e migração SQL Seção 15 (`v12→v17` com 6 novas tabelas RLS) | ✅ **Concluído (Atual)** |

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

## Parte 5 — Escala Comercial & Lojas (Opcional / Sob Decisão Futura · `P3` `#89`)
- [ ] **Ativação Opcional de Planos & Checkout (`#89`):** ligar `BILLING_ENABLED = true` com chaves Stripe / Mercado Pago / Asaas somente quando/se houver decisão de monetização B2C ou licenciamento B2B.
- [ ] **Publicação Opcional em Lojas (`#89`):** Google Play Store (`.aab`) e Microsoft Store (`.msix`/`.exe`) quando houver interesse estratégico — **Apple App Store permanece fora do roadmap até decisão explícita**.
