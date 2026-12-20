<!-- @file docs/20-AUDITORIA-ENGAJAMENTO-RETENCAO.md — Auditoria de engajamento, onboarding e retenção do FluentBridge Academy (somente leitura, evidências verificadas no código) -->

# 20 — Auditoria de Engajamento, Onboarding e Retenção

> **Identificação:** Data 2026-12-16 · Base `v24.7.0` (commit `37d5174`, branch `main`) · CI runs `49725711047` e `49725720966` com sucesso ·
> **Escopo:** mecanismos de engajamento (XP, ofensiva/streak, missões diárias, plano semanal, medalhas/badges, notificações de revisão e push), onboarding (placement CAT, onboarding de 60s, meta diária) e retenção (alertas SM-2, revisão espaçada, Pomodoro) ·
> **Metodologia:** auditoria somente leitura — greps e leitura de código, sem executar a aplicação com usuários reais e sem acesso a dados de comportamento ·
> **Limitações:** **não há dados reais de comportamento nesta auditoria** (nenhum número de DAU/MAU, retenção D1/D7/D30, churn ou conversão existe na evidência do repositório); impacto sobre retenção real = **Não validado**; hipóteses estão rotuladas como tal.

## 1. Resumo executivo

O FluentBridge Academy possui uma camada de engajamento **extensa e presente no código**: XP com concessão idempotente em checkpoints (sem farmar em refazer), ofensiva (`streakDays` + freeze), missões diárias persistidas, plano semanal adaptativo, medalhas com vitrine e cartão compartilhável, alertas de revisão SM-2 alimentados pelo contador canônico de vocabulário devido, infraestrutura completa de Web Push (tabela `web_push_subscriptions` com RLS + rotas `/api/push/*` com VAPID) e um onboarding em duas camadas (placement CAT opt-in de 15 questões + modal de 60 segundos com meta diária).

O que esta auditoria **não** pode afirmar é eficácia: sem instrumentação analítica de produto verificável (eventos de funil, coortes, retenção) e sem qualquer dado comportamental real na evidência, toda afirmação do tipo "este mecanismo retém alunos" permanece **Não validado**. Existe telemetria técnica (erros `/api/telemetry`, Web Vitals RUM `/api/rum`), mas ela mede saúde técnica, não comportamento de aprendizagem. A principal recomendação é instrumentar eventos comportamentais mínimos e agregar (com anonimização/LGPD) antes de investir em novas mecânicas de gamificação.

Achados-chave: mecanismos existem e são íntegros (ENG-01), mas eficácia de retenção é Não validado (ENG-02); a instrumentação comportamental é a lacuna central (ENG-03); o onboarding por placement com opção explícita de pular domínio já dominado é um ponto forte verificável (ENG-04).

### 1.1 Premissas e leitura dos resultados

- Esta auditoria distingue três coisas que frequentemente se confundem:
  - **existência** de um mecanismo no código (verificável por grep/leitura);
  - **integridade** desse mecanismo (idempotência, persistência, merge sem perda);
  - **eficácia** comportamental (retenção, retorno, conclusão) — que exige dados de uso.
- Somente as duas primeiras dimensões são afirmáveis aqui.
- A terceira dimensão inteira está marcada como **Não validado**.
- Consequência prática: este documento **não** recomenda remover nem ampliar
  mecânica alguma com base em "impacto em retenção", porque esse impacto
  não foi medido por ninguém nesta auditoria.
- O que se recomenda é instrumentar antes de decidir (ENG-03, fase E0/E1).

### 1.2 O que foi verificado positivamente

- XP de checkpoint é idempotente por construção e por teste:
  refazer o mesmo checkpoint não concede o bônus novamente.
- A ofensiva (`streakDays`) sobrevive a merge entre dispositivos
  via `Math.max` local/remoto, sem rebaixar o maior valor.
- O freeze de ofensiva existe como campo persistido (`streakFreezes`),
  consumido no fluxo de conclusão de lição.
- Missões diárias têm persistência própria (`daily_quests` no Supabase
  e `dailyQuests` no estado do usuário), não são apenas artefato de UI.
- O plano semanal é gerado por motor dedicado (`weeklyPlanEngine.ts`)
  e exibido por card com toggle (`WeeklyStudyPlanCard.tsx`).
- As medalhas têm motor (`badgesEngine.ts`), vitrine
  (`BadgesShowcaseModal.tsx`) e casa de testes própria
  (`badgesAndWeeklyPlan.test.ts`).
- O contador de revisão devida foi corrigido na fonte única
  (`dueVocabCountOverride`), eliminando a divergência histórica
  entre alerta, Sidebar e revisão expressa.
- O push web tem lastro completo: tabela dedicada com RLS,
  rotas com posse por usuário, `dedupeKey` e cliente no frontend.
- O placement é adaptativo (CAT), tem 15 questões declaradas em
  constante (`TOTAL_PLACEMENT_QUESTIONS`) e plano de pulo opt-in
  sem XP retroativo — desenho correto de onboarding para quem já sabe.
- O onboarding de 60 segundos grava `onboarding60sCompleted`
  e a meta diária (`dailyGoalMinutes`) é consumida na trilha.

### 1.3 O que deliberadamente não foi afirmado

- Nenhuma taxa de retenção, retorno ou conclusão é citada.
- Nenhuma mecânica é descrita como "funciona" ou "não funciona"
  em termos comportamentais.
- Ônus da prova fica com a fase E0/E1 do plano de evolução.
- Hipóteses estão nomeadas como hipóteses (ENG-07 e pares).

## 2. Inventário

| Mecanismo | Evidência (caminho verificado) | Estado |
|---|---|---|
| XP idempotente em checkpoint (sem farmar ao refazer) | `src/utils/curriculum/checkpointEngine.ts` (`applyCheckpointResult`, `awardXp`), `src/utils/__tests__/checkpointFlow.test.ts` | Presente |
| Ofensiva (streak) + freeze | `src/types/learning.ts` (`streakDays`, `streakFreezes`), `src/hooks/useLearningFlow.ts`, merge em `src/utils/cloudSync/stateMerge.ts` | Presente |
| Missões diárias (daily quests) | `daily_quests` em `supabase_schema.sql` e `src/utils/cloudSync.ts` (`dailyQuests`) | Presente (persistência) |
| Plano semanal adaptativo | `src/utils/weeklyPlanEngine.ts`, `src/components/path/WeeklyStudyPlanCard.tsx` | Presente |
| Medalhas/badges + vitrine | `src/utils/badgesEngine.ts`, `src/components/BadgesShowcaseModal.tsx` (lazy em `AppModalsLayer.tsx`), suíte `src/utils/__tests__/badgesAndWeeklyPlan.test.ts` | Presente |
| Alertas de retenção SM-2 | `src/utils/retentionNotifications.ts` (`dueVocabCountOverride`), consumido por trilha/filtros | Presente |
| Web Push (VAPID) | Tabela `web_push_subscriptions` (RLS) em `supabase_schema.sql`; `cloudflare-worker/routes/push.js` (`/api/push/vapid-public-key`, `/subscribe`, `/send`); cliente `src/utils/pushNotifications.ts` | Presente |
| Placement CAT (15 questões) | `src/utils/placementEngine.ts` (`TOTAL_PLACEMENT_QUESTIONS = 15`), `src/components/PlacementTestModal.tsx` | Presente |
| Pular domínio já dominado (opt-in, sem XP retroativo) | `computePlacementMasteryPlan` em `placementEngine.ts`; checkbox `placement-skip-mastered-checkbox` | Presente |
| Onboarding 60s (meta diária + idioma) | `src/components/Onboarding60sModal.tsx`, campo `onboarding60sCompleted` (`learning.ts`, `supabase_schema.sql`), acionado em `src/App.tsx` | Presente |
| Onboarding de meta (goal) | `src/components/GoalOnboardingModal.tsx` (lazy em `AppModalsLayer.tsx`) | Presente |
| Meta diária (`dailyGoalMinutes`) | `src/types/learning.ts`, `src/components/LearningPath.tsx`, `LearningPathHeader.tsx`, `Onboarding60sModal.tsx` | Presente |
| Modo Foco Pomodoro (recolhível ≤36px) | `src/components/PomodoroFocusWidget.tsx` | Presente |
| Estados vazios | `src/components/EmptyStateCard.tsx` (aplicado em `LiveClassroomView`, `CommunityHub` conforme docs correlatas) | Presente (cobertura por view = Não validado) |
| Telemetria técnica (erros + RUM) | `src/utils/observability.ts`, `/api/telemetry`, `/api/rum` em `cloudflare-worker/worker.js` | Presente (técnica, não comportamental) |
| Analítica comportamental de produto (DAU/retenção/funil/coortes) | Nenhuma fonte localizada no repositório nesta auditoria | **Não encontrado** |
| Tour guiado interativo (walkthrough da UI) | Nenhum componente de tour localizado; onboarding é por formulários (60s/meta/placement) | **Não encontrado** |

Nota de nomenclatura: o arquivo `badgesAndWeeklyPlan` existe como **suíte de testes** (`src/utils/__tests__/badgesAndWeeklyPlan.test.ts`); os motores são `badgesEngine.ts` e `weeklyPlanEngine.ts`.

## 3. Achados

| ID | Achado | Evidência | Status | Sev | Impacto | Recomendação |
|---|---|---|---|---|---|---|
| ENG-01 | Mecanismos de engajamento existem e são íntegros no código (XP idempotente, streak+freeze, quests, plano semanal, badges, push) | Inventário §2; `checkpointFlow.test.ts` prova não-farming em refazer | Confirmado (existência) | — | Base mecânica sólida; refazer checkpoint não farma XP | Manter invariantes; não adicionar mecânica sem instrumentar antes (ver ENG-03) |
| ENG-02 | Eficácia sobre retenção real (DAU, D1/D7/D30, churn) **não mensurável** com a evidência disponível | Nenhum dado comportamental no repo; sem acesso a analytics externo | **Não validado** | P2 | Não é possível priorizar investimento por impacto real | Instrumentar eventos comportamentais agregados (ENG-03) e medir por coorte antes de concluir eficácia |
| ENG-03 | Instrumentação existente é técnica (erros + Web Vitals), não comportamental de produto; nenhuma fonte de analytics de funil/retenção localizada | `/api/telemetry` + `/api/rum` + `observability.ts`; greps por analytics/gtag/posthog/mixpanel sem resultado em `src/` | Confirmado (técnica) / Indício (ausência comportamental) | P2 | Decisões de engajamento hoje são por intuição, não por evidência | Definir taxonomia mínima de eventos (login, lição iniciada/concluída, revisão SM-2, push enviado/convertido) com agregação/LGPD e painel por coorte |
| ENG-04 | Onboarding em duas camadas é ponto forte: placement CAT de 15 questões com pulo opt-in de domínio dominado (sem XP retroativo) + onboarding 60s com meta diária | `placementEngine.ts` (`computePlacementMasteryPlan`), `PlacementTestModal.tsx`, `Onboarding60sModal.tsx` | Confirmado | — (positivo) | Reduz fricção inicial e evita redundância para quem já sabe | Preservar o opt-in explícito; medir taxa de conclusão do onboarding (depende de ENG-03) |
| ENG-05 | Alertas de revisão usam contador canônico (`dueVocabCountOverride`), corrigindo divergência histórica de números | `retentionNotifications.ts`; correção registrada em `docs/09-PLANO-MESTRE-REFORMULACAO-UI-UX.md` (UX-03, `v24.0.1`) | Confirmado | P3 (resolvido) | Confiança nos números de revisão | Manter fonte única do contador; qualquer novo alerta deve reutilizá-la |
| ENG-06 | Web Push completo (VAPID, RLS, posse por usuário, `dedupeKey`), mas opt-in/disparo reais não verificáveis nesta auditoria | `routes/push.js`, `web_push_subscriptions`, `pushNotifications.ts` | Confirmado (infra) / Não validado (uso real) | P3 | Canal de retorno existe; alcance real desconhecido | Medir opt-in e conversão clique→sessão (LGPD/aggregado) antes de ampliar volume de envios |
| ENG-07 | Risco de gamificação superficial (mecânicas visíveis sem vínculo com aprendizagem mensurada) | XP/streak/badges presentes; nenhuma métrica de aprendizagem por mecânica na evidência | **Hipótese** | P3 | Possível otimizar para "jogar" em vez de aprender | Parear cada mecânica a uma métrica pedagógica (ex.: badges atrelados a mastery/checkpoint, não só a volume) |
| ENG-08 | Estados vazios existem como componente reutilizável, mas cobertura por view não foi auditada integralmente | `EmptyStateCard.tsx` existe e é citado em docs; aplicação view a view não mapeada | Indício | P3 | Views sem estado vazio podem parecer "quebradas" ao aluno novo | Mapear views sem `EmptyStateCard` e padronizar mensagens de próximo passo |
| ENG-09 | Não foi localizado tour guiado interativo da interface | Greps por onboarding/tour localizaram apenas formulários (60s, meta, placement) | Não encontrado | P3 | Curva de aprendizado da UI depende de descoberta própria | Avaliar tour curto e mensurável (conclusão + tempo até 1ª lição) somente após ENG-03 |

### 3.1 Notas detalhadas por achado

**ENG-01 (existência/integridade — Confirmado).**
A camada mecânica não é decorativa: persistência e idempotência
foram localizadas no código e em testes.
O risco principal não é funcional, e sim decisório:
investir mais em mecânica sem medir retorno.
Por isso a severidade é neutra e a ação é de governança (E0).

**ENG-02 (eficácia — Não validado, P2).**
Sem base comportamental, qualquer frase do tipo
"a ofensiva aumenta o retorno em D7" seria invenção.
Esta auditoria recusa essa frase explicitamente.
A pendência só se fecha com o plano E0+E1 executado
sobre usuários reais, com definições estáveis de coorte.

**ENG-03 (instrumentação — P2).**
Existe telemetria técnica madura (erros, RUM, correlação),
portanto o custo marginal de eventos de produto é baixo:
o cano já existe; falta a semântica de produto
(login, lição, revisão, checkpoint, push).
A taxonomia deve ser mínima, agregada e expurgável —
evento comportamental não precisa de PII para ser útil.

**ENG-04 (onboarding — positivo).**
O desenho placement+60s é mais forte que o onboarding
típico por formulário único: diagnostica nível,
respeita quem já domina (pulo opt-in sem XP retroativo)
e fixa meta diária desde o primeiro minuto.
O que falta é medir a conclusão dessas etapas.

**ENG-05 (contador canônico — resolvido).**
A correção do alerta SM-2 é evidência de que divergência
numérica corrói engajamento (aluno não confia no número).
Recomendação permanece: fonte única, sempre.

**ENG-06 (push — infra Confirmada, uso Não validado).**
O desenho de segurança do push (posse, `dedupeKey`, JWT)
está acima da média; o desconhecido é o funil real:
quantos instalam, quantos recebem, quantos voltam.
Sem esse funil, aumentar volume de envio é tiro no escuro
e risco de fadiga/notificação desligada.

**ENG-07 (gamificação superficial — Hipótese).**
Rotulada como hipótese porque não há dados para prová-la
nem para refutá-la. O teste barato é parear cada mecânica
a uma métrica pedagógica (mastery/checkpoint/revisão em dia)
e observar se o comportamento de estudo acompanha a mecânica
ou apenas a recompensa.

**ENG-08 (estados vazios — Indício, P3).**
O componente existe; a pergunta é de cobertura por view.
Views novas sem estado vazio são o caminho mais provável
de "parece quebrado" para o aluno no primeiro acesso.

**ENG-09 (tour guiado — Não encontrado, P3).**
Não se afirma ausência definitiva no produto rodado,
apenas que nenhum componente de tour foi localizado
nos greps desta auditoria. Se existir fora de `src/`,
a pendência deve ser corrigida com o caminho da evidência.

## 4. Plano de evolução

| Fase | Ação | Aceite / validação |
|---|---|---|
| E0 — Instrumentar (pré-requisito) | Taxonomia mínima de eventos comportamentais agregados e anonimizados (sessão, início/fim de lição, revisão devida realizada, checkpoint, opt-in push, clique oriundo de push), com retenção e expurgo conforme LGPD; reutilizar a infraestrutura de telemetria existente apenas onde fizer sentido | Eventos visíveis em painel agregado por coorte/semana; nenhum PII/secret em payload; teste negativo provando expurgo |
| E1 — Linha de base | Medir 4 semanas de linha de base: conclusão de onboarding, tempo até a 1ª lição concluída, retorno D1/D7, dias de ofensiva, revisões devidas concluídas | Relatório de baseline com N, definição de cada métrica e limitações; sem declarar causalidade |
| E2 — Experimentos pequenos | Um experimento por vez (ex.: lembrete push de revisão SM-2 vs. apenas alerta in-app), com grupo de comparação e janela fixa | Decisão por efeito medido (não por intuição); rollback = desligar o disparo |
| E3 — Parear mecânica à aprendizagem | Auditar cada badge/XP contra evidência pedagógica (mastery/checkpoint) e remover/ajustar recompensas puramente volumétricas | Tabela mecânica→métrica pedagógica aprovada; suítes existentes verdes |

## 5. Pendências de validação

- **Eficácia de retenção de cada mecanismo (XP, streak, quests, badges, push): Não validado** — requer dados comportamentais reais (ENG-02/ENG-03).
- **Taxa de conclusão do onboarding e do placement: Não validado** — métrica não localizada na evidência.
- **Opt-in real de push e conversão pós-clique: Não validado.**
- **Cobertura de estados vazios view a view: Não validado** (componente existe; mapeamento completo pendente).
- **Efeito do Pomodoro e da retrospectiva semanal no retorno: Não validado.**
- Nenhum número de DAU/MAU, retenção ou churn é afirmado neste documento porque nenhum existe na evidência verificada.
- **Conclusão do onboarding 60s e do placement (taxas): Não validado.**
  Os campos de estado existem (`onboarding60sCompleted`,
  `placementSkippedTopicIds`), mas nenhuma agregação foi localizada.
- **Tempo até a primeira lição concluída: Não validado.**
- **Efeito-causal de qualquer mecânica isolada: Não validado**
  e não deve ser inferido de correlação futura sem desenho de comparação.
- **Mapa view-a-view de `EmptyStateCard`: pendente** (não impeditivo isolado;
  impeditivo apenas para declarar paridade de primeira experiência).
- **Existência de tour guiado fora de `src/`: Não validado**
  (ausência localizada nos greps; não é prova de inexistência em runtime).

## 6. Referências cruzadas

- Currículo e pedagogia (base de mastery/checkpoints que alimenta o engajamento): [06 — Plano de Reestruturação Curricular](./06-PLANO-REESTRUTURACAO-CURRICULAR.md)
- UI/UX, densidade visual e correções UX-03/UX-15: [09 — Plano Mestre de Reformulação UI/UX](./09-PLANO-MESTRE-REFORMULACAO-UI-UX.md)
- Áudio/TTS (listening como parte da sessão): [10 — Auditoria Mestre de Áudio, TTS, Vozes e Sotaques](./10-AUDITORIA-MESTRE-AUDIO-TTS-VOZES.md)
- Auditorias irmãs: docs/11–19 (demais dimensões) e [22 — Acessibilidade](./22-AUDITORIA-ACESSIBILIDADE.md) · Infraestrutura e custos: [21 — Infraestrutura, Custos e Sustentabilidade](./21-AUDITORIA-INFRAESTRUTURA-CUSTOS.md)
- Documento mestre de auditorias: docs/23 (consolidação)
