<!-- @file AGENTS.md — Constituição técnica, pedagógica e operacional do FluentBridge Academy -->

# Diretrizes Gerais e Regras Anti-Regressão — FluentBridge Academy

Este documento define as **regras obrigatórias** para qualquer alteração no **FluentBridge Academy** (frontend React/Vite, Cloudflare Worker + R2, Supabase, Electron Windows, Capacitor Android e documentação). O objetivo é garantir que novas funcionalidades **nunca quebrem** recursos existentes, testes, build ou segurança.

---

## 1. Documentação Obrigatória em Arquivos (`@file`)

- **Todo arquivo criado ou alterado** com função lógica, UI, dado estruturado, script, configuração, teste ou documentação **deve** conter cabeçalho explicativo (`@file`, `@description` e `@exports`/responsabilidades principais).
- **Segurança sintática por extensão:**
  - `.ts`, `.tsx`, `.js`, `.mjs`, `.cjs`: bloco JSDoc `/** ... */` (se houver shebang `#!/...`, manter na linha 1 e inserir logo abaixo).
  - `.html`: `<!-- ... -->` **sempre após** `<!doctype html>`.
  - `.bat`: `:: ...` **sempre após** `@echo off`.
  - `.css`: `/* ... */` no topo; `.sql`: `-- ...`; `.yml`/`.yaml`: `# ...`; `.md`: `<!-- ... -->` (após frontmatter YAML, se houver).
  - **`.json`: nunca adicionar comentários** (JSON padrão não aceita comentários).
- Consulte também [`.agents/rules/file-documentation-headers.md`](./.agents/rules/file-documentation-headers.md).
- **Atualização Obrigatória da Documentação Pertinente:** **toda vez** que algo for criado ou alterado no programa (funcionalidade, fluxo de UI, endpoint no Worker, tabela/RLS no Supabase, configuração ou CI), atualizar imediatamente todos os documentos pertinentes (`CHANGELOG.md`, `README.md`, `docs/README.md`, `docs/01-MANUAL-COMPLETO-FUNCIONALIDADES.md`, `docs/02-ARQUITETURA-NUVEM-E-PLATAFORMAS.md`, `docs/03-AUDITORIA-360-E-ANALISE-DE-MERCADO.md`, `docs/04-ROADMAP-E-EVOLUCAO.md` e/ou `docs/06-PLANO-REESTRUTURACAO-CURRICULAR.md`, conforme o escopo afetado).
- **Explicação Detalhada Obrigatória nas Entregas:** sempre que apresentar uma atualização envolvendo funções novas ou alterações em funções/usabilidade já existentes, fornecer ao usuário uma **explicação bem detalhada** do que mudou, como a nova função ou melhoria funciona na prática (telas, botões, fluxos, regras) e qual o impacto no uso do programa.

---

## 1.X — Princípios permanentes de governança, qualidade, segurança e autonomia

> Regras obrigatórias complementares, não substitutas de §1, §2, **§2.X**, §8–§12 e dos gates F0–F11. Aplicação proporcional: mudanças pequenas não exigem burocracia extra quando o item não se aplica; itens disparados por arquitetura, dados, integração, performance, segurança, persistência, release ou alteração de funcionalidade exigem evidência correspondente. Nenhuma regra anterior é enfraquecida.

### G1 — Preservação de funcionalidades e não regressão

- Toda alteração deve identificar **fluxos existentes relacionados**, consumidores, contratos compartilhados, dados persistidos, integrações e comportamentos previamente aprovados que podem ser afetados; não basta validar só o caminho novo.
- Correções **não podem introduzir regressões** em funcionalidades aprovadas. Verificação deve abranger a funcionalidade alterada **e impactos relevantes**; reutilizar testes existentes + adicionar testes da mudança e dos efeitos colaterais aplicáveis. Mudança de comportamento intencional só quando especificada; teste vermelho não pode ser removido, pulado, enfraquecido ou convertido em afirmação trivial.
- **Não remover nem simplificar funcionalidades, APIs, dados, testes, proteções, `data-testid`, idiomas, conteúdo ou regras** apenas para facilitar implementação. Alterações/remoções exigem necessidade, escopo, impacto, reversibilidade e autorização quando aplicável; preservar comportamento não afetado. Regras específicas §11.1, §12 e §2.X permanecem vinculantes.

### G2 — Fonte única da verdade

- Antes de criar constante, configuração, validação, regra de negócio, tipo, componente, motor, pipeline ou abstração, **localizar e reutilizar a fonte oficial existente** quando apropriado; não duplicar formatos, `LANGUAGE_COURSES_META`, `CURRICULUM_FLAGS`, `mergePlatformStates`, `scoreLesson`, `checkpointEngine`, `tutorMissionRubric`, utilitários, componentes ou configurações sem justificativa. Reutilizar exige preservar contratos e comportamento.
- **Proibido criar sistemas paralelos** para contornar arquitetura, flag, quota, persistência, scoring, imersão, idioma, observabilidade ou validação. Extensão compatível é preferível a substituição. No-op flags, fallbacks duplicados, schemas concorrentes e shims sem consumidor exigem remoção ou justificativa.
- Quando houver **fontes conflitantes**, identificar fonte **oficial** (prioridade `AGENTS`, `docs/06`, `src/config/curriculumFlags`, contratos existentes, schema real, `LANGUAGE_COURSES_META`, runtime verificado; não presumir que doc antiga vence código) e corrigir inconsistência **controladamente**: evidência, diff, teste de regressão, histórico `snapshot original` vs. `estado atual`, rollback. Silenciar contradição ou escolher fonte aleatória é proibido. Restrição §2 sobre listas hardcoded permanece.

### G3 — Integridade de dados e migrações

- Proteger dados existentes em mudanças de **schema, contratos, tipos, serialização, armazenamento, persistência, sync, currículo e integrações**. Campos novos em contratos devem ser opcionais/retrocompatíveis quando exigido por §11.13; leitura + merge + export + migration devem tolerar estado `v0`, ausente, antigo, parcial e `null`; nada pode ser perdido, rebaixado ou sobrescrito silenciosamente.
- Preferir **migrações incrementais, aditivas, compatíveis, idempotentes, versionadas, puras e reversíveis quando possível**. Schema Supabase exige `if not exists`, `drop policy if exists`, `drop constraint if exists`, RLS + `delete_my_account_data`. `drop policy if exists` deve ser seguido de `CREATE POLICY`, e `drop constraint if exists` só de `ADD CONSTRAINT` compatível; não confundir recriação idempotente com perda de proteção. **Proibido `DROP TABLE`, `DROP COLUMN`, `DROP DATABASE`, `DROP SCHEMA`, `TRUNCATE`, overwrite, reset, `--force`, restore destrutivo e migração irreversível** sem estratégia + autorização; restrições devem ser verificadas para não invalidar dados existentes. Backfill/roll-forward + backup/restore + rollback + recuperação + verificação de integridade são obrigatórios quando houver risco; `migration pending` não é `applied`.
- Verificar compatibilidade **frontend ↔ Supabase ↔ Cloudflare Worker ↔ R2/armazenamento ↔ Electron/Capacitor/web/PWA ↔ offline/cloud sync ↔ demais integrações**, incluindo `mergePlatformStates`, `reviewed`, `pending`, `checkpoint`, `mastery`, tombstones, `deletedUserIds`, `deletedClassIds`, `deletedTopicIds`, `deletedAssignmentIds`, `deletedCommunityPostIds`, `deletedLiveSessionIds`, formatos antigos e `curriculumSchemaVersion`. Conflitos seguem `mergePlatformStates` não-destrutivo; nenhum teste pode aprovar perda.
- **Nunca executar migração, operação destrutiva, limpeza, overwrite, restore ou alteração de dados de produção sem autorização adequada e escopo explícito**; autorização de doc/teste não autoriza production. Documentar `rollback`, `roll-forward`, backup, verificação, dono, risco e recovery; restaurar só o indispensável. `dryRun` não é `apply`; `dryRun=false` exige autorização própria. `CONFIRMED` local não é `CONFIRMED` production.

### G4 — Observabilidade e diagnóstico

- **Evitar falhas silenciosas.** Toda falha relevante deve ser observável com resultado correto **ou erro explícito**; `catch` não pode converter erro em `success`, `null`, `[]`, `unknown`, cache antigo, score, checkpoint, persistência ou resposta fictícia sem classificação + recuperação + sinal. `offline`, `fallback`, `degraded`, `stale`, `retry`, `cancelled`, `unauthorized`, `forbidden`, `quota`, `timeout`, `not configured` e `not verified` são estados explícitos, não `success`.
- Logs/events devem ser **úteis, contextualizados e seguros**, com operação, `requestId`/`correlationId`, idioma/módulo, fase, versão, `errorTag`, `errorClass`, `retryable`, `recoverable`, `critical`, `external_unavailable`, `reason`, causa + ação quando disponíveis; não depender de suposição. Falhas recuperáveis (ex.: retry/fallback, dado ausente corrigível, quota temporária) distinguem-se de `critical` (perda, corrupção, security, persistence, invariant, dados do usuário, ação irreversível) e `external_unavailable` (Supabase, Worker, Gemini, TTS/STT, YouTube, R2, rede, Cloudflare, Google, API paga, DB, storage); retry só quando seguro. `G7` e §11.14 permanecem.
- **Zero segredos em logs, telemetria, `mistakeBank`, reports, snapshots, screenshots, commits, issues e mensagens:** senhas, tokens, `JWT`, `Authorization`, `Bearer`, `api key`, `GEMINI_API_KEY`, `DEEPGRAM_API_KEY`, `SUPABASE_JWT_SECRET`, `PITR_ENCRYPTION_KEY`, `GOOGLE_CLIENT_SECRET`, `GOOGLE_REFRESH_TOKEN`, `GOOGLE_WEBHOOK_TOKEN`, cookies, private keys, connection strings, secrets de `schools`, `cloudConfig`, `.env`, query sensível. Redactar `Authorization`, `token`, `key`, `secret`, `password`, `cookie`; não imprimir `.env` nem `printenv`; nunca registrar secret só porque era `console.warn`. `reason`, `stack`, `route`, `operation`, `error`, `correlationId` devem ser sanitizados + mínimos.
- **Não registrar dados pessoais / PII** (`email`, nome, `userId`, `studentId`, `CPF`, telefone, conteúdo pessoal, `studentAnswer`, `prompt`, `mistake`, áudio/transcrição, `screenshots` com dados pessoais) em logs, telemetria, reports, snapshots, screenshots, commits, issues, mensagens ou `mistakeBank`, exceto somente quando `F8.4` + LGPD exigirem **snippets curtos mínimos de erro pedagógico**: `addConfirmedTutorMistake`, `clipLgpdSnippet` trunca mas **não prova remoção de PII**; agente deve não inserir PII/secret; `mistakeBank` não pode ser usado como log; **nunca** conversa inteira; diagnóstico `unknown`, `confirmed=false`, `uncertain`, duplicado não grava. Campos permitidos `prompt`, `studentAnswer`, `expectedAnswer`, `explanation`, `errorTag`, `conceptKey`, sem conteúdo pessoal + secret; `student_id`/`user_id`, pseudonymização, mínimo + redação conforme LGPD §8 quando indispensável. Validação PII automática, se ausente, é `PENDÊNCIA_DE_AUTOMAÇÃO`, não conclusão. Cliente §8 `Zero Segredos`, `F8.4`, §11.11, telemetria §2.X + handling v22.2.1 permanecem; nada é enfraquecido.
- Problemas relevantes devem ser diagnosticáveis por evidência reproduzível (comando + saída, `git diff`, versão/commit, `route`, `operation`, `error`, `stack` sanitizado, `migration`, `flag`, `provider`, `quota`, `retry`, `offline`, `recovery`, teste negativo, logs sanitizados), sem expor dados sensíveis nem afirmar causa não verificada. Falha transitória externa não pode ser chamada de erro interno permanente; erro permanente não pode ser chamado de `offline`; `Não verificado` permanece `Não verificado`.

### G5 — Resiliência e recuperação

- Considerar indisponibilidade de **rede, APIs externas, serviços de IA, Supabase, Cloudflare, R2, banco de dados, storage, TTS/STT, Google, provedores, sistemas offline, quota/rate limit e timeouts**. Toda chamada de rede externa aplicável deve ter `AbortController`, timeout curto/honesto, `retry` **limitado quando aplicável**, backoff quando apropriado, `Retry-After` quando disponível, cancelamento, `AbortController`, `offlineOutbox`/fila recuperável quando aplicável e tratamento, quando retornado/relevante, de `429`, `500`, `502`, `503`, `504`, `401`, `403`, `400`, payload inválido + resultado externo indisponível; não bloquear tela nem afirmar sucesso.
- `Retry`/reativação/reprocessamento/repetição/resubmissão só pode repetir quando **seguro e idempotente**; verificar estado atual + efeitos já confirmados; `idempotencyKey`, `checkpointId`, `lessonId`, `sessionId`, `event id`, `event version`, `dedupeKey`, `dedupe`, `tombstone`, `onlyIf`, `CAS`, `ETag`, `mutex`, `lock`, `single-flight`, `atomic update`, `upsert`, `mergePlatformStates` + dedupe quando aplicável. **Evitar duplicação** de operações em tentativas repetidas: mensagem, XP, `mastery`, `checkpoint`, submission, payment, evento, upload, write, `addConfirmedTutorMistake`, `merge`, `applyLessonMastery`, `scoreTutorSession`, `offlineDrill`, `webhook`, `OAuth`, `R2`, persistência. Operação irreversível, pagamento, deploy, delete, schema, production write exige checkpoint + autorização + confirmação + rollback conforme G3 e §7; retry não contorna hard line.
- `Fallback` deve ser **honesto**, explícito, limitado, safe e compatível; preservar conteúdo original + `offline` + `degraded`, não transformar `Google Translate TTS`, Web Speech, heurística, drill, cache, legacy `legacyTutorFallback`, `tutorOfflineDrill`, `offlineOutbox`, `merge`, local result ou IA simulada em `Gemini`, IA real, sucesso externo, `CONFIRMED`, score `100`, mastery ou dados reais. Sem IA o Tutor não inventa conversa; usa `TutorOfflineBanner` + `tutorOfflineDrill` explícito; `F9`, §11.9, §6 permanecem.
- **Preservar progresso e dados do usuário sempre que tecnicamente possível**: não perder nem remover indiscriminadamente `mistakeBank`, `checkpoint`, `mastery`, `reviewed`, `submissions`, SRS, notas, transcrição, rubrica, feedback escrito, `curriculumSchemaVersion`, `lessonAttemptLog`, `xp`, estado antigo + offline; salvar progresso antes de risco; não descartar input; permitir `retry`, `recover`, `resume`, `retake`, `offline` + recuperação; fallback local + cloud sync não podem sobrescrever versão mais nova nem `reviewed`. **Preservar retenção + caps + retention + cleanup + merge existentes, não criar apagamento novo**: §3 permite `audioRetention` `60 dias` apenas para Speaking audio, `transcrição`, notas, rubrica + feedback escrito não são apagados; `mistakeBank` `MAX_MISTAKE_BANK_ITEMS`, `lessonAttemptLog`, cache/offline, `mergePlatformStates`, `checkpoint`, `mastery`, `reviewed`, `submissions`, `xp`, tombstones permanecem no contrato atual; autorização + estratégia exigem qualquer remoção adicional. **Nada fictício ou resultado simulado como dado real**; `synthetic` test fixtures só em testes, `mock` não é `CONFIRMED` production, `stub` não é integração real, `score=100`, `checkpoint`, `mastery`, `speaking`, `scoring`, XP não podem ser concedidos sem evidência real.

### G6 — Controle de custos e performance

- Quando uma mudança afetar **APIs de IA, banco, Cloudflare Worker, R2, storage, tráfego, processamento, filas, Supabase, TTS/STT, Gemini, Workers AI, Deepgram, Google, cache, bundle, CPU, memória, rendering ou escalabilidade**, avaliar **custo + latência + consumo + rate/quota + performance** e proteger quotas persistentes. Toda nova chamada paga/limitada no Worker exige `rate limit por minuto` + `cota diária no R2` + `/api/admin/quotas` + `AdminPanel`; `cache`, `single-flight`, `dedupe`, `idempotency`, `batch`, `retry` só quando aplicável + seguro. Toda chamada externa aplicável usa `AbortController` + timeout; recursos específicos exigem limites próprios (`MAX_TTS_CHARS`, `limite de tokens/prompt`, `upload`, `payload`, `cursor`, `pagination`, `limit`, `prefix`, `Retry-After`, `429`, `quota`); `cache` + `offline` + `fallback` são usados quando disponíveis + apropriados. Cache não pode gravar fallback `X-TTS-Fallback`, `no-store`, dados sensíveis, resultado incorreto ou resultado simulado; invalidação + versão + privacidade quando aplicável. Não introduzir requisições redundantes, polling excessivo, `N+1`, retries sem limite, carregamento excessivo, `fetch` duplicado, `render` desnecessário, query sem índice/limite/paginação, `listAllR2Objects` sem necessidade, upload/carga sem teto, read/write repetido, `TTS` repetido, processamento para todos os idiomas quando só uma língua muda.
- Preferir soluções eficientes sem comprometer **qualidade, segurança, acessibilidade, confiabilidade, manutenibilidade, honestidade, reversibilidade nem no regression**. Reutilizar `courseLoader`, `courseCache`, `merge`, `existing`, `shared`, `manualChunks`, code-splitting `React.lazy`, `Suspense`, `R2`, `CDN`, `cache`, `cursor`, `truncated`, `pagination`, `limit`, `prefix`, `batch`, `incremental`, `memoization` quando medido + apropriado; `React.memo`, `useMemo`, `useCallback`, `virtual`, `R2`, `PWA`, `offline` não substituem diagnóstico. `courseLoader` + curriculum proíbem repetição/reciclagem artificial + vocabulário de enchimento; `checkpoint`, `mastery`, `LANGUAGE_COURSES_META`, `manualChunks` para novo idioma conforme §2.X.
- **Build `<500 kB`, zero chunks >500 kB, zero avisos Rollup, zero mídia pesada no bundle;** chunks `dist/assets`, `manualChunks`, bundle analysis + verificação `0 chunks >500 kB` + output build obrigatórios quando §10/§12 dispara; relatório de custo quando houver. **Memory**, `scrollWidth`, `390×844`, a11y, `storage`, `IndexedDB`, `R2`, offline também são verificados quando afetados. **Não introduzir otimizações prematuras** sem evidência/profiling/benchmark + baseline + condição; micro-otimização não pode reduzir qualidade, segurança, clareza, teste, compatibilidade ou funcionalidade. Regras §4 + `vite` + `AGENTS` permanentes permanecem; nenhuma exceção/threshold pode ser relaxada.

### G7 — Evidência e honestidade nas conclusões

Toda entrega com verificação, afirmação de progresso ou conclusão deve separar explicitamente **`Implementado`, `Testado automaticamente`, `Testado manualmente`, `Validado em ambiente real`, `Não verificado`, `Bloqueado ou pendente`.** Categorias não aplicáveis podem ser omitidas, mas não confundidas. `CONFIRMED`, `INCONCLUSIVO`, `PENDÊNCIA_DE_AUTOMAÇÃO`, `REVISÃO_HUMANA_PENDENTE`, `PENDENTE`, `BLOQUEADO`, `NÃO_APLICÁVEL_JUSTIFICADO`, `ATIVADO COM RESSALVAS`, `APROVADO`, `EM_AUDITORIA` não substituem os seis estados nem se confundem entre si.

- `Implementado` = código/docs alterado; **não implica teste**. `Testado automaticamente` = teste real executado + resultado + escopo + comando + commit/versão; teste novo, teste unitário, teste `mock`, teste `synthetic`, teste `documental`, teste `lint`, teste `typecheck` só provam o que realmente verifica. `Testado manualmente` = pessoa executou cenário real + procedimento + resultado + ressalva; revisão linguística/pedagógica/técnica exige responsável qualificado; agente não autodeclara revisor humano. `Validado em ambiente real` = ambiente identificado + dados reais quando aplicáveis + integração/provedor + persistência + resultado + data/versão + evidência; local `CONFIRMED`, `build`, `tsc`, `Vitest`, `Playwright mock`, `Playwright route`, `offline`, `synthetic`, `sandbox`, `dryRun`, `NOT CHECKED`, `NOT VERIFIED`, `INCONCLUSIVO`, `UNVERIFIED`, `CONFIRMED` local **não** prova production nem funcionalidade real.
- `Não verificado` = não executado/não observado/não acessível/sem evidência; `Bloqueado ou pendente` = obstáculo, dependência, ressalva, pendência de automação, revisão humana, permissão, serviço externo, quota, CI, production check ou escopo adiado + responsável + desbloqueio. Falha relevante + ressalva + limitação + pendência + risco + `what remains` não pode ser omitida. `PENDÊNCIA_DE_AUTOMAÇÃO` não conta como validação; `REVISÃO_HUMANA_PENDENTE` não conta como revisão humana realizada; `NÃO_VERIFICADO`/`INCONCLUSIVO` não contam como `CONFIRMED`.
- **Build bem-sucedido não é funcionalidade validada. Código implementado não é integração funcional. Simulação não é validação real.** `Testado automaticamente` não implica `Testado manualmente`; `Testado manualmente` não implica `Validado em ambiente real`. Não declarar testes aprovados sem executá-los; não afirmar comando/script/teste que não existe; não inventar resultados; não arredondar `partial`, `failed`, `skipped`, `timeout`, `flaky`, `retry`, `orphan`, `external unavailable`, `not checked`, `not verified`, `INCONCLUSIVO`, `ATIVADO COM RESSALVAS`, `NÃO_APLICÁVEL` como `success`. Re-rodar teste para confirmar não prova causa; teste `score=100`, `expect(true)`, `test.skip`, asserção afrouxada, `mock` único ou keyword-only não prova qualidade. `git diff`, `lint`, `typecheck`, `build`, `audit`, `test`, `e2e`, `doc check`, `@file`, `git diff --check`, `lint:headers`, `lint:rls`, `curriculum:audit`, `exams:audit`, `node --check`, `npm run build`, `npx vitest run src`, `npx playwright test`, `npx tsc`, `npx tsc --noEmit` só contam quando realmente executados + saída verificada. Testes automatizados, revisão humana + validação production permanecem distintas (§2.X.12 + §G7).

### Autonomia responsável dos agentes

- Agentes devem ter **autonomia para investigar, planejar, implementar, corrigir, testar e auditar tarefas autorizadas**, sem interromper fluxo para pedir aprovação de cada etapa, escolha reversível, leitura, teste, doc ou correção necessária. Sendo capaz de ler arquivo não autoriza editar; pedido de explicação não autoriza mudança; sugestão não é aprovação; escopo pequeno não é cheque em branco. Se pedido ambíguo tiver consequências diferentes/perigosas, perguntar curta; senão assumir escolha reversível + registrar. Perguntas/erros só quando precisar decisão exclusiva, autorização faltante ou bloqueio. **Quando agente disser que fará X, fazer X no mesmo turno**, salvo espera por resultado/permissão/user decision. Reportar honestamente o que mudou + testou + não testou + pendência + risco + blocker + `what remains`.
- **Pedir autorização específica e não ampliá-la** quando necessário para:
  1. **operações irreversíveis ou destrutivas**: delete, drop, truncate, reset, overwrite, restore destructive, `force`, limpeza, rewriting shared history, ação `hard to undo`, perda de dados, `ConfirmDialog`, cancelamento/pause/stop que afete terceiros.
  2. **alterações amplas de arquitetura ou segurança**: redesign, replacement, shared core, auth, RLS, permissions, secrets, encryption, sandbox, OAuth, `merge`, `schema`, API contract, framework, storage, worker, persistence, proteção §11/§12/§2.X.
  3. **modificações de dados de produção**: production `UPDATE`, `INSERT`, `DELETE`, migration, backfill, key rotation, `reencrypt`, `dryRun=false`, R2, Supabase, submissions, user data, curriculum production, telemetry; backup + rollback + verificação. Dados de teste local não autorizam production.
  4. **alterações de configurações críticas**: `CURRICULUM_FLAGS`, `curriculumFlags`, `CURRICULUM_FLAGS.tutorPedagogy`, `tutorOfflineDrill`, `IMMERSION_ENABLED`, `EXERCISE_MIX_ENABLED`, `gateMode`, `checkpointGateMode`, `LANGUAGE_COURSES_META.available`, `.env`, secrets, production env, `SUPABASE`, `ADMIN_EMAILS`, `app_metadata`, auth, `RLS`, `GOOGLE_*`, `PITR_*`, `R2`, `Cloudflare`, `Wrangler`, CI release + security config.
  5. **deploy e publicação**: Worker, Pages, `wrangler`, Pages deploy, Worker deploy, commit, push, tag, release, version bump, package publish, GitHub Actions, `npx wrangler`, production smoke/write, Google, message, payment; nenhum deploy por inferência ou conclusão técnica. SemVer + doc sync + CI + rollback + verification + final user check exigem escopo. `git status`, `git diff`, teste e build **não** autorizam commit/push/deploy.
  6. **mudanças em políticas de acesso e permissões**: admin, `isMasterAdminEmail`, `app_metadata.role`, `ADMIN_EMAILS`, `RLS`, `CHECK`, policy, token, scope, OAuth, role, `user_metadata`, `userEmail`, `userId`, teacher/student/admin, `LGPD`, `delete_my_account_data`, API keys, worker secrets. Regra §8 e §2.X permanecem; nenhum `user_metadata` pode conceder privilégio. Só autorização adequada + teste de negação + rollback.
- **Autorizações explícitas já concedidas pelo usuário devem ser respeitadas dentro do escopo autorizado, sem ampliar automaticamente** para produção, outros idiomas, outros arquivos, migrações, deploys, releases, conteúdo curricular, flags, security, dados, operações destrutivas, custo, acesso ou operações não pedidas. Developer pode fixar limites inferiores; maker policy hard lines nunca podem ser contornadas. `Feature flag` + rollback verificado não é ativação. `ConfirmDialog` só quando apropriado. `AGENTS` documental não autoriza modificação de código/flags/data/deploy. `F0–F11`, `F0–F9`, `§2.X`, `G1–G7`, release + protocolo permanecem; nenhuma regra anterior foi enfraquecida.

---

## 2. Paridade Multi-Idioma, Currículo & Imersão

- **Sem listas hardcoded de idiomas:** todo `<select>`, filtro ou listagem de cursos em componentes (ex.: `TeacherStudio`, `TopicCreatorTab`, `SubmissionsGradingTab`, `AdminPanel`, `Sidebar`) deve consumir `LANGUAGE_COURSES_META` de `src/data/platformDefaults.ts`.
- **Regras de Imersão (`src/utils/immersion.ts` e `src/utils/courseCohesion.ts`):**
  - Cursos padrão (base PT-BR): `A1–B1` em Português e `B2–C1` **100% no idioma-alvo** (sem boilerplate em português nos níveis B2/C1).
  - **Português PLE (`pt`)** (para falantes de Inglês): **imersão invertida** — `A1–B1` com andaime pedagógico em Inglês e `B2–C1` 100% em Português.
- **Integridade Curricular (`src/utils/__tests__/curriculum.test.ts` e `src/data/curriculum/blueprints.ts`):**
  - **Proibida quantidade fixa artificial entre idiomas.** Cada curso segue seu próprio `LANGUAGE_CURRICULUM_BLUEPRINT` com progressão comunicativo-gramatical coesa e lógica `A1 → A2 → B1 → B2 → C1` (estilo Busuu/Duolingo), syllabus curado (`source: 'curated'`), módulos temáticos reais, **0 pré-requisitos não resolvidos** e **0 ciclos**.
  - **Zero `titlePt` duplicado** dentro do mesmo idioma; **zero duplicação temática redundante** dentro do mesmo nível; **zero `exampleEn` genérico** (`isMetaFallbackExample`); todo `exampleEn` deve conter a palavra do card (`exampleMatchesWord`).
- **Escritas Especiais & RTL:**
  - Árabe (`ar`) e Hebraico (`he`) devem manter `dir="rtl"` via `isRtlLanguage()` (`platform.ts`), toggle de *Niqqud* (`hebrewNiqqud.ts`) e etapas `script_phonics` no A1 (`unitScriptPhonics.ts`).
  - Japonês (`ja`) deve preservar o modo *100% Kana* (`japaneseKana.ts`) e *Pitch Oscilloscope*.
- **Checklist obrigatório ao adicionar um novo idioma:**
  1. `src/types/learning.ts` (`LanguageCode`), `src/data/platformDefaults.ts`, `src/data/regionalAccents.ts`, `src/utils/speech.ts`
  2. Currículo conforme `LANGUAGE_CURRICULUM_BLUEPRINT` (`blueprints.ts` + `syllabus.<lang>.ts` curado, sem contagem fixa artificial), `courseLoader.ts`, `languages.ts`, `lessons.ts`, `vite.config.ts` (`manualChunks`)
  3. `grammar/<lang>GrammarGuide.ts` (`200`), `placement/placement<Lang>.ts` (`40`), `tutorScenarios<Lang>.ts` (`50`), `exams/` (`4`), `podcastEpisodes.ts` (`5`), `interactiveVideos.ts` (`3`), `grammarDrills.ts`, `gradedReaders.ts`, `inLessonLexicon.ts`
  4. `immersion.ts`, `courseCohesion.ts`, `aiTutorEngine.ts`, `communityEngine.ts`, `studyPlanEngine.ts`, `phoneticFeedback.ts`, `vocabValidation.ts`, `examScoring.ts`, `YouTubeStudyLab.tsx`, `Sidebar.tsx`
  5. `cloudflare-worker/worker.js` (`supportedLanguages` + `EXTRA_REGIONAL_TTS`), `supabase_schema.sql` (constraints `CHECK` nas 6 tabelas) e suítes `curriculum.test.ts`, `placementEngine.test.ts`, `v8Features.test.ts`, `v9Features.test.ts`.

---

# 2.X — PROTOCOLO OBRIGATÓRIO DE ADMISSÃO DE NOVOS IDIOMAS

## 2.X.1 — Princípio fundamental

A inclusão de um novo idioma no FluentBridge Academy deve ser tratada como a criação de um novo produto curricular e linguístico, e não como uma tradução de um curso existente.

Todo idioma admitido deve apresentar:
- Integridade linguística e gramatical própria.
- Progressão pedagógica coerente com os níveis CEFR aplicáveis.
- Vocabulário adequado à frequência, utilidade e contexto cultural do idioma.
- Conteúdo autoral, natural e contextualizado.
- Compatibilidade com a arquitetura multilíngue da plataforma.
- Integração com os sistemas pedagógicos F0–F9.
- Cobertura dos módulos complementares e dos requisitos de qualidade aplicáveis.
- Evidências automatizadas e documentadas de conformidade.

É proibido considerar um idioma concluído apenas porque seus arquivos foram criados, seus tipos foram registrados ou suas estruturas foram copiadas de outro idioma.

## 2.X.2 — Inspeção obrigatória antes da implementação

Antes de alterar qualquer arquivo, o agente deverá:

1. Ler integralmente este AGENTS.md.
2. Consultar a versão vigente de `docs/06-PLANO-REESTRUTURACAO-CURRICULAR.md`.
3. Inspecionar o estado real de implementação de F0–F9 e das fases posteriores eventualmente concluídas.
4. Consultar `src/config/curriculumFlags.ts` e identificar quais funcionalidades estão efetivamente habilitadas.
5. Inspecionar a arquitetura atual de idiomas, carregamento de cursos, currículos, exercícios, exames, placement, tutor, áudio, pronúncia e módulos complementares.
6. Identificar os requisitos universais e as exceções linguísticas já existentes.
7. Comparar o idioma proposto com idiomas estrutural e linguisticamente semelhantes, sem presumir que suas soluções podem ser copiadas.

O agente deverá produzir um diagnóstico inicial contendo:
- Componentes que precisam ser criados.
- Componentes que precisam ser modificados.
- Recursos que podem ser reutilizados.
- Particularidades linguísticas e técnicas.
- Dependências externas.
- Riscos conhecidos.
- Estratégia de validação.
- Critérios objetivos de conclusão.

Nenhuma implementação deve começar antes desse diagnóstico.

## 2.X.3 — Etapa A: Especificação linguística

Cada novo idioma deverá possuir uma especificação linguística própria, documentada e utilizada durante a autoria e validação curricular.

A especificação deverá contemplar, quando aplicável:

- Nome nativo e identificação internacional ISO.
- Escrita, alfabeto e regras ortográficas.
- Relação entre grafemas e fonemas.
- Pronúncia, acentuação, tonicidade e prosódia.
- Fonemas e contrastes de difícil percepção.
- Morfologia e formação de palavras.
- Estrutura sintática e ordem das palavras.
- Classes gramaticais e flexões.
- Concordância nominal e verbal.
- Tempos, aspectos e modos verbais.
- Pronomes, artigos, preposições e partículas.
- Negação, interrogativas e construção de frases.
- Registros formal, informal e coloquial.
- Variações regionais relevantes.
- Falsos cognatos e interferências frequentes de outros idiomas.
- Particularidades culturais que afetem o uso da língua.
- Regras de pontuação, capitalização e segmentação textual.

Para idiomas com escrita não latina, deverão ser avaliados também:
- Unicode e normalização.
- Direção de escrita (LTR/RTL).
- Fontes e renderização.
- Diacríticos e caracteres combinados.
- Segmentação de palavras.
- Busca, ordenação e comparação textual.
- Compatibilidade com teclado e dispositivos móveis.
- Suporte a leitura, escrita, pronúncia e reconhecimento de voz.

A especificação não poderá ser baseada exclusivamente em traduções automáticas ou inferências do agente.

## 2.X.4 — Etapa B: Arquitetura curricular e progressão CEFR

O idioma deverá respeitar a arquitetura curricular oficial vigente.

Estrutura de referência:
- **Sem quantidade fixa idêntica entre idiomas:** o curso declara suas faixas e módulos temáticos em `LANGUAGE_CURRICULUM_BLUEPRINT` (`src/data/curriculum/blueprints.ts`), priorizando coerência pedagógica, progressão natural `A1–C1` (estilo Busuu/Duolingo) e zero enchimento.
- Unidades de expressão idiomática (`idiomsSlangExpansion.ts`) integram-se à progressão natural do nível adequado ao idioma.

Essas quantidades representam invariantes estruturais, não autorização para preencher lacunas com conteúdo artificial.

O agente deverá demonstrar que:
- A progressão gramatical é adequada ao idioma.
- Os pré-requisitos respeitam a aquisição natural das estruturas linguísticas.
- O vocabulário progride de acordo com o nível e a frequência de uso.
- Os conceitos são introduzidos, praticados e reciclados de maneira coerente.
- As unidades possuem objetivos comunicativos identificáveis.
- A complexidade das atividades acompanha o nível CEFR.
- Os exemplos são naturais e contextualizados.
- Não há duplicações artificiais para atingir contagens.
- As unidades não são apenas traduções ou adaptações superficiais de outro idioma.

A matriz de vocabulário, os limites de itens novos, os intervalos de reciclagem e os perfis de texto deverão seguir os mecanismos oficiais de F0–F7, respeitando exceções linguísticas justificadas e documentadas.

## 2.X.5 — Etapa C: Autoria e qualidade do conteúdo

Todo conteúdo deverá ser escrito ou adaptado por critérios linguísticos e pedagógicos próprios do idioma.

É proibido:
- Traduzir literalmente conteúdos de outro idioma sem revisão linguística.
- Utilizar exemplos artificiais apenas para preencher estruturas.
- Repetir textos, perguntas ou respostas para alcançar contagens.
- Inflar textos com glossários, listas ou frases desconexas.
- Criar distratores gramaticalmente impossíveis ou absurdos.
- Utilizar frases que um falante competente consideraria pouco naturais.
- Reutilizar conteúdo genérico sem relação com o objetivo da unidade.
- Marcar indiscriminadamente itens como reciclados para melhorar métricas.
- Declarar autoria ou validação linguística sem evidências.

O conteúdo deverá contemplar:
- Vocabulário e exemplos.
- Leituras e textos extensivos.
- Exercícios de gramática.
- Compreensão oral e produção oral.
- Produção escrita.
- Diálogos e situações comunicativas.
- Exercícios de revisão e reciclagem.
- Conteúdo cultural contextualizado.
- Expressões idiomáticas, quando aplicáveis.

A extensão dos textos e das atividades deverá obedecer ao `TEXT_PROFILE` e aos critérios de F5, com exceções documentadas para sistemas de escrita em que a contagem convencional de palavras não seja adequada.

A naturalidade linguística deverá ser verificada por validação independente sempre que possível. Na ausência de revisor humano qualificado, o relatório deverá declarar expressamente essa limitação, sem apresentar a validação automatizada como certificação de um falante nativo.

## 2.X.6 — Etapa D: Integração obrigatória com F0–F9

O novo idioma deverá ser compatível com todos os mecanismos pedagógicos já implementados e aplicáveis.

A auditoria deverá verificar, no mínimo:

- F0 — Instrumentação e auditoria curricular.
- F1 — Ledger de vocabulário, propriedade lexical, reciclagem e limites de itens novos.
- F2 — Planner, syllabus, pré-requisitos e progressão curricular.
- F3 — Mastery, scoring, telemetria e avaliação das habilidades.
- F4 — Checkpoints cumulativos, critérios de aprovação e persistência.
- F5 — Textos, leitura extensiva e perfis de complexidade.
- F6 — Imersão linguística em B2/C1, respeitando a política de idioma-alvo.
- F7 — Matriz de exercícios, diversidade e adequação linguística.
- F8 — Tutor pedagógico, taxonomia de erros, contexto curricular e rubricas de missão.
- F9 — Fallback offline honesto, com exercícios determinísticos e indicação explícita do modo offline.

Não é permitido implementar versões simplificadas, alternativas ou paralelas desses mecanismos apenas para acomodar o novo idioma.

Particularidades linguísticas devem ser resolvidas por extensões compatíveis com a arquitetura existente, sem comprometer os idiomas já suportados.

Quando uma funcionalidade não for linguisticamente aplicável, a exceção deverá ser justificada, documentada e validada. Ausência de suporte não pode ser confundida com inaplicabilidade.

## 2.X.7 — Etapa E: Módulos complementares

A inclusão não se limita à trilha principal.

O agente deverá auditar a necessidade de integração com todos os módulos existentes, incluindo:

- Guias de gramática.
- Grammar Drills e L1 Interference.
- Graded Readers.
- Podcasts e vídeos interativos.
- YouTube Study Lab.
- Trilhas especializadas.
- Simulados e exames.
- Placement.
- Cenários e missões do tutor.
- SRS, collocations e in-lesson lexicon.
- Script Trainer e recursos de escrita.
- Pronúncia, TTS e STT.
- Recursos de comunidade e planos de estudo.

Cada módulo deverá ser classificado como:
1. Obrigatório para o idioma.
2. Obrigatório com adaptação linguística.
3. Condicional, dependendo das características do idioma.
4. Não aplicável, mediante justificativa técnica e pedagógica.

Nenhum módulo poderá ser omitido silenciosamente.

A ausência de um módulo obrigatório impede a declaração de paridade integral.

## 2.X.8 — Etapa F: Integração técnica

O agente deverá verificar todos os pontos de integração da arquitetura vigente, incluindo, quando aplicável:

- `src/types/learning.ts`.
- `src/data/platformDefaults.ts`.
- `src/data/regionalAccents.ts`.
- `src/utils/speech.ts`.
- Dados curriculares e carregadores.
- Registro de idiomas e metadados.
- Guias de gramática, placement e exames.
- Tutor e cenários.
- Exercícios e mecanismos de coesão.
- Imersão e detecção de idioma.
- Pronúncia, TTS e STT.
- Worker e `supportedLanguages`.
- Configurações de TTS regional.
- Schema e constraints do Supabase.
- Roteamento, interface e seleção de idioma.
- `vite.config.ts` e divisão de bundles.
- Testes, scripts de auditoria e CI.

A lista é um inventário inicial, não uma lista fechada. O agente deverá descobrir os pontos de integração reais no código atual.

É proibido adicionar o idioma apenas à interface ou ao seletor sem garantir suporte real em toda a cadeia de execução.

## 2.X.9 — Etapa G: Auditoria automatizada e testes negativos

Cada novo idioma deverá possuir cobertura de testes equivalente aos critérios vigentes para os demais idiomas.

A auditoria deverá verificar:

**Integridade curricular**
- Quantidade e distribuição das unidades.
- IDs únicos e referências válidas.
- Ausência de unidades duplicadas.
- Progressão CEFR.
- Pré-requisitos válidos e ausência de ciclos.
- Vocabulário, propriedade lexical e reciclagem.
- Cobertura de conceitos.
- Perfis de leitura e demais habilidades.

**Integridade linguística**
- Campos obrigatórios preenchidos.
- Ausência de textos no idioma errado.
- Ausência de vazamentos indevidos de PT em B2/C1.
- Ortografia, Unicode e normalização.
- Exemplos e alternativas linguisticamente coerentes.
- Detecção de conteúdo artificial ou repetitivo.
- Adequação de scripts não latinos e RTL, quando aplicável.

**Integridade pedagógica**
- Exercícios compatíveis com o nível.
- Distratores plausíveis.
- Distribuição equilibrada das alternativas corretas.
- Checkpoints com avaliação real.
- Scoring baseado em evidências.
- Mastery derivado de desempenho.
- Tutor contextualizado.
- Missões avaliadas por rubrica.
- Fallback offline explícito.

**Integridade técnica**
- Carregamento e renderização.
- Persistência e migração de estado antigo.
- TTS/STT e pronúncia, quando aplicáveis.
- Compatibilidade mobile e offline.
- Performance e divisão de bundles.
- Segurança, RLS e autorização.
- Testes de regressão nos idiomas existentes.

Testes negativos são obrigatórios. O agente deverá demonstrar que as auditorias detectam deliberadamente exemplos inválidos, não apenas que aprovam os dados produzidos.

É proibido:
- Reduzir thresholds para obter aprovação.
- Desabilitar verificações.
- Utilizar `test.skip` para esconder falhas.
- Substituir asserções reais por verificações triviais.
- Tratar ausência de erro como prova de qualidade linguística.
- Aprovar conteúdo apenas por correspondência de palavras-chave.

## 2.X.10 — Etapa H: Testes integrados simulando a experiência do aluno

Antes da ativação, o agente deverá executar testes integrados que percorram a experiência real de um aluno no novo idioma.

O fluxo deverá incluir, conforme os recursos aplicáveis:

1. Seleção e carregamento do idioma.
2. Acesso às unidades de cada nível.
3. Realização de exercícios de diferentes tipos.
4. Leitura e compreensão textual.
5. Produção escrita.
6. Atividades de pronúncia e speaking.
7. Evolução de mastery e skill scores.
8. Conclusão de unidades e checkpoints.
9. Recomendações e progressão curricular.
10. Interação com o tutor.
11. Funcionamento do fallback offline.
12. Persistência e recuperação de progresso.
13. Retorno à plataforma e continuidade da sessão.

A simulação deverá incluir cenários de sucesso, erro, reprovação, interrupção, retomada e dados antigos.

O uso de Playwright ou ferramenta equivalente deverá ser priorizado para fluxos de interface. Testes unitários isolados não substituem os testes integrados.

O agente poderá automatizar a simulação completa, mas deverá distinguir claramente:
- Teste automatizado aprovado.
- Validação linguística automatizada.
- Revisão humana realizada.
- Revisão humana pendente.

## 2.X.11 — Etapa I: Documentação e rastreabilidade

A admissão deverá ser acompanhada de documentação específica contendo:

- Especificação linguística.
- Decisões pedagógicas.
- Particularidades e exceções.
- Inventário dos módulos integrados.
- Relatório de auditoria curricular.
- Relatório de integridade linguística.
- Relatório de testes integrados.
- Métricas por nível e módulo.
- Pendências conhecidas.
- Estratégia de ativação e rollback.
- Evidências de validação.

Atualizar obrigatoriamente:
- `AGENTS.md`, quando uma regra geral for alterada.
- `docs/06-PLANO-REESTRUTURACAO-CURRICULAR.md`, quando houver impacto no plano curricular.
- Documentação específica do idioma.
- `CHANGELOG.md`.
- `docs/README.md`, quando aplicável.

Toda alteração deverá manter o cabeçalho `@file` e seguir as regras documentais vigentes.

## 2.X.12 — Etapa J: Aprovação e ativação

A admissão deverá ocorrer em etapas controladas. Em cada checklist abaixo, registrar `PENDENTE`, `EM_AUDITORIA`, `APROVADO`, `BLOQUEADO`, `NÃO_APLICÁVEL_JUSTIFICADO`, `PENDÊNCIA_DE_AUTOMAÇÃO`, `REVISÃO_HUMANA_PENDENTE` ou `NÃO_VERIFICADO`, com links/relatórios, comando + saída, commit/versão, responsável e data. `PENDENTE`, `BLOQUEADO`, `PENDÊNCIA_DE_AUTOMAÇÃO`, `REVISÃO_HUMANA_PENDENTE`, `NÃO_VERIFICADO`, `INCONCLUSIVO`, `ATIVADO COM RESSALVAS` e `NÃO_APLICÁVEL` sem justificativa aprovada **não** equivalem a `APROVADO`. Um agente pode preparar evidências, nunca inventar resultados ou se autodeclarar revisor humano qualificado.

### 2.X.12.0 — Escopo dos requisitos

Cada item deve ser classificado explicitamente como:
1. **Universal:** exigido para todo idioma admitido.
2. **Condicional:** exigido somente quando uma condição verificável se aplica (ex.: script não latino, RTL, nova tabela persistente, mídia, exceção CJK ou módulo linguisticamente aplicável); registrar a condição, evidência, trigger de ativação e teste quando aplicável.
3. **Exceção linguística justificada:** diferença real do idioma, não dispensa conveniente. Registrar requisito afetado, motivo linguístico, alternativa equivalente ou inaplicabilidade, evidência, impacto pedagógico/técnico, testes, risco, responsável, rollback e aprovação explícita. Não rebaixar thresholds, invariantes §11/§12, requisitos §2.X.4 nem marcar tudo como reciclado/não aplicável. Ausência de suporte não prova inaplicabilidade. Requisitos marcados `quando aplicável`, `condicional` ou `conforme recursos aplicáveis` no protocolo são condicionais; os demais são universais salvo exceção linguística justificada e aprovada.

### 2.X.12.1 — Três dimensões independentes de aprovação

Aprovação **técnica não pode ser considerada aprovação pedagógica nem linguística**; aprovação pedagógica não prova correção linguística; aprovação linguística não prova integração técnica. Exigem evidências e responsáveis separados; a mesma pessoa/agente não pode preencher as três sem evidência independente. Registrar `CONFIRMED`, `NÃO_VERIFICADO`, `INCONCLUSIVO`, `REVISÃO_HUMANA_REALIZADA`, `REVISÃO_HUMANA_PENDENTE` e `PENDÊNCIA_DE_AUTOMAÇÃO` sem converter ausência de evidência em aprovação.

- **Técnica** — responsável: engenheiro/pessoa responsável pela revisão técnica + agente executor. Critérios: arquitetura real, integração em toda a cadeia, carregamento, renderização, APIs, schemas, persistência + migração, compatibilidade com os **17 idiomas**, segurança/RLS/autorização/secrets/LGPD, TTS/STT/pronúncia condicionais, performance, bundle, chunks `< 500 kB`, zero avisos Rollup, mobile/offline, CI, testes positivos/negativos/integrados + regressão. Evidência: diff, testes automatizados reais, saídas de build/auditoria, relatórios de bundle, migração `v0`, snapshots antigos, RLS/secret scan, resultados CI, pendências. Condição bloqueante: qualquer requisito universal técnico pendente/falho; exceção só com aprovação explícita e mitigação; teste pulado, asserção enfraquecida, checkpoint com `score=100`, fallback canned ou KPI relaxado nunca contam.
- **Pedagógica** — responsável: educador/pessoa revisora pedagógica qualificada + responsável curricular. Critérios: progressão CEFR `A1–C1`, sequência + pré-requisitos acíclicos + `planCurriculum`, can-do, objetivos comunicativos, vocabulário frequente/util no idioma, dono único, `isRecycled` + `recycledFromTitle`, `NEW_ITEM_CAP`, `MIN_RECYCLE_GAP`, `conceptKey`, exercícios variados + distratores plausíveis + resposta equilibrada + casos negativos, `TEXT_PROFILE`, leitura/listening/speaking/writing, extensive reading autoral, checkpoints reais cobrindo módulo + `≥10` itens (A1/A2) ou `≥12` (B1–C1) + `CHECKPOINT_PASS`, `scoreLesson`, telemetria, `masteryByConcept`, F0–F9, módulos, imersão §11.5 + exceção `pt`, Speaking `SPEAKING_PASS`, tutor + `KNOWN_PITFALLS` + `ErrorTag` + missões rubricadas + correção máxima + F9 explícito. Evidência: parecer pedagógico separado, samples por nível/módulo, auditoria `reports/curriculum-audit.json`, relatório exams, testes + métricas por nível/módulo, human review ou limitação. Condição bloqueante: conteúdo artificial/repetido/traduzido superficialmente, `textProfilePending`, pendente de conteúdo, módulo obrigatório, checkpoint falso, scoring/mastery sem evidência, `ADMITIDO` com pendência.
- **Linguística** — responsável: revisor linguístico qualificado (nativo ou fluente + competência na língua, níveis/dialetos e alfabetização aplicável); pedagogo não substitui. Critérios: gramática + morfologia + sintaxe + vocabulário idiomático, ortografia + pontuação + capitalização + segmentação, pronúncia + acentuação + prosódia + fonemas/contrastes, registros + variação + cultura + falsos cognatos + interferência L1 + naturalidade, qualidade de listening/speaking/TTS/STT, conteúdo original, exemplos/distratores em idioma correto; F6 no idioma-alvo; `pt` PLE invertido; escrita não latina + Unicode + RTL quando aplicável; Niqqud `he`, Kana `ja`, RTL `ar`/`he`, scripts `dir=rtl`, script_phonics `A1`, etc. Evidência: revisão independente por idioma + nível + amostra de todos módulos + lista correções + responsável + verificação pós-correção. Condição bloqueante: qualquer frase não natural/impossível, vazamento PT B2/C1 (exceto `pt`), idioma errado, ortografia/gramática inválida, pronúncia não verificada quando exigida, exceção não aprovada. **Validação automatizada não é certificação linguística por IA.** Sem revisor humano qualificado registrar explicitamente `REVISÃO_HUMANA_PENDENTE`, `PENDÊNCIA_DE_AUTOMAÇÃO`, `NÃO_VERIFICADO`, limitação e evidência disponível; não simular certificação. Pendência bloqueia `ADMITIDO — PARIDADE INTEGRAL`; qualquer ativação com ressalva exige autorização + status `ATIVADO COM RESSALVAS`, nunca `ADMITIDO`.

### 2.X.12.2 — Checklist verificável por gate

**Gate 1 — Especificação**
- [ ] **Critério objetivo:** diagnóstico inicial completo (§2.X.2); especificação linguística própria (§2.X.3); plano; requisitos universais/condicionais/exceções; particularidades + dependências + riscos; responsável; critérios mensuráveis; nada omitido.
- [ ] **Evidência obrigatória:** `docs/<idioma>-...` com `@file`; inventário `created`/`modified`/`reused`; fontes linguísticas confiáveis + revisor + método; exemplos reais + contraexemplos; plano por F0–F9 + módulos; scope/rollback; registro `PROPOSTO`→`EM ESPECIFICAÇÃO`.
- [ ] **Automação existente:** `npm run lint:headers` verifica cabeçalhos `@file`; `git diff --check`. Não há script atual que valide conteúdo da especificação, fontes, classificações ou aprovação; `PENDÊNCIA_DE_AUTOMAÇÃO`. Teste automatizado não substitui revisão humana.
- [ ] **Condição bloqueante:** diagnóstico/especificação/plano incompleto; especificação baseada só em tradução automática ou inferência; requisitos não classificados; exceção sem aprovação; revisor linguístico + pedagógico + técnico não definidos.
- [ ] **Validação exigida / responsável:** **técnica + pedagógica + linguística independentes**; Gate1 avança somente com pareceres e responsáveis registrados. Sem revisor humano qualificado registrar `REVISÃO_HUMANA_PENDENTE`, não aprovar.

**Gate 2 — Currículo**
- [ ] **Critério objetivo:** conformidade com `LANGUAGE_CURRICULUM_BLUEPRINT` (sem exigir contagem fixa idêntica entre idiomas); syllabus curado (`source: 'curated'`); IDs + referências + `titlePt` único; zero duplicação temática redundante no mesmo nível; `exampleEn` válido; ≥3 cards; `conceptKey` + pré-requisitos + `0` `unresolvedPrerequisites` + `0` ciclos + `planCurriculum`; `isRecycled`, `recycledFromTitle`, caps/gap; densidade lexical real por idioma; progressão + conteúdo autoral; `TEXT_PROFILE` + `extensive_reading` + perguntas; F0–F7; exercícios + checkpoints + scoring + mastery + tutor F8/F9; `CHECKPOINT_PASS`; `SPEAKING_PASS`; imersão; módulos aplicáveis; exceções aprovadas. **Nenhum invariante de qualidade ou threshold pode ser reduzido.**
- [ ] **Evidência obrigatória:** currículo real conforme blueprint, todas unidades por nível + módulo; inventário `titlePt`, vocabulário + donos + reciclagem; amostragem linguística/pedagógica independente e cobertura total por escrita não-latina quando aplicável; `reports/curriculum-audit.json`; saída `npx vitest run src`; `npx tsc --noEmit`; `npm run curriculum:audit`; `npm run exams:audit -- --strict`; `npm run lint:headers`; resultados `checkpoint`, `mastery`, `F8`, `F9`, `migration`; relatórios pendentes por nível/módulo.
- [ ] **Automação existente:** `npx vitest run src`, incluindo `curriculum`, `curriculumAudit`, `curriculumBaseline`, `curriculumPlanner`, `vocabLedger`, `checkpointEngine`, `checkpointFlow`, `checkpointReference`, `masteryEngine`, `lessonTelemetry`, `textProfile`, `extensiveReading`, `immersionRules`, `languageDetector`, `exerciseMix`, `applyExerciseMix`, `tutorMissionRubric`, `tutorPromptBuilder`, `tutorSessionScoring`, `tutorOfflineDrill`, `mistakeBank`, `tutorPersistenceLgpd`, `f6f7FullIntegration`, `f8HotfixAndIntegration`, `tutorHumanSimulation`, `tutorHumanSimulation17Langs`, `cloudSync`, `placementEngine`, `speech`, `phoneticFeedback`, `specializedTracks`, `communityEngine`, `v7Features`, `badgesAndWeeklyPlan`, `p2Cycle3PerfAndCommunity`; `npx tsc --noEmit`; `npm run curriculum:audit`; `npm run exams:audit -- --strict`. `curriculum:audit` hoje verifica invariantes F0/F1/F2 + checkpoints parciais + `reading.p50` + imersão heurística + pontos F4/F5; `exams:audit --strict` verifica simulados. **Os itens não cobertos explicitamente por teste atual são `PENDÊNCIA_DE_AUTOMAÇÃO`, não são considerados provados.** Não usar `test.skip`, `expect(true)`, asserções enfraquecidas nem novos comandos fictícios.
- [ ] **Condição bloqueante:** teste vermelho; KPI/threshold abaixo; `unitsBelowThreeCards`, `unmarkedRecycledCards`, `unitsOverCap`, `checkpointsBelowMinItems`, `modulesWithoutCheckpoint`, `checkpointCorrectIndexInvalid`, `checkpointProductionRubricMissing`, `checkpointPictureChoiceImageInvalid`, `checkpointTranslationMissing`, `textProfilePending`, `unitsBelowTextProfile`, `unitsAboveTextProfile`, `ptLeakCount`, `exampleMismatchCards`, `metaFallbackExamples`, `titlePtDuplicates`, `unresolvedPrerequisites`, `prerequisiteOverrides` sem motivo, `checkpointVersionInvalid`, `checkpointPictureChoiceImageInvalid`, `checkpointTranslationMissing`, `unitsWithoutModule`, `duplicatedNewRate` acima do limite, `diagnostics.cycles`, conteúdo artificial, pendência obrigatória; **ausência de erro automatizado ≠ qualidade linguística**.
- [ ] **Validação exigida / responsável:** responsável curricular; **pedagógica separada + linguística separada + técnica separada**. Revisão humana qualificada por idioma, nível, módulo + escrita/pronúncia condicionais. Se não houver revisor ou automação registrar `REVISÃO_HUMANA_PENDENTE`/`PENDÊNCIA_DE_AUTOMAÇÃO`; `ADMITIDO` bloqueado.

**Gate 3 — Integração**
- [ ] **Critério objetivo:** registro real em `src/types/learning.ts` `LanguageCode`, `src/data/platformDefaults.ts` `LANGUAGE_COURSES_META`, `courseLoader`, currículo `147+3`, `idiomsSlangExpansion`, `languages`, `lessons`, `grammar`, `placement`, `tutorScenarios`, `exams`, `podcastEpisodes`, `interactiveVideos`, `grammarDrills`, `gradedReaders`, `inLessonLexicon`, `immersion`, `courseCohesion`, `aiTutorEngine`, `communityEngine`, `studyPlanEngine`, `phoneticFeedback`, `vocabValidation`, `examScoring`, `YouTubeStudyLab`, `Sidebar`, `AdminPanel`, `TeacherStudio`, `TopicCreatorTab`, `SubmissionsGradingTab`, `vite.config`, `manualChunks`, `ALL_LANGUAGES`, `EXERCISE_MIX_ENABLED`, `IMMERSION_ENABLED`, `CURRICULUM_FLAGS`, `cloudflare-worker/worker.js` `supportedLanguages`, `cloudflare-worker/routes/ttsVoices.js` `EXTRA_REGIONAL_TTS`, `regionalAccents`, `speech`, `Supabase` + `RLS` + `CHECK`, `delete_my_account_data`, `mergePlatformStates`, schema migration; F0–F9 + módulos obrigatórios; nada só no seletor.
- [ ] **Evidência obrigatória:** `git diff`; integração + testes novos por idioma no mesmo harness dos outros; prova `loadLanguageCourseData`, todas fases, UI, Worker, TTS/STT, persistência + migração `v0`, `mergePlatformStates`, tombstones, `reviewed`, checkpoint, `masteryByConcept`, offline; security; schema + rollback; condições N/A. Feature flags + rollback reversível: `CURRICULUM_FLAGS`, `IMMERSION_ENABLED`, `EXERCISE_MIX_ENABLED`, `tutorPedagogy`, `tutorOfflineDrill`, remover `<lang>` + registros só após teste; **não inventar `flag` per-idioma**; se não houver flag por idioma registrar `PENDÊNCIA_DE_AUTOMAÇÃO`, não alegar ativação granular.
- [ ] **Automação existente:** `npx tsc --noEmit`; `npx vitest run src`; `npx playwright test`; `npm run lint:headers`; `npm run lint:rls`; `npm run build`; `git diff --check`. Condicional `node --check` em `.js/.mjs/.cjs` modificados. Testes unitários + integração + E2E + Playwright + testes negativos; `migrateCurriculumState`, `migrateCurriculumStateV0`, `cloudSync`, `checkpointFlow`, `mergePlatformStates`, `speech`, `speechAndAi2`, `tutorPersistenceLgpd`, `securityHardeningV2221`, `rlsPolicies`. `npm run curriculum:audit`, `npm run exams:audit -- --strict`. Secret scan CI `secret-scan`; jobs `curriculum-audit`, `e2e-playwright`; não há script per-idioma de admissão atual: `PENDÊNCIA_DE_AUTOMAÇÃO`.
- [ ] **Condição bloqueante:** módulo obrigatório ausente; teste/typecheck/E2E/lint/CI vermelho; `RLS`; security; secret; schema não idempotente; `delete_my_account_data`; perda em `mergePlatformStates`; migração perde dados; `LanguageCode` incompleto; hardcoded list não atualizada; chunk >500 kB; warning Rollup; regressão em idioma existente; `PENDÊNCIA_DE_AUTOMAÇÃO`.
- [ ] **Validação exigida / responsável:** **revisão técnica independente**; proprietário da integração + security/RLS + persistence + audio/pronunciation + curriculum owners; revisão pedagógica + linguística ainda independentes. Sem evidência `REVISÃO_HUMANA_PENDENTE`, `NÃO_VERIFICADO`, `INCONCLUSIVO`, `PENDÊNCIA_DE_AUTOMAÇÃO`; `ADMITIDO` bloqueado.

**Gate 4 — Experiência**
- [ ] **Critério objetivo:** fluxo real `1–13` §2.X.10; seleção/carregamento; `A1–C1`; exercícios variados; reading/listening/speaking/writing; checkpoints; scoring/mastery; recomendações; tutor; F9; persistence + recuperação; `v0` + old state; success/error/reprovação/interruption/retake; offline; mobile `390×844`; WCAG AA; UI i18n; no overflow; keyboard; contrast; `aria`; scripts RTL/Niqqud/Kana condicionais; community/study; no regression. Simulações claramente distinguidas de revisão humana.
- [ ] **Evidência obrigatória:** Playwright E2E real por idioma + jornada + screenshots + `scrollWidth <= innerWidth`, keyboard + axe; testes integrados + unit; `tutor-pedagogy`, `curriculum-progression`, `checkpoint-flow` **somente se já existirem**; se ausente registrar `PENDÊNCIA_DE_AUTOMAÇÃO`. `checkpoint-flow` atual **não** é script Playwright no repo; `checkpointFlow` + `checkpointEngine` Vitest são cobertura existente parcial. Evidência `score` real, não auto-completar; reprovação + refazer + persistência + `offline` + `retry`; relatório por módulo + pendências + revisão humana realizada/pendente.
- [ ] **Automação existente:** `npx playwright test`; `npx vitest run src`; `npx playwright test e2e/tutor-pedagogy.spec.ts e2e/curriculum-progression.spec.ts` (comando válido; **não** inventar `e2e/checkpoint-flow.spec.ts`); `npx tsc --noEmit`. Existe `e2e/tutor-pedagogy.spec.ts`, `e2e/curriculum-progression.spec.ts`, `wcag-contrast`, `mobile-all-views`, `checkpointFlow`, `checkpointEngine`, `migrateCurriculumState`, `mergePlatformStates`. `npx playwright test e2e/wcag-contrast.spec.ts e2e/mobile-all-views.spec.ts`. Não existe comando `checkpoint-flow` Playwright atual.
- [ ] **Condição bloqueante:** fluxo aplicável não executado/falho; apenas unit test; persistência perdida; `reviewed` rebaixado; checkpoint auto-pass; `score=100`; `xp` duplicado; `uncertain` incorreto; `contradicted` apaga progresso; F9 simula IA; `offline` não explícito; a11y/mobile; reprovação/retake; dados antigos; `migration`; `PENDÊNCIA_DE_AUTOMAÇÃO`; `REVISÃO_HUMANA_PENDENTE`.
- [ ] **Validação exigida / responsável:** responsável UX + a11y + curriculum + persistence; **validação humana real por revisor** em navegador + mobile + `keyboard` + `screen reader` + idioma + a11y + cultura; técnica + pedagógica + linguística separadas. `TESTE AUTOMATIZADO APROVADO`, `VALIDAÇÃO_LINGUÍSTICA_AUTOMATIZADA`, `REVISÃO HUMANA REALIZADA`, `REVISÃO HUMANA PENDENTE`, `NÃO_VERIFICADO`, `INCONCLUSIVO` devem ser reportados separadamente.

**Gate 5 — Produção**
- [ ] **Critério objetivo:** `@file`; docs específica + `AGENTS`, `docs/06`, `docs/README`, `CHANGELOG`, `README`, `docs/01`, `docs/02`, `docs/04` conforme impacto; `docs/06` fase + status; `CHANGELOG [Unreleased]` ou versão autorizada; evidências por nível/módulo + métricas + pendências + exceções; activation + rollback testado; release `SemVer` + sync + deploy + CI só com autorização explícita. `ADMITIDO — PARIDADE INTEGRAL` só com Gates aplicáveis + §2.X.14 + §11 + §12 + F0–F9 + no regression + zero pendência impeditiva + três aprovações + evidência; `ADMITIDO`, `APROVADO`, `COMPLETO`, `ATIVADO` não substituem. `ATIVADO COM RESSALVAS` não é `ADMITIDO`, exige lista + risco + responsável + prazo + autorização. Sem ativação autorizada manter `APROVADO PARA ATIVAÇÃO`, não ativar.
- [ ] **Evidência obrigatória:** relatório final `git diff`, `git status`, `git diff --check`, `git diff --stat`, `npx tsc`, `npx vitest run src`, `npx playwright test`, `npm run curriculum:audit`, `npm run exams:audit -- --strict`, `npm run lint:headers`, `npm run lint:rls`, `npm run build`, `reports/curriculum-audit.json`, `reports/exams-audit.json`, output `dist/assets`, zero secrets; condicional `node --check`, migration, RLS, audio. Comparação **baseline antes + depois dos outros idiomas existentes**. Verificação no idioma novo + `no degradação`; `npm run curriculum:audit` global atual **não** prova automaticamente `baseline diff`; sem baseline comparator registrar `PENDÊNCIA_DE_AUTOMAÇÃO`. CI `completed/success`, `gh run list`, `gh run watch`, rollback + secret scan; no deploy no scope.
- [ ] **Automação existente:** `npm run lint:headers`; `npx tsc --noEmit`; `npx vitest run src`; `npx playwright test`; `npm run curriculum:audit`; `npm run exams:audit -- --strict`; `npm run lint:rls`; `npm run build`; `git diff --check`; `git diff --stat`; `git status`. `npm run build` inclui `tsc`; não há script `npm run typecheck`. No release, `node --check`. Secret scan `secret-scan`. No regression §2.X.13. Se validação não automatizada registrar `PENDÊNCIA_DE_AUTOMAÇÃO`, nunca `CONCLUÍDO`.
- [ ] **Condição bloqueante:** qualquer requisito obrigatório `PENDENTE`, `BLOQUEADO`, `NÃO_VERIFICADO`, `INCONCLUSIVO`, `PENDÊNCIA_DE_AUTOMAÇÃO`, `REVISÃO_HUMANA_PENDENTE`, `NÃO_APLICÁVEL` indevido, `ATIVADO COM RESSALVAS` confundido; teste vermelho/skipped; KPI rebaixado; exceção não aprovada; doc desincronizada; `@file`; segredos; scratch; regressão nos outros idiomas; rollback não testado; CI não verde quando exigida; pendência impeditiva >0.
- [ ] **Validação exigida / responsável:** **aprovação técnica + pedagógica + linguística independentes**, responsável curricular + engenharia + reviewer qualificado; proprietário explícito + autorização para `APROVADO PARA ATIVAÇÃO`, ativação, `ATIVADO COM RESSALVAS`, `ADMITIDO — PARIDADE INTEGRAL`, release/deploy. Revisão humana pendente registrada; ausência não pode ser preenchida por IA.

O agente não poderá ativar o idioma globalmente antes da aprovação dos gates aplicáveis.

A ativação poderá ser gradual ou integral, conforme autorização explícita e estratégia de risco aprovada. Em ambos os casos, o idioma não poderá ser anunciado como completo enquanto houver requisitos obrigatórios pendentes.

## 2.X.13 — Regra de não regressão

A inclusão de um idioma nunca poderá degradar a experiência dos idiomas já existentes.

Após a integração, deverão ser executadas as auditorias globais pertinentes, incluindo:
- Matriz de idiomas.
- Auditoria curricular.
- Auditoria de exames.
- Testes de regressão.
- Build e análise de bundles.
- Testes de interface afetados.
- Verificação de persistência e compatibilidade de dados.

Os KPIs e thresholds existentes não poderão ser relaxados para acomodar o novo idioma.

Qualquer exceção deverá ser justificada tecnicamente, documentada e aprovada explicitamente.

## 2.X.14 — Definição de idioma admitido

Um idioma somente poderá ser classificado como **ADMITIDO — PARIDADE INTEGRAL** quando:

1. Sua especificação linguística estiver documentada.
2. Sua estrutura curricular estiver completa.
3. Seu conteúdo tiver qualidade linguística e pedagógica demonstrável.
4. F0–F9 estiverem integrados e validados nos componentes aplicáveis.
5. Os módulos complementares obrigatórios estiverem integrados.
6. As auditorias automatizadas estiverem aprovadas.
7. Os testes negativos demonstrarem capacidade de detectar regressões.
8. A experiência integrada do aluno estiver validada.
9. Não existirem pendências impeditivas.
10. A documentação estiver sincronizada.
11. A estratégia de ativação e rollback estiver aprovada.

Estados intermediários deverão ser registrados explicitamente como:
- PROPOSTO.
- EM ESPECIFICAÇÃO.
- EM IMPLEMENTAÇÃO.
- EM AUTORIA.
- EM AUDITORIA.
- APROVADO PARA ATIVAÇÃO.
- ATIVADO COM RESSALVAS.
- ADMITIDO — PARIDADE INTEGRAL.

É proibido utilizar o status ADMITIDO — PARIDADE INTEGRAL quando qualquer requisito obrigatório estiver pendente.

**Princípio final:** o FluentBridge não deve aumentar a quantidade de idiomas sacrificando a qualidade dos cursos. Cada novo idioma precisa atingir o padrão pedagógico, linguístico, técnico e operacional da plataforma, com evidências verificáveis e sem criar exceções que enfraqueçam a arquitetura existente.

---

## 3. Áudio Neural, Sotaques, Mídia R2 & Retenção

- **Preservar sotaques regionais:** o cliente deve enviar o código regional completo ao Worker (ex.: `pt-BR-RJ`, `it-IT-NAP`, `ar-MA`, `ja-FUK`) e o `worker.js` deve manter entrada própria em `EXTRA_REGIONAL_TTS` para todo sotaque não-padrão (atualmente **65 sotaques**).
- **Cache TTS no R2 (`tts/v6/`):** nunca gravar respostas do fallback Google TTS (`X-TTS-Fallback: true`, `Cache-Control: no-store`) no bucket R2.
- **Streaming de Vídeo & Safari/iOS:** toda entrega de mídia em `/api/media/*` (`cloudflare-worker/routes/media.js`) deve preservar suporte a **`HTTP 206 Partial Content` (`Range`)** e `Accept-Ranges: bytes`.
- **Retenção de Áudios (`audioRetention.ts`):** áudios Speaking expiram após **60 dias** no bucket `fb-audio` e `IndexedDB`, mas **transcrições, notas, rubricas e feedbacks escritos nunca podem ser apagados** na limpeza.

---

## 4. Performance, Bundle `< 500 kB` & Orçamento de Peso

- **Teto de Chunk Vite:** nenhum chunk JS em `dist/assets/` pode ultrapassar **500 kB**. Ao adicionar conteúdo ou idiomas grandes, criar regras dedicadas em `vite.config.ts` (`manualChunks`).
- **Zero avisos Rollup:** manter importações consistentes para `cloudSync.ts` e módulos compartilhados (nunca misturar `import ...` estático com `await import(...)` no mesmo alvo se gerar aviso de chunking).
- **Zero Mídia Pesada no Bundle:** nunca colocar vídeos, áudios MP3/WAV ou grandes pacotes de imagens dentro de `src/` ou `public/` — toda mídia pesada deve ficar no **Cloudflare R2** (`fluentbridge-media`) e ser carregada sob demanda.
- **Source Maps:** manter `build.sourcemap: 'hidden'` em `vite.config.ts` para não expor código-fonte publicamente nos assets servidos.

---

## 5. Modularidade & Arquitetura Limpa

- **Code-Splitting de Views:** toda view secundária em `src/App.tsx` deve usar `React.lazy()` dentro de `<Suspense fallback={<ViewSkeleton />}>`.
- **Evitar arquivos monolíticos:** ao expandir um componente ou rota existente, extrair subcomponentes focados (`src/components/lesson/`, `src/components/steps/`, `src/components/teacher/`, `cloudflare-worker/routes/`, `cloudflare-worker/lib/`) em vez de acumular > 600 linhas em um único bloco.

---

## 6. Resiliência, Offline-First & Proteção de Cotas

- **Timeouts e Fallback Offline:** toda chamada de rede para IA/STT/Tradutor/YouTube deve usar `AbortController` (ex.: `10s–15s`) e degradar com elegância para glossário/heurística local ou fila `offlineOutbox.ts` sem travar a tela.
- **Cotas Persistentes no R2 (`cloudflare-worker/lib/quotas.js`):** todo novo endpoint no Worker que consuma API paga/limitada (Gemini, Workers AI, Deepgram) deve ter **rate limit por minuto** + **cota diária no R2** e ser refletido em `/api/admin/quotas` e no `AdminPanel`.

---

## 7. UI, Acessibilidade (WCAG AA), Mobile & Segurança de Ações

- **Dark Mode & Contraste:** usar `@custom-variant dark` (`src/index.css`), evitar `text-slate-400`/`bg-white` sem variante dark e validar contraste WCAG AA no Playwright.
- **Zero Overflow Mobile (`390×844`):** todo cabeçalho, seletor de idioma e card deve usar `min-w-0` / `truncate` / `flex-wrap` para manter `scrollWidth <= innerWidth`.
- **Internacionalização (`src/utils/i18n.ts`):** `loadStoredUiLocale()` deve manter `'pt'` como fallback padrão (para não quebrar usuários BR nem testes E2E em navegadores `en-US`); todas as chaves devem existir em `pt`, `en` e `es`.
- **Confirmação Obrigatória:** qualquer exclusão (usuário, turma, tópico, tarefa), desvinculação de aluno, bloqueio ou limpeza de áudio deve exigir `ConfirmDialog`.
- **Nome de Professor & `data-testid`:** sempre usar `getTeacherDisplayName(teacher, state.teacherName)` ao exibir nomes docentes; nunca remover `data-testid` existentes usados na suíte Playwright.

---

## 8. Segurança, Segredos, Supabase & LGPD

- **Zero Segredos no Cliente:** chaves (`GEMINI_API_KEY`, `DEEPGRAM_API_KEY`, `SUPABASE_JWT_SECRET`, keystores, senhas) jamais podem aparecer em `src/` ou `public/`. O job `secret-scan` do CI deve permanecer ativo.
- **Privacidade Admin/Docente:** códigos de acesso docente (`teacherAccessCode`) e controles globais (`AdminPanel`) devem permanecer restritos ao Admin Mestre (`isMasterAdminEmail`).
- **Supabase SQL Idempotente & RLS (`supabase_schema.sql`):**
  - Toda alteração de banco deve usar `if not exists`, `drop policy if exists`, `drop constraint if exists` e ser 100% idempotente.
  - Toda tabela com dados de usuário deve ter **RLS habilitado** e ser contemplada na RPC `delete_my_account_data()` (LGPD Art. 18 — atenção ao nome exato da coluna de dono, ex.: `student_id` em `certificates`/`submissions` vs `user_id` em `student_progress`).
- **Sync Não-Destrutivo:** `mergePlatformStates` (`cloudSync.ts`) deve preservar submissões `reviewed` sobre `pending` e respeitar tombstones (`deletedUserIds`, `deletedClassIds`, `deletedTopicIds`).

---

## 9. Multiplataforma & Ambiente de Execução (Windows / PowerShell 5.1)

- **Multiplataforma:** preservar compatibilidade com Web/PWA, iOS Safari (`$0/ano`), Electron Windows (`.exe` NSIS) e Capacitor Android (`.apk`/`.aab` com `com.fluentbridge.app://auth-callback`).
- **PowerShell 5.1:** ao encadear comandos no terminal Windows, usar `; if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE };` em vez de `&&`.
- **Workspace Limpo:** nunca deixar scripts temporários de migração/automação dentro do repositório; usar a pasta de `scratch` fora do repo para scripts descartáveis.

---

## 10. Gate Obrigatório de Verificação & Checklist de Release (`vX.Y.Z`)

Antes de finalizar qualquer entrega de código:
1. `node --check` em todos os arquivos `.js`, `.mjs`, `.cjs` modificados (Worker, Electron, scripts).
2. `npx tsc --noEmit` (**0 erros**).
3. `npx vitest run src` (**100% verde**, sem pular ou relaxar asserções).
4. `npm run build` (**0 erros**, **0 avisos Rollup**, **0 chunks > 500 kB**).
5. `npx playwright test` (quando houver mudança de UI, rotas, auth, fluxos E2E ou release).

Para publicar uma nova versão (`vX.Y.Z`):
- **Regra Obrigatória de Versionamento Semântico (SemVer) — sempre incrementar a tag conforme o escopo:**
  - **Patch (`X.Y.Z+1`, ex.: `19.0.0 → 19.0.1`):** pequenas alterações (correções de bugs, ajustes pontuais de UI/UX, hotfixes ou documentação).
  - **Minor (`X.Y+1.0`, ex.: `19.0.1 → 19.1.0`):** atualizações médias (novas funcionalidades ou melhorias relevantes de módulo).
  - **Major (`X+1.0.0`, ex.: `19.1.0 → 20.0.0`):** atualizações grandes (novos ciclos completos ou grandes reformas arquiteturais).
- Sincronizar versão em `package.json`, `src/config/appConfig.ts`, `public/version.json`, `cloudflare-worker/worker.js` (`/api/health`), `e2e/fluentbridge.spec.ts` (links de download), `CHANGELOG.md`, `README.md` e `docs/*`.
- Deploy do Worker (`Push-Location cloudflare-worker; npx wrangler deploy; Pop-Location`) + deploy do Pages (`npx wrangler pages deploy dist --project-name fluentbridge --branch main --commit-dirty=true`).
- Smoke-test ao vivo em `GET /api/health` e nos novos endpoints.
- Commit em `main` e criação/push da tag `vX.Y.Z`.
- **Acompanhamento Obrigatório até o Final (Deploy & GitHub Actions):**
  - **Nunca encerrar uma tarefa ou entrega** enquanto houver deploy em andamento ou workflows do GitHub Actions em `queued` / `in_progress`.
  - Acompanhar ativamente **todos** os workflows disparados (tanto o push na branch `main` quanto o push da tag `vX.Y.Z`) usando `gh run watch <run-id> --exit-status` e `gh run list --limit 5` até que **100% dos jobs concluam com `completed / success`**.
  - Caso qualquer job falhe (em `main` ou na tag), inspecionar os logs com `gh run view <run-id> --log-failed`, corrigir a causa raiz, revalidar localmente, fazer novo push e acompanhar novamente até **tudo ficar verde de ponta a ponta**.
  - Só reportar conclusão ao usuário depois de confirmar simultaneamente: (1) Worker + Pages respondendo ao vivo (`/api/health`), e (2) todos os runs do GitHub Actions concluídos com `success`.

---

## 11. Reestruturação Curricular & Pedagogia (`Ciclo 6+`) — Regras Obrigatórias

> **Documento de execução:** [`docs/06-PLANO-REESTRUTURACAO-CURRICULAR.md`](./docs/06-PLANO-REESTRUTURACAO-CURRICULAR.md).
> Estas regras valem para **qualquer** alteração de currículo, vocabulário, progressão, checkpoint, scoring ou Tutor IA, mesmo fora do Ciclo 6. Elas existem para impedir a regressão ao modelo "catálogo de conteúdo" (ordem histórica, repetição caótica, progresso por conclusão).

### 11.1 Invariantes de currículo (nunca relaxar)

- **Sequência pedagógica coesa e lógica por idioma (`LANGUAGE_CURRICULUM_BLUEPRINT`):** não exige a mesma quantidade de unidades entre idiomas. Cada curso deve manter progressão comunicativo-gramatical coerente `A1 → A2 → B1 → B2 → C1` (estilo Busuu/Duolingo), syllabus curado (`source: 'curated'`), módulos temáticos reais, **0 pré-requisitos não resolvidos** e **0 ciclos**.
- **Zero `titlePt` duplicado**, **zero duplicação temática redundante** dentro do mesmo nível e **zero `exampleEn` genérico** (`isMetaFallbackExample`); todo `exampleEn` deve conter a palavra do card (`exampleMatchesWord`).
- **Nenhuma unidade pode ficar com menos de 3 cards** de vocabulário e cada idioma deve manter densidade lexical real (meta mínima ≥ `900` palavras únicas na trilha principal).
- **Nenhuma asserção de qualidade existente pode ser afrouxada, pulada ou removida** para "fazer passar". Se um invariante quebrar, o código ou o conteúdo está errado.

### 11.2 Vocabulário: dono único, teto e reciclagem

- **Uma palavra tem um dono por idioma.** A primeira unidade que a introduz é a dona; toda aparição posterior **deve** ser marcada `isRecycled: true` + `recycledFromTitle`, e **nunca** contar como item novo.
- **Teto de itens novos por unidade** (`NEW_ITEM_CAP`): `A1/A2 = 6`, `B1 = 7`, `B2 = 8`, `C1 = 9`. O `vocab_intro` só exibe cards donos, respeitando o teto.
- **Reciclagem espaçada:** uma repetição só pode ser promovida a partir de `MIN_RECYCLE_GAP` (`A1/A2 = 4`, `B1 = 5`, `B2/C1 = 6` unidades). Repetição imediata (unidade seguinte) é proibida no `vocab_intro`.
- **Dedupe marca, não apaga.** Cards repetidos permanecem na unidade e no SRS como revisão; remover quebra o invariante de ≥ 3 cards.
- **Proibido** criar vocabulário "de enchimento" para atingir contagem. Card sem uso real no texto da unidade deve ser removido ou justificado.

### 11.3 Ordenação e pré-requisitos

- **A ordem da trilha nunca pode depender da ordem de `import`/concatenação de arrays.** Toda ordenação passa por `planCurriculum` (determinístico, com desempate estável por `id`).
- **`prerequisiteConcepts` é contrato.** Se declarado, o planejador deve respeitar ou registrar `diagnostics.prerequisiteOverrides` com motivo.
- **Toda unidade nova deve declarar** `conceptKey` e `prerequisiteConcepts` (ou herdar do syllabus do idioma).
- **Ciclos de pré-requisito não podem lançar exceção em produção**: registrar diagnóstico e degradar para ordenação por rank.
- **Gate de avanço padrão é `soft`** (selo + confirmação). `strict` só por configuração de escola/tenant ou opt-in do usuário. **Nunca** esconder ou bloquear unidade já concluída.

### 11.4 Perfil de texto por CEFR

- Todo texto pedagógico deve respeitar `TEXT_PROFILE` (`src/utils/curriculum/textProfile.ts`): reading `A1 40–70 · A2 70–120 · B1 150–250 · B2 280–400 · C1 450–650` palavras.
- **É proibido rotular como B2/C1** uma unidade cujo texto de leitura esteja no perfil de A1/A2. Se o conteúdo ainda não foi authored, marcar `textProfilePending` e exibir "conteúdo em expansão" na UI.
- **É proibido simular texto longo** concatenando frases soltas, glossários ou exemplos de vocabulário. Leitura extensiva é conteúdo autoral (`extensive_reading`), com questões de literal, inferência, vocabulário em contexto e propósito.

### 11.5 Imersão e idioma

- **B2/C1 de qualquer idioma (exceto `pt`) devem estar 100% no idioma-alvo** em `question`, `options`, `explanation`, `hintTip` e `contextPt`.
- **Português PLE (`pt`) mantém imersão invertida:** `A1–B1` com andaime em inglês; `B2–C1` 100% em português.
- **Strings de UI** devem vir de `immersion.ts`/`i18n.ts`; nunca hardcoded em unidade B2/C1.
- O teste de imersão deve usar **detector de idioma real** (`languageDetector.ts`), não apenas uma lista de 4 frases-boilerplate.

### 11.6 Checkpoints cumulativos

- **Todo módulo termina em checkpoint de avaliação real**, com `≥ 10` itens (A1/A2) ou `≥ 12` (B1–C1), cobrindo **todas** as unidades do módulo.
- **Proibido** botão/ação que conclua checkpoint com `score = 100` sem responder. `onComplete` só recebe score calculado.
- Nota mínima (`CHECKPOINT_PASS`): `A1/A2 = 70`, `B1 = 75`, `B2/C1 = 80`.
- Refazer checkpoint **não** farma XP; bônus é idempotente por `checkpointId`.
- Checkpoint deve alimentar `masteryByConcept` e o banco de erros.

### 11.7 Motor de domínio e scoring

- **Proibido ganho fixo de skill** (ex.: `+7` por lição). Todo delta deriva de `scoreLesson(stats, level)` com `accuracy`, `hintsUsed`, tempo e falhas.
- **Toda lição deve emitir telemetria** (`total`, `correct`, `incorrect`, `hintsUsed`, `byStepType`, `failedStepIds`) para `onCompleteLesson`.
- **Domínio por conceito** (`masteryByConcept`) é a fonte de verdade para recomendação, placement e certificação.
- **Certificado de nível** exige: 100% das unidades do nível no blueprint do idioma + checkpoint final aprovado + domínio médio do nível `≥ 0.7`.
- **Idempotência:** reprocessar o mesmo evento/lição não pode alterar o estado.

### 11.8 Speaking e pronúncia

- **`correct` só com similaridade mínima** entre transcrição e frase-alvo (`SPEAKING_PASS`: `A1 0.5`, `A2 0.55`, `B1 0.6`, `B2 0.7`, `C1 0.75`).
- **STT sem confiança não pontua.** Retornar feedback e pedir repetição.
- **Modo acessível** deve permitir avaliação por texto digitado, com o mesmo limiar.
- Nunca conceder XP por áudio vazio, ruído ou transcrição irrelevante.

### 11.9 Tutor IA

- **O prompt deve sempre incluir**: idioma, nível, cenário/persona, `canDoPt` da unidade, vocabulário-alvo, gramática-alvo, modelo do aluno (palavras fracas + erros com tag) e schema de saída.
- **O tutor deve responder no idioma-alvo** em níveis de imersão; fora deles, pode glosar em PT.
- **Correção máxima de 1 erro por turno**, com `errorTag` + reescrita.
- **Proibido** prompt genérico de roleplay sem contexto curricular.
- **Proibido** banco de falas canned que simula conversa quando a IA está indisponível. O modo offline deve ser explícito (`TutorOfflineBanner`) e oferecer drill da unidade (`tutorOfflineDrill.ts`).

### 11.10 Missões de roleplay

- **Proibido concluir missão por uma única palavra-chave.** A avaliação usa `tutorMissionRubric` com `speechAct` + grupos de slots + `minWords`/`mustAskQuestion`.
- **Casos negativos são obrigatórios nos testes** (ex.: "eu não quero a conta" não conclui "pedir a conta").
- `evaluateScenarioMissions` só pode existir como wrapper compatível de `legacyGoalToRubric`, nunca como avaliador principal.

### 11.11 Taxonomia de erro

- Todo erro detectado deve receber `ErrorTag` (`tense`, `article`, `preposition`, `word_order`, `agreement`, `register`, `vocabulary`, `spelling`, `pronunciation`, `unknown`) e ser persistido em `MistakeEntry.errorTag`.
- Reincidência deve ser agregada (`getRecurringErrorTags`) e injetada no prompt do tutor e nas recomendações.
- As 10 regras PT→EN/ES/FR/DE atuais permanecem como `KNOWN_PITFALLS`; não podem ser removidas sem substituto equivalente ou superior.

### 11.12 Conteúdo novo (autoria)

- Toda unidade/passagem nova deve passar por `npm run curriculum:audit` e pelos testes de perfil de texto, imersão e vocabulário.
- **Nada de mídia pesada no bundle.** Vídeos/áudios vão para o R2 (`fluentbridge-media`).
- Scripts não-latinos: preservar `dir="rtl"` (`ar`, `he`), Niqqud (`he`), modo Kana (`ja`) e etapas `script_phonics` no A1.
- Toda unidade deve manter o mínimo de etapas exigido pelo teste de integridade (`tip`, `listening`, `reading`, `speaking`, `writing_free` e `writing_builder` ou `dictation`+`story`).

### 11.13 Migração e compatibilidade

- Campos novos em `Topic`, `LessonStep`, `VocabCard`, `UserProfile` e `MistakeEntry` são **opcionais**.
- Toda migração de estado é pura, versionada (`curriculumSchemaVersion`) e testada com estado "v0".
- `mergePlatformStates` deve preservar: maior `masteryByConcept`, checkpoint aprovado, submissões `reviewed` e tombstones.
- Feature flags em `src/config/curriculumFlags.ts`; cada fase deve poder ser desligada sem reverter código.

### 11.14 Observabilidade e auditoria

- `npm run curriculum:audit` é obrigatório antes de cada release que toque currículo/tutor.
- O script deve falhar (exit 1) se qualquer KPI da Seção 1.3 do `docs/06` regredir.
- Métricas mínimas: duplicação cross-topic, novos/unidade, comprimento por nível, vazamento de PT em B2/C1, distribuição de etapas, cobertura de pré-requisitos, cobertura de checkpoint.
- Logs de planejamento devem registrar tempo (`performance.now`) e diagnósticos (ciclos, overrides, unidades pendentes de texto).

### 11.15 Regras por processo de melhoria (checklist operacional)

| Processo | Obrigações específicas |
|---|---|
| **Adicionar/editar vocabulário** | Rodar ledger; declarar dono; marcar reciclagem; respeitar cap e gap; rodar `vocabLedger.test.ts` e auditoria. |
| **Adicionar/reordenar unidade** | Declarar `conceptKey` + `prerequisiteConcepts`; passar `curriculumPlanner.test.ts`; garantir conformidade com `LANGUAGE_CURRICULUM_BLUEPRINT`, syllabus curado e `titlePt` único. |
| **Criar checkpoint** | Gerar via `checkpointEngine`; ≥ 10/12 itens; cobrir todas as unidades; `correctIndex` válido; teste de reprovação e refazer. |
| **Alterar scoring** | Derivar de `scoreLesson`; testar idempotência; migrar estado; nunca reintroduzir delta fixo. |
| **Alterar prompt do tutor** | Incluir contexto da unidade + modelo do aluno; atualizar schema; testar parse e fallback; medir tokens. |
| **Adicionar regra de erro** | Mapear para `ErrorTag`; adicionar caso positivo e negativo; garantir que não quebra os demais idiomas. |
| **Alterar missão** | Usar rubrica com `speechAct` + slots; testar negação; medir progresso parcial. |
| **Adicionar etapa de lição** | Atualizar `LessonStep`, `LessonStepRenderer`, `collectPracticedSkills`, telemetria, testes de integridade e bundle. |
| **Alterar texto B2/C1** | Rodar detector de idioma; garantir 0 PT (exceto `pt`); validar perfil de comprimento. |
| **Release do ciclo** | Seguir Seção 10 + Seção 12; atualizar `docs/06` (fase marcada) e `CHANGELOG.md`. |

---

## 12. Gate de Verificação do Ciclo 6 (obrigatório)

Antes de concluir **qualquer** fase do `docs/06`, executar na ordem:

1. `node --check` em `.js/.mjs/.cjs` modificados.
2. `npx tsc --noEmit` — **0 erros**.
3. `npx vitest run src` — **100% verde** (sem `skip`, sem asserção afrouxada).
4. `npm run curriculum:audit` — **KPIs da fase atingidos** (exit 0).
5. `npm run build` — **0 erros**, **0 avisos Rollup**, **0 chunks > 500 kB**.
6. `npx playwright test` — quando houver mudança de UI, rota, gate ou fluxo E2E.
7. Verificação de migração: carregar um estado "v0" e confirmar que nada é perdido.
8. `git diff --stat` revisado: nenhum script temporário, nenhum segredo, nenhum arquivo de scratch no repo.

### 12.1 Thresholds bloqueantes da auditoria

| Métrica | Limite |
|---|---|
| Cards "novos" duplicados (cross-topic) | ≤ 5% por idioma |
| Repetições sem `isRecycled` | 0 |
| Itens novos/unidade acima do cap | 0 |
| Unidades B2/C1 com PT pedagógico (exceto `pt`) | 0 |
| Módulos sem checkpoint | 0 |
| Checkpoints com < 10 itens | 0 |
| Unidades com < 3 cards | 0 |
| Unidades com texto abaixo do perfil mínimo | 0 nas ondas concluídas |
| Ciclos de pré-requisito não resolvidos | 0 (ou documentados) |
| Chunks JS > 500 kB | 0 |

### 12.2 CI

- Job `curriculum-audit` obrigatório a partir da Fase 2.
- Job `e2e-playwright` existente deve incluir as specs `curriculum-progression`, `checkpoint-flow` e `tutor-pedagogy`.
- O job `secret-scan` permanece ativo e bloqueante.
- Nenhum merge em `main` com job vermelho; nenhuma tag `vX.Y.Z` sem todos os runs `completed / success`.

### 12.3 Critério de parada

Se a auditoria não melhorar o KPI da fase, **não avançar** para a próxima fase. Investigar causa-raiz, ajustar implementação e revalidar. Nunca "compensar" um KPI ruim alterando o threshold do script.

---

## 13. Diretrizes Permanentes de UI/UX, Densidade Visual e Rolagem

> Fonte oficial: [docs/09-PLANO-MESTRE-REFORMULACAO-UI-UX.md](./docs/09-PLANO-MESTRE-REFORMULACAO-UI-UX.md). Regras obrigatórias complementares para qualquer tela, modal, card ou menu.

- **Uma única entrada canônica de `Configurações` por viewport.** É proibido duplicar acessos a preferências globais entre header, gaveta `"Mais"` e painéis internos.
- **Zero truncamento na gaveta mobile `"Mais"`** (`390×844`): usar `shortLabel` consistente e manter controles enxutos.
- **Zero overflow horizontal** em `360×800`, `390×844` e `1440×900`, e **zero scroll aninhado** em containers de catálogo dentro de `<main>`.
- **Proibido `sticky` em filtros no mobile (`<lg`).** Apenas o header compacto e a barra inferior podem permanecer fixos em telas menores.
- **Modais longos devem ser tabulados** (`≤ 680px` de altura inicial), com `role="dialog"`, `aria-modal="true"`, `aria-labelledby`, foco acessível e fechamento via `Escape`.
- **Painéis densos e hubs de trilhas devem usar abas ou progressive disclosure** (ex.: altura inicial `≤ 2.2× vh`, `AdminPanel` `≤ 1.8× vh`).
- **Widgets auxiliares não podem ocupar espaço vertical permanente** na barra lateral: usar estado recolhido compacto (`≤ 36px` fechado, ex.: `PomodoroFocusWidget`) e expansão sob demanda.
- **Padrão único de sotaque/idioma:** reutilizar `<AccentBadge />` e `formatAccentOptionLabel` para impedir siglas duplicadas (ex.: `"IN IN"` no Windows).
- **Preservação funcional (`G1`):** simplificações visuais nunca podem remover funcionalidades pedagógicas, controles de acessibilidade, links legais ou `data-testid` essenciais sem atualizar os respectivos testes na mesma entrega.

---

## 14. Diretrizes Permanentes de Áudio, TTS, Vozes e Sotaques

> Fonte oficial: [docs/10-AUDITORIA-MESTRE-AUDIO-TTS-VOZES.md](./docs/10-AUDITORIA-MESTRE-AUDIO-TTS-VOZES.md). Regras obrigatórias complementares para síntese de voz, cache, fallback e diagnósticos de áudio.

- **Fonte única de sotaques:** `src/data/regionalAccents.ts` deve permanecer sincronizado 1:1 com `cloudflare-worker/routes/ttsVoices.js` (`resolveTtsConfig`). Qualquer novo sotaque exige mapeamento explícito e teste automatizado.
- **Isolamento obrigatório de cache TTS:** a chave de cache no Edge, R2 e IndexedDB deve isolar `locale`, `voice/speaker`, `provider`, `model` e versão de prompt. É **proibido** gravar áudio de fallback (`X-TTS-Fallback: true` ou provedor secundário inferior) na mesma chave de cache do provedor neural principal.
- **Proibido downgrade silencioso de qualidade:** quando ocorrer fallback para Tier 3 (Google Translate TTS) ou Tier 4 (`webSpeechFallback`), a camada de áudio deve propagar metadados de provedor/fallback para diagnóstico seguro (zero PII, zero tokens, zero texto privado do aluno) e **nunca** exibir `"Gemini 2.5 Native TTS"` hardcoded quando o app estiver offline ou degradado.
- **Preservação estrita de segurança:** nunca tornar `/api/tts` público nem enfraquecer JWT, RBAC, rate limit por minuto ou cota diária no R2 (`/api/admin/quotas`) para contornar erros de áudio.
- **Timeouts e modelos válidos:** chamadas externas de TTS exigem `AbortController` timeout explícito; é proibido manter modelos inexistentes na lista de retentativas.
- **Honestidade linguística (`G7`):** nenhum idioma ou sotaque pode ser declarado "natural", "nativo" ou "auditivamente aprovado" apenas por existência de prompt ou teste técnico. Validação sonora exige avaliador humano/nativo qualificado; enquanto ausente, manter **`NÃO AVALIADO AUDITIVAMENTE` / `REVISÃO_HUMANA_PENDENTE`**.
