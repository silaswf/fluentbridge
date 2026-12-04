<!-- @file AGENTS.md — Constituição técnica, pedagógica e operacional do FluentBridge Academy -->

# Diretrizes Gerais e Regras Anti-Regressão — FluentBridge Academy

Este documento define as **regras obrigatórias** para qualquer alteração no **FluentBridge Academy** (frontend React/Vite, Cloudflare Worker + R2, Supabase, Electron Windows, Capacitor Android e documentação). O objetivo é garantir que novas funcionalidades **nunca quebrem** recursos existentes, testes, build ou segurança.

---

## 1. Documentação Obrigatória em Arquivos (`@file`)

- **Todo arquivo criado ou alterado** com função lógica, UI, dado estruturado, script, configuração, teste ou documentação **deve** conter cabeçalho explicativo (`@file`, `@description` e `@exports`/responsabilidades principais).
- **Segurança sintática por extensão:**
  - `.ts`, `.tsx`, `.js`, `.mjs`, `.cjs`: bloco JSDoc `/** ... */` (se houver shebang `#!/...`, manter na linha 1 e inserir logo abaixo).
  - `.html`: `<!-- ... -->` **sempre após** `<!doctype html>`.
  - `.bat`: `:: ...` **sempre após** `@echo off`.
  - `.css`: `/* ... */` no topo; `.sql`: `-- ...`; `.yml`/`.yaml`: `# ...`; `.md`: `<!-- ... -->` (após frontmatter YAML, se houver).
  - **`.json`: nunca adicionar comentários** (JSON padrão não aceita comentários).
- Consulte também [`.agents/rules/file-documentation-headers.md`](./.agents/rules/file-documentation-headers.md).
- **Atualização Obrigatória da Documentação Pertinente:** **toda vez** que algo for criado ou alterado no programa (funcionalidade, fluxo de UI, endpoint no Worker, tabela/RLS no Supabase, configuração ou CI), atualizar imediatamente todos os documentos pertinentes (`CHANGELOG.md`, `README.md`, `docs/README.md`, `docs/01-MANUAL-COMPLETO-FUNCIONALIDADES.md`, `docs/02-ARQUITETURA-NUVEM-E-PLATAFORMAS.md`, `docs/03-AUDITORIA-360-E-ANALISE-DE-MERCADO.md`, `docs/04-ROADMAP-E-EVOLUCAO.md` e/ou `docs/06-PLANO-REESTRUTURACAO-CURRICULAR.md`, conforme o escopo afetado).
- **Explicação Detalhada Obrigatória nas Entregas:** sempre que apresentar uma atualização envolvendo funções novas ou alterações em funções/usabilidade já existentes, fornecer ao usuário uma **explicação bem detalhada** do que mudou, como a nova função ou melhoria funciona na prática (telas, botões, fluxos, regras) e qual o impacto no uso do programa.

---

## 2. Paridade Multi-Idioma, Currículo & Imersão

- **Sem listas hardcoded de idiomas:** todo `<select>`, filtro ou listagem de cursos em componentes (ex.: `TeacherStudio`, `TopicCreatorTab`, `SubmissionsGradingTab`, `AdminPanel`, `Sidebar`) deve consumir `LANGUAGE_COURSES_META` de `src/data/platformDefaults.ts`.
- **Regras de Imersão (`src/utils/immersion.ts` e `src/utils/courseCohesion.ts`):**
  - Cursos padrão (base PT-BR): `A1–B1` em Português e `B2–C1` **100% no idioma-alvo** (sem boilerplate em português nos níveis B2/C1).
  - **Português PLE (`pt`)** (para falantes de Inglês): **imersão invertida** — `A1–B1` com andaime pedagógico em Inglês e `B2–C1` 100% em Português.
- **Integridade Curricular (`src/utils/__tests__/curriculum.test.ts`):**
  - Todo idioma mantém **`150` unidades** exatas (`30` por nível CEFR `A1–C1`), sendo **`147` de currículo + `3` de `idiomsSlangExpansion.ts`** — ao adicionar unidades novas, nunca ultrapassar 150 sem ajustar os testes e a distribuição `30/nível`.
  - **Zero `titlePt` duplicado** dentro do mesmo idioma; **zero `exampleEn` genérico** (`isMetaFallbackExample`); todo `exampleEn` deve conter a palavra do card (`exampleMatchesWord`).
- **Escritas Especiais & RTL:**
  - Árabe (`ar`) e Hebraico (`he`) devem manter `dir="rtl"` via `isRtlLanguage()` (`platform.ts`), toggle de *Niqqud* (`hebrewNiqqud.ts`) e etapas `script_phonics` no A1 (`unitScriptPhonics.ts`).
  - Japonês (`ja`) deve preservar o modo *100% Kana* (`japaneseKana.ts`) e *Pitch Oscilloscope*.
- **Checklist obrigatório ao adicionar um novo idioma:**
  1. `src/types/learning.ts` (`LanguageCode`), `src/data/platformDefaults.ts`, `src/data/regionalAccents.ts`, `src/utils/speech.ts`
  2. Currículo (`147` + `3` idioms = `150`), `courseLoader.ts`, `languages.ts`, `lessons.ts`, `vite.config.ts` (`manualChunks`)
  3. `grammar/<lang>GrammarGuide.ts` (`200`), `placement/placement<Lang>.ts` (`40`), `tutorScenarios<Lang>.ts` (`50`), `exams/` (`4`), `podcastEpisodes.ts` (`5`), `interactiveVideos.ts` (`3`), `grammarDrills.ts`, `gradedReaders.ts`, `inLessonLexicon.ts`
  4. `immersion.ts`, `courseCohesion.ts`, `aiTutorEngine.ts`, `communityEngine.ts`, `studyPlanEngine.ts`, `phoneticFeedback.ts`, `vocabValidation.ts`, `examScoring.ts`, `YouTubeStudyLab.tsx`, `Sidebar.tsx`
  5. `cloudflare-worker/worker.js` (`supportedLanguages` + `EXTRA_REGIONAL_TTS`), `supabase_schema.sql` (constraints `CHECK` nas 6 tabelas) e suítes `curriculum.test.ts`, `placementEngine.test.ts`, `v8Features.test.ts`, `v9Features.test.ts`.

---

## 3. Áudio Neural, Sotaques, Mídia R2 & Retenção

- **Preservar sotaques regionais:** o cliente deve enviar o código regional completo ao Worker (ex.: `pt-BR-RJ`, `it-IT-NAP`, `ar-MA`, `ja-FUK`) e o `worker.js` deve manter entrada própria em `EXTRA_REGIONAL_TTS` para todo sotaque não-padrão (atualmente **65 sotaques**).
- **Cache TTS no R2 (`tts/v6/`):** nunca gravar respostas do fallback Google TTS (`X-TTS-Fallback: true`, `Cache-Control: no-store`) no bucket R2.
- **Streaming de Vídeo & Safari/iOS:** toda entrega de mídia em `/api/media/*` (`cloudflare-worker/routes/media.js`) deve preservar suporte a **`HTTP 206 Partial Content` (`Range`)** e `Accept-Ranges: bytes`.
- **Retenção de Áudios (`audioRetention.ts`):** áudios Speaking expiram após **60 dias** no bucket `fb-audio` e `IndexedDB`, mas **transcrições, notas, rubricas e feedbacks escritos nunca podem ser apagados** na limpeza.

---

## 4. Performance, Bundle `< 500 kB` & Orçamento de Peso

- **Teto de Chunk Vite:** nenhum chunk JS em `dist/assets/` pode ultrapassar **500 kB**. Ao adicionar conteúdo ou idiomas grandes, criar regras dedicadas em `vite.config.ts` (`manualChunks`).
- **Zero avisos Rollup:** manter importações consistentes para `cloudSync.ts` e módulos compartilhados (nunca misturar `import ...` estático com `await import(...)` no mesmo alvo se gerar aviso de chunking).
- **Zero Mídia Pesada no Bundle:** nunca colocar vídeos, áudios MP3/WAV ou grandes pacotes de imagens dentro de `src/` ou `public/` — toda mídia pesada deve ficar no **Cloudflare R2** (`fluentbridge-media`) e ser carregada sob demanda.
- **Source Maps:** manter `build.sourcemap: 'hidden'` em `vite.config.ts` para não expor código-fonte publicamente nos assets servidos.

---

## 5. Modularidade & Arquitetura Limpa

- **Code-Splitting de Views:** toda view secundária em `src/App.tsx` deve usar `React.lazy()` dentro de `<Suspense fallback={<ViewSkeleton />}>`.
- **Evitar arquivos monolíticos:** ao expandir um componente ou rota existente, extrair subcomponentes focados (`src/components/lesson/`, `src/components/steps/`, `src/components/teacher/`, `cloudflare-worker/routes/`, `cloudflare-worker/lib/`) em vez de acumular > 600 linhas em um único bloco.

---

## 6. Resiliência, Offline-First & Proteção de Cotas

- **Timeouts e Fallback Offline:** toda chamada de rede para IA/STT/Tradutor/YouTube deve usar `AbortController` (ex.: `10s–15s`) e degradar com elegância para glossário/heurística local ou fila `offlineOutbox.ts` sem travar a tela.
- **Cotas Persistentes no R2 (`cloudflare-worker/lib/quotas.js`):** todo novo endpoint no Worker que consuma API paga/limitada (Gemini, Workers AI, Deepgram) deve ter **rate limit por minuto** + **cota diária no R2** e ser refletido em `/api/admin/quotas` e no `AdminPanel`.

---

## 7. UI, Acessibilidade (WCAG AA), Mobile & Segurança de Ações

- **Dark Mode & Contraste:** usar `@custom-variant dark` (`src/index.css`), evitar `text-slate-400`/`bg-white` sem variante dark e validar contraste WCAG AA no Playwright.
- **Zero Overflow Mobile (`390×844`):** todo cabeçalho, seletor de idioma e card deve usar `min-w-0` / `truncate` / `flex-wrap` para manter `scrollWidth <= innerWidth`.
- **Internacionalização (`src/utils/i18n.ts`):** `loadStoredUiLocale()` deve manter `'pt'` como fallback padrão (para não quebrar usuários BR nem testes E2E em navegadores `en-US`); todas as chaves devem existir em `pt`, `en` e `es`.
- **Confirmação Obrigatória:** qualquer exclusão (usuário, turma, tópico, tarefa), desvinculação de aluno, bloqueio ou limpeza de áudio deve exigir `ConfirmDialog`.
- **Nome de Professor & `data-testid`:** sempre usar `getTeacherDisplayName(teacher, state.teacherName)` ao exibir nomes docentes; nunca remover `data-testid` existentes usados na suíte Playwright.

---

## 8. Segurança, Segredos, Supabase & LGPD

- **Zero Segredos no Cliente:** chaves (`GEMINI_API_KEY`, `DEEPGRAM_API_KEY`, `SUPABASE_JWT_SECRET`, keystores, senhas) jamais podem aparecer em `src/` ou `public/`. O job `secret-scan` do CI deve permanecer ativo.
- **Privacidade Admin/Docente:** códigos de acesso docente (`teacherAccessCode`) e controles globais (`AdminPanel`) devem permanecer restritos ao Admin Mestre (`isMasterAdminEmail`).
- **Supabase SQL Idempotente & RLS (`supabase_schema.sql`):**
  - Toda alteração de banco deve usar `if not exists`, `drop policy if exists`, `drop constraint if exists` e ser 100% idempotente.
  - Toda tabela com dados de usuário deve ter **RLS habilitado** e ser contemplada na RPC `delete_my_account_data()` (LGPD Art. 18 — atenção ao nome exato da coluna de dono, ex.: `student_id` em `certificates`/`submissions` vs `user_id` em `student_progress`).
- **Sync Não-Destrutivo:** `mergePlatformStates` (`cloudSync.ts`) deve preservar submissões `reviewed` sobre `pending` e respeitar tombstones (`deletedUserIds`, `deletedClassIds`, `deletedTopicIds`).

---

## 9. Multiplataforma & Ambiente de Execução (Windows / PowerShell 5.1)

- **Multiplataforma:** preservar compatibilidade com Web/PWA, iOS Safari (`$0/ano`), Electron Windows (`.exe` NSIS) e Capacitor Android (`.apk`/`.aab` com `com.fluentbridge.app://auth-callback`).
- **PowerShell 5.1:** ao encadear comandos no terminal Windows, usar `; if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE };` em vez de `&&`.
- **Workspace Limpo:** nunca deixar scripts temporários de migração/automação dentro do repositório; usar a pasta de `scratch` fora do repo para scripts descartáveis.

---

## 10. Gate Obrigatório de Verificação & Checklist de Release (`vX.Y.Z`)

Antes de finalizar qualquer entrega de código:
1. `node --check` em todos os arquivos `.js`, `.mjs`, `.cjs` modificados (Worker, Electron, scripts).
2. `npx tsc --noEmit` (**0 erros**).
3. `npx vitest run src` (**100% verde**, sem pular ou relaxar asserções).
4. `npm run build` (**0 erros**, **0 avisos Rollup**, **0 chunks > 500 kB**).
5. `npx playwright test` (quando houver mudança de UI, rotas, auth, fluxos E2E ou release).

Para publicar uma nova versão (`vX.Y.Z`):
- **Regra Obrigatória de Versionamento Semântico (SemVer) — sempre incrementar a tag conforme o escopo:**
  - **Patch (`X.Y.Z+1`, ex.: `19.0.0 → 19.0.1`):** pequenas alterações (correções de bugs, ajustes pontuais de UI/UX, hotfixes ou documentação).
  - **Minor (`X.Y+1.0`, ex.: `19.0.1 → 19.1.0`):** atualizações médias (novas funcionalidades ou melhorias relevantes de módulo).
  - **Major (`X+1.0.0`, ex.: `19.1.0 → 20.0.0`):** atualizações grandes (novos ciclos completos ou grandes reformas arquiteturais).
- Sincronizar versão em `package.json`, `src/config/appConfig.ts`, `public/version.json`, `cloudflare-worker/worker.js` (`/api/health`), `e2e/fluentbridge.spec.ts` (links de download), `CHANGELOG.md`, `README.md` e `docs/*`.
- Deploy do Worker (`Push-Location cloudflare-worker; npx wrangler deploy; Pop-Location`) + deploy do Pages (`npx wrangler pages deploy dist --project-name fluentbridge --branch main --commit-dirty=true`).
- Smoke-test ao vivo em `GET /api/health` e nos novos endpoints.
- Commit em `main` e criação/push da tag `vX.Y.Z`.
- **Acompanhamento Obrigatório até o Final (Deploy & GitHub Actions):**
  - **Nunca encerrar uma tarefa ou entrega** enquanto houver deploy em andamento ou workflows do GitHub Actions em `queued` / `in_progress`.
  - Acompanhar ativamente **todos** os workflows disparados (tanto o push na branch `main` quanto o push da tag `vX.Y.Z`) usando `gh run watch <run-id> --exit-status` e `gh run list --limit 5` até que **100% dos jobs concluam com `completed / success`**.
  - Caso qualquer job falhe (em `main` ou na tag), inspecionar os logs com `gh run view <run-id> --log-failed`, corrigir a causa raiz, revalidar localmente, fazer novo push e acompanhar novamente até **tudo ficar verde de ponta a ponta**.
  - Só reportar conclusão ao usuário depois de confirmar simultaneamente: (1) Worker + Pages respondendo ao vivo (`/api/health`), e (2) todos os runs do GitHub Actions concluídos com `success`.

---

## 11. Reestruturação Curricular & Pedagogia (`Ciclo 6+`) — Regras Obrigatórias

> **Documento de execução:** [`docs/06-PLANO-REESTRUTURACAO-CURRICULAR.md`](./docs/06-PLANO-REESTRUTURACAO-CURRICULAR.md).
> Estas regras valem para **qualquer** alteração de currículo, vocabulário, progressão, checkpoint, scoring ou Tutor IA, mesmo fora do Ciclo 6. Elas existem para impedir a regressão ao modelo "catálogo de conteúdo" (ordem histórica, repetição caótica, progresso por conclusão).

### 11.1 Invariantes de currículo (nunca relaxar)

- **150 unidades por idioma**, **30 por nível CEFR** (`A1–C1`), sendo **147 de currículo + 3 de `idiomsSlangExpansion.ts`**.
- **Zero `titlePt` duplicado** dentro do mesmo idioma e **zero `exampleEn` genérico** (`isMetaFallbackExample`); todo `exampleEn` deve conter a palavra do card (`exampleMatchesWord`).
- **Nenhuma unidade pode ficar com menos de 3 cards** de vocabulário.
- **Nenhuma asserção existente pode ser afrouxada, pulada ou removida** para "fazer passar". Se um invariante quebrar, o código está errado.

### 11.2 Vocabulário: dono único, teto e reciclagem

- **Uma palavra tem um dono por idioma.** A primeira unidade que a introduz é a dona; toda aparição posterior **deve** ser marcada `isRecycled: true` + `recycledFromTitle`, e **nunca** contar como item novo.
- **Teto de itens novos por unidade** (`NEW_ITEM_CAP`): `A1/A2 = 6`, `B1 = 7`, `B2 = 8`, `C1 = 9`. O `vocab_intro` só exibe cards donos, respeitando o teto.
- **Reciclagem espaçada:** uma repetição só pode ser promovida a partir de `MIN_RECYCLE_GAP` (`A1/A2 = 4`, `B1 = 5`, `B2/C1 = 6` unidades). Repetição imediata (unidade seguinte) é proibida no `vocab_intro`.
- **Dedupe marca, não apaga.** Cards repetidos permanecem na unidade e no SRS como revisão; remover quebra o invariante de ≥ 3 cards.
- **Proibido** criar vocabulário "de enchimento" para atingir contagem. Card sem uso real no texto da unidade deve ser removido ou justificado.

### 11.3 Ordenação e pré-requisitos

- **A ordem da trilha nunca pode depender da ordem de `import`/concatenação de arrays.** Toda ordenação passa por `planCurriculum` (determinístico, com desempate estável por `id`).
- **`prerequisiteConcepts` é contrato.** Se declarado, o planejador deve respeitar ou registrar `diagnostics.prerequisiteOverrides` com motivo.
- **Toda unidade nova deve declarar** `conceptKey` e `prerequisiteConcepts` (ou herdar do syllabus do idioma).
- **Ciclos de pré-requisito não podem lançar exceção em produção**: registrar diagnóstico e degradar para ordenação por rank.
- **Gate de avanço padrão é `soft`** (selo + confirmação). `strict` só por configuração de escola/tenant ou opt-in do usuário. **Nunca** esconder ou bloquear unidade já concluída.

### 11.4 Perfil de texto por CEFR

- Todo texto pedagógico deve respeitar `TEXT_PROFILE` (`src/utils/curriculum/textProfile.ts`): reading `A1 40–70 · A2 70–120 · B1 150–250 · B2 280–400 · C1 450–650` palavras.
- **É proibido rotular como B2/C1** uma unidade cujo texto de leitura esteja no perfil de A1/A2. Se o conteúdo ainda não foi authored, marcar `textProfilePending` e exibir "conteúdo em expansão" na UI.
- **É proibido simular texto longo** concatenando frases soltas, glossários ou exemplos de vocabulário. Leitura extensiva é conteúdo autoral (`extensive_reading`), com questões de literal, inferência, vocabulário em contexto e propósito.

### 11.5 Imersão e idioma

- **B2/C1 de qualquer idioma (exceto `pt`) devem estar 100% no idioma-alvo** em `question`, `options`, `explanation`, `hintTip` e `contextPt`.
- **Português PLE (`pt`) mantém imersão invertida:** `A1–B1` com andaime em inglês; `B2–C1` 100% em português.
- **Strings de UI** devem vir de `immersion.ts`/`i18n.ts`; nunca hardcoded em unidade B2/C1.
- O teste de imersão deve usar **detector de idioma real** (`languageDetector.ts`), não apenas uma lista de 4 frases-boilerplate.

### 11.6 Checkpoints cumulativos

- **Todo módulo termina em checkpoint de avaliação real**, com `≥ 10` itens (A1/A2) ou `≥ 12` (B1–C1), cobrindo **todas** as unidades do módulo.
- **Proibido** botão/ação que conclua checkpoint com `score = 100` sem responder. `onComplete` só recebe score calculado.
- Nota mínima (`CHECKPOINT_PASS`): `A1/A2 = 70`, `B1 = 75`, `B2/C1 = 80`.
- Refazer checkpoint **não** farma XP; bônus é idempotente por `checkpointId`.
- Checkpoint deve alimentar `masteryByConcept` e o banco de erros.

### 11.7 Motor de domínio e scoring

- **Proibido ganho fixo de skill** (ex.: `+7` por lição). Todo delta deriva de `scoreLesson(stats, level)` com `accuracy`, `hintsUsed`, tempo e falhas.
- **Toda lição deve emitir telemetria** (`total`, `correct`, `incorrect`, `hintsUsed`, `byStepType`, `failedStepIds`) para `onCompleteLesson`.
- **Domínio por conceito** (`masteryByConcept`) é a fonte de verdade para recomendação, placement e certificação.
- **Certificado de nível** exige: 30/30 unidades + checkpoint final aprovado + domínio médio do nível `≥ 0.7`.
- **Idempotência:** reprocessar o mesmo evento/lição não pode alterar o estado.

### 11.8 Speaking e pronúncia

- **`correct` só com similaridade mínima** entre transcrição e frase-alvo (`SPEAKING_PASS`: `A1 0.5`, `A2 0.55`, `B1 0.6`, `B2 0.7`, `C1 0.75`).
- **STT sem confiança não pontua.** Retornar feedback e pedir repetição.
- **Modo acessível** deve permitir avaliação por texto digitado, com o mesmo limiar.
- Nunca conceder XP por áudio vazio, ruído ou transcrição irrelevante.

### 11.9 Tutor IA

- **O prompt deve sempre incluir**: idioma, nível, cenário/persona, `canDoPt` da unidade, vocabulário-alvo, gramática-alvo, modelo do aluno (palavras fracas + erros com tag) e schema de saída.
- **O tutor deve responder no idioma-alvo** em níveis de imersão; fora deles, pode glosar em PT.
- **Correção máxima de 1 erro por turno**, com `errorTag` + reescrita.
- **Proibido** prompt genérico de roleplay sem contexto curricular.
- **Proibido** banco de falas canned que simula conversa quando a IA está indisponível. O modo offline deve ser explícito (`TutorOfflineBanner`) e oferecer drill da unidade (`tutorOfflineDrill.ts`).

### 11.10 Missões de roleplay

- **Proibido concluir missão por uma única palavra-chave.** A avaliação usa `tutorMissionRubric` com `speechAct` + grupos de slots + `minWords`/`mustAskQuestion`.
- **Casos negativos são obrigatórios nos testes** (ex.: "eu não quero a conta" não conclui "pedir a conta").
- `evaluateScenarioMissions` só pode existir como wrapper compatível de `legacyGoalToRubric`, nunca como avaliador principal.

### 11.11 Taxonomia de erro

- Todo erro detectado deve receber `ErrorTag` (`tense`, `article`, `preposition`, `word_order`, `agreement`, `register`, `vocabulary`, `spelling`, `pronunciation`, `unknown`) e ser persistido em `MistakeEntry.errorTag`.
- Reincidência deve ser agregada (`getRecurringErrorTags`) e injetada no prompt do tutor e nas recomendações.
- As 10 regras PT→EN/ES/FR/DE atuais permanecem como `KNOWN_PITFALLS`; não podem ser removidas sem substituto equivalente ou superior.

### 11.12 Conteúdo novo (autoria)

- Toda unidade/passagem nova deve passar por `npm run curriculum:audit` e pelos testes de perfil de texto, imersão e vocabulário.
- **Nada de mídia pesada no bundle.** Vídeos/áudios vão para o R2 (`fluentbridge-media`).
- Scripts não-latinos: preservar `dir="rtl"` (`ar`, `he`), Niqqud (`he`), modo Kana (`ja`) e etapas `script_phonics` no A1.
- Toda unidade deve manter o mínimo de etapas exigido pelo teste de integridade (`tip`, `listening`, `reading`, `speaking`, `writing_free` e `writing_builder` ou `dictation`+`story`).

### 11.13 Migração e compatibilidade

- Campos novos em `Topic`, `LessonStep`, `VocabCard`, `UserProfile` e `MistakeEntry` são **opcionais**.
- Toda migração de estado é pura, versionada (`curriculumSchemaVersion`) e testada com estado "v0".
- `mergePlatformStates` deve preservar: maior `masteryByConcept`, checkpoint aprovado, submissões `reviewed` e tombstones.
- Feature flags em `src/config/curriculumFlags.ts`; cada fase deve poder ser desligada sem reverter código.

### 11.14 Observabilidade e auditoria

- `npm run curriculum:audit` é obrigatório antes de cada release que toque currículo/tutor.
- O script deve falhar (exit 1) se qualquer KPI da Seção 1.3 do `docs/06` regredir.
- Métricas mínimas: duplicação cross-topic, novos/unidade, comprimento por nível, vazamento de PT em B2/C1, distribuição de etapas, cobertura de pré-requisitos, cobertura de checkpoint.
- Logs de planejamento devem registrar tempo (`performance.now`) e diagnósticos (ciclos, overrides, unidades pendentes de texto).

### 11.15 Regras por processo de melhoria (checklist operacional)

| Processo | Obrigações específicas |
|---|---|
| **Adicionar/editar vocabulário** | Rodar ledger; declarar dono; marcar reciclagem; respeitar cap e gap; rodar `vocabLedger.test.ts` e auditoria. |
| **Adicionar/reordenar unidade** | Declarar `conceptKey` + `prerequisiteConcepts`; passar `curriculumPlanner.test.ts`; garantir 150/30 e `titlePt` único. |
| **Criar checkpoint** | Gerar via `checkpointEngine`; ≥ 10/12 itens; cobrir todas as unidades; `correctIndex` válido; teste de reprovação e refazer. |
| **Alterar scoring** | Derivar de `scoreLesson`; testar idempotência; migrar estado; nunca reintroduzir delta fixo. |
| **Alterar prompt do tutor** | Incluir contexto da unidade + modelo do aluno; atualizar schema; testar parse e fallback; medir tokens. |
| **Adicionar regra de erro** | Mapear para `ErrorTag`; adicionar caso positivo e negativo; garantir que não quebra os demais idiomas. |
| **Alterar missão** | Usar rubrica com `speechAct` + slots; testar negação; medir progresso parcial. |
| **Adicionar etapa de lição** | Atualizar `LessonStep`, `LessonStepRenderer`, `collectPracticedSkills`, telemetria, testes de integridade e bundle. |
| **Alterar texto B2/C1** | Rodar detector de idioma; garantir 0 PT (exceto `pt`); validar perfil de comprimento. |
| **Release do ciclo** | Seguir Seção 10 + Seção 12; atualizar `docs/06` (fase marcada) e `CHANGELOG.md`. |

---

## 12. Gate de Verificação do Ciclo 6 (obrigatório)

Antes de concluir **qualquer** fase do `docs/06`, executar na ordem:

1. `node --check` em `.js/.mjs/.cjs` modificados.
2. `npx tsc --noEmit` — **0 erros**.
3. `npx vitest run src` — **100% verde** (sem `skip`, sem asserção afrouxada).
4. `npm run curriculum:audit` — **KPIs da fase atingidos** (exit 0).
5. `npm run build` — **0 erros**, **0 avisos Rollup**, **0 chunks > 500 kB**.
6. `npx playwright test` — quando houver mudança de UI, rota, gate ou fluxo E2E.
7. Verificação de migração: carregar um estado "v0" e confirmar que nada é perdido.
8. `git diff --stat` revisado: nenhum script temporário, nenhum segredo, nenhum arquivo de scratch no repo.

### 12.1 Thresholds bloqueantes da auditoria

| Métrica | Limite |
|---|---|
| Cards "novos" duplicados (cross-topic) | ≤ 5% por idioma |
| Repetições sem `isRecycled` | 0 |
| Itens novos/unidade acima do cap | 0 |
| Unidades B2/C1 com PT pedagógico (exceto `pt`) | 0 |
| Módulos sem checkpoint | 0 |
| Checkpoints com < 10 itens | 0 |
| Unidades com < 3 cards | 0 |
| Unidades com texto abaixo do perfil mínimo | 0 nas ondas concluídas |
| Ciclos de pré-requisito não resolvidos | 0 (ou documentados) |
| Chunks JS > 500 kB | 0 |

### 12.2 CI

- Job `curriculum-audit` obrigatório a partir da Fase 2.
- Job `e2e-playwright` existente deve incluir as specs `curriculum-progression`, `checkpoint-flow` e `tutor-pedagogy`.
- O job `secret-scan` permanece ativo e bloqueante.
- Nenhum merge em `main` com job vermelho; nenhuma tag `vX.Y.Z` sem todos os runs `completed / success`.

### 12.3 Critério de parada

Se a auditoria não melhorar o KPI da fase, **não avançar** para a próxima fase. Investigar causa-raiz, ajustar implementação e revalidar. Nunca "compensar" um KPI ruim alterando o threshold do script.
