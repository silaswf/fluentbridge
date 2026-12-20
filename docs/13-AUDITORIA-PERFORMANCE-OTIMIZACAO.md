<!-- @file docs/13-AUDITORIA-PERFORMANCE-OTIMIZACAO.md — Auditoria de performance e otimização do FluentBridge Academy (base v24.7.0): inventário de bundle/cache, achados PERF-01..PERF-06, plano de evolução e pendências de validação. -->

# Auditoria de Performance e Otimização

> **Data:** 2026-12-16 · **Base:** v24.7.0 (commit `37d5174`, branch `main`)
> **Escopo:** bundle de produção (`dist/assets`), precache PWA, divisão de chunks
> (`manualChunks`), carregamento sob demanda (`React.lazy`, `courseLoaderCache`), custo de
> montagem curricular, cache de TTS em camadas e teto de 500 kB/chunk (§4/§G6 do `AGENTS.md`).
> **Metodologia:** inspeção estática read-only do código-fonte na base indicada, leitura dos
> relatórios da entrega v24.7.0 (métricas de `dist`, precache PWA, chunks) e evidência de CI
> (runs `49725711047` em `main` e `49725720966` na tag `v24.7.0`, ambos `completed/success`,
> incluindo `build-apk`/`build-windows`). Nenhum download real, medição de rede ou profiling
> em dispositivo foi executado nesta auditoria.
> **Limitações:** sem medição de rede real, sem WebPageTest/Lighthouse em produção e sem
> telemetria de campo (RUM) analisada; latência de provedores (Tutor/TTS) é **Não validado**.

## 1. Resumo executivo

### 1.1 Situação geral

O bundle da v24.7.0 respeita o teto estrutural — **0 chunks acima de 500 kB, 0 avisos Rollup,
sourcemap `hidden`** — e não carrega mídia pesada (mídia vem do R2 via `/api/media/*` com
suporte a Range). O custo principal está na **primeira instalação PWA**: precache de
**160 entradas / 13.891,86 KiB**. O maior chunk (`placement-bank`, 471,7 kB) fica a apenas
~6% do teto e carrega, **de uma só vez, os bancos de placement dos 17 idiomas (935 questões)**
quando o placement abre.

Há ainda um sinal de custo de montagem: o teste `courseLoaderCache` apresenta flake de timeout
de 5s sob paralelismo padrão (passa isolado/`--maxWorkers=4`), indicando caminhos síncronos
pesados de montagem curricular — indício, não medição de produção.

### 1.2 Principais descobertas

- **PERF-01 (P2, Confirmado):** precache PWA com 160 entradas / 13.891,86 KiB impõe custo alto
  de primeira instalação/offline em redes lentas e dados móveis.
- **PERF-02 (P3, Confirmado/oportunidade):** `placement-bank` (471,7 kB) é monolítico para os
  17 idiomas (935 questões) e é baixado inteiro ao abrir o placement, embora o aluno use um idioma.
- **PERF-03 (P3, Indício):** o maior chunk está ~6% abaixo do teto de 500 kB; qualquer crescimento
  curricular próximo pode estourar o invariante (§4/§12.1) se não houver fatiamento preventivo.
- **PERF-04 (P2, Indício):** flake de 5s em `courseLoaderCache` sob paralelismo padrão sugere
  montagem síncrona custosa de cursos (ver ARQ-02 em [11](./11-AUDITORIA-ARQUITETURA-ENGENHARIA.md)).
- **Pontos positivos confirmados:** zero mídia no bundle; chunks lazy por idioma/view; cache TTS
  em camadas documentado em [10](./10-AUDITORIA-MESTRE-AUDIO-TTS-VOZES.md) com prefetch turn-ahead.

### 1.3 Riscos

- **Primeira visita cara:** 13,9 MiB de precache penalizam ativação PWA e consumo de dados;
  usuários com conexão fraca podem abandonar antes do app ficar offline-capable.
- **Teto próximo:** com folga de ~6% no maior chunk, um idioma novo ou uma onda curricular pode
  violar silenciosamente o invariante de 500 kB se o `manualChunks` não for ajustado junto (§4).
- **Montagem síncrona:** se o custo de `courseLoader` crescer com os 17 idiomas, a troca de
  idioma/lesson pode bloquear a thread principal (jank), sobretudo em aparelhos modestos.

### 1.4 Pontos positivos (confirmados)

- **Zero mídia pesada no bundle:** vídeos/áudios vivem no R2 (`fluentbridge-media`) e são
  servidos por `/api/media/*` com **HTTP 206 Partial Content** e `Accept-Ranges: bytes`.
- **Code-splitting disciplinado:** `React.lazy` para views secundárias (ex.: `src/App.tsx:82`)
  e `manualChunks` por idioma em `vite.config.ts:54`; 281 arquivos JS no `dist` (34.662 KB total),
  todos ≤500 kB.
- **Cache TTS em camadas:** tiers isolados (Edge por locale/voice/provider/model, R2 `tts/v6/`,
  IndexedDB LRU particionado), conforme [10 – Áudio](./10-AUDITORIA-MESTRE-AUDIO-TTS-VOZES.md);
  prefetch turn-ahead nos 3 players (AUD-16) reduz latência percebida de áudio.
- **Higiene de build:** `sourcemap: 'hidden'` (`vite.config.ts:51`) e `node --check`/`tsc` como gates.

### 1.5 Áreas para investigação adicional

- Tempo real de primeira instalação PWA e de ativação offline em rede 4G/3G simuladas.
- Tempo de montagem por idioma no `courseLoader` (CPU, memória) em aparelho modesto.
- Latência ponta a ponta do Tutor (`/api/gemini-tutor`) e do TTS (`/api/tts`) por idioma/região.
- Peso e tempo de abertura do placement em conexão lenta (chunk `placement-bank`).

## 2. Inventário

Artefatos e métricas avaliados (relatório de entrega v24.7.0 + inspeção):

| Área | Artefato | Caminho | Métrica/observação |
|---|---|---|---|
| Build | Saída de produção | `dist/assets` | 281 arquivos JS; 34.662 KB no total; 0 chunks >500 kB |
| Build | Maior chunk | `placement-bank` (`vite.config.ts:303`) | 471,7 kB; bancos dos 17 idiomas (935 questões) num chunk só |
| Build | Chunks curriculares | `ext_nl`, `curriculum-fr`, `ext_nb`, `exams-enrichment` | 450,5 kB; 442,6 kB; 424,6 kB; 423,8 kB (423.790 bytes no log) |
| PWA | Precache (Workbox) | `vite.config.ts` (plugin PWA) | 160 entradas; 13.891,86 KiB de precache |
| Build | Divisão de chunks | `vite.config.ts:54` (`manualChunks`) | Regras por idioma; `sourcemap: 'hidden'` em `:51` |
| Carregamento | Views preguiçosas | `src/App.tsx:82,85,90,95` | `React.lazy` para views secundárias sob `Suspense` |
| Currículo | Montador de cursos | `src/data/courseLoader.ts` | Switch de 17 casos (`:165`–`:442`); cache com teste `courseLoaderCache.test.ts` |
| Currículo | Leituras extensivas | `src/data/curriculum/extensiveReading/ext_*.ts` | ≈9.2k–9.8k linhas/arquivo (~400–535 KB fonte) |
| Áudio | Cache TTS em camadas | Edge isolado, R2 `tts/v6/`, IndexedDB LRU | Conforme [10](./10-AUDITORIA-MESTRE-AUDIO-TTS-VOZES.md); fallback nunca gravado na chave neural |
| Mídia | Vídeo/áudio sob demanda | `/api/media/*` (`cloudflare-worker/routes/media.js`) | Range 206; mídia fora do bundle, no R2 |
| Worker | Cotas que protegem custo | `cloudflare-worker/lib/quotas.js` | Rate-limit/min + cota diária R2 → menos chamadas pagas repetidas |
| CI | Gates de performance | GitHub Actions runs `49725711047`/`49725720966` | `completed/success`; build com 0 avisos Rollup |

Totais estruturais (entrega v24.7.0): `src/` com 771 arquivos e 641.660 linhas (dados curriculares
dominam); `dist` com 281 JS e 34.662 KB; precache PWA com 160 entradas / 13.891,86 KiB;
maiores chunks `placement-bank` 471,7 kB, `ext_nl` 450,5 kB, `curriculum-fr` 442,6 kB,
`ext_nb` 424,6 kB e `exams-enrichment` 423,8 kB — **0 acima de 500 kB**.

## 3. Achados

| ID | Achado | Evidência (caminho:linha ou relatório) | Status | Sev. | Impacto | Recomendação |
|---|---|---|---|---|---|---|
| PERF-01 | Precache PWA de 160 entradas / 13.891,86 KiB na primeira instalação | Relatório de build v24.7.0 (precache PWA); plugin PWA em `vite.config.ts` | Confirmado | P2 | Custo alto de dados/tempo na ativação; piora primeira visita e risco de abandono em rede lenta | Revisar a lista de precache: precache mínimo do shell + runtime caching sob demanda para chunks de idioma/placement, com orçamento explícito de KiB |
| PERF-02 | `placement-bank` monolítico: 471,7 kB com os 17 idiomas (935 questões) carregados juntos | Relatório v24.7.0; `vite.config.ts:30` (glob `placement-bank*.js`) e `:303` (`return 'placement-bank'`) | Confirmado (oportunidade) | P3 | Ao abrir o placement, o aluno baixa ~17× mais do que usa; latência e dados desperdiçados | Fatiar por idioma com carregamento sob demanda (`placement-<lang>`), mantendo fallback e testes de paridade |
| PERF-03 | Maior chunk a ~6% do teto de 500 kB; 0 violações hoje, folga pequena | Relatório v24.7.0 (471,7 kB vs. teto de 500 kB); `vite.config.ts:54` (`manualChunks`) | Indício | P3 | Crescimento curricular pode violar o invariante §4/§12.1 num PR comum; falha só aparece no build | Gate de CI com orçamento por chunk (alerta a 450 kB) e checklist de `manualChunks` ao adicionar idioma/onda (§2.X) |
| PERF-04 | Flake de timeout de 5s em `courseLoaderCache` sob paralelismo padrão; passa isolado/`--maxWorkers=4` | Suíte da entrega v24.7.0 (`src/data/__tests__/courseLoaderCache.test.ts`); montagem em `src/data/courseLoader.ts:165-442` | Indício | P2 | Indica caminhos síncronos caros de montagem/serialização; risco de jank na troca de idioma/aula em aparelhos fracos | Perfilar a montagem por idioma (marks), tornar etapas incrementais/cacheáveis e tratar o flake como sinal, não como ruído (§12.3) |
| PERF-05 | Pontos fortes: zero mídia no bundle, lazy chunks, cache TTS em camadas, prefetch | Relatório v24.7.0 (0 mídia; 281 JS ≤500 kB); `src/App.tsx:82` (lazy); [10 – Áudio](./10-AUDITORIA-MESTRE-AUDIO-TTS-VOZES.md) (tiers + AUD-16 turn-ahead) | Confirmado (positivo) | P4 | Base correta de performance já capturada; preservar nas próximas ondas (§G6) | Manter como invariante: mídia sempre em R2 com Range, fallback TTS nunca no cache neural |
| PERF-06 | Latência real de Tutor/TTS/STT e de troca de idioma não medida nesta auditoria | Ausência de medição de rede/provedor na metodologia; endpoints `/api/gemini-tutor`, `/api/tts`, `/api/stt` inventariados | Não validado | P3 | Sem telemetria de campo, gargalos reais (provedor, região, device) permanecem invisíveis | Instrumentar RUM/`/api/rum` e `/api/telemetry` com tempos por rota/idioma (sem PII, §G4) e definir orçamentos de latência |

Notas de honestidade (§G7): PERF-01/02/05 são **Confirmados** a partir dos relatórios de build
da v24.7.0. PERF-03/04 são **Indícios** — a proximidade do teto e o flake são fatos, mas o
impacto em usuário real depende de rede/device não medidos. PERF-06 é **Não validado** por
delimitação explícita da metodologia (sem medição de rede real).

## 4. Plano de evolução

Recomendações apenas — **nada foi implementado** por esta auditoria. Otimizações prematuras são
vedadas (§G6): cada fase começa por medir e só então altera comportamento sob os gates de §10/§12.

### Fase 1 — Enxugar e orçar o precache PWA (PERF-01)

- **O que:** auditar as 160 entradas; precache mínimo (shell + críticos) e runtime cache
  sob demanda para o restante, com orçamento total de KiB declarado no build.
- **Porquê:** reduzir o custo de primeira instalação sem perder a capacidade offline essencial (§G5).
- **Resultado esperado:** precache inicial substancialmente menor; chunks de idioma sob demanda.
- **Dependências:** matriz de views offline obrigatórias (aula, tutor drill F9); testes PWA existentes.
- **Risco:** regressão offline (aula indisponível sem rede) — mitigar precachendo o miolo da aula atual.
- **Critério de aceitação:** orçamento de precache cumprido no build; E2E offline verde; 0 chunks >500 kB.
- **Validação futura:** instalação PWA em rede simulada lenta + verificação de shell/aula offline.

### Fase 2 — Fatiar `placement-bank` por idioma (PERF-02, PERF-03)

- **O que:** substituir o chunk único por `placement-<lang>` carregado sob demanda, via
  `manualChunks` e import dinâmico no fluxo de placement.
- **Porquê:** o aluno usa 1 idioma; baixar 935 questões de 17 idiomas é desperdício direto.
- **Resultado esperado:** abertura do placement baixa só o banco do idioma ativo; maior chunk recua do teto.
- **Dependências:** loader de placement por idioma; paridade de scoring (sem alterar `scoreLesson`).
- **Risco:** erro de carregamento em idioma específico — mitigar com fallback explícito e telemetria.
- **Critério de aceitação:** nenhum chunk de placement >150 kB típico; placement dos 17 idiomas aprovado em teste.
- **Validação futura:** E2E de placement por idioma amostrado + relatório de bundle antes/depois.

### Fase 3 — Medir e aliviar a montagem curricular (PERF-04)

- **O que:** instrumentar tempos do `courseLoader` por etapa/idioma; cachear resultados puros,
  evitar recomputação no mesmo contexto e, se medido, adiar enriquecimentos não críticos.
- **Porquê:** o flake de 5s é o sintoma; a causa precisa ser medida antes de qualquer otimização (§G6).
- **Resultado esperado:** montagem previsível sob paralelismo padrão, sem timeout; troca de idioma fluida.
- **Dependências:** instrumentação sem PII (§G4); suíte `courseLoaderCache` como regressão.
- **Risco:** “otimizar” o sintoma errado — começar por marks agregados e só então intervir.
- **Critério de aceitação:** `courseLoaderCache` estável em paralelismo padrão (repetições sem flake); tempos dentro do orçamento definido.
- **Validação futura:** benchmark repetível (comando + saída) em CI e em aparelho modesto.

### Fase 4 — Orçamentos contínuos e telemetria de campo (PERF-03, PERF-06)

- **O que:** gate de bundle com alerta de folga (ex.: >450 kB), e painéis de latência por rota/
  idioma a partir de `/api/rum` e `/api/telemetry` (agregados, sem PII).
- **Porquê:** transformar “0 chunks >500 kB hoje” em invariante vigiado (§4/§12.1) e medir o real.
- **Resultado esperado:** PR que estoura orçamento é bloqueado com diagnóstico, não com surpresa.
- **Dependências:** pipeline de build atual; política de retenção/agregação de telemetria (§G4).
- **Risco:** telemetria cara ou ruidosa — amostrar e agregar no Worker, com teto de custo (§G6).
- **Critério de aceitação:** job de orçamento verde na v24.7.0 seguinte; relatório de latência por rota publicado.
- **Validação futura:** revisão mensal dos orçamentos com dados de campo (não só de laboratório).

## 5. Pendências de validação

- **PV-PERF-1 (de PERF-01):** medir tempo/dados de instalação PWA e ativação offline em rede
  realista (4G/3G simuladas) antes/depois de qualquer enxugamento — **Não validado**.
- **PV-PERF-2 (de PERF-02):** provar paridade de placement por idioma após o fatiamento
  (mesmas questões, mesmo scoring) para os 17 idiomas — **Não validado** (requer implementação).
- **PV-PERF-3 (de PERF-04):** benchmark de montagem do `courseLoader` em CI e em aparelho
  modesto (`390×844`), com comando e saída arquivados — **Não validado**.
- **PV-PERF-4 (de PERF-06):** latência de campo de `/api/gemini-tutor`, `/api/tts` e `/api/stt`
  por idioma/região via RUM/telemetria agregada — **Não validado** nesta auditoria.
- **PV-PERF-5 (de PERF-03):** confirmar em cada release a folga do maior chunk e registrar a
  tendência (não apenas o valor) no relatório de entrega — **pendente de processo**.

## 6. Referências cruzadas

- Arquitetura: [11 – Arquitetura e Engenharia](./11-AUDITORIA-ARQUITETURA-ENGENHARIA.md)
- Segurança: [12 – Segurança e Privacidade](./12-AUDITORIA-SEGURANCA-PRIVACIDADE.md)
- Currículo e pedagogia: [06 – Plano de Reestruturação Curricular](./06-PLANO-REESTRUTURACAO-CURRICULAR.md)
- UI/UX e acessibilidade: [09 – Plano Mestre UI/UX](./09-PLANO-MESTRE-REFORMULACAO-UI-UX.md)
- Áudio/TTS/vozes (cache e prefetch): [10 – Auditoria Mestre de Áudio](./10-AUDITORIA-MESTRE-AUDIO-TTS-VOZES.md)
- Auditorias irmãs 14–22: documentos numerados `14` a `22` desta série (a publicar pela auditoria-mestre).
- Relatório mestre: [23 – Relatório Mestre de Saúde da Plataforma](./23-RELATORIO-MESTRE-SAUDE-PLATAFORMA.md)
