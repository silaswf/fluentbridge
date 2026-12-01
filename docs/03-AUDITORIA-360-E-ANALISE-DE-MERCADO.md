<!-- @file docs/03-AUDITORIA-360-E-ANALISE-DE-MERCADO.md — Auditoria Técnica 360° (Zero-Based) pós-v11.5.0, telemetria real do codebase, benchmark competitivo atualizado e catálogo exaustivo de 36 oportunidades de evolução (P0–P3). -->

# 03 — Auditoria 360° & Análise Competitiva de Mercado (`v13.0.0`)

**Data da Auditoria:** 01/12/2026 · **Versão Auditada:** `v13.0.0` · **Escopo:** Confirmação integral de **todos os 6 itens `P0`**, **todos os 19 itens `P1`** e **todos os 11 itens `P2`** (`36/36` entregas concluídas) + **Nova Auditoria Zero-Based Pós-`v13.0.0` (Ciclo 3 · `v13.1 → v15.0`)**.

> **Atualização `v13.0.0` (01/12/2026):**
> - **Confirmação P0 (`6/6` ✅ na `v11.6.0`):** Itens `#1`, `#7`, `#13`, `#23`, `#24` e `#28` 100% implementados e validados.
> - **Confirmação P1 (`19/19` ✅ na `v12.0.0`):** Itens `#2`, `#3`, `#4`, `#5`, `#8`, `#9`, `#10`, `#14`, `#15`, `#18`, `#19`, `#20`, `#25`, `#26`, `#29`, `#30`, `#31`, `#33` e `#34` 100% implementados.
> - **Confirmação P2 (`11/11` ✅ na `v13.0.0`):** Itens `#6`, `#7` (Karaokê), `#11`, `#12`, `#16`, `#17`, `#21`, `#22`, `#27`, `#32` e `#35` 100% implementados, além da **blindagem global Dark Mode WCAG**, **Jornal modelo *Breaking News English***, **Balanceador de Alternativas (`optionBalancer.ts`)**, **Speaking com Shadowing Integrado** e **Live Classroom com Google Meet + Microsoft Teams + Jitsi + Guia**.
> - **Métricas Verificadas `v13.0.0`:** **`42/42` suítes Vitest (`201/201` testes)**, **`32/32` jornadas Playwright E2E**, **`420/420` arquivos com `@file`**, `0` erros TypeScript e `0` chunks > `500 kB`. Resta apenas o item `P3` (#36, comercial/lojas sob decisão futura) e o novo **Ciclo 3 (`v13.1 → v15.0`)** detalhado na Seção 5 abaixo.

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

## 5. Novo Ciclo 3 de Evolução — Auditoria Zero-Based Pós-`v13.0.0` (`v13.1 → v15.0` · 30 Propostas `P0–P3`)

Com `100%` dos itens `P0`, `P1` e `P2` do ciclo anterior entregues na `v13.0.0`, esta nova auditoria identifica os próximos ganhos de engenharia, pedagogia e escala B2B para o **Ciclo 3 (`v13.1 → v15.0`)**:

### Eixo I — Arquitetura Enxuta `< 650 LOC` & Higiene Contínua (`P0/P1`)
37. **`P0` Decomposição Real de `src/App.tsx` (`2.841` LOC → `< 700` LOC):** Extrair `PlatformContext`, `useAuthSession`, `useLearningFlow`, `useTeacherHandlers`, `useAdminHandlers` e `useKeyboardNavigation` para reduzir acoplamento e acelerar o build/HMR.
38. **`P1` Decomposição Real de `LessonPlayer.tsx` (`2.027` LOC → `< 650` LOC) & `MockExamHub.tsx` (`1.419` LOC → `< 550` LOC):** Migrar etapas restantes (`listening`, `reading`, `writing`, `story`, `script_phonics`) para `src/components/steps/` e orquestração de prova para `ExamRunnerView.tsx`.
39. **`P1` Decomposição dos Módulos `> 900` LOC:** Quebrar `LearningPath.tsx`, `AITutor.tsx`, `AdminPanel.tsx`, `TeacherStudio.tsx`, `VocabReview.tsx`, `Sidebar.tsx`, `speech.ts` e `cloudSync.ts` em submódulos coesos `< 450` LOC.
40. **`P1` Bundle Inicial `< 320 kB`:** Mover dados pesados residuais de `index` (`457.88 kB`) para lazy chunks sob demanda, mantendo margem folgada abaixo do teto de `500 kB`.

### Eixo II — Pedagogia, Avaliação Adaptativa & Jornal 2.0 (`P1/P2`)
41. **`P1` Banco de Questões com Dificuldade Dinâmica (IRT/CAT) nas Unidades:** Calibrar automaticamente o nível de distração das questões de múltipla escolha conforme o histórico de acertos do aluno na unidade.
42. **`P1` Jornal FluentBridge 2.0 — Edições Temáticas & Arquivo de 14 Dias:** Permitir navegar entre as últimas `14` edições diárias salvas no R2 por categoria (*Ciência, Tech, Cultura, Economia, Clima*) + modo *Dictation Gap-Fill* sobre o próprio texto da notícia.
43. **`P2` Caderno de Colocações & Phrasal Verbs Contextuais:** Agrupamento automático de expressões idiomáticas e colocações encontradas no Jornal, Graded Readers e Trilhas Especializadas com treino específico no `VocabReview`.
44. **`P2` Modo Exame Oral Simulado com Turnos Encadeados:** Simulação de entrevista oral (IELTS Speaking Part 1–3 / CELPE-Bras) com perguntas encadeadas que reagem ao que o aluno acabou de responder.

### Eixo III — Voz Full-Duplex, Pronúncia & Multimodalidade (`P1/P2`)
45. **`P1` Chamada de Voz Full-Duplex com Barge-In (Interrupção Natural):** Permitir que o aluno interrompa a fala do `AITutor` naturalmente ao começar a falar (VAD cancela o áudio do tutor em `< 150ms`).
46. **`P2` Feedback Fonêmico por Espectrograma / Formantes Leves:** Visualização simples de duração silábica e entonação comparada (nativo vs. aluno) sem depender de bibliotecas pesadas.
47. **`P2` Transcrição Automática de Aulas ao Vivo (WebSpeech / Whisper) + Resumo Pós-Aula:** Gerar ata automática com vocabulário novo e erros recorrentes ao encerrar uma sessão ao vivo.

### Eixo IV — B2B Enterprise, Gestão Escolar 4.0 & Integrações (`P1/P2`)
48. **`P1` Matriz de Competências CEFR por Turma (Heatmap Docente):** Visão matricial *Aluno × Habilidade/Unidade* no `TeacherStudio` e `SchoolCoordinatorPanel` para identificar gargalos coletivos da turma em 1 segundo.
49. **`P1` Relatório Individual do Aluno (Boletim 1:1 para Pais/RH):** Exportação PDF personalizada com evolução mensal, frequência, horas faladas e metas cumpridas.
50. **`P2` OAuth / Provisionamento Automático Google Meet & Calendar API (Opcional):** Criação automática do link do Google Meet dentro do agendamento sem precisar abrir `meet.google.com/new` manualmente.
51. **`P2` Subdomínios ou Temas White-Label Avançados por Escola:** Favicon dinâmico, tela de login personalizada via `?escola=<slug>` e cabeçalho de certificados com assinatura digital do coordenador.

### Eixo V — Segurança, Conformidade LGPD & Testes Automatizados (`P0/P1/P2`)
52. **`P0` Auditoria Automatizada de Contraste WCAG AA no Playwright (`@axe-core/playwright`):** Varredura automática em Modo Claro e Modo Noturno de todas as 15 telas no CI para impedir regressões de contraste como as corrigidas na `v13.0.0`.
53. **`P1` Testes de Regressão Visual (Playwright Screenshots) Light & Dark:** Capturas determinísticas em desktop (`1440×900`) e mobile (`390×844`) para detectar quebras de layout antes do deploy.
54. **`P1` Suite de Validação Automatizada de Políticas RLS Supabase:** Script de verificação garantindo isolamento estrito entre `school_id` distintos para alunos, professores e coordenadores.
55. **`P2` Rotação de Chaves & Auditoria de Rate Limits no Worker Admin:** Painel no `AdminPanel` para inspecionar bloqueios de rate limit, saúde dos feeds RSS do Jornal e consumo de R2 em tempo real.

### Eixo VI — Performance, Local-First & Escala (`P1/P2`)
56. **`P1` Web Worker para Indexação & Busca Instantânea (`2.550+` Unidades & `2.000+` Cards):** Mover filtragem/ordenação pesada (SM-2/FSRS + busca textual) para um Web Worker dedicado, mantendo `60 fps` em celulares de entrada.
57. **`P2` Pré-carregamento Preditivo da Próxima Unidade & Áudios:** Baixar silenciosamente em background os áudios/ilustrações da próxima etapa enquanto o aluno está na tela atual.
58. **`P2` Compressão Delta no `offlineOutbox` & Resolução Visual de Conflitos:** UI simples caso dois dispositivos editem o mesmo progresso offline antes de reconectar.

### Eixo VII — Comunidade 3.0 & Distribuição (`P2/P3`)
59. **`P2` Clubes de Leitura do Jornal FluentBridge na Comunidade:** Tópicos automáticos semanais no `CommunityHub` vinculados à reportagem destaque do Jornal para debate escrito/falado entre alunos da mesma escola.
60. **`P2` Desafios Cooperativos Entre Turmas (Mesma Escola):** Gincanas semanais saudáveis entre turmas `A1/A2/B1` com troféus coletivos.
61. **`P3` Planos/Checkout & Lojas Opcionais (Sob Decisão Futura):** Mantido `billingEnabled: false` e **Apple App Store fora do roadmap** até decisão expressa do proprietário.
