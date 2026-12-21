<!-- @file docs/AUDITORIA-ENGAJAMENTO-RETENCAO.md — Auditoria independente read-only de Engajamento, Onboarding e Retenção do FluentBridge Academy (v25.0.0 / Worker v22.8.0 / commit b4dc659). -->

# Auditoria J — Engajamento, Onboarding e Retenção

## 1. Data e Identificação
- **Data da auditoria:** `2026-12-20`
- **Documento:** `docs/AUDITORIA-ENGAJAMENTO-RETENCAO.md`
- **Área:** Primeira Experiência, Onboarding, Motivação, Gamificação, Retenção e Métricas de Produto (Auditoria J)
- **Modo de execução:** Read-only (nenhuma alteração de código; zero métricas comportamentais inventadas)

## 2. Branch, Commit e Versão Examinados
- **Branch:** `main`
- **Commit:** `b4dc65923f1c0280fbaecceaf9ea40f322a3ecbe`
- **Versão do App:** `v25.0.0` (`package.json`)
- **Versão do Cloudflare Worker:** `v22.8.0` (`cloudflare-worker/`)

## 3. Escopo
`AppDownloadGateway`, `AuthScreen.tsx`, `Onboarding60sModal.tsx`, `GoalOnboardingModal.tsx`, `LearningPath.tsx`, `Progress360Dashboard.tsx`, `BadgesShowcaseModal.tsx`, `WeeklyRetrospectiveModal.tsx`, `CommunityHub.tsx`, `streakEngine.ts`, `badgesEngine.ts`, `retrospectiveEngine.ts`, `communityEngine.ts`, `notifications.ts`, `productAnalytics.ts`, `Sidebar.tsx` e `MobileBottomNav.tsx`.

## 4. Metodologia
Inspeção estática do funil Dia-0 (Landing → Auth → Onboarding → 1ª Lição), da hierarquia de ações na Trilha, das fórmulas de XP/badges/métricas/ofensiva e da fiação real de analítica/lembretes. Complementado com inspeção Playwright headless isolada em `localhost:4173`.

## 5. Resumo Executivo
O FluentBridge oferece um vasto repertório de mecânicas de engajamento (ofensiva, freezes por mérito, missões diárias, ligas, medalhas, retrospectiva, Pomodoro, revisão expressa, push VAPID). **Contudo, o funil de entrada e a relação gamificação × aprendizagem real sofrem problemas estruturais:**
- **Alta fricção no Dia-0 (`ENG-NEW-01`, P1):** muro de download antes do login na Web, zero lição demo, cadastro exigindo código de turma por padrão e `Onboarding60sModal` **nunca abre automaticamente**.
- **Sobrecarga de escolhas (`ENG-NEW-02`, P1):** `6+` sinais concorrentes de "próxima ação" e **2 planos semanais distintos** exibidos em sequência na Trilha.
- **Métricas infladas/fictícias e farm trivial de XP (`ENG-NEW-03`, P2):** medalha Ouro **"Poliglota 3+" desbloqueada com `0` XP**; WPM de fala exibindo **`101 wpm`** para iniciante sem nenhum áudio gravado; retenção **`90%`** com 0 cards; `+6 XP` por erro e ≥50 XP mesmo com `0%` de acerto.
- **Analítica 90% desconectada, lembrete Web inativo e bugs de ofensiva (`ENG-NEW-04`, P2):** zero dados reais de DAU/D1/D7/D30 existem hoje.

**Contagem de achados desta área:** `0` P0 · `2` P1 · `2` P2 · `0` P3 (`4` achados `CONFIRMADO`).

## 6. Inventário
- **Mecânicas implementadas:** Streaks + Freezes por mérito (`MAX_STREAK_FREEZES = 3`), Daily Quests, XP, 7 Ligas Semanais, Liga Nacional, 12 Badges (PNG), Retrospectiva Semanal, Pomodoro, Express Review, Micro-Lesson, Retention Alerts, Web Push VAPID.
- **Dados comportamentais reais disponíveis:** **NENHUM** (zero coortes reais coletadas ou exportadas).

## 7. Resultados e 8. Evidências

### `ENG-NEW-01` — Alta fricção no Dia-0: muro de download, zero demo, código de turma padrão e `Onboarding60sModal` escondido
- **Área:** Onboarding / Ativação
- **Descrição:** O usuário Web precisa atravessar 4+ barreiras antes da primeira lição e o onboarding guiado nunca inicia sozinho.
- **Evidência / Arquivo e linha:** `src/App.tsx:148-151, 551-571` (`AppDownloadGateway` em `mode="landing"`); `src/components/AuthScreen.tsx:100-103, 796-875` (`studentLinkMode = 'class'` padrão; checkbox obrigatório `confirmNoTeacher` com copy antiga *"2.400 unidades nos 16 idiomas"* na linha `864` vs *"17 idiomas"* na linha `396`); `src/App.tsx:159-161, 896-918` (`!currentUser.onboarding60sCompleted` nunca é verificado; botão enterrado em `LearningPath.tsx:611-618`).
- **Método de validação:** Inspeção estática + fluxo real Playwright em `localhost:4173`.
- **Resultado observado:** Sem modo "Experimentar 1 lição" e concluir `Onboarding60sModal` não filtra `pathFilterLevel` nem abre a primeira lição.
- **Impacto:** Alto risco de abandono no primeiro acesso antes mesmo de experimentar uma lição.
- **Severidade:** **P1** | **Confiança / Classificação:** **CONFIRMADO**
- **Recomendação:** Substituir gateway bloqueante Web por banner dispensável, oferecer 1 lição demo, facilitar cadastro independente, abrir `Onboarding60sModal` uma vez pós-cadastro levando direto à lição/nivelamento e corrigir copy antiga `2.400/16`.
- **Critério de aceitação futuro:** Novo visitante Web chega à primeira lição interativa em `≤ 2` telas pós-auth.

### `ENG-NEW-02` — Dispersão de navegação, excesso de escolhas e `6+` CTAs concorrentes na Trilha
- **Área:** Arquitetura da Informação / Clareza de Próxima Ação
- **Descrição:** Alunos veem múltiplos hubs expandidos e 6 recomendações simultâneas que podem apontar para ações diferentes.
- **Evidência / Arquivo e linha:** `src/components/Sidebar.tsx:175-268` + `SidebarNavItems.tsx:25-46` (no Playwright desktop `aside` = `924px > 900px` com todos os hubs abertos); `LearningPath.tsx:558, 568-600, 623, 641` (`ContinueLearningCard` duplicando o Hero CTA, `Grafo Adaptativo` apontando outra unidade, **2 cards de Plano Semanal diferentes** em sequência: `WeeklyStudyPlanCard` + `goal-weekly-summary-card`, mais `TrailQuickActionsBar`, `retention-alerts-card` e `LearningPathSidePanels`); metas diárias repetidas em 4 lugares diferentes.
- **Método de validação:** Inspeção estática + medição Playwright (`learn-desktop-1440` e `learn-mobile-390`).
- **Resultado observado:** Sobrecarga cognitiva e dúvida sobre o que estudar agora.
- **Impacto:** Fadiga de decisão e menor taxa de início de sessão.
- **Severidade:** **P1** | **Confiança / Classificação:** **CONFIRMADO**
- **Recomendação:** Unificar em **1 card "Próxima Melhor Ação"**, fundir os dois planos semanais, recolher hubs secundários por padrão para iniciantes e centralizar configuração de meta.
- **Critério de aceitação futuro:** Apenas 1 CTA primário e 1 plano semanal visíveis na Trilha.

### `ENG-NEW-03` — KPIs fictícios/inflados, badge Ouro no Dia-0, bots no ranking e farm trivial de XP
- **Área:** Integridade de Gamificação vs. Aprendizagem
- **Descrição:** Diversas métricas e conquistas premiam mera abertura de tela ou valores sintéticos em vez de aprendizagem real.
- **Evidência / Arquivo e linha:**
  - `src/utils/badgesEngine.ts:56-63` + `useAuthSession.ts:61-68,282,445`: `dialectByLanguage` pré-popula 17 idiomas → desbloqueia **Ouro "Poliglota 3+" com 0 XP**!
  - `badgesEngine.ts:51-54`: `vocab_100` conta palavras apenas vistas em `vocab_intro`.
  - `src/components/student/Progress360Dashboard.tsx:36-60`: `Horas de Estudo` sintéticas; `WPM` mostra **`101 wpm`** com `0` gravações; `Retenção` mostra **`90%`** com `0` cards.
  - `src/utils/retrospectiveEngine.ts:62-66`: assume `dailyGoalMinutes` completo em todo dia da ofensiva.
  - `src/utils/communityEngine.ts:51-96`: injeta bots (`Camila Torres (Liga)`, etc.) e calcula ranking `#myRank` contra eles.
  - XP sem domínio: `+6 XP` por erro (`useLessonAdaptiveState.ts:132`), mín. `50 XP` com 0% acerto (`LessonPlayer.tsx:392`), `+25 XP` em `MicroLessonModal` com `0/4` (`line 74`), `+35 XP` em `ExpressReviewModal` com `0` cards (`line 100`), XP infinito no `MistakeNotebookView` (`useLearningFlow.ts:1022`).
- **Método de validação:** Inspeção estática das fórmulas.
- **Resultado observado:** Confusão direta entre gamificação superficial e competência linguística real.
- **Impacto:** Quebra de credibilidade pedagógica para alunos e professores.
- **Severidade:** **P2** | **Confiança / Classificação:** **CONFIRMADO**
- **Recomendação:** Contar idiomas com `xpByLanguage > 0` em `polyglot_3`, exibir `"—"` sem dados reais de WPM/retenção/horas, identificar bots claramente como benchmarks, e vincular XP a acertos reais e idempotentes.
- **Critério de aceitação futuro:** Novo usuário com 0 XP exibe `0` badges, `"—"` em WPM/retenção e `0,0h` estudadas.

### `ENG-NEW-04` — Analítica 90% desconectada, lembretes Web inativos (+ bug no toggle OFF) e lacunas de ofensiva
- **Área:** Retenção / Mensuração de Produto
- **Descrição:** Apenas `placement_completed` dispara telemetria; lembretes diários Web não agendam recorrência; desligar lembrete dispara notificação; simulados/micro-lições/revisão expressa não preservam ofensiva.
- **Evidência / Arquivo e linha:** `src/utils/productAnalytics.ts:72-160` (`exportAnonymizedCohortSummary` com `0` callers; `recordProductMetric` só em `PlacementTestModal.tsx:603,628`); `src/utils/notifications.ts:67-86`; `src/components/path/LearningPathFilters.tsx:246-251` (dispara notificação ao clicar OFF); `src/utils/streakEngine.ts:74` (freeze só atua se `diffDays === 2`, ignorando 2º/3º freeze); `src/App.tsx:886-890, 927-931` & `useLearningFlow.ts:1049-1087`.
- **Método de validação:** Inspeção estática.
- **Resultado observado:** Nenhuma visibilidade de funil/retenção real (DAU, D1/D7/D30, churn) e perda inesperada de ofensiva após provas/revisões longas.
- **Severidade:** **P2** | **Confiança / Classificação:** **CONFIRMADO**
- **Recomendação:** Instrumentar todos os 6 eventos de `productAnalytics`, corrigir guarda `!currentUser.reminderEnabled`, criar Cron Web Push diário opcional, chamar `recordStudyActivity` em MockExam/Micro-Lesson/Express e suportar `missedDays <= currentFreezes`.
- **Critério de aceitação futuro:** Todos os 6 eventos disparam em runtime; simulado/revisão expressa mantêm ofensiva; miss de 2 dias com 2 freezes preserva streak.

## 9. Resumo por Severidade
- **P0 (0).** · **P1 (2):** `ENG-NEW-01`, `ENG-NEW-02`. · **P2 (2):** `ENG-NEW-03`, `ENG-NEW-04`. · **P3 (0).**

## 10. Pontos Positivos
Mobile Bottom Nav enxuta (4 hábitos + "Mais"), Streak Freeze por mérito (não pay-to-win) e infraestrutura completa de Web Push VAPID pronta para receber gatilhos reais.

## 11. Riscos
Abandono no Dia-0 antes da 1ª lição e perda de confiança devido a medalhas/KPIs fictícios e ofensivas quebradas injustamente.

## 12. Recomendações Prioritárias
Remover barreira pré-auth Web e ativar `Onboarding60sModal` (`ENG-NEW-01`), simplificar a Trilha para 1 CTA principal (`ENG-NEW-02`), eliminar KPIs fictícios/XP por erro (`ENG-NEW-03`) e ligar telemetria/streaks (`ENG-NEW-04`).

## 13. Critérios de Aceitação
Detalhados em `ENG-NEW-01`..`ENG-NEW-04`.

## 14. Pendências
Agregação remota de coortes sem PII (`ENG-02`) e medição real de opt-in/conversão de Web Push (`ENG-06`).

## 15. Limitações (Honestidade `§G7`)
**Não existem métricas comportamentais reais** (DAU, D1/D7/D30, churn, tempo médio de sessão). Nenhuma estimativa foi inventada nesta auditoria.
