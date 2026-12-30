<!-- @file docs/06-PLANO-REESTRUTURACAO-CURRICULAR.md — Plano mestre definitivo de reestruturação curricular e pedagógica do FluentBridge Academy: Ciclo 6 concluído (F0–F11) + Revisão completa dos 17 idiomas + Plano Definitivo Ciclo 7 (Matriz Coesa por Idioma, estilo Busuu/Duolingo). -->

# 06 — Plano de Reestruturação Curricular & Pedagógica (`Ciclos 6–10`)

> **Resumo Rápido (`v25.0.0` em produção): Feito vs. Falta**
> - ✅ **Concluído em produção (`b4dc659`, tag `v25.0.0`):** Ciclo 6 (`F0–F11`), Ciclo 7 (`M0–M5`), Ciclo 8 (`C8.1–C8.3`), **Ciclo 9 (`v24.9.0`: `CUR-08`, `CUR-AUD-05`, `curriculumGateMode` por escola, `review:export`)** e **Ciclo 10 (`v25.0.0`: `0` módulos `<5`, arcos temáticos A1→C1, `CUR-AUD-02` `germNordMixed 2.007 → 1.432`, `checkpointEngine` `0` inválidos)**. `2.537` unidades, `17.740+` palavras únicas, `textProfilePending=0`, `ptLeakCount=0`, `935` questões CAT, `100` simulados `300/300/300/300`.
> - ⏳ **O que ainda falta (ver [docs/03](./03-AUDITORIA-360-E-ANALISE-DE-MERCADO.md) §3.1):** **`CUR-AUD-01`** (`P1`, revisão nativa assinada 17/17 em `docs/08` via `reports/native-review/`) e **`CUR-AUD-03c`** (`P3` opcional: revisão editorial `dictation` vs `story` e limpeza futura de `af-taboo-register-b2`).

> **Navegação Rápida (6 Partes)**
> - **[Parte I — Visão, Diagnóstico & Arquitetura-Alvo (§1–§4)](#parte-i--visão-diagnóstico--arquitetura-alvo)**
> - **[Parte II — Fases Concluídas & Validadas (`F0–F7` · `v19.1.0 → v21.0.0`, §5–§12)](#parte-ii--fases-concluídas--validadas-f0f7--v1910--v2100)**
> - **[Parte III — Fases `F8–F11` Concluídas (`F8 v4`, `F9`, `F10`, `F11`, §13–§16)](#parte-iii--próximas-fases-em-execução-f8f11)**
> - **[Parte IV — Governança, Execução, Qualidade & Rastreabilidade (§17–§23)](#parte-iv--governança-execução-qualidade--rastreabilidade)**
> - **[Parte V — Anexos Técnicos, Histórico Consolidado & Radar Curricular (§24–§28)](#parte-v--anexos-técnicos-histórico-consolidado--radar-curricular)**
> - **[Parte VI — Revisão Completa dos 17 Idiomas & Plano Definitivo `Ciclo 7` (§29–§32)](#parte-vi--revisão-completa-dos-17-idiomas--plano-definitivo-ciclo-7)**

---

## Painel Executivo de Status (`F0–F11`)

| Fase | Versão | Status | Resumo / Pendências Atuais |
|---|---|---|---|
| **F0** | `v19.1.0` | ✅ Concluída & validada | Auditoria `npm run curriculum:audit`, flags em `curriculumFlags.ts`, CI bloqueante. |
| **F1** | `v19.1.0` | ✅ Concluída & validada | `vocabLedger.ts`: dono único, teto `6/6/7/8/9`, reciclagem espaçada (`isRecycled`). |
| **F2** | `v19.1.0` | ✅ Concluída & validada | `curriculumPlanner.ts`: ordenação determinística, `canDoPt`, cobertura ≥ `96,7%`, gate `soft`. |
| **F3** | `v20.0.0` | ✅ Concluída & validada | `masteryEngine.ts`: `scoreLesson` sem `+7`, `masteryByConcept`, `SPEAKING_PASS`. |
| **F4** | `v20.0.0` / `v21.0.0` | ✅ Concluída & validada | `checkpointEngine.ts`: checkpoints reais (`≥10/12`), distratores sintáticos balanceados. |
| **F5** | `v20.3.0` / `v22.0.0` | ✅ **Concluída & validada (`85/85`)** | `extensive_reading` 100% em B1–C1 (`1.530` u.) + passagens autorais A1 (`42–65w`) e A2 (`75–110w`) nos 17 idiomas (`1.020` u.) + `countWords` CJK → `85/85` `reading.p50` dentro de `TEXT_PROFILE` no `curriculum:audit`. |
| **F6** | `v21.0.0` | ✅ Concluída & ativada | `CURRICULUM_FLAGS.immersion = true` (`34/34` `17 × {B2, C1}`), conectado ao runtime, `0` vazamentos nos `1.020` tópicos B2/C1 (`pt` invertido preservado). |
| **F7** | `v21.0.0` | ✅ Concluída & ativada | `CURRICULUM_FLAGS.exerciseMix = true` (`85/85` `17 × 5`), `2.550/2.550` conforme Matriz §12.1, `paraphrase` coerente, `dictation` preservado em A2/B1. |
| **F8** | `v22.0.0` / `v22.0.3` | ✅ **Concluída, corrigida (`49/49`) & ativa (`F8 v4`, flag `true`)** | Tutor IA Pedagógico (`F8.0`–`F8.9`) + hotfix `v22.0.3` (`H01–H14`: 17 idiomas × 5 CEFR × 4 perfis = `49/49` em `reports/f8-simulation-17langs-report.json`, persistência `addConfirmedTutorMistake`, isolamento de cenários livres, anti-double-scoring e `CURRICULUM_FLAGS.tutorPedagogy = true`). |
| **F9** | `v22.1.0` | ✅ **Concluída & ativa (flag `tutorOfflineDrill = true`)** | Fallback offline honesto (`tutorOfflineDrill.ts`, `TutorOfflineBanner`, `TutorOfflineDrillCard`, sem banco canned) + rollback isolado (`legacyTutorFallback.ts`) e XP proporcional (§14.3). |
| **F10** | `v23.0.0` | ✅ **Concluída & endurecida (em produção)** | `migrateState.ts` (`v0→v1→v2→v3`, `legacyInferred` conservador sem `scorePercent: 70`, `LEGACY_TOPIC_ID_ALIASES`), `certificateCriteria.ts` (ordem planejada + domínio ≥ `0.70` + checkpoint final real `!legacyInferred`), `computePlacementMasteryPlan` + opt-in explícito sem XP retroativo, `mergePlatformStates` canonizando aliases e preservando `placementSkippedTopicIds` e `curriculumSchemaVersion ≥ 3`. |
| **F11** | `v23.0.0` | ✅ **Concluída & endurecida (em produção)** | `manualChunks` (`curriculum-planner`, `vocab-ledger`, `checkpoint-engine`, `legal-docs`, `ext-{ru,ar,ja,he}-{b1b2,c1}`), hash **FNV-1a 64-bit dual-lane**, LRU cache (`cap=4`), `CHECKPOINT_POLICY_VERSION` na chave de cache, telemetria `performance.now()`, a11y (focus trap, Escape, `aria-live`, Dark Mode WCAG AA) em `PlacementTestModal`/`TrailCheckpointModal`/`CheckpointQuizView`/`ModuleAccordionCard`, mobile `390×844` sem overflow e `e2e/checkpoint-flow.spec.ts`. |

> **Escopo:** currículo (trilha), vocabulário, progressão CEFR, checkpoints, motor de domínio, Tutor IA e integração dos módulos complementares (ver §27).
> **Fora de escopo:** billing, Prof Finance, novas plataformas, redesign visual global.
> **Documento irmão obrigatório:** [`AGENTS.md`](../AGENTS.md) — Seções **11** e **12** (regras anti-regressão e gate específico deste ciclo).

---

## 0. Como usar este documento

1. Leia a Seção 2 (diagnóstico) e a Seção 4 (invariantes) **antes de escrever qualquer código**.
2. Execute as fases **na ordem de dependência** da Seção 9. Não pule a Fase 0.
3. Cada fase tem: objetivo, arquivos, passos numerados, critérios de aceitação, testes e rollback.
4. Ao concluir cada fase: rodar o gate da Seção 12 do `AGENTS.md`, atualizar `CHANGELOG.md` e este documento (marcar `[x]`).
5. Nunca relaxar asserções de teste para "fazer passar". Se um invariante quebrar, o código está errado.

---

# PARTE I — Visão, Diagnóstico & Arquitetura-Alvo

## 1. Objetivo e princípios de desenho

### 1.1 Objetivo

Transformar o FluentBridge de um **catálogo de conteúdo** em um **currículo sequenciado com avaliação real**, e de um **roleplay com LLM** em um **tutor com modelo do aluno**, sem reduzir a cobertura atual (17 idiomas, 150 unidades/idioma, 30/nível).

### 1.2 Princípios (valem para todas as fases)

| # | Princípio | Consequência prática |
|---|---|---|
| P1 | **Uma palavra tem um dono** | A primeira unidade que introduz um item é a "dona"; repetições viram `isRecycled`, nunca "novo conteúdo". |
| P2 | **Nada de ordem implícita** | A ordem da trilha vem de um planejador determinístico, nunca da ordem de `import`/concatenação. |
| P3 | **Pré-requisito é contrato** | Se a unidade declara `prerequisiteConcepts`, o app deve respeitar (ou explicar por que não). |
| P4 | **O nível mora na tarefa, não no rótulo** | B2/C1 exigem texto, tarefa e idioma de nível B2/C1; comprimento e complexidade são medidos. |
| P5 | **Progresso = evidência** | Nenhum score sobe por "concluir"; sobe por desempenho observado. |
| P6 | **Checkpoint é prova** | Só libera avanço com nota mínima e itens cumulativos. |
| P7 | **Tutor ensina a lição** | O prompt recebe vocabulário-alvo, gramática-alvo, nível e erros do aluno. |
| P8 | **Feedback é taxonômico** | Erro tem categoria, reincidência e ação pedagógica — não uma frase genérica. |
| P9 | **Offline é honesto** | Sem IA, o app admite e entrega drill; nunca finge conversa. |
| P10 | **Aditivo e reversível** | Campos novos são opcionais; migração tolera estado antigo; feature flag por fase. |

### 1.3 Métrica de sucesso do ciclo

| KPI | Baseline (medido) | Meta do Ciclo 6 |
|---|---|---|
| Repetição cross-topic não marcada (EN) | 402 palavras repetidas / 2.031 cards (~20%) + 427 repetições próximas | ≤ 5% de cards "novos" duplicados; 100% das repetições marcadas `isRecycled` |
| Itens novos por unidade | ~13,5 cards/unidade | 6–8 (A1/A2), 7–9 (B1), 8–10 (B2/C1) |
| Reading mediano por nível (palavras) | A1 26 · A2 27 · B1 26 · B2 27 · C1 25 | A1 40 · A2 80 · B1 180 · B2 320 · C1 480 |
| Etapas de compreensão B2/C1 com texto em PT | B1 81/83 · B2 27/83 | **0** |
| Checkpoints com avaliação real | 0 | 100% dos módulos |
| Score de skill por lição | `+7` fixo | delta derivado de acurácia (clamp −2…+5) |
| Speaking marcado correto | qualquer transcrição | similaridade ≥ limiar configurável |
| Tutor com contexto de unidade no prompt | não | sempre |
| Erros do tutor com categoria | 0 | 100% dos erros detectados |
| Unidades com pré-requisitos declarados | 29 (só V9 EN) | 100% do currículo (derivado + curado) |

### 1.4 Resultado medido na `v19.1.0` (F0–F2)

Auditoria executada com `npm run curriculum:audit` nos 17 idiomas, após o planejador e o ledger:

| KPI | Resultado `v19.1.0` | Situação |
|---|---|---|
| Unidades por idioma / por nível | **150 / 30** em todos os 17 idiomas | ✅ mantido |
| Cards com `exampleEn` contendo a palavra | **0 divergências** | ✅ meta |
| Repetições cross-topic sem `isRecycled` | **0** | ✅ meta |
| Cards "novos" duplicados | **0%** (limite 5%) | ✅ meta |
| Unidades acima do teto de novos itens | **0** | ✅ meta |
| Unidades com menos de 3 cards | **0** | ✅ meta |
| Cobertura de pré-requisitos (explícitos + derivados) | **96,7%** (EN e demais); **99,3%** em `pt` | ✅ meta ≥95% |
| Itens novos/unidade (média EN) | A1 5,7 · A2 5,63 · B1 6,17 · B2 6,13 · C1 6,27 | ⚠️ abaixo da meta editorial 6–10; o **teto** é respeitado e o piso será elevado por autoria de conteúdo nas Fases 5–8, **sem vocabulário de enchimento** |
| Texto de leitura mediano | A1 27 · A2 23 · B1 22 · B2 26 · C1 22 palavras (EN) | ⏳ meta completa na Fase 5 (`textProfiles` ainda `false`) |
| PT pedagógico em B2/C1 | medido, não bloqueante (81/386 steps em EN) | ⏳ meta 0 na Fase 6 |
| Checkpoints cumulativos | ainda os checkpoints atuais | ⏳ Fase 4 |
| Gate de pré-requisito | **soft**: selo "Recomendado após X" + confirmação | ✅ F2 |

> A `v19.1.0` não altera a ordem das lições já concluídas nem esconde conteúdo: o planejador só define a ordem de exibição e o gate suave só pede confirmação. Rollback: `CURRICULUM_FLAGS.plannedOrder = false` e/ou `vocabLedger = false`.

---

## 2. Diagnóstico de base (evidências medidas)

> Estes números foram obtidos por auditoria de leitura + bundle temporário fora do repositório. O script de auditoria será recriado na Fase 0.

### 2.1 Ordem e sequência

- `src/data/courseLoader.ts` concatena fontes e ordena **apenas por nível CEFR** (`sortByLevel`). Dentro do nível, vale a ordem dos arrays.
- Inglês A1 resultante: `4 temáticas → 3 gramática → 2 pronúncia → 2 expansão → 9 V4 → 10 V9`.
- A primeira unidade de gramática formal só aparece na 5ª posição.
- Existe **1** unidade de "Revisão A1" (posição 30); nenhuma revisão cumulativa intermediária.

### 2.2 Vocabulário

| Métrica (EN) | Valor |
|---|---|
| Cards | 2.031 |
| Palavras únicas | 1.023 |
| Palavras repetidas | 402 |
| Repetições no mesmo nível, ≤ 5 unidades de distância | 427 |
| Repetições no mesmo nível, distantes | 230 |
| Repetições entre níveis | 351 |

Exemplos: `actually` em 4 unidades A1 consecutivas; `I'd like` em 4; `morning` 7×; `hello` 3× em A1.

### 2.3 Carga e variedade

- ~13,5 cards/unidade (EN), ~7–8 novos após dedupe informal.
- Totais de etapas (EN): `tip 300 · listening 150 · reading 150 · fill_blank 264 · speaking 150 · writing_free 150 · matching 114 · dictation 116 · story 116 · picture_choice 60 · word_bank 60 · spot_error 89 · writing_builder 34 · minimal_pairs 16`.
- `fill_blank` = 264 para 150 unidades; mesmo mix em A1 e C1.

### 2.4 Comprimento de texto (palavras, média)

| Nível | Reading | Listening | Speaking | Writing (modelo) |
|---|---|---|---|---|
| A1 | 26 | 19 | 10 | 18 |
| A2 | 27 | 21 | 10 | 21 |
| B1 | 26 | 21 | 12 | 25 |
| B2 | 27 | 24 | 12 | 32 |
| C1 | 25 | 23 | 12 | 35 |

C1 lê o mesmo tamanho de A1. Curso completo declara **26,1 h** para A1→C1.

### 2.5 Imersão B2/C1

- B1: **81/83** etapas de compreensão com pergunta/alternativas/explicação em português.
- B2: **27/83**.
- O teste atual (`curriculum.test.ts`) só bloqueia 4 frases-boilerplate, por isso não detecta o problema.

### 2.6 Checkpoints e progresso

- `TrailCheckpointModal` é podcast/vídeo; botão "Concluir (+60 XP)" envia `score = 100` sem responder nada.
- `handleCompleteLesson` soma `+7` fixo por skill praticada.
- `useLessonSpeaking` marca `correct` e dá 20 XP para **qualquer** transcrição reconhecida.

### 2.7 Tutor IA

- Prompt é roleplay genérico; não recebe unidade, vocabulário-alvo, gramática-alvo, nível nem erros.
- Correção = 10 regex PT→EN/ES/FR/DE.
- Missão = presença de token em português (`evaluateScenarioMissions`).
- Fallback = banco fixo de falas ("Great question! Yes, we can certainly arrange that…").
- `knowledgeGraphEngine.ts` (grafo + recomendação adaptativa) existe, mas **não é usado** para ordenar/bloquear a trilha.
- `prerequisiteConcepts` existe em 29 blueprints V9 e é ignorado no carregamento.

---

## 3. Arquitetura-alvo

### 3.1 Pipeline de carga do currículo (novo)

```
fontes por idioma
   ↓
[1] buildRawBundle()                      (atual: imports + concat)
   ↓
[2] buildVocabularyLedger()               NOVO  → dono, reciclagem, contagem de novos
   ↓
[3] planCurriculum()                      NOVO  → ordena por syllabus + pré-requisitos
   ↓
[4] assignCanDoAndModules()               NOVO  → can-do, módulos, checkpoints
   ↓
[5] applyTextProfiles()                   NOVO  → valida/marca perfil de texto por nível
   ↓
[6] applyExerciseMix()                    NOVO  → injeta etapas conforme mix do nível
   ↓
[7] enrichCourseCohesion()                ATUAL → mantém glossário, phonics, visuals
   ↓
LoadedCourseBundle { topics, vocab, modules, checkpoints, ledger, diagnostics }
```

**Regra:** `LoadedCourseBundle` ganha campos **opcionais** (`modules?`, `checkpoints?`, `ledger?`, `diagnostics?`) para não quebrar consumidores existentes.

### 3.2 Novos módulos

```
src/utils/curriculum/
  vocabLedger.ts          → dono de palavra, reciclagem espaçada, teto de novos
  curriculumPlanner.ts    → ordenação determinística por syllabus + pré-requisitos
  syllabus.ts             → contrato + resolvedor de rank (heurística + overrides)
  textProfile.ts          → perfis de comprimento/complexidade por CEFR
  exerciseMix.ts          → proporções-alvo de tipos de etapa por nível
  checkpointEngine.ts     → gera prova cumulativa do módulo + correção
  contentAudit.ts         → métricas e violações (usado por script e testes)
src/utils/
  masteryEngine.ts        → domínio por conceito + delta de skill
  errorTaxonomy.ts        → classificação de erro + regras por idioma
  tutorPromptBuilder.ts   → prompt estruturado com contexto da unidade + aluno
  tutorMissionRubric.ts   → rubrica de missão (fala + slots), substitui keyword
  tutorOfflineDrill.ts    → fallback honesto baseado no vocabulário da unidade
src/data/curriculum/syllabus/
  syllabus.en.ts … syllabus.pt.ts   → overrides curados por idioma (A1/A2 primeiro)
scripts/
  curriculum-audit.mjs    → CLI de auditoria (npm run curriculum:audit)
```

### 3.3 Extensões de tipos (todas opcionais)

```ts
// src/types/learning.ts
export type ErrorTag =
  | 'tense' | 'article' | 'preposition' | 'word_order' | 'agreement'
  | 'register' | 'vocabulary' | 'spelling' | 'pronunciation' | 'unknown';

export interface ConceptMastery {
  score: number;          // 0..1
  attempts: number;
  correct: number;
  lastSeenAt: string;
  errorTags: ErrorTag[];
}

export interface CheckpointResult {
  checkpointId: string;
  moduleId: string;
  level: CEFRLevel;
  scorePercent: number;
  passed: boolean;
  attempts: number;
  completedAt: string;
}

export interface LessonAttemptStats {
  total: number;
  correct: number;
  incorrect: number;
  hintsUsed: number;
  byStepType: Partial<Record<LessonStep['type'], { total: number; correct: number }>>;
  failedStepIds: string[];
}

// Topic
syllabusOrder?: number;
canDoPt?: string;
textProfile?: { readingWords: number; listeningWords: number; level: CEFRLevel };

// UserProfile
masteryByConcept?: Record<string, ConceptMastery>;
checkpointResults?: Record<string, CheckpointResult>;
lessonAttemptLog?: Array<{ topicId: string; at: string; accuracy: number; stats: LessonAttemptStats }>;
curriculumSchemaVersion?: number;
```

`MistakeEntry` ganha `errorTag?: ErrorTag` e `conceptKey?: string`.

### 3.4 Novas etapas de lição (aditivas)

```ts
export interface ExtensiveReadingStep {
  id: string;
  type: 'extensive_reading';
  title: string;
  paragraphs: string[];
  glossary: GlossWord[];
  questions: Array<{ prompt: string; options: string[]; correctIndex: number; explanation: string }>;
  targetWords: string[];
  wordCount: number;
}

export interface ParaphraseStep {
  id: string;
  type: 'paraphrase';
  promptPt: string;
  sourceSentence: string;
  targetMeaning: string;
  acceptedKeywords: string[];
  modelAnswer: string;
  explanation: string;
}
```

Adicionar ao union `LessonStep`, ao `LessonStepRenderer`, ao `collectPracticedSkills` e aos testes de integridade.

---

## 4. Invariantes não negociáveis

> Violar qualquer item abaixo = PR reprovado, independentemente de testes verdes.

1. **150 unidades/idioma, 30 por nível** (147 currículo + 3 idioms), `titlePt` único no idioma, `exampleEn` contendo a palavra.
2. **Nenhum card novo duplicado** entre unidades: a partir da Fase 1, todo repeat cross-topic é `isRecycled: true`.
3. **Nenhuma unidade pode ficar com < 3 cards** (teste existente) — dedupe marca, não apaga.
4. **Ordem determinística**: mesma entrada ⇒ mesma saída, em qualquer máquina/execução.
5. **Pré-requisito declarado é respeitado** pelo planejador (ou registrado em `diagnostics.prerequisiteOverrides` com motivo).
6. **B2/C1 com texto em português em pergunta/alternativa/explicação = falha de build/teste.**
7. **Checkpoint sem nota real = bug**; o botão "concluir sem responder" não pode existir.
8. **Nenhum ganho de skill fixo** (`+7`) em código de produção.
9. **Speaking só é `correct` com similaridade mínima** entre transcrição e alvo.
10. **Prompt do tutor sempre inclui** unidade, vocabulário-alvo, nível e modelo do aluno.
11. **Missão não pode ser concluída por uma única palavra-chave**; rubrica com fala + slots.
12. **Fallback do tutor não simula conversa**; deve declarar modo offline e oferecer drill.
13. **Toda fase mantém** `tsc --noEmit` 0 erros, Vitest 100% verde, build com 0 chunks > 500 kB.
14. **Migração de estado**: usuário antigo (sem os campos novos) continua funcionando; campos novos são opcionais.

---

# PARTE II — Fases Concluídas & Validadas (`F0–F7` · `v19.1.0 → v21.0.0`)

## 5. Fase 0 — Instrumentação, baseline e feature flags

> **✅ Concluída na `v19.1.0`.** Entregues: `scripts/curriculum-audit.mjs`, `src/utils/curriculum/contentAudit.ts`, `src/config/curriculumFlags.ts`, `curriculumBaseline.test.ts`, job `curriculum-audit` no CI e `reports/` ignorado no git. O job é **bloqueante** desde a F2 (como previsto).

**Depende de:** nada.
**Entrega:** script de auditoria + testes de snapshot + flags.
**Versão sugerida:** entra junto com a `v19.1.0`.

### 5.1 Passos

1. Criar `scripts/curriculum-audit.mjs`:
   - Carrega os 17 idiomas via bundle (esbuild ou `tsx` — seguir padrão dos scripts existentes; nunca importar `.ts` direto no Node sem transpile).
   - Calcula: cards, únicos, repetidos, repetições próximas, novos por nível, comprimento p50/p90 por tipo/nível, vazamento de PT em B2/C1, distribuição de tipos de etapa, cobertura de `conceptKey`/`prerequisiteConcepts`, cobertura de checkpoint por módulo.
   - Saída: JSON em `reports/curriculum-audit.json` (ignorado no git) + resumo no stdout.
   - Exit code 1 se qualquer threshold da Seção 1.3 regredir.
2. Adicionar `package.json`:
   - `"curriculum:audit": "node scripts/curriculum-audit.mjs"`
   - `"test:curriculum": "vitest run src/utils/__tests__/curriculum src/utils/__tests__/curriculumAudit.test.ts"`
3. Criar `src/utils/curriculum/contentAudit.ts` com funções puras reutilizáveis pelo script e pelos testes (o script importa o bundle transpilado; os testes importam direto).
4. Criar `src/config/curriculumFlags.ts`:
   ```ts
   export const CURRICULUM_FLAGS = {
     vocabLedger: true,
     plannedOrder: true,
     masteryScoring: true,
     cumulativeCheckpoints: true,
     textProfiles: true,
     exerciseMix: true,
     tutorPedagogy: true,
   } as const;
   ```
   Cada fase verifica sua flag; permite rollback sem reverter código.
5. Congelar baseline em `docs/06` (Seção 2) e em um teste de snapshot `curriculumBaseline.test.ts` que **documenta** os números atuais (não falha; serve de diff consciente).
6. Adicionar ao CI (`.github/workflows/*`) o job `curriculum-audit` (não bloqueante na Fase 0; bloqueante a partir da Fase 2).

### 5.2 Critérios de aceitação

- `npm run curriculum:audit` roda em < 90 s e imprime os 17 idiomas.
- `npx vitest run src/utils/__tests__/curriculum` continua verde.
- Nenhuma mudança de comportamento visível ao aluno.

### 5.3 Rollback

- Remover o script/CI job. Flags ficam `false`.

---

## 6. Fase 1 (P0) — Vocabulário: dono único, teto e reciclagem espaçada

> **✅ Concluída na `v19.1.0`.** Entregues: `src/utils/curriculum/text.ts`, `src/utils/curriculum/vocabLedger.ts`, integração no `courseLoader` (após a coesão) e cap aplicado no `LessonPlayer` (`getVocabIntroCards`). Nenhum card é removido; excedentes e repetições ficam na unidade/SRS como prática. Testes: `vocabLedger.test.ts` (17 idiomas + casos sintéticos). **Resultado:** 0 repetições sem `isRecycled` e 0% de novos duplicados.

**Depende de:** F0.
**Objetivo:** eliminar a sensação de repetição e controlar carga cognitiva.
**Versão:** `v19.1.0` (minor).

### 6.1 Desenho

`buildVocabularyLedger(languageCode, topics, vocab)` percorre as unidades **na ordem planejada** (por isso depende da F2 para o resultado ideal; na F1 usa a ordem atual e é reexecutado após a F2).

Para cada card, na ordem:
1. Normaliza `word` (`normalizeWordKey`, já existe em `courseCohesion`).
2. Se a palavra já tem dono:
   - marca `isRecycled = true`, `recycledFromTitle = <titlePt do dono>`, `strength = 'weak'`.
   - **não** entra na contagem de "novos".
   - se a distância até a última aparição for `< MIN_RECYCLE_GAP[level]`, adiciona a `deferredRecycles` e só promove quando a distância for suficiente (ou marca como "revisão imediata" e mantém fora do `vocab_intro`).
3. Se é inédita: vira dono, entra em `newWords` da unidade.

Depois:
- `vocab_intro` de cada unidade recebe **apenas** cards donos, limitados a `NEW_ITEM_CAP[level]` (6 A1/A2, 7 B1, 8 B2, 9 C1).
- Cards excedentes permanecem na unidade como `isRecycled: true` (prática), mas não no intro.
- Nenhum card é removido (invariante 3).

Constantes em `src/utils/curriculum/vocabLedger.ts`:

```ts
export const NEW_ITEM_CAP: Record<CEFRLevel, number> = { A1: 6, A2: 6, B1: 7, B2: 8, C1: 9 };
export const MIN_RECYCLE_GAP: Record<CEFRLevel, number> = { A1: 4, A2: 4, B1: 5, B2: 6, C1: 6 };
```

### 6.2 Integração

1. Em `enrichCourseCohesion`, chamar o ledger **antes** de montar `vocabByTopic`/`vocab_intro`.
2. Propagar `ledger` em `LoadedCourseBundle.ledger` (opcional) com `owners`, `recycled`, `newWordsPerTopic`, `violations`.
3. Ajustar `vocabUnlock`/SRS: cards `isRecycled` entram como revisão (não como "novo aprendizado").
4. Garantir que `mergeCourseVocab` continue deduplicando **dentro do tópico** (já faz) e que o ledger rode depois dele.

### 6.3 Testes (`vocabLedger.test.ts`)

- Cada palavra tem exatamente 1 dono por idioma.
- `isRecycled` verdadeiro para toda repetição cross-topic.
- `vocab_intro` nunca excede `NEW_ITEM_CAP`.
- Unidade continua com ≥ 3 cards.
- Nenhuma reciclagem com distância < `MIN_RECYCLE_GAP` no `vocab_intro`.
- Determinismo: rodar 2× produz arrays idênticos.
- Roda para os 17 idiomas (parametrizado).

### 6.4 Critérios de aceitação

- `curriculum:audit` mostra "cards novos duplicados" ≤ 5% (EN) e 0 sem `isRecycled`.
- Teste de currículo existente permanece verde.
- Nenhum chunk novo > 500 kB.

### 6.5 Riscos

- **Perder cobertura de vocabulário** se o cap esconder palavras úteis → mitigação: cards continuam na unidade e no SRS; só saem do intro.
- **Dedupe agressivo em turco/hebraico/norueguês/dinamarquês** (currículo mais compacto) → rodar auditoria e, se necessário, cap maior via override por idioma.

---

## 7. Fase 2 (P0) — Planejador curricular, pré-requisitos e can-do

> **✅ Concluída na `v19.1.0`.** Entregues: `syllabus.ts`, `syllabus.en.ts` (30 IDs curados por nível), `curriculumPlanner.ts`, campos opcionais em `Topic` (`moduleId`, `syllabusOrder`, `canDoPt`, `derivedPrerequisiteConcept`), integração no `courseLoader`, gate **soft** em `LearningPath`/`ModuleAccordionCard` com `ConfirmDialog` e E2E `curriculum-progression.spec.ts`. Os 16 idiomas sem syllabus curado usam rank derivado determinístico; ciclos degradam com diagnóstico, nunca lançam. **Resultado:** 96,7% de cobertura de pré-requisitos (99,3% em `pt`), 30 módulos por idioma e ordem estável nos 17 idiomas.

**Depende de:** F0 (e reexecuta F1).
**Objetivo:** ordem pedagógica determinística; módulos com começo/meio/fim.
**Versão:** `v19.1.0`.

### 7.1 Contrato de syllabus

```ts
// src/utils/curriculum/syllabus.ts
export interface SyllabusEntry {
  conceptKey: string;          // ex.: 'present_simple_be'
  labelPt: string;
  level: CEFRLevel;
  rank: number;                // ordem dentro do nível
  prerequisites: string[];
  canDoPt: string;             // "apresentar-se e dizer de onde é"
  match: {
    conceptKeys?: string[];
    titleIncludes?: string[];  // fallback heurístico
    tipTitles?: string[];
    stepTypes?: LessonStep['type'][];
  };
}
export interface Syllabus { languageCode: LanguageCode; entries: SyllabusEntry[]; }
```

### 7.2 Resolvedor de rank (híbrido, seguro)

1. **Curado** (preferencial): `src/data/curriculum/syllabus/syllabus.<lang>.ts` com entradas A1/A2 (fase 2a) e B1 (fase 2b).
2. **Derivado** (fallback): para unidades sem entrada curada, calcula rank por:
   - ordem dos pré-requisitos (`topologicalSort`);
   - categoria do primeiro `tip` (`grammar` antes de `pronunciation` antes de `culture`);
   - presença de `conceptKey` (V9) e `prerequisiteConcepts`;
   - desempate estável por `topic.id` (nunca por índice de array).
3. Unidades sem qualquer sinal vão para o fim do nível, preservando ordem estável por `id`.

### 7.3 Algoritmo

```
planCurriculum(topics, syllabus):
  para cada nível A1..C1:
    nodes = units do nível
    edges = pré-requisitos (explícitos + derivados do syllabus)
    ordenados = topologicalSort(nodes, edges, tiebreak=rank,then=id)
    se ciclo: registrar diagnostics.cycles[] e cair para sort por rank
    atribuir syllabusOrder = índice global
  retornar { topics: reordenados, diagnostics }
```

**Nunca** lançar exceção por ciclo em produção: registrar e degradar.

### 7.4 Módulos e can-do

1. `assignCanDoAndModules(topics, syllabus)`:
   - cada unidade recebe `canDoPt` (do syllabus; fallback: `titlePt`).
   - módulos passam a ser **quebras semânticas**, não `chunk(4)` cego: fechar módulo quando o próximo `conceptKey`/rank indicar novo bloco (ou a cada 4–6 unidades, configurável).
   - `moduleId = '<lang>-<level>-m<nn>'` estável.
2. `buildCourseModules` passa a consumir `topic.moduleIndex`/`moduleId` quando presentes; mantém fallback `chunk(4)`.

### 7.5 Gates de pré-requisito

1. `LearningPath` passa a calcular `getUnitPrerequisiteStatus` para cada unidade.
2. Comportamento padrão (`checkpointGateMode: 'soft'`):
   - unidade com pré-requisito faltante mostra selo "Recomendado após X";
   - clique abre `ConfirmDialog` explicando e permitindo "praticar mesmo assim".
3. `strict` (novos usuários / escolas): bloqueia até concluir pré-requisito.
4. **Nunca** bloquear unidade já concluída nem esconder conteúdo de usuário existente.

### 7.6 Testes (`curriculumPlanner.test.ts`)

- Determinismo (mesma entrada ⇒ mesma saída) nos 17 idiomas.
- Nenhum pré-requisito aparece depois do dependente (quando resolvível).
- Ciclo sintético ⇒ não lança, registra diagnóstico.
- `syllabusOrder` é 0..N-1 sem buracos.
- A1 EN: primeira unidade de gramática aparece antes da 5ª posição (asserção de produto).
- 30/nível preservado.

### 7.7 Critérios de aceitação

- Auditoria: `% unidades com pré-requisitos` ≥ 95%.
- Nenhuma unidade "gramática avançada" antes de sua base no A1/A2 (checklist curado).
- `LearningPath` mostra selo de recomendação; nenhum usuário perde acesso.
- E2E: `e2e/curriculum-progression.spec.ts` cobre selo + override.

### 7.8 Rollback

`CURRICULUM_FLAGS.plannedOrder = false` ⇒ `sortByLevel` antigo.

---

## 8. Fase 3 (P0) — Motor de domínio e scoring baseado em evidência

> **✅ Concluída na `v20.0.0`.** Entregues: `src/utils/curriculum/masteryEngine.ts`, `LessonTelemetry`, `applyLessonMastery`, `scoreLesson` clamp −2…+5, `masteryByConcept`, `lessonAttemptLog` cap 200, `curriculumSchemaVersion=1`, `SPEAKING_PASS`, `MistakeEntry.errorTag`, `CURRICULUM_FLAGS.masteryScoring=true`, `handleCompleteLesson` sem `+7`, `mergePlatformStates`. Sem `+7` em `useLearningFlow`.

**Depende de:** F0.
**Objetivo:** progresso e skill scores refletirem desempenho.
**Versão:** `v20.0.0` (minor).

> **F3.1 + F4 fechamento (`v20.0.0`).** `attempt(stepId,type,correct,usedHint)` + `recordAttemptForStep` wired em **todas** as etapas; `conceptDeltas` por tentativa `conceptKeys` (por etapa, fallback `conceptKey`+`prerequisiteConcepts`); STT `transcribeAudioBlobDetailed`, `hasConfidence`, **STT sem confiança não pontua**; `SpeakingStepView` no-mic fix; `handleManualSpeakingComplete` `typeof string`. Certificado `checkpointOk` exige `mastery≥0.7` + checkpoint final `passed`; `handleCompleteCheckpoint` revalida. `checkpointGateMode` soft/strict; `checkpointVersion` `checkpointVersionForContent`; `CheckpointProductionRubric`; `evaluateProduction`; F4 `curriculum:audit`; `moduleId` estável; `offlineOutbox` `checkpointResults`. **Playwright `64/64`, Vitest `63`/`321`.**

### 8.1 Coleta de evidência no LessonPlayer

1. `useLessonAdaptiveState` passa a expor um agregador:
   ```ts
   interface LessonTelemetry {
     total: number; correct: number; incorrect: number; hintsUsed: number;
     byStepType: Record<string, { total: number; correct: number }>;
     failedStepIds: string[];
   }
   ```
2. Cada verificação (`checkAnswer`, matching, fill_blank, listening, reading, story, dictation, picture_choice, word_bank, spot_error, minimal_pairs, writing_builder) registra `attempt(stepId, type, correct, usedHint)`.
3. Speaking: só conta `correct` se `similarity(transcript, target) >= SPEAKING_PASS_THRESHOLD` (default 0.6; calibrado por nível: A1 0.5, C1 0.75). Ver F3.4.
4. `onCompleteLesson` passa a receber `stats: LessonTelemetry` e `conceptKeys: string[]` (da unidade).

### 8.2 Motor de domínio (`masteryEngine.ts`)

```ts
export function scoreLesson(stats: LessonTelemetry, level: CEFRLevel): {
  accuracy: number;            // 0..1
  skillDelta: number;          // clamp
  conceptDeltas: Record<string, number>;
  flags: { rushed: boolean; hintHeavy: boolean; failed: boolean };
};
```

Regras:
- `accuracy = correct / max(1, total)`.
- `skillDelta = clamp(round((accuracy - 0.6) * 10), -2, 5)`; `accuracy < 0.4` ⇒ `-2` e `failed = true`.
- `hintHeavy` (hints > 30% dos itens) reduz o delta em 1.
- `rushed` (tempo < 40% do `estimatedMinutes`) reduz em 1.
- `conceptDeltas`: `+0.08` por acerto, `-0.05` por erro, clamp 0..1, atualizado por conceito da unidade.
- **Idempotência:** reprocessar o mesmo `lessonAttemptLog` id não altera o estado (dedupe por `topicId + at`).

### 8.3 `handleCompleteLesson`

1. Substituir o `for ... +7` por `scoreLesson`.
2. Atualizar `skillScores` só com skills efetivamente praticadas **e** com `delta !== 0`.
3. Atualizar `masteryByConcept`.
4. Anexar `lessonAttemptLog` (cap 200, FIFO).
5. Registrar `MistakeEntry` com `errorTag` quando o step falhou e houver `expectedAnswer`.
6. **Não** emitir certificado de nível se `masteryByConcept` médio do nível < 0.7 (além de completar as 30 unidades).

### 8.4 Speaking real

1. Em `useLessonSpeaking`, substituir o `onResult → correct` por:
   ```ts
   const score = evaluatePronunciation(transcript, currentStep.targetSentence, languageCode);
   if (score.overall >= thresholdForLevel(level)) { correct; } else { incorrect + feedback }
   ```
2. Usar `analyzePhoneticFeedback` existente para gerar `weakWords` e `feedbackPt`.
3. STT sem confiança ⇒ `incorrect` com mensagem "não entendi, tente novamente" (nunca XP grátis).
4. Modo acessível (surdez/mudo): permitir digitar a frase e avaliar por similaridade textual; documentar.

### 8.5 Testes (`masteryEngine.test.ts`, `lessonTelemetry.test.ts`)

- 10/10 ⇒ delta +4..+5; 5/10 ⇒ ~-1; 2/10 ⇒ -2 + failed.
- hints/rushed aplicam penalidade.
- idempotência por id.
- `masteryByConcept` clamp 0..1.
- Speaking: transcrição idêntica ⇒ pass; "uh" ⇒ fail; limiar por nível.
- `curriculum.test.ts` continua verde.

### 8.6 Critérios de aceitação

- Nenhuma ocorrência de `+ 7` em `useLearningFlow`.
- `skillScores` muda de forma diferente para lição perfeita vs. ruim (teste de integração).
- Certificado só com domínio mínimo.
- Auditoria de `lessonAttemptLog` mostra acurácia por unidade.

### 8.7 Migração

- `curriculumSchemaVersion = 1` no primeiro carregamento.
- Usuários antigos: `masteryByConcept` inicializado vazio; primeiro cálculo usa fallback `skillScores/100`.
- `mergePlatformStates`: campos novos fazem merge por chave (não sobrescrever com `undefined`).

---

## 9. Fase 4 (P0) — Checkpoints cumulativos reais e gates

> **✅ Concluída na `v20.0.0`.** Entregues: `src/utils/curriculum/checkpointEngine.ts`, `buildModuleCheckpoint`, `CHECKPOINT_PASS`, `CHECKPOINT_VERSION`, `applyCheckpointResult`, `mergeCheckpointResults`, `checkpointStateForModule`, `CheckpointQuizView.tsx`, `kind:'quiz'`, `checkpointResults`, `completedCheckpoints`, `checkpointGateMode`, `handleCompleteCheckpoint`, `CURRICULUM_FLAGS.cumulativeCheckpoints=true`, `mergeCheckpointResults`. **Removido `score=100` sem responder**; XP só se `passed`, idempotente por `checkpointId`.

**Depende de:** F2 (módulos), F3 (domínio).
**Objetivo:** cada módulo termina em prova; avanço tem critério.
**Versão:** `v20.0.0`.

### 9.1 `checkpointEngine.ts`

```ts
export interface CheckpointItem {
  id: string;
  sourceTopicId: string;
  stepType: LessonStep['type'];
  prompt: string;
  options?: string[];
  correctIndex?: number;
  answerText?: string;
  explanation: string;
  difficulty: 1 | 2 | 3;
}

export function buildModuleCheckpoint(module, topics, opts): {
  id: string; moduleId: string; level: CEFRLevel;
  items: CheckpointItem[]; passPercent: number; timeLimitMin: number;
};
```

Regras:
- ≥ 12 itens (A1/A2: 10), cobrindo **todos** os topics do módulo (mín. 1 por unidade).
- Extrai de steps existentes: listening/reading/story/fill_blank/spot_error/word_bank/picture_choice/minimal_pairs (objetivos) + 1 produção (writing/speaking) avaliada por rubrica. **`picture_choice` no checkpoint (`v20.0.0`):** preservar `imageUrl`/`translationPt`/`conceptId`/`targetWord`/`audioText`/`stageLabelPt`/`explanationPt`/`promptPt`; `CheckpointItem.pictureChoiceOptions`; `CheckpointQuizView` renderiza `ConceptIllustration` + `DualAudioButtons` + `translationPt`; `shuffleOptions` embaralha junto; `correctIndex` válido; **não inventa imagem**; `checkpointVersionForContent` inclui imagem/tradução; auditoria `checkpointPictureChoiceImageInvalid` + `checkpointTranslationMissing`.
- Seed determinístico `hash(moduleId + languageCode + checkpointVersion)`; `checkpointVersion` incrementa quando o conteúdo muda.
- `passPercent`: 70 (A1/A2), 75 (B1), 80 (B2/C1).
- `timeLimitMin`: `ceil(items * 1.2)`.

### 9.2 UI

1. `TrailCheckpointModal` ganha `kind: 'quiz' | 'podcast' | 'video'` e um novo `CheckpointQuizView.tsx`:
   - uma questão por tela, progresso, sem "pular";
   - ao final: score, itens errados com explicação, botão "Refazer" (muda seed? não: mantém e reembaralha opções);
   - **remover** o botão "Concluir (+60 XP)" que envia 100.
2. `onComplete(checkpointId, scorePercent)` só é chamado com score real.
3. Gate:
   - `checkpointGateMode: 'soft' | 'strict'`.
   - `soft`: módulo seguinte mostra "Recomendado concluir o checkpoint" + CTA; permite seguir com confirmação.
   - `strict`: bloqueia até `passed`.
   - Escolas/tenant podem forçar `strict`.
4. XP: bônus só se `passed`; refazer não farma XP (idempotente por `checkpointId`).
5. Estados: `locked`, `available`, `in_progress`, `passed`, `failed`, `review`.

### 9.3 Persistência

- `UserProfile.checkpointResults[checkpointId] = { scorePercent, passed, attempts, completedAt }`.
- `completedCheckpoints` continua para compatibilidade (espelho).
- `handleCompleteCheckpoint` passa a ignorar score < pass e a registrar tentativa.

### 9.4 Testes (`checkpointEngine.test.ts`, `checkpointFlow.test.ts`)

- Todo módulo gera ≥ 10 itens e cobre todos os topics.
- `correctIndex` sempre válido; opções ≥ 3 e sem duplicatas.
- Seed estável: mesma entrada ⇒ mesmos itens.
- Score 60 ⇒ `passed=false`; 80 ⇒ `passed=true` (B2).
- Refazer não duplica XP.
- E2E: módulo bloqueado → fazer checkpoint → desbloquear.

### 9.5 Critérios de aceitação

- 100% dos módulos com checkpoint de quiz.
- Nenhum caminho de UI envia 100 sem responder.
- Auditoria: `checkpointsCoverage = 100%`.

---

## 10. Fase 5 (P1) — Perfil de texto por CEFR e leitura extensiva

**Depende de:** F2.
**Objetivo:** o texto crescer de verdade com o nível.
**Versão:** `v20.0.0` (major — reforma curricular).

### 10.1 Perfis (`textProfile.ts`)

| Nível | Reading (palavras) | Listening | Speaking | Writing modelo |
|---|---|---|---|---|
| A1 | 40–70 | 25–40 | 8–14 | 20–35 |
| A2 | 70–120 | 40–70 | 10–16 | 30–60 |
| B1 | 150–250 | 70–120 | 14–22 | 60–100 |
| B2 | 280–400 | 120–180 | 18–28 | 100–160 |
| C1 | 450–650 | 180–260 | 22–35 | 160–240 |

`validateTextProfile(topic)` retorna `{ ok, violations[] }`; `applyTextProfiles` **marca** (`topic.textProfile`) e alimenta `diagnostics`; não inventa texto.

### 10.2 Leitura extensiva (nova etapa)

1. Adicionar `ExtensiveReadingStep` (Seção 3.4) ao tipo, renderer, `collectPracticedSkills` e testes.
2. `contentLoader`/`courseCohesion` **não** geram texto longo automaticamente. O conteúdo é autoral.
3. Pipeline de autoria por ondas:
   - **Onda A:** EN + ES, B1–C1 (90 unidades) — 1 `extensive_reading` por unidade.
   - **Onda B:** FR, IT, DE, PT (B1-C1; **entregue FR/IT/DE/PT 90/90 por idioma = 360**, acima do mínimo do plano; ver §10.2.1).
   - **Onda C:** RU, JA, ZH, AR (120 unidades).
   - **Onda D:** NL, AF, SV, TR, HE, NB, DA (210 unidades).
4. Cada passagem: 3–5 parágrafos, 4 questões (literal, inferência, vocabulário em contexto, propósito), glossário ≤ 8, `targetWords` = 5–8 itens da unidade.
5. Validação automática: contagem de palavras dentro do perfil, `targetWords` presentes no texto, questões com resposta inequívoca, idioma-alvo correto (script/RTL preservado).

### 10.2.1 Status de execucao das ondas (Ciclo 6, entrega atual)

- **Infra:** `src/data/curriculum/extensiveReading/` (`ext_<lang>.ts`, `index.ts` -> `EXTENSIVE_READING_BY_LANG`) + `src/utils/curriculum/extensiveReadingMerge.ts` (`mergeExtensiveReading`, idempotente, **nao gera texto**). Fundido no `courseLoader` antes de `applyTextProfilesWithExtensiveReading`. `ExtensiveReadingData = Omit<ExtensiveReadingStep,'id'|'type'>`.
- **Onda A (EN + ES, B1-C1, 90/90 por idioma): CONCLUIDA.** Conteudo **autoral real** no idioma-alvo, **nao simulado** (nada de concatenar frases/glossarios/exemplos; sem preenchimento). `wordCount` real +-2%; `targetWords` verbatim; `glossary=8`; 4 questoes ordenadas; `source='FluentBridge autoral'`. Verificado por `src/utils/__tests__/extensiveReadingAuthored.test.ts`, `npx tsc --noEmit`, `npx vitest run src`, `npm run curriculum:audit`. Auditoria mede `extensiveReadingCount=90` + `extensiveReadingQuestionCoverage=1`.
- **Onda B (FR + IT + DE + PT, B1-C1, 90/90 por idioma): CONCLUIDA estruturalmente** (`ext_fr/it/de/pt.ts`, `EXTENSIVE_READING_BY_LANG`, lazy por idioma; `extensiveReadingWaveB.test.ts`). `TEXT_PROFILE.reading` **obrigatorio tambem em `extensive_reading`** (`applyExtensiveReadingValidation`). `fr` sem preenchimento (correcao 38 + `OUT_OF_LENGTH_RANGE=0`); `it`/`pt` verdes. **Ressalva honesta `de`:** estrutura/perfil/`applyExtensiveReadingValidation` verdes, mas ha frases conclusivas repetidas para atingir minimo; **nao** alegar texto 100% unico. Portugues PLE `pt` B1-C1 100% portugues (imersao invertida preservada).
- **Onda C (RU + JA + ZH + AR, B1–C1, 90/90 por idioma): CONCLUIDA na `v20.3.0`.** Conteúdo autoral real no idioma-alvo; `ext_ru`, `ext_ja`, `ext_zh`, `ext_ar` integrados em `EXTENSIVE_READING_BY_LANG` + `courseLoader`; validação Waves C/D verde (`src/utils/__tests__/extensiveReadingWavesCD.test.ts`, 23/23) com `wordCount` real ±2%, `targetWords`, glossário=8, 4 questões, B2/C1 100% idioma-alvo; chunk `ext_ar` recutido 634.22 → 491.96 kB e `ext_ru` 635.38 → 496.66 kB (< 500 kB).
- **Onda D (NL + AF + SV + TR + HE + NB + DA, B1–C1, 90/90 por idioma): CONCLUIDA na `v20.3.0`.** Conteúdo autoral real; Hebraico `he` completado (75→90 chaves); Chinês `zh` `targetWords` corrigidos (18 joins + 2 token splits); validação Waves C/D verde (23/23); ambas as ondas integradas e validadas.
- **F4+ checkpoints sem pergunta sem referencia:** `CheckpointItem.referenceText`/`audioText`/`contrastAudioText`/`hintTip`; `listening` exige `audioText`, `reading` exige texto-base, `story` exige dialogo, `fill_blank`/`spot_error` fonte, `picture_choice` conceito/imagem/audio; `hasCheckpointReference`; `validateCheckpointItem` sem `opcao-N`/duplicatas; `minimal_pairs` 2 opcoes reais; `CheckpointQuizView` renderiza `checkpoint-reference`, `DualAudioButtons`, transcricao; caso `Carla` regressao (`checkpointReference.test.ts`).
- **Perfil de `reading` curta por unidade (`TEXT_PROFILE.reading`): PENDENTE** para o total das 2.550 unidades; `textProfilePending`/`unitsBelowTextProfile` permanecem (nao-bloqueantes); UI "conteudo em expansao". **Nao** satisfazer por concatenacao. Secao 10.5 exige `p50` por nivel **para idiomas ja migrados**; aqui apenas a **Onda A** entrega `extensive_reading`, nao o `p50` de `reading`.
- Nenhum invariante relaxado; `curriculum:audit` (F0-F2/F4) verde; contagem 150/30; zero `titlePt` duplicado; `unmarkedRecycledCards=0`; `unitsOverCap=0`; `duplicatedNewRate<=5%`; `prerequisiteCoverage>=95%`.

### 10.3 `ReadingStep` existente

- Continua como leitura curta (compreensão de trecho).
- Em B1+, o par `reading` (curto) + `extensive_reading` (longo) passa a ser o padrão.

### 10.4 Testes (`textProfile.test.ts`, `extensiveReading.test.ts`)

- Nenhuma unidade B2/C1 abaixo do mínimo de palavras após a onda correspondente.
- `wordCount` declarado == contagem real (±2%).
- `targetWords` todos presentes.
- `correctIndex` válido; 4 questões.
- A1 continua aceitando leitura curta.

### 10.5 Critérios de aceitação

- `curriculum:audit` p50 de reading atinge a meta por nível **para os idiomas já migrados**.
- Nenhuma unidade "mente" sobre o nível: ou tem texto no perfil, ou está marcada `textProfilePending` e a UI mostra "conteúdo em expansão".

> **Status F5 (Atualizado):** 10.1 (perfis) ✅; 10.2 (leitura extensiva Ondas A–D, incl. polimento `ext_de.ts`) ✅; 10.2.1 ✅; 10.3 ✅; 10.4 ✅ (`f5ReadingClosure.test.ts` + `extensiveReadingWavesCD.test.ts` verdes); **10.5 ✅ Concluída (`85/85` idiomas × níveis)** — `countWords` CJK calibrado + `1.020` passagens autorais A1/A2 (`src/data/curriculum/a1a2Reading/a1a2_<lang>.ts`) + `reading.p50` validado em `npm run curriculum:audit` nos 17 idiomas × 5 níveis.

> **Nota de realismo:** esta é a fase mais cara (≈ 540 passagens longas). Ela é deliberadamente dividida em ondas e pode atravessar várias releases. Não simular texto longo com concatenção de frases soltas.

---

## 11. Fase 6 (P1) — Imersão B2/C1 sem vazamento de português

> **Status infra (v20.3.0):** detector `languageDetector.ts` + `immersionRules.ts` + auditoria observacional (`ptLeakCount`, `immersionUnknownCount`, `immersionMixedCount`) implementados; flag `immersion=false`. Tradução massiva de dados (correção de conteúdo) pendente para releases futuras.

**Depende de:** F5 (conteúdo) e F2.
**Objetivo:** B2/C1 100% no idioma-alvo; `pt` com imersão invertida preservada.
**Versão:** `v20.0.0`.

### 11.1 Regra de idioma

```ts
// src/utils/curriculum/immersionRules.ts
export function mustUseTargetLanguage(languageCode, level): boolean {
  if (languageCode === 'pt') return level === 'B2' || level === 'C1'; // invertido: A1–B1 em inglês
  return level === 'B2' || level === 'C1';
}
```

### 11.2 Correção de dados

1. Nos blueprints V9 (`expansionV9/expV9_*.ts`) e unidades B1/B2/C1:
   - traduzir `question`, `options`, `explanation`, `hintTip`, `contextPt` para o idioma-alvo quando `mustUseTargetLanguage`.
   - manter `promptPt` apenas onde é instrução de UI (e traduzir via `immersion.ts`).
2. `courseCohesion` deve falhar (em teste) se detectar PT em campo pedagógico de B2/C1.
3. `pt` (PLE): A1–B1 com andaime em inglês; B2–C1 100% português — não inverter a regra.

### 11.3 Detector de idioma

- `src/utils/curriculum/languageDetector.ts`: heurística de stopwords + diacríticos + script.
- Lista de stopwords PT/EN/ES/FR/DE/IT/RU/JA/ZH/AR/HE/NL/SV/TR/NB/DA.
- Para scripts não-latinos, detectar por faixa Unicode.
- Não usar IA em build/test (determinístico e offline).

### 11.4 Teste forte (substitui o atual)

```ts
it('B2/C1 não contém português em campos pedagógicos', () => {
  for (const t of ALL_BUILTIN_TOPICS.filter(t => t.level === 'B2' || t.level === 'C1')) {
    if (t.languageCode === 'pt') continue;
    for (const field of pedagogicalFields(t)) {
      expect(detectLanguage(field)).not.toBe('pt');
    }
  }
});
```

Manter também o teste de boilerplate existente (não remover).

### 11.5 Critérios de aceitação

- 0 violações em B2/C1 (exceto `pt`).
- Nenhuma string de UI em PT hardcoded em unidade B2/C1.
- `pt` A1–B1 continua com andaime em inglês (teste dedicado).

---

## 12. Fase 7 (P1) — Mix de exercícios por nível

**Depende de:** F5.
**Objetivo:** parar de fazer o mesmo cloze de A1 a C1.
**Versão:** `v20.0.0`.

### 12.1 Proporções-alvo (`exerciseMix.ts`)

Percentual mínimo/máximo por tipo e nível. Exemplo (A1 → C1):

| Tipo | A1 | A2 | B1 | B2 | C1 |
|---|---|---|---|---|---|
| vocab_intro | 1 | 1 | 1 | 1 | 1 |
| tip | 1–2 | 1–2 | 1–2 | 1–2 | 1–2 |
| listening | 1 | 1 | 1 | 1 | 1 |
| reading | 1 | 1 | 1 | 1 | 1 |
| fill_blank | 2 | 2 | 1 | 0–1 | 0–1 |
| matching | 1 | 1 | 0–1 | 0 | 0 |
| picture_choice | 1 | 0–1 | 0 | 0 | 0 |
| word_bank | 1 | 1 | 1 | 0–1 | 0 |
| spot_error | 0 | 1 | 1 | 1–2 | 1–2 |
| speaking | 1 | 1 | 1 | 1–2 | 2 |
| writing_free | 1 | 1 | 1 | 1 | 1–2 |
| extensive_reading | 0 | 0 | 1 | 1 | 1 |
| paraphrase | 0 | 0 | 0–1 | 1 | 1 |
| dictation/story | 1 | 1 | 1 | 0–1 | 0–1 |

### 12.2 Implementação

1. `planLessonSteps(topic, level)` calcula o mix desejado e marca `diagnostics.mixViolations`.
2. `courseCohesion` usa o mix para decidir quais etapas injetar (em vez de injetar sempre as mesmas).
3. Não remover etapas autorais; apenas não injetar redundantes.
4. `paraphrase` (nova etapa) entra em B1+.

### 12.3 Testes

- Nenhuma unidade com `fill_blank` acima do máximo do nível.
- B2/C1 têm ≥ 1 `extensive_reading` (após F5) e ≥ 1 produção livre.
- A1 mantém suporte visual (`picture_choice`) em ≥ 50% das unidades.

---

# PARTE III — Próximas Fases em Execução (`F8–F11`)

## 13. Fase 8 (P2 · `F8 v4` — Especificação Oficial Congelada) — Tutor IA com contexto curricular, rubrica híbrida e simulação humana

**Depende de:** F1 (vocab ledger), F3 (modelo do aluno), F6+F7 concluídas (`v21.0.0`).
**Objetivo:** transformar o tutor em professor ancorado na unidade e no perfil do aluno — com arquitetura híbrida definida para 17 idiomas, sem falsos diagnósticos de erro/pronúncia, com proteção de pontuação do aluno, sem robotizar o diálogo e garantindo isolamento testado do legado e rollback reversível por `CURRICULUM_FLAGS.tutorPedagogy`.
**Versão de entrega:** `v22.0.0`; ativação global em `v22.0.2`; hotfix `v22.0.3`; **estado atual verificado no código:** `CURRICULUM_FLAGS.tutorPedagogy = true`.

### Estado atual vs. snapshots históricos (F8)

> **Correção de auditoria.** As subfases F8.0–F8.9 abaixo preservam o desenho original e **snapshots históricos**. Não confundir o que era exigido em uma etapa com o estado atual. No `v22.0.0`, F8 entregue em modo canary com flag `false`; ativação global aprovada em `v22.0.2`; correções `49/49` em `v22.0.3`. **Atualmente `CURRICULUM_FLAGS.tutorPedagogy = true`.** F8.0 descreve início da subfase com flag `false`, F8.8/F8.9 descrevem pré-condições antes da ativação e testes de rollback `false`, não estado ativo atual. Afirmações históricas `false`, `canary`, `permanece false` não invalidam o estado verificado. **Rollback:** `tutorPedagogy=false`, testado contra `tutorLegacyCharacterization`, sem remover código. No snapshot `v22.2.1`, `F9/F10 not started`, se aparecer, está obsoleto em relação a F9; ver F9.

### Mapa de Execução F8 (`F8.0 → F8.9`)

| Subfase | Nome | Escopo Principal |
|---|---|---|
| **F8.0** | Auditoria Read-Only & Caracterização Legada | Mapear tutor atual nos 17 idiomas, inventariar os `2.550` objetivos + criar suíte de caracterização (`tutorPedagogy=false`). |
| **F8.1** | Error Taxonomy Conservadora | `errorTaxonomy.ts`: retornar `unknown` na dúvida; **proibir `pronunciation` apenas por STT ou texto** (exigir evidência acústica/fonética); preservar 10 `KNOWN_PITFALLS`. |
| **F8.2** | Arquitetura Híbrida & Rubrica de Missão | `tutorMissionRubric.ts`: Camada 1 determinística + Camada 2 semântica IA, 4 estados (`completed \| partial \| uncertain \| contradicted`), confiança declarada como sinal não calibrado + fallback seguro. |
| **F8.3** | Prompt Builder Natural & Resiliente | `tutorPromptBuilder.ts`: incentivar uso natural ao longo da missão (sem cota rígida por turno) + fallbacks seguros para dados ausentes. |
| **F8.4** | Tipos, Persistência & Privacidade LGPD | Campos opcionais em `TutorReplyResult` / `MistakeEntry`, sem duplicação por turno, sem histórico bruto no `mistakeBank`, sem gravar `uncertain`. |
| **F8.5** | Integração Engine + Isolamento + Proteção de Score | Conectar `aiTutorEngine.ts` e `tutorHelpers.ts` sob `CURRICULUM_FLAGS.tutorPedagogy`; proteger `handleTutorSessionComplete` (`uncertain` neutro, `contradicted` nunca zera progresso, anti-repetição). |
| **F8.6** | Interface & Feedback Pedagógico | `AITutor.tsx`: contexto da unidade, chips de erro confirmados, resumo final de palavras usadas/não usadas, WCAG AA + `390×844`. |
| **F8.7** | Worker (`gemini.js`) — Condicional | Alterar `cloudflare-worker/routes/gemini.js` **somente** se F8.0 comprovar truncamento de `maxOutputTokens` ou conflito de `systemInstruction`. |
| **F8.8** | Human Simulation & Avaliador Independente | 4 perfis sintéticos (`A, B, C, D`), expectativas prévias (*ground truth*), **avaliador independente** com relatório por idioma × nível CEFR, E2E + provedor IA real. |
| **F8.9** | Auditoria Independente Final & Gate de Ativação | Auditorias independentes (Neon + Hydrogen), 8 gates verdes, entrega do relatório ao usuário e rollback pronto; ativação global apenas após aprovação explícita. |

### 13.0 Subfase F8.0 — Auditoria read-only & caracterização do tutor legado

Antes de escrever qualquer código de produção da F8:
1. Auditar integralmente `AITutor.tsx`, `aiTutorEngine.ts`, `tutorHelpers.ts`, `tutorScenarios*.ts` (`850` cenários / `2.550` metas nos 17 idiomas), `mistakeBank.ts` e `cloudflare-worker/routes/gemini.js`.
2. Inventariar os `2.550` `goalsPt` existentes por idioma, separando metas convertíveis com segurança para `MissionGoal`, metas ambíguas que exigem fallback conservador e cenários B2/C1 com vazamento PT restante (`167/340` identificados na auditoria prévia).
3. Criar suíte de caracterização do tutor atual (`tutorPedagogy = false`) cobrindo: prompt legado, streaming SSE, parse JSON parcial (`extractPartialReplyEnFromJsonStream`), modo chamada/TTS, missões atuais (`evaluateScenarioMissions`) e gravação no `mistakeBank`.

### 13.1 Subfase F8.1 — Error Taxonomy conservadora (`src/utils/tutor/errorTaxonomy.ts`)

- `classifyError(studentText, expectedText, languageCode, acousticEvidence?): ErrorTag[]`
- **Classificação conservadora baseada em evidência inequívoca:** se duas formulações diferentes expressam o mesmo sentido (ex.: *"I would like to buy a ticket."* vs *"I want to get one ticket."*), ou se não houver evidência gramatical clara, retornar **`unknown`** — **nunca** inventar erro apenas para preencher taxonomia.
- **Regra estrita de pronúncia (Ajuste Técnico #2):** nem texto escrito isolado **nem transcrição STT isolada** constituem evidência suficiente para `ErrorTag = 'pronunciation'` (STT pode transcrever corretamente palavras mal pronunciadas ou falhar em sotaques válidos). O diagnóstico `'pronunciation'` é **estritamente proibido** sem `AcousticEvidence` estruturada (métrica fonética/prosódica/alinhamento acústico abaixo do limiar com confiança validada); sem essa evidência, classificar como `unknown`.
- Reaproveitar integralmente as 10 regras atuais como `KNOWN_PITFALLS` (sem remover feedback pedagógico existente).
- `getRecurringErrorTags(mistakeBank, languageCode)` deve tolerar `mistakeBank` vazio sem lançar erro ou poluir o prompt.

### 13.2 Subfase F8.2 — Arquitetura Híbrida & Rubrica de Missão (`src/utils/tutor/tutorMissionRubric.ts`)

```ts
export type MissionEvalStatus = 'completed' | 'partial' | 'uncertain' | 'contradicted';
export type ConfidenceBand = 'high' | 'medium' | 'low';
export type ConfidenceSource = 'deterministic' | 'hybrid_ai' | 'deterministic_fallback';

export interface MissionGoal {
  id: string;
  speechAct: 'request' | 'confirm' | 'negotiate' | 'apologize' | 'describe' | 'compare' | 'persuade' | 'narrate' | 'ask';
  requiredSlots: string[][];   // grupos semânticos
  minWords?: number;
  mustAskQuestion?: boolean;
  targetWords?: string[];
}

export interface SemanticEvaluatorSignal {
  status: MissionEvalStatus;
  evidence?: string[];
  reason?: string;
  matchedSlots?: string[];
  sourceModel?: string;
}

export interface MissionEvaluationResult {
  status: MissionEvalStatus;
  completed: boolean;                  // true SOMENTE quando status === 'completed'
  progress: number;                    // 0..1
  confidence: number;                  // 0..1 heurístico (NÃO calibrado estatisticamente)
  confidenceBand: ConfidenceBand;      // 'high' | 'medium' | 'low'
  confidenceSource: ConfidenceSource;  // 'deterministic' | 'hybrid_ai' | 'deterministic_fallback'
  isCalibratedProbability: false;      // contrato explícito anti-superconfiança
  evidence: string[];                  // trechos/atos que sustentam a decisão
  reason: string;                      // justificativa legível para UI/auditoria
  matchedSlots: string[];
  missingSlots: string[];
}

export function evaluateMission(
  goal: MissionGoal,
  turns: string[],
  opts?: { languageCode?: LanguageCode; semanticSignal?: SemanticEvaluatorSignal | null },
): MissionEvaluationResult;
```

- **Arquitetura Híbrida Explícita nos 17 Idiomas (Ajuste Técnico #1):**
  1. **Camada 1 — Determinística (`evaluateMissionDeterministic`, síncrona, offline-safe):** verifica restrições estruturais (`minWords`, `mustAskQuestion`, presença de vocabulário), detectores multilíngues de negação e intenção contrária (17 idiomas + scripts não-latinos), detecção de *keyword-spoofing*/repetição mecânica e correspondência lexical básica de slots.
  2. **Camada 2 — Semântica via IA (`semanticSignal`, assíncrona):** avalia intenção comunicativa real, paráfrases válidas, contradições implícitas e aderência discursiva nos 17 idiomas.
  3. **Composição & Prevenção de Falsos Positivos:** negação ou contradição detectada pela Camada 1 **sempre** bloqueia conclusão (`contradicted`); recheio mecânico de palavras-chave sem ato comunicativo retorna `uncertain`/`partial` (nunca `completed`).
  4. **Calibração & Fallback:** `confidence` é acompanhado de `confidenceBand`, `confidenceSource` e `isCalibratedProbability: false` (nunca apresentado como probabilidade estatística calibrada). Quando a Camada 2 estiver indisponível ou malformada, a função degrada com segurança para `confidenceSource: 'deterministic_fallback'`, mantendo casos ambíguos em `uncertain`/`partial` e jamais promovendo incerteza para `completed`.
- `legacyGoalToRubric(goalText)` aplica apenas regras auditadas na F8.0 com fallback explícito (`ambiguous`) para metas ambíguas; `tutorHelpers.evaluateScenarioMissions` torna-se wrapper compatível apenas quando `tutorPedagogy = true`.

### 13.3 Subfase F8.3 — Prompt Builder natural & resiliente (`src/utils/tutor/tutorPromptBuilder.ts`)

```ts
export interface TutorPromptContext {
  languageCode: LanguageCode;
  level: CEFRLevel;
  scenario: AITutorScenario;
  persona?: { name: string; role: string; stancePt: string };
  unit?: { id: string; titlePt: string; canDoPt?: string; targetWords: string[]; grammarFocus?: string[] };
  learner: {
    weakWords: string[];
    recentMistakes: Array<{ errorTag: ErrorTag; expected: string; actual: string }>;
    mastery: Record<string, number>;
  };
  turn: number;
  immersion: boolean; // derivado de isImmersionEnabled(languageCode, level)
}
export function buildTutorPrompt(ctx: TutorPromptContext): string;
```

O prompt deve conter:
1. Papel/persona e cenário.
2. Missão da unidade (`canDoPt`, com fallback para título da unidade se ausente) e vocabulário-alvo (até 5–8 palavras reais da unidade; se ausente, omitir bloco sem inventar).
3. Estrutura gramatical-alvo (`grammarFocus`, quando disponível — se ausente, omitir com fallback seguro sem fabricar regra).
4. Restrição de complexidade por nível CEFR (frases curtas em A1; subordinação em B2/C1).
5. Modelo do aluno (`weakWords`, `recentMistakes`, reincidências via `getRecurringErrorTags`), **limitado ao contexto realmente necessário** e tolerando `mistakeBank`/`mastery` vazios sem bloquear o tutor.
6. **Uso natural de vocabulário (sem cota rígida por turno):** priorizar o uso comunicativo natural das palavras-alvo, incentivando o aluno a utilizar ~3 palavras **ao longo da missão** quando fizer sentido, sem prejudicar a fluidez do diálogo, e registrando palavras usadas/não usadas para feedback final.
7. Corrigir **no máximo 1 erro confirmado por turno**, com `errorTag` + reescrita natural (sem corrigir formulações válidas alternativas).
8. Schema JSON de saída retrocompatível:
   ```json
   {
     "replyEn": "…",
     "replyPt": "…",
     "feedbackPt": "…",
     "correctedEn": "…",
     "errorTags": ["tense"],
     "targetWordsUsed": ["…"],
     "targetWordsMissed": ["…"],
     "missionProgress": 0.5,
     "suggestions": ["…", "…"]
   }
   ```
9. Proibição de inventar dados curriculares ou conteúdo fora do nível.
10. Para `immersion === true`, responder 100% no idioma-alvo; fora da imersão (`A1–B1`), permitir glosa pedagógica na língua-base (`pt` para cursos gerais, `en` para curso `pt` PLE).

### 13.4 Subfase F8.4 — Tipos, persistência & privacidade LGPD

- `TutorReplyResult` e `MistakeEntry` recebem campos opcionais retrocompatíveis (`errorTags`, `targetWordsUsed`, `targetWordsMissed`, `missionProgress`, `errorTag`, `conceptKey`).
- **Regras obrigatórias de persistência e LGPD:**
  1. **Não duplicar** registros de erros idênticos a cada turno na mesma sessão.
  2. **Não armazenar conversas completas** desnecessariamente dentro de `mistakeBank` (persistir apenas o trecho mínimo do erro + contexto necessário).
  3. **Nunca registrar diagnósticos incertos (`unknown` / baixa confiança)** como erros confirmados em `MistakeEntry`.
  4. Preservar compatibilidade total com estado `v0`/`v1` e funcionamento offline + sincronização (`cloudSync` / `crdtSyncEngine`).

### 13.5 Subfase F8.5 — Integração no engine mantendo legado 100% isolado

- Toda a lógica nova (`buildTutorPrompt`, novo parser JSON defensivo, `classifyError`, `evaluateMission`) roda **exclusivamente** quando `CURRICULUM_FLAGS.tutorPedagogy === true`.
- Enquanto `tutorPedagogy === false`, a suíte de caracterização da F8.0 deve passar sem nenhuma alteração de comportamento no prompt legado, streaming SSE, parse parcial, TTS/chamada, missões ou `mistakeBank`.

### 13.6 Subfase F8.6 — Interface & feedback pedagógico (`src/components/AITutor.tsx`)

- Montar `TutorPromptContext` a partir de `initialTopic`/`selectedUnitId`, `vocab`, `mistakeBank` e `masteryByConcept` (com fallbacks seguros quando ausentes).
- Exibir chips discretos apenas para erros confirmados, barra/progresso da missão (4 estados) e resumo final de palavras-alvo usadas/pendentes, mantendo contraste WCAG AA (Light/Dark) e zero overflow em `390×844`.
- **Proteção de Pontuação e Domínio em `handleTutorSessionComplete` (Ajuste Técnico #3):**
  - Substituir o ganho fixo `+4/+3` de `handleTutorSessionComplete` (`useLearningFlow.ts`) por pontuação derivada de evidência da sessão (`scoreTutorSession`, conforme §11.7 do `AGENTS.md`).
  - `uncertain` **não concede nem remove domínio/pontos** (delta neutro `0`).
  - `contradicted` **nunca zera ou apaga progresso anterior** do aluno (apenas não concede bônus daquela missão).
  - Missão `partial` **preserva progresso acumulado** e concede crédito proporcional moderado quando houver turnos comunicativos reais.
  - **Anti-repetição mecânica:** repetir mecanicamente palavras-alvo ou enviar turnos idênticos é detectado e nunca recompensado.

### 13.7 Subfase F8.7 — Worker (`cloudflare-worker/routes/gemini.js`) — Condicional

- Alterar `cloudflare-worker/routes/gemini.js` **somente** se a F8.0 comprovar truncamento de `maxOutputTokens` ou `systemInstruction` incompatível com o schema novo; preservar rate limit por minuto e cota diária persistida no R2 (`quotas.js`).

### 13.8 Subfase F8.8 — Human Simulation & Avaliador Independente

Validação integral obrigatória antes de qualquer solicitação de ativação global:
1. **Quatro perfis sintéticos de alunos (zero dados reais):**
   - **Aluno A — Iniciante (`A1/A2`):** vocabulário limitado, respostas curtas, erros frequentes.
   - **Aluno B — Intermediário (`B1/B2`):** boa comunicação, erros gramaticais pontuais e paráfrases.
   - **Aluno C — Avançado (`C1`):** vocabulário amplo, estruturas complexas e nuances semânticas.
   - **Aluno D — Perfil Irregular:** conhecimento desigual, erros reincidentes, respostas ambíguas e histórico incompleto.
2. **Expectativas Prévias & Avaliador Independente (Ajuste Técnico #4):**
   - Definir previamente casos de referência (*ground truth*) com expectativas positivas, negativas, paráfrases, negações, ambiguidades e adversariais.
   - Um **avaliador independente** (`simulationEvaluator.ts` / auditor externo, nunca o próprio agente executor julgando a si mesmo) compara os logs da simulação contra as expectativas, registra toda divergência e gera **relatório de qualidade separado por idioma e nível CEFR** (além do recorte por perfil).
3. **Jornadas humanas completas no Playwright:** abrir unidade → iniciar Tutor IA → receber missão → responder certo → responder com erro gramatical → usar paráfrase válida → responder com negação → responder de forma ambígua → repetir erro → usar vocabulário-alvo → concluir missão → validar feedback → fechar e reabrir tutor verificando persistência/histórico + chamada/TTS, streaming SSE, mobile `390×844`, queda de rede e recuperação.
4. **Testes de inteligência pedagógica (10 cenários + adversariais):**
   - Matriz mínima: resposta correta (aceita), paráfrase válida (aceita), erro gramatical (cautela), negação da intenção (não conclui), palavra-chave isolada (não conclui), resposta ambígua (pede esclarecimento), erro reincidente (reconhece recorrência), dados inexistentes (não inventa), pronúncia sem evidência acústica (não diagnostica), resposta fora do nível (redireciona).
   - **Adversariais:** respostas contraditórias, frases longas recheadas de palavras-chave esperadas, mudança brusca de assunto e tentativas de manipular a avaliação.
   - **Mocks determinísticos + testes reais com provedor IA:** validar determinismo com mocks **e** executar bateria controlada contra o provedor real quando disponível (registrando explicitamente se houver bloqueio de ambiente/cota).
5. **Ativação Global Controlada & Rollback Instantâneo (Ajuste Técnico #5):**
   - Fluxo obrigatório: Orchestrator executa bateria completa → **Neon** e **Hydrogen** executam auditorias independentes → todos os 8 gates passam → relatório consolidado (F8.8 por idioma × nível + auditorias) é apresentado ao usuário.
   - `CURRICULUM_FLAGS.tutorPedagogy` permanece `false` por padrão até aprovação explícita do usuário, pronto para ativação/rollback instantâneo sem reverter código.

### 13.9 Subfase F8.9 — Auditoria independente final

- Auditoria read-only independente por **Neon** e **Hydrogen** (0 bloqueadores) validando isolamento legado (`tutorPedagogy = false`), privacidade LGPD, regra estrita de `pronunciation` apenas acústica, proteção de score, resultados da F8.8 por idioma × nível e aprovação dos 8 gates do repositório antes de solicitar autorização para ativação global e release `v22.0.0`.

---

## 14. Fase 9 (P2) — Fallback offline honesto + drills

**Depende de:** F8.
**Objetivo:** qualidade não colapsa sem Gemini.
**Versão:** `v22.1.0`.
**Estado atual verificado no código:** F9 concluída e ativa em `v22.1.0`; `CURRICULUM_FLAGS.tutorOfflineDrill = true`. **F10 não iniciado.** Referências em snapshots antigos `F9/F10 not started` não refletem o estado atual: F9 foi entregue antes de `v22.2.1`; `F9/F10 not started` em um registro histórico não pode ser reinterpretado como ausência de F9 no estado atual. Preservar histórico original, distinguindo snapshot da versão de estado verificado.

### 14.1 `tutorOfflineDrill.ts`

- Quando `usedGemini === false`:
  - resposta do tutor: mensagem explícita "Estou em modo offline. Vamos praticar com um drill da unidade."
  - gera 3 tarefas determinísticas com o vocabulário da unidade:
    1. ordenar frase (`word_bank` textual);
    2. completar lacuna;
    3. dizer em voz alta a frase-alvo.
  - sem fingir diálogo, sem "Great question!".
- UI: banner persistente `TutorOfflineBanner`.

### 14.2 Testes

- Sem chave ⇒ `usedGemini=false` e `offlineMode=true`; resposta contém "offline".
- Drill usa ≥ 3 palavras da unidade.
- Nenhuma string do banco canned antigo é retornada.

### 14.3 Entrega F9 (`v22.1.0`) — fallback offline honesto

- **Núcleo:** `src/utils/tutor/tutorOfflineDrill.ts` gera **3 tarefas determinísticas** (`word_bank`, `gap_fill`, `speak_aloud`) a partir de frases reais da unidade/cenário, com `seed` estável, tokenização CJK via `Intl.Segmenter`, avaliação local (incl. `evaluateSpeaking` com `SPEAKING_PASS`) e XP **proporcional aos acertos** (`5–25`), nunca fixo.
- **Engine:** `aiTutorEngine.ts` retorna `offlineMode: true` + aviso no idioma-alvo quando a IA falha; o banco canned foi isolado em `src/utils/tutor/legacyTutorFallback.ts` e só roda com `CURRICULUM_FLAGS.tutorOfflineDrill === false` (rollback).
- **UI:** `TutorOfflineBanner` (persistente, com "Tentar IA novamente") + `TutorOfflineDrillCard` substituem o composer livre; o modo acessível avalia a transcrição digitada com o mesmo limiar de fala.
- **Scoring:** `scoreTutorSession` reconhece `offlineDrill: true` e concede **somente XP** (sem `speakingDelta`, `writingDelta` ou `masteryDelta`), com teto de `25` e idempotência por `sessionId`.
- **Flag:** `CURRICULUM_FLAGS.tutorOfflineDrill` (padrão `true`) + `isTutorOfflineDrillEnabled()`; o caminho legado permanece testado até a F11 remover a flag.
- **Testes:** `src/utils/__tests__/tutorOfflineDrill.test.ts` cobre 17 idiomas, determinismo, ≥3 palavras da unidade, CJK, ausência de falas canned, XP proporcional e scoring neutro.


---

## 15. Fase 10 (P1/P2) — Placement, certificação e migração de estado ✅

**Depende de:** F3, F4.
**Objetivo:** coerência entre nível recomendado, progresso e certificado.
**Status:** Implementada e coberta por testes automatizados (`src/utils/__tests__/migrateState.test.ts`). Sem deploy/tag SemVer até autorização explícita.

### Entregas implementadas

1. **Migração pura e idempotente (`src/utils/curriculum/migrateState.ts`):**
   - `CURRENT_CURRICULUM_SCHEMA_VERSION = 2`.
   - `migrateUserCurriculumState` e `migratePlatformCurriculumState`: `v0 → v1 → v2` sem mutação, preservando `completedTopicIds`, `completedCheckpoints`, `issuedCertificates`, `skillScores`, `vocab` e `mistakeBank`.
   - Clamping seguro de `masteryByConcept` (`0..1`), deduplicação de IDs, normalização de `lessonAttemptLog` (FIFO cap 200) e criação conservadora (`scorePercent: 70`, **nunca `100`**) para IDs legados de `completedCheckpoints` sem registro em `checkpointResults`.
   - Integrado em `normalizePlatformState` (`src/utils/storage.ts`).
2. **Critério único de certificação (`src/utils/curriculum/certificateCriteria.ts`):**
   - `evaluateCertificateEligibility` valida 3 requisitos em fonte única da verdade: (a) 100% das unidades do nível concluídas, (b) `masteryByConcept` médio ≥ `0.70`, (c) checkpoint final do nível aprovado quando `cumulativeCheckpoints` está ativo.
   - Consumido por `issueCertificateForLevel` e `handleUnlockCertificate` (`src/hooks/useLearningFlow.ts`) e por `src/components/CertificatesView.tsx` (que também corrige filtro de `existingCert` por `languageCode` e exibe pílulas claras dos 3 critérios).
3. **Placement → `masteryByConcept` + pulo opcional com confirmação explícita:**
   - `computePlacementMasteryPlan` (`src/utils/placementEngine.ts`) semeia níveis abaixo do recomendado em `0.75` e níveis testados com ≥ `65%` em `0.62`, sem rebaixar domínio existente.
   - `PlacementTestModal.tsx` exibe checkbox opt-in (`placement-skip-mastered-checkbox`, desmarcado por padrão) para marcar unidades de níveis anteriores como concluídas **sem XP retroativo** e preservando exigência de checkpoint final para emissão de certificado.
   - Novo campo opcional aditivo `placementSkippedTopicIds?: string[]` em `UserProfile` (`src/types/learning.ts`).
4. **Merge não-destrutivo (`src/utils/cloudSync/stateMerge.ts`):**
   - Preserva `masteryByConcept` por máximo, `checkpointResults` por aprovação/maior nota, `lessonAttemptLog` por união sem duplicar, `placementSkippedTopicIds` por união e `curriculumSchemaVersion >= 2`.

### Testes e rollback

- **Testes:** `src/utils/__tests__/migrateState.test.ts` (migração v0→v1→v2 idempotente sem `score=100`, preservação em `mergePlatformStates`, bloqueio/liberação de certificado, plano de domínio/pulo do placement).
- **Rollback:** campos aditivos/opcionais; reverter `storage.ts` / `CertificatesView.tsx` não perde dados já gravados em usuários.

---

## 16. Fase 11 — Performance, acessibilidade e E2E ✅

**Depende de:** todas (F0–F10).
**Status:** Implementada e instrumentada para validação automática (build, unit tests e E2E).

### Entregas implementadas

1. **Bundle e isolamento de chunks (`vite.config.ts`):**
   - `manualChunks` dedicados para `curriculum-planner` (`curriculumPlanner`, `syllabus`, `data/curriculum/syllabus/*`), `vocab-ledger` (`vocabLedger`), `checkpoint-engine` (`checkpointEngine`) e `legal-docs` (`legalDocuments`, `LegalDocumentModal`).
   - `src/data/courseLoader.ts` passou a importar `curriculumPlanner` e `vocabLedger` dinamicamente (`await import(...)`), mantendo o chunk inicial enxuto.
2. **Telemetria de custo de carga (`src/data/courseLoader.ts`):**
   - Mede `planningMs`, `ledgerMs` e `totalLoadMs` com `performance.now()`, calcula `budgetOk = planningMs + ledgerMs <= 120` e expõe em `bundle.loadMetrics`.
   - Em `import.meta.env.DEV`, loga os tempos e emite `console.warn` se ultrapassar `120 ms`.
3. **Cache versionado:**
   - Exportado `CHECKPOINT_POLICY_VERSION = 1` em `src/config/curriculumFlags.ts` (alinhado com `CHECKPOINT_VERSION` em `checkpointEngine.ts`) e incluído em `getCourseCacheKey(lang)`.
   - `computeBundleContentHash` (FNV-1a determinístico) gravado em `bundle.contentHash`.
4. **Acessibilidade & Mobile `390×844`:**
   - `src/components/TrailCheckpointModal.tsx`: `role="dialog"`, `aria-modal="true"`, `aria-labelledby`, focus trap (Tab/Shift+Tab), tecla Escape, restauração de foco ao fechar e Dark Mode WCAG AA.
   - `src/components/steps/CheckpointQuizView.tsx`: `aria-live="polite"` no progresso e resultado, `focus-visible`, Dark Mode WCAG AA, `min-w-0 break-words` e `data-testid` estáveis (`checkpoint-option-*`, `checkpoint-next-btn`, `checkpoint-retake-btn`, `checkpoint-score-value`).
   - `src/components/path/ModuleAccordionCard.tsx`: card de checkpoint (`trail-checkpoint-card`) com `min-w-0` e Dark Mode WCAG AA.
5. **E2E:**
   - `e2e/checkpoint-flow.spec.ts` (novo): abertura do checkpoint, `aria-modal="true"`, respostas reais, resultado com `aria-live="polite"`, refazer, confirmação, modal legal (Privacidade/Termos + Escape) e checagem de `scrollWidth <= window.innerWidth` em `390×844`.
   - Mantidos `e2e/curriculum-progression.spec.ts` e `e2e/tutor-pedagogy.spec.ts`.

---

# PARTE IV — Governança, Execução, Qualidade & Rastreabilidade

## 17. Estratégia de testes

| Camada | O que cobre | Onde |
|---|---|---|
| Unit puro | ledger, planner, mastery, checkpoint, taxonomia, rubrica, perfil de texto | `src/utils/__tests__/*.test.ts` |
| Integração | `loadLanguageCourseData` dos 17 idiomas, ordem + dedupe + módulos, migração de estado | `curriculum.integration.test.ts` |
| Snapshot de auditoria | métricas do `contentAudit` (diff consciente) | `curriculumAudit.test.ts` |
| Contrato de dados | 150/30, unique, examples, imersão, extensões | `curriculum.test.ts` |
| E2E | gate, checkpoint, tutor, mobile | `e2e/*.spec.ts` |
| Performance | tempo de planejamento e tamanho de chunk | `perf` script + build |

**Proibido:** `test.skip`, `expect(true)`, afrouxar `toBe` para `toBeGreaterThan`, ou remover casos para "passar".

---

## 18. Ordem de execução e dependências

```
F0 ──┬─> F1 ──┬─> F2 ──┬─> F4 ──┐
     │        │        │        ├─> F10 ─> F11
     │        └─> F3 ──┴────────┘
     │                 │
     └─> F5 ─> F6 ─> F7 ┘
              │
              └─> F8 ─> F9
```

- **F1 e F2** podem rodar em paralelo (F1 roda 2×: antes e depois da nova ordem).
- **F3** pode começar após F0; **F4** espera F2+F3.
- **F5** é a fase mais longa; começar cedo em paralelo com F3/F4 (conteúdo autoral).
- **F8** espera F1+F3.
- **F11** fecha o ciclo.

### Mapa de releases

| Release | Fases | Tipo | Status |
|---|---|---|---|
| `v19.1.0` | F0 + F1 + F2 | minor | ✅ Entregue |
| `v20.0.0` | F3 + F4 | major | ✅ Entregue |
| `v20.3.0` | F5 (infra + Ondas A–D) | minor | ✅ Entregue |
| `v20.4.0` | F7 P0 + A1 (17 idiomas) | minor | ✅ Entregue |
| `v21.0.0` | **F6 + F7 completos** + B1–B8 | **major** | ✅ **Entregue** |
| `v22.0.0` | **F5 (`85/85`) + 8 Módulos Secundários (P0–P2) + F8 v4 (`F8.0–F8.9` canary)** — snapshot original da release; ativação global F8 em `v22.0.2`; estado atual `tutorPedagogy=true`. | **major** | ✅ **Entregue** |
| `v22.0.2` | **Ativação Global F8 v4 (`CURRICULUM_FLAGS.tutorPedagogy = true`)** | **patch** | ✅ Entregue |
| `v22.0.3` | **Hotfix F8 v4 (`49/49` nos 17 idiomas) + Google Compliance (`G01–G06`)** | **patch** | ✅ Entregue |
| `v22.0.4` | **Cloudflare Security Hardening (`P1-01`, `P1-02`, `P2-01`, `P2-02`)** | **patch** | ✅ Entregue |
| `v22.1.0` | **F9 (Tutor offline honesto) + Simulados E1/E2 + gate `exams:audit`** | **minor** | ✅ Entregue |
| `v22.2.0` | **Simulados E2 — Onda final de autoria (§28.2)** | minor | ✅ Concluído |
| `v22.2.1` | **Hardening final v22.2.1** — JWT/RBAC, Google OAuth + revogação + webhook, rotas + rate + validação, PITR/OAuth paginação + keyring + `dryRun`, docs + Google Compliance + pendências. **Correção de auditoria:** F9 já concluída e ativa desde `v22.1.0`; `tutorOfflineDrill=true`; F10 **não iniciado**; nada de F9/F10 alterado nesta release. Texto original `F9/F10 not started`, quando preservado no snapshot original, não reflete F9 já entregue. | patch | ✅ Concluído |
| `v23.0.0` | **F10 + F11 + Documentos Legais Multiplataforma + Auth/JWT Single-Flight + Ciclo 7 `M0–M3` nos 17 idiomas** (`textProfilePending === 0`, `2.546` unidades, `17.740` palavras únicas; revisão nativa `REVISÃO_HUMANA_PENDENTE`) | **major** | ✅ Concluído |
| `v24.0.0` | **Ciclo 7 `M4` + `M5` completos + Auditoria UI/UX + ESLint** (`ptHeuristic === 0`, `ptLeak === 0`, `85` vídeos, `900` cenários Tutor IA V9, 5ª trilha `survival` A1–A2 = `476` unid. sem colisões, barra `Ecossistema`, protocolo `docs/08`, ESLint flat config; revisão nativa `REVISÃO_HUMANA_PENDENTE`) | **major** | ✅ **Concluído (Atual)** |

### 18.1 Estimativa de esforço (dev-days, 1 agente)

| Fase | Esforço | Complexidade | Observação |
|---|---|---|---|
| F0 — Instrumentação | 2–3 | Baixa | Script + flags + CI |
| F1 — Vocab ledger | 4–6 | Média | 17 idiomas parametrizados |
| F2 — Planner + syllabus | 8–12 | Alta | Curadoria A1/A2/B1 consome tempo |
| F3 — Mastery + scoring | 6–8 | Alta | Telemetria no player |
| F4 — Checkpoints | 8–10 | Alta | Engine + UI + gate + persistência |
| F5 — Texto + leitura extensiva | 25–40 | **Muito alta** | Conteúdo autoral domina o esforço |
| F6 — Imersão B2/C1 | 10–15 | Alta | Tradução de dados em 16 idiomas |
| F7 — Mix de exercícios | 5–7 | Média | Depende de F5 |
| F8 — Tutor pedagógico | 10–14 | Alta | Prompt + taxonomia + rubrica |
| F9 — Fallback offline | 3–5 | Média | Drill determinístico |
| F10 — Placement/certificação | 4–6 | Média | Migração de estado |
| F11 — Perf/a11y/E2E | 5–8 | Média | Fechamento |
| **Total** | **≈ 90–134** | — | Sem contar revisão de conteúdo e QA humano |

> **Custo de conteúdo (F5):** ~540 passagens longas (EN/ES primeiro). A 1,5–2 h por passagem com QA, isso representa **~800–1.080 h** de autoria/validação — é o verdadeiro gargalo do ciclo. Planejar ondas e não prometer C1 "completo" antes da Onda A+B.

### 18.2 Anti-padrões proibidos (o agente não pode "burlar" os KPIs)

| Anti-padrão | Por que é proibido |
|---|---|
| Inflar texto com repetição/glossário para atingir contagem de palavras | Quebra P4 e a qualidade pedagógica; o auditor deve medir **palavras únicas/parágrafos**, não só tokens. |
| Marcar `isRecycled` em tudo para "zerar duplicação" | Fraudaria o KPI; o auditor mede também cobertura de donos e itens novos reais. |
| Baixar thresholds do `curriculum:audit` | Explicitamente proibido na Seção 12.3 do `AGENTS.md`. |
| Concluir missão com `includes()` de uma palavra | Viola 11.10; testes negativos obrigatórios. |
| Subir `skillScores` no fim da lição sem telemetria | Viola 11.7; teste de integração compara lição boa vs. ruim. |
| Usar `score = 100` em checkpoint | Viola 11.6; teste E2E verifica reprovação. |
| Retornar fala canned como se fosse IA | Viola 11.9; teste verifica `offlineMode` explícito. |
| Reordenar por `array.sort` instável | Viola P2/11.3; teste de determinismo roda 2× e compara. |
| Duplicar unidade para "cobrir" nível | Viola 150/30 e `titlePt` único. |
| Esconder unidade já concluída atrás de gate | Viola 11.3. |

---

## 19. Matriz de rastreabilidade (recomendação → tarefa)

| Recomendação original | Fase | Tarefas |
|---|---|---|
| Deduplicar vocabulário | F1 | ledger, `isRecycled`, cap, testes |
| Ligar grafo de pré-requisitos | F2 | planner, syllabus, gates |
| Checkpoint cumulativo real | F4 | engine, quiz UI, gate, persistência |
| Trocar `+7` por desempenho | F3 | telemetria, `scoreLesson`, `handleCompleteLesson` |
| Corrigir Speaking | F3 | similaridade, limiar por nível, feedback |
| Ordem por progressão gramatical | F2 | syllabus A1/A2/B1 + topological sort |
| Teto de itens novos + reciclagem | F1 | cap + gap + ledger |
| Escalar texto por nível | F5 | perfis + `extensive_reading` por ondas |
| Remover PT de B2/C1 | F6 | tradução de dados + detector + teste forte |
| Variar mix de exercícios | F7 | `exerciseMix` + `paraphrase` |
| Prompt com contexto curricular | F8 | `tutorPromptBuilder` + schema |
| Taxonomia de erro | F8 | `errorTaxonomy` + `MistakeEntry.errorTag` |
| Missão com rubrica | F8 | `tutorMissionRubric` + negativos |
| Fallback offline honesto | F9 | `tutorOfflineDrill` + banner |
| Placement/certificação coerentes | F10 | migração + critérios |
| Performance/a11y/E2E | F11 | chunks, medição, specs |

---

## 20. Prompt mestre para o agente implementador

> Copie o bloco abaixo como instrução inicial do agente que executará este plano.

```text
Você é o agente implementador do Ciclo 6 do FluentBridge Academy.
Leia integralmente docs/06-PLANO-REESTRUTURACAO-CURRICULAR.md e AGENTS.md (Seções 11 e 12).

REGRAS INVIOLÁVEIS
1. Nunca relaxar testes. Se um invariante quebrar, corrija o código.
2. Manter 150 unidades/idioma e 30 por nível (147 + 3 idioms).
3. Toda alteração com cabeçalho @file e atualização de CHANGELOG/docs pertinentes.
4. Executar as fases na ordem de dependência da Seção 18. Não pular a Fase 0.
5. Usar feature flags de src/config/curriculumFlags.ts; permitir rollback por flag.
6. Campos novos em tipos são opcionais e a migração tolera estado antigo.
7. Nunca colocar mídia pesada no bundle. Zero chunks > 500 kB.
8. PowerShell 5.1: encadear com '; if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE };'.

PROCESSO POR FASE
a) Ler a seção da fase e os arquivos citados.
b) Escrever/atualizar testes primeiro (quando a fase define testes).
c) Implementar em passos pequenos e atômicos.
d) Rodar: node --check (js), npx tsc --noEmit, npx vitest run src, npm run build, npm run curriculum:audit.
e) Se UI/rota: npx playwright test.
f) Atualizar docs/06 (marcar [x]), CHANGELOG.md e docs/README.md se necessário.
g) Reportar: o que mudou, métricas antes/depois, riscos e rollback.

CRITÉRIO DE PARADA
- Se a auditoria não melhorar o KPI da fase, NÃO avance para a próxima.
- Se um teste existente falhar por mudança de comportamento intencional, atualize o teste
  apenas se o novo comportamento for o especificado neste plano; caso contrário, reverta.

ENTREGA
- Commits pequenos por tarefa, mensagem 'feat(curriculum): ...' ou 'fix(curriculum): ...'.
- Ao final de cada release, seguir o checklist de release do AGENTS.md (Seção 10).
```

---

## 21. Checklist de PR por fase

- [ ] Cabeçalho `@file` em todos os arquivos criados/alterados.
- [ ] Testes novos cobrindo o comportamento e os casos negativos.
- [ ] `npx tsc --noEmit` — 0 erros.
- [ ] `npx vitest run src` — 100% verde.
- [ ] `npm run build` — 0 erros, 0 avisos Rollup, 0 chunks > 500 kB.
- [ ] `npm run curriculum:audit` — KPIs da fase atingidos.
- [ ] Playwright (se UI) — 100% verde.
- [ ] Feature flag documentada e rollback testado.
- [ ] `docs/06` atualizado (fase marcada).
- [ ] `CHANGELOG.md` atualizado.
- [ ] Nenhum `test.skip`, `expect(true)` ou asserção afrouxada.
- [ ] Migração de estado testada com usuário "v0".

---

## 22. Riscos gerais e mitigação

| Risco | Prob. | Impacto | Mitigação |
|---|---|---|---|
| Conteúdo longo insuficiente para B2/C1 | Alta | Alto | Ondas por idioma; UI marca `textProfilePending`; não simular texto |
| Ordenação quebrar experiência de usuário existente | Média | Alto | Gate `soft` + `ConfirmDialog` + flag |
| Dedupe reduzir demais o vocabulário em idiomas compactos | Média | Médio | Override de cap por idioma + auditoria |
| Checkpoint bloquear aluno em produção | Média | Alto | Modo `soft` padrão; grandfather de concluídos |
| Scoring novo punir usuários antigos | Média | Médio | Migração inicializa mastery por `skillScores/100` |
| Custo de Gemini subir com prompt maior | Média | Médio | Cache de prompt por cenário + limite de tokens + fallback drill |
| Bundle crescer com novos motores | Média | Médio | `manualChunks` por domínio + lazy |
| Testes de 17 idiomas ficarem lentos | Alta | Baixo | Suíte `test:curriculum` separada no CI |

---

## 23. Definição de pronto do Ciclo 6

1. Auditoria atinge **todos** os KPIs da Seção 1.3.
2. Nenhuma unidade B2/C1 com português pedagógico (exceto `pt`).
3. 100% dos módulos com checkpoint real e gate funcional.
4. Skill scores e certificados derivados de evidência.
5. Tutor sempre contextualizado, com taxonomia de erro e missão por rubrica.
6. Offline explícito e útil.
7. `tsc`, Vitest, build, Playwright e auditoria verdes.
8. Documentação (`docs/06`, `docs/README.md`, `CHANGELOG.md`, `AGENTS.md`) sincronizada.

---

# PARTE V — Anexos Técnicos, Histórico Consolidado & Radar Curricular

## 24. Anexo A — Evidências de código (para consulta rápida)

| Sintoma | Arquivo | Ponto exato |
|---|---|---|
| Ordem só por nível | `src/data/courseLoader.ts` | `sortByLevel` (linhas 18–22) |
| Template único de unidade | `src/data/curriculum/courseBuilder.ts` | geração de steps |
| Injeção repetitiva | `src/utils/courseCohesion.ts` | `enrichCourseCohesion` (582+) |
| Módulos `chunk(4)` | `src/utils/courseCohesion.ts` | `buildCourseModules` (369) |
| Grafo não usado | `src/utils/knowledgeGraphEngine.ts` | exportado, sem consumidor na trilha |
| `+7` fixo | `src/hooks/useLearningFlow.ts` | `handleCompleteLesson` (183–186) |
| Speaking sempre correto | `src/components/steps/useLessonSpeaking.ts` | `onResult` |
| Checkpoint = 100 | `src/components/TrailCheckpointModal.tsx` | botão "Concluir (+60 XP)" |
| Prompt genérico | `src/utils/aiTutorEngine.ts` | `generateTutorReply` / prompt |
| Regex de erro | `src/utils/aiTutorEngine.ts` | `BRAZILIAN_MISTAKE_RULES` (42–99) |
| Missão por keyword | `src/components/tutor/tutorHelpers.ts` | `evaluateScenarioMissions` (90) |
| Imersão furada | `src/data/curriculum/expansionV9/expV9_*.ts` | `question/options/explanation` PT |
| Teste fraco de imersão | `src/utils/__tests__/curriculum.test.ts` | 129–148 |

---

## 25. Anexo B — Definições de constantes

```ts
// src/utils/curriculum/vocabLedger.ts
export const NEW_ITEM_CAP = { A1: 6, A2: 6, B1: 7, B2: 8, C1: 9 };
export const MIN_RECYCLE_GAP = { A1: 4, A2: 4, B1: 5, B2: 6, C1: 6 };

// src/utils/curriculum/textProfile.ts
export const TEXT_PROFILE = {
  A1: { reading: [40, 70],   listening: [25, 40],  speaking: [8, 14],  writing: [20, 35] },
  A2: { reading: [70, 120],  listening: [40, 70],  speaking: [10, 16], writing: [30, 60] },
  B1: { reading: [150, 250], listening: [70, 120], speaking: [14, 22], writing: [60, 100] },
  B2: { reading: [280, 400], listening: [120, 180],speaking: [18, 28], writing: [100, 160] },
  C1: { reading: [450, 650], listening: [180, 260],speaking: [22, 35], writing: [160, 240] },
};

// src/utils/curriculum/checkpointEngine.ts
export const CHECKPOINT_PASS = { A1: 70, A2: 70, B1: 75, B2: 80, C1: 80 };
export const CHECKPOINT_MIN_ITEMS = { A1: 10, A2: 10, B1: 12, B2: 12, C1: 12 };

// src/utils/curriculum/speakingScore.ts
export const SPEAKING_PASS = { A1: 0.5, A2: 0.55, B1: 0.6, B2: 0.7, C1: 0.75 };
```

---

## 26. Histórico Consolidado de Entregas (`v19.1.0 → v21.0.0`)

### 26.1. Snapshot Histórico `v20.4.0` — Correções Arquiteturais F7 & Conformidade Global A1
- **P0 em `applyExerciseMixInjections` (`src/utils/courseCohesion.ts` + `src/data/courseLoader.ts`):** passou a receber `bundle.vocab` (`courseVocab`) indexado por `topicId`, restaurando `picture_choice`, `fill_blank` (`-cohesive-vocab-cloze`) e `distractors` em `word_bank` nos **510 tópicos A1** dos 17 idiomas, e corrigindo a precedência `??` vs `>=` da 2ª injeção de `fill_blank`.
- **Alinhamento da Matriz §12.1 (`src/utils/curriculum/exerciseMix.ts`):** mínimos oficiais restaurados; avaliação combinada `dictation_story`; suporte a `courseVocab` em `computeMixDiagnostics`.
- **Conformidade A1 (`510/510`):** remoção de ditados redundantes em A1 preservando stories autorais e exemplos naturais (`0` meta-fallbacks e `0` `exampleMismatchCards`). Na `v20.4.0`, `immersion` permanecia `false` e A2–C1 desativados aguardando o lote completo entregue na `v21.0.0`.

### 26.2. Fechamento Integral F6 + F7 & Validação F0–F5 (`v21.0.0`)
- **Ativação integral (`src/config/curriculumFlags.ts`):** `CURRICULUM_FLAGS.immersion = true` (`IMMERSION_ENABLED` = **34** alvos `17 idiomas × {B2, C1}`) e `CURRICULUM_FLAGS.exerciseMix = true` (`EXERCISE_MIX_ENABLED` = **85** alvos `17 idiomas × 5 níveis`).
- **F6 — Imersão B2/C1 (`1.020` tópicos / `17` idiomas):** `CURRICULUM_FLAGS.immersion` conectado em todo o runtime (`isImmersionLevel`, `courseBuilder.ts`, `courseCohesion.ts`, `optionBalancer.ts`); `languageDetector.ts` endurecido (scripts não-latinos mistos, `STOPWORDS.en` ampliado para `pt`, remoção de `'com'` em ES, `diacriticHint` refinado); limpeza completa de vazamentos em todos os campos reais (`story.settingPt`, `tip-2.tip.warning`, `speaking-2.translationPt`, glossários parentéticos em `ru/zh/ar/nl/af/sv/he`, `idiomsSlangExpansion.ts`, `expansionV9/*`, `turkishExpansion.ts`, `norwegianExpansionPart1/2.ts`, `danishExpansion.ts`) → **0 vazamentos auditados** (`1.020/1.020`).
- **F7 — Exercise Mix Matriz §12.1 (`2.550` tópicos / `17` idiomas × `5` níveis):** `buildParaphraseStep` semanticamente coerente derivado da própria `sourceSentence` (com normalização `\p{M}` AR/HE e filtro CJK); `ParaphraseStepView`, `WordBankStepView`, `SpotErrorStepView` e `LessonFooterBar` localizados e acessíveis; `dictation` preservado em A2/B1 via alternância determinística nos 17 idiomas; `buildSecondarySpeakingStep` C1 com `22–35` palavras; `courseLoader.ts` com imports estáticos (**0 avisos Rollup**); `f6f7FullIntegration.test.ts` em `it.each`.
- **Qualidade & Integridade (`v21.0.0`):** correção global UTF-8 (`TrailCheckpointModal.tsx`, `checkpointEngine.ts`, `mistakeBank.ts`, `ext_ru.ts`, `ext_tr.ts`, `encodingIntegrity.test.ts` em `src/`, `docs/`, `e2e/`, `cloudflare-worker/`) e `buildWordBankSentenceDistractors` com 3 transposições sintáticas sem sinônimos válidos nem pista de vírgula CJK.
- **Escopo em aberto encerrado na `v22.0.0`:** a pendência de `p50` de `reading` curto e todos os P0/P1/P2 do §27 foram resolvidos na `v22.0.0`.

### 26.3. Fechamento F5 (`85/85`), Reforma dos 8 Módulos Secundários & F8 v4 Canary (`v22.0.0`)

> **Snapshot original preservado + correção atual:** neste registro histórico `v22.0.0`, F8 v4 era canary e `CURRICULUM_FLAGS.tutorPedagogy` permanecia `false`. **Atualmente flag `true`:** ativação global `v22.0.2`, hotfix `v22.0.3`; ver Estado atual §13. O histórico abaixo não deve ser lido como configuração vigente.
- **F5 §10.5 (`85/85`):** `1.020` passagens autorais de leitura (`a1a2Reading/a1a2_<lang>.ts`) + `countWords()` CJK (`text.ts`) + `ext_de.ts` desduplicado → **`85/85`** `reading.p50` no `curriculum:audit` (`0` chunks > 500 kB).
- **Reforma P0/P1/P2 dos 8 Módulos Secundários:** todos os itens P0/P1/P2 listados no §27 foram corrigidos e validados (Graded Readers com quiz em 17×5, ScriptStrokeTrainer multilíngue, Drills/L1 sem viés/farming e PT PLE EN→PT, Podcasts/Vídeos expandidos, YouTube em Modo Transcrição Local, Trilhas Especializadas com `masteryByConcept`, Simulados/Placement de-clonados e SRS sem duplicação de reciclados).
- **F8 v4 (`F8.0–F8.9`) em modo Canary:** implementado integralmente (`errorTaxonomy.ts`, `tutorMissionRubric.ts`, `tutorPromptBuilder.ts`, `tutorSessionScoring.ts`, `addConfirmedTutorMistake`, `AITutor.tsx`, `TutorMissionsBar.tsx`, `TutorChatMessages.tsx`), simulação `15/15` (`0` divergências) e auditorias independentes **Neon** + **Hydrogen** com veredito **`APROVADO`**. `CURRICULUM_FLAGS.tutorPedagogy` permanece **`false`** em produção até aprovação explícita do usuário.

---

## 27. Radar de Evolução Curricular — Guias de Gramática & Módulos Complementares

> Auditoria independente realizada em `v21.0.0` sobre **todos os módulos fora da trilha principal A1–C1** — **todos os P0, P1 e P2 abaixo foram resolvidos e validados na `v22.0.0`**:

| Módulo Auditado | Volume Real | Principais Achados / Oportunidades Priorizadas |
|---|---|---|
| **Guias de Gramática** (`src/data/grammar/*`, `TipsLibrary.tsx`) | `3.400` entradas (`200`/idioma) | **P1:** `nb` tem `1` seção única, `tr` tem `35`, `pt` tem **74 seções** (75 pills na UI); `371/1.356` (27,4%) entradas B2/C1 com vazamento PT (`nb: 52, nl: 51, tr: 49, da: 48, sv: 46, ar: 45, af: 45, he: 22, en: 12, ru: 1`); apenas **1,9%** (`64/3.400`) têm `note` (exceções/armadilhas L1); `4` títulos duplicados; `examplePt` duplicado no B2/C1 em `TipsLibrary.tsx:613,627`; zero link para `topicId`/`conceptKey`/`GrammarDrillLab`. |
| **Drills Gramaticais & L1** (`grammarDrills.ts`, `l1InterferenceEngine.ts`) | `184` drills + `51` L1 | **P0:** Viés severo de resposta (`[133, 40, 11, 0]` = **72,3% A, 0% D**; 7 idiomas 100% A; L1 = **100% A `51/51`**); `pt` L1 (`l1-pt-1..3`) feito para falantes nativos BR (`ratificar`/`retificar`) em vez de EN→PT. **P1/P2:** `tr/he/nb/da/pt` têm só `8` drills vs `12`; `onRecordMistake` omite `errorTag`; XP `onEarnXp(5)` farmável ao reiniciar. |
| **Graded Readers & F5 Reading Curto** (`gradedReaders.ts`, `reading` steps) | `85` capítulos + `2.550` steps | **P1:** **0/85 (0%)** capítulos atingem `TEXT_PROFILE.reading.min` (`11–28` palavras em B2/C1, 2 frases nos 16 não-`en`), `0` perguntas de compreensão e `showPt` ligado por padrão em B2/C1; na trilha principal, `2.548/2.550` `reading` curtos mantêm `p50` de `18–21` palavras. |
| **Podcasts, Vídeos & YouTube** (`podcastEpisodes.ts`, `interactiveVideos.ts`) | `85` podcasts + `51` vídeos | **P1:** **69,8%** das falas de podcast (`595/852`), **66,7%** dos checkpoints (`170/255`) e **85,8%** das falas de vídeo (`394/459`) são boilerplate repetido (9 idiomas têm só **1 fala autêntica/vídeo**); `TipsLibrary` omite callbacks de conclusão (`0 XP`); `pt` podcast atribui `voice: 'male'` para `Camila`; fallback SM-2 salva `"Contexto: ..."` sem consultar `inLessonLexicon`. |
| **Trilhas Especializadas** (`specializedTracks/*`, `useLearningFlow.ts:258`) | `408` unidades (`24`/idioma) + `2.040` cards | **Forte:** `0/2.040` sobreposição lexical com a trilha principal. **P0:** Isoladas de F1–F7; bug vivo em `useLearningFlow.ts:258` (`spec-*` não encontrado em `loadedCourses.topics` → cai em `'A1'` e zera `masteryByConcept`); `354` vazamentos B2/C1 (`pt: 41`); `explanation` copia resposta certa; `minWords: 16` até no C1. |
| **Simulados & Placement** (`exams/*`, `placement/*`) | `100` simulados (`1.200` Qs) + `680` placement Qs | **P0:** Viés de alternativa (`90,8%` A/B em simulados; `86,2%` A/B no placement com `nl` 85% B e `it` 0% C/D); **`pt` placement `24/24` A1–B1 em PT em vez de EN**; `tr` placement `9/16` B2/C1 em PT. **P1:** **48,0%** (`576/1.200`) das questões de simulado são clones de `examEnrichment.ts`; score oral salvo antes da rubrica IA; placement descarta diagnóstico (não semeia `masteryByConcept` nem recomenda unidades). |
| **Cenários Tutor IA** (`tutorScenarios*.ts`, `tutorHelpers.ts`) | `850` cenários (`2.550` metas) | **P0 (alvo direto F8):** `evaluateScenarioMissions` usa substring simples + mapa EN de 22 palavras (quebra em scripts não-latinos e aceita negação); `167/340` B2/C1 com PT; fallback offline canned (`aiTutorEngine.ts:210`, alvo F9); ganho fixo `+4/+3` (`useLearningFlow.ts:715`). |
| **SRS, Collocations, Lexicon & Script Trainer** | `69` collocations + `219` lexicon + `11` scripts | **P0 (Bug vivo):** `ScriptStrokeTrainer.tsx:36-49` importa só `ja/zh/ru/ar`, fazendo `he, tr, nb, da, sv` renderizarem **Hiragana japonês** mesmo já existindo `HEBREW_ALEFBET`, `HEBREW_NIQQUD`, `TURKISH_SPECIAL_LETTERS` e `NORDIC_SPECIAL_LETTERS` em `scriptTrainerData.ts`! **P0:** `vocabUnlock.ts` duplica cards `isRecycled` no SRS e cards `video-immersion` somem sob filtro CEFR. |

---

## 28. Radar de Simulados — Imersão (E1) & Perfil de Texto (E2)

> Auditoria permanente: `npm run exams:audit` (`scripts/exams-audit.mjs`), relatório em `reports/exams-audit.json`. Com `--strict`, o script falha (exit 1) se um KPI bloqueante regredir.

### 28.1 E1 — Zero vazamento de PT em B2/C1 (`v22.1.0`)

- **Escopo medido:** `prompt`, `options`, `explanation`, `passageText`, `audioText`, `writing.prompt`, `writing.rubricCriteria`, `writing.modelAnswer`, `speaking.title`, `speaking.parts[].prompt/bulletPoints/evaluationCriteria` dos **100 simulados** (`B2`/`C1`), nos **17 idiomas**.
- **Antes:** `126` campos com PT em `37` exames e `13` idiomas (`en 14, de 26, nl 14, af 6, sv 7, ru 10, ja 5, zh 9, ar 6, tr 5, he 7, nb 8, da 9`).
- **Depois:** `0/4.312` campos com PT (`0,00%`), incluindo os `28` `writing.rubricCriteria` que o detector só captura ao unir o array.
- **Regra:** tradução integral no idioma-alvo, preservando nomes próprios, números e trechos citados; arrays mantêm tamanho e ordem (a alternativa correta não muda).
- **Gate:** `exams-audit.mjs` usa `detectPedagogicalLeak` real (não lista de boilerplate) e trata `rubric`/`bullets`/`options` como array unido por espaço.

### 28.2 E2 — Perfil de texto por CEFR (ondas autorais)

- **Fonte dos ranges:** `TEXT_PROFILE` (`src/utils/curriculum/textProfile.ts`) — `B1 150–250`, `B2 280–400`, `C1 450–650` palavras; `countWords()` aplica `chars/2` em CJK.
- **Infraestrutura entregue (`v22.1.0`):** `src/utils/exams/examTextProfile.ts` mede passagens únicas por exame, calcula `pending`, `pendingPassages`, `totalWords` e `wordsNeeded`; o catálogo (`ExamCatalogView`) e o runner (`ExamRunnerView`) exibem o selo honesto **"Conteúdo em expansão"** com `totalWords/minWords` e tooltip explicativo (PT/EN/ES).
- **Regra anti-simulação:** é proibido concatenar frases soltas, glossários ou exemplos para atingir a contagem. Passagem abaixo do perfil permanece `pending` até receber texto autoral.
- **Baseline medido:** `100/100` exames pendentes; `184/192` passagens não-CJK com menos de `80` palavras (`p50` B1 `35`, B2 `39`, C1 `40`); lacuna estimada em **~58k palavras autorais**.
- **Ondas de autoria (ordem):**
  1. **Onda 1 — inglês (`en`)**: `ielts`, `toefl`, `toeic`, `cambridge`, `celpip`, `det`, `celpe-bras` (5 exames por formato) com passagens `B1/B2/C1` no perfil.
  2. **Onda 2 — germânicos/nórdicos (`de, nl, af, sv, da, nb`)**: `goethe`, `testdaf`, `nt2`, `taaltoets`, `swedex`, `norskprove`, `pd3`.
  3. **Onda 3 — românicos (`es, fr, it, pt`)**: `dele`, `delf`, `dalf`, `cils`, `celi`, `celpe-bras`.
  4. **Onda 4 — não latinos (`ru, ja, zh, ar, he, tr`)**: `torfl`, `jlpt`, `hsk`, `alpt`, `yael`, `tomer` (contagem CJK por `chars/2`).
- **Critério de conclusão por onda:** `textProfile.pendingExams === 0` para os formatos da onda, `exams:audit --strict` verde e nenhuma passagem `aboveMax` (não inflar texto).
- **Métrica de acompanhamento:** `textProfile.byLanguage` (exames, pendentes, passagens, `belowMin`, `belowMinWordsNeeded`) no relatório JSON.

- **Entrega final da Onda final (`v22.2.0`, E2 concluído):** todos os **100 simulados** nos **17 idiomas** atingem o perfil por CEFR em **todas** as passagens de leitura; **`textProfile.pendingExams === 0`**; **nenhuma passagem `aboveMax`**; **`exams-audit --strict` verde**. Resultado medido final: `0/100` pendentes; `0` `belowMin`; `0` `aboveMax`; `imersão B2/C1: 0/4.312`; baseline inicial `~58k` palavras autorais reduzida a `0`. Autoria feita em **idioma-alvo** em parágrafos coerentes sobre o tema de cada passagem; critério anti-simulação (`não concatenar frases soltas, glossários ou exemplos para atingir contagem`) respeitado. Nenhuma pergunta, resposta, gabarito, cenário, áudio, rubrica, `speaking`, `writing`, idioma, nível ou estrutura foi removido; opcionais preservados.
- **Gate reforçado (`scripts/exams-audit.mjs`):** `npm run exams:audit -- --strict` agora **falha** quando `textProfile.pendingExams > 0` ou quando qualquer passagem está `aboveMax`, além dos KPIs bloqueantes já existentes.
- **Build & bundle (`v22.2.0`):** `npx tsc --noEmit` **0**; `npx vitest run src` **97/97** arquivos **561/561** testes; `npm run curriculum:audit` verde; `npm run build` **0 erros**, **0 avisos Rollup**, **nenhum chunk JS acima de 500 kB**. Extraído `SPEAKING_TEMPLATES` (`src/data/exams/examSpeakingTemplates.ts`); extraído `ROMANCE_SEEDS` (`src/data/exams/examRomanceSeeds.ts`); novo `manualChunks` `exams-romance-seeds` (`vite.config.ts`); `exams-enrichment` reduzido. **Nenhum arquivo temporário no repositório**; scans/additions temporárias mantidas fora da árvore.

### 28.4 Hardening final v22.2.1 (segurança, não currículo)

- **Correções P0/P1:** JWT stale removido; fresh Supabase revalidation; expired/invalid/revoked `401`; common `403`; verified admin; `app_metadata.role` + `ADMIN_EMAILS`; `user_metadata` + `userEmail` cannot escalate; `ADMIN_EMAILS=silaswf@gmail.com`; no `DEFAULT_ADMIN_EMAILS`. Tutor `callGeminiJson`, `/api/gemini-tutor`, `useCloudProxy=false`, JWT `Authorization`, offline/demo.
- **Google:** OAuth `state` `iat`,`exp`,`n`, HMAC + replay `calendar/oauth-state`; reject invalid/expired/tampered/replay; `res.ok`; `GOOGLE_REVOKE_URL`; remote `revokedRemote`, `localCleared`, `migrate=false`; `deleteStoredUserOAuth`, `revokeGoogleCalendarBeforeAccountDelete`, `clearLocalGoogleKeys`; `GOOGLE_WEBHOOK_TOKEN`, `X-Goog-Channel-Token`, `safeEqualText`, validation + rate.
- **Rotas:** `/api/push`, `/api/moderate`, `/api/tts`, `/api/voice-session`, `/api/media/list`, `/api/telemetry`, `/api/rum`, `/api/admin`; auth + admin + rate + validation; push ownership + admin + `dedupeKey`; TTS + voice + offline; telemetry sanitization.
- **Criptografia/R2:** `listAllR2Objects`; `reencryptPitrSnapshots`, `reencryptStoredOAuthRecords`, `dryRun`, `scanned`, `failed`, `reencrypted`, `alreadyCurrent`, `keyId`, `keyVersion`, `PITR_ENCRYPTION_KEY`, `PITR_ENCRYPTION_KEY_PREVIOUS`, `PITR_ENCRYPTION_KEY_VERSION`, `GOOGLE_CLIENT_SECRET`, legacy, `keyId` + `keyVersion`, `AES-256-GCM`, `AES-GCM`. `docs/02` safe key rotation. **No keys rotated; no real R2 object changed; `dryRun=false` not run.**
- **Google Compliance + pendências:** v22.0.3 `G01-G06`, v22.0.4, v22.2.1; Limited Use; `calendar.events`; `openid`, `email`, `profile`; no `userinfo`, Gmail/Drive/Docs/Sheets/Classroom/Photos; no read/list; no Google Workspace AI; privacy + terms + account deletion + revocation; no new scope/data processor. **Not claimed final external compliance:** Google Cloud Console + credentials + Google test account + real event/revocation + verification + `GOOGLE_WEBHOOK_TOKEN`, `GOOGLE_REFRESH_TOKEN`, `GOOGLE_WEBHOOK_TOKEN`, `ADMIN_EMAILS` production recheck, `PITR_ENCRYPTION_KEY_PREVIOUS`, real `dryRun`, multiplatform real sessions. **CONFIRMED** local + production read-only; **NÃO VERIFICADO** external; **INCONCLUSIVO** no overclaim.
  - **Atualização `29/12/2026`:** a verificação externa **Google OAuth App Verification** foi **aprovada oficialmente** (confirmado pelo responsável em `29/12/2026`, comprovante externo pendente de anexo). Além disso, desde a `v26.1.4`, o escopo `calendar.events` também é usado para **listar eventos** via `GET /api/google-meet/events` (ver registro completo em [docs/02](./02-ARQUITETURA-NUVEM-E-PLATAFORMAS.md)).
- **F9 já concluída e ativa desde `v22.1.0`; F10 não iniciado; no other phase in `v22.2.1`.** Qualquer `F9/F10 not started` em snapshot original refere-se ao escopo daquela release e está superado para F9 pelo estado atual verificado no código; não confundir histórico com flags vigentes.

### 28.3 Outros KPIs já instrumentados (não bloqueantes nesta entrega)

- `writing` abaixo de `minWords`: `77/100` (modelo de resposta curto — corrigir junto das ondas).
- `speaking` com menos de `3` bullets: `260/300` partes.
- Viés de gabarito: `A 326 · B 412 · C 249 · D 213` (meta: distribuição equilibrada).
- Duração divergente entre metadados e simulado: `76` exames.
- Tabelas de bandas: `det` corrigido (`10–59 / 60–89 / 90–119 / 120–144 / 145–160`, sem lacunas nem sobreposição).



---

# PARTE VI — Revisão Completa dos 17 Idiomas & Plano Definitivo `Ciclo 7`

> **Objetivo desta parte:** consolidar a auditoria curricular real pós-Ciclo 6 sobre **todos os 17 idiomas** (trilha principal + módulos complementares) e estabelecer o **plano definitivo de correção da matriz curricular (`Ciclo 7`)** com foco em **sequência pedagógica forte, lógica e coesa por idioma (estilo Busuu / Duolingo)** — sem forçar artificialmente o mesmo número de unidades em línguas tipologicamente diferentes.

> **Governança de invariantes (`AGENTS.md §11.1` atualizada):** por decisão explícita do proprietário, a obrigatoriedade artificial de `150/30` unidades idênticas foi substituída pela obrigação de **sequência pedagógica coesa, lógica e sem duplicatas por idioma (`LANGUAGE_CURRICULUM_BLUEPRINT`, estilo Busuu/Duolingo)**, com syllabus curado (`source: 'curated'`), `0` pré-requisitos não resolvidos, `0` ciclos e densidade lexical real (`≥ 900` palavras únicas).

## 29. Auditoria Curricular Real dos 17 Idiomas (Baseline Pós-Ciclo 6)

### 29.1 Tabela Comparativa da Trilha Principal (`reports/curriculum-audit.json`)

| Idioma | Unidades | Cards (Únicos / Novos / Recicl.) | Reading p50 (A1 / C1) | Listening p50 (B2 / C1) | Writing p50 (C1) | `textProfilePending` | `ptHeuristic` B2/C1 | `immersionMixed` | Pré-req. não resolv. | Plan (ms) |
|---|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|
| **`en`** | 150 | 2.025 (1.023 / 901 / 1.002) | 52 / 458 | 24 / 24 | 28 | 149 | 4 | 383 | 0 | 2 |
| **`es`** | 150 | 2.009 (998 / 895 / 1.011) | 54 / 456 | 18 / 19 | 19 | 150 | **186** | 1.619 | 0 | 12 |
| **`fr`** | 150 | 1.990 (1.065 / 935 / 925) | 54 / 465 | 17 / 16 | 21 | 149 | **12** | 1.530 | 0 | 2 |
| **`it`** | 150 | 2.044 (918 / 815 / 1.126) | 51 / 461 | 17 / 19 | 32 | 150 | **184** | 1.328 | 0 | 1 |
| **`de`** | 150 | 1.990 (1.065 / 930 / 925) | 55 / 457 | 17 / 16 | 31 | 149 | 0 | 1.234 | 0 | 2 |
| **`ru`** | 150 | 1.817 (1.107 / 959 / 710) | 46 / 452 | 20 / 19 | 35 | 150 | 0 | 0 | 0 | 2 |
| **`ja`** | 150 | 2.117 (1.005 / 902 / 1.112) | 62 / 554 | 25 / 28 | 33 | 150 | 0 | 0 | **4** | 1 |
| **`zh`** | 150 | 2.119 (954 / 866 / 1.165) | 47 / 468 | 25 / 30 | 33 | 150 | 0 | 0 | **4** | 2 |
| **`ar`** | 150 | 1.739 (1.150 / 985 / 589) | 48 / 453 | 19 / 21 | 35 | 150 | 0 | 0 | 0 | 2 |
| **`nl`** | 150 | 2.012 (984 / 892 / 1.028) | 57 / 553 | 20 / 21 | 39 | 150 | 2 | 1.660 | 0 | 2 |
| **`af`** | 150 | 2.118 (1.062 / 919 / 1.056) | 55 / 473 | 18 / 20 | 23 | 150 | 1 | 2.491 | 0 | 2 |
| **`sv`** | 150 | 1.934 (1.055 / 927 / 879) | 50 / 468 | 21 / 23 | 26 | 150 | 2 | 1.572 | 0 | 2 |
| **`tr`** | 150 | 1.515 (**487** / **476** / 1.028) | 50 / 453 | 15 / 18 | 30 | 150 | 0 | 461 | 0 | 2 |
| **`he`** | 150 | 1.781 (1.255 / 1.038 / 526) | 49 / 472 | 15 / 17 | 38 | 150 | 0 | 0 | 0 | 2 |
| **`nb`** | 150 | 1.702 (**698** / **683** / 1.004) | 50 / 465 | 20 / 22 | 46 | 150 | 0 | **3.077** | 0 | 2 |
| **`da`** | 150 | 1.518 (**482** / **467** / 1.036) | 51 / 479 | 23 / 25 | 42 | 150 | 1 | **2.950** | 0 | 2 |
| **`pt`** | 150 | 2.547 (1.320 / 1.024 / 1.227) | 56 / 459 | 21 / 25 | 32 | 150 | 0 | 1.937 | **4** | 2 |

**Síntese agregada dos 17 idiomas (snapshot `reports/curriculum-audit.json`):**
- **Total:** `2.550` unidades, `32.977` cards, `16.628` palavras únicas, `0` repetições sem `isRecycled`, `0` unidades acima do cap, `0` unidades com `<3` cards, `0` `titlePt` duplicados, `0` `exampleMismatchCards`, `0` `metaFallbackExamples`, `0` `ptLeakCount` bloqueantes.
- **Planejador determinístico:** cobertura ≥ `96,7%`, tempo `1–12 ms/idioma` (muito abaixo do orçamento de `120 ms`).
- **Reading `p50`:** `85/85` faixas (`17 × 5`) dentro de `TEXT_PROFILE`.
- **Gargalo transversal #1 — Listening & Writing curtos:** `textProfilePending` permanece em `149–150/150` em **todos os 17 idiomas** porque `listening` (p50 B2/C1 `15–30w` vs. meta `120–260w`) e `writing` modelo (p50 C1 `19–46w` vs. meta `160–240w`) ainda estão muito curtos frente ao perfil CEFR.
- **Gargalo transversal #2 — Ausência de syllabus curado fora de `en`:** **16 de 17 idiomas** ainda dependem da heurística `buildDerivedSyllabusEntry` (`rank` baseado em penalidade por geração `core/exp/v4/v9/idioms`), o que explica saltos temáticos entre módulos construídos em ondas diferentes.
- **Gargalo transversal #3 — Sobreposição temática entre ondas (`core` × `v4` × `v9`):** por ex., em `en` A1 existem unidades separadas para farmácia (`en-v4-a1-2` e `en-v9-a1-4`), transporte público (`en-v4-a1-3` e `en-v9-a1-5`) e roupas/tamanhos (`en-v4-a1-6` e `en-v9-a1-3`) dentro do mesmo nível A1.

### 29.2 Inventário dos Módulos Complementares (17 Idiomas)

| Módulo | Cobertura Medida | Achado Principal para o Ciclo 7 |
|---|---|---|
| **Guias de Gramática** (`src/data/grammar/*` + `grammarGuide.ts`) | `200` entradas/idioma (`168–172` nos arquivos extra/v4 + `32` base em `grammarGuide.ts` = `3.400` total) | Bom volume uniforme, mas **sem vínculo forte `conceptKey` ↔ unidade da trilha** e sem progressão explícita amarrada ao syllabus curado. |
| **Trilhas Especializadas** (`src/data/specializedTracks/*`) | `4` trilhas × `6` unidades = `24`/idioma (`408` total) | Todas concentradas em B1–C1 (`business`, `tech`, `health`, `travel`). Faltam microligas ou trilhas introdutórias A1–A2 (viagem básica, sobrevivência). |
| **Placement CAT** (`src/data/placement/*`) | `40` questões/idioma (`680` total) | Cobertura uniforme; agora alimenta `masteryByConcept` e pulo opcional (F10). Precisa alinhar IDs de questão aos novos `conceptKey` curados. |
| **Simulados Oficiais** (`reports/exams-audit.json`) | `100` simulados (`25` formatos × `4`), `1.200` questões, `0` vazamentos PT em `4.312` steps | E1 e E2 verdes (`0/100` pendentes). Próxima evolução: balancear gabaritos e expandir `writing`/`speaking` para o perfil completo. |
| **Podcasts de Imersão** (`podcastEpisodes.ts`) | `5` episódios/idioma (`85` total) | Cobertura básica uniforme; ligar cada episódio a um módulo temático e `conceptKey`. |
| **Vídeos Interativos** (`interactiveVideos.ts`) | `3` clipes/idioma (`51` total) | Menor densidade multimídia por idioma; meta Ciclo 7: ampliar de `3` para `5+` clipes/idioma. |
| **Cenários Tutor IA** (`tutorScenarios*.ts` + `V9`) | `40–100` cenários por idioma (base + V4 + V9) | Forte em `en/es/fr/it/de/pt/tr/he/nb/da`; idiomas com menor volume de cenários V9 (`tr/he/nb/da/pt` sem pasta `tutorScenariosV9/`) devem receber cenários de integração A2–C1. |
| **Script Trainer** (`scriptTrainerData.ts`) | `60 kB` cobrindo `ru, ja, zh, ar, tr, he, nb, da` | Essencial integrar o treino de escrita/alfabeto **antes** das unidades A1 comunicativas para `ja, zh, ar, he, ru`. |
| **Imersão B2/C1** | `pt` invertido (EN→PT); demais 16 em idioma-alvo | Revisar falsos positivos de cognatos (`immersionMixed` em `nb/da/af/nl`) e limpar heuristicamente textos residuais em **`es` (186)**, **`it` (184)** e **`fr` (12)**. |

---

## 30. Diagnóstico Individual dos 17 Idiomas

| # | Idioma | Diagnóstico Curricular (Forças & Lacunas Reais) | Recomendação de Sequência Pedagógica (Ciclo 7) |
|---:|---|---|---|
| 1 | **Inglês (`en`)** | Único idioma com `syllabus.en.ts` curado; boa profundidade lexical (`1.023` únicas). Porém acumula duplicatas temáticas A1 entre `v4` e `v9` (farmácia, transporte, roupas) e `149/150` pendentes em Listening/Writing. | Refatorar A1–C1 removendo sobreposição `v4 × v9`, consolidando `120–135` unidades densas (ou `150` distintas se mantido §11.1) com espirais explícitas de tempos verbais. |
| 2 | **Espanhol (`es`)** | Bom equilíbrio lexical (`998` únicas), mas **maior `ptHeuristicB2C1Steps` (186)** por proximidade lexical/estrutural PT–ES e `planningMs = 12 ms`. | Criar `syllabus.es.ts` focado em contraste **Portunhol Zero** (falsos cognatos, *ser/estar/hay*, *pretérito indefinido vs. imperfecto*, subjuntivo) e auditar manualmente os 186 hits B2/C1. |
| 3 | **Francês (`fr`)** | Boa riqueza lexical (`1.065` únicas), `12` hits heurísticos B2/C1 e Listening B2/C1 curto (`17/16w`). | Criar `syllabus.fr.ts` priorizando fonologia nasal/*liaison*, *passé composé vs. imparfait*, pronomes `y/en` e ampliação de áudios B2/C1. |
| 4 | **Italiano (`it`)** | `918` únicas (alta reciclagem `1.126`) e **`184` hits heurísticos B2/C1** (similaridade PT–IT). | Criar `syllabus.it.ts` com progressão de *passato prossimo/imperfetto/trapassato*, *particella ne/ci*, registro formal *Lei* e revisão B2/C1. |
| 5 | **Alemão (`de`)** | Excelente higiene (`0` `ptHeuristic`, `1.065` únicas), porém Listening B2/C1 muito curto (`17/16w`) e `syllabus` derivado. | Criar `syllabus.de.ts` ancorado em casos (*Nominativ → Akkusativ → Dativ → Genitiv*), ordem verbal V2/verbo no final e verbos separáveis. |
| 6 | **Russo (`ru`)** | Forte diversidade lexical (`1.107` únicas), `0` `ptHeuristic`, `0` `immersionMixed`, mas sem `syllabus` curado. | Introduzir **bloco dedicado de Cirílico (Pré-A1)** integrado ao `ScriptStrokeTrainer` antes do A1 comunicativo; sequenciar os 6 casos gramaticais em espiral. |
| 7 | **Japonês (`ja`)** | `1.005` únicas, `0` vazamentos, mas possui **`4` pré-requisitos não resolvidos** (`ja-v9-a2-1`, `ja-v9-b1-1`, `ja-v9-b2-1` + 1). | Corrigir os 4 pré-requisitos em M0; abrir com módulo **Hiragana/Katakana + Kanji básico (Pré-A1)** e sequenciar forma *です/ます → て形 → た形 → ない形 → keigo*. |
| 8 | **Chinês Mandarim (`zh`)** | `954` únicas, `0` vazamentos, mas possui **`4` pré-requisitos não resolvidos** (espelhando `ja-v9`). | Corrigir os 4 pré-requisitos em M0; abrir com **Tons + Pinyin + traços essenciais**, depois partículas (`了/过/的/地/得`), classificadores e discursos formais B2/C1. |
| 9 | **Árabe (`ar`)** | Muito forte lexicalmente (`1.150` únicas), `0` vazamentos, RTL ativo, mas sem `syllabus` curado. | Criar **Pré-A1 de alfabeto RTL & formas contextuais**, seguido de MSA prático com contrastes de diglossia e raízes triconsonantais em B1–C1. |
| 10 | **Holandês (`nl`)** | `984` únicas, `2` hits heurísticos, Reading C1 longo (`553w`) e `1.660` `immersionMixed`. | Criar `syllabus.nl.ts` com ordem *V2 / inversão / bijzin*, gênero *de/het* e expressões *er/maar/toch*. |
| 11 | **Africâner (`af`)** | `1.062` únicas, `1` hit heurístico, `2.491` `immersionMixed` (sobreposição germânica/cognatos). | Criar `syllabus.af.ts` focado em dupla negação (`nie ... nie`), ausência de conjugação verbal pessoal e passado `het ge-`. |
| 12 | **Sueco (`sv`)** | `1.055` únicas, `2` hits heurísticos, boa progressão de Reading (`50→468w`). | Criar `syllabus.sv.ts` com `en/ett`, ordem V2, sufixo definido e partículas verbais (*phrasal verbs* nórdicos). |
| 13 | **Turco (`tr`)** | **Prioridade P0 Lexical:** apenas **`487` palavras únicas / `476` novas** (mais de 2× abaixo da média!), embora tenha boa higiene (`0` `ptHeuristic`). | Criar `syllabus.tr.ts` com progressão aglutinativa (*harmonia vocálica → locativo/dativo/ablativo → acusativo → -Iyor → passado -dI/-mIş → particípios*), e **duplicar o léxico novo autoral** (`487 → 950+`) antes de qualquer expansão. |
| 14 | **Hebraico (`he`)** | **Melhor base lexical entre scripts não-latinos (`1.255` únicas)**, `0` vazamentos, `0` `immersionMixed`, mas Listening B2/C1 curto (`15/17w`). | Integrar **Pré-A1 Alefbet + Niqqud** no início da trilha e sequenciar *binyanim* verbais e *smikhut* (estado construto) de A2 a C1. |
| 15 | **Norueguês (`nb`)** | **Prioridade P1 Lexical:** apenas **`698` únicas / `683` novas**, e maior `immersionMixed` (`3.077`, principalmente cognatos nórdicos/EN). | Criar `syllabus.nb.ts` (Bokmål: `en/ei/et`, V2, passado fraco/forte) e **expandir léxico único (`698 → 1.000+`)**, além de recalibrar falso positivo em `immersionMixed`. |
| 16 | **Dinamarquês (`da`)** | **Prioridade P0 Lexical:** menor léxico único de todo o app (**`482` únicas / `467` novas**!), com `2.950` `immersionMixed`. | Criar `syllabus.da.ts` com atenção especial à **fonologia (*stød*, redução consonantal)** vs. ortografia, e **duplicar o léxico novo autoral** (`482 → 950+`). |
| 17 | **Português PLE (`pt`)** | Maior volume lexical (**`1.320` únicas**), `0` `ptHeuristic`, porém **`4` pré-requisitos não resolvidos** (`pt-exp-b2-1/3/4`, `pt-exp-c1-1`). | Corrigir os 4 pré-requisitos em M0; criar `syllabus.pt.ts` invertido (**base EN → PT**): vogais nasais, *ser/estar/ficar*, *pretérito perfeito vs. imperfeito*, infinitivo pessoal e subjuntivo, alinhado ao CELPE-Bras. |

---

## 31. Nova Arquitetura da Matriz Curricular (`LANGUAGE_CURRICULUM_BLUEPRINT` — Estilo Busuu / Duolingo)

### 31.1 Por que abandonar o engessamento de `150/30` idêntico no Ciclo 7?

Forçar exatamente `30` unidades por nível em **todos os 17 idiomas** gera dois problemas estruturais comprovados pela auditoria:
1. **Enchimento / duplicação temática** em idiomas com currículo consolidado (`en` tem farmácia, transporte e roupas repetidos entre `v4` e `v9`).
2. **Diluição lexical artificial** em idiomas que precisariam de blocos de alfabeto/fonologia mais curtos no início ou menos unidades no C1 (`tr` `487` e `da` `482` únicas distribuídas em `150` slots = `~3,2` palavras novas reais por unidade!).

### 31.2 Contrato Proposto: `LANGUAGE_CURRICULUM_BLUEPRINT`

No Ciclo 7 (mediante aprovação explícita para evoluir `AGENTS.md §11.1`), cada idioma declarará um blueprint próprio em `src/data/curriculum/blueprints/<lang>.ts`:

- **Contagem lógica por nível (faixa sugerida, não fixa):**
  - Idiomas com escrita própria (`ja, zh, ar, he, ru`): bloco **Pré-A1** explícito (4–8 unidades curtas de alfabeto/fonologia/tons) + progressão A1→C1 adaptada à curva cognitiva real (ex.: `115–160` unidades).
  - Idiomas germânicos/românicos consolidados (`en, es, fr, it, de, nl, af, sv, pt`): unidades comunicativo-gramaticais **zero-duplicata** (`110–145` unidades mais densas e coesas, ou `150` caso haja conteúdo editorial inédito suficiente).
  - Idiomas em recuperação lexical (`da, tr, nb`): consolidar primeiro em **100–120 unidades densas e fortes** enquanto se expande o léxico autoral, crescendo gradualmente para níveis B2/C1 mais ricos quando atingirem o piso lexical.
- **Títulos de módulos semânticos reais:** substituir os blocos genéricos de `5` unidades em `assignCanDoAndModules` (`MODULE_THEMES_BY_LEVEL`) por **módulos temáticos autorais** definidos por idioma (ex.: *"No Aeroporto & Imigração"*, *"Pretérito Indefinido vs. Imperfeito"*, *"Sobrevivência no Japão: Estações & Konbini"*).
- **Guardrails obrigatórios anti-inflação (nunca removidos):**
  1. `0` duplicatas temáticas no mesmo nível (`conceptKey` + título + objetivo `canDoPt` únicos).
  2. Piso mínimo de léxico novo único por nível (ex.: `A1 ≥ 160`, `A2 ≥ 180`, `B1 ≥ 200`, `B2 ≥ 220`, `C1 ≥ 220` — nunca diluir palavras em slots vazios).
  3. **100% dos idiomas com `syllabus.<lang>.ts` curado** (eliminando ordenação por heurística de geração `core/exp/v4/v9`).
  4. **0 pré-requisitos não resolvidos** e DAG acíclico dentro e entre níveis.
  5. Preservação integral do progresso de alunos existentes via mapa de aliases (`legacyTopicId -> canonicalTopicId`) no `migrateState.ts` (`v2 → v3`).

---

## 32. Roadmap Definitivo de Execução do Ciclo 7 (`M0 → M5`)

| Onda | Foco | Escopo Exato | Status / Critério de Saída (Gate) |
|---|---|---|---|
| **M0** | **Higiene & Schema** | Corrigir os **12 pré-requisitos não resolvidos** (`ja` 4, `zh` 4, `pt` 4); definir contrato `LanguageCurriculumBlueprint` (`src/data/curriculum/blueprints.ts`) e aliases `v2 → v3` (`src/utils/curriculum/migrateState.ts`, `CURRENT_CURRICULUM_SCHEMA_VERSION = 3`). | ✅ **Concluído (`stage`):** `unresolvedPrerequisites === 0` e `cycles === 0` nos 17 idiomas; aliases legados testados. |
| **M1** | **Syllabi Curados (17/17)** | Criar `syllabus.<lang>.ts` para os 16 idiomas restantes (`es, fr, it, de, ru, ja, zh, ar, nl, af, sv, tr, he, nb, da, pt`), consolidar as 4 duplicatas A1 de `en` (`150 → 146` unidades coesas: A1=26, A2=30, B1=30, B2=30, C1=30), agrupamento flexível de módulos e nomes temáticos reais via `blueprints.ts`. | ✅ **Concluído (`stage`):** `17/17` idiomas com `source: 'curated'` (`derivedSyllabusCount === 0`), zero duplicatas A1 em `en`, vocabulário preservado via `resolveCanonicalTopicId`. |
| **M2** | **Recuperação Lexical P0** | Expandir vocabulário autoral inédito para **`da` (`482→945`, +463 únicas)**, **`tr` (`487→924`, +437 únicas)** e **`nb` (`698→910`, +212 únicas)** em `vocabExp{Da,Tr,Nb}.ts`, respeitando `NEW_ITEM_CAP` e exemplos reais. | ✅ **Concluído (`stage`):** todos os 17 idiomas com `uniqueWords >= 900` (`17.740` palavras únicas totais, `34.020` cards, `2.546` unidades) e `exampleMismatchCards === 0`; chunks dedicados `vocab-exp-{da,tr,nb}`. |
| **M3** | **Profundidade `TEXT_PROFILE`** | Infraestrutura lazy `src/utils/curriculum/textDepthMerge.ts` + **34 arquivos autorais** (`depth_<lang>_a1b1.ts` + `depth_<lang>_b2c1.ts`) cobrindo **todos os 17 idiomas** (`en, es, fr, it, de, pt, ru, ja, zh, ar, nl, af, sv, tr, he, nb, da`), com 2 frases distintas de speaking em C1, zero PT em B2/C1 (zero EN em `pt`), gabaritos de compreensão preservados e 14 `reading` A2 expandidos em `a1a2_zh.ts`. | ✅ **17/17 idiomas concluídos (`textProfilePending === 0`):** carregamento lazy + `manualChunks` (`text-depth-<lang>-{a1b1,b2c1}`). Revisão humana nativa permanece `REVISÃO_HUMANA_PENDENTE`. |
| **M4** | **Imersão & Revisão Humana** | Auditar e limpar resíduos PT em `nl-v5-b2-4`, `nl-v5-b2-10`, `ar-v9-b2-6` e `he-c1-22`; corrigir `PT_HEURISTIC` com lookarounds Unicode + homógrafos (`hasPortugueseHeuristicHit`); recalibrar desempate de cognatos (`languageDetector.ts`); criar `docs/08-PROTOCOLO-REVISAO-NATIVA.md`. | ✅ **Concluído tecnicamente (`v24.0.0`, `REVISÃO_HUMANA_PENDENTE`):** `ptHeuristicB2C1Steps === 0` e `ptLeakCount === 0` nos 17 idiomas; queda forte em `immersionMixed` (`es -88%`, `fr -81%`, `it -81%`, `nb -80%`, `da -65%`). |
| **M5** | **Ecossistema Unificado** | Vídeos interativos `3→5/idioma` (`85` clipes em `interactiveVideosExtra.ts`); cenários Tutor IA V9 para `tr/he/nb/da/pt` (`17/17` idiomas); nova trilha introdutória `survival` A1–A2 (`+68` unid., `28`/idioma sem colisões); `moduleEcosystem.ts` + barra `Ecossistema` em `ModuleAccordionCard.tsx` (Gramática, Escrita/Pré-A1, Podcast, Vídeo, Tutor IA e Trilha Pro). | ✅ **Concluído (`v24.0.0`):** cada módulo expandido da trilha oferece atalhos 1-clique para o ecossistema completo. |

**Estratégia de rollback do Ciclo 7:** cada onda roda atrás de feature flag e preserva `legacyTopicId -> canonicalTopicId`, garantindo que nenhum aluno perca unidades concluídas, checkpoints, `masteryByConcept`, certificados ou XP durante a transição.

---

# PARTE VII — Auditoria Rodada 2 (Pós-`v24.3.0`) & Novas Sugestões (`Ciclo 8 / Onda Pós-M5`)

> **Objetivo desta parte:** registrar uma **segunda rodada independente de auditoria baseada em evidências de código e relatórios** (`reports/curriculum-audit.json`, `reports/exams-audit.json`, `src/config/curriculumFlags.ts`, `src/data/grammar/`, `src/utils/placementEngine.ts` e módulos de UI) após a conclusão técnica de `F0–F11` e `M0–M5`, priorizando as lacunas reais restantes para o **Ciclo 8 (`C8.1 → C8.4`)**. Nenhum código de produção foi alterado nesta rodada e os **17 idiomas** permanecem **`REVISÃO_HUMANA_PENDENTE`**.

## 33. Baseline Consolidado Pós-Ciclo 7 (`v24.3.0`)

| Métrica Verificada | Valor Real (`v24.3.0`) | Fonte / Evidência |
| --- | --- | --- |
| **Unidades base** | **`2.537`** (`en = 146`; `fr/zh = 148`; `it/ru/nl/af/pt = 149`; demais `9 × 150`) | `reports/curriculum-audit.json` |
| **Palavras únicas** | **`17.740`** (`910` `nb` até `1.320` `pt`; **100% ≥ `900`**) | `reports/curriculum-audit.json` |
| **Profundidade `TEXT_PROFILE`** | `textProfilePending === 0`, `unitsBelowTextProfile === 0`, `unitsAboveTextProfile === 0` | `reports/curriculum-audit.json` |
| **Leitura extensiva (`extensiveReading`)** | **`1.529`** passagens (`90`/idioma; `af = 89` pós-consolidação C8.3) | `reports/curriculum-audit.json` |
| **Imersão B2/C1 (bloqueantes)** | `ptHeuristicB2C1Steps === 0`, `ptLeakCount === 0` | `reports/curriculum-audit.json` |
| **Cobertura de pré-requisitos** | `96,58%` (`en`) a `98,00%` (`pt`) (`0` não resolvidos) | `reports/curriculum-audit.json` |
| **Simulados oficiais (estrutura & E2)** | `100` simulados (`25 × 4`), `1.200` questões, `0/100` pendentes em E2, `0` prompts duplicados | `reports/exams-audit.json` |
| **Flags vigentes (`CURRICULUM_FLAGS`)** | `vocabLedger`, `plannedOrder`, `masteryScoring`, `cumulativeCheckpoints`, `textProfiles`, `exerciseMix`, `tutorPedagogy`, `tutorOfflineDrill`, `secondaryMasteryFeed`, `immersion`: **todas `true`**; `gateMode: 'soft'`, `checkpointGateMode: 'soft'` | `src/config/curriculumFlags.ts` |

> **Nota de reconciliação histórica (`G2`):** a referência na linha `1402` a `CURRICULUM_FLAGS.tutorPedagogy = false` retrata o **snapshot histórico da `v22.0.0`** (Canary F8). A fonte oficial vigente (`src/config/curriculumFlags.ts`) confirma `tutorPedagogy: true` e `tutorOfflineDrill: true` em produção.

---

## 34. Radar Curricular Rodada 2 (`CUR-01` a `CUR-08` — Matriz `P0–P3`)

| ID | Área / Módulo | Problema / Oportunidade | Evidência Verificada | Impacto | Sev. | Recomendação | Critério de Aceite |
| --- | --- | --- | --- | --- | --- | --- | --- |
| **CUR-01** | **Simulados (`writing`)** | `77/100` simulados com `writing.modelAnswer` abaixo de `minWords` | `reports/exams-audit.json`: ex. `toefl-sim-4` (`87/120`), `yael-sim-4` (`42/90`), `tomer-sim-1` (`38/60`), `pd3-sim-4` (`62/110`), `norskprove-sim-4` (`61/110`), `det-sim-4` (`42/80`), `dele-sim-4` (`120/160`) | Alto — modelo de referência subdimensiona o padrão exigido pela prova oficial | **P1** | Expandir autoralmente os `77` `modelAnswer` no idioma-alvo (sem enchimento nem tradução artificial) e promover o KPI a bloqueante em `exams:audit --strict` | `writing.belowMinWords === 0` e `exams:audit --strict` verde |
| **CUR-02** | **Simulados (`speaking`)** | `260/300` (`86,7%`) partes orais possuem menos de `3` `bulletPoints` | `reports/exams-audit.json`: histograma `1 bullet: 179`, `2 bullets: 81`, `3 bullets: 40` | Alto — roteiro oral insuficiente para prática guiada de B1–C1 | **P1** | Expandir todas as `260` partes orais para `≥ 3` bullets coerentes e contextualizados no idioma-alvo; bloquear regressões em `exams:audit --strict` | `speaking.partsBelow3Bullets === 0` |
| **CUR-03** | **Simulados (Gabarito & Duração)** | Viés de alternativa **B** (~2× **D**) e `76/100` simulados com duração divergente | `answerDistribution`: `A: 326 (27,2%) · B: 412 (34,3%) · C: 249 (20,8%) · D: 213 (17,8%)`; `durationMismatch: 76` (ex.: `ielts/toefl` `35 vs 45`, `dele/delf/goethe/jlpt/hsk` `30 vs 45`, `celpebras` `50 vs 60`) | Médio/Alto — favorece chute na letra B e confunde planejamento de tempo | **P1** | Rebalancear alternativas para faixa `22%–28%` por letra (preservando correspondência exata do `explanation`) e reconciliar durações `official` vs `simulation` nos `76` exames | Cada letra entre `22%` e `28%` e `durationMismatch.length === 0` |
| **CUR-04** | **Integração Adaptativa (Módulos Secundários)** | `ExamRunnerView`, `GradedReadersView` e `PodcastImmersionView` não realimentam `masteryByConcept` nem `mistakeBank` | Inspeção estática de código confirmou `mastery: false` e `mistakeBank: false` nos 3 componentes (apenas `LessonPlayer` e `AITutor` alimentam o motor adaptativo) | Alto — erros reais em simulados, leitura e áudio ficam invisíveis ao caderno de revisão | **P1** | Conectar evidências conservadoras (sem XP farmável e respeitando LGPD/`F8.4`, sem PII nem texto livre completo) dos erros de simulados, quizzes de Graded Readers e checkpoints de Podcasts ao `masteryByConcept` e `mistakeBank` | Erros confirmados nos 3 módulos geram registro deduplicado sem inflar XP/mastery |
| **CUR-05** | **Guias de Gramática (`src/data/grammar/`)** | `0` entradas vinculadas a `topicId`/`conceptKey` e apenas `~8,9%` com `note` de interferência L1 | `25` arquivos de `src/data/grammar/` (~`2.656` entradas extras/v4): `withTopicId: 0`, `withConceptKey: 0`, `withNote: 303` (sobre `3.400` totais) | Médio — impede deep-link direto do erro pedagógico para a regra gramatical correspondente | **P2** | Mapear `conceptKey` canônico nas entradas gramaticais (habilitando deep-link direto a partir de `MistakeNotebookView` e `LessonPlayer`) e elevar cobertura de `note` L1 para `≥ 40%` em A1–B2 | `conceptKey` presente nas entradas mapeadas e `note` ≥ `40%` em A1–B2 |
| **CUR-06** | **Placement CAT (`placementEngine.ts`)** | Teste de nivelamento adaptativo sem compreensão auditiva | `src/utils/placementEngine.ts` (`247` linhas): `conceptKey: true`, `adaptive/CAT: true`, **`listening: false`** (0 itens de áudio nos 17 idiomas) | Médio — alunos com boa leitura e baixa escuta podem ser nivelados acima do nível oral real | **P2** | Adicionar `2–4` itens de `listening` por nível CEFR com fallback acessível ("estou sem áudio") sem bloquear o nivelamento em ambientes silenciosos ou offline | Itens auditivos presentes nos 17 idiomas com skip acessível preservando acurácia do CAT |
| **CUR-07** | **Coesão dos 16 Idiomas Pós-M1 & `immersionMixed`** | Apenas `en` passou por consolidação temática (`150 → 146`) e `immersionMixedCount` soma `8.507` hits residuais | Demais 16 idiomas permanecem em `150` unidades; `immersionMixedCount` concentrado em germânicos/nórdicos (`af: 1.324`, `de: 1.235`, `da: 1.034`, `sv: 1.008`, `nl: 910`, `pt: 798`, `nb: 622`, `tr: 462`, `en: 383`, `fr: 285`, `it: 258`, `es: 188`) | Médio — possíveis sobreposições temáticas `v4×v9` e ruído de cognatos no detector de imersão | **P2** | Auditar sobreposições temáticas `v4×v9` nos outros 16 idiomas (com aliases `v3→v4` no `migrateState.ts` preservando progresso) e calibrar whitelist de cognatos germânicos/nórdicos em `languageDetector.ts` | Zero duplicatas temáticas por nível e queda ≥ `50%` nos falsos positivos de cognatos |
| **CUR-08** | **Revisão Nativa (`docs/08`) & Gates Escolares** | Falta exportador automatizado de amostras estratificadas e UI escolar auditada para modo `strict` | `docs/08-PROTOCOLO-REVISAO-NATIVA.md` existe, mas `17/17` idiomas continuam sem pacote CSV/JSON pronto para avaliadores; `gateMode`/`checkpointGateMode` permanecem `soft` globalmente | Médio — atrasa execução operacional da validação humana e adoção institucional | **P2** | Criar `scripts/export-native-review-pack.mjs` (amostras CSV/JSON por família linguística) e painel de opt-in auditado para escolas ativarem `gateMode: 'strict'` / `checkpointGateMode: 'strict'` | Pacote gerado sem PII para os 17 idiomas e toggle escolar com log/rollback |

---

## 35. Roadmap Proposto — Ciclo 8 (`C8.1 → C8.4`)

| Onda | Foco | Itens Cobertos | Critério de Saída (Gate) | Estratégia de Rollback | Status |
| --- | --- | --- | --- | --- | --- |
| **C8.1** | **Fechamento Integral dos Simulados** | `CUR-01`, `CUR-02`, `CUR-03` | `writing.belowMinWords === 0`, `speaking.partsBelow3Bullets === 0`, distribuição `A/B/C/D` em `22%–28%`, `durationMismatch === 0` e `exams:audit --strict` verde | Reverter lote editorial preservando IDs de questões e tentativas históricas | `Concluído (implementado; REVISÃO_HUMANA_PENDENTE)` |
| **C8.2** | **Unificação Adaptativa & Gramática** | `CUR-04`, `CUR-05` | Erros de `ExamRunnerView`, `GradedReadersView` e `PodcastImmersionView` integrados de forma conservadora ao `masteryByConcept`/`mistakeBank`; `conceptKey` e `note` L1 ≥ `40%` em A1–B2 | Feature flag para desacoplar escrita secundária sem apagar histórico | `Concluído (implementado; REVISÃO_HUMANA_PENDENTE)` |
| **C8.3** | **Placement Oral & Coesão dos 16 Idiomas** | `CUR-06`, `CUR-07` | Itens de `listening` opcionais/acessíveis no CAT; consolidação `v4×v9` nos 16 idiomas com aliases `v3→v4` e `immersionMixedCount` recalibrado | Aliases `legacyTopicId -> canonicalTopicId` + toggle de itens auditivos no placement | `Concluído (implementado; REVISÃO_HUMANA_PENDENTE)` |
| **C8.4** | **Kit de Revisão Nativa & Gates Escolares** | `CUR-08` | `scripts/export-native-review-pack.mjs` gerando kits por família linguística + opt-in escolar auditado de `strict` | Reverter `gateMode`/`checkpointGateMode` escolar para `soft` sem perda de progresso | `Planejado` (`REVISÃO_HUMANA_PENDENTE`) |

> **Execução C8.1 (`v24.5.0`):** `CUR-01` — 77 `modelAnswer` expandidos no idioma-alvo até ≥ `minWords` (gate: `writing.belowMinWords === 0`); `CUR-02` — bullets de speaking completados para ≥3 em todas as 300 partes (templates por idioma em `examSpeakingTemplates.ts` + 12 partes autorais CELPIP/DET; gate: `speaking.partsBelow3Bullets === 0`); `CUR-03` — duração oficial do catálogo (`EXAM_TYPES`) como fonte única em `enrichMockExams` + 12 durações-fonte alinhadas, e rebalanceamento determinístico de gabarito por exame (`3/3/3/3` em 12 questões; global `300/300/300/300` = 25% por letra, preservando textos/explicações e guardando questões sensíveis à ordem). Os quatro KPIs são bloqueantes em `exams:audit --strict` e estão cobertos por `src/utils/__tests__/examsC81Closure.test.ts` (690 testes, suíte completa verde). Rollback: reverter o lote editorial/código preservando IDs de questões e tentativas históricas.
>
> **Execução C8.2:** `CUR-04` — evidência secundária confirmada dos três módulos via `secondaryEvidence.ts` (builders de simulados/leitores/podcasts alimentando `mistakeBank` com clipping LGPD e deduplicação, e `masteryByConcept` com deltas ±0.03 idempotentes por tentativa, sem XP/`skillScores`), sob a flag `secondaryMasteryFeed` (rollback desacopla novas escritas sem apagar histórico); `MockExamHub` mantém fallback legado via `onRecordMistake` quando a nova prop está ausente. `CUR-05` — `conceptKey` canônico inserido em 1.275 entradas dos guias (42,7% em A1–B2; 0 inválidos contra o inventário de tópicos) com deep-link `getGrammarEntryByConcept` a partir do Caderno de Erros (`mistake-grammar-link` → Guia filtrado), e 950 notas L1 novas levando a cobertura de `note` em A1–B2 a 45,1% global (≥40% em cada idioma). Cobertos por `curriculumC82Closure.test.ts`.
>
> **Execução C8.3:** `CUR-06` — 255 itens de `listening` autorais (3 por nível CEFR × 17 idiomas; arquivos `src/data/placement/placementListening<Lang>.ts`) com `skill/audioText` opcionais no contrato `PlacementQuestion`; o CAT sorteia listening apenas nos passos dedicados 4/9/13 e o aluno pode pular sem penalidade (botão "Continuar sem ouvir" ou toggle permanente "Estou em um lugar sem som"), sem que o item entre nas respostas nem altere a estimativa; roteiro falado via `speakTextAsync` no dialeto padrão do curso, nunca exibido como texto. Banco total do CAT: 680 → 935 questões (55/idioma). `CUR-07` — auditoria `v4×v9` nos 16 idiomas não-EN encontrou 9 pares duplicados temáticos (≥0,6 de similaridade, 0 dependentes de pré-requisito no lado legado): `fr-a1-8→fr-v9-a1-2`, `fr-v4-a1-6→fr-v9-a1-3`, `it-v4-a1-6→it-v9-a1-3`, `nl-v5-a2-5→nl-v9-a2-6`, `zh-a1-8→zh-v9-a1-2`, `zh-a1-9→zh-v9-a1-6`, `pt-a1-9→pt-exp-a1-5`, `af-b2-4→af-v9-b2-3`, `ru-v4-a1-6→ru-v9-a1-3`, consolidados via `LEGACY_TOPIC_ID_ALIASES` (progresso e vocabulário migram para a unidade canônica; filtro genérico no `courseLoader` para todos os idiomas) — trilha total 2.546 → 2.537 unidades. Calibração do detetor (`languageDetector.ts`): família germânica unificada (`de/nl/af/sv/nb/da`), macrofamílias de desempate (`en/de/nl/af/sv/nb/da/tr` e `es/pt/it/fr`) e resolução de empates/terceiro próximo para o idioma-alvo sem marcadores exclusivos PT; diacrítico confirmando o vencedor não conta mais como `mixed`. Resultado medido (`reports/curriculum-audit.json`): `immersionMixedCount` total 8.507 → 2.930 (−65,6%) e subconjunto germânico/nórdico 6.133 → 2.007 (−67,3%), com `ptLeakCount === 0` nos 17 idiomas. Cobertos por `placementEngine.test.ts` (listening/skip), `languageDetector.test.ts` (CUR-07) e `migrateState.test.ts` (aliases). Rollback CUR-06: desligar os slots (itens permanecem inertes no banco); rollback CUR-07: remover os 9 aliases (unidades legadas voltam à trilha sem perda de progresso).
>
> **Observação de governança (`G7`):** nenhuma onda do Ciclo 8 autoriza declarar validação linguística nativa sem evidência humana assinada conforme [08-PROTOCOLO-REVISAO-NATIVA.md](./08-PROTOCOLO-REVISAO-NATIVA.md). Todos os **17 idiomas** permanecem **`REVISÃO_HUMANA_PENDENTE`**.

---

## PARTE VIII — Auditoria Integral 2026-12-16 (read-only) & Ciclo 9 proposto

> **Método:** auditoria integral somente-leitura sobre a base **`v24.7.0` (commit `37d5174`, branch `main`)**, sem alteração de código/configuração/dados. Evidências: `reports/curriculum-audit.json` e `reports/exams-audit.json` da entrega (CI runs `49725711047`/`49725720966`, `completed/success`), inspeção estática e inventário do repositório. Relatório consolidado: [03-AUDITORIA-360-E-ANALISE-DE-MERCADO.md](./03-AUDITORIA-360-E-ANALISE-DE-MERCADO.md). Esta Parte **não** implementa nada — define o próximo ciclo de aprimoramentos com critérios de aceite.

### 36.1 Métricas revalidadas (estado atual confirmado)

| Métrica | Valor atual | Fonte |
| --- | --- | --- |
| Unidades base | **2.537** (`en` 146; `fr/zh` 148; `it/ru/nl/af/pt` 149; demais 150) | `curriculum-audit.json` |
| Cards / palavras únicas | **33.955** cards · **17.740** únicas (910 `nb` … 1.320 `pt`) | idem |
| `textProfilePending` / abaixo do perfil | **0 / 0** | idem |
| Pré-requisitos | cobertura mín. **96,58%**, **0** não resolvidos, **0** ciclos | idem |
| Imersão B2/C1 | `ptLeakCount === 0` (17/17); `immersionMixedCount` total **2.930** | idem |
| Leitura extensiva | **1.529** passagens (`af` = 89 pós-CUR-07) | idem |
| Placement CAT | **935** questões (55/idioma; listening 3/nível) | `placementEngine.test.ts` |
| Simulados | `writing.belowMinWords=0`, `speaking.partsBelow3Bullets=0`, gabarito `300/300/300/300`, `durationMismatch=0` | `exams-audit.json --strict` |
| Flags (`CURRICULUM_FLAGS`) | todas `true`: `vocabLedger`, `plannedOrder`, `masteryScoring`, `cumulativeCheckpoints`, `textProfiles`, `exerciseMix`, `tutorPedagogy`, `tutorOfflineDrill`, **`secondaryMasteryFeed`**, `immersion` | `src/config/curriculumFlags.ts` |

> **Correção documental (`G2`):** a linha de flags do §34 (linha 1608) omite `secondaryMasteryFeed` (criada na C8.2); a fonte vigente é `src/config/curriculumFlags.ts`, acima.

### 36.2 Achados curriculares da auditoria integral

| ID | Achado | Evidência | Status | Sev. |
| --- | --- | --- | --- | --- |
| **CUR-AUD-01** | Paridade linguística integral **não demonstrável**: os 17 idiomas têm paridade técnica/pedagógica automatizada, mas **0 revisões nativas assinadas** (inclui os 255 itens de listening da C8.3 e as notas/matches da C8.2) | `docs/08` (`REVISÃO_HUMANA_PENDENTE` 17/17); §2.X.12 | **Confirmado** | **P1** (bloqueia `ADMITIDO — PARIDADE INTEGRAL`, não bloqueia uso) |
| **CUR-AUD-02** | `immersionMixedCount` residual concentrado: `nl 621`, `sv 550`, `de 433`, `tr 370` (soma germânica/nórdica 2.007 de 2.930) — falsos positivos restantes de stopwords curtas em fragmentos (opções) | `curriculum-audit.json` | **Confirmado** | P3 |
| **CUR-AUD-03** | `af` ficou com 89 passagens de leitura extensiva (a unidade consolidada `af-b2-4` carregava a 90ª) | `curriculum-audit.json: extensiveReadingCount` | **Confirmado** | P3 |
| **CUR-AUD-04** | `CUR-08` (pacote de revisão nativa + opt-in `strict` escolar) segue **aberto** — única entrega C8 não executada | §34/§35 | **Confirmado** | P2 |
| **CUR-AUD-05** | Deriva documental de flags (§34 vs `curriculumFlags.ts`) | §36.1 acima | **Confirmado** | P3 |

### 36.3 Ciclo 9 proposto (aprimoramentos pós-auditoria — não executado)

| Onda | Foco | Itens | Critério de saída | Rollback |
| --- | --- | --- | --- | --- |
| **C9.1** | **Revisão nativa operacional** | `CUR-08` (exportador `scripts/export-native-review-pack.mjs`, CSV/JSON sem PII por família linguística) + revisão humana dos 255 itens de listening e das amostras C8.2/C8.3 | Pacote gerado p/ 17 idiomas; planilhas `docs/08` assinadas por avaliadores qualificados; correções revalidadas por `curriculum:audit` | Itens reprovados voltam a `REVISÃO_HUMANA_PENDENTE` sem apagar histórico |
| **C9.2** | **Imersão fina & leitura extensiva** | Recalibrar detetor p/ fragmentos curtos (nl/sv/de/tr residuais) **sem** relaxar `ptLeakCount`; repor a 90ª passagem `af` em unidade canônica | `immersionMixedCount` germânico/nórdico < 1.500 com `ptLeakCount === 0`; `extensiveReadingCount = 90`/idioma | Reverter calibração (famílias anteriores) |
| **C9.3** | **Gates escolares auditados** | Opt-in `gateMode/checkpointGateMode = strict` por escola/tenant com trilha de auditoria (fecha `CUR-08` parte 2) | Toggle por escola com log + rollback p/ `soft` sem perda de progresso; testes de negação | Retornar tenant p/ `soft` |

**Dependências:** C9.1 destrava qualquer declaração de paridade (§2.X.14); C9.2/C9.3 não dependem dela. Nenhuma onda do Ciclo 9 autoriza afrouxar invariantes §11/§12 ou thresholds de auditoria.

> **Atualização Pós-`v25.0.0` (Ciclos 9 e 10 concluídos em produção):** os itens técnicos do Ciclo 9 (`v24.9.0`: `CUR-08` `review:export` + `curriculumGateMode` por escola, `CUR-AUD-05`) e do Ciclo 10 (`v25.0.0`: `CUR-AUD-02` `germNordMixed 2.007 → 1.432`, módulos balanceados `5–6` com `0` módulos `<5`, arcos temáticos A1→C1 em `thematicArcs.ts` e correção raiz em `checkpointEngine.ts` com `0` inválidos) foram **entregues e publicados em produção** (`b4dc659`, tag `v25.0.0`). Permanecem abertos apenas **`CUR-AUD-01`** (revisão humana nativa 17/17 em `docs/08`) e o item opcional **`CUR-AUD-03c`** (revisão editorial `dictation`/`story` e limpeza futura de `af-taboo-register-b2`). Consulte a tabela atualizada dos 17 idiomas e o backlog **Ciclo 11** em [03 — Auditoria 360°](./03-AUDITORIA-360-E-ANALISE-DE-MERCADO.md) §6 e [04 — Roadmap](./04-ROADMAP-E-EVOLUCAO.md).


---

# PARTE IX — Auditoria Independente Integral de Currículo & Pedagogia (`2026-12-20` · `v25.0.0` / commit `b4dc659`)

## 1. Data e Identificação
- **Data da auditoria:** `2026-12-20`
- **Documento:** `docs/06-PLANO-REESTRUTURACAO-CURRICULAR.md` (Parte IX — atualização não-destrutiva preservando Partes I–VIII)
- **Área:** Currículo, Pedagogia, CEFR, 4 Habilidades, Retenção, Avaliação e Benchmark Busuu × Duolingo (Auditoria M — **Prioridade Máxima**)
- **Modo de execução:** Read-only (nenhuma unidade, lição, flag ou código foi modificado)

## 2. Branch, Commit e Versão Examinados
- **Branch:** `main` · **Commit:** `b4dc65923f1c0280fbaecceaf9ea40f322a3ecbe` · **App:** `v25.0.0` · **Worker:** `v22.8.0`

## 3. Escopo
Revalidação integral da arquitetura curricular (`2.537` unidades base, `33.955` cards, `17.740+` palavras únicas nos 17 idiomas), motor de lições (`LessonPlayer.tsx`, `LessonStepRenderer.tsx`, `ExtensiveReadingStepView.tsx`, `WritingFreeStepView.tsx`, `LessonFooterBar.tsx`), `courseBuilder.ts`, `courseCohesion.ts`, `optionBalancer.ts`, `masteryEngine.ts`, `checkpointEngine.ts`, `certificateCriteria.ts`, `textDepthMerge.ts`, `thematicArcs.ts`, `unitScriptPhonics.ts` e amostras reais A1–C1 de `en`, `es`, `de`, `ja`, `ar`, `sv` e `pt`.

## 4. Metodologia
- Inspeção direta do código-fonte e das amostras de lições (sem aceitar relatórios anteriores como prova).
- Script Node read-only sobre todos os 21 arquivos `src/data/curriculum/extensiveReading/ext_*.ts` medindo o viés real de `correctIndex === 0` (`6.120` questões).
- Leitura de `reports/curriculum-audit.json` e `reports/exams-audit.json`.
- Pesquisa pública confiável (fontes oficiais Busuu e Duolingo) para o benchmark §16.11.

## 5. Resumo Executivo & Revalidação das Partes I–VIII
**O que realmente está sólido e evoluiu desde as primeiras auditorias (preservar `G1`):**
- Estrutura modular balanceada (`5–6` unidades/módulo, `0` módulos `<5`), `0` ciclos de pré-requisitos, arcos temáticos A1→C1 (`thematicArcs.ts`), `ptLeakCount === 0` em B2/C1 e `935` questões de Placement CAT + `100` simulados (`300/300/300/300` em `exams:audit`).
- `checkpointEngine.ts` extrai itens reais das unidades com `validateCheckpointItem` e `0` gabaritos inválidos.

**O veredito pedagógico central:** **ainda NÃO.** Apesar do volume impressionante de conteúdo e da engenharia de dados, um aluno iniciante **não** consegue garantir competência linguística real até C1 pela trilha atual devido a **10 falhas pedagógicas estruturais `P1`** que permitem acertar no chute, pular produção real, concluir lições com 0% de acerto e enfrentam déficit lexical severo frente ao CEFR:
- **Contagem de achados desta área:** `0` P0 · **`10` P1** · `0` P2 · `0` P3 (`CUR-NEW-01`..`CUR-NEW-10`, todos `CONFIRMADO`).

## 6. Inventário Curricular Verificado (`reports/curriculum-audit.json`)
- `17` idiomas · `2.537` unidades base · `33.955` cards · `17.740` palavras únicas (`910` `nb` … `1.320` `pt`).
- `1.529` passagens `extensive_reading` (`90`/idioma; `af = 89`), `6.120` questões analisadas.
- `935` questões CAT Placement (`55`/idioma; `3` listening/nível).
- `100` simulados (`1.200` questões, `writing.belowMinWords=0`, `speaking.partsBelow3Bullets=0`, `300/300/300/300`).
- Revisão humana/nativa assinada: **`0/17` idiomas** (`REVISÃO_HUMANA_PENDENTE`).

## 7. Resultados e 8. Evidências (`CUR-NEW-01` .. `CUR-NEW-10`)

### `CUR-NEW-01` — Viés extremo `correctIndex === 0` em `extensive_reading` (`77,7%` global; `100%` em 10 idiomas) + distratores absurdos
- **Área:** Qualidade das Lições / Avaliação de Leitura | **Severidade:** **P1** | **Classificação:** **CONFIRMADO**
- **Evidência / Arquivo e linha:** Medição direta nos arquivos `src/data/curriculum/extensiveReading/ext_*.ts`: **`4.757 / 6.120` (`77,7%`)** têm `correctIndex === 0`, sendo **`360/360` (`100%`) em 10 idiomas** (`af`, `de`, `en`, `es`, `he`, `it`, `pt`, `ru`, `sv`, `tr`), `327/360` (`91%`) em `fr` e `303/360` (`84%`) em `da`. Além disso, `src/utils/optionBalancer.ts:375` **nunca embaralha `extensive_reading`**. Em `ext_en.ts:152-180`, há distratores óbvios/absurdos (`"A snack break"`, `"To sell tickets"`, `"To cancel the team"`).
- **Método de validação:** Script Node sobre todos os arquivos `ext_*.ts` + inspeção de `optionBalancer.ts` e `ext_en.ts`.
- **Impacto:** O aluno acerta sistematicamente clicando sempre na 1ª opção sem ler o texto.
- **Recomendação:** Embaralhar deterministicamente `extensive_reading` no `optionBalancer.ts` e reescrever distratores plausíveis baseados no texto.
- **Critério de aceitação futuro:** Distribuição de `correctIndex` entre `20–40%` (3 opções) em todos os 17 idiomas e `0` distratores caricatos em amostra auditada.

### `CUR-NEW-02` — Bloqueio de interface nas Questões 2, 3 e 4 de `extensive_reading`
- **Área:** Player de Lições / Avaliação de Leitura | **Severidade:** **P1** | **Classificação:** **CONFIRMADO**
- **Evidência / Arquivo e linha:** `src/components/steps/LessonStepRenderer.tsx:333-341`, `src/components/lesson/ExtensiveReadingStepView.tsx:118`, `src/components/steps/LessonFooterBar.tsx:216`.
- **Resultado observado:** Um único `checkedStatus` governa todo o passo. Ao verificar a Questão 1, `checkedStatus` muda para `'correct'`/`'incorrect'`, o botão **"Continuar"** é liberado imediatamente e **todos os botões de alternativa das Questões 2, 3 e 4 ficam permanentemente `disabled`**.
- **Impacto:** 75% das questões de leitura extensiva B1–C1 ficam inacessíveis na prática após responder a Q1.
- **Recomendação:** Rastrear estado `checkedStatus`/`selectedOption` por índice `qIndex` e só habilitar "Continuar" após responder às 4 questões.
- **Critério de aceitação futuro:** Teste E2E comprova responder Q1, Q2, Q3 e Q4 individualmente com feedback por questão antes de avançar.

### `CUR-NEW-03` — Lição reprovada (`accuracy < 40%`, inclusive `0%`) ainda marca unidade concluída e dá `>= 50 XP`
- **Área:** Avaliação e Domínio | **Severidade:** **P1** | **Classificação:** **CONFIRMADO**
- **Evidência / Arquivo e linha:** `src/hooks/useLearningFlow.ts:231-241` (adiciona `result.topicId` a `completedTopicIds` incondicionalmente), `src/components/LessonPlayer.tsx:392-405` (`finalXp = Math.max(50, adaptive.earnedXp + 25)`), `src/components/steps/useLessonAdaptiveState.ts:127-132` (`+6 XP` por resposta errada), `src/components/steps/LessonFooterBar.tsx:216` (permite avançar imediatamente após erro sem re-fila/retry).
- **Impacto:** O aluno pode errar tudo propositalmente, concluir a unidade e acumular XP rapidamente sem aprender.
- **Recomendação:** Exigir acurácia mínima (`>= 60%`) para concluir unidade (re-enfileirando etapas erradas no fim da lição, estilo Duolingo) e vincular XP a acertos reais.
- **Critério de aceitação futuro:** Lição com `< 40%` não adiciona `topicId` em `completedTopicIds` nem concede `50 XP`.

### `CUR-NEW-04` — Bypass completo na escrita livre (`writing_free`) em 16 idiomas (até C1!)
- **Área:** Produção Escrita / Avaliação | **Severidade:** **P1** | **Classificação:** **CONFIRMADO**
- **Evidência / Arquivo e linha:** `src/data/curriculum/courseBuilder.ts:294-300` define `minWords: 6` e `checklist: [{ keywords: [' '] }]` (um único espaço em branco!) mesmo em C1; `src/utils/curriculum/textDepthMerge.ts:57-63` substitui apenas `modelAnswer`, nunca `minWords` nem `checklist`; `src/components/steps/LessonFooterBar.tsx:177` libera "Concluir prática" com `3` palavras; `src/components/LessonPlayer.tsx:434-457` grava `correct: true` incondicionalmente (`+20–30 XP`).
- **Impacto:** Digitar `"one two three"` em uma unidade C1 conclui o exercício de escrita livre com nota máxima.
- **Recomendação:** Atualizar `minWords` e checklists reais por nível CEFR (e via `textDepthMerge`), exigir `freeWordCount >= step.minWords` e validar aderência mínima (checklist/IA opcional) antes de marcar `correct: true`.
- **Critério de aceitação futuro:** Entradas com `< minWords` ou irrelevantes não marcam `writing_free` como correto.

### `CUR-NEW-05` — Guardrail anti-gaming `rushed` é código morto
- **Área:** Integridade de Avaliação | **Severidade:** **P1** | **Classificação:** **CONFIRMADO**
- **Evidência / Arquivo e linha:** `src/components/LessonPlayer.tsx:396-403` passa `minutesSpent: topic.estimatedMinutes` e `estimatedMinutes: topic.estimatedMinutes`, tornando `minutesSpent < estimatedMinutes * 0.4` (`src/utils/curriculum/masteryEngine.ts:131-133`) **permanentemente `false`**.
- **Impacto:** Clicar tudo em 15 segundos credita o tempo estimado inteiro da lição.
- **Recomendação:** Cronometrar tempo real (`Date.now() - lessonStartRef.current`) em `LessonPlayer.tsx`.
- **Critério de aceitação futuro:** Concluir lição de 10 min em 20s ativa `flags.rushed === true`.

### `CUR-NEW-06` — MCQ de apenas 2 opções (50% de chute) em 16 idiomas + pistas artificiais do `optionBalancer` + histórias de 2 falas
- **Área:** Qualidade dos Exercícios / Listening & Reading | **Severidade:** **P1** | **Classificação:** **CONFIRMADO**
- **Evidência / Arquivo e linha:** `src/data/curriculum/courseBuilder.ts:130-141` gera `listening`, `reading` e `story` com **2 opções** (`Right`/`Wrong`); `courseBuilder.ts:241-269` constrói histórias de apenas **2 falas** com `storyLine2` hardcoded como explicação; `src/utils/optionBalancer.ts:18-174, 292-339` anexa **6 cláusulas genéricas repetitivas** nos distratores curtos (criando frases antinaturais e pista visual de que a opção "enfeitada" é falsa).
- **Impacto:** Reduz validade diagnóstica (50% de acerto aleatório) e degrada a naturalidade linguística das alternativas.
- **Recomendação:** Expandir todos os `listening`/`reading`/`story` de `courseBuilder` para `3–4` alternativas plausíveis autorais e descontinuar o preenchimento artificial de cláusulas.
- **Critério de aceitação futuro:** Zero questões objetivas de `2` opções em listening/reading/story e zero cláusulas genéricas de enchimento.

### `CUR-NEW-07` — Déficit lexical severo frente ao CEFR e falsa classificação de nível C1
- **Área:** Alinhamento CEFR Real | **Severidade:** **P1** | **Classificação:** **CONFIRMADO**
- **Evidência / Arquivo e linha:** `reports/curriculum-audit.json`: **`910` (`nb`) a `1.320` (`pt`) palavras únicas somando todos os 5 níveis A1→C1** (`en: 1.023`, `es: 998`, `it: 918`, `tr: 924`). Em `src/data/curriculum/levelC1.ts`, `writing_free` pede `minWords: 16`!
- **Impacto:** O volume lexical total de A1→C1 equivale aproximadamente a um nível **A2** sólido (bem abaixo da referência CEFR C1 de ~6.000–8.000+ famílias lexicais). O rótulo "C1" descreve registro/tópico mais avançado, não abrangência lexical nem extensão de produção compatíveis com C1.
- **Recomendação:** Redefinir com transparência os marcos reais de vocabulário/produção e expandir progressivamente o banco lexical funcional (ou recalibrar rótulos/faixas enquanto o conteúdo cresce).
- **Critério de aceitação futuro:** Plano lexical por nível com metas claras de palavras-família inéditas (sem enchimento) e tarefas de escrita compatíveis com cada faixa CEFR.

### `CUR-NEW-08` — Catch-22 matemático no certificado (`masteryByConcept`: `0,08` vs `0,50` → `0,70`)
- **Área:** Certificação / Consistência de Domínio | **Severidade:** **P1** | **Classificação:** **CONFIRMADO**
- **Evidência / Arquivo e linha:** `src/utils/curriculum/masteryEngine.ts:169` (`+0.08` partindo de `0.0`), `src/hooks/useLearningFlow.ts:609, 798` (`?? 0.5` em SRS/Tutor), `src/utils/curriculum/certificateCriteria.ts:9` (`>= 0.70`).
- **Impacto:** Concluir 30/30 lições perfeitamente + checkpoint final não atinge `0,70` (média ~`0,08–0,16`), bloqueando o certificado para quem segue a trilha linear!
- **Recomendação:** Unificar valor inicial e curva de `masteryByConcept` (detalhe em `docs/AUDITORIA-APRENDIZAGEM-ADAPTATIVA.md`, `ADP-NEW-07`).
- **Critério de aceitação futuro:** 30/30 lições ≥85% + revisões + checkpoint aprovado liberam certificado de forma justa e consistente.

### `CUR-NEW-09` — Descompasso de escrita Pré-A1 em scripts não-latinos e trocas sintéticas em `spot_error`
- **Área:** Progressão Inicial / Naturalidade | **Severidade:** **P1** | **Classificação:** **CONFIRMADO**
- **Evidência / Arquivo e linha:** `src/data/curriculum/japaneseCourse.ts:27-115` (`ja-a1-1`/`ja-a1-2` apresentam Kanji N3/N2 como `健太/東京/会社員/二十五歳/趣味/音楽` logo nas Lições 1–2); `src/data/curriculum/arabicCourse.ts:26-90` + `src/utils/unitScriptPhonics.ts:104-112` (ensina 4 letras `ا ب ت ث` mas cobra prosa árabe completa na mesma lição); `src/utils/courseCohesion.ts:173-271` (`spot_error` por troca cega de preposição/partícula como `は↔が`, `in↔on`, `في↔على` — alto risco de gerar frase igualmente válida!); `buildWordBankStep` recicla a mesma frase do passo de `speaking`.
- **Impacto:** Frustração severa para iniciantes absolutos em `ja`/`ar`/`he`/`zh`/`ru` e risco de itens gramaticalmente ambíguos em `spot_error`.
- **Recomendação:** Criar módulos dedicados **Pré-A1** (alfabeto/kana/tons *antes* da primeira lição comunicativa), adicionar furigana/niqqud progressivo e substituir trocas regex em `spot_error` por erros autorais curados.
- **Critério de aceitação futuro:** Iniciante em `ja`/`ar`/`he` domina caracteres usados em cada unidade antes de ser testado em compreensão.

### `CUR-NEW-10` — `0/17` idiomas com revisão nativa humana + gates bypassáveis (`soft` / bug `strict`)
- **Área:** Qualidade Linguística / Progressão | **Severidade:** **P1** | **Classificação:** **CONFIRMADO**
- **Evidência / Arquivo e linha:** `docs/08-PROTOCOLO-REVISAO-NATIVA.md` (`REVISÃO_HUMANA_PENDENTE` em 17/17); `src/config/curriculumFlags.ts:46-47` (`gateMode: 'soft'`, `checkpointGateMode: 'soft'`); `src/components/LearningPath.tsx:298-317` (bug `ADP-NEW-02`).
- **Impacto:** Risco real de expressões antinaturais/erros sutis em qualquer um dos 17 cursos e avanço sem domínio obrigatório.
- **Recomendação:** Executar `docs/08` começando pelos idiomas prioritários e corrigir o gate `strict`.
- **Critério de aceitação futuro:** Planilhas `docs/08` assinadas por avaliadores nativos e gate `strict` sem bypass.

---

## §16.2 Matriz de Alinhamento CEFR Real (A1–C1)
| Nível | Expectativa CEFR (Can-Do / Escrita / Léxico) | Realidade Atual no FluentBridge | Veredito |
|---|---|---|---|
| **A1** | Sobrevivência imediata, apresentações, frases simples; ~500–800 palavras | Bom escopo temático (`greetings`, `cafe`, horas), porém ~`155–175` palavras novas/idioma e salto brusco em `ja`/`ar` | **Parcial (bom em idiomas latinos, íngreme em não-latinos)** |
| **A2** | Rotina, passado simples, viagens/serviços; ~1.000–1.500 palavras cumul. | Temas coerentes; ~`141–169` palavras novas/nível; leitura expandida (`a1a2Reading`), mas MCQ de 2 opções nos 16 não-EN | **Parcial** |
| **B1** | Narrar experiências, opiniões e resolver problemas; ~2.000–2.500 palavras cumul. | Temas sólidos + `extensive_reading` (150–250w), porém Q2–Q4 travadas (`CUR-NEW-02`) e 77,7% opção 0 (`CUR-NEW-01`) | **Abaixo do esperado na prática** |
| **B2** | Argumentar, negociar, textos complexos; ~4.000+ palavras cumul. | Imersão 100% alvo (`ptLeak=0`) e bons tópicos (`presentations`, `negotiation`), mas léxico total ~`910–1.320` e escrita livre sem gate real (`CUR-NEW-04`) | **Falsa classificação de volume/produção** |
| **C1** | Fluência espontânea, nuances acadêmicas/executivas; ~6.000–8.000+ palavras cumul. | Ótimo registro estilístico (`hedging`, inversão em `levelC1.ts`), mas `minWords: 16` na escrita livre e léxico total equivalente a A2 | **Falsa classificação CEFR (C1 apenas em estilo/tópico)** |

## §16.3 Progressão Cognitiva (7 Estágios)
1. **Reconhecimento:** Bem atendido (`vocab_intro`, `picture_choice`, `matching`).
2. **Compreensão:** Enfraquecido por MCQ de 2 opções em 16 idiomas, `correctIndex=0` em `extensive_reading` e Q2–Q4 travadas.
3. **Prática guiada:** Boa (`fill_blank`, `tip` com fórmulas `+/-/ ?`), porém `spot_error` sintético arrisca ambiguidade.
4. **Produção controlada:** `writing_builder` e `word_bank` funcionam, mas `word_bank` repete a frase de speaking.
5. **Produção independente:** **Fraca** (`writing_free` aceita `"a b c"` e marca correto; `speaking` pula facilmente).
6. **Aplicação em situações novas:** **Pouco integrada** (faltam tarefas comunicativas reais conectando a unidade ao Tutor IA e feedback humano).
7. **Comunicação espontânea:** **Insuficiente** (Tutor IA perde memória episódica/erros de lição; Prova Oral é 0% IA).

## §16.4 Análise Amostral Representativa
- **`en` A1 (`levelA1.ts`) / B2 (`levelB2.ts`) / C1 (`levelC1.ts`):** Excelente qualidade editorial de dicas culturais, falsos cognatos (`actually`, `compromise`, `comprehensive`) e contexto comunicativo. Fraqueza: `minWords: 16` em C1 e `writing_free` sem correção obrigatória.
- **`sv` A1 (`swedishCourse.ts`):** Explicações culturais ótimas (`du-reformen`, `fika`, `halv tre = 2:30`), mas 2 opções em listening/reading/story e histórias de 2 frases.
- **`ja` A1 (`japaneseCourse.ts`) e `ar` A1 (`arabicCourse.ts`):** Bons exemplos cotidianos, mas salto cognitivo abrupto de escrita (Kanji N3/N2 nas lições 1–2 de `ja`; frases completas sem Pré-A1 em `ar`).
- **`ext_en.ts` (B1):** Textos fluentes (166–200w), porém `correctIndex: 0` em 100% e distratores caricatos.

## §16.5 As Quatro Habilidades
- **Listening:** Presente em todas as unidades, mas 2 opções em 16 idiomas, voz única sintética (sem diversidade garantida de falantes nativos) e bug de slowdown `0.64x` em `zh`/`ja` via CORS (`AUD-NEW-01`).
- **Speaking:** Boa presença estrutural (`SPEAKING_PASS`), mas avaliação usa similaridade textual STT (não pronúncia acústica real), `cleanToken` usa `NFKC` em vez de `NFD` (`I18N-NEW-08`) e Prova Oral pontua pronúncia por contagem de palavras (`IA-NEW-07`).
- **Reading:** Maior ponto forte estrutural (`a1a2Reading` + `extensive_reading`), porém neutralizado em B1–C1 por `CUR-NEW-01` (`77,7%` opção 0) e `CUR-NEW-02` (Q2–Q4 travadas).
- **Writing:** **Habilidade mais fraca na validação real** — `writing_free` aceita 3 palavras aleatórias e `minWords: 6` com checklist `' '` em 16 idiomas (`CUR-NEW-04`).

## §16.6–16.9 Retenção, Avaliação, Engajamento Pedagógico e Personalização
- **Retenção:** SRS/FSRS existem, mas `mistakeBank` não entra no `LessonPlayer`, FSRS tem bug de `intervalDays`, `VocabReview` pula cards (`ADP-NEW-04`) e zero interleaving.
- **Avaliação:** Checkpoints cumulativos são o melhor motor avaliativo, mas lições reprovadas marcam concluído (`CUR-NEW-03`), gate `strict` é burlável (`ADP-NEW-02`) e certificado sofre Catch-22 (`ADP-NEW-07`).
- **Engajamento pedagógico:** Arcos temáticos A1→C1 ajudam na narrativa, mas excesso de CTAs (`ENG-NEW-02`) e XP fácil por erro (`ENG-NEW-03`) reduzem desafio real.
- **Personalização:** `masteryByConcept` e memória episódica não chegam de volta à prática nem ao Tutor V2 (`IA-NEW-02`, `ADP-NEW-01`).

## §16.10 Simulação da Jornada do Estudante (A1 → C1)
1. **Chegada (Dia 0):** Barreira `AppDownloadGateway` → Cadastro com código de turma padrão → cai numa Trilha densa sem onboarding automático (`ENG-NEW-01`).
2. **Primeira Lição A1 (`en`):** Ótima dica cultural e diálogo; porém erra uma questão e ganha `+6 XP` seguindo adiante sem precisar corrigir.
3. **Iniciante em `ja`/`ar`:** Encontra Kanji avançado ou prosa árabe inteira na Lição 1 antes de dominar alfabeto → **alto risco de desistência**.
4. **Nível B1 (`extensive_reading`):** Responde Q1 → ao tentar responder Q2, descobre que os botões estão **travados** (`CUR-NEW-02`). Percebe rápido que a 1ª alternativa quase sempre é a correta (`CUR-NEW-01`).
5. **Nível B2/C1:** Chega ao `writing_free`, digita 3 palavras e conclui com sucesso (`CUR-NEW-04`). Ao tentar obter o certificado após 30/30 lições + checkpoint, é **bloqueado** pelo Catch-22 de `masteryByConcept` (`CUR-NEW-08`).

## §16.11 Benchmark: Busuu × Duolingo × FluentBridge
*(Fontes públicas oficiais: busuu.com, blog.busuu.com, duolingo.com, blog.duolingo.com; nenhuma funcionalidade inventada.)*

| Dimensão | Busuu | Duolingo | FluentBridge (`v25.0.0`) |
|---|---|---|---|
| **Estrutura curricular** | Cursos lineares estruturados por capítulos/unidades temáticas; lições de 3–5 min | Caminho linear único (Learning Path) com unidades sequenciais e checkpoints | 17 cursos, módulos de 5–6 unidades com arcos temáticos A1→C1 (excelente esqueleto, mas com bugs de execução) |
| **Progressão CEFR** | Alinhado ao CEFR (A1–C1 nos maiores idiomas; A1–B2/A2 em outros) + teste de nivelamento | Alinhado ao CEFR em cursos flagship (EN/ES/FR até B2); cursos menores sem alinhamento completo | Rótula A1–C1 nos 17 idiomas, mas **léxico total de 910–1.320 palavras** (equivalente a A2) |
| **Qualidade das lições** | Notas explícitas de gramática/conjugação antes da prática + diálogos contextuais | Exercícios rápidos, repetição contextual, Stories e progressão gradual | Excelentes dicas culturais (`en`/`sv`), mas MCQ 2 opções (16 langs), `correctIndex=0` em ext. reading e Q2–Q4 travadas |
| **Speaking** | Prompts orais + feedback da comunidade nativa + IA de pronúncia (Premium) | "Speak this sentence", Roleplay e **Video Call with Lily** (LLM no Max) | `speaking` em toda unidade (STT textual) + Tutor IA SSE; sem análise acústica real e Prova Oral 0% IA |
| **Listening** | Áudios nativos de estúdio em diálogos reais | Áudios de personagens + **DuoRadio**/podcasts no caminho | 100% TTS sintético (Gemini/Azure/Google/OS) sem revisão auditiva nativa (`0/65`) |
| **Reading** | Diálogos, artigos curtos e explicações contextualizadas | Traduções, Stories e textos graduados | Muito bom em volume (`a1a2Reading` + `extensive_reading` + Leitores), prejudicado por `CUR-NEW-01`/`02` |
| **Writing** | Produção aberta enviada à comunidade nativa para correção real | Banco de palavras + traduções + respostas abertas | `writing_free` aceita 3 palavras sem avaliação real (`CUR-NEW-04`); fila docente existe mas contamina drafts |
| **Revisão** | **Smart Review** (SRS vocab) + **Grammar Review** (4 estágios: Needs practice → Mastered) | **Half-Life Regression (HLR)** + **interleaving** no próprio path | SM-2/FSRS separados da Trilha; zero interleaving; bugs de FSRS e `VocabReview` |
| **Personalização** | Study Plan com metas/prazos e revisão focada nos erros | **Birdbrain** (ML ajustando dificuldade em tempo real por exercício) | `masteryByConcept` e memória episódica desconectados do `LessonPlayer` e Tutor V2 |
| **Engajamento** | Study Plan, streaks e senso claro de progresso acadêmico | **XP, Ligas, Streaks, Streak Freeze, Hearts** (altíssima retenção) | Muitos recursos, mas sobrecarga de CTAs e KPIs/badges fictícios (`Poliglota 3+` no Dia 0) |
| **Feedback** | Correção humana nativa + explicações gramaticais explícitas | "Explain My Mistake" (Max) + re-enfileiramento de erros na lição | Dicas boas + `LessonFooterBar` (sem retry de erros na lição e sem `aria-live`) |
| **Avaliação** | Checkpoints por nível + certificados McGraw-Hill (conclusão interna) | Checkpoints/Boss levels ao fim de unidades | Checkpoints cumulativos reais (`checkpointEngine`) — porém gate `strict` burlável e certificado com Catch-22 |

## §16.12 Respostas Explícitas às 15 Perguntas Obrigatórias
1. **O currículo atual é realmente coerente?** Estruturalmente sim (arcos, pré-requisitos, módulos 5–6), **mas pedagogicamente ainda não** por causa de `CUR-NEW-01..09`.
2. **Os níveis estão bem estruturados?** Os rótulos e temas progridem bem, mas os pré-requisitos de escrita (Pré-A1) e o volume lexical não acompanham.
3. **A progressão faz sentido?** A ordem temática faz sentido; a progressão cognitiva quebra quando o aluno pula sem dominar (`CUR-NEW-03`/`04`).
4. **O programa desenvolve comunicação real?** Ainda não de forma confiável para o aluno autônomo (produção escrita e oral não são efetivamente cobradas nem conectadas ao Tutor).
5. **As quatro habilidades estão equilibradas?** Não. Reading tem ótima base editorial (com bugs no player), Listening depende 100% de TTS não revisado, Speaking mede texto (não acústica) e Writing está burlável.
6. **Os exercícios são variados e desafiadores?** A variedade de *tipos* (16 tipos) é excelente; o *desafio real* é baixo devido a MCQ 2 opções, 77,7% opção 0 e `optionBalancer` previsível.
7. **O aluno aprende ou apenas acumula acertos?** Hoje é muito fácil acumular acertos, XP e conclusões sem aprender.
8. **A revisão promove retenção?** Parcialmente — SRS existe, mas erros de lição não retornam ao `LessonPlayer` e o `VocabReview` pula cards.
9. **O sistema adaptativo funciona pedagogicamente?** Ainda não de ponta a ponta (`masteryByConcept`, memória episódica e `errorTag` desconectados).
10. **A avaliação demonstra domínio?** Checkpoints são promissores, mas lições reprovadas concluem e o certificado tem Catch-22.
11. **O aluno tem motivos para continuar?** Há muitas mecânicas de engajamento, mas a fricção Dia-0 e excesso de CTAs dificultam a criação do hábito.
12. **Quais são as maiores falhas?** `CUR-NEW-01` (`77,7%` opção 0), `CUR-NEW-02` (Q2–Q4 travadas), `CUR-NEW-04` (`writing_free` burlável), `CUR-NEW-03` (lição 0% conclui), `CUR-NEW-07` (déficit lexical C1) e `CUR-NEW-08` (Catch-22 certificado).
13. **O que está funcionando e deve ser preservado?** Dicas culturais/falsos cognatos, `curriculumPlanner` (DAG/arcos), `checkpointEngine`, variedade de 16 tipos de passo, `ScriptStrokeTrainer`, `secondaryEvidence` e arquitetura multi-idioma.
14. **O que precisa ser reformulado?** Fluxo de avaliação do `LessonPlayer`, `extensive_reading`, `writing_free`, `courseBuilder` (3–4 opções reais), Pré-A1 não-latino, fiação do `masteryByConcept`/Tutor V2 e honestidade dos rótulos CEFR.
15. **Como deveria ser a arquitetura curricular ideal?** Descrita na seção §16.13 abaixo.

---

## §16.13 PROPOSTA DE ARQUITETURA CURRICULAR IDEAL DO FLUENTBRIDGE
*(Recomendação estratégica — **NÃO implementada** e **não substitui** o currículo atual.)*

**Critério central:** a qualidade do programa deve ser medida pela **competência comunicativa real** que o aluno desenvolve, não pela quantidade de unidades.

1. **Estrutura dos níveis e Pré-A1 obrigatório para scripts não-latinos:**
   - Adicionar faixa **Pré-A1 (Alfabeto, Sons & Tons)** antes de A1 para `ja`, `zh`, `ar`, `he` e `ru`, garantindo domínio mínimo dos caracteres antes de exibir frases reais.
   - Alinhar explicitamente metas de volume lexical e produção por nível (ex.: A1 = 500 palavras-família, A2 = 1.000, B1 = 2.000, B2 = 3.500+, C1 = 6.000+), diferenciando honestamente **cursos flagship completos** (prioridade de expansão/revisão nativa: ex. `en`, `es`, `fr`, `de`, `pt`) de **cursos em expansão** (como Busuu e Duolingo fazem!).
2. **Organização de unidades e lições (Micro-ciclo de 5–8 min inspirado em Busuu + Duolingo):**
   - Cada módulo = 1 **Missão Comunicativa Real** (Can-Do statement observável, ex.: *"Conseguir remarcar uma consulta e explicar sintomas"*).
   - Sequência interna de lição em 4 blocos claros: **(1) Input & Explicação** (contexto + dica explícita concisa) → **(2) Compreensão** (3–4 opções autorais equilibradas + `extensive_reading` com todas as questões funcionais) → **(3) Prática Ativa & Recuperação** (re-enfileirar todo erro ao final da lição!) → **(4) Produção Autônoma** (escrita validada por `minWords`/rubrica ou Tutor IA + fala contextual).
3. **Integração real de habilidades e fechamento do loop adaptativo:**
   - Todo erro de lição, placement, simulado e leitor gera `errorTag` canônico e volta **automaticamente** em **1–2 itens de aquecimento** na próxima lição e no prompt do Tutor IA (estilo Smart/Grammar Review do Busuu + Birdbrain do Duolingo).
   - `masteryByConcept` unificado com decaimento temporal real (estilo HLR/FSRS usando dias decorridos reais), alimentando recomendações e certificados sem Catch-22.
4. **Avaliação e certificação confiáveis:**
   - Lição só conclui com `>= 70%` (após retry dos erros na própria sessão).
   - Checkpoint cumulativo ao fim de cada módulo exige aprovação real no modo `strict` (sem bypass de pular módulo).
   - Certificado CEFR só é emitido quando **todas as unidades + domínio consistente + tarefa final de produção (escrita/oral com rubrica)** forem aprovadas.
5. **Engajamento saudável (sem gamificação vazia):**
   - 1 único CTA principal no topo da Trilha, onboarding de 60s automático pós-cadastro, 0 XP por erro e métricas 100% reais (sem WPM/retenção/horas inventadas).
6. **Validação humana contínua:**
   - Nenhum curso recebe selo de paridade plena sem **revisão linguística e escuta nativa assinada (`docs/08`)**.

## 9. Resumo por Severidade (Parte IX)
- **P0 (0).** · **P1 (10):** `CUR-NEW-01`..`CUR-NEW-10`. · **P2 (0).** · **P3 (0).**

## 10. Pontos Positivos · 11. Riscos · 12. Recomendações · 13. Critérios de Aceitação · 14. Pendências · 15. Limitações
- **Pontos positivos:** Dicas culturais/contrastivas de alto nível, `curriculumPlanner` sem ciclos, `checkpointEngine`, `thematicArcs`, `ScriptStrokeTrainer`, `secondaryEvidence` e `0` `ptLeak`.
- **Riscos:** Perda de credibilidade pedagógica se alunos puderem acertar clicando na opção 0, passar escrita com 3 palavras ou exibir C1 com léxico de A2.
- **Recomendações prioritárias:** (1) corrigir `CUR-NEW-02` (Q2–Q4), `CUR-NEW-01` (shuffle + distratores), `CUR-NEW-04` (`writing_free`), `CUR-NEW-03` (gate conclusão/retry), `CUR-NEW-05` (`rushed`) e `CUR-NEW-08` (Catch-22 certificado); (2) expandir `courseBuilder` para 3–4 opções e Pré-A1 não-latino; (3) focar revisão nativa e expansão lexical primeiro em cursos flagship.
- **Critérios de aceitação:** Detalhados em `CUR-NEW-01`..`CUR-NEW-10`.
- **Pendências:** Revisão nativa 17/17 (`CUR-AUD-01`) e expansão lexical gradual A1→C1.
- **Limitações (`§G7`):** Auditoria estática e amostral; zero revisão humana nativa realizada; zero dados longitudinais de desempenho de alunos reais.


---

## Atualização Pós-Remediação — Onda 1 (2026-12-20 / 2026-12-21)

### Rastreabilidade (§10)

| ID | Estado anterior | Causa-raiz | Alteração | Arquivos | Testes | Evidência | Risco residual | Estado final |
|---|---|---|---|---|---|---|---|---|
| `CUR-NEW-01` | CONFIRMADO (P1) | Viés de `correctIndex` em `extensive_reading` e múltipla escolha | `shuffleOptionsDeterministic` em `optionBalancer.ts` aplicado em `extensiveReadingMerge.ts` e `balanceMultipleChoiceStep` | `src/utils/optionBalancer.ts`, `src/utils/curriculum/extensiveReadingMerge.ts` | `onda1PedagogyAndAdaptive.test.ts`, `optionBalancer.test.ts` | Vitest verde + `exams:audit` 300/300/300/300 | Nenhum bloqueio local | `RESOLVIDO E VALIDADO` |
| `CUR-NEW-02` | CONFIRMADO (P1) | Questões Q2–Q4 bloqueadas em `ExtensiveReadingStepView` | Mapa de respostas por questão `extReadingAnswers` conectado em `ExtensiveReadingStepView.tsx`, `LessonStepRenderer.tsx`, `LessonFooterBar.tsx` e `LessonPlayer.tsx` | `src/components/lesson/ExtensiveReadingStepView.tsx`, `src/components/lesson/LessonStepRenderer.tsx`, `src/components/lesson/LessonFooterBar.tsx`, `src/components/LessonPlayer.tsx` | `ExtensiveReadingStepView.test.tsx` | Vitest verde | Nenhum bloqueio local | `RESOLVIDO E VALIDADO` |
| `CUR-NEW-03` | CONFIRMADO (P1) | Conclusão artificial com XP em erro e sem acurácia mínima/re-enfileiramento | `registerMistake` concede 0 XP, fila de retry de 1 passada para passos objetivos errados, `passed = accuracy >= 0.6` (sem piso de 50 XP em falha e `completedTopicIds` só recebe `topicId` se `passed`) | `src/hooks/useLessonAdaptiveState.ts`, `src/components/LessonPlayer.tsx`, `src/hooks/useLearningFlow.ts` | `onda1PedagogyAndAdaptive.test.ts` | Vitest verde | Revisão pedagógica humana de limiares recomendada | `RESOLVIDO E VALIDADO` |
| `CUR-NEW-04` | CONFIRMADO (P1) | `writing_free` usava `minWords: 6` fixo e `keywords: [' ']` | Criado `writingValidation.ts` (`CEFR_WRITING_MIN_WORDS`: A1=6, A2=10, B1=18, B2=28, C1=40, anti-repetição, ignora keywords degeneradas); integrado em `LessonFooterBar.tsx`, `LessonPlayer.tsx` e na geração de `courseBuilder.ts` (keywords reais de `b.vocab` / `b.titleTarget`) | `src/utils/curriculum/writingValidation.ts`, `src/components/lesson/LessonFooterBar.tsx`, `src/components/LessonPlayer.tsx`, `src/data/curriculum/courseBuilder.ts` | `onda1PedagogyAndAdaptive.test.ts`, `curriculum:audit` | `CURRICULUM_EXIT=0` (17 idiomas, 2.537 unidades) + Vitest verde | Avaliação semântica livre via IA continua opcional quando offline | `RESOLVIDO E VALIDADO` |
| `CUR-NEW-05` | CONFIRMADO (P1) | Cronômetro para `rushed` não refletia tempo real com pausas | Medição real de tempo decorrido com listener `visibilitychange` para pausas em `LessonPlayer.tsx` | `src/components/LessonPlayer.tsx` | `onda1PedagogyAndAdaptive.test.ts` | Vitest verde | Validação prática em dispositivo móvel recomendada | `RESOLVIDO E VALIDADO` |
| `CUR-NEW-08` | CONFIRMADO (P1) | Catch-22 de `masteryByConcept` na emissão de certificado | `computePassedLessonMasteryFloor` em `masteryEngine.ts`, remoção de fallback arbitrário `?? 0.5` em SRS/Tutor e bônus `+0.15` de mastery em checkpoint de módulo aprovado | `src/utils/masteryEngine.ts`, `src/hooks/useLearningFlow.ts` | `onda1PedagogyAndAdaptive.test.ts`, `masteryEngine.test.ts` | Vitest verde | Nenhum bloqueio local | `RESOLVIDO E VALIDADO` |
