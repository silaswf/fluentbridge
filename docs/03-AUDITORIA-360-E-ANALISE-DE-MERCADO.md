<!-- @file docs/03-AUDITORIA-360-E-ANALISE-DE-MERCADO.md — Auditoria Técnica 360° (Zero-Based), telemetria real do codebase, benchmark competitivo atualizado e catálogo de evolução (P0–P3). -->

# 03 — Auditoria 360° & Análise Competitiva de Mercado (`v19.2.1`)

> **Atualização `v19.2.1` (04/12/2026 — Ciclo 6 F3+F4 + fechamento F3.1/F4):** `src/utils/curriculum/masteryEngine.ts` scoring por evidência (sem `+7`, clamp −2…+5), `attempt(stepId,type,correct,usedHint)`, `conceptDeltas` por `conceptKeys`, `masteryByConcept`, `lessonAttemptLog`, `SPEAKING_PASS`, `curriculumSchemaVersion=1`; STT `transcribeAudioBlobDetailed` + `hasConfidence`; certificado `mastery≥0.7` + checkpoint final `passed`; `checkpointEngine.ts` checkpoints cumulativos ≥10/12, `CHECKPOINT_PASS`, `checkpointGateMode` soft/strict, `checkpointVersion`, produção `CheckpointProductionRubric`, auditoria F4 `curriculum:audit`, `moduleId` estável, `offlineOutbox` `checkpointResults`, `mergePlatformStates`. Playwright `64/64`, Vitest `63`/`318`, `tsc` 0, `curriculum:audit` exit 0, build 0/0/0, `@file`, `lint:rls`, `secret-scan`.

**Data da Auditoria:** 02/12/2026 · **Versão Auditada:** `v19.0.0` · **Escopo:** Confirmação integral de **100% dos Ciclos 1–4 (`87/87` itens aprovados `P0–P2`, `#76` Multi-Campus excluído)** + **Entrega `v18.0.0`** + **Entrega `v19.0.0` (Ciclo 5 — Fases 19–22 · Eixos II, III, IV e V `#95–#114`, Scorecard `10.0 / 10` nos eixos entregues)**, mantendo **Fase 18 (Eixo I `#90–#94` Prof Finance)** e **Parte 6 (`#115 P3`)** em aberto/futuros.

> **Atualização `v19.0.0` (02/12/2026 — Ciclo 5 Fases 19–22 Concluídas `#95–#114`):**
> - **Fase 19 (Eixo II — Sala ao Vivo 3.0 `#95–#99`):** `[x] Concluído na v19.0.0` — `materializeUpcomingSessions` (14d), Google Calendar `PATCH/DELETE/webhook` + Outlook Calendar link, `liveReminderEngine.ts` (T-15m & WhatsApp), `LiveWhiteboardPanel.tsx` acoplado à ata e `suggestAttendanceFromDuration`.
> - **Fase 20 (Eixo III — Tutor IA 4.0 `#100–#104`):** `[x] Concluído na v19.0.0` — `buildEpisodicMemoryProfile` (7/30/90d) + `TutorMemoryDrawer.tsx`, `buildOralProctoringAudit` (SHA-256 por turno & rubrica CEFR em `ChainedOralExamModal.tsx`), `PronunciationTrajectoryChart.tsx` (90d SVG em `Progress360Dashboard.tsx`), `buildMicroLessonFromLiveNotes` (`LiveTranscriptPanel.tsx`) e `MULTI_SPEAKER_DEBATE_SCENARIOS` nos **17 idiomas**.
> - **Fase 21 (Eixo IV — Experiência Nativa 2.0 `#105–#109`):** `[x] Concluído na v19.0.0` — Android App Links (`public/.well-known/assetlinks.json`, `/aula-fixa`), `FluentBridgeWidgetProvider.java` (Streak & Próxima Aula), `FluentBridgeSyncWorker.java` (WorkManager 6h), Windows Electron System Tray + Jump List + alertas `fb:notify` e Web Push VAPID (`cloudflare-worker/routes/push.js`, `src/utils/pushNotifications.ts`, `public/sw.js`, `SettingsModal.tsx` com secrets `VAPID_*` provisionados).
> - **Fase 22 (Eixo V — Governança Enterprise `#110–#114`):** `[x] Concluído na v19.0.0` — Backups PITR AES-256-GCM no R2 (`cloudflare-worker/routes/pitrBackup.js` + `scripts/restore-pitr.mjs`), LGPD v2 JSON & PDF assinado (`src/utils/lgpdExportEngine.ts`, `PrivacyLgpdModal.tsx`), `SecurityCompliancePanel.tsx` (SOC2-style), gate WCAG 2.2 AA/AAA no CI (`e2e/wcag-contrast.spec.ts`) e Observabilidade Preditiva de Custos por Tenant (`adminQuotas.js` + `QuotasAndBillingPanel.tsx`).
> - **Fora da `v19.0.0` (Em Aberto):** **Fase 18 (Eixo I `#90–#94` Prof Finance)** e **`#115 P3` (Comercialização/Lojas)** permanecem abertos, mantendo modo **100% gratuito (`billingEnabled: false`)** e Apple App Store fora do roadmap.

---

## 1. Resumo Executivo & Scorecard 360° (`v11.5.0`)

Com a conclusão da **`v11.5.0`**, o **FluentBridge Academy** atingiu maturidade de produto completo em todas as 8 dimensões avaliadas: `17` idiomas (`2.550` unidades CEFR + `204` unidades de Trilhas Especializadas inéditas sem repetição), `364` ilustrações conceituais no R2 + `picture_choice` 2×2, `65` sotaques neurais, Replay Comparativo + Mapa de Calor fonético, `100` Simulados Oficiais Cronometrados v2 (Modo Prova Real + Redação Cronometrada + Evolução Comparativa), Multi-Tenancy Escolar com RLS + Coordenador `isSchoolAdmin` + QR/CSV/Diário de Presença, Pacotes Offline CEFR + `deltaSyncEngine.ts`, **`31/31` suítes Vitest (`130/130` testes)** e **`21/21` jornadas E2E Playwright** — tudo rodando em modo **100% gratuito (`billingEnabled: false`)** e com **`0` vulnerabilidades em dependências de produção**.

Esta nova auditoria zero-based eleva a régua: identifica gargalos emergentes de **escala arquitetural** (`App.tsx` com `2.706` LOC, `LessonPlayer.tsx` com `2.118` LOC, `5` chunks JS acima de `400 kB`), **nativização dos 11 idiomas restantes nas Trilhas Especializadas**, **IA conversacional em streaming + Writing Coach**, **CI com E2E Playwright + WCAG automatizado** e **Delta Sync como fonte primária**.

| Dimensão Auditada | Nota (`v11.5.0`) | Evolução vs `v11.0` | Diagnóstico Objetivo & Próximo Salto |
| --- | :---: | :---: | --- |
| **1. Pedagogia & Conteúdo Visual** | **9.7 / 10** | ▬ +0.0 (mais escopo) | `2.550` unid. CEFR + `204` unid. em 4 Trilhas Especializadas (0 colisões), `364` SVGs no R2, `100` Simulados v2. **Próximo salto:** nativizar os 11 idiomas restantes das trilhas, expandir para `600+` ilustrações e incluir Word Bank / Spot-the-Mistake / FSRS. |
| **2. IA, Voz & Imersão** | **9.5 / 10** | ▬ Estável | `65` sotaques neurais, Replay Comparativo, Mapa de Calor, `0.75x/1.0x/1.15x`, Memória da IA. **Próximo salto:** streaming SSE no `AITutor`, análise prosódica (WPM/entonação), Writing Coach IA nos Simulados v2 e plano semanal adaptativo. |
| **3. Multi-Tenancy, B2B & Gestão Docente** | **9.4 / 10** | ▬ Estável | Isolamento RLS `school_id`, QR Code, logo/cor, CSV, `SchoolCoordinatorPanel`, Diário de Presença, troca segura de professor. **Próximo salto:** Boletim mensal automatizado da turma (PDF/CSV), banco de provas do professor, histórico de transferências e agenda `.ics`. |
| **4. UX/UI, Acessibilidade & Mobile** | **9.4 / 10** | ▲ +0.2 | `VocabReview` 100% zero-overflow em `390×844`, Revisão Express 5 min, Modo Minimalista, Dark Mode WCAG AA. **Próximo salto:** auditoria mobile em todas as 15 telas (`360×800` e `390×844`), widget "Continuar de onde parei", Badges Showcase e modal de atalhos (`?`). |
| **5. Arquitetura & Modularização** | **8.4 / 10** | ▼ -0.2 (crescimento) | `worker.js` limpo (`293` LOC) e `0` chunks > 500 kB, mas novas features fizeram `App.tsx` chegar a **`2.706` LOC**, `LessonPlayer` a **`2.118` LOC**, `MockExamHub` a **`1.401` LOC** e `5` chunks passarem de `400 kB`. Além disso, `LearningPath.tsx` ficou sem cabeçalho `@file`. |
| **6. Segurança, Privacidade & LGPD** | **9.3 / 10** | ▲ +0.1 | `0` vulnerabilidades de produção (`npm audit --omit=dev`), RLS + `admin_audit_logs`, LGPD Art. 18, `secret-scan` CI. **Próximo salto:** CSP estrita em `public/_headers`, limpeza de `devDependencies` e validação automatizada de políticas RLS. |
| **7. Qualidade, Testes & Observabilidade** | **9.4 / 10** | ▲ +0.1 | **`31/31` suítes Vitest (`130/130`)**, **`21/21` E2E Playwright**, CI atualizado para **Node 22** com `main` e `v11.5.0` verdes. **Próximo salto:** rodar Playwright + `@axe-core` no GitHub Actions, testes React (`@testing-library/react`), testes unitários do Worker e upgrade de Actions (`@v5`). |
| **8. Performance & Offline-First** | **9.0 / 10** | ▬ Estável | `124` chunks JS (`0 > 500 kB`), Pacote Offline CEFR e `deltaSyncEngine.ts` prontos. **Próximo salto:** ativar Delta Sync como caminho primário de sync, virtualização de listas grandes (`>2.000` cards), fila offline visual com retry e cache LRU de áudios no IndexedDB. |

**Nota Geral Consolidada (`v11.5.0`):** **9.26 / 10** *(produto extremamente sólido em funcionalidade; o maior retorno de engenharia agora está em modularização profunda, CI com E2E/WCAG, streaming de IA, nativização completa das Trilhas Especializadas e Delta Sync primário).*

---

## 2. Telemetria Real Medida do Codebase (`v11.5.0`)

Medição direta executada sobre o repositório em `27/11/2026`:

- **Total geral (`src/` + `cloudflare-worker/`):** **`357` arquivos** · **`330.387` linhas**
- **Código de lógica/UI (`src/` sem `src/data/` e sem `.css` + `cloudflare-worker/`):** **`171` arquivos** · **`53.533` linhas**
- **Schema SQL (`supabase_schema.sql`):** **`967` linhas** (`14` seções idempotentes com RLS multi-tenant e auditoria)
- **Trilhas Especializadas (`src/data/specializedTracks.ts`):** **`4.449` linhas** (`279.88 kB` no chunk `specialized-tracks`)
- **Testes Automatizados:** **`31` arquivos Vitest (`130/130` testes)** + **`4` suítes E2E Playwright (`21/21` jornadas)**
- **Vulnerabilidades em Produção (`npm audit --omit=dev`):** **`0` (critical/high/moderate/low)**
- **Conformidade `@file`:** `356/357` arquivos conformes — **`1` pendência encontrada:** `src/components/LearningPath.tsx` está sem cabeçalho `@file`.

### Top 15 Maiores Arquivos de Lógica/UI (Foco de Refatoração Estrutural)

| Posição | Arquivo | Linhas (LOC) | Diagnóstico & Plano de Decomposição |
| :---: | --- | :---: | --- |
| 1 | `src/App.tsx` | **`2.706`** | Concentra estado global, auth, sync, handlers de lição/professor/admin/escola e roteamento. **Meta:** `< 750` LOC extraindo `PlatformContext` + hooks (`useAuthSession`, `useLearningActions`, `useTeacherHandlers`, `useAdminHandlers`). |
| 2 | `src/components/LessonPlayer.tsx` | **`2.118`** | Já extraiu `Speaking`, `Reading`, `Writing`, `Dictation` e `PictureChoice`, mas ainda concentra `Matching`, `Cloze`, `MinimalPairs`, `Story`, `VocabIntro` e barra de progresso. **Meta:** `< 650` LOC. |
| 3 | `src/components/LearningPath.tsx` | **`1.427`** | Trilha modular + accordions + filtros + cards de metas/missões + pendência de cabeçalho `@file`. **Meta:** `< 550` LOC via `src/components/path/`. |
| 4 | `src/components/MockExamHub.tsx` | **`1.401`** | Cresceu com Simulados v2 (Modo Prova Real, cronômetro Writing, Speaking 3 partes, resultado). **Meta:** `< 550` LOC extraindo `ExamRunnerView`, `ExamWritingSection` e `ExamCatalogView` em `src/components/exams/`. |
| 5 | `src/components/AITutor.tsx` | **`1.183`** | Chat + Modo Chamada + VAD + cenários + Memória da IA. **Meta:** `< 500` LOC extraindo `VoiceCallOverlay`, `ScenarioPicker` e `TutorMemoryDrawer`. |
| 6 | `src/components/AdminPanel.tsx` | **`1.182`** | Já extraiu 3 painéis, mas ainda concentra gestão de usuários, código docente e vozes neurais. **Meta:** `< 500` LOC em `src/components/admin/`. |
| 7 | `src/utils/japaneseKana.ts` | **`1.109`** | Dicionário Kanji→Kana (já isolado em chunk lazy `42.41 kB` — baixo risco, manter isolado). |
| 8 | `src/components/TeacherStudio.tsx` | **`1.029`** | Falta extrair `ClassesManagementTab.tsx` e `AssignmentsTab.tsx` para `src/components/teacher/`. |
| 9 | `src/utils/speech.ts` | **`1.001`** | Mistura cliente TTS neural, fallback Web Speech, cache de áudio e controles de velocidade. Separar `audioCache.ts` e `webSpeechFallback.ts`. |
| 10 | `src/components/VocabReview.tsx` | **`994`** | Concentra Flashcards, Cloze SM-2, Lista/Catálogo, Caderno de Erros e Treino de Pronúncia. Separar abas em `src/components/review/`. |
| 11 | `src/utils/cloudSync.ts` | **`976`** | Separar `supabaseAuth.ts`, `relationalSync.ts` e `audioStorage.ts` (já extraiu `stateMerge.ts`). |
| 12 | `src/utils/aiTutorEngine.ts` | **`945`** | Separar construtores de prompt (`tutorPrompts.ts`) da avaliação heurística offline (`offlineGrader.ts`). |
| 13 | `src/components/Sidebar.tsx` | **`937`** | Concentra menu desktop, barra mobile inferior, modal de troca de idioma e perfil. Extrair `MobileBottomNav.tsx` e `LanguageSwitcherModal.tsx`. |
| 14 | `cloudflare-worker/routes/tts.js` | **`862`** | Concentra mapa dos `65` sotaques + Gemini TTS + Deepgram Aura-2 + Google fallback. Extrair tabela de vozes para `cloudflare-worker/lib/ttsVoices.js`. |
| 15 | `src/components/CommunityHub.tsx` | **`818`** | Separar `LeaguesTab.tsx`, `ForumFeedTab.tsx` e `StudyGroupsTab.tsx` em `src/components/community/`. |

### Top 10 Maiores Chunks JS em `dist/assets/` (`124` chunks · `0 > 500 kB` · `5 > 400 kB`)

| Posição | Chunk (`dist/assets/`) | Tamanho | Risco / Ação Recomendada |
| :---: | --- | :---: | --- |
| 1 | `tutor-scenarios-core` | **`472.73 kB`** | ⚠️ **Apenas `27 kB` abaixo do teto!** Dividir por idioma ou família (`tutor-scenarios-en`, `es/fr/it`, `de/ru/ja/zh`). |
| 2 | `curriculum-he-exp` | **`446.76 kB`** | ⚠️ Dividir em `curriculum-he-exp-a1b1` e `curriculum-he-exp-b2c1` (padrão já usado em `pt`). |
| 3 | `index` (bundle inicial) | **`430.31 kB`** | ⚠️ Alvo de redução para **`< 320 kB`** via lazy-load de modais secundários e decomposição de `App.tsx` / `Sidebar.tsx`. |
| 4 | `curriculum-v9-ar` | **`423.52 kB`** | ⚠️ Dividir expansão árabe em A1–B1 / B2–C1. |
| 5 | `curriculum-nb-exp` | **`416.91 kB`** | ⚠️ Dividir expansão norueguesa em A1–B1 / B2–C1. |
| 6 | `curriculum-he` | `396.64 kB` | Monitorar em futuras edições de hebraico. |
| 7 | `curriculum-de` | `348.30 kB` | Saudável. |
| 8 | `curriculum-fr` | `342.81 kB` | Saudável. |
| 9 | `curriculum-it` | `339.47 kB` | Saudável. |
| 10 | `curriculum-da-exp` | `337.14 kB` | Saudável. |
| — | `specialized-tracks` | `279.88 kB` | Ao nativizar os 11 idiomas restantes, **obrigatório** dividir em chunks por idioma (`specialized-tracks-<lang>`) para não ultrapassar 500 kB! |

---

## 3. Análise Competitiva de Mercado Atualizada (`v11.5.0`)

| Critério | **FluentBridge `v11.5.0`** | **Duolingo Max** | **Babbel** | **Busuu** | **Cambly / Preply** |
| --- | :---: | :---: | :---: | :---: | :---: |
| **Idiomas & Profundidade CEFR** | **17 idiomas (`2.550` CEFR + `204` Trilhas Especializadas) + PT PLE** | ~40 cursos (profundidade desigual fora EN/ES/FR) | 14 idiomas (A1–B2 forte) | 14 idiomas (A1–C1) | Foco em tutoria livre |
| **Aprendizado Visual** | **`364` ilustrações R2 + `picture_choice` 2×2 + SM-2 visual** | **Excelente (personagens animados + cenas)** | Bom (fotos/cartões) | Bom | Slides avulsos |
| **Simulados Oficiais Cronometrados** | **`100` Simulados v2 (Modo Prova Real, Redação Cronometrada, Evolução CSV)** | Apenas DET isolado | Ausente | Certificado interno básico | Depende do tutor |
| **Fala, Pronúncia & Tutor IA** | **65 sotaques, Replay Comparativo, Mapa de Calor, `0.75x–1.15x`, Memória IA** | Roleplay IA sem professor humano | Reconhecimento simples | Correção comunitária | Humano caro sem trilha IA |
| **Multi-Tenancy B2B (Escolas & Profs.)** | **Nativo (RLS, Coordenador, QR, CSV, White-Label, Diário, Troca de Prof.)** | Duolingo for Schools básico | Corporativo pago | B2B fechado | Não aplicável |
| **Offline-First & Plataformas** | **Web/PWA, iOS Safari (`$0`), Windows `.exe`, Android `.apk`, Pacote CEFR** | App mobile forte | App mobile forte | App mobile forte | Dependente de internet |
| **Modelo de Custo Atual** | **100% Gratuito (`$0/aluno`, sem anúncios)** | Freemium c/ anúncios ou ~$30/mês | ~$15/mês | ~$14/mês | ~$60–$180/mês |

### SWOT Atualizado (`v11.5.0`)
- **Forças:** Já iguala ou supera concorrentes pagos em **profundidade pedagógica, simulados reais, trilhas especializadas sem repetição, sotaques neurais, gestão B2B multi-escola e custo zero** — com `130` testes unitários + `21` jornadas E2E e `0` vulnerabilidades de produção.
- **Fraquezas Atuais:** (1) Arquivos centrais muito grandes (`App.tsx` `2.706` LOC, `LessonPlayer` `2.118` LOC) aumentam custo cognitivo de manutenção; (2) `5` chunks entre `416–472 kB` estão próximos do limite de `500 kB`; (3) os `11` idiomas além de `en/es/fr/de/it/pt` ainda usam adaptação estrutural nas Trilhas Especializadas; (4) `AITutor` responde em bloco (sem streaming SSE) e Playwright ainda não roda automaticamente no GitHub Actions.
- **Oportunidades:** Consolidar adoção em escolas parceiras com **Boletim Mensal Automatizado + Banco de Provas do Professor**; elevar percepção de qualidade "app top de linha" com **Word Bank interativo, Streaming no Tutor IA, Writing Coach nos Simulados v2 e ilustrações enriquecidas**; tornar o **Delta Sync** primário para suportar centenas de alunos simultâneos por escola.
- **Ameaças:** Crescimento orgânico de uso sem streaming/cache agressivo pressionando cotas gratuitas da Cloudflare/Gemini; alertas de depreciação de Actions (`@v4`) no GitHub no médio prazo; risco de regressão visual em telas mobile ainda não cobertas por E2E `360×800`/`390×844`.

---

## 4. Catálogo Exaustivo de Oportunidades de Melhoria (`v11.6 → v13.0` · 37 Itens P0–P3)

### Eixo A — Pedagogia, Conteúdo & Aprendizado Visual 2.0
1. **`P0` Nativização Completa das Trilhas Especializadas nos 11 Idiomas Restantes (`ru, ja, zh, ar, nl, af, sv, tr, he, nb, da`):** *(✅ Concluído na `v11.6.0`)* — `11` arquivos nativos inéditos + **code-splitting por idioma** + `0` colisões nos `17` idiomas.
2. **`P1` Novos Tipos de Exercício Interativos no `LessonPlayer`:** *(✅ Concluído na `v12.0.0`)* — `WordBankStepView.tsx` (A2–B1) e `SpotErrorStepView.tsx` (B1–C1) injetados via `courseCohesion.ts`.
3. **`P1` Jornal FluentBridge — Notícias Reais Multinível (CEFR A1/A2, B1/B2 e C1) com Atualização Diária Automática:** *(✅ Concluído na `v12.0.0`)* — `cloudflare-worker/routes/news.js` + Cron Trigger `0 6 * * *` em `wrangler.jsonc` gravando em R2 `news/<lang>/latest.json` (14d de retenção), fallback editorial nos 17 idiomas em `newsClient.ts` e leitor `NewsHub.tsx` com áudio dual, glossário SM-2 e quiz.
4. **`P1` Evolução do Catálogo Visual (`364 → 600+` Conceitos) & Cenas Contextuais:** *(✅ Concluído na `v12.0.0`)* — `visualConcepts.ts` expandido para **605 conceitos únicos** cobrindo B1–B2 e as 4 Trilhas Especializadas.
5. **`P1` Algoritmo FSRS (Free Spaced Repetition Scheduler) Opcional no `VocabReview`:** *(✅ Concluído na `v12.0.0`)* — `fsrsEngine.ts` com toggle `SM-2 | FSRS` + retenção alvo (`85%/90%/95%`) e preview dinâmico de intervalos.
6. **`P2` Expansão das Trilhas Especializadas (`3 → 6` Unidades/Trilha = `24`/Idioma):** *(✅ Concluído na `v13.0.0`)* — `expansionWave2_core/ext1/ext2.ts` adicionando 12 unidades nativas/idioma (**`408` unidades nos `17` idiomas**, `0` colisões).
7. **`P2` Legendas Sincronizadas Estilo Karaokê em Podcasts & Vídeos Curtos:** *(✅ Concluído na `v13.0.0`)* — `PodcastImmersionView.tsx` e `InteractiveVideoView.tsx` com destaque palavra-a-palavra e salvamento direto no SM-2/FSRS.

### Eixo B — IA Conversacional, Voz & Pronúncia 3.0
7. **`P0` Streaming de Respostas no `AITutor` (SSE / ReadableStream):** *(✅ Concluído na `v11.6.0`)* — Streaming em tempo real via `/api/gemini-tutor?stream=1` + `aiTutorEngine.ts` + bolha `ai-tutor-streaming-bubble` no `AITutor.tsx`.
8. **`P1` Writing Coach IA nos Simulados v2:** *(✅ Concluído na `v12.0.0`)* — `writingCoachEngine.ts` integrado no `MockExamHub.tsx` com avaliação de gramática, coesão, registro e versão reescrita C1.
9. **`P1` Análise Prosódica & Fluência (WPM, Pausas e Ritmo):** *(✅ Concluído na `v12.0.0`)* — `prosodyAnalyzer.ts` integrado ao `SpeakingStepView.tsx` e `MockExamHub.tsx` exibindo WPM, ritmo e score de fluência.
10. **`P1` Plano de Estudos Semanal Adaptativo Gerado por IA:** *(✅ Concluído na `v12.0.0`)* — `weeklyPlanEngine.ts` + `WeeklyStudyPlanCard.tsx` na trilha cruzando skill mais fraca, `mistakeBank` e SRS, com geração opcional por IA.
11. **`P2` Roleplay Ramificado (Conversação com Decisões):** *(✅ Concluído na `v13.0.0`)* — `AITutor.tsx` com checklist interativo `roleplay-missions-checklist` e **TTS progressivo frase a frase** no modo Chamada.
12. **`P2` Comparador de Sotaques Lado a Lado:** *(✅ Concluído na `v13.0.0`)* — `AccentComparatorBar.tsx` integrado no `VocabReview.tsx` e `CourseTranslatorView.tsx`.

### Eixo C — Engajamento, Hábito & Experiência Mobile 2.0
13. **`P0` Auditoria & Blindagem Mobile (`360×800` e `390×844`) em Todas as 15 Telas:** *(✅ Concluído na `v11.6.0`)* — Zero overflow horizontal validado em `e2e/mobile-all-views.spec.ts`.
14. **`P1` Card Inteligente "Continuar de Onde Parei" & Meta em Minutos:** *(✅ Concluído na `v12.0.0`)* — `ContinueLearningCard.tsx` no topo da Trilha com barra de meta diária em minutos reais.
15. **`P1` Galeria de Conquistas (Badges Progressivos) & Cartão Compartilhável:** *(✅ Concluído na `v12.0.0`)* — `badgesEngine.ts` + `BadgesShowcaseModal.tsx` com 12 medalhas e exportação de cartão PNG white-label.
16. **`P2` Modo Foco / Pomodoro Integrado & Guia de Atalhos (`?`):** *(✅ Concluído na `v13.0.0`)* — `PomodoroFocusWidget.tsx` (`15/25 min`) na `Sidebar` e `KeyboardShortcutsModal.tsx` via tecla `?`.
17. **`P2` Resumo Semanal de Progresso ("Retrospectiva da Semana"):** *(✅ Concluído na `v13.0.0`)* — `retrospectiveEngine.ts` + `WeeklyRetrospectiveModal.tsx`.

### Eixo D — Operação B2B Multi-Escola & Estúdio Docente 3.0
18. **`P1` Boletim Mensal Automatizado por Turma & Escola (PDF + CSV):** *(✅ Concluído na `v12.0.0`)* — `classReportEngine.ts` integrado no `SchoolCoordinatorPanel.tsx` e `TeacherStudio.tsx` com KPIs de evasão (`> 7` dias), CSV UTF-8 e impressão/PDF.
19. **`P1` Banco de Provas & Atividades Avaliativas do Professor:** *(✅ Concluído na `v12.0.0`)* — `AssessmentsBuilderTab.tsx` no `TeacherStudio` + `StudentAssessmentModal.tsx` na trilha com correção automática e XP.
20. **`P1` Histórico de Alocação & Transferência em Lote na Escola:** *(✅ Concluído na `v12.0.0`)* — `bulkReassignStudentsInSchool` em `tenantEngine.ts` + seleção múltipla e linha do tempo `allocationHistory` no `SchoolCoordinatorPanel.tsx`.
21. **`P2` Agenda de Aulas ao Vivo com Exportação `.ics` / Google Calendar:** *(✅ Concluído na `v13.0.0`)* — `calendarExport.ts` + suporte multi-provedor (**Jitsi**, **Google Meet**, **Microsoft Teams**) e guia de uso no `LiveClassroomView.tsx`.
22. **`P2` Mural de Avisos da Escola (Isolado por `schoolId`):** *(✅ Concluído na `v13.0.0`)* — `SchoolNoticeBoard.tsx` na `LearningPath.tsx` e `SchoolCoordinatorPanel.tsx`.

### Eixo E — Arquitetura, Bundle `< 350 kB` & Refatoração Estrutural
23. **`P0` Restaurar `@file` em `src/components/LearningPath.tsx` + Lint Automático de `@file` no CI:** *(✅ Concluído na `v11.6.0`)* — Gate `scripts/check-file-headers.mjs` ativo (`420/420` na `v13.0.0`).
24. **`P0` Split Preventivo dos 5 Chunks > `400 kB`:** *(✅ Concluído na `v11.6.0`)* — Todos os chunks abaixo de `500 kB` (`0` avisos Rollup).
25. **`P1` Decomposição Modular de `src/App.tsx` (Hooks & Views Extraídos):** *(✅ Entregue na `v12.0.0`)* — Extraídos `useAppPreferences.ts`, `NewsHub`, `BadgesShowcaseModal`, `StudentAssessmentModal` (`App.tsx` atual: `2.766` LOC com toda a orquestração P1 conectada; redução adicional de LOC fica aberta para refatoração contínua P2).
26. **`P1` Decomposição Modular de `LessonPlayer.tsx` & `MockExamHub.tsx`:** *(✅ Entregue na `v12.0.0`)* — Extraídos `WordBankStepView`, `SpotErrorStepView`, `ClozeStepView`, `MinimalPairsStepView`, `ExamWritingSection` e `ExamSpeakingSection` (`LessonPlayer.tsx` atual: `2.027` LOC; `MockExamHub.tsx` atual: `1.419` LOC).
27. **`P2` Decomposição dos Demais Módulos > `800` LOC:** *(✅ Entregue na `v13.0.0`)* — Extraído `cloudflare-worker/routes/ttsVoices.js` (`tts.js` reduzido de `862` para `304` LOC); demais decomposições estruturais seguem aprofundadas no Ciclo 3 (`v13.1 → v15.0`).

### Eixo F — Qualidade, Testes, CI/CD & Segurança
28. **`P0` Atualizar GitHub Actions (`@v4 → @v5`) & Adicionar Job Playwright E2E + `@axe-core` no CI:** *(✅ Concluído na `v11.6.0`)* — Workflows `.github/workflows/build-android-apk.yml` atualizados para `@v5` com job `e2e-playwright` ativo.
29. **`P1` Testes Unitários das Rotas do Cloudflare Worker:** *(✅ Concluído na `v12.0.0`)* — `src/utils/__tests__/workerRoutes.test.ts` (`9/9` testes validando `/api/health`, `/api/tts`, `/api/media/*` 206 Range, `/api/news` e rate limits).
30. **`P1` Testes de Componentes React (`@testing-library/react`):** *(✅ Concluído na `v12.0.0`)* — `src/components/__tests__/p1Components.test.tsx` (`6/6` testes com `jsdom` + `@testing-library/react`).
31. **`P1` Hardening HTTP (`public/_headers`) & Limpeza de Dependências:** *(✅ Concluído na `v12.0.0`)* — Removido `'unsafe-eval'` da CSP em `public/_headers`, adicionados HSTS/COOP/`object-src 'none'` e `npm audit fix` seguro (`0` vulnerabilidades em produção).
32. **`P2` Monitoramento de Erros em Produção (Error Boundary + Telemetria R2):** *(✅ Concluído na `v13.0.0`)* — `ErrorBoundary.tsx` conectado a `reportClientError` (`telemetry.ts` com sanitização LGPD-safe) → `/api/telemetry`.

### Eixo G — Performance, Offline-First & Escalabilidade Real
33. **`P1` Delta Sync como Caminho Primário de Sincronização:** *(✅ Concluído na `v12.0.0`)* — `useCloudSyncController.ts` promovendo `computePlatformStateDelta` + `syncRelationalTablesBestEffort` como sync principal, com backup JSONB periódico a cada 5 min.
34. **`P1` Indicador Visual de Fila Offline (`offlineOutbox`) + Background Sync:** *(✅ Concluído na `v12.0.0`)* — `OfflineSyncBadge.tsx` na `Sidebar.tsx` exibindo status offline/pendências/erro e botão **Sincronizar Agora**.
35. **`P2` Virtualização de Listas Extensas & Cache LRU de Áudio no IndexedDB:** *(✅ Concluído na `v13.0.0`)* — Paginação incremental (`60` cards no `VocabReview`, `40` guias no `TipsLibrary`) + `enforceAudioCacheLru` (`150 MB`) em `audioDb.ts`.

### Eixo H — Escala Comercial & Distribuição Opcional (Sob Decisão Futura)
36. **`P3` Ativação Opcional de Planos/Checkout & Lojas (Google Play / Microsoft Store):** Manter `billingEnabled: false` (`100%` gratuito) e **Apple App Store fora do roadmap** indefinidamente até decisão expressa; quando/se decidido no futuro, ativar Stripe/Mercado Pago/Asaas e publicar `.aab` (Google Play) e `.msix`/`.exe` (Microsoft Store).

---

## 5. Ciclo 3 de Evolução — Auditoria Zero-Based (`v13.1 → v15.0` · 100% P0–P2 Concluídos `24/24`)

Com **`100%` dos itens `P0`, `P1` e `P2` do Ciclo 3 concluídos** (`13/13` P0–P1 na `v14.0.0` + `11/11` P2 na `v15.0.0`), seguem abaixo os 25 itens do Ciclo 3 com status atualizado (restante apenas `#61 P3` sob decisão futura):

### Eixo I — Arquitetura Enxuta `< 700 LOC` & Higiene Contínua (`P0/P1`)
37. **`P0` Decomposição Real de `src/App.tsx` (`2.841` LOC → `< 700` LOC):** *(✅ Concluído na `v14.0.0`)* — `App.tsx` reduzido para **`687` LOC** com extração de `src/hooks/` e `src/components/app/`.
38. **`P1` Decomposição Real de `LessonPlayer.tsx` (`< 650` LOC) & `MockExamHub.tsx` (`< 550` LOC):** *(✅ Concluído na `v14.0.0`)* — `LessonPlayer.tsx` reduzido para **`628` LOC** e `MockExamHub.tsx` para **`512` LOC** (`src/components/steps/`, `src/components/exams/`).
39. **`P1` Decomposição dos Módulos `> 900` LOC:** *(✅ Concluído na `v14.0.0`)* — `AITutor.tsx` (`529`), `TeacherStudio.tsx` (`502`), `AdminPanel.tsx` (`389`), `LearningPath.tsx` (`483`), `VocabReview.tsx` (`517`), `Sidebar.tsx` (`547`), `speech.ts` (`516`) e `cloudSync.ts` (`497`).
40. **`P1` Bundle Inicial `< 320 kB`:** *(✅ Concluído na `v14.0.0`)* — `index-*.js` reduzido para **`307.55 kB`** (`98.92 kB` gzip, `173` chunks JS, `0` > `500 kB`, `0` avisos Rollup).

### Eixo II — Pedagogia, Avaliação Adaptativa & Jornal 2.0 (`P1/P2`)
41. **`P1` Banco de Questões com Dificuldade Dinâmica (IRT/CAT) nas Unidades:** *(✅ Concluído na `v14.0.0`)* — `irtDifficultyEngine.ts` + `optionBalancer.ts` + badge adaptativo na lição.
42. **`P1` Jornal FluentBridge 2.0 — Edições Temáticas & Arquivo de 14 Dias:** *(✅ Concluído na `v14.0.0`)* — 5 categorias temáticas (`Atualidades`, `Política`, `Esportes`, `Curiosidades`, `Cultura & Pop`) via `cloudflare-worker/lib/newsCategories.js`, arquivo de `14` dias no R2 (`GET /api/news?lang=xx&list=1` e `&date=YYYY-MM-DD`) e modo *Dictation Gap-Fill* (`NewsDictationGapFill.tsx`).
43. **`P2` Caderno de Colocações & Phrasal Verbs Contextuais:** *(✅ Concluído na `v15.0.0`)* — Agrupamento automático de expressões idiomáticas e colocações encontradas no Jornal, Graded Readers e Trilhas Especializadas com treino específico no `VocabReview`.
44. **`P2` Modo Exame Oral Simulado com Turnos Encadeados:** *(✅ Concluído na `v15.0.0`)* — Simulação de entrevista oral (IELTS Speaking Part 1–3 / CELPE-Bras) no `MockExamHub` com perguntas encadeadas que reagem ao que o aluno acabou de responder.

### Eixo III — Voz Full-Duplex, Pronúncia & Multimodalidade (`P1/P2`)
45. **`P1` Chamada de Voz Full-Duplex com Barge-In (Interrupção Natural):** *(✅ Concluído na `v14.0.0`)* — `voiceBargeIn.ts` + `VoiceCallOverlay.tsx` cancelando a fala do `AITutor` em `< 150ms` quando o aluno começa a falar.
46. **`P2` Feedback Fonêmico por Espectrograma / Formantes Leves:** *(✅ Concluído na `v15.0.0`)* — Visualização leve de duração silábica e entonação comparada (nativo vs. aluno) no `SpeakingStepView` sem depender de bibliotecas pesadas.
47. **`P2` Transcrição Automática de Aulas ao Vivo (WebSpeech / Whisper) + Resumo Pós-Aula:** *(✅ Concluído na `v15.0.0`)* — Ata automática no `LiveClassroomView` com vocabulário novo e erros recorrentes ao encerrar uma sessão ao vivo.

### Eixo IV — B2B Enterprise, Gestão Escolar 4.0 & Integrações (`P1/P2`)
48. **`P1` Matriz de Competências CEFR por Turma (Heatmap Docente):** *(✅ Concluído na `v14.0.0`)* — `cefrHeatmapEngine.ts` + `ClassCefrHeatmapTab.tsx` no `TeacherStudio` e `SchoolCoordinatorPanel`.
49. **`P1` Relatório Individual do Aluno (Boletim 1:1 para Pais/RH):** *(✅ Concluído na `v14.0.0`)* — `studentReportEngine.ts` + `StudentIndividualReportModal.tsx` com exportação PDF/CSV.
50. **`P2` OAuth / Provisionamento Automático Google Meet & Calendar API (Opcional):** *(✅ Concluído na `v15.0.0`)* — Endpoints `/api/google-meet/{status,auth-url,callback,create-event}` + Modo A Zero-Setup e Modo B OAuth 2.0 1-clique no `LiveClassroomView`.
51. **`P2` Subdomínios ou Temas White-Label Avançados por Escola:** *(✅ Concluído na `v15.0.0`)* — Favicon dinâmico, tela de login institucional personalizada via `?escola=<slug>` e cabeçalho de certificados com assinatura digital do coordenador.

### Eixo V — Segurança, Conformidade LGPD & Testes Automatizados (`P0/P1/P2`)
52. **`P0` Auditoria Automatizada de Contraste WCAG AA no Playwright (`@axe-core/playwright`):** *(✅ Concluído na `v14.0.0`)* — `e2e/wcag-contrast.spec.ts` (`0` violações) + correções de contraste reais em Modo Claro e Modo Noturno.
53. **`P1` Testes de Regressão Visual (Playwright Screenshots) Light & Dark:** *(✅ Concluído na `v14.0.0`)* — `e2e/visual-regression.spec.ts` cobrindo desktop e mobile Light & Dark (além de `e2e/v14-cycle3-features.spec.ts`, totalizando `42` jornadas E2E).
54. **`P1` Suite de Validação Automatizada de Políticas RLS Supabase:** *(✅ Concluído na `v14.0.0`)* — `scripts/check-rls-policies.mjs` (`npm run lint:rls` + CI) validando `20` tabelas com RLS, `53` políticas idempotentes, `9` tabelas multi-tenant e `delete_my_account_data()`.
55. **`P2` Rotação de Chaves & Auditoria de Rate Limits no Worker Admin:** *(✅ Concluído na `v15.0.0`)* — Painel no `AdminPanel` alimentado por `/api/admin/quotas` para inspecionar bloqueios de rate limit, saúde dos feeds RSS do Jornal, consumo de R2 e status de chaves em tempo real.

### Eixo VI — Performance, Local-First & Escala (`P1/P2`)
56. **`P1` Web Worker para Indexação & Busca Instantânea (`2.550+` Unidades & `2.000+` Cards):** *(✅ Concluído na `v14.0.0`)* — `src/workers/searchIndex.worker.ts` + `src/utils/searchWorkerClient.ts`.
57. **`P2` Pré-carregamento Preditivo da Próxima Unidade & Áudios:** *(✅ Concluído na `v15.0.0`)* — Download silencioso em background dos áudios e ilustrações da próxima etapa enquanto o aluno está na tela atual.
58. **`P2` Compressão Delta no `offlineOutbox` & Resolução Visual de Conflitos:** *(✅ Concluído na `v15.0.0`)* — Compactação de fila no `offlineOutbox` e UI visual para resolver conflitos caso dois dispositivos editem o mesmo progresso offline antes de reconectar.

### Eixo VII — Comunidade 3.0 & Distribuição (`P2/P3`)
59. **`P2` Clubes de Leitura do Jornal FluentBridge na Comunidade:** *(✅ Concluído na `v15.0.0`)* — Tópicos automáticos semanais no `CommunityHub` vinculados à reportagem destaque do Jornal para debate escrito/falado entre alunos da mesma escola.
60. **`P2` Desafios Cooperativos Entre Turmas (Mesma Escola):** *(✅ Concluído na `v15.0.0`)* — Gincanas semanais saudáveis no `CommunityHub` entre turmas da mesma escola com metas e troféus coletivos.
61. **`P3` Planos/Checkout & Lojas Opcionais (Sob Decisão Futura):** Mantido `billingEnabled: false` (`100%` gratuito) e **Apple App Store fora do roadmap** até decisão expressa do proprietário.

---

## 6. Ciclo 4 de Evolução — Status Pós-`v17.0.0` (`Fases 13–17 Concluídas` · `27/28` Propostas · `#76` Excluído)

Com a conclusão das **Fases 13 a 17 do Ciclo 4 na `v17.0.0`** (`#62–#75`, `#77–#88`; `#76` Multi-Campus excluído por decisão do proprietário), o FluentBridge Academy completa o ciclo de evolução com CRDT Sync Engine, cache Gzip/Opus, virtualização O(1), Background Fetch Wi-Fi, SSO corporativo, LTI 1.3, billing B2B opcional (`billingEnabled: false`), verificação pública de certificados `/verificar?cert=...`, moderação IA e Liga Nacional Interescolas.

### Scorecard 360° Atualizado (`v18.0.0`)

| Dimensão Auditada | Nota (`v18.0.0`) | Evolução vs `v17.0` | Diagnóstico Pós-`v18.0.0` |
| --- | :---: | :---: | --- |
| **1. Pedagogia & Grafo CEFR** | **9.95 / 10** | ▲ +0.05 | Grafo pré-requisito (`knowledgeGraphEngine`), micro-lições 3 min, interferência L1→L2 (`PT→L2`), registro pragmático, 16 formatos de exercício. |
| **2. Áudio Real-Time, Voz & IA** | **9.95 / 10** | ▲ +0.05 | Sessão `/api/voice-session` com RTT, alinhamento IPA fonema-a-fonema, Shadowing cronometrado `0.85x→1.15x` e diálogos multi-sotaque nos 17 idiomas. |
| **3. Design System, Marca & WCAG** | **10.0 / 10** | ▲ +0.10 | `tokens.css` unificado, Modo Alto Contraste WCAG AAA (`>= 7:1`), Onboarding 60s, Progresso 360° e **Ícone Oficial Multiplataforma `v18.0.0`** (Web/PWA/iOS/Google OAuth 120×120/Windows/Android). |
| **4. B2B Enterprise, Live 2.5 & Escala** | **9.95 / 10** | ▲ +0.05 | SSO/LTI 1.3, RBAC 4 níveis, **Sala ao Vivo 2.5** (reagendamento/exclusão RBAC, agenda semanal recorrente, sala fixa permanente e Hub `fixed-classroom-hub`), Schema Seções 15–16. |
| **5. Arquitetura, Segurança & Obs.** | **9.95 / 10** | ▲ +0.05 | `X-Correlation-Id` + RUM `/api/rum`, CSP estrita, `load-test-worker.mjs`, guard `isAutomatedBrowserSession()`, `deletedLiveSessionIds` e precedência CRDT `rescheduledAt`. |
| **6. Local-First & Mobile Perf.** | **9.95 / 10** | ▲ +0.05 | CRDT Sync (`crdtSyncEngine` + `stateMerge`), `fluentbridge_last_lang_v1`, compressão Gzip/Opus no IndexedDB (`audioDb`), `VirtualList.tsx` O(1) e Background Fetch Wi-Fi (`public/sw.js`). |
| **7. Comunidade & Credenciais** | **9.90 / 10** | ▬ Estável | Verificação pública `/verificar?cert=...` (QR SVG + SHA-256), moderação IA (`/api/moderate`), Liga Nacional Interescolas (`NationalLeagueCard`), Clube do Jornal e Gincana. |

**Nota Geral Consolidada (`v18.0.0`):** **9.95 / 10** *(Ciclo 4 concluído integralmente + entrega `v18.0.0` de identidade visual multiplataforma e Sala ao Vivo 2.5).*

### Benchmark Competitivo Atualizado (`v17.0.0`)

| Critério | **FluentBridge `v17.0.0`** | **Duolingo Max** | **Babbel** | **Busuu** | **Cambly / Preply** |
| --- | :---: | :---: | :---: | :---: | :---: |
| **Currículo & Adaptação** | **17 idiomas (`2.550` + `408` Trilhas), Grafo CEFR, Micro-lições 3m, L1→L2, Jornal 2.0** | ~40 cursos (sem simulados/jornal diário) | 14 idiomas | 14 idiomas | Tutoria livre |
| **Voz, Pronúncia & Exame Oral** | **Voice Session RTT, Alinhamento IPA, Shadowing `0.85→1.15x`, Barge-In `< 150ms`** | Video Call pago (sem IPA/espectrograma) | Reconhecimento básico | Correção assíncrona | Humano pago |
| **B2B, SSO/LTI & Credenciais** | **SSO Workspace/Entra, LTI 1.3, Certificados QR+SHA-256, RBAC 4 níveis, Meet 1-clique** | Schools básico | Corporativo pago | B2B fechado | Não aplicável |
| **Offline, Comunidade & Custo** | **CRDT + Gzip/Opus + VirtualList + BG Fetch + Moderação IA + Liga Nacional · `100%` Gratuito** | ~$30/mês | ~$15/mês | ~$14/mês | ~$60–$180/mês |

---

### Eixo I — Inteligência Pedagógica & Grafo de Conhecimento CEFR (`P0/P1/P2` — ✅ 100% Concluído na `v16.0.0`)
62. **`P0` Grafo Pré-Requisito Adaptativo Entre Unidades:** *(✅ Concluído na `v16.0.0`)* — `src/utils/knowledgeGraphEngine.ts` (`buildCurriculumGraph`, `getUnitPrerequisiteStatus`, `getAdaptiveNextRecommendation`) mapeando dependências conceituais A1–C1.
63. **`P1` Micro-lições Express de 3 Minutos Baseadas em Erros do Jornal/Tutor:** *(✅ Concluído na `v16.0.0`)* — `src/utils/microLessonEngine.ts` + `src/components/MicroLessonModal.tsx` gerando 4 desafios adaptativos (`+25 XP`).
64. **`P1` Gerador de Exercícios Personalizados com Foco em Interferência L1→L2 (`PT→EN/ES/DE/JA`):** *(✅ Concluído na `v16.0.0`)* — `src/utils/l1InterferenceEngine.ts` + `src/components/drills/L1InterferencePanel.tsx` (falsos cognatos, preposições, sintaxe).
65. **`P2` Banco de Expressões Culturais & Registro Pragmático:** *(✅ Concluído na `v16.0.0`)* — `src/utils/pragmaticRegisterEngine.ts` + `src/components/tips/PragmaticRegisterPanel.tsx` (Formal, Neutro e Coloquial com áudio nativo).

### Eixo II — Áudio Real-Time, Streaming Bidirecional & Pronúncia Fonema-a-Fonema (`P0/P1/P2` — ✅ 100% Concluído na `v16.0.0`)
66. **`P0` WebRTC / WebSocket Voice Session de Baixa Latência no `AITutor`:** *(✅ Concluído na `v16.0.0`)* — `/api/voice-session` no Worker + `src/utils/realtimeVoiceSession.ts` com telemetria de RTT por turno e fallback automático.
67. **`P1` Alinhamento IPA Fonema-a-Fonema:** *(✅ Concluído na `v16.0.0`)* — `src/utils/ipaAlignmentEngine.ts` + `src/components/speaking/IpaPhonemeHighlight.tsx` destacando acertos, aproximações e dicas articulatórias.
68. **`P1` Treino de Shadowing Cronometrado com Velocidade Progressiva (`0.85x → 1.0x → 1.15x`):** *(✅ Concluído na `v16.0.0`)* — `src/components/speaking/TimedShadowingLadder.tsx` integrado ao fluxo de Speaking.
69. **`P2` Biblioteca de Sotaques em Diálogos Reais (Duas Vozes Diferentes na Mesma Cena):** *(✅ Concluído na `v16.0.0`)* — `src/data/multiAccentDialogues.ts` + `src/components/immersion/MultiAccentDialogueLab.tsx` cobrindo os 17 idiomas.

### Eixo III — Design System Tokenizado, Acessibilidade WCAG AAA & UX (`P0/P1/P2` — ✅ 100% Concluído na `v16.0.0`)
70. **`P0` Design Tokens Semânticos Unificados (`tokens.css` Light/Dark/High-Contrast):** *(✅ Concluído na `v16.0.0`)* — `src/styles/tokens.css` centralizando superfícies, texto, bordas, foco e acentos.
71. **`P1` Modo Alto Contraste AAA Opcional + Suporte Completo a Leitores de Tela (`aria-live` / Roving Tabindex):** *(✅ Concluído na `v16.0.0`)* — `html.high-contrast` (`>= 7:1`), `useKeyboardNavigation.ts`, `SettingsModal` e `StudentAreaView`.
72. **`P1` Onboarding Interativo de 60 Segundos Guiado por Perfil:** *(✅ Concluído na `v16.0.0`)* — `src/components/Onboarding60sModal.tsx` (objetivo, nível CEFR, meta diária e idioma em 3 etapas).
73. **`P2` Dashboard Único de Métricas do Aluno ("Meu Progresso 360°"):** *(✅ Concluído na `v16.0.0`)* — `src/components/StudentAreaView.tsx` + `src/components/student/Progress360Dashboard.tsx` (horas líquidas, CEFR, retenção SM-2/FSRS, WPM e simulados).

### Eixo IV — B2B Enterprise 5.0, LTI/SSO & Operação em Escala (`P1/P2` — Fase 17 Concluída na `v17.0.0` · `#76` Excluído)
74. **`P1` SSO Google Workspace / Microsoft Entra ID / OIDC para Escolas:** *(✅ Concluído na `v17.0.0`)* — `src/utils/ssoEnterpriseEngine.ts` + `AuthScreen.tsx` com login federado corporativo/escolar.
75. **`P1` Integração LTI 1.3 (Canvas / Moodle / Google Classroom):** *(✅ Concluído na `v17.0.0`)* — `cloudflare-worker/routes/lti.js` (`/api/lti/jwks`, `/api/lti/launch`, `/api/lti/grade-passback`) + `src/utils/ltiEngine.ts`.
76. ~~**`P2` Portal Multi-Campus (Rede de Escolas com Coordenação Hierárquica):**~~ *(Excluído por decisão do proprietário — mantido modelo single-tenant por escola com isolamento por `schoolId`).*
77. **`P2` Automação de Cobrança/Inadimplência Escolar Opcional (`billingEnabled: false` por padrão):** *(✅ Concluído na `v17.0.0`)* — `src/utils/schoolBillingAutomation.ts` + `QuotasAndBillingPanel.tsx` estritamente desativado por padrão (`billingEnabled: false`).

### Eixo V — Observabilidade Full-Stack, Segurança Zero-Trust & Qualidade (`P0/P1/P2` — ✅ 100% Concluído na `v16.0.0`)
78. **`P0` Rastreamento Distribuído Worker + Frontend (Correlation IDs + Web Vitals RUM no R2):** *(✅ Concluído na `v16.0.0`)* — `src/utils/observability.ts` (`X-Correlation-Id`) + `POST/GET /api/rum` persistido em `telemetry/rum.json` no R2 e exibido no `WorkerAuditPanel`.
79. **`P0` Content Security Policy Estrita com Nonces/Hashes sem `'unsafe-inline'`:** *(✅ Concluído na `v16.0.0`)* — `public/_headers` com `script-src 'self' https:;` sem `'unsafe-inline'`, `object-src 'none'`, `frame-ancestors 'self'`.
80. **`P1` Testes de Carga k6/Artillery nos Endpoints `/api/tts` e `/api/news`:** *(✅ Concluído na `v16.0.0`)* — `scripts/load-test-worker.mjs` executando carga concorrente com relatório `p50`/`p95`/`p99`, cache hits e `429`.
81. **`P1` Auditoria Automatizada de Acessibilidade Completa (`wcag2a` + `wcag2aa` + `keyboard` no `@axe-core/playwright`):** *(✅ Concluído na `v16.0.0`)* — cobertura automatizada de contraste, ordem de tabulação e navegação por teclado.

### Eixo VI — Local-First Engine 2.0 & Performance Mobile (`P1/P2` — ✅ 100% Concluído na `v17.0.0`)
82. **`P1` Sync Engine Baseado em Vetor de Versão / LWW-Element-Set (CRDT Leve):** *(✅ Concluído na `v17.0.0`)* — `src/utils/crdtSyncEngine.ts` + fix de último idioma ativo (`fluentbridge_last_lang_v1`, `activeLanguageUpdatedAt`) e guard `isAutomatedBrowserSession()` em `useCloudSyncController.ts`.
83. **`P1` Compressão Gzip/Opus em Cache Local de Áudio:** *(✅ Concluído na `v17.0.0`)* — `src/utils/audioDb.ts` com compressão transparente no IndexedDB para reduzir footprint móvel.
84. **`P2` Virtualização Real O(1) para Listas `> 1.000` Itens:** *(✅ Concluído na `v17.0.0`)* — `src/components/common/VirtualList.tsx` aplicado em `VocabCatalogTab.tsx` e `TipsLibrary.tsx`.
85. **`P2` Service Worker Background Fetch para Pacotes CEFR Completos em Wi-Fi:** *(✅ Concluído na `v17.0.0`)* — `src/utils/offlineUnitPack.ts`, `public/sw.js` e `SettingsModal.tsx`.

### Eixo VII — Comunidade Global Moderada, Portfólio & Credenciais (`P2/P3` — Fases 17 Concluída na `v17.0.0`)
86. **`P2` Validação Pública de Certificados por QR Code SVG + Hash SHA-256 (`/verificar?cert=...`):** *(✅ Concluído na `v17.0.0`)* — `PublicCertificateVerifyPage.tsx`, `src/utils/certificateVerification.ts`, `src/utils/qrCodeSvg.ts` e `cloudflare-worker/routes/certificates.js`.
87. **`P2` Moderação Assistida por IA no Fórum Escolar:** *(✅ Concluído na `v17.0.0`)* — `src/utils/aiModerationEngine.ts`, `cloudflare-worker/routes/moderate.js` e `CommunityHub.tsx`.
88. **`P2` Desafios Interescolas Opcionais (Liga Nacional):** *(✅ Concluído na `v17.0.0`)* — `src/utils/nationalLeagueEngine.ts`, `src/components/community/NationalLeagueCard.tsx` e `SchoolEnterprisePanel.tsx`.
89. **`P3` Planos/Checkout & Publicação em Lojas (Sob Decisão Futura):** Mantido `billingEnabled: false` (`100%` gratuito) e **Apple App Store fora do roadmap** até decisão expressa do proprietário (eventual publicação futura restrita a Google Play `.aab` e Microsoft Store `.msix`/`.exe` — consolidado no item `#115` do Ciclo 5).

---

## 7. Auditoria Zero-Based Pós-`v18.0.0` & Entrega `v19.0.0` (Ciclo 5 · Fases 19–22 Concluídas `#95–#114`; Fase 18 e `#115` em Aberto)

Na **`v19.0.0`**, o **FluentBridge Academy** atingiu **`10.0 / 10`** nos **4 eixos entregues do Ciclo 5** (**Eixo II `#95–#99`**, **Eixo III `#100–#104`**, **Eixo IV `#105–#109`** e **Eixo V `#110–#114`**). Permanecem em aberto para decisão futura apenas o **Eixo I (`#90–#94` — Fase 18 Prof Finance)** e o item **`#115 P3`** (Ativação Comercial & Publicação Opcional em Lojas).

| Eixo do Ciclo 5 | Itens | Status (`v19.0.0`) | Nota |
| --- | :---: | :---: | :---: |
| **Eixo I — Ecossistema `FluentBridge ↔ Prof Finance` (Fase 18)** | `#90–#94` | ⏳ Em Aberto (Fora da `v19.0.0`) | — |
| **Eixo II — Sala ao Vivo 3.0 & Agenda Bidirecional (Fase 19)** | `#95–#99` | ✅ `[x] Concluído na v19.0.0` | **10.0 / 10** |
| **Eixo III — Tutor IA 4.0 & Avaliação Oral Certificável (Fase 20)** | `#100–#104` | ✅ `[x] Concluído na v19.0.0` | **10.0 / 10** |
| **Eixo IV — Experiência Nativa 2.0, Deep Links & Widgets (Fase 21)** | `#105–#109` | ✅ `[x] Concluído na v19.0.0` | **10.0 / 10** |
| **Eixo V — Governança Enterprise, PITR, LGPD v2 & WCAG 2.2 (Fase 22)** | `#110–#114` | ✅ `[x] Concluído na v19.0.0` | **10.0 / 10** |
| **Parte 6 — Escala Comercial & Lojas Opcionais (`P3`)** | `#115` | ⏳ Em Aberto / Futuro | — |

> **Nota Importante sobre o Prof Finance:** O **Prof Finance** é um projeto local separado que **NÃO foi modificado** até o momento. Os itens `#90–#94` do Eixo I permanecem em aberto como especificação futura.

### Eixo I — Ecossistema Unificado FluentBridge <-> Prof Finance (`#90–#94` · Fase 18 — ⏳ Em Aberto / Fora da `v19.0.0`)
*Objetivo: eliminar silos operacionais entre o controle financeiro/agenda administrativa (Prof Finance) e o portal pedagógico/sala ao vivo (FluentBridge), mantendo o FluentBridge 100% gratuito por padrão (`billingEnabled: false`).*

90. **`P0` Ponte de Identidade & SSO Federado (`FluentBridge ↔ Prof Finance`):**
    - **Escopo:** protocolo de troca de token assinado (`HMAC-SHA256` / JWT curto com `sub`, `email`, `schoolId`, `role`, `exp`) permitindo que professores e coordenadores transitem do **Prof Finance** para o **FluentBridge** (e vice-versa) sem reautenticação manual.
    - **Nota de Arquitetura:** `Prof Finance` permanece inalterado nesta fase de especificação; a ponte nasce desacoplada via `cloudflare-worker/routes/ecosystemBridge.js` + `src/utils/ecosystemSsoBridge.ts`, validando e-mail normalizado e `schoolId` sem expor segredos no cliente.
91. **`P0` Contrato de API Compartilhado de Alunos, Turmas, Agenda Semanal & Sala Fixa:**
    - **Escopo:** endpoints versionados (`/api/ecosystem/v1/students`, `/api/ecosystem/v1/schedules`, `/api/ecosystem/v1/fixed-classroom`) expondo e recebendo `recurringSchedule` (`mon..sun`, `HH:mm`, duração, idioma) e `fixedClassroom` (`provider`, `url`) com idempotência por `updatedAt` / CRDT `rescheduledAt`.
    - **Objetivo:** garantir fonte única da verdade (*Single Source of Truth*) para horários de alunos VIP e turmas entre ambos os sistemas.
92. **`P1` Descomissionamento de Telas Duplicadas no Prof Finance & Centralização do Portal do Aluno no FluentBridge:**
    - **Escopo:** plano de transição para remover telas redundantes de *portal do aluno / agenda de aulas* do **Prof Finance** (quando o Prof Finance for atualizado), redirecionando o aluno exclusivamente para o **FluentBridge** (`https://fluentbridge.pages.dev` + `fixed-classroom-hub`) para acesso a aulas ao vivo, trilha, tarefas e certificados.
    - **Benefício:** elimina confusão de dois logins/dois links para o aluno e concentra 100% do engajamento no FluentBridge.
93. **`P1` Webhook Financeiro-Pedagógico Desacoplado (Status de Mensalidade ↔ Assento/Acesso):**
    - **Escopo:** receptor de webhook assinado (`POST /api/ecosystem/v1/financial-webhook`) capaz de sinalizar inadimplência ou suspensão administrativa de assento (`seatStatus: 'active' | 'grace' | 'paused'`) para escolas que optarem pela integração, **sem jamais alterar o padrão global `billingEnabled: false`** para alunos/escolas gratuitas.
    - **Segurança:** auditoria obrigatória em `admin_audit_logs` e bloqueio gracioso com mensagem personalizada da escola (`blockedReason`).
94. **`P2` Cockpit Unificado do Coordenador & Professor (`EcosystemCockpitTab.tsx`):**
    - **Escopo:** painel opcional no `TeacherStudio` / `SchoolCoordinatorPanel` exibindo resumo consolidado de carga horária semanal (`recurringSchedule`), próximas aulas ao vivo, pendências de correção e status de sincronização com o ecossistema externo (indicadores de saúde da ponte e último sync).

### Eixo II — Sala ao Vivo 3.0 & Automação Bidirecional de Agenda (`#95–#99` · Fase 19 — `[x] Concluído na v19.0.0` · `10.0 / 10`)
*Objetivo: transformar a Sala ao Vivo 2.5 em um motor autônomo de agenda, lembretes, lousa e presença automática.*

95. **`P0` Materialização Automática de Ocorrências a partir de `recurringSchedule`:**
    - **Escopo:** motor `materializeUpcomingSessions()` em `recurringScheduleEngine.ts` gerando automaticamente as próximas `7` a `14` dias de ocorrências no calendário da `LiveClassroomView.tsx` a partir de `profiles.recurring_schedule` e `classes.recurring_schedule`, evitando duplicatas quando já existir sessão reagendada (`previousScheduledAt`) ou cancelada (`deletedLiveSessionIds`).
96. **`P1` Sincronização Bidirecional Google Calendar & Outlook (Webhooks de Reagendamento/Cancelamento):**
    - **Escopo:** evolução de `cloudflare-worker/routes/googleMeet.js` e `calendarExport.ts` para suportar `PATCH`/`DELETE` de eventos no Google Calendar API e Microsoft Graph Calendar quando uma aula for reagendada ou excluída no FluentBridge, além de webhook receptor para refletir alterações feitas diretamente na agenda externa.
97. **`P1` Lembretes Automáticos 15 Minutos Antes da Aula (WhatsApp Link / Web Push / E-mail):**
    - **Escopo:** agendador de lembretes no Worker (Cron/Queue) disparando notificações `T-15min` com o link direto da **Sala Fixa** (`fixedClassroom.url`) ou da sessão avulsa, respeitando preferências de opt-in do aluno e janela de silêncio.
98. **`P2` Lousa Interativa & Anotações de Tela Salvas Diretamente na Ata Pós-Aula:**
    - **Escopo:** canvas leve colaborativo/docente integrado ao painel da `LiveClassroomView.tsx` permitindo capturar notas rápidas, exemplos de vocabulário e correções durante a chamada e anexá-las automaticamente ao `LiveTranscriptPanel.tsx` ao encerrar a aula.
99. **`P2` Registro Automático de Presença por Duração Real na Sala (Jitsi / Meet):**
    - **Escopo:** cálculo automático de presença (`present` / `late` / `absent`) no `LiveAttendancePanel.tsx` baseado no tempo real de permanência em sessão (`joinedAt` / `leftAt` via Jitsi IFrame API events ou telemetria de entrada pelo botão **Entrar na Sala Fixa**), reduzindo trabalho manual do professor.

### Eixo III — Tutor IA 4.0 com Memória Episódica & Avaliação Oral Certificável (`#100–#104` · Fase 20 — `[x] Concluído na v19.0.0` · `10.0 / 10`)
*Objetivo: aprofundar a personalização longitudinal da IA e elevar a avaliação oral ao padrão de certificação auditável.*

100. **`P0` Memória Episódica Longitudinal de Erros Recorrentes (Semanas/Meses):**
     - **Escopo:** evolução de `tutorMemory.ts` e `aiTutorEngine.ts` para indexar padrões persistentes de erro por categoria gramatical/fonética ao longo de múltiplas semanas (`episodicErrorPatterns`), injetando contexto cirúrgico no prompt do `AITutor` para que o tutor retome proativamente pontos fracos anteriores do aluno.
101. **`P1` Proctoring Oral Simulado com Trilha de Auditoria & Rubrica Certificável:**
     - **Escopo:** evolução de `ChainedOralExamModal.tsx` e `chainedOralExamEngine.ts` adicionando gravação segmentada por turno, carimbo temporal SHA-256 das respostas, verificação de microfone ativo e rubrica detalhada CEFR (`Fluency`, `Lexical Resource`, `Grammar`, `Pronunciation`) vinculável ao certificado verificável (`/verificar?cert=...`).
102. **`P1` Curva Adaptativa de Pronúncia em 90 Dias (`PronunciationTrajectoryChart`):**
     - **Escopo:** painel analítico no `Progress360Dashboard.tsx` cruzando histórico de `ipaAlignmentEngine.ts`, `prosodyAnalyzer.ts` (WPM) e `pronunciationHistory` em janela móvel de `90` dias, destacando fonemas consolidados e fonemas ainda em zona de atenção.
103. **`P1` Pipeline Instantâneo "Ata da Aula ao Vivo → Tarefa de Casa Personalizada":**
     - **Escopo:** botão de 1 clique no `LiveTranscriptPanel.tsx` para converter vocabulário novo e erros detectados durante a aula ao vivo em uma **Micro-lição Express (`MicroLessonModal`)** ou atividade atribuída (`assignments`) enviada diretamente para a trilha do aluno VIP ou turma.
104. **`P2` Cenários de Debate Multi-Locutor no `AITutor` (2+ Personas Simultâneas):**
     - **Escopo:** extensão de `ScenarioPicker.tsx` e `multiAccentDialogues.ts` permitindo simulações de mesa-redonda, entrevista em painel (2 avaliadores com sotaques distintos) e negociação em grupo com turnos alternados via `/api/voice-session`.

### Eixo IV — Experiência Nativa 2.0, Deep Links & Widgets (`#105–#109` · Fase 21 — `[x] Concluído na v19.0.0` · `10.0 / 10`)
*Objetivo: aproximar a experiência Web/PWA, Android e Windows Desktop do estado da arte nativo com entrada instantânea em aulas e retenção diária.*

105. **`P0` App Links (Android) & Universal Routing (`/verificar?...`, `/aula-fixa`, `?escola=<slug>`):**
     - **Escopo:** publicação de `public/.well-known/assetlinks.json` (Android App Links com SHA-256 da keystore) e roteamento profundo no Capacitor (`@capacitor/app`) para abrir links `https://fluentbridge.pages.dev/aula-fixa` e `/verificar?cert=...` diretamente dentro do app instalado.
106. **`P1` Widget Nativo Android de Ofensiva (Streak) & Próxima Aula Fixa:**
     - **Escopo:** `AppWidgetProvider` leve no módulo Android (`android/app/`) sincronizado via `SharedPreferences` com o Capacitor, exibindo na tela inicial do celular a ofensiva atual, meta diária em minutos e contagem regressiva para a próxima aula da `fixedClassroom` com botão direto de entrada.
107. **`P1` Windows Jump List, System Tray & Alerta Nativo de Pomodoro / Próxima Aula:**
     - **Escopo:** evolução de `electron/main.cjs` adicionando ícone na bandeja do sistema (*System Tray*) com menu rápido (*Continuar Lição*, *Entrar na Sala Fixa*, *Iniciar Pomodoro 25m*), *Jump List* na barra de tarefas e notificações nativas do Windows 10/11 `10` minutos antes da aula ao vivo.
108. **`P1` Web Push Notifications (VAPID) para Aulas Reagendadas, Tarefas & Lembretes:**
     - **Escopo:** suporte a `PushSubscription` em `public/sw.js` + rota `cloudflare-worker/routes/push.js` (chaves VAPID em secrets do Worker) notificando o aluno imediatamente quando o professor reagendar uma aula (`rescheduledAt`) ou publicar uma nova prova/tarefa.
109. **`P2` Sincronização Delta em Segundo Plano no Android via WorkManager:**
     - **Escopo:** tarefa periódica nativa via `WorkManager` (com restrição opcional de Wi-Fi/bateria) executando flush de `offlineOutbox` e atualização silenciosa de pacotes de aula/Jornal 2.0 mesmo com o aplicativo fechado.

### Eixo V — Governança Enterprise, PITR, LGPD v2 & Lojas Opcionais (`#110–#114` Fase 22 — `[x] Concluído na v19.0.0` · `10.0 / 10` · `#115 P3` em Aberto)
*Objetivo: blindar a operação institucional com recuperação pontual de dados, conformidade LGPD avançada e prontidão para distribuição opcional em lojas.*

110. **`P0` Backups Automatizados Point-in-Time Recovery (PITR) para R2:**
     - **Escopo:** rotina agendada no Cloudflare Worker exportando snapshots incrementais criptografados (AES-GCM) de tabelas críticas e metadados multi-tenant para bucket/prefixo R2 com retenção configurável (`7/30/90` dias) e script de restauração validado por checksum.
111. **`P1` Exportação Granular LGPD v2 (PDF + JSON Assinado com Trilha de Auditoria):**
     - **Escopo:** evolução de `PrivacyLgpdModal.tsx` e RPCs Supabase para gerar pacote completo de portabilidade (dados cadastrais, progresso CEFR, áudios, logs de consentimento e histórico de sessões ao vivo) em JSON estruturado + resumo PDF legível, registrando a solicitação em `admin_audit_logs`.
112. **`P1` Painel de Segurança & Conformidade Estilo SOC2 no Admin Mestre (`SecurityCompliancePanel.tsx`):**
     - **Escopo:** nova seção no `AdminPanel.tsx` consolidando saúde de políticas RLS (`lint:rls`), status de secrets e rotação de chaves, taxa de bloqueios de rate limit/WAF, histórico de alterações de papéis RBAC e alertas de anomalias de login.
113. **`P1` Gate de Regressão Contínua WCAG 2.2 AA/AAA no CI (`e2e/wcag-contrast.spec.ts`):**
     - **Escopo:** ampliação da suíte Playwright + `@axe-core/playwright` para cobrir **WCAG 2.2** (incluindo *Focus Not Obscured*, *Target Size Minimum `24×24px`* e *Dragging Movements* alternativos) nos modos Claro, Escuro e Alto Contraste AAA em todas as novas telas (`LiveClassroomView`, `StudentScheduleModal`, `fixed-classroom-hub`).
114. **`P2` Observabilidade de Custos por Tenant & Quotas Preditivas de IA:**
     - **Escopo:** extensão de `/api/admin/quotas` e `QuotasAndBillingPanel.tsx` para projetar consumo mensal de tokens Gemini, caracteres TTS e armazenamento R2 por `schoolId`, emitindo alertas preventivos antes de atingir limites de cota gratuita ou chave própria da escola.
115. **`P3` Ativação Comercial & Publicação Opcional em Lojas (`Google Play .aab` & `Microsoft Store .msix`/`.exe`):**
     - **Escopo:** item consolidado (sucedendo `#89`) mantido estritamente **sob decisão expressa do proprietário**: manter `billingEnabled: false` (`100%` gratuito) e **Apple App Store fora do roadmap**; quando/se decidido no futuro, publicar `.aab` na Google Play Store e `.msix`/`.exe` na Microsoft Store com pipeline automatizado.
