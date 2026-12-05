<!-- @file docs/07-AUDITORIA-F1-F2.md — Auditoria de integração total F1 (vocabulário dono único/teto/reciclagem) e F2 (planejador curricular/pré-requisitos/can-do) do Ciclo 6, com evidências e verificação. -->

# Auditoria F1 & F2 — implementação integral (Ciclo 6)

> Verificado em `v20.1.0` (F1/F2); **reconfirmação integral na `v20.3.0`**: F1, F2, F3, F4 e F5 implementados conforme plano. Plano de origem: `docs/06-PLANO-REESTRUTURACAO-CURRICULAR.md` §6 (Fase 1), §7 (Fase 2), §8 (Fase 3), §9 (Fase 4) e §10 (Fase 5). **Regra:** nenhum invariante relaxado.

## Como verificar (gate)

```bash
npx tsc --noEmit                                                   # 0 erros
npx vitest run src/utils/__tests__/vocabLedger.test.ts             # F1
npx vitest run src/utils/__tests__/curriculumPlanner.test.ts       # F2
npx vitest run src                                                 # 100% verde
npm run curriculum:audit                                           # KPIs F0–F2/F4, exit 0
```

Resultado medido nesta entrega: `tsc` 0; **327→331 testes verdes**; `curriculum:audit` **KPIs F0–F2/F4 verdes** (`reports/curriculum-audit.json`). **Reconfirmação na `v20.3.0`:** F1 e F2 confirmados (auditoria §F1/F2); F3, F4 e F5 implementados e validados (seções F3/F4/F5 desta auditoria); 351 testes Vitest verdes; build limpo sem chunk >500 kB.

## Integração real (não só testes)

- `src/data/courseLoader.ts`: com `CURRICULUM_FLAGS.plannedOrder` → `planCurriculum` + `assignCanDoAndModules`; depois `enrichCourseCohesion`; **F5** `mergeExtensiveReading`; `applyTextProfilesWithExtensiveReading`; com `CURRICULUM_FLAGS.vocabLedger` → `buildVocabularyLedger` (funde cards por `id`, preserva ordem). `modules`, `ledger`, `diagnostics` no `LoadedCourseBundle`.
- `src/components/LessonPlayer.tsx`: `vocab_intro` usa `getVocabIntroCards(topic.level, topicVocab)`.
- `src/utils/cloudSync/stateMerge.ts` `mergePlatformStates` (não-destrutivo): maior `masteryByConcept`, checkpoint aprovado, submissões `reviewed` sobre `pending`, tombstones `deletedUserIds`/`deletedClassIds`/`deletedTopicIds`.
- Flags: `src/config/curriculumFlags.ts` `vocabLedger=true`, `plannedOrder=true` (feature flags; desligar reverte sem reverter código).

---

## F1 — Vocabulário: dono único, teto, reciclagem espaçada (`vocabLedger.ts`)

**Implementação integral.** Puro, sem efeitos colaterais, ordem planejada, nunca remove cards.

- **Dono único por palavra por idioma:** `normalizeWordKey` (trim+lowercase); primeira unidade planejada = dona (`owners`, `LedgerOwner{word,topicId,titlePt,level,orderIndex}`).
- **Repetições marcadas:** reaparição → `isRecycled: true` + `recycledFromTitle` (título do dono); `strength` `mastered` preservado senão `weak`. **Dedupe marca, não apaga** (card permanece na unidade e no SRS).
- **Teto de novos por unidade** `NEW_ITEM_CAP`: `A1=6, A2=6, B1=7, B2=8, C1=9`. Excedente do próprio dono → `isRecycled=true`, `recycledFromTitle=self`, `overflow`, `deferred`... `recycled.overflow`, **não conta como novo**.
- **Reciclagem espaçada** `MIN_RECYCLE_GAP`: `A1/A2=4, B1=5, B2/C1=6`. `distance` real por ordem planejada; `tooSoon` (`0<distance<minGap`) → `deferredRecycles`, repetição imediata no `vocab_intro` proibida; card segue na unidade.
- **`vocab_intro` só donos dentro do teto:** `getVocabIntroCards(level, cards)` = `!isRecycled.slice(0, cap)`; unidade só-revisão sem donos não recebe `vocab_intro`; `getNewWordsForTopic`.
- **Ledger:** `VocabularyLedger{owners, recycled, newWordsPerTopic, deferredRecycles, violations}`.
- **Migração pura v0→ledger** testada; estado "v0" não perde dados; `mergePlatformStates` não-destrutivo.
- **Invariantes medidos na auditoria (todos os 17 idiomas, 150 unidades):** `topicCount=150`, 30/nível; **zero `titlePt` duplicado**; `unmarkedRecycledCards=0`; `unitsBelowThreeCards=0`; `unitsOverCap=0`; `duplicatedNewRate≤5%` (medido 0%); nenhuma unidade <3 cards; `exampleEn` contém a palavra; zero `isMetaFallbackExample`.
- **Testes:** `vocabLedger.test.ts` verde (dono único, cap, gap, overflow, dedupe-não-apaga, idempotência, migração v0).

### Veredito F1: **CONFIRMADO — implementado na íntegra.**

---

## F2 — Planejador curricular, pré-requisitos, can-do (`curriculumPlanner.ts`, `syllabus.ts`)

**Implementação integral.** Determinístico, sem dependência da ordem de `import`/concatenação; estável.

- **`planCurriculum(languageCode, topics)`:** por nível CEFR; **topological sort** com **`rank`** + **desempate estável por `id`**; ordenação sempre por `planCurriculum`. `LEVELS`, `LEVEL_ORDER`, `LEVEL_BASE`, `MODULE_SIZE=5`.
- **Syllabus resolvido** `resolveSyllabus` → `ResolvedSyllabusEntry{conceptKey, level, rank, canDoPt, prerequisiteConcepts, ...}`; `src/utils/curriculum/syllabus.ts`; syllabus por idioma + fallback; `MODULE_THEMES_BY_LEVEL`.
- **`conceptKey` contrato:** toda unidade tem `conceptKey` (medido; `conceptKeyCoverage`); derivação segura; herança.
- **`prerequisiteConcepts` contrato:** respeita pré-requisitos **ou** registra `diagnostics.prerequisiteOverrides{topicId,conceptKey,reason}`; `unresolvedPrerequisites`, `crossLevelPrerequisites`, `backwardCrossLevelPrerequisites`. **Cobertura medida ≥95%** (mínimo observado 96.7%; `pt` 99.3%).
- **`derivedPrerequisiteConcept`:** quando sem pré-requisito explícito, deriva do `conceptKey` anterior (`hasExplicit` guard); `getUnitPrerequisiteStatus`.
- **Ciclos não lançam em produção:** `topoSortLevel` detecta ciclo, registra `diagnostics.cycles`, **degrada para ordenação por rank** (`[...candidates].sort(compareCandidates)`).
- **Can-do + módulos:** `assignCanDoAndModules` → `canDoPt` (do syllabus ou `Ao final, você consegue: …`), `moduleId`, `moduleIndex`, `moduleTitlePt`; **módulos semânticos de 5 unidades**; `CourseModuleInfo{moduleId,moduleIndex,level,titlePt,topicIds}`; `modules`; toda unidade tem módulo (`unitsWithoutModule=0`).
- **Gate de avanço `soft` padrão** (`CURRICULUM_FLAGS.gateMode='soft'`, `checkpointGateMode='soft'`; selo + confirmação); `strict` só por config escola/tenant/opt-in; **nunca esconder/bloquear unidade concluída**.
- **Observabilidade:** `PlanDiagnostics` com `cycles`, `prerequisiteOverrides`, `unresolvedPrerequisites`, `unitsWith/WithoutPrerequisites`, **`planningMs` (`performance.now`)**; checkpoint/módulo auditoria; `contentAudit` lê `diagnostics`.
- **Testes:** `curriculumPlanner.test.ts` verde (determinismo independente de `import`, `id` tie-break, topo + `rank`, pré-requisitos, overrides registrados, ciclo sem exceção + fallback, `conceptKey`, `derivedPrerequisiteConcept`, `canDoPt`, módulos estáveis, flag `plannedOrder`); `curriculumBaseline`/`curriculumAudit` verdes.

### Veredito F2: **CONFIRMADO — implementado na íntegra.**

---

## F3 — Motor de domínio e scoring baseado em evidência (`masteryEngine.ts`) — **CONFIRMADO na `v20.3.0`**

**Implementação integral** (entregue na `v20.0.0`, reconfirmada na `v20.3.0`).

- Sem ganho fixo (`+7`); `scoreLesson(stats, level)` derivado de `LessonTelemetry` (accuracy, hintsUsed, tempo, failedStepIds, conceptKeys) com delta clamp −2…+5.
- Coleta de evidência: `attempt(stepId, type, correct, usedHint)` + `recordAttemptForStep` wired em todas as etapas do LessonPlayer; `conceptDeltas` por conceito.
- Speaking real: `SPEAKING_PASS` calibrado por nível (A1 0.5 … C1 0.75); STT sem confiança não pontua; modo acessível por texto digitado.
- Certificado exige `mastery≥0.7` + checkpoint final `passed`; idempotência no `lessonAttemptLog`.

### Veredito F3: **CONFIRMADO — implementado na íntegra.**

## F4 — Checkpoints cumulativos reais e gates — **CONFIRMADO na `v20.3.0`**

**Implementação integral** (entregue na `v20.0.0`; sem pergunta sem referência corrigida na `v20.2.0`).

- `checkpointEngine.ts`: `buildModuleCheckpoint`, `CHECKPOINT_PASS`, `checkpointVersionForContent`, `validateCheckpointItem` (sem `opcao-N`, sem duplicatas, com referência), `minimal_pairs` com 2 opções reais, ≥10/12 itens, cobertura de módulo.
- UI: `CheckpointQuizView` renderiza `checkpoint-reference` + `DualAudioButtons` + transcrição; `score=100` sem responder removido; XP só se `passed`; gate `soft`.
- F4+ sem pergunta sem referência: `hasCheckpointReference`, `audioText`, `referenceText`, `contrastAudioText`, `hintTip`; caso `Carla` (`checkpointReference.test.ts`).

### Veredito F4: **CONFIRMADO — implementado na íntegra.**

## F5 — Perfil de texto por CEFR e leitura extensiva — **CONFIRMADO na `v20.3.0`**

**Implementação integral** (infra `v20.0.0`; Ondas A–D concluídas até a `v20.3.0`).

- `TEXT_PROFILE` (`textProfile.ts`), `applyTextProfilesWithExtensiveReading`, `applyExtensiveReadingValidation`, `countWords`, `mergeExtensiveReading` (não gera texto).
- Ondas: A (EN+ES) `v20.1.0`; B (FR/IT/DE/PT) `v20.2.0`; C (RU/JA/ZH/AR) e D (NL/AF/SV/TR/HE/NB/DA) `v20.3.0` — 90 chaves/idioma, validadas, `wordCount` real ±2%, `targetWords` verbatim, glossário=8, 4 questões, B2/C1 100% idioma-alvo, nenhum texto simulado.

### Veredito F5: **CONFIRMADO — implementado na íntegra.**

---

## KPIs bloqueantes (§12.1) — medidos

| Métrica | Limite | Resultado |
|---|---|---|
| Cards "novos" duplicados cross-topic | ≤5%/idioma | 0% |
| Repetições sem `isRecycled` | 0 | 0 |
| Itens novos/unidade acima do cap | 0 | 0 |
| Unidades com <3 cards | 0 | 0 |
| Unidades sem módulo | 0 | 0 |
| `titlePt` duplicado | 0 | 0 |
| `exampleEn` sem a palavra | 0 | 0 |
| Pré-requisitos | ≥95% | ≥96.7% |
| Ciclos não resolvidos | 0 ou documentados | registrados `cycles`, fallback rank |
| `unmarkedRecycledCards` | 0 | 0 |
| Módulos sem checkpoint | 0 | 0 |

## Não relaxado

Nenhum invariante afrouxado; nenhuma asserção removida/`skip`; auditoria não teve limite alterado; **F1/F2 independentes da entrega F5** desta rodada.
