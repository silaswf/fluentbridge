<!-- @file docs/AUDITORIA-APRENDIZAGEM-ADAPTATIVA.md — Auditoria independente read-only de Aprendizagem Adaptativa e Personalização do FluentBridge Academy (v25.0.0 / Worker v22.8.0 / commit b4dc659). -->

# Auditoria H — Aprendizagem Adaptativa e Personalização

## 1. Data e Identificação
- **Data da auditoria:** `2026-12-20`
- **Documento:** `docs/AUDITORIA-APRENDIZAGEM-ADAPTATIVA.md`
- **Área:** Diagnóstico CAT, Mastery, SRS/FSRS, MistakeBank, Gates e Personalização (Auditoria H)
- **Modo de execução:** Read-only (nenhuma alteração de código)

## 2. Branch, Commit e Versão Examinados
- **Branch:** `main`
- **Commit:** `b4dc65923f1c0280fbaecceaf9ea40f322a3ecbe`
- **Versão do App:** `v25.0.0` (`package.json`)
- **Versão do Cloudflare Worker:** `v22.8.0` (`cloudflare-worker/`)

## 3. Escopo
`placementEngine.ts`, `masteryEngine.ts`, `srsEngine.ts`, `fsrsEngine.ts`, `mistakeBank.ts`, `checkpointEngine.ts`, `certificateCriteria.ts`, `irtDifficultyEngine.ts`, `adaptiveDifficulty.ts`, `knowledgeGraphEngine.ts`, `microLessonEngine.ts`, `LearningPath.tsx`, `LessonPlayer.tsx`, `VocabReview.tsx`, `MistakeNotebookView.tsx` e `useLearningFlow.ts`.

## 4. Metodologia
Rastreamento direto de **quem escreve** vs. **quem lê** cada estrutura adaptativa (`masteryByConcept`, `mistakeBank`, `irtProfile`, `vocab` SRS/FSRS, `checkpointResults`) para distinguir adaptação pedagógica real de armazenamento passivo.

## 5. Resumo Executivo
Muitos motores adaptativos existem e estão bem testados em isolamento, **mas os laços de realimentação pedagógica estão quebrados ou desconectados no runtime**:
- **`masteryByConcept`** tem **zero decaimento** e **zero leitores** no `LessonPlayer`, `LearningPath`, `knowledgeGraphEngine`, `VocabReview` ou `tutorPromptBuilder`. Além disso, existe um **Catch-22 matemático no certificado (`ADP-NEW-07`)**: concluir 30/30 lições com 100% + checkpoint rende apenas ~`0,16` de domínio médio, bloqueando o requisito `>= 0,70`, enquanto começar por flashcard parte de `0,50`!
- O gate `strict` de checkpoint tem um **bug lógico** que permite pular direto para o Módulo 2..30 se o Módulo 1 tiver `0%` concluído (`ADP-NEW-02`).
- Pular unidades no Placement despeja **~500+ cards vencidos** de imediato na fila SRS (`ADP-NEW-03`).
- `mistakeBank` **nunca** é injetado em futuras lições do `LessonPlayer` (`ADP-NEW-05`).

**Contagem de achados desta área:** `0` P0 · `4` P1 · `2` P2 · `1` P3 (`7` achados `CONFIRMADO`).

## 6. Inventário — O Que Adapta de Verdade vs. Apenas Armazena/Exibe (§11)
| Subsistema | Adapta efetivamente o percurso? | Realidade verificada no código |
|---|---|---|
| **Placement CAT (`placementEngine.ts`)** | **Parcialmente sim** | Escada real 15 itens (+1/−1 CEFR) + skip de áudio. Falhas: explode fila SRS, descarta `skippedListening`, botões recomendados ignoram tópico clicado. |
| **Mastery (`masteryEngine.ts`)** | **NÃO (só armazena + trava certificado)** | Zero decay, zero leitores adaptativos; `rushed` é código morto (`minutesSpent === estimatedMinutes`). |
| **IRT em lição (`irtDifficultyEngine.ts`)** | **NÃO (quase cosmético)** | `theta` fica só em `localStorage`; `irtTier` só troca frases genéricas de enchimento no `optionBalancer.ts`. |
| **SRS / FSRS (`srsEngine` / `fsrsEngine`)** | **Sim (com bugs)** | Agendamento real, porém FSRS usa `intervalDays` em vez de dias decorridos; `VocabReview` pula cards; zero interleaving. |
| **MistakeBank (`mistakeBank.ts`)** | **Parcial (só Micro-Lesson / Express)** | Nunca entra no `LessonPlayer`; 100% dos erros de lição/placement são filtrados fora do Tutor V2 (`errorTag === undefined`). |
| **Gates (`LearningPath.tsx`)** | **NÃO (burlável até em `strict`)** | Default `soft` nunca bloqueia; `strict` libera Módulo N+1 se Módulo N estiver 0% concluído! |

## 7. Resultados e 8. Evidências

### `ADP-NEW-01` — `masteryByConcept` sem decaimento, sem leitores adaptativos e `rushed` desabilitado
- **Área:** Motor de Domínio
- **Evidência / Arquivo e linha:** Busca por `masteryByConcept` em `src/`: escrito em `useLearningFlow.ts:289,626,808,900,1015`, lido apenas em `certificateCriteria.ts` (e passado sem leitura em `AITutor.tsx:390`); `masteryEngine.ts:116-181` (sem decay; `void level;`); `LessonPlayer.tsx:396-403` (`minutesSpent: topic.estimatedMinutes` → `rushed` sempre `false`); `useLearningFlow.ts:239-241` (marca concluído mesmo se `accuracy < 0.4`).
- **Impacto:** O sistema não detecta esquecimento, não pune *speed-clicking* e não adapta recomendações por domínio.
- **Severidade:** **P1** | **Confiança / Classificação:** **CONFIRMADO**
- **Recomendação:** Medir tempo real da lição, exigir acurácia mínima (ex.: `>= 0.60`) para concluir unidade, adicionar decaimento temporal e consumir conceitos fracos em `knowledgeGraphEngine`, `MicroLessonModal` e `tutorPromptBuilder`.
- **Critério de aceitação futuro:** Lição rápida dispara `flags.rushed === true`; `accuracy < 0.4` não marca conclusão; conceitos `< 0.55` sobem na recomendação.

### `ADP-NEW-02` — Bug no gate `strict` de checkpoint permite pular módulos com 0% concluído
- **Área:** Critérios de Desbloqueio
- **Evidência / Arquivo e linha:** `src/components/LearningPath.tsx:298-317`: `if (!prevModuleComplete) return { blocked: false, recommend: false };`.
- **Impacto:** Mesmo em escolas com `schoolGateMode = 'strict'`, um aluno pode pular o Módulo 1 inteiro e abrir direto o Módulo 2 ou C1 Módulo 30!
- **Severidade:** **P1** | **Confiança / Classificação:** **CONFIRMADO**
- **Recomendação:** Em `strict`, bloquear Módulo N+1 sempre que `!moduleCheckpointPassed(prevModuleId)` (preservando nunca bloquear unidades já concluídas).
- **Critério de aceitação futuro:** Com `0` unidades no Módulo 1 em modo `strict`, qualquer unidade do Módulo 2+ fica bloqueada.

### `ADP-NEW-03` — Pulo de nível no Placement inunda fila SRS (~500+ cards), descarta `skippedListening` e ignora clique em unidade recomendada
- **Área:** Diagnóstico / Integração SRS
- **Evidência / Arquivo e linha:** `src/hooks/useLearningFlow.ts:839-915` (adiciona ~90 unidades a `completedTopicIds` sem inicializar `vocab` e ignora `diagnostic.skippedListening`); `src/utils/vocabUnlock.ts:21-24` + `srsEngine.ts:14-18` (cards sem `nextReviewAt` contam como vencidos); `src/components/PlacementTestModal.tsx:597-625` (botões recomendados ignoram `t`).
- **Impacto:** Alunos B1–C1 recebem backlog esmagador no dia 1 e perdem sinal de que listening não foi avaliado.
- **Severidade:** **P1** | **Confiança / Classificação:** **CONFIRMADO**
- **Recomendação:** Excluir `placementSkippedTopicIds` do unlock automático (ou semear como `mastered` escalonado), persistir `placementSkippedListeningByLanguage` e aceitar `launchTopicId`.
- **Critério de aceitação futuro:** Colocar aluno em B2 com skip resulta em `dueVocabCount === 0`; clicar numa unidade recomendada abre diretamente o `LessonPlayer`.

### `ADP-NEW-07` — Catch-22 matemático de `masteryByConcept` no certificado (`0,08` vs `0,50` → `0,70`)
- **Área:** Certificação / Consistência Matemática (Descoberta cruzada direta)
- **Evidência / Arquivo e linha:** `src/utils/curriculum/masteryEngine.ts:169` (`+0.08` partindo de `0.0` numa lição 100%); `src/hooks/useLearningFlow.ts:609,798` (`?? 0.5` partindo de `0.50` em flashcard/tutor!); `src/utils/curriculum/certificateCriteria.ts:9,58` (`CERTIFICATE_MIN_MASTERY = 0.7`).
- **Impacto:** Um aluno exemplar que conclui 30/30 lições com 100% e passa no checkpoint final fica com domínio médio muito abaixo de `0,70` (tipicamente ~`0,08–0,16` por conceito) e tem o certificado bloqueado — enquanto fazer 1 flashcard antes da lição dá salto imediato para `0,50`!
- **Severidade:** **P1** | **Confiança / Classificação:** **CONFIRMADO**
- **Recomendação:** Unificar o valor inicial e o peso de evidência de `masteryByConcept` em uma única fonte oficial (evitando `?? 0.5` arbitrário em SRS/Tutor e calibrando `masteryEngine` para que lição + revisão + checkpoint atinjam `>= 0.70` de forma coerente).
- **Critério de aceitação futuro:** Aluno com 30/30 lições ≥85%, revisões básicas e checkpoint aprovado torna-se elegível ao certificado independentemente da ordem lição ↔ flashcard.

### `ADP-NEW-04` — Bugs no FSRS, skip de cards no `VocabReview` e zero interleaving
- **Área:** Repetição Espaçada (SRS/FSRS)
- **Evidência / Arquivo e linha:** `src/utils/fsrsEngine.ts:89-91` (usa `intervalDays` em vez de dias decorridos desde `lastReviewedAt`); `src/components/VocabReview.tsx:167-189` (incrementa `cardIndex` mesmo quando o card sai do filtro `due`/`weak`, pulando o próximo); `useLearningFlow.ts:627-631` (dropa ratings do modo `'catalog'` mas concede `+5 XP`); `srsEngine.ts:113-128` (agrupa por força sem interleaving entre tópicos).
- **Impacto:** Intervalos FSRS imprecisos, cards pulados durante revisão e XP sem salvar progresso no catálogo.
- **Severidade:** **P2** | **Confiança / Classificação:** **CONFIRMADO**
- **Recomendação:** Salvar `lastReviewedAt` em `VocabCard`, não incrementar `cardIndex` quando o card sai da fila filtrada, desabilitar rating ou fazer upsert no catálogo e intercalar tópicos.
- **Critério de aceitação futuro:** Revisar N cards `due` visita exatamente os N cards; atraso real reduz `retrievability` no FSRS.

### `ADP-NEW-05` — `mistakeBank` desconectado do `LessonPlayer`, notícias falsas na `MicroLesson` e XP infinito no Caderno
- **Área:** Revisão de Erros / Personalização
- **Evidência / Arquivo e linha:** `LessonPlayer.tsx` (`0` leituras de `mistakeBank`); `knowledgeGraphEngine.ts:195,216-235` (exclui tópicos concluídos); `microLessonEngine.ts:696-711,738-741` (`buildNewsChallenge` usa MCQ genérico dizendo ser baseado no artigo); `MistakeNotebookView.tsx:218-228` + `useLearningFlow.ts:1022` (`Reabrir → Dominado` dá `+10 XP` infinito mesmo com campo vazio).
- **Impacto:** Erros de lições concluídas nunca voltam à prática e o Caderno permite farm infinito de XP.
- **Severidade:** **P2** | **Confiança / Classificação:** **CONFIRMADO**
- **Recomendação:** Injetar 1–2 revisões de erros ativos no `LessonPlayer`, recomendar revisão de tópicos concluídos com `>= 2` erros abertos, remover desafio falso de notícias e tornar XP de resolução idempotente.
- **Critério de aceitação futuro:** Reabrir/resolver erro nunca duplica XP; erros de unidades concluídas aparecem nas recomendações.

### `ADP-NEW-06` — IRT em lição quase cosmético e dois motores adaptativos locais desconectados da nuvem
- **Área:** Dificuldade Adaptativa
- **Evidência / Arquivo e linha:** `src/utils/irtDifficultyEngine.ts:118`, `src/components/LessonPlayer.tsx:170`, `src/utils/optionBalancer.ts:288-357`, `src/components/steps/useLessonAdaptiveState.ts:43-56` (`irtDifficultyEngine` por `userId` vs `adaptiveDifficulty` por `studentName`, ambos só `localStorage`).
- **Impacto:** Copy do badge promete dificuldade adaptativa real, mas altera apenas cláusulas de preenchimento; troca de nome ou dispositivo zera estado.
- **Severidade:** **P3** | **Confiança / Classificação:** **CONFIRMADO**
- **Recomendação:** Unificar num único perfil por `userId` sincronizado em `UserProfile` e alinhar a UI ao comportamento real (ou evoluir adaptação real de scaffolding).
- **Critério de aceitação futuro:** Perfil adaptativo único por `userId`, persistido no cloud sync.

## 9. Resumo por Severidade
- **P0 (0).** · **P1 (4):** `ADP-NEW-01`, `ADP-NEW-02`, `ADP-NEW-03`, `ADP-NEW-07`. · **P2 (2):** `ADP-NEW-04`, `ADP-NEW-05`. · **P3 (1):** `ADP-NEW-06`.

## 10. Pontos Positivos
Planejador curricular determinístico com DAG acíclico (`curriculumPlanner.ts`), checkpoints cumulativos reais (`checkpointEngine.ts`), pipeline conservador de evidência secundária (`secondaryEvidence.ts`) e skip de áudio sem penalidade no Placement CAT.

## 11. Riscos
Alunos dedicados bloqueados no certificado (`ADP-NEW-07`), sobrecarga SRS pós-placement (`ADP-NEW-03`) e progressão sem domínio real (`ADP-NEW-01`/`02`).

## 12. Recomendações Prioritárias
Corrigir o Catch-22 do `masteryByConcept` (`ADP-NEW-07`), o bypass do modo `strict` (`ADP-NEW-02`), o backlog SRS no placement (`ADP-NEW-03`), o tempo real/`rushed` (`ADP-NEW-01`), bugs FSRS/`VocabReview` (`ADP-NEW-04`) e injetar erros do `mistakeBank` no `LessonPlayer` (`ADP-NEW-05`).

## 13. Critérios de Aceitação
Detalhados em cada achado `ADP-NEW-01`..`ADP-NEW-07`.

## 14. Pendências
Medição de eficácia real de aprendizagem com coortes reais (`ADP-03`) e auditoria das aberturas intencionais (~3,4% sem pré-requisito, `ADP-08`).

## 15. Limitações (Honestidade `§G7`)
Nenhum dado longitudinal de retenção real de alunos foi analisado (inexistência de coortes reais exportadas/instrumentadas no repositório).


---

## Atualização Pós-Remediação — Onda 1 (2026-12-20 / 2026-12-21)

### Rastreabilidade (§10)

| ID | Estado anterior | Causa-raiz | Alteração | Arquivos | Testes | Evidência | Risco residual | Estado final |
|---|---|---|---|---|---|---|---|---|
| `ADP-NEW-02` | CONFIRMADO (P1) | Bypass do gate `strict` na trilha de aprendizagem | `evaluateModuleGate` em `checkpointEngine.ts` integrado em `LearningPath.tsx` (modo `strict` bloqueia Módulo N+1 mesmo com 0% no Módulo N; preserva ordem planejada; nunca bloqueia tópicos já concluídos) | `src/utils/checkpointEngine.ts`, `src/components/LearningPath.tsx` | `onda1PedagogyAndAdaptive.test.ts` | Vitest 128/128 arquivos (770/770 testes) verdes | Nenhum bloqueio local | `RESOLVIDO E VALIDADO` |
| `ADP-NEW-03` | CONFIRMADO (P1) | Explosão de 500+ cards SRS após placement test | `getUnlockedVocabCards` exclui `placementSkippedTopicIds`; `placementSkippedListeningByLanguage` + `launchTopicId` conectados em `PlacementTestModal.tsx`, `useLearningFlow.ts`, `App.tsx`, `src/types/learning.ts` | `src/utils/vocabUnlock.ts`, `src/components/PlacementTestModal.tsx`, `src/hooks/useLearningFlow.ts`, `src/App.tsx`, `src/types/learning.ts` | `onda1PedagogyAndAdaptive.test.ts` | Vitest verde | Validação prática do fluxo pós-placement recomendada | `RESOLVIDO E VALIDADO` |
| `ADP-NEW-07` | CONFIRMADO (P1) | Catch-22 de `masteryByConcept` (mesma causa de `CUR-NEW-08`) | `computePassedLessonMasteryFloor` + `+0.15` em checkpoint aprovado + remoção de fallback `?? 0.5` | `src/utils/masteryEngine.ts`, `src/hooks/useLearningFlow.ts` | `onda1PedagogyAndAdaptive.test.ts`, `masteryEngine.test.ts` | Vitest verde | Nenhum bloqueio local | `RESOLVIDO E VALIDADO` |
