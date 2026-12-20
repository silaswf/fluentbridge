<!-- @file docs/11-AUDITORIA-ARQUITETURA-ENGENHARIA.md — Auditoria de arquitetura e engenharia de software do FluentBridge Academy (base v24.7.0): inventário, achados ARQ-01..ARQ-08, plano de evolução e pendências de validação. -->

# Auditoria de Arquitetura e Engenharia de Software

> **Data:** 2026-12-16 · **Base:** v24.7.0 (commit `37d5174`, branch `main`)
> **Escopo:** arquitetura do frontend React/Vite, do Cloudflare Worker, do carregamento de currículos
> (`courseLoader`), do estado global (`PlatformState`/`mergePlatformStates`), da divisão de bundles
> (`vite.config.ts`/`manualChunks`), das feature flags curriculares e dos arquivos monolíticos de
> maior porte em `src/` e em `cloudflare-worker/`.
> **Metodologia:** inspeção estática read-only do código-fonte na base indicada, leitura dos
> relatórios da entrega v24.7.0 (contagens de arquivos/linhas, bundle, ESLint) e evidência de CI
> (runs `49725711047` em `main` e `49725720966` na tag `v24.7.0`, ambos `completed/success`).
> Nenhum arquivo de código, configuração ou documentação existente foi alterado por esta auditoria.
> **Limitações:** sem testes invasivos, sem escrita em produção, sem medição de rede real e sem
> profiling em runtime; afirmações de escala, latência e custo são inferências a partir do código
> e dos relatórios, classificadas como **Indício**, **Hipótese** ou **Não validado** quando não
> houver medição direta.

## 1. Resumo executivo

### 1.1 Situação geral

O FluentBridge Academy (v24.7.0) apresenta uma arquitetura funcionalmente coesa, mas com
**concentração estrutural em poucos pontos**: o estado global monolítico (`PlatformState`) com
merge não-destrutivo, o montador de cursos por idioma (`courseLoader.ts`, switch de 17 casos) e
dois componentes gigantes no frontend (`App.tsx` e `AITutor.tsx`).

A base de código é ampla: `src/` reúne **771 arquivos `.ts`/`.tsx` e 641.660 linhas**, dominadas
por dados curriculares autorais. O Cloudflare Worker reúne **27 arquivos `.js` e 8.136 linhas**.
Apesar do volume, o build da v24.7.0 foi concluído **sem avisos de Rollup e sem ciclos de
importação detectáveis pelo bundler**, e todos os jobs de CI relevantes (`secret-scan`,
`e2e-playwright`, `build-apk`, `curriculum-audit`; na tag, também `build-windows`) terminaram
com sucesso nos dois runs citados.

### 1.2 Principais descobertas

- **ARQ-01 (P2, Confirmado):** `src/App.tsx` (913 linhas) e `src/components/AITutor.tsx`
  (861 linhas) são monolitos de UI/orquestração que concentram responsabilidades demais.
- **ARQ-02 (P2, Confirmado):** `src/data/courseLoader.ts` (~700 linhas) monta cada idioma por um
  switch de 17 casos (`courseLoader.ts:165` caso `'en'` … `:442` caso `'pt'`), criando um ponto
  único de acoplamento para admissão de qualquer novo idioma.
- **ARQ-03 (P2, Indício):** o estado global é uma única árvore (`PlatformState`) reconciliada por
  `mergePlatformStates` (`src/utils/cloudSync/stateMerge.ts:378`); o risco de escalabilidade
  (serialização, merge e diff sobre árvore inteira) é plausível, mas não foi medido em runtime.
- **ARQ-04 (P3, Confirmado):** os registries de leitura extensiva
  `src/data/curriculum/extensiveReading/ext_*.ts` têm ≈9.2k–9.8k linhas cada (~400–535 KB),
  o que eleva o custo de revisão humana e de diff.
- **ARQ-05 (P3, Confirmado):** ESLint da entrega reportou **0 erros e 86 avisos**, majoritariamente
  `@typescript-eslint/no-explicit-any` concentrados em testes (1 pré-existente em
  `src/data/courseLoader.ts:544`).
- **ARQ-06 (P3, Confirmado):** no Worker, `routes/googleMeet.js` (1.477 linhas) concentra os
  10 endpoints de Google Meet em um único módulo.

### 1.3 Riscos

- **Ponto único de falha de manutenção:** alterações transversais (novo idioma, nova etapa de
  lição, novo enriquecimento) tendem a tocar `courseLoader.ts`, `App.tsx` ou `AITutor.tsx`,
  aumentando risco de regressão conforme §G1 do `AGENTS.md`.
- **Crescimento sem teto interno:** dados curriculares gigantes (`ext_*`) e o switch de idiomas
  crescem linearmente a cada idioma; sem um registro declarativo, o custo marginal por idioma
  aumenta.
- **Dívida de tipos:** os 86 avisos `any` são majoritariamente em testes, mas sinalizam fronteiras
  pouco tipadas em pontos de integração.

### 1.4 Pontos positivos (confirmados)

- **Sem ciclos de importação no build:** 0 avisos Rollup na build v24.7.0; consistente com a
  separação `utils`/`data`/`components` observada na inspeção.
- **Code-splitting consistente:** views secundárias via `React.lazy`
  (ex.: `src/App.tsx:82` `AuthScreen`, `:85` `PasswordRecoveryModal`) e `manualChunks`
  dedicados por idioma em `vite.config.ts:54`, mantendo o teto de 500 kB por chunk.
- **Fonte única de estado bem definida:** `mergePlatformStates`
  (`src/utils/cloudSync/stateMerge.ts:378`) preserva submissões `reviewed` e tombstones,
  conforme §8 do `AGENTS.md`.
- **Flags curriculares reversíveis:** `CURRICULUM_FLAGS` (`src/config/curriculumFlags.ts:36`)
  concentra F1–F9 com `vocabLedger`, `plannedOrder`, `masteryScoring`, `cumulativeCheckpoints`,
  `textProfiles`, `exerciseMix`, `tutorPedagogy`, `tutorOfflineDrill`, `secondaryMasteryFeed` e
  `immersion` em `true` (`curriculumFlags.ts:37-46`), permitindo desligar fases sem reverter código.

### 1.5 Áreas para investigação adicional

- Custo real de `mergePlatformStates` e de serialização de `PlatformState` com o volume atual
  de dados de usuário (séries temporais, snapshots grandes).
- Tempo de montagem do `courseLoader` por idioma (ver também PERF-04 em
  [13 – Performance](./13-AUDITORIA-PERFORMANCE-OTIMIZACAO.md)).
- Acoplamento entre `AITutor.tsx` e os motores de tutor (`aiTutorEngine`, rubrica, drill offline).

## 2. Inventário

Módulos, arquivos e serviços avaliados nesta auditoria (caminhos reais do repositório):

| Área | Artefato | Caminho | Métrica/observação da entrega v24.7.0 |
|---|---|---|---|
| Frontend (SPA) | Raiz da aplicação | `src/App.tsx` | 913 linhas; `React.lazy` em `:82`, `:85`, `:90`, `:95` |
| Frontend | Tutor de IA (UI) | `src/components/AITutor.tsx` | 861 linhas |
| Frontend | Estúdio do professor | `src/components/TeacherStudio.tsx` | 505 linhas |
| Frontend | Painel administrativo | `src/components/AdminPanel.tsx` | 457 linhas |
| Currículo | Montador de cursos por idioma | `src/data/courseLoader.ts` | Switch de 17 casos (`:165`–`:442`); filtro genérico de aliases (C8.3), `plannedOrder`, coesão e exercise-mix |
| Currículo | Leituras extensivas | `src/data/curriculum/extensiveReading/ext_*.ts` | ≈9.2k–9.8k linhas/arquivo (~400–535 KB) |
| Estado global | Merge não-destrutivo | `src/utils/cloudSync/stateMerge.ts` | `mergePlatformStates` em `:378`; tombstones e `reviewed` preservados |
| Flags | Flags curriculares F1–F9 | `src/config/curriculumFlags.ts` | `CURRICULUM_FLAGS` em `:36`; todas as fases em `true` (`:37-46`) |
| Build | Vite + PWA + chunks | `vite.config.ts` | `sourcemap: 'hidden'` (`:51`); `manualChunks` (`:54`) |
| Worker | Entrada HTTP | `cloudflare-worker/worker.js` | 671 linhas; roteamento de `/api/*` |
| Worker | Google Meet | `cloudflare-worker/routes/googleMeet.js` | 1.477 linhas; 10 endpoints `/api/google-meet/*` |
| Worker | Vozes/TTS | `cloudflare-worker/routes/ttsVoices.js`, `routes/tts.js` | 676 e 648 linhas |
| Worker | Cotas/rate-limit | `cloudflare-worker/lib/quotas.js` | Rate-limit por minuto + cota diária em R2 |
| Worker | Helpers HTTP | `cloudflare-worker/lib/http.js` | `CORS_HEADERS` (`:6`), `GEMINI_FALLBACK_MODELS` (`:14`) |
| Dados | Schema Supabase | `supabase_schema.sql` | 1.473 linhas, 29 tabelas, RLS 29×, 71 policies |
| Qualidade | ESLint (relatório v24.7.0) | — | 0 erros; 86 avisos (majoritariamente `no-explicit-any` em testes) |
| CI | Runs v24.7.0 | GitHub Actions | `49725711047` (main) e `49725720966` (tag): `completed/success` |

Totais estruturais medidos na entrega: frontend com 771 arquivos `.ts`/`.tsx` e 641.660 linhas
(dominadas por dados curriculares autorais); Worker com 27 arquivos `.js` e 8.136 linhas.
Endpoints do Worker inventariados a partir das rotas: `/api/health`, `/api/tts`, `/api/stt`,
`/api/gemini-tutor`, `/api/translate`, `/api/youtube-study`, `/api/news`(+refresh),
`/api/media/list`+`upload`, `/api/billing/plans`+`checkout`+`webhook`, `/api/google-meet/*` (10),
`/api/lti/launch`+`jwks`+`grade-passback`, `/api/certificates/register`+`verify`, `/api/moderate`,
`/api/push/vapid-public-key`+`subscribe`+`send`, `/api/admin/quotas`,
`/api/admin/pitr/{list,snapshot,verify,reencrypt}`, `/api/admin/oauth/reencrypt`,
`/api/telemetry`, `/api/rum`, `/api/voice-session`.

## 3. Achados

| ID | Achado | Evidência (caminho:linha ou relatório) | Status | Sev. | Impacto | Recomendação |
|---|---|---|---|---|---|---|
| ARQ-01 | Monólitos de UI em `App.tsx` (913 linhas) e `AITutor.tsx` (861 linhas) concentram orquestração, estado e apresentação | Relatório v24.7.0 (maiores arquivos de código); `src/App.tsx:82-95` (lazy views no mesmo arquivo) | Confirmado | P2 | Revisão e regressão custosas; viola o espírito de §5 (extrair subcomponentes ≤600 linhas); bloqueia evolução do tutor | Decompor por responsabilidade (hooks de orquestração + subcomponentes em `components/lesson/`, `components/app/`), preservando `data-testid` (§7/§13) |
| ARQ-02 | `courseLoader.ts` usa switch de 17 casos por idioma: ponto único de acoplamento para novo idioma | `src/data/courseLoader.ts:165` (`case 'en'`) … `:442` (`case 'pt'`); 17 casos confirmados por grep | Confirmado | P2 | Todo idioma novo exige editar o mesmo switch + alias filter + planner em sequência; risco de regressão nos 17 idiomas existentes (§2.X.13) | Migrar gradualmente para registro declarativo por idioma consumido pelo mesmo pipeline (sem sistema paralelo, §G2), mantendo os testes de regressão |
| ARQ-03 | `PlatformState` monolítico reconciliado por `mergePlatformStates` sobre a árvore inteira | `src/utils/cloudSync/stateMerge.ts:378`; `src/` com 641.660 linhas majoritariamente dados/estado | Indício | P2 | Custo de serialização/merge tende a crescer com o volume por usuário/escola; sem medição em runtime nesta auditoria | Instrumentar tempos de merge/serialização (marks) e definir orçamentos; avaliar merge incremental por fatia apenas com evidência medida |
| ARQ-04 | Registries gigantes `ext_*.ts` (≈9.2k–9.8k linhas, ~400–535 KB cada) dificultam revisão e diff | Relatório v24.7.0 (maiores registries de dados em `src/data/curriculum/extensiveReading/`) | Confirmado | P3 | Revisão humana lenta; conflitos de merge; risco de erros tipográficos silenciosos em conteúdo B2/C1 | Avaliar geração a partir de fonte única versionada (JSON/YAML) com validador, ou particionamento por nível/módulo com loaders dedicados |
| ARQ-05 | 86 avisos ESLint `no-explicit-any` (0 erros), concentrados em testes; 1 em `courseLoader.ts:544` | Relatório ESLint da entrega v24.7.0 | Confirmado | P3 | Fronteiras pouco tipadas em testes reduzem a confiança dos guardrails; o aviso em `courseLoader.ts` toca o ponto crítico ARQ-02 | Tipar progressivamente os pontos de integração; meta: 0 avisos fora de testes, sem relaxar regras (§11.1) |
| ARQ-06 | `routes/googleMeet.js` concentra 1.477 linhas e 10 endpoints em um único módulo do Worker | Relatório v24.7.0 (maior arquivo do Worker); rotas `/api/google-meet/*` | Confirmado | P3 | Revisão de segurança/correção mais difícil justamente num módulo com OAuth e webhooks (§G1) | Fatiar por responsabilidade (oauth, salas, webhooks, gravações) em `cloudflare-worker/routes/google/meet/` mantendo o contrato de rotas |
| ARQ-07 | Ausência de ciclos de importação e de avisos Rollup no build | Build v24.7.0: 0 avisos Rollup; runs CI `49725711047`/`49725720966` com sucesso | Confirmado (positivo) | P4 | Indica disciplina de dependências entre camadas (`utils`/`data`/`components`) | Manter como gate: tratar qualquer aviso de chunking/ciclo futuro como bloqueante (§4/§10) |
| ARQ-08 | Não há flag granular por idioma: rollback é global (flags F1–F9) ou por remoção de código | `src/config/curriculumFlags.ts:36-49` (flags globais; `EXERCISE_MIX_ENABLED`/`IMMERSION_ENABLED` são listas de idiomas, não kill-switch por curso) | Indício | P3 | Ativação/rollback de um idioma específico exigem deploy; limita estratégia gradual prevista em §2.X.12 | Estudar metadado `available`/kill-switch por idioma em `LANGUAGE_COURSES_META`, com evidência e autorização (§G2/§2.X) |

Nota de honestidade (§G7): ARQ-03 e ARQ-08 são **Indícios** — foram inferidos de inspeção
estática e dos relatórios, sem profiling nem teste de carga. ARQ-07 é **confirmado** apenas no
escopo do build/CI da v24.7.0; não prova ausência de acoplamento lógico (ex.: via estado global).

## 4. Plano de evolução

Recomendações apenas — **nada foi implementado** por esta auditoria. Qualquer execução deve
seguir os gates de §10/§12 do `AGENTS.md` (`node --check`, `tsc`, Vitest, `curriculum:audit`,
build sem chunks >500 kB, Playwright quando houver mudança de UI) e preservar `data-testid`.

### Fase 1 — Decomposição dos monolitos de UI (ARQ-01)

- **O que:** extrair de `App.tsx`/`AITutor.tsx` hooks de orquestração e subcomponentes focados
  (`components/app/`, `components/lesson/`), sem alterar contratos nem `data-testid`.
- **Porquê:** reduzir superfície de regressão e habilitar revisão por unidade (§5).
- **Resultado esperado:** nenhum arquivo de código de UI >600 linhas; testes E2E existentes verdes.
- **Dependências:** suíte Playwright atual (`data-testid` preservados); revisão de §13 (UI/UX).
- **Risco:** regressão silenciosa de fluxos (auth, tutor offline §11.9) — mitigar com fatias pequenas.
- **Critério de aceitação:** `npx tsc --noEmit` 0 erros; Vitest e Playwright 100% verdes; build sem avisos.
- **Validação futura:** rerun de `e2e/tutor-pedagogy.spec.ts` e `curriculum-progression.spec.ts`.

### Fase 2 — Registro declarativo de idiomas no `courseLoader` (ARQ-02, ARQ-08)

- **O que:** representar cada idioma como entrada declarativa (imports, aliases, exemplaridade)
  consumida pelo pipeline existente (alias filter C8.3 → `planCurriculum` → coesão → exercise-mix).
- **Porquê:** eliminar o switch de 17 casos como ponto único; permitir kill-switch por idioma.
- **Resultado esperado:** adicionar idioma = nova entrada + dados, sem editar o montador.
- **Dependências:** checklist §2/§2.X; baseline de regressão dos 17 idiomas antes/depois.
- **Risco:** divergência de comportamento sutil por idioma — mitigar com testes de paridade por idioma.
- **Critério de aceitação:** `curriculum:audit` e Vitest integrais verdes; zero regressão nos KPIs dos 17 idiomas.
- **Validação futura:** auditoria integral + E2E de seleção/carregamento por idioma (§2.X.10).

### Fase 3 — Fatiamento de dados gigantes e do Worker (ARQ-04, ARQ-06)

- **O que:** particionar `ext_*.ts` por nível/módulo com fonte única e validador; fatiar
  `googleMeet.js` por responsabilidade mantendo as rotas `/api/google-meet/*`.
- **Porquê:** revisão humana viável (§2.X.5) e menor blast-radius em correções de OAuth/webhook.
- **Resultado esperado:** diffs pequenos; `node --check` limpo nos `.js` do Worker.
- **Dependências:** validadores de conteúdo existentes (perfil de texto, imersão, ledger F1/F2).
- **Risco:** erro de montagem silencioso — mitigar com checksum/contagens antes-vs-depois.
- **Critério de aceitação:** `curriculum:audit` exit 0; contagens de unidades/cards idênticas; Worker responde `/api/health`.
- **Validação futura:** `exams:audit --strict`, smoke HTTP das rotas fatiadas em ambiente controlado.

### Fase 4 — Endurecimento de tipos e orçamentos de estado (ARQ-03, ARQ-05)

- **O que:** eliminar `any` em código não-teste; instrumentar tempo de `mergePlatformStates` e
  serialização com marks agregados (sem PII, §G4).
- **Porquê:** transformar ARQ-03 de indício em decisão baseada em dados; fechar a dívida de tipos.
- **Resultado esperado:** ESLint 0 avisos fora de testes; relatório de tempo de merge por volume.
- **Dependências:** telemetria existente sanitizada; nenhuma escrita de conteúdo de aluno em logs.
- **Risco:** instrumentação excessiva custosa — limitar a amostragem e agregação.
- **Critério de aceitação:** orçamento de merge definido a partir da medição; merge incremental só se o orçamento estourar com evidência.
- **Validação futura:** repetir medição em dados representativos (snapshots v0 e atuais, §11.13).

## 5. Pendências de validação

- **PV-ARQ-1 (de ARQ-03):** profiling real de `mergePlatformStates`/serialização com volumes
  representativos (usuário novo, usuário maduro, escola com muitas turmas) — **Não validado**.
- **PV-ARQ-2 (de ARQ-02/ARQ-08):** prova de paridade do registro declarativo idioma a idioma,
  incluindo migração de estado v0 e offline — **Não validado** (requer implementação futura).
- **PV-ARQ-3 (de ARQ-01):** cobertura E2E dos fluxos tocados pela decomposição (auth, tutor,
  professor) em `390×844` e desktop — **Não validado** nesta auditoria read-only.
- **PV-ARQ-4 (de ARQ-06):** revisão de segurança dedicada às rotas fatiadas de Google Meet
  (OAuth/webhook) antes de qualquer fatiamento — ver [12 – Segurança](./12-AUDITORIA-SEGURANCA-PRIVACIDADE.md).
- **PV-ARQ-5 (de ARQ-04):** verificação de que a fonte única proposta preserva autoria e
  naturalidade linguística por amostragem humana (§2.X.5) — **REVISÃO_HUMANA_PENDENTE**.

## 6. Referências cruzadas

- Currículo e pedagogia: [06 – Plano de Reestruturação Curricular](./06-PLANO-REESTRUTURACAO-CURRICULAR.md)
- UI/UX e densidade visual: [09 – Plano Mestre UI/UX](./09-PLANO-MESTRE-REFORMULACAO-UI-UX.md)
- Áudio/TTS/vozes: [10 – Auditoria Mestre de Áudio](./10-AUDITORIA-MESTRE-AUDIO-TTS-VOZES.md)
- Auditoria irmã — Segurança e privacidade: [12 – Segurança e Privacidade](./12-AUDITORIA-SEGURANCA-PRIVACIDADE.md)
- Auditoria irmã — Performance e otimização: [13 – Performance e Otimização](./13-AUDITORIA-PERFORMANCE-OTIMIZACAO.md)
- Auditorias irmãs 14–22: documentos numerados `14` a `22` desta série (a publicar pela auditoria-mestre).
- Relatório mestre: [23 – Relatório Mestre de Saúde da Plataforma](./23-RELATORIO-MESTRE-SAUDE-PLATAFORMA.md)
