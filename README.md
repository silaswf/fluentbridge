<!-- @file README.md — Visão geral oficial do FluentBridge Academy, métricas atuais, links de plataformas/releases e comandos de desenvolvimento. -->

# FluentBridge Academy (`v24.8.0`)

Plataforma completa de ensino em **17 idiomas (Inglês, Espanhol, Francês, Italiano, Alemão, Russo, Japonês, Chinês Mandarim, Árabe, Holandês, Africâner, Sueco, Turco, Hebraico, Norueguês, Dinamarquês e Português PLE para falantes de Inglês)** de **A1 a C1** (**`2.537` unidades base coesas** — `en` `146`, `fr/zh` `148`, `it/ru/nl/af/pt` `149`, demais `9×150` (consolidação C8.3 CUR-07), **`33.955` cards**, **`17.740` palavras únicas** + **`476` unidades de Trilhas Especializadas 100% nativas e inéditas nos 17 idiomas (`28`/idioma, 5 trilhas incl. `survival`)**, **Sala ao Vivo 3.0**, **Tutor IA 4.0**, **Experiência Nativa 2.0**, **Governança Enterprise**, **Ciclo 5 Fases 19–22 (`#95–#114`), Ciclo 6 (`F0–F11`) e Ciclo 7 (`M0–M5`) nos 17 idiomas** (`textProfilePending=0`, `ptHeuristicB2C1Steps=0`, `ptLeakCount=0`; revisão nativa `REVISÃO_HUMANA_PENDENTE`) + Fase 18 (`#90–#94` Prof Finance) e P3 (`#115`) mantidas em aberto), desenvolvida para o **Prof. Silas Wagner** em modo **100% gratuito (`billingEnabled: false`)** (Apple App Store fora do roadmap).

---

**Ciclo 6 (F1/F2 + F5):** auditoria `npm run curriculum:audit` verde; **F1** `vocabLedger` dono único + `NEW_ITEM_CAP` + `MIN_RECYCLE_GAP` + `isRecycled`, **F2** `planCurriculum` determinístico + `conceptKey`/`prerequisiteConcepts` + `canDoPt` + módulos + gate `soft`; **F5** `TEXT_PROFILE` + `extensive_reading` **autoral real** — **Ondas A–D concluídas**; ver `docs/06-PLANO-REESTRUTURACAO-CURRICULAR.md` e `docs/03-AUDITORIA-360-E-ANALISE-DE-MERCADO.md`.

---

## Plataformas & Links Ativos

- **Versão Web / PWA (Cloudflare Pages)**: https://fluentbridge.pages.dev
- **Edge API (Cloudflare Workers AI + STT + Gemini SSE + Voice Session + LTI 1.3 + Certificados + Moderação IA + Push VAPID + PITR R2 + RUM + News 2.0 + Google Meet + Media R2)**: https://fluentbridge-api.silaswf.workers.dev
- **Repositório & Releases (GitHub)**: https://github.com/silaswf/fluentbridge
- **Windows Instalador Setup (NSIS)**: [`FluentBridge-Setup-24.8.0.exe`](https://github.com/silaswf/fluentbridge-releases/releases/download/v24.8.0/FluentBridge-Setup-24.8.0.exe)
- **Android APK Assinado**: [`FluentBridge-v24.8.0.apk`](https://github.com/silaswf/fluentbridge-releases/releases/download/v24.8.0/FluentBridge-v24.8.0.apk)

---

## Destaques & Métricas (`v24.8.0` / Worker `v22.6.0`)

- **Novidades da `v24.8.0` (Redefinição de Senha na Nuvem + Auditoria Consolidada):**
  - **Admin (`POST /api/admin/users/reset-password`, `SUPABASE_SERVICE_ROLE_KEY` ativa em produção):** envio oficial de e-mail de recuperação (`mode: email`) e definição direta de senha na nuvem (`mode: direct`, sincronizando local somente após confirmação).
  - **Aluno ("Esqueci minha senha"):** corrigido para Web, PWA, Electron e Android (`PUBLIC_WEB_APP_URL`, `PKCE`, `token_hash`, hash implícito, erros claros em PT-BR e limpeza da URL).
  - **Documentação consolidada (`24 → 10` arquivos em `docs/`):** veja **[docs/README.md](./docs/README.md)** para o painel pronto vs. pendente e **[docs/03-AUDITORIA-360-E-ANALISE-DE-MERCADO.md](./docs/03-AUDITORIA-360-E-ANALISE-DE-MERCADO.md)** para a lista única de tudo que falta fazer.

- **Novidades da `v24.0.1` (QA Pós-Release `v24.0.0` & Plano Mestre UI/UX):**
  - Correção da colisão sticky de filtros no mobile (`39px`), `role="dialog"` + `Escape` no `SettingsModal`, alinhamento do alerta SM-2 (`dueVocabCountOverride`), contadores canônicos `Trilhas (28)` e `Admin (2546)`, destaque ativo do `"Mais"`, seção `Gestão` para alunos, reset de scroll ao trocar de view e CI endurecido (`npm run lint` + `exams:audit --strict`).
  - Novo **[Plano Mestre de Simplificação e Reformulação UI/UX (`docs/09`)](./docs/09-PLANO-MESTRE-REFORMULACAO-UI-UX.md)** (`U0–U10`, matriz P0–P3 e diagnóstico de redundâncias baseado em Playwright).

- **Novidades da `v24.0.0` (Ciclo 7 `M4` & `M5`, Auditoria UI/UX & ESLint):**
  - **M4 (Imersão & Protocolo Nativo):** `ptHeuristicB2C1Steps === 0` e `ptLeakCount === 0` em 17/17 (`contentAudit.ts` Unicode + homógrafos, limpeza `nl/ar/he`), queda forte em `immersionMixed` (`es -88%`, `fr -81%`, `it -81%`, `nb -80%`, `da -65%`) e novo `docs/08-PROTOCOLO-REVISAO-NATIVA.md` (`REVISÃO_HUMANA_PENDENTE`).
  - **M5 (Ecossistema Unificado):** `85` vídeos interativos (`5`/idioma), cenários **Tutor IA V9** nos **17 idiomas**, 5ª trilha **`survival` A1–A2** (`+68` unid., `476` unid. especializadas sem colisões) e barra **`Ecossistema`** com atalhos 1-clique em cada módulo da trilha (`moduleEcosystem.ts`).
  - **UI/UX:** Dark Mode completo no mobile (`MobileBottomNav` + `Escape`/`role="dialog"`), `ModuleAccordionCard`, `SpecializedTracksHub`, `aria-current="page"`, `focus-visible` e `role="progressbar"` semântico.

- **Novidades da `v23.0.0` (Ciclo 6 `F10/F11`, Legal Multiplataforma, Auth JWT Single-Flight & Ciclo 7 `M0–M3` nos 17 idiomas):**
  - **Auth/JWT Single-Flight & Reconexão:** `getSupabaseAccessToken` (trava *single-flight* + `CloudAuthStatus`) e `workerApiClient.ts` (`fetchWorkerWithAuth`) centralizam Bearer JWT, retry único em `401`, cooldown anti-flood e `prefetch` seguro de TTS, com banner acionável `cloud-auth-reconnect-banner` no app.
  - **Documentos Legais Multiplataforma:** Política de Privacidade (12 seções LGPD/Google Limited Use) e Termos de Serviço (12 seções) offline-first via `LegalDocumentModal` em todas as telas e plataformas (Web/PWA/Windows/Android/iOS).
  - **F10 & F11 Endurecidas:** migração `v0→v1→v2→v3` com `legacyInferred: true` conservador (sem `scorePercent: 70` sintético), ordem planejada + `!legacyInferred` em `certificateCriteria.ts`, placement com pulo opt-in sem XP retroativo, split `ext_{ru,ar,ja,he}_{b1b2,c1}` (`0` chunks > `500 kB`), hash **FNV-1a 64-bit dual-lane** + LRU cache (`cap=4`), e a11y/Dark Mode em `PlacementTestModal`.
  - **Ciclo 7 `M0–M3` Completo (`17/17`):** `LANGUAGE_CURRICULUM_BLUEPRINT` flexível (substituindo regra rígida de 150 unid.), `17/17` syllabi curados (`en` `146` unid. + `16×150` = `2.546` unid., `0` ciclos, `0` prereqs não resolvidos), `17.740` palavras únicas (`da=945`, `tr=924`, `nb=910`) e `34` arquivos `textDepth` com **`textProfilePending === 0` em todos os 17 idiomas** (revisão nativa permanece `REVISÃO_HUMANA_PENDENTE`).

- **Novidades da `v22.2.1` (Hardening final):**
  - **JWT/RBAC:** cache stale removido; token expirado/revogado ou `app_metadata.role`, e-mail e privilégios alterados são relidos; `app_metadata.role` + `ADMIN_EMAILS` + papéis admin; `ADMIN_EMAILS=silaswf@gmail.com` explícito; nenhum `user_metadata`/`userEmail`; 401/403/admin.
  - **Tutor + Google:** `/api/gemini-tutor` recebe Bearer no fallback `useCloudProxy=false`; offline/demo preservado; OAuth `state` `iat`/`exp`, nonce + replay; `X-Goog-Channel-Token` condicional + validação; `res.ok`, revogação remota + limpeza local.
  - **Rotas + crypto:** `/api/push`, `/api/moderate`, `/api/tts`, `/api/voice-session`, `/api/media/list`, telemetria/RUM + admin + rate + validation; PITR/OAuth reencrypt pagination + keyring `PITR_ENCRYPTION_KEY_PREVIOUS`, `keyId`, `keyVersion`, legacy + `dryRun`; **nenhuma chave real rotacionada; nenhum `dryRun=false`.**
  - **Google Compliance:** Limited Use, `calendar.events`, no `userinfo`, Google Workspace isolation, privacy/terms, exclusão + pendências externas; ver `docs/02`. F9 concluído/ativo desde `v22.1.0`; F10 não iniciado.

- **Novidades da `v22.2.0` (Simulados E2 — Onda final de autoria):**
  - **Cobertura completa:** `textProfile.pendingExams === 0` — **100/100 simulados nos 17 idiomas** atendem o perfil `TEXT_PROFILE` por CEFR (`B1 150–250`, `B2 280–400`, `C1 450–650`); **nenhuma passagem `aboveMax`**.
  - **Conteúdo autoral:** passagens reais em **idioma-alvo** em todos os formatos; baseline `~58k` palavras faltantes reduzida a `0`; expansões coerentes; critério anti-simulação preservado.
  - **Selo honesto resolvido:** `examTextProfile.ts` + selo **"Conteúdo em expansão"** permanecem; exames pendentes deixam de exibi-lo quando o perfil é atingido.
  - **Gate reforçado:** `npm run exams:audit -- --strict` falha quando `pendingExams > 0` ou `aboveMax`, além das verificações de imersão, estrutura, writing, speaking, gabarito e tabelas de bandas.
  - **Bundle:** `SPEAKING_TEMPLATES` (`examSpeakingTemplates.ts`) e `ROMANCE_SEEDS` (`examRomanceSeeds.ts`) extraídos; chunk `exams-romance-seeds`; build **sem chunks > 500 kB** e **0 avisos Rollup**.

- **Novidades da `v22.0.3` (Hotfix F8 v4 17 Idiomas + Google Compliance & Segurança):**
  - **F8 v4 `49/49` (`17` idiomas × `5` níveis CEFR × `4` perfis):** corrigidos Satzklammer `de`, `İ` turco, `legacyGoalToRubric` nos 17 idiomas, `isKeywordSpoofing`/`QUESTION_STARTER_RE`/`ARTICLE_WORDS` multilíngues, persistência real via `addConfirmedTutorMistake`, isolamento de cenários livres, reset de estado e idempotência de `onCompleteSession`.
  - **Google Compliance & Segurança (`G01–G06`):** removida chamada `userinfo`, `postMessage` origin-bound sem `'*'`, validação de `state` HMAC, revogação OAuth/R2 na exclusão de conta LGPD, sanitização de `schools[].geminiApiKey` e atualização de `public/privacidade.html` + `public/termos.html` com links no app.

- **Novidades da `v22.0.2` (Ativação Global F8 v4):** `CURRICULUM_FLAGS.tutorPedagogy = true` ativado para todos os alunos nos 17 idiomas após auditorias **Neon** + **Hydrogen** (`APROVADO`).

- **Novidades da `v22.0.0` (Ciclo 6 — Fechamento F5 `85/85` + Reforma dos 8 Módulos Secundários + F8 v4 Canary):**
  - **F5 §10.5 (`85/85`):** `1.020` passagens autorais de leitura em `A1/A2` (`a1a2_<lang>.ts`) + `countWords()` CJK → `85/85` combinações `17 idiomas × 5 níveis` dentro de `TEXT_PROFILE.reading`.
  - **Reforma P0/P1/P2 dos 8 Módulos Secundários:** Graded Readers (`85` capítulos multi-parágrafo + 3 perguntas de quiz), Script Stroke Trainer (Hebraico/Niqqud/Turco/Nórdicos + banner latino limpo), Drills & L1 (PT PLE EN→PT, anti-farming, embaralhamento determinístico), Podcasts & Vídeos expandidos, YouTube em modo Transcrição Local, Trilhas Especializadas com `conceptKey`/`masteryByConcept` e Simulados de-clonados.
  - **F8 v4 — Tutor IA Pedagógico (`F8.0–F8.9`, flag `CURRICULUM_FLAGS.tutorPedagogy = true`; ativado globalmente em `v22.0.2`; snapshot original `v22.0.0` canary com flag `false` preservado):** avaliação híbrida em 2 camadas (`completed | partial | uncertain | contradicted`), taxonomia conservadora de erros + guarda acústica-only para `pronunciation`, LGPD seletivo, pontuação protegida, simulação com ground-truth independente (`49/49`, `0` divergências na `v22.0.3`; registro `v22.0.0` original `15/15` preservado no histórico) e auditorias independentes **Neon** + **Hydrogen** aprovadas. Rollback `tutorPedagogy=false`; `?tutorPedagogy=1` permanece apenas compatibilidade de teste.

- **Novidades da `v21.0.0` (Ciclo 6 — Fases F6 & F7 Concluídas + Validação F0–F5):**
  - **F6 — Immersion (`34/34` alvos `17 idiomas × {B2, C1}`):** `CURRICULUM_FLAGS.immersion = true` conectado em todo o runtime (`isImmersionEnabled`), `languageDetector.ts` endurecido, `0` vazamentos pedagógicos nos `1.020` tópicos B2/C1 e imersão invertida em `pt` preservada.
  - **F7 — Exercise Mix (`85/85` alvos `17 idiomas × 5 níveis` · `2.550/2.550` tópicos):** `CURRICULUM_FLAGS.exerciseMix = true` conforme a Matriz §12.1 (`0` violações, `0` pendentes), `buildParaphraseStep` semanticamente coerente, `ParaphraseStepView` localizado com normalização CJK/árabe/hebraico, `dictation` preservado em A2/B1 nos 17 idiomas, `LessonFooterBar` corrigido e **0 avisos Rollup** no build.
  - **Qualidade & UX:** correção global de Mojibake UTF-8 + `\uFFFD` e motor de distratores balanceados em `word_bank`, `checkpointEngine.ts` (3 transposições sintáticas sem sinônimos válidos nem pista de vírgula CJK) e `optionBalancer.ts` (17 idiomas).

- **Novidades da `v20.4.0` (Ciclo 6 — Fase 5 concluída + P0 F7 A1):** Ondas C/D de `extensive_reading` autoral real integradas e validadas nos 17 idiomas (`23/23`), conformidade global A1 (`510/510`), chunks `ext_ru`/`ext_ar` abaixo de `500 kB`.

- **Novidades da `v20.0.0` (Ciclo 6 — Fases F3–F4):**
  - **F3 — Motor de domínio e scoring por evidência:** `src/utils/curriculum/masteryEngine.ts` puro; `scoreLesson(stats, level)` (`accuracy`, `hintsUsed`, tempo, `failedStepIds`, conceptKeys; delta clamp −2…+5; **sem `+7` fixo**); `applyMastery`, `applyLessonMastery`, `masteryByConcept`, `lessonAttemptLog` cap 200, **idempotência por `lessonId`**; `LessonTelemetry` `total/correct/incorrect/hintsUsed/byStepType/failedStepIds`; `MistakeEntry.errorTag`; `curriculumSchemaVersion=1`, migração `v0`, `mergePlatformStates` por chave/maior. **Speaking real:** `SPEAKING_PASS` A1 0,5 · A2 0,55 · B1 0,6 · B2 0,7 · C1 0,75; `correct` só com similaridade; STT sem confiança não pontua; modo acessível por texto digitado; `analyzePhoneticFeedback`. Certificado exige 30/30 + domínio médio `≥0.7`. `CURRICULUM_FLAGS.masteryScoring=true`, rollback.
  - **F4 — Checkpoints cumulativos reais:** `src/utils/curriculum/checkpointEngine.ts`; `buildModuleCheckpoint`, `CHECKPOINT_PASS` 70/70/75/80/80, `CHECKPOINT_VERSION`, seed `hash(moduleId+languageCode+checkpointVersion)`, `timeLimitMin=ceil(items*1.2)`, objetivos + produção por rubrica, `correctIndex` válido, opções ≥3 sem duplicatas, **≥10/12 itens cobrindo todas as unidades do módulo**; `CheckpointQuizView.tsx`; `kind:'quiz'|'podcast'|'video'`; **remove `score=100` sem responder**; `onComplete` só com score real; refazer reembaralha opções e não repete prova; `checkpointResults`, `completedCheckpoints`, `checkpointGateMode soft|strict`, XP bônus só se `passed`, idempotente por `checkpointId`; merge não- destrutivo. `CURRICULUM_FLAGS.cumulativeCheckpoints=true`.
  - **Testes:** `masteryEngine.test.ts`, `lessonTelemetry.test.ts`, `checkpointEngine.test.ts`, `checkpointFlow.test.ts`. Suíte **307 testes Vitest verdes**. `docs/06` F3/F4 marcadas.
  - **F0–F2 preservados** (`v19.1.0`): auditoria `npm run curriculum:audit`, ledger de vocabulário e planejador determinístico.

- **Entregas Consolidadas (`v19.1.0` — Ciclo 6 · Fases F0–F2):**
  - **F0 — Auditoria curricular (`npm run curriculum:audit`):** script com esbuild audita os **17 idiomas**, grava `reports/curriculum-audit.json` e bloqueia o CI se um KPI de F0–F2 regredir; feature flags em `src/config/curriculumFlags.ts` permitem rollback por fase.
  - **F1 — Vocabulário com dono único:** a primeira unidade planejada que introduz uma palavra é a dona; repetições recebem `isRecycled` + `recycledFromTitle`. Teto de novos: **A1/A2 6 · B1 7 · B2 8 · C1 9**; o `vocab_intro` mostra só donos dentro do teto e **nenhum card é apagado** (excedentes ficam como prática/SRS).
  - **F2 — Planejador determinístico, can-do e gate suave:** `planCurriculum` ordena por nível com pré-requisitos explícitos + scaffold, sem depender da ordem de import; inglês tem syllabus curado (30 IDs/nível), os demais usam rank derivado estável. A trilha ganha **6 módulos de 5 unidades por nível**, `canDoPt` por unidade e o selo **"Recomendado após X"** com opção **"Praticar mesmo assim"** — unidade concluída nunca é bloqueada.
  - **Resultado medido:** **0** repetições sem `isRecycled`, **0%** de novos duplicados, **0** unidades acima do teto e **96,7%** de cobertura de pré-requisitos nos 17 idiomas (99,3% em `pt`). `tsc` 0 erros, **284 testes Vitest verdes**, build sem chunks > 500 kB.

- **Entregas Consolidadas (`v19.0.0` — Ciclo 5 · Fases 19–22):**
  - **Novidades da `v19.0.0` (Ciclo 5 — Fases 19–22 · Eixos II, III, IV & V `#95–#114` concluídos; Fase 18 `#90–#94` Prof Finance e `#115 P3` em aberto):**
  - **Fase 19 — Sala ao Vivo 3.0 (`#95–#99`):** materialização automática de ocorrências em janela de `14` dias (`materializeUpcomingSessions`), sincronização bidirecional Google Calendar (`PATCH/DELETE/webhook`) + link Outlook Calendar, motor de lembretes `liveReminderEngine.ts` (`T-15m` & WhatsApp), lousa interativa `LiveWhiteboardPanel.tsx` acoplada à ata pós-aula e sugestão automática de presença por duração (`suggestAttendanceFromDuration`).
  - **Fase 20 — Tutor IA 4.0 (`#100–#104`):** memória episódica longitudinal 7/30/90d (`buildEpisodicMemoryProfile` + `TutorMemoryDrawer.tsx`), proctoring oral certificável com hashes SHA-256 por turno e rubrica CEFR (`buildOralProctoringAudit` em `ChainedOralExamModal.tsx`), curva de pronúncia 90d em SVG (`PronunciationTrajectoryChart.tsx` em `Progress360Dashboard.tsx`), pipeline ata → micro-lição (`buildMicroLessonFromLiveNotes` em `LiveTranscriptPanel.tsx`) e `MULTI_SPEAKER_DEBATE_SCENARIOS` nos **17 idiomas**.
  - **Fase 21 — Experiência Nativa 2.0 (`#105–#109`):** Android App Links (`public/.well-known/assetlinks.json`, `/aula-fixa`), widget nativo Android de Streak & Próxima Aula (`FluentBridgeWidgetProvider.java`), sync em segundo plano a cada 6h via WorkManager (`FluentBridgeSyncWorker.java`), Windows Electron System Tray + Jump List + alertas nativos `fb:notify` e Web Push VAPID (`cloudflare-worker/routes/push.js`, `src/utils/pushNotifications.ts`, `public/sw.js`, `SettingsModal.tsx` com secrets `VAPID_*` provisionados no Worker).
  - **Fase 22 — Governança Enterprise (`#110–#114`):** backups PITR criptografados em AES-256-GCM no R2 (`cloudflare-worker/routes/pitrBackup.js` + `scripts/restore-pitr.mjs`), exportação granular LGPD v2 em JSON assinado e PDF (`src/utils/lgpdExportEngine.ts`, `PrivacyLgpdModal.tsx`), painel SOC2-style `SecurityCompliancePanel.tsx`, gate contínuo **WCAG 2.2 AA/AAA** no CI (`e2e/wcag-contrast.spec.ts`) e observabilidade preditiva de custos por tenant (`adminQuotas.js` + `QuotasAndBillingPanel.tsx`).
  - **Itens mantidos em aberto (fora da `v19.0.0`):** **Fase 18 (Eixo I `#90–#94` Prof Finance)** e **Parte 6 (`#115 P3` Comercialização/Lojas)** permanecem planejados/opcionais sob decisão futura.

- **Entregas Anteriores Consolidadas (`v18.0.0`):**
  - **Ícone Oficial Estilizado Multiplataforma:** arte mestre `1024×1024` (`assets/branding/fluentbridge-icon-master.png`), ícone exato `120×120` para Google OAuth Verification Center (`assets/branding/google-oauth-icon-120.png` e `public/icons/google-oauth-120.png`), ícones Web/PWA/iOS (`public/favicon.*`, `public/apple-touch-icon.*`, `public/icons/icon-120..maskable-512.png`, `public/manifest.webmanifest`), Windows Desktop (`build/icon.ico`, `build/icon.png`), mipmaps Android Capacitor (`mdpi..xxxhdpi` + fundo adaptativo `#116DFF`) e gerador `scripts/make-icons.mjs`.
  - **Sala ao Vivo 2.5 (`LiveClassroomView.tsx`, `LiveSessionSchedulerForm.tsx`, `StudentScheduleModal.tsx`, `recurringScheduleEngine.ts`, `useTeacherHandlers.ts`):** reagendamento e exclusão de aulas com RBAC (`canManageLiveSession`), `ConfirmDialog`, badge `"Reagendada"`, tombstone `deletedLiveSessionIds` e precedência CRDT `rescheduledAt` (`stateMerge.ts`); agenda semanal recorrente (`mon..sun`, `HH:mm`, duração, idioma) e sala fixa permanente (`Jitsi` determinístico `https://meet.jit.si/FluentBridge-...`, `Google Meet` ou `MS Teams`) por aluno VIP ou turma (`canManageStudentSchedule` / `canManageClassSchedule`); e **Hub Centralizado da Sala Fixa (`fixed-classroom-hub`)** com contagem regressiva (`"AO VIVO AGORA"`, `"Começa em X min"`, `"Hoje às HH:mm"`), entrada em 1 clique (**"Entrar na Sala Fixa"**) e autopreenchimento no agendador.
  - **Supabase Schema Seção 16 (`supabase_schema.sql`):** colunas idempotentes `profiles.recurring_schedule`, `profiles.fixed_classroom`, `classes.recurring_schedule`, `classes.fixed_classroom`, `live_sessions.rescheduled_at`, `live_sessions.reschedule_reason` e `live_sessions.previous_scheduled_at`.

- **Ciclo 4 — Fases 13 a 17 Concluídas (`27/28` itens: `#62–#75`, `#77–#88` · `#76` Multi-Campus excluído por decisão do proprietário):**
  - **Local-First 2.0 & Performance Mobile (Fase 16 · `#82–#85`):** CRDT Sync Engine (`crdtSyncEngine.ts`, Vector Clock + LWW-Element-Set), persistência determinística do último idioma ativo (`fluentbridge_last_lang_v1` + `activeLanguageUpdatedAt` + guard `isAutomatedBrowserSession()`), compressão Gzip/Opus no cache IndexedDB (`audioDb.ts`), virtualização O(1) (`VirtualList.tsx` em `VocabCatalogTab` e `TipsLibrary`) e Service Worker Background Fetch em Wi-Fi (`offlineUnitPack.ts`, `public/sw.js`).
  - **B2B Enterprise 5.0, Credenciais & Comunidade Moderada (Fase 17 · `#74–#75`, `#77`, `#86–#88`):** SSO Corporativo Google Workspace / Microsoft Entra ID / OIDC (`ssoEnterpriseEngine.ts`), integração LTI 1.3 Canvas / Moodle / Google Classroom (`/api/lti/*` + `ltiEngine.ts`), automação B2B opcional por assento (`schoolBillingAutomation.ts`, estritamente `billingEnabled: false`), verificação pública de certificados por QR SVG + SHA-256 (`/verificar?cert=...`, `PublicCertificateVerifyPage.tsx`, `/api/certificates/*`), moderação assistida por IA no fórum (`aiModerationEngine.ts`, `/api/moderate`) e Liga Nacional Interescolas opt-in (`nationalLeagueEngine.ts`).
  - **Pedagogia, Voz Real-Time & Design AAA (Fases 13–15 · `#62–#73`, `#78–#81`):** Grafo Pré-Requisito CEFR (`knowledgeGraphEngine.ts`), Micro-lições 3 min (`MicroLessonModal.tsx`), Interferência L1→L2, Registro Pragmático, `/api/voice-session` + Alinhamento IPA + Shadowing `0.85x→1.15x` + Diálogos Multi-Sotaque, `tokens.css` (WCAG AAA), Onboarding 60s, Área do Aluno (`Meu Progresso 360°`), `X-Correlation-Id` + RUM `/api/rum` e CSP estrita.
- **Supabase Schema Seção 15 (`supabase_schema.sql`):** migração idempotente `v12.0.0 → v17.0.0` com novas colunas, `6` novas tabelas protegidas por RLS (`school_notices`, `custom_assessments`, `assessment_attempts`, `certificate_verifications`, `lti_launches`, `school_invoices`) e atualização LGPD de `delete_my_account_data()`.
- **Autenticação & RBAC Estrito:** Google OAuth + SSO Corporativo, vinculação automática sem perda de progresso, recuperação de senha, definição de senha pós-Google (`AccountSecurityCard`), perfil docente restrito em `SchoolSettingsTab` e chave Gemini própria por escola.
- **Qualidade, WCAG & Segurança:** `npm run lint:headers` (`100%` `@file`) · `npm run lint:rls` · `@axe-core/playwright` · `0` erros TypeScript.

---

## Documentação Consolidada (`docs/`)

Toda a documentação foi unificada em **6 documentos mestre** na pasta **[`docs/`](./docs/README.md)**:

- [Índice da Documentação](./docs/README.md)
- [01 — Manual Completo de Funcionalidades (Detalhado)](./docs/01-MANUAL-COMPLETO-FUNCIONALIDADES.md)
- [02 — Arquitetura, Nuvem & Plataformas](./docs/02-ARQUITETURA-NUVEM-E-PLATAFORMAS.md)
- [03 — Auditoria 360° (Zero-Based) & Análise Competitiva de Mercado](./docs/03-AUDITORIA-360-E-ANALISE-DE-MERCADO.md)
- [04 — Roadmap & Evolução (`v1.0 → v20.0`)](./docs/04-ROADMAP-E-EVOLUCAO.md)
- [06 — Plano de Reestruturação Curricular & Pedagógica (Ciclo 6)](./docs/06-PLANO-REESTRUTURACAO-CURRICULAR.md)
- [Guia de Empacotamento Windows, Android, Nuvem & Supabase](./SETUP_MOBILE_DESKTOP_SUPABASE.md)
- [CHANGELOG.md](./CHANGELOG.md)

---

## Comandos Principais

```bash
npm install              # Instala dependências
npm run dev              # Servidor de desenvolvimento Vite (http://localhost:5173)
npx tsc --noEmit         # Verificação estrita TypeScript (0 erros)
npm test                 # Suíte Vitest (54 arquivos / 265 testes)
npm run build            # Build de produção Web/PWA (dist/, index 300.26 kB, 0 chunks > 500 kB)
npm run test:e2e         # Suíte E2E Playwright (63 testes Desktop + Mobile + WCAG 2.1/2.2)
npm run lint:rls         # Validador RLS Supabase (29 tabelas, 70 políticas, 9 multi-tenant)
npm run lint:headers     # Validação 100% cabeçalhos @file (563 arquivos)
```
