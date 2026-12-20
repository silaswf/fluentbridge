<!-- @file docs/02-ARQUITETURA-NUVEM-E-PLATAFORMAS.md — Documentação de arquitetura técnica (atualizada na v24.1.0: QA pós-release, CI com ESLint + exams:audit --strict, Worker v22.2.1 compatível, Ciclo 7 M4/M5, moduleEcosystem, schema v3 + legacyInferred, FNV-1a 64-bit + LRU e legal offline-first). -->

# 02 — Arquitetura, Nuvem & Plataformas (`v24.1.0`)

> **Atualizações da `v24.1.0` (UI/UX `UX-08`–`UX-12`):** somente frontend. Novos `AccentBadge`, `formatAccentOptionLabel` e `DualAudioButtons compact`; `AdminPanel` em 4 abas (`role="tablist"`); `TipsLibrary` com paginação em vez de `VirtualList`. Worker `v22.2.1`, Supabase, RLS e JWT inalterados.

> **Atualizações da `v24.0.1` (QA Pós-Release `v24.0.0` & CI Hardening):**
> - **CI/CD (`.github/workflows/build-android-apk.yml`):** job `curriculum-audit` agora executa `npm run lint` (`0` erros) e `npm run exams:audit -- --strict` antes do `curriculum:audit`.
> - **Cloudflare Worker (`v22.2.1`):** validado em produção (`/api/health` → `200`, `/api/tts` sem bearer → `401 missing_bearer`, security headers íntegros) — mantido sem redeploy.
> - **Fonte única de contadores:** `SPECIALIZED_UNITS_PER_LANGUAGE = 28` (`builder.ts` → `Sidebar.tsx`), `totalBuiltinTopicsCount={2537}` (`AppMainView.tsx`; 2.546 antes da consolidação C8.3 CUR-07), `dueVocabCountOverride` (`retentionNotifications.ts`).

> **Atualizações da `v24.0.0` — Ciclo 7 `M4` & `M5` + UI/UX + ESLint:**
> - **ESLint Flat Config (`eslint.config.mjs`):** `npm run lint` ativo cobrindo `src/`, `e2e/`, `scripts/`, `electron/` e `cloudflare-worker/` (`react-hooks/rules-of-hooks: error`).
> - **M4 (`contentAudit.ts` + `languageDetector.ts` + `docs/08-PROTOCOLO-REVISAO-NATIVA.md`):** `PT_HEURISTIC` com lookarounds Unicode e `hasPortugueseHeuristicHit` (`ptHeuristicB2C1Steps === 0`, `ptLeakCount === 0` em 17/17); desempate cognato seguro (`nb/da/sv`, `nl/af`, `es/pt/it/fr`); protocolo formal de revisão nativa (`REVISÃO_HUMANA_PENDENTE`).
> - **M5 (`moduleEcosystem.ts` + chunks dedicados):** `resolveModuleEcosystem` conecta `grammarGuide`, `scriptTrainer`, `podcastEpisodes`, `interactiveVideos` (`+interactiveVideosExtra.ts`, chunk `interactive-videos-extra`, `85` clipes), `tutorScenariosV9` (`17/17` idiomas) e `specializedTracks` (`+survivalTrackA1A2.ts`, chunk `specialized-tracks-survival`, `5` trilhas / `28` unid./idioma).

> **Atualizações da `v23.0.0`:**
> - **Auth/JWT single-flight & `workerApiClient.ts`:** trava *single-flight* + `CloudAuthStatus` em `src/utils/supabaseAuth.ts`, cliente centralizado `fetchWorkerWithAuth` com retry único pós-refresh em `401`, cooldown anti-flood e `skipIfUnauthenticated` para prefetch de TTS.
> - **Documentos legais offline-first (`src/data/legalDocuments.ts` + `src/components/LegalDocumentModal.tsx`):** fonte única para UI e paridade com `public/privacidade.html` / `public/termos.html`. Links relativos (`./privacidade.html`, `./termos.html`, `./`) e `resolveExternalLegalUrl()` evitam caminhos quebrados (`file:///C:/privacidade.html`) no Electron e Capacitor.
> - **Migração curricular pura (`src/utils/curriculum/migrateState.ts`):** `CURRENT_CURRICULUM_SCHEMA_VERSION = 3` (`v0 → v1 → v2 → v3` idempotente em `normalizePlatformState`, `LEGACY_TOPIC_ID_ALIASES`, `legacyInferred: true` conservador sem escalada `scorePercent: 70`, `Date.parse` em `topicStepProgress`, canonização de aliases em `stateMerge.ts` preservando `placementSkippedTopicIds`, `masteryByConcept`, `checkpointResults` e `lessonAttemptLog`).
> - **Isolamento de chunks, hash & telemetria F11/M3 (`vite.config.ts` + `src/data/courseLoader.ts`):** `manualChunks` dedicados para `curriculum-planner`, `vocab-ledger`, `checkpoint-engine`, `legal-docs`, `ext-{ru,ar,ja,he}-{b1b2,c1}` e **34 chunks `text-depth-<lang>-{a1b1,b2c1}`**; `textDepthMerge.ts` com `textProfilePending === 0` em 17/17 idiomas; `CHECKPOINT_POLICY_VERSION` + `plannedOrder`/`textProfiles`/`vocabLedger` na chave de cache; **FNV-1a 64-bit dual-lane** (16 hex), **LRU (`cap=4`)** e `loadMetrics` via `performance.now()`.

Este documento consolida a arquitetura técnica completa do **FluentBridge Academy (`v19.0.0`)**: cliente React 19/TypeScript/Vite 6 modularizado, **Design Tokens semânticos (`src/styles/tokens.css`)**, **Virtualização O(1) (`VirtualList.tsx`)**, **Sala ao Vivo 3.0 (`materializeUpcomingSessions` 14d, `liveReminderEngine.ts`, `LiveWhiteboardPanel.tsx`, `suggestAttendanceFromDuration`)**, **Tutor IA 4.0 (`buildEpisodicMemoryProfile`, `buildOralProctoringAudit` SHA-256, `PronunciationTrajectoryChart.tsx`, `buildMicroLessonFromLiveNotes`, `MULTI_SPEAKER_DEBATE_SCENARIOS` 17 idiomas)**, **Experiência Nativa 2.0 (`assetlinks.json` `/aula-fixa`, `FluentBridgeWidgetProvider.java`, `FluentBridgeSyncWorker.java` 6h, Electron Tray + Jump List + `fb:notify`, Web Push VAPID)**, **Governança Enterprise (PITR AES-256-GCM no R2 `pitrBackup.js` + `scripts/restore-pitr.mjs`, LGPD v2 JSON/PDF assinado `lgpdExportEngine.ts`, `SecurityCompliancePanel.tsx`, WCAG 2.2 AA/AAA `e2e/wcag-contrast.spec.ts`, Observabilidade Preditiva de Custos `adminQuotas.js`)**, **Edge API no Cloudflare Workers (`v19.0.0`)** e entrega multiplataforma (Web/PWA, iOS Safari PWA `$0/ano`, Windows Electron `.exe` e Android Capacitor `.apk`/`.aab`).

---

## 1. Topologia do Sistema

```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ Clientes (React 19 + TypeScript + Vite 6 + Tailwind v4 + tokens.css)         │
│  • Web / PWA Offline (Cloudflare Pages + Workbox SW + _headers CSP estrita)  │
│  • iPhone / iPad via Safari PWA ($0/ano — apple-mobile-web-app-capable)      │
│  • Windows Desktop (Electron 34 + NSIS Setup .exe + electron-builder)        │
│  • Android Mobile (Capacitor 7 + APK Assinado + Chrome Custom Tabs OAuth)    │
│  • Web Worker (src/workers/searchIndex.worker.ts — busca 2.550+ unid./cards) │
└────────────────────────────┬──────────────────────────────┬──────────────────┘
                             │ HTTPS + X-Correlation-Id     │ HTTPS + OAuth/JWT
                             ▼                              ▼
│ ┌─────────────────────────────────────────┐   ┌────────────────────────────────┐
│ │ Cloudflare Edge Worker (v18.0.0)        │   │ Supabase Cloud                 │
│ │ fluentbridge-api.silaswf.workers.dev    │   │  • Auth (E-mail/Google/SSO)    │
│ │  • /api/tts (Gemini + Aura-2 + Fallback)│   │  • PostgreSQL + RLS Multi-Tenant│
│ │  • /api/stt (Workers AI Whisper)        │   │  • Seções 15–16 (v12→v18)      │
│  • /api/gemini-tutor (Chat + SSE)       │   │  • fb_school_state + relacionais│
│  • /api/voice-session (Real-Time RTT)   │   │  • Realtime + RPC LGPD         │
│  • /api/lti/{jwks,launch,grade-passback}│   │  • Bucket fb-audio (60d)       │
│  • /api/certificates/* & /api/moderate  │   └────────────────────────────────┘
│  • /api/translate & /api/youtube-study  │
│  • /api/news (5 cat. + Cron 06:00 UTC)  │
│  • /api/media/* (R2 + HTTP 206 Range)   │
│  • /api/google-meet/* (OAuth/Calendar)  │
│  • /api/rum & /api/telemetry            │
│  • /api/admin/quotas & /api/health      │
│  • R2 Bucket: fluentbridge-media        │
│  • Binding: env.AI (Workers AI)         │
└─────────────────────────────────────────┘
```

---

## 2. Inventário Completo de Módulos & Funções

### 2.1 Componentes de Interface (`src/components/*`)
- **Shell, Navegação & Autenticação:**
  - `App.tsx`, `app/AppMainView.tsx`, `app/AppModalsLayer.tsx`: orquestração da aplicação, modais lazy-loaded e roteamento por visão.
  - `AppDownloadGateway.tsx`, `AppUpdateModal.tsx`: gateway multiplataforma e verificador de atualização.
  - `AuthScreen.tsx`, `PasswordRecoveryModal.tsx`, `AccountSecurityCard.tsx`, `TeacherLinkModal.tsx`: login Google/e-mail, recuperação de senha (`PASSWORD_RECOVERY`), vinculação/definição de senha após OAuth e vínculo aluno↔professor.
  - `Sidebar.tsx`, `sidebar/SidebarNavItems.tsx`, `sidebar/MobileBottomNav.tsx`, `sidebar/LanguageSwitcherModal.tsx`: navegação desktop (3 grupos semânticos) e mobile bottom nav.
  - `Onboarding60sModal.tsx`, `GoalOnboardingModal.tsx`, `PlacementTestModal.tsx`, `KeyboardShortcutsModal.tsx`, `SettingsModal.tsx` (incl. Background Fetch Wi-Fi), `PrivacyLgpdModal.tsx`, `ConfirmDialog.tsx`, `EmptyStateCard.tsx`, `ErrorBoundary.tsx`, `ViewSkeleton.tsx`, `common/VirtualList.tsx` (virtualização O(1)).
  - `PublicCertificateVerifyPage.tsx`: página pública `/verificar?cert=...` para validação de certificados por QR Code SVG + SHA-256.
  - `OfflineSyncBadge.tsx`, `OfflineConflictModal.tsx`: status da fila offline e resolução visual de conflitos multi-dispositivo.
- **Área do Aluno & Progresso 360°:**
  - `StudentAreaView.tsx`: hub do aluno com abas `progress`, `profile` e `security`.
  - `student/Progress360Dashboard.tsx`, `student/PronunciationTrajectoryChart.tsx`: horas líquidas de estudo, evolução CEFR por idioma, retenção SM-2/FSRS, WPM médio, **curva de pronúncia de 90 dias em SVG**, histórico de simulados e atalhos para micro-lição 3 min e onboarding 60s.
- **Trilha, Grafo CEFR & Lição (16 Formatos):**
  - `LearningPath.tsx`, `path/LearningPathHeader.tsx`, `path/LearningPathFilters.tsx`, `path/LearningPathSidePanels.tsx`, `path/ContinueLearningCard.tsx`, `path/ModuleAccordionCard.tsx`, `path/TrailQuickActionsBar.tsx`, `path/WeeklyStudyPlanCard.tsx`, `trail/ModuleAccordionHeader.tsx`, `TrailCheckpointModal.tsx`.
  - `MicroLessonModal.tsx`: pílula de 3 minutos com 4 desafios baseados em erros reais do Jornal/Tutor/Vocab (`+25 XP`).
  - `LessonPlayer.tsx`, `steps/LessonStepRenderer.tsx`, `steps/LessonHeaderBar.tsx`, `steps/LessonFooterBar.tsx`, `steps/LessonCompletionSummary.tsx`, `steps/LessonHeartRecoveryModal.tsx`, `steps/LessonMainBanners.tsx`: motor de lição com os 16 formatos (`VocabIntroStep`, `ScriptPhonicsStepView`, `TipStepView`, `ListeningStepView`, `ReadingStepView`, `SpeakingStepView`, `WritingStepView`, `MatchingStepView`, `FillBlankStepView`, `DictationStepView`, `Phase8StepsView`, `PictureChoiceStepView`, `WordBankStepView`, `SpotErrorStepView`) e views em `lesson/*`.
  - **Pronúncia Avançada (`speaking/` + `lesson/`):** `speaking/IpaPhonemeHighlight.tsx` (alinhamento IPA fonema-a-fonema), `speaking/TimedShadowingLadder.tsx` (escada `0.85x → 1.0x → 1.15x`), `lesson/PhonemicSpectrogramCard.tsx`, `steps/ShadowingPanel.tsx`, `PitchOscilloscope.tsx`, `DualAudioButtons.tsx`, `ConceptIllustration.tsx`.
- **Tutor IA, Revisão, Simulados, Jornal & Imersão:**
  - `AITutor.tsx`, `tutor/TutorHeaderBar.tsx`, `tutor/TutorChatMessages.tsx`, `tutor/TutorComposer.tsx`, `tutor/TutorMissionsBar.tsx`, `tutor/ScenarioPicker.tsx`, `tutor/TutorMemoryDrawer.tsx`, `tutor/VoiceCallOverlay.tsx`, `tutor/TutorOfflineBanner.tsx`, `tutor/TutorOfflineDrillCard.tsx` (F9).
  - `VocabReview.tsx`, `review/VocabReviewHeader.tsx`, `review/FlashcardsTab.tsx`, `review/ClozeReviewTab.tsx`, `review/CollocationsTab.tsx`, `review/VocabCatalogTab.tsx`, `review/MistakeBankTab.tsx`, `MistakeNotebookView.tsx`, `HandsFreeAudioModal.tsx`, `ExpressReviewModal.tsx`, `AccentComparatorBar.tsx`.
  - `MockExamHub.tsx`, `exams/ExamCatalogView.tsx`, `exams/ExamRunnerView.tsx`, `exams/ExamTimerHeader.tsx`, `exams/ExamWritingSection.tsx`, `exams/ExamSpeakingSection.tsx`, `exams/ExamResultView.tsx`, `exams/ExamEvolutionPanel.tsx`, `exams/ChainedOralExamModal.tsx`.
  - `NewsHub.tsx`, `news/NewsDictationGapFill.tsx`: Jornal 2.0 (5 categorias, arquivo 14d, 4 etapas guiadas).
  - `PodcastImmersionView.tsx`, `InteractiveVideoView.tsx`, `YouTubeStudyLab.tsx`, `immersion/MultiAccentDialogueLab.tsx`.
  - `TipsLibrary.tsx`, `tips/PragmaticRegisterPanel.tsx`, `GrammarDrillLab.tsx`, `drills/L1InterferencePanel.tsx`, `GradedReadersView.tsx`, `ScriptStrokeTrainer.tsx`, `CourseTranslatorView.tsx`, `SpecializedTracksHub.tsx`.
  - `CommunityHub.tsx`, `community/CommunityLeaderboardTable.tsx`, `community/CommunityPostCard.tsx`, `community/CommunityClubCards.tsx`, `community/NationalLeagueCard.tsx`, `LiveClassroomView.tsx` (incl. Hub `fixed-classroom-hub`, materialização 14d, reagendamento e exclusão com `ConfirmDialog`), `live/LiveSessionSchedulerForm.tsx` (auto-fill da sala fixa), `live/GoogleMeetSetupGuide.tsx`, `live/LiveWhiteboardPanel.tsx` (lousa acoplada à ata), `live/LiveAttendancePanel.tsx` (`suggestAttendanceFromDuration`), `live/LiveTranscriptPanel.tsx` (`buildMicroLessonFromLiveNotes`), `CertificatesView.tsx`, `BadgesShowcaseModal.tsx`, `PomodoroFocusWidget.tsx`, `WeeklyRetrospectiveModal.tsx`, `SkillBadge.tsx`, `SkillRadar.tsx`.
- **Docente, Coordenador Escolar & Admin Mestre:**
  - `TeacherStudio.tsx`, `teacher/SubmissionsGradingTab.tsx`, `teacher/ClassesManagementTab.tsx`, `teacher/VipStudentsPanel.tsx`, `teacher/StudentScheduleModal.tsx` (agenda semanal recorrente e sala fixa permanente por aluno VIP ou turma), `teacher/ClassAnalyticsTab.tsx`, `teacher/ClassCefrHeatmapTab.tsx`, `teacher/StudentIndividualReportModal.tsx`, `teacher/AssessmentsBuilderTab.tsx`, `teacher/TopicCreatorTab.tsx`, `teacher/AssignmentsSection.tsx`, `teacher/SchoolSettingsTab.tsx`, `StudentAssessmentModal.tsx`.
  - `admin/SchoolCoordinatorPanel.tsx`, `admin/SchoolEnterprisePanel.tsx`, `SchoolNoticeBoard.tsx`.
  - `AdminPanel.tsx`, `admin/SchoolsManagementPanel.tsx`, `admin/AdminUsersTab.tsx`, `admin/AdminSchoolCodesCard.tsx`, `admin/AdminVoicesTab.tsx`, `admin/WorkerAuditPanel.tsx`, `admin/AuditAndLatencyPanel.tsx`, `admin/QuotasAndBillingPanel.tsx` (observabilidade preditiva de custos por tenant), `admin/SecurityCompliancePanel.tsx` (painel SOC2-style), `admin/AdminHealthAndRetentionSection.tsx`.

### 2.2 Hooks (`src/hooks/*`)
- `useAuthSession.ts`: ciclo de autenticação Supabase/local, OAuth callback, SSO corporativo, recuperação de senha e vinculação automática de provedores sem perda de progresso.
- `useCloudSyncController.ts`: orquestração de CRDT/Delta Sync, outbox offline, resolução de conflitos e guard `isAutomatedBrowserSession()` impedindo push acidental de sessões automatizadas.
- `useLearningFlow.ts`: fluxo de lições, XP, streak, checkpoints e recomendações.
- `useTeacherHandlers.ts`, `useAdminHandlers.ts`, `useTenantSchoolActions.ts`, `useCommunityHandlers.ts`: ações de correção, gestão multi-tenant e comunidade.
- `useAppPreferences.ts`, `useKeyboardNavigation.ts`: preferências de tema/contraste/fonte/idioma UI e atalhos globais (`?`, `Escape`).

### 2.3 Motores & Utilitários (`src/utils/*`)
- **Pedagogia, Grafo & Voz (Ciclo 4 + Core):**
  - `knowledgeGraphEngine.ts`: grafo pré-requisito CEFR (`buildCurriculumGraph`, `getUnitPrerequisiteStatus`, `getAdaptiveNextRecommendation`).
  - `microLessonEngine.ts`: gerador de micro-lições de 3 minutos a partir de erros do Jornal, Tutor e deck.
  - `l1InterferenceEngine.ts`: drills de interferência `PT → idioma-alvo` (falsos cognatos, preposições, sintaxe).
  - `pragmaticRegisterEngine.ts`: contrastes Formal / Neutro / Coloquial com notas sociolinguísticas.
  - `realtimeVoiceSession.ts`: sessão `/api/voice-session` com telemetria de RTT por turno e fallback automático.
  - `ipaAlignmentEngine.ts`: alinhamento fonema-a-fonema sobre transcrição IPA (`alignIpaPhonemes`).
  - `voiceBargeIn.ts`, `voiceVadEngine.ts`, `phoneticFeedback.ts`, `prosodyAnalyzer.ts`, `formantSpectrogram.ts`, `pitchDetector.ts`, `ambientNoiseEngine.ts`, `speech.ts`, `speechAudioCache.ts`, `webSpeechFallback.ts`, `audioDb.ts`, `audioRecorder.ts`, `audioRetention.ts`, `cloudAudioStorage.ts`.
  - `srsEngine.ts`, `fsrsEngine.ts`, `collocationsEngine.ts`, `mistakeBank.ts`, `irtDifficultyEngine.ts`, `optionBalancer.ts`, `adaptiveDifficulty.ts`, `placementEngine.ts`, `chainedOralExamEngine.ts` (`buildOralProctoringAudit` SHA-256 + rubrica CEFR), `examAiGrader.ts`, `examScoring.ts`, `writingCoachEngine.ts`, `writingDiffGrader.ts`, `aiTutorEngine.ts`, `tutorMemory.ts` (`buildEpisodicMemoryProfile` 7/30/90d), `japaneseKana.ts`, `hebrewNiqqud.ts`, `unitScriptPhonics.ts`.
- **Observabilidade, Sync CRDT, Auth, B2B Enterprise & Governança (Ciclos 4–5):**
  - `crdtSyncEngine.ts`: motor CRDT leve baseado em **Vector Clock** e **LWW-Element-Set** para convergência determinística multi-dispositivo.
  - `ssoEnterpriseEngine.ts`: SSO corporativo (**Google Workspace**, **Microsoft Entra ID**, **OIDC**).
  - `ltiEngine.ts`: cliente **LTI 1.3** para **Canvas**, **Moodle** e **Google Classroom**.
  - `schoolBillingAutomation.ts`: automação B2B opcional por assento e inadimplência (estritamente **`billingEnabled: false`** por padrão).
  - `certificateVerification.ts` + `qrCodeSvg.ts`: geração e verificação pública de certificados via **QR Code SVG + Hash SHA-256** (`/verificar?cert=...`).
  - `aiModerationEngine.ts` + `nationalLeagueEngine.ts`: moderação assistida por IA no fórum e Liga Nacional Interescolas opt-in.
  - `lgpdExportEngine.ts`: exportação granular **LGPD v2** em JSON assinado e resumo PDF com trilha de auditoria (`PrivacyLgpdModal.tsx`).
  - `pushNotifications.ts` + `liveReminderEngine.ts`: opt-in **Web Push VAPID** e lembretes `T-15m` / link rápido WhatsApp.
  - `observability.ts`: `generateCorrelationId`, `getSessionCorrelationId`, `createTraceHeaders`, `initWebVitalsRum` (`PerformanceObserver` para `LCP`, `CLS`, `INP`, `FCP`, `TTFB` → `POST /api/rum`) e `fetchRumSummary`.
  - `supabaseAuth.ts`: singleton Supabase, Google OAuth Web/Capacitor, `requestPasswordReset`, `updateSupabaseUserPassword`, `deleteMyCloudAccount`.
  - `tenantEngine.ts`, `whiteLabelEngine.ts`, `classReportEngine.ts`, `studentReportEngine.ts`, `cefrHeatmapEngine.ts`.
  - `cloudSync.ts`, `cloudSync/stateMerge.ts` (incl. precedência CRDT-safe por `rescheduledAt` e tombstones `deletedLiveSessionIds`), `recurringScheduleEngine.ts` (agenda recorrente `mon..sun`, sala fixa Jitsi/Meet/Teams, contagem regressiva e `materializeUpcomingSessions` em janela de `14` dias), `relationalSync.ts`, `deltaSyncEngine.ts`, `offlineOutbox.ts`, `offlineUnitPack.ts` (Background Fetch Wi-Fi via `public/sw.js`), `predictivePrefetch.ts`, `storage.ts` (incl. `fluentbridge_last_lang_v1`), `audioDb.ts` (compressão Gzip/Opus no IndexedDB).
  - `accessibility.ts`, `theme.ts`, `i18n.ts`, `telemetry.ts`, `appUpdater.ts`, `platform.ts`, `googleMeetClient.ts`, `calendarExport.ts` (Google Calendar + **Outlook Calendar**), `certificatePdf.ts`, `pedagogicalReportPdf.ts`, `searchWorkerClient.ts`.

### 2.4 Dados (`src/data/*`), Estilos (`src/styles/*`) & Web Workers (`src/workers/*`)
- **`src/data/*`:** `languages.ts`, `platformDefaults.ts`, `courseLoader.ts`, `curriculum/*` (`17` idiomas × `150` unidades + expansões), `specializedTracks/*` (`408` unidades nativas), `exams/*` (`100+` simulados), `tutorScenarios*` (`850` cenários), `grammar/*` (`3.200+` guias), `multiAccentDialogues.ts`, `podcastEpisodes.ts`, `interactiveVideos.ts`, `gradedReaders.ts`, `visualConcepts.ts` (`605` conceitos), `placement/*` (`680` questões CAT).
- **Pipeline curricular (`v19.1.0`):** `courseLoader.loadLanguageCourseData` executa, atrás das flags de `src/config/curriculumFlags.ts`, `planCurriculum` + `assignCanDoAndModules` (`src/utils/curriculum/curriculumPlanner.ts`, syllabus curado de EN em `src/data/curriculum/syllabus/syllabus.en.ts`), depois `enrichCourseCohesion` e por fim `buildVocabularyLedger` (`src/utils/curriculum/vocabLedger.ts`). O bundle expõe `modules`, `ledger` e `diagnostics` opcionais; `contentAudit.ts` audita os 17 idiomas via `npm run curriculum:audit` sem alterar o estado do aluno.
- **Motor de domínio & checkpoints (`v20.0.0` · F3–F4):** `src/utils/curriculum/masteryEngine.ts` puro (`scoreLesson`, `applyLessonMastery`, `masteryByConcept`, `SPEAKING_PASS`, `curriculumSchemaVersion`, migração `v0`, idempotência); `handleCompleteLesson` sem `+7`; `src/utils/curriculum/checkpointEngine.ts` (`buildModuleCheckpoint`, `CHECKPOINT_PASS`, `applyCheckpointResult`, `mergeCheckpointResults`); `CheckpointQuizView.tsx`; `mergePlatformStates` preserva maior `mastery`, checkpoint aprovado, `reviewed`, tombstones.
- **`src/styles/tokens.css`:** tokens semânticos unificados (`--fb-bg-canvas`, `--fb-bg-surface`, `--fb-text-primary`, `--fb-border`, `--fb-accent`, `--fb-focus-ring`, etc.) para **Light**, **Dark (`html.dark`)** e **High-Contrast AAA (`html.high-contrast`, razão `>= 7:1`)**.
- **`src/workers/searchIndex.worker.ts`:** indexação e busca assíncrona fora da main thread.

### 2.5 Cloudflare Edge Worker (`cloudflare-worker/routes/*` e `lib/*`)
- **`cloudflare-worker/worker.js`:** roteador principal (`Edge API v19.0.0`), injeção de `X-Correlation-Id`, rate limiting por IP/usuário, verificação JWT Supabase e Cron `0 6 * * *`.
- **Rotas (`cloudflare-worker/routes/`):**
  - `tts.js` + `lib/ttsVoices.js`: TTS neural em 3 camadas (Gemini 2.5 Native TTS → Deepgram Aura-2 → Google fallback) com cache R2 SHA-256.
  - `stt.js`: transcrição Whisper (`@cf/openai/whisper-large-v3-turbo` + `@cf/openai/whisper`) nos 17 idiomas. `/api/stt` `ok`, `text`, `words`, `segments`, `model`, `ok:false`, `turboError`, `fallbackError`, `hint`; **não `502` cego**; `@cf/openai/whisper` `audio` `number[]`; `transcribeAudioBlobDetailed`, `hasConfidence`, `STT sem confiança não pontua`, `setClipError`, `onError`, não substitui `targetSentence`.
  - `gemini.js`: proxy Gemini para Tutor IA (chat + SSE streaming), Writing Coach e avaliações.
  - `lti.js`: integração **LTI 1.3** (`/api/lti/jwks`, `/api/lti/launch`, `/api/lti/grade-passback`) para Canvas, Moodle e Google Classroom.
  - `certificates.js`: registro e validação pública de certificados (`/api/certificates/*`) com hash SHA-256.
  - `moderate.js`: moderação semântica assistida por IA (`/api/moderate`) para o fórum escolar.
  - `push.js`: **Web Push VAPID** (`/api/push/vapid-public-key`, `/api/push/subscribe`, `/api/push/send`) para aulas reagendadas, tarefas e lembretes `T-15m` com secrets `VAPID_PUBLIC_KEY`, `VAPID_PRIVATE_KEY` e `VAPID_SUBJECT` provisionados no Worker.
  - `pitrBackup.js`: backups incrementais **PITR criptografados em AES-256-GCM** (`/api/admin/pitr/list`, `/api/admin/pitr/snapshot`, `/api/admin/pitr/verify`) no R2 usando `PITR_ENCRYPTION_KEY`, combinado ao CLI `scripts/restore-pitr.mjs`.
  - `translate.js`: tradução bidirecional.
  - `youtubeStudy.js` & `youtube.js`: extração de legendas/oEmbed + análise pedagógica via Gemini.
  - `news.js` + `lib/newsCategories.js`: Jornal 2.0 (5 categorias, arquivo 14d no R2, geração diária automática).
  - `media.js`: listagem (`/api/media/list`) e streaming do R2 com **HTTP `206 Partial Content` (`Range`)**.
  - `googleMeet.js`: `/api/google-meet/{status,auth-url,callback,disconnect,create-event,update-event,delete-event,webhook}` com **Supabase JWT (`Authorization: Bearer <jwt>`) com precedência sobre o e-mail enviado pelo cliente** (modo `hybrid` padrão = clientes antigos continuam funcionando; `REQUIRE_SUPABASE_JWT=true` ativa modo estrito com HTTP `401`), escopo mínimo estrito **`calendar.events`** (sem chamadas a `oauth2/v3/userinfo` desde a `v22.0.3`), validação estrita de `state` HMAC-SHA256 antes da troca de código, `postMessage` restrito à origem allowlisted (sem `'*'` e sem expor `accessToken` quando persistido), retorno por deep link `com.fluentbridge.app://auth-callback?gcal=connected` no Android (**com fallback `intent://…;package=com.fluentbridge.app;end`** desde a `v19.0.5`), **persistência criptografada AES-256-GCM do `refresh_token` por usuário no R2** com **chave primária estável por `auth.users.id` (`calendar/oauth/user/<user.id>.enc.json`) + chave legada por e-mail (`calendar/oauth/<sha256(email)>.enc.json`) mantida para compatibilidade e migração transparente**, revogação automática via `revokeGoogleCalendarBeforeAccountDelete` na exclusão de conta LGPD, sanitização de `schools[].geminiApiKey` em `sanitizeStateForCloudSnapshot` (`cloudSync.ts`), auto-refresh silencioso de token e suporte a **`PATCH`/`DELETE` e webhook** de sincronização bidirecional.
  - `adminQuotas.js` + `lib/quotas.js`: `/api/admin/quotas` (cotas persistentes R2, bloqueios de rate limit, saúde RSS, uso R2, status booleano de segredos incluindo `supabaseServiceRoleKey` e `azureSpeechKey`, e **observabilidade preditiva de custos por tenant**).
  - `adminAuth.js`: `POST /api/admin/users/reset-password` (Worker `v22.6.0`, fail-closed via `requireAdminAuth`, rate limit `15/min`, cota diária `100/dia` no R2, proteção contra reset de contas em `ADMIN_EMAILS`). Suporta `mode: "email"` (chama `/auth/v1/recover` com allowlist estrita de `redirectTo` — funciona sem `SUPABASE_SERVICE_ROLE_KEY`) e `mode: "direct"` (usa `SUPABASE_SERVICE_ROLE_KEY` na Admin API `/auth/v1/admin/users` para atualizar ou criar o usuário no Supabase Auth; retorna `503 service_role_not_configured` se o segredo não estiver definido). Nunca registra senhas ou chaves.
    - **Configuração em produção:** definir `npx wrangler secret put SUPABASE_SERVICE_ROLE_KEY` dentro de `cloudflare-worker/` (chave `service_role` do projeto Supabase) para habilitar o modo direto; e garantir `https://fluentbridge.pages.dev/**` na lista **Redirect URLs** em *Supabase Dashboard → Authentication → URL Configuration* para o fluxo de recuperação por e-mail.
  - `billing.js`: estrutura `/api/billing/*` mantida com `billingEnabled: false`.
  - Endpoints inline em `worker.js`: `/api/health`, `/api/telemetry`, `/api/rum` (persistência de Web Vitals em `telemetry/rum.json` no R2 com cálculo `p50`/`p75`) e `/api/voice-session` (negociação de sessão de voz de baixa latência).
- **Secrets Provisionados no Worker (`fluentbridge-api`):** `GEMINI_API_KEY`, `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `GOOGLE_REFRESH_TOKEN`, `SUPABASE_JWT_SECRET`, `VAPID_PUBLIC_KEY`, `VAPID_PRIVATE_KEY`, `VAPID_SUBJECT` e `PITR_ENCRYPTION_KEY`.
- **Bibliotecas (`cloudflare-worker/lib/`):** `http.js` (CORS + `jsonResponse`), `quotas.js`, `newsCategories.js`, `ttsVoices.js`.

---

## 3. Modelo de Dados & Matriz RBAC (4 Níveis)

### 3.1 Entidades Principais (`src/types/learning.ts`)
- **`PlatformState`:** estado raiz contendo `schoolName`, `schools: SchoolTenant[]`, `teacherName`, `teacherAccessCode`, `currentUserId`, `classes: ClassGroup[]`, `users: UserProfile[]`, `customTopics`, `submissions`, `assignments`, `communityPosts`, `liveSessions`, `cloudConfig`, `billingConfig`, `auditLogs`, `customAssessments`, `assessmentAttempts`, `schoolNotices` e listas de tombstones (`deletedUserIds`, `deletedClassIds`, `deletedTopicIds`, `deletedLiveSessionIds`, etc.).
- **`SchoolTenant`:** `id`, `slug` (usado em `?escola=<slug>`), `name`, `inviteCode`, `ownerEmail`, `primaryColor`, `logoUrl`, `geminiApiKey` (chave IA própria da unidade), `coordinatorSignatureName`, `coordinatorTitle`, `status` (`active` | `suspended`), `createdAt`.
- **`UserProfile`:** `id`, `schoolId`, `name`, `teacherDisplayName`, `email`, `password` (hash `fbh1:`), `authProviders` (`['google' | 'password']`), `hasPasswordAuth`, `onboarding60sCompleted`, `highContrastMode`, `role` (`'student' | 'teacher'`), `isSchoolAdmin`, `isMasterAdmin`, `blocked`, `blockedReason`, `classId`, `assignedTeacherId`, `enrollmentType` (`'class' | 'vip' | 'independent'`), `activeLanguage`, `activeLanguageUpdatedAt`, `dialectByLanguage`, `xp`, `streakDays`, `completedTopicIds`, `vocab`, `mistakeBank`, `issuedCertificates`, `srsAlgorithm` (`'sm2' | 'fsrs'`), `recurringSchedule`, `fixedClassroom`.
- **`ClassGroup` & `LiveSession`:** `ClassGroup` inclui `recurringSchedule` e `fixedClassroom`; `LiveSession` inclui `rescheduledAt`, `rescheduleReason` e `previousScheduledAt`.

### 3.2 Supabase Schema Seções 15, 16 & 17 (`supabase_schema.sql` · Upgrade `v12.0.0 → v19.0.0`)
- **Seção 15 (`v12.0.0 → v17.0.0`):** adiciona novas colunas em `schools`, `profiles`, `certificates` e `live_sessions`; cria **`6` novas tabelas protegidas por RLS** (`school_notices`, `custom_assessments`, `assessment_attempts`, `certificate_verifications`, `lti_launches`, `school_invoices`); e atualiza `delete_my_account_data()` (LGPD).
- **Seção 16 (`v18.0.0`):** migração idempotente adicionando `profiles.recurring_schedule`, `profiles.fixed_classroom`, `classes.recurring_schedule`, `classes.fixed_classroom`, `live_sessions.rescheduled_at`, `live_sessions.reschedule_reason` e `live_sessions.previous_scheduled_at`.
- **Seção 17 (`v19.0.0`):** migração idempotente adicionando `live_sessions.{external_calendar_event_id,whiteboard_notes,attendance_durations,materialized_from_schedule}`, `profiles.{tutor_episodic_memory,web_push_enabled}`, **`3` novas tabelas protegidas por RLS** (`web_push_subscriptions`, `oral_proctoring_audits`, `pitr_backup_logs` — totalizando `29` tabelas e `70` políticas) e atualização LGPD de `delete_my_account_data()`.

### 3.3 Matriz RBAC em 4 Níveis

| Capacidade / Escopo | 1. Aluno (`student`) | 2. Professor (`teacher`) | 3. Coordenador (`isSchoolAdmin`) | 4. Admin Mestre (`isMasterAdmin`) |
| --- | :---: | :---: | :---: | :---: |
| Trilha, Tutor IA, Jornal 2.0, Simulados, Área do Aluno | ✅ | ✅ (modo preview) | ✅ | ✅ |
| Fila de Correções (`Abertas`/`Corrigidas`), Turmas, Heatmap CEFR, Boletim 1:1, Provas, Tópicos, Aulas ao Vivo | ❌ | ✅ (sua escola/turmas) | ✅ (toda sua escola) | ✅ (global) |
| Perfil Docente (nome de exibição, voz neural, própria senha) | ❌ | ✅ | ✅ | ✅ |
| Identidade da Escola, Assinatura no Diploma, Chave Gemini da Escola, Importação CSV, QR Code, Remanejamento em Lote, Mural, Boletim Mensal | ❌ | ❌ (bloqueado) | ✅ (isolado ao seu `schoolId`) | ✅ (qualquer escola) |
| Criar Escolas (com coordenador obrigatório), Códigos Docentes globais, Auditoria Worker/RUM, Cotas R2, Retenção Áudios, Backup JSON Global | ❌ | ❌ | ❌ | ✅ (`silaswf@gmail.com`) |

---

## 4. Arquitetura de Autenticação

1. **Google OAuth (Web & Capacitor):**
   - Na Web, `signInWithSupabaseGoogle()` inicia OAuth no Supabase Auth com retorno para a URL atual (preservando `?escola=<slug>` quando aplicável).
   - No Android (Capacitor), abre Chrome Custom Tabs (`@capacitor/browser`) com `redirectTo: com.fluentbridge.app://auth-callback`, capturado por `registerNativeOAuthListener()` (`@capacitor/app`).
2. **Recuperação de Senha:**
   - `requestPasswordReset(email)` dispara e-mail com redirect `?recovery=1`; ao retornar, `onAuthStateChange` detecta `PASSWORD_RECOVERY` e abre `PasswordRecoveryModal`, que chama `updateSupabaseUserPassword(newPassword)` e atualiza o hash local.
3. **Vinculação Automática Sem Perda de Progresso:**
   - Ao autenticar com Google usando o mesmo e-mail de uma conta local/nuvem existente, `useAuthSession` + `mergePlatformStates` localizam o perfil pelo e-mail normalizado, preservam `id`, `xp`, `completedTopicIds`, `vocab`, `submissions` e `issuedCertificates`, e adicionam `'google'` a `authProviders`.
   - Caso o usuário deseje entrar depois com e-mail/senha, `AccountSecurityCard` permite definir a senha diretamente (`hasPasswordAuth: true`).
4. **Google Meet OAuth 2.0 (`/api/google-meet/*`):**
   - Suporta **Modo A (Zero-Setup)** com geração imediata de evento Calendar/`.ics` e **Modo B (OAuth 2.0 1-clique)** usando `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` e `GOOGLE_REFRESH_TOKEN` armazenados como secrets no Cloudflare Worker.

---

## 5. Observabilidade, Segurança & Qualidade

- **Rastreamento Distribuído (`X-Correlation-Id`):** `observability.ts` gera e propaga o header `X-Correlation-Id` por sessão em todas as chamadas ao Worker; `worker.js` ecoa o header na resposta via `withCorrelationId()`.
- **Web Vitals RUM (`/api/rum`):** `initWebVitalsRum()` coleta `LCP`, `CLS`, `INP`, `FCP` e `TTFB` via `PerformanceObserver` e envia para `POST /api/rum`, persistido no R2 (`telemetry/rum.json`) e consultável em `p50`/`p75` no `WorkerAuditPanel`.
- **Sessão de Voz Real-Time (`/api/voice-session`):** negocia sessão de baixa latência para o `AITutor` com medição de RTT por turno e fallback automático offline/HTTP.
- **CSP Estrita sem `'unsafe-inline'` em `script-src` (`public/_headers`):**
  - `Content-Security-Policy: default-src 'self' https: data: blob:; script-src 'self' https:; ... object-src 'none'; base-uri 'self'; frame-ancestors 'self'; form-action 'self';`
  - Combinado com `X-Content-Type-Options: nosniff`, `X-Frame-Options: SAMEORIGIN`, `Strict-Transport-Security`, `Referrer-Policy` e `Permissions-Policy`.
- **Testes de Carga (`scripts/load-test-worker.mjs`):** script CLI concorrente para `/api/health`, `/api/tts` e `/api/news` reportando latências `p50`/`p95`/`p99`, taxa de cache hit (`X-TTS-Cache`, `CF-Cache-Status`) e respostas `429`.
- **Gates Automatizados & WCAG 2.2:**
  - `e2e/wcag-contrast.spec.ts`: gate contínuo **WCAG 2.2 AA/AAA** no CI (*Focus Not Obscured*, *Target Size Minimum `24×24px`*) em Light, Dark e High-Contrast.
  - `npm run lint:rls` (`scripts/check-rls-policies.mjs`): valida tabelas com RLS, políticas idempotentes, isolamento multi-tenant e `delete_my_account_data()`.
  - `npm run lint:headers` (`scripts/check-file-headers.mjs`): exige cabeçalho `@file` em 100% dos arquivos.
  - `secret-scan` (CI): bloqueia commits/builds com padrões de chaves privadas ou segredos expostos.

---

## 6. Build Multiplataforma, Identidade Visual (`v18.0.0`) & Pipeline CI/CD (`v19.0.0`)

| Plataforma | Stack / Ferramenta | Comando / Artefato |
| --- | --- | --- |
| **Web / PWA** | Vite 6 + `vite-plugin-pwa` (Workbox) + Web Push VAPID | `npm run build` (`300.26 kB` bundle principal, `0` chunks `> 500 kB`) → `dist/` · `npx wrangler pages deploy dist --project-name=fluentbridge --branch=main` (`public/sw.js`) |
| **Edge API** | Cloudflare Workers + Wrangler (`VAPID_*` + `PITR_ENCRYPTION_KEY`) | `cd cloudflare-worker && npx wrangler deploy` |
| **Windows Desktop** | Electron 34 + `electron-builder` (NSIS) | `npm run installer:build` → `FluentBridge-Setup-19.0.0.exe` (`electron/main.cjs` + `electron/preload.cjs`: **System Tray + Jump List + IPC `fb:notify`**) |
| **Android Mobile** | Capacitor 7 + Gradle (`android/build.gradle` com mirror Google Maven Central) + Keystore PKCS12 | `npm run cap:sync` + `.github/workflows/build-android-apk.yml` → `FluentBridge-v19.0.0.apk` (**App Links `public/.well-known/assetlinks.json` `/aula-fixa` + `FluentBridgeWidgetProvider.java` + `widget_fluentbridge.xml` + `fluentbridge_widget_info.xml` + `FluentBridgeSyncWorker.java` WorkManager 6h**) |
| **iOS (iPhone/iPad)** | Safari PWA (`$0/ano`) | `apple-mobile-web-app-capable` + `public/apple-touch-icon.png` (`180×180`) + HTTP `206 Range` (Apple App Store fora do roadmap) |

- **Pipeline Oficial de Ícones (`scripts/make-icons.mjs` · `v18.0.0`):**
  - **Arte-Mestre & OAuth:** `assets/branding/fluentbridge-icon-master.png` (`1024×1024`) e ícone exato `120×120` para Google OAuth Verification Center (`assets/branding/google-oauth-icon-120.png` e `public/icons/google-oauth-120.png`).
  - **Web / PWA / iOS:** `public/favicon.png`, `public/favicon.ico`, `public/apple-touch-icon.png` (`180×180`), `public/apple-touch-icon.svg`, `public/icons/icon-{120,180,192,512,maskable-512}.png`, `public/manifest.webmanifest` e `index.html`.
  - **Desktop & Android:** `build/icon.ico`, `build/icon.png` e mipmaps Capacitor (`mdpi` até `xxxhdpi` com adaptive background `#116DFF`).

**Pipeline GitHub Actions (`.github/workflows/build-android-apk.yml`):**
1. **`secret-scan`:** `npm run lint:headers` (`563` arquivos `@file`), `npm run lint:rls` (`29` tabelas, `70` políticas, `9` multi-tenant) e varredura preventiva de segredos.
2. **Qualidade & Testes:** `npx tsc --noEmit` (`0` erros), `npm test` (`54` arquivos / `265` testes Vitest) e `npm run test:e2e` (`63/63` testes Playwright + `@axe-core/playwright` WCAG 2.1/2.2).
3. **Build & Release:** geração do `.exe` (NSIS) e `.apk`/`.aab` assinados e publicação automática no repositório `silaswf/fluentbridge-releases` a cada tag `v*` (`billingEnabled: false`, 100% gratuito).

---

## `v22.2.1` — Hardening final: JWT/RBAC, Google, rotas, criptografia e compliance

### Correções de segurança

- **JWT/RBAC:** `cloudflare-worker/lib/auth.js` sempre chama `Supabase /auth/v1/user`; sem `jwtCache`. `app_metadata.role` somente; nunca `user_metadata`. Roles `admin`, `master_admin`, `superadmin`; `ADMIN_EMAILS` + `app_metadata.role`; nenhum `userEmail`; `401`, `403`, admin. `ADMIN_EMAILS=silaswf@gmail.com` explícito em `wrangler.jsonc`, sem `DEFAULT_ADMIN_EMAILS`, preservando administrador legítimo. `REQUIRE_SUPABASE_JWT=true`.
  - **Sessão frontend (`Unreleased`):** `getSupabaseAccessToken` tenta `client.auth.refreshSession()` com trava *single-flight* e coalesce curto (`2s`) quando `session.expires_at` está expirado/dentro de `60s` ou em `forceRefresh`; retorna `refreshed.data.session.access_token` (desde que diferente de `failedToken`), ou `null`. `src/utils/workerApiClient.ts` (`fetchWorkerWithAuth`) centraliza `Authorization: Bearer`, retry único pós-401, proteção contra loop/flood (cooldown pós-401 + `skipIfUnauthenticated` no prefetch de TTS) e tolerância a `auth_upstream_unavailable`/`auth_upstream_rate_limited`. No Worker, `cloudflare-worker/lib/auth.js` adiciona timeout `AbortController` (`6s`) e `authReason` seguro (fail-closed) mantendo `reason: 'auth_required'`, e `http.js` expõe `X-TTS-Fallback`, `X-TTS-Provider` e `X-TTS-Locale` via CORS. Banner `cloud-auth-reconnect-banner` em `App.tsx` alerta usuários em modo local/sessão expirada. Protected `/api/tts`, `/api/gemini-tutor`, `/api/stt`, `/api/translate`, `/api/youtube-study`, `/api/moderate`, `/api/voice-session` continuam exigindo Supabase JWT estrito; `RBAC`, `RLS`, rate/quota `429` e secrets intactos. Testes: `supabaseAuthSession.test.ts`, `workerApiClientAuth.test.ts`.
- **Tutor:** `src/utils/aiTutorEngine.ts` `callGeminiJson`, `callGeminiJsonStream`, fallback `/api/gemini-tutor`, `useCloudProxy=false`, `getSupabaseAccessToken`, Bearer `Authorization`, offline/demo, cloud key, local. Servidor `/api/gemini-tutor` strict + `/api/stt`, `/api/translate`, `/api/youtube-study`.
- **Google OAuth:** `state` HMAC + `iat`, `exp`, `n`, `u`, `id`, `o`, `p`; TTL `10min`; reject invalid + expired + replay. Replay `calendar/oauth-state/<sha256(nonce)>`, `onlyIf.etagDoesNotMatch="*"`, in-memory; `R2`.
- **Revogação:** `GOOGLE_REVOKE_URL`, `X-Goog-Channel-Token`, `res.ok`, `remoteRevocationOk`, `localCleared`, `migrate=false`, legacy + user keys, `deleteStoredUserOAuth`, `revokeGoogleCalendarBeforeAccountDelete`, `clearLocalGoogleKeys`, LGPD. Remote + local separados; no success sem `ok`.
- **Webhook:** `GOOGLE_WEBHOOK_TOKEN` optional; no secret invented; `safeEqualText`; validate + rate limit. Current production `GOOGLE_WEBHOOK_TOKEN` status **NÃO VERIFICADO**.
- **Rotas:** `/api/push`, `/api/moderate`, `/api/tts`, `/api/voice-session`, `/api/media`, `/api/telemetry`, `/api/rum`, `/api/admin`. See Changelog `v22.2.1`. Rate limits per IP/user + `checkPersistentDailyQuota`. `/api/media/list`, upload; streaming `206 Range`. `/api/tts` cached + auth + offline fallback. `/api/push/send` ownership + admin + scoped `dedupeKey`. `/api/voice-session` fallback. `/api/moderate` local + Gemini. Public intentional `/api/health`, `/api/news`, `/api/media/* GET`, `/api/push/vapid-public-key`, `/api/certificates`, `/api/billing`, `/api/lti`, `/api/google-meet/callback`, `/api/google-meet/webhook`, telemetry POST no-session sanitized.
- **Telemetria:** `sanitizeTelemetryText`, `sanitizeTelemetryRoute`, `boundedTelemetryString`, `server-side`, query + secrets + PII + route + caps + `RUM`.
- **`app_metadata`, `user_metadata`, `ADMIN_EMAILS`, `PITR_ENCRYPTION_KEY`, `PITR_ENCRYPTION_KEY_PREVIOUS`, `PITR_ENCRYPTION_KEY_VERSION`, `GOOGLE_CLIENT_SECRET`, `GOOGLE_CLIENT_ID`, `GOOGLE_REFRESH_TOKEN`, `VAPID`.**

### PITR/OAuth keyring + R2 reencrypt

- `cloudflare-worker/lib/r2Pagination.js` `listAllR2Objects` full `cursor` + `truncated`, `prefix`, `limit`, fail closed. PITR + OAuth `reencryptPitrSnapshots`, `reencryptStoredOAuthRecords`, `dryRun`, `scanned`, `failed`, `reencrypted`, `alreadyCurrent`, `currentKeyId`, `currentKeyVersion`, `keyId`, `keyVersion`, `usedPreviousKey`, `needsReencrypt`.
- **AES-256-GCM** PITR; **AES-GCM** OAuth; `PITR` + `calendar/oauth`; `pitr/`; `calendar/oauth/user/<auth.users.id>.enc.json`; legacy `calendar/oauth/<sha256(email)>.enc.json`; `calendar/oauth-state`. `PITR_ENCRYPTION_KEY_PREVIOUS`; `GOOGLE_CLIENT_SECRET` legacy for OAuth; key id + version preserved; `dryRun=true`; no `dryRun=false`; keys not rotated; no real R2 object changes.

### Procedimento futuro seguro de rotação (não executado nesta rodada)

1. Backup + restore tested; preserve `PITR_ENCRYPTION_KEY`, `PITR_ENCRYPTION_KEY_PREVIOUS`, `PITR_ENCRYPTION_KEY_VERSION`, `GOOGLE_CLIENT_SECRET`, `PITR_ENCRYPTION_KEY` current + previous securely; no keys in repo/logs/docs.
2. Freeze changes; inventory `pitr/` + `calendar/oauth/`; verify backups. Set `PITR_ENCRYPTION_KEY_PREVIOUS=<currently deployed key>`, `PITR_ENCRYPTION_KEY=<new key>`, increment `PITR_ENCRYPTION_KEY_VERSION`. Never mutate R2 directly.
3. **Dry run full coverage:** POST admin `/api/admin/pitr/reencrypt`, `/api/admin/oauth/reencrypt`, `/api/google-meet/reencrypt` `{ "dryRun": true }`. Confirm `scanned` = all pages incl `calendar/oauth-state` excluded + `.enc.json`, `failed=0`, `reencrypted`, `alreadyCurrent`, `keyId`, `keyVersion`, legacy `keyVersion` absent + `PITR_ENCRYPTION_KEY_PREVIOUS`, `GOOGLE_CLIENT_SECRET`. `reencrypted` in dryRun means **would reencrypt**.
4. Only separately authorized `{ "dryRun": false }`; no command in this round. Re-run `POST /api/admin/pitr/verify` + OAuth real tests + full `dryRun`.
5. Confirm `alreadyCurrent=scanned`, `reencrypted=0`, `failed=0` with `PITR_ENCRYPTION_KEY_PREVIOUS` still set; remove previous only after full verification + recovery test. Keep `PITR_ENCRYPTION_KEY` current; `keyId`,`keyVersion`.

### Google Compliance + pendências

**v22.0.3 `G01–G06`** + **v22.0.4** retained. `v22.2.1` adds hardening; **no** new Google scope, Google Workspace data, AI processing, external recipients, privacy/terms legal claims requiring change based on diff.
- **Google Limited Use**; `calendar.events`; no `oauth2/v3/userinfo`, `userinfo`, Gmail, Drive, Docs, Sheets, Classroom, Photos; no read/list calendar; no Google Workspace AI; `create`, `PATCH`, `DELETE`, Meet; `openid`, `email`, `profile`.
- **Google API Services User Data Policy**, Google Workspace policy; privacy `public/privacidade.html`, terms `public/termos.html`, app links, LGPD + account deletion + revocation + token cleanup + `schools[].geminiApiKey`, `cloudConfig.geminiApiKey`.
- **No claim final Google verification.** **NÃO VERIFICADO** Google Cloud Console + credentials + Google test account + real create/update/delete + Meet + revocation + exclusão + native/PWA/Electron/mobile; `GOOGLE_WEBHOOK_TOKEN`, `GOOGLE_REFRESH_TOKEN`, actual webhook registration + token, OAuth verification + restricted-scope `calendar.events`, CASA if required, domain + homepage + privacy/terms + icon + scope + redirect `https://fluentbridge-api.silaswf.workers.dev/api/google-meet/callback`, authorized origins.
- Production checks `CONFIRMED`, `NÃO VERIFICADO`, `INCONCLUSIVO`; no production Google changes in this round.

---

## `v22.2.0` — Simulados E2 (onda final de autoria) + reestruturação de bundle

- `scripts/exams-audit.mjs`: gate `--strict` reforçado com `textProfile.pendingExams === 0` e ausência de passagens `aboveMax`.
- `src/data/exams/examSpeakingTemplates.ts`: `SPEAKING_TEMPLATES` extraído de `examEnrichment` (bundle splitting); re-export uso em `buildSpeakingTask`.
- `src/data/exams/examRomanceSeeds.ts`: `ROMANCE_SEEDS` extraído de `examEnrichment`; `ExamSeedMap`/`McqSeed`/`SimEnrichmentSeed` compartilhados.
- `vite.config.ts` `manualChunks`: novo `exams-romance-seeds`, `exams-enrichment` reduzido; **0 chunks > 500 kB**; **0 avisos Rollup**.
- Conteúdo: **100% dos passagens de leitura dos 100 simulados nos 17 idiomas** dentro do `TEXT_PROFILE` por CEFR; baseline `~58k` palavras autorais; `0` pendentes; `0` `aboveMax`.
