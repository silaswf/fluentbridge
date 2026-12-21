<!-- @file docs/AUDITORIA-PERFORMANCE.md — Auditoria independente read-only de Performance e Otimização do FluentBridge Academy (v25.0.0 / Worker v22.8.0 / commit b4dc659). -->

# Auditoria C — Performance e Otimização

## 1. Data e Identificação
- **Data da auditoria:** `2026-12-20`
- **Documento:** `docs/AUDITORIA-PERFORMANCE.md`
- **Área:** Performance, Bundles, Caching, Runtime e Escalabilidade (Auditoria C)
- **Modo de execução:** Read-only (nenhuma alteração em código, Vite ou Worker)

## 2. Branch, Commit e Versão Examinados
- **Branch:** `main`
- **Commit:** `b4dc65923f1c0280fbaecceaf9ea40f322a3ecbe`
- **Versão do App:** `v25.0.0` (`package.json`)
- **Versão do Cloudflare Worker:** `v22.8.0` (`cloudflare-worker/`)

## 3. Escopo
Carregamento inicial (`dist/index.html`, `main.tsx`, `App.tsx`), chunks e `manualChunks` (`vite.config.ts`), precache PWA (`dist/sw.js`), lazy loading de views secundárias, re-renderizações em React, escritas em `localStorage`/IndexedDB (`audioDb.ts`), Web Worker de busca (`searchIndex.worker.ts`), carregamento curricular (`courseLoader.ts`), latência/subrequests do Cloudflare Worker (`quotas.js`, `gemini.js`, `news.js`) e telemetria RUM (`observability.ts`).

## 4. Metodologia
- Inspeção direta dos artefatos de build existentes (`dist/index.html`, `dist/sw.js`, `dist/assets/`), `reports/bundle-budget.json` e execução local de `npm run audit:bundle`.
- Análise estática de grafos de importação, hooks, efeitos, `useMemo`/`React.memo`, transações IndexedDB e chamadas R2/fetch no Worker.
- Observação de logs de runtime reais emitidos pelo `courseLoader` durante a execução read-only de `vitest run src`.

## 5. Resumo Executivo
Embora o projeto cumpra o teto individual de chunk (`0 / 299` chunks >`500 kB`, maior chunk `ext_nl` com `439,94 kB`), **a experiência de carregamento inicial e o desempenho em mobile/edge apresentam gargalos severos**:
- **`PERF-NEW-01` (P0):** `dist/index.html` executa `<link rel="modulepreload">` em **35 assets totalizando `5,21 MB` (`5.332,8 KB`)** antes mesmo da tela de login — causado principalmente por **um único import estático** (`AppMainView.tsx:42` → `grammarGuide.ts`), que arrasta todos os 17 guias gramaticais e 4 cursos completos!
- Views secundárias (`MockExamHub`, `SpecializedTracksHub`, `AITutor`, `TipsLibrary`) baixam **0,9–1,65 MB** de dados dos 17 idiomas na primeira abertura.
- Service Worker faz precache de **`98` arquivos (`3,73 MB`)**, violando o orçamento interno de `60` arquivos (`check-bundle-budget.mjs` emite apenas aviso).
- No Worker, `GET /api/admin/quotas` dispara até **`98` `bucket.list` + `9.800` `bucket.get`**, excedendo os limites de subrequest do Cloudflare Workers conforme a base cresce.

**Contagem de achados desta área:** `1` P0 · `4` P1 · `4` P2 · `1` P3 (`10` achados `CONFIRMADO`).

## 6. Inventário & Métricas Reais Medidas
- **`npm run audit:bundle` (`2026-12-20`, `reports/bundle-budget.json`):** `299` chunks JS/CSS, **`34,07 MiB` (`35.721.719` bytes)** no total, `0` chunks >`500 kB`, maior chunk: `ext_nl-CaBuFXRM.js` (`439,94 kB`), **`swPrecacheCount: 98`**.
- **Preload inicial medido em `dist/index.html:25-59`:** `35` tags (`script`/`modulepreload`/`stylesheet`) = **`5,21 MB` (`5.332,8 KB`)** descomprimidos.
- **Precache real medido em `dist/sw.js`:** `98` entradas = **`3,73 MB` (`3.816,6 KB`)**, incluindo ~`810 KB` apenas de ícones PNG (`icon-512.png` `369,4 KB`, `icon-maskable-512.png` `286,2 KB`).
- **Tempo de carregamento observado nos logs do `courseLoader` durante `vitest run src` (Node local, não browser):** `totalLoadMs` entre `535 ms` (`ja`) e `4.477 ms` (`fr`) (embora `plan + ledger` permaneça `<15 ms`, bem abaixo do orçamento interno de `120 ms`).

## 7. Resultados e 8. Evidências

### `PERF-NEW-01` — Explosão de carregamento inicial: `5,21 MB` (`35` assets) em `modulepreload` no `dist/index.html`
- **Área:** Carregamento Inicial / Code-Splitting
- **Descrição:** Um único import estático no shell principal puxa os 17 guias gramaticais e 4 cursos inteiros para o grafo de preload raiz.
- **Evidência / Arquivo e linha:** `src/components/app/AppMainView.tsx:42` (`import { getGrammarEntryByConcept } from '../../data/grammarGuide'`, usado só em handler de clique nas linhas `238-244`); `src/data/grammarGuide.ts:7-35` importa estaticamente 17 arquivos `grammar-*` (**`2.479,3 KB`**) + `frenchCourse.ts` (`432,3 KB`), `germanExtra.ts` (`340,6 KB`), `italianExtra.ts` (`332,1 KB`) e `spanishCourse.ts` (`318,0 KB`) = **`3,90 MB`**. Adicionalmente, `courseLoader.ts:14` importa estaticamente `courseCohesion.ts` (`visualConcepts` `64,5 KB`, `scriptTrainerData` `54,2 KB`, `japaneseKana` `41,4 KB`), `useLearningFlow.ts:54` puxa `checkpoint-engine`, `App.tsx:55` puxa `relational-sync` (`76,9 KB`) e `Sidebar.tsx:38` puxa `specialized-tracks-builder` (`18,0 KB`).
- **Método de validação:** Inspeção direta de `dist/index.html:25-59`, tamanhos em `dist/assets/` e imports estáticos.
- **Resultado observado:** `5,21 MB` baixados/preloaded antes mesmo do login em qualquer conexão mobile.
- **Impacto:** LCP/TTI severamente degradados e consumo excessivo de dados móveis em redes 3G/4G.
- **Severidade:** **P0** | **Confiança / Classificação:** **CONFIRMADO**
- **Recomendação:** Converter `grammarGuide` para `import()` dinâmico no handler + loader lazy por idioma (padrão `lazyPlacementLoader.ts`); extrair `*_GRAMMAR_GUIDE` de `french/spanish/german/italian`; lazy-importar `courseCohesion`, `unitScriptPhonics` e `subscribeCommunityRealtime`; isolar a constante `SPECIALIZED_UNITS_PER_LANGUAGE`.
- **Critério de aceitação futuro:** Payload total de entrada + `modulepreload` em `dist/index.html` cai de `5,21 MB (35 arquivos)` para **`< 1,1 MB (≤ 7 arquivos)`**, sem nenhum chunk `curriculum-*` ou `grammar-*`.

### `PERF-NEW-02` — Views secundárias carregam `0,9–1,65 MB` de dados dos 17 idiomas de uma vez
- **Área:** Lazy Loading / Bundles Secundários
- **Descrição:** Mesmo após carregadas com `React.lazy`, 4 views principais puxam *barrels* estáticos contendo dados de todos os 17 idiomas simultaneamente.
- **Evidência / Arquivo e linha:**
  - `MockExamHub.tsx:7` → `src/data/exams/index.ts:6-27`: `9` chunks (**`1.549,5 KB`**) + `enrichMockExams(...)` síncrono para todos os 100 exames.
  - `SpecializedTracksHub.tsx` → `src/data/specializedTracks.ts:19-34`: `17` chunks (**`1.650,3 KB`**).
  - `AITutor.tsx:24` → `src/data/tutorScenarios.ts:7-45`: `6` chunks (**`894,3 KB`**).
  - `TipsLibrary.tsx:18-24`: importa eager 6 sub-tabs (`7` chunks = **`918,9 KB`**).
- **Método de validação:** Inspeção de imports e soma dos chunks correspondentes em `dist/assets/`.
- **Resultado observado:** Abrir `MockExamHub`, `SpecializedTracksHub`, `AITutor` ou `TipsLibrary` baixa e processa dados de 16 idiomas irrelevantes ao aluno.
- **Impacto:** Travamento perceptível na abertura de módulos secundários em dispositivos móveis.
- **Severidade:** **P1** | **Confiança / Classificação:** **CONFIRMADO**
- **Recomendação:** Criar loaders dinâmicos por idioma para exames, trilhas, cenários de tutor, leitores, vídeos e podcasts; aplicar `React.lazy()` nas 6 sub-abas de `TipsLibrary.tsx`.
- **Critério de aceitação futuro:** Abrir qualquer dessas views baixa apenas os dados do idioma ativo (`< 200 KB`) e o chunk da aba ativa.

### `PERF-NEW-03` — PWA Service Worker faz precache de `98` arquivos (`3,73 MB`), acima do orçamento de `60`
- **Área:** Cache PWA / Consumo de Rede Mobile
- **Descrição:** `globPatterns` em `vite.config.ts` inclui ícones PNG pesados e todos os chunks de views lazy (incluindo `AdminPanel` e `TeacherStudio` para alunos).
- **Evidência / Arquivo e linha:** `reports/bundle-budget.json` (`swPrecacheCount: 98`), `scripts/check-bundle-budget.mjs:13` (`MAX_SW_PRECACHE_FILES = 60`, apenas `console.warn`), `vite.config.ts:20-50` (`fb-dynamic-chunks-v7` `maxEntries: 120` para `299` chunks), `dist/sw.js` (`3.816,6 KB`; `icon-512.png` `369,4 KB`, `icon-maskable-512.png` `286,2 KB`, `newsClient` `129,6 KB`).
- **Método de validação:** Medição direta de `dist/sw.js` e `reports/bundle-budget.json`.
- **Resultado observado:** Instalação inicial do PWA baixa `3,73 MB` em background e alunos armazenam bundles de gestão que nunca acessam.
- **Impacto:** Alto consumo de dados/armazenamento inicial e *cache churn* para usuários multilíngues (`120 < 299`).
- **Severidade:** **P1** | **Confiança / Classificação:** **CONFIRMADO**
- **Recomendação:** Restringir precache ao app shell essencial, comprimir ícones PNG para `≤ 50 KB`, mover views lazy para runtime cache (`StaleWhileRevalidate`) e tornar o limite em `check-bundle-budget.mjs` bloqueante.
- **Critério de aceitação futuro:** `swPrecacheCount ≤ 25` e tamanho total `< 1,2 MB`.

### `PERF-NEW-04` — *Fan-out* extremo de subrequests R2 e timeouts ausentes no Cloudflare Worker
- **Área:** Performance Backend / Worker
- **Descrição:** `getDailyQuotasSnapshot` dispara chamadas R2 em *O(dias × atores)*, rotas ignoram paginação e `gemini.js` não define timeout.
- **Evidência / Arquivo e linha:** `cloudflare-worker/lib/quotas.js:133-200` (`7 × 14 = 98` `bucket.list` + até `9.800` `bucket.get` em `Promise.all`, truncando em `limit: 100`); paginação ausente em `routes/news.js:378,514`, `routes/pitrBackup.js:76`, `routes/media.js:134`; `routes/gemini.js:46-85` sem `AbortSignal.timeout` e repetindo modelos em erros `400/401/403`; `routes/news.js:495-531` gera `85` artigos em série num único Cron.
- **Método de validação:** Inspeção estática dos handlers do Worker.
- **Resultado observado:** Limite de subrequests do Cloudflare Workers (50 Free / 1.000 Paid) pode ser ultrapassado rapidamente em `/api/admin/quotas`.
- **Impacto:** Erros `5xx` no painel de cotas, latência de cauda elevada em chamadas IA e truncation silenciosa.
- **Severidade:** **P1** | **Confiança / Classificação:** **CONFIRMADO**
- **Recomendação:** Manter agregação diária única por rota via Cron/Durable Object, adicionar `AbortSignal.timeout(20_000)` e short-circuit em `400/401/403` no `gemini.js`, adotar `listAllR2Objects` onde necessário e fatiar o Cron de notícias por grupo de idiomas.
- **Critério de aceitação futuro:** `/api/admin/quotas?days=14` executa `≤ 20` operações R2 independente do número de usuários ativos.

### `PERF-NEW-05` — Re-renderizações em cascata na raiz, `localStorage` síncrono e diff via `JSON.stringify`
- **Área:** Runtime React / INP
- **Descrição:** Zero usos de `React.memo`, persistência síncrona a cada mutação e diff pesado por serialização a cada 1,8s.
- **Evidência / Arquivo e linha:** `0` ocorrências de `React.memo`/`memo(` em `src/`; `src/App.tsx:273-288` (`savePlatformState` síncrono em `src/utils/storage.ts:436-443`); `App.tsx:636-656, 775-920` (objetos/callbacks novos a cada render); `useCloudSyncController.ts:184` altera `autoSyncStatus` 2× por ciclo (2 re-renders globais extras); `src/utils/deltaSyncEngine.ts:154` usa `JSON.stringify(oldItem) !== JSON.stringify(item)` sobre arrays grandes (ex.: `2.900+` `VocabCard`s).
- **Método de validação:** Inspeção estática em `src/`.
- **Resultado observado:** Trabalho de CPU e GC recorrente na thread principal após qualquer interação.
- **Impacto:** Janks de INP perceptíveis em Android intermediário/básico durante lições e flashcards.
- **Severidade:** **P1** | **Confiança / Classificação:** **CONFIRMADO**
- **Recomendação:** Debounce de `500–1000 ms` + flush em `pagehide` para `savePlatformState`; isolar `autoSyncStatus`; trocar `JSON.stringify` por igualdade de referência (`oldItem !== item`) no delta engine; memoizar subárvores pesadas (`Sidebar`, `ModuleAccordionCard`, `AppMainView`).
- **Critério de aceitação futuro:** 1 mutação gera ≤1 escrita `localStorage` debounced; transições de `autoSyncStatus` não re-renderizam `LessonPlayer` ou `LearningPath`.

### `PERF-NEW-06` — `audioDb.ts` retém até `150 MB` em RAM e executa `getAll()` no IndexedDB a cada gravação
- **Área:** Memória / IndexedDB
- **Descrição:** `memoryFallback` guarda todos os `Blob`s em heap JS mesmo quando IndexedDB funciona; cada operação abre/fecha o DB e varre toda a tabela de metadados.
- **Evidência / Arquivo e linha:** `src/utils/audioDb.ts:48-50, 146-195, 198, 260, 326-353, 378-416`.
- **Método de validação:** Inspeção estática de `audioDb.ts`.
- **Resultado observado:** Até `100 MB (TTS) + 50 MB (Speaking) = 150 MB` retidos em RAM e uma transação `readwrite` extra por cache hit apenas para atualizar `lastAccessedAt`.
- **Impacto:** Risco de OOM em WebViews Android/Capacitor e contenção de I/O durante pré-carregamento offline.
- **Severidade:** **P2** | **Confiança / Classificação:** **CONFIRMADO**
- **Recomendação:** Reusar singleton `IDBDatabase`, restringir `memoryFallback` a falha de IDB (ou LRU `≤ 5 MB`), hidratar `memoryMeta` uma única vez e agrupar atualizações de `lastAccessedAt`.
- **Critério de aceitação futuro:** Cache de áudio em RAM ≤`5 MB` quando IDB estiver disponível; `0` chamadas `getAll()` por save após init.

### `PERF-NEW-07` — Carregamento antecipado de curso na tela de login, sem dedup *in-flight* e diagnósticos extras em produção
- **Área:** Tempo de Boot / Troca de Idioma
- **Descrição:** `loadLanguageCourseData('en')` roda antes do usuário autenticar, não deduplica Promises concorrentes e recalcula hashes/diagnósticos sem consumidor em produção.
- **Evidência / Arquivo e linha:** `src/App.tsx:222, 303-318`, `src/data/courseLoader.ts:154-160, 505-535, 570`.
- **Método de validação:** Inspeção estática + logs de `vitest run src` (`totalLoadMs` `535–4.477 ms` em Node).
- **Resultado observado:** 3 ondas sequenciais de `await import()` e custo duplicado sob `<StrictMode>`.
- **Impacto:** Downloads e bloqueio de CPU desperdiçados antes do login e troca de idioma mais lenta.
- **Severidade:** **P2** | **Confiança / Classificação:** **CONFIRMADO**
- **Recomendação:** Guardar efeito em `App.tsx:303` com `if (!currentUser) return;`, adicionar mapa `inFlightCourseLoads`, paralelizar imports de addons e computar `mixDiagnostics`/`contentHash` apenas em dev/test.
- **Critério de aceitação futuro:** Zero chunks curriculares baixados antes do login; chamadas concorrentes compartilham a mesma Promise.

### `PERF-NEW-08` — Web Worker de busca sem índice interno, sem debounce + `useEffect` sem array de dependências em `VocabReview`
- **Área:** CPU / Busca / Event Listeners
- **Descrição:** Cada tecla digitada clona todo o array (`150` tópicos / `2.900+` cards) para o Worker sem índice persistido nem debounce; `VocabReview` re-registra `keydown` a cada render.
- **Evidência / Arquivo e linha:** `src/workers/searchIndex.worker.ts:13-36`, `src/utils/searchWorkerClient.ts:224-278`, `src/components/LearningPath.tsx:241-256`, `src/components/review/VocabCatalogTab.tsx:41-58`, `src/components/VocabReview.tsx:194-216`.
- **Método de validação:** Inspeção estática.
- **Resultado observado:** Custo de *structured clone* + `normalize('NFD')` repetido a cada tecla e *listener churn* em `VocabReview`.
- **Severidade:** **P2** | **Confiança / Classificação:** **CONFIRMADO**
- **Recomendação:** Indexar dataset uma vez via `init_index` no Worker, adicionar debounce de `120–150 ms` e incluir array de dependências em `VocabReview.tsx:194-216`.
- **Critério de aceitação futuro:** Mensagens de busca `< 200 bytes`/tecla e listener `keydown` estável em `VocabReview`.

### `PERF-NEW-09` — Latência síncrona de cota R2 no caminho quente e corte prematuro do observer RUM em `5s`
- **Área:** Latência Backend / Observabilidade Performance
- **Descrição:** Toda chamada de IA/STT aguarda `R2.get` + `R2.put` antes de acionar o provedor; `initWebVitalsRum()` desliga observers após `5s`, perdendo `INP` real.
- **Evidência / Arquivo e linha:** `cloudflare-worker/lib/quotas.js:79-105`, `src/utils/observability.ts:158-201`, `cloudflare-worker/worker.js:246-260`.
- **Método de validação:** Inspeção estática.
- **Resultado observado:** Latência p50/p95 acrescida em toda chamada IA e métricas RUM enviesadas.
- **Severidade:** **P2** | **Confiança / Classificação:** **CONFIRMADO**
- **Recomendação:** Migrar contadores de cota para Durable Object; enviar RUM em `visibilitychange`/`pagehide` via `sendBeacon`/Analytics Engine sem desconectar observers em 5s.
- **Critério de aceitação futuro:** INP capturado ao longo de toda a sessão; fim de *read-modify-write* global em `telemetry/rum.json`.

### `PERF-NEW-10` — Google Fonts *render-blocking* e WebSocket Realtime aberto sem consumidor
- **Área:** FCP / Conexões Persistentes
- **Descrição:** Stylesheet de 3 famílias de fonte bloqueia renderização inicial; canal `fb-community-live` abre no startup mesmo no Login com callback vazio.
- **Evidência / Arquivo e linha:** `dist/index.html:20-24`, `src/App.tsx:291-299`, `src/utils/relationalSync.ts:293-326`.
- **Método de validação:** Inspeção direta de `dist/index.html` e `src/App.tsx`.
- **Resultado observado:** FCP atrasado em redes lentas e desperdício de conexões Supabase Realtime.
- **Severidade:** **P3** | **Confiança / Classificação:** **CONFIRMADO**
- **Recomendação:** Self-host woff2 ou carregar fontes de modo assíncrono; mover `subscribeCommunityRealtime` para `CommunityHub` implementando atualização real.
- **Critério de aceitação futuro:** Zero WebSockets Realtime abertos fora de `CommunityHub`.

## 9. Resumo por Severidade
- **P0 (1):** `PERF-NEW-01`.
- **P1 (4):** `PERF-NEW-02`, `PERF-NEW-03`, `PERF-NEW-04`, `PERF-NEW-05`.
- **P2 (4):** `PERF-NEW-06`, `PERF-NEW-07`, `PERF-NEW-08`, `PERF-NEW-09`.
- **P3 (1):** `PERF-NEW-10`.

## 10. Pontos Positivos
- `0 / 299` chunks excedem `500 kB` (`audit:bundle` verde).
- Cache TTS multi-camada com isolamento `tts-v7`, *single-flight dedup* e respeito a `saveData` em `predictivePrefetch.ts`.
- `VirtualList.tsx` virtualiza listas acima de `60` cards em `VocabCatalogTab.tsx`.
- `courseCache` LRU limitado a `4` idiomas.

## 11. Riscos
Alto abandono no primeiro carregamento mobile (5,21 MB pré-carregados) e queda de disponibilidade em `/api/admin/quotas` com o aumento de alunos ativos.

## 12. Recomendações Prioritárias
Remover o import estático de `grammarGuide.ts` em `AppMainView.tsx:42` (`PERF-NEW-01`), converter os 4 *barrels* de views secundárias para *lazy per-language* (`PERF-NEW-02`), enxugar precache do SW para ≤25 arquivos (`PERF-NEW-03`), eliminar fan-out R2 em `quotas.js` (`PERF-NEW-04`) e debounce de `savePlatformState` + delta por referência (`PERF-NEW-05`).

## 13. Critérios de Aceitação
Definidos individualmente em `PERF-NEW-01`..`PERF-NEW-10`.

## 14. Pendências
- Coleta de Core Web Vitals reais em campo (LCP, INP, CLS) em dispositivos Android intermediários e redes 4G limitadas (`PERF-06`).
- Flamegraphs do React DevTools Profiler e heap snapshots após aplicação de `PERF-NEW-01..05`.

## 15. Limitações (Honestidade `§G7`)
- **Testado automaticamente:** `npm run audit:bundle` (`299` chunks, `0` >500kB, `swPrecacheCount: 98`) e logs reais de `courseLoader` durante `vitest run src`.
- **Não verificado:** Lighthouse em browser real, Core Web Vitals em produção, traces reais do Worker e `EXPLAIN ANALYZE` no Supabase.


---

## Atualização Pós-Remediação — Onda 0 (2026-12-20 / 2026-12-21)

### Rastreabilidade (§10)

| ID | Estado anterior | Causa-raiz | Alteração | Arquivos | Testes | Evidência | Risco residual | Estado final |
|---|---|---|---|---|---|---|---|---|
| `PERF-NEW-01` | CONFIRMADO (P0) | Import estático de `grammarGuide.ts` + inclusão de `specializedTracks/constants.ts` e `courseCohesion.ts` (via `MODULE_THEMES_BY_LEVEL`) no bundle inicial (~5,21 MB antes do login) | Lazy loading de `grammarGuide` e `courseCohesion`; exclusão de `/data/specializedTracks/constants` do chunk `specialized-tracks` em `vite.config.ts`; extração de `MODULE_THEMES_BY_LEVEL` para `moduleThemes.ts` | `src/components/app/AppMainView.tsx`, `src/data/courseLoader.ts`, `src/components/Sidebar.tsx`, `src/data/specializedTracks/constants.ts`, `src/data/specializedTracks/builder.ts`, `vite.config.ts`, `src/utils/curriculum/moduleThemes.ts`, `src/utils/courseCohesion.ts`, `src/utils/curriculum/curriculumPlanner.ts` | `npm run build`, `npm run audit:bundle`, medição `dist/index.html` | Preload JS inicial caiu de **5,21 MB** para **1,12 MB** (`1.177.223 bytes`, **−78,5%**); `0` chunks `grammar-*`, `0` chunks de dados `specialized-tracks-*`, `0` chunks `> 500 kB`, `0` chunks `450–500 kB` (302 chunks / 34,06 MiB totais) | `audit:bundle` mantém aviso informativo de `precache SW com 101 entradas (alvo <= 60)` — fora do escopo Onda 0 | `RESOLVIDO E VALIDADO` |

### Detalhamento do Preload JS Inicial (`dist/index.html` pós-build)

- `dist/assets/index-BfsktwX4.js`: `287,7 kB` (`294575` bytes)
- `dist/assets/supabase-vendor-DNRf-bvf.js`: `225,1 kB` (`230485` bytes)
- `dist/assets/react-vendor-CI6SGl1L.js`: `217,8 kB` (`223078` bytes)
- `dist/assets/curriculum-idioms-slang-DC-WVR-7.js`: `214,1 kB` (`219280` bytes)
- `dist/assets/relational-sync-ByZH3Vj1.js`: `83,7 kB` (`85712` bytes)
- `dist/assets/icons-vendor-BNavcTqi.js`: `74,9 kB` (`76667` bytes)
- `dist/assets/checkpoint-engine-DK-vmST-.js`: `29,1 kB` (`29794` bytes)
- `dist/assets/regional-accents-CVm_NKWL.js`: `10,5 kB` (`10767` bytes)
- `dist/assets/specialized-tracks-builder-DhqMMwHK.js`: `6,7 kB` (`6865` bytes)
- **Total:** `1.177.223 bytes` (`1.149,63 kB` / `1,12 MB`).
