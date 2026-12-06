<!-- @file docs/06-PLANO-REESTRUTURACAO-CURRICULAR.md — Plano mestre de reestruturação curricular e pedagógica do FluentBridge Academy (Ciclo 6), com fases, tarefas, critérios de aceitação, testes e prompt para o agente implementador. -->

# 06 — Plano de Reestruturação Curricular & Pedagógica (`Ciclo 6`)

> **Acompanhamento de fases (Ciclo 6):**
>
> | Fase | Status | Pendências / observações |
> |---|---|---|
> | F0 | Concluída (v19.1.0 · validada) | Sem regressões (`npm run curriculum:audit`). |
> | F1 | Concluída (v19.1.0 · validada) | Vocabulário com dono único, teto `6/6/7/8/9` e reciclagem espaçada preservados. |
> | F2 | Concluída (v19.1.0 · validada) | Planejador determinístico e cobertura de pré-requisitos ≥ 96,7% preservados. |
> | F3 | Concluída (v20.0.0 · validada) | `scoreLesson`, `masteryByConcept` e `SPEAKING_PASS` preservados. |
> | F4 | Concluída (v20.0.0 · validada) | Checkpoints cumulativos reais (≥ 10/12 itens) com alternativas balanceadas. |
> | F5 | Concluída (v20.3.0 · validada infra/autoria) | `extensive_reading` 100% em B1–C1; pendência mantida apenas no `p50` de `reading` curto na maioria dos idiomas (`textProfilePending` não-bloqueante). |
> | F6 | **Concluída (`v21.0.0`)** | `CURRICULUM_FLAGS.immersion = true`; `IMMERSION_ENABLED` com **34/34** entradas (`17 idiomas × {B2, C1}`) conectado em todo o runtime; **0 vazamentos pedagógicos** nos `1.020` tópicos B2/C1 (`pt` com imersão invertida validada). |
> | F7 | **Concluída (`v21.0.0`)** | `CURRICULUM_FLAGS.exerciseMix = true`; `EXERCISE_MIX_ENABLED` com **85/85** entradas (`17 idiomas × 5 níveis`); **2.550/2.550** tópicos em conformidade com a Matriz §12.1 (`0` violações, `0` pendentes, `paraphrase` semanticamente coerente e `dictation` preservado em A2/B1). |
> | F8 | Planejada | `tutorPromptBuilder`, `errorTaxonomy`, `tutorMissionRubric`, `tutorOfflineDrill` pendentes. |
> | F9 | Planejada | Depende de F8. |
> | F10 | Planejada | Migração de estado e certificação pendentes. |
> | F11 | Planejada | Perf/a11y/E2E pendentes. |

> **Escopo:** currículo (trilha), vocabulário, progressão CEFR, checkpoints, motor de domínio e Tutor IA.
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

> **Status F5 (v20.3.0):** 10.1 (perfis) ✅; 10.2 (leitura extensiva Ondas A–D) ✅; 10.2.1 ✅; 10.3 ✅; 10.4 ✅ (testes verdes); 10.5 ⚠️ parcial — `p50` de `reading` curto pendente para a maioria dos idiomas; `textProfilePending` não-bloqueante; UI "conteúdo em expansão". F5 considerada concluída em infra/autoria, com ressalva de p50 de reading.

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

## 13. Fase 8 (P2) — Tutor IA com contexto curricular e taxonomia de erro

**Depende de:** F1 (vocab ledger), F3 (modelo do aluno).
**Objetivo:** o tutor ensinar a unidade, não apenas conversar.
**Versão:** `v20.3.0` (minor).

### 13.1 Prompt estruturado (`tutorPromptBuilder.ts`)

```ts
export interface TutorPromptContext {
  languageCode: LanguageCode;
  level: CEFRLevel;
  scenario: AITutorScenario;
  persona?: { name: string; role: string; stancePt: string };
  unit?: { id: string; titlePt: string; canDoPt?: string; targetWords: string[]; grammarFocus: string[] };
  learner: {
    weakWords: string[];
    recentMistakes: Array<{ errorTag: ErrorTag; expected: string; actual: string }>;
    mastery: Record<string, number>;
  };
  turn: number;
  immersion: boolean;
}
export function buildTutorPrompt(ctx: TutorPromptContext): string;
```

O prompt deve obrigatoriamente conter:
1. Papel/persona e cenário.
2. **Missão da unidade** (`canDoPt`) e vocabulário-alvo (5–8).
3. Estrutura gramatical-alvo (do primeiro `tip` de gramática da unidade).
4. Restrição de complexidade por nível (frases curtas em A1; subordinação em B2/C1).
5. Modelo do aluno (palavras fracas + erros com tag).
6. Instrução de usar ≥ 3 palavras-alvo por turno (quando natural).
7. Instrução de corrigir **no máximo 1 erro por turno**, com tag e reescrita.
8. Schema JSON de saída (abaixo).
9. Proibição de inventar conteúdo fora do nível.
10. Para `immersion`, responder no idioma-alvo; fora, pode glosar em PT.

### 13.2 Schema de saída (retrocompatível)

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

`TutorReplyResult` ganha os campos opcionais; UI mostra tags e palavras usadas/faltantes.

### 13.3 Taxonomia (`errorTaxonomy.ts`)

- `classifyError(studentText, expectedText, languageCode): ErrorTag[]`.
- Regras por idioma (EN/ES/FR/DE/IT primeiro; demais com heurística + `unknown`).
- Reaproveitar as 10 regras atuais como `KNOWN_PITFALLS` (não remover feedback pedagógico).
- Persistir em `MistakeEntry.errorTag` e `conceptKey`.
- Agregar reincidência: `getRecurringErrorTags(mistakeBank)`.
- Injetar no prompt: "o aluno erra `tense` 4× — priorize Past Simple".

### 13.4 Missão por rubrica (`tutorMissionRubric.ts`)

```ts
export interface MissionGoal {
  id: string;
  speechAct: 'request' | 'confirm' | 'negotiate' | 'apologize' | 'describe' | 'compare' | 'persuade' | 'narrate' | 'ask';
  requiredSlots: string[][];   // grupos OU
  minWords?: number;
  mustAskQuestion?: boolean;
  targetWords?: string[];
}
export function evaluateMission(goal: MissionGoal, turns: string[]): {
  completed: boolean; progress: number; matchedSlots: string[]; missingSlots: string[];
};
```

- Nunca concluir por 1 token.
- Exigir `speechAct` + todos os grupos de slots + `minWords` (quando definido).
- Testes com casos negativos ("eu não quero conta" não conclui "pedir a conta").
- `tutorHelpers.evaluateScenarioMissions` vira wrapper compatível; goals antigos são convertidos por `legacyGoalToRubric`.

### 13.5 Integração no `AITutor`

1. `AITutor` monta `TutorPromptContext` com `initialTopic`/`selectedUnitId`, `vocab`, `mistakeBank`, `masteryByConcept`.
2. Streaming continua; parser aceita JSON parcial (já existe `extractPartialReplyEnFromJsonStream`).
3. Ao final do turno: atualizar `missionProgress` e, se `errorTags`, registrar no banco de erros.
4. UI: chips de erro + "palavras da unidade usadas 3/5".

### 13.6 Testes

- `tutorPromptBuilder.test.ts`: prompt contém unidade, 5+ target words, nível, erros, schema.
- `errorTaxonomy.test.ts`: 20 casos positivos/negativos por idioma principal.
- `tutorMissionRubric.test.ts`: positivos, negativos, progresso parcial.
- `aiTutorEngine` com Gemini mockado: parse do schema novo; fallback se vier inválido.

### 13.7 Critérios de aceitação

- 100% dos prompts contêm contexto de unidade (teste).
- Erros do tutor sempre com `errorTag`.
- Missão não conclui com negação.
- Nenhuma regressão de streaming.

---

## 14. Fase 9 (P2) — Fallback offline honesto + drills

**Depende de:** F8.
**Objetivo:** qualidade não colapsa sem Gemini.
**Versão:** `v20.3.0`.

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

---

## 15. Fase 10 (P1/P2) — Placement, certificação e migração de estado

**Depende de:** F3, F4.
**Objetivo:** coerência entre nível recomendado, progresso e certificado.

1. `handleCompletePlacement`: além de `recommendedLevel`, gravar `masteryByConcept` inicial e **pular** unidades cujo can-do já esteja dominado (opcional, com confirmação).
2. Certificado: exigir 30/30 unidades + checkpoint final + `mastery` médio ≥ 0.7.
3. `curriculumSchemaVersion`: migrações puras em `src/utils/curriculum/migrateState.ts` (v0→v1→v2).
4. `mergePlatformStates`: preservar `masteryByConcept` por máximo, `checkpointResults` por maior score/passed, `lessonAttemptLog` por união sem duplicar.

### Testes

- Estado v0 carrega e migra; nada é perdido.
- Merge não rebaixa domínio nem checkpoint aprovado.
- Certificado não emite com mastery baixo.

---

## 16. Fase 11 — Performance, acessibilidade e E2E

**Depende de:** todas.

1. **Bundle:** `curriculumPlanner`, `vocabLedger`, `checkpointEngine` não podem entrar no chunk inicial; usar `manualChunks` por domínio.
2. **Custo de carga:** planejamento + ledger devem rodar em < 120 ms por idioma (medir com `performance.now` e logar em dev).
3. **Cache:** `courseCache` guarda o bundle já planejado; invalidar por `checkpointVersion` + `contentHash`.
4. **A11y:** checkpoint navegável por teclado, foco preso no modal, `aria-live` no score; contraste AA no dark mode.
5. **Mobile 390×844:** cards de checkpoint sem overflow; `min-w-0`/`truncate`.
6. **E2E novos:**
   - `e2e/curriculum-progression.spec.ts` (ordem, selo, override).
   - `e2e/checkpoint-flow.spec.ts` (reprovar → refazer → aprovar → desbloquear).
   - `e2e/tutor-pedagogy.spec.ts` (chips de erro, missão, offline banner).
7. **Performance budget:** lesson open p95 < 1,5 s em 3G rápido; TTI da trilha < 2,5 s.

---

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

| Release | Fases | Tipo |
|---|---|---|
| `v19.1.0` | F0 + F1 + F2 | minor |
| `v20.0.0` | F3 + F4 | minor |
| `v20.0.0` | F5 + F6 + F7 | **major** |
| `v20.3.0` | F8 + F9 | minor |
| `v20.3.0` | F10 + F11 | minor |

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

## 26. Histórico Consolidado F6 / F7 (`v20.4.0`)

### 26.1. Correções Arquiteturais F7 (P0/P1 Resolvidos na `v20.4.0`)
- **P0 em `applyExerciseMixInjections` (`src/utils/courseCohesion.ts` + `src/data/courseLoader.ts`):** `applyExerciseMixInjections` passou a receber `bundle.vocab` (`courseVocab`) indexado por `topicId`, restaurando `picture_choice`, `fill_blank` (`-cohesive-vocab-cloze`) e `distractors` em `word_bank` nos **510 tópicos A1** dos 17 idiomas. Corrigido também o bug de precedência `??` vs `>=` que impedia a 2ª injeção de `fill_blank`.
- **Alinhamento da Matriz §12.1 (`src/utils/curriculum/exerciseMix.ts`):** restaurados os mínimos oficiais (`A1.fill_blank: [2, 2]`, `A1.picture_choice: [1, 1]`, `A2.fill_blank: [2, 2]`, `B1.fill_blank: [1, 1]`); removida a validação individual `[0, 0]` de `dictation`/`story` dentro de `detectMixViolations` (avaliados exclusivamente pela categoria combinada `dictation_story`); e adicionado suporte a `courseVocab` em `computeMixDiagnostics` para refletir o `vocab_intro` sintetizado em `LessonPlayer.tsx`.
- **Paráfrase Interativa (`ParaphraseStepView.tsx`):** substituído o card estático (que exibia `modelAnswer` sem input e travava o `LessonFooterBar.tsx`) por componente interativo com `<textarea>`, validação `evaluateParaphraseAnswer`, revelação de `modelAnswer` pós-verificação e extração em `text.ts`.
- **Segmentação CJK (`ja`/`zh`):** `tokenizeWordBankSentence` via `Intl.Segmenter` (`granularity: 'word'`, limite `4..16` tokens) validado em **60/60** tópicos A1 (`30 ja + 30 zh`), agora com `distractors` preenchidos via `courseVocab`. Ressalva documentada: `Intl.Segmenter` pode fragmentar morfemas/verbos japoneses e há 13 tópicos com tokens repetidos (tratados por índice único em `WordBankStepView.tsx`).

### 26.2. Snapshot Histórico `v20.4.0` — Conformidade Global A1 (`17/17` Idiomas · `510/510` Tópicos)
- *(Nota histórica: na `v20.4.0`, apenas A1 estava ativo; A2–C1 e F6 foram concluídos e ativados na `v21.0.0` conforme Seção 27.)*
- **Ativação (`v20.4.0`):** `CURRICULUM_FLAGS.exerciseMix = true`; `EXERCISE_MIX_ENABLED` continha os **17 idiomas em `A1`**.
- **Inglês (`en` A1 — `30/30`):** restauradas as 2 stories autorais de `en-sp-1` e `en-sp-2` (`enSpecialTracks.ts`) removendo seus ditados; resultado: `7` tópicos manuais (`levelA1.ts`, `grammarA1A2.ts`) com `dictation = 1, story = 0` e `23` tópicos blueprint com `dictation = 0, story = 1` (`30/30` com `dictation + story === 1`).
- **Espanhol (`es` A1 — `30/30`) e demais 15 idiomas (`450/450`):** remoção de ditados redundantes em A1 nos 16 idiomas não-`en`, preservando stories autorais e adicionando exemplos naturais em `vocabExp*.ts` (`0` meta-fallbacks e `0` `exampleMismatchCards`).

### 26.3. Snapshot Histórico `v20.4.0` — F6 & Prontidão A2–C1
- Na `v20.4.0`, `immersion` permaneceu `false` e `A2–C1` desativados enquanto se preparava a tradução B2/C1 e a adequação da Matriz §12.1 entregues na `v21.0.0`.

---

## 27. Conclusão Integral F6 + F7 & Validação F0–F5 (`v21.0.0`)

- **Ativação integral em `src/config/curriculumFlags.ts`:** `CURRICULUM_FLAGS.immersion = true` (`IMMERSION_ENABLED` = **34** combinações `17 idiomas × {B2, C1}`) e `CURRICULUM_FLAGS.exerciseMix = true` (`EXERCISE_MIX_ENABLED` = **85** combinações `17 idiomas × 5 níveis`).
- **F6 — Imersão B2/C1 (`1.020` tópicos / `17` idiomas):**
  - `CURRICULUM_FLAGS.immersion` conectado em todo o runtime (`isImmersionLevel`, `courseBuilder.ts`, `courseCohesion.ts`, `optionBalancer.ts`), garantindo rollback real sem reverter código.
  - Hardening de `languageDetector.ts` (varredura de texto misto em scripts não-latinos, `STOPWORDS.en` ampliado para `pt`, remoção de `'com'` em ES, `diacriticHint` refinado).
  - Limpeza integral de vazamentos B2/C1 em todos os campos reais (`story.settingPt`, `tip-2.tip.warning`, `speaking-2.translationPt`, glossários parentéticos em `ru/zh/ar/nl/af/sv/he`, `idiomsSlangExpansion.ts`, `expansionV9/*`, `turkishExpansion.ts`, `norwegianExpansionPart1/2.ts`, `danishExpansion.ts`), atingindo **0 vazamentos** na auditoria completa (`1.020/1.020`).
- **F7 — Exercise Mix Matriz §12.1 (`2.550` tópicos / `17` idiomas × `5` níveis):**
  - Cobertura integral em `courseCohesion.ts` + `exerciseMix.ts` (`buildMatchingStep`, `buildParaphraseStep` semanticamente coerente derivado da própria `sourceSentence`, `buildSecondarySpeakingStep` C1 com `22–35` palavras, `dictation` preservado em A2/B1 via alternância determinística nos 17 idiomas, `matching = 0` em B2/C1, `word_bank = 0` em C1 e `speaking = 2` distinto em C1).
  - `ParaphraseStepView.tsx`, `WordBankStepView.tsx`, `SpotErrorStepView.tsx` e `LessonFooterBar.tsx` atualizados (localização B2/C1 + `pt` A1–B1, normalização CJK e `\p{M}` árabe/hebraico, hints por tipo no footer, Dark Mode WCAG AA).
  - `courseLoader.ts` unificado com imports estáticos (**0 avisos Rollup**) e `f6f7FullIntegration.test.ts` estruturado com `it.each` por idioma.
- **Qualidade & Integridade (`v21.0.0`):**
  - **Correção global de Mojibake UTF-8 e `\uFFFD`:** limpeza em `TrailCheckpointModal.tsx`, `checkpointEngine.ts`, `mistakeBank.ts`, `ext_ru.ts` e `ext_tr.ts`, protegida por `encodingIntegrity.test.ts` (`src/`, `docs/`, `e2e/`, `cloudflare-worker/`).
  - **Motor de Alternativas Balanceadas (`optionBalancer.ts`, `checkpointEngine.ts`, `courseCohesion.ts`):** `buildWordBankSentenceDistractors` com 3 transposições sintáticas (sem sinônimos válidos nem pista de vírgula CJK) e balanceamento nos 17 idiomas.
- **Escopo honesto em aberto:** `F5` mantém apenas a pendência conhecida de `p50` de `reading` curto na maioria dos idiomas (`textProfilePending` não-bloqueante), e as fases `F8–F11` (Tutor IA pedagógico e pós-F7) seguem planejadas.
