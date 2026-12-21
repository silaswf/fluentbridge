<!-- @file docs/AUDITORIA-IA-TUTOR.md — Auditoria independente read-only de Inteligência Artificial e Tutor IA do FluentBridge Academy (v25.0.0 / Worker v22.8.0 / commit b4dc659). -->

# Auditoria F — Inteligência Artificial e Tutor IA

## 1. Data e Identificação
- **Data da auditoria:** `2026-12-20`
- **Documento:** `docs/AUDITORIA-IA-TUTOR.md`
- **Área:** Inteligência Artificial, Tutor IA, Coaching de Escrita, Prova Oral e YouTube Study Lab (Auditoria F)
- **Modo de execução:** Read-only (sem chamadas pagas de produção nem alteração de código)

## 2. Branch, Commit e Versão Examinados
- **Branch:** `main`
- **Commit:** `b4dc65923f1c0280fbaecceaf9ea40f322a3ecbe`
- **Versão do App:** `v25.0.0` (`package.json`)
- **Versão do Cloudflare Worker:** `v22.8.0` (`cloudflare-worker/`)

## 3. Escopo
`AITutor.tsx`, `aiTutorEngine.ts`, `tutorPromptBuilder.ts`, `tutorMissionRubric.ts`, `tutorSessionScoring.ts`, `tutorOfflineDrill.ts`, `tutorCostEstimator.ts`, `errorTaxonomy.ts`, `mistakeBank.ts`, `writingCoachEngine.ts`, `chainedOralExamEngine.ts`, `cloudflare-worker/routes/gemini.js`, `moderate.js` e `youtubeStudy.js`.

## 4. Metodologia
Inspeção estática ponta a ponta do pipeline de prompt, contexto, memória, avaliação de missão, fallback offline, proteção contra prompt injection, scrubbing LGPD e coerência entre todas as superfícies "IA" do produto.

## 5. Resumo Executivo
**Veredito honesto:** O Tutor IA atua hoje no **terço superior de um "chatbot com boas heurísticas e guardrails pedagógicos"**, mas **ainda não é um professor coerente com memória real do aluno**:
- A memória episódica (7/30/90d) é **silenciosamente descartada** quando `tutorPedagogy` está ativo (padrão de produção!).
- `masteryByConcept` é passado ao contexto e **nunca lido**.
- **100% dos erros de lições e placement** ficam sem `errorTag`, sendo filtrados fora do prompt do Tutor V2.
- Não existe memória conversacional entre sessões; um único `missionEvaluation` é replicado para **todas** as metas do cenário.
- Nas demais superfícies "IA", há incoerências graves: a **Prova Oral Encadeada usa 0% de IA** (pontua pronúncia por contagem de palavras!), o **Writing Coach fallback** concede até Band 8.5 por tamanho/conectores e o **YouTube Study Lab** fabrica falas fictícias quando faltam legendas.

**Contagem de achados desta área:** `0` P0 · `3` P1 · `4` P2 · `1` P3 (`8` achados `CONFIRMADO`).

## 6. Inventário
- **Proxy Worker:** `cloudflare-worker/routes/gemini.js` (`gemini-2.5-flash`, `gemini-2.0-flash`), `moderate.js`, `youtubeStudy.js`.
- **Motores Tutor:** `aiTutorEngine.ts`, `tutorPromptBuilder.ts`, `tutorMissionRubric.ts`, `tutorSessionScoring.ts`, `tutorOfflineDrill.ts`, `errorTaxonomy.ts`.
- **Outras superfícies IA/heurística:** `writingCoachEngine.ts`, `chainedOralExamEngine.ts`, `YouTubeStudyLab`.

## 7. Resultados e 8. Evidências

### `IA-NEW-01` — Proxy `/api/gemini-tutor` aceita `body.model` arbitrário, sem teto de payload/tokens nem timeout
- **Área:** Segurança / Custos / Resiliência IA
- **Descrição:** O Worker repassa `body.model`, `contents`, `systemInstruction` e `generationConfig` diretamente à API Gemini sem allowlist, limite de tamanho ou `AbortController`.
- **Evidência / Arquivo e linha:** `cloudflare-worker/routes/gemini.js:31-40, 51-55, 76-78`, `cloudflare-worker/lib/http.js:76`, `cloudflare-worker/worker.js:368-393`.
- **Método de validação:** Inspeção estática.
- **Resultado observado:** Em fallback, o loop tenta todos os modelos mesmo em erro `400/401/403`; em modo híbrido (`REQUIRE_SUPABASE_JWT !== 'true'`), permite chamadas anônimas por IP com cota R2 fail-open.
- **Impacto:** Amplificação severa de custos (ex.: cliente pedindo `gemini-2.5-pro` com prompts enormes) e isolates travados.
- **Severidade:** **P1** | **Confiança / Classificação:** **CONFIRMADO**
- **Recomendação:** Allowlist estrita (`GEMINI_FALLBACK_MODELS`), teto de body/`maxOutputTokens <= 2048`, `AbortController` (`15s`) e retry apenas em `429`/`5xx`/`404`.
- **Critério de aceitação futuro:** Modelo fora da allowlist retorna `400`; payload excessivo retorna `400`/`413`; timeout retorna `504`.

### `IA-NEW-02` — Tutor V2 descarta memória episódica (7/30/90d), `masteryByConcept` e 100% dos erros de lições/placement
- **Área:** Qualidade Pedagógica / Personalização IA
- **Descrição:** Três sinais pedagógicos essenciais chegam ao limite do prompt e são descartados em produção.
- **Evidência / Arquivo e linha:**
  - `src/utils/aiTutorEngine.ts:763-779`: `memoryBlock` é construído e ignorado no ramo `usePedagogyV2 && tutorContext` (só usado no `else` legado).
  - `src/utils/tutor/tutorPromptBuilder.ts:31` & `AITutor.tsx:390`: `learner.mastery` (`masteryByConcept`) nunca é lido.
  - `src/components/steps/lessonCheckUtils.ts:54-154` & `useLearningFlow.ts:879-890`: nunca definem `errorTag`; `AITutor.tsx:384` converte para `'unknown'` e `tutorPromptBuilder.ts:132-134` filtra `.filter(m => m.errorTag !== 'unknown')`.
- **Método de validação:** Inspeção estática do fluxo de dados `Lesson → mistakeBank → AITutor → prompt`.
- **Resultado observado:** A gaveta `TutorMemoryDrawer` exibe memória que o LLM nunca recebe; nenhum erro de lição ou placement chega ao Tutor V2.
- **Impacto:** Sensação ilusória de personalização; o Tutor repete perguntas genéricas em vez de atacar fraquezas reais do aluno.
- **Severidade:** **P1** | **Confiança / Classificação:** **CONFIRMADO**
- **Recomendação:** Injetar `episodicInstruction` e conceitos de menor `masteryByConcept` em `buildTutorPrompt`; classificar `errorTag` nos erros de lições/placement (ou permitir erros determinísticos confirmados no prompt).
- **Critério de aceitação futuro:** Teste unitário confirma presença do resumo 7/30/90d, conceitos fracos e erros recentes de lição no prompt V2.

### `IA-NEW-03` — Único `missionEvaluation` replicado para TODAS as metas + checkboxes manuais concedem `+15 XP`
- **Área:** Avaliação de Missão / Integridade Pedagógica
- **Descrição:** O schema JSON pede um único objeto `missionEvaluation` por turno, e o cliente o aplica a todas as metas pendentes do cenário.
- **Evidência / Arquivo e linha:** `src/utils/tutor/tutorPromptBuilder.ts:163`, `src/components/AITutor.tsx:488-496, 559-585, 806-809`, `src/components/tutor/TutorMissionsBar.tsx:55`.
- **Método de validação:** Inspeção estática.
- **Resultado observado:** Cumprir 1 meta de 3 pode auto-completar todas; clicar manualmente nos 3 pills concede bônus `+15 XP`.
- **Impacto:** Inflação de conclusão de missões e XP sem cumprimento real das tarefas comunicativas.
- **Severidade:** **P1** | **Confiança / Classificação:** **CONFIRMADO**
- **Recomendação:** Retornar `missionEvaluations: Array<{ goalIndex, status, evidence, reason }>` e desvincular auto-marcação manual da concessão de XP/mastery.
- **Critério de aceitação futuro:** Concluir meta 1 nunca marca metas 2–3; toggle manual nunca gera bônus de XP.

### `IA-NEW-04` — Instrução de sistema e entrada bruta do aluno concatenadas num único `role: 'user'`
- **Área:** Segurança IA (Prompt Injection) / Coerência Multi-Turno
- **Descrição:** `systemInstruction` e histórico (truncado em 6 mensagens planas) são enviados juntos no mesmo turno `user`.
- **Evidência / Arquivo e linha:** `src/utils/aiTutorEngine.ts:297-304, 389-394, 754, 772-776`, `cloudflare-worker/routes/moderate.js:65-75`, `src/utils/writingCoachEngine.ts:297-305`.
- **Método de validação:** Inspeção estática.
- **Resultado observado:** Mesmo com o Worker já suportando `body.systemInstruction`, o cliente não separa os papéis.
- **Impacto:** Maior superfície para prompt injection e perda de coerência após 3 trocas de fala.
- **Severidade:** **P2** | **Confiança / Classificação:** **CONFIRMADO**
- **Recomendação:** Usar campo nativo `systemInstruction`, enviar `history` como turnos estruturados `user`/`model` e delimitar entradas não confiáveis.
- **Critério de aceitação futuro:** Payload separa `systemInstruction` de `contents`; teste adversarial não altera schema JSON nem severidade de moderação.

### `IA-NEW-05` — Bug `isCjk('ja')` hardcoded em `tutorOfflineDrill.ts` + tarefa oral sem microfone
- **Área:** Fallback Offline (F9)
- **Descrição:** `containsWord()` testa `if (isCjk('ja'))` (sempre `true`), desligando normalização e word boundaries para todos os 17 idiomas.
- **Evidência / Arquivo e linha:** `src/utils/tutor/tutorOfflineDrill.ts:251-257` (linhas `255-256` mortas), `src/components/tutor/TutorOfflineDrillCard.tsx:161-175` (`speak_aloud` oferece apenas `<input>` de texto sem microfone).
- **Método de validação:** Inspeção estática.
- **Resultado observado:** `"cat"` casa com `"caterpillar"` e `"Hello"` não casa com `"hello"`; prática oral offline não permite falar.
- **Impacto:** Seleção de frases, lacunas e contagem de palavras-alvo incorretas nos drills offline.
- **Severidade:** **P2** | **Confiança / Classificação:** **CONFIRMADO**
- **Recomendação:** Passar `languageCode` para `containsWord` e adicionar botão STT opcional em `speak_aloud`.
- **Critério de aceitação futuro:** `containsWord("I have a big caterpillar", "cat", "en") === false` e `containsWord("Hello world", "hello", "en") === true`.

### `IA-NEW-06` — Modelo inexistente `'gemini-3.8-flash'` no BYOK + `callGeminiJson` sem timeout + regra duplicada
- **Área:** Latência / Confiabilidade / Manutenibilidade
- **Descrição:** Caminho BYOK tenta primeiro modelo inválido; fallback não-stream não tem timeout; `BRAZILIAN_MISTAKE_RULES` duplica `KNOWN_PITFALLS` sem filtro por idioma.
- **Evidência / Arquivo e linha:** `src/utils/aiTutorEngine.ts:62-127, 154-162, 370, 383, 389-455`.
- **Método de validação:** Inspeção estática.
- **Resultado observado:** 1 round-trip `404` desperdiçado em todo uso BYOK e possíveis requisições travadas.
- **Severidade:** **P2** | **Confiança / Classificação:** **CONFIRMADO**
- **Recomendação:** Alinhar com `GEMINI_FALLBACK_MODELS`, adicionar `AbortController` (`15s`) em `callGeminiJson` e consolidar regras em `KNOWN_PITFALLS`.
- **Critério de aceitação futuro:** Zero referências a `gemini-3.8-flash`; timeout de `15s` ativo em `callGeminiJson`.

### `IA-NEW-07` — Inconsistência e sinalização enganosa em Prova Oral, Writing Coach e YouTube Study Lab
- **Área:** Honestidade Pedagógica / Coerência entre Recursos IA
- **Descrição:** Recursos adjacentes apresentam notas/legendas com aparência oficial sem avaliação real por IA/acústica.
- **Evidência / Arquivo e linha:**
  - `src/utils/chainedOralExamEngine.ts:206-210, 260-325, 418-425` + `ChainedOralExamModal.tsx:383-420`: 0% LLM; `rubric.pronunciation` calculado por contagem de palavras (`72 + min(28, totalWords * 0.4)`).
  - `src/utils/writingCoachEngine.ts:154-275`: fallback heurístico emite até IELTS Band `8.5` / TOEFL `29/30` / CELPIP `12` por tamanho/parágrafos/conectores, ignorando relevância temática e idioma-alvo.
  - `cloudflare-worker/routes/youtubeStudy.js:116-120, 179`: sem timeouts de fetch; quando faltam legendas, gera 6 falas fictícias (`source: 'ai-topic-synthesis'`) apenas a partir do título.
- **Método de validação:** Inspeção estática.
- **Resultado observado:** Notas superestimadas e "legendas" inventadas sem aviso claro.
- **Impacto:** Distorção da autoavaliação do estudante e perda de confiança pedagógica.
- **Severidade:** **P2** | **Confiança / Classificação:** **CONFIRMADO**
- **Recomendação:** Marcar pronúncia da prova oral como "Não avaliada acusticamente" sem análise acústica real; limitar fallback do Writing Coach a métricas estruturais (sem Band IELTS/TOEFL); exibir banner claro em `ai-topic-synthesis` e adicionar timeouts.
- **Critério de aceitação futuro:** Avaliadores offline/heurísticos nunca emitem notas CEFR/IELTS/pronúncia sintéticas.

### `IA-NEW-08` — `addMistakeEntry` ignora scrubbing LGPD, `tutorCostEstimator` órfão e zero histórico de sessão
- **Área:** Privacidade / Custos / Continuidade
- **Descrição:** Erros de ditado/escrita/placement gravados via `addMistakeEntry` pulam `sanitizeLgpdPiiSnippet`; estimador de custo não tem callers em produção; mensagens do Tutor somem ao sair da aba.
- **Evidência / Arquivo e linha:** `src/utils/mistakeBank.ts:10-71, 77-86`, `src/hooks/useLearningFlow.ts:879, 991`, `src/utils/tutorCostEstimator.ts:1-72`, `src/components/AITutor.tsx:146, 266-278`.
- **Método de validação:** Inspeção estática.
- **Resultado observado:** PII acidental em ditado/texto livre entra sem redação.
- **Severidade:** **P3** | **Confiança / Classificação:** **CONFIRMADO**
- **Recomendação:** Aplicar `sanitizeLgpdPiiSnippet` em `addMistakeEntry` (incluindo regex de cartão/`sk-`/`gsk_`), integrar ou arquivar `tutorCostEstimator` e considerar persistência resumida das últimas sessões.
- **Critério de aceitação futuro:** Todo caminho de escrita em `mistakeBank` passa pela sanitização LGPD.

### Exemplos Representativos (Comportamento Adequado vs. Inadequado — Zero PII)
- **Adequado:** `errorTaxonomy.ts` recusa classificar `'pronunciation'` sem evidência acústica (`confidence >= 0.7`); `tutorMissionRubric.ts` bloqueia negação/spoofing nos 17 idiomas; `tutorOfflineDrill.ts` admite modo offline e zera delta de mastery/skill em `tutorSessionScoring.ts:89-99`.
- **Inadequado:** Enviar `"I think we should cancel the order"` pode marcar 3 metas simultâneas se o JSON retornar `status: "completed"` (`IA-NEW-03`); digitar 140 palavras desconexas com `"however"`, `"furthermore"` e `"consequently"` no Writing Coach offline recebe nota equivalente a Band 8.5 (`IA-NEW-07`).

## 9. Resumo por Severidade
- **P0 (0).**
- **P1 (3):** `IA-NEW-01`, `IA-NEW-02`, `IA-NEW-03`.
- **P2 (4):** `IA-NEW-04`, `IA-NEW-05`, `IA-NEW-06`, `IA-NEW-07`.
- **P3 (1):** `IA-NEW-08`.

## 10. Pontos Positivos
- Guardrails multilíngues fortes em `tutorMissionRubric.ts` (17 idiomas, `İ` turco, anti-spoofing CJK).
- Taxonomia conservadora de erros em `errorTaxonomy.ts`.
- Fallback offline honesto por desenho (`TutorOfflineBanner` + XP limitado, sem mastery fictício).
- SSE streaming real com síntese TTS por sentença e overlay de chamada VAD/barge-in.

## 11. Riscos
Explosão de custo Gemini via `body.model` aberto, frustração do aluno com Tutor que não lembra seus erros reais e perda de credibilidade por notas sintéticas em módulos adjacentes.

## 12. Recomendações Prioritárias
Fechar allowlist/tetos/timeout em `/api/gemini-tutor` (`IA-NEW-01`), reconectar memória episódica/`masteryByConcept`/`errorTag` ao Tutor V2 (`IA-NEW-02`), avaliar metas por índice (`IA-NEW-03`), separar `systemInstruction` (`IA-NEW-04`) e corrigir `isCjk('ja')` (`IA-NEW-05`).

## 13. Critérios de Aceitação
Definidos individualmente em `IA-NEW-01`..`IA-NEW-08`.

## 14. Pendências
- Avaliação qualitativa e de latência p50/p95 em staging com sessões sintéticas reais (`IA-05`/`IA-06`).
- Confrontar `tutorCostEstimator.ts` contra faturas reais do Gemini (`IA-08`).

## 15. Limitações (Honestidade `§G7`)
- **Validado estaticamente:** código-fonte e contratos do commit `b4dc659`.
- **Não verificado:** chamadas reais à API Gemini em produção, custo real USD/sessão e avaliação humana de naturalidade pedagógica.


---

## Atualização Pós-Remediação — Onda 1 (2026-12-20 / 2026-12-21)

### Rastreabilidade (§10)

| ID | Estado anterior | Causa-raiz | Alteração | Arquivos | Testes | Evidência | Risco residual | Estado final |
|---|---|---|---|---|---|---|---|---|
| `IA-NEW-01` / `SEG-NEW-10` | CONFIRMADO (P1) | `/api/gemini-tutor` sem allowlist de modelos, teto de payload/turnos ou timeout | Allowlist `GEMINI_FALLBACK_MODELS` (`400`), limite 32 KB (`413`), máx. 24 turnos (`400`), `maxOutputTokens <= 2048`, `AbortSignal.timeout(20_000)` (`504`), short-circuit em `400/401/403` | `cloudflare-worker/routes/gemini.js` | `onda1TutorAndAudio.test.ts` | Vitest verde | Deploy do Worker em staging/produção pendente | `IMPLEMENTADO, VALIDAÇÃO PENDENTE` |
| `IA-NEW-02` | CONFIRMADO (P1) | Memória episódica (7/30/90d), `masteryByConcept` e `errorTag` desconectados do Tutor V2 | `tutorPromptBuilder.ts` e `aiTutorEngine.ts` injetam `episodicSummary`, `pedagogicalMemory`, `masteryByConcept` fraco (`<0.65`) e erros recentes; `lessonCheckUtils.ts` e `useLearningFlow.ts` preenchem `errorTag` | `src/utils/tutor/tutorPromptBuilder.ts`, `src/utils/aiTutorEngine.ts`, `src/utils/lessonCheckUtils.ts`, `src/hooks/useLearningFlow.ts` | `onda1TutorAndAudio.test.ts` | Vitest verde | Avaliação qualitativa com sessão Gemini real em staging recomendada | `RESOLVIDO E VALIDADO` |
| `IA-NEW-03` | CONFIRMADO (P1) | Metas da missão do Tutor marcadas globalmente / atreladas ao XP manual | `missionEvaluations: [{ goalIndex, ... }]` aplicado estritamente por `goalIndex`, desacoplando `manualMissionDone` do bônus de `+15 XP` | `src/utils/tutor/tutorPromptBuilder.ts`, `src/utils/aiTutorEngine.ts`, `src/components/AITutor.tsx` | `onda1TutorAndAudio.test.ts` | Vitest verde | Nenhum bloqueio local | `RESOLVIDO E VALIDADO` |
| `IA-NEW-05` | CONFIRMADO (P1) | `isCjk('ja')` / detecção de palavras CJK em `tutorOfflineDrill.ts` | Corrigido `containsWord(sentence, word, languageCode)` em `tutorOfflineDrill.ts` | `src/utils/tutor/tutorOfflineDrill.ts` | `onda1TutorAndAudio.test.ts` | Vitest verde | Nenhum bloqueio local | `RESOLVIDO E VALIDADO` |
