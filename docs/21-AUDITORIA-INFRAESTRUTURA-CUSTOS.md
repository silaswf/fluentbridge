<!-- @file docs/21-AUDITORIA-INFRAESTRUTURA-CUSTOS.md — Auditoria de infraestrutura, custos e sustentabilidade do FluentBridge Academy (somente leitura) -->

# 21 — Auditoria de Infraestrutura, Custos e Sustentabilidade

> **Identificação:** Data 2026-12-16 · Base `v24.7.0` (commit `37d5174`, branch `main`) · CI runs `49725711047` e `49725720966` com sucesso ·
> **Escopo:** Cloudflare Pages + PWA, Cloudflare Worker e suas rotas, quotas persistentes e alertas, Supabase (Postgres/RLS/PITR), pipeline CI único e artefatos (Electron/Capacitor), observabilidade e pontos únicos de falha ·
> **Metodologia:** auditoria somente leitura — greps, leitura de código/configuração e registros de CI; sem acesso a painéis/faturas ·
> **Limitações:** **sem faturas nem dashboards de provedores nesta auditoria — nenhum custo em moeda é estimado ou inventado**; custo real por aluno = **Não validado**; contagens de tabelas/políticas divergem entre fontes (ver §2, nota).

## 1. Resumo executivo

A infraestrutura é enxuta e majoritariamente **serverless com tetos de segurança verificáveis no código**: frontend estático no Cloudflare Pages (PWA com precache de 160 entradas / 13.891,86 KiB), um único Cloudflare Worker com 27 arquivos `.js` (8.136 linhas na contagem do pacote de evidências), Supabase Postgres com RLS e rotas PITR, e um único workflow GitHub Actions que roda `secret-scan`, E2E, auditoria curricular e publica artefatos (`.exe` Windows, `.apk`/`.aab` Android) em releases do GitHub.

O modelo de proteção de custo é o ponto forte: todo endpoint pago/limitado tem **rate limit por minuto + cota diária persistente no R2** (`cloudflare-worker/lib/quotas.js`), expostos em `/api/admin/quotas` e no `AdminPanel`, com projeção mensal e alertas de 75%/90% para o Azure F0 (AUD-14, ver docs/10). Fallbacks em cascata (TTS em 4 tiers, STT com fallback, tutor com drill offline) reduzem indisponibilidade, mas não eliminam dependência de cotas de provedores.

A sustentabilidade financeira, porém, **não é validável** com esta evidência: o produto opera com `billingEnabled: false` (100% gratuito, dependente de limites de tiers gratuitos) e esta auditoria não teve acesso a faturas, uso real por provedor nem número de alunos. O documento lista os direcionadores de custo e os dados que faltam para uma projeção honesta, sem inventar estimativas.

### 1.1 Premissas e leitura dos resultados

- Esta auditoria separa três planos que não se substituem:
  - **arquitetura** (o que está montado e onde);
  - **teto de custo executável** (quotas/rate limits no código);
  - **custo real** (fatura, uso por provedor, custo por aluno).
- Os dois primeiros planos são afirmáveis por leitura de código.
- O terceiro está integralmente **Não validado**: não houve
  acesso a painel, fatura ou conta de provedor.
- Portanto, nenhum valor monetário aparece neste documento —
  nem como estimativa, nem como "ordem de grandeza".
- Direcionadores de custo são listados porque são fatos de
  arquitetura; preços e volumes são pendência (INF-04, fase I0).

### 1.2 O que foi verificado positivamente

- Cota diária persistente no R2 aplicada por endpoint pago:
  `stt`, `gemini`, `translate`, `youtube`, `moderate` em `worker.js`.
- `/api/admin/quotas` expõe consumo e é consumido pelo `AdminPanel`.
- A cascata de TTS tem isolamento de cache por tier:
  fallback de qualidade inferior não polui a chave do provedor neural.
- Streaming de mídia preserva Range `206` (necessário para Safari/iOS).
- Rotas administrativas exigem JWT + admin (401/403), inclusive
  `/api/telemetry`, `/api/rum` e `/api/admin/pitr/*`.
- O workflow de CI roda `secret-scan` como job bloqueante e
  publica artefatos somente em release.
- PITR tem rotas, logs dedicados e lifecycle de retenção no R2.
- `billingEnabled` é lido de env no Worker (`BILLING_ENABLED`),
  ou seja, a chave liga/desliga é operacional, não recompilação.

### 1.3 O que deliberadamente não foi afirmado

- Nenhum custo mensal, por aluno ou por requisição é citado.
- Nenhum provedor é declarado "barato" ou "caro".
- Nenhuma disponibilidade (SLA) é atribuída a Supabase/Cloudflare.
- Recuperação PITR não é descrita como comprovada —
  presença de rotas ≠ restore testado (INF-08).

## 2. Inventário

| Componente | Evidência (caminho verificado) | Estado |
|---|---|---|
| Cloudflare Pages (frontend+PWA) | Precache 160 entradas / 13.891,86 KiB (pacote de evidências); `vite.config.ts` com `manualChunks` e `sourcemap: 'hidden'` | Presente |
| Cloudflare Worker (27 `.js`, 8.136 linhas, v22.5.0*) | `cloudflare-worker/worker.js`, `routes/`, `lib/`; endpoints listados em `/api/health` (`worker.js:328`) | Presente |
| TTS `/api/tts` (cascata 4 tiers) | Gemini Tier 1 → Azure F0 Tier 2A → Google Translate Tier 3 → WebSpeech Tier 4; cache R2 `tts/v6` + Edge; fallback nunca gravado no cache neural | Presente |
| STT `/api/stt` | Deepgram (primário) + Workers AI Whisper (fallback); cota diária via `checkPersistentDailyQuota` (`worker.js:403`) | Presente |
| Tutor/Tradução/YouTube/News | `/api/gemini-tutor` (`worker.js:432`), `/api/translate` (`:457`), `/api/youtube-study` (`:482`), `/api/news`, `/api/moderate` (`:570`) — todos com cota diária | Presente |
| Mídia `/api/media/*` | R2 `fluentbridge-media`, streaming com Range `206` + `Accept-Ranges` (`routes/media.js`) | Presente |
| Billing `/api/billing/*` | Rotas existentes; ativação por env: `billingEnabled: env.BILLING_ENABLED === 'true'` (`worker.js:329`); padrão do produto = desligado | Presente, **desligado** |
| Google Meet / LTI / Push / Certificados | `/api/google-meet/*`, `/api/lti/*`, `/api/push/*`, `/api/certificates/*` em `worker.js:328` | Presente |
| Quotas persistentes + admin | `cloudflare-worker/lib/quotas.js` (contadores diários R2 + rate/min), `/api/admin/quotas` (`worker.js:611`), `AdminPanel`; projeção Azure F0 + alertas 75%/90% (AUD-14, docs/10) | Presente |
| Supabase (Postgres + RLS + PITR) | `supabase_schema.sql` (tabelas com RLS, `delete_my_account_data()`); rotas `/api/admin/pitr/*` e tabela `pitr_backup_logs`; `web_push_subscriptions` com RLS | Presente |
| CI único | `.github/workflows/build-android-apk.yml` (jobs `secret-scan`, `e2e-playwright`, `build-apk`, `curriculum-audit`, `build-windows` em tags) publicando assets em GitHub Release | Presente |
| Electron Windows / Capacitor Android | `.exe` (NSIS) e `.apk`/`.aab` construídos no CI | Presente |
| Observabilidade | `/api/telemetry` e `/api/rum` (`worker.js:620/629`, protegidos por JWT/admin), tabela `error_telemetry`, `adminAuditLogs`, `X-Correlation-Id` | Presente |
| Alertas externos (página/pager/e-mail operacional) | Nenhuma integração externa localizada nesta auditoria | **Não validado** |

\* **Divergência menor registrada:** o pacote de evidências informa Worker v22.5.0, mas o cabeçalho de `cloudflare-worker/worker.js` ainda cita "Edge API v22.4.0"; a versão de runtime vem de `cloudflare-worker/lib/version.js`. Qual prevalece em produção = **Não validado** (requer `GET /api/health` ao vivo).

Nota de contagem: `docs/02` e `CHANGELOG.md` registram **29 tabelas / 70 políticas** RLS; o pacote desta auditoria informou 71 políticas. A contagem exata vigente = **Não validado** (diferença de 1 política a reconciliar com `npm run lint:rls`).

Direcionadores de custo (sem valores — ver limitações): tokens Gemini (tutor/tradução/YouTube/moderação), caracteres Azure F0 (tetos 15 mil/dia e 500 mil/mês), minutos Deepgram, requisições do Worker/Workers AI, armazenamento e requisições R2 (TTS cache, cotas, mídia, PITR), plano Supabase, banda Pages. **Dados ausentes para projeção:** faturas/uso por provedor dos últimos 30–90 dias, número de alunos ativos, distribuição de uso por endpoint e preço vigente de cada provedor.

## 3. Achados

| ID | Achado | Evidência | Status | Sev | Impacto | Recomendação |
|---|---|---|---|---|---|---|
| INF-01 | Proteção de custo verificável no código: cota diária R2 + rate limit/min por endpoint pago, painel `/api/admin/quotas` | `lib/quotas.js`; cotas aplicadas em `worker.js:403/432/457/482/570`; `AdminPanel` | Confirmado | — (positivo) | Teto de gasto executável por endpoint; vazamento de custo limitado | Manter a regra "endpoint pago novo nasce com cota+rate+AdminPanel" |
| INF-02 | Alertas de projeção Azure F0 (75%/90%) para o teto mensal gratuito | AUD-14 em [docs/10](./10-AUDITORIA-MESTRE-AUDIO-TTS-VOZES.md) | Confirmado (docs/10) | — (positivo) | Antecipa estouro do tier gratuito de TTS | Estender o mesmo padrão de alerta às demais cotas (Gemini/Deepgram) com limiares documentados |
| INF-03 | Sustentabilidade depende de gratuidade: `billingEnabled: false` (código lê `BILLING_ENABLED`) e limites de tiers gratuitos (Azure F0) | `worker.js:329`; `schoolBillingAutomation.ts` com `billingEnabled: false`; tetos F0 15k/dia, 500k/mês | Indício | P2 | Crescimento de alunos pode estourar cotas gratuitas sem receita compensatória; degradação silenciosa para tiers inferiores de TTS | Decidir explicitamente o modelo (gratuito com tetos vs. cobrança B2B) e simular custo/aluno com dados reais antes de escalar |
| INF-04 | Custo real por aluno/mês **não calculável** nesta auditoria (sem faturas, sem uso por provedor, sem N de alunos) | Limitação declarada; nenhum dado financeiro no repo | **Não validado** | P2 | Qualquer estimativa seria inventada | Coletar 30–90 dias de uso/fatura por provedor e calcular custo/aluno e custo/1.000 requisições por endpoint |
| INF-05 | SPOF lógico: blob de estado no Supabase + Worker único concentram persistência e execução | `supabase_schema.sql`, `cloudSync.ts`/`mergePlatformStates`, Worker único | Indício | P2 | Indisponibilidade de Supabase/Worker afeta sincronização e APIs pagas; há degradação offline local, mas sem sync | Documentar RTO/RPO e testar restauração PITR; avaliar fila offline (`offlineOutbox`) como amortecedor comprovado em teste |
| INF-06 | SPOF de cotas de provedores mitigado por fallbacks, não eliminado | Cascata TTS 4 tiers; STT Deepgram→Whisper; tutor→drill offline | Confirmado | P3 | Fim de cota degrada qualidade (ex.: Tier 3/4) em vez de derrubar | Exibir estado degradado honestamente (nunca rotular fallback como neural) e alertar antes do estouro (INF-02) |
| INF-07 | Workflow único concentra build, E2E, auditoria curricular e publicação de artefatos | `.github/workflows/build-android-apk.yml` (jobs listados em §2) | Confirmado | P3 | Falha no workflow bloqueia release inteiro (web+mobile+desktop) | Aceitar enquanto o time for pequeno; ao crescer, separar job de release de artefatos do job de qualidade |
| INF-08 | PITR presente (rotas admin, logs, lifecycle), mas restauração não evidenciada nesta auditoria | `/api/admin/pitr/*`, `pitr_backup_logs`, lifecycle R2 (`pitr/` 30 dias) em docs correlatas | Indício (parcial) | P3 | Backup sem restore testado é hipótese de recuperação | Executar restore de teste cronometrado e registrar RPO/RTO reais |
| INF-09 | Observabilidade interna sólida (telemetry, RUM, audit logs, `X-Correlation-Id`); alertamento externo **Não validado** | `/api/telemetry`, `/api/rum`, `error_telemetry`, `adminAuditLogs`; nenhuma integração de pager/e-mail localizada | Não validado (alerta externo) | P3 | Falha pode ser detectada só por inspeção manual do AdminPanel | Definir canal de alerta externo mínimo (e-mail/webhook) para erros críticos e estouro de cota |
| INF-10 | Versionamento do Worker divergente entre pacote (v22.5.0) e cabeçalho do arquivo (v22.4.0) | `worker.js` linha de descrição vs `lib/version.js` como fonte de runtime | Confirmado (divergência documental) | P3 | Diagnóstico por versão pode induzir erro | Corrigir o cabeçalho no próximo toque neste arquivo e confirmar via `/api/health` |

### 3.1 Notas detalhadas por achado

**INF-01 (proteção de custo — positivo).**
O padrão cota+rate+AdminPanel está aplicado nos endpoints
verificados em `worker.js`. É a garantia mais concreta
de sustentabilidade técnica do produto: mesmo com abuso
ou bug de loop em cliente, o teto diário por endpoint
interrompe o consumo antes da fatura.

**INF-02 (alertas Azure — positivo).**
Projeção mensal com aviso em 75% e 90% transforma
o teto do tier gratuito em evento gerenciável,
não em surpresa de fim de mês (detalhe no docs/10, AUD-14).

**INF-03 (gratuidade dependente de tetos — Indício, P2).**
Com `billingEnabled: false`, cada aluno adicional consome
cota gratuita finita (Azure F0, cotas diárias de IA).
O modelo funciona enquanto o volume couber nos tetos;
acima deles, o sintoma é degradação (tiers inferiores),
não erro explícito — o que pode passar despercebido
sem o alerta de INF-02 estendido a todas as cotas.

**INF-04 (custo real — Não validado, P2).**
É a pendência financeira central. Sem faturas e sem o
número de alunos, qualquer projeção seria ficção.
A fase I0 existe exatamente para trocar ficção por medição.

**INF-05 (SPOF Supabase/Worker — Indício, P2).**
"SPOF lógico" porque há mitigação offline local:
o aluno continua estudando sem sync.
O que se perde sem Supabase é a continuidade entre
dispositivos e a colaboração (turmas/submissões).
RPO/RTO devem ser medidos (I2), não presumidos.

**INF-06 (SPOF de provedores — Confirmado, mitigado).**
Fallback preserva a experiência, mas troca qualidade
por disponibilidade. A honestidade de rótulo
(nunca chamar Tier 3/4 de "Gemini nativo") é regra
permanente já registrada em AGENTS §14 e docs/10.

**INF-07 (workflow único — P3).**
Concentração é racional no tamanho atual:
um pipeline só é mais simples de auditar.
O gatilho para separar jobs é dor operacional concreta
(release web bloqueado por build Android, por exemplo),
não estética arquitetural.

**INF-08 (PITR parcial — Indício, P3).**
Rotas de snapshot/verify/reencrypt e logs existem.
Falta a evidência que importa: um restore cronometrado
com verificação de integridade pós-restore.

**INF-09 (observabilidade interna — alerta externo Não validado).**
Telemetria e RUM respondem "o que aconteceu?".
Falta o canal que avisa sem ninguém abrir o painel.
Até lá, detecção de incidente é manual.

**INF-10 (versão do Worker — divergência menor).**
O cabeçalho de `worker.js` cita v22.4.0 enquanto o pacote
desta auditoria registra v22.5.0 via fonte de runtime.
Correção documental trivial; a verdade de produção
só sai de `GET /api/health`.

## 4. Plano de evolução

| Fase | Ação | Aceite / validação |
|---|---|---|
| I0 — Medir custo real | Exportar uso/fatura 30–90 dias por provedor (Gemini tokens, Azure caracteres, Deepgram minutos, Workers requisições, R2 GB/requisições, Supabase, Pages banda) e N de alunos ativos | Planilha de custo/aluno e custo/1.000 requisições por endpoint, com fonte e período; **sem estimativas inventadas** |
| I1 — Alertas completos | Generalizar projeção+alerta 75%/90% (padrão AUD-14) para todas as cotas pagas, com destino externo definido | Alerta de teste disparado em sandbox para cada cota; registro em `adminAuditLogs` |
| I2 — Restore testado | Restaurar snapshot PITR em ambiente de teste e medir RPO/RTO | Relatório de restore com tempos e integridade pós-restore |
| I3 — Decisão de sustentabilidade | Com I0, decidir: manter gratuito com tetos (e degradação honesta), cobrar B2B, ou híbrido; registrar em docs/04 (roadmap) | Decisão documentada com premissas de custo/aluno e gatilhos de revisão |
| I4 — CI resiliente | Separar publicação de artefatos do gate de qualidade quando o volume justificar | Runs verdes independentes; nenhum release com job vermelho |

## 5. Pendências de validação

- **Custo real por aluno/mês e por endpoint: Não validado** (sem faturas/dashboards nesta auditoria — INF-04).
- **Versão do Worker em produção (v22.4.0 vs v22.5.0): Não validado** sem `GET /api/health` ao vivo.
- **Contagem exata de políticas RLS (70 vs 71): Não validado** — reconciliar com `npm run lint:rls`.
- **Restauração PITR ponta a ponta: Não validado** (somente presença de rotas/logs verificada).
- **Alertamento externo operacional: Não validado.**
- **Base de alunos ativos e distribuição de uso por endpoint: Não validado** — pré-requisito de qualquer projeção.
- **Uso real por provedor (tokens Gemini, caracteres Azure,
  minutos Deepgram, requisições Workers, GB/requisições R2,
  banda Pages, plano Supabase): Não validado** — nenhum painel
  foi acessado nesta auditoria.
- **Preço vigente de cada provedor nos seus planos atuais:
  Não validado** — não consta da evidência do repositório.
- **RPO/RTO declarados de PITR: Não validado** até o restore
  de teste da fase I2.
- **Disponibilidade medida (uptime) de Worker/Supabase/Pages:
  Não validado** — nenhum histórico de status foi examinado.
- **Canal de alerta externo operacional: Não validado**
  (ver INF-09); existência de `error_telemetry` e
  `adminAuditLogs` responde apenas à metade interna.

## 6. Referências cruzadas

- Áudio/TTS, tiers de fallback e alertas Azure F0 (AUD-14): [10 — Auditoria Mestre de Áudio, TTS, Vozes e Sotaques](./10-AUDITORIA-MESTRE-AUDIO-TTS-VOZES.md)
- Currículo e auditoria curricular no CI: [06 — Plano de Reestruturação Curricular](./06-PLANO-REESTRUTURACAO-CURRICULAR.md)
- UI/UX e performance percebida (bundle, PWA): [09 — Plano Mestre de Reformulação UI/UX](./09-PLANO-MESTRE-REFORMULACAO-UI-UX.md)
- Engajamento e retenção (demanda sobre a infraestrutura): [20 — Engajamento, Onboarding e Retenção](./20-AUDITORIA-ENGAJAMENTO-RETENCAO.md)
- Acessibilidade (demanda mobile/offline): [22 — Acessibilidade](./22-AUDITORIA-ACESSIBILIDADE.md)
- Auditorias irmãs: docs/11–19 (demais dimensões) · Documento mestre de auditorias: docs/23 (consolidação)
