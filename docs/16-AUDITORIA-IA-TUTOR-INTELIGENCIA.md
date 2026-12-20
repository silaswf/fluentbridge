<!--
@file docs/16-AUDITORIA-IA-TUTOR-INTELIGENCIA.md — Auditoria de inteligência artificial e qualidade do Tutor: prompt contextual obrigatório, rubrica de missões com casos negativos, fallback offline honesto, clipping LGPD do mistakeBank e limites do que não foi validado com provedor real (qualidade, latência, custo, prompt-injection) na base v24.7.0. Documento somente-leitura.
@description Inventaria componentes/engine do Tutor com referências verificadas, apresenta matriz critério→implementação→evidência→status, classifica achados IA-01… e propõe plano de evolução com validação em ambiente controlado.
@exports Resumo executivo, inventário, matriz de qualidade, achados, plano de evolução, pendências de validação
-->

# Auditoria IA — Tutor e Inteligência Artificial

> **Data:** 2026-12-16 · **Base:** v24.7.0 (`37d5174`, branch `main`) · **Escopo:** prompt pedagógico, rubrica de missões, scoring de sessão, memória/erros, fallback offline, rota Worker `/api/gemini-tutor` e quotas. · **Metodologia:** inspeção estática com grep/read verificando flags, chamadores e testes + evidência registrada da entrega; **nenhum dado real de usuário foi enviado a provedor nesta auditoria**. · **Limitações:** qualidade/latência/custo com provedor real, resistência a prompt-injection e naturalidade percebida são **Não validados** aqui — exigiriam conta de stage e dados sintéticos controlados (ver §5).

> Severidade: **P0** dano/segurança · **P1** quebra pedagógica central · **P2** lacuna de qualidade/observabilidade relevante · **P3** melhoria · **P4** documental. Status: **Confirmado** · **Indício** · **Hipótese** · **Não validado**.

## 1. Resumo executivo

O Tutor é a peça de IA mais governada do produto: o prompt montado por `tutorPromptBuilder` é **obrigatoriamente contextual** (idioma, nível, cenário/persona, `canDoPt`, vocabulário/gramática-alvo, palavras fracas + erros tagueados do aluno, schema de saída) — não existe um "chat genérico" paralelo. Missões são avaliadas por **rubrica** (`speechAct` + grupos de slots + `minWords`/`mustAskQuestion`) com casos negativos obrigatórios, e o modo offline é **honesto**: banner explícito + drill determinístico da unidade, sem fingir conversa com IA.

Três ressalvas centrais, todas de **prova** mais que de desenho:

1. **Qualidade real com o provedor** (correção linguística, naturalidade, coerência nível↔resposta, latência, custo por turno) é **Não validada** nesta auditoria: os testes existentes provam construção de prompt, parsing, rubrica e scoring de lógica com mocks — não a resposta do modelo.
2. **Resistência a prompt-injection** (aluno tentando extrair prompt do sistema, segredos ou desviar a persona) é **Não validada**: nenhum corpus adversarial foi executado aqui.
3. Nuance importante verificada por grep: `legacyTutorFallback` **não é código morto**. Com as flags atuais ligadas (`tutorPedagogy: true`, `tutorOfflineDrill: true` em `curriculumFlags.ts:43–44`) o caminho padrão é o honesto (offline drill), mas `aiTutorEngine.ts:888` ainda chama `buildLegacyTutorFallbackTurn` quando o drill offline está desligado — comportamento de **rollback controlado por flag** documentado em `curriculumFlags.ts:77`, não o caminho de produção. A afirmação "sem banco canned simulando conversa" vale **para a configuração vigente**, e deve ser re-verificada se flags mudarem (IA-02).

## 2. Inventário

| Componente | Caminho real verificado | Evidência | Papel |
|---|---|---|---|
| UI do Tutor | `src/components/AITutor.tsx` | **909 linhas** recontadas localmente (pacote de evidência dizia 861 — ver IA-09) | Orquestração da conversa |
| Subcomponentes | `src/components/tutor/TutorOfflineBanner.tsx`, `TutorOfflineDrillCard.tsx`, `TutorMissionsBar.tsx`, `TutorMemoryDrawer.tsx`, `TutorHeaderBar.tsx`, `TutorComposer.tsx`, `TutorChatMessages.tsx`, `tutorHelpers.ts`, `ScenarioPicker.tsx`, `VoiceCallOverlay.tsx` | Glob confirmado (10 arquivos) | Banner offline, missões, memória, composer, mensagens |
| Engine | `src/utils/aiTutorEngine.ts` | Import do fallback em `:26`; caminho offline/legado em `:880–888`; pedagogy em `:890+` | Turno, análise local, dispatch online/offline |
| Prompt contextual | `src/utils/tutor/tutorPromptBuilder.ts` | Inclui idioma/nível/cenário/`canDoPt`/vocab/gramática/ modelo do aluno/schema (AGENTS §11.9) | Monta prompt — nunca roleplay genérico |
| Rubrica de missão | `src/utils/tutor/tutorMissionRubric.ts` | `speechAct` + slots + `minWords`/`mustAskQuestion`; `evaluateScenarioMissions` é só wrapper de `legacyGoalToRubric` | Conclusão de missão sem keyword única |
| Scoring/memória | `tutorSessionScoring.ts`, `tutorMemory.ts` | Presentes em `src/utils/tutor/` | Nota de sessão sob evidência; memória do aluno |
| Offline honesto | `src/utils/tutor/tutorOfflineDrill.ts` + banner/drill-card | Determinístico, da unidade atual; sem IA fingida | Fallback F9 explícito |
| Fallback legado (rollback) | `src/utils/tutor/legacyTutorFallback.ts` (`buildLegacyTutorFallbackTurn`) | Chamado em `aiTutorEngine.ts:888` **somente** se `tutorOfflineDrill` desligado; flags vigentes `true` em `curriculumFlags.ts:43–44,80` | Rollback controlado, não caminho padrão |
| Banco de erros LGPD | `src/utils/mistakeBank.ts` — `clipLgpdSnippet:76`, `addConfirmedTutorMistake:87`, clips em `:110–113` | Trunca prompt/resposta/esperada/explicação; chamado via `useLearningFlow.ts:738` | Persiste só erro confirmado, sem conversa inteira |
| Cenários por idioma | `src/data/tutorScenarios*.ts` (glob: 21 arquivos incl. variantes V4) + `tutorScenariosV9`/`tutorV9_<lang>.ts` ×17 | Glob confirmado | Missões/personas por língua |
| Worker/quotas | Rota `/api/gemini-tutor` via proxy token; `cloudflare-worker/lib/quotas.js`; inventário em `worker.js:328` | Rate-limit + cota diária R2 + `/api/admin/quotas` | Proteção de custo/chave (zero segredo no cliente) |
| Testes do Tutor | `tutorPromptBuilder`, `tutorMissionRubric`, `tutorSessionScoring`, `tutorPersistenceLgpd`, `tutorOfflineDrill`, `tutorHumanSimulation`, `tutorHumanSimulation17Langs`, `aiTutorStreaming`, `aiTutorAuthRetry`, `tutorLegacyCharacterization` | Presentes em `src/utils/__tests__/` | Lógica/prompt/lgpd/offline — qualidade do modelo: ver §3 |

Matriz de qualidade **critério → implementação → evidência → status**:

| Critério | Implementação | Evidência verificável | Status |
|---|---|---|---|
| Prompt sempre contextual | `tutorPromptBuilder` (idioma→schema) | Código + `tutorPromptBuilder.test.ts`; exigência §11.9 | Confirmado (construção) |
| Resposta no idioma-alvo por nível | Instrução no prompt + imersão F6 | Detector/testes de imersão; **resposta real do modelo não observada** | Indício — depende de prompt+modelo (IA-05) |
| Missão sem keyword única | `tutorMissionRubric` (speechAct/slots) | Negativo real: `"Não quero pedir a conta agora."` não conclui (`tutorMissionRubric.test.ts:35`) | Confirmado |
| Correção ≤1 erro/turno c/ tag | Prompt + análise local (`classifyError`, `aiTutorEngine.ts:891`) | Testes de scoring/taxonomia | Confirmado (lógica); qualidade da correção real Não validado |
| Offline sem fingir IA | `tutorOfflineDrill` + `TutorOfflineBanner` (flags `:43–44` true) | `aiTutorEngine.ts:880–887`; `tutorOfflineDrill.test.ts` | Confirmado na config vigente (IA-02) |
| Erro persistido sem PII/segredo | `addConfirmedTutorMistake`/`clipLgpdSnippet` (`mistakeBank.ts:76,87`) | `tutorPersistenceLgpd.test.ts`; `unknown`/não-confirmado não grava | Confirmado (corte); remoção total de PII Indício (IA-04) |
| Latência/custo por turno | Quotas + timeouts no Worker/cliente | `quotas.js`, `/api/admin/quotas`; **nenhuma medição com provedor aqui** | Não validado |
| Prompt-injection | Nenhum corpus adversarial executado | Ausência registrada explicitamente | Não validado |
| Naturalidade/coerência CEFR | Prompt + cenários ×17 idiomas | Simulações `tutorHumanSimulation*` (lógica); revisão nativa pendente (doc 08) | Não validado em ambiente real |

### 2.1 Fluxo de um turno do Tutor (reconstrução por inspeção)

- Entrada do aluno chega a `AITutor.tsx` (909 linhas recontadas; ver IA-09).
- `aiTutorEngine.ts` recebe idioma, nível, cenário e contexto pedagógico da unidade.
- Com pedagogy ativa (`:890`), o engine classifica o erro localmente (`classifyError`, `:891–896`).
- Palavras-alvo usadas vs. perdidas são calculadas contra `tutorContext.unit.targetWords` (`:897–904`).
- O prompt final é montado por `tutorPromptBuilder` com modelo do aluno (fracas + erros tagueados).
- A chamada vai ao Worker (`/api/gemini-tutor`, proxy com token; chave nunca no cliente).
- Resposta é parseada contra o schema esperado; falha de parse degrada para caminho local honesto.
- Sem rede/provedor: se `tutorOfflineDrill` está ligado (`curriculumFlags.ts:44,80`), entra o drill determinístico + banner.
- Se o drill estiver desligado (rollback), entra `buildLegacyTutorFallbackTurn` (`aiTutorEngine.ts:888`) — ver IA-02.
- Erro confirmado do aluno é persistido via `addConfirmedTutorMistake` (`useLearningFlow.ts:738`) com clipping LGPD.
- Scoring de sessão (`tutorSessionScoring`) e rubrica de missão alimentam progresso/missões, sem autoaprovação.
- Telemetria/quota: consumo passa por `lib/quotas.js` (rate-limit/min + cota diária R2 + `/api/admin/quotas`).

### 2.2 Testes do Tutor — o que cada um realmente prova

- `tutorPromptBuilder.test.ts` — prova a **construção** do prompt contextual (não a resposta do modelo).
- `tutorMissionRubric.test.ts` — prova rubrica com negativos (negação não conclui missão).
- `tutorSessionScoring.test.ts` — prova scoring sob evidência (sem `score=100` por padrão).
- `tutorPersistenceLgpd.test.ts` — prova clipping e não-duplicação no `mistakeBank`.
- `tutorOfflineDrill.test.ts` — prova drill determinístico e banner honesto no modo offline.
- `tutorHumanSimulation.test.ts` — simulação de aluno (lógica) em cenários compostos.
- `tutorHumanSimulation17Langs.test.ts` — mesma simulação varrendo os 17 idiomas.
- `aiTutorStreaming.test.ts` — streaming/resposta parcial da camada cliente↔Worker.
- `aiTutorAuthRetry.test.ts` — retry de autenticação sem vazar segredo nem duplicar turno.
- `tutorLegacyCharacterization.test.ts` — caracteriza o comportamento do caminho legado (rollback).
- `f8HotfixAndIntegration.test.ts` (H09) — erro confirmado não duplica; `unknown`/não confirmado não grava.
- Lacuna comum a todos: nenhum executa o modelo real nem corpus adversarial (IA-06/IA-07).

### 2.3 Cenários e missões por idioma

- Glob confirma 21 arquivos `src/data/tutorScenarios*.ts` (inclui variantes `*V4` legadas de en/es/fr/de/it/ja/ru/zh).
- Série V9: `tutorScenariosV9` / `tutorV9_<lang>.ts` × 17 idiomas (camada vigente).
- Cenários carregam persona, objetivo comunicativo e `canDoPt` consumidos pelo prompt builder.
- Missões derivam da rubrica (`legacyGoalToRubric`); `evaluateScenarioMissions` é apenas wrapper compatível.
- Slots de missão exigem ato de fala (`speechAct`) + vocabulário-alvo, não palavra-chave isolada.
- Caso negativo canônico: "Não quero pedir a conta agora." não satisfaz "pedir a conta" (`tutorMissionRubric.test.ts:35`).
- Known pitfalls L1→alvo permanecem como regras de erro (§11.11) e alimentam o contexto do prompt.
- Taxonomia: `tense, article, preposition, word_order, agreement, register, vocabulary, spelling, pronunciation, unknown`.
- Reincidência agregada por tag (`getRecurringErrorTags`) volta ao prompt nas sessões seguintes.
- Naturalidade fina por idioma depende de revisão nativa (doc 08) — hoje `REVISÃO_HUMANA_PENDENTE` onde aplicável.

## 3. Achados

| ID | Achado | Evidência | Status | Sev. | Impacto | Recomendação |
|---|---|---|---|---|---|---|
| IA-01 | Prompt contextual obrigatório implementado e testado | `tutorPromptBuilder.ts`; teste dedicado; §11.9 | Confirmado (positivo) | P3 | Tutor não vira chat genérico desvinculado da unidade | Qualquer novo campo de contexto entra pelo builder único (G2), nunca por prompt ad-hoc |
| IA-02 | Fallback canned legado ainda alcançável **por flag** (rollback), não é caminho padrão | `aiTutorEngine.ts:26,888` chama `buildLegacyTutorFallbackTurn` quando `offlineMode=false`; `curriculumFlags.ts:43–44` vigentes `true`, `:77` documenta rollback | Confirmado | P2 | Se flag de drill for desligada, volta banco canned que simula conversa — viola espírito F9 sem violar código atual | Manter `tutorOfflineDrill=true` como invariante de produção; teste que falha se flags de produção divergirem do esperado; tratar remoção do legado como entrega separada autorizada |
| IA-03 | Rubrica com negativos impede conclusão por keyword/negação | `tutorMissionRubric.test.ts:35` ("Não quero pedir a conta agora."); wrapper legado subordinado | Confirmado (positivo) | P3 | Missão exige ato de fala real, não palavra solta | Todo cenário novo entra com caso negativo correspondente |
| IA-04 | Clipping LGPD limita tamanho, mas truncar ≠ provar ausência de PII | `mistakeBank.ts:76,87,110–113`; só `confirmed` grava | Indício | P2 | Nome/e-mail curtos dentro do snippet ainda podem persistir | Revisão do conteúdo permitido (AGENTS G4/F8.4); validação PII automática segue `PENDÊNCIA_DE_AUTOMAÇÃO` até existir |
| IA-05 | Coerência nível↔resposta (idioma-alvo, complexidade CEFR) depende de prompt+modelo, não só de código | Construção do prompt confirmada; resposta do modelo não observada | Indício | P2 | Modelo pode responder fora do nível/idioma apesar do prompt correto | Avaliar em stage com rubrica de saída (idioma detectado, nº de erros/turno, tags) antes de afirmar qualidade |
| IA-06 | Qualidade de correção, naturalidade e latência com provedor real não medidas | Testes usam lógica/mocks; nenhum run com dados reais nesta auditoria | Não validado | P2 | "Funciona" ≠ "corrige bem"; custo/latência por sessão desconhecidos | Ensaio em stage: N sessões sintéticas roteirizadas, métricas de latência/erro-tag/custo, sem PII |
| IA-07 | Resistência a prompt-injection não testada | Nenhum corpus adversarial localizado/executado | Não validado | P1* | *Severidade pelo risco potencial: vazamento de prompt/segredo ou persona quebrada. Chave fora do cliente mitiga, não elimina | Corpus adversarial em stage (extração de system prompt, troca de persona, pedido de segredo) com critérios de rejeição explícitos |
| IA-08 | Quotas/rate-limit protegem custo no desenho; custo real por aluno não evidenciado | `lib/quotas.js`, `/api/admin/quotas`, rota via proxy | Confirmado (mecanismo) / Não validado (medição) | P3 | Mecanismo existe; economia real por sessão segue desconhecida | Publicar custo medido no ensaio IA-06; alertas em `AdminPanel` já previstos pela arquitetura |
| IA-09 | Divergência de contagem: `AITutor.tsx` 909 linhas locais vs. 861 do pacote de evidência | `(Get-Content src/components/AITutor.tsx).Count = 909` | Confirmado | P4 | Sem impacto funcional; indica drift de medição entre entregas | Declarar método nas próximas evidências (como QA-08) |

## 4. Plano de evolução

| Fase | O quê / por quê | Resultado | Dependências | Risco | Aceite | Validação futura |
|---|---|---|---|---|---|---|
| T1 — Stage sintético | Conta de stage + roteiros × idiomas/níveis, dados inventados (zero PII) | Primeiras métricas reais de qualidade/latência/custo | Autorização + chave de stage fora do cliente | Baixo | Relatório com idioma-da-resposta, tags/turno, latência p50/p95, custo/sessão | Execução + relatório versionado |
| T2 — Adversarial | Corpus de prompt-injection com critérios de rejeição | IA-07 sai de Não validado | T1 | Baixo | Nenhum vazamento de prompt/segredo; persona mantida nos casos previstos | Corpus + resultados por caso |
| T3 — Trava de flag | Teste de invariante: drill offline ligado em produção; alerta se legado for alcançado | IA-02 vira regressão detectável | Nenhuma | Baixo | CI falha se flags de produção mudarem sem autorização | `curriculumFlags` suíte + CI |
| T4 — LGPD hardening | Revisão de campos do mistakeBank + validação anti-PII ao gravar | IA-04 Indício → Confirmado | Revisão F8.4/G4 | Médio | Teste grava snippet com PII sintética e prova redação/rejeição | `tutorPersistenceLgpd` ampliado |
| T5 — Revisão linguística | Avaliação humana qualificada de amostras por idioma/nível (doc 08) | Naturalidade deixa de ser inferida | Revisores disponíveis | Baixo | Parecer por idioma registrado; `REVISÃO_HUMANA_PENDENTE` só onde faltar | Ata de revisão + correções verificadas |

## 5. Pendências de validação

- **Implementado:** prompt contextual, rubrica, scoring, offline honesto (config vigente), clipping LGPD, cenários ×17, quotas no Worker (inspeção direta).
- **Testado automaticamente (registrado):** suítes do Tutor verdes na entrega v24.7.0 (710 testes; CI success).
- **Testado manualmente:** não declarado nesta auditoria.
- **Validado em ambiente real:** **Não validado** — qualidade/naturalidade/latência/custo com provedor (IA-06), prompt-injection (IA-07), coerência observada nível↔resposta (IA-05).
- **Não verificado:** custo real por aluno/sessão (IA-08, medição); remoção completa de PII por truncamento (IA-04, Indício).
- **Bloqueado/pendente:** T1/T2/T5 exigem stage, corpus e revisores — fora do escopo somente-leitura desta auditoria; flags de pedagogia/offline são config crítica e só mudam com autorização específica (AGENTS, autonomia responsável §4).

### 5.1 Detalhamento por pendência

- IA-02 (flag/legado): desbloqueio = teste de invariante das flags de produção (T3); remoção do legado exige entrega própria.
- IA-04 (LGPD): desbloqueio = revisão F8.4/G4 + teste anti-PII ao gravar (T4); truncamento sozinho não basta.
- IA-05 (coerência nível↔resposta): desbloqueio = ensaio T1 medindo idioma/complexidade das respostas reais.
- IA-06 (qualidade/latência/custo): desbloqueio = stage com roteiros sintéticos e métricas p50/p95 (T1).
- IA-07 (prompt-injection): desbloqueio = corpus adversarial com critérios de rejeição (T2), severidade potencial P1.
- IA-08 (custo real): desbloqueio = custo/sessão medido em T1, confrontado com cotas de `lib/quotas.js`.
- IA-09 (contagem): encerrado nesta auditoria como divergência de método; padronizar nas próximas evidências.
- IA-01/IA-03 (positivos): manutenção = prompt só pelo builder único; cenário novo sempre com caso negativo.
- Nenhuma chamada a provedor real foi feita aqui; nenhum dado de usuário foi enviado.
- Re-auditoria recomendada após T1–T3, separando o que é lógica testada do que é comportamento observado do modelo.

## 6. Referências cruzadas

- Currículo, F8/F9 Tutor e taxonomia de erros: [`./06-PLANO-REESTRUTURACAO-CURRICULAR.md`](./06-PLANO-REESTRUTURACAO-CURRICULAR.md)
- UI do Tutor, mobile e acessibilidade: [`./09-PLANO-MESTRE-REFORMULACAO-UI-UX.md`](./09-PLANO-MESTRE-REFORMULACAO-UI-UX.md)
- Voz/TTS/STT do Tutor: [`./10-AUDITORIA-MESTRE-AUDIO-TTS-VOZES.md`](./10-AUDITORIA-MESTRE-AUDIO-TTS-VOZES.md)
- Auditorias irmãs (documentos 11–22 desta série) e síntese final: [`./23-RELATORIO-MESTRE-SAUDE-PLATAFORMA.md`](./23-RELATORIO-MESTRE-SAUDE-PLATAFORMA.md)
- Complementos diretos: [`./14-AUDITORIA-QA-TESTES-CONFIABILIDADE.md`](./14-AUDITORIA-QA-TESTES-CONFIABILIDADE.md) · [`./15-AUDITORIA-DADOS-PERSISTENCIA-SINCRONIZACAO.md`](./15-AUDITORIA-DADOS-PERSISTENCIA-SINCRONIZACAO.md)
- Nota de escopo: flags pedagógicas do Tutor são configuração crítica; esta auditoria apenas as observa (`true` vigentes), nunca as altera.
